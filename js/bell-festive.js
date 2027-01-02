/**
 * Jahreszeiten (4) und Feiertage (8) fuer Glockenstube und Fernansicht.
 * Komplett lesefrei (klare bunte SVG-Symbole, 0 Emojis, offline, feste Partikel-Pools).
 *
 * DOM-freie Exporte (SEASON_SPECS, HOLIDAY_SPECS, getSeasonalExteriorPalette)
 * laufen direkt in node:test ohne document/window.
 */

const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

export const SEASON_SPECS = [
  { id: 'spring', label: 'Frühling' },
  { id: 'summer', label: 'Sommer' },
  { id: 'autumn', label: 'Herbst' },
  { id: 'winter', label: 'Winter' },
];

export const HOLIDAY_SPECS = [
  { id: 'christmas', label: 'Weihnachten' },
  { id: 'newyear', label: 'Silvester' },
  { id: 'easter', label: 'Ostern' },
  { id: 'halloween', label: 'Halloween' },
  { id: 'martin', label: 'Laternenfest' },
  { id: 'carnival', label: 'Karneval' },
  { id: 'advent', label: 'Advent und Nikolaus' },
  { id: 'birthday', label: 'Geburtstag' },
];

const FESTIVE_COLORS = ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];

function makeRng(seedStart) {
  let s = seedStart >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

/**
 * Leitet eine saisonale Aussen-Palette ohne Mutation von basePal ab.
 */
export function getSeasonalExteriorPalette(basePal, season = 'summer', timeOfDay = 'day') {
  const isDark = timeOfDay === 'night';
  const isEvening = timeOfDay === 'evening';

  if (season === 'spring') {
    return {
      ...basePal,
      farHill: isDark ? '#1a2b3f' : isEvening ? '#6d5478' : '#7ea9c2',
      midHill: isDark ? '#18302f' : isEvening ? '#53545c' : '#65a373',
      nearHill: isDark ? '#1b3828' : isEvening ? '#45603e' : '#78bc59',
      nearHillShadow: isDark ? '#0e2119' : isEvening ? '#2c3d2a' : '#4f8f3b',
      treeDark: isDark ? '#152e22' : isEvening ? '#2e4531' : '#3d7d3d',
      treeLight: isDark ? '#244a35' : isEvening ? '#4d6f49' : '#6db85a',
      blossomColor: isDark ? '#9d6b80' : isEvening ? '#f5b8c9' : '#fbcfe8',
      blossomDark: isDark ? '#704558' : isEvening ? '#d98ca4' : '#f472b6',
      treeVariety: 'spring',
    };
  }

  if (season === 'autumn') {
    return {
      ...basePal,
      farHill: isDark ? '#232036' : isEvening ? '#6b4252' : '#8c8fa1',
      midHill: isDark ? '#262127' : isEvening ? '#6e453a' : '#9c7852',
      nearHill: isDark ? '#2b2419' : isEvening ? '#63472c' : '#9e8438',
      nearHillShadow: isDark ? '#19140e' : isEvening ? '#3f2b1b' : '#6b5323',
      treeDark: isDark ? '#3a2216' : isEvening ? '#6b3320' : '#9c4221',
      treeLight: isDark ? '#54351e' : isEvening ? '#a35624' : '#d97706',
      autumnTrees: isDark
        ? [
            ['#3d2415', '#5e391f'],
            ['#472219', '#6e3422'],
            ['#3b2f14', '#5c4b1f'],
            ['#262b1b', '#3f4729'],
          ]
        : [
            ['#b45309', '#f59e0b'],
            ['#9a3412', '#ea580c'],
            ['#a16207', '#eab308'],
            ['#5c4e24', '#85712f'],
          ],
      treeVariety: 'autumn',
    };
  }

  if (season === 'winter') {
    return {
      ...basePal,
      farHill: isDark ? '#1b2640' : isEvening ? '#6c5a78' : '#a9bfd4',
      midHill: isDark ? '#22304c' : isEvening ? '#867892' : '#c6d6e6',
      nearHill: isDark ? '#364661' : isEvening ? '#b8a9b8' : '#e8f1f8',
      nearHillShadow: isDark ? '#1d283d' : isEvening ? '#7d7386' : '#b7cbe0',
      treeDark: isDark ? '#132126' : isEvening ? '#293842' : '#314f50',
      treeLight: isDark ? '#21363d' : isEvening ? '#455c69' : '#53787a',
      path: isDark ? '#4a5568' : isEvening ? '#988f9e' : '#cdd8e3',
      treeVariety: 'winter',
    };
  }

  return { ...basePal, treeVariety: null };
}

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

export function buildSeasonIcon(id) {
  const svg = svgEl('svg', { viewBox: '0 0 32 32', class: 'bell-season-svg', 'aria-hidden': 'true' });
  if (id === 'spring') {
    // Rosa Kirschbluete
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * TAU - Math.PI / 2;
      svgEl('circle', { cx: (16 + Math.cos(a) * 6.6).toFixed(1), cy: (16 + Math.sin(a) * 6.6).toFixed(1), r: 5.2, fill: '#f9a8d4', stroke: '#be185d', 'stroke-width': 1 }, svg);
    }
    svgEl('circle', { cx: 16, cy: 16, r: 4.1, fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 1 }, svg);
  } else if (id === 'summer') {
    // Warme Sonne mit gruenem Blatt
    svgEl('circle', { cx: 15, cy: 14, r: 6.2, fill: '#facc15', stroke: '#ca8a04', 'stroke-width': 1.2 }, svg);
    svgEl('path', {
      d: 'M15 4v2.5M15 21.5V24M5 14h2.5M22.5 14H25M8 7l1.8 1.8M20.2 19.2L22 21M22 7l-1.8 1.8M9.8 19.2L8 21',
      stroke: '#f59e0b', 'stroke-width': 2, 'stroke-linecap': 'round',
    }, svg);
    svgEl('path', { d: 'M17 26 Q21 20 27 21 Q25 27 17 26 Z', fill: '#22c55e', stroke: '#166534', 'stroke-width': 1.1 }, svg);
  } else if (id === 'autumn') {
    // Warmes Herbstblatt
    svgEl('path', {
      d: 'M16 4 L19 11 L26 9.5 L21.5 15.5 L25 19.5 L18 19.5 L16 25 L14 19.5 L7 19.5 L10.5 15.5 L6 9.5 L13 11 Z',
      fill: '#f97316', stroke: '#9a3412', 'stroke-width': 1.2, 'stroke-linejoin': 'round',
    }, svg);
    svgEl('path', { d: 'M16 22 V28', stroke: '#78350f', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  } else {
    // Winter-Kristall
    svgEl('path', {
      d: 'M16 4 V28 M4 16 H28 M7.5 7.5 L24.5 24.5 M24.5 7.5 L7.5 24.5',
      stroke: '#bae6fd', 'stroke-width': 2.5, 'stroke-linecap': 'round',
    }, svg);
    svgEl('circle', { cx: 16, cy: 16, r: 3.4, fill: '#f0f9ff', stroke: '#0284c7', 'stroke-width': 1.2 }, svg);
  }
  return svg;
}

export function buildHolidayIcon(id) {
  const svg = svgEl('svg', { viewBox: '0 0 32 32', class: 'bell-holiday-svg', 'aria-hidden': 'true' });

  if (id === 'christmas') {
    svgEl('rect', { x: 13.5, y: 24, width: 5, height: 5, rx: 1, fill: '#78350f' }, svg);
    svgEl('path', { d: 'M16 6 L7 25 H25 Z', fill: '#15803d', stroke: '#064e3b', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, svg);
    svgEl('path', { d: 'M16 4 L17.3 7.1 L20.6 7.3 L18 9.4 L18.8 12.6 L16 10.8 L13.2 12.6 L14 9.4 L11.4 7.3 L14.7 7.1 Z', fill: '#fde047', stroke: '#b45309', 'stroke-width': 0.8 }, svg);
    svgEl('circle', { cx: 13, cy: 17, r: 1.9, fill: '#ef4444' }, svg);
    svgEl('circle', { cx: 19, cy: 20, r: 1.9, fill: '#38bdf8' }, svg);
    svgEl('circle', { cx: 15, cy: 22, r: 1.7, fill: '#facc15' }, svg);
  } else if (id === 'newyear') {
    // Feuerwerks-Stern
    const cols = ['#fde047', '#f472b6', '#38bdf8', '#fb923c', '#a855f7', '#4ade80'];
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * TAU - Math.PI / 6;
      const x1 = 16 + Math.cos(a) * 4;
      const y1 = 15 + Math.sin(a) * 4;
      const x2 = 16 + Math.cos(a) * 11.5;
      const y2 = 15 + Math.sin(a) * 11.5;
      svgEl('line', { x1, y1, x2, y2, stroke: cols[i], 'stroke-width': 2.3, 'stroke-linecap': 'round' }, svg);
      svgEl('circle', { cx: x2, cy: y2, r: 1.8, fill: cols[i] }, svg);
    }
    svgEl('circle', { cx: 16, cy: 15, r: 2.8, fill: '#fffbeb' }, svg);
  } else if (id === 'easter') {
    svgEl('path', {
      d: 'M16 4 C10 4 7 12 7 18.5 C7 24.5 11 28 16 28 C21 28 25 24.5 25 18.5 C25 12 22 4 16 4 Z',
      fill: '#f9a8d4', stroke: '#9d174d', 'stroke-width': 1.4,
    }, svg);
    svgEl('path', { d: 'M8 17 Q12 13 16 17 T24 17', fill: 'none', stroke: '#fde047', 'stroke-width': 2.8 }, svg);
    svgEl('path', { d: 'M9 22 H23', stroke: '#38bdf8', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 16, cy: 10.5, r: 2, fill: '#ffffff' }, svg);
  } else if (id === 'halloween') {
    svgEl('path', { d: 'M16 8 C17 4 20 4 20 6', fill: 'none', stroke: '#15803d', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
    svgEl('ellipse', { cx: 16, cy: 18, rx: 11, ry: 9, fill: '#f97316', stroke: '#9a3412', 'stroke-width': 1.4 }, svg);
    svgEl('path', { d: 'M10.5 14 L13 17 L9.5 17 Z M21.5 14 L19 17 L22.5 17 Z', fill: '#fef08a' }, svg);
    svgEl('path', { d: 'M10 21 Q16 25.5 22 21 L20 22.5 L18 21 L16 23 L14 21 L12 22.5 Z', fill: '#fef08a' }, svg);
  } else if (id === 'martin') {
    // Bunte Papierlaterne
    svgEl('path', { d: 'M16 4 V8', stroke: '#e2e8f0', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
    svgEl('rect', { x: 11, y: 7.5, width: 10, height: 2.8, rx: 1, fill: '#475569' }, svg);
    svgEl('ellipse', { cx: 16, cy: 17.5, rx: 8.5, ry: 8.5, fill: '#f59e0b', stroke: '#9a3412', 'stroke-width': 1.4 }, svg);
    svgEl('ellipse', { cx: 16, cy: 17.5, rx: 4.5, ry: 8.2, fill: '#fde68a', opacity: 0.72 }, svg);
    svgEl('rect', { x: 12, y: 25, width: 8, height: 2.5, rx: 1, fill: '#475569' }, svg);
  } else if (id === 'carnival') {
    // Bunte Wimpelkette
    svgEl('path', { d: 'M3 8 Q16 14 29 8', fill: 'none', stroke: '#f8fafc', 'stroke-width': 1.8 }, svg);
    const flags = [
      [5, 9, '#ef4444'],
      [11, 10.6, '#facc15'],
      [17, 10.6, '#22c55e'],
      [23, 9, '#38bdf8'],
    ];
    for (const [fx, fy, col] of flags) {
      svgEl('path', { d: `M${fx} ${fy} L${fx + 5} ${fy} L${fx + 2.5} ${fy + 9.5} Z`, fill: col, stroke: '#1e293b', 'stroke-width': 0.7 }, svg);
    }
    svgEl('circle', { cx: 9, cy: 25, r: 1.8, fill: '#f472b6' }, svg);
    svgEl('circle', { cx: 22, cy: 24, r: 2, fill: '#a855f7' }, svg);
    svgEl('circle', { cx: 16, cy: 27, r: 1.6, fill: '#fde047' }, svg);
  } else if (id === 'advent') {
    // Adventskranz mit 4 Kerzen
    svgEl('ellipse', { cx: 16, cy: 21, rx: 11, ry: 5.5, fill: 'none', stroke: '#15803d', 'stroke-width': 5 }, svg);
    for (const cx of [9, 13.5, 18.5, 23]) {
      svgEl('rect', { x: cx - 1.4, y: 11, width: 2.8, height: 8.5, rx: 1, fill: '#dc2626' }, svg);
      svgEl('ellipse', { cx, cy: 9, rx: 1.4, ry: 2.2, fill: '#fde047' }, svg);
    }
    svgEl('circle', { cx: 16, cy: 26, r: 2.4, fill: '#ef4444' }, svg);
  } else if (id === 'birthday') {
    // Bunte Luftballons
    svgEl('path', { d: 'M11 19 Q12 24 14 28 M21 17 Q20 23 18 28', fill: 'none', stroke: '#e2e8f0', 'stroke-width': 1.3 }, svg);
    svgEl('ellipse', { cx: 11, cy: 13, rx: 5.2, ry: 6.4, fill: '#ec4899', stroke: '#9d174d', 'stroke-width': 1 }, svg);
    svgEl('ellipse', { cx: 21, cy: 11, rx: 5.2, ry: 6.4, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 1 }, svg);
    svgEl('ellipse', { cx: 16, cy: 16, rx: 4.5, ry: 5.5, fill: '#facc15', stroke: '#a16207', 'stroke-width': 1 }, svg);
  }
  return svg;
}

export function buildSeasonToggleIcon(season, holiday) {
  const inner = holiday && holiday !== 'none' ? buildHolidayIcon(holiday) : buildSeasonIcon(season);
  inner.setAttribute('class', 'bell-top-svg');
  return inner;
}

export function buildClearHolidayIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-holiday-clear-svg', 'aria-hidden': 'true' });
  svgEl('circle', { cx: 12, cy: 12, r: 8, fill: 'none', stroke: '#cbd5e1', 'stroke-width': 2 }, svg);
  svgEl('line', { x1: 6.8, y1: 17.2, x2: 17.2, y2: 6.8, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
  return svg;
}

export function createFestiveRenderer() {
  const rand = makeRng(0x6c28f1a3);

  const petals = Array.from({ length: 28 }, () => ({
    x: rand(),
    y: rand(),
    r: 2.6 + rand() * 2.4,
    vy: 0.06 + rand() * 0.07,
    vx: 0.03 + rand() * 0.04,
    phase: rand() * TAU,
    rot: rand() * TAU,
    color: rand() > 0.35 ? '#fbcfe8' : '#fce7f3',
  }));

  const fireflies = Array.from({ length: 18 }, () => ({
    x: 0.08 + rand() * 0.84,
    y: 0.56 + rand() * 0.36,
    phase: rand() * TAU,
    vx: (rand() - 0.5) * 0.025,
    vy: (rand() - 0.5) * 0.018,
  }));

  const autumnLeaves = Array.from({ length: 24 }, () => ({
    x: rand(),
    y: rand(),
    vy: 0.08 + rand() * 0.09,
    vx: 0.05 + rand() * 0.05,
    rot: rand() * TAU,
    rotVel: (rand() - 0.5) * 3.8,
    color: ['#f97316', '#facc15', '#dc2626', '#d97706'][Math.floor(rand() * 4)],
  }));

  const fireworkRockets = [];
  const fireworkSparks = [];
  const MAX_ROCKETS = 6;
  const MAX_FW_SPARKS = 96;
  let fwTimer = 0.6;

  const confetti = [];
  const MAX_CONFETTI = 64;

  const balloons = Array.from({ length: 8 }, (_, i) => ({
    active: true,
    x: 0.1 + i * 0.11 + rand() * 0.05,
    y: 0.25 + rand() * 0.72,
    vy: 0.05 + rand() * 0.04,
    phase: rand() * TAU,
    color: FESTIVE_COLORS[i % FESTIVE_COLORS.length],
    respawn: 0,
  }));

  const bats = Array.from({ length: 6 }, (_, i) => ({
    angle: (i / 6) * TAU,
    r: 0.14 + (i % 3) * 0.06,
    speed: 0.55 + (i % 2) * 0.22,
    wing: rand() * TAU,
    yOff: -0.04 + (i % 3) * 0.05,
  }));

  const easterEggs = [
    { dx: -0.34, dy: 0.14, c1: '#f472b6', c2: '#fde047', hop: 0 },
    { dx: -0.21, dy: 0.18, c1: '#38bdf8', c2: '#ffffff', hop: 0 },
    { dx: 0.18, dy: 0.15, c1: '#a3e635', c2: '#f97316', hop: 0 },
    { dx: 0.31, dy: 0.13, c1: '#c084fc', c2: '#fde047', hop: 0 },
    { dx: -0.10, dy: 0.21, c1: '#fb923c', c2: '#38bdf8', hop: 0 },
  ];

  function explodeFirework(nx, ny) {
    const col = FESTIVE_COLORS[Math.floor(rand() * FESTIVE_COLORS.length)];
    const col2 = FESTIVE_COLORS[(Math.floor(rand() * FESTIVE_COLORS.length) + 2) % FESTIVE_COLORS.length];
    const count = 22;
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * TAU + (rand() - 0.5) * 0.16;
      const sp = 0.14 + rand() * 0.17;
      fireworkSparks.push({
        x: nx,
        y: ny,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        age: 0,
        maxAge: 0.95 + rand() * 0.45,
        color: i % 3 === 0 ? col2 : col,
        r: 2.8 + rand() * 2.1,
      });
      if (fireworkSparks.length > MAX_FW_SPARKS) fireworkSparks.shift();
    }
  }

  function spawnFirework(nx, ny) {
    const cx = Math.max(0.08, Math.min(0.92, Number(nx) || 0.5));
    const cy = Math.max(0.10, Math.min(0.54, Number(ny) || 0.25));
    explodeFirework(cx, cy);
    return true;
  }

  function spawnConfettiBurst(nx, ny, count = 20) {
    const x0 = Math.max(0.04, Math.min(0.96, Number(nx) || 0.5));
    const y0 = Math.max(0.06, Math.min(0.90, Number(ny) || 0.25));
    for (let i = 0; i < count; i += 1) {
      const a = rand() * TAU;
      const sp = 0.08 + rand() * 0.22;
      confetti.push({
        x: x0,
        y: y0,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.12,
        rot: rand() * TAU,
        rotVel: (rand() - 0.5) * 10,
        color: FESTIVE_COLORS[Math.floor(rand() * FESTIVE_COLORS.length)],
        age: 0,
        maxAge: 2.4 + rand() * 1.2,
      });
      if (confetti.length > MAX_CONFETTI) confetti.shift();
    }
  }

  function getChristmasTreeBounds(o) {
    if (!o) return null;
    const x = Math.max(38, o.towerLeft - 36);
    const baseY = o.towerBaseY + 14;
    const h = 64;
    return { x, baseY, h, r: 32 };
  }

  function tryPopBalloon(px, py, w, h, view = 'outside') {
    const limit = view === 'inside' ? 4 : balloons.length;
    for (let i = 0; i < limit; i += 1) {
      const b = balloons[i];
      if (!b.active) continue;
      const bx = b.x * w;
      const by = b.y * h;
      if (Math.hypot(px - bx, py - by) <= 26) {
        b.active = false;
        b.respawn = 2.6 + rand() * 1.4;
        spawnConfettiBurst(b.x, b.y, 12);
        return true;
      }
    }
    return false;
  }

  function tryTapEasterEgg(px, py, o) {
    if (!o) return false;
    for (const egg of easterEggs) {
      const ex = o.towerCenterX + egg.dx * o.w;
      const ey = o.towerBaseY + egg.dy * o.w * 0.5;
      if (Math.hypot(px - ex, py - ey) <= 24) {
        egg.hop = 1.0;
        return true;
      }
    }
    return false;
  }

  function step(state, rawDt) {
    const dt = Math.max(0, Math.min(0.05, Number(rawDt) || 0));
    const events = { fireworkBooms: 0 };

    if (state.season === 'spring') {
      for (const p of petals) {
        p.phase += dt * 2.1;
        p.rot += dt * 1.4;
        p.x += (p.vx + Math.sin(p.phase) * 0.025) * dt;
        p.y += p.vy * dt;
        if (p.y > 1.05) { p.y = -0.04; p.x = rand(); }
        if (p.x > 1.06) p.x = -0.04;
      }
    }

    if (state.season === 'summer') {
      for (const f of fireflies) {
        f.phase += dt * 3.2;
        f.x += (f.vx + Math.sin(f.phase * 0.4) * 0.01) * dt;
        f.y += (f.vy + Math.cos(f.phase * 0.5) * 0.01) * dt;
        if (f.x < 0.05 || f.x > 0.95) f.vx *= -1;
        if (f.y < 0.52 || f.y > 0.94) f.vy *= -1;
      }
    }

    if (state.season === 'autumn') {
      const wMul = state.weather?.wind ? 2.1 : 1;
      for (const lf of autumnLeaves) {
        lf.rot += lf.rotVel * dt;
        lf.x += lf.vx * wMul * dt;
        lf.y += lf.vy * dt;
        if (lf.y > 1.05) { lf.y = -0.04; lf.x = rand(); }
        if (lf.x > 1.06) lf.x = -0.04;
      }
    }

    if (state.holiday === 'newyear') {
      fwTimer -= dt;
      if (fwTimer <= 0 && fireworkRockets.length < MAX_ROCKETS) {
        fwTimer = 1.0 + rand() * 0.9;
        fireworkRockets.push({
          x: 0.14 + rand() * 0.72,
          y: 0.78,
          vy: -(0.52 + rand() * 0.18),
          targetY: 0.14 + rand() * 0.28,
          color: FESTIVE_COLORS[Math.floor(rand() * FESTIVE_COLORS.length)],
        });
      }
    }

    for (let i = fireworkRockets.length - 1; i >= 0; i -= 1) {
      const rk = fireworkRockets[i];
      rk.y += rk.vy * dt;
      if (rk.y <= rk.targetY) {
        explodeFirework(rk.x, rk.y);
        events.fireworkBooms += 1;
        fireworkRockets.splice(i, 1);
      }
    }

    for (let i = fireworkSparks.length - 1; i >= 0; i -= 1) {
      const sp = fireworkSparks[i];
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        fireworkSparks.splice(i, 1);
        continue;
      }
      sp.vy += 0.22 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
    }

    for (let i = confetti.length - 1; i >= 0; i -= 1) {
      const c = confetti[i];
      c.age += dt;
      if (c.age >= c.maxAge || c.y > 1.05) {
        confetti.splice(i, 1);
        continue;
      }
      c.vy += 0.28 * dt;
      c.vx *= Math.exp(-0.9 * dt);
      c.x += (c.vx + Math.sin(c.age * 5 + c.rot) * 0.03) * dt;
      c.y += c.vy * dt;
      c.rot += c.rotVel * dt;
    }

    if (state.holiday === 'birthday') {
      for (const b of balloons) {
        b.phase += dt * 1.8;
        if (!b.active) {
          b.respawn -= dt;
          if (b.respawn <= 0) {
            b.active = true;
            b.y = 1.06;
            b.x = 0.1 + rand() * 0.8;
          }
          continue;
        }
        b.y -= b.vy * dt;
        b.x += Math.sin(b.phase) * 0.009 * dt;
        if (b.y < -0.10) {
          b.y = 1.06;
          b.x = 0.1 + rand() * 0.8;
        }
      }
    }

    if (state.holiday === 'halloween') {
      for (const bat of bats) {
        bat.angle += bat.speed * dt;
        bat.wing += dt * 12;
      }
    }

    for (const egg of easterEggs) {
      if (egg.hop > 0) egg.hop = Math.max(0, egg.hop - dt * 2.8);
    }

    return events;
  }

  function paintSeasonMeadowDetails(sctx, season, timeOfDay, o, w, h) {
    const rng = makeRng(0x2d77b1);
    if (season === 'spring') {
      const cols = ['#f472b6', '#fde047', '#ffffff', '#c084fc'];
      for (let i = 0; i < 24; i += 1) {
        const fx = 16 + rng() * (w - 32);
        const fy = o.towerBaseY + 26 + rng() * Math.max(40, h - o.towerBaseY - 40);
        if (Math.abs(fx - o.towerCenterX) < 34) continue;
        sctx.fillStyle = cols[i % cols.length];
        sctx.beginPath();
        sctx.arc(fx, fy, 2.4, 0, TAU);
        sctx.fill();
      }
    } else if (season === 'autumn') {
      const cols = ['#ea580c', '#f59e0b', '#b91c1c', '#d97706'];
      for (let i = 0; i < 28; i += 1) {
        const lx = 12 + rng() * (w - 24);
        const ly = o.towerBaseY + 22 + rng() * Math.max(40, h - o.towerBaseY - 36);
        sctx.fillStyle = cols[i % cols.length];
        sctx.globalAlpha = timeOfDay === 'night' ? 0.45 : 0.78;
        sctx.beginPath();
        sctx.ellipse(lx, ly, 3.6, 1.8, rng() * Math.PI, 0, TAU);
        sctx.fill();
      }
      sctx.globalAlpha = 1;
    } else if (season === 'winter') {
      // Dezenter weisser Winter-Glanz auf der Huegelkuppe
      const g = sctx.createLinearGradient(0, o.towerBaseY, 0, h);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
      g.addColorStop(1, 'rgba(226, 232, 240, 0.08)');
      sctx.fillStyle = g;
      sctx.fillRect(0, o.towerBaseY, w, h - o.towerBaseY);
    }
  }

  function drawStar(ctx, cx, cy, outerR, innerR, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * TAU - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawPumpkins(ctx, points, time) {
    const flk = 0.85 + 0.15 * Math.sin(time * 9.3);
    for (const [x, y, s] of points) {
      const halo = ctx.createRadialGradient(x, y, 2, x, y, 20 * s);
      halo.addColorStop(0, `rgba(253, 224, 71, ${(0.42 * flk).toFixed(2)})`);
      halo.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, 20 * s, 0, TAU);
      ctx.fill();

      ctx.fillStyle = '#15803d';
      ctx.fillRect(x - 1.5 * s, y - 10 * s, 3 * s, 4 * s);
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(x, y, 9.5 * s, 7.6 * s, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(x - 5 * s, y - 3 * s);
      ctx.lineTo(x - 2.5 * s, y - 0.5 * s);
      ctx.lineTo(x - 5.5 * s, y - 0.5 * s);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 5 * s, y - 3 * s);
      ctx.lineTo(x + 2.5 * s, y - 0.5 * s);
      ctx.lineTo(x + 5.5 * s, y - 0.5 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(x - 4 * s, y + 2 * s, 8 * s, 2 * s);
    }
  }

  function drawBunting(ctx, x1, y1, x2, y2, sag, count) {
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + sag, x2, y2);
    ctx.stroke();
    for (let i = 1; i < count; i += 1) {
      const t = i / count;
      const omt = 1 - t;
      const bx = omt * omt * x1 + 2 * omt * t * ((x1 + x2) * 0.5) + t * t * x2;
      const by = omt * omt * y1 + 2 * omt * t * ((y1 + y2) * 0.5 + sag) + t * t * y2;
      ctx.fillStyle = FESTIVE_COLORS[i % FESTIVE_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(bx - 5, by);
      ctx.lineTo(bx + 5, by);
      ctx.lineTo(bx, by + 11);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawAdventWreath(ctx, cx, cy, scale, time) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 12, 0, 0, TAU);
    ctx.stroke();
    for (const lx of [-11, -4, 4, 11]) {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx - 2, -16, 4, 10);
      const flk = Math.sin(time * 8 + lx) * 0.8;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(lx + flk * 0.4, -18.5, 2, 3.6, 0, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(0, 12, 3.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawBat(ctx, bx, by, flap, scale, isNight) {
    const s = scale;
    ctx.save();
    ctx.translate(bx, by);
    ctx.fillStyle = isNight ? '#334155' : '#0f172a';
    ctx.strokeStyle = isNight ? '#cbd5e1' : '#0f172a';
    ctx.lineWidth = isNight ? 1.6 : 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.4 * s, 2.4 * s, 0, 0, TAU);
    ctx.fill();
    if (isNight) ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2.5 * s, 0);
    ctx.quadraticCurveTo(-6.5 * s, (-4 - flap) * s, -12 * s, flap * 0.45 * s);
    ctx.moveTo(2.5 * s, 0);
    ctx.quadraticCurveTo(6.5 * s, (-4 - flap) * s, 12 * s, flap * 0.45 * s);
    ctx.stroke();
    if (isNight) {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-1.2 * s, -0.6 * s, 1.0 * s, 0, TAU);
      ctx.arc(1.2 * s, -0.6 * s, 1.0 * s, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawOutsideSkyHoliday(ctx, state, w, h, o) {
    if (state.holiday === 'christmas') {
      const sx = o.towerCenterX;
      const sy = Math.max(76, o.spireTipY - 40);
      const pulse = 0.85 + 0.15 * Math.sin(state.time * 3.4) + state.festiveBurst * 0.4;
      const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 34 * pulse);
      g.addColorStop(0, 'rgba(255, 251, 235, 0.92)');
      g.addColorStop(0.45, 'rgba(253, 224, 71, 0.42)');
      g.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, 34 * pulse, 0, TAU);
      ctx.fill();
      drawStar(ctx, sx, sy, 12 * pulse, 5 * pulse, '#fef08a');
    }

    if (state.holiday === 'halloween') {
      const isNight = state.timeOfDay === 'night';
      for (const bat of bats) {
        const bx = o.towerCenterX + Math.cos(bat.angle) * bat.r * w;
        const by = o.eavesY + bat.yOff * h + Math.sin(bat.angle * 2) * 14;
        const flap = Math.sin(bat.wing) * 5;
        drawBat(ctx, bx, by, flap, 1.0, isNight);
      }
    }
  }

  function drawStringLights(ctx, x1, y1, x2, y2, count, time, burst = 0) {
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    for (let i = 0; i <= count; i += 1) {
      const t = i / count;
      const lx = x1 + (x2 - x1) * t;
      const ly = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 5;
      const tw = 0.65 + 0.35 * Math.sin(time * 4 + i * 1.1) + burst * 0.3;
      const col = i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#fb923c' : '#f87171';
      ctx.fillStyle = col;
      ctx.globalAlpha = Math.min(1, tw);
      ctx.beginPath();
      ctx.arc(lx, ly, 2.6 + burst * 1.2, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawOutsideForegroundHoliday(ctx, state, w, h, o, particleScale = 1) {
    const pScale = Math.max(0.5, Math.min(1, Number(particleScale) || 1));

    // 1. Jahreszeiten-Partikel
    if (state.season === 'spring') {
      const n = Math.round(petals.length * pScale);
      ctx.save();
      for (let i = 0; i < n; i += 1) {
        const p = petals[i];
        ctx.save();
        ctx.translate(p.x * w, p.y * h);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.7, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    } else if (state.season === 'summer' && (state.timeOfDay === 'evening' || state.timeOfDay === 'night')) {
      ctx.save();
      for (const f of fireflies) {
        const a = Math.max(0, Math.sin(f.phase)) * 0.9;
        if (a < 0.08) continue;
        const g = ctx.createRadialGradient(f.x * w, f.y * h, 0.5, f.x * w, f.y * h, 9);
        g.addColorStop(0, `rgba(254, 240, 138, ${a.toFixed(2)})`);
        g.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, 9, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    } else if (state.season === 'autumn') {
      const n = Math.round(autumnLeaves.length * pScale);
      ctx.save();
      for (let i = 0; i < n; i += 1) {
        const lf = autumnLeaves[i];
        ctx.save();
        ctx.translate(lf.x * w, lf.y * h);
        ctx.rotate(lf.rot);
        ctx.fillStyle = lf.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.4, 2.2, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 2. Feiertags-Deko aussen
    if (state.holiday === 'christmas') {
      const tb = getChristmasTreeBounds(o);
      if (tb) {
        // Baumstamm + 3 Tannen-Etagen
        ctx.fillStyle = '#5c3416';
        ctx.fillRect(tb.x - 4, tb.baseY - 10, 8, 12);
        for (let tier = 0; tier < 3; tier += 1) {
          const yBot = tb.baseY - 8 - tier * 15;
          const halfW = 24 - tier * 5.5;
          ctx.fillStyle = tier % 2 === 0 ? '#14532d' : '#166534';
          ctx.beginPath();
          ctx.moveTo(tb.x, yBot - 24);
          ctx.lineTo(tb.x - halfW, yBot);
          ctx.lineTo(tb.x + halfW, yBot);
          ctx.closePath();
          ctx.fill();
        }
        // Kugeln & Lichter
        const ornaments = [
          [-9, -15, '#ef4444'],
          [8, -16, '#fde047'],
          [0, -24, '#38bdf8'],
          [-7, -31, '#f472b6'],
          [7, -33, '#fde047'],
          [0, -42, '#ef4444'],
        ];
        for (let i = 0; i < ornaments.length; i += 1) {
          const [ox, oy, col] = ornaments[i];
          const tw = 3 + Math.sin(state.time * 5 + i) * 0.7 + state.festiveBurst * 1.4;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(tb.x + ox, tb.baseY + oy, tw, 0, TAU);
          ctx.fill();
        }
        drawStar(ctx, tb.x, tb.baseY - 62, 7 + state.festiveBurst * 3, 3, '#fde047');
      }
      drawStringLights(ctx, o.nave.x, o.nave.y + 4, o.nave.x + o.nave.w, o.nave.y + 4, 8, state.time, state.festiveBurst);
      drawStringLights(ctx, o.towerLeft, o.belfryBottomY + 4, o.towerRight, o.belfryBottomY + 4, 6, state.time, state.festiveBurst);
    }

    if (state.holiday === 'easter') {
      for (const egg of easterEggs) {
        const ex = o.towerCenterX + egg.dx * w;
        const ey = o.towerBaseY + egg.dy * w * 0.5 - Math.sin(egg.hop * Math.PI) * 18;
        ctx.fillStyle = egg.c1;
        ctx.strokeStyle = 'rgba(15,23,42,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 6.5, 8.8, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = egg.c2;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex - 5, ey);
        ctx.lineTo(ex + 5, ey);
        ctx.stroke();
      }
      // Kleiner Osterhase neben dem Weg
      const rx = o.towerCenterX + 34;
      const ry = o.towerBaseY + 34;
      ctx.fillStyle = '#e7d5c0';
      ctx.beginPath();
      ctx.ellipse(rx, ry, 7, 6, 0, 0, TAU);
      ctx.arc(rx + 2, ry - 8, 5, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rx, ry - 15, 2, 5.5, -0.2, 0, TAU);
      ctx.ellipse(rx + 4, ry - 15, 2, 5.5, 0.2, 0, TAU);
      ctx.fill();
      // Osterkranz ueber dem Portal
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(o.portal.x + o.portal.w * 0.5, o.portal.y - 6, 7.5, 0, TAU);
      ctx.stroke();
    }

    if (state.holiday === 'halloween') {
      drawPumpkins(
        ctx,
        [
          [o.portal.x - 10, o.towerBaseY + 2, 1.0],
          [o.portal.x + o.portal.w + 10, o.towerBaseY + 2, 0.92],
        ],
        state.time
      );
    }

    if (state.holiday === 'martin') {
      const lanterns = [
        [w * 0.14, o.towerBaseY + 12, '#ef4444'],
        [w * 0.26, o.towerBaseY + 12, '#facc15'],
        [o.portal.x - 12, o.towerBaseY + 4, '#38bdf8'],
        [o.portal.x + o.portal.w + 12, o.towerBaseY + 4, '#a855f7'],
        [w * 0.72, o.towerBaseY + 12, '#fb923c'],
        [w * 0.85, o.towerBaseY + 12, '#4ade80'],
      ];
      for (const [lx, ly, col] of lanterns) {
        const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, 22);
        g.addColorStop(0, 'rgba(254, 240, 138, 0.62)');
        g.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, 22, 0, TAU);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(lx, ly, 7, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    if (state.holiday === 'carnival') {
      drawBunting(ctx, 18, o.eavesY + 34, o.towerLeft, o.eavesY + 14, 18, 5);
      drawBunting(ctx, o.towerRight, o.belfryBottomY, o.nave.x + o.nave.w, o.nave.y + 4, 16, 6);
    }

    if (state.holiday === 'advent') {
      drawAdventWreath(ctx, o.portal.x + o.portal.w * 0.5, o.portal.y - 10, 0.65, state.time);
      // Kleiner Nikolausstiefel rechts neben dem Portal
      const bx = o.portal.x + o.portal.w + 8;
      const by = o.towerBaseY - 12;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(bx, by, 7, 11);
      ctx.fillRect(bx, by + 8, 12, 5);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx - 1, by - 2, 9, 3.5);
    }

    if (state.holiday === 'birthday') {
      drawBunting(ctx, o.towerLeft - 8, o.belfryBottomY + 4, o.nave.x + o.nave.w + 6, o.nave.y + 6, 18, 8);
      for (const b of balloons) {
        if (!b.active) continue;
        const bx = b.x * w;
        const by = b.y * h;
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx, by + 13);
        ctx.quadraticCurveTo(bx + Math.sin(b.phase) * 5, by + 24, bx, by + 32);
        ctx.stroke();
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(bx, by, 10, 12.5, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.ellipse(bx - 3.5, by - 4, 2.5, 4, -0.3, 0, TAU);
        ctx.fill();
      }
    }

    // 3. Feuerwerk ueber den Wolken (immer klar sichtbar, auch bei Bewolkung)
    if (state.holiday === 'newyear' || fireworkSparks.length > 0 || fireworkRockets.length > 0) {
      ctx.save();
      for (const rk of fireworkRockets) {
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(rk.x * w, rk.y * h, 3.2, 0, TAU);
        ctx.fill();
      }
      for (const sp of fireworkSparks) {
        const t = sp.age / sp.maxAge;
        const px = sp.x * w;
        const py = sp.y * h;
        const r = sp.r * (1 - t * 0.35);
        ctx.globalAlpha = Math.max(0, 1 - t);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(px, py, r * 0.42, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Konfetti-Pool (Karneval / geplatzte Ballons)
    if (confetti.length > 0) {
      ctx.save();
      for (const c of confetti) {
        const t = c.age / c.maxAge;
        ctx.globalAlpha = Math.max(0, 1 - t);
        ctx.save();
        ctx.translate(c.x * w, c.y * h);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-3.5, -2, 7, 4);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  function drawInsideWindowFestive(ctx, state, arch) {
    const { winX, winTop, winW, winH } = arch;
    const isNight = state.timeOfDay === 'night';

    if (state.season === 'spring') {
      // Zarte Bluetenpunkte am Huegelrand + treibende rosa Bluetenblaetter
      ctx.save();
      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? '#f9a8d4' : '#fde047';
        ctx.beginPath();
        ctx.arc(winX + winW * (0.14 + i * 0.14), winTop + winH * (0.86 + (i % 2) * 0.04), 3.4, 0, TAU);
        ctx.fill();
      }
      for (let i = 0; i < 14; i += 1) {
        const p = petals[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(winX + p.x * winW, winTop + p.y * winH, p.r, p.r * 0.65, p.rot, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    } else if (state.season === 'autumn') {
      ctx.save();
      for (let i = 0; i < 12; i += 1) {
        const lf = autumnLeaves[i];
        ctx.fillStyle = lf.color;
        ctx.beginPath();
        ctx.ellipse(winX + lf.x * winW, winTop + lf.y * winH, 3.8, 2, lf.rot, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    } else if (state.season === 'summer') {
      ctx.save();
      if (state.timeOfDay === 'evening' || isNight) {
        for (let i = 0; i < 8; i += 1) {
          const f = fireflies[i];
          const a = Math.max(0, Math.sin(f.phase)) * 0.85;
          if (a < 0.1) continue;
          ctx.fillStyle = `rgba(254, 240, 138, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(winX + f.x * winW, winTop + f.y * winH * 0.8, 2.4, 0, TAU);
          ctx.fill();
        }
      } else {
        // Tagsueber 2 sanft flatternde kleine Sommerschmetterlinge + warme Sonnenpunkte
        const bCols = ['#fde047', '#38bdf8'];
        for (let i = 0; i < 2; i += 1) {
          const bx = winX + winW * (0.28 + i * 0.42) + Math.sin(state.time * 1.6 + i * 2) * 18;
          const by = winTop + winH * (0.34 + i * 0.18) + Math.cos(state.time * 2.2 + i) * 10;
          const wf = 3 + Math.abs(Math.sin(state.time * 8 + i)) * 3.5;
          ctx.fillStyle = bCols[i];
          ctx.beginPath();
          ctx.ellipse(bx - 3.5, by, wf * 0.7, 3.2, -0.3, 0, TAU);
          ctx.ellipse(bx + 3.5, by, wf * 0.7, 3.2, 0.3, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
        for (let i = 0; i < 5; i += 1) {
          const f = fireflies[i];
          ctx.beginPath();
          ctx.arc(winX + f.x * winW, winTop + winH * (0.2 + (i % 3) * 0.16), 2.5, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    } else if (state.season === 'winter') {
      // Feine treibende Winter-Flocken + Schneekissen auf der unteren Fensterbank
      ctx.save();
      ctx.fillStyle = isNight ? 'rgba(226, 232, 240, 0.85)' : 'rgba(255, 255, 255, 0.92)';
      for (let i = 0; i < 16; i += 1) {
        const p = petals[i];
        ctx.beginPath();
        ctx.arc(winX + p.x * winW, winTop + p.y * winH, 2.2 + (i % 3) * 1.1, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = isNight ? '#cbd5e1' : '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(winX + winW * 0.5, winTop + winH - 2, winW * 0.52, 10, 0, Math.PI, TAU);
      ctx.fill();
      ctx.restore();
    }

    if (state.holiday === 'halloween') {
      for (let i = 0; i < 3; i += 1) {
        const bat = bats[i];
        const bx = winX + winW * (0.25 + i * 0.25) + Math.cos(bat.angle) * 28;
        const by = winTop + winH * (0.24 + (i % 2) * 0.14) + Math.sin(bat.angle * 1.8) * 12;
        const flap = Math.sin(bat.wing) * 5;
        drawBat(ctx, bx, by, flap, 0.9, isNight);
      }
    }

    if (state.holiday === 'newyear') {
      ctx.save();
      for (const sp of fireworkSparks) {
        const t = sp.age / sp.maxAge;
        ctx.globalAlpha = Math.max(0, 1 - t);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(winX + sp.x * winW, winTop + sp.y * winH * 0.85, sp.r * 0.9, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawInsideChamberBackdrop(ctx, state, layout, arch) {
    const h = state.holiday;
    if (!h || h === 'none') return;

    if (h === 'christmas') {
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(arch.winX + 6, layout.beam1Y + 4);
      ctx.quadraticCurveTo(layout.archCenterX, layout.beam1Y + 22, arch.winX + arch.winW - 6, layout.beam1Y + 4);
      ctx.stroke();
      drawStringLights(ctx, arch.winX + 10, layout.beam1Y + 6, arch.winX + arch.winW - 10, layout.beam1Y + 6, 9, state.time, state.festiveBurst);
      drawStar(ctx, layout.clockX, layout.clockY - layout.clockR - 14, 9, 4, '#fde047');
    } else if (h === 'easter') {
      const xs = [arch.winX + 34, layout.archCenterX, arch.winX + arch.winW - 34];
      const cols = [['#f472b6', '#fde047'], ['#38bdf8', '#ffffff'], ['#a3e635', '#f97316']];
      xs.forEach((ex, i) => {
        ctx.fillStyle = cols[i][0];
        ctx.beginPath();
        ctx.ellipse(ex, arch.winBottom - 10, 8, 11, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = cols[i][1];
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ex - 7, arch.winBottom - 10);
        ctx.lineTo(ex + 7, arch.winBottom - 10);
        ctx.stroke();
      });
    } else if (h === 'halloween') {
      drawPumpkins(
        ctx,
        [
          [arch.winX + 32, arch.winBottom - 8, 1.1],
          [arch.winX + arch.winW - 32, arch.winBottom - 8, 1.0],
        ],
        state.time
      );
    } else if (h === 'martin') {
      const ls = [
        [arch.winX + 44, layout.beam1Y + 34, '#ef4444'],
        [layout.archCenterX, layout.beam1Y + 42, '#facc15'],
        [arch.winX + arch.winW - 44, layout.beam1Y + 34, '#38bdf8'],
      ];
      for (const [lx, ly, col] of ls) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(lx, layout.beam1Y);
        ctx.lineTo(lx, ly - 9);
        ctx.stroke();
        const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, 24);
        g.addColorStop(0, 'rgba(254, 240, 138, 0.56)');
        g.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, 24, 0, TAU);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(lx, ly, 10, 0, TAU);
        ctx.fill();
      }
    } else if (h === 'carnival') {
      drawBunting(ctx, arch.winX + 6, arch.winTop + 44, arch.winX + arch.winW - 6, arch.winTop + 44, 18, 8);
    } else if (h === 'advent') {
      drawAdventWreath(ctx, layout.archCenterX, layout.beam1Y + 8, 0.85, state.time);
      const bx = arch.winX + arch.winW - 42;
      const by = arch.winBottom - 20;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(bx, by, 12, 16);
      ctx.fillRect(bx, by + 10, 19, 8);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx - 2, by - 3, 16, 5);
    } else if (h === 'birthday') {
      drawBunting(ctx, arch.winX + 6, layout.beam1Y - 8, arch.winX + arch.winW - 6, layout.beam1Y - 8, 22, 8);
    }
  }

  function drawInsideChamberForeground(ctx, state, layout) {
    if (state.holiday === 'birthday') {
      for (let i = 0; i < 4; i += 1) {
        const b = balloons[i];
        if (!b.active) continue;
        const bx = b.x * layout.w;
        const by = b.y * layout.h;
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.68)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx, by + 13);
        ctx.quadraticCurveTo(bx + Math.sin(b.phase) * 5, by + 24, bx, by + 32);
        ctx.stroke();
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(bx, by, 10, 12.5, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.36)';
        ctx.beginPath();
        ctx.ellipse(bx - 3.5, by - 4, 2.5, 4, -0.3, 0, TAU);
        ctx.fill();
      }
    }

    if (confetti.length > 0) {
      ctx.save();
      for (const c of confetti) {
        const t = c.age / c.maxAge;
        ctx.globalAlpha = Math.max(0, 1 - t);
        ctx.save();
        ctx.translate(c.x * layout.w, c.y * layout.h);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-3.5, -2, 7, 4);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  function drawInsideChamberHoliday(ctx, state, layout, arch) {
    drawInsideChamberBackdrop(ctx, state, layout, arch);
    drawInsideChamberForeground(ctx, state, layout);
  }

  return {
    step,
    spawnFirework,
    spawnConfettiBurst,
    tryPopBalloon,
    tryTapEasterEgg,
    getChristmasTreeBounds,
    paintSeasonMeadowDetails,
    drawOutsideSkyHoliday,
    drawOutsideForegroundHoliday,
    drawInsideWindowFestive,
    drawInsideChamberBackdrop,
    drawInsideChamberForeground,
    drawInsideChamberHoliday,
  };
}
