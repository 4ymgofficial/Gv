import {
  CampaignPreset,
  CarouselData,
  CategoryId,
  FloralPhotoId,
  LayoutArchetypeId,
  TemplateCategory,
  TemplateThemeId,
  TypographyPresetId,
} from '../types';
import {
  VALENTINES_CURATED_PRESETS,
  VALENTINES_SLIDE_7_DISCLAIMER,
  createValentinesCarouselData,
} from './valentinesCampaign';

export type LayoutFamilyId =
  | 'all'
  | 'editorial'
  | 'botanical'
  | 'asymmetric'
  | 'split'
  | 'typography'
  | 'cinematic'
  | 'stationery';

export const LAYOUT_FAMILY_LABELS: { id: LayoutFamilyId; label: string }[] = [
  { id: 'all', label: 'All Layouts' },
  { id: 'editorial', label: 'Full-Bleed Editorial' },
  { id: 'stationery', label: 'Stationery & Postage' },
  { id: 'botanical', label: 'Oversized Botanical' },
  { id: 'asymmetric', label: 'Asymmetric Magazine' },
  { id: 'split', label: 'Luxury Split' },
  { id: 'typography', label: 'Typography-Led' },
  { id: 'cinematic', label: 'Cinematic Floral' },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    id: 'valentines_preorder',
    name: "Valentine's Campaigns",
    description:
      '5 curated 7-slide Valentine 2027 preorder editions (Jan 3–31, 2027) with 25–200 rose tiers & Times New Roman.',
  },
  {
    id: 'birthday_special',
    name: 'Birthday Flowers',
    description: 'Milestone celebrations, garden rose hatboxes, and thoughtful birthday gifting.',
  },
  {
    id: 'romantic_date',
    name: 'Romantic Gifting',
    description: 'Intimate rose bouquets, anniversary surprises, and handwritten sentiment notes.',
  },
  {
    id: 'wedding_atelier',
    name: 'Wedding & Events',
    description: 'Bridal bouquets, ceremony florals, and bespoke private consultations.',
  },
  {
    id: 'new_drop',
    name: 'New Floral Arrivals',
    description: 'Fresh grower arrivals featuring French tulips, oriental lilies, and rare roses.',
  },
  {
    id: 'holiday_special',
    name: 'Flower Menus & Pricing',
    description: 'Structured stem menus, 25–200 rose ledgers, and seasonal bouquet drops.',
  },
  {
    id: 'flora_care',
    name: 'Floral Education & Care',
    description: 'Floriography notes, rose symbolism, and studio longevity rituals.',
  },
  {
    id: 'weekly_quote',
    name: 'Seasonal Promotions',
    description: 'Editorial reflections on seasonal blooms, studio dispatches, and limited offers.',
  },
];

export const CORE_MASTER_ARCHETYPE_IDS: LayoutArchetypeId[] = [
  'valentine_couture_atelier',
  'valentine_maison_editorial',
  'valentine_book_flip_folio',
  'valentine_postage',
  'editorial_luxury',
  'floral_magazine',
  'cinematic_romance',
  'typography_overload',
  'asymmetric_bloom',
  'split_luxury',
  'grand_bouquet',
  'modern_botanical',
  'art_direction',
  'luxury_invitation',
  'sculptural_bloom',
];

export const ARCHETYPE_FAMILY_MAP: Record<LayoutArchetypeId, LayoutFamilyId> = {
  valentine_couture_atelier: 'stationery',
  valentine_maison_editorial: 'split',
  valentine_book_flip_folio: 'stationery',
  valentine_postage: 'stationery',
  valentine_ribbon_heirloom: 'stationery',
  valentine_airmail_suite: 'stationery',
  valentine_bouquet_showcase: 'botanical',
  editorial_luxury: 'editorial',
  editorial_cover: 'editorial',
  floral_magazine: 'asymmetric',
  cinematic_romance: 'cinematic',
  typography_overload: 'typography',
  asymmetric_bloom: 'asymmetric',
  split_luxury: 'split',
  split_gallery: 'split',
  floating_petals: 'cinematic',
  grand_bouquet: 'botanical',
  red_obsession: 'cinematic',
  modern_botanical: 'botanical',
  minimal_statement: 'typography',
  art_direction: 'asymmetric',
  luxury_invitation: 'stationery',
  full_bleed_romance: 'editorial',
  sculptural_bloom: 'botanical',
  botanical_frame: 'botanical',
  atelier_arch: 'asymmetric',
  minimal_broadsheet: 'typography',
};

export const LAYOUT_ARCHETYPE_LABELS: Record<
  LayoutArchetypeId,
  { name: string; direction: string; summary: string; isNew?: boolean }
