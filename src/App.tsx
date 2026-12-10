import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Download,
  Film,
  Home,
  Image as ImageIcon,
  LayoutGrid,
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
  LayoutArchetypeId,
  PhotoPlacement,
  SlideAspectRatio,
  StylePreferences,
  TemplateThemeId,
  TextureLayerConfig,
  TypographyPresetId,
} from './types';
import {
  BRAND_INFO,
  BRAND_LOGO_OPTIONS,
  DEFAULT_STYLE_PREFERENCES,
  MAIN_GRACE_BOUQUET_LOGO_PATH,
  MAIN_WREATH_LOGO_PATH,
  SECONDARY_LILY_LOGO_PATH,
  getThemeById,
  loadBrandAssets,
  resolveLogoOptionUrl,
  resolveSlideLogoUrl,
  resolveThemeId,
  resolveTypographyPreset,
  saveBrandAssets,
} from './brand/brandSystem';
import {
  DEFAULT_BRAND_COLORS,
  DEFAULT_CAROUSEL_DATA,
  VALENTINES_PRESETS,
} from './constants';
import { LAYOUT_ARCHETYPE_LABELS } from './data/curatedTemplates';
import { GvMonogram } from './components/BrandIdentity';
import { SlideRenderer } from './components/SlideRenderer';
import { TextureStudio } from './components/TextureStudio';
import { ExportViewerModal } from './components/ExportViewerModal';
import { HomeWorkspace } from './components/HomeWorkspace';
import { CreateInspectorTab, CreateWorkspace } from './components/CreateWorkspace';
import { DesignLibraryWorkspace } from './components/DesignLibraryWorkspace';
import { BrandStudioWorkspace } from './components/BrandStudioWorkspace';
import { AssetLibraryWorkspace } from './components/AssetLibraryWorkspace';
import { CampaignStudioWorkspace } from './components/CampaignStudioWorkspace';
import { ExportsWorkspace } from './components/ExportsWorkspace';
import { processTransparentLogo } from './utils/logoProcessor';
import {
  CapturedSlideResult,
  buildAndDownloadSlidesZip,
  captureCrispSlideDataUrl,
  downloadBlobAsFile,
} from './utils/slideExporter';
import {
  getExportVaultSnapshot,
  subscribeExportVault,
} from './utils/exportVault';

export type AtelierSection =
  | 'home'
  | 'create'
  | 'library'
  | 'brand'
  | 'assets'
  | 'campaign'
  | 'exports';

interface StudioSnapshot {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
}

const MAX_HISTORY_DEPTH = 30;

