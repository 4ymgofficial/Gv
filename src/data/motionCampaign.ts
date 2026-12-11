import {
  MotionAspectRatio,
  MotionAudioStyleId,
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
    name: 'Gold-Rim Iris Bloom',
    description: 'Circular floral aperture with antique gold ring expands cleanly from center.',
  },
  petal_curtain: {
    name: 'Velvet Curtain Sweep',
    description: 'Deep crimson curtain with champagne trim gliding across frame.',
  },
  light_flash: {
    name: 'Champagne Light Flare',
    description: 'Warm golden optical bloom bridging luminous floral frames.',
  },
  cross_zoom: {
    name: 'Cinematic Cross-Zoom',
    description: 'Silky optical depth push dissolving effortlessly between scenes.',
  },
  split_wipe: {
    name: 'Editorial Split Reveal',
    description: 'Symmetric atelier doors parting horizontally with gold hairline border.',
  },
  velvet_dissolve: {
    name: 'Burgundy Velvet Dissolve',
    description: 'Smooth rich burgundy cross-fade between romantic compositions.',
  },
  architectural_slide: {
    name: 'Architectural Linen Slide',
    description: 'Tailored ivory stationery plate gliding in cleanly for final reveal.',
  },
};

export const MOTION_TEXT_ANIMATION_LABELS: Record<
  MotionTextAnimation,
  string
> = {
  editorial_rise: 'Masked Editorial Rise',
  kinetic_split: 'Kinetic Rule & Split Reveal',
  letter_glide: 'Tracked Letter-Spacing Glide',
  scale_reveal: 'Optical Scale Settle',
  blur_focus: 'Luminous Focus Settle',
};

export const MOTION_ASPECT_DIMENSIONS: Record<
  MotionAspectRatio,
  { width: number; height: number; shortLabel: string; platformTag: string; label: string }
> = {
  '9:16': {
    width: 1080,
    height: 1920,
    shortLabel: '9:16 Reel',
    platformTag: 'TikTok · Reels · Stories',
    label: '9:16 Reels / TikTok / Stories',
  },
  '4:5': {
    width: 1080,
    height: 1350,
    shortLabel: '4:5 Portrait',
    platformTag: 'Instagram Feed',
    label: '4:5 Instagram Feed Portrait',
  },
  '1:1': {
    width: 1080,
    height: 1080,
    shortLabel: '1:1 Square',
    platformTag: 'Instagram · Facebook',
    label: '1:1 Square Showcase',
  },
  '16:9': {
    width: 1920,
    height: 1080,
    shortLabel: '16:9 Wide',
    platformTag: 'YouTube · Web Hero',
    label: '16:9 Widescreen Cinema',
  },
};

export const MOTION_AUDIO_STYLES: Record<
  MotionAudioStyleId,
  { name: string; description: string }
> = {
  emotional_piano_sfx: {
    name: 'Emotional Piano + SFX',
    description: 'Expressive felted grand piano melody, warm hall strings & reel transition chimes.',
  },
  velvet_piano_chill: {
    name: 'Intimate Solo Piano',
    description: 'Warm, nostalgic midnight grand piano arpeggios with delicate sparkle cues.',
  },
  cinematic_rose_strings: {
    name: 'Cinematic Piano & Strings',
    description: 'Lush sweeping orchestral pads paired with romantic piano octaves & sub swells.',
  },
};

/**
 * 7-Scene 40.0-Second Master Storyboard specifically engineered to promote
 * Grace & Vine Floral — Valentine's Day Preorder 2027.
 */