> = {
  valentine_couture_atelier: {
    name: '01 · Couture Velvet Cameo',
    direction: 'Luxury Stationery Suite',
    summary:
      'Jewel burgundy silk stripes, antique gold filigree arch framing a satin-ribboned bouquet cameo & scalloped ledger.',
    isNew: true,
  },
  valentine_maison_editorial: {
    name: '02 · Maison Split Folio',
    direction: 'Asymmetric Split & Seal',
    summary:
      'Deep burgundy editorial menu panel paired with an arched rose gallery, postage stamp & embossed 02·14 wax seal.',
    isNew: true,
  },
  valentine_book_flip_folio: {
    name: '03 · French Book Flip Folio',
    direction: 'Open Hardcover Lookbook',
    summary:
      'Open art book folio with center spine gutter, gold foil page rims, satin bookmark & tipped-in rose photography.',
    isNew: true,
  },
  valentine_postage: {
    name: '04 · Love-Letter Postage',
    direction: 'Scalloped Stamp Stationery',
    summary:
      'Painterly striped backdrop, ribbon-tied heart locket cameo & perforated cream postage parchment.',
    isNew: true,
  },
  editorial_luxury: {
    name: '05 · Full-Bleed Floral Editorial',
    direction: 'High-Contrast Display',
    summary:
      'Commanding display typography anchored with generous negative space above dramatic rose photography.',
  },
  floral_magazine: {
    name: '06 · Couture Magazine Cover',
    direction: 'Asymmetric Editorial',
    summary:
      'Magazine-cover masthead, ruled column headers, and tailored portrait floral framing.',
  },
  cinematic_romance: {
    name: '07 · Cinematic Floral Chiaroscuro',
    direction: 'Moody Vignette',
    summary:
      'Deep dusk burgundy atmosphere with glowing crimson bloom focus and antique gold accents.',
  },
  typography_overload: {
    name: '08 · Typography-Led Broadsheet',
    direction: 'Poster Typographic Stack',
    summary:
      'Monumental multi-weight headline blocks tightly framing a sculptural bouquet inset.',
  },
  asymmetric_bloom: {
    name: '09 · Asymmetric Negative Space',
    direction: 'Curated Gallery Grid',
    summary:
      'Offset lower-right bouquet framing balanced against disciplined warm ivory editorial whitespace.',
  },
  split_luxury: {
    name: '10 · Luxury 50/50 Split',
    direction: 'Structured Split',
    summary:
      'Deep burgundy vertical spine column paired against full-height botanical photography.',
  },
  grand_bouquet: {
    name: '11 · Oversized Botanical Centerpiece',
    direction: 'Statement Rose Scale',
    summary:
      'Oversized 100-stem luxury dome centerpiece crowned by an ivory editorial footer band.',
  },
  modern_botanical: {
    name: '12 · Mixed-Media Botanical',
    direction: 'Photo + Botanical Art',
    summary:
      'Dual-medium composition uniting studio rose photography with fine line-art botany.',
  },
  art_direction: {
    name: '13 · Museum Plate Collage',
    direction: 'Gallery Archive Plates',
    summary:
      'Staggered dual-frame photography plates with numbered editorial caption indices.',
  },
  luxury_invitation: {
    name: '14 · Heirloom Double-Rule Stationery',
    direction: 'Formal Invitation Suite',
    summary:
      'Fine double-bordered ivory stationery card crowned by the antique gold GV seal.',
  },
  sculptural_bloom: {
    name: '15 · Sculptural Architectural Plaque',
    direction: 'Elevated Stepped Depth',
    summary:
      'Layered sculptural arch and floating parchment card with terracotta offset depth.',
  },
  // Legacy compatibility labels (preserved internally for old saved data)
  valentine_ribbon_heirloom: {
    name: 'Crimson Ribbon Heirloom',
    direction: 'Stationery Mat',
    summary: 'Deep velvet mat frame paired with antique gold filigree and embossed seal.',
  },
  valentine_airmail_suite: {
    name: 'Gingham Airmail Suite',
    direction: 'Par Avion',
    summary: 'Gingham stationery mat with diagonal trim and perforated cream card.',
  },
  valentine_bouquet_showcase: {
    name: '4-Corner Rose Showcase',
    direction: 'Wrapped Bouquet Corners',
    summary: 'Striped crimson backdrop framed by corner luxury wrapped rose bouquets.',
  },
  editorial_cover: {
    name: 'Editorial Cover',
    direction: 'Classic Hero Scrim',
    summary: 'Full-frame rose photography with balanced bottom gradient scrim.',
  },
  split_gallery: {
    name: 'Split Gallery',
    direction: 'Studio Catalog Split',
    summary: 'Balanced 50/50 split placing floral photography beside structured copy.',
  },
  botanical_frame: {
    name: 'Botanical Frame',
    direction: 'Parchment Center Frame',
    summary: 'Bordered parchment card layered gently over warm floral imagery.',
  },
  atelier_arch: {
    name: 'Atelier Arch',
    direction: 'Tuscan Arch Window',
    summary: 'Sculpted Tuscan arch photo window balanced with hairline typography.',
  },
  minimal_broadsheet: {
    name: 'Minimal Broadsheet',
    direction: 'Wide Print Margin',
    summary: 'Wide typographic margin lead with horizontal photo inset.',
  },
  floating_petals: {
    name: 'Floating Petals',
    direction: 'Atmospheric Layers',
    summary: 'Layered floral photography complemented by drifted petal details.',
  },
  red_obsession: {
    name: 'Crimson Tonal Wall',
    direction: 'Crimson-on-Crimson',
    summary: 'Deep crimson rose macro backdrop paired with warm ivory display type.',
  },
  minimal_statement: {
    name: 'Minimal Statement',
    direction: 'Ultra-Restrained Hero',
    summary: 'Commanding wide-tracked headline with quiet square bloom study.',
  },
  full_bleed_romance: {
    name: 'Full-Bleed Romance',
    direction: 'Edge-to-Edge Softness',
    summary: 'Borderless petal photography behind translucent scrim.',
  },
};

