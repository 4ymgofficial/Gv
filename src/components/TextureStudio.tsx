import React, { useState } from 'react';
import { Sparkles, Layers, Sliders, RefreshCw, X } from 'lucide-react';
import { TEXTURE_PRESETS, TextureCategory, TexturePreset } from '../data/textures';
import { BrandColors } from '../types';

interface TextureStudioProps {
  colors: BrandColors;
  activeTextureId: string;
  textureOpacity: number;
  onSelectTexture: (textureId: string, opacity: number) => void;
  onClose: () => void;
}

export const TextureStudio: React.FC<TextureStudioProps> = ({
  colors,
  activeTextureId,
  textureOpacity,
  onSelectTexture,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<TextureCategory | 'all'>('all');
  const [currentOpacity, setCurrentOpacity] = useState<number>(textureOpacity);

  const categories: { id: TextureCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Textures' },
    { id: 'paper', label: 'Paper & Stationery' },
    { id: 'grain', label: 'Grain & Film' },
    { id: 'fabric', label: 'Fabric & Velvet' },
    { id: 'surface', label: 'Creative Surfaces' },
    { id: 'overlay', label: 'Visual Overlays' },
    { id: 'gradient', label: 'Gradient Washes' },
  ];

  const filteredPresets =
    selectedCategory === 'all'
      ? TEXTURE_PRESETS
      : TEXTURE_PRESETS.filter((p) => p.category === selectedCategory);

  const handleApply = (preset: TexturePreset) => {
    onSelectTexture(preset.id, currentOpacity || preset.defaultOpacity);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl shadow-2xl border overflow-hidden"
        style={{
          backgroundColor: colors.primarySurface,
          borderColor: colors.metallicAccent,
          color: colors.inkPrimary,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-6 py-4 border-b flex items-center justify-between"
          style={{ borderColor: colors.borderHairline }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center border shadow-sm"
              style={{
                backgroundColor: colors.deepAccent,
                color: colors.primarySurface,
                borderColor: colors.metallicAccent,
              }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold tracking-wide" style={{ color: colors.deepAccent }}>
                Studio Texture & Surface Presets
              </h3>
              <p className="text-xs uppercase tracking-widest font-sans opacity-75">
                Apply luxury paper, film grain, fabrics, and cinematic overlays
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div
          className="px-6 py-3 border-b flex items-center gap-2 overflow-x-auto"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-sans transition-all whitespace-nowrap border ${
                selectedCategory === cat.id
                  ? 'shadow-sm font-semibold'
                  : 'hover:bg-black/5 opacity-80'
              }`}
              style={{
                backgroundColor: selectedCategory === cat.id ? colors.deepAccent : 'transparent',
                color: selectedCategory === cat.id ? colors.primarySurface : colors.inkPrimary,
                borderColor: selectedCategory === cat.id ? colors.deepAccent : colors.borderHairline,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Intensity Control Bar */}
        <div
          className="px-6 py-3 border-b flex items-center justify-between gap-4"
          style={{ borderColor: colors.borderHairline }}
        >
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider opacity-80">
            <Sliders className="w-4 h-4" />
            <span>Texture Opacity / Intensity: {currentOpacity}%</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="10"
              max="100"
              value={currentOpacity}
              onChange={(e) => setCurrentOpacity(Number(e.target.value))}
              className="w-40 accent-[#8E1B24]"
            />
            <button
              onClick={() => onSelectTexture('none', 0)}
              className="px-3 py-1 rounded text-xs uppercase tracking-wider border hover:bg-black/5 transition-colors"
              style={{ borderColor: colors.borderHairline }}
            >
              Remove Texture
            </button>
          </div>
        </div>

        {/* Preset Grid */}
        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {filteredPresets.map((preset) => {
            const isActive = activeTextureId === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => handleApply(preset)}
                className={`group relative flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-lg ${
                  isActive ? 'ring-2 ring-offset-2 ring-[#8E1B24]' : ''
                }`}
                style={{
                  backgroundColor: colors.secondarySurface,
                  borderColor: isActive ? colors.deepAccent : colors.borderHairline,
                }}
              >
                {/* Visual Preview Swatch */}
                <div
                  className="w-full h-24 rounded-md mb-3 border shadow-inner relative overflow-hidden flex items-center justify-center"
                  style={{
                    background: preset.cssStyle,
                    borderColor: colors.borderHairline,
                  }}
                >
                  <span
                    className="absolute inset-0 mix-blend-overlay opacity-60"
                    style={{ background: preset.cssStyle }}
                  />
                  {isActive && (
                    <div
                      className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold text-white shadow"
                      style={{ backgroundColor: colors.deepAccent }}
                    >
                      Active
                    </div>
                  )}
                </div>

                {/* Title & Description */}
                <h4
                  className="font-serif font-bold text-base mb-1 group-hover:text-[#8E1B24] transition-colors"
                  style={{ color: colors.deepAccent }}
                >
                  {preset.name}
                </h4>
                <p className="font-sans text-xs opacity-75 line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t flex items-center justify-between"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          <span className="text-xs font-sans opacity-70 uppercase tracking-wider">
            Grace & Vine Floral Texture Studio v3.0
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-sm text-xs uppercase tracking-widest font-bold text-white transition-opacity hover:opacity-90 shadow"
            style={{ backgroundColor: colors.deepAccent }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
