/**
 * High-Resolution Photorealistic Logo Mockup & Merch Engine.
 * Composites Grace & Vine Floral studio logos onto lifestyle products:
 * Flower Packs, Canvas Tote Bags, Ceramic Mugs, Florist Caps, Kraft Carrier Bags,
 * and Luxury Velvet/Stationery presentation finishes with realistic perspective,
 * cylindrical wrapping, fabric texture blending, and metallic gold foil stamping.
 */

import JSZip from 'jszip';
import { BrandColors } from '../types';
import { processTransparentLogo } from './logoProcessor';
import { downloadBlobAsFile, downloadDataUrlAsFile } from './slideExporter';
import { recordExportInVault } from './exportVault';

export type MockupProductId =
  | 'flower_pack'
  | 'tote_bag'
  | 'ceramic_mug'
  | 'florist_cap'
  | 'kraft_bag'
  | 'velvet_gold'
  | 'stationery_deboss';

export type MockupFinishId =
  | 'gold_foil'
  | 'screenprint'
  | 'embroidered'
  | 'deboss'
  | 'burgundy_ink'
  | 'white_ink';

export interface MockupProductSpec {
  id: MockupProductId;
  name: string;
  category: 'packaging' | 'merch' | 'apparel' | 'luxury';
  subtitle: string;
  bgUrl: string;
  defaultFinish: MockupFinishId;
  defaultScale: number; // in %
  defaultX: number; // 0..1 normalized
  defaultY: number; // 0..1 normalized
  defaultRotationDeg: number;
  isCylindrical?: boolean;
  hasCurvedPerspective?: boolean;
}

export const MOCKUP_PRODUCTS: MockupProductSpec[] = [
  {
    id: 'flower_pack',
    name: 'Floral Bouquet Kraft Wrap',
    category: 'packaging',
    subtitle: 'Artisanal brown kraft paper bouquet wrap with fresh Valentine roses',
    bgUrl: '/assets/mockups/flower_pack.jpg',
    defaultFinish: 'burgundy_ink',
    defaultScale: 26,
    defaultX: 0.725,
    defaultY: 0.635,
    defaultRotationDeg: 0,
  },
  {
    id: 'tote_bag',
    name: 'Atelier Canvas Tote Bag',
    category: 'merch',
    subtitle: 'Organic raw linen cotton tote flat-lay with eucalyptus and rose petals',
    bgUrl: '/assets/mockups/tote_bag.jpg',
    defaultFinish: 'burgundy_ink',
    defaultScale: 30,
    defaultX: 0.495,
    defaultY: 0.585,
    defaultRotationDeg: 0,
  },
  {
    id: 'ceramic_mug',
    name: 'Artisan Ceramic Mug',
    category: 'merch',
    subtitle: 'Handcrafted ceramic cafe mug on marble table with morning rose',
    bgUrl: '/assets/mockups/ceramic_mug.jpg',
    defaultFinish: 'burgundy_ink',
    defaultScale: 26,
    defaultX: 0.528,
    defaultY: 0.635,
    defaultRotationDeg: 0,
    isCylindrical: true,
  },
  {
    id: 'florist_cap',
    name: 'Florist Cotton Twill Cap',
    category: 'apparel',
    subtitle: 'Classic vintage ecru dad hat with shears on rustic atelier wood',
    bgUrl: '/assets/mockups/florist_cap.jpg',
    defaultFinish: 'embroidered',
    defaultScale: 25,
    defaultX: 0.48,
    defaultY: 0.435,
    defaultRotationDeg: -5,
    hasCurvedPerspective: true,
  },
  {
    id: 'kraft_bag',
    name: 'Luxury Kraft Boutique Bag',
    category: 'packaging',
    subtitle: 'Artisanal paper carrier with rope handles & fresh pink peonies',
    bgUrl: '/assets/mockups/kraft_bag.jpg',
    defaultFinish: 'burgundy_ink',
    defaultScale: 28,
    defaultX: 0.498,
    defaultY: 0.672,
    defaultRotationDeg: 0,
  },
  {
    id: 'velvet_gold',
    name: 'Royal Burgundy Velvet & Gold',
    category: 'luxury',
    subtitle: 'Plush burgundy velvet presentation with radiant gold foil stamping',
    bgUrl: '',
    defaultFinish: 'gold_foil',
    defaultScale: 42,
    defaultX: 0.5,
    defaultY: 0.5,
    defaultRotationDeg: 0,
  },
  {
    id: 'stationery_deboss',
    name: 'Cotton Deckle Debossed Sheet',
    category: 'luxury',
    subtitle: 'Heavyweight ivory stationery sheet with blind letterpress debossing',
    bgUrl: '',
    defaultFinish: 'deboss',
    defaultScale: 44,
    defaultX: 0.5,
    defaultY: 0.5,
    defaultRotationDeg: 0,
  },
];

