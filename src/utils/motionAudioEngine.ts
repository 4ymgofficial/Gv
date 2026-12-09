import { MotionAudioConfig, MotionAudioStyleId, MotionSceneConfig } from '../types';
import { getSceneTimelineWindows, getTotalMotionDuration } from '../data/motionCampaign';

// Cache rendered stereo AudioBuffers + in-flight promises to guarantee zero skipping/stuttering
const renderedAudioCache = new Map<string, AudioBuffer>();
const inflightAudioPromises = new Map<string, Promise<AudioBuffer | null>>();

interface SceneChordSpec {
  bass: number[];       // Left-hand warm root + fifth
  pad: number[];        // Lush string chord frequencies
  melody: number[];     // Expressive emotional piano arpeggio/motif notes
}

// Heartfelt Romantic Ballad Progression (F Major / D Minor — bittersweet, uplifting & emotional)
const EMOTIONAL_SCENE_PROGRESSIONS: SceneChordSpec[] = [
  // Scene 1: Valentine's 2027 Hook (Fmaj9 — tender, luminous opening)
  {
    bass: [87.31, 130.81],
    pad: [174.61, 261.63, 329.63, 392.0],
    melody: [523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25, 659.25],
  },
  // Scene 2: Rose Tiers & Pricing (Dm9 — emotional depth & elegance)
  {
    bass: [73.42, 110.0],
    pad: [146.83, 220.0, 261.63, 329.63],
    melody: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 523.25],
  },
  // Scene 3: 6 Bespoke Colours (Bbmaj7 — warm blooming lift)
  {
    bass: [116.54, 174.61],
    pad: [174.61, 233.08, 293.66, 349.23],
    melody: [587.33, 698.46, 880.0, 783.99, 698.46, 587.33, 523.25, 698.46],
  },
  // Scene 4: Atelier Finishing (Csus4 -> C — anticipation & craft)
  {
    bass: [65.41, 130.81],
    pad: [196.0, 261.63, 329.63, 349.23],
    melody: [523.25, 587.33, 698.46, 659.25, 587.33, 523.25, 440.0, 587.33],
  },
  // Scene 5: Grand 200-Rose Reveal (Fmaj7/A — soaring emotional climax)
  {
    bass: [110.0, 174.61],
    pad: [220.0, 261.63, 349.23, 440.0, 523.25],
    melody: [698.46, 880.0, 1046.5, 880.0, 783.99, 698.46, 659.25, 783.99],
  },
  // Scene 6: Reserve Your Order (Gm9 -> C9sus4 — graceful resolution drive)
  {
    bass: [98.0, 146.83],
    pad: [196.0, 233.08, 293.66, 349.23],
    melody: [587.33, 698.46, 783.99, 698.46, 659.25, 587.33, 523.25, 659.25],
  },
  // Scene 7: Preorder Finale & Brand Logo (Fmaj9 — warm resolved home chord)
  {
    bass: [87.31, 174.61],
    pad: [174.61, 261.63, 329.63, 392.0, 523.25],
    melody: [523.25, 659.25, 698.46, 783.99, 659.25, 587.33, 523.25, 523.25],
  },
];

function buildAudioCacheKey(
  audioCfg: MotionAudioConfig,
  scenes: MotionSceneConfig[],
  sampleRate: number
): string {
  const durationsKey = scenes.map((s) => `${s.sceneNumber}:${s.durationSec.toFixed(2)}`).join(',');
  return [
    audioCfg.mode,
    audioCfg.audioStyle || 'emotional_piano_sfx',
    audioCfg.musicVolume.toFixed(2),
    audioCfg.sfxVolume.toFixed(2),
    audioCfg.uploadedAudioUrl || '',
    durationsKey,
    sampleRate,
  ].join('|');
}

/**
 * Creates a fast, lush stereo studio hall reverb using parallel lowpass-damped DelayNodes
 * (~30x faster in OfflineAudioContext than large ConvolverNode FFTs while sounding rich & spacious).
 */
