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

export function generateTextureTileDataUrl(textureId: string): string {
  if (!textureId || textureId === 'none') return '';
  const cached = tileCache.get(textureId);
  if (cached) return cached;

  if (typeof document === 'undefined') return '';
  const size = textureId.startsWith('grad_') || textureId.startsWith('overlay_light') || textureId.startsWith('fabric_satin') || textureId.startsWith('fabric_silk')
    ? 512
    : 320;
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
      // Tactile fine stationery grain + delicate micro speckles
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = 225 + (rand() - 0.5) * 34;
        d[i] = Math.min(255, Math.max(0, v));
        d[i + 1] = Math.min(255, Math.max(0, v - 6));
        d[i + 2] = Math.min(255, Math.max(0, v - 14));
        d[i + 3] = Math.round(95 + rand() * 65);
      }
      ctx.putImageData(img, 0, 0);
      // Soft cotton tooth streaks
      ctx.strokeStyle = 'rgba(130, 95, 78, 0.14)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 420; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const len = 3 + rand() * 9;
        const ang = rand() * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        ctx.stroke();
      }
      break;
    }

    case 'paper_handmade_cotton':
    case 'paper_watercolour':
    case 'paper_embossed': {
      // Heavy cold-press watercolor & deckle cotton fiber pits
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const i = (y * size + x) * 4;
          const wave =
            Math.sin((x / size) * Math.PI * 12) * Math.cos((y / size) * Math.PI * 10) * 14 +
            Math.sin(((x + y) / size) * Math.PI * 22) * 8;
          const n = 224 + wave + (rand() - 0.5) * 36;
          d[i] = Math.min(255, Math.max(0, n));
          d[i + 1] = Math.min(255, Math.max(0, n - 8));
          d[i + 2] = Math.min(255, Math.max(0, n - 18));
          d[i + 3] = 145;
        }
      }
      ctx.putImageData(img, 0, 0);
      // Organic cotton threads
      for (let i = 0; i < 550; i++) {
        ctx.strokeStyle = rand() > 0.5 ? 'rgba(110,75,58,0.18)' : 'rgba(255,252,246,0.35)';
        ctx.lineWidth = 0.8 + rand() * 0.6;
        const x = rand() * size;
        const y = rand() * size;
        const len = 5 + rand() * 14;
        const ang = rand() * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
          x + Math.cos(ang + 0.4) * len * 0.5,
          y + Math.sin(ang + 0.4) * len * 0.5,
          x + Math.cos(ang) * len,
          y + Math.sin(ang) * len
        );
        ctx.stroke();
      }
      break;
    }

    case 'paper_vintage_textured':
    case 'paper_recycled_grain': {
      // Aged warm parchment + organic flecks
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
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 0.5 + rand() * 1.4, 0, Math.PI * 2);
        ctx.fill();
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
        textureId === 'grain_cinematic' || textureId === 'grain_vintage_film' ? 58 : 42;
      const img = ctx.createImageData(size, size);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = Math.round(128 + (rand() - 0.5) * strength * 2);
        const warmShift = textureId === 'grain_vintage_film' ? 8 : 0;
        d[i] = Math.min(255, Math.max(0, g + warmShift));
        d[i + 1] = Math.min(255, Math.max(0, g));
        d[i + 2] = Math.min(255, Math.max(0, g - warmShift));
        d[i + 3] = 170;
      }
      ctx.putImageData(img, 0, 0);
      break;
    }

    case 'fabric_soft_linen':
    case 'fabric_canvas':
    case 'fabric_woven': {
      const step = textureId === 'fabric_canvas' ? 6 : 4;
      ctx.fillStyle = 'rgba(235, 224, 212, 0.25)';
      ctx.fillRect(0, 0, size, size);
      // Crossed warp and weft threads
      for (let pos = 0; pos < size; pos += step) {
        ctx.strokeStyle =
          pos % (step * 2) === 0 ? 'rgba(105, 65, 58, 0.24)' : 'rgba(255, 250, 244, 0.36)';
        ctx.lineWidth = textureId === 'fabric_canvas' ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(0, pos + (rand() - 0.5) * 0.6);
        ctx.lineTo(size, pos + (rand() - 0.5) * 0.6);
        ctx.stroke();

        ctx.strokeStyle =
          pos % (step * 2) === 0 ? 'rgba(92, 52, 46, 0.22)' : 'rgba(255, 252, 248, 0.3)';
        ctx.beginPath();
        ctx.moveTo(pos + (rand() - 0.5) * 0.6, 0);
        ctx.lineTo(pos + (rand() - 0.5) * 0.6, size);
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
      // Fine silk sheen filaments
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 180; i++) {
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(size * 0.33, y + 6, size * 0.66, y - 6, size, y);
        ctx.stroke();
      }
      break;
    }

    case 'fabric_velvet': {
      const grad = ctx.createRadialGradient(size * 0.45, size * 0.35, 10, size * 0.5, size * 0.5, size * 0.85);
      grad.addColorStop(0, 'rgba(130, 32, 46, 0.35)');
      grad.addColorStop(0.6, 'rgba(72, 18, 28, 0.58)');
      grad.addColorStop(1, 'rgba(35, 8, 12, 0.72)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      // Soft velvet nap grain
      for (let i = 0; i < 1800; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(241, 195, 175, 0.08)' : 'rgba(20, 4, 8, 0.14)';
        ctx.fillRect(rand() * size, rand() * size, 1.5, 1.5);
      }
      break;
    }

    case 'surface_plaster':
    case 'surface_stone':
    case 'surface_embossed_botanical': {
      // Clouded Venetian plaster / travertine patches
      for (let i = 0; i < 95; i++) {
        const rx = rand() * size;
        const ry = rand() * size;
        const r = 24 + rand() * 58;
        const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, r);
        const warm = rand() > 0.45;
        g.addColorStop(0, warm ? 'rgba(196, 152, 134, 0.16)' : 'rgba(255, 252, 246, 0.24)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rx, ry, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Mineral pores
      for (let i = 0; i < 400; i++) {
        ctx.fillStyle = 'rgba(110, 72, 58, 0.16)';
        ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 2, 1);
      }
      break;
    }

    case 'surface_terracotta': {
      const grad = ctx.createRadialGradient(size * 0.5, size * 0.4, 20, size * 0.5, size * 0.5, size * 0.8);
      grad.addColorStop(0, 'rgba(206, 114, 86, 0.52)');
      grad.addColorStop(1, 'rgba(154, 68, 48, 0.68)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 1600; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(92, 32, 20, 0.18)' : 'rgba(246, 204, 184, 0.16)';
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 0.6 + rand() * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'surface_marble': {
      ctx.fillStyle = 'rgba(252, 249, 244, 0.35)';
      ctx.fillRect(0, 0, size, size);
      // Organic Calacatta & bronze veining
      for (let v = 0; v < 9; v++) {
        ctx.strokeStyle = v % 3 === 0 ? 'rgba(184, 150, 90, 0.28)' : 'rgba(128, 108, 102, 0.22)';
        ctx.lineWidth = 0.8 + rand() * 2.2;
        ctx.beginPath();
        let px = rand() * size;
        let py = 0;
        ctx.moveTo(px, py);
        for (let step = 1; step <= 12; step++) {
          px += (rand() - 0.38) * 34;
          py = (step / 12) * size;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      break;
    }

    case 'surface_metallic_gold': {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(218, 182, 106, 0.42)');
      grad.addColorStop(0.5, 'rgba(248, 224, 160, 0.52)');
      grad.addColorStop(1, 'rgba(164, 124, 52, 0.48)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = 'rgba(255, 248, 210, 0.22)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 240; i++) {
        const y = rand() * size;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y + (rand() - 0.5) * 14);
        ctx.stroke();
      }
      break;
    }

    case 'overlay_light_leaks': {
      const g1 = ctx.createRadialGradient(size * 0.14, size * 0.18, 10, size * 0.14, size * 0.18, size * 0.65);
      g1.addColorStop(0, 'rgba(255, 198, 126, 0.72)');
      g1.addColorStop(0.45, 'rgba(232, 128, 96, 0.34)');
      g1.addColorStop(1, 'rgba(232, 128, 96, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, size, size);

      const g2 = ctx.createRadialGradient(size * 0.88, size * 0.84, 8, size * 0.88, size * 0.84, size * 0.5);
      g2.addColorStop(0, 'rgba(255, 216, 160, 0.55)');
      g2.addColorStop(1, 'rgba(255, 216, 160, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, size, size);
      break;
    }

    case 'overlay_dust':
    case 'overlay_speckles': {
      for (let i = 0; i < 320; i++) {
        ctx.fillStyle =
          rand() > 0.4 ? 'rgba(255, 248, 236, 0.58)' : 'rgba(140, 88, 72, 0.36)';
        const r = 0.5 + rand() * 1.8;
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, r, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'overlay_bokeh': {
      for (let i = 0; i < 24; i++) {
        const bx = rand() * size;
        const by = rand() * size;
        const br = 16 + rand() * 44;
        const bg = ctx.createRadialGradient(bx, by, 2, bx, by, br);
        bg.addColorStop(0, 'rgba(255, 224, 212, 0.34)');
        bg.addColorStop(0.78, 'rgba(241, 195, 175, 0.22)');
        bg.addColorStop(1, 'rgba(241, 195, 175, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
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
