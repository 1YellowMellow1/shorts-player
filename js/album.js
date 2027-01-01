import { formatDuration, stepAlbumIndex } from './album-logic.js';

const SLIDESHOW_INTERVAL_MS = 4000;
const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function buildTilePlaceholderSvg(kind) {
  if (kind === 'video') {
    const svg = svgEl('svg', { viewBox: '0 0 48 48', class: 'album-tile-placeholder-svg', 'aria-hidden': 'true' });
    svgEl('rect', { x: 6, y: 10, width: 36, height: 28, rx: 6, fill: '#1e293b', stroke: '#475569', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M20 17l13 7-13 7V17z', fill: '#e2e8f0' }, svg);
    return svg;
  }
  const svg = svgEl('svg', { viewBox: '0 0 48 48', class: 'album-tile-placeholder-svg', 'aria-hidden': 'true' });
  svgEl('rect', { x: 6, y: 8, width: 36, height: 32, rx: 6, fill: '#1e293b', stroke: '#475569', 'stroke-width': 2 }, svg);
  svgEl('path', { d: 'M17 19l14 14M31 19L17 33', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, svg);
  return svg;
}

function buildTilePlayBadgeSvg() {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'album-tile-play-svg', 'aria-hidden': 'true' });
  svgEl('path', { fill: '#ffffff', d: 'M8 5v14l11-7z' }, svg);
  return svg;
}

export function createAlbumOverlay({
  root,
  store,
  isMuted,
  onToggleMute,
  onOpen,
  onClose,
}) {
  const closeBtn = root.querySelector('#album-close');
  const counterEl = root.querySelector('#album-counter');
  const viewToggleBtn = root.querySelector('#album-view-toggle');
  const viewIconGrid = root.querySelector('#album-icon-grid');
  const viewIconSingle = root.querySelector('#album-icon-single');
  const muteBtn = root.querySelector('#album-mute');
  const muteOnSvg = root.querySelector('#album-mute-on');
  const muteOffSvg = root.querySelector('#album-mute-off');

  const stage = root.querySelector('#album-stage');
  const mediaWrap = root.querySelector('#album-media-wrap');
  const photoEl = root.querySelector('#album-photo');
  const videoEl = root.querySelector('#album-video');
  const mediaErrorEl = root.querySelector('#album-media-error');
  const touchLayer = root.querySelector('#album-touch-layer');
  const feedbackEl = root.querySelector('#album-feedback');
  const feedbackPlaySvg = root.querySelector('#album-feedback-play');
  const feedbackPauseSvg = root.querySelector('#album-feedback-pause');
  const progressTrack = root.querySelector('#album-progress');
  const progressFill = root.querySelector('#album-progress-fill');

  const dock = root.querySelector('#album-dock');
  const prevBtn = root.querySelector('#album-prev');
  const playToggleBtn = root.querySelector('#album-play-toggle');
  const playIconPlay = root.querySelector('#album-play-icon');
  const playIconPause = root.querySelector('#album-pause-icon');
  const nextBtn = root.querySelector('#album-next');

  const gridEl = root.querySelector('#album-grid');
  const emptyEl = root.querySelector('#album-empty');
  const emptyCloseBtn = root.querySelector('#album-empty-close');

  let open = false;
  let ignoringBackPop = false;
  let viewMode = 'viewer'; // 'viewer' | 'grid'
  let items = [];
  let currentIndex = 0;
  let slideshowTimer = null;
  let slideshowActive = false;
  let errorSkipTimer = null;
  let feedbackTimer = null;
  let localAutoplayMuted = false;
  let loadSeq = 0;

  let viewerUrls = [];
  let gridUrls = [];

  let dragStartX = null;
  let dragStartY = null;
  let dragMoved = false;
  let isDragging = false;
  let isSliding = false;
  let slideTimer = null;
  let lastTouchEndAt = 0;

  function revokeUrls(list) {
    for (const url of list) {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // ignorieren
      }
    }
    list.length = 0;
  }

  function makeViewerUrl(blob) {
    const url = URL.createObjectURL(blob);
    viewerUrls.push(url);
    return url;
  }

  function makeGridUrl(blob) {
    const url = URL.createObjectURL(blob);
    gridUrls.push(url);
    return url;
  }

  function cancelSlide() {
    clearTimeout(slideTimer);
    slideTimer = null;
    isSliding = false;
  }

  function clearErrorSkip() {
    clearTimeout(errorSkipTimer);
    errorSkipTimer = null;
  }

  function clearSlideshowTimer() {
    clearTimeout(slideshowTimer);
    slideshowTimer = null;
  }

  function stopSlideshow() {
    slideshowActive = false;
    clearSlideshowTimer();
    clearErrorSkip();
    videoEl.loop = true;
    updatePlayToggleUI();
  }

  function scheduleSlideshowStep() {
    clearSlideshowTimer();
    if (!slideshowActive || !open || viewMode !== 'viewer' || items.length <= 1) {
      return;
    }
    const cur = items[currentIndex];
    if (!cur) return;
    if (cur.kind === 'video') {
      // Video einmal abspielen und bei 'ended' weiterblättern
      videoEl.loop = false;
      return;
    }
    videoEl.loop = true;
    slideshowTimer = setTimeout(() => {
      slideshowTimer = null;
      if (!open || viewMode !== 'viewer' || !slideshowActive || items.length <= 1) {
        return;
      }
      stepTo(1, false);
    }, SLIDESHOW_INTERVAL_MS);
  }

  function startSlideshow() {
    if (items.length <= 1) return;
    stopSlideshow();
    slideshowActive = true;
    updatePlayToggleUI();
    scheduleSlideshowStep();
  }

  function stopVideoSafely() {
    clearErrorSkip();
    try {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.removeAttribute('poster');
      videoEl.load();
    } catch {
      // ignorieren
    }
    progressFill.style.width = '0%';
  }

  function updateMuteIcon(muted) {
    muteOnSvg.classList.toggle('hidden', muted);
    muteOffSvg.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
  }

  function syncMute() {
    localAutoplayMuted = false;
    const muted = Boolean(isMuted?.());
    videoEl.muted = muted;
    updateMuteIcon(muted);
  }

  function showFeedback(kind) {
    feedbackPlaySvg.classList.toggle('hidden', kind !== 'play');
    feedbackPauseSvg.classList.toggle('hidden', kind !== 'pause');
    feedbackEl.classList.add('visible');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      feedbackEl.classList.remove('visible');
    }, 460);
  }

  function updateCounter() {
    if (!items.length) {
      counterEl.textContent = '';
      return;
    }
    counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
  }

  function updatePlayToggleUI() {
    const cur = items[currentIndex];
    if (!cur) {
      playToggleBtn.classList.add('hidden');
      return;
    }
    playToggleBtn.classList.remove('hidden');
    let playing = false;
    if (cur.kind === 'video') {
      playing = slideshowActive || (!videoEl.paused && !videoEl.ended);
      playToggleBtn.disabled = false;
      playToggleBtn.setAttribute('aria-label', playing ? 'Wiedergabe pausieren' : 'Video abspielen');
    } else {
      playing = slideshowActive;
      playToggleBtn.disabled = items.length <= 1;
      playToggleBtn.setAttribute('aria-label', playing ? 'Diashow anhalten' : 'Diashow starten');
    }
    playIconPlay.classList.toggle('hidden', playing);
    playIconPause.classList.toggle('hidden', !playing);
  }

  function updateViewChrome() {
    const hasItems = items.length > 0;
    emptyEl.classList.toggle('hidden', hasItems);
    viewToggleBtn.classList.toggle('hidden', !hasItems);
    counterEl.classList.toggle('hidden', !hasItems || viewMode === 'grid');
    muteBtn.classList.toggle('hidden', !hasItems);

    if (!hasItems) {
      stage.classList.add('hidden');
      dock.classList.add('hidden');
      gridEl.classList.add('hidden');
      return;
    }

    const isGrid = viewMode === 'grid';
    stage.classList.toggle('hidden', isGrid);
    dock.classList.toggle('hidden', isGrid);
    gridEl.classList.toggle('hidden', !isGrid);

    viewIconGrid.classList.toggle('hidden', isGrid);
    viewIconSingle.classList.toggle('hidden', !isGrid);
    viewToggleBtn.setAttribute(
      'aria-label',
      isGrid ? 'Einzelansicht anzeigen' : 'Alle als Raster anzeigen'
    );

    const many = items.length > 1;
    prevBtn.classList.toggle('is-dim', !many);
    nextBtn.classList.toggle('is-dim', !many);
    prevBtn.disabled = !many;
    nextBtn.disabled = !many;
  }

  function renderViewer() {
    clearSlideshowTimer();
    stopVideoSafely();
    revokeUrls(viewerUrls);
    mediaErrorEl.classList.add('hidden');
    mediaWrap.style.transition = 'none';
    mediaWrap.style.transform = 'translate3d(0, 0, 0)';
    updateCounter();

    if (!items.length) {
      photoEl.classList.add('hidden');
      videoEl.classList.add('hidden');
      progressTrack.classList.add('hidden');
      updatePlayToggleUI();
      return;
    }

    const item = items[currentIndex];
    if (item.kind === 'video') {
      photoEl.classList.add('hidden');
      photoEl.removeAttribute('src');
      videoEl.classList.remove('hidden');
      progressTrack.classList.remove('hidden');
      videoEl.loop = !slideshowActive;
      if (item.thumbBlob) {
        videoEl.poster = makeViewerUrl(item.thumbBlob);
      }
      localAutoplayMuted = false;
      const desiredMuted = Boolean(isMuted?.());
      videoEl.muted = desiredMuted;
      updateMuteIcon(desiredMuted);
      videoEl.src = makeViewerUrl(item.blob);
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Falls Autoplay mit Ton blockiert wird, lokal stumm starten und Icon anpassen
          videoEl.muted = true;
          videoEl.play()
            .then(() => {
              if (!desiredMuted) {
                localAutoplayMuted = true;
                updateMuteIcon(true);
              }
            })
            .catch(() => {
              updatePlayToggleUI();
            });
        });
      }
    } else {
      videoEl.classList.add('hidden');
      videoEl.loop = true;
      progressTrack.classList.add('hidden');
      localAutoplayMuted = false;
      updateMuteIcon(Boolean(isMuted?.()));
      photoEl.classList.remove('hidden');
      photoEl.alt = item.name || 'Foto';
      photoEl.src = makeViewerUrl(item.blob);
    }
    updatePlayToggleUI();
    if (slideshowActive) {
      scheduleSlideshowStep();
    }
  }

  function renderGrid() {
    stopVideoSafely();
    stopSlideshow();
    revokeUrls(gridUrls);
    gridEl.textContent = '';

    items.forEach((item, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `album-tile${idx === currentIndex ? ' active' : ''}`;
      tile.setAttribute(
        'aria-label',
        `${item.kind === 'video' ? 'Video' : 'Foto'} ${idx + 1}: ${item.name || ''}`
      );

      const thumbSource = item.thumbBlob || (item.kind === 'image' ? item.blob : null);
      if (thumbSource) {
        const img = document.createElement('img');
        img.className = 'album-tile-img';
        img.loading = 'lazy';
        img.alt = '';
        img.draggable = false;
        img.addEventListener('error', () => {
          img.replaceWith(buildTilePlaceholderSvg(item.kind));
        });
        img.src = makeGridUrl(thumbSource);
        tile.appendChild(img);
      } else {
        tile.appendChild(buildTilePlaceholderSvg(item.kind));
      }

      if (item.kind === 'video') {
        const badge = document.createElement('span');
        badge.className = 'album-tile-badge';
        badge.appendChild(buildTilePlayBadgeSvg());
        const dur = formatDuration(item.duration);
        if (dur) {
          const text = document.createElement('span');
          text.textContent = dur;
          badge.appendChild(text);
        }
        tile.appendChild(badge);
      }

      tile.addEventListener('click', () => {
        cancelSlide();
        currentIndex = idx;
        viewMode = 'viewer';
        updateViewChrome();
        renderViewer();
      });

      gridEl.appendChild(tile);
    });
  }

  function stepTo(delta, stopAuto = true) {
    if (items.length <= 1 || isSliding) return;
    if (stopAuto) stopSlideshow();
    else clearSlideshowTimer();
    isSliding = true;
    clearTimeout(slideTimer);
    mediaWrap.style.transition = 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)';
    mediaWrap.style.transform = `translate3d(${delta > 0 ? '-100%' : '100%'}, 0, 0)`;

    slideTimer = setTimeout(() => {
      slideTimer = null;
      if (!open || viewMode !== 'viewer' || !items.length) {
        isSliding = false;
        return;
      }
      currentIndex = stepAlbumIndex(currentIndex, delta, items.length);
      renderViewer();
      isSliding = false;
    }, 185);
  }

  function snapBack() {
    mediaWrap.style.transition = 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)';
    mediaWrap.style.transform = 'translate3d(0, 0, 0)';
  }

  function togglePlayback() {
    const cur = items[currentIndex];
    if (!cur) return;
    if (cur.kind === 'video') {
      if (videoEl.paused || videoEl.ended) {
        videoEl.play().catch(() => {});
        showFeedback('play');
      } else {
        videoEl.pause();
        showFeedback('pause');
      }
      updatePlayToggleUI();
      return;
    }
    if (slideshowActive) {
      stopSlideshow();
      showFeedback('pause');
    } else if (items.length > 1) {
      startSlideshow();
      showFeedback('play');
    }
  }

  async function reload() {
    const seq = ++loadSeq;
    cancelSlide();
    let loaded = [];
    try {
      loaded = await store.listItems();
    } catch {
      loaded = [];
    }
    if (seq !== loadSeq || !open) return;
    items = loaded;
    if (currentIndex >= items.length) {
      currentIndex = Math.max(0, items.length - 1);
    }
    if (!items.length) {
      stopSlideshow();
      stopVideoSafely();
      revokeUrls(viewerUrls);
      revokeUrls(gridUrls);
      viewMode = 'viewer';
    }
    updateViewChrome();
    if (items.length) {
      if (viewMode === 'grid') renderGrid();
      else renderViewer();
    }
  }

  function openOverlay() {
    if (open) return;
    open = true;
    onOpen?.();
    viewMode = 'viewer';
    syncMute();
    root.classList.remove('hidden');
    if (!ignoringBackPop && !history.state?.albumOverlay) {
      history.pushState({ albumOverlay: true }, '');
    }
    reload();
  }

  function closeOverlay({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    loadSeq += 1;
    cancelSlide();
    clearTimeout(feedbackTimer);
    isDragging = false;
    dragStartX = null;
    dragStartY = null;
    localAutoplayMuted = false;
    stopSlideshow();
    stopVideoSafely();
    revokeUrls(viewerUrls);
    revokeUrls(gridUrls);
    photoEl.removeAttribute('src');
    mediaErrorEl.classList.add('hidden');
    gridEl.textContent = '';
    root.classList.add('hidden');
    if (!fromHistory && history.state?.albumOverlay) {
      ignoringBackPop = true;
      history.back();
    }
    onClose?.();
  }

  function handleKeydown(e) {
    if (!open) return;
    if (e.key === 'Escape') {
      closeOverlay();
    } else if (viewMode === 'viewer' && e.key === 'ArrowRight') {
      e.preventDefault();
      stepTo(1);
    } else if (viewMode === 'viewer' && e.key === 'ArrowLeft') {
      e.preventDefault();
      stepTo(-1);
    } else if (viewMode === 'viewer' && e.key === ' ') {
      const targetTag = e.target?.tagName || '';
      if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(targetTag)) return;
      e.preventDefault();
      togglePlayback();
    }
  }

  // Events verdrahten
  root.addEventListener('contextmenu', (e) => e.preventDefault());
  closeBtn.addEventListener('click', () => closeOverlay());
  emptyCloseBtn.addEventListener('click', () => closeOverlay());

  muteBtn.addEventListener('click', () => {
    if (localAutoplayMuted && !isMuted?.()) {
      localAutoplayMuted = false;
      videoEl.muted = false;
      updateMuteIcon(false);
      return;
    }
    onToggleMute?.();
    syncMute();
  });

  viewToggleBtn.addEventListener('click', () => {
    if (!items.length) return;
    cancelSlide();
    viewMode = viewMode === 'grid' ? 'viewer' : 'grid';
    updateViewChrome();
    if (viewMode === 'grid') renderGrid();
    else renderViewer();
  });

  prevBtn.addEventListener('click', () => stepTo(-1));
  nextBtn.addEventListener('click', () => stepTo(1));
  playToggleBtn.addEventListener('click', () => togglePlayback());

  photoEl.addEventListener('error', () => {
    if (!photoEl.getAttribute('src')) return;
    photoEl.classList.add('hidden');
    mediaErrorEl.classList.remove('hidden');
  });

  videoEl.addEventListener('error', () => {
    if (!videoEl.getAttribute('src')) return;
    videoEl.classList.add('hidden');
    progressTrack.classList.add('hidden');
    progressFill.style.width = '0%';
    mediaErrorEl.classList.remove('hidden');
    updatePlayToggleUI();
    if (open && viewMode === 'viewer' && slideshowActive && items.length > 1) {
      clearErrorSkip();
      errorSkipTimer = setTimeout(() => {
        errorSkipTimer = null;
        if (open && viewMode === 'viewer' && slideshowActive && items.length > 1) {
          stepTo(1, false);
        }
      }, 1500);
    }
  });

  videoEl.addEventListener('ended', () => {
    if (open && viewMode === 'viewer' && slideshowActive && items.length > 1) {
      stepTo(1, false);
    }
  });

  videoEl.addEventListener('play', updatePlayToggleUI);
  videoEl.addEventListener('pause', updatePlayToggleUI);
  videoEl.addEventListener('timeupdate', () => {
    if (!Number.isFinite(videoEl.duration) || videoEl.duration <= 0) {
      progressFill.style.width = '0%';
      return;
    }
    const pct = Math.max(0, Math.min(100, (videoEl.currentTime / videoEl.duration) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;
  });

  touchLayer.addEventListener(
    'touchstart',
    (e) => {
      if (isSliding || e.touches.length !== 1) return;
      dragStartX = e.touches[0].clientX;
      dragStartY = e.touches[0].clientY;
      dragMoved = false;
      isDragging = true;
      mediaWrap.style.transition = 'none';
    },
    { passive: true }
  );

  touchLayer.addEventListener(
    'touchmove',
    (e) => {
      if (!isDragging || dragStartX === null || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - dragStartX;
      const dy = e.touches[0].clientY - dragStartY;
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) dragMoved = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        if (items.length > 1) {
          mediaWrap.style.transform = `translate3d(${dx}px, 0, 0)`;
        }
      }
    },
    { passive: false }
  );

  touchLayer.addEventListener('touchend', (e) => {
    if (!isDragging || dragStartX === null) return;
    lastTouchEndAt = Date.now();
    const endX = e.changedTouches[0]?.clientX ?? dragStartX;
    const dx = endX - dragStartX;
    const stageWidth = stage.clientWidth || window.innerWidth || 360;
    isDragging = false;
    dragStartX = null;
    dragStartY = null;

    if (items.length > 1 && Math.abs(dx) >= stageWidth * 0.2) {
      stepTo(dx < 0 ? 1 : -1);
    } else if (!dragMoved) {
      snapBack();
      const cur = items[currentIndex];
      if (cur && (cur.kind === 'video' || slideshowActive)) {
        togglePlayback();
      }
    } else {
      snapBack();
    }
  });

  touchLayer.addEventListener('touchcancel', () => {
    if (!isDragging) return;
    isDragging = false;
    dragStartX = null;
    dragStartY = null;
    snapBack();
  });

  touchLayer.addEventListener('click', (e) => {
    if (e.pointerType === 'touch' || Date.now() - lastTouchEndAt < 450) return;
    const cur = items[currentIndex];
    if (cur && (cur.kind === 'video' || slideshowActive)) {
      togglePlayback();
    }
  });

  window.addEventListener('popstate', () => {
    if (ignoringBackPop) {
      ignoringBackPop = false;
      if (open && !history.state?.albumOverlay) {
        history.pushState({ albumOverlay: true }, '');
      }
      return;
    }
    closeOverlay({ fromHistory: true });
  });

  syncMute();

  return {
    open: openOverlay,
    close: closeOverlay,
    isOpen: () => open,
    reload,
    syncMute,
    handleKeydown,
  };
}
