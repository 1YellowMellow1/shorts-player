/**
 * Vorgerenderte 3D-Sprites fuer die Portalwaschanlage (Canvas 2D, 100 % offline).
 * Einmaliges Pixel-Baking nur beim Erstellen eines Caches; im laufenden Render-Loop
 * gibt es kein getImageData, kein shadowBlur, kein ctx.filter und keine neuen Canvas.
 * Lichtquelle ueberall einheitlich von oben links: L = normalize(-0.52, -0.74, 0.42).
 */
import { sampleSmoothContour } from './carwash-fx.js';

const TAU = Math.PI * 2;
const LIGHT_LEN = Math.hypot(-0.52, -0.74, 0.42);
const LX = -0.52 / LIGHT_LEN;
const LY = -0.74 / LIGHT_LEN;
const LZ = 0.42 / LIGHT_LEN;
// Blinn-Phong Half-Vector mit Blickrichtung V = (0, 0, 1)
const HX_LEN = Math.hypot(LX, LY, LZ + 1);
const HX = LX / HX_LEN;
const HY = LY / HX_LEN;
const HZ = (LZ + 1) / HX_LEN;

export const MAX_CAR_CACHE = 3;

export const HALL_MOODS = {
  day: {
    skyTop: '#2563eb',
    skyMid: '#38bdf8',
    skyBottom: '#e0f2fe',
    wallTop: '#e8f1fb',
    wallMid: '#f4f8fc',
    wallBottom: '#d0e2f5',
    sideWall: '#c8d9ec',
    ceilingTop: '#334155',
    ceilingBot: '#64748b',
    floorTop: '#94a3b8',
    floorMid: '#64748b',
    floorBottom: '#334155',
    tileLine: 'rgba(51, 65, 85, 0.22)',
    beam: '#1e293b',
    door: '#cbd5e1',
    doorEdge: '#475569',
    lampColor: '#fffdf0',
    envTop: [232, 245, 255],
    envHoriz: [208, 228, 246],
    envBot: [92, 108, 128],
    ambientDark: 0,
    stripeA: '#0284c7',
    stripeB: '#7dd3fc',
  },
  warm: {
    skyTop: '#c2410c',
    skyMid: '#fb923c',
    skyBottom: '#fef3c7',
    wallTop: '#fef3c7',
    wallMid: '#fffbeb',
    wallBottom: '#fde68a',
    sideWall: '#e7d2a8',
    ceilingTop: '#451a03',
    ceilingBot: '#78350f',
    floorTop: '#a8a29e',
    floorMid: '#78716c',
    floorBottom: '#44403c',
    tileLine: 'rgba(120, 53, 15, 0.20)',
    beam: '#451a03',
    door: '#fed7aa',
    doorEdge: '#92400e',
    lampColor: '#fff7ed',
    envTop: [255, 244, 214],
    envHoriz: [253, 216, 154],
    envBot: [108, 92, 78],
    ambientDark: 0.04,
    stripeA: '#d97706',
    stripeB: '#fde047',
  },
  neon: {
    skyTop: '#020617',
    skyMid: '#1e1b4b',
    skyBottom: '#4338ca',
    wallTop: '#1e293b',
    wallMid: '#172033',
    wallBottom: '#0f172a',
    sideWall: '#0b1220',
    ceilingTop: '#020617',
    ceilingBot: '#1e1b4b',
    floorTop: '#1e293b',
    floorMid: '#0f172a',
    floorBottom: '#020617',
    tileLine: 'rgba(129, 140, 248, 0.22)',
    beam: '#090d16',
    door: '#334155',
    doorEdge: '#6366f1',
    lampColor: '#a5f3fc',
    envTop: [142, 168, 255],
    envHoriz: [68, 86, 162],
    envBot: [18, 24, 42],
    ambientDark: 0.22,
    stripeA: '#4f46e5',
    stripeB: '#22d3ee',
  },
};

export const RAINBOW_HEX = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#06b6d4', '#6366f1', '#ec4899'];

const STAIN_COLORS = {
  mud: [104, 72, 48],
  grass: [58, 118, 34],
  leaf: [184, 72, 22],
  dust: [152, 134, 110],
};

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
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

function hexToRgb(hex) {
  const clean = String(hex || '#888888').replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function hash2d(ix, iy) {
  let n = ix * 374761393 + iy * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967296;
}

function valueNoise2d(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy);
  const b = hash2d(ix + 1, iy);
  const c = hash2d(ix, iy + 1);
  const d = hash2d(ix + 1, iy + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm2d(x, y) {
  return valueNoise2d(x, y) * 0.56 + valueNoise2d(x * 2.13 + 7.1, y * 2.13 + 3.4) * 0.30 + valueNoise2d(x * 4.3 + 11.2, y * 4.3 + 5.7) * 0.14;
}

function buildNoiseField(w, h) {
  const data = new Float32Array(w * h);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      data[y * w + x] = fbm2d(x / 18, y / 18);
    }
  }
  return data;
}

function drawSmoothBodyPath(ctx, vehicle, left, floorY, carW, carH, steps = 64) {
  ctx.beginPath();
  const baseLine = floorY - 12;
  ctx.moveTo(left + 4, baseLine);
  // Abgerundetes Heck
  ctx.quadraticCurveTo(left, baseLine, left, floorY - sampleSmoothContour(vehicle, 0) * carH);
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const x = left + u * carW;
    const y = floorY - sampleSmoothContour(vehicle, u) * carH;
    ctx.lineTo(x, y);
  }
  // Abgerundete Front
  ctx.quadraticCurveTo(left + carW, baseLine, left + carW - 4, baseLine);
  ctx.closePath();
}

/**
 * Pixel-basiertes 3D-Lack-Baking:
 * Berechnet fuer jede Spalte die weiche Kontur, baut ein 3D-Hoehenfeld aus
 * Randabstand + Dach-Woelbung + Schweller-Rundung, leitet Normalen ab und
 * schattiert mit einheitlichem Licht von oben links, Umgebungsspiegelung,
 * Klarlack-Glanzlicht und Radkasten-/Fugen-Ambient-Occlusion.
 */
