import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  Copy,
  Check,
  Sparkles,
  FileDown,
  Layers,
  Palette,
  Eye,
  ExternalLink,
  Code2,
  FolderArchive,
  X,
} from 'lucide-react';
import { BrandColors } from '../types';
import {
  LOGO_COLORWAYS,
  LogoColorwayId,
  getOfficialLogoPalette,
  downloadLogoColorwayFile,
  generatePaletteCardBlob,
  exportCompleteLogoKitZip,
  PaletteColorInfo,
} from '../utils/logoPaletteEngine';
import { downloadBlobAsFile } from '../utils/slideExporter';
import { recordExportInVault, openExportViewer } from '../utils/exportVault';

interface LogoPaletteStudioProps {
  logoSrc: string;
  logoName: string;
  brandColors?: BrandColors;
  triggerNotification: (msg: string) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const LogoPaletteStudio: React.FC<LogoPaletteStudioProps> = ({
  logoSrc,
  logoName,
  brandColors,
  triggerNotification,
  isModal = false,
  onClose,
}) => {
  const [selectedColorway, setSelectedColorway] = useState<LogoColorwayId>('original');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [isExportingSingle, setIsExportingSingle] = useState<boolean>(false);
  const [isExportingCard, setIsExportingCard] = useState<boolean>(false);
  const [isExportingZip, setIsExportingZip] = useState<boolean>(false);
  const [zipProgress, setZipProgress] = useState<string>('');
  const [paletteCardPreview, setPaletteCardPreview] = useState<string | null>(null);

  const palette = getOfficialLogoPalette(brandColors);
  const activeColorway =
    LOGO_COLORWAYS.find((c) => c.id === selectedColorway) || LOGO_COLORWAYS[0];

  // Pre-generate a preview of the palette card
  useEffect(() => {
    let active = true;
    generatePaletteCardBlob(logoSrc, brandColors).then((res) => {
      if (active) setPaletteCardPreview(res.dataUrl);
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, [logoSrc, brandColors]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedValue(text);
    triggerNotification(`Copied ${label}: ${text}`);
    setTimeout(() => {
      setCopiedValue((prev) => (prev === text ? null : prev));
    }, 2200);
  };

  const handleDownloadColorway = async (cwId: LogoColorwayId) => {
    setIsExportingSingle(true);
    try {
      const res = await downloadLogoColorwayFile(logoSrc, logoName, cwId, 2048);
      triggerNotification(`Saved 2K Transparent Logo (${cwId}) to device!`);
    } catch (err: any) {
      triggerNotification(`Download failed: ${err?.message || 'Error'}`);
    } finally {
      setIsExportingSingle(false);
    }
  };

  const handleDownloadPaletteCard = async () => {
    setIsExportingCard(true);
    try {
      const res = await generatePaletteCardBlob(logoSrc, brandColors);
      const filename = `Grace_and_Vine_Official_Brand_Palette_Card_2027.jpg`;
      await downloadBlobAsFile(res.blob, filename);
      recordExportInVault(res.blob, filename);
      triggerNotification('Saved 2400×1600 Brand Palette Swatch Card!');
    } catch (err: any) {
      triggerNotification(`Export card failed: ${err?.message || 'Error'}`);
    } finally {
      setIsExportingCard(false);
    }
  };

  const handleDownloadTokens = async (type: 'json' | 'css') => {
    if (type === 'json') {
      const content = JSON.stringify(
        {
          brand: 'Grace & Vine Floral Atelier',
          edition: 'Valentine 2027',
          colors: palette.map((c) => ({
            id: c.id,
            name: c.name,
            role: c.role,
            hex: c.hex,
            rgb: c.rgb,
            cmyk: c.cmyk,
            pantone: c.pantoneApprox,
          })),
        },
        null,
        2
      );
      const blob = new Blob([content], { type: 'application/json' });
      const filename = 'grace_and_vine_palette_tokens.json';
      await downloadBlobAsFile(blob, filename);
      recordExportInVault(blob, filename);
      triggerNotification('Downloaded JSON Brand Palette Tokens!');
    } else {
      const content = `:root {\n${palette
        .map((c) => `  --gv-${c.id.replace(/_/g, '-')}: ${c.hex}; /* ${c.name} */`)
        .join('\n')}\n}\n`;
      const blob = new Blob([content], { type: 'text/css' });
      const filename = 'grace_and_vine_palette_variables.css';
      await downloadBlobAsFile(blob, filename);
      recordExportInVault(blob, filename);
      triggerNotification('Downloaded CSS Palette Variables!');
    }
  };

  const handleDownloadZipKit = async () => {
    setIsExportingZip(true);
    setZipProgress('Initializing full Brand & Logo Kit...');
    try {
      await exportCompleteLogoKitZip(logoSrc, logoName, brandColors, (status) => {
        setZipProgress(status);
      });
      triggerNotification('Downloaded Complete Brand Logo & Palette Kit (ZIP)!');
    } catch (err: any) {
      triggerNotification(`ZIP error: ${err?.message || 'Failed'}`);
    } finally {
      setIsExportingZip(false);
      setZipProgress('');
    }
  };

  const content = (
    <div className="flex flex-col gap-6 text-xs text-[#5D1F28]">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9C2B6] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#C46D53]" />
            <h3 className="font-serif font-semibold text-lg text-[#5D1F28]">
              Logo Personal Downloads &amp; Palette Studio
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-[#B8965A]/20 text-[#5D1F28] text-[9px] font-bold uppercase tracking-wider">
              2K Ready
            </span>
          </div>
          <p className="text-[11px] text-[#6D4548] mt-0.5">
            Download your personal transparent logo in all signature brand colorways, copy exact HEX/RGB/CMYK codes, and export archival palette cards.
          </p>
        </div>

        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-auto p-1.5 rounded-full bg-white hover:bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 1. Interactive Logo Colorway Recolor & Personal Download Suite */}
      <section className="p-4 rounded-lg bg-[#FAF6F0] border border-[#B8965A] flex flex-col gap-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-serif font-semibold text-base text-[#5D1F28] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C46D53]" />
              Personal Logo Download — Colorways &amp; Transparency
            </span>
            <span className="text-[11px] text-[#6D4548] block">
              Active: <strong>{logoName}</strong> · 2048×2048px Ultra HD with clean alpha transparency
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleDownloadColorway(selectedColorway)}
              disabled={isExportingSingle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] font-semibold text-xs hover:bg-[#48151E] cursor-pointer shadow-sm disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {isExportingSingle ? 'Exporting 2K PNG...' : `Download 2K (${activeColorway.name})`}
              </span>
            </button>
          </div>
        </div>

        {/* Colorway Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {LOGO_COLORWAYS.map((cw) => {
            const isSelected = selectedColorway === cw.id;
            return (
              <button
                key={cw.id}
                type="button"
                onClick={() => setSelectedColorway(cw.id)}
                className={`p-2 rounded-md border text-left flex flex-col gap-1.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#5D1F28] bg-white ring-2 ring-[#5D1F28]/25 shadow-xs'
                    : 'border-[#D9C2B6] bg-white/70 hover:bg-white hover:border-[#C46D53]'
                }`}
              >
                <div
                  className="h-10 rounded flex items-center justify-center p-1 border overflow-hidden"
                  style={{
                    backgroundColor: cw.bgPreview,
                    borderColor: cw.borderPreview,
                  }}
                >
                  <span
                    className="font-serif font-bold text-xs"
                    style={{
                      color:
                        cw.id === 'white'
                          ? '#FAF6F0'
                          : cw.id === 'gold'
                          ? '#D4AF37'
                          : cw.tintHex || '#5D1F28',
                    }}
                  >
                    G&amp;V
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="font-semibold text-[11px] text-[#5D1F28] block truncate">
                    {cw.name}
                  </span>
                  <span className="text-[9px] text-[#6D4548] block truncate">
                    {cw.id === 'gold' ? 'Metallic Gold' : cw.id === 'white' ? 'For Dark Bgs' : 'Transparent PNG'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Preview Box with Download Actions */}
        <div className="flex flex-col md:flex-row items-center gap-4 p-3 rounded bg-white border border-[#D9C2B6]">
          {/* Visual Swatch / Logo Stage */}
          <div
            className="w-full md:w-56 h-40 rounded flex items-center justify-center p-3 relative overflow-hidden border"
            style={{
              backgroundColor: activeColorway.bgPreview,
              borderColor: activeColorway.borderPreview,
            }}
          >
            {/* Checkerboard hint for transparent white/light colorway */}
            {activeColorway.id === 'original' && (
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                  backgroundSize: '12px 12px',
                  backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
                }}
              />
            )}
            <img
              src={logoSrc}
              alt="Logo Preview"
              className="max-h-full max-w-full object-contain relative z-10 transition-all"
              style={{
                filter:
                  selectedColorway === 'white'
                    ? 'brightness(0) invert(1) drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                    : selectedColorway === 'burgundy'
                    ? 'sepia(1) hue-rotate(300deg) saturate(2.5) contrast(1.1)'
                    : selectedColorway === 'gold'
                    ? 'sepia(1) hue-rotate(5deg) saturate(3) contrast(1.2) drop-shadow(0 2px 6px rgba(184,150,90,0.3))'
                    : selectedColorway === 'terracotta'
                    ? 'sepia(1) hue-rotate(330deg) saturate(3)'
                    : selectedColorway === 'noir'
                    ? 'brightness(0.2) contrast(1.5)'
                    : undefined,
              }}
            />
            <span className="absolute bottom-1 right-2 text-[9px] font-mono text-[#FAF6F0]/80 bg-black/40 px-1 rounded">
              {activeColorway.name}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-2.5 min-w-0">
            <div>
              <span className="font-semibold text-sm text-[#5D1F28] block">
                {activeColorway.name} (Transparent Cutout)
              </span>
              <p className="text-[11px] text-[#6D4548] mt-0.5">
                {activeColorway.description}. Renders natively as high-resolution 2048×2048px 300-DPI transparent PNG cutout ready for packaging, stationary, ribbons, and website headers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleDownloadColorway(selectedColorway)}
                disabled={isExportingSingle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#5D1F28] text-[#FAF6F0] font-semibold text-xs hover:bg-[#48151E] cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download This Colorway (2K PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadColorway('original')}
                disabled={isExportingSingle}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-white text-[#5D1F28] font-semibold text-xs hover:bg-[#FAF6F0] cursor-pointer"
                title="Download original multi-tone transparent cutout"
              >
                <Sparkles className="w-3 h-3 text-[#B8965A]" />
                <span>Original (2K)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadColorway('white')}
                disabled={isExportingSingle}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#D9C2B6] bg-[#361318] text-[#FAF6F0] font-semibold text-xs hover:bg-[#240A10] cursor-pointer"
                title="Download white silhouette for dark photos and black paper"
              >
                <span>White / Ivory (2K)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Official Brand & Logo Color Palette (Interactive HEX, RGB, CMYK, Pantone) */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D9C2B6] pb-2">
          <div>
            <span className="font-serif font-semibold text-base text-[#5D1F28] flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-[#C46D53]" />
              Official Logo &amp; Brand Color Palette
            </span>
            <span className="text-[11px] text-[#6D4548] block">
              Click any value to copy exact HEX, RGB, or CMYK codes for print and digital design.
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleDownloadTokens('json')}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-[#D9C2B6] bg-white hover:bg-[#FAF6F0] text-[#5D1F28] text-[11px] font-semibold cursor-pointer"
              title="Download JSON color tokens"
            >
              <Code2 className="w-3 h-3 text-[#B8965A]" />
              <span>JSON Tokens</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadTokens('css')}
              className="flex items-center gap-1 px-2.5 py-1 rounded border border-[#D9C2B6] bg-white hover:bg-[#FAF6F0] text-[#5D1F28] text-[11px] font-semibold cursor-pointer"
              title="Download CSS palette variables"
            >
              <FileDown className="w-3 h-3 text-[#B8965A]" />
              <span>CSS Vars</span>
            </button>
          </div>
        </div>

