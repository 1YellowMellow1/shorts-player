import { CATEGORIES, CATEGORY_MAP, DEFAULT_CLIPS } from './clips.js';
import {
  SW_RELOAD_GUARD_KEY,
  SW_UPDATE_INTERVAL_MS,
  clampVolume,
  extractYouTubeId,
  filterClipsByCategory,
  resolveOverlayResume,
  sanitizeCustomClips,
  shouldAutoReloadForUpdate,
  stripEmojis,
} from './logic.js';
import { createWashGame } from './game.js';
import { createBellGame } from './bell.js';
import { createCarwashGame } from './carwash.js';
import { createKaboomeowGame } from './kaboomeow.js';
import { createAlbumStore } from './album-store.js';
import { createAlbumOverlay } from './album.js';
import { formatBytes, formatDuration, summarizeAlbumItems } from './album-logic.js';
import { createDiagnostics } from './diagnostics.js';

const STORAGE_KEY = 'shorts_player_state_v1';
const HOLD_DURATION_MS = 2500;
const RING_CIRCUMFERENCE = 2 * Math.PI * 19;

const DEFAULT_STATE = {
  category: 'mix',
  customClips: [],
  hiddenIds: [],
  likedIds: [],
  subscribedAuthors: [],
  volumeOverrides: {},
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      category: parsed.category && CATEGORY_MAP[parsed.category] ? parsed.category : 'mix',
      customClips: sanitizeCustomClips(parsed.customClips),
      hiddenIds: Array.isArray(parsed.hiddenIds) ? parsed.hiddenIds : [],
      likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : [],
      subscribedAuthors: Array.isArray(parsed.subscribedAuthors) ? parsed.subscribedAuthors : [],
      volumeOverrides:
        parsed.volumeOverrides && typeof parsed.volumeOverrides === 'object'
          ? parsed.volumeOverrides
          : {},
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Speicher evtl. voll oder blockiert
  }
}

const state = loadState();
const diagnostics = createDiagnostics();
let getActiveGameId = () => 'app';
diagnostics.attachWindowHooks(window, () => getActiveGameId());
let started = false;
let isMuted = false;
let isPausedByUser = false;
let currentIndex = 0;
let consecutiveErrors = 0;
let activePlaylist = [];
let player = null;
let playerReady = false;
let ytApiRequested = false;
let progressTimer = null;
let feedbackTimer = null;
let toastTimer = null;
let wheelLocked = false;
let currentGateAnswer = 0;
let holdTimer = null;
let holdRaf = null;
let holdStart = 0;
let touchStartY = null;
let touchStartTime = 0;
let touchMoved = false;
let isDragging = false;
let isSliding = false;
let slideTimer = null;
let loadingFallbackTimer = null;
let lastTouchEndAt = 0;
let loadedVideoId = null;
let clipIdBeforeParent = null;

const el = {
  stage: document.getElementById('stage'),
  feedTrack: document.getElementById('feed-track'),
  thumbPrev: document.getElementById('thumb-prev'),
  thumbCurr: document.getElementById('thumb-curr'),
  thumbNext: document.getElementById('thumb-next'),
  metaPrev: document.getElementById('meta-prev'),
  metaNext: document.getElementById('meta-next'),
  ytFrameWrap: document.getElementById('yt-frame-wrap'),
  touchShield: document.getElementById('touch-shield'),
  centerFeedback: document.getElementById('center-feedback'),
  feedbackSvgPause: document.getElementById('feedback-svg-pause'),
  feedbackSvgPlay: document.getElementById('feedback-svg-play'),
  feedbackSvgReplay: document.getElementById('feedback-svg-replay'),
  statusToast: document.getElementById('status-toast'),
  categoryBar: document.getElementById('category-bar'),
  lockBtn: document.getElementById('lock-btn'),
  holdRingFg: document.getElementById('hold-ring-fg'),
  btnLike: document.getElementById('btn-like'),
  likeLabel: document.getElementById('like-label'),
  btnDislike: document.getElementById('btn-dislike'),
  btnSubscribe: document.getElementById('btn-subscribe'),
  btnMute: document.getElementById('btn-mute'),
  muteSvgOn: document.getElementById('mute-svg-on'),
  muteSvgOff: document.getElementById('mute-svg-off'),
  muteLabel: document.getElementById('mute-label'),
  btnReplay: document.getElementById('btn-replay'),
  soundThumb: document.getElementById('sound-thumb'),
  clipAvatar: document.getElementById('clip-avatar'),
  clipTitle: document.getElementById('clip-title'),
  clipAuthor: document.getElementById('clip-author'),
  progressFill: document.getElementById('progress-fill'),
  startOverlay: document.getElementById('start-overlay'),
  btnStart: document.getElementById('btn-start'),
  gateOverlay: document.getElementById('gate-overlay'),
  gateQuestion: document.getElementById('gate-question'),
  gateForm: document.getElementById('gate-form'),
  gateInput: document.getElementById('gate-input'),
  gateError: document.getElementById('gate-error'),
  gateCancel: document.getElementById('gate-cancel'),
  emptyOverlay: document.getElementById('empty-overlay'),
  emptyTitle: document.getElementById('empty-title'),
  emptyText: document.getElementById('empty-text'),
  btnEmptyRetry: document.getElementById('btn-empty-retry'),
  parentModal: document.getElementById('parent-modal'),
  parentClose: document.getElementById('parent-close'),
  addForm: document.getElementById('add-clip-form'),
  addUrl: document.getElementById('add-url'),
  addCategory: document.getElementById('add-category'),
  addTitle: document.getElementById('add-title'),
  addVolume: document.getElementById('add-volume'),
  addVolumeVal: document.getElementById('add-volume-val'),
  addStart: document.getElementById('add-start'),
  addEnd: document.getElementById('add-end'),
  btnAddSubmit: document.getElementById('btn-add-submit'),
  addStatus: document.getElementById('add-status'),
  manageFilter: document.getElementById('manage-filter'),
  btnRestoreDefaults: document.getElementById('btn-restore-defaults'),
  manageList: document.getElementById('manage-list'),
  albumStorageInfo: document.getElementById('album-storage-info'),
  albumFileInput: document.getElementById('album-file-input'),
  btnAlbumImport: document.getElementById('btn-album-import'),
  albumImportStatus: document.getElementById('album-import-status'),
  albumManageFilter: document.getElementById('album-manage-filter'),
  btnAlbumClear: document.getElementById('btn-album-clear'),
  albumManageList: document.getElementById('album-manage-list'),
  backupExport: document.getElementById('backup-export'),
  btnCopyExport: document.getElementById('btn-copy-export'),
  backupImport: document.getElementById('backup-import'),
  btnDoImport: document.getElementById('btn-do-import'),
  backupStatus: document.getElementById('backup-status'),
  diagSummary: document.getElementById('diag-summary'),
  diagExport: document.getElementById('diag-export'),
  btnCopyDiag: document.getElementById('btn-copy-diag'),
  btnClearDiag: document.getElementById('btn-clear-diag'),
  diagStatus: document.getElementById('diag-status'),
};

function getAllClips() {
  const customWithFlag = state.customClips.map((c) => ({ ...c, isCustom: true }));
  const defaultsWithFlag = DEFAULT_CLIPS.map((c) => ({ ...c, isCustom: false }));
  const seen = new Set();
  const merged = [];
  for (const clip of [...customWithFlag, ...defaultsWithFlag]) {
    if (!clip || !clip.id || seen.has(clip.id)) continue;
    seen.add(clip.id);
    const overrideVol = state.volumeOverrides[clip.id];
    merged.push({
      ...clip,
      volume: clampVolume(overrideVol ?? clip.volume, 80),
    });
  }
  return merged;
}

function rebuildPlaylist(resetIndex = false, options = {}) {
  const all = getAllClips();
  activePlaylist = filterClipsByCategory(all, state.hiddenIds, state.category, options);
  if (resetIndex || currentIndex >= activePlaylist.length) {
    currentIndex = 0;
  }
}

function getCurrentClip() {
  if (!activePlaylist.length) return null;
  return activePlaylist[currentIndex % activePlaylist.length] || null;
}

function formatHandle(author) {
  const clean = String(author || 'youtube').trim().replace(/\s+/g, '');
  return clean.startsWith('@') ? clean : `@${clean || 'youtube'}`;
}

function getAvatarChar(author) {
  const clean = String(author || 'S').trim();
  const match = clean.match(/[A-Za-zÄÖÜäöüß0-9]/);
  return (match ? match[0] : 'S').toUpperCase();
}

const AVATAR_COLORS = [
  '#c62828',
  '#1565c0',
  '#00695c',
  '#bf360c',
  '#6a1b9a',
  '#2e7d32',
  '#283593',
  '#ad1457',
  '#006064',
];

