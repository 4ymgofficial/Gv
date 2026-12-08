export interface Slide1Data {
  headline: string;
  subheading: string;
  preOrderStart: string;
  preOrderEnd: string;
  footer: string;
}

export interface Slide2Step {
  id: string;
  text: string;
  icon: 'document' | 'clock' | 'percentage' | 'credit' | 'heart' | 'star' | 'info';
}

export interface Slide2Data {
  headline: string;
  steps: Slide2Step[];
  footer: string;
}

export interface Slide3Data {
  headline: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  footer: string;
}

export interface Slide4Data {
  headline: string;
  items: string[];
  footer: string;
}

export interface Slide5Card {
  icon?: string;
  title: string;
  desc: string;
}

export interface Slide5Data {
  headline: string;
  cards?: Slide5Card[];
  items: string[];
  footer: string;
}

export interface Slide6Data {
  headline: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  footer: string;
}

export interface CarouselData {
  slide1: Slide1Data;
  slide2: Slide2Data;
  slide3: Slide3Data;
  slide4: Slide4Data;
  slide5: Slide5Data;
  slide6: Slide6Data;
}

export interface BrandColors {
  blush: string;
  rose: string;
  watercolor: string;
  candy: string;
  mint: string;
  sage: string;
  seafoam: string;
  butter: string;
  cream: string;
  offwhite: string;
  cocoa: string;
  terracotta: string;
  softblack: string;
  bgOverride?: string;
  textOverride?: string;
  borderOverride?: string;
  cardBgOverride?: string;
}

export type ScriptFontType = 
  | 'greatvibes' 
  | 'allura' 
  | 'pinyon' 
  | 'alex' 
  | 'tangerine' 
  | 'parisienne' 
  | 'italianno' 
  | 'sacramento' 
  | 'whisper';

export type SerifFontType = 
  | 'playfair' 
  | 'cormorant' 
  | 'cinzel' 
  | 'prata' 
  | 'bodoni' 
  | 'marcellus' 
  | 'lora';

export type SansFontType = 
  | 'dmsans' 
  | 'poppins' 
  | 'montserrat' 
  | 'tenor' 
  | 'jakarta';

export type TypographyPresetId =
  | 'classic_editorial'
  | 'parisian_chic'
  | 'modern_luxury'
  | 'romantic_blush'
  | 'botanical_elegance'
  | 'high_fashion'
  | 'vintage_renaissance'
  | 'french_bistro'
  | 'minimalist_organic'
  | 'velvet_romance'
  | 'floral_whispers'
  | 'italian_riviera'
  | 'heritage_script'
  | 'artisan_studio'
  | 'golden_age'
  | 'garden_party'
  | 'soft_dreamer'
  | 'contemporary_luxe'
  | 'organic_earthy'
  | 'regal_dynasty';

export interface TypographyPreset {
  id: TypographyPresetId;
  name: string;
  tagline: string;
  scriptFont: ScriptFontType;
  serifFont: SerifFontType;
  sansFont: SansFontType;
}

export type TemplateThemeId =
  | 'pressed_rose'
  | 'sage_minimalist'
  | 'terracotta_leaf'
  | 'charcoal_ink'
  | 'velvet_berry';

export interface TemplateTheme {
  id: TemplateThemeId;
  name: string;
  description: string;
  colors: BrandColors;
  typographyId: TypographyPresetId;
  paperOpacity: number;
  watercolorOpacity: number;
  goldFlecksDensity: number;
  shadowOpacity: number;
  showDeckledEdge: boolean;
  borderWidth: number;
  preferences?: {
    paperOpacity?: number;
    watercolorOpacity?: number;
    goldFlecksDensity?: number;
    shadowOpacity?: number;
    borderWidth?: number;
    showDeckledEdge?: boolean;
  };
}

export interface CampaignPreset {
  id: string;
  title: string;
  name?: string;
  badge: string;
  description: string;
  themeId: TemplateThemeId;
  typographyId: TypographyPresetId;
  typographyPresetId?: TypographyPresetId;
  data: CarouselData;
}

export type WaxSealType = 'none' | 'botanical_rose' | 'atelier_monogram' | 'gold_crown' | 'vintage_fleur' | 'sage_leaf';
export type RibbonTieType = 'none' | 'double_satin_bow' | 'raw_edge_chiffon' | 'gold_thread_lace';
export type CornerMotifType = 'none' | 'rose_peony' | 'eucalyptus_wild' | 'gold_filigree' | 'tuscan_arch';
export type FrameStyleType = 'standard' | 'double_gold_inset' | 'deckled_parchment' | 'sculpted_arch';
export type FlowerDesignType =
  | 'luxury_bouquet'
  | 'rose_peony_duo'
  | 'wildflower_meadow'
  | 'golden_anemone'
  | 'vintage_ranunculus'
  | 'minimal_eucalyptus'
  | 'royal_dahlia_cascade'
  | 'cherry_blossom_branch'
  | 'french_lavender_field'
  | 'tropical_orchid_paradise'
  | 'boho_pampas_sunflower'
  | 'tuscan_olive_citrus'
  | 'hydrangea_cloud_cluster'
  | 'gothic_crimson_rose'
  | 'magnolia_grace_bloom'
  | 'lotus_zen_sanctuary'
  | 'poppy_scarlet_joy'
  | 'peony_blush_ribbon'
  | 'autumn_marigold_wreath'
  | 'blue_delphinium_spire'
  | 'wisteria_waterfall'
  | 'sweet_pea_pastel'
  | 'protea_king_exotic'
  | 'camellia_blossom_crown'
  | 'tulip_dutch_garden'
  | 'carnation_lace_vintage'
  | 'jasmine_star_garland'
  | 'sunflower_sunset_burst'
  | 'iris_royal_amethyst'
  | 'hibiscus_coral_flame'
  | 'daffodil_golden_spring'
  | 'azalea_pink_cluster'
  | 'forget_me_not_blue'
  | 'bird_of_paradise_sun'
  | 'violet_velvet_wreath'
  | 'eucalyptus_cotton_pod'
  | 'gardenia_ivory_silk'
  | 'dahlia_peach_sorbet'
  | 'aster_purple_meadow'
  | 'anemone_blush_ribbon'
  | 'alstroemeria_honey_spray'
  | 'freesia_yellow_breeze'
  | 'buttercup_golden_glow'
  | 'cornflower_sapphire_crown'
  | 'hellebore_winter_rose'
  | 'blossom_gold_filigree';

export interface StylePreferences {
  scriptFont: ScriptFontType;
  serifFont: SerifFontType;
  sansFont: SansFontType;
  paperOpacity: number; // 0-100
  watercolorOpacity: number; // 0-100
  goldFlecksDensity: number; // 0-20
  shadowOpacity: number; // 0-100
  showDeckledEdge: boolean;
  borderWidth: number; // border thickness
  waxSeal?: WaxSealType;
  ribbonTie?: RibbonTieType;
  cornerMotif?: CornerMotifType;
  frameStyle?: FrameStyleType;
  atelierMonogram?: string;
  flowerDesign?: FlowerDesignType;
  themeId?: TemplateThemeId;
  typographyPresetId?: TypographyPresetId;
}