export interface CuratedTemplateBlueprint {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  themeId: TemplateThemeId;
  layoutArchetype: LayoutArchetypeId;
  typographyId: TypographyPresetId;
  defaultPhotoId: FloralPhotoId;
  slidePhotos?: Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7, FloralPhotoId>>;
  includeRoseMenu?: boolean;
  slide1: {
    eyebrow: string;
    headline: string;
    subheading: string;
    dateWindow: string;
    ctaText: string;
  };
  slide2Headline: string;
  slide2Steps: string[];
  slide3Headline: string;
  slide3LeftTitle: string;
  slide3LeftItems: string[];
  slide3RightTitle: string;
  slide3RightItems: string[];
  slide4Headline: string;
  slide4Items: string[];
  slide5Headline: string;
  slide5Cards: { title: string; desc: string }[];
  slide6Headline: string;
  slide6Subheading: string;
  slide6LeftTitle: string;
  slide6LeftItems: string[];
  slide6RightTitle: string;
  slide6RightItems: string[];
}

function buildCarouselDataFromBlueprint(bp: CuratedTemplateBlueprint): CarouselData {
  const baseVal = createValentinesCarouselData();
  return {
    isValentinesCampaign: Boolean(bp.includeRoseMenu),
    orderFormUrl: '',
    slide1: {
      eyebrow: bp.slide1.eyebrow,
      headline: bp.slide1.headline,
      subHeadline: bp.name,
      subheading: bp.slide1.subheading,
      preOrderStart: bp.slide1.dateWindow,
      preOrderEnd: 'Grace & Vine Floral',
      ctaText: bp.slide1.ctaText,
      footer: '@gvfloral',
    },
    slide2: bp.includeRoseMenu
      ? {
          ...baseVal.slide2,
          headline: bp.slide2Headline,
        }
      : {
          headline: bp.slide2Headline,
          steps: bp.slide2Steps.map((text, idx) => ({
            id: `s2_${idx}`,
            text,
            icon: (['document', 'clock', 'percentage', 'credit', 'heart'][idx % 5] as any),
          })),
          footer: '@gvfloral',
        },
    slide3: {
      headline: bp.slide3Headline,
      leftTitle: bp.slide3LeftTitle,
      leftItems: bp.slide3LeftItems,
      rightTitle: bp.slide3RightTitle,
      rightItems: bp.slide3RightItems,
      addOns: [
        { id: 'ribbon', name: 'Personalized ribbon', price: '$10' },
        { id: 'babys_breath', name: "Baby's breath letters or numbers", price: '$15 each' },
      ],
      specialNote: 'Complimentary personalized ribbon on bouquets of 50 roses or more.',
      footer: '@gvfloral',
    },
    slide4: {
      headline: bp.slide4Headline,
      items: bp.slide4Items,
      footer: '@gvfloral',
    },
    slide5: {
      headline: bp.slide5Headline,
      cards: bp.slide5Cards,
      items: bp.slide5Cards.map((c) => `${c.title}: ${c.desc}`),
      paymentMethods: ['Zelle', 'Cash App', 'Venmo', 'Apple Pay'],
      footer: '@gvfloral',
    },
    slide6: {
      headline: bp.slide6Headline,
      subheading: bp.slide6Subheading,
      leftTitle: bp.slide6LeftTitle,
      leftItems: bp.slide6LeftItems,
      rightTitle: bp.slide6RightTitle,
      rightItems: bp.slide6RightItems,
      preorderDates: bp.slide1.dateWindow,
      ctaLabel: bp.slide1.ctaText,
      footer: '@gvfloral',
    },
    slide7: { ...VALENTINES_SLIDE_7_DISCLAIMER },
  };
}

export function registerCategoryTemplates(
  blueprints: CuratedTemplateBlueprint[]
): CampaignPreset[] {
  return blueprints.map((bp) => {
    const cat = TEMPLATE_CATEGORIES.find((c) => c.id === bp.categoryId);
    return {
      id: bp.id,
      categoryId: bp.categoryId,
      title: `${cat?.name || bp.categoryId}: ${bp.name}`,
      name: bp.name,
      badge: cat?.name || bp.categoryId,
      description: bp.description,
      themeId: bp.themeId,
      layoutArchetype: bp.layoutArchetype,
      typographyId: bp.typographyId,
      pricingStyle: bp.includeRoseMenu ? 'ledger_rows' : 'editorial_card',
      defaultPhotoId: bp.defaultPhotoId,
      slidePhotos: bp.slidePhotos,
      data: buildCarouselDataFromBlueprint(bp),
    };
  });
}

/**
 * 11 Genuinely Distinct Category Master Designs (+ 5 Valentine Flagships = 16 Total Curated Master Designs).
 * Zero duplicated cards wearing different colours.
 */
