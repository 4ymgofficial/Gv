/**
 * Flood-fill edge-connected alpha matting for isolated floral illustrations & transparent logos.
 * Preserves internal white/ivory highlights and white petals by only keying connected background regions
 * originating from the outer image edges, with feathered edge anti-aliasing.
 */

const cutoutCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();

export async function processIsolatedArtworkToTransparentPng(
  src: string,
  tolerance = 36,
  removeInteriorWhiteHoles = false
): Promise<string> {
  if (!src) return src;
  const cacheKey = `${src}::${tolerance}::${removeInteriorWhiteHoles ? 1 : 0}`;
  const cached = cutoutCache.get(cacheKey);
  if (cached) return cached;

  const existingPromise = inFlightCache.get(cacheKey);
  if (existingPromise) return existingPromise;

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(src);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        // Sample corner pixels to determine background color
        const corners = [
          0,
          (w - 1) * 4,
          (h - 1) * w * 4,
          ((h - 1) * w + (w - 1)) * 4,
        ];
        let bgR = 0;
        let bgG = 0;
        let bgB = 0;
        let validCount = 0;
        for (const cIdx of corners) {
          if (data[cIdx + 3] > 200) {
            bgR += data[cIdx];
            bgG += data[cIdx + 1];
            bgB += data[cIdx + 2];
            validCount++;
          }
        }
        // Already transparent edges?
        if (validCount === 0) {
          cutoutCache.set(cacheKey, src);
          resolve(src);
          return;
        }
        bgR = Math.round(bgR / validCount);
        bgG = Math.round(bgG / validCount);
        bgB = Math.round(bgB / validCount);

        const totalPixels = w * h;
        const visited = new Uint8Array(totalPixels);
        const isBg = new Uint8Array(totalPixels);
        const queue = new Int32Array(totalPixels);
        let qHead = 0;
        let qTail = 0;

        const maxDistSq = tolerance * tolerance * 3;
        const paperEdgeMaxDistSq = (tolerance + 24) * (tolerance + 24) * 3;

        const matchesBg = (pIdx: number, strictTolSq: number) => {
          const i = pIdx * 4;
          const a = data[i + 3];
          if (a < 15) return true;
          const dr = data[i] - bgR;
          const dg = data[i + 1] - bgG;
          const db = data[i + 2] - bgB;
          const distSq = dr * dr + dg * dg + db * db;
          if (distSq <= strictTolSq) return true;
          const maxC = Math.max(data[i], data[i + 1], data[i + 2]);
          const minC = Math.min(data[i], data[i + 1], data[i + 2]);
          const sat = maxC - minC;
          if (sat < 16 && minC > 195 && distSq <= paperEdgeMaxDistSq) {
            return true;
          }
          return false;
        };

        // Seed all 4 border edges
        for (let x = 0; x < w; x++) {
          const topIdx = x;
          const botIdx = (h - 1) * w + x;
          if (!visited[topIdx] && matchesBg(topIdx, maxDistSq)) {
            visited[topIdx] = 1;
            queue[qTail++] = topIdx;
          }
          if (!visited[botIdx] && matchesBg(botIdx, maxDistSq)) {
            visited[botIdx] = 1;
            queue[qTail++] = botIdx;
          }
        }
        for (let y = 1; y < h - 1; y++) {
          const leftIdx = y * w;
          const rightIdx = y * w + (w - 1);
          if (!visited[leftIdx] && matchesBg(leftIdx, maxDistSq)) {
            visited[leftIdx] = 1;
            queue[qTail++] = leftIdx;
          }
          if (!visited[rightIdx] && matchesBg(rightIdx, maxDistSq)) {
            visited[rightIdx] = 1;
            queue[qTail++] = rightIdx;
          }
        }

        // Also seed enclosed pure paper pockets trapped inside stems/leaves when enabled
        if (removeInteriorWhiteHoles) {
          const holeTolSq = Math.max(12, tolerance * 0.55) ** 2 * 3;
          for (let p = 0; p < totalPixels; p++) {
            if (visited[p]) continue;
            const i = p * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            if (minC >= 242 && maxC - minC <= 7) {
              const dr = r - bgR;
              const dg = g - bgG;
              const db = b - bgB;
              if (dr * dr + dg * dg + db * db <= holeTolSq) {
                visited[p] = 1;
                queue[qTail++] = p;
              }
            }
          }
        }

        // BFS flood fill through connected background pixels
        while (qHead < qTail) {
          const p = queue[qHead++];
          isBg[p] = 1;

          const px = p % w;
          const py = (p - px) / w;

          if (px > 0) {
            const n = p - 1;
            if (!visited[n] && matchesBg(n, maxDistSq)) {
              visited[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (px < w - 1) {
            const n = p + 1;
            if (!visited[n] && matchesBg(n, maxDistSq)) {
              visited[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (py > 0) {
            const n = p - w;
            if (!visited[n] && matchesBg(n, maxDistSq)) {
              visited[n] = 1;
              queue[qTail++] = n;
            }
          }
          if (py < h - 1) {
            const n = p + w;
            if (!visited[n] && matchesBg(n, maxDistSq)) {
              visited[n] = 1;
              queue[qTail++] = n;
            }
          }
        }

        // Apply transparency and 1px edge feathering to remove halo
        for (let p = 0; p < totalPixels; p++) {
          if (isBg[p]) {
            data[p * 4 + 3] = 0;
          } else {
            const px = p % w;
            const py = (p - px) / w;
            let bgNeighbors = 0;
            if (px > 0 && isBg[p - 1]) bgNeighbors++;
            if (px < w - 1 && isBg[p + 1]) bgNeighbors++;
            if (py > 0 && isBg[p - w]) bgNeighbors++;
            if (py < h - 1 && isBg[p + w]) bgNeighbors++;
            if (bgNeighbors > 0) {
              const i = p * 4;
              const dr = data[i] - bgR;
              const dg = data[i + 1] - bgG;
              const db = data[i + 2] - bgB;
              const dist = Math.sqrt(dr * dr + dg * dg + db * db);
              if (dist < tolerance * 2.2) {
                const factor = Math.max(0.18, Math.min(1, dist / (tolerance * 2.2)));
                data[i + 3] = Math.round(data[i + 3] * factor);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const resultUrl = canvas.toDataURL('image/png');
        cutoutCache.set(cacheKey, resultUrl);
        resolve(resultUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  inFlightCache.set(cacheKey, promise);
  return promise;
}
