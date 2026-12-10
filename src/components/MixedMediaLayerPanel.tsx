import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  FlipHorizontal,
  FlipVertical,
  Image as ImageIcon,
  Layers,
  Lock,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  ArtworkStyleId,
  BrandColors,
  CanvasMediaLayer,
  LayerBlendMode,
} from '../types';
import { ARTWORK_STYLES, LARGE_FLORAL_ARTWORK } from '../data/floralArtwork';
import { FLORAL_PHOTO_LIST } from '../data/floralPhotos';
import { FLORAL_ILLUSTRATIONS } from '../data/floralIllustrations';
import { LargeArtworkImg } from './CoverCompositions';
import { processIsolatedArtworkToTransparentPng } from '../utils/artworkCutout';

interface MixedMediaLayerPanelProps {
  activeSlide: number;
  layers: CanvasMediaLayer[];
  selectedLayerId: string | null;
  colors: BrandColors;
  onSelectLayer: (id: string | null) => void;
  onAddLayer: (layer: CanvasMediaLayer) => void;
  onUpdateLayer: (id: string, patch: Partial<CanvasMediaLayer>) => void;
  onMoveOrder: (id: string, direction: 'up' | 'down') => void;
  onDuplicateLayer: (id: string) => void;
  onDeleteLayer: (id: string) => void;
  onClearAllLayers: () => void;
  triggerNotification: (msg: string) => void;
}

