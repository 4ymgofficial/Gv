import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Eye,
  LayoutTemplate,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  CampaignPreset,
  CarouselData,
  CategoryId,
  LayoutArchetypeId,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import {
  ARCHETYPE_FAMILY_MAP,
  CORE_MASTER_ARCHETYPE_IDS,
  CURATED_CATEGORY_PRESETS,
  LAYOUT_ARCHETYPE_LABELS,
  LAYOUT_FAMILY_LABELS,
  LayoutFamilyId,
  TEMPLATE_CATEGORIES,
} from '../data/curatedTemplates';
import { getThemeById } from '../brand/brandSystem';
import { ScaledSlideThumbnail } from './ScaledSlideThumbnail';
import { SlideRenderer } from './SlideRenderer';

const SAVED_DESIGNS_KEY = 'gv_saved_design_ids_v1';

interface DesignLibraryWorkspaceProps {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
  brandAssets: BrandAssetsState;
  aspectRatio: SlideAspectRatio;
  activePreset: CampaignPreset | null;
  hasPreviousSnapshot: boolean;
  onApplyPreset: (preset: CampaignPreset, preserveCustomPricing?: boolean) => void;
  onApplyLayoutArchetype: (archetypeId: LayoutArchetypeId, applyAllSlides?: boolean) => void;
  onRevertPrevious: () => void;
  onOpenCreate: () => void;
}

