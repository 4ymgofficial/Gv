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

export function createValentinesCarouselData(): CarouselData {
  return {
    isValentinesCampaign: true,
    orderFormUrl: '', // Editable by user — never invented
    slide1: {
      eyebrow: 'GRACE & VINE FLORAL · SEASONAL COLLECTION',
      headline: 'NOW OPEN',
      subHeadline: "VALENTINE'S DAY",
      subheading: 'Thoughtfully curated floral arrangements for someone special.',
      preOrderStart: 'Preorders: January 3–31, 2027',
      preOrderEnd: 'Limited Availability',
      ctaText: 'Reserve Your Valentine Arrangement',
      footer: '@gvfloral',
    },
    slide2: {
      headline: 'Rose Collection Menu',
      subtitle: 'Custom Rose Quantities & Colour Selection',
      roseTiers: [
        { id: 'tier_25', stemCount: '25 Roses', colorRule: 'Custom colour option', price: '' },
        { id: 'tier_50', stemCount: '50 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_75', stemCount: '75 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_100', stemCount: '100 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_125', stemCount: '125 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_150', stemCount: '150 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_175', stemCount: '175 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
        { id: 'tier_200', stemCount: '200 Roses', colorRule: 'Complimentary personalized ribbon', price: '' },
      ],
      roseColors: ['Red', 'Pink', 'Light Pink', 'Yellow', 'White', 'Blue'],
      colorNote:
        'Colour choices: Red, Pink, Light Pink, Yellow, White, Blue. Specific combinations vary by bouquet size.',
      steps: [],
      footer: '@gvfloral',
    },
    slide3: {
      headline: 'Personalization & Add-Ons',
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
          detail: "Delicate white gypsophila initials or milestone numerals",
        },
      ],
      specialNote:
        "Complimentary personalized ribbon on all bouquets of 50 roses or more.",
      footer: '@gvfloral',
    },
    slide4: {
      headline: 'Preorder Policies',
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
      headline: 'How to Order',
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
      headline: "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
      subheading: 'Reserve your flowers early. Limited availability.',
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

export function createValentinesPreset(themeId: TemplateThemeId = 'tuscan_terracotta'): CampaignPreset {
  const isSunset = themeId === 'tuscan_sunset';
  return {
    id: `valentines_2027_${themeId}`,
    categoryId: 'valentines_preorder',
    title: isSunset
      ? "Valentine's Day Preorder 2027 — Tuscan Sunset"
      : "Valentine's Day Preorder 2027 — Tuscan Terracotta",
    name: isSunset
      ? "Valentine's 2027 · Tuscan Sunset"
      : "Valentine's 2027 · Tuscan Terracotta",
    badge: "Valentine's Preorder",
    description:
      'Complete 7-slide campaign (6 main slides + separate Important Information disclaimer) for January 3–31, 2027.',
    themeId,
    layoutArchetype: 'editorial_cover',
    typographyId: isSunset ? 'romantic_heirloom' : 'tuscan_editorial',
    defaultPhotoId: 'roses_crimson_velvet',
    slidePhotos: {
      1: 'roses_crimson_velvet',
      2: 'roses_ivory_yellow',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'roses_blue_white',
      6: 'roses_blush_pink',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData(),
  };
}
