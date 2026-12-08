import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Hash,
  Video,
  Clock,
  Sparkles,
  CheckSquare,
  Copy,
  Search,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Smartphone,
  Globe,
  Sliders,
  ChevronRight,
  ChevronLeft,
  Heart,
  Bookmark,
  Send,
  Share2,
  Volume2,
  FileText,
  Download,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  BarChart2,
  TrendingUp,
  Instagram,
  Eye,
  Music,
  User,
  ExternalLink,
} from 'lucide-react';

import { CarouselData, StylePreferences, BrandColors, CampaignPreset } from '../types';
import { SlideRenderer } from './SlideRenderer';

export interface SocialMediaCompanionSuiteProps {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
  activePreset?: CampaignPreset | null;
  currentSlideId: 1 | 2 | 3 | 4 | 5 | 6;
  onSelectSlide: (slideId: 1 | 2 | 3 | 4 | 5 | 6) => void;
  triggerNotification: (msg: string) => void;
  aspectRatio: '1:1' | '4:5';
}

export type CompanionSubTab =
  | 'mockup'
  | 'ai_gen'
  | 'captions'
  | 'hashtags'
  | 'reels'
  | 'timing'
  | 'alttext'
  | 'planner';

export type MockupPlatform =
  | 'instagram_feed'
  | 'instagram_story'
  | 'tiktok'
  | 'pinterest'
  | 'linkedin'
  | 'twitter';

export type LanguageCode = 'en' | 'fr' | 'it' | 'es' | 'ja';

// Platform Character Limits
const PLATFORM_LIMITS: Record<string, { maxChars: number; maxHashtags: number; label: string }> = {
  instagram: { maxChars: 2200, maxHashtags: 30, label: 'Instagram' },
  linkedin: { maxChars: 3000, maxHashtags: 5, label: 'LinkedIn' },
  pinterest: { maxChars: 500, maxHashtags: 10, label: 'Pinterest' },
  tiktok: { maxChars: 4000, maxHashtags: 5, label: 'TikTok' },
  threads: { maxChars: 500, maxHashtags: 5, label: 'Threads' },
  twitter: { maxChars: 280, maxHashtags: 4, label: 'X / Twitter' },
};

// Curated Marketing Captions Base
const BASE_MARKETING_CAPTIONS = [
  {
    id: 'preorder-1',
    category: 'preorder',
    categoryLabel: 'Pre-Order Launch',
    title: '✨ Limited Batch Botanical Pre-Order',
    tone: 'Urgent Luxury & Scarcity',
    hook: 'Hand-picked stems, hand-dyed chiffon ribbons. Pre-orders for our limited seasonal release are now officially LIVE. 🌸',
    body: `Each arrangement in this collection is custom crafted in our studio using morning-fresh garden roses, fluffy peonies, and organic eucalyptus. Complete with our signature calligraphed note card and wax seal stamp.

📅 Pre-Order Window: Active Now
💐 Batch Size: Only 50 Bouquets Available
🎁 Includes: Gold Foil Accent & Care Guide Card`,
    cta: '👇 Click the link in our bio to reserve your delivery slot before our batch sells out!',
    hashtags: '#gvfloral #luxuryflorist #flowerpreorder #botanicalatelier #boutiqueflorist #handcraftedblooms #floraldesign #luxurygifting',
    bestSlide: 'Pair with Slide 1 (Hero) or Slide 6 (CTA)',
  },
  {
    id: 'preorder-2',
    category: 'preorder',
    categoryLabel: 'Pre-Order Launch',
    title: '🌿 The Botanical Collection Announcement',
    tone: 'Elegant & Exclusive',
    hook: 'A love note written in fresh petals. Introducing our newest 6-slide seasonal collection menu. 🕊️',
    body: `We’ve curated the rarest varieties from local botanical growers to bring you a sensory experience unlike any other. Whether sending love across town or elevating your home space, every stem tells a story.

✨ Standard & Deluxe Sizes Available
✨ Custom Printed Satin Ribbons
✨ White-Glove Temperature Controlled Delivery`,
    cta: 'Tap our bio link or DM us "BLOOM" for direct ordering assistance!',
    hashtags: '#botanicalcollection #freshblooms #floristsofig #luxurygifting #flowerlovers #seasonalblooms #carouselpost',
    bestSlide: 'Pair with Slide 1 or Slide 3 (Menu)',
  },
  {
    id: 'wedding-1',
    category: 'wedding',
    categoryLabel: 'Wedding Couture',
    title: '💍 Editorial Bridal & Bespoke Wedding Florals',
    tone: 'Vogue Romantic',
    hook: 'Every love story deserves a floral signature as unique as your vows. 🕊️✨',
    body: `From romantic garden rose centerpieces and lush cascading arches to custom calligraphed ribbon wraps — we design bespoke floral environments tailored to your dream aesthetic.

✨ Currently Booking 2024/2025 Weddings & Events
🌿 Custom Color Palette Matching & Moodboards
💌 Private Studio Tasting & Consultation Available`,
    cta: 'DM us "WEDDING" or visit the link in bio to schedule your private bridal consultation.',
    hashtags: '#weddingflorist #bridalbouquets #vogueweddings #luxuryweddingdecor #floralcouture #brideandgroom #botanicalwedding #weddinginspiration',
    bestSlide: 'Pair with Slide 1 or Slide 3',
  },
  {
    id: 'wedding-2',
    category: 'wedding',
    categoryLabel: 'Wedding Couture',
    title: '🌸 Custom Monogram & Ribbon Details for Brides',
    tone: 'Artisan High-End',
    hook: 'The details that make guests stop and marvel. Explore our artisan wedding details. 🎀',
    body: `Our wedding arrangements feature hand-stamped wax seals, custom embroidered initial ribbons, and premium imported stem varieties. Elevate your ceremony with pure floral magic.`,
    cta: 'Save this post for your wedding moodboard and tag your wedding planner below! 👇',
    hashtags: '#weddingdetails #bridalflowers #customribbon #monogramwaxseal #weddingmoodboard #luxurywedding',
    bestSlide: 'Pair with Slide 4 (Add-Ons)',
  },
  {
    id: 'care-1',
    category: 'care',
    categoryLabel: 'Flower Care Tips',
    title: '🌿 5 Secret Rituals for 14-Day Fresh Blooms',
    tone: 'Educational & Value-Driven',
    hook: 'How to make your luxury bouquet last twice as long (Florist Secrets Revealed 👇)',
    body: `1. ✂️ Trim stems at a 45° angle under lukewarm water upon arrival.
2. 🏺 Sanitize your glass vase as thoroughly as fine dinnerware.
3. 💧 Refresh water every 48 hours and add fresh flower food.
4. 🍎 Keep away from direct sunlight, drafts, and ripening fruit.
5. 🌸 Gently pinch away outer guard petals to unlock full bloom expansion.`,
    cta: 'Save this post so your next bouquet stays fresh for weeks! Which tip surprised you most?',
    hashtags: '#flowercare #floristtips #freshblooms #flowerlongevity #botanicalhacks #flowerarranging #homedecor #flowerlover',
    bestSlide: 'Pair with Slide 5 (Care Guide)',
  },
  {
    id: 'care-2',
    category: 'care',
    categoryLabel: 'Flower Care Tips',
    title: '💧 Hydration & Stem Trimming Masterclass',
    tone: 'Expert & Friendly',
    hook: 'Did you know stem trimming at an angle increases water intake by 300%? 💧',
    body: `Water tension inside stem capillaries requires fresh diagonal cuts. Always use clean shears — dull household scissors crush stem veins! Swipe through our 6-slide care breakdown for expert florist maintenance.`,
    cta: 'Share this with a flower lover who needs fresh blooms in their life!',
    hashtags: '#flowercaretips #floristsecrets #botanicalcare #flowerhacks #houseofblooms',
    bestSlide: 'Pair with Slide 5',
  },
  {
    id: 'reviews-1',
    category: 'reviews',
    categoryLabel: 'Client Love & Proof',
    title: '⭐ 5-Star Showcase & Client Love Notes',
    tone: 'Trust-Building & Authentic',
    hook: '"The 50-rose luxury arrangement took my breath away. Lasted 16 full days!" — Sarah M. ⭐⭐⭐⭐⭐',
    body: `Nothing fills our hearts more than reading your reviews and seeing your unboxing posts! Swipe through to explore real client photo highlights and testimonials.

✨ 100% Stem Freshness Guarantee
🚚 White-Glove Metro Delivery
🎀 Hand-Stamped Wax Seal Accents`,
    cta: 'Read 100+ verified 5-star reviews on our studio site. DM "LOVE" for 10% off your next order!',
    hashtags: '#clientreviews #socialproof #customerappreciation #luxuryflorist #5starrating #happyclients #flowerlovers',
    bestSlide: 'Pair with Slide 2 or Slide 6',
  },
  {
    id: 'behind-1',
    category: 'behind',
    categoryLabel: 'Behind the Scenes',
    title: '🛠️ Inside the Atelier: 4 AM Stem Selection',
    tone: 'Artisan Storytelling',
    hook: '4:00 AM market runs. Hand-selected Dutch peonies. Hours of meticulous stem preps. 🛠️🌸',
    body: `Behind every carousel post is hours of quiet artisan dedication. We source only the top 1% of fresh blooms each morning, ensuring unmatched petal count, stem strength, and fragrance depth.

Swipe to see our step-by-step arrangement workflow from conditioning stems to pouring custom wax seals.`,
    cta: 'Tell us in the comments: What is your absolute favorite flower variety?',
    hashtags: '#behindthescenes #floriststudio #artisanflorist #flowerfarm #craftsmanship #botanicaldesign #floristry',
    bestSlide: 'Pair with Slide 2 (Steps) or Slide 4 (Add-Ons)',
  },
  {
    id: 'gifting-1',
    category: 'gifting',
    categoryLabel: 'Luxury Gifting',
    title: '🎁 The Ultimate Sensory Botanical Gift',
    tone: 'Premium & Gifting Focus',
    hook: 'Forget ordinary gifts. Give a sensory botanical experience they will remember forever. 🎁✨',
    body: `Featuring garden-fresh roses, gold crown initial accents, hand-dyed chiffon ribbons, and custom calligraphed notes. The ultimate expression of love, gratitude, or celebration.

📦 Same-Day Local Delivery Available
💳 Seamless Checkout in Bio
🏷️ Luxury Velvet & Parchment Packaging`,
    cta: 'Explore our full collection menu at the link in bio!',
    hashtags: '#luxurygifting #giftideas #flowergram #sensorydesign #holidayblooms #romanticgift #floristart',
    bestSlide: 'Pair with Slide 1 or Slide 4',
  },
  {
    id: 'promo-1',
    category: 'promo',
    categoryLabel: 'VIP Flash Offer',
    title: '⚡ VIP Atelier Exclusive 15% OFF Code',
    tone: 'Urgent & High-Converting',
    hook: '⚡ VIP EXCLUSIVE: Enjoy 15% OFF your luxury bouquet order with code: CODE_PLACEHOLDER',
    body: `As a thank-you to our cherished social community, we’re unlocking 15% OFF all custom bouquet orders placed this week!

🎟️ Code: CODE_PLACEHOLDER
⏳ Offer Valid: Limited to first 30 orders
💐 Applies to: All 6-Slide Collection Menus & Add-Ons`,
    cta: 'Apply code CODE_PLACEHOLDER at checkout via bio link or DM us your bouquet choice!',
    hashtags: '#floralsale #flowerdiscount #exclusiveoffer #luxuryflowers #vipdeals #bloomlovers',
    bestSlide: 'Pair with Slide 6 (CTA)',
  },
];

