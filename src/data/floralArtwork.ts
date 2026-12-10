import { ArtworkStyleId, BrandColors, FloralArtworkAsset } from '../types';
import { processIsolatedArtworkToTransparentPng } from '../utils/artworkCutout';
import {
  VECTOR_FLORAL_COMPOSITIONS,
  VectorFloralStyle,
  vectorFloralToDataUrl,
} from './vectorFloralArt';

import artBlushPeonyImg from '../assets/images/art_blush_peony_bouquet_1796697316653.jpg';
import artCrimsonBouquetImg from '../assets/images/art_crimson_bouquet_gouache_1796697316915.jpg';
import artCrimsonRoseImg from '../assets/images/art_crimson_rose_watercolor_1796697316133.jpg';
import artWhiteLilyImg from '../assets/images/art_white_lily_editorial_1796697317134.jpg';
import artTulipEngravingImg from '../assets/images/art_tulip_branch_engraving_1796697318267.jpg';
import artSculpturalCollageImg from '../assets/images/art_sculptural_floral_collage_1796697318581.jpg';

function mapVectorStyleToArtworkStyle(style: VectorFloralStyle): ArtworkStyleId {
  switch (style) {
    case 'velvet_editorial':
      return 'editorial_luxury';
    case 'copperplate_etching':
      return 'engraving';
    case 'archival_papercut':
      return 'papercut';
    case 'architectural_ink':
      return 'sculptural';
    case 'tuscan_gouache':
      return 'gouache';
    case 'chiaroscuro_bloom':
      return 'mixed_media';
    default:
      return 'editorial_luxury';
  }
}

/**
 * 6 Large Painted, Engraved & Sculptural Botanical Plates (transparent cutout enabled).
 */
export const PAINTED_BOTANICAL_PLATES: FloralArtworkAsset[] = [
  {
    id: 'art_blush_peony_bouquet',
    title: 'Blush Peony & Garden Rose Gouache',
    floralSubject: 'Peony & Blush Rose Dome',
    style: 'gouache',
    styleLabel: 'Atelier Gouache Plate',
    description:
      'Lush hand-painted blush peony and pastel garden rose arrangement isolated cleanly for editorial covers.',
    tags: ['Painted', 'Peony', 'Blush', 'Cover Hero'],
    sourceType: 'painted_png',
    rawSrc: artBlushPeonyImg,
    edgeCutoutTolerance: 34,
    recommendedCoverScale: 68,
  },
  {
    id: 'art_crimson_bouquet_gouache',
    title: 'Crimson Atelier Gouache Bouquet',
    floralSubject: 'Crimson & Burgundy Bouquet',
    style: 'gouache',
    styleLabel: 'Atelier Gouache Plate',
    description:
      'Bold painterly crimson roses and deep vineyard foliage built to layer cleanly across ivory or velvet backgrounds.',
    tags: ['Painted', 'Crimson', 'Gouache', 'Valentines'],
    sourceType: 'painted_png',
    rawSrc: artCrimsonBouquetImg,
    edgeCutoutTolerance: 36,
    recommendedCoverScale: 68,
  },
  {
    id: 'art_crimson_rose_watercolor',
    title: 'Heirloom Crimson Rose Watercolor',
    floralSubject: 'Single Crimson Garden Rose',
    style: 'watercolor',
    styleLabel: 'Watercolor Plate',
    description:
      'Expressive botanical watercolor portrait of a layered scarlet rose stem with luminous petal depth.',
    tags: ['Watercolor', 'Crimson Rose', 'Single Stem'],
    sourceType: 'painted_png',
    rawSrc: artCrimsonRoseImg,
    edgeCutoutTolerance: 34,
    recommendedCoverScale: 62,
  },
  {
    id: 'art_white_lily_editorial',
    title: 'Oriental White Lily Botanical Plate',
    floralSubject: 'White Oriental Lilies',
    style: 'editorial_luxury',
    styleLabel: 'Editorial Plate',
    description:
      'Sculpted ivory-white lilies and buds honoring Grace & Vine’s signature lily emblem.',
    tags: ['White Lily', 'Heritage', 'Painted'],
    sourceType: 'painted_png',
    rawSrc: artWhiteLilyImg,
    edgeCutoutTolerance: 32,
    recommendedCoverScale: 64,
  },
  {
    id: 'art_tulip_branch_engraving',
    title: 'French Tulip Copperplate Engraving',
    floralSubject: 'Engraved Tulip Branch',
    style: 'engraving',
    styleLabel: 'Botanical Engraving',
    description:
      'Fine copperplate-inspired botanical line engraving of graceful curving tulips and serrated leaves.',
    tags: ['Engraving', 'Tulips', 'Botanical Line'],
    sourceType: 'painted_png',
    rawSrc: artTulipEngravingImg,
    edgeCutoutTolerance: 34,
    recommendedCoverScale: 62,
  },
  {
    id: 'art_sculptural_floral_collage',
    title: 'Sculptural Mixed-Media Flora Collage',
    floralSubject: 'Modern Floral Collage',
    style: 'mixed_media',
    styleLabel: 'Mixed-Media Plate',
    description:
      'Dimensional cut-paper and painted floral relief arrangement for fashion-house campaign spreads.',
    tags: ['Mixed Media', 'Collage', 'Sculptural'],
    sourceType: 'painted_png',
    rawSrc: artSculpturalCollageImg,
    edgeCutoutTolerance: 36,
    recommendedCoverScale: 68,
  },
];

