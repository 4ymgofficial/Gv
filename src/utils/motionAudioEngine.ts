import { MotionAudioConfig, MotionSceneConfig } from '../types';
import { getSceneTimelineWindows, getTotalMotionDuration } from '../data/motionCampaign';

const SCENE_CHORD_FREQS: number[][] = [
  [174.61, 261.63, 329.63, 440.0],        // Fmaj7 (Scene 1 · Awakening)
  [146.83, 220.0, 261.63, 392.0],         // Dm9 (Scene 2 · Rose Tiers)
  [116.54, 174.61, 220.0, 293.66],        // Bbmaj7 (Scene 3 · 6 Shades)
  [130.81, 196.0, 246.94, 349.23],        // Csus4 (Scene 4 · Finishing)
  [174.61, 220.0, 261.63, 349.23, 523.25],// Fmaj9 Swell (Scene 5 · Grand Bouquet)
  [146.83, 220.0, 293.66, 440.0],         // Dm11 (Scene 6 · Booking)
  [174.61, 261.63, 349.23, 440.0],        // Fmaj7 Resolve (Scene 7 · Brand Finale)
];

/**
 * Apply a silky cosine S-curve fade-in (0.4s) and outro fade-out (last 3.5s up to totalSec)
 * so music always reaches the exact end of the 40.0s timeline and resolves cleanly into silence.
 */
function scheduleSmoothMasterFade(
  gainParam: AudioParam,
  targetGain: number,
  totalSec: number,
  fadeOutSec = 3.5
) {
  const safeTarget = Math.max(0.0001, targetGain);
  const fadeInEnd = Math.min(0.45, totalSec * 0.1);
  const fadeOutStart = Math.max(fadeInEnd + 0.2, totalSec - fadeOutSec);
  const fadeOutEnd = Math.max(fadeOutStart + 0.2, totalSec - 0.06);

  gainParam.setValueAtTime(0.0001, 0);
  gainParam.linearRampToValueAtTime(safeTarget, fadeInEnd);
  gainParam.setValueAtTime(safeTarget, fadeOutStart);

  // Sample 16 cosine S-curve points for a smooth, natural mastering fade-out
  const steps = 16;
  for (let i = 1; i <= steps; i++) {
    const p = i / steps;
    const t = fadeOutStart + (fadeOutEnd - fadeOutStart) * p;
    const curveVal = safeTarget * (0.5 * (1 + Math.cos(Math.PI * p)));
    gainParam.linearRampToValueAtTime(Math.max(0.0001, curveVal), t);
  }
  gainParam.setValueAtTime(0.00001, totalSec);
}

/**
 * Renders the Original Built-In Atelier Score + Timed Scene SFX into a real AudioBuffer
 * spanning the full timeline (40.0s default) with a smooth 3.5s outro fade-out.
 */
