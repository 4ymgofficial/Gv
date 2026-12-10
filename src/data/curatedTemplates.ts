import {
  CampaignPreset,
  CategoryId,
  LayoutArchetypeId,
  TemplateCategory,
} from '../types';
import { VALENTINES_CURATED_PRESETS } from './valentinesCampaign';

export type LayoutFamilyId = 'all' | 'valentines_master';

export const LAYOUT_FAMILY_LABELS: { id: LayoutFamilyId; label: string }[] = [
  { id: 'all', label: 'All Master Directions' },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    id: 'valentines_preorder',
    name: "Valentine's Day 2027 Preorder Collection",
    description:
      '10 distinct master visual directions crafted exclusively for Grace & Vine Floral Valentine preorders (Jan 3–31, 2027).',
  },
];

export const CORE_MASTER_ARCHETYPE_IDS: LayoutArchetypeId[] = [
  'val_01_couture_campaign',
  'val_02_botanical_arthouse',
  'val_03_crimson_editorial',
  'val_04_modern_minimalist',
  'val_05_romantic_garden',
  'val_06_sculptural_floral',
  'val_07_art_magazine',
  'val_08_tuscan_sunset',
  'val_09_still_life_atelier',
  'val_10_statement_collection',
];

export type ValentineMasterArchetypeId =
  | 'val_01_couture_campaign'
  | 'val_02_botanical_arthouse'
  | 'val_03_crimson_editorial'
  | 'val_04_modern_minimalist'
  | 'val_05_romantic_garden'
  | 'val_06_sculptural_floral'
  | 'val_07_art_magazine'
  | 'val_08_tuscan_sunset'
  | 'val_09_still_life_atelier'
  | 'val_10_statement_collection';

const LEGACY_ARCHETYPE_ALIAS: Record<string, ValentineMasterArchetypeId> = {
  valentine_couture_atelier: 'val_01_couture_campaign',
  editorial_luxury: 'val_01_couture_campaign',
  luxury_invitation: 'val_01_couture_campaign',
  valentine_book_flip_folio: 'val_02_botanical_arthouse',
  modern_botanical: 'val_02_botanical_arthouse',
  botanical_frame: 'val_02_botanical_arthouse',
  red_obsession: 'val_03_crimson_editorial',
  cinematic_romance: 'val_03_crimson_editorial',
  editorial_cover: 'val_03_crimson_editorial',
  full_bleed_romance: 'val_03_crimson_editorial',
  floating_petals: 'val_03_crimson_editorial',
  minimal_statement: 'val_04_modern_minimalist',
  minimal_broadsheet: 'val_04_modern_minimalist',
  asymmetric_bloom: 'val_04_modern_minimalist',
  valentine_ribbon_heirloom: 'val_05_romantic_garden',
  valentine_postage: 'val_05_romantic_garden',
  valentine_airmail_suite: 'val_05_romantic_garden',
  sculptural_bloom: 'val_06_sculptural_floral',
  atelier_arch: 'val_06_sculptural_floral',
  floral_magazine: 'val_07_art_magazine',
  art_direction: 'val_07_art_magazine',
  valentine_maison_editorial: 'val_08_tuscan_sunset',
  split_luxury: 'val_08_tuscan_sunset',
  split_gallery: 'val_08_tuscan_sunset',
  valentine_bouquet_showcase: 'val_09_still_life_atelier',
  typography_overload: 'val_10_statement_collection',
  grand_bouquet: 'val_10_statement_collection',
};

export function resolveMasterValentineArchetypeId(
  archetypeId?: LayoutArchetypeId | string
): ValentineMasterArchetypeId {
  if (
    archetypeId &&
    CORE_MASTER_ARCHETYPE_IDS.includes(archetypeId as LayoutArchetypeId)
  ) {
    return archetypeId as ValentineMasterArchetypeId;
  }
  if (archetypeId && archetypeId in LEGACY_ARCHETYPE_ALIAS) {
    return LEGACY_ARCHETYPE_ALIAS[archetypeId];
  }
  return 'val_01_couture_campaign';
}

export const ARCHETYPE_FAMILY_MAP: Record<LayoutArchetypeId, LayoutFamilyId> = {
  val_01_couture_campaign: 'valentines_master',
  val_02_botanical_arthouse: 'valentines_master',
  val_03_crimson_editorial: 'valentines_master',
  val_04_modern_minimalist: 'valentines_master',
  val_05_romantic_garden: 'valentines_master',
  val_06_sculptural_floral: 'valentines_master',
  val_07_art_magazine: 'valentines_master',
  val_08_tuscan_sunset: 'valentines_master',
  val_09_still_life_atelier: 'valentines_master',
  val_10_statement_collection: 'valentines_master',
  valentine_couture_atelier: 'valentines_master',
  valentine_maison_editorial: 'valentines_master',
  valentine_book_flip_folio: 'valentines_master',
  valentine_postage: 'valentines_master',
  valentine_ribbon_heirloom: 'valentines_master',
  valentine_airmail_suite: 'valentines_master',
  valentine_bouquet_showcase: 'valentines_master',
  editorial_luxury: 'valentines_master',
  editorial_cover: 'valentines_master',
  floral_magazine: 'valentines_master',
  cinematic_romance: 'valentines_master',
  typography_overload: 'valentines_master',
  asymmetric_bloom: 'valentines_master',
  split_luxury: 'valentines_master',
  split_gallery: 'valentines_master',
  floating_petals: 'valentines_master',
  grand_bouquet: 'valentines_master',
  red_obsession: 'valentines_master',
  modern_botanical: 'valentines_master',
  minimal_statement: 'valentines_master',
  art_direction: 'valentines_master',
  luxury_invitation: 'valentines_master',
  full_bleed_romance: 'valentines_master',
  sculptural_bloom: 'valentines_master',
  botanical_frame: 'valentines_master',
  atelier_arch: 'valentines_master',
  minimal_broadsheet: 'valentines_master',
};

