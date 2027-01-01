/**
 * Glockenstuben-Spiel: plastische Kirchturm-Grafik (Canvas 2D), 3 Bronze-Glocken
 * mit echter Pendel- und Klöppelphysik, bewegliche Schallluken, Tageszeit-Himmel,
 * Laterne, anklickbare Turmuhr, fliegende Vögel, 3 geflochtene Läuteseile mit
 * roten Quasten sowie Sakristei-Schaltkasten (komplett lesefrei, 0 Emojis, offline).
 */
import {
  BELLS,
  BELL_MAP,
  createBellState,
  bellAction,
  stepBellState,
} from './bell-logic.js';
import { createBellSound } from './bell-sound.js';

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
  const ctx = canvas.getContext('2d');
  const dock = root.querySelector('#bell-dock');
  const closeBtn = root.querySelector('#bell-close');
  const timeBtn = root.querySelector('#bell-time');
  const lampBtn = root.querySelector('#bell-lamp');
  const louversBtn = root.querySelector('#bell-louvers');
  const muteBtn = root.querySelector('#bell-mute');
  const muteOn = root.querySelector('#bell-mute-on');
  const muteOff = root.querySelector('#bell-mute-off');

  const sound = createBellSound();
  const state = createBellState(loadPrefs());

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
  let dockRendered = false;
  let activeDrag = null;
  let introWiggleTime = 0;

  const motorButtons = {};
  let pealBtn = null;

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
    muteOn.classList.toggle('hidden', muted);
    muteOff.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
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
    };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    computeLayout();
    staticLayerKey = '';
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

    // Sanft ziehende Wolken
    const drift = (state.time * 9) % (archW + 140);
    const drawCloud = (cx, cy, s) => {
      ctx.fillStyle = pal.cloudColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 * s, 0, TAU);
      ctx.arc(cx + 15 * s, cy - 6 * s, 17 * s, 0, TAU);
      ctx.arc(cx + 32 * s, cy, 13 * s, 0, TAU);
      ctx.fill();
    };
    drawCloud(archX - 60 + ((drift) % (archW + 140)), archY + archH * 0.24, 1.0);
    drawCloud(archX - 80 + ((drift + archW * 0.52) % (archW + 160)), archY + archH * 0.40, 0.82);

    // Fliegende Turmvögel / Tauben
    for (const b of state.birds) {
      const bx = archX + b.x * archW;
      const by = archY + b.y * archH;
      const flap = Math.sin(b.wingPhase) * 7 * b.scale;
      ctx.strokeStyle = state.timeOfDay === 'night' ? '#cbd5e1' : '#1e293b';
      ctx.lineWidth = 2.2 * b.scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 11 * b.scale, by + flap * 0.5);
      ctx.quadraticCurveTo(bx - 4 * b.scale, by - 5 * b.scale - flap * 0.6, bx, by);
      ctx.quadraticCurveTo(bx + 4 * b.scale, by - 5 * b.scale - flap * 0.6, bx + 11 * b.scale, by + flap * 0.5);
      ctx.stroke();
    }

    // Ferne Hügel / Dächer am unteren Fensterrand
    ctx.fillStyle = state.timeOfDay === 'night' ? '#101827' : state.timeOfDay === 'evening' ? '#4a2b3f' : '#557b65';
    ctx.beginPath();
    ctx.moveTo(archX, archY + archH);
    ctx.quadraticCurveTo(archX + archW * 0.22, archY + archH * 0.72, archX + archW * 0.48, archY + archH * 0.84);
    ctx.quadraticCurveTo(archX + archW * 0.76, archY + archH * 0.68, archX + archW, archY + archH * 0.80);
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

    const { w, h, archCenterX, archW, archLeft, floorY } = layout;
    const arch = getArchBounds();

    // Grundwand aus warmem Naturstein
    const wallGrad = sctx.createLinearGradient(0, 0, w, h);
    wallGrad.addColorStop(0, '#5a4e43');
    wallGrad.addColorStop(0.45, '#6e6053');
    wallGrad.addColorStop(1, '#433931');
    sctx.fillStyle = wallGrad;
    sctx.fillRect(0, 0, w, h);

    // Alle Quaderfugen in einem einzigen Pfad auf den Offscreen-Cache zeichnen
    sctx.strokeStyle = 'rgba(28, 22, 18, 0.25)';
    sctx.lineWidth = 1;
    const rowH = 34;
    sctx.beginPath();
    for (let r = 0; r * rowH < floorY; r += 1) {
      const y = r * rowH;
      sctx.moveTo(0, y);
      sctx.lineTo(w, y);
      const offset = (r % 2) * 28;
      for (let x = offset; x < w; x += 56) {
        sctx.moveTo(x, y);
        sctx.lineTo(x, y + rowH);
      }
    }
    sctx.stroke();

    // Spitzbogen-Fenster transparent aus der Wand stanzen
    sctx.save();
    sctx.globalCompositeOperation = 'destination-out';
    traceArchPath(sctx, arch);
    sctx.fill();
    sctx.restore();

    // Gemauerter Bogenrahmen
    sctx.save();
    traceArchPath(sctx, arch);
    sctx.lineWidth = 12;
    sctx.strokeStyle = '#3d332b';
    sctx.stroke();
    sctx.lineWidth = 6;
    sctx.strokeStyle = '#8b7a68';
    sctx.stroke();
    sctx.restore();

    // Fensterbank
    sctx.fillStyle = '#3f352d';
    roundRect(sctx, arch.winX - 10, arch.winBottom - 4, arch.winW + 20, 14, 4);
    sctx.fill();
    sctx.fillStyle = '#928170';
    sctx.fillRect(arch.winX - 8, arch.winBottom - 4, arch.winW + 16, 4);

    // Tageszeit-Tönung (nur auf der Wand, Himmel bleibt klar)
    sctx.save();
    sctx.globalCompositeOperation = 'source-atop';
    sctx.fillStyle = pal.wallTint;
    sctx.fillRect(0, 0, w, h);
    if (pal.ambientDark > 0) {
      sctx.fillStyle = `rgba(10, 18, 36, ${pal.ambientDark})`;
      sctx.fillRect(0, 0, w, h);
    }
    sctx.restore();

    // Holzboden der Glockenstube
    const floorGrad = sctx.createLinearGradient(0, floorY, 0, h);
    floorGrad.addColorStop(0, '#6e4727');
    floorGrad.addColorStop(0.25, '#59371c');
    floorGrad.addColorStop(1, '#331d0e');
    sctx.fillStyle = floorGrad;
    sctx.fillRect(0, floorY, w, h - floorY);
    sctx.fillStyle = '#946238';
    sctx.fillRect(0, floorY, w, 3);
    sctx.strokeStyle = 'rgba(20, 10, 4, 0.35)';
    sctx.lineWidth = 1.5;
    sctx.beginPath();
    for (let x = archLeft; x <= archLeft + archW; x += archW / 6) {
      sctx.moveTo(x, floorY);
      sctx.lineTo(x + (x - archCenterX) * 0.25, h);
    }
    sctx.stroke();

    // Statischer Eichen-Glockenstuhl (wird ebenfalls gecacht)
    drawTimberFrame(sctx);

    staticLayerKey = key;
    return staticLayer;
  }

  function drawSkyAndLouvers(pal) {
    const arch = getArchBounds();
    ctx.save();
    traceArchPath(ctx, arch);
    ctx.clip();
    drawSky(pal, arch.winX, arch.winTop, arch.winW, arch.winH);
    drawLouvers(arch.winX, arch.winTop + arch.winH * 0.28, arch.winW, arch.winH * 0.72);
    ctx.restore();
  }

  function drawClock() {
    const { clockX, clockY, clockR } = layout;
    const flash = state.clock.flash;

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

    // Zeiger
    const minuteFrac = state.clock.quarter / 4;
    const minAngle = minuteFrac * TAU - Math.PI / 2;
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
  }

  function drawLamp() {
    const { lampX, lampY, h } = layout;
    const on = state.lampOn;
    const sway = Math.sin(state.time * 0.85) * 2.2;
    const bx = lampX + sway;

    // Kette
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(lampX, 0);
    ctx.lineTo(bx, lampY - 12);
    ctx.stroke();

    if (on) {
      const cone = ctx.createRadialGradient(bx, lampY + 4, 6, bx, lampY + h * 0.20, h * 0.48);
      cone.addColorStop(0, 'rgba(255, 226, 130, 0.46)');
      cone.addColorStop(0.42, 'rgba(255, 198, 92, 0.17)');
      cone.addColorStop(1, 'rgba(255, 190, 80, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.arc(bx, lampY + 4, h * 0.48, 0, TAU);
      ctx.fill();
    }

    // Laternen-Gehäuse
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(bx - 10, lampY - 6);
    ctx.lineTo(bx, lampY - 16);
    ctx.lineTo(bx + 10, lampY - 6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = on ? '#fde68a' : '#64748b';
    roundRect(ctx, bx - 7, lampY - 6, 14, 16, 3);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (on) {
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(bx, lampY + 2, 3.8, 0, TAU);
      ctx.fill();
    }
  }

  function drawTimberFrame(target) {
    const { archLeft, archW, beam1Y, beam2Y, floorY, bellScale } = layout;
    const beamH = 16 * bellScale;
    const postW = 18 * bellScale;
    const leftPostX = archLeft + archW * 0.04;
    const rightPostX = archLeft + archW * 0.96 - postW;

    const drawBeam = (y) => {
      const woodGrad = target.createLinearGradient(0, y - beamH, 0, y + beamH);
      woodGrad.addColorStop(0, '#8f5d32');
      woodGrad.addColorStop(0.5, '#6e431f');
      woodGrad.addColorStop(1, '#432610');
      target.fillStyle = woodGrad;
      roundRect(target, leftPostX - 8, y - 7, rightPostX + postW - leftPostX + 16, beamH, 4);
      target.fill();
      target.strokeStyle = 'rgba(26, 14, 6, 0.55)';
      target.lineWidth = 1.5;
      target.stroke();
    };

    // Seitliche senkrechte Ständer
    target.fillStyle = '#5c381a';
    roundRect(target, leftPostX, beam1Y - 18, postW, floorY - (beam1Y - 18), 4);
    target.fill();
    roundRect(target, rightPostX, beam1Y - 18, postW, floorY - (beam1Y - 18), 4);
    target.fill();

    // Schräge Streben unter den Querbalken
    target.strokeStyle = '#683f1d';
    target.lineWidth = 9 * bellScale;
    target.lineCap = 'butt';
    target.beginPath();
    target.moveTo(leftPostX + postW * 0.5, beam1Y + 56 * bellScale);
    target.lineTo(leftPostX + 52 * bellScale, beam1Y + 4);
    target.moveTo(rightPostX + postW * 0.5, beam1Y + 56 * bellScale);
    target.lineTo(rightPostX - 38 * bellScale, beam1Y + 4);
    target.moveTo(leftPostX + postW * 0.5, beam2Y + 62 * bellScale);
    target.lineTo(leftPostX + 56 * bellScale, beam2Y + 4);
    target.moveTo(rightPostX + postW * 0.5, beam2Y + 62 * bellScale);
    target.lineTo(rightPostX - 42 * bellScale, beam2Y + 4);
    target.stroke();

    // Beide Etagen-Querbalken
    drawBeam(beam1Y);
    drawBeam(beam2Y);

    // Eisenbänder & Nieten an allen 4 Knotenpunkten
    for (const by of [beam1Y, beam2Y]) {
      for (const bx of [leftPostX + 1, rightPostX + 1]) {
        target.fillStyle = '#334155';
        target.fillRect(bx, by - 8, postW - 2, beamH + 2);
        target.fillStyle = '#94a3b8';
        target.beginPath();
        target.arc(bx + 5, by, 1.7, 0, TAU);
        target.arc(bx + postW - 6, by, 1.7, 0, TAU);
        target.fill();
      }
    }
  }

  function drawSingleBell(bLayout) {
    const bell = state.bells[bLayout.id];
    const { px, py, bellH, bellW, wheelR } = bLayout;

    // Lager-Bock über dem Hauptbalken
    ctx.fillStyle = '#4f3016';
    roundRect(ctx, px - 10, py - 18, 20, 26, 4);
    ctx.fill();
    ctx.strokeStyle = '#1f1207';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(px, py);

    // Drehbares Holz-Speichenrad (hinter dem Joch)
    ctx.save();
    ctx.rotate(bell.wheelAngle);
    ctx.strokeStyle = '#7f4f24';
    ctx.lineWidth = 6 * layout.bellScale;
    ctx.beginPath();
    ctx.arc(0, 0, wheelR, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#3c210b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, wheelR + 3 * layout.bellScale, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#935d2d';
    ctx.lineWidth = 3 * layout.bellScale;
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * TAU;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * wheelR, Math.sin(a) * wheelR);
      ctx.stroke();
    }
    ctx.restore();

    // Glocke & Joch um die Drehachse schwingen
    ctx.rotate(bell.angle);

    // Massives Holzjoch
    const yokeW = bellW * 0.78;
    const yokeH = 16 * layout.bellScale;
    ctx.fillStyle = '#6c3e19';
    roundRect(ctx, -yokeW / 2, -yokeH / 2, yokeW, yokeH, 5);
    ctx.fill();
    ctx.strokeStyle = '#2d1808';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Eisenbeschlag am Joch
    ctx.fillStyle = '#334155';
    ctx.fillRect(-yokeW * 0.28, -yokeH / 2, 5, yokeH);
    ctx.fillRect(yokeW * 0.28 - 5, -yokeH / 2, 5, yokeH);

    // Eisen-Klöppel (schwingt relativ zur Glocke mit!)
    ctx.save();
    ctx.translate(0, 8);
    ctx.rotate(bell.clapperAngle);
    const clapperLen = bellH * 0.88;
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = Math.max(3, 4.8 * bLayout.size * layout.bellScale);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, clapperLen);
    ctx.stroke();
    // Klöppel-Kugel
    const ballR = Math.max(5.5, 9 * bLayout.size * layout.bellScale);
    const cg = ctx.createRadialGradient(-ballR * 0.3, clapperLen - ballR * 0.3, 1, 0, clapperLen, ballR);
    cg.addColorStop(0, '#a1a1aa');
    cg.addColorStop(0.55, '#3f3f46');
    cg.addColorStop(1, '#18181b');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, clapperLen, ballR, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Geschwungene Bronze-Glocken-Silhouette
    const topY = yokeH * 0.42;
    const lipY = topY + bellH * 0.80;
    const hwTop = bellW * 0.22;
    const hwMid = bellW * 0.34;
    const hwLip = bellW * 0.50;

    // Glanz verschiebt sich mit dem Schwungwinkel
    const glintShift = Math.sin(bell.angle) * 0.14;
    const bronze = ctx.createLinearGradient(-hwLip, 0, hwLip, 0);
    bronze.addColorStop(0, '#5a3811');
    bronze.addColorStop(Math.max(0.08, 0.26 + glintShift), '#d69e3d');
    bronze.addColorStop(Math.max(0.18, 0.40 + glintShift), '#fae09a');
    bronze.addColorStop(0.68, '#b57b24');
    bronze.addColorStop(1, '#4b2d0d');

    ctx.beginPath();
    ctx.moveTo(-hwTop, topY);
    ctx.bezierCurveTo(-hwMid, topY + bellH * 0.24, -hwMid * 1.05, topY + bellH * 0.55, -hwLip, lipY);
    ctx.quadraticCurveTo(0, lipY + bellH * 0.08, hwLip, lipY);
    ctx.bezierCurveTo(hwMid * 1.05, topY + bellH * 0.55, hwMid, topY + bellH * 0.24, hwTop, topY);
    ctx.closePath();
    ctx.fillStyle = bronze;
    ctx.fill();
    ctx.strokeStyle = '#3b2409';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Zierrippen & Schlagring
    ctx.strokeStyle = 'rgba(255, 232, 165, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-hwMid * 0.84, topY + bellH * 0.22);
    ctx.lineTo(hwMid * 0.84, topY + bellH * 0.22);
    ctx.moveTo(-hwMid * 1.02, topY + bellH * 0.58);
    ctx.lineTo(hwMid * 1.02, topY + bellH * 0.58);
    ctx.stroke();

    // Glanz-Aufblitzen beim Anschlag
    if (bell.strikeFlash > 0.03) {
      ctx.fillStyle = `rgba(255, 241, 168, ${(bell.strikeFlash * 0.45).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(0, lipY - 4, hwLip * 0.85, 8, 0, 0, TAU);
      ctx.fill();
    }

    // Dunkle Öffnung unten (Tiefe)
    ctx.strokeStyle = 'rgba(30, 16, 4, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-hwLip + 3, lipY - 1);
    ctx.quadraticCurveTo(0, lipY + bellH * 0.08, hwLip - 3, lipY - 1);
    ctx.stroke();

    // Motor-Status-Punkt am Achslager
    ctx.restore();
    ctx.fillStyle = bell.motorOn ? '#fde047' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(px, py, 4.2 * layout.bellScale, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Äußerer Uhrschlag-Hammer an der großen Glocke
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
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-10, -bLayout.bellH * 0.34, 7.5 * layout.bellScale, 0, TAU);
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

      // Geflochtenes Hanfseil vom jeweiligen Holzrad nach unten zur Quaste
      const startX = bLayout.px + (bLayout.id === 'mid' ? -bLayout.wheelR * 0.72 : bLayout.id === 'small' ? bLayout.wheelR * 0.72 : 0);
      const midY = bLayout.ropeTopY + bLayout.wheelR + 22;
      ctx.strokeStyle = '#d6b47c';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(startX, bLayout.ropeTopY);
      ctx.quadraticCurveTo(bLayout.ropeX, midY, bLayout.ropeX, bottomY - 18);
      ctx.stroke();
      ctx.strokeStyle = '#9a7138';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(startX, bLayout.ropeTopY);
      ctx.quadraticCurveTo(bLayout.ropeX, midY, bLayout.ropeX, bottomY - 18);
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

      const qx = bLayout.ropeX;
      const qy = bottomY;
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(qx, qy + 3, 12.5, 22, 0, 0, TAU);
      ctx.fill();

      const qGrad = ctx.createLinearGradient(qx - 12, qy, qx + 12, qy);
      qGrad.addColorStop(0, '#991b1b');
      qGrad.addColorStop(0.45, '#ef4444');
      qGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = qGrad;
      ctx.beginPath();
      ctx.ellipse(qx, qy - 2, 12, 20.5, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#450a0a';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(qx - 9.5, qy - 9.5);
      ctx.lineTo(qx + 9.5, qy - 9.5);
      ctx.moveTo(qx - 9.5, qy + 5.5);
      ctx.lineTo(qx + 9.5, qy + 5.5);
      ctx.stroke();

      ctx.strokeStyle = '#c89e5a';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(qx, qy + 18);
      ctx.lineTo(qx, qy + 29);
      ctx.stroke();
    }
  }

  function draw() {
    if (!layout) return;
    const pal = SKY_PALETTES[state.timeOfDay] || SKY_PALETTES.day;
    drawSkyAndLouvers(pal);
    const layer = ensureStaticLayer(pal);
    ctx.drawImage(layer, 0, 0, width, height);
    drawClock();
    drawLamp();
    // Seile hinter den Glocken, Quasten griffbereit vorne
    drawRopes();
    drawSingleBell(layout.bells.mid);
    drawSingleBell(layout.bells.small);
    drawSingleBell(layout.bells.big);
    drawSoundRings();
    drawTassels();
  }

  function dispatchEvents(events) {
    for (const st of events.strikes) {
      const spec = BELL_MAP[st.bellId];
      if (!spec) continue;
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
    if (events.motorClicks.length > 0) {
      updateDockState();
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
    dispatchEvents(events);
    draw();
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

  function hitTest(pt) {
    if (!layout) return null;
    // 1. Turmuhr
    if (Math.hypot(pt.x - layout.clockX, pt.y - layout.clockY) <= layout.clockR + 14) {
      return { kind: 'clock' };
    }
    // 2. Seil-Quasten (großzügige Touch-Hitbox)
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
    if (bestRope && pt.y >= layout.beamY + 95 * layout.bellScale) {
      return { kind: 'rope', bellId: bestRope };
    }
    // 3. Glocken direkt antippen/wischen
    for (const spec of BELLS) {
      const b = layout.bells[spec.id];
      const cx = b.px;
      const cy = b.py + b.bellH * 0.45;
      if (Math.abs(pt.x - cx) <= b.bellW * 0.62 && Math.abs(pt.y - cy) <= b.bellH * 0.62) {
        return { kind: 'bell', bellId: spec.id };
      }
    }
    if (bestRope) return { kind: 'rope', bellId: bestRope };
    return null;
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (!open || activeDrag) return;
    sound.resume();
    const pt = toStagePoint(event);
    const hit = hitTest(pt);
    if (!hit) return;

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
    }
  });

  const endPointer = (event) => {
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    if (activeDrag.kind === 'rope' && !activeDrag.triggered) {
      // Einfaches kurzes Antippen einer Quaste läutet sie ebenfalls an
      bellAction(state, { type: 'pull', id: activeDrag.bellId, strength: 0.95 });
      diagnostics?.incrementStat('bell', 'actions');
      sound.playRopePull();
    }
    activeDrag = null;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  closeBtn.addEventListener('click', () => closeGame());
  timeBtn.addEventListener('click', () => {
    sound.resume();
    bellAction(state, { type: 'cycleTimeOfDay' });
    staticLayerKey = '';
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
    sound.setMuted(isMuted());
    sound.resume();
    sound.setLouvers(state.louversOpen);
    updateTopButtons();
    renderDock();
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
      timeOfDay: state.timeOfDay,
      lampOn: state.lampOn,
      louversOpen: state.louversOpen,
      fullPealActive: state.fullPealActive,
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
          }
        : null,
    }),
  };
}
