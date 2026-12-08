import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Film,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Upload,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  CarouselData,
  FloralPhotoId,
  MotionAspectRatio,
  MotionAudioMode,
  MotionCampaignConfig,
  MotionSceneConfig,
  MotionSceneTransition,
  MotionTextAnimation,
  StudioFontId,
  StylePreferences,
} from '../types';
import {
  DEFAULT_MOTION_CAMPAIGN,
  MOTION_ASPECT_DIMENSIONS,
  MOTION_TEXT_ANIMATION_LABELS,
  MOTION_TRANSITION_LABELS,
  MOTION_VIBE_PRESETS,
  createDefault40sScenes,
  getSceneTimelineWindows,
  getTotalMotionDuration,
} from '../data/motionCampaign';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import {
  LoadedMotionAssets,
  preloadMotionAssets,
  renderMotionFrame,
} from '../utils/motionRenderer';
import { prepareAudioBufferForMotion } from '../utils/motionAudioEngine';
import {
  MotionExportQuality,
  captureMotionSnapshotDataUrl,
  exportMotionCampaignVideo,
} from '../utils/motionVideoExporter';
import { downloadDataUrlAsFile } from '../utils/slideExporter';

interface MotionStudioProps {
  brandAssets: BrandAssetsState;
  preferences: StylePreferences;
  brandColors?: BrandColors;
  carouselData?: CarouselData;
  triggerNotification: (msg: string) => void;
}

