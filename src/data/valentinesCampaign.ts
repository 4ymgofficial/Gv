import { CampaignPreset, CarouselData, TemplateThemeId } from '../types';

export const VALENTINES_SLIDE_7_DISCLAIMER = {
  headline: 'IMPORTANT INFORMATION',
  introParagraphs: [
    "As Valentine's Day approaches, we are committed to providing exceptional quality and thoughtful service with every order.",
    "To maintain our standards, we will be accepting a limited number of orders during the Valentine's season.",
    "Due to increased seasonal demand, floral suppliers adjust their pricing as Valentine's Day approaches. Our pricing may therefore increase after the preorder deadline.",
  ],
  keyDatesTitle: 'KEY DATES',
  keyDates: [
    'Preorders open: January 3, 2027.',
    'Preorders close: January 31, 2027.',
    'Pricing may increase after January 31.',
  ],
  orderRequirementsTitle: 'ORDER REQUIREMENTS',
  orderRequirements: [
    'Please complete the order form using the provided link. An invoice will be sent within 24 hours.',
    'A 50% nonrefundable deposit is required to confirm every order.',
    'Accepted payment methods: Zelle, Cash App, Venmo and Apple Pay.',
  ],
  closingNote: 'Thank you for your understanding and continued support. We truly appreciate you.',
  footer: '@gvfloral',
};

export interface ValentinesVariantOverrides {
  eyebrow?: string;
  headline?: string;
  subHeadline?: string;
  subheading?: string;
  ctaText?: string;
  slide2Headline?: string;
  slide2Subtitle?: string;
  slide3Headline?: string;
  slide4Headline?: string;
  slide5Headline?: string;
  slide6Headline?: string;
  slide6Subheading?: string;
}

export function createValentinesCarouselData(
  overrides: ValentinesVariantOverrides = {}
): CarouselData {
  return {
    isValentinesCampaign: true,
    orderFormUrl: '', // Editable by user
    slide1: {
      eyebrow: overrides.eyebrow || 'GRACE & VINE FLORAL · VALENTINE RELEASE',
      headline: overrides.headline || 'NOW OPEN',
      subHeadline: overrides.subHeadline || "VALENTINE'S DAY",
      subheading:
        overrides.subheading ||
        'Thoughtfully curated floral arrangements for someone special.',
      preOrderStart: 'Preorders: January 3–31, 2027',
      preOrderEnd: 'Limited Availability',
      ctaText: overrides.ctaText || 'Reserve Your Valentine Arrangement',
      footer: '@gvfloral',
    },
    slide2: {
      headline: overrides.slide2Headline || "Valentine's Day 2027 Preorder Menu",
      subtitle: overrides.slide2Subtitle || 'Preorder Pricing · 25 to 100 Fresh Roses',
      roseTiers: [
        { id: 'tier_25', stemCount: '25 Roses', colorRule: 'Custom colour option', price: '$95' },
        { id: 'tier_50', stemCount: '50 Roses', colorRule: 'Complimentary personalized ribbon', price: '$185' },
        { id: 'tier_75', stemCount: '75 Roses', colorRule: 'Complimentary personalized ribbon', price: '$275' },
        { id: 'tier_100', stemCount: '100 Roses', colorRule: 'Complimentary personalized ribbon', price: '$365' },
      ],
      roseColors: ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'],
      colorNote:
        'Colour choices: Red, Pink, Light Pink, Yellow, White, Blue. Specific combinations vary by bouquet size.',
      steps: [],
      footer: '@gvfloral',
    },
    slide3: {
      headline: overrides.slide3Headline || 'Personalization & Add-Ons',
      subtitle: 'Finish Your Bouquet with Signature Atelier Details',
      leftTitle: 'Add-On Offerings',
      leftItems: [
        'Personalized ribbon — $10',
        "Baby's breath letters or numbers — $15 each",
      ],
      rightTitle: "Valentine's Special",
      rightItems: [
        'Complimentary personalized ribbon on all bouquets of 50 roses or more.',
      ],
      addOns: [
        {
          id: 'addon_ribbon',
          name: 'Personalized ribbon',
          price: '$10',
          detail: 'Printed satin ribbon tailored with your personal message',
        },
        {
          id: 'addon_babys_breath',
          name: "Baby's breath letters or numbers",
          price: '$15 each',
          detail: 'Delicate white gypsophila initials or milestone numerals',
        },
      ],
      specialNote:
        'Complimentary personalized ribbon on all bouquets of 50 roses or more.',
      footer: '@gvfloral',
    },
    slide4: {
      headline: overrides.slide4Headline || 'Preorder Policies',
      subtitle: 'Studio Reservation & Delivery Standards',
      items: [
        '50% nonrefundable deposit required.',
        'Complimentary pickup.',
        'Delivery available at an additional cost.',
        'Limited availability.',
        'Prices increase after the preorder deadline.',
      ],
      footer: '@gvfloral',
    },
    slide5: {
      headline: overrides.slide5Headline || 'How to Order',
      subtitle: 'Simple 3-Step Reservation Process',
      items: [
        'Complete the order form using the provided link.',
        'An invoice will be sent within 24 hours.',
        'A 50% nonrefundable deposit is required to confirm every order.',
      ],
      paymentMethods: ['Zelle', 'Cash App', 'Venmo', 'Apple Pay'],
      orderFormLabel: 'Order Form Link',
      footer: '@gvfloral',
    },
    slide6: {
      headline: overrides.slide6Headline || "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
      subheading:
        overrides.slide6Subheading || 'Reserve your flowers early. Limited availability.',
      leftTitle: 'Preorder Window',
      leftItems: ['January 3–31, 2027', 'Pricing increases after deadline'],
      rightTitle: 'Studio Reservation',
      rightItems: ['Complimentary pickup', 'Delivery available at additional cost'],
      preorderDates: 'January 3–31, 2027',
      ctaLabel: 'Reserve via Order Form',
      footer: '@gvfloral',
    },
    slide7: { ...VALENTINES_SLIDE_7_DISCLAIMER },
  };
}

