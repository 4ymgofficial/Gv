import {
  BrandAssetsState,
  BrandColors,
  BrandLogoId,
  BrandLogoOption,
  StudioFontId,
  StylePreferences,
  TemplateTheme,
  TemplateThemeId,
  TypographyPreset,
} from '../types';

export const MAIN_GRACE_BOUQUET_LOGO_PATH =
  '/assets/aistudio/1796836659604_f4ebfe3c.jpg';

export const MAIN_WREATH_LOGO_PATH =
  '/assets/aistudio/SmartSelect_20261209-075651_Instagram_Lite_2e471eed.jpg';

export const SECONDARY_LILY_LOGO_PATH =
  '/assets/aistudio/file_000000009ce48246b8121d182dbf2461_0eed71de.png';

export const OFFICIAL_MASTER_LOGO_PATH = MAIN_GRACE_BOUQUET_LOGO_PATH;

export const BRAND_LOGO_OPTIONS: BrandLogoOption[] = [
  {
    id: 'grace_bouquet',
    name: 'Grace & Vine · Official',
    subtitle: 'Framed botanical blossom bouquet & Rooted in Grace seal',
    url: MAIN_GRACE_BOUQUET_LOGO_PATH,
    isMainDefault: true,
  },
  {
    id: 'wreath_main',
    name: 'Peony Wreath · Classic',
    subtitle: 'Circular floral wreath emblem',
    url: MAIN_WREATH_LOGO_PATH,
  },
  {
    id: 'lily_classic',
    name: 'Lily Crest · Heritage',
    subtitle: 'Grace & Vine sculpted lily monogram',
    url: SECONDARY_LILY_LOGO_PATH,
  },
];

export const BRAND_STORAGE_KEY = 'gv_floral_brand_assets_v4';
const LEGACY_BRAND_STORAGE_KEY_V3 = 'gv_floral_brand_assets_v3';
const LEGACY_BRAND_STORAGE_KEY = 'gv_floral_brand_assets_v2';

export const BRAND_INFO = {
  name: 'Grace & Vine Floral',
  monogram: 'GV',
  tagline: 'Rooted in Grace',
  handle: '@gvfloral',
  studioTitle: 'Grace & Vine Floral · Botanical Atelier',
};

export const LOGO_GUIDELINES = {
  minClearSpaceCqw: 1.0,
  defaultHeightCqw: 5.8,
  minHeightCqw: 2.5,
  maxHeightCqw: 10.0,
  position: 'TOP_CORNER_OVERLAY' as const,
};

export const DEFAULT_BRAND_ASSETS: BrandAssetsState = {
  masterLogoUrl: MAIN_GRACE_BOUQUET_LOGO_PATH,
  logoFileName: 'grace-and-vine-official-logo.jpg',
  isDefaultLogo: true,
  activeLogoId: 'grace_bouquet',
  customLogoUrl: null,
  customLogoName: undefined,
};

export function resolveLogoOptionUrl(
  logoKey: string | undefined,
  brandAssets: BrandAssetsState
): string | null {
  if (!logoKey) return brandAssets.masterLogoUrl;
  if (logoKey === 'grace_bouquet') return MAIN_GRACE_BOUQUET_LOGO_PATH;
  if (logoKey === 'wreath_main') return MAIN_WREATH_LOGO_PATH;
  if (logoKey === 'lily_classic') return SECONDARY_LILY_LOGO_PATH;
  if (logoKey === 'custom') return brandAssets.customLogoUrl || brandAssets.masterLogoUrl;
  return logoKey;
}

export function resolveSlideLogoUrl(
  slideId: number,
  brandAssets: BrandAssetsState,
  slideLogos?: Record<number, string>
): string | null {
  const overrideKey = slideLogos?.[slideId];
  if (overrideKey) {
    return resolveLogoOptionUrl(overrideKey, brandAssets);
  }
  return brandAssets.masterLogoUrl;
}

export function resolveActiveLogoId(brandAssets: BrandAssetsState): BrandLogoId {
  if (brandAssets.activeLogoId) return brandAssets.activeLogoId;
  if (brandAssets.masterLogoUrl === MAIN_WREATH_LOGO_PATH) return 'wreath_main';
  if (brandAssets.masterLogoUrl === SECONDARY_LILY_LOGO_PATH) return 'lily_classic';
  if (brandAssets.masterLogoUrl === MAIN_GRACE_BOUQUET_LOGO_PATH || brandAssets.isDefaultLogo) {
    return 'grace_bouquet';
  }
  return 'custom';
}

