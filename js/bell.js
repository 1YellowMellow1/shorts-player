/**
 * Glockenstuben-Spiel: plastische Kirchturm-Grafik (Canvas 2D), 3 Bronze-Glocken
 * mit echter Pendel- und Klöppelphysik, bewegliche Schallluken, Tageszeit-Himmel,
 * Laterne, anklickbare Turmuhr, fliegende Vögel, 3 geflochtene Läuteseile mit
 * roten Quasten sowie Sakristei-Schaltkasten (komplett lesefrei, 0 Emojis, offline).
 */
import {
  BELLS,
  BELL_MAP,
  WEATHER_TYPES,
  createBellState,
  bellAction,
  stepBellState,
} from './bell-logic.js';
import { createBellSound } from './bell-sound.js';
import {
  WEATHER_SPECS,
  buildWeatherToggleIcon,
  buildWeatherIcon,
  buildClearWeatherIcon,
  createWeatherRenderer,
} from './bell-weather.js';
import {
  createRng,
  createQualityController,
  bakeBellSprite,
  createBellSprites,
  paintStoneWall,
  paintTimberFrame,
  paintSlateShingles,
  paintHalfTimberHouse,
  paintWindowTracery,
  paintCourtyardDetails,
} from './bell-art.js';
import {
  SEASON_SPECS,
  HOLIDAY_SPECS,
  getSeasonalExteriorPalette,
  buildSeasonToggleIcon,
  buildSeasonIcon,
  buildHolidayIcon,
  buildClearHolidayIcon,
  createFestiveRenderer,
} from './bell-festive.js';

const PREFS_KEY = 'shorts_player_bell_prefs_v1';
const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return {};
    const p = JSON.parse(raw);
    return p && typeof p === 'object' ? p : {};
  } catch {
    return {};
  }
}

