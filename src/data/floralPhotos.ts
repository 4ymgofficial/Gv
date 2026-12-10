import { BrandColors, FloralPhotoAsset, FloralPhotoId } from '../types';

import rosesCrimsonVelvetImg from '../assets/images/roses_crimson_velvet_bouquet_1796693165477.jpg';
import grandHundredBouquetImg from '../assets/images/grand_hundred_rose_bouquet_1796694598142.jpg';
import macroRosebudImg from '../assets/images/macro_crimson_rosebud_awakening_1796694597419.jpg';
import redObsessionImg from '../assets/images/red_obsession_roses_closeup_1796694598228.jpg';
import floristWrappingImg from '../assets/images/florist_hands_wrapping_bouquet_1796694597918.jpg';
import rosesBlushPinkImg from '../assets/images/roses_blush_pink_garden_1796693165509.jpg';
import lightPinkWhiteImg from '../assets/images/light_pink_white_roses_romance_1796694598934.jpg';
import rosesIvoryYellowImg from '../assets/images/roses_ivory_yellow_duo_1796693165517.jpg';
import ribbonBabysBreathImg from '../assets/images/ribbon_babys_breath_detail_1796693166653.jpg';
import tulipsLiliesImg from '../assets/images/tulips_lilies_editorial_1796693166514.jpg';
import rosesBlueWhiteImg from '../assets/images/blue_white_luxury_roses_1796693166538.jpg';
import scatteredPetalsImg from '../assets/images/scattered_crimson_rose_petals_1796694598732.jpg';
import sculpturalBurgundyVaseImg from '../assets/images/sculptural_burgundy_rose_vase_1796891675384.jpg';
import stillLifeGlassRibbonImg from '../assets/images/still_life_glass_vase_ribbon_1796891678436.jpg';
import romanticBlushGardenImg from '../assets/images/romantic_blush_garden_window_1796891679172.jpg';
import coutureCrimsonStoneImg from '../assets/images/couture_crimson_rose_editorial_1796891677383.jpg';

export type RealFloralPhotoId =
  | 'couture_crimson_stone'
  | 'sculptural_burgundy_vase'
  | 'still_life_glass_ribbon'
  | 'romantic_blush_urn'
  | 'all_rose_4bouquet_special'
  | 'roses_crimson_velvet'
  | 'grand_hundred_bouquet'
  | 'roses_blush_pink'
  | 'light_pink_white_roses'
  | 'florist_hands_wrapping'
  | 'red_obsession_roses'
  | 'roses_ivory_yellow'
  | 'tulips_lilies'
  | 'roses_blue_white'
  | 'ribbon_babys_breath'
  | 'macro_rosebud_awakening'
  | 'scattered_crimson_petals';

/**
 * 17 Real Flower Photography Assets ONLY.
 * Large painted & engraved botanical plates live cleanly in floralArtwork.ts.
 */