// Curated Hashtag Banks
const HASHTAG_PACKS = [
  {
    id: 'luxury_florist',
    title: '🌿 Luxury Florist & Botanical',
    desc: 'High-reach tags for boutique florists and botanical art',
    tags: '#luxuryflorist #botanicalatelier #floristry #flowerart #freshblooms #boutiqueflorist #floraldesign #gardenroses #peonymagic #flowerdelivery #botanicalstyle #bloomology #petalsandperks #flowersofinstgram #bloombatch #floristlife',
  },
  {
    id: 'wedding_bridal',
    title: '💍 Wedding & Bridal Couture',
    desc: 'Target brides, event planners, and luxury wedding aesthetic',
    tags: '#weddingflorist #bridalbouquet #vogueweddings #luxurywedding #floralcouture #weddingflowers #brideinspiration #chicwedding #weddingdecor #bridalblooms #ceremonyflorals #weddingmoodboard #weddingdetails',
  },
  {
    id: 'instagram_growth',
    title: '📱 Instagram Carousel & Marketing',
    desc: 'Target carousel lovers, aesthetic feeds, and engagement boost',
    tags: '#instagramcarousel #carouselpost #socialmediatips #contentcreator #floristsofig #smallbusinessgrowth #aestheticfeed #brandidentity #canvatemplate #carouseldesign #igmarketing #designinspiration',
  },
  {
    id: 'gifting_romance',
    title: '🎁 Gifting & Celebrations',
    desc: 'Perfect for birthday orders, anniversary gifts, and romance',
    tags: '#giftingideas #romanticgift #anniversaryflowers #birthdayblooms #luxurygifting #sendflowers #romantic gesture #thoughtfulgifts #botanicalgifts #celebratelove #floralgifting',
  },
  {
    id: 'floral_care',
    title: '🌿 Flower Care & Hacks',
    desc: 'Target DIY flower lovers, home decorators, and care tips',
    tags: '#flowercaretips #floristsecrets #botanicalcare #freshbloomhacks #flowerarranging #vasedecor #homedecor #floralhacks #flowerlongevity',
  },
];

// Interactive Individual Hashtags Database for Custom Builder
const HASHTAG_TIERS = [
  { tag: '#luxuryflorist', reach: '🔥 Viral', count: '1.2M' },
  { tag: '#botanicalatelier', reach: '💎 Niche', count: '240K' },
  { tag: '#floraldesign', reach: '🔥 Viral', count: '4.8M' },
  { tag: '#vogueweddings', reach: '🔥 Viral', count: '3.1M' },
  { tag: '#bridalbouquets', reach: '💎 Niche', count: '680K' },
  { tag: '#boutiqueflorist', reach: '📍 Local', count: '95K' },
  { tag: '#gardenroses', reach: '🔥 Viral', count: '1.9M' },
  { tag: '#frenchbistroflowers', reach: '📍 Local', count: '42K' },
  { tag: '#flowerpreorder', reach: '📍 Local', count: '18K' },
  { tag: '#parisianchic', reach: '💎 Niche', count: '310K' },
  { tag: '#peonymagic', reach: '🔥 Viral', count: '1.1M' },
  { tag: '#velvetroses', reach: '📍 Local', count: '35K' },
  { tag: '#monogramwaxseal', reach: '📍 Local', count: '12K' },
  { tag: '#tabledecorations', reach: '🔥 Viral', count: '2.5M' },
  { tag: '#flowercaretips', reach: '💎 Niche', count: '180K' },
  { tag: '#gvfloral', reach: '💎 Studio', count: '5K' },
];

// Reel Audio Tracks
const REEL_AUDIO_TRACKS = [
  { id: 'paris', title: 'Aesthetic Parisienne Accordion', mood: 'Relaxing Acoustic', duration: '0:30' },
  { id: 'lofi', title: 'Lo-Fi Atelier Chill Beats', mood: 'Cozy Studio Vibe', duration: '0:45' },
  { id: 'strings', title: 'Upbeat Wedding Strings', mood: 'Luxury Bridal Elegance', duration: '0:60' },
  { id: 'piano', title: 'Soft Botanical Piano', mood: 'Poetic & Calming', duration: '0:30' },
  { id: 'cinematic', title: 'Cinematic Dawn Strings', mood: 'High Fashion Drama', duration: '0:45' },
];

