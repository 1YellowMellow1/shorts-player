/**
 * Waschmaschinen-Spiel: detaillierte Waschküchen-Grafik (Canvas), Trommel-Physik,
 * Flecken, bewegliche Waschmittelschublade, Spülgang, Dampf, Trommellicht,
 * 3 Maschinen-Looks, reine Vektor-Icons (ohne Emojis) und Browser-Ton.
 * Die Trommel rechnet in Einheiten des Trommelradius (Radius = 1).
 */
import {
  LAUNDRY,
  DETERGENTS,
  PROGRAMS,
  TEMPERATURES,
  THEMES,
  FILL_SHARE,
  RINSE_DRAIN_SHARE,
  createGame,
  act,
  tick,
} from './game-logic.js';
import { createWashSound } from './game-sound.js';

const TAU = Math.PI * 2;
const GRAVITY = 9;
const ITEM_RADIUS = 0.2;
const WALL = 1 - ITEM_RADIUS * 0.85;
const STICK_OMEGA = 6.5;
const SVG_NS = 'http://www.w3.org/2000/svg';
const PROGRAM_ORDER = Object.keys(PROGRAMS);
const THEME_ORDER = Object.keys(THEMES);
const itemById = Object.fromEntries(LAUNDRY.map((item) => [item.id, item]));
const detergentById = Object.fromEntries(DETERGENTS.map((d) => [d.id, d]));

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

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0.1, r), 0, TAU);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

function shadeHex(hex, amount) {
  const clean = String(hex || '#888888').replace('#', '');
  const n = parseInt(clean, 16);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) + amount);
  const g = clamp(((n >> 8) & 255) + amount);
  const b = clamp((n & 255) + amount);
  return `rgb(${r},${g},${b})`;
}

function mixRgb(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * k);
  const g = Math.round(a[1] + (b[1] - a[1]) * k);
  const bl = Math.round(a[2] + (b[2] - a[2]) * k);
  return [r, g, bl];
}

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

