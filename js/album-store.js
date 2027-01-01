import {
  classifyMediaFile,
  computeScaledDimensions,
  sanitizeMediaName,
} from './album-logic.js';

const DB_NAME = 'shorts_player_album_v1';
const DB_VERSION = 1;
const STORE_NAME = 'items';
const IMAGE_MAX_EDGE = 1600;
const IMAGE_QUALITY = 0.86;
const THUMB_MAX_EDGE = 360;
const THUMB_QUALITY = 0.78;
const VIDEO_META_TIMEOUT_MS = 4000;

function generateId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `m_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function isQuotaError(err) {
  if (!err) return false;
  return (
    err.name === 'QuotaExceededError' ||
    err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    /quota/i.test(String(err.message || ''))
  );
}

function canvasToJpegBlob(canvas, quality) {
  return new Promise((resolve) => {
    if (!canvas || typeof canvas.toBlob !== 'function') {
      resolve(null);
      return;
    }
    try {
      canvas.toBlob(
        (blob) => resolve(blob || null),
        'image/jpeg',
        quality
      );
    } catch {
      resolve(null);
    }
  });
}

function renderSourceToBlob(source, srcWidth, srcHeight, maxEdge, quality) {
  const { width, height } = computeScaledDimensions(srcWidth, srcHeight, maxEdge);
  if (width <= 0 || height <= 0) return Promise.resolve(null);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve(null);
  try {
    ctx.drawImage(source, 0, 0, width, height);
  } catch {
    return Promise.resolve(null);
  }
  return canvasToJpegBlob(canvas, quality);
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve({ img, objectUrl });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Bild konnte nicht dekodiert werden'));
    };
    img.src = objectUrl;
  });
}

async function processImageFile(file) {
  let bitmap = null;
  let imgObjUrl = null;
  let source = null;
  let origWidth = 0;
  let origHeight = 0;

  try {
    if (typeof createImageBitmap === 'function') {
      try {
        bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch {
        try {
          bitmap = await createImageBitmap(file);
        } catch {
          bitmap = null;
        }
      }
      if (bitmap) {
        source = bitmap;
        origWidth = bitmap.width;
        origHeight = bitmap.height;
      }
    }

    if (!source) {
      const loaded = await loadImageElement(file);
      imgObjUrl = loaded.objectUrl;
      source = loaded.img;
      origWidth = loaded.img.naturalWidth || loaded.img.width;
      origHeight = loaded.img.naturalHeight || loaded.img.height;
    }

    if (!Number.isFinite(origWidth) || !Number.isFinite(origHeight) || origWidth <= 0 || origHeight <= 0) {
      return null;
    }

    const fullDim = computeScaledDimensions(origWidth, origHeight, IMAGE_MAX_EDGE);
    const scaledBlob = await renderSourceToBlob(
      source,
      origWidth,
      origHeight,
      IMAGE_MAX_EDGE,
      IMAGE_QUALITY
    );
    const thumbBlob = await renderSourceToBlob(
      source,
      origWidth,
      origHeight,
      THUMB_MAX_EDGE,
      THUMB_QUALITY
    );

    const blob = scaledBlob || file;
    const mimeType = scaledBlob ? 'image/jpeg' : file.type || 'image/jpeg';

    return {
      blob,
      thumbBlob: thumbBlob || null,
      mimeType,
      width: fullDim.width || origWidth,
      height: fullDim.height || origHeight,
      duration: 0,
      size: blob.size || file.size || 0,
    };
  } catch {
    // Nicht dekodierbare Bilder (z. B. HEIC auf Chrome Android) nicht speichern
    return null;
  } finally {
    if (bitmap && typeof bitmap.close === 'function') {
      try {
        bitmap.close();
      } catch {
        // ignorieren
      }
    }
    if (imgObjUrl) {
      URL.revokeObjectURL(imgObjUrl);
    }
  }
}

function extractVideoMetadata(file) {
  return new Promise((resolve) => {
    const result = {
      thumbBlob: null,
      width: 0,
      height: 0,
      duration: 0,
      hasError: false,
    };
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    let settled = false;
    let timer = null;

    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      video.onloadedmetadata = null;
      video.onseeked = null;
      video.onerror = null;
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {
        // ignorieren
      }
      URL.revokeObjectURL(objectUrl);
      resolve(result);
    };

    timer = setTimeout(finish, VIDEO_META_TIMEOUT_MS);

    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    video.onerror = () => {
      result.hasError = true;
      finish();
    };

    video.onseeked = async () => {
      if (settled) return;
      try {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          result.width = video.videoWidth;
          result.height = video.videoHeight;
          result.thumbBlob = await renderSourceToBlob(
            video,
            video.videoWidth,
            video.videoHeight,
            THUMB_MAX_EDGE,
            THUMB_QUALITY
          );
        }
      } catch {
        result.thumbBlob = null;
      }
      finish();
    };

    video.onloadedmetadata = () => {
      if (settled) return;
      if (Number.isFinite(video.duration) && video.duration > 0) {
        result.duration = video.duration;
      }
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        result.width = video.videoWidth;
        result.height = video.videoHeight;
      }
      const targetTime =
        Number.isFinite(video.duration) && video.duration > 0
          ? Math.min(0.25, video.duration / 2)
          : 0;
      try {
        video.currentTime = targetTime;
      } catch {
        finish();
      }
    };

    video.src = objectUrl;
  });
}

async function processVideoFile(file) {
  const meta = await extractVideoMetadata(file);
  if (meta.hasError || (meta.width <= 0 && meta.duration <= 0)) {
    return null;
  }
  return {
    blob: file,
    thumbBlob: meta.thumbBlob,
    mimeType: file.type || 'video/mp4',
    width: meta.width,
    height: meta.height,
    duration: meta.duration,
    size: file.size || 0,
  };
}

export function createAlbumStore() {
  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) {
        reject(new Error('IndexedDB nicht verfügbar'));
        return;
      }
      const req = globalThis.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('byOrder', 'order', { unique: false });
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };
      req.onerror = () => {
        dbPromise = null;
        reject(req.error || new Error('IndexedDB konnte nicht geöffnet werden'));
      };
    });
    return dbPromise;
  }

  async function requestPersistence() {
    try {
      if (navigator.storage && typeof navigator.storage.persist === 'function') {
        return await navigator.storage.persist();
      }
    } catch {
      // ignorieren
    }
    return false;
  }

  async function isPersisted() {
    try {
      if (navigator.storage && typeof navigator.storage.persisted === 'function') {
        return Boolean(await navigator.storage.persisted());
      }
    } catch {
      // ignorieren
    }
    return null;
  }

  async function getStorageEstimate() {
    try {
      if (navigator.storage && typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        if (est && typeof est === 'object') {
          return {
            usage: Number.isFinite(est.usage) ? est.usage : 0,
            quota: Number.isFinite(est.quota) ? est.quota : 0,
          };
        }
      }
    } catch {
      // ignorieren
    }
    return null;
  }

  async function listItems() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        list.sort((a, b) => {
          const oa = Number(a.order) || 0;
          const ob = Number(b.order) || 0;
          if (oa !== ob) return oa - ob;
          return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0);
        });
        resolve(list);
      };
      req.onerror = () => reject(req.error || new Error('Album konnte nicht gelesen werden'));
      tx.onerror = () => reject(tx.error || new Error('Album konnte nicht gelesen werden'));
      tx.onabort = () => reject(tx.error || new Error('Lesevorgang abgebrochen'));
    });
  }

  async function putItem(item) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(item);
      tx.oncomplete = () => resolve(item);
      tx.onerror = () => reject(tx.error || new Error('Speichern fehlgeschlagen'));
      tx.onabort = () => reject(tx.error || new Error('Speichervorgang abgebrochen'));
    });
  }

  async function addFiles(fileList, onProgress) {
    const files = Array.from(fileList || []);
    const total = files.length;
    let added = 0;
    let skipped = 0;
    let unsupported = 0;
    let quotaExceeded = false;

    if (!total) {
      return { added, skipped, unsupported, quotaExceeded };
    }

    const existing = await listItems();
    let nextOrder = existing.reduce((max, it) => Math.max(max, Number(it.order) || 0), 0) + 1;

    for (let i = 0; i < total; i += 1) {
      const file = files[i];
      const kind = classifyMediaFile(file);
      onProgress?.({ current: i + 1, total, added, skipped, unsupported });
      if (!kind) {
        skipped += 1;
        continue;
      }

      const processed =
        kind === 'image' ? await processImageFile(file) : await processVideoFile(file);

      if (!processed) {
        unsupported += 1;
        onProgress?.({ current: i + 1, total, added, skipped, unsupported });
        continue;
      }

      const fallbackName = kind === 'video' ? 'Video' : 'Foto';
      const now = Date.now();
      const record = {
        id: generateId(),
        kind,
        name: sanitizeMediaName(file.name, fallbackName),
        mimeType: processed.mimeType,
        blob: processed.blob,
        thumbBlob: processed.thumbBlob,
        width: processed.width,
        height: processed.height,
        duration: processed.duration,
        size: processed.size,
        createdAt: now,
        order: nextOrder,
      };
      nextOrder += 1;

      try {
        await putItem(record);
        added += 1;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaExceeded = true;
          break;
        }
        skipped += 1;
      }
      onProgress?.({ current: i + 1, total, added, skipped, unsupported });
    }

    if (added > 0) {
      await requestPersistence();
    }

    return { added, skipped, unsupported, quotaExceeded };
  }

  async function deleteItem(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Löschen fehlgeschlagen'));
      tx.onabort = () => reject(tx.error || new Error('Vorgang abgebrochen'));
    });
  }

  async function clearAll() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Leeren fehlgeschlagen'));
      tx.onabort = () => reject(tx.error || new Error('Vorgang abgebrochen'));
    });
  }

  return {
    requestPersistence,
    isPersisted,
    getStorageEstimate,
    listItems,
    addFiles,
    deleteItem,
    clearAll,
  };
}