function bakeVehicleBody(vehicle, carW, carH, dpr, hallTheme) {
  const t0 = performance.now();
  const pad = 12;
  const cssW = carW + pad * 2;
  const cssH = carH + pad * 2;
  const pw = Math.round(cssW * dpr);
  const ph = Math.round(cssH * dpr);
  const canvas = makeCanvas(pw, ph);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(pw, ph);
  const px = img.data;

  const mood = HALL_MOODS[hallTheme] || HALL_MOODS.day;
  const [br, bg, bb] = hexToRgb(vehicle.bodyColor);
  const wheelR = Math.max(18, Math.min(28, carW * 0.090)) * dpr;
  const floorLocal = (cssH - pad) * dpr;
  const carLeft = pad * dpr;
  const wPx = carW * dpr;
  const hPx = carH * dpr;
  const bottomY = floorLocal - 12 * dpr;
  const wheelCy = floorLocal - wheelR + dpr;
  const w1x = carLeft + vehicle.wheelPositions[0] * wPx;
  const w2x = carLeft + vehicle.wheelPositions[1] * wPx;
  const wellR = wheelR + 5.5 * dpr;
  const wellR2 = wellR * wellR;

  // Analytische Top-/Bottom-Grenzen pro Spalte
  const topArr = new Float32Array(pw);
  const insideMask = new Uint8Array(pw * ph);
  const heightArr = new Float32Array(pw * ph);
  const edgeCorner = 8 * dpr;

  for (let x = 0; x < pw; x += 1) {
    const u = (x - carLeft) / wPx;
    if (u < 0 || u > 1) {
      topArr[x] = -1;
      continue;
    }
    const hVal = sampleSmoothContour(vehicle, u);
    const yTop = floorLocal - hVal * hPx;
    topArr[x] = yTop;

    const endDist = Math.min(x - carLeft, carLeft + wPx - x);
    const endRound = endDist < edgeCorner ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - endDist / edgeCorner, 2))) : 1;
    const isBoxy = vehicle.kind === 'dump' && u < 0.58;

    for (let y = Math.max(0, Math.floor(yTop)); y <= Math.min(ph - 1, Math.floor(bottomY)); y += 1) {
      // Radkasten-Ausschnitt
      const dx1 = x - w1x;
      const dy1 = y - wheelCy;
      const dx2 = x - w2x;
      const dy2 = y - wheelCy;
      if (dy1 < 2 * dpr && dx1 * dx1 + dy1 * dy1 < wellR2) continue;
      if (dy2 < 2 * dpr && dx2 * dx2 + dy2 * dy2 < wellR2) continue;

      const idx = y * pw + x;
      insideMask[idx] = 1;

      const span = Math.max(1, bottomY - yTop);
      const v = (y - yTop) / span; // 0 oben, 1 unten
      // 3D-Seitenprofil: oben gerundete Dach-Tumblehome, bauchige Schulter, unten Einzug
      let profile;
      if (isBoxy) {
        profile = 0.78 + Math.sin(v * Math.PI) * 0.14;
      } else if (v < 0.28) {
        const vt = v / 0.28;
        profile = 0.18 + Math.sin(vt * Math.PI * 0.5) * 0.68;
      } else if (v < 0.72) {
        const vm = (v - 0.28) / 0.44;
        profile = 0.86 + Math.sin(vm * Math.PI) * 0.14;
      } else {
        const vb = (v - 0.72) / 0.28;
        profile = 0.86 - vb * vb * 0.42;
      }

      const endFactor = isBoxy ? 0.55 + endRound * 0.45 : 0.22 + endRound * 0.78;
      heightArr[idx] = profile * endFactor;
    }
  }

  // Normalen-Berechnung + Licht + Umgebungsspiegelung + AO
  const inv255 = 1 / 255;
  const rBase = br * inv255;
  const gBase = bg * inv255;
  const bBase = bb * inv255;
  const eTopR = mood.envTop[0] * inv255;
  const eTopG = mood.envTop[1] * inv255;
  const eTopB = mood.envTop[2] * inv255;
  const eHorR = mood.envHoriz[0] * inv255;
  const eHorG = mood.envHoriz[1] * inv255;
  const eHorB = mood.envHoriz[2] * inv255;
  const eBotR = mood.envBot[0] * inv255;
  const eBotG = mood.envBot[1] * inv255;
  const eBotB = mood.envBot[2] * inv255;
  const isLightPaint = rBase + gBase + bBase > 2.2;
  const specBoost = isLightPaint ? 0.42 : 0.78;

  for (let y = 1; y < ph - 1; y += 1) {
    for (let x = 1; x < pw - 1; x += 1) {
      const idx = y * pw + x;
      if (!insideMask[idx]) continue;

      const hL = insideMask[idx - 1] ? heightArr[idx - 1] : 0;
      const hR = insideMask[idx + 1] ? heightArr[idx + 1] : 0;
      const hU = insideMask[idx - pw] ? heightArr[idx - pw] : 0;
      const hD = insideMask[idx + pw] ? heightArr[idx + pw] : 0;

      const gx = (hL - hR) * 4.6;
      const gy = (hU - hD) * 5.2;
      const gz = 1.0;
      const invLen = 1 / Math.hypot(gx, gy, gz);
      const nx = gx * invLen;
      const ny = gy * invLen;
      const nz = gz * invLen;

      // Wrapped Diffuse von oben links
      const ndl = nx * LX + ny * LY + nz * LZ;
      const diff = Math.max(0, (ndl + 0.34) / 1.34);
      // Ambient + Rim + Umgebungsspiegelung
      const refY = 2 * nz * ny - ny; // Vereinfachte Vertikal-Komponente der Spiegelung
      const tTop = Math.max(0, Math.min(1, -ny * 0.72 + 0.45));
      let envR;
      let envG;
      let envB;
      if (tTop > 0.52) {
        const k = (tTop - 0.52) / 0.48;
        envR = eHorR + (eTopR - eHorR) * k;
        envG = eHorG + (eTopG - eHorG) * k;
        envB = eHorB + (eTopB - eHorB) * k;
      } else {
        const k = tTop / 0.52;
        envR = eBotR + (eHorR - eBotR) * k;
        envG = eBotG + (eHorG - eBotG) * k;
        envB = eBotB + (eHorB - eBotB) * k;
      }

      // Klarlack-Glanzlicht (Blinn-Phong)
      const ndh = Math.max(0, nx * HX + ny * HY + nz * HZ);
      const specHard = Math.pow(ndh, 34) * specBoost;
      const specSoft = Math.pow(ndh, 7) * 0.20;
      // Fresnel-Kantenreflexion
      const fres = Math.pow(1 - Math.max(0, nz), 2.5) * (0.28 + 0.14 * Math.max(0, -refY));

      // Ambient Occlusion an Radkaesten & Unterkante
      const dx1 = x - w1x;
      const dy1 = y - wheelCy;
      const dx2 = x - w2x;
      const dy2 = y - wheelCy;
      const d1 = Math.sqrt(dx1 * dx1 + dy1 * dy1) - wellR;
      const d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) - wellR;
      const wDist = Math.min(d1, d2);
      let ao = 1;
      if (wDist < 14 * dpr) {
        ao *= 0.62 + 0.38 * Math.max(0, wDist / (14 * dpr));
      }
      const bDist = bottomY - y;
      if (bDist < 18 * dpr) {
        ao *= 0.72 + 0.28 * Math.max(0, bDist / (18 * dpr));
      }

      const shade = (0.34 + 0.74 * diff) * ao;
      const envMix = 0.18 + fres * 0.45;
      const o = idx * 4;
      px[o] = clampByte((rBase * shade * (1 - envMix) + envR * envMix + specHard + specSoft) * 255);
      px[o + 1] = clampByte((gBase * shade * (1 - envMix) + envG * envMix + specHard + specSoft) * 255);
      px[o + 2] = clampByte((bBase * shade * (1 - envMix) + envB * envMix + specHard + specSoft) * 255);
      px[o + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  // Vektor-Feindetails in hoher Aufloesung darueber zeichnen (Scheiben, Chrom, Leuchten, Aufbauten)
  ctx.save();
  ctx.scale(dpr, dpr);
  const left = pad;
  const fY = cssH - pad;

  ctx.save();
  drawSmoothBodyPath(ctx, vehicle, left, fY, carW, carH, 72);
  ctx.clip();

  // Chrom-Leiste / Design-Sicke
  const beltY = fY - carH * 0.46;
  const chromeG = ctx.createLinearGradient(0, beltY - 2, 0, beltY + 3);
  chromeG.addColorStop(0, '#f8fafc');
  chromeG.addColorStop(0.42, '#475569');
  chromeG.addColorStop(0.58, '#e2e8f0');
  chromeG.addColorStop(1, '#1e293b');

  // Fahrzeugspezifische Auspraegungen
  if (vehicle.hasBeacon) {
    // Feuerwehr: Dachreling, Reflektorstreifen, 3 Rolllaeden
    ctx.fillStyle = '#94a3b8';
    roundRect(ctx, left + carW * 0.08, fY - carH * 0.99, carW * 0.56, 5, 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(left, fY - carH * 0.41, carW, carH * 0.13);
    ctx.fillStyle = chromeG;
    ctx.fillRect(left, fY - carH * 0.42, carW, 2.5);
    for (let ri = 0; ri < 3; ri += 1) {
      const rx = left + carW * (0.08 + ri * 0.19);
      const rw = carW * 0.165;
      const ry = fY - carH * 0.83;
      const rh = carH * 0.35;
      const rg = ctx.createLinearGradient(0, ry, 0, ry + rh);
      rg.addColorStop(0, '#e2e8f0');
      rg.addColorStop(0.5, '#94a3b8');
      rg.addColorStop(1, '#475569');
      roundRect(ctx, rx, ry, rw, rh, 3);
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.lineWidth = 1;
      for (let ly = ry + 6; ly < ry + rh - 5; ly += 5.5) {
        ctx.beginPath();
        ctx.moveTo(rx + 2, ly);
        ctx.lineTo(rx + rw - 2, ly);
        ctx.stroke();
      }
      ctx.fillStyle = '#0f172a';
      roundRect(ctx, rx + rw * 0.28, ry + rh - 6, rw * 0.44, 3, 1);
      ctx.fill();
    }
  } else if (vehicle.kind === 'dump') {
    const bedG = ctx.createLinearGradient(0, fY - carH * 0.92, 0, fY - carH * 0.44);
    bedG.addColorStop(0, '#94a3b8');
    bedG.addColorStop(0.45, '#475569');
    bedG.addColorStop(1, '#1e293b');
    ctx.fillStyle = bedG;
    ctx.fillRect(left + carW * 0.03, fY - carH * 0.91, carW * 0.56, carH * 0.46);
    for (let rx = left + carW * 0.09; rx < left + carW * 0.56; rx += carW * 0.105) {
      ctx.fillStyle = '#334155';
      ctx.fillRect(rx, fY - carH * 0.89, 5, carH * 0.42);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(rx, fY - carH * 0.89, 1.5, carH * 0.42);
    }
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(left + carW * 0.03, fY - carH * 0.49, carW * 0.56, carH * 0.06);
  } else if (vehicle.kind === 'van') {
    ctx.fillStyle = vehicle.accentColor;
    ctx.fillRect(left, fY - carH * 0.42, carW, carH * 0.085);
    ctx.fillStyle = chromeG;
    ctx.fillRect(left + carW * 0.12, fY - carH * 0.48, carW * 0.36, 3);
  } else if (vehicle.kind === 'pickup') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(left + carW * 0.02, fY - carH * 0.59, carW * 0.37, 6);
    ctx.strokeStyle = chromeG;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(left + carW * 0.37, fY - carH * 0.57);
    ctx.lineTo(left + carW * 0.41, fY - carH * 0.88);
    ctx.stroke();
    ctx.fillStyle = chromeG;
    ctx.fillRect(left + 4, beltY, carW - 8, 2.5);
  } else {
    ctx.fillStyle = chromeG;
    ctx.fillRect(left + 6, beltY, carW - 12, 2.5);
    if (vehicle.kind === 'suv') {
      ctx.fillStyle = '#1e293b';
      roundRect(ctx, left + carW * 0.16, fY - carH * 0.99, carW * 0.42, 4.5, 2);
      ctx.fill();
    }
  }

  // Tuerfugen & Chrom-Griffe
  if (vehicle.kind !== 'dump' && vehicle.kind !== 'firetruck') {
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
    ctx.lineWidth = 1.4;
    const dx1 = vehicle.kind === 'pickup' ? left + carW * 0.42 : left + carW * 0.25;
    const dx2 = vehicle.kind === 'pickup' ? left + carW * 0.69 : left + carW * 0.48;
    ctx.beginPath();
    ctx.moveTo(dx1, fY - carH * 0.78);
    ctx.lineTo(dx1, fY - 18);
    ctx.moveTo(dx2, fY - carH * 0.81);
    ctx.lineTo(dx2, fY - 18);
    ctx.stroke();
    ctx.fillStyle = chromeG;
    roundRect(ctx, dx2 - 14, fY - carH * 0.47 - 2, 11, 4, 2);
    ctx.fill();
  }

  // Stoßfänger vorne & hinten + Seitenschweller
  const bumperG = ctx.createLinearGradient(0, fY - 26, 0, fY - 12);
  bumperG.addColorStop(0, '#475569');
  bumperG.addColorStop(0.5, '#1e293b');
  bumperG.addColorStop(1, '#020617');
  ctx.fillStyle = bumperG;
  roundRect(ctx, left - 2, fY - 25, 19, 13, 4);
  ctx.fill();
  roundRect(ctx, left + carW - 24, fY - 25, 26, 13, 4);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(left + carW * 0.14, fY - 17, carW * 0.72, 5);

  // Getoente Scheiben mit Innenraum-Silhouette & Spiegelung
  const drawWin = (wx, wy, ww, wh, rad, hasSeat = true) => {
    ctx.save();
    roundRect(ctx, wx, wy, ww, wh, rad);
    const wg = ctx.createLinearGradient(wx, wy, wx + ww * 0.4, wy + wh);
    wg.addColorStop(0, '#0f172a');
    wg.addColorStop(0.32, '#1e3a5f');
    wg.addColorStop(0.70, '#38bdf8');
    wg.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = wg;
    ctx.fill();
    ctx.clip();
    if (hasSeat) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
      roundRect(ctx, wx + ww * 0.16, wy + wh * 0.44, ww * 0.28, wh * 0.62, 5);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.40)';
    ctx.beginPath();
    ctx.moveTo(wx + ww * 0.08, wy);
    ctx.lineTo(wx + ww * 0.36, wy);
    ctx.lineTo(wx + ww * 0.08, wy + wh);
    ctx.lineTo(wx - ww * 0.12, wy + wh);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(wx + ww * 0.48, wy);
    ctx.lineTo(wx + ww * 0.60, wy);
    ctx.lineTo(wx + ww * 0.32, wy + wh);
    ctx.lineTo(wx + ww * 0.20, wy + wh);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    roundRect(ctx, wx, wy, ww, wh, rad);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.0;
    ctx.stroke();
  };

  if (vehicle.kind === 'firetruck' || vehicle.kind === 'dump') {
    drawWin(left + carW * 0.69, fY - carH * 0.86, carW * 0.23, carH * 0.29, 7, true);
  } else if (vehicle.kind === 'pickup') {
    drawWin(left + carW * 0.44, fY - carH * 0.85, carW * 0.24, carH * 0.26, 7, true);
  } else if (vehicle.kind === 'beetle') {
    drawWin(left + carW * 0.24, fY - carH * 0.78, carW * 0.22, carH * 0.24, 11, false);
    drawWin(left + carW * 0.49, fY - carH * 0.82, carW * 0.21, carH * 0.26, 11, true);
  } else {
    drawWin(left + carW * 0.21, fY - carH * 0.82, carW * 0.24, carH * 0.25, 7, false);
    drawWin(left + carW * 0.48, fY - carH * 0.82, carW * 0.25, carH * 0.25, 7, true);
  }

  // Rueckleuchte & LED-Scheinwerfer
  roundRect(ctx, left + 1, fY - carH * 0.46, 13, 12, 3);
  ctx.fillStyle = '#dc2626';
  ctx.fill();
  ctx.fillStyle = '#fca5a5';
  ctx.fillRect(left + 3, fY - carH * 0.44, 7, 3);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(left + 2, fY - carH * 0.44 + 6, 9, 3);

  roundRect(ctx, left + carW - 19, fY - carH * 0.45, 18, 11, 3);
  ctx.fillStyle = '#e0f2fe';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(left + carW - 16, fY - carH * 0.43, 12, 3.2);

  ctx.restore();

  // Saubere Aussenkontur & Radlauf-Blenden
  drawSmoothBodyPath(ctx, vehicle, left, fY, carW, carH, 72);
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.stroke();

  // Seitenspiegel
  const mirrorX = vehicle.kind === 'firetruck' || vehicle.kind === 'dump' ? left + carW * 0.89 : left + carW * 0.71;
  roundRect(ctx, mirrorX, fY - carH * 0.56, 10, 7, 3);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(mirrorX + 2, fY - carH * 0.55, 6, 2);

  // Radkasten-Tiefe
  const wrCss = Math.max(18, Math.min(28, carW * 0.090));
  for (const wu of vehicle.wheelPositions) {
    const wx = left + wu * carW;
    ctx.fillStyle = '#0b1220';
    ctx.beginPath();
    ctx.arc(wx, fY - wrCss, wrCss + 4.5, Math.PI, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(wx, fY - wrCss, wrCss + 5.2, Math.PI + 0.14, TAU - 0.14);
    ctx.stroke();
  }

  // Blaulicht-Gehaeuse auf dem Feuerwehrdach
  if (vehicle.hasBeacon) {
    const bx = left + carW * 0.80;
    const by = fY - carH * 0.96 - 10;
    ctx.fillStyle = '#1e293b';
    roundRect(ctx, bx - 12, by + 7, 24, 4, 2);
    ctx.fill();
    const bg = ctx.createLinearGradient(bx - 10, by, bx + 10, by + 9);
    bg.addColorStop(0, '#7dd3fc');
    bg.addColorStop(0.55, '#0284c7');
    bg.addColorStop(1, '#0c4a6e');
    roundRect(ctx, bx - 10, by, 20, 9, 4.5);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillRect(bx - 6, by + 1.5, 7, 2.2);
  }

  ctx.restore();
  return { canvas, pad, cssW, cssH, bakeMs: performance.now() - t0 };
}

/**
 * 2-Ebenen-Rad-Sprites:
 * - spinCanvas: dreht exakt mit der Fahrstrecke (Reifenprofil, Tiefbett, 5-Speichen-Felge)
 * - overlayCanvas: steht fest (Bremsscheibe, Sattel, Glanzlicht oben links, Radkastenschatten)
 */
function bakeWheelSprites(wheelR, dpr, accentCaliper = '#ef4444') {
  const sizeCss = wheelR * 2 + 6;
  const sizePx = Math.round(sizeCss * dpr);
  const spinCanvas = makeCanvas(sizePx, sizePx);
  const sctx = spinCanvas.getContext('2d');
  sctx.scale(dpr, dpr);
  const c = sizeCss / 2;

  // Matter Reifen mit feinem Profil
  sctx.beginPath();
  sctx.arc(c, c, wheelR, 0, TAU);
  sctx.fillStyle = '#1e293b';
  sctx.fill();
  sctx.strokeStyle = '#020617';
  sctx.lineWidth = 1.6;
  sctx.stroke();

  sctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
  sctx.lineWidth = 1.6;
  for (let i = 0; i < 18; i += 1) {
    const a = (i * TAU) / 18;
    sctx.beginPath();
    sctx.moveTo(c + Math.cos(a) * (wheelR - 3.2), c + Math.sin(a) * (wheelR - 3.2));
    sctx.lineTo(c + Math.cos(a) * wheelR, c + Math.sin(a) * wheelR);
    sctx.stroke();
  }

  // Tiefbett-Alufelge
  sctx.beginPath();
  sctx.arc(c, c, wheelR * 0.62, 0, TAU);
  sctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
  sctx.fill();
  sctx.strokeStyle = '#cbd5e1';
  sctx.lineWidth = 2.0;
  sctx.stroke();

  // 5 plastische Speichen
  for (let i = 0; i < 5; i += 1) {
    const a = (i * TAU) / 5;
    sctx.save();
    sctx.translate(c, c);
    sctx.rotate(a);
    sctx.fillStyle = '#e2e8f0';
    roundRect(sctx, -2.6, -wheelR * 0.58, 5.2, wheelR * 0.44, 2);
    sctx.fill();
    sctx.fillStyle = '#64748b';
    sctx.fillRect(0.6, -wheelR * 0.54, 1.8, wheelR * 0.36);
    sctx.restore();
  }

  // Radnabe & Schrauben
  sctx.beginPath();
  sctx.arc(c, c, wheelR * 0.19, 0, TAU);
  sctx.fillStyle = '#94a3b8';
  sctx.fill();
  sctx.fillStyle = '#1e293b';
  for (let i = 0; i < 5; i += 1) {
    const a = (i * TAU) / 5 + 0.3;
    sctx.beginPath();
    sctx.arc(c + Math.cos(a) * wheelR * 0.11, c + Math.sin(a) * wheelR * 0.11, 1.2, 0, TAU);
    sctx.fill();
  }

  // Feststehende Overlay-Ebene: Bremsscheibe/Sattel + stehendes Licht von oben links
  const overlayCanvas = makeCanvas(sizePx, sizePx);
  const octx = overlayCanvas.getContext('2d');
  octx.scale(dpr, dpr);

  // Innerer Brems-Kern (nur leicht sichtbar zwischen Speichen)
  octx.beginPath();
  octx.arc(c, c, wheelR * 0.44, 0, TAU);
  octx.strokeStyle = 'rgba(100, 116, 139, 0.32)';
  octx.lineWidth = 4;
  octx.stroke();

  octx.fillStyle = accentCaliper;
  octx.globalAlpha = 0.72;
  octx.beginPath();
  octx.arc(c + wheelR * 0.24, c - wheelR * 0.14, wheelR * 0.14, -0.7, 1.2);
  octx.fill();
  octx.globalAlpha = 1;

  // Stehender Reifen-Glanz oben links
  const gloss = octx.createRadialGradient(c - wheelR * 0.36, c - wheelR * 0.36, 1, c, c, wheelR);
  gloss.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
  gloss.addColorStop(0.45, 'rgba(255, 255, 255, 0.05)');
  gloss.addColorStop(0.75, 'rgba(2, 6, 23, 0)');
  gloss.addColorStop(1, 'rgba(2, 6, 23, 0.48)');
  octx.beginPath();
  octx.arc(c, c, wheelR, 0, TAU);
  octx.fillStyle = gloss;
  octx.fill();

  return { spinCanvas, overlayCanvas, sizeCss };
}

function createBubbleSprite() {
  const off = makeCanvas(64, 64);
  const c = off.getContext('2d');
  const bg = c.createRadialGradient(24, 22, 2, 32, 32, 28);
  bg.addColorStop(0, 'rgba(255, 255, 255, 0.20)');
  bg.addColorStop(0.62, 'rgba(224, 242, 254, 0.12)');
  bg.addColorStop(0.84, 'rgba(125, 211, 252, 0.44)');
  bg.addColorStop(0.93, 'rgba(244, 114, 182, 0.48)');
  bg.addColorStop(1, 'rgba(255, 255, 255, 0.88)');
  c.fillStyle = bg;
  c.beginPath();
  c.arc(32, 32, 28, 0, TAU);
  c.fill();
  c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  c.lineWidth = 1.8;
  c.stroke();
  c.fillStyle = 'rgba(255, 255, 255, 0.96)';
  c.beginPath();
  c.ellipse(21, 19, 5.5, 3.0, -0.6, 0, TAU);
  c.fill();
  return off;
}

function createMistSprite() {
  const off = makeCanvas(64, 64);
  const c = off.getContext('2d');
  const g = c.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
  g.addColorStop(0.46, 'rgba(224, 242, 254, 0.24)');
  g.addColorStop(1, 'rgba(186, 230, 253, 0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(32, 32, 30, 0, TAU);
  c.fill();
  return off;
}

function createSparkleSprite() {
  const off = makeCanvas(48, 48);
  const c = off.getContext('2d');
  const g = c.createRadialGradient(24, 24, 1, 24, 24, 22);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  g.addColorStop(0.32, 'rgba(254, 240, 138, 0.62)');
  g.addColorStop(1, 'rgba(254, 240, 138, 0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(24, 24, 22, 0, TAU);
  c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.moveTo(24, 4);
  c.lineTo(27.2, 20.8);
  c.lineTo(44, 24);
  c.lineTo(27.2, 27.2);
  c.lineTo(24, 44);
  c.lineTo(20.8, 27.2);
  c.lineTo(4, 24);
  c.lineTo(20.8, 20.8);
  c.closePath();
  c.fill();
  return off;
}

/** 3 Groessen dichter, opaker Schaumballen mit Licht von oben links. */
function bakeFoamPuffs(colorMode) {
  const tints = {
    white: ['#ffffff', '#e2e8f0', '#cbd5e1'],
    pink: ['#fdf2f8', '#f9a8d4', '#db2777'],
    blue: ['#f0f9ff', '#7dd3fc', '#0284c7'],
    rainbow: ['#fef9c3', '#f9a8d4', '#60a5fa'],
  };
  const [hi, mid, lo] = tints[colorMode] || tints.white;
  return [18, 28, 40].map((dim) => {
    const c = makeCanvas(dim, dim);
    const ctx = c.getContext('2d');
    const r = dim * 0.44;
    const g = ctx.createRadialGradient(dim * 0.36, dim * 0.32, r * 0.1, dim * 0.5, dim * 0.5, r);
    g.addColorStop(0, hi);
    g.addColorStop(0.62, mid);
    g.addColorStop(1, lo);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(dim / 2, dim / 2, r, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.80)';
    ctx.beginPath();
    ctx.ellipse(dim * 0.38, dim * 0.32, r * 0.32, r * 0.16, -0.45, 0, TAU);
    ctx.fill();
    return c;
  });
}

function createLightWashSprite(colorHex) {
  const off = makeCanvas(128, 128);
  const c = off.getContext('2d');
  const [r, g, b] = hexToRgb(colorHex);
  const grad = c.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, `rgba(${r},${g},${b},0.65)`);
  grad.addColorStop(0.5, `rgba(${r},${g},${b},0.22)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  c.fillStyle = grad;
  c.fillRect(0, 0, 128, 128);
  return off;
}

/** 16 vorgerenderte Drehbilder einer weichen Textil-Dachwalze (kein Zackenstern). */
function bakeRollerSprites(radiusCss, dpr) {
  const pad = 8;
  const sizeCss = (radiusCss + pad) * 2;
  const sizePx = Math.round(sizeCss * dpr);
  const frames = [];
  const totalFrames = 16;

  for (let f = 0; f < totalFrames; f += 1) {
    const phase = (f / totalFrames) * TAU;
    const c = makeCanvas(sizePx, sizePx);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    const cx = sizeCss / 2;
    const cy = sizeCss / 2;

    // Weicher Textil-Grundkoerper mit Licht von oben links
    const baseG = ctx.createRadialGradient(cx - radiusCss * 0.3, cy - radiusCss * 0.3, 2, cx, cy, radiusCss);
    baseG.addColorStop(0, '#bae6fd');
    baseG.addColorStop(0.5, '#0284c7');
    baseG.addColorStop(1, '#0c4a6e');
    ctx.beginPath();
    ctx.arc(cx, cy, radiusCss * 0.94, 0, TAU);
    ctx.fillStyle = baseG;
    ctx.fill();

    // 22 breite, weich ueberlappende Stofflappen (gebogen mit Rotation)
    const flaps = 22;
    for (let i = 0; i < flaps; i += 1) {
      const a = phase + (i * TAU) / flaps;
      const lit = Math.max(0, -(Math.cos(a) * LX + Math.sin(a) * LY));
      const isAlt = i % 3 === 0;
      const isPink = i % 5 === 0;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      const baseHex = isPink ? '#be185d' : isAlt ? '#e2e8f0' : '#0369a1';
      const [rr, gg, bb] = hexToRgb(baseHex);
      const shade = 0.62 + lit * 0.50;
      ctx.fillStyle = `rgb(${clampByte(rr * shade)},${clampByte(gg * shade)},${clampByte(bb * shade)})`;
      ctx.beginPath();
      ctx.moveTo(0, -radiusCss * 0.30);
      ctx.quadraticCurveTo(radiusCss * 0.34, -radiusCss * 0.62, radiusCss * 0.24, -radiusCss * 1.02);
      ctx.lineTo(-radiusCss * 0.14, -radiusCss * 0.98);
      ctx.quadraticCurveTo(-radiusCss * 0.08, -radiusCss * 0.62, -radiusCss * 0.12, -radiusCss * 0.30);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Dunkle Endscheibe / Welle
    const hubG = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, radiusCss * 0.34);
    hubG.addColorStop(0, '#94a3b8');
    hubG.addColorStop(1, '#0f172a');
    ctx.beginPath();
    ctx.arc(cx, cy, radiusCss * 0.34, 0, TAU);
    ctx.fillStyle = hubG;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    frames.push(c);
  }

  // Schlaff haengende Ruhe-Walze (wenn Drehzahl 0)
  const idleCanvas = makeCanvas(sizePx, sizePx);
  const ictx = idleCanvas.getContext('2d');
  ictx.scale(dpr, dpr);
  const ic = sizeCss / 2;
  for (let i = -5; i <= 5; i += 1) {
    const ox = i * (radiusCss * 0.15);
    const col = i % 3 === 0 ? '#cbd5e1' : i % 2 === 0 ? '#0284c7' : '#be185d';
    ictx.fillStyle = col;
    roundRect(ictx, ic + ox - 5, ic - radiusCss * 0.35, 10, radiusCss * 1.18, 4);
    ictx.fill();
  }
  ictx.beginPath();
  ictx.arc(ic, ic, radiusCss * 0.34, 0, TAU);
  ictx.fillStyle = '#1e293b';
  ictx.fill();

  return { frames, idleCanvas, sizeCss, radiusCss };
}

/** Senkrechte vorgerenderte Textil-Saeule fuer Seitenbuersten. */
function bakeSideBrushSprite(wCss, hCss, dpr) {
  const pw = Math.round(wCss * dpr);
  const ph = Math.round(hCss * dpr);
  const c = makeCanvas(pw, ph);
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  const rows = 16;
  const rh = hCss / rows;
  for (let i = 0; i < rows; i += 1) {
    const y = i * rh;
    const isLight = i % 2 === 0;
    const g = ctx.createLinearGradient(0, y, wCss, y);
    g.addColorStop(0, isLight ? '#64748b' : '#0c4a6e');
    g.addColorStop(0.32, isLight ? '#f8fafc' : '#38bdf8');
    g.addColorStop(0.70, isLight ? '#cbd5e1' : '#0284c7');
    g.addColorStop(1, isLight ? '#475569' : '#082f49');
    ctx.fillStyle = g;
    roundRect(ctx, 2, y + 0.5, wCss - 4, Math.max(4, rh - 1), 3);
    ctx.fill();
  }
  return c;
}

/** Hallen-Hintergrund mit gemeinsamem Fluchtpunkt, Fliesen-Variation, Kalk & Feuchte. */
function bakeHallBackdrop(width, height, dpr, hallTheme) {
  const off = makeCanvas(width * dpr, height * dpr);
  const c = off.getContext('2d');
  c.scale(dpr, dpr);

  const mood = HALL_MOODS[hallTheme] || HALL_MOODS.day;
  const floorY = height * 0.84;
  const vpX = width * 0.5;
  const vpY = floorY - height * 0.34;
  const backInsetX = width * 0.08;
  const backTopY = height * 0.08;
  const backBotY = floorY - height * 0.04;
  const backW = width - backInsetX * 2;
  const backH = backBotY - backTopY;
  const isNeon = hallTheme === 'neon';

  // Rueckwand
  const wg = c.createLinearGradient(0, backTopY, 0, backBotY);
  wg.addColorStop(0, mood.wallTop);
  wg.addColorStop(0.55, mood.wallMid);
  wg.addColorStop(1, mood.wallBottom);
  c.fillStyle = wg;
  c.fillRect(backInsetX, backTopY, backW, backH);

  // Fliesen mit leichten Farbunterschieden
  const cols = 11;
  const rows = 14;
  const tw = backW / cols;
  const th = backH / rows;
  for (let r = 0; r < rows; r += 1) {
    for (let cl = 0; cl < cols; cl += 1) {
      const n = hash2d(cl * 3 + 1, r * 5 + 2);
      if (n > 0.58) {
        c.fillStyle = isNeon ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.18)';
        c.fillRect(backInsetX + cl * tw, backTopY + r * th, tw, th);
      } else if (n < 0.25) {
        c.fillStyle = isNeon ? 'rgba(0,0,0,0.16)' : 'rgba(15,23,42,0.045)';
        c.fillRect(backInsetX + cl * tw, backTopY + r * th, tw, th);
      }
    }
  }
  c.strokeStyle = mood.tileLine;
  c.lineWidth = 1;
  c.beginPath();
  for (let cl = 0; cl <= cols; cl += 1) {
    c.moveTo(backInsetX + cl * tw, backTopY);
    c.lineTo(backInsetX + cl * tw, backBotY);
  }
  for (let r = 0; r <= rows; r += 1) {
    c.moveTo(backInsetX, backTopY + r * th);
    c.lineTo(backInsetX + backW, backTopY + r * th);
  }
  c.stroke();

  // Feuchte & Kalkspuren am Sockel
  const dampY = backBotY - 78;
  const dampG = c.createLinearGradient(0, dampY, 0, backBotY);
  dampG.addColorStop(0, 'rgba(15, 23, 42, 0)');
  dampG.addColorStop(1, isNeon ? 'rgba(2, 6, 23, 0.55)' : 'rgba(30, 58, 138, 0.20)');
  c.fillStyle = dampG;
  c.fillRect(backInsetX, dampY, backW, 78);

  c.fillStyle = isNeon ? 'rgba(203,213,225,0.05)' : 'rgba(255,255,255,0.20)';
  for (let k = 0; k < 6; k += 1) {
    const kx = backInsetX + hash2d(k, 17) * backW;
    const kh = 24 + hash2d(k, 23) * 44;
    c.fillRect(kx, backBotY - kh, 2.2, kh);
  }

  // Farbstreifen
  const stripeY = dampY - 2;
  c.fillStyle = mood.stripeA;
  c.fillRect(backInsetX, stripeY, backW, 10);
  c.fillStyle = mood.stripeB;
  c.fillRect(backInsetX, stripeY + 10, backW, 4);

  // Fenster in der Rueckwand (breite Industrie-Oberlichter)
  const winY = backTopY + backH * 0.14;
  const winH = backH * 0.145;
  const winGap = backW * 0.05;
  const winW = (backW - winGap * 4) / 3;
  for (let i = 0; i < 3; i += 1) {
    const wx = backInsetX + winGap + i * (winW + winGap);
    c.save();
    roundRect(c, wx, winY, winW, winH, 8);
    c.clip();
    const sg = c.createLinearGradient(0, winY, 0, winY + winH);
    sg.addColorStop(0, mood.skyTop);
    sg.addColorStop(0.65, mood.skyMid);
    sg.addColorStop(1, mood.skyBottom);
    c.fillStyle = sg;
    c.fillRect(wx, winY, winW, winH);
    if (isNeon) {
      c.fillStyle = '#fef08a';
      for (let s = 0; s < 5; s += 1) {
        c.beginPath();
        c.arc(wx + hash2d(i * 9 + s, 3) * winW, winY + hash2d(i * 13 + s, 5) * winH * 0.65, 1.3, 0, TAU);
        c.fill();
      }
    } else {
      c.fillStyle = 'rgba(255,255,255,0.68)';
      c.beginPath();
      c.arc(wx + winW * 0.36, winY + winH * 0.36, 10, 0, TAU);
      c.arc(wx + winW * 0.50, winY + winH * 0.32, 9, 0, TAU);
      c.fill();
    }
    // Glasreflexion von oben links
    c.fillStyle = 'rgba(255,255,255,0.22)';
    c.beginPath();
    c.moveTo(wx + winW * 0.1, winY);
    c.lineTo(wx + winW * 0.32, winY);
    c.lineTo(wx + winW * 0.04, winY + winH);
    c.lineTo(wx - winW * 0.1, winY + winH);
    c.closePath();
    c.fill();
    c.restore();

    roundRect(c, wx, winY, winW, winH, 8);
    c.strokeStyle = mood.beam;
    c.lineWidth = 2.8;
    c.stroke();
  }

  // Stahl-Wasserleitungen
  for (const py of [backTopY + backH * 0.45, backTopY + backH * 0.49]) {
    const pg = c.createLinearGradient(0, py - 2.5, 0, py + 3);
    pg.addColorStop(0, '#e2e8f0');
    pg.addColorStop(0.5, '#64748b');
    pg.addColorStop(1, '#1e293b');
    c.fillStyle = pg;
    c.fillRect(backInsetX, py - 2.5, backW, 5);
  }

  // Perspektivische Seitenwaende & Decke
  const swL = c.createLinearGradient(0, 0, backInsetX, 0);
  swL.addColorStop(0, '#334155');
  swL.addColorStop(1, mood.sideWall);
  c.fillStyle = swL;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(backInsetX, backTopY);
  c.lineTo(backInsetX, backBotY);
  c.lineTo(0, floorY);
  c.closePath();
  c.fill();

  const swR = c.createLinearGradient(width - backInsetX, 0, width, 0);
  swR.addColorStop(0, mood.sideWall);
  swR.addColorStop(1, '#334155');
  c.fillStyle = swR;
  c.beginPath();
  c.moveTo(width, 0);
  c.lineTo(width - backInsetX, backTopY);
  c.lineTo(width - backInsetX, backBotY);
  c.lineTo(width, floorY);
  c.closePath();
  c.fill();

  // Decke mit Lichtkegeln
  const cg = c.createLinearGradient(0, 0, 0, backTopY);
  cg.addColorStop(0, mood.ceilingTop);
  cg.addColorStop(1, mood.ceilingBot);
  c.fillStyle = cg;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(width, 0);
  c.lineTo(width - backInsetX, backTopY);
  c.lineTo(backInsetX, backTopY);
  c.closePath();
  c.fill();

  for (let i = 0; i < 3; i += 1) {
    const lx = backInsetX + backW * (0.2 + i * 0.3);
    const cone = c.createLinearGradient(lx, backTopY, lx, height * 0.62);
    cone.addColorStop(0, isNeon ? 'rgba(165,243,252,0.20)' : 'rgba(255,255,255,0.20)');
    cone.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = cone;
    c.beginPath();
    c.moveTo(lx - 24, backTopY);
    c.lineTo(lx + 24, backTopY);
    c.lineTo(lx + 78, height * 0.62);
    c.lineTo(lx - 78, height * 0.62);
    c.closePath();
    c.fill();
    roundRect(c, lx - 26, backTopY - 4, 52, 7, 3);
    c.fillStyle = mood.lampColor;
    c.fill();
  }

  // Boden mit Fluchtpunkt-Fugen
  const fg = c.createLinearGradient(0, backBotY, 0, height);
  fg.addColorStop(0, mood.floorTop);
  fg.addColorStop(0.28, mood.floorMid);
  fg.addColorStop(1, mood.floorBottom);
  c.fillStyle = fg;
  c.fillRect(0, backBotY, width, height - backBotY);

  c.strokeStyle = 'rgba(15, 23, 42, 0.20)';
  c.lineWidth = 1.2;
  c.beginPath();
  for (let i = 0; i <= 6; i += 1) {
    const bx = (i / 6) * width;
    c.moveTo(vpX + (bx - vpX) * 0.42, backBotY);
    c.lineTo(bx, height);
  }
  c.stroke();

  // Edelstahl-Gully
  const gullyX = width * 0.18;
  const gullyW = width * 0.64;
  const gullyY = floorY + 12;
  const gullyH = 19;
  roundRect(c, gullyX, gullyY, gullyW, gullyH, 4);
  c.fillStyle = '#090f1a';
  c.fill();
  for (let gx = gullyX + 10; gx < gullyX + gullyW - 6; gx += 11) {
    c.fillStyle = '#64748b';
    c.fillRect(gx, gullyY + 2, 2.5, gullyH - 4);
  }
  c.strokeStyle = '#94a3b8';
  c.lineWidth = 1.8;
  c.stroke();

  // Portalschiene
  c.fillStyle = '#1e293b';
  c.fillRect(0, floorY + 1, width, 8);
  c.fillStyle = '#cbd5e1';
  c.fillRect(0, floorY + 3, width, 3);

  return { canvas: off, vpX, vpY, backInsetX, backTopY, backBotY, floorY };
}

/** Cockpit-Armaturenbrett & Lenkrad einmalig vorgerendert. */
function bakeCockpit(width, height, dashY, dpr, bodyColor) {
  const c = makeCanvas(width * dpr, height * dpr);
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);

  // Gepolsterte anthrazitfarbene A-Saeulen (keine roten Flaechen)
  const pGradL = ctx.createLinearGradient(0, 0, width * 0.11, 0);
  pGradL.addColorStop(0, '#0f172a');
  pGradL.addColorStop(0.75, '#334155');
  pGradL.addColorStop(1, '#1e293b');
  ctx.fillStyle = pGradL;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width * 0.11, 0);
  ctx.lineTo(width * 0.02, dashY + 12);
  ctx.lineTo(0, dashY + 12);
  ctx.closePath();
  ctx.fill();

  const pGradR = ctx.createLinearGradient(width * 0.89, 0, width, 0);
  pGradR.addColorStop(0, '#1e293b');
  pGradR.addColorStop(0.25, '#334155');
  pGradR.addColorStop(1, '#0f172a');
  ctx.fillStyle = pGradR;
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width * 0.89, 0);
  ctx.lineTo(width * 0.98, dashY + 12);
  ctx.lineTo(width, dashY + 12);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, 24);

  // Genarbtes Armaturenbrett
  const dg = ctx.createLinearGradient(0, dashY - 12, 0, height);
  dg.addColorStop(0, '#475569');
  dg.addColorStop(0.16, '#1e293b');
  dg.addColorStop(1, '#020617');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(0, dashY + 4);
  ctx.quadraticCurveTo(width * 0.5, dashY - 12, width, dashY + 4);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Feine Leder-Narbung
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 240; i += 1) {
    const nx = hash2d(i, 41) * width;
    const ny = dashY + 2 + hash2d(i, 53) * (height - dashY - 6);
    ctx.fillRect(nx, ny, 2, 1.2);
  }

  // Instrumente mit Glas-Reflex
  const gaugeR = Math.min(25, width * 0.062);
  const drawGauge = (gx, gy, accent) => {
    ctx.beginPath();
    ctx.arc(gx, gy, gaugeR, 0, TAU);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    for (let k = 0; k < 7; k += 1) {
      const a = Math.PI * 0.8 + (k / 6) * Math.PI * 1.4;
      ctx.strokeStyle = k === 6 ? '#ef4444' : '#cbd5e1';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(a) * (gaugeR - 6), gy + Math.sin(a) * (gaugeR - 6));
      ctx.lineTo(gx + Math.cos(a) * (gaugeR - 2), gy + Math.sin(a) * (gaugeR - 2));
      ctx.stroke();
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(Math.PI * 1.05) * (gaugeR - 7), gy + Math.sin(Math.PI * 1.05) * (gaugeR - 7));
    ctx.stroke();
    // Glas-Reflex
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.arc(gx - 3, gy - 4, gaugeR * 0.65, -2.5, -0.4);
    ctx.fill();
  };
  drawGauge(width * 0.21, dashY + gaugeR + 18, '#38bdf8');
  drawGauge(width * 0.79, dashY + gaugeR + 18, '#ef4444');

  // Rueckspiegel
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(width / 2 - 4, 22, 8, 54);
  roundRect(ctx, width / 2 - 46, 72, 92, 26, 8);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const mg = ctx.createLinearGradient(width / 2 - 40, 76, width / 2 + 40, 94);
  mg.addColorStop(0, '#1e293b');
  mg.addColorStop(0.5, '#64748b');
  mg.addColorStop(1, '#0f172a');
  roundRect(ctx, width / 2 - 40, 76, 80, 18, 5);
  ctx.fillStyle = mg;
  ctx.fill();

  return { canvas: c, bodyColor };
}

export function createCarwashArt() {
  const carCache = new Map(); // LRU limit MAX_CAR_CACHE = 3
  const wheelCache = new Map();
  const hallCache = new Map();
  const rollerCache = new Map();
  const sideBrushCache = new Map();
  const foamPuffCache = new Map();
  const lightWashCache = new Map();
  const cockpitCache = new Map();
  let noiseField = null;
  let noiseW = 0;
  let noiseH = 0;
  let dirtCanvas = null;
  let dirtLayerKey = '';
  let dirtLastDrawMs = 0;
  let reflectionCanvas = null;
  let windshieldCanvas = null;
  let idleBakeTimer = 0;
  let lastBakeMs = 0;

  const bubbleSprite = createBubbleSprite();
  const mistSprite = createMistSprite();
  const sparkleSprite = createSparkleSprite();

  function getFoamPuffs(colorMode) {
    if (!foamPuffCache.has(colorMode)) {
      foamPuffCache.set(colorMode, bakeFoamPuffs(colorMode));
    }
    return foamPuffCache.get(colorMode);
  }

  function getLightWash(hex) {
    if (!lightWashCache.has(hex)) {
      lightWashCache.set(hex, createLightWashSprite(hex));
    }
    return lightWashCache.get(hex);
  }

  function getVehicleSprite(vehicle, carW, carH, dpr, hallTheme) {
    const key = `${vehicle.id}|${Math.round(carW)}x${Math.round(carH)}@${dpr}|${hallTheme}`;
    if (carCache.has(key)) {
      const entry = carCache.get(key);
      carCache.delete(key);
      carCache.set(key, entry);
      return entry;
    }
    const entry = bakeVehicleBody(vehicle, carW, carH, dpr, hallTheme);
    lastBakeMs = entry.bakeMs;
    carCache.set(key, entry);
    while (carCache.size > MAX_CAR_CACHE) {
      const oldestKey = carCache.keys().next().value;
      carCache.delete(oldestKey);
    }
    return entry;
  }

  function scheduleIdleBake(vehicle, carW, carH, dpr, hallTheme) {
    if (idleBakeTimer) {
      clearTimeout(idleBakeTimer);
      idleBakeTimer = 0;
    }
    const run = () => {
      idleBakeTimer = 0;
      const key = `${vehicle.id}|${Math.round(carW)}x${Math.round(carH)}@${dpr}|${hallTheme}`;
      if (!carCache.has(key)) {
        getVehicleSprite(vehicle, carW, carH, dpr, hallTheme);
      }
    };
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(run, { timeout: 600 });
    } else {
      idleBakeTimer = setTimeout(run, 140);
    }
  }

  function getWheelSprites(wheelR, dpr, caliperColor) {
    const key = `${Math.round(wheelR)}@${dpr}|${caliperColor}`;
    if (!wheelCache.has(key)) {
      wheelCache.set(key, bakeWheelSprites(wheelR, dpr, caliperColor));
    }
    return wheelCache.get(key);
  }

  function getHallBackdrop(width, height, dpr, hallTheme) {
    const key = `${width}x${height}@${dpr}|${hallTheme}`;
    if (!hallCache.has(key)) {
      hallCache.clear();
      hallCache.set(key, bakeHallBackdrop(width, height, dpr, hallTheme));
    }
    return hallCache.get(key);
  }

  function getRollerSprites(radiusCss, dpr) {
    const key = `${Math.round(radiusCss)}@${dpr}`;
    if (!rollerCache.has(key)) {
      rollerCache.clear();
      rollerCache.set(key, bakeRollerSprites(radiusCss, dpr));
    }
    return rollerCache.get(key);
  }

  function getSideBrushSprite(wCss, hCss, dpr) {
    const key = `${Math.round(wCss)}x${Math.round(hCss)}@${dpr}`;
    if (!sideBrushCache.has(key)) {
      sideBrushCache.clear();
      sideBrushCache.set(key, bakeSideBrushSprite(wCss, hCss, dpr));
    }
    return sideBrushCache.get(key);
  }

  function getCockpitSprite(width, height, dashY, dpr, bodyColor) {
    const key = `${width}x${height}|${Math.round(dashY)}@${dpr}|${bodyColor}`;
    if (!cockpitCache.has(key)) {
      cockpitCache.clear();
      cockpitCache.set(key, bakeCockpit(width, height, dashY, dpr, bodyColor));
    }
    return cockpitCache.get(key);
  }

  function getReflectionCanvas(w, h) {
    const rw = Math.max(64, Math.round(w * 0.5));
    const rh = Math.max(32, Math.round(h * 0.5));
    if (!reflectionCanvas || reflectionCanvas.width !== rw || reflectionCanvas.height !== rh) {
      reflectionCanvas = makeCanvas(rw, rh);
    }
    return reflectionCanvas;
  }

  function getWindshieldCanvas(w, h) {
    const ww = Math.max(64, Math.round(w));
    const wh = Math.max(64, Math.round(h));
    if (!windshieldCanvas || windshieldCanvas.width !== ww || windshieldCanvas.height !== wh) {
      windshieldCanvas = makeCanvas(ww, wh);
      const ctx = windshieldCanvas.getContext('2d');
      ctx.clearRect(0, 0, ww, wh);
    }
    return windshieldCanvas;
  }

  /**
   * Schmutzebene mit Rauschmaske: zeichnet nur bei geaendertem Wert neu,
   * hoechstens 15-mal pro Sekunde (>= 66 ms). Loesung erfolgt fransig/fleckig!
   */
  function getDirtCanvas(vehicle, state, carW, carH, dpr, nowMs) {
    const pad = 12;
    const cssW = Math.round(carW + pad * 2);
    const cssH = Math.round(carH + pad * 2);
    const pw = Math.round(cssW * dpr);
    const ph = Math.round(cssH * dpr);

    if (!dirtCanvas || dirtCanvas.width !== pw || dirtCanvas.height !== ph) {
      dirtCanvas = makeCanvas(pw, ph);
      noiseW = Math.max(48, Math.round(cssW / 2));
      noiseH = Math.max(24, Math.round(cssH / 2));
      noiseField = buildNoiseField(noiseW, noiseH);
      dirtLayerKey = '';
      dirtLastDrawMs = 0;
    }

    let sig = vehicle.id;
    for (let i = 0; i < state.zones.length; i += 1) {
      sig += `|${Math.round(state.zones[i].dust * 20)}`;
    }
    for (let i = 0; i < state.stainLevels.length; i += 1) {
      sig += `,${Math.round(state.stainLevels[i] * 20)}`;
    }

    const needRedraw = sig !== dirtLayerKey && (nowMs - dirtLastDrawMs >= 66 || dirtLayerKey === '');
    if (!needRedraw) return dirtCanvas;

    dirtLayerKey = sig;
    dirtLastDrawMs = nowMs;

    const ctx = dirtCanvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pw, ph);
    ctx.save();
    ctx.scale(dpr, dpr);

    const left = pad;
    const fY = cssH - pad;
    drawSmoothBodyPath(ctx, vehicle, left, fY, carW, carH, 56);
    ctx.clip();

    // Fransiger Staubfilm + Spritzspuren hinter den Raedern per weicher Rausch-Maske
    const zones = state.zones;
    const zoneW = carW / zones.length;
    const cell = 5;
    for (let cy = Math.floor(fY - carH); cy < Math.ceil(fY - 10); cy += cell) {
      const vFrac = (fY - cy) / carH;
      const ny = Math.min(noiseH - 1, Math.max(0, Math.floor((cy / cssH) * noiseH)));
      for (let cx = Math.floor(left); cx < Math.ceil(left + carW); cx += cell) {
        const u = (cx - left) / carW;
        const zi = Math.min(zones.length - 1, Math.max(0, Math.floor((cx - left) / zoneW)));
        const dust = zones[zi].dust;
        if (dust <= 0.02) continue;

        const nx = Math.min(noiseW - 1, Math.max(0, Math.floor((cx / cssW) * noiseW)));
        const nVal = noiseField[ny * noiseW + nx];
        const kickRear = Math.exp(-Math.pow((u - (vehicle.wheelPositions[0] - 0.08)) / 0.11, 2)) * (1 - vFrac) * 0.44;
        const kickFront = Math.exp(-Math.pow((u - (vehicle.wheelPositions[1] - 0.08)) / 0.11, 2)) * (1 - vFrac) * 0.38;
        const lowerBias = Math.max(0, 0.56 - vFrac * 0.72) + kickRear + kickFront;
        const threshold = 1.0 - dust * (0.44 + lowerBias);
        if (nVal > threshold) {
          const edge = Math.min(1, (nVal - threshold) * 3.8);
          ctx.fillStyle = lowerBias > 0.30
            ? `rgba(88, 60, 38, ${(0.28 + edge * 0.34).toFixed(2)})`
            : `rgba(128, 102, 74, ${(0.14 + edge * 0.24).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(cx, cy, cell * (0.65 + edge * 0.45), 0, TAU);
          ctx.fill();
        }
      }
    }

    // Matschkrusten mit Dicke (Licht oben links, Schatten unten rechts), Laub & Gras
    for (let s = 0; s < vehicle.stains.length; s += 1) {
      const lv = state.stainLevels[s] ?? 0;
      if (lv <= 0.02) continue;
      const st = vehicle.stains[s];
      const [rr, gg, bb] = STAIN_COLORS[st.type] || STAIN_COLORS.mud;
      const sx = left + st.u * carW;
      const sy = fY - st.v * carH;
      const baseR = st.r * carW * (0.38 + lv * 0.62);

      // Fransiges Aufloesen ueber Klumpenanzahl statt gleichmaessigem Alpha
      const clumps = Math.max(1, Math.round(lv * 7));
      for (let k = 0; k < clumps; k += 1) {
        const ang = hash2d(s * 11 + k, 7) * TAU;
        const dist = k === 0 ? 0 : baseR * (0.28 + hash2d(s * 17 + k, 13) * 0.62);
        const cr = baseR * (k === 0 ? 0.65 : 0.25 + hash2d(s * 19 + k, 29) * 0.34);
        const px = sx + Math.cos(ang) * dist;
        const py = sy + Math.sin(ang) * dist * 0.65;

        // Dickenschatten unten rechts
        ctx.fillStyle = `rgba(28, 18, 10, ${(0.35 * Math.min(1, lv)).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(px + 1.5, py + 1.8, cr, cr * 0.68, ang, 0, TAU);
        ctx.fill();

        ctx.fillStyle = `rgba(${rr},${gg},${bb},${(0.86 * Math.min(1, lv * 1.15)).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(px, py, cr, cr * 0.68, ang, 0, TAU);
        ctx.fill();

        // Lichtkante oben links
        ctx.fillStyle = `rgba(${clampByte(rr + 36)},${clampByte(gg + 28)},${clampByte(bb + 20)},${(0.45 * Math.min(1, lv)).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(px - cr * 0.22, py - cr * 0.2, cr * 0.38, cr * 0.22, ang, 0, TAU);
        ctx.fill();
      }
    }

    ctx.restore();
    return dirtCanvas;
  }

  return {
    getVehicleSprite,
    scheduleIdleBake,
    getWheelSprites,
    getHallBackdrop,
    getRollerSprites,
    getSideBrushSprite,
    getFoamPuffs,
    getLightWash,
    getCockpitSprite,
    getReflectionCanvas,
    getWindshieldCanvas,
    getDirtCanvas,
    bubbleSprite,
    mistSprite,
    sparkleSprite,
    getStats: () => ({
      cachedCars: carCache.size,
      maxCarCache: MAX_CAR_CACHE,
      lastBakeMs: Number(lastBakeMs.toFixed(2)),
    }),
  };
}
