const YT_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const MIX_ORDER = ['waschmaschine', 'glocken', 'waschanlage'];

/**
 * Extrahiert eine 11-stellige YouTube-Video-ID aus einer ID oder gängigen YouTube-URLs.
 */
export function extractYouTubeId(input) {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YT_ID_RE.test(trimmed)) {
    return trimmed;
  }

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    if (/^(www\.|m\.)?(youtube\.com|youtube-nocookie\.com|youtu\.be)\//i.test(normalized)) {
      normalized = `https://${normalized}`;
    } else {
      return null;
    }
  }

  let url;
  try {
    url = new URL(normalized);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
  const parts = url.pathname.split('/').filter(Boolean);

  let candidate = null;
  if (host === 'youtu.be') {
    candidate = parts[0] || null;
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') {
      candidate = parts[1] || null;
    } else if (parts[0] === 'watch' || parts.length === 0) {
      candidate = url.searchParams.get('v');
    }
  }

  return candidate && YT_ID_RE.test(candidate) ? candidate : null;
}

/**
 * Mischt ein Array per Fisher-Yates (ohne das Original zu verändern).
 */
export function shuffleArray(items, rng = Math.random) {
  const copy = Array.isArray(items) ? [...items] : [];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Filtert ausgeblendete Clips heraus.
 * Bei category === 'mix' werden die Kategorien abwechselnd sortiert (Waschmaschine → Glocken → Waschanlage → ...),
 * damit nicht viele gleiche Themen hintereinander laufen.
 * Mit options.shuffle === true werden sowohl die Clips als auch im Mix-Modus die
 * Start-Kategorie frisch durchgemischt.
 */
export function filterClipsByCategory(clips, hiddenIds, category, options = {}) {
  const { shuffle = false, rng = Math.random } = options || {};
  const hiddenSet = hiddenIds instanceof Set ? hiddenIds : new Set(hiddenIds || []);
  const visible = (Array.isArray(clips) ? clips : []).filter(
    (clip) => clip && clip.id && !hiddenSet.has(clip.id)
  );

  if (!category || category === 'mix') {
    const buckets = new Map();
    for (const key of MIX_ORDER) {
      buckets.set(key, []);
    }
    for (const clip of visible) {
      const key = clip.category || 'other';
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(clip);
    }

    if (shuffle) {
      for (const [key, list] of buckets.entries()) {
        buckets.set(key, shuffleArray(list, rng));
      }
    }

    const baseKeys = MIX_ORDER.filter((k) => buckets.has(k));
    const offset = shuffle && baseKeys.length > 0 ? Math.floor(rng() * baseKeys.length) : 0;
    const rotatedBase = [...baseKeys.slice(offset), ...baseKeys.slice(0, offset)];
    const orderedKeys = [
      ...rotatedBase,
      ...[...buckets.keys()].filter((k) => !MIX_ORDER.includes(k)),
    ];

    const interleaved = [];
    let added = true;
    while (added) {
      added = false;
      for (const key of orderedKeys) {
        const list = buckets.get(key);
        if (list && list.length > 0) {
          interleaved.push(list.shift());
          added = true;
        }
      }
    }
    return interleaved;
  }

  const filtered = visible.filter((clip) => clip.category === category);
  return shuffle ? shuffleArray(filtered, rng) : filtered;
}

/**
 * Prüft, ob die ruhige Pause-Karte angezeigt werden soll.
 * limit <= 0 oder kein endlicher Wert bedeutet „Aus“ (kein Limit).
 */
export function shouldTriggerBreak(watchedCount, limit) {
  const numericLimit = Number(limit);
  if (!Number.isFinite(numericLimit) || numericLimit <= 0) {
    return false;
  }
  return Number(watchedCount) >= numericLimit;
}

/**
 * Begrenzt die Lautstärke auf einen sinnvollen Bereich für Kinderohren (30–100 %).
 */
export function clampVolume(value, fallback = 80) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(30, Math.min(100, Math.round(num)));
}

const EMOJI_RE = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u2600-\u27BF\u23F0-\u23FF\uFE0E\uFE0F\u200D\u20E3]/gu;

/**
 * Entfernt Emojis/Piktogramme und normalisiert überflüssige Leerzeichen.
 */
export function stripEmojis(input) {
  return String(input || '')
    .replace(EMOJI_RE, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s|\-–—:,;•·]+/, '')
    .replace(/[\s|\-–—:,;•·]+$/, '')
    .trim();
}

/**
 * Prüft und bereinigt benutzerdefinierte Clips (aus localStorage oder JSON-Import).
 */
export function sanitizeCustomClips(rawClips, validCategories = MIX_ORDER) {
  if (!Array.isArray(rawClips)) return [];
  const allowed = new Set(validCategories);
  const seen = new Set();
  const out = [];
  for (const item of rawClips) {
    if (!item || typeof item !== 'object') continue;
    const id = extractYouTubeId(item.id);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const category = allowed.has(item.category) ? item.category : 'waschmaschine';
    const title = stripEmojis(item.title) || `Video ${id}`;
    const author = stripEmojis(item.author) || 'YouTube';
    const clip = {
      id,
      category,
      title,
      author,
      volume: clampVolume(item.volume, 80),
    };
    const startRaw = item.startSeconds;
    const endRaw = item.endSeconds;
    const startSec = Number(startRaw);
    const endSec = Number(endRaw);
    if (startRaw !== undefined && startRaw !== '' && Number.isFinite(startSec) && startSec > 0) {
      clip.startSeconds = startSec;
    }
    if (
      endRaw !== undefined &&
      endRaw !== '' &&
      Number.isFinite(endSec) &&
      endSec > 0 &&
      endSec > (clip.startSeconds || 0)
    ) {
      clip.endSeconds = endSec;
    }
    out.push(clip);
  }
  return out;
}

/**
 * Entscheidet, ob ein Video nach dem Schließen eines Overlays weiterlaufen soll.
 * Wenn bereits ein anderes Overlay offen war (z. B. Wechsel Hub -> Spiel), bleibt
 * der zuvor gemerkte Zustand unverändert erhalten.
 */
export function resolveOverlayResume(prevResume, { anyOtherOpen, started, isPausedByUser }) {
  if (anyOtherOpen) return Boolean(prevResume);
  return Boolean(started && !isPausedByUser);
}

export const SW_RELOAD_GUARD_KEY = 'shorts_player_sw_reload_at_v1';
export const SW_UPDATE_INTERVAL_MS = 90000;
export const SW_RELOAD_COOLDOWN_MS = 60000;

/**
 * Entscheidet, ob ein bereitstehendes App-Update leise per Reload aktiviert werden darf.
 * Unterbricht niemals aktive Spiele, Hub, Album, Elternbereich oder Rechen-Schranke
 * und verhindert Reload-Schleifen über einen Cooldown.
 */
export function shouldAutoReloadForUpdate({
  updateReady = false,
  hasOverlayOpen = false,
  parentOpen = false,
  gateOpen = false,
  lastReloadAt = 0,
  nowMs = Date.now(),
  cooldownMs = SW_RELOAD_COOLDOWN_MS,
} = {}) {
  if (!updateReady) return false;
  if (hasOverlayOpen || parentOpen || gateOpen) return false;
  const last = Number(lastReloadAt);
  if (Number.isFinite(last) && last > 0 && nowMs - last < cooldownMs) {
    return false;
  }
  return true;
}