function createFastStudioReverb(ctx: OfflineAudioContext, wetGainAmount: number, dest: AudioNode): AudioNode {
  const inputBus = ctx.createGain();
  inputBus.gain.value = 1;

  const wetOut = ctx.createGain();
  wetOut.gain.value = wetGainAmount;
  wetOut.connect(dest);

  const damp = ctx.createBiquadFilter();
  damp.type = 'lowpass';
  damp.frequency.value = 1850;
  damp.connect(wetOut);

  const delays = [0.047, 0.079, 0.113];
  const feedbacks = [0.34, 0.31, 0.27];

  delays.forEach((sec, idx) => {
    const delay = ctx.createDelay(0.25);
    delay.delayTime.value = sec;
    const fb = ctx.createGain();
    fb.gain.value = feedbacks[idx];
    inputBus.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(damp);
  });

  return inputBus;
}

/**
 * Apply a silky cosine S-curve fade-in (0.35s) and outro fade-out (last 3.5s up to totalSec)
 * so music always reaches the exact end of the 40.0s timeline and resolves cleanly into silence.
 */
function scheduleSmoothMasterFade(
  gainParam: AudioParam,
  targetGain: number,
  totalSec: number,
  fadeOutSec = 3.5
) {
  const safeTarget = Math.max(0.0001, targetGain);
  const fadeInEnd = Math.min(0.35, totalSec * 0.08);
  const fadeOutStart = Math.max(fadeInEnd + 0.25, totalSec - fadeOutSec);
  const fadeOutEnd = Math.max(fadeOutStart + 0.25, totalSec - 0.05);

  gainParam.setValueAtTime(0.0001, 0);
  gainParam.linearRampToValueAtTime(safeTarget, fadeInEnd);
  gainParam.setValueAtTime(safeTarget, fadeOutStart);

  const steps = 20;
  for (let i = 1; i <= steps; i++) {
    const p = i / steps;
    const t = fadeOutStart + (fadeOutEnd - fadeOutStart) * p;
    const curveVal = safeTarget * (0.5 * (1 + Math.cos(Math.PI * p)));
    gainParam.linearRampToValueAtTime(Math.max(0.0001, curveVal), t);
  }
  gainParam.setValueAtTime(0.00001, totalSec);
}

/**
 * Schedules a warm, multi-harmonic acoustic/felted grand piano note with felted transient,
 * subtle octave bell overtones, velocity shaping, and stereo panning.
 */
function scheduleEmotionalPianoNote(
  ctx: OfflineAudioContext,
  dryDest: AudioNode,
  wetDest: AudioNode,
  freq: number,
  startSec: number,
  durationSec: number,
  velocity: number,
  maxTimelineSec: number,
  pan = 0
) {
  if (startSec >= maxTimelineSec - 0.05) return;
  const noteEnd = Math.min(maxTimelineSec - 0.01, startSec + durationSec);
  if (noteEnd <= startSec + 0.04) return;

  const amp = Math.max(0.02, Math.min(1, velocity));

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startSec);
  env.gain.linearRampToValueAtTime(amp, Math.min(noteEnd, startSec + 0.015));
  env.gain.exponentialRampToValueAtTime(
    Math.max(0.0001, amp * 0.36),
    Math.min(noteEnd, startSec + Math.min(0.42, durationSec * 0.35))
  );
  env.gain.exponentialRampToValueAtTime(0.0001, noteEnd);

  const panner =
    typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
  if (panner) {
    panner.pan.value = Math.max(-0.5, Math.min(0.5, pan));
    env.connect(panner);
    panner.connect(dryDest);
    panner.connect(wetDest);
  } else {
    env.connect(dryDest);
    env.connect(wetDest);
  }

  // Fundamental warm triangle body
  const osc1 = ctx.createOscillator();
  osc1.type = 'triangle';
  osc1.frequency.value = freq;
  const g1 = ctx.createGain();
  g1.gain.value = 0.72;
  osc1.connect(g1);
  g1.connect(env);
  osc1.start(startSec);
  osc1.stop(noteEnd + 0.01);

  // Harmonic 2: Octave warmth
  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.value = freq * 2;
  osc2.detune.value = 2.5;
  const g2 = ctx.createGain();
  g2.gain.value = 0.23;
  osc2.connect(g2);
  g2.connect(env);
  osc2.start(startSec);
  osc2.stop(noteEnd + 0.01);
}