export interface MockupRenderParams {
  product: MockupProductSpec;
  logoUrl: string;
  finish: MockupFinishId;
  scalePct: number; // e.g. 26
  offsetXPct: number; // e.g. 0 (-20 to +20)
  offsetYPct: number; // e.g. 0 (-20 to +20)
  rotationDeg: number;
  colors?: BrandColors;
  targetWidth?: number; // default 1600 or 2048 for high-res
}

const loadedImageCache = new Map<string, HTMLImageElement>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  const cached = loadedImageCache.get(src);
  if (cached && cached.complete) return Promise.resolve(cached);

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      loadedImageCache.set(src, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Creates an offscreen tinted or textured version of the logo according to the finish:
 * - gold_foil: metallic brushed champagne gold gradient with specular edge
 * - embroidered: tactile thread stitch bevel and slight relief shadow
 * - deboss: sunken letterpress impression
 * - burgundy_ink: deep rich burgundy pigment ink
 * - white_ink: crisp opaque cream/white silk-screen ink
 */
function createStyledLogoCanvas(
  logoImg: HTMLImageElement,
  finish: MockupFinishId,
  targetW: number,
  targetH: number
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = targetW;
  c.height = targetH;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (finish === 'gold_foil') {
    // 1. Draw raw logo
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
    // 2. Source-in gold foil gradient with luminous highlights
    ctx.globalCompositeOperation = 'source-in';
    const goldGrad = ctx.createLinearGradient(0, 0, targetW, targetH);
    goldGrad.addColorStop(0, '#C9A364');
    goldGrad.addColorStop(0.24, '#F7E7B8');
    goldGrad.addColorStop(0.48, '#B88F47');
    goldGrad.addColorStop(0.72, '#FBEFC9');
    goldGrad.addColorStop(1, '#8C682A');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, targetW, targetH);
  } else if (finish === 'burgundy_ink') {
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
    ctx.globalCompositeOperation = 'source-in';
    const inkGrad = ctx.createLinearGradient(0, 0, targetW, targetH);
    inkGrad.addColorStop(0, '#4A121C');
    inkGrad.addColorStop(1, '#340B13');
    ctx.fillStyle = inkGrad;
    ctx.fillRect(0, 0, targetW, targetH);
  } else if (finish === 'white_ink') {
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = '#FAF6F0';
    ctx.fillRect(0, 0, targetW, targetH);
  } else if (finish === 'embroidered') {
    // 3D Embroidered thread simulation:
    // Base thread tint
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
    ctx.globalCompositeOperation = 'source-in';
    const threadGrad = ctx.createLinearGradient(0, 0, targetW, targetH);
    threadGrad.addColorStop(0, '#751B27');
    threadGrad.addColorStop(0.5, '#56141D');
    threadGrad.addColorStop(1, '#380911');
    ctx.fillStyle = threadGrad;
    ctx.fillRect(0, 0, targetW, targetH);

    // Subtle stitch scanline texture across thread
    ctx.globalCompositeOperation = 'source-atop';
    ctx.strokeStyle = 'rgba(255, 230, 220, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 0; y < targetH; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(targetW, y);
      ctx.stroke();
    }
  } else if (finish === 'deboss') {
    // Blind deboss: soft paper tone with subtle shading
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = 'rgba(74, 18, 28, 0.38)';
    ctx.fillRect(0, 0, targetW, targetH);
  } else {
    // default screenprint / natural logo
    ctx.drawImage(logoImg, 0, 0, targetW, targetH);
  }

  return c;
}

