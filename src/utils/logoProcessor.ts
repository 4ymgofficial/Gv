const trimmedLogoCache = new Map<string, string>();
const inFlightLogoCache = new Map<string, Promise<string>>();

export function getCachedProcessedLogo(dataUrl: string | null | undefined): string | null {
  if (!dataUrl) return null;
  return trimmedLogoCache.get(dataUrl) || null;
}

/**
 * Produces a crystal-clear, halo-free transparent PNG from any Grace & Vine logo source:
 * 1. Auto-detects and strips dark/mismatched screenshot frame borders (e.g. SmartSelect edges).
 * 2. Flood-fills outer background AND flat interior enclosed paper pockets / letter counters
 *    while preserving soft blush/pink petals and crisp serif/script strokes.
 * 3. Applies 2px vector-projection alpha matting + color decontamination so zero cream halo
 *    appears on ivory, terracotta, or deep burgundy backgrounds.
 * 4. Tightly crops empty transparent padding so logos scale bold and sharp.
 */
export async function processTransparentLogo(dataUrl: string): Promise<string> {
  if (!dataUrl) return dataUrl;
  const cached = trimmedLogoCache.get(dataUrl);
  if (cached) return cached;

  const existing = inFlightLogoCache.get(dataUrl);
  if (existing) return existing;

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const rawW = img.naturalWidth || img.width;
        const rawH = img.naturalHeight || img.height;
        if (!rawW || !rawH) {
          resolve(dataUrl);
          return;
        }

        const tmpCanvas = document.createElement('canvas');
        tmpCanvas.width = rawW;
        tmpCanvas.height = rawH;
        const tmpCtx = tmpCanvas.getContext('2d', { willReadFrequently: true });
        if (!tmpCtx) {
          resolve(dataUrl);
          return;
        }
        tmpCtx.drawImage(img, 0, 0);
        const rawD = tmpCtx.getImageData(0, 0, rawW, rawH).data;

        const cornerOffsets = [
          0,
          (rawW - 1) * 4,
          (rawH - 1) * rawW * 4,
          ((rawH - 1) * rawW + (rawW - 1)) * 4,
        ];
        const opaqueCorners = cornerOffsets.filter((idx) => rawD[idx + 3] > 200).length;

        let workCanvas = tmpCanvas;

        if (opaqueCorners > 0) {
          // Sample true paper/background color slightly inset from corners to ignore screenshot frame artifacts
          const inset = Math.min(18, Math.max(4, Math.floor(Math.min(rawW, rawH) * 0.04)));
          const samplePts = [
            [inset, inset],
            [rawW - 1 - inset, inset],
            [inset, rawH - 1 - inset],
            [rawW - 1 - inset, rawH - 1 - inset],
          ];
          let bgR = 0;
          let bgG = 0;
          let bgB = 0;
          let sampleCount = 0;
          for (const [sx, sy] of samplePts) {
            const idx = (sy * rawW + sx) * 4;
            if (rawD[idx + 3] > 200) {
              bgR += rawD[idx];
              bgG += rawD[idx + 1];
              bgB += rawD[idx + 2];
              sampleCount++;
            }
          }

          if (sampleCount > 0) {
            bgR = Math.round(bgR / sampleCount);
            bgG = Math.round(bgG / sampleCount);
            bgB = Math.round(bgB / sampleCount);

            // Detect outer screenshot borders (black/white frame lines up to ~4% of width)
            const isRowUniformBg = (y: number) => {
              let bad = 0;
              for (let x = inset; x < rawW - inset; x += 4) {
                const idx = (y * rawW + x) * 4;
                const diff =
                  Math.abs(rawD[idx] - bgR) +
                  Math.abs(rawD[idx + 1] - bgG) +
                  Math.abs(rawD[idx + 2] - bgB);
                if (diff > 55) bad++;
              }
              return bad <= 2;
            };
            const isColUniformBg = (x: number) => {
              let bad = 0;
              for (let y = inset; y < rawH - inset; y += 4) {
                const idx = (y * rawW + x) * 4;
                const diff =
                  Math.abs(rawD[idx] - bgR) +
                  Math.abs(rawD[idx + 1] - bgG) +
                  Math.abs(rawD[idx + 2] - bgB);
                if (diff > 55) bad++;
              }
              return bad <= 2;
            };

            let trimTop = 0;
            let trimBot = 0;
            let trimLeft = 0;
            let trimRight = 0;
            const maxTrim = Math.min(18, Math.floor(Math.min(rawW, rawH) * 0.04));
            while (trimTop < maxTrim && !isRowUniformBg(trimTop)) trimTop++;
            while (trimBot < maxTrim && !isRowUniformBg(rawH - 1 - trimBot)) trimBot++;
            while (trimLeft < maxTrim && !isColUniformBg(trimLeft)) trimLeft++;
            while (trimRight < maxTrim && !isColUniformBg(rawW - 1 - trimRight)) trimRight++;
            if (trimTop > 0) trimTop += 2;
            if (trimBot > 0) trimBot += 2;
            if (trimLeft > 0) trimLeft += 2;
            if (trimRight > 0) trimRight += 2;

            const w = Math.max(12, rawW - trimLeft - trimRight);
            const h = Math.max(12, rawH - trimTop - trimBot);
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const ctx = c.getContext('2d', { willReadFrequently: true });
            if (ctx) {
              ctx.drawImage(tmpCanvas, trimLeft, trimTop, w, h, 0, 0, w, h);
              const imgData = ctx.getImageData(0, 0, w, h);
              const data = imgData.data;
              const orig = new Uint8ClampedArray(data);

              const total = w * h;
              const visited = new Uint8Array(total);
              const isBg = new Uint8Array(total);
              const queue = new Int32Array(total);
              let qH = 0;
              let qT = 0;

              const tol = 28;
              const maxDistSq = tol * tol * 3;
              const matchesBg = (pIdx: number, dSq: number) => {
                const i = pIdx * 4;
                if (orig[i + 3] < 15) return true;
                const r = orig[i];
                const g = orig[i + 1];
                const b = orig[i + 2];
                const dr = r - bgR;
                const dg = g - bgG;
                const db = b - bgB;
                if (dr * dr + dg * dg + db * db <= dSq) {
                  // Protect soft blush/pink petals that are noticeably warmer/pinker than background paper
                  if (r - g > 20 && g < bgG - 14) return false;
                  return true;
                }
                return false;
              };

              // Seed all 4 outer edges
              for (let x = 0; x < w; x++) {
                const pTop = x;
                const pBot = (h - 1) * w + x;
                if (!visited[pTop] && matchesBg(pTop, maxDistSq)) {
                  visited[pTop] = 1;
                  queue[qT++] = pTop;
                }
                if (!visited[pBot] && matchesBg(pBot, maxDistSq)) {
                  visited[pBot] = 1;
                  queue[qT++] = pBot;
                }
              }
              for (let y = 1; y < h - 1; y++) {
                const pLeft = y * w;
                const pRight = y * w + (w - 1);
                if (!visited[pLeft] && matchesBg(pLeft, maxDistSq)) {
                  visited[pLeft] = 1;
                  queue[qT++] = pLeft;
                }
                if (!visited[pRight] && matchesBg(pRight, maxDistSq)) {
                  visited[pRight] = 1;
                  queue[qT++] = pRight;
                }
              }

              // Seed flat interior paper pockets (wreath center & enclosed letter counters)
              const seedTolSq = 18 * 18 * 3;
              for (let y = 2; y < h - 2; y++) {
                for (let x = 2; x < w - 2; x++) {
                  const p = y * w + x;
                  if (visited[p]) continue;
                  const i = p * 4;
                  const r = orig[i];
                  const g = orig[i + 1];
                  const b = orig[i + 2];
                  const dr = r - bgR;
                  const dg = g - bgG;
                  const db = b - bgB;
                  if (
                    dr * dr + dg * dg + db * db <= seedTolSq &&
                    g >= bgG - 16 &&
                    b >= bgB - 18 &&
                    r - g <= 18
                  ) {
                    visited[p] = 1;
                    queue[qT++] = p;
                  }
                }
              }

              while (qH < qT) {
                const p = queue[qH++];
                isBg[p] = 1;
                const px = p % w;
                const py = (p - px) / w;
                if (px > 0 && !visited[p - 1] && matchesBg(p - 1, maxDistSq)) {
                  visited[p - 1] = 1;
                  queue[qT++] = p - 1;
                }
                if (px < w - 1 && !visited[p + 1] && matchesBg(p + 1, maxDistSq)) {
                  visited[p + 1] = 1;
                  queue[qT++] = p + 1;
                }
                if (py > 0 && !visited[p - w] && matchesBg(p - w, maxDistSq)) {
                  visited[p - w] = 1;
                  queue[qT++] = p - w;
                }
                if (py < h - 1 && !visited[p + w] && matchesBg(p + w, maxDistSq)) {
                  visited[p + w] = 1;
                  queue[qT++] = p + w;
                }
              }

              // 2px distance field from background for vector-projection alpha matting & color decontamination
              const distFromBg = new Uint8Array(total);
              distFromBg.fill(9);
              for (let p = 0; p < total; p++) {
                if (isBg[p]) distFromBg[p] = 0;
              }
              for (let step = 1; step <= 2; step++) {
                for (let y = 0; y < h; y++) {
                  for (let x = 0; x < w; x++) {
                    const p = y * w + x;
                    if (distFromBg[p] < step) continue;
                    if (
                      (x > 0 && distFromBg[p - 1] === step - 1) ||
                      (x < w - 1 && distFromBg[p + 1] === step - 1) ||
                      (y > 0 && distFromBg[p - w] === step - 1) ||
                      (y < h - 1 && distFromBg[p + w] === step - 1)
                    ) {
                      distFromBg[p] = step;
                    }
                  }
                }
              }

              for (let p = 0; p < total; p++) {
                const dBg = distFromBg[p];
                if (dBg === 0) {
                  data[p * 4 + 3] = 0;
                } else if (dBg <= 2) {
                  const px = p % w;
                  const py = (p - px) / w;
                  const i = p * 4;
                  const r = orig[i];
                  const g = orig[i + 1];
                  const b = orig[i + 2];

                  let bestDistSq = -1;
                  let fR = r;
                  let fG = g;
                  let fB = b;
                  for (let dy = -3; dy <= 3; dy++) {
                    for (let dx = -3; dx <= 3; dx++) {
                      const nx = px + dx;
                      const ny = py + dy;
                      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
                      const np = ny * w + nx;
                      if (isBg[np]) continue;
                      const ni = np * 4;
                      const d2 =
                        (orig[ni] - bgR) ** 2 +
                        (orig[ni + 1] - bgG) ** 2 +
                        (orig[ni + 2] - bgB) ** 2;
                      if (d2 > bestDistSq) {
                        bestDistSq = d2;
                        fR = orig[ni];
                        fG = orig[ni + 1];
                        fB = orig[ni + 2];
                      }
                    }
                  }

                  const vx = fR - bgR;
                  const vy = fG - bgG;
                  const vz = fB - bgB;
                  const vLenSq = vx * vx + vy * vy + vz * vz;
                  if (vLenSq > 200) {
                    const ux = r - bgR;
                    const uy = g - bgG;
                    const uz = b - bgB;
                    const proj = (ux * vx + uy * vy + uz * vz) / vLenSq;
                    const alpha = Math.max(0, Math.min(1, proj * 1.12));
                    if (alpha <= 0.05) {
                      data[i + 3] = 0;
                    } else if (alpha < 0.96) {
                      data[i] = fR;
                      data[i + 1] = fG;
                      data[i + 2] = fB;
                      data[i + 3] = Math.round(orig[i + 3] * alpha);
                    }
                  }
                }
              }

              ctx.putImageData(imgData, 0, 0);
              workCanvas = c;
            }
          }
        }

        // Tightly crop transparent outer margins
        const w = workCanvas.width;
        const h = workCanvas.height;
        const wCtx = workCanvas.getContext('2d', { willReadFrequently: true });
        if (!wCtx) {
          resolve(dataUrl);
          return;
        }
        const data = wCtx.getImageData(0, 0, w, h).data;

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 18) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          const fallback = workCanvas.toDataURL('image/png');
          trimmedLogoCache.set(dataUrl, fallback);
          resolve(fallback);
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
          const fallback = workCanvas.toDataURL('image/png');
          trimmedLogoCache.set(dataUrl, fallback);
          resolve(fallback);
          return;
        }
        outCtx.drawImage(workCanvas, cx, cy, cw, ch, 0, 0, cw, ch);
        const finalUrl = outCanvas.toDataURL('image/png');
        trimmedLogoCache.set(dataUrl, finalUrl);
        resolve(finalUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });

  inFlightLogoCache.set(dataUrl, promise);
  return promise;
}
