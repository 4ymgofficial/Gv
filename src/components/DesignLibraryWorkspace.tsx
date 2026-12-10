import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check, Eye, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  CampaignPreset,
  CarouselData,
  LayoutArchetypeId,
  SlideAspectRatio,
  StylePreferences,
} from '../types';
import {
  CURATED_CATEGORY_PRESETS,
  LAYOUT_ARCHETYPE_LABELS,
} from '../data/curatedTemplates';
import { getThemeById } from '../brand/brandSystem';
import { ScaledSlideThumbnail } from './ScaledSlideThumbnail';
import { SlideRenderer } from './SlideRenderer';

const SAVED_DESIGNS_KEY = 'gv_saved_valentine_design_ids_v2';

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
  carouselData: _carouselData,
  preferences,
  brandColors: _brandColors,
  brandAssets,
  aspectRatio,
  activePreset,
  hasPreviousSnapshot,
  onApplyPreset,
  onRevertPrevious,
  onOpenCreate,
}) => {
  const [viewFilter, setViewFilter] = useState<'all' | 'saved'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [preserveCustomPricing, setPreserveCustomPricing] = useState<boolean>(true);
  const [previewPreset, setPreviewPreset] = useState<CampaignPreset | null>(null);
  const [previewSlideIdx, setPreviewSlideIdx] = useState<number>(1);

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
      if (viewFilter === 'saved' && !savedIds.includes(preset.id)) {
        return false;
      }
      if (q) {
        const archMeta = LAYOUT_ARCHETYPE_LABELS[preset.layoutArchetype];
        const hay = `${preset.name} ${preset.description} ${preset.badge} ${archMeta?.name || ''} ${archMeta?.direction || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [viewFilter, searchQuery, savedIds]);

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
      {/* Focused Valentine 2027 Preorder Collection Header */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C46D53] block">
            Grace &amp; Vine Floral · Exclusive Release
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-1">
            Valentine&apos;s Day 2027 Preorder Collection
          </h1>
          <p className="text-xs sm:text-sm text-[#6D4548] mt-1 max-w-2xl leading-relaxed">
            Ten master art directions crafted for your Valentine preorder carousel—each with seven individually composed slides ready to inspect, edit, and export.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded border border-[#D9C2B6] bg-[#FAF6F0] p-1">
            <button
              type="button"
              onClick={() => setViewFilter('all')}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                viewFilter === 'all'
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#6D4548] hover:text-[#5D1F28]'
              }`}
            >
              All Master Designs ({CURATED_CATEGORY_PRESETS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('saved')}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                viewFilter === 'saved'
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#6D4548] hover:text-[#5D1F28]'
              }`}
            >
              <Bookmark className="w-3 h-3" />
              Saved ({savedIds.length})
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

      {/* Compact Utility Bar: Search + Custom Pricing Lock */}
      <div className="bg-white border border-[#D9C2B6] rounded-md px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#6D4548] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by mood, art direction, or editorial style..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded focus:outline-none focus:border-[#5D1F28]"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-[#5D1F28] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={preserveCustomPricing}
            onChange={(e) => setPreserveCustomPricing(e.target.checked)}
            className="accent-[#5D1F28] w-3.5 h-3.5"
          />
          <span>Keep my custom rose pricing &amp; order link when applying</span>
        </label>
      </div>

      {/* 10 Master Valentine Designs Gallery Grid */}
      {filteredPresets.length === 0 ? (
        <div className="bg-white border border-[#D9C2B6] rounded-md p-10 text-center flex flex-col items-center gap-3">
          <p className="font-serif text-xl text-[#5D1F28]">No matching Valentine designs found</p>
          <p className="text-xs text-[#6D4548]">
            Clear your search filter or switch back to All Master Designs.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setViewFilter('all');
            }}
            className="px-4 py-2 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
          >
            Show All 10 Master Designs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredPresets.map((preset, index) => {
            const presetTheme = getThemeById(preset.themeId);
            const previewPrefs = buildPresetPreviewPrefs(preset);
            const isCurrent = activePreset?.id === preset.id;
            const isSaved = savedIds.includes(preset.id);
            const designNum = String(index + 1).padStart(2, '0');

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
                      <span className="truncate tabular-nums">
                        {preset.badge || `Design ${designNum}`} · {presetTheme.name}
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
                    Preview 7 Slides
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
                    Edit Campaign
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Multi-Slide 1–7 Preview Modal */}
      {previewPreset && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF6F0] border border-[#D9C2B6] rounded-md shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 bg-white border-b border-[#D9C2B6] flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C46D53] block">
                  {previewPreset.badge} · {getThemeById(previewPreset.themeId).name}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#5D1F28]">
                  {previewPreset.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreviewPreset(null)}
                className="p-2 rounded border border-[#D9C2B6] text-[#5D1F28] hover:bg-[#FAF6F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 flex justify-center">
                <div className="w-full max-w-[390px] shadow-xl rounded overflow-hidden">
                  <SlideRenderer
                    slideId={previewSlideIdx}
                    data={previewPreset.data}
                    preferences={buildPresetPreviewPrefs(previewPreset)}
                    colors={getThemeById(previewPreset.themeId).colors}
                    brandAssets={brandAssets}
                    aspectRatio={aspectRatio}
                  />
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#6D4548] block mb-2">
                    Inspect All 7 Carousel Slides
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPreviewSlideIdx(num)}
                        className={`py-2 px-2 rounded text-xs font-semibold border cursor-pointer tabular-nums ${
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

                {/* Live Mini Filmstrip of all 7 slides */}
                <div className="grid grid-cols-7 gap-1 bg-white p-2 rounded border border-[#D9C2B6]">
                  {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPreviewSlideIdx(num)}
                      className={`rounded-xs overflow-hidden border cursor-pointer transition-all ${
                        previewSlideIdx === num
                          ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]'
                          : 'border-[#EAE0D5] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ScaledSlideThumbnail
                        slideId={num}
                        data={previewPreset.data}
                        preferences={buildPresetPreviewPrefs(previewPreset)}
                        colors={getThemeById(previewPreset.themeId).colors}
                        brandAssets={brandAssets}
                        aspectRatio="4:5"
                        targetWidth={56}
                      />
                    </button>
                  ))}
                </div>

                <p className="text-xs text-[#6D4548] leading-relaxed bg-white p-3.5 rounded border border-[#D9C2B6]">
                  {previewPreset.description}
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPreset(previewPreset, preserveCustomPricing);
                      setPreviewPreset(null);
                      onOpenCreate();
                    }}
                    className="w-full py-2.5 px-4 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Edit This Campaign in Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewPreset(null)}
                    className="w-full py-2 px-4 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] text-xs font-semibold cursor-pointer"
                  >
                    Back to Valentine Collection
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
