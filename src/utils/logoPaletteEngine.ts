import JSZip from 'jszip';
import { BrandColors } from '../types';
import { processTransparentLogo } from './logoProcessor';
import { downloadBlobAsFile } from './slideExporter';
import { recordExportInVault } from './exportVault';

export interface PaletteColorInfo {
  id: string;
  name: string;
  role: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  cmyk: { c: number; m: number; y: number; k: number };
  pantoneApprox: string;
  notes: string;
  isDarkText?: boolean;
}

export type LogoColorwayId =
  | 'original'
  | 'burgundy'
  | 'gold'
  | 'terracotta'
  | 'white'
  | 'peach'
  | 'noir';

export interface LogoColorwaySpec {
  id: LogoColorwayId;
  name: string;
  description: string;
  tintHex?: string;
  isGradient?: boolean;
  bgPreview: string;
  borderPreview: string;
}

export const LOGO_COLORWAYS: LogoColorwaySpec[] = [
  {
    id: 'original',
    name: 'Original Botanical',
    description: 'Authentic multi-tone peony floral wreath & serif signature',
    bgPreview: '#FAF6F0',
    borderPreview: '#D9C2B6',
  },
  {
    id: 'burgundy',
    name: 'Velvet Burgundy Ink',
    description: 'Official #5D1F28 monochrome silhouette for letterpress stamps',
    tintHex: '#5D1F28',
    bgPreview: '#FAF6F0',
    borderPreview: '#5D1F28',
  },
  {
    id: 'gold',
    name: 'Metallic Antique Gold',
    description: 'Luxury metallic foil gradient with rich warm Tuscan luster',
    isGradient: true,
    bgPreview: '#240A10',
    borderPreview: '#B8965A',
  },
  {
    id: 'white',
    name: 'Ivory White Screen',
    description: 'Clean opaque ivory for dark photography, stickers & noir velvet',
    tintHex: '#FAF6F0',
    bgPreview: '#361318',
    borderPreview: '#D9C2B6',
  },
  {
    id: 'terracotta',
    name: 'Warm Terracotta',
    description: 'Earthy Tuscan terracotta tone #C46D53 for ribbons & envelopes',
    tintHex: '#C46D53',
    bgPreview: '#FAF6F0',
    borderPreview: '#C46D53',
  },
  {
    id: 'noir',
    name: 'Noir Atelier',
    description: 'Deep midnight charcoal burgundy #240A10 for high contrast',
    tintHex: '#240A10',
    bgPreview: '#FAF6F0',
    borderPreview: '#240A10',
  },
];

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToCmyk(r: number, g: number, b: number): { c: number; m: number; y: number; k: number } {
  const rP = r / 255;
  const gP = g / 255;
  const bP = b / 255;
  const k = 1 - Math.max(rP, gP, bP);
  if (k >= 0.999) {
    return { c: 0, m: 0, y: 0, k: 100 };
  }
  const c = Math.round(((1 - rP - k) / (1 - k)) * 100);
  const m = Math.round(((1 - gP - k) / (1 - k)) * 100);
  const y = Math.round(((1 - bP - k) / (1 - k)) * 100);
  return {
    c: Math.max(0, Math.min(100, c)),
    m: Math.max(0, Math.min(100, m)),
    y: Math.max(0, Math.min(100, y)),
    k: Math.round(k * 100),
  };
}