function savePrefs(state) {
  try {
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({
        timeOfDay: state.timeOfDay,
        lampOn: state.lampOn,
        louversOpen: state.louversOpen,
        view: state.view,
        weather: state.weather,
        season: state.season,
        holiday: state.holiday,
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
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const SKY_PALETTES = {
  morning: {
    top: '#4f83c4',
    mid: '#9ec5e8',
    bottom: '#f9d8a7',
    wallTint: 'rgba(255, 224, 178, 0.10)',
    ambientDark: 0.08,
    sunY: 0.50,
    sunColor: '#fff1b8',
    cloudColor: 'rgba(255, 248, 236, 0.85)',
  },
  day: {
    top: '#2e86d6',
    mid: '#7ac0f5',
    bottom: '#d9f0ff',
    wallTint: 'rgba(255, 250, 240, 0.05)',
    ambientDark: 0.0,
    sunY: 0.20,
    sunColor: '#fff8d1',
    cloudColor: 'rgba(255, 255, 255, 0.90)',
  },
  evening: {
    top: '#322959',
    mid: '#9b4b6a',
    bottom: '#f79f5e',
    wallTint: 'rgba(255, 138, 76, 0.14)',
    ambientDark: 0.22,
    sunY: 0.44,
    sunColor: '#ffd285',
    cloudColor: 'rgba(255, 204, 173, 0.65)',
  },
  night: {
    top: '#0c1428',
    mid: '#18274a',
    bottom: '#2b3e6e',
    wallTint: 'rgba(30, 52, 99, 0.22)',
    ambientDark: 0.44,
    sunY: 0.18,
    sunColor: '#fef3c7',
    cloudColor: 'rgba(130, 155, 205, 0.22)',
  },
};

const STARS = [
  [0.14, 0.15, 1.4, 0.2],
  [0.24, 0.27, 1.9, 1.1],
  [0.32, 0.12, 1.2, 2.0],
  [0.43, 0.21, 1.6, 0.7],
  [0.57, 0.14, 2.0, 2.6],
  [0.65, 0.28, 1.3, 1.4],
  [0.74, 0.16, 1.8, 3.1],
  [0.84, 0.24, 1.5, 0.5],
  [0.21, 0.36, 1.1, 2.3],
  [0.79, 0.37, 1.2, 1.8],
];

const OUTSIDE_STARS = [
  [0.07, 0.14, 1.4, 0.3],
  [0.16, 0.08, 1.7, 1.2],
  [0.24, 0.22, 1.2, 2.4],
  [0.31, 0.13, 1.8, 0.9],
  [0.39, 0.07, 1.3, 1.8],
  [0.48, 0.16, 1.5, 2.9],
  [0.55, 0.09, 1.9, 0.5],
  [0.63, 0.20, 1.2, 1.6],
  [0.71, 0.11, 1.6, 2.2],
  [0.82, 0.09, 1.3, 0.8],
  [0.89, 0.21, 1.8, 3.0],
  [0.12, 0.31, 1.1, 1.5],
  [0.27, 0.37, 1.3, 2.7],
  [0.68, 0.33, 1.2, 0.4],
  [0.77, 0.41, 1.4, 1.9],
  [0.93, 0.35, 1.1, 2.5],
  [0.06, 0.45, 1.2, 0.7],
  [0.86, 0.48, 1.3, 2.1],
];

const EXTERIOR_PALETTES = {
  morning: {
    horizonGlow: 'rgba(255, 224, 156, 0.36)',
    farHill: '#7f9cb0',
    midHill: '#638873',
    nearHill: '#5e8c54',
    nearHillShadow: '#436b3c',
    treeDark: '#2f5c3a',
    treeLight: '#4f8551',
    trunk: '#5c3c24',
    wallLight: '#e3d1b8',
    wallMid: '#cab397',
    wallDark: '#9e866b',
    quoin: '#f0e2cd',
    roofLight: '#5a6e7e',
    roofDark: '#3c4c5a',
    houseWall: '#f0e1c9',
    houseWallAlt: '#e4d3be',
    houseRoof: '#a95843',
    houseRoofAlt: '#685952',
    courtyardWall: '#bfa98d',
    path: '#dfcea8',
    windowLit: '#fde68a',
    windowDark: '#3f4f63',
    villageGlow: 0.25,
    dialBg: '#fff8e7',
  },
  day: {
    horizonGlow: 'rgba(255, 250, 220, 0.22)',
    farHill: '#6f9ec2',
    midHill: '#528b71',
    nearHill: '#569447',
    nearHillShadow: '#3c7132',
    treeDark: '#276131',
    treeLight: '#489142',
    trunk: '#634128',
    wallLight: '#dfd2bd',
    wallMid: '#c4b196',
    wallDark: '#8f7b62',
    quoin: '#eee4d3',
    roofLight: '#4e677a',
    roofDark: '#2f4352',
    houseWall: '#f5ece0',
    houseWallAlt: '#e9dfd1',
    houseRoof: '#b85a3a',
    houseRoofAlt: '#5e5652',
    courtyardWall: '#c2ae93',
    path: '#e4d5b3',
    windowLit: '#fef3c7',
    windowDark: '#3a546d',
    villageGlow: 0.0,
    dialBg: '#fffaf0',
  },
  evening: {
    horizonGlow: 'rgba(251, 146, 60, 0.34)',
    farHill: '#624264',
    midHill: '#4c344f',
    nearHill: '#39463b',
    nearHillShadow: '#232e27',
    treeDark: '#1f2c27',
    treeLight: '#364a38',
    trunk: '#382518',
    wallLight: '#c79878',
    wallMid: '#966c55',
    wallDark: '#5b4036',
    quoin: '#deb292',
    roofLight: '#4d4158',
    roofDark: '#2c2536',
    houseWall: '#b98f7a',
    houseWallAlt: '#9f7c6f',
    houseRoof: '#753939',
    houseRoofAlt: '#433339',
    courtyardWall: '#846252',
    path: '#9e7e67',
    windowLit: '#fdba74',
    windowDark: '#2b2438',
    villageGlow: 0.85,
    dialBg: '#ffefc7',
  },
  night: {
    horizonGlow: 'rgba(56, 86, 148, 0.24)',
    farHill: '#17233f',
    midHill: '#142038',
    nearHill: '#152524',
    nearHillShadow: '#0b1617',
    treeDark: '#0d191b',
    treeLight: '#172b28',
    trunk: '#1f1814',
    wallLight: '#5a657d',
    wallMid: '#414a60',
    wallDark: '#252c3c',
    quoin: '#727e96',
    roofLight: '#28344b',
    roofDark: '#151c2b',
    houseWall: '#394154',
    houseWallAlt: '#31384a',
    houseRoof: '#2b2633',
    houseRoofAlt: '#1e2230',
    courtyardWall: '#384152',
    path: '#444e61',
    windowLit: '#fde08a',
    windowDark: '#141a26',
    villageGlow: 1.0,
    dialBg: '#fef3c7',
  },
};

function buildViewIcon(view) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-top-svg', 'aria-hidden': 'true' });
  if (view === 'inside') {
    // Glocken-Symbol: aktuell in der Glockenstube (innen)
    svgEl('rect', { x: 8.5, y: 3.5, width: 7, height: 2.6, rx: 1.2, fill: '#7c4a21' }, svg);
    svgEl('path', {
      d: 'M12 6.2 C8.4 6.2 7.4 9.5 7.1 13.6 L4.8 17.6 H19.2 L16.9 13.6 C16.6 9.5 15.6 6.2 12 6.2 Z',
      fill: '#d99b38',
      stroke: '#5b3610',
      'stroke-width': 1.4,
      'stroke-linejoin': 'round',
    }, svg);
    svgEl('circle', { cx: 12, cy: 19.6, r: 2, fill: '#334155' }, svg);
  } else {
    // Kirchturm-Silhouette: aktuell in der Außenansicht
    svgEl('path', {
      d: 'M12 2.5 L8.5 9.2 H15.5 Z',
      fill: 'currentColor',
      opacity: 0.9,
    }, svg);
    svgEl('rect', { x: 8.5, y: 9.2, width: 7, height: 10.2, rx: 0.6, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8 }, svg);
    svgEl('circle', { cx: 12, cy: 13.1, r: 1.7, fill: 'currentColor' }, svg);
    svgEl('path', { d: 'M10.4 19.4 V16.8 A1.6 1.6 0 0 1 13.6 16.8 V19.4', fill: 'currentColor' }, svg);
    svgEl('path', { d: 'M3.5 20.2 Q12 17.6 20.5 20.2', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  }
  return svg;
}

function buildTimeIcon(timeOfDay) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-top-svg', 'aria-hidden': 'true' });
  if (timeOfDay === 'morning') {
    svgEl('path', { d: 'M4 17h16', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M7 17a5 5 0 0 1 10 0', fill: '#f59e0b', stroke: '#b45309', 'stroke-width': 1.4 }, svg);
    svgEl('path', { d: 'M12 6v3M6.2 9.2l2 2M17.8 9.2l-2 2', stroke: '#f59e0b', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  } else if (timeOfDay === 'day') {
    svgEl('circle', { cx: 12, cy: 12, r: 4.5, fill: '#f59e0b' }, svg);
    svgEl('path', {
      d: 'M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7',
      stroke: '#f59e0b', 'stroke-width': 2, 'stroke-linecap': 'round',
    }, svg);
  } else if (timeOfDay === 'evening') {
    svgEl('path', { d: 'M4 17h16', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M7 17a5 5 0 0 1 10 0', fill: '#ea580c' }, svg);
    svgEl('path', { d: 'M5 12h4M15 11h4', stroke: '#fb923c', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  } else {
    svgEl('path', {
      d: 'M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z',
      fill: '#1e3a8a',
      stroke: '#1e3a8a',
      'stroke-width': 1.2,
      'stroke-linejoin': 'round',
    }, svg);
    svgEl('circle', { cx: 16.5, cy: 7.5, r: 1.3, fill: '#f59e0b' }, svg);
  }
  return svg;
}

function buildBellDockIcon(sizeScale) {
  const s = 18 + Math.round(sizeScale * 18);
  const svg = svgEl('svg', {
    viewBox: '0 0 36 36',
    class: 'bell-dock-svg',
    style: `width:${s}px;height:${s}px;`,
    'aria-hidden': 'true',
  });
  svgEl('rect', { x: 11, y: 4, width: 14, height: 4.5, rx: 2, fill: '#7c4a21' }, svg);
  svgEl('path', {
    d: 'M18 8 C12.2 8 10.6 13.4 10.2 20 L6.8 26.2 H29.2 L25.8 20 C25.4 13.4 23.8 8 18 8 Z',
    fill: '#d99b38',
    stroke: '#5b3610',
    'stroke-width': 1.8,
    'stroke-linejoin': 'round',
  }, svg);
  svgEl('path', { d: 'M12.5 19 H23.5', stroke: '#f7d88b', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, svg);
  svgEl('rect', { x: 6.5, y: 24.8, width: 23, height: 2.8, rx: 1.4, fill: '#b87a20' }, svg);
  svgEl('circle', { cx: 18, cy: 30, r: 2.8, fill: '#3f3f46' }, svg);
  return svg;
}

function buildFullPealIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 42 36', class: 'bell-action-svg', 'aria-hidden': 'true' });
  const drawMini = (cx, cy, sc, fill) => {
    const g = svgEl('g', { transform: `translate(${cx} ${cy}) scale(${sc})` }, svg);
    svgEl('path', {
      d: 'M0 -10 C-4.8 -10 -6 -5.5 -6.3 0 L-9 5.5 H9 L6.3 0 C6 -5.5 4.8 -10 0 -10 Z',
      fill,
      stroke: '#5b3610',
      'stroke-width': 1.4,
      'stroke-linejoin': 'round',
    }, g);
    svgEl('circle', { cx: 0, cy: 7.4, r: 2, fill: '#334155' }, g);
  };
  drawMini(9.5, 22, 0.72, '#e2b053');
  drawMini(32.5, 22, 0.72, '#e2b053');
  drawMini(21, 17, 1.0, '#f0bf5c');
  svgEl('path', { d: 'M5 9 Q2.5 12 5 15', fill: 'none', stroke: '#fef08a', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  svgEl('path', { d: 'M37 9 Q39.5 12 37 15', fill: 'none', stroke: '#fef08a', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  return svg;
}

function buildHammerIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 42 36', class: 'bell-action-svg', 'aria-hidden': 'true' });
  svgEl('path', {
    d: 'M16 9 C11.5 9 10 13.5 9.6 19.5 L7 25.5 H25 L22.4 19.5 C22 13.5 20.5 9 16 9 Z',
    fill: '#d99b38',
    stroke: '#5b3610',
    'stroke-width': 1.8,
    'stroke-linejoin': 'round',
  }, svg);
  svgEl('circle', { cx: 16, cy: 28, r: 2.5, fill: '#334155' }, svg);
  svgEl('path', { d: 'M29.5 15 L35.5 28', stroke: '#475569', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
  svgEl('circle', { cx: 28.5, cy: 14, r: 4.5, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.4 }, svg);
  svgEl('path', { d: 'M24.2 10 L26.2 7.5M23.5 17.5 L26 19.2', stroke: '#fde047', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  return svg;
}

function buildChimeIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 42 36', class: 'bell-action-svg', 'aria-hidden': 'true' });
  svgEl('circle', { cx: 15, cy: 19, r: 10.5, fill: '#fff8eb', stroke: '#7c4a21', 'stroke-width': 2.2 }, svg);
  svgEl('path', { d: 'M15 19 V12.5 M15 19 L20 20.5', stroke: '#2b211b', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
  svgEl('circle', { cx: 15, cy: 19, r: 1.8, fill: '#2b211b' }, svg);
  // Noten-Symbol rechts
  svgEl('path', { d: 'M29.5 24 V10 L37.5 8 V21', fill: 'none', stroke: '#fef08a', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  svgEl('circle', { cx: 27.5, cy: 24.5, r: 3.1, fill: '#fef08a' }, svg);
  svgEl('circle', { cx: 35.5, cy: 21.5, r: 3.1, fill: '#fef08a' }, svg);
  return svg;
}

function buildLouversIcon(open) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-top-svg', 'aria-hidden': 'true' });
  svgEl('path', { d: 'M6 20V10a6 6 0 0 1 12 0v10Z', fill: open ? '#bae6fd' : '#78502e', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
  if (open) {
    svgEl('path', { d: 'M6 12l4-1.5M14 10.5L18 12M6 16l4-1.5M14 14.5L18 16', stroke: '#5b3610', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
  } else {
    svgEl('path', { d: 'M6 11h12M6 14h12M6 17h12', stroke: '#3f2610', 'stroke-width': 2 }, svg);
  }
  return svg;
}

export function createBellGame({
  root,
  isMuted,
  onToggleMute,
  onOpen,
  onClose,
  diagnostics = null,
}) {
  const stage = root.querySelector('#bell-stage');
  const canvas = root.querySelector('#bell-canvas');
  let ctx = canvas.getContext('2d');
  const dock = root.querySelector('#bell-dock');
  const weatherToggleBtn = root.querySelector('#bell-weather-toggle');
  const weatherPanel = root.querySelector('#bell-weather-panel');
  const seasonToggleBtn = root.querySelector('#bell-season-toggle');
  const seasonPanel = root.querySelector('#bell-season-panel');
  const closeBtn = root.querySelector('#bell-close');
  const viewBtn = root.querySelector('#bell-view');
  const timeBtn = root.querySelector('#bell-time');
  const lampBtn = root.querySelector('#bell-lamp');
  const louversBtn = root.querySelector('#bell-louvers');
  const muteBtn = root.querySelector('#bell-mute');
  const muteOn = root.querySelector('#bell-mute-on');
  const muteOff = root.querySelector('#bell-mute-off');

  const sound = createBellSound();
  const state = createBellState(loadPrefs());
  const sprites = createBellSprites();
  const weatherRenderer = createWeatherRenderer(sprites);
  const festiveRenderer = createFestiveRenderer();
  const quality = createQualityController(2);
  const bellSpriteCache = new Map();
  let lastBakeTotalMs = 0;

  // Feste Partikel-Pools (keine Allokationen im Render-Loop)
  const fxRng = createRng(0x7c41d3);
  const MAX_DUST = 24;
  const dustPool = Array.from({ length: MAX_DUST }, () => ({
    x: fxRng(),
    y: fxRng(),
    r: 2.6 + fxRng() * 4.2,
    vx: (fxRng() - 0.5) * 0.014,
    vy: -0.008 - fxRng() * 0.014,
    phase: fxRng() * TAU,
    excite: 0,
  }));

  const MAX_SPARKS = 32;
  const sparks = [];

  const MAX_SMOKE = 24;
  const smokePool = [];
  let smokeTimer = 0;

  const MAX_LEAVES = 16;
  const leafPool = [];
  let leafTimer = 0;

  function spawnBellSparks(bellId, side, strength) {
    const bLayout = layout?.bells?.[bellId];
    if (!bLayout) return;
    const bell = state.bells[bellId];
    const cx = bLayout.px - Math.sin(bell.angle) * bLayout.bellH * 0.72 + side * bLayout.bellW * 0.36;
    const cy = bLayout.py + Math.cos(bell.angle) * bLayout.bellH * 0.76;
    const count = Math.round(5 + strength * 6);
    for (let i = 0; i < count; i += 1) {
      const a = (side >= 0 ? -0.35 : Math.PI - 0.35) + (fxRng() - 0.5) * 1.9;
      const spd = 48 + fxRng() * 110 * strength;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 24,
        size: 8 + fxRng() * 12,
        age: 0,
        maxAge: 0.35 + fxRng() * 0.25,
      });
      if (sparks.length > MAX_SPARKS) sparks.shift();
    }
    // Staub in den Lichtstrahlen kurz aufwirbeln
    for (const d of dustPool) {
      d.excite = Math.min(1, d.excite + 0.55 * strength);
    }
  }

  function getBellSprite(bLayout) {
    const qDpr = Math.min(2, Math.max(1, dpr));
    const key = `${bLayout.id}:${Math.round(bLayout.bellW)}x${Math.round(bLayout.bellH)}:${qDpr.toFixed(2)}`;
    const hit = bellSpriteCache.get(key);
    if (hit) return hit;
    const seed = bLayout.id === 'big' ? 101 : bLayout.id === 'mid' ? 202 : 303;
    const sp = bakeBellSprite(bLayout.bellW, bLayout.bellH, qDpr, seed);
    bellSpriteCache.set(key, sp);
    lastBakeTotalMs = sp.bakeMs;
    quality.setLastBakeMs(lastBakeTotalMs);
    if (bellSpriteCache.size > 9) {
      const firstKey = bellSpriteCache.keys().next().value;
      bellSpriteCache.delete(firstKey);
    }
    return sp;
  }

  function updatePerfWindow() {
    if (typeof window === 'undefined') return;
    window.__bellPerf = quality.getSnapshot();
  }

  let open = false;
  let ignoringBackPop = false;
  let raf = 0;
  let lastTs = 0;
  let width = 1;
  let height = 1;
  let dpr = 1;
  let layout = null;
  let staticLayer = null;
  let staticLayerKey = '';
  let outsideStaticLayer = null;
  let outsideStaticLayerKey = '';
  let transitionCanvas = null;
  let dockRendered = false;
  let weatherRendered = false;
  let seasonRendered = false;
  let activeDrag = null;
  let introWiggleTime = 0;

  const motorButtons = {};
  const weatherButtons = {};
  const seasonButtons = {};
  const holidayButtons = {};
  let pealBtn = null;
  let clearHolidayBtn = null;
  let clearWeatherBtn = null;

  function renderSeasonPanel() {
    if (!seasonPanel) return;
    if (seasonRendered) {
      updateSeasonUI();
      return;
    }
    seasonRendered = true;
    seasonPanel.textContent = '';

    const seasonRow = document.createElement('div');
    seasonRow.className = 'bell-season-row';
    for (const spec of SEASON_SPECS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bell-season-btn';
      btn.dataset.season = spec.id;
      btn.setAttribute('aria-pressed', String(state.season === spec.id));
      btn.setAttribute('aria-label', `Jahreszeit ${spec.label}`);
      const led = document.createElement('span');
      led.className = 'bell-led';
      led.setAttribute('aria-hidden', 'true');
      btn.appendChild(led);
      btn.appendChild(buildSeasonIcon(spec.id));
      btn.addEventListener('click', () => {
        sound.resume();
        const changed = state.season !== spec.id;
        const res = bellAction(state, { type: 'setSeason', season: spec.id });
        if (res.ok && changed) {
          outsideStaticLayerKey = '';
          staticLayerKey = '';
          sound.playSwitch(true);
          savePrefs(state);
          diagnostics?.incrementStat('bell', 'actions');
          diagnostics?.recordEvent('bell', 'action', { action: 'setSeason', season: res.season });
        }
        updateSeasonUI();
      });
      seasonButtons[spec.id] = btn;
      seasonRow.appendChild(btn);
    }

    const divider = document.createElement('div');
    divider.className = 'bell-season-divider';

    const clearHolBtn = document.createElement('button');
    clearHolBtn.type = 'button';
    clearHolBtn.id = 'bell-holiday-clear';
    clearHolBtn.className = 'bell-holiday-clear';
    clearHolBtn.setAttribute('aria-label', 'Feiertag ausschalten');
    clearHolBtn.appendChild(buildClearHolidayIcon());
    clearHolBtn.addEventListener('click', () => {
      if (!state.holiday || state.holiday === 'none') return;
      sound.resume();
      const res = bellAction(state, { type: 'setHoliday', holiday: 'none' });
      if (res.ok) {
        sound.playSwitch(false);
        savePrefs(state);
        diagnostics?.incrementStat('bell', 'actions');
      }
      updateSeasonUI();
    });
    clearHolidayBtn = clearHolBtn;
    seasonRow.appendChild(clearHolBtn);

    const holGrid = document.createElement('div');
    holGrid.className = 'bell-holiday-grid';
    for (const spec of HOLIDAY_SPECS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bell-holiday-btn';
      btn.dataset.holiday = spec.id;
      btn.setAttribute('aria-pressed', String(state.holiday === spec.id));
      btn.setAttribute('aria-label', `Feiertag ${spec.label}`);
      const led = document.createElement('span');
      led.className = 'bell-led';
      led.setAttribute('aria-hidden', 'true');
      btn.appendChild(led);
      btn.appendChild(buildHolidayIcon(spec.id));
      btn.addEventListener('click', () => {
        sound.resume();
        const res = bellAction(state, { type: 'setHoliday', holiday: spec.id });
        if (res.ok) {
          sound.playSwitch(res.holiday !== 'none');
          if (res.holiday === 'carnival') {
            festiveRenderer.spawnConfettiBurst(0.5, 0.25, 24);
          } else if (res.holiday === 'newyear') {
            festiveRenderer.spawnFirework(0.5, 0.26);
            sound.playFirework();
          }
          savePrefs(state);
          diagnostics?.incrementStat('bell', 'actions');
          diagnostics?.recordEvent('bell', 'action', { action: 'setHoliday', holiday: res.holiday });
        }
        updateSeasonUI();
      });
      holidayButtons[spec.id] = btn;
      holGrid.appendChild(btn);
    }

    seasonPanel.append(seasonRow, divider, holGrid);
    updateSeasonUI();
  }

  function updateSeasonUI() {
    const isInside = state.view !== 'outside';
    const hasHoliday = state.holiday && state.holiday !== 'none';

    if (seasonToggleBtn) {
      seasonToggleBtn.classList.toggle('is-inside', isInside);
      seasonToggleBtn.classList.toggle('has-holiday', hasHoliday);
      seasonToggleBtn.setAttribute('aria-pressed', String(state.seasonOpen));
      seasonToggleBtn.textContent = '';
      seasonToggleBtn.appendChild(buildSeasonToggleIcon(state.season, state.holiday));
    }
    if (seasonPanel) {
      seasonPanel.classList.toggle('hidden', !state.seasonOpen);
      seasonPanel.classList.toggle('is-inside', isInside);
    }
    if (clearHolidayBtn) {
      clearHolidayBtn.disabled = !hasHoliday;
    }
    for (const spec of SEASON_SPECS) {
      const btn = seasonButtons[spec.id];
      if (!btn) continue;
      btn.setAttribute('aria-pressed', String(state.season === spec.id));
    }
    for (const spec of HOLIDAY_SPECS) {
      const btn = holidayButtons[spec.id];
      if (!btn) continue;
      btn.setAttribute('aria-pressed', String(state.holiday === spec.id));
    }
  }

  function hasAnyWeather() {
    return WEATHER_TYPES.some((id) => state.weather[id]);
  }

  function renderWeatherPanel() {
    if (!weatherPanel) return;
    if (weatherRendered) {
      updateWeatherUI();
      return;
    }
    weatherRendered = true;
    weatherPanel.textContent = '';

    const head = document.createElement('div');
    head.className = 'bell-weather-head';
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.id = 'bell-weather-clear';
    clearBtn.className = 'bell-weather-clear';
    clearBtn.setAttribute('aria-label', 'Alle Wetter ausschalten');
    clearBtn.appendChild(buildClearWeatherIcon());
    clearBtn.addEventListener('click', () => {
      if (!hasAnyWeather()) return;
      sound.resume();
      bellAction(state, { type: 'clearWeather' });
      sound.setWeather(state.weather);
      sound.playSwitch(false);
      savePrefs(state);
      diagnostics?.incrementStat('bell', 'actions');
      diagnostics?.recordEvent('bell', 'action', { action: 'clearWeather' });
      updateWeatherUI();
    });
    clearWeatherBtn = clearBtn;

    const closeWeatherBtn = document.createElement('button');
    closeWeatherBtn.type = 'button';
    closeWeatherBtn.id = 'bell-weather-close';
    closeWeatherBtn.className = 'bell-weather-close';
    closeWeatherBtn.setAttribute('aria-label', 'Wetter-Steuerung schließen');
    const closeSvg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-weather-clear-svg', 'aria-hidden': 'true' });
    svgEl('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': 2.6, 'stroke-linecap': 'round', d: 'M6 6l12 12M18 6L6 18' }, closeSvg);
    closeWeatherBtn.appendChild(closeSvg);
    closeWeatherBtn.addEventListener('click', () => {
      sound.resume();
      bellAction(state, { type: 'closePanels' });
      sound.playSwitch(false);
      updateWeatherUI();
      updateSeasonUI();
    });
    head.append(clearBtn, closeWeatherBtn);

    const grid = document.createElement('div');
    grid.className = 'bell-weather-grid';
    for (const spec of WEATHER_SPECS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bell-weather-btn';
      btn.dataset.weather = spec.id;
      btn.setAttribute('aria-pressed', String(Boolean(state.weather[spec.id])));
      btn.setAttribute('aria-label', `${spec.label} einschalten`);
      const led = document.createElement('span');
      led.className = 'bell-led';
      led.setAttribute('aria-hidden', 'true');
      btn.appendChild(led);
      btn.appendChild(buildWeatherIcon(spec.id));
      btn.addEventListener('click', () => {
        sound.resume();
        const res = bellAction(state, { type: 'toggleWeather', id: spec.id });
        if (res.ok) {
          sound.setWeather(state.weather);
          sound.playSwitch(res.active);
          savePrefs(state);
          diagnostics?.incrementStat('bell', 'actions');
          diagnostics?.recordEvent('bell', 'action', {
            action: 'toggleWeather',
            id: spec.id,
            active: res.active,
          });
        }
        updateWeatherUI();
      });
      weatherButtons[spec.id] = btn;
      grid.appendChild(btn);
    }

    weatherPanel.append(head, grid);
    updateWeatherUI();
  }

  function updateWeatherUI() {
    const isOutside = state.view === 'outside';
    const any = hasAnyWeather();

    if (weatherToggleBtn) {
      weatherToggleBtn.classList.remove('hidden');
      weatherToggleBtn.classList.toggle('has-active', any);
      weatherToggleBtn.setAttribute('aria-pressed', String(state.weatherOpen));
      weatherToggleBtn.textContent = '';
      weatherToggleBtn.appendChild(buildWeatherToggleIcon(any));
    }

    if (weatherPanel) {
      weatherPanel.classList.toggle('hidden', !state.weatherOpen);
      weatherPanel.classList.toggle('is-inside', !isOutside);
    }

    if (clearWeatherBtn) {
      clearWeatherBtn.disabled = !any;
    }

    for (const spec of WEATHER_SPECS) {
      const btn = weatherButtons[spec.id];
      if (!btn) continue;
      const active = Boolean(state.weather[spec.id]);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', `${spec.label} ${active ? 'ausschalten' : 'einschalten'}`);
    }
  }

  function renderDock() {
    if (dockRendered) {
      updateDockState();
      return;
    }
    dockRendered = true;
    dock.textContent = '';

    const row1 = document.createElement('div');
    row1.className = 'bell-dock-row';
    // Räumlich 1:1 unter der jeweiligen Glocke & Seil-Quaste: links mittel, Mitte groß, rechts klein
    for (const spec of [BELL_MAP.mid, BELL_MAP.big, BELL_MAP.small]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bell-switch-btn';
      btn.dataset.bell = spec.id;
      btn.setAttribute('aria-label', `${spec.label} einschalten`);
      btn.setAttribute('aria-pressed', 'false');
      const led = document.createElement('span');
      led.className = 'bell-led';
      led.setAttribute('aria-hidden', 'true');
      btn.appendChild(led);
      btn.appendChild(buildBellDockIcon(spec.size));
      btn.addEventListener('click', () => {
        sound.resume();
        const res = bellAction(state, { type: 'toggleMotor', id: spec.id });
        if (res.ok) {
          sound.playSwitch(res.motorOn);
          diagnostics?.incrementStat('bell', 'actions');
          diagnostics?.recordEvent('bell', 'action', {
            action: 'toggleMotor',
            id: spec.id,
            motorOn: res.motorOn,
          });
        }
        updateDockState();
      });
      motorButtons[spec.id] = btn;
      row1.appendChild(btn);
    }

    const row2 = document.createElement('div');
    row2.className = 'bell-dock-row';

    pealBtn = document.createElement('button');
    pealBtn.type = 'button';
    pealBtn.id = 'bell-peal';
    pealBtn.className = 'bell-action-btn bell-peal-btn';
    pealBtn.setAttribute('aria-label', 'Vollgeläut starten');
    pealBtn.setAttribute('aria-pressed', 'false');
    pealBtn.appendChild(buildFullPealIcon());
    pealBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'toggleFullPeal' });
      if (res.ok) {
        sound.playSwitch(res.fullPealActive);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'toggleFullPeal',
          fullPealActive: res.fullPealActive,
        });
      }
      updateDockState();
    });

    const hammerBtn = document.createElement('button');
    hammerBtn.type = 'button';
    hammerBtn.id = 'bell-hammer';
    hammerBtn.className = 'bell-action-btn';
    hammerBtn.setAttribute('aria-label', 'Uhrschlag-Hammer auslösen');
    hammerBtn.appendChild(buildHammerIcon());
    hammerBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'hammer' });
      if (res.ok) {
        sound.playSwitch(true);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'hammer' });
      }
    });

    const chimeBtn = document.createElement('button');
    chimeBtn.type = 'button';
    chimeBtn.id = 'bell-chime';
    chimeBtn.className = 'bell-action-btn';
    chimeBtn.setAttribute('aria-label', 'Viertelstunden-Motiv spielen');
    chimeBtn.appendChild(buildChimeIcon());
    chimeBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'chime' });
      if (res.ok) {
        sound.playSwitch(true);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'chime' });
      }
    });

    row2.append(pealBtn, hammerBtn, chimeBtn);
    dock.append(row1, row2);
    updateDockState();
  }

  function updateDockState() {
    for (const spec of BELLS) {
      const btn = motorButtons[spec.id];
      if (!btn) continue;
      const on = state.bells[spec.id].motorOn;
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', `${spec.label} ${on ? 'ausschalten' : 'einschalten'}`);
    }
    if (pealBtn) {
      pealBtn.setAttribute('aria-pressed', String(state.fullPealActive));
      pealBtn.setAttribute('aria-label', state.fullPealActive ? 'Vollgeläut stoppen' : 'Vollgeläut starten');
    }
  }

  function updateTopButtons() {
    if (viewBtn) {
      viewBtn.textContent = '';
      viewBtn.appendChild(buildViewIcon(state.view));
      viewBtn.setAttribute('aria-pressed', String(state.view === 'outside'));
      viewBtn.setAttribute(
        'aria-label',
        state.view === 'outside' ? 'In die Glockenstube wechseln' : 'Turm von außen ansehen'
      );
    }

    const timeLabels = {
      morning: 'Tageszeit: Morgen',
      day: 'Tageszeit: Mittag',
      evening: 'Tageszeit: Abendrot',
      night: 'Tageszeit: Sternennacht',
    };
    timeBtn.textContent = '';
    timeBtn.appendChild(buildTimeIcon(state.timeOfDay));
    timeBtn.setAttribute('aria-label', timeLabels[state.timeOfDay] || 'Tageszeit wechseln');

    lampBtn.setAttribute('aria-pressed', String(state.lampOn));
    lampBtn.setAttribute('aria-label', state.lampOn ? 'Turm-Laterne ausschalten' : 'Turm-Laterne einschalten');

    louversBtn.textContent = '';
    louversBtn.appendChild(buildLouversIcon(state.louversOpen));
    louversBtn.setAttribute('aria-pressed', String(state.louversOpen));
    louversBtn.setAttribute('aria-label', state.louversOpen ? 'Schallluken schließen' : 'Schallluken öffnen');

    const muted = isMuted();
    sound.setMuted(muted);
    sound.setLouvers(state.louversOpen);
    sound.setView(state.view);
    sound.setWeather(state.weather);
    muteOn.classList.toggle('hidden', muted);
    muteOff.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
    updateWeatherUI();
    updateSeasonUI();
  }

  function computeLayout() {
    const w = width;
    const h = height;
    const topSafe = Math.max(66, Math.min(82, h * 0.115));
    const archCenterX = w * 0.5;
    const archW = Math.min(w * 0.92, 416);
    const archLeft = archCenterX - archW / 2;
    const archTop = topSafe + 4;
    const floorY = h - Math.max(16, h * 0.032);
    const usableH = Math.max(280, floorY - archTop);

    const clockR = Math.max(22, Math.min(31, usableH * 0.056, w * 0.078));
    const clockY = archTop + clockR + 14;

    // Zwei-Etagen-Glockenstuhl: oben links/rechts (Mittel + Klein), darunter zentriert (Groß)
    const beam1Y = clockY + clockR + Math.max(24, usableH * 0.052);
    const beam2Y = beam1Y + Math.max(106, Math.min(148, usableH * 0.255));
    const ropeBottomY = floorY - Math.max(36, Math.min(54, usableH * 0.095));

    const bellScale = Math.max(0.68, Math.min(1.06, Math.min(archW / 380, usableH / 520)));
    const topOffset = Math.min(archW * 0.225, 92);

    const positions = {
      mid: { x: archCenterX - topOffset, y: beam1Y + 4 * bellScale },
      small: { x: archCenterX + topOffset, y: beam1Y + 12 * bellScale },
      big: { x: archCenterX, y: beam2Y + 4 * bellScale },
    };

    const ropeXs = {
      mid: archCenterX - archW * 0.29,
      big: archCenterX,
      small: archCenterX + archW * 0.29,
    };

    const bells = {};
    for (const spec of BELLS) {
      const p = positions[spec.id];
      const baseH = 98 * spec.size * bellScale;
      const baseW = 82 * spec.size * bellScale;
      const wheelR = 29 * spec.size * bellScale;
      const ropeX = ropeXs[spec.id];
      bells[spec.id] = {
        ...spec,
        px: p.x,
        py: p.y,
        bellH: baseH,
        bellW: baseW,
        wheelR,
        ropeX,
        ropeTopY: p.y,
        ropeBottomY,
      };
    }

    const outside = computeOutsideLayout(w, h, topSafe);

    layout = {
      w,
      h,
      archCenterX,
      archW,
      archLeft,
      archTop,
      archBottom: floorY,
      clockX: archCenterX,
      clockY,
      clockR,
      beamY: beam1Y,
      beam1Y,
      beam2Y,
      floorY,
      bellScale,
      lampX: archLeft + archW * 0.22,
      lampY: clockY + 6,
      bells,
      outside,
    };
  }

  function computeOutsideLayout(w, h, topSafe) {
    const horizonY = h * 0.78;
    const hillTopY = h * 0.73;
    const usableH = Math.max(220, hillTopY - topSafe);
    const towerCenterX = w * 0.42;
    const towerW = Math.max(76, Math.min(w * 0.27, 122, usableH * 0.41));

    const spireTipY = Math.max(topSafe + 34, topSafe + usableH * 0.14);
    const eavesY = spireTipY + Math.max(66, (hillTopY - spireTipY) * 0.32);
    const belfryTopY = eavesY + Math.max(9, usableH * 0.028);
    const belfryBottomY = eavesY + Math.max(60, (hillTopY - eavesY) * 0.40);
    const belfryH = belfryBottomY - belfryTopY;
    const belfryCenterY = (belfryTopY + belfryBottomY) * 0.5;

    const archPad = towerW * 0.085;
    const archGap = towerW * 0.055;
    const sideW = (towerW - archPad * 2 - archGap * 2) * 0.30;
    const midW = (towerW - archPad * 2 - archGap * 2) * 0.40;
    const startX = towerCenterX - towerW / 2 + archPad;
    const sideH = belfryH * 0.76;
    const bigH = belfryH * 0.88;

    const arches = {
      mid: {
        id: 'mid',
        x: startX,
        w: sideW,
        top: belfryBottomY - sideH - belfryH * 0.04,
        bottom: belfryBottomY - belfryH * 0.04,
        h: sideH,
      },
      big: {
        id: 'big',
        x: startX + sideW + archGap,
        w: midW,
        top: belfryBottomY - bigH - belfryH * 0.04,
        bottom: belfryBottomY - belfryH * 0.04,
        h: bigH,
      },
      small: {
        id: 'small',
        x: startX + sideW + archGap + midW + archGap,
        w: sideW,
        top: belfryBottomY - sideH - belfryH * 0.04,
        bottom: belfryBottomY - belfryH * 0.04,
        h: sideH,
      },
    };

    const clockZoneTop = belfryBottomY + 8;
    const clockZoneH = hillTopY - clockZoneTop;
    const clockR = Math.max(14, Math.min(towerW * 0.24, Math.max(18, clockZoneH) * 0.24));
    const clockX = towerCenterX;
    const clockY = clockZoneTop + clockR + Math.max(6, clockZoneH * 0.06);

    const towerLeft = towerCenterX - towerW / 2;
    const towerRight = towerCenterX + towerW / 2;
    const towerBaseY = hillTopY + 26;

    const belowCorniceY = clockY + clockR + 22;
    const maxPortalH = Math.max(24, towerBaseY - belowCorniceY - 12);
    const portalW = towerW * 0.36;
    const portalH = Math.max(24, Math.min(44, maxPortalH));
    const portal = {
      x: towerCenterX - portalW / 2,
      y: towerBaseY - portalH,
      w: portalW,
      h: portalH,
      lanternX: towerCenterX,
      lanternY: Math.max(clockY + clockR + 21, towerBaseY - portalH - 10),
    };

    const naveW = Math.min(w * 0.34, towerW * 1.48);
    const naveH = Math.max(54, Math.min(92, usableH * 0.26));
    const naveTopY = towerBaseY - naveH;
    const nave = {
      x: towerRight - 2,
      y: naveTopY,
      w: naveW,
      h: naveH,
      roofPeakY: naveTopY - Math.max(30, naveH * 0.50),
      baseY: towerBaseY,
      windows: [0.22, 0.50, 0.78].map((f) => ({
        cx: towerRight - 2 + naveW * f,
        w: Math.max(10, naveW * 0.12),
        top: naveTopY + naveH * 0.22,
        bottom: naveTopY + naveH * 0.68,
      })),
    };

    const houses = [
      { cx: w * 0.09, y: horizonY - 2, w: 38, h: 24, roofH: 15, alt: false, wins: 2 },
      { cx: w * 0.21, y: horizonY + 8, w: 46, h: 29, roofH: 18, alt: true, wins: 2 },
      { cx: w * 0.90, y: horizonY + 6, w: 40, h: 25, roofH: 15, alt: true, wins: 2 },
    ];

    const trees = [
      { x: w * 0.06, y: h * 0.84, s: 1.0, kind: 'round' },
      { x: w * 0.17, y: h * 0.81, s: 0.78, kind: 'pine' },
      { x: towerLeft - 24, y: towerBaseY - 4, s: 0.92, kind: 'pine' },
      { x: towerLeft - 46, y: towerBaseY + 10, s: 0.84, kind: 'round' },
      { x: nave.x + nave.w + 18, y: towerBaseY + 4, s: 0.95, kind: 'round' },
      { x: nave.x + nave.w + 40, y: h * 0.83, s: 0.82, kind: 'pine' },
      { x: w * 0.93, y: h * 0.87, s: 1.05, kind: 'round' },
    ];

    const sunX = w * 0.78;
    const sunY = (timeOfDay) => horizonY * (timeOfDay === 'day' ? 0.24 : timeOfDay === 'morning' ? 0.54 : 0.62);
    const rainbowBaseR = Math.min(w * 0.46, horizonY * 0.68);
    const rainbowCx = Math.min(w * 0.56, towerCenterX + w * 0.08);
    const rainbowCy = horizonY * 0.92;
    const rainbowBandW = Math.max(4, Math.min(8, rainbowBaseR * 0.042));

    return {
      w,
      horizonY,
      hillTopY,
      towerCenterX,
      towerLeft,
      towerRight,
      towerW,
      towerBaseY,
      spireTipY,
      eavesY,
      belfryTopY,
      belfryBottomY,
      belfryCenterY,
      arches,
      clockX,
      clockY,
      clockR,
      portal,
      nave,
      houses,
      trees,
      sunX,
      sunY,
      rainbow: {
        cx: rainbowCx,
        cy: rainbowCy,
        baseR: rainbowBaseR,
        bandW: rainbowBandW,
      },
      vaneX: towerCenterX,
      vaneY: spireTipY - 18,
    };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const tier = quality.getTier();
    dpr = Math.min(window.devicePixelRatio || 1, tier.maxDpr);
    quality.setActiveDpr(dpr);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    staticLayerKey = '';
    outsideStaticLayerKey = '';
    // Alle 3 Glocken einmal sauber vorbacken und Zeit messen
    const tBake = typeof performance !== 'undefined' ? performance.now() : Date.now();
    for (const spec of BELLS) {
      if (layout?.bells?.[spec.id]) getBellSprite(layout.bells[spec.id]);
    }
    lastBakeTotalMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - tBake;
    quality.setLastBakeMs(lastBakeTotalMs);
    updatePerfWindow();
    draw();
  }

  function drawSky(pal, archX, archY, archW, archH) {
    const skyGrad = ctx.createLinearGradient(0, archY, 0, archY + archH);
    skyGrad.addColorStop(0, pal.top);
    skyGrad.addColorStop(0.58, pal.mid);
    skyGrad.addColorStop(1, pal.bottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(archX, archY, archW, archH);

    // Sterne in der Nacht
    if (state.timeOfDay === 'night') {
      for (const [sx, sy, sr, ph] of STARS) {
        const twinkle = 0.55 + 0.45 * Math.sin(state.time * 1.9 + ph);
        ctx.fillStyle = `rgba(255, 248, 214, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(archX + sx * archW, archY + sy * archH, sr, 0, TAU);
        ctx.fill();
      }
      // Mondsichel
      const mx = archX + archW * 0.72;
      const my = archY + archH * pal.sunY;
      ctx.fillStyle = 'rgba(254, 243, 199, 0.18)';
      ctx.beginPath();
      ctx.arc(mx, my, 32, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(mx, my, 18, 0, TAU);
      ctx.fill();
      ctx.fillStyle = pal.mid;
      ctx.beginPath();
      ctx.arc(mx + 7, my - 5, 16, 0, TAU);
      ctx.fill();
    } else {
      // Sonne mit weichem Halo
      const sx = archX + archW * 0.72;
      const sy = archY + archH * pal.sunY;
      const halo = ctx.createRadialGradient(sx, sy, 8, sx, sy, 58);
      halo.addColorStop(0, pal.sunColor);
      halo.addColorStop(0.45, 'rgba(255, 232, 163, 0.42)');
      halo.addColorStop(1, 'rgba(255, 232, 163, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, 58, 0, TAU);
      ctx.fill();

      ctx.fillStyle = pal.sunColor;
      ctx.beginPath();
      ctx.arc(sx, sy, 19, 0, TAU);
      ctx.fill();
    }

    // Weiche Wolken-Sprites statt harter Kreis-Boegen
    const drift = (state.time * (state.weather.wind ? 22 : 8)) % (archW + 220);
    const cloudSprite = state.weather.storm
      ? sprites.clouds[2]
      : state.timeOfDay === 'night' || state.weather.clouds || state.weather.rain
        ? sprites.clouds[1]
        : sprites.clouds[0];
    ctx.save();
    ctx.globalAlpha = state.timeOfDay === 'night' ? 0.34 : state.timeOfDay === 'evening' ? 0.72 : 0.90;
    const drawCloud = (cx, cy, s) => {
      const cw = 132 * s;
      const ch = 66 * s;
      ctx.drawImage(cloudSprite, cx - cw * 0.5, cy - ch * 0.5, cw, ch);
    };
    drawCloud(archX - 70 + (drift % (archW + 220)), archY + archH * 0.24, 1.0);
    drawCloud(archX - 90 + ((drift + archW * 0.52) % (archW + 220)), archY + archH * 0.40, 0.82);
    ctx.restore();

    // Plastischere Turmvoegel / Tauben mit Koerper und Schwanzfaecher
    for (const b of state.birds) {
      const bx = archX + b.x * archW;
      const by = archY + b.y * archH;
      const flap = Math.sin(b.wingPhase) * 7.5 * b.scale;
      const s = b.scale;
      const birdCol = state.timeOfDay === 'night' ? '#cbd5e1' : '#1e293b';
      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = birdCol;
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2 * s, 2.3 * s, 0, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-4 * s, 0);
      ctx.lineTo(-9.5 * s, -2 * s);
      ctx.lineTo(-9.5 * s, 2.2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = birdCol;
      ctx.lineWidth = 2.1 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-2 * s, -1 * s);
      ctx.quadraticCurveTo(-5 * s, -5.5 * s - flap * 0.55, -11.5 * s, -1 * s + flap * 0.55);
      ctx.moveTo(2 * s, -1 * s);
      ctx.quadraticCurveTo(5 * s, -5.5 * s - flap * 0.55, 11.5 * s, -1 * s + flap * 0.55);
      ctx.stroke();
      ctx.restore();
    }

    // Ferne Hügel / Dächer am unteren Fensterrand (reagieren auf alle 4 Jahreszeiten!)
    const hillPal = getSeasonalExteriorPalette(
      EXTERIOR_PALETTES[state.timeOfDay] || EXTERIOR_PALETTES.day,
      state.season,
      state.timeOfDay
    );
    ctx.fillStyle = hillPal.midHill;
    ctx.beginPath();
    ctx.moveTo(archX, archY + archH);
    ctx.quadraticCurveTo(archX + archW * 0.22, archY + archH * 0.70, archX + archW * 0.50, archY + archH * 0.82);
    ctx.quadraticCurveTo(archX + archW * 0.78, archY + archH * 0.66, archX + archW, archY + archH * 0.78);
    ctx.lineTo(archX + archW, archY + archH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = hillPal.nearHill;
    ctx.beginPath();
    ctx.moveTo(archX, archY + archH);
    ctx.quadraticCurveTo(archX + archW * 0.26, archY + archH * 0.82, archX + archW * 0.54, archY + archH * 0.89);
    ctx.quadraticCurveTo(archX + archW * 0.82, archY + archH * 0.78, archX + archW, archY + archH * 0.86);
    ctx.lineTo(archX + archW, archY + archH);
    ctx.closePath();
    ctx.fill();
  }

  function drawLouvers(x, y, w, h) {
    const slats = 7;
    const step = h / slats;
    const open = state.louverAnim; // 1 = offen, 0 = geschlossen
    for (let i = 0; i < slats; i += 1) {
      const sy = y + i * step + 4;
      const slatH = step * (0.86 - open * 0.70);
      const grad = ctx.createLinearGradient(x, sy, x, sy + slatH);
      grad.addColorStop(0, '#8d5b34');
      grad.addColorStop(1, '#5a3519');
      ctx.fillStyle = grad;
      roundRect(ctx, x + 2, sy, w - 4, Math.max(3.5, slatH), 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(30, 16, 6, 0.36)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // Schatten bei geschlossenen Luken
    if (open < 0.99) {
      ctx.fillStyle = `rgba(22, 16, 12, ${(1 - open) * 0.32})`;
      ctx.fillRect(x, y, w, h);
    }
  }

  function getArchBounds() {
    const { archCenterX, archW, archTop, floorY } = layout;
    const winW = archW * 0.86;
    const winX = archCenterX - winW / 2;
    const winTop = archTop + 8;
    const winBottom = floorY - 38;
    return { winX, winTop, winW, winH: winBottom - winTop, winBottom };
  }

  function traceArchPath(target, b) {
    const springY = b.winTop + b.winW * 0.34;
    target.beginPath();
    target.moveTo(b.winX, b.winBottom);
    target.lineTo(b.winX, springY);
    target.quadraticCurveTo(b.winX, b.winTop + 14, layout.archCenterX, b.winTop);
    target.quadraticCurveTo(b.winX + b.winW, b.winTop + 14, b.winX + b.winW, springY);
    target.lineTo(b.winX + b.winW, b.winBottom);
    target.closePath();
  }

  function ensureStaticLayer(pal) {
    const key = `${canvas.width}x${canvas.height}:${state.timeOfDay}`;
    if (staticLayer && staticLayerKey === key) return staticLayer;
    if (!staticLayer) staticLayer = document.createElement('canvas');
    staticLayer.width = canvas.width;
    staticLayer.height = canvas.height;
    const sctx = staticLayer.getContext('2d');
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, width, height);

    const { w, h, floorY } = layout;
    const arch = getArchBounds();
    paintStoneWall(sctx, w, h, floorY, arch, traceArchPath, pal);
    paintTimberFrame(sctx, layout);

    staticLayerKey = key;
    return staticLayer;
  }

  function drawLightShaftsAndDust() {
    const open = state.louverAnim;
    if (open < 0.08 || !quality.getTier().raysEnabled) return;
    if (state.stormDarkAnim > 0.85 && state.timeOfDay !== 'night') return;

    const arch = getArchBounds();
    const isNight = state.timeOfDay === 'night';
    const isWarm = state.timeOfDay === 'morning' || state.timeOfDay === 'evening';
    const rayAlpha = open * (isNight ? 0.14 : isWarm ? 0.24 : 0.20) * (1 - state.stormDarkAnim * 0.55);
    if (rayAlpha < 0.02) return;

    const slant = state.timeOfDay === 'morning' ? -0.26 : state.timeOfDay === 'evening' ? 0.30 : 0.14;
    const colTop = isNight
      ? `rgba(191, 219, 254, ${rayAlpha.toFixed(3)})`
      : isWarm
        ? `rgba(255, 224, 150, ${rayAlpha.toFixed(3)})`
        : `rgba(255, 248, 214, ${rayAlpha.toFixed(3)})`;
    const colBot = isNight
      ? 'rgba(191, 219, 254, 0)'
      : 'rgba(255, 232, 175, 0)';

    ctx.save();
    for (let i = 0; i < 3; i += 1) {
      const f = 0.18 + i * 0.30;
      const sx = arch.winX + arch.winW * f;
      const sy = arch.winTop + arch.winH * (0.14 + (i === 1 ? -0.06 : 0.04));
      const rw = arch.winW * 0.22;
      const bottomY = layout.floorY + 12;
      const dx = (bottomY - sy) * slant;
      const g = ctx.createLinearGradient(sx, sy, sx + dx, bottomY);
      g.addColorStop(0, colTop);
      g.addColorStop(0.7, colTop.replace(/[\d.]+\)$/, `${(rayAlpha * 0.35).toFixed(3)})`));
      g.addColorStop(1, colBot);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + rw, sy);
      ctx.lineTo(sx + rw * 1.65 + dx, bottomY);
      ctx.lineTo(sx - rw * 0.2 + dx, bottomY);
      ctx.closePath();
      ctx.fill();
    }

    // Schwebende Staubkoernchen im Lichtstrahl
    if (quality.getTier().dustEnabled) {
      const dustAlphaBase = Math.min(0.85, rayAlpha * 3.1);
      for (const d of dustPool) {
        const px = arch.winX - 18 + d.x * (arch.winW + 36);
        const py = arch.winTop + 18 + d.y * (layout.floorY - arch.winTop - 24);
        const twinkle = 0.55 + 0.45 * Math.sin(state.time * 1.8 + d.phase);
        const size = d.r * (1.1 + d.excite * 0.6);
        ctx.globalAlpha = dustAlphaBase * twinkle;
        ctx.drawImage(sprites.dust, px - size, py - size, size * 2, size * 2);
      }
    }
    ctx.restore();
  }

  function drawBellSparks() {
    if (sparks.length === 0) return;
    ctx.save();
    for (const sp of sparks) {
      const t = sp.age / sp.maxAge;
      ctx.globalAlpha = Math.max(0, 1 - t);
      const s = sp.size * (1 - t * 0.35);
      ctx.drawImage(sprites.spark, sp.x - s * 0.5, sp.y - s * 0.5, s, s);
    }
    ctx.restore();
  }

  function drawSkyAndLouvers(pal) {
    const arch = getArchBounds();
    ctx.save();
    traceArchPath(ctx, arch);
    ctx.clip();
    drawSky(pal, arch.winX, arch.winTop, arch.winW, arch.winH);
    festiveRenderer.drawInsideWindowFestive(ctx, state, arch);
    weatherRenderer.drawInsideWindowWeather(ctx, state, arch);
    drawLouvers(arch.winX, arch.winTop + arch.winH * 0.28, arch.winW, arch.winH * 0.72);
    ctx.restore();
  }

  function drawClock() {
    const { clockX, clockY, clockR } = layout;
    const flash = state.clock.flash;

    // Kleines mitdrehendes Messing-Uhrwerk-Zahnrad seitlich hinter dem Rahmen
    const gx = clockX + clockR * 0.92;
    const gy = clockY + clockR * 0.22;
    const gr = clockR * 0.42;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(state.gearAngle || 0);
    ctx.fillStyle = '#9c6e1f';
    ctx.strokeStyle = '#3f2908';
    ctx.lineWidth = 1.2;
    const teeth = 10;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i += 1) {
      const a = (i / (teeth * 2)) * TAU;
      const rad = i % 2 === 0 ? gr : gr * 0.78;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3f2908';
    ctx.beginPath();
    ctx.arc(0, 0, gr * 0.3, 0, TAU);
    ctx.fill();
    ctx.restore();

    if (flash > 0.02) {
      ctx.save();
      ctx.fillStyle = `rgba(253, 224, 71, ${flash * 0.45})`;
      ctx.beginPath();
      ctx.arc(clockX, clockY, clockR + 12 * flash, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    // Schatten + Goldrahmen
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath();
    ctx.arc(clockX, clockY + 3, clockR + 5, 0, TAU);
    ctx.fill();

    const rimGrad = ctx.createLinearGradient(clockX - clockR, clockY - clockR, clockX + clockR, clockY + clockR);
    rimGrad.addColorStop(0, '#f7d57e');
    rimGrad.addColorStop(0.5, '#b88224');
    rimGrad.addColorStop(1, '#6b470c');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR + 4.5, 0, TAU);
    ctx.fill();

    // Zifferblatt
    ctx.fillStyle = '#fff9ec';
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR, 0, TAU);
    ctx.fill();

    // 12 Strichmarkierungen
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * TAU - Math.PI / 2;
      const major = i % 3 === 0;
      const r1 = clockR * (major ? 0.72 : 0.81);
      const r2 = clockR * 0.92;
      ctx.strokeStyle = major ? '#2b211b' : '#786655';
      ctx.lineWidth = major ? 2.6 : 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(clockX + Math.cos(a) * r1, clockY + Math.sin(a) * r1);
      ctx.lineTo(clockX + Math.cos(a) * r2, clockY + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Zeiger mit kurzem Nachfedern beim Stellen
    const handWobble = state.clockHandAnim > 0.01
      ? Math.sin(state.clockHandAnim * Math.PI * 5) * state.clockHandAnim * 0.09
      : 0;
    const minuteFrac = state.clock.quarter / 4;
    const minAngle = minuteFrac * TAU - Math.PI / 2 + handWobble;
    const hourAngle = (((state.clock.hour % 12) + minuteFrac) / 12) * TAU - Math.PI / 2;

    ctx.strokeStyle = '#2b211b';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + Math.cos(hourAngle) * clockR * 0.50, clockY + Math.sin(hourAngle) * clockR * 0.50);
    ctx.stroke();

    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + Math.cos(minAngle) * clockR * 0.72, clockY + Math.sin(minAngle) * clockR * 0.72);
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 3, 0, TAU);
    ctx.fill();

    // Dezenter Glas-Glanz oben links
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(clockX - clockR * 0.28, clockY - clockR * 0.34, clockR * 0.42, clockR * 0.22, -0.58, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawLamp() {
    const { lampX, lampY, h } = layout;
    const on = state.lampOn;
    const chainLen = Math.max(40, lampY - 12);
    const angle = state.lampAngle || 0;
    const bx = lampX + Math.sin(angle) * Math.min(48, chainLen * 0.32);
    const by = lampY - (1 - Math.cos(angle)) * 6;
    const flicker = on ? 0.92 + 0.08 * Math.sin(state.time * 7.3) * Math.sin(state.time * 3.1) : 1;

    // Kette
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(lampX, 0);
    ctx.lineTo(bx, by - 12);
    ctx.stroke();

    if (on) {
      const radius = h * 0.48 * (0.97 + 0.03 * flicker);
      const cone = ctx.createRadialGradient(bx, by + 4, 6, bx, by + h * 0.20, radius);
      cone.addColorStop(0, `rgba(255, 226, 130, ${(0.48 * flicker).toFixed(3)})`);
      cone.addColorStop(0.42, `rgba(255, 198, 92, ${(0.18 * flicker).toFixed(3)})`);
      cone.addColorStop(1, 'rgba(255, 190, 80, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.arc(bx, by + 4, radius, 0, TAU);
      ctx.fill();
    }

    // Laternen-Gehaeuse leicht mit dem Winkel gedreht
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-angle * 0.85);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(-10, -6);
    ctx.lineTo(0, -16);
    ctx.lineTo(10, -6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = on ? '#fde68a' : '#64748b';
    roundRect(ctx, -7, -6, 14, 16, 3);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (on) {
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(0, 2, 3.6 + flicker * 0.5, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSingleBell(bLayout) {
    const bell = state.bells[bLayout.id];
    const { px, py, bellH, bellW, wheelR } = bLayout;
    const sc = layout.bellScale;
    const sprite = getBellSprite(bLayout);

    // 1. Weicher mitschwingender Schlagschatten auf Wand/Balken
    ctx.save();
    ctx.translate(px + 9 * sc, py + 12 * sc);
    ctx.rotate(bell.angle);
    ctx.fillStyle = 'rgba(12, 8, 4, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, bellH * 0.52, bellW * 0.46, bellH * 0.44, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 2. Sichtbarer Motor-Antrieb (Riemenscheibe & laufender Riemen)
    const pulleySide = bLayout.id === 'mid' ? -1 : 1;
    const mx = px + pulleySide * (wheelR + 18 * sc);
    const my = py - 2 * sc;
    ctx.save();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.6 * sc;
    ctx.beginPath();
    ctx.moveTo(px, py - wheelR * 0.26);
    ctx.lineTo(mx, my - 5 * sc);
    ctx.moveTo(px, py + wheelR * 0.26);
    ctx.lineTo(mx, my + 5 * sc);
    ctx.stroke();
    if (bell.motorOn || Math.abs(bell.vel) > 0.1) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.1 * sc;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -(bell.motorSpin || 0) * 6;
      ctx.beginPath();
      ctx.moveTo(px, py - wheelR * 0.26);
      ctx.lineTo(mx, my - 5 * sc);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = '#334155';
    roundRect(ctx, mx - 8 * sc, my - 7 * sc, 16 * sc, 14 * sc, 3);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(bell.motorSpin || 0);
    ctx.fillStyle = bell.motorOn ? '#fde047' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(0, 0, 3.6 * sc, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3.6 * sc, 0);
    ctx.lineTo(3.6 * sc, 0);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // 3. Lager-Bock ueber dem Hauptbalken
    ctx.fillStyle = '#4f3016';
    roundRect(ctx, px - 10, py - 18, 20, 26, 4);
    ctx.fill();
    ctx.strokeStyle = '#1f1207';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(px, py);

    // 4. Drehbares Holz-Speichenrad (hinter dem Joch)
    ctx.save();
    ctx.rotate(bell.wheelAngle);
    ctx.strokeStyle = '#7f4f24';
    ctx.lineWidth = 6 * sc;
    ctx.beginPath();
    ctx.arc(0, 0, wheelR, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#3c210b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, wheelR + 3 * sc, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#935d2d';
    ctx.lineWidth = 3 * sc;
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * TAU;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * wheelR, Math.sin(a) * wheelR);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Glocke & Joch schwingen + feine hochfrequente Bronze-Vibration beim Anschlag
    const vibX = bell.vibAmp > 0.005 ? Math.sin(bell.vibPhase) * bell.vibAmp * 1.8 * sc : 0;
    const vibY = bell.vibAmp > 0.005 ? Math.cos(bell.vibPhase * 1.3) * bell.vibAmp * 0.7 * sc : 0;
    ctx.rotate(bell.angle);
    ctx.translate(vibX, vibY);

    const yokeW = bellW * 0.78;
    const yokeH = 16 * sc;
    const topY = yokeH * 0.42;
    const lipY = topY + bellH * 0.80;
    const hwLip = bellW * 0.50;

    // 6. Dunkle Glocken-Muendung (hohler Innenraum hinter dem Bronze-Mantel)
    const cavityH = bellH * (0.055 + Math.abs(Math.sin(bell.angle)) * 0.085);
    ctx.save();
    ctx.fillStyle = '#1b0f05';
    ctx.beginPath();
    ctx.ellipse(0, lipY + bellH * 0.035, hwLip * 0.92, cavityH, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(218, 168, 72, 0.58)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, lipY + bellH * 0.035, hwLip * 0.94, cavityH, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();

    // 7. Eisen-Kloeppel (VOR dem Glockenmantel gezeichnet -> Stange liegt sauber im Inneren!)
    ctx.save();
    ctx.translate(0, topY + 6);
    ctx.rotate(bell.clapperAngle);
    const clapperLen = bellH * 0.89;
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = Math.max(3, 4.6 * bLayout.size * sc);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, clapperLen);
    ctx.stroke();
    const ballR = Math.max(5.5, 9 * bLayout.size * sc);
    const cg = ctx.createRadialGradient(-ballR * 0.32, clapperLen - ballR * 0.32, 1, 0, clapperLen, ballR);
    cg.addColorStop(0, '#d4d4d8');
    cg.addColorStop(0.5, '#52525b');
    cg.addColorStop(1, '#18181b');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, clapperLen, ballR, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 8. Vorgerenderter 3D-Bronze-Glocken-Sprite (verdeckt obere Kloeppel-Stange sauber)
    ctx.drawImage(sprite.canvas, -sprite.cx, topY - sprite.topY, sprite.width, sprite.height);

    // 9. Wandernder Lichtglanz ueber die Bronze-Woelbung
    const glintX = -hwLip * 0.24 + Math.sin(bell.angle) * hwLip * 0.34;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 246, 206, 0.14)';
    ctx.beginPath();
    ctx.ellipse(glintX, topY + bellH * 0.42, hwLip * 0.14, bellH * 0.32, Math.sin(bell.angle) * 0.12, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 10. Massives Holzjoch mit Eisenbeschlag ueber der Krone
    const yg = ctx.createLinearGradient(0, -yokeH / 2, 0, yokeH / 2);
    yg.addColorStop(0, '#8d582c');
    yg.addColorStop(0.55, '#643a16');
    yg.addColorStop(1, '#3b200a');
    ctx.fillStyle = yg;
    roundRect(ctx, -yokeW / 2, -yokeH / 2, yokeW, yokeH, 5);
    ctx.fill();
    ctx.strokeStyle = '#2d1808';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.fillRect(-yokeW * 0.28, -yokeH / 2, 5.5, yokeH);
    ctx.fillRect(yokeW * 0.28 - 5.5, -yokeH / 2, 5.5, yokeH);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(-yokeW * 0.28 + 2.8, 0, 1.5, 0, TAU);
    ctx.arc(yokeW * 0.28 - 2.8, 0, 1.5, 0, TAU);
    ctx.fill();

    // 11. Warmes Aufleuchten beim Anschlag
    if (bell.strikeFlash > 0.03) {
      ctx.fillStyle = `rgba(255, 241, 168, ${(bell.strikeFlash * 0.48).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(0, lipY + 2, hwLip * 0.88, 9 + cavityH * 0.35, 0, 0, TAU);
      ctx.fill();
    }

    ctx.restore();

    // Zarter Lichtreflex auf benachbartem Balken beim Schlag
    if (bell.strikeFlash > 0.08) {
      ctx.save();
      ctx.fillStyle = `rgba(254, 240, 138, ${(bell.strikeFlash * 0.22).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(px, py + 4, bellW * 0.72, 16 * sc, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    // Motor-Status-Punkt am Achslager
    ctx.fillStyle = bell.motorOn ? '#fde047' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(px, py, 4.2 * sc, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Aeusserer Uhrschlag-Hammer an der grossen Glocke
    if (bLayout.id === 'big') {
      drawExternalHammer(bLayout);
    }
  }

  function drawExternalHammer(bLayout) {
    const pivotX = bLayout.px + bLayout.bellW * 0.68;
    const pivotY = bLayout.py + bLayout.bellH * 0.86;
    const bracketTopY = layout.beam2Y + 8 * layout.bellScale;

    // Eisen-Halterung hoch zum unteren Querbalken (kein schwebender Hammer!)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4.5 * layout.bellScale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pivotX + 8 * layout.bellScale, bracketTopY);
    ctx.lineTo(pivotX, pivotY);
    ctx.stroke();

    const p = state.hammer.active ? state.hammer.phase : 0;
    // Ausholen (0..0.32) -> Auftreffen (0.32..0.42) -> Zurück (0.42..1)
    let swing;
    if (p === 0) swing = 0.25;
    else if (p < 0.32) swing = 0.25 + (p / 0.32) * 0.62;
    else if (p < 0.42) swing = 0.87 - ((p - 0.32) / 0.10) * 1.15;
    else swing = -0.28 + ((p - 0.42) / 0.58) * 0.53;

    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, TAU);
    ctx.fill();
    ctx.rotate(swing);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-10, -bLayout.bellH * 0.34);
    ctx.stroke();
    const hr = 7.5 * layout.bellScale;
    const hg = ctx.createRadialGradient(-10 - hr * 0.32, -bLayout.bellH * 0.34 - hr * 0.32, 1, -10, -bLayout.bellH * 0.34, hr);
    hg.addColorStop(0, '#cbd5e1');
    hg.addColorStop(0.45, '#475569');
    hg.addColorStop(1, '#0f172a');
    ctx.fillStyle = hg;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-10, -bLayout.bellH * 0.34, hr, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawSoundRings() {
    for (const ring of state.rings) {
      const bLayout = layout.bells[ring.bellId];
      if (!bLayout) continue;
      const bell = state.bells[ring.bellId];
      const t = ring.age / ring.maxAge;
      const alpha = (1 - t) * (0.48 + 0.32 * ring.strength);
      const r = (18 + t * (58 + 38 * ring.strength)) * bLayout.size * layout.bellScale;
      const cx = bLayout.px - Math.sin(bell.angle) * bLayout.bellH * 0.65 + ring.side * bLayout.bellW * 0.25;
      const cy = bLayout.py + Math.cos(bell.angle) * bLayout.bellH * 0.72;

      ctx.strokeStyle = `rgba(254, 240, 138, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, (1 - t) * 4.2);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.stroke();
    }
  }

  function drawRopes() {
    const gentleHint = introWiggleTime > 0 && introWiggleTime < 2.2;
    for (let i = 0; i < BELLS.length; i += 1) {
      const bLayout = layout.bells[BELLS[i].id];
      const bell = state.bells[bLayout.id];
      const dragExtra = activeDrag && activeDrag.kind === 'rope' && activeDrag.bellId === bLayout.id
        ? Math.max(0, Math.min(36, activeDrag.pullPx))
        : 0;
      const hintPull = i === 0 && gentleHint ? Math.sin(introWiggleTime * Math.PI * 2.2) * 5 : 0;
      const pullOffset = bell.wheelAngle * bLayout.wheelR * 0.30 + bell.ropePull * 18 + dragExtra + hintPull;
      const bottomY = Math.min(layout.floorY - 22, bLayout.ropeBottomY + pullOffset);

      // 4-Punkt-Hanfseil mit seitlicher Peitschenwelle beim Ziehen/Schwingen
      const startX = bLayout.px + (bLayout.id === 'mid' ? -bLayout.wheelR * 0.72 : bLayout.id === 'small' ? bLayout.wheelR * 0.72 : 0);
      const startY = bLayout.ropeTopY;
      const endX = bLayout.ropeX + (bell.ropeWave || 0) * 6;
      const endY = bottomY - 18;
      const wave = (bell.ropeWave || 0) * 14;
      const cp1x = bLayout.ropeX + wave * 0.85;
      const cp1y = startY + (endY - startY) * 0.34;
      const cp2x = bLayout.ropeX - wave * 0.55;
      const cp2y = startY + (endY - startY) * 0.72;

      ctx.strokeStyle = '#d6b47c';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.stroke();
      ctx.strokeStyle = '#9a7138';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawTassels() {
    const gentleHint = introWiggleTime > 0 && introWiggleTime < 2.2;
    for (let i = 0; i < BELLS.length; i += 1) {
      const bLayout = layout.bells[BELLS[i].id];
      const bell = state.bells[bLayout.id];
      const dragExtra = activeDrag && activeDrag.kind === 'rope' && activeDrag.bellId === bLayout.id
        ? Math.max(0, Math.min(36, activeDrag.pullPx))
        : 0;
      const hintPull = i === 0 && gentleHint ? Math.sin(introWiggleTime * Math.PI * 2.2) * 5 : 0;
      const pullOffset = bell.wheelAngle * bLayout.wheelR * 0.30 + bell.ropePull * 18 + dragExtra + hintPull;
      const bottomY = Math.min(layout.floorY - 22, bLayout.ropeBottomY + pullOffset);

      const qx = bLayout.ropeX + (bell.ropeWave || 0) * 6;
      const qy = bottomY;
      ctx.save();
      ctx.translate(qx, qy - 18);
      ctx.rotate(bell.tasselAngle || 0);
      ctx.translate(0, 18);

      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 3, 12.5, 22, 0, 0, TAU);
      ctx.fill();

      const qGrad = ctx.createLinearGradient(-12, 0, 12, 0);
      qGrad.addColorStop(0, '#991b1b');
      qGrad.addColorStop(0.45, '#ef4444');
      qGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = qGrad;
      ctx.beginPath();
      ctx.ellipse(0, -2, 12, 20.5, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#450a0a';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-9.5, -9.5);
      ctx.lineTo(9.5, -9.5);
      ctx.moveTo(-9.5, 5.5);
      ctx.lineTo(9.5, 5.5);
      ctx.stroke();

      ctx.strokeStyle = '#c89e5a';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(0, 18);
      ctx.lineTo(0, 29);
      ctx.stroke();
      ctx.restore();
    }
  }

  function tracePointedArch(target, x, top, w, bottom) {
    const midX = x + w * 0.5;
    const springY = top + w * 0.46;
    target.beginPath();
    target.moveTo(x, bottom);
    target.lineTo(x, springY);
    target.quadraticCurveTo(x, top + 4, midX, top);
    target.quadraticCurveTo(x + w, top + 4, x + w, springY);
    target.lineTo(x + w, bottom);
    target.closePath();
  }

  function ensureOutsideStaticLayer(epal) {
    const key = `${canvas.width}x${canvas.height}:${state.timeOfDay}:${state.season}`;
    if (outsideStaticLayer && outsideStaticLayerKey === key) return outsideStaticLayer;
    if (!outsideStaticLayer) outsideStaticLayer = document.createElement('canvas');
    outsideStaticLayer.width = canvas.width;
    outsideStaticLayer.height = canvas.height;
    const sctx = outsideStaticLayer.getContext('2d');
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, width, height);

    const o = layout.outside;
    const { w, h } = layout;

    // 1. Ferne Huegelkette
    sctx.fillStyle = epal.farHill;
    sctx.beginPath();
    sctx.moveTo(0, h);
    sctx.lineTo(0, o.horizonY - 22);
    sctx.quadraticCurveTo(w * 0.22, o.horizonY - 66, w * 0.46, o.horizonY - 34);
    sctx.quadraticCurveTo(w * 0.74, o.horizonY - 76, w, o.horizonY - 28);
    sctx.lineTo(w, h);
    sctx.closePath();
    sctx.fill();

    // Luftperspektive-Dunstband zwischen ferner und mittlerer Huegelkette
    const mist1 = sctx.createLinearGradient(0, o.horizonY - 52, 0, o.horizonY + 8);
    mist1.addColorStop(0, 'rgba(255,255,255,0)');
    mist1.addColorStop(1, state.timeOfDay === 'night' ? 'rgba(56, 86, 148, 0.22)' : 'rgba(255, 252, 244, 0.28)');
    sctx.fillStyle = mist1;
    sctx.fillRect(0, o.horizonY - 52, w, 60);

    // 2. Mittlere Huegelkette
    sctx.fillStyle = epal.midHill;
    sctx.beginPath();
    sctx.moveTo(0, h);
    sctx.lineTo(0, o.horizonY - 6);
    sctx.quadraticCurveTo(w * 0.28, o.horizonY - 34, w * 0.56, o.horizonY - 12);
    sctx.quadraticCurveTo(w * 0.80, o.horizonY - 36, w, o.horizonY - 8);
    sctx.lineTo(w, h);
    sctx.closePath();
    sctx.fill();

    // 3. Kleine Dorfhaeuser am Fuss des Kirchhuegels (inkl. Fachwerk)
    for (const hs of o.houses) {
      const left = hs.cx - hs.w / 2;
      const top = hs.y - hs.h;
      sctx.fillStyle = hs.alt ? epal.houseWallAlt : epal.houseWall;
      sctx.fillRect(left, top, hs.w, hs.h);
      sctx.fillStyle = 'rgba(0,0,0,0.12)';
      sctx.fillRect(left + hs.w * 0.62, top, hs.w * 0.38, hs.h);
      paintHalfTimberHouse(sctx, hs, epal);
      // Schornstein
      sctx.fillStyle = epal.wallDark;
      sctx.fillRect(left + hs.w * 0.72, top - hs.roofH * 0.85, 5, hs.roofH * 0.7);
      // Satteldach
      sctx.fillStyle = hs.alt ? epal.houseRoofAlt : epal.houseRoof;
      sctx.beginPath();
      sctx.moveTo(left - 4, top + 1);
      sctx.lineTo(hs.cx, top - hs.roofH);
      sctx.lineTo(left + hs.w + 4, top + 1);
      sctx.closePath();
      sctx.fill();
      // Fenster (leuchten abends/nachts warm, korrekt hinter Huegel/Baeumen)
      const drawHouseWin = (wx, wy) => {
        if (epal.villageGlow > 0.05) {
          sctx.save();
          sctx.fillStyle = epal.windowDark;
          sctx.fillRect(wx, wy, 6, 7);
          sctx.globalAlpha = epal.villageGlow;
          sctx.fillStyle = epal.windowLit;
          sctx.fillRect(wx, wy, 6, 7);
          sctx.restore();
        } else {
          sctx.fillStyle = epal.windowDark;
          sctx.fillRect(wx, wy, 6, 7);
        }
      };
      if (hs.wins === 2) {
        drawHouseWin(left + hs.w * 0.20, top + hs.h * 0.34);
        drawHouseWin(left + hs.w * 0.60, top + hs.h * 0.34);
      } else {
        drawHouseWin(hs.cx - 3, top + hs.h * 0.34);
      }
    }

    // 4. Vorderer Kirchhuegel
    const hillGrad = sctx.createLinearGradient(0, o.towerBaseY - 24, 0, h);
    hillGrad.addColorStop(0, epal.nearHill);
    hillGrad.addColorStop(1, epal.nearHillShadow);
    sctx.fillStyle = hillGrad;
    sctx.beginPath();
    sctx.moveTo(0, h);
    sctx.lineTo(0, o.horizonY + 34);
    sctx.quadraticCurveTo(w * 0.34, o.towerBaseY - 18, w * 0.56, o.towerBaseY - 14);
    sctx.quadraticCurveTo(w * 0.80, o.towerBaseY + 6, w, o.horizonY + 38);
    sctx.lineTo(w, h);
    sctx.closePath();
    sctx.fill();

    // Heller Kiesweg zum Eingangsportal
    sctx.fillStyle = epal.path;
    sctx.beginPath();
    sctx.moveTo(o.portal.x + 2, o.towerBaseY - 1);
    sctx.quadraticCurveTo(o.towerCenterX - 6, (o.towerBaseY + h) * 0.5, o.towerCenterX - 28, h);
    sctx.lineTo(o.towerCenterX + 18, h);
    sctx.quadraticCurveTo(o.towerCenterX + 18, (o.towerBaseY + h) * 0.5, o.portal.x + o.portal.w - 2, o.towerBaseY - 1);
    sctx.closePath();
    sctx.fill();

    // Niedrige Kirchhofmauer links & rechts vom Weg
    const drawStoneWall = (x1, x2, y) => {
      sctx.fillStyle = epal.courtyardWall;
      sctx.fillRect(x1, y, x2 - x1, 10);
      sctx.fillStyle = epal.quoin;
      sctx.fillRect(x1, y, x2 - x1, 2.5);
      sctx.fillStyle = 'rgba(0,0,0,0.16)';
      sctx.fillRect(x1, y + 7.5, x2 - x1, 2.5);
    };
    drawStoneWall(0, o.towerCenterX - 24, o.towerBaseY + 18);
    drawStoneWall(o.towerCenterX + 18, w, o.towerBaseY + 18);

    // 5. Kirchenschiff (rechts am Turm angebaut)
    const n = o.nave;
    const naveGrad = sctx.createLinearGradient(n.x, n.y, n.x, n.baseY);
    naveGrad.addColorStop(0, epal.wallLight);
    naveGrad.addColorStop(1, epal.wallMid);
    sctx.fillStyle = naveGrad;
    sctx.fillRect(n.x, n.y, n.w, n.h);
    // Rechte Seitenkante im Schatten
    sctx.fillStyle = epal.wallDark;
    sctx.fillRect(n.x + n.w - 10, n.y, 10, n.h);

    // Strebepfeiler am Kirchenschiff
    sctx.fillStyle = epal.wallMid;
    for (const f of [0.06, 0.36, 0.64, 0.92]) {
      const bx = n.x + n.w * f - 4;
      sctx.fillRect(bx, n.y + 8, 8, n.h - 8);
      sctx.fillStyle = epal.wallDark;
      sctx.fillRect(bx + 5, n.y + 8, 3, n.h - 8);
      sctx.fillStyle = epal.wallMid;
    }

    // Schieferdach des Kirchenschiffs mit Schuppen-Struktur
    const naveRoofGrad = sctx.createLinearGradient(0, n.roofPeakY, 0, n.y + 4);
    naveRoofGrad.addColorStop(0, epal.roofLight);
    naveRoofGrad.addColorStop(1, epal.roofDark);
    sctx.fillStyle = naveRoofGrad;
    const traceNaveRoof = (target) => {
      target.beginPath();
      target.moveTo(n.x - 2, n.y + 3);
      target.lineTo(n.x - 2, n.roofPeakY);
      target.lineTo(n.x + n.w - 8, n.roofPeakY + 4);
      target.lineTo(n.x + n.w + 7, n.y + 3);
      target.closePath();
    };
    traceNaveRoof(sctx);
    sctx.fill();
    paintSlateShingles(sctx, (t) => { traceNaveRoof(t); t.clip(); }, n.x - 4, n.roofPeakY, n.x + n.w + 10, n.y + 6, 7);
    // Dachfirst-Linie
    sctx.strokeStyle = 'rgba(255,255,255,0.22)';
    sctx.lineWidth = 2;
    sctx.beginPath();
    sctx.moveTo(n.x - 2, n.roofPeakY + 1);
    sctx.lineTo(n.x + n.w - 8, n.roofPeakY + 5);
    sctx.stroke();

    // Grundformen der 3 gotischen Schiff-Fenster inkl. Masswerk
    for (const win of n.windows) {
      tracePointedArch(sctx, win.cx - win.w / 2, win.top, win.w, win.bottom);
      sctx.fillStyle = epal.windowDark;
      sctx.fill();
      sctx.lineWidth = 2;
      sctx.strokeStyle = epal.wallDark;
      sctx.stroke();
      paintWindowTracery(sctx, win, epal.wallDark);
    }

    // Gebaeudeschatten, Kieselweg und Mauerfugen
    paintCourtyardDetails(sctx, o, epal);

    // 6. Massiver Kirchturm (plastik mit Licht- und Schattenseite)
    const towerGrad = sctx.createLinearGradient(o.towerLeft, 0, o.towerRight, 0);
    towerGrad.addColorStop(0, epal.wallLight);
    towerGrad.addColorStop(0.58, epal.wallMid);
    towerGrad.addColorStop(1, epal.wallDark);
    sctx.fillStyle = towerGrad;
    sctx.fillRect(o.towerLeft, o.eavesY, o.towerW, o.towerBaseY - o.eavesY);

    // Dezente Naturstein-Fugen am Turm
    sctx.strokeStyle = 'rgba(30, 22, 16, 0.14)';
    sctx.lineWidth = 1;
    sctx.beginPath();
    for (let y = o.eavesY + 12; y < o.towerBaseY; y += 14) {
      sctx.moveTo(o.towerLeft + 6, y);
      sctx.lineTo(o.towerRight - 6, y);
    }
    sctx.stroke();

    // Eckquader links und rechts
    sctx.fillStyle = epal.quoin;
    for (let y = o.eavesY + 6; y < o.towerBaseY - 8; y += 20) {
      const qW = ((Math.round(y / 20) % 2) === 0) ? 9 : 6;
      sctx.fillRect(o.towerLeft, y, qW, 11);
      sctx.fillStyle = epal.wallDark;
      sctx.fillRect(o.towerRight - qW, y, qW, 11);
      sctx.fillStyle = epal.quoin;
    }

    // Gesimse unter Dach, Glockenstube und Uhr
    for (const gy of [o.eavesY, o.belfryBottomY, o.clockY + o.clockR + 14]) {
      sctx.fillStyle = epal.wallDark;
      sctx.fillRect(o.towerLeft - 4, gy, o.towerW + 8, 6);
      sctx.fillStyle = epal.quoin;
      sctx.fillRect(o.towerLeft - 4, gy, o.towerW + 8, 2.2);
    }

    // Steiler spitzer Turmhelm (zweiflaechig schattiert + Schiefer-Schuppen)
    const traceSpire = (target) => {
      target.beginPath();
      target.moveTo(o.towerCenterX, o.spireTipY);
      target.lineTo(o.towerLeft - 9, o.eavesY + 4);
      target.lineTo(o.towerRight + 9, o.eavesY + 4);
      target.closePath();
    };
    sctx.fillStyle = epal.roofLight;
    sctx.beginPath();
    sctx.moveTo(o.towerCenterX, o.spireTipY);
    sctx.lineTo(o.towerLeft - 9, o.eavesY + 4);
    sctx.lineTo(o.towerCenterX + 4, o.eavesY + 4);
    sctx.closePath();
    sctx.fill();

    sctx.fillStyle = epal.roofDark;
    sctx.beginPath();
    sctx.moveTo(o.towerCenterX, o.spireTipY);
    sctx.lineTo(o.towerCenterX + 4, o.eavesY + 4);
    sctx.lineTo(o.towerRight + 9, o.eavesY + 4);
    sctx.closePath();
    sctx.fill();
    paintSlateShingles(sctx, (t) => { traceSpire(t); t.clip(); }, o.towerLeft - 12, o.spireTipY, o.towerRight + 12, o.eavesY + 6, 8);

    // Feine Lichtkante links am Helm
    sctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    sctx.lineWidth = 1.6;
    sctx.beginPath();
    sctx.moveTo(o.towerCenterX, o.spireTipY + 2);
    sctx.lineTo(o.towerLeft - 6, o.eavesY + 2);
    sctx.stroke();

    // Dunkle Vertiefungen der 3 Spitzbogen-Schallluken
    for (const id of ['mid', 'big', 'small']) {
      const a = o.arches[id];
      tracePointedArch(sctx, a.x, a.top, a.w, a.bottom);
      sctx.fillStyle = '#18130f';
      sctx.fill();
      sctx.lineWidth = 2.4;
      sctx.strokeStyle = epal.quoin;
      sctx.stroke();
      sctx.lineWidth = 1.2;
      sctx.strokeStyle = epal.wallDark;
      sctx.stroke();
      // Fensterbank
      sctx.fillStyle = epal.quoin;
      sctx.fillRect(a.x - 2, a.bottom - 1, a.w + 4, 3);
    }

    // Eingangsportal mit Bogenrahmen und Eichentuer
    const p = o.portal;
    tracePointedArch(sctx, p.x - 4, p.y - 4, p.w + 8, p.y + p.h);
    sctx.fillStyle = epal.quoin;
    sctx.fill();
    tracePointedArch(sctx, p.x, p.y, p.w, p.y + p.h);
    sctx.fillStyle = '#4e3018';
    sctx.fill();
    sctx.strokeStyle = '#2d1a0b';
    sctx.lineWidth = 1.5;
    sctx.stroke();
    sctx.beginPath();
    sctx.moveTo(p.x + p.w / 2, p.y + 4);
    sctx.lineTo(p.x + p.w / 2, p.y + p.h);
    sctx.stroke();

    // Saisonale Wiesen-Details (Blumen, Herbstlaub, Winter-Schneeglanz)
    festiveRenderer.paintSeasonMeadowDetails(sctx, state.season, state.timeOfDay, o, w, h);

    // (Baeume werden dynamisch in drawOutsideTrees gezeichnet, damit sie im Wind schwingen.)
    outsideStaticLayerKey = key;
    return outsideStaticLayer;
  }

  function drawOutsideTrees(epal) {
    const o = layout.outside;
    const windBase = (state.weather.wind ? 1 : 0.14) + (state.windGust ? state.windGust.dir * state.windGust.strength * 1.45 : 0);
    const hasSnow = state.snowCover > 0.02;

    for (let i = 0; i < o.trees.length; i += 1) {
      const tr = o.trees[i];
      const s = tr.s;
      const sway = (Math.sin(state.time * (state.weather.wind ? 3.8 : 1.4) + i * 1.7) * 0.045 * (state.weather.wind ? 2.4 : 1) + windBase * 0.065);

      ctx.save();
      ctx.translate(tr.x, tr.y);
      ctx.fillStyle = epal.trunk;
      ctx.fillRect(-3 * s, -12 * s, 6 * s, 18 * s);

      // Kronen schwingen weich um das obere Stammende
      ctx.translate(0, -10 * s);
      ctx.rotate(sway);
      ctx.translate(0, 10 * s);

      if (tr.kind === 'pine') {
        for (let tier = 0; tier < 3; tier += 1) {
          const ty = -(10 + tier * 11) * s;
          const tw = (16 - tier * 3.5) * s;
          ctx.fillStyle = tier % 2 === 0 ? epal.treeDark : epal.treeLight;
          ctx.beginPath();
          ctx.moveTo(0, ty - 17 * s);
          ctx.lineTo(-tw, ty);
          ctx.lineTo(tw, ty);
          ctx.closePath();
          ctx.fill();
        }
        if (hasSnow) {
          ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(1, state.snowCover * 0.94).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(0, -49 * s);
          ctx.lineTo(-6 * s, -39 * s);
          ctx.quadraticCurveTo(0, -37 * s, 6 * s, -39 * s);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        let darkCol = epal.treeDark;
        let lightCol = epal.treeLight;
        if (epal.treeVariety === 'spring' && i % 2 === 1 && epal.blossomColor) {
          darkCol = epal.blossomDark;
          lightCol = epal.blossomColor;
        } else if (epal.treeVariety === 'autumn' && epal.autumnTrees) {
          const pair = epal.autumnTrees[i % epal.autumnTrees.length];
          darkCol = pair[0];
          lightCol = pair[1];
        }
        ctx.fillStyle = darkCol;
        ctx.beginPath();
        ctx.arc(2 * s, -18 * s, 15 * s, 0, TAU);
        ctx.arc(-8 * s, -14 * s, 10 * s, 0, TAU);
        ctx.arc(10 * s, -13 * s, 10 * s, 0, TAU);
        ctx.fill();
        ctx.fillStyle = lightCol;
        ctx.beginPath();
        ctx.arc(-3 * s, -22 * s, 10 * s, 0, TAU);
        ctx.arc(-9 * s, -16 * s, 6 * s, 0, TAU);
        ctx.fill();
        if (hasSnow) {
          ctx.fillStyle = `rgba(248, 250, 252, ${Math.min(1, state.snowCover * 0.92).toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(-1 * s, -26 * s, 11.5 * s, 4.6 * s, 0, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  function drawChimneySmoke() {
    if (smokePool.length === 0) return;
    ctx.save();
    for (const sm of smokePool) {
      const t = sm.age / sm.maxAge;
      const alpha = Math.sin(Math.min(1, t) * Math.PI) * 0.52;
      const sz = (12 + t * 26) * sm.scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprites.smoke, sm.x - sz * 0.5, sm.y - sz * 0.5, sz, sz);
    }
    ctx.restore();
  }

  function drawWindLeaves() {
    if (leafPool.length === 0) return;
    ctx.save();
    for (const lf of leafPool) {
      const t = lf.age / lf.maxAge;
      ctx.globalAlpha = Math.max(0, 1 - t) * 0.85;
      ctx.save();
      ctx.translate(lf.x, lf.y);
      ctx.rotate(lf.rot);
      const sp = sprites.leaves[lf.kind];
      ctx.drawImage(sp, -9, -6, 18, 12);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawOutsideSky(pal, epal) {
    const { w, h } = layout;
    const o = layout.outside;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, o.horizonY);
    skyGrad.addColorStop(0, pal.top);
    skyGrad.addColorStop(0.60, pal.mid);
    skyGrad.addColorStop(1, pal.bottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Zarter Horizont-Schimmer
    const hGlow = ctx.createLinearGradient(0, o.horizonY - 90, 0, o.horizonY + 20);
    hGlow.addColorStop(0, 'rgba(255,255,255,0)');
    hGlow.addColorStop(1, epal.horizonGlow);
    ctx.fillStyle = hGlow;
    ctx.fillRect(0, o.horizonY - 90, w, 110);

    if (state.timeOfDay === 'night') {
      for (const [sx, sy, sr, ph] of OUTSIDE_STARS) {
        const twinkle = 0.5 + 0.5 * Math.sin(state.time * 1.9 + ph);
        ctx.fillStyle = `rgba(255, 248, 214, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx * w, sy * o.horizonY, sr, 0, TAU);
        ctx.fill();
      }
      const mx = w * 0.80;
      const my = o.horizonY * 0.33;
      const mHalo = ctx.createRadialGradient(mx, my, 8, mx, my, 58);
      mHalo.addColorStop(0, 'rgba(254, 243, 199, 0.28)');
      mHalo.addColorStop(0.55, 'rgba(254, 243, 199, 0.10)');
      mHalo.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = mHalo;
      ctx.beginPath();
      ctx.arc(mx, my, 58, 0, TAU);
      ctx.fill();
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.42);
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0.35 * Math.PI, 1.65 * Math.PI, false);
      ctx.quadraticCurveTo(-8, 0, Math.cos(0.35 * Math.PI) * 20, Math.sin(0.35 * Math.PI) * 20);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      weatherRenderer.drawShootingStars(ctx, state, w, o.horizonY);
    } else {
      const sx = o.sunX;
      const sy = o.sunY(state.timeOfDay);
      const halo = ctx.createRadialGradient(sx, sy, 10, sx, sy, 86);
      halo.addColorStop(0, pal.sunColor);
      halo.addColorStop(0.42, 'rgba(255, 228, 152, 0.36)');
      halo.addColorStop(1, 'rgba(255, 228, 152, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, 86, 0, TAU);
      ctx.fill();
      weatherRenderer.drawSunPulse(ctx, state, sx, sy);
      ctx.fillStyle = pal.sunColor;
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, TAU);
      ctx.fill();
    }

    // Weiche Wolken-Sprites ueber das ganze Panorama
    const cloudSprite = state.weather.storm
      ? sprites.clouds[2]
      : state.timeOfDay === 'night' || state.weather.clouds || state.weather.rain
        ? sprites.clouds[1]
        : sprites.clouds[0];
    ctx.save();
    ctx.globalAlpha = state.timeOfDay === 'night' ? 0.30 : state.timeOfDay === 'evening' ? 0.72 : 0.90;
    const drawCloud = (cx, cy, s) => {
      const cw = 152 * s;
      const ch = 76 * s;
      ctx.drawImage(cloudSprite, cx - cw * 0.5, cy - ch * 0.5, cw, ch);
    };
    const span = w + 240;
    const baseDrift = (((state.time * (state.weather.wind ? 28 : 8) + (state.cloudShift || 0) * span) % span) + span) % span;
    drawCloud(-100 + ((baseDrift + 30) % span), o.horizonY * 0.24, 1.0);
    drawCloud(-100 + ((baseDrift + w * 0.45) % span), o.horizonY * 0.38, 0.85);
    drawCloud(-100 + ((baseDrift + w * 0.78) % span), o.horizonY * 0.18, 0.72);
    drawCloud(-100 + ((baseDrift * 0.65 + w * 0.22) % span), o.horizonY * 0.50, 0.92);
    ctx.restore();
  }

  function drawOutsideLights() {
    const o = layout.outside;
    const isDark = state.timeOfDay === 'evening' || state.timeOfDay === 'night';

    // Kirchenschiff-Fenster & Portal-Laterne
    const churchLit = state.lampOn || isDark;
    if (churchLit) {
      const alpha = state.lampOn ? 0.95 : 0.62;
      for (const win of o.nave.windows) {
        ctx.save();
        ctx.globalAlpha *= alpha;
        tracePointedArch(ctx, win.cx - win.w / 2, win.top, win.w, win.bottom);
        ctx.fillStyle = '#fde68a';
        ctx.fill();
        paintWindowTracery(ctx, win, 'rgba(62, 46, 32, 0.78)');
        ctx.restore();
      }
      const lx = o.portal.lanternX;
      const ly = o.portal.lanternY;
      const halo = ctx.createRadialGradient(lx, ly, 1, lx, ly, 18);
      halo.addColorStop(0, 'rgba(255, 240, 175, 0.78)');
      halo.addColorStop(1, 'rgba(255, 210, 110, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(lx, ly, 18, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, TAU);
      ctx.fill();
    }
  }

  function drawOutsideBelfry() {
    const o = layout.outside;
    const open = state.louverAnim;

    for (const id of ['mid', 'big', 'small']) {
      const a = o.arches[id];
      const bell = state.bells[id];
      const cx = a.x + a.w * 0.5;
      const pivotY = a.top + a.h * 0.25;
      const bellH = a.h * (id === 'big' ? 0.62 : 0.56);
      const bellW = a.w * 0.86;

      // Sanfter Lichtschein nach aussen bei eingeschalteter Turm-Laterne
      if (state.lampOn) {
        const glowR = a.w * (1.25 + open * 0.85);
        const outGlow = ctx.createRadialGradient(cx, a.top + a.h * 0.55, 2, cx, a.top + a.h * 0.55, glowR);
        outGlow.addColorStop(0, `rgba(255, 224, 128, ${(0.18 + open * 0.30).toFixed(2)})`);
        outGlow.addColorStop(1, 'rgba(255, 204, 92, 0)');
        ctx.fillStyle = outGlow;
        ctx.beginPath();
        ctx.arc(cx, a.top + a.h * 0.55, glowR, 0, TAU);
        ctx.fill();
      }

      ctx.save();
      tracePointedArch(ctx, a.x, a.top, a.w, a.bottom);
      ctx.clip();

      // Innenraum der Glockenstube
      ctx.fillStyle = state.lampOn ? '#4a3519' : '#1b1510';
      ctx.fillRect(a.x, a.top, a.w, a.h);
      if (state.lampOn) {
        const ig = ctx.createRadialGradient(cx, a.top + a.h * 0.35, 2, cx, a.top + a.h * 0.55, a.h * 0.72);
        ig.addColorStop(0, 'rgba(255, 232, 150, 0.85)');
        ig.addColorStop(1, 'rgba(130, 82, 26, 0.25)');
        ctx.fillStyle = ig;
        ctx.fillRect(a.x, a.top, a.w, a.h);
      }

      // Live schwingende Mini-Bronze-Glocke hinter den Schallluken
      ctx.save();
      ctx.translate(cx, pivotY);
      ctx.rotate(bell.angle * 0.92);

      // Jochbalken
      ctx.fillStyle = '#5c381a';
      ctx.fillRect(-bellW * 0.38, -3, bellW * 0.76, 5);

      // Kloeppel
      ctx.save();
      ctx.translate(0, 3);
      ctx.rotate(bell.clapperAngle);
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, bellH * 0.88);
      ctx.stroke();
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.arc(0, bellH * 0.88, Math.max(2.4, bellW * 0.12), 0, TAU);
      ctx.fill();
      ctx.restore();

      // Glockenmantel
      const hwTop = bellW * 0.22;
      const hwMid = bellW * 0.34;
      const hwLip = bellW * 0.48;
      const lipY = bellH * 0.82;
      const bGrad = ctx.createLinearGradient(-hwLip, 0, hwLip, 0);
      bGrad.addColorStop(0, '#5a3811');
      bGrad.addColorStop(0.35, '#f6d47d');
      bGrad.addColorStop(0.70, '#b87d24');
      bGrad.addColorStop(1, '#4b2d0d');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.moveTo(-hwTop, 2);
      ctx.bezierCurveTo(-hwMid, bellH * 0.26, -hwMid * 1.05, bellH * 0.56, -hwLip, lipY);
      ctx.quadraticCurveTo(0, lipY + bellH * 0.08, hwLip, lipY);
      ctx.bezierCurveTo(hwMid * 1.05, bellH * 0.56, hwMid, bellH * 0.26, hwTop, 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3b2409';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (bell.strikeFlash > 0.04) {
        ctx.fillStyle = `rgba(255, 241, 168, ${(bell.strikeFlash * 0.55).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(0, lipY - 1, hwLip * 0.8, 3, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();

      // Bewegliche Schallluken-Lamellen (bei offenen Luken freier Blick auf Glocken)
      const slats = 6;
      const slatTop = a.top + a.h * 0.14;
      const slatArea = a.h * 0.86;
      const step = slatArea / slats;
      for (let i = 0; i < slats; i += 1) {
        const sy = slatTop + i * step;
        const slatH = step * (0.90 - open * 0.72);
        ctx.fillStyle = i % 2 === 0 ? '#784c29' : '#653e20';
        ctx.fillRect(a.x, sy, a.w, Math.max(1.8, slatH));
      }
      ctx.restore();
    }
  }

  function drawOutsideClock(epal) {
    const { clockX, clockY, clockR } = layout.outside;
    const flash = state.clock.flash;

    if (flash > 0.02 || state.timeOfDay === 'night' || state.timeOfDay === 'evening') {
      const glowAlpha = Math.max(flash * 0.45, state.timeOfDay === 'night' ? 0.26 : state.timeOfDay === 'evening' ? 0.14 : 0);
      ctx.fillStyle = `rgba(253, 224, 71, ${glowAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(clockX, clockY, clockR + 7 + flash * 8, 0, TAU);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.arc(clockX, clockY + 2, clockR + 3.5, 0, TAU);
    ctx.fill();

    ctx.fillStyle = '#c8922f';
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR + 3.2, 0, TAU);
    ctx.fill();

    ctx.fillStyle = epal.dialBg;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR, 0, TAU);
    ctx.fill();

    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * TAU - Math.PI / 2;
      const major = i % 3 === 0;
      ctx.strokeStyle = major ? '#2b211b' : '#786655';
      ctx.lineWidth = major ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(clockX + Math.cos(a) * clockR * (major ? 0.70 : 0.80), clockY + Math.sin(a) * clockR * (major ? 0.70 : 0.80));
      ctx.lineTo(clockX + Math.cos(a) * clockR * 0.91, clockY + Math.sin(a) * clockR * 0.91);
      ctx.stroke();
    }

    const minuteFrac = state.clock.quarter / 4;
    const minAngle = minuteFrac * TAU - Math.PI / 2;
    const hourAngle = (((state.clock.hour % 12) + minuteFrac) / 12) * TAU - Math.PI / 2;

    ctx.strokeStyle = '#2b211b';
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + Math.cos(hourAngle) * clockR * 0.50, clockY + Math.sin(hourAngle) * clockR * 0.50);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + Math.cos(minAngle) * clockR * 0.72, clockY + Math.sin(minAngle) * clockR * 0.72);
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 2.2, 0, TAU);
    ctx.fill();
  }

  function drawWeathervane() {
    const o = layout.outside;
    const tx = o.towerCenterX;
    const tipY = o.spireTipY;

    // Goldene Stange & Turmkugel
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tx, tipY + 3);
    ctx.lineTo(tx, tipY - 24);
    ctx.stroke();

    // Kleiner Querarm (Kreuz)
    ctx.beginPath();
    ctx.moveTo(tx - 6, tipY - 12);
    ctx.lineTo(tx + 6, tipY - 12);
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(tx, tipY - 2, 4.4, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Drehbarer Wetterhahn (3D-Skalierung via cos)
    const gentleWind = Math.sin(state.time * 1.15) * 0.24;
    const spinScale = Math.cos(state.weathervaneAngle + gentleWind);
    const sx = Math.abs(spinScale) < 0.16 ? (spinScale >= 0 ? 0.16 : -0.16) : spinScale;
    ctx.save();
    ctx.translate(tx, tipY - 24);
    ctx.scale(sx, 1);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-9, 1);
    ctx.lineTo(2, -4);
    ctx.lineTo(8, -1);
    ctx.lineTo(10, 2);
    ctx.lineTo(1, 3);
    ctx.lineTo(-9, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Kleiner Kamm
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(6.5, -3.5, 2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawOutsideSoundRings() {
    const o = layout.outside;
    const maxSpread = Math.min(layout.w, layout.h) * 0.44;
    const louverScale = 0.42 + 0.58 * state.louverAnim;

    for (const ring of state.rings) {
      const a = o.arches[ring.bellId] || o.arches.big;
      const t = ring.age / ring.maxAge;
      const alpha = (1 - t) * (0.44 + 0.30 * ring.strength) * louverScale;
      const r = 14 + t * maxSpread * (0.68 + 0.32 * ring.strength);
      const cx = a.x + a.w * 0.5;
      const cy = a.top + a.h * 0.5;

      ctx.strokeStyle = `rgba(254, 240, 138, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, (1 - t) * 3.8);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.stroke();
    }
  }

  function drawOutsideBirds() {
    const o = layout.outside;
    const { w, h } = layout;
    const birdCol = state.timeOfDay === 'night' ? '#cbd5e1' : '#1e293b';
    for (const b of state.birds) {
      // Voegel starten wirklich aus den 3 Schallluken und kreisen leicht
      const arch = o.arches[b.archId] || o.arches.big;
      const startX = arch.x + arch.w * 0.5;
      const startY = arch.top + arch.h * 0.45;
      const vx = typeof b.outVx === 'number' ? b.outVx : 0.18;
      const vy = typeof b.outVy === 'number' ? b.outVy : -0.18;
      const swirl = Math.sin(b.age * 2.1 + b.wingPhase * 0.15) * 14 * Math.min(1, b.age * 0.5);
      const bx = startX + vx * b.age * w + swirl;
      const by = startY + vy * b.age * h + Math.sin(b.age * 3.4 + b.wingPhase * 0.25) * 7;
      const flap = Math.sin(b.wingPhase) * 6.5 * b.scale;
      const s = b.scale;

      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = birdCol;
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.2 * s, 1.9 * s, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = birdCol;
      ctx.lineWidth = 1.9 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-1.5 * s, -0.8 * s);
      ctx.quadraticCurveTo(-4 * s, -4.5 * s - flap * 0.5, -9.5 * s, flap * 0.45);
      ctx.moveTo(1.5 * s, -0.8 * s);
      ctx.quadraticCurveTo(4 * s, -4.5 * s - flap * 0.5, 9.5 * s, flap * 0.45);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawOutside(pal) {
    const basePal = EXTERIOR_PALETTES[state.timeOfDay] || EXTERIOR_PALETTES.day;
    const epal = getSeasonalExteriorPalette(basePal, state.season, state.timeOfDay);
    const o = layout.outside;
    drawOutsideSky(pal, epal);
    festiveRenderer.drawOutsideSkyHoliday(ctx, state, width, height, o);
    weatherRenderer.drawSkyEffects(ctx, state, width, height, o.horizonY, o.towerCenterX, o.spireTipY);
    const layer = ensureOutsideStaticLayer(epal);
    ctx.drawImage(layer, 0, 0, width, height);
    drawChimneySmoke();
    weatherRenderer.drawSnowCaps(ctx, state, o);
    drawOutsideTrees(epal);
    drawOutsideLights();
    drawOutsideBelfry();
    drawOutsideClock(epal);
    drawWeathervane();
    drawOutsideSoundRings();
    drawOutsideBirds();
    drawWindLeaves();
    festiveRenderer.drawOutsideForegroundHoliday(ctx, state, width, height, o, quality.getTier().particleScale);
    weatherRenderer.drawForegroundEffects(ctx, state, width, height, o, quality.getTier().particleScale);
  }

  function drawInside(pal) {
    drawSkyAndLouvers(pal);
    const layer = ensureStaticLayer(pal);
    ctx.drawImage(layer, 0, 0, width, height);
    drawLightShaftsAndDust();
    drawClock();
    drawLamp();
    // Feste Feiertagsdeko an Balken & Fensterbank HINTER den Glocken und Seilen
    festiveRenderer.drawInsideChamberBackdrop(ctx, state, layout, getArchBounds());
    // Seile hinter den Glocken, Quasten griffbereit vorne
    drawRopes();
    drawSingleBell(layout.bells.mid);
    drawSingleBell(layout.bells.small);
    drawSingleBell(layout.bells.big);
    drawSoundRings();
    drawBellSparks();
    // Schwebende Vordergrund-Effekte (Luftballons, Konfetti)
    festiveRenderer.drawInsideChamberForeground(ctx, state, layout);
    drawTassels();
  }

  function draw() {
    if (!layout) return;
    const pal = SKY_PALETTES[state.timeOfDay] || SKY_PALETTES.day;
    const va = state.viewAnim;
    if (va <= 0.001) {
      drawInside(pal);
      return;
    }
    if (va >= 0.999) {
      drawOutside(pal);
      return;
    }

    // Kamera-Flug durch die zentrale Schallluke (Smoothstep, ohne Geisterbilder)
    const e = va * va * (3 - 2 * va);
    const inArch = getArchBounds();
    const inCx = layout.archCenterX;
    const inCy = inArch.winTop + inArch.winH * 0.45;
    const outArch = layout.outside.arches.big;
    const outCx = outArch.x + outArch.w * 0.5;
    const outCy = outArch.top + outArch.h * 0.5;

    ctx.save();
    ctx.globalAlpha = 1;
    const inScale = 1 + e * 0.32;
    ctx.translate(inCx, inCy);
    ctx.scale(inScale, inScale);
    ctx.translate(-inCx, -inCy);
    drawInside(pal);
    ctx.restore();

    if (!transitionCanvas) transitionCanvas = document.createElement('canvas');
    if (transitionCanvas.width !== canvas.width || transitionCanvas.height !== canvas.height) {
      transitionCanvas.width = canvas.width;
      transitionCanvas.height = canvas.height;
    }
    const tctx = transitionCanvas.getContext('2d');
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    tctx.clearRect(0, 0, width, height);

    const prevCtx = ctx;
    ctx = tctx;
    try {
      drawOutside(pal);
    } finally {
      ctx = prevCtx;
    }

    ctx.save();
    ctx.globalAlpha = e;
    const outScale = 1.48 - e * 0.48;
    ctx.translate(outCx, outCy);
    ctx.scale(outScale, outScale);
    ctx.translate(-outCx, -outCy);
    ctx.drawImage(transitionCanvas, 0, 0, width, height);
    ctx.restore();
  }

  function dispatchEvents(events) {
    for (const st of events.strikes) {
      const spec = BELL_MAP[st.bellId];
      if (!spec) continue;
      spawnBellSparks(st.bellId, st.side, st.strength);
      if (state.holiday === 'carnival') {
        festiveRenderer.spawnConfettiBurst(0.5, 0.22, 10);
      }
      sound.playStrike({
        freq: spec.freq,
        decay: spec.decay,
        pan: spec.pan,
        side: st.side,
        strength: st.strength,
        isHammer: false,
      });
    }
    for (const hs of events.hammerStrikes) {
      const spec = BELL_MAP[hs.bellId];
      if (!spec) continue;
      spawnBellSparks(hs.bellId, 1, hs.strength);
      sound.playStrike({
        freq: spec.freq,
        decay: spec.decay,
        pan: spec.pan,
        side: 1,
        strength: hs.strength,
        isHammer: true,
      });
    }
    for (const cr of events.creaks) {
      sound.playCreak(cr.intensity);
    }
    if (events.thunderStrikes && events.thunderStrikes.length > 0) {
      for (const th of events.thunderStrikes) {
        sound.playThunder(th.intensity, th.delay);
      }
    }
    if (events.motorClicks.length > 0) {
      updateDockState();
    }
  }

  function stepVisualPools(dt) {
    // 1. Staub im Lichtstrahl
    for (const d of dustPool) {
      const speedMul = 1 + d.excite * 3.5;
      d.x += d.vx * speedMul * dt;
      d.y += d.vy * speedMul * dt;
      d.excite = Math.max(0, d.excite - dt * 1.4);
      if (d.y < 0) d.y += 1;
      if (d.x < 0) d.x += 1;
      if (d.x > 1) d.x -= 1;
    }

    // 2. Anschlags-Funken
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const sp = sparks[i];
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        sparks.splice(i, 1);
        continue;
      }
      sp.vy += 170 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
    }

    // 3. Kaminrauch (morgens/abends/nachts oder bei Schnee)
    const windSigned = (state.weather.wind ? 1 : 0.12) + (state.windGust ? state.windGust.dir * state.windGust.strength * 1.4 : 0);
    const wantSmoke =
      layout?.outside &&
      (state.timeOfDay === 'morning' ||
        state.timeOfDay === 'evening' ||
        state.timeOfDay === 'night' ||
        state.weather.snow ||
        state.season === 'winter');
    if (wantSmoke) {
      smokeTimer -= dt;
      if (smokeTimer <= 0) {
        smokeTimer = 0.42;
        const houses = layout.outside.houses;
        const hs = houses[Math.floor(fxRng() * houses.length)];
        const left = hs.cx - hs.w / 2;
        const top = hs.y - hs.h;
        smokePool.push({
          x: left + hs.w * 0.72 + 2.5,
          y: top - hs.roofH * 0.85,
          vx: 14 * windSigned,
          vy: -16 - fxRng() * 8,
          scale: 0.75 + fxRng() * 0.45,
          age: 0,
          maxAge: 2.8 + fxRng() * 1.0,
        });
        if (smokePool.length > MAX_SMOKE) smokePool.shift();
      }
    }
    for (let i = smokePool.length - 1; i >= 0; i -= 1) {
      const sm = smokePool[i];
      sm.age += dt;
      if (sm.age >= sm.maxAge) {
        smokePool.splice(i, 1);
        continue;
      }
      sm.vx += (18 * windSigned - sm.vx) * Math.min(1, dt * 1.5);
      sm.x += sm.vx * dt;
      sm.y += sm.vy * dt;
    }

    // 4. Windverwehte Blaetter bei Wind oder Finger-Windboee
    const windy = state.weather.wind || (state.windGust && state.windGust.strength > 0.25);
    if (windy && layout?.outside) {
      leafTimer -= dt;
      if (leafTimer <= 0 && leafPool.length < MAX_LEAVES) {
        leafTimer = 0.26;
        const dir = windSigned >= 0 ? 1 : -1;
        leafPool.push({
          x: dir > 0 ? -12 : width + 12,
          y: layout.outside.horizonY * (0.45 + fxRng() * 0.65),
          vx: dir * (78 + fxRng() * 68),
          vy: 14 + fxRng() * 24,
          rot: fxRng() * TAU,
          rotVel: (fxRng() - 0.5) * 6,
          kind: fxRng() > 0.45 ? 1 : 0,
          age: 0,
          maxAge: 3.6,
        });
      }
    }
    for (let i = leafPool.length - 1; i >= 0; i -= 1) {
      const lf = leafPool[i];
      lf.age += dt;
      if (lf.age >= lf.maxAge || lf.x < -30 || lf.x > width + 30) {
        leafPool.splice(i, 1);
        continue;
      }
      lf.x += lf.vx * dt;
      lf.y += (lf.vy + Math.sin(lf.age * 5.2) * 18) * dt;
      lf.rot += lf.rotVel * dt;
    }
  }

  function frame(ts) {
    if (!open) return;
    const rawDtMs = lastTs ? ts - lastTs : 0;
    if (rawDtMs > 120 && !document.hidden) {
      diagnostics?.recordSlowFrame('bell', Math.round(rawDtMs), {
        fullPealActive: state.fullPealActive,
      });
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    introWiggleTime += dt;

    const events = stepBellState(state, dt);
    weatherRenderer.step(state, dt);
    stepVisualPools(dt);
    const festEv = festiveRenderer.step(state, dt);
    if (festEv.fireworkBooms > 0) {
      sound.playFirework();
    }
    dispatchEvents(events);

    const tRender0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    draw();
    const renderMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - tRender0;
    const prevTierId = quality.getTier().id;
    const nextTier = quality.recordFrame(rawDtMs || 16.7, renderMs);
    if (nextTier.id !== prevTierId) {
      resize();
    }
    updatePerfWindow();

    raf = requestAnimationFrame(frame);
  }

  function startLoop() {
    cancelAnimationFrame(raf);
    lastTs = 0;
    raf = requestAnimationFrame(frame);
  }

  function toStagePoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function getRainbowHitBand(pt) {
    const rb = layout?.outside?.rainbow;
    if (!rb || state.rainbowAnim < 0.3) return -1;
    const dx = pt.x - rb.cx;
    const dy = pt.y - rb.cy;
    if (dy > 6) return -1;
    const dist = Math.hypot(dx, dy);
    const innerR = rb.baseR - rb.bandW * 6.5 - 18;
    const outerR = rb.baseR + 18;
    if (dist < innerR || dist > outerR) return -1;
    const angle = Math.atan2(-dy, dx); // 0 rechts .. PI links
    return Math.min(6, Math.max(0, Math.floor((1 - angle / Math.PI) * 7)));
  }

  function hitTestOutside(pt) {
    if (!layout?.outside) return null;
    const o = layout.outside;
    // 1. Aussen-Turmuhr
    if (Math.hypot(pt.x - o.clockX, pt.y - o.clockY) <= o.clockR + 12) {
      return { kind: 'clock' };
    }
    // 2. Wetterhahn / Turmspitze (bei Gewitter Blitzableiter-Treffer!)
    if (Math.hypot(pt.x - o.vaneX, pt.y - o.vaneY) <= 32) {
      return { kind: state.weather.storm ? 'spireLightning' : 'vane' };
    }
    // 3. Verschneites Turm- oder Kirchendach (Schneelawine schuetteln)
    const n = o.nave;
    const onTowerRoof =
      pt.y >= o.spireTipY && pt.y <= o.eavesY + 6 && pt.x >= o.towerLeft - 8 && pt.x <= o.towerRight + 8;
    const onNaveRoof =
      pt.y >= n.roofPeakY - 4 && pt.y <= n.y + 4 && pt.x >= n.x - 2 && pt.x <= n.x + n.w + 6;
    if (state.snowCover >= 0.12 && (onTowerRoof || onNaveRoof)) {
      return { kind: 'roofSnow' };
    }
    // 4. Schallluken / Glockenstube (nur bei offenen Luken anstoßbar)
    if (
      state.louversOpen &&
      pt.y >= o.belfryTopY - 6 &&
      pt.y <= o.belfryBottomY + 4 &&
      pt.x >= o.towerLeft - 8 &&
      pt.x <= o.towerRight + 8
    ) {
      for (const id of ['mid', 'big', 'small']) {
        const a = o.arches[id];
        if (pt.x >= a.x - 4 && pt.x <= a.x + a.w + 4) {
          return { kind: 'bell', bellId: id };
        }
      }
      return { kind: 'bell', bellId: 'big' };
    }
    // 5. Eingangsportal oder Kirchenschiff (Laterne umschalten)
    const p = o.portal;
    if (
      (pt.x >= p.x - 8 && pt.x <= p.x + p.w + 8 && pt.y >= p.y - 8 && pt.y <= p.y + p.h + 10) ||
      (pt.x >= n.x && pt.x <= n.x + n.w && pt.y >= n.y && pt.y <= n.baseY)
    ) {
      return { kind: 'lamp' };
    }
    // 6. Sonne (nur tagsüber/morgens/abends bei nicht verdecktem Himmel)
    if (
      state.timeOfDay !== 'night' &&
      state.stormDarkAnim < 0.35 &&
      state.fogAnim < 0.45 &&
      Math.hypot(pt.x - o.sunX, pt.y - o.sunY(state.timeOfDay)) <= 38
    ) {
      return { kind: 'sun' };
    }
    // 7. Regenbogen
    const bandIdx = getRainbowHitBand(pt);
    if (bandIdx >= 0) {
      return { kind: 'rainbow', bandIdx };
    }
    // 8. Freier Himmel / Landschaft (interaktive Wetter-Gesten)
    return { kind: 'sky' };
  }

  function hitTest(pt) {
    if (!layout) return null;
    if (state.view === 'outside') return hitTestOutside(pt);
    // 1. Turmuhr
    if (Math.hypot(pt.x - layout.clockX, pt.y - layout.clockY) <= layout.clockR + 14) {
      return { kind: 'clock' };
    }
    // 2. Glocken direkt antippen (VOR Seil-Trefferprüfung, damit die große Glocke auf Etage 2 sofort reagiert)
    for (const spec of BELLS) {
      const b = layout.bells[spec.id];
      const cx = b.px;
      const cy = b.py + b.bellH * 0.45;
      if (Math.abs(pt.x - cx) <= b.bellW * 0.62 && Math.abs(pt.y - cy) <= b.bellH * 0.62) {
        return { kind: 'bell', bellId: spec.id };
      }
    }
    // 3. Seil-Quasten (großzügige Touch-Hitbox)
    let bestRope = null;
    let bestDist = 40;
    for (const spec of BELLS) {
      const b = layout.bells[spec.id];
      if (pt.y >= b.ropeTopY + 30 && pt.y <= layout.floorY + 12) {
        const dx = Math.abs(pt.x - b.ropeX);
        if (dx < bestDist) {
          bestDist = dx;
          bestRope = spec.id;
        }
      }
    }
    if (bestRope) return { kind: 'rope', bellId: bestRope };
    // 4. Bogenfenster innen für interaktive Feiertage (Silvester-Feuerwerk & Karneval-Konfetti)
    if (state.holiday === 'newyear' || state.holiday === 'carnival') {
      const arch = getArchBounds();
      if (
        pt.x >= arch.winX &&
        pt.x <= arch.winX + arch.winW &&
        pt.y >= arch.winTop &&
        pt.y <= arch.winTop + arch.winH
      ) {
        return { kind: 'insideFestive' };
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (!open || activeDrag) return;
    if (state.weatherOpen || state.seasonOpen) {
      bellAction(state, { type: 'closePanels' });
      updateWeatherUI();
      updateSeasonUI();
      return;
    }
    sound.resume();
    const pt = toStagePoint(event);

    // Interaktive Feiertags-Ziele (Luftballons drinnen & draussen, Ostereier, Weihnachtsbaum)
    if (state.holiday === 'birthday' && festiveRenderer.tryPopBalloon(pt.x, pt.y, width, height, state.view)) {
      sound.playPop();
      diagnostics?.incrementStat('bell', 'actions');
      return;
    }
    if (state.view === 'outside' && layout?.outside) {
      if (state.holiday === 'easter' && festiveRenderer.tryTapEasterEgg(pt.x, pt.y, layout.outside)) {
        sound.playSparkle();
        diagnostics?.incrementStat('bell', 'actions');
        return;
      }
      if (state.holiday === 'christmas') {
        const tb = festiveRenderer.getChristmasTreeBounds(layout.outside);
        if (tb && Math.hypot(pt.x - tb.x, pt.y - (tb.baseY - tb.h * 0.45)) <= tb.r) {
          bellAction(state, { type: 'triggerFestiveBurst' });
          sound.playSparkle();
          diagnostics?.incrementStat('bell', 'actions');
          return;
        }
      }
    }

    const hit = hitTest(pt);
    if (!hit) return;

    if (hit.kind === 'insideFestive') {
      if (state.holiday === 'newyear') {
        const arch = getArchBounds();
        const nx = Math.max(0.08, Math.min(0.92, (pt.x - arch.winX) / arch.winW));
        const ny = Math.max(0.08, Math.min(0.65, (pt.y - arch.winTop) / arch.winH));
        festiveRenderer.spawnFirework(nx, ny);
        sound.playFirework();
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.holiday === 'carnival') {
        festiveRenderer.spawnConfettiBurst(pt.x / width, pt.y / height, 22);
        sound.playSparkle();
        diagnostics?.incrementStat('bell', 'actions');
      }
      return;
    }

    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic Pointer-Event ohne echtes Capture
    }

    if (hit.kind === 'clock') {
      const res = bellAction(state, { type: 'advanceClock' });
      if (res.ok) {
        sound.playSwitch(true);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'advanceClock',
          hour: state.clock.hour,
          quarter: state.clock.quarter,
        });
      }
      return;
    }

    if (hit.kind === 'spireLightning') {
      const o = layout.outside;
      const res = bellAction(state, {
        type: 'triggerLightning',
        xFrac: o.towerCenterX / width,
        targetYFrac: (o.spireTipY - 12) / height,
        spireHit: true,
      });
      if (res.ok) {
        sound.playThunder(res.thunder.intensity, res.thunder.delay);
        weatherRenderer.spawnBurst('spark', o.towerCenterX / width, (o.spireTipY - 14) / height);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'spireLightning' });
      }
      return;
    }

    if (hit.kind === 'roofSnow') {
      const res = bellAction(state, { type: 'shakeRoofSnow' });
      if (res.ok) {
        weatherRenderer.spawnBurst('avalanche', pt.x / width, pt.y / height);
        sound.playSnowSlide();
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'shakeRoofSnow' });
      }
      return;
    }

    if (hit.kind === 'sun') {
      const res = bellAction(state, { type: 'triggerSunPulse' });
      if (res.ok) {
        sound.playSparkle();
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'triggerSunPulse' });
      }
      return;
    }

    if (hit.kind === 'rainbow') {
      bellAction(state, { type: 'triggerRainbowSparkle' });
      weatherRenderer.spawnBurst('rainbow', pt.x / width, pt.y / height);
      sound.playRainbowChime(hit.bandIdx);
      diagnostics?.incrementStat('bell', 'actions');
      activeDrag = {
        pointerId: event.pointerId,
        kind: 'sky',
        startX: pt.x,
        startY: pt.y,
        lastX: pt.x,
        lastY: pt.y,
        swiped: true,
        lastGustAt: 0,
        lastSprayAt: 0,
        lastChimeAt: state.time,
      };
      return;
    }

    if (hit.kind === 'sky') {
      if (state.fogAnim > 0.08) {
        weatherRenderer.clearFogAt(pt.x / width, pt.y / height);
      }
      activeDrag = {
        pointerId: event.pointerId,
        kind: 'sky',
        startX: pt.x,
        startY: pt.y,
        lastX: pt.x,
        lastY: pt.y,
        swiped: false,
        lastGustAt: 0,
        lastSprayAt: 0,
        lastChimeAt: 0,
      };
      return;
    }

    if (hit.kind === 'vane') {
      const res = bellAction(state, { type: 'spinWeathervane' });
      if (res.ok) {
        sound.playSwitch(true);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'spinWeathervane',
          birdsSpawned: res.birdsSpawned,
        });
      }
      return;
    }

    if (hit.kind === 'lamp') {
      const res = bellAction(state, { type: 'toggleLamp' });
      if (res.ok) {
        sound.playSwitch(res.lampOn);
        savePrefs(state);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', { action: 'toggleLamp', lampOn: res.lampOn });
        updateTopButtons();
      }
      return;
    }

    activeDrag = {
      pointerId: event.pointerId,
      kind: hit.kind,
      bellId: hit.bellId,
      startX: pt.x,
      startY: pt.y,
      pullPx: 0,
      triggered: false,
    };

    if (hit.kind === 'bell') {
      bellAction(state, { type: 'pull', id: hit.bellId, strength: 1.0 });
      diagnostics?.incrementStat('bell', 'actions');
      sound.playRopePull();
      activeDrag.triggered = true;
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    const pt = toStagePoint(event);
    if (activeDrag.kind === 'rope') {
      activeDrag.pullPx = Math.max(0, pt.y - activeDrag.startY);
      if (!activeDrag.triggered && activeDrag.pullPx >= 14) {
        bellAction(state, { type: 'pull', id: activeDrag.bellId, strength: 1.05 });
        diagnostics?.incrementStat('bell', 'actions');
        sound.playRopePull();
        activeDrag.triggered = true;
      }
      return;
    }
    if (activeDrag.kind === 'sky') {
      const nx = pt.x / width;
      const ny = pt.y / height;
      if (state.fogAnim > 0.08) {
        weatherRenderer.clearFogAt(nx, ny);
      }
      if (Math.hypot(pt.x - activeDrag.startX, pt.y - activeDrag.startY) >= 24) {
        activeDrag.swiped = true;
      }
      const dx = pt.x - activeDrag.lastX;
      if (Math.abs(dx) >= 26 && state.time - activeDrag.lastGustAt >= 0.28) {
        const strength = Math.min(1.3, Math.max(0.45, Math.abs(dx) / 55));
        bellAction(state, { type: 'triggerGust', dir: Math.sign(dx), strength });
        sound.playGust(strength);
        activeDrag.lastGustAt = state.time;
        activeDrag.lastX = pt.x;
        activeDrag.lastY = pt.y;
      }
      const bandIdx = getRainbowHitBand(pt);
      if (bandIdx >= 0 && state.time - activeDrag.lastChimeAt >= 0.11) {
        bellAction(state, { type: 'triggerRainbowSparkle' });
        weatherRenderer.spawnBurst('rainbow', nx, ny);
        sound.playRainbowChime(bandIdx);
        activeDrag.lastChimeAt = state.time;
      }
      if (state.time - activeDrag.lastSprayAt >= 0.12) {
        if (state.weather.snow) {
          weatherRenderer.spawnBurst('snow', nx, ny);
          bellAction(state, { type: 'nudgeSnowCover' });
          activeDrag.lastSprayAt = state.time;
        } else if (state.weather.rain) {
          weatherRenderer.spawnBurst('rain', nx, ny);
          activeDrag.lastSprayAt = state.time;
        }
      }
    }
  });

  const endPointer = (event) => {
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    if (activeDrag.kind === 'rope' && !activeDrag.triggered) {
      // Einfaches kurzes Antippen einer Quaste läutet sie ebenfalls an
      bellAction(state, { type: 'pull', id: activeDrag.bellId, strength: 0.95 });
      diagnostics?.incrementStat('bell', 'actions');
      sound.playRopePull();
    } else if (activeDrag.kind === 'sky' && !activeDrag.swiped) {
      const nx = activeDrag.startX / width;
      const ny = activeDrag.startY / height;
      // Feiertags-Effekte und Wetter-Effekte gemeinsam ausloesen (nicht gegenseitig blockieren!)
      if (state.holiday === 'newyear') {
        festiveRenderer.spawnFirework(nx, Math.min(0.5, ny));
        sound.playFirework();
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.holiday === 'carnival') {
        festiveRenderer.spawnConfettiBurst(nx, ny, 22);
        sound.playSparkle();
        diagnostics?.incrementStat('bell', 'actions');
      }
      if (state.weather.storm) {
        const res = bellAction(state, {
          type: 'triggerLightning',
          xFrac: nx,
          targetYFrac: Math.max(0.24, ny),
          spireHit: false,
        });
        if (res.ok) sound.playThunder(res.thunder.intensity, res.thunder.delay);
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.weather.hail) {
        weatherRenderer.spawnBurst('hail', nx, ny);
        sound.playHailBurst();
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.weather.rain) {
        weatherRenderer.spawnBurst('rain', nx, ny);
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.weather.snow) {
        weatherRenderer.spawnBurst('snow', nx, ny);
        bellAction(state, { type: 'nudgeSnowCover' });
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.weather.clouds) {
        weatherRenderer.spawnBurst('cloud', nx, ny);
        diagnostics?.incrementStat('bell', 'actions');
      } else if (state.timeOfDay === 'night') {
        bellAction(state, { type: 'spawnShootingStar', xFrac: nx, yFrac: Math.min(0.48, ny) });
        sound.playSparkle();
        diagnostics?.incrementStat('bell', 'actions');
      }
    }
    activeDrag = null;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  closeBtn.addEventListener('click', () => closeGame());
  if (weatherToggleBtn) {
    weatherToggleBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'toggleWeatherPanel' });
      if (res.ok) {
        sound.playSwitch(res.weatherOpen);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'toggleWeatherPanel',
          weatherOpen: res.weatherOpen,
        });
      }
      renderWeatherPanel();
      updateSeasonUI();
    });
  }
  if (seasonToggleBtn) {
    seasonToggleBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'toggleSeasonPanel' });
      if (res.ok) {
        sound.playSwitch(res.seasonOpen);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'toggleSeasonPanel',
          seasonOpen: res.seasonOpen,
        });
      }
      renderSeasonPanel();
      updateWeatherUI();
    });
  }
  if (viewBtn) {
    viewBtn.addEventListener('click', () => {
      sound.resume();
      const res = bellAction(state, { type: 'toggleView' });
      if (res.ok) {
        sound.playSwitch(res.view === 'outside');
        savePrefs(state);
        diagnostics?.incrementStat('bell', 'actions');
        diagnostics?.recordEvent('bell', 'action', {
          action: 'toggleView',
          view: res.view,
        });
        updateTopButtons();
      }
    });
  }
  timeBtn.addEventListener('click', () => {
    sound.resume();
    bellAction(state, { type: 'cycleTimeOfDay' });
    staticLayerKey = '';
    outsideStaticLayerKey = '';
    sound.playSwitch(true);
    savePrefs(state);
    diagnostics?.incrementStat('bell', 'actions');
    diagnostics?.recordEvent('bell', 'action', {
      action: 'cycleTimeOfDay',
      timeOfDay: state.timeOfDay,
    });
    updateTopButtons();
  });
  lampBtn.addEventListener('click', () => {
    sound.resume();
    const res = bellAction(state, { type: 'toggleLamp' });
    sound.playSwitch(res.lampOn);
    savePrefs(state);
    diagnostics?.incrementStat('bell', 'actions');
    diagnostics?.recordEvent('bell', 'action', { action: 'toggleLamp', lampOn: res.lampOn });
    updateTopButtons();
  });
  louversBtn.addEventListener('click', () => {
    sound.resume();
    const res = bellAction(state, { type: 'toggleLouvers' });
    sound.setLouvers(res.louversOpen);
    sound.playSwitch(res.louversOpen);
    savePrefs(state);
    diagnostics?.incrementStat('bell', 'actions');
    diagnostics?.recordEvent('bell', 'action', {
      action: 'toggleLouvers',
      louversOpen: res.louversOpen,
    });
    updateTopButtons();
  });
  muteBtn.addEventListener('click', () => {
    onToggleMute();
    updateTopButtons();
  });

  function openGame() {
    if (open) return;
    open = true;
    introWiggleTime = 0;
    onOpen?.();
    diagnostics?.recordGameOpen('bell', {
      timeOfDay: state.timeOfDay,
      louversOpen: state.louversOpen,
    });
    root.classList.remove('hidden');
    // Akustik-Zustand VOR resume() setzen, damit setup() sofort korrekt startet
    sound.setMuted(isMuted());
    sound.setLouvers(state.louversOpen);
    sound.setView(state.view);
    sound.setWeather(state.weather);
    sound.resume();
    updateTopButtons();
    renderDock();
    renderWeatherPanel();
    renderSeasonPanel();
    resize();
    if (!ignoringBackPop && !history.state?.bellGame) {
      history.pushState({ bellGame: true }, '');
    }
    startLoop();
  }

  function closeGame({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    activeDrag = null;
    bellAction(state, { type: 'closePanels' });
    updateWeatherUI();
    updateSeasonUI();
    diagnostics?.recordGameClose('bell', { fullPealActive: state.fullPealActive });
    cancelAnimationFrame(raf);
    sound.suspend();
    root.classList.add('hidden');
    if (!fromHistory && history.state?.bellGame) {
      ignoringBackPop = true;
      history.back();
    }
    onClose?.();
  }

  window.addEventListener('popstate', () => {
    if (ignoringBackPop) {
      ignoringBackPop = false;
      if (open && !history.state?.bellGame) {
        history.pushState({ bellGame: true }, '');
      }
      return;
    }
    closeGame({ fromHistory: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (!open) return;
    if (document.hidden) sound.suspend();
    else {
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
    getDebugState: () => ({
      open,
      view: state.view,
      viewAnim: Number(state.viewAnim.toFixed(2)),
      timeOfDay: state.timeOfDay,
      lampOn: state.lampOn,
      louversOpen: state.louversOpen,
      weather: { ...state.weather },
      weatherOpen: state.weatherOpen,
      season: state.season,
      holiday: state.holiday,
      seasonOpen: state.seasonOpen,
      snowCover: Number(state.snowCover.toFixed(2)),
      fullPealActive: state.fullPealActive,
      weathervaneAngle: Number(state.weathervaneAngle.toFixed(2)),
      clock: { hour: state.clock.hour, quarter: state.clock.quarter },
      bells: Object.fromEntries(
        BELLS.map((s) => [
          s.id,
          {
            angle: Number(state.bells[s.id].angle.toFixed(3)),
            motorOn: state.bells[s.id].motorOn,
          },
        ])
      ),
      rings: state.rings.length,
      birds: state.birds.length,
      audio: sound.getDebugMetrics(),
      layout: layout
        ? {
            clock: { x: layout.clockX, y: layout.clockY },
            ropes: Object.fromEntries(
              BELLS.map((s) => [s.id, { x: layout.bells[s.id].ropeX, y: layout.bells[s.id].ropeBottomY }])
            ),
            outside: layout.outside
              ? {
                  clock: { x: layout.outside.clockX, y: layout.outside.clockY },
                  vane: { x: layout.outside.vaneX, y: layout.outside.vaneY },
                  belfry: { x: layout.outside.towerCenterX, y: layout.outside.belfryCenterY },
                  portal: {
                    x: layout.outside.portal.x + layout.outside.portal.w / 2,
                    y: layout.outside.portal.y + layout.outside.portal.h / 2,
                  },
                }
              : null,
          }
        : null,
    }),
  };
}
