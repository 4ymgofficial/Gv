import { Muxer, ArrayBufferTarget } from 'mp4-muxer';
import {
  BrandColors,
  CarouselData,
  MotionCampaignConfig,
  StudioFontId,
  TextureLayerConfig,
} from '../types';
import { MOTION_ASPECT_DIMENSIONS, getTotalMotionDuration } from '../data/motionCampaign';
import { LoadedMotionAssets, renderMotionFrame } from './motionRenderer';
import { prepareAudioBufferForMotion } from './motionAudioEngine';

export type MotionExportQuality = 'ultra' | 'standard';

export interface VideoExportResult {
  blob: Blob;
  filename: string;
  formatLabel: string;
  resolutionLabel: string;
  renderElapsedSec: number;
}

/**
 * Capture an ultra-sharp PNG or JPEG promo still directly from any timestamp of the Motion Studio timeline.
 */
export async function captureMotionSnapshotDataUrl(
  campaign: MotionCampaignConfig,
  timeSec: number,
  assets: LoadedMotionAssets,
  headingFontId: StudioFontId,
  bodyFontId: StudioFontId,
  format: 'png' | 'jpeg' = 'jpeg',
  textureLayer?: TextureLayerConfig,
  brandColors?: BrandColors,
  carouselData?: CarouselData,
  slideTextures?: Record<number, TextureLayerConfig>
): Promise<{ dataUrl: string; width: number; height: number }> {
  await document.fonts.ready;
  const dims = MOTION_ASPECT_DIMENSIONS[campaign.aspectRatio];
  const scale = 2; // 2x supersampled promo still (e.g. 2160x3840)
  const w = dims.width * scale;
  const h = dims.height * scale;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Unable to acquire 2D canvas context');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  renderMotionFrame(ctx, w, h, {
    timeSec,
    scenes: campaign.scenes,
    assets,
    headingFontId,
    bodyFontId,
    textureLayer,
    slideTextures,
    brandColors,
    carouselData,
  });

  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return {
    dataUrl: canvas.toDataURL(mime, format === 'jpeg' ? 0.98 : 1.0),
    width: w,
    height: h,
  };
}

function waitForEncoderSlot(encoder: VideoEncoder, maxQueue = 12): Promise<void> {
  if (encoder.encodeQueueSize <= maxQueue) return Promise.resolve();
  return new Promise((resolve) => {
    const onDequeue = () => {
      if (encoder.encodeQueueSize <= maxQueue) {
        encoder.removeEventListener('dequeue', onDequeue);
        clearTimeout(safetyTimer);
        resolve();
      }
    };
    const safetyTimer = setTimeout(() => {
      encoder.removeEventListener('dequeue', onDequeue);
      resolve();
    }, 35);
    encoder.addEventListener('dequeue', onDequeue);
  });
}