export function getOfficialLogoPalette(brandColors?: BrandColors): PaletteColorInfo[] {
  const colors = brandColors || {
    terracotta: '#C46D53',
    deepAccent: '#5D1F28',
    mutedAccent: '#F1C3AF',
    primarySurface: '#FAF6F0',
    metallicAccent: '#B8965A',
    borderHairline: '#D9C2B6',
    inkMuted: '#6D4548',
  };

  const list: {
    id: string;
    name: string;
    role: string;
    hex: string;
    pantoneApprox: string;
    notes: string;
    isDarkText?: boolean;
  }[] = [
    {
      id: 'deep_burgundy',
      name: 'Deep Velvet Burgundy',
      role: 'Primary Logo & Signature Typography',
      hex: colors.deepAccent || '#5D1F28',
      pantoneApprox: 'PANTONE 7428 C',
      notes: 'Main brand petal ink, header headlines & master logo stamp',
    },
    {
      id: 'antique_gold',
      name: 'Antique Tuscan Gold',
      role: 'Metallic Foil & Heritage Crest',
      hex: colors.metallicAccent || '#B8965A',
      pantoneApprox: 'PANTONE 871 C (Metallic)',
      notes: 'Foil stamping, GV monogram frame, seal borders & luxury accents',
    },
    {
      id: 'warm_terracotta',
      name: 'Warm Tuscan Terracotta',
      role: 'Primary Accent & Rose Bloom',
      hex: colors.terracotta || '#C46D53',
      pantoneApprox: 'PANTONE 7592 C',
      notes: 'Rose petals, call-to-action badges, ribbons & price tags',
    },
    {
      id: 'peach_blossom',
      name: 'Peach Blossom Rose',
      role: 'Secondary Floral Tint & Badge Ground',
      hex: colors.mutedAccent || '#F1C3AF',
      pantoneApprox: 'PANTONE 7520 C',
      notes: 'Floral petal highlights, pill badges, and warm tint overlays',
      isDarkText: true,
    },
    {
      id: 'alabaster_cream',
      name: 'Warm Alabaster Canvas',
      role: 'Primary Paper & Background Ground',
      hex: colors.primarySurface || '#FAF6F0',
      pantoneApprox: 'PANTONE Warm Gray 1 C',
      notes: 'Archival deckle paper, packaging cards & editorial slide ground',
      isDarkText: true,
    },
    {
      id: 'noir_burgundy',
      name: 'Noir Atelier Burgundy',
      role: 'Deep Luxury Contrast & Night Velvet',
      hex: '#240A10',
      pantoneApprox: 'PANTONE Black 7 C / 7428 C',
      notes: 'High-contrast backgrounds, midnight velvet boxes & dark mode',
    },
  ];

  return list.map((item) => {
    const rgb = hexToRgb(item.hex);
    const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
    return {
      ...item,
      rgb,
      cmyk,
    };
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error('Failed to load image asset for logo palette: ' + e));
    img.src = src;
  });
}

/**
 * Generates an ultra high-resolution (2048×2048) transparent PNG of the logo
 * in any selected colorway (Original, Burgundy, Gold Foil, White, Terracotta, Noir).
 */
export async function renderLogoColorwayCanvas(
  logoSrc: string,
  colorway: LogoColorwayId,
  size: number = 2048
): Promise<HTMLCanvasElement> {
  const transparentCutout = await processTransparentLogo(logoSrc);
  const img = await loadImage(transparentCutout || logoSrc);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create 2D canvas context');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Calculate proportional containment with 10% safety margin for clean breathing room
  const margin = size * 0.08;
  const maxW = size - margin * 2;
  const maxH = size - margin * 2;
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const dx = (size - drawW) / 2;
  const dy = (size - drawH) / 2;

  if (colorway === 'original') {
    ctx.drawImage(img, dx, dy, drawW, drawH);
    return canvas;
  }

  // Draw the logo base first
  ctx.drawImage(img, dx, dy, drawW, drawH);

  // Composite fill over existing logo alpha
  ctx.globalCompositeOperation = 'source-in';

  if (colorway === 'gold') {
    const goldGrad = ctx.createLinearGradient(dx, dy, dx + drawW, dy + drawH);
    goldGrad.addColorStop(0, '#D4AF37');
    goldGrad.addColorStop(0.18, '#F6E6B4');
    goldGrad.addColorStop(0.35, '#C59A44');
    goldGrad.addColorStop(0.55, '#FFFAEC');
    goldGrad.addColorStop(0.75, '#B38734');
    goldGrad.addColorStop(1, '#8C6524');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle metallic highlight sheen
    ctx.globalCompositeOperation = 'source-atop';
    const sheenGrad = ctx.createLinearGradient(0, dy, size, dy + drawH * 0.7);
    sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    sheenGrad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, size, size);
  } else if (colorway === 'burgundy') {
    const inkGrad = ctx.createLinearGradient(dx, dy, dx + drawW, dy + drawH);
    inkGrad.addColorStop(0, '#5D1F28');
    inkGrad.addColorStop(1, '#421118');
    ctx.fillStyle = inkGrad;
    ctx.fillRect(0, 0, size, size);
  } else if (colorway === 'white') {
    ctx.fillStyle = '#FAF6F0';
    ctx.fillRect(0, 0, size, size);
  } else if (colorway === 'terracotta') {
    const terraGrad = ctx.createLinearGradient(dx, dy, dx + drawW, dy + drawH);
    terraGrad.addColorStop(0, '#C46D53');
    terraGrad.addColorStop(1, '#A8533C');
    ctx.fillStyle = terraGrad;
    ctx.fillRect(0, 0, size, size);
  } else if (colorway === 'peach') {
    ctx.fillStyle = '#F1C3AF';
    ctx.fillRect(0, 0, size, size);
  } else if (colorway === 'noir') {
    ctx.fillStyle = '#240A10';
    ctx.fillRect(0, 0, size, size);
  }

  return canvas;
}