export const DesignLibraryWorkspace: React.FC<DesignLibraryWorkspaceProps> = ({
  carouselData,
  preferences,
  brandColors,
  brandAssets,
  aspectRatio,
  activePreset,
  hasPreviousSnapshot,
  onApplyPreset,
  onApplyLayoutArchetype,
  onRevertPrevious,
  onOpenCreate,
}) => {
  const [libraryMode, setLibraryMode] = useState<'curated' | 'layouts'>('curated');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'saved' | CategoryId>('all');
  const [selectedLayoutFamily, setSelectedLayoutFamily] = useState<LayoutFamilyId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [preserveCustomPricing, setPreserveCustomPricing] = useState<boolean>(true);
  const [previewPreset, setPreviewPreset] = useState<CampaignPreset | null>(null);
  const [previewSlideIdx, setPreviewSlideIdx] = useState<number>(1);
  const [previewArchetype, setPreviewArchetype] = useState<LayoutArchetypeId | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_DESIGNS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore quota
    }
  }, [savedIds]);

  const toggleSaveDesign = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURATED_CATEGORY_PRESETS.filter((preset) => {
      if (selectedCategory === 'saved') {
        if (!savedIds.includes(preset.id)) return false;
      } else if (selectedCategory !== 'all') {
        if (preset.categoryId !== selectedCategory) return false;
      }
      if (selectedLayoutFamily !== 'all') {
        const fam = ARCHETYPE_FAMILY_MAP[preset.layoutArchetype] || 'editorial';
        if (fam !== selectedLayoutFamily) return false;
      }
      if (q) {
        const archMeta = LAYOUT_ARCHETYPE_LABELS[preset.layoutArchetype];
        const hay = `${preset.name} ${preset.description} ${preset.badge} ${archMeta?.name || ''} ${archMeta?.direction || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedLayoutFamily, searchQuery, savedIds]);

  const filteredMasterLayouts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CORE_MASTER_ARCHETYPE_IDS.filter((archId) => {
      if (selectedLayoutFamily !== 'all') {
        if ((ARCHETYPE_FAMILY_MAP[archId] || 'editorial') !== selectedLayoutFamily) {
          return false;
        }
      }
      if (q) {
        const meta = LAYOUT_ARCHETYPE_LABELS[archId];
        const hay = `${meta?.name || ''} ${meta?.direction || ''} ${meta?.summary || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedLayoutFamily, searchQuery]);

  const buildPresetPreviewPrefs = (preset: CampaignPreset): StylePreferences => {
    const presetTheme = getThemeById(preset.themeId);
    const nextPhotos = { ...preferences.slidePhotos };
    nextPhotos[1] = { photoId: preset.defaultPhotoId, scale: 1, posX: 50, posY: 50 };
    if (preset.slidePhotos) {
      Object.entries(preset.slidePhotos).forEach(([k, photoId]) => {
        if (photoId) {
          nextPhotos[Number(k)] = { photoId, scale: 1, posX: 50, posY: 50 };
        }
      });
    }
    return {
      ...preferences,
      themeId: presetTheme.id,
      layoutArchetype: preset.layoutArchetype,
      typographyPresetId: preset.typographyId,
      pricingStyle: preset.pricingStyle || preferences.pricingStyle,
      numberingStyle: preset.numberingStyle || preferences.numberingStyle,
      slideLayouts: undefined,
      slidePhotos: nextPhotos,
    };
  };

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Header & Mode Switch */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
            Unified Atelier Catalog
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-0.5">
            Design Library
          </h1>
          <p className="text-xs text-[#6D4548] mt-1 max-w-2xl">
            Categories define what campaign you are creating; Layouts define how your slides are composed. Preview genuine rendered designs or apply any master composition to your existing text.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-1">
            <button
              type="button"
              onClick={() => setLibraryMode('curated')}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                libraryMode === 'curated'
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#6D4548] hover:text-[#5D1F28]'
              }`}
            >
              Curated Designs ({CURATED_CATEGORY_PRESETS.length})
            </button>
            <button
              type="button"
              onClick={() => setLibraryMode('layouts')}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                libraryMode === 'layouts'
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#6D4548] hover:text-[#5D1F28]'
              }`}
            >
              Layout Compositions ({CORE_MASTER_ARCHETYPE_IDS.length})
            </button>
          </div>

          {hasPreviousSnapshot && (
            <button
              type="button"
              onClick={onRevertPrevious}
              className="px-3 py-2 rounded border border-[#D9C2B6] bg-white hover:bg-[#FAF6F0] text-xs font-semibold text-[#5D1F28] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C46D53]" />
              Revert Previous
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar: Search, Category (WHAT), Layout Family (HOW) & Price Safety */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-4 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6D4548] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search designs, layouts, styles or categories..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded focus:outline-none focus:border-[#5D1F28]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-[#5D1F28] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={preserveCustomPricing}
                onChange={(e) => setPreserveCustomPricing(e.target.checked)}
                className="accent-[#5D1F28] w-3.5 h-3.5"
              />
              <span>Keep my custom rose pricing &amp; order link</span>
            </label>

            <select
              value={selectedLayoutFamily}
              onChange={(e) => setSelectedLayoutFamily(e.target.value as LayoutFamilyId)}
              aria-label="Filter by layout family"
              className="px-3 py-2 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded font-medium text-[#5D1F28]"
            >
              {LAYOUT_FAMILY_LABELS.map((fam) => (
                <option key={fam.id} value={fam.id}>
                  Layout: {fam.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs (Shown cleanly in Curated Designs mode) */}
        {libraryMode === 'curated' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
              }`}
            >
              All Categories ({CURATED_CATEGORY_PRESETS.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('saved')}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 border flex items-center gap-1 transition-colors ${
                selectedCategory === 'saved'
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
              }`}
            >
              <Bookmark className="w-3 h-3" />
              Saved ({savedIds.length})
            </button>
            {TEMPLATE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 border transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* GRID VIEW 1: CURATED MASTER DESIGNS */}
      {libraryMode === 'curated' ? (
        filteredPresets.length === 0 ? (
          <div className="bg-white border border-[#D9C2B6] rounded-md p-10 text-center flex flex-col items-center gap-3">
            <p className="font-serif text-xl text-[#5D1F28]">No matching curated designs found</p>
            <p className="text-xs text-[#6D4548]">
              Clear your search filter or switch to another category or layout composition.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedLayoutFamily('all');
              }}
              className="px-4 py-2 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredPresets.map((preset) => {
              const presetTheme = getThemeById(preset.themeId);
              const previewPrefs = buildPresetPreviewPrefs(preset);
              const archMeta = LAYOUT_ARCHETYPE_LABELS[preset.layoutArchetype];
              const isCurrent = activePreset?.id === preset.id;
              const isSaved = savedIds.includes(preset.id);

              return (
                <div
                  key={preset.id}
                  className={`bg-white border rounded-md p-3.5 flex flex-col justify-between gap-3 transition-all ${
                    isCurrent
                      ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/30 shadow-md'
                      : 'border-[#D9C2B6] hover:border-[#5D1F28] hover:shadow-sm'
                  }`}
                >
                  <div>
                    <div className="relative rounded overflow-hidden border border-[#EAE0D5] group">
                      <ScaledSlideThumbnail
                        slideId={1}
                        data={preset.data}
                        preferences={previewPrefs}
                        colors={presetTheme.colors}
                        brandAssets={brandAssets}
                        aspectRatio={aspectRatio}
                      />
                      <button
                        type="button"
                        aria-label={isSaved ? 'Remove from saved designs' : 'Save design'}
                        onClick={() => toggleSaveDesign(preset.id)}
                        className={`absolute top-2 right-2 p-1.5 rounded border shadow-xs cursor-pointer transition-colors ${
                          isSaved
                            ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                            : 'bg-white/90 text-[#5D1F28] border-[#D9C2B6] hover:bg-white'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider font-semibold text-[#C46D53]">
                        <span className="truncate">
                          {preset.badge} · {archMeta?.direction || 'Editorial'}
                        </span>
                        {isCurrent && (
                          <span className="text-[#5D1F28] font-bold shrink-0">Active</span>
                        )}
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-[#5D1F28] leading-snug">
                        {preset.name}
                      </h3>
                      <p className="text-xs text-[#6D4548] line-clamp-2 leading-relaxed">
                        {preset.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F0E6DC]">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewPreset(preset);
                        setPreviewSlideIdx(1);
                      }}
                      className="py-2 px-2.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyPreset(preset, preserveCustomPricing);
                        onOpenCreate();
                      }}
                      className="py-2 px-2.5 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Use Design
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* GRID VIEW 2: 15 MASTER LAYOUT ARCHETYPES APPLIED TO ACTIVE CAMPAIGN */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredMasterLayouts.map((archId) => {
            const meta = LAYOUT_ARCHETYPE_LABELS[archId];
            const isCurrent = preferences.layoutArchetype === archId;
            const previewPrefs: StylePreferences = {
              ...preferences,
              layoutArchetype: archId,
              slideLayouts: undefined,
            };

            return (
              <div
                key={archId}
                className={`bg-white border rounded-md p-3.5 flex flex-col justify-between gap-3 transition-all ${
                  isCurrent
                    ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/30 shadow-md'
                    : 'border-[#D9C2B6] hover:border-[#5D1F28]'
                }`}
              >
                <div>
                  <div className="rounded overflow-hidden border border-[#EAE0D5]">
                    <ScaledSlideThumbnail
                      slideId={1}
                      data={carouselData}
                      preferences={previewPrefs}
                      colors={brandColors}
                      brandAssets={brandAssets}
                      aspectRatio={aspectRatio}
                    />
                  </div>
                  <div className="mt-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-semibold text-[#C46D53]">
                      <span>{meta.direction}</span>
                      {isCurrent && <span className="text-[#5D1F28] font-bold">Active</span>}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#5D1F28] leading-snug">
                      {meta.name}
                    </h3>
                    <p className="text-xs text-[#6D4548] line-clamp-2 leading-relaxed">
                      {meta.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F0E6DC]">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewArchetype(archId);
                      setPreviewSlideIdx(1);
                    }}
                    className="py-2 px-2.5 rounded border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Inspect
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyLayoutArchetype(archId, true);
                      onOpenCreate();
                    }}
                    className="py-2 px-2.5 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LayoutTemplate className="w-3.5 h-3.5" />
                    Apply Layout
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Multi-Slide Preview Modal for Curated Design or Layout Composition */}
      {(previewPreset || previewArchetype) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF6F0] border border-[#D9C2B6] rounded-md shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 bg-white border-b border-[#D9C2B6] flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C46D53] block">
                  {previewPreset
                    ? previewPreset.badge
                    : LAYOUT_ARCHETYPE_LABELS[previewArchetype!]?.direction}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#5D1F28]">
                  {previewPreset
                    ? previewPreset.name
                    : LAYOUT_ARCHETYPE_LABELS[previewArchetype!]?.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => {
                  setPreviewPreset(null);
                  setPreviewArchetype(null);
                }}
                className="p-2 rounded border border-[#D9C2B6] text-[#5D1F28] hover:bg-[#FAF6F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 flex justify-center">
                <div className="w-full max-w-[380px] shadow-xl rounded overflow-hidden">
                  <SlideRenderer
                    slideId={previewSlideIdx}
                    data={previewPreset ? previewPreset.data : carouselData}
                    preferences={
                      previewPreset
                        ? buildPresetPreviewPrefs(previewPreset)
                        : { ...preferences, layoutArchetype: previewArchetype!, slideLayouts: undefined }
                    }
                    colors={
                      previewPreset
                        ? getThemeById(previewPreset.themeId).colors
                        : brandColors
                    }
                    brandAssets={brandAssets}
                    aspectRatio={aspectRatio}
                  />
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#6D4548] block mb-2">
                    Inspect Carousel Slides (1–7)
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPreviewSlideIdx(num)}
                        className={`py-2 px-2 rounded text-xs font-semibold border cursor-pointer ${
                          previewSlideIdx === num
                            ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                            : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
                        }`}
                      >
                        Slide {num}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#6D4548] leading-relaxed bg-white p-3.5 rounded border border-[#D9C2B6]">
                  {previewPreset
                    ? previewPreset.description
                    : LAYOUT_ARCHETYPE_LABELS[previewArchetype!]?.summary}
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (previewPreset) {
                        onApplyPreset(previewPreset, preserveCustomPricing);
                      } else if (previewArchetype) {
                        onApplyLayoutArchetype(previewArchetype, true);
                      }
                      setPreviewPreset(null);
                      setPreviewArchetype(null);
                      onOpenCreate();
                    }}
                    className="w-full py-2.5 px-4 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Use This Design in Create
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewPreset(null);
                      setPreviewArchetype(null);
                    }}
                    className="w-full py-2 px-4 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold cursor-pointer"
                  >
                    Back to Design Library
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
