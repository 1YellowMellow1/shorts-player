/**
 * Selbstbedienungs-Portalwaschanlage: duenner Compositor.
 * - js/carwash-art.js: vorgerenderte 3D-Sprites (Normal-Map-Autos, 2-Ebenen-Raeder,
 *   16-Frame-Textilwalze, Seitenbuersten, Schaumballen, Halle, Lichtsprites, Cockpit)
 * - js/carwash-fx.js: DOM-freie Physik (monotone Kontur, Kreis-Kontakt, Partikel-Pool
 *   max. 180 / max. 8 Blasen, Federung vorne/hinten, Traegheit, Qualitaetsstufen)
 * - js/carwash-logic.js bleibt die einzige Wahrheit fuer Zustand & Fortschritt.
 * 100 % offline, 0 Emojis, lesefrei.
 */
import {
  VEHICLES,
  VEHICLE_MAP,
  FOAMS,
  HALL_THEMES,
  ZONE_COUNT,
  createCarwashState,
  carwashAction,
  tickCarwash,
  describeCarwashPhase,
} from './carwash-logic.js';
import { createCarwashSound } from './carwash-sound.js';
import {
  HALL_MOODS,
  RAINBOW_HEX,
  createCarwashArt,
} from './carwash-art.js';
import {
  MAX_FX_PARTICLES,
  QUALITY_TIERS,
  sampleSmoothContour,
  computeRollerContactY,
  createFxState,
  spawnFxParticle,
  popBubbleAt,
  updateQualityTier,
  stepFx,
} from './carwash-fx.js';

const PREFS_KEY = 'shorts_player_carwash_prefs_v1';
const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

const TOOL_LABELS = {
  water: 'Hochdruck-Wasser',
  foam: 'Aktivschaum',
  brush: 'Dach- und Seitenbuersten',
  wheelBrush: 'Felgenbuersten',
  underbody: 'Unterboden und Wachs',
  dryer: 'Geblaese-Trockner',
};