        {/* 6 Palette Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {palette.map((color) => {
            const isCopied = copiedValue === color.hex;
            return (
              <div
                key={color.id}
                className="rounded-lg border border-[#D9C2B6] bg-white p-3 flex flex-col gap-2.5 shadow-2xs hover:shadow-xs transition-shadow"
              >
                {/* Large Color Swatch with Header */}
                <div
                  className="h-20 rounded-md p-2.5 flex flex-col justify-between relative overflow-hidden shadow-2xs"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-serif font-bold text-sm tracking-wide"
                      style={{ color: color.isDarkText ? '#240A10' : '#FAF6F0' }}
                    >
                      {color.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(color.hex, `${color.name} HEX`)}
                      className="px-2 py-0.5 rounded font-mono text-[10px] font-bold cursor-pointer transition-transform active:scale-95 flex items-center gap-1 shadow-2xs"
                      style={{
                        backgroundColor: color.isDarkText ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.22)',
                        color: color.isDarkText ? '#240A10' : '#FFFFFF',
                      }}
                      title="Click to copy HEX code"
                    >
                      {isCopied ? <Check className="w-3 h-3 text-[#2F6F4E]" /> : <Copy className="w-2.5 h-2.5" />}
                      <span>{color.hex}</span>
                    </button>
                  </div>

                  <span
                    className="text-[10px] font-medium opacity-90"
                    style={{ color: color.isDarkText ? '#240A10' : '#FAF6F0' }}
                  >
                    {color.role}
                  </span>
                </div>

                {/* Values Table */}
                <div className="grid grid-cols-3 gap-1 bg-[#FAF6F0] p-2 rounded text-[10px] font-mono border border-[#D9C2B6]/60">
                  <button
                    type="button"
                    onClick={() => handleCopy(color.hex, `${color.name} HEX`)}
                    className="flex flex-col items-center hover:bg-white rounded py-1 transition-colors cursor-pointer"
                    title="Copy HEX"
                  >
                    <span className="text-[9px] text-[#6D4548] font-sans">HEX</span>
                    <span className="font-bold text-[#5D1F28]">{color.hex}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`,
                        `${color.name} RGB`
                      )
                    }
                    className="flex flex-col items-center hover:bg-white rounded py-1 transition-colors cursor-pointer"
                    title="Copy RGB"
                  >
                    <span className="text-[9px] text-[#6D4548] font-sans">RGB</span>
                    <span className="font-semibold text-[#5D1F28] truncate max-w-full px-1">
                      {color.rgb.r},{color.rgb.g},{color.rgb.b}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `C:${color.cmyk.c}% M:${color.cmyk.m}% Y:${color.cmyk.y}% K:${color.cmyk.k}%`,
                        `${color.name} CMYK`
                      )
                    }
                    className="flex flex-col items-center hover:bg-white rounded py-1 transition-colors cursor-pointer"
                    title="Copy CMYK"
                  >
                    <span className="text-[9px] text-[#6D4548] font-sans">CMYK</span>
                    <span className="font-semibold text-[#5D1F28] truncate max-w-full px-1">
                      {color.cmyk.c},{color.cmyk.m},{color.cmyk.y},{color.cmyk.k}
                    </span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#6D4548] px-0.5">
                  <span className="font-medium text-[#B8965A]">{color.pantoneApprox}</span>
                  <span className="text-[9px] truncate max-w-[140px]">{color.notes}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Archival Swatch Card Export & Complete Logo Kit (ZIP) */}
      <section className="p-4 rounded-lg bg-gradient-to-r from-[#FAF6F0] via-white to-[#FAF6F0] border border-[#B8965A] flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5 min-w-0">
          {paletteCardPreview ? (
            <img
              src={paletteCardPreview}
              alt="Palette Card Preview"
              className="w-24 h-16 rounded border border-[#B8965A] object-cover shadow-xs shrink-0 cursor-pointer"
              onClick={handleDownloadPaletteCard}
              title="Click to download full 2400×1600 card"
            />
          ) : (
            <div className="w-24 h-16 rounded bg-[#FAF6F0] border border-[#B8965A] flex items-center justify-center shrink-0">
              <Palette className="w-6 h-6 text-[#C46D53]" />
            </div>
          )}

          <div>
            <span className="font-serif font-semibold text-base text-[#5D1F28] block">
              Archival 2K Brand Palette Card &amp; Master ZIP Kit
            </span>
            <p className="text-[11px] text-[#6D4548] mt-0.5 leading-snug">
              Download a 2400×1600 high-res printable swatch card or bundle all 6 transparent logo colorways with JSON tokens and guidelines into a single ZIP archive.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 w-full md:w-auto justify-end">
          <button
            type="button"
            onClick={handleDownloadPaletteCard}
            disabled={isExportingCard}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 py-2 rounded border border-[#B8965A] bg-white text-[#5D1F28] font-semibold text-xs hover:bg-[#FAF6F0] cursor-pointer shadow-2xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-[#C46D53]" />
            <span>{isExportingCard ? 'Rendering Card...' : 'Download Palette Card (JPEG)'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadZipKit}
            disabled={isExportingZip}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-[#5D1F28] hover:bg-[#48151E] text-[#FAF6F0] font-semibold text-xs cursor-pointer shadow-md disabled:opacity-50"
          >
            <FolderArchive className="w-4 h-4 text-[#B8965A]" />
            <span>{isExportingZip ? 'Packing ZIP Kit...' : 'Download All as Kit (ZIP)'}</span>
          </button>
        </div>

        {isExportingZip && zipProgress && (
          <div className="w-full text-center text-[10px] text-[#5D1F28] font-mono animate-pulse">
            {zipProgress}
          </div>
        )}
      </section>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs">
        <div className="bg-[#FAF6F0] border border-[#B8965A] rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-4 sm:p-6">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