export const VALENTINES_CURATED_PRESETS: CampaignPreset[] = [
  {
    id: 'val_2027_00_valentine_postage',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Love-Letter Postage",
    name: "Love-Letter Postage '27",
    badge: "Valentine's 2027",
    description:
      'Painterly crimson stripes, intertwined heart locket cameo, scalloped cream postage stationery, and classic Times New Roman typography.',
    themeId: 'valentine_atelier',
    layoutArchetype: 'valentine_postage',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'roses_blush_pink',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'florist_hands_wrapping',
      6: 'grand_hundred_bouquet',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE FLORAL · EDITION ’27',
      headline: "Valentine's",
      subHeadline: 'Day Menu',
      subheading:
        '6 Rose Colours · Complimentary Ribbon on 50+ Roses · 50% Deposit Secures Order',
      ctaText: 'Preorder Open',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'Preorder Pricing · 25 to 100 Fresh Roses',
      slide3Headline: 'Signature Ribbon & Add-Ons',
      slide4Headline: 'Preorder House Policies',
      slide5Headline: 'How to Order',
      slide6Headline: "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
    }),
  },
  {
    id: 'val_2027_00b_ribbon_heirloom',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Crimson Ribbon & Wax Seal",
    name: "Crimson Ribbon & Wax Seal '27",
    badge: "Valentine's 2027",
    description:
      'Deep crimson velvet mat frame, satin ribbon bow cameo arch, gold filigree plaque, embossed 02·14 wax seal & corrected preorder menu ($95–$365).',
    themeId: 'valentine_atelier',
    layoutArchetype: 'valentine_ribbon_heirloom',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'roses_ivory_yellow',
      3: 'ribbon_babys_breath',
      4: 'florist_hands_wrapping',
      5: 'tulips_lilies',
      6: 'grand_hundred_bouquet',
      7: 'roses_blush_pink',
    },
    data: createValentinesCarouselData({
      eyebrow: 'ATELIER STATIONERY · FEB 14, 2027',
      headline: "Valentine's Reserve",
      subHeadline: 'Heirloom Rose Menu',
      subheading:
        'Custom Rose Colours · Complimentary Satin Ribbon on 50+ Stems · 50% Deposit',
      ctaText: 'Reserve Jan 3–31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'Preorder Pricing · 25 to 100 Fresh Roses',
      slide3Headline: 'Personalization & Satin Finishing',
      slide4Headline: 'Studio Preorder Policies',
      slide5Headline: 'How to Order Your Bouquet',
      slide6Headline: 'SEND FLOWERS WORTH KEEPING IN MEMORY.',
    }),
  },
  {
    id: 'val_2027_00c_airmail_suite',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Blush Gingham & Airmail Stamps",
    name: "Blush Gingham & Airmail '27",
    badge: "Valentine's 2027",
    description:
      'Painterly blush gingham backdrop, Par Avion airmail border, tilted perforated postage floral postcard & full preorder pricing ($95–$365).',
    themeId: 'valentine_atelier',
    layoutArchetype: 'valentine_airmail_suite',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'roses_blush_pink',
    slidePhotos: {
      1: 'roses_blush_pink',
      2: 'light_pink_white_roses',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'florist_hands_wrapping',
      6: 'grand_hundred_bouquet',
      7: 'roses_crimson_velvet',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE FLORAL · PAR AVION',
      headline: "Valentine's Love Letters",
      subHeadline: 'Preorder Menu ’27',
      subheading:
        '6 Rose Colours · Complimentary Studio Pickup · Local Delivery Available',
      ctaText: 'Order Before Jan 31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: '6 Rose Colours · Complimentary Ribbon on 50+ Stems',
      slide3Headline: 'Handwritten Ribbon & Add-Ons',
      slide4Headline: 'Preorder Policies & Terms',
      slide5Headline: 'How to Order',
      slide6Headline: 'SEALED WITH LOVE · RESERVE BEFORE JAN 31.',
    }),
  },
  {
    id: 'val_2027_00d_all_rose_bouquets',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · All Rose Bouquets",
    name: "All Rose Bouquets '27",
    badge: "Valentine's 2027",
    description:
      '4 real wrapped rose bouquet corners over crimson atelier stripes with bold Times New Roman menu (25/$95 · 50/$185 · 75/$275 · 100/$365).',
    themeId: 'valentine_atelier',
    layoutArchetype: 'valentine_bouquet_showcase',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'grand_hundred_bouquet',
      3: 'roses_blush_pink',
      4: 'light_pink_white_roses',
      5: 'florist_hands_wrapping',
      6: 'ribbon_babys_breath',
      7: 'red_obsession_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'PINK · RED · LIGHT PINK · YELLOW · WHITE · BLUE',
      headline: 'ALL ROSE',
      subHeadline: 'Bouquets',
      subheading:
        'Complimentary personalized ribbon on 50+ roses · 50% deposit secures order',
      ctaText: 'Reserve Jan 3–31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'All Rose Bouquets · 25 to 100 Fresh Roses',
      slide3Headline: 'Signature Ribbon & Add-Ons',
      slide4Headline: 'Preorder Policies',
      slide5Headline: 'How to Order Your Bouquet',
      slide6Headline: 'ALL ROSE BOUQUETS · HAND-WRAPPED FOR VALENTINE’S.',
    }),
  },
  {
    id: 'val_2027_01_editorial_couture',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Crimson Couture",
    name: 'Crimson Couture Editorial',
    badge: "Valentine's 2027",
    description:
      'High-contrast editorial display cover over velvet red roses with full 2027 preorder pricing (25/$95 · 50/$185 · 75/$275 · 100/$365).',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'editorial_luxury',
    typographyId: 'luxury_editorial',
    pricingStyle: 'editorial_card',
    numberingStyle: 'solid_badge',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'roses_ivory_yellow',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'florist_hands_wrapping',
      6: 'grand_hundred_bouquet',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE FLORAL · COUTURE EDITION',
      headline: 'NOW OPEN',
      subHeadline: "VALENTINE'S DAY 2027",
      subheading:
        'Preorders Jan 3–31 · 25 Roses $95 · 50 $185 · 75 $275 · 100 $365. Crafted stem by stem.',
      ctaText: 'Reserve Before Jan 31',
    }),
  },
  {
    id: 'val_2027_02_cinematic_velvet',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Velvet Twilight",
    name: 'Velvet Twilight Campaign',
    badge: "Valentine's 2027",
    description:
      'Moody chiaroscuro romance paired with Didone fashion type, burgundy velvet pricing tiles ($95–$365) & circular seals.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'cinematic_romance',
    typographyId: 'fashion_campaign',
    pricingStyle: 'dark_luxury_tiles',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'red_obsession_roses',
    slidePhotos: {
      1: 'red_obsession_roses',
      2: 'roses_crimson_velvet',
      3: 'ribbon_babys_breath',
      4: 'florist_hands_wrapping',
      5: 'roses_blue_white',
      6: 'scattered_crimson_petals',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData({
      eyebrow: 'ATELIER RESERVE · LIMITED ALLOCATION',
      headline: 'LOVE, IN BLOOM',
      subHeadline: "VALENTINE'S PREORDER 2027",
      subheading:
        'Preorder Pricing: 25 Roses $95 · 50 Roses $185 · 75 Roses $275 · 100 Roses $365 (50% deposit).',
      ctaText: 'Claim Velvet Allocation',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide6Headline: 'BOLD ROMANCE, RESERVED EARLY.',
    }),
  },
  {
    id: 'val_2027_03_floral_magazine',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Runway Issue",
    name: 'Botanical Magazine Issue',
    badge: "Valentine's 2027",
    description:
      'Magazine-cover masthead over blush garden roses with full preorder price ledger ($95, $185, $275, $365) & Roman numerals.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'floral_magazine',
    typographyId: 'vogue_couture',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'roman_numeral',
    defaultPhotoId: 'roses_blush_pink',
    slidePhotos: {
      1: 'roses_blush_pink',
      2: 'light_pink_white_roses',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'macro_rosebud_awakening',
      6: 'grand_hundred_bouquet',
      7: 'roses_blush_pink',
    },
    data: createValentinesCarouselData({
      eyebrow: 'ISSUE NO. 02 · SEASONAL LOOKBOOK',
      headline: "VALENTINE'S",
      subHeadline: 'PREORDERS 2027',
      subheading:
        'Jan 3–31 Preorders: 25 Roses $95 · 50 $185 · 75 $275 · 100 $365 across six rose colours.',
      ctaText: 'View Preorder Issue',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide4Headline: 'Preorder House Rules',
      slide6Headline: 'RESERVED FOR THOSE WHO PLAN AHEAD.',
    }),
  },
  {
    id: 'val_2027_04_grand_monument',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Grand Atelier",
    name: 'Grand Monument Arch',
    badge: "Valentine's 2027",
    description:
      'Monumental engraved Cinzel headers over a 100-stem dome centerpiece with structured badge pricing ($95–$365) & studio indices.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'grand_bouquet',
    typographyId: 'tuscan_monument',
    pricingStyle: 'badge_grid',
    numberingStyle: 'minimal_mono',
    defaultPhotoId: 'grand_hundred_bouquet',
    slidePhotos: {
      1: 'grand_hundred_bouquet',
      2: 'roses_blue_white',
      3: 'ribbon_babys_breath',
      4: 'roses_crimson_velvet',
      5: 'florist_hands_wrapping',
      6: 'roses_crimson_velvet',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData({
      eyebrow: 'TWENTY TWENTY-SEVEN · STUDIO ARCHIVE',
      headline: 'THE GRAND RESERVE',
      subHeadline: "VALENTINE'S COLLECTION",
      subheading:
        '25 Roses $95 · 50 Roses $185 · 75 Roses $275 · 100 Roses $365 — complimentary personalized ribbon on 50+.',
      ctaText: 'Order Grand Stems',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide5Headline: 'Simple Reservation Guide',
    }),
  },
  {
    id: 'val_2027_05_heirloom_invitation',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Heirloom Invitation",
    name: 'Heirloom Stationery Card',
    badge: "Valentine's 2027",
    description:
      'Fine double-bordered stationery invitation with Fraunces display type, complete Valentine preorder pricing ($95–$365) & sunlit ivory blooms.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'luxury_invitation',
    typographyId: 'warm_atelier',
    pricingStyle: 'editorial_card',
    numberingStyle: 'editorial_serif',
    defaultPhotoId: 'roses_ivory_yellow',
    slidePhotos: {
      1: 'roses_ivory_yellow',
      2: 'roses_blush_pink',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'light_pink_white_roses',
      6: 'roses_ivory_yellow',
      7: 'tulips_lilies',
    },
    data: createValentinesCarouselData({
      eyebrow: 'BY INVITATION · JAN 3 – JAN 31, 2027',
      headline: 'ROOTED IN GRACE',
      subHeadline: "Valentine's Preorder",
      subheading:
        'Preorder Pricing: 25 Roses $95 · 50 $185 · 75 $275 · 100 $365. Hand-tied in ivory linen paper.',
      ctaText: 'RSVP Your Bouquet',
      slide6Headline: 'SEND FLOWERS THAT LINGER IN MEMORY.',
    }),
  },
];

export function createValentinesPreset(themeId: TemplateThemeId = 'tuscan_terracotta'): CampaignPreset {
  return (
    VALENTINES_CURATED_PRESETS.find((p) => p.themeId === themeId) || VALENTINES_CURATED_PRESETS[0]
  );
}
