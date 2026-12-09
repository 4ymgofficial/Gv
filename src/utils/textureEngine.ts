/**
 * High-resolution seamless repeatable Canvas texture tile generator.
 * Produces real PNG data URLs for paper grain, cotton fibers, woven linen, film grain,
 * plaster, terracotta, marble, satin, light leaks, and fine dust — guaranteeing authentic
 * visible results across Live Preview, PNG exports, PDF exports, and Motion Studio.
 */

const tileCache = new Map<string, string>();

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Textures whose look relies on full-canvas lighting, directional gradients, plush radial velvet,
 * brushed champagne sheen, or flowing marble veining — must cover the full slide (no-repeat)
 * rather than repeating as small tiled squares.
 */
export function isCoverSpreadTexture(textureId?: string): boolean {
  if (!textureId || textureId === 'none') return false;
  return (
    textureId.startsWith('grad_') ||
    textureId.startsWith('overlay_light') ||
    textureId.startsWith('overlay_grad') ||
    textureId === 'overlay_haze' ||
    textureId === 'overlay_shadows' ||
    textureId === 'fabric_velvet' ||
    textureId === 'fabric_satin' ||
    textureId === 'fabric_silk' ||
    textureId === 'surface_marble' ||
    textureId === 'surface_metallic_gold' ||
    textureId === 'surface_terracotta'
  );
}

/**
 * Draw a callback toroidally across all 9 wrapped offsets so repeating tiles have ZERO seams.
 */
function drawToroidalWrapped(size: number, drawFn: (ox: number, oy: number) => void): void {
  for (let dy = -size; dy <= size; dy += size) {
    for (let dx = -size; dx <= size; dx += size) {
      drawFn(dx, dy);
    }
  }
}

