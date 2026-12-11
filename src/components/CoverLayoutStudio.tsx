import React, { useState } from 'react';
import { Check, Layers, Sparkles } from 'lucide-react';
import { BrandColors, LayoutArchetypeId } from '../types';
import { LAYOUT_ARCHETYPE_LABELS } from '../data/curatedTemplates';

interface CoverLayoutStudioProps {
  selectedArchetype: LayoutArchetypeId;
  colors: BrandColors;
  activeSlide: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  slideCount: number;
  slideLayouts?: Partial<Record<number, LayoutArchetypeId>>;
  onSelectSlide?: (slideId: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
  onSelectArchetype: (archetype: LayoutArchetypeId, scope: 'all' | 'current') => void;
  onSyncAllSlides?: () => void;
}

type LayoutFilter = 'all' | 'new' | 'core';
type LayoutScope = 'all' | 'current';

const MiniLayoutSchematic: React.FC<{
  archetype: LayoutArchetypeId;
  colors: BrandColors;
}> = ({ archetype, colors }) => {
  const accent = colors.deepAccent;
  const terra = colors.terracotta;
  const gold = colors.metallicAccent;
  const cream = colors.primarySurface;
  const roseBg = '#6B1D26';

  const renderInterior = () => {
    switch (archetype) {
      case 'valentine_book_flip_folio':
        return (
          <div className="flex-1 p-1 bg-[#EBE1D3] flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-[#FAF5ED] border border-[#BD9460] rounded-xs grid grid-cols-12 relative overflow-hidden shadow-xs">
              <div className="col-span-6 p-0.5 border-r border-[#BD9460]/40 flex flex-col justify-between relative">
                <div className="w-1 h-3 bg-[#5D1F28] absolute top-0 right-1" />
                <div className="w-3.5 h-0.5 bg-[#BD9460]" />
                <div className="space-y-0.5 my-0.5">
                  <div className="w-full h-0.5 bg-[#5D1F28]" />
                  <div className="w-3/4 h-0.5 bg-[#5D1F28]" />
                </div>
                <div className="w-full h-1 bg-white border border-[#BD9460]" />
              </div>
              <div className="col-span-6 p-0.5 flex flex-col items-center justify-center relative">
                <div className="w-full h-full bg-[#6B1D26] border border-[#BD9460]/60 relative flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#BD9460] absolute bottom-0.5 right-0.5" />
                </div>
              </div>
            </div>
          </div>
        );
      case 'valentine_couture_atelier':
        return (
          <div
            className="flex-1 p-1 flex flex-col items-center justify-between relative overflow-hidden"
            style={{
              backgroundColor: '#5E0E18',
              backgroundImage:
                'repeating-linear-gradient(90deg, #5E0E18 0px, #5E0E18 4px, #9E2A36 4px, #9E2A36 8px)',
            }}
          >
            <div className="w-9 h-1 bg-[#FBF5EC]" />
            <div className="relative flex items-center justify-center w-full flex-1 my-0.5">
              <div className="w-3.5 h-5 bg-[#FAF2E8] border border-[#C9A25D] -rotate-12 -mr-1.5 rounded-t-full" />
              <div className="w-5 h-6 bg-[#9E2A36] border-2 border-[#C9A25D] z-10 rounded-t-full" />
              <div className="w-3.5 h-5 bg-[#FAF2E8] border border-[#C9A25D] rotate-12 -ml-1.5 rounded-t-full" />
            </div>
            <div className="w-full h-2.5 bg-[#FBF5EC] border border-[#C9A25D]" />
          </div>
        );
      case 'valentine_maison_editorial':
        return (
          <div className="flex-1 grid grid-cols-12 overflow-hidden">
            <div className="col-span-6 p-1 flex flex-col justify-between" style={{ backgroundColor: '#4B1222' }}>
              <div className="w-full h-1.5 bg-[#FCF6F1]" />
              <div className="space-y-0.5">
                <div className="w-full h-0.5 bg-[#BD9460]" />
                <div className="w-full h-0.5 bg-[#BD9460]" />
                <div className="w-4/5 h-0.5 bg-[#BD9460]" />
              </div>
              <div className="w-5 h-1 bg-[#FCF6F1]" />
            </div>
            <div className="col-span-6 p-1 relative flex items-center justify-center" style={{ backgroundColor: '#FCF6F1' }}>
              <div className="w-full h-full rounded-t-full bg-[#6B1D26] border border-[#BD9460]" />
              <div className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-[#4B1222] border border-[#BD9460]" />
            </div>
          </div>
        );
      case 'valentine_postage':
        return (
          <div
            className="flex-1 p-1.5 flex items-center justify-center relative overflow-hidden"
            style={{
              backgroundColor: '#861922',
              backgroundImage:
                'repeating-linear-gradient(90deg, #861922 0px, #861922 4px, #B54E55 4px, #B54E55 8px)',
            }}
          >
            <div className="w-full h-full bg-[#FAF2E8] rounded-xs border border-[#E7B6BC] flex flex-col items-center justify-between p-1">
              <div className="w-7 h-1 bg-[#861922]" />
              <div className="flex gap-1">
                <div className="w-2.5 h-3 border border-[#861922] bg-[#E7B6BC]/45" />
                <div className="w-2.5 h-3 border border-[#861922] bg-[#E7B6BC]/45" />
              </div>
              <div className="w-8 h-1 bg-[#B54E55]" />
            </div>
          </div>
        );
      case 'valentine_ribbon_heirloom':
        return (
          <div
            className="flex-1 p-1.5 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: '#6C121D' }}
          >
            <div className="w-full h-full bg-[#FCF6EE] border border-[#B8965A] flex flex-col items-center justify-between p-1 relative">
              <div className="w-6 h-1 bg-[#861922]" />
              <div className="w-6 h-5 rounded-t-full bg-[#861922] border border-[#B8965A]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#861922] self-end" />
            </div>
          </div>
        );
      case 'valentine_airmail_suite':
        return (
          <div
            className="flex-1 p-1.5 flex items-center justify-center relative overflow-hidden"
            style={{
              backgroundColor: '#FBF2EE',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(214,120,130,0.28) 0px, rgba(214,120,130,0.28) 4px, transparent 4px, transparent 8px), repeating-linear-gradient(0deg, rgba(158,43,52,0.2) 0px, rgba(158,43,52,0.2) 4px, transparent 4px, transparent 8px)',
            }}
          >
            <div className="w-full h-full bg-[#FFFBF5] border border-[#861922]/50 flex flex-col items-center justify-between p-1">
              <div className="w-8 h-0.5 bg-[#861922]" />
              <div className="w-6 h-5 bg-[#6B1D26] -rotate-3 border border-[#FAF2E8]" />
              <div className="w-7 h-0.5 bg-[#B54E55]" />
            </div>
          </div>
        );
      case 'valentine_bouquet_showcase':
        return (
          <div
            className="flex-1 p-1 flex items-center justify-center relative overflow-hidden"
            style={{
              backgroundColor: '#861922',
              backgroundImage:
                'repeating-linear-gradient(90deg, #861922 0px, #861922 4px, #B54E55 4px, #B54E55 8px)',
            }}
          >
            <div className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-xs bg-[#FAF2E8] border border-[#C5A267] -rotate-6" />
            <div className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-xs bg-[#E7B6BC] border border-[#FAF2E8] rotate-6" />
            <div className="absolute bottom-0.5 left-0.5 w-3.5 h-3.5 rounded-xs bg-[#E7B6BC] border border-[#FAF2E8] rotate-6" />
            <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-xs bg-[#FAF2E8] border border-[#C5A267] -rotate-6" />
            <div className="relative z-10 w-8 h-6 bg-[#3A090E]/90 border border-[#FAF2E8]/70 flex flex-col items-center justify-center gap-0.5 px-1">
              <div className="w-6 h-0.5 bg-[#FAF2E8]" />
              <div className="w-5 h-0.5 bg-[#F1C3AF]" />
              <div className="w-6 h-0.5 bg-[#FAF2E8]" />
            </div>
          </div>
        );
      case 'editorial_luxury':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="h-3.5 flex flex-col items-center justify-center gap-0.5">
              <div className="w-12 h-1.5" style={{ backgroundColor: accent }} />
              <div className="w-8 h-0.5" style={{ backgroundColor: terra }} />
            </div>
            <div className="flex-1 relative rounded-xs overflow-hidden" style={{ backgroundColor: roseBg }}>
              <div className="absolute inset-x-1.5 bottom-1 h-2 bg-white/95" />
            </div>
          </div>
        );
      case 'floral_magazine':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="h-1 border-y" style={{ borderColor: accent }} />
            <div className="flex-1 grid grid-cols-12 gap-1">
              <div className="col-span-7" style={{ backgroundColor: roseBg }} />
              <div className="col-span-5 flex flex-col justify-between py-0.5">
                <div className="w-full h-2" style={{ backgroundColor: accent }} />
                <div className="w-full h-1.5" style={{ backgroundColor: accent }} />
              </div>
            </div>
          </div>
        );
      case 'cinematic_romance':
        return (
          <div className="flex-1 p-1.5 flex flex-col justify-end relative" style={{ backgroundColor: '#24090E' }}>
            <div className="w-10 h-1.5 mx-auto mb-0.5 bg-[#FDF8F0]" />
            <div className="w-7 h-1 mx-auto bg-[#F1C3AF]" />
          </div>
        );
      case 'typography_overload':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="w-full h-3.5" style={{ backgroundColor: accent }} />
            <div className="flex-1 grid grid-cols-12 gap-1">
              <div className="col-span-7" style={{ backgroundColor: roseBg }} />
              <div className="col-span-5 flex flex-col justify-center gap-0.5">
                <div className="w-full h-1.5" style={{ backgroundColor: terra }} />
                <div className="w-4/5 h-0.5 bg-[#6D4548]" />
              </div>
            </div>
          </div>
        );
      case 'asymmetric_bloom':
        return (
          <div className="flex-1 p-1.5 flex flex-col justify-between" style={{ backgroundColor: cream }}>
            <div className="w-4/5 h-3" style={{ backgroundColor: accent }} />
            <div className="h-8 grid grid-cols-12 gap-1 items-end">
              <div className="col-span-5 h-2" style={{ backgroundColor: gold }} />
              <div className="col-span-7 h-full rounded-t-full" style={{ backgroundColor: roseBg }} />
            </div>
          </div>
        );
      case 'split_luxury':
        return (
          <div className="flex-1 grid grid-cols-12">
            <div className="col-span-6 p-1.5 flex flex-col justify-center gap-1" style={{ backgroundColor: accent }}>
              <div className="w-full h-1.5 bg-[#FDF8F0]" />
              <div className="w-3/4 h-1 bg-[#F1C3AF]" />
            </div>
            <div className="col-span-6" style={{ backgroundColor: roseBg }} />
          </div>
        );
      case 'floating_petals':
        return (
          <div className="flex-1 p-1.5 flex flex-col justify-end relative" style={{ backgroundColor: roseBg }}>
            <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#F1C3AF]/80" />
            <div className="absolute top-3 right-2 w-2 h-1.5 rounded-full bg-[#C46D53]/90" />
            <div className="w-10 h-1.5 mx-auto bg-[#FDF8F0]" />
          </div>
        );
      case 'grand_bouquet':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="flex-1" style={{ backgroundColor: roseBg }} />
            <div className="h-3.5 border flex items-center justify-between px-1" style={{ borderColor: gold }}>
              <div className="w-8 h-1" style={{ backgroundColor: accent }} />
              <div className="w-3 h-1.5" style={{ backgroundColor: accent }} />
            </div>
          </div>
        );
      case 'red_obsession':
        return (
          <div className="flex-1 p-2 flex items-center justify-center" style={{ backgroundColor: '#5D121B' }}>
            <div className="w-full h-full border flex flex-col items-center justify-center gap-1" style={{ borderColor: '#F1C3AF' }}>
              <div className="w-9 h-1.5 bg-[#FDF8F0]" />
              <div className="w-6 h-0.5 bg-[#F1C3AF]" />
            </div>
          </div>
        );
      case 'modern_botanical':
        return (
          <div className="flex-1 p-1.5 grid grid-cols-12 gap-1 items-center" style={{ backgroundColor: cream }}>
            <div className="col-span-6 h-full relative" style={{ backgroundColor: roseBg }}>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-[#5D1F28] bg-white/80" />
            </div>
            <div className="col-span-6 flex flex-col gap-1">
              <div className="w-full h-1.5" style={{ backgroundColor: accent }} />
              <div className="w-4/5 h-1" style={{ backgroundColor: gold }} />
            </div>
          </div>
        );
      case 'minimal_statement':
        return (
          <div className="flex-1 p-1.5 flex flex-col items-center justify-between" style={{ backgroundColor: cream }}>
            <div className="w-12 h-2" style={{ backgroundColor: accent }} />
            <div className="w-8 flex-1 my-0.5" style={{ backgroundColor: roseBg }} />
            <div className="w-9 h-0.5 bg-[#6D4548]" />
          </div>
        );
      case 'art_direction':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="w-10 h-1.5" style={{ backgroundColor: accent }} />
            <div className="flex-1 grid grid-cols-12 gap-1">
              <div className="col-span-7 h-5/6" style={{ backgroundColor: roseBg }} />
              <div className="col-span-5 h-3/4 self-end" style={{ backgroundColor: terra }} />
            </div>
          </div>
        );
      case 'luxury_invitation':
        return (
          <div className="flex-1 p-1.5" style={{ backgroundColor: cream }}>
            <div className="w-full h-full border p-1 flex flex-col items-center justify-between" style={{ borderColor: gold }}>
              <div className="w-2 h-2 rounded-full border" style={{ borderColor: gold }} />
              <div className="w-8 h-1" style={{ backgroundColor: accent }} />
              <div className="w-8 flex-1 my-0.5 rounded-t-full" style={{ backgroundColor: roseBg }} />
            </div>
          </div>
        );
      case 'full_bleed_romance':
        return (
          <div className="flex-1 p-2 flex flex-col items-center justify-center gap-1" style={{ backgroundColor: '#48151E' }}>
            <div className="w-11 h-2 bg-[#FDF8F0]" />
            <div className="w-8 h-0.5 bg-[#E2B4B2]" />
          </div>
        );
      case 'sculptural_bloom':
        return (
          <div className="flex-1 p-1.5 flex flex-col items-center justify-between" style={{ backgroundColor: cream }}>
            <div className="w-10 flex-1 rounded-t-full relative" style={{ backgroundColor: roseBg }} />
            <div className="w-full h-4 -mt-2 bg-white border relative z-10" style={{ borderColor: gold }} />
          </div>
        );
      case 'split_gallery':
        return (
          <div className="flex-1 p-1.5 grid grid-cols-12 gap-1" style={{ backgroundColor: cream }}>
            <div className="col-span-6" style={{ backgroundColor: roseBg }} />
            <div className="col-span-6 flex flex-col justify-center gap-1">
              <div className="w-full h-1.5" style={{ backgroundColor: accent }} />
              <div className="w-4/5 h-1" style={{ backgroundColor: terra }} />
            </div>
          </div>
        );
      case 'botanical_frame':
        return (
          <div className="flex-1 p-2 flex items-center justify-center" style={{ backgroundColor: roseBg }}>
            <div className="w-full h-4/5 bg-[#FDF8F0] border flex flex-col items-center justify-center gap-1" style={{ borderColor: gold }}>
              <div className="w-8 h-1.5" style={{ backgroundColor: accent }} />
              <div className="w-6 h-0.5" style={{ backgroundColor: terra }} />
            </div>
          </div>
        );
      case 'atelier_arch':
        return (
          <div className="flex-1 p-1.5 flex flex-col items-center justify-between" style={{ backgroundColor: cream }}>
            <div className="w-10 h-1.5" style={{ backgroundColor: accent }} />
            <div className="w-9 flex-1 my-0.5 rounded-t-full border" style={{ backgroundColor: roseBg, borderColor: gold }} />
            <div className="w-8 h-0.5 bg-[#6D4548]" />
          </div>
        );
      case 'minimal_broadsheet':
        return (
          <div className="flex-1 p-1.5 flex flex-col gap-1" style={{ backgroundColor: cream }}>
            <div className="w-11 h-2" style={{ backgroundColor: accent }} />
            <div className="flex-1" style={{ backgroundColor: roseBg }} />
          </div>
        );
      case 'editorial_cover':
      default:
        return (
          <div className="flex-1 p-1.5 flex flex-col justify-end items-center gap-0.5" style={{ backgroundColor: roseBg }}>
            <div className="w-11 h-1.5 bg-[#FDF8F0]" />
            <div className="w-8 h-1 bg-[#F1C3AF]" />
          </div>
        );
    }
  };

