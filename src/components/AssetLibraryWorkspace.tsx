import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Flower2,
  ImagePlus,
  Layers,
  Paintbrush,
  Search,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  ArtworkStyleId,
  BrandColors,
  CanvasMediaLayer,
  FloralIllustrationId,
  FloralPhotoId,
  TextureLayerConfig,
} from '../types';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import { ARTWORK_STYLES, LARGE_FLORAL_ARTWORK } from '../data/floralArtwork';
import { FLORAL_ILLUSTRATIONS, FloralIllustrationGraphic } from '../data/floralIllustrations';
import { TEXTURE_PRESETS } from '../data/textures';
import { generateTextureTileDataUrl, isCoverSpreadTexture } from '../utils/textureEngine';
import { LargeArtworkImg } from './CoverCompositions';
import { createDefaultLayer } from './MixedMediaLayerPanel';
import { processIsolatedArtworkToTransparentPng } from '../utils/artworkCutout';

type AssetTabId = 'photography' | 'illustrations' | 'decorative' | 'textures';

interface AssetLibraryWorkspaceProps {
  activeSlide: number;
  colors: BrandColors;
  activePhotoId?: FloralPhotoId | 'custom';
  activeTexture: TextureLayerConfig;
  onSetSlideBasePhoto: (photoId: FloralPhotoId | 'custom', customDataUrl?: string) => void;
  onAddCanvasLayer: (layer: CanvasMediaLayer) => void;
  onApplyTexture: (config: TextureLayerConfig, scope: 'all' | 'current') => void;
  onRemoveTexture: (scope: 'all' | 'current') => void;
  onGoToCreate: (focusTab?: 'layers' | 'photo_art' | 'texture') => void;
  triggerNotification: (msg: string) => void;
}

