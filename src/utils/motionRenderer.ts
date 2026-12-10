import {
  BrandColors,
  CarouselData,
  MotionSceneConfig,
  MotionSceneTransition,
  MotionTextAnimation,
  PhotoPlacement,
  RoseMenuTier,
  StudioFontId,
  TextureLayerConfig,
} from '../types';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import {
  PHOTO_SLOT_TO_VECTOR_ID,
  renderVectorFloralSvgString,
} from '../data/vectorFloralArt';
import { getSceneTimelineWindows, getTotalMotionDuration } from '../data/motionCampaign';
import { TUSCAN_TERRACOTTA_COLORS, resolveFontCss } from '../brand/brandSystem';
import { generateTextureTileDataUrl, isCoverSpreadTexture } from './textureEngine';
import { processTransparentLogo } from './logoProcessor';

export interface LoadedMotionAssets {
  photos: Record<string, HTMLImageElement>;
  customSlidePhotos: Record<number, HTMLImageElement>;
  masterLogo: HTMLImageElement | null;
}

type LayoutProfile = 'tall' | 'portrait' | 'square' | 'wide';

const motionTexCache = new Map<string, HTMLImageElement>();
const bokehSpriteCache = new Map<string, HTMLCanvasElement>();
const scrimSpriteCache = new Map<string, HTMLCanvasElement>();

function getLayoutProfile(w: number, h: number): LayoutProfile {
  const ratio = w / Math.max(1, h);
  if (ratio > 1.22) return 'wide';      // 16:9 (1920x1080)
  if (ratio >= 0.92) return 'square';   // 1:1 (1080x1080)
  if (ratio >= 0.72) return 'portrait'; // 4:5 (1080x1350)
  return 'tall';                        // 9:16 (1080x1920)
}

function getBokehGlowSprite(goldHex: string): HTMLCanvasElement {
  const cached = bokehSpriteCache.get(goldHex);
  if (cached) return cached;
  const size = 96;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const half = size / 2;
    const g = gctx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
    g.addColorStop(0.32, `${goldHex}80`);
    g.addColorStop(1, 'rgba(184, 150, 90, 0)');
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, size, size);
  }
  bokehSpriteCache.set(goldHex, c);
  return c;
}

function getScrimSprite(h: number): HTMLCanvasElement {
  const key = String(h);
  const cached = scrimSpriteCache.get(key);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = Math.max(64, h);
  const sctx = c.getContext('2d');
  if (sctx) {
    const scrim = sctx.createLinearGradient(0, 0, 0, c.height);
    scrim.addColorStop(0, 'rgba(32, 8, 12, 0.56)');
    scrim.addColorStop(0.42, 'rgba(32, 8, 12, 0.28)');
    scrim.addColorStop(0.68, 'rgba(28, 7, 11, 0.76)');
    scrim.addColorStop(1, 'rgba(22, 5, 9, 0.94)');
    sctx.fillStyle = scrim;
    sctx.fillRect(0, 0, c.width, c.height);
  }
  if (scrimSpriteCache.size > 8) scrimSpriteCache.clear();
  scrimSpriteCache.set(key, c);
  return c;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Preload all 12 vector floral illustrations rasterized at crisp 4x resolution
 * matched to the active Tuscan theme, plus the clean transparent Master PNG Logo.
 */
export async function preloadMotionAssets(
  masterLogoUrl: string | null,
  brandColors?: BrandColors,
  slidePhotos?: Record<number, PhotoPlacement>,
  textureLayer?: TextureLayerConfig,
  slideTextures?: Record<number, TextureLayerConfig>
): Promise<LoadedMotionAssets> {
  const photoEntries = await Promise.all(
    FLORAL_PHOTO_LIST.map(async (item) => {
      const vecId = PHOTO_SLOT_TO_VECTOR_ID[item.id];
      let src = item.src;
      if (vecId) {
        const rawSvg = renderVectorFloralSvgString(vecId, brandColors, true);
        const hiResSvg = rawSvg
          .replace(/width="[^"]+"/, 'width="1680"')
          .replace(/height="[^"]+"/, 'height="2080"');
        src = `data:image/svg+xml;utf8,${encodeURIComponent(hiResSvg)}`;
      }
      const img = await loadImage(src);
      return [item.id, img] as const;
    })
  );

  const photos: Record<string, HTMLImageElement> = {};
  for (const [id, img] of photoEntries) {
    if (img) photos[id] = img;
  }

  const customSlidePhotos: Record<number, HTMLImageElement> = {};
  if (slidePhotos) {
    await Promise.all(
      Object.entries(slidePhotos).map(async ([k, placement]) => {
        if (placement?.customDataUrl) {
          const img = await loadImage(placement.customDataUrl);
          if (img) customSlidePhotos[Number(k)] = img;
        }
      })
    );
  }

  // Preload active texture tiles so frame 0 renders with full texture in preview and MP4
  const texIdsToWarm = new Set<string>();
  if (textureLayer?.visible && textureLayer.textureId && textureLayer.textureId !== 'none') {
    texIdsToWarm.add(textureLayer.textureId);
  }
  if (slideTextures) {
    Object.values(slideTextures).forEach((t) => {
      if (t?.visible && t.textureId && t.textureId !== 'none') {
        texIdsToWarm.add(t.textureId);
      }
    });
  }
  await Promise.all(
    Array.from(texIdsToWarm).map(async (tid) => {
      if (motionTexCache.has(tid)) return;
      const url = generateTextureTileDataUrl(tid);
      if (!url) return;
      const texImg = await loadImage(url);
      if (texImg) motionTexCache.set(tid, texImg);
    })
  );

  let masterLogo: HTMLImageElement | null = null;
  if (masterLogoUrl) {
    const cleanLogoUrl = await processTransparentLogo(masterLogoUrl).catch(() => masterLogoUrl);
    masterLogo = await loadImage(cleanLogoUrl || masterLogoUrl);
  }
  return { photos, customSlidePhotos, masterLogo };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 3);
}

function easeOutQuint(t: number): number {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 5);
}

