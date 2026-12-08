import { FloralPhotoId, TemplateThemeId, TypographyPresetId } from '../types';

export interface CampaignCollection {
  id: string;
  name: string;
  themeId: TemplateThemeId;
  description: string;
  /** Strictly 7 distinct non-repeating photos across Slides 1-7 */
  photos: [
    FloralPhotoId,
    FloralPhotoId,
    FloralPhotoId,
    FloralPhotoId,
    FloralPhotoId,
    FloralPhotoId,
    FloralPhotoId,
  ];
}

export const CAMPAIGN_COLLECTIONS: CampaignCollection[] = [
  {
    id: 'col_red_romance',
    name: 'Red Romance Collection',
    themeId: 'tuscan_terracotta',
    description:
      'Deep crimson velvet roses, scattered petals, and dramatic studio stems across 7 distinct non-repeating scenes.',
    photos: [
      'roses_crimson_velvet',
      'red_obsession_roses',
      'ribbon_babys_breath',
      'scattered_crimson_petals',
      'florist_hands_wrapping',
      'grand_hundred_bouquet',
      'macro_rosebud_awakening',
    ],
  },
  {
    id: 'col_blush_elegance',
    name: 'Blush Elegance',
    themeId: 'tuscan_sunset',
    description:
      'Soft pink garden roses, ivory cream blooms, and delicate ribbon finishing with romantic daylight warmth.',
    photos: [
      'roses_blush_pink',
      'light_pink_white_roses',
      'ribbon_babys_breath',
      'roses_ivory_yellow',
      'florist_hands_wrapping',
      'macro_rosebud_awakening',
      'tulips_lilies',
    ],
  },
  {
    id: 'col_classic_luxury',
    name: 'Classic Tuscan Luxury',
    themeId: 'tuscan_terracotta',
    description:
      'Grand hundred-stem statement bouquets paired with artisan wrapping and sunlit terracotta florals.',
    photos: [
      'grand_hundred_bouquet',
      'roses_ivory_yellow',
      'florist_hands_wrapping',
      'roses_crimson_velvet',
      'ribbon_babys_breath',
      'red_obsession_roses',
      'light_pink_white_roses',
    ],
  },
  {
    id: 'col_soft_romance',
    name: 'Soft Romance & Ivory',
    themeId: 'tuscan_sunset',
    description:
      'Luminous white and pastel rose palettes balanced by clean negative space and botanical grace.',
    photos: [
      'light_pink_white_roses',
      'roses_ivory_yellow',
      'roses_blue_white',
      'tulips_lilies',
      'ribbon_babys_breath',
      'roses_blush_pink',
      'florist_hands_wrapping',
    ],
  },
  {
    id: 'col_sunset_bloom',
    name: 'Tuscan Sunset Bloom',
    themeId: 'tuscan_sunset',
    description:
      'Warm peach tulips, delicate blush petals, and golden hour roses inspired by Italian twilight.',
    photos: [
      'tulips_lilies',
      'roses_blush_pink',
      'florist_hands_wrapping',
      'macro_rosebud_awakening',
      'roses_ivory_yellow',
      'light_pink_white_roses',
      'ribbon_babys_breath',
    ],
  },
  {
    id: 'col_atelier_botanica',
    name: 'Atelier Herbarium Folios',
    themeId: 'tuscan_terracotta',
    description:
      'Editorial vector botanical studies emphasizing petal geometry, stem craft, and serene studio flora.',
    photos: [
      'macro_rosebud_awakening',
      'tulips_lilies',
      'ribbon_babys_breath',
      'roses_blue_white',
      'florist_hands_wrapping',
      'roses_crimson_velvet',
      'roses_ivory_yellow',
    ],
  },
  {
    id: 'col_artistic_red',
    name: 'Artistic Red Obsession',
    themeId: 'tuscan_terracotta',
    description:
      'Bold crimson vector compositions moving from twilight rosebuds to sweeping 100-rose grandeur.',
    photos: [
      'red_obsession_roses',
      'scattered_crimson_petals',
      'macro_rosebud_awakening',
      'roses_crimson_velvet',
      'florist_hands_wrapping',
      'grand_hundred_bouquet',
      'roses_ivory_yellow',
    ],
  },
  {
    id: 'col_mixed_editorial',
    name: 'Mixed Floral Editorial',
    themeId: 'tuscan_sunset',
    description:
      'Curated gallery pairing vector tulips, indigo-white specialty stems, garden roses, and studio craft.',
    photos: [
      'roses_blue_white',
      'tulips_lilies',
      'ribbon_babys_breath',
      'roses_blush_pink',
      'florist_hands_wrapping',
      'grand_hundred_bouquet',
      'scattered_crimson_petals',
    ],
  },
];

