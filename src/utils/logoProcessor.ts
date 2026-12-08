import { processIsolatedArtworkToTransparentPng } from './artworkCutout';

const trimmedLogoCache = new Map<string, string>();

/**
 * Keys edge-connected background paper to true alpha=0 transparency AND crops excess
 * empty transparent margins so the Grace & Vine master logo reads bold and sharp
 * across slide headers and the top studio navigation.
 */
export async function processTransparentLogo(dataUrl: string): Promise<string> {
  if (!dataUrl) return dataUrl;
  const cached = trimmedLogoCache.get(dataUrl);
  if (cached) return cached;

  const cutout = await processIsolatedArtworkToTransparentPng(dataUrl, 36, false);

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(cutout);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(cutout);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, w, h).data;

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 18) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          trimmedLogoCache.set(dataUrl, cutout);
          resolve(cutout);
          return;
        }

        const pad = Math.max(4, Math.round(Math.min(w, h) * 0.015));
        const cx = Math.max(0, minX - pad);
        const cy = Math.max(0, minY - pad);
        const cw = Math.min(w - cx, maxX - minX + 1 + pad * 2);
        const ch = Math.min(h - cy, maxY - minY + 1 + pad * 2);

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cw;
        outCanvas.height = ch;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) {
          resolve(cutout);
          return;
        }
        outCtx.drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
        const finalUrl = outCanvas.toDataURL('image/png');
        trimmedLogoCache.set(dataUrl, finalUrl);
        resolve(finalUrl);
      } catch {
        resolve(cutout);
      }
    };
    img.onerror = () => resolve(cutout);
    img.src = cutout;
  });
}