const MASTER_ARCHETYPE_DETAILS: Record<
  ValentineMasterArchetypeId,
  { name: string; direction: string; summary: string; isNew?: boolean }
> = {
  val_01_couture_campaign: {
    name: '01 · The Couture Campaign',
    direction: 'Fashion-House Editorial',
    summary:
      'Oversized timeless typography, deep burgundy velvet framing, warm ivory & antique gold accents.',
    isNew: true,
  },
  val_02_botanical_arthouse: {
    name: '02 · The Botanical Art House',
    direction: 'Painterly Gallery Plates',
    summary:
      'Large hand-painted gouache, watercolor & engraved floral art pieces treated as centerpiece works.',
    isNew: true,
  },
  val_03_crimson_editorial: {
    name: '03 · The Crimson Editorial',
    direction: 'Chiaroscuro Rose Study',
    summary:
      'Full-bleed dark crimson velvet rose photography paired with confident ivory editorial headlines.',
    isNew: true,
  },
  val_04_modern_minimalist: {
    name: '04 · The Modern Minimalist',
    direction: 'Quiet Architectural Luxury',
    summary:
      'Generous negative space, razor-crisp hairline rules, and effortlessly scannable stem hierarchy.',
    isNew: true,
  },
  val_05_romantic_garden: {
    name: '05 · The Romantic Garden',
    direction: 'Heirloom Blush & Cream',
    summary:
      'Soft blush garden-rose photography framed inside serene sunlit arches and gentle dusty-rose surfaces.',
    isNew: true,
  },
  val_06_sculptural_floral: {
    name: '06 · The Sculptural Floral',
    direction: 'Off-Grid Architectural Form',
    summary:
      'Dramatic travertine stone vessels, asymmetrical block composition, and bold directional shadows.',
    isNew: true,
  },
  val_07_art_magazine: {
    name: '07 · The Art Magazine',
    direction: 'Independent Print Issue',
    summary:
      'Masthead rules, asymmetrical magazine columns, dual photo plates, and typographic figure indices.',
    isNew: true,
  },
  val_08_tuscan_sunset: {
    name: '08 · The Tuscan Sunset',
    direction: 'Sunlit Peach Color-Block',
    summary:
      'Theme B color blocking pairing soft peach, dusty rose, warm cream, and rich sunset burgundy.',
    isNew: true,
  },
  val_09_still_life_atelier: {
    name: '09 · The Still-Life Atelier',
    direction: 'Workbench Material Craft',
    summary:
      'Tactile linen wrap, ribbed glass vessels, florist shears, and trailing ribbons telling an artisan story.',
    isNew: true,
  },
  val_10_statement_collection: {
    name: '10 · The Statement Collection',
    direction: 'Monumental Flagship Identity',
    summary:
      'Commanding edge-to-edge display typography anchored by lush 100-rose statement bouquets.',
    isNew: true,
  },
};

export const LAYOUT_ARCHETYPE_LABELS: Record<
  LayoutArchetypeId,
  { name: string; direction: string; summary: string; isNew?: boolean }
> = new Proxy({} as Record<LayoutArchetypeId, { name: string; direction: string; summary: string; isNew?: boolean }>, {
  get(_target, prop: string) {
    const resolved = resolveMasterValentineArchetypeId(prop);
    return MASTER_ARCHETYPE_DETAILS[resolved];
  },
  ownKeys() {
    return CORE_MASTER_ARCHETYPE_IDS;
  },
  getOwnPropertyDescriptor(_target, prop: string) {
    if (typeof prop === 'string') {
      const resolved = resolveMasterValentineArchetypeId(prop);
      return {
        enumerable: true,
        configurable: true,
        value: MASTER_ARCHETYPE_DETAILS[resolved],
      };
    }
    return undefined;
  },
});

export const VALENTINES_PRESETS: CampaignPreset[] = VALENTINES_CURATED_PRESETS;
export const CURATED_CATEGORY_PRESETS: CampaignPreset[] = VALENTINES_CURATED_PRESETS;
export const ALL_TEMPLATES: CampaignPreset[] = VALENTINES_CURATED_PRESETS;

export function getTemplatesByCategory(_categoryId: CategoryId): CampaignPreset[] {
  return VALENTINES_CURATED_PRESETS;
}