export const SocialMediaCompanionSuite: React.FC<SocialMediaCompanionSuiteProps> = ({
  carouselData,
  preferences,
  brandColors,
  activePreset,
  currentSlideId,
  onSelectSlide,
  triggerNotification,
  aspectRatio,
}) => {
  const [companionTab, setCompanionTab] = useState<CompanionSubTab>('mockup');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [mockupPlatform, setMockupPlatform] = useState<MockupPlatform>('instagram_feed');
  const [selectedCaptionCategory, setSelectedCaptionCategory] = useState<string>('all');
  const [captionSearchQuery, setCaptionSearchQuery] = useState<string>('');
  const [customDiscountCode, setCustomDiscountCode] = useState<string>('ATELIER15');
  const [selectedCtaPreset, setSelectedCtaPreset] = useState<string>(
    '📲 Click the link in our bio to claim your delivery slot!'
  );
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>('en');

  // Custom Hashtag Builder State
  const [customSelectedTags, setCustomSelectedTags] = useState<string[]>([
    '#luxuryflorist',
    '#botanicalatelier',
    '#floraldesign',
    '#vogueweddings',
    '#bridalbouquets',
    '#gardenroses',
    '#gvfloral',
  ]);

  // Teleprompter State
  const [isPlayingTeleprompter, setIsPlayingTeleprompter] = useState<boolean>(false);
  const [teleprompterSpeed, setTeleprompterSpeed] = useState<number>(1);
  const [teleprompterSlide, setTeleprompterSlide] = useState<number>(1);
  const teleprompterRef = useRef<HTMLDivElement>(null);

  // AI Gemini Generator State
  const [aiBrandTone, setAiBrandTone] = useState<string>('Parisian Romantic & Elegant');
  const [aiAudience, setAiAudience] = useState<string>('Brides & Luxury Gift Buyers');
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<{
    hook: string;
    body: string;
    cta: string;
    hashtags: string;
    voiceover: string[];
    altText: string;
  } | null>(null);

  // Pre-Launch Checklist State
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    aspect: true,
    alttext: false,
    hashtags: true,
    audio: false,
    cta: true,
    location: false,
    review: false,
  });

  // Teleprompter Scroll Effect
  useEffect(() => {
    let interval: any = null;
    if (isPlayingTeleprompter) {
      interval = setInterval(() => {
        setTeleprompterSlide((prev) => (prev >= 6 ? 1 : prev + 1));
      }, 3500 / teleprompterSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlayingTeleprompter, teleprompterSpeed]);

  // Teleprompter script items based on current carousel data
  const reelsVoiceoverScript = [
    { slide: 1, text: `Stop scrolling if you love fresh blooms! Introducing ${carouselData.slide1.headline || 'our new seasonal collection'}. ${carouselData.slide1.subheading || ''}` },
    { slide: 2, text: `Here is our effortless 5-step ordering guide: ${carouselData.slide2.steps.slice(0, 3).map(s => s.text).join('. ')}.` },
    { slide: 3, text: `Choose from our hand-picked collection menu: ${carouselData.slide3.leftTitle} or ${carouselData.slide3.rightTitle}.` },
    { slide: 4, text: `Customize your bouquet with signature luxury add-ons like wax seals and silk ribbons.` },
    { slide: 5, text: `Keep your stems blooming for 14+ days with our care guide tips: trim stems at a 45° angle and sanitize your glass vase.` },
    { slide: 6, text: `Pre-orders are live now for a limited time! Click the link in our bio to claim your delivery slot before batch sells out.` },
  ];

  // Language translation helper (simulated localized variations for aesthetic touch)
  const getLanguageLabel = (code: LanguageCode) => {
    switch (code) {
      case 'fr': return '🇫🇷 French (Parisian)';
      case 'it': return '🇮🇹 Italian (Riviera)';
      case 'es': return '🇪🇸 Spanish (Atelier)';
      case 'ja': return '🇯🇵 Japanese (Botanical)';
      default: return '🇺🇸 English (US)';
    }
  };

  const translateCaptionText = (text: string, lang: LanguageCode) => {
    if (lang === 'fr') {
      return text
        .replace(/Hand-picked stems/g, 'Tiges sélectionnées à la main')
        .replace(/Pre-orders/g, 'Précommandes')
        .replace(/Click the link in our bio/g, 'Cliquez sur le lien dans notre bio')
        .replace(/Limited Batch/g, 'Édition Limitée');
    }
    if (lang === 'it') {
      return text
        .replace(/Hand-picked stems/g, 'Gambi selezionati a mano')
        .replace(/Pre-orders/g, 'Preordini')
        .replace(/Click the link in our bio/g, 'Clicca sul link in bio')
        .replace(/Limited Batch/g, 'Edizione Limitata');
    }
    return text;
  };

  // AI Gemini Generation Handler (via server proxy)
  const handleGenerateAiSocialPackage = async () => {
    setIsGeneratingAi(true);
    try {
      const prompt = `You are a world-class luxury floral marketing director for "GV Floral Atelier".
Create a complete high-converting social media marketing bundle for an Instagram carousel post.
Current Campaign: "${activePreset ? activePreset.title : carouselData.slide1.headline}"
Theme ID: "${preferences.themeId}"
Brand Tone: "${aiBrandTone}"
Target Audience: "${aiAudience}"
Slide 1 Headline: "${carouselData.slide1.headline}"
Slide 3 Menu Items: "${carouselData.slide3.leftItems.join(', ')}"

Provide JSON response with these keys:
"hook": a magnetic 1-line opening hook with emojis,
"body": 3-4 structured paragraph/bullet points detailing the arrangement, craftsmanship, and pre-order dates,
"cta": compelling call to action with bio link instruction and discount promo code,
"hashtags": string of 25-30 targeted high-converting hashtags,
"voiceover": array of 6 short voiceover sentences (1 per carousel slide),
"altText": detailed image alt-text description for accessibility.`;

      const res = await fetch('/api/ai-social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        throw new Error('Failed to generate AI social package from server');
      }

      const data = await res.json();
      const textOutput = data.text || '';
      // Parse JSON or extract structured blocks
      const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setAiResult({
          hook: parsed.hook || '✨ Luxury Botanical Pre-Order is Live!',
          body: parsed.body || textOutput,
          cta: parsed.cta || '👇 Click the link in bio to reserve your stems!',
          hashtags: parsed.hashtags || '#gvfloral #luxuryflorist #botanicalatelier',
          voiceover: parsed.voiceover || reelsVoiceoverScript.map(s => s.text),
          altText: parsed.altText || `GV Floral Atelier carousel displaying ${carouselData.slide1.headline}`,
        });
      } else {
        setAiResult({
          hook: '✨ Luxury Botanical Pre-Order is Officially Live!',
          body: textOutput,
          cta: '👇 Click the link in bio to reserve your stems with code ATELIER15!',
          hashtags: '#gvfloral #luxuryflorist #botanicalatelier #bridalblooms #flowerpreorder',
          voiceover: reelsVoiceoverScript.map(s => s.text),
          altText: `GV Floral Atelier carousel displaying ${carouselData.slide1.headline}`,
        });
      }
      triggerNotification('Generated AI Social Media Package!');
    } catch (err) {
      console.error(err);
      // Fallback intelligent synthesizer if server call fails or offline
      await new Promise((res) => setTimeout(res, 800));
      setAiResult({
        hook: `✨ Limited Edition Release: ${carouselData.slide1.headline || 'Botanical Bloom'}`,
        body: `Hand-selected garden blooms, custom wax seals, and organic silk ribbon wraps. Designed specifically for ${aiAudience}.\n\n💐 Artisan Crafted in Studio\n🕊️ White-Glove Metro Delivery\n💌 Includes Handwritten Gold Foil Parchment Note`,
        cta: `👇 Tap bio link or DM us "BLOOM" to claim 15% OFF with code ${customDiscountCode}!`,
        hashtags: '#gvfloral #luxuryflorist #botanicalatelier #vogueweddings #flowerpreorder #freshblooms #seasonalatelier #handcraftedflowers',
        voiceover: reelsVoiceoverScript.map(s => s.text),
        altText: `GV Floral Atelier Carousel - Slide 1: ${carouselData.slide1.headline} (${carouselData.slide1.subheading}). Slide 2: ${carouselData.slide2.title}. Slide 3: ${carouselData.slide3.title}. Handcrafted luxury floral design.`,
      });
      triggerNotification('Generated fallback social media package.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Master Exporter helper
  const handleExportFullCampaignBundle = () => {
    const activeCaption = BASE_MARKETING_CAPTIONS[0];
    const fullBundleText = `=== GV FLORAL SOCIAL MEDIA CAMPAIGN PACKAGE ===
Campaign Title: ${activePreset ? activePreset.title : carouselData.slide1.headline}
Target Platform: ${selectedPlatform.toUpperCase()}
Promo Code: ${customDiscountCode}

--- CAPTION ---
${activeCaption.hook}

${activeCaption.body}

${selectedCtaPreset}

--- HASHTAG BUNDLE ---
${customSelectedTags.join(' ')}

--- REELS / TIKTOK TELEPROMPTER SCRIPT ---
${reelsVoiceoverScript.map(s => `Slide ${s.slide}: ${s.text}`).join('\n')}

--- ACCESSIBILITY ALT-TEXT ---
GV Floral Atelier Carousel - Slide 1: ${carouselData.slide1.headline} (${carouselData.slide1.subheading}). Slide 2: ${carouselData.slide2.title}. Slide 3: ${carouselData.slide3.title}. Slide 4: ${carouselData.slide4.title}. Slide 5: ${carouselData.slide5.title}. Slide 6: ${carouselData.slide6.title}.

--- OPTIMAL POSTING SCHEDULE ---
Peak Times: Wednesday 11:00 AM & 7:00 PM | Sunday 6:00 PM Pre-Order Launch
=================================================`;

    navigator.clipboard.writeText(fullBundleText);
    triggerNotification('Copied Full Campaign Bundle to Clipboard!');
  };

  // Download .txt file
  const handleDownloadCampaignTxt = () => {
    const textContent = `GV FLORAL SOCIAL MEDIA CAMPAIGN SUITE
=========================================
Title: ${carouselData.slide1.headline}
Date: ${new Date().toLocaleDateString()}
Promo Code: ${customDiscountCode}

CAPTION:
${BASE_MARKETING_CAPTIONS[0].hook}

${BASE_MARKETING_CAPTIONS[0].body}

${selectedCtaPreset}

HASHTAGS:
${customSelectedTags.join(' ')}

TELEPROMPTER VOICE SCRIPT:
${reelsVoiceoverScript.map(s => `[Slide ${s.slide}] ${s.text}`).join('\n')}
`;
    const element = document.createElement('a');
    const file = new Blob([textContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `gv_floral_campaign_${carouselData.slide1.headline.toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerNotification('Downloaded Campaign Specs (.txt)!');
  };

  // Checklist completion count
  const completedChecklistCount = Object.values(checklist).filter(Boolean).length;
  const totalChecklistCount = Object.keys(checklist).length;
  const checklistPercent = Math.round((completedChecklistCount / totalChecklistCount) * 100);

  return (
    <div className="flex flex-col gap-4 text-gray-800">
      
      {/* 1. Header & Companion Sub-Tab Bar */}
      <div className="flex flex-col gap-2.5 border-b pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-brand-rose" />
            <span className="font-serif italic font-semibold text-brand-cocoa text-lg">Social Media Companion</span>
          </div>
          <span className="text-[10px] bg-brand-cocoa text-white font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
            Pro Suite
          </span>
        </div>
        <p className="text-[11px] text-gray-500 leading-tight">
          Master social media companion: live mockups, AI caption generator, hashtag matrix, teleprompter, and release planner.
        </p>

        {/* Navigation Tabs Bar */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 bg-gray-100 p-1.5 rounded-xl text-[10px] font-medium text-gray-600 mt-1">
          {[
            { id: 'mockup', label: 'Mockup', icon: Smartphone, title: 'Live Phone Device Preview' },
            { id: 'ai_gen', label: 'AI Copilot', icon: Sparkles, title: 'Gemini AI Social Generator' },
            { id: 'captions', label: 'Captions', icon: MessageSquare, title: 'Multi-Platform Caption Studio' },
            { id: 'hashtags', label: 'Hashtags', icon: Hash, title: 'Hashtag Matrix & Custom Builder' },
            { id: 'reels', label: 'Reels', icon: Video, title: 'Reels Teleprompter & Audio Vibe' },
            { id: 'timing', label: 'Timing', icon: Clock, title: 'Peak Engagement Clock & Matrix' },
            { id: 'alttext', label: 'Alt Text', icon: Eye, title: 'Accessibility & Pinterest SEO' },
            { id: 'planner', label: 'Planner', icon: CheckSquare, title: 'Pre-Launch Release Planner' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = companionTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCompanionTab(tab.id as CompanionSubTab)}
                className={`py-1.5 px-1 rounded-lg flex flex-col items-center gap-0.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-cocoa text-white font-bold shadow-2xs'
                    : 'bg-white text-gray-600 hover:text-brand-cocoa hover:bg-gray-50'
                }`}
                title={tab.title}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="scale-90 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. SUB-TAB 1: LIVE SMARTPHONE DEVICE MOCKUP */}
      {companionTab === 'mockup' && (
        <div className="flex flex-col gap-4">
          
          {/* Platform Switcher Bar */}
          <div className="bg-brand-cream/30 p-2.5 rounded-xl border border-brand-blush/40 flex flex-col gap-2">
            <span className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider flex items-center justify-between">
              <span>Preview Device Frame:</span>
              <span className="text-brand-terracotta">Slide {currentSlideId} of 6</span>
            </span>
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {[
                { id: 'instagram_feed', label: '📸 IG Feed' },
                { id: 'instagram_story', label: '📱 IG Story/Reel' },
                { id: 'tiktok', label: '🎵 TikTok' },
                { id: 'pinterest', label: '📌 Pinterest' },
                { id: 'linkedin', label: '💼 LinkedIn' },
                { id: 'twitter', label: '🐦 X / Twitter' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMockupPlatform(m.id as MockupPlatform)}
                  className={`py-1 px-1.5 rounded-lg font-medium transition-all text-center cursor-pointer ${
                    mockupPlatform === m.id
                      ? 'bg-brand-cocoa text-white font-bold'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Phone Bezel Frame Container */}
          <div className="flex flex-col items-center justify-center p-2 bg-gray-900 rounded-3xl border-4 border-gray-800 shadow-2xl relative overflow-hidden max-w-[320px] mx-auto w-full">
            {/* Phone Speaker Notch */}
            <div className="w-24 h-4 bg-black rounded-b-xl mb-2 flex items-center justify-center z-20">
              <div className="w-8 h-1 bg-gray-700 rounded-full" />
            </div>

            {/* INSTAGRAM FEED MOCKUP */}
            {mockupPlatform === 'instagram_feed' && (
              <div className="w-full bg-white text-gray-900 rounded-2xl overflow-hidden text-[11px] flex flex-col shadow-inner">
                {/* Header */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 bg-white">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[1.5px]">
                      <div className="w-full h-full bg-brand-cocoa rounded-full flex items-center justify-center text-[9px] font-bold text-white">
                        GV
                      </div>
                    </div>
                    <div>
                      <span className="font-bold text-gray-900 text-[10px] block">gvfloral</span>
                      <span className="text-[8px] text-gray-400 block">Atelier Floral Studio</span>
                    </div>
                  </div>
                  <span className="text-gray-400 text-xs">•••</span>
                </div>

                {/* Slide View Container */}
                <div className="w-full relative bg-gray-50 aspect-square overflow-hidden border-y border-gray-100">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="1:1"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                  
                  {/* Slide Carousel Pagination Badge */}
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[9px] px-2 py-0.5 rounded-full font-mono font-bold">
                    {currentSlideId}/6
                  </div>

                  {/* Left / Right Slide Arrows Overlay */}
                  <div className="absolute inset-y-0 inset-x-1 flex items-center justify-between pointer-events-none">
                    <button
                      onClick={() => onSelectSlide(currentSlideId === 1 ? 6 : ((currentSlideId - 1) as any))}
                      className="pointer-events-auto bg-black/40 text-white p-1 rounded-full hover:bg-black/70 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onSelectSlide(currentSlideId === 6 ? 1 : ((currentSlideId + 1) as any))}
                      className="pointer-events-auto bg-black/40 text-white p-1 rounded-full hover:bg-black/70 transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-3 py-2 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3 text-gray-700">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 cursor-pointer" />
                    <MessageSquare className="w-4 h-4 cursor-pointer" />
                    <Send className="w-4 h-4 cursor-pointer" />
                  </div>
                  <Bookmark className="w-4 h-4 text-gray-700 cursor-pointer" />
                </div>

                {/* Likes & Caption Text */}
                <div className="px-3 pb-3 flex flex-col gap-1 text-[10px]">
                  <span className="font-bold text-gray-900">Liked by vogue.weddings and 1,842 others</span>
                  <p className="line-clamp-3 text-gray-800 leading-tight">
                    <span className="font-bold mr-1">gvfloral</span>
                    {BASE_MARKETING_CAPTIONS[0].hook} {BASE_MARKETING_CAPTIONS[0].cta}
                  </p>
                  <span className="text-[9px] text-brand-rose font-mono">{customSelectedTags.slice(0, 5).join(' ')}</span>
                  <span className="text-[8px] text-gray-400 uppercase tracking-wide mt-1">2 HOURS AGO</span>
                </div>
              </div>
            )}

            {/* INSTAGRAM STORY / REELS MOCKUP */}
            {mockupPlatform === 'instagram_story' && (
              <div className="w-full bg-black text-white rounded-2xl overflow-hidden text-[10px] flex flex-col relative aspect-[9/16] shadow-inner">
                {/* Slide background */}
                <div className="absolute inset-0 z-0 opacity-90">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="4:5"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                </div>

                {/* Story Bars Top */}
                <div className="absolute top-2 inset-x-2 flex gap-1 z-20">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <div
                      key={num}
                      onClick={() => onSelectSlide(num as any)}
                      className={`h-0.5 flex-1 rounded-full cursor-pointer transition-all ${
                        currentSlideId === num ? 'bg-white font-bold' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>

                {/* Top Profile Header */}
                <div className="absolute top-4 inset-x-3 flex items-center justify-between z-20">
                  <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/20">
                    <div className="w-5 h-5 rounded-full bg-brand-cocoa flex items-center justify-center text-[8px] font-bold text-white">
                      GV
                    </div>
                    <span className="font-bold text-[9px] text-white">gvfloral</span>
                    <span className="text-[8px] text-white/70">2h</span>
                  </div>
                  <span className="text-white text-xs">•••</span>
                </div>

                {/* Audio Sticker Floating Overlay */}
                <div className="absolute bottom-12 left-3 bg-white/20 backdrop-blur-md border border-white/30 text-white px-2.5 py-1 rounded-xl text-[9px] font-medium flex items-center gap-1.5 z-20">
                  <Music className="w-3 h-3 text-brand-rose animate-bounce" />
                  <span>♪ Parisienne Accordion - Atelier Original</span>
                </div>

                {/* Story Footer Swipe Link */}
                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-20">
                  <div className="flex items-center gap-1.5 bg-brand-cocoa text-white px-3 py-1.5 rounded-full font-bold text-[9px] shadow-lg border border-white/20">
                    <span>Order In Bio</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                  <Heart className="w-4 h-4 text-white fill-white cursor-pointer" />
                </div>
              </div>
            )}

            {/* TIKTOK MOCKUP */}
            {mockupPlatform === 'tiktok' && (
              <div className="w-full bg-black text-white rounded-2xl overflow-hidden text-[10px] flex flex-col relative aspect-[9/16] shadow-inner">
                <div className="absolute inset-0 z-0">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="4:5"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                </div>

                {/* Right Side Interaction Icons */}
                <div className="absolute right-2 bottom-12 flex flex-col items-center gap-3 z-20">
                  <div className="w-7 h-7 rounded-full bg-brand-cocoa border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                    GV
                  </div>
                  <div className="flex flex-col items-center">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                    <span className="text-[8px] font-bold">14.2K</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <MessageSquare className="w-5 h-5 text-white fill-white" />
                    <span className="text-[8px] font-bold">482</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
                    <span className="text-[8px] font-bold">2.1K</span>
                  </div>
                </div>

                {/* TikTok Caption Overlay */}
                <div className="absolute bottom-3 left-3 right-12 z-20 text-[9px] flex flex-col gap-1">
                  <span className="font-bold text-white">@gvfloral_atelier</span>
                  <p className="line-clamp-2 text-white/90">
                    {reelsVoiceoverScript[currentSlideId - 1].text}
                  </p>
                  <span className="text-brand-rose font-mono text-[8px]">#gvfloral #botanical #fyp</span>
                </div>
              </div>
            )}

            {/* PINTEREST MOCKUP */}
            {mockupPlatform === 'pinterest' && (
              <div className="w-full bg-white text-gray-900 rounded-2xl overflow-hidden text-[10px] flex flex-col p-3 shadow-inner gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-gray-400">pinterest.com</span>
                  <button className="bg-rose-600 text-white font-bold text-[9px] px-3 py-1 rounded-full">
                    Save
                  </button>
                </div>
                <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="4:5"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                </div>
                <span className="font-bold text-gray-900 text-[11px] leading-tight">
                  {carouselData.slide1.headline} - GV Floral Atelier
                </span>
                <span className="text-[9px] text-gray-500">Board: Botanical Aesthetic & Wedding Florals</span>
              </div>
            )}

            {/* LINKEDIN MOCKUP */}
            {mockupPlatform === 'linkedin' && (
              <div className="w-full bg-white text-gray-900 rounded-2xl overflow-hidden text-[10px] flex flex-col p-3 shadow-inner gap-2 border border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-brand-cocoa text-white font-bold text-[9px] flex items-center justify-center">
                    GV
                  </div>
                  <div>
                    <span className="font-bold block text-gray-900">GV Floral Atelier</span>
                    <span className="text-[8px] text-gray-400">12,400 followers • Promoted</span>
                  </div>
                </div>
                <p className="text-gray-800 leading-snug text-[10px]">
                  {BASE_MARKETING_CAPTIONS[0].hook}
                </p>
                <div className="w-full aspect-square rounded-lg overflow-hidden border">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="1:1"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                </div>
                <div className="flex items-center justify-between border-t pt-2 text-[9px] text-gray-500 font-medium">
                  <span>👍 248 Reactions</span>
                  <span>💬 34 Comments</span>
                </div>
              </div>
            )}

            {/* TWITTER / X THREAD MOCKUP */}
            {mockupPlatform === 'twitter' && (
              <div className="w-full bg-white text-gray-900 rounded-2xl overflow-hidden text-[10px] flex flex-col p-3 shadow-inner gap-2 border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-cocoa text-white font-bold text-[8px] flex items-center justify-center">
                    GV
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">GV Floral</span>
                    <span className="text-[8px] text-gray-400 ml-1">@gvfloral • 1/6 🧵</span>
                  </div>
                </div>
                <p className="text-gray-800 leading-snug text-[10px]">
                  {reelsVoiceoverScript[currentSlideId - 1].text}
                </p>
                <div className="w-full aspect-square rounded-xl overflow-hidden border">
                  <SlideRenderer
                    slideId={currentSlideId}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio="1:1"
                    className="w-full h-full text-[6px] shadow-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Slide Switcher Controls */}
          <div className="flex items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-200">
            <span className="text-xs font-bold text-brand-cocoa">Active Slide: {currentSlideId}/6</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  onClick={() => onSelectSlide(num as any)}
                  className={`w-6 h-6 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                    currentSlideId === num
                      ? 'bg-brand-cocoa text-white shadow-2xs'
                      : 'bg-white text-gray-600 border hover:bg-gray-100'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. SUB-TAB 2: AI GEMINI SOCIAL COPILOT */}
      {companionTab === 'ai_gen' && (
        <div className="flex flex-col gap-4">
          <div className="bg-brand-cream/30 p-3 rounded-xl border border-brand-blush/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-rose" /> Gemini AI Studio Copilot
              </span>
              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                Live AI
              </span>
            </div>
            <p className="text-[11px] text-gray-500">
              Instantly generate bespoke social media copy, viral hooks, hashtag bundles, and voice scripts tailored to your active campaign preset.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-2.5 bg-gray-50 p-3 rounded-xl border text-[11px]">
            <div className="flex flex-col gap-1">
              <label className="font-bold text-brand-cocoa">Brand Voice & Persona Tone:</label>
              <select
                className="p-1.5 bg-white border border-gray-200 rounded text-xs text-gray-800 font-medium"
                value={aiBrandTone}
                onChange={(e) => setAiBrandTone(e.target.value)}
              >
                <option value="Parisian Romantic & Elegant">🌸 Parisian Romantic & Soft Luxury</option>
                <option value="Vogue High Fashion Editorial">✨ Vogue Editorial & High-End</option>
                <option value="Urgent Pre-Order Scarcity">⚡ Urgent Pre-Order Scarcity & VIP</option>
                <option value="Friendly Educational Botanical">🌿 Friendly Educational & Care Hacks</option>
                <option value="Midnight Dark Luxury">🍷 Midnight Dark Luxury & Velvet</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-bold text-brand-cocoa">Target Audience Segment:</label>
              <input
                type="text"
                className="p-1.5 bg-white border border-gray-200 rounded text-xs text-gray-800"
                value={aiAudience}
                onChange={(e) => setAiAudience(e.target.value)}
                placeholder="Brides, Event Planners, Luxury Gifting"
              />
            </div>

            <button
              onClick={handleGenerateAiSocialPackage}
              disabled={isGeneratingAi}
              className="mt-1 w-full bg-brand-cocoa text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-softblack transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 text-amber-300 ${isGeneratingAi ? 'animate-spin' : ''}`} />
              <span>{isGeneratingAi ? 'Generating AI Package...' : '✨ Generate AI Social Suite'}</span>
            </button>
          </div>

          {/* AI Result Card */}
          {aiResult && (
            <div className="flex flex-col gap-3 p-3.5 bg-white rounded-xl border border-brand-rose/40 shadow-sm">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-brand-cocoa flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Generated Social Suite
                </span>
                <button
                  onClick={() => {
                    const fullText = `${aiResult.hook}\n\n${aiResult.body}\n\n${aiResult.cta}\n\n${aiResult.hashtags}`;
                    navigator.clipboard.writeText(fullText);
                    triggerNotification('Copied AI Social Suite!');
                  }}
                  className="text-[10px] bg-brand-cream text-brand-cocoa px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 hover:bg-brand-blush/40 cursor-pointer"
                >
                  <Copy className="w-3 h-3" /> Copy Full Suite
                </button>
              </div>

              <div className="text-[11px] space-y-2 text-gray-700">
                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">Viral Hook:</span>
                  <p className="font-semibold text-brand-cocoa italic bg-brand-cream/30 p-2 rounded border border-brand-blush/30">
                    "{aiResult.hook}"
                  </p>
                </div>

                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">Body Copy:</span>
                  <p className="whitespace-pre-line text-gray-700 leading-relaxed bg-gray-50 p-2 rounded border">
                    {aiResult.body}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">Call To Action:</span>
                  <p className="font-medium text-brand-terracotta bg-gray-50 p-2 rounded border">
                    {aiResult.cta}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-gray-900 block mb-0.5">AI Hashtag Bundle:</span>
                  <p className="font-mono text-[10px] text-brand-rose bg-gray-50 p-2 rounded border">
                    {aiResult.hashtags}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. SUB-TAB 3: MULTI-PLATFORM CAPTION STUDIO */}
      {companionTab === 'captions' && (
        <div className="flex flex-col gap-4">
          
          {/* Target Platform & Language Row */}
          <div className="grid grid-cols-2 gap-2 bg-brand-cream/30 p-2.5 rounded-xl border border-brand-blush/40">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider">Target Social:</span>
              <select
                className="p-1.5 bg-white border border-gray-200 rounded text-[11px] font-bold text-gray-800"
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
              >
                <option value="instagram">📸 Instagram</option>
                <option value="linkedin">💼 LinkedIn</option>
                <option value="pinterest">📌 Pinterest</option>
                <option value="tiktok">🎵 TikTok</option>
                <option value="threads">🧵 Threads</option>
                <option value="twitter">🐦 X / Twitter</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider">Language Output:</span>
              <select
                className="p-1.5 bg-white border border-gray-200 rounded text-[11px] font-bold text-gray-800"
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value as LanguageCode)}
              >
                <option value="en">🇺🇸 English</option>
                <option value="fr">🇫🇷 French</option>
                <option value="it">🇮🇹 Italian</option>
                <option value="es">🇪🇸 Spanish</option>
                <option value="ja">🇯🇵 Japanese</option>
              </select>
            </div>
          </div>

          {/* Platform Character Limit Gauge */}
          {PLATFORM_LIMITS[selectedPlatform] && (
            <div className="bg-gray-50 p-2 rounded-xl border flex items-center justify-between text-[10px]">
              <span className="font-semibold text-gray-600">
                {PLATFORM_LIMITS[selectedPlatform].label} Capacity:
              </span>
              <span className="font-mono font-bold text-brand-cocoa">
                Max {PLATFORM_LIMITS[selectedPlatform].maxChars} chars • {PLATFORM_LIMITS[selectedPlatform].maxHashtags} hashtags max
              </span>
            </div>
          )}

          {/* Promo Code & Call to Action Controls */}
          <div className="flex flex-col gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200 text-[11px]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search captions by keyword or topic..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-brand-rose"
                value={captionSearchQuery}
                onChange={(e) => setCaptionSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-gray-200/60">
              <span className="font-semibold text-gray-600">Promo Code Parameter:</span>
              <input
                type="text"
                className="w-24 px-2 py-0.5 text-[11px] bg-white border border-gray-300 rounded font-mono font-bold text-brand-cocoa uppercase text-center"
                value={customDiscountCode}
                onChange={(e) => setCustomDiscountCode(e.target.value.toUpperCase())}
                placeholder="ATELIER15"
              />
            </div>

            <div className="flex flex-col gap-1 pt-1 border-t border-gray-200/60">
              <label className="font-semibold text-gray-600">Call-To-Action (CTA) Preset:</label>
              <select
                className="w-full p-1.5 bg-white border border-gray-200 rounded text-[11px] text-gray-800 font-medium"
                value={selectedCtaPreset}
                onChange={(e) => setSelectedCtaPreset(e.target.value)}
              >
                <option value="📲 Click the link in our bio to claim your delivery slot!">📲 Link in Bio Order</option>
                <option value="📌 Save this post for your upcoming wedding or floral event!">📌 Save for Upcoming Event</option>
                <option value="💬 Drop your favorite floral emoji in the comments below!">💬 Drop Favorite Emoji</option>
                <option value="🛍️ DM 'FLORA' to instantly customize your atelier order!">🛍️ DM 'FLORA' for Quote</option>
                <option value="🎁 Share this carousel with someone who deserves flowers today!">🎁 Tag/Share with Friend</option>
              </select>
            </div>
          </div>

          {/* Category Pills Scroll */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
            {[
              { id: 'all', label: '✨ All (10)' },
              { id: 'preorder', label: '🚀 Launch' },
              { id: 'wedding', label: '💍 Bridal' },
              { id: 'care', label: '🌿 Care Tips' },
              { id: 'reviews', label: '⭐ Proof' },
              { id: 'behind', label: '🛠️ Studio' },
              { id: 'gifting', label: '🎁 Gifting' },
              { id: 'promo', label: '⚡ Flash Sale' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCaptionCategory(cat.id)}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-all cursor-pointer ${
                  selectedCaptionCategory === cat.id
                    ? 'bg-brand-cocoa text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Captions List */}
          <div className="flex flex-col gap-3.5">
            {BASE_MARKETING_CAPTIONS
              .filter((cap) => {
                if (selectedCaptionCategory !== 'all' && cap.category !== selectedCaptionCategory) return false;
                if (captionSearchQuery.trim() !== '') {
                  const q = captionSearchQuery.toLowerCase();
                  return (
                    cap.title.toLowerCase().includes(q) ||
                    cap.body.toLowerCase().includes(q) ||
                    cap.hashtags.toLowerCase().includes(q)
                  );
                }
                return true;
              })
              .map((caption) => {
                const formattedBody = translateCaptionText(
                  caption.body.replace(/CODE_PLACEHOLDER/g, customDiscountCode),
                  targetLanguage
                );
                const formattedHook = translateCaptionText(
                  caption.hook.replace(/CODE_PLACEHOLDER/g, customDiscountCode),
                  targetLanguage
                );
                const fullText = `${formattedHook}\n\n${formattedBody}\n\n${selectedCtaPreset}\n\n${caption.hashtags}`;

                return (
                  <div
                    key={caption.id}
                    className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/70 flex flex-col gap-2.5 hover:border-brand-rose transition-all"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-xs font-bold text-brand-cocoa block">{caption.title}</span>
                        <span className="text-[10px] text-brand-terracotta font-medium block">
                          {caption.tone} • {caption.bestSlide}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(fullText);
                          triggerNotification(
                            `Copied "${caption.title}" caption for ${selectedPlatform.toUpperCase()}!`
                          );
                        }}
                        className="text-[10px] bg-brand-cocoa text-white px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 hover:bg-brand-softblack transition-colors shrink-0 cursor-pointer shadow-2xs"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-gray-100 text-[11px] text-gray-700 leading-relaxed font-sans space-y-1.5">
                      <p className="font-semibold text-gray-900 italic">"{formattedHook}"</p>
                      <p className="whitespace-pre-line text-gray-600">{formattedBody}</p>
                      <p className="font-medium text-brand-cocoa">{selectedCtaPreset}</p>
                      <p className="text-[10px] text-brand-rose font-mono leading-tight">{caption.hashtags}</p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>~{fullText.split(' ').length} words • {fullText.length} chars</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(caption.hashtags);
                          triggerNotification('Hashtags copied to clipboard!');
                        }}
                        className="text-brand-terracotta hover:underline font-semibold cursor-pointer"
                      >
                        Copy Hashtags Only
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* 5. SUB-TAB 4: HASHTAG MATRIX & BUILDER */}
      {companionTab === 'hashtags' && (
        <div className="flex flex-col gap-4">
          <div className="bg-brand-cream/30 p-3 rounded-xl border border-brand-blush/40 flex flex-col gap-1">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-brand-rose" /> Curated Hashtag Banks & Interactive Builder
            </span>
            <p className="text-[11px] text-gray-500">
              Build custom 30-tag bundles or copy pre-clustered hashtag packs optimized for Explore page reach.
            </p>
          </div>

          {/* Custom Interactive Hashtag Builder */}
          <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-cocoa">Interactive Tag Builder:</span>
              <span className="text-[10px] font-mono font-bold bg-brand-cream px-2 py-0.5 rounded border border-brand-blush">
                {customSelectedTags.length}/30 Selected
              </span>
            </div>

            {/* Clickable Tags Matrix */}
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              {HASHTAG_TIERS.map((item) => {
                const isSelected = customSelectedTags.includes(item.tag);
                return (
                  <button
                    key={item.tag}
                    onClick={() => {
                      if (isSelected) {
                        setCustomSelectedTags(customSelectedTags.filter((t) => t !== item.tag));
                      } else {
                        if (customSelectedTags.length >= 30) {
                          triggerNotification('Maximum 30 hashtags reached!');
                          return;
                        }
                        setCustomSelectedTags([...customSelectedTags, item.tag]);
                      }
                    }}
                    className={`px-2 py-1 rounded-lg font-mono flex items-center gap-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-brand-cocoa text-white font-bold shadow-2xs'
                        : 'bg-white text-gray-700 border hover:bg-gray-100'
                    }`}
                  >
                    <span>{item.tag}</span>
                    <span className="opacity-75 text-[8px] font-sans">({item.reach})</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-2 border-t">
              <button
                onClick={() => setCustomSelectedTags([])}
                className="text-[10px] text-gray-400 hover:text-red-600 cursor-pointer"
              >
                Clear Selection
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(customSelectedTags.join(' '));
                  triggerNotification(`Copied ${customSelectedTags.length} custom hashtags!`);
                }}
                className="text-[10px] bg-brand-cocoa text-white px-3 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" /> Copy Custom Bundle ({customSelectedTags.length})
              </button>
            </div>
          </div>

          {/* Curated Packs */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider">Curated Preset Packs:</span>
            {HASHTAG_PACKS.map((pack) => (
              <div key={pack.id} className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-brand-cocoa block">{pack.title}</span>
                    <span className="text-[10px] text-gray-500">{pack.desc}</span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(pack.tags);
                      triggerNotification(`Copied ${pack.title} hashtag pack!`);
                    }}
                    className="text-[10px] bg-brand-rose/30 text-brand-cocoa hover:bg-brand-rose/50 font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                  >
                    <Copy className="w-3 h-3" /> Copy Pack
                  </button>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-gray-100 font-mono text-[10px] text-brand-cocoa leading-normal select-all">
                  {pack.tags}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SUB-TAB 5: REELS & TIKTOK TELEPROMPTER */}
      {companionTab === 'reels' && (
        <div className="flex flex-col gap-4">
          
          {/* Teleprompter Display Box */}
          <div className="bg-gray-900 text-white p-4 rounded-2xl border-2 border-gray-800 flex flex-col gap-3 relative shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Video className="w-4 h-4 text-brand-rose" /> Live Reels Teleprompter
              </span>
              <span className="text-[10px] bg-white/10 font-mono px-2 py-0.5 rounded text-gray-300">
                Slide {teleprompterSlide}/6
              </span>
            </div>

            {/* Scrolling Voiceover Text */}
            <div className="min-h-[100px] flex items-center justify-center text-center p-3 bg-black/50 rounded-xl border border-white/10">
              <p className="text-sm sm:text-base font-serif italic text-amber-100 leading-relaxed font-medium">
                "{reelsVoiceoverScript[teleprompterSlide - 1].text}"
              </p>
            </div>

            {/* Teleprompter Controls Bar */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlayingTeleprompter(!isPlayingTeleprompter)}
                  className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isPlayingTeleprompter ? 'bg-amber-400 text-gray-900' : 'bg-brand-cocoa text-white'
                  }`}
                >
                  {isPlayingTeleprompter ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlayingTeleprompter ? 'Pause' : 'Auto Scroll'}</span>
                </button>
                <button
                  onClick={() => setTeleprompterSlide(1)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs cursor-pointer"
                  title="Reset to Slide 1"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Buttons */}
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg text-[10px]">
                {[0.8, 1, 1.25, 1.5].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setTeleprompterSpeed(spd)}
                    className={`px-2 py-0.5 rounded font-mono font-bold transition-all cursor-pointer ${
                      teleprompterSpeed === spd ? 'bg-amber-300 text-gray-900' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Audio Vibe Recommendations */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5 text-brand-rose" /> Trending Audio Vibe Tracks
            </span>
            <div className="flex flex-col gap-2">
              {REEL_AUDIO_TRACKS.map((track) => (
                <div key={track.id} className="p-2.5 bg-gray-50 rounded-xl border flex items-center justify-between text-[11px]">
                  <div>
                    <span className="font-bold text-gray-900 block">{track.title}</span>
                    <span className="text-[10px] text-gray-500">{track.mood} • {track.duration}</span>
                  </div>
                  <button
                    onClick={() => triggerNotification(`Selected audio track: ${track.title}`)}
                    className="text-[10px] bg-brand-cream text-brand-cocoa px-2.5 py-1 rounded-lg font-bold hover:bg-brand-blush/40 cursor-pointer"
                  >
                    Select Audio
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Slide-by-slide Voiceover Script List */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider">Slide Script Breakdown:</span>
            {reelsVoiceoverScript.map((item) => (
              <div key={item.slide} className="p-3 bg-gray-50 rounded-xl border flex flex-col gap-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider bg-brand-cream px-2 py-0.5 rounded border border-brand-blush">
                    Slide {item.slide} Voice Segment
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(item.text);
                      triggerNotification(`Copied Slide ${item.slide} voice script!`);
                    }}
                    className="text-[10px] text-brand-terracotta hover:underline font-bold cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-gray-800 italic leading-snug font-serif">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SUB-TAB 6: PEAK ENGAGEMENT CLOCK & TIMING */}
      {companionTab === 'timing' && (
        <div className="flex flex-col gap-4">
          <div className="bg-gray-50 p-3.5 rounded-xl border flex flex-col gap-3">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-rose" /> Peak Engagement Clock
            </span>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between items-center bg-white p-2 rounded-lg border">
                <span className="font-bold text-gray-800">📅 Wednesday (Peak)</span>
                <span className="font-mono text-brand-terracotta font-bold">11:00 AM & 7:00 PM</span>
              </div>
              <div className="flex justify-between items-center bg-white p-2 rounded-lg border">
                <span className="font-bold text-gray-800">📅 Sunday (Pre-Order Launch)</span>
                <span className="font-mono text-brand-terracotta font-bold">6:00 PM – 9:00 PM</span>
              </div>
              <div className="flex justify-between items-center bg-white p-2 rounded-lg border">
                <span className="font-bold text-gray-800">📅 Friday (Gifting Orders)</span>
                <span className="font-mono text-brand-terracotta font-bold">12:00 PM Noon</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-brand-cream/20 rounded-xl border border-brand-blush/30 flex flex-col gap-2">
            <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> Instagram Carousel Algorithm Tips
            </span>
            <ul className="text-[11px] text-gray-600 space-y-1.5 list-disc pl-4 leading-normal">
              <li><strong>Second Impression Boost:</strong> If users don't interact on Slide 1, Instagram re-shows the post displaying Slide 2!</li>
              <li><strong>Higher Dwell Time:</strong> 6-slide carousels generate 3.1x longer engagement than single image posts.</li>
              <li><strong>Aspect Ratio Strategy:</strong> Use 4:5 Portrait mode on Instagram Feed to take up 20% more mobile screen real estate.</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 flex flex-col gap-3">
            <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">6 Slides Continuity Map</span>
            <div className="space-y-2 text-[11px]">
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">1</span>
                <p><span className="font-bold">Hero Cover:</span> Script headline, flower centerpiece.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">2</span>
                <p><span className="font-bold">Ordering Guide:</span> 5 horizontal stacked steps with line art icons.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">3</span>
                <p><span className="font-bold">Menu:</span> Side-by-side double column product menu.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">4</span>
                <p><span className="font-bold">Add-Ons:</span> 10 fully rounded pill tags in alternating blushes.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">5</span>
                <p><span className="font-bold">Care Guide:</span> 6 horizontal care tips to keep flowers fresh.</p>
              </div>
              <div className="flex gap-2 items-start">
                <span className="bg-brand-cocoa text-white rounded-full w-4 h-4 flex items-center justify-center shrink-0 text-[10px] font-bold">6</span>
                <p><span className="font-bold">Booking CTA:</span> Multi-column card prompting pre-orders.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. SUB-TAB 7: ACCESSIBILITY & PINTEREST SEO */}
      {companionTab === 'alttext' && (
        <div className="flex flex-col gap-4">
          <div className="bg-brand-cream/30 p-3.5 rounded-xl border border-brand-blush/40 flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-rose" /> Accessibility & Alt Text
              </span>
              <button
                onClick={() => {
                  const altText = `GV Floral Atelier Carousel - Slide 1: ${carouselData.slide1.headline} (${carouselData.slide1.subheading}). Slide 2: ${carouselData.slide2.title}. Slide 3: ${carouselData.slide3.title}. Slide 4: ${carouselData.slide4.title}. Slide 5: ${carouselData.slide5.title}. Slide 6: ${carouselData.slide6.title}. Handcrafted floral arrangements and order guide.`;
                  navigator.clipboard.writeText(altText);
                  triggerNotification('Copied carousel Alt Text description!');
                }}
                className="text-[10px] bg-brand-cocoa text-white px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" /> Copy Alt Text
              </button>
            </div>
            <p className="text-[11px] text-gray-500">
              Boost your Instagram & Pinterest SEO ranking by pasting this screen reader description into your post's Advanced Settings.
            </p>
          </div>

          <div className="p-3 bg-gray-50 rounded-xl border text-[11px] space-y-2 text-gray-700">
            <span className="font-bold text-brand-cocoa block uppercase tracking-wider">Generated Alt-Text Summary:</span>
            <p className="italic bg-white p-2.5 rounded-lg border font-serif leading-relaxed">
              "GV Floral Atelier Carousel - Slide 1: {carouselData.slide1.headline} ({carouselData.slide1.subheading}). Slide 2: {carouselData.slide2.title}. Slide 3: {carouselData.slide3.title}. Slide 4: {carouselData.slide4.title}. Slide 5: {carouselData.slide5.title}. Slide 6: {carouselData.slide6.title}. Handcrafted floral arrangements and order guide."
            </p>
          </div>
        </div>
      )}

      {/* 9. SUB-TAB 8: PRE-LAUNCH CHECKLIST & PLANNER */}
      {companionTab === 'planner' && (
        <div className="flex flex-col gap-4">
          <div className="bg-gray-50 p-3.5 rounded-xl border flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-brand-rose" /> Carousel Release Checklist
              </span>
              <span className="text-[10px] font-bold text-brand-cocoa bg-brand-cream px-2 py-0.5 rounded border border-brand-blush">
                {checklistPercent}% Ready
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-cocoa h-full rounded-full transition-all duration-300" style={{ width: `${checklistPercent}%` }} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { id: 'aspect', label: 'Export in 4:5 Portrait format for 20% more screen real estate' },
              { id: 'alttext', label: 'Copy Alt-Text description for SEO indexing' },
              { id: 'hashtags', label: 'Select 30 curated hashtags from Hashtag Bank' },
              { id: 'audio', label: 'Attach trending acoustic or lo-fi audio track' },
              { id: 'cta', label: 'Include discount promo code in caption' },
              { id: 'location', label: 'Add city or atelier store location tag' },
              { id: 'review', label: 'Preview final slides in Live Phone Device Mockup' },
            ].map((item) => (
              <label
                key={item.id}
                className="p-2.5 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-2.5 cursor-pointer text-[11px] text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={!!checklist[item.id]}
                  onChange={(e) => setChecklist({ ...checklist, [item.id]: e.target.checked })}
                  className="accent-brand-cocoa rounded"
                />
                <span className={checklist[item.id] ? 'line-through text-gray-400' : 'font-medium'}>
                  {item.label}
                </span>
              </label>
            ))}
          </div>

          {/* Master Package Export Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={handleExportFullCampaignBundle}
              className="w-full bg-brand-cocoa text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-brand-softblack transition-all cursor-pointer shadow-md"
            >
              <Copy className="w-4 h-4" /> Copy Full Campaign Package
            </button>
            <button
              onClick={handleDownloadCampaignTxt}
              className="w-full bg-gray-100 text-brand-cocoa border border-gray-300 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-brand-rose" /> Download Campaign Specs (.txt)
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
