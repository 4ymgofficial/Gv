import React, { useMemo, useRef, useState } from 'react';
import {
  Archive,
  Camera,
  Check,
  Download,
  Eye,
  EyeOff,
  FileText,
  Grid,
  Image as ImageIcon,
  Layers,
  Layout,
  Palette,
  Redo2,
  RefreshCw,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  Type,
  Undo2,
  Upload,
} from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  BrandLogoId,
  CampaignPreset,
  CanvasMediaLayer,
  CarouselData,
  ExportImageFormat,
  LayoutArchetypeId,
  LogoPlacementScope,
  NumberingStyleId,
  PhotoPlacement,
  PricingStyleId,
  SansFontType,
  ScriptFontType,
  SerifFontType,
  SlideAspectRatio,
  StylePreferences,
  TemplateThemeId,
  TextureBlendMode,
  TextureLayerConfig,
  TypographyPresetId,
} from '../types';
import {
  BRAND_LOGO_OPTIONS,
  BRAND_THEMES,
  LOGO_GUIDELINES,
  NUMBERING_STYLE_OPTIONS,
  PRICING_STYLE_OPTIONS,
  STUDIO_FONT_FAMILIES,
  TYPOGRAPHY_PRESETS,
} from '../brand/brandSystem';
import {
  CORE_MASTER_ARCHETYPE_IDS,
  LAYOUT_ARCHETYPE_LABELS,
  resolveMasterValentineArchetypeId,
} from '../data/curatedTemplates';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import { TEXTURE_PRESETS } from '../data/textures';
import { generateTextureTileDataUrl, isCoverSpreadTexture } from '../utils/textureEngine';
import { SlideRenderer } from './SlideRenderer';
import { ScaledSlideThumbnail } from './ScaledSlideThumbnail';
import { SlideEditorAccordion } from './SlideEditorAccordion';
import { MixedMediaLayerPanel } from './MixedMediaLayerPanel';

export type CreateInspectorTab =
  | 'design'
  | 'text'
  | 'photography'
  | 'layers'
  | 'brand'
  | 'texture'
  | 'export';