/**
 * Schedules engaging, silky transition & hook SFX (sparkling floral chime)
 */
function scheduleSparkleChimeSfx(
  ctx: OfflineAudioContext,
  sfxDryDest: AudioNode,
  sfxWetDest: AudioNode,
  startSec: number,
  maxTimelineSec: number,
  notes: number[],
  volume = 0.26
) {
  notes.forEach((f, idx) => {
    const t = startSec + idx * 0.075;
    if (t >= maxTimelineSec - 0.15) return;
    const dur = Math.min(maxTimelineSec - t - 0.02, 0.9);
    if (dur <= 0.08) return;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(volume * (1 - idx * 0.12), t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(env);
    env.connect(sfxDryDest);
    env.connect(sfxWetDest);

    osc.start(t);
    osc.stop(t + dur + 0.02);
  });
}

/**
 * Renders the Emotional Acoustic Piano + Lush Velvet Strings + Attractive Reel SFX soundtrack
 * spanning the entire timeline (40.0s default) with a smooth 3.5s outro fade-out.
 */
export async function synthesizeAtelierScoreBuffer(
  scenes: MotionSceneConfig[],
  musicVolume: number,
  sfxVolume: number,
  sampleRate = 44100,
  audioStyle: MotionAudioStyleId = 'emotional_piano_sfx'
): Promise<AudioBuffer> {
  const totalSec = Math.max(4, getTotalMotionDuration(scenes));
  const totalFrames = Math.ceil(totalSec * sampleRate);
  const offline = new OfflineAudioContext(2, totalFrames, sampleRate);

  const compressor = offline.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.knee.value = 18;
  compressor.ratio.value = 3.0;
  compressor.attack.value = 0.01;
  compressor.release.value = 0.25;
  compressor.connect(offline.destination);

  const masterMusicBus = offline.createGain();
  const targetMusicLevel = Math.max(0, Math.min(1, musicVolume)) * 0.56;
  scheduleSmoothMasterFade(masterMusicBus.gain, targetMusicLevel, totalSec, 3.5);
  masterMusicBus.connect(compressor);

  // Shared warm felt piano lowpass bus (faster & creamier than 90 individual filters)
  const musicDryGain = offline.createBiquadFilter();
  musicDryGain.type = 'lowpass';
  musicDryGain.frequency.value = 2500;
  musicDryGain.Q.value = 0.6;
  musicDryGain.connect(masterMusicBus);

  const reverb = createFastStudioReverb(
    offline,
    audioStyle === 'velvet_piano_chill' ? 0.44 : 0.34,
    masterMusicBus
  );

  const masterSfxBus = offline.createGain();
  const targetSfxLevel = Math.max(0, Math.min(1, sfxVolume)) * 0.42;
  scheduleSmoothMasterFade(masterSfxBus.gain, targetSfxLevel, totalSec, 2.8);
  masterSfxBus.connect(compressor);

  const sfxDryGain = offline.createGain();
  sfxDryGain.gain.value = 0.85;
  sfxDryGain.connect(masterSfxBus);

  const sfxReverb = createFastStudioReverb(offline, 0.36, masterSfxBus);

  const windows = getSceneTimelineWindows(scenes);
  const stringsLevel =
    audioStyle === 'velvet_piano_chill'
      ? 0.14
      : audioStyle === 'cinematic_rose_strings'
      ? 0.34
      : 0.24;

  // 1. Continuous Warm Velvet String Pads & Expressive Acoustic Piano Across All 7 Scenes
  windows.forEach((win, wIdx) => {
    const startAt = win.startSec;
    const endAt =
      wIdx === windows.length - 1 ? totalSec : Math.min(totalSec, win.endSec + 0.55);
    if (endAt <= startAt + 0.2) return;

    const spec = EMOTIONAL_SCENE_PROGRESSIONS[wIdx % EMOTIONAL_SCENE_PROGRESSIONS.length];

    // Warm string underscore pad
    const padEnv = offline.createGain();
    const fadeIn = Math.min(0.95, (endAt - startAt) * 0.28);
    const fadeOut = Math.min(1.15, (endAt - startAt) * 0.32);
    const swellGain = wIdx === 4 ? stringsLevel * 1.25 : stringsLevel;
    padEnv.gain.setValueAtTime(0.0001, startAt);
    padEnv.gain.linearRampToValueAtTime(swellGain, startAt + fadeIn);
    padEnv.gain.setValueAtTime(swellGain * 0.92, Math.max(startAt + fadeIn, endAt - fadeOut));
    padEnv.gain.linearRampToValueAtTime(0.0001, endAt);
    padEnv.connect(musicDryGain);
    padEnv.connect(reverb);

    const padFilter = offline.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = audioStyle === 'cinematic_rose_strings' ? 1150 : 880;
    padFilter.connect(padEnv);

    spec.pad.forEach((f, idx) => {
      const osc = offline.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * 5;
      osc.connect(padFilter);
      osc.start(startAt);
      osc.stop(Math.min(totalSec, endAt + 0.02));
    });

    // Warm left-hand piano bass octaves at scene start & midpoint
    spec.bass.forEach((bassFreq, bIdx) => {
      const tBass = startAt + bIdx * 0.14;
      scheduleEmotionalPianoNote(
        offline,
        musicDryGain,
        reverb,
        bassFreq,
        tBass,
        Math.min(3.4, win.scene.durationSec * 0.65),
        bIdx === 0 ? 0.34 : 0.25,
        totalSec,
        -0.28
      );
    });

    if (win.scene.durationSec >= 4.2) {
      const midT = startAt + win.scene.durationSec * 0.5;
      scheduleEmotionalPianoNote(
        offline,
        musicDryGain,
        reverb,
        spec.bass[0] * 1.5,
        midT,
        2.6,
        0.24,
        totalSec,
        -0.22
      );
    }

    // Expressive right-hand emotional piano motif (~0.44s rhythmic flow)
    const stepSec = audioStyle === 'velvet_piano_chill' ? 0.52 : 0.44;
    let beatIdx = 0;
    for (let pt = startAt + 0.08; pt < win.endSec - 0.18; pt += stepSec, beatIdx++) {
      if (wIdx === windows.length - 1 && pt > totalSec - 2.3) break;
      const melodyFreq = spec.melody[beatIdx % spec.melody.length];
      const isAccent = beatIdx % 4 === 0 || beatIdx % 4 === 2;
      const climaxBoost = wIdx === 4 ? 1.15 : 1.0;
      const vel = (isAccent ? 0.27 : 0.19) * climaxBoost;
      const panSpread = ((beatIdx % 5) - 2) * 0.11;

      scheduleEmotionalPianoNote(
        offline,
        musicDryGain,
        reverb,
        melodyFreq,
        pt,
        1.75,
        vel,
        totalSec,
        panSpread
      );
    }

    // Final tender high resolved octave chime chord on Scene 7 (~36.0s before 3.5s fade-out)
    if (wIdx === windows.length - 1) {
      const resTime = Math.min(totalSec - 2.8, startAt + 1.8);
      if (resTime > startAt) {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          scheduleEmotionalPianoNote(
            offline,
            musicDryGain,
            reverb,
            f,
            resTime + idx * 0.09,
            3.2,
            0.22,
            totalSec,
            0.12 * (idx - 1.5)
          );
        });
      }
    }
  });

  // 2. Engaging Hook & Scene-Cut Piano Sparkle / Silk Whoosh SFX (Attract Attention!)
  // Create silky filtered noise burst buffer
  const noiseLength = Math.floor(sampleRate * 0.55);
  const noiseBuffer = offline.createBuffer(1, noiseLength, sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) {
    const progress = i / noiseLength;
    noiseData[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * progress);
  }

  // Opening 0.05s Viewer Hook Shimmer! (F5 -> A5 -> C6 sparkle immediately catches ear)
  scheduleSparkleChimeSfx(
    offline,
    sfxDryGain,
    sfxReverb,
    0.04,
    totalSec,
    [698.46, 880.0, 1046.5, 1396.91],
    0.26
  );

  for (let i = 1; i < windows.length; i++) {
    const win = windows[i];
    if (win.startSec >= totalSec - 1.2) continue;

    // Silky velvet curtain air whoosh
    const noiseSrc = offline.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    const bp = offline.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(340, win.startSec);
    bp.frequency.exponentialRampToValueAtTime(1450, win.startSec + 0.42);
    bp.Q.value = 1.6;

    const sfxEnv = offline.createGain();
    sfxEnv.gain.setValueAtTime(0.001, win.startSec);
    sfxEnv.gain.linearRampToValueAtTime(0.24, win.startSec + 0.12);
    sfxEnv.gain.exponentialRampToValueAtTime(0.0001, win.startSec + 0.52);

    noiseSrc.connect(bp);
    bp.connect(sfxEnv);
    sfxEnv.connect(sfxDryGain);
    sfxEnv.connect(sfxReverb);
    noiseSrc.start(win.startSec);

    // Delicate 3-note emotional piano/bell transition chime synced to scene cut
    const chimeNotes =
      i % 2 === 1 ? [1046.5, 1318.51, 1567.98] : [880.0, 1174.66, 1396.91];
    scheduleSparkleChimeSfx(
      offline,
      sfxDryGain,
      sfxReverb,
      win.startSec + 0.02,
      totalSec,
      chimeNotes,
      0.16
    );

    // Warm deep cinema sub swell on Grand 200-Rose Climax (Scene 5) & Preorder Finale (Scene 7)
    if (win.scene.sceneNumber === 5 || win.scene.sceneNumber === 7) {
      const subOsc = offline.createOscillator();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(98, win.startSec);
      subOsc.frequency.exponentialRampToValueAtTime(44, win.startSec + 0.55);
      const subEnv = offline.createGain();
      subEnv.gain.setValueAtTime(0.38, win.startSec);
      subEnv.gain.exponentialRampToValueAtTime(0.0001, win.startSec + 0.62);
      subOsc.connect(subEnv);
      subEnv.connect(sfxDryGain);
      subOsc.start(win.startSec);
      subOsc.stop(win.startSec + 0.64);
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

  const key = buildAudioCacheKey(audioCfg, scenes, sampleRate);
  const cached = renderedAudioCache.get(key);
  if (cached) return cached;

  const existingPromise = inflightAudioPromises.get(key);
  if (existingPromise) return existingPromise;

  const job = (async (): Promise<AudioBuffer | null> => {
    try {
      let result: AudioBuffer | null = null;
      if (audioCfg.mode === 'uploaded') {
        if (!audioCfg.uploadedAudioUrl) return null;
        const response = await fetch(audioCfg.uploadedAudioUrl);
        const arrBuf = await response.arrayBuffer();
        const ctx = new AudioContext();
        const decoded = await ctx.decodeAudioData(arrBuf);
        await ctx.close();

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

        result = await offline.startRendering();
      } else {
        result = await synthesizeAtelierScoreBuffer(
          scenes,
          audioCfg.musicVolume,
          audioCfg.sfxVolume,
          sampleRate,
          audioCfg.audioStyle || 'emotional_piano_sfx'
        );
      }

      if (result) {
        if (renderedAudioCache.size > 12) {
          const oldest = renderedAudioCache.keys().next().value;
          if (oldest) renderedAudioCache.delete(oldest);
        }
        renderedAudioCache.set(key, result);
      }
      return result;
    } catch {
      return null;
    } finally {
      inflightAudioPromises.delete(key);
    }
  })();

  inflightAudioPromises.set(key, job);
  return job;
}