export interface ArtDirectionPreset {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeId: TemplateThemeId;
  typographyId: TypographyPresetId;
  textureId: string;
  textureOpacity: number;
  collectionId: string;
  /** Optional explicit large-scale mixed-media floral artwork placed cleanly on specific slides */
  coverArtworkId?: string;
  finaleArtworkId?: string;
  artworkMixMode?: 'botanical_art' | 'mixed_media' | 'photo_clean';
}

export const ART_DIRECTION_PRESETS: ArtDirectionPreset[] = [
  {
    id: 'preset_red_luxury',
    name: 'Red Luxury',
    subtitle: 'Crimson Velvet Vectors · Fine Luxury Paper',
    description:
      'Rich crimson vector illustrations paired with Fine Luxury Paper grain and dramatic Cormorant Garamond editorial typography.',
    themeId: 'tuscan_terracotta',
    typographyId: 'luxury_editorial',
    textureId: 'paper_fine_luxury',
    textureOpacity: 40,
    collectionId: 'col_red_romance',
    artworkMixMode: 'photo_clean',
  },
  {
    id: 'preset_botanical_art',
    name: 'Botanical Art',
    subtitle: 'Large Floral Vectors · Handmade Cotton Paper',
    description:
      'Pairs oversized copperplate botanical vector plates on Slides 1 & 6 with Handmade Cotton Paper texture while keeping Slides 2–5 & 7 spotless.',
    themeId: 'tuscan_terracotta',
    typographyId: 'fashion_campaign',
    textureId: 'paper_handmade_cotton',
    textureOpacity: 48,
    collectionId: 'col_atelier_botanica',
    coverArtworkId: 'vec_french_tulip_arch',
    finaleArtworkId: 'vec_oriental_lily_folio',
    artworkMixMode: 'botanical_art',
  },
  {
    id: 'preset_mixed_media_romance',
    name: 'Mixed-Media Romance',
    subtitle: 'Editorial Vector Scene + Layered Rose Art',
    description:
      'Combines framed blush botanical scenes with an independent oversized transparent crimson vector rose layer on the Mixed-Media Canvas.',
    themeId: 'tuscan_terracotta',
    typographyId: 'modern_romance',
    textureId: 'paper_soft_ivory',
    textureOpacity: 42,
    collectionId: 'col_blush_elegance',
    coverArtworkId: 'vec_crimson_atelier_rose',
    artworkMixMode: 'mixed_media',
  },
  {
    id: 'preset_tuscan_editorial',
    name: 'Tuscan Editorial',
    subtitle: 'Warm Peach & Dusty Rose · Soft Linen',
    description:
      'Tuscan Sunset palette grounded by woven flax linen texture, soft pink vector garden roses, and airy typographic rhythm.',
    themeId: 'tuscan_sunset',
    typographyId: 'modern_romance',
    textureId: 'fabric_soft_linen',
    textureOpacity: 36,
    collectionId: 'col_sunset_bloom',
    artworkMixMode: 'photo_clean',
  },
  {
    id: 'preset_cinematic_bloom',
    name: 'Cinematic Bloom',
    subtitle: '35mm Film Grain · Bold Contrast',
    description:
      'High-drama dark velvet vector roses finished with 35mm fine silver halide film grain and commanding typographic scale.',
    themeId: 'tuscan_terracotta',
    typographyId: 'bold_statement',
    textureId: 'grain_fine_film',
    textureOpacity: 34,
    collectionId: 'col_artistic_red',
    artworkMixMode: 'photo_clean',
  },
];
