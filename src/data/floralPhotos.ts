import { BrandColors, FloralPhotoAsset, FloralPhotoId } from '../types';
import { PHOTO_SLOT_TO_VECTOR_ID, vectorFloralToDataUrl } from './vectorFloralArt';

/**
 * 12 Editorial Vector Floral Scenes (Zero real photography / zero AI raster blotches).
 * Maps every campaign template, collection, and motion scene seamlessly to scalable crisp vector art.
 */
export const FLORAL_PHOTOS: Record<FloralPhotoId, FloralPhotoAsset> = {
  roses_crimson_velvet: {
    id: 'roses_crimson_velvet',
    title: 'Velvet Crimson Garden Rose',
    subject: 'Sculpted vector crimson rose on warm linen & cypress leaves',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.roses_crimson_velvet, undefined, true),
    alt: 'Editorial vector illustration of a crimson velvet garden rose with dark cypress foliage',
    tags: ['Red Roses', 'Velvet Vector', 'Editorial', 'Valentines'],
  },
  grand_hundred_bouquet: {
    id: 'grand_hundred_bouquet',
    title: 'The Grand 100-Bloom Vector Study',
    subject: 'Full dome vector bouquet wrapped in archival linen & burgundy bow',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.grand_hundred_bouquet, undefined, true),
    alt: 'Vector botanical bouquet of crimson, blush, and ivory garden roses tied in burgundy silk ribbon',
    tags: ['Grand Bouquet', 'Bouquet', 'Luxury', 'Vector'],
  },
  macro_rosebud_awakening: {
    id: 'macro_rosebud_awakening',
    title: 'Nocturne Rosebud Chiaroscuro',
    subject: 'Deep burgundy twilight rosebud framed by antique gold contour',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.macro_rosebud_awakening, undefined, true),
    alt: 'Dark dramatic vector botanical study of a velvet crimson rosebud with gold linework',
    tags: ['Moody', 'Red Rosebud', 'Cinematic', 'Motion'],
  },
  red_obsession_roses: {
    id: 'red_obsession_roses',
    title: 'Crimson Obsession Mosaic',
    subject: 'Rich multi-bloom crimson rose mosaic on deep oxblood ground',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.red_obsession_roses, undefined, true),
    alt: 'Dense tonal crimson and burgundy vector garden rose cluster illustration',
    tags: ['Red Roses', 'Cluster', 'Bold', 'Editorial'],
  },
  florist_hands_wrapping: {
    id: 'florist_hands_wrapping',
    title: 'Atelier Parchment Bouquet Study',
    subject: 'Architectural folded ivory cone cradling deep red roses & silk bow',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.florist_hands_wrapping, undefined, true),
    alt: 'Vector editorial illustration of an atelier rose bouquet wrapped in ivory parchment with burgundy ribbon',
    tags: ['Wrapped', 'Ribbon', 'Atelier Craft'],
  },
  roses_blush_pink: {
    id: 'roses_blush_pink',
    title: 'Double Blush Peony & Olive Crest',
    subject: 'Dusty-rose ruffled vector peony paired with Tuscan olive stems',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.roses_blush_pink, undefined, true),
    alt: 'Editorial vector illustration of a blush peony and olive sprig botanical study',
    tags: ['Blush', 'Peonies', 'Romantic', 'Vector'],
  },
  light_pink_white_roses: {
    id: 'light_pink_white_roses',
    title: 'English Blush Spray & Bud',
    subject: 'Sweeping light pink and cream heirloom rose vector branch',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.light_pink_white_roses, undefined, true),
    alt: 'Soft light pink and ivory English garden rose vector spray illustration',
    tags: ['Light Pink', 'Ivory Roses', 'Soft Editorial'],
  },
  roses_ivory_yellow: {
    id: 'roses_ivory_yellow',
    title: 'Ivory & Champagne Garden Duo',
    subject: 'Warm ivory and antique champagne vector garden roses with gold tie',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.roses_ivory_yellow, undefined, true),
    alt: 'Botanical vector study of ivory and champagne garden roses with antique gold bow',
    tags: ['Ivory', 'Champagne', 'Tuscan'],
  },
  ribbon_babys_breath: {
    id: 'ribbon_babys_breath',
    title: "Silk Ribbon & Baby's Breath Vector",
    subject: "Hand-drawn gypsophila cloud gathered in flowing satin blush ribbon",
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.ribbon_babys_breath, undefined, true),
    alt: 'Copperplate vector drawing of delicate babys breath stems tied with a blush silk bow',
    tags: ['Ribbon', "Baby's Breath", 'Copperplate'],
  },
  tulips_lilies: {
    id: 'tulips_lilies',
    title: 'Arching French Tulip Spray',
    subject: 'Sculptural terracotta and blush French tulips rising over sage leaves',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.tulips_lilies, undefined, true),
    alt: 'Gouache-style vector botanical illustration of arching French tulips in terracotta and burgundy',
    tags: ['Tulips', 'Terracotta', 'Architectural'],
  },
  roses_blue_white: {
    id: 'roses_blue_white',
    title: 'Midnight Cobalt & Ivory Study',
    subject: 'Indigo-slate couture rose paired with ivory garden bloom',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.roses_blue_white, undefined, true),
    alt: 'Editorial vector study of deep indigo blue and ivory roses on dark botanical background',
    tags: ['Midnight Blue', 'Ivory', 'Bespoke'],
  },
  scattered_crimson_petals: {
    id: 'scattered_crimson_petals',
    title: 'Fallen Velvet Petals Study',
    subject: 'Asymmetric still-life drift of curled crimson & blush vector petals',
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID.scattered_crimson_petals, undefined, true),
    alt: 'Vector still-life illustration of curled scarlet and blush rose petals on warm ivory parchment',
    tags: ['Petals', 'Still Life', 'Romantic'],
  },
};

export const FLORAL_PHOTO_LIST: FloralPhotoAsset[] = Object.values(FLORAL_PHOTOS);

export function getFloralPhoto(id?: string, colors?: BrandColors): FloralPhotoAsset {
  const key = (id && id in FLORAL_PHOTOS ? id : 'roses_crimson_velvet') as FloralPhotoId;
  const base = FLORAL_PHOTOS[key];
  if (!colors) return base;
  return {
    ...base,
    src: vectorFloralToDataUrl(PHOTO_SLOT_TO_VECTOR_ID[key], colors, true),
  };
}
