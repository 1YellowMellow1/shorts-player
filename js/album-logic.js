import { stripEmojis } from './logic.js';

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|avif|heic|heif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|3gp|ogv)$/i;

/**
 * Klassifiziert eine Datei als 'image', 'video' oder null (nicht unterstützt).
 * Prüft zuerst den MIME-Type, mit Dateiendungs-Fallback für ältere WebViews.
 */
export function classifyMediaFile(file) {
  if (!file || typeof file !== 'object') return null;
  const type = String(file.type || '').toLowerCase();
  if (type.startsWith('image/')) return 'image';
  if (type.startsWith('video/')) return 'video';

  const name = String(file.name || '').trim();
  if (IMAGE_EXT_RE.test(name)) return 'image';
  if (VIDEO_EXT_RE.test(name)) return 'video';
  return null;
}

/**
 * Berechnet proportionale Zielmaße ohne Hochskalieren.
 */
export function computeScaledDimensions(width, height, maxEdge = 1600) {
  const w = Number(width);
  const h = Number(height);
  const max = Number(maxEdge);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return { width: 0, height: 0, scaled: false };
  }
  const limit = Number.isFinite(max) && max > 0 ? max : 1600;
  const longest = Math.max(w, h);
  if (longest <= limit) {
    return { width: Math.round(w), height: Math.round(h), scaled: false };
  }
  const ratio = limit / longest;
  return {
    width: Math.max(1, Math.round(w * ratio)),
    height: Math.max(1, Math.round(h * ratio)),
    scaled: true,
  };
}

/**
 * Formatiert eine Byte-Größe kompakt auf Deutsch.
 */
export function formatBytes(bytes) {
  const num = Number(bytes);
  if (!Number.isFinite(num) || num <= 0) return '0 B';
  if (num < 1024) return `${Math.round(num)} B`;
  const kb = num / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1).replace('.', ',')} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(1).replace('.', ',')} GB`;
}

/**
 * Formatiert eine Videodauer in Sekunden als m:ss.
 */
export function formatDuration(seconds) {
  const num = Number(seconds);
  if (!Number.isFinite(num) || num <= 0) return '';
  const total = Math.round(num);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Bereinigt einen Dateinamen für die Anzeige (ohne Pfad, Endung, Emojis).
 */
export function sanitizeMediaName(name, fallback = 'Medium') {
  const raw = String(name || '');
  const base = raw.split(/[\\/]/).pop() || '';
  const withoutExt = base.replace(/\.[A-Za-z0-9]{1,6}$/, '');
  const clean = stripEmojis(withoutExt.replace(/[_]+/g, ' '));
  if (!clean) return fallback;
  return clean.length > 60 ? `${clean.slice(0, 57).trimEnd()}...` : clean;
}

/**
 * Berechnet den nächsten zyklischen Index innerhalb einer Albumliste.
 */
export function stepAlbumIndex(current, delta, length) {
  const len = Number(length);
  if (!Number.isFinite(len) || len <= 0) return 0;
  const intLen = Math.floor(len);
  const cur = Number.isFinite(Number(current)) ? Math.floor(Number(current)) : 0;
  const step = Number.isFinite(Number(delta)) ? Math.floor(Number(delta)) : 0;
  return (((cur + step) % intLen) + intLen) % intLen;
}

/**
 * Zählt Fotos, Videos und Gesamtgröße einer Albumliste.
 */
export function summarizeAlbumItems(items) {
  let photos = 0;
  let videos = 0;
  let totalBytes = 0;
  if (Array.isArray(items)) {
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      if (item.kind === 'image') photos += 1;
      else if (item.kind === 'video') videos += 1;
      else continue;
      const size = Number(item.size);
      if (Number.isFinite(size) && size > 0) totalBytes += size;
    }
  }
  return {
    total: photos + videos,
    photos,
    videos,
    totalBytes,
  };
}