export async function synthesizeAtelierScoreBuffer(
  scenes: MotionSceneConfig[],
  musicVolume: number,
  sfxVolume: number,
  sampleRate = 44100
): Promise<AudioBuffer> {
  const totalSec = Math.max(4, getTotalMotionDuration(scenes));
  const totalFrames = Math.ceil(totalSec * sampleRate);
  const offline = new OfflineAudioContext(2, totalFrames, sampleRate);

  const masterMusicGain = offline.createGain();
  const targetMusicLevel = Math.max(0, Math.min(1, musicVolume)) * 0.44;
  scheduleSmoothMasterFade(masterMusicGain.gain, targetMusicLevel, totalSec, 3.5);
  masterMusicGain.connect(offline.destination);

  const masterSfxGain = offline.createGain();
  masterSfxGain.gain.value = Math.max(0, Math.min(1, sfxVolume)) * 0.35;
  masterSfxGain.connect(offline.destination);

  const windows = getSceneTimelineWindows(scenes);

  // Warm layered strings/cello synth pads synced dynamically across every scene window through totalSec
  windows.forEach((win, wIdx) => {
    const startAt = win.startSec;
    // Overlap slightly into the next scene (and sustain through the full final second)
    const endAt =
      wIdx === windows.length - 1
        ? totalSec
        : Math.min(totalSec, win.endSec + 0.65);
    if (endAt <= startAt + 0.2) return;

    const freqs = SCENE_CHORD_FREQS[wIdx % SCENE_CHORD_FREQS.length];
    const padEnv = offline.createGain();
    const fadeIn = Math.min(1.0, (endAt - startAt) * 0.28);
    const fadeOut = Math.min(1.1, (endAt - startAt) * 0.28);
    padEnv.gain.setValueAtTime(0.0001, startAt);
    padEnv.gain.linearRampToValueAtTime(0.34, startAt + fadeIn);
    padEnv.gain.setValueAtTime(0.32, Math.max(startAt + fadeIn, endAt - fadeOut));
    padEnv.gain.linearRampToValueAtTime(0.0001, endAt);
    padEnv.connect(masterMusicGain);

    const lowpass = offline.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 980;
    lowpass.connect(padEnv);

    freqs.forEach((f, idx) => {
      const osc = offline.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * 4;
      osc.connect(lowpass);
      osc.start(startAt);
      osc.stop(Math.min(totalSec, endAt + 0.02));
    });
  });

  // Delicate felted piano arpeggio running right up to the outro fade at totalSec
  const scaleNotes = [349.23, 440.0, 523.25, 659.25, 587.33, 440.0, 523.25, 392.0];
  const stepSec = 0.833;
  for (let t = 0.4, stepIdx = 0; t < totalSec - 0.35; t += stepSec, stepIdx++) {
    const noteFreq = scaleNotes[stepIdx % scaleNotes.length];
    const osc = offline.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = noteFreq;

    const noteEnd = Math.min(totalSec, t + 1.35);
    const noteGain = offline.createGain();
    noteGain.gain.setValueAtTime(0.0001, t);
    noteGain.gain.linearRampToValueAtTime(0.18, Math.min(noteEnd, t + 0.03));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, noteEnd);

    osc.connect(noteGain);
    noteGain.connect(masterMusicGain);
    osc.start(t);
    osc.stop(noteEnd);
  }

  // Subtle scene-transition whoosh & sub-bass floral impact SFX
  const noiseLength = Math.floor(sampleRate * 0.45);
  const noiseBuffer = offline.createBuffer(1, noiseLength, sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) {
    noiseData[i] = (Math.random() * 2 - 1) * (1 - i / noiseLength);
  }

  for (const win of windows) {
    if (win.startSec <= 0.1 || win.startSec >= totalSec - 0.5) continue;

    const noiseSrc = offline.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    const bp = offline.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(320, win.startSec);
    bp.frequency.exponentialRampToValueAtTime(1100, win.startSec + 0.35);
    bp.Q.value = 1.8;

    const sfxEnv = offline.createGain();
    sfxEnv.gain.setValueAtTime(0.001, win.startSec);
    sfxEnv.gain.linearRampToValueAtTime(0.28, win.startSec + 0.09);
    sfxEnv.gain.exponentialRampToValueAtTime(0.0001, win.startSec + 0.44);

    noiseSrc.connect(bp);
    bp.connect(sfxEnv);
    sfxEnv.connect(masterSfxGain);
    noiseSrc.start(win.startSec);

    if (win.scene.sceneNumber === 5 || win.scene.sceneNumber === 7) {
      const subOsc = offline.createOscillator();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(92, win.startSec);
      subOsc.frequency.exponentialRampToValueAtTime(46, win.startSec + 0.45);
      const subEnv = offline.createGain();
      subEnv.gain.setValueAtTime(0.35, win.startSec);
      subEnv.gain.exponentialRampToValueAtTime(0.0001, win.startSec + 0.5);
      subOsc.connect(subEnv);
      subEnv.connect(masterSfxGain);
      subOsc.start(win.startSec);
      subOsc.stop(win.startSec + 0.52);
    }
  }

  return offline.startRendering();
}

export async function prepareAudioBufferForMotion(
  audioCfg: MotionAudioConfig,
  scenes: MotionSceneConfig[],
  sampleRate = 44100
): Promise<AudioBuffer | null> {
  if (audioCfg.mode === 'none') return null;

  if (audioCfg.mode === 'uploaded') {
    if (!audioCfg.uploadedAudioUrl) return null;
    try {
      const response = await fetch(audioCfg.uploadedAudioUrl);
      const arrBuf = await response.arrayBuffer();
      const ctx = new AudioContext();
      const decoded = await ctx.decodeAudioData(arrBuf);
      await ctx.close();

      // Fit/loop decoded custom soundtrack cleanly across full 40.0s timeline with smooth 3.5s fade-out
      const totalSec = Math.max(4, getTotalMotionDuration(scenes));
      const outLen = Math.ceil(totalSec * sampleRate);
      const offline = new OfflineAudioContext(2, outLen, sampleRate);
      const gain = offline.createGain();
      scheduleSmoothMasterFade(
        gain.gain,
        Math.max(0, Math.min(1, audioCfg.musicVolume)),
        totalSec,
        3.5
      );
      gain.connect(offline.destination);

      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      src.connect(gain);
      src.start(0);

      return await offline.startRendering();
    } catch {
      return null;
    }
  }

  return synthesizeAtelierScoreBuffer(
    scenes,
    audioCfg.musicVolume,
    audioCfg.sfxVolume,
    sampleRate
  );
}