/** Reine Vektor-Symbole ohne Emojis oder Unicode-Glyphen. */
function makeSvgIcon(kind, className = 'game-icon-svg', color = '#ffffff') {
  const svg = svgEl('svg', { viewBox: '0 0 40 40', class: className, 'aria-hidden': 'true' });

  if (kind === 'next') {
    svgEl('path', {
      d: 'M9 20 H29 M22 12 L30 20 L22 28',
      fill: 'none',
      stroke: color,
      'stroke-width': 4.4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }, svg);
  } else if (kind === 'door') {
    svgEl('rect', { x: 6, y: 6, width: 28, height: 28, rx: 5, fill: 'rgba(255,255,255,0.2)', stroke: '#ffffff', 'stroke-width': 2.6 }, svg);
    svgEl('circle', { cx: 20, cy: 20, r: 9.2, fill: 'rgba(186,230,253,0.45)', stroke: '#e2e8f0', 'stroke-width': 2.8 }, svg);
    svgEl('path', { d: 'M15 20 H24 M21 16 L25 20 L21 24', fill: 'none', stroke: '#ffffff', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'play') {
    svgEl('path', { d: 'M13 8.5 L31 20 L13 31.5 Z', fill: color, stroke: color, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, svg);
  } else if (kind === 'sanft') {
    svgEl('ellipse', { cx: 19, cy: 22, rx: 10.5, ry: 7.5, fill: '#22c55e', stroke: '#dcfce7', 'stroke-width': 1.8 }, svg);
    svgEl('path', { d: 'M13 21 Q19 15 25 21 M19 15 V26', fill: 'none', stroke: '#15803d', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 31, cy: 21, r: 4.2, fill: '#4ade80' }, svg);
    svgEl('circle', { cx: 32.4, cy: 20, r: 1, fill: '#0f172a' }, svg);
    svgEl('ellipse', { cx: 13.5, cy: 29.5, rx: 2.8, ry: 2.1, fill: '#4ade80' }, svg);
    svgEl('ellipse', { cx: 24.5, cy: 29.5, rx: 2.8, ry: 2.1, fill: '#4ade80' }, svg);
    svgEl('path', { d: 'M8.5 23 L5 24.5', fill: 'none', stroke: '#4ade80', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'normal') {
    svgEl('path', {
      d: 'M13.5 8 L6 13.5 L9.5 20.5 L12.5 18.5 V32 H27.5 V18.5 L30.5 20.5 L34 13.5 L26.5 8 L23 11 Q20 12.6 17 11 Z',
      fill: '#38bdf8',
      stroke: '#e0f2fe',
      'stroke-width': 1.8,
      'stroke-linejoin': 'round',
    }, svg);
    svgEl('path', { d: 'M13 24 Q16.5 21.5 20 24 T27 24', fill: 'none', stroke: '#ffffff', 'stroke-width': 2.1, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'turbo') {
    svgEl('path', { d: 'M20 5 C26.5 10 27 20 25 27 H15 C13 20 13.5 10 20 5 Z', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.6 }, svg);
    svgEl('path', { d: 'M20 5 C23.2 8 24.4 11.2 24.8 13.5 H15.2 C15.6 11.2 16.8 8 20 5 Z', fill: '#ef4444' }, svg);
    svgEl('circle', { cx: 20, cy: 19, r: 3.3, fill: '#38bdf8', stroke: '#0f172a', 'stroke-width': 1.2 }, svg);
    svgEl('path', { d: 'M15 21 L10 27 L15 27 Z M25 21 L30 27 L25 27 Z', fill: '#f97316' }, svg);
    svgEl('path', { d: 'M16.8 27 L20 35.5 L23.2 27 Z', fill: '#facc15' }, svg);
  } else if (kind === 'cold') {
    // Schneeflocke (20 Grad)
    svgEl('path', {
      d: 'M20 6 V34 M6 20 H34 M10.1 10.1 L29.9 29.9 M29.9 10.1 L10.1 29.9 M16.5 9.5 L20 13 L23.5 9.5 M16.5 30.5 L20 27 L23.5 30.5 M9.5 16.5 L13 20 L9.5 23.5 M30.5 16.5 L27 20 L30.5 23.5',
      fill: 'none',
      stroke: '#7dd3fc',
      'stroke-width': 2.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }, svg);
    svgEl('circle', { cx: 20, cy: 20, r: 2.8, fill: '#e0f2fe' }, svg);
  } else if (kind === 'warm') {
    // Thermometer mittel (40 Grad)
    svgEl('rect', { x: 16, y: 6, width: 8, height: 19, rx: 4, fill: 'rgba(255,255,255,0.2)', stroke: '#fed7aa', 'stroke-width': 2 }, svg);
    svgEl('circle', { cx: 20, cy: 27.5, r: 6.5, fill: '#f59e0b', stroke: '#fed7aa', 'stroke-width': 2 }, svg);
    svgEl('rect', { x: 18.2, y: 15, width: 3.6, height: 12, rx: 1.8, fill: '#f59e0b' }, svg);
    svgEl('circle', { cx: 18, cy: 25.5, r: 1.5, fill: '#fef3c7' }, svg);
  } else if (kind === 'hot') {
    // Thermometer hoch + Dampfwellen (60 Grad)
    svgEl('rect', { x: 13.5, y: 6, width: 8, height: 19, rx: 4, fill: 'rgba(255,255,255,0.2)', stroke: '#fecaca', 'stroke-width': 2 }, svg);
    svgEl('circle', { cx: 17.5, cy: 27.5, r: 6.5, fill: '#ef4444', stroke: '#fecaca', 'stroke-width': 2 }, svg);
    svgEl('rect', { x: 15.7, y: 9.5, width: 3.6, height: 17.5, rx: 1.8, fill: '#ef4444' }, svg);
    svgEl('circle', { cx: 15.5, cy: 25.5, r: 1.5, fill: '#fee2e2' }, svg);
    svgEl('path', {
      d: 'M27.5 11 Q25.2 14.5 27.5 18 Q29.8 21.5 27.5 25 M32 9 Q29.7 13 32 17 Q34.3 21 32 25',
      fill: 'none',
      stroke: '#fca5a5',
      'stroke-width': 2.2,
      'stroke-linecap': 'round',
    }, svg);
  } else if (kind === 'foam') {
    svgEl('circle', { cx: 14, cy: 23, r: 8.2, fill: 'rgba(186,230,253,0.45)', stroke: '#e0f2fe', 'stroke-width': 2.1 }, svg);
    svgEl('path', { d: 'M10.2 19.5 A5.2 5.2 0 0 1 13.5 17.6', fill: 'none', stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 23.5, cy: 13.5, r: 5.5, fill: 'rgba(224,242,254,0.55)', stroke: '#ffffff', 'stroke-width': 1.8 }, svg);
    svgEl('path', { d: 'M29.5 22 V32 M24.5 27 H34.5', fill: 'none', stroke: '#ffffff', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'rinse') {
    // Klare Spülwellen + Tropfen
    svgEl('path', {
      d: 'M20 5 C20 5 13 13.5 13 18.2 A7 7 0 0 0 27 18.2 C27 13.5 20 5 20 5 Z',
      fill: '#7dd3fc',
      stroke: '#e0f2fe',
      'stroke-width': 1.6,
    }, svg);
    svgEl('path', {
      d: 'M6 27 Q11 23 16 27 T26 27 T34 27 M6 33 Q11 29 16 33 T26 33 T34 33',
      fill: 'none',
      stroke: '#bae6fd',
      'stroke-width': 2.8,
      'stroke-linecap': 'round',
    }, svg);
  } else if (kind === 'drop') {
    svgEl('path', {
      d: 'M20 5 C20 5 9.5 18 9.5 25.2 A10.5 10.5 0 0 0 30.5 25.2 C30.5 18 20 5 20 5 Z',
      fill: '#38bdf8',
      stroke: '#e0f2fe',
      'stroke-width': 1.8,
    }, svg);
    svgEl('path', { d: 'M14.5 24.5 A6 6 0 0 0 17.5 29.8', fill: 'none', stroke: '#ffffff', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
  } else if (kind === 'spin') {
    svgEl('path', { d: 'M20 6 A14 14 0 1 1 8.2 27.6', fill: 'none', stroke: '#38bdf8', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M20 12 A8 8 0 1 0 26.8 24.2', fill: 'none', stroke: '#e0f2fe', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('circle', { cx: 20, cy: 20, r: 3.1, fill: '#f8fafc' }, svg);
  } else if (kind === 'again') {
    svgEl('path', { d: 'M8.5 19 A12 12 0 1 1 12.2 29', fill: 'none', stroke: '#ffffff', 'stroke-width': 4.2, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M4.5 13 L8.5 20.5 L15.8 16.2', fill: 'none', stroke: '#ffffff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  }
  return svg;
}

/** Plastische Waschmittelflasche als eigenes SVG. */
function bottleIcon(color) {
  const svg = svgEl('svg', { viewBox: '0 0 64 86', class: 'game-bottle-svg', 'aria-hidden': 'true' });
  svgEl('rect', { x: 22, y: 4, width: 20, height: 12, rx: 4, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.5 }, svg);
  svgEl('rect', { x: 20, y: 14, width: 24, height: 5, rx: 2, fill: '#cbd5e1' }, svg);
  svgEl('path', {
    d: 'M17 20 H43 C49 20 53 26 53 33 V71 C53 77 48 82 42 82 H18 C12 82 9 77 9 71 V35 C9 25 12 20 17 20 Z',
    fill: color,
    stroke: 'rgba(255,255,255,0.65)',
    'stroke-width': 2,
  }, svg);
  svgEl('path', {
    d: 'M41 21 H43 C49 21 52 26 52 33 V71 C52 77 47 81 41 81 H38 C43 79 45 75 45 70 V34 C45 27 43 23 41 21 Z',
    fill: 'rgba(15,23,42,0.18)',
  }, svg);
  svgEl('rect', { x: 40, y: 31, width: 7, height: 22, rx: 3.5, fill: 'rgba(15,23,42,0.42)' }, svg);
  svgEl('rect', { x: 14, y: 40, width: 22, height: 28, rx: 6, fill: 'rgba(255,255,255,0.88)' }, svg);
  svgEl('circle', { cx: 22, cy: 56, r: 5.5, fill: color, opacity: '0.75' }, svg);
  svgEl('circle', { cx: 29.5, cy: 49.5, r: 3.8, fill: color, opacity: '0.55' }, svg);
  svgEl('circle', { cx: 20.5, cy: 54.2, r: 1.5, fill: '#ffffff' }, svg);
  svgEl('path', { d: 'M15 26 V37', fill: 'none', stroke: 'rgba(255,255,255,0.65)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, svg);
  return svg;
}

/** Bunter 3-Kammer-Wasch-Pod als eigenes SVG. */
function podIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 64 68', class: 'game-pod-svg', 'aria-hidden': 'true' });
  svgEl('rect', { x: 5, y: 8, width: 54, height: 52, rx: 18, fill: 'rgba(255,255,255,0.82)', stroke: '#e2e8f0', 'stroke-width': 2.5 }, svg);
  // Große Hauptkammer
  svgEl('rect', { x: 10, y: 13, width: 44, height: 25, rx: 11, fill: '#818cf8' }, svg);
  // Zwei untere Kammern
  svgEl('rect', { x: 10, y: 40, width: 21, height: 15, rx: 7, fill: '#38bdf8' }, svg);
  svgEl('rect', { x: 33, y: 40, width: 21, height: 15, rx: 7, fill: '#4ade80' }, svg);
  // Glanzreflexe
  svgEl('path', { d: 'M17 19 H33', fill: 'none', stroke: 'rgba(255,255,255,0.72)', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
  svgEl('circle', { cx: 16, cy: 46, r: 2.2, fill: 'rgba(255,255,255,0.72)' }, svg);
  svgEl('circle', { cx: 39, cy: 46, r: 2.2, fill: 'rgba(255,255,255,0.72)' }, svg);
  return svg;
}

/** Zeichnet weiche Schmutzflecken über das Wäschestück. */
function drawStains(ctx, stains, h, dirt) {
  if (dirt <= 0.01 || !Array.isArray(stains) || !stains.length) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, dirt * 0.82));
  for (const st of stains) {
    const sx = st.x * h;
    const sy = st.y * h;
    const sr = st.r * h;
    ctx.fillStyle = st.color;
    circle(ctx, sx, sy, sr, st.color);
    circle(ctx, sx + sr * 0.58, sy + sr * 0.24, sr * 0.62, st.color);
    circle(ctx, sx - sr * 0.45, sy + sr * 0.36, sr * 0.42, st.color);
  }
  ctx.restore();
}

/** Detailliertes Wäschestück um (0,0), s = Kantenlänge, wet = 0..1, dirt = 0..1. */
function drawLaundry(ctx, kind, color, s, wet = 0, dirt = 0, stains = []) {
  const h = s / 2;
  const dark = shadeHex(color, wet > 0.2 ? -62 : -36);
  const light = shadeHex(color, wet > 0.2 ? 6 : 34);
  const grad = ctx.createLinearGradient(-h, -h, h, h);
  grad.addColorStop(0, light);
  grad.addColorStop(0.55, wet > 0.2 ? shadeHex(color, -24) : color);
  grad.addColorStop(1, dark);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(15,23,42,0.34)';
  ctx.lineWidth = Math.max(1.1, s * 0.032);

  const poly = (points) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x * h, y * h) : ctx.moveTo(x * h, y * h)));
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.stroke();
  };

  if (kind === 'shirt' || kind === 'striped') {
    poly([[-0.4, -0.84], [-1.02, -0.44], [-0.77, 0.08], [-0.5, -0.09], [-0.5, 0.86], [0.5, 0.86], [0.5, -0.09], [0.77, 0.08], [1.02, -0.44], [0.4, -0.84], [0.16, -0.62], [-0.16, -0.62]]);
    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, -0.72 * h, 0.22 * h, 0.1 * h, 0, 0, TAU);
    ctx.fill();
    if (kind === 'striped') {
      ctx.fillStyle = 'rgba(255,253,240,0.82)';
      for (const sy of [-0.36, -0.02, 0.32, 0.62]) {
        ctx.fillRect(-0.48 * h, sy * h, 0.96 * h, 0.14 * h);
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.26)';
      ctx.fillRect(-0.49 * h, 0.12 * h, 0.98 * h, 0.12 * h);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = Math.max(1, s * 0.024);
    ctx.beginPath();
    ctx.moveTo(-0.46 * h, 0.72 * h);
    ctx.lineTo(0.46 * h, 0.72 * h);
    ctx.moveTo(-0.24 * h, -0.18 * h);
    ctx.quadraticCurveTo(-0.18 * h, 0.2 * h, -0.26 * h, 0.48 * h);
    ctx.moveTo(0.18 * h, -0.08 * h);
    ctx.quadraticCurveTo(0.24 * h, 0.22 * h, 0.17 * h, 0.52 * h);
    ctx.stroke();
  } else if (kind === 'sweater') {
    poly([[-0.44, -0.82], [-1.02, -0.34], [-0.92, 0.46], [-0.66, 0.48], [-0.54, -0.12], [-0.54, 0.86], [0.54, 0.86], [0.54, -0.12], [0.66, 0.48], [0.92, 0.46], [1.02, -0.34], [0.44, -0.82], [0.22, -0.66], [-0.22, -0.66]]);
    // Kragen- & Saumbündchen
    ctx.fillStyle = 'rgba(255,255,255,0.34)';
    ctx.fillRect(-0.52 * h, 0.66 * h, 1.04 * h, 0.18 * h);
    ctx.fillRect(-0.91 * h, 0.34 * h, 0.24 * h, 0.12 * h);
    ctx.fillRect(0.67 * h, 0.34 * h, 0.24 * h, 0.12 * h);
    // Strickmuster-Welle über der Brust
    ctx.strokeStyle = 'rgba(255,255,255,0.72)';
    ctx.lineWidth = Math.max(1.2, s * 0.036);
    ctx.beginPath();
    ctx.moveTo(-0.5 * h, -0.02 * h);
    ctx.lineTo(-0.25 * h, -0.16 * h);
    ctx.lineTo(0, -0.02 * h);
    ctx.lineTo(0.25 * h, -0.16 * h);
    ctx.lineTo(0.5 * h, -0.02 * h);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-0.52 * h, 0.18 * h, 1.04 * h, 0.14 * h);
  } else if (kind === 'beanie') {
    // Bommel
    circle(ctx, 0, -0.78 * h, 0.22 * h, '#f8fafc');
    ctx.stroke();
    // Mützenkörper
    ctx.beginPath();
    ctx.arc(0, 0.22 * h, 0.78 * h, Math.PI, 0, false);
    ctx.lineTo(0.8 * h, 0.52 * h);
    ctx.lineTo(-0.8 * h, 0.52 * h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.stroke();
    // Rippen
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = Math.max(1, s * 0.024);
    for (const rx of [-0.4, -0.14, 0.14, 0.4]) {
      ctx.beginPath();
      ctx.moveTo(rx * 0.55 * h, -0.45 * h);
      ctx.quadraticCurveTo(rx * h, -0.06 * h, rx * h, 0.26 * h);
      ctx.stroke();
    }
    // Umschlag-Krempe
    roundRect(ctx, -0.84 * h, 0.24 * h, 1.68 * h, 0.42 * h, 0.14 * h);
    ctx.fillStyle = light;
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,23,42,0.34)';
    ctx.lineWidth = Math.max(1.1, s * 0.032);
    ctx.stroke();
  } else if (kind === 'teddy') {
    // Ohren
    circle(ctx, -0.48 * h, -0.66 * h, 0.22 * h, grad);
    ctx.stroke();
    circle(ctx, 0.48 * h, -0.66 * h, 0.22 * h, grad);
    ctx.stroke();
    circle(ctx, -0.48 * h, -0.66 * h, 0.1 * h, '#fde68a');
    circle(ctx, 0.48 * h, -0.66 * h, 0.1 * h, '#fde68a');
    // Arme & Beine
    circle(ctx, -0.64 * h, 0.1 * h, 0.21 * h, grad);
    ctx.stroke();
    circle(ctx, 0.64 * h, 0.1 * h, 0.21 * h, grad);
    ctx.stroke();
    circle(ctx, -0.34 * h, 0.72 * h, 0.23 * h, grad);
    ctx.stroke();
    circle(ctx, 0.34 * h, 0.72 * h, 0.23 * h, grad);
    ctx.stroke();
    // Bauch
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0.26 * h, 0.52 * h, 0.52 * h, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(254,243,199,0.78)';
    ctx.beginPath();
    ctx.ellipse(0, 0.3 * h, 0.31 * h, 0.3 * h, 0, 0, TAU);
    ctx.fill();
    // Kopf
    circle(ctx, 0, -0.32 * h, 0.46 * h, grad);
    ctx.stroke();
    // Schnauze, Nase & Augen
    ctx.fillStyle = 'rgba(254,243,199,0.9)';
    ctx.beginPath();
    ctx.ellipse(0, -0.2 * h, 0.2 * h, 0.14 * h, 0, 0, TAU);
    ctx.fill();
    circle(ctx, 0, -0.24 * h, Math.max(1.2, 0.075 * h), '#3f2e21');
    circle(ctx, -0.17 * h, -0.38 * h, Math.max(1.1, 0.055 * h), '#0f172a');
    circle(ctx, 0.17 * h, -0.38 * h, Math.max(1.1, 0.055 * h), '#0f172a');
  } else if (kind === 'overalls') {
    // Träger
    ctx.fillStyle = dark;
    ctx.fillRect(-0.5 * h, -0.9 * h, 0.18 * h, 0.48 * h);
    ctx.strokeRect(-0.5 * h, -0.9 * h, 0.18 * h, 0.48 * h);
    ctx.fillRect(0.32 * h, -0.9 * h, 0.18 * h, 0.48 * h);
    ctx.strokeRect(0.32 * h, -0.9 * h, 0.18 * h, 0.48 * h);
    // Latz & Beine
    poly([[-0.5, -0.52], [0.5, -0.52], [0.64, -0.02], [0.78, 0.92], [0.18, 0.92], [0, 0.14], [-0.18, 0.92], [-0.78, 0.92], [-0.64, -0.02]]);
    // Brusttasche & Messingknöpfe
    roundRect(ctx, -0.24 * h, -0.36 * h, 0.48 * h, 0.34 * h, 0.07 * h);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.stroke();
    circle(ctx, -0.41 * h, -0.46 * h, Math.max(1.3, 0.075 * h), '#facc15');
    circle(ctx, 0.41 * h, -0.46 * h, Math.max(1.3, 0.075 * h), '#facc15');
  } else if (kind === 'shorts') {
    poly([[-0.66, -0.66], [0.66, -0.66], [0.84, 0.62], [0.18, 0.62], [0, 0.02], [-0.18, 0.62], [-0.84, 0.62]]);
    ctx.fillStyle = 'rgba(15,23,42,0.2)';
    ctx.fillRect(-0.65 * h, -0.65 * h, 1.3 * h, 0.22 * h);
    // Kordel
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = Math.max(1.1, s * 0.026);
    ctx.beginPath();
    ctx.moveTo(0, -0.48 * h);
    ctx.lineTo(-0.14 * h, -0.18 * h);
    ctx.moveTo(0, -0.48 * h);
    ctx.lineTo(0.14 * h, -0.18 * h);
    ctx.stroke();
    // Taschennähte
    ctx.strokeStyle = 'rgba(255,255,255,0.44)';
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.beginPath();
    ctx.moveTo(-0.62 * h, -0.2 * h);
    ctx.quadraticCurveTo(-0.34 * h, -0.06 * h, -0.32 * h, -0.38 * h);
    ctx.moveTo(0.62 * h, -0.2 * h);
    ctx.quadraticCurveTo(0.34 * h, -0.06 * h, 0.32 * h, -0.38 * h);
    ctx.stroke();
  } else if (kind === 'sock') {
    poly([[-0.46, -0.94], [0.2, -0.94], [0.2, 0.02], [0.78, 0.34], [0.88, 0.72], [0.56, 0.96], [-0.08, 0.74], [-0.46, 0.38]]);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillRect(-0.44 * h, -0.9 * h, 0.62 * h, 0.2 * h);
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    ctx.fillRect(-0.44 * h, -0.6 * h, 0.62 * h, 0.09 * h);
    circle(ctx, -0.22 * h, 0.32 * h, 0.2 * h, 'rgba(255,255,255,0.68)');
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.beginPath();
    ctx.arc(0.58 * h, 0.62 * h, 0.24 * h, -0.4, 2.2);
    ctx.fill();
  } else if (kind === 'pants') {
    poly([[-0.64, -0.9], [0.64, -0.9], [0.82, 0.94], [0.22, 0.94], [0, -0.08], [-0.22, 0.94], [-0.82, 0.94]]);
    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.fillRect(-0.63 * h, -0.89 * h, 1.26 * h, 0.22 * h);
    circle(ctx, 0, -0.78 * h, Math.max(1.2, 0.075 * h), '#f8fafc');
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.beginPath();
    ctx.moveTo(0, -0.66 * h);
    ctx.lineTo(0, -0.1 * h);
    ctx.moveTo(-0.56 * h, -0.6 * h);
    ctx.quadraticCurveTo(-0.3 * h, -0.46 * h, -0.26 * h, -0.64 * h);
    ctx.moveTo(0.56 * h, -0.6 * h);
    ctx.quadraticCurveTo(0.3 * h, -0.46 * h, 0.26 * h, -0.64 * h);
    ctx.moveTo(-0.44 * h, -0.12 * h);
    ctx.lineTo(-0.52 * h, 0.78 * h);
    ctx.moveTo(0.44 * h, -0.12 * h);
    ctx.lineTo(0.52 * h, 0.78 * h);
    ctx.stroke();
  } else {
    roundRect(ctx, -0.8 * h, -0.9 * h, 1.6 * h, 1.8 * h, 0.22 * h);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fillRect(-0.78 * h, 0.34 * h, 1.56 * h, 0.14 * h);
    ctx.fillRect(-0.78 * h, 0.58 * h, 1.56 * h, 0.09 * h);
    ctx.fillRect(-0.78 * h, -0.68 * h, 1.56 * h, 0.09 * h);
    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.beginPath();
    ctx.moveTo(-0.32 * h, -0.45 * h);
    ctx.lineTo(-0.32 * h, 0.2 * h);
    ctx.moveTo(0.28 * h, -0.45 * h);
    ctx.lineTo(0.28 * h, 0.2 * h);
    ctx.stroke();
  }

  drawStains(ctx, stains, h, dirt);
  ctx.restore();
}

function itemCanvas(item, size) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.translate(size / 2, size / 2);
  drawLaundry(ctx, item.kind, item.color, size * 0.9, 0, 1, item.stains);
  return canvas;
}

function makeButton(className, label, content) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  if (typeof content === 'string') button.textContent = content;
  else if (content) button.appendChild(content);
  return button;
}

function drawSparkle(ctx, x, y, size) {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? size : size * 0.28;
    const a = (i / 8) * TAU;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawCloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const c = 'rgba(255,255,255,0.92)';
  circle(ctx, -18, 4, 14, c);
  circle(ctx, 0, -5, 19, c);
  circle(ctx, 18, 5, 13, c);
  ctx.fillStyle = c;
  ctx.fillRect(-18, 4, 36, 14);
  ctx.restore();
}

export function createWashGame({
  root,
  isMuted,
  onToggleMute,
  onOpen,
  onClose,
  diagnostics = null,
}) {
  const stage = root.querySelector('#game-stage');
  const canvas = root.querySelector('#game-canvas');
  const drumBtn = root.querySelector('#game-drum');
  const dock = root.querySelector('#game-dock');
  const closeBtn = root.querySelector('#game-close');
  const themeBtn = root.querySelector('#game-theme');
  const themeSwatch = root.querySelector('#game-theme-swatch');
  const lightBtn = root.querySelector('#game-light');
  const muteBtn = root.querySelector('#game-mute');
  const muteSvgOn = root.querySelector('#game-mute-on');
  const muteSvgOff = root.querySelector('#game-mute-off');
  const ctx = canvas.getContext('2d');
  const sound = createWashSound();

  let state = createGame();
  let open = false;
  let raf = 0;
  let lastTime = 0;
  let clock = 0;
  let dockKey = '';
  let layout = null;
  let drumAngle = 0;
  let omega = 0;
  let doorOpenAmount = 1;
  let dialAngle = -Math.PI / 2;
  let drawerOpen = 0;
  let pourAnim = 0;
  let pourDetergent = null;
  let drawerClickPlayed = false;
  let displayOverrideText = '';
  let displayOverrideUntil = 0;
  let extraRinseTimer = 0;
  let doneTime = 0;
  let ignoringBackPop = false;
  let sunPulse = 0;
  let cloudBoost = 0;
  let cloudOffset = 0;

  let items = [];
  let bubbles = [];
  let drops = [];
  let popRings = [];
  let gardenSwing = {};
  let gardenSparkles = [];
  let gardenHitboxes = { items: [], sun: null, clouds: [] };

  const glassDrops = Array.from({ length: 24 }, (_, i) => ({
    angle: (i * 1.97) % TAU,
    dist: 0.22 + ((i * 0.37) % 0.68),
    r: 0.018 + ((i * 0.013) % 0.028),
  }));

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bodyW = Math.min(width - 34, (height - 102) / 1.18);
    const bodyH = bodyW * 1.18;
    const x = (width - bodyW) / 2;
    const y = Math.max(70, (height - bodyH) / 2 + 18);
    const panelH = bodyH * 0.175;
    const cx = x + bodyW / 2;
    const cy = y + panelH + (bodyH - panelH) * 0.455;
    const outer = Math.min(bodyW, bodyH - panelH) * 0.415;
    const dial = {
      x: x + bodyW * 0.448,
      y: y + panelH * 0.57,
      r: panelH * 0.245,
    };
    layout = { width, height, x, y, bodyW, bodyH, panelH, cx, cy, outer, r: outer * 0.77, dial };
    const size = outer * 2;
    Object.assign(drumBtn.style, {
      left: `${cx - outer}px`,
      top: `${cy - outer}px`,
      width: `${size}px`,
      height: `${size}px`,
    });
  }

  function updateTopControls() {
    const theme = THEMES[state.theme] || THEMES.classic;
    if (themeSwatch) themeSwatch.setAttribute('fill', theme.swatch);
    if (themeBtn) themeBtn.setAttribute('aria-label', `Maschinenfarbe: ${theme.label}`);
    if (lightBtn) lightBtn.setAttribute('aria-pressed', String(Boolean(state.drumLight)));
  }

  function addItem(id, at) {
    const item = itemById[id];
    if (!item) return;
    items.push({
      ...item,
      x: at ? at.x : (Math.random() - 0.5) * 0.6,
      y: at ? at.y : -0.55,
      vx: (Math.random() - 0.5) * 0.6,
      vy: 0,
      rot: Math.random() * TAU,
      spin: (Math.random() - 0.5) * 3,
      stick: Math.random() * TAU,
    });
  }

  function dispatch(action, at) {
    const prevPhase = state.phase;
    const result = act(state, action);
    if (!result.ok) {
      diagnostics?.recordActionRejected('wash', { action: action.type, phase: state.phase });
      nudge();
      return false;
    }
    state = result.state;
    diagnostics?.incrementStat('wash', 'actions');
    diagnostics?.recordPhaseChange('wash', state.phase);
    if (
      state.phase !== prevPhase ||
      ['start', 'reset', 'program', 'temperature', 'detergent', 'theme', 'closeDoor'].includes(
        action.type
      )
    ) {
      diagnostics?.recordEvent('wash', 'action', {
        action: action.type,
        ...(action.id ? { id: action.id } : {}),
        phase: state.phase,
      });
    }
    if (action.type === 'add') {
      addItem(action.id, at);
      sound.plop();
    } else if (action.type === 'detergent') {
      pourDetergent = action.id;
      pourAnim = 0.001;
      drawerClickPlayed = false;
      sound.pour();
    } else if (action.type === 'closeDoor') {
      sound.door();
    } else if (action.type === 'temperature') {
      const temp = TEMPERATURES[state.temperature] || TEMPERATURES.warm;
      displayOverrideText = `${temp.degrees}°`;
      displayOverrideUntil = clock + 1.1;
      sound.blip();
    } else if (action.type === 'theme' || action.type === 'toggleLight') {
      updateTopControls();
      sound.blip();
    } else if (action.type === 'start') {
      sound.beep(660);
    } else if (action.type !== 'spinControl' && action.type !== 'cleanBoost') {
      sound.blip();
    }
    if (action.type === 'reset') {
      items = [];
      bubbles = [];
      drops = [];
      popRings = [];
      gardenSwing = {};
      gardenSparkles = [];
      pourAnim = 0;
      pourDetergent = null;
      drawerClickPlayed = false;
      extraRinseTimer = 0;
      displayOverrideText = '';
      doneTime = 0;
      sunPulse = 0;
    }
    renderDock();
    return true;
  }

  function nudge() {
    dock.classList.remove('nudge');
    void dock.offsetWidth;
    dock.classList.add('nudge');
  }

  function makeFoam(boostDirt = false) {
    for (let i = 0; i < 16; i += 1) addBubble((Math.random() - 0.5) * 1.25, 0.16 + Math.random() * 0.62, 1.55);
    if (boostDirt) dispatch({ type: 'cleanBoost' });
    sound.pour();
  }

  function triggerRinseSpray() {
    extraRinseTimer = 0.7;
    for (let i = 0; i < 10; i += 1) addBubble((Math.random() - 0.5) * 1.1, -0.3 + Math.random() * 0.6, 0.9);
    sound.spray();
  }

  function spawnSparkles(x, y, count = 6, color = '#fef08a') {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * TAU;
      const spd = 26 + Math.random() * 44;
      gardenSparkles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        size: 5 + Math.random() * 6,
        life: 0.6 + Math.random() * 0.35,
        maxLife: 0.95,
        color: i % 2 === 0 ? '#ffffff' : color,
      });
    }
  }

  function toStage(event) {
    const rect = stage.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function wireDrag(button, item) {
    let start = null;
    let activePointerId = null;
    let ghost = null;
    const move = (event) => {
      if (!ghost) return;
      const rect = root.getBoundingClientRect();
      ghost.style.transform = `translate(${event.clientX - rect.left - 34}px, ${event.clientY - rect.top - 34}px)`;
    };
    const finish = () => {
      start = null;
      activePointerId = null;
      ghost?.remove();
      ghost = null;
      button.classList.remove('dragging');
    };
    button.addEventListener('pointerdown', (event) => {
      if (activePointerId !== null) return;
      activePointerId = event.pointerId;
      start = { x: event.clientX, y: event.clientY };
      try {
        button.setPointerCapture(event.pointerId);
      } catch {
        // synthetische oder bereits inaktive Pointer-IDs tolerieren
      }
      ghost?.remove();
      ghost = document.createElement('div');
      ghost.className = 'game-ghost';
      ghost.appendChild(itemCanvas(item, 68));
      root.appendChild(ghost);
      button.classList.add('dragging');
      move(event);
    });
    button.addEventListener('pointermove', (event) => {
      if (event.pointerId !== activePointerId || !start || !ghost) return;
      move(event);
    });
    button.addEventListener('pointerup', (event) => {
      if (event.pointerId !== activePointerId || !start) return;
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      const point = toStage(event);
      finish();
      if (moved < 12 || !layout) {
        dispatch({ type: 'add', id: item.id });
        return;
      }
      const dx = (point.x - layout.cx) / layout.r;
      const dy = (point.y - layout.cy) / layout.r;
      if (Math.hypot(dx, dy) <= 1.38) {
        const scale = Math.min(1, WALL / (Math.hypot(dx, dy) || 1));
        dispatch({ type: 'add', id: item.id }, { x: dx * scale, y: dy * scale });
      }
    });
    button.addEventListener('pointercancel', (event) => {
      if (event.pointerId === activePointerId) finish();
    });
    button.addEventListener('click', (event) => {
      if (event.detail === 0) dispatch({ type: 'add', id: item.id });
    });
  }

  function progressBar(iconKind) {
    const row = document.createElement('div');
    row.className = 'game-progress-row';
    row.appendChild(makeSvgIcon(iconKind, 'game-mini-svg'));
    const track = document.createElement('div');
    track.className = 'game-progress';
    const fill = document.createElement('div');
    fill.className = 'game-progress-fill';
    fill.id = 'game-progress-fill';
    track.appendChild(fill);
    row.appendChild(track);
    return row;
  }

  function renderDock() {
    const basketIds = state.basket || [];
    const key = `${state.phase}|${basketIds.join(',')}|${state.loaded.join(',')}|${state.program}|${state.temperature}`;
    if (key === dockKey) return;
    dockKey = key;
    dock.textContent = '';
    dock.dataset.phase = state.phase;
    drumBtn.setAttribute('aria-label', state.phase === 'close' ? 'Tür schließen' : state.phase === 'wash' ? 'Schaum oder Blase antippen' : 'Trommel');
    drumBtn.classList.toggle('hidden', ['spin', 'stop', 'done'].includes(state.phase));

    if (state.phase === 'load') {
      const grid = document.createElement('div');
      grid.className = 'game-basket';
      for (const id of basketIds) {
        const item = itemById[id];
        if (!item) continue;
        const button = makeButton('game-btn game-item', item.label, itemCanvas(item, 56));
        button.dataset.item = item.id;
        if (state.loaded.includes(item.id)) {
          button.disabled = true;
          button.classList.add('used');
        } else {
          wireDrag(button, item);
        }
        grid.appendChild(button);
      }
      const next = makeButton('game-btn game-next', 'Weiter zum Waschmittel', makeSvgIcon('next', 'game-icon-svg-lg'));
      next.id = 'game-next';
      if (!state.loaded.length) next.classList.add('used');
      next.disabled = !state.loaded.length;
      next.addEventListener('click', () => dispatch({ type: 'next' }));
      grid.appendChild(next);
      dock.appendChild(grid);
    } else if (state.phase === 'detergent') {
      const row = document.createElement('div');
      row.className = 'game-detergent-row';
      for (const detergent of DETERGENTS) {
        const icon = detergent.kind === 'pod' ? podIcon() : bottleIcon(detergent.color);
        const button = makeButton('game-btn game-big pulse', detergent.label, icon);
        button.dataset.detergent = detergent.id;
        button.addEventListener('click', () => dispatch({ type: 'detergent', id: detergent.id }));
        row.appendChild(button);
      }
      dock.appendChild(row);
    } else if (state.phase === 'close') {
      const button = makeButton('game-btn game-wide pulse', 'Tür schließen', makeSvgIcon('door', 'game-icon-svg-lg'));
      button.id = 'game-door';
      button.addEventListener('click', () => dispatch({ type: 'closeDoor' }));
      dock.appendChild(button);
    } else if (state.phase === 'program') {
      const row = document.createElement('div');
      row.className = 'game-program-row';
      for (const program of Object.values(PROGRAMS)) {
        const button = makeButton('game-btn game-program', program.label, makeSvgIcon(program.id, 'game-icon-svg'));
        button.dataset.program = program.id;
        button.setAttribute('aria-pressed', String(state.program === program.id));
        button.addEventListener('click', () => dispatch({ type: 'program', id: program.id }));
        row.appendChild(button);
      }
      const divider = document.createElement('div');
      divider.className = 'game-divider';
      divider.setAttribute('aria-hidden', 'true');
      row.appendChild(divider);
      for (const temp of Object.values(TEMPERATURES)) {
        const button = makeButton('game-btn game-temp', temp.label, makeSvgIcon(temp.id, 'game-icon-svg'));
        button.dataset.temperature = temp.id;
        button.style.setProperty('--temp-color', temp.color);
        button.setAttribute('aria-pressed', String(state.temperature === temp.id));
        button.addEventListener('click', () => dispatch({ type: 'temperature', id: temp.id }));
        row.appendChild(button);
      }
      const start = makeButton('game-btn game-start pulse', 'Waschen starten', makeSvgIcon('play', 'game-icon-svg-lg'));
      start.id = 'game-start';
      start.addEventListener('click', () => dispatch({ type: 'start' }));
      dock.append(row, start);
    } else if (state.phase === 'wash') {
      const foam = makeButton('game-btn game-foam', 'Mehr Schaum', makeSvgIcon('foam', 'game-icon-svg-lg'));
      foam.id = 'game-foam';
      foam.addEventListener('click', () => makeFoam(true));
      dock.append(foam, progressBar('drop'));
    } else if (state.phase === 'rinse') {
      const spray = makeButton('game-btn game-rinse-btn', 'Mehr Wasser', makeSvgIcon('rinse', 'game-icon-svg-lg'));
      spray.id = 'game-rinse-spray';
      spray.addEventListener('click', triggerRinseSpray);
      dock.append(spray, progressBar('rinse'));
    } else if (state.phase === 'spin') {
      const row = document.createElement('div');
      row.className = 'game-slider-row';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = 'game-slider';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(Math.round(state.spinControl * 100));
      slider.setAttribute('aria-label', 'Schleudern: langsam bis schnell');
      slider.addEventListener('input', () => dispatch({ type: 'spinControl', value: Number(slider.value) / 100 }));
      row.append(makeSvgIcon('sanft', 'game-mini-svg'), slider, makeSvgIcon('turbo', 'game-mini-svg'));
      dock.append(row, progressBar('spin'));
    } else if (state.phase === 'stop') {
      dock.appendChild(progressBar('spin'));
    } else {
      const again = makeButton('game-btn game-wide pulse', 'Nochmal waschen', makeSvgIcon('again', 'game-icon-svg-lg'));
      again.id = 'game-again';
      again.addEventListener('click', () => dispatch({ type: 'reset' }));
      dock.appendChild(again);
    }
  }

  /* ---------- Bewegung ---------- */

  let drumDrag = null;

  function drumSpeed() {
    const program = PROGRAMS[state.program] || PROGRAMS.normal;
    if (state.phase === 'wash' && state.washProgress > FILL_SHARE * 0.6) {
      const beat = (clock % 8) / 8;
      if (beat < 0.42) return program.tumble;
      if (beat < 0.5) return 0;
      if (beat < 0.92) return -program.tumble;
      return 0;
    }
    if (state.phase === 'rinse' && state.rinseProgress >= RINSE_DRAIN_SHARE) {
      const beat = (clock % 6) / 6;
      if (beat < 0.45) return program.tumble * 0.8;
      if (beat < 0.55) return 0;
      return -program.tumble * 0.8;
    }
    if (state.phase === 'spin') return program.tumble + (state.rpm / 1600) * 15;
    if (state.phase === 'stop') return (state.rpm / 1600) * 15;
    return null;
  }

  function movePhysics(dt) {
    const targetSpeed = drumSpeed();
    if (targetSpeed !== null) {
      omega += (targetSpeed - omega) * Math.min(1, dt * 3.5);
    } else if (!drumDrag?.dragging) {
      // Nach manuellem Anschubsen sanft ausrollen
      omega *= Math.max(0, 1 - dt * 1.45);
      if (Math.abs(omega) < 0.02) omega = 0;
    }
    drumAngle = (drumAngle + omega * dt) % TAU;

    const targetDial = { sanft: -1.05, normal: 0, turbo: 1.05 }[state.program] - Math.PI / 2;
    dialAngle += (targetDial - dialAngle) * Math.min(1, dt * 9);

    if (pourAnim > 0) {
      pourAnim = Math.min(1, pourAnim + dt * 1.15);
      if (pourAnim >= 0.72 && !drawerClickPlayed) {
        drawerClickPlayed = true;
        sound.drawerClick();
      }
      if (pourAnim >= 1) {
        pourAnim = 0;
      }
    }
    const wantDrawer = state.phase === 'detergent' || (pourAnim > 0 && pourAnim < 0.72);
    drawerOpen += ((wantDrawer ? 1 : 0) - drawerOpen) * Math.min(1, dt * 8);

    if (extraRinseTimer > 0) extraRinseTimer = Math.max(0, extraRinseTimer - dt);
    if (sunPulse > 0) sunPulse = Math.max(0, sunPulse - dt * 2.1);
    if (cloudBoost > 0) cloudBoost = Math.max(0, cloudBoost - dt * 22);
    cloudOffset += (10 + cloudBoost) * dt;

    // Garten-Feder-Schwingung & Glitzer
    for (const key of Object.keys(gardenSwing)) {
      const s = gardenSwing[key];
      s.vel += (-s.angle * 30 - s.vel * 2.8) * dt;
      s.angle += s.vel * dt;
      if (Math.abs(s.angle) < 0.002 && Math.abs(s.vel) < 0.002) {
        delete gardenSwing[key];
      }
    }
    for (const sp of gardenSparkles) {
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 45 * dt;
      sp.life -= dt;
    }
    gardenSparkles = gardenSparkles.filter((sp) => sp.life > 0);

    const waterY = 1 - state.water * 2;
    const stuck = Math.abs(omega) > STICK_OMEGA;

    for (const item of items) {
      if (stuck) {
        item.stick = Math.atan2(item.y, item.x) + omega * dt;
        const radius = Math.hypot(item.x, item.y);
        const next = radius + (WALL - radius) * Math.min(1, dt * 6);
        item.x = Math.cos(item.stick) * next;
        item.y = Math.sin(item.stick) * next;
        item.vx = -item.y * omega;
        item.vy = item.x * omega;
        item.rot += omega * dt;
        continue;
      }
      const wet = state.water > 0.02 && item.y > waterY;
      item.vy += GRAVITY * (wet ? 0.35 : 1) * dt;
      if (wet) {
        const drag = 1 - Math.min(0.9, 2.2 * dt);
        item.vx *= drag;
        item.vy *= drag;
      }
      item.x += item.vx * dt;
      item.y += item.vy * dt;

      const distance = Math.hypot(item.x, item.y);
      if (distance > WALL) {
        const nx = item.x / distance;
        const ny = item.y / distance;
        item.x = nx * WALL;
        item.y = ny * WALL;
        let radial = item.vx * nx + item.vy * ny;
        let along = -item.vx * ny + item.vy * nx;
        if (radial > 1.6) sound.thud(Math.min(1, radial / 4), wet);
        if (radial > 0) radial *= -0.18;
        const wallSpeed = omega * WALL;
        along += (wallSpeed - along) * Math.min(1, dt * 6);
        const angle = Math.atan2(item.y, item.x);
        for (let k = 0; k < 3; k += 1) {
          const paddle = drumAngle + (k * TAU) / 3;
          const diff = Math.atan2(Math.sin(angle - paddle), Math.cos(angle - paddle));
          if (Math.abs(diff) < 0.34 && item.y > -0.3) along = wallSpeed;
        }
        item.vx = radial * nx - along * ny;
        item.vy = radial * ny + along * nx;
        item.spin += (omega * 1.3 - item.spin) * Math.min(1, dt * 2);
      }
      item.rot += item.spin * dt;
    }

    for (let i = 0; i < items.length; i += 1) {
      for (let j = i + 1; j < items.length; j += 1) {
        const a = items[i];
        const b = items[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 0.001;
        const min = stuck ? 0.8 : ITEM_RADIUS * 1.6;
        if (distance < min) {
          const push = ((min - distance) / 2) * (stuck ? 0.05 : 0.6);
          a.x -= (dx / distance) * push;
          a.y -= (dy / distance) * push;
          b.x += (dx / distance) * push;
          b.y += (dy / distance) * push;
        }
      }
    }

    movePieces(dt, waterY);
  }

  function addBubble(x, y, boost = 1) {
    if (bubbles.length > 105) return;
    bubbles.push({ x, y, r: (0.02 + Math.random() * 0.058) * boost, v: 0.14 + Math.random() * 0.38, life: 1 + Math.random() * 1.6 });
  }

  function movePieces(dt, waterY) {
    if (state.foam > 0.05 && state.water > 0.02 && Math.random() < state.foam * (0.3 + Math.abs(omega) * 0.14)) {
      addBubble((Math.random() - 0.5) * 1.5, Math.min(0.85, waterY + Math.random() * 0.32));
    }
    for (const bubble of bubbles) {
      bubble.y -= bubble.v * dt;
      bubble.x += Math.sin(clock * 3.1 + bubble.r * 90) * dt * 0.09;
      bubble.life -= dt;
    }
    bubbles = bubbles.filter((b) => b.life > 0 && Math.hypot(b.x, b.y) < 0.98);

    for (const ring of popRings) {
      ring.life -= dt * 3.4;
      ring.r += dt * 0.42;
    }
    popRings = popRings.filter((ring) => ring.life > 0);

    if (state.phase === 'spin' && state.water > 0.01 && items.length) {
      for (let i = 0; i < 3; i += 1) {
        const from = items[Math.floor(Math.random() * items.length)];
        const angle = Math.atan2(from.y, from.x);
        drops.push({ x: from.x, y: from.y, vx: Math.cos(angle) * 1.8, vy: Math.sin(angle) * 1.8, life: 0.36 });
      }
    }
    for (const drop of drops) {
      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;
      drop.life -= dt;
    }
    drops = drops.filter((d) => d.life > 0 && Math.hypot(d.x, d.y) < 1);
  }

  /* ---------- Zeichnen ---------- */

  function drawRoom() {
    const { width, height, x, y, bodyW, bodyH } = layout;
    const floorY = y + bodyH - 8;

    const wall = ctx.createLinearGradient(0, 0, width, floorY);
    wall.addColorStop(0, '#eef6ff');
    wall.addColorStop(0.55, '#dbeafe');
    wall.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, width, floorY);

    const tile = 44;
    ctx.strokeStyle = 'rgba(255,255,255,0.58)';
    ctx.lineWidth = 1.5;
    for (let tx = 0; tx < width; tx += tile) {
      ctx.beginPath();
      ctx.moveTo(tx, 0);
      ctx.lineTo(tx, floorY);
      ctx.stroke();
    }
    for (let ty = floorY; ty > 0; ty -= tile) {
      ctx.beginPath();
      ctx.moveTo(0, ty);
      ctx.lineTo(width, ty);
      ctx.stroke();
    }

    const sunWash = ctx.createRadialGradient(width * 0.14, 0, 10, width * 0.14, 0, width * 0.95);
    sunWash.addColorStop(0, 'rgba(255,255,255,0.52)');
    sunWash.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sunWash;
    ctx.fillRect(0, 0, width, floorY);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, floorY - 12, width, 12);
    ctx.fillStyle = 'rgba(15,23,42,0.12)';
    ctx.fillRect(0, floorY - 12, width, 2);

    const floor = ctx.createLinearGradient(0, floorY, 0, height);
    floor.addColorStop(0, '#d6b892');
    floor.addColorStop(1, '#b0895e');
    ctx.fillStyle = floor;
    ctx.fillRect(0, floorY, width, height - floorY);
    ctx.strokeStyle = 'rgba(92,64,36,0.16)';
    ctx.lineWidth = 1.5;
    for (let px = -20; px < width + 60; px += 62) {
      ctx.beginPath();
      ctx.moveTo(px, floorY);
      ctx.lineTo(px + (px - width / 2) * 0.35, height);
      ctx.stroke();
    }

    const shadow = ctx.createRadialGradient(
      x + bodyW / 2,
      y + bodyH + 4,
      bodyW * 0.12,
      x + bodyW / 2,
      y + bodyH + 4,
      bodyW * 0.62
    );
    shadow.addColorStop(0, 'rgba(15,23,42,0.34)');
    shadow.addColorStop(0.65, 'rgba(15,23,42,0.14)');
    shadow.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(x + bodyW / 2, y + bodyH + 4, bodyW * 0.56, 18, 0, 0, TAU);
    ctx.fill();
  }

  function displayText() {
    if (displayOverrideText && clock < displayOverrideUntil) return displayOverrideText;
    if (state.phase === 'spin' || state.phase === 'stop') return String(Math.round(state.rpm / 10) * 10);
    if (state.phase === 'rinse') {
      return String(Math.max(1, Math.ceil((1 - state.rinseProgress) * PROGRAMS[state.program].rinseSeconds)));
    }
    if (state.phase === 'wash') {
      return String(Math.max(1, Math.ceil((1 - state.washProgress) * PROGRAMS[state.program].washSeconds)));
    }
    if (state.phase === 'program') return String(PROGRAMS[state.program].maxRpm);
    return '0';
  }

  function drawDrawer(dx, dy, dw, dh, theme) {
    const detColor = detergentById[state.detergent]?.color;
    // Dunkle Schubladen-Mulde in der Blende
    if (drawerOpen > 0.02) {
      ctx.fillStyle = 'rgba(15,23,42,0.5)';
      roundRect(ctx, dx + 1, dy + 1, dw - 2, dh - 2, 7);
      ctx.fill();
    }

    const slideY = drawerOpen * dh * 0.56;
    const grow = drawerOpen * dw * 0.14;
    const fx = dx - grow * 0.2;
    const fy = dy + slideY;
    const fw = dw + grow;
    const fh = dh;

    // Seitenwände & offene Kammern beim Ausziehen
    if (drawerOpen > 0.05) {
      ctx.save();
      ctx.fillStyle = '#e2e8f0';
      roundRect(ctx, dx + 2, dy + 2, dw - 4, slideY + 12, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(100,116,139,0.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // 3 Kammern (Hauptwaschmittel, Weichspüler, Vorwäsche)
      const compY = dy + 5;
      const compH = Math.max(8, slideY + 4);
      const w1 = dw * 0.44;
      const w2 = dw * 0.24;
      const w3 = dw * 0.2;
      ctx.fillStyle = detColor || '#94a3b8';
      roundRect(ctx, dx + 5, compY, w1, compH, 4);
      ctx.fill();
      ctx.fillStyle = '#7dd3fc';
      roundRect(ctx, dx + 7 + w1, compY, w2, compH, 4);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      roundRect(ctx, dx + 9 + w1 + w2, compY, w3, compH, 4);
      ctx.fill();

      // Animierter Einguss / Pod-Wurf
      if (pourAnim > 0 && pourAnim < 0.78 && pourDetergent) {
        const det = detergentById[pourDetergent];
        const targetX = dx + 5 + w1 / 2;
        const targetY = compY + compH * 0.55;
        if (det?.kind === 'pod') {
          const t = Math.min(1, pourAnim / 0.55);
          const podY = dy - 38 + t * (targetY - (dy - 38));
          const squash = t > 0.85 ? 1.15 : 1;
          ctx.save();
          ctx.translate(targetX, podY);
          ctx.scale(squash, 1 / squash);
          roundRect(ctx, -11, -9, 22, 18, 6);
          ctx.fillStyle = '#f8fafc';
          ctx.fill();
          ctx.strokeStyle = 'rgba(15,23,42,0.28)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          roundRect(ctx, -8.5, -6.5, 17, 7, 3);
          ctx.fillStyle = '#818cf8';
          ctx.fill();
          roundRect(ctx, -8.5, 1.5, 8, 5, 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
          roundRect(ctx, 0.5, 1.5, 8, 5, 2);
          ctx.fillStyle = '#4ade80';
          ctx.fill();
          ctx.restore();
        } else if (det) {
          // Gießstrahl + kleine Spritzer
          const streamAlpha = Math.sin(Math.min(1, pourAnim / 0.72) * Math.PI);
          ctx.save();
          ctx.globalAlpha = Math.max(0.15, streamAlpha);
          ctx.strokeStyle = det.color;
          ctx.lineWidth = 6.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(targetX - 10, dy - 34);
          ctx.quadraticCurveTo(targetX - 2, dy - 12, targetX, targetY);
          ctx.stroke();
          circle(ctx, targetX - 5, targetY - 2, 3, det.color);
          circle(ctx, targetX + 6, targetY - 4, 2.5, det.foam);
          // Mini-Flasche oben geneigt
          ctx.translate(targetX - 18, dy - 42);
          ctx.rotate(1.05);
          roundRect(ctx, -10, -14, 20, 28, 6);
          ctx.fillStyle = det.color;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.7)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // Vorderseite der Schublade
    ctx.save();
    if (drawerOpen > 0.08) {
      ctx.shadowColor = 'rgba(15,23,42,0.28)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
    }
    const drawerGrad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
    drawerGrad.addColorStop(0, '#ffffff');
    drawerGrad.addColorStop(1, theme.fascia[1]);
    ctx.fillStyle = drawerGrad;
    roundRect(ctx, fx, fy, fw, fh, 9);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = state.phase === 'detergent' ? '#facc15' : 'rgba(100,116,139,0.5)';
    ctx.lineWidth = state.phase === 'detergent' ? 2.6 : 1.6;
    roundRect(ctx, fx, fy, fw, fh, 9);
    ctx.stroke();

    // Griffmulde
    ctx.fillStyle = 'rgba(15,23,42,0.12)';
    roundRect(ctx, fx + fw * 0.16, fy + fh * 0.14, fw * 0.68, fh * 0.14, 3);
    ctx.fill();
    // Farbfenster
    ctx.fillStyle = detColor || '#94a3b8';
    roundRect(ctx, fx + fw * 0.16, fy + fh * 0.48, fw * 0.68, fh * 0.28, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    roundRect(ctx, fx + fw * 0.2, fy + fh * 0.51, fw * 0.6, fh * 0.08, 2);
    ctx.fill();
  }

  function drawBody() {
    const { x, y, bodyW, bodyH, panelH, dial } = layout;
    const theme = THEMES[state.theme] || THEMES.classic;
    const temp = TEMPERATURES[state.temperature] || TEMPERATURES.warm;

    // Gummifüße
    for (const fx of [x + bodyW * 0.08, x + bodyW * 0.78]) {
      ctx.fillStyle = '#334155';
      roundRect(ctx, fx, y + bodyH - 8, bodyW * 0.14, 15, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(fx + 3, y + bodyH - 2, bodyW * 0.14 - 6, 2);
    }

    // Hauptgehäuse mit weichem Schatten
    ctx.save();
    ctx.shadowColor = 'rgba(15,23,42,0.22)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    const shell = ctx.createLinearGradient(x, y, x + bodyW, y + bodyH * 0.9);
    shell.addColorStop(0, theme.shell[0]);
    shell.addColorStop(0.55, theme.shell[1]);
    shell.addColorStop(1, theme.shell[2]);
    ctx.fillStyle = shell;
    roundRect(ctx, x, y, bodyW, bodyH, bodyW * 0.065);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(71,85,105,0.45)';
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, bodyW, bodyH, bodyW * 0.065);
    ctx.stroke();

    // Deckplatte
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    roundRect(ctx, x + 2, y + 2, bodyW - 4, bodyH * 0.032, bodyW * 0.04);
    ctx.fill();

    // Bedienblende & Sockel
    ctx.save();
    roundRect(ctx, x + 1, y + 1, bodyW - 2, bodyH, bodyW * 0.065);
    ctx.clip();
    const fascia = ctx.createLinearGradient(x, y, x, y + panelH);
    fascia.addColorStop(0, theme.fascia[0]);
    fascia.addColorStop(1, theme.fascia[1]);
    ctx.fillStyle = fascia;
    ctx.fillRect(x, y, bodyW, panelH);

    const kickY = y + bodyH - bodyH * 0.1;
    ctx.fillStyle = theme.kick;
    ctx.fillRect(x, kickY, bodyW, bodyH * 0.1);
    ctx.strokeStyle = 'rgba(15,23,42,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, kickY);
    ctx.lineTo(x + bodyW, kickY);
    ctx.stroke();
    roundRect(ctx, x + bodyW * 0.72, kickY + bodyH * 0.022, bodyW * 0.19, bodyH * 0.056, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.34)';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = 'rgba(15,23,42,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + panelH);
    ctx.lineTo(x + bodyW - 2, y + panelH);
    ctx.stroke();

    // Programmwahl-Drehknopf mit 3 LEDs
    const { x: kx, y: ky, r: kr } = dial;
    const ledMeta = [
      { id: 'sanft', a: -1.05 - Math.PI / 2, c: '#38bdf8' },
      { id: 'normal', a: -Math.PI / 2, c: '#22c55e' },
      { id: 'turbo', a: 1.05 - Math.PI / 2, c: '#fb923c' },
    ];
    for (const led of ledMeta) {
      const lx = kx + Math.cos(led.a) * (kr + 6.5);
      const ly = ky + Math.sin(led.a) * (kr + 6.5);
      circle(ctx, lx, ly, state.program === led.id ? 3.6 : 2.5, state.program === led.id ? led.c : '#94a3b8');
    }
    const dialRim = ctx.createLinearGradient(kx - kr, ky - kr, kx + kr, ky + kr);
    dialRim.addColorStop(0, '#f8fafc');
    dialRim.addColorStop(0.5, '#64748b');
    dialRim.addColorStop(1, '#e2e8f0');
    circle(ctx, kx, ky, kr, dialRim);
    circle(ctx, kx, ky, kr * 0.8, '#f8fafc');
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.lineTo(kx + Math.cos(dialAngle) * kr * 0.72, ky + Math.sin(dialAngle) * kr * 0.72);
    ctx.stroke();

    // Verglastes LED-Display
    const lx = x + bodyW * 0.57;
    const ly = y + panelH * 0.17;
    const lw = bodyW * 0.375;
    const lh = panelH * 0.66;
    const dispGrad = ctx.createLinearGradient(lx, ly, lx, ly + lh);
    dispGrad.addColorStop(0, '#0f172a');
    dispGrad.addColorStop(1, '#020617');
    ctx.fillStyle = dispGrad;
    roundRect(ctx, lx, ly, lw, lh, 10);
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const running = ['wash', 'rinse', 'spin', 'stop'].includes(state.phase);
    const activeColor = state.phase === 'done' ? '#4ade80' : theme.display;
    ctx.fillStyle = activeColor;
    ctx.font = `700 ${Math.round(lh * 0.56)}px ui-monospace, SFMono-Regular, monospace`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayText(), lx + lw * 0.8, ly + lh * 0.48);

    // Temperaturpunkt links oben + Status-LED rechts
    circle(ctx, lx + lw * 0.14, ly + lh * 0.28, Math.max(2.6, lh * 0.085), temp.color);
    const ledColor = running && clock % 1 < 0.5 ? '#fb7185' : state.phase === 'done' ? '#4ade80' : '#334155';
    circle(ctx, lx + lw * 0.9, ly + lh * 0.46, lh * 0.1, ledColor);

    const progPct = state.phase === 'wash'
      ? state.washProgress
      : state.phase === 'rinse'
        ? state.rinseProgress
        : state.phase === 'spin'
          ? state.spinProgress
          : state.phase === 'done'
            ? 1
            : 0;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, lx + lw * 0.08, ly + lh * 0.78, lw * 0.84, 4, 2);
    ctx.fill();
    if (progPct > 0) {
      ctx.fillStyle = state.phase === 'rinse' ? '#7dd3fc' : activeColor;
      roundRect(ctx, lx + lw * 0.08, ly + lh * 0.78, lw * 0.84 * progPct, 4, 2);
      ctx.fill();
    }

    ctx.save();
    roundRect(ctx, lx, ly, lw, lh, 10);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + lw * 0.55, ly);
    ctx.lineTo(lx + lw * 0.3, ly + lh);
    ctx.lineTo(lx, ly + lh);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDrawerLayer() {
    const { x, y, bodyW, panelH } = layout;
    const theme = THEMES[state.theme] || THEMES.classic;
    const dx = x + bodyW * 0.055;
    const dy = y + panelH * 0.2;
    const dw = bodyW * 0.275;
    const dh = panelH * 0.58;
    drawDrawer(dx, dy, dw, dh, theme);
  }

  function drawDrum() {
    const { cx, cy, outer, r } = layout;

    circle(ctx, cx, cy, outer * 1.04, 'rgba(15,23,42,0.14)');
    const gasket = ctx.createRadialGradient(cx, cy, r * 0.95, cx, cy, outer * 1.01);
    gasket.addColorStop(0, '#0f172a');
    gasket.addColorStop(0.55, '#334155');
    gasket.addColorStop(0.8, '#1e293b');
    gasket.addColorStop(1, '#475569');
    circle(ctx, cx, cy, outer * 1.01, gasket);

    ctx.save();
    circle(ctx, cx, cy, r);
    ctx.clip();

    const inner = ctx.createRadialGradient(cx - r * 0.16, cy - r * 0.18, r * 0.06, cx, cy, r);
    inner.addColorStop(0, '#94a3b8');
    inner.addColorStop(0.32, '#64748b');
    inner.addColorStop(0.75, '#475569');
    inner.addColorStop(1, '#1e293b');
    ctx.fillStyle = inner;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.translate(cx, cy);
    const blur = Math.min(1, Math.max(0, (Math.abs(omega) - 5) / 8));

    const hub = ctx.createRadialGradient(-r * 0.06, -r * 0.06, r * 0.02, 0, 0, r * 0.2);
    hub.addColorStop(0, '#cbd5e1');
    hub.addColorStop(1, '#475569');
    circle(ctx, 0, 0, r * 0.16, hub);

    for (let ringIndex = 1; ringIndex <= 4; ringIndex += 1) {
      const count = ringIndex * 10;
      for (let i = 0; i < count; i += 1) {
        const a = drumAngle + (i / count) * TAU;
        const hx = Math.cos(a) * r * ringIndex * 0.215;
        const hy = Math.sin(a) * r * ringIndex * 0.215;
        ctx.fillStyle = `rgba(15,23,42,${0.68 * (1 - blur * 0.55)})`;
        circle(ctx, hx, hy, r * 0.023);
        ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.22 * (1 - blur * 0.6)})`;
        circle(ctx, hx - 1, hy - 1, r * 0.012);
        ctx.fill();
      }
    }

    // Trommel-Innenlicht (LED-Kegel über der Rückwand)
    if (state.drumLight) {
      const beam = ctx.createRadialGradient(0, -r * 0.85, r * 0.06, 0, -r * 0.15, r * 1.25);
      beam.addColorStop(0, 'rgba(254,249,195,0.65)');
      beam.addColorStop(0.55, 'rgba(254,243,199,0.22)');
      beam.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = beam;
      ctx.fillRect(-r, -r, r * 2, r * 2);
    }

    for (let k = 0; k < 3; k += 1) {
      ctx.save();
      ctx.rotate(drumAngle + (k * TAU) / 3);
      const padGrad = ctx.createLinearGradient(r * 0.78, -r * 0.09, r * 0.78, r * 0.09);
      padGrad.addColorStop(0, '#f8fafc');
      padGrad.addColorStop(0.55, '#cbd5e1');
      padGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = padGrad;
      roundRect(ctx, r * 0.78, -r * 0.085, r * 0.26, r * 0.17, r * 0.075);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Wäschestücke mit verblassenden Schmutzflecken
    const waterY = 1 - state.water * 2;
    for (const item of items) {
      if (state.phase === 'done') break;
      const wet = state.water > 0.05 && item.y > waterY - 0.1 ? 0.6 : 0;
      ctx.save();
      ctx.translate(item.x * r, item.y * r);
      ctx.rotate(item.rot);
      drawLaundry(ctx, item.kind, item.color, r * ITEM_RADIUS * 2.48, wet, state.dirt, item.stains);
      ctx.restore();
    }

    drawWater(r);

    // Fliegende Wassertropfen beim Schleudern
    ctx.fillStyle = 'rgba(224,242,254,0.92)';
    for (const drop of drops) {
      circle(ctx, drop.x * r, drop.y * r, r * 0.02);
      ctx.fill();
    }

    // Platzende Blasen-Ringe
    for (const ring of popRings) {
      ctx.strokeStyle = `rgba(255,255,255,${ring.life})`;
      ctx.lineWidth = 2.2;
      circle(ctx, ring.x * r, ring.y * r, ring.r * r);
      ctx.stroke();
    }

    if (blur > 0) {
      ctx.lineWidth = r * 0.026;
      ctx.lineCap = 'round';
      for (let i = 0; i < 8; i += 1) {
        ctx.strokeStyle = `rgba(255,255,255,${0.25 * blur})`;
        ctx.beginPath();
        const a = drumAngle * 2 + i * 1.45;
        ctx.arc(0, 0, r * (0.28 + i * 0.088), a, a + 1.35 * blur);
        ctx.stroke();
      }
    }

    // Leuchtende LED-Leiste oben bei aktivem Trommellicht
    if (state.drumLight) {
      ctx.fillStyle = 'rgba(254,249,195,0.14)';
      ctx.fillRect(-r, -r, r * 2, r * 2);
      roundRect(ctx, -r * 0.28, -r * 0.94, r * 0.56, r * 0.09, r * 0.045);
      ctx.fillStyle = '#fefce8';
      ctx.fill();
    }

    const rimShadow = ctx.createRadialGradient(0, 0, r * 0.82, 0, 0, r);
    rimShadow.addColorStop(0, 'rgba(15,23,42,0)');
    rimShadow.addColorStop(1, 'rgba(15,23,42,0.45)');
    ctx.fillStyle = rimShadow;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    ctx.restore();
  }

  function drawWater(r) {
    const foamColor = detergentById[state.detergent]?.foam || '#f1f5f9';
    const murk = state.phase === 'wash' ? state.dirt * 0.35 : 0;
    const backCol = mixRgb([14, 165, 233], [116, 108, 96], murk);
    const frontTopCol = mixRgb([125, 211, 252], [148, 140, 128], murk);
    const frontBotCol = mixRgb([2, 132, 199], [96, 88, 78], murk);

    // Frische Spül-Wasserstrahlen von oben
    const spraying = (state.phase === 'rinse' && state.rinseProgress >= RINSE_DRAIN_SHARE && state.rinseProgress < 0.65) || extraRinseTimer > 0;
    if (spraying) {
      ctx.save();
      ctx.strokeStyle = 'rgba(224,242,254,0.72)';
      ctx.lineWidth = r * 0.04;
      ctx.lineCap = 'round';
      for (const offset of [-0.14, 0, 0.14]) {
        const wobble = Math.sin(clock * 14 + offset * 20) * r * 0.03;
        ctx.beginPath();
        ctx.moveTo(offset * r, -r * 0.96);
        ctx.quadraticCurveTo(offset * r * 1.4 + wobble, -r * 0.15, offset * r * 2.2, r * 0.55);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (state.water > 0.005) {
      const level = (1 - state.water * 2) * r;
      const slosh = Math.min(0.095, Math.abs(omega) * 0.023) * r;
      const tilt = Math.max(-0.16, Math.min(0.16, omega * 0.05)) * r;

      ctx.fillStyle = `rgba(${backCol[0]},${backCol[1]},${backCol[2]},0.44)`;
      ctx.beginPath();
      ctx.moveTo(-r, r);
      for (let i = 0; i <= 22; i += 1) {
        const x = -r + (i / 11) * r;
        ctx.lineTo(x, level + Math.sin(i * 0.82 - clock * 4.4) * (r * 0.022 + slosh * 0.45) + (x / r) * tilt);
      }
      ctx.lineTo(r, r);
      ctx.closePath();
      ctx.fill();

      const wGrad = ctx.createLinearGradient(0, level, 0, r);
      wGrad.addColorStop(0, `rgba(${frontTopCol[0]},${frontTopCol[1]},${frontTopCol[2]},0.58)`);
      wGrad.addColorStop(1, `rgba(${frontBotCol[0]},${frontBotCol[1]},${frontBotCol[2]},0.58)`);
      ctx.fillStyle = wGrad;
      ctx.beginPath();
      ctx.moveTo(-r, r);
      for (let i = 0; i <= 22; i += 1) {
        const x = -r + (i / 11) * r;
        ctx.lineTo(x, level + Math.sin(i * 0.95 + clock * 5.2) * (r * 0.02 + slosh * 0.55) + (x / r) * tilt);
      }
      ctx.lineTo(r, r);
      ctx.closePath();
      ctx.fill();

      if (state.foam > 0.05) {
        ctx.globalAlpha = 0.95;
        for (let i = 0; i <= 28; i += 1) {
          const x = -r + (i / 14) * r;
          const size = r * state.foam * (0.048 + 0.062 * Math.abs(Math.sin(i * 2.1 + clock * 1.5)));
          const py = level + (x / r) * tilt + Math.sin(i + clock * 4.2) * slosh * 0.38;
          circle(ctx, x, py, size, foamColor);
          circle(ctx, x - size * 0.24, py - size * 0.28, size * 0.34, 'rgba(255,255,255,0.72)');
        }
        ctx.globalAlpha = 1;
      }
    }

    for (const bubble of bubbles) {
      const br = bubble.r * r;
      circle(ctx, bubble.x * r, bubble.y * r, br, foamColor);
      ctx.strokeStyle = 'rgba(255,255,255,0.72)';
      ctx.lineWidth = 1.2;
      circle(ctx, bubble.x * r, bubble.y * r, br);
      ctx.stroke();
      circle(ctx, (bubble.x - bubble.r * 0.32) * r, (bubble.y - bubble.r * 0.32) * r, br * 0.3, '#ffffff');
    }
  }

  function drawDoor() {
    const { cx, cy, outer, r } = layout;
    const amount = doorOpenAmount;
    const scale = 1 - amount * 0.8;
    const center = cx - outer + outer * scale - amount * outer * 0.2;

    if (amount > 0.08) {
      ctx.fillStyle = `rgba(15,23,42,${0.12 * amount})`;
      ctx.beginPath();
      ctx.ellipse(center + outer * scale * 0.2, cy + 6, outer * scale * 0.9, outer * 0.94, 0, 0, TAU);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(center, cy);
    ctx.scale(scale, 1);

    const chrome = ctx.createLinearGradient(-outer, -outer, outer, outer);
    chrome.addColorStop(0, '#ffffff');
    chrome.addColorStop(0.28, '#cbd5e1');
    chrome.addColorStop(0.5, '#64748b');
    chrome.addColorStop(0.75, '#f1f5f9');
    chrome.addColorStop(1, '#475569');
    const ringW = outer - r * 0.98;
    ctx.lineWidth = ringW;
    ctx.strokeStyle = chrome;
    ctx.beginPath();
    ctx.arc(0, 0, (outer + r * 0.98) / 2, 0, TAU);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(30,41,59,0.52)';
    for (const edge of [outer - 1.5, r * 0.98]) {
      ctx.beginPath();
      ctx.arc(0, 0, edge, 0, TAU);
      ctx.stroke();
    }

    const glass = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.08, 0, 0, r * 0.98);
    if (amount > 0.04) {
      glass.addColorStop(0, 'rgba(224,242,254,0.55)');
      glass.addColorStop(1, 'rgba(186,230,253,0.28)');
    } else {
      glass.addColorStop(0, 'rgba(224,242,254,0.16)');
      glass.addColorStop(1, 'rgba(15,23,42,0.08)');
    }
    circle(ctx, 0, 0, r * 0.98, glass);

    // Dampf-Beschlag innen am Glas bei Warm/Heiß
    if (state.steam > 0.05 && amount < 0.08) {
      const fog = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, r * 0.98);
      fog.addColorStop(0, `rgba(255,255,255,${state.steam * 0.12})`);
      fog.addColorStop(0.7, `rgba(241,245,249,${state.steam * 0.34})`);
      fog.addColorStop(1, `rgba(255,255,255,${state.steam * 0.56})`);
      circle(ctx, 0, 0, r * 0.98, fog);

      ctx.save();
      ctx.strokeStyle = `rgba(255,255,255,${state.steam * 0.32})`;
      ctx.lineWidth = r * 0.05;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i += 1) {
        const wy = r * (0.28 - ((clock * 0.24 + i * 0.33) % 0.85));
        const wx = (i - 1) * r * 0.34 + Math.sin(clock * 1.6 + i * 2) * r * 0.07;
        ctx.beginPath();
        ctx.moveTo(wx, wy + r * 0.12);
        ctx.quadraticCurveTo(wx + r * 0.06, wy, wx, wy - r * 0.12);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Kondensationstropfen innen am Glas beim Waschen/Spülen/Schleudern
    if ((state.phase === 'wash' || state.phase === 'rinse' || state.phase === 'spin') && amount < 0.08) {
      const dropAlpha = 0.2 + state.steam * 0.32;
      const count = state.steam > 0.3 ? glassDrops.length : 14;
      for (let i = 0; i < count; i += 1) {
        const gd = glassDrops[i];
        const gx = Math.cos(gd.angle) * gd.dist * r;
        const gy = Math.sin(gd.angle) * gd.dist * r;
        circle(ctx, gx, gy, gd.r * r, `rgba(255,255,255,${dropAlpha})`);
        circle(ctx, gx - 1, gy - 1, gd.r * r * 0.35, `rgba(255,255,255,${Math.min(0.85, dropAlpha + 0.25)})`);
      }
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.58)';
    ctx.lineWidth = r * 0.068;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, Math.PI * 1.07, Math.PI * 1.38);
    ctx.stroke();
    ctx.lineWidth = r * 0.028;
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.84, Math.PI * 0.14, Math.PI * 0.32);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    roundRect(ctx, -outer * 0.98, -outer * 0.11, outer * 0.09, outer * 0.22, 3);
    ctx.fill();
    const handle = ctx.createLinearGradient(outer * 0.86, -outer * 0.14, outer * 0.98, outer * 0.14);
    handle.addColorStop(0, '#f8fafc');
    handle.addColorStop(1, '#475569');
    ctx.fillStyle = handle;
    roundRect(ctx, outer * 0.86, -outer * 0.14, outer * 0.11, outer * 0.28, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,23,42,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    if (state.phase === 'load' || state.phase === 'close') {
      const pulse = (Math.sin(clock * 4) + 1) / 2;
      ctx.strokeStyle = `rgba(250,204,21,${0.48 + pulse * 0.48})`;
      ctx.lineWidth = 4 + pulse * 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, outer + 7, 0, TAU);
      ctx.stroke();
    }
  }

  /** Fertig: die blitzsaubere Wäsche hängt draußen in der Sonne auf der Leine. */
  function drawGarden() {
    const { x, y, bodyW, bodyH } = layout;
    const appear = Math.min(1, (doneTime - 0.5) / 0.8);
    const yShift = (1 - appear) * 26;
    gardenHitboxes = { items: [], sun: null, clouds: [] };

    ctx.save();
    ctx.globalAlpha = appear;
    ctx.translate(0, yShift);
    roundRect(ctx, x, y, bodyW, bodyH, bodyW * 0.065);
    ctx.clip();

    const sky = ctx.createLinearGradient(0, y, 0, y + bodyH);
    sky.addColorStop(0, '#0ea5e9');
    sky.addColorStop(0.55, '#7dd3fc');
    sky.addColorStop(1, '#f0f9ff');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, bodyW, bodyH);

    // Ziehende Wolken (antippbar)
    const c1x = x + ((cloudOffset * 1.1 + bodyW * 0.2) % (bodyW + 90)) - 45;
    const c1y = y + bodyH * 0.14;
    const c2x = x + ((cloudOffset * 0.72 + bodyW * 0.68) % (bodyW + 100)) - 50;
    const c2y = y + bodyH * 0.24;
    drawCloud(ctx, c1x, c1y, 0.72);
    drawCloud(ctx, c2x, c2y, 0.52);
    gardenHitboxes.clouds.push(
      { x: c1x, y: c1y + yShift, r: 30 },
      { x: c2x, y: c2y + yShift, r: 24 }
    );

    // Sonne mit Halo & Puls (antippbar)
    const sunX = x + bodyW * 0.84;
    const sunY = y + bodyH * 0.12;
    const sunScale = 1 + sunPulse * 0.28;
    const halo = ctx.createRadialGradient(sunX, sunY, bodyW * 0.04, sunX, sunY, bodyW * 0.18 * sunScale);
    halo.addColorStop(0, 'rgba(253,224,71,0.75)');
    halo.addColorStop(1, 'rgba(253,224,71,0)');
    circle(ctx, sunX, sunY, bodyW * 0.18 * sunScale, halo);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * TAU + doneTime * 0.35 + sunPulse * 0.6;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(a) * bodyW * 0.09 * sunScale, sunY + Math.sin(a) * bodyW * 0.09 * sunScale);
      ctx.lineTo(sunX + Math.cos(a) * bodyW * 0.125 * sunScale, sunY + Math.sin(a) * bodyW * 0.125 * sunScale);
      ctx.stroke();
    }
    circle(ctx, sunX, sunY, bodyW * 0.068 * sunScale, '#facc15');
    gardenHitboxes.sun = { x: sunX, y: sunY + yShift, r: bodyW * 0.13 };

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(x, y + bodyH);
    ctx.lineTo(x, y + bodyH * 0.85);
    ctx.quadraticCurveTo(x + bodyW * 0.35, y + bodyH * 0.77, x + bodyW, y + bodyH * 0.87);
    ctx.lineTo(x + bodyW, y + bodyH);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(x, y + bodyH);
    ctx.lineTo(x, y + bodyH * 0.9);
    ctx.quadraticCurveTo(x + bodyW * 0.6, y + bodyH * 0.83, x + bodyW, y + bodyH * 0.92);
    ctx.lineTo(x + bodyW, y + bodyH);
    ctx.fill();
    for (let i = 0; i < 6; i += 1) {
      const fx = x + bodyW * (0.12 + i * 0.15);
      const fy = y + bodyH * (0.9 + (i % 2) * 0.04);
      circle(ctx, fx, fy, 3.8, i % 2 === 0 ? '#ffffff' : '#fef08a');
      circle(ctx, fx, fy, 1.5, '#f59e0b');
    }

    const left = x + bodyW * 0.06;
    const right = x + bodyW * 0.94;
    for (const px of [left - 5, right - 4]) {
      const wood = ctx.createLinearGradient(px, 0, px + 9, 0);
      wood.addColorStop(0, '#c2884b');
      wood.addColorStop(0.55, '#a16207');
      wood.addColorStop(1, '#713f12');
      ctx.fillStyle = wood;
      roundRect(ctx, px, y + bodyH * 0.21, 9, bodyH * 0.69, 3);
      ctx.fill();
    }

    // Zwei Leinen mit schwingender, sauberer Wäsche (dirt = 0)
    const rows = [state.loaded.slice(0, 3), state.loaded.slice(3)].filter((row) => row.length);
    const size = Math.min(bodyW * 0.25, bodyH * 0.23);
    rows.forEach((row, rowIndex) => {
      const top = y + bodyH * (0.25 + rowIndex * 0.33);
      const sag = 15;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.quadraticCurveTo((left + right) / 2, top + sag * 2, right, top);
      ctx.stroke();
      row.forEach((id, i) => {
        const item = itemById[id];
        if (!item) return;
        const flatIndex = rowIndex * 3 + i;
        const t = (i + 0.5) / row.length;
        const px = left + (right - left) * t;
        const py = top + 4 * t * (1 - t) * sag;
        const extra = gardenSwing[flatIndex]?.angle || 0;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(doneTime * 2.2 + i + rowIndex * 2) * 0.08 + extra);
        ctx.translate(0, size * 0.52);
        drawLaundry(ctx, item.kind, item.color, size, 0, 0, []);
        ctx.restore();
        gardenHitboxes.items.push({ index: flatIndex, x: px, y: py + size * 0.52 + yShift, r: size * 0.58 });

        ctx.fillStyle = '#f59e0b';
        roundRect(ctx, px - 5, py - 10, 10, 21, 3);
        ctx.fill();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(px - 4, py - 1, 8, 2.5);
      });
    });

    // Dauerhafte ruhige Glitzersterne
    for (let i = 0; i < 8; i += 1) {
      const phase = (doneTime * 0.85 + i * 0.33) % 1;
      ctx.globalAlpha = appear * Math.sin(phase * Math.PI);
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#fef08a';
      drawSparkle(
        ctx,
        x + bodyW * ((i * 0.149 + 0.08) % 0.92),
        y + bodyH * (0.2 + ((i * 0.27) % 0.62)),
        bodyW * (0.025 + (i % 3) * 0.01)
      );
    }

    // Extra-Glitzer nach Antippen
    for (const sp of gardenSparkles) {
      ctx.globalAlpha = appear * Math.max(0, sp.life / sp.maxLife);
      ctx.fillStyle = sp.color;
      drawSparkle(ctx, sp.x, sp.y - yShift, sp.size);
    }
    ctx.restore();
  }

  function draw() {
    if (!layout) return;
    ctx.clearRect(0, 0, layout.width, layout.height);
    drawRoom();
    const gardenAppear = state.phase === 'done' && doneTime > 0.5 ? Math.min(1, (doneTime - 0.5) / 0.8) : 0;
    if (gardenAppear < 1) {
      const force = state.phase === 'spin' || state.phase === 'stop' ? state.rpm / 1600 : 0;
      ctx.save();
      ctx.globalAlpha = 1 - gardenAppear;
      ctx.translate(Math.sin(clock * 71) * force * 3.5, Math.cos(clock * 57) * force * 2);
      drawBody();
      drawDrum();
      drawDoor();
      drawDrawerLayer();
      ctx.restore();
    }
    if (gardenAppear > 0) drawGarden();
  }

  /* ---------- Ablauf ---------- */

  function frame(time) {
    if (!open) return;
    const rawDtMs = lastTime ? time - lastTime : 0;
    if (rawDtMs > 120 && !document.hidden) {
      diagnostics?.recordSlowFrame('wash', Math.round(rawDtMs), { phase: state.phase });
    }
    const dt = lastTime ? Math.min(0.033, rawDtMs / 1000) : 0.016;
    lastTime = time;
    clock += dt;

    const before = state.phase;
    state = tick(state, dt);
    if (state.phase !== before) {
      diagnostics?.recordPhaseChange('wash', state.phase);
      diagnostics?.recordEvent('wash', 'phase', { from: before, to: state.phase });
      if (state.phase === 'done') sound.done(state.theme);
      else if (state.phase === 'rinse') sound.beep(740);
      else if (state.phase === 'spin') sound.beep(880);
      renderDock();
    }
    if (state.phase === 'done') doneTime += dt;

    doorOpenAmount += ((state.doorOpen ? 1 : 0) - doorOpenAmount) * Math.min(1, dt * 7);
    movePhysics(dt);
    draw();
    sound.update(state, omega);

    const fill = dock.querySelector('#game-progress-fill');
    if (fill) {
      const value = state.phase === 'wash'
        ? state.washProgress
        : state.phase === 'rinse'
          ? state.rinseProgress
          : state.spinProgress;
      fill.style.width = `${(value * 100).toFixed(1)}%`;
    }
    raf = requestAnimationFrame(frame);
  }

  function updateMuteButton() {
    const muted = isMuted();
    muteSvgOn.classList.toggle('hidden', muted);
    muteSvgOff.classList.toggle('hidden', !muted);
    muteBtn.setAttribute('aria-label', muted ? 'Ton einschalten' : 'Ton ausschalten');
    sound.setMuted(muted);
  }

  function start() {
    cancelAnimationFrame(raf);
    lastTime = 0;
    raf = requestAnimationFrame(frame);
  }

  function openGame() {
    if (open) return;
    open = true;
    onOpen?.();
    diagnostics?.recordGameOpen('wash', { phase: state.phase, theme: state.theme });
    root.classList.remove('hidden');
    sound.resume();
    updateMuteButton();
    updateTopControls();
    resize();
    dockKey = '';
    renderDock();
    if (!ignoringBackPop && !history.state?.washGame) {
      history.pushState({ washGame: true }, '');
    }
    start();
  }

  function closeGame({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    diagnostics?.recordGameClose('wash', { phase: state.phase });
    cancelAnimationFrame(raf);
    sound.suspend();
    root.classList.add('hidden');
    root.querySelectorAll('.game-ghost').forEach((node) => node.remove());
    if (!fromHistory && history.state?.washGame) {
      ignoringBackPop = true;
      history.back();
    }
    onClose?.();
  }

  closeBtn.addEventListener('click', () => closeGame());
  themeBtn?.addEventListener('click', () => {
    const idx = THEME_ORDER.indexOf(state.theme);
    const nextTheme = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    dispatch({ type: 'theme', id: nextTheme });
  });
  lightBtn?.addEventListener('click', () => dispatch({ type: 'toggleLight' }));
  muteBtn.addEventListener('click', () => {
    onToggleMute();
    updateMuteButton();
  });

  // Trommel-Interaktion: Drehen von Hand bei offener Tür, Blasen ploppen beim Waschen, Sprühstoß beim Spülen
  drumBtn.addEventListener('pointerdown', (event) => {
    if (!layout) return;
    const point = toStage(event);
    drumDrag = {
      pointerId: event.pointerId,
      startX: point.x,
      startY: point.y,
      lastAngle: Math.atan2(point.y - layout.cy, point.x - layout.cx),
      lastTime: performance.now(),
      dragging: false,
    };
    try {
      drumBtn.setPointerCapture(event.pointerId);
    } catch {
      // synthetische Pointer tolerieren
    }
  });
  drumBtn.addEventListener('pointermove', (event) => {
    if (!drumDrag || drumDrag.pointerId !== event.pointerId || !layout) return;
    if (!state.doorOpen || ['spin', 'stop', 'done'].includes(state.phase)) return;
    const point = toStage(event);
    if (Math.hypot(point.x - drumDrag.startX, point.y - drumDrag.startY) >= 10) {
      drumDrag.dragging = true;
    }
    if (!drumDrag.dragging) return;
    const now = performance.now();
    const angle = Math.atan2(point.y - layout.cy, point.x - layout.cx);
    const dAngle = Math.atan2(Math.sin(angle - drumDrag.lastAngle), Math.cos(angle - drumDrag.lastAngle));
    const dt = Math.max(0.012, (now - drumDrag.lastTime) / 1000);
    omega = Math.max(-9, Math.min(9, dAngle / dt));
    drumDrag.lastAngle = angle;
    drumDrag.lastTime = now;
  });
  const endDrumPointer = (event, cancelled = false) => {
    if (!drumDrag || drumDrag.pointerId !== event.pointerId) return;
    const wasDragging = drumDrag.dragging;
    const point = toStage(event);
    drumDrag = null;
    if (cancelled || wasDragging || !layout) return;

    if (state.phase === 'close') {
      dispatch({ type: 'closeDoor' });
    } else if (state.phase === 'wash') {
      const nx = (point.x - layout.cx) / layout.r;
      const ny = (point.y - layout.cy) / layout.r;
      let hitIdx = -1;
      let bestDist = 0.24;
      bubbles.forEach((b, idx) => {
        const d = Math.hypot(b.x - nx, b.y - ny);
        if (d < bestDist) {
          bestDist = d;
          hitIdx = idx;
        }
      });
      if (hitIdx >= 0) {
        const [popped] = bubbles.splice(hitIdx, 1);
        popRings.push({ x: popped.x, y: popped.y, r: popped.r, life: 1 });
        dispatch({ type: 'cleanBoost' });
        sound.pop();
      } else {
        makeFoam(true);
      }
    } else if (state.phase === 'rinse') {
      triggerRinseSpray();
    } else if (state.phase === 'load' || state.phase === 'detergent' || state.phase === 'program') {
      nudge();
    }
  };
  drumBtn.addEventListener('pointerup', (event) => endDrumPointer(event, false));
  drumBtn.addEventListener('pointercancel', (event) => endDrumPointer(event, true));
  drumBtn.addEventListener('click', (event) => {
    if (event.detail !== 0) return;
    if (state.phase === 'close') dispatch({ type: 'closeDoor' });
    else if (state.phase === 'wash') makeFoam(true);
    else if (state.phase === 'rinse') triggerRinseSpray();
    else if (state.phase === 'load' || state.phase === 'detergent' || state.phase === 'program') nudge();
  });

  // Canvas-Interaktion: Drehknopf in program & Garten-Spielereien in done
  stage.addEventListener('pointerdown', (event) => {
    if (!layout || event.target === drumBtn) return;
    const point = toStage(event);
    if (state.phase === 'program') {
      const { dial } = layout;
      if (Math.hypot(point.x - dial.x, point.y - dial.y) <= dial.r * 1.45) {
        const nextIdx = (PROGRAM_ORDER.indexOf(state.program) + 1) % PROGRAM_ORDER.length;
        dispatch({ type: 'program', id: PROGRAM_ORDER[nextIdx] });
      }
      return;
    }
    if (state.phase === 'done' && doneTime > 0.7) {
      for (const box of gardenHitboxes.items) {
        if (Math.hypot(point.x - box.x, point.y - box.y) <= box.r) {
          const prev = gardenSwing[box.index] || { angle: 0, vel: 0 };
          gardenSwing[box.index] = { angle: prev.angle, vel: (prev.vel >= 0 ? -1 : 1) * 4.5 };
          spawnSparkles(box.x, box.y, 6);
          sound.chime(box.index);
          return;
        }
      }
      if (gardenHitboxes.sun && Math.hypot(point.x - gardenHitboxes.sun.x, point.y - gardenHitboxes.sun.y) <= gardenHitboxes.sun.r) {
        sunPulse = 1;
        spawnSparkles(gardenHitboxes.sun.x, gardenHitboxes.sun.y, 8, '#fde047');
        sound.chime(5);
        return;
      }
      for (const cloud of gardenHitboxes.clouds) {
        if (Math.hypot(point.x - cloud.x, point.y - cloud.y) <= cloud.r) {
          cloudBoost = 48;
          sound.blip();
          return;
        }
      }
    }
  });

  window.addEventListener('popstate', () => {
    if (ignoringBackPop) {
      ignoringBackPop = false;
      if (open && !history.state?.washGame) {
        history.pushState({ washGame: true }, '');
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
      start();
    }
  });
  new ResizeObserver(() => {
    if (open) resize();
  }).observe(stage);

  return { open: openGame, close: closeGame, isOpen: () => open };
}
