import React from 'react';
import {
  ArrowRight,
  Download,
  Film,
  Layers,
  LayoutGrid,
  Palette,
  Sparkles,
} from 'lucide-react';
import {
  BrandAssetsState,
  BrandColors,
  CampaignPreset,
  CarouselData,
  SlideAspectRatio,
  StylePreferences,
  TemplateTheme,
} from '../types';
import { CURATED_CATEGORY_PRESETS, LAYOUT_ARCHETYPE_LABELS } from '../data/curatedTemplates';
import { getThemeById } from '../brand/brandSystem';
import { ScaledSlideThumbnail } from './ScaledSlideThumbnail';

interface HomeWorkspaceProps {
  carouselData: CarouselData;
  preferences: StylePreferences;
  brandColors: BrandColors;
  brandAssets: BrandAssetsState;
  activeTheme: TemplateTheme;
  activePreset: CampaignPreset | null;
  aspectRatio: SlideAspectRatio;
  slideCount: 5 | 7;
  onOpenCreate: (slideId?: number) => void;
  onOpenDesignLibrary: () => void;
  onOpenBrandStudio: () => void;
  onOpenAssetLibrary: () => void;
  onOpenCampaignStudio: () => void;
  onOpenExports: () => void;
  onApplyPreset: (preset: CampaignPreset) => void;
}

