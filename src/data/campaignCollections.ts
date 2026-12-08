import { CampaignPreset, CategoryId, FloralIllustrationId, FloralPhotoId, TemplateThemeId, TypographyPresetId } from '../types';

export interface CampaignCollection {
  id: string;
  name: string;
  themeId: TemplateThemeId;
  description: string;
  photos: FloralPhotoId[];
  illustrationId: FloralIllustrationId;
}

export const CAMPAIGN_COLLECTIONS: CampaignCollection[] = [
  {
    id: 'col_red_romance',
    name: 'Red Romance Collection',
    themeId: 'tuscan_terracotta',
    description: 'Deep crimson velvet roses and dramatic red illumination for passionate Valentine storytelling.',
    photos: ['roses_crimson_velvet', 'red_obsession_roses', 'scattered_crimson_petals', 'grand_hundred_bouquet', 'macro_rosebud_awakening', 'florist_hands_wrapping', 'roses_crimson_velvet'],
    illustrationId: 'detailed_crimson_rose',
  },
  {
    id: 'col_blush_elegance',
    name: 'Blush Elegance',
    themeId: 'tuscan_sunset',
    description: 'Soft pink garden roses, delicate baby’s breath ribbon accents, and romantic warmth.',
    photos: ['roses_blush_pink', 'ribbon_babys_breath', 'light_pink_white_roses', 'roses_ivory_yellow', 'macro_rosebud_awakening', 'florist_hands_wrapping', 'roses_blush_pink'],
    illustrationId: 'watercolor_red_rose',
  },
  {
    id: 'col_classic_luxury',
    name: 'Classic Tuscan Luxury',
    themeId: 'tuscan_terracotta',
    description: 'Rich burgundy stems, terracotta clay styling, and timeless Italian floral artistry.',
    photos: ['grand_hundred_bouquet', 'roses_crimson_velvet', 'florist_hands_wrapping', 'tulips_lilies', 'red_obsession_roses', 'scattered_crimson_petals', 'grand_hundred_bouquet'],
    illustrationId: 'crimson_botanical_rose',
  },
  {
    id: 'col_soft_romance',
    name: 'Soft Romance & Ivory',
    themeId: 'tuscan_sunset',
    description: 'Ethereal ivory cream roses, peach accents, and delicate poetic light.',
    photos: ['light_pink_white_roses', 'roses_ivory_yellow', 'ribbon_babys_breath', 'macro_rosebud_awakening', 'roses_blush_pink', 'florist_hands_wrapping', 'light_pink_white_roses'],
    illustrationId: 'line_art_rose',
  },
  {
    id: 'col_sunset_bloom',
    name: 'Tuscan Sunset Bloom',
    themeId: 'tuscan_sunset',
    description: 'Warm peach, dusty rose, and muted bronze tones inspired by Italian twilight.',
    photos: ['tulips_lilies', 'roses_blush_pink', 'light_pink_white_roses', 'macro_rosebud_awakening', 'ribbon_babys_breath', 'florist_hands_wrapping', 'tulips_lilies'],
    illustrationId: 'papercut_rose',
  },
  {
    id: 'col_botanical_art',
    name: 'Botanical Illustration Art',
    themeId: 'tuscan_terracotta',
    description: 'Fine-line botanical engravings mixed with rich photographic velvet realism.',
    photos: ['macro_rosebud_awakening', 'roses_crimson_velvet', 'scattered_crimson_petals', 'grand_hundred_bouquet', 'red_obsession_roses', 'florist_hands_wrapping', 'macro_rosebud_awakening'],
    illustrationId: 'botanical_wreath',
  },
  {
    id: 'col_artistic_red',
    name: 'Artistic Red Obsession',
    themeId: 'tuscan_terracotta',
    description: 'Dramatic high-contrast red floral compositions with avant-garde editorial presence.',
    photos: ['red_obsession_roses', 'roses_crimson_velvet', 'scattered_crimson_petals', 'grand_hundred_bouquet', 'macro_rosebud_awakening', 'florist_hands_wrapping', 'red_obsession_roses'],
    illustrationId: 'sculptural_3d_rose',
  },
  {
    id: 'col_mixed_editorial',
    name: 'Mixed Floral Editorial',
    themeId: 'tuscan_sunset',
    description: 'Curated blend of tulips, lilies, velvet roses, and artisanal gift wrapping.',
    photos: ['tulips_lilies', 'ribbon_babys_breath', 'light_pink_white_roses', 'roses_blush_pink', 'macro_rosebud_awakening', 'florist_hands_wrapping', 'tulips_lilies'],
    illustrationId: 'layered_composition',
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
  collectionId: string;
  badge: string;
}

export const ART_DIRECTION_PRESETS: ArtDirectionPreset[] = [
  {
    id: 'preset_red_luxury',
    name: 'Red Luxury Editorial',
    subtitle: 'Deep Velvet & Antique Gold',
    description: 'Passionate crimson roses paired with Fine Luxury paper texture and dramatic editorial typography.',
    themeId: 'tuscan_terracotta',
    typographyId: 'luxury_editorial',
    textureId: 'paper_fine_luxury',
    collectionId: 'col_red_romance',
    badge: 'Most Popular',
  },
  {
    id: 'preset_tuscan_romance',
    name: 'Tuscan Sunset Romance',
    subtitle: 'Warm Peach & Dusty Rose',
    description: 'Sun-baked terracotta atmosphere with handmade cotton paper grain and soft poetic typography.',
    themeId: 'tuscan_sunset',
    typographyId: 'modern_romance',
    textureId: 'paper_handmade_cotton',
    collectionId: 'col_sunset_bloom',
    badge: 'Signature',
  },
  {
    id: 'preset_botanical_editorial',
    name: 'Botanical Press Editorial',
    subtitle: 'Fine-Line Art & Vellum',
    description: 'Sophisticated botanical engraving illustrations over subtle ivory letterpress stationery texture.',
    themeId: 'tuscan_terracotta',
    typographyId: 'fashion_campaign',
    textureId: 'paper_soft_ivory',
    collectionId: 'col_botanical_art',
    badge: 'Artistic',
  },
  {
    id: 'preset_modern_floral',
    name: 'Modern Atelier Floral',
    subtitle: 'Clean Lines & Cinematic Grain',
    description: 'Contemporary minimalist high-contrast styling with silver halide cinematic film grain.',
    themeId: 'tuscan_sunset',
    typographyId: 'bold_statement',
    textureId: 'grain_cinematic',
    collectionId: 'col_mixed_editorial',
    badge: 'Modern',
  },
  {
    id: 'preset_artistic_bloom',
    name: 'Artistic Watercolor Bloom',
    subtitle: 'Cold-Press & Deep Rose',
    description: 'Hand-painted watercolor red roses on heavy textured watercolor paper with romantic typography.',
    themeId: 'tuscan_terracotta',
    typographyId: 'premium_classic',
    textureId: 'paper_watercolour',
    collectionId: 'col_artistic_red',
    badge: 'Curated',
  },
  {
    id: 'preset_cinematic_valentine',
    name: 'Cinematic Tuscan Night',
    subtitle: 'Royal Velvet & Light Leaks',
    description: 'Dark romantic burgundy atmosphere enhanced with soft golden light leaks and royal velvet texture.',
    themeId: 'tuscan_terracotta',
    typographyId: 'luxury_editorial',
    textureId: 'fabric_velvet',
    collectionId: 'col_red_romance',
    badge: 'Cinematic',
  },
];
