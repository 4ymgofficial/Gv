import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { BrandColors, LayoutArchetypeId } from '../types';
import { LAYOUT_ARCHETYPE_LABELS } from '../data/curatedTemplates';

interface CoverLayoutStudioProps {
  selectedArchetype: LayoutArchetypeId;
  colors: BrandColors;
  onSelectArchetype: (archetype: LayoutArchetypeId) => void;
}

type LayoutFilter = 'all' | 'new' | 'core';

const MiniLayoutSchematic: React.FC<{
  archetype: LayoutArchetypeId;
  colors: BrandColors;
}> = ({ archetype, colors }) => {
  const accent = colors.deepAccent;
  const terra = colors.terracotta;
  const gold = colors.metallicAccent;
  const cream = colors.primarySurface;
  const roseBg = '#6B1D26';

  const LogoBar = (
    <div className="w-full h-2.5 bg-white border-b border-[#D9C2B6] flex items-center justify-center shrink-0">
      <div className="w-6 h-1 rounded-xs bg-[#5D1F28]/60" />
    </div>
  );

  const renderInterior = () => {
    switch (archetype) {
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
    <div className="w-14 h-[70px] rounded-xs border border-[#D9C2B6] overflow-hidden flex flex-col shrink-0 shadow-xs">
      {LogoBar}
      {renderInterior()}
    </div>
  );
};

export const CoverLayoutStudio: React.FC<CoverLayoutStudioProps> = ({
  selectedArchetype,
  colors,
  onSelectArchetype,
}) => {
  const [filter, setFilter] = useState<LayoutFilter>('all');

  const allKeys = Object.keys(LAYOUT_ARCHETYPE_LABELS) as LayoutArchetypeId[];
  const filteredKeys = allKeys.filter((k) => {
    const meta = LAYOUT_ARCHETYPE_LABELS[k];
    if (filter === 'new') return Boolean(meta?.isNew);
    if (filter === 'core') return !meta?.isNew;
    return true;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9C2B6] pb-3">
        <div>
          <span className="font-serif font-semibold text-lg text-[#5D1F28] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C46D53]" />
            Cover Layout Composition Studio
          </span>
          <p className="text-xs text-[#6D4548] mt-0.5">
            20 genuinely distinct editorial compositions — 15 new Phase 2 art directions + 5 curated core architectures.
          </p>
        </div>

        <div className="flex items-center bg-[#F4EDE3] p-0.5 rounded border border-[#D9C2B6] text-[11px] font-semibold">
          {(
            [
              { id: 'all', label: `All (${allKeys.length})` },
              { id: 'new', label: 'Phase 2 New (15)' },
              { id: 'core', label: 'Core (5)' },
            ] as { id: LayoutFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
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
          const isSelected = selectedArchetype === arch;
          return (
            <button
              key={arch}
              onClick={() => onSelectArchetype(arch)}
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
