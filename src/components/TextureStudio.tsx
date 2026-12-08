import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, RefreshCw, Sliders, Sparkles, Trash2, X } from 'lucide-react';
import { TEXTURE_PRESETS, TextureCategory, TexturePreset } from '../data/textures';
import { BrandColors, TextureBlendMode, TextureLayerConfig } from '../types';
import { generateTextureTileDataUrl } from '../utils/textureEngine';

interface TextureStudioProps {
  colors: BrandColors;
  activeSlide: number;
  globalTexture: TextureLayerConfig;
  perSlideTexture?: TextureLayerConfig;
  onUpdateTexture: (config: TextureLayerConfig, scope: 'all' | 'current') => void;
  onRemoveTexture: (scope: 'all' | 'current') => void;
  onClose: () => void;
}

const SwatchPreview: React.FC<{
  preset: TexturePreset;
  colors: BrandColors;
  isActive: boolean;
}> = ({ preset, colors, isActive }) => {
  const tileUrl = useMemo(() => generateTextureTileDataUrl(preset.id), [preset.id]);
  const isGradientOrLight =
    preset.category === 'gradient' ||
    preset.id.startsWith('overlay_light') ||
    preset.id.startsWith('fabric_satin') ||
    preset.id.startsWith('fabric_silk');

  const useDarkSwatchBg =
    preset.id === 'grad_dark_romantic' ||
    preset.id === 'fabric_velvet' ||
    preset.id === 'overlay_light_leaks';

  return (
    <div
      className="w-full h-24 rounded-sm mb-3 border relative overflow-hidden flex items-center justify-center"
      style={{
        backgroundColor: useDarkSwatchBg ? '#3D0A12' : colors.primarySurface,
        borderColor: isActive ? colors.deepAccent : colors.borderHairline,
      }}
    >
      {/* Subtle underlying floral specimen typography to show texture contrast clearly */}
      <span
        className="font-serif italic text-lg select-none pointer-events-none"
        style={{
          color: useDarkSwatchBg ? '#F5E4DF' : colors.deepAccent,
          opacity: 0.72,
        }}
      >
        Grace &amp; Vine
      </span>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: tileUrl ? `url("${tileUrl}")` : preset.cssStyle,
          backgroundRepeat: isGradientOrLight ? 'no-repeat' : 'repeat',
          backgroundSize: isGradientOrLight ? 'cover' : '140px 140px',
          opacity: Math.max(0.45, preset.defaultOpacity / 100),
          mixBlendMode: preset.category === 'grain' ? 'overlay' : preset.category === 'overlay' ? 'screen' : 'multiply',
        }}
      />
      {isActive && (
        <span
          className="absolute top-1.5 right-1.5 px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold text-white"
          style={{ backgroundColor: colors.deepAccent }}
        >
          Active
        </span>
      )}
    </div>
  );
};

