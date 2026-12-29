import { CATEGORIES, CATEGORY_MAP, DEFAULT_CLIPS } from './clips.js';
import {
  clampVolume,
  extractYouTubeId,
  filterClipsByCategory,
  shouldTriggerBreak,
} from './logic.js';

const STORAGE_KEY = 'shorts_player_state_v1';
const HOLD_DURATION_MS = 2500;
const RING_CIRCUMFERENCE = 2 * Math.PI * 19;

const DEFAULT_STATE = {
  category: 'mix',
  customClips: [],
  hiddenIds: [],
  likedIds: [],
  volumeOverrides: {},
  settings: {
    roundLimit: 12,
    parentLockForNewRound: true,
  },
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      category: parsed.category || 'mix',
      customClips: Array.isArray(parsed.customClips) ? parsed.customClips : [],
      hiddenIds: Array.isArray(parsed.hiddenIds) ? parsed.hiddenIds : [],
      likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : [],
      volumeOverrides:
        parsed.volumeOverrides && typeof parsed.volumeOverrides === 'object'
          ? parsed.volumeOverrides
          : {},
      settings: {
        roundLimit:
          parsed.settings && Number.isFinite(Number(parsed.settings.roundLimit))
            ? Number(parsed.settings.roundLimit)
            : 12,
        parentLockForNewRound:
          parsed.settings && typeof parsed.settings.parentLockForNewRound === 'boolean'
            ? parsed.settings.parentLockForNewRound
            : true,
      },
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
let started = false;
let isMuted = false;
let isPausedByUser = false;
let isBreakActive = false;
let currentIndex = 0;
let watchedInRound = 0;
let consecutiveErrors = 0;
let activePlaylist = [];
let player = null;
let playerReady = false;
let ytApiRequested = false;
let progressTimer = null;
let feedbackTimer = null;
let toastTimer = null;
let wheelLocked = false;
let currentGatePurpose = 'parent';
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
  statusToast: document.getElementById('status-toast'),
  categoryBar: document.getElementById('category-bar'),
  lockBtn: document.getElementById('lock-btn'),
  holdRingFg: document.getElementById('hold-ring-fg'),
  btnLike: document.getElementById('btn-like'),
  likeLabel: document.getElementById('like-label'),
  btnMute: document.getElementById('btn-mute'),
  muteSvgOn: document.getElementById('mute-svg-on'),
  muteSvgOff: document.getElementById('mute-svg-off'),
  muteLabel: document.getElementById('mute-label'),
  btnReplay: document.getElementById('btn-replay'),
  soundThumb: document.getElementById('sound-thumb'),
  clipAvatar: document.getElementById('clip-avatar'),
  clipTitle: document.getElementById('clip-title'),
  clipAuthor: document.getElementById('clip-author'),
  parentRoundStatus: document.getElementById('parent-round-status'),
  progressFill: document.getElementById('progress-fill'),
  startOverlay: document.getElementById('start-overlay'),
  btnStart: document.getElementById('btn-start'),
  breakOverlay: document.getElementById('break-overlay'),
  breakText: document.getElementById('break-text'),
  btnBreakRestart: document.getElementById('btn-break-restart'),
  btnBreakParent: document.getElementById('btn-break-parent'),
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
  settingRoundLimit: document.getElementById('setting-round-limit'),
  settingParentLock: document.getElementById('setting-parent-lock'),
  btnResetRound: document.getElementById('btn-reset-round'),
  backupExport: document.getElementById('backup-export'),
  btnCopyExport: document.getElementById('btn-copy-export'),
  backupImport: document.getElementById('backup-import'),
  btnDoImport: document.getElementById('btn-do-import'),
  backupStatus: document.getElementById('backup-status'),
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

function renderCategoryBar() {
  el.categoryBar.textContent = '';
  // Kompakte YouTube-Shorts-Filter-Chips, die vollständig ohne Überlappung auf 412px passen
  const chipLabels = {
    mix: 'Alle',
    waschmaschine: '🧺 Maschinen',
    glocken: '🔔 Glocken',
    waschanlage: '🚗 Autos',
  };
  const ordered = [
    ...CATEGORIES.filter((c) => c.id === 'mix'),
    ...CATEGORIES.filter((c) => c.id !== 'mix'),
  ];
  for (const cat of ordered) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-btn${state.category === cat.id ? ' active' : ''}`;
    btn.setAttribute('aria-label', cat.id === 'mix' ? 'Alle' : cat.label);
    btn.setAttribute('aria-pressed', String(state.category === cat.id));
    btn.textContent = chipLabels[cat.id] || cat.label;
    btn.addEventListener('click', () => selectCategory(cat.id));
    el.categoryBar.appendChild(btn);
  }
}

function renderPreviewMeta(container, clip) {
  container.textContent = '';
  if (!clip) return;
  const row = document.createElement('div');
  row.className = 'channel-row';
  const avatar = document.createElement('div');
  avatar.className = 'clip-avatar';
  avatar.textContent = getAvatarChar(clip.author);
  const author = document.createElement('div');
  author.className = 'clip-author';
  author.textContent = formatHandle(clip.author);
  row.append(avatar, author);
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
  el.likeLabel.textContent = liked ? 'Gefällt' : 'Gefällt mir';
}

function updateMetaUI(clip) {
  if (!clip) {
    el.clipAvatar.textContent = 'S';
    el.clipTitle.textContent = 'Keine Videos in dieser Kategorie';
    el.clipAuthor.textContent = '@shorts';
    el.soundThumb.style.backgroundImage = 'none';
    updateLikeUI(null);
    updateAdjacentCards();
    updateRoundPill();
    return;
  }
  el.clipAvatar.textContent = getAvatarChar(clip.author);
  el.clipAuthor.textContent = formatHandle(clip.author);
  el.clipTitle.textContent = clip.title || 'Kurzvideo';
  setThumbBackground(el.soundThumb, clip);
  updateLikeUI(clip);
  updateAdjacentCards();
  updateRoundPill();
}

function updateRoundPill() {
  if (!el.parentRoundStatus) return;
  const limit = state.settings.roundLimit;
  if (limit > 0) {
    el.parentRoundStatus.textContent = `Aktuelle Runde: ${Math.min(watchedInRound, limit)} / ${limit} Clips`;
  } else {
    el.parentRoundStatus.textContent = `Aktuelle Runde: ${watchedInRound} Clips (kein Limit)`;
  }
}

function showFeedback(symbol) {
  el.centerFeedback.textContent = symbol;
  el.centerFeedback.classList.add('visible');
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => el.centerFeedback.classList.remove('visible'), 520);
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
  if (clip && started && !isBreakActive) {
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
      showToast('Tippe auf 🔇 für Ton');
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
  if (event.data === YTState.PLAYING) {
    consecutiveErrors = 0;
    isPausedByUser = false;
    el.emptyOverlay.classList.add('hidden');
    revealPlayerFrame();
  } else if (event.data === YTState.ENDED) {
    // Sofort zurückspringen, bevor YouTube „Ähnliche Videos“ anzeigt
    restartCurrentClip();
  }
}

function onPlayerError() {
  const clip = getCurrentClip();
  if (!started || isBreakActive || !activePlaylist.length) return;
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
    if (!started || isBreakActive || !playerReady || !player) return;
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

function triggerBreakScreen() {
  isBreakActive = true;
  pausePlayerSafely();
  el.breakText.textContent = `Du hast ${state.settings.roundLimit} Clips geschaut. Zeit für eine kleine Pause!`;
  el.btnBreakRestart.classList.toggle('hidden', state.settings.parentLockForNewRound);
  el.breakOverlay.classList.remove('hidden');
}

function resetRoundAndPlay() {
  isBreakActive = false;
  watchedInRound = activePlaylist.length ? 1 : 0;
  el.breakOverlay.classList.add('hidden');
  updateRoundPill();
  playClip(getCurrentClip());
}

function selectCategory(categoryId) {
  if (state.category === categoryId) {
    if (started && !isBreakActive) restartCurrentClip();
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
  if (isBreakActive) {
    showToast('Erst die Pause beenden 🔒');
    return;
  }
  if (shouldTriggerBreak(watchedInRound, state.settings.roundLimit)) {
    triggerBreakScreen();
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
  if (!started || isBreakActive || isSliding || !activePlaylist.length) return;
  if (dir > 0 && shouldTriggerBreak(watchedInRound, state.settings.roundLimit)) {
    snapBackTrack();
    triggerBreakScreen();
    return;
  }

  isSliding = true;
  el.stage.classList.remove('is-dragging');
  clearTimeout(slideTimer);
  el.feedTrack.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
  el.feedTrack.style.transform = `translate3d(0, ${dir > 0 ? '-100%' : '100%'}, 0)`;

  slideTimer = setTimeout(() => {
    el.feedTrack.style.transition = 'none';
    const len = activePlaylist.length;
    if (dir > 0) {
      currentIndex = (currentIndex + 1) % len;
      watchedInRound += 1;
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
  if (!started || isBreakActive || !playerReady || !player) return;
  const YTState = window.YT?.PlayerState;
  try {
    const code = player.getPlayerState();
    if (YTState && code === YTState.PLAYING) {
      player.pauseVideo();
      isPausedByUser = true;
      showFeedback('⏸');
    } else {
      player.playVideo();
      isPausedByUser = false;
      showFeedback('▶');
    }
  } catch {
    // ignorieren
  }
}

function toggleMute() {
  isMuted = !isMuted;
  updateMuteUI();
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
function openGate(purpose) {
  currentGatePurpose = purpose;
  const a = 3 + Math.floor(Math.random() * 6);
  const b = 3 + Math.floor(Math.random() * 6);
  currentGateAnswer = a * b;
  el.gateQuestion.textContent =
    purpose === 'unlock-round'
      ? `Neue Runde freigeben – wie viel ist ${a} × ${b}?`
      : `Wie viel ist ${a} × ${b}?`;
  el.gateInput.value = '';
  el.gateError.classList.add('hidden');
  pausePlayerSafely();
  el.gateOverlay.classList.remove('hidden');
  setTimeout(() => el.gateInput.focus(), 50);
}

function closeGate(resumeVideo = true) {
  el.gateOverlay.classList.add('hidden');
  if (resumeVideo && started && !isBreakActive && !isPausedByUser && playerReady && player) {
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
    openGate('parent');
  }, HOLD_DURATION_MS);
}

/* Elternbereich */
function openParentModal() {
  pausePlayerSafely();
  syncSettingsUI();
  renderManageList();
  refreshExportText();
  el.parentModal.classList.remove('hidden');
}

function closeParentModal() {
  el.parentModal.classList.add('hidden');
  rebuildPlaylist(false);
  updateRoundPill();
  if (started && !isBreakActive) {
    playClip(getCurrentClip());
  }
}

function switchTab(tabName) {
  for (const btn of document.querySelectorAll('.tab-btn')) {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  }
  document.getElementById('tab-add').classList.toggle('hidden', tabName !== 'add');
  document.getElementById('tab-list').classList.toggle('hidden', tabName !== 'list');
  document.getElementById('tab-settings').classList.toggle('hidden', tabName !== 'settings');

  if (tabName === 'list') renderManageList();
  if (tabName === 'settings') {
    syncSettingsUI();
    refreshExportText();
  }
}

function syncSettingsUI() {
  el.settingRoundLimit.value = String(state.settings.roundLimit);
  el.settingParentLock.checked = Boolean(state.settings.parentLockForNewRound);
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
  summary.textContent = `${fullList.length} Videos gesamt (${counts.waschmaschine} 🧺 • ${counts.glocken} 🔔 • ${counts.waschanlage} 🚗)`;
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
    const cat = CATEGORY_MAP[clip.category] || { emoji: '🎬', label: clip.category };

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
    title.textContent = `${cat.emoji} ${clip.title}`;

    const sub = document.createElement('div');
    sub.className = 'manage-sub';
    sub.textContent = `${clip.author || 'YouTube'} • ${clip.id}${clip.isCustom ? ' • Eigen' : ''}`;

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
    volWrap.append('🔊', volSlider, volText);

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

  const manualTitle = el.addTitle.value.trim();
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
  const endSeconds = endRaw !== '' ? Math.max(1, Number(endRaw)) : undefined;
  if (startSeconds !== undefined && endSeconds !== undefined && endSeconds <= startSeconds) {
    el.btnAddSubmit.disabled = false;
    el.btnAddSubmit.textContent = 'Prüfen & hinzufügen';
    setStatusBox(el.addStatus, 'Die End-Sekunde muss größer als die Start-Sekunde sein.', true);
    return;
  }

  const newClip = {
    id: videoId,
    category: el.addCategory.value,
    title: manualTitle || fetchedTitle || `Video ${videoId}`,
    author: fetchedAuthor,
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

/* Events verdrahten */
el.btnStart.addEventListener('click', () => {
  started = true;
  el.stage.classList.add('is-started');
  watchedInRound = activePlaylist.length ? 1 : 0;
  el.startOverlay.classList.add('hidden');
  updateRoundPill();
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
el.btnMute.addEventListener('click', toggleMute);
el.btnReplay.addEventListener('click', () => {
  if (!started || isBreakActive) return;
  restartCurrentClip();
  showFeedback('🔁');
});

el.btnBreakRestart.addEventListener('click', resetRoundAndPlay);
el.btnBreakParent.addEventListener('click', () => openGate('unlock-round'));
el.btnEmptyRetry.addEventListener('click', () => {
  consecutiveErrors = 0;
  el.emptyOverlay.classList.add('hidden');
  playClip(getCurrentClip());
});

// Touch-Gesten: Live-Mitziehen am Finger (wie YouTube Shorts) + Antippen für Pause/Play
el.touchShield.addEventListener(
  'touchstart',
  (e) => {
    if (!started || isBreakActive || isSliding || e.touches.length !== 1) return;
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
    let dy = rawDy;
    // Gummiband-Widerstand, wenn das Runden-Limit erreicht ist
    if (rawDy < 0 && shouldTriggerBreak(watchedInRound, state.settings.roundLimit)) {
      dy = rawDy * 0.35;
    }
    el.feedTrack.style.transform = `translate3d(0, ${dy}px, 0)`;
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
    if (!started || isBreakActive || wheelLocked) return;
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
  if (!el.parentModal.classList.contains('hidden') || !el.gateOverlay.classList.contains('hidden')) {
    return;
  }
  if (!started || isBreakActive) return;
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
  if (currentGatePurpose === 'unlock-round') {
    resetRoundAndPlay();
  } else {
    openParentModal();
  }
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
el.btnRestoreDefaults.addEventListener('click', () => {
  state.hiddenIds = [];
  state.volumeOverrides = {};
  saveState();
  renderManageList();
  refreshExportText();
  showToast('Standardliste wiederhergestellt');
});
el.settingRoundLimit.addEventListener('change', () => {
  state.settings.roundLimit = Number(el.settingRoundLimit.value);
  saveState();
  updateRoundPill();
  refreshExportText();
});
el.settingParentLock.addEventListener('change', () => {
  state.settings.parentLockForNewRound = el.settingParentLock.checked;
  saveState();
  refreshExportText();
});
el.btnResetRound.addEventListener('click', () => {
  isBreakActive = false;
  watchedInRound = activePlaylist.length ? 1 : 0;
  el.breakOverlay.classList.add('hidden');
  updateRoundPill();
  showToast('Runde zurückgesetzt');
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
    state.customClips = Array.isArray(imported.customClips) ? imported.customClips : [];
    state.hiddenIds = Array.isArray(imported.hiddenIds) ? imported.hiddenIds : [];
    state.likedIds = Array.isArray(imported.likedIds) ? imported.likedIds : [];
    state.volumeOverrides =
      imported.volumeOverrides && typeof imported.volumeOverrides === 'object'
        ? imported.volumeOverrides
        : {};
    if (imported.settings && typeof imported.settings === 'object') {
      if (Number.isFinite(Number(imported.settings.roundLimit))) {
        state.settings.roundLimit = Number(imported.settings.roundLimit);
      }
      if (typeof imported.settings.parentLockForNewRound === 'boolean') {
        state.settings.parentLockForNewRound = imported.settings.parentLockForNewRound;
      }
    }
    saveState();
    syncSettingsUI();
    renderManageList();
    refreshExportText();
    setStatusBox(el.backupStatus, 'Backup erfolgreich importiert.');
  } catch {
    setStatusBox(el.backupStatus, 'Ungültiges JSON-Format. Bitte Export genau prüfen.', true);
  }
});

// Service Worker registrieren (nur für App-Shell)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Dev/HTTP-Umgebung ohne SW tolerieren
    });
  });
}

// Initialisierung: bei jedem Öffnen frisch gemischt starten
rebuildPlaylist(true, { shuffle: true });
renderCategoryBar();
updateMuteUI();
updateMetaUI(getCurrentClip());
// YouTube-Player schon im Hintergrund vorbereiten, damit der erste Tipp auf „Los geht’s!“ sofort abspielt
loadYouTubeApi();
