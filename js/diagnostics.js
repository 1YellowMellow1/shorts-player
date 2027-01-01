/**
 * Rein lokales, offline-fähiges Diagnose- & Fehlerprotokoll für die Spiele.
 * Speichert ausschließlich lokal im Browser (localStorage), kein Netzwerk, 0 Emojis.
 */

export const DIAG_STORAGE_KEY = 'shorts_player_diag_v1';
export const MAX_DIAG_EVENTS = 150;
export const SLOW_FRAME_THRESHOLD_MS = 120;
export const SLOW_FRAME_COOLDOWN_MS = 5000;
const REJECTED_ACTION_COOLDOWN_MS = 1500;
const MAX_SESSION_MS = 4 * 3600 * 1000;
const MAX_TEXT_LEN = 240;

const BELL_PREFS_KEY = 'shorts_player_bell_prefs_v1';
const CARWASH_PREFS_KEY = 'shorts_player_carwash_prefs_v1';
const KABOOMEOW_GFX_KEY = 'shorts_player_kaboomeow_gfx_v1';
const KABOOMEOW_SAVE_KEY = 'kaboomeow_save_v1';

const GAME_KEYS = ['wash', 'bell', 'carwash', 'kaboomeow', 'app'];

function safeNowIso(nowFn) {
  const ts = typeof nowFn === 'function' ? nowFn() : Date.now();
  return new Date(Number.isFinite(ts) ? ts : Date.now()).toISOString();
}

export function truncateText(val, maxLen = MAX_TEXT_LEN) {
  if (val === null || val === undefined) return '';
  const limit = Number.isFinite(maxLen) && maxLen > 0 ? Math.floor(maxLen) : MAX_TEXT_LEN;
  const cleaned = String(val).replace(/\s+/g, ' ').trim();
  if (cleaned.length <= limit) return cleaned;
  return `${cleaned.slice(0, Math.max(0, limit - 3))}...`;
}

function toNonNegInt(val) {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) return 0;
  return Math.floor(val);
}

function toOptionalString(val, maxLen = 80) {
  if (typeof val !== 'string') return null;
  const trimmed = truncateText(val, maxLen);
  return trimmed || null;
}

function compactObject(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out = {};
  let hasKeys = false;
  for (const [key, val] of Object.entries(raw)) {
    if (val === undefined || val === null) continue;
    const cleanKey = truncateText(key, 32);
    if (!cleanKey) continue;
    if (typeof val === 'string') {
      out[cleanKey] = truncateText(val, MAX_TEXT_LEN);
      hasKeys = true;
    } else if (typeof val === 'number' && Number.isFinite(val)) {
      out[cleanKey] = Math.round(val * 1000) / 1000;
      hasKeys = true;
    } else if (typeof val === 'boolean') {
      out[cleanKey] = val;
      hasKeys = true;
    }
  }
  return hasKeys ? out : null;
}

export function createEmptyDiagData(nowIso = new Date().toISOString()) {
  const ts = toOptionalString(nowIso, 40) || new Date().toISOString();
  return {
    version: 1,
    createdAt: ts,
    updatedAt: ts,
    stats: {
      wash: {
        opens: 0,
        totalMs: 0,
        actions: 0,
        rejectedActions: 0,
        errors: 0,
        slowFrames: 0,
        lastPhase: null,
        lastOpenAt: null,
      },
      bell: {
        opens: 0,
        totalMs: 0,
        actions: 0,
        errors: 0,
        slowFrames: 0,
        lastOpenAt: null,
      },
      carwash: {
        opens: 0,
        totalMs: 0,
        actions: 0,
        rejectedActions: 0,
        viewSwitches: 0,
        errors: 0,
        slowFrames: 0,
        lastPhase: null,
        lastOpenAt: null,
      },
      kaboomeow: {
        opens: 0,
        totalMs: 0,
        modeSwitches: 0,
        errors: 0,
        webglLost: 0,
        lastMode: null,
        lastOpenAt: null,
      },
      app: {
        errors: 0,
        rejections: 0,
      },
    },
    events: [],
  };
}