const VECTOR_ARTWORK_ASSETS: FloralArtworkAsset[] = VECTOR_FLORAL_COMPOSITIONS.map(
  (vec) => ({
    id: vec.id,
    title: vec.title,
    floralSubject: vec.subject,
    style: mapVectorStyleToArtworkStyle(vec.style),
    styleLabel: vec.styleLabel,
    description: vec.description,
    tags: vec.tags,
    sourceType: 'studio_png',
    rawSrc: vectorFloralToDataUrl(vec.id, undefined, false),
    recommendedCoverScale: vec.recommendedScale,
  })
);

/**
 * Large Floral Illustrations: Combines 6 Painted/Engraved Large Botanical Plates + Vector Botanical Plates.
 * Pure illustration category — completely separated from Real Photography & Small Decorative Elements.
 */
export const LARGE_FLORAL_ARTWORK: FloralArtworkAsset[] = [
  ...PAINTED_BOTANICAL_PLATES,
  ...VECTOR_ARTWORK_ASSETS,
];

const LEGACY_ARTWORK_ID_MAP: Record<string, string> = {
  bouquet_blush_peony: 'art_blush_peony_bouquet',
  bouquet_crimson_atelier: 'art_crimson_bouquet_gouache',
  bouquet_crimson_rose: 'art_crimson_rose_watercolor',
  bouquet_white_lily: 'art_white_lily_editorial',
  paint_double_crimson_peony: 'art_crimson_bouquet_gouache',
  paint_blush_ranunculus_stem: 'vec_ranunculus_trio',
  paint_white_anemone_cluster: 'vec_anemone_burgundy_eye',
  paint_red_tulip_curve: 'art_tulip_branch_engraving',
  paint_gold_embossed_rose: 'vec_monolith_ink_rose',
  paint_terracotta_poppy_duo: 'vec_poppy_scarlet_silk',
  paint_ivory_camellia_branch: 'vec_magnolia_atelier_branch',
  paint_editorial_line_rose: 'vec_rose_line_double_crest',
  paint_crimson_dahlia_mandala: 'vec_red_obsession_cluster',
  paint_rose_bud_trio: 'vec_chiaroscuro_rosebud',
  paint_blush_hydrangea_cloud: 'vec_silk_ribbon_gypsophila',
  paint_burgundy_hellebore_spray: 'vec_hellebore_dusk_cluster',
  paint_calla_lily_sculptural: 'vec_calla_terracotta_tall',
  paint_tuscan_rose_garland: 'vec_garland_rose_arch',
  paint_mixed_media_rose_atelier: 'art_sculptural_floral_collage',
  paint_crimson_hollyhock_spire: 'vec_light_pink_english_spray',
  paint_papercut_blush_bouquet: 'vec_papercut_camellia_duo',
  paint_sculptural_terracotta_proteas: 'vec_atelier_hands_wrap',
  paint_vintage_lily_folio: 'art_white_lily_editorial',
  paint_grand_tuscan_urn_arrangement: 'vec_urn_atelier_arrangement',
};

export const ARTWORK_STYLES: { id: string; label: string }[] = [
  { id: 'all', label: `All Large Illustrations (${LARGE_FLORAL_ARTWORK.length})` },
  { id: 'painted_plates', label: 'Painted & Engraved Plates (6)' },
  { id: 'gouache', label: 'Atelier Gouache' },
  { id: 'watercolor', label: 'Watercolor' },
  { id: 'editorial_luxury', label: 'Velvet Editorial' },
  { id: 'engraving', label: 'Botanical Engraving' },
  { id: 'papercut', label: 'Archival Paper-Cut' },
  { id: 'sculptural', label: 'Architectural Line Ink' },
  { id: 'mixed_media', label: 'Mixed-Media & Chiaroscuro' },
];

export function resolveVectorId(id: string): string {
  return LEGACY_ARTWORK_ID_MAP[id] || id;
}

export function getLargeFloralArtwork(id: string): FloralArtworkAsset | undefined {
  const mappedId = resolveVectorId(id);
  return LARGE_FLORAL_ARTWORK.find((a) => a.id === mappedId);
}

/**
 * Resolves any large floral artwork (painted plate, custom upload, or SVG vector plate) to a crisp transparent PNG/SVG URL.
 */
export async function resolveFloralArtworkPng(
  asset: FloralArtworkAsset,
  customDataUrl?: string,
  colors?: BrandColors
): Promise<string> {
  if (customDataUrl) {
    return processIsolatedArtworkToTransparentPng(
      customDataUrl,
      asset.edgeCutoutTolerance ?? 36,
      true
    );
  }
  if (asset.sourceType === 'painted_png' && asset.rawSrc) {
    return processIsolatedArtworkToTransparentPng(
      asset.rawSrc,
      asset.edgeCutoutTolerance ?? 34,
      true
    );
  }
  return vectorFloralToDataUrl(resolveVectorId(asset.id), colors, false);
}
