export interface ExportVaultItem {
  id: string;
  filename: string;
  mimeType: string;
  kind: 'image' | 'video' | 'pdf' | 'zip' | 'other';
  sizeBytes: number;
  blob: Blob;
  objectUrl: string;
  createdAt: number;
}

type VaultListener = () => void;

const listeners = new Set<VaultListener>();
let items: ExportVaultItem[] = [];
let activeBannerItemId: string | null = null;
let viewerOpenItemId: string | null = null;
let bannerExpiresAt = 0;

function detectKind(mime: string, filename: string): ExportVaultItem['kind'] {
  const lower = filename.toLowerCase();
  if (mime.startsWith('video/') || lower.endsWith('.mp4') || lower.endsWith('.webm')) return 'video';
  if (mime.startsWith('image/') || /\.(jpg|jpeg|png|webp)$/.test(lower)) return 'image';
  if (mime === 'application/pdf' || lower.endsWith('.pdf')) return 'pdf';
  if (mime.includes('zip') || lower.endsWith('.zip')) return 'zip';
  return 'other';
}

function emitChange() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore subscriber error
    }
  });
}

export function formatBytesLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

/**
 * Registers an exported Blob so the 30-second "View Export" bar and In-App Viewer Modal
 * remain available immediately—especially important on phones & WebViews where Chrome/Files hides downloads.
 */
export function recordExportInVault(blob: Blob, filename: string): ExportVaultItem {
  const objectUrl = URL.createObjectURL(blob);
  const item: ExportVaultItem = {
    id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    filename,
    mimeType: blob.type || 'application/octet-stream',
    kind: detectKind(blob.type || '', filename),
    sizeBytes: blob.size,
    blob,
    objectUrl,
    createdAt: Date.now(),
  };

  // Cap in-memory history cleanly at 16 most recent items
  const next = [item, ...items];
  while (next.length > 16) {
    const popped = next.pop();
    if (popped && popped.objectUrl) {
      URL.revokeObjectURL(popped.objectUrl);
    }
  }
  items = next;
  activeBannerItemId = item.id;
  bannerExpiresAt = Date.now() + 30_000; // Full 30-second countdown requested
  emitChange();
  return item;
}

export function dismissExportBanner() {
  activeBannerItemId = null;
  bannerExpiresAt = 0;
  emitChange();
}

export function openExportViewer(itemId?: string) {
  const target = itemId ? items.find((i) => i.id === itemId) : items[0];
  if (target) {
    viewerOpenItemId = target.id;
    activeBannerItemId = null;
    emitChange();
  }
}

export function closeExportViewer() {
  viewerOpenItemId = null;
  emitChange();
}

export function removeExportVaultItem(itemId: string) {
  const target = items.find((i) => i.id === itemId);
  if (target?.objectUrl) {
    URL.revokeObjectURL(target.objectUrl);
  }
  items = items.filter((i) => i.id !== itemId);
  if (activeBannerItemId === itemId) activeBannerItemId = null;
  if (viewerOpenItemId === itemId) viewerOpenItemId = null;
  emitChange();
}

export function clearExportVault() {
  items.forEach((item) => {
    if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
  });
  items = [];
  activeBannerItemId = null;
  viewerOpenItemId = null;
  emitChange();
}

export function getExportVaultSnapshot() {
  return {
    items,
    activeBannerItem:
      activeBannerItemId && Date.now() < bannerExpiresAt
        ? items.find((i) => i.id === activeBannerItemId) || null
        : null,
    bannerExpiresAt,
    viewerOpenItem: viewerOpenItemId
      ? items.find((i) => i.id === viewerOpenItemId) || null
      : null,
  };
}

export function subscribeExportVault(listener: VaultListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Triggers the native mobile Share / Save-to-Phone sheet when supported (e.g. Save Image,
 * Save Video to Gallery, Save to Files/Downloads on Android & iOS) so exports aren't trapped in an iframe.
 */
export async function shareOrSaveExportToPhone(
  item: ExportVaultItem
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([item.blob], item.filename, {
        type: item.mimeType || 'application/octet-stream',
      });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: item.filename,
        });
        return 'shared';
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return 'cancelled';
      // Fall through to standard anchor download
    }
  }

  const link = document.createElement('a');
  link.href = item.objectUrl;
  link.download = item.filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return 'downloaded';
}