export const TextureStudio: React.FC<TextureStudioProps> = ({
  colors,
  activeSlide,
  globalTexture,
  perSlideTexture,
  onUpdateTexture,
  onRemoveTexture,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<TextureCategory | 'all'>('all');
  const [scope, setScope] = useState<'all' | 'current'>(perSlideTexture ? 'current' : 'all');

  const activeConfig: TextureLayerConfig =
    scope === 'current' && perSlideTexture
      ? perSlideTexture
      : globalTexture;

  const countByCat = (cat: TextureCategory) =>
    TEXTURE_PRESETS.filter((p) => p.category === cat).length;

  const categories: { id: TextureCategory | 'all'; label: string }[] = [
    { id: 'all', label: `All Textures (${TEXTURE_PRESETS.length})` },
    { id: 'paper', label: `Paper & Stationery (${countByCat('paper')})` },
    { id: 'grain', label: `Grain & Film (${countByCat('grain')})` },
    { id: 'fabric', label: `Fabric & Velvet (${countByCat('fabric')})` },
    { id: 'surface', label: `Marble & Gold (${countByCat('surface')})` },
    { id: 'overlay', label: `Light Leaks (${countByCat('overlay')})` },
    { id: 'gradient', label: `Gradient Wash (${countByCat('gradient')})` },
  ];

  const filteredPresets =
    selectedCategory === 'all'
      ? TEXTURE_PRESETS
      : TEXTURE_PRESETS.filter((p) => p.category === selectedCategory);

  const patchActive = (patch: Partial<TextureLayerConfig>) => {
    const next: TextureLayerConfig = {
      ...activeConfig,
      ...patch,
    };
    onUpdateTexture(next, scope);
  };

  const handleApplyPreset = (preset: TexturePreset) => {
    const defaultBlend: TextureBlendMode =
      preset.category === 'grain'
        ? 'overlay'
        : preset.category === 'overlay'
        ? 'screen'
        : preset.category === 'gradient'
        ? 'soft-light'
        : 'multiply';
    onUpdateTexture(
      {
        textureId: preset.id,
        visible: true,
        opacity: preset.defaultOpacity,
        scale: 100,
        posX: 50,
        posY: 50,
        blendMode: defaultBlend,
      },
      scope
    );
  };

  const handleReset = () => {
    const meta = TEXTURE_PRESETS.find((t) => t.id === activeConfig.textureId);
    if (!meta) {
      onRemoveTexture(scope);
      return;
    }
    handleApplyPreset(meta);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-md shadow-2xl border overflow-hidden"
        style={{
          backgroundColor: colors.primarySurface,
          borderColor: colors.metallicAccent,
          color: colors.inkPrimary,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: colors.borderHairline }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-sm flex items-center justify-center border"
              style={{
                backgroundColor: colors.deepAccent,
                color: colors.primarySurface,
                borderColor: colors.metallicAccent,
              }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold" style={{ color: colors.deepAccent }}>
                Studio Texture &amp; Surface Engine
              </h3>
              <p className="text-xs font-sans opacity-80">
                Real high-resolution seamless paper, film grain, fabric, and light overlays rendered in preview, PNG, PDF &amp; Motion Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Target Scope Switcher */}
            <div className="flex items-center rounded border p-0.5 bg-white" style={{ borderColor: colors.borderHairline }}>
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`px-3 py-1 rounded-xs text-xs font-semibold cursor-pointer ${
                  scope === 'all' ? 'text-white' : 'opacity-75'
                }`}
                style={{
                  backgroundColor: scope === 'all' ? colors.deepAccent : 'transparent',
                }}
              >
                All Slides
              </button>
              <button
                type="button"
                onClick={() => setScope('current')}
                className={`px-3 py-1 rounded-xs text-xs font-semibold cursor-pointer ${
                  scope === 'current' ? 'text-white' : 'opacity-75'
                }`}
                style={{
                  backgroundColor: scope === 'current' ? colors.deepAccent : 'transparent',
                }}
              >
                Slide {activeSlide} Only
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded hover:bg-black/5 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          className="px-6 py-2.5 border-b flex items-center gap-2 overflow-x-auto"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-sans transition-all whitespace-nowrap border cursor-pointer ${
                selectedCategory === cat.id ? 'font-semibold' : 'hover:bg-black/5 opacity-80'
              }`}
              style={{
                backgroundColor: selectedCategory === cat.id ? colors.deepAccent : 'white',
                color: selectedCategory === cat.id ? colors.primarySurface : colors.inkPrimary,
                borderColor: selectedCategory === cat.id ? colors.deepAccent : colors.borderHairline,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Granular Live Surface Controls */}
        <div
          className="px-6 py-3 border-b grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-white"
          style={{ borderColor: colors.borderHairline }}
        >
          <div className="md:col-span-3 flex items-center gap-2">
            <Sliders className="w-4 h-4 shrink-0" style={{ color: colors.deepAccent }} />
            <div className="min-w-0">
              <span className="text-[11px] font-semibold block truncate" style={{ color: colors.deepAccent }}>
                {activeConfig.textureId === 'none'
                  ? 'No Active Texture'
                  : TEXTURE_PRESETS.find((p) => p.id === activeConfig.textureId)?.name || activeConfig.textureId}
              </span>
              <span className="text-[10px] opacity-70">
                Scope: {scope === 'all' ? 'Entire Campaign' : `Slide ${activeSlide}`}
              </span>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            <div>
              <span className="block opacity-75">Opacity ({activeConfig.opacity}%)</span>
              <input
                type="range"
                min={5}
                max={100}
                disabled={activeConfig.textureId === 'none'}
                value={activeConfig.opacity}
                onChange={(e) => patchActive({ opacity: Number(e.target.value), visible: true })}
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="block opacity-75">Scale ({activeConfig.scale}%)</span>
              <input
                type="range"
                min={40}
                max={220}
                step={5}
                disabled={activeConfig.textureId === 'none'}
                value={activeConfig.scale}
                onChange={(e) => patchActive({ scale: Number(e.target.value) })}
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="block opacity-75">Position X ({activeConfig.posX}%)</span>
              <input
                type="range"
                min={0}
                max={100}
                disabled={activeConfig.textureId === 'none'}
                value={activeConfig.posX}
                onChange={(e) => patchActive({ posX: Number(e.target.value) })}
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="block opacity-75">Blend Mode</span>
              <select
                disabled={activeConfig.textureId === 'none'}
                value={activeConfig.blendMode}
                onChange={(e) => patchActive({ blendMode: e.target.value as TextureBlendMode })}
                className="w-full p-1 rounded border border-[#D9C2B6] bg-white text-[11px]"
              >
                <option value="multiply">Multiply</option>
                <option value="overlay">Overlay</option>
                <option value="soft-light">Soft Light</option>
                <option value="screen">Screen</option>
                <option value="normal">Normal</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-3 flex items-center justify-end gap-1.5">
            <button
              type="button"
              disabled={activeConfig.textureId === 'none'}
              onClick={() => patchActive({ visible: !activeConfig.visible })}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-semibold cursor-pointer disabled:opacity-40"
              style={{ borderColor: colors.borderHairline }}
              title="Toggle visibility"
            >
              {activeConfig.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {activeConfig.visible ? 'Hide' : 'Show'}
            </button>
            <button
              type="button"
              disabled={activeConfig.textureId === 'none'}
              onClick={handleReset}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-semibold cursor-pointer disabled:opacity-40"
              style={{ borderColor: colors.borderHairline }}
              title="Reset texture sliders"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => onRemoveTexture(scope)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-semibold text-[#8E1B24] hover:bg-[#FAF6F0] cursor-pointer"
              style={{ borderColor: colors.borderHairline }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove
            </button>
          </div>
        </div>

        {/* Preset Grid — Balanced 2x5 layout on desktop */}
        <div className="flex-1 p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3.5">
          {filteredPresets.map((preset) => {
            const isActive = activeConfig.textureId === preset.id && activeConfig.visible;
            return (
              <div
                key={preset.id}
                data-texture-preset={preset.id}
                onClick={() => handleApplyPreset(preset)}
                className={`group relative flex flex-col p-3.5 rounded-md border cursor-pointer transition-all hover:shadow-md ${
                  isActive ? 'ring-2 ring-[#5D1F28]' : ''
                }`}
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: isActive ? colors.deepAccent : colors.borderHairline,
                }}
              >
                <SwatchPreview preset={preset} colors={colors} isActive={isActive} />

                <h4
                  className="font-serif font-bold text-sm mb-1"
                  style={{ color: colors.deepAccent }}
                >
                  {preset.name}
                </h4>
                <p className="font-sans text-[11px] opacity-75 line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-3 border-t flex items-center justify-between"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          <span className="text-xs font-sans opacity-75">
            Active Texture: {activeConfig.textureId === 'none' ? 'Clean (None)' : activeConfig.textureId}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-sm text-xs uppercase tracking-widest font-bold text-white shadow cursor-pointer"
            style={{ backgroundColor: colors.deepAccent }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