export default function App() {
  const [carouselData, setCarouselData] = useState<CarouselData>(DEFAULT_CAROUSEL_DATA);
  const [brandColors, setBrandColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  const [preferences, setPreferences] = useState<StylePreferences>(DEFAULT_STYLE_PREFERENCES);
  const [brandAssets, setBrandAssets] = useState<BrandAssetsState>(() => loadBrandAssets());
  const [activePreset, setActivePreset] = useState<CampaignPreset | null>(VALENTINES_PRESETS[0]);
  const [visualSnapshot, setVisualSnapshot] = useState<StudioSnapshot | null>(null);

  const [section, setSection] = useState<AtelierSection>('home');
  const [activeSlide, setActiveSlide] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [aspectRatio, setAspectRatio] = useState<SlideAspectRatio>('4:5');
  const [inspectorTab, setInspectorTab] = useState<CreateInspectorTab>('design');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [exportFormat, setExportFormat] = useState<Exclude<ExportImageFormat, 'pdf'>>('jpeg');

  const [trimmedLogoUrl, setTrimmedLogoUrl] = useState<string | null>(brandAssets.masterLogoUrl);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSlideId, setExportSlideId] = useState<number>(1);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);
  const [showTextureModal, setShowTextureModal] = useState<boolean>(false);
  const [exportVaultCount, setExportVaultCount] = useState<number>(
    () => getExportVaultSnapshot().items.length
  );

  // Undo / Redo History Tracking
  const [undoStack, setUndoStack] = useState<StudioSnapshot[]>([]);
  const [redoStack, setRedoStack] = useState<StudioSnapshot[]>([]);
  const lastSnapshotRef = useRef<StudioSnapshot>({
    carouselData: DEFAULT_CAROUSEL_DATA,
    preferences: DEFAULT_STYLE_PREFERENCES,
    brandColors: DEFAULT_BRAND_COLORS,
  });
  const isReplayingHistoryRef = useRef<boolean>(false);
  const serializedCurrentRef = useRef<string>(
    JSON.stringify({
      carouselData: DEFAULT_CAROUSEL_DATA,
      preferences: DEFAULT_STYLE_PREFERENCES,
      brandColors: DEFAULT_BRAND_COLORS,
    })
  );

  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveBrandAssets(brandAssets);
  }, [brandAssets]);

  useEffect(() => {
    let active = true;
    const raw = brandAssets.masterLogoUrl;
    if (!raw) {
      setTrimmedLogoUrl(null);
      return;
    }
    setTrimmedLogoUrl(raw);
    processTransparentLogo(raw)
      .then((clean) => {
        if (active && clean) setTrimmedLogoUrl(clean);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [brandAssets.masterLogoUrl]);

  useEffect(() => {
    const updateCount = () => setExportVaultCount(getExportVaultSnapshot().items.length);
    updateCount();
    return subscribeExportVault(updateCount);
  }, []);

  // Debounced history recorder for clean Undo / Redo across edits
  useEffect(() => {
    if (isReplayingHistoryRef.current) {
      isReplayingHistoryRef.current = false;
      const serialized = JSON.stringify({ carouselData, preferences, brandColors });
      serializedCurrentRef.current = serialized;
      lastSnapshotRef.current = {
        carouselData: structuredClone(carouselData),
        preferences: structuredClone(preferences),
        brandColors: { ...brandColors },
      };
      return;
    }

    const serialized = JSON.stringify({ carouselData, preferences, brandColors });
    if (serialized === serializedCurrentRef.current) return;

    const timer = window.setTimeout(() => {
      const previous = lastSnapshotRef.current;
      setUndoStack((prev) => [...prev.slice(-(MAX_HISTORY_DEPTH - 1)), previous]);
      setRedoStack([]);
      lastSnapshotRef.current = {
        carouselData: structuredClone(carouselData),
        preferences: structuredClone(preferences),
        brandColors: { ...brandColors },
      };
      serializedCurrentRef.current = serialized;
    }, 320);

    return () => window.clearTimeout(timer);
  }, [carouselData, preferences, brandColors]);

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    const currentSnapshot: StudioSnapshot = {
      carouselData: structuredClone(carouselData),
      preferences: structuredClone(preferences),
      brandColors: { ...brandColors },
    };
    isReplayingHistoryRef.current = true;
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev.slice(-(MAX_HISTORY_DEPTH - 1)), currentSnapshot]);
    setCarouselData(previous.carouselData);
    setPreferences(previous.preferences);
    setBrandColors(previous.brandColors);
    triggerNotification('Undid previous change');
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    const currentSnapshot: StudioSnapshot = {
      carouselData: structuredClone(carouselData),
      preferences: structuredClone(preferences),
      brandColors: { ...brandColors },
    };
    isReplayingHistoryRef.current = true;
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev.slice(-(MAX_HISTORY_DEPTH - 1)), currentSnapshot]);
    setCarouselData(next.carouselData);
    setPreferences(next.preferences);
    setBrandColors(next.brandColors);
    triggerNotification('Restored change');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    window.setTimeout(() => setNotification(null), 3200);
  };

  const activeTheme = getThemeById(preferences.themeId);
  const slideCount: 5 | 7 = preferences.carouselSlideCount === 5 ? 5 : 7;

  const captureVisualSnapshot = () => {
    setVisualSnapshot({
      carouselData: structuredClone(carouselData),
      preferences: structuredClone(preferences),
      brandColors: { ...brandColors },
    });
  };

  const handleRevertPreviousDesign = () => {
    if (!visualSnapshot) return;
    setCarouselData(visualSnapshot.carouselData);
    setPreferences(visualSnapshot.preferences);
    setBrandColors(visualSnapshot.brandColors);
    setVisualSnapshot(null);
    triggerNotification('Restored previous design state');
  };

  // Theme & Typography Handlers
  const handleSelectTheme = (themeId: TemplateThemeId) => {
    const theme = getThemeById(resolveThemeId(themeId));
    setBrandColors(theme.colors);
    setPreferences((prev) => ({
      ...prev,
      themeId: theme.id,
    }));
    triggerNotification(`Applied ${theme.name} theme`);
  };

  const handleApplyTypographyPreset = (presetId: TypographyPresetId) => {
    const typo = resolveTypographyPreset(presetId);
    setPreferences((prev) => ({
      ...prev,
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
    }));
    triggerNotification(`Applied ${typo.name} typography`);
  };

  // Design Library Presets & Master Layouts
  const handleApplyPreset = (preset: CampaignPreset, preserveCustomPricing = true) => {
    captureVisualSnapshot();
    setActivePreset(preset);

    const hasPreorderMenu =
      Boolean(carouselData.isValentinesCampaign) ||
      Boolean(carouselData.slide2.roseTiers && carouselData.slide2.roseTiers.length > 0);

    const nextData: CarouselData =
      preserveCustomPricing && hasPreorderMenu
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

    const theme = getThemeById(resolveThemeId(preset.themeId));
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
        themeId: theme.id,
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
        pricingStyle: preset.pricingStyle || prev.pricingStyle || 'ledger_rows',
        numberingStyle: preset.numberingStyle || prev.numberingStyle || 'circled_seal',
        slidePhotos: updatedPhotos,
        slideIllustrations: cleanIlls,
        slideLayers: {},
      };
    });
    setSelectedLayerId(null);
    setActiveSlide(1);
    triggerNotification(`Applied "${preset.name}"`);
  };

  const handleApplyLayoutArchetype = (
    archetypeId: LayoutArchetypeId,
    applyAllSlides = true
  ) => {
    captureVisualSnapshot();
    if (applyAllSlides) {
      setPreferences((prev) => ({
        ...prev,
        layoutArchetype: archetypeId,
        slideLayouts: undefined,
      }));
      triggerNotification(
        `Applied ${LAYOUT_ARCHETYPE_LABELS[archetypeId]?.name || archetypeId} across all slides`
      );
    } else {
      setPreferences((prev) => ({
        ...prev,
        slideLayouts: {
          ...(prev.slideLayouts || {}),
          [activeSlide]: archetypeId,
        },
      }));
      triggerNotification(
        `Applied ${LAYOUT_ARCHETYPE_LABELS[archetypeId]?.name || archetypeId} to Slide ${activeSlide}`
      );
    }
  };

  const handleResetDefaults = () => {
    setVisualSnapshot(null);
    setAspectRatio('4:5');
    setActivePreset(VALENTINES_PRESETS[0]);
    setCarouselData(DEFAULT_CAROUSEL_DATA);
    setBrandColors(DEFAULT_BRAND_COLORS);
    setPreferences(DEFAULT_STYLE_PREFERENCES);
    setSelectedLayerId(null);
    setActiveSlide(1);
    triggerNotification("Restored clean Valentine's Day 2027 Studio Defaults");
  };

  // Logo Upload & Per-Slide Override Handlers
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
        triggerNotification(`Uploaded custom logo (${file.name})`);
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
    triggerNotification(`Applied ${option?.name || 'Custom Logo'}`);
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
    triggerNotification('All slides synced to master logo');
  };

  // Photography Handlers
  const handleUpdateSlidePhoto = (
    patch: Partial<PhotoPlacement>,
    scope: 'all' | 'current'
  ) => {
    setPreferences((prev) => {
      if (scope === 'all') {
        const nextPhotos: Record<number, PhotoPlacement> = { ...prev.slidePhotos };
        for (let i = 1; i <= 7; i++) {
          const existing = nextPhotos[i] || {
            photoId: 'roses_crimson_velvet',
            scale: 1,
            posX: 50,
            posY: 50,
          };
          nextPhotos[i] = { ...existing, ...patch };
        }
        return { ...prev, slidePhotos: nextPhotos };
      }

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

  const handleUploadCustomPhoto = (file: File, scope: 'all' | 'current') => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUpdateSlidePhoto(
          {
            photoId: 'custom',
            customDataUrl: reader.result,
            scale: 1,
            posX: 50,
            posY: 50,
          },
          scope
        );
        triggerNotification(
          scope === 'all'
            ? 'Applied uploaded photograph to all slides'
            : `Applied uploaded photograph to Slide ${activeSlide}`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  // Mixed-Media Canvas Layer Stack Handlers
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
      return {
        ...prev,
        slideLayers: {
          ...(prev.slideLayers || {}),
          [activeSlide]: existing.filter((l) => l.id !== id),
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
    triggerNotification(`Cleared layers on Slide ${activeSlide}`);
  };

  // Texture Controls (Global OR Current Slide)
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
        ? `Removed texture from Slide ${activeSlide}`
        : 'Removed campaign texture'
    );
  };

  // Footer Sync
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

  // High-Resolution Slide Capture & Export Engine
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
      setExportProgress(`Rendering crisp Slide ${slideNum} (${label})...`);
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
        setExportProgress(`Saving Slide ${i} of ${slideCount} (${label})...`);
        const { blob } = await captureSlideImage(i, fmt);
        const filename = `grace_and_vine_slide_${String(i).padStart(2, '0')}_${aspectRatio.replace(':', 'x')}.${getFileExt(fmt)}`;
        await downloadBlobAsFile(blob, filename);
        await new Promise((r) => setTimeout(r, 380));
      }
      triggerNotification(`Saved all ${slideCount} ${label} slides`);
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
        setExportProgress(`Packaging ZIP: Slide ${i} of ${slideCount} (${label})...`);
        const { blob } = await captureSlideImage(i, fmt);
        const filename = `grace_and_vine_slide_${String(i).padStart(2, '0')}_${aspectRatio.replace(':', 'x')}.${getFileExt(fmt)}`;
        entries.push({ filename, blob });
      }
      setExportProgress(`Building ZIP archive...`);
      const prefix = carouselData.isValentinesCampaign
        ? 'Grace_and_Vine_Valentines_Preorder_2027'
        : 'Grace_and_Vine_Carousel';
      const zipFilename = `${prefix}_${aspectRatio.replace(':', 'x')}_${label}s.zip`;
      await buildAndDownloadSlidesZip(entries, zipFilename);
      triggerNotification(`Downloaded ZIP (${slideCount} slides)`);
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
        setExportProgress(`Building PDF Lookbook: Slide ${i} of ${slideCount}...`);
        const { dataUrl } = await captureSlideImage(i, 'jpeg');
        if (i > 1) pdf.addPage([width, height], orientation);
        pdf.addImage(dataUrl, 'JPEG', 0, 0, width, height, undefined, 'NONE');
      }

      const filename = carouselData.isValentinesCampaign
        ? `Grace_and_Vine_Valentines_Preorder_2027_${aspectRatio.replace(':', 'x')}.pdf`
        : `Grace_and_Vine_Carousel_${aspectRatio.replace(':', 'x')}.pdf`;

      const pdfBlob = pdf.output('blob');
      await downloadBlobAsFile(pdfBlob, filename);
      triggerNotification(`Saved ${slideCount}-page PDF Lookbook`);
    } catch (err: any) {
      triggerNotification(`PDF export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const navItems: {
    id: AtelierSection;
    label: string;
    mobileLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
    { id: 'create', label: 'Create', mobileLabel: 'Create', icon: Wand2 },
    { id: 'library', label: 'Design Library', mobileLabel: 'Designs', icon: LayoutGrid },
    { id: 'brand', label: 'Brand Studio', mobileLabel: 'Brand', icon: Award },
    { id: 'assets', label: 'Asset Library', mobileLabel: 'Assets', icon: ImageIcon },
    { id: 'campaign', label: 'Campaign Studio', mobileLabel: 'Motion', icon: Film },
    {
      id: 'exports',
      label: 'Exports',
      mobileLabel: 'Exports',
      icon: Download,
      badge: exportVaultCount > 0 ? exportVaultCount : undefined,
    },
  ];

  const activeTextureConfig: TextureLayerConfig =
    preferences.slideTextures?.[activeSlide] ||
    preferences.textureLayer || {
      textureId: 'none',
      visible: false,
      opacity: 45,
      scale: 100,
      posX: 50,
      posY: 50,
      blendMode: 'multiply',
    };

  return (
    <div
      id="main-studio-root"
      className="h-[100dvh] overflow-hidden bg-[#FAF6F0] text-[#361318] font-sans flex flex-col antialiased selection:bg-[#C46D53] selection:text-white"
    >
      {/* Hidden File Input for Logo Upload */}
      <input
        ref={logoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleUploadMasterLogo}
      />

      {/* Primary Top Bar Navigation */}
      <header className="border-b border-[#D9C2B6] bg-[#FAF6F0]/95 backdrop-blur-md px-3 sm:px-5 h-14 flex items-center justify-between gap-3 shrink-0 z-40">
        {/* Studio Brand Anchor */}
        <button
          type="button"
          onClick={() => setSection('home')}
          className="flex items-center gap-2.5 min-w-0 shrink-0 text-left cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-sm bg-white border border-[#D9C2B6] flex items-center justify-center overflow-hidden shrink-0 p-0.5 group-hover:border-[#5D1F28] transition-colors">
            {trimmedLogoUrl ? (
              <img
                src={trimmedLogoUrl}
                alt={BRAND_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            ) : (
              <GvMonogram colors={brandColors} sizeCqw={8} className="w-7 h-7" />
            )}
          </div>
          <div className="min-w-0">
            <div className="font-serif font-semibold text-[#5D1F28] text-sm sm:text-base leading-none whitespace-nowrap">
              {BRAND_INFO.name}
            </div>
            <div className="text-[10px] text-[#6D4548] mt-0.5 whitespace-nowrap hidden xl:block">
              Creative Atelier · {activeTheme.name}
            </div>
          </div>
        </button>

        {/* Unified 7-Section Desktop Navigation */}
        <nav
          aria-label="Primary Atelier Navigation"
          className="hidden lg:flex items-center gap-1 bg-[#F4EDE3] rounded-sm p-1 border border-[#D9C2B6] shrink-0"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                    : 'text-[#5D1F28]/80 hover:text-[#5D1F28] hover:bg-white/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-xs text-[10px] tabular-nums ${
                      isActive ? 'bg-[#FAF6F0] text-[#5D1F28]' : 'bg-[#5D1F28] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Compact Right Utility: Current Theme Swatch + Quick Create / Export */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSection('brand')}
            title={`Active Theme: ${activeTheme.name}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-[#D9C2B6] bg-white hover:border-[#5D1F28] text-[11px] font-medium text-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span
              className="w-2.5 h-2.5 rounded-xs border border-black/15"
              style={{ backgroundColor: activeTheme.colors.terracotta }}
            />
            <span
              className="w-2.5 h-2.5 rounded-xs border border-black/15"
              style={{ backgroundColor: activeTheme.colors.deepAccent }}
            />
            <span className="hidden xl:inline">{activeTheme.name}</span>
          </button>

          {section !== 'create' && (
            <button
              type="button"
              onClick={() => setSection('create')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#5D1F28] hover:bg-[#361318] text-[#FAF6F0] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Wand2 className="w-3.5 h-3.5" />
              Studio
            </button>
          )}
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 min-h-0 overflow-y-auto pb-16 lg:pb-0">
        {section === 'home' && (
          <HomeWorkspace
            carouselData={carouselData}
            preferences={preferences}
            brandColors={brandColors}
            brandAssets={brandAssets}
            activeTheme={activeTheme}
            activePreset={activePreset}
            aspectRatio={aspectRatio}
            slideCount={slideCount}
            onOpenCreate={(slideId) => {
              if (slideId) setActiveSlide(slideId as 1 | 2 | 3 | 4 | 5 | 6 | 7);
              setSection('create');
            }}
            onOpenDesignLibrary={() => setSection('library')}
            onOpenBrandStudio={() => setSection('brand')}
            onOpenAssetLibrary={() => setSection('assets')}
            onOpenCampaignStudio={() => setSection('campaign')}
            onOpenExports={() => setSection('exports')}
            onApplyPreset={(preset) => handleApplyPreset(preset, true)}
          />
        )}

        {section === 'create' && (
          <CreateWorkspace
            carouselData={carouselData}
            setCarouselData={setCarouselData}
            preferences={preferences}
            setPreferences={setPreferences}
            brandColors={brandColors}
            brandAssets={brandAssets}
            activePreset={activePreset}
            activeSlide={activeSlide}
            setActiveSlide={setActiveSlide}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            inspectorTab={inspectorTab}
            setInspectorTab={setInspectorTab}
            selectedLayerId={selectedLayerId}
            setSelectedLayerId={setSelectedLayerId}
            canUndo={undoStack.length > 0}
            canRedo={redoStack.length > 0}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onResetDefaults={handleResetDefaults}
            onSelectTheme={handleSelectTheme}
            onApplyTypographyPreset={handleApplyTypographyPreset}
            onSelectGlobalLogo={handleSelectGlobalLogo}
            onSelectSlideLogo={handleSelectSlideLogo}
            onClearSlideLogoOverrides={handleClearSlideLogoOverrides}
            onRequestUploadLogo={() => logoInputRef.current?.click()}
            onUpdateSlidePhoto={handleUpdateSlidePhoto}
            onUploadCustomPhoto={handleUploadCustomPhoto}
            onAddLayer={handleAddSlideLayer}
            onUpdateLayer={handleUpdateSlideLayer}
            onMoveLayerPosition={handleMoveLayerPosition}
            onMoveLayerOrder={handleMoveSlideLayerOrder}
            onDuplicateLayer={handleDuplicateSlideLayer}
            onDeleteLayer={handleDeleteSlideLayer}
            onClearLayers={handleClearSlideLayers}
            onUpdateTexture={handleUpdateTexture}
            onRemoveTexture={handleRemoveTexture}
            onOpenTextureBrowserModal={() => setShowTextureModal(true)}
            onOpenDesignLibrary={() => setSection('library')}
            onOpenAssetLibrary={() => setSection('assets')}
            onOpenExportsWorkspace={() => setSection('exports')}
            exportFormat={exportFormat}
            setExportFormat={setExportFormat}
            isExporting={isExporting}
            onExportSingle={handleExportSingleImage}
            onExportAllImages={handleExportAllImages}
            onExportAllZip={handleExportAllAsZip}
            onExportPdf={handleExportPdf}
            onUpdateAllFooters={handleUpdateAllFooters}
            triggerNotification={triggerNotification}
          />
        )}

        {section === 'library' && (
          <DesignLibraryWorkspace
            carouselData={carouselData}
            preferences={preferences}
            brandColors={brandColors}
            brandAssets={brandAssets}
            aspectRatio={aspectRatio}
            activePreset={activePreset}
            hasPreviousSnapshot={Boolean(visualSnapshot)}
            onApplyPreset={handleApplyPreset}
            onApplyLayoutArchetype={handleApplyLayoutArchetype}
            onRevertPrevious={handleRevertPreviousDesign}
            onOpenCreate={() => setSection('create')}
          />
        )}

        {section === 'brand' && (
          <BrandStudioWorkspace
            brandAssets={brandAssets}
            setBrandAssets={setBrandAssets}
            preferences={preferences}
            brandColors={brandColors}
            activeSlide={activeSlide}
            onSelectTheme={handleSelectTheme}
            onApplyTypographyPreset={handleApplyTypographyPreset}
            onUpdatePreferences={(patch) =>
              setPreferences((prev) => ({ ...prev, ...patch }))
            }
            triggerNotification={triggerNotification}
          />
        )}

        {section === 'assets' && (
          <AssetLibraryWorkspace
            activeSlide={activeSlide}
            colors={brandColors}
            activePhotoId={preferences.slidePhotos?.[activeSlide]?.photoId}
            activeTexture={activeTextureConfig}
            onSetSlideBasePhoto={(photoId, customDataUrl) =>
              handleUpdateSlidePhoto(
                {
                  photoId,
                  customDataUrl,
                  scale: 1,
                  posX: 50,
                  posY: 50,
                },
                'current'
              )
            }
            onAddCanvasLayer={handleAddSlideLayer}
            onApplyTexture={handleUpdateTexture}
            onRemoveTexture={handleRemoveTexture}
            onGoToCreate={(focusTab) => {
              if (focusTab === 'layers') setInspectorTab('layers');
              else if (focusTab === 'texture') setInspectorTab('texture');
              else if (focusTab === 'photo_art') setInspectorTab('photography');
              setSection('create');
            }}
            triggerNotification={triggerNotification}
          />
        )}

        {section === 'campaign' && (
          <CampaignStudioWorkspace
            carouselData={carouselData}
            preferences={preferences}
            brandColors={brandColors}
            brandAssets={brandAssets}
            activePreset={activePreset}
            activeSlide={activeSlide}
            slideCount={slideCount}
            aspectRatio={aspectRatio}
            onSelectSlide={(sid) => {
              setActiveSlide(sid);
              setSection('create');
            }}
            onRequestUploadLogo={() => logoInputRef.current?.click()}
            triggerNotification={triggerNotification}
          />
        )}

        {section === 'exports' && (
          <ExportsWorkspace
            slideCount={slideCount}
            activeSlide={activeSlide}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            exportFormat={exportFormat}
            setExportFormat={setExportFormat}
            isExporting={isExporting}
            exportProgress={exportProgress}
            onExportSingle={handleExportSingleImage}
            onExportAllImages={handleExportAllImages}
            onExportAllZip={handleExportAllAsZip}
            onExportPdf={handleExportPdf}
            onOpenMotionStudio={() => setSection('campaign')}
            triggerNotification={triggerNotification}
          />
        )}
      </main>

      {/* Mobile & Tablet 7-Section Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#D9C2B6] bg-[#FAF6F0]/98 backdrop-blur-md grid grid-cols-7 px-0.5 py-1"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xs mx-0.5 text-[10px] font-semibold cursor-pointer transition-colors relative ${
                isActive
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#5D1F28]/75 hover:text-[#5D1F28]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full px-0.5">{item.mobileLabel}</span>
              {item.badge !== undefined && (
                <span className="absolute top-1 right-1 px-1 rounded-xs bg-[#C46D53] text-white text-[9px] tabular-nums">
                  {item.badge}
                </span>
              )}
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

      {/* Expanded Texture Studio Modal (Available from Create Workspace Texture Tab) */}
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

      {/* Export Progress Modal */}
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

      {/* Global 30-Second Mobile Export Banner & Interactive Viewer */}
      <ExportViewerModal triggerNotification={triggerNotification} />

      {/* Notification Toast */}
      {notification && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 bg-[#5D1F28] text-[#FAF6F0] px-4 py-2.5 rounded-sm shadow-lg text-xs font-medium z-40 border border-[#B8965A]">
          {notification}
        </div>
      )}
    </div>
  );
}
