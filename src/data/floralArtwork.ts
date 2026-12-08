import { ArtworkStyleId, BrandColors, FloralArtworkAsset } from '../types';
import { processIsolatedArtworkToTransparentPng } from '../utils/artworkCutout';
import {
  VECTOR_FLORAL_COMPOSITIONS,
  VectorFloralStyle,
  vectorFloralToDataUrl,
} from './vectorFloralArt';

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
 * 26 Distinct Large-Scale Editorial Vector Floral Compositions.
 * Pure scalable crisp SVG botanical artwork — zero real photos, zero generic AI raster blotches.
 */
export const LARGE_FLORAL_ARTWORK: FloralArtworkAsset[] = VECTOR_FLORAL_COMPOSITIONS.map(
  (vec) => ({
    id: vec.id,
    title: vec.title,
    floralSubject: vec.subject,
    style: mapVectorStyleToArtworkStyle(vec.style),
    styleLabel: vec.styleLabel,
    description: vec.description,
    tags: vec.tags,
    sourceType: 'painted_png',
    rawSrc: vectorFloralToDataUrl(vec.id, undefined, false),
    recommendedCoverScale: vec.recommendedScale,
  })
);

// Legacy ID aliases preserved cleanly so all existing art-direction presets & saved slides upgrade seamlessly to vector art
const LEGACY_ARTWORK_ID_MAP: Record<string, string> = {
  art_crimson_rose_watercolor: 'vec_crimson_atelier_rose',
  art_blush_peony_bouquet: 'vec_blush_peony_crest',
  art_white_lily_editorial: 'vec_oriental_lily_folio',
  art_crimson_bouquet_gouache: 'vec_grand_hundred_bouquet',
  art_tulip_branch_engraving: 'vec_french_tulip_arch',
  art_sculptural_floral_collage: 'vec_papercut_camellia_duo',
  paint_double_crimson_peony: 'vec_crimson_atelier_rose',
  paint_blush_ranunculus_stem: 'vec_ranunculus_trio',
  paint_white_anemone_cluster: 'vec_anemone_burgundy_eye',
  paint_red_tulip_curve: 'vec_french_tulip_arch',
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
  paint_mixed_media_rose_atelier: 'vec_herbarium_bough_left',
  paint_crimson_hollyhock_spire: 'vec_light_pink_english_spray',
  paint_papercut_blush_bouquet: 'vec_papercut_camellia_duo',
  paint_sculptural_terracotta_proteas: 'vec_atelier_hands_wrap',
  paint_vintage_lily_folio: 'vec_oriental_lily_folio',
  paint_grand_tuscan_urn_arrangement: 'vec_urn_atelier_arrangement',
};

export const ARTWORK_STYLES: { id: string; label: string }[] = [
  { id: 'all', label: 'All Vector Styles (26)' },
  { id: 'editorial_luxury', label: 'Velvet Editorial' },
  { id: 'gouache', label: 'Atelier Gouache' },
  { id: 'engraving', label: 'Botanical Copperplate' },
  { id: 'papercut', label: 'Archival Paper-Cut' },
  { id: 'sculptural', label: 'Architectural Line Ink' },
  { id: 'mixed_media', label: 'Chiaroscuro Bloom' },
];

export function resolveVectorId(id: string): string {
  return LEGACY_ARTWORK_ID_MAP[id] || id;
}

export function getLargeFloralArtwork(id: string): FloralArtworkAsset | undefined {
  const mappedId = resolveVectorId(id);
  return LARGE_FLORAL_ARTWORK.find((a) => a.id === mappedId);
}

/**
 * Resolves any editorial vector floral artwork (or custom user upload) to a crisp transparent URL.
 */
export async function resolveFloralArtworkPng(
  asset: FloralArtworkAsset,
  customDataUrl?: string,
  colors?: BrandColors
): Promise<string> {
  if (customDataUrl) {
    return processIsolatedArtworkToTransparentPng(customDataUrl, asset.edgeCutoutTolerance ?? 36, true);
  }
  return vectorFloralToDataUrl(resolveVectorId(asset.id), colors, false);
}
