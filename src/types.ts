export type TemplateThemeId = 'tuscan_terracotta' | 'tuscan_sunset';

export type LayoutArchetypeId =
  // Original 5 curated layouts
  | 'editorial_cover'
  | 'split_gallery'
  | 'botanical_frame'
  | 'atelier_arch'
  | 'minimal_broadsheet'
  // Phase 1: 15 new art-directed cover compositions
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

// Five Studio Font Families (Phase 2)
export type StudioFontId = 'cormorant' | 'playfair' | 'bodoni' | 'dmsans' | 'manrope';
export type SerifFontType = 'cormorant' | 'playfair' | 'bodoni' | 'manrope';
export type SansFontType = 'dmsans' | 'manrope' | 'cormorant';
export type ScriptFontType = 'greatvibes' | 'allura' | 'pinyon';

export type TypographyPresetId =
  | 'luxury_editorial'
  | 'fashion_campaign'
  | 'modern_romance'
  | 'bold_statement'
  | 'premium_classic'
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
  | 'scattered_crimson_petals';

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

export type CategoryId =
  | 'valentines_preorder'
  | 'birthday_special'
  | 'romantic_date'
  | 'wedding_atelier'
  | 'weekly_quote'
  | 'holiday_special'
  | 'new_drop'
  | 'floriography'
  | 'flora_care';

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
  defaultPhotoId: FloralPhotoId;
  slidePhotos?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7, FloralPhotoId>>;
  data: CarouselData;
}

export interface StylePreferences {
  themeId: TemplateThemeId;
  layoutArchetype: LayoutArchetypeId;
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
  logoHeightCqw: number;
  showGvMonogramWatermark: boolean;
  showFrameBorder: boolean;
  scrimIntensity: number; // 20 - 85
  slidePhotos: Record<number, PhotoPlacement>;
  slideIllustrations: Record<number, IllustrationPlacement>;
  activeTextureId?: string;
  textureOpacity?: number;
}

export interface BrandAssetsState {
  masterLogoUrl: string | null;
  logoFileName: string;
  isDefaultLogo: boolean;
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

export interface MotionAudioConfig {
  mode: MotionAudioMode;
  uploadedAudioUrl: string | null;
  uploadedAudioName: string;
  musicVolume: number; // 0 - 1
  sfxVolume: number;   // 0 - 1
}

export interface MotionCampaignConfig {
  title: string;
  aspectRatio: MotionAspectRatio;
  fps: 30 | 60;
  scenes: MotionSceneConfig[];
  audio: MotionAudioConfig;
}
