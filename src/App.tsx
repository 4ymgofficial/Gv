import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Download,
  Layers,
  Settings,
  Palette,
  Type,
  FileText,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Check,
  Instagram,
  Grid,
  Compass,
  Info,
  Layout,
  Wand2,
  Crown,
  BookOpen,
  Copy,
  Hash,
  Clock,
  Video,
  Share2,
  MessageSquare,
  Search,
  Heart,
  Award,
  CheckCircle2,
  Zap,
  Shuffle,
  CheckSquare,
} from 'lucide-react';
import { SlideRenderer } from './components/SlideRenderer';
import { SocialMediaCompanionSuite } from './components/SocialMediaCompanionSuite';
import { CarouselData, StylePreferences, BrandColors, ScriptFontType, SerifFontType, SansFontType, TemplateTheme, TypographyPreset, CampaignPreset, FlowerDesignType } from './types';
import {
  DEFAULT_BRAND_COLORS,
  DEFAULT_STYLE_PREFERENCES,
  DEFAULT_CAROUSEL_DATA,
  TEMPLATE_THEMES,
  TYPOGRAPHY_PRESETS,
  CAMPAIGN_PRESETS,
} from './constants';
import { toJpeg, toSvg } from 'html-to-image';

// Top-notch marketing captions & social media strategy suite
const MARKETING_CAPTIONS = [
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
    id: 'reviews-2',
    category: 'reviews',
    categoryLabel: 'Client Love & Proof',
    title: '💌 Why 1,000+ Clients Trust GV Floral Studio',
    tone: 'Warm & Professional',
    hook: 'From anniversary surprises to dream weddings — hear why our clients come back season after season. 💐',
    body: `We hand-select every individual bloom each morning and treat every bouquet as a work of fine art. Thank you for letting us be a part of your life’s sweetest moments!`,
    cta: 'Tag us in your bouquet unboxing photos to be featured on our main feed!',
    hashtags: '#gvfloral #floristproof #5starflorist #happycustomers #boutiqueflorist',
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
    id: 'quotes-1',
    category: 'quotes',
    categoryLabel: 'Aesthetic Quotes',
    title: '🌸 Poetic Botanical Moodboard & Quote',
    tone: 'Poetic & Atmospheric',
    hook: '"To plant a garden is to believe in tomorrow." — Audrey Hepburn 🌸✨',
    body: `A gentle reminder to pause, breathe in the fragrance of fresh petals, and admire the quiet beauty of nature. Swipe through our editorial moodboard carousel for today’s floral inspiration.

Crafted with love in our botanical studio.`,
    cta: 'Share this post with someone who needs a touch of beauty today. 🤍',
    hashtags: '#botanicalquote #flowerpoetry #aestheticfeed #editorialflorist #floralmoodboard #naturebeauty',
    bestSlide: 'Pair with Slide 1',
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
    desc: 'Target gift shoppers, romantic gestures, and anniversary orders',
    tags: '#luxurygifting #romanticgift #flowersurprise #anniversarygift #giftideasforher #custombouquets #waxsealdetails #floristlove #sentimentalgift #celebrateinstyle #handcraftedgift',
  },
];

const REELS_VOICEOVER_SCRIPT = [
  { slide: 1, text: '🎙️ "Stop scrolling! Here is our brand new limited-edition botanical collection menu..."' },
  { slide: 2, text: '🎙️ "Here is how seamless ordering works in 5 simple steps..."' },
  { slide: 3, text: '🎙️ "Check out our two signature arrangement tiers, from classic stem counts to luxury garden roses..."' },
  { slide: 4, text: '🎙️ "Don\'t forget our artisan add-ons like wax seals, calligraphed ribbons, and gold crown pins..."' },
  { slide: 5, text: '🎙️ "Plus, here are our 6 golden rules to make your flowers last up to 2 full weeks at home..."' },
  { slide: 6, text: '🎙️ "Tap the link in our bio right now to claim your delivery slot before this batch sells out!"' },
];

const ALL_FLOWER_DESIGNS: FlowerDesignType[] = [
  'luxury_bouquet',
  'rose_peony_duo',
  'wildflower_meadow',
  'golden_anemone',
  'vintage_ranunculus',
  'minimal_eucalyptus',
  'royal_dahlia_cascade',
  'cherry_blossom_branch',
  'french_lavender_field',
  'tropical_orchid_paradise',
  'boho_pampas_sunflower',
  'tuscan_olive_citrus',
  'hydrangea_cloud_cluster',
  'gothic_crimson_rose',
  'magnolia_grace_bloom',
  'lotus_zen_sanctuary',
  'poppy_scarlet_joy',
  'peony_blush_ribbon',
  'autumn_marigold_wreath',
  'blue_delphinium_spire',
  'wisteria_waterfall',
  'sweet_pea_pastel',
  'protea_king_exotic',
  'camellia_blossom_crown',
  'tulip_dutch_garden',
  'carnation_lace_vintage',
  'jasmine_star_garland',
  'sunflower_sunset_burst',
  'iris_royal_amethyst',
  'hibiscus_coral_flame',
  'daffodil_golden_spring',
  'azalea_pink_cluster',
  'forget_me_not_blue',
  'bird_of_paradise_sun',
  'violet_velvet_wreath',
  'eucalyptus_cotton_pod',
  'gardenia_ivory_silk',
  'dahlia_peach_sorbet',
  'aster_purple_meadow',
  'anemone_blush_ribbon',
  'alstroemeria_honey_spray',
  'freesia_yellow_breeze',
  'buttercup_golden_glow',
  'cornflower_sapphire_crown',
  'hellebore_winter_rose',
  'blossom_gold_filigree',
];

const getRandomFlowerDesign = (): FlowerDesignType => {
  const randomIndex = Math.floor(Math.random() * ALL_FLOWER_DESIGNS.length);
  return ALL_FLOWER_DESIGNS[randomIndex];
};

