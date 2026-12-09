import React, { useEffect, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Film,
  Image as ImageIcon,
  Share2,
  X,
} from 'lucide-react';
import {
  ExportVaultItem,
  closeExportViewer,
  dismissExportBanner,
  formatBytesLabel,
  getExportVaultSnapshot,
  openExportViewer,
  shareOrSaveExportToPhone,
  subscribeExportVault,
} from '../utils/exportVault';
import { downloadBlobAsFile } from '../utils/slideExporter';

interface ExportViewerModalProps {
  triggerNotification: (msg: string) => void;
}

export const ExportViewerModal: React.FC<ExportViewerModalProps> = ({
  triggerNotification,
}) => {
  const [snap, setSnap] = useState(() => getExportVaultSnapshot());
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    const update = () => setSnap(getExportVaultSnapshot());
    update();
    const unsub = subscribeExportVault(update);
    return unsub;
  }, []);

  useEffect(() => {
    if (!snap.activeBannerItem) {
      setSecondsLeft(0);
      return;
    }
    const tick = () => {
      const remMs = snap.bannerExpiresAt - Date.now();
      if (remMs <= 0) {
        setSecondsLeft(0);
        dismissExportBanner();
      } else {
        setSecondsLeft(Math.ceil(remMs / 1000));
      }
    };
    tick();
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [snap.activeBannerItem, snap.bannerExpiresAt]);

  const handleSaveToPhone = async (item: ExportVaultItem) => {
    const outcome = await shareOrSaveExportToPhone(item);
    if (outcome === 'shared') {
      triggerNotification(`Shared "${item.filename}" to your phone menu`);
    } else if (outcome === 'downloaded') {
      triggerNotification(`Triggered browser save for "${item.filename}"`);
    }
  };

  const handleDownloadAgain = async (item: ExportVaultItem) => {
    await downloadBlobAsFile(item.blob, item.filename, { skipVault: true });
    triggerNotification(`Re-downloading "${item.filename}"`);
  };

  const activeBanner = snap.activeBannerItem;
  const openItem = snap.viewerOpenItem;

  const renderKindIcon = (kind: ExportVaultItem['kind'], cls = 'w-4 h-4') => {
    if (kind === 'video') return <Film className={cls} />;
    if (kind === 'pdf') return <FileText className={cls} />;
    if (kind === 'zip') return <Archive className={cls} />;
    return <ImageIcon className={cls} />;
  };

  const progressPct = Math.max(0, Math.min(100, (secondsLeft / 30) * 100));

  return (
    <>
      {/* 30-Second Interactive Export Ready Floating Prompt (visible everywhere desktop & mobile) */}
      {activeBanner && secondsLeft > 0 && !openItem && (
        <div
          role="region"
          aria-label="Export Ready Prompt"
          className="fixed bottom-20 lg:bottom-6 inset-x-3 sm:left-auto sm:right-6 sm:w-[430px] bg-[#2E0E14] text-[#FAF6F0] rounded-lg shadow-2xl border border-[#B8965A] overflow-hidden z-50"
        >
          {/* Smooth 30s countdown progress hairline */}
          <div className="h-1 w-full bg-[#48151E]">
            <div
              className="h-full bg-[#C46D53] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="p-3.5 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-[#F1C3AF] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold flex items-center gap-1.5">
                    <span>Export Complete</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#5D1F28] text-[#F1C3AF]">
                      {secondsLeft}s
                    </span>
                  </div>
                  <p className="text-[11px] text-[#FAF6F0]/85 truncate mt-0.5">
                    {activeBanner.filename} · {formatBytesLabel(activeBanner.sizeBytes)}
                  </p>
                  <p className="text-[10px] text-[#F1C3AF]/85 leading-snug mt-0.5">
                    Not showing in phone Downloads? Tap View or Save to Phone.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissExportBanner}
                className="p-1 text-[#FAF6F0]/70 hover:text-white cursor-pointer shrink-0"
                aria-label="Dismiss export banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openExportViewer(activeBanner.id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded bg-[#FAF6F0] text-[#5D1F28] text-xs font-bold hover:bg-white cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View File ({secondsLeft}s)</span>
              </button>

              <button
                type="button"
                onClick={() => handleSaveToPhone(activeBanner)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded bg-[#C46D53] text-white text-xs font-bold hover:opacity-95 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Save / Share</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full In-App Export Viewer Modal */}
      {openItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Exported File Viewer"
          className="fixed inset-0 bg-[#2E0E14]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 z-50"
        >
          <div className="bg-[#FAF6F0] border border-[#B8965A] rounded-lg w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Top Modal Bar */}
            <div className="px-4 py-3 bg-white border-b border-[#D9C2B6] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="p-2 rounded bg-[#FAF6F0] text-[#5D1F28] border border-[#D9C2B6] shrink-0">
                  {renderKindIcon(openItem.kind, 'w-4 h-4')}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif font-semibold text-base sm:text-lg text-[#5D1F28] truncate">
                    {openItem.filename}
                  </h3>
                  <p className="text-[11px] text-[#6D4548]">
                    {openItem.kind.toUpperCase()} · {formatBytesLabel(openItem.sizeBytes)} · Ready to view &amp; save
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeExportViewer}
                className="p-2 rounded border border-[#D9C2B6] text-[#5D1F28] hover:bg-[#FAF6F0] cursor-pointer shrink-0"
                aria-label="Close export viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live File Viewer Stage */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col items-center justify-center bg-[#F4EDE3] gap-3">
              {openItem.kind === 'image' && (
                <div className="flex flex-col items-center gap-2.5 w-full">
                  <img
                    src={openItem.objectUrl}
                    alt={openItem.filename}
                    className="max-h-[58vh] max-w-full w-auto object-contain rounded shadow-lg border border-[#D9C2B6] bg-white"
                  />
                  <p className="text-[11px] text-[#5D1F28] text-center bg-white/90 px-3 py-1.5 rounded border border-[#D9C2B6]">
                    On phones: Long-press the image above and choose <strong>Save Image</strong>, or tap <strong>Save to Phone</strong> below.
                  </p>
                </div>
              )}

              {openItem.kind === 'video' && (
                <div className="flex flex-col items-center gap-2.5 w-full">
                  <video
                    key={openItem.id}
                    src={openItem.objectUrl}
                    controls
                    playsInline
                    autoPlay
                    loop
                    className="max-h-[58vh] max-w-full rounded shadow-lg border border-[#B8965A] bg-[#24090E]"
                  />
                  <p className="text-[11px] text-[#5D1F28] text-center bg-white/90 px-3 py-1.5 rounded border border-[#D9C2B6]">
                    Preview your high-quality video with piano sound above, then tap <strong>Save to Phone</strong> to store in Gallery / Files or share directly to TikTok &amp; Instagram.
                  </p>
                </div>
              )}

              {openItem.kind === 'pdf' && (
                <div className="flex flex-col items-center gap-3 w-full h-full min-h-[380px]">
                  <iframe
                    src={openItem.objectUrl}
                    title={openItem.filename}
                    className="w-full h-[52vh] rounded border border-[#D9C2B6] bg-white shadow-sm"
                  />
                  <p className="text-[11px] text-[#5D1F28] text-center bg-white/90 px-3 py-1.5 rounded border border-[#D9C2B6]">
                    Some mobile browsers hide inline PDF frames. Tap <strong>Save to Phone</strong> or <strong>Download Again</strong> below to open in Samsung Notes / PDF Viewer.
                  </p>
                </div>
              )}

              {(openItem.kind === 'zip' || openItem.kind === 'other') && (
                <div className="bg-white border border-[#D9C2B6] rounded-lg p-6 max-w-md w-full text-center flex flex-col items-center gap-3 shadow-sm">
                  <span className="p-3.5 rounded-full bg-[#FAF6F0] border border-[#B8965A] text-[#5D1F28]">
                    <Archive className="w-7 h-7" />
                  </span>
                  <h4 className="font-serif text-lg font-semibold text-[#5D1F28]">
                    Complete Export Package Ready
                  </h4>
                  <p className="text-xs text-[#6D4548]">
                    <strong>{openItem.filename}</strong> ({formatBytesLabel(openItem.sizeBytes)}) contains all your finished high-resolution slides ready to unzip in your Files app.
                  </p>
                </div>
              )}
            </div>

            {/* Session Export History Bar (if multiple exports created this session) */}
            {snap.items.length > 1 && (
              <div className="px-4 py-2 bg-[#FAF6F0] border-t border-[#D9C2B6] flex items-center gap-1.5 overflow-x-auto shrink-0">
                <span className="text-[10px] font-semibold text-[#6D4548] shrink-0 mr-1">
                  Recent ({snap.items.length}):
                </span>
                {snap.items.map((it) => {
                  const selected = it.id === openItem.id;
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => openExportViewer(it.id)}
                      className={`px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1 shrink-0 cursor-pointer border ${
                        selected
                          ? 'bg-[#5D1F28] text-[#FAF6F0] border-[#5D1F28]'
                          : 'bg-white text-[#5D1F28] border-[#D9C2B6] hover:border-[#C46D53]'
                      }`}
                    >
                      {renderKindIcon(it.kind, 'w-3 h-3')}
                      <span className="max-w-[140px] truncate">{it.filename}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Modal Footer Action Buttons */}
            <div className="px-4 py-3 bg-white border-t border-[#D9C2B6] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="text-[11px] text-[#6D4548]">
                On Chrome/Android, check your browser&apos;s <strong>⋮ &rarr; Downloads</strong> menu or tap <strong>Save to Phone</strong>.
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => handleDownloadAgain(openItem)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded border border-[#5D1F28] bg-white text-[#5D1F28] text-xs font-semibold hover:bg-[#FAF6F0] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download File</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSaveToPhone(openItem)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded bg-[#5D1F28] text-[#FAF6F0] text-xs font-semibold hover:bg-[#48151E] cursor-pointer shadow-xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Save to Phone / Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