export const createDefault40sScenes = (): MotionSceneConfig[] => [
  {
    id: 'scene-1',
    sceneNumber: 1,
    title: "Scene 1 · Valentine's 2027 Hook",
    durationSec: 5.0,
    photoId: 'macro_rosebud_awakening',
    illustrationId: 'crimson_botanical_rose',
    kicker: "GRACE & VINE FLORAL · JAN 3 – 31, 2027",
    headline: "VALENTINE'S PREORDER",
    subline: 'Love, in full bloom — reserve early while seasonal tiers remain open.',
    transition: 'iris_bloom',
    textAnimation: 'blur_focus',
    cameraPush: 1.14,
    petalDensity: 8,
    lightSweep: true,
    backgroundTone: 'burgundy_shadow',
  },
  {
    id: 'scene-2',
    sceneNumber: 2,
    title: 'Scene 2 · Rose Tiers & Pricing',
    durationSec: 5.5,
    photoId: 'red_obsession_roses',
    illustrationId: 'sculptural_3d_rose',
    kicker: '25 TO 100 FRESH ROSES',
    headline: "VALENTINE'S DAY PREORDER MENU",
    subline: '25 ($95) · 50 ($185) · 75 ($275) · 100 ($365) — complimentary ribbon on 50+ stems.',
    transition: 'petal_curtain',
    textAnimation: 'scale_reveal',
    cameraPush: 1.15,
    petalDensity: 12,
    lightSweep: true,
    backgroundTone: 'crimson_velvet',
  },
  {
    id: 'scene-3',
    sceneNumber: 3,
    title: 'Scene 3 · 6 Signature Colours',
    durationSec: 5.5,
    photoId: 'roses_blush_pink',
    secondaryPhotoId: 'light_pink_white_roses',
    illustrationId: 'line_art_rose',
    kicker: 'CUSTOM COLOUR PALETTES',
    headline: 'SIX BESPOKE SHADES',
    subline: 'Red, Pink, Light Pink, Yellow, White & Blue — tailored to your bouquet size.',
    transition: 'light_flash',
    textAnimation: 'letter_glide',
    cameraPush: 1.16,
    petalDensity: 12,
    lightSweep: true,
    backgroundTone: 'tuscan_terracotta',
  },
  {
    id: 'scene-4',
    sceneNumber: 4,
    title: 'Scene 4 · Atelier Finishing',
    durationSec: 6.0,
    photoId: 'florist_hands_wrapping',
    secondaryPhotoId: 'ribbon_babys_breath',
    illustrationId: 'babys_breath_sprig',
    kicker: 'CUSTOM PERSONALIZATION',
    headline: 'MADE WITH LOVE',
    subline: "Personalized ribbon ($10) & baby's breath letters or numbers ($15 each).",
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
    title: 'Scene 5 · The Grand 100-Rose Reveal',
    durationSec: 6.0,
    photoId: 'grand_hundred_bouquet',
    illustrationId: 'oversized_red_bloom',
    kicker: 'STATEMENT BOUQUETS UP TO 100 ROSES',
    headline: "MAKE VALENTINE'S UNFORGETTABLE",
    subline: 'Sculpted centerpiece bouquets wrapped in archival Tuscan linen & silk ribbon.',
    transition: 'split_wipe',
    textAnimation: 'kinetic_split',
    cameraPush: 1.2,
    petalDensity: 18,
    lightSweep: true,
    backgroundTone: 'burgundy_shadow',
  },
  {
    id: 'scene-6',
    sceneNumber: 6,
    title: 'Scene 6 · How To Book & Payments',
    durationSec: 6.0,
    photoId: 'roses_crimson_velvet',
    illustrationId: 'corner_ornament',
    kicker: 'LIMITED SEASONAL AVAILABILITY · CLOSE JAN 31',
    headline: 'RESERVE YOUR ORDER',
    subline: '50% deposit confirms your slot — pricing may increase after January 31, 2027.',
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
    title: 'Scene 7 · Preorder Finale & Logo',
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

export interface MotionVibePreset {
  id: string;
  name: string;
  description: string;
  apply: (scenes: MotionSceneConfig[]) => MotionSceneConfig[];
}

export const MOTION_VIBE_PRESETS: MotionVibePreset[] = [
  {
    id: 'valentines_editorial',
    name: "Valentine's 2027 Promo",
    description: 'Signature terracotta & crimson campaign showcasing prices, colours & booking.',
    apply: () => createDefault40sScenes(),
  },
  {
    id: 'velvet_nocturne',
    name: 'Velvet Nocturne',
    description: 'Moody dark oxblood chiaroscuro with champagne light sweeps & intense zooms.',
    apply: () =>
      createDefault40sScenes().map((s, idx) => ({
        ...s,
        backgroundTone: idx === 6 ? 'ivory_finale' : idx % 2 === 0 ? 'burgundy_shadow' : 'crimson_velvet',
        lightSweep: true,
        petalDensity: Math.min(26, s.petalDensity + 6),
        cameraPush: Math.min(1.24, s.cameraPush + 0.04),
      })),
  },
  {
    id: 'tuscan_sunset_glow',
    name: 'Tuscan Sunset Glow',
    description: 'Sunlit terracotta & blush peony palette with airy floral motion.',
    apply: () =>
      createDefault40sScenes().map((s, idx) => ({
        ...s,
        backgroundTone: idx === 6 ? 'ivory_finale' : idx % 2 === 0 ? 'tuscan_terracotta' : 'crimson_velvet',
        photoId: idx === 0 ? 'roses_blush_pink' : idx === 1 ? 'tulips_lilies' : s.photoId,
        lightSweep: true,
      })),
  },
];

export const DEFAULT_MOTION_CAMPAIGN: MotionCampaignConfig = {
  title: "VALENTINE'S PREORDER 2027 — LOVE, IN FULL BLOOM",
  aspectRatio: '9:16',
  fps: 30,
  scenes: createDefault40sScenes(),
  audio: {
    mode: 'synthesized',
    audioStyle: 'emotional_piano_sfx',
    uploadedAudioUrl: null,
    uploadedAudioName: '',
    musicVolume: 0.82,
    sfxVolume: 0.72,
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
