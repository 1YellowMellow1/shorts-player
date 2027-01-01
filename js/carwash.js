/**
 * Portalwaschanlage: Canvas-2D-Renderer (Außenansicht mit Offscreen-Hallen-Cache
 * sowie Innenansicht durch die Windschutzscheibe), 8 vorwärts fahrende Vektor-Fahrzeuge
 * (u = 0 Heck links, u = 1 Front rechts), 4 Schmutzschichten, Offscreen-Blasen-Sprite,
 * Partikel-Pool (max. 90), Touch-Interaktion, WebAudio, Persistenz, popstate-Guard
 * und Diagnose-Anbindung. 100 % offline, 0 Emojis, lesefrei.
 */
import {
  VEHICLES,
  VEHICLE_MAP,
  PROGRAMS,
  FOAMS,
  HALL_THEMES,
  createCarwashState,
  carwashAction,
  tickCarwash,
  sampleVehicleContour,
} from './carwash-logic.js';
import { createCarwashSound } from './carwash-sound.js';

const PREFS_KEY = 'shorts_player_carwash_prefs_v1';
const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';
const MAX_PARTICLES = 90;
const PROGRAM_ORDER = ['quick', 'standard', 'deluxe'];
const FOAM_ORDER = ['white', 'pink', 'blue', 'rainbow'];
const RAINBOW_COLORS = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#06b6d4', '#6366f1', '#ec4899'];

const STATION_LABELS = {
  prewash: 'Vorwäsche',
  foam: 'Aktivschaum',
  brush: 'Waschbürsten',
  rinse: 'Klarspülen',
  dry: 'Trockner',
};

const HALL_PALETTES = {
  day: {
    skyTop: '#38bdf8',
    skyBottom: '#e0f2fe',
    wallTop: '#f1f5f9',
    wallBottom: '#dbeafe',
    tileLine: 'rgba(100, 116, 139, 0.22)',
    floorTop: '#94a3b8',
    floorBottom: '#475569',
    beam: '#334155',
    door: '#cbd5e1',
    doorEdge: '#64748b',
    ambientDark: 0,
    ceilingLamp: '#fffbeb',
  },
  warm: {
    skyTop: '#fb923c',
    skyBottom: '#fef3c7',
    wallTop: '#fef9c3',
    wallBottom: '#fde68a',
    tileLine: 'rgba(146, 64, 14, 0.20)',
    floorTop: '#a8a29e',
    floorBottom: '#57534e',
    beam: '#78350f',
    door: '#fed7aa',
    doorEdge: '#b45309',
    ambientDark: 0.05,
    ceilingLamp: '#fff7ed',
  },
  neon: {
    skyTop: '#0f172a',
    skyBottom: '#312e81',
    wallTop: '#1e293b',
    wallBottom: '#0f172a',
    tileLine: 'rgba(129, 140, 248, 0.22)',
    floorTop: '#1e293b',
    floorBottom: '#020617',
    beam: '#0f172a',
    door: '#334155',
    doorEdge: '#6366f1',
    ambientDark: 0.28,
    ceilingLamp: '#a5f3fc',
  },
};

const STAIN_COLORS = {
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
  const r = clampByte(((n >> 16) & 255) + amount);
  const g = clampByte(((n >> 8) & 255) + amount);
  const b = clampByte((n & 255) + amount);
  return `rgb(${r},${g},${b})`;
}

function createBubbleSprite() {
  const off = document.createElement('canvas');
  off.width = 64;
  off.height = 64;
  const c = off.getContext('2d');
  const bg = c.createRadialGradient(22, 20, 3, 32, 32, 28);
  bg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  bg.addColorStop(0.58, 'rgba(224, 242, 254, 0.25)');
  bg.addColorStop(0.86, 'rgba(186, 230, 253, 0.55)');
  bg.addColorStop(1, 'rgba(255, 255, 255, 0.85)');
  c.fillStyle = bg;
  c.beginPath();
  c.arc(32, 32, 28, 0, TAU);
  c.fill();
  c.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  c.lineWidth = 2.4;
  c.stroke();
  c.fillStyle = 'rgba(255, 255, 255, 0.95)';
  c.beginPath();
  c.ellipse(22, 20, 6.5, 4, -0.5, 0, TAU);
  c.fill();
  return off;
}

function ledColor(state, offset = 0) {
  if (!state.lightShow) {
    if (state.foamColor === 'pink') return '#f472b6';
    if (state.foamColor === 'blue') return '#38bdf8';
    return '#7dd3fc';
  }
  const idx = (state.time * 1.6 + offset) % RAINBOW_COLORS.length;
  return RAINBOW_COLORS[Math.floor(idx)];
}

function foamFill(ctx, state, x, y, w, h) {
  const spec = FOAMS[state.foamColor] || FOAMS.white;
  if (!spec.rainbow) return spec.color;
  const g = ctx.createLinearGradient(x, y, x + Math.max(10, w), y + Math.max(10, h));
  const shift = (state.time * 0.25) % 1;
  g.addColorStop(0, RAINBOW_COLORS[Math.floor(shift * 7) % 7]);
  g.addColorStop(0.28, RAINBOW_COLORS[(Math.floor(shift * 7) + 1) % 7]);
  g.addColorStop(0.56, RAINBOW_COLORS[(Math.floor(shift * 7) + 3) % 7]);
  g.addColorStop(0.84, RAINBOW_COLORS[(Math.floor(shift * 7) + 5) % 7]);
  g.addColorStop(1, RAINBOW_COLORS[(Math.floor(shift * 7) + 6) % 7]);
  return g;
}