function getAvatarColor(author) {
  const s = String(author || 'S');
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) {
    hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function getFakeLikeCount(videoId, liked) {
  const s = String(videoId || 'x');
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) {
    hash = (hash * 33 + s.charCodeAt(i)) >>> 0;
  }
  const base = 400 + (hash % 18000);
  const total = liked ? base + 1 : base;
  if (total >= 1000) {
    const k = (total / 1000).toFixed(1).replace('.', ',');
    return `${k} Tsd.`;
  }
  return String(total);
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function buildCategoryIcon(catId) {
  const svg = svgEl('svg', {
    viewBox: '0 0 36 36',
    class: 'cat-svg',
    'aria-hidden': 'true',
  });

  if (catId === 'mix') {
    // Versetztes Shorts-Stapel-Icon (Rot + Weiß + Play)
    svgEl('rect', { x: 11, y: 4, width: 19, height: 25, rx: 5, fill: '#ff2b2b' }, svg);
    svgEl('rect', { x: 6, y: 8, width: 19, height: 24, rx: 5, fill: '#ffffff' }, svg);
    svgEl('path', { d: 'M13 15.2 L20.8 20 L13 24.8 Z', fill: '#0f0f0f' }, svg);
  } else if (catId === 'waschmaschine') {
    // Klare Frontlader-Waschmaschine mit Bullauge & blauer Wasserwelle
    svgEl('rect', { x: 6, y: 4, width: 24, height: 28, rx: 4, fill: '#f1f5f9' }, svg);
    svgEl('rect', { x: 6, y: 4, width: 24, height: 7, rx: 3, fill: '#cbd5e1' }, svg);
    svgEl('rect', { x: 6, y: 8.5, width: 24, height: 2.5, fill: '#cbd5e1' }, svg);
    svgEl('rect', { x: 9, y: 6.2, width: 6, height: 2.8, rx: 1, fill: '#64748b' }, svg);
    svgEl('circle', { cx: 21.5, cy: 7.6, r: 1.3, fill: '#38bdf8' }, svg);
    svgEl('circle', { cx: 25.8, cy: 7.6, r: 2, fill: '#0f172a' }, svg);
    svgEl('circle', { cx: 18, cy: 21, r: 8.2, fill: '#475569' }, svg);
    svgEl('circle', { cx: 18, cy: 21, r: 6.4, fill: '#0ea5e9' }, svg);
    svgEl('path', { d: 'M11.8 22.2 Q15 19.5 18 22 T24.2 22 A6.4 6.4 0 0 1 11.8 22.2 Z', fill: '#e0f2fe', opacity: '0.88' }, svg);
    svgEl('circle', { cx: 15.2, cy: 18.2, r: 1.3, fill: '#ffffff', opacity: '0.9' }, svg);
  } else if (catId === 'glocken') {
    // Klare goldene Kirchenglocke mit Klöppel & Klangwellen
    svgEl('path', { d: 'M9 12.5 Q5.5 16.5 9 20.5', fill: 'none', stroke: '#fde68a', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M27 12.5 Q30.5 16.5 27 20.5', fill: 'none', stroke: '#fde68a', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 18, cy: 6.5, r: 2.2, fill: '#f59e0b' }, svg);
    svgEl('path', { d: 'M18 8 C12.6 8 11 13 11 19 L8 24.5 H28 L25 19 C25 13 23.4 8 18 8 Z', fill: '#fbbf24' }, svg);
    svgEl('rect', { x: 8, y: 23.2, width: 20, height: 2.8, rx: 1.4, fill: '#f59e0b' }, svg);
    svgEl('circle', { cx: 18, cy: 28.4, r: 2.8, fill: '#fef3c7' }, svg);
  } else if (catId === 'waschanlage') {
    // Portal-Waschanlage mit blauem Bogen, Bürsten, Wasser & rotem Auto
    svgEl('path', { d: 'M6 30 V10 Q6 6 10 6 H26 Q30 6 30 10 V30', fill: 'none', stroke: '#e2e8f0', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg);
    svgEl('rect', { x: 9, y: 8.8, width: 18, height: 3.2, rx: 1.5, fill: '#38bdf8' }, svg);
    // Seitliche Waschbürsten
    svgEl('rect', { x: 7.5, y: 14, width: 4.5, height: 14, rx: 2.2, fill: '#22d3ee' }, svg);
    svgEl('rect', { x: 24, y: 14, width: 4.5, height: 14, rx: 2.2, fill: '#22d3ee' }, svg);
    // Wasser-/Schaumtropfen
    svgEl('circle', { cx: 14.5, cy: 14.5, r: 1.5, fill: '#bae6fd' }, svg);
    svgEl('circle', { cx: 18, cy: 15.8, r: 1.7, fill: '#e0f2fe' }, svg);
    svgEl('circle', { cx: 21.5, cy: 14.5, r: 1.5, fill: '#bae6fd' }, svg);
    // Auto-Silhouette
    svgEl('path', { d: 'M12.5 24 L14.2 19.5 H21.8 L23.5 24 Z', fill: '#ef4444' }, svg);
    svgEl('rect', { x: 11.2, y: 23, width: 13.6, height: 5, rx: 1.8, fill: '#ef4444' }, svg);
    svgEl('rect', { x: 14.6, y: 20.6, width: 6.8, height: 2.5, rx: 0.7, fill: '#bae6fd' }, svg);
    svgEl('circle', { cx: 14.2, cy: 28.5, r: 2, fill: '#0f172a' }, svg);
    svgEl('circle', { cx: 21.8, cy: 28.5, r: 2, fill: '#0f172a' }, svg);
  }
  return svg;
}

function renderCategoryBar() {
  el.categoryBar.textContent = '';
  const labels = {
    mix: 'Alle',
    waschmaschine: 'Waschmaschinen',
    glocken: 'Glocken',
    waschanlage: 'Waschanlagen',
  };
  const ordered = [
    ...CATEGORIES.filter((c) => c.id === 'mix'),
    ...CATEGORIES.filter((c) => c.id !== 'mix'),
  ];
  for (const cat of ordered) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn${state.category === cat.id ? ' active' : ''}`;
    btn.setAttribute('aria-label', labels[cat.id] || cat.label);
    btn.setAttribute('aria-pressed', String(state.category === cat.id));
    btn.title = labels[cat.id] || cat.label;
    btn.appendChild(buildCategoryIcon(cat.id));
    btn.addEventListener('click', () => selectCategory(cat.id));
    el.categoryBar.appendChild(btn);
  }
  const gamesHubBtn = document.createElement('button');
  gamesHubBtn.type = 'button';
  gamesHubBtn.className = 'cat-btn';
  gamesHubBtn.id = 'btn-games-hub';
  gamesHubBtn.setAttribute('aria-label', 'Spiele');
  gamesHubBtn.title = 'Spiele';
  gamesHubBtn.appendChild(buildGameIcon());
  gamesHubBtn.addEventListener('click', () => openGamesHub());
  el.categoryBar.appendChild(gamesHubBtn);

  const albumBtn = document.createElement('button');
  albumBtn.type = 'button';
  albumBtn.className = 'cat-btn';
  albumBtn.id = 'btn-album';
  albumBtn.setAttribute('aria-label', 'Fotos und Videos');
  albumBtn.title = 'Fotos und Videos';
  albumBtn.appendChild(buildAlbumIcon());
  albumBtn.addEventListener('click', () => albumOverlay.open());
  el.categoryBar.appendChild(albumBtn);
}

function buildAlbumIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 36 36', class: 'cat-svg', 'aria-hidden': 'true' });
  svgEl('rect', { x: 4, y: 6, width: 28, height: 24, rx: 5, fill: '#0284c7', stroke: '#bae6fd', 'stroke-width': 1.8 }, svg);
  svgEl('circle', { cx: 12.5, cy: 13.5, r: 3.1, fill: '#fde047' }, svg);
  svgEl('path', { d: 'M6.5 26.5 L13.5 18.5 L18.5 23.5 L23 18.8 L29.5 26.5 Z', fill: '#e0f2fe' }, svg);
  svgEl('circle', { cx: 26, cy: 12.5, r: 4.5, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 1.4 }, svg);
  svgEl('path', { d: 'M24.6 10.2 L28.4 12.5 L24.6 14.8 Z', fill: '#ffffff' }, svg);
  return svg;
}

function buildGameIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 36 36', class: 'cat-svg', 'aria-hidden': 'true' });
  // Spiele-Controller mit Seifenblasen
  svgEl('path', { d: 'M10 13 H26 C31 13 34 19 34 25 C34 31 29.5 32 26.5 28.5 L24.5 26 H11.5 L9.5 28.5 C6.5 32 2 31 2 25 C2 19 5 13 10 13 Z', fill: '#a78bfa' }, svg);
  svgEl('rect', { x: 8.6, y: 16.5, width: 3, height: 9, rx: 1, fill: '#ffffff' }, svg);
  svgEl('rect', { x: 5.6, y: 19.5, width: 9, height: 3, rx: 1, fill: '#ffffff' }, svg);
  svgEl('circle', { cx: 25, cy: 18.5, r: 2.1, fill: '#facc15' }, svg);
  svgEl('circle', { cx: 28.2, cy: 22.6, r: 2.1, fill: '#4ade80' }, svg);
  svgEl('circle', { cx: 16, cy: 8, r: 3, fill: '#bae6fd' }, svg);
  svgEl('circle', { cx: 22.5, cy: 5.5, r: 2.2, fill: '#e0f2fe' }, svg);
  return svg;
}

function renderPreviewMeta(container, clip) {
  container.textContent = '';
  if (!clip) return;
  const row = document.createElement('div');
  row.className = 'channel-row';
  const avatar = document.createElement('div');
  avatar.className = 'clip-avatar';
  avatar.style.backgroundColor = getAvatarColor(clip.author);
  avatar.textContent = getAvatarChar(clip.author);
  const author = document.createElement('div');
  author.className = 'clip-author';
  author.textContent = formatHandle(clip.author);
  const sub = document.createElement('div');
  const isSub = state.subscribedAuthors.includes(clip.author || '');
  sub.className = `subscribe-btn${isSub ? ' subscribed' : ''}`;
  sub.textContent = isSub ? 'Abonniert' : 'Abonnieren';
  row.append(avatar, author, sub);
  const title = document.createElement('div');
  title.className = 'clip-title';
  title.textContent = clip.title || 'Kurzvideo';
  container.append(row, title);
}

function setThumbBackground(node, clip) {
  if (!clip) {
    node.style.backgroundImage = 'none';
    return;
  }
  node.style.backgroundImage = `url("https://i.ytimg.com/vi/${encodeURIComponent(clip.id)}/hqdefault.jpg")`;
}

function updateAdjacentCards() {
  const len = activePlaylist.length;
  if (!len) {
    setThumbBackground(el.thumbPrev, null);
    setThumbBackground(el.thumbCurr, null);
    setThumbBackground(el.thumbNext, null);
    renderPreviewMeta(el.metaPrev, null);
    renderPreviewMeta(el.metaNext, null);
    return;
  }
  const prevClip = activePlaylist[(currentIndex - 1 + len) % len];
  const currClip = activePlaylist[currentIndex % len];
  const nextClip = activePlaylist[(currentIndex + 1) % len];
  setThumbBackground(el.thumbPrev, prevClip);
  setThumbBackground(el.thumbCurr, currClip);
  setThumbBackground(el.thumbNext, nextClip);
  renderPreviewMeta(el.metaPrev, prevClip);
  renderPreviewMeta(el.metaNext, nextClip);
}

function updateLikeUI(clip) {
  const liked = Boolean(clip && state.likedIds.includes(clip.id));
  el.btnLike.classList.toggle('liked', liked);
  el.btnLike.setAttribute('aria-pressed', String(liked));
  el.likeLabel.textContent = clip ? getFakeLikeCount(clip.id, liked) : 'Gefällt mir';
}

function updateSubscribeUI(clip) {
  if (!el.btnSubscribe) return;
  const key = clip?.author || '';
  const isSub = Boolean(key && state.subscribedAuthors.includes(key));
  el.btnSubscribe.classList.toggle('subscribed', isSub);
  el.btnSubscribe.setAttribute('aria-pressed', String(isSub));
  el.btnSubscribe.textContent = isSub ? 'Abonniert' : 'Abonnieren';
}

function updateMetaUI(clip) {
  if (!clip) {
    el.clipAvatar.textContent = 'S';
    el.clipAvatar.style.backgroundColor = '#3b82f6';
    el.clipTitle.textContent = 'Keine Videos in dieser Kategorie';
    el.clipAuthor.textContent = '@shorts';
    el.soundThumb.style.backgroundImage = 'none';
    updateLikeUI(null);
    updateSubscribeUI(null);
    updateAdjacentCards();
    return;
  }
  el.clipAvatar.textContent = getAvatarChar(clip.author);
  el.clipAvatar.style.backgroundColor = getAvatarColor(clip.author);
  el.clipAuthor.textContent = formatHandle(clip.author);
  el.clipTitle.textContent = clip.title || 'Kurzvideo';
  setThumbBackground(el.soundThumb, clip);
  updateLikeUI(clip);
  updateSubscribeUI(clip);
  updateAdjacentCards();
}

function setFeedbackIcon(kind) {
  el.feedbackSvgPause.classList.toggle('hidden', kind !== 'pause');
  el.feedbackSvgPlay.classList.toggle('hidden', kind !== 'play');
  el.feedbackSvgReplay.classList.toggle('hidden', kind !== 'replay');
}

function clearPausedHint() {
  clearTimeout(feedbackTimer);
  el.centerFeedback.classList.remove('paused-hint', 'visible');
}

function showFeedback(kind, persistPausedHint = false) {
  setFeedbackIcon(kind);
  el.centerFeedback.classList.remove('paused-hint');
  el.centerFeedback.classList.add('visible');
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    if (persistPausedHint && isPausedByUser && started) {
      setFeedbackIcon('play');
      el.centerFeedback.classList.remove('visible');
      el.centerFeedback.classList.add('paused-hint');
    } else {
      el.centerFeedback.classList.remove('visible');
    }
  }, 460);
}

function showToast(msg) {
  el.statusToast.textContent = msg;
  el.statusToast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.statusToast.classList.add('hidden'), 1800);
}

function updateMuteUI() {
  el.muteSvgOn.classList.toggle('hidden', isMuted);
  el.muteSvgOff.classList.toggle('hidden', !isMuted);
  el.muteLabel.textContent = isMuted ? 'Stumm' : 'Ton';
  el.btnMute.setAttribute('aria-label', isMuted ? 'Ton einschalten' : 'Ton ausschalten');
}

function setStatusBox(node, msg, isError = false) {
  node.textContent = msg;
  node.classList.remove('hidden');
  node.classList.toggle('error', isError);
}

function loadYouTubeApi() {
  if (ytApiRequested) return;
  ytApiRequested = true;
  if (window.YT && typeof window.YT.Player === 'function') {
    initPlayer();
    return;
  }
  window.onYouTubeIframeAPIReady = () => initPlayer();
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  tag.onerror = () => {
    ytApiRequested = false;
    tag.remove();
    showEmptyState('YouTube konnte nicht geladen werden', 'Bitte prüfe die Internetverbindung.');
  };
  document.head.appendChild(tag);
}

function initPlayer() {
  if (player || !window.YT || typeof window.YT.Player !== 'function') return;
  const firstClip = getCurrentClip();
  loadedVideoId = firstClip ? firstClip.id : null;
  player = new window.YT.Player('yt-player', {
    host: 'https://www.youtube-nocookie.com',
    videoId: firstClip ? firstClip.id : '',
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      origin: window.location.origin,
      start: firstClip?.startSeconds || undefined,
      end: firstClip?.endSeconds || undefined,
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError,
    },
  });
}

function onPlayerReady() {
  playerReady = true;
  const clip = getCurrentClip();
  if (clip && started) {
    // Nutzer hat getippt, bevor der Player bereit war: stumm starten (Autoplay-sicher auf Android Chrome)
    isMuted = true;
    updateMuteUI();
    try {
      player.mute();
      if (loadedVideoId === clip.id) {
        updateMetaUI(clip);
        el.emptyOverlay.classList.add('hidden');
        el.progressFill.style.width = '0%';
        isPausedByUser = false;
        player.playVideo();
      } else {
        playClip(clip);
      }
      showToast('Tippe rechts auf Ton zum Einschalten');
    } catch {
      playClip(clip);
    }
  }
  startProgressLoop();
}

function revealPlayerFrame() {
  clearTimeout(loadingFallbackTimer);
  el.ytFrameWrap.classList.remove('is-loading');
}

function maskPlayerWhileLoading() {
  el.ytFrameWrap.classList.add('is-loading');
  clearTimeout(loadingFallbackTimer);
  loadingFallbackTimer = setTimeout(revealPlayerFrame, 900);
}

function onPlayerStateChange(event) {
  const YTState = window.YT?.PlayerState;
  if (!YTState) return;
  if (event.data === YTState.PLAYING && isAnyGameOpen()) {
    // Läuft das Video erst nach dem Öffnen des Spiels an: sofort wieder anhalten
    revealPlayerFrame();
    pausePlayerSafely();
    return;
  }
  if (event.data === YTState.PLAYING) {
    consecutiveErrors = 0;
    isPausedByUser = false;
    clearPausedHint();
    el.emptyOverlay.classList.add('hidden');
    revealPlayerFrame();
  } else if (event.data === YTState.ENDED) {
    // Sofort zurückspringen, bevor YouTube „Ähnliche Videos“ anzeigt
    restartCurrentClip();
  }
}

function onPlayerError() {
  const clip = getCurrentClip();
  if (!started || !activePlaylist.length) return;
  consecutiveErrors += 1;
  if (consecutiveErrors >= activePlaylist.length) {
    showEmptyState(
      'Gerade kein Video erreichbar',
      'Prüfe bitte WLAN/Internet oder füge im Elternbereich andere Videos hinzu.'
    );
    return;
  }
  showToast('Nächstes Video …');
  currentIndex = (currentIndex + 1) % activePlaylist.length;
  if (clip) {
    playClip(getCurrentClip());
  }
}

function playClip(clip) {
  if (!clip) {
    showEmptyState('Keine Videos sichtbar', 'Bitte aktiviere im Elternbereich mindestens ein Video.');
    return;
  }
  el.emptyOverlay.classList.add('hidden');
  el.progressFill.style.width = '0%';
  updateMetaUI(clip);
  isPausedByUser = false;
  clearPausedHint();

  if (!playerReady || !player) return;

  if (loadedVideoId !== clip.id) {
    maskPlayerWhileLoading();
  }
  loadedVideoId = clip.id;
  const opts = { videoId: clip.id };
  if (Number.isFinite(clip.startSeconds) && clip.startSeconds > 0) {
    opts.startSeconds = clip.startSeconds;
  }
  if (Number.isFinite(clip.endSeconds) && clip.endSeconds > (clip.startSeconds || 0)) {
    opts.endSeconds = clip.endSeconds;
  }
  try {
    player.setVolume(clampVolume(clip.volume, 80));
    if (isMuted) {
      player.mute();
    } else {
      player.unMute();
    }
    player.loadVideoById(opts);
  } catch {
    onPlayerError();
  }
}

function restartCurrentClip() {
  const clip = getCurrentClip();
  if (!clip || !playerReady || !player) return;
  const startSec = Number.isFinite(clip.startSeconds) && clip.startSeconds > 0 ? clip.startSeconds : 0;
  try {
    clearPausedHint();
    player.seekTo(startSec, true);
    player.playVideo();
  } catch {
    playClip(clip);
  }
}

function pausePlayerSafely() {
  if (!playerReady || !player) return;
  try {
    player.pauseVideo();
  } catch {
    // ignorieren
  }
}

function startProgressLoop() {
  clearInterval(progressTimer);
  progressTimer = setInterval(() => {
    if (!started || !playerReady || !player) return;
    const YTState = window.YT?.PlayerState;
    let stateCode = -1;
    try {
      stateCode = player.getPlayerState();
    } catch {
      return;
    }
    if (!YTState || stateCode !== YTState.PLAYING) return;

    const clip = getCurrentClip();
    if (!clip) return;

    const current = Number(player.getCurrentTime?.() || 0);
    const total = Number(player.getDuration?.() || 0) || Number(clip.duration || 0);
    const startSec = Number.isFinite(clip.startSeconds) && clip.startSeconds > 0 ? clip.startSeconds : 0;
    const effectiveEnd =
      Number.isFinite(clip.endSeconds) && clip.endSeconds > startSec
        ? total > 0
          ? Math.min(total, clip.endSeconds)
          : clip.endSeconds
        : total;

    if (effectiveEnd > startSec + 2) {
      const pct = Math.max(0, Math.min(100, ((current - startSec) / (effectiveEnd - startSec)) * 100));
      el.progressFill.style.width = `${pct.toFixed(1)}%`;

      // Anti-Vorschlag-Auto-Loop: 0,6 s vor Ende zurückspringen
      if (current >= effectiveEnd - 0.6) {
        restartCurrentClip();
      }
    }
  }, 250);
}

function showEmptyState(title, text) {
  el.emptyTitle.textContent = title;
  el.emptyText.textContent = text;
  el.emptyOverlay.classList.remove('hidden');
}

function cancelPendingSlide() {
  clearTimeout(slideTimer);
  slideTimer = null;
  isSliding = false;
  isDragging = false;
  touchStartY = null;
  el.stage.classList.remove('is-dragging');
  el.feedTrack.style.transition = 'none';
  el.feedTrack.style.transform = 'translate3d(0, 0, 0)';
}

function selectCategory(categoryId) {
  cancelPendingSlide();
  clearPausedHint();
  if (state.category === categoryId) {
    if (started) restartCurrentClip();
    return;
  }
  state.category = categoryId;
  saveState();
  renderCategoryBar();
  rebuildPlaylist(true, { shuffle: true });
  consecutiveErrors = 0;

  if (!started) {
    updateMetaUI(getCurrentClip());
    return;
  }
  playClip(getCurrentClip());
}

function snapBackTrack() {
  el.feedTrack.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
  el.feedTrack.style.transform = 'translate3d(0, 0, 0)';
  el.stage.classList.remove('is-dragging');
}

function animateSlide(dir) {
  if (!started || isSliding || !activePlaylist.length) return;

  isSliding = true;
  clearPausedHint();
  el.stage.classList.remove('is-dragging');
  clearTimeout(slideTimer);
  el.feedTrack.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
  el.feedTrack.style.transform = `translate3d(0, ${dir > 0 ? '-100%' : '100%'}, 0)`;

  slideTimer = setTimeout(() => {
    el.feedTrack.style.transition = 'none';
    const len = activePlaylist.length;
    if (dir > 0) {
      currentIndex = (currentIndex + 1) % len;
    } else {
      currentIndex = (currentIndex - 1 + len) % len;
    }
    maskPlayerWhileLoading();
    updateAdjacentCards();
    el.feedTrack.style.transform = 'translate3d(0, 0, 0)';
    // Reflow erzwingen, damit der nächste Slide sauber bei 0 startet
    void el.feedTrack.offsetHeight;
    playClip(getCurrentClip());
    isSliding = false;
  }, 245);
}

function goNext() {
  animateSlide(1);
}

function goPrev() {
  animateSlide(-1);
}

function togglePlayPause() {
  if (!started || !playerReady || !player) return;
  const YTState = window.YT?.PlayerState;
  try {
    const code = player.getPlayerState();
    if (YTState && code === YTState.PLAYING) {
      player.pauseVideo();
      isPausedByUser = true;
      showFeedback('pause', true);
    } else {
      player.playVideo();
      isPausedByUser = false;
      clearPausedHint();
      showFeedback('play');
    }
  } catch {
    // ignorieren
  }
}

function toggleMute() {
  isMuted = !isMuted;
  updateMuteUI();
  albumOverlay.syncMute();
  if (!playerReady || !player) return;
  try {
    if (isMuted) {
      player.mute();
    } else {
      player.unMute();
      const clip = getCurrentClip();
      player.setVolume(clampVolume(clip?.volume, 80));
    }
  } catch {
    // ignorieren
  }
}

/* Rechen-Schranke */
function openGate() {
  const a = 3 + Math.floor(Math.random() * 6);
  const b = 3 + Math.floor(Math.random() * 6);
  currentGateAnswer = a * b;
  el.gateQuestion.textContent = `Wie viel ist ${a} × ${b}?`;
  el.gateInput.value = '';
  el.gateError.classList.add('hidden');
  pausePlayerSafely();
  el.gateOverlay.classList.remove('hidden');
  setTimeout(() => el.gateInput.focus(), 50);
}

function closeGate(resumeVideo = true) {
  el.gateOverlay.classList.add('hidden');
  if (tryApplyPendingUpdate()) return;
  if (resumeVideo && started && !isPausedByUser && playerReady && player) {
    try {
      player.playVideo();
    } catch {
      // ignorieren
    }
  }
}

/* Hold-to-unlock auf Schloss */
function resetHoldRing() {
  clearTimeout(holdTimer);
  cancelAnimationFrame(holdRaf);
  holdTimer = null;
  holdRaf = null;
  el.holdRingFg.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
}

function startHold(event) {
  event.preventDefault();
  resetHoldRing();
  holdStart = performance.now();

  const tick = (now) => {
    const progress = Math.min(1, (now - holdStart) / HOLD_DURATION_MS);
    el.holdRingFg.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progress));
    if (progress < 1) {
      holdRaf = requestAnimationFrame(tick);
    }
  };
  holdRaf = requestAnimationFrame(tick);

  holdTimer = setTimeout(() => {
    resetHoldRing();
    openGate();
  }, HOLD_DURATION_MS);
}

/* Elternbereich */
function openParentModal() {
  clipIdBeforeParent = getCurrentClip()?.id || null;
  pausePlayerSafely();
  resetAlbumClearConfirm();
  resetDiagClearConfirm();
  renderManageList();
  refreshExportText();
  refreshDiagPanel();
  const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  if (activeTab === 'album') {
    renderAlbumManageTab();
  }
  el.parentModal.classList.remove('hidden');
}

function closeParentModal() {
  albumManageRenderSeq += 1;
  resetAlbumClearConfirm();
  resetDiagClearConfirm();
  revokeParentAlbumUrls();
  el.parentModal.classList.add('hidden');
  if (tryApplyPendingUpdate()) return;
  rebuildPlaylist(false);
  const clip = getCurrentClip();
  if (!started) {
    updateMetaUI(clip);
    return;
  }
  if (clip && clip.id === clipIdBeforeParent && playerReady && player) {
    updateMetaUI(clip);
    if (!isPausedByUser) {
      try {
        player.setVolume(clampVolume(clip.volume, 80));
        if (!isMuted) player.unMute();
        player.playVideo();
      } catch {
        playClip(clip);
      }
    }
    return;
  }
  playClip(clip);
}

function switchTab(tabName) {
  for (const btn of document.querySelectorAll('.tab-btn')) {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  }
  document.getElementById('tab-add').classList.toggle('hidden', tabName !== 'add');
  document.getElementById('tab-list').classList.toggle('hidden', tabName !== 'list');
  document.getElementById('tab-album').classList.toggle('hidden', tabName !== 'album');
  document.getElementById('tab-settings').classList.toggle('hidden', tabName !== 'settings');

  if (tabName === 'list') renderManageList();
  if (tabName === 'album') {
    resetAlbumClearConfirm();
    renderAlbumManageTab();
  } else {
    albumManageRenderSeq += 1;
    revokeParentAlbumUrls();
  }
  if (tabName === 'settings') {
    refreshExportText();
    refreshDiagPanel();
  } else {
    resetDiagClearConfirm();
  }
}

let diagClearConfirmArmed = false;
let diagClearConfirmTimer = null;

function resetDiagClearConfirm() {
  diagClearConfirmArmed = false;
  clearTimeout(diagClearConfirmTimer);
  diagClearConfirmTimer = null;
  if (el.btnClearDiag) {
    el.btnClearDiag.textContent = 'Protokoll leeren';
  }
}

function refreshDiagPanel() {
  if (el.diagSummary) {
    el.diagSummary.textContent = diagnostics.getSummary();
  }
  if (el.diagExport) {
    el.diagExport.value = JSON.stringify(diagnostics.buildReport(), null, 2);
  }
}

function refreshExportText() {
  el.backupExport.value = JSON.stringify(state, null, 2);
}

function renderManageList() {
  const filter = el.manageFilter.value;
  const hiddenSet = new Set(state.hiddenIds);
  const fullList = getAllClips();
  const all = fullList.filter((c) => filter === 'all' || c.category === filter);

  el.manageList.textContent = '';

  const counts = { waschmaschine: 0, glocken: 0, waschanlage: 0 };
  for (const clip of fullList) {
    if (clip.category in counts) counts[clip.category] += 1;
  }
  const summary = document.createElement('div');
  summary.className = 'manage-sub';
  summary.style.marginBottom = '4px';
  summary.textContent = `${fullList.length} Videos gesamt (${counts.waschmaschine} Waschmaschinen · ${counts.glocken} Glocken · ${counts.waschanlage} Waschanlagen)`;
  el.manageList.appendChild(summary);

  if (!all.length) {
    const empty = document.createElement('p');
    empty.className = 'overlay-text';
    empty.textContent = 'Keine Clips in dieser Auswahl.';
    el.manageList.appendChild(empty);
    return;
  }

  for (const clip of all) {
    const isHidden = hiddenSet.has(clip.id);
    const cat = CATEGORY_MAP[clip.category] || { label: clip.category };

    const card = document.createElement('div');
    card.className = `manage-item${isHidden ? ' is-hidden' : ''}`;

    const top = document.createElement('div');
    top.className = 'manage-top';

    const img = document.createElement('img');
    img.className = 'manage-thumb';
    img.loading = 'lazy';
    img.alt = clip.title || clip.id;
    img.src = `https://i.ytimg.com/vi/${encodeURIComponent(clip.id)}/default.jpg`;

    const meta = document.createElement('div');
    meta.className = 'manage-meta';

    const title = document.createElement('div');
    title.className = 'manage-title';
    title.textContent = clip.title;

    const sub = document.createElement('div');
    sub.className = 'manage-sub';
    sub.textContent = `${cat.label} · ${clip.author || 'YouTube'} · ${clip.id}${clip.isCustom ? ' · Eigen' : ''}`;

    meta.append(title, sub);
    top.append(img, meta);

    const actions = document.createElement('div');
    actions.className = 'manage-actions';

    const volWrap = document.createElement('label');
    volWrap.className = 'manage-vol';
    const volText = document.createElement('span');
    volText.textContent = `${clip.volume}%`;
    const volSlider = document.createElement('input');
    volSlider.type = 'range';
    volSlider.min = '30';
    volSlider.max = '100';
    volSlider.step = '5';
    volSlider.value = String(clip.volume);
    volSlider.setAttribute('aria-label', `Lautstärke für ${clip.title}`);
    volSlider.addEventListener('input', () => {
      const val = clampVolume(volSlider.value, 80);
      volText.textContent = `${val}%`;
      state.volumeOverrides[clip.id] = val;
      saveState();
    });
    const volIcon = svgEl('svg', { viewBox: '0 0 24 24', class: 'manage-vol-svg', 'aria-hidden': 'true' });
    svgEl('path', {
      fill: 'currentColor',
      d: 'M3 9v6h4l5 5V4L7 9H3Zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02Z',
    }, volIcon);
    volWrap.append(volIcon, volSlider, volText);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-ghost';
    toggleBtn.textContent = isHidden ? 'Einblenden' : 'Ausblenden';
    toggleBtn.addEventListener('click', () => {
      if (hiddenSet.has(clip.id)) {
        state.hiddenIds = state.hiddenIds.filter((id) => id !== clip.id);
      } else {
        state.hiddenIds.push(clip.id);
      }
      saveState();
      renderManageList();
      refreshExportText();
    });

    actions.append(volWrap, toggleBtn);

    if (clip.isCustom) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger';
      delBtn.textContent = 'Löschen';
      delBtn.addEventListener('click', () => {
        state.customClips = state.customClips.filter((c) => c.id !== clip.id);
        state.hiddenIds = state.hiddenIds.filter((id) => id !== clip.id);
        delete state.volumeOverrides[clip.id];
        saveState();
        renderManageList();
        refreshExportText();
      });
      actions.appendChild(delBtn);
    }

    card.append(top, actions);
    el.manageList.appendChild(card);
  }
}

async function handleAddClip(event) {
  event.preventDefault();
  el.addStatus.classList.add('hidden');
  const videoId = extractYouTubeId(el.addUrl.value);
  if (!videoId) {
    setStatusBox(el.addStatus, 'Bitte einen gültigen YouTube-Link oder eine 11-stellige ID eingeben.', true);
    return;
  }

  const existing = getAllClips().find((c) => c.id === videoId);
  if (existing) {
    setStatusBox(el.addStatus, `Dieses Video ist bereits vorhanden („${existing.title}“).`, true);
    return;
  }

  el.btnAddSubmit.disabled = true;
  el.btnAddSubmit.textContent = 'Prüfe Video …';

  let fetchedTitle = '';
  let fetchedAuthor = 'YouTube';
  let oembedOk = false;

  try {
    const resp = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`
    );
    if (resp.ok) {
      const data = await resp.json();
      fetchedTitle = data.title || '';
      fetchedAuthor = data.author_name || 'YouTube';
      oembedOk = true;
    }
  } catch {
    // Offline oder CORS-Block: eigenen Titel oder Fallback nutzen
  }

  const manualTitle = stripEmojis(el.addTitle.value);
  if (!oembedOk && !manualTitle) {
    el.btnAddSubmit.disabled = false;
    el.btnAddSubmit.textContent = 'Prüfen & hinzufügen';
    setStatusBox(
      el.addStatus,
      'Video konnte live nicht geprüft werden. Gib bitte einen eigenen Titel ein oder prüfe das Internet.',
      true
    );
    return;
  }

  const startRaw = el.addStart.value.trim();
  const endRaw = el.addEnd.value.trim();
  const startSeconds = startRaw !== '' ? Math.max(0, Number(startRaw)) : undefined;
  const endSeconds = endRaw !== '' ? Number(endRaw) : undefined;
  if (endSeconds !== undefined && (!Number.isFinite(endSeconds) || endSeconds <= 0 || endSeconds <= (startSeconds || 0))) {
    el.btnAddSubmit.disabled = false;
    el.btnAddSubmit.textContent = 'Prüfen & hinzufügen';
    setStatusBox(el.addStatus, 'Die End-Sekunde muss größer als 0 und größer als die Start-Sekunde sein.', true);
    return;
  }

  const newClip = {
    id: videoId,
    category: el.addCategory.value,
    title: manualTitle || stripEmojis(fetchedTitle) || `Video ${videoId}`,
    author: stripEmojis(fetchedAuthor) || 'YouTube',
    volume: clampVolume(el.addVolume.value, 80),
  };
  if (startSeconds !== undefined && Number.isFinite(startSeconds)) {
    newClip.startSeconds = startSeconds;
  }
  if (endSeconds !== undefined && Number.isFinite(endSeconds)) {
    newClip.endSeconds = endSeconds;
  }

  state.customClips.unshift(newClip);
  saveState();
  el.addUrl.value = '';
  el.addTitle.value = '';
  el.addStart.value = '';
  el.addEnd.value = '';
  el.btnAddSubmit.disabled = false;
  el.btnAddSubmit.textContent = 'Prüfen & hinzufügen';
  setStatusBox(
    el.addStatus,
    oembedOk
      ? `Hinzugefügt: „${newClip.title}“ (${newClip.author})`
      : `Ohne Live-Prüfung hinzugefügt: „${newClip.title}“`
  );
  refreshExportText();
}

/* Album-Verwaltung im Elternbereich */
const albumStore = createAlbumStore();
let parentAlbumUrls = [];
let albumManageRenderSeq = 0;
let albumClearConfirmArmed = false;
let albumClearConfirmTimer = null;

function revokeParentAlbumUrls() {
  for (const url of parentAlbumUrls) {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // ignorieren
    }
  }
  parentAlbumUrls = [];
}

function resetAlbumClearConfirm() {
  albumClearConfirmArmed = false;
  clearTimeout(albumClearConfirmTimer);
  albumClearConfirmTimer = null;
  if (el.btnAlbumClear) {
    el.btnAlbumClear.textContent = 'Alle löschen';
  }
}

async function renderAlbumManageTab() {
  const seq = ++albumManageRenderSeq;
  revokeParentAlbumUrls();
  let items = [];
  let storageError = false;
  try {
    items = await albumStore.listItems();
  } catch {
    storageError = true;
    items = [];
  }

  const summary = summarizeAlbumItems(items);
  const estimate = storageError ? null : await albumStore.getStorageEstimate();
  const persisted = storageError ? null : await albumStore.isPersisted();
  if (seq !== albumManageRenderSeq || el.parentModal.classList.contains('hidden')) {
    return;
  }
  let infoText = `${summary.photos} ${summary.photos === 1 ? 'Foto' : 'Fotos'} · ${summary.videos} ${summary.videos === 1 ? 'Video' : 'Videos'} · ${formatBytes(summary.totalBytes)}`;
  if (estimate && estimate.quota > 0) {
    infoText += ` (frei ca. ${formatBytes(Math.max(0, estimate.quota - estimate.usage))})`;
  }
  if (summary.total > 0 && persisted !== null) {
    infoText += persisted ? ' · geschützt' : ' · temporär';
  }
  if (storageError) {
    infoText = 'Lokaler Speicher ist in diesem Browser nicht verfügbar.';
  }
  el.albumStorageInfo.textContent = infoText;
  el.btnAlbumClear.disabled = summary.total === 0;

  const filter = el.albumManageFilter.value;
  const visible = items.filter((it) => filter === 'all' || it.kind === filter);
  el.albumManageList.textContent = '';

  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'overlay-text';
    empty.textContent = storageError
      ? 'Keine Medien lesbar.'
      : summary.total === 0
        ? 'Noch keine Fotos oder Videos gespeichert.'
        : 'Keine Medien in dieser Auswahl.';
    el.albumManageList.appendChild(empty);
    return;
  }

  for (const item of visible) {
    const row = document.createElement('div');
    row.className = 'album-manage-item';

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'album-manage-thumb-wrap';
    const thumbBlob = item.thumbBlob || (item.kind === 'image' ? item.blob : null);
    if (thumbBlob) {
      const url = URL.createObjectURL(thumbBlob);
      parentAlbumUrls.push(url);
      const img = document.createElement('img');
      img.className = 'album-manage-thumb';
      img.loading = 'lazy';
      img.alt = item.name || '';
      img.src = url;
      thumbWrap.appendChild(img);
    } else {
      const icon = svgEl('svg', { viewBox: '0 0 24 24', class: 'album-manage-thumb-svg', 'aria-hidden': 'true' });
      svgEl('rect', { x: 3, y: 5, width: 18, height: 14, rx: 3, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8 }, icon);
      svgEl('path', { d: 'M10 8.5l6 3.5-6 3.5v-7z', fill: 'currentColor' }, icon);
      thumbWrap.appendChild(icon);
    }

    const meta = document.createElement('div');
    meta.className = 'album-manage-meta';
    const title = document.createElement('div');
    title.className = 'album-manage-title';
    title.textContent = item.name || (item.kind === 'video' ? 'Video' : 'Foto');
    const subParts = [item.kind === 'video' ? 'Video' : 'Foto'];
    const dur = item.kind === 'video' ? formatDuration(item.duration) : '';
    if (dur) subParts.push(dur);
    subParts.push(formatBytes(item.size));
    const sub = document.createElement('div');
    sub.className = 'album-manage-sub';
    sub.textContent = subParts.join(' · ');
    meta.append(title, sub);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger';
    delBtn.textContent = 'Löschen';
    delBtn.setAttribute('aria-label', `${title.textContent} löschen`);
    delBtn.addEventListener('click', async () => {
      try {
        await albumStore.deleteItem(item.id);
        await renderAlbumManageTab();
        setStatusBox(el.albumImportStatus, `Entfernt: „${title.textContent}“`);
      } catch {
        setStatusBox(el.albumImportStatus, 'Löschen fehlgeschlagen.', true);
      }
    });

    row.append(thumbWrap, meta, delBtn);
    el.albumManageList.appendChild(row);
  }
}

async function handleAlbumFilesSelected(event) {
  const files = event.target.files;
  if (!files || !files.length) return;
  resetAlbumClearConfirm();
  el.btnAlbumImport.disabled = true;
  el.btnAlbumImport.textContent = 'Importiere ...';
  setStatusBox(el.albumImportStatus, `Verarbeite 1 von ${files.length} ...`);

  try {
    const result = await albumStore.addFiles(files, ({ current, total }) => {
      setStatusBox(el.albumImportStatus, `Verarbeite ${current} von ${total} ...`);
    });
    const parts = [];
    if (result.added > 0) parts.push(`${result.added} hinzugefügt`);
    if (result.unsupported > 0) {
      parts.push(`${result.unsupported} nicht unterstützt (Format nicht lesbar)`);
    }
    if (result.skipped > 0) parts.push(`${result.skipped} übersprungen`);
    if (result.quotaExceeded) parts.push('Gerätespeicher voll');
    setStatusBox(
      el.albumImportStatus,
      parts.length ? parts.join(' · ') : 'Keine unterstützten Dateien gefunden.',
      result.added === 0 || result.unsupported > 0 || result.quotaExceeded
    );
  } catch {
    setStatusBox(el.albumImportStatus, 'Import fehlgeschlagen. Bitte erneut versuchen.', true);
  } finally {
    el.albumFileInput.value = '';
    el.btnAlbumImport.disabled = false;
    el.btnAlbumImport.textContent = 'Fotos & Videos auswählen';
    await renderAlbumManageTab();
  }
}

/* Spiele-Auswahl & Spiele: Video anhalten und nach dem Schließen weiterlaufen lassen */
let resumeAfterGame = false;
let gamesHubOpen = false;
let ignoringHubBackPop = false;
let switchingBetweenOverlays = false;
const gamesHubOverlay = document.getElementById('games-hub-overlay');

function maybeResumeVideoAfterOverlay() {
  if (switchingBetweenOverlays || isAnyGameOpen()) return;
  if (tryApplyPendingUpdate()) return;
  if (!el.emptyOverlay.classList.contains('hidden')) return;
  if (!resumeAfterGame || !playerReady || !player) return;
  try {
    player.playVideo();
  } catch {
    playClip(getCurrentClip());
  }
}

function isAnyOtherGameOpen(except = null) {
  return (
    (except !== 'hub' && gamesHubOpen) ||
    (except !== 'wash' && washGame.isOpen()) ||
    (except !== 'bell' && bellGame.isOpen()) ||
    (except !== 'carwash' && carwashGame.isOpen()) ||
    (except !== 'kaboomeow' && kaboomeowGame.isOpen()) ||
    (except !== 'album' && albumOverlay.isOpen())
  );
}

function captureResumeBeforeOverlay(opening = null) {
  resumeAfterGame = resolveOverlayResume(resumeAfterGame, {
    anyOtherOpen: isAnyOtherGameOpen(opening),
    started,
    isPausedByUser,
  });
  pausePlayerSafely();
}

function openGamesHub() {
  if (gamesHubOpen) return;
  checkForAppUpdate();
  captureResumeBeforeOverlay('hub');
  gamesHubOpen = true;
  gamesHubOverlay.classList.remove('hidden');
  if (!ignoringHubBackPop && !history.state?.gamesHub) {
    history.pushState({ gamesHub: true }, '');
  }
}

function closeGamesHub({ fromHistory = false, keepPaused = false, replaceHistoryKey = null } = {}) {
  if (!gamesHubOpen) return;
  gamesHubOpen = false;
  gamesHubOverlay.classList.add('hidden');
  if (replaceHistoryKey && history.state?.gamesHub) {
    history.replaceState({ [replaceHistoryKey]: true }, '');
  } else if (!fromHistory && history.state?.gamesHub) {
    ignoringHubBackPop = true;
    history.back();
  }
  if (!keepPaused) {
    maybeResumeVideoAfterOverlay();
  }
}

function closeOtherGames(except) {
  switchingBetweenOverlays = true;
  const keyMap = {
    wash: 'washGame',
    bell: 'bellGame',
    carwash: 'carwashGame',
    kaboomeow: 'kaboomeowGame',
    album: 'albumOverlay',
  };
  if (gamesHubOpen) closeGamesHub({ keepPaused: true, replaceHistoryKey: keyMap[except] || null });
  if (except !== 'wash' && washGame.isOpen()) washGame.close();
  if (except !== 'bell' && bellGame.isOpen()) bellGame.close();
  if (except !== 'carwash' && carwashGame.isOpen()) carwashGame.close();
  if (except !== 'kaboomeow' && kaboomeowGame.isOpen()) kaboomeowGame.close();
  if (except !== 'album' && albumOverlay.isOpen()) albumOverlay.close();
  switchingBetweenOverlays = false;
}

const washGame = createWashGame({
  root: document.getElementById('game-overlay'),
  isMuted: () => isMuted,
  onToggleMute: () => toggleMute(),
  onOpen: () => {
    captureResumeBeforeOverlay('wash');
    closeOtherGames('wash');
  },
  onClose: () => maybeResumeVideoAfterOverlay(),
  diagnostics,
});
const bellGame = createBellGame({
  root: document.getElementById('bell-overlay'),
  isMuted: () => isMuted,
  onToggleMute: () => toggleMute(),
  onOpen: () => {
    captureResumeBeforeOverlay('bell');
    closeOtherGames('bell');
  },
  onClose: () => maybeResumeVideoAfterOverlay(),
  diagnostics,
});
const carwashGame = createCarwashGame({
  root: document.getElementById('carwash-overlay'),
  isMuted: () => isMuted,
  onToggleMute: () => toggleMute(),
  onOpen: () => {
    captureResumeBeforeOverlay('carwash');
    closeOtherGames('carwash');
  },
  onClose: () => maybeResumeVideoAfterOverlay(),
  diagnostics,
});
const kaboomeowGame = createKaboomeowGame({
  root: document.getElementById('kaboomeow-overlay'),
  onOpen: () => {
    captureResumeBeforeOverlay('kaboomeow');
    closeOtherGames('kaboomeow');
  },
  onClose: () => maybeResumeVideoAfterOverlay(),
  diagnostics,
});
getActiveGameId = () => {
  if (washGame.isOpen()) return 'wash';
  if (bellGame.isOpen()) return 'bell';
  if (carwashGame.isOpen()) return 'carwash';
  if (kaboomeowGame.isOpen()) return 'kaboomeow';
  return 'app';
};
const albumOverlay = createAlbumOverlay({
  root: document.getElementById('album-overlay'),
  store: albumStore,
  isMuted: () => isMuted,
  onToggleMute: () => toggleMute(),
  onOpen: () => {
    captureResumeBeforeOverlay('album');
    closeOtherGames('album');
  },
  onClose: () => maybeResumeVideoAfterOverlay(),
});

function isAnyGameOpen() {
  return (
    gamesHubOpen ||
    washGame.isOpen() ||
    bellGame.isOpen() ||
    carwashGame.isOpen() ||
    kaboomeowGame.isOpen() ||
    albumOverlay.isOpen()
  );
}

window.addEventListener('popstate', () => {
  if (ignoringHubBackPop) {
    ignoringHubBackPop = false;
    if (gamesHubOpen && !history.state?.gamesHub) {
      history.pushState({ gamesHub: true }, '');
    }
    return;
  }
  if (gamesHubOpen && !history.state?.gamesHub) {
    closeGamesHub({ fromHistory: true });
  }
});

document.getElementById('hub-close').addEventListener('click', () => closeGamesHub());
document.getElementById('hub-open-wash').addEventListener('click', () => {
  switchingBetweenOverlays = true;
  closeGamesHub({ keepPaused: true, replaceHistoryKey: 'washGame' });
  switchingBetweenOverlays = false;
  washGame.open();
});
document.getElementById('hub-open-bell').addEventListener('click', () => {
  switchingBetweenOverlays = true;
  closeGamesHub({ keepPaused: true, replaceHistoryKey: 'bellGame' });
  switchingBetweenOverlays = false;
  bellGame.open();
});
document.getElementById('hub-open-carwash').addEventListener('click', () => {
  switchingBetweenOverlays = true;
  closeGamesHub({ keepPaused: true, replaceHistoryKey: 'carwashGame' });
  switchingBetweenOverlays = false;
  carwashGame.open();
});
document.getElementById('hub-open-kaboomeow').addEventListener('click', () => {
  switchingBetweenOverlays = true;
  closeGamesHub({ keepPaused: true, replaceHistoryKey: 'kaboomeowGame' });
  switchingBetweenOverlays = false;
  kaboomeowGame.open();
});
document.getElementById('btn-empty-game').addEventListener('click', () => washGame.open());
document.getElementById('btn-empty-bell').addEventListener('click', () => bellGame.open());
document.getElementById('btn-empty-carwash').addEventListener('click', () => carwashGame.open());
document.getElementById('btn-empty-kaboomeow').addEventListener('click', () => kaboomeowGame.open());
document.getElementById('btn-empty-album').addEventListener('click', () => albumOverlay.open());

/* Events verdrahten */
el.btnStart.addEventListener('click', () => {
  started = true;
  el.stage.classList.add('is-started');
  el.startOverlay.classList.add('hidden');
  const clip = getCurrentClip();
  if (playerReady && player && clip) {
    el.emptyOverlay.classList.add('hidden');
    el.progressFill.style.width = '0%';
    updateMetaUI(clip);
    isPausedByUser = false;
    try {
      player.setVolume(clampVolume(clip.volume, 80));
      if (isMuted) {
        player.mute();
      } else {
        player.unMute();
      }
      if (loadedVideoId === clip.id) {
        player.playVideo();
      } else {
        playClip(clip);
      }
    } catch {
      playClip(clip);
    }
  } else {
    loadYouTubeApi();
  }
});

el.btnLike.addEventListener('click', () => {
  const clip = getCurrentClip();
  if (!clip) return;
  if (state.likedIds.includes(clip.id)) {
    state.likedIds = state.likedIds.filter((id) => id !== clip.id);
  } else {
    state.likedIds.push(clip.id);
  }
  saveState();
  updateLikeUI(clip);
});
if (el.btnDislike) {
  el.btnDislike.addEventListener('click', () => {
    if (!started) return;
    goNext();
  });
}
if (el.btnSubscribe) {
  el.btnSubscribe.addEventListener('click', (e) => {
    e.stopPropagation();
    const clip = getCurrentClip();
    const key = clip?.author || '';
    if (!key) return;
    if (state.subscribedAuthors.includes(key)) {
      state.subscribedAuthors = state.subscribedAuthors.filter((a) => a !== key);
    } else {
      state.subscribedAuthors.push(key);
    }
    saveState();
    updateSubscribeUI(clip);
  });
}
el.btnMute.addEventListener('click', toggleMute);
el.btnReplay.addEventListener('click', () => {
  if (!started) return;
  restartCurrentClip();
  showFeedback('replay');
});

el.btnEmptyRetry.addEventListener('click', () => {
  consecutiveErrors = 0;
  el.emptyOverlay.classList.add('hidden');
  if (!playerReady || !player) {
    loadYouTubeApi();
    return;
  }
  playClip(getCurrentClip());
});

// Touch-Gesten: Live-Mitziehen am Finger (wie YouTube Shorts) + Antippen für Pause/Play
el.touchShield.addEventListener(
  'touchstart',
  (e) => {
    if (!started || isSliding || e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchStartTime = performance.now();
    touchMoved = false;
    isDragging = true;
    el.feedTrack.style.transition = 'none';
  },
  { passive: true }
);
el.touchShield.addEventListener(
  'touchmove',
  (e) => {
    if (!isDragging || touchStartY === null || e.touches.length !== 1) return;
    const rawDy = e.touches[0].clientY - touchStartY;
    if (Math.abs(rawDy) > 10) {
      touchMoved = true;
      el.stage.classList.add('is-dragging');
    }
    if (e.cancelable) e.preventDefault();
    el.feedTrack.style.transform = `translate3d(0, ${rawDy}px, 0)`;
  },
  { passive: false }
);
el.touchShield.addEventListener('touchend', (e) => {
  if (!isDragging || touchStartY === null) return;
  lastTouchEndAt = Date.now();
  const endY = e.changedTouches[0]?.clientY ?? touchStartY;
  const dy = endY - touchStartY;
  const dt = Math.max(16, performance.now() - touchStartTime);
  const velocity = Math.abs(dy) / dt;
  const stageHeight = el.stage.clientHeight || window.innerHeight || 700;
  touchStartY = null;
  isDragging = false;

  if (Math.abs(dy) >= stageHeight * 0.18 || (Math.abs(dy) >= 35 && velocity >= 0.35)) {
    animateSlide(dy < 0 ? 1 : -1);
  } else if (Math.abs(dy) < 10 && !touchMoved) {
    snapBackTrack();
    togglePlayPause();
  } else {
    snapBackTrack();
  }
});
el.touchShield.addEventListener('touchcancel', () => {
  if (!isDragging) return;
  touchStartY = null;
  isDragging = false;
  snapBackTrack();
});
el.touchShield.addEventListener('click', (e) => {
  if (e.pointerType === 'touch' || Date.now() - lastTouchEndAt < 450) return;
  togglePlayPause();
});

// Mausrad mit Debounce
el.touchShield.addEventListener(
  'wheel',
  (e) => {
    if (!started || wheelLocked) return;
    if (Math.abs(e.deltaY) < 25) return;
    wheelLocked = true;
    if (e.deltaY > 0) goNext();
    else goPrev();
    setTimeout(() => {
      wheelLocked = false;
    }, 450);
  },
  { passive: true }
);

// Tastatursteuerung
document.addEventListener('keydown', (e) => {
  if (washGame.isOpen()) {
    if (e.key === 'Escape') washGame.close();
    return;
  }
  if (bellGame.isOpen()) {
    if (e.key === 'Escape') bellGame.close();
    return;
  }
  if (carwashGame.isOpen()) {
    if (e.key === 'Escape') carwashGame.close();
    return;
  }
  if (kaboomeowGame.isOpen()) {
    if (e.key === 'Escape') kaboomeowGame.close();
    return;
  }
  if (albumOverlay.isOpen()) {
    albumOverlay.handleKeydown(e);
    return;
  }
  if (gamesHubOpen) {
    if (e.key === 'Escape') closeGamesHub();
    return;
  }
  if (!el.parentModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeParentModal();
    return;
  }
  if (!el.gateOverlay.classList.contains('hidden')) {
    if (e.key === 'Escape') closeGate(true);
    return;
  }
  if (!started) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    goNext();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    goPrev();
  } else if (e.key === ' ') {
    e.preventDefault();
    togglePlayPause();
  }
});

// Schloss gedrückt halten
el.lockBtn.addEventListener('pointerdown', startHold);
el.lockBtn.addEventListener('pointerup', resetHoldRing);
el.lockBtn.addEventListener('pointerleave', resetHoldRing);
el.lockBtn.addEventListener('pointercancel', resetHoldRing);
el.lockBtn.addEventListener('contextmenu', (e) => e.preventDefault());

// Rechen-Schranke
el.gateCancel.addEventListener('click', () => closeGate(true));
el.gateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = Number(el.gateInput.value);
  if (val !== currentGateAnswer) {
    el.gateError.classList.remove('hidden');
    el.gateInput.select();
    return;
  }
  el.gateOverlay.classList.add('hidden');
  openParentModal();
});

// Elternbereich
el.parentClose.addEventListener('click', closeParentModal);
for (const btn of document.querySelectorAll('.tab-btn')) {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
}
el.addVolume.addEventListener('input', () => {
  el.addVolumeVal.textContent = `${el.addVolume.value} %`;
});
el.addForm.addEventListener('submit', handleAddClip);
el.manageFilter.addEventListener('change', renderManageList);
el.btnAlbumImport.addEventListener('click', () => el.albumFileInput.click());
el.albumFileInput.addEventListener('change', handleAlbumFilesSelected);
el.albumManageFilter.addEventListener('change', renderAlbumManageTab);
el.btnAlbumClear.addEventListener('click', async () => {
  if (!albumClearConfirmArmed) {
    albumClearConfirmArmed = true;
    el.btnAlbumClear.textContent = 'Sicher?';
    clearTimeout(albumClearConfirmTimer);
    albumClearConfirmTimer = setTimeout(resetAlbumClearConfirm, 4000);
    return;
  }
  resetAlbumClearConfirm();
  try {
    await albumStore.clearAll();
    await renderAlbumManageTab();
    setStatusBox(el.albumImportStatus, 'Alle Fotos und Videos wurden gelöscht.');
  } catch {
    setStatusBox(el.albumImportStatus, 'Löschen fehlgeschlagen.', true);
  }
});
el.btnRestoreDefaults.addEventListener('click', () => {
  state.hiddenIds = [];
  state.volumeOverrides = {};
  saveState();
  renderManageList();
  refreshExportText();
  showToast('Standardliste wiederhergestellt');
});
el.btnCopyDiag.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(el.diagExport.value);
    setStatusBox(el.diagStatus, 'Diagnose in die Zwischenablage kopiert.');
  } catch {
    el.diagExport.select();
    setStatusBox(el.diagStatus, 'Text markiert – bitte manuell kopieren.');
  }
});
el.btnClearDiag.addEventListener('click', () => {
  if (!diagClearConfirmArmed) {
    diagClearConfirmArmed = true;
    el.btnClearDiag.textContent = 'Sicher?';
    clearTimeout(diagClearConfirmTimer);
    diagClearConfirmTimer = setTimeout(resetDiagClearConfirm, 4000);
    return;
  }
  resetDiagClearConfirm();
  diagnostics.clear();
  refreshDiagPanel();
  setStatusBox(el.diagStatus, 'Diagnose-Protokoll wurde geleert.');
});
el.btnCopyExport.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(el.backupExport.value);
    setStatusBox(el.backupStatus, 'Export in die Zwischenablage kopiert.');
  } catch {
    el.backupExport.select();
    setStatusBox(el.backupStatus, 'Text markiert – bitte manuell kopieren.');
  }
});
el.btnDoImport.addEventListener('click', () => {
  try {
    const imported = JSON.parse(el.backupImport.value);
    if (!imported || typeof imported !== 'object') {
      throw new Error('Ungültiges Format');
    }
    state.customClips = sanitizeCustomClips(imported.customClips);
    if (imported.category && CATEGORY_MAP[imported.category]) {
      state.category = imported.category;
    }
    state.hiddenIds = Array.isArray(imported.hiddenIds) ? imported.hiddenIds : [];
    state.likedIds = Array.isArray(imported.likedIds) ? imported.likedIds : [];
    state.subscribedAuthors = Array.isArray(imported.subscribedAuthors)
      ? imported.subscribedAuthors
      : [];
    state.volumeOverrides =
      imported.volumeOverrides && typeof imported.volumeOverrides === 'object'
        ? imported.volumeOverrides
        : {};
    saveState();
    renderManageList();
    refreshExportText();
    setStatusBox(el.backupStatus, 'Backup erfolgreich importiert.');
  } catch {
    setStatusBox(el.backupStatus, 'Ungültiges JSON-Format. Bitte Export genau prüfen.', true);
  }
});

// Service Worker registrieren (nur für App-Shell) + stiller automatischer Updater
let swReg = null;
let swUpdateReady = false;
let swHadController = Boolean(navigator.serviceWorker?.controller);

function checkForAppUpdate() {
  if (!swReg || navigator.onLine === false) return;
  try {
    swReg.update().catch(() => {});
  } catch {
    // Offline/Dev tolerieren
  }
}

function tryApplyPendingUpdate() {
  let lastReloadAt = 0;
  try {
    lastReloadAt = Number(sessionStorage.getItem(SW_RELOAD_GUARD_KEY) || 0);
  } catch {
    lastReloadAt = 0;
  }
  const canReload = shouldAutoReloadForUpdate({
    updateReady: swUpdateReady,
    hasOverlayOpen: isAnyGameOpen(),
    parentOpen: !el.parentModal.classList.contains('hidden'),
    gateOpen: !el.gateOverlay.classList.contains('hidden'),
    lastReloadAt,
    nowMs: Date.now(),
  });
  if (!canReload) return false;
  swUpdateReady = false;
  try {
    sessionStorage.setItem(SW_RELOAD_GUARD_KEY, String(Date.now()));
  } catch {
    // Optional
  }
  try {
    diagnostics.flushActiveSession();
  } catch {
    // Optional
  }
  window.location.reload();
  return true;
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swHadController) {
      swHadController = true;
      return;
    }
    swUpdateReady = true;
    tryApplyPendingUpdate();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        swReg = reg;
        checkForAppUpdate();
      })
      .catch(() => {
        // Dev/HTTP-Umgebung ohne SW tolerieren
      });
  });

  setInterval(() => {
    if (!document.hidden) checkForAppUpdate();
  }, SW_UPDATE_INTERVAL_MS);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      checkForAppUpdate();
      tryApplyPendingUpdate();
    }
  });

  window.addEventListener('online', () => {
    checkForAppUpdate();
  });
}

// Initialisierung: bei jedem Öffnen frisch gemischt starten
rebuildPlaylist(true, { shuffle: true });
renderCategoryBar();
updateMuteUI();
updateMetaUI(getCurrentClip());
// YouTube-Player schon im Hintergrund vorbereiten, damit der erste Tipp auf „Los geht’s!“ sofort abspielt
loadYouTubeApi();
