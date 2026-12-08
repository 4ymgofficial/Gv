export type TextureCategory = 'paper' | 'grain' | 'fabric' | 'surface' | 'overlay' | 'gradient';

export interface TexturePreset {
  id: string;
  name: string;
  category: TextureCategory;
  description: string;
  cssStyle: string; // CSS background or filter / blend mode
  svgPattern?: string;
  defaultOpacity: number; // 0 to 100
}

/**
 * Curated Signature Collection — 10 distinct, high-impact surface & finish presets.
 */
export const TEXTURE_PRESETS: TexturePreset[] = [
  // Paper & Stationery (3)
  {
    id: 'paper_fine_luxury',
    name: 'Fine Luxury Paper',
    category: 'paper',
    description: 'Subtle textured stationery stock with delicate cotton fibers.',
    cssStyle: 'radial-gradient(circle at 50% 50%, rgba(255,253,250,0.95) 0%, rgba(246,240,232,0.9) 100%)',
    defaultOpacity: 45,
  },
  {
    id: 'paper_handmade_cotton',
    name: 'Handmade Cotton Paper',
    category: 'paper',
    description: 'Deckle-edge organic cotton sheet with deep tactile cold-press tooth.',
    cssStyle: 'linear-gradient(135deg, rgba(255,250,245,0.92) 0%, rgba(240,232,222,0.88) 100%)',
    defaultOpacity: 55,
  },
  {
    id: 'paper_soft_ivory',
    name: 'Soft Ivory Stationery',
    category: 'paper',
    description: 'Smooth heavyweight warm ivory vellum for crisp editorial typography.',
    cssStyle: 'radial-gradient(ellipse at top, rgba(255,255,252,0.98) 0%, rgba(245,241,235,0.9) 100%)',
    defaultOpacity: 45,
  },

  // Grain & Film (1)
  {
    id: 'grain_fine_film',
    name: '35mm Fine Film Grain',
    category: 'grain',
    description: 'Authentic 35mm silver halide editorial grain with analog warmth.',
    cssStyle: 'radial-gradient(circle, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.18) 100%)',
    defaultOpacity: 32,
  },

  // Fabric & Velvet (2)
  {
    id: 'fabric_soft_linen',
    name: 'Tuscan Linen Weave',
    category: 'fabric',
    description: 'Woven raw flax linen cross-weave with natural atelier warmth.',
    cssStyle: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05), rgba(255,255,255,0.05) 1px, transparent 1px, transparent 2px)',
    defaultOpacity: 36,
  },
  {
    id: 'fabric_velvet',
    name: 'Royal Burgundy Velvet',
    category: 'fabric',
    description: 'Deep plush burgundy velvet nap with dramatic chiaroscuro sheen.',
    cssStyle: 'linear-gradient(135deg, rgba(60,10,20,0.6) 0%, rgba(30,5,10,0.85) 100%)',
    defaultOpacity: 58,
  },

  // Luxury Surfaces & Foil (2)
  {
    id: 'surface_marble',
    name: 'Calacatta Gold Marble',
    category: 'surface',
    description: 'Honed warm ivory marble veined with soft slate and antique bronze.',
    cssStyle: 'linear-gradient(45deg, rgba(255,253,250,0.95) 0%, rgba(235,228,220,0.9) 100%)',
    defaultOpacity: 55,
  },
  {
    id: 'surface_metallic_gold',
    name: 'Brushed Antique Gold',
    category: 'surface',
    description: 'Luminous brushed champagne-gold foil sheen for luxury accents.',
    cssStyle: 'linear-gradient(135deg, rgba(212,175,55,0.4) 0%, rgba(160,120,30,0.6) 100%)',
    defaultOpacity: 42,
  },

  // Light & Atmospheric Overlay (1)
  {
    id: 'overlay_light_leaks',
    name: 'Golden Hour Light Leaks',
    category: 'overlay',
    description: 'Warm sunset amber and rose-gold analog light flare across corners.',
    cssStyle: 'linear-gradient(135deg, rgba(255,200,120,0.3) 0%, transparent 60%)',
    defaultOpacity: 44,
  },

  // Editorial Gradient Wash (1)
  {
    id: 'grad_burgundy_terracotta',
    name: 'Burgundy to Terracotta Wash',
    category: 'gradient',
    description: 'Deep romantic wine burgundy transitioning into sun-baked Tuscan terracotta.',
    cssStyle: 'linear-gradient(135deg, #4A0E17 0%, #B84A39 100%)',
    defaultOpacity: 55,
  },
];