export const AssetLibraryWorkspace: React.FC<AssetLibraryWorkspaceProps> = ({
  activeSlide,
  colors,
  activePhotoId,
  activeTexture,
  onSetSlideBasePhoto,
  onAddCanvasLayer,
  onApplyTexture,
  onRemoveTexture,
  onGoToCreate,
  triggerNotification,
}) => {
  const [assetTab, setAssetTab] = useState<AssetTabId>('photography');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [artStyleFilter, setArtStyleFilter] = useState<string>('all');
  const [aiSubject, setAiSubject] = useState<string>('Lush crimson garden rose with dark leaves');
  const [aiStyle, setAiStyle] = useState<ArtworkStyleId>('watercolor');
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const photoUploadRef = useRef<HTMLInputElement>(null);
  const artUploadRef = useRef<HTMLInputElement>(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredPhotos = useMemo(
    () =>
      FLORAL_PHOTO_LIST.filter(
        (p) =>
          !q ||
          `${p.title} ${p.subject} ${p.tags.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredArtworks = useMemo(
    () =>
      LARGE_FLORAL_ARTWORK.filter((a) => {
        if (artStyleFilter === 'painted_plates' && a.sourceType !== 'painted_png') return false;
        if (
          artStyleFilter !== 'all' &&
          artStyleFilter !== 'painted_plates' &&
          a.style !== artStyleFilter
        ) {
          return false;
        }
        if (q) {
          return `${a.title} ${a.floralSubject} ${a.styleLabel} ${a.tags.join(' ')}`
            .toLowerCase()
            .includes(q);
        }
        return true;
      }),
    [artStyleFilter, q]
  );

  const filteredDecoratives = useMemo(
    () =>
      FLORAL_ILLUSTRATIONS.filter(
        (d) =>
          !q ||
          `${d.title} ${d.description} ${d.tags.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredTextures = useMemo(
    () =>
      TEXTURE_PRESETS.filter(
        (t) =>
          !q ||
          `${t.name} ${t.category} ${t.description}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSetSlideBasePhoto('custom', reader.result);
        onGoToCreate('photo_art');
        triggerNotification(`Loaded custom flower photo on Slide ${activeSlide}`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleUploadArt = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const cleanPng = await processIsolatedArtworkToTransparentPng(reader.result, 34, true);
        const layer = createDefaultLayer({
          type: 'artwork',
          assetId: 'custom_upload',
          title: file.name.replace(/\.[^.]+$/, ''),
          customDataUrl: cleanPng,
          widthPct: 64,
          x: 52,
          y: 54,
          zDepth: 'above_text',
        });
        onAddCanvasLayer(layer);
        onGoToCreate('layers');
        triggerNotification(`Added transparent illustration "${layer.title}" to Slide ${activeSlide}`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleGenerateAiArt = async () => {
    if (!aiSubject.trim()) return;
    setAiLoading(true);
    try {
      const resp = await fetch('/api/generate-floral-art', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: aiSubject.trim(), style: aiStyle }),
      });
      const json = await resp.json();
      if (!resp.ok || !json.imageDataUrl) {
        throw new Error(json.error || 'AI floral generation requires a configured Gemini API key.');
      }
      const cleanPng = await processIsolatedArtworkToTransparentPng(json.imageDataUrl, 36, true);
      const layer = createDefaultLayer({
        type: 'artwork',
        assetId: `custom_ai_${aiStyle}`,
        title: `AI · ${aiSubject.slice(0, 24)}`,
        customDataUrl: cleanPng,
        widthPct: 64,
        x: 50,
        y: 54,
        zDepth: 'above_text',
      });
      onAddCanvasLayer(layer);
      onGoToCreate('layers');
      triggerNotification('Generated custom floral art & added to active slide');
    } catch (err: any) {
      triggerNotification(err?.message || 'Unable to generate custom floral artwork.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      <input
        ref={photoUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleUploadPhoto}
      />
      <input
        ref={artUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleUploadArt}
      />

      {/* Asset Library Header */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
            4 Clean Botanical Asset Categories
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-0.5">
            Asset Library
          </h1>
          <p className="text-xs text-[#6D4548] mt-1 max-w-2xl">
            Photography, large botanical artwork, decorative flourishes, and surface textures stay strictly separated and combine cleanly on any slide canvas (Target: Slide {activeSlide}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => photoUploadRef.current?.click()}
            className="px-3.5 py-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-xs font-semibold text-[#5D1F28] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Photo
          </button>
          <button
            type="button"
            onClick={() => artUploadRef.current?.click()}
            className="px-3.5 py-2 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ImagePlus className="w-3.5 h-3.5" />
            Upload Floral Art (PNG/SVG)
          </button>
        </div>
      </div>

      {/* Category Tabs & Search */}
      <div className="bg-white border border-[#D9C2B6] rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: 'photography' as const, label: `Real Flower Photography (${FLORAL_PHOTO_LIST.length})`, icon: Camera },
            { id: 'illustrations' as const, label: `Large Floral Illustrations (${LARGE_FLORAL_ARTWORK.length})`, icon: Paintbrush },
            { id: 'decorative' as const, label: `Decorative Elements (${FLORAL_ILLUSTRATIONS.length})`, icon: Flower2 },
            { id: 'textures' as const, label: `Textures & Paper (${TEXTURE_PRESETS.length})`, icon: Layers },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = assetTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAssetTab(tab.id)}
                className={`px-3.5 py-2 rounded text-xs font-semibold border cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                    : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6D4548] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by flower, tag or style..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded focus:outline-none focus:border-[#5D1F28]"
          />
        </div>
      </div>

      {/* TAB A: REAL FLOWER PHOTOGRAPHY ONLY */}
      {assetTab === 'photography' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo) => {
            const isBaseActive = activePhotoId === photo.id;
            return (
              <div
                key={photo.id}
                className={`bg-white border rounded-md p-3 flex flex-col justify-between gap-2.5 ${
                  isBaseActive ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/30' : 'border-[#D9C2B6]'
                }`}
              >
                <div>
                  <div className="aspect-[4/5] w-full rounded overflow-hidden bg-[#F4EDE3] border border-[#EAE0D5]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28] mt-2.5 leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-[#6D4548] line-clamp-2 mt-0.5">{photo.subject}</p>
                </div>

                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSetSlideBasePhoto(photo.id);
                      onGoToCreate('photo_art');
                      triggerNotification(`Set base photo on Slide ${activeSlide}: ${photo.title}`);
                    }}
                    className="py-1.5 px-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[11px] font-semibold text-[#5D1F28] cursor-pointer"
                  >
                    {isBaseActive ? 'Active Frame' : 'Set Slide Frame'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const layer = createDefaultLayer({
                        type: 'photo',
                        assetId: photo.id,
                        title: photo.title,
                        widthPct: 50,
                        x: 50,
                        y: 52,
                        zDepth: 'below_text',
                      });
                      onAddCanvasLayer(layer);
                      onGoToCreate('layers');
                      triggerNotification(`Added photo layer "${photo.title}" on Slide ${activeSlide}`);
                    }}
                    className="py-1.5 px-2 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-[11px] font-semibold cursor-pointer"
                  >
                    + Add as Layer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB B: LARGE FLORAL ILLUSTRATIONS (6 Painted/Engraved Cutouts + Vector Plates) */}
      {assetTab === 'illustrations' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-[#D9C2B6] rounded-md p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto">
              {ARTWORK_STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setArtStyleFilter(st.id)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer whitespace-nowrap shrink-0 ${
                    artStyleFilter === st.id
                      ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                      : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* Compact Custom AI Illustration Strip */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={aiSubject}
                onChange={(e) => setAiSubject(e.target.value)}
                placeholder="Custom AI floral subject..."
                className="px-2.5 py-1.5 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded w-48"
              />
              <select
                value={aiStyle}
                onChange={(e) => setAiStyle(e.target.value as ArtworkStyleId)}
                className="px-2 py-1.5 text-xs bg-[#FAF6F0] border border-[#D9C2B6] rounded text-[#5D1F28]"
              >
                <option value="watercolor">Watercolor</option>
                <option value="gouache">Gouache</option>
                <option value="engraving">Engraving</option>
              </select>
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleGenerateAiArt}
                className="px-3 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {aiLoading ? 'Generating...' : 'Generate Art'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredArtworks.map((art) => (
              <div
                key={art.id}
                className="bg-white border border-[#D9C2B6] rounded-md p-3 flex flex-col justify-between gap-2.5 hover:border-[#5D1F28] transition-colors"
              >
                <div>
                  <div className="aspect-[4/5] w-full rounded bg-[#FAF6F0] border border-[#EAE0D5] p-3 flex items-center justify-center overflow-hidden">
                    <LargeArtworkImg
                      artworkId={art.id}
                      colors={colors}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C46D53] mt-2.5 block">
                    {art.styleLabel}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-[#5D1F28] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-[11px] text-[#6D4548] line-clamp-2 mt-0.5">
                    {art.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const layer = createDefaultLayer({
                      type: 'artwork',
                      assetId: art.id,
                      title: art.title,
                      widthPct: art.recommendedCoverScale || 64,
                      x: 52,
                      y: 54,
                      zDepth: 'above_text',
                    });
                    onAddCanvasLayer(layer);
                    onGoToCreate('layers');
                    triggerNotification(`Added large botanical illustration "${art.title}" to Slide ${activeSlide}`);
                  }}
                  className="w-full py-2 px-3 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                >
                  Place on Slide {activeSlide}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB C: SMALL DECORATIVE ELEMENTS */}
      {assetTab === 'decorative' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredDecoratives.map((dec) => (
            <div
              key={dec.id}
              className="bg-white border border-[#D9C2B6] rounded-md p-3 flex flex-col justify-between gap-2.5 hover:border-[#5D1F28]"
            >
              <div>
                <div className="aspect-square rounded bg-[#FAF6F0] border border-[#EAE0D5] p-4 flex items-center justify-center">
                  <FloralIllustrationGraphic
                    id={dec.id as FloralIllustrationId}
                    tone="crimson"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C46D53] mt-2 block">
                  {dec.category.replace('_', ' ')}
                </span>
                <h3 className="font-serif text-sm font-semibold text-[#5D1F28] leading-snug">
                  {dec.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  const layer = createDefaultLayer({
                    type: 'decorative',
                    assetId: dec.id,
                    title: dec.title,
                    widthPct: 24,
                    x: 82,
                    y: 78,
                    zDepth: 'above_text',
                    tone: 'crimson',
                  });
                  onAddCanvasLayer(layer);
                  onGoToCreate('layers');
                  triggerNotification(`Placed decorative element "${dec.title}" on Slide ${activeSlide}`);
                }}
                className="w-full py-1.5 px-2.5 rounded bg-[#FAF6F0] border border-[#D9C2B6] hover:bg-[#5D1F28] hover:text-[#FAF6F0] hover:border-[#5D1F28] text-xs font-semibold text-[#5D1F28] cursor-pointer transition-colors"
              >
                Place on Slide {activeSlide}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB D: TEXTURES & SURFACE FINISHES */}
      {assetTab === 'textures' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-[#D9C2B6] rounded-md p-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#5D1F28]">
                Active Surface Texture: {activeTexture.visible && activeTexture.textureId !== 'none' ? activeTexture.textureId : 'None'}
              </h3>
              <p className="text-xs text-[#6D4548]">
                Apply a paper, linen, watercolor wash, or film grain surface across all slides or exclusively to Slide {activeSlide}.
              </p>
            </div>
            {activeTexture.textureId !== 'none' && activeTexture.visible && (
              <button
                type="button"
                onClick={() => {
                  onRemoveTexture('all');
                  triggerNotification('Removed texture overlay from all slides');
                }}
                className="px-3 py-1.5 rounded border border-[#D9C2B6] text-xs font-semibold text-[#8E1B24] hover:bg-[#FAF6F0] cursor-pointer"
              >
                Remove Texture
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredTextures.map((tex) => {
              const tileUrl = generateTextureTileDataUrl(tex.id);
              const isCover = isCoverSpreadTexture(tex.id);
              const isSelected = activeTexture.visible && activeTexture.textureId === tex.id;

              return (
                <div
                  key={tex.id}
                  className={`bg-white border rounded-md p-3 flex flex-col justify-between gap-2.5 ${
                    isSelected ? 'border-[#5D1F28] ring-1 ring-[#5D1F28]/30' : 'border-[#D9C2B6]'
                  }`}
                >
                  <div>
                    <div
                      className="w-full h-28 rounded border border-[#EAE0D5] relative overflow-hidden flex items-center justify-center"
                      style={{ backgroundColor: colors.primarySurface }}
                    >
                      <span className="font-serif italic text-lg text-[#5D1F28]/70">
                        Grace &amp; Vine
                      </span>
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: tileUrl ? `url("${tileUrl}")` : tex.cssStyle,
                          backgroundRepeat: isCover ? 'no-repeat' : 'repeat',
                          backgroundSize: isCover ? '100% 100%' : '140px 140px',
                          opacity: Math.max(0.45, tex.defaultOpacity / 100),
                          mixBlendMode: tex.category === 'grain' ? 'overlay' : 'multiply',
                        }}
                      />
                    </div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C46D53] mt-2 block">
                      {tex.category}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-[#5D1F28]">
                      {tex.name}
                    </h3>
                    <p className="text-[11px] text-[#6D4548] line-clamp-2 mt-0.5">
                      {tex.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onApplyTexture(
                          {
                            textureId: tex.id,
                            visible: true,
                            opacity: tex.defaultOpacity,
                            scale: 100,
                            posX: 50,
                            posY: 50,
                            blendMode: tex.category === 'grain' ? 'overlay' : 'multiply',
                          },
                          'current'
                        );
                        onGoToCreate('texture');
                      }}
                      className="py-1.5 px-2 rounded border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[11px] font-semibold text-[#5D1F28] cursor-pointer"
                    >
                      Slide {activeSlide}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyTexture(
                          {
                            textureId: tex.id,
                            visible: true,
                            opacity: tex.defaultOpacity,
                            scale: 100,
                            posX: 50,
                            posY: 50,
                            blendMode: tex.category === 'grain' ? 'overlay' : 'multiply',
                          },
                          'all'
                        );
                        onGoToCreate('texture');
                      }}
                      className="py-1.5 px-2 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] text-[11px] font-semibold cursor-pointer flex items-center justify-center gap-1"
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      Apply All
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