export function sanitizeDiagData(raw, nowIso = new Date().toISOString()) {
  const def = createEmptyDiagData(nowIso);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return def;

  def.createdAt = toOptionalString(raw.createdAt, 40) || def.createdAt;
  def.updatedAt = toOptionalString(raw.updatedAt, 40) || def.updatedAt;

  const statsRaw = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
  const washRaw = statsRaw.wash && typeof statsRaw.wash === 'object' ? statsRaw.wash : {};
  def.stats.wash = {
    opens: toNonNegInt(washRaw.opens),
    totalMs: toNonNegInt(washRaw.totalMs),
    actions: toNonNegInt(washRaw.actions),
    rejectedActions: toNonNegInt(washRaw.rejectedActions),
    errors: toNonNegInt(washRaw.errors),
    slowFrames: toNonNegInt(washRaw.slowFrames),
    lastPhase: toOptionalString(washRaw.lastPhase, 32),
    lastOpenAt: toOptionalString(washRaw.lastOpenAt, 40),
  };

  const bellRaw = statsRaw.bell && typeof statsRaw.bell === 'object' ? statsRaw.bell : {};
  def.stats.bell = {
    opens: toNonNegInt(bellRaw.opens),
    totalMs: toNonNegInt(bellRaw.totalMs),
    actions: toNonNegInt(bellRaw.actions),
    errors: toNonNegInt(bellRaw.errors),
    slowFrames: toNonNegInt(bellRaw.slowFrames),
    lastOpenAt: toOptionalString(bellRaw.lastOpenAt, 40),
  };

  const cwRaw =
    statsRaw.carwash && typeof statsRaw.carwash === 'object' ? statsRaw.carwash : {};
  def.stats.carwash = {
    opens: toNonNegInt(cwRaw.opens),
    totalMs: toNonNegInt(cwRaw.totalMs),
    actions: toNonNegInt(cwRaw.actions),
    rejectedActions: toNonNegInt(cwRaw.rejectedActions),
    viewSwitches: toNonNegInt(cwRaw.viewSwitches),
    errors: toNonNegInt(cwRaw.errors),
    slowFrames: toNonNegInt(cwRaw.slowFrames),
    lastPhase: toOptionalString(cwRaw.lastPhase, 32),
    lastOpenAt: toOptionalString(cwRaw.lastOpenAt, 40),
  };

  const kabRaw =
    statsRaw.kaboomeow && typeof statsRaw.kaboomeow === 'object' ? statsRaw.kaboomeow : {};
  def.stats.kaboomeow = {
    opens: toNonNegInt(kabRaw.opens),
    totalMs: toNonNegInt(kabRaw.totalMs),
    modeSwitches: toNonNegInt(kabRaw.modeSwitches),
    errors: toNonNegInt(kabRaw.errors),
    webglLost: toNonNegInt(kabRaw.webglLost),
    lastMode: toOptionalString(kabRaw.lastMode, 16),
    lastOpenAt: toOptionalString(kabRaw.lastOpenAt, 40),
  };

  const appRaw = statsRaw.app && typeof statsRaw.app === 'object' ? statsRaw.app : {};
  def.stats.app = {
    errors: toNonNegInt(appRaw.errors),
    rejections: toNonNegInt(appRaw.rejections),
  };

  if (Array.isArray(raw.events)) {
    const cleanEvents = [];
    for (const item of raw.events) {
      if (!item || typeof item !== 'object') continue;
      const t = toOptionalString(item.t, 40);
      const g = GAME_KEYS.includes(item.g) ? item.g : 'app';
      const type = toOptionalString(item.type, 40);
      if (!t || !type) continue;
      const entry = { t, g, type };
      const d = compactObject(item.d);
      if (d) entry.d = d;
      cleanEvents.push(entry);
    }
    def.events = cleanEvents.slice(-MAX_DIAG_EVENTS);
  }

  return def;
}