/** Erzeugt reine Vektor-Icons für die Dock-Buttons. */
function makeIcon(kind, className = '') {
  const svg = svgEl('svg', { viewBox: '0 0 36 36', class: className, 'aria-hidden': 'true' });

  if (kind === 'driveIn' || kind === 'driveOut') {
    svgEl('path', {
      d: 'M7 18 H26 M19 10 L28 18 L19 26',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 4.4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }, svg);
  } else if (kind === 'play') {
    svgEl('path', { d: 'M11 8 L28 18 L11 28 Z', fill: 'currentColor' }, svg);
  } else if (kind === 'pause') {
    svgEl('rect', { x: 10, y: 8, width: 6, height: 20, rx: 2, fill: 'currentColor' }, svg);
    svgEl('rect', { x: 20, y: 8, width: 6, height: 20, rx: 2, fill: 'currentColor' }, svg);
  } else if (kind === 'repeat') {
    svgEl('path', {
      d: 'M18 7 A11 11 0 1 1 8.2 22.8',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 3.6,
      'stroke-linecap': 'round',
    }, svg);
    svgEl('path', { d: 'M18 2 L24 7.5 L18 13 Z', fill: 'currentColor' }, svg);
  } else if (kind === 'quick') {
    svgEl('path', { d: 'M20 4 L9 20 H18 L16 32 L27 16 H18 Z', fill: '#fde047', stroke: '#92400e', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'standard') {
    svgEl('circle', { cx: 13, cy: 21, r: 6.5, fill: '#f8fafc', stroke: '#0284c7', 'stroke-width': 1.6 }, svg);
    svgEl('circle', { cx: 22, cy: 19, r: 7.5, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.6 }, svg);
    svgEl('circle', { cx: 18, cy: 12, r: 4.5, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.4 }, svg);
  } else if (kind === 'deluxe') {
    svgEl('path', {
      d: 'M18 4 L21.4 13.4 L31 14 L23.5 20.2 L25.8 30 L18 24.4 L10.2 30 L12.5 20.2 L5 14 L14.6 13.4 Z',
      fill: '#facc15',
      stroke: '#92400e',
      'stroke-width': 1.5,
      'stroke-linejoin': 'round',
    }, svg);
  } else if (kind === 'prewash' || kind === 'rinse') {
    svgEl('path', {
      d: 'M18 6 C18 6 9 16 9 22 A9 9 0 0 0 27 22 C27 16 18 6 18 6 Z',
      fill: kind === 'prewash' ? '#38bdf8' : '#e0f2fe',
      stroke: '#0369a1',
      'stroke-width': 2,
    }, svg);
    if (kind === 'rinse') {
      svgEl('path', { d: 'M14 23 A4 4 0 0 0 18 27', fill: 'none', stroke: '#0284c7', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
    }
  } else if (kind === 'foam' || kind === 'extraFoam') {
    svgEl('circle', { cx: 13, cy: 22, r: 6.5, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': 1.5 }, svg);
    svgEl('circle', { cx: 23, cy: 21, r: 6.8, fill: '#fbcfe8', stroke: '#db2777', 'stroke-width': 1.5 }, svg);
    svgEl('circle', { cx: 18, cy: 12.5, r: 5.5, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.5 }, svg);
  } else if (kind === 'brush') {
    svgEl('rect', { x: 8, y: 11, width: 20, height: 14, rx: 5, fill: '#f97316', stroke: '#7c2d12', 'stroke-width': 1.6 }, svg);
    svgEl('path', { d: 'M12 11 V25 M16 11 V25 M20 11 V25 M24 11 V25', stroke: '#fef08a', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M4 18 H8 M28 18 H32', stroke: 'currentColor', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'dry') {
    svgEl('path', { d: 'M5 13 H22 A3.5 3.5 0 1 0 19 7', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M5 20 H27 A3.5 3.5 0 1 1 24 26', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M8 27 H17', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'gauge') {
    svgEl('path', { d: 'M6 24 A12 12 0 1 1 30 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M18 22 L25 13', stroke: '#facc15', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 18, cy: 22, r: 2.8, fill: 'currentColor' }, svg);
  }
  return svg;
}

/** Mini-Vektor-Bild für die 6 schmutzigen Fahrzeug-Karten (Front rechts!). */
function makeMiniVehicleSvg(vehicle) {
  const svg = svgEl('svg', { viewBox: '0 0 96 56', class: 'cw-car-mini-svg', 'aria-hidden': 'true' });
  const body = vehicle.bodyColor;
  const stroke = shadeHex(body, -70);
  const wL = 10 + vehicle.wheelPositions[0] * 76;
  const wR = 10 + vehicle.wheelPositions[1] * 76;

  svgEl('ellipse', { cx: 48, cy: 48, rx: 38, ry: 4.5, fill: 'rgba(15,23,42,0.18)' }, svg);

  let d = 'M 10 42';
  for (const pt of vehicle.contour) {
    const x = 10 + pt.u * 76;
    const y = 46 - pt.h * 38;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ' L 86 42 Z';
  svgEl('path', { d, fill: body, stroke, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, svg);

  // Blaulicht & Streifen (Feuerwehr: Front rechts, Rollläden links)
  if (vehicle.hasBeacon) {
    svgEl('rect', { x: 64, y: 5, width: 9, height: 5.5, rx: 2, fill: '#38bdf8', stroke: '#0c4a6e', 'stroke-width': 1.2 }, svg);
    svgEl('rect', { x: 12, y: 27, width: 72, height: 4.5, fill: '#f8fafc', opacity: 0.92 }, svg);
    svgEl('rect', { x: 62, y: 14, width: 17, height: 11, rx: 2.5, fill: '#bae6fd', stroke: '#334155', 'stroke-width': 1.2 }, svg);
    svgEl('path', { d: 'M17 14 H57 M17 19 H57 M17 24 H57', stroke: 'rgba(15,23,42,0.28)', 'stroke-width': 1.3 }, svg);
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
      fill: STAIN_COLORS[st.type] || '#6d4c3d',
      opacity: 0.85,
    }, svg);
  }

  return svg;
}

function buildViewIcon(view) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'carwash-top-svg', 'aria-hidden': 'true' });
  if (view === 'inside') {
    svgEl('path', { d: 'M3 7 L6 4 H18 L21 7 V18 H3 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
    svgEl('circle', { cx: 12, cy: 16, r: 4, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, svg);
    svgEl('path', { d: 'M8.5 16 H15.5 M12 16 V20', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  } else {
    svgEl('path', { d: 'M4 15 L6 9 H18 L20 15 Z', fill: 'currentColor', opacity: 0.25 }, svg);
    svgEl('path', { d: 'M3 15 L6 8 H18 L21 15 V18 H3 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
    svgEl('circle', { cx: 7.5, cy: 18, r: 2, fill: 'currentColor' }, svg);
    svgEl('circle', { cx: 16.5, cy: 18, r: 2, fill: 'currentColor' }, svg);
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
  });

  const sound = createCarwashSound();
  const stage = root.querySelector('#carwash-stage');
  const canvas = root.querySelector('#carwash-canvas');
  const ctx = canvas.getContext('2d');
  const dock = root.querySelector('#carwash-dock');
  const closeBtn = root.querySelector('#carwash-close');
  const viewBtn = root.querySelector('#carwash-view');
  const lightsBtn = root.querySelector('#carwash-lights');
  const themeBtn = root.querySelector('#carwash-theme');
  const muteBtn = root.querySelector('#carwash-mute');
  const muteOn = root.querySelector('#carwash-mute-on');
  const muteOff = root.querySelector('#carwash-mute-off');

  const bubbleSprite = createBubbleSprite();

  let open = false;
  let raf = 0;
  let lastFrameAt = 0;
  let ignoringBackPop = false;
  let width = 360;
  let height = 460;
  let dpr = 1;
  let staticLayer = null;
  let staticKey = '';
  let lastDockMode = '';
  let lastDockKey = '';
  let lastPhaseSeen = state.phase;
  let pointerDown = false;
  let particles = [];
  let glassDrops = [];
  let brushAngle = 0;
  let lastDoneSoundPhase = '';

  function resetGlassDrops() {
    glassDrops = [];
    for (let i = 0; i < 28; i += 1) {
      glassDrops.push({
        x: Math.random(),
        y: Math.random(),
        r: 2.5 + Math.random() * 5.5,
        speed: 0.08 + Math.random() * 0.22,
      });
    }
  }
  resetGlassDrops();

  function spawnParticle(p) {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }
    particles.push(p);
  }

  function updateTopButtons() {
    viewBtn.setAttribute('aria-pressed', state.view === 'inside' ? 'true' : 'false');
    viewBtn.setAttribute(
      'aria-label',
      state.view === 'inside' ? 'Nach außen in die Halle wechseln' : 'Ins Auto wechseln'
    );
    viewBtn.innerHTML = '';
    viewBtn.appendChild(buildViewIcon(state.view));

    lightsBtn.setAttribute('aria-pressed', state.lightShow ? 'true' : 'false');
    lightsBtn.innerHTML = '';
    lightsBtn.appendChild(buildLightsIcon());

    themeBtn.innerHTML = '';
    themeBtn.appendChild(buildThemeIcon(state.hallTheme));

    const muted = Boolean(isMuted());
    muteOn.classList.toggle('hidden', muted);
    muteOff.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
    sound.setMuted(muted);
  }

  function buildStaticHall() {
    const key = `${width}x${height}@${dpr}:${state.hallTheme}`;
    if (staticLayer && staticKey === key) return;
    staticKey = key;
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(width * dpr));
    off.height = Math.max(1, Math.round(height * dpr));
    const c = off.getContext('2d');
    c.scale(dpr, dpr);

    const pal = HALL_PALETTES[state.hallTheme] || HALL_PALETTES.day;
    const floorY = height * 0.78;

    const wallGrad = c.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, pal.wallTop);
    wallGrad.addColorStop(1, pal.wallBottom);
    c.fillStyle = wallGrad;
    c.fillRect(0, 0, width, floorY);

    c.strokeStyle = pal.tileLine;
    c.lineWidth = 1;
    const tileW = 36;
    const tileH = 26;
    c.beginPath();
    for (let x = 0; x <= width; x += tileW) {
      c.moveTo(x, 0);
      c.lineTo(x, floorY);
    }
    for (let y = 0; y <= floorY; y += tileH) {
      c.moveTo(0, y);
      c.lineTo(width, y);
    }
    c.stroke();

    const winY = height * 0.14;
    const winH = height * 0.16;
    const winCount = 3;
    const winGap = width * 0.05;
    const winW = (width - winGap * (winCount + 1)) / winCount;
    for (let i = 0; i < winCount; i += 1) {
      const wx = winGap + i * (winW + winGap);
      const sg = c.createLinearGradient(0, winY, 0, winY + winH);
      sg.addColorStop(0, pal.skyTop);
      sg.addColorStop(1, pal.skyBottom);
      roundRect(c, wx, winY, winW, winH, 10);
      c.fillStyle = sg;
      c.fill();
      c.strokeStyle = pal.beam;
      c.lineWidth = 3;
      c.stroke();
      c.beginPath();
      c.moveTo(wx + winW / 2, winY);
      c.lineTo(wx + winW / 2, winY + winH);
      c.strokeStyle = 'rgba(15, 23, 42, 0.28)';
      c.lineWidth = 2;
      c.stroke();

      if (state.hallTheme === 'neon') {
        c.fillStyle = '#fef08a';
        c.beginPath();
        c.arc(wx + winW * 0.3, winY + winH * 0.35, 1.5, 0, TAU);
        c.arc(wx + winW * 0.72, winY + winH * 0.55, 1.8, 0, TAU);
        c.fill();
      }
    }

    const stripeY = floorY - 38;
    c.fillStyle = state.hallTheme === 'neon' ? '#4f46e5' : state.hallTheme === 'warm' ? '#f59e0b' : '#0ea5e9';
    c.fillRect(0, stripeY, width, 11);
    c.fillStyle = state.hallTheme === 'neon' ? '#22d3ee' : state.hallTheme === 'warm' ? '#fde047' : '#bae6fd';
    c.fillRect(0, stripeY + 11, width, 5);

    c.fillStyle = pal.beam;
    c.fillRect(0, 0, width, 16);
    for (let i = 0; i < 3; i += 1) {
      const lx = width * (0.2 + i * 0.3);
      roundRect(c, lx - 28, 12, 56, 9, 4);
      c.fillStyle = pal.ceilingLamp;
      c.fill();
    }

    const floorGrad = c.createLinearGradient(0, floorY, 0, height);
    floorGrad.addColorStop(0, pal.floorTop);
    floorGrad.addColorStop(1, pal.floorBottom);
    c.fillStyle = floorGrad;
    c.fillRect(0, floorY, width, height - floorY);

    const gullyX = width * 0.22;
    const gullyW = width * 0.56;
    const gullyY = floorY + 10;
    const gullyH = 18;
    roundRect(c, gullyX, gullyY, gullyW, gullyH, 4);
    c.fillStyle = '#1e293b';
    c.fill();
    c.strokeStyle = '#64748b';
    c.lineWidth = 2;
    c.stroke();

    c.strokeStyle = '#475569';
    c.lineWidth = 2;
    c.beginPath();
    for (let gx = gullyX + 12; gx < gullyX + gullyW - 6; gx += 12) {
      c.moveTo(gx, gullyY + 2);
      c.lineTo(gx, gullyY + gullyH - 2);
    }
    c.stroke();

    c.fillStyle = '#334155';
    c.fillRect(0, floorY + 3, width, 6);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, floorY + 4, width, 2);

    staticLayer = off;
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(120, Math.round(rect.width || stage.clientWidth || 360));
    height = Math.max(120, Math.round(rect.height || stage.clientHeight || 420));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    staticLayer = null;
    buildStaticHall();
  }

  /** Zentrale Geometrie für Auto und Portal (Portal immer fahrzeugnormiert via portalU). */
  function getSceneMetrics() {
    const floorY = height * 0.78;
    const carW = Math.min(width * 0.68, 300);
    const carH = Math.min(carW * 0.44, height * 0.34);
    const parkLeft = width * 0.5 - carW / 2;
    const carCenterX = state.carX * width;
    const carLeft = carCenterX - carW / 2;
    const carTop = floorY - carH;
    // Im Ruhezustand/Einfahrt bleibt das Portal an der rechten Parkkante (parkLeft + portalU * carW)
    const portalPx = parkLeft + state.portalU * carW;
    return { floorY, carW, carH, parkLeft, carCenterX, carLeft, carTop, portalPx };
  }

  function getSteeringWheelMetrics() {
    const dashY = height * 0.67;
    const cx = width / 2;
    const cy = dashY + (height - dashY) * 0.64;
    const r = Math.min(72, Math.max(52, width * 0.19));
    return { dashY, cx, cy, r };
  }

  function emitParticles(dt) {
    if (state.paused) return;
    const m = getSceneMetrics();
    const p = state.phase;
    const k = state.intensity;
    const inside = state.view === 'inside';
    const dashY = height * 0.67;

    if (inside && !state.vehicleId) {
      particles = [];
      return;
    }

    const spawnX = inside ? width * (0.15 + Math.random() * 0.7) : m.portalPx + (Math.random() - 0.5) * 60;
    const spawnTopY = inside ? Math.random() * dashY * 0.55 : m.carTop - 22;

    if (p === 'prewash' && Math.random() < (0.65 + k * 0.35)) {
      spawnParticle({
        kind: 'drop',
        x: spawnX,
        y: spawnTopY,
        vx: (Math.random() - 0.5) * 80,
        vy: 180 + Math.random() * 140,
        r: 2.2 + Math.random() * 2.5,
        color: '#bae6fd',
        life: 0.7 + Math.random() * 0.3,
        maxLife: 1.0,
      });
    }

    if (p === 'foam' && Math.random() < (0.55 + k * 0.35)) {
      const col = (FOAMS[state.foamColor] || FOAMS.white).rainbow
        ? RAINBOW_COLORS[Math.floor(Math.random() * RAINBOW_COLORS.length)]
        : (FOAMS[state.foamColor] || FOAMS.white).color;
      spawnParticle({
        kind: 'bubble',
        x: spawnX,
        y: inside ? Math.random() * dashY * 0.78 : m.carTop + Math.random() * m.carH * 0.7,
        vx: (Math.random() - 0.5) * 40,
        vy: -38 - Math.random() * 52,
        r: 9 + Math.random() * 13,
        color: col,
        life: 2.2 + Math.random() * 1.4,
        maxLife: 3.6,
      });
    }

    if (p === 'brush' && Math.random() < 0.45) {
      spawnParticle({
        kind: 'bubble',
        x: spawnX,
        y: inside ? Math.random() * dashY * 0.72 : m.carTop + Math.random() * m.carH * 0.6,
        vx: (Math.random() - 0.5) * 65,
        vy: -25 - Math.random() * 40,
        r: 7 + Math.random() * 10,
        color: '#e0f2fe',
        life: 1.4 + Math.random() * 0.8,
        maxLife: 2.2,
      });
    }

    if (p === 'rinse' && Math.random() < 0.8) {
      spawnParticle({
        kind: 'drop',
        x: spawnX,
        y: spawnTopY,
        vx: (Math.random() - 0.5) * 45,
        vy: 220 + Math.random() * 150,
        r: 2.5 + Math.random() * 2.5,
        color: PROGRAMS[state.program]?.wax ? '#fef08a' : '#e0f2fe',
        life: 0.65,
        maxLife: 0.65,
      });
    }

    if (p === 'dry' && Math.random() < (0.55 + k * 0.4)) {
      spawnParticle({
        kind: 'drop',
        x: spawnX,
        y: inside ? Math.random() * dashY * 0.8 : m.carTop + Math.random() * m.carH * 0.5,
        vx: (Math.random() > 0.5 ? 1 : -1) * (95 + k * 140),
        vy: inside ? -95 - k * 120 : -20 + Math.random() * 60,
        r: 2.2 + Math.random() * 2,
        color: '#bae6fd',
        life: 0.5,
        maxLife: 0.5,
      });
    }

    if (p === 'done' && !state.exiting && Math.random() < 0.16) {
      spawnParticle({
        kind: 'sparkle',
        x: inside ? Math.random() * width : m.carLeft + Math.random() * m.carW,
        y: inside ? Math.random() * dashY * 0.82 : m.carTop + Math.random() * m.carH * 0.78,
        vx: 0,
        vy: -14 - Math.random() * 16,
        r: 6 + Math.random() * 6,
        color: '#fef08a',
        life: 0.9,
        maxLife: 0.9,
      });
    }

    const limitY = inside ? dashY : m.floorY + 26;
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0 || pt.y > limitY || pt.y < -30) {
        particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.kind === 'drop' && !(inside && p === 'dry')) {
        pt.vy += 120 * dt;
      } else if (pt.kind === 'bubble') {
        pt.x += Math.sin(state.time * 3 + i) * 14 * dt;
      }
    }

    for (const d of glassDrops) {
      if (p === 'dry') {
        d.y -= d.speed * (1.2 + k * 2.2) * dt;
        if (d.y < -0.05) {
          d.y = 1.02;
          d.x = Math.random();
        }
      } else if (p === 'prewash' || p === 'rinse' || p === 'foam') {
        d.y += d.speed * (p === 'foam' ? 0.25 : 0.95) * dt;
        if (d.y > 1.04) {
          d.y = -0.04;
          d.x = Math.random();
        }
      }
    }
  }

  function drawTrafficLight(x, y) {
    roundRect(ctx, x - 20, y - 48, 40, 92, 10);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.stroke();

    const lights = [
      { key: 'stop', cy: y - 28, on: '#ef4444', off: '#450a0a' },
      { key: 'amber', cy: y - 2, on: '#facc15', off: '#422006' },
      { key: 'green', cy: y + 24, on: '#22c55e', off: '#052e16' },
    ];
    for (const l of lights) {
      const active = state.trafficLight === l.key;
      ctx.beginPath();
      ctx.arc(x, l.cy, 10, 0, TAU);
      ctx.fillStyle = active ? l.on : l.off;
      ctx.fill();
      if (active) {
        ctx.save();
        ctx.shadowColor = l.on;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(x, l.cy, 8, 0, TAU);
        ctx.fillStyle = l.on;
        ctx.fill();
        ctx.restore();
      }
      if (l.key === 'green' && active) {
        ctx.strokeStyle = '#ecfdf5';
        ctx.lineWidth = 2.4;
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

  function drawRollDoors(floorY) {
    const pal = HALL_PALETTES[state.hallTheme] || HALL_PALETTES.day;
    const doorW = Math.max(22, width * 0.06);
    const maxH = floorY - 18;
    const closedH = maxH * (1 - state.doorOpen * 0.88);
    for (const x of [0, width - doorW]) {
      ctx.fillStyle = pal.door;
      ctx.fillRect(x, 16, doorW, closedH);
      ctx.strokeStyle = pal.doorEdge;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 16, doorW, closedH);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let sy = 32; sy < 16 + closedH; sy += 16) {
        ctx.moveTo(x, sy);
        ctx.lineTo(x + doorW, sy);
      }
      ctx.stroke();
    }
  }

  function drawVehiclePath(vehicle, carLeft, floorY, carW, carH) {
    ctx.beginPath();
    const first = vehicle.contour[0];
    ctx.moveTo(carLeft + first.u * carW, floorY - 14);
    for (const pt of vehicle.contour) {
      ctx.lineTo(carLeft + pt.u * carW, floorY - pt.h * carH);
    }
    const last = vehicle.contour[vehicle.contour.length - 1];
    ctx.lineTo(carLeft + last.u * carW, floorY - 14);
    ctx.closePath();
  }

  function drawVehicleOutside(vehicle, m) {
    const { floorY, carW, carH, carLeft } = m;
    const wheelR = Math.max(17, Math.min(27, carW * 0.088));
    const wheelY = floorY - wheelR + 1;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
    ctx.beginPath();
    ctx.ellipse(carLeft + carW / 2, floorY + 2, carW * 0.46, 9, 0, 0, TAU);
    ctx.fill();

    // Scheinwerfer-Lichtkegel bei Hupe (Front ist rechts bei u = 1!)
    if (state.hornFlash > 0) {
      ctx.save();
      const alpha = Math.min(0.65, state.hornFlash);
      const beamX = carLeft + carW - 4;
      const beamY = floorY - carH * 0.39;
      const bg = ctx.createLinearGradient(beamX, beamY, beamX + 115, beamY);
      bg.addColorStop(0, `rgba(254, 240, 138, ${alpha})`);
      bg.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(beamX - 6, beamY - 9);
      ctx.lineTo(beamX + 115, beamY - 40);
      ctx.lineTo(beamX + 115, beamY + 34);
      ctx.lineTo(beamX - 6, beamY + 9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    drawVehiclePath(vehicle, carLeft, floorY, carW, carH);
    const bodyGrad = ctx.createLinearGradient(0, floorY - carH, 0, floorY - 10);
    bodyGrad.addColorStop(0, shadeHex(vehicle.bodyColor, 28));
    bodyGrad.addColorStop(0.55, vehicle.bodyColor);
    bodyGrad.addColorStop(1, shadeHex(vehicle.bodyColor, -42));
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = shadeHex(vehicle.bodyColor, -78);
    ctx.stroke();

    ctx.clip();

    // Details passend zur Vorwärts-Orientierung (Heck links, Front rechts)
    if (vehicle.hasBeacon) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(carLeft, floorY - carH * 0.44, carW, carH * 0.14);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i += 1) {
        const ly = floorY - carH * (0.48 + i * 0.08);
        ctx.beginPath();
        ctx.moveTo(carLeft + carW * 0.10, ly);
        ctx.lineTo(carLeft + carW * 0.64, ly);
        ctx.stroke();
      }
    } else if (vehicle.kind === 'van') {
      ctx.fillStyle = vehicle.accentColor;
      ctx.fillRect(carLeft, floorY - carH * 0.44, carW, carH * 0.09);
    } else if (vehicle.kind === 'dump') {
      ctx.fillStyle = '#475569';
      ctx.fillRect(carLeft + carW * 0.04, floorY - carH * 0.90, carW * 0.56, carH * 0.44);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(carLeft + carW * 0.04, floorY - carH * 0.52, carW * 0.56, carH * 0.08);
    }

    const winColor = state.hornFlash > 0.2 ? '#e0f2fe' : '#7dd3fc';
    const winGrad = ctx.createLinearGradient(0, floorY - carH * 0.88, 0, floorY - carH * 0.50);
    winGrad.addColorStop(0, '#e0f2fe');
    winGrad.addColorStop(1, winColor);
    ctx.fillStyle = winGrad;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;

    if (vehicle.kind === 'firetruck' || vehicle.kind === 'dump') {
      roundRect(ctx, carLeft + carW * 0.69, floorY - carH * 0.86, carW * 0.22, carH * 0.28, 7);
      ctx.fill();
      ctx.stroke();
    } else if (vehicle.kind === 'pickup') {
      roundRect(ctx, carLeft + carW * 0.45, floorY - carH * 0.86, carW * 0.24, carH * 0.26, 8);
      ctx.fill();
      ctx.stroke();
    } else {
      roundRect(ctx, carLeft + carW * 0.23, floorY - carH * 0.83, carW * 0.23, carH * 0.25, 8);
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, carLeft + carW * 0.49, floorY - carH * 0.83, carW * 0.23, carH * 0.25, 8);
      ctx.fill();
      ctx.stroke();
    }

    // Rücklicht links, Scheinwerfer rechts
    ctx.fillStyle = '#f87171';
    roundRect(ctx, carLeft + 2, floorY - carH * 0.44, 12, 10, 4);
    ctx.fill();
    ctx.fillStyle = state.hornFlash > 0 ? '#fef08a' : '#fef9c3';
    roundRect(ctx, carLeft + carW - 15, floorY - carH * 0.44, 14, 10, 4);
    ctx.fill();

    // Türgriff
    ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
    roundRect(ctx, carLeft + carW * 0.49, floorY - carH * 0.48, 13, 4, 2);
    ctx.fill();

    // Schmutzschicht 1: grober Staub / Spritz-Schlamm (dirtDust)
    if (state.dirtDust > 0.02) {
      ctx.fillStyle = `rgba(110, 86, 62, ${state.dirtDust * 0.42})`;
      ctx.fillRect(carLeft, floorY - carH, carW, carH);
      ctx.fillStyle = `rgba(92, 66, 46, ${state.dirtDust * 0.58})`;
      ctx.fillRect(carLeft, floorY - carH * 0.34, carW, carH * 0.34);
    }

    // Schmutzschicht 2: feste Flecken (dirtStains)
    if (state.dirtStains > 0.02) {
      for (const st of vehicle.stains) {
        const sx = carLeft + st.u * carW;
        const sy = floorY - st.v * carH;
        const sr = st.r * carW * (0.5 + state.dirtStains * 0.5);
        ctx.save();
        ctx.globalAlpha = Math.min(0.95, state.dirtStains);
        ctx.fillStyle = STAIN_COLORS[st.type] || '#6d4c3d';
        ctx.beginPath();
        ctx.ellipse(sx, sy, sr, sr * 0.68, st.u * 2.2, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    // Organischer Schaumteppich (Wolkenkuppeln entlang der Fahrzeugkontur)
    if (state.foamCoverage > 0.02) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.92, state.foamCoverage * 0.90);
      ctx.fillStyle = foamFill(ctx, state, carLeft, floorY - carH, carW, carH);
      const cols = 13;
      const depth = carH * (0.28 + state.foamCoverage * 0.44);
      for (let i = 0; i < cols; i += 1) {
        const u = i / (cols - 1);
        const h = sampleVehicleContour(vehicle, u);
        const fx = carLeft + u * carW;
        const topY = floorY - h * carH;
        const puffR = 16 + (i % 3) * 6;
        ctx.beginPath();
        ctx.arc(fx, topY + puffR * 0.55, puffR, 0, TAU);
        ctx.fill();
        const drip = Math.sin(state.time * 1.4 + i * 1.9) * 5;
        ctx.beginPath();
        ctx.arc(fx, topY + depth * 0.55 + drip, puffR * 1.15, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(fx, topY + depth * 0.88 + drip, puffR * 0.82, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Wassertropfen-Schicht (wetness)
    if (state.wetness > 0.05) {
      ctx.save();
      ctx.globalAlpha = state.wetness * 0.72;
      ctx.fillStyle = '#e0f2fe';
      for (let i = 0; i < 18; i += 1) {
        const u = ((i * 37) % 100) / 100;
        const v = 0.22 + ((i * 23) % 58) / 100;
        const dropY = floorY - v * carH + ((state.time * 24 + i * 9) % 18);
        ctx.beginPath();
        ctx.ellipse(carLeft + u * carW, dropY, 2.5, 4.4, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Glanz-/Wachs-Schimmer
    if (state.waxShine > 0.05 || state.phase === 'done') {
      const shimmerAlpha = state.phase === 'done' ? (state.waxShine > 0.2 ? 0.42 : 0.24) : state.waxShine * 0.28;
      const sweep = ((state.time * 0.45) % 1.4) - 0.2;
      const sx = carLeft + sweep * carW;
      const sg = ctx.createLinearGradient(sx - 40, floorY - carH, sx + 40, floorY);
      sg.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sg.addColorStop(0.5, state.waxShine > 0.2 ? `rgba(254, 240, 138, ${shimmerAlpha})` : `rgba(255, 255, 255, ${shimmerAlpha})`);
      sg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(carLeft, floorY - carH, carW, carH);
    }

    ctx.restore();

    // Feuerwehr-Blaulicht vorne rechts auf dem Fahrerhausdach
    if (vehicle.hasBeacon) {
      const bx = carLeft + carW * 0.78;
      const by = floorY - carH * 0.96 - 10;
      const blinking = state.beaconTimer > 0 && Math.floor(state.time * 9) % 2 === 0;
      roundRect(ctx, bx - 10, by, 20, 11, 4);
      ctx.fillStyle = blinking ? '#7dd3fc' : '#0284c7';
      ctx.fill();
      ctx.strokeStyle = '#0c4a6e';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (blinking) {
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
        ctx.beginPath();
        ctx.arc(bx, by + 5, 28, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    }

    // Räder & Felgen (inkl. Bremsstaub wheelDirt)
    const wheelSpin = state.phase === 'enter' || state.exiting ? state.carX * 14 : 0;
    for (const wu of vehicle.wheelPositions) {
      const wx = carLeft + wu * carW;
      ctx.save();
      ctx.translate(wx, wheelY);
      ctx.rotate(wheelSpin);
      ctx.beginPath();
      ctx.arc(0, 0, wheelR, 0, TAU);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, wheelR * 0.54, 0, TAU);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();

      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i += 1) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * wheelR * 0.16, Math.sin(a) * wheelR * 0.16);
        ctx.lineTo(Math.cos(a) * wheelR * 0.50, Math.sin(a) * wheelR * 0.50);
        ctx.stroke();
      }

      if (state.wheelDirt > 0.03) {
        ctx.globalAlpha = state.wheelDirt * 0.85;
        ctx.fillStyle = '#5c4033';
        ctx.beginPath();
        ctx.arc(0, 0, wheelR * 0.56, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawPortalBack(m) {
    const px = m.portalPx;
    const topY = height * 0.12;
    ctx.fillStyle = '#334155';
    ctx.fillRect(px - 22, topY + 12, 12, m.floorY - topY - 12);
    ctx.fillStyle = '#475569';
    ctx.fillRect(px + 10, topY + 12, 12, m.floorY - topY - 12);
  }

  function drawPortalFront(vehicle, m) {
    const px = m.portalPx;
    const topY = height * 0.12;
    const { floorY, carLeft, carW, carH } = m;
    const contourH = vehicle ? sampleVehicleContour(vehicle, state.portalU) : 0.6;
    const contourY = floorY - contourH * carH;

    roundRect(ctx, px - 30, topY - 6, 60, 28, 8);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.stroke();

    roundRect(ctx, px - 22, topY + 4, 44, 8, 4);
    ctx.fillStyle = ledColor(state, 0);
    ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.fillRect(px - 24, topY + 20, 6, floorY - topY - 20);
    ctx.fillRect(px + 18, topY + 20, 6, floorY - topY - 20);
    ctx.fillStyle = ledColor(state, 2);
    ctx.globalAlpha = state.lightShow ? 0.8 : 0.35;
    ctx.fillRect(px - 22, topY + 24, 2.5, floorY - topY - 34);
    ctx.fillRect(px + 20, topY + 24, 2.5, floorY - topY - 34);
    ctx.globalAlpha = 1;

    if (state.phase === 'rinse' && PROGRAMS[state.program]?.underbody) {
      ctx.save();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.78;
      for (let i = -2; i <= 2; i += 1) {
        const bx = carLeft + carW * (0.5 + i * 0.16);
        ctx.beginPath();
        ctx.moveTo(bx, floorY + 8);
        ctx.lineTo(bx + (i % 2 === 0 ? -12 : 12), floorY - 26);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (state.phase === 'prewash' || state.phase === 'rinse') {
      const col = state.phase === 'rinse' && PROGRAMS[state.program]?.wax
        ? 'rgba(254, 240, 138, 0.72)'
        : 'rgba(186, 230, 253, 0.75)';
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 3.2;
      for (let i = -3; i <= 3; i += 1) {
        const spread = Math.sin(state.time * 12 + i) * 8;
        ctx.beginPath();
        ctx.moveTo(px + i * 6, topY + 24);
        ctx.lineTo(px + i * 11 + spread, Math.min(floorY, contourY + 22));
        ctx.stroke();
      }
      ctx.restore();
    }

    if (state.spraySpot && vehicle) {
      const tx = carLeft + state.spraySpot.u * carW;
      const ty = floorY - carH * 0.42;
      ctx.save();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.92)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px, topY + 24);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(tx, ty, 12, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    if (state.phase === 'foam' || state.extraFoamPulse > 0.05) {
      ctx.save();
      ctx.globalAlpha = state.phase === 'foam' ? 0.78 : Math.min(0.65, state.extraFoamPulse);
      ctx.fillStyle = foamFill(ctx, state, px - 26, topY + 22, 52, floorY - topY - 22);
      ctx.fillRect(px - 22, topY + 22, 44, Math.max(20, floorY - topY - 22));
      ctx.restore();
    }

    if (state.phase === 'brush') {
      const rollerR = Math.max(22, Math.min(34, carH * 0.28));
      const rollerY = contourY - rollerR * 0.55;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(px - 10, topY + 22);
      ctx.lineTo(px - 10, rollerY);
      ctx.moveTo(px + 10, topY + 22);
      ctx.lineTo(px + 10, rollerY);
      ctx.stroke();

      ctx.save();
      ctx.translate(px, rollerY);
      ctx.rotate(brushAngle);
      for (let i = 0; i < 12; i += 1) {
        ctx.rotate(TAU / 12);
        ctx.fillStyle = i % 3 === 0 ? '#0ea5e9' : i % 3 === 1 ? '#f8fafc' : '#f472b6';
        roundRect(ctx, -4, -rollerR, 8, rollerR * 0.9, 3);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, rollerR * 0.36, 0, TAU);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.restore();

      const sideH = carH * 0.72;
      const sideY = floorY - sideH - 12;
      ctx.save();
      for (let i = 0; i < 7; i += 1) {
        const sy = sideY + i * (sideH / 6.5);
        const shift = Math.sin(brushAngle * 2 + i) * 5;
        ctx.fillStyle = i % 2 === 0 ? '#0284c7' : '#e0f2fe';
        roundRect(ctx, px - 18 + shift, sy, 36, sideH / 8, 4);
        ctx.fill();
      }
      ctx.restore();

      if (vehicle && state.wheelBrushExtend > 0.08) {
        const wr = Math.max(17, Math.min(27, carW * 0.088));
        const wy = floorY - wr + 1;
        for (const wu of vehicle.wheelPositions) {
          if (Math.abs(state.portalU - wu) > 0.22) continue;
          const wx = carLeft + wu * carW;
          ctx.save();
          ctx.translate(wx, wy);
          ctx.scale(state.wheelBrushExtend, state.wheelBrushExtend);
          ctx.rotate(-brushAngle * 1.4);
          ctx.beginPath();
          ctx.arc(0, 0, wr * 0.92, 0, TAU);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 7;
          ctx.setLineDash([6, 5]);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    if (state.phase === 'dry') {
      const barY = Math.max(topY + 46, contourY - 34);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px, topY + 22);
      ctx.lineTo(px, barY);
      ctx.stroke();

      roundRect(ctx, px - 34, barY - 10, 68, 20, 8);
      ctx.fillStyle = '#0ea5e9';
      ctx.fill();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i += 1) {
        const wave = Math.sin(state.time * 18 + i) * 6;
        const offset = (state.time * 160 + i * 24) % 44;
        ctx.beginPath();
        ctx.moveTo(px + i * 11, barY + 12 + offset * 0.4);
        ctx.quadraticCurveTo(px + i * 11 + wave, barY + 28 + offset * 0.6, px + i * 12, barY + 42 + offset * 0.8);
        ctx.stroke();
      }
      ctx.restore();
    }

    roundRect(ctx, px - 30, floorY - 8, 60, 14, 4);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(px - 26, floorY - 5, 52, 4);
  }

  function drawParticles() {
    for (const pt of particles) {
      const a = Math.max(0, Math.min(1, pt.life / pt.maxLife));
      ctx.save();
      ctx.globalAlpha = a;
      if (pt.kind === 'bubble') {
        const size = pt.r * 2.15;
        ctx.drawImage(bubbleSprite, pt.x - size / 2, pt.y - size / 2, size, size);
      } else if (pt.kind === 'sparkle') {
        ctx.translate(pt.x, pt.y);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.moveTo(0, -pt.r);
        ctx.lineTo(pt.r * 0.3, -pt.r * 0.3);
        ctx.lineTo(pt.r, 0);
        ctx.lineTo(pt.r * 0.3, pt.r * 0.3);
        ctx.lineTo(0, pt.r);
        ctx.lineTo(-pt.r * 0.3, pt.r * 0.3);
        ctx.lineTo(-pt.r, 0);
        ctx.lineTo(-pt.r * 0.3, -pt.r * 0.3);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawOutside() {
    buildStaticHall();
    ctx.drawImage(staticLayer, 0, 0, width, height);

    const pal = HALL_PALETTES[state.hallTheme] || HALL_PALETTES.day;
    const m = getSceneMetrics();

    if (state.lightShow) {
      ctx.save();
      const lg = ctx.createRadialGradient(m.portalPx, height * 0.26, 10, m.portalPx, height * 0.42, width * 0.65);
      lg.addColorStop(0, ledColor(state, 1));
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = state.hallTheme === 'neon' ? 0.36 : 0.16;
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    drawRollDoors(m.floorY);
    drawTrafficLight(width - Math.max(38, width * 0.12), height * 0.36);

    if (['prewash', 'foam', 'brush', 'rinse'].includes(state.phase)) {
      ctx.save();
      ctx.globalAlpha = 0.52;
      ctx.fillStyle = state.phase === 'foam' ? foamFill(ctx, state, width * 0.22, m.floorY + 10, width * 0.56, 18) : '#bae6fd';
      const flowX = width * 0.22 + ((state.time * 90) % (width * 0.44));
      ctx.fillRect(flowX, m.floorY + 12, width * 0.14, 14);
      ctx.restore();
    }

    const vehicle = state.vehicleId ? VEHICLE_MAP[state.vehicleId] : null;
    if (vehicle) drawPortalBack(m);
    if (vehicle) drawVehicleOutside(vehicle, m);
    drawPortalFront(vehicle, m);
    drawParticles();

    if (pal.ambientDark > 0 && !state.lightShow) {
      ctx.fillStyle = `rgba(2, 6, 23, ${pal.ambientDark * 0.35})`;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function drawInside() {
    const vehicle = state.vehicleId ? VEHICLE_MAP[state.vehicleId] : null;
    const pal = HALL_PALETTES[state.hallTheme] || HALL_PALETTES.day;
    const sw = getSteeringWheelMetrics();
    const dashY = sw.dashY;
    const bodyCol = vehicle ? vehicle.bodyColor : '#475569';

    const bg = ctx.createLinearGradient(0, 0, 0, dashY);
    bg.addColorStop(0, pal.wallTop);
    bg.addColorStop(1, pal.floorBottom);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, dashY);

    for (let i = 0; i < 4; i += 1) {
      const y = height * (0.08 + i * 0.11);
      const half = width * (0.14 + i * 0.08);
      ctx.fillStyle = state.lightShow ? ledColor(state, i) : pal.ceilingLamp;
      ctx.globalAlpha = state.lightShow ? 0.65 : 0.85;
      roundRect(ctx, width / 2 - half, y, half * 2, 10 + i * 2, 5);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (vehicle) {
      const portalScale = 0.5 + Math.sin(Math.max(0, Math.min(1, state.portalU)) * Math.PI) * 0.5;
      if (['prewash', 'foam', 'brush', 'rinse', 'dry'].includes(state.phase)) {
        ctx.strokeStyle = ledColor(state, 0);
        ctx.lineWidth = 10 + portalScale * 10;
        ctx.globalAlpha = 0.72;
        ctx.strokeRect(
          width * (0.14 - portalScale * 0.08),
          height * (0.14 - portalScale * 0.08),
          width * (0.72 + portalScale * 0.16),
          dashY - height * 0.10
        );
        ctx.globalAlpha = 1;
      }

      if (state.foamCoverage > 0.04) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.88, state.foamCoverage * 0.88);
        const foamH = dashY * Math.min(1, state.foamCoverage * 1.05);
        ctx.fillStyle = foamFill(ctx, state, 0, 0, width, foamH);
        ctx.fillRect(0, 0, width, foamH);
        for (let i = 0; i < 9; i += 1) {
          const bx = (i / 8) * width;
          const by = foamH + Math.sin(state.time * 2.4 + i) * 14;
          ctx.beginPath();
          ctx.arc(bx, by - 12, 30, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      if (state.phase === 'brush') {
        ctx.save();
        const sway = Math.sin(brushAngle * 1.6) * 28;
        for (let i = 0; i < 8; i += 1) {
          const x = (i / 7) * width + sway;
          ctx.fillStyle = i % 3 === 0 ? '#0ea5e9' : i % 3 === 1 ? '#f472b6' : '#f8fafc';
          ctx.globalAlpha = 0.82;
          roundRect(ctx, x - 20, -10, 40, dashY * (0.76 + Math.sin(state.time * 5 + i) * 0.16), 18);
          ctx.fill();
        }
        ctx.restore();
      }

      if (state.wetness > 0.04 || state.phase === 'prewash' || state.phase === 'rinse' || state.phase === 'dry') {
        ctx.save();
        const alpha = Math.max(0.28, state.wetness * 0.88);
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
        for (const d of glassDrops) {
          const dx = d.x * width;
          const dy = d.y * dashY;
          ctx.beginPath();
          ctx.ellipse(dx, dy, d.r, state.phase === 'dry' ? d.r * 2.2 : d.r * 1.35, 0, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      if (state.hornFlash > 0) {
        ctx.fillStyle = `rgba(254, 240, 138, ${Math.min(0.32, state.hornFlash * 0.5)})`;
        ctx.fillRect(0, 0, width, dashY);
      }

      drawParticles();
    }

    const wAngle = state.wiperActive ? Math.sin(state.wiperPhase * Math.PI) * 1.25 : 0.06;
    ctx.save();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    for (const pivotX of [width * 0.24, width * 0.66]) {
      ctx.save();
      ctx.translate(pivotX, dashY - 4);
      ctx.rotate(-0.2 - wAngle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width * 0.24, -width * 0.14);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    ctx.fillStyle = shadeHex(bodyCol, -48);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width * 0.10, 0);
    ctx.lineTo(0, dashY);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(width, 0);
    ctx.lineTo(width * 0.90, 0);
    ctx.lineTo(width, dashY);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(0, 0, width, 24);

    // Rückspiegel sicher unterhalb der Kopfzeilen-Buttons
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(width / 2 - 4, 22, 8, 56);
    roundRect(ctx, width / 2 - 44, 72, 88, 24, 8);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    roundRect(ctx, width / 2 - 38, 76, 76, 16, 5);
    ctx.fillStyle = '#334155';
    ctx.fill();

    const dg = ctx.createLinearGradient(0, dashY, 0, height);
    dg.addColorStop(0, '#334155');
    dg.addColorStop(1, '#0f172a');
    ctx.fillStyle = dg;
    ctx.fillRect(0, dashY, width, height - dashY);

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, dashY);
    ctx.lineTo(width, dashY);
    ctx.stroke();

    const leds = [
      { cx: width * 0.24, col: state.lightShow ? ledColor(state, 1) : '#38bdf8' },
      { cx: width * 0.34, col: state.trafficLight === 'green' ? '#22c55e' : '#f59e0b' },
      { cx: width * 0.72, col: vehicle?.hasBeacon && state.beaconTimer > 0 ? '#38bdf8' : '#22c55e' },
    ];
    for (const l of leds) {
      ctx.beginPath();
      ctx.arc(l.cx, dashY + 26, 7, 0, TAU);
      ctx.fillStyle = l.col;
      ctx.fill();
    }

    ctx.save();
    ctx.translate(sw.cx, sw.cy);
    if (state.hornFlash > 0) ctx.scale(1.06, 1.06);
    ctx.beginPath();
    ctx.arc(0, 0, sw.r, 0, TAU);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-sw.r + 6, 0);
    ctx.lineTo(sw.r - 6, 0);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, sw.r - 6);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, sw.r * 0.34, 0, TAU);
    ctx.fillStyle = state.hornFlash > 0 ? '#facc15' : bodyCol;
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = state.hornFlash > 0 || vehicle?.kind === 'van' || vehicle?.kind === 'suv' ? '#0f172a' : '#ffffff';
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
  }

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state.view === 'inside') {
      drawInside();
    } else {
      drawOutside();
    }
  }

  function dispatch(action, { discrete = true } = {}) {
    const res = carwashAction(state, action);
    if (!res.ok) {
      diagnostics?.recordActionRejected('carwash', { action: action?.type || 'unknown' });
      return false;
    }
    state = res.state;
    if (discrete) {
      diagnostics?.incrementStat('carwash', 'actions', 1);
    }
    if (res.event === 'door') sound.doorMove();
    else if (res.event === 'traffic_stop') sound.trafficBeep('stop');
    else if (res.event === 'start' || res.event === 'jump' || res.event === 'repeat') sound.buttonClick();
    else if (res.event === 'horn') sound.horn(VEHICLE_MAP[state.vehicleId]);
    else if (res.event === 'wiper') sound.wiperSwish();
    else if (res.event === 'foam') sound.bubblePop();
    else if (res.event === 'view') {
      diagnostics?.incrementStat('carwash', 'viewSwitches', 1);
      sound.setInterior(state.view === 'inside');
      sound.buttonClick();
    }

    if (['setHallTheme', 'cycleHallTheme', 'toggleLightShow', 'toggleView'].includes(action.type)) {
      savePrefs(state);
      if (action.type === 'setHallTheme' || action.type === 'cycleHallTheme') {
        staticLayer = null;
      }
      updateTopButtons();
    }

    if (state.phase !== lastPhaseSeen) {
      lastPhaseSeen = state.phase;
      diagnostics?.recordPhaseChange('carwash', state.phase);
    }

    syncDock();
    return true;
  }

  /** In-place Updates im aktiven Wasch-Dock erhalten laufendes Slider-Ziehen (M4). */
  function syncWashDockInPlace(prog) {
    const currentIdx = prog.stations.indexOf(state.phase);
    for (const btn of dock.querySelectorAll('.cw-station-btn')) {
      const st = btn.dataset.station;
      const stIdx = prog.stations.indexOf(st);
      if (st === state.phase) {
        btn.setAttribute('aria-current', 'step');
        btn.classList.remove('is-done');
      } else {
        btn.removeAttribute('aria-current');
        btn.classList.toggle('is-done', stIdx !== -1 && currentIdx !== -1 && stIdx < currentIdx);
      }
    }

    const foamBtn = dock.querySelector('#cw-extra-foam');
    if (foamBtn) {
      const canFoam = ['prewash', 'foam', 'brush'].includes(state.phase);
      foamBtn.disabled = !canFoam;
    }

    const pauseBtn = dock.querySelector('#cw-pause');
    if (pauseBtn) {
      const wasPaused = pauseBtn.getAttribute('aria-pressed') === 'true';
      if (wasPaused !== state.paused) {
        pauseBtn.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
        pauseBtn.setAttribute('aria-label', state.paused ? 'Weiterwaschen' : 'Pause');
        pauseBtn.innerHTML = '';
        pauseBtn.appendChild(makeIcon(state.paused ? 'play' : 'pause'));
      }
    }
  }

  function syncDoneDockInPlace() {
    const repeatBtn = dock.querySelector('#cw-repeat');
    const outBtn = dock.querySelector('#cw-drive-out');
    if (repeatBtn) repeatBtn.disabled = state.exiting;
    if (outBtn) outBtn.disabled = state.exiting;
  }

  function syncDock() {
    const prog = PROGRAMS[state.program] || PROGRAMS.standard;
    const isWash = ['prewash', 'foam', 'brush', 'rinse', 'dry'].includes(state.phase);
    const mode = isWash ? `wash:${prog.stations.join(',')}` : state.phase;

    if (mode === lastDockMode) {
      if (isWash) {
        syncWashDockInPlace(prog);
        return;
      }
      if (state.phase === 'done') {
        syncDoneDockInPlace();
        return;
      }
      const key = `${state.program}|${state.foamColor}|${state.garage.join(',')}`;
      if (key === lastDockKey) return;
      lastDockKey = key;
    }

    lastDockMode = mode;
    lastDockKey = `${state.program}|${state.foamColor}|${state.garage.join(',')}`;
    dock.innerHTML = '';

    if (state.phase === 'choose') {
      const grid = document.createElement('div');
      grid.className = 'cw-garage-grid';
      for (const id of state.garage) {
        const vehicle = VEHICLE_MAP[id];
        if (!vehicle) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cw-car-card';
        btn.setAttribute('aria-label', vehicle.label);
        btn.dataset.vehicleId = id;
        btn.appendChild(makeMiniVehicleSvg(vehicle));
        btn.addEventListener('click', () => {
          sound.resume();
          dispatch({ type: 'selectVehicle', id });
        });
        grid.appendChild(btn);
      }
      dock.appendChild(grid);
      return;
    }

    if (state.phase === 'enter') {
      const row = document.createElement('div');
      row.className = 'cw-center-row';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'cw-drive-in';
      btn.className = 'cw-big-btn cw-big-btn-green';
      btn.setAttribute('aria-label', 'In die Waschhalle einfahren');
      btn.appendChild(makeIcon('driveIn'));
      btn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'driveInBoost' });
      });
      row.appendChild(btn);
      dock.appendChild(row);
      return;
    }

    if (state.phase === 'program') {
      const pRow = document.createElement('div');
      pRow.className = 'cw-prog-row';
      for (const pid of PROGRAM_ORDER) {
        const spec = PROGRAMS[pid];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cw-prog-btn';
        btn.dataset.program = pid;
        btn.setAttribute('aria-label', `Programm ${spec.label}`);
        btn.setAttribute('aria-pressed', state.program === pid ? 'true' : 'false');
        btn.appendChild(makeIcon(pid));
        btn.addEventListener('click', () => {
          sound.resume();
          sound.buttonClick();
          dispatch({ type: 'setProgram', id: pid });
        });
        pRow.appendChild(btn);
      }

      const fRow = document.createElement('div');
      fRow.className = 'cw-foam-row';
      const fGroup = document.createElement('div');
      fGroup.className = 'cw-foam-group';
      for (const fid of FOAM_ORDER) {
        const spec = FOAMS[fid];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cw-foam-dot cw-foam-${fid}`;
        btn.dataset.foam = fid;
        btn.setAttribute('aria-label', spec.label);
        btn.setAttribute('aria-pressed', state.foamColor === fid ? 'true' : 'false');
        btn.addEventListener('click', () => {
          sound.resume();
          sound.bubblePop();
          dispatch({ type: 'setFoam', id: fid });
        });
        fGroup.appendChild(btn);
      }

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.id = 'cw-start';
      startBtn.className = 'cw-start-btn';
      startBtn.setAttribute('aria-label', 'Waschgang starten');
      startBtn.appendChild(makeIcon('play'));
      startBtn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'startWash' });
      });

      fRow.appendChild(fGroup);
      fRow.appendChild(startBtn);
      dock.appendChild(pRow);
      dock.appendChild(fRow);
      return;
    }

    if (isWash) {
      const sRow = document.createElement('div');
      sRow.className = 'cw-station-row';
      sRow.style.gridTemplateColumns = `repeat(${prog.stations.length}, minmax(0, 1fr))`;
      for (const st of prog.stations) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cw-station-btn';
        btn.dataset.station = st;
        btn.setAttribute('aria-label', `Station ${STATION_LABELS[st] || st}`);
        btn.appendChild(makeIcon(st));
        btn.addEventListener('click', () => {
          sound.resume();
          dispatch({ type: 'jumpStation', station: st });
        });
        sRow.appendChild(btn);
      }

      const cRow = document.createElement('div');
      cRow.className = 'cw-control-row';

      const sliderWrap = document.createElement('div');
      sliderWrap.className = 'cw-slider-wrap';
      sliderWrap.appendChild(makeIcon('gauge', 'cw-slider-icon'));
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = 'cw-intensity';
      slider.className = 'cw-slider';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(Math.round(state.intensity * 100));
      slider.setAttribute('aria-label', 'Stärke und Tempo');
      slider.addEventListener('input', () => {
        sound.resume();
        dispatch({ type: 'setIntensity', value: Number(slider.value) / 100 }, { discrete: false });
      });
      sliderWrap.appendChild(slider);

      const foamBtn = document.createElement('button');
      foamBtn.type = 'button';
      foamBtn.id = 'cw-extra-foam';
      foamBtn.className = 'cw-action-round cw-foam-boost';
      foamBtn.setAttribute('aria-label', 'Extra Schaum sprühen');
      foamBtn.appendChild(makeIcon('extraFoam'));
      foamBtn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'extraFoam' });
      });

      const pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.id = 'cw-pause';
      pauseBtn.className = 'cw-action-round cw-pause-btn';
      pauseBtn.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', state.paused ? 'Weiterwaschen' : 'Pause');
      pauseBtn.appendChild(makeIcon(state.paused ? 'play' : 'pause'));
      pauseBtn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'togglePause' });
      });

      cRow.appendChild(sliderWrap);
      cRow.appendChild(foamBtn);
      cRow.appendChild(pauseBtn);
      dock.appendChild(sRow);
      dock.appendChild(cRow);
      syncWashDockInPlace(prog);
      return;
    }

    if (state.phase === 'done') {
      const row = document.createElement('div');
      row.className = 'cw-center-row';

      const repeatBtn = document.createElement('button');
      repeatBtn.type = 'button';
      repeatBtn.id = 'cw-repeat';
      repeatBtn.className = 'cw-big-btn cw-big-btn-blue';
      repeatBtn.setAttribute('aria-label', 'Nochmal waschen');
      repeatBtn.appendChild(makeIcon('repeat'));
      repeatBtn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'repeatWash' });
      });

      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.id = 'cw-drive-out';
      outBtn.className = 'cw-big-btn cw-big-btn-green';
      outBtn.setAttribute('aria-label', 'Ausfahren und nächstes Auto holen');
      outBtn.appendChild(makeIcon('driveOut'));
      outBtn.addEventListener('click', () => {
        sound.resume();
        dispatch({ type: 'driveOut' });
      });

      row.appendChild(repeatBtn);
      row.appendChild(outBtn);
      dock.appendChild(row);
      syncDoneDockInPlace();
    }
  }

  function handleCanvasPointer(ev, isMove = false) {
    if (!open) return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;

    if (!isMove) {
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const pt = particles[i];
        if (pt.kind !== 'bubble') continue;
        const dist = Math.hypot(x - pt.x, y - pt.y);
        if (dist <= pt.r + 12) {
          particles.splice(i, 1);
          sound.resume();
          sound.bubblePop();
          for (let s = 0; s < 3; s += 1) {
            spawnParticle({
              kind: 'sparkle',
              x: pt.x + (Math.random() - 0.5) * 14,
              y: pt.y + (Math.random() - 0.5) * 14,
              vx: (Math.random() - 0.5) * 40,
              vy: (Math.random() - 0.5) * 40,
              r: 5,
              color: '#ffffff',
              life: 0.35,
              maxLife: 0.35,
            });
          }
          return;
        }
      }
    }

    if (state.view === 'inside') {
      if (isMove || !state.vehicleId) return;
      const sw = getSteeringWheelMetrics();
      const hitWheel = Math.hypot(x - sw.cx, y - sw.cy) <= sw.r + 18;
      if (hitWheel) {
        sound.resume();
        dispatch({ type: 'triggerHorn' });
      } else if (y < sw.dashY) {
        sound.resume();
        dispatch({ type: 'triggerWiper' });
      }
      return;
    }

    if (!state.vehicleId) return;
    const m = getSceneMetrics();
    const hitCar =
      x >= m.carLeft - 14 &&
      x <= m.carLeft + m.carW + 14 &&
      y >= m.carTop - 16 &&
      y <= m.floorY + 8;
    if (!hitCar) return;

    if (!isMove) sound.resume();
    if (state.phase === 'prewash') {
      const u = Math.max(0, Math.min(1, (x - m.carLeft) / Math.max(1, m.carW)));
      dispatch({ type: 'sprayAt', u }, { discrete: !isMove });
      spawnParticle({
        kind: 'drop',
        x,
        y,
        vx: (Math.random() - 0.5) * 140,
        vy: -80 - Math.random() * 60,
        r: 3,
        color: '#e0f2fe',
        life: 0.4,
        maxLife: 0.4,
      });
    } else if (!isMove) {
      dispatch({ type: 'triggerHorn' });
    }
  }

  canvas.addEventListener('pointerdown', (ev) => {
    pointerDown = true;
    handleCanvasPointer(ev, false);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (!pointerDown) return;
    handleCanvasPointer(ev, true);
  });
  const endPointer = () => {
    pointerDown = false;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('pointerleave', endPointer);

  closeBtn.addEventListener('click', () => closeGame());
  viewBtn.addEventListener('click', () => {
    sound.resume();
    dispatch({ type: 'toggleView' });
  });
  lightsBtn.addEventListener('click', () => {
    sound.resume();
    sound.buttonClick();
    dispatch({ type: 'toggleLightShow' });
  });
  themeBtn.addEventListener('click', () => {
    sound.resume();
    sound.buttonClick();
    dispatch({ type: 'cycleHallTheme' });
  });
  muteBtn.addEventListener('click', () => {
    onToggleMute();
    updateTopButtons();
  });

  function frame(ts) {
    if (!open) return;
    const rawDtMs = lastFrameAt ? ts - lastFrameAt : 16.6;
    lastFrameAt = ts;
    if (rawDtMs > 120) {
      diagnostics?.recordSlowFrame('carwash', rawDtMs, { phase: state.phase, view: state.view });
    }
    const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));

    const prevPhase = state.phase;
    state = tickCarwash(state, dt);
    if (state.phase === 'brush' && !state.paused) {
      brushAngle += dt * (4 + state.intensity * 6);
    }
    if (state.phase !== prevPhase) {
      lastPhaseSeen = state.phase;
      diagnostics?.recordPhaseChange('carwash', state.phase);
      if (state.phase === 'done' && lastDoneSoundPhase !== 'done') {
        lastDoneSoundPhase = 'done';
        sound.done(state.hallTheme);
      } else if (state.phase !== 'done') {
        lastDoneSoundPhase = '';
      }
      syncDock();
    }

    emitParticles(dt);
    sound.update(state);
    render();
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
      phase: state.phase,
      view: state.view,
      hallTheme: state.hallTheme,
    });
    root.classList.remove('hidden');
    // Zuerst stummschalten, erst danach resume() (echter Mute-Fast-Path!)
    sound.setMuted(isMuted());
    sound.setInterior(state.view === 'inside');
    sound.resume();
    updateTopButtons();
    lastDockMode = '';
    lastDockKey = '';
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
    pointerDown = false;
    cancelAnimationFrame(raf);
    sound.stopAll();
    sound.suspend();
    diagnostics?.recordGameClose('carwash', { phase: state.phase, view: state.view });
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
      if (open && !history.state?.carwashGame) {
        history.pushState({ carwashGame: true }, '');
      }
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