function formatTimeSec(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  const tenths = Math.floor((s % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${tenths}`;
}

export const MotionStudio: React.FC<MotionStudioProps> = ({
  brandAssets,
  preferences,
  brandColors,
  carouselData,
  triggerNotification,
}) => {
  const [campaign, setCampaign] = useState<MotionCampaignConfig>(DEFAULT_MOTION_CAMPAIGN);
  const [activeVibeId, setActiveVibeId] = useState<string>('valentines_editorial');
  const [exportQuality, setExportQuality] = useState<MotionExportQuality>('ultra');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState<number>(0);
  const [assets, setAssets] = useState<LoadedMotionAssets>({ photos: {}, masterLogo: null });
  const [assetsReady, setAssetsReady] = useState<boolean>(false);

  const [isExportingVideo, setIsExportingVideo] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<string>('');
  const [exportPercent, setExportPercent] = useState<number>(0);
  const [mobileMotionTab, setMobileMotionTab] = useState<'stage' | 'controls'>('stage');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioSrcRef = useRef<AudioBufferSourceNode | null>(null);

  const totalDuration = useMemo(
    () => getTotalMotionDuration(campaign.scenes),
    [campaign.scenes]
  );

  const timelineWindows = useMemo(
    () => getSceneTimelineWindows(campaign.scenes),
    [campaign.scenes]
  );

  // Preload 4x supersampled vector floral illustrations matched to active theme + untouched Master PNG Logo
  useEffect(() => {
    let cancelled = false;
    setAssetsReady(false);
    preloadMotionAssets(brandAssets.masterLogoUrl, brandColors).then((loaded) => {
      if (!cancelled) {
        setAssets(loaded);
        setAssetsReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [brandAssets.masterLogoUrl, brandColors]);

  const headingFontId = (preferences.serifFont || 'cormorant') as StudioFontId;
  const bodyFontId = (preferences.sansFont || 'dmsans') as StudioFontId;

  // Render crisp preview frame onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dims = MOTION_ASPECT_DIMENSIONS[campaign.aspectRatio];
    const previewScale = dims.width > 1200 ? 0.68 : 0.75;
    const pw = Math.round(dims.width * previewScale);
    const ph = Math.round(dims.height * previewScale);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }

    renderMotionFrame(ctx, pw, ph, {
      timeSec: currentTime,
      scenes: campaign.scenes,
      assets,
      headingFontId,
      bodyFontId,
      textureLayer: preferences.textureLayer,
      brandColors,
      carouselData,
    });
  }, [
    currentTime,
    campaign.scenes,
    campaign.aspectRatio,
    assets,
    assetsReady,
    headingFontId,
    bodyFontId,
    preferences.textureLayer,
    brandColors,
    carouselData,
  ]);

  const stopAudioPlayback = () => {
    try {
      if (audioSrcRef.current) {
        audioSrcRef.current.stop();
        audioSrcRef.current.disconnect();
        audioSrcRef.current = null;
      }
    } catch {
      // Ignore already-stopped node
    }
  };

  useEffect(() => {
    return () => {
      stopAudioPlayback();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Playback loop + Web Audio synchronization
  useEffect(() => {
    if (!isPlaying) {
      stopAudioPlayback();
      return;
    }

    let rafId = 0;
    let cancelled = false;
    let lastMs = performance.now();

    const startAudioFromOffset = async (offsetSec: number) => {
      if (campaign.audio.mode === 'none') return;
      if (campaign.audio.mode === 'uploaded' && !campaign.audio.uploadedAudioUrl) return;

      const buf = await prepareAudioBufferForMotion(
        campaign.audio,
        campaign.scenes,
        44100
      );
      if (cancelled || !buf) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      stopAudioPlayback();

      const src = audioCtxRef.current.createBufferSource();
      src.buffer = buf;
      src.connect(audioCtxRef.current.destination);
      const safeOffset = Math.max(0, Math.min(buf.duration - 0.1, offsetSec));
      src.start(0, safeOffset);
      audioSrcRef.current = src;
    };

    startAudioFromOffset(timeRef.current);

    const tick = (nowMs: number) => {
      if (cancelled) return;
      const dt = (nowMs - lastMs) / 1000;
      lastMs = nowMs;

      let next = timeRef.current + dt;
      if (next >= totalDuration) {
        next = 0;
        timeRef.current = 0;
        setCurrentTime(0);
        setIsPlaying(false);
        return;
      }
      timeRef.current = next;
      setCurrentTime(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      stopAudioPlayback();
    };
  }, [isPlaying, totalDuration, campaign.audio, campaign.scenes]);

  const handleSeek = (nextSec: number) => {
    const clamped = Math.max(0, Math.min(totalDuration - 0.01, nextSec));
    timeRef.current = clamped;
    setCurrentTime(clamped);
    if (isPlaying) {
      setIsPlaying(false);
    }
    const winIdx = timelineWindows.findIndex(
      (w) => clamped >= w.startSec && clamped < w.endSec
    );
    if (winIdx >= 0) setSelectedSceneIdx(winIdx);
  };

  const handleTogglePlay = () => {
    if (currentTime >= totalDuration - 0.05) {
      timeRef.current = 0;
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const updateSelectedScene = (patch: Partial<MotionSceneConfig>) => {
    setCampaign((prev) => {
      const nextScenes = [...prev.scenes];
      nextScenes[selectedSceneIdx] = {
        ...nextScenes[selectedSceneIdx],
        ...patch,
      };
      return { ...prev, scenes: nextScenes };
    });
  };

  const handleApplyVibe = (vibeId: string) => {
    const preset = MOTION_VIBE_PRESETS.find((v) => v.id === vibeId);
    if (!preset) return;
    setIsPlaying(false);
    timeRef.current = 0;
    setCurrentTime(0);
    setSelectedSceneIdx(0);
    setActiveVibeId(vibeId);
    setCampaign((prev) => ({
      ...prev,
      scenes: preset.apply(prev.scenes),
    }));
    triggerNotification(`Applied "${preset.name}" Valentine's 2027 Motion Vibe`);
  };

  const handleResetTo40s = () => {
    setIsPlaying(false);
    timeRef.current = 0;
    setCurrentTime(0);
    setSelectedSceneIdx(0);
    setActiveVibeId('valentines_editorial');
    setCampaign((prev) => ({
      ...prev,
      scenes: createDefault40sScenes(),
    }));
    triggerNotification("Restored Valentine's Preorder 2027 40.0s storyboard");
  };

  const handleUploadAudioFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCampaign((prev) => ({
      ...prev,
      audio: {
        ...prev.audio,
        mode: 'uploaded',
        uploadedAudioUrl: url,
        uploadedAudioName: file.name,
      },
    }));
    triggerNotification(`Loaded soundtrack: ${file.name}`);
    e.target.value = '';
  };

  const handleSnapshotStill = async () => {
    try {
      const res = await captureMotionSnapshotDataUrl(
        campaign,
        currentTime,
        assets,
        headingFontId,
        bodyFontId,
        'jpeg',
        preferences.textureLayer,
        brandColors,
        carouselData
      );
      const slug = campaign.aspectRatio.replace(':', 'x');
      await downloadDataUrlAsFile(
        res.dataUrl,
        `Grace_and_Vine_Valentines_2027_Frame_${slug}.jpg`
      );
      triggerNotification(`Saved crisp promo still (${res.width}×${res.height}px JPEG)`);
    } catch (err: any) {
      triggerNotification(`Snapshot error: ${err?.message || 'Failed'}`);
    }
  };

  const handleExportMp4 = async () => {
    setIsPlaying(false);
    setIsExportingVideo(true);
    setExportPercent(2);
    setExportStatus("Preparing Valentine's Preorder 2027 master export...");
    try {
      const res = await exportMotionCampaignVideo(
        campaign,
        assets,
        headingFontId,
        bodyFontId,
        (status, pct) => {
          setExportStatus(status);
          setExportPercent(pct);
        },
        preferences.textureLayer,
        brandColors,
        carouselData,
        exportQuality
      );

      const url = URL.createObjectURL(res.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      triggerNotification(
        `Exported ${res.resolutionLabel} ${res.formatLabel} (${totalDuration.toFixed(1)}s)`
      );
    } catch (err: any) {
      triggerNotification(`Video export error: ${err?.message || 'Unable to encode video'}`);
    } finally {
      setIsExportingVideo(false);
      setExportStatus('');
      setExportPercent(0);
    }
  };

  const activeScene = campaign.scenes[selectedSceneIdx] || campaign.scenes[0];
  const dims = MOTION_ASPECT_DIMENSIONS[campaign.aspectRatio];
  const stageAspectStyle: React.CSSProperties = {
    aspectRatio: `${dims.width} / ${dims.height}`,
    maxHeight: campaign.aspectRatio === '16:9' ? '440px' : '540px',
  };

  const currentPlaybackSceneIdx = timelineWindows.findIndex(
    (w) => currentTime >= w.startSec && currentTime < w.endSec
  );

  return (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden bg-[#FAF6F0]">
      <input
        ref={audioInputRef}
        type="file"
        accept="audio/mpeg,audio/wav,audio/mp4,audio/ogg,audio/*"
        className="hidden"
        onChange={handleUploadAudioFile}
      />

      {/* Mobile Compact Switcher */}
      <div className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-white border-b border-[#D9C2B6] shrink-0">
        <button
          type="button"
          onClick={() => setMobileMotionTab('stage')}
          className={`flex-1 py-2 rounded text-xs font-semibold cursor-pointer ${
            mobileMotionTab === 'stage'
              ? 'bg-[#5D1F28] text-[#FAF6F0]'
              : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6]'
          }`}
        >
          Reel Preview &amp; Export
        </button>
        <button
          type="button"
          onClick={() => setMobileMotionTab('controls')}
          className={`flex-1 py-2 rounded text-xs font-semibold cursor-pointer ${
            mobileMotionTab === 'controls'
              ? 'bg-[#5D1F28] text-[#FAF6F0]'
              : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6]'
          }`}
        >
          7 Scenes &amp; Audio
        </button>
      </div>

      {/* LEFT SIDEBAR: Storyboard, Valentine's 2027 Vibes, Transitions & Audio */}
      <aside
        className={`${
          mobileMotionTab === 'controls' ? 'flex' : 'hidden lg:flex'
        } w-full lg:w-[420px] bg-white border-r border-[#D9C2B6] p-4 lg:p-5 flex-1 lg:flex-none lg:h-full overflow-y-auto flex-col gap-4 text-xs shrink-0 pb-24 lg:pb-5`}
      >
        <div className="border-b border-[#D9C2B6] pb-3 flex items-start justify-between gap-2">
          <div>
            <span className="font-serif font-semibold text-[#5D1F28] text-lg flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C46D53]" />
              Valentine&apos;s 2027 Motion Studio
            </span>
            <p className="text-[11px] text-[#6D4548] mt-0.5">
              40s smooth promotional film synced to live prices, colours &amp; Jan 3–31 preorder dates.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetTo40s}
            className="flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] text-[10px] font-semibold text-[#5D1F28] hover:bg-[#FAF6F0] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            Reset 40.0s
          </button>
        </div>

        {/* Campaign Motion Vibes */}
        <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C46D53]" />
              Preorder Motion Vibes
            </span>
            <span className="text-[10px] text-[#6D4548]">Auto-synced pricing</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {MOTION_VIBE_PRESETS.map((vibe) => (
              <button
                key={vibe.id}
                type="button"
                onClick={() => handleApplyVibe(vibe.id)}
                className={`py-1.5 px-1.5 rounded text-[10px] font-semibold cursor-pointer text-center ${
                  activeVibeId === vibe.id
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'bg-white text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                }`}
                title={vibe.description}
              >
                {vibe.name}
              </button>
            ))}
          </div>
        </div>

        {/* Format, Frame Rate & Export Bitrate Quality */}
        <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">Format, FPS &amp; Master Quality</span>
            <span className="font-mono text-[10px] text-[#6D4548]">
              {dims.width}×{dims.height} · {campaign.fps} FPS
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {(['9:16', '4:5', '16:9', '1:1'] as MotionAspectRatio[]).map((ar) => (
              <button
                key={ar}
                onClick={() => setCampaign((p) => ({ ...p, aspectRatio: ar }))}
                className={`py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                  campaign.aspectRatio === ar
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                }`}
              >
                {ar}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <span className="text-[10px] text-[#6D4548] block mb-1">Frame Rate</span>
              <div className="grid grid-cols-2 gap-1">
                {([60, 30] as (60 | 30)[]).map((fpsOpt) => (
                  <button
                    key={fpsOpt}
                    onClick={() => setCampaign((p) => ({ ...p, fps: fpsOpt }))}
                    className={`py-1 rounded font-mono text-[10px] font-semibold cursor-pointer ${
                      campaign.fps === fpsOpt
                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                        : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                    }`}
                  >
                    {fpsOpt} FPS
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] text-[#6D4548] block mb-1">Export Quality</span>
              <div className="grid grid-cols-2 gap-1">
                {(
                  [
                    { id: 'ultra', label: 'Ultra 18M' },
                    { id: 'standard', label: 'Web 10M' },
                  ] as { id: MotionExportQuality; label: string }[]
                ).map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setExportQuality(q.id)}
                    className={`py-1 rounded font-mono text-[10px] font-semibold cursor-pointer ${
                      exportQuality === q.id
                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                        : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Audio & Music Studio Controls */}
        <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28] flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5 text-[#C46D53]" />
              Soundtrack &amp; Sound Effects
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 text-[10px] font-semibold">
            {(
              [
                { id: 'synthesized', label: 'Studio Score' },
                { id: 'uploaded', label: 'Custom MP3' },
                { id: 'none', label: 'Silent' },
              ] as { id: MotionAudioMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() =>
                  setCampaign((p) => ({
                    ...p,
                    audio: { ...p.audio, mode: opt.id },
                  }))
                }
                className={`py-1.5 px-1.5 rounded cursor-pointer ${
                  campaign.audio.mode === opt.id
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {campaign.audio.mode === 'synthesized' && (
            <p className="text-[10px] text-[#6D4548] leading-snug">
              Built-in orchestral strings, felted piano arpeggio, and transition SFX spanning all {totalDuration.toFixed(1)}s with a smooth 3.5s outro fade-out.
            </p>
          )}

          {campaign.audio.mode === 'uploaded' && (
            <div className="flex flex-col gap-1.5 bg-white p-2 rounded border border-[#D9C2B6]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#361318] truncate">
                  {campaign.audio.uploadedAudioName || 'Awaiting licensed MP3 / WAV upload'}
                </span>
                <button
                  type="button"
                  onClick={() => audioInputRef.current?.click()}
                  className="px-2 py-1 rounded bg-[#5D1F28] text-[#FAF6F0] text-[10px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Upload className="w-3 h-3" /> Upload Audio
                </button>
              </div>
            </div>
          )}

          {campaign.audio.mode !== 'none' && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
                  <span>Music Volume</span>
                  <span className="font-mono">{Math.round(campaign.audio.musicVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={campaign.audio.musicVolume}
                  onChange={(e) =>
                    setCampaign((p) => ({
                      ...p,
                      audio: { ...p.audio, musicVolume: parseFloat(e.target.value) },
                    }))
                  }
                  className="w-full accent-[#5D1F28]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
                  <span>Transition SFX</span>
                  <span className="font-mono">{Math.round(campaign.audio.sfxVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={campaign.audio.sfxVolume}
                  onChange={(e) =>
                    setCampaign((p) => ({
                      ...p,
                      audio: { ...p.audio, sfxVolume: parseFloat(e.target.value) },
                    }))
                  }
                  className="w-full accent-[#5D1F28]"
                />
              </div>
            </div>
          )}
        </div>

        {/* 7-Scene Storyboard Selector */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">7-Scene Storyboard</span>
            <span className="font-mono text-[10px] text-[#C46D53]">
              Total: {totalDuration.toFixed(1)}s
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {timelineWindows.map((win, idx) => {
              const isSelected = selectedSceneIdx === idx;
              const isPlayingHere = currentPlaybackSceneIdx === idx;
              return (
                <button
                  key={win.scene.id}
                  onClick={() => {
                    setSelectedSceneIdx(idx);
                    handleSeek(win.startSec + 0.35);
                  }}
                  className={`px-2.5 py-2 rounded border text-left flex items-center justify-between gap-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                      : isPlayingHere
                      ? 'border-[#C46D53] bg-[#FAF6F0]/60'
                      : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-[#5D1F28] block truncate">
                      {win.scene.title}
                    </span>
                    <span className="text-[10px] text-[#6D4548] truncate block">
                      {win.scene.headline}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#6D4548] shrink-0">
                    {formatTimeSec(win.startSec)}–{formatTimeSec(win.endSec)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Scene Detailed Properties */}
        {activeScene && (
          <div className="p-3 rounded-md bg-white border border-[#D9C2B6] flex flex-col gap-2.5">
            <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
              <span className="font-semibold text-[#5D1F28] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#C46D53]" />
                Edit {activeScene.title}
              </span>
              <span className="font-mono text-[10px] text-[#6D4548]">
                {activeScene.durationSec.toFixed(1)}s
              </span>
            </div>

            <label className="text-[10px] font-semibold text-[#5D1F28]">Headline</label>
            <input
              className="p-1.5 border border-[#D9C2B6] rounded font-semibold"
              value={activeScene.headline}
              onChange={(e) => updateSelectedScene({ headline: e.target.value })}
            />

            <label className="text-[10px] font-semibold text-[#5D1F28]">Subline</label>
            <input
              className="p-1.5 border border-[#D9C2B6] rounded"
              value={activeScene.subline}
              onChange={(e) => updateSelectedScene({ subline: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-semibold text-[#5D1F28] block mb-1">
                  Duration (s)
                </label>
                <input
                  type="number"
                  min={2}
                  max={14}
                  step={0.5}
                  className="w-full p-1.5 border border-[#D9C2B6] rounded font-mono"
                  value={activeScene.durationSec}
                  onChange={(e) =>
                    updateSelectedScene({
                      durationSec: Math.max(2, Math.min(14, parseFloat(e.target.value) || 4)),
                    })
                  }
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-[#5D1F28] block mb-1">
                  Vector Floral Scene
                </label>
                <select
                  className="w-full p-1.5 border border-[#D9C2B6] rounded bg-white"
                  value={activeScene.photoId}
                  onChange={(e) =>
                    updateSelectedScene({ photoId: e.target.value as FloralPhotoId })
                  }
                >
                  {FLORAL_PHOTO_LIST.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-semibold text-[#5D1F28] block mb-1">
                  Opening Transition
                </label>
                <select
                  className="w-full p-1.5 border border-[#D9C2B6] rounded bg-white"
                  value={activeScene.transition}
                  onChange={(e) =>
                    updateSelectedScene({
                      transition: e.target.value as MotionSceneTransition,
                    })
                  }
                >
                  {(
                    Object.keys(MOTION_TRANSITION_LABELS) as MotionSceneTransition[]
                  ).map((tr) => (
                    <option key={tr} value={tr}>
                      {MOTION_TRANSITION_LABELS[tr].name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-[#5D1F28] block mb-1">
                  Typography Motion
                </label>
                <select
                  className="w-full p-1.5 border border-[#D9C2B6] rounded bg-white"
                  value={activeScene.textAnimation}
                  onChange={(e) =>
                    updateSelectedScene({
                      textAnimation: e.target.value as MotionTextAnimation,
                    })
                  }
                >
                  {(
                    Object.keys(MOTION_TEXT_ANIMATION_LABELS) as MotionTextAnimation[]
                  ).map((ta) => (
                    <option key={ta} value={ta}>
                      {MOTION_TEXT_ANIMATION_LABELS[ta]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-medium">
                <input
                  type="checkbox"
                  checked={activeScene.lightSweep}
                  onChange={(e) => updateSelectedScene({ lightSweep: e.target.checked })}
                  className="accent-[#5D1F28]"
                />
                Warm Golden Light Sweep
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#6D4548]">Petals</span>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={activeScene.petalDensity}
                  onChange={(e) =>
                    updateSelectedScene({ petalDensity: parseInt(e.target.value, 10) })
                  }
                  className="w-20 accent-[#5D1F28]"
                />
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* CENTER STAGE: Live Motion Canvas Preview, Timeline Scrubber & High-Quality Export */}
      <main
        className={`${
          mobileMotionTab === 'stage' ? 'flex' : 'hidden lg:flex'
        } flex-1 flex-col items-center justify-between p-4 md:p-8 bg-[#F4EDE3] overflow-y-auto gap-4 lg:gap-5 pb-24 lg:pb-8`}
      >
        <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif font-semibold text-2xl text-[#5D1F28]">
              {campaign.title}
            </h2>
            <p className="text-xs text-[#6D4548]">
              {dims.label} · {totalDuration.toFixed(1)}s · {campaign.fps} FPS Master ({exportQuality === 'ultra' ? '18 Mbps H.264' : '10 Mbps H.264'})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSnapshotStill}
              disabled={!assetsReady}
              className="flex items-center gap-1.5 px-3 py-2 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer disabled:opacity-50"
              title="Export crisp 2x supersampled JPEG promo frame at current timestamp"
            >
              <Camera className="w-3.5 h-3.5 text-[#C46D53]" />
              <span>Save Frame (JPEG)</span>
            </button>

            <button
              type="button"
              onClick={handleExportMp4}
              disabled={isExportingVideo || !assetsReady}
              className="flex items-center gap-2 bg-[#5D1F28] text-[#FAF6F0] px-4 py-2 rounded text-xs font-semibold hover:bg-[#48151E] cursor-pointer disabled:opacity-50 shadow-sm"
            >
              <Video className="w-4 h-4" />
              <span>
                {isExportingVideo
                  ? `Exporting MP4 (${exportPercent}%)...`
                  : `Export HQ MP4 (${dims.width}×${dims.height})`}
              </span>
            </button>
          </div>
        </div>

        {/* Live Canvas Video Stage */}
        <div className="flex-1 w-full flex flex-col items-center justify-center min-h-0">
          <div
            className="relative rounded-md overflow-hidden shadow-2xl border border-[#B8965A] bg-[#24090E] flex items-center justify-center"
            style={stageAspectStyle}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain block"
              style={stageAspectStyle}
            />

            {!assetsReady && (
              <div className="absolute inset-0 bg-[#24090E]/80 flex items-center justify-center text-xs text-[#FAF6F0]">
                Preparing 4× crisp vector floral artwork &amp; PNG logo...
              </div>
            )}
          </div>
        </div>

        {/* Interactive Scrubber & 7-Scene Timeline Track */}
        <div className="w-full max-w-4xl bg-white rounded-md border border-[#D9C2B6] p-4 flex flex-col gap-3 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold cursor-pointer hover:bg-[#48151E]"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Preview'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSeek(0)}
                className="p-1.5 rounded border border-[#D9C2B6] text-[#5D1F28] hover:bg-[#FAF6F0] cursor-pointer"
                title="Rewind to 00:00"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-xs font-semibold text-[#5D1F28] ml-1">
                {formatTimeSec(currentTime)} / {formatTimeSec(totalDuration)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[#6D4548]">
              {campaign.audio.mode === 'none' ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#C46D53]" />
              )}
              <span>
                {campaign.audio.mode === 'synthesized'
                  ? 'Studio Score + SFX'
                  : campaign.audio.mode === 'uploaded'
                  ? campaign.audio.uploadedAudioName || 'Awaiting Custom Audio'
                  : 'Muted'}
              </span>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={Math.max(1, totalDuration - 0.05)}
            step={0.05}
            value={currentTime}
            onChange={(e) => handleSeek(parseFloat(e.target.value))}
            className="w-full accent-[#5D1F28] cursor-pointer"
          />

          {/* Proportional 7-Scene Blocks */}
          <div className="flex gap-1 w-full">
            {timelineWindows.map((win, idx) => {
              const pct = ((win.endSec - win.startSec) / totalDuration) * 100;
              const active = idx === currentPlaybackSceneIdx;
              return (
                <button
                  key={win.scene.id}
                  type="button"
                  onClick={() => {
                    setSelectedSceneIdx(idx);
                    handleSeek(win.startSec + 0.65);
                  }}
                  style={{ width: `${pct}%` }}
                  className={`py-1.5 px-1 rounded text-[10px] font-semibold truncate border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                      : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                  }`}
                  title={`${win.scene.title} (${win.scene.durationSec}s)`}
                >
                  S{win.scene.sceneNumber} · {win.scene.durationSec}s
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Export Progress Overlay */}
        {isExportingVideo && (
          <div className="fixed inset-0 bg-[#2E0E14]/70 backdrop-blur-xs flex items-center justify-center z-50">
            <div className="bg-[#FAF6F0] border border-[#B8965A] rounded-md px-6 py-5 max-w-md w-full text-center shadow-2xl flex flex-col gap-3">
              <h3 className="font-serif text-xl font-semibold text-[#5D1F28]">
                Exporting {campaign.aspectRatio} Valentine&apos;s 2027 Film
              </h3>
              <div className="w-full h-2 bg-[#D9C2B6]/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5D1F28] transition-all duration-150"
                  style={{ width: `${exportPercent}%` }}
                />
              </div>
              <p className="text-xs text-[#6D4548]">{exportStatus}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