export function loadBrandAssets(): BrandAssetsState {
  try {
    const raw = localStorage.getItem(BRAND_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as BrandAssetsState;
      return {
        masterLogoUrl:
          parsed.masterLogoUrl === undefined ? MAIN_GRACE_BOUQUET_LOGO_PATH : parsed.masterLogoUrl,
        logoFileName: parsed.logoFileName || 'grace-and-vine-official-logo.jpg',
        isDefaultLogo: Boolean(parsed.isDefaultLogo),
        activeLogoId: parsed.activeLogoId,
        customLogoUrl: parsed.customLogoUrl ?? null,
        customLogoName: parsed.customLogoName,
      };
    }
    for (const legacyKey of [LEGACY_BRAND_STORAGE_KEY_V3, LEGACY_BRAND_STORAGE_KEY]) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as BrandAssetsState;
        if (
          legacy.customLogoUrl ||
          (legacy.masterLogoUrl &&
            !legacy.isDefaultLogo &&
            legacy.masterLogoUrl !== MAIN_WREATH_LOGO_PATH &&
            legacy.masterLogoUrl !== SECONDARY_LILY_LOGO_PATH)
        ) {
          return {
            ...DEFAULT_BRAND_ASSETS,
            customLogoUrl: legacy.customLogoUrl || legacy.masterLogoUrl,
            customLogoName: legacy.customLogoName || legacy.logoFileName,
          };
        }
      }
    }
    return DEFAULT_BRAND_ASSETS;
  } catch {
    return DEFAULT_BRAND_ASSETS;
  }
}

export function saveBrandAssets(state: BrandAssetsState): void {
  try {
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota warnings on large custom PNGs
  }
}

export const TUSCAN_TERRACOTTA_COLORS: BrandColors = {
  primarySurface: '#FAF6F0',   // Warm ivory
  secondarySurface: '#F3EBE0', // Soft ivory-linen card
  deepAccent: '#5D1F28',       // Deep burgundy
  terracotta: '#C46D53',       // Warm terracotta
  mutedAccent: '#E2B4B2',      // Muted blush
  metallicAccent: '#B8965A',   // Antique gold
  inkPrimary: '#361318',       // High-contrast deep burgundy ink
  inkMuted: '#6D4548',         // Muted warm burgundy-taupe
  borderHairline: '#D9C2B6',
  blush: '#E2B4B2',
  rose: '#C46D53',
  watercolor: '#F2E5DD',
  candy: '#F5E4DF',
  mint: '#B8965A',
  sage: '#B8965A',
  seafoam: '#EDE3D7',
  butter: '#B8965A',
  cream: '#F3EBE0',
  offwhite: '#FAF6F0',
  cocoa: '#5D1F28',
  softblack: '#361318',
};

export const TUSCAN_SUNSET_COLORS: BrandColors = {
  primarySurface: '#FDF8F0',   // Warm cream
  secondarySurface: '#F8EBE0', // Soft cream-peach card
  deepAccent: '#48151E',       // Richer burgundy
  terracotta: '#F1C3AF',       // Soft peach
  mutedAccent: '#C88A8E',      // Dusty rose
  metallicAccent: '#9E744B',   // Muted bronze
  inkPrimary: '#2E0E14',       // Deep sunset burgundy ink
  inkMuted: '#6A4044',         // Soft rose-bronze secondary text
  borderHairline: '#DEC4B8',
  blush: '#F1C3AF',
  rose: '#C88A8E',
  watercolor: '#F8E3D9',
  candy: '#F6DBD4',
  mint: '#9E744B',
  sage: '#9E744B',
  seafoam: '#F2E5DC',
  butter: '#9E744B',
  cream: '#F8EBE0',
  offwhite: '#FDF8F0',
  cocoa: '#48151E',
  softblack: '#2E0E14',
};