function easeInOutSine(t: number): number {
  const u = clamp01(t);
  return -(Math.cos(Math.PI * u) - 1) / 2;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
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
  alpha: number,
  terracottaHex: string
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);

  const rings = 4;
  for (let r = rings; r >= 1; r--) {
    const ringProgress = clamp01((bloomProgress - (r - 1) * 0.13) / 0.54);
    if (ringProgress <= 0) continue;
    const petalCount = 5 + r * 2;
    const radius = maxRadius * (0.28 + r * 0.18) * easeOutQuint(ringProgress);
    const petalLen = radius * 0.62;
    const petalWid = radius * 0.44;
    const rotOffset = r * 0.42 + (1 - ringProgress) * 0.42;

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
        grad.addColorStop(0.5, terracottaHex);
        grad.addColorStop(1, '#7B1A24');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, petalLen * 0.25);
      ctx.bezierCurveTo(-petalWid, 0, -petalWid * 0.75, -petalLen, 0, -petalLen);
      ctx.bezierCurveTo(petalWid * 0.75, -petalLen, petalWid, 0, 0, petalLen * 0.25);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 246, 240, 0.24)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawFloatingGoldBokeh(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  count: number,
  goldHex: string
) {
  const sprite = getBokehGlowSprite(goldHex);
  const minDim = Math.min(w, h);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const seed = (i * 97.3) % 100;
    const x = ((seed + Math.sin(timeSec * 0.55 + i) * 6) / 100) * w;
    const y = ((1 - ((seed * 0.01 + timeSec * (0.028 + (i % 4) * 0.009)) % 1.15)) + 0.05) * h;
    const diameter = minDim * (0.022 + (i % 4) * 0.022);
    const pulse = 0.24 + 0.24 * Math.sin(timeSec * 2.2 + i * 1.4);

    ctx.globalAlpha = pulse;
    ctx.drawImage(sprite, x - diameter * 0.5, y - diameter * 0.5, diameter, diameter);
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
  const minDim = Math.min(w, h);
  ctx.save();
  ctx.strokeStyle = tone === 'light' ? 'rgba(250, 246, 240, 0.34)' : 'rgba(93, 31, 40, 0.24)';
  ctx.lineWidth = Math.max(1.5, minDim * 0.0022);
  const shiftY = (easeInOutSine(progress) - 0.5) * h * 0.09;

  ctx.save();
  ctx.translate(w * 0.12, h * 0.72 - shiftY);
  ctx.scale(minDim * 0.0012, minDim * 0.0012);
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

  ctx.save();
  ctx.translate(w * 0.88, h * 0.26 + shiftY);
  ctx.scale(minDim * 0.0011, minDim * 0.0011);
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
  const minDim = Math.min(w, h);
  const palette = ['#8E1B24', '#C46D53', '#D47B8B', '#F1C3AF', '#5D1F28'];

  for (let i = 0; i < count; i++) {
    const seed = (i * 137.5) % 360;
    const speed = 0.065 + (i % 5) * 0.02;
    const settle = avoidCenterBox?.settleProgress ?? 0;
    const rawY = ((seed / 360 + timeSec * speed) % 1.2) - 0.1;

    let px = ((seed * 1.9 + Math.sin(timeSec * 1.15 + i) * 16) % 100) / 100;
    if (avoidCenterBox) {
      px = i % 2 === 0 ? 0.045 + (i % 5) * 0.032 : 0.955 - (i % 5) * 0.032;
    }

    let x = px * w;
    const y =
      (avoidCenterBox
        ? Math.min(0.92, rawY * (1 - settle * 0.35) + settle * (0.15 + (i % 6) * 0.13))
        : rawY) * h;

    if (avoidCenterBox) {
      const dx = x - avoidCenterBox.x;
      const dy = y - avoidCenterBox.y;
      if (Math.abs(dx) < avoidCenterBox.rw && Math.abs(dy) < avoidCenterBox.rh) {
        x = dx < 0 ? avoidCenterBox.x - avoidCenterBox.rw - 14 : avoidCenterBox.x + avoidCenterBox.rw + 14;
      }
    }

    const size = Math.max(8, minDim * (0.0105 + (i % 4) * 0.004));
    const rot = seed + timeSec * (0.85 + (i % 3) * 0.35) * (1 - settle * 0.8);
    const flutterX = 0.55 + 0.45 * Math.cos(timeSec * 2.1 + i * 0.9);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(flutterX, 1);
    ctx.fillStyle = palette[i % palette.length];
    ctx.globalAlpha = avoidCenterBox ? 0.88 : 0.72;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.9, -size * 0.4, size * 0.8, size * 0.85, 0, size);
    ctx.bezierCurveTo(-size * 0.85, size * 0.75, -size * 0.75, -size * 0.5, 0, -size);
    ctx.fill();
    ctx.strokeStyle = 'rgba(250, 246, 240, 0.22)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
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
  progress: number,
  colors: BrandColors
) {
  if (progress >= 1) return;
  const eased = easeOutQuint(progress);
  const inv = 1 - eased;
  const minDim = Math.min(w, h);

  ctx.save();
  switch (transition) {
    case 'iris_bloom': {
      ctx.fillStyle = '#24090E';
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      const radius = Math.hypot(w, h) * 0.62 * eased;
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2, true);
      ctx.fill('evenodd');
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(184, 150, 90, ${inv * 0.9})`;
      ctx.lineWidth = Math.max(2, minDim * 0.004);
      ctx.stroke();
      break;
    }
    case 'petal_curtain': {
      const ch = h * inv;
      ctx.fillStyle = 'rgba(66, 18, 28, 0.98)';
      ctx.fillRect(0, 0, w, ch);
      ctx.fillStyle = colors.metallicAccent;
      ctx.fillRect(0, Math.max(0, ch - Math.max(3, h * 0.003)), w, Math.max(3, h * 0.003));
      break;
    }
    case 'light_flash': {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) * 0.65);
      g.addColorStop(0, `rgba(255, 246, 228, ${inv * 0.92})`);
      g.addColorStop(0.6, `rgba(241, 195, 175, ${inv * 0.65})`);
      g.addColorStop(1, `rgba(241, 195, 175, ${inv * 0.25})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'split_wipe': {
      const bandW = (w / 2) * inv;
      ctx.fillStyle = '#3B0E17';
      ctx.fillRect(0, 0, bandW, h);
      ctx.fillRect(w - bandW, 0, bandW, h);
      ctx.fillStyle = colors.metallicAccent;
      ctx.fillRect(bandW - 3, 0, 3, h);
      ctx.fillRect(w - bandW, 0, 3, h);
      break;
    }
    case 'architectural_slide': {
      const xPos = w * eased;
      ctx.fillStyle = colors.primarySurface;
      ctx.fillRect(xPos, 0, w - xPos, h);
      ctx.fillStyle = colors.metallicAccent;
      ctx.fillRect(xPos, 0, Math.max(3, minDim * 0.004), h);
      break;
    }
    case 'cross_zoom':
    case 'velvet_dissolve':
    default: {
      ctx.fillStyle = `rgba(36, 9, 14, ${inv * 0.92})`;
      ctx.fillRect(0, 0, w, h);
      break;
    }
  }
  ctx.restore();
}