export const HomeWorkspace: React.FC<HomeWorkspaceProps> = ({
  carouselData,
  preferences,
  brandColors,
  brandAssets,
  activeTheme,
  activePreset,
  aspectRatio,
  slideCount,
  onOpenCreate,
  onOpenDesignLibrary,
  onOpenBrandStudio,
  onOpenAssetLibrary,
  onOpenCampaignStudio,
  onOpenExports,
  onApplyPreset,
}) => {
  const slideNumbers = Array.from({ length: slideCount }, (_, i) => i + 1);
  const featuredDesigns = CURATED_CATEGORY_PRESETS.slice(0, 4);
  const activeArchetypeLabel =
    LAYOUT_ARCHETYPE_LABELS[preferences.layoutArchetype]?.name || preferences.layoutArchetype;

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-8">
      {/* Atelier Hero & Active Campaign Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-[#D9C2B6] rounded-md p-5 sm:p-7 shadow-sm">
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
              <span>Grace &amp; Vine Floral Atelier</span>
              <span>·</span>
              <span>{activeTheme.name}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5D1F28] tracking-tight leading-[1.08]">
              {activePreset?.name || carouselData.slide1.headline || "Valentine's Day 2027 Studio"}
            </h1>
            <p className="text-sm text-[#6D4548] max-w-2xl leading-relaxed">
              Compose cohesive botanical carousels, adjust editorial layouts and surface textures,
              export crisp print-grade graphics, or render compressed 40-second motion reels with
              piano score.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3 bg-[#FAF6F0] border border-[#D9C2B6] rounded">
              <span className="text-[10px] uppercase tracking-widest text-[#6D4548] block">
                Active Format
              </span>
              <span className="text-sm font-semibold text-[#5D1F28] mt-0.5 block">
                {aspectRatio} · {slideCount} Slides
              </span>
            </div>
            <div className="p-3 bg-[#FAF6F0] border border-[#D9C2B6] rounded">
              <span className="text-[10px] uppercase tracking-widest text-[#6D4548] block">
                Composition
              </span>
              <span className="text-sm font-semibold text-[#5D1F28] mt-0.5 block truncate">
                {activeArchetypeLabel}
              </span>
            </div>
            <div className="p-3 bg-[#FAF6F0] border border-[#D9C2B6] rounded">
              <span className="text-[10px] uppercase tracking-widest text-[#6D4548] block">
                Rose Menu Tiers
              </span>
              <span className="text-sm font-semibold text-[#5D1F28] mt-0.5 block tabular-nums">
                {carouselData.slide2.roseTiers?.length || 8} Tiers (25–200)
              </span>
            </div>
            <div className="p-3 bg-[#FAF6F0] border border-[#D9C2B6] rounded">
              <span className="text-[10px] uppercase tracking-widest text-[#6D4548] block">
                Palette Theme
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                {[
                  brandColors.terracotta,
                  brandColors.deepAccent,
                  brandColors.mutedAccent,
                  brandColors.metallicAccent,
                ].map((hex, i) => (
                  <span
                    key={i}
                    className="w-3.5 h-3.5 rounded-xs border border-[#D9C2B6]"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onOpenCreate(1)}
              className="px-4 py-2.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold flex items-center gap-2 hover:bg-[#48151E] cursor-pointer whitespace-nowrap shrink-0"
            >
              Resume in Create
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenDesignLibrary}
              className="px-4 py-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6] text-[#5D1F28] text-xs font-semibold flex items-center gap-2 hover:border-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#C46D53]" />
              Browse Design Library
            </button>
            <button
              type="button"
              onClick={onOpenCampaignStudio}
              className="px-4 py-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6] text-[#5D1F28] text-xs font-semibold flex items-center gap-2 hover:border-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Film className="w-3.5 h-3.5 text-[#C46D53]" />
              40s Motion Studio
            </button>
            <button
              type="button"
              onClick={onOpenExports}
              className="px-4 py-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6] text-[#5D1F28] text-xs font-semibold flex items-center gap-2 hover:border-[#5D1F28] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#B8965A]" />
              Exports Vault
            </button>
          </div>
        </div>

        {/* Cover Showcase Live Preview */}
        <div className="lg:col-span-5 flex items-center justify-center bg-[#FAF6F0] border border-[#D9C2B6] rounded p-4">
          <div className="w-full max-w-[260px] shadow-md rounded overflow-hidden">
            <ScaledSlideThumbnail
              slideId={1}
              data={carouselData}
              preferences={preferences}
              colors={brandColors}
              brandAssets={brandAssets}
              aspectRatio={aspectRatio}
            />
          </div>
        </div>
      </section>

      {/* Active Campaign Multi-Slide Storyboard Strip */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#5D1F28]">
              Active Carousel Sequence
            </h2>
            <p className="text-xs text-[#6D4548]">
              Click any slide to open it directly in Create for typography, photography, and texture adjustments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenCreate(2)}
            className="text-xs font-semibold text-[#5D1F28] hover:text-[#C46D53] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
          >
            Edit Menu &amp; Pricing
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {slideNumbers.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onOpenCreate(num)}
              className="group text-left bg-white border border-[#D9C2B6] hover:border-[#5D1F28] rounded p-2 transition-all cursor-pointer flex flex-col gap-1.5 shadow-xs hover:shadow-md"
            >
              <div className="w-full rounded-xs overflow-hidden border border-[#EAE0D5]">
                <ScaledSlideThumbnail
                  slideId={num}
                  data={carouselData}
                  preferences={preferences}
                  colors={brandColors}
                  brandAssets={brandAssets}
                  aspectRatio="4:5"
                />
              </div>
              <div className="flex items-center justify-between px-0.5">
                <span className="text-[11px] font-semibold text-[#5D1F28] group-hover:text-[#C46D53]">
                  Slide 0{num}
                </span>
                <span className="text-[10px] text-[#6D4548]">
                  {num === 1
                    ? 'Cover'
                    : num === 2
                    ? 'Menu'
                    : num === 3
                    ? 'Add-Ons'
                    : num === 4
                    ? 'Policies'
                    : num === 5
                    ? 'Order'
                    : num === 6
                    ? 'Closing'
                    : 'Terms'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Master Compositions (Genuine Live Thumbnails) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#5D1F28]">
              Valentine&apos;s Day 2027 Master Collection
            </h2>
            <p className="text-xs text-[#6D4548]">
              Four curated highlights from our ten art-directed Valentine 2027 preorder campaigns.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDesignLibrary}
            className="text-xs font-semibold text-[#5D1F28] hover:text-[#C46D53] flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
          >
            View All 10 Master Designs
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredDesigns.map((preset) => {
            const presetTheme = getThemeById(preset.themeId);
            const previewPrefs: StylePreferences = {
              ...preferences,
              themeId: presetTheme.id,
              layoutArchetype: preset.layoutArchetype,
              typographyPresetId: preset.typographyId,
              slidePhotos: {
                ...preferences.slidePhotos,
                1: { photoId: preset.defaultPhotoId, scale: 1, posX: 50, posY: 50 },
              },
            };
            return (
              <div
                key={preset.id}
                className="bg-white border border-[#D9C2B6] rounded-md p-3 flex flex-col justify-between gap-3 hover:border-[#5D1F28] transition-colors"
              >
                <div className="w-full rounded overflow-hidden border border-[#EAE0D5]">
                  <ScaledSlideThumbnail
                    slideId={1}
                    data={preset.data}
                    preferences={previewPrefs}
                    colors={presetTheme.colors}
                    brandAssets={brandAssets}
                    aspectRatio="4:5"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C46D53]">
                    {preset.badge} · {presetTheme.name}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28] leading-snug">
                    {preset.name}
                  </h3>
                  <p className="text-[11px] text-[#6D4548] line-clamp-2 leading-relaxed">
                    {preset.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyPreset(preset)}
                  className="w-full py-2 rounded bg-[#FAF6F0] border border-[#D9C2B6] hover:bg-[#5D1F28] hover:text-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Use This Design
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Workspace Quick Links */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onOpenBrandStudio}
          className="text-left p-4 bg-white border border-[#D9C2B6] hover:border-[#5D1F28] rounded-md flex items-start gap-3.5 cursor-pointer transition-colors"
        >
          <div className="w-10 h-10 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex items-center justify-center shrink-0">
            <Palette className="w-5 h-5 text-[#5D1F28]" />
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-[#5D1F28]">Brand Studio</h3>
            <p className="text-xs text-[#6D4548] mt-0.5 leading-relaxed">
              Manage the Grace &amp; Vine official logo, Tuscan Terracotta &amp; Sunset palettes, 2K transparent logo kits, and merch mockups.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenAssetLibrary}
          className="text-left p-4 bg-white border border-[#D9C2B6] hover:border-[#5D1F28] rounded-md flex items-start gap-3.5 cursor-pointer transition-colors"
        >
          <div className="w-10 h-10 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 text-[#C46D53]" />
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-[#5D1F28]">Asset Library</h3>
            <p className="text-xs text-[#6D4548] mt-0.5 leading-relaxed">
              Browse separated real floral photography, hand-painted &amp; vector botanical plates, ornaments, and paper textures.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenCampaignStudio}
          className="text-left p-4 bg-white border border-[#D9C2B6] hover:border-[#5D1F28] rounded-md flex items-start gap-3.5 cursor-pointer transition-colors"
        >
          <div className="w-10 h-10 rounded bg-[#FAF6F0] border border-[#D9C2B6] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-[#B8965A]" />
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-[#5D1F28]">Campaign Studio</h3>
            <p className="text-xs text-[#6D4548] mt-0.5 leading-relaxed">
              Produce compressed 40-second cinematic floral videos with piano audio and plan posts across Instagram &amp; TikTok.
            </p>
          </div>
        </button>
      </section>
    </div>
  );
};
