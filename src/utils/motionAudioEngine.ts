import { MotionAudioConfig, MotionSceneConfig } from '../types';
import { getSceneTimelineWindows, getTotalMotionDuration } from '../data/motionCampaign';

/**
 * Renders the Original Built-In Atelier Score + Timed Scene SFX into a real AudioBuffer
 * using OfflineAudioContext so preview playback and MP4 audio encoding stay 100% in sync.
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
  masterMusicGain.gain.value = Math.max(0, Math.min(1, musicVolume)) * 0.42;
  masterMusicGain.connect(offline.destination);

  const masterSfxGain = offline.createGain();
  masterSfxGain.gain.value = Math.max(0, Math.min(1, sfxVolume)) * 0.35;
  masterSfxGain.connect(offline.destination);

  // Warm chord progression mapped cleanly across 40 seconds (F major / D minor lush cinema)
  const chordProgression: { start: number; dur: number; freqs: number[] }[] = [
    { start: 0, dur: 5.5, freqs: [174.61, 261.63, 329.63, 440.0] },    // Fmaj7 (Awakening)
    { start: 5.0, dur: 5.5, freqs: [146.83, 220.0, 261.63, 392.0] },   // Dm9 (The Bloom)
    { start: 10.0, dur: 6.5, freqs: [116.54, 174.61, 220.0, 293.66] }, // Bbmaj7 (Art of Flowers)
    { start: 16.0, dur: 6.5, freqs: [130.81, 196.0, 246.94, 349.23] }, // Csus4 -> Warmth (Made with Love)
    { start: 22.0, dur: 6.5, freqs: [174.61, 220.0, 261.63, 349.23, 523.25] }, // Grand Reveal Swell
    { start: 28.0, dur: 6.5, freqs: [146.83, 220.0, 293.66, 440.0] },  // Preorders Open
    { start: 34.0, dur: Math.max(6.0, totalSec - 34.0), freqs: [174.61, 261.63, 349.23, 440.0] }, // Final Brand Reveal resolve
  ];

  // Warm layered strings/cello synth pads
  for (const chord of chordProgression) {
    if (chord.start >= totalSec) continue;
    const endAt = Math.min(totalSec, chord.start + chord.dur);
    const padEnv = offline.createGain();
    padEnv.gain.setValueAtTime(0.0001, chord.start);
    padEnv.gain.linearRampToValueAtTime(0.32, chord.start + 1.1);
    padEnv.gain.setValueAtTime(0.28, Math.max(chord.start + 1.2, endAt - 1.2));
    padEnv.gain.linearRampToValueAtTime(0.0001, endAt);
    padEnv.connect(masterMusicGain);

    const lowpass = offline.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 950;
    lowpass.connect(padEnv);

    chord.freqs.forEach((f, idx) => {
      const osc = offline.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * 4;
      osc.connect(lowpass);
      osc.start(chord.start);
      osc.stop(endAt + 0.05);
    });
  }

  // Delicate piano-like arpeggio pulse synced to 72 BPM (0.833s per beat)
  const scaleNotes = [349.23, 440.0, 523.25, 659.25, 587.33, 440.0, 523.25, 392.0];
  const stepSec = 0.833;
  for (let t = 0.5, stepIdx = 0; t < totalSec - 1.2; t += stepSec, stepIdx++) {
    const noteFreq = scaleNotes[stepIdx % scaleNotes.length];
    const osc = offline.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = noteFreq;

    const noteGain = offline.createGain();
    noteGain.gain.setValueAtTime(0.0001, t);
    noteGain.gain.linearRampToValueAtTime(0.18, t + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, Math.min(totalSec, t + 1.25));

    osc.connect(noteGain);
    noteGain.connect(masterMusicGain);
    osc.start(t);
    osc.stop(Math.min(totalSec, t + 1.3));
  }

  // Subtle scene-transition whoosh & sub-bass floral impact SFX
  const windows = getSceneTimelineWindows(scenes);
  const noiseLength = Math.floor(sampleRate * 0.45);
  const noiseBuffer = offline.createBuffer(1, noiseLength, sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) {
    noiseData[i] = (Math.random() * 2 - 1) * (1 - i / noiseLength);
  }

  for (const win of windows) {
    if (win.startSec <= 0.1 || win.startSec >= totalSec - 0.5) continue;

    // Gentle breeze whoosh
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

    // Warm sub pulse on major reveals (Scenes 5 & 7)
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

      // Fit/loop decoded audio cleanly into exact timeline duration with musicVolume applied
      const totalSec = Math.max(4, getTotalMotionDuration(scenes));
      const outLen = Math.ceil(totalSec * sampleRate);
      const offline = new OfflineAudioContext(2, outLen, sampleRate);
      const gain = offline.createGain();
      gain.gain.value = Math.max(0, Math.min(1, audioCfg.musicVolume));
      gain.connect(offline.destination);

      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      src.connect(gain);
      src.start(0);
      gain.gain.setValueAtTime(gain.gain.value, Math.max(0, totalSec - 1.5));
      gain.gain.linearRampToValueAtTime(0.0001, totalSec);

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