interface CreateWorkspaceProps {
  carouselData: CarouselData;
  setCarouselData: React.Dispatch<React.SetStateAction<CarouselData>>;
  preferences: StylePreferences;
  setPreferences: React.Dispatch<React.SetStateAction<StylePreferences>>;
  brandColors: BrandColors;
  brandAssets: BrandAssetsState;
  activePreset: CampaignPreset | null;
  activeSlide: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  setActiveSlide: (slide: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
  aspectRatio: SlideAspectRatio;
  setAspectRatio: (ratio: SlideAspectRatio) => void;
  inspectorTab: CreateInspectorTab;
  setInspectorTab: (tab: CreateInspectorTab) => void;
  selectedLayerId: string | null;
  setSelectedLayerId: (id: string | null) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onResetDefaults: () => void;
  onSelectTheme: (themeId: TemplateThemeId) => void;
  onApplyTypographyPreset: (presetId: TypographyPresetId) => void;
  onSelectGlobalLogo: (logoId: BrandLogoId) => void;
  onSelectSlideLogo: (slideId: number, logoId: BrandLogoId) => void;
  onClearSlideLogoOverrides: () => void;
  onRequestUploadLogo: () => void;
  onUpdateSlidePhoto: (patch: Partial<PhotoPlacement>, scope: 'all' | 'current') => void;
  onUploadCustomPhoto: (file: File, scope: 'all' | 'current') => void;
  onAddLayer: (layer: CanvasMediaLayer) => void;
  onUpdateLayer: (id: string, patch: Partial<CanvasMediaLayer>) => void;
  onMoveLayerPosition: (id: string, x: number, y: number) => void;
  onMoveLayerOrder: (id: string, direction: 'up' | 'down') => void;
  onDuplicateLayer: (id: string) => void;
  onDeleteLayer: (id: string) => void;
  onClearLayers: () => void;
  onUpdateTexture: (config: TextureLayerConfig, scope: 'all' | 'current') => void;
  onRemoveTexture: (scope: 'all' | 'current') => void;
  onOpenTextureBrowserModal: () => void;
  onOpenDesignLibrary: () => void;
  onOpenAssetLibrary: () => void;
  onOpenExportsWorkspace: () => void;
  exportFormat: Exclude<ExportImageFormat, 'pdf'>;
  setExportFormat: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  isExporting: boolean;
  onExportSingle: (slideId: number, fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportAllImages: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportAllZip: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportPdf: () => void;
  onUpdateAllFooters: (handle: string) => void;
  triggerNotification: (msg: string) => void;
}

export const CreateWorkspace: React.FC<CreateWorkspaceProps> = ({
  carouselData,
  setCarouselData,
  preferences,
  setPreferences,
  brandColors,
  brandAssets,
  activePreset,
  activeSlide,
  setActiveSlide,
  aspectRatio,
  setAspectRatio,
  inspectorTab,
  setInspectorTab,
  selectedLayerId,
  setSelectedLayerId,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onResetDefaults,
  onSelectTheme,
  onApplyTypographyPreset,
  onSelectGlobalLogo,
  onSelectSlideLogo,
  onClearSlideLogoOverrides,
  onRequestUploadLogo,
  onUpdateSlidePhoto,
  onUploadCustomPhoto,
  onAddLayer,
  onUpdateLayer,
  onMoveLayerPosition,
  onMoveLayerOrder,
  onDuplicateLayer,
  onDeleteLayer,
  onClearLayers,
  onUpdateTexture,
  onRemoveTexture,
  onOpenTextureBrowserModal,
  onOpenDesignLibrary,
  onOpenAssetLibrary,
  onOpenExportsWorkspace,
  exportFormat,
  setExportFormat,
  isExporting,
  onExportSingle,
  onExportAllImages,
  onExportAllZip,
  onExportPdf,
  onUpdateAllFooters,
  triggerNotification,
}) => {
  const [stageView, setStageView] = useState<'single' | 'strip' | 'grid'>('single');
  const [layoutApplyScope, setLayoutApplyScope] = useState<'all' | 'current'>('all');
  const [photoScope, setPhotoScope] = useState<'all' | 'current'>('current');
  const [textureScope, setTextureScope] = useState<'all' | 'current'>('all');
  const customPhotoInputRef = useRef<HTMLInputElement>(null);

  const slideCount = preferences.carouselSlideCount === 5 ? 5 : carouselData.isValentinesCampaign ? 7 : 6;
  const slideNumbers = Array.from(
    { length: slideCount },
    (_, i) => (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7
  );

  const activeArchetype: LayoutArchetypeId =
    preferences.slideLayouts?.[activeSlide] || preferences.layoutArchetype;

  const activePhotoPlacement = preferences.slidePhotos?.[activeSlide] || {
    photoId: 'roses_crimson_velvet',
    scale: 1,
    posX: 50,
    posY: 50,
  };

  const activeLayers = preferences.slideLayers?.[activeSlide] || [];

  const activeTextureConfig: TextureLayerConfig =
    textureScope === 'current' && preferences.slideTextures?.[activeSlide]
      ? preferences.slideTextures[activeSlide]
      : preferences.textureLayer || {
          textureId: 'none',
          visible: false,
          opacity: 45,
          scale: 100,
          posX: 50,
          posY: 50,
          blendMode: 'multiply',
        };

  const handleSetArchetype = (archetypeId: LayoutArchetypeId) => {
    if (layoutApplyScope === 'all') {
      setPreferences((prev) => ({
        ...prev,
        layoutArchetype: archetypeId,
        slideLayouts: undefined,
      }));
      triggerNotification(
        `Applied ${LAYOUT_ARCHETYPE_LABELS[archetypeId]?.name || archetypeId} layout across all slides`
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

  const stageAspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16] max-w-[205px] sm:max-w-[280px] lg:max-w-[330px]'
      : aspectRatio === '1:1'
      ? 'aspect-square max-w-[275px] sm:max-w-[370px] lg:max-w-[460px]'
      : 'aspect-[4/5] max-w-[255px] sm:max-w-[340px] lg:max-w-[410px]';

  const inspectorTabs: { id: CreateInspectorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'design', label: 'Layout', icon: Layout },
    { id: 'text', label: 'Text & Menu', icon: Type },
    { id: 'photography', label: 'Photo', icon: Camera },
    { id: 'layers', label: 'Layers', icon: Layers },
    { id: 'brand', label: 'Brand', icon: Palette },
    { id: 'texture', label: 'Texture', icon: Sparkles },
    { id: 'export', label: 'Export', icon: Download },
  ];

  const texturePreviews = useMemo(
    () =>
      TEXTURE_PRESETS.map((p) => ({
        preset: p,
        tileUrl: generateTextureTileDataUrl(p.id),
      })),
    []
  );

  return (
    <div className="lg:h-full flex flex-col lg:flex-row min-h-0 lg:overflow-hidden bg-[#FAF6F0]">
      <input
        ref={customPhotoInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onUploadCustomPhoto(f, photoScope);
          e.target.value = '';
        }}
      />

      {/* LEFT / CENTER STUDIO CANVAS STAGE */}
      <div className="lg:flex-1 flex flex-col min-w-0 lg:min-h-0 border-b lg:border-b-0 lg:border-r border-[#D9C2B6] bg-[#F4EDE3]/60">
        {/* Compact Canvas Toolbar */}
        <div className="px-3 sm:px-4 py-2 border-b border-[#D9C2B6] bg-white flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-serif font-semibold text-[#5D1F28] truncate max-w-[180px] sm:max-w-[260px]">
              {activePreset?.name || carouselData.slide1.headline || 'Atelier Canvas'}
            </span>
            <span className="text-[11px] text-[#6D4548] hidden sm:inline whitespace-nowrap">
              · Slide {activeSlide}/{slideCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Aspect Ratio Selector */}
            <div className="flex items-center rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5">
              {(['4:5', '9:16', '1:1'] as SlideAspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-xs cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    aspectRatio === ratio
                      ? 'bg-[#5D1F28] text-[#FAF6F0]'
                      : 'text-[#6D4548] hover:text-[#5D1F28]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>

            {/* View Switcher */}
            <div className="flex items-center rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5">
              {(
                [
                  { id: 'single', label: 'Stage' },
                  { id: 'strip', label: 'Strip' },
                  { id: 'grid', label: 'Grid' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStageView(m.id)}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-xs cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    stageView === m.id
                      ? 'bg-[#5D1F28] text-[#FAF6F0]'
                      : 'text-[#6D4548] hover:text-[#5D1F28]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Undo / Redo */}
            <div className="flex items-center rounded border border-[#D9C2B6] bg-white p-0.5">
              <button
                type="button"
                disabled={!canUndo}
                onClick={onUndo}
                title="Undo (Ctrl+Z)"
                className="p-1 text-[#5D1F28] hover:bg-[#FAF6F0] disabled:opacity-35 rounded-xs cursor-pointer disabled:cursor-default"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!canRedo}
                onClick={onRedo}
                title="Redo (Ctrl+Shift+Z)"
                className="p-1 text-[#5D1F28] hover:bg-[#FAF6F0] disabled:opacity-35 rounded-xs cursor-pointer disabled:cursor-default"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onResetDefaults}
              title="Reset Studio Defaults"
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] bg-white text-[11px] font-medium text-[#6D4548] hover:text-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={() => onExportSingle(activeSlide, exportFormat)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#5D1F28] hover:bg-[#361318] text-[#FAF6F0] text-[11px] font-semibold cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Export S{activeSlide}
            </button>
          </div>
        </div>

        {/* Main Canvas Area */}
        <div className="lg:flex-1 lg:overflow-auto p-3 sm:p-5 lg:p-6 flex items-start lg:items-center justify-center">
          {stageView === 'single' && (
            <div className={`w-full ${stageAspectClass} mx-auto shadow-xl rounded-sm overflow-hidden border border-[#D9C2B6] bg-white`}>
              <SlideRenderer
                slideId={activeSlide}
                data={carouselData}
                preferences={preferences}
                colors={brandColors}
                brandAssets={brandAssets}
                aspectRatio={aspectRatio}
                selectedLayerId={selectedLayerId}
                onSelectLayer={(id) => {
                  setSelectedLayerId(id);
                  setInspectorTab('layers');
                }}
                onMoveLayer={onMoveLayerPosition}
                onResizeLayer={(id, widthPct) => onUpdateLayer(id, { widthPct })}
                onClearSelection={() => setSelectedLayerId(null)}
                onFocusTextArea={(sid) => {
                  setActiveSlide(sid as 1 | 2 | 3 | 4 | 5 | 6 | 7);
                  setInspectorTab('text');
                }}
                onRequestUploadLogo={onRequestUploadLogo}
              />
            </div>
          )}

          {stageView === 'strip' && (
            <div className="w-full overflow-x-auto pb-2">
              <div className="flex items-start gap-4 min-w-max px-2">
                {slideNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setActiveSlide(num);
                      setStageView('single');
                    }}
                    className={`w-[230px] text-left rounded-sm border overflow-hidden transition-all cursor-pointer bg-white ${
                      activeSlide === num
                        ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]'
                        : 'border-[#D9C2B6] hover:border-[#C46D53]'
                    }`}
                  >
                    <ScaledSlideThumbnail
                      slideId={num}
                      data={carouselData}
                      preferences={preferences}
                      colors={brandColors}
                      brandAssets={brandAssets}
                      aspectRatio={aspectRatio}
                      targetWidth={230}
                    />
                    <div className="px-2.5 py-1.5 border-t border-[#D9C2B6] flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#5D1F28]">Slide {num}</span>
                      <span className="text-[#6D4548]">Edit</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {stageView === 'grid' && (
            <div className="w-full max-w-5xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 self-start">
              {slideNumbers.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setActiveSlide(num);
                    setStageView('single');
                  }}
                  className={`rounded-sm border overflow-hidden text-left cursor-pointer transition-all bg-white ${
                    activeSlide === num
                      ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]'
                      : 'border-[#D9C2B6] hover:border-[#C46D53]'
                  }`}
                >
                  <ScaledSlideThumbnail
                    slideId={num}
                    data={carouselData}
                    preferences={preferences}
                    colors={brandColors}
                    brandAssets={brandAssets}
                    aspectRatio={aspectRatio}
                    targetWidth={220}
                  />
                  <div className="px-2.5 py-1.5 border-t border-[#D9C2B6] flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#5D1F28]">Slide {num}</span>
                    {activeSlide === num && <span className="text-[#C46D53] font-semibold">Active</span>}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Slide Filmstrip */}
        <div className="px-3 py-2 border-t border-[#D9C2B6] bg-white flex items-center justify-between gap-2 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5">
            {slideNumbers.map((num) => {
              const isSelected = activeSlide === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setActiveSlide(num)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                      : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                  }`}
                >
                  Slide {num}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenDesignLibrary}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[11px] font-semibold text-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Grid className="w-3.5 h-3.5" />
            Browse Full Library
          </button>
        </div>
      </div>

      {/* RIGHT CONTEXTUAL INSPECTOR */}
      <aside className="w-full lg:w-[440px] xl:w-[470px] flex flex-col bg-white lg:min-h-0 shrink-0">
        {/* Clean Rectangular Inspector Section Tabs */}
        <div className="p-2 border-b border-[#D9C2B6] bg-[#FAF6F0] flex flex-wrap items-center gap-1.5 shrink-0">
          {inspectorTabs.map((t) => {
            const Icon = t.icon;
            const isActive = inspectorTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setInspectorTab(t.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Inspector Body */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5 text-xs">
          {/* TAB 1: DESIGN & LAYOUT */}
          {inspectorTab === 'design' && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28]">
                    Composition &amp; Framing
                  </h3>
                  <p className="text-[11px] text-[#6D4548]">
                    Switch architectural layout, slide count, or menu geometry cleanly.
                  </p>
                </div>
                <div className="flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setLayoutApplyScope('all')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      layoutApplyScope === 'all' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    All Slides
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutApplyScope('current')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      layoutApplyScope === 'current' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    Slide {activeSlide}
                  </button>
                </div>
              </div>

              {/* 15 Core Master Layout Archetypes */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-[#5D1F28] text-[11px] uppercase tracking-wider">
                    Master Layout Archetype
                  </span>
                  <button
                    type="button"
                    onClick={onOpenDesignLibrary}
                    className="text-[11px] font-semibold text-[#C46D53] hover:text-[#5D1F28] cursor-pointer"
                  >
                    View Previews →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {CORE_MASTER_ARCHETYPE_IDS.map((archId) => {
                    const meta = LAYOUT_ARCHETYPE_LABELS[archId];
                    const isSelected =
                      resolveMasterValentineArchetypeId(activeArchetype) === archId;
                    return (
                      <button
                        key={archId}
                        type="button"
                        onClick={() => handleSetArchetype(archId)}
                        className={`p-2 rounded-sm border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                            : 'bg-[#FAF6F0] text-[#361318] border-[#D9C2B6] hover:border-[#C46D53]'
                        }`}
                      >
                        <div className="font-semibold text-[11px] truncate">
                          {meta?.name || archId}
                        </div>
                        <div
                          className={`text-[10px] truncate mt-0.5 ${
                            isSelected ? 'text-[#FAF6F0]/80' : 'text-[#6D4548]'
                          }`}
                        >
                          {meta?.direction || meta?.summary || ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Menu Pricing Style & Numbering Style */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#D9C2B6]">
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-[#5D1F28] text-[11px]">
                    Slide 2 Pricing Style
                  </span>
                  <select
                    value={preferences.pricingStyle || 'ledger_rows'}
                    onChange={(e) =>
                      setPreferences((p) => ({
                        ...p,
                        pricingStyle: e.target.value as PricingStyleId,
                      }))
                    }
                    className="p-2 rounded border border-[#D9C2B6] bg-white text-xs text-[#361318]"
                  >
                    {PRICING_STYLE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-[#5D1F28] text-[11px]">
                    Step Numbering Style
                  </span>
                  <select
                    value={preferences.numberingStyle || 'circled_seal'}
                    onChange={(e) =>
                      setPreferences((p) => ({
                        ...p,
                        numberingStyle: e.target.value as NumberingStyleId,
                      }))
                    }
                    className="p-2 rounded border border-[#D9C2B6] bg-white text-xs text-[#361318]"
                  >
                    {NUMBERING_STYLE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Frame, Scrim & Length Controls */}
              <div className="flex flex-col gap-3 pt-3 border-t border-[#D9C2B6]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#5D1F28]">Editorial Frame Border</span>
                  <button
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, showFrameBorder: !p.showFrameBorder }))
                    }
                    className={`px-3 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                      preferences.showFrameBorder
                        ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                        : 'bg-white text-[#6D4548] border-[#D9C2B6]'
                    }`}
                  >
                    {preferences.showFrameBorder ? 'Shown' : 'Hidden'}
                  </button>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-[#5D1F28]">Backdrop Contrast Scrim</span>
                    <span className="tabular-nums text-[#6D4548]">
                      {preferences.scrimIntensity ?? 52}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={80}
                    value={preferences.scrimIntensity ?? 52}
                    onChange={(e) =>
                      setPreferences((p) => ({
                        ...p,
                        scrimIntensity: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#5D1F28]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#5D1F28]">Carousel Deck Length</span>
                  <div className="flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5">
                    {([7, 5] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          setPreferences((p) => ({ ...p, carouselSlideCount: cnt }));
                          if (activeSlide > cnt) setActiveSlide(cnt as 5 | 7);
                        }}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-xs cursor-pointer ${
                          slideCount === cnt ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                        }`}
                      >
                        {cnt} Slides
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TEXT, PRICING & TYPOGRAPHY */}
          {inspectorTab === 'text' && (
            <div className="flex flex-col gap-5">
              {/* Font Selection Bar (Includes Times New Roman prominently) */}
              <div className="p-3 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-semibold text-sm text-[#5D1F28]">
                    Typography &amp; Pairing
                  </span>
                  <span className="text-[10px] text-[#6D4548]">Applies across slides</span>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-[#5D1F28]">
                    Editorial Preset Pairing
                  </span>
                  <select
                    value={preferences.typographyPresetId || 'times_new_roman_classic'}
                    onChange={(e) => onApplyTypographyPreset(e.target.value as TypographyPresetId)}
                    className="p-2 rounded border border-[#D9C2B6] bg-white text-xs text-[#361318]"
                  >
                    {TYPOGRAPHY_PRESETS.map((tp) => (
                      <option key={tp.id} value={tp.id}>
                        {tp.name} — {tp.description}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-[#6D4548]">Heading Font</span>
                    <select
                      value={preferences.serifFont || 'timesnewroman'}
                      onChange={(e) =>
                        setPreferences((p) => ({
                          ...p,
                          serifFont: e.target.value as SerifFontType,
                        }))
                      }
                      className="p-1.5 rounded border border-[#D9C2B6] bg-white text-xs"
                    >
                      {STUDIO_FONT_FAMILIES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-[#6D4548]">Body Font</span>
                    <select
                      value={preferences.sansFont || 'timesnewroman'}
                      onChange={(e) =>
                        setPreferences((p) => ({
                          ...p,
                          sansFont: e.target.value as SansFontType,
                        }))
                      }
                      className="p-1.5 rounded border border-[#D9C2B6] bg-white text-xs"
                    >
                      {STUDIO_FONT_FAMILIES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-semibold text-[#6D4548]">Script</span>
                    <select
                      value={preferences.scriptFont || 'pinyon'}
                      onChange={(e) =>
                        setPreferences((p) => ({
                          ...p,
                          scriptFont: e.target.value as ScriptFontType,
                        }))
                      }
                      className="p-1.5 rounded border border-[#D9C2B6] bg-white text-xs"
                    >
                      <option value="greatvibes">Great Vibes</option>
                      <option value="pinyon">Pinyon Script</option>
                      <option value="allura">Allura</option>
                      <option value="alexbrush">Alex Brush</option>
                      <option value="sacramento">Sacramento</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, headingItalic: !p.headingItalic }))
                    }
                    className={`mt-4 py-1.5 rounded border text-[11px] font-semibold cursor-pointer ${
                      preferences.headingItalic
                        ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                        : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
                    }`}
                  >
                    Italic Title
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPreferences((p) => ({ ...p, headingUppercase: !p.headingUppercase }))
                    }
                    className={`mt-4 py-1.5 rounded border text-[11px] font-semibold cursor-pointer ${
                      preferences.headingUppercase
                        ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                        : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
                    }`}
                  >
                    Uppercase
                  </button>
                </div>
              </div>

              {/* All Slide Copy & Rose Tier Pricing Editor */}
              <SlideEditorAccordion
                carouselData={carouselData}
                setCarouselData={setCarouselData}
                activeSlide={activeSlide}
                slideCount={slideCount}
                onFocusSlide={(sid) => setActiveSlide(sid)}
                onUpdateAllFooters={onUpdateAllFooters}
              />
            </div>
          )}

          {/* TAB 3: PHOTOGRAPHY */}
          {inspectorTab === 'photography' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28]">
                    Real Flower Photography
                  </h3>
                  <p className="text-[11px] text-[#6D4548]">
                    13 pure botanical photographs — crop, zoom, or upload custom stems.
                  </p>
                </div>
                <div className="flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPhotoScope('all')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      photoScope === 'all' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    All Slides
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoScope('current')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      photoScope === 'current' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    Slide {activeSlide}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => customPhotoInputRef.current?.click()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-[#5D1F28] hover:bg-[#361318] text-white font-semibold text-xs cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Studio Photo
                </button>
                <button
                  type="button"
                  onClick={onOpenAssetLibrary}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] font-semibold text-xs cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Asset Library
                </button>
              </div>

              {/* Framing Sliders */}
              <div className="p-3 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] flex flex-col gap-2.5">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-semibold text-[#5D1F28]">Zoom Scale</span>
                    <span className="tabular-nums text-[#6D4548]">
                      {Math.round((activePhotoPlacement.scale || 1) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={180}
                    value={Math.round((activePhotoPlacement.scale || 1) * 100)}
                    onChange={(e) =>
                      onUpdateSlidePhoto({ scale: Number(e.target.value) / 100 }, 'current')
                    }
                    className="w-full accent-[#5D1F28]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="font-semibold text-[#5D1F28]">Crop X</span>
                      <span className="tabular-nums text-[#6D4548]">{activePhotoPlacement.posX}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={activePhotoPlacement.posX}
                      onChange={(e) =>
                        onUpdateSlidePhoto({ posX: Number(e.target.value) }, 'current')
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="font-semibold text-[#5D1F28]">Crop Y</span>
                      <span className="tabular-nums text-[#6D4548]">{activePhotoPlacement.posY}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={activePhotoPlacement.posY}
                      onChange={(e) =>
                        onUpdateSlidePhoto({ posY: Number(e.target.value) }, 'current')
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </div>
                </div>
              </div>

              {/* Photo Thumbnails */}
              <div className="grid grid-cols-2 gap-2.5">
                {FLORAL_PHOTO_LIST.map((photo) => {
                  const isActive = activePhotoPlacement.photoId === photo.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() =>
                        onUpdateSlidePhoto(
                          { photoId: photo.id, scale: 1, posX: 50, posY: 50 },
                          photoScope
                        )
                      }
                      className={`rounded-sm border overflow-hidden text-left cursor-pointer transition-all bg-white ${
                        isActive
                          ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]'
                          : 'border-[#D9C2B6] hover:border-[#C46D53]'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-[#F4EDE3] relative">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        {isActive && (
                          <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-sm bg-[#5D1F28] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div className="p-2">
                        <div className="font-semibold text-[#5D1F28] text-[11px] truncate">
                          {photo.title}
                        </div>
                        <div className="text-[10px] text-[#6D4548] truncate">{photo.subject}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: MIXED-MEDIA ARTWORK LAYERS */}
          {inspectorTab === 'layers' && (
            <MixedMediaLayerPanel
              activeSlide={activeSlide}
              layers={activeLayers}
              selectedLayerId={selectedLayerId}
              colors={brandColors}
              onSelectLayer={setSelectedLayerId}
              onAddLayer={onAddLayer}
              onUpdateLayer={onUpdateLayer}
              onMoveOrder={onMoveLayerOrder}
              onDuplicateLayer={onDuplicateLayer}
              onDeleteLayer={onDeleteLayer}
              onClearAllLayers={onClearLayers}
              triggerNotification={triggerNotification}
            />
          )}

          {/* TAB 5: BRAND THEME & LOGO */}
          {inspectorTab === 'brand' && (
            <div className="flex flex-col gap-5">
              {/* Two Strict Brand Themes */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#5D1F28] mb-1">
                  Atelier Color System
                </h3>
                <p className="text-[11px] text-[#6D4548] mb-3">
                  Strictly two curated house palettes across all templates and exports.
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {BRAND_THEMES.map((theme) => {
                    const isSelected = preferences.themeId === theme.id;
                    const swatches = [
                      theme.colors.terracotta,
                      theme.colors.deepAccent,
                      theme.colors.mutedAccent,
                      theme.colors.primarySurface,
                      theme.colors.metallicAccent,
                    ];
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => onSelectTheme(theme.id)}
                        className={`p-3 rounded-sm border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FAF6F0] border-[#5D1F28] ring-2 ring-[#5D1F28]'
                            : 'bg-white border-[#D9C2B6] hover:border-[#C46D53]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-serif font-semibold text-sm text-[#5D1F28]">
                            {theme.name}
                          </span>
                          <div className="flex items-center gap-1">
                            {swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-3.5 h-3.5 rounded-xs border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-[#6D4548]">{theme.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Master Logo & Scope */}
              <div className="pt-4 border-t border-[#D9C2B6] flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-sm font-semibold text-[#5D1F28]">
                    Official Logo Signature
                  </h4>
                  <button
                    type="button"
                    onClick={onRequestUploadLogo}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#D9C2B6] bg-[#FAF6F0] text-[11px] font-semibold text-[#5D1F28] cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    Upload Logo
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {BRAND_LOGO_OPTIONS.map((opt) => {
                    const isSelected = brandAssets.activeLogoId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectGlobalLogo(opt.id)}
                        className={`p-2 rounded-sm border text-left cursor-pointer ${
                          isSelected
                            ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                            : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                        }`}
                      >
                        <div className="aspect-square bg-white rounded-xs border border-[#D9C2B6] p-1.5 flex items-center justify-center mb-1.5">
                          <img
                            src={opt.url}
                            alt={opt.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="text-[10px] font-semibold text-[#5D1F28] truncate">
                          {opt.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-[#5D1F28]">
                    Slide Logo Placement
                  </span>
                  <select
                    value={preferences.logoPlacement || 'cover_only'}
                    onChange={(e) =>
                      setPreferences((p) => ({
                        ...p,
                        logoPlacement: e.target.value as LogoPlacementScope,
                      }))
                    }
                    className="p-2 rounded border border-[#D9C2B6] bg-white text-xs"
                  >
                    <option value="cover_only">Cover Slide Only (Slide 1)</option>
                    <option value="cover_and_closing">Cover &amp; Closing Call (Slides 1 &amp; 6)</option>
                    <option value="all_slides">All Slides</option>
                    <option value="none">Hide Corner Logo</option>
                  </select>
                </label>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="font-semibold text-[#5D1F28]">Logo Height Scale</span>
                    <span className="tabular-nums text-[#6D4548]">
                      {(preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw).toFixed(1)} cqw
                    </span>
                  </div>
                  <input
                    type="range"
                    min={LOGO_GUIDELINES.minHeightCqw * 10}
                    max={LOGO_GUIDELINES.maxHeightCqw * 10}
                    value={Math.round(
                      (preferences.logoHeightCqw ?? LOGO_GUIDELINES.defaultHeightCqw) * 10
                    )}
                    onChange={(e) =>
                      setPreferences((p) => ({
                        ...p,
                        logoHeightCqw: Number(e.target.value) / 10,
                      }))
                    }
                    className="w-full accent-[#5D1F28]"
                  />
                </div>

                {/* Per-Slide Logo Override */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#5D1F28]">
                    Slide {activeSlide} Logo Override
                  </span>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={preferences.slideLogos?.[activeSlide] || ''}
                      onChange={(e) => {
                        if (e.target.value) {
                          onSelectSlideLogo(activeSlide, e.target.value as BrandLogoId);
                        }
                      }}
                      className="p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
                    >
                      <option value="">Follow Master Logo</option>
                      {BRAND_LOGO_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                    {preferences.slideLogos && Object.keys(preferences.slideLogos).length > 0 && (
                      <button
                        type="button"
                        onClick={onClearSlideLogoOverrides}
                        className="px-2 py-1 text-[10px] font-semibold text-[#8E1B24] border border-[#D9C2B6] rounded cursor-pointer"
                      >
                        Sync All
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SURFACE TEXTURE */}
          {inspectorTab === 'texture' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28]">
                    Paper &amp; Material Textures
                  </h3>
                  <p className="text-[11px] text-[#6D4548]">
                    Renders identically across live preview, PNG/JPEG/PDF &amp; Motion exports.
                  </p>
                </div>
                <div className="flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTextureScope('all')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      textureScope === 'all' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    All Slides
                  </button>
                  <button
                    type="button"
                    onClick={() => setTextureScope('current')}
                    className={`px-2 py-1 text-[10px] font-semibold rounded-xs cursor-pointer ${
                      textureScope === 'current' ? 'bg-[#5D1F28] text-white' : 'text-[#6D4548]'
                    }`}
                  >
                    Slide {activeSlide}
                  </button>
                </div>
              </div>

              {/* Active Texture Sliders */}
              <div className="p-3 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#5D1F28] flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" />
                    {activeTextureConfig.textureId === 'none'
                      ? 'Clean Surface (No Texture)'
                      : TEXTURE_PRESETS.find((t) => t.id === activeTextureConfig.textureId)?.name ||
                        activeTextureConfig.textureId}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={activeTextureConfig.textureId === 'none'}
                      onClick={() =>
                        onUpdateTexture(
                          { ...activeTextureConfig, visible: !activeTextureConfig.visible },
                          textureScope
                        )
                      }
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] bg-white text-[10px] font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      {activeTextureConfig.visible ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <EyeOff className="w-3 h-3" />
                      )}
                      {activeTextureConfig.visible ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      disabled={activeTextureConfig.textureId === 'none'}
                      onClick={() => onRemoveTexture(textureScope)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#D9C2B6] bg-white text-[10px] font-semibold text-[#8E1B24] disabled:opacity-40 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span>Opacity</span>
                      <span className="tabular-nums">{activeTextureConfig.opacity ?? 45}%</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={100}
                      disabled={activeTextureConfig.textureId === 'none'}
                      value={activeTextureConfig.opacity ?? 45}
                      onChange={(e) =>
                        onUpdateTexture(
                          {
                            ...activeTextureConfig,
                            opacity: Number(e.target.value),
                            visible: true,
                          },
                          textureScope
                        )
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span>Scale</span>
                      <span className="tabular-nums">{activeTextureConfig.scale ?? 100}%</span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={220}
                      step={5}
                      disabled={activeTextureConfig.textureId === 'none'}
                      value={activeTextureConfig.scale ?? 100}
                      onChange={(e) =>
                        onUpdateTexture(
                          { ...activeTextureConfig, scale: Number(e.target.value) },
                          textureScope
                        )
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <label className="flex flex-col gap-0.5 text-[10px]">
                    <span>Offset X ({activeTextureConfig.posX ?? 50}%)</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      disabled={activeTextureConfig.textureId === 'none'}
                      value={activeTextureConfig.posX ?? 50}
                      onChange={(e) =>
                        onUpdateTexture(
                          { ...activeTextureConfig, posX: Number(e.target.value) },
                          textureScope
                        )
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </label>
                  <label className="flex flex-col gap-0.5 text-[10px]">
                    <span>Offset Y ({activeTextureConfig.posY ?? 50}%)</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      disabled={activeTextureConfig.textureId === 'none'}
                      value={activeTextureConfig.posY ?? 50}
                      onChange={(e) =>
                        onUpdateTexture(
                          { ...activeTextureConfig, posY: Number(e.target.value) },
                          textureScope
                        )
                      }
                      className="w-full accent-[#5D1F28]"
                    />
                  </label>
                  <label className="flex flex-col gap-0.5 text-[10px]">
                    <span>Blend Mode</span>
                    <select
                      disabled={activeTextureConfig.textureId === 'none'}
                      value={activeTextureConfig.blendMode ?? 'multiply'}
                      onChange={(e) =>
                        onUpdateTexture(
                          {
                            ...activeTextureConfig,
                            blendMode: e.target.value as TextureBlendMode,
                          },
                          textureScope
                        )
                      }
                      className="p-1 rounded border border-[#D9C2B6] bg-white text-[11px]"
                    >
                      <option value="multiply">Multiply</option>
                      <option value="overlay">Overlay</option>
                      <option value="soft-light">Soft Light</option>
                      <option value="screen">Screen</option>
                      <option value="normal">Normal</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Signature Texture Presets */}
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#5D1F28] text-[11px] uppercase tracking-wider">
                  Surface Presets ({TEXTURE_PRESETS.length})
                </span>
                <button
                  type="button"
                  onClick={onOpenTextureBrowserModal}
                  className="text-[11px] font-semibold text-[#C46D53] hover:text-[#5D1F28] cursor-pointer"
                >
                  Open Expanded View →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {texturePreviews.map(({ preset, tileUrl }) => {
                  const isActive =
                    activeTextureConfig.textureId === preset.id && activeTextureConfig.visible;
                  const coverSpread = isCoverSpreadTexture(preset.id);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateTexture(
                          {
                            textureId: preset.id,
                            visible: true,
                            opacity: preset.defaultOpacity,
                            scale: 100,
                            posX: 50,
                            posY: 50,
                            blendMode:
                              preset.category === 'grain'
                                ? 'overlay'
                                : preset.category === 'overlay'
                                ? 'screen'
                                : 'multiply',
                          },
                          textureScope
                        )
                      }
                      className={`p-2 rounded-sm border text-left cursor-pointer transition-all bg-white ${
                        isActive
                          ? 'border-[#5D1F28] ring-2 ring-[#5D1F28]'
                          : 'border-[#D9C2B6] hover:border-[#C46D53]'
                      }`}
                    >
                      <div
                        className="h-14 w-full rounded-xs border border-[#D9C2B6] relative overflow-hidden mb-1.5 flex items-center justify-center"
                        style={{
                          backgroundColor:
                            preset.id === 'fabric_velvet' || preset.id === 'overlay_light_leaks'
                              ? '#3D0A12'
                              : brandColors.primarySurface,
                        }}
                      >
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage: tileUrl ? `url("${tileUrl}")` : preset.cssStyle,
                            backgroundRepeat: coverSpread ? 'no-repeat' : 'repeat',
                            backgroundSize: coverSpread ? '100% 100%' : '110px 110px',
                            opacity: Math.max(0.55, preset.defaultOpacity / 100),
                            mixBlendMode:
                              preset.category === 'grain'
                                ? 'overlay'
                                : preset.category === 'overlay'
                                ? 'screen'
                                : 'multiply',
                          }}
                        />
                        <span
                          className="relative font-serif italic text-xs"
                          style={{
                            color:
                              preset.id === 'fabric_velvet' || preset.id === 'overlay_light_leaks'
                                ? '#FAF6F0'
                                : brandColors.deepAccent,
                          }}
                        >
                          Grace &amp; Vine
                        </span>
                      </div>
                      <div className="font-semibold text-[11px] text-[#5D1F28] truncate">
                        {preset.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeTextureConfig.textureId !== 'none' && (
                <button
                  type="button"
                  onClick={() => onRemoveTexture(textureScope)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] text-xs font-semibold text-[#8E1B24] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Clear Texture ({textureScope === 'all' ? 'Entire Carousel' : `Slide ${activeSlide}`})
                </button>
              )}
            </div>
          )}

          {/* TAB 7: QUICK EXPORT */}
          {inspectorTab === 'export' && (
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#5D1F28]">
                  Export Slides &amp; Lookbook
                </h3>
                <p className="text-[11px] text-[#6D4548]">
                  High-resolution output preserving live fonts, photography, textures, and layers.
                </p>
              </div>

              <div>
                <span className="text-[11px] font-semibold text-[#5D1F28] block mb-1.5">
                  Image Format
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['jpeg', 'png', 'webp'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setExportFormat(fmt)}
                      className={`py-2 rounded-sm border text-xs font-semibold uppercase cursor-pointer ${
                        exportFormat === fmt
                          ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                          : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => onExportSingle(activeSlide, exportFormat)}
                  className="w-full py-2.5 px-3 rounded-sm bg-[#5D1F28] hover:bg-[#361318] text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  Download Slide {activeSlide} ({exportFormat.toUpperCase()})
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => onExportAllZip(exportFormat)}
                  className="w-full py-2.5 px-3 rounded-sm border border-[#5D1F28] bg-[#FAF6F0] hover:bg-[#F3EBE0] text-[#5D1F28] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Archive className="w-4 h-4" />
                  Download All {slideCount} Slides (ZIP)
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={onExportPdf}
                  className="w-full py-2.5 px-3 rounded-sm border border-[#D9C2B6] bg-white hover:border-[#5D1F28] text-[#5D1F28] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <FileText className="w-4 h-4" />
                  Download PDF Lookbook ({slideCount} Pages)
                </button>

                <button
                  type="button"
                  disabled={isExporting}
                  onClick={() => onExportAllImages(exportFormat)}
                  className="w-full py-2 px-3 rounded-sm border border-[#D9C2B6] bg-white hover:border-[#C46D53] text-[#6D4548] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  Save Each Slide Separately ({exportFormat.toUpperCase()})
                </button>
              </div>

              <div className="pt-3 border-t border-[#D9C2B6]">
                <button
                  type="button"
                  onClick={onOpenExportsWorkspace}
                  className="text-xs font-semibold text-[#C46D53] hover:text-[#5D1F28] cursor-pointer"
                >
                  Open Exports Vault &amp; History →
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
