import {
  MotionSceneConfig,
  MotionSceneTransition,
  MotionTextAnimation,
  StudioFontId,
  TextureLayerConfig,
} from '../types';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import { getSceneTimelineWindows, getTotalMotionDuration } from '../data/motionCampaign';
import { resolveFontCss } from '../brand/brandSystem';
import { generateTextureTileDataUrl } from './textureEngine';

export interface LoadedMotionAssets {
  photos: Record<string, HTMLImageElement>;
  masterLogo: HTMLImageElement | null;
}

const motionTexCache = new Map<string, HTMLImageElement>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function preloadMotionAssets(
  masterLogoUrl: string | null
): Promise<LoadedMotionAssets> {
  const photoEntries = await Promise.all(
    FLORAL_PHOTO_LIST.map(async (item) => {
      const img = await loadImage(item.src);
      return [item.id, img] as const;
    })
  );

  const photos: Record<string, HTMLImageElement> = {};
  for (const [id, img] of photoEntries) {
    if (img) photos[id] = img;
  }

  const masterLogo = masterLogoUrl ? await loadImage(masterLogoUrl) : null;
  return { photos, masterLogo };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 3);
}

function easeInOutQuad(t: number): number {
  const u = clamp01(t);
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  scale = 1,
  panX = 0,
  panY = 0
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  if (imgRatio > boxRatio) {
    drawH = h * scale;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * scale;
    drawH = drawW / imgRatio;
  }
  const x = (w - drawW) * 0.5 + panX * w;
  const y = (h - drawH) * 0.5 + panY * h;
  ctx.drawImage(img, x, y, drawW, drawH);
}

function drawRadialUnfoldingRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxRadius: number,
  bloomProgress: number,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);

  const rings = 4;
  for (let r = rings; r >= 1; r--) {
    const ringProgress = clamp01((bloomProgress - (r - 1) * 0.14) / 0.55);
    if (ringProgress <= 0) continue;
    const petalCount = 5 + r * 2;
    const radius = maxRadius * (0.28 + r * 0.18) * easeOutCubic(ringProgress);
    const petalLen = radius * 0.62;
    const petalWid = radius * 0.44;
    const rotOffset = r * 0.42 + (1 - ringProgress) * 0.35;

    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2 + rotOffset;
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(0, -radius * 0.45);

      const grad = ctx.createRadialGradient(0, -petalLen * 0.25, 2, 0, 0, petalLen);
      if (r === 1) {
        grad.addColorStop(0, '#5D1F28');
        grad.addColorStop(1, '#2E0E14');
      } else if (r === 2) {
        grad.addColorStop(0, '#A52835');
        grad.addColorStop(1, '#5D1F28');
      } else if (r === 3) {
        grad.addColorStop(0, '#D46B72');
        grad.addColorStop(1, '#8E1B24');
      } else {
        grad.addColorStop(0, '#F1C3AF');
        grad.addColorStop(0.5, '#C46D53');
        grad.addColorStop(1, '#7B1A24');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, petalLen * 0.25);
      ctx.bezierCurveTo(-petalWid, 0, -petalWid * 0.75, -petalLen, 0, -petalLen);
      ctx.bezierCurveTo(petalWid * 0.75, -petalLen, petalWid, 0, 0, petalLen * 0.25);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 246, 240, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawBotanicalLineArtParallax(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  tone: 'light' | 'burgundy'
) {
  ctx.save();
  ctx.strokeStyle = tone === 'light' ? 'rgba(250, 246, 240, 0.42)' : 'rgba(93, 31, 40, 0.26)';
  ctx.lineWidth = Math.max(1.5, w * 0.0022);
  const shiftY = (progress - 0.5) * h * 0.08;

  // Left graceful rose stem contour
  ctx.save();
  ctx.translate(w * 0.14, h * 0.76 - shiftY);
  ctx.scale(w * 0.0012, w * 0.0012);
  ctx.beginPath();
  ctx.moveTo(0, 220);
  ctx.bezierCurveTo(-18, 120, 24, 30, 8, -110);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(8, -135, 34, 42, 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2, 40);
  ctx.quadraticCurveTo(-68, 22, -74, -22);
  ctx.quadraticCurveTo(-24, -18, 2, 40);
  ctx.stroke();
  ctx.restore();

  // Right botanical stem contour
  ctx.save();
  ctx.translate(w * 0.86, h * 0.28 + shiftY);
  ctx.scale(w * 0.0011, w * 0.0011);
  ctx.beginPath();
  ctx.moveTo(0, -180);
  ctx.bezierCurveTo(20, -90, -16, 10, -4, 140);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-4, 162, 30, 38, -0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawDriftingPetals(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  count: number,
  avoidCenterBox?: { x: number; y: number; rw: number; rh: number; settleProgress?: number }
) {
  if (count <= 0) return;
  const palette = ['#8E1B24', '#C46D53', '#D47B8B', '#F1C3AF', '#5D1F28'];

  for (let i = 0; i < count; i++) {
    const seed = (i * 137.5) % 360;
    const speed = 0.07 + (i % 5) * 0.022;
    const settle = avoidCenterBox?.settleProgress ?? 0;
    const rawY = ((seed / 360 + timeSec * speed) % 1.2) - 0.1;

    // Distribute horizontally; if avoidCenterBox is active (Scene 7 logo reveal), bias toward edges
    let px = ((seed * 1.9 + Math.sin(timeSec * 1.2 + i) * 18) % 100) / 100;
    if (avoidCenterBox) {
      px = i % 2 === 0 ? 0.05 + (i % 5) * 0.036 : 0.95 - (i % 5) * 0.036;
    }

    let x = px * w;
    let y = (avoidCenterBox ? Math.min(0.92, rawY * (1 - settle * 0.35) + settle * (0.15 + (i % 6) * 0.13)) : rawY) * h;

    if (avoidCenterBox) {
      const dx = x - avoidCenterBox.x;
      const dy = y - avoidCenterBox.y;
      if (Math.abs(dx) < avoidCenterBox.rw && Math.abs(dy) < avoidCenterBox.rh) {
        x = dx < 0 ? avoidCenterBox.x - avoidCenterBox.rw - 12 : avoidCenterBox.x + avoidCenterBox.rw + 12;
      }
    }

    const size = Math.max(8, w * (0.011 + (i % 4) * 0.004));
    const rot = seed + timeSec * (0.9 + (i % 3) * 0.4) * (1 - settle * 0.8);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = palette[i % palette.length];
    ctx.globalAlpha = avoidCenterBox ? 0.88 : 0.72;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.9, -size * 0.4, size * 0.8, size * 0.85, 0, size);
    ctx.bezierCurveTo(-size * 0.85, size * 0.75, -size * 0.75, -size * 0.5, 0, -size);
    ctx.fill();
    ctx.restore();
  }
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawTransitionOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  transition: MotionSceneTransition,
  progress: number
) {
  // Runs cleanly during the opening 0.65s of a scene (progress 0 -> 1)
  if (progress >= 1) return;
  const inv = 1 - easeOutCubic(progress);

  ctx.save();
  switch (transition) {
    case 'iris_bloom': {
      ctx.fillStyle = '#2E0E14';
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      const radius = Math.hypot(w, h) * 0.6 * easeOutCubic(progress);
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2, true);
      ctx.fill('evenodd');
      break;
    }
    case 'petal_curtain': {
      ctx.fillStyle = 'rgba(72, 21, 30, 0.96)';
      ctx.fillRect(0, 0, w, h * inv);
      break;
    }
    case 'light_flash': {
      ctx.fillStyle = `rgba(250, 240, 224, ${inv * 0.85})`;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'split_wipe': {
      const bandW = (w / 2) * inv;
      ctx.fillStyle = '#48151E';
      ctx.fillRect(0, 0, bandW, h);
      ctx.fillRect(w - bandW, 0, bandW, h);
      break;
    }
    case 'architectural_slide': {
      ctx.fillStyle = '#FAF6F0';
      ctx.fillRect(w * (1 - inv), 0, w * inv, h);
      break;
    }
    case 'cross_zoom':
    case 'velvet_dissolve':
    default: {
      ctx.fillStyle = `rgba(46, 14, 20, ${inv * 0.9})`;
      ctx.fillRect(0, 0, w, h);
      break;
    }
  }
  ctx.restore();
}

export interface MotionRenderOptions {
  timeSec: number;
  scenes: MotionSceneConfig[];
  assets: LoadedMotionAssets;
  headingFontId: StudioFontId;
  bodyFontId: StudioFontId;
  textureLayer?: TextureLayerConfig;
}

export function renderMotionFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: MotionRenderOptions
) {
  const { timeSec, scenes, assets, headingFontId, bodyFontId, textureLayer } = opts;
  const totalSec = Math.max(2, getTotalMotionDuration(scenes));
  const clampedTime = Math.max(0, Math.min(totalSec - 0.001, timeSec));
  const windows = getSceneTimelineWindows(scenes);
  const activeWindow =
    windows.find((win) => clampedTime >= win.startSec && clampedTime < win.endSec) ||
    windows[windows.length - 1];

  const { scene, startSec, endSec } = activeWindow;
  const sceneDur = Math.max(2, endSec - startSec);
  const localT = clampedTime - startSec;
  const sceneProgress = clamp01(localT / sceneDur);

  const headingCss = resolveFontCss(headingFontId);
  const bodyCss = resolveFontCss(bodyFontId);

  ctx.clearRect(0, 0, w, h);

  // 1. Background Surface
  const bgMap: Record<MotionSceneConfig['backgroundTone'], string> = {
    burgundy_shadow: '#24090E',
    crimson_velvet: '#48151E',
    tuscan_terracotta: '#5D1F28',
    ivory_finale: '#FAF6F0',
  };
  ctx.fillStyle = bgMap[scene.backgroundTone] || '#24090E';
  ctx.fillRect(0, 0, w, h);

  const isIvoryFinale = Boolean(scene.showLogoReveal || scene.backgroundTone === 'ivory_finale');
  const zoom = 1 + (scene.cameraPush - 1) * easeInOutQuad(sceneProgress);

  // 2. Scene Visual Storytelling Layer
  const primaryPhoto = assets.photos[scene.photoId];
  const secondaryPhoto = scene.secondaryPhotoId ? assets.photos[scene.secondaryPhotoId] : undefined;

  if (isIvoryFinale) {
    // Soft radial linen warmth
    const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.05, w / 2, h / 2, w * 0.72);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, '#F2E5DD');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle hairline editorial border framing Scene 7
    const inset = Math.round(w * 0.045);
    ctx.strokeStyle = 'rgba(184, 150, 90, 0.55)';
    ctx.lineWidth = Math.max(1.5, w * 0.002);
    ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
  } else if (scene.sceneNumber === 2) {
    // Scene 2: Unfolding radial botanical bloom transitioning smoothly into real macro photography
    const photoFade = clamp01((sceneProgress - 0.35) / 0.45);
    if (primaryPhoto && photoFade > 0) {
      ctx.save();
      ctx.globalAlpha = easeOutCubic(photoFade);
      drawCoverImage(ctx, primaryPhoto, w, h, zoom, (sceneProgress - 0.5) * 0.03, 0);
      ctx.restore();
    }
    drawRadialUnfoldingRose(
      ctx,
      w * 0.5,
      h * 0.45,
      Math.min(w, h) * 0.48,
      clamp01(sceneProgress * 1.4),
      1 - photoFade * 0.82
    );
  } else if (scene.sceneNumber === 3 && primaryPhoto && secondaryPhoto) {
    // Scene 3: Rhythmic bouquet cut + botanical illustration parallax
    const cutProgress = clamp01((sceneProgress - 0.45) / 0.14);
    drawCoverImage(ctx, primaryPhoto, w, h, zoom, -sceneProgress * 0.03, 0);
    if (cutProgress > 0) {
      ctx.save();
      ctx.globalAlpha = cutProgress;
      drawCoverImage(ctx, secondaryPhoto, w, h, zoom * 1.03, sceneProgress * 0.025, 0);
      ctx.restore();
    }
    drawBotanicalLineArtParallax(ctx, w, h, sceneProgress, 'light');
  } else if (primaryPhoto) {
    drawCoverImage(ctx, primaryPhoto, w, h, zoom, (sceneProgress - 0.5) * 0.025, (sceneProgress - 0.5) * -0.015);
    if (secondaryPhoto && sceneProgress > 0.52) {
      const blend = easeOutCubic((sceneProgress - 0.52) / 0.25);
      ctx.save();
      ctx.globalAlpha = blend;
      drawCoverImage(ctx, secondaryPhoto, w, h, zoom * 1.02, 0, 0);
      ctx.restore();
    }
  }

  // 3. Atmospheric Scrim & Golden Light Sweep
  if (!isIvoryFinale) {
    const scrim = ctx.createLinearGradient(0, 0, 0, h);
    scrim.addColorStop(0, 'rgba(36, 9, 14, 0.42)');
    scrim.addColorStop(0.45, 'rgba(36, 9, 14, 0.22)');
    scrim.addColorStop(1, 'rgba(36, 9, 14, 0.82)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);
  }

  if (scene.lightSweep) {
    const sweepX = (sceneProgress * 1.6 - 0.3) * w;
    const sweepGrad = ctx.createLinearGradient(sweepX - w * 0.25, 0, sweepX + w * 0.25, h);
    sweepGrad.addColorStop(0, 'rgba(241, 195, 175, 0)');
    sweepGrad.addColorStop(0.5, isIvoryFinale ? 'rgba(184, 150, 90, 0.12)' : 'rgba(241, 195, 175, 0.18)');
    sweepGrad.addColorStop(1, 'rgba(241, 195, 175, 0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(0, 0, w, h);
  }

  // 4. Floating Rose Petals Layer (Avoids center logo bounds during Scene 7)
  if (isIvoryFinale) {
    const logoZone = {
      x: w * 0.5,
      y: h * 0.4,
      rw: w * 0.34,
      rh: h * 0.22,
      settleProgress: easeOutCubic(clamp01(sceneProgress * 1.25)),
    };
    drawDriftingPetals(ctx, w, h, clampedTime, scene.petalDensity, logoZone);
  } else {
    drawDriftingPetals(ctx, w, h, clampedTime, scene.petalDensity);
  }

  // 5. Top Clear Corner Brand Header on Scenes 1-6 (Official PNG Logo watermark strip, or full reveal in Scene 7)
  if (!isIvoryFinale && assets.masterLogo) {
    const badgeH = Math.round(h * 0.056);
    const ratio = assets.masterLogo.naturalWidth / Math.max(1, assets.masterLogo.naturalHeight);
    const badgeW = badgeH * ratio;
    const padX = badgeW * 0.18;
    const padY = badgeH * 0.16;
    const bx = (w - badgeW) * 0.5;
    const by = Math.round(h * 0.04);

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.fillRect(bx - padX, by - padY, badgeW + padX * 2, badgeH + padY * 2);
    ctx.drawImage(assets.masterLogo, bx, by, badgeW, badgeH);
    ctx.restore();
  }

  // 6. Scene 7 Official Master Logo Reveal OR Kinetic Editorial Typography
  const textEnter = easeOutCubic(clamp01((localT - 0.2) / 0.85));
  const animOffset = (anim: MotionTextAnimation): { dy: number; scale: number; alpha: number } => {
    switch (anim) {
      case 'scale_reveal':
        return { dy: 0, scale: 0.92 + 0.08 * textEnter, alpha: textEnter };
      case 'kinetic_split':
        return { dy: (1 - textEnter) * h * 0.025, scale: 1, alpha: textEnter };
      case 'letter_glide':
        return { dy: (1 - textEnter) * h * 0.012, scale: 1, alpha: textEnter };
      case 'editorial_rise':
      case 'blur_focus':
      default:
        return { dy: (1 - textEnter) * h * 0.032, scale: 1, alpha: textEnter };
    }
  };

  const motionOffset = animOffset(scene.textAnimation);

  if (isIvoryFinale) {
    // Center Official Master PNG Logo cleanly untouched
    const logoCenterY = h * 0.39;
    const revealScale = 0.94 + 0.06 * easeOutCubic(clamp01(localT / 1.1));
    ctx.save();
    ctx.globalAlpha = easeOutCubic(clamp01(localT / 0.75));
    ctx.translate(w / 2, logoCenterY);
    ctx.scale(revealScale, revealScale);

    if (assets.masterLogo) {
      const targetH = Math.min(h * 0.32, w * 0.54);
      const ratio = assets.masterLogo.naturalWidth / Math.max(1, assets.masterLogo.naturalHeight);
      const targetW = targetH * ratio;
      ctx.drawImage(assets.masterLogo, -targetW / 2, -targetH / 2, targetW, targetH);
    } else {
      ctx.fillStyle = '#5D1F28';
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(w * 0.04)}px ${headingCss}`;
      ctx.fillText('Upload Official PNG Logo', 0, 0);
    }
    ctx.restore();

    // Closing CTA + @gvfloral handle below the logo clear space
    ctx.save();
    ctx.globalAlpha = motionOffset.alpha;
    ctx.translate(0, motionOffset.dy);
    ctx.textAlign = 'center';

    ctx.fillStyle = '#B8965A';
    ctx.fillRect(w * 0.38, h * 0.62, w * 0.24, Math.max(1.5, w * 0.002));

    ctx.fillStyle = '#5D1F28';
    ctx.font = `600 ${Math.round(w * 0.044)}px ${headingCss}`;
    ctx.fillText(scene.headline, w / 2, h * 0.695);

    ctx.fillStyle = '#6D4548';
    ctx.font = `600 ${Math.round(w * 0.028)}px ${bodyCss}`;
    ctx.fillText(scene.kicker || '@gvfloral', w / 2, h * 0.745);

    ctx.fillStyle = '#C46D53';
    ctx.font = `italic 500 ${Math.round(w * 0.028)}px ${headingCss}`;
    ctx.fillText(scene.subline || 'Rooted in Grace', w / 2, h * 0.79);
    ctx.restore();
  } else {
    // Editorial Storytelling Text Placement
    const isCenterDramatic = scene.sceneNumber === 5 || scene.sceneNumber === 6 || scene.sceneNumber === 1;
    const textAnchorY = isCenterDramatic ? h * 0.68 : h * 0.72;
    const maxTextW = w * 0.82;

    ctx.save();
    ctx.globalAlpha = motionOffset.alpha;
    ctx.translate(w / 2, textAnchorY + motionOffset.dy);
    ctx.scale(motionOffset.scale, motionOffset.scale);
    ctx.textAlign = 'center';

    // Kicker
    ctx.fillStyle = '#F1C3AF';
    ctx.font = `600 ${Math.round(w * 0.023)}px ${bodyCss}`;
    ctx.fillText(scene.kicker.toUpperCase(), 0, -h * 0.11);

    // Main Headline wrapped cleanly
    const headFontSize = Math.round(w * (w > h ? 0.046 : 0.068));
    ctx.fillStyle = '#FDF8F0';
    ctx.font = `600 ${headFontSize}px ${headingCss}`;
    const lines = wrapTextLines(ctx, scene.headline, maxTextW);
    let cursorY = -h * 0.045;
    const lineStep = headFontSize * 1.06;
    for (const line of lines) {
      ctx.fillText(line, 0, cursorY);
      cursorY += lineStep;
    }

    // Subline
    ctx.fillStyle = '#FAF6F0';
    ctx.font = `400 ${Math.round(w * (w > h ? 0.022 : 0.031))}px ${bodyCss}`;
    const subLines = wrapTextLines(ctx, scene.subline, maxTextW * 0.92);
    let subY = cursorY + h * 0.018;
    for (const sLine of subLines) {
      ctx.fillText(sLine, 0, subY);
      subY += headFontSize * 0.56;
    }

    // Bottom atelier signature
    ctx.fillStyle = 'rgba(241, 195, 175, 0.88)';
    ctx.font = `500 ${Math.round(w * 0.021)}px ${bodyCss}`;
    ctx.fillText('Grace & Vine Floral · @gvfloral', 0, h * 0.21);
    ctx.restore();
  }

  // 7. Active Studio Texture & Film Grain Overlay (when enabled)
  if (textureLayer && textureLayer.visible && textureLayer.textureId !== 'none') {
    const tileUrl = generateTextureTileDataUrl(textureLayer.textureId);
    if (tileUrl) {
      let texImg = motionTexCache.get(textureLayer.textureId);
      if (!texImg) {
        texImg = new Image();
        texImg.src = tileUrl;
        motionTexCache.set(textureLayer.textureId, texImg);
      }
      if (texImg.complete && texImg.naturalWidth > 0) {
        const pattern = ctx.createPattern(texImg, 'repeat');
        if (pattern) {
          ctx.save();
          ctx.globalAlpha = Math.max(0.05, Math.min(1, textureLayer.opacity / 100));
          ctx.globalCompositeOperation =
            textureLayer.blendMode === 'screen'
              ? 'screen'
              : textureLayer.blendMode === 'overlay'
              ? 'overlay'
              : textureLayer.blendMode === 'soft-light'
              ? 'soft-light'
              : textureLayer.blendMode === 'multiply'
              ? 'multiply'
              : 'source-over';
          const scaleFactor = Math.max(0.4, (textureLayer.scale || 100) / 100);
          ctx.scale(scaleFactor, scaleFactor);
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w / scaleFactor, h / scaleFactor);
          ctx.restore();
        }
      }
    }
  }

  // 8. Per-scene Opening Transition Effect
  drawTransitionOverlay(ctx, w, h, scene.transition, clamp01(localT / 0.62));
}