// Strict Two-Theme Brand System: Theme A (Tuscan Terracotta) & Theme B (Tuscan Sunset)
export const BRAND_THEMES: TemplateTheme[] = [
  {
    id: 'tuscan_terracotta',
    name: 'Tuscan Terracotta',
    subtitle: 'Theme A · Terracotta, Deep Burgundy, Muted Blush & Antique Gold',
    description:
      'Sun-warmed terracotta paired with deep burgundy typography, muted blush softness, warm ivory parchment, and subtle antique gold hairlines.',
    typographyId: 'times_new_roman_classic',
    colors: TUSCAN_TERRACOTTA_COLORS,
  },
  {
    id: 'tuscan_sunset',
    name: 'Tuscan Sunset',
    subtitle: 'Theme B · Richer Burgundy, Dusty Rose, Soft Peach & Muted Bronze',
    description:
      'Richer dusk burgundy grounded by dusty rose blooms, soft peach light, warm cream surfaces, and muted bronze accents.',
    typographyId: 'luxury_editorial',
    colors: TUSCAN_SUNSET_COLORS,
  },
];

export function resolveThemeId(id?: string): TemplateThemeId {
  if (id === 'tuscan_sunset' || id === 'champagne_bordeaux' || id === 'valentine_atelier') {
    return 'tuscan_sunset';
  }
  return 'tuscan_terracotta';
}

export function getThemeById(id?: string): TemplateTheme {
  const normalized = resolveThemeId(id);
  return BRAND_THEMES.find((t) => t.id === normalized) || BRAND_THEMES[0];
}

// Expanded Studio Font Families + Supported Weights
export interface StudioFontMeta {
  id: StudioFontId;
  name: string;
  cssFamily: string;
  classification: string;
  weights: number[];
  supportsItalic: boolean;
  specimen: string;
}

