import React, { useEffect, useRef, useState } from 'react';
import {
  Archive,
  Award,
  Check,
  Download,
  Eye,
  FileDown,
  FileText,
  Film,
  Grid,
  Instagram,
  Layers,
  Layout,
  Palette,
  RotateCcw,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import { jsPDF } from 'jspdf';

import {
  BrandAssetsState,
  BrandColors,
  BrandLogoId,
  CampaignPreset,
  CanvasMediaLayer,
  CarouselData,
  ExportImageFormat,
  IllustrationPlacement,
  LogoPlacementScope,
  NumberingStyleId,
  PhotoPlacement,
  PricingStyleId,
  SansFontType,
  ScriptFontType,
  SerifFontType,
  SlideAspectRatio,
  StylePreferences,
  TemplateTheme,
  TemplateThemeId,
  TextureLayerConfig,
  TypographyPreset,
} from './types';
import {
  BRAND_INFO,
  BRAND_LOGO_OPTIONS,
  BRAND_THEMES,
  DEFAULT_BRAND_ASSETS,
  LOGO_GUIDELINES,
  MAIN_GRACE_BOUQUET_LOGO_PATH,
  MAIN_WREATH_LOGO_PATH,
  NUMBERING_STYLE_OPTIONS,
  PRICING_STYLE_OPTIONS,
  SECONDARY_LILY_LOGO_PATH,
  STUDIO_FONT_FAMILIES,
  loadBrandAssets,
  resolveActiveLogoId,
  resolveFontCss,
  resolveLogoOptionUrl,
  resolveSlideLogoUrl,
  resolveTypographyPreset,
  saveBrandAssets,
} from './brand/brandSystem';
import {
  BRAND_THEMES as THEMES_LIST,
  CURATED_CATEGORY_PRESETS,
  DEFAULT_BRAND_COLORS,
  DEFAULT_CAROUSEL_DATA,
  DEFAULT_STYLE_PREFERENCES,
  FLORAL_ILLUSTRATIONS,
  FLORAL_PHOTO_LIST,
  LAYOUT_ARCHETYPE_LABELS,
  TEMPLATE_CATEGORIES,
  TYPOGRAPHY_PRESETS,
  VALENTINES_PRESETS,
  getTemplatesByCategory,
} from './constants';
import { FloralIllustrationGraphic } from './data/floralIllustrations';
import {
  ARTWORK_STYLES,
  LARGE_FLORAL_ARTWORK,
  getLargeFloralArtwork,
} from './data/floralArtwork';
import { GvMonogram } from './components/BrandIdentity';
import { SlideRenderer } from './components/SlideRenderer';
import { CoverLayoutStudio } from './components/CoverLayoutStudio';
import { LargeArtworkImg } from './components/CoverCompositions';
import { SlideEditorAccordion } from './components/SlideEditorAccordion';
import { SocialMediaCompanionSuite } from './components/SocialMediaCompanionSuite';
import { MotionStudio } from './components/MotionStudio';
import { processTransparentLogo } from './utils/logoProcessor';
import {
  CapturedSlideResult,
  buildAndDownloadSlidesZip,
  captureCrispSlideDataUrl,
  downloadBlobAsFile,
} from './utils/slideExporter';
import {
  getExportVaultSnapshot,
  openExportViewer,
  subscribeExportVault,
} from './utils/exportVault';
import { ExportViewerModal } from './components/ExportViewerModal';
import { getFloralPhoto } from './data/floralPhotos';
import { SocialPlatformIcon } from './components/SocialIcons';
import { TextureStudio } from './components/TextureStudio';
import { CampaignCollectionsModal } from './components/CampaignCollectionsModal';
import { LogoMockupStudio } from './components/LogoMockupStudio';
import { LogoPaletteStudio } from './components/LogoPaletteStudio';
import { downloadLogoColorwayFile } from './utils/logoPaletteEngine';
import { MixedMediaLayerPanel, createDefaultLayer } from './components/MixedMediaLayerPanel';
import {
  ART_DIRECTION_PRESETS,
  ArtDirectionPreset,
  CAMPAIGN_COLLECTIONS,
  CampaignCollection,
} from './data/campaignCollections';

type WorkspaceMode = 'brand' | 'carousel' | 'covers' | 'assets_type' | 'motion';
type CarouselSidebarTab = 'templates' | 'content';
type StageViewMode = 'editor' | 'instagram' | 'grid';
type AssetBrowserTab = 'large_art' | 'photography' | 'layers' | 'decorative' | 'typography';
type MobilePane = 'stage' | 'controls' | 'social';

const SLIDE_TITLES: Record<number, string> = {
  1: 'Cover Announcement',
  2: 'Rose Collection Menu / Guide',
  3: 'Personalization & Add-Ons',
  4: 'Preorder Policies',
  5: 'How to Order & Payments',
  6: 'Final Call to Order',
  7: 'Important Information',
};

interface VisualSnapshot {
  brandColors: BrandColors;
  preferences: StylePreferences;
}

export default function App() {
  const [carouselData, setCarouselData] = useState<CarouselData>(DEFAULT_CAROUSEL_DATA);
  const [brandColors, setBrandColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  const [preferences, setPreferences] = useState<StylePreferences>(DEFAULT_STYLE_PREFERENCES);
  const [brandAssets, setBrandAssets] = useState<BrandAssetsState>(() => loadBrandAssets());
  const [activePreset, setActivePreset] = useState<CampaignPreset>(VALENTINES_PRESETS[0]);
  const [visualSnapshot, setVisualSnapshot] = useState<VisualSnapshot | null>(null);

  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('carousel');
  const [activeSlide, setActiveSlide] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [aspectRatio, setAspectRatio] = useState<SlideAspectRatio>('4:5');
  const [sidebarTab, setSidebarTab] = useState<CarouselSidebarTab>('templates');
  const [assetTab, setAssetTab] = useState<AssetBrowserTab>('photography');
  const [flowerApplyScope, setFlowerApplyScope] = useState<'all' | 'current'>('all');
  const [preservePreorderInfo, setPreservePreorderInfo] = useState<boolean>(true);
  const [artStyleFilter, setArtStyleFilter] = useState<string>('all');
  const [artSearch, setArtSearch] = useState<string>('');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<StageViewMode>('editor');
  const [mobileFramePreview, setMobileFramePreview] = useState<boolean>(false);
  const [showCompanionDrawer, setShowCompanionDrawer] = useState<boolean>(false);
  const [mobilePane, setMobilePane] = useState<MobilePane>('stage');
  const [trimmedLogoUrl, setTrimmedLogoUrl] = useState<string | null>(brandAssets.masterLogoUrl);
  const [processedLogos, setProcessedLogos] = useState<Record<string, string>>({});

  const [selectedCategory, setSelectedCategory] = useState<string>('valentines_preorder');
  const [keepThemeLocked, setKeepThemeLocked] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<Exclude<ExportImageFormat, 'pdf'>>('jpeg');
  const [presetSearch, setPresetSearch] = useState<string>('');

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSlideId, setExportSlideId] = useState<number>(1);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);
  const [showTextureModal, setShowTextureModal] = useState<boolean>(false);
  const [showCollectionModal, setShowCollectionModal] = useState<boolean>(false);
  const [showMockupStudio, setShowMockupStudio] = useState<boolean>(false);
  const [showLogoPaletteModal, setShowLogoPaletteModal] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const sources: Record<string, string | null | undefined> = {
      grace_bouquet: MAIN_GRACE_BOUQUET_LOGO_PATH,
      wreath_main: MAIN_WREATH_LOGO_PATH,
      lily_classic: SECONDARY_LILY_LOGO_PATH,
      custom: brandAssets.customLogoUrl,
    };
    Object.entries(sources).forEach(([id, src]) => {
      if (!src) return;
      processTransparentLogo(src).then((clean) => {
        if (active && clean) {
          setProcessedLogos((prev) => ({ ...prev, [id]: clean }));
        }
      });
    });
    return () => {
      active = false;
    };
  }, [brandAssets.customLogoUrl]);

  useEffect(() => {
    let active = true;
    const raw = brandAssets.masterLogoUrl;
    if (!raw) {
      setTrimmedLogoUrl(null);
      return;
    }
    setTrimmedLogoUrl(raw);
    processTransparentLogo(raw).then((clean) => {
      if (active && clean) setTrimmedLogoUrl(clean);
    });
    return () => {
      active = false;
    };
  }, [brandAssets.masterLogoUrl]);

  const [exportVaultCount, setExportVaultCount] = useState<number>(
    () => getExportVaultSnapshot().items.length
  );

  useEffect(() => {
    const updateCount = () => setExportVaultCount(getExportVaultSnapshot().items.length);
    updateCount();
    return subscribeExportVault(updateCount);
  }, []);

  const captureVisualSnapshot = () => {
    setVisualSnapshot({
      brandColors: { ...brandColors },
      preferences: structuredClone(preferences),
    });
  };

  const handleRevertVisualState = () => {
    if (!visualSnapshot) return;
    setBrandColors(visualSnapshot.brandColors);
    setPreferences(visualSnapshot.preferences);
    setVisualSnapshot(null);
    triggerNotification('Reverted to previous visual state');
  };

  // Texture Controls (Global All Slides OR Current Slide Only)
  const handleUpdateTexture = (config: TextureLayerConfig, scope: 'all' | 'current') => {
    setPreferences((prev) => {
      if (scope === 'current') {
        return {
          ...prev,
          slideTextures: {
            ...(prev.slideTextures || {}),
            [activeSlide]: config,
          },
        };
      }
      return {
        ...prev,
        activeTextureId: config.textureId === 'none' ? undefined : config.textureId,
        textureOpacity: config.opacity,
        textureLayer: config,
      };
    });
  };

  const handleRemoveTexture = (scope: 'all' | 'current') => {
    setPreferences((prev) => {
      if (scope === 'current') {
        const nextSlideTextures = { ...(prev.slideTextures || {}) };
        delete nextSlideTextures[activeSlide];
        return {
          ...prev,
          slideTextures: nextSlideTextures,
        };
      }
      return {
        ...prev,
        activeTextureId: undefined,
        textureOpacity: 0,
        slideTextures: undefined,
        textureLayer: {
          textureId: 'none',
          visible: false,
          opacity: 45,
          scale: 100,
          posX: 50,
          posY: 50,
          blendMode: 'multiply',
        },
      };
    });
    triggerNotification(
      scope === 'current'
        ? `Removed custom texture from Slide ${activeSlide}`
        : 'Removed campaign texture'
    );
  };

  // Mixed-Media Canvas Layer Stack Handlers
  const activeSlideLayers: CanvasMediaLayer[] = preferences.slideLayers?.[activeSlide] || [];

  const handleAddSlideLayer = (layer: CanvasMediaLayer) => {
    setPreferences((prev) => {
      const existing = prev.slideLayers?.[activeSlide] || [];
      return {
        ...prev,
        slideLayers: {
          ...(prev.slideLayers || {}),
          [activeSlide]: [...existing, layer],
        },
      };
    });
    setSelectedLayerId(layer.id);
  };

  const handleUpdateSlideLayer = (id: string, patch: Partial<CanvasMediaLayer>) => {
    setPreferences((prev) => {
      const existing = prev.slideLayers?.[activeSlide] || [];
      return {
        ...prev,
        slideLayers: {
          ...(prev.slideLayers || {}),
          [activeSlide]: existing.map((l) => (l.id === id ? { ...l, ...patch } : l)),
        },
      };
    });
  };

  const handleMoveLayerPosition = (id: string, x: number, y: number) => {
    handleUpdateSlideLayer(id, { x, y });
  };

  const handleMoveSlideLayerOrder = (id: string, direction: 'up' | 'down') => {
    setPreferences((prev) => {
      const existing = [...(prev.slideLayers?.[activeSlide] || [])];
      const idx = existing.findIndex((l) => l.id === id);
      if (idx < 0) return prev;
      const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
      if (targetIdx < 0 || targetIdx >= existing.length) return prev;
      const [item] = existing.splice(idx, 1);
      existing.splice(targetIdx, 0, item);
      return {
        ...prev,
        slideLayers: {
          ...(prev.slideLayers || {}),
          [activeSlide]: existing,
        },
      };
    });
  };

  const handleDuplicateSlideLayer = (id: string) => {
    const existing = preferences.slideLayers?.[activeSlide] || [];
    const target = existing.find((l) => l.id === id);
    if (!target) return;
    const copy: CanvasMediaLayer = {
      ...target,
      id: `layer_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      x: Math.min(92, target.x + 6),
      y: Math.min(92, target.y + 6),
      title: `${target.title} Copy`,
    };
    handleAddSlideLayer(copy);
    triggerNotification(`Duplicated layer "${target.title}"`);
  };

  const handleDeleteSlideLayer = (id: string) => {
    setPreferences((prev) => {
      const existing = prev.slideLayers?.[activeSlide] || [];
      const next = existing.filter((l) => l.id !== id);
      return {
        ...prev,
        slideLayers: {
          ...(prev.slideLayers || {}),
          [activeSlide]: next,
        },
      };
    });
    if (selectedLayerId === id) setSelectedLayerId(null);
    triggerNotification(`Removed layer from Slide ${activeSlide}`);
  };

  const handleClearSlideLayers = () => {
    setPreferences((prev) => ({
      ...prev,
      slideLayers: {
        ...(prev.slideLayers || {}),
        [activeSlide]: [],
      },
    }));
    setSelectedLayerId(null);
    triggerNotification(`Cleared mixed-media layers on Slide ${activeSlide}`);
  };

  // Collections & 5 Art Direction Presets (Zero Forced Overlays on Valentine's Slides)
  const handleApplyCampaignCollection = (col: CampaignCollection, scope: 'all' | 'current') => {
    captureVisualSnapshot();
    const theme = BRAND_THEMES.find((t) => t.id === col.themeId) || BRAND_THEMES[0];
    if (scope === 'all') {
      setBrandColors(theme.colors);
      setPreferences((prev) => {
        const updatedPhotos: Record<number, PhotoPlacement> = {};
        col.photos.forEach((photoId, idx) => {
          updatedPhotos[idx + 1] = { photoId, scale: 1, posX: 50, posY: 50 };
        });
        const cleanIlls: Record<number, IllustrationPlacement> = {};
        for (let i = 1; i <= 7; i++) {
          cleanIlls[i] = {
            ...(prev.slideIllustrations?.[i] || {
              scale: 1,
              posX: 50,
              posY: 50,
              opacity: 85,
              tone: 'crimson',
            }),
            illustrationId: 'none',
            mode: 'photo_only',
          };
        }
        return {
          ...prev,
          themeId: col.themeId,
          slidePhotos: updatedPhotos,
          slideIllustrations: cleanIlls,
        };
      });
      triggerNotification(`Applied "${col.name}" to Slides 1–7 (text & pricing preserved)`);
    } else {
      const photoId = col.photos[(activeSlide - 1) % col.photos.length];
      setPreferences((prev) => ({
        ...prev,
        slidePhotos: {
          ...prev.slidePhotos,
          [activeSlide]: { photoId, scale: 1, posX: 50, posY: 50 },
        },
      }));
      triggerNotification(`Applied "${col.name}" photograph to Slide ${activeSlide}`);
    }
  };

  const handleApplyArtDirection = (preset: ArtDirectionPreset, scope: 'all' | 'current') => {
    captureVisualSnapshot();
    const theme = BRAND_THEMES.find((t) => t.id === preset.themeId) || BRAND_THEMES[0];
    const typo = resolveTypographyPreset(preset.typographyId);
    const col =
      CAMPAIGN_COLLECTIONS.find((c) => c.id === preset.collectionId) || CAMPAIGN_COLLECTIONS[0];

    if (scope === 'current') {
      const photoId = col.photos[(activeSlide - 1) % col.photos.length];
      setPreferences((prev) => {
        const nextLayers = { ...(prev.slideLayers || {}) };
        if (preset.coverArtworkId && activeSlide === 1) {
          const art = getLargeFloralArtwork(preset.coverArtworkId);
          if (art) {
            nextLayers[1] = [
              createDefaultLayer({
                type: 'artwork',
                assetId: art.id,
                title: art.title,
                widthPct: 62,
                x: 72,
                y: 62,
                zDepth: 'above_text',
              }),
            ];
          }
        }
        return {
          ...prev,
          slidePhotos: {
            ...prev.slidePhotos,
            [activeSlide]: { photoId, scale: 1, posX: 50, posY: 50 },
          },
          slideTextures: {
            ...(prev.slideTextures || {}),
            [activeSlide]: {
              textureId: preset.textureId,
              visible: true,
              opacity: preset.textureOpacity,
              scale: 100,
              posX: 50,
              posY: 50,
              blendMode: preset.textureId.startsWith('grain_') ? 'overlay' : 'multiply',
            },
          },
          slideLayers: nextLayers,
        };
      });
      triggerNotification(`Applied "${preset.name}" mood to Slide ${activeSlide}`);
      return;
    }

    // Entire Campaign Scope — applies photography, theme, font pairing & subtle texture cleanly
    setBrandColors(theme.colors);
    setPreferences((prev) => {
      const updatedPhotos: Record<number, PhotoPlacement> = {};
      col.photos.forEach((photoId, idx) => {
        updatedPhotos[idx + 1] = { photoId, scale: 1, posX: 50, posY: 50 };
      });

      const cleanIlls: Record<number, IllustrationPlacement> = {};
      for (let i = 1; i <= 7; i++) {
        cleanIlls[i] = {
          illustrationId: 'none',
          mode: 'photo_only',
          scale: 1,
          posX: 50,
          posY: 50,
          opacity: 85,
          tone: 'crimson',
        };
      }

      const nextLayers: Record<number, CanvasMediaLayer[]> = {};
      if (preset.artworkMixMode === 'botanical_art' || preset.artworkMixMode === 'mixed_media') {
        if (preset.coverArtworkId) {
          const art = getLargeFloralArtwork(preset.coverArtworkId);
          if (art) {
            nextLayers[1] = [
              createDefaultLayer({
                type: 'artwork',
                assetId: art.id,
                title: art.title,
                widthPct: 62,
                x: 72,
                y: 62,
                zDepth: 'above_text',
              }),
            ];
          }
        }
        if (preset.finaleArtworkId) {
          const finArt = getLargeFloralArtwork(preset.finaleArtworkId);
          if (finArt) {
            nextLayers[6] = [
              createDefaultLayer({
                type: 'artwork',
                assetId: finArt.id,
                title: finArt.title,
                widthPct: 56,
                x: 76,
                y: 44,
                opacity: 90,
                zDepth: 'below_text',
              }),
            ];
          }
        }
      }

      return {
        ...prev,
        themeId: preset.themeId,
        typographyPresetId: typo.id,
        serifFont: typo.serifFont,
        sansFont: typo.sansFont,
        scriptFont: typo.scriptFont,
        headingWeight: typo.headingWeight,
        bodyWeight: typo.bodyWeight,
        headingItalic: Boolean(typo.headingItalic),
        headingUppercase: Boolean(typo.headingUppercase),
        activeTextureId: preset.textureId,
        textureOpacity: preset.textureOpacity,
        slideTextures: undefined,
        textureLayer: {
          textureId: preset.textureId,
          visible: true,
          opacity: preset.textureOpacity,
          scale: 100,
          posX: 50,
          posY: 50,
          blendMode: preset.textureId.startsWith('grain_') ? 'overlay' : 'multiply',
        },
        slidePhotos: updatedPhotos,
        slideIllustrations: cleanIlls,
        slideLayers: nextLayers,
      };
    });
    triggerNotification(`Applied "${preset.name}" Art Direction`);
  };

  const logoInputRef = useRef<HTMLInputElement>(null);
  const customPhotoInputRef = useRef<HTMLInputElement>(null);

  const slideCount = carouselData.isValentinesCampaign ? 7 : 6;
  const slideIndices = Array.from(
    { length: slideCount },
    (_, i) => (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7
  );

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3200);
  };

  const applyTemplateTheme = (theme: TemplateTheme) => {
    setBrandColors(theme.colors);
    setPreferences((prev) => ({
      ...prev,
      themeId: theme.id,
    }));
    triggerNotification(`Applied ${theme.name} theme to active library`);
  };

  const applyTypographyPreset = (preset: TypographyPreset) => {
    setPreferences((prev) => ({
      ...prev,
      typographyPresetId: preset.id,
      serifFont: preset.serifFont,
      sansFont: preset.sansFont,
      scriptFont: preset.scriptFont,
      headingWeight: preset.headingWeight,
      bodyWeight: preset.bodyWeight,
      headingItalic: Boolean(preset.headingItalic),
      headingUppercase: Boolean(preset.headingUppercase),
      letterSpacingEm: preset.letterSpacingEm ?? 0.01,
      lineHeight: preset.lineHeight ?? 1.0,
    }));
    triggerNotification(`Applied ${preset.name} typography`);
  };

  const applyCampaignPreset = (preset: CampaignPreset, forcePresetTheme = false) => {
    setActivePreset(preset);

    const hasPreorderMenu =
      Boolean(carouselData.isValentinesCampaign) ||
      Boolean(carouselData.slide2.roseTiers && carouselData.slide2.roseTiers.length > 0);

    const nextData: CarouselData =
      preservePreorderInfo && hasPreorderMenu
        ? {
            ...preset.data,
            isValentinesCampaign: true,
            orderFormUrl: carouselData.orderFormUrl || preset.data.orderFormUrl,
            slide1: {
              ...preset.data.slide1,
              preOrderStart: carouselData.slide1.preOrderStart || preset.data.slide1.preOrderStart,
              preOrderEnd: carouselData.slide1.preOrderEnd || preset.data.slide1.preOrderEnd,
              footer: carouselData.slide1.footer || preset.data.slide1.footer,
              subheading:
                preset.categoryId === 'valentines_preorder'
                  ? preset.data.slide1.subheading
                  : carouselData.slide1.subheading,
            },
            slide2: {
              ...carouselData.slide2,
              footer: carouselData.slide2.footer || preset.data.slide2.footer,
            },
            slide3: {
              ...carouselData.slide3,
              footer: carouselData.slide3.footer || preset.data.slide3.footer,
            },
            slide4: {
              ...carouselData.slide4,
              footer: carouselData.slide4.footer || preset.data.slide4.footer,
            },
            slide5: {
              ...carouselData.slide5,
              footer: carouselData.slide5.footer || preset.data.slide5.footer,
            },
            slide6: {
              ...carouselData.slide6,
              footer: carouselData.slide6.footer || preset.data.slide6.footer,
            },
            slide7: {
              ...carouselData.slide7,
              footer: carouselData.slide7.footer || preset.data.slide7.footer,
            },
          }
        : {
            ...preset.data,
            orderFormUrl: carouselData.orderFormUrl || preset.data.orderFormUrl,
          };

    setCarouselData(nextData);

    const targetThemeId =
      keepThemeLocked && !forcePresetTheme ? preferences.themeId : preset.themeId;
    const theme = BRAND_THEMES.find((t) => t.id === targetThemeId) || BRAND_THEMES[0];
    setBrandColors(theme.colors);
    const typo = resolveTypographyPreset(preset.typographyId);

    setPreferences((prev) => {
      const updatedPhotos: Record<number, PhotoPlacement> = {};
      const cleanIlls: Record<number, IllustrationPlacement> = {};
      for (let i = 1; i <= 7; i++) {
        const mappedId =
          preset.slidePhotos?.[i as 1 | 2 | 3 | 4 | 5 | 6 | 7] || preset.defaultPhotoId;
        updatedPhotos[i] = {
          photoId: mappedId,
          scale: 1,
          posX: 50,
          posY: 50,
        };
        cleanIlls[i] = {
          illustrationId: 'none',
          mode: 'photo_only',
          scale: 1,
          posX: 50,
          posY: 50,
          opacity: 85,
          tone: 'crimson',
        };
      }
      return {
        ...prev,
        themeId: targetThemeId,
        layoutArchetype: preset.layoutArchetype,
        slideLayouts: undefined,
        typographyPresetId: typo.id,
        serifFont: typo.serifFont,
        sansFont: typo.sansFont,
        scriptFont: typo.scriptFont,
        headingWeight: typo.headingWeight,
        bodyWeight: typo.bodyWeight,
        headingItalic: Boolean(typo.headingItalic),
        headingUppercase: Boolean(typo.headingUppercase),
        letterSpacingEm: typo.letterSpacingEm ?? 0.01,
        lineHeight: typo.lineHeight ?? 1.0,
        pricingStyle: preset.pricingStyle || prev.pricingStyle || 'editorial_card',
        numberingStyle: preset.numberingStyle || prev.numberingStyle || 'solid_badge',
        slidePhotos: updatedPhotos,
        slideIllustrations: cleanIlls,
        slideLayers: {},
        slideTextures: undefined,
        activeTextureId: undefined,
        textureOpacity: 0,
        textureLayer: {
          textureId: 'none',
          visible: false,
          opacity: 45,
          scale: 100,
          posX: 50,
          posY: 50,
          blendMode: 'multiply',
        },
      };
    });
    setSelectedLayerId(null);
    setActiveSlide(1);
    triggerNotification(
      preservePreorderInfo && hasPreorderMenu
        ? `Loaded "${preset.name}" design (Preorder Info kept)`
        : `Loaded "${preset.name}" (${theme.name})`
    );
  };

  const handleResetToDefaults = () => {
    setVisualSnapshot(null);
    setSelectedCategory('valentines_preorder');
    setKeepThemeLocked(false);
    setPreferences((prev) => ({ ...prev, logoPlacement: 'cover_only' }));
    applyCampaignPreset(VALENTINES_PRESETS[0], true);
    setAspectRatio('4:5');
    triggerNotification("Restored clean Valentine's Day 2027 Studio Defaults");
  };

  const handleUploadMasterLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const transparentDataUrl = await processTransparentLogo(reader.result);
        const next: BrandAssetsState = {
          masterLogoUrl: transparentDataUrl,
          logoFileName: file.name,
          isDefaultLogo: false,
          activeLogoId: 'custom',
          customLogoUrl: transparentDataUrl,
          customLogoName: file.name,
        };
        setBrandAssets(next);
        saveBrandAssets(next);
        setPreferences((prev) => ({ ...prev, slideLogos: undefined }));
        triggerNotification(`Uploaded & processed transparent logo (${file.name})`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSelectGlobalLogo = (logoId: BrandLogoId) => {
    const resolvedUrl = resolveLogoOptionUrl(logoId, brandAssets);
    if (!resolvedUrl) return;
    const option = BRAND_LOGO_OPTIONS.find((o) => o.id === logoId);
    const next: BrandAssetsState = {
      ...brandAssets,
      masterLogoUrl: resolvedUrl,
      logoFileName:
        logoId === 'custom'
          ? brandAssets.customLogoName || 'custom-logo.png'
          : logoId === 'grace_bouquet'
            ? 'grace-and-vine-official-logo.jpg'
            : logoId === 'lily_classic'
              ? 'grace-and-vine-lily-crest.png'
              : 'grace-and-vine-wreath-main.png',
      isDefaultLogo: logoId === 'grace_bouquet',
      activeLogoId: logoId,
    };
    setBrandAssets(next);
    saveBrandAssets(next);
    setPreferences((prev) => ({ ...prev, slideLogos: undefined }));
    triggerNotification(`Applied ${option?.name || 'Custom Logo'} across all slides`);
  };

  const handleSelectSlideLogo = (slideId: number, logoId: BrandLogoId) => {
    const option = BRAND_LOGO_OPTIONS.find((o) => o.id === logoId);
    setPreferences((prev) => ({
      ...prev,
      slideLogos: {
        ...(prev.slideLogos || {}),
        [slideId]: logoId,
      },
    }));
    triggerNotification(`Switched Slide ${slideId} to ${option?.name || 'Custom Logo'}`);
  };

  const handleClearSlideLogoOverrides = () => {
    setPreferences((prev) => ({ ...prev, slideLogos: undefined }));
    triggerNotification('All slides synced to Main Logo');
  };

  const handleRestoreOfficialLogo = () => {
    const next: BrandAssetsState = {
      ...DEFAULT_BRAND_ASSETS,
      customLogoUrl: brandAssets.customLogoUrl ?? null,
      customLogoName: brandAssets.customLogoName,
    };
    setBrandAssets(next);
    saveBrandAssets(next);
    setPreferences((prev) => ({ ...prev, slideLogos: undefined }));
    triggerNotification('Restored Grace & Vine Official Logo across all slides');
  };

  const handleClearLogoAsset = () => {
    const cleared: BrandAssetsState = {
      ...brandAssets,
      masterLogoUrl: null,
      logoFileName: '',
      isDefaultLogo: false,
    };
    setBrandAssets(cleared);
    saveBrandAssets(cleared);
    triggerNotification('Cleared master logo — upload prompt active on slides');
  };

  const updateCurrentSlidePhoto = (patch: Partial<PhotoPlacement>) => {
    setPreferences((prev) => {
      const existing = prev.slidePhotos[activeSlide] || {
        photoId: 'roses_crimson_velvet',
        scale: 1,
        posX: 50,
        posY: 50,
      };
      return {
        ...prev,
        slidePhotos: {
          ...prev.slidePhotos,
          [activeSlide]: { ...existing, ...patch },
        },
      };
    });
  };

  const applyPhotoToAllSlides = (patch: Partial<PhotoPlacement>, resetIll = true) => {
    setPreferences((prev) => {
      const nextPhotos: Record<number, PhotoPlacement> = { ...prev.slidePhotos };
      const nextIlls: Record<number, IllustrationPlacement> = { ...prev.slideIllustrations };
      for (let i = 1; i <= 7; i++) {
        const existing = nextPhotos[i] || {
          photoId: 'roses_crimson_velvet',
          scale: 1,
          posX: 50,
          posY: 50,
        };
        nextPhotos[i] = { ...existing, ...patch };
        if (resetIll) {
          nextIlls[i] = {
            ...(nextIlls[i] || {
              illustrationId: 'none',
              mode: 'photo_only',
              scale: 1,
              posX: 50,
              posY: 50,
              opacity: 85,
              tone: 'crimson',
            }),
            illustrationId: 'none',
            mode: 'photo_only',
          };
        }
      }
      return {
        ...prev,
        slidePhotos: nextPhotos,
        slideIllustrations: resetIll ? nextIlls : prev.slideIllustrations,
      };
    });
  };

  const updateCurrentSlideIllustration = (patch: Partial<IllustrationPlacement>) => {
    setPreferences((prev) => {
      const existing = prev.slideIllustrations?.[activeSlide] || {
        illustrationId: 'none',
        mode: 'photo_plus_illustration',
        scale: 0.9,
        posX: 84,
        posY: 78,
        opacity: 75,
        tone: 'crimson',
      };
      return {
        ...prev,
        slideIllustrations: {
          ...prev.slideIllustrations,
          [activeSlide]: { ...existing, ...patch },
        },
      };
    });
  };

  const handleUploadSlidePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const uploadedPatch: Partial<PhotoPlacement> = {
          photoId: 'custom',
          customDataUrl: reader.result,
          scale: 1,
          posX: 50,
          posY: 50,
        };
        if (flowerApplyScope === 'all') {
          applyPhotoToAllSlides(uploadedPatch, true);
          triggerNotification(`Applied custom floral photograph to all ${slideCount} slides`);
        } else {
          updateCurrentSlidePhoto(uploadedPatch);
          if (activeIllustrationPlacement.mode === 'illustration_only') {
            updateCurrentSlideIllustration({ illustrationId: 'none', mode: 'photo_only' });
          }
          triggerNotification(`Applied custom floral photograph to Slide ${activeSlide}`);
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const getExportDimensions = () => {
    if (aspectRatio === '9:16') return { width: 2160, height: 3840 };
    if (aspectRatio === '1:1') return { width: 2400, height: 2400 };
    return { width: 2160, height: 2700 };
  };

  const captureSlideImage = async (
    slideNum: number,
    format: Exclude<ExportImageFormat, 'pdf'>
  ): Promise<CapturedSlideResult> => {
    const activeLogoSrc = resolveSlideLogoUrl(slideNum, brandAssets, preferences.slideLogos);
    if (activeLogoSrc) {
      await processTransparentLogo(activeLogoSrc).catch(() => {});
    }
    setExportSlideId(slideNum);
    setIsExporting(true);
    await new Promise<void>((r) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 120)))
    );
    const targetNode = document.getElementById('high-res-capture-node');
    if (!targetNode) throw new Error('High-resolution capture canvas unavailable');

    const { width, height } = getExportDimensions();
    return captureCrispSlideDataUrl({
      node: targetNode,
      width,
      height,
      format,
      backgroundColor: brandColors.primarySurface,
      supersample: 2,
    });
  };

  const getFileExt = (fmt: Exclude<ExportImageFormat, 'pdf'>) =>
    fmt === 'jpeg' ? 'jpg' : fmt;

  const handleExportSingleImage = async (
    slideNum: number,
    fmt: Exclude<ExportImageFormat, 'pdf'> = exportFormat
  ) => {
    try {
      const label = fmt.toUpperCase();
      setExportProgress(`Rendering crisp 2× SSAA Slide ${slideNum} (${label})...`);
      const { blob, outputWidth, outputHeight } = await captureSlideImage(slideNum, fmt);
      const filename = `grace_and_vine_slide_${slideNum}_${aspectRatio.replace(':', 'x')}.${getFileExt(fmt)}`;
      await downloadBlobAsFile(blob, filename);
      triggerNotification(`Saved Slide ${slideNum} ${label} (${outputWidth}×${outputHeight}px)`);
    } catch (err: any) {
      triggerNotification(`Export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleExportAllImages = async (
    fmt: Exclude<ExportImageFormat, 'pdf'> = exportFormat
  ) => {
    try {
      const label = fmt.toUpperCase();
      for (let i = 1; i <= slideCount; i++) {
        setExportProgress(`Saving Slide ${i} of ${slideCount} (Ultra-Sharp ${label})...`);
        const { blob } = await captureSlideImage(i, fmt);
        const filename = `grace_and_vine_slide_${String(i).padStart(2, '0')}_${aspectRatio.replace(':', 'x')}.${getFileExt(fmt)}`;
        await downloadBlobAsFile(blob, filename);
        await new Promise((r) => setTimeout(r, 420));
      }
      triggerNotification(`Saved all ${slideCount} ultra-sharp ${label} slides to device`);
    } catch (err: any) {
      triggerNotification(`Batch export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleExportAllAsZip = async (
    fmt: Exclude<ExportImageFormat, 'pdf'> = exportFormat
  ) => {
    try {
      const label = fmt.toUpperCase();
      const entries: { filename: string; blob: Blob }[] = [];
      for (let i = 1; i <= slideCount; i++) {
        setExportProgress(`Packaging ZIP: Slide ${i} of ${slideCount} (Crisp ${label})...`);
        const { blob } = await captureSlideImage(i, fmt);
        const filename = `grace_and_vine_slide_${String(i).padStart(2, '0')}_${aspectRatio.replace(':', 'x')}.${getFileExt(fmt)}`;
        entries.push({ filename, blob });
      }
      setExportProgress(`Compressing ${slideCount} complete ${label} files into ZIP archive...`);
      const prefix = carouselData.isValentinesCampaign
        ? 'Grace_and_Vine_Valentines_Preorder_2027'
        : 'Grace_and_Vine_Carousel';
      const zipFilename = `${prefix}_${aspectRatio.replace(':', 'x')}_${label}s.zip`;
      await buildAndDownloadSlidesZip(entries, zipFilename);
      triggerNotification(`Downloaded ZIP with all ${slideCount} ${label} slides`);
    } catch (err: any) {
      triggerNotification(`ZIP export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleExportPdf = async () => {
    try {
      const { width, height } = getExportDimensions();
      const orientation = width > height ? 'landscape' : 'portrait';
      const pdf = new jsPDF({
        orientation,
        unit: 'px',
        format: [width, height],
        compress: true,
        hotfixes: ['px_scaling'],
      });

      for (let i = 1; i <= slideCount; i++) {
        setExportProgress(`Building High-DPI PDF Lookbook: Slide ${i} of ${slideCount}...`);
        const { dataUrl } = await captureSlideImage(i, 'jpeg');
        if (i > 1) pdf.addPage([width, height], orientation);
        pdf.addImage(dataUrl, 'JPEG', 0, 0, width, height, undefined, 'NONE');
      }

      const filename = carouselData.isValentinesCampaign
        ? `Grace_and_Vine_Valentines_Preorder_2027_${aspectRatio.replace(':', 'x')}.pdf`
        : `Grace_and_Vine_Carousel_${aspectRatio.replace(':', 'x')}.pdf`;

      const pdfBlob = pdf.output('blob');
      await downloadBlobAsFile(pdfBlob, filename);
      triggerNotification(`Saved ultra-sharp ${slideCount}-page PDF Lookbook`);
    } catch (err: any) {
      triggerNotification(`PDF export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleUpdateAllFooters = (nextHandle: string) => {
    setCarouselData((prev) => ({
      ...prev,
      slide1: { ...prev.slide1, footer: nextHandle },
      slide2: { ...prev.slide2, footer: nextHandle },
      slide3: { ...prev.slide3, footer: nextHandle },
      slide4: { ...prev.slide4, footer: nextHandle },
      slide5: { ...prev.slide5, footer: nextHandle },
      slide6: { ...prev.slide6, footer: nextHandle },
      slide7: { ...prev.slide7, footer: nextHandle },
    }));
  };

  const categoryTemplates = getTemplatesByCategory(selectedCategory as any).filter((t) => {
    if (!presetSearch.trim()) return true;
    const q = presetSearch.toLowerCase();
    return t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
  });

  const activePhotoPlacement = preferences.slidePhotos[activeSlide] || {
    photoId: 'roses_crimson_velvet',
    scale: 1,
    posX: 50,
    posY: 50,
  };

  const activeIllustrationPlacement = preferences.slideIllustrations?.[activeSlide] || {
    illustrationId: 'none',
    mode: 'photo_plus_illustration',
    scale: 0.9,
    posX: 84,
    posY: 78,
    opacity: 75,
    tone: 'crimson',
  };

  const stageAspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16] max-w-[360px]'
      : aspectRatio === '1:1'
      ? 'aspect-square max-w-[500px]'
      : 'aspect-[4/5] max-w-[440px]';

  const headingFontMeta =
    STUDIO_FONT_FAMILIES.find((f) => f.id === preferences.serifFont) ||
    STUDIO_FONT_FAMILIES[0];

  return (
    <div
      className="h-[100dvh] overflow-hidden bg-[#FAF6F0] text-[#361318] font-sans flex flex-col antialiased selection:bg-[#C46D53] selection:text-white"
      id="main-studio-root"
    >
      {/* Hidden File Inputs */}
      <input
        ref={logoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleUploadMasterLogo}
      />
      <input
        ref={customPhotoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleUploadSlidePhoto}
      />

      {/* Strict Single-Row 3-Zone Studio Top Bar (56px fixed height across mobile & desktop) */}
      <header className="border-b border-[#D9C2B6] bg-[#FAF6F0]/95 backdrop-blur-md px-3 sm:px-4 lg:px-5 h-14 flex items-center justify-between gap-2 lg:gap-4 shrink-0 z-40">
        {/* Zone 1: Brand Identity Anchor (Click jumps directly to Brand Identity workspace) */}
        <button
          type="button"
          onClick={() => {
            setWorkspaceMode('brand');
            setMobilePane('controls');
          }}
          className="flex items-center gap-2.5 min-w-0 shrink-0 text-left cursor-pointer group"
          title="Open Grace & Vine Brand Identity"
        >
          <div className="w-9 h-9 rounded-sm bg-white border border-[#D9C2B6] flex items-center justify-center overflow-hidden shrink-0 p-0.5 shadow-2xs group-hover:border-[#5D1F28] transition-colors">
            {trimmedLogoUrl ? (
              <img
                src={trimmedLogoUrl}
                alt={BRAND_INFO.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <GvMonogram colors={brandColors} sizeCqw={8} className="w-7 h-7" />
            )}
          </div>
          <div className="min-w-0">
            <h1 className="font-serif font-semibold text-[#5D1F28] text-sm sm:text-base leading-none whitespace-nowrap">
              {BRAND_INFO.name}
            </h1>
            <p className="text-[10px] text-[#6D4548] mt-0.5 whitespace-nowrap hidden xl:block">
              Brand Atelier · {BRAND_INFO.tagline}
            </p>
          </div>
        </button>

        {/* Zone 2: Desktop 5 Workspaces (Hidden on < lg where Fixed Bottom Bar takes over cleanly) */}
        <nav
          aria-label="Studio Workspaces"
          className="hidden lg:flex items-center bg-[#F4EDE3] rounded-md p-0.5 border border-[#D9C2B6] shrink-0"
        >
          {(
            [
              { id: 'brand', label: 'Brand Identity', icon: Award },
              { id: 'carousel', label: 'Carousel', icon: Wand2 },
              { id: 'covers', label: `Layouts (${Object.keys(LAYOUT_ARCHETYPE_LABELS).length})`, icon: Layout },
              { id: 'assets_type', label: 'Flowers & Type', icon: Layers },
              { id: 'motion', label: '40s Motion', icon: Film },
            ] as { id: WorkspaceMode; label: string; icon: React.ComponentType<any> }[]
          ).map((navItem) => {
            const Icon = navItem.icon;
            const active = workspaceMode === navItem.id;
            return (
              <button
                key={navItem.id}
                type="button"
                onClick={() => {
                  setWorkspaceMode(navItem.id);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  active
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'text-[#6D4548] hover:text-[#5D1F28]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{navItem.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Companion 2.0 & Primary PDF Export */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {workspaceMode !== 'motion' && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setMobilePane(mobilePane === 'social' ? 'stage' : 'social');
                  } else {
                    setShowCompanionDrawer(!showCompanionDrawer);
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[38px] lg:min-h-0 lg:py-1.5 rounded border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  showCompanionDrawer || mobilePane === 'social'
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:bg-[#F4EDE3]'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Social 2.0</span>
                <span className="sm:hidden">Social</span>
              </button>

              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExporting}
                className="flex items-center gap-1.5 bg-[#5D1F28] text-[#FAF6F0] px-2.5 sm:px-3.5 min-h-[38px] lg:min-h-0 lg:py-1.5 rounded text-xs font-semibold hover:bg-[#48151E] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMockupStudio(true)}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[38px] lg:min-h-0 lg:py-1.5 rounded border border-[#B8965A] bg-[#FAF6F0] text-[#5D1F28] text-xs font-semibold hover:bg-white whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
                title="Download logo in bag, flower pack, mug, cap, and luxury packaging"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#C46D53]" />
                <span className="hidden sm:inline">Mockup Studio</span>
                <span className="sm:hidden">Merch</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLogoPaletteModal(true)}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[38px] lg:min-h-0 lg:py-1.5 rounded border border-[#B8965A] bg-[#FAF6F0] text-[#5D1F28] text-xs font-semibold hover:bg-white whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
                title="Download personal logo in transparent colorways & brand palette swatch kit"
              >
                <Palette className="w-3.5 h-3.5 text-[#B8965A]" />
                <span className="hidden sm:inline">Logo &amp; Palette</span>
                <span className="sm:hidden">Palette</span>
              </button>
            </>
          )}

          {exportVaultCount > 0 && (
            <button
              type="button"
              onClick={() => openExportViewer()}
              className="flex items-center gap-1 px-2 sm:px-3 min-h-[38px] lg:min-h-0 lg:py-1.5 rounded border border-[#B8965A] bg-[#FAF6F0] text-[#5D1F28] text-xs font-semibold hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
              title="View and save exported files from this session"
            >
              <Eye className="w-3.5 h-3.5 text-[#C46D53]" />
              <span className="hidden sm:inline">Exports</span>
              <span>({exportVaultCount})</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResetToDefaults}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-medium hover:bg-[#F4EDE3] whitespace-nowrap shrink-0 cursor-pointer"
            title="Restore Clean Valentine's 2027 Defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* DEDICATED MOTION STUDIO WORKSPACE */}
      {workspaceMode === 'motion' ? (
        <MotionStudio
          brandAssets={brandAssets}
          preferences={preferences}
          brandColors={brandColors}
          carouselData={carouselData}
          triggerNotification={triggerNotification}
        />
      ) : (
        /* MAIN SPLIT DESIGN STUDIO BODY (Brand Identity / Carousel / Cover Studio / Vector Art & Type) */
        <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
          {/* LEFT WORKSPACE SIDEBAR */}
          <aside
            className={`${
              mobilePane === 'controls' ? 'flex' : 'hidden lg:flex'
            } w-full lg:w-[430px] bg-white border-r border-[#D9C2B6] flex-col shrink-0 flex-1 lg:flex-none lg:h-full overflow-y-auto pb-24 lg:pb-6`}
          >
            {/* Mobile Return-to-Stage Header Bar inside Controls */}
            <div className="lg:hidden flex items-center justify-between px-4 py-2.5 bg-[#FAF6F0] border-b border-[#D9C2B6] shrink-0">
              <span className="font-serif font-semibold text-sm text-[#5D1F28]">
                {workspaceMode === 'brand'
                  ? 'Brand Identity Studio'
                  : workspaceMode === 'covers'
                  ? `Layout Studio (${Object.keys(LAYOUT_ARCHETYPE_LABELS).length})`
                  : workspaceMode === 'assets_type'
                  ? 'Flowers, Art & Type'
                  : 'Carousel Studio'}
              </span>
              <button
                type="button"
                onClick={() => setMobilePane('stage')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                View Slide {activeSlide}
              </button>
            </div>

            {/* DEDICATED BRAND IDENTITY WORKSPACE */}
            {workspaceMode === 'brand' && (
              <div className="p-5 flex flex-col gap-5 text-xs">
                <div className="border-b border-[#D9C2B6] pb-3">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-semibold text-[#5D1F28] text-lg flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#C46D53]" />
                      Grace &amp; Vine Brand Identity
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B8965A]">
                      Master Spec
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6D4548] mt-0.5">
                    Manage your official PNG master logo, GV monogram, Tuscan themes, typography pairing, and social signatures.
                  </p>
                </div>

                {/* Featured Logo Mockup & Merch Studio Launch Banner */}
                <div className="p-3.5 rounded-md bg-gradient-to-r from-[#FAF6F0] via-[#FFFDF9] to-[#F7EDE4] border border-[#B8965A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-semibold text-[#5D1F28] text-base flex items-center gap-1.5">
                        <ShoppingBag className="w-4 h-4 text-[#C46D53]" />
                        Logo Merch &amp; Mockup Studio
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#5D1F28] text-[#FAF6F0] text-[9px] font-bold tracking-wider uppercase">
                        New
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6D4548] mt-1 leading-snug">
                      Download your logo in different styles: <strong>Flower Pack</strong>, <strong>Canvas Tote Bag</strong>, <strong>Ceramic Mug</strong>, <strong>Florist Cap</strong>, and <strong>Kraft Carrier Bag</strong> at 2K ultra-high resolution.
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="px-1.5 py-0.5 rounded bg-white border border-[#D9C2B6] text-[10px] text-[#5D1F28]">🌸 Flower Pack</span>
                      <span className="px-1.5 py-0.5 rounded bg-white border border-[#D9C2B6] text-[10px] text-[#5D1F28]">👜 Canvas Tote</span>
                      <span className="px-1.5 py-0.5 rounded bg-white border border-[#D9C2B6] text-[10px] text-[#5D1F28]">☕ Ceramic Mug</span>
                      <span className="px-1.5 py-0.5 rounded bg-white border border-[#D9C2B6] text-[10px] text-[#5D1F28]">🧢 Florist Cap</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMockupStudio(true)}
                    className="w-full sm:w-auto px-3.5 py-2 rounded-md bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] font-semibold text-xs shrink-0 cursor-pointer shadow-md flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#B8965A]" />
                    Open Studio (7 Styles)
                  </button>
                </div>

                {/* 1. Studio 2-Logo Library & Transparent Master Control */}
                <section className="flex flex-col gap-3 p-3.5 rounded-md bg-[#FAF6F0] border border-[#B8965A]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-semibold text-[#5D1F28] text-base">
                      Brand Logo Library (Transparent PNG)
                    </span>
                    <span className="text-[10px] font-semibold text-[#5D1F28]">
                      {brandAssets.masterLogoUrl ? 'Clean Alpha Active' : 'Missing'}
                    </span>
                  </div>

                  {/* Two Official Transparent Logos + Optional Custom */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ...BRAND_LOGO_OPTIONS,
                      ...(brandAssets.customLogoUrl
                        ? [
                            {
                              id: 'custom' as BrandLogoId,
                              name: 'Custom Upload',
                              subtitle: brandAssets.customLogoName || 'Uploaded PNG',
                              url: brandAssets.customLogoUrl,
                              isMainDefault: false,
                            },
                          ]
                        : []),
                    ].map((opt) => {
                      const activeGlobal = resolveActiveLogoId(brandAssets) === opt.id;
                      const activeSlideOverride = preferences.slideLogos?.[activeSlide];
                      const activeOnSlide = activeSlideOverride
                        ? activeSlideOverride === opt.id
                        : activeGlobal;
                      const thumbUrl = processedLogos[opt.id] || opt.url;
                      return (
                        <div
                          key={opt.id}
                          className={`flex flex-col gap-1.5 p-2 rounded border bg-white transition-all ${
                            activeGlobal
                              ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/20'
                              : 'border-[#D9C2B6]'
                          }`}
                        >
                          <div className="h-20 rounded bg-[#FAF6F0] border border-[#D9C2B6]/60 flex items-center justify-center p-1.5 overflow-hidden relative">
                            <img
                              src={thumbUrl}
                              alt={opt.name}
                              className="h-full w-auto object-contain"
                            />
                            {opt.isMainDefault && (
                              <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-[8px] font-bold uppercase tracking-wider">
                                Main
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-[11px] font-semibold text-[#361318] block truncate">
                              {opt.name}
                            </span>
                            <span className="text-[9px] text-[#6D4548] block truncate">
                              {opt.subtitle}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleSelectGlobalLogo(opt.id)}
                              className={`py-1 px-1.5 rounded text-[9px] font-semibold cursor-pointer ${
                                activeGlobal
                                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                  : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] hover:border-[#5D1F28]'
                              }`}
                            >
                              {activeGlobal ? 'Main ✓' : 'Set Main'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSelectSlideLogo(activeSlide, opt.id)}
                              className={`py-1 px-1.5 rounded text-[9px] font-semibold cursor-pointer ${
                                activeOnSlide && activeSlideOverride === opt.id
                                  ? 'bg-[#C46D53] text-white'
                                  : 'bg-white text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                              }`}
                            >
                              Slide {activeSlide}
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await downloadLogoColorwayFile(thumbUrl, opt.name, 'original', 2048);
                                  triggerNotification(`Saved 2K Transparent ${opt.name} (PNG) to device!`);
                                } catch (err: any) {
                                  triggerNotification(`Download error: ${err?.message || 'Failed'}`);
                                }
                              }}
                              className="col-span-2 flex items-center justify-center gap-1 py-1 px-1.5 rounded text-[9px] font-semibold border border-[#B8965A] bg-[#FAF6F0] hover:bg-white text-[#5D1F28] cursor-pointer shadow-2xs"
                              title={`Download ${opt.name} directly as 2048×2048 transparent PNG`}
                            >
                              <Download className="w-2.5 h-2.5 text-[#C46D53]" />
                              <span>Download Personal Logo (2K PNG)</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {preferences.slideLogos && Object.keys(preferences.slideLogos).length > 0 && (
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-white border border-[#D9C2B6] text-[10px]">
                      <span className="text-[#5D1F28] font-medium">
                        Custom per-slide logo active on Slide{' '}
                        {Object.keys(preferences.slideLogos).join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={handleClearSlideLogoOverrides}
                        className="text-[#C46D53] font-semibold hover:underline cursor-pointer"
                      >
                        Sync All
                      </button>
                    </div>
                  )}

                  <div className="p-2.5 rounded bg-white border border-[#D9C2B6] flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#5D1F28]">
                        Logo Appearance Across Slides
                      </span>
                      <span className="text-[9px] font-semibold text-[#C46D53]">
                        {(preferences.logoPlacement ?? 'cover_only') === 'cover_only'
                          ? 'Cover Only (Default)'
                          : (preferences.logoPlacement ?? 'cover_only') === 'cover_and_closing'
                          ? 'Slides 1 & 6'
                          : (preferences.logoPlacement ?? 'cover_only') === 'none'
                          ? 'Hidden'
                          : 'All Slides'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {(
                        [
                          { id: 'cover_only', label: 'Slide 1 Cover Only' },
                          { id: 'cover_and_closing', label: 'Slides 1 & 6' },
                          { id: 'none', label: 'Hidden (Clean)' },
                          { id: 'all_slides', label: 'All Slides (1–7)' },
                        ] as { id: LogoPlacementScope; label: string }[]
                      ).map((opt) => {
                        const isCur = (preferences.logoPlacement ?? 'cover_only') === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPreferences((p) => ({ ...p, logoPlacement: opt.id }));
                              triggerNotification(`Logo visibility set to: ${opt.label}`);
                            }}
                            className={`py-1 px-2 rounded text-[10px] font-semibold cursor-pointer transition-all ${
                              isCur
                                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#5D1F28] mb-1">
                      <span className="font-medium">Header Logo Scale (Visible Slides)</span>
                      <span className="font-mono font-semibold">
                        {(preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw).toFixed(1)}cqw
                      </span>
                    </div>
                    <input
                      type="range"
                      min={LOGO_GUIDELINES.minHeightCqw}
                      max={LOGO_GUIDELINES.maxHeightCqw}
                      step={0.5}
                      value={preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw}
                      onChange={(e) =>
                        setPreferences((p) => ({
                          ...p,
                          logoHeightCqw: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-[#5D1F28] text-[#FAF6F0] py-2 px-3 rounded text-xs font-semibold cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload Custom Logo
                    </button>
                    {!brandAssets.isDefaultLogo && (
                      <button
                        type="button"
                        onClick={handleRestoreOfficialLogo}
                        className="py-2 px-3 rounded border border-[#D9C2B6] bg-white text-xs font-semibold text-[#5D1F28] cursor-pointer"
                      >
                        Reset to Main
                      </button>
                    )}
                    {brandAssets.masterLogoUrl && (
                      <button
                        type="button"
                        onClick={handleClearLogoAsset}
                        className="py-2 px-2.5 rounded border border-[#D9C2B6] bg-white text-[11px] text-[#6D4548] cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </section>

                {/* 2. Official Logo Personal Downloads & Brand Palette Studio */}
                <LogoPaletteStudio
                  logoSrc={trimmedLogoUrl || brandAssets.masterLogoUrl || MAIN_GRACE_BOUQUET_LOGO_PATH}
                  logoName={
                    resolveActiveLogoId(brandAssets) === 'grace_bouquet'
                      ? 'Grace & Vine Main'
                      : resolveActiveLogoId(brandAssets) === 'wreath_main'
                      ? 'Peony Wreath'
                      : resolveActiveLogoId(brandAssets) === 'lily_classic'
                      ? 'Lily Crest Classic'
                      : brandAssets.customLogoName || 'Custom Logo'
                  }
                  brandColors={brandColors}
                  triggerNotification={triggerNotification}
                />

                {/* 3. Complementary GV Monogram & Slide Signature Chrome */}
                <section className="flex flex-col gap-3 p-3.5 rounded-md bg-white border border-[#D9C2B6]">
                  <span className="font-serif font-semibold text-[#5D1F28] text-base">
                    GV Monogram &amp; Footer Presence
                  </span>
                  <div className="flex items-center gap-3 p-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6]">
                    <div className="w-12 h-12 rounded-full bg-white border border-[#D9C2B6] flex items-center justify-center shrink-0">
                      <GvMonogram colors={brandColors} sizeCqw={8} className="w-9 h-9" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-semibold text-[#5D1F28] block">
                        Grace &amp; Vine Monogram Seal
                      </span>
                      <span className="text-[10px] text-[#6D4548] block">
                        Paired cleanly in every slide footer alongside your social handle.
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="flex items-center justify-between cursor-pointer p-2 rounded border border-[#D9C2B6] bg-[#FAF6F0]/60">
                      <span className="font-medium text-[#5D1F28]">
                        Show GV Monogram Watermark in Footers
                      </span>
                      <input
                        type="checkbox"
                        checked={Boolean(preferences.showGvMonogramWatermark)}
                        onChange={(e) =>
                          setPreferences((p) => ({
                            ...p,
                            showGvMonogramWatermark: e.target.checked,
                          }))
                        }
                        className="accent-[#5D1F28] w-4 h-4"
                      />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer p-2 rounded border border-[#D9C2B6] bg-[#FAF6F0]/60">
                      <span className="font-medium text-[#5D1F28]">
                        Show Archival Metallic Frame Border
                      </span>
                      <input
                        type="checkbox"
                        checked={Boolean(preferences.showFrameBorder)}
                        onChange={(e) =>
                          setPreferences((p) => ({ ...p, showFrameBorder: e.target.checked }))
                        }
                        className="accent-[#5D1F28] w-4 h-4"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-1">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                        Global Social Handle (All 7 Slides)
                      </label>
                      <input
                        type="text"
                        value={carouselData.slide1.footer ?? ''}
                        onChange={(e) => handleUpdateAllFooters(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] font-medium text-[#5D1F28]"
                        placeholder="@gvfloral"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                        Preorder Booking Link (Slides 5 &amp; 6 CTA)
                      </label>
                      <input
                        type="url"
                        placeholder="https://your-order-form-link.com"
                        value={carouselData.orderFormUrl ?? ''}
                        onChange={(e) =>
                          setCarouselData((prev) => ({
                            ...prev,
                            orderFormUrl: e.target.value,
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] font-medium text-[#5D1F28]"
                      />
                    </div>
                  </div>
                </section>

                {/* 3. Connected Social Channels Strip */}
                <section className="flex flex-col gap-2.5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-semibold text-[#5D1F28] text-base">
                      Social Channels &amp; Icons
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.innerWidth < 1024) {
                          setMobilePane('social');
                        } else {
                          setShowCompanionDrawer(true);
                        }
                      }}
                      className="text-[11px] font-semibold text-[#C46D53] hover:underline cursor-pointer"
                    >
                      Open Social 2.0
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {(
                      [
                        { id: 'instagram', label: 'IG' },
                        { id: 'tiktok', label: 'TikTok' },
                        { id: 'pinterest', label: 'Pin' },
                        { id: 'facebook', label: 'FB' },
                        { id: 'whatsapp', label: 'WA' },
                      ] as const
                    ).map((soc) => (
                      <button
                        key={soc.id}
                        type="button"
                        onClick={() => {
                          if (window.innerWidth < 1024) {
                            setMobilePane('social');
                          } else {
                            setShowCompanionDrawer(true);
                          }
                        }}
                        className="flex flex-col items-center justify-center gap-1 py-2 px-1 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] hover:border-[#5D1F28] cursor-pointer"
                      >
                        <SocialPlatformIcon platform={soc.id} className="w-4 h-4" />
                        <span className="text-[9px] font-semibold">{soc.label}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* 4. Six Rich Brand Themes */}
                <section className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                    <span className="font-serif font-semibold text-[#5D1F28] text-base">
                      Six Rich Brand Themes
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#6D4548]">
                      Color Direction
                    </span>
                  </div>
                  {THEMES_LIST.map((theme) => {
                    const isSelected = preferences.themeId === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => applyTemplateTheme(theme)}
                        className={`p-3 rounded-md border text-left flex flex-col gap-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                            : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold text-[#5D1F28] block">
                              {theme.name}
                            </span>
                            <span className="text-[10px] text-[#6D4548]">
                              {theme.subtitle}
                            </span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-[#5D1F28]" />}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {[
                            theme.colors.terracotta,
                            theme.colors.deepAccent,
                            theme.colors.mutedAccent,
                            theme.colors.primarySurface,
                            theme.colors.metallicAccent,
                          ].map((hex, i) => (
                            <span
                              key={i}
                              className="w-5 h-5 rounded-sm border border-[#D9C2B6]"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </section>

                {/* 5. Typography Hierarchy Presets */}
                <section className="flex flex-col gap-2">
                  <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                    <span className="font-serif font-semibold text-[#5D1F28] text-base">
                      Brand Typography Pairing
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setWorkspaceMode('assets_type');
                        setAssetTab('typography');
                      }}
                      className="text-[10px] font-semibold text-[#C46D53] hover:underline cursor-pointer"
                    >
                      Fine-Tune Type
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {TYPOGRAPHY_PRESETS.map((tp) => {
                      const active = preferences.typographyPresetId === tp.id;
                      return (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() => applyTypographyPreset(tp)}
                          className={`p-2 rounded border text-left cursor-pointer flex items-center justify-between ${
                            active
                              ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                              : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-[#5D1F28] block truncate">
                              {tp.name}
                            </span>
                            <span className="text-[10px] text-[#6D4548] block truncate">
                              {tp.description}
                            </span>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-[#5D1F28] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {workspaceMode === 'carousel' && (
              <>
                <div className="flex border-b border-[#D9C2B6] text-xs font-medium sticky top-0 bg-white z-20">
                  {[
                    { id: 'templates', label: 'Library & Themes', icon: Wand2 },
                    { id: 'content', label: 'Slide Editor (1–7)', icon: FileText },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = sidebarTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSidebarTab(tab.id as CarouselSidebarTab)}
                        className={`flex-1 py-2.5 flex items-center justify-center gap-2 border-b-2 cursor-pointer transition-all ${
                          active
                            ? 'border-[#5D1F28] text-[#5D1F28] font-semibold bg-[#FAF6F0]'
                            : 'border-transparent text-[#6D4548] hover:text-[#5D1F28]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 flex flex-col gap-6">
                  {sidebarTab === 'templates' && (
                    <div className="flex flex-col gap-5">
                      {/* Brand Themes — Applies to ANY Active Library */}
                      <section className="flex flex-col gap-2.5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#B8965A]">
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Six Rich Brand Themes
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C46D53]">
                            Any Library
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {THEMES_LIST.map((theme) => {
                            const isSelected = preferences.themeId === theme.id;
                            const badgeMap: Record<TemplateThemeId, string> = {
                              crimson_velvet_noir: 'Theme D · Velvet Noir & Gold',
                              champagne_bordeaux: 'Theme F · Bordeaux & Satin Rose',
                              emerald_atelier: 'Theme E · Emerald & Ruby',
                              valentine_atelier: 'Theme C · Valentine Postage',
                              tuscan_terracotta: 'Theme A · Terracotta',
                              tuscan_sunset: 'Theme B · Sunset',
                            };
                            const themeBadge = badgeMap[theme.id] || theme.name;
                            return (
                              <button
                                key={theme.id}
                                type="button"
                                onClick={() => applyTemplateTheme(theme)}
                                className={`p-2.5 rounded-md border text-left flex flex-col gap-1.5 cursor-pointer transition-all ${
                                  isSelected
                                    ? 'border-[#5D1F28] bg-white ring-1 ring-[#5D1F28]'
                                    : 'border-[#D9C2B6] bg-white/80 hover:border-[#C46D53]'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="min-w-0">
                                    <span className="text-xs font-semibold text-[#5D1F28] block">
                                      {themeBadge}
                                    </span>
                                    <span className="text-[10px] text-[#6D4548] block truncate">
                                      {theme.subtitle}
                                    </span>
                                  </div>
                                  {isSelected && <Check className="w-4 h-4 text-[#5D1F28] shrink-0" />}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {[
                                    theme.colors.terracotta,
                                    theme.colors.deepAccent,
                                    theme.colors.mutedAccent,
                                    theme.colors.primarySurface,
                                    theme.colors.metallicAccent,
                                  ].map((hex, i) => (
                                    <span
                                      key={i}
                                      className="w-4 h-4 rounded-sm border border-[#D9C2B6]"
                                      style={{ backgroundColor: hex }}
                                    />
                                  ))}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <label className="flex items-center justify-between gap-2 pt-1 border-t border-[#D9C2B6] text-[11px] text-[#5D1F28] cursor-pointer">
                          <span className="font-medium">Keep active theme when switching libraries</span>
                          <input
                            type="checkbox"
                            checked={keepThemeLocked}
                            onChange={(e) => setKeepThemeLocked(e.target.checked)}
                            className="accent-[#5D1F28] w-4 h-4"
                          />
                        </label>
                      </section>

                      {/* Unified 9 Curated Categories — Enhanced Lookbook Design Library */}
                      <section className="flex flex-col gap-3">
                        <div className="border-b border-[#D9C2B6] pb-1.5 flex items-end justify-between">
                          <div>
                            <span className="font-serif font-semibold text-[#5D1F28] text-base block">
                              Curated Category Library
                            </span>
                            <span className="text-[10px] text-[#6D4548]">
                              {CURATED_CATEGORY_PRESETS.length} bespoke designs across {TEMPLATE_CATEGORIES.length} categories
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#B8965A] text-[9px] font-bold uppercase tracking-wider text-[#5D1F28]">
                            Lookbook
                          </span>
                        </div>

                        <label className="flex items-center justify-between gap-2 p-2.5 rounded-md bg-[#FAF6F0] border border-[#B8965A] text-[11px] text-[#5D1F28] cursor-pointer shadow-2xs">
                          <div className="min-w-0">
                            <span className="font-semibold block">Keep my Preorder Pricing, Dates &amp; Link</span>
                            <span className="text-[9.5px] text-[#6D4548] block">
                              Test any design without overwriting your 2027 rose prices &amp; terms
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={preservePreorderInfo}
                            onChange={(e) => setPreservePreorderInfo(e.target.checked)}
                            className="accent-[#5D1F28] w-4 h-4 shrink-0"
                          />
                        </label>

                        <input
                          type="text"
                          placeholder="Filter templates in active category..."
                          className="w-full px-3 py-1.5 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded"
                          value={presetSearch}
                          onChange={(e) => setPresetSearch(e.target.value)}
                        />

                        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                          {TEMPLATE_CATEGORIES.map((cat) => {
                            const active = selectedCategory === cat.id;
                            const count = getTemplatesByCategory(cat.id as any).length;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`py-1.5 px-2 rounded text-left font-medium cursor-pointer flex items-center justify-between transition-all ${
                                  active
                                    ? 'bg-[#5D1F28] text-[#FAF6F0] font-semibold shadow-2xs'
                                    : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                                }`}
                              >
                                <span className="truncate">{cat.name}</span>
                                <span className="text-[10px] opacity-80 shrink-0">{count}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-2.5">
                          {categoryTemplates.map((preset) => {
                            const isLoaded = activePreset?.id === preset.id;
                            const thumb = getFloralPhoto(preset.defaultPhotoId, brandColors);
                            const presetTheme =
                              BRAND_THEMES.find((t) => t.id === preset.themeId) || BRAND_THEMES[0];
                            const presetTypo = resolveTypographyPreset(preset.typographyId);
                            const archMeta = LAYOUT_ARCHETYPE_LABELS[preset.layoutArchetype];
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => applyCampaignPreset(preset)}
                                className={`p-2.5 rounded-md border text-left flex items-start gap-3 cursor-pointer transition-all ${
                                  isLoaded
                                    ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28] shadow-sm'
                                    : 'border-[#D9C2B6] bg-white hover:border-[#C46D53] hover:shadow-2xs'
                                }`}
                              >
                                {thumb && (
                                  <div className="relative w-14 h-16 rounded-sm shrink-0 overflow-hidden border border-[#B8965A]/60 bg-[#FAF6F0]">
                                    <img
                                      src={thumb.src}
                                      alt={thumb.title}
                                      className="w-full h-full object-cover"
                                    />
                                    {isLoaded && (
                                      <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#5D1F28] text-[#FAF6F0] flex items-center justify-center shadow">
                                        <Check className="w-2.5 h-2.5" />
                                      </span>
                                    )}
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-1.5">
                                    <span className="font-serif text-xs font-bold text-[#5D1F28] truncate">
                                      {preset.name}
                                    </span>
                                    <span
                                      className={`px-1.5 py-0.5 rounded-xs text-[8.5px] font-bold uppercase tracking-wider shrink-0 ${
                                        isLoaded
                                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                          : 'bg-[#FAF6F0] text-[#861922] border border-[#E7B6BC]'
                                      }`}
                                    >
                                      {isLoaded ? 'Active' : preset.badge || 'Edition'}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-[#C46D53] font-semibold block truncate mt-0.5">
                                    {archMeta?.name}
                                  </span>
                                  <span className="text-[10px] text-[#6D4548] line-clamp-2 mt-0.5 leading-snug">
                                    {preset.description}
                                  </span>
                                  <div className="flex items-center justify-between gap-2 mt-1.5 pt-1 border-t border-[#F1E6DC]">
                                    <div className="flex items-center gap-1">
                                      {[
                                        presetTheme.colors.deepAccent,
                                        presetTheme.colors.terracotta,
                                        presetTheme.colors.mutedAccent,
                                        presetTheme.colors.metallicAccent,
                                      ].map((hex, i) => (
                                        <span
                                          key={i}
                                          className="w-2.5 h-2.5 rounded-full border border-[#D9C2B6]"
                                          style={{ backgroundColor: hex }}
                                        />
                                      ))}
                                    </div>
                                    <span className="text-[9px] text-[#6D4548] font-medium truncate">
                                      {presetTypo.name}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </section>

                      {/* Typography, Pricing & Numbering Quick Studio Controls */}
                      <section className="flex flex-col gap-3 p-3.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6]">
                        <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Typography, Pricing &amp; Numbering
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setWorkspaceMode('assets_type');
                              setAssetTab('typography');
                            }}
                            className="text-[10px] font-semibold text-[#C46D53] hover:underline cursor-pointer"
                          >
                            13 Fonts
                          </button>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                            Typography Pairing (11 Options A–K)
                          </label>
                          <select
                            value={preferences.typographyPresetId ?? 'tuscan_editorial'}
                            onChange={(e) => {
                              const found = TYPOGRAPHY_PRESETS.find((t) => t.id === e.target.value);
                              if (found) applyTypographyPreset(found);
                            }}
                            className="w-full p-2 bg-white border border-[#D9C2B6] rounded text-xs font-medium text-[#5D1F28]"
                          >
                            {TYPOGRAPHY_PRESETS.map((tp) => (
                              <option key={tp.id} value={tp.id}>
                                {tp.name} — {tp.description}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                            Rose Menu &amp; Add-On Pricing Style (Slides 2 &amp; 3)
                          </label>
                          <div className="grid grid-cols-2 gap-1.5">
                            {PRICING_STYLE_OPTIONS.map((opt) => {
                              const active = preferences.pricingStyle === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setPreferences((p) => ({ ...p, pricingStyle: opt.id as PricingStyleId }))
                                  }
                                  className={`p-2 rounded border text-left text-[11px] font-semibold cursor-pointer transition-all ${
                                    active
                                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                                      : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                                  }`}
                                >
                                  {opt.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                            Numbering Style (Slides 2, 4 &amp; 5)
                          </label>
                          <div className="grid grid-cols-2 gap-1.5">
                            {NUMBERING_STYLE_OPTIONS.map((opt) => {
                              const active = preferences.numberingStyle === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setPreferences((p) => ({
                                      ...p,
                                      numberingStyle: opt.id as NumberingStyleId,
                                    }))
                                  }
                                  className={`p-2 rounded border text-left text-[11px] font-semibold cursor-pointer transition-all ${
                                    active
                                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                                      : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                                  }`}
                                >
                                  {opt.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </section>

                      {/* Slide & Master Brand Logo Switcher (Official Logos + Custom) */}
                      <section className="flex flex-col gap-2.5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6]">
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Slide &amp; Main Brand Logos
                          </span>
                          <span className="text-[10px] text-[#6D4548] font-medium">
                            {BRAND_LOGO_OPTIONS.length} Brand Logos
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            ...BRAND_LOGO_OPTIONS,
                            ...(brandAssets.customLogoUrl
                              ? [
                                  {
                                    id: 'custom' as BrandLogoId,
                                    name: 'Custom Upload',
                                    subtitle: brandAssets.customLogoName || 'Uploaded',
                                    url: brandAssets.customLogoUrl,
                                  },
                                ]
                              : []),
                          ].map((opt) => {
                            const activeGlobal = resolveActiveLogoId(brandAssets) === opt.id;
                            const slideOverride = preferences.slideLogos?.[activeSlide];
                            const isUsedHere = slideOverride
                              ? slideOverride === opt.id
                              : activeGlobal;
                            const thumbUrl = processedLogos[opt.id] || opt.url;
                            return (
                              <div
                                key={opt.id}
                                className={`flex flex-col gap-1.5 p-2 rounded border bg-white ${
                                  isUsedHere
                                    ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/20'
                                    : 'border-[#D9C2B6]'
                                }`}
                              >
                                <div className="h-14 rounded bg-[#FAF6F0] flex items-center justify-center p-1 overflow-hidden">
                                  <img
                                    src={thumbUrl}
                                    alt={opt.name}
                                    className="h-full w-auto object-contain"
                                  />
                                </div>
                                <span className="text-[10px] font-semibold text-[#361318] truncate text-center">
                                  {opt.name}
                                </span>
                                <div className="grid grid-cols-2 gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleSelectSlideLogo(activeSlide, opt.id)}
                                    className={`py-1 rounded text-[9px] font-semibold cursor-pointer ${
                                      isUsedHere
                                        ? 'bg-[#C46D53] text-white'
                                        : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6]'
                                    }`}
                                  >
                                    S{activeSlide}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSelectGlobalLogo(opt.id)}
                                    className={`py-1 rounded text-[9px] font-semibold cursor-pointer ${
                                      activeGlobal && !slideOverride
                                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                        : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                                    }`}
                                  >
                                    All
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => logoInputRef.current?.click()}
                            className="flex-1 flex items-center justify-center gap-1.5 bg-[#5D1F28] text-[#FAF6F0] py-1.5 px-2.5 rounded text-[11px] font-semibold cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Upload PNG
                          </button>
                          {preferences.slideLogos?.[activeSlide] && (
                            <button
                              type="button"
                              onClick={handleClearSlideLogoOverrides}
                              className="py-1.5 px-2.5 rounded border border-[#D9C2B6] bg-white text-[11px] font-medium text-[#5D1F28] cursor-pointer"
                            >
                              Sync All
                            </button>
                          )}
                        </div>
                      </section>
                    </div>
                  )}

                  {sidebarTab === 'content' && (
                    <SlideEditorAccordion
                      carouselData={carouselData}
                      setCarouselData={setCarouselData}
                      activeSlide={activeSlide}
                      slideCount={slideCount}
                      onFocusSlide={(id) => {
                        setActiveSlide(id);
                        setViewMode('editor');
                      }}
                      onUpdateAllFooters={handleUpdateAllFooters}
                    />
                  )}
                </div>
              </>
            )}

            {/* WORKSPACE 2: SLIDE & COVER LAYOUT STUDIO (21 COMPOSITIONS) */}
            {workspaceMode === 'covers' && (
              <div className="p-5">
                <CoverLayoutStudio
                  selectedArchetype={preferences.layoutArchetype}
                  colors={brandColors}
                  activeSlide={activeSlide}
                  slideCount={slideCount}
                  slideLayouts={preferences.slideLayouts}
                  onSelectSlide={setActiveSlide}
                  onSyncAllSlides={() => {
                    setPreferences((prev) => ({ ...prev, slideLayouts: undefined }));
                    triggerNotification('Synced all 1–7 slides to global layout');
                  }}
                  onSelectArchetype={(arch, scope) => {
                    setPreferences((prev) => {
                      if (scope === 'current') {
                        return {
                          ...prev,
                          slideLayouts: {
                            ...(prev.slideLayouts || {}),
                            [activeSlide]: arch,
                          },
                        };
                      }
                      return {
                        ...prev,
                        layoutArchetype: arch,
                        slideLayouts: undefined,
                      };
                    });
                    setViewMode('editor');
                    triggerNotification(
                      scope === 'current'
                        ? `Applied "${LAYOUT_ARCHETYPE_LABELS[arch]?.name}" to Slide ${activeSlide}`
                        : `Applied "${LAYOUT_ARCHETYPE_LABELS[arch]?.name}" across all ${slideCount} slides`
                    );
                  }}
                />
              </div>
            )}

            {/* WORKSPACE 3: UNIFIED ARTWORK, MIXED-MEDIA LAYERS, PHOTOS & TYPOGRAPHY */}
            {workspaceMode === 'assets_type' && (
              <div className="p-5 flex flex-col gap-5 text-xs">
                {/* Target Slide Switcher */}
                <div className="flex flex-col gap-2 bg-[#FAF6F0] p-3 rounded border border-[#D9C2B6]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#5D1F28]">
                      Active Target: Slide {activeSlide} of {slideCount}
                    </span>
                    <span className="text-[10px] text-[#6D4548]">
                      {activeSlideLayers.length} Layer{activeSlideLayers.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 flex-wrap">
                    {slideIndices.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setActiveSlide(num)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                          activeSlide === num
                            ? 'bg-[#5D1F28] text-[#FAF6F0]'
                            : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                        }`}
                      >
                        S{num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Primary Creative Browser Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-[#F4EDE3] p-1 rounded border border-[#D9C2B6] text-[10px] font-semibold">
                  {(
                    [
                      { id: 'photography', label: `Real Flowers (${FLORAL_PHOTO_LIST.length})` },
                      { id: 'large_art', label: 'Art Plates (26)' },
                      { id: 'layers', label: `Canvas Layers (${activeSlideLayers.length})` },
                      { id: 'decorative', label: 'Flourishes' },
                      { id: 'typography', label: 'Studio Fonts (13)' },
                    ] as { id: AssetBrowserTab; label: string }[]
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAssetTab(t.id)}
                      className={`py-1.5 px-1.5 rounded cursor-pointer truncate ${
                        assetTab === t.id
                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                          : 'text-[#6D4548] hover:text-[#5D1F28]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: 26 LARGE-SCALE ARTISTIC VECTOR FLORAL COMPOSITIONS */}
                {assetTab === 'large_art' && (
                  <section className="flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                      <span className="font-serif font-semibold text-[#5D1F28] text-base">
                        Editorial Vector Florals
                      </span>
                      <span className="text-[10px] text-[#6D4548]">Crisp SVG Artwork</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      <input
                        type="text"
                        value={artSearch}
                        onChange={(e) => setArtSearch(e.target.value)}
                        placeholder="Search peonies, crimson roses, lilies, tulips..."
                        className="w-full px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-xs"
                      />
                      <select
                        value={artStyleFilter}
                        onChange={(e) => setArtStyleFilter(e.target.value)}
                        className="w-full p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
                      >
                        {ARTWORK_STYLES.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {LARGE_FLORAL_ARTWORK.filter((art) => {
                        const matchStyle = artStyleFilter === 'all' || art.style === artStyleFilter;
                        const q = artSearch.trim().toLowerCase();
                        const matchSearch =
                          !q ||
                          art.title.toLowerCase().includes(q) ||
                          art.floralSubject.toLowerCase().includes(q) ||
                          art.tags.some((tg) => tg.toLowerCase().includes(q));
                        return matchStyle && matchSearch;
                      }).map((art) => (
                        <div
                          key={art.id}
                          data-artwork-card={art.id}
                          className="p-2.5 rounded border border-[#D9C2B6] bg-white hover:border-[#C46D53] flex gap-3 items-center"
                        >
                          <div className="w-20 h-24 rounded-xs bg-[#FAF6F0] border border-[#D9C2B6] shrink-0 flex items-center justify-center p-1 overflow-hidden">
                            <LargeArtworkImg
                              artworkId={art.id}
                              colors={brandColors}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1 flex flex-col gap-1">
                            <span className="font-serif font-bold text-sm text-[#5D1F28] truncate">
                              {art.title}
                            </span>
                            <span className="text-[10px] font-semibold text-[#C46D53]">
                              {art.styleLabel}
                            </span>
                            <p className="text-[10px] text-[#6D4548] line-clamp-2 leading-snug">
                              {art.description}
                            </p>
                            <div className="flex items-center gap-1.5 pt-1">
                              <button
                                type="button"
                                data-add-artwork-layer={art.id}
                                onClick={() => {
                                  const layer = createDefaultLayer({
                                    type: 'artwork',
                                    assetId: art.id,
                                    title: art.title,
                                    widthPct: art.recommendedCoverScale || 65,
                                    x: 52,
                                    y: 54,
                                    zDepth: 'above_text',
                                  });
                                  handleAddSlideLayer(layer);
                                  triggerNotification(
                                    `Added "${art.title}" (${layer.widthPct}% width) to Slide ${activeSlide}`
                                  );
                                }}
                                className="flex-1 py-1 px-2 rounded bg-[#5D1F28] text-[#FAF6F0] text-[10px] font-semibold cursor-pointer hover:bg-[#48151E]"
                              >
                                Add Layer ({art.recommendedCoverScale || 65}%)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updateCurrentSlideIllustration({
                                    illustrationId: art.id as any,
                                    mode: 'illustration_only',
                                    scale: 1,
                                    opacity: 100,
                                  });
                                  triggerNotification(
                                    `Set "${art.title}" as Slide ${activeSlide} Hero Subject`
                                  );
                                }}
                                className="py-1 px-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[#5D1F28] text-[10px] font-semibold cursor-pointer hover:border-[#5D1F28]"
                                title="Use as primary cover / media frame artwork"
                              >
                                Set Hero
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* TAB 2: MIXED-MEDIA LAYER ENGINE */}
                {assetTab === 'layers' && (
                  <MixedMediaLayerPanel
                    activeSlide={activeSlide}
                    layers={activeSlideLayers}
                    selectedLayerId={selectedLayerId}
                    colors={brandColors}
                    onSelectLayer={setSelectedLayerId}
                    onAddLayer={handleAddSlideLayer}
                    onUpdateLayer={handleUpdateSlideLayer}
                    onMoveOrder={handleMoveSlideLayerOrder}
                    onDuplicateLayer={handleDuplicateSlideLayer}
                    onDeleteLayer={handleDeleteSlideLayer}
                    onClearAllLayers={handleClearSlideLayers}
                    triggerNotification={triggerNotification}
                  />
                )}

                {/* TAB 3: REAL WRAPPED BOUQUETS & FLORAL PHOTOGRAPHY */}
                {assetTab === 'photography' && (
                  <section className="flex flex-col gap-3">
                    <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                      <div>
                        <span className="font-serif font-semibold text-[#5D1F28] text-base block">
                          Real Flowers &amp; Bouquets ({FLORAL_PHOTO_LIST.length})
                        </span>
                        <span className="text-[10px] text-[#6D4548]">
                          Genuine luxury wrapped rose bouquets &amp; studio blooms
                        </span>
                      </div>
                    </div>

                    {/* Apply Scope Selector: All Slides vs Current Slide */}
                    <div className="p-2.5 rounded-md bg-[#FAF6F0] border border-[#B8965A] flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#5D1F28]">
                          Click Flower Applies To:
                        </span>
                        <span className="text-[10px] text-[#6D4548] font-medium">
                          {flowerApplyScope === 'all' ? `Slides 1–${slideCount}` : `Slide ${activeSlide}`}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setFlowerApplyScope('all')}
                          className={`py-1.5 px-2 rounded text-[11px] font-semibold cursor-pointer transition-all ${
                            flowerApplyScope === 'all'
                              ? 'bg-[#5D1F28] text-[#FAF6F0]'
                              : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                          }`}
                        >
                          All Slides (1–{slideCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlowerApplyScope('current')}
                          className={`py-1.5 px-2 rounded text-[11px] font-semibold cursor-pointer transition-all ${
                            flowerApplyScope === 'current'
                              ? 'bg-[#5D1F28] text-[#FAF6F0]'
                              : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                          }`}
                        >
                          Slide {activeSlide} Only
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          applyPhotoToAllSlides(
                            {
                              photoId: activePhotoPlacement.photoId,
                              customDataUrl: activePhotoPlacement.customDataUrl,
                              scale: activePhotoPlacement.scale ?? 1,
                              posX: activePhotoPlacement.posX ?? 50,
                              posY: activePhotoPlacement.posY ?? 50,
                            },
                            true
                          );
                          triggerNotification(
                            `Synced Slide ${activeSlide} flower across all ${slideCount} slides`
                          );
                        }}
                        className="w-full py-1.5 px-2 rounded border border-[#5D1F28] bg-white text-[#5D1F28] text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-[#5D1F28] hover:text-[#FAF6F0] transition-colors"
                      >
                        Sync Current Flower to All {slideCount} Slides
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {FLORAL_PHOTO_LIST.map((rawScene) => {
                        const photo = getFloralPhoto(rawScene.id, brandColors);
                        const selected = activePhotoPlacement.photoId === photo.id;
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => {
                              const nextPatch: Partial<PhotoPlacement> = {
                                photoId: photo.id,
                                customDataUrl: undefined,
                                scale: 1,
                                posX: 50,
                                posY: 50,
                              };
                              if (flowerApplyScope === 'all') {
                                applyPhotoToAllSlides(nextPatch, true);
                                triggerNotification(
                                  `Applied "${photo.title}" across all ${slideCount} slides`
                                );
                              } else {
                                updateCurrentSlidePhoto(nextPatch);
                                if (activeIllustrationPlacement.mode === 'illustration_only') {
                                  updateCurrentSlideIllustration({
                                    illustrationId: 'none',
                                    mode: 'photo_only',
                                  });
                                }
                                triggerNotification(
                                  `Applied "${photo.title}" to Slide ${activeSlide}`
                                );
                              }
                            }}
                            className={`rounded border overflow-hidden text-left cursor-pointer transition-all ${
                              selected
                                ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]/30 shadow-sm'
                                : 'border-[#D9C2B6] hover:border-[#C46D53]'
                            }`}
                          >
                            <div className="relative">
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-24 object-cover"
                              />
                              {selected && (
                                <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-[8.5px] font-bold uppercase">
                                  Active
                                </span>
                              )}
                            </div>
                            <div className="p-1.5 bg-white">
                              <span className="text-[11px] font-semibold text-[#5D1F28] block truncate">
                                {photo.title}
                              </span>
                              <span className="text-[9px] text-[#6D4548] line-clamp-1">
                                {photo.tags.slice(0, 3).join(' · ')}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => customPhotoInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded border border-[#5D1F28] bg-[#FAF6F0] text-[#5D1F28] font-semibold cursor-pointer hover:bg-[#F4EDE3]"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Upload Custom Bouquet Photo (
                      {flowerApplyScope === 'all' ? `All ${slideCount} Slides` : `Slide ${activeSlide}`})
                    </button>

                    <div className="p-3 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex flex-col gap-2.5">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-[#5D1F28]">
                          Bouquet Framing &amp; Contrast
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCurrentSlidePhoto({ scale: 1, posX: 50, posY: 50 })
                          }
                          className="text-[10px] text-[#C46D53] font-semibold cursor-pointer"
                        >
                          Center
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-[#6D4548] block">
                            Zoom ({(activePhotoPlacement.scale ?? 1).toFixed(2)}x)
                          </span>
                          <input
                            type="range"
                            min={0.9}
                            max={1.8}
                            step={0.05}
                            value={activePhotoPlacement.scale ?? 1}
                            onChange={(e) =>
                              updateCurrentSlidePhoto({ scale: parseFloat(e.target.value) })
                            }
                            className="w-full accent-[#5D1F28]"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-[#6D4548] block">
                            Scrim ({preferences.scrimIntensity ?? 50}%)
                          </span>
                          <input
                            type="range"
                            min={25}
                            max={80}
                            step={1}
                            value={preferences.scrimIntensity ?? 50}
                            onChange={(e) =>
                              setPreferences((p) => ({
                                ...p,
                                scrimIntensity: parseInt(e.target.value, 10),
                              }))
                            }
                            className="w-full accent-[#5D1F28]"
                          />
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* TAB 4: SEPARATE SMALL DECORATIVE ORNAMENTS & PETALS */}
                {assetTab === 'decorative' && (
                  <section className="flex flex-col gap-3">
                    <div className="p-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6] text-[11px] text-[#6D4548]">
                      Small corner flourishes &amp; petal accents are optional decorative layers separated from main floral artwork.
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {FLORAL_ILLUSTRATIONS.filter(
                        (ill) =>
                          ill.category === 'decorative' || ill.category === 'petals_overlays'
                      ).map((orn) => (
                        <button
                          key={orn.id}
                          type="button"
                          onClick={() => {
                            const layer = createDefaultLayer({
                              type: 'decorative',
                              assetId: orn.id,
                              title: orn.title,
                              widthPct: 24,
                              x: 82,
                              y: 78,
                              zDepth: 'above_text',
                              tone: 'crimson',
                            });
                            handleAddSlideLayer(layer);
                            triggerNotification(`Added ornament "${orn.title}" to Slide ${activeSlide}`);
                          }}
                          className="p-2 rounded border border-[#D9C2B6] bg-white hover:border-[#5D1F28] text-left flex flex-col gap-1.5 cursor-pointer"
                        >
                          <div className="w-full h-14 bg-[#FAF6F0] rounded-xs flex items-center justify-center p-1">
                            <FloralIllustrationGraphic
                              id={orn.id}
                              tone="crimson"
                              className="h-full w-auto"
                            />
                          </div>
                          <span className="text-[11px] font-semibold text-[#5D1F28] truncate">
                            {orn.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {/* TAB 5: 13 STUDIO FONTS & SPECIMEN */}
                {assetTab === 'typography' && (
                <section className="flex flex-col gap-3">
                  <span className="font-serif font-semibold text-[#5D1F28] text-base flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#C46D53]" />
                    Thirteen Studio Fonts &amp; Live Specimen
                  </span>

                  {/* Live Typography Preview Specimen */}
                  <div
                    className="p-4 rounded border flex flex-col gap-1.5"
                    style={{
                      backgroundColor: brandColors.primarySurface,
                      borderColor: brandColors.metallicAccent,
                    }}
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#6D4548]">
                      Live Type Preview
                    </span>
                    <p
                      style={{
                        fontFamily: resolveFontCss(preferences.serifFont),
                        fontWeight: preferences.headingWeight,
                        fontStyle: preferences.headingItalic ? 'italic' : 'normal',
                        textTransform: preferences.headingUppercase ? 'uppercase' : 'none',
                        letterSpacing: `${preferences.letterSpacingEm}em`,
                        lineHeight: preferences.lineHeight,
                        fontSize: '24px',
                        color: brandColors.deepAccent,
                      }}
                    >
                      {carouselData.slide1.headline}
                    </p>
                    <p
                      style={{
                        fontFamily: resolveFontCss(preferences.sansFont),
                        fontWeight: preferences.bodyWeight,
                        fontSize: '12px',
                        color: brandColors.inkPrimary,
                      }}
                    >
                      {carouselData.slide1.subheading}
                    </p>
                  </div>

                  {/* A-K Ready-Made Font Pairings */}
                  <div className="flex flex-col gap-1.5">
                    {TYPOGRAPHY_PRESETS.map((tp) => {
                      const active = preferences.typographyPresetId === tp.id;
                      return (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() => applyTypographyPreset(tp)}
                          className={`p-2 rounded border text-left cursor-pointer ${
                            active
                              ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                              : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                          }`}
                        >
                          <span className="font-semibold text-[#5D1F28] block">{tp.name}</span>
                          <span className="text-[10px] text-[#6D4548]">{tp.description}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Family, Weight, Italic, Caps, Spacing Controls */}
                  <div className="bg-[#FAF6F0] p-3 rounded border border-[#D9C2B6] flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                          Heading Font
                        </label>
                        <select
                          className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                          value={preferences.serifFont}
                          onChange={(e) => {
                            const nextFont = e.target.value as SerifFontType;
                            const meta = STUDIO_FONT_FAMILIES.find((f) => f.id === nextFont);
                            setPreferences((p) => ({
                              ...p,
                              serifFont: nextFont,
                              headingWeight: meta?.weights.includes(p.headingWeight)
                                ? p.headingWeight
                                : meta?.weights[meta.weights.length - 1] || 600,
                              headingItalic: meta?.supportsItalic ? p.headingItalic : false,
                            }));
                          }}
                        >
                          <option value="timesnewroman">Times New Roman</option>
                          <option value="cormorant">Cormorant Garamond</option>
                          <option value="playfair">Playfair Display</option>
                          <option value="bodoni">Bodoni Moda</option>
                          <option value="cinzel">Cinzel (Engraved)</option>
                          <option value="fraunces">Fraunces (Soft Serif)</option>
                          <option value="italiana">Italiana (Runway)</option>
                          <option value="lora">Lora (Poetic Serif)</option>
                          <option value="baskerville">Libre Baskerville</option>
                          <option value="manrope">Manrope Bold/ExtraBold</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                          Body Font
                        </label>
                        <select
                          className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                          value={preferences.sansFont}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              sansFont: e.target.value as SansFontType,
                            }))
                          }
                        >
                          <option value="timesnewroman">Times New Roman</option>
                          <option value="dmsans">DM Sans</option>
                          <option value="manrope">Manrope</option>
                          <option value="jakarta">Plus Jakarta Sans</option>
                          <option value="outfit">Outfit</option>
                          <option value="cormorant">Cormorant Garamond</option>
                          <option value="lora">Lora</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                          Heading Weight
                        </label>
                        <select
                          className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                          value={preferences.headingWeight}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              headingWeight: parseInt(e.target.value, 10),
                            }))
                          }
                        >
                          {headingFontMeta.weights.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-[#5D1F28] mb-1">
                          Script Accent
                        </label>
                        <select
                          className="w-full p-1.5 bg-white border border-[#D9C2B6] rounded"
                          value={preferences.scriptFont}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              scriptFont: e.target.value as ScriptFontType,
                            }))
                          }
                        >
                          <option value="greatvibes">Great Vibes</option>
                          <option value="allura">Allura</option>
                          <option value="pinyon">Pinyon Script</option>
                          <option value="alexbrush">Alex Brush</option>
                          <option value="sacramento">Sacramento</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!headingFontMeta.supportsItalic}
                          checked={Boolean(preferences.headingItalic)}
                          onChange={(e) =>
                            setPreferences((p) => ({ ...p, headingItalic: e.target.checked }))
                          }
                          className="accent-[#5D1F28]"
                        />
                        <span>Italic Heading</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(preferences.headingUppercase)}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              headingUppercase: e.target.checked,
                            }))
                          }
                          className="accent-[#5D1F28]"
                        />
                        <span>Uppercase</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] text-[#6D4548]">
                          Tracking ({(preferences.letterSpacingEm ?? 0).toFixed(2)}em)
                        </span>
                        <input
                          type="range"
                          min={-0.04}
                          max={0.2}
                          step={0.01}
                          value={preferences.letterSpacingEm ?? 0}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              letterSpacingEm: parseFloat(e.target.value),
                            }))
                          }
                          className="w-full accent-[#5D1F28]"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-[#6D4548]">
                          Line Height ({(preferences.lineHeight ?? 1.08).toFixed(2)})
                        </span>
                        <input
                          type="range"
                          min={0.88}
                          max={1.35}
                          step={0.02}
                          value={preferences.lineHeight ?? 1.08}
                          onChange={(e) =>
                            setPreferences((p) => ({
                              ...p,
                              lineHeight: parseFloat(e.target.value),
                            }))
                          }
                          className="w-full accent-[#5D1F28]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-semibold text-[#5D1F28]">
                        Logo Visibility Across Slides
                      </span>
                      <div className="grid grid-cols-4 gap-1">
                        {(
                          [
                            { id: 'cover_only', label: 'Slide 1' },
                            { id: 'cover_and_closing', label: '1 & 6' },
                            { id: 'none', label: 'None' },
                            { id: 'all_slides', label: 'All 1–7' },
                          ] as { id: LogoPlacementScope; label: string }[]
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setPreferences((p) => ({ ...p, logoPlacement: opt.id }))
                            }
                            className={`py-1 px-1 rounded text-[9.5px] font-semibold cursor-pointer ${
                              (preferences.logoPlacement ?? 'cover_only') === opt.id
                                ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                : 'bg-white text-[#5D1F28] border border-[#D9C2B6]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] text-[#6D4548]">
                        Top PNG Logo Height ({(preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw).toFixed(1)}cqw)
                      </span>
                      <input
                        type="range"
                        min={LOGO_GUIDELINES.minHeightCqw}
                        max={LOGO_GUIDELINES.maxHeightCqw}
                        step={0.5}
                        value={preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw}
                        onChange={(e) =>
                          setPreferences((p) => ({
                            ...p,
                            logoHeightCqw: parseFloat(e.target.value),
                          }))
                        }
                        className="w-full accent-[#5D1F28]"
                      />
                    </div>
                  </div>
                </section>
                )}
              </div>
            )}
          </aside>

          {/* CENTER WORKSPACE: BRAND BAR, STAGE TOOLBAR & LIVE SLIDE STAGE */}
          <main
            className={`${
              mobilePane === 'stage' ? 'flex' : 'hidden lg:flex'
            } flex-1 min-h-0 flex-col items-center justify-between p-3.5 sm:p-5 md:p-6 bg-[#F4EDE3] overflow-y-auto relative pb-24 lg:pb-6`}
          >
            {/* Compact Always-Visible Brand Identity Ribbon + 1-Click Theme A / Theme B Switcher */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-2 px-3 py-2 mb-2.5 rounded-md bg-white/90 border border-[#D9C2B6]">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceMode('brand');
                    setMobilePane('controls');
                  }}
                  className="flex items-center gap-2 min-w-0 text-left cursor-pointer group"
                >
                  {trimmedLogoUrl ? (
                    <img
                      src={trimmedLogoUrl}
                      alt={BRAND_INFO.name}
                      className="h-7 w-auto object-contain shrink-0"
                    />
                  ) : (
                    <GvMonogram colors={brandColors} sizeCqw={6} className="w-6 h-6 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-[#5D1F28] block truncate group-hover:underline">
                      {activePreset?.name || 'Custom Composition'}
                    </span>
                    <span className="text-[10px] text-[#6D4548] block truncate">
                      {carouselData.slide1.footer || '@gvfloral'} · {headingFontMeta.name}
                    </span>
                  </div>
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                <div className="flex items-center flex-wrap bg-[#FAF6F0] rounded p-0.5 border border-[#D9C2B6] gap-0.5">
                  {THEMES_LIST.map((theme) => {
                    const active = preferences.themeId === theme.id;
                    const shortMap: Record<TemplateThemeId, string> = {
                      crimson_velvet_noir: 'Velvet Noir',
                      champagne_bordeaux: 'Bordeaux',
                      emerald_atelier: 'Emerald',
                      valentine_atelier: 'Postage',
                      tuscan_terracotta: 'Terracotta',
                      tuscan_sunset: 'Sunset',
                    };
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => applyTemplateTheme(theme)}
                        className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer whitespace-nowrap transition-all flex items-center gap-1 ${
                          active
                            ? 'bg-[#5D1F28] text-[#FAF6F0]'
                            : 'text-[#5D1F28] hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full border border-white/50 shrink-0"
                          style={{ backgroundColor: theme.colors.deepAccent }}
                        />
                        <span>{shortMap[theme.id] || theme.name}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceMode('brand');
                    setMobilePane('controls');
                  }}
                  className="hidden sm:inline-flex px-2.5 py-1 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[11px] font-semibold text-[#5D1F28] hover:border-[#5D1F28] cursor-pointer whitespace-nowrap"
                >
                  Brand Identity
                </button>
              </div>
            </div>

            {/* Stage Creative & High-Quality Multi-Format Export Toolbar */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b border-[#D9C2B6]">
              <div className="flex items-center gap-1.5 flex-wrap">
                <div className="flex items-center bg-white rounded p-0.5 border border-[#D9C2B6]">
                  {(
                    [
                      { id: '4:5', label: '4:5' },
                      { id: '9:16', label: '9:16' },
                      { id: '1:1', label: '1:1' },
                    ] as { id: SlideAspectRatio; label: string }[]
                  ).map((fmt) => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        setAspectRatio(fmt.id);
                        triggerNotification(`Switched format to ${fmt.label}`);
                      }}
                      className={`px-2 py-1 text-xs font-semibold rounded whitespace-nowrap cursor-pointer ${
                        aspectRatio === fmt.id
                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                          : 'text-[#6D4548] hover:text-[#5D1F28]'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowTextureModal(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B8965A]" />
                  Textures
                </button>

                <button
                  type="button"
                  onClick={() => setShowCollectionModal(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5 text-[#C46D53]" />
                  Collections &amp; Presets
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceMode('covers');
                    setMobilePane('controls');
                  }}
                  className="lg:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <Layout className="w-3.5 h-3.5 text-[#5D1F28]" />
                  Layouts
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceMode('assets_type');
                    setAssetTab('layers');
                    setMobilePane('controls');
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-[#5D1F28]" />
                  Mixed-Media ({activeSlideLayers.length})
                </button>
              </div>

              {/* Ultra-Sharp Multi-Format Exporter (JPEG 98%, PNG 2x SSAA, WebP 96%) */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <div className="flex items-center bg-white rounded p-0.5 border border-[#D9C2B6]">
                  {(
                    [
                      { id: 'jpeg', label: 'JPEG' },
                      { id: 'png', label: 'PNG' },
                      { id: 'webp', label: 'WebP' },
                    ] as { id: Exclude<ExportImageFormat, 'pdf'>; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setExportFormat(f.id)}
                      className={`px-2 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                        exportFormat === f.id
                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                          : 'text-[#6D4548] hover:text-[#5D1F28]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  data-export-single-btn="true"
                  onClick={() => handleExportSingleImage(activeSlide, exportFormat)}
                  disabled={isExporting}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white border border-[#5D1F28] text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  {exportFormat.toUpperCase()} S{activeSlide}
                </button>
                <button
                  type="button"
                  data-export-zip-btn="true"
                  onClick={() => handleExportAllAsZip(exportFormat)}
                  disabled={isExporting}
                  className="flex items-center gap-1.5 bg-[#5D1F28] border border-[#5D1F28] text-[#FAF6F0] px-2.5 py-1.5 rounded text-xs font-semibold hover:bg-[#48151E] cursor-pointer disabled:opacity-50"
                >
                  <Archive className="w-3.5 h-3.5" />
                  ZIP ({slideCount})
                </button>
                <button
                  type="button"
                  data-export-all-btn="true"
                  onClick={() => handleExportAllImages(exportFormat)}
                  disabled={isExporting}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white border border-[#D9C2B6] text-[#5D1F28] text-xs font-semibold hover:border-[#5D1F28] cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  All {exportFormat.toUpperCase()}s ({slideCount})
                </button>
              </div>
            </div>

            {/* Slide Switcher, Per-Slide Logo Selector & View Mode Controls */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-2.5 mb-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                {slideIndices.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setActiveSlide(num)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                      activeSlide === num
                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                        : 'bg-white text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                    }`}
                  >
                    Slide {num}
                  </button>
                ))}
              </div>

              {/* Compact Quick Switcher to change logo on active slide */}
              <div className="flex items-center gap-1 bg-white rounded p-0.5 border border-[#D9C2B6]">
                <span className="px-1.5 text-[10px] font-semibold text-[#6D4548]">
                  S{activeSlide} Logo:
                </span>
                {BRAND_LOGO_OPTIONS.map((opt) => {
                  const activeLogoOnSlide =
                    preferences.slideLogos?.[activeSlide] || resolveActiveLogoId(brandAssets);
                  const isActive = activeLogoOnSlide === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectSlideLogo(activeSlide, opt.id)}
                      className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold cursor-pointer transition-all ${
                        isActive
                          ? 'bg-[#5D1F28] text-[#FAF6F0]'
                          : 'text-[#5D1F28] hover:bg-[#FAF6F0]'
                      }`}
                      title={`Switch Slide ${activeSlide} logo to ${opt.name}`}
                    >
                      <img
                        src={processedLogos[opt.id] || opt.url}
                        alt=""
                        className="w-3.5 h-3.5 object-contain rounded-xs bg-[#FAF6F0]"
                      />
                      <span>
                        {opt.id === 'grace_bouquet'
                          ? 'Grace'
                          : opt.id === 'wreath_main'
                          ? 'Wreath'
                          : 'Lily'}
                      </span>
                    </button>
                  );
                })}
                {brandAssets.customLogoUrl && (
                  <button
                    type="button"
                    onClick={() => handleSelectSlideLogo(activeSlide, 'custom')}
                    className={`px-2 py-1 rounded text-[10px] font-semibold cursor-pointer ${
                      (preferences.slideLogos?.[activeSlide] || resolveActiveLogoId(brandAssets)) ===
                      'custom'
                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                        : 'text-[#5D1F28] hover:bg-[#FAF6F0]'
                    }`}
                  >
                    Custom
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white rounded p-0.5 border border-[#D9C2B6]">
                  <button
                    type="button"
                    onClick={() => setViewMode('editor')}
                    title="Stage Editor"
                    className={`p-1.5 rounded cursor-pointer ${
                      viewMode === 'editor' ? 'bg-[#FAF6F0] text-[#5D1F28]' : 'text-[#6D4548]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('instagram')}
                    title="Instagram Feed View"
                    className={`p-1.5 rounded cursor-pointer ${
                      viewMode === 'instagram'
                        ? 'bg-[#FAF6F0] text-[#5D1F28]'
                        : 'text-[#6D4548]'
                    }`}
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    title="Grid Overview"
                    className={`p-1.5 rounded cursor-pointer ${
                      viewMode === 'grid' ? 'bg-[#FAF6F0] text-[#5D1F28]' : 'text-[#6D4548]'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileFramePreview(!mobileFramePreview)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-medium cursor-pointer ${
                    mobileFramePreview
                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                      : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Mobile
                </button>
              </div>
            </div>

            {viewMode === 'editor' && (
              <div
                className="flex-1 w-full flex flex-col items-center justify-center my-2"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setSelectedLayerId(null);
                }}
              >
                <div
                  className={`w-full mx-auto transition-all duration-300 ${
                    mobileFramePreview ? 'max-w-[340px]' : stageAspectClass
                  }`}
                >
                  <SlideRenderer
                    slideId={activeSlide}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    brandAssets={brandAssets}
                    aspectRatio={aspectRatio}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                    onMoveLayer={handleMoveLayerPosition}
                    onRequestUploadLogo={() => logoInputRef.current?.click()}
                  />
                </div>
                <div className="mt-3 text-xs font-medium text-[#6D4548]">
                  Slide {activeSlide} of {slideCount} · {SLIDE_TITLES[activeSlide]} · {aspectRatio}
                  {` · ${LAYOUT_ARCHETYPE_LABELS[preferences.slideLayouts?.[activeSlide] || preferences.layoutArchetype]?.name}`}
                </div>
              </div>
            )}

            {viewMode === 'instagram' && (
              <div className="w-full max-w-[400px] bg-white rounded-xl border border-[#D9C2B6] shadow-md overflow-hidden my-auto">
                <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FAF6F0] border border-[#D9C2B6] flex items-center justify-center p-0.5">
                      <GvMonogram colors={brandColors} sizeCqw={6} className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-semibold text-xs block text-gray-900">
                        {(carouselData.slide1.footer || '@gvfloral').replace(/^@/, '')}
                      </span>
                      <span className="text-[10px] text-gray-500 block">Grace &amp; Vine Floral</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#5D1F28]">
                    <SocialPlatformIcon platform="instagram" className="w-3.5 h-3.5" />
                    <span className="text-xs font-mono text-gray-500">
                      {activeSlide}/{slideCount}
                    </span>
                  </div>
                </div>
                <SlideRenderer
                  slideId={activeSlide}
                  data={carouselData}
                  preferences={preferences}
                  colors={brandColors}
                  brandAssets={brandAssets}
                  aspectRatio={aspectRatio === '9:16' ? '4:5' : aspectRatio}
                  onRequestUploadLogo={() => logoInputRef.current?.click()}
                  className="rounded-none shadow-none"
                />
                <div className="p-4 text-xs text-gray-800 space-y-2">
                  <div className="flex items-center justify-between text-[#5D1F28] pb-1 border-b border-gray-100">
                    <div className="flex items-center gap-2.5">
                      <SocialPlatformIcon platform="instagram" className="w-4 h-4" />
                      <SocialPlatformIcon platform="tiktok" className="w-4 h-4" />
                      <SocialPlatformIcon platform="pinterest" className="w-4 h-4" />
                      <SocialPlatformIcon platform="facebook" className="w-4 h-4" />
                    </div>
                    <SocialPlatformIcon platform="whatsapp" className="w-4 h-4 text-[#C46D53]" />
                  </div>
                  <p>
                    <span className="font-semibold mr-1.5">
                      {(carouselData.slide1.footer || '@gvfloral').replace(/^@/, '')}
                    </span>
                    {carouselData.slide1.headline}
                    {carouselData.slide1.subHeadline
                      ? ` — ${carouselData.slide1.subHeadline}`
                      : ''}
                    . {carouselData.slide1.subheading} ({carouselData.slide1.preOrderStart})
                  </p>
                </div>
              </div>
            )}

            {viewMode === 'grid' && (
              <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 py-4">
                {slideIndices.map((num) => (
                  <div key={num} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#5D1F28]">
                      <span>
                        Slide {num} · {SLIDE_TITLES[num]}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSlide(num);
                          setViewMode('editor');
                        }}
                        className="text-[11px] text-[#C46D53] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <SlideRenderer
                      slideId={num}
                      data={carouselData}
                      preferences={preferences}
                      colors={brandColors}
                      brandAssets={brandAssets}
                      aspectRatio={aspectRatio}
                      onRequestUploadLogo={() => logoInputRef.current?.click()}
                    />
                  </div>
                ))}
              </div>
            )}
          </main>

          {/* RIGHT COMPANION 2.0 DRAWER (Responsive: Mobile single-pane when mobilePane==='social', Desktop drawer when showCompanionDrawer) */}
          {(showCompanionDrawer || mobilePane === 'social') && (
            <aside
              className={`${
                mobilePane === 'social' ? 'flex' : 'hidden'
              } ${showCompanionDrawer ? 'lg:flex' : 'lg:hidden'} w-full lg:w-[370px] bg-white border-l border-[#D9C2B6] p-4 lg:p-5 flex-1 lg:flex-none lg:h-full overflow-y-auto flex-col shrink-0 pb-24 lg:pb-6`}
            >
              <div className="lg:hidden flex items-center justify-between pb-3 mb-3 border-b border-[#D9C2B6]">
                <span className="font-serif font-semibold text-base text-[#5D1F28]">
                  Social Media Companion 2.0
                </span>
                <button
                  type="button"
                  onClick={() => setMobilePane('stage')}
                  className="px-3 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                >
                  Back to Stage
                </button>
              </div>
              <SocialMediaCompanionSuite
                carouselData={carouselData}
                preferences={preferences}
                brandColors={brandColors}
                brandAssets={brandAssets}
                activePreset={activePreset}
                currentSlideId={activeSlide}
                slideCount={slideCount}
                onSelectSlide={setActiveSlide}
                triggerNotification={triggerNotification}
                aspectRatio={aspectRatio}
                onRequestUploadLogo={() => logoInputRef.current?.click()}
              />
            </aside>
          )}
        </div>
      )}

      {/* Mobile Fixed Bottom Thumb Navigation Bar (64px + 56px top bar = 120px <= 15% cap) */}
      <nav
        aria-label="Mobile Studio Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-[#FAF6F0]/95 backdrop-blur-md border-t border-[#D9C2B6] grid grid-cols-5 items-center px-1 z-40"
      >
        {(
          [
            {
              id: 'stage',
              label: 'Stage',
              icon: Eye,
              active: workspaceMode !== 'motion' && mobilePane === 'stage',
              onClick: () => {
                if (workspaceMode === 'motion') setWorkspaceMode('carousel');
                setMobilePane('stage');
              },
            },
            {
              id: 'brand',
              label: 'Brand',
              icon: Award,
              active: workspaceMode === 'brand' && mobilePane === 'controls',
              onClick: () => {
                setWorkspaceMode('brand');
                setMobilePane('controls');
              },
            },
            {
              id: 'slides',
              label: 'Slides',
              icon: Wand2,
              active:
                (workspaceMode === 'carousel' || workspaceMode === 'covers') &&
                mobilePane === 'controls',
              onClick: () => {
                if (workspaceMode !== 'carousel' && workspaceMode !== 'covers') {
                  setWorkspaceMode('carousel');
                }
                setMobilePane('controls');
              },
            },
            {
              id: 'vector',
              label: 'Flowers',
              icon: Layers,
              active: workspaceMode === 'assets_type' && mobilePane === 'controls',
              onClick: () => {
                setWorkspaceMode('assets_type');
                setMobilePane('controls');
              },
            },
            {
              id: 'motion',
              label: 'Motion',
              icon: Film,
              active: workspaceMode === 'motion',
              onClick: () => {
                setWorkspaceMode('motion');
              },
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded mx-0.5 text-[10px] font-semibold cursor-pointer transition-colors ${
                item.active
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#5D1F28]/75 hover:text-[#5D1F28]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Offscreen High-Resolution Export Canvas */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-10000px',
          top: '0px',
          pointerEvents: 'none',
          opacity: isExporting ? 1 : 0,
        }}
      >
        <div id="high-res-capture-node">
          <SlideRenderer
            slideId={exportSlideId}
            data={carouselData}
            preferences={preferences}
            colors={brandColors}
            brandAssets={brandAssets}
            aspectRatio={aspectRatio}
            isHighRes
          />
        </div>
      </div>

      {/* Texture Studio Modal */}
      {showTextureModal && (
        <TextureStudio
          colors={brandColors}
          activeSlide={activeSlide}
          globalTexture={
            preferences.textureLayer || {
              textureId: preferences.activeTextureId || 'none',
              visible: Boolean(preferences.activeTextureId),
              opacity: preferences.textureOpacity || 45,
              scale: 100,
              posX: 50,
              posY: 50,
              blendMode: 'multiply',
            }
          }
          perSlideTexture={preferences.slideTextures?.[activeSlide]}
          onUpdateTexture={handleUpdateTexture}
          onRemoveTexture={handleRemoveTexture}
          onClose={() => setShowTextureModal(false)}
        />
      )}

      {/* Campaign Collections & Art Direction Modal */}
      {showCollectionModal && (
        <CampaignCollectionsModal
          colors={brandColors}
          activeSlide={activeSlide}
          canRevert={Boolean(visualSnapshot)}
          onApplyCollection={handleApplyCampaignCollection}
          onApplyArtDirection={handleApplyArtDirection}
          onRevertVisualState={handleRevertVisualState}
          onClose={() => setShowCollectionModal(false)}
        />
      )}

      {/* Logo Mockup & Merch Studio Modal */}
      {showMockupStudio && (
        <LogoMockupStudio
          brandAssets={brandAssets}
          brandColors={brandColors}
          triggerNotification={triggerNotification}
          onClose={() => setShowMockupStudio(false)}
        />
      )}

      {/* Logo Personal Downloads & Brand Palette Modal */}
      {showLogoPaletteModal && (
        <LogoPaletteStudio
          logoSrc={trimmedLogoUrl || brandAssets.masterLogoUrl || MAIN_GRACE_BOUQUET_LOGO_PATH}
          logoName={
            resolveActiveLogoId(brandAssets) === 'grace_bouquet'
              ? 'Grace & Vine Main'
              : resolveActiveLogoId(brandAssets) === 'wreath_main'
              ? 'Peony Wreath'
              : resolveActiveLogoId(brandAssets) === 'lily_classic'
              ? 'Lily Crest Classic'
              : brandAssets.customLogoName || 'Custom Logo'
          }
          brandColors={brandColors}
          triggerNotification={triggerNotification}
          isModal={true}
          onClose={() => setShowLogoPaletteModal(false)}
        />
      )}

      {/* Export Progress Overlay */}
      {isExporting && (
        <div className="fixed inset-0 bg-[#2E0E14]/65 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-[#FAF6F0] border border-[#B8965A] rounded-md px-6 py-5 max-w-sm w-full text-center shadow-xl">
            <h3 className="font-serif text-xl font-semibold text-[#5D1F28]">
              Preparing Studio Export
            </h3>
            <p className="text-xs text-[#6D4548] mt-1.5">{exportProgress}</p>
          </div>
        </div>
      )}

      {/* 30-Second Export Ready Banner & Interactive In-App Viewer Modal */}
      <ExportViewerModal triggerNotification={triggerNotification} />

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-44 sm:bottom-36 lg:bottom-28 right-4 lg:right-6 bg-[#5D1F28] text-[#FAF6F0] px-4 py-2.5 rounded-md shadow-lg text-xs font-medium z-40 border border-[#B8965A]">
          {notification}
        </div>
      )}
    </div>
  );
}