export function summarizeKaboomeowSave(rawSave) {
  if (!rawSave || typeof rawSave !== 'object' || Array.isArray(rawSave)) return null;

  let roomsCompleted = 0;
  let roomsStarted = 0;
  let totalStars = 0;

  if (rawSave.rooms && typeof rawSave.rooms === 'object') {
    for (const rec of Object.values(rawSave.rooms)) {
      if (!rec || typeof rec !== 'object') continue;
      const pct = typeof rec.bestPercent === 'number' && Number.isFinite(rec.bestPercent)
        ? rec.bestPercent
        : 0;
      const stars = typeof rec.bestStars === 'number' && Number.isFinite(rec.bestStars)
        ? Math.max(0, Math.round(rec.bestStars))
        : 0;
      if (pct > 0 || stars > 0) roomsStarted += 1;
      if (pct >= 100 || stars > 0) roomsCompleted += 1;
      totalStars += stars;
    }
  }

  let dailyDays = 0;
  if (rawSave.daily && typeof rawSave.daily === 'object') {
    dailyDays = Object.keys(rawSave.daily).length;
    for (const rec of Object.values(rawSave.daily)) {
      if (!rec || typeof rec !== 'object') continue;
      const stars = typeof rec.bestStars === 'number' && Number.isFinite(rec.bestStars)
        ? Math.max(0, Math.round(rec.bestStars))
        : 0;
      totalStars += stars;
    }
  }

  const dailyStarsArchive = toNonNegInt(rawSave.dailyStarsArchive);
  totalStars += dailyStarsArchive;

  return {
    roomsCompleted,
    roomsStarted,
    totalStars,
    dailyDays,
    dailyStarsArchive,
    selectedCat: toOptionalString(rawSave.selectedCat, 24),
    muted: rawSave.muted === true,
    hasPlayedBefore: rawSave.hasPlayedBefore === true,
    hasSeenDockHint: rawSave.hasSeenDockHint === true,
  };
}

export function summarizeDiagnostics(data) {
  const safe = data && typeof data === 'object' ? data : createEmptyDiagData();
  const s = safe.stats || {};
  const wash = s.wash || {};
  const bell = s.bell || {};
  const carwash = s.carwash || {};
  const kab = s.kaboomeow || {};
  const app = s.app || {};

  const errorCount =
    toNonNegInt(wash.errors) +
    toNonNegInt(bell.errors) +
    toNonNegInt(carwash.errors) +
    toNonNegInt(kab.errors) +
    toNonNegInt(kab.webglLost) +
    toNonNegInt(app.errors) +
    toNonNegInt(app.rejections);

  const openCount =
    toNonNegInt(wash.opens) +
    toNonNegInt(bell.opens) +
    toNonNegInt(carwash.opens) +
    toNonNegInt(kab.opens);

  const eventCount = Array.isArray(safe.events) ? safe.events.length : 0;

  return `${errorCount} Fehler · ${openCount} Spielstarts · ${eventCount} Einträge`;
}

function getDefaultStorage() {
  try {
    return globalThis.localStorage || null;
  } catch {
    return null;
  }
}

