import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Layers,
  Package,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import { BrandAssetsState, BrandColors, BrandLogoId } from '../types';
import {
  BRAND_LOGO_OPTIONS,
  resolveActiveLogoId,
  resolveLogoOptionUrl,
} from '../brand/brandSystem';
import {
  MOCKUP_PRODUCTS,
  MockupFinishId,
  MockupProductId,
  MockupProductSpec,
  captureMockupDataUrl,
  exportAllMockupsZip,
  renderProductMockup,
} from '../utils/logoMockupEngine';
import { downloadBlobAsFile, downloadDataUrlAsFile } from '../utils/slideExporter';
import { recordExportInVault } from '../utils/exportVault';

interface LogoMockupStudioProps {
  brandAssets: BrandAssetsState;
  brandColors?: BrandColors;
  triggerNotification: (msg: string) => void;
  onClose?: () => void;
  isModal?: boolean;
}

const FINISH_OPTIONS: { id: MockupFinishId; name: string; icon: string; desc: string }[] = [
  { id: 'burgundy_ink', name: 'Burgundy Ink', icon: '🍷', desc: 'Deep romantic wine pigment' },
  { id: 'gold_foil', name: 'Gold Foil', icon: '✨', desc: 'Reflective metallic champagne foil' },
  { id: 'embroidered', name: '3D Embroidered', icon: '🧵', desc: 'Tactile relief needlework thread' },
  { id: 'deboss', name: 'Blind Deboss', icon: '⚜️', desc: 'Sunken letterpress impression' },
  { id: 'screenprint', name: 'Full Color Print', icon: '🎨', desc: 'Original master logo colors' },
  { id: 'white_ink', name: 'Ivory Screen', icon: '🤍', desc: 'Crisp opaque warm cream ink' },
];

