import React, { useRef, useState } from 'react';
import {
  Camera,
  Check,
  Download,
  FileDown,
  FileText,
  Film,
  Grid,
  Instagram,
  Layers,
  Layout,
  RotateCcw,
  Share2,
  Smartphone,
  Sparkles,
  Type,
  Upload,
  Wand2,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

import {
  BrandAssetsState,
  BrandColors,
  CampaignPreset,
  CarouselData,
  FloralIllustrationCategory,
  FloralIllustrationId,
  IllustrationPlacement,
  PhotoPlacement,
  SansFontType,
  ScriptFontType,
  SerifFontType,
  SlideAspectRatio,
  StylePreferences,
  TemplateTheme,
  TypographyPreset,
} from './types';
import {
  BRAND_INFO,
  BRAND_THEMES,
  DEFAULT_BRAND_ASSETS,
  LOGO_GUIDELINES,
  STUDIO_FONT_FAMILIES,
  loadBrandAssets,
  resolveFontCss,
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
import { GvMonogram } from './components/BrandIdentity';
import { SlideRenderer } from './components/SlideRenderer';
import { CoverLayoutStudio } from './components/CoverLayoutStudio';
import { SlideEditorAccordion } from './components/SlideEditorAccordion';
import { SocialMediaCompanionSuite } from './components/SocialMediaCompanionSuite';
import { MotionStudio } from './components/MotionStudio';
import { processTransparentLogo } from './utils/logoProcessor';
import { TextureStudio } from './components/TextureStudio';
import { CampaignCollectionsModal } from './components/CampaignCollectionsModal';
import { TEXTURE_PRESETS } from './data/textures';
import { CAMPAIGN_COLLECTIONS, ART_DIRECTION_PRESETS, CampaignCollection, ArtDirectionPreset } from './data/campaignCollections';

type WorkspaceMode = 'carousel' | 'covers' | 'assets_type' | 'motion';
type CarouselSidebarTab = 'templates' | 'content';
type StageViewMode = 'editor' | 'instagram' | 'grid';
type AssetBrowserTab = 'photography' | FloralIllustrationCategory;

const SLIDE_TITLES: Record<number, string> = {
  1: 'Cover Announcement',
  2: 'Rose Collection Menu / Guide',
  3: 'Personalization & Add-Ons',
  4: 'Preorder Policies',
  5: 'How to Order & Payments',
  6: 'Final Call to Order',
  7: 'Important Information',
};

export default function App() {
  const [carouselData, setCarouselData] = useState<CarouselData>(DEFAULT_CAROUSEL_DATA);
  const [brandColors, setBrandColors] = useState<BrandColors>(DEFAULT_BRAND_COLORS);
  const [preferences, setPreferences] = useState<StylePreferences>(DEFAULT_STYLE_PREFERENCES);
  const [brandAssets, setBrandAssets] = useState<BrandAssetsState>(() => loadBrandAssets());
  const [activePreset, setActivePreset] = useState<CampaignPreset>(VALENTINES_PRESETS[0]);

  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('carousel');
  const [activeSlide, setActiveSlide] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [aspectRatio, setAspectRatio] = useState<SlideAspectRatio>('4:5');
  const [sidebarTab, setSidebarTab] = useState<CarouselSidebarTab>('templates');
  const [assetTab, setAssetTab] = useState<AssetBrowserTab>('photography');
  const [viewMode, setViewMode] = useState<StageViewMode>('editor');
  const [mobileFramePreview, setMobileFramePreview] = useState<boolean>(false);
  const [showCompanionDrawer, setShowCompanionDrawer] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] = useState<string>('birthday_special');
  const [presetSearch, setPresetSearch] = useState<string>('');

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSlideId, setExportSlideId] = useState<number>(1);
  const [exportProgress, setExportProgress] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);
  const [showTextureModal, setShowTextureModal] = useState<boolean>(false);
  const [showCollectionModal, setShowCollectionModal] = useState<boolean>(false);

  const handleSelectTexture = (textureId: string, opacity: number) => {
    setPreferences((prev) => ({
      ...prev,
      activeTextureId: textureId === 'none' ? undefined : textureId,
      textureOpacity: opacity,
    }));
    triggerNotification(textureId === 'none' ? 'Removed texture' : 'Applied texture preset');
  };

  const handleApplyCampaignCollection = (col: CampaignCollection) => {
    const updatedPhotos: Record<number, PhotoPlacement> = { ...preferences.slidePhotos };
    col.photos.forEach((photoId, idx) => {
      const slideNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7;
      updatedPhotos[slideNum] = {
        photoId,
        scale: 1,
        posX: 50,
        posY: 50,
      };
    });
    const updatedIlls = { ...preferences.slideIllustrations };
    for (let i = 1; i <= 7; i++) {
      updatedIlls[i] = {
        ...(updatedIlls[i] || { mode: 'photo_plus_illustration', scale: 1, posX: 50, posY: 50, opacity: 80, tone: 'crimson' }),
        illustrationId: col.illustrationId,
      };
    }
    setPreferences((prev) => ({
      ...prev,
      slidePhotos: updatedPhotos,
      slideIllustrations: updatedIlls,
    }));
    triggerNotification(`Applied collection: ${col.name}`);
  };

  const handleApplyArtDirection = (preset: ArtDirectionPreset) => {
    const theme = BRAND_THEMES.find((t) => t.id === preset.themeId) || BRAND_THEMES[0];
    setBrandColors(theme.colors);
    const typo = resolveTypographyPreset(preset.typographyId);
    const col = CAMPAIGN_COLLECTIONS.find((c) => c.id === preset.collectionId) || CAMPAIGN_COLLECTIONS[0];
    
    const updatedPhotos: Record<number, PhotoPlacement> = {};
    col.photos.forEach((photoId, idx) => {
      const slideNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7;
      updatedPhotos[slideNum] = {
        photoId,
        scale: 1,
        posX: 50,
        posY: 50,
      };
    });
    const updatedIlls: Record<number, IllustrationPlacement> = {};
    for (let i = 1; i <= 7; i++) {
      updatedIlls[i] = {
        illustrationId: col.illustrationId,
        mode: 'photo_plus_illustration',
        scale: 1,
        posX: 50,
        posY: 50,
        opacity: 85,
        tone: 'crimson',
      };
    }

    setPreferences((prev) => ({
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
      textureOpacity: 50,
      slidePhotos: updatedPhotos,
      slideIllustrations: updatedIlls,
    }));
    triggerNotification(`Applied Art Direction: ${preset.name}`);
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
    const matchedTypo = resolveTypographyPreset(theme.typographyId);
    setPreferences((prev) => ({
      ...prev,
      themeId: theme.id,
      typographyPresetId: matchedTypo.id,
      serifFont: matchedTypo.serifFont,
      sansFont: matchedTypo.sansFont,
      scriptFont: matchedTypo.scriptFont,
      headingWeight: matchedTypo.headingWeight,
      bodyWeight: matchedTypo.bodyWeight,
      headingItalic: Boolean(matchedTypo.headingItalic),
      headingUppercase: Boolean(matchedTypo.headingUppercase),
      letterSpacingEm: matchedTypo.letterSpacingEm ?? 0.01,
      lineHeight: matchedTypo.lineHeight ?? 1.0,
    }));
    triggerNotification(`Applied ${theme.name} theme`);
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
    triggerNotification(`Applied ${preset.name} pairing`);
  };

  const applyCampaignPreset = (preset: CampaignPreset) => {
    setActivePreset(preset);
    setCarouselData(preset.data);
    const theme = BRAND_THEMES.find((t) => t.id === preset.themeId) || BRAND_THEMES[0];
    setBrandColors(theme.colors);
    const typo = resolveTypographyPreset(preset.typographyId);

    setPreferences((prev) => {
      const updatedPhotos: Record<number, PhotoPlacement> = { ...prev.slidePhotos };
      for (let i = 1; i <= 7; i++) {
        const mappedId =
          preset.slidePhotos?.[i as 1 | 2 | 3 | 4 | 5 | 6 | 7] || preset.defaultPhotoId;
        updatedPhotos[i] = {
          photoId: mappedId,
          scale: 1,
          posX: 50,
          posY: 50,
        };
      }
      return {
        ...prev,
        themeId: preset.themeId,
        layoutArchetype: preset.layoutArchetype,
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
        slidePhotos: updatedPhotos,
      };
    });
    setActiveSlide(1);
    triggerNotification(`Loaded "${preset.name}"`);
  };

  const handleResetToDefaults = () => {
    applyCampaignPreset(VALENTINES_PRESETS[0]);
    setAspectRatio('4:5');
    triggerNotification("Restored Valentine's Day 2027 Studio Defaults");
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
        };
        setBrandAssets(next);
        saveBrandAssets(next);
        triggerNotification(`Updated & processed transparent master logo (${file.name})`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRestoreOfficialLogo = () => {
    setBrandAssets(DEFAULT_BRAND_ASSETS);
    saveBrandAssets(DEFAULT_BRAND_ASSETS);
    triggerNotification('Restored official Grace & Vine PNG logo');
  };

  const handleClearLogoAsset = () => {
    const cleared: BrandAssetsState = {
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
        updateCurrentSlidePhoto({
          photoId: 'custom',
          customDataUrl: reader.result,
          scale: 1,
          posX: 50,
          posY: 50,
        });
        triggerNotification(`Applied custom photograph to Slide ${activeSlide}`);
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

  const captureSlidePng = async (slideNum: number): Promise<string> => {
    setExportSlideId(slideNum);
    setIsExporting(true);
    await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 480));
    const targetNode = document.getElementById('high-res-capture-node');
    if (!targetNode) throw new Error('High-resolution capture canvas unavailable');

    const { width, height } = getExportDimensions();
    return toPng(targetNode, {
      width,
      height,
      pixelRatio: 1,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: '0px',
        boxShadow: 'none',
      },
    });
  };

  const handleExportSinglePng = async (slideNum: number) => {
    try {
      setExportProgress(`Rendering Slide ${slideNum} high-res PNG...`);
      const dataUrl = await captureSlidePng(slideNum);
      const link = document.createElement('a');
      link.download = `grace_and_vine_slide_${slideNum}_${aspectRatio.replace(':', 'x')}.png`;
      link.href = dataUrl;
      link.click();
      triggerNotification(`Exported Slide ${slideNum} PNG`);
    } catch (err: any) {
      triggerNotification(`PNG export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExporting(false);
      setExportProgress('');
    }
  };

  const handleExportAllPngs = async () => {
    try {
      for (let i = 1; i <= slideCount; i++) {
        setExportProgress(`Exporting Slide ${i} of ${slideCount} (PNG)...`);
        const dataUrl = await captureSlidePng(i);
        const link = document.createElement('a');
        link.download = `grace_and_vine_slide_${i}_${aspectRatio.replace(':', 'x')}.png`;
        link.href = dataUrl;
        link.click();
        await new Promise((r) => setTimeout(r, 250));
      }
      triggerNotification(`Exported all ${slideCount} high-resolution PNG slides`);
    } catch (err: any) {
      triggerNotification(`Batch PNG error: ${err?.message || 'Failed'}`);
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
      });

      for (let i = 1; i <= slideCount; i++) {
        setExportProgress(`Building PDF Lookbook: Slide ${i} of ${slideCount}...`);
        const dataUrl = await captureSlidePng(i);
        if (i > 1) pdf.addPage([width, height], orientation);
        pdf.addImage(dataUrl, 'PNG', 0, 0, width, height, undefined, 'FAST');
      }

      const filename = carouselData.isValentinesCampaign
        ? `Grace_and_Vine_Valentines_Preorder_2027_${aspectRatio.replace(':', 'x')}.pdf`
        : `Grace_and_Vine_Carousel_${aspectRatio.replace(':', 'x')}.pdf`;

      pdf.save(filename);
      triggerNotification(`Exported ${slideCount}-page PDF Lookbook`);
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
      className="min-h-screen bg-[#FAF6F0] text-[#361318] font-sans flex flex-col antialiased selection:bg-[#C46D53] selection:text-white"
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

      {/* 3-Zone Studio Top Bar */}
      <header className="border-b border-[#D9C2B6] bg-[#FAF6F0]/95 backdrop-blur-md px-4 lg:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40">
        {/* Zone 1: Brand Emblem & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-sm bg-white border border-[#D9C2B6] flex items-center justify-center p-1 overflow-hidden shrink-0">
            {brandAssets.masterLogoUrl ? (
              <img
                src={brandAssets.masterLogoUrl}
                alt={BRAND_INFO.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <GvMonogram colors={brandColors} sizeCqw={8} className="w-7 h-7" />
            )}
          </div>
          <div>
            <h1 className="font-serif font-semibold text-[#5D1F28] text-lg leading-none whitespace-nowrap">
              {BRAND_INFO.name}
            </h1>
            <p className="text-[11px] text-[#6D4548] mt-0.5 whitespace-nowrap">
              Creative Floral Atelier
            </p>
          </div>
        </div>

        {/* Zone 2: Studio Workspace Navigation */}
        <nav
          aria-label="Studio Workspaces"
          className="flex items-center bg-[#F4EDE3] rounded-md p-0.5 border border-[#D9C2B6] overflow-x-auto max-w-full"
        >
          {(
            [
              { id: 'carousel', label: 'Carousel Studio', icon: Wand2 },
              { id: 'covers', label: 'Cover Studio (20)', icon: Layout },
              { id: 'assets_type', label: 'Assets & Type', icon: Type },
              { id: 'motion', label: '40s Motion Video', icon: Film },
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
                  if (navItem.id === 'covers') setActiveSlide(1);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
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

        {/* Zone 3: Format, Companion 2.0 Drawer & Primary Export */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {workspaceMode !== 'motion' && (
            <>
              <div className="flex items-center bg-[#F4EDE3] rounded p-0.5 border border-[#D9C2B6]">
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
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#F4EDE3] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B8965A]" />
                Textures
              </button>

              <button
                type="button"
                onClick={() => setShowCollectionModal(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#F4EDE3] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#C46D53]" />
                Art Direction
              </button>

              <button
                type="button"
                onClick={() => setShowCompanionDrawer(!showCompanionDrawer)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  showCompanionDrawer
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                Social 2.0
              </button>

              <button
                type="button"
                onClick={handleExportAllPngs}
                disabled={isExporting}
                className="flex items-center gap-1.5 bg-white border border-[#5D1F28] text-[#5D1F28] px-2.5 py-1.5 rounded text-xs font-semibold hover:bg-[#F4EDE3] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                PNGs ({slideCount})
              </button>

              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExporting}
                className="flex items-center gap-1.5 bg-[#5D1F28] text-[#FAF6F0] px-3 py-1.5 rounded text-xs font-semibold hover:bg-[#48151E] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5" />
                Export PDF
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleResetToDefaults}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-medium hover:bg-[#F4EDE3] whitespace-nowrap shrink-0 cursor-pointer"
            title="Restore Valentine's 2027 Defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </header>

      {/* DEDICATED MOTION STUDIO WORKSPACE */}
      {workspaceMode === 'motion' ? (
        <MotionStudio
          brandAssets={brandAssets}
          preferences={preferences}
          triggerNotification={triggerNotification}
        />
      ) : (
        /* MAIN SPLIT DESIGN STUDIO BODY (Carousel / Cover Studio / Assets & Type) */
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* LEFT WORKSPACE SIDEBAR */}
          <aside className="w-full lg:w-[430px] bg-white border-r border-[#D9C2B6] flex flex-col shrink-0 lg:max-h-[calc(100vh-58px)] overflow-y-auto">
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
                    <div className="flex flex-col gap-6">
                      {/* Valentine's Day 2027 Flagship Preorder */}
                      <section className="flex flex-col gap-2.5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#B8965A]">
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Valentine&apos;s Day Preorder 2027
                          </span>
                          <span className="text-[11px] font-semibold text-[#C46D53]">
                            7 Slides
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6D4548] leading-snug">
                          6 main preorder slides + Slide 7 Separate Important Information notice (January 3–31, 2027).
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {VALENTINES_PRESETS.map((vp) => {
                            const active = activePreset?.id === vp.id;
                            return (
                              <button
                                key={vp.id}
                                type="button"
                                onClick={() => applyCampaignPreset(vp)}
                                className={`p-2 rounded border text-left text-[11px] font-semibold cursor-pointer transition-all ${
                                  active
                                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                                    : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
                                }`}
                              >
                                {vp.themeId === 'tuscan_terracotta'
                                  ? 'Theme A · Terracotta'
                                  : 'Theme B · Sunset'}
                              </button>
                            );
                          })}
                        </div>
                      </section>

                      {/* Strictly TWO Brand Themes */}
                      <section className="flex flex-col gap-2.5">
                        <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Two Brand Themes
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-[#6D4548]">
                            Tuscan Direction
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2.5">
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
                        </div>
                      </section>

                      {/* Official Master PNG Logo */}
                      <section className="flex flex-col gap-2.5 p-3.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6]">
                        <div className="flex items-center justify-between">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base">
                            Official Master Logo PNG
                          </span>
                          <span className="text-[10px] text-[#6D4548] font-medium">
                            {brandAssets.masterLogoUrl ? 'Active Top-Locked' : 'Missing'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 bg-white p-2 rounded border border-[#D9C2B6]">
                          {brandAssets.masterLogoUrl ? (
                            <img
                              src={brandAssets.masterLogoUrl}
                              alt={BRAND_INFO.name}
                              className="w-12 h-12 object-contain shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 border border-dashed border-[#5D1F28] flex items-center justify-center text-[9px] text-[#5D1F28] text-center p-1">
                              Missing
                            </div>
                          )}
                          <div className="text-[11px] min-w-0 flex-1">
                            <span className="font-semibold text-[#361318] block truncate">
                              {brandAssets.logoFileName || 'No logo file loaded'}
                            </span>
                            <span className="text-[10px] text-[#6D4548]">
                              Original PNG proportions locked on all exports
                            </span>
                          </div>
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
                          {!brandAssets.isDefaultLogo && (
                            <button
                              type="button"
                              onClick={handleRestoreOfficialLogo}
                              className="py-1.5 px-2.5 rounded border border-[#D9C2B6] bg-white text-[11px] font-medium text-[#5D1F28] cursor-pointer"
                            >
                              Restore Master
                            </button>
                          )}
                          {brandAssets.masterLogoUrl && (
                            <button
                              type="button"
                              onClick={handleClearLogoAsset}
                              className="py-1.5 px-2 rounded border border-[#D9C2B6] bg-white text-[10px] text-[#6D4548] cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </section>

                      {/* 8 Curated Categories × 5 Templates = 40 Templates */}
                      <section className="flex flex-col gap-3">
                        <div className="border-b border-[#D9C2B6] pb-1.5">
                          <span className="font-serif font-semibold text-[#5D1F28] text-base block">
                            Curated Category Library
                          </span>
                          <span className="text-[10px] text-[#6D4548]">
                            {CURATED_CATEGORY_PRESETS.length} distinct templates · 5 per category
                          </span>
                        </div>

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
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`py-1.5 px-2 rounded text-left font-medium cursor-pointer flex items-center justify-between ${
                                  active
                                    ? 'bg-[#5D1F28] text-[#FAF6F0] font-semibold'
                                    : 'bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6]'
                                }`}
                              >
                                <span className="truncate">{cat.name}</span>
                                <span className="text-[10px] opacity-80 shrink-0">5</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-col gap-2">
                          {categoryTemplates.map((preset) => {
                            const isLoaded = activePreset?.id === preset.id;
                            const thumb = FLORAL_PHOTO_LIST.find(
                              (f) => f.id === preset.defaultPhotoId
                            );
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => applyCampaignPreset(preset)}
                                className={`p-2.5 rounded-md border text-left flex items-center gap-3 cursor-pointer transition-all ${
                                  isLoaded
                                    ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                                    : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                                }`}
                              >
                                {thumb && (
                                  <img
                                    src={thumb.src}
                                    alt={thumb.title}
                                    className="w-12 h-14 object-cover rounded-sm shrink-0 border border-[#D9C2B6]"
                                  />
                                )}
                                <div className="min-w-0 flex-1">
                                  <span className="text-xs font-semibold text-[#5D1F28] block truncate">
                                    {preset.name}
                                  </span>
                                  <span className="text-[10px] text-[#C46D53] font-medium block">
                                    {LAYOUT_ARCHETYPE_LABELS[preset.layoutArchetype]?.name}
                                  </span>
                                  <span className="text-[10px] text-[#6D4548] line-clamp-1 mt-0.5">
                                    {preset.description}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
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

            {/* WORKSPACE 2: COVER LAYOUT STUDIO (20 COMPOSITIONS) */}
            {workspaceMode === 'covers' && (
              <div className="p-5">
                <CoverLayoutStudio
                  selectedArchetype={preferences.layoutArchetype}
                  colors={brandColors}
                  onSelectArchetype={(arch) => {
                    setPreferences((prev) => ({ ...prev, layoutArchetype: arch }));
                    setActiveSlide(1);
                    setViewMode('editor');
                    triggerNotification(
                      `Applied "${LAYOUT_ARCHETYPE_LABELS[arch]?.name}" layout`
                    );
                  }}
                />
              </div>
            )}

            {/* WORKSPACE 3: UNIFIED ASSETS & TYPOGRAPHY STUDIO */}
            {workspaceMode === 'assets_type' && (
              <div className="p-5 flex flex-col gap-6 text-xs">
                {/* Target Slide Switcher */}
                <div className="flex flex-col gap-2 bg-[#FAF6F0] p-3 rounded border border-[#D9C2B6]">
                  <span className="font-semibold text-[#5D1F28]">
                    Target Slide for Visual Media: Slide {activeSlide} of {slideCount}
                  </span>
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

                {/* Unified Floral Asset Browser (Photography + 22 Illustrations) */}
                <section className="flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
                    <span className="font-serif font-semibold text-[#5D1F28] text-base flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-[#C46D53]" />
                      Floral Media &amp; Illustrations
                    </span>
                    <span className="text-[10px] text-[#6D4548]">
                      12 Photos · {FLORAL_ILLUSTRATIONS.length} Vectors
                    </span>
                  </div>

                  {/* Asset Category Tabs */}
                  <div className="grid grid-cols-2 gap-1 bg-[#F4EDE3] p-1 rounded border border-[#D9C2B6] text-[10px] font-semibold">
                    {(
                      [
                        { id: 'photography', label: 'Photography (12)' },
                        { id: 'illustrations', label: 'Illustrations (16)' },
                        { id: 'decorative', label: 'Decorative (4)' },
                        { id: 'petals_overlays', label: 'Petals & Overlays (2)' },
                      ] as { id: AssetBrowserTab; label: string }[]
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setAssetTab(t.id)}
                        className={`py-1.5 px-2 rounded cursor-pointer ${
                          assetTab === t.id
                            ? 'bg-[#5D1F28] text-[#FAF6F0]'
                            : 'text-[#6D4548] hover:text-[#5D1F28]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {assetTab === 'photography' ? (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        {FLORAL_PHOTO_LIST.map((photo) => {
                          const selected = activePhotoPlacement.photoId === photo.id;
                          return (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() => {
                                updateCurrentSlidePhoto({
                                  photoId: photo.id,
                                  scale: 1,
                                  posX: 50,
                                  posY: 50,
                                });
                                if (activeIllustrationPlacement.mode === 'illustration_only') {
                                  updateCurrentSlideIllustration({ mode: 'photo_plus_illustration' });
                                }
                              }}
                              className={`rounded border overflow-hidden text-left cursor-pointer ${
                                selected
                                  ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]/30'
                                  : 'border-[#D9C2B6] hover:border-[#C46D53]'
                              }`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-20 object-cover"
                              />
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
                        Upload Custom Bouquet Photo (Slide {activeSlide})
                      </button>

                      {/* Crop / Zoom / Scrim */}
                      <div className="p-3 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex flex-col gap-2.5">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-[#5D1F28]">
                            Photo Crop &amp; Scrim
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
                              Zoom ({activePhotoPlacement.scale.toFixed(2)}x)
                            </span>
                            <input
                              type="range"
                              min={0.9}
                              max={1.8}
                              step={0.05}
                              value={activePhotoPlacement.scale}
                              onChange={(e) =>
                                updateCurrentSlidePhoto({ scale: parseFloat(e.target.value) })
                              }
                              className="w-full accent-[#5D1F28]"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] text-[#6D4548] block">
                              Scrim ({preferences.scrimIntensity}%)
                            </span>
                            <input
                              type="range"
                              min={25}
                              max={80}
                              step={1}
                              value={preferences.scrimIntensity}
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
                    </>
                  ) : (
                    /* Illustrated Botanical & Ornament Collections */
                    <div className="flex flex-col gap-3">
                      <div className="bg-[#FAF6F0] p-2.5 rounded border border-[#D9C2B6] flex flex-col gap-2">
                        <span className="font-semibold text-[#5D1F28]">
                          Display Mode (Slide {activeSlide})
                        </span>
                        <div className="grid grid-cols-3 gap-1 text-[10px] font-semibold">
                          {(
                            [
                              { id: 'photo_plus_illustration', label: 'Photo + Overlay' },
                              { id: 'illustration_only', label: 'Illustration Only' },
                              { id: 'photo_only', label: 'Photo Only' },
                            ] as const
                          ).map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => updateCurrentSlideIllustration({ mode: m.id })}
                              className={`py-1.5 px-1 rounded cursor-pointer ${
                                activeIllustrationPlacement.mode === m.id
                                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                  : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                              }`}
                            >
                              {m.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {FLORAL_ILLUSTRATIONS.filter((ill) => ill.category === assetTab).map(
                          (ill) => {
                            const selected =
                              activeIllustrationPlacement.illustrationId === ill.id;
                            return (
                              <button
                                key={ill.id}
                                type="button"
                                onClick={() =>
                                  updateCurrentSlideIllustration({
                                    illustrationId: ill.id,
                                    mode:
                                      activeIllustrationPlacement.mode === 'photo_only'
                                        ? 'photo_plus_illustration'
                                        : activeIllustrationPlacement.mode,
                                  })
                                }
                                className={`p-2 rounded border text-left flex flex-col gap-1.5 cursor-pointer ${
                                  selected
                                    ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                                    : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                                }`}
                              >
                                <div className="w-full h-16 bg-[#FAF6F0] rounded-xs flex items-center justify-center p-1">
                                  <FloralIllustrationGraphic
                                    id={ill.id}
                                    tone={activeIllustrationPlacement.tone}
                                    className="h-full w-auto"
                                  />
                                </div>
                                <span className="text-[11px] font-semibold text-[#5D1F28] truncate">
                                  {ill.title}
                                </span>
                              </button>
                            );
                          }
                        )}
                      </div>

                      {activeIllustrationPlacement.illustrationId !== 'none' && (
                        <div className="p-3 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[#5D1F28]">
                              Illustration Placement &amp; Tone
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCurrentSlideIllustration({ illustrationId: 'none' })
                              }
                              className="text-[10px] text-[#C46D53] font-semibold cursor-pointer"
                            >
                              Remove Overlay
                            </button>
                          </div>

                          <div className="grid grid-cols-4 gap-1 text-[10px] font-semibold">
                            {(['crimson', 'burgundy', 'gold', 'ivory'] as const).map((toneOpt) => (
                              <button
                                key={toneOpt}
                                type="button"
                                onClick={() =>
                                  updateCurrentSlideIllustration({ tone: toneOpt })
                                }
                                className={`py-1 rounded capitalize cursor-pointer ${
                                  activeIllustrationPlacement.tone === toneOpt
                                    ? 'bg-[#5D1F28] text-[#FAF6F0]'
                                    : 'bg-white text-[#6D4548] border border-[#D9C2B6]'
                                }`}
                              >
                                {toneOpt}
                              </button>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-[10px] text-[#6D4548]">
                                Scale ({activeIllustrationPlacement.scale.toFixed(2)}x)
                              </span>
                              <input
                                type="range"
                                min={0.4}
                                max={1.8}
                                step={0.05}
                                value={activeIllustrationPlacement.scale}
                                onChange={(e) =>
                                  updateCurrentSlideIllustration({
                                    scale: parseFloat(e.target.value),
                                  })
                                }
                                className="w-full accent-[#5D1F28]"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-[#6D4548]">
                                Opacity ({activeIllustrationPlacement.opacity}%)
                              </span>
                              <input
                                type="range"
                                min={15}
                                max={100}
                                step={5}
                                value={activeIllustrationPlacement.opacity}
                                onChange={(e) =>
                                  updateCurrentSlideIllustration({
                                    opacity: parseInt(e.target.value, 10),
                                  })
                                }
                                className="w-full accent-[#5D1F28]"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-[#6D4548]">
                                Horizontal ({activeIllustrationPlacement.posX}%)
                              </span>
                              <input
                                type="range"
                                min={5}
                                max={95}
                                value={activeIllustrationPlacement.posX}
                                onChange={(e) =>
                                  updateCurrentSlideIllustration({
                                    posX: parseInt(e.target.value, 10),
                                  })
                                }
                                className="w-full accent-[#5D1F28]"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-[#6D4548]">
                                Vertical ({activeIllustrationPlacement.posY}%)
                              </span>
                              <input
                                type="range"
                                min={10}
                                max={92}
                                value={activeIllustrationPlacement.posY}
                                onChange={(e) =>
                                  updateCurrentSlideIllustration({
                                    posY: parseInt(e.target.value, 10),
                                  })
                                }
                                className="w-full accent-[#5D1F28]"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* Phase 2: 5 Professional Font Families + Live Specimen & Granular Controls */}
                <section className="flex flex-col gap-3 border-t border-[#D9C2B6] pt-4">
                  <span className="font-serif font-semibold text-[#5D1F28] text-base flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#C46D53]" />
                    Five Studio Fonts &amp; Live Specimen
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

                  {/* A-E Ready-Made Font Pairings */}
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
                              ? 'border-[#5D1F28] bg-[#FAF6F0]'
                              : 'border-[#D9C2B6] bg-white'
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
                          <option value="cormorant">Cormorant Garamond</option>
                          <option value="playfair">Playfair Display</option>
                          <option value="bodoni">Bodoni Moda</option>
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
                          <option value="dmsans">DM Sans</option>
                          <option value="manrope">Manrope</option>
                          <option value="cormorant">Cormorant Garamond</option>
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
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!headingFontMeta.supportsItalic}
                          checked={preferences.headingItalic}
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
                          checked={preferences.headingUppercase}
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
                          Tracking ({preferences.letterSpacingEm.toFixed(2)}em)
                        </span>
                        <input
                          type="range"
                          min={-0.04}
                          max={0.2}
                          step={0.01}
                          value={preferences.letterSpacingEm}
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
                          Line Height ({preferences.lineHeight.toFixed(2)})
                        </span>
                        <input
                          type="range"
                          min={0.88}
                          max={1.35}
                          step={0.02}
                          value={preferences.lineHeight}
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

                    <div>
                      <span className="text-[10px] text-[#6D4548]">
                        Top PNG Logo Height ({preferences.logoHeightCqw.toFixed(1)}cqw)
                      </span>
                      <input
                        type="range"
                        min={LOGO_GUIDELINES.minHeightCqw}
                        max={LOGO_GUIDELINES.maxHeightCqw}
                        step={0.5}
                        value={preferences.logoHeightCqw}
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
              </div>
            )}
          </aside>

          {/* CENTER WORKSPACE: LIVE SLIDE STAGE */}
          <main className="flex-1 flex flex-col items-center justify-between p-5 md:p-8 bg-[#F4EDE3] overflow-y-auto relative">
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 mb-4">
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
                <button
                  type="button"
                  onClick={() => handleExportSinglePng(activeSlide)}
                  disabled={isExporting}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-[#5D1F28] text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  PNG S{activeSlide}
                </button>
              </div>
            </div>

            {viewMode === 'editor' && (
              <div className="flex-1 w-full flex flex-col items-center justify-center my-2">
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
                    onRequestUploadLogo={() => logoInputRef.current?.click()}
                  />
                </div>
                <div className="mt-3 text-xs font-medium text-[#6D4548]">
                  Slide {activeSlide} of {slideCount} · {SLIDE_TITLES[activeSlide]} · {aspectRatio}
                  {activeSlide === 1 &&
                    ` · ${LAYOUT_ARCHETYPE_LABELS[preferences.layoutArchetype]?.name}`}
                </div>
              </div>
            )}

            {viewMode === 'instagram' && (
              <div className="w-full max-w-[400px] bg-white rounded-xl border border-[#D9C2B6] shadow-md overflow-hidden my-auto">
                <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#5D1F28] flex items-center justify-center text-xs font-semibold text-[#FAF6F0]">
                      GV
                    </div>
                    <div>
                      <span className="font-semibold text-xs block text-gray-900">gvfloral</span>
                      <span className="text-[10px] text-gray-500 block">Grace &amp; Vine Floral</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-gray-500">
                    {activeSlide}/{slideCount}
                  </span>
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
                <div className="p-4 text-xs text-gray-800 space-y-1">
                  <p>
                    <span className="font-semibold mr-1.5">gvfloral</span>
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

          {/* RIGHT COMPANION 2.0 DRAWER */}
          {showCompanionDrawer && (
            <aside className="w-full lg:w-[370px] bg-white border-l border-[#D9C2B6] p-5 lg:max-h-[calc(100vh-58px)] overflow-y-auto shrink-0">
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
          activeTextureId={preferences.activeTextureId || 'none'}
          textureOpacity={preferences.textureOpacity || 50}
          onSelectTexture={handleSelectTexture}
          onClose={() => setShowTextureModal(false)}
        />
      )}

      {/* Campaign Collections & Art Direction Modal */}
      {showCollectionModal && (
        <CampaignCollectionsModal
          colors={brandColors}
          onApplyCollection={handleApplyCampaignCollection}
          onApplyArtDirection={handleApplyArtDirection}
          onClose={() => setShowCollectionModal(false)}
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

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 bg-[#5D1F28] text-[#FAF6F0] px-4 py-2.5 rounded-md shadow-lg text-xs font-medium z-50 border border-[#B8965A]">
          {notification}
        </div>
      )}
    </div>
  );
}