function readStorageRaw(storage, key) {
  if (!storage || typeof storage.getItem !== 'function') return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function readStorageJson(storage, key) {
  const raw = readStorageRaw(storage, key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeStorageRaw(storage, key, value) {
  if (!storage || typeof storage.setItem !== 'function') return;
  try {
    storage.setItem(key, value);
  } catch {
    // Speicher voll oder blockiert
  }
}

function extractErrorDetail(errInfo) {
  if (!errInfo) return { msg: 'Unbekannter Fehler' };
  if (typeof errInfo === 'string') return { msg: truncateText(errInfo, MAX_TEXT_LEN) };

  const errObj = errInfo.error || errInfo.reason || errInfo;
  const msg =
    errInfo.message ||
    (errObj && typeof errObj === 'object' ? errObj.message : null) ||
    (typeof errObj === 'string' ? errObj : 'Unbekannter Fehler');

  const detail = { msg: truncateText(msg, MAX_TEXT_LEN) };
  const src = errInfo.filename || errInfo.src;
  if (src) detail.src = truncateText(src, MAX_TEXT_LEN);
  if (typeof errInfo.lineno === 'number' && Number.isFinite(errInfo.lineno)) {
    detail.line = errInfo.lineno;
  } else if (typeof errInfo.line === 'number' && Number.isFinite(errInfo.line)) {
    detail.line = errInfo.line;
  }
  if (typeof errInfo.colno === 'number' && Number.isFinite(errInfo.colno)) {
    detail.col = errInfo.colno;
  } else if (typeof errInfo.col === 'number' && Number.isFinite(errInfo.col)) {
    detail.col = errInfo.col;
  }
  const stack =
    (errObj && typeof errObj === 'object' && errObj.stack) || errInfo.stack || null;
  if (stack) detail.stack = truncateText(stack, MAX_TEXT_LEN);

  return compactObject(detail) || { msg: 'Unbekannter Fehler' };
}

function clampSessionMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return 0;
  return Math.min(Math.round(ms), MAX_SESSION_MS);
}

export function createDiagnostics({
  storage = getDefaultStorage(),
  now = () => Date.now(),
  slowFrameCooldownMs = SLOW_FRAME_COOLDOWN_MS,
} = {}) {
  let data = sanitizeDiagData(readStorageJson(storage, DIAG_STORAGE_KEY), safeNowIso(now));
  let activeSession = null;
  let lastSlowFrameAt = {};
  let lastRejectedAt = {};
  const hookedDocuments = new WeakSet();

  function persist() {
    data.updatedAt = safeNowIso(now);
    writeStorageRaw(storage, DIAG_STORAGE_KEY, JSON.stringify(data));
  }

  function normalizeGame(game) {
    return GAME_KEYS.includes(game) ? game : 'app';
  }

  function recordEvent(game, type, detail = null) {
    const g = normalizeGame(game);
    const cleanType = toOptionalString(type, 40) || 'event';
    const entry = {
      t: safeNowIso(now),
      g,
      type: cleanType,
    };
    const d = compactObject(detail);
    if (d) entry.d = d;
    data.events.push(entry);
    if (data.events.length > MAX_DIAG_EVENTS) {
      data.events = data.events.slice(-MAX_DIAG_EVENTS);
    }
    persist();
    return entry;
  }

  function incrementStat(game, field, amount = 1) {
    const g = normalizeGame(game);
    const bucket = data.stats[g];
    if (!bucket || !(field in bucket) || typeof bucket[field] !== 'number') return;
    if (!Number.isFinite(amount)) return;
    bucket[field] = Math.max(0, bucket[field] + amount);
    persist();
  }

  function flushActiveSession() {
    if (!activeSession) return 0;
    const g = activeSession.game;
    const elapsedTotal = clampSessionMs(now() - activeSession.startedAt);
    const delta = Math.max(0, elapsedTotal - activeSession.flushedMs);
    if (delta > 0 && data.stats[g] && typeof data.stats[g].totalMs === 'number') {
      data.stats[g].totalMs += delta;
      activeSession.flushedMs += delta;
      persist();
    }
    return delta;
  }

  function recordGameOpen(game, detail = null) {
    const g = normalizeGame(game);
    if (g === 'app') return;
    if (activeSession && activeSession.game !== g) {
      flushActiveSession();
      activeSession = null;
    }
    const ts = safeNowIso(now);
    const bucket = data.stats[g];
    if (bucket) {
      bucket.opens += 1;
      bucket.lastOpenAt = ts;
      if ((g === 'wash' || g === 'carwash') && detail?.phase) {
        bucket.lastPhase = toOptionalString(detail.phase, 32);
      }
      if (g === 'kaboomeow' && detail?.mode) {
        bucket.lastMode = toOptionalString(detail.mode, 16);
      }
    }
    activeSession = { game: g, startedAt: now(), flushedMs: 0 };
    recordEvent(g, 'open', detail);
  }

  function recordGameClose(game, detail = null) {
    const g = normalizeGame(game);
    if (g === 'app') return;
    let totalSessionMs = 0;
    if (activeSession && activeSession.game === g) {
      totalSessionMs = clampSessionMs(now() - activeSession.startedAt);
      const delta = Math.max(0, totalSessionMs - activeSession.flushedMs);
      if (delta > 0 && data.stats[g] && typeof data.stats[g].totalMs === 'number') {
        data.stats[g].totalMs += delta;
      }
      activeSession = null;
    }
    if ((g === 'wash' || g === 'carwash') && detail?.phase && data.stats[g]) {
      data.stats[g].lastPhase = toOptionalString(detail.phase, 32);
    }
    if (g === 'kaboomeow' && detail?.mode && data.stats.kaboomeow) {
      data.stats.kaboomeow.lastMode = toOptionalString(detail.mode, 16);
    }
    const closeDetail = { ms: totalSessionMs, ...(detail && typeof detail === 'object' ? detail : {}) };
    recordEvent(g, 'close', closeDetail);
  }

  function recordSlowFrame(game, dtMs, detail = null) {
    const g = normalizeGame(game);
    const bucket = data.stats[g];
    if (bucket && typeof bucket.slowFrames === 'number') {
      bucket.slowFrames += 1;
    }
    const current = now();
    const prev = lastSlowFrameAt[g];
    if (prev !== undefined && current - prev < slowFrameCooldownMs) {
      persist();
      return false;
    }
    lastSlowFrameAt[g] = current;
    const merged = {
      dtMs: Math.round(Number.isFinite(dtMs) ? dtMs : 0),
      ...(detail && typeof detail === 'object' ? detail : {}),
    };
    recordEvent(g, 'slow_frame', merged);
    return true;
  }

  function recordActionRejected(game, detail = null) {
    const g = normalizeGame(game);
    const bucket = data.stats[g];
    if (bucket && typeof bucket.rejectedActions === 'number') {
      bucket.rejectedActions += 1;
    }
    const current = now();
    const prev = lastRejectedAt[g];
    if (prev !== undefined && current - prev < REJECTED_ACTION_COOLDOWN_MS) {
      persist();
      return false;
    }
    lastRejectedAt[g] = current;
    recordEvent(g, 'action_rejected', detail);
    return true;
  }

  function recordError(game, errInfo, kind = 'error') {
    const g = normalizeGame(game);
    const bucket = data.stats[g];
    if (g === 'app' && kind === 'rejection') {
      bucket.rejections += 1;
    } else if (bucket && typeof bucket.errors === 'number') {
      bucket.errors += 1;
    }
    const detail = extractErrorDetail(errInfo);
    return recordEvent(g, kind, detail);
  }

  function recordPhaseChange(game, phase) {
    const g = normalizeGame(game);
    if ((g === 'wash' || g === 'carwash') && phase && data.stats[g]) {
      data.stats[g].lastPhase = toOptionalString(phase, 32);
    }
    if (g === 'kaboomeow' && phase && data.stats.kaboomeow) {
      data.stats.kaboomeow.lastMode = toOptionalString(phase, 16);
    }
  }

  function attachWindowHooks(win, getActiveGame = () => 'app') {
    if (!win || typeof win.addEventListener !== 'function') return () => {};
    const resolveGame = () => {
      try {
        return normalizeGame(getActiveGame?.());
      } catch {
        return 'app';
      }
    };

    const onError = (event) => {
      recordError(resolveGame(), event, 'error');
    };
    const onRejection = (event) => {
      recordError(resolveGame(), event, 'rejection');
    };
    const onPageHide = () => {
      flushActiveSession();
    };
    const onVisibilityChange = () => {
      if (win.document?.hidden) flushActiveSession();
    };

    win.addEventListener('error', onError);
    win.addEventListener('unhandledrejection', onRejection);
    win.addEventListener('pagehide', onPageHide);
    win.document?.addEventListener?.('visibilitychange', onVisibilityChange);

    return () => {
      win.removeEventListener('error', onError);
      win.removeEventListener('unhandledrejection', onRejection);
      win.removeEventListener('pagehide', onPageHide);
      win.document?.removeEventListener?.('visibilitychange', onVisibilityChange);
    };
  }

  function attachIframeHooks(frame, { game = 'kaboomeow', getDetail = null } = {}) {
    if (!frame || typeof frame.addEventListener !== 'function') return () => {};
    const g = normalizeGame(game);

    const onFrameError = () => {
      recordError(g, { msg: 'iFrame-Ladefehler' }, 'iframe_error');
    };

    const onLoad = () => {
      let src = '';
      try {
        src = frame.getAttribute('src') || frame.src || '';
      } catch {
        src = '';
      }
      if (!src || src === 'about:blank') return;

      let detail = null;
      try {
        detail = typeof getDetail === 'function' ? getDetail() : null;
      } catch {
        detail = null;
      }
      recordEvent(g, 'iframe_load', detail);

      try {
        const w = frame.contentWindow;
        const doc = w?.document || frame.contentDocument;
        // Same-Origin-iFrames behalten ihren WindowProxy über Reloads hinweg,
        // aber jedes geladene Dokument ist neu -> auf dem Document deduplizieren.
        if (!w || !doc || hookedDocuments.has(doc)) return;
        hookedDocuments.add(doc);
        w.addEventListener('error', (event) => {
          recordError(g, event, 'error');
        });
        w.addEventListener('unhandledrejection', (event) => {
          recordError(g, event, 'rejection');
        });
        doc.addEventListener(
          'webglcontextlost',
          () => {
            if (data.stats[g] && typeof data.stats[g].webglLost === 'number') {
              data.stats[g].webglLost += 1;
            }
            recordEvent(g, 'webgl_lost', detail);
          },
          true
        );
      } catch {
        // Cross-Origin-iFrame sicher ignorieren
      }
    };

    frame.addEventListener('error', onFrameError);
    frame.addEventListener('load', onLoad);

    return () => {
      frame.removeEventListener('error', onFrameError);
      frame.removeEventListener('load', onLoad);
    };
  }

  function buildReport({
    windowObj = globalThis.window,
    navigatorObj = globalThis.navigator,
  } = {}) {
    const statsCopy = structuredClone(data.stats);
    if (activeSession) {
      const g = activeSession.game;
      const elapsedTotal = clampSessionMs(now() - activeSession.startedAt);
      const pendingMs = Math.max(0, elapsedTotal - activeSession.flushedMs);
      if (statsCopy[g] && typeof statsCopy[g].totalMs === 'number') {
        statsCopy[g].totalMs += pendingMs;
      }
    }

    let standalone = false;
    try {
      standalone = Boolean(
        windowObj?.matchMedia?.('(display-mode: standalone)')?.matches ||
          navigatorObj?.standalone === true
      );
    } catch {
      standalone = false;
    }

    const viewport =
      windowObj && Number.isFinite(windowObj.innerWidth) && Number.isFinite(windowObj.innerHeight)
        ? `${windowObj.innerWidth}x${windowObj.innerHeight}`
        : null;

    const env = {
      viewport,
      dpr:
        windowObj && Number.isFinite(windowObj.devicePixelRatio)
          ? Math.round(windowObj.devicePixelRatio * 100) / 100
          : null,
      online: typeof navigatorObj?.onLine === 'boolean' ? navigatorObj.onLine : null,
      standalone,
      language: toOptionalString(navigatorObj?.language, 24),
      ua: toOptionalString(navigatorObj?.userAgent, MAX_TEXT_LEN),
    };

    const bellPrefs = readStorageJson(storage, BELL_PREFS_KEY);
    const carwashPrefs = readStorageJson(storage, CARWASH_PREFS_KEY);
    const kaboomeowGfxRaw = readStorageRaw(storage, KABOOMEOW_GFX_KEY);
    const kaboomeowGfx =
      kaboomeowGfxRaw === '2d' || kaboomeowGfxRaw === '3d' ? kaboomeowGfxRaw : null;
    const kaboomeowSave = summarizeKaboomeowSave(readStorageJson(storage, KABOOMEOW_SAVE_KEY));

    return {
      exportedAt: safeNowIso(now),
      version: 1,
      env,
      gameStates: {
        bellPrefs: bellPrefs && typeof bellPrefs === 'object' ? compactObject(bellPrefs) : null,
        carwashPrefs:
          carwashPrefs && typeof carwashPrefs === 'object' ? compactObject(carwashPrefs) : null,
        kaboomeowGfx,
        kaboomeowSave,
      },
      stats: statsCopy,
      events: data.events.map((e) => (e.d ? { ...e, d: { ...e.d } } : { ...e })),
    };
  }

  function getData() {
    return structuredClone(data);
  }

  function getSummary() {
    return summarizeDiagnostics(data);
  }

  function clear() {
    activeSession = null;
    lastSlowFrameAt = {};
    lastRejectedAt = {};
    data = createEmptyDiagData(safeNowIso(now));
    persist();
  }

  return {
    recordEvent,
    incrementStat,
    recordGameOpen,
    recordGameClose,
    flushActiveSession,
    recordSlowFrame,
    recordActionRejected,
    recordError,
    recordPhaseChange,
    attachWindowHooks,
    attachIframeHooks,
    buildReport,
    getData,
    getSummary,
    clear,
  };
}
