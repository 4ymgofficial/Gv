import { Muxer, ArrayBufferTarget } from 'mp4-muxer';
import { MotionCampaignConfig, StudioFontId, TextureLayerConfig } from '../types';
import { MOTION_ASPECT_DIMENSIONS, getTotalMotionDuration } from '../data/motionCampaign';
import { LoadedMotionAssets, renderMotionFrame } from './motionRenderer';
import { prepareAudioBufferForMotion } from './motionAudioEngine';

export interface VideoExportResult {
  blob: Blob;
  filename: string;
  formatLabel: string;
}

export async function exportMotionCampaignVideo(
  campaign: MotionCampaignConfig,
  assets: LoadedMotionAssets,
  headingFontId: StudioFontId,
  bodyFontId: StudioFontId,
  onProgress: (status: string, percent: number) => void,
  textureLayer?: TextureLayerConfig
): Promise<VideoExportResult> {
  await document.fonts.ready;

  const dims = MOTION_ASPECT_DIMENSIONS[campaign.aspectRatio];
  const width = dims.width;
  const height = dims.height;
  const fps = campaign.fps || 30;
  const totalSec = Math.max(2, getTotalMotionDuration(campaign.scenes));
  const totalFrames = Math.round(totalSec * fps);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D rendering canvas for video export.');
  }

  onProgress('Preparing soundtrack and audio stem...', 3);
  const audioBuffer = await prepareAudioBufferForMotion(
    campaign.audio,
    campaign.scenes,
    44100
  );

  // Prefer native WebCodecs + mp4-muxer for crisp deterministic MP4 output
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
          bitrate: 128000,
        });
        if (aacSupport.supported) {
          audioCodecType = 'aac';
          canEncodeAudio = true;
        }
      } catch {
        canEncodeAudio = false;
      }
    }

    const h264Config: VideoEncoderConfig = {
      codec: width >= 1920 || height >= 1920 ? 'avc1.4D002A' : 'avc1.42001F',
      width,
      height,
      bitrate: 7_500_000,
      framerate: fps,
    };

    const videoSupport = await VideoEncoder.isConfigSupported(h264Config);
    if (videoSupport.supported) {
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
      videoEncoder.configure(h264Config);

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
          bitrate: 128000,
        });
      }

      const frameDurationUs = Math.round(1_000_000 / fps);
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
        });

        const frame = new VideoFrame(canvas, {
          timestamp: f * frameDurationUs,
          duration: frameDurationUs,
        });
        videoEncoder.encode(frame, { keyFrame: f % (fps * 2) === 0 });
        frame.close();

        if (f % 10 === 0) {
          const pct = Math.min(92, Math.round(5 + (f / totalFrames) * 85));
          onProgress(`Rendering & encoding MP4 frame ${f + 1} / ${totalFrames}`, pct);
          // Yield to keep UI responsive
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      if (audioEncoder && audioBuffer) {
        onProgress('Encoding audio track...', 93);
        const sr = audioBuffer.sampleRate;
        const chunkFrames = 4096;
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
      }

      onProgress('Finalizing MP4 container...', 97);
      await videoEncoder.flush();
      muxer.finalize();

      const blob = new Blob([target.buffer], { type: 'video/mp4' });
      const slug = campaign.aspectRatio.replace(':', 'x');
      return {
        blob,
        filename: `Grace_and_Vine_Love_In_Full_Bloom_${slug}.mp4`,
        formatLabel: canEncodeAudio ? 'MP4 (H.264 + AAC Audio)' : 'MP4 (H.264 Video)',
      };
    }
  }

  // Fallback: Real-time MediaRecorder capture if browser lacks WebCodecs H.264
  onProgress('Recording motion canvas stream (fallback encoder)...', 10);
  const stream = canvas.captureStream(fps);
  const mimeCandidates = ['video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  const chosenMime =
    mimeCandidates.find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) ||
    'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType: chosenMime,
    videoBitsPerSecond: 6_000_000,
  });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise<VideoExportResult>((resolve, reject) => {
    recorder.onstop = () => {
      const ext = chosenMime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: chosenMime });
      resolve({
        blob,
        filename: `Grace_and_Vine_Love_In_Full_Bloom_${campaign.aspectRatio.replace(':', 'x')}.${ext}`,
        formatLabel: ext.toUpperCase(),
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