  return (
    <div className="w-14 h-[70px] rounded-xs border border-[#D9C2B6] overflow-hidden flex flex-col shrink-0 shadow-xs relative">
      <div className="absolute top-1 left-1 w-3 h-0.5 rounded-xs bg-[#5D1F28]/50 z-20 pointer-events-none" />
      {renderInterior()}
    </div>
  );
};

export const CoverLayoutStudio: React.FC<CoverLayoutStudioProps> = ({
  selectedArchetype,
  colors,
  activeSlide,
  slideCount,
  slideLayouts,
  onSelectSlide,
  onSelectArchetype,
  onSyncAllSlides,
}) => {
  const [filter, setFilter] = useState<LayoutFilter>('all');
  const [scope, setScope] = useState<LayoutScope>('all');

  const allKeys = Object.keys(LAYOUT_ARCHETYPE_LABELS) as LayoutArchetypeId[];
  const newCount = allKeys.filter((k) => Boolean(LAYOUT_ARCHETYPE_LABELS[k]?.isNew)).length;
  const coreCount = allKeys.length - newCount;

  const filteredKeys = allKeys.filter((k) => {
    const meta = LAYOUT_ARCHETYPE_LABELS[k];
    if (filter === 'new') return Boolean(meta?.isNew);
    if (filter === 'core') return !meta?.isNew;
    return true;
  });

  const slideIndices = Array.from(
    { length: slideCount },
    (_, i) => (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7
  );
  const hasPerSlideOverrides = Boolean(slideLayouts && Object.keys(slideLayouts).length > 0);
  const currentActiveLayout = slideLayouts?.[activeSlide] || selectedArchetype;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 border-b border-[#D9C2B6] pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-serif font-semibold text-lg text-[#5D1F28] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C46D53]" />
              Slide &amp; Cover Layout Studio ({allKeys.length})
            </span>
            <p className="text-xs text-[#6D4548] mt-0.5">
              Applies distinct editorial designs across <strong>all {slideCount} slides</strong> — choose global campaign layout or customize per slide.
            </p>
          </div>
        </div>

        {/* Apply Scope Selector: All Slides (1-7) vs Active Slide Only */}
        <div className="p-2.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6] flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[11px] font-semibold text-[#5D1F28] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#C46D53]" />
              Apply Target
            </span>
            {hasPerSlideOverrides && onSyncAllSlides && (
              <button
                type="button"
                onClick={onSyncAllSlides}
                className="text-[10px] font-semibold text-[#C46D53] hover:underline cursor-pointer"
              >
                Sync All Slides
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`py-1.5 px-2 rounded border cursor-pointer transition-all ${
                scope === 'all'
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
              }`}
            >
              All Slides (1–{slideCount})
            </button>
            <button
              type="button"
              onClick={() => setScope('current')}
              className={`py-1.5 px-2 rounded border cursor-pointer transition-all ${
                scope === 'current'
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
              }`}
            >
              Slide {activeSlide} Only
            </button>
          </div>

          {onSelectSlide && (
            <div className="flex items-center gap-1 flex-wrap pt-0.5">
              {slideIndices.map((num) => {
                const isCur = activeSlide === num;
                const hasCustom = Boolean(slideLayouts?.[num]);
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectSlide(num)}
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer flex items-center gap-1 ${
                      isCur
                        ? 'bg-[#5D1F28] text-[#FAF6F0]'
                        : 'bg-white text-[#5D1F28] border border-[#D9C2B6] hover:border-[#C46D53]'
                    }`}
                  >
                    <span>S{num}</span>
                    {hasCustom && <span className="w-1.5 h-1.5 rounded-full bg-[#C46D53]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center bg-[#F4EDE3] p-0.5 rounded border border-[#D9C2B6] text-[11px] font-semibold self-start">
          {(
            [
              { id: 'all', label: `All (${allKeys.length})` },
              { id: 'new', label: `New (${newCount})` },
              { id: 'core', label: `Core (${coreCount})` },
            ] as { id: LayoutFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                filter === f.id
                  ? 'bg-[#5D1F28] text-[#FAF6F0]'
                  : 'text-[#6D4548] hover:text-[#5D1F28]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {filteredKeys.map((arch) => {
          const info = LAYOUT_ARCHETYPE_LABELS[arch];
          const isSelected = currentActiveLayout === arch;
          return (
            <button
              key={arch}
              type="button"
              onClick={() => onSelectArchetype(arch, scope)}
              className={`p-2.5 rounded-md border text-left flex items-center gap-3 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                  : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
              }`}
            >
              <MiniLayoutSchematic archetype={arch} colors={colors} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#5D1F28] truncate">
                    {info.name}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#5D1F28] shrink-0" />}
                </div>
                <span className="text-[10px] font-medium text-[#C46D53] block">
                  {info.direction}
                </span>
                <p className="text-[10px] text-[#6D4548] leading-snug line-clamp-2 mt-0.5">
                  {info.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