/**
 * Aspect-calibrated Valentine's 2027 Promotional Infographic Overlay
 * tailored cleanly across 9:16 (Tall), 4:5 (Portrait), 1:1 (Square), and 16:9 (Widescreen).
 */
function drawValentinePromoOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  profile: LayoutProfile,
  sceneNum: number,
  localT: number,
  colors: BrandColors,
  headingCss: string,
  bodyCss: string,
  carouselData?: CarouselData
) {
  const minDim = Math.min(w, h);

  if (sceneNum === 2) {
    const allTiers: RoseMenuTier[] = carouselData?.slide2?.roseTiers?.length
      ? carouselData.slide2.roseTiers
      : [
          { id: 'r25', stemCount: '25 Roses', price: '', colorRule: 'Custom colour option' },
          { id: 'r50', stemCount: '50 Roses', price: '', colorRule: 'Complimentary ribbon' },
          { id: 'r75', stemCount: '75 Roses', price: '', colorRule: 'Complimentary ribbon' },
          { id: 'r100', stemCount: '100 Roses', price: '', colorRule: 'Complimentary ribbon' },
          { id: 'r125', stemCount: '125 Roses', price: '', colorRule: 'Complimentary ribbon' },
          { id: 'r150', stemCount: '150 Roses', price: '', colorRule: 'Grand atelier wrap' },
          { id: 'r175', stemCount: '175 Roses', price: '', colorRule: 'Grand atelier wrap' },
          { id: 'r200', stemCount: '200 Roses', price: '', colorRule: 'Grand showcase dome' },
        ];
    const featured = allTiers.slice(0, 8).filter(Boolean);
    const hasManyTiers = featured.length > 4;

    const gridW = profile === 'wide' ? w * 0.68 : profile === 'square' ? w * 0.88 : w * 0.88;
    const gap = minDim * 0.02;
    const cardW = (gridW - gap) / 2;
    const cardH = hasManyTiers
      ? profile === 'wide'
        ? h * 0.088
        : profile === 'square'
        ? h * 0.082
        : profile === 'portrait'
        ? h * 0.072
        : h * 0.062
      : profile === 'wide'
      ? h * 0.105
      : profile === 'square'
      ? h * 0.095
      : profile === 'portrait'
      ? h * 0.086
      : h * 0.072;
    const startX = (w - gridW) / 2;
    const startY =
      profile === 'wide'
        ? h * 0.19
        : profile === 'square'
        ? h * 0.19
        : profile === 'portrait'
        ? h * 0.2
        : h * 0.22;

    featured.forEach((tier, i) => {
      const stagger = easeOutQuint(clamp01((localT - 0.28 - i * 0.08) / 0.56));
      if (stagger <= 0.01) return;
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = startX + col * (cardW + gap);
      const cy = startY + row * (cardH + h * 0.013) + (1 - stagger) * h * 0.02;

      ctx.save();
      ctx.globalAlpha = stagger;
      drawRoundedRectPath(ctx, cx, cy, cardW, cardH, Math.max(8, minDim * 0.012));
      ctx.fillStyle = 'rgba(36, 9, 14, 0.84)';
      ctx.fill();
      ctx.strokeStyle = colors.metallicAccent;
      ctx.lineWidth = Math.max(1.2, minDim * 0.002);
      ctx.stroke();

      ctx.fillStyle = '#FAF6F0';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.round(minDim * (hasManyTiers ? 0.026 : profile === 'wide' ? 0.032 : 0.03))}px ${headingCss}`;
      ctx.fillText(tier.stemCount, cx + cardW * 0.075, cy + cardH * 0.5);

      const priceText = tier.price && tier.price.trim() ? tier.price : 'Preorder';
      const pillW = cardW * 0.34;
      const pillH = cardH * 0.62;
      const px = cx + cardW - pillW - cardW * 0.055;
      const py = cy + (cardH - pillH) / 2;
      drawRoundedRectPath(ctx, px, py, pillW, pillH, Math.max(5, minDim * 0.008));
      ctx.fillStyle = '#FAF6F0';
      ctx.fill();

      ctx.fillStyle = colors.deepAccent;
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.round(minDim * (hasManyTiers ? 0.023 : profile === 'wide' ? 0.028 : 0.027))}px ${bodyCss}`;
      ctx.fillText(priceText, px + pillW / 2, py + pillH * 0.52);
      ctx.restore();
    });
  } else if (sceneNum === 3) {
    const swatches = [
      { label: 'Red', hex: '#8E1B24' },
      { label: 'Pink', hex: '#D97B8D' },
      { label: 'Light Pink', hex: '#F3C7D0' },
      { label: 'Yellow', hex: '#E8C56B' },
      { label: 'White', hex: '#F9F6F1' },
      { label: 'Blue', hex: '#284C8C' },
    ];
    const barW = profile === 'wide' ? w * 0.74 : w * 0.88;
    const gapX = minDim * 0.02;
    const pillW = (barW - gapX * 2) / 3;
    const pillH =
      profile === 'wide'
        ? h * 0.072
        : profile === 'square'
        ? h * 0.068
        : profile === 'portrait'
        ? h * 0.056
        : h * 0.045;
    const startX = (w - barW) / 2;
    const startY =
      profile === 'wide'
        ? h * 0.22
        : profile === 'square'
        ? h * 0.215
        : profile === 'portrait'
        ? h * 0.225
        : h * 0.25;

    swatches.forEach((sw, i) => {
      const stagger = easeOutQuint(clamp01((localT - 0.28 - i * 0.09) / 0.52));
      if (stagger <= 0.01) return;
      const col = i % 3;
      const row = Math.floor(i / 3);
      const px = startX + col * (pillW + gapX);
      const py = startY + row * (pillH + h * 0.015) + (1 - stagger) * h * 0.016;

      ctx.save();
      ctx.globalAlpha = stagger;
      drawRoundedRectPath(ctx, px, py, pillW, pillH, pillH / 2);
      ctx.fillStyle = 'rgba(250, 246, 240, 0.94)';
      ctx.fill();
      ctx.strokeStyle = colors.metallicAccent;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const dotR = pillH * 0.28;
      ctx.beginPath();
      ctx.arc(px + pillH * 0.52, py + pillH / 2, dotR, 0, Math.PI * 2);
      ctx.fillStyle = sw.hex;
      ctx.fill();
      ctx.strokeStyle = 'rgba(93,31,40,0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#361318';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(minDim * (profile === 'wide' ? 0.025 : 0.024))}px ${bodyCss}`;
      ctx.fillText(sw.label, px + pillH * 0.96, py + pillH * 0.52);
      ctx.restore();
    });
  } else if (sceneNum === 4) {
    const cards = [
      { title: 'Personalized Satin Ribbon', price: '$10', note: 'Complimentary on 50+ roses' },
      { title: "Baby's Breath Letters / Numbers", price: '$15 ea', note: 'Custom sculpted initials' },
    ];
    const cardW = profile === 'wide' ? w * 0.54 : w * 0.84;
    const cardH =
      profile === 'wide'
        ? h * 0.096
        : profile === 'square'
        ? h * 0.092
        : profile === 'portrait'
        ? h * 0.078
        : h * 0.064;
    const startX = (w - cardW) / 2;
    const startY =
      profile === 'wide'
        ? h * 0.22
        : profile === 'square'
        ? h * 0.21
        : profile === 'portrait'
        ? h * 0.225
        : h * 0.25;

    cards.forEach((c, i) => {
      const stagger = easeOutQuint(clamp01((localT - 0.32 - i * 0.16) / 0.6));
      if (stagger <= 0.01) return;
      const cy = startY + i * (cardH + h * 0.016) + (1 - stagger) * h * 0.018;

      ctx.save();
      ctx.globalAlpha = stagger;
      drawRoundedRectPath(ctx, startX, cy, cardW, cardH, Math.max(8, minDim * 0.01));
      ctx.fillStyle = 'rgba(36, 9, 14, 0.86)';
      ctx.fill();
      ctx.strokeStyle = colors.metallicAccent;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = '#FAF6F0';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `600 ${Math.round(minDim * 0.029)}px ${headingCss}`;
      ctx.fillText(c.title, startX + cardW * 0.05, cy + cardH * 0.48);

      ctx.fillStyle = '#F1C3AF';
      ctx.font = `500 ${Math.round(minDim * 0.02)}px ${bodyCss}`;
      ctx.fillText(c.note, startX + cardW * 0.05, cy + cardH * 0.78);

      const pillW = cardW * 0.21;
      const pillH = cardH * 0.58;
      const px = startX + cardW - pillW - cardW * 0.04;
      const py = cy + (cardH - pillH) / 2;
      drawRoundedRectPath(ctx, px, py, pillW, pillH, Math.max(5, minDim * 0.007));
      ctx.fillStyle = '#FAF6F0';
      ctx.fill();

      ctx.fillStyle = colors.deepAccent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(minDim * 0.025)}px ${bodyCss}`;
      ctx.fillText(c.price, px + pillW / 2, py + pillH * 0.52);
      ctx.restore();
    });
  } else if (sceneNum === 6) {
    const steps = [
      { num: '01', text: 'Order Form' },
      { num: '02', text: '24h Invoice' },
      { num: '03', text: '50% Deposit' },
    ];
    const barW = profile === 'wide' ? w * 0.74 : w * 0.88;
    const stepGap = minDim * 0.02;
    const stepW = (barW - stepGap * 2) / 3;
    const stepH =
      profile === 'wide'
        ? h * 0.108
        : profile === 'square'
        ? h * 0.095
        : profile === 'portrait'
        ? h * 0.084
        : h * 0.072;
    const startX = (w - barW) / 2;
    const startY =
      profile === 'wide'
        ? h * 0.205
        : profile === 'square'
        ? h * 0.20
        : profile === 'portrait'
        ? h * 0.205
        : h * 0.215;

    steps.forEach((st, i) => {
      const stagger = easeOutQuint(clamp01((localT - 0.26 - i * 0.14) / 0.55));
      if (stagger <= 0.01) return;
      const sx = startX + i * (stepW + stepGap);
      const sy = startY + (1 - stagger) * h * 0.018;

      ctx.save();
      ctx.globalAlpha = stagger;
      drawRoundedRectPath(ctx, sx, sy, stepW, stepH, Math.max(6, minDim * 0.009));
      ctx.fillStyle = 'rgba(250, 246, 240, 0.95)';
      ctx.fill();
      ctx.strokeStyle = colors.metallicAccent;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = colors.terracotta;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(minDim * 0.027)}px ${bodyCss}`;
      ctx.fillText(st.num, sx + stepW / 2, sy + stepH * 0.34);

      ctx.fillStyle = '#361318';
      ctx.font = `700 ${Math.round(minDim * 0.0235)}px ${bodyCss}`;
      ctx.fillText(st.text, sx + stepW / 2, sy + stepH * 0.71);
      ctx.restore();
    });

    // 4-across crisp payment row on 16:9 / 1:1; balanced 2x2 lockup on 9:16 / 4:5
    const payAnim = easeOutQuint(clamp01((localT - 0.72) / 0.6));
    if (payAnim > 0.01) {
      const payY = startY + stepH + h * 0.018;
      const methods = [
        { name: 'Zelle', dot: '#6D1ED4' },
        { name: 'Cash App', dot: '#00D632' },
        { name: 'Venmo', dot: '#008CFF' },
        { name: 'Apple Pay', dot: '#111111' },
      ];
      const cols = profile === 'wide' || profile === 'square' ? 4 : 2;
      const gapX = minDim * 0.018;
      const gapY = h * 0.012;
      const pillW = (barW - gapX * (cols - 1)) / cols;
      const pillH =
        profile === 'wide'
          ? h * 0.068
          : profile === 'square'
          ? h * 0.064
          : profile === 'portrait'
          ? h * 0.056
          : h * 0.048;

      methods.forEach((m, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const px = startX + col * (pillW + gapX);
        const py = payY + row * (pillH + gapY);

        ctx.save();
        ctx.globalAlpha = payAnim;
        drawRoundedRectPath(ctx, px, py, pillW, pillH, pillH * 0.25);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.fill();
        ctx.strokeStyle = colors.metallicAccent;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px + pillH * 0.48, py + pillH / 2, pillH * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = m.dot;
        ctx.fill();

        ctx.fillStyle = '#24090E';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(
          minDim * (cols === 4 && profile === 'square' ? 0.0205 : 0.024)
        )}px ${bodyCss}`;
        ctx.fillText(m.name, px + pillH * 0.82, py + pillH * 0.52);
        ctx.restore();
      });
    }
  }
}

