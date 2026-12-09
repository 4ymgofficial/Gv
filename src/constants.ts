import {
  BRAND_THEMES,
  DEFAULT_STYLE_PREFERENCES,
  STUDIO_FONT_FAMILIES,
  TUSCAN_TERRACOTTA_COLORS,
  TYPOGRAPHY_PRESETS,
  VALENTINE_ATELIER_COLORS,
  resolveFontCss,
  resolveTypographyPreset,
} from './brand/brandSystem';
import {
  ALL_TEMPLATES,
  CURATED_CATEGORY_PRESETS,
  LAYOUT_ARCHETYPE_LABELS,
  TEMPLATE_CATEGORIES,
  VALENTINES_PRESETS,
  getTemplatesByCategory,
} from './data/curatedTemplates';
import { createValentinesCarouselData } from './data/valentinesCampaign';
import { FLORAL_PHOTOS, FLORAL_PHOTO_LIST, getFloralPhoto } from './data/floralPhotos';
import { FLORAL_ILLUSTRATIONS } from './data/floralIllustrations';

export {
  ALL_TEMPLATES,
  BRAND_THEMES,
  CURATED_CATEGORY_PRESETS,
  DEFAULT_STYLE_PREFERENCES,
  FLORAL_ILLUSTRATIONS,
  FLORAL_PHOTOS,
  FLORAL_PHOTO_LIST,
  LAYOUT_ARCHETYPE_LABELS,
  STUDIO_FONT_FAMILIES,
  TEMPLATE_CATEGORIES,
  TUSCAN_TERRACOTTA_COLORS,
  TYPOGRAPHY_PRESETS,
  VALENTINE_ATELIER_COLORS,
  VALENTINES_PRESETS,
  getFloralPhoto,
  getTemplatesByCategory,
  resolveFontCss,
  resolveTypographyPreset,
};

export const DEFAULT_BRAND_COLORS = VALENTINE_ATELIER_COLORS;
export const DEFAULT_CAROUSEL_DATA = createValentinesCarouselData();
export const TEMPLATE_THEMES = BRAND_THEMES;
export const CAMPAIGN_PRESETS = ALL_TEMPLATES;