/**
 * Downloads a transparent logo directly to device in any colorway.
 */
export async function downloadLogoColorwayFile(
  logoSrc: string,
  logoName: string,
  colorway: LogoColorwayId,
  size: number = 2048
): Promise<{ blob: Blob; filename: string }> {
  const canvas = await renderLogoColorwayCanvas(logoSrc, colorway, size);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Canvas toBlob failed'))), 'image/png', 1.0);
  });

  const cleanLogoSlug = logoName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const filename = `Grace_and_Vine_${cleanLogoSlug}_${colorway}_2K.png`;

  await downloadBlobAsFile(blob, filename);
  recordExportInVault(blob, filename);

  return { blob, filename };
}

/**
 * Generates an archival 2400×1600px Brand & Logo Color Palette Card
 * suitable for print vendors, branding guides, and master archiving.
 */
export async function generatePaletteCardBlob(
  logoSrc: string,
  brandColors?: BrandColors
): Promise<{ blob: Blob; dataUrl: string }> {
  await document.fonts.ready;
  const palette = getOfficialLogoPalette(brandColors);

  const transparentCutout = await processTransparentLogo(logoSrc);
  const logoImg = await loadImage(transparentCutout || logoSrc).catch(() => null);

  const w = 2400;
  const h = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Cannot acquire canvas context for palette card');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Warm textured ground
  ctx.fillStyle = '#FAF6F0';
  ctx.fillRect(0, 0, w, h);

  // Subtle deckle paper border
  ctx.strokeStyle = '#D9C2B6';
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 50, w - 100, h - 100);

  ctx.strokeStyle = '#B8965A';
  ctx.lineWidth = 1;
  ctx.strokeRect(62, 62, w - 124, h - 124);

  // 2. Header Section
  const headerY = 120;
  // If logo available, draw logo badge
  if (logoImg) {
    const logoMaxH = 170;
    const scale = Math.min(logoMaxH / logoImg.naturalHeight, 280 / logoImg.naturalWidth);
    const lw = logoImg.naturalWidth * scale;
    const lh = logoImg.naturalHeight * scale;
    ctx.drawImage(logoImg, 100, headerY, lw, lh);
  }

  // Header Typography
  ctx.fillStyle = '#5D1F28';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('GRACE & VINE FLORAL ATELIER', 380, headerY + 45);

  ctx.fillStyle = '#6D4548';
  ctx.font = '400 22px "DM Sans", sans-serif';
  ctx.letterSpacing = '0.12em';
  ctx.fillText('OFFICIAL BRAND & LOGO COLOR PALETTE · VALENTINE 2027', 380, headerY + 85);

  ctx.fillStyle = '#B8965A';
  ctx.font = 'italic 500 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Rooted in Grace — Tuscan Editorial Palette Specifications', 380, headerY + 125);

  // Horizontal divider rule
  ctx.strokeStyle = '#D9C2B6';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(100, 320);
  ctx.lineTo(w - 100, 320);
  ctx.stroke();

  // 3. Color Swatches Grid (6 primary swatches in 2 rows of 3 columns)
  const cols = 3;
  const startX = 100;
  const startY = 360;
  const cardW = 690;
  const cardH = 480;
  const gapX = 65;
  const gapY = 50;

  palette.forEach((color, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    // Swatch container card
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(46, 14, 20, 0.08)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = '#D9C2B6';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.stroke();

    // Large Color Block (top half of card)
    const blockH = 240;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, blockH, [16, 16, 0, 0]);
    ctx.clip();

    ctx.fillStyle = color.hex;
    ctx.fillRect(x, y, cardW, blockH);

    // Subtle gloss highlight on color block
    const gloss = ctx.createLinearGradient(x, y, x + cardW, y + blockH);
    gloss.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    gloss.addColorStop(1, 'rgba(0, 0, 0, 0.12)');
    ctx.fillStyle = gloss;
    ctx.fillRect(x, y, cardW, blockH);
    ctx.restore();

    // Color Name on block
    ctx.fillStyle = color.isDarkText ? '#240A10' : '#FAF6F0';
    ctx.font = '600 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(color.name, x + 24, y + 50);

    ctx.font = '500 16px "DM Sans", sans-serif';
    ctx.fillText(color.role, x + 24, y + 80);

    // HEX Code Badge on top-right of block
    ctx.fillStyle = color.isDarkText ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.roundRect(x + cardW - 170, y + 25, 145, 42, 8);
    ctx.fill();

    ctx.fillStyle = color.isDarkText ? '#240A10' : '#FFFFFF';
    ctx.font = '700 20px monospace';
    ctx.fillText(color.hex, x + cardW - 156, y + 53);

    // Values in Card Body (bottom half)
    const bodyY = y + blockH + 34;

    // HEX
    ctx.fillStyle = '#6D4548';
    ctx.font = '500 15px "DM Sans", sans-serif';
    ctx.fillText('HEX', x + 24, bodyY);
    ctx.fillStyle = '#5D1F28';
    ctx.font = '700 20px monospace';
    ctx.fillText(color.hex, x + 75, bodyY);

    // RGB
    ctx.fillStyle = '#6D4548';
    ctx.font = '500 15px "DM Sans", sans-serif';
    ctx.fillText('RGB', x + 240, bodyY);
    ctx.fillStyle = '#5D1F28';
    ctx.font = '600 18px monospace';
    ctx.fillText(`${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}`, x + 285, bodyY);

    // CMYK
    ctx.fillStyle = '#6D4548';
    ctx.font = '500 15px "DM Sans", sans-serif';
    ctx.fillText('CMYK', x + 24, bodyY + 38);
    ctx.fillStyle = '#5D1F28';
    ctx.font = '600 17px monospace';
    ctx.fillText(`C:${color.cmyk.c}% M:${color.cmyk.m}% Y:${color.cmyk.y}% K:${color.cmyk.k}%`, x + 75, bodyY + 38);

    // Approx Pantone
    ctx.fillStyle = '#B8965A';
    ctx.font = '700 16px "DM Sans", sans-serif';
    ctx.fillText(color.pantoneApprox, x + 24, bodyY + 76);

    // Usage Notes
    ctx.fillStyle = '#6D4548';
    ctx.font = '400 15px "DM Sans", sans-serif';
    ctx.fillText(color.notes, x + 24, bodyY + 110);
  });

  // 4. Footer Information
  const footerY = h - 90;
  ctx.strokeStyle = '#D9C2B6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(100, footerY);
  ctx.lineTo(w - 100, footerY);
  ctx.stroke();

  ctx.fillStyle = '#5D1F28';
  ctx.font = '600 18px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Grace & Vine Floral Studio · Master Identity Vault', 100, footerY + 38);

  ctx.fillStyle = '#6D4548';
  ctx.font = '400 15px "DM Sans", sans-serif';
  ctx.fillText('Official Colorway Spec for Print, Digital Media, Web & Apparel · 300 DPI Ultra Archive', 550, footerY + 37);

  ctx.fillStyle = '#B8965A';
  ctx.font = '600 16px monospace';
  ctx.fillText('2400×1600 · sRGB Master · CC 2027', w - 420, footerY + 37);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.96);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Canvas toBlob failed'))), 'image/jpeg', 0.96);
  });

  return { blob, dataUrl };
}

