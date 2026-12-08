import { toCanvas } from 'html-to-image';
import { ExportImageFormat } from '../types';

export interface CaptureSlideOptions {
  node: HTMLElement;
  width: number;
  height: number;
  format: Exclude<ExportImageFormat, 'pdf'>;
  backgroundColor: string;
  supersample?: number;
}

const SYSTEM_FONT_SKIP = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'georgia',
  'times new roman',
  'arial',
  'helvetica',
  'apple color emoji',
  'segoe ui emoji',
]);

let cachedGoogleCssText: string | null = null;
const cachedWoff2DataUrl = new Map<string, string>();

function normalizeFontName(raw: string): string {
  return raw.trim().replace(/^["']|["']$/g, '');
}

function collectUsedFontFamilies(root: HTMLElement): Set<string> {
  const used = new Set<string>();
  const walk = (el: HTMLElement) => {
    const rawFamily = el.style.fontFamily || getComputedStyle(el).fontFamily || '';
    rawFamily.split(',').forEach((part) => {
      const clean = normalizeFontName(part);
      if (clean && !SYSTEM_FONT_SKIP.has(clean.toLowerCase())) {
        used.add(clean.toLowerCase());
      }
    });
    for (let i = 0; i < el.children.length; i += 1) {
      const child = el.children[i];
      if (child instanceof HTMLElement) {
        walk(child);
      }
    }
  };
  walk(root);
  return used;
}

async function getGoogleFontsCssText(): Promise<string> {
  if (cachedGoogleCssText !== null) return cachedGoogleCssText;
  if (typeof document === 'undefined') return '';

  const linkEl = document.querySelector<HTMLLinkElement>('link[href*="fonts.googleapis.com"]');
  if (!linkEl?.href) {
    cachedGoogleCssText = '';
    return '';
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(linkEl.href, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) {
      cachedGoogleCssText = '';
      return '';
    }
    cachedGoogleCssText = await res.text();
    return cachedGoogleCssText;
  } catch {
    return '';
  }
}

async function fetchFontAsDataUrl(fontUrl: string): Promise<string | null> {
  const cached = cachedWoff2DataUrl.get(fontUrl);
  if (cached) return cached;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(fontUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    if (dataUrl) {
      cachedWoff2DataUrl.set(fontUrl, dataUrl);
      return dataUrl;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Builds compact @font-face CSS containing only the Latin-subset web fonts
 * actively rendered on the target slide, preventing html-to-image SecurityErrors
 * and eliminating 30s stalls across 100+ unused language subset rules.
 */
async function buildUsedWebFontsEmbedCss(node: HTMLElement): Promise<string> {
  const usedFonts = collectUsedFontFamilies(node);
  if (usedFonts.size === 0) return '';

  const rawCss = await getGoogleFontsCssText();
  if (!rawCss) return '';

  const blockRegex = /@font-face\s*\{[^}]*\}/g;
  const blocks = rawCss.match(blockRegex) || [];

  const matchedBlocks = blocks.filter((block) => {
    const famMatch = block.match(/font-family:\s*['"]?([^'";]+)['"]?\s*;/i);
    if (!famMatch) return false;
    const fam = normalizeFontName(famMatch[1]).toLowerCase();
    if (!usedFonts.has(fam)) return false;

    const rangeMatch = block.match(/unicode-range:\s*([^;]+);/i);
    if (!rangeMatch) return true;
    // Keep Latin primary glyphs only (skip cyrillic, vietnamese, greek, latin-ext)
    return /U\+0000-00FF/i.test(rangeMatch[1]) || /U\+0{1,4}-/i.test(rangeMatch[1]);
  });

  if (matchedBlocks.length === 0) return '';

  const embeddedBlocks = await Promise.all(
    matchedBlocks.slice(0, 18).map(async (block) => {
      const urlMatch = block.match(/url\((['"]?)([^'")]+)\1\)/i);
      if (!urlMatch) return block;
      const dataUrl = await fetchFontAsDataUrl(urlMatch[2]);
      if (!dataUrl) return '';
      return block.replace(urlMatch[0], `url("${dataUrl}")`);
    })
  );

  return embeddedBlocks.filter(Boolean).join('\n');
}

/**
 * Wait for all web fonts and every <img> element inside the capture node
 * to be completely decoded before rasterizing, preventing blurry or blank frames.
 */
export async function waitForNodeAssetsReady(node: HTMLElement): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts) {
    await document.fonts.ready;
  }

  const images = Array.from(node.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      try {
        if (!img.complete) {
          await new Promise<void>((resolve) => {
            const done = () => {
              img.removeEventListener('load', done);
              img.removeEventListener('error', done);
              resolve();
            };
            img.addEventListener('load', done);
            img.addEventListener('error', done);
            setTimeout(done, 2500);
          });
        }
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => {});
        }
      } catch {
        // Ignore single broken external image decode
      }
    })
  );

  // Two animation frames ensure container query (cqw) typography and SVGs flush cleanly
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

/**
 * Capture crisp, non-blurry high-DPI slide output using 2x supersampled rendering
 * followed by high-quality canvas encoding (Lossless PNG, Ultra 98% JPEG, or 96% WebP).
 */
export async function captureCrispSlideDataUrl({
  node,
  width,
  height,
  format,
  backgroundColor,
  supersample = 2,
}: CaptureSlideOptions): Promise<{ dataUrl: string; outputWidth: number; outputHeight: number }> {
  await waitForNodeAssetsReady(node);
  const fontEmbedCSS = await buildUsedWebFontsEmbedCss(node);

  const renderOptions = (ratio: number) => ({
    width,
    height,
    pixelRatio: ratio,
    backgroundColor,
    cacheBust: false,
    skipAutoScale: true,
    fontEmbedCSS,
    style: {
      transform: 'scale(1)',
      transformOrigin: 'top left',
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: '0px',
      boxShadow: 'none',
    },
  });

  let sourceCanvas: HTMLCanvasElement;
  try {
    sourceCanvas = await toCanvas(node, renderOptions(supersample));
  } catch {
    // Graceful fallback if mobile GPU canvas memory limit is hit at 2x
    sourceCanvas = await toCanvas(node, renderOptions(1.5));
  }

  const outCanvas = document.createElement('canvas');
  outCanvas.width = sourceCanvas.width;
  outCanvas.height = sourceCanvas.height;

  const ctx = outCanvas.getContext('2d', { alpha: format === 'png' });
  if (!ctx) {
    throw new Error('Unable to acquire 2D canvas context for export');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Always fill opaque studio background first for JPEG/WebP to avoid black/soft alpha edges
  if (format === 'jpeg' || format === 'webp') {
    ctx.fillStyle = backgroundColor || '#FAF6F0';
    ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);
  }

  ctx.drawImage(sourceCanvas, 0, 0, outCanvas.width, outCanvas.height);

  const mimeType =
    format === 'jpeg'
      ? 'image/jpeg'
      : format === 'webp'
      ? 'image/webp'
      : 'image/png';
  const quality = format === 'jpeg' ? 0.98 : format === 'webp' ? 0.96 : 1.0;

  return {
    dataUrl: outCanvas.toDataURL(mimeType, quality),
    outputWidth: outCanvas.width,
    outputHeight: outCanvas.height,
  };
}

/**
 * Trigger reliable browser download via Blob + ObjectURL (avoids Chromium data-URL limits on large 4K PNGs).
 */
export async function downloadDataUrlAsFile(dataUrl: string, filename: string): Promise<void> {
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

