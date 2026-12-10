export type TemplateThemeId =
  | 'tuscan_terracotta'
  | 'tuscan_sunset';

export type LayoutArchetypeId =
  // 10 Master Valentine 2027 Preorder Design Directions
  | 'val_01_couture_campaign'
  | 'val_02_botanical_arthouse'
  | 'val_03_crimson_editorial'
  | 'val_04_modern_minimalist'
  | 'val_05_romantic_garden'
  | 'val_06_sculptural_floral'
  | 'val_07_art_magazine'
  | 'val_08_tuscan_sunset'
  | 'val_09_still_life_atelier'
  | 'val_10_statement_collection'
  // Legacy compatibility layout IDs (mapped cleanly to Master Designs 01–10)
  | 'valentine_couture_atelier'
  | 'valentine_maison_editorial'
  | 'valentine_postage'
  | 'valentine_ribbon_heirloom'
  | 'valentine_airmail_suite'
  | 'valentine_bouquet_showcase'
  | 'valentine_book_flip_folio'
  | 'editorial_cover'
  | 'split_gallery'
  | 'botanical_frame'
  | 'atelier_arch'
  | 'minimal_broadsheet'
  | 'editorial_luxury'
  | 'floral_magazine'
  | 'cinematic_romance'
  | 'typography_overload'
  | 'asymmetric_bloom'
  | 'split_luxury'
  | 'floating_petals'
  | 'grand_bouquet'
  | 'red_obsession'
  | 'modern_botanical'
  | 'minimal_statement'
  | 'art_direction'
  | 'luxury_invitation'
  | 'full_bleed_romance'
  | 'sculptural_bloom';

export type SlideAspectRatio = '4:5' | '9:16' | '1:1';

export type ExportImageFormat = 'png' | 'jpeg' | 'webp' | 'pdf';

export type PricingStyleId =
  | 'editorial_card'
  | 'dark_luxury_tiles'
  | 'ledger_rows'
  | 'badge_grid';

export type NumberingStyleId =
  | 'editorial_serif'
  | 'solid_badge'
  | 'circled_seal'
  | 'roman_numeral'
  | 'minimal_mono';

// Studio Font Families (Expanded Editorial & Modern Collection)
export type StudioFontId =
  | 'timesnewroman'
  | 'cormorant'
  | 'playfair'
  | 'bodoni'
  | 'cinzel'
  | 'fraunces'
  | 'italiana'
  | 'lora'
  | 'baskerville'
  | 'dmsans'
  | 'manrope'
  | 'jakarta'
  | 'outfit';

export type SerifFontType =
  | 'timesnewroman'
  | 'cormorant'
  | 'playfair'
  | 'bodoni'
  | 'cinzel'
  | 'fraunces'
  | 'italiana'
  | 'lora'
  | 'baskerville'
  | 'manrope';

export type SansFontType =
  | 'timesnewroman'
  | 'dmsans'
  | 'manrope'
  | 'jakarta'
  | 'outfit'
  | 'cormorant'
  | 'lora';

export type ScriptFontType = 'greatvibes' | 'allura' | 'pinyon' | 'alexbrush' | 'sacramento';

export type TypographyPresetId =
  | 'times_new_roman_classic'
  | 'luxury_editorial'
  | 'fashion_campaign'
  | 'modern_romance'
  | 'bold_statement'
  | 'premium_classic'
  | 'tuscan_monument'
  | 'warm_atelier'
  | 'vogue_couture'
  | 'poetic_monograph'
  | 'modern_heritage'
  // Legacy preset aliases preserved for existing curated templates
  | 'tuscan_editorial'
  | 'modern_atelier'
  | 'romantic_heirloom';

export interface TypographyPreset {
  id: TypographyPresetId;
  name: string;
  description: string;
  headingFont: StudioFontId;
  bodyFont: StudioFontId;
  serifFont: SerifFontType;
  sansFont: SansFontType;
  scriptFont: ScriptFontType;
  headingWeight: number;
  bodyWeight: number;
  headingItalic?: boolean;
  headingUppercase?: boolean;
  letterSpacingEm?: number;
  lineHeight?: number;
}

