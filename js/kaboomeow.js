const STORAGE_GFX_KEY = 'shorts_player_kaboomeow_gfx_v1';

function loadGraphicsMode() {
  try {
    const val = localStorage.getItem(STORAGE_GFX_KEY);
    return val === '2d' ? '2d' : '3d';
  } catch {
    return '3d';
  }
}

function saveGraphicsMode(mode) {
  try {
    localStorage.setItem(STORAGE_GFX_KEY, mode);
  } catch {
    // Speicher evtl. voll oder blockiert
  }
}

function buildSrc(mode) {
  return `./games/kaboomeow/saugroboter/index.html?grafik=${mode}`;
}

export function createKaboomeowGame({ root, onOpen, onClose, diagnostics = null }) {
  const closeBtn = root.querySelector('#kaboomeow-close');
  const modeBtn = root.querySelector('#kaboomeow-mode');
  const frame = root.querySelector('#kaboomeow-frame');

  let open = false;
  let ignoringBackPop = false;
  let mode = loadGraphicsMode();

  diagnostics?.attachIframeHooks(frame, {
    game: 'kaboomeow',
    getDetail: () => ({ mode }),
  });

  function updateModeButton() {
    const is3d = mode === '3d';
    modeBtn.textContent = is3d ? '3D' : '2D';
    modeBtn.setAttribute('aria-pressed', String(is3d));
    modeBtn.setAttribute(
      'aria-label',
      is3d ? 'Auf 2D-Ansicht umschalten' : 'Auf 3D-Ansicht umschalten'
    );
  }

  function openGame() {
    if (open) return;
    open = true;
    onOpen?.();
    diagnostics?.recordGameOpen('kaboomeow', { mode });
    updateModeButton();
    root.classList.remove('hidden');
    frame.src = buildSrc(mode);
    if (!ignoringBackPop && !history.state?.kaboomeowGame) {
      history.pushState({ kaboomeowGame: true }, '');
    }
  }

  function closeGame({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    diagnostics?.recordGameClose('kaboomeow', { mode });
    root.classList.add('hidden');
    frame.src = 'about:blank';
    if (!fromHistory && history.state?.kaboomeowGame) {
      ignoringBackPop = true;
      history.back();
    }
    onClose?.();
  }

  updateModeButton();

  closeBtn.addEventListener('click', () => closeGame());

  modeBtn.addEventListener('click', () => {
    mode = mode === '3d' ? '2d' : '3d';
    saveGraphicsMode(mode);
    diagnostics?.incrementStat('kaboomeow', 'modeSwitches');
    diagnostics?.recordEvent('kaboomeow', 'mode', { mode });
    updateModeButton();
    if (open) {
      frame.src = buildSrc(mode);
    }
  });

  window.addEventListener('popstate', () => {
    if (ignoringBackPop) {
      ignoringBackPop = false;
      if (open && !history.state?.kaboomeowGame) {
        history.pushState({ kaboomeowGame: true }, '');
      }
      return;
    }
    closeGame({ fromHistory: true });
  });

  return { open: openGame, close: closeGame, isOpen: () => open };
}