export const LogoMockupStudio: React.FC<LogoMockupStudioProps> = ({
  brandAssets,
  brandColors,
  triggerNotification,
  onClose,
  isModal = true,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<MockupProductId>('flower_pack');
  const [selectedLogoId, setSelectedLogoId] = useState<BrandLogoId>(() =>
    resolveActiveLogoId(brandAssets)
  );
  const [finish, setFinish] = useState<MockupFinishId>('burgundy_ink');
  const [scalePct, setScalePct] = useState<number>(26);
  const [offsetXPct, setOffsetXPct] = useState<number>(0);
  const [offsetYPct, setOffsetYPct] = useState<number>(0);
  const [rotationDeg, setRotationDeg] = useState<number>(0);

  const [isExportingSingle, setIsExportingSingle] = useState<boolean>(false);
  const [isExportingZip, setIsExportingZip] = useState<boolean>(false);
  const [zipProgress, setZipProgress] = useState<string>('');
  const [zipPercent, setZipPercent] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeProduct = useMemo(
    () => MOCKUP_PRODUCTS.find((p) => p.id === selectedProductId) || MOCKUP_PRODUCTS[0],
    [selectedProductId]
  );

  const activeLogoUrl = useMemo(
    () => resolveLogoOptionUrl(selectedLogoId, brandAssets) || brandAssets.masterLogoUrl || '',
    [selectedLogoId, brandAssets]
  );

  // When product changes, reset to that product's calibrated scale & finish
  const handleSelectProduct = (product: MockupProductSpec) => {
    setSelectedProductId(product.id);
    setFinish(product.defaultFinish);
    setScalePct(product.defaultScale);
    setOffsetXPct(0);
    setOffsetYPct(0);
    setRotationDeg(0);
  };

  const handleResetPosition = () => {
    setScalePct(activeProduct.defaultScale);
    setOffsetXPct(0);
    setOffsetYPct(0);
    setRotationDeg(0);
  };

  // Render live preview on canvas whenever options change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    const previewSize = 960;
    if (canvas.width !== previewSize || canvas.height !== previewSize) {
      canvas.width = previewSize;
      canvas.height = previewSize;
    }

    renderProductMockup(ctx, previewSize, previewSize, {
      product: activeProduct,
      logoUrl: activeLogoUrl,
      finish,
      scalePct,
      offsetXPct,
      offsetYPct,
      rotationDeg,
      colors: brandColors,
    }).catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [
    activeProduct,
    activeLogoUrl,
    finish,
    scalePct,
    offsetXPct,
    offsetYPct,
    rotationDeg,
    brandColors,
  ]);

  const handleDownloadSingleMockup = async (format: 'jpeg' | 'png' = 'jpeg') => {
    if (!activeLogoUrl) {
      triggerNotification('Please select or upload a logo first');
      return;
    }
    setIsExportingSingle(true);
    try {
      const ext = format === 'jpeg' ? 'jpg' : 'png';
      const label = format.toUpperCase();
      const res = await captureMockupDataUrl(
        {
          product: activeProduct,
          logoUrl: activeLogoUrl,
          finish,
          scalePct,
          offsetXPct,
          offsetYPct,
          rotationDeg,
          colors: brandColors,
        },
        format,
        2048 // 2K Ultra High-Resolution Download
      );

      const filename = `Grace_and_Vine_${activeProduct.id}_${finish}_mockup_2K.${ext}`;
      await downloadBlobAsFile(res.blob, filename);

      recordExportInVault(res.blob, filename);

      triggerNotification(`Saved 2K ${activeProduct.name} Mockup to device (${label})`);
    } catch (err: any) {
      triggerNotification(`Mockup export error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExportingSingle(false);
    }
  };

  const handleDownloadAllMockupsZip = async () => {
    if (!activeLogoUrl) {
      triggerNotification('Please select or upload a logo first');
      return;
    }
    setIsExportingZip(true);
    setZipPercent(5);
    setZipProgress('Starting 2K Mockup Studio ZIP Package...');
    try {
      await exportAllMockupsZip(activeLogoUrl, (status, pct) => {
        setZipProgress(status);
        setZipPercent(pct);
      });
      triggerNotification('Downloaded complete 2K Mockup Collection ZIP to device');
    } catch (err: any) {
      triggerNotification(`ZIP error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExportingZip(false);
      setZipProgress('');
      setZipPercent(0);
    }
  };

  const containerContent = (
    <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden bg-[#FAF6F0]">
      {/* LEFT: Live Stage Canvas Viewport */}
      <div className="flex-1 flex flex-col min-h-0 bg-[#240A10]/95 p-3 sm:p-5 relative items-center justify-center overflow-hidden">
        {/* Top Active Product Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-[#FAF6F0] border border-[#B8965A] px-3 py-1.5 rounded-full shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#C46D53]" />
          <span className="text-xs font-semibold text-[#5D1F28]">{activeProduct.name}</span>
          <span className="text-[10px] text-[#6D4548] font-mono">2048×2048 2K Ready</span>
        </div>

        {/* Action Toolbar on Stage */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetPosition}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/90 hover:bg-white text-[#5D1F28] text-xs font-medium cursor-pointer shadow-sm border border-[#D9C2B6]"
            title="Reset to default product position"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Center</span>
          </button>
          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/90 hover:bg-white text-[#5D1F28] cursor-pointer shadow-sm border border-[#D9C2B6]"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Central Canvas Mockup Preview */}
        <div className="w-full h-full max-w-[560px] max-h-[560px] aspect-square flex items-center justify-center relative rounded-lg shadow-2xl overflow-hidden border border-[#B8965A]/40 bg-black/40">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain block select-none pointer-events-none"
            style={{ width: '100%', height: '100%' }}
          />

          {isExportingSingle && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white z-30">
              <Sparkles className="w-7 h-7 text-[#F1C3AF] animate-spin mb-2" />
              <span className="text-sm font-semibold">Capturing 2K Ultra Mockup...</span>
            </div>
          )}
        </div>

        {/* Bottom Quick Product Switcher Strip */}
        <div className="w-full max-w-[620px] mt-3.5 flex items-center gap-2 overflow-x-auto pb-1 px-1 z-10 shrink-0">
          {MOCKUP_PRODUCTS.map((prod) => {
            const isSelected = prod.id === selectedProductId;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => handleSelectProduct(prod)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md shrink-0 cursor-pointer transition-all text-xs font-medium ${
                  isSelected
                    ? 'bg-[#5D1F28] text-[#FAF6F0] border border-[#B8965A] shadow-md'
                    : 'bg-[#FAF6F0]/85 hover:bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6]'
                }`}
              >
                {prod.category === 'packaging' ? (
                  <Package className="w-3.5 h-3.5 text-[#C46D53]" />
                ) : prod.category === 'merch' ? (
                  <ShoppingBag className="w-3.5 h-3.5 text-[#B8965A]" />
                ) : (
                  <Award className="w-3.5 h-3.5 text-[#C46D53]" />
                )}
                <span>{prod.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Controls & Download Options Sidebar */}
      <aside className="w-full lg:w-[420px] bg-white border-l border-[#D9C2B6] flex flex-col shrink-0 lg:h-full overflow-y-auto p-5 gap-5 text-xs">
        {/* Header */}
        <div className="border-b border-[#D9C2B6] pb-3">
          <div className="flex items-center justify-between">
            <span className="font-serif font-semibold text-[#5D1F28] text-lg flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#C46D53]" />
              Logo Merch &amp; Mockup Studio
            </span>
            <span className="text-[10px] font-semibold text-[#B8965A] uppercase tracking-wider">
              2K HD
            </span>
          </div>
          <p className="text-[11px] text-[#6D4548] mt-0.5">
            Preview &amp; download your logo on flower bouquet wraps, canvas tote bags, artisan mugs, florist caps, and luxury packaging.
          </p>
        </div>

        {/* 1. Logo Selection */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-[#5D1F28] text-xs">Choose Logo to Apply</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              ...BRAND_LOGO_OPTIONS,
              ...(brandAssets.customLogoUrl
                ? [
                    {
                      id: 'custom' as BrandLogoId,
                      name: 'Custom Upload',
                      subtitle: brandAssets.customLogoName || 'Uploaded PNG',
                      url: brandAssets.customLogoUrl,
                    },
                  ]
                : []),
            ].map((opt) => {
              const active = selectedLogoId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedLogoId(opt.id)}
                  className={`p-2 rounded border text-left flex items-center gap-2.5 cursor-pointer transition-all ${
                    active
                      ? 'border-[#5D1F28] bg-[#FAF6F0] ring-1 ring-[#5D1F28]'
                      : 'border-[#D9C2B6] bg-white hover:border-[#C46D53]'
                  }`}
                >
                  <img
                    src={opt.url}
                    alt={opt.name}
                    className="w-9 h-9 object-contain rounded shrink-0 bg-white border border-[#D9C2B6]/60 p-0.5"
                  />
                  <div className="min-w-0">
                    <span className="font-semibold text-[11px] text-[#5D1F28] block truncate">
                      {opt.name}
                    </span>
                    <span className="text-[9px] text-[#6D4548] block truncate">
                      {opt.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Print / Finish Style */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="font-semibold text-[#5D1F28] text-xs">Print Finish &amp; Effect</label>
            <span className="text-[10px] text-[#C46D53] font-medium capitalize">
              {FINISH_OPTIONS.find((f) => f.id === finish)?.name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {FINISH_OPTIONS.map((f) => {
              const active = finish === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinish(f.id)}
                  className={`p-2 rounded border text-center flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    active
                      ? 'border-[#5D1F28] bg-[#FAF6F0] font-semibold text-[#5D1F28] ring-1 ring-[#5D1F28]'
                      : 'border-[#D9C2B6] bg-white text-[#6D4548] hover:border-[#C46D53]'
                  }`}
                >
                  <span className="text-base">{f.icon}</span>
                  <span className="text-[10px] leading-tight">{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Positioning & Scaling Controls */}
        <div className="p-3.5 rounded-md bg-[#FAF6F0] border border-[#D9C2B6] flex flex-col gap-2.5">
          <div className="flex items-center justify-between border-b border-[#D9C2B6] pb-1.5">
            <span className="font-semibold text-[#5D1F28]">Placement &amp; Scale</span>
            <button
              type="button"
              onClick={handleResetPosition}
              className="text-[10px] text-[#C46D53] font-semibold hover:underline cursor-pointer"
            >
              Reset Center
            </button>
          </div>

          <div>
            <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
              <span>Logo Size</span>
              <span className="font-mono">{scalePct}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={55}
              value={scalePct}
              onChange={(e) => setScalePct(parseInt(e.target.value, 10))}
              className="w-full accent-[#5D1F28]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
                <span>Offset X</span>
                <span className="font-mono">{offsetXPct}%</span>
              </div>
              <input
                type="range"
                min={-25}
                max={25}
                value={offsetXPct}
                onChange={(e) => setOffsetXPct(parseInt(e.target.value, 10))}
                className="w-full accent-[#5D1F28]"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
                <span>Offset Y</span>
                <span className="font-mono">{offsetYPct}%</span>
              </div>
              <input
                type="range"
                min={-25}
                max={25}
                value={offsetYPct}
                onChange={(e) => setOffsetYPct(parseInt(e.target.value, 10))}
                className="w-full accent-[#5D1F28]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[10px] text-[#6D4548] mb-0.5">
              <span>Rotation</span>
              <span className="font-mono">{rotationDeg}°</span>
            </div>
            <input
              type="range"
              min={-35}
              max={35}
              value={rotationDeg}
              onChange={(e) => setRotationDeg(parseInt(e.target.value, 10))}
              className="w-full accent-[#5D1F28]"
            />
          </div>
        </div>

        {/* 4. Instant Download & Export Options */}
        <div className="flex flex-col gap-2 mt-auto pt-2">
          <button
            type="button"
            disabled={isExportingSingle || isExportingZip}
            onClick={() => handleDownloadSingleMockup('jpeg')}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] font-semibold text-xs shadow-md cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4 text-[#B8965A]" />
            Download 2K {activeProduct.name} (JPEG)
          </button>

          <button
            type="button"
            disabled={isExportingSingle || isExportingZip}
            onClick={() => handleDownloadSingleMockup('png')}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-white border border-[#5D1F28] text-[#5D1F28] hover:bg-[#FAF6F0] font-medium text-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C46D53]" />
            Download High-Res (PNG)
          </button>

          <button
            type="button"
            disabled={isExportingSingle || isExportingZip}
            onClick={handleDownloadAllMockupsZip}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-[#FAF6F0] border border-[#B8965A] text-[#5D1F28] hover:bg-[#F3E7DC] font-semibold text-xs cursor-pointer mt-1"
          >
            <Archive className="w-3.5 h-3.5 text-[#B8965A]" />
            Download All 7 Mockup Styles (ZIP)
          </button>

          {isExportingZip && (
            <div className="p-2.5 rounded bg-[#FAF6F0] border border-[#B8965A] flex flex-col gap-1.5 mt-1">
              <div className="flex justify-between text-[10px] text-[#5D1F28] font-semibold">
                <span>{zipProgress}</span>
                <span className="font-mono">{zipPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#D9C2B6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5D1F28] transition-all duration-200"
                  style={{ width: `${zipPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );

  if (!isModal) {
    return <div className="w-full h-full flex flex-col min-h-0">{containerContent}</div>;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] max-h-[880px] flex flex-col rounded-lg shadow-2xl border border-[#B8965A] overflow-hidden bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {containerContent}
      </div>
    </div>
  );
};
