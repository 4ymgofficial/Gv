import { FloralPhotoAsset, FloralPhotoId } from '../types';

import crimsonRosesImg from '../assets/images/roses_crimson_velvet_bouquet_1796693165477.jpg';
import blushGardenImg from '../assets/images/roses_blush_pink_garden_1796693165509.jpg';
import ivoryYellowImg from '../assets/images/roses_ivory_yellow_duo_1796693165517.jpg';
import ribbonBabysBreathImg from '../assets/images/ribbon_babys_breath_detail_1796693166653.jpg';
import tulipsLiliesImg from '../assets/images/tulips_lilies_editorial_1796693166514.jpg';
import blueWhiteRosesImg from '../assets/images/blue_white_luxury_roses_1796693166538.jpg';

import macroRosebudImg from '../assets/images/macro_crimson_rosebud_awakening_1796694597419.jpg';
import floristHandsImg from '../assets/images/florist_hands_wrapping_bouquet_1796694597918.jpg';
import redObsessionImg from '../assets/images/red_obsession_roses_closeup_1796694598228.jpg';
import grandBouquetImg from '../assets/images/grand_hundred_rose_bouquet_1796694598142.jpg';
import lightPinkWhiteImg from '../assets/images/light_pink_white_roses_romance_1796694598934.jpg';
import scatteredPetalsImg from '../assets/images/scattered_crimson_rose_petals_1796694598732.jpg';

export const FLORAL_PHOTOS: Record<FloralPhotoId, FloralPhotoAsset> = {
  roses_crimson_velvet: {
    id: 'roses_crimson_velvet',
    title: 'Crimson Velvet Roses',
    subject: 'Deep red Ecuadorian roses in ivory paper with burgundy satin ribbon',
    src: crimsonRosesImg,
    alt: 'Editorial luxury bouquet of deep crimson and velvet red roses wrapped in ivory cotton paper with burgundy satin ribbon',
    tags: ['Red Roses', 'Velvet', 'Valentines', 'Wrapping'],
  },
  grand_hundred_bouquet: {
    id: 'grand_hundred_bouquet',
    title: 'The Grand 100-Rose Bouquet',
    subject: 'Oversized 100-stem dome bouquet of crimson and blush roses in pleated linen',
    src: grandBouquetImg,
    alt: 'Opulent oversized bouquet of 100 red and blush garden roses wrapped in warm ivory linen with burgundy silk bow',
    tags: ['Grand Bouquet', 'Red Roses', 'Pink Roses', 'Luxury'],
  },
  macro_rosebud_awakening: {
    id: 'macro_rosebud_awakening',
    title: 'Crimson Rosebud Macro',
    subject: 'Velvet deep red rosebud emerging from burgundy shadow with golden rim light',
    src: macroRosebudImg,
    alt: 'Extreme macro studio photo of crimson red rosebud unfolding with subtle dew and golden edge lighting',
    tags: ['Close-Up', 'Red Roses', 'Cinematic', 'Motion'],
  },
  red_obsession_roses: {
    id: 'red_obsession_roses',
    title: 'Red Obsession Bloom Wall',
    subject: 'Full-frame tonal crimson and scarlet garden rose study',
    src: redObsessionImg,
    alt: 'Overhead fill-frame composition of tightly arranged deep red and burgundy Ecuadorian garden roses',
    tags: ['Red Roses', 'Close-Up', 'Editorial'],
  },
  florist_hands_wrapping: {
    id: 'florist_hands_wrapping',
    title: 'Atelier Hands & Satin Ribbon',
    subject: 'Florist hands tying warm ivory ribbon around red & pink roses with baby’s breath',
    src: floristHandsImg,
    alt: 'Florist hands tying an ivory satin ribbon around a bouquet of red and blush roses with baby’s breath',
    tags: ['Hands Arranging', 'Wrapping', 'Ribbon', "Baby's Breath"],
  },
  roses_blush_pink: {
    id: 'roses_blush_pink',
    title: "Blush Garden Roses & Baby's Breath",
    subject: "Soft blush pink garden roses paired with delicate baby's breath clouds",
    src: blushGardenImg,
    alt: 'Soft blush pink and pale rose garden roses arranged with delicate white babys breath in Tuscan sunlight',
    tags: ['Pink Roses', 'Light Pink', "Baby's Breath", 'Romantic'],
  },
  light_pink_white_roses: {
    id: 'light_pink_white_roses',
    title: 'Light Pink & White Garden Study',
    subject: 'Pastel light pink roses and crisp white roses tied with blush silk ribbon',
    src: lightPinkWhiteImg,
    alt: 'Airy bouquet of light pink roses, white garden roses, and baby’s breath with blush silk ribbon on warm cream stone',
    tags: ['Light Pink', 'White Roses', "Baby's Breath", 'Ribbon'],
  },
  roses_ivory_yellow: {
    id: 'roses_ivory_yellow',
    title: 'Ivory & Butter Yellow Roses',
    subject: 'Creamy white roses and butter yellow roses with champagne satin bow',
    src: ivoryYellowImg,
    alt: 'Creamy white and warm yellow roses styled on travertine stone with champagne satin ribbon',
    tags: ['White Roses', 'Yellow Roses', 'Champagne', 'Sunlight'],
  },
  ribbon_babys_breath: {
    id: 'ribbon_babys_breath',
    title: "Satin Ribbon & Baby's Breath Detail",
    subject: "Hand-tied silk blush ribbon around baby's breath and soft pink roses",
    src: ribbonBabysBreathImg,
    alt: 'Editorial macro photograph of hand-tied silk satin ribbon around fresh white babys breath and blush roses',
    tags: ['Ribbon', "Baby's Breath", 'Pink Roses', 'Close-Up'],
  },
  tulips_lilies: {
    id: 'tulips_lilies',
    title: 'Tulips, Lilies & Peach Garden Roses',
    subject: 'Sculptural arrangement of French tulips, white lilies, and peach roses',
    src: tulipsLiliesImg,
    alt: 'French blush tulips, white oriental lilies, and peach garden roses against warm terracotta plaster',
    tags: ['Tulips', 'Lilies', 'Peach Roses', 'Terracotta'],
  },
  roses_blue_white: {
    id: 'roses_blue_white',
    title: 'Midnight Blue & White Roses',
    subject: 'Bespoke royal blue and pure white roses in ivory paper with bronze ribbon',
    src: blueWhiteRosesImg,
    alt: 'Royal blue roses and crisp white roses wrapped in textured ivory paper with antique bronze satin ribbon',
    tags: ['Blue Roses', 'White Roses', 'Wrapping', 'Editorial'],
  },
  scattered_crimson_petals: {
    id: 'scattered_crimson_petals',
    title: 'Crimson & Blush Rose Petals',
    subject: 'Velvet crimson and muted blush rose petals across warm parchment paper',
    src: scatteredPetalsImg,
    alt: 'Still life photograph of fresh crimson and blush rose petals scattered on handmade parchment in warm afternoon shadow',
    tags: ['Rose Petals', 'Close-Up', 'Parchment'],
  },
};

export const FLORAL_PHOTO_LIST: FloralPhotoAsset[] = Object.values(FLORAL_PHOTOS);

export function getFloralPhoto(id?: string): FloralPhotoAsset {
  if (id && id in FLORAL_PHOTOS) {
    return FLORAL_PHOTOS[id as FloralPhotoId];
  }
  return FLORAL_PHOTOS.roses_crimson_velvet;
}
