import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Grid,
  Hash,
  Heart,
  MessageSquare,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  Share2,
  Smartphone,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';

import {
  BrandAssetsState,
  BrandColors,
  CalendarPlatform,
  CampaignPostStatus,
  CampaignPreset,
  CarouselData,
  PlannedCampaignItem,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import { SlideRenderer } from './SlideRenderer';
import { SocialPlatformIcon, SocialPlatformKey } from './SocialIcons';

export interface SocialMediaCompanionSuiteProps {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
  brandAssets: BrandAssetsState;
  activePreset?: CampaignPreset | null;
  currentSlideId: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  slideCount: number;
  onSelectSlide: (slideId: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
  triggerNotification: (msg: string) => void;
  aspectRatio: SlideAspectRatio;
  onRequestUploadLogo?: () => void;
}

export type CompanionSubTab =
  | 'mockup'
  | 'ai_gen'
  | 'calendar'
  | 'captions'
  | 'hashtags'
  | 'engagement'
  | 'reels'
  | 'alttext';

export type MockupPlatform =
  | 'instagram_feed'
  | 'instagram_story'
  | 'instagram_reels'
  | 'tiktok'
  | 'pinterest'
  | 'facebook'
  | 'whatsapp_status';

export type LanguageCode = 'en' | 'fr' | 'it' | 'es';

const CALENDAR_STORAGE_KEY = 'gv_floral_campaign_calendar_v1';

const PLATFORM_OPTIONS: CalendarPlatform[] = [
  'Instagram Feed',
  'Instagram Stories',
  'Instagram Reels',
  'TikTok',
  'Pinterest',
  'Facebook',
  'WhatsApp Status',
];

const PLATFORM_LIMITS: Record<string, { maxChars: number; maxHashtags: number; label: string }> = {
  instagram: { maxChars: 2200, maxHashtags: 30, label: 'Instagram' },
  tiktok: { maxChars: 4000, maxHashtags: 6, label: 'TikTok' },
  pinterest: { maxChars: 500, maxHashtags: 10, label: 'Pinterest' },
  facebook: { maxChars: 5000, maxHashtags: 5, label: 'Facebook' },
  whatsapp: { maxChars: 700, maxHashtags: 0, label: 'WhatsApp Status' },
};

const GROUPED_HASHTAGS: {
  id: string;
  title: string;
  desc: string;
  tags: string[];
}[] = [
  {
    id: 'brand',
    title: 'Brand-Specific',
    desc: 'Signature studio identity tags',
    tags: ['#gvfloral', '#graceandvinefloral', '#rootedingrace', '#gvfloralatelier'],
  },
  {
    id: 'valentines',
    title: "Valentine's Campaigns",
    desc: 'Seasonal preorder windows & bespoke rose counts',
    tags: [
      '#valentinespreorder',
      '#valentines2027',
      '#valentinesroses',
      '#25roses',
      '#50roses',
      '#75roses',
      '#100roses',
    ],
  },
  {
    id: 'luxury',
    title: 'Luxury Flowers',
    desc: 'Editorial positioning & elevated gifting',
    tags: [
      '#luxuryflorist',
      '#luxurybouquet',
      '#ecuadorianroses',
      '#customribbon',
      '#babysbreath',
      '#editorialflorals',
    ],
  },
  {
    id: 'industry',
    title: 'Floral Industry',
    desc: 'Floral design craft & botanical curation',
    tags: [
      '#floraldesign',
      '#floriststudio',
      '#bespokeflorals',
      '#gardenroses',
      '#floralartistry',
      '#seasonalblooms',
    ],
  },
  {
    id: 'discovery',
    title: 'Local Discovery',
    desc: 'Studio pickup, pre-booked delivery & event gifting',
    tags: [
      '#localflorist',
      '#floralpreorder',
      '#boutiqueflorist',
      '#handtiedbouquet',
      '#customflowerdelivery',
    ],
  },
  {
    id: 'gifting',
    title: 'Gift Inspiration',
    desc: 'Romantic occasions, keepsakes & custom inscriptions',
    tags: [
      '#romanticgift',
      '#anniversaryroses',
      '#thoughtfulgifting',
      '#redrosesbouquet',
      '#blushroses',
    ],
  },
];

const ENGAGEMENT_TOOLKIT = {
  hooks: [
    "Preorders open January 3–31, 2027 — here's how to reserve your roses before allocation fills.",
    '25 to 200 fresh roses, styled stem by stem with bespoke satin ribbon and baby’s breath lettering.',
    'Why booking early keeps your Valentine’s bouquet at preorder pricing.',
    'From intimate 25-stem velvet crimson bouquets to 200-rose statement arrangements.',
  ],
  ctas: [
    'Complete the order form in our bio link — invoice arrives within 24 hours.',
    'Save this rose menu for Valentine’s planning or send it as a subtle hint.',
    'DM @gvfloral or submit the order link to lock in your colour selection.',
    '50% nonrefundable deposit confirms your Valentine’s reservation.',
  ],
  storyPolls: [
    {
      question: "Which rose palette fits your Valentine's?",
      options: ['Deep Crimson Red', 'Blush & Light Pink'],
    },
    {
      question: 'Favorite personalization detail?',
      options: ['Custom Satin Ribbon', "Baby's Breath Initials"],
    },
    {
      question: 'Have you reserved before January 31?',
      options: ['Requesting Order Link', 'Ready to Choose Colours'],
    },
  ],
  saveWorthyIdeas: [
    'Slide 2 Preorder Menu (25–200 Stems + 6 Colour Swatches) — high save intent for gifters.',
    'Slide 3 Personalization Breakdown ($10 ribbon · complimentary on 50+ roses · $15 baby’s breath letters).',
    'Slide 7 Preorder Policy & Key Dates Reference Card.',
  ],
};

const BASE_MARKETING_CAPTIONS = [
  {
    id: 'valentines-launch',
    category: 'preorder',
    title: "Valentine's Day 2027 Preorder Menu (Jan 3–31)",
    tone: 'Editorial & Direct',
    hook: "Now Open: Grace & Vine Floral Valentine's Day 2027 Preorders (January 3–31, 2027).",
    body: `Valentine's Day 2027 Preorder Collection:
• 25 Roses — Custom colour option
• 50 to 125 Roses — Complimentary personalized ribbon
• 150 to 200 Roses — Grand atelier wrap + complimentary ribbon

Available in Red, Pink, Light Pink, Yellow, White, and Blue.
Add-Ons: Personalized ribbon ($10) and Baby's breath letters or numbers ($15 each).

Preorders close January 31, 2027. Pricing may increase after the preorder deadline. 50% nonrefundable deposit required.`,
    hashtags:
      '#gvfloral #graceandvinefloral #valentinespreorder #luxuryflorist #customribbon #redroses',
    bestSlide: 'Slides 1–2',
  },
  {
    id: 'valentines-addons',
    category: 'preorder',
    title: 'Ribbon & Baby’s Breath Customization Spotlight',
    tone: 'Warm Atelier Detail',
    hook: 'Personalize every bouquet with satin ribbon lettering or baby’s breath initials.',
    body: `Signature finishing touches for your Valentine's arrangement:
• Personalized ribbon — $10 (Complimentary on bouquets of 50 roses or more)
• Baby's breath letters or numbers — $15 each

Complimentary pickup is available, or schedule delivery for an additional fee. Accepted payments: Zelle, Cash App, Venmo, and Apple Pay.`,
    hashtags:
      '#gvfloral #customribbon #babysbreath #rosearrangement #valentines2027 #luxuryfloristry',
    bestSlide: 'Slide 3 (Personalization)',
  },
  {
    id: 'wedding-editorial',
    category: 'wedding',
    title: 'Bespoke Wedding & Ceremony Florals',
    tone: 'Luxury Independent Studio',
    hook: 'Rooted in Grace — architectural bridal bouquets and ceremony vessels crafted to order.',
    body: `Each bridal bouquet is conditioned slow for full petal opening and finished with hand-tied satin ribbon tails. Accepting inquiries for intimate weddings and reception dinners.`,
    hashtags:
      '#weddingflorist #bridalbouquet #gardenroses #gvfloral #luxuryweddings',
    bestSlide: 'Slides 1 & 3',
  },
  {
    id: 'care-ritual',
    category: 'care',
    title: 'How to Keep Your Roses Radiant Longer',
    tone: 'Practical Studio Guide',
    hook: 'Four studio habits to keep fresh garden roses vibrant week after week.',
    body: `1. Trim 1 inch diagonally under cool running water every two days.
2. Refresh a clean vase with cool water and nourishment.
3. Remove foliage resting below the waterline.
4. Display blooms away from direct afternoon heat or ripening fruit.`,
    hashtags: '#flowercare #rosecare #freshblooms #floristtips #gvfloral',
    bestSlide: 'Slide 5 (Care)',
  },
];

const INITIAL_CALENDAR_SEED: PlannedCampaignItem[] = [
  {
    id: 'cal-1',
    campaignGroup: "Valentine's Preorders 2027",
    title: 'Preorder Launch Carousel (Slides 1–7)',
    scheduledDate: '2027-01-03',
    platform: 'Instagram Feed',
    status: 'Scheduled',
    presetId: 'valentines-preorder-terracotta',
    layoutArchetype: 'editorial_luxury',
    headline: "VALENTINE'S DAY PREORDERS",
    captionDraft:
      'January 3–31, 2027. 25 to 200 custom roses across 6 bespoke shades. Complimentary ribbon on 50+ roses.',
    ctaText: 'Complete order form in bio link',
    hashtags: '#gvfloral #valentinespreorder #luxuryflorist',
  },
  {
    id: 'cal-2',
    campaignGroup: "Valentine's Preorders 2027",
    title: '40s "LOVE, IN FULL BLOOM" Motion Reel',
    scheduledDate: '2027-01-10',
    platform: 'Instagram Reels',
    status: 'Ready',
    presetId: 'valentines-preorder-sunset',
    layoutArchetype: 'cinematic_romance',
    headline: 'LOVE, IN FULL BLOOM',
    captionDraft:
      "Make this Valentine's unforgettable. Reserve between January 3–31 before supplier rates adjust.",
    ctaText: 'RESERVE YOUR BOUQUET',
    hashtags: '#gvfloral #loveinfullbloom #100roses',
  },
  {
    id: 'cal-3',
    campaignGroup: "Valentine's Preorders 2027",
    title: 'Story Poll + Personalization Menu',
    scheduledDate: '2027-01-18',
    platform: 'Instagram Stories',
    status: 'Draft',
    presetId: 'valentines-preorder-terracotta',
    layoutArchetype: 'floral_magazine',
    headline: 'Signature Finishing & Ribbon',
    captionDraft:
      "Personalized ribbon ($10, free on 50+ roses) + Baby's breath letters or numbers ($15 each).",
    ctaText: 'Tap link sticker to order',
    hashtags: '#gvfloral #customribbon #babysbreath',
  },
  {
    id: 'cal-4',
    campaignGroup: "Valentine's Preorders 2027",
    title: 'Final 24h Preorder Cutoff Reminder',
    scheduledDate: '2027-01-30',
    platform: 'WhatsApp Status',
    status: 'Draft',
    presetId: 'valentines-preorder-sunset',
    layoutArchetype: 'red_obsession',
    headline: 'Preorders Close January 31',
    captionDraft:
      '50% nonrefundable deposit confirms orders before seasonal supplier adjustments take effect.',
    ctaText: 'Message or submit form today',
    hashtags: '#gvfloral',
  },
];

export const SocialMediaCompanionSuite: React.FC<SocialMediaCompanionSuiteProps> = ({
  carouselData,
  preferences,
  brandColors,
  brandAssets,
  activePreset,
  currentSlideId,
  slideCount,
  onSelectSlide,
  triggerNotification,
  aspectRatio,
  onRequestUploadLogo,
}) => {
  const [companionTab, setCompanionTab] = useState<CompanionSubTab>('mockup');
  const [mockupPlatform, setMockupPlatform] = useState<MockupPlatform>('instagram_feed');
  const [showSafeZones, setShowSafeZones] = useState<boolean>(true);

  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [selectedCaptionCategory, setSelectedCaptionCategory] = useState<string>('all');
  const [captionSearchQuery, setCaptionSearchQuery] = useState<string>('');
  const [customOrderNote, setCustomOrderNote] = useState<string>(
    'Complete the order form using the link in our bio.'
  );
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>('en');

  const [customSelectedTags, setCustomSelectedTags] = useState<string[]>([
    '#gvfloral',
    '#graceandvinefloral',
    '#valentinespreorder',
    '#luxuryflorist',
    '#gardenroses',
    '#customribbon',
  ]);

  const [isPlayingTeleprompter, setIsPlayingTeleprompter] = useState<boolean>(false);
  const [teleprompterSpeed, setTeleprompterSpeed] = useState<number>(1);
  const [teleprompterSlide, setTeleprompterSlide] = useState<number>(1);

  // AI Content Generator State (3 Variations + Headline Alternatives + Multi-Format)
  const [aiFormat, setAiFormat] = useState<string>('Instagram Carousel Package');
  const [aiBrandTone, setAiBrandTone] = useState<string>('Tuscan Editorial Luxury');
  const [aiAudience, setAiAudience] = useState<string>(
    "Valentine's Gifters, Couples & Bespoke Floral Clients"
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiPackage, setAiPackage] = useState<{
    source: 'gemini' | 'studio_template';
    headlineAlternatives: string[];
    variations: { label: string; hook: string; body: string; cta: string }[];
    storySequence: string[];
    reelScript: string;
    pinterestSeo: string;
    hashtags: string;
    altText: string;
  } | null>(null);

  // Persisted Visual Content Calendar & Campaign Planner
  const [calendarItems, setCalendarItems] = useState<PlannedCampaignItem[]>(() => {
    try {
      const raw = localStorage.getItem(CALENDAR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial seed
    }
    return INITIAL_CALENDAR_SEED;
  });
  const [newPostTitle, setNewPostTitle] = useState<string>('');
  const [newPostDate, setNewPostDate] = useState<string>('2027-01-15');
  const [newPostPlatform, setNewPostPlatform] =
    useState<CalendarPlatform>('Instagram Feed');
  const [newPostGroup, setNewPostGroup] = useState<string>("Valentine's Preorders 2027");
  const [calendarFilterPlatform, setCalendarFilterPlatform] = useState<string>('all');

  useEffect(() => {
    try {
      localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(calendarItems));
    } catch {
      // Ignore quota
    }
  }, [calendarItems]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isPlayingTeleprompter) {
      interval = setInterval(() => {
        setTeleprompterSlide((prev) => (prev >= slideCount ? 1 : prev + 1));
      }, 3500 / teleprompterSpeed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingTeleprompter, teleprompterSpeed, slideCount]);

  const slideIndices = Array.from(
    { length: slideCount },
    (_, i) => (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7
  );

  const buildSlideHeadline = (idx: number): string => {
    switch (idx) {
      case 1:
        return `${carouselData.slide1.headline}${
          carouselData.slide1.subHeadline ? ` — ${carouselData.slide1.subHeadline}` : ''
        }`;
      case 2:
        return carouselData.slide2.headline;
      case 3:
        return carouselData.slide3.headline;
      case 4:
        return carouselData.slide4.headline;
      case 5:
        return carouselData.slide5.headline;
      case 6:
        return carouselData.slide6.headline;
      case 7:
        return carouselData.slide7.headline;
      default:
        return 'Grace & Vine Floral';
    }
  };

  const dynamicTierSummary =
    carouselData.slide2.roseTiers && carouselData.slide2.roseTiers.length > 0
      ? carouselData.slide2.roseTiers
          .map((t) => (t.price?.trim() ? `${t.stemCount} (${t.price.trim()})` : t.stemCount))
          .join(', ')
      : '25, 50, 75, 100, 125, 150, 175, and 200 roses';

  const reelsVoiceoverScript = [
    {
      slide: 1,
      text: `${carouselData.slide1.headline}${
        carouselData.slide1.subHeadline ? ` ${carouselData.slide1.subHeadline}` : ''
      }. ${carouselData.slide1.subheading} ${carouselData.slide1.preOrderStart}.`,
    },
    {
      slide: 2,
      text: carouselData.slide2.roseTiers?.length
        ? `${carouselData.slide2.headline}: Choose ${dynamicTierSummary} across Red, Pink, Light Pink, Yellow, White, and Blue.`
        : `${carouselData.slide2.headline}: ${carouselData.slide2.steps
            .slice(0, 2)
            .map((s) => s.text)
            .join(' ')}`,
    },
    {
      slide: 3,
      text: `${carouselData.slide3.headline}. Personalized ribbon is $10, or complimentary on all bouquets of 50 roses or more. Baby's breath letters or numbers are $15 each.`,
    },
    {
      slide: 4,
      text: `${carouselData.slide4.headline}: ${carouselData.slide4.items.slice(0, 3).join(' ')}`,
    },
    {
      slide: 5,
      text: `${carouselData.slide5.headline}: ${carouselData.slide5.items.slice(0, 3).join(' ')}`,
    },
    {
      slide: 6,
      text: `${carouselData.slide6.headline} ${carouselData.slide6.subheading || ''}`,
    },
    {
      slide: 7,
      text: `${carouselData.slide7.headline}: ${carouselData.slide7.keyDates.join(' ')} ${
        carouselData.slide7.closingNote
      }`,
    },
  ].slice(0, slideCount);

  const altTextSummary = `Grace & Vine Floral (@gvfloral) carousel (${aspectRatio}) styled with Tuscan botanical composition "${preferences.layoutArchetype}". ${slideIndices
    .map((idx) => `Slide ${idx}: ${buildSlideHeadline(idx)}`)
    .join('. ')}.`;

  const handleGenerateAiSocialPackage = async () => {
    setIsGeneratingAi(true);
    try {
      const prompt = `You are the editorial director for "Grace & Vine Floral" (@gvfloral, tagline: "Rooted in Grace").
Target Format: "${aiFormat}"
Campaign: "${activePreset ? activePreset.title : carouselData.slide1.headline}"
Tone: "${aiBrandTone}"
Audience: "${aiAudience}"
Slide 1: "${carouselData.slide1.headline} - ${carouselData.slide1.subheading} (${carouselData.slide1.preOrderStart})"
Facts you MUST keep accurate:
- Preorder Menu Tiers: ${dynamicTierSummary} in Red, Pink, Light Pink, Yellow, White, Blue.
- Add-ons: Personalized ribbon ($10, complimentary on 50+ roses), Baby's breath letters or numbers ($15 each).
- Policies: 50% nonrefundable deposit, invoice within 24 hours, complimentary pickup or delivery for additional fee, Zelle / Cash App / Venmo / Apple Pay.
- NEVER invent bouquet dollar prices that were not explicitly provided above, URLs, or fake metrics.

Return strictly valid JSON with exact keys:
{
  "headlineAlternatives": ["...", "...", "..."],
  "variations": [
    { "label": "Variation A · Romantic Luxury", "hook": "...", "body": "...", "cta": "..." },
    { "label": "Variation B · Preorder Urgency", "hook": "...", "body": "...", "cta": "..." },
    { "label": "Variation C · Gift Storyteller", "hook": "...", "body": "...", "cta": "..." }
  ],
  "storySequence": ["Frame 1: ...", "Frame 2: ...", "Frame 3: ..."],
  "reelScript": "...",
  "pinterestSeo": "...",
  "hashtags": "...",
  "altText": "..."
}`;

      const res = await fetch('/api/ai-social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) throw new Error('Server AI endpoint returned an error');

      const data = await res.json();
      const textOutput = data.text || '';
      const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Unstructured AI response');

      const parsed = JSON.parse(jsonMatch[0]);
      setAiPackage({
        source: 'gemini',
        headlineAlternatives:
          Array.isArray(parsed.headlineAlternatives) && parsed.headlineAlternatives.length
            ? parsed.headlineAlternatives
            : [
                "VALENTINE'S DAY PREORDERS · JAN 3–31, 2027",
                '25 TO 200 ROSES, CRAFTED FOR SOMEONE SPECIAL',
                'RESERVE EARLY WITH GRACE & VINE FLORAL',
              ],
        variations:
          Array.isArray(parsed.variations) && parsed.variations.length
            ? parsed.variations
            : [
                {
                  label: 'Variation A · Editorial Luxury',
                  hook: carouselData.slide1.headline,
                  body: textOutput,
                  cta: customOrderNote,
                },
              ],
        storySequence:
          Array.isArray(parsed.storySequence) && parsed.storySequence.length
            ? parsed.storySequence
            : [
                `Frame 1: Cover — ${carouselData.slide1.headline} (${carouselData.slide1.preOrderStart})`,
                'Frame 2: Preorder Menu — 25 to 200 stems + personalized ribbon free on 50+ roses',
                'Frame 3: Order Link Sticker — 50% deposit confirms within 24 hours',
              ],
        reelScript: parsed.reelScript || reelsVoiceoverScript.map((r) => r.text).join(' '),
        pinterestSeo:
          parsed.pinterestSeo ||
          `Grace & Vine Floral ${carouselData.slide1.headline} | Custom Luxury Rose Bouquets`,
        hashtags: parsed.hashtags || customSelectedTags.join(' '),
        altText: parsed.altText || altTextSummary,
      });
      triggerNotification('Generated 3 AI Campaign Variations via Gemini');
    } catch {
      setAiPackage({
        source: 'studio_template',
        headlineAlternatives: [
          `${carouselData.slide1.headline} (${carouselData.slide1.preOrderStart})`,
          'Valentine’s Preorder Menu · 25 to 200 Fresh Roses',
          "Make This Valentine's Unforgettable — @gvfloral",
        ],
        variations: [
          {
            label: 'Variation A · Editorial Luxury',
            hook: `Now Open: ${carouselData.slide1.headline} (${carouselData.slide1.preOrderStart}).`,
            body: `Available tiers: ${dynamicTierSummary} in Red, Pink, Light Pink, Yellow, White, and Blue. Complimentary personalized ribbon on 50+ roses.`,
            cta: carouselData.orderFormUrl
              ? `Reserve here: ${carouselData.orderFormUrl}`
              : customOrderNote,
          },
          {
            label: 'Variation B · Direct Preorder Notice',
            hook: `Reserve before ${carouselData.slide1.preOrderEnd} to lock in preorder availability.`,
            body: `Invoices arrive within 24 hours of order submission. 50% nonrefundable deposit confirms every booking. Zelle, Cash App, Venmo, and Apple Pay accepted.`,
            cta: customOrderNote,
          },
          {
            label: 'Variation C · Personalization Story',
            hook: `Every detail finished by hand — satin ribbon ($10) & baby’s breath letters ($15 each).`,
            body: `Complimentary studio pickup is available or delivery for an additional fee. Limited Valentine's slots open January 3–31, 2027.`,
            cta: 'DM @gvfloral or use the order link to begin.',
          },
        ],
        storySequence: [
          `Frame 1 (Hook): ${carouselData.slide1.headline} — Open ${carouselData.slide1.preOrderStart}`,
          'Frame 2 (Menu Poll): Choose your palette — Red, Pink, Light Pink, Yellow, White, or Blue',
          'Frame 3 (Action): Tap the Order Form Link — 50% deposit secures your bouquet',
        ],
        reelScript: reelsVoiceoverScript.map((s) => `Scene ${s.slide}: ${s.text}`).join('\n'),
        pinterestSeo: `Grace & Vine Floral | ${carouselData.slide1.headline} — Luxury 25 to 200 Rose Preorder Menu`,
        hashtags: customSelectedTags.join(' '),
        altText: altTextSummary,
      });
      triggerNotification('Prepared 3 Studio Campaign Variations');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleAddToCalendarFromCurrent = () => {
    const title =
      newPostTitle.trim() || `${carouselData.slide1.headline} (${newPostPlatform})`;
    const item: PlannedCampaignItem = {
      id: `cal-${Date.now()}`,
      campaignGroup: newPostGroup.trim() || "Valentine's Preorders 2027",
      title,
      scheduledDate: newPostDate,
      platform: newPostPlatform,
      status: 'Draft',
      presetId: activePreset?.id || 'custom',
      layoutArchetype: preferences.layoutArchetype,
      headline: carouselData.slide1.headline,
      captionDraft: `${carouselData.slide1.subheading} (${carouselData.slide1.preOrderStart})`,
      ctaText: carouselData.orderFormUrl || carouselData.slide1.ctaText,
      hashtags: customSelectedTags.join(' '),
    };
    setCalendarItems((prev) =>
      [...prev, item].sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
    );
    setNewPostTitle('');
    triggerNotification(`Scheduled "${title}" locally in planner`);
  };

  const handleDuplicateCalendarItem = (item: PlannedCampaignItem) => {
    const copyItem: PlannedCampaignItem = {
      ...item,
      id: `cal-${Date.now()}`,
      title: `${item.title} (Copy)`,
      status: 'Draft',
    };
    setCalendarItems((prev) => [...prev, copyItem]);
    triggerNotification(`Duplicated "${item.title}"`);
  };

  const handleUpdateCalendarStatus = (id: string, status: CampaignPostStatus) => {
    setCalendarItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
  };

  const handleDeleteCalendarItem = (id: string) => {
    setCalendarItems((prev) => prev.filter((it) => it.id !== id));
    triggerNotification('Removed entry from calendar');
  };

  const handleDownloadCalendarBundle = () => {
    const lines = calendarItems
      .map(
        (it) =>
          `[${it.scheduledDate}] ${it.platform} | Status: ${it.status} | Group: ${it.campaignGroup}\nTitle: ${it.title}\nHeadline: ${it.headline}\nLayout: ${it.layoutArchetype}\nCaption: ${it.captionDraft}\nCTA: ${it.ctaText}\nHashtags: ${it.hashtags}\n---`
      )
      .join('\n');
    const txt = `GRACE & VINE FLORAL (@gvfloral) — CAMPAIGN CALENDAR EXPORT\nNote: Prepared for manual upload; external social publishing is not auto-connected.\n\n${lines}`;
    const blob = new Blob([txt], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gv_floral_campaign_calendar.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    triggerNotification('Downloaded Campaign Calendar (.txt)');
  };

  const translateCaptionText = (text: string, lang: LanguageCode) => {
    if (lang === 'fr') return text.replace(/Preorders/g, 'Précommandes').replace(/roses/gi, 'roses');
    if (lang === 'it') return text.replace(/Preorders/g, 'Preordini').replace(/roses/gi, 'rose');
    if (lang === 'es') return text.replace(/Preorders/g, 'Pedidos anticipados');
    return text;
  };

  const safeSlideForScript = Math.min(currentSlideId, reelsVoiceoverScript.length);

  return (
    <div className="flex flex-col gap-4 text-[#361318]">
      {/* Header & Companion 2.0 Navigation */}
      <div className="flex flex-col gap-2.5 border-b border-[#D9C2B6] pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-[#C46D53]" />
            <span className="font-serif font-semibold text-[#5D1F28] text-lg">
              Social Companion 2.0
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#6D4548]">
            @gvfloral · {slideCount} Slides
          </span>
        </div>
        <p className="text-[11px] text-[#6D4548] leading-snug">
          Multi-platform previews with safe-zone guides, 3-variation AI copywriting, local content calendar, and hashtag packs.
        </p>

        <div className="grid grid-cols-4 gap-1 bg-[#F4EDE3] p-1 rounded-md border border-[#D9C2B6] text-[10px] font-medium">
          {[
            { id: 'mockup', label: 'Platforms', icon: Smartphone },
            { id: 'ai_gen', label: 'AI Copy', icon: Sparkles },
            { id: 'calendar', label: 'Calendar', icon: Calendar },
            { id: 'captions', label: 'Captions', icon: MessageSquare },
            { id: 'hashtags', label: 'Hashtags', icon: Hash },
            { id: 'engagement', label: 'Engage', icon: Heart },
            { id: 'reels', label: 'Reels', icon: Video },
            { id: 'alttext', label: 'Alt Text', icon: Eye },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = companionTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCompanionTab(tab.id as CompanionSubTab)}
                className={`py-1.5 px-1 rounded flex flex-col items-center gap-0.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#5D1F28] text-[#FAF6F0] font-semibold'
                    : 'bg-white text-[#6D4548] hover:text-[#5D1F28]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. MULTI-PLATFORM DEVICE PREVIEW + SAFE ZONES */}
      {companionTab === 'mockup' && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#FAF6F0] p-2.5 rounded-md border border-[#D9C2B6] flex flex-col gap-2">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#5D1F28]">
              <span>7 Platform Previews</span>
              <button
                type="button"
                onClick={() => setShowSafeZones(!showSafeZones)}
                className={`flex items-center gap-1 px-2 py-0.5 rounded border cursor-pointer ${
                  showSafeZones
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
                }`}
              >
                <Grid className="w-3 h-3" />
                Safe Zones
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {(
                [
                  { id: 'instagram_feed', label: 'IG Feed', iconKey: 'instagram' },
                  { id: 'instagram_story', label: 'IG Stories', iconKey: 'instagram' },
                  { id: 'instagram_reels', label: 'IG Reels', iconKey: 'instagram' },
                  { id: 'tiktok', label: 'TikTok', iconKey: 'tiktok' },
                  { id: 'pinterest', label: 'Pinterest', iconKey: 'pinterest' },
                  { id: 'facebook', label: 'Facebook', iconKey: 'facebook' },
                  { id: 'whatsapp_status', label: 'WhatsApp', iconKey: 'whatsapp' },
                ] as { id: MockupPlatform; label: string; iconKey: SocialPlatformKey }[]
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMockupPlatform(m.id)}
                  className={`py-1.5 px-1.5 rounded font-medium text-center cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                    mockupPlatform === m.id
                      ? 'bg-[#5D1F28] text-[#FAF6F0]'
                      : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                  }`}
                >
                  <SocialPlatformIcon platform={m.iconKey} className="w-3 h-3 shrink-0" />
                  <span className="truncate">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-2 bg-[#231215] rounded-2xl border-2 border-[#3E1F24] shadow-lg relative overflow-hidden max-w-[320px] mx-auto w-full">
            <div className="w-20 h-3 bg-black rounded-b-lg mb-2 flex items-center justify-center z-20">
              <div className="w-8 h-1 bg-[#48151E] rounded-full" />
            </div>

            {mockupPlatform === 'instagram_feed' && (
              <div className="w-full bg-white text-gray-900 rounded-xl overflow-hidden text-[11px] flex flex-col">
                <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#5D1F28] flex items-center justify-center text-[9px] font-semibold text-[#FAF6F0]">
                      GV
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 text-[10px] block">gvfloral</span>
                      <span className="text-[8px] text-gray-400 block">Grace &amp; Vine Floral</span>
                    </div>
                  </div>
                  <span className="text-gray-400 text-xs">···</span>
                </div>

                <div
                  className={`w-full relative bg-[#FAF6F0] overflow-hidden border-y border-gray-100 ${
                    aspectRatio === '1:1' ? 'aspect-square' : 'aspect-[4/5]'
                  }`}
                >
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    brandAssets={brandAssets}
                    aspectRatio={aspectRatio === '9:16' ? '4:5' : aspectRatio}
                    onRequestUploadLogo={onRequestUploadLogo}
                    className="w-full h-full shadow-none rounded-none"
                  />
                  {showSafeZones && (
                    <div className="pointer-events-none absolute inset-[6%] border border-dashed border-[#C46D53]/70 flex items-start justify-end p-1">
                      <span className="text-[8px] bg-white/85 px-1 text-[#5D1F28] font-mono">
                        4:5 Safe
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-y-0 inset-x-1 flex items-center justify-between pointer-events-none">
                    <button
                      onClick={() =>
                        onSelectSlide(
                          currentSlideId === 1
                            ? (slideCount as 1 | 2 | 3 | 4 | 5 | 6 | 7)
                            : ((currentSlideId - 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7)
                        )
                      }
                      className="pointer-events-auto bg-black/45 text-white p-1 rounded-full cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        onSelectSlide(
                          currentSlideId >= slideCount
                            ? 1
                            : ((currentSlideId + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7)
                        )
                      }
                      className="pointer-events-auto bg-black/45 text-white p-1 rounded-full cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Heart className="w-4 h-4 text-[#5D1F28] fill-[#5D1F28]" />
                    <MessageSquare className="w-4 h-4" />
                    <Send className="w-4 h-4" />
                  </div>
                  <Bookmark className="w-4 h-4 text-gray-700" />
                </div>

                <div className="px-3 pb-3 flex flex-col gap-1 text-[10px]">
                  <p className="line-clamp-2 text-gray-800 leading-tight">
                    <span className="font-semibold mr-1">gvfloral</span>
                    {carouselData.slide1.headline} — {carouselData.slide1.subheading}
                  </p>
                </div>
              </div>
            )}

            {(mockupPlatform === 'instagram_story' ||
              mockupPlatform === 'instagram_reels' ||
              mockupPlatform === 'tiktok' ||
              mockupPlatform === 'whatsapp_status') && (
              <div className="w-full bg-black text-white rounded-xl overflow-hidden text-[10px] flex flex-col relative aspect-[9/16]">
                <div className="absolute inset-0 z-0">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    brandAssets={brandAssets}
                    aspectRatio="9:16"
                    onRequestUploadLogo={onRequestUploadLogo}
                    className="w-full h-full shadow-none rounded-none"
                  />
                </div>

                {showSafeZones && (
                  <div className="pointer-events-none absolute inset-x-[6%] top-[13%] bottom-[17%] border border-dashed border-[#F1C3AF]/85 z-10 flex items-start justify-between p-1">
                    <span className="text-[8px] bg-black/60 text-[#FAF6F0] px-1 font-mono">
                      {mockupPlatform === 'tiktok' ? 'TikTok UI Safe' : '9:16 UI Safe'}
                    </span>
                  </div>
                )}

                <div className="absolute top-2 inset-x-2 flex gap-1 z-20">
                  {slideIndices.map((num) => (
                    <div
                      key={num}
                      onClick={() => onSelectSlide(num)}
                      className={`h-0.5 flex-1 rounded-full cursor-pointer ${
                        currentSlideId === num ? 'bg-white' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>

                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-20">
                  <div className="flex items-center gap-1.5 bg-[#5D1F28] text-white px-3 py-1 rounded text-[9px] font-semibold">
                    <span>
                      {mockupPlatform === 'whatsapp_status' ? 'Reply on WhatsApp' : 'Order Link'}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                  <Heart className="w-4 h-4 text-white fill-white" />
                </div>
              </div>
            )}

            {(mockupPlatform === 'pinterest' || mockupPlatform === 'facebook') && (
              <div className="w-full bg-white text-gray-900 rounded-xl overflow-hidden text-[10px] flex flex-col p-2.5 gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900 flex items-center gap-1.5">
                    <SocialPlatformIcon
                      platform={mockupPlatform === 'pinterest' ? 'pinterest' : 'facebook'}
                      className="w-3.5 h-3.5 text-[#5D1F28]"
                    />
                    {mockupPlatform === 'pinterest'
                      ? 'Grace & Vine Floral · Pin'
                      : 'Grace & Vine Floral · Page'}
                  </span>
                  <span className="text-[9px] text-gray-500">4:5</span>
                </div>
                <div className="w-full aspect-[4/5] rounded overflow-hidden border relative">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    brandAssets={brandAssets}
                    aspectRatio="4:5"
                    onRequestUploadLogo={onRequestUploadLogo}
                    className="w-full h-full shadow-none rounded-none"
                  />
                </div>
                <span className="font-semibold text-gray-900 text-[11px] leading-tight">
                  {carouselData.slide1.headline} · {carouselData.slide1.preOrderStart}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between bg-[#FAF6F0] p-2.5 rounded-md border border-[#D9C2B6]">
            <span className="text-xs font-semibold text-[#5D1F28]">
              Slide {currentSlideId}/{slideCount}
            </span>
            <div className="flex items-center gap-1">
              {slideIndices.map((num) => (
                <button
                  key={num}
                  onClick={() => onSelectSlide(num)}
                  className={`w-6 h-6 rounded text-[10px] font-semibold cursor-pointer ${
                    currentSlideId === num
                      ? 'bg-[#5D1F28] text-[#FAF6F0]'
                      : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. AI CONTENT GENERATOR (3 VARIATIONS + HEADLINES + STORIES + REELS + PINTEREST) */}
      {companionTab === 'ai_gen' && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2 text-[11px]">
            <label className="font-semibold text-[#5D1F28]">Campaign Output Format</label>
            <select
              className="p-2 bg-white border border-[#D9C2B6] rounded text-xs"
              value={aiFormat}
              onChange={(e) => setAiFormat(e.target.value)}
            >
              <option value="Instagram Carousel Package">Instagram Carousel Package</option>
              <option value="IG Stories Sequence (3 Frames)">IG Stories Sequence (3 Frames)</option>
              <option value="IG Reels / TikTok Voiceover">IG Reels / TikTok Voiceover</option>
              <option value="Pinterest Pin SEO & Copy">Pinterest Pin SEO &amp; Copy</option>
              <option value="WhatsApp & VIP Broadcast">WhatsApp &amp; VIP Broadcast</option>
            </select>

            <label className="font-semibold text-[#5D1F28]">Grace &amp; Vine Editorial Voice</label>
            <select
              className="p-2 bg-white border border-[#D9C2B6] rounded text-xs"
              value={aiBrandTone}
              onChange={(e) => setAiBrandTone(e.target.value)}
            >
              <option value="Tuscan Editorial Luxury">Tuscan Editorial Luxury</option>
              <option value="Warm & Romantic Valentine">Warm &amp; Romantic Valentine</option>
              <option value="Bridal Studio Minimal">Bridal Studio Minimal</option>
              <option value="Direct Clear Preorder">Direct &amp; Clear Preorder Policy</option>
            </select>

            <label className="font-semibold text-[#5D1F28]">Audience Focus</label>
            <input
              type="text"
              className="p-2 bg-white border border-[#D9C2B6] rounded text-xs"
              value={aiAudience}
              onChange={(e) => setAiAudience(e.target.value)}
            />

            <button
              onClick={handleGenerateAiSocialPackage}
              disabled={isGeneratingAi}
              className="mt-1 w-full bg-[#5D1F28] text-[#FAF6F0] py-2 rounded font-semibold flex items-center justify-center gap-2 hover:bg-[#48151E] cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isGeneratingAi ? 'animate-spin' : ''}`} />
              <span>
                {isGeneratingAi
                  ? 'Drafting 3 Campaign Variations...'
                  : 'Generate 3 Variations & Headlines'}
              </span>
            </button>
          </div>

          {aiPackage && (
            <div className="flex flex-col gap-3 text-[11px]">
              <div className="p-2.5 bg-white border border-[#D9C2B6] rounded flex items-center justify-between">
                <span className="font-semibold text-[#5D1F28] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B8965A]" />
                  {aiPackage.source === 'gemini'
                    ? 'Server Gemini Editorial Drafts'
                    : 'Grace & Vine Studio Variations'}
                </span>
                <span className="text-[10px] text-[#6D4548]">Ready to copy</span>
              </div>

              {/* Headline Alternatives */}
              <div className="p-3 bg-[#FAF6F0] rounded border border-[#D9C2B6] flex flex-col gap-1.5">
                <span className="font-semibold text-[#5D1F28] text-[10px] uppercase tracking-wider">
                  3 Headline Alternatives
                </span>
                {aiPackage.headlineAlternatives.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 bg-white p-1.5 rounded border border-[#D9C2B6]"
                  >
                    <span className="font-medium text-[#361318]">{h}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(h);
                        triggerNotification('Copied headline');
                      }}
                      className="text-[10px] text-[#5D1F28] font-semibold cursor-pointer shrink-0"
                    >
                      Copy
                    </button>
                  </div>
                ))}
              </div>

              {/* 3 Full Variations */}
              {aiPackage.variations.map((v, i) => (
                <div
                  key={i}
                  className="p-3 bg-white rounded border border-[#D9C2B6] flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1">
                    <span className="font-semibold text-[#5D1F28]">{v.label}</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          `${v.hook}\n\n${v.body}\n\n${v.cta}\n\n${aiPackage.hashtags}`
                        );
                        triggerNotification(`Copied ${v.label}`);
                      }}
                      className="text-[10px] bg-[#5D1F28] text-[#FAF6F0] px-2 py-0.5 rounded font-semibold cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="font-semibold text-[#361318]">{v.hook}</p>
                  <p className="text-[#6D4548] whitespace-pre-line leading-relaxed">{v.body}</p>
                  <p className="font-medium text-[#C46D53]">{v.cta}</p>
                </div>
              ))}

              {/* Story Sequence & Pinterest */}
              <div className="p-3 bg-[#FAF6F0] rounded border border-[#D9C2B6] flex flex-col gap-1.5">
                <span className="font-semibold text-[#5D1F28]">3-Frame Story Sequence</span>
                {aiPackage.storySequence.map((s, idx) => (
                  <p key={idx} className="text-[#361318]">
                    {s}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. PERSISTED CONTENT CALENDAR & CAMPAIGN PLANNER */}
      {companionTab === 'calendar' && (
        <div className="flex flex-col gap-3 text-[11px]">
          <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2">
            <span className="font-semibold text-[#5D1F28]">
              Schedule Current Design to Calendar
            </span>
            <input
              type="text"
              placeholder={`Post title (default: ${carouselData.slide1.headline})`}
              className="p-1.5 bg-white border border-[#D9C2B6] rounded"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="date"
                className="p-1.5 bg-white border border-[#D9C2B6] rounded"
                value={newPostDate}
                onChange={(e) => setNewPostDate(e.target.value)}
              />
              <select
                className="p-1.5 bg-white border border-[#D9C2B6] rounded"
                value={newPostPlatform}
                onChange={(e) => setNewPostPlatform(e.target.value as CalendarPlatform)}
              >
                {PLATFORM_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              placeholder="Campaign sequence name"
              className="p-1.5 bg-white border border-[#D9C2B6] rounded"
              value={newPostGroup}
              onChange={(e) => setNewPostGroup(e.target.value)}
            />
            <button
              type="button"
              onClick={handleAddToCalendarFromCurrent}
              className="w-full bg-[#5D1F28] text-[#FAF6F0] py-2 rounded font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Post to Campaign Plan
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <select
              className="p-1.5 bg-white border border-[#D9C2B6] rounded text-[11px]"
              value={calendarFilterPlatform}
              onChange={(e) => setCalendarFilterPlatform(e.target.value)}
            >
              <option value="all">All Platforms ({calendarItems.length})</option>
              {PLATFORM_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleDownloadCalendarBundle}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#5D1F28] text-[#5D1F28] bg-white font-semibold cursor-pointer"
            >
              <Download className="w-3 h-3" /> Export Plan
            </button>
          </div>

          <p className="text-[10px] text-[#6D4548] bg-white p-2 rounded border border-[#D9C2B6]">
            Saved locally in your browser for campaign planning. External social auto-publishing is not connected — copy or download bundles to upload manually.
          </p>

          <div className="flex flex-col gap-2">
            {calendarItems
              .filter(
                (it) =>
                  calendarFilterPlatform === 'all' || it.platform === calendarFilterPlatform
              )
              .map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 bg-white rounded border border-[#D9C2B6] flex flex-col gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-[#5D1F28] block truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-[#6D4548]">
                        {item.scheduledDate} · {item.platform}
                      </span>
                    </div>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleUpdateCalendarStatus(
                          item.id,
                          e.target.value as CampaignPostStatus
                        )
                      }
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[#5D1F28]"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Ready">Ready</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Exported">Exported</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-[#6D4548] line-clamp-2">{item.captionDraft}</p>
                  <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#D9C2B6]/60 text-[10px]">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          `${item.headline}\n\n${item.captionDraft}\n\n${item.ctaText}\n${item.hashtags}`
                        );
                        triggerNotification('Copied post copy');
                      }}
                      className="text-[#5D1F28] font-semibold cursor-pointer"
                    >
                      Copy
                    </button>
                    <button
                      onClick={() => handleDuplicateCalendarItem(item)}
                      className="text-[#C46D53] font-semibold cursor-pointer"
                    >
                      Duplicate
                    </button>
                    <button
                      onClick={() => handleDeleteCalendarItem(item.id)}
                      className="text-[#6D4548] hover:text-red-700 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. CAPTION STUDIO */}
      {companionTab === 'captions' && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 bg-[#FAF6F0] p-2.5 rounded-md border border-[#D9C2B6] text-[11px]">
            <div>
              <span className="text-[10px] font-semibold text-[#5D1F28] uppercase block mb-1">
                Platform
              </span>
              <select
                className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
              >
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="pinterest">Pinterest</option>
                <option value="facebook">Facebook</option>
                <option value="whatsapp">WhatsApp Status</option>
              </select>
            </div>

            <div>
              <span className="text-[10px] font-semibold text-[#5D1F28] uppercase block mb-1">
                Language
              </span>
              <select
                className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value as LanguageCode)}
              >
                <option value="en">English</option>
                <option value="fr">French</option>
                <option value="it">Italian</option>
                <option value="es">Spanish</option>
              </select>
            </div>
          </div>

          {PLATFORM_LIMITS[selectedPlatform] && (
            <div className="bg-white p-2 rounded border border-[#D9C2B6] flex items-center justify-between text-[10px]">
              <span className="font-semibold text-[#6D4548]">
                {PLATFORM_LIMITS[selectedPlatform].label} Limit
              </span>
              <span className="font-mono text-[#5D1F28]">
                {PLATFORM_LIMITS[selectedPlatform].maxChars} chars ·{' '}
                {PLATFORM_LIMITS[selectedPlatform].maxHashtags} tags
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2 bg-[#FAF6F0] p-2.5 rounded-md border border-[#D9C2B6] text-[11px]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6D4548] absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search captions..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-[#D9C2B6] rounded"
                value={captionSearchQuery}
                onChange={(e) => setCaptionSearchQuery(e.target.value)}
              />
            </div>

            <input
              type="text"
              className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded text-xs"
              value={customOrderNote}
              onChange={(e) => setCustomOrderNote(e.target.value)}
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
            {[
              { id: 'all', label: 'All' },
              { id: 'preorder', label: "Valentine's Preorder" },
              { id: 'wedding', label: 'Wedding' },
              { id: 'care', label: 'Flora Care' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCaptionCategory(cat.id)}
                className={`px-2.5 py-1 rounded whitespace-nowrap font-medium cursor-pointer ${
                  selectedCaptionCategory === cat.id
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'bg-white border border-[#D9C2B6] text-[#6D4548]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {BASE_MARKETING_CAPTIONS.filter((cap) => {
              if (selectedCaptionCategory !== 'all' && cap.category !== selectedCaptionCategory)
                return false;
              if (captionSearchQuery.trim() !== '') {
                const q = captionSearchQuery.toLowerCase();
                return (
                  cap.title.toLowerCase().includes(q) ||
                  cap.body.toLowerCase().includes(q) ||
                  cap.hashtags.toLowerCase().includes(q)
                );
              }
              return true;
            }).map((caption) => {
              const formattedHook = translateCaptionText(caption.hook, targetLanguage);
              const formattedBody = translateCaptionText(caption.body, targetLanguage);
              const fullText = `${formattedHook}\n\n${formattedBody}\n\n${customOrderNote}\n\n${caption.hashtags}`;

              return (
                <div
                  key={caption.id}
                  className="p-3 rounded-md bg-white border border-[#D9C2B6] flex flex-col gap-2"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-xs font-semibold text-[#5D1F28] block">
                        {caption.title}
                      </span>
                      <span className="text-[10px] text-[#6D4548] block">
                        {caption.tone} · {caption.bestSlide}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(fullText);
                        triggerNotification(`Copied "${caption.title}"`);
                      }}
                      className="text-[10px] bg-[#5D1F28] text-[#FAF6F0] px-2.5 py-1 rounded font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                  </div>
                  <p className="text-[11px] font-medium text-[#361318]">{formattedHook}</p>
                  <p className="text-[11px] whitespace-pre-line text-[#6D4548] leading-relaxed">
                    {formattedBody}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. GROUPED HASHTAG ASSISTANT */}
      {companionTab === 'hashtags' && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5D1F28]">Active Tag Selection</span>
              <span className="text-[10px] font-mono text-[#6D4548]">
                {customSelectedTags.length}/30 selected
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#361318] bg-white p-2 rounded border border-[#D9C2B6]">
              {customSelectedTags.join(' ')}
            </p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(customSelectedTags.join(' '));
                triggerNotification(`Copied ${customSelectedTags.length} hashtags`);
              }}
              className="text-[10px] bg-[#5D1F28] text-[#FAF6F0] px-3 py-1.5 rounded font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" /> Copy Selected Tags
            </button>
          </div>

          {GROUPED_HASHTAGS.map((group) => (
            <div
              key={group.id}
              className="p-3 bg-white rounded-md border border-[#D9C2B6] flex flex-col gap-2"
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="text-xs font-semibold text-[#5D1F28] block">
                    {group.title}
                  </span>
                  <span className="text-[10px] text-[#6D4548]">{group.desc}</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(group.tags.join(' '));
                    triggerNotification(`Copied ${group.title} tags`);
                  }}
                  className="text-[10px] bg-[#FAF6F0] border border-[#D9C2B6] text-[#5D1F28] font-semibold px-2 py-0.5 rounded cursor-pointer shrink-0"
                >
                  Copy Group
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {group.tags.map((tag) => {
                  const active = customSelectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => {
                        if (active) {
                          setCustomSelectedTags(customSelectedTags.filter((t) => t !== tag));
                        } else if (customSelectedTags.length < 30) {
                          setCustomSelectedTags([...customSelectedTags, tag]);
                        }
                      }}
                      className={`px-1.5 py-0.5 rounded font-mono text-[10px] cursor-pointer ${
                        active
                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                          : 'bg-[#FAF6F0] text-[#6D4548] border border-[#D9C2B6]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6. AUDIENCE ENGAGEMENT IDEAS & STORY POLLS */}
      {companionTab === 'engagement' && (
        <div className="flex flex-col gap-3 text-[11px]">
          <div className="p-3 bg-white rounded border border-[#D9C2B6] flex flex-col gap-2">
            <span className="font-semibold text-[#5D1F28]">Opening Scroll-Stopper Hooks</span>
            {ENGAGEMENT_TOOLKIT.hooks.map((h, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 p-2 bg-[#FAF6F0] rounded border border-[#D9C2B6]"
              >
                <span>{h}</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(h);
                    triggerNotification('Copied hook');
                  }}
                  className="text-[10px] font-semibold text-[#5D1F28] shrink-0 cursor-pointer"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>

          <div className="p-3 bg-white rounded border border-[#D9C2B6] flex flex-col gap-2">
            <span className="font-semibold text-[#5D1F28]">Story Polls &amp; Sticker Prompts</span>
            {ENGAGEMENT_TOOLKIT.storyPolls.map((poll, i) => (
              <div key={i} className="p-2 bg-[#FAF6F0] rounded border border-[#D9C2B6] flex flex-col gap-1">
                <span className="font-semibold text-[#5D1F28]">{poll.question}</span>
                <span className="text-[10px] text-[#6D4548]">
                  Options: {poll.options.join('  /  ')}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-white rounded border border-[#D9C2B6] flex flex-col gap-1.5">
            <span className="font-semibold text-[#5D1F28]">Save-Worthy Content Prompts</span>
            {ENGAGEMENT_TOOLKIT.saveWorthyIdeas.map((idea, i) => (
              <p key={i} className="text-[#6D4548] leading-snug">
                • {idea}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* 7. REELS TELEPROMPTER */}
      {companionTab === 'reels' && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#2E0E14] text-[#FDF8F0] p-4 rounded-lg border border-[#9E744B] flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F1C3AF] flex items-center gap-1.5">
                <Video className="w-4 h-4" /> Teleprompter
              </span>
              <span className="text-[10px] font-mono text-[#F1C3AF]">
                Slide {teleprompterSlide}/{slideCount}
              </span>
            </div>

            <div className="min-h-[90px] flex items-center justify-center text-center p-3 bg-black/30 rounded">
              <p className="text-sm font-serif italic text-[#FAF6F0] leading-relaxed">
                &ldquo;
                {reelsVoiceoverScript[Math.min(teleprompterSlide, reelsVoiceoverScript.length) - 1]
                  ?.text}
                &rdquo;
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlayingTeleprompter(!isPlayingTeleprompter)}
                  className="px-3 py-1.5 rounded bg-[#FAF6F0] text-[#5D1F28] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlayingTeleprompter ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>{isPlayingTeleprompter ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  onClick={() => setTeleprompterSlide(1)}
                  className="p-1.5 bg-white/10 text-white rounded cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-1 text-[10px]">
                {[0.8, 1, 1.25].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setTeleprompterSpeed(spd)}
                    className={`px-2 py-0.5 rounded font-mono cursor-pointer ${
                      teleprompterSpeed === spd
                        ? 'bg-[#F1C3AF] text-[#2E0E14] font-bold'
                        : 'text-white/70'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 bg-white rounded border border-[#D9C2B6] text-[11px] flex flex-col gap-1.5">
            <span className="font-semibold text-[#5D1F28]">Full Script ({slideCount} Slides)</span>
            <p className="text-[#6D4548] leading-relaxed">
              {reelsVoiceoverScript[safeSlideForScript - 1]?.text}
            </p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  reelsVoiceoverScript.map((r) => `Slide ${r.slide}: ${r.text}`).join('\n')
                );
                triggerNotification('Copied Reels voiceover script');
              }}
              className="mt-1 self-start text-[10px] bg-[#5D1F28] text-[#FAF6F0] px-2.5 py-1 rounded font-semibold cursor-pointer"
            >
              Copy Full Script
            </button>
          </div>
        </div>
      )}

      {/* 8. ACCESSIBILITY ALT TEXT */}
      {companionTab === 'alttext' && (
        <div className="flex flex-col gap-3">
          <div className="bg-[#FAF6F0] p-3 rounded-md border border-[#D9C2B6] flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-[#5D1F28] uppercase tracking-wider">
                Accessibility Alt Text
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(altTextSummary);
                  triggerNotification('Copied Alt Text');
                }}
                className="text-[10px] bg-[#5D1F28] text-[#FAF6F0] px-2.5 py-1 rounded font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>
            <p className="text-[11px] bg-white p-2.5 rounded border border-[#D9C2B6] text-[#361318] leading-relaxed">
              {altTextSummary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