/**
 * Cylindrically wraps the logo horizontally across a mug surface
 * using cosine column projection and lighting gradient.
 */
function drawCylindricalLogo(
  ctx: CanvasRenderingContext2D,
  logoCanvas: HTMLCanvasElement,
  cx: number,
  cy: number,
  destW: number,
  destH: number
) {
  const slices = 48;
  const sliceW = logoCanvas.width / slices;
  const startX = cx - destW / 2;
  const startY = cy - destH / 2;

  ctx.save();
  for (let i = 0; i < slices; i++) {
    // Angle on cylinder from -PI/3 to +PI/3
    const u = (i / slices) * 2 - 1; // -1 to +1
    const angle = u * (Math.PI * 0.36);
    const cosVal = Math.cos(angle);
    const xOnCylinder = startX + (Math.sin(angle) / Math.sin(Math.PI * 0.36) + 1) * 0.5 * destW;
    const colW = (destW / slices) * Math.max(0.2, cosVal * 1.08);

    // Light shading across cylinder curvature (highlight at u ~ -0.15)
    const light = 0.88 + 0.26 * Math.cos(angle - 0.25);

    ctx.save();
    ctx.globalAlpha = Math.min(1, Math.max(0.65, light));
    ctx.drawImage(
      logoCanvas,
      i * sliceW,
      0,
      sliceW,
      logoCanvas.height,
      xOnCylinder,
      startY,
      colW,
      destH
    );
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Renders an ultra-sharp product mockup frame on a 2D canvas context.
 */
export async function renderProductMockup(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  params: MockupRenderParams
): Promise<void> {
  const { product, logoUrl, finish, scalePct, offsetXPct, offsetYPct, rotationDeg } = params;

  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Draw Product Background
  if (product.id === 'velvet_gold') {
    // Procedural luxury royal burgundy velvet presentation box
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.46, w * 0.05, w * 0.5, h * 0.5, w * 0.72);
    grad.addColorStop(0, '#4F121C');
    grad.addColorStop(0.5, '#2B080F');
    grad.addColorStop(1, '#170307');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fine plush nap noise
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#FAF6F0';
    for (let i = 0; i < 9000; i++) {
      ctx.fillRect((Math.sin(i * 12.3) * 0.5 + 0.5) * w, (Math.cos(i * 37.1) * 0.5 + 0.5) * h, 1.5, 1.5);
    }
    ctx.restore();

    // Dual fine metallic gold framing rules
    const inset = Math.round(w * 0.06);
    ctx.save();
    ctx.strokeStyle = '#C9A364';
    ctx.lineWidth = Math.max(2, w * 0.002);
    ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

    const inner = inset + Math.round(w * 0.015);
    ctx.strokeStyle = 'rgba(201, 163, 100, 0.45)';
    ctx.lineWidth = Math.max(1, w * 0.001);
    ctx.strokeRect(inner, inner, w - inner * 2, h - inner * 2);
    ctx.restore();
  } else if (product.id === 'stationery_deboss') {
    // Procedural heavyweight cotton deckle paper sheet
    ctx.fillStyle = '#EAE2D8';
    ctx.fillRect(0, 0, w, h);

    // Paper card area
    const cardInset = Math.round(w * 0.08);
    const cardW = w - cardInset * 2;
    const cardH = h - cardInset * 2;

    // Card shadow
    ctx.save();
    ctx.shadowColor = 'rgba(46, 14, 20, 0.22)';
    ctx.shadowBlur = Math.round(w * 0.035);
    ctx.shadowOffsetY = Math.round(w * 0.02);
    ctx.fillStyle = '#FAF6F0';
    ctx.fillRect(cardInset, cardInset, cardW, cardH);
    ctx.restore();

    // Card surface subtle warm gradient
    const paperGrad = ctx.createLinearGradient(cardInset, cardInset, cardInset + cardW, cardInset + cardH);
    paperGrad.addColorStop(0, '#FFFFFF');
    paperGrad.addColorStop(1, '#F4ECE1');
    ctx.fillStyle = paperGrad;
    ctx.fillRect(cardInset, cardInset, cardW, cardH);

    // Cotton fibers
    ctx.save();
    ctx.strokeStyle = 'rgba(120, 85, 70, 0.08)';
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 600; i++) {
      const rx = cardInset + ((Math.sin(i * 4.7) * 0.5 + 0.5) * cardW);
      const ry = cardInset + ((Math.cos(i * 9.1) * 0.5 + 0.5) * cardH);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + (Math.sin(i) * 8), ry + (Math.cos(i) * 8));
      ctx.stroke();
    }
    ctx.restore();
  } else if (product.bgUrl) {
    const bgImg = await loadImage(product.bgUrl);
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, w, h);
    } else {
      ctx.fillStyle = '#F5ECE3';
      ctx.fillRect(0, 0, w, h);
    }
  }

  // 2. Load & Process Transparent Logo
  let cleanLogoUrl = logoUrl;
  try {
    const processed = await processTransparentLogo(logoUrl);
    if (processed) cleanLogoUrl = processed;
  } catch {
    // Keep raw if cutout fails
  }

  const logoImg = await loadImage(cleanLogoUrl);
  if (!logoImg || logoImg.naturalWidth <= 0) return;

  // Compute Logo Dimensions & Placements
  const baseAspect = logoImg.naturalWidth / Math.max(1, logoImg.naturalHeight);
  const scale = (Math.max(12, Math.min(65, scalePct)) / 100) * w;
  const logoW = baseAspect >= 1 ? scale : scale * baseAspect;
  const logoH = baseAspect >= 1 ? scale / baseAspect : scale;

  const posX = (product.defaultX + offsetXPct / 100) * w;
  const posY = (product.defaultY + offsetYPct / 100) * h;
  const rotationRad = ((product.defaultRotationDeg + rotationDeg) * Math.PI) / 180;

  // 3. Create Styled Logo Offscreen
  const logoCanvas = createStyledLogoCanvas(
    logoImg,
    finish,
    Math.round(logoW),
    Math.round(logoH)
  );

  // 4. Composite onto Mockup Product
  ctx.save();
  ctx.translate(posX, posY);
  ctx.rotate(rotationRad);

  if (product.isCylindrical) {
    // Cylindrical projection for ceramic mug
    // Subtle drop shadow onto mug curve
    ctx.save();
    ctx.shadowColor = 'rgba(64, 18, 24, 0.22)';
    ctx.shadowBlur = Math.round(logoW * 0.05);
    ctx.shadowOffsetX = Math.round(logoW * 0.012);
    ctx.shadowOffsetY = Math.round(logoH * 0.02);
    ctx.globalAlpha = 0.75;
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();

    drawCylindricalLogo(ctx, logoCanvas, 0, 0, logoW, logoH);

    // Ceramic glossy reflection streak over logo
    const gloss = ctx.createLinearGradient(-logoW * 0.5, 0, logoW * 0.5, 0);
    gloss.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gloss.addColorStop(0.35, 'rgba(255, 255, 255, 0.22)');
    gloss.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(-logoW / 2, -logoH / 2, logoW, logoH);
  } else if (finish === 'embroidered') {
    // 3D Embroidered Thread Effect
    // Cast shadow from embroidery relief
    ctx.save();
    ctx.shadowColor = 'rgba(30, 8, 12, 0.45)';
    ctx.shadowBlur = Math.round(logoW * 0.028);
    ctx.shadowOffsetX = 1.2;
    ctx.shadowOffsetY = 2.4;
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();

    // Top highlight bevel
    ctx.save();
    ctx.shadowColor = 'rgba(255, 240, 230, 0.35)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = -0.8;
    ctx.shadowOffsetY = -0.8;
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();

    // Main thread stitches
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
  } else if (finish === 'deboss') {
    // Sunken letterpress deboss
    // Top inner shadow (light coming from top)
    ctx.save();
    ctx.shadowColor = 'rgba(42, 10, 16, 0.42)';
    ctx.shadowBlur = Math.round(logoW * 0.02);
    ctx.shadowOffsetY = 2;
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();

    // Bottom highlight ridge
    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.72)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetY = -1.2;
    ctx.globalCompositeOperation = 'overlay';
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();
  } else if (finish === 'gold_foil') {
    // Gold Foil Stamping on luxury surface
    ctx.save();
    // Warm gold contact shadow
    ctx.shadowColor = 'rgba(38, 8, 14, 0.55)';
    ctx.shadowBlur = Math.round(logoW * 0.032);
    ctx.shadowOffsetY = Math.max(2, logoW * 0.015);
    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();

    ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);

    // Specular diagonal foil glare beam
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const glare = ctx.createLinearGradient(-logoW * 0.5, -logoH * 0.5, logoW * 0.5, logoH * 0.5);
    glare.addColorStop(0, 'rgba(255, 245, 200, 0)');
    glare.addColorStop(0.46, 'rgba(255, 248, 220, 0.45)');
    glare.addColorStop(0.54, 'rgba(255, 255, 255, 0.65)');
    glare.addColorStop(0.62, 'rgba(255, 248, 220, 0.4)');
    glare.addColorStop(1, 'rgba(255, 245, 200, 0)');
    ctx.fillStyle = glare;
    ctx.fillRect(-logoW / 2, -logoH / 2, logoW, logoH);
    ctx.restore();
  } else {
    // Screenprint on tote / kraft / apparel
    if (product.id === 'tote_bag') {
      // Multiply ink with fabric weave
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.94;
      ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
      ctx.restore();
    } else if (product.id === 'flower_pack' || product.id === 'kraft_bag') {
      // Natural paper ink absorption
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.96;
      ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
      ctx.restore();
    } else {
      ctx.drawImage(logoCanvas, -logoW / 2, -logoH / 2, logoW, logoH);
    }
  }

  ctx.restore();
}

