import {
  MotionAspectRatio,
  MotionCampaignConfig,
  MotionSceneConfig,
  MotionSceneTransition,
  MotionTextAnimation,
} from '../types';

export const MOTION_TRANSITION_LABELS: Record<
  MotionSceneTransition,
  { name: string; description: string }
> = {
  iris_bloom: {
    name: 'Iris Bloom Reveal',
    description: 'Circular petal aperture expands cleanly from the center.',
  },
  petal_curtain: {
    name: 'Petal Curtain Sweep',
    description: 'Velvet crimson sweep wiping gracefully across frame.',
  },
  light_flash: {
    name: 'Warm Golden Light Sweep',
    description: 'Editorial champagne optical flare bridging frames.',
  },
  cross_zoom: {
    name: 'Cinematic Cross-Zoom',
    description: 'Smooth optical push blending scenes with depth.',
  },
  split_wipe: {
    name: 'Editorial Split Wipe',
    description: 'Symmetric vertical studio curtain parting reveal.',
  },
  velvet_dissolve: {
    name: 'Velvet Dissolve',
    description: 'Slow burgundy tonal cross-fade between compositions.',
  },
  architectural_slide: {
    name: 'Architectural Slide',
    description: 'Tailored magazine-plate slide reveal.',
  },
};

export const MOTION_TEXT_ANIMATION_LABELS: Record<
  MotionTextAnimation,
  string
> = {
  editorial_rise: 'Editorial Rise & Settle',
  kinetic_split: 'Kinetic Split Reveal',
  letter_glide: 'Tracked Letter Glide',
  scale_reveal: 'Sculptural Scale Reveal',
  blur_focus: 'Soft Optical Focus',
};

export const MOTION_ASPECT_DIMENSIONS: Record<
  MotionAspectRatio,
  { width: number; height: number; label: string }
> = {
  '9:16': { width: 1080, height: 1920, label: '9:16 Reels / TikTok / Stories' },
  '4:5': { width: 1080, height: 1350, label: '4:5 Instagram Feed Portrait' },
  '16:9': { width: 1920, height: 1080, label: '16:9 Widescreen Cinema' },
  '1:1': { width: 1080, height: 1080, label: '1:1 Square Showcase' },
};