export function generateTextureTileDataUrl(textureId: string): string {
  if (!textureId || textureId === 'none') return '';
  const cached = tileCache.get(textureId);
  if (cached) return cached;

  if (typeof document === 'undefined') return '';
  const coverSpread = isCoverSpreadTexture(textureId);
  const size = coverSpread ? 960 : 384;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const rand = seededRand(
    textureId.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7)
  );

  // Clear transparent canvas
  ctx.clearRect(0, 0, size, size);

  switch (textureId) {
    case 'paper_fine_luxury':
    case 'paper_soft_ivory':
    case 'paper_fine_stationery': {
      // Tactile fine stationery grain + delicate micro speckles (384x384 seamless)
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = 228 + (rand() - 0.5) * 30;
        d[i] = Math.min(255, Math.max(0, v));
        d[i + 1] = Math.min(255, Math.max(0, v - 6));
        d[i + 2] = Math.min(255, Math.max(0, v - 14));
        d[i + 3] = Math.round(92 + rand() * 58);
      }
      ctx.putImageData(img, 0, 0);

      // Toroidally wrapped cotton tooth streaks — zero border clipping
      ctx.strokeStyle = 'rgba(130, 95, 78, 0.14)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 420; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const len = 3 + rand() * 10;
        const ang = rand() * Math.PI * 2;
        const ex = x + Math.cos(ang) * len;
        const ey = y + Math.sin(ang) * len;
        drawToroidalWrapped(size, (ox, oy) => {
          ctx.beginPath();
          ctx.moveTo(x + ox, y + oy);
          ctx.lineTo(ex + ox, ey + oy);
          ctx.stroke();
        });
      }
      break;
    }

    case 'paper_handmade_cotton':
    case 'paper_watercolour':
    case 'paper_embossed': {
      // Authentic cold-press deckle cotton paper — organic periodic clouds + wrapped cotton fibers
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let y = 0; y < size; y++) {
        const py = (y / size) * Math.PI * 2;
        for (let x = 0; x < size; x++) {
          const px = (x / size) * Math.PI * 2;
          const i = (y * size + x) * 4;
          const organicTooth =
            Math.sin(px * 2 + 0.4) * Math.cos(py * 2 - 0.3) * 7 +
            Math.sin(px * 3 - py * 2 + 1.1) * 5 +
            Math.cos(px * 5 + py * 3) * 3.5;
          const n = 225 + organicTooth + (rand() - 0.5) * 34;
          d[i] = Math.min(255, Math.max(0, n));
          d[i + 1] = Math.min(255, Math.max(0, n - 8));
          d[i + 2] = Math.min(255, Math.max(0, n - 17));
          d[i + 3] = 148;
        }
      }
      ctx.putImageData(img, 0, 0);

      // Soft periodic cotton pulp clouds (toroidally wrapped)
      for (let i = 0; i < 42; i++) {
        const rx = rand() * size;
        const ry = rand() * size;
        const r = 18 + rand() * 34;
        const warm = rand() > 0.45;
        drawToroidalWrapped(size, (ox, oy) => {
          const cx = rx + ox;
          const cy = ry + oy;
          if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) return;
          const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
          g.addColorStop(0, warm ? 'rgba(176, 134, 110, 0.10)' : 'rgba(255, 252, 246, 0.16)');
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Natural curved organic cotton threads (toroidally wrapped)
      for (let i = 0; i < 480; i++) {
        ctx.strokeStyle = rand() > 0.48 ? 'rgba(110, 75, 58, 0.18)' : 'rgba(255, 252, 246, 0.34)';
        ctx.lineWidth = 0.8 + rand() * 0.6;
        const x = rand() * size;
        const y = rand() * size;
        const len = 5 + rand() * 14;
        const ang = rand() * Math.PI * 2;
        const ctrlX = x + Math.cos(ang + 0.45) * len * 0.52;
        const ctrlY = y + Math.sin(ang + 0.45) * len * 0.52;
        const endX = x + Math.cos(ang) * len;
        const endY = y + Math.sin(ang) * len;
        drawToroidalWrapped(size, (ox, oy) => {
          if (
            Math.max(x + ox, endX + ox) < -4 ||
            Math.min(x + ox, endX + ox) > size + 4 ||
            Math.max(y + oy, endY + oy) < -4 ||
            Math.min(y + oy, endY + oy) > size + 4
          ) {
            return;
          }
          ctx.beginPath();
          ctx.moveTo(x + ox, y + oy);
          ctx.quadraticCurveTo(ctrlX + ox, ctrlY + oy, endX + ox, endY + oy);
          ctx.stroke();
        });
      }
      break;
    }

    case 'paper_vintage_textured':
    case 'paper_recycled_grain': {
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const base = 212 + (rand() - 0.5) * 36;
        d[i] = Math.min(255, base + 8);
        d[i + 1] = Math.min(255, base - 6);
        d[i + 2] = Math.min(255, base - 24);
        d[i + 3] = 140;
      }
      ctx.putImageData(img, 0, 0);
      for (let i = 0; i < 650; i++) {
        ctx.fillStyle = rand() > 0.35 ? 'rgba(92, 56, 40, 0.25)' : 'rgba(165, 118, 72, 0.22)';
        const px = rand() * size;
        const py = rand() * size;
        const pr = 0.5 + rand() * 1.4;
        drawToroidalWrapped(size, (ox, oy) => {
          if (px + ox < -4 || px + ox > size + 4 || py + oy < -4 || py + oy > size + 4) return;
          ctx.beginPath();
          ctx.arc(px + ox, py + oy, pr, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      break;
    }

    case 'grain_fine_film':
    case 'grain_cinematic':
    case 'grain_soft_analogue':
    case 'grain_vintage_film':
    case 'grain_monochromatic':
    case 'grain_subtle_photo': {
      const strength =
        textureId === 'grain_cinematic' || textureId === 'grain_vintage_film' ? 58 : 44;
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = Math.round(128 + (rand() - 0.5) * strength * 2);
        const warmShift = textureId === 'grain_vintage_film' ? 8 : 0;
        d[i] = Math.min(255, Math.max(0, g + warmShift));
        d[i + 1] = Math.min(255, Math.max(0, g));
        d[i + 2] = Math.min(255, Math.max(0, g - warmShift));
        d[i + 3] = 175;
      }
      ctx.putImageData(img, 0, 0);
      break;
    }

    case 'fabric_soft_linen':
    case 'fabric_canvas':
    case 'fabric_woven': {
      const step = textureId === 'fabric_canvas' ? 6 : 4;
      ctx.fillStyle = 'rgba(235, 224, 212, 0.24)';
      ctx.fillRect(0, 0, size, size);
      // Clean integer-aligned warp and weft threads (384 is divisible by both 4 and 6)
      for (let pos = 0; pos < size; pos += step) {
        ctx.strokeStyle =
          pos % (step * 2) === 0 ? 'rgba(105, 65, 58, 0.24)' : 'rgba(255, 250, 244, 0.36)';
        ctx.lineWidth = textureId === 'fabric_canvas' ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(size, pos);
        ctx.stroke();

        ctx.strokeStyle =
          pos % (step * 2) === 0 ? 'rgba(92, 52, 46, 0.22)' : 'rgba(255, 252, 248, 0.3)';
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, size);
        ctx.stroke();
      }
      break;
    }

    case 'fabric_silk':
    case 'fabric_satin': {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(255, 252, 248, 0.55)');
      grad.addColorStop(0.28, 'rgba(218, 182, 168, 0.22)');
      grad.addColorStop(0.55, 'rgba(255, 250, 245, 0.6)');
      grad.addColorStop(0.82, 'rgba(190, 140, 130, 0.25)');
      grad.addColorStop(1, 'rgba(255, 252, 248, 0.5)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 240; i++) {
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(size * 0.33, y + 14, size * 0.66, y - 14, size, y);
        ctx.stroke();
      }
      break;
    }

    case 'fabric_velvet': {
      // Full-slide 960x960 chiaroscuro burgundy velvet sheen — ZERO grid seam lines
      const grad = ctx.createRadialGradient(
        size * 0.48,
        size * 0.42,
        size * 0.04,
        size * 0.5,
        size * 0.5,
        size * 0.78
      );
      grad.addColorStop(0, 'rgba(148, 38, 56, 0.28)');
      grad.addColorStop(0.55, 'rgba(84, 18, 30, 0.52)');
      grad.addColorStop(1, 'rgba(38, 7, 13, 0.72)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Soft oblique plush velvet drape shimmer
      const drape = ctx.createLinearGradient(0, 0, size, size * 0.85);
      drape.addColorStop(0, 'rgba(241, 195, 175, 0.12)');
      drape.addColorStop(0.45, 'rgba(54, 12, 20, 0.04)');
      drape.addColorStop(1, 'rgba(22, 4, 8, 0.22)');
      ctx.fillStyle = drape;
      ctx.fillRect(0, 0, size, size);

      // Fine velvet nap filaments across 960x960 canvas
      for (let i = 0; i < 6500; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(241, 195, 175, 0.08)' : 'rgba(20, 4, 8, 0.13)';
        ctx.fillRect(rand() * size, rand() * size, 1.8, 1.8);
      }
      break;
    }

    case 'surface_plaster':
    case 'surface_stone':
    case 'surface_embossed_botanical': {
      for (let i = 0; i < 95; i++) {
        const rx = rand() * size;
        const ry = rand() * size;
        const r = 24 + rand() * 58;
        const warm = rand() > 0.45;
        drawToroidalWrapped(size, (ox, oy) => {
          const cx = rx + ox;
          const cy = ry + oy;
          if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) return;
          const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
          g.addColorStop(0, warm ? 'rgba(196, 152, 134, 0.16)' : 'rgba(255, 252, 246, 0.24)');
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      for (let i = 0; i < 400; i++) {
        ctx.fillStyle = 'rgba(110, 72, 58, 0.16)';
        ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 2, 1);
      }
      break;
    }

    case 'surface_terracotta': {
      const grad = ctx.createRadialGradient(size * 0.5, size * 0.42, 30, size * 0.5, size * 0.5, size * 0.78);
      grad.addColorStop(0, 'rgba(206, 114, 86, 0.46)');
      grad.addColorStop(1, 'rgba(154, 68, 48, 0.64)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 3200; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(92, 32, 20, 0.16)' : 'rgba(246, 204, 184, 0.16)';
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 0.8 + rand() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'surface_marble': {
      // Full-slide 960x960 unbroken Calacatta gold & warm slate marble veining
      ctx.fillStyle = 'rgba(252, 249, 244, 0.36)';
      ctx.fillRect(0, 0, size, size);

      // Subtle cloudy mineral washes
      for (let i = 0; i < 24; i++) {
        const cx = rand() * size;
        const cy = rand() * size;
        const cr = 90 + rand() * 180;
        const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, cr);
        g.addColorStop(0, 'rgba(218, 202, 192, 0.18)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flowing full-height diagonal marble veins
      for (let v = 0; v < 14; v++) {
        ctx.strokeStyle =
          v % 3 === 0 ? 'rgba(184, 150, 90, 0.34)' : 'rgba(128, 108, 102, 0.24)';
        ctx.lineWidth = 1.2 + rand() * 3.0;
        ctx.beginPath();
        let px = rand() * size;
        let py = -10;
        ctx.moveTo(px, py);
        for (let step = 1; step <= 20; step++) {
          px += (rand() - 0.38) * 58;
          py = (step / 20) * (size + 20) - 10;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      break;
    }

    case 'surface_metallic_gold': {
      // Full-slide 960x960 brushed antique champagne gold sheen — zero sawtooth seams
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(218, 182, 106, 0.44)');
      grad.addColorStop(0.32, 'rgba(248, 224, 160, 0.56)');
      grad.addColorStop(0.65, 'rgba(196, 154, 76, 0.44)');
      grad.addColorStop(1, 'rgba(164, 124, 52, 0.50)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = 'rgba(255, 248, 210, 0.24)';
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 420; i++) {
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y + (rand() - 0.5) * 28);
        ctx.stroke();
      }
      break;
    }

    case 'overlay_light_leaks': {
      const g1 = ctx.createRadialGradient(size * 0.16, size * 0.18, 20, size * 0.16, size * 0.18, size * 0.68);
      g1.addColorStop(0, 'rgba(255, 198, 126, 0.78)');
      g1.addColorStop(0.45, 'rgba(232, 128, 96, 0.38)');
      g1.addColorStop(1, 'rgba(232, 128, 96, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, size, size);

      const g2 = ctx.createRadialGradient(size * 0.86, size * 0.84, 16, size * 0.86, size * 0.84, size * 0.54);
      g2.addColorStop(0, 'rgba(255, 216, 160, 0.62)');
      g2.addColorStop(1, 'rgba(255, 216, 160, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, size, size);
      break;
    }

    case 'overlay_dust':
    case 'overlay_speckles': {
      for (let i = 0; i < 360; i++) {
        ctx.fillStyle =
          rand() > 0.4 ? 'rgba(255, 248, 236, 0.58)' : 'rgba(140, 88, 72, 0.36)';
        const px = rand() * size;
        const py = rand() * size;
        const r = 0.5 + rand() * 1.8;
        drawToroidalWrapped(size, (ox, oy) => {
          if (px + ox < -4 || px + ox > size + 4 || py + oy < -4 || py + oy > size + 4) return;
          ctx.beginPath();
          ctx.arc(px + ox, py + oy, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      break;
    }

    case 'overlay_bokeh': {
      for (let i = 0; i < 24; i++) {
        const bx = rand() * size;
        const by = rand() * size;
        const br = 16 + rand() * 44;
        drawToroidalWrapped(size, (ox, oy) => {
          const cx = bx + ox;
          const cy = by + oy;
          if (cx + br < 0 || cx - br > size || cy + br < 0 || cy - br > size) return;
          const bg = ctx.createRadialGradient(cx, cy, 2, cx, cy, br);
          bg.addColorStop(0, 'rgba(255, 224, 212, 0.34)');
          bg.addColorStop(0.78, 'rgba(241, 195, 175, 0.22)');
          bg.addColorStop(1, 'rgba(241, 195, 175, 0)');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(cx, cy, br, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      break;
    }

    case 'overlay_haze':
    case 'overlay_shadows': {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(54, 19, 24, 0.38)');
      grad.addColorStop(0.5, 'rgba(250, 240, 232, 0.16)');
      grad.addColorStop(1, 'rgba(72, 21, 30, 0.42)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      break;
    }

    case 'grad_burgundy_terracotta': {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(74, 14, 23, 0.72)');
      grad.addColorStop(0.5, 'rgba(138, 42, 48, 0.45)');
      grad.addColorStop(1, 'rgba(196, 109, 83, 0.64)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      break;
    }

    default: {
      // Fallback tactile grain
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = 200 + (rand() - 0.5) * 44;
        d[i] = g;
        d[i + 1] = g - 6;
        d[i + 2] = g - 12;
        d[i + 3] = 110;
      }
      ctx.putImageData(img, 0, 0);
      break;
    }
  }

  const dataUrl = canvas.toDataURL('image/png');
  tileCache.set(textureId, dataUrl);
  return dataUrl;
}