/**
 * Downloads the full Brand Logo & Palette Kit ZIP file directly to user device.
 */
export async function exportCompleteLogoKitZip(
  logoSrc: string,
  logoName: string,
  brandColors?: BrandColors,
  onProgress?: (status: string, pct: number) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('Grace_and_Vine_Logo_Palette_Kit_2027');

  onProgress?.('Rendering transparent 2K master logos in all palette colorways...', 15);

  const colorways: { id: LogoColorwayId; filename: string }[] = [
    { id: 'original', filename: '01_Logo_Transparent_Original_Botanical_2K.png' },
    { id: 'burgundy', filename: '02_Logo_Transparent_Velvet_Burgundy_2K.png' },
    { id: 'gold', filename: '03_Logo_Transparent_Metallic_Gold_Foil_2K.png' },
    { id: 'white', filename: '04_Logo_Transparent_Ivory_White_2K.png' },
    { id: 'terracotta', filename: '05_Logo_Transparent_Warm_Terracotta_2K.png' },
    { id: 'noir', filename: '06_Logo_Transparent_Noir_Atelier_2K.png' },
  ];

  for (let i = 0; i < colorways.length; i++) {
    const cw = colorways[i];
    onProgress?.(`Generating ${cw.filename.replace('.png', '')}...`, 20 + i * 10);
    const canvas = await renderLogoColorwayCanvas(logoSrc, cw.id, 2048);
    const blob = await new Promise<Blob>((resolve) => canvas.toBlob((b) => resolve(b!), 'image/png', 1.0));
    folder?.file(cw.filename, blob);
  }

  onProgress?.('Generating archival 2400×1600 Brand Palette Card...', 80);
  const paletteCard = await generatePaletteCardBlob(logoSrc, brandColors);
  folder?.file('07_Grace_and_Vine_Color_Palette_Card_2K.jpg', paletteCard.blob);

  // JSON tokens
  const palette = getOfficialLogoPalette(brandColors);
  const jsonContent = JSON.stringify(
    {
      brand: 'Grace & Vine Floral Atelier',
      edition: 'Valentine 2027',
      colors: palette.map((c) => ({
        id: c.id,
        name: c.name,
        role: c.role,
        hex: c.hex,
        rgb: c.rgb,
        cmyk: c.cmyk,
        pantone: c.pantoneApprox,
      })),
    },
    null,
    2
  );
  folder?.file('08_Grace_and_Vine_Palette_Tokens.json', jsonContent);

  // CSS variables
  const cssContent = `:root {\n${palette
    .map((c) => `  --gv-${c.id.replace(/_/g, '-')}: ${c.hex}; /* ${c.name} */`)
    .join('\n')}\n}\n`;
  folder?.file('09_Grace_and_Vine_Palette_Variables.css', cssContent);

  // README
  const readmeContent = `GRACE & VINE FLORAL ATELIER — BRAND LOGO & PALETTE MASTER KIT (2027)
========================================================================

Contents:
1. 01_Logo_Transparent_Original_Botanical_2K.png — Official full-color transparent logo.
2. 02_Logo_Transparent_Velvet_Burgundy_2K.png — Deep burgundy monochrome for letterpress stamps.
3. 03_Logo_Transparent_Metallic_Gold_Foil_2K.png — Rich metallic gold for foil embossing.
4. 04_Logo_Transparent_Ivory_White_2K.png — Opaque ivory white for dark photos & black paper.
5. 05_Logo_Transparent_Warm_Terracotta_2K.png — Warm terracotta accent for ribbons & wraps.
6. 06_Logo_Transparent_Noir_Atelier_2K.png — Midnight atelier silhouette.
7. 07_Grace_and_Vine_Color_Palette_Card_2K.jpg — 2400×1600 Archival Swatch Card with HEX/RGB/CMYK.
8. 08_Grace_and_Vine_Palette_Tokens.json — JSON design tokens.
9. 09_Grace_and_Vine_Palette_Variables.css — CSS variables.

Typography Pairings:
- Display Serif: Cormorant Garamond / Bodoni
- Editorial Body: DM Sans / Inter
- Tagline: "Rooted in Grace"

Exported directly from Grace & Vine Brand Studio.
`;
  folder?.file('README_Brand_Guidelines.txt', readmeContent);

  onProgress?.('Compressing Brand Kit ZIP archive...', 95);
  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  const zipFilename = 'Grace_and_Vine_Brand_Logo_and_Palette_Kit_2027.zip';
  await downloadBlobAsFile(zipBlob, zipFilename);
  recordExportInVault(zipBlob, zipFilename);
}
