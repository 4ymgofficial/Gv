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
      eyebrow: overrides.eyebrow || "GRACE & VINE FLORAL · VALENTINE'S 2027 PREORDER",
      headline: overrides.headline || 'NOW OPEN',
      subHeadline: overrides.subHeadline || "VALENTINE'S DAY",
      subheading:
        overrides.subheading ||
        'Thoughtfully curated floral arrangements for someone special.',
      preOrderStart: 'Preorders: January 3–31, 2027',
      preOrderEnd: 'Limited Availability',
      ctaText: overrides.ctaText || 'Reserve Your Arrangement',
      footer: '@gvfloral',
    },
    slide2: {
      headline: overrides.slide2Headline || "Valentine's Day 2027 Preorder Menu",
      subtitle: overrides.slide2Subtitle || '25 to 200 Fresh Roses · 6 Colours',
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
      headline: overrides.slide3Headline || 'Personalisation & Add-Ons',
      subtitle: 'Signature Studio Finishing',
      leftTitle: 'Bespoke Add-Ons',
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
          detail: 'Satin keepsake ribbon printed with your personal message',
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
      subtitle: 'Reservation & Fulfillment Standards',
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
      headline: overrides.slide5Headline || 'How to Order & Payments',
      subtitle: 'Reservation Sequence',
      items: [
        'Complete the preorder form using the provided link with your contact info & pickup/delivery preference.',
        'Select your bouquet tier (25–200 roses), rose colours, and optional personalization.',
        'Receive your invoice within 24 hours & submit a 50% nonrefundable deposit to confirm.',
      ],
      paymentMethods: ['Zelle', 'Cash App', 'Venmo', 'Apple Pay'],
      orderFormLabel: 'Order Form Link',
      footer: '@gvfloral',
    },
    slide6: {
      headline: overrides.slide6Headline || "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
      subheading:
        overrides.slide6Subheading ||
        'Reserve your fresh rose arrangement early. Limited seasonal availability.',
      leftTitle: 'Preorder Window',
      leftItems: ['January 3–31, 2027', 'Pricing may increase after January 31'],
      rightTitle: 'Studio Fulfillment',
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
    id: 'val_2027_01_couture_campaign',
    categoryId: 'valentines_preorder',
    title: "01 · The Couture Campaign",
    name: 'The Couture Campaign',
    badge: 'Design 01 · Fashion House',
    description:
      'High-fashion floral lookbook pairing oversized classic typography, dramatic close-up velvet crimson photography, deep burgundy grounds, warm ivory, and restrained antique-gold hairlines.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_01_couture_campaign',
    typographyId: 'times_new_roman_classic',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'editorial_serif',
    defaultPhotoId: 'couture_crimson_stone',
    slidePhotos: {
      1: 'couture_crimson_stone',
      2: 'grand_hundred_bouquet',
      3: 'ribbon_babys_breath',
      4: 'romantic_blush_urn',
      5: 'still_life_glass_ribbon',
      6: 'red_obsession_roses',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE · COUTURE VALENTINE ’27',
      headline: "VALENTINE'S",
      subHeadline: 'Couture Release',
      subheading:
        'Curated crimson and garden rose arrangements crafted for February 14.',
      ctaText: 'Preorders Open Jan 3–31',
      slide2Headline: "Valentine's Day 2027 Preorder Menu",
      slide2Subtitle: 'Couture Rose Tiers · 25 to 200 Fresh Stems',
      slide3Headline: 'Signature Finishing & Add-Ons',
      slide4Headline: 'Preorder Policies',
      slide5Headline: 'How to Reserve & Pay',
      slide6Headline: "MAKE THIS VALENTINE'S DAY UNFORGETTABLE.",
    }),
  },
  {
    id: 'val_2027_02_botanical_arthouse',
    categoryId: 'valentines_preorder',
    title: '02 · The Botanical Art House',
    name: 'The Botanical Art House',
    badge: 'Design 02 · Fine Art Plates',
    description:
      'Large painterly botanical gouache, watercolor, and copperplate plates treated as centerpiece gallery works with fine museum captions and serene ivory proportions.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_02_botanical_arthouse',
    typographyId: 'luxury_editorial',
    pricingStyle: 'editorial_card',
    numberingStyle: 'roman_numeral',
    defaultPhotoId: 'roses_blush_pink',
    slidePhotos: {
      1: 'roses_blush_pink',
      2: 'roses_ivory_yellow',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'florist_hands_wrapping',
      6: 'grand_hundred_bouquet',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'BOTANICAL ART HOUSE · EDITION 2027',
      headline: 'FLORAL STUDIES',
      subHeadline: "Valentine's Reserve",
      subheading:
        'Painterly botanical spirit translated into bespoke rose compositions.',
      ctaText: 'Explore the 2027 Menu',
      slide2Headline: '2027 Rose Collection Menu',
      slide2Subtitle: 'Painted Atelier Plates · 25 to 200 Stems',
      slide3Headline: 'Bespoke Ribbon & Gypsophila',
      slide4Headline: 'Preorder Policies & Standards',
      slide5Headline: 'Studio Ordering Sequence',
      slide6Headline: 'LIVING BOTANICAL ART FOR FEBRUARY 14.',
    }),
  },
  {
    id: 'val_2027_03_crimson_editorial',
    categoryId: 'valentines_preorder',
    title: '03 · The Crimson Editorial',
    name: 'The Crimson Editorial',
    badge: 'Design 03 · Full-Bleed Chiaroscuro',
    description:
      'Dramatic full-bleed crimson and burgundy rose photography, rich chiaroscuro shadow contrast, confident condensed serif lockups, and bold dark-ground clarity.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_03_crimson_editorial',
    typographyId: 'fashion_campaign',
    pricingStyle: 'dark_luxury_tiles',
    numberingStyle: 'solid_badge',
    defaultPhotoId: 'red_obsession_roses',
    slidePhotos: {
      1: 'red_obsession_roses',
      2: 'macro_rosebud_awakening',
      3: 'scattered_crimson_petals',
      4: 'roses_crimson_velvet',
      5: 'couture_crimson_stone',
      6: 'grand_hundred_bouquet',
      7: 'florist_hands_wrapping',
    },
    data: createValentinesCarouselData({
      eyebrow: 'CRIMSON EDITORIAL · VALENTINE 2027',
      headline: 'RED OBSESSION',
      subHeadline: 'Preorder Now Open',
      subheading:
        'Lush velvety scarlet blooms composed in dramatic editorial contrast.',
      ctaText: 'Reserve Jan 3–31',
      slide2Headline: 'Preorder Menu · 25–200 Stems',
      slide2Subtitle: 'Velvet Rose Editions · 6 Available Colours',
      slide3Headline: 'Custom Ribbon & Letters',
      slide4Headline: 'Preorder Policies',
      slide5Headline: 'How to Order',
      slide6Headline: 'RESERVE BEFORE JANUARY 31.',
    }),
  },
  {
    id: 'val_2027_04_modern_minimalist',
    categoryId: 'valentines_preorder',
    title: '04 · The Modern Minimalist',
    name: 'The Modern Minimalist',
    badge: 'Design 04 · Quiet Luxury',
    description:
      'Restrained architectural luxury with vast ivory negative space, crisp inset floral studies, disciplined hairline typography, and effortless scannability.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_04_modern_minimalist',
    typographyId: 'vogue_couture',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'minimal_mono',
    defaultPhotoId: 'light_pink_white_roses',
    slidePhotos: {
      1: 'light_pink_white_roses',
      2: 'roses_ivory_yellow',
      3: 'ribbon_babys_breath',
      4: 'tulips_lilies',
      5: 'still_life_glass_ribbon',
      6: 'couture_crimson_stone',
      7: 'roses_blue_white',
    },
    data: createValentinesCarouselData({
      eyebrow: 'GRACE & VINE · QUIET LUXURY ’27',
      headline: "VALENTINE'S 2027",
      subHeadline: 'Preorder Collection',
      subheading:
        'Pure sculptural stems arranged with intentional silence and restraint.',
      ctaText: 'January 3–31 Release',
      slide2Headline: 'Rose Menu Index',
      slide2Subtitle: 'Eight Custom Tiers · 6 Studio Colours',
      slide3Headline: 'Custom Finishing',
      slide4Headline: 'Booking Terms',
      slide5Headline: 'Ordering Steps',
      slide6Headline: 'QUIET BEAUTY. RESERVED EARLY.',
    }),
  },
  {
    id: 'val_2027_05_romantic_garden',
    categoryId: 'valentines_preorder',
    title: '05 · The Romantic Garden',
    name: 'The Romantic Garden',
    badge: 'Design 05 · Blush & Cream Urn',
    description:
      'Soft blush, dusty rose, and warm cream garden-rose photography set within serene sunlit arches and refined script accents without clutter.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'val_05_romantic_garden',
    typographyId: 'modern_romance',
    pricingStyle: 'editorial_card',
    numberingStyle: 'circled_seal',
    defaultPhotoId: 'romantic_blush_urn',
    slidePhotos: {
      1: 'romantic_blush_urn',
      2: 'roses_blush_pink',
      3: 'ribbon_babys_breath',
      4: 'light_pink_white_roses',
      5: 'florist_hands_wrapping',
      6: 'tulips_lilies',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData({
      eyebrow: 'THE ROMANTIC GARDEN · FEB 2027',
      headline: 'Softly Curated',
      subHeadline: "Valentine's Blooms",
      subheading:
        'Heirloom blush garden roses, sweet pea fragrance, and silk keepsake ribbons.',
      ctaText: 'Reserve Before Jan 31',
      slide2Headline: 'Garden Rose Preorder Menu',
      slide2Subtitle: 'Soft Blush, Cream, Crimson & Custom Colours',
      slide3Headline: 'Ribbon & Gypsophila Details',
      slide4Headline: 'Preorder Guidelines',
      slide5Headline: 'How to Reserve',
      slide6Headline: 'TENDER BLOOMS FOR SOMEONE SPECIAL.',
    }),
  },
  {
    id: 'val_2027_06_sculptural_floral',
    categoryId: 'valentines_preorder',
    title: '06 · The Sculptural Floral',
    name: 'The Sculptural Floral',
    badge: 'Design 06 · Off-Grid Form',
    description:
      'Large floral arrangements treated as sculptural art objects—raw travertine vessels, off-grid asymmetrical blocks, and architectural shadows.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_06_sculptural_floral',
    typographyId: 'tuscan_monument',
    pricingStyle: 'badge_grid',
    numberingStyle: 'editorial_serif',
    defaultPhotoId: 'sculptural_burgundy_vase',
    slidePhotos: {
      1: 'sculptural_burgundy_vase',
      2: 'couture_crimson_stone',
      3: 'still_life_glass_ribbon',
      4: 'macro_rosebud_awakening',
      5: 'roses_blue_white',
      6: 'red_obsession_roses',
      7: 'scattered_crimson_petals',
    },
    data: createValentinesCarouselData({
      eyebrow: 'SCULPTURAL FORM · STUDIO ’27',
      headline: 'FORM & STEM',
      subHeadline: "Valentine's Release",
      subheading:
        'Living botanical architecture in deep burgundy velvet and natural stone.',
      ctaText: 'Commission Early',
      slide2Headline: 'Architectural Rose Tiers',
      slide2Subtitle: '25 to 200 Sculpted Stems · 6 Shades',
      slide3Headline: 'Sculptural Finishing & Add-Ons',
      slide4Headline: 'Commission Policies',
      slide5Headline: 'Reservation Process',
      slide6Headline: 'BOTANICAL SCULPTURE FOR VALENTINE’S.',
    }),
  },
  {
    id: 'val_2027_07_art_magazine',
    categoryId: 'valentines_preorder',
    title: '07 · The Art Magazine',
    name: 'The Art Magazine',
    badge: 'Design 07 · Indie Publication',
    description:
      'Independent floral editorial magazine spread featuring masthead rules, asymmetrical columns, dual image grids, and typographic figure indices.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_07_art_magazine',
    typographyId: 'poetic_monograph',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'minimal_mono',
    defaultPhotoId: 'florist_hands_wrapping',
    slidePhotos: {
      1: 'florist_hands_wrapping',
      2: 'roses_crimson_velvet',
      3: 'still_life_glass_ribbon',
      4: 'tulips_lilies',
      5: 'couture_crimson_stone',
      6: 'grand_hundred_bouquet',
      7: 'roses_ivory_yellow',
    },
    data: createValentinesCarouselData({
      eyebrow: 'VOL. VII · VALENTINE JOURNAL 2027',
      headline: 'THE VALENTINE',
      subHeadline: 'Issue & Menu',
      subheading:
        'An editorial lookbook of wrapped bouquets, custom colours, and studio notes.',
      ctaText: 'Preorder Jan 3–31',
      slide2Headline: 'The Preorder Menu Spread',
      slide2Subtitle: 'Fig. 02 · Eight Rose Tiers & Six Colours',
      slide3Headline: 'Fig. 03 · Finishing & Custom Art',
      slide4Headline: 'Fig. 04 · Preorder Policies',
      slide5Headline: 'Fig. 05 · Ordering Dispatch',
      slide6Headline: 'EDITION CLOSES JANUARY 31, 2027.',
    }),
  },
  {
    id: 'val_2027_08_tuscan_sunset',
    categoryId: 'valentines_preorder',
    title: '08 · The Tuscan Sunset',
    name: 'The Tuscan Sunset',
    badge: 'Design 08 · Theme B Palette',
    description:
      'Built expressly around Tuscan Sunset (#48151E, #C88A8E, #F1C3AF, #FDF8F0, #9E744B): sunlit peach and warm cream color blocking against rich dusk burgundy.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'val_08_tuscan_sunset',
    typographyId: 'warm_atelier',
    pricingStyle: 'editorial_card',
    numberingStyle: 'solid_badge',
    defaultPhotoId: 'roses_ivory_yellow',
    slidePhotos: {
      1: 'roses_ivory_yellow',
      2: 'romantic_blush_urn',
      3: 'ribbon_babys_breath',
      4: 'roses_blush_pink',
      5: 'still_life_glass_ribbon',
      6: 'roses_crimson_velvet',
      7: 'light_pink_white_roses',
    },
    data: createValentinesCarouselData({
      eyebrow: 'TUSCAN SUNSET · EDITION 2027',
      headline: 'SUNLIT PETALS',
      subHeadline: "Valentine's Release",
      subheading:
        'Warm peach light, dusty rose tones, and deep dusk burgundy devotion.',
      ctaText: 'Reserve Jan 3–31',
      slide2Headline: 'Tuscan Sunset Rose Menu',
      slide2Subtitle: '25 to 200 Stems · Six Curated Shades',
      slide3Headline: 'Ribbon & Gypsophila Craft',
      slide4Headline: 'Sunset Atelier Policies',
      slide5Headline: 'How to Reserve',
      slide6Headline: 'WARMTH, LIGHT & FRESH VALENTINE ROSES.',
    }),
  },
  {
    id: 'val_2027_09_still_life_atelier',
    categoryId: 'valentines_preorder',
    title: '09 · The Still-Life Atelier',
    name: 'The Still-Life Atelier',
    badge: 'Design 09 · Studio Craft',
    description:
      'Quiet craftsmanship captured at the florist workbench—ribbed crystal vases, unbleached linen paper, shears, trailing ribbons, and hand-tied stems.',
    themeId: 'tuscan_terracotta',
    layoutArchetype: 'val_09_still_life_atelier',
    typographyId: 'modern_heritage',
    pricingStyle: 'ledger_rows',
    numberingStyle: 'roman_numeral',
    defaultPhotoId: 'still_life_glass_ribbon',
    slidePhotos: {
      1: 'still_life_glass_ribbon',
      2: 'florist_hands_wrapping',
      3: 'ribbon_babys_breath',
      4: 'roses_crimson_velvet',
      5: 'romantic_blush_urn',
      6: 'couture_crimson_stone',
      7: 'tulips_lilies',
    },
    data: createValentinesCarouselData({
      eyebrow: 'STILL-LIFE ATELIER · HANDCRAFTED ’27',
      headline: 'HAND-TIED',
      subHeadline: 'Studio Collection',
      subheading:
        'From raw linen wrap and satin spools to your recipient’s table.',
      ctaText: 'Order Form Opens Jan 3',
      slide2Headline: 'Workbench Stem Menu',
      slide2Subtitle: 'Hand-Tied Bouquets · 25 to 200 Roses',
      slide3Headline: 'Satin Ribbon & Lettering Craft',
      slide4Headline: 'Atelier Policies',
      slide5Headline: 'Commission Steps',
      slide6Headline: 'CRAFTED BY HAND IN OUR STUDIO.',
    }),
  },
  {
    id: 'val_2027_10_statement_collection',
    categoryId: 'valentines_preorder',
    title: '10 · The Statement Collection',
    name: 'The Statement Collection',
    badge: 'Design 10 · Flagship Icon',
    description:
      'Commanding flagship identity uniting monumental edge-to-edge typography with dramatic 100-stem dome photography and unforgettable burgundy-gold presence.',
    themeId: 'tuscan_sunset',
    layoutArchetype: 'val_10_statement_collection',
    typographyId: 'bold_statement',
    pricingStyle: 'dark_luxury_tiles',
    numberingStyle: 'solid_badge',
    defaultPhotoId: 'grand_hundred_bouquet',
    slidePhotos: {
      1: 'grand_hundred_bouquet',
      2: 'couture_crimson_stone',
      3: 'ribbon_babys_breath',
      4: 'sculptural_burgundy_vase',
      5: 'florist_hands_wrapping',
      6: 'red_obsession_roses',
      7: 'roses_crimson_velvet',
    },
    data: createValentinesCarouselData({
      eyebrow: 'FLAGSHIP STATEMENT · VALENTINE 2027',
      headline: 'GRAND GESTURE',
      subHeadline: '25 TO 200 ROSES',
      subheading:
        'Unmistakable scale, velvet petals, and bespoke keepsake finishing.',
      ctaText: 'Lock Your Preorder Early',
      slide2Headline: 'Flagship Rose Preorder Menu',
      slide2Subtitle: 'Signature & Grand Bouquets · 25–200 Stems',
      slide3Headline: 'Signature Add-Ons & Complimentary Perk',
      slide4Headline: 'Essential Preorder Policies',
      slide5Headline: 'How to Reserve Now',
      slide6Headline: 'GO GRAND THIS VALENTINE’S DAY.',
    }),
  },
];

export function createValentinesPreset(themeId: TemplateThemeId = 'tuscan_terracotta'): CampaignPreset {
  return (
    VALENTINES_CURATED_PRESETS.find((p) => p.themeId === themeId) || VALENTINES_CURATED_PRESETS[0]
  );
}
