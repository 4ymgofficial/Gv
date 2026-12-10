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
    orderFormUrl: '',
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
      subtitle: overrides.slide2Subtitle || 'Preorder Collection · 25 to 200 Fresh Roses',
      roseTiers: [
        { id: 'tier_25', stemCount: '25 Roses', colorRule: 'Custom colour option · Hand-tied wrap', price: '' },
        { id: 'tier_50', stemCount: '50 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_75', stemCount: '75 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_100', stemCount: '100 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_125', stemCount: '125 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_150', stemCount: '150 Roses', colorRule: 'Grand atelier wrap + complimentary ribbon', price: '' },
        { id: 'tier_175', stemCount: '175 Roses', colorRule: 'Grand atelier wrap + complimentary ribbon', price: '' },
        { id: 'tier_200', stemCount: '200 Roses', colorRule: 'Grand showcase dome + complimentary ribbon', price: '' },
      ],
      roseColors: ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'],
      colorNote:
        'Colour choices: Red, Pink, Light Pink, Yellow, White, Blue. Specific combinations vary by bouquet size.',
      steps: [],
      footer: '@gvfloral',
    },
    slide3: {
      headline: overrides.slide3Headline || 'All Rose Bouquets & Add-Ons',
      subtitle: 'Signature Studio Finishing & Bouquet Sizes',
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
      headline: overrides.slide4Headline || 'Preorder Policies & Payments',
      subtitle: 'Studio Reservation & Delivery Standards',
      items: [
        '50% nonrefundable deposit required to confirm order.',
        'Complimentary studio pickup (Feb 13–14, 2027).',
        'Local delivery available at an additional cost.',
        'Limited Valentine availability · Reserve early.',
        'Pricing may increase after January 31, 2027.',
      ],
      footer: '@gvfloral',
    },
    slide5: {
      headline: overrides.slide5Headline || 'How to Order',
      subtitle: 'Provide the following to reserve:',
      items: [
        'Your name, contact info & desired pickup or delivery date (Feb 13–14).',
        'Arrangement of your choice (25–200 roses), colour & any add-ons.',
        'Submit order form link — invoice sent within 24h (50% deposit required).',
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
      leftItems: ['January 3–31, 2027', 'Pricing may increase after January 31'],
      rightTitle: 'Studio Reservation',
      rightItems: ['Complimentary pickup', 'Delivery available at an additional cost'],
      preorderDates: 'January 3–31, 2027',
      ctaLabel: 'Reserve via Order Form',
      footer: '@gvfloral',
    },
    slide7: { ...VALENTINES_SLIDE_7_DISCLAIMER },
  };
}

