import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Check, X, Wand2 } from 'lucide-react';
import { CAMPAIGN_COLLECTIONS, ART_DIRECTION_PRESETS, CampaignCollection, ArtDirectionPreset } from '../data/campaignCollections';
import { BrandColors, CarouselData, FloralPhotoId, StylePreferences } from '../types';
import { BRAND_THEMES } from '../brand/brandSystem';

interface CampaignCollectionsModalProps {
  colors: BrandColors;
  onApplyCollection: (collection: CampaignCollection) => void;
  onApplyArtDirection: (preset: ArtDirectionPreset) => void;
  onClose: () => void;
}

export const CampaignCollectionsModal: React.FC<CampaignCollectionsModalProps> = ({
  colors,
  onApplyCollection,
  onApplyArtDirection,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'collections' | 'presets'>('presets');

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
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold tracking-wide" style={{ color: colors.deepAccent }}>
                Campaign-Wide Image Collections & Art Direction
              </h3>
              <p className="text-xs uppercase tracking-widest font-sans opacity-75">
                Instantly style all 7 slides with coordinated floral photography and mood
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div
          className="px-6 py-3 border-b flex items-center gap-3"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          <button
            onClick={() => setActiveTab('presets')}
            className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-sans font-bold transition-all border ${
              activeTab === 'presets' ? 'shadow-sm' : 'hover:bg-black/5 opacity-75'
            }`}
            style={{
              backgroundColor: activeTab === 'presets' ? colors.deepAccent : 'transparent',
              color: activeTab === 'presets' ? colors.primarySurface : colors.inkPrimary,
              borderColor: activeTab === 'presets' ? colors.deepAccent : colors.borderHairline,
            }}
          >
            Art Direction Presets (6)
          </button>
          <button
            onClick={() => setActiveTab('collections')}
            className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-sans font-bold transition-all border ${
              activeTab === 'collections' ? 'shadow-sm' : 'hover:bg-black/5 opacity-75'
            }`}
            style={{
              backgroundColor: activeTab === 'collections' ? colors.deepAccent : 'transparent',
              color: activeTab === 'collections' ? colors.primarySurface : colors.inkPrimary,
              borderColor: activeTab === 'collections' ? colors.deepAccent : colors.borderHairline,
            }}
          >
            Campaign Image Collections (8)
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'presets' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ART_DIRECTION_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    onApplyArtDirection(preset);
                    onClose();
                  }}
                  className="group flex flex-col justify-between p-5 rounded-xl border-2 cursor-pointer transition-all hover:shadow-xl hover:-translate-y-0.5"
                  style={{
                    backgroundColor: colors.secondarySurface,
                    borderColor: colors.borderHairline,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-widest text-white shadow-xs"
                        style={{ backgroundColor: colors.deepAccent }}
                      >
                        {preset.badge}
                      </span>
                      <span
                        className="text-[11px] font-sans font-medium tracking-wide uppercase opacity-80"
                        style={{ color: colors.deepAccent }}
                      >
                        {preset.subtitle}
                      </span>
                    </div>
                    <h4
                      className="font-serif text-lg font-bold mb-2 group-hover:text-[#8E1B24] transition-colors"
                      style={{ color: colors.deepAccent }}
                    >
                      {preset.name}
                    </h4>
                    <p className="font-sans text-xs opacity-75 leading-relaxed mb-4">
                      {preset.description}
                    </p>
                  </div>
                  <div
                    className="pt-3 border-t flex items-center justify-between text-xs font-sans uppercase tracking-wider font-semibold"
                    style={{ borderColor: colors.borderHairline, color: colors.deepAccent }}
                  >
                    <span>Apply Art Direction</span>
                    <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {CAMPAIGN_COLLECTIONS.map((col) => (
                <div
                  key={col.id}
                  onClick={() => {
                    onApplyCollection(col);
                    onClose();
                  }}
                  className="group flex flex-col justify-between p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: colors.secondarySurface,
                    borderColor: colors.borderHairline,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <ImageIcon className="w-4 h-4 opacity-70" style={{ color: colors.deepAccent }} />
                      <span className="text-[10px] font-sans uppercase tracking-wider opacity-60">
                        {col.photos.length} Slides
                      </span>
                    </div>
                    <h4
                      className="font-serif font-bold text-base mb-1.5 group-hover:text-[#8E1B24] transition-colors"
                      style={{ color: colors.deepAccent }}
                    >
                      {col.name}
                    </h4>
                    <p className="font-sans text-xs opacity-75 leading-relaxed mb-3">
                      {col.description}
                    </p>
                  </div>
                  <div
                    className="pt-2.5 border-t flex items-center justify-between text-[11px] font-sans uppercase tracking-wider font-semibold"
                    style={{ borderColor: colors.borderHairline, color: colors.deepAccent }}
                  >
                    <span>Apply Collection</span>
                    <Check className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t flex items-center justify-between"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          <span className="text-xs font-sans opacity-70 uppercase tracking-wider">
            Grace & Vine Floral Campaign Studio v3.0
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-sm text-xs uppercase tracking-widest font-bold text-white shadow"
            style={{ backgroundColor: colors.deepAccent }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