export interface BrandColors {
  primarySurface: string;   // Warm ivory / Warm cream
  secondarySurface: string; // Soft card surface
  deepAccent: string;       // Deep burgundy / Richer burgundy
  terracotta: string;       // Warm terracotta / Soft peach
  mutedAccent: string;      // Muted blush / Dusty rose
  metallicAccent: string;   // Subtle antique gold / Muted bronze
  inkPrimary: string;       // High contrast burgundy-espresso ink
  inkMuted: string;         // Readable secondary text
  borderHairline: string;   // Subtle editorial border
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
  softblack: string;
}

export interface TemplateTheme {
  id: TemplateThemeId;
  name: string;
  subtitle: string;
  description: string;
  typographyId: TypographyPresetId;
  colors: BrandColors;
}

export type FloralPhotoId =
  | 'couture_crimson_stone'
  | 'sculptural_burgundy_vase'
  | 'still_life_glass_ribbon'
  | 'romantic_blush_urn'
  | 'all_rose_4bouquet_special'
  | 'roses_crimson_velvet'
  | 'roses_blush_pink'
  | 'roses_ivory_yellow'
  | 'ribbon_babys_breath'
  | 'tulips_lilies'
  | 'roses_blue_white'
  | 'macro_rosebud_awakening'
  | 'florist_hands_wrapping'
  | 'red_obsession_roses'
  | 'grand_hundred_bouquet'
  | 'light_pink_white_roses'
  | 'scattered_crimson_petals'
  | 'bouquet_blush_peony'
  | 'bouquet_crimson_atelier'
  | 'bouquet_crimson_rose'
  | 'bouquet_white_lily';

export interface FloralPhotoAsset {
  id: FloralPhotoId;
  title: string;
  subject: string;
  src: string;
  alt: string;
  tags: string[];
}

export type FloralIllustrationCategory =
  | 'illustrations'
  | 'decorative'
  | 'petals_overlays';

export type FloralIllustrationId =
  | 'crimson_botanical_rose'
  | 'detailed_crimson_rose'
  | 'line_art_rose'
  | 'watercolor_red_rose'
  | 'papercut_rose'
  | 'sculptural_3d_rose'
  | 'delicate_stem'
  | 'illustrated_tulip'
  | 'illustrated_lily'
  | 'babys_breath_sprig'
  | 'corner_ornament'
  | 'rose_petals_scatter'
  | 'blooming_branch'
  | 'botanical_wreath'
  | 'vintage_engraving'
  | 'abstract_flower'
  | 'minimal_outline'
  | 'layered_composition'
  | 'oversized_red_bloom'
  | 'small_leaf_accent'
  | 'ribbon_crest_flourish'
  | 'floating_petal_cascade';

export interface FloralIllustrationAsset {
  id: FloralIllustrationId;
  title: string;
  category: FloralIllustrationCategory;
  description: string;
  tags: string[];
}

export type ArtworkStyleId =
  | 'hand_painted'
  | 'editorial_luxury'
  | 'watercolor'
  | 'gouache'
  | 'sculptural'
  | 'papercut'
  | 'engraving'
  | 'mixed_media';

export interface FloralArtworkAsset {
  id: string;
  title: string;
  floralSubject: string;
  style: ArtworkStyleId;
  styleLabel: string;
  description: string;
  tags: string[];
  /** Either a static image path (from generate_image) or 'procedural' rendered into high-res transparent PNG */
  sourceType: 'studio_png' | 'painted_png' | 'custom_ai';
  rawSrc?: string;
  edgeCutoutTolerance?: number;
  recommendedCoverScale?: number;
}

export type CanvasLayerType = 'photo' | 'artwork' | 'decorative';
export type LayerBlendMode = 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken';
export type TextureBlendMode = 'normal' | 'multiply' | 'overlay' | 'soft-light' | 'screen';

export interface CanvasMediaLayer {
  id: string;
  type: CanvasLayerType;
  assetId: string;
  title: string;
  customDataUrl?: string;
  visible: boolean;
  locked: boolean;
  /** Center position in slide % (0 - 100) */
  x: number;
  y: number;
  /** Width in slide % (15 - 115, allows 40-80%+ hero scale) */
  widthPct: number;
  /** Height aspect or auto */
  rotation: number; // -180 to 180 deg
  opacity: number; // 10 - 100
  flipX: boolean;
  flipY: boolean;
  cropScale: number; // 1.0 - 2.2
  cropX: number; // 0 - 100
  cropY: number; // 0 - 100
  blendMode: LayerBlendMode;
  zDepth: 'below_text' | 'above_text';
  tone?: 'crimson' | 'burgundy' | 'gold' | 'ivory';
}

