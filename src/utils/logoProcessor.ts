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
          // Sample paper/background color just inside corners to establish base luminance & tint
          const inset = Math.min(16, Math.max(4, Math.floor(Math.min(rawW, rawH) * 0.025)));
          const samplePts = [
            [inset, inset],
            [rawW - 1 - inset, inset],
            [inset, rawH - 1 - inset],
            [rawW - 1 - inset, rawH - 1 - inset],
          ];
          let initBgR = 0;
          let initBgG = 0;
          let initBgB = 0;
          let sampleCount = 0;
          for (const [sx, sy] of samplePts) {
            const idx = (sy * rawW + sx) * 4;
            if (rawD[idx + 3] > 200) {
              initBgR += rawD[idx];
              initBgG += rawD[idx + 1];
              initBgB += rawD[idx + 2];
              sampleCount++;
            }
          }

          if (sampleCount > 0) {
            initBgR = Math.round(initBgR / sampleCount);
            initBgG = Math.round(initBgG / sampleCount);
            initBgB = Math.round(initBgB / sampleCount);
            const initBgLum = 0.299 * initBgR + 0.587 * initBgG + 0.114 * initBgB;

            // Detect continuous straight rectangular frame lines (single or double borders) in outer 18% bands
            const darkThresh = Math.min(185, Math.max(90, initBgLum - 52));
            const spanStartX = Math.floor(rawW * 0.16);
            const spanEndX = Math.ceil(rawW * 0.84);
            const spanStartY = Math.floor(rawH * 0.16);
            const spanEndY = Math.ceil(rawH * 0.84);

            const isHorizontalBorderRow = (y: number) => {
              let dark = 0;
              let totalSamples = 0;
              for (let x = spanStartX; x < spanEndX; x += 2) {
                const idx = (y * rawW + x) * 4;
                const lum = 0.299 * rawD[idx] + 0.587 * rawD[idx + 1] + 0.114 * rawD[idx + 2];
                if (rawD[idx + 3] > 180 && lum < darkThresh) dark++;
                totalSamples++;
              }
              return totalSamples > 0 && dark / totalSamples >= 0.72;
            };

            const isVerticalBorderCol = (x: number) => {
              let dark = 0;
              let totalSamples = 0;
              for (let y = spanStartY; y < spanEndY; y += 2) {
                const idx = (y * rawW + x) * 4;
                const lum = 0.299 * rawD[idx] + 0.587 * rawD[idx + 1] + 0.114 * rawD[idx + 2];
                if (rawD[idx + 3] > 180 && lum < darkThresh) dark++;
                totalSamples++;
              }
              return totalSamples > 0 && dark / totalSamples >= 0.72;
            };

            const scanBandY = Math.floor(rawH * 0.18);
            const scanBandX = Math.floor(rawW * 0.18);
            let innerTopBorder = -1;
            let innerBotBorder = -1;
            let innerLeftBorder = -1;
            let innerRightBorder = -1;

            for (let y = 0; y < scanBandY; y++) {
              if (isHorizontalBorderRow(y)) innerTopBorder = y;
            }
            for (let y = rawH - 1; y >= rawH - scanBandY; y--) {
              if (isHorizontalBorderRow(y)) innerBotBorder = y;
            }
            for (let x = 0; x < scanBandX; x++) {
              if (isVerticalBorderCol(x)) innerLeftBorder = x;
            }
            for (let x = rawW - 1; x >= rawW - scanBandX; x--) {
              if (isVerticalBorderCol(x)) innerRightBorder = x;
            }

            let cropX1 = 0;
            let cropY1 = 0;
            let cropX2 = rawW;
            let cropY2 = rawH;

            if (
              innerTopBorder >= 0 &&
              innerBotBorder > innerTopBorder + 20 &&
              innerLeftBorder >= 0 &&
              innerRightBorder > innerLeftBorder + 20
            ) {
              // Step 4px strictly inside the innermost detected frame line to erase all box ink & anti-aliasing
              cropX1 = innerLeftBorder + 4;
              cropY1 = innerTopBorder + 4;
              cropX2 = innerRightBorder - 3;
              cropY2 = innerBotBorder - 3;
            } else {
              // Fallback: trim dark/mismatched screenshot edges right on the perimeter (e.g. SmartSelect)
              const isRowUniformBg = (y: number) => {
                let bad = 0;
                for (let x = inset; x < rawW - inset; x += 4) {
                  const idx = (y * rawW + x) * 4;
                  const diff =
                    Math.abs(rawD[idx] - initBgR) +
                    Math.abs(rawD[idx + 1] - initBgG) +
                    Math.abs(rawD[idx + 2] - initBgB);
                  if (diff > 55) bad++;
                }
                return bad <= 2;
              };
              const isColUniformBg = (x: number) => {
                let bad = 0;
                for (let y = inset; y < rawH - inset; y += 4) {
                  const idx = (y * rawW + x) * 4;
                  const diff =
                    Math.abs(rawD[idx] - initBgR) +
                    Math.abs(rawD[idx + 1] - initBgG) +
                    Math.abs(rawD[idx + 2] - initBgB);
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
              cropX1 = trimLeft;
              cropY1 = trimTop;
              cropX2 = rawW - trimRight;
              cropY2 = rawH - trimBot;
            }

            const w = Math.max(12, cropX2 - cropX1);
            const h = Math.max(12, cropY2 - cropY1);
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const ctx = c.getContext('2d', { willReadFrequently: true });
            if (ctx) {
              ctx.drawImage(tmpCanvas, cropX1, cropY1, w, h, 0, 0, w, h);
              const imgData = ctx.getImageData(0, 0, w, h);
              const data = imgData.data;
              const orig = new Uint8ClampedArray(data);

              // Re-sample exact background paper color from corners of the cleanly cropped canvas
              let bgR = 0;
              let bgG = 0;
              let bgB = 0;
              let bgCnt = 0;
              const cInset = Math.min(6, Math.max(1, Math.floor(Math.min(w, h) * 0.015)));
              for (const [cxp, cyp] of [
                [cInset, cInset],
                [w - 1 - cInset, cInset],
                [cInset, h - 1 - cInset],
                [w - 1 - cInset, h - 1 - cInset],
              ]) {
                const idx = (cyp * w + cxp) * 4;
                if (orig[idx + 3] > 200) {
                  bgR += orig[idx];
                  bgG += orig[idx + 1];
                  bgB += orig[idx + 2];
                  bgCnt++;
                }
              }
              bgR = bgCnt > 0 ? Math.round(bgR / bgCnt) : initBgR;
              bgG = bgCnt > 0 ? Math.round(bgG / bgCnt) : initBgG;
              bgB = bgCnt > 0 ? Math.round(bgB / bgCnt) : initBgB;

              const total = w * h;
              const visited = new Uint8Array(total);
              const isBg = new Uint8Array(total);
              const queue = new Int32Array(total);
              let qH = 0;
              let qT = 0;

              const tol = 30;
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
                  if (r - g > 20 && g < bgG - 14) return false;
                  return true;
                }
                return false;
              };

              // 1. Seed all 4 outer edges to clear exterior background paper cleanly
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

              // 2. Clear enclosed flat-paper pockets (letter counters a/e/o/d/g/R & gaps inside ribbon/stems)
              // while keeping gradient-shaded warm flower petals opaque!
              const compVisited = new Uint8Array(total);
              const pocketDistSq = 20 * 20 * 3;
              const flatPaperDistSq = 13 * 13 * 3;
              const maxPocketArea = Math.max(90, Math.floor(total * 0.015));

              for (let y = 1; y < h - 1; y++) {
                for (let x = 1; x < w - 1; x++) {
                  const seed = y * w + x;
                  if (isBg[seed] || compVisited[seed] || !matchesBg(seed, pocketDistSq)) continue;

                  const compQueue: number[] = [seed];
                  compVisited[seed] = 1;
                  let head = 0;
                  let flatCount = 0;

                  while (head < compQueue.length) {
                    const p = compQueue[head++];
                    const i = p * 4;
                    const dr = orig[i] - bgR;
                    const dg = orig[i + 1] - bgG;
                    const db = orig[i + 2] - bgB;
                    if (dr * dr + dg * dg + db * db <= flatPaperDistSq) flatCount++;

                    if (compQueue.length > maxPocketArea) continue;

                    const px = p % w;
                    const py = (p - px) / w;
                    const neighbors = [
                      px > 0 ? p - 1 : -1,
                      px < w - 1 ? p + 1 : -1,
                      py > 0 ? p - w : -1,
                      py < h - 1 ? p + w : -1,
                    ];
                    for (const np of neighbors) {
                      if (np >= 0 && !isBg[np] && !compVisited[np] && matchesBg(np, pocketDistSq)) {
                        compVisited[np] = 1;
                        compQueue.push(np);
                      }
                    }
                  }

                  // Only clear small enclosed flat-paper pockets (counters & bow gaps), leaving shaded petals opaque
                  if (compQueue.length <= maxPocketArea && flatCount / compQueue.length >= 0.78) {
                    for (const p of compQueue) {
                      isBg[p] = 1;
                    }
                  }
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