const CURATED_BLUEPRINTS: CuratedTemplateBlueprint[] = [
  // BIRTHDAY FLOWERS (2)
  {
    id: 'bday_01_crimson_cover',
    categoryId: 'birthday_special',
    name: 'Editorial Issue Birthday Folio',
    description:
      'High-fashion floral magazine cover showcasing wrapped blush & crimson celebration bouquets.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'floral_magazine',
    typographyId: 'luxury_editorial',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'roses_blush_pink',
      3: 'ribbon_babys_breath',
      4: 'florist_hands_wrapping',
      5: 'roses_ivory_yellow',
      6: 'grand_hundred_bouquet',
      7: 'light_pink_white_roses',
    },
    slide1: {
      eyebrow: 'BIRTHDAY FLOWERS',
      headline: 'Celebrate in Full Bloom',
      subheading: 'Hand-tied garden roses crafted for milestone birthdays.',
      dateWindow: 'Custom Preorders Open',
      ctaText: 'Reserve a Birthday Bouquet',
    },
    slide2Headline: 'Ordering Guide',
    slide2Steps: [
      'Select your preferred rose colour palette and bouquet stem count (25–200 stems).',
      'Complete the studio order form to lock your celebration date.',
      'Receive an invoice within 24 hours of submission.',
      'A 50% nonrefundable deposit confirms every booking.',
    ],
    slide3Headline: 'Personalization Options',
    slide3LeftTitle: 'Rose Palette',
    slide3LeftItems: ['Red, Pink & Light Pink', 'Yellow, White & Blue'],
    slide3RightTitle: 'Custom Finishes',
    slide3RightItems: [
      'Personalized ribbon — $10 (free on 50+ roses)',
      "Baby's breath letters or numbers — $15 each",
    ],
    slide4Headline: 'Pickup & Delivery',
    slide4Items: [
      '50% nonrefundable deposit required to confirm order.',
      'Complimentary studio pickup.',
      'Delivery available at an additional cost.',
      'Limited studio capacity each week.',
    ],
    slide5Headline: 'Payment & Care',
    slide5Cards: [
      { title: 'Fresh Conditioning', desc: 'Trim stems diagonally and place in clean cool water.' },
      { title: 'Satin Presentation', desc: 'Wrapped in breathable archival linen paper.' },
      { title: 'Accepted Payments', desc: 'Zelle, Cash App, Venmo, and Apple Pay.' },
      { title: 'Custom Timing', desc: 'Morning pickup slots curated for birthday surprises.' },
    ],
    slide6Headline: 'Send Timeless Birthday Blooms.',
    slide6Subheading: 'Reserve your date early for custom ribbon lettering.',
    slide6LeftTitle: 'Studio Details',
    slide6LeftItems: ['Handcrafted to order', 'Complimentary pickup'],
    slide6RightTitle: 'Next Steps',
    slide6RightItems: ['Complete order form link', '50% deposit secures slot'],
  },
  {
    id: 'bday_02_blush_split',
    categoryId: 'birthday_special',
    name: 'Sunlit Split Birthday Gallery',
    description:
      'Tuscan Sunset 50/50 split pairing portrait light-pink garden roses with structured atelier copy.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'split_luxury',
    typographyId: 'modern_romance',
    defaultPhotoId: 'roses_blush_pink',
    slide1: {
      eyebrow: 'MILESTONE GIFTING',
      headline: 'Soft Petals & Warm Wishes',
      subheading: 'Blush garden roses, silk ribbon finishes, and custom numeral accents.',
      dateWindow: 'Booked 7 Days Ahead',
      ctaText: 'Schedule Birthday Delivery',
    },
    slide2Headline: 'Bespoke Birthday Booking',
    slide2Steps: [
      'Choose bouquet size and six bespoke rose colours.',
      "Add baby's breath milestone numerals ($15 each).",
      'Enjoy complimentary ribbon inscription on 50+ rose bouquets.',
    ],
    slide3Headline: 'Signature Details',
    slide3LeftTitle: 'Bouquet Sizing',
    slide3LeftItems: ['25 to 200 fresh garden stems', 'Wrapped in fine parchment linen'],
    slide3RightTitle: 'Finishing Touches',
    slide3RightItems: ['Personalized ribbon — $10', "Baby's breath numerals — $15 each"],
    slide4Headline: 'Reservation Policies',
    slide4Items: [
      '50% nonrefundable deposit confirms every booking.',
      'Complimentary studio pickup available.',
      'Delivery available at an additional cost.',
    ],
    slide5Headline: 'Studio Checkout',
    slide5Cards: [
      { title: 'Zelle & Venmo', desc: 'Instant mobile confirmation.' },
      { title: 'Cash App & Apple Pay', desc: 'Invoice sent within 24 hours.' },
      { title: 'Pickup', desc: 'Complimentary scheduled window.' },
      { title: 'Local Courier', desc: 'Hand delivery for additional fee.' },
    ],
    slide6Headline: 'Crafted For Unforgettable Celebrations.',
    slide6Subheading: 'Reserve early through Grace & Vine Floral.',
    slide6LeftTitle: 'Studio',
    slide6LeftItems: ['Rooted in Grace', '@gvfloral'],
    slide6RightTitle: 'Reserve',
    slide6RightItems: ['Order form link', '24h invoice turnaround'],
  },

  // ROMANTIC GIFTING (2)
  {
    id: 'rom_01_cinematic',
    categoryId: 'romantic_date',
    name: 'Velvet Chiaroscuro Romance',
    description:
      'Moody twilight rose portrait paired with glowing gold typography for anniversaries and date nights.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'cinematic_romance',
    typographyId: 'fashion_campaign',
    defaultPhotoId: 'macro_rosebud_awakening',
    slide1: {
      eyebrow: 'ROMANTIC GIFTING',
      headline: 'For Quiet Evenings',
      subheading: 'Velvet crimson garden roses hand-tied in silk for meaningful gestures.',
      dateWindow: 'Limited Studio Drops',
      ctaText: 'Order a Romantic Bouquet',
    },
    slide2Headline: 'Thoughtful Ordering',
    slide2Steps: [
      'Pick classic crimson, blush pink, or bespoke midnight blue roses.',
      'Inscribe a personal message on hand-cut satin ribbon.',
      'Confirm via order form & 50% deposit within 24 hours.',
    ],
    slide3Headline: 'Romantic Add-Ons',
    slide3LeftTitle: 'Colour Palette',
    slide3LeftItems: ['Deep Crimson & Red Obsession', 'Soft Pink, Light Pink & White'],
    slide3RightTitle: 'Satin Finishing',
    slide3RightItems: ['Personalized ribbon — $10', 'Complimentary on 50+ roses'],
    slide4Headline: 'Studio Standards',
    slide4Items: [
      '50% nonrefundable deposit secures stems.',
      'Complimentary studio pickup.',
      'Local delivery available at an additional cost.',
    ],
    slide5Headline: 'Simple Checkout',
    slide5Cards: [
      { title: 'Order Link', desc: 'Submit desired palette & timing.' },
      { title: '24h Invoice', desc: 'Zelle, Cash App, Venmo & Apple Pay.' },
      { title: 'Care Card', desc: 'Included with every hand-tied wrap.' },
      { title: 'Freshness', desc: 'Conditioned slowly for lush opening.' },
    ],
    slide6Headline: 'Say Everything Without Saying Much.',
    slide6Subheading: 'Grace & Vine Floral · @gvfloral.',
    slide6LeftTitle: 'Pickup',
    slide6LeftItems: ['Complimentary pickup', 'Scheduled atelier window'],
    slide6RightTitle: 'Delivery',
    slide6RightItems: ['Delivery available at additional cost', 'Advance booking recommended'],
  },
  {
    id: 'rom_02_asymmetric',
    categoryId: 'romantic_date',
    name: 'Asymmetric Ivory Negative Space',
    description:
      'Restrained museum-gallery asymmetry pairing soft yellow & ivory blooms with wide airy typography.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'asymmetric_bloom',
    typographyId: 'poetic_monograph',
    defaultPhotoId: 'light_pink_white_roses',
    slide1: {
      eyebrow: 'AN INTIMATE NOTE',
      headline: 'Tender Light & Roses',
      subheading: 'Unforced blush & ivory bouquets framed with quiet Italian parchment margins.',
      dateWindow: 'Bespoke Gifting',
      ctaText: 'Compose Your Bouquet',
    },
    slide2Headline: 'Reserve in Three Steps',
    slide2Steps: [
      'Select stem quantity and colour harmony.',
      'Share recipient note for satin ribbon tailoring.',
      'Submit form for invoice within 24 hours.',
    ],
    slide3Headline: 'Studio Offerings',
    slide3LeftTitle: 'Available Hues',
    slide3LeftItems: ['Red, Pink, Light Pink', 'Yellow, White, Blue'],
    slide3RightTitle: 'Special Touch',
    slide3RightItems: ['Personalized ribbon — $10 (free 50+)', "Baby's breath initials — $15 each"],
    slide4Headline: 'Booking Notes',
    slide4Items: [
      '50% nonrefundable deposit confirms order.',
      'Complimentary pickup · Delivery available.',
      'Limited weekly capacity.',
    ],
    slide5Headline: 'Payment Methods',
    slide5Cards: [
      { title: 'Zelle', desc: 'Direct bank transfer.' },
      { title: 'Cash App', desc: 'Instant studio verification.' },
      { title: 'Venmo', desc: 'Fast mobile confirmation.' },
      { title: 'Apple Pay', desc: 'Tap checkout supported.' },
    ],
    slide6Headline: 'Gift Quiet Beauty.',
    slide6Subheading: 'Rooted in Grace · @gvfloral.',
    slide6LeftTitle: 'Collection',
    slide6LeftItems: ['25 to 200 Rose options', '6 curated palettes'],
    slide6RightTitle: 'Booking',
    slide6RightItems: ['Order form link', '50% deposit'],
  },

  // WEDDING & EVENTS (2)
  {
    id: 'wed_01_invitation',
    categoryId: 'wedding_atelier',
    name: 'Heirloom Bridal Invitation Suite',
    description:
      'Double-bordered cream stationery suite crowned with antique gold hairlines for weddings & private dining.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'luxury_invitation',
    typographyId: 'times_new_roman_classic',
    defaultPhotoId: 'ribbon_babys_breath',
    slide1: {
      eyebrow: 'WEDDING & EVENTS',
      headline: 'Atelier Ceremony Florals',
      subheading: 'Architectural bridal bouquets, table stems & bespoke satin ribbon tails.',
      dateWindow: '2027 Wedding Calendar Open',
      ctaText: 'Inquire For Your Date',
    },
    slide2Headline: 'Consultation Process',
    slide2Steps: [
      'Submit ceremony date, venue & stem preferences via order form.',
      'Receive custom floral proposal & invoice within 24 hours.',
      '50% nonrefundable deposit reserves your wedding weekend.',
    ],
    slide3Headline: 'Bridal Specifications',
    slide3LeftTitle: 'Signature Palette',
    slide3LeftItems: ['White, Light Pink & Blush', 'Warm Yellow & Deep Burgundy'],
    slide3RightTitle: 'Couture Finishing',
    slide3RightItems: ['Hand-dyed & inscribed satin ribbons', "Delicate baby's breath installations"],
    slide4Headline: 'Event Policies',
    slide4Items: [
      '50% nonrefundable retainer locks wedding date.',
      'Complimentary studio pickup for intimate elopements.',
      'Full venue delivery & setup available at additional cost.',
    ],
    slide5Headline: 'Studio Retainers',
    slide5Cards: [
      { title: 'Bridal Bouquets', desc: 'Conditioned for slow, photographed opening.' },
      { title: 'Ceremony Stems', desc: 'Sculptural lilies, French tulips & garden roses.' },
      { title: 'Payment Options', desc: 'Zelle, Cash App, Venmo & Apple Pay.' },
      { title: 'Direct Studio Care', desc: 'Water-packed stem transport upon request.' },
    ],
    slide6Headline: 'Weddings Rooted in Grace.',
    slide6Subheading: 'Accepting limited 2027 bridal inquiries.',
    slide6LeftTitle: 'Dates',
    slide6LeftItems: ['2027 Calendar Open', 'Limited monthly bookings'],
    slide6RightTitle: 'Contact',
    slide6RightItems: ['@gvfloral', 'Order / Inquiry form'],
  },
  {
    id: 'wed_02_sculptural',
    categoryId: 'wedding_atelier',
    name: 'Sculptural Architectural Bridal Arch',
    description:
      'Stepped dimensional floral plaque pairing French tulips and lilies with modern bronze framing.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'sculptural_bloom',
    typographyId: 'tuscan_monument',
    defaultPhotoId: 'tulips_lilies',
    slide1: {
      eyebrow: 'PRIVATE EVENTS & TABLESCAPES',
      headline: 'Sculptural Floristry',
      subheading: 'French tulips, oriental lilies, and luminous rose domes for refined gatherings.',
      dateWindow: 'Private Inquiries Open',
      ctaText: 'Book Event Florals',
    },
    slide2Headline: 'How Event Orders Work',
    slide2Steps: [
      'Outline your event guest count and floral direction.',
      'Receive itemised studio proposal within 24 hours.',
      'Confirm allocation with 50% nonrefundable deposit.',
    ],
    slide3Headline: 'Event Offerings',
    slide3LeftTitle: 'Focal Flowers',
    slide3LeftItems: ['Ecuadorian Garden Roses', 'White Oriental Lilies & Tulips'],
    slide3RightTitle: 'Bespoke Signage',
    slide3RightItems: ["Baby's breath table letters ($15 ea)", 'Custom satin menu ribbons ($10)'],
    slide4Headline: 'Service Standards',
    slide4Items: [
      '50% nonrefundable deposit confirms every event.',
      'Complimentary studio pickup or white-glove delivery.',
      'Advance scheduling advised.',
    ],
    slide5Headline: 'Accepted Payments',
    slide5Cards: [
      { title: 'Zelle', desc: 'Preferred studio settlement.' },
      { title: 'Cash App', desc: 'Verified transfer.' },
      { title: 'Venmo', desc: 'Quick booking confirmation.' },
      { title: 'Apple Pay', desc: 'Seamless checkout.' },
    ],
    slide6Headline: 'Composed For Intimate Tables.',
    slide6Subheading: 'Grace & Vine Floral · @gvfloral.',
    slide6LeftTitle: 'Services',
    slide6LeftItems: ['Bridal & Reception', 'Private Dinner Series'],
    slide6RightTitle: 'Booking',
    slide6RightItems: ['Complimentary pickup', 'Courier delivery option'],
  },

  // NEW FLORAL ARRIVALS (2)
  {
    id: 'new_01_grand_bouquet',
    categoryId: 'new_drop',
    name: 'The Grand Bouquet Arrival',
    description:
      'Oversized full-scale centerpiece showcase celebrating fresh seasonal grower arrivals.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'grand_bouquet',
    typographyId: 'vogue_couture',
    defaultPhotoId: 'grand_hundred_bouquet',
    slide1: {
      eyebrow: 'NEW FLORAL ARRIVALS',
      headline: 'Fresh From The Grower',
      subheading: 'Full-petal Ecuadorian garden roses and architectural stems now conditioning.',
      dateWindow: 'Weekly Grower Drop',
      ctaText: 'Claim Fresh Stems',
    },
    slide2Headline: 'Drop Availability',
    slide2Steps: [
      'Fresh wholesale lots arrive in limited small-batch harvests.',
      'Select stems before weekly studio allocation closes.',
      'Pick up complimentary or schedule local delivery.',
    ],
    slide3Headline: 'This Week’s Varietals',
    slide3LeftTitle: 'Available Hues',
    slide3LeftItems: ['Velvet Crimson & Blush Rose', 'Cream Ivory, Yellow & Midnight Blue'],
    slide3RightTitle: 'Finishing Notes',
    slide3RightItems: ['Personalized ribbon — $10', 'Complimentary ribbon on 50+ roses'],
    slide4Headline: 'Reservation Rules',
    slide4Items: [
      '50% nonrefundable deposit confirms weekly stems.',
      'Complimentary studio pickup.',
      'Delivery available at an additional cost.',
    ],
    slide5Headline: 'Studio Checkout',
    slide5Cards: [
      { title: 'Peak Freshness', desc: 'Cut & conditioned to order.' },
      { title: 'Quick Invoice', desc: 'Delivered within 24 hours.' },
      { title: 'Flexible Payment', desc: 'Zelle, Cash App, Venmo, Apple Pay.' },
      { title: 'Hand Wrapped', desc: 'Tuscan linen parchment & silk ties.' },
    ],
    slide6Headline: 'Limited Weekly Stems · Reserve Today.',
    slide6Subheading: 'Follow @gvfloral for live grower drops.',
    slide6LeftTitle: 'Harvest',
    slide6LeftItems: ['Small-batch blooms', ' peak bud stage'],
    slide6RightTitle: 'Reserve',
    slide6RightItems: ['Order form link', 'Complimentary pickup'],
  },
  {
    id: 'new_02_art_direction',
    categoryId: 'new_drop',
    name: 'Museum Plate Seasonal Arrival',
    description:
      'Gallery dual-plate collage pairing rare sapphire blue & white roses with archival catalog indices.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'art_direction',
    typographyId: 'bold_statement',
    defaultPhotoId: 'roses_blue_white',
    slide1: {
      eyebrow: 'LIMITED COLOR DROP',
      headline: 'Sapphire & Ivory',
      subheading: 'Bespoke deep blue and pure white garden roses curated for collectors.',
      dateWindow: 'Limited Batch Drop',
      ctaText: 'Order Specialty Roses',
    },
    slide2Headline: 'Specialty Drop Guide',
    slide2Steps: [
      'Reserve rare tinted indigo-blue and pure white roses.',
      'Available across 25 to 200 stem arrangements.',
      '50% deposit locks your specialty harvest.',
    ],
    slide3Headline: 'Drop Specifications',
    slide3LeftTitle: 'Colour Options',
    slide3LeftItems: ['Sapphire Blue & Crisp White', 'Full 6-colour studio palette'],
    slide3RightTitle: 'Studio Bonus',
    slide3RightItems: ['Complimentary ribbon on 50+ stems', "Baby's breath letters — $15 each"],
    slide4Headline: 'Pickup & Delivery',
    slide4Items: [
      '50% nonrefundable deposit required.',
      'Complimentary pickup.',
      'Delivery available at an additional cost.',
    ],
    slide5Headline: 'Accepted Payments',
    slide5Cards: [
      { title: 'Zelle', desc: 'Fast studio settlement.' },
      { title: 'Cash App', desc: 'Mobile payment ready.' },
      { title: 'Venmo', desc: 'Verified atelier handle.' },
      { title: 'Apple Pay', desc: 'Simple tap checkout.' },
    ],
    slide6Headline: 'Collectors Edition Stems.',
    slide6Subheading: 'Limited batch · Grace & Vine Floral.',
    slide6LeftTitle: 'Drop',
    slide6LeftItems: ['Blue & White Specialty', '25–200 Rose options'],
    slide6RightTitle: 'Order',
    slide6RightItems: ['Order link in bio', '@gvfloral'],
  },

  // FLOWER MENUS & PRICING (1 — uses active 8-tier menu!)
  {
    id: 'menu_01_typography_atelier',
    categoryId: 'holiday_special',
    name: 'Signature Stem & Price Broadsheet',
    description:
      'Typography-led atelier menu presenting all 8 bouquet sizes (25–200 roses), custom prices, and add-ons cleanly.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'typography_overload',
    typographyId: 'times_new_roman_classic',
    defaultPhotoId: 'all_rose_4bouquet_special',
    includeRoseMenu: true,
    slide1: {
      eyebrow: 'FLOWER MENUS & PRICING',
      headline: 'BOUQUET MENU',
      subheading: 'All Rose Bouquets · 25 to 200 Stems across 6 Bespoke Colours.',
      dateWindow: 'Custom Pricing Ledger',
      ctaText: 'View Stem Sizes',
    },
    slide2Headline: 'Signature Rose Bouquet Menu',
    slide2Steps: [],
    slide3Headline: 'All Rose Bouquets & Add-Ons',
    slide3LeftTitle: 'Add-On Offerings',
    slide3LeftItems: [
      'Personalized ribbon — $10',
      "Baby's breath letters or numbers — $15 each",
    ],
    slide3RightTitle: 'Complimentary Bonus',
    slide3RightItems: ['Complimentary personalized ribbon on bouquets of 50 roses or more.'],
    slide4Headline: 'Ordering & Deposit Policies',
    slide4Items: [
      '50% nonrefundable deposit confirms every order.',
      'Complimentary pickup · Local delivery available at additional cost.',
      'Limited capacity · Reserve early.',
    ],
    slide5Headline: 'How to Reserve',
    slide5Cards: [
      { title: 'Select Size', desc: 'Choose 25 to 200 rose stems.' },
      { title: 'Choose Shade', desc: 'Red, Pink, Light Pink, Yellow, White or Blue.' },
      { title: 'Add Finishes', desc: 'Personalized satin ribbon or gypsophila letters.' },
      { title: '50% Deposit', desc: 'Zelle, Cash App, Venmo or Apple Pay.' },
    ],
    slide6Headline: 'Bespoke Rose Bouquets, Hand-Wrapped to Order.',
    slide6Subheading: 'Complete the order form to receive your studio invoice within 24h.',
    slide6LeftTitle: 'Sizes',
    slide6LeftItems: ['25 to 200 fresh roses', '6 curated rose shades'],
    slide6RightTitle: 'Checkout',
    slide6RightItems: ['Complimentary pickup', 'Delivery available'],
  },

  // FLORAL EDUCATION & CARE (1)
  {
    id: 'care_01_modern_botanical',
    categoryId: 'flora_care',
    name: 'Mixed-Media Rose Care & Floriography',
    description:
      'Combines studio flower photography with crisp line-art botany to teach flower symbolism & multi-week care.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'modern_botanical',
    typographyId: 'modern_heritage',
    defaultPhotoId: 'florist_hands_wrapping',
    slide1: {
      eyebrow: 'FLORAL EDUCATION & CARE',
      headline: 'Botanical Care Rituals',
      subheading: 'How to hydrate, condition, and decode the language of your garden roses.',
      dateWindow: 'Studio Care Almanac',
      ctaText: 'Save Care Checklist',
    },
    slide2Headline: '4 Steps For Longer Bloom Life',
    slide2Steps: [
      'Trim stems 1 inch diagonally under cool running water upon arrival.',
      'Fill a spotless glass vase with fresh cool water and flower nourishment.',
      'Remove leaves resting below the waterline to keep stems crisp.',
      'Refresh water every 48 hours and display away from direct afternoon heat.',
    ],
    slide3Headline: 'Floriography · Rose Colour Language',
    slide3LeftTitle: 'Classic Shades',
    slide3LeftItems: ['Red · Deep devotion & ardour', 'Pink & Light Pink · Grace & admiration'],
    slide3RightTitle: 'Luminous Shades',
    slide3RightItems: ['Ivory White · Purity & new chapters', 'Yellow & Blue · Joy & rarity'],
    slide4Headline: 'Guard Petal & Vase Notes',
    slide4Items: [
      'Outer guard petals shield delicate inner petals during transit.',
      'Keep satin keepsake ribbons neatly above the vase waterline.',
      'Use wide-mouth vessels for grand 50–200 rose bouquets.',
      'Evening chill extends full petal lifespan.',
    ],
    slide5Headline: 'Keepsake Preservation',
    slide5Cards: [
      { title: 'Untie Ribbon', desc: 'Save your personalized ribbon flat inside a hardcover book.' },
      { title: "Dry Baby's Breath", desc: 'Hang gypsophila upside down in dry shade for 7 days.' },
      { title: 'Lily Pollen Tip', desc: 'Pinch orange anthers cleanly as oriental lilies open.' },
      { title: 'Tag Studio Moments', desc: 'Share your blooming arrangements with @gvfloral.' },
    ],
    slide6Headline: 'Care Effortlessly For Fresh Stems.',
    slide6Subheading: 'Bookmark this guide · Grace & Vine Floral.',
    slide6LeftTitle: 'Almanac',
    slide6LeftItems: ['Hydration & trimming', 'Rose symbolism'],
    slide6RightTitle: 'Follow',
    slide6RightItems: ['@gvfloral', 'Rooted in Grace'],
  },

  // SEASONAL PROMOTIONS (1)
  {
    id: 'promo_01_atelier_arch',
    categoryId: 'weekly_quote',
    name: 'Tuscan Arch Seasonal Dispatch',
    description:
      'Architectural Tuscan arch framing sunlit studio florals for seasonal promotions and studio storytelling.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'atelier_arch',
    typographyId: 'warm_atelier',
    defaultPhotoId: 'roses_ivory_yellow',
    slide1: {
      eyebrow: 'SEASONAL PROMOTION',
      headline: 'Rooted in Grace',
      subheading: 'Small-batch botanical artistry conditioned slowly for seasonal celebrations.',
      dateWindow: 'Now Booking Seasonally',
      ctaText: 'Reserve Seasonal Blooms',
    },
    slide2Headline: 'Why Book Ahead',
    slide2Steps: [
      'Reserve early before seasonal grower demand adjusts supplier pricing.',
      'Lock in 50+ rose complimentary personalized satin ribbon privilege.',
      'Secure priority studio pickup or hand-courier windows.',
    ],
    slide3Headline: 'Studio Highlights',
    slide3LeftTitle: 'Collections',
    slide3LeftItems: ['25 to 200 Custom Roses', 'Seasonal French Tulips & Lilies'],
    slide3RightTitle: 'Personalization',
    slide3RightItems: ['Personalized ribbon — $10 (free 50+)', "Baby's breath letters — $15 each"],
    slide4Headline: 'Seasonal Terms',
    slide4Items: [
      '50% nonrefundable deposit required to confirm order.',
      'Complimentary pickup available.',
      'Delivery available at an additional cost.',
    ],
    slide5Headline: 'Accepted Checkout',
    slide5Cards: [
      { title: 'Zelle', desc: 'Instant verification.' },
      { title: 'Cash App', desc: 'Quick transfer.' },
      { title: 'Venmo', desc: 'Studio handle checkout.' },
      { title: 'Apple Pay', desc: 'Fast mobile billing.' },
    ],
    slide6Headline: 'Thoughtful Blooms For Every Season.',
    slide6Subheading: 'Reserve via order link · @gvfloral.',
    slide6LeftTitle: 'Atelier',
    slide6LeftItems: ['Grace & Vine Floral', 'Limited seasonal batches'],
    slide6RightTitle: 'Booking',
    slide6RightItems: ['24h invoice delivery', 'Complimentary pickup'],
  },
];

export const VALENTINES_PRESETS: CampaignPreset[] = VALENTINES_CURATED_PRESETS;

export const CURATED_CATEGORY_PRESETS: CampaignPreset[] = [
  ...VALENTINES_CURATED_PRESETS,
  ...registerCategoryTemplates(CURATED_BLUEPRINTS),
];

export const ALL_TEMPLATES: CampaignPreset[] = CURATED_CATEGORY_PRESETS;

export function getTemplatesByCategory(categoryId: CategoryId): CampaignPreset[] {
  if (categoryId === 'floriography') {
    return CURATED_CATEGORY_PRESETS.filter(
      (t) => t.categoryId === 'flora_care' || t.categoryId === 'floriography'
    );
  }
  return CURATED_CATEGORY_PRESETS.filter((t) => t.categoryId === categoryId);
}