export interface TextureLayerConfig {
  textureId: string; // 'none' when off
  visible: boolean;
  opacity: number; // 5 - 100
  scale: number; // 40 - 220 (%)
  posX: number; // 0 - 100
  posY: number; // 0 - 100
  blendMode: TextureBlendMode;
}

export interface PhotoPlacement {
  photoId: FloralPhotoId | 'custom';
  customDataUrl?: string;
  scale: number; // 0.8 - 2.0
  posX: number;  // 0 - 100
  posY: number;  // 0 - 100
}

export interface IllustrationPlacement {
  illustrationId: FloralIllustrationId | 'none';
  mode: 'photo_plus_illustration' | 'photo_only' | 'illustration_only';
  scale: number;   // 0.4 - 1.8
  posX: number;    // 0 - 100
  posY: number;    // 0 - 100
  opacity: number; // 15 - 100
  tone: 'crimson' | 'burgundy' | 'gold' | 'ivory';
}

export interface RoseMenuTier {
  id: string;
  stemCount: string;
  colorRule: string;
  price: string; // Empty string "" means awaiting input
}

export interface Slide1Data {
  eyebrow: string;
  headline: string;
  subHeadline: string;
  subheading: string;
  preOrderStart: string;
  preOrderEnd: string;
  ctaText: string;
  footer: string;
}

export interface Slide2Step {
  id: string;
  text: string;
  icon: 'document' | 'clock' | 'percentage' | 'credit' | 'heart' | 'star' | 'info';
}

export interface Slide2Data {
  headline: string;
  subtitle?: string;
  roseTiers?: RoseMenuTier[];
  roseColors?: string[];
  colorNote?: string;
  steps: Slide2Step[];
  footer: string;
}

export interface AddOnItem {
  id: string;
  name: string;
  price: string;
  detail?: string;
}

export interface Slide3Data {
  headline: string;
  subtitle?: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  addOns?: AddOnItem[];
  specialNote?: string;
  footer: string;
}

export interface Slide4Data {
  headline: string;
  subtitle?: string;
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
  subtitle?: string;
  cards?: Slide5Card[];
  items: string[];
  paymentMethods?: string[];
  orderFormLabel?: string;
  footer: string;
}

export interface Slide6Data {
  headline: string;
  subheading?: string;
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  preorderDates?: string;
  ctaLabel?: string;
  footer: string;
}

export interface Slide7DisclaimerData {
  headline: string;
  introParagraphs: string[];
  keyDatesTitle: string;
  keyDates: string[];
  orderRequirementsTitle: string;
  orderRequirements: string[];
  closingNote: string;
  footer: string;
}

export interface CarouselData {
  isValentinesCampaign?: boolean;
  orderFormUrl: string;
  slide1: Slide1Data;
  slide2: Slide2Data;
  slide3: Slide3Data;
  slide4: Slide4Data;
  slide5: Slide5Data;
  slide6: Slide6Data;
  slide7: Slide7DisclaimerData;
}

export type CategoryId = 'valentines_preorder';

export interface TemplateCategory {
  id: CategoryId;
  name: string;
  description: string;
}

export interface CampaignPreset {
  id: string;
  categoryId: CategoryId;
  title: string;
  name: string;
  badge: string;
  description: string;
  themeId: TemplateThemeId;
  layoutArchetype: LayoutArchetypeId;
  typographyId: TypographyPresetId;
  pricingStyle?: PricingStyleId;
  numberingStyle?: NumberingStyleId;
  defaultPhotoId: FloralPhotoId;
  slidePhotos?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7, FloralPhotoId>>;
  data: CarouselData;
}

export type LogoPlacementScope = 'cover_only' | 'cover_and_closing' | 'all_slides' | 'none';