export const VALENTINES_CURATED_PRESETS: CampaignPreset[] = [
  {
    id: 'val_2027_00e_couture_atelier',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Velvet Atelier Couture",
    name: "Velvet Atelier Couture '27",
    badge: 'Flagship Couture',
    description:
      'Tuscan Terracotta burgundy silk framing, gold filigree arch, 8 tiered rose counts (25–200 stems, custom pricing), and Times New Roman typography.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'valentine_couture_atelier',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'grand_hundred_bouquet',
      3: 'ribbon_babys_breath',
      4: 'roses_blush_pink',
      5: 'florist_hands_wrapping',
      6: 'red_obsession_roses',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE FLORAL · ATELIER ’27',
      headline: "Valentine's",
      subHeadline: 'Reserve Menu',
      subheading:
        '25 to 200 Fresh Roses · 6 Colours · Complimentary Ribbon on 50+ Roses · 50% Deposit',
      ctaText: 'Reserve Jan 3–31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'Preorder Collection · 25 to 200 Fresh Roses',
      slide3Headline: 'Signature Ribbon & Add-Ons',
      slide4Headline: 'Preorder Policies & Payments',
      slide5Headline: 'How to Order',
      slide6Headline: "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
    }),
  },
  {
    id: 'val_2027_00f_maison_bordeaux',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Tuscan Sunset Maison Folio",
    name: "Maison Ribbon Folio '27",
    badge: 'Editorial Split',
    description:
      'Asymmetric Sunset Burgundy split composition pairing arched rose photography, postage seal, and full 25–200 stem customization.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'valentine_maison_editorial',
    typographyId: 'luxury_editorial',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'roman_numeral',
    defaultPhotoId: 'roses_blush_pink',
    slidePhotos: {
      1: 'roses_blush_pink',
      2: 'light_pink_white_roses',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'florist_hands_wrapping',
      6: 'grand_hundred_bouquet',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData({
      eyebrow: 'MAISON EDITION · FEB 14, 2027',
      headline: "VALENTINE'S",
      subHeadline: 'Couture Folio',
      subheading:
        '25 to 200 Custom Roses · Red, Pink, Light Pink, Yellow, White & Blue · Complimentary Pickup',
      ctaText: 'Book Before Jan 31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: '6 Rose Colours · Complimentary Ribbon on 50+ Roses',
      slide3Headline: 'Personalization & Satin Finishing',
      slide4Headline: 'Studio Preorder Policies',
      slide5Headline: 'How to Order Your Bouquet',
      slide6Headline: 'CRAFTED IN TUSCAN SILK & FRESH PETALS.',
    }),
  },
  {
    id: 'val_2027_00h_book_flip_folio',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · French Book Flip Folio",
    name: "Book Flip Folio '27",
    badge: 'Luxury Folio',
    description:
      'Open hardcover art book spread with center spine gutter, antique gold page rims, satin bookmark, and 25–200 stem ledger.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'valentine_book_flip_folio',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'roman_numeral',
    defaultPhotoId: 'all_rose_4bouquet_special',
    slidePhotos: {
      1: 'all_rose_4bouquet_special',
      2: 'roses_crimson_velvet',
      3: 'roses_blush_pink',
      4: 'light_pink_white_roses',
      5: 'grand_hundred_bouquet',
      6: 'ribbon_babys_breath',
      7: 'florist_hands_wrapping',
    },
    data: createValentinesCarouselData({
      eyebrow: 'ARCHIVAL FOLIO · NO. 01/27',
      headline: "Valentine's",
      subHeadline: 'Preorder Folio',
      subheading:
        'Grace & Vine Floral · 25 to 200 Custom Rose Arrangements · Preorders Jan 3–31, 2027',
      ctaText: 'Reserve Your Stems',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'Preorder Collection · 25 to 200 Fresh Roses',
      slide3Headline: 'Personalization & Custom Finishes',
      slide4Headline: 'Studio Preorder Policies',
      slide5Headline: 'How to Order Your Bouquet',
      slide6Headline: 'HAND-TIED TO ORDER FOR FEBRUARY 13–14.',
    }),
  },
  {
    id: 'val_2027_00_valentine_postage',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Love-Letter Postage",
    name: "Love-Letter Postage '27",
    badge: 'Stationery Suite',
    description:
      'Painterly burgundy stripes, intertwined heart locket cameo, scalloped ivory postage stationery, and Times New Roman typography.',
    themeId: 'tuscan_sunset',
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
      slide2Subtitle: 'Preorder Collection · 25 to 200 Fresh Roses',
      slide3Headline: 'Signature Ribbon & Add-Ons',
      slide4Headline: 'Preorder Policies & Payments',
      slide5Headline: 'How to Order',
      slide6Headline: "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
    }),
  },
  {
    id: 'val_2027_01_editorial_couture',
    categoryId: 'valentines_preorder',
    title: "Valentine's 2027 · Full-Bleed Editorial",
    name: 'Full-Bleed Botanical Couture',
    badge: 'Editorial Cover',
    description:
      'Dramatic full-bleed crimson rose photography framed with generous negative space, Tuscan Terracotta palette, and complete 8-tier rose menu.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'editorial_luxury',
    typographyId: 'luxury_editorial',
    pricingStyle: 'editorial_card',
    numberingStyle: 'solid_badge',
    defaultPhotoId: 'red_obsession_roses',
    slidePhotos: {
      1: 'red_obsession_roses',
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
        'Preorders January 3–31 · 25 to 200 Custom Roses · Crafted stem by stem.',
      ctaText: 'Reserve Before Jan 31',
    }),
  },
];

export function createValentinesPreset(themeId: TemplateThemeId = 'tuscan_terracotta'): CampaignPreset {
  return (
    VALENTINES_CURATED_PRESETS.find((p) => p.themeId === themeId) || VALENTINES_CURATED_PRESETS[0]
  );
}
