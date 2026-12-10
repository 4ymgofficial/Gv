import React from 'react';
import { BrandColors, FloralPhotoId } from '../types';
import { TUSCAN_TERRACOTTA_COLORS } from '../brand/brandSystem';

export type VectorFloralStyle =
  | 'velvet_editorial'
  | 'copperplate_etching'
  | 'archival_papercut'
  | 'architectural_ink'
  | 'tuscan_gouache'
  | 'chiaroscuro_bloom';

export interface VectorFloralComposition {
  id: string;
  title: string;
  subject: string;
  style: VectorFloralStyle;
  styleLabel: string;
  description: string;
  tags: string[];
  recommendedScale: number;
  aspectViewBox: string;
}

export const VECTOR_FLORAL_COMPOSITIONS: VectorFloralComposition[] = [
  {
    id: 'vec_crimson_atelier_rose',
    title: 'Velvet Crimson Garden Rose',
    subject: 'Crimson Rose',
    style: 'velvet_editorial',
    styleLabel: 'Velvet Editorial Vector',
    description: 'Deep sculpted crimson rose with layered folded petals, thorny woody stem, and dark cypress foliage.',
    tags: ['Crimson Rose', 'Editorial', 'Cover Hero'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_grand_hundred_bouquet',
    title: 'Grand Hundred-Bloom Study',
    subject: 'Luxury Rose Bouquet',
    style: 'tuscan_gouache',
    styleLabel: 'Atelier Gouache Vector',
    description: 'Dome-shaped bouquet of crimson, terracotta, and blush garden roses wrapped in linen & burgundy silk.',
    tags: ['Bouquet', '100 Roses', 'Ribbon'],
    recommendedScale: 68,
    aspectViewBox: '0 0 440 520',
  },
  {
    id: 'vec_oriental_lily_folio',
    title: 'Oriental White Lily Folio',
    subject: 'White Lilies',
    style: 'copperplate_etching',
    styleLabel: 'Botanical Copperplate',
    description: 'Twin ivory star lilies with sculpted central midribs, antique gold anthers, and warm blush shadow.',
    tags: ['Lilies', 'Brand Emblem', 'Ivory'],
    recommendedScale: 60,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_french_tulip_arch',
    title: 'Arching French Tulip Spray',
    subject: 'Terracotta Tulips',
    style: 'tuscan_gouache',
    styleLabel: 'Atelier Gouache Vector',
    description: 'Asymmetrical sculptural French tulips curving gracefully over elongated sage leaves.',
    tags: ['Tulips', 'Terracotta', 'Asymmetric'],
    recommendedScale: 64,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_chiaroscuro_rosebud',
    title: 'Nocturne Rosebud Chiaroscuro',
    subject: 'Dark Rosebud',
    style: 'chiaroscuro_bloom',
    styleLabel: 'Chiaroscuro Vector',
    description: 'Unfolding burgundy-scarlet rosebud emerging with antique gold rim contours and shadow depth.',
    tags: ['Rosebud', 'Dark Moody', 'Cinematic'],
    recommendedScale: 58,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_blush_peony_crest',
    title: 'Double Blush Peony & Olive',
    subject: 'Blush Peony',
    style: 'velvet_editorial',
    styleLabel: 'Velvet Editorial Vector',
    description: 'Ruffled dusty-rose and blush peony nestled beside fine olive sprigs and secondary bud.',
    tags: ['Peonies', 'Blush', 'Tuscan'],
    recommendedScale: 64,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_monolith_ink_rose',
    title: 'Architectural Ink Rose',
    subject: 'Monochrome Ink Rose',
    style: 'architectural_ink',
    styleLabel: 'Architectural Line Vector',
    description: 'Continuous single-pass couture botanical linework with gold botanical stippling.',
    tags: ['Line Art', 'Minimal', 'Editorial'],
    recommendedScale: 60,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_papercut_camellia_duo',
    title: 'Sculpted Paper-Relief Blooms',
    subject: 'Layered Camellias',
    style: 'archival_papercut',
    styleLabel: 'Archival Paper-Cut',
    description: 'Dimensional stepped relief camellias and terracotta blossoms with tactile cast edge depth.',
    tags: ['Paper-Cut', 'Sculptural', 'Modern'],
    recommendedScale: 66,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_silk_ribbon_gypsophila',
    title: "Silk Ribbon & Baby's Breath",
    subject: "Ribbon & Baby's Breath",
    style: 'copperplate_etching',
    styleLabel: 'Botanical Copperplate',
    description: 'Delicate starry gypsophila cloud gathered in a hand-drawn flowing satin Atelier bow.',
    tags: ["Baby's Breath", 'Ribbon', 'Add-On'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_crimson_petal_drift',
    title: 'Fallen Velvet Petals Study',
    subject: 'Crimson Petals',
    style: 'chiaroscuro_bloom',
    styleLabel: 'Chiaroscuro Vector',
    description: 'Curated still-life sweep of curled scarlet and blush rose petals with crisp cast folds.',
    tags: ['Petals', 'Editorial', 'Romance'],
    recommendedScale: 60,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_ranunculus_trio',
    title: 'Clooney Ranunculus Stems',
    subject: 'Ranunculus Trio',
    style: 'tuscan_gouache',
    styleLabel: 'Atelier Gouache Vector',
    description: 'Three tight spiral-petaled terracotta and rose ranunculus blooms rising on slender stems.',
    tags: ['Ranunculus', 'Multi-Stem', 'Boutique'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_atelier_hands_wrap',
    title: 'Atelier Bouquet & Parchment',
    subject: 'Wrapped Bouquet',
    style: 'archival_papercut',
    styleLabel: 'Archival Paper-Cut',
    description: 'Architectural pleated kraft-ivory paper cone cradling deep red garden roses and silk ties.',
    tags: ['Wrapped', 'Luxury Gift', 'Craft'],
    recommendedScale: 66,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_midnight_cobalt_rose',
    title: 'Midnight Blue & Ivory Study',
    subject: 'Cobalt & Ivory Roses',
    style: 'velvet_editorial',
    styleLabel: 'Velvet Editorial Vector',
    description: 'Bespoke deep indigo-slate rose paired with warm ivory garden bloom and antique bronze bow.',
    tags: ['Blue Roses', 'Ivory', 'Bespoke'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_butter_ivory_roses',
    title: 'Ivory & Champagne Garden Duo',
    subject: 'Ivory & Champagne Roses',
    style: 'tuscan_gouache',
    styleLabel: 'Atelier Gouache Vector',
    description: 'Cream vellum roses and muted champagne-yellow garden blooms framed by Tuscan olive boughs.',
    tags: ['Ivory', 'Yellow', 'Sunlit'],
    recommendedScale: 64,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_red_obsession_cluster',
    title: 'Crimson Obsession Mosaic',
    subject: 'Full Rose Cluster',
    style: 'chiaroscuro_bloom',
    styleLabel: 'Chiaroscuro Vector',
    description: 'Rich dense cluster of five velvet Ecuadorian garden roses with deep oxblood crevices.',
    tags: ['Red Obsession', 'Cluster', 'Bold'],
    recommendedScale: 68,
    aspectViewBox: '0 0 440 520',
  },
  {
    id: 'vec_light_pink_english_spray',
    title: 'English Blush Spray & Bud',
    subject: 'Pink Garden Roses',
    style: 'velvet_editorial',
    styleLabel: 'Velvet Editorial Vector',
    description: 'Heirloom pale pink English roses cascading diagonally with crisp botanical vein lines.',
    tags: ['Pink Roses', 'Light Pink', 'Soft'],
    recommendedScale: 64,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_herbarium_bough_left',
    title: 'Diagonal Wild Rose Bough',
    subject: 'Wild Rose Bough',
    style: 'copperplate_etching',
    styleLabel: 'Botanical Copperplate',
    description: '19th-century herbarium specimen sweeping from left edge with stippled rosehips.',
    tags: ['Herbarium', 'Branch', 'Asymmetric'],
    recommendedScale: 66,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_calla_terracotta_tall',
    title: 'Sculptural Calla Trio',
    subject: 'Terracotta Calla Lilies',
    style: 'architectural_ink',
    styleLabel: 'Architectural Line Vector',
    description: 'Minimalist swooping calla lily spathes shaded in warm terracotta and antique gold.',
    tags: ['Calla Lily', 'Modern', 'Vertical'],
    recommendedScale: 58,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_anemone_burgundy_eye',
    title: 'Ivory Anemone & Dark Eye',
    subject: 'French Anemones',
    style: 'velvet_editorial',
    styleLabel: 'Velvet Editorial Vector',
    description: 'Crisp cream French anemones anchored by velvety obsidian-burgundy stamens.',
    tags: ['Anemone', 'High Contrast', 'Minimal'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_magnolia_atelier_branch',
    title: 'Tuscan Magnolia Branch',
    subject: 'Magnolia Blooms',
    style: 'tuscan_gouache',
    styleLabel: 'Atelier Gouache Vector',
    description: 'Architectural wooden magnolia branch bearing cupped rose-ivory blossoms and velvety buds.',
    tags: ['Magnolia', 'Branch', 'Editorial'],
    recommendedScale: 66,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_cosmos_gold_ink',
    title: 'Gold-Leaf Botanical Study',
    subject: 'Fine Line Cosmos',
    style: 'architectural_ink',
    styleLabel: 'Architectural Line Vector',
    description: 'Delicate nodding cosmos and poppy pods rendered in fine antique gold & espresso hairlines.',
    tags: ['Gold Line', 'Minimal', 'Editorial'],
    recommendedScale: 60,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_urn_atelier_arrangement',
    title: 'Pedestal Urn Grand Spray',
    subject: 'Floral Urn',
    style: 'copperplate_etching',
    styleLabel: 'Botanical Copperplate',
    description: 'Fluted Tuscan stone urn overflowing with cascading crimson roses, lilies, and ivy trails.',
    tags: ['Urn', 'Grandeur', 'Classic'],
    recommendedScale: 68,
    aspectViewBox: '0 0 440 520',
  },
  {
    id: 'vec_poppy_scarlet_silk',
    title: 'Crinkled Scarlet Poppy Duo',
    subject: 'Scarlet Poppies',
    style: 'archival_papercut',
    styleLabel: 'Archival Paper-Cut',
    description: 'Paper-thin layered scarlet poppy petals with dark ink seed pods and curved stems.',
    tags: ['Poppies', 'Scarlet', 'Contemporary'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_hellebore_dusk_cluster',
    title: 'Dusk Burgundy Hellebores',
    subject: 'Lenten Rose Cluster',
    style: 'chiaroscuro_bloom',
    styleLabel: 'Chiaroscuro Vector',
    description: 'Moody plum-burgundy nodding hellebore blossoms flecked with pale cream anthers.',
    tags: ['Hellebore', 'Burgundy', 'Evening'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_rose_line_double_crest',
    title: 'Twin Line-Engraved Roses',
    subject: 'Double Line Roses',
    style: 'architectural_ink',
    styleLabel: 'Architectural Line Vector',
    description: 'Twin intertwined architectural roses drawn with fine variable-width fountain pen strokes.',
    tags: ['Line Art', 'Wedding', 'Minimal'],
    recommendedScale: 62,
    aspectViewBox: '0 0 420 520',
  },
  {
    id: 'vec_garland_rose_arch',
    title: 'Tuscan Rose & Olive Swag',
    subject: 'Botanical Garland',
    style: 'copperplate_etching',
    styleLabel: 'Botanical Copperplate',
    description: 'Sweeping botanical garland crest with open crimson roses, buds, and trailing olive leaves.',
    tags: ['Garland', 'Crest', 'Invitation'],
    recommendedScale: 68,
    aspectViewBox: '0 0 440 520',
  },
];

// Maps each curated FloralPhotoId slot (all 40 templates & 8 collections) cleanly to bespoke Vector Scenes
export const PHOTO_SLOT_TO_VECTOR_ID: Record<FloralPhotoId, string> = {
  couture_crimson_stone: 'vec_crimson_atelier_rose',
  sculptural_burgundy_vase: 'vec_urn_atelier_arrangement',
  still_life_glass_ribbon: 'vec_silk_ribbon_gypsophila',
  romantic_blush_urn: 'vec_blush_peony_crest',
  all_rose_4bouquet_special: 'vec_grand_hundred_bouquet',
  roses_crimson_velvet: 'vec_crimson_atelier_rose',
  grand_hundred_bouquet: 'vec_grand_hundred_bouquet',
  macro_rosebud_awakening: 'vec_chiaroscuro_rosebud',
  red_obsession_roses: 'vec_red_obsession_cluster',
  florist_hands_wrapping: 'vec_atelier_hands_wrap',
  roses_blush_pink: 'vec_blush_peony_crest',
  light_pink_white_roses: 'vec_light_pink_english_spray',
  roses_ivory_yellow: 'vec_butter_ivory_roses',
  ribbon_babys_breath: 'vec_silk_ribbon_gypsophila',
  tulips_lilies: 'vec_french_tulip_arch',
  roses_blue_white: 'vec_midnight_cobalt_rose',
  scattered_crimson_petals: 'vec_crimson_petal_drift',
  bouquet_blush_peony: 'vec_blush_peony_crest',
  bouquet_crimson_atelier: 'vec_grand_hundred_bouquet',
  bouquet_crimson_rose: 'vec_crimson_atelier_rose',
  bouquet_white_lily: 'vec_oriental_lily_folio',
};

export function getVectorFloralMeta(id?: string): VectorFloralComposition | undefined {
  if (!id) return undefined;
  return VECTOR_FLORAL_COMPOSITIONS.find((v) => v.id === id);
}

interface FloralPalette {
  abyss: string;
  burgundy: string;
  crimson: string;
  terracotta: string;
  blush: string;
  cream: string;
  gold: string;
  leafDark: string;
  leafMid: string;
  leafLight: string;
  ink: string;
}

function getFloralPalette(colors?: BrandColors): FloralPalette {
  const c = colors || TUSCAN_TERRACOTTA_COLORS;
  return {
    abyss: '#2A0B11',
    burgundy: c.deepAccent || '#5D1F28',
    crimson: '#8E1B28',
    terracotta: c.terracotta || '#C46D53',
    blush: c.mutedAccent || '#E2B4B2',
    cream: c.primarySurface || '#FAF6F0',
    gold: c.metallicAccent || '#B8965A',
    leafDark: '#263827',
    leafMid: '#435B41',
    leafLight: '#768C6E',
    ink: c.inkPrimary || '#361318',
  };
}

/**
 * Reusable ultra-detailed botanical leaf sprig helper for editorial SVG paths
 */
function leafMarkup(
  x: number,
  y: number,
  rot: number,
  scale: number,
  p: FloralPalette,
  inkOnly = false
): string {
  const fill = inkOnly ? 'none' : p.leafMid;
  const halfFill = inkOnly ? 'none' : p.leafDark;
  return `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
      <path d="M0 0 C-18 -20 -26 -54 0 -86 C26 -54 18 -20 0 0 Z" fill="${fill}" stroke="${p.ink}" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M0 0 C-18 -20 -26 -54 0 -86 L0 0 Z" fill="${halfFill}" fill-opacity="${inkOnly ? 0 : 0.45}"/>
      <path d="M0 2 L0 -82" stroke="${inkOnly ? p.ink : p.gold}" stroke-width="1.15" stroke-opacity="0.78" stroke-linecap="round"/>
      <path d="M0 -24 L-12 -36 M0 -42 L-14 -56 M0 -58 L-9 -70 M0 -28 L12 -40 M0 -46 L14 -59 M0 -62 L9 -72" stroke="${inkOnly ? p.ink : p.cream}" stroke-width="0.85" stroke-opacity="0.48" stroke-linecap="round"/>
    </g>
  `;
}

/**
 * Reusable architectural sculpted rose blossom (mature editorial layered Bezier petals + spiral center)
 */
function sculptedRoseMarkup(
  cx: number,
  cy: number,
  scale: number,
  rot: number,
  p: FloralPalette,
  mode: 'crimson' | 'blush' | 'ivory' | 'cobalt' | 'burgundy' | 'ink',
  uid: string
): string {
  const inkOnly = mode === 'ink';
  let outerFill = `url(#${uid}_outer)`;
  let midFill = `url(#${uid}_mid)`;
  let coreFill = p.abyss;
  let rimColor = p.blush;

  if (mode === 'blush') {
    outerFill = p.blush;
    midFill = p.terracotta;
    coreFill = p.burgundy;
    rimColor = p.cream;
  } else if (mode === 'ivory') {
    outerFill = p.cream;
    midFill = '#EFE3D1';
    coreFill = p.gold;
    rimColor = '#FFFFFF';
  } else if (mode === 'cobalt') {
    outerFill = '#223A5E';
    midFill = '#355686';
    coreFill = '#132038';
    rimColor = '#D2DFEC';
  } else if (mode === 'burgundy') {
    outerFill = p.burgundy;
    midFill = p.abyss;
    coreFill = '#190509';
    rimColor = p.terracotta;
  } else if (inkOnly) {
    outerFill = 'none';
    midFill = 'none';
    coreFill = 'none';
    rimColor = p.ink;
  }

  return `
    <g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${scale})">
      <!-- Back outer guard petals with ruffled organic cups -->
      <path d="M-86 -12 C-102 -64 -56 -108 0 -98 C56 -108 104 -60 88 -8 C108 40 62 94 2 88 C-62 94 -108 42 -86 -12 Z"
        fill="${outerFill}" stroke="${p.ink}" stroke-width="1.4"/>
      <path d="M-74 -44 C-40 -96 42 -96 74 -44" fill="none" stroke="${rimColor}" stroke-width="1.3" stroke-opacity="0.72" stroke-linecap="round"/>
      <!-- Mid overlapping cupped petals -->
      <path d="M-72 8 C-78 -36 -38 -74 0 -66 C44 -76 78 -34 70 10 C76 52 38 78 -2 72 C-44 76 -76 48 -72 8 Z"
        fill="${midFill}" fill-opacity="${inkOnly ? 0 : 0.92}" stroke="${p.ink}" stroke-width="1.35"/>
      <path d="M-58 -24 C-32 -60 32 -60 58 -24 C66 8 42 52 0 54 C-44 52 -66 10 -58 -24 Z"
        fill="${outerFill}" fill-opacity="${inkOnly ? 0 : 0.78}" stroke="${rimColor}" stroke-width="1.15" stroke-opacity="0.7"/>
      <!-- Inner folded chalice petals -->
      <path d="M-42 -4 C-44 -34 -18 -52 4 -44 C28 -50 48 -26 42 4 C44 32 18 46 -4 42 C-28 46 -46 24 -42 -4 Z"
        fill="${midFill}" stroke="${p.ink}" stroke-width="1.25"/>
      <path d="M-28 -8 C-24 -30 4 -38 22 -24 C36 -10 26 24 0 26 C-24 26 -32 8 -28 -8 Z"
        fill="${coreFill}" fill-opacity="${inkOnly ? 0 : 0.85}" stroke="${rimColor}" stroke-width="1.1" stroke-opacity="0.8"/>
      <!-- Tight botanical spiral heart -->
      <path d="M-12 -4 C-10 -20 12 -22 18 -8 C22 8 6 20 -8 14 C-20 8 -18 -14 -2 -14 C10 -14 14 2 2 6 C-6 8 -10 0 -4 -4"
        fill="none" stroke="${rimColor}" stroke-width="1.65" stroke-linecap="round"/>
      ${
        !inkOnly
          ? `<path d="M-42 36 C-16 54 22 52 46 32" fill="none" stroke="${p.gold}" stroke-width="0.9" stroke-opacity="0.45" stroke-linecap="round"/>`
          : ''
      }
    </g>
  `;
}

/**
 * Generates deterministic, crisp, editorial vector SVG markup for all 26 compositions.
 * When `framedBackdrop` is true, renders a subtle atmospheric studio wash behind the artwork
 * suitable for Photography/Scene slots; when false, background is 100% transparent.
 */
export function renderVectorFloralSvgString(
  artworkId: string,
  brandColors?: BrandColors,
  framedBackdrop = false
): string {
  const meta = getVectorFloralMeta(artworkId) || VECTOR_FLORAL_COMPOSITIONS[0];
  const p = getFloralPalette(brandColors);
  const uid = artworkId.replace(/[^a-zA-Z0-9_]/g, '_');
  const vb = meta.aspectViewBox || '0 0 420 520';
  const [vx, vy, vw, vh] = vb.split(' ').map(Number);

  const defs = `
    <defs>
      <radialGradient id="${uid}_outer" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="${p.terracotta}" />
        <stop offset="48%" stop-color="${p.crimson}" />
        <stop offset="100%" stop-color="${p.burgundy}" />
      </radialGradient>
      <radialGradient id="${uid}_mid" cx="42%" cy="38%" r="64%">
        <stop offset="0%" stop-color="${p.crimson}" />
        <stop offset="55%" stop-color="${p.burgundy}" />
        <stop offset="100%" stop-color="${p.abyss}" />
      </radialGradient>
      <linearGradient id="${uid}_stem" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.leafMid}" />
        <stop offset="100%" stop-color="${p.leafDark}" />
      </linearGradient>
      <linearGradient id="${uid}_lily" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="58%" stop-color="${p.cream}" />
        <stop offset="100%" stop-color="${p.blush}" />
      </linearGradient>
      <linearGradient id="${uid}_bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.cream}" />
        <stop offset="100%" stop-color="#EDE2D4" />
      </linearGradient>
      <radialGradient id="${uid}_darkbg" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="${p.burgundy}" />
        <stop offset="100%" stop-color="${p.abyss}" />
      </radialGradient>
    </defs>
  `;

  let body = '';
  const useDarkBackdrop =
    framedBackdrop &&
    (meta.id === 'vec_chiaroscuro_rosebud' ||
      meta.id === 'vec_red_obsession_cluster' ||
      meta.id === 'vec_midnight_cobalt_rose' ||
      meta.id === 'vec_hellebore_dusk_cluster');

  const backdropRect = framedBackdrop
    ? `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="url(#${uid}_${
        useDarkBackdrop ? 'darkbg' : 'bg'
      })" />
       <circle cx="${vw * 0.52}" cy="${vh * 0.44}" r="${vw * 0.42}" fill="${
         useDarkBackdrop ? p.crimson : p.blush
       }" fill-opacity="${useDarkBackdrop ? '0.16' : '0.18'}" />`
    : '';

  switch (meta.id) {
    case 'vec_crimson_atelier_rose':
      body = `
        <path d="M210 210 C206 310 184 395 142 486" fill="none" stroke="url(#${uid}_stem)" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M210 210 C206 310 184 395 142 486" fill="none" stroke="${p.ink}" stroke-width="1.3" stroke-linecap="round"/>
        <!-- Thorns -->
        <path d="M196 318 L184 312 L193 328 Z M184 374 L196 368 L182 384 Z M166 425 L154 419 L162 435 Z" fill="${p.burgundy}"/>
        <!-- Arching side stem + bud -->
        <path d="M196 324 C236 272 276 216 308 136" fill="none" stroke="${p.leafMid}" stroke-width="4.2" stroke-linecap="round"/>
        <g transform="translate(314 114) rotate(22)">
          <path d="M0 32 C-16 14 -14 -24 0 -38 C14 -24 16 14 0 32 Z" fill="${p.crimson}" stroke="${p.ink}" stroke-width="1.3"/>
          <path d="M-8 32 C-6 18 -2 8 0 0 C2 8 6 18 8 32" fill="${p.leafDark}" stroke="${p.ink}" stroke-width="1.1"/>
        </g>
        ${leafMarkup(192, 336, -62, 1.08, p)}
        ${leafMarkup(202, 356, 52, 0.96, p)}
        ${leafMarkup(176, 405, -55, 0.88, p)}
        ${leafMarkup(248, 258, 42, 0.82, p)}
        ${sculptedRoseMarkup(206, 178, 1.42, -8, p, 'crimson', uid)}
      `;
      break;

    case 'vec_grand_hundred_bouquet':
      body = `
        <!-- Linen wrap paper cone -->
        <path d="M98 278 L220 486 L346 278 C312 246 132 246 98 278 Z" fill="#EFE4D6" stroke="${p.ink}" stroke-width="1.4"/>
        <path d="M126 274 L220 486 L254 274" fill="#E3D3BF" stroke="${p.ink}" stroke-width="1"/>
        <!-- Silk bow & trailing tails -->
        <path d="M188 372 C142 356 128 394 176 392 Z M252 372 C298 356 312 394 264 392 Z" fill="${p.burgundy}" stroke="${p.ink}" stroke-width="1.2"/>
        <path d="M214 382 L182 478 M226 382 L262 476" stroke="${p.burgundy}" stroke-width="9" stroke-linecap="round"/>
        <circle cx="220" cy="380" r="10" fill="${p.abyss}"/>
        <!-- Foliage crown -->
        ${leafMarkup(106, 256, -68, 0.95, p)}
        ${leafMarkup(334, 252, 66, 0.95, p)}
        ${leafMarkup(152, 154, -36, 0.85, p)}
        ${leafMarkup(292, 152, 34, 0.85, p)}
        <!-- Layered rose dome -->
        ${sculptedRoseMarkup(144, 232, 0.88, -16, p, 'crimson', uid)}
        ${sculptedRoseMarkup(298, 234, 0.88, 14, p, 'blush', uid)}
        ${sculptedRoseMarkup(166, 152, 0.9, -10, p, 'blush', uid)}
        ${sculptedRoseMarkup(276, 150, 0.9, 12, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 122, 0.95, 4, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(220, 212, 1.08, -4, p, 'crimson', uid)}
        ${sculptedRoseMarkup(182, 272, 0.82, -8, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(262, 272, 0.82, 10, p, 'ivory', uid)}
      `;
      break;

    case 'vec_oriental_lily_folio':
      body = `
        <path d="M216 492 C210 380 218 260 202 104" fill="none" stroke="${p.leafMid}" stroke-width="5.5" stroke-linecap="round"/>
        ${leafMarkup(210, 396, -54, 1.05, p)}
        ${leafMarkup(212, 356, 56, 1.0, p)}
        ${leafMarkup(208, 290, -48, 0.92, p)}
        <!-- Main sculptural 6-petal Oriental Lily -->
        <g transform="translate(210 176) scale(1.12)">
          ${[0, 60, 120, 180, 240, 300]
            .map(
              (deg) => `
              <g transform="rotate(${deg})">
                <path d="M0 0 C-26 -38 -22 -106 0 -132 C22 -106 26 -38 0 0 Z" fill="url(#${uid}_lily)" stroke="${p.ink}" stroke-width="1.25"/>
                <path d="M0 -8 L0 -106" stroke="${p.gold}" stroke-width="1.25" stroke-opacity="0.72"/>
                <circle cx="-6" cy="-42" r="1.4" fill="${p.terracotta}"/><circle cx="5" cy="-54" r="1.4" fill="${p.terracotta}"/>
                <circle cx="-4" cy="-64" r="1.2" fill="${p.burgundy}"/>
              </g>
            `
            )
            .join('')}
          <!-- Stamens & gold anthers -->
          ${[-26, -12, 0, 14, 28]
            .map(
              (ang) => `
              <g transform="rotate(${ang})">
                <path d="M0 0 Q4 -28 0 -48" stroke="${p.leafMid}" stroke-width="1.3" fill="none"/>
                <ellipse cx="0" cy="-51" rx="4.5" ry="2.2" transform="rotate(-15 0 -51)" fill="${p.gold}" stroke="${p.ink}" stroke-width="0.7"/>
              </g>
            `
            )
            .join('')}
        </g>
        <!-- Secondary lily bud top right -->
        <g transform="translate(284 96) rotate(28)">
          <path d="M0 34 C-14 14 -12 -32 0 -52 C12 -32 14 14 0 34 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="1.2"/>
        </g>
      `;
      break;

    case 'vec_french_tulip_arch':
      body = `
        <path d="M162 490 C166 360 156 260 128 164" fill="none" stroke="${p.leafMid}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M214 490 C222 340 248 220 288 128" fill="none" stroke="${p.leafMid}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M192 490 C206 376 206 286 218 192" fill="none" stroke="${p.leafDark}" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Swooping long tulip leaves -->
        <path d="M164 470 C106 392 84 294 110 218 C132 292 146 378 164 470 Z" fill="${p.leafMid}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M216 476 C284 402 326 312 318 226 C276 296 244 388 216 476 Z" fill="${p.leafDark}" stroke="${p.ink}" stroke-width="1.25"/>
        <!-- Tall Tulip 1 (Terracotta/Crimson) -->
        <g transform="translate(128 156) rotate(-14)">
          <path d="M0 10 C-34 2 -40 -48 -24 -94 C-8 -66 0 -24 0 10 Z" fill="${p.crimson}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M0 10 C34 2 40 -48 24 -94 C8 -66 0 -24 0 10 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M-18 8 C-24 -36 -14 -82 0 -106 C14 -82 24 -36 18 8 Z" fill="${p.blush}" fill-opacity="0.88" stroke="${p.ink}" stroke-width="1.25"/>
        </g>
        <!-- Tall Tulip 2 (Deep Burgundy) -->
        <g transform="translate(292 124) rotate(18)">
          <path d="M0 10 C-36 0 -42 -52 -24 -98 C-8 -68 0 -24 0 10 Z" fill="${p.burgundy}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M0 10 C36 0 42 -52 24 -98 C8 -68 0 -24 0 10 Z" fill="${p.crimson}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M-16 8 C-22 -36 -12 -86 0 -108 C12 -86 22 -36 16 8 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.25"/>
        </g>
        <!-- Center Cupped Tulip -->
        <g transform="translate(218 190) rotate(2) scale(0.92)">
          <path d="M0 10 C-34 0 -38 -48 -22 -90 C-6 -62 0 -22 0 10 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M0 10 C34 0 38 -48 22 -90 C6 -62 0 -22 0 10 Z" fill="${p.blush}" stroke="${p.ink}" stroke-width="1.25"/>
          <path d="M-16 8 C-20 -34 -10 -78 0 -98 C10 -78 20 -34 16 8 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="1.25"/>
        </g>
      `;
      break;

    case 'vec_chiaroscuro_rosebud':
      body = `
        <path d="M210 246 C206 336 212 414 218 488" fill="none" stroke="${p.leafDark}" stroke-width="6.5" stroke-linecap="round"/>
        ${leafMarkup(206, 360, -52, 1.0, p)}
        ${leafMarkup(214, 398, 54, 0.96, p)}
        <!-- Calyx sepals cradling dark rosebud -->
        <path d="M210 258 C176 244 156 202 162 174 C180 202 194 228 210 258 Z" fill="${p.leafMid}" stroke="${p.ink}" stroke-width="1.2"/>
        <path d="M210 258 C244 244 264 202 258 174 C240 202 226 228 210 258 Z" fill="${p.leafDark}" stroke="${p.ink}" stroke-width="1.2"/>
        ${sculptedRoseMarkup(210, 174, 1.24, -4, p, 'burgundy', uid)}
        <path d="M168 118 C196 86 242 94 256 132" fill="none" stroke="${p.gold}" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.8"/>
      `;
      break;

    case 'vec_blush_peony_crest':
      body = `
        <path d="M204 236 C198 338 180 418 156 488" fill="none" stroke="${p.leafMid}" stroke-width="5.5" stroke-linecap="round"/>
        ${leafMarkup(188, 356, -58, 1.06, p)}
        ${leafMarkup(196, 386, 56, 0.98, p)}
        ${leafMarkup(292, 238, 46, 0.85, p)}
        ${sculptedRoseMarkup(206, 186, 1.38, -6, p, 'blush', uid)}
        ${sculptedRoseMarkup(294, 248, 0.66, 22, p, 'ivory', uid)}
      `;
      break;

    case 'vec_monolith_ink_rose':
      body = `
        <path d="M210 232 C204 328 192 414 176 492" fill="none" stroke="${p.ink}" stroke-width="2" stroke-linecap="round"/>
        <path d="M202 316 C236 276 272 226 296 154" fill="none" stroke="${p.ink}" stroke-width="1.4" stroke-linecap="round"/>
        ${leafMarkup(198, 344, -58, 1.05, p, true)}
        ${leafMarkup(204, 378, 52, 0.95, p, true)}
        ${sculptedRoseMarkup(206, 182, 1.4, -6, p, 'ink', uid)}
        ${sculptedRoseMarkup(300, 134, 0.44, 18, p, 'ink', uid)}
        <!-- Gold botanical stippling constellation -->
        <circle cx="118" cy="112" r="2.2" fill="${p.gold}"/><circle cx="312" cy="242" r="2.2" fill="${p.gold}"/><circle cx="136" cy="306" r="1.8" fill="${p.gold}"/>
      `;
      break;

    case 'vec_papercut_camellia_duo':
      body = `
        <path d="M210 230 L210 486" stroke="${p.leafDark}" stroke-width="6" stroke-linecap="round"/>
        ${leafMarkup(202, 342, -55, 1.04, p)}
        ${leafMarkup(216, 384, 58, 0.96, p)}
        <!-- Stepped layered relief camellia 1 -->
        <g transform="translate(210 184)">
          <circle cx="0" cy="0" r="108" fill="${p.abyss}" />
          <path d="M0 -94 C34 -94 46 -56 82 -50 C96 -14 68 18 82 52 C52 80 18 68 0 94 C-18 68 -52 80 -82 52 C-68 18 -96 -14 -82 -50 C-46 -56 -34 -94 0 -94 Z" fill="${p.burgundy}"/>
          <path d="M0 -70 C24 -70 36 -42 62 -36 C72 -10 52 14 62 38 C38 60 14 52 0 70 C-14 52 -38 60 -62 38 C-52 14 -72 -10 -62 -36 C-36 -42 -24 -70 0 -70 Z" fill="${p.crimson}"/>
          <circle cx="0" cy="0" r="42" fill="${p.terracotta}" />
          <circle cx="0" cy="0" r="22" fill="${p.blush}" />
          <circle cx="0" cy="0" r="9" fill="${p.gold}" />
        </g>
        <!-- Secondary lower camellia -->
        <g transform="translate(132 292) scale(0.55)">
          <circle cx="0" cy="0" r="88" fill="${p.burgundy}" />
          <circle cx="0" cy="0" r="60" fill="${p.terracotta}" />
          <circle cx="0" cy="0" r="34" fill="${p.cream}" />
          <circle cx="0" cy="0" r="12" fill="${p.gold}" />
        </g>
      `;
      break;

    case 'vec_silk_ribbon_gypsophila':
      body = `
        <!-- Branching gypsophila stems -->
        <path d="M210 468 C210 340 206 236 210 120" fill="none" stroke="${p.leafMid}" stroke-width="3.2"/>
        <path d="M210 278 L128 168 M210 256 L296 154 M208 214 L154 114 M210 202 L266 106 M210 166 L186 78 M210 162 L242 82" fill="none" stroke="${p.leafMid}" stroke-width="2" stroke-linecap="round"/>
        ${[
          [128, 168], [104, 148], [142, 134], [296, 154], [322, 136], [278, 122],
          [154, 114], [126, 92], [176, 86], [266, 106], [292, 82], [238, 76],
          [186, 78], [210, 62], [242, 82], [210, 120],
        ]
          .map(
            ([bx, by]) => `
            <g transform="translate(${bx} ${by})">
              <circle cx="0" cy="0" r="13" fill="${p.cream}" stroke="${p.ink}" stroke-width="1"/>
              <circle cx="-5" cy="-4" r="5" fill="#FFFFFF"/><circle cx="5" cy="4" r="5" fill="#FFFFFF"/>
              <circle cx="0" cy="0" r="3.2" fill="${p.gold}"/>
            </g>
          `
          )
          .join('')}
        <!-- Satin atelier bow -->
        <path d="M210 336 C142 292 108 358 176 364 Z" fill="${p.blush}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M210 336 C278 292 312 358 244 364 Z" fill="${p.blush}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M204 344 C182 406 164 446 142 486" fill="none" stroke="${p.blush}" stroke-width="13" stroke-linecap="round"/>
        <path d="M216 344 C238 406 256 446 278 486" fill="none" stroke="${p.terracotta}" stroke-width="13" stroke-linecap="round"/>
        <circle cx="210" cy="342" r="11" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.2"/>
      `;
      break;

    case 'vec_crimson_petal_drift':
      body = `
        <path d="M92 132 C136 86 196 108 186 164 C178 212 114 218 86 176 Z" fill="url(#${uid}_outer)" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M256 96 C306 76 348 122 322 172 C296 216 232 186 256 96 Z" fill="${p.burgundy}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M168 238 C220 212 268 250 248 302 C226 350 152 320 168 238 Z" fill="${p.crimson}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M268 318 C322 298 364 342 332 396 C298 442 238 398 268 318 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M88 346 C142 324 176 372 146 422 C116 462 62 418 88 346 Z" fill="${p.blush}" stroke="${p.ink}" stroke-width="1.25"/>
        <path d="M186 392 C232 372 266 410 242 456 C216 492 168 456 186 392 Z" fill="url(#${uid}_mid)" stroke="${p.ink}" stroke-width="1.2"/>
      `;
      break;

    case 'vec_ranunculus_trio':
      body = `
        <path d="M206 492 C202 362 176 266 144 176 M210 492 C214 352 240 242 278 134 M208 492 C208 396 212 316 212 246" fill="none" stroke="${p.leafMid}" stroke-width="4.5" stroke-linecap="round"/>
        ${leafMarkup(196, 368, -56, 0.96, p)}
        ${leafMarkup(218, 392, 54, 0.92, p)}
        ${sculptedRoseMarkup(282, 128, 0.72, 16, p, 'blush', uid)}
        ${sculptedRoseMarkup(142, 174, 0.84, -12, p, 'crimson', uid)}
        ${sculptedRoseMarkup(212, 246, 0.78, 4, p, 'ivory', uid)}
      `;
      break;

    case 'vec_atelier_hands_wrap':
      body = `
        <path d="M108 238 L210 486 L316 238 C280 202 142 202 108 238 Z" fill="#F4EDE2" stroke="${p.ink}" stroke-width="1.4"/>
        <path d="M138 232 L210 486 L252 232" fill="#E8D8C3" stroke="${p.ink}" stroke-width="1"/>
        ${leafMarkup(122, 224, -64, 0.9, p)}
        ${leafMarkup(296, 224, 62, 0.9, p)}
        ${sculptedRoseMarkup(164, 174, 0.82, -16, p, 'crimson', uid)}
        ${sculptedRoseMarkup(258, 174, 0.82, 14, p, 'blush', uid)}
        ${sculptedRoseMarkup(210, 142, 0.94, 0, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(210, 212, 0.84, -6, p, 'crimson', uid)}
        <!-- Ribbon tie -->
        <rect x="174" y="346" width="72" height="14" rx="3" fill="${p.burgundy}"/>
        <path d="M210 358 L178 442 M210 358 L244 442" stroke="${p.burgundy}" stroke-width="7" stroke-linecap="round"/>
      `;
      break;

    case 'vec_midnight_cobalt_rose':
      body = `
        <path d="M208 236 C204 338 190 416 172 488" fill="none" stroke="${p.leafDark}" stroke-width="5.5" stroke-linecap="round"/>
        ${leafMarkup(196, 356, -56, 1.0, p)}
        ${leafMarkup(206, 384, 52, 0.95, p)}
        ${sculptedRoseMarkup(178, 176, 1.18, -10, p, 'cobalt', uid)}
        ${sculptedRoseMarkup(276, 232, 0.82, 16, p, 'ivory', uid)}
      `;
      break;

    case 'vec_butter_ivory_roses':
      body = `
        <path d="M210 242 C206 340 198 418 192 488" fill="none" stroke="${p.leafMid}" stroke-width="5.2" stroke-linecap="round"/>
        ${leafMarkup(200, 350, -56, 1.05, p)}
        ${leafMarkup(206, 382, 54, 1.0, p)}
        ${sculptedRoseMarkup(168, 176, 1.12, -12, p, 'ivory', uid)}
        ${sculptedRoseMarkup(266, 216, 0.92, 14, p, 'ivory', uid)}
        <path d="M180 398 C156 382 146 410 174 410 M240 398 C264 382 274 410 246 410" fill="${p.gold}" stroke="${p.ink}" stroke-width="1.1"/>
      `;
      break;

    case 'vec_red_obsession_cluster':
      body = `
        ${leafMarkup(96, 168, -68, 0.95, p)}
        ${leafMarkup(334, 168, 68, 0.95, p)}
        ${leafMarkup(114, 342, -118, 0.95, p)}
        ${leafMarkup(314, 342, 118, 0.95, p)}
        ${sculptedRoseMarkup(146, 168, 0.96, -14, p, 'crimson', uid)}
        ${sculptedRoseMarkup(292, 168, 0.96, 14, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(152, 314, 0.94, 8, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(288, 314, 0.94, -8, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 240, 1.16, 2, p, 'crimson', uid)}
      `;
      break;

    case 'vec_light_pink_english_spray':
      body = `
        <path d="M132 456 C188 342 238 228 296 110" fill="none" stroke="${p.leafMid}" stroke-width="4.8" stroke-linecap="round"/>
        ${leafMarkup(176, 368, -58, 0.96, p)}
        ${leafMarkup(216, 306, 54, 0.92, p)}
        ${sculptedRoseMarkup(276, 134, 0.88, 12, p, 'blush', uid)}
        ${sculptedRoseMarkup(196, 224, 1.06, -8, p, 'ivory', uid)}
        ${sculptedRoseMarkup(144, 318, 0.78, -18, p, 'blush', uid)}
      `;
      break;

    case 'vec_herbarium_bough_left':
      body = `
        <path d="M24 382 C122 332 232 234 366 98" fill="none" stroke="${p.ink}" stroke-width="3.2" stroke-linecap="round"/>
        ${leafMarkup(114, 326, -42, 0.92, p)}
        ${leafMarkup(208, 250, 44, 0.92, p)}
        ${leafMarkup(294, 174, -46, 0.86, p)}
        ${sculptedRoseMarkup(156, 256, 0.88, -14, p, 'crimson', uid)}
        ${sculptedRoseMarkup(266, 162, 0.72, 16, p, 'blush', uid)}
      `;
      break;

    case 'vec_calla_terracotta_tall':
      body = `
        <path d="M168 490 L168 206 M218 490 L222 146 M266 490 L268 242" stroke="${p.leafMid}" stroke-width="5" stroke-linecap="round"/>
        ${[
          [168, 186, -12, 0.95, p.terracotta],
          [222, 126, 8, 1.05, p.cream],
          [268, 222, 18, 0.86, p.blush],
        ]
          .map(
            ([x, y, r, s, col]) => `
            <g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
              <path d="M0 36 C-34 12 -38 -48 0 -86 C26 -54 34 8 0 36 Z" fill="${col}" stroke="${p.ink}" stroke-width="1.3"/>
              <path d="M0 24 L0 -52" stroke="${p.gold}" stroke-width="4" stroke-linecap="round"/>
            </g>
          `
          )
          .join('')}
      `;
      break;

    case 'vec_anemone_burgundy_eye':
      body = `
        <path d="M210 242 C208 340 202 418 194 490" fill="none" stroke="${p.leafMid}" stroke-width="4.8" stroke-linecap="round"/>
        ${leafMarkup(204, 368, -56, 0.96, p)}
        <g transform="translate(210 184) scale(1.12)">
          ${[0, 45, 90, 135, 180, 225, 270, 315]
            .map(
              (deg) => `
              <ellipse cx="0" cy="-62" rx="32" ry="52" transform="rotate(${deg})" fill="${p.cream}" stroke="${p.ink}" stroke-width="1.2"/>
            `
            )
            .join('')}
          <circle cx="0" cy="0" r="24" fill="${p.abyss}" />
          <circle cx="0" cy="0" r="14" fill="${p.burgundy}" stroke="${p.gold}" stroke-width="1.4" stroke-dasharray="2 3"/>
        </g>
      `;
      break;

    case 'vec_magnolia_atelier_branch':
      body = `
        <path d="M46 426 C140 340 242 224 364 114" fill="none" stroke="${p.ink}" stroke-width="6.5" stroke-linecap="round"/>
        ${leafMarkup(152, 336, 48, 0.96, p)}
        ${leafMarkup(264, 218, -52, 0.9, p)}
        <g transform="translate(174 218) rotate(-14)">
          <path d="M0 24 C-38 8 -46 -46 0 -76 C46 -46 38 8 0 24 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="1.3"/>
          <path d="M-20 18 C-16 -24 -8 -62 0 -84 C8 -62 16 -24 20 18 Z" fill="${p.blush}" fill-opacity="0.72" stroke="${p.ink}" stroke-width="1.2"/>
          <path d="M0 10 L0 -26" stroke="${p.gold}" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g transform="translate(294 128) rotate(22) scale(0.76)">
          <path d="M0 24 C-34 8 -40 -42 0 -72 C40 -42 34 8 0 24 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="1.3"/>
        </g>
      `;
      break;

    case 'vec_cosmos_gold_ink':
      body = `
        <path d="M168 492 C164 360 158 258 142 156 M252 492 C258 340 264 240 278 142" fill="none" stroke="${p.ink}" stroke-width="1.6" stroke-linecap="round"/>
        ${[
          [142, 148, 1.0],
          [278, 134, 0.85],
        ]
          .map(
            ([x, y, s]) => `
            <g transform="translate(${x} ${y}) scale(${s})">
              ${[0, 45, 90, 135, 180, 225, 270, 315]
                .map(
                  (deg) => `
                  <path d="M0 0 C-18 -26 -24 -64 0 -74 C24 -64 18 -26 0 0 Z" transform="rotate(${deg})" fill="none" stroke="${p.gold}" stroke-width="1.5"/>
                `
                )
                .join('')}
              <circle cx="0" cy="0" r="14" fill="none" stroke="${p.ink}" stroke-width="1.5"/>
              <circle cx="0" cy="0" r="5" fill="${p.gold}"/>
            </g>
          `
          )
          .join('')}
      `;
      break;

    case 'vec_urn_atelier_arrangement':
      body = `
        <!-- Fluted stone urn -->
        <path d="M142 308 L298 308 L272 414 L168 414 Z" fill="#EFE4D6" stroke="${p.ink}" stroke-width="1.4"/>
        <rect x="198" y="414" width="44" height="34" fill="#E3D3BF" stroke="${p.ink}" stroke-width="1.3"/>
        <rect x="166" y="448" width="108" height="22" rx="2" fill="#EFE4D6" stroke="${p.ink}" stroke-width="1.4"/>
        ${leafMarkup(118, 256, -72, 0.92, p)}
        ${leafMarkup(322, 256, 72, 0.92, p)}
        ${sculptedRoseMarkup(164, 232, 0.84, -14, p, 'blush', uid)}
        ${sculptedRoseMarkup(278, 232, 0.84, 14, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 178, 0.96, 2, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 258, 0.86, -4, p, 'ivory', uid)}
      `;
      break;

    case 'vec_poppy_scarlet_silk':
      body = `
        <path d="M174 492 C170 364 168 272 160 184 M256 492 C264 382 276 286 286 202" fill="none" stroke="${p.leafMid}" stroke-width="4.2" stroke-linecap="round"/>
        <g transform="translate(160 174)">
          <path d="M0 16 C-56 10 -78 -42 -42 -80 C-12 -52 0 -16 0 16 Z" fill="${p.crimson}" stroke="${p.ink}" stroke-width="1.2"/>
          <path d="M0 16 C56 10 78 -42 42 -80 C12 -52 0 -16 0 16 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.2"/>
          <circle cx="0" cy="-16" r="14" fill="${p.abyss}"/>
        </g>
        <g transform="translate(286 196) scale(0.84)">
          <path d="M0 16 C-56 10 -78 -42 -42 -80 C-12 -52 0 -16 0 16 Z" fill="${p.terracotta}" stroke="${p.ink}" stroke-width="1.2"/>
          <path d="M0 16 C56 10 78 -42 42 -80 C12 -52 0 -16 0 16 Z" fill="${p.blush}" stroke="${p.ink}" stroke-width="1.2"/>
          <circle cx="0" cy="-16" r="12" fill="${p.abyss}"/>
        </g>
      `;
      break;

    case 'vec_hellebore_dusk_cluster':
      body = `
        <path d="M210 486 C206 364 196 266 176 184 M210 486 C218 352 240 256 276 174" fill="none" stroke="${p.leafDark}" stroke-width="4.5" stroke-linecap="round"/>
        ${leafMarkup(196, 368, -56, 1.0, p)}
        ${leafMarkup(224, 386, 56, 0.96, p)}
        ${sculptedRoseMarkup(176, 178, 0.92, -16, p, 'burgundy', uid)}
        ${sculptedRoseMarkup(276, 176, 0.82, 18, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 266, 0.78, 4, p, 'burgundy', uid)}
      `;
      break;

    case 'vec_rose_line_double_crest':
      body = `
        <path d="M188 492 C190 364 176 268 158 184 M222 492 C232 372 252 282 276 210" fill="none" stroke="${p.ink}" stroke-width="1.8" stroke-linecap="round"/>
        ${leafMarkup(178, 362, -52, 0.96, p, true)}
        ${leafMarkup(236, 386, 54, 0.92, p, true)}
        ${sculptedRoseMarkup(158, 172, 1.0, -10, p, 'ink', uid)}
        ${sculptedRoseMarkup(278, 210, 0.82, 14, p, 'ink', uid)}
      `;
      break;

    case 'vec_garland_rose_arch':
    default:
      body = `
        <path d="M44 268 C134 194 306 194 396 268" fill="none" stroke="${p.leafDark}" stroke-width="5.5" stroke-linecap="round"/>
        ${leafMarkup(96, 238, -74, 0.94, p)}
        ${leafMarkup(344, 238, 74, 0.94, p)}
        ${leafMarkup(154, 204, -36, 0.88, p)}
        ${leafMarkup(286, 204, 36, 0.88, p)}
        ${sculptedRoseMarkup(150, 216, 0.86, -12, p, 'blush', uid)}
        ${sculptedRoseMarkup(290, 216, 0.86, 12, p, 'crimson', uid)}
        ${sculptedRoseMarkup(220, 198, 1.04, 0, p, 'crimson', uid)}
      `;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${vw}" height="${vh}">${defs}${backdropRect}${body}</svg>`;
}

const vectorDataUrlCache = new Map<string, string>();

export function vectorFloralToDataUrl(
  artworkId: string,
  brandColors?: BrandColors,
  framedBackdrop = false
): string {
  const paletteKey = brandColors
    ? `${brandColors.deepAccent}_${brandColors.terracotta}_${brandColors.mutedAccent}_${brandColors.primarySurface}`
    : 'default';
  const cacheKey = `${artworkId}::${paletteKey}::${framedBackdrop ? 1 : 0}`;
  const cached = vectorDataUrlCache.get(cacheKey);
  if (cached) return cached;

  const svg = renderVectorFloralSvgString(artworkId, brandColors, framedBackdrop);
  const url = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  vectorDataUrlCache.set(cacheKey, url);
  return url;
}

export const VectorFloralGraphic: React.FC<{
  artworkId: string;
  colors?: BrandColors;
  framedBackdrop?: boolean;
  className?: string;
  alt?: string;
}> = ({ artworkId, colors, framedBackdrop = false, className = 'w-full h-full object-contain', alt }) => {
  const src = React.useMemo(
    () => vectorFloralToDataUrl(artworkId, colors, framedBackdrop),
    [artworkId, colors, framedBackdrop]
  );
  const meta = getVectorFloralMeta(artworkId);
  return (
    <img
      src={src}
      alt={alt || meta?.title || 'Editorial Botanical Illustration'}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
};
