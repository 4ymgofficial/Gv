import React, { useMemo, useState } from 'react';
import { Check, Eye, Image as ImageIcon, RotateCcw, Sparkles, Wand2, X } from 'lucide-react';
import {
  ART_DIRECTION_PRESETS,
  ArtDirectionPreset,
  CAMPAIGN_COLLECTIONS,
  CampaignCollection,
} from '../data/campaignCollections';
import { BrandColors } from '../types';
import { BRAND_THEMES, resolveTypographyPreset } from '../brand/brandSystem';
import { getFloralPhoto } from '../data/floralPhotos';
import { getLargeFloralArtwork } from '../data/floralArtwork';
import { TEXTURE_PRESETS } from '../data/textures';
import { LargeArtworkImg } from './CoverCompositions';

interface CampaignCollectionsModalProps {
  colors: BrandColors;
  activeSlide: number;
  canRevert: boolean;
  onApplyCollection: (collection: CampaignCollection, scope: 'all' | 'current') => void;
  onApplyArtDirection: (preset: ArtDirectionPreset, scope: 'all' | 'current') => void;
  onRevertVisualState: () => void;
  onClose: () => void;
}

export const CampaignCollectionsModal: React.FC<CampaignCollectionsModalProps> = ({
  colors,
  activeSlide,
  canRevert,
  onApplyCollection,
  onApplyArtDirection,
  onRevertVisualState,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'collections'>('presets');
  const [previewPresetId, setPreviewPresetId] = useState<string>(ART_DIRECTION_PRESETS[0].id);
  const [previewCollectionId, setPreviewCollectionId] = useState<string>(CAMPAIGN_COLLECTIONS[0].id);

  const selectedPreset = useMemo(
    () => ART_DIRECTION_PRESETS.find((p) => p.id === previewPresetId) || ART_DIRECTION_PRESETS[0],
    [previewPresetId]
  );

  const selectedCollection = useMemo(
    () =>
      CAMPAIGN_COLLECTIONS.find((c) => c.id === previewCollectionId) || CAMPAIGN_COLLECTIONS[0],
    [previewCollectionId]
  );

  const activeCollectionForPreview = useMemo(() => {
    if (activeTab === 'collections') return selectedCollection;
    return (
      CAMPAIGN_COLLECTIONS.find((c) => c.id === selectedPreset.collectionId) ||
      CAMPAIGN_COLLECTIONS[0]
    );
  }, [activeTab, selectedCollection, selectedPreset]);

  const previewTheme = useMemo(
    () =>
      BRAND_THEMES.find(
        (t) =>
          t.id ===
          (activeTab === 'presets' ? selectedPreset.themeId : selectedCollection.themeId)
      ) || BRAND_THEMES[0],
    [activeTab, selectedPreset, selectedCollection]
  );

  const previewTexture = useMemo(
    () =>
      activeTab === 'presets'
        ? TEXTURE_PRESETS.find((t) => t.id === selectedPreset.textureId)
        : undefined,
    [activeTab, selectedPreset]
  );

  const previewCoverArt = useMemo(
    () =>
      activeTab === 'presets' && selectedPreset.coverArtworkId
        ? getLargeFloralArtwork(selectedPreset.coverArtworkId)
        : undefined,
    [activeTab, selectedPreset]
  );

  const previewTypo = useMemo(
    () =>
      activeTab === 'presets'
        ? resolveTypographyPreset(selectedPreset.typographyId)
        : undefined,
    [activeTab, selectedPreset]
  );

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
          className="px-6 py-4 border-b flex items-center justify-between gap-3"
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
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold" style={{ color: colors.deepAccent }}>
                Campaign Collections &amp; Art Direction Studio
              </h3>
              <p className="text-xs font-sans opacity-80">
                Preview 7-slide visual curation first, apply to Entire Campaign or Current Slide, or revert anytime. Preserves all text, pricing, and master logo.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canRevert && (
              <button
                type="button"
                onClick={onRevertVisualState}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold hover:bg-black/5 cursor-pointer"
                style={{ borderColor: colors.deepAccent, color: colors.deepAccent }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Revert Previous State
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              title="Close"
              className="p-2 rounded hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          className="px-6 py-2.5 border-b flex items-center gap-2.5"
          style={{ borderColor: colors.borderHairline, backgroundColor: colors.secondarySurface }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`px-4 py-1.5 rounded-sm text-xs font-sans font-semibold border cursor-pointer ${
              activeTab === 'presets' ? 'shadow-xs' : 'opacity-75 hover:opacity-100'
            }`}
            style={{
              backgroundColor: activeTab === 'presets' ? colors.deepAccent : 'white',
              color: activeTab === 'presets' ? colors.primarySurface : colors.inkPrimary,
              borderColor: activeTab === 'presets' ? colors.deepAccent : colors.borderHairline,
            }}
          >
            5 Art Direction Presets
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('collections')}
            className={`px-4 py-1.5 rounded-sm text-xs font-sans font-semibold border cursor-pointer ${
              activeTab === 'collections' ? 'shadow-xs' : 'opacity-75 hover:opacity-100'
            }`}
            style={{
              backgroundColor: activeTab === 'collections' ? colors.deepAccent : 'white',
              color: activeTab === 'collections' ? colors.primarySurface : colors.inkPrimary,
              borderColor: activeTab === 'collections' ? colors.deepAccent : colors.borderHairline,
            }}
          >
            8 Curated Vector Collections (7 Non-Repeating Slides)
          </button>
        </div>

        {/* Split Selection + Live Preview Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Selection Grid */}
          <div className="lg:col-span-7 p-5 overflow-y-auto border-r" style={{ borderColor: colors.borderHairline }}>
            {activeTab === 'presets' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ART_DIRECTION_PRESETS.map((preset) => {
                  const selected = selectedPreset.id === preset.id;
                  const coverThumb = getFloralPhoto(
                    (CAMPAIGN_COLLECTIONS.find((c) => c.id === preset.collectionId)?.photos[0] ||
                      'roses_crimson_velvet') as any,
                    colors
                  );
                  return (
                    <div
                      key={preset.id}
                      data-preset-card={preset.id}
                      onClick={() => setPreviewPresetId(preset.id)}
                      className={`p-3.5 rounded-md border cursor-pointer transition-all flex flex-col gap-2 ${
                        selected ? 'ring-2 ring-[#5D1F28] shadow-md' : 'hover:border-[#C46D53]'
                      }`}
                      style={{
                        backgroundColor: selected ? 'white' : colors.secondarySurface,
                        borderColor: selected ? colors.deepAccent : colors.borderHairline,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={coverThumb.src}
                          alt={preset.name}
                          className="w-12 h-14 object-cover rounded-xs shrink-0 border border-[#D9C2B6]"
                        />
                        <div className="min-w-0">
                          <h4 className="font-serif font-bold text-base truncate" style={{ color: colors.deepAccent }}>
                            {preset.name}
                          </h4>
                          <span className="text-[10px] font-medium opacity-75 block truncate">
                            {preset.subtitle}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] opacity-80 leading-snug">{preset.description}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CAMPAIGN_COLLECTIONS.map((col) => {
                  const selected = selectedCollection.id === col.id;
                  const thumb = getFloralPhoto(col.photos[0], colors);
                  return (
                    <div
                      key={col.id}
                      data-collection-card={col.id}
                      onClick={() => setPreviewCollectionId(col.id)}
                      className={`p-3.5 rounded-md border cursor-pointer transition-all flex flex-col gap-2 ${
                        selected ? 'ring-2 ring-[#5D1F28] shadow-md' : 'hover:border-[#C46D53]'
                      }`}
                      style={{
                        backgroundColor: selected ? 'white' : colors.secondarySurface,
                        borderColor: selected ? colors.deepAccent : colors.borderHairline,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={thumb.src}
                          alt={col.name}
                          className="w-12 h-14 object-cover rounded-xs shrink-0 border border-[#D9C2B6]"
                        />
                        <div className="min-w-0">
                          <h4 className="font-serif font-bold text-base truncate" style={{ color: colors.deepAccent }}>
                            {col.name}
                          </h4>
                          <span className="text-[10px] font-medium opacity-75 block">
                            7 Distinct Slides · {col.themeId === 'tuscan_terracotta' ? 'Tuscan Terracotta' : 'Tuscan Sunset'}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] opacity-80 leading-snug">{col.description}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Live Preview & Scoped Apply Drawer */}
          <div className="lg:col-span-5 p-5 overflow-y-auto bg-white flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: colors.borderHairline }}>
                <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: colors.deepAccent }}>
                  <Eye className="w-4 h-4" />
                  Live Campaign Preview
                </span>
                <span className="text-[11px] opacity-75">
                  {previewTheme.name}
                </span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-lg" style={{ color: colors.deepAccent }}>
                  {activeTab === 'presets' ? selectedPreset.name : selectedCollection.name}
                </h4>
                <p className="text-xs opacity-80 mt-0.5 leading-relaxed">
                  {activeTab === 'presets'
                    ? selectedPreset.description
                    : selectedCollection.description}
                </p>
              </div>

              {/* 7-Slide Photo Strip Preview (Distinct Non-Repeating) */}
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70 block mb-1.5">
                  7 Coordinated Vector Floral Scenes (Non-Repeating)
                </span>
                <div className="grid grid-cols-7 gap-1">
                  {activeCollectionForPreview.photos.map((photoId, idx) => {
                    const p = getFloralPhoto(photoId, colors);
                    return (
                      <div key={idx} className="flex flex-col items-center gap-0.5">
                        <img
                          src={p.src}
                          alt={p.title}
                          title={`Slide ${idx + 1}: ${p.title}`}
                          className="w-full aspect-[4/5] object-cover rounded-xs border border-[#D9C2B6]"
                        />
                        <span className="text-[9px] font-mono opacity-75">S{idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Palette & Surface Metadata */}
              <div
                className="p-3 rounded border flex flex-col gap-2 text-xs"
                style={{ backgroundColor: colors.secondarySurface, borderColor: colors.borderHairline }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Palette</span>
                  <div className="flex items-center gap-1">
                    {[
                      previewTheme.colors.primarySurface,
                      previewTheme.colors.deepAccent,
                      previewTheme.colors.terracotta,
                      previewTheme.colors.mutedAccent,
                      previewTheme.colors.metallicAccent,
                    ].map((hex, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-xs border border-[#D9C2B6]"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                {previewTypo && (
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Typography</span>
                    <span className="opacity-85">{previewTypo.name}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="font-semibold">Texture Surface</span>
                  <span className="opacity-85">
                    {previewTexture ? `${previewTexture.name} (${selectedPreset.textureOpacity}%)` : 'Clean (Unchanged)'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold">Overlay Policy</span>
                  <span className="opacity-85">
                    {previewCoverArt
                      ? `Curated Large Art (${previewCoverArt.title})`
                      : 'Zero unwanted slide overlays'}
                  </span>
                </div>
              </div>

              {previewCoverArt && (
                <div className="flex items-center gap-3 p-2.5 rounded border border-[#D9C2B6] bg-[#FAF6F0]">
                  <div className="w-14 h-16 shrink-0 flex items-center justify-center">
                    <LargeArtworkImg artworkId={previewCoverArt.id} colors={colors} className="h-full w-auto object-contain" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#C46D53] block">
                      Included Large Floral Artwork
                    </span>
                    <span className="text-xs font-semibold text-[#5D1F28] block truncate">
                      {previewCoverArt.title}
                    </span>
                    <span className="text-[10px] text-[#6D4548] block">
                      Editable as a Mixed-Media Canvas layer (Slides 2–5 &amp; 7 stay uncluttered)
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Scoped Apply Buttons */}
            <div className="flex flex-col gap-2 pt-3 border-t" style={{ borderColor: colors.borderHairline }}>
              <button
                type="button"
                data-apply-scope="all"
                onClick={() => {
                  if (activeTab === 'presets') {
                    onApplyArtDirection(selectedPreset, 'all');
                  } else {
                    onApplyCollection(selectedCollection, 'all');
                  }
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-sm text-xs font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                style={{ backgroundColor: colors.deepAccent }}
              >
                <Sparkles className="w-4 h-4" />
                Apply to Entire Campaign (Slides 1–7)
              </button>

              <button
                type="button"
                data-apply-scope="current"
                onClick={() => {
                  if (activeTab === 'presets') {
                    onApplyArtDirection(selectedPreset, 'current');
                  } else {
                    onApplyCollection(selectedCollection, 'current');
                  }
                  onClose();
                }}
                className="w-full py-2 px-4 rounded-sm border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer hover:bg-[#FAF6F0]"
                style={{ borderColor: colors.deepAccent, color: colors.deepAccent }}
              >
                <Check className="w-3.5 h-3.5" />
                Apply Only to Slide {activeSlide}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
