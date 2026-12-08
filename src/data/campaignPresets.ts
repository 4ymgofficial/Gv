import { CampaignPreset, CarouselData, TemplateThemeId, TypographyPresetId } from '../types';
import { PRESSED_ROSE_SPECS } from './campaignPacks/pressedRosePack';
import { SAGE_MINIMALIST_SPECS } from './campaignPacks/sageMinimalistPack';
import { TERRACOTTA_LEAF_SPECS } from './campaignPacks/terracottaLeafPack';
import { CHARCOAL_INK_SPECS } from './campaignPacks/charcoalInkPack';
import { VELVET_BERRY_SPECS } from './campaignPacks/velvetBerryPack';

export type BadgeCategory =
  | 'Weekly Quote'
  | 'Holiday Special'
  | 'New Drop'
  | 'Floriography'
  | 'Flora Care'
  | 'Wedding & Atelier'
  | 'Birthday Special'
  | 'Romantic Date';

export interface PresetSpec {
  id: string;
  title: string;
  name: string;
  badge: BadgeCategory;
  description: string;
  themeId: TemplateThemeId;
  typographyId?: TypographyPresetId;
  h1: string;
  sub1: string;
  tag: string;
  stepHead: string;
  stepList: string[];
  lTitle: string;
  lItems: string[];
  rTitle: string;
  rItems: string[];
  chkHead: string;
  chkItems: string[];
  cardsHead: string;
  cardsList: { icon: string; title: string; desc: string }[];
  ctaHead: string;
  lCtaTitle: string;
  lCtaItems: string[];
  rCtaTitle: string;
  rCtaItems: string[];
}

const TYPOGRAPHIES: Record<TemplateThemeId, TypographyPresetId[]> = {
  pressed_rose: ['romantic_blush', 'parisian_chic', 'classic_editorial', 'soft_dreamer'],
  sage_minimalist: ['minimalist_organic', 'botanical_elegance', 'organic_earthy', 'artisan_studio'],
  terracotta_leaf: ['botanical_elegance', 'vintage_renaissance', 'italian_riviera', 'heritage_script'],
  charcoal_ink: ['high_fashion', 'modern_luxury', 'golden_age', 'regal_dynasty'],
  velvet_berry: ['velvet_romance', 'regal_dynasty', 'modern_luxury', 'french_bistro'],
};

function specToCampaignPreset(spec: PresetSpec, idx: number): CampaignPreset {
  const typoList = TYPOGRAPHIES[spec.themeId] || ['classic_editorial'];
  return {
    id: spec.id,
    title: spec.title,
    name: spec.name,
    badge: spec.badge,
    description: spec.description,
    themeId: spec.themeId,
    typographyId: spec.typographyId || typoList[idx % typoList.length],
    data: {
      slide1: {
        headline: spec.h1,
        subheading: spec.sub1,
        preOrderStart: spec.tag,
        preOrderEnd: 'GV Atelier Studio',
        footer: '@gvfloral',
      },
      slide2: {
        headline: spec.stepHead,
        steps: spec.stepList.map((t, sIdx) => ({
          id: `${sIdx + 1}`,
          text: t,
          icon: ['heart', 'star', 'info', 'clock', 'credit'][sIdx % 5] as any,
        })),
        footer: '@gvfloral',
      },
      slide3: {
        headline: 'Curated Selections',
        leftTitle: spec.lTitle,
        leftItems: spec.lItems,
        rightTitle: spec.rTitle,
        rightItems: spec.rItems,
        footer: '@gvfloral',
      },
      slide4: {
        headline: spec.chkHead,
        items: spec.chkItems,
        footer: '@gvfloral',
      },
      slide5: {
        headline: spec.cardsHead,
        cards: spec.cardsList,
        items: spec.cardsList.map((c) => c.title),
        footer: '@gvfloral',
      },
      slide6: {
        headline: spec.ctaHead,
        leftTitle: spec.lCtaTitle,
        leftItems: spec.lCtaItems,
        rightTitle: spec.rCtaTitle,
        rightItems: spec.rCtaItems,
        footer: '@gvfloral • Order Link in Bio',
      },
    },
  };
}

export {
  PRESSED_ROSE_SPECS,
  SAGE_MINIMALIST_SPECS,
  TERRACOTTA_LEAF_SPECS,
  CHARCOAL_INK_SPECS,
  VELVET_BERRY_SPECS,
};

export function generateAllCampaignPresets(): CampaignPreset[] {
  const allSpecs: PresetSpec[] = [
    ...PRESSED_ROSE_SPECS,
    ...SAGE_MINIMALIST_SPECS,
    ...TERRACOTTA_LEAF_SPECS,
    ...CHARCOAL_INK_SPECS,
    ...VELVET_BERRY_SPECS,
  ];

  return allSpecs.map((spec, idx) => specToCampaignPreset(spec, idx));
}

export const CAMPAIGN_PRESETS: CampaignPreset[] = generateAllCampaignPresets();

export function getPresetById(id: string): CampaignPreset | undefined {
  return CAMPAIGN_PRESETS.find((preset) => preset.id === id);
}