export async function exportMotionCampaignVideo(
  campaign: MotionCampaignConfig,
  assets: LoadedMotionAssets,
  headingFontId: StudioFontId,
  bodyFontId: StudioFontId,
  onProgress: (status: string, percent: number) => void,
  textureLayer?: TextureLayerConfig,
  brandColors?: BrandColors,
  carouselData?: CarouselData,
  qualityPreset: MotionExportQuality = 'ultra',
  slideTextures?: Record<number, TextureLayerConfig>
): Promise<VideoExportResult> {
  const startedAtMs = performance.now();
  await document.fonts.ready;

  const dims = MOTION_ASPECT_DIMENSIONS[campaign.aspectRatio];
  const width = dims.width;
  const height = dims.height;
  const fps = campaign.fps || 30;
  const totalSec = Math.max(2, getTotalMotionDuration(campaign.scenes));
  const totalFrames = Math.round(totalSec * fps);

  // High-clarity broadcast H.264 target bitrates
  const targetVideoBitrate =
    qualityPreset === 'ultra' ? (fps === 60 ? 22_000_000 : 16_000_000) : 11_000_000;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    throw new Error('Could not initialize 2D rendering canvas for video export.');
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  onProgress("Loading emotional piano & SFX audio master...", 4);
  const audioBuffer = await prepareAudioBufferForMotion(
    campaign.audio,
    campaign.scenes,
    44100
  );

  const hasWebCodecs = typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined';

  if (hasWebCodecs) {
    let audioCodecType: 'aac' | undefined;
    let canEncodeAudio = false;

    if (audioBuffer && typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined') {
      try {
        const aacSupport = await AudioEncoder.isConfigSupported({
          codec: 'mp4a.40.2',
          numberOfChannels: 2,
          sampleRate: audioBuffer.sampleRate,
          bitrate: 256000,
        });
        if (aacSupport.supported) {
          audioCodecType = 'aac';
          canEncodeAudio = true;
        }
      } catch {
        canEncodeAudio = false;
      }
    }

    // Prefer GPU hardware acceleration first, then standard H.264 High -> Main -> Baseline
    const codecCandidates = ['avc1.640033', 'avc1.64002A', 'avc1.4D002A', 'avc1.42001F'];
    const accelModes: HardwareAcceleration[] = ['prefer-hardware', 'no-preference'];
    let selectedConfig: VideoEncoderConfig | null = null;

    outer: for (const accel of accelModes) {
      for (const codec of codecCandidates) {
        const candidate: VideoEncoderConfig = {
          codec,
          width,
          height,
          bitrate: targetVideoBitrate,
          framerate: fps,
          bitrateMode: 'variable',
          hardwareAcceleration: accel,
        };
        try {
          const res = await VideoEncoder.isConfigSupported(candidate);
          if (res.supported) {
            selectedConfig = candidate;
            break outer;
          }
        } catch {
          // Try next profile
        }
      }
    }

    if (selectedConfig) {
      const target = new ArrayBufferTarget();
      const muxer = new Muxer({
        target,
        video: {
          codec: 'avc',
          width,
          height,
        },
        ...(canEncodeAudio && audioCodecType
          ? {
              audio: {
                codec: audioCodecType,
                numberOfChannels: 2,
                sampleRate: audioBuffer!.sampleRate,
              },
            }
          : {}),
        fastStart: 'in-memory',
      });

      let encoderError: Error | null = null;

      const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (err) => {
          encoderError = err;
        },
      });
      videoEncoder.configure(selectedConfig);

      let audioEncoder: AudioEncoder | null = null;
      if (canEncodeAudio && audioBuffer) {
        audioEncoder = new AudioEncoder({
          output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
          error: (err) => {
            encoderError = err;
          },
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          numberOfChannels: 2,
          sampleRate: audioBuffer.sampleRate,
          bitrate: 256000,
        });
      }

      // Pre-encode AAC audio immediately in parallel/upfront while video renders fast
      const audioEncodingPromise = (async () => {
        if (!audioEncoder || !audioBuffer) return;
        const sr = audioBuffer.sampleRate;
        const chunkFrames = 8192;
        const left = audioBuffer.getChannelData(0);
        const right =
          audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : left;

        for (let offset = 0; offset < audioBuffer.length; offset += chunkFrames) {
          const len = Math.min(chunkFrames, audioBuffer.length - offset);
          const planar = new Float32Array(len * 2);
          planar.set(left.subarray(offset, offset + len), 0);
          planar.set(right.subarray(offset, offset + len), len);

          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: len,
            numberOfChannels: 2,
            timestamp: Math.round((offset / sr) * 1_000_000),
            data: planar,
          });
          audioEncoder.encode(audioData);
          audioData.close();
        }
        await audioEncoder.flush();
      })();

      const frameDurationUs = Math.round(1_000_000 / fps);
      const progressStep = Math.max(15, Math.round(totalFrames / 32));

      for (let f = 0; f < totalFrames; f++) {
        if (encoderError) throw encoderError;
        const timeSec = f / fps;

        renderMotionFrame(ctx, width, height, {
          timeSec,
          scenes: campaign.scenes,
          assets,
          headingFontId,
          bodyFontId,
          textureLayer,
          slideTextures,
          brandColors,
          carouselData,
        });

        const frame = new VideoFrame(canvas, {
          timestamp: f * frameDurationUs,
          duration: frameDurationUs,
        });
        videoEncoder.encode(frame, { keyFrame: f % (fps * 2) === 0 });
        frame.close();

        if (videoEncoder.encodeQueueSize > 12) {
          await waitForEncoderSlot(videoEncoder, 8);
        }

        if (f % progressStep === 0) {
          const pct = Math.min(93, Math.round(6 + (f / totalFrames) * 87));
          onProgress(
            `Fast-Rendering ${campaign.aspectRatio} MP4 (${width}×${height} · ${fps}fps): ${f + 1}/${totalFrames}`,
            pct
          );
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      onProgress('Finalizing MP4 video + AAC piano soundtrack...', 96);
      await Promise.all([videoEncoder.flush(), audioEncodingPromise]);
      muxer.finalize();

      const blob = new Blob([target.buffer], { type: 'video/mp4' });
      const slug = campaign.aspectRatio.replace(':', 'x');
      const renderElapsedSec = Number(((performance.now() - startedAtMs) / 1000).toFixed(2));
      return {
        blob,
        filename: `Grace_and_Vine_Valentines_Preorder_2027_${slug}_${fps}fps.mp4`,
        formatLabel: canEncodeAudio
          ? `MP4 Master (${fps}fps H.264 + 256kbps AAC)`
          : `MP4 Master (${fps}fps H.264)`,
        resolutionLabel: `${width}×${height}`,
        renderElapsedSec,
      };
    }
  }

  // Fallback: Real-time MediaRecorder capture if browser lacks WebCodecs H.264
  onProgress('Capturing High-Bitrate motion stream (fallback encoder)...', 10);
  const stream = canvas.captureStream(fps);
  const mimeCandidates = ['video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  const chosenMime =
    mimeCandidates.find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) ||
    'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType: chosenMime,
    videoBitsPerSecond: 14_000_000,
  });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise<VideoExportResult>((resolve, reject) => {
    recorder.onstop = () => {
      const ext = chosenMime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: chosenMime });
      const renderElapsedSec = Number(((performance.now() - startedAtMs) / 1000).toFixed(2));
      resolve({
        blob,
        filename: `Grace_and_Vine_Valentines_Preorder_2027_${campaign.aspectRatio.replace(':', 'x')}.${ext}`,
        formatLabel: `High-Bitrate ${ext.toUpperCase()}`,
        resolutionLabel: `${width}×${height}`,
        renderElapsedSec,
      });
    };
    recorder.onerror = () => reject(new Error('Fallback video recording failed'));

    recorder.start();
    const startMs = performance.now();
    const step = () => {
      const elapsedSec = (performance.now() - startMs) / 1000;
      if (elapsedSec >= totalSec) {
        recorder.stop();
        return;
      }
      renderMotionFrame(ctx, width, height, {
        timeSec: elapsedSec,
        scenes: campaign.scenes,
        assets,
        headingFontId,
        bodyFontId,
        textureLayer,
        slideTextures,
        brandColors,
        carouselData,
      });
      onProgress(
        `Capturing motion video (${elapsedSec.toFixed(1)}s / ${totalSec.toFixed(0)}s)`,
        Math.min(95, Math.round((elapsedSec / totalSec) * 95))
      );
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
