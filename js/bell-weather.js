/**
 * Wetter-System der Glockenstube und Fernansicht (100 % Canvas 2D + SVG, offline, 0 Emojis).
 * Alle 8 Wetter lassen sich einzeln ein- und ausschalten und frei kombinieren.
 * Feste Partikel-Pools verhindern Speicher-Spitzen auf Mobilgeraeten.
 */

const TAU = Math.PI * 2;
const SVG_NS = 'http://www.w3.org/2000/svg';

export const WEATHER_SPECS = [
  { id: 'clouds', label: 'Wolken' },
  { id: 'rain', label: 'Regen' },
  { id: 'storm', label: 'Gewitter' },
  { id: 'snow', label: 'Schnee' },
  { id: 'hail', label: 'Hagel' },
  { id: 'wind', label: 'Wind und Sturm' },
  { id: 'fog', label: 'Nebel' },
  { id: 'rainbow', label: 'Regenbogen' },
];

const RAINBOW_COLORS = [
  '#ef4444',
  '#f97316',
  '#facc15',
  '#22c55e',
  '#38bdf8',
  '#6366f1',
  '#a855f7',
];

function svgEl(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

export function buildWeatherToggleIcon(anyActive) {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-top-svg', 'aria-hidden': 'true' });
  if (anyActive) {
    svgEl('circle', { cx: 16.5, cy: 7.5, r: 3.2, fill: '#f59e0b' }, svg);
  }
  svgEl(
    'path',
    {
      d: 'M7 17h10a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8 9.2a3.6 3.6 0 0 0-1 7.8Z',
      fill: anyActive ? '#e0f2fe' : '#cbd5e1',
      stroke: anyActive ? '#0284c7' : '#334155',
      'stroke-width': 1.8,
      'stroke-linejoin': 'round',
    },
    svg
  );
  if (anyActive) {
    svgEl(
      'path',
      {
        d: 'M9 19.5l-.8 2M13 19.5l-.8 2M17 19.5l-.8 2',
        stroke: '#0284c7',
        'stroke-width': 1.8,
        'stroke-linecap': 'round',
      },
      svg
    );
  }
  return svg;
}

export function buildClearWeatherIcon() {
  const svg = svgEl('svg', { viewBox: '0 0 24 24', class: 'bell-weather-clear-svg', 'aria-hidden': 'true' });
  svgEl('circle', { cx: 12, cy: 12, r: 4.2, fill: '#facc15', stroke: '#b45309', 'stroke-width': 1.4 }, svg);
  svgEl(
    'path',
    {
      d: 'M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6',
      stroke: '#fde047',
      'stroke-width': 2,
      'stroke-linecap': 'round',
    },
    svg
  );
  return svg;
}

export function buildWeatherIcon(id) {
  const svg = svgEl('svg', { viewBox: '0 0 36 32', class: 'bell-weather-svg', 'aria-hidden': 'true' });

  const drawCloudShape = (fill, stroke, dy = 0) => {
    svgEl(
      'path',
      {
        d: `M10 ${20 + dy} H26 A5 5 0 0 0 26.8 ${10.2 + dy} A7 7 0 0 0 13.5 ${9.2 + dy} A5.2 5.2 0 0 0 10 ${20 + dy} Z`,
        fill,
        stroke,
        'stroke-width': 1.8,
        'stroke-linejoin': 'round',
      },
      svg
    );
  };

  if (id === 'clouds') {
    drawCloudShape('#cbd5e1', '#475569', -2);
    svgEl(
      'path',
      {
        d: 'M14 23 H28 A4 4 0 0 0 28.5 15.2 A5.5 5.5 0 0 0 18.2 14.2 A4.2 4.2 0 0 0 14 23 Z',
        fill: '#f1f5f9',
        stroke: '#64748b',
        'stroke-width': 1.6,
        'stroke-linejoin': 'round',
      },
      svg
    );
  } else if (id === 'rain') {
    drawCloudShape('#cbd5e1', '#475569', -2);
    svgEl(
      'path',
      {
        d: 'M12.5 22 L10.5 27.5 M18.5 22 L16.5 27.5 M24.5 22 L22.5 27.5',
        stroke: '#38bdf8',
        'stroke-width': 2.5,
        'stroke-linecap': 'round',
      },
      svg
    );
  } else if (id === 'storm') {
    drawCloudShape('#64748b', '#1e293b', -2);
    svgEl(
      'path',
      {
        d: 'M19.5 15 L14.5 22.5 H18.5 L16.5 29.5 L23.5 20.5 H19.2 L21.5 15 Z',
        fill: '#fde047',
        stroke: '#a16207',
        'stroke-width': 1.2,
        'stroke-linejoin': 'round',
      },
      svg
    );
  } else if (id === 'snow') {
    const cx = 18;
    const cy = 16;
    svgEl(
      'path',
      {
        d: `M${cx} 5 V27 M7 16 H29 M10.2 8.2 L25.8 23.8 M25.8 8.2 L10.2 23.8`,
        stroke: '#e0f2fe',
        'stroke-width': 2.4,
        'stroke-linecap': 'round',
      },
      svg
    );
    svgEl(
      'path',
      {
        d: 'M15.6 7.4 L18 9.6 L20.4 7.4 M15.6 24.6 L18 22.4 L20.4 24.6 M9.4 13.6 L11.6 16 L9.4 18.4 M26.6 13.6 L24.4 16 L26.6 18.4',
        fill: 'none',
        stroke: '#7dd3fc',
        'stroke-width': 1.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
      svg
    );
    svgEl('circle', { cx, cy, r: 2.6, fill: '#bae6fd' }, svg);
  } else if (id === 'hail') {
    drawCloudShape('#94a3b8', '#334155', -2);
    svgEl('circle', { cx: 12.5, cy: 23.5, r: 2.6, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.2 }, svg);
    svgEl('circle', { cx: 18.5, cy: 26.5, r: 2.8, fill: '#f0f9ff', stroke: '#0284c7', 'stroke-width': 1.2 }, svg);
    svgEl('circle', { cx: 24.5, cy: 23.0, r: 2.5, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.2 }, svg);
  } else if (id === 'wind') {
    svgEl(
      'path',
      {
        d: 'M4 12 H22 A3.2 3.2 0 1 0 19.2 7.2',
        fill: 'none',
        stroke: '#bae6fd',
        'stroke-width': 2.6,
        'stroke-linecap': 'round',
      },
      svg
    );
    svgEl(
      'path',
      {
        d: 'M6 18 H28 A3.4 3.4 0 1 1 25.2 23.2',
        fill: 'none',
        stroke: '#e2e8f0',
        'stroke-width': 2.6,
        'stroke-linecap': 'round',
      },
      svg
    );
    svgEl(
      'path',
      {
        d: 'M8 24 H17.5',
        fill: 'none',
        stroke: '#7dd3fc',
        'stroke-width': 2.4,
        'stroke-linecap': 'round',
      },
      svg
    );
  } else if (id === 'fog') {
    svgEl('path', { d: 'M6 10 H24', stroke: '#cbd5e1', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M10 16 H30', stroke: '#e2e8f0', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M5 22 H27', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    svgEl('path', { d: 'M12 27 H26', stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, svg);
  } else if (id === 'rainbow') {
    const bands = [
      [13.5, '#ef4444'],
      [11.0, '#f97316'],
      [8.5, '#facc15'],
      [6.0, '#22c55e'],
      [3.5, '#38bdf8'],
    ];
    for (const [r, color] of bands) {
      svgEl(
        'path',
        {
          d: `M${18 - r} 24 A${r} ${r} 0 0 1 ${18 + r} 24`,
          fill: 'none',
          stroke: color,
          'stroke-width': 2.6,
          'stroke-linecap': 'round',
        },
        svg
      );
    }
  }

  return svg;
}

function makeRng(seedStart) {
  let s = seedStart >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

export function createWeatherRenderer(sprites = null) {
  const rand = makeRng(0x3a91c7d5);

  const MAX_RAIN = 95;
  const MAX_SNOW = 85;
  const MAX_HAIL = 48;
  const MAX_WIND = 10;

  const rainPool = Array.from({ length: MAX_RAIN }, () => ({
    x: rand(),
    y: rand(),
    len: 10 + rand() * 12,
    speed: 0.95 + rand() * 0.55,
    splashAge: 1,
    splashX: 0,
    splashY: 0,
  }));

  const snowPool = Array.from({ length: MAX_SNOW }, () => {
    const pick = rand();
    const layer = pick > 0.78 ? 2 : pick > 0.38 ? 1 : 0;
    return {
      x: rand(),
      y: rand(),
      r: layer === 2 ? 4.2 + rand() * 2.8 : layer === 1 ? 2.6 + rand() * 2.0 : 1.6 + rand() * 1.4,
      speed: 0.075 + rand() * 0.11,
      phase: rand() * TAU,
      rot: rand() * TAU,
      rotSpeed: (rand() - 0.5) * 1.4,
      layer,
    };
  });

  const hailPool = Array.from({ length: MAX_HAIL }, () => ({
    x: rand(),
    y: rand(),
    r: 2.0 + rand() * 1.9,
    speed: 1.15 + rand() * 0.45,
    bounceAge: 1,
    bounceX: 0,
    bounceY: 0,
  }));

  const windStreaks = Array.from({ length: MAX_WIND }, () => ({
    x: rand(),
    y: 0.08 + rand() * 0.62,
    len: 55 + rand() * 75,
    speed: 0.58 + rand() * 0.42,
    phase: rand() * TAU,
  }));

  let rainAlpha = 0;
  let snowAlpha = 0;
  let hailAlpha = 0;
  let windAlpha = 0;
  let cloudsAlpha = 0;
  let currentGustSigned = 0;

  const MAX_FOG_SPOTS = 16;
  const fogClearSpots = [];
  let fogCanvas = null;

  const MAX_BURSTS = 72;
  const bursts = [];

  function clearFogAt(nx, ny) {
    const cx = Math.max(0, Math.min(1, Number(nx) || 0));
    const cy = Math.max(0, Math.min(1, Number(ny) || 0));
    for (const sp of fogClearSpots) {
      if (Math.hypot(sp.x - cx, sp.y - cy) < 0.06) {
        sp.life = 1.0;
        sp.x = cx;
        sp.y = cy;
        return;
      }
    }
    fogClearSpots.push({ x: cx, y: cy, r: 0.14, life: 1.0 });
    if (fogClearSpots.length > MAX_FOG_SPOTS) fogClearSpots.shift();
  }

  function spawnBurst(kind, nx, ny, dir = 1) {
    const x0 = Math.max(0.02, Math.min(0.98, Number(nx) || 0.5));
    const y0 = Math.max(0.02, Math.min(0.96, Number(ny) || 0.3));
    const push = (p) => {
      bursts.push(p);
      if (bursts.length > MAX_BURSTS) bursts.shift();
    };

    if (kind === 'rain' || kind === 'cloud') {
      const count = kind === 'rain' ? 14 : 10;
      for (let i = 0; i < count; i += 1) {
        push({
          kind,
          x: x0 + (rand() - 0.5) * 0.12,
          y: y0 + (rand() - 0.5) * 0.04,
          vx: (rand() - 0.5) * 0.06 + currentGustSigned * 0.14,
          vy: 0.65 + rand() * 0.45,
          r: kind === 'cloud' ? 2.4 : 1.8,
          age: 0,
          maxAge: 0.85 + rand() * 0.3,
          color: '#e0f2fe',
        });
      }
    } else if (kind === 'hail') {
      for (let i = 0; i < 12; i += 1) {
        push({
          kind: 'hail',
          x: x0 + (rand() - 0.5) * 0.10,
          y: y0 + (rand() - 0.5) * 0.04,
          vx: (rand() - 0.5) * 0.12 + currentGustSigned * 0.18,
          vy: 0.85 + rand() * 0.4,
          r: 2.6 + rand() * 1.6,
          age: 0,
          maxAge: 0.95,
          bounced: false,
          color: '#f0f9ff',
        });
      }
    } else if (kind === 'snow') {
      for (let i = 0; i < 14; i += 1) {
        push({
          kind: 'snow',
          x: x0 + (rand() - 0.5) * 0.14,
          y: y0 + (rand() - 0.5) * 0.06,
          vx: (rand() - 0.5) * 0.08 + currentGustSigned * 0.10,
          vy: 0.12 + rand() * 0.14,
          r: 2.2 + rand() * 2.5,
          age: 0,
          maxAge: 1.8 + rand() * 0.6,
          color: '#f8fafc',
        });
      }
    } else if (kind === 'avalanche') {
      for (let i = 0; i < 16; i += 1) {
        const side = dir >= 0 ? (rand() > 0.35 ? 1 : -1) : (rand() > 0.35 ? -1 : 1);
        push({
          kind: 'avalanche',
          x: x0 + (rand() - 0.5) * 0.08,
          y: y0 + (rand() - 0.5) * 0.03,
          vx: side * (0.08 + rand() * 0.16),
          vy: -0.06 + rand() * 0.12,
          r: 3.0 + rand() * 3.8,
          age: 0,
          maxAge: 1.15 + rand() * 0.4,
          color: '#f8fafc',
        });
      }
    } else if (kind === 'spark') {
      for (let i = 0; i < 14; i += 1) {
        const a = (i / 14) * TAU + rand() * 0.25;
        const sp = 0.18 + rand() * 0.22;
        push({
          kind: 'spark',
          x: x0,
          y: y0,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 2.0 + rand() * 2.2,
          age: 0,
          maxAge: 0.48 + rand() * 0.18,
          color: i % 2 === 0 ? '#fef08a' : '#e0f2fe',
        });
      }
    } else if (kind === 'rainbow') {
      for (let i = 0; i < 12; i += 1) {
        const a = rand() * TAU;
        const sp = 0.06 + rand() * 0.14;
        push({
          kind: 'rainbow',
          x: x0 + (rand() - 0.5) * 0.05,
          y: y0 + (rand() - 0.5) * 0.04,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.04,
          r: 2.4 + rand() * 2.2,
          age: 0,
          maxAge: 0.72 + rand() * 0.25,
          color: RAINBOW_COLORS[i % RAINBOW_COLORS.length],
        });
      }
    }
  }

  function step(state, rawDt) {
    const dt = Math.max(0, Math.min(0.05, Number(rawDt) || 0));
    const w = state.weather || {};
    const gustStrength = state.windGust ? state.windGust.strength : 0;
    const gustDir = state.windGust ? state.windGust.dir : 1;
    currentGustSigned = (w.wind ? 1 : 0) + gustDir * gustStrength * 1.45;
    const windFactor = currentGustSigned;

    rainAlpha += ((w.rain ? 1 : 0) - rainAlpha) * Math.min(1, dt * 4.5);
    snowAlpha += ((w.snow ? 1 : 0) - snowAlpha) * Math.min(1, dt * 2.8);
    hailAlpha += ((w.hail ? 1 : 0) - hailAlpha) * Math.min(1, dt * 4.5);
    const windTarget = w.wind ? 1 : Math.min(1, gustStrength * 1.1);
    windAlpha += (windTarget - windAlpha) * Math.min(1, dt * (windTarget > windAlpha ? 8.0 : 3.2));
    const wantClouds = w.clouds || w.storm || w.rain || w.hail ? 1 : 0;
    cloudsAlpha += (wantClouds - cloudsAlpha) * Math.min(1, dt * 2.6);

    if (rainAlpha > 0.01) {
      const dx = (0.04 * (windFactor >= 0 ? 1 : -1) + windFactor * 0.42) * dt;
      for (const p of rainPool) {
        p.x += dx * p.speed;
        p.y += p.speed * 1.12 * dt;
        p.splashAge += dt * 4.2;
        if (p.y > 0.96) {
          p.splashAge = 0;
          p.splashX = p.x;
          p.splashY = 0.78 + ((p.len % 10) / 10) * 0.16;
          p.y = -0.05;
          p.x = rand();
        }
        if (p.x > 1.08) p.x -= 1.14;
        if (p.x < -0.08) p.x += 1.14;
      }
    }

    if (snowAlpha > 0.01) {
      const driftX = windFactor * 0.28;
      for (const p of snowPool) {
        p.phase += dt * (1.8 + Math.abs(windFactor) * 2.0);
        p.rot += p.rotSpeed * dt;
        const sway = Math.sin(p.phase) * (0.03 + Math.abs(windFactor) * 0.035);
        p.x += (driftX + sway) * dt;
        const depthMul = p.layer === 2 ? 1.28 : p.layer === 1 ? 1.0 : 0.72;
        p.y += p.speed * depthMul * (1 + Math.abs(windFactor) * 0.35) * dt;
        if (p.y > 1.04) {
          p.y = -0.04;
          p.x = rand();
        }
        if (p.x > 1.06) p.x -= 1.12;
        if (p.x < -0.06) p.x += 1.12;
      }
    }

    if (hailAlpha > 0.01) {
      const dx = (0.06 * (windFactor >= 0 ? 1 : -1) + windFactor * 0.44) * dt;
      for (const p of hailPool) {
        p.x += dx * p.speed;
        p.y += p.speed * 1.32 * dt;
        p.bounceAge += dt * 3.6;
        if (p.y > 0.93) {
          p.bounceAge = 0;
          p.bounceX = p.x;
          p.bounceY = 0.80 + ((p.r * 13) % 1) * 0.14;
          p.y = -0.06;
          p.x = rand();
        }
        if (p.x > 1.08) p.x -= 1.14;
        if (p.x < -0.08) p.x += 1.14;
      }
    }

    if (windAlpha > 0.01) {
      const wDir = Math.abs(windFactor) > 0.08 ? Math.sign(windFactor) : 1;
      const boost = 1 + Math.abs(gustStrength) * 0.8;
      for (const s of windStreaks) {
        s.phase += dt * 4.5;
        s.x += s.speed * wDir * boost * dt;
        if (wDir >= 0 && s.x > 1.25) {
          s.x = -0.25;
          s.y = 0.08 + rand() * 0.62;
        } else if (wDir < 0 && s.x < -0.25) {
          s.x = 1.25;
          s.y = 0.08 + rand() * 0.62;
        }
      }
    }

    // Nebel-Wischfenster langsam wieder schliessen
    for (let i = fogClearSpots.length - 1; i >= 0; i -= 1) {
      fogClearSpots[i].life -= dt * 0.22;
      if (fogClearSpots[i].life <= 0) fogClearSpots.splice(i, 1);
    }

    // Lokale Interaktions-Bursts weiterbewegen
    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const b = bursts[i];
      b.age += dt;
      if (b.age >= b.maxAge) {
        bursts.splice(i, 1);
        continue;
      }
      if (b.kind === 'avalanche') {
        b.vy += 0.95 * dt;
      } else if (b.kind === 'hail') {
        b.vy += 0.65 * dt;
        if (!b.bounced && b.y >= 0.84) {
          b.bounced = true;
          b.y = 0.84;
          b.vy = -Math.abs(b.vy) * 0.52;
        }
      } else if (b.kind === 'spark') {
        b.vx *= Math.exp(-3.2 * dt);
        b.vy *= Math.exp(-3.2 * dt);
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
  }

  function drawLightningBolt(ctx, startX, startY, endX, endY, seed, flash) {
    const rng = makeRng(seed * 7919 + 17);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const pts = [[startX, startY]];
    const segs = 7;
    for (let i = 1; i <= segs; i += 1) {
      const t = i / segs;
      const baseX = startX + (endX - startX) * t;
      const jitter = i === segs ? 0 : (rng() - 0.5) * 44;
      pts.push([baseX + jitter, startY + (endY - startY) * t]);
    }

    const strokePath = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
      // Kleiner Seitenast
      if (pts.length > 4) {
        ctx.moveTo(pts[2][0], pts[2][1]);
        ctx.lineTo(pts[2][0] + 24 * (rng() > 0.5 ? 1 : -1), pts[2][1] + 34);
        ctx.lineTo(pts[2][0] + 38 * (rng() > 0.5 ? 1 : -1), pts[2][1] + 62);
      }
    };

    ctx.globalAlpha *= flash;
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
    ctx.lineWidth = 7;
    strokePath();
    ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.6;
    strokePath();
    ctx.stroke();
    ctx.restore();
  }

  function drawSunPulse(ctx, state, sx, sy) {
    if (!state.sunPulse || state.sunPulse < 0.02) return;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(state.time * 0.65);
    ctx.globalAlpha *= state.sunPulse * 0.72;
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    const rays = 12;
    const inner = 28;
    const outer = 52 + (1 - state.sunPulse) * 26;
    for (let i = 0; i < rays; i += 1) {
      const a = (i / rays) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShootingStars(ctx, state, w, horizonY) {
    if (!state.shootingStars || state.shootingStars.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (const st of state.shootingStars) {
      const t = st.age / st.maxAge;
      const alpha = Math.sin(Math.min(1, t) * Math.PI);
      const sx = st.x * w;
      const sy = st.y * horizonY;
      const tailX = sx - st.vx * 110;
      const tailY = sy - st.vy * 110;
      const grad = ctx.createLinearGradient(tailX, tailY, sx, sy);
      grad.addColorStop(0, 'rgba(255, 251, 235, 0)');
      grad.addColorStop(1, `rgba(255, 251, 235, ${(alpha * 0.95).toFixed(2)})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(sx, sy);
      ctx.stroke();

      ctx.fillStyle = `rgba(254, 249, 195, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCloudBank(ctx, state, w, horizonY, stormStrength) {
    if (cloudsAlpha < 0.01) return;
    const isNight = state.timeOfDay === 'night';
    const windSpeed = state.weather.wind ? 32 : 9;
    const span = w + 260;
    const shiftPx = (state.cloudShift || 0) * span;
    const drift = (((state.time * windSpeed + shiftPx) % span) + span) % span;

    ctx.save();
    ctx.globalAlpha *= cloudsAlpha * 0.94;

    if (sprites && sprites.clouds && sprites.clouds.length >= 3) {
      const cloudSprite = stormStrength > 0.55 || isNight ? sprites.clouds[2] : sprites.clouds[1];
      const count = 6;
      for (let i = 0; i < count; i += 1) {
        const cx = -140 + ((drift + i * (span / count) + (i % 2) * 32) % span);
        const cy = horizonY * (0.12 + (i % 3) * 0.072);
        const sw = 155 + (i % 2) * 44;
        const sh = sw * 0.5;
        ctx.drawImage(cloudSprite, cx - sw * 0.5, cy - sh * 0.5, sw, sh);
      }

      // Inneres Wolken-Aufleuchten (Wetterleuchten) bei Blitz
      if (state.lightning && state.lightning.flash > 0.05) {
        const lx = w * (state.lightning.xFrac || 0.5);
        const ly = horizonY * 0.22;
        const glow = ctx.createRadialGradient(lx, ly, 6, lx, ly, Math.min(w * 0.42, 190));
        glow.addColorStop(0, `rgba(224, 242, 254, ${(state.lightning.flash * 0.65).toFixed(2)})`);
        glow.addColorStop(0.5, `rgba(125, 211, 252, ${(state.lightning.flash * 0.28).toFixed(2)})`);
        glow.addColorStop(1, 'rgba(125, 211, 252, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(lx, ly, Math.min(w * 0.42, 190), 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    const fillMain = stormStrength > 0.55
      ? (isNight ? '#1e293b' : '#475569')
      : (isNight ? '#334155' : '#94a3b8');
    const fillHighlight = stormStrength > 0.55
      ? (isNight ? '#334155' : '#64748b')
      : (isNight ? '#475569' : '#cbd5e1');

    const count = 6;
    for (let i = 0; i < count; i += 1) {
      const cx = -110 + ((drift + i * (span / count) + (i % 2) * 28) % span);
      const cy = horizonY * (0.14 + (i % 3) * 0.075);
      const s = 1.15 + (i % 2) * 0.28;
      ctx.fillStyle = fillMain;
      ctx.beginPath();
      ctx.arc(cx, cy, 22 * s, 0, TAU);
      ctx.arc(cx + 24 * s, cy - 8 * s, 26 * s, 0, TAU);
      ctx.arc(cx + 50 * s, cy - 2 * s, 22 * s, 0, TAU);
      ctx.arc(cx + 72 * s, cy + 4 * s, 18 * s, 0, TAU);
      ctx.fill();

      ctx.fillStyle = fillHighlight;
      ctx.beginPath();
      ctx.arc(cx + 12 * s, cy - 10 * s, 14 * s, 0, TAU);
      ctx.arc(cx + 34 * s, cy - 12 * s, 15 * s, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSkyEffects(ctx, state, w, h, horizonY, towerCenterX, spireTipY = horizonY * 0.28) {
    // 1. Regenbogen hoch ueber dem Kirchturm
    if (state.rainbowAnim > 0.01) {
      const isNight = state.timeOfDay === 'night';
      const baseR = Math.min(w * 0.46, horizonY * 0.68);
      const cx = Math.min(w * 0.56, towerCenterX + w * 0.08);
      const cy = horizonY * 0.92;
      const bandW = Math.max(4, Math.min(8, baseR * 0.042));
      const glowBoost = state.rainbowGlow || 0;

      ctx.save();
      ctx.globalAlpha *= Math.min(1, state.rainbowAnim * ((isNight ? 0.36 : 0.62) + glowBoost * 0.36));
      ctx.lineCap = 'butt';
      if (glowBoost > 0.04) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        ctx.lineWidth = bandW * RAINBOW_COLORS.length + 12;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR - bandW * 3, Math.PI, TAU, false);
        ctx.stroke();
      }
      for (let i = 0; i < RAINBOW_COLORS.length; i += 1) {
        ctx.strokeStyle = RAINBOW_COLORS[i];
        ctx.lineWidth = bandW + glowBoost * 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR - i * (bandW - 0.6), Math.PI, TAU, false);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Sanfte Wolken-/Gewitter-Abdunklung
    if (state.stormDarkAnim > 0.01) {
      ctx.save();
      ctx.globalAlpha *= state.stormDarkAnim * (state.timeOfDay === 'night' ? 0.28 : 0.44);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 3. Dichte Wolkenbank
    drawCloudBank(ctx, state, w, horizonY, state.stormDarkAnim);

    // 4. Gezackter Gewitterblitz (inkl. Blitzableiter-Treffer an der Spitze)
    if (state.lightning && state.lightning.flash > 0.02) {
      const f = state.lightning.flash;
      ctx.save();
      ctx.globalAlpha *= f * 0.38;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 0, w, horizonY + 30);
      ctx.restore();

      const isSpire = Boolean(state.lightning.isSpireHit);
      const endX = isSpire ? towerCenterX : w * state.lightning.xFrac;
      const endY = isSpire ? spireTipY - 14 : h * (state.lightning.targetYFrac || 0.94);
      const startX = isSpire ? towerCenterX + (state.lightning.boltSeed % 2 === 0 ? 34 : -34) : endX;
      drawLightningBolt(ctx, startX, horizonY * 0.10, endX, endY, state.lightning.boltSeed, f);

      if (isSpire) {
        const halo = ctx.createRadialGradient(endX, endY, 2, endX, endY, 44);
        halo.addColorStop(0, `rgba(255, 251, 235, ${(f * 0.95).toFixed(2)})`);
        halo.addColorStop(0.45, `rgba(250, 204, 21, ${(f * 0.55).toFixed(2)})`);
        halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(endX, endY, 44, 0, TAU);
        ctx.fill();
      }
    }
  }

  function drawSnowCaps(ctx, state, o) {
    if (state.snowCover < 0.02) return;
    ctx.save();
    ctx.globalAlpha *= Math.min(1, state.snowCover * 0.94);

    // 1. Weich abgerundete Schneekappe auf dem Kirchturmhelm
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(o.towerCenterX, o.spireTipY + 1);
    ctx.lineTo(o.towerLeft - 8, o.eavesY + 3);
    ctx.quadraticCurveTo(o.towerLeft + 8, o.eavesY + 6, o.towerCenterX, o.spireTipY + 30);
    ctx.quadraticCurveTo(o.towerRight - 8, o.eavesY + 6, o.towerRight + 8, o.eavesY + 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.beginPath();
    ctx.moveTo(o.towerCenterX, o.spireTipY + 26);
    ctx.quadraticCurveTo(o.towerRight - 6, o.eavesY + 4, o.towerRight + 7, o.eavesY + 3);
    ctx.lineTo(o.towerRight + 4, o.eavesY + 5);
    ctx.quadraticCurveTo(o.towerRight - 8, o.eavesY + 8, o.towerCenterX, o.spireTipY + 32);
    ctx.closePath();
    ctx.fill();

    // 2. Schneekissen auf den Gesimsen mit weichem Schattensaum
    const drawPillow = (x, y, w, h) => {
      const r = Math.min(h * 0.5, w * 0.25);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.fillRect(x, y + h - 1.4, w, 1.4);
    };
    drawPillow(o.towerLeft - 5, o.eavesY - 2, o.towerW + 10, 5.5);
    drawPillow(o.towerLeft - 4, o.belfryBottomY - 2, o.towerW + 8, 4.6);

    // 3. Weiche Schneehaube auf dem Kirchenschiff-Dach
    const n = o.nave;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(n.x - 2, n.roofPeakY - 1);
    ctx.lineTo(n.x + n.w - 8, n.roofPeakY + 3);
    ctx.lineTo(n.x + n.w + 7, n.y + 3);
    ctx.quadraticCurveTo(n.x + n.w - 6, n.y + 7, n.x + n.w - 14, n.roofPeakY + 12);
    ctx.quadraticCurveTo(n.x + n.w * 0.5, n.roofPeakY + 9, n.x - 2, n.roofPeakY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
    ctx.fillRect(n.x - 2, n.roofPeakY + 7, n.w - 10, 2.2);

    // 4. Schnee auf den Daechern der Dorfhaeuser
    for (const hs of o.houses) {
      const left = hs.cx - hs.w / 2;
      const top = hs.y - hs.h;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(left - 5, top + 1);
      ctx.lineTo(hs.cx, top - hs.roofH - 1.5);
      ctx.lineTo(left + hs.w + 5, top + 1);
      ctx.quadraticCurveTo(left + hs.w - 3, top + 4, hs.cx, top - hs.roofH + 6);
      ctx.quadraticCurveTo(left + 3, top + 4, left - 5, top + 1);
      ctx.closePath();
      ctx.fill();
    }

    // 5. Schnee auf der Kirchhofmauer (Baum-Schneekissen zeichnen sich direkt im Baum-Renderer mit!)
    drawPillow(0, o.towerBaseY + 15, Math.max(10, o.towerCenterX - 24), 4.8);
    drawPillow(o.towerCenterX + 18, o.towerBaseY + 15, Math.max(800, o.w || 1600), 4.8);

    ctx.restore();
  }

  function drawRainDetails(ctx, state, o) {
    if (rainAlpha < 0.08) return;
    ctx.save();
    // Sanfter nasser Glanz auf dem Kiesweg
    ctx.globalAlpha = rainAlpha * 0.24;
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.moveTo(o.portal.x + 6, o.towerBaseY + 4);
    ctx.lineTo(o.towerCenterX - 18, o.towerBaseY + 95);
    ctx.lineTo(o.towerCenterX + 8, o.towerBaseY + 95);
    ctx.lineTo(o.portal.x + o.portal.w - 6, o.towerBaseY + 4);
    ctx.closePath();
    ctx.fill();

    // Feine abtropfende Wasserfaeden von den Dachkanten
    const t = state.time * 4.5;
    ctx.globalAlpha = rainAlpha * 0.52;
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    const dripXs = [
      [o.towerLeft - 4, o.eavesY + 4],
      [o.towerRight + 4, o.eavesY + 4],
      [o.nave.x + o.nave.w * 0.35, o.nave.y + 4],
      [o.nave.x + o.nave.w * 0.72, o.nave.y + 4],
    ];
    for (let i = 0; i < dripXs.length; i += 1) {
      const [dx, dy] = dripXs[i];
      const drop = ((t + i * 0.73) % 1) * 26;
      ctx.beginPath();
      ctx.moveTo(dx, dy + drop);
      ctx.lineTo(dx, dy + drop + 6);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawForegroundEffects(ctx, state, w, h, o, particleScale = 1) {
    const pScale = Math.max(0.45, Math.min(1, Number(particleScale) || 1));

    // Subtiler Nässe-Glanz & Dachtropfen bei Regen
    drawRainDetails(ctx, state, o);

    // 1. Nebelschwaden vor Huegeln, Dorf und Turmfuss (mit Finger freireibbar)
    if (state.fogAnim > 0.01) {
      const isNight = state.timeOfDay === 'night';
      const fogColor = isNight ? 'rgba(148, 163, 184, 0.38)' : 'rgba(241, 245, 249, 0.58)';
      const t = state.time * 12;
      const bands = [
        { y: o.horizonY + 2, rx: w * 0.52, ry: 28, off: 0 },
        { y: o.towerBaseY - 4, rx: w * 0.58, ry: 32, off: 120 },
        { y: o.towerBaseY + 34, rx: w * 0.62, ry: 36, off: 240 },
        { y: h - 22, rx: w * 0.70, ry: 34, off: 60 },
      ];
      const drawFogBands = (target) => {
        if (sprites && sprites.fog) {
          target.save();
          if (isNight) target.globalAlpha *= 0.68;
          for (const b of bands) {
            const cx = ((t + b.off) % (w + b.rx)) - b.rx * 0.35;
            const sw = b.rx * 2.25;
            const sh = b.ry * 3.1;
            target.drawImage(sprites.fog, cx - sw * 0.5, b.y - sh * 0.5, sw, sh);
            target.drawImage(sprites.fog, cx + w * 0.52 - sw * 0.45, b.y + 5 - sh * 0.48, sw * 0.9, sh * 0.95);
          }
          target.restore();
          return;
        }
        target.fillStyle = fogColor;
        for (const b of bands) {
          const cx = ((t + b.off) % (w + b.rx)) - b.rx * 0.35;
          target.beginPath();
          target.ellipse(cx, b.y, b.rx, b.ry, 0, 0, TAU);
          target.fill();
          target.beginPath();
          target.ellipse(cx + w * 0.55, b.y + 4, b.rx * 0.85, b.ry * 0.9, 0, 0, TAU);
          target.fill();
        }
      };

      if (fogClearSpots.length > 0 && typeof document !== 'undefined') {
        if (!fogCanvas) fogCanvas = document.createElement('canvas');
        if (fogCanvas.width !== Math.round(w) || fogCanvas.height !== Math.round(h)) {
          fogCanvas.width = Math.max(1, Math.round(w));
          fogCanvas.height = Math.max(1, Math.round(h));
        }
        const fctx = fogCanvas.getContext('2d');
        fctx.clearRect(0, 0, fogCanvas.width, fogCanvas.height);
        drawFogBands(fctx);
        fctx.save();
        fctx.globalCompositeOperation = 'destination-out';
        for (const sp of fogClearSpots) {
          const fx = sp.x * fogCanvas.width;
          const fy = sp.y * fogCanvas.height;
          const fr = sp.r * Math.max(fogCanvas.width, fogCanvas.height) * (0.6 + 0.4 * sp.life);
          const g = fctx.createRadialGradient(fx, fy, fr * 0.18, fx, fy, fr);
          g.addColorStop(0, `rgba(0,0,0,${Math.min(1, sp.life * 1.15).toFixed(2)})`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          fctx.fillStyle = g;
          fctx.beginPath();
          fctx.arc(fx, fy, fr, 0, TAU);
          fctx.fill();
        }
        fctx.restore();

        ctx.save();
        ctx.globalAlpha *= state.fogAnim * 0.88;
        ctx.drawImage(fogCanvas, 0, 0, w, h);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha *= state.fogAnim * 0.84;
        drawFogBands(ctx);
        ctx.restore();
      }
    }

    // 2. Windboeen-Streifen
    if (windAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha *= windAlpha * 0.56;
      ctx.strokeStyle = state.timeOfDay === 'night' ? '#cbd5e1' : '#f8fafc';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (const s of windStreaks) {
        const sx = s.x * w;
        const sy = s.y * h;
        const wave = Math.sin(s.phase) * 5;
        ctx.beginPath();
        ctx.moveTo(sx - s.len, sy);
        ctx.quadraticCurveTo(sx - s.len * 0.45, sy + wave, sx, sy - wave * 0.4);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Regentropfen + kleine Aufprall-Spritzer
    if (rainAlpha > 0.01) {
      const rainCount = Math.max(20, Math.round(rainPool.length * pScale));
      const slant = Math.max(-18, Math.min(18, currentGustSigned * 12 + 1.5));
      ctx.save();
      ctx.globalAlpha *= rainAlpha * 0.68;
      ctx.strokeStyle = state.timeOfDay === 'night' ? '#93c5fd' : '#e0f2fe';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < rainCount; i += 1) {
        const p = rainPool[i];
        const rx = p.x * w;
        const ry = p.y * h;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + slant, ry + p.len);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < rainCount; i += 1) {
        const p = rainPool[i];
        if (p.splashAge < 0.75) {
          const sr = 2 + p.splashAge * 7;
          ctx.beginPath();
          ctx.arc(p.splashX * w, p.splashY * h, sr, Math.PI, TAU);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 4. Hagelkoerner mit sichtbarem Abpraller
    if (hailAlpha > 0.01) {
      const hailCount = Math.max(12, Math.round(hailPool.length * pScale));
      ctx.save();
      ctx.globalAlpha *= hailAlpha * 0.90;
      ctx.fillStyle = '#f0f9ff';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < hailCount; i += 1) {
        const p = hailPool[i];
        const hx = p.x * w;
        const hy = p.y * h;
        ctx.beginPath();
        ctx.arc(hx, hy, p.r, 0, TAU);
        ctx.fill();
        ctx.stroke();

        if (p.bounceAge < 0.55) {
          const bt = p.bounceAge / 0.55;
          const bx = p.bounceX * w + bt * 12;
          const by = p.bounceY * h - Math.sin(bt * Math.PI) * 14;
          ctx.beginPath();
          ctx.arc(bx, by, p.r * 0.85, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 5. Drei-Ebenen-Schneeflocken (Tiefenunschaerfe & Kristall)
    if (snowAlpha > 0.01) {
      const snowCount = Math.max(24, Math.round(snowPool.length * pScale));
      ctx.save();
      if (sprites && sprites.snow && sprites.snow.length >= 3) {
        for (let i = 0; i < snowCount; i += 1) {
          const p = snowPool[i];
          const sx = p.x * w;
          const sy = p.y * h;
          const size = p.r * (p.layer === 2 ? 3.2 : 2.8);
          ctx.globalAlpha = snowAlpha * (p.layer === 2 ? 0.96 : p.layer === 1 ? 0.84 : 0.56);
          if (p.layer === 2) {
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(p.rot);
            ctx.drawImage(sprites.snow[2], -size * 0.5, -size * 0.5, size, size);
            ctx.restore();
          } else {
            ctx.drawImage(sprites.snow[p.layer], sx - size * 0.5, sy - size * 0.5, size, size);
          }
        }
      } else {
        ctx.fillStyle = '#f8fafc';
        for (let i = 0; i < snowCount; i += 1) {
          const p = snowPool[i];
          ctx.globalAlpha = snowAlpha * (p.layer >= 1 ? 0.92 : 0.55);
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 6. Lokale Finger-Bursts (Platzregen, Hagel, Schneelawine, Blitz-Funken, Regenbogen-Glitzer)
    if (bursts.length > 0) {
      ctx.save();
      for (const b of bursts) {
        const t = b.age / b.maxAge;
        const alpha = Math.max(0, 1 - t);
        const bx = b.x * w;
        const by = b.y * h;
        ctx.globalAlpha = alpha * (b.kind === 'spark' || b.kind === 'rainbow' ? 0.95 : 0.86);
        if (b.kind === 'rain' || b.kind === 'cloud') {
          ctx.strokeStyle = b.color;
          ctx.lineWidth = b.kind === 'cloud' ? 2.2 : 1.9;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + b.vx * 18, by + 14);
          ctx.stroke();
        } else {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(bx, by, b.r * (b.kind === 'spark' ? 1 - t * 0.45 : 1), 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 7. Subtiler Blitz-Lichtschimmer auf der Landschaft
    if (state.lightning && state.lightning.flash > 0.08) {
      ctx.save();
      ctx.globalAlpha *= state.lightning.flash * 0.16;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  function drawInsideWindowWeather(ctx, state, arch) {
    const w = state.weather || {};
    const any =
      w.clouds ||
      w.rain ||
      w.storm ||
      w.snow ||
      w.hail ||
      w.wind ||
      w.fog ||
      w.rainbow ||
      state.snowCover > 0.02 ||
      state.fogAnim > 0.02 ||
      state.rainbowAnim > 0.02 ||
      (state.lightning && state.lightning.flash > 0.02);
    if (!any) return;

    const { winX, winTop, winW, winH } = arch;

    if (state.rainbowAnim > 0.02) {
      ctx.save();
      ctx.globalAlpha *= state.rainbowAnim * 0.55;
      const baseR = winW * 0.48;
      for (let i = 0; i < RAINBOW_COLORS.length; i += 1) {
        ctx.strokeStyle = RAINBOW_COLORS[i];
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(winX + winW * 0.5, winTop + winH * 0.56, baseR - i * 3.5, Math.PI, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (state.stormDarkAnim > 0.02) {
      ctx.save();
      ctx.globalAlpha *= state.stormDarkAnim * 0.42;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(winX, winTop, winW, winH);
      ctx.restore();
    }

    if (state.lightning && state.lightning.flash > 0.03) {
      ctx.save();
      ctx.globalAlpha *= state.lightning.flash * 0.45;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(winX, winTop, winW, winH);
      ctx.restore();
    }

    if (rainAlpha > 0.02) {
      const slant = w.wind ? 10 : 2;
      ctx.save();
      ctx.globalAlpha *= rainAlpha * 0.65;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < 42; i += 1) {
        const p = rainPool[i];
        const rx = winX + p.x * winW;
        const ry = winTop + p.y * winH;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + slant, ry + p.len);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (hailAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha *= hailAlpha * 0.85;
      ctx.fillStyle = '#f0f9ff';
      for (let i = 0; i < 24; i += 1) {
        const p = hailPool[i];
        ctx.beginPath();
        ctx.arc(winX + p.x * winW, winTop + p.y * winH, p.r, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    if (snowAlpha > 0.02) {
      ctx.save();
      if (sprites && sprites.snow && sprites.snow.length >= 3) {
        for (let i = 0; i < 44; i += 1) {
          const p = snowPool[i];
          const size = p.r * (p.layer === 2 ? 3.0 : 2.6);
          ctx.globalAlpha = snowAlpha * (p.layer === 2 ? 0.92 : p.layer === 1 ? 0.8 : 0.5);
          ctx.drawImage(
            sprites.snow[p.layer],
            winX + p.x * winW - size * 0.5,
            winTop + p.y * winH - size * 0.5,
            size,
            size
          );
        }
      } else {
        ctx.fillStyle = '#f8fafc';
        for (let i = 0; i < 44; i += 1) {
          const p = snowPool[i];
          ctx.globalAlpha = snowAlpha * (p.layer ? 0.9 : 0.55);
          ctx.beginPath();
          ctx.arc(winX + p.x * winW, winTop + p.y * winH, p.r, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (state.fogAnim > 0.02) {
      ctx.save();
      const fg = ctx.createLinearGradient(0, winTop + winH * 0.42, 0, winTop + winH);
      fg.addColorStop(0, 'rgba(226, 232, 240, 0)');
      fg.addColorStop(0.5, `rgba(226, 232, 240, ${(state.fogAnim * 0.34).toFixed(2)})`);
      fg.addColorStop(1, `rgba(226, 232, 240, ${(state.fogAnim * 0.58).toFixed(2)})`);
      ctx.fillStyle = fg;
      ctx.fillRect(winX, winTop + winH * 0.42, winW, winH * 0.58);
      ctx.restore();
    }
  }

  return {
    step,
    clearFogAt,
    spawnBurst,
    drawSunPulse,
    drawShootingStars,
    drawSkyEffects,
    drawSnowCaps,
    drawForegroundEffects,
    drawInsideWindowWeather,
  };
}