const STAIN_HEX = {
  mud: '#6d4c3d',
  grass: '#3f7d20',
  leaf: '#c2410c',
  dust: '#9a8b78',
};

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePrefs(state) {
  try {
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({
        hallTheme: state.hallTheme,
        lightShow: state.lightShow,
        view: state.view,
        foamColor: state.foamColor,
      })
    );
  } catch {
    // Speicher evtl. voll oder blockiert
  }
}

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.max(0, w / 2), Math.max(0, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function shadeHex(hex, amount) {
  const clean = String(hex || '#888888').replace('#', '');
  const n = parseInt(clean, 16);
  const clampByte = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clampByte(((n >> 16) & 255) + amount)},${clampByte(((n >> 8) & 255) + amount)},${clampByte((n & 255) + amount)})`;
}

function ledColor(state, offset = 0) {
  if (!state.lightShow) {
    if (state.foamColor === 'pink') return '#f472b6';
    if (state.foamColor === 'blue') return '#38bdf8';
    return '#7dd3fc';
  }
  const idx = (state.time * 1.4 + offset) % RAINBOW_HEX.length;
  return RAINBOW_HEX[Math.floor(idx)];
}

function makeIcon(kind, className = '') {
  const svg = svgEl('svg', { viewBox: '0 0 36 36', class: className, 'aria-hidden': 'true' });

  if (kind === 'water') {
    svgEl('path', {
      d: 'M18 5 C18 5 9 16 9 22 A9 9 0 0 0 27 22 C27 16 18 5 18 5 Z',
      fill: '#7dd3fc',
      stroke: 'currentColor',
      'stroke-width': 2.2,
    }, svg);
    svgEl('path', { d: 'M14 22 A4 4 0 0 0 18 26', fill: 'none', stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'foam') {
    svgEl('circle', { cx: 12.5, cy: 22.5, r: 6.5, fill: '#f8fafc', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
    svgEl('circle', { cx: 23.5, cy: 21.5, r: 6.8, fill: '#fbcfe8', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
    svgEl('circle', { cx: 18, cy: 12.5, r: 5.5, fill: '#bae6fd', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
  } else if (kind === 'brush') {
    svgEl('rect', { x: 8, y: 11, width: 20, height: 14, rx: 5, fill: '#fde047', stroke: 'currentColor', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M12 11 V25 M16 11 V25 M20 11 V25 M24 11 V25', stroke: '#c2410c', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M4 18 H8 M28 18 H32', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'wheelBrush') {
    svgEl('circle', { cx: 18, cy: 18, r: 10.5, fill: 'none', stroke: 'currentColor', 'stroke-width': 4.2, 'stroke-dasharray': '5 3.5' }, svg);
    svgEl('circle', { cx: 18, cy: 18, r: 4.5, fill: '#e0f2fe', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
  } else if (kind === 'underbody') {
    svgEl('path', { d: 'M6 27 H30', stroke: 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M11 25 L8 13 M18 25 V9 M25 25 L28 13', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 18, cy: 7, r: 2.2, fill: 'currentColor' }, svg);
  } else if (kind === 'dryer') {
    svgEl('path', { d: 'M5 13 H22 A3.5 3.5 0 1 0 19 7', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M5 20 H27 A3.5 3.5 0 1 1 24 26', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M8 27 H17', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'left') {
    svgEl('path', { d: 'M24 8 L12 18 L24 28', fill: 'none', stroke: 'currentColor', 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'right') {
    svgEl('path', { d: 'M12 8 L24 18 L12 28', fill: 'none', stroke: 'currentColor', 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'sweep') {
    svgEl('path', { d: 'M6 18 H30 M11 12 L5 18 L11 24 M25 12 L31 18 L25 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'door') {
    svgEl('rect', { x: 6, y: 7, width: 24, height: 22, rx: 3, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5 }, svg);
    svgEl('path', { d: 'M6 13 H30 M6 19 H30 M18 22 V28', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'nextCar') {
    svgEl('path', { d: 'M5 20 L8 13 H22 L25 20 Z', fill: 'currentColor', opacity: 0.35 }, svg);
    svgEl('path', { d: 'M4 20 L8 12 H22 L26 20 V24 H4 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, svg);
    svgEl('circle', { cx: 9.5, cy: 24, r: 2.5, fill: 'currentColor' }, svg);
    svgEl('circle', { cx: 20.5, cy: 24, r: 2.5, fill: 'currentColor' }, svg);
    svgEl('path', { d: 'M28 11 L33 16 L28 21', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  }
  return svg;
}

function makeMiniVehicleSvg(vehicle) {
  const svg = svgEl('svg', { viewBox: '0 0 96 56', class: 'cw-car-mini-svg', 'aria-hidden': 'true' });
  const body = vehicle.bodyColor;
  const stroke = shadeHex(body, -70);
  const wL = 10 + vehicle.wheelPositions[0] * 76;
  const wR = 10 + vehicle.wheelPositions[1] * 76;

  svgEl('ellipse', { cx: 48, cy: 48, rx: 38, ry: 4.5, fill: 'rgba(15,23,42,0.18)' }, svg);
  let d = 'M 10 42';
  for (let i = 0; i <= 24; i += 1) {
    const u = i / 24;
    d += ` L ${(10 + u * 76).toFixed(1)} ${(46 - sampleSmoothContour(vehicle, u) * 38).toFixed(1)}`;
  }
  d += ' L 86 42 Z';
  svgEl('path', { d, fill: body, stroke, 'stroke-width': 2.0, 'stroke-linejoin': 'round' }, svg);

  if (vehicle.hasBeacon) {
    svgEl('rect', { x: 64, y: 5, width: 9, height: 5.5, rx: 2, fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': 1.2 }, svg);
    svgEl('rect', { x: 12, y: 27, width: 72, height: 4.5, fill: '#f8fafc', opacity: 0.92 }, svg);
    svgEl('rect', { x: 62, y: 14, width: 17, height: 11, rx: 2.5, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
  } else if (vehicle.kind === 'dump') {
    svgEl('rect', { x: 62, y: 14, width: 17, height: 11, rx: 2.5, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
    svgEl('rect', { x: 15, y: 12, width: 42, height: 16, rx: 2, fill: '#475569' }, svg);
  } else if (vehicle.kind === 'pickup') {
    svgEl('rect', { x: 43, y: 16, width: 18, height: 10, rx: 2.5, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
  } else {
    svgEl('rect', { x: 25, y: 17, width: 18, height: 10, rx: 3, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
    svgEl('rect', { x: 46, y: 17, width: 21, height: 10, rx: 3, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
  }
  for (const wx of [wL, wR]) {
    svgEl('circle', { cx: wx.toFixed(1), cy: 42, r: 7.8, fill: '#1e293b' }, svg);
    svgEl('circle', { cx: wx.toFixed(1), cy: 42, r: 4, fill: '#cbd5e1' }, svg);
  }
  for (const st of vehicle.stains.slice(0, 4)) {
    svgEl('circle', {
      cx: (12 + st.u * 72).toFixed(1),
      cy: (41 - st.v * 26).toFixed(1),
      r: (2.8 + st.r * 22).toFixed(1),
      fill: STAIN_HEX[st.type] || '#6d4c3d',
      opacity: 0.82,
    }, svg);
  }
  return svg;
}

function buildGarageIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'carwash-top-svg', 'aria-hidden': 'true' });
  svgEl('path', { d: 'M3 15 L6 9 H18 L21 15 Z', fill: 'currentColor', opacity: 0.28 }, svg);
  svgEl('path', { d: 'M3 15 L6 8 H18 L21 15 V18 H3 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
  svgEl('circle', { cx: 7.5, cy: 18, r: 2, fill: 'currentColor' }, svg);
  svgEl('circle', { cx: 16.5, cy: 18, r: 2, fill: 'currentColor' }, svg);
  return svg;
}

function buildViewIcon(view) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'carwash-top-svg', 'aria-hidden': 'true' });
  if (view === 'inside') {
    svgEl('path', { d: 'M3 7 L6 4 H18 L21 7 V18 H3 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
    svgEl('circle', { cx: 12, cy: 16, r: 4, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M8.5 16 H15.5 M12 16 V20', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  } else {
    svgEl('rect', { x: 4, y: 5, width: 16, height: 14, rx: 3, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, svg);
    svgEl('circle', { cx: 12, cy: 12, r: 3.5, fill: 'currentColor', opacity: 0.35 }, svg);
    svgEl('circle', { cx: 12, cy: 12, r: 3.5, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
  }
  return svg;
}

function buildLightsIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'carwash-top-svg', 'aria-hidden': 'true' });
  svgEl('path', { d: 'M12 2 L14.1 8.4 L20.5 10.5 L14.1 12.6 L12 19 L9.9 12.6 L3.5 10.5 L9.9 8.4 Z', fill: 'currentColor' }, svg);
  svgEl('circle', { cx: 18.5, cy: 5.5, r: 1.5, fill: 'currentColor' }, svg);
  svgEl('circle', { cx: 5.5, cy: 18.5, r: 1.5, fill: 'currentColor' }, svg);
  return svg;
}

function buildThemeIcon(hallTheme) {
  const spec = HALL_THEMES[hallTheme] || HALL_THEMES.day;
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'carwash-top-svg', 'aria-hidden': 'true' });
  svgEl('rect', { x: 4, y: 5, width: 16, height: 14, rx: 3, fill: spec.swatch, stroke: 'currentColor', 'stroke-width': 2 }, svg);
  svgEl('path', { d: 'M4 11 H20 M12 5 V11', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
  return svg;
}

export function createCarwashGame({
  root,
  isMuted = () => false,
  onToggleMute = () => {},
  onOpen = () => {},
  onClose = () => {},
  diagnostics = null,
} = {}) {
  const prefs = loadPrefs();
  let state = createCarwashState({
    hallTheme: prefs.hallTheme,
    lightShow: prefs.lightShow,
    view: prefs.view,
    foamColor: prefs.foamColor,
  });

  const reducedMotion = Boolean(
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const fx = createFxState({ seed: 4242, reducedMotion });
  const art = createCarwashArt();
  const sound = createCarwashSound();

  const stage = root.querySelector('#carwash-stage');
  const canvas = root.querySelector('#carwash-canvas');
  const ctx = canvas.getContext('2d');
  const dock = root.querySelector('#carwash-dock');
  const garageDrawer = root.querySelector('#carwash-garage-drawer');
  const closeBtn = root.querySelector('#carwash-close');
  const garageBtn = root.querySelector('#carwash-garage');
  const viewBtn = root.querySelector('#carwash-view');
  const lightsBtn = root.querySelector('#carwash-lights');
  const themeBtn = root.querySelector('#carwash-theme');
  const muteBtn = root.querySelector('#carwash-mute');
  const muteOn = root.querySelector('#carwash-mute-on');
  const muteOff = root.querySelector('#carwash-mute-off');

  let open = false;
  let raf = 0;
  let lastFrameAt = 0;
  let ignoringBackPop = false;
  let width = 412;
  let height = 770;
  let dpr = 1;
  let activeDpr = 1;
  let lastPhaseSeen = describeCarwashPhase(state);
  let wasCelebrated = false;
  let dockBuilt = false;
  let garageBuilt = false;
  let pointerState = null;

  // Read-only Tempo-Messung fuer Benchmarks
  const perfSamplesRender = [];
  const perfSamplesFrame = [];
  const MAX_PERF_SAMPLES = 240;

  function pushPerf(arr, v) {
    if (arr.length >= MAX_PERF_SAMPLES) arr.shift();
    arr.push(v);
  }

  function summarizePerf(arr) {
    if (!arr.length) return { avg: 0, p95: 0 };
    const s = [...arr].sort((a, b) => a - b);
    const avg = s.reduce((a, b) => a + b, 0) / s.length;
    return {
      avg: Number(avg.toFixed(2)),
      p95: Number(s[Math.min(s.length - 1, Math.floor(s.length * 0.95))].toFixed(2)),
    };
  }

  if (typeof window !== 'undefined') {
    window.__carwashPerf = {
      getSnapshot: () => ({
        render: summarizePerf(perfSamplesRender),
        frame: summarizePerf(perfSamplesFrame),
        samples: perfSamplesRender.length,
        qualityTier: fx.qualityTier,
        activeDpr,
        activeParticles: fx.activeParticles,
        activeBubbles: fx.activeBubbles,
        ...art.getStats(),
      }),
      reset: () => {
        perfSamplesRender.length = 0;
        perfSamplesFrame.length = 0;
      },
    };
  }

  function updateTopButtons() {
    garageBtn.setAttribute('aria-pressed', state.garageOpen ? 'true' : 'false');
    if (!garageBtn.childNodes.length) garageBtn.appendChild(buildGarageIcon());

    viewBtn.setAttribute('aria-pressed', state.view === 'inside' ? 'true' : 'false');
    viewBtn.setAttribute(
      'aria-label',
      state.view === 'inside' ? 'Nach aussen in die Halle wechseln' : 'Ins Auto wechseln'
    );
    viewBtn.innerHTML = '';
    viewBtn.appendChild(buildViewIcon(state.view));

    lightsBtn.setAttribute('aria-pressed', state.lightShow ? 'true' : 'false');
    if (!lightsBtn.childNodes.length) lightsBtn.appendChild(buildLightsIcon());

    themeBtn.innerHTML = '';
    themeBtn.appendChild(buildThemeIcon(state.hallTheme));

    const muted = Boolean(isMuted());
    muteOn.classList.toggle('hidden', muted);
    muteOff.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
    sound.setMuted(muted);
  }

  function buildGarageDrawer() {
    if (!garageDrawer) return;
    if (!garageBuilt) {
      garageBuilt = true;
      garageDrawer.innerHTML = '';
      const grid = document.createElement('div');
      grid.className = 'cw-garage-grid';
      for (const v of VEHICLES) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'cw-car-card';
        card.dataset.vehicleId = v.id;
        card.setAttribute('aria-label', v.label);
        card.appendChild(makeMiniVehicleSvg(v));
        card.addEventListener('click', () => {
          sound.setMuted(isMuted());
          sound.resume();
          dispatch({ type: 'selectVehicle', id: v.id });
        });
        grid.appendChild(card);
      }
      garageDrawer.appendChild(grid);
    }
    garageDrawer.classList.toggle('hidden', !state.garageOpen);
    for (const card of garageDrawer.querySelectorAll('.cw-car-card')) {
      card.setAttribute('aria-current', card.dataset.vehicleId === state.vehicleId ? 'true' : 'false');
    }
  }

  function bindHoldButton(btn, dir) {
    const startHold = (ev) => {
      ev.preventDefault();
      sound.setMuted(isMuted());
      sound.resume();
      btn.classList.add('is-held');
      dispatch({ type: 'setPortalMove', dir });
    };
    const stopHold = () => {
      if (!btn.classList.contains('is-held')) return;
      btn.classList.remove('is-held');
      dispatch({ type: 'setPortalMove', dir: 0 });
    };
    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', stopHold);
    btn.addEventListener('pointercancel', stopHold);
    btn.addEventListener('pointerleave', stopHold);
    btn.addEventListener('contextmenu', (ev) => ev.preventDefault());
  }

  function buildDock() {
    if (dockBuilt) return;
    dockBuilt = true;
    dock.innerHTML = '';

    const rowTools = document.createElement('div');
    rowTools.className = 'cw-cockpit-row';
    for (const id of ['water', 'foam', 'brush', 'wheelBrush', 'underbody', 'dryer']) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `cw-tool-${id}`;
      btn.className = 'cw-tool-btn';
      btn.dataset.tool = id;
      btn.setAttribute('aria-label', TOOL_LABELS[id]);
      btn.setAttribute('aria-pressed', 'false');
      btn.appendChild(makeIcon(id));
      btn.addEventListener('click', () => {
        sound.setMuted(isMuted());
        sound.resume();
        dispatch({ type: 'toggleTool', tool: id });
      });
      rowTools.appendChild(btn);
    }

    const rowCtrl = document.createElement('div');
    rowCtrl.className = 'cw-cockpit-row';

    const leftBtn = document.createElement('button');
    leftBtn.type = 'button';
    leftBtn.id = 'cw-portal-left';
    leftBtn.className = 'cw-ctrl-btn';
    leftBtn.setAttribute('aria-label', 'Portal nach links fahren');
    leftBtn.appendChild(makeIcon('left'));
    bindHoldButton(leftBtn, -1);

    const sweepBtn = document.createElement('button');
    sweepBtn.type = 'button';
    sweepBtn.id = 'cw-portal-sweep';
    sweepBtn.className = 'cw-ctrl-btn';
    sweepBtn.setAttribute('aria-label', 'Pendel-Automatik umschalten');
    sweepBtn.setAttribute('aria-pressed', 'false');
    sweepBtn.appendChild(makeIcon('sweep'));
    sweepBtn.addEventListener('click', () => {
      sound.setMuted(isMuted());
      sound.resume();
      dispatch({ type: 'toggleAutoSweep' });
    });

    const rightBtn = document.createElement('button');
    rightBtn.type = 'button';
    rightBtn.id = 'cw-portal-right';
    rightBtn.className = 'cw-ctrl-btn';
    rightBtn.setAttribute('aria-label', 'Portal nach rechts fahren');
    rightBtn.appendChild(makeIcon('right'));
    bindHoldButton(rightBtn, 1);

    const foamColorBtn = document.createElement('button');
    foamColorBtn.type = 'button';
    foamColorBtn.id = 'cw-foam-color';
    foamColorBtn.className = 'cw-ctrl-btn';
    foamColorBtn.setAttribute('aria-label', 'Schaumfarbe wechseln');
    const swatch = document.createElement('span');
    swatch.className = 'cw-foam-swatch cw-foam-swatch-white';
    foamColorBtn.appendChild(swatch);
    foamColorBtn.addEventListener('click', () => {
      sound.setMuted(isMuted());
      sound.resume();
      dispatch({ type: 'cycleFoamColor' });
    });

    const doorBtn = document.createElement('button');
    doorBtn.type = 'button';
    doorBtn.id = 'cw-door';
    doorBtn.className = 'cw-ctrl-btn';
    doorBtn.setAttribute('aria-label', 'Rolltor oeffnen oder schliessen');
    doorBtn.setAttribute('aria-pressed', 'false');
    doorBtn.appendChild(makeIcon('door'));
    doorBtn.addEventListener('click', () => {
      sound.setMuted(isMuted());
      sound.resume();
      dispatch({ type: 'toggleDoor' });
    });

    const nextCarBtn = document.createElement('button');
    nextCarBtn.type = 'button';
    nextCarBtn.id = 'cw-next-car';
    nextCarBtn.className = 'cw-ctrl-btn';
    nextCarBtn.setAttribute('aria-label', 'Naechstes Fahrzeug');
    nextCarBtn.appendChild(makeIcon('nextCar'));
    nextCarBtn.addEventListener('click', () => {
      sound.setMuted(isMuted());
      sound.resume();
      dispatch({ type: 'nextVehicle' });
    });

    rowCtrl.append(leftBtn, sweepBtn, rightBtn, foamColorBtn, doorBtn, nextCarBtn);
    dock.append(rowTools, rowCtrl);
  }

  function syncDock() {
    if (!dockBuilt) buildDock();
    for (const btn of dock.querySelectorAll('.cw-tool-btn')) {
      const id = btn.dataset.tool;
      btn.setAttribute('aria-pressed', state.tools[id] ? 'true' : 'false');
    }
    const sweepBtn = dock.querySelector('#cw-portal-sweep');
    if (sweepBtn) sweepBtn.setAttribute('aria-pressed', state.portalAutoSweep ? 'true' : 'false');
    const doorBtn = dock.querySelector('#cw-door');
    if (doorBtn) doorBtn.setAttribute('aria-pressed', state.doorOpen > 0.5 ? 'true' : 'false');
    const swatch = dock.querySelector('.cw-foam-swatch');
    if (swatch) swatch.className = `cw-foam-swatch cw-foam-swatch-${state.foamColor}`;
    const foamColorBtn = dock.querySelector('#cw-foam-color');
    if (foamColorBtn) {
      foamColorBtn.setAttribute('aria-label', `${FOAMS[state.foamColor]?.label || 'Schaumfarbe'} wechseln`);
    }
    buildGarageDrawer();
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(120, Math.round(rect.width || stage.clientWidth || 360));
    height = Math.max(120, Math.round(rect.height || stage.clientHeight || 420));
    const nativeDpr = Math.min(2, window.devicePixelRatio || 1);
    const tierCap = (QUALITY_TIERS[fx.qualityTier] || QUALITY_TIERS[2]).maxDpr;
    dpr = nativeDpr;
    activeDpr = Math.min(nativeDpr, tierCap);
    canvas.width = Math.round(width * activeDpr);
    canvas.height = Math.round(height * activeDpr);
  }

  function getSceneMetrics() {
    const floorY = height * 0.84;
    const carW = Math.min(width * 0.74, 320);
    const carH = Math.min(carW * 0.44, height * 0.34);
    const parkLeft = width * 0.5 - carW / 2;
    const carCenterX = state.carX * width;
    const carLeft = carCenterX - carW / 2;
    const carTop = floorY - carH;
    const portalPx = parkLeft + fx.portalUVisual * carW;
    const vehicle = VEHICLE_MAP[state.vehicleId] || VEHICLES[0];
    const contourY = floorY - sampleSmoothContour(vehicle, fx.portalUVisual) * carH;
    const wheelR = Math.max(18, Math.min(28, carW * 0.090));
    return { floorY, carW, carH, parkLeft, carCenterX, carLeft, carTop, portalPx, contourY, wheelR, vehicle };
  }

  function getSteeringWheelMetrics() {
    const dashY = height * 0.67;
    const cx = width / 2;
    const cy = dashY + (height - dashY) * 0.54;
    const r = Math.min(68, Math.max(46, Math.min(width * 0.175, (height - dashY) * 0.42)));
    return { dashY, cx, cy, r };
  }

  function drawRollDoors(floorY) {
    const mood = HALL_MOODS[state.hallTheme] || HALL_MOODS.day;
    const doorW = Math.max(22, width * 0.058);
    const maxH = floorY - 16;
    const closedH = Math.max(0, maxH * (1 - fx.doorVisual * 0.88));
    for (const side of [0, 1]) {
      const x = side === 0 ? 0 : width - doorW;
      ctx.fillStyle = '#334155';
      ctx.fillRect(side === 0 ? doorW - 2 : x - 3, 14, 5, maxH + 2);
      if (closedH > 3) {
        for (let sy = 14; sy < 14 + closedH; sy += 16) {
          const sh = Math.min(16, 14 + closedH - sy);
          ctx.fillStyle = mood.door;
          ctx.fillRect(x, sy, doorW, sh - 1.5);
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.fillRect(x, sy, doorW, 2);
          ctx.fillStyle = 'rgba(15,23,42,0.28)';
          ctx.fillRect(x, sy + sh - 1.5, doorW, 1.5);
        }
        const bh = Math.min(9, closedH);
        const by = 14 + closedH - bh;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x, by, doorW, bh);
        ctx.fillStyle = '#0f172a';
        for (let sx = x; sx < x + doorW; sx += 10) {
          ctx.fillRect(sx, by, 5, bh);
        }
      }
      ctx.strokeStyle = mood.doorEdge;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x, 14, doorW, Math.max(2, closedH));
    }
  }

  /**
   * Ampel auf der LINKEN oberen Seitenwand (sicher unterhalb der Kopfzeile,
   * weit weg vom geparkten Portal rechts -> wird nie verdeckt!).
   */
  function drawTrafficLight() {
    const x = Math.max(36, width * 0.115);
    const y = Math.max(118, height * 0.24);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, y - 6, x - 18, 9);

    roundRect(ctx, x - 19, y - 46, 38, 90, 10);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    const lights = [
      { key: 'stop', cy: y - 26, on: '#ef4444', off: '#450a0a' },
      { key: 'amber', cy: y - 1, on: '#facc15', off: '#422006' },
      { key: 'green', cy: y + 24, on: '#22c55e', off: '#052e16' },
    ];
    for (const l of lights) {
      const active = state.trafficLight === l.key;
      if (active) {
        const ws = art.getLightWash(l.on);
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.drawImage(ws, x - 26, l.cy - 26, 52, 52);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(x, l.cy, 9.5, 0, TAU);
      ctx.fillStyle = active ? l.on : l.off;
      ctx.fill();
      ctx.fillStyle = active ? 'rgba(255,255,255,0.60)' : 'rgba(255,255,255,0.16)';
      ctx.beginPath();
      ctx.ellipse(x - 3, l.cy - 3.5, 3.8, 1.8, -0.45, 0, TAU);
      ctx.fill();
      if (l.key === 'green' && active) {
        ctx.strokeStyle = '#052e16';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(x - 4, l.cy);
        ctx.lineTo(x + 4, l.cy);
        ctx.moveTo(x + 1, l.cy - 3.5);
        ctx.lineTo(x + 4.5, l.cy);
        ctx.lineTo(x + 1, l.cy + 3.5);
        ctx.stroke();
      }
    }
  }

  function drawVehicleComposite(targetCtx, m, nowMs, isReflection = false) {
    const { floorY, carW, carH, carLeft, carCenterX, wheelR, vehicle } = m;
    const bodySprite = art.getVehicleSprite(vehicle, carW, carH, activeDpr, state.hallTheme);
    const pad = bodySprite.pad;

    // Vorbacken des naechsten Autos in der Leerlaufphase (kein Ruckler beim Wechsel)
    if (!isReflection) {
      const idx = VEHICLES.findIndex((v) => v.id === vehicle.id);
      const nextV = VEHICLES[(idx + 1) % VEHICLES.length];
      art.scheduleIdleBake(nextV, carW, carH, activeDpr, state.hallTheme);
    }

    const avgSusp = (fx.suspFront + fx.suspRear) * 0.5 + fx.sheetTremor;
    const pitch = (fx.suspFront - fx.suspRear) / Math.max(80, carW * 0.65);

    if (!isReflection) {
      // Zweistufiger Kontaktschatten
      targetCtx.fillStyle = 'rgba(15, 23, 42, 0.34)';
      targetCtx.beginPath();
      targetCtx.ellipse(carCenterX, floorY + 2, carW * 0.49, 10, 0, 0, TAU);
      targetCtx.fill();
      targetCtx.fillStyle = 'rgba(2, 6, 23, 0.44)';
      targetCtx.beginPath();
      targetCtx.ellipse(carCenterX, floorY + 1, carW * 0.40, 5, 0, 0, TAU);
      targetCtx.fill();
    }

    targetCtx.save();
    targetCtx.translate(carCenterX, floorY);
    targetCtx.rotate(pitch);
    targetCtx.translate(-carCenterX, -floorY + avgSusp);

    // 1. Vorgerenderte 3D-Karosserie (Normal-Map + Umgebungsspiegelung)
    targetCtx.drawImage(
      bodySprite.canvas,
      carLeft - pad,
      floorY - carH - pad,
      bodySprite.cssW,
      bodySprite.cssH
    );

    if (!isReflection) {
      // 2. Schmutz-Rauschmaske (max 15 Hz neu gezeichnet)
      const dirtC = art.getDirtCanvas(vehicle, state, carW, carH, activeDpr, nowMs);
      targetCtx.drawImage(dirtC, carLeft - pad, floorY - carH - pad, bodySprite.cssW, bodySprite.cssH);

      // 3. Brauner Schmutz-Ablauf unter bearbeiteten Stellen
      if (fx.runoffStreaks.length > 0) {
        for (const rs of fx.runoffStreaks) {
          const rx = carLeft + rs.xNorm * carW;
          const topY = floorY - sampleSmoothContour(vehicle, rs.xNorm) * carH + carH * (rs.yFrac - 0.15);
          targetCtx.fillStyle = `rgba(92, 64, 42, ${(rs.alpha * 0.65).toFixed(2)})`;
          targetCtx.fillRect(rx - 1.5, Math.min(floorY - 10, topY), 3, Math.min(floorY - topY, rs.len * carH));
        }
      }

      // 4. Dichte, opake cremige Schaummasse aus 3-Groessen-Schaumballen
      const puffs = art.getFoamPuffs(state.foamColor);
      const zoneW = carW / ZONE_COUNT;
      for (let i = 0; i < ZONE_COUNT; i += 1) {
        const z = state.zones[i];
        if (!z || z.foam <= 0.04) continue;
        const u = (i + 0.5) / ZONE_COUNT;
        const cx = carLeft + u * carW;
        const topY = floorY - sampleSmoothContour(vehicle, u) * carH;
        const sag = fx.foamSag[i] * 8 + fx.foamSlide[i] * 14 * z.foam;
        const puffA = Math.min(1, z.foam * 1.15);
        targetCtx.save();
        targetCtx.globalAlpha = puffA;
        // Dach-Ballen (gross)
        const big = puffs[2];
        const bSize = zoneW * 1.15 * (0.72 + z.foam * 0.36);
        targetCtx.drawImage(big, cx - bSize / 2, topY - bSize * 0.18 + sag * 0.35, bSize, bSize);
        // Seiten-Ballen (mittel)
        const mid = puffs[1];
        const mSize = zoneW * 0.88 * (0.7 + z.foam * 0.38);
        targetCtx.drawImage(mid, cx - mSize / 2 + (i % 2 ? 5 : -5), topY + carH * 0.18 + sag, mSize, mSize);
        // Tropfen-Ballen (klein)
        if (z.foam > 0.32) {
          const sm = puffs[0];
          const sSize = zoneW * 0.52;
          targetCtx.drawImage(sm, cx - sSize / 2 - 4, topY + carH * 0.42 + sag * 1.35, sSize, sSize);
        }
        // Regenbogen-Farbverlauf dezent als weiche Schicht
        if (state.foamColor === 'rainbow') {
          targetCtx.globalAlpha = z.foam * 0.38;
          targetCtx.fillStyle = RAINBOW_HEX[(i + Math.floor(state.time * 1.2)) % RAINBOW_HEX.length];
          targetCtx.beginPath();
          targetCtx.arc(cx, topY + carH * 0.22 + sag * 0.5, zoneW * 0.62, 0, TAU);
          targetCtx.fill();
        }
        targetCtx.restore();
      }

      // 5. Nasse Perlen & wandernder Klarlack-/Wachs-Glanzstreifen
      let wetAvg = 0;
      let waxAvg = 0;
      for (let i = 0; i < ZONE_COUNT; i += 1) {
        wetAvg += state.zones[i].wetness;
        waxAvg += state.zones[i].wax;
      }
      wetAvg /= ZONE_COUNT;
      waxAvg /= ZONE_COUNT;

      if (wetAvg > 0.08) {
        targetCtx.save();
        targetCtx.fillStyle = `rgba(12, 74, 110, ${(wetAvg * 0.10).toFixed(2)})`;
        targetCtx.fillRect(carLeft + 4, floorY - carH * 0.78, carW - 8, carH * 0.66);
        targetCtx.fillStyle = `rgba(255, 255, 255, ${(wetAvg * 0.78).toFixed(2)})`;
        for (let i = 0; i < ZONE_COUNT; i += 1) {
          const zw = state.zones[i].wetness;
          if (zw <= 0.10) continue;
          const dx = carLeft + (i + 0.5) * zoneW;
          const dy = floorY - carH * 0.35 + ((fx.time * 22 + i * 11) % 24);
          targetCtx.beginPath();
          targetCtx.arc(dx, dy, 2.0, 0, TAU);
          targetCtx.fill();
        }
        targetCtx.restore();
      }

      if (waxAvg > 0.18 || state.celebratedClean) {
        targetCtx.save();
        const sweepU = ((fx.time * 0.38) % 1.6) - 0.3;
        const sx = carLeft + sweepU * carW;
        targetCtx.globalAlpha = waxAvg > 0.18 ? 0.34 : 0.24;
        targetCtx.fillStyle = waxAvg > 0.18 ? '#fef9c3' : '#ffffff';
        targetCtx.beginPath();
        targetCtx.moveTo(sx - 18, floorY - carH);
        targetCtx.lineTo(sx + 10, floorY - carH);
        targetCtx.lineTo(sx - 24, floorY - 12);
        targetCtx.lineTo(sx - 52, floorY - 12);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.restore();
      }

      // 6. Feuerwehr-Blaulicht & Scheinwerfer-Wash
      if (vehicle.hasBeacon && state.beaconTimer > 0 && Math.floor(state.time * 9) % 2 === 0) {
        const ws = art.getLightWash('#38bdf8');
        targetCtx.save();
        targetCtx.globalAlpha = 0.85;
        targetCtx.drawImage(ws, carLeft + carW * 0.8 - 54, floorY - carH - 54, 108, 108);
        targetCtx.restore();
      }
      if (state.hornFlash > 0) {
        const ws = art.getLightWash('#fef08a');
        targetCtx.save();
        targetCtx.globalAlpha = Math.min(0.8, state.hornFlash);
        targetCtx.drawImage(ws, carLeft + carW - 14, floorY - carH * 0.42 - 58, 140, 116);
        targetCtx.restore();
      }
    }

    targetCtx.restore();

    // 7. 2-Ebenen-Raeder fest auf dem Boden (drehendes Rad + stehendes Glanzlicht)
    const caliper = vehicle.hasBeacon ? '#dc2626' : '#f59e0b';
    const wheelSprites = art.getWheelSprites(wheelR, activeDpr, caliper);
    const wheelY = floorY - wheelR + 1;
    const halfW = wheelSprites.sizeCss / 2;

    for (let wi = 0; wi < vehicle.wheelPositions.length; wi += 1) {
      const wx = carLeft + vehicle.wheelPositions[wi] * carW;
      targetCtx.save();
      targetCtx.translate(wx, wheelY);
      targetCtx.rotate(fx.wheelAngle);
      targetCtx.drawImage(wheelSprites.spinCanvas, -halfW, -halfW, wheelSprites.sizeCss, wheelSprites.sizeCss);
      targetCtx.restore();

      targetCtx.drawImage(wheelSprites.overlayCanvas, wx - halfW, wheelY - halfW, wheelSprites.sizeCss, wheelSprites.sizeCss);

      const wd = state.wheelDirt[wi] ?? 0;
      if (!isReflection && wd > 0.05) {
        targetCtx.save();
        targetCtx.globalAlpha = Math.min(0.82, wd * 0.82);
        targetCtx.fillStyle = '#5c4033';
        targetCtx.beginPath();
        targetCtx.arc(wx, wheelY, wheelR * 0.56, 0, TAU);
        targetCtx.fill();
        targetCtx.restore();
      }
    }
  }

  function drawPortalBack(m) {
    const px = m.portalPx;
    const topY = height * 0.11;
    // Hintere Seitenbuersten-Saeule
    if (fx.brushDeployVisual > 0.05) {
      const sh = m.carH * 0.78 * fx.brushDeployVisual;
      const sideSprite = art.getSideBrushSprite(36, Math.max(24, m.carH * 0.78), activeDpr);
      const sway = Math.sin(fx.rollerAngle * 1.4) * 3.5 * fx.rollerRpm;
      ctx.drawImage(sideSprite, px - 28 + sway, m.floorY - sh - 12, 34, sh);
    }

    // Hintere Stahlsaeule & Energiekette
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(px - 22, topY + 12, 10, m.floorY - topY - 12);
    ctx.fillRect(px + 12, topY + 12, 10, m.floorY - topY - 12);

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(width * 0.06, height * 0.08);
    ctx.bezierCurveTo(width * 0.06, topY - 18, px - 38, topY - 28, px - 10, topY);
    ctx.stroke();
  }

  function drawPortalFront(m) {
    const px = m.portalPx;
    const topY = height * 0.11;
    const { floorY, carLeft, carW, carH, contourY, wheelR, vehicle } = m;
    const t = state.tools;
    const parked = state.carState === 'parked';

    ctx.save();
    // Minimales Anfahr-/Brems-Rucken
    ctx.translate(px, floorY);
    ctx.rotate(fx.portalLurch);
    ctx.translate(-px, -floorY);

    // Portal-Kontaktschatten auf Fahrzeugwand
    if (parked) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
      ctx.fillRect(px - 28, Math.max(topY + 20, contourY - 10), 10, Math.min(carH, floorY - contourY + 10));
    }

    // Lackierter Stahl-Quertraeger mit Schrauben
    roundRect(ctx, px - 34, topY - 8, 68, 30, 8);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    for (const bx of [px - 28, px + 28]) {
      ctx.beginPath();
      ctx.arc(bx, topY - 1, 1.8, 0, TAU);
      ctx.arc(bx, topY + 15, 1.8, 0, TAU);
      ctx.fill();
    }

    const lCol = ledColor(state, 0);
    roundRect(ctx, px - 22, topY + 4, 44, 7, 3.5);
    ctx.fillStyle = lCol;
    ctx.fill();

    // Vordere Stahlsaeulen mit LED-Band
    ctx.fillStyle = '#475569';
    ctx.fillRect(px - 25, topY + 22, 7, floorY - topY - 22);
    ctx.fillRect(px + 18, topY + 22, 7, floorY - topY - 22);
    ctx.fillStyle = lCol;
    ctx.globalAlpha = state.lightShow ? 0.85 : 0.35;
    ctx.fillRect(px - 23, topY + 26, 2.5, floorY - topY - 34);
    ctx.fillRect(px + 20.5, topY + 26, 2.5, floorY - topY - 34);
    ctx.globalAlpha = 1;

    // 1. Hochdruck-Wasserstrahl: dichter Kern, ausfransender Faecher, Aufprallkrone
    if (parked && t.water) {
      const targetY = Math.min(floorY, contourY + 6);
      ctx.save();
      for (let i = -2; i <= 2; i += 1) {
        const nx = px + i * 7;
        const spread = Math.sin(fx.time * 18 + i) * 3;
        ctx.fillStyle = 'rgba(186, 230, 253, 0.36)';
        ctx.beginPath();
        ctx.moveTo(nx - 1.5, topY + 24);
        ctx.lineTo(nx + i * 9 - 9 + spread, targetY);
        ctx.lineTo(nx + i * 9 + 9 + spread, targetY);
        ctx.lineTo(nx + 1.5, topY + 24);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(nx, topY + 24);
        ctx.lineTo(nx + i * 9 + spread, targetY);
        ctx.stroke();
      }
      ctx.drawImage(art.mistSprite, px - 42, targetY - 22, 84, 34);
      ctx.restore();
    }

    // 2. Unterboden-Strahlaufbau von unten (kein Dreieck-Keil, Wachs leicht golden)
    if (parked && t.underbody) {
      ctx.save();
      for (let i = -2; i <= 2; i += 1) {
        const bx = carLeft + carW * (0.5 + i * 0.16);
        const topJet = floorY - 36;
        ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
        ctx.beginPath();
        ctx.moveTo(bx - 2, floorY + 8);
        ctx.lineTo(bx - 12, topJet);
        ctx.lineTo(bx + 12, topJet);
        ctx.lineTo(bx + 2, floorY + 8);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.88)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx, floorY + 8);
        ctx.lineTo(bx + Math.sin(fx.time * 16 + i) * 3, topJet);
        ctx.stroke();
      }
      ctx.drawImage(art.mistSprite, carLeft + carW * 0.18, floorY - 24, carW * 0.64, 26);
      ctx.restore();
    }

    // 3. Dichter cremiger Schaum-Vorhang (kontinuierlicher Kern + 18 ueberlappende Ballen)
    if (parked && t.foam) {
      const puffs = art.getFoamPuffs(state.foamColor);
      const bottomY = Math.min(floorY, contourY + 24);
      const cH = Math.max(20, bottomY - (topY + 24));
      ctx.save();
      const baseFoamCol = FOAMS[state.foamColor]?.color || '#f8fafc';
      const foamGrad = state.foamColor === 'rainbow'
        ? (() => {
            const g = ctx.createLinearGradient(px - 22, topY + 24, px + 22, bottomY);
            g.addColorStop(0, '#fde047');
            g.addColorStop(0.32, '#f472b6');
            g.addColorStop(0.65, '#38bdf8');
            g.addColorStop(1, '#4ade80');
            return g;
          })()
        : baseFoamCol;
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = foamGrad;
      ctx.beginPath();
      ctx.moveTo(px - 19, topY + 24);
      for (let sy = 0; sy <= cH; sy += 22) {
        ctx.lineTo(px - 20 + Math.sin(fx.time * 7 + sy * 0.08) * 3.5, topY + 24 + sy);
      }
      for (let sy = cH; sy >= 0; sy -= 22) {
        ctx.lineTo(px + 20 + Math.cos(fx.time * 7 + sy * 0.08) * 3.5, topY + 24 + sy);
      }
      ctx.closePath();
      ctx.fill();

      const count = 18;
      for (let i = 0; i < count; i += 1) {
        const frac = i / (count - 1);
        const py = topY + 28 + frac * (cH - 6);
        const puff = puffs[(i + 1) % 3];
        const s = 26 + (i % 3) * 6;
        const wob = Math.sin(fx.time * 6 + i * 0.9) * 8;
        ctx.drawImage(puff, px - s / 2 + wob, py - s / 2, s, s);
      }
      // Aufprall-Schaumkissen auf der Fahrzeugkontur
      const big = puffs[2];
      for (let k = -1; k <= 1; k += 1) {
        ctx.drawImage(big, px + k * 18 - 22, bottomY - 22, 44, 34);
      }
      ctx.restore();
    }

    // 4. Vordere Seitenbuerste + 16-Frame-Textil-Dachwalze mit Kreis-Kontur-Kontakt
    if (fx.brushDeployVisual > 0.04) {
      const rollerR = Math.max(24, Math.min(34, carH * 0.28));
      const rollerData = art.getRollerSprites(rollerR, activeDpr);
      const safeCenterY = computeRollerContactY(vehicle, fx.portalUVisual, rollerR, carW, carH, floorY);
      const parkedY = topY + 46;
      const targetY = Math.max(parkedY, safeCenterY);
      if (fx.rollerY === null) fx.rollerY = parkedY;
      fx.rollerY += (parkedY + (targetY - parkedY) * fx.brushDeployVisual - fx.rollerY) * 0.22;
      const ry = fx.rollerY;

      // Doppel-Teleskoparme
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(px - 14, topY + 22);
      ctx.lineTo(px - 14, ry);
      ctx.moveTo(px + 14, topY + 22);
      ctx.lineTo(px + 14, ry);
      ctx.stroke();

      // 16-Frame-Motion-Blur-Mischung bei Rotation, schlaffe Ruhe-Walze im Stand
      const half = rollerData.sizeCss / 2;
      if (fx.rollerRpm < 0.06) {
        ctx.drawImage(rollerData.idleCanvas, px - half, ry - half, rollerData.sizeCss, rollerData.sizeCss);
      } else {
        const fFloat = (((fx.rollerAngle % TAU) + TAU) % TAU) / TAU * rollerData.frames.length;
        const f0 = Math.floor(fFloat) % rollerData.frames.length;
        const f1 = (f0 + 1) % rollerData.frames.length;
        const blend = fFloat - Math.floor(fFloat);
        ctx.drawImage(rollerData.frames[f0], px - half, ry - half, rollerData.sizeCss, rollerData.sizeCss);
        ctx.save();
        ctx.globalAlpha = Math.max(0.22, blend * fx.rollerRpm * 0.65);
        ctx.drawImage(rollerData.frames[f1], px - half, ry - half, rollerData.sizeCss, rollerData.sizeCss);
        ctx.restore();
      }

      // Vordere Seitenbuersten-Saeule
      const sh = carH * 0.72 * fx.brushDeployVisual;
      const sideSprite = art.getSideBrushSprite(36, Math.max(24, carH * 0.72), activeDpr);
      const sway = Math.cos(fx.rollerAngle * 1.4) * 3.5 * fx.rollerRpm;
      ctx.drawImage(sideSprite, px - 10 + sway, floorY - sh - 12, 34, sh);
    } else {
      fx.rollerY = null;
    }

    // 5. Felgenbuerste mit Gelenkarm
    if (fx.wheelBrushVisual > 0.05) {
      const wy = floorY - wheelR + 1;
      let targetBx = px;
      for (const wu of vehicle.wheelPositions) {
        if (Math.abs(fx.portalUVisual - wu) < 0.24) {
          targetBx = carLeft + wu * carW;
          break;
        }
      }
      const bx = px + (targetBx - px) * fx.wheelBrushVisual;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px, floorY - 8);
      ctx.lineTo(bx, wy);
      ctx.stroke();

      ctx.save();
      ctx.translate(bx, wy);
      ctx.scale(fx.wheelBrushVisual, fx.wheelBrushVisual);
      ctx.rotate(-fx.rollerAngle * 1.6);
      ctx.beginPath();
      ctx.arc(0, 0, wheelR * 0.88, 0, TAU);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 7;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, wheelR * 0.40, 0, TAU);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.restore();
    }

    // 6. Trockner: Wirkung steht im Fokus, Luftlinien nur ganz zart
    if (fx.dryerVisual > 0.04) {
      const parkedBarY = topY + 46;
      const targetBarY = Math.max(parkedBarY, contourY - 34);
      const barY = parkedBarY + (targetBarY - parkedBarY) * fx.dryerVisual;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px - 8, topY + 22);
      ctx.lineTo(px - 8, barY);
      ctx.moveTo(px + 8, topY + 22);
      ctx.lineTo(px + 8, barY);
      ctx.stroke();
      roundRect(ctx, px - 36, barY - 11, 72, 20, 8);
      ctx.fillStyle = '#4338ca';
      ctx.fill();
      ctx.strokeStyle = '#c7d2fe';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (t.dryer) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 1.4;
        for (let i = -2; i <= 2; i += 1) {
          const off = (fx.time * 140 + i * 20) % 36;
          ctx.beginPath();
          ctx.moveTo(px + i * 10, barY + 11);
          ctx.lineTo(px + i * 13, Math.min(floorY - 6, barY + 28 + off * 0.5));
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Schienenwagen mit drehenden Rollen
    roundRect(ctx, px - 32, floorY - 9, 64, 15, 4);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(px - 26, floorY - 6, 52, 4);
    for (const rx of [px - 20, px + 20]) {
      ctx.save();
      ctx.translate(rx, floorY + 2);
      ctx.rotate(fx.portalWheelAngle);
      ctx.beginPath();
      ctx.arc(0, 0, 4.8, 0, TAU);
      ctx.fillStyle = '#cbd5e1';
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3.5, 0);
      ctx.lineTo(3.5, 0);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawParticles() {
    const puffs = art.getFoamPuffs(state.foamColor);
    for (let i = 0; i < MAX_FX_PARTICLES; i += 1) {
      const p = fx.pool[i];
      if (!p.active) continue;
      const a = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      if (p.kind === 'bubble') {
        ctx.globalAlpha = a * 0.88;
        const s = p.r * 2.15;
        ctx.drawImage(art.bubbleSprite, p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.kind === 'foam') {
        ctx.globalAlpha = a * 0.94;
        const puff = puffs[p.sizeIdx % 3];
        const s = p.r * 2.2;
        ctx.drawImage(puff, p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.kind === 'mist') {
        ctx.globalAlpha = a * 0.36;
        const s = p.r * 2;
        ctx.drawImage(art.mistSprite, p.x - s / 2, p.y - s / 2, s, s);
      } else if (p.kind === 'sparkle') {
        ctx.globalAlpha = a;
        const s = p.r * 2.8;
        ctx.drawImage(art.sparkleSprite, p.x - s / 2, p.y - s / 2, s, s);
      } else {
        ctx.globalAlpha = a * 0.86;
        ctx.strokeStyle = p.colorIdx === 1 ? '#fef08a' : '#e0f2fe';
        ctx.lineWidth = Math.max(1.4, p.r * 0.9);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.028, p.y - p.vy * 0.028);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawFloorReflection(m, nowMs) {
    const floorH = Math.max(20, height - m.floorY);
    const tier = QUALITY_TIERS[fx.qualityTier] || QUALITY_TIERS[2];
    const refC = art.getReflectionCanvas(width, floorH);
    const rctx = refC.getContext('2d');
    const rw = refC.width;
    const rh = refC.height;

    rctx.setTransform(1, 0, 0, 1, 0, 0);
    rctx.clearRect(0, 0, rw, rh);
    rctx.save();
    // Exaktes Spiegeln an y = m.floorY -> y_ref = 0 (halbe Aufloesung!)
    rctx.translate(0, m.floorY * 0.5);
    rctx.scale(0.5, -0.5);
    drawVehicleComposite(rctx, m, nowMs, true);
    // Dezente Portal-Spiegelung
    rctx.fillStyle = ledColor(state, 0);
    rctx.globalAlpha = state.lightShow ? 0.42 : 0.20;
    rctx.fillRect(m.portalPx - 24, height * 0.12, 8, m.floorY - height * 0.12);
    rctx.fillRect(m.portalPx + 16, height * 0.12, 8, m.floorY - height * 0.12);
    rctx.restore();

    // Spiegelbild in wellenverzerrten Streifen auf den nassen Boden legen
    const strips = tier.waveStrips;
    const sh = floorH / strips;
    const srcH = rh / strips;
    const clarity = 0.14 + fx.floorWetness * (state.hallTheme === 'neon' ? 0.46 : 0.34);
    for (let i = 0; i < strips; i += 1) {
      const fade = 1 - i / strips;
      const wave = fx.reducedMotion ? 0 : Math.sin(fx.time * 4 + i * 0.85) * (1.2 + fx.floorWetness * 2.2);
      ctx.save();
      ctx.globalAlpha = clarity * fade * fade;
      ctx.drawImage(refC, 0, i * srcH, rw, srcH, wave, m.floorY + i * sh, width, sh + 0.6);
      ctx.restore();
    }
  }

  function drawOutside(nowMs) {
    const hall = art.getHallBackdrop(width, height, activeDpr, state.hallTheme);
    ctx.drawImage(hall.canvas, 0, 0, width, height);

    const m = getSceneMetrics();
    const mood = HALL_MOODS[state.hallTheme] || HALL_MOODS.day;

    // Farbiges LED-Licht auf Wand & Boden per Lichtsprite
    if (state.lightShow) {
      const ws = art.getLightWash(ledColor(state, 1));
      ctx.save();
      ctx.globalAlpha = state.hallTheme === 'neon' ? 0.55 : 0.22;
      ctx.drawImage(ws, m.portalPx - width * 0.42, height * 0.06, width * 0.84, height * 0.72);
      ctx.restore();
    }

    drawRollDoors(m.floorY);
    drawTrafficLight();

    // Wachsende/trocknende Pfuetzen & Tropfenringe
    ctx.save();
    for (let i = 0; i < fx.puddles.length; i += 1) {
      const pVal = fx.puddles[i];
      if (pVal < 0.10) continue;
      const px = width * (0.22 + i * 0.28);
      const py = m.floorY + 34 + (i % 2) * 18;
      ctx.fillStyle = `rgba(186, 230, 253, ${(pVal * 0.22).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(px, py, 28 + pVal * 26, 6 + pVal * 5, 0, 0, TAU);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.2;
    for (const rp of fx.ripples) {
      ctx.globalAlpha = Math.max(0, rp.life / rp.maxLife);
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r * 2.2, rp.r * 0.5, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();

    // Echtes wellenverzerrtes Spiegelbild auf dem Boden
    drawFloorReflection(m, nowMs);

    // Ablaufwasser im Gully
    if (state.tools.water || state.tools.foam || state.tools.underbody || fx.floorWetness > 0.4) {
      ctx.save();
      ctx.globalAlpha = state.tools.foam ? 0.75 : 0.48;
      ctx.fillStyle = state.tools.foam ? (FOAMS[state.foamColor]?.color || '#f8fafc') : '#7dd3fc';
      const flowX = width * 0.18 + ((fx.time * 90) % (width * 0.48));
      roundRect(ctx, flowX, m.floorY + 14, width * 0.16, 13, 3);
      ctx.fill();
      ctx.restore();
    }

    drawPortalBack(m);
    drawVehicleComposite(ctx, m, nowMs, false);
    drawPortalFront(m);
    drawParticles();

    if (mood.ambientDark > 0 && !state.lightShow) {
      ctx.fillStyle = `rgba(2, 6, 23, ${mood.ambientDark * 0.35})`;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function drawInside() {
    const vehicle = VEHICLE_MAP[state.vehicleId] || VEHICLES[0];
    const mood = HALL_MOODS[state.hallTheme] || HALL_MOODS.day;
    const sw = getSteeringWheelMetrics();
    const dashY = sw.dashY;
    const t = state.tools;

    ctx.save();
    ctx.translate(fx.cabinShakeX, fx.cabinShakeY);

    // Dieselbe Halle perspektivisch vor der Scheibe
    const hall = art.getHallBackdrop(width, height, activeDpr, state.hallTheme);
    ctx.drawImage(hall.canvas, 0, 0, width, dashY, 0, 0, width, dashY);

    // Portal naehert sich passend zu portalU
    const portalScale = 0.25 + Math.max(0, Math.min(1, fx.portalUVisual)) * 0.75;
    const archW = width * (0.28 + portalScale * 0.66);
    const archH = dashY * (0.34 + portalScale * 0.62);
    const archX = width * 0.5 - archW / 2;
    const archY = dashY * 0.44 - archH * 0.48;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 8 + portalScale * 10;
    ctx.strokeRect(archX, archY, archW, archH);
    ctx.strokeStyle = ledColor(state, 0);
    ctx.lineWidth = 3 + portalScale * 3;
    ctx.globalAlpha = state.lightShow ? 0.85 : 0.45;
    ctx.strokeRect(archX + 3, archY + 3, archW - 6, archH - 6);
    ctx.globalAlpha = 1;

    // Dauerhafte Scheiben-Ebene (Wasserfilm, Schaum, exakte Wischer-Freiraeumung)
    const wsC = art.getWindshieldCanvas(width, dashY);
    const wctx = wsC.getContext('2d');
    if (t.foam) {
      const puffs = art.getFoamPuffs(state.foamColor);
      wctx.globalAlpha = 0.14;
      const s = 44 + fx.rng() * 34;
      wctx.drawImage(puffs[Math.floor(fx.rng() * 3)], fx.rng() * width - s / 2, fx.rng() * dashY * 0.9 - s / 2, s, s);
      wctx.globalAlpha = 1;
    } else if (t.water || t.underbody) {
      wctx.fillStyle = 'rgba(186, 230, 253, 0.045)';
      wctx.fillRect(0, 0, width, dashY);
    } else if (t.dryer) {
      wctx.globalCompositeOperation = 'destination-out';
      wctx.fillStyle = 'rgba(0,0,0,0.06)';
      wctx.fillRect(0, 0, width, dashY);
      wctx.globalCompositeOperation = 'source-over';
    }

    const wAngle = state.wiperActive ? Math.sin(state.wiperPhase * Math.PI) * 1.25 : 0.06;
    if (state.wiperActive) {
      wctx.save();
      wctx.globalCompositeOperation = 'destination-out';
      wctx.strokeStyle = 'rgba(0,0,0,0.92)';
      wctx.lineWidth = 44;
      wctx.lineCap = 'round';
      for (const pivotX of [width * 0.24, width * 0.66]) {
        wctx.save();
        wctx.translate(pivotX, dashY - 4);
        wctx.rotate(-0.2 - wAngle);
        wctx.beginPath();
        wctx.moveTo(width * 0.06, -width * 0.03);
        wctx.lineTo(width * 0.28, -width * 0.16);
        wctx.stroke();
        wctx.restore();
      }
      wctx.restore();
    }
    ctx.drawImage(wsC, 0, 0, width, dashY);

    // Grosse Tropfen mit weicher kopfstehender Miniatur-Spiegelung der Halle
    const frontWet = state.zones.slice(5, 9).reduce((a, z) => a + z.wetness, 0) / 4;
    if (frontWet > 0.06 || t.water || t.foam || t.dryer) {
      ctx.save();
      for (let i = 0; i < fx.glassDrops.length; i += 1) {
        const d = fx.glassDrops[i];
        const dx = d.x * width;
        const dy = d.y * dashY;
        const ry = t.dryer ? d.r * 1.8 : d.r * 1.25;
        ctx.beginPath();
        ctx.ellipse(dx, dy, d.r, ry, 0, 0, TAU);
        ctx.fillStyle = 'rgba(224, 242, 254, 0.36)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        // Sanfter kopfstehender Boden-/Wand-Reflex in groesseren Tropfen
        if (d.r > 4.2) {
          ctx.globalAlpha = 0.28;
          ctx.fillStyle = mood.wallBottom;
          ctx.beginPath();
          ctx.arc(dx, dy - d.r * 0.24, d.r * 0.52, Math.PI, TAU);
          ctx.fill();
          ctx.fillStyle = mood.floorBottom;
          ctx.beginPath();
          ctx.arc(dx, dy + d.r * 0.20, d.r * 0.52, 0, Math.PI);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.beginPath();
        ctx.arc(dx - d.r * 0.28, dy - d.r * 0.30, Math.max(0.8, d.r * 0.24), 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Breite weiche ueberlappende Stoffbahnen bei Buerstenkontakt
    if (fx.brushDeployVisual > 0.06) {
      const sway = Math.sin(fx.rollerAngle * 1.3) * 26;
      const stripCols = ['#0369a1', '#e2e8f0', '#be185d', '#0284c7', '#f8fafc'];
      ctx.save();
      ctx.globalAlpha = 0.84 * fx.brushDeployVisual;
      for (let i = 0; i < 10; i += 1) {
        const bx = (i / 9) * width + sway + Math.sin(fx.time * 4 + i * 0.7) * 10;
        const len = dashY * fx.brushDeployVisual * (0.76 + Math.sin(fx.time * 3.5 + i) * 0.12);
        const col = stripCols[i % stripCols.length];
        ctx.strokeStyle = col;
        ctx.lineWidth = 42;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, -16);
        ctx.quadraticCurveTo(bx + Math.sin(fx.time * 5 + i) * 16, len * 0.5, bx - sway * 0.3, len);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 10;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Kurze Abdunklung, wenn die Dachwalze ueber die Scheibe rollt
    if (fx.cabinDarken > 0.02) {
      ctx.fillStyle = `rgba(2, 6, 23, ${fx.cabinDarken.toFixed(2)})`;
      ctx.fillRect(0, 0, width, dashY);
    }

    if (state.hornFlash > 0) {
      ctx.fillStyle = `rgba(254, 240, 138, ${(Math.min(0.32, state.hornFlash * 0.5)).toFixed(2)})`;
      ctx.fillRect(0, 0, width, dashY);
    }

    drawParticles();

    // Doppel-Scheibenwischer
    for (const pivotX of [width * 0.24, width * 0.66]) {
      ctx.save();
      ctx.translate(pivotX, dashY - 4);
      ctx.rotate(-0.2 - wAngle);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width * 0.22, -width * 0.13);
      ctx.stroke();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    // Vorgerendertes Cockpit (anthrazitfarbene A-Saeulen, Narbung, Instrumente mit Glas, Spiegel)
    const cockpit = art.getCockpitSprite(width, height, dashY, activeDpr, vehicle.bodyColor);
    ctx.drawImage(cockpit.canvas, 0, 0, width, height);

    if (state.lightShow) {
      const ws = art.getLightWash(ledColor(state, 2));
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.drawImage(ws, width * 0.15, dashY - 48, width * 0.7, 96);
      ctx.restore();
    }

    // 3D-Leder-Lenkrad mit Naht & Hup-Taster
    ctx.save();
    ctx.translate(sw.cx, sw.cy);
    if (state.hornFlash > 0) ctx.scale(1.06, 1.06);
    ctx.beginPath();
    ctx.arc(0, 0, sw.r, 0, TAU);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 19;
    ctx.stroke();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-sw.r + 10, 0);
    ctx.lineTo(sw.r - 10, 0);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, sw.r - 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, sw.r * 0.36, 0, TAU);
    ctx.fillStyle = state.hornFlash > 0 ? '#facc15' : vehicle.bodyColor;
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.fillStyle = state.hornFlash > 0 || vehicle.kind === 'van' || vehicle.kind === 'suv' ? '#0f172a' : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-8, -3);
    ctx.lineTo(-2, -3);
    ctx.lineTo(5, -8);
    ctx.lineTo(5, 8);
    ctx.lineTo(-2, 3);
    ctx.lineTo(-8, 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(5, 0, 5.5, -0.7, 0.7);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function render(nowMs) {
    ctx.setTransform(activeDpr, 0, 0, activeDpr, 0, 0);
    if (state.view === 'inside') {
      drawInside();
    } else {
      drawOutside(nowMs);
    }
  }

  function dispatch(action, { discrete = true } = {}) {
    const res = carwashAction(state, action);
    if (!res.ok) {
      diagnostics?.recordActionRejected('carwash', { action: action?.type || 'unknown' });
      return false;
    }
    state = res.state;
    if (discrete) diagnostics?.incrementStat('carwash', 'actions', 1);
    if (res.event === 'door') sound.doorMove();
    else if (res.event === 'tool') sound.buttonClick();
    else if (res.event === 'horn') sound.horn(VEHICLE_MAP[state.vehicleId]);
    else if (res.event === 'wiper') sound.wiperSwish();
    else if (res.event === 'foam') sound.bubblePop();
    else if (res.event === 'view') {
      diagnostics?.incrementStat('carwash', 'viewSwitches', 1);
      sound.setInterior(state.view === 'inside');
      sound.buttonClick();
    }

    if (['setHallTheme', 'cycleHallTheme', 'toggleLightShow', 'toggleView', 'setFoam', 'cycleFoamColor'].includes(action.type)) {
      savePrefs(state);
      updateTopButtons();
    } else if (action.type === 'toggleGarage' || action.type === 'closeGarage' || action.type === 'selectVehicle') {
      updateTopButtons();
    }

    const phaseTag = describeCarwashPhase(state);
    if (phaseTag !== lastPhaseSeen) {
      lastPhaseSeen = phaseTag;
      diagnostics?.recordPhaseChange('carwash', phaseTag);
    }
    syncDock();
    return true;
  }

  function handleCanvasPointerDown(ev) {
    if (!open || state.garageOpen) return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;

    if (popBubbleAt(fx, x, y, 14)) {
      sound.setMuted(isMuted());
      sound.resume();
      sound.bubblePop();
      return;
    }

    if (state.view === 'inside') {
      const sw = getSteeringWheelMetrics();
      if (Math.hypot(x - sw.cx, y - sw.cy) <= sw.r + 18) {
        sound.setMuted(isMuted());
        sound.resume();
        dispatch({ type: 'triggerHorn' });
      } else if (y < sw.dashY) {
        sound.setMuted(isMuted());
        sound.resume();
        dispatch({ type: 'triggerWiper' });
      }
      return;
    }

    pointerState = { startX: x, startY: y, dragged: false };
    try {
      canvas.setPointerCapture?.(ev.pointerId);
    } catch {
      // Optional
    }
  }

  function handleCanvasPointerMove(ev) {
    if (!open || !pointerState || state.view !== 'outside') return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    if (Math.abs(x - pointerState.startX) > 6) pointerState.dragged = true;
    if (pointerState.dragged) {
      const m = getSceneMetrics();
      dispatch({ type: 'setPortalU', u: (x - m.parkLeft) / Math.max(1, m.carW) }, { discrete: false });
    }
  }

  function handleCanvasPointerUp(ev) {
    if (!pointerState) return;
    const ps = pointerState;
    pointerState = null;
    if (!open || ps.dragged || state.view !== 'outside') return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const m = getSceneMetrics();
    const hitCar = x >= m.carLeft - 10 && x <= m.carLeft + m.carW + 10 && y >= m.carTop - 12 && y <= m.floorY + 6;
    sound.setMuted(isMuted());
    sound.resume();
    if (hitCar) dispatch({ type: 'triggerHorn' });
    else dispatch({ type: 'setPortalU', u: (x - m.parkLeft) / Math.max(1, m.carW) });
  }

  canvas.addEventListener('pointerdown', handleCanvasPointerDown);
  canvas.addEventListener('pointermove', handleCanvasPointerMove);
  canvas.addEventListener('pointerup', handleCanvasPointerUp);
  canvas.addEventListener('pointercancel', () => { pointerState = null; });

  closeBtn.addEventListener('click', () => closeGame());
  garageBtn.addEventListener('click', () => { sound.setMuted(isMuted()); sound.resume(); dispatch({ type: 'toggleGarage' }); });
  viewBtn.addEventListener('click', () => { sound.setMuted(isMuted()); sound.resume(); dispatch({ type: 'toggleView' }); });
  lightsBtn.addEventListener('click', () => { sound.setMuted(isMuted()); sound.resume(); dispatch({ type: 'toggleLightShow' }); });
  themeBtn.addEventListener('click', () => { sound.setMuted(isMuted()); sound.resume(); dispatch({ type: 'cycleHallTheme' }); });
  muteBtn.addEventListener('click', () => { onToggleMute(); updateTopButtons(); });

  function frame(ts) {
    if (!open) return;
    const rawDtMs = lastFrameAt ? ts - lastFrameAt : 16.6;
    lastFrameAt = ts;
    if (rawDtMs > 120) {
      diagnostics?.recordSlowFrame('carwash', rawDtMs, { phase: describeCarwashPhase(state), view: state.view });
    }
    const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
    pushPerf(perfSamplesFrame, rawDtMs);

    state = tickCarwash(state, dt);
    const m = getSceneMetrics();
    const dashY = getSteeringWheelMetrics().dashY;
    stepFx(fx, state, dt, { ...m, width, dashY });

    if (state.celebratedClean && !wasCelebrated) {
      wasCelebrated = true;
      sound.done(state.hallTheme);
    } else if (!state.celebratedClean) {
      wasCelebrated = false;
    }

    const phaseTag = describeCarwashPhase(state);
    if (phaseTag !== lastPhaseSeen) {
      lastPhaseSeen = phaseTag;
      diagnostics?.recordPhaseChange('carwash', phaseTag);
    }

    sound.update(state);

    const rStart = performance.now();
    render(ts);
    const renderMs = performance.now() - rStart;
    pushPerf(perfSamplesRender, renderMs);

    const prevTier = fx.qualityTier;
    if (updateQualityTier(fx, renderMs, dt) !== prevTier) {
      resize();
    }

    raf = requestAnimationFrame(frame);
  }

  function startLoop() {
    cancelAnimationFrame(raf);
    lastFrameAt = 0;
    raf = requestAnimationFrame(frame);
  }

  function openGame() {
    if (open) return;
    open = true;
    onOpen?.();
    diagnostics?.recordGameOpen('carwash', {
      phase: describeCarwashPhase(state),
      view: state.view,
      hallTheme: state.hallTheme,
    });
    root.classList.remove('hidden');
    sound.setMuted(isMuted());
    sound.setInterior(state.view === 'inside');
    sound.resume();
    updateTopButtons();
    syncDock();
    resize();
    if (!ignoringBackPop && !history.state?.carwashGame) {
      history.pushState({ carwashGame: true }, '');
    }
    startLoop();
  }

  function closeGame({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    pointerState = null;
    cancelAnimationFrame(raf);
    sound.stopAll();
    sound.suspend();
    diagnostics?.recordGameClose('carwash', { phase: describeCarwashPhase(state), view: state.view });
    root.classList.add('hidden');
    if (!fromHistory && history.state?.carwashGame) {
      ignoringBackPop = true;
      history.back();
    }
    onClose?.();
  }

  window.addEventListener('popstate', () => {
    if (ignoringBackPop) {
      ignoringBackPop = false;
      if (open && !history.state?.carwashGame) history.pushState({ carwashGame: true }, '');
      return;
    }
    closeGame({ fromHistory: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (!open) return;
    if (document.hidden) sound.suspend();
    else {
      sound.setMuted(isMuted());
      sound.resume();
      startLoop();
    }
  });

  new ResizeObserver(() => {
    if (open) resize();
  }).observe(stage);

  return {
    open: openGame,
    close: closeGame,
    isOpen: () => open,
  };
}
