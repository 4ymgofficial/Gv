import React, { useEffect, useState } from 'react';
import {
  Archive,
  Download,
  Eye,
  FileText,
  Film,
  Image as ImageIcon,
  Share2,
  Trash2,
} from 'lucide-react';
import { ExportImageFormat, SlideAspectRatio } from '../types';
import {
  ExportVaultItem,
  clearExportVault,
  formatBytesLabel,
  getExportVaultSnapshot,
  openExportViewer,
  removeExportVaultItem,
  shareOrSaveExportToPhone,
  subscribeExportVault,
} from '../utils/exportVault';
import { downloadBlobAsFile } from '../utils/slideExporter';

interface ExportsWorkspaceProps {
  slideCount: number;
  activeSlide: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  aspectRatio: SlideAspectRatio;
  setAspectRatio: (ratio: SlideAspectRatio) => void;
  exportFormat: Exclude<ExportImageFormat, 'pdf'>;
  setExportFormat: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  isExporting: boolean;
  exportProgress: string;
  onExportSingle: (slideId: number, fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportAllImages: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportAllZip: (fmt: Exclude<ExportImageFormat, 'pdf'>) => void;
  onExportPdf: () => void;
  onOpenMotionStudio: () => void;
  triggerNotification: (msg: string) => void;
}

export const ExportsWorkspace: React.FC<ExportsWorkspaceProps> = ({
  slideCount,
  activeSlide,
  aspectRatio,
  setAspectRatio,
  exportFormat,
  setExportFormat,
  isExporting,
  exportProgress,
  onExportSingle,
  onExportAllImages,
  onExportAllZip,
  onExportPdf,
  onOpenMotionStudio,
  triggerNotification,
}) => {
  const [vaultItems, setVaultItems] = useState<ExportVaultItem[]>(
    () => getExportVaultSnapshot().items
  );

  useEffect(() => {
    const sync = () => setVaultItems([...getExportVaultSnapshot().items]);
    sync();
    return subscribeExportVault(sync);
  }, []);

  const handleSaveAgain = async (item: ExportVaultItem) => {
    await downloadBlobAsFile(item.blob, item.filename);
    triggerNotification(`Saved "${item.filename}"`);
  };

  const handleShareItem = async (item: ExportVaultItem) => {
    const outcome = await shareOrSaveExportToPhone(item);
    if (outcome === 'shared') {
      triggerNotification(`Opened Share / Save sheet for "${item.filename}"`);
    } else if (outcome === 'downloaded') {
      triggerNotification(`Downloaded "${item.filename}"`);
    }
  };

  return (
    <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D9C2B6] pb-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C46D53]">
            Production Output &amp; Device Saver
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#5D1F28] mt-1">
            Exports &amp; Download Vault
          </h2>
          <p className="text-xs sm:text-sm text-[#6D4548] mt-1">
            Export print-grade carousel slides, multi-page PDF lookbooks, ZIP packages, and reopen or share recent exports directly to your phone.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenMotionStudio}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#5D1F28] bg-[#FAF6F0] hover:bg-[#F3EBE0] text-xs font-semibold text-[#5D1F28] cursor-pointer self-start"
        >
          <Film className="w-4 h-4" />
          Open Motion Video Exporter
        </button>
      </div>

      {/* Export Controls Matrix */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-[#D9C2B6] rounded-md p-5 sm:p-6 shadow-xs">
        <div className="lg:col-span-4 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-[#D9C2B6] pb-4 lg:pb-0 lg:pr-6">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#5D1F28] block mb-2">
              Target Dimensions
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { ratio: '4:5', label: '4:5 Portrait', dim: '2160×2700' },
                  { ratio: '9:16', label: '9:16 Story', dim: '2160×3840' },
                  { ratio: '1:1', label: '1:1 Square', dim: '2400×2400' },
                ] as const
              ).map((item) => (
                <button
                  key={item.ratio}
                  type="button"
                  onClick={() => setAspectRatio(item.ratio)}
                  className={`p-2.5 rounded-sm border text-left cursor-pointer transition-all ${
                    aspectRatio === item.ratio
                      ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                      : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                  }`}
                >
                  <div className="text-xs font-semibold">{item.label}</div>
                  <div
                    className={`text-[10px] tabular-nums mt-0.5 ${
                      aspectRatio === item.ratio ? 'text-white/80' : 'text-[#6D4548]'
                    }`}
                  >
                    {item.dim}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#5D1F28] block mb-2">
              Image Format
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['jpeg', 'png', 'webp'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExportFormat(fmt)}
                  className={`py-2 rounded-sm border text-xs font-semibold uppercase cursor-pointer ${
                    exportFormat === fmt
                      ? 'bg-[#5D1F28] text-white border-[#5D1F28]'
                      : 'bg-[#FAF6F0] text-[#5D1F28] border-[#D9C2B6]'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
          <div className="p-4 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[#5D1F28] font-serif font-semibold text-base">
                <Archive className="w-4 h-4 text-[#C46D53]" />
                Complete ZIP Package
              </div>
              <p className="text-xs text-[#6D4548] mt-1">
                Bundle all {slideCount} crisp {exportFormat.toUpperCase()} slides into one clean archive.
              </p>
            </div>
            <button
              type="button"
              disabled={isExporting}
              onClick={() => onExportAllZip(exportFormat)}
              className="w-full py-2.5 px-4 rounded-sm bg-[#5D1F28] hover:bg-[#361318] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              Download All {slideCount} as ZIP
            </button>
          </div>

          <div className="p-4 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[#5D1F28] font-serif font-semibold text-base">
                <FileText className="w-4 h-4 text-[#C46D53]" />
                PDF Lookbook
              </div>
              <p className="text-xs text-[#6D4548] mt-1">
                High-DPI {slideCount}-page PDF menu ready for WhatsApp, email, or print.
              </p>
            </div>
            <button
              type="button"
              disabled={isExporting}
              onClick={onExportPdf}
              className="w-full py-2.5 px-4 rounded-sm border border-[#5D1F28] bg-white hover:bg-[#F3EBE0] text-[#5D1F28] text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              Download {slideCount}-Page PDF
            </button>
          </div>

          <div className="p-4 rounded-sm border border-[#D9C2B6] bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[#5D1F28] font-serif font-semibold text-base">
                <ImageIcon className="w-4 h-4 text-[#C46D53]" />
                Active Slide {activeSlide}
              </div>
              <p className="text-xs text-[#6D4548] mt-1">
                Save just Slide {activeSlide} at ultra-sharp 2x supersampled quality.
              </p>
            </div>
            <button
              type="button"
              disabled={isExporting}
              onClick={() => onExportSingle(activeSlide, exportFormat)}
              className="w-full py-2 px-4 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              Export Slide {activeSlide} ({exportFormat.toUpperCase()})
            </button>
          </div>

          <div className="p-4 rounded-sm border border-[#D9C2B6] bg-white flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[#5D1F28] font-serif font-semibold text-base">
                <Download className="w-4 h-4 text-[#C46D53]" />
                Individual Slides (1–{slideCount})
              </div>
              <p className="text-xs text-[#6D4548] mt-1">
                Trigger individual image downloads for camera roll import on mobile.
              </p>
            </div>
            <button
              type="button"
              disabled={isExporting}
              onClick={() => onExportAllImages(exportFormat)}
              className="w-full py-2 px-4 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] hover:border-[#5D1F28] text-[#5D1F28] text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              Download All {slideCount} Separately
            </button>
          </div>
        </div>
      </section>

      {isExporting && exportProgress && (
        <div className="p-3 rounded-sm border border-[#B8965A] bg-[#FAF6F0] text-xs font-semibold text-[#5D1F28]">
          {exportProgress}
        </div>
      )}

      {/* Session Export Vault History */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#5D1F28]">
              Recent Export History ({vaultItems.length})
            </h3>
            <p className="text-xs text-[#6D4548]">
              Every image, video, PDF, logo, or ZIP created in this session stays accessible here to inspect or save to your device.
            </p>
          </div>

          {vaultItems.length > 0 && (
            <button
              type="button"
              onClick={clearExportVault}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#D9C2B6] bg-white text-xs font-semibold text-[#8E1B24] hover:bg-[#FAF6F0] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
          )}
        </div>

        {vaultItems.length === 0 ? (
          <div className="p-10 rounded-md border border-[#D9C2B6] bg-white text-center text-sm text-[#6D4548]">
            No exports recorded yet in this session. Generate any slide, ZIP, PDF, logo colorway, or motion reel above to access it here immediately.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vaultItems.map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-[#D9C2B6] bg-white overflow-hidden flex flex-col justify-between"
              >
                <div className="p-4 flex items-start gap-3">
                  <div className="w-14 h-14 rounded-sm border border-[#D9C2B6] bg-[#FAF6F0] overflow-hidden flex items-center justify-center shrink-0">
                    {item.kind === 'image' ? (
                      <img
                        src={item.objectUrl}
                        alt={item.filename}
                        className="w-full h-full object-cover"
                      />
                    ) : item.kind === 'video' ? (
                      <Film className="w-6 h-6 text-[#5D1F28]" />
                    ) : item.kind === 'pdf' ? (
                      <FileText className="w-6 h-6 text-[#5D1F28]" />
                    ) : (
                      <Archive className="w-6 h-6 text-[#5D1F28]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-xs text-[#5D1F28] truncate">
                      {item.filename}
                    </div>
                    <div className="text-[11px] text-[#6D4548] mt-0.5 tabular-nums">
                      {formatBytesLabel(item.sizeBytes)} ·{' '}
                      {new Date(item.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-2.5 border-t border-[#D9C2B6] bg-[#FAF6F0] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openExportViewer(item.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#D9C2B6] bg-white text-[11px] font-semibold text-[#5D1F28] hover:border-[#5D1F28] cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShareItem(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#D9C2B6] bg-white text-[11px] font-semibold text-[#5D1F28] hover:border-[#5D1F28] cursor-pointer"
                    >
                      <Share2 className="w-3 h-3" />
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveAgain(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#5D1F28] text-white text-[11px] font-semibold hover:bg-[#361318] cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      File
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeExportVaultItem(item.id)}
                    title="Remove from vault"
                    className="p-1 text-[#6D4548] hover:text-[#8E1B24] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