export default function App() {
  // Application States
  const [carouselData, setCarouselData] = useState<CarouselData>(DEFAULT_CAROUSEL_DATA);
  const [brandColors, setBrandColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  const [preferences, setPreferences] = useState<StylePreferences>(DEFAULT_STYLE_PREFERENCES);
  const [activeSlide, setActiveSlide] = useState<number>(1);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:5'>('1:1');
  const [activeTab, setActiveTab] = useState<'templates' | 'content' | 'typography' | 'palette' | 'textures'>('templates');
  const [viewMode, setViewMode] = useState<'editor' | 'instagram' | 'grid'>('editor');
  
  // Campaign Studio Search & Filter states
  const [presetSearch, setPresetSearch] = useState<string>('');
  const [presetFilter, setPresetFilter] = useState<string>('all');
  const [themePackFilter, setThemePackFilter] = useState<string>('all');

  // Export engine states
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSlideId, setExportSlideId] = useState<number>(1);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Feedback notifications
  const [notification, setNotification] = useState<string | null>(null);

  // Social Media Companion Suite States
  const [companionTab, setCompanionTab] = useState<'captions' | 'hashtags' | 'reels' | 'timing' | 'alttext' | 'planner'>('captions');
  const [selectedCaptionCategory, setSelectedCaptionCategory] = useState<string>('all');
  const [captionSearchQuery, setCaptionSearchQuery] = useState<string>('');
  const [customDiscountCode, setCustomDiscountCode] = useState<string>('ATELIER15');

  // Pro Companion States
  const [selectedPlatform, setSelectedPlatform] = useState<'instagram' | 'linkedin' | 'pinterest' | 'tiktok' | 'threads' | 'twitter'>('instagram');
  const [selectedTone, setSelectedTone] = useState<'editorial' | 'aspirational' | 'educational' | 'casual' | 'sales'>('editorial');
  const [selectedCtaPreset, setSelectedCtaPreset] = useState<string>('📲 Click the link in our bio to claim your delivery slot!');
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    aspect: true,
    alttext: false,
    hashtags: false,
    audio: false,
    cta: false,
    location: false,
  });

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Helper to randomize flower centerpiece
  const handleRandomizeFlowerDesign = () => {
    const randomFlower = getRandomFlowerDesign();
    setPreferences((prev) => ({ ...prev, flowerDesign: randomFlower }));
    triggerNotification(`Randomized Flower Centerpiece!`);
  };

  // Helper to apply Campaign Presets with automatic random flower selection
  const applyCampaignPreset = (preset: CampaignPreset) => {
    setCarouselData(preset.data);
    const randomFlower = getRandomFlowerDesign();
    setPreferences((prev) => ({
      ...prev,
      flowerDesign: randomFlower,
    }));
    if (preset.themeId) {
      const theme = TEMPLATE_THEMES.find((t) => t.id === preset.themeId);
      if (theme) applyTemplateTheme(theme, randomFlower);
    }
    if (preset.typographyPresetId) {
      const topo = TYPOGRAPHY_PRESETS.find((t) => t.id === preset.typographyPresetId);
      if (topo) applyTypographyPreset(topo);
    }
    triggerNotification(`Loaded "${preset.name}" Campaign with fresh random flower!`);
  };

  // Helper to apply Template Themes with automatic random flower selection
  const applyTemplateTheme = (theme: TemplateTheme, flowerOverride?: FlowerDesignType) => {
    setBrandColors(theme.colors);
    const randomFlower = flowerOverride || getRandomFlowerDesign();
    setPreferences((prev) => ({
      ...prev,
      themeId: theme.id,
      flowerDesign: randomFlower,
      paperOpacity: theme.preferences?.paperOpacity ?? prev.paperOpacity,
      watercolorOpacity: theme.preferences?.watercolorOpacity ?? prev.watercolorOpacity,
      goldFlecksDensity: theme.preferences?.goldFlecksDensity ?? prev.goldFlecksDensity,
      shadowOpacity: theme.preferences?.shadowOpacity ?? prev.shadowOpacity,
      borderWidth: theme.preferences?.borderWidth ?? prev.borderWidth,
      showDeckledEdge: theme.preferences?.showDeckledEdge ?? prev.showDeckledEdge,
    }));
    triggerNotification(`Applied "${theme.name}" Theme + Random Flower Centerpiece!`);
  };

  // Helper to apply Typography Presets
  const applyTypographyPreset = (preset: TypographyPreset) => {
    setPreferences((prev) => ({
      ...prev,
      typographyPresetId: preset.id,
      scriptFont: preset.scriptFont,
      serifFont: preset.serifFont,
      sansFont: preset.sansFont,
    }));
    triggerNotification(`Applied "${preset.name}" Typography`);
  };

  // Reset function to return to brand default guidelines
  const handleResetToGuidelines = () => {
    setCarouselData(DEFAULT_CAROUSEL_DATA);
    setBrandColors(DEFAULT_BRAND_COLORS);
    setPreferences(DEFAULT_STYLE_PREFERENCES);
    triggerNotification("Reset to default atelier guidelines");
  };

  // Advanced High Resolution Exporter using html-to-image (JPEG focus)
  const executeHighResDownload = async (slideId: number, format: 'jpeg' | 'svg' = 'jpeg') => {
    setExportSlideId(slideId);
    setIsExporting(true);
    setExportProgress('Preparing high-res vector canvas...');
    
    // Give state a tick to mount and render the hidden high-res node
    setTimeout(async () => {
      try {
        const targetNode = document.getElementById('high-res-capture-node');
        if (!targetNode) {
          throw new Error('High-resolution rendering target not found');
        }

        setExportProgress('Rendering 3000x3000px pixel-crisp JPEG...');
        
        // Wait for web fonts and assets to render cleanly
        await new Promise((resolve) => setTimeout(resolve, 600));

        // Setup capture dimensions (Strictly 3000x3000px for 1:1, or proportional 2400x3000px for 4:5 portrait)
        const targetWidth = aspectRatio === '1:1' ? 3000 : 2400;
        const targetHeight = 3000;

        const options = {
          width: targetWidth,
          height: targetHeight,
          style: {
            transform: 'scale(1)',
            transformOrigin: 'top left',
            width: `${targetWidth}px`,
            height: `${targetHeight}px`,
            borderRadius: '0px',
            boxShadow: 'none',
          },
          quality: 0.98,
          pixelRatio: 1,
        };

        let dataUrl = '';
        if (format === 'jpeg') {
          dataUrl = await toJpeg(targetNode, options);
        } else {
          dataUrl = await toSvg(targetNode, options);
        }

        const link = document.createElement('a');
        const fileExt = format === 'jpeg' ? 'jpg' : format;
        link.download = `gv_floral_carousel_slide_${slideId}_${aspectRatio.replace(':', '_')}.${fileExt}`;
        link.href = dataUrl;
        link.click();

        triggerNotification(`Slide ${slideId} exported as JPEG (${targetWidth}x3000px)!`);
      } catch (err: any) {
        console.error('High-res export failed', err);
        triggerNotification(`Export error: ${err?.message || 'Unknown failure'}`);
      } finally {
        setIsExporting(false);
        setExportProgress('');
      }
    }, 400);
  };

  const handleExportAllSlides = async () => {
    setShowExportModal(true);
    try {
      for (let i = 1; i <= 6; i++) {
        setExportProgress(`Exporting slide ${i} of 6 as high-res JPEG...`);
        setExportSlideId(i);
        setIsExporting(true);
        await new Promise((r) => setTimeout(r, 800)); // wait for redraw
        
        const targetNode = document.getElementById('high-res-capture-node');
        if (targetNode) {
          const targetWidth = aspectRatio === '1:1' ? 3000 : 2400;
          const targetHeight = 3000;
          const options = {
            width: targetWidth,
            height: targetHeight,
            style: {
              width: `${targetWidth}px`,
              height: `${targetHeight}px`,
              borderRadius: '0px',
              boxShadow: 'none',
            },
            quality: 0.98,
            pixelRatio: 1,
          };
          const dataUrl = await toJpeg(targetNode, options);
          const link = document.createElement('a');
          link.download = `gv_floral_carousel_slide_${i}_${aspectRatio.replace(':', '_')}.jpg`;
          link.href = dataUrl;
          link.click();
        }
      }
      triggerNotification("All 6 slides exported as high-resolution JPEGs!");
    } catch (err) {
      console.error(err);
      triggerNotification("Error batch exporting slides");
    } finally {
      setIsExporting(false);
      setExportProgress('');
      setShowExportModal(false);
    }
  };

  // Font display names helper
  const fontNames: Record<string, string> = {
    greatvibes: 'Great Vibes',
    allura: 'Allura Script',
    pinyon: 'Pinyon Script',
    alex: 'Alex Brush',
    tangerine: 'Tangerine',
    parisienne: 'Parisienne',
    italianno: 'Italianno',
    sacramento: 'Sacramento',
    whisper: 'Whisper',
    playfair: 'Playfair Display',
    cormorant: 'Cormorant Garamond',
    cinzel: 'Cinzel Decorative',
    prata: 'Prata',
    bodoni: 'Bodoni Moda',
    marcellus: 'Marcellus',
    lora: 'Lora Serif',
    dmsans: 'DM Sans',
    poppins: 'Poppins',
    montserrat: 'Montserrat',
    tenor: 'Tenor Sans',
    jakarta: 'Plus Jakarta Sans',
  };

  return (
    <div className="min-h-screen bg-[#F3ECE0] text-brand-softblack font-sans flex flex-col antialiased selection:bg-brand-rose selection:text-white" id="main-studio-root">
      
      {/* 1. Global Exquisite Header Banner */}
      <header className="border-b bg-white/90 backdrop-blur-md px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-4 z-40 sticky top-0" id="header-bar">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-full bg-[#8B5E57] text-[#FFFDF8] flex items-center justify-center shadow-md">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif italic font-medium tracking-wide text-brand-cocoa text-xl">GV Floral</span>
              <span className="text-xs py-0.5 px-2 rounded-full font-semibold uppercase tracking-widest bg-brand-blush/30 text-brand-cocoa flex items-center gap-1">
                <Crown className="w-3 h-3 text-amber-600" /> Full Content Studio
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium">6-Slide Carousel Studio • 20 Typography Presets • 5 Style Recipes • 46 Flower Centerpieces • 175 Campaign Presets</p>
          </div>
        </div>

        {/* Studio Presets / Meta Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Reset Button */}
          <button
            onClick={handleResetToGuidelines}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-blush text-brand-cocoa font-medium text-xs hover:bg-brand-cream transition-all duration-200"
            title="Reset text & colors back to default guidelines"
            id="btn-reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>

          {/* Aspect Ratio Selector */}
          <div className="flex items-center bg-gray-100 rounded-lg p-0.5 border" id="aspect-ratio-toggle">
            <button
              onClick={() => { setAspectRatio('1:1'); triggerNotification("Switched to Square (3000x3000px)") }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                aspectRatio === '1:1' ? 'bg-white shadow-xs text-brand-cocoa' : 'text-gray-500'
              }`}
            >
              Square 1:1
            </button>
            <button
              onClick={() => { setAspectRatio('4:5'); triggerNotification("Switched to Portrait (2400x3000px)") }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                aspectRatio === '4:5' ? 'bg-white shadow-xs text-brand-cocoa' : 'text-gray-500'
              }`}
            >
              Portrait 4:5
            </button>
          </div>

          {/* View Modes */}
          <div className="flex items-center bg-gray-100 rounded-lg p-0.5 border" id="view-mode-toggle">
            <button
              onClick={() => setViewMode('editor')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'editor' ? 'bg-white shadow-xs text-brand-cocoa' : 'text-gray-500'
              }`}
              title="Studio Workspace Canvas"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('instagram')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'instagram' ? 'bg-white shadow-xs text-brand-cocoa' : 'text-gray-500'
              }`}
              title="Instagram Live Feed Preview"
            >
              <Instagram className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'grid' ? 'bg-white shadow-xs text-brand-cocoa' : 'text-gray-500'
              }`}
              title="All 6 Slides Grid Overview"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>

          {/* High-Resolution Exporter Trigger (JPEG) */}
          <button
            onClick={handleExportAllSlides}
            className="flex items-center gap-2 bg-gradient-to-r from-brand-cocoa to-brand-terracotta text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md hover:opacity-90 transition-all cursor-pointer"
            id="btn-export-all"
          >
            <Download className="w-4 h-4" />
            Export Carousel (JPEG 3000px)
          </button>
        </div>
      </header>

      {/* Main Studio Body Container */}
      <div className="flex-grow flex flex-col lg:flex-row relative" id="studio-body">

        {/* A. Left Sidebar: Studio Creative Control Panel */}
        <aside className="w-full lg:w-[440px] bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto max-h-[calc(100vh-70px)]" id="left-sidebar">
          {/* Tab Selection Navigation */}
          <div className="flex border-b text-xs font-medium sticky top-0 bg-white z-20 shadow-xs">
            <button
              onClick={() => setActiveTab('templates')}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === 'templates' ? 'border-brand-cocoa text-brand-cocoa font-bold bg-brand-cream/20' : 'border-transparent text-gray-500 hover:text-brand-cocoa'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Wand2 className="w-4 h-4" />
                <span>Templates</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === 'content' ? 'border-brand-cocoa text-brand-cocoa font-bold bg-brand-cream/20' : 'border-transparent text-gray-500 hover:text-brand-cocoa'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>Content</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('typography')}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === 'typography' ? 'border-brand-cocoa text-brand-cocoa font-bold bg-brand-cream/20' : 'border-transparent text-gray-500 hover:text-brand-cocoa'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Type className="w-4 h-4" />
                <span>Typography</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('palette')}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === 'palette' ? 'border-brand-cocoa text-brand-cocoa font-bold bg-brand-cream/20' : 'border-transparent text-gray-500 hover:text-brand-cocoa'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Palette className="w-4 h-4" />
                <span>Palette</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('textures')}
              className={`flex-1 py-3 text-center border-b-2 transition-all ${
                activeTab === 'textures' ? 'border-brand-cocoa text-brand-cocoa font-bold bg-brand-cream/20' : 'border-transparent text-gray-500 hover:text-brand-cocoa'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <Settings className="w-4 h-4" />
                <span>Atelier</span>
              </div>
            </button>
          </div>

          {/* Tab Content Container */}
          <div className="p-6 flex-grow flex flex-col gap-6" id="sidebar-controls">

            {/* TAB 1: CAMPAIGN PRESETS & 10 TEMPLATE THEMES */}
            {activeTab === 'templates' && (
              <div className="flex flex-col gap-6">
                
                {/* 1. Campaign Presets Studio */}
                <div className="flex flex-col gap-3">
                  <div className="border-b pb-2 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif italic font-medium text-brand-cocoa text-lg">Campaign Preset Studio</span>
                        <span className="text-[10px] bg-brand-terracotta text-white px-2.5 py-0.5 rounded-full font-bold">{CAMPAIGN_PRESETS.length} Campaigns</span>
                      </div>
                      <p className="text-xs text-gray-500">Dedicated 35-campaign content packs for each of the 5 visual template themes</p>
                    </div>
                    <BookOpen className="w-4 h-4 text-brand-cocoa opacity-60" />
                  </div>

                  {/* Template Theme Content Pack Filter Bar */}
                  <div className="flex flex-col gap-1.5 bg-brand-cream/30 p-2.5 rounded-xl border border-brand-blush/40">
                    <span className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider flex items-center justify-between">
                      <span>📦 Filter Content Pack by Template Theme:</span>
                      <span className="text-brand-terracotta font-mono font-bold">35 Per Pack</span>
                    </span>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      {[
                        { id: 'all', label: `✨ All Packs (${CAMPAIGN_PRESETS.length})` },
                        { id: 'pressed_rose', label: `🌸 Pressed Rose (35)` },
                        { id: 'sage_minimalist', label: `🌿 Sage Leaf (35)` },
                        { id: 'terracotta_leaf', label: `🍁 Terracotta (35)` },
                        { id: 'charcoal_ink', label: `🖤 Charcoal Ink (35)` },
                        { id: 'velvet_berry', label: `👑 Velvet Berry (35)` },
                      ].map((tp) => (
                        <button
                          key={tp.id}
                          onClick={() => setThemePackFilter(tp.id)}
                          className={`py-1 px-1.5 rounded-lg font-medium transition-all text-center cursor-pointer ${
                            themePackFilter === tp.id
                              ? 'bg-brand-cocoa text-white font-bold shadow-xs'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {tp.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder={`Search ${CAMPAIGN_PRESETS.length} campaign presets across all templates...`}
                      className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-brand-cocoa focus:border-brand-cocoa bg-gray-50"
                      value={presetSearch}
                      onChange={(e) => setPresetSearch(e.target.value)}
                    />
                  </div>

                  {/* Category Filter Badges with Exact Live Counts */}
                  <div className="flex flex-wrap gap-1 text-[11px]">
                    {[
                      { id: 'all', label: `All Topics (${CAMPAIGN_PRESETS.filter(p => themePackFilter === 'all' || p.themeId === themePackFilter).length})` },
                      { id: 'Birthday Special', label: `Birthday 🎉 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Birthday Special').length})` },
                      { id: 'Romantic Date', label: `Romantic 💕 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Romantic Date').length})` },
                      { id: 'Wedding & Atelier', label: `Wedding 💍 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Wedding & Atelier').length})` },
                      { id: 'Weekly Quote', label: `Quotes ✨ (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Weekly Quote').length})` },
                      { id: 'Holiday Special', label: `Holidays 🎁 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Holiday Special').length})` },
                      { id: 'New Drop', label: `Drops 🌿 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'New Drop').length})` },
                      { id: 'Floriography', label: `Floriography 📖 (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Floriography').length})` },
                      { id: 'Flora Care', label: `Care ✂️ (${CAMPAIGN_PRESETS.filter(p => (themePackFilter === 'all' || p.themeId === themePackFilter) && p.badge === 'Flora Care').length})` },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setPresetFilter(cat.id)}
                        className={`px-2 py-0.5 rounded-md font-medium text-[10px] transition-all ${
                          presetFilter === cat.id
                            ? 'bg-brand-cocoa text-white font-bold shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* 175 Presets Scrollable Grid */}
                  <div className="grid grid-cols-1 gap-2 max-h-[420px] overflow-y-auto pr-1">
                    {CAMPAIGN_PRESETS.filter((p) => {
                      const matchesSearch =
                        p.name.toLowerCase().includes(presetSearch.toLowerCase()) ||
                        p.badge.toLowerCase().includes(presetSearch.toLowerCase()) ||
                        p.description.toLowerCase().includes(presetSearch.toLowerCase()) ||
                        p.title.toLowerCase().includes(presetSearch.toLowerCase());
                      const matchesCategory = presetFilter === 'all' || p.badge.toLowerCase().includes(presetFilter.toLowerCase());
                      const matchesThemePack = themePackFilter === 'all' || p.themeId === themePackFilter;
                      return matchesSearch && matchesCategory && matchesThemePack;
                    }).map((preset, idx) => (
                      <button
                        key={preset.id}
                        onClick={() => applyCampaignPreset(preset)}
                        className="p-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:border-brand-rose hover:shadow-md transition-all text-left flex flex-col gap-1 group"
                      >
                        <div className="flex justify-between items-center gap-2">
                          <span className="font-bold text-xs text-brand-cocoa group-hover:text-brand-terracotta line-clamp-1">
                            {idx + 1}. {preset.name}
                          </span>
                          <span className="text-[9px] bg-brand-cream/80 text-brand-cocoa px-2 py-0.5 rounded-full font-medium shrink-0">
                            {preset.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-tight line-clamp-2">{preset.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. 5 Creative Visual Template Themes / Style Recipes */}
                <div className="flex flex-col gap-3">
                  <div className="border-b pb-2 flex justify-between items-center">
                    <div>
                      <span className="font-serif italic font-medium text-brand-cocoa text-lg">5 Template Themes</span>
                      <p className="text-xs text-gray-500">Pick a visual aesthetic & filter its 35-campaign pack</p>
                    </div>
                    <Layout className="w-4 h-4 text-brand-cocoa opacity-60" />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {TEMPLATE_THEMES.map((theme) => {
                      const isSelected = preferences.themeId === theme.id;
                      return (
                        <div
                          key={theme.id}
                          className={`p-3 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                            isSelected
                              ? 'border-brand-cocoa bg-brand-cream/30 ring-2 ring-brand-cocoa/20 shadow-sm'
                              : 'border-gray-200 bg-white hover:border-brand-blush hover:shadow-xs'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-800 truncate">{theme.name}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-brand-cocoa shrink-0" />}
                          </div>
                          {/* Color Palette Preview Swatches */}
                          <div className="flex items-center gap-1">
                            <div className="w-4 h-4 rounded-full border border-gray-200 shadow-xs" style={{ backgroundColor: theme.colors.bgOverride || theme.colors.offwhite || '#FFFDF8' }} />
                            <div className="w-4 h-4 rounded-full border border-gray-200 shadow-xs" style={{ backgroundColor: theme.colors.cocoa }} />
                            <div className="w-4 h-4 rounded-full border border-gray-200 shadow-xs" style={{ backgroundColor: theme.colors.rose }} />
                            <div className="w-4 h-4 rounded-full border border-gray-200 shadow-xs" style={{ backgroundColor: theme.colors.sage }} />
                          </div>
                          
                          {/* Actions: Apply Theme & Load 35-Campaign Pack */}
                          <div className="flex items-center gap-1 pt-1 border-t border-gray-100">
                            <button
                              onClick={() => applyTemplateTheme(theme)}
                              className="flex-1 text-[10px] bg-brand-cocoa text-white py-1 rounded font-medium hover:bg-brand-softblack transition-colors"
                            >
                              Apply Theme
                            </button>
                            <button
                              onClick={() => {
                                applyTemplateTheme(theme);
                                setThemePackFilter(theme.id);
                                triggerNotification(`Loaded 35 ${theme.name} Campaign Presets!`);
                              }}
                              className="text-[10px] bg-brand-cream text-brand-cocoa border border-brand-blush px-1.5 py-1 rounded font-bold hover:bg-brand-rose hover:text-white transition-colors"
                              title="Browse 35 campaigns crafted for this template"
                            >
                              📦 Pack (35)
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: TEXT CONTENT EDITOR */}
            {activeTab === 'content' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="font-serif italic font-medium text-brand-cocoa text-lg">Slide Content Editor</span>
                  <span className="text-[10px] text-gray-400">6 Slides Studio</span>
                </div>

                {/* SLIDE 1 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 1: Hero Cover</span>
                    <button onClick={() => setActiveSlide(1)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>

                  {/* Flower Centerpiece Design Selector */}
                  <div className="bg-white p-2.5 rounded-lg border border-brand-blush/60 flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-wider flex items-center gap-1">
                        🌸 Slide 1 Flower Design
                      </label>
                      <button
                        onClick={handleRandomizeFlowerDesign}
                        className="text-[10px] bg-brand-cream text-brand-cocoa font-bold px-2 py-0.5 rounded border border-brand-blush hover:bg-brand-blush/40 transition-all flex items-center gap-1 cursor-pointer"
                        title="Randomly Pick From 46 Flowers"
                      >
                        <Shuffle className="w-3 h-3 text-brand-rose" />
                        🎲 Shuffle (46)
                      </button>
                    </div>
                    <select
                      className="w-full text-xs p-2 rounded-md border border-gray-200 bg-gray-50 font-medium text-gray-800 focus:outline-brand-rose"
                      value={preferences.flowerDesign || 'luxury_bouquet'}
                      onChange={(e) => {
                        setPreferences({ ...preferences, flowerDesign: e.target.value as any });
                        triggerNotification("Updated Slide 1 Flower Design!");
                      }}
                    >
                      <optgroup label="Signature Atelier Classics">
                        <option value="luxury_bouquet">💐 Grand Atelier Bouquet (Roses, Peonies, Anemone & Ranunculus)</option>
                        <option value="rose_peony_duo">🌹 Romantic Rose & Peony Garland (Classic Pink & Cream Petals)</option>
                        <option value="wildflower_meadow">🌼 Wildflower Meadow & Chamomile (Butter Daisies & Lavender)</option>
                        <option value="golden_anemone">🌸 Modern Anemone & Gold Ginkgo (Dark Center & Gold Fan)</option>
                        <option value="vintage_ranunculus">🌺 Vintage Ranunculus Crown (Concentric Spirals & Peony)</option>
                        <option value="minimal_eucalyptus">🌿 Minimalist Eucalyptus & White Rose (Clean Spray)</option>
                      </optgroup>
                      <optgroup label="Royal & Luxury Floral Collections">
                        <option value="royal_dahlia_cascade">👑 Royal Velvet Dahlia & Cascading Ferns</option>
                        <option value="gothic_crimson_rose">🍷 Gothic Crimson Rose & Velvet Berry Sprigs</option>
                        <option value="camellia_blossom_crown">👑 Royal Pink Camellia Crown & Gold Filigree</option>
                        <option value="peony_blush_ribbon">🎀 Triple Coral Peony & Flowing Silk Ribbon</option>
                        <option value="carnation_lace_vintage">🧵 Heritage Ruffled Carnation & Fine Lace</option>
                        <option value="violet_velvet_wreath">💜 Velvet Violet Wreath & Antique Filigree</option>
                        <option value="gardenia_ivory_silk">🤍 Gardenia Ivory Silk & Velvet Leaves</option>
                        <option value="cornflower_sapphire_crown">👑 Sapphire Cornflower & Pearl Crown</option>
                        <option value="blossom_gold_filigree">✨ Golden Blossom & Fine Arch Filigree</option>
                      </optgroup>
                      <optgroup label="Botanical Meadow & Country Gardens">
                        <option value="french_lavender_field">🌾 Provencal Lavender Field & White Daisies</option>
                        <option value="boho_pampas_sunflower">🌻 Boho Pampas Grass & Golden Sunflower</option>
                        <option value="poppy_scarlet_joy">🌺 Wild Scarlet Poppy & Wheat Stalks</option>
                        <option value="autumn_marigold_wreath">🍁 Harvest Golden Marigold & Dried Botanicals</option>
                        <option value="blue_delphinium_spire">🪻 Sky Blue Delphinium Spire & White Cosmos</option>
                        <option value="tulip_dutch_garden">🌷 Spring Dutch Tulip Garden & Fresh Stem Spray</option>
                        <option value="sweet_pea_pastel">🌸 Pastel Sweet Pea Tendrils & Baby Petals</option>
                        <option value="jasmine_star_garland">⭐️ Jasmine Star Garland & Sweet Buds</option>
                        <option value="forget_me_not_blue">💙 Sky Blue Forget-Me-Not & Soft Ferns</option>
                        <option value="aster_purple_meadow">🪻 Purple Meadow Aster & Wild Thistle</option>
                        <option value="buttercup_golden_glow">🌼 Buttercup Golden Glow & Wild Moss</option>
                        <option value="alstroemeria_honey_spray">🍯 Golden Honey Alstroemeria Spray</option>
                        <option value="freesia_yellow_breeze">💛 Yellow Freesia & Spring Breeze</option>
                        <option value="daffodil_golden_spring">🌼 Golden Spring Daffodil & Morning Dew</option>
                      </optgroup>
                      <optgroup label="Exotic & Tropical Botanicals">
                        <option value="tropical_orchid_paradise">🌴 Phalaenopsis Orchid Paradise & Palm Leaf</option>
                        <option value="magnolia_grace_bloom">🤍 Southern White Magnolia & Golden Stamen</option>
                        <option value="lotus_zen_sanctuary">🪷 Sacred Lotus Sanctuary & Water Lily Pad</option>
                        <option value="protea_king_exotic">🪸 Blush King Protea & Silver Dollar Leaves</option>
                        <option value="wisteria_waterfall">🍇 Hanging Violet Wisteria Waterfall & Vines</option>
                        <option value="tuscan_olive_citrus">🍋 Tuscan Olive Branch & Sweet Lemon Blossom</option>
                        <option value="hibiscus_coral_flame">🌺 Coral Flame Hibiscus & Island Breeze</option>
                        <option value="bird_of_paradise_sun">🦜 Bird of Paradise & Exotic Sun Fan</option>
                      </optgroup>
                      <optgroup label="Soft Pastel & Seasonal Blooms">
                        <option value="cherry_blossom_branch">🌸 Spring Cherry Blossom & Sakura Petals</option>
                        <option value="hydrangea_cloud_cluster">🫐 Blue Hydrangea Cloud & Fluffy Cluster</option>
                        <option value="sunflower_sunset_burst">🌻 Golden Sunflower & Sunset Rays</option>
                        <option value="iris_royal_amethyst">🪻 Royal Iris & Velvet Amethyst</option>
                        <option value="azalea_pink_cluster">🌸 Pink Azalea Cluster & Soft Petal Cloud</option>
                        <option value="eucalyptus_cotton_pod">🌿 Silver Eucalyptus & Fluffy Cotton Pod</option>
                        <option value="dahlia_peach_sorbet">🍑 Peach Sorbet Dahlia & Golden Berries</option>
                        <option value="anemone_blush_ribbon">🎀 Blush Anemone & Flowing Chiffon Ribbon</option>
                        <option value="hellebore_winter_rose">❄️ Winter Hellebore Rose & Frost Leaves</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline (Script)</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm focus:outline-brand-rose focus:border-brand-rose"
                      value={carouselData.slide1.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide1: { ...carouselData.slide1, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Subheading (Serif)</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm focus:outline-brand-rose focus:border-brand-rose"
                      value={carouselData.slide1.subheading}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide1: { ...carouselData.slide1, subheading: e.target.value }
                      })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Date / Start</label>
                      <input
                        type="text"
                        className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                        value={carouselData.slide1.preOrderStart}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide1: { ...carouselData.slide1, preOrderStart: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Date / End</label>
                      <input
                        type="text"
                        className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                        value={carouselData.slide1.preOrderEnd}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide1: { ...carouselData.slide1, preOrderEnd: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                </div>

                {/* SLIDE 2 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 2: Ordering / Steps</span>
                    <button onClick={() => setActiveSlide(2)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                      value={carouselData.slide2.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide2: { ...carouselData.slide2, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block">Steps List</label>
                    {carouselData.slide2.steps.map((step, idx) => (
                      <div key={step.id} className="flex gap-2 items-center">
                        <select
                          className="px-1 py-1.5 bg-white border rounded text-xs shrink-0"
                          value={step.icon}
                          onChange={(e) => {
                            const newSteps = [...carouselData.slide2.steps];
                            newSteps[idx].icon = e.target.value as any;
                            setCarouselData({
                              ...carouselData,
                              slide2: { ...carouselData.slide2, steps: newSteps }
                            });
                          }}
                        >
                          <option value="document">📄 Doc</option>
                          <option value="clock">🕐 Clock</option>
                          <option value="percentage">% Pct</option>
                          <option value="credit">💳 Card</option>
                          <option value="heart">❤️ Heart</option>
                        </select>
                        <input
                          type="text"
                          className="flex-grow px-2 py-1 bg-white border rounded text-xs"
                          value={step.text}
                          onChange={(e) => {
                            const newSteps = [...carouselData.slide2.steps];
                            newSteps[idx].text = e.target.value;
                            setCarouselData({
                              ...carouselData,
                              slide2: { ...carouselData.slide2, steps: newSteps }
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* SLIDE 3 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 3: Bouquet Menu</span>
                    <button onClick={() => setActiveSlide(3)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                      value={carouselData.slide3.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide3: { ...carouselData.slide3, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-gray-400 block mb-1">Left Card Title</label>
                      <input
                        type="text"
                        className="w-full px-2 py-1 bg-white border rounded text-xs"
                        value={carouselData.slide3.leftTitle}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide3: { ...carouselData.slide3, leftTitle: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-gray-400 block mb-1">Right Card Title</label>
                      <input
                        type="text"
                        className="w-full px-2 py-1 bg-white border rounded text-xs"
                        value={carouselData.slide3.rightTitle}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide3: { ...carouselData.slide3, rightTitle: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 block mb-1">Left Card Items (Comma separated)</label>
                    <textarea
                      className="w-full p-2 bg-white border rounded text-xs h-16"
                      value={carouselData.slide3.leftItems.join(', ')}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide3: { ...carouselData.slide3, leftItems: e.target.value.split(',').map(s => s.trim()) }
                      })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 block mb-1">Right Card Items (Comma separated)</label>
                    <textarea
                      className="w-full p-2 bg-white border rounded text-xs h-16"
                      value={carouselData.slide3.rightItems.join(', ')}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide3: { ...carouselData.slide3, rightItems: e.target.value.split(',').map(s => s.trim()) }
                      })}
                    />
                  </div>
                </div>

                {/* SLIDE 4 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 4: Add-Ons Grid</span>
                    <button onClick={() => setActiveSlide(4)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                      value={carouselData.slide4.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide4: { ...carouselData.slide4, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Add-Ons Pills</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {carouselData.slide4.items.map((item, idx) => (
                        <input
                          key={idx}
                          type="text"
                          className="px-2 py-1 bg-white border rounded text-xs"
                          value={item}
                          onChange={(e) => {
                            const newItems = [...carouselData.slide4.items];
                            newItems[idx] = e.target.value;
                            setCarouselData({
                              ...carouselData,
                              slide4: { ...carouselData.slide4, items: newItems }
                            });
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* SLIDE 5 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 5: Flower Care Tips</span>
                    <button onClick={() => setActiveSlide(5)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                      value={carouselData.slide5.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide5: { ...carouselData.slide5, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Care Tips List</label>
                    <div className="flex flex-col gap-1.5">
                      {carouselData.slide5.items.map((item, idx) => (
                        <input
                          key={idx}
                          type="text"
                          className="px-2 py-1 bg-white border rounded text-xs w-full"
                          value={item}
                          onChange={(e) => {
                            const newItems = [...carouselData.slide5.items];
                            newItems[idx] = e.target.value;
                            setCarouselData({
                              ...carouselData,
                              slide5: { ...carouselData.slide5, items: newItems }
                            });
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* SLIDE 6 FORM */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-brand-cocoa uppercase tracking-wider">Slide 6: Booking CTA</span>
                    <button onClick={() => setActiveSlide(6)} className="text-[10px] text-brand-terracotta hover:underline font-bold">Focus Stage</button>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Headline</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                      value={carouselData.slide6.headline}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide6: { ...carouselData.slide6, headline: e.target.value }
                      })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-gray-400 block mb-1">Left Card Title</label>
                      <input
                        type="text"
                        className="w-full px-2 py-1 bg-white border rounded text-xs"
                        value={carouselData.slide6.leftTitle}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide6: { ...carouselData.slide6, leftTitle: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-gray-400 block mb-1">Right Card Title</label>
                      <input
                        type="text"
                        className="w-full px-2 py-1 bg-white border rounded text-xs"
                        value={carouselData.slide6.rightTitle}
                        onChange={(e) => setCarouselData({
                          ...carouselData,
                          slide6: { ...carouselData.slide6, rightTitle: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 block mb-1">Left Card Items</label>
                    <textarea
                      className="w-full p-2 bg-white border rounded text-xs h-16"
                      value={carouselData.slide6.leftItems.join(', ')}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide6: { ...carouselData.slide6, leftItems: e.target.value.split(',').map(s => s.trim()) }
                      })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold text-gray-400 block mb-1">Right Card Items</label>
                    <textarea
                      className="w-full p-2 bg-white border rounded text-xs h-16"
                      value={carouselData.slide6.rightItems.join(', ')}
                      onChange={(e) => setCarouselData({
                        ...carouselData,
                        slide6: { ...carouselData.slide6, rightItems: e.target.value.split(',').map(s => s.trim()) }
                      })}
                    />
                  </div>
                </div>

                {/* UNIFORM FOOTER */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-widest block">Uniform Brand Handle (@)</label>
                  <input
                    type="text"
                    className="w-full px-3 py-1.5 bg-white border rounded-lg text-sm"
                    value={carouselData.slide1.footer}
                    onChange={(e) => setCarouselData({
                      ...carouselData,
                      slide1: { ...carouselData.slide1, footer: e.target.value },
                      slide2: { ...carouselData.slide2, footer: e.target.value },
                      slide3: { ...carouselData.slide3, footer: e.target.value },
                      slide4: { ...carouselData.slide4, footer: e.target.value },
                      slide5: { ...carouselData.slide5, footer: e.target.value },
                      slide6: { ...carouselData.slide6, footer: e.target.value },
                    })}
                  />
                </div>

              </div>
            )}

            {/* TAB 3: 20 TYPOGRAPHY STYLES */}
            {activeTab === 'typography' && (
              <div className="flex flex-col gap-5">
                <div className="border-b pb-2">
                  <span className="font-serif italic font-medium text-brand-cocoa text-lg">20 Typography Presets</span>
                  <p className="text-xs text-gray-500 mt-1">Select from 20 magazine-grade font combinations or customize individually.</p>
                </div>

                {/* Grid of 20 Typography Presets */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-widest block">Curated Font Pairings (20 Options)</label>
                  <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
                    {TYPOGRAPHY_PRESETS.map((topo) => {
                      const isSelected = preferences.typographyPresetId === topo.id;
                      return (
                        <button
                          key={topo.id}
                          onClick={() => applyTypographyPreset(topo)}
                          className={`p-2.5 rounded-xl border text-left flex justify-between items-center transition-all ${
                            isSelected
                              ? 'border-brand-cocoa bg-brand-cream/40 ring-1 ring-brand-cocoa shadow-xs font-semibold'
                              : 'border-gray-200 bg-white hover:border-brand-blush'
                          }`}
                        >
                          <div>
                            <span className="text-xs font-bold text-brand-cocoa block">{topo.name}</span>
                            <span className="text-[10px] text-gray-500 block">
                              {fontNames[topo.scriptFont]} + {fontNames[topo.serifFont]}
                            </span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-brand-cocoa shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Individual Script Font Selector */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-widest block">Script Headline Font</label>
                  <select
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    value={preferences.scriptFont}
                    onChange={(e) => setPreferences({ ...preferences, scriptFont: e.target.value as ScriptFontType })}
                  >
                    <option value="greatvibes">Great Vibes (Classic Luxury)</option>
                    <option value="allura">Allura (Flowing Editorial)</option>
                    <option value="pinyon">Pinyon Script (Royal High-End)</option>
                    <option value="alex">Alex Brush (Calligraphic)</option>
                    <option value="tangerine">Tangerine (Graceful Slanted)</option>
                    <option value="parisienne">Parisienne (Parisian Chic)</option>
                    <option value="italianno">Italianno (Fine Penmanship)</option>
                    <option value="sacramento">Sacramento (Modern Monoline)</option>
                    <option value="whisper">Whisper (Airy Delicacy)</option>
                  </select>
                </div>

                {/* Individual Serif Font Selector */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-widest block">Serif Sub-header & Body Font</label>
                  <select
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    value={preferences.serifFont}
                    onChange={(e) => setPreferences({ ...preferences, serifFont: e.target.value as SerifFontType })}
                  >
                    <option value="playfair">Playfair Display (Vogue Editorial)</option>
                    <option value="cormorant">Cormorant Garamond (Fine Botanical)</option>
                    <option value="cinzel">Cinzel (Sculpted Classical)</option>
                    <option value="prata">Prata (High-Contrast Chic)</option>
                    <option value="bodoni">Bodoni Moda (Haute Couture)</option>
                    <option value="marcellus">Marcellus (Architectural Serif)</option>
                    <option value="lora">Lora (Contemporary Literary)</option>
                  </select>
                </div>

                {/* Individual Sans Font Selector */}
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-brand-cocoa uppercase tracking-widest block">Sans-Serif Secondary Font</label>
                  <select
                    className="w-full p-2 bg-white border rounded-lg text-xs"
                    value={preferences.sansFont}
                    onChange={(e) => setPreferences({ ...preferences, sansFont: e.target.value as SansFontType })}
                  >
                    <option value="dmsans">DM Sans (Clean Geometric)</option>
                    <option value="poppins">Poppins (Modern Friendly)</option>
                    <option value="montserrat">Montserrat (Editorial Caps)</option>
                    <option value="tenor">Tenor Sans (Refined Fashion)</option>
                    <option value="jakarta">Plus Jakarta Sans (Crisp Clean)</option>
                  </select>
                </div>

              </div>
            )}

            {/* TAB 4: BRAND COLOR PALETTE */}
            {activeTab === 'palette' && (
              <div className="flex flex-col gap-5">
                <div className="border-b pb-2">
                  <span className="font-serif italic font-medium text-brand-cocoa text-lg">Palette Fine-Tuning</span>
                  <p className="text-xs text-gray-500 mt-1">Adjust individual color tokens across the carousel.</p>
                </div>

                <div className="grid grid-cols-2 gap-3" id="swatches-grid">
                  {Object.entries(brandColors).map(([name, hex]) => (
                    <div key={name} className="p-2 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3">
                      <div className="relative">
                        <input
                          type="color"
                          id={`color-${name}`}
                          className="w-9 h-9 rounded-full border border-gray-300 cursor-pointer overflow-hidden opacity-0 absolute inset-0 z-10"
                          value={hex}
                          onChange={(e) => setBrandColors({
                            ...brandColors,
                            [name]: e.target.value
                          })}
                        />
                        <div
                          className="w-9 h-9 rounded-full border border-gray-200 shadow-inner flex items-center justify-center text-xs text-white"
                          style={{ backgroundColor: hex }}
                        />
                      </div>
                      <div className="min-w-0">
                        <label htmlFor={`color-${name}`} className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block truncate">{name}</label>
                        <span className="text-[11px] font-mono font-medium block text-brand-cocoa uppercase">{hex}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-brand-cream/30 border border-brand-blush/40 flex flex-col gap-2">
                  <span className="text-xs font-semibold text-brand-cocoa flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" /> Color Usage Rules
                  </span>
                  <p className="text-[11px] text-gray-600 leading-normal">
                    You can switch themes in the <strong>Templates</strong> tab, or tweak individual swatches here to match your custom bouquet collections.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 5: ATELIER TEXTURES & GRAPHICS */}
            {activeTab === 'textures' && (
              <div className="flex flex-col gap-6">
                <div className="border-b pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-brand-rose" />
                    <span className="font-serif italic font-medium text-brand-cocoa text-xl">GV Atelier Craft Studio</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Fine art artisan controls for cotton paper texture, watercolor washes, gold foil, wax seals, and botanical accents.
                  </p>
                </div>

                {/* 1-Click Luxury Atelier Recipes (20 Crazy Designs) */}
                <div className="bg-brand-cream/30 p-3.5 rounded-xl border border-brand-blush/40 flex flex-col gap-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-cocoa tracking-wider uppercase flex items-center gap-1.5">
                      ✨ 20 Luxury Atelier Aesthetic Recipes
                    </span>
                    <span className="text-[10px] bg-brand-terracotta text-white px-2 py-0.5 rounded-full font-bold">20 Recipes</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 max-h-[280px] overflow-y-auto pr-1">
                    {[
                      {
                        name: '👑 Royal Ecuadorian Gold',
                        desc: 'Crown seal, satin bow, gold filigree & double foil',
                        prefs: { goldFlecksDensity: 18, waxSeal: 'gold_crown', ribbonTie: 'double_satin_bow', cornerMotif: 'gold_filigree', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 3, showDeckledEdge: true }
                      },
                      {
                        name: '🕊️ Parisian Wedding Parlor',
                        desc: 'Monogram seal, chiffon ribbon & rose peony vignette',
                        prefs: { goldFlecksDensity: 12, waxSeal: 'atelier_monogram', ribbonTie: 'raw_edge_chiffon', cornerMotif: 'rose_peony', frameStyle: 'standard', paperOpacity: 15, borderWidth: 3, showDeckledEdge: true }
                      },
                      {
                        name: '🌿 Botanical Herbarium Press',
                        desc: 'Sage leaf seal, eucalyptus sprigs & organic wash',
                        prefs: { goldFlecksDensity: 6, waxSeal: 'sage_leaf', ribbonTie: 'none', cornerMotif: 'eucalyptus_wild', frameStyle: 'standard', paperOpacity: 8, watercolorOpacity: 45, borderWidth: 2 }
                      },
                      {
                        name: '🍷 Tuscan Sunset Romance',
                        desc: 'Vintage Fleur seal, gold thread lace & Tuscan arch',
                        prefs: { goldFlecksDensity: 8, waxSeal: 'vintage_fleur', ribbonTie: 'gold_thread_lace', cornerMotif: 'tuscan_arch', frameStyle: 'standard', paperOpacity: 10, borderWidth: 4 }
                      },
                      {
                        name: '💎 Velvet Renaissance',
                        desc: 'Rose seal, double satin bow & deep card shadows',
                        prefs: { goldFlecksDensity: 15, waxSeal: 'botanical_rose', ribbonTie: 'double_satin_bow', cornerMotif: 'rose_peony', frameStyle: 'standard', paperOpacity: 14, shadowOpacity: 30, borderWidth: 3 }
                      },
                      {
                        name: '🌅 Golden Hour Goddess',
                        desc: 'Crown seal, metallic lace & gold filigree corners',
                        prefs: { goldFlecksDensity: 20, waxSeal: 'gold_crown', ribbonTie: 'gold_thread_lace', cornerMotif: 'gold_filigree', frameStyle: 'double_gold_inset', paperOpacity: 10, borderWidth: 3 }
                      },
                      {
                        name: '🌌 Midnight Orchid Gala',
                        desc: 'Monogram seal, chiffon ribbon & Tuscan arch header',
                        prefs: { goldFlecksDensity: 14, waxSeal: 'atelier_monogram', ribbonTie: 'raw_edge_chiffon', cornerMotif: 'tuscan_arch', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 3 }
                      },
                      {
                        name: '🌸 Cherry Blossom Atelier',
                        desc: 'Rose seal, satin bow & soft blush watercolor wash',
                        prefs: { goldFlecksDensity: 10, waxSeal: 'botanical_rose', ribbonTie: 'double_satin_bow', cornerMotif: 'rose_peony', frameStyle: 'standard', watercolorOpacity: 55, borderWidth: 2 }
                      },
                      {
                        name: '📜 Deckled Antique Parchment',
                        desc: 'Vintage Fleur seal, gold lace & hand-cut deckled edge',
                        prefs: { goldFlecksDensity: 7, waxSeal: 'vintage_fleur', ribbonTie: 'gold_thread_lace', cornerMotif: 'eucalyptus_wild', frameStyle: 'standard', showDeckledEdge: true, paperOpacity: 18, borderWidth: 3 }
                      },
                      {
                        name: '👑 Duchess of Cambridge',
                        desc: 'Crown seal, satin bow, gold filigree & double foil line',
                        prefs: { goldFlecksDensity: 16, waxSeal: 'gold_crown', ribbonTie: 'double_satin_bow', cornerMotif: 'gold_filigree', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 4 }
                      },
                      {
                        name: '🌾 Boho Meadow Sprig',
                        desc: 'Sage leaf seal, wild eucalyptus sprigs & subtle grain',
                        prefs: { goldFlecksDensity: 5, waxSeal: 'sage_leaf', ribbonTie: 'none', cornerMotif: 'eucalyptus_wild', frameStyle: 'standard', paperOpacity: 12, watercolorOpacity: 30, borderWidth: 2 }
                      },
                      {
                        name: '🥂 Champagne & Peonies',
                        desc: 'Monogram seal, chiffon ribbon & rose peony vignette',
                        prefs: { goldFlecksDensity: 12, waxSeal: 'atelier_monogram', ribbonTie: 'raw_edge_chiffon', cornerMotif: 'rose_peony', frameStyle: 'standard', paperOpacity: 10, watercolorOpacity: 40, borderWidth: 3 }
                      },
                      {
                        name: '⚜️ Versailles Imperial Gold',
                        desc: 'Fleur seal, double satin bow & 20 gold foil flecks',
                        prefs: { goldFlecksDensity: 20, waxSeal: 'vintage_fleur', ribbonTie: 'double_satin_bow', cornerMotif: 'gold_filigree', frameStyle: 'double_gold_inset', paperOpacity: 14, borderWidth: 4 }
                      },
                      {
                        name: '🖤 Charcoal Ink Minimalist',
                        desc: 'Monogram seal, no ribbon & high cotton paper grain',
                        prefs: { goldFlecksDensity: 4, waxSeal: 'atelier_monogram', ribbonTie: 'none', cornerMotif: 'none', frameStyle: 'standard', paperOpacity: 25, shadowOpacity: 20, borderWidth: 2 }
                      },
                      {
                        name: '🌿 Ecuadorian Rain Forest',
                        desc: 'Sage leaf seal, chiffon ribbon & eucalyptus corners',
                        prefs: { goldFlecksDensity: 8, waxSeal: 'sage_leaf', ribbonTie: 'raw_edge_chiffon', cornerMotif: 'eucalyptus_wild', frameStyle: 'standard', paperOpacity: 10, watercolorOpacity: 50, borderWidth: 3 }
                      },
                      {
                        name: '💍 Bridal Atelier Couture',
                        desc: 'Rose seal, satin bow, rose peony & double gold inset',
                        prefs: { goldFlecksDensity: 15, waxSeal: 'botanical_rose', ribbonTie: 'double_satin_bow', cornerMotif: 'rose_peony', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 3 }
                      },
                      {
                        name: '✨ Golden Filigree Baroque',
                        desc: 'Crown seal, metallic gold lace & filigree corners',
                        prefs: { goldFlecksDensity: 18, waxSeal: 'gold_crown', ribbonTie: 'gold_thread_lace', cornerMotif: 'gold_filigree', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 4 }
                      },
                      {
                        name: '🎀 Coquette Rosebud',
                        desc: 'Rose seal, double satin bow & rose peony vignette',
                        prefs: { goldFlecksDensity: 10, waxSeal: 'botanical_rose', ribbonTie: 'double_satin_bow', cornerMotif: 'rose_peony', frameStyle: 'standard', paperOpacity: 10, watercolorOpacity: 45, borderWidth: 2 }
                      },
                      {
                        name: '🏛️ Venetian Palace Arch',
                        desc: 'Vintage Fleur seal, gold lace & Tuscan arch header',
                        prefs: { goldFlecksDensity: 14, waxSeal: 'vintage_fleur', ribbonTie: 'gold_thread_lace', cornerMotif: 'tuscan_arch', frameStyle: 'double_gold_inset', paperOpacity: 12, borderWidth: 3 }
                      },
                      {
                        name: '🎨 Masterpiece Painterly Wash',
                        desc: 'Monogram seal, chiffon ribbon & 70% watercolor wash',
                        prefs: { goldFlecksDensity: 12, waxSeal: 'atelier_monogram', ribbonTie: 'raw_edge_chiffon', cornerMotif: 'rose_peony', frameStyle: 'standard', watercolorOpacity: 70, paperOpacity: 15, borderWidth: 3 }
                      },
                    ].map((recipe, rIdx) => (
                      <button
                        key={rIdx}
                        onClick={() => {
                          setPreferences({
                            ...preferences,
                            ...recipe.prefs,
                          });
                          triggerNotification(`Applied '${recipe.name}' Recipe!`);
                        }}
                        className="p-2 text-left bg-white rounded-lg border hover:border-brand-rose transition-all text-xs flex flex-col gap-0.5 group shadow-2xs hover:shadow-xs"
                      >
                        <span className="font-bold text-brand-cocoa group-hover:text-brand-terracotta transition-colors">{recipe.name}</span>
                        <span className="text-[10px] text-gray-500 line-clamp-1">{recipe.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Artisan Wax Seals & Ribbon Section */}
                <div className="p-4 bg-gray-50 rounded-xl border flex flex-col gap-4">
                  <span className="text-xs font-bold text-brand-cocoa tracking-wider uppercase">
                    👑 Artisan Wax Seals & Ribbon Accents
                  </span>

                  {/* Wax Seal Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600">Wax Seal Stamp Motif</label>
                    <select
                      className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium text-gray-800"
                      value={preferences.waxSeal || 'botanical_rose'}
                      onChange={(e) => setPreferences({ ...preferences, waxSeal: e.target.value as any })}
                    >
                      <option value="botanical_rose">🌹 Signature Botanical Rose Seal</option>
                      <option value="atelier_monogram">✍️ Monogram Atelier Stamp</option>
                      <option value="gold_crown">👑 Royal Crown Stamp</option>
                      <option value="vintage_fleur">⚜️ Vintage Fleur-de-Lis Seal</option>
                      <option value="sage_leaf">🌿 Sage Eucalyptus Leaf Seal</option>
                      <option value="none">🚫 No Wax Seal</option>
                    </select>
                  </div>

                  {/* Custom Monogram Text Input if monogram selected */}
                  {(preferences.waxSeal === 'atelier_monogram' || !preferences.waxSeal) && (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-600">Seal Monogram / Watermark Text</label>
                      <input
                        type="text"
                        className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium"
                        value={preferences.atelierMonogram || 'GV ATELIER'}
                        onChange={(e) => setPreferences({ ...preferences, atelierMonogram: e.target.value })}
                        placeholder="e.g. GV ATELIER, EST. 2024"
                      />
                    </div>
                  )}

                  {/* Ribbon Tie Accent */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600">Silk Ribbon & Lace Tie Accent</label>
                    <select
                      className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium text-gray-800"
                      value={preferences.ribbonTie || 'none'}
                      onChange={(e) => setPreferences({ ...preferences, ribbonTie: e.target.value as any })}
                    >
                      <option value="none">🚫 No Ribbon Tie</option>
                      <option value="double_satin_bow">🎀 Flowing Double Satin Bow</option>
                      <option value="raw_edge_chiffon">🌸 Hand-Dyed Chiffon Ribbon Header</option>
                      <option value="gold_thread_lace">✨ Metallic Gold Thread Lace</option>
                    </select>
                  </div>
                </div>

                {/* Botanical Corner Vector Motifs & Inset Framing */}
                <div className="p-4 bg-gray-50 rounded-xl border flex flex-col gap-4">
                  <span className="text-xs font-bold text-brand-cocoa tracking-wider uppercase">
                    🌿 Botanical Artwork & Flower Centerpieces
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-gray-600">Slide 1 Flower Centerpiece Design (46 Options)</label>
                      <button
                        onClick={handleRandomizeFlowerDesign}
                        className="text-[10px] bg-brand-cream text-brand-cocoa font-bold px-2 py-0.5 rounded border border-brand-blush hover:bg-brand-blush/40 transition-all flex items-center gap-1 cursor-pointer"
                        title="Randomly Pick From 46 Flowers"
                      >
                        <Shuffle className="w-3 h-3 text-brand-rose" />
                        🎲 Shuffle (46)
                      </button>
                    </div>
                    <select
                      className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium text-gray-800"
                      value={preferences.flowerDesign || 'luxury_bouquet'}
                      onChange={(e) => setPreferences({ ...preferences, flowerDesign: e.target.value as any })}
                    >
                      <optgroup label="Signature Atelier Classics">
                        <option value="luxury_bouquet">💐 Grand Atelier Bouquet (Roses, Peonies, Anemone & Ranunculus)</option>
                        <option value="rose_peony_duo">🌹 Romantic Rose & Peony Garland (Classic Pink & Cream Petals)</option>
                        <option value="wildflower_meadow">🌼 Wildflower Meadow & Chamomile (Butter Daisies & Lavender)</option>
                        <option value="golden_anemone">🌸 Modern Anemone & Gold Ginkgo (Dark Center & Gold Fan)</option>
                        <option value="vintage_ranunculus">🌺 Vintage Ranunculus Crown (Concentric Spirals & Peony)</option>
                        <option value="minimal_eucalyptus">🌿 Minimalist Eucalyptus & White Rose (Clean Spray)</option>
                      </optgroup>
                      <optgroup label="Royal & Luxury Floral Collections">
                        <option value="royal_dahlia_cascade">👑 Royal Velvet Dahlia & Cascading Ferns</option>
                        <option value="gothic_crimson_rose">🍷 Gothic Crimson Rose & Velvet Berry Sprigs</option>
                        <option value="camellia_blossom_crown">👑 Royal Pink Camellia Crown & Gold Filigree</option>
                        <option value="peony_blush_ribbon">🎀 Triple Coral Peony & Flowing Silk Ribbon</option>
                        <option value="carnation_lace_vintage">🧵 Heritage Ruffled Carnation & Fine Lace</option>
                        <option value="violet_velvet_wreath">💜 Velvet Violet Wreath & Antique Filigree</option>
                        <option value="gardenia_ivory_silk">🤍 Gardenia Ivory Silk & Velvet Leaves</option>
                        <option value="cornflower_sapphire_crown">👑 Sapphire Cornflower & Pearl Crown</option>
                        <option value="blossom_gold_filigree">✨ Golden Blossom & Fine Arch Filigree</option>
                      </optgroup>
                      <optgroup label="Botanical Meadow & Country Gardens">
                        <option value="french_lavender_field">🌾 Provencal Lavender Field & White Daisies</option>
                        <option value="boho_pampas_sunflower">🌻 Boho Pampas Grass & Golden Sunflower</option>
                        <option value="poppy_scarlet_joy">🌺 Wild Scarlet Poppy & Wheat Stalks</option>
                        <option value="autumn_marigold_wreath">🍁 Harvest Golden Marigold & Dried Botanicals</option>
                        <option value="blue_delphinium_spire">🪻 Sky Blue Delphinium Spire & White Cosmos</option>
                        <option value="tulip_dutch_garden">🌷 Spring Dutch Tulip Garden & Fresh Stem Spray</option>
                        <option value="sweet_pea_pastel">🌸 Pastel Sweet Pea Tendrils & Baby Petals</option>
                        <option value="jasmine_star_garland">⭐️ Jasmine Star Garland & Sweet Buds</option>
                        <option value="forget_me_not_blue">💙 Sky Blue Forget-Me-Not & Soft Ferns</option>
                        <option value="aster_purple_meadow">🪻 Purple Meadow Aster & Wild Thistle</option>
                        <option value="buttercup_golden_glow">🌼 Buttercup Golden Glow & Wild Moss</option>
                        <option value="alstroemeria_honey_spray">🍯 Golden Honey Alstroemeria Spray</option>
                        <option value="freesia_yellow_breeze">💛 Yellow Freesia & Spring Breeze</option>
                        <option value="daffodil_golden_spring">🌼 Golden Spring Daffodil & Morning Dew</option>
                      </optgroup>
                      <optgroup label="Exotic & Tropical Botanicals">
                        <option value="tropical_orchid_paradise">🌴 Phalaenopsis Orchid Paradise & Palm Leaf</option>
                        <option value="magnolia_grace_bloom">🤍 Southern White Magnolia & Golden Stamen</option>
                        <option value="lotus_zen_sanctuary">🪷 Sacred Lotus Sanctuary & Water Lily Pad</option>
                        <option value="protea_king_exotic">🪸 Blush King Protea & Silver Dollar Leaves</option>
                        <option value="wisteria_waterfall">🍇 Hanging Violet Wisteria Waterfall & Vines</option>
                        <option value="tuscan_olive_citrus">🍋 Tuscan Olive Branch & Sweet Lemon Blossom</option>
                        <option value="hibiscus_coral_flame">🌺 Coral Flame Hibiscus & Island Breeze</option>
                        <option value="bird_of_paradise_sun">🦜 Bird of Paradise & Exotic Sun Fan</option>
                      </optgroup>
                      <optgroup label="Soft Pastel & Seasonal Blooms">
                        <option value="cherry_blossom_branch">🌸 Spring Cherry Blossom & Sakura Petals</option>
                        <option value="hydrangea_cloud_cluster">🫐 Blue Hydrangea Cloud & Fluffy Cluster</option>
                        <option value="sunflower_sunset_burst">🌻 Golden Sunflower & Sunset Rays</option>
                        <option value="iris_royal_amethyst">🪻 Royal Iris & Velvet Amethyst</option>
                        <option value="azalea_pink_cluster">🌸 Pink Azalea Cluster & Soft Petal Cloud</option>
                        <option value="eucalyptus_cotton_pod">🌿 Silver Eucalyptus & Fluffy Cotton Pod</option>
                        <option value="dahlia_peach_sorbet">🍑 Peach Sorbet Dahlia & Golden Berries</option>
                        <option value="anemone_blush_ribbon">🎀 Blush Anemone & Flowing Chiffon Ribbon</option>
                        <option value="hellebore_winter_rose">❄️ Winter Hellebore Rose & Frost Leaves</option>
                      </optgroup>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600">Corner Vector Illustration</label>
                    <select
                      className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium text-gray-800"
                      value={preferences.cornerMotif || 'rose_peony'}
                      onChange={(e) => setPreferences({ ...preferences, cornerMotif: e.target.value as any })}
                    >
                      <option value="rose_peony">🌹 Rose & Peony Corner Vignette</option>
                      <option value="eucalyptus_wild">🌿 Wild Eucalyptus Sprigs</option>
                      <option value="gold_filigree">✨ Gold Filigree Corner Ornaments</option>
                      <option value="tuscan_arch">🏛️ Tuscan Floral Arch Header</option>
                      <option value="none">🚫 Minimalist (No Corner Motifs)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600">Frame Inset Style</label>
                    <select
                      className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white font-medium text-gray-800"
                      value={preferences.frameStyle || 'standard'}
                      onChange={(e) => setPreferences({ ...preferences, frameStyle: e.target.value as any })}
                    >
                      <option value="standard">🖼️ Signature Stationers Frame</option>
                      <option value="double_gold_inset">✨ Double Gold Foil Inset Line</option>
                    </select>
                  </div>
                </div>

                {/* Texture Sliders Stack & Fine-Tuning */}
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-brand-cocoa tracking-wider uppercase">
                      🎨 Fine Art Paper & Texture Fine-Tuning
                    </span>
                    <button
                      onClick={() => {
                        setPreferences({
                          ...preferences,
                          paperOpacity: 10,
                          watercolorOpacity: 25,
                          goldFlecksDensity: 12,
                          shadowOpacity: 15,
                          borderWidth: 3,
                          showDeckledEdge: true,
                        });
                        triggerNotification("Reset texture settings to Atelier Defaults!");
                      }}
                      className="text-[10px] text-brand-terracotta hover:underline font-bold"
                    >
                      Reset Defaults
                    </button>
                  </div>

                  {/* Deckled Edge Hand-Cut Paper Toggle */}
                  <div className="p-3 bg-gray-50 rounded-xl border flex justify-between items-center">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block">Deckled Hand-Torn Edge</label>
                      <span className="text-[10px] text-gray-400">Authentic cotton rag deckled paper border</span>
                    </div>
                    <button
                      onClick={() => setPreferences({ ...preferences, showDeckledEdge: !preferences.showDeckledEdge })}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        preferences.showDeckledEdge
                          ? 'bg-brand-cocoa text-white shadow-xs'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {preferences.showDeckledEdge ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Cotton paper grain opacity */}
                  <div className="p-3 bg-gray-50 rounded-xl border">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gray-600">Cotton Paper Fiber Grain</label>
                      <span className="text-xs font-mono font-bold text-brand-cocoa">{preferences.paperOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30"
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-cocoa"
                      value={preferences.paperOpacity}
                      onChange={(e) => setPreferences({ ...preferences, paperOpacity: Number(e.target.value) })}
                    />
                  </div>

                  {/* Watercolor wash intensity */}
                  <div className="p-3 bg-gray-50 rounded-xl border">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gray-600">Watercolor Blend Wash</label>
                      <span className="text-xs font-mono font-bold text-brand-cocoa">{preferences.watercolorOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="75"
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-cocoa"
                      value={preferences.watercolorOpacity}
                      onChange={(e) => setPreferences({ ...preferences, watercolorOpacity: Number(e.target.value) })}
                    />
                  </div>

                  {/* Gold flecks count */}
                  <div className="p-3 bg-gray-50 rounded-xl border">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gray-600">Gold Foil Flecks Density</label>
                      <span className="text-xs font-mono font-bold text-brand-cocoa">{preferences.goldFlecksDensity} flecks</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="20"
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-cocoa"
                      value={preferences.goldFlecksDensity}
                      onChange={(e) => setPreferences({ ...preferences, goldFlecksDensity: Number(e.target.value) })}
                    />
                  </div>

                  {/* Drop shadows depth */}
                  <div className="p-3 bg-gray-50 rounded-xl border">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gray-600">Card Depth Shadow Layer</label>
                      <span className="text-xs font-mono font-bold text-brand-cocoa">{Math.round(preferences.shadowOpacity / 5)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-cocoa"
                      value={preferences.shadowOpacity}
                      onChange={(e) => setPreferences({ ...preferences, shadowOpacity: Number(e.target.value) })}
                    />
                  </div>

                  {/* Border width */}
                  <div className="p-3 bg-gray-50 rounded-xl border">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-xs font-semibold text-gray-600">Border Frame Thickness</label>
                      <span className="text-xs font-mono font-bold text-brand-cocoa">{preferences.borderWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="8"
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-cocoa"
                      value={preferences.borderWidth}
                      onChange={(e) => setPreferences({ ...preferences, borderWidth: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </aside>

        {/* B. Middle Column: Dynamic Canvas Stage */}
        <main className="flex-grow flex flex-col items-center p-6 md:p-8 justify-center gap-6 relative" id="canvas-stage">
          
          {/* Zoom & Slide Navigation Bar */}
          <div className="flex items-center justify-between w-full max-w-[500px]" id="canvas-actions-bar">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Slide focus:</span>
              <div className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-lg shadow-xs border">
                {[1, 2, 3, 4, 5, 6].map((id) => (
                  <button
                    key={id}
                    onClick={() => setActiveSlide(id)}
                    className={`w-7 h-7 rounded-md font-serif font-bold text-xs transition-all ${
                      activeSlide === id
                        ? 'bg-brand-cocoa text-[#FFFDF8] scale-110 shadow-sm'
                        : 'text-gray-400 hover:text-brand-cocoa hover:bg-gray-50'
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Single-Slide High-Res Export button (JPEG) */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => executeHighResDownload(activeSlide, 'jpeg')}
                className="flex items-center gap-1.5 bg-white text-brand-cocoa hover:bg-brand-cream border border-brand-blush px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-all cursor-pointer"
                title={`Export Slide ${activeSlide} in JPEG format`}
              >
                <Download className="w-3.5 h-3.5" />
                Export Slide {activeSlide} (JPEG)
              </button>
            </div>
          </div>

          {/* Active Canvas Stage based on View Mode */}
          <div className="w-full flex-grow flex items-center justify-center min-h-[380px] py-4" id="view-mode-container">
            
            {/* VIEW MODE 1: STUDIO WORKSPACE */}
            {viewMode === 'editor' && (
              <div className="flex flex-col items-center justify-center w-full max-w-[480px]">
                <div className="relative w-full">
                  {/* Surrounding measurements */}
                  <div className="absolute -top-6 left-0 right-0 flex justify-between text-[9px] font-mono text-gray-400 border-b pb-1 select-none pointer-events-none">
                    <span>X: 0px</span>
                    <span>3000px High-Res Master</span>
                    <span>X: 3000px</span>
                  </div>
                  <div className="absolute -left-6 top-0 bottom-0 flex flex-col justify-between text-[9px] font-mono text-gray-400 border-r pr-1 select-none pointer-events-none">
                    <span>Y: 0px</span>
                    <span className="transform -rotate-90">3000px</span>
                    <span>Y: 3000px</span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeSlide}-${aspectRatio}`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                    >
                      <SlideRenderer
                        slideId={activeSlide}
                        data={carouselData}
                        preferences={preferences}
                        colors={brandColors}
                        aspectRatio={aspectRatio}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* VIEW MODE 2: INSTAGRAM FEED LIVE SIMULATOR */}
            {viewMode === 'instagram' && (
              <div className="w-full max-w-[390px] bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col select-none" id="phone-mockup">
                {/* Status Bar */}
                <div className="px-5 py-2.5 bg-gray-50 flex justify-between items-center text-xs font-semibold text-gray-500 border-b">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3.5 h-2 bg-gray-500 rounded-xs" />
                    <div className="w-2 h-2 rounded-full bg-gray-500" />
                  </div>
                </div>

                {/* Profile Header */}
                <div className="p-3 flex items-center justify-between border-b">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-rose to-brand-butter p-0.5 shadow-sm">
                      <div className="w-full h-full rounded-full bg-[#FFFDF8] border flex items-center justify-center font-serif text-[10px] font-bold text-brand-cocoa">GV</div>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-900 block leading-tight">gvfloral</span>
                      <span className="text-[9px] text-gray-400 block">Botanical Atelier</span>
                    </div>
                  </div>
                  <button className="text-gray-400 text-lg font-bold">•••</button>
                </div>

                {/* Simulated Swipe Carousel Stage */}
                <div className="relative w-full aspect-square md:aspect-[4/5] bg-gray-100 flex items-center justify-center">
                  <SlideRenderer
                    slideId={activeSlide}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    aspectRatio={aspectRatio}
                    className="rounded-none shadow-none"
                  />

                  {/* Left / Right Carousel swiper triggers */}
                  {activeSlide > 1 && (
                    <button
                      onClick={() => setActiveSlide(activeSlide - 1)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/70 backdrop-blur-md rounded-full flex items-center justify-center text-brand-cocoa shadow-md hover:bg-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}
                  {activeSlide < 6 && (
                    <button
                      onClick={() => setActiveSlide(activeSlide + 1)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/70 backdrop-blur-md rounded-full flex items-center justify-center text-brand-cocoa shadow-md hover:bg-white transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Interaction icons */}
                <div className="p-3 flex justify-between items-center text-gray-800">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 hover:text-red-500 cursor-pointer transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    <svg className="w-5 h-5 cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                    <svg className="w-5 h-5 cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  </div>
                  {/* Indicators dots */}
                  <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full border border-gray-100">
                    {[1, 2, 3, 4, 5, 6].map((id) => (
                      <div
                        key={id}
                        className={`rounded-full transition-all duration-300 ${
                          activeSlide === id ? 'w-2 h-2 bg-brand-rose' : 'w-1 h-1 bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <svg className="w-5 h-5 cursor-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                </div>

                {/* Mock description */}
                <div className="px-3 pb-4 text-xs">
                  <p className="font-bold mb-1">Liked by vogueweddings and 4,821 others</p>
                  <p className="leading-relaxed">
                    <span className="font-bold mr-2">gvfloral</span>
                    {carouselData.slide1.headline} ✨ {carouselData.slide1.subheading}... <span className="text-gray-400 cursor-pointer">more</span>
                  </p>
                </div>
              </div>
            )}

            {/* VIEW MODE 3: ALL 6 SLIDES CONTINUITY GRID */}
            {viewMode === 'grid' && (
              <div className="w-full max-w-5xl overflow-x-auto px-4 py-2 flex gap-6 snap-x snap-mandatory" id="continuity-grid">
                {[1, 2, 3, 4, 5, 6].map((id) => (
                  <div key={id} className="w-[280px] sm:w-[320px] shrink-0 snap-center flex flex-col gap-2">
                    <div className="flex justify-between items-center px-1">
                      <span className="text-xs font-serif font-semibold italic text-brand-cocoa">Slide {id}</span>
                      <button
                        onClick={() => executeHighResDownload(id, 'jpeg')}
                        className="text-[10px] text-brand-cocoa hover:underline font-bold"
                      >
                        JPEG Export
                      </button>
                    </div>
                    <SlideRenderer
                      slideId={id}
                      data={carouselData}
                      preferences={preferences}
                      colors={brandColors}
                      aspectRatio={aspectRatio}
                    />
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Info overlay notice */}
          <div className="flex gap-4 items-center bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-xl border max-w-[500px]">
            <span className="flex-shrink-0 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[11px] text-gray-500 leading-normal">
              <span className="font-semibold text-brand-cocoa uppercase tracking-wider block mb-0.5">High-Resolution Vector Renderer</span>
              All exports are formatted to exact 3000x3000px specifications as crisp JPEGs, ready for Instagram.
            </p>
          </div>
        </main>

        {/* C. Right Sidebar: Social Media Marketing Companion Pro Suite */}
        <aside className="w-full lg:w-[380px] bg-white border-l border-gray-200 p-4 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-70px)] z-10 shrink-0" id="right-sidebar">
          <SocialMediaCompanionSuite
            carouselData={carouselData}
            preferences={preferences}
            brandColors={brandColors}
            activePreset={carouselData.slide1.headline}
            currentSlideId={activeSlide}
            onSelectSlide={(slideId) => setActiveSlide(slideId)}
            triggerNotification={triggerNotification}
            aspectRatio={aspectRatio}
          />
        </aside>

      </div>

      {/* D. Floating Notifications Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-brand-softblack text-brand-offwhite px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-50 text-xs border border-white/10"
            id="toast-notification"
          >
            <div className="w-2 h-2 rounded-full bg-brand-rose animate-ping" />
            <span className="font-medium tracking-wide">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* E. HIDDEN RENDERER NODE FOR 3000x3000px PREMIUM VECTOR HIGH-RES EXPORT */}
      <div className="absolute -left-[9999px] -top-[9999px] overflow-hidden" id="high-res-capture-stage">
        {isExporting && (
          <div
            style={{
              width: aspectRatio === '1:1' ? '3000px' : '2400px',
              height: '3000px',
              position: 'relative',
            }}
            id="high-res-capture-node"
          >
            <div className="w-full h-full text-[24px]">
              <SlideRenderer
                slideId={exportSlideId}
                data={carouselData}
                preferences={preferences}
                colors={brandColors}
                aspectRatio={aspectRatio}
                className="rounded-none shadow-none"
                isHighRes={true}
              />
            </div>
          </div>
        )}
      </div>

      {/* F. Export Progress Modal Backdrop overlay */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#FFFDF8] rounded-2xl max-w-md w-full p-6 text-center shadow-2xl border border-brand-blush/40 flex flex-col items-center gap-4">
            <div className="p-3.5 rounded-full bg-brand-cream text-brand-cocoa">
              <Sparkles className="w-6 h-6 animate-spin" />
            </div>
            <div>
              <h3 className="font-serif italic text-lg font-bold text-brand-cocoa">JPEG High-Res Render Engine</h3>
              <p className="text-xs text-gray-500 mt-1">Generating 3000x3000px high-resolution JPEG carousel slides.</p>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
              <div className="bg-brand-cocoa h-full rounded-full animate-pulse" style={{ width: '100%' }} />
            </div>
            <span className="text-xs font-mono font-semibold text-brand-cocoa">{exportProgress}</span>
            <p className="text-[10px] text-gray-400">Your high-resolution JPEG downloads will complete automatically in sequence.</p>
          </div>
        </div>
      )}

    </div>
  );
}