export const STUDIO_FONT_FAMILIES: StudioFontMeta[] = [
  {
    id: 'timesnewroman',
    name: 'Times New Roman',
    cssFamily: '"Times New Roman", Times, "Liberation Serif", Georgia, serif',
    classification: 'Classic Editorial Transitional Serif',
    weights: [400, 700],
    supportsItalic: true,
    specimen: "Valentine's Day 2027 Preorder Menu",
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    cssFamily: '"Cormorant Garamond", Georgia, serif',
    classification: 'Editorial High-Contrast Serif',
    weights: [300, 400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'Rooted in Grace & Crimson Petals',
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    cssFamily: '"Playfair Display", Georgia, serif',
    classification: 'Luxury Display Serif',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: "Valentine's Reserve Collection",
  },
  {
    id: 'bodoni',
    name: 'Bodoni Moda',
    cssFamily: '"Bodoni Moda", Georgia, serif',
    classification: 'Fashion Campaign Didone',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'ATELIER FLORAL COUTURE',
  },
  {
    id: 'cinzel',
    name: 'Cinzel',
    cssFamily: '"Cinzel", Georgia, serif',
    classification: 'Monumental Roman Engraved Serif',
    weights: [400, 500, 600, 700],
    supportsItalic: false,
    specimen: 'ANNOUNCING VALENTINE PREORDERS',
  },
  {
    id: 'fraunces',
    name: 'Fraunces',
    cssFamily: '"Fraunces", Georgia, serif',
    classification: 'Warm Soft-Serif Editorial',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'Soft Tuscan Petals & Warm Wax',
  },
  {
    id: 'italiana',
    name: 'Italiana',
    cssFamily: '"Italiana", Georgia, serif',
    classification: 'Sculptural Runway Hairline Serif',
    weights: [400],
    supportsItalic: false,
    specimen: 'GRACE & VINE ATELIER',
  },
  {
    id: 'lora',
    name: 'Lora',
    cssFamily: '"Lora", Georgia, serif',
    classification: 'Poetic Book & Lettering Serif',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'Thoughtfully Curated Fresh Stems',
  },
  {
    id: 'baskerville',
    name: 'Libre Baskerville',
    cssFamily: '"Libre Baskerville", Georgia, serif',
    classification: 'Classic Botanical Heritage Serif',
    weights: [400, 700],
    supportsItalic: true,
    specimen: 'Handcrafted Satin Ribbon Finish',
  },
  {
    id: 'dmsans',
    name: 'DM Sans',
    cssFamily: '"DM Sans", sans-serif',
    classification: 'Modern Studio Grotesque',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'Preorders open January 3–31, 2027.',
  },
  {
    id: 'manrope',
    name: 'Manrope',
    cssFamily: '"Manrope", sans-serif',
    classification: 'Contemporary Geometric Sans',
    weights: [400, 500, 600, 700, 800],
    supportsItalic: false,
    specimen: '25 TO 200 CUSTOM ROSES',
  },
  {
    id: 'jakarta',
    name: 'Plus Jakarta Sans',
    cssFamily: '"Plus Jakarta Sans", sans-serif',
    classification: 'Crisp Architectural UI Sans',
    weights: [400, 500, 600, 700],
    supportsItalic: true,
    specimen: 'Complimentary pickup & local courier.',
  },
  {
    id: 'outfit',
    name: 'Outfit',
    cssFamily: '"Outfit", sans-serif',
    classification: 'Clean Luxury Sans',
    weights: [400, 500, 600, 700],
    supportsItalic: false,
    specimen: 'Zelle · Cash App · Venmo · Apple Pay',
  },
];

export function resolveFontCss(font: string): string {
  switch (font) {
    case 'timesnewroman':
      return '"Times New Roman", Times, "Liberation Serif", Georgia, serif';
    case 'playfair':
      return '"Playfair Display", Georgia, serif';
    case 'bodoni':
      return '"Bodoni Moda", Georgia, serif';
    case 'cinzel':
      return '"Cinzel", Georgia, serif';
    case 'fraunces':
      return '"Fraunces", Georgia, serif';
    case 'italiana':
      return '"Italiana", Georgia, serif';
    case 'lora':
      return '"Lora", Georgia, serif';
    case 'baskerville':
      return '"Libre Baskerville", Georgia, serif';
    case 'dmsans':
      return '"DM Sans", sans-serif';
    case 'manrope':
      return '"Manrope", sans-serif';
    case 'jakarta':
      return '"Plus Jakarta Sans", sans-serif';
    case 'outfit':
      return '"Outfit", sans-serif';
    default:
      return '"Cormorant Garamond", Georgia, serif';
  }
}

export const TYPOGRAPHY_PRESETS: TypographyPreset[] = [
  {
    id: 'times_new_roman_classic',
    name: 'K · Times New Roman Classic',
    description: 'Times New Roman Display & Body + Pinyon Script Flourishes',
    headingFont: 'timesnewroman',
    bodyFont: 'timesnewroman',
    serifFont: 'timesnewroman',
    sansFont: 'timesnewroman',
    scriptFont: 'pinyon',
    headingWeight: 700,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: false,
    letterSpacingEm: 0.01,
    lineHeight: 0.98,
  },
  {
    id: 'luxury_editorial',
    name: 'A · Luxury Editorial',
    description: 'Cormorant Garamond Semibold + DM Sans Regular',
    headingFont: 'cormorant',
    bodyFont: 'dmsans',
    serifFont: 'cormorant',
    sansFont: 'dmsans',
    scriptFont: 'greatvibes',
    headingWeight: 600,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: false,
    letterSpacingEm: 0.01,
    lineHeight: 1.0,
  },
  {
    id: 'fashion_campaign',
    name: 'B · Fashion Campaign',
    description: 'Bodoni Moda Bold + Manrope Medium',
    headingFont: 'bodoni',
    bodyFont: 'manrope',
    serifFont: 'bodoni',
    sansFont: 'manrope',
    scriptFont: 'pinyon',
    headingWeight: 700,
    bodyWeight: 500,
    headingItalic: false,
    headingUppercase: true,
    letterSpacingEm: 0.04,
    lineHeight: 0.96,
  },
  {
    id: 'modern_romance',
    name: 'C · Modern Romance',
    description: 'Playfair Display Italic/Semibold + DM Sans',
    headingFont: 'playfair',
    bodyFont: 'dmsans',
    serifFont: 'playfair',
    sansFont: 'dmsans',
    scriptFont: 'allura',
    headingWeight: 600,
    bodyWeight: 400,
    headingItalic: true,
    headingUppercase: false,
    letterSpacingEm: 0,
    lineHeight: 1.04,
  },
  {
    id: 'bold_statement',
    name: 'D · Bold Statement',
    description: 'Manrope ExtraBold (800) + Cormorant Garamond',
    headingFont: 'manrope',
    bodyFont: 'cormorant',
    serifFont: 'manrope',
    sansFont: 'cormorant',
    scriptFont: 'greatvibes',
    headingWeight: 800,
    bodyWeight: 500,
    headingItalic: false,
    headingUppercase: true,
    letterSpacingEm: 0.03,
    lineHeight: 0.98,
  },
  {
    id: 'premium_classic',
    name: 'E · Premium Classic',
    description: 'Playfair Display Bold + Manrope Regular',
    headingFont: 'playfair',
    bodyFont: 'manrope',
    serifFont: 'playfair',
    sansFont: 'manrope',
    scriptFont: 'allura',
    headingWeight: 700,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: false,
    letterSpacingEm: 0.01,
    lineHeight: 1.02,
  },
  {
    id: 'tuscan_monument',
    name: 'F · Tuscan Monument',
    description: 'Cinzel Engraved + Plus Jakarta Sans Crisp',
    headingFont: 'cinzel',
    bodyFont: 'jakarta',
    serifFont: 'cinzel',
    sansFont: 'jakarta',
    scriptFont: 'pinyon',
    headingWeight: 600,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: true,
    letterSpacingEm: 0.06,
    lineHeight: 1.02,
  },
  {
    id: 'warm_atelier',
    name: 'G · Warm Atelier',
    description: 'Fraunces Soft Display + Outfit Clean Sans',
    headingFont: 'fraunces',
    bodyFont: 'outfit',
    serifFont: 'fraunces',
    sansFont: 'outfit',
    scriptFont: 'alexbrush',
    headingWeight: 600,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: false,
    letterSpacingEm: -0.01,
    lineHeight: 1.0,
  },
  {
    id: 'vogue_couture',
    name: 'H · Runway Couture',
    description: 'Italiana High-Fashion + Plus Jakarta Sans',
    headingFont: 'italiana',
    bodyFont: 'jakarta',
    serifFont: 'italiana',
    sansFont: 'jakarta',
    scriptFont: 'sacramento',
    headingWeight: 400,
    bodyWeight: 500,
    headingItalic: false,
    headingUppercase: true,
    letterSpacingEm: 0.05,
    lineHeight: 0.98,
  },
  {
    id: 'poetic_monograph',
    name: 'I · Poetic Monograph',
    description: 'Lora Editorial Italic + Manrope Clean Body',
    headingFont: 'lora',
    bodyFont: 'manrope',
    serifFont: 'lora',
    sansFont: 'manrope',
    scriptFont: 'alexbrush',
    headingWeight: 600,
    bodyWeight: 400,
    headingItalic: true,
    headingUppercase: false,
    letterSpacingEm: 0,
    lineHeight: 1.04,
  },
  {
    id: 'modern_heritage',
    name: 'J · Modern Heritage',
    description: 'Libre Baskerville Bold + Outfit Studio Sans',
    headingFont: 'baskerville',
    bodyFont: 'outfit',
    serifFont: 'baskerville',
    sansFont: 'outfit',
    scriptFont: 'greatvibes',
    headingWeight: 700,
    bodyWeight: 400,
    headingItalic: false,
    headingUppercase: false,
    letterSpacingEm: 0.01,
    lineHeight: 1.05,
  },
];

export const PRICING_STYLE_OPTIONS = [
  {
    id: 'editorial_card' as const,
    name: 'Editorial Framed Cards',
    description: 'Outlined ivory cards with crisp serif stem counts and highlighted price tags',
  },
  {
    id: 'dark_luxury_tiles' as const,
    name: 'Burgundy Velvet Tiles',
    description: 'High-contrast deep burgundy tiles with luminous ivory text and warm gold prices',
  },
  {
    id: 'ledger_rows' as const,
    name: 'Atelier Ledger Rows',
    description: 'Full-width ruled price ledger lines for instant menu legibility',
  },
  {
    id: 'badge_grid' as const,
    name: 'Boutique Price Badges',
    description: 'Structured tier boxes with top accent ribbon & bold price strip',
  },
];

export const NUMBERING_STYLE_OPTIONS = [
  {
    id: 'solid_badge' as const,
    name: 'Solid Burgundy Badge',
    description: 'High-contrast filled number square/circle that stands out immediately',
  },
  {
    id: 'editorial_serif' as const,
    name: 'Large Editorial Numeral',
    description: 'Oversized bold 01 · 02 · 03 serif numbering in burgundy & bronze',
  },
  {
    id: 'circled_seal' as const,
    name: 'Double-Ring Seal',
    description: 'Refined circular stamped seal badge with framed tabular numbers',
  },
  {
    id: 'roman_numeral' as const,
    name: 'Roman Numerals (I · II · III)',
    description: 'Timeless Tuscan Roman numerals in luxury serif typography',
  },
  {
    id: 'minimal_mono' as const,
    name: 'Studio Index (NO. 01)',
    description: 'Bold crisp modern uppercase tag indexing every step and guideline',
  },
];

export function resolveTypographyPreset(id?: string): TypographyPreset {
  if (id === 'tuscan_editorial') {
    return TYPOGRAPHY_PRESETS.find((t) => t.id === 'luxury_editorial') || TYPOGRAPHY_PRESETS[0];
  }
  if (id === 'romantic_heirloom') {
    return TYPOGRAPHY_PRESETS.find((t) => t.id === 'modern_romance') || TYPOGRAPHY_PRESETS[0];
  }
  if (id === 'modern_atelier') {
    return TYPOGRAPHY_PRESETS.find((t) => t.id === 'fashion_campaign') || TYPOGRAPHY_PRESETS[0];
  }
  return TYPOGRAPHY_PRESETS.find((t) => t.id === id) || TYPOGRAPHY_PRESETS[0];
}

export const DEFAULT_STYLE_PREFERENCES: StylePreferences = {
  themeId: 'tuscan_terracotta',
  layoutArchetype: 'val_01_couture_campaign',
  typographyPresetId: 'times_new_roman_classic',
  serifFont: 'timesnewroman',
  sansFont: 'timesnewroman',
  scriptFont: 'pinyon',
  headingWeight: 700,
  bodyWeight: 400,
  headingItalic: false,
  headingUppercase: false,
  letterSpacingEm: 0.01,
  lineHeight: 0.98,
  pricingStyle: 'ledger_rows',
  numberingStyle: 'editorial_serif',
  carouselSlideCount: 7,
  logoHeightCqw: LOGO_GUIDELINES.defaultHeightCqw,
  logoPlacement: 'cover_only',
  showGvMonogramWatermark: true,
  showFrameBorder: true,
  scrimIntensity: 52,
  slidePhotos: {
    1: { photoId: 'couture_crimson_stone', scale: 1, posX: 50, posY: 50 },
    2: { photoId: 'grand_hundred_bouquet', scale: 1, posX: 50, posY: 50 },
    3: { photoId: 'ribbon_babys_breath', scale: 1, posX: 50, posY: 50 },
    4: { photoId: 'romantic_blush_urn', scale: 1, posX: 50, posY: 50 },
    5: { photoId: 'still_life_glass_ribbon', scale: 1, posX: 50, posY: 50 },
    6: { photoId: 'red_obsession_roses', scale: 1, posX: 50, posY: 50 },
    7: { photoId: 'light_pink_white_roses', scale: 1, posX: 50, posY: 50 },
  },
  slideIllustrations: {
    1: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.9, posX: 82, posY: 78, opacity: 75, tone: 'ivory' },
    2: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.85, posX: 85, posY: 80, opacity: 50, tone: 'crimson' },
    3: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.85, posX: 85, posY: 80, opacity: 50, tone: 'crimson' },
    4: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.85, posX: 85, posY: 80, opacity: 50, tone: 'crimson' },
    5: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.85, posX: 85, posY: 80, opacity: 50, tone: 'crimson' },
    6: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.9, posX: 82, posY: 76, opacity: 70, tone: 'ivory' },
    7: { illustrationId: 'none', mode: 'photo_plus_illustration', scale: 0.8, posX: 88, posY: 82, opacity: 45, tone: 'burgundy' },
  },
  slideLayers: {},
  textureLayer: {
    textureId: 'none',
    visible: false,
    opacity: 45,
    scale: 100,
    posX: 50,
    posY: 50,
    blendMode: 'multiply',
  },
};