export function createDefaultLayer(
  partial: Pick<CanvasMediaLayer, 'type' | 'assetId' | 'title'> & Partial<CanvasMediaLayer>
): CanvasMediaLayer {
  return {
    id: `layer_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    visible: true,
    locked: false,
    x: partial.x ?? 50,
    y: partial.y ?? 54,
    widthPct: partial.widthPct ?? (partial.type === 'artwork' ? 65 : partial.type === 'photo' ? 52 : 24),
    rotation: 0,
    opacity: 100,
    flipX: false,
    flipY: false,
    cropScale: 1,
    cropX: 50,
    cropY: 50,
    blendMode: 'normal',
    zDepth: partial.zDepth ?? 'above_text',
    ...partial,
  };
}

export const MixedMediaLayerPanel: React.FC<MixedMediaLayerPanelProps> = ({
  activeSlide,
  layers,
  selectedLayerId,
  colors,
  onSelectLayer,
  onAddLayer,
  onUpdateLayer,
  onMoveOrder,
  onDuplicateLayer,
  onDeleteLayer,
  onClearAllLayers,
  triggerNotification,
}) => {
  const [pickerMode, setPickerMode] = useState<'none' | 'artwork' | 'photo' | 'decorative' | 'ai'>('none');
  const [replacingLayerId, setReplacingLayerId] = useState<string | null>(null);
  const [artStyleFilter, setArtStyleFilter] = useState<string>('all');
  const [aiSubject, setAiSubject] = useState<string>('Lush crimson garden rose with dark stem and buds');
  const [aiStyle, setAiStyle] = useState<ArtworkStyleId>('watercolor');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const customUploadRef = useRef<HTMLInputElement>(null);
  const selectedLayer = layers.find((l) => l.id === selectedLayerId) || layers[layers.length - 1] || null;

  const handleUploadCustomArtwork = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const cleanPng = await processIsolatedArtworkToTransparentPng(reader.result, 34);
        const layer = createDefaultLayer({
          type: 'artwork',
          assetId: 'custom_upload',
          title: file.name.replace(/\.[^.]+$/, ''),
          customDataUrl: cleanPng,
          widthPct: 65,
          x: 52,
          y: 55,
          zDepth: 'above_text',
        });
        onAddLayer(layer);
        onSelectLayer(layer.id);
        setPickerMode('none');
        triggerNotification(`Added transparent artwork layer "${layer.title}"`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleGenerateAiArtwork = async () => {
    if (!aiSubject.trim()) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const resp = await fetch('/api/generate-floral-art', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: aiSubject.trim(), style: aiStyle }),
      });
      const json = await resp.json();
      if (!resp.ok || !json.imageDataUrl) {
        throw new Error(json.error || 'AI floral generation requires an active paid Gemini API key.');
      }
      const cleanPng = await processIsolatedArtworkToTransparentPng(json.imageDataUrl, 36);
      const layer = createDefaultLayer({
        type: 'artwork',
        assetId: `custom_ai_${aiStyle}`,
        title: `AI · ${aiSubject.slice(0, 28)}`,
        customDataUrl: cleanPng,
        widthPct: 65,
        x: 50,
        y: 54,
        zDepth: 'above_text',
      });
      onAddLayer(layer);
      onSelectLayer(layer.id);
      setPickerMode('none');
      triggerNotification('Generated & placed isolated AI floral artwork');
    } catch (err: any) {
      setAiError(err?.message || 'Unable to generate custom AI floral illustration.');
    } finally {
      setAiLoading(false);
    }
  };

  const filteredArtworks =
    artStyleFilter === 'all'
      ? LARGE_FLORAL_ARTWORK
      : artStyleFilter === 'painted_plates'
      ? LARGE_FLORAL_ARTWORK.filter((a) => a.sourceType === 'painted_png')
      : LARGE_FLORAL_ARTWORK.filter((a) => a.style === artStyleFilter);

  return (
    <div className="flex flex-col gap-3 text-xs">
      <input
        ref={customUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleUploadCustomArtwork}
      />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-2">
        <div>
          <span className="font-serif font-semibold text-[#5D1F28] text-base flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#C46D53]" />
            Mixed-Media Canvas · Slide {activeSlide}
          </span>
          <span className="text-[10px] text-[#6D4548] block">
            Combine real bouquet photography &amp; large floral plates · drag directly on stage
          </span>
        </div>
        {layers.length > 0 && (
          <button
            type="button"
            onClick={onClearAllLayers}
            className="text-[10px] font-semibold text-[#8E1B24] hover:underline cursor-pointer shrink-0"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Add Layer Buttons */}
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => {
            setReplacingLayerId(null);
            setPickerMode(pickerMode === 'artwork' ? 'none' : 'artwork');
          }}
          className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded border font-semibold cursor-pointer transition-colors ${
            pickerMode === 'artwork'
              ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
              : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          Floral Art ({LARGE_FLORAL_ARTWORK.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setReplacingLayerId(null);
            setPickerMode(pickerMode === 'photo' ? 'none' : 'photo');
          }}
          className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded border font-semibold cursor-pointer transition-colors ${
            pickerMode === 'photo'
              ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
              : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#5D1F28]'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          Real Flowers ({FLORAL_PHOTO_LIST.length})
        </button>
        <button
          type="button"
          onClick={() => customUploadRef.current?.click()}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] font-medium hover:bg-[#FAF6F0] cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          Upload Art PNG/SVG
        </button>
        <button
          type="button"
          onClick={() => {
            setReplacingLayerId(null);
            setPickerMode(pickerMode === 'ai' ? 'none' : 'ai');
          }}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded border font-medium cursor-pointer ${
            pickerMode === 'ai'
              ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
              : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:bg-[#FAF6F0]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B8965A]" />
          Custom AI Art
        </button>
      </div>

      {/* Asset Pickers */}
      {pickerMode === 'artwork' && (
        <div className="p-2.5 rounded border border-[#B8965A] bg-[#FAF6F0] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">
              {replacingLayerId ? 'Replace Layer Artwork' : 'Select Large Floral Artwork'}
            </span>
            <button
              type="button"
              onClick={() => {
                setPickerMode('none');
                setReplacingLayerId(null);
              }}
              className="text-[10px] text-[#6D4548] cursor-pointer"
            >
              Close
            </button>
          </div>
          <select
            value={artStyleFilter}
            onChange={(e) => setArtStyleFilter(e.target.value)}
            className="w-full p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
          >
            {ARTWORK_STYLES.map((st) => (
              <option key={st.id} value={st.id}>
                {st.label}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-1.5 max-h-60 overflow-y-auto pr-0.5">
            {filteredArtworks.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  if (replacingLayerId) {
                    onUpdateLayer(replacingLayerId, {
                      type: 'artwork',
                      assetId: art.id,
                      title: art.title,
                      customDataUrl: undefined,
                    });
                    setReplacingLayerId(null);
                    setPickerMode('none');
                    triggerNotification(`Replaced layer with "${art.title}"`);
                  } else {
                    const layer = createDefaultLayer({
                      type: 'artwork',
                      assetId: art.id,
                      title: art.title,
                      widthPct: art.recommendedCoverScale || 65,
                      x: 52,
                      y: 54,
                      zDepth: 'above_text',
                    });
                    onAddLayer(layer);
                    onSelectLayer(layer.id);
                    setPickerMode('none');
                    triggerNotification(`Added "${art.title}" (${layer.widthPct}% width)`);
                  }
                }}
                className="p-1.5 rounded border border-[#D9C2B6] bg-white hover:border-[#5D1F28] text-left cursor-pointer flex flex-col gap-1"
              >
                <div className="w-full h-20 bg-[#F4EDE3] rounded-xs flex items-center justify-center p-1 overflow-hidden">
                  <LargeArtworkImg artworkId={art.id} colors={colors} className="h-full w-auto object-contain" />
                </div>
                <span className="text-[10px] font-semibold text-[#5D1F28] truncate">
                  {art.title}
                </span>
                <span className="text-[9px] text-[#6D4548] truncate">{art.styleLabel}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {pickerMode === 'photo' && (
        <div className="p-2.5 rounded border border-[#B8965A] bg-[#FAF6F0] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">
              {replacingLayerId ? 'Replace Flower Layer' : 'Add Real Bouquet / Flower Layer'}
            </span>
            <button
              type="button"
              onClick={() => {
                setPickerMode('none');
                setReplacingLayerId(null);
              }}
              className="text-[10px] text-[#6D4548] cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
            {FLORAL_PHOTO_LIST.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  if (replacingLayerId) {
                    onUpdateLayer(replacingLayerId, {
                      type: 'photo',
                      assetId: photo.id,
                      title: photo.title,
                      customDataUrl: undefined,
                    });
                    setReplacingLayerId(null);
                    setPickerMode('none');
                  } else {
                    const layer = createDefaultLayer({
                      type: 'photo',
                      assetId: photo.id,
                      title: photo.title,
                      widthPct: 48,
                      x: 34,
                      y: 52,
                      zDepth: 'below_text',
                    });
                    onAddLayer(layer);
                    onSelectLayer(layer.id);
                    setPickerMode('none');
                    triggerNotification(`Added photo layer "${photo.title}"`);
                  }
                }}
                className="p-1 rounded border border-[#D9C2B6] bg-white hover:border-[#5D1F28] text-left cursor-pointer"
              >
                <img src={photo.src} alt={photo.alt} className="w-full h-16 object-cover rounded-xs" />
                <span className="text-[10px] font-semibold text-[#5D1F28] block truncate mt-1">
                  {photo.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {pickerMode === 'decorative' && (
        <div className="p-2.5 rounded border border-[#B8965A] bg-[#FAF6F0] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">Optional Small Decorative Flourishes</span>
            <button
              type="button"
              onClick={() => setPickerMode('none')}
              className="text-[10px] text-[#6D4548] cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {FLORAL_ILLUSTRATIONS.slice(0, 6).map((orn) => (
              <button
                key={orn.id}
                type="button"
                onClick={() => {
                  const layer = createDefaultLayer({
                    type: 'decorative',
                    assetId: orn.id,
                    title: orn.title,
                    widthPct: 22,
                    x: 82,
                    y: 78,
                    zDepth: 'above_text',
                    tone: 'crimson',
                  });
                  onAddLayer(layer);
                  onSelectLayer(layer.id);
                  setPickerMode('none');
                }}
                className="p-1.5 rounded border border-[#D9C2B6] bg-white text-[10px] font-medium text-[#5D1F28] truncate cursor-pointer"
              >
                {orn.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {pickerMode === 'ai' && (
        <div className="p-3 rounded border border-[#B8965A] bg-[#FAF6F0] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#5D1F28]">Generate Isolated Floral Art</span>
            <button
              type="button"
              onClick={() => setPickerMode('none')}
              className="text-[10px] text-[#6D4548] cursor-pointer"
            >
              Close
            </button>
          </div>
          <input
            type="text"
            value={aiSubject}
            onChange={(e) => setAiSubject(e.target.value)}
            placeholder="Describe floral subject (e.g. Crimson peony branch)..."
            className="w-full p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
          />
          <select
            value={aiStyle}
            onChange={(e) => setAiStyle(e.target.value as ArtworkStyleId)}
            className="w-full p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
          >
            {ARTWORK_STYLES.filter((s) => s.id !== 'all').map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleGenerateAiArtwork}
            className="w-full py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] font-semibold cursor-pointer disabled:opacity-50"
          >
            {aiLoading ? 'Painting Transparent PNG...' : 'Generate & Add to Slide'}
          </button>
          {aiError && (
            <p className="text-[10px] text-[#8E1B24] bg-white p-2 rounded border border-[#D9C2B6]">
              {aiError}
            </p>
          )}
        </div>
      )}

      {/* Active Layer Stack List */}
      {layers.length === 0 ? (
        <div className="p-3 rounded border border-dashed border-[#D9C2B6] bg-[#FAF6F0]/60 text-center text-[11px] text-[#6D4548]">
          No extra mixed-media layers on Slide {activeSlide}. Add a large vector floral illustration or botanical scene above.
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {[...layers].reverse().map((layer) => {
            const active = selectedLayer?.id === layer.id;
            return (
              <div
                key={layer.id}
                onClick={() => onSelectLayer(layer.id)}
                className={`p-2 rounded border flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                    : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <span className="font-semibold text-[#5D1F28] block truncate text-[11px]">
                    {layer.title}
                  </span>
                  <span className="text-[9px] text-[#6D4548]">
                    {layer.type.toUpperCase()} · {Math.round(layer.widthPct)}% ·{' '}
                    {layer.zDepth === 'above_text' ? 'Above Text' : 'Below Text'}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => onUpdateLayer(layer.id, { visible: !layer.visible })}
                    className="p-1 rounded hover:bg-black/5 text-[#5D1F28] cursor-pointer"
                    title={layer.visible ? 'Hide layer' : 'Show layer'}
                  >
                    {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 opacity-45" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateLayer(layer.id, { locked: !layer.locked })}
                    className="p-1 rounded hover:bg-black/5 text-[#5D1F28] cursor-pointer"
                    title={layer.locked ? 'Unlock layer' : 'Lock layer'}
                  >
                    {layer.locked ? <Lock className="w-3.5 h-3.5 text-[#C46D53]" /> : <Unlock className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveOrder(layer.id, 'up')}
                    className="p-1 rounded hover:bg-black/5 text-[#5D1F28] cursor-pointer"
                    title="Bring forward"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMoveOrder(layer.id, 'down')}
                    className="p-1 rounded hover:bg-black/5 text-[#5D1F28] cursor-pointer"
                    title="Send backward"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateLayer(layer.id)}
                    className="p-1 rounded hover:bg-black/5 text-[#5D1F28] cursor-pointer"
                    title="Duplicate layer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteLayer(layer.id)}
                    className="p-1 rounded hover:bg-black/5 text-[#8E1B24] cursor-pointer"
                    title="Delete layer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Granular Layer Transform Controls */}
      {selectedLayer && (
        <div
          className="p-3 rounded border flex flex-col gap-2.5"
          style={{ backgroundColor: colors.primarySurface, borderColor: colors.metallicAccent }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[#5D1F28] truncate">
              Edit: {selectedLayer.title}
            </span>
            <button
              type="button"
              onClick={() => {
                setReplacingLayerId(selectedLayer.id);
                setPickerMode(selectedLayer.type === 'photo' ? 'photo' : 'artwork');
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded border border-[#D9C2B6] bg-white text-[10px] font-semibold text-[#5D1F28] cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              Replace
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Scale Width ({Math.round(selectedLayer.widthPct)}%)
              </span>
              <input
                type="range"
                min={15}
                max={115}
                step={1}
                disabled={selectedLayer.locked}
                value={selectedLayer.widthPct ?? 50}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { widthPct: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Opacity ({selectedLayer.opacity ?? 100}%)
              </span>
              <input
                type="range"
                min={10}
                max={100}
                step={2}
                value={selectedLayer.opacity ?? 100}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { opacity: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>

            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Position X ({Math.round(selectedLayer.x ?? 50)}%)
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                disabled={selectedLayer.locked}
                value={selectedLayer.x ?? 50}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { x: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Position Y ({Math.round(selectedLayer.y ?? 50)}%)
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                disabled={selectedLayer.locked}
                value={selectedLayer.y ?? 50}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { y: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>

            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Rotate ({selectedLayer.rotation ?? 0}°)
              </span>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                disabled={selectedLayer.locked}
                value={selectedLayer.rotation ?? 0}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { rotation: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#6D4548] block">
                Crop / Zoom ({(selectedLayer.cropScale ?? 1).toFixed(2)}x)
              </span>
              <input
                type="range"
                min={1}
                max={2.2}
                step={0.05}
                value={selectedLayer.cropScale ?? 1}
                onChange={(e) =>
                  onUpdateLayer(selectedLayer.id, { cropScale: parseFloat(e.target.value) })
                }
                className="w-full accent-[#5D1F28]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={selectedLayer.blendMode ?? 'normal'}
              onChange={(e) =>
                onUpdateLayer(selectedLayer.id, { blendMode: e.target.value as LayerBlendMode })
              }
              className="p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
            >
              <option value="normal">Blend · Normal</option>
              <option value="multiply">Blend · Multiply</option>
              <option value="screen">Blend · Screen</option>
              <option value="overlay">Blend · Overlay</option>
              <option value="darken">Blend · Darken</option>
            </select>

            <select
              value={selectedLayer.zDepth ?? 'above_text'}
              onChange={(e) =>
                onUpdateLayer(selectedLayer.id, {
                  zDepth: e.target.value as 'below_text' | 'above_text',
                })
              }
              className="p-1.5 rounded border border-[#D9C2B6] bg-white text-[11px]"
            >
              <option value="above_text">Above Typography</option>
              <option value="below_text">Behind Typography</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onUpdateLayer(selectedLayer.id, { flipX: !selectedLayer.flipX })}
              className={`flex-1 flex items-center justify-center gap-1 py-1 rounded border text-[10px] font-semibold cursor-pointer ${
                selectedLayer.flipX
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
              }`}
            >
              <FlipHorizontal className="w-3 h-3" />
              Flip H
            </button>
            <button
              type="button"
              onClick={() => onUpdateLayer(selectedLayer.id, { flipY: !selectedLayer.flipY })}
              className={`flex-1 flex items-center justify-center gap-1 py-1 rounded border text-[10px] font-semibold cursor-pointer ${
                selectedLayer.flipY
                  ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                  : 'bg-white text-[#5D1F28] border-[#D9C2B6]'
              }`}
            >
              <FlipVertical className="w-3 h-3" />
              Flip V
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateLayer(selectedLayer.id, {
                  x: 50,
                  y: 54,
                  rotation: 0,
                  cropScale: 1,
                  flipX: false,
                  flipY: false,
                })
              }
              className="flex-1 py-1 rounded border border-[#D9C2B6] bg-white text-[10px] font-semibold text-[#5D1F28] cursor-pointer"
            >
              Reset Pose
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