export interface StylePreferences {
  themeId: TemplateThemeId;
  layoutArchetype: LayoutArchetypeId;
  slideLayouts?: Partial<Record<number, LayoutArchetypeId>>;
  typographyPresetId: TypographyPresetId;
  serifFont: SerifFontType;
  sansFont: SansFontType;
  scriptFont: ScriptFontType;
  headingWeight: number;
  bodyWeight: number;
  headingItalic: boolean;
  headingUppercase: boolean;
  letterSpacingEm: number; // -0.04 to 0.25
  lineHeight: number; // 0.9 to 1.6
  pricingStyle: PricingStyleId;
  numberingStyle: NumberingStyleId;
  carouselSlideCount?: 5 | 7;
  logoHeightCqw: number;
  logoPlacement?: LogoPlacementScope;
  showGvMonogramWatermark: boolean;
  showFrameBorder: boolean;
  scrimIntensity: number; // 20 - 85
  slidePhotos: Record<number, PhotoPlacement>;
  slideIllustrations: Record<number, IllustrationPlacement>;
  slideLayers?: Record<number, CanvasMediaLayer[]>;
  slideLogos?: Record<number, string>; // 'grace_bouquet' | 'wreath_main' | 'lily_classic' | 'custom' or direct URL per slide
  textureLayer?: TextureLayerConfig;
  slideTextures?: Record<number, TextureLayerConfig>;
  activeTextureId?: string;
  textureOpacity?: number;
}

export type BrandLogoId = 'grace_bouquet' | 'wreath_main' | 'lily_classic' | 'custom';

export interface BrandLogoOption {
  id: BrandLogoId;
  name: string;
  subtitle: string;
  url: string;
  isMainDefault?: boolean;
}

export interface BrandAssetsState {
  masterLogoUrl: string | null;
  logoFileName: string;
  isDefaultLogo: boolean;
  activeLogoId?: BrandLogoId;
  customLogoUrl?: string | null;
  customLogoName?: string;
}

// Phase 4: Social Media Calendar & Campaign Planner
export type CalendarPlatform =
  | 'Instagram Feed'
  | 'Instagram Stories'
  | 'Instagram Reels'
  | 'TikTok'
  | 'Pinterest'
  | 'Facebook'
  | 'WhatsApp Status';

export type CampaignPostStatus = 'Draft' | 'Ready' | 'Scheduled' | 'Exported';

export interface PlannedCampaignItem {
  id: string;
  campaignGroup: string;
  title: string;
  scheduledDate: string; // YYYY-MM-DD
  platform: CalendarPlatform;
  status: CampaignPostStatus;
  presetId: string;
  layoutArchetype: LayoutArchetypeId;
  headline: string;
  captionDraft: string;
  ctaText: string;
  hashtags: string;
  notes?: string;
}

// Phase 6-9: 40-Second Cinematic Motion Studio
export type MotionAspectRatio = '9:16' | '16:9' | '1:1' | '4:5';

export type MotionSceneTransition =
  | 'iris_bloom'
  | 'petal_curtain'
  | 'light_flash'
  | 'cross_zoom'
  | 'split_wipe'
  | 'velvet_dissolve'
  | 'architectural_slide';

export type MotionTextAnimation =
  | 'editorial_rise'
  | 'kinetic_split'
  | 'letter_glide'
  | 'scale_reveal'
  | 'blur_focus';

export interface MotionSceneConfig {
  id: string;
  sceneNumber: number;
  title: string;
  durationSec: number; // Sum across 7 scenes defaults to exactly 40.0s
  photoId: FloralPhotoId;
  secondaryPhotoId?: FloralPhotoId;
  illustrationId?: FloralIllustrationId;
  kicker: string;
  headline: string;
  subline: string;
  transition: MotionSceneTransition;
  textAnimation: MotionTextAnimation;
  cameraPush: number; // 1.04 - 1.28
  petalDensity: number; // 0 - 30
  lightSweep: boolean;
  backgroundTone: 'burgundy_shadow' | 'crimson_velvet' | 'tuscan_terracotta' | 'ivory_finale';
  showLogoReveal?: boolean;
}

export type MotionAudioMode = 'synthesized' | 'uploaded' | 'none';

export type MotionAudioStyleId =
  | 'emotional_piano_sfx'
  | 'velvet_piano_chill'
  | 'cinematic_rose_strings';

export interface MotionAudioConfig {
  mode: MotionAudioMode;
  audioStyle?: MotionAudioStyleId;
  uploadedAudioUrl: string | null;
  uploadedAudioName: string;
  musicVolume: number; // 0 - 1
  sfxVolume: number;   // 0 - 1
}

export interface MotionCampaignConfig {
  title: string;
  aspectRatio: MotionAspectRatio;
  fps: 24 | 30 | 60;
  scenes: MotionSceneConfig[];
  audio: MotionAudioConfig;
}