export interface MotionRenderOptions {
  timeSec: number;
  scenes: MotionSceneConfig[];
  assets: LoadedMotionAssets;
  headingFontId: StudioFontId;
  bodyFontId: StudioFontId;
  textureLayer?: TextureLayerConfig;
  slideTextures?: Record<number, TextureLayerConfig>;
  brandColors?: BrandColors;
  carouselData?: CarouselData;
}

export function renderMotionFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: MotionRenderOptions
) {
  const {
    timeSec,
    scenes,
    assets,
    headingFontId,
    bodyFontId,
    textureLayer,
    slideTextures,
    brandColors,
    carouselData,
  } = opts;
  const colors = brandColors || TUSCAN_TERRACOTTA_COLORS;
  const profile = getLayoutProfile(w, h);
  const minDim = Math.min(w, h);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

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

  // 1. Background Surface matched to active Tuscan theme
  const bgMap: Record<MotionSceneConfig['backgroundTone'], string> = {
    burgundy_shadow: '#24090E',
    crimson_velvet: colors.deepAccent || '#48151E',
    tuscan_terracotta: colors.terracotta || '#5D1F28',
    ivory_finale: colors.primarySurface || '#FAF6F0',
  };
  ctx.fillStyle = bgMap[scene.backgroundTone] || '#24090E';
  ctx.fillRect(0, 0, w, h);

  const isIvoryFinale = Boolean(scene.showLogoReveal || scene.backgroundTone === 'ivory_finale');
  const smoothZoom = 1 + (scene.cameraPush - 1) * easeInOutSine(sceneProgress);
  const floatPanX = Math.sin(clampedTime * 0.45) * 0.015;
  const floatPanY = Math.cos(clampedTime * 0.35) * 0.01;

  // 2. Scene Visual Vector Botanical Layer (or user's uploaded custom slide photo if set)
  const primaryPhoto =
    assets.customSlidePhotos?.[scene.sceneNumber] || assets.photos[scene.photoId];
  const secondaryPhoto = scene.secondaryPhotoId ? assets.photos[scene.secondaryPhotoId] : undefined;

  if (isIvoryFinale) {
    const grad = ctx.createRadialGradient(w / 2, h / 2, minDim * 0.05, w / 2, h / 2, Math.max(w, h) * 0.65);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, colors.secondarySurface || '#F2E5DD');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Double editorial antique gold border framing Scene 7 cleanly in any ratio
    const inset = Math.round(minDim * 0.042);
    ctx.strokeStyle = colors.metallicAccent || 'rgba(184, 150, 90, 0.72)';
    ctx.lineWidth = Math.max(1.8, minDim * 0.0022);
    ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

    const innerInset = inset + Math.round(minDim * 0.012);
    ctx.strokeStyle = 'rgba(184, 150, 90, 0.35)';
    ctx.lineWidth = Math.max(1, minDim * 0.0012);
    ctx.strokeRect(innerInset, innerInset, w - innerInset * 2, h - innerInset * 2);
  } else if (scene.sceneNumber === 2) {
    const photoFade = clamp01((sceneProgress - 0.25) / 0.48);
    if (primaryPhoto && photoFade > 0) {
      ctx.save();
      ctx.globalAlpha = easeOutQuint(photoFade);
      drawCoverImage(ctx, primaryPhoto, w, h, smoothZoom, floatPanX, floatPanY);
      ctx.restore();
    }
    drawRadialUnfoldingRose(
      ctx,
      w * 0.5,
      h * 0.5,
      minDim * 0.46,
      clamp01(sceneProgress * 1.45),
      1 - photoFade * 0.78,
      colors.terracotta || '#C46D53'
    );
  } else if (scene.sceneNumber === 3 && primaryPhoto && secondaryPhoto) {
    const cutProgress = easeInOutSine(clamp01((sceneProgress - 0.42) / 0.22));
    drawCoverImage(ctx, primaryPhoto, w, h, smoothZoom, -sceneProgress * 0.025 + floatPanX, floatPanY);
    if (cutProgress > 0) {
      ctx.save();
      ctx.globalAlpha = cutProgress;
      drawCoverImage(ctx, secondaryPhoto, w, h, smoothZoom * 1.03, sceneProgress * 0.025, 0);
      ctx.restore();
    }
    drawBotanicalLineArtParallax(ctx, w, h, sceneProgress, 'light');
  } else if (primaryPhoto) {
    drawCoverImage(
      ctx,
      primaryPhoto,
      w,
      h,
      smoothZoom,
      (sceneProgress - 0.5) * 0.025 + floatPanX,
      (sceneProgress - 0.5) * -0.015 + floatPanY
    );
    if (secondaryPhoto && sceneProgress > 0.48) {
      const blend = easeOutCubic((sceneProgress - 0.48) / 0.28);
      ctx.save();
      ctx.globalAlpha = blend;
      drawCoverImage(ctx, secondaryPhoto, w, h, smoothZoom * 1.02, 0, 0);
      ctx.restore();
    }
  }

  // 3. Cached Atmospheric Scrim, Gold Bokeh & Champagne Light Sweep
  if (!isIvoryFinale) {
    ctx.drawImage(getScrimSprite(h), 0, 0, w, h);
    drawFloatingGoldBokeh(ctx, w, h, clampedTime, 12, colors.metallicAccent || '#B8965A');
  }

  if (scene.lightSweep) {
    const sweepX = (easeInOutSine(sceneProgress) * 1.8 - 0.4) * w;
    const sweepGrad = ctx.createLinearGradient(sweepX - w * 0.28, 0, sweepX + w * 0.28, h);
    sweepGrad.addColorStop(0, 'rgba(241, 195, 175, 0)');
    sweepGrad.addColorStop(0.5, isIvoryFinale ? 'rgba(184, 150, 90, 0.14)' : 'rgba(241, 195, 175, 0.2)');
    sweepGrad.addColorStop(1, 'rgba(241, 195, 175, 0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(0, 0, w, h);
  }

  // 4. Shaded 3D Tumbling Rose Petals
  if (isIvoryFinale) {
    const logoZone =
      profile === 'wide'
        ? {
            x: w * 0.5,
            y: h * 0.5,
            rw: w * 0.41,
            rh: h * 0.35,
            settleProgress: easeOutCubic(clamp01(sceneProgress * 1.25)),
          }
        : {
            x: w * 0.5,
            y: h * 0.54,
            rw: w * 0.38,
            rh: h * 0.36,
            settleProgress: easeOutCubic(clamp01(sceneProgress * 1.25)),
          };
    drawDriftingPetals(ctx, w, h, clampedTime, scene.petalDensity, logoZone);
  } else {
    drawDriftingPetals(ctx, w, h, clampedTime, scene.petalDensity);
  }

  // 5. Top Clear Corner Master Brand Header on Scenes 1-6 (Proportionally scaled per ratio)
  if (!isIvoryFinale && assets.masterLogo) {
    const ratio = assets.masterLogo.naturalWidth / Math.max(1, assets.masterLogo.naturalHeight);
    const isCircularEmblem = ratio >= 0.78 && ratio <= 1.28;
    const badgeH = Math.round(
      h *
        (profile === 'wide'
          ? isCircularEmblem
            ? 0.11
            : 0.082
          : profile === 'square'
          ? isCircularEmblem
            ? 0.105
            : 0.08
          : profile === 'portrait'
          ? isCircularEmblem
            ? 0.095
            : 0.072
          : isCircularEmblem
          ? 0.088
          : 0.064)
    );
    const badgeW = badgeH * ratio;
    const padX = badgeW * (isCircularEmblem ? 0.14 : 0.18);
    const padY = badgeH * (isCircularEmblem ? 0.14 : 0.16);
    const bx = (w - badgeW) * 0.5;
    const by = Math.round(h * (profile === 'tall' ? 0.036 : 0.028));
    const boxW = badgeW + padX * 2;
    const boxH = badgeH + padY * 2;
    const cornerRadius = isCircularEmblem ? Math.min(boxW, boxH) * 0.5 : Math.max(4, minDim * 0.006);

    ctx.save();
    drawRoundedRectPath(ctx, bx - padX, by - padY, boxW, boxH, cornerRadius);
    ctx.fillStyle = 'rgba(250, 246, 240, 0.96)';
    ctx.fill();
    ctx.strokeStyle = colors.metallicAccent || '#B8965A';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.drawImage(assets.masterLogo, bx, by, badgeW, badgeH);
    ctx.restore();
  }

  // 6. Live Valentine's 2027 Promotional Infographic Overlays (Scenes 2, 3, 4, 6)
  if (!isIvoryFinale) {
    drawValentinePromoOverlay(
      ctx,
      w,
      h,
      profile,
      scene.sceneNumber,
      localT,
      colors,
      headingCss,
      bodyCss,
      carouselData
    );
  }

  // 7. Kinetic Editorial Typography & Scene 7 Official Logo Reveal
  const textEnter = easeOutQuint(clamp01((localT - 0.16) / 0.9));
  const animParams = (
    anim: MotionTextAnimation
  ): { dy: number; scale: number; alpha: number; letterPx: number; shimmerSpread: number; ruleRatio: number } => {
    switch (anim) {
      case 'scale_reveal':
        return {
          dy: 0,
          scale: 1.07 - 0.07 * textEnter,
          alpha: textEnter,
          letterPx: 1,
          shimmerSpread: 0,
          ruleRatio: textEnter,
        };
      case 'kinetic_split':
        return {
          dy: (1 - textEnter) * h * 0.022,
          scale: 1,
          alpha: textEnter,
          letterPx: 2,
          shimmerSpread: 0,
          ruleRatio: easeOutQuint(clamp01((localT - 0.25) / 0.75)),
        };
      case 'letter_glide':
        return {
          dy: (1 - textEnter) * h * 0.01,
          scale: 1,
          alpha: textEnter,
          letterPx: Math.round((1 - textEnter) * (minDim * 0.014)),
          shimmerSpread: 0,
          ruleRatio: textEnter,
        };
      case 'blur_focus':
        return {
          dy: (1 - textEnter) * h * 0.018,
          scale: 1.035 - 0.035 * textEnter,
          alpha: textEnter,
          letterPx: 1,
          shimmerSpread: (1 - textEnter) * 0.06,
          ruleRatio: textEnter,
        };
      case 'editorial_rise':
      default:
        return {
          dy: (1 - textEnter) * h * 0.036,
          scale: 1,
          alpha: textEnter,
          letterPx: 1,
          shimmerSpread: 0,
          ruleRatio: textEnter,
        };
    }
  };

  const motionOffset = animParams(scene.textAnimation);

  if (isIvoryFinale) {
    if (profile === 'wide') {
      // 16:9 Widescreen Cinema Scene 7 Finale: Grand Horizontal Split Atelier Plate
      const revealEase = easeOutQuint(clamp01(localT / 1.1));
      const revealScale = 0.93 + 0.07 * revealEase;

      ctx.save();
      ctx.globalAlpha = easeOutCubic(clamp01(localT / 0.7));
      ctx.translate(w * 0.28, h * 0.5);
      ctx.scale(revealScale, revealScale);
      if (assets.masterLogo) {
        const ratio = assets.masterLogo.naturalWidth / Math.max(1, assets.masterLogo.naturalHeight);
        const maxH = h * 0.56;
        const maxW = w * 0.34;
        let targetH = maxH;
        let targetW = targetH * ratio;
        if (targetW > maxW) {
          targetW = maxW;
          targetH = targetW / ratio;
        }
        ctx.drawImage(assets.masterLogo, -targetW / 2, -targetH / 2, targetW, targetH);
      } else {
        ctx.fillStyle = colors.deepAccent;
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(minDim * 0.06)}px ${headingCss}`;
        ctx.fillText('Grace & Vine Floral', 0, 0);
      }
      ctx.restore();

      // Center vertical antique gold hairline divider
      const divH = h * 0.44 * motionOffset.ruleRatio;
      ctx.fillStyle = colors.metallicAccent || '#B8965A';
      ctx.fillRect(w * 0.495, h * 0.5 - divH / 2, Math.max(2, minDim * 0.0022), divH);

      // Right-column Grand CTA, Preorder Dates Pill, Handle & Tagline
      const rx = w * 0.72;
      ctx.save();
      ctx.globalAlpha = motionOffset.alpha;
      ctx.translate(0, motionOffset.dy);
      ctx.textAlign = 'center';

      ctx.fillStyle = colors.deepAccent;
      ctx.font = `600 ${Math.round(minDim * 0.056)}px ${headingCss}`;
      ctx.fillText(scene.headline, rx, h * 0.41);

      const dateBadgeW = w * 0.32;
      const dateBadgeH = h * 0.068;
      drawRoundedRectPath(ctx, rx - dateBadgeW / 2, h * 0.475, dateBadgeW, dateBadgeH, dateBadgeH / 2);
      ctx.fillStyle = colors.deepAccent;
      ctx.fill();
      ctx.fillStyle = '#FAF6F0';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(minDim * 0.023)}px ${bodyCss}`;
      ctx.fillText('PREORDERS OPEN JAN 3 – JAN 31, 2027', rx, h * 0.475 + dateBadgeH * 0.52);

      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#6D4548';
      ctx.font = `600 ${Math.round(minDim * 0.03)}px ${bodyCss}`;
      ctx.fillText(scene.kicker || '@gvfloral', rx, h * 0.62);

      ctx.fillStyle = colors.terracotta || '#C46D53';
      ctx.font = `italic 500 ${Math.round(minDim * 0.032)}px ${headingCss}`;
      ctx.fillText(scene.subline || 'Rooted in Grace', rx, h * 0.695);
      ctx.restore();
    } else {
      // Stacked Editorial Scene 7 Finale calibrated per 9:16 / 4:5 / 1:1
      const logoCenterY =
        profile === 'square' ? h * 0.315 : profile === 'portrait' ? h * 0.345 : h * 0.365;
      const ruleY =
        profile === 'square' ? h * 0.535 : profile === 'portrait' ? h * 0.565 : h * 0.585;
      const headY =
        profile === 'square' ? h * 0.625 : profile === 'portrait' ? h * 0.645 : h * 0.665;
      const badgeY =
        profile === 'square' ? h * 0.67 : profile === 'portrait' ? h * 0.685 : h * 0.705;
      const kickerY =
        profile === 'square' ? h * 0.80 : profile === 'portrait' ? h * 0.80 : h * 0.805;
      const subY =
        profile === 'square' ? h * 0.86 : profile === 'portrait' ? h * 0.855 : h * 0.85;

      const revealEase = easeOutQuint(clamp01(localT / 1.1));
      const revealScale = 0.92 + 0.08 * revealEase;
      ctx.save();
      ctx.globalAlpha = easeOutCubic(clamp01(localT / 0.7));
      ctx.translate(w / 2, logoCenterY);
      ctx.scale(revealScale, revealScale);

      if (assets.masterLogo) {
        const ratio = assets.masterLogo.naturalWidth / Math.max(1, assets.masterLogo.naturalHeight);
        const maxH = h * (profile === 'square' ? 0.33 : 0.35);
        const maxW = w * 0.62;
        let targetH = maxH;
        let targetW = targetH * ratio;
        if (targetW > maxW) {
          targetW = maxW;
          targetH = targetW / ratio;
        }
        ctx.drawImage(assets.masterLogo, -targetW / 2, -targetH / 2, targetW, targetH);
      } else {
        ctx.fillStyle = colors.deepAccent;
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(minDim * 0.05)}px ${headingCss}`;
        ctx.fillText('Grace & Vine Floral', 0, 0);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = motionOffset.alpha;
      ctx.translate(0, motionOffset.dy);
      ctx.textAlign = 'center';

      const ruleHalfW = minDim * 0.14 * motionOffset.ruleRatio;
      ctx.fillStyle = colors.metallicAccent || '#B8965A';
      ctx.fillRect(w / 2 - ruleHalfW, ruleY, ruleHalfW * 2, Math.max(1.8, minDim * 0.0022));

      ctx.fillStyle = colors.deepAccent;
      ctx.font = `600 ${Math.round(minDim * (profile === 'square' ? 0.044 : 0.048))}px ${headingCss}`;
      ctx.fillText(scene.headline, w / 2, headY);

      const dateBadgeW = w * (profile === 'square' ? 0.66 : 0.68);
      const dateBadgeH = h * (profile === 'square' ? 0.058 : profile === 'portrait' ? 0.052 : 0.042);
      drawRoundedRectPath(ctx, w / 2 - dateBadgeW / 2, badgeY, dateBadgeW, dateBadgeH, dateBadgeH / 2);
      ctx.fillStyle = colors.deepAccent;
      ctx.fill();
      ctx.fillStyle = '#FAF6F0';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(minDim * 0.025)}px ${bodyCss}`;
      ctx.fillText('PREORDERS OPEN JAN 3 – JAN 31, 2027', w / 2, badgeY + dateBadgeH * 0.52);

      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#6D4548';
      ctx.font = `600 ${Math.round(minDim * 0.03)}px ${bodyCss}`;
      ctx.fillText(scene.kicker || '@gvfloral', w / 2, kickerY);

      ctx.fillStyle = colors.terracotta || '#C46D53';
      ctx.font = `italic 500 ${Math.round(minDim * 0.031)}px ${headingCss}`;
      ctx.fillText(scene.subline || 'Rooted in Grace', w / 2, subY);
      ctx.restore();
    }
  } else {
    // Scenes 1-6: Aspect-aware lower editorial copy & footer lockup
    const hasPromoGridAbove =
      scene.sceneNumber === 2 || scene.sceneNumber === 3 || scene.sceneNumber === 4 || scene.sceneNumber === 6;

    const textAnchorY =
      profile === 'wide'
        ? hasPromoGridAbove
          ? h * 0.705
          : h * 0.67
        : profile === 'square'
        ? hasPromoGridAbove
          ? h * 0.695
          : h * 0.66
        : profile === 'portrait'
        ? hasPromoGridAbove
          ? h * 0.715
          : h * 0.68
        : hasPromoGridAbove
        ? h * 0.72
        : h * 0.68;

    const maxTextW = profile === 'wide' ? w * 0.76 : w * 0.85;
    const headFontSize = Math.round(
      minDim *
        (profile === 'wide'
          ? 0.062
          : profile === 'square'
          ? 0.05
          : profile === 'portrait'
          ? 0.054
          : 0.064)
    );
    const kickerFontSize = Math.round(minDim * (profile === 'wide' ? 0.023 : 0.023));
    const subFontSize = Math.round(minDim * (profile === 'wide' ? 0.029 : 0.026));

    ctx.save();
    ctx.globalAlpha = motionOffset.alpha;
    ctx.translate(w / 2, textAnchorY);
    ctx.scale(motionOffset.scale, motionOffset.scale);
    ctx.textAlign = 'center';

    // Gold hairline accent rule expanding horizontally
    const ruleW = minDim * 0.16 * motionOffset.ruleRatio;
    const ruleOffsetY = -h * (profile === 'square' ? 0.13 : profile === 'wide' ? 0.145 : 0.135);
    const kickerOffsetY = -h * (profile === 'square' ? 0.095 : profile === 'wide' ? 0.105 : 0.102);

    ctx.fillStyle = colors.metallicAccent || '#B8965A';
    ctx.fillRect(-ruleW / 2, ruleOffsetY, ruleW, Math.max(1.8, minDim * 0.002));

    // Kicker
    ctx.fillStyle = '#F1C3AF';
    ctx.font = `700 ${kickerFontSize}px ${bodyCss}`;
    if ('letterSpacing' in ctx) {
      (ctx as any).letterSpacing = `${Math.max(2, motionOffset.letterPx)}px`;
    }
    ctx.fillText(scene.kicker.toUpperCase(), 0, kickerOffsetY);

    // Main Headline with clip-masked staggered line rise & zero-lag optical focus settle
    ctx.fillStyle = '#FDF8F0';
    ctx.font = `600 ${headFontSize}px ${headingCss}`;
    if ('letterSpacing' in ctx) {
      (ctx as any).letterSpacing = `${motionOffset.letterPx}px`;
    }
    const lines = wrapTextLines(ctx, scene.headline, maxTextW);
    let cursorY = -h * (profile === 'square' ? 0.032 : 0.04);
    const lineStep = headFontSize * 1.08;

    lines.forEach((line, lIdx) => {
      const lineT = easeOutQuint(clamp01((localT - 0.18 - lIdx * 0.12) / 0.75));
      const clipTop = cursorY - headFontSize * 0.95;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-w / 2, clipTop, w, lineStep * 1.15);
      ctx.clip();

      // Optical focus halo substitute for expensive CSS canvas blur
      if (motionOffset.shimmerSpread > 0.004) {
        ctx.save();
        ctx.scale(1 + motionOffset.shimmerSpread, 1 + motionOffset.shimmerSpread * 0.6);
        ctx.globalAlpha = motionOffset.alpha * lineT * 0.22;
        ctx.fillText(line, 0, cursorY + (1 - lineT) * lineStep * 0.7);
        ctx.restore();
      }

      ctx.globalAlpha = motionOffset.alpha * lineT;
      ctx.fillText(line, 0, cursorY + (1 - lineT) * lineStep * 0.7);
      ctx.restore();
      cursorY += lineStep;
    });

    if ('letterSpacing' in ctx) {
      (ctx as any).letterSpacing = '0px';
    }

    // Subline (capped cleanly above bottom signature)
    ctx.fillStyle = '#FAF6F0';
    ctx.font = `400 ${subFontSize}px ${bodyCss}`;
    const subLines = wrapTextLines(ctx, scene.subline, maxTextW * 0.94);
    let subY = cursorY + h * (profile === 'square' || profile === 'wide' ? 0.012 : 0.016) + motionOffset.dy * 0.35;
    for (const sLine of subLines) {
      ctx.fillText(sLine, 0, subY);
      subY += subFontSize * 1.32;
    }
    ctx.restore();

    // Pinned crisp bottom signature in absolute canvas coordinates synced to slide handle
    ctx.save();
    ctx.globalAlpha = motionOffset.alpha;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(241, 195, 175, 0.92)';
    ctx.font = `600 ${Math.round(minDim * 0.021)}px ${bodyCss}`;
    const handleSig = carouselData?.slide1?.footer?.trim() || '@gvfloral';
    ctx.fillText(`Grace & Vine Floral · ${handleSig}`, w / 2, h * 0.948);
    ctx.restore();
  }

  // 8. Active Studio Texture & Surface Overlay (matches SlideRenderer cover-spread & cqw scaling)
  const activeTex =
    (slideTextures && slideTextures[scene.sceneNumber]) || textureLayer;

  if (activeTex && activeTex.visible && activeTex.textureId !== 'none') {
    const tileUrl = generateTextureTileDataUrl(activeTex.textureId);
    if (tileUrl) {
      let texImg = motionTexCache.get(activeTex.textureId);
      if (!texImg) {
        texImg = new Image();
        texImg.src = tileUrl;
        motionTexCache.set(activeTex.textureId, texImg);
      }
      if (texImg.complete && texImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = Math.max(0.05, Math.min(1, activeTex.opacity / 100));
        ctx.globalCompositeOperation =
          activeTex.blendMode === 'screen'
            ? 'screen'
            : activeTex.blendMode === 'overlay'
            ? 'overlay'
            : activeTex.blendMode === 'soft-light'
            ? 'soft-light'
            : activeTex.blendMode === 'multiply'
            ? 'multiply'
            : 'source-over';

        const posXPct = Math.max(0, Math.min(100, activeTex.posX ?? 50)) / 100;
        const posYPct = Math.max(0, Math.min(100, activeTex.posY ?? 50)) / 100;

        if (isCoverSpreadTexture(activeTex.textureId)) {
          const zoom = Math.max(1, (activeTex.scale || 100) / 100);
          const drawW = w * zoom;
          const drawH = h * zoom;
          const drawX = (w - drawW) * posXPct;
          const drawY = (h - drawH) * posYPct;
          ctx.drawImage(texImg, drawX, drawY, drawW, drawH);
        } else {
          const pattern = ctx.createPattern(texImg, 'repeat');
          if (pattern) {
            // Proportional 56% container-width scaling matching SlideRenderer cqw scale
            const tileDisplayPx = (w * Math.max(14, (activeTex.scale || 100) * 0.56)) / 100;
            const ratio = tileDisplayPx / texImg.naturalWidth;
            const offsetX = (posXPct - 0.5) * w;
            const offsetY = (posYPct - 0.5) * h;
            if (typeof pattern.setTransform === 'function') {
              const m = new DOMMatrix();
              m.translateSelf(offsetX, offsetY);
              m.scaleSelf(ratio, ratio);
              pattern.setTransform(m);
              ctx.fillStyle = pattern;
              ctx.fillRect(0, 0, w, h);
            } else {
              ctx.translate(offsetX, offsetY);
              ctx.scale(ratio, ratio);
              ctx.fillStyle = pattern;
              ctx.fillRect(-offsetX / ratio, -offsetY / ratio, w / ratio, h / ratio);
            }
          }
        }
        ctx.restore();
      }
    }
  }

  // 9. Per-Scene Opening Transition Effect (Scene 1 starts partially open so Frame 0 thumbnail is never blank)
  const rawTransProg = clamp01(localT / 0.72);
  const transProg = scene.sceneNumber === 1 ? 0.48 + rawTransProg * 0.52 : rawTransProg;
  drawTransitionOverlay(ctx, w, h, scene.transition, transProg, colors);
}