export const createDefault40sScenes = (): MotionSceneConfig[] => [
  {
    id: 'scene-1',
    sceneNumber: 1,
    title: 'Scene 1 · The Awakening',
    durationSec: 5.0,
    photoId: 'macro_rosebud_awakening',
    illustrationId: 'crimson_botanical_rose',
    kicker: "GRACE & VINE FLORAL · VALENTINE'S 2027",
    headline: 'LOVE, IN FULL BLOOM',
    subline: 'An intimate botanical awakening, stem by stem.',
    transition: 'iris_bloom',
    textAnimation: 'blur_focus',
    cameraPush: 1.12,
    petalDensity: 6,
    lightSweep: true,
    backgroundTone: 'burgundy_shadow',
  },
  {
    id: 'scene-2',
    sceneNumber: 2,
    title: 'Scene 2 · The Bloom',
    durationSec: 5.0,
    photoId: 'red_obsession_roses',
    illustrationId: 'sculptural_3d_rose',
    kicker: 'BOTANICAL TO REALITY',
    headline: 'PETAL BY PETAL',
    subline: 'Curated Ecuadorian roses conditioned for slow, radiant opening.',
    transition: 'petal_curtain',
    textAnimation: 'scale_reveal',
    cameraPush: 1.15,
    petalDensity: 14,
    lightSweep: false,
    backgroundTone: 'crimson_velvet',
  },
  {
    id: 'scene-3',
    sceneNumber: 3,
    title: 'Scene 3 · The Art of Flowers',
    durationSec: 6.0,
    photoId: 'roses_blush_pink',
    secondaryPhotoId: 'light_pink_white_roses',
    illustrationId: 'line_art_rose',
    kicker: 'RED · PINK · LIGHT PINK · WHITE · YELLOW · BLUE',
    headline: 'THE ART OF FLOWERS',
    subline: '25 to 200 fresh roses composed with balanced colour harmony.',
    transition: 'light_flash',
    textAnimation: 'kinetic_split',
    cameraPush: 1.16,
    petalDensity: 12,
    lightSweep: true,
    backgroundTone: 'tuscan_terracotta',
  },
  {
    id: 'scene-4',
    sceneNumber: 4,
    title: 'Scene 4 · Made With Love',
    durationSec: 6.0,
    photoId: 'florist_hands_wrapping',
    secondaryPhotoId: 'ribbon_babys_breath',
    illustrationId: 'babys_breath_sprig',
    kicker: 'SIGNATURE ATELIER FINISHING',
    headline: 'MADE WITH LOVE',
    subline: 'Personalized satin ribbon ($10) — complimentary on 50+ roses.',
    transition: 'cross_zoom',
    textAnimation: 'editorial_rise',
    cameraPush: 1.14,
    petalDensity: 10,
    lightSweep: false,
    backgroundTone: 'crimson_velvet',
  },
  {
    id: 'scene-5',
    sceneNumber: 5,
    title: 'Scene 5 · The Grand Reveal',
    durationSec: 6.0,
    photoId: 'grand_hundred_bouquet',
    illustrationId: 'oversized_red_bloom',
    kicker: 'UP TO 200 STEMS',
    headline: "MAKE THIS VALENTINE'S UNFORGETTABLE.",
    subline: 'Hand-tied centerpiece bouquets designed for lasting presence.',
    transition: 'split_wipe',
    textAnimation: 'letter_glide',
    cameraPush: 1.2,
    petalDensity: 18,
    lightSweep: true,
    backgroundTone: 'burgundy_shadow',
  },
  {
    id: 'scene-6',
    sceneNumber: 6,
    title: 'Scene 6 · Preorders Are Open',
    durationSec: 6.0,
    photoId: 'roses_crimson_velvet',
    illustrationId: 'corner_ornament',
    kicker: 'LIMITED SEASONAL AVAILABILITY',
    headline: "VALENTINE'S DAY PREORDERS",
    subline: 'JANUARY 3–31, 2027',
    transition: 'velvet_dissolve',
    textAnimation: 'kinetic_split',
    cameraPush: 1.12,
    petalDensity: 14,
    lightSweep: true,
    backgroundTone: 'tuscan_terracotta',
  },
  {
    id: 'scene-7',
    sceneNumber: 7,
    title: 'Scene 7 · Final Brand Reveal',
    durationSec: 6.0,
    photoId: 'scattered_crimson_petals',
    illustrationId: 'floating_petal_cascade',
    kicker: '@gvfloral',
    headline: 'RESERVE YOUR BOUQUET',
    subline: 'Rooted in Grace',
    transition: 'architectural_slide',
    textAnimation: 'editorial_rise',
    cameraPush: 1.06,
    petalDensity: 20,
    lightSweep: true,
    backgroundTone: 'ivory_finale',
    showLogoReveal: true,
  },
];

export const DEFAULT_MOTION_CAMPAIGN: MotionCampaignConfig = {
  title: 'LOVE, IN FULL BLOOM',
  aspectRatio: '9:16',
  fps: 30,
  scenes: createDefault40sScenes(),
  audio: {
    mode: 'synthesized',
    uploadedAudioUrl: null,
    uploadedAudioName: '',
    musicVolume: 0.78,
    sfxVolume: 0.65,
  },
};

export function getSceneTimelineWindows(scenes: MotionSceneConfig[]) {
  let cursor = 0;
  return scenes.map((scene) => {
    const startSec = cursor;
    const endSec = cursor + Math.max(2, scene.durationSec);
    cursor = endSec;
    return { scene, startSec, endSec };
  });
}

export function getTotalMotionDuration(scenes: MotionSceneConfig[]): number {
  return scenes.reduce((acc, s) => acc + Math.max(2, s.durationSec), 0);
}