export const FLORAL_PHOTOS: Record<RealFloralPhotoId, FloralPhotoAsset> = {
  couture_crimson_stone: {
    id: 'couture_crimson_stone',
    title: 'Couture Crimson Garden Roses in Stone',
    subject: 'Velvet burgundy and oxblood garden roses in matte bronze-stone urn under crisp studio daylight',
    src: coutureCrimsonStoneImg,
    alt: 'Couture crimson and burgundy garden roses in stone vessel beside sunlit window',
    tags: ['Couture', 'Crimson', 'Editorial', 'Daylight'],
  },
  sculptural_burgundy_vase: {
    id: 'sculptural_burgundy_vase',
    title: 'Sculptural Travertine & Velvet Rose Study',
    subject: 'Asymmetrical long-stem deep burgundy velvet roses in raw travertine vessel with architectural shadows',
    src: sculpturalBurgundyVaseImg,
    alt: 'Asymmetrical sculptural deep burgundy roses arranged in raw travertine stone vase',
    tags: ['Sculptural', 'Travertine', 'Burgundy', 'Architectural'],
  },
  still_life_glass_ribbon: {
    id: 'still_life_glass_ribbon',
    title: 'Atelier Workbench · Glass Vase & Satin Ribbon',
    subject: 'Fresh crimson and blush garden roses beside fluted crystal vase, linen wrap sheets, and trailing satin ribbons',
    src: stillLifeGlassRibbonImg,
    alt: 'Floral studio still life with crimson roses, ribbed glass vase, linen paper, and satin ribbons',
    tags: ['Still Life', 'Ribbon', 'Workbench', 'Linen'],
  },
  romantic_blush_urn: {
    id: 'romantic_blush_urn',
    title: 'Heirloom Blush Garden Urn by Sheer Linen',
    subject: 'Soft blush pink, dusty rose, and warm cream cabbage garden roses in fluted ceramic urn beside sheer curtains',
    src: romanticBlushGardenImg,
    alt: 'Romantic heirloom blush and cream garden roses in fluted ceramic urn by sunlit window',
    tags: ['Romantic Garden', 'Blush Rose', 'Heirloom', 'Urn'],
  },
  all_rose_4bouquet_special: {
    id: 'all_rose_4bouquet_special',
    title: 'All Rose Bouquets (4-Bouquet Showcase)',
    subject: 'Signature pink, crimson, blush ombre & ivory/rose luxury wrapped bouquets',
    src: '/assets/aistudio/SmartSelect_20261209-204807_Instagram_Lite_527356d8.jpg',
    alt: 'Real luxury 4-bouquet presentation of pink, red, and white rose wraps',
    tags: ['4 Bouquets', 'All Rose Bouquets', 'Valentines Special'],
  },
  roses_crimson_velvet: {
    id: 'roses_crimson_velvet',
    title: 'Crimson Velvet Wrapped Bouquet',
    subject: 'Deep red velvet roses hand-wrapped in cream parchment with burgundy satin ribbon',
    src: rosesCrimsonVelvetImg,
    alt: 'Real luxury bouquet of deep crimson velvet roses wrapped in ivory paper with burgundy ribbon',
    tags: ['Wrapped Bouquet', 'Red Roses', 'Valentines'],
  },
  grand_hundred_bouquet: {
    id: 'grand_hundred_bouquet',
    title: 'The Grand 100-Rose Dome Bouquet',
    subject: 'Statement hundred-stem red & blush rose dome wrapped in linen with trailing ribbon',
    src: grandHundredBouquetImg,
    alt: 'Grand luxury bouquet of 100 red and blush garden roses wrapped in linen paper',
    tags: ['100 Roses', 'Luxury Bouquet', 'Grand'],
  },
  roses_blush_pink: {
    id: 'roses_blush_pink',
    title: "Blush Rose & Baby's Breath Bouquet",
    subject: "Romantic blush pink garden roses with fresh eucalyptus and baby's breath cloud",
    src: rosesBlushPinkImg,
    alt: 'Hand-tied blush pink rose bouquet accented with babys breath and satin ribbon',
    tags: ['Blush Pink', "Baby's Breath", 'Romantic'],
  },
  light_pink_white_roses: {
    id: 'light_pink_white_roses',
    title: 'Light Pink & Ivory Silk Bouquet',
    subject: 'Soft pastel pink and ivory cream garden roses gathered in flowing silk ribbon',
    src: lightPinkWhiteImg,
    alt: 'Light pink and ivory cream luxury roses arranged with flowing blush ribbon',
    tags: ['Light Pink', 'Ivory', 'Gift Bouquet'],
  },
  florist_hands_wrapping: {
    id: 'florist_hands_wrapping',
    title: 'Florist Studio Bouquet Wrapping',
    subject: 'Artisan florist hands finishing a lush rose bouquet in linen paper wrap',
    src: floristWrappingImg,
    alt: 'Florist hands wrapping fresh rose bouquet in crisp studio parchment paper',
    tags: ['Wrapped', 'Atelier', 'Handmade'],
  },
  red_obsession_roses: {
    id: 'red_obsession_roses',
    title: 'Red Obsession Rose Cluster',
    subject: 'Rich velvety scarlet and deep crimson garden roses in full romantic bloom',
    src: redObsessionImg,
    alt: 'Closeup luxury arrangement of rich crimson red velvet roses',
    tags: ['Red Roses', 'Velvet', 'Editorial'],
  },
  roses_ivory_yellow: {
    id: 'roses_ivory_yellow',
    title: 'Ivory & Champagne Rose Bouquet',
    subject: 'Sunlit ivory cream and buttery yellow garden roses with crisp foliage',
    src: rosesIvoryYellowImg,
    alt: 'Ivory white and soft yellow luxury garden rose bouquet',
    tags: ['Ivory', 'Yellow Roses', 'Tuscan'],
  },
  tulips_lilies: {
    id: 'tulips_lilies',
    title: 'French Tulips & Lilies Arrangement',
    subject: 'Seasonal blush French tulips and white oriental lilies arranged cleanly',
    src: tulipsLiliesImg,
    alt: 'Editorial bouquet of blush French tulips and crisp white lilies',
    tags: ['Tulips', 'Lilies', 'Seasonal'],
  },
  roses_blue_white: {
    id: 'roses_blue_white',
    title: 'Midnight Blue & White Rose Bouquet',
    subject: 'Bespoke sapphire-blue tinted roses contrasted with pure white roses',
    src: rosesBlueWhiteImg,
    alt: 'Bespoke deep blue and crisp white luxury roses bouquet',
    tags: ['Blue Roses', 'White', 'Bespoke'],
  },
  ribbon_babys_breath: {
    id: 'ribbon_babys_breath',
    title: "Silk Ribbon & Baby's Breath",
    subject: "Delicate gypsophila cloud gathered with hand-tied satin personalized ribbon",
    src: ribbonBabysBreathImg,
    alt: 'Fresh babys breath detail finished with luxury satin ribbon',
    tags: ['Ribbon', "Baby's Breath", 'Add-On'],
  },
  macro_rosebud_awakening: {
    id: 'macro_rosebud_awakening',
    title: 'Crimson Rosebud Awakening',
    subject: 'Intimate macro portrait of a velvety red rose unfurling under moody light',
    src: macroRosebudImg,
    alt: 'Macro study of a deep red velvet rosebud opening in dramatic lighting',
    tags: ['Macro Bloom', 'Red Rose', 'Moody'],
  },
  scattered_crimson_petals: {
    id: 'scattered_crimson_petals',
    title: 'Velvet Crimson Petals',
    subject: 'Curled deep red rose petals drifting over warm parchment surface',
    src: scatteredPetalsImg,
    alt: 'Velvet crimson rose petals scattered naturally across warm linen surface',
    tags: ['Petals', 'Still Life', 'Romantic'],
  },
};

const LEGACY_PHOTO_FALLBACK: Record<string, RealFloralPhotoId> = {
  bouquet_blush_peony: 'roses_blush_pink',
  bouquet_crimson_atelier: 'roses_crimson_velvet',
  bouquet_crimson_rose: 'macro_rosebud_awakening',
  bouquet_white_lily: 'tulips_lilies',
};

export const FLORAL_PHOTO_LIST: FloralPhotoAsset[] = Object.values(FLORAL_PHOTOS);

export function getFloralPhoto(id?: string, _colors?: BrandColors): FloralPhotoAsset {
  if (id && id in FLORAL_PHOTOS) {
    return FLORAL_PHOTOS[id as RealFloralPhotoId];
  }
  if (id && id in LEGACY_PHOTO_FALLBACK) {
    return FLORAL_PHOTOS[LEGACY_PHOTO_FALLBACK[id]];
  }
  return FLORAL_PHOTOS.couture_crimson_stone;
}