/**
 * Capture high-resolution JPEG / PNG data URL of any product mockup.
 */
export async function captureMockupDataUrl(
  params: MockupRenderParams,
  format: 'jpeg' | 'png' = 'jpeg',
  resolution = 1800
): Promise<{ dataUrl: string; width: number; height: number; blob: Blob }> {
  const canvas = document.createElement('canvas');
  canvas.width = resolution;
  canvas.height = resolution;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not acquire 2D canvas context for mockup capture');

  await renderProductMockup(ctx, resolution, resolution, params);

  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const quality = format === 'jpeg' ? 0.98 : 1.0;
  const dataUrl = canvas.toDataURL(mime, quality);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to encode mockup canvas to Blob'));
      },
      mime,
      quality
    );
  });

  return {
    dataUrl,
    width: resolution,
    height: resolution,
    blob,
  };
}

/**
 * Build & Download complete ZIP bundle of all 7 brand mockup styles at 2K resolution.
 */
export async function exportAllMockupsZip(
  logoUrl: string,
  onProgress?: (status: string, pct: number) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('Grace_and_Vine_Logo_Mockups_2027');
  const count = MOCKUP_PRODUCTS.length;

  for (let i = 0; i < count; i++) {
    const product = MOCKUP_PRODUCTS[i];
    onProgress?.(`Rendering 2K Mockup: ${product.name} (${i + 1}/${count})...`, Math.round(((i + 0.2) / count) * 90));

    const { blob } = await captureMockupDataUrl(
      {
        product,
        logoUrl,
        finish: product.defaultFinish,
        scalePct: product.defaultScale,
        offsetXPct: 0,
        offsetYPct: 0,
        rotationDeg: 0,
      },
      'jpeg',
      1800
    );

    const filename = `Grace_and_Vine_Mockup_${String(i + 1).padStart(2, '0')}_${product.id}.jpg`;
    folder?.file(filename, blob);
  }

  onProgress?.('Compressing 2K Mockup Studio ZIP archive...', 95);
  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  const zipFilename = 'Grace_and_Vine_Floral_Logo_Mockup_Collection_2027.zip';
  await downloadBlobAsFile(zipBlob, zipFilename);
  recordExportInVault(zipBlob, zipFilename);
}
