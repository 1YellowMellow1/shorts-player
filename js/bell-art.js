/**
 * Vorgerenderte 3D-Glocken, prozedurale Holz-/Steintexturen, weiche Wetter-Sprites
 * und adaptive Qualitaetssteuerung fuer das Glockenturm-Spiel (100 % Canvas 2D, offline).
 *
 * DOM-freie Exporte (createRng, QUALITY_TIERS, createQualityController) laufen direkt
 * in node:test ohne document/window.
 */

const TAU = Math.PI * 2;
const clamp = (v, min, max) => Math.max(min, Math.min(max, Number.isFinite(v) ? v : min));

// Einheitliche Lichtrichtung von oben links: L = normalize(-0.52, -0.68, 0.52)
const L_LEN = Math.hypot(-0.52, -0.68, 0.52);
const LX = -0.52 / L_LEN;
const LY = -0.68 / L_LEN;
const LZ = 0.52 / L_LEN;
const H_LEN = Math.hypot(LX, LY, LZ + 1);
const HX = LX / H_LEN;
const HY = LY / H_LEN;
const HZ = (LZ + 1) / H_LEN;

export const QUALITY_TIERS = [
  { id: 0, maxDpr: 1.25, particleScale: 0.55, dustEnabled: false, raysEnabled: true },
  { id: 1, maxDpr: 1.5, particleScale: 0.8, dustEnabled: true, raysEnabled: true },
  { id: 2, maxDpr: 2.0, particleScale: 1.0, dustEnabled: true, raysEnabled: true },
];

/** Deterministischer PRNG (Mulberry32) fuer flimmerfreie Texturen. */
export function createRng(seed = 4242) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Adaptive 3-Stufen-Qualitaetssteuerung mit Ringpuffer und Hysterese.
 */
export function createQualityController(initialTier = 2) {
  const WINDOW = 60;
  const frameBuf = new Float32Array(WINDOW);
  const renderBuf = new Float32Array(WINDOW);
  let count = 0;
  let cursor = 0;
  let tierIdx = clamp(Math.round(initialTier), 0, QUALITY_TIERS.length - 1);
  let cooldown = 45;
  let lastBakeMs = 0;
  let activeDpr = QUALITY_TIERS[tierIdx].maxDpr;
  let cachedAvgFrame = 16.7;
  let cachedAvgRender = 1.0;
  let cachedP95Render = 1.0;

  function recomputeStats() {
    if (count === 0) return;
    let fSum = 0;
    let rSum = 0;
    const sorted = [];
    for (let i = 0; i < count; i += 1) {
      fSum += frameBuf[i];
      rSum += renderBuf[i];
      sorted.push(renderBuf[i]);
    }
    sorted.sort((a, b) => a - b);
    cachedAvgFrame = fSum / count;
    cachedAvgRender = rSum / count;
    const pIdx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
    cachedP95Render = sorted[pIdx];
  }

  function recordFrame(frameMs, renderMs) {
    const f = clamp(frameMs, 0, 200);
    const r = clamp(renderMs, 0, 200);
    frameBuf[cursor] = f;
    renderBuf[cursor] = r;
    cursor = (cursor + 1) % WINDOW;
    if (count < WINDOW) count += 1;

    if (cooldown > 0) cooldown -= 1;
    if (count >= 30 && (cursor === 0 || cursor === 30)) {
      recomputeStats();
      if (cooldown <= 0) {
        if ((cachedAvgRender > 12.5 || cachedP95Render > 22.0) && tierIdx > 0) {
          tierIdx -= 1;
          cooldown = 120;
        } else if (cachedAvgRender < 5.0 && cachedAvgFrame < 22.0 && tierIdx < QUALITY_TIERS.length - 1) {
          tierIdx += 1;
          cooldown = 180;
        }
      }
    }
    return QUALITY_TIERS[tierIdx];
  }

  return {
    recordFrame,
    getTier: () => QUALITY_TIERS[tierIdx],
    setLastBakeMs: (ms) => {
      lastBakeMs = Math.max(0, Number(ms) || 0);
    },
    setActiveDpr: (d) => {
      activeDpr = Math.max(1, Number(d) || 1);
    },
    getSnapshot: () => ({
      qualityTier: tierIdx,
      activeDpr: Number(activeDpr.toFixed(2)),
      lastBakeMs: Number(lastBakeMs.toFixed(2)),
      renderAvgMs: Number(cachedAvgRender.toFixed(2)),
      renderP95Ms: Number(cachedP95Render.toFixed(2)),
      frameAvgMs: Number(cachedAvgFrame.toFixed(2)),
    }),
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.max(0, w / 2), Math.max(0, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function hash2(x, y) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/**
 * Halbe Glockenbreite entlang der normierten Hoehe t in [0..1] (0 = Schulter, 1 = Lippe).
 * Klassische Kirchenglocken-Rippe mit leicht taillierter Flanke und breitem Schlagring.
 */
function evalBellHalfWidth(t, hwTop, hwLip) {
  const s = clamp(t, 0, 1);
  // Kubische/potenzierte Mischung fuer autentische geschwungene Flanke
  const shoulder = Math.pow(s, 0.55) * 0.24;
  const waist = s * 0.16;
  const flare = Math.pow(s, 3.05) * 0.60;
  return hwTop + (hwLip - hwTop) * (shoulder + waist + flare);
}

function evalBellRelief(t) {
  // Zwei obere Zierrippen, feiner Steg und unterer Schlagring-Wulst
  const g = (c, w, a) => {
    const d = (t - c) / w;
    return a * Math.exp(-d * d);
  };
  return (
    g(0.05, 0.022, 0.28) +
    g(0.18, 0.015, 0.36) +
    g(0.225, 0.012, 0.26) +
    g(0.71, 0.016, 0.34) +
    g(0.76, 0.013, 0.24) +
    g(0.92, 0.048, 0.22)
  );
}

function evalBellCrevice(t) {
  const g = (c, w) => {
    const d = (t - c) / w;
    return Math.exp(-d * d);
  };
  return clamp(g(0.09, 0.032) * 0.6 + g(0.203, 0.016) * 0.9 + g(0.735, 0.018) * 0.85, 0, 1);
}

/**
 * Backt eine einzelne plastische 3D-Bronze-Glocke per Pixel-Hoehenfeld/Normalen.
 */
export function bakeBellSprite(bellW, bellH, dpr = 1.5, seed = 101) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const scale = clamp(dpr, 1, 2);
  const padX = Math.ceil(bellW * 0.14);
  const padY = Math.ceil(bellH * 0.18);
  const logicalW = Math.ceil(bellW + padX * 2);
  const logicalH = Math.ceil(bellH + padY * 2);
  const cw = Math.max(16, Math.round(logicalW * scale));
  const ch = Math.max(16, Math.round(logicalH * scale));

  const canvas = makeCanvas(cw, ch);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  // Mittelpunkt-Koordinaten im Sprite
  const cx = logicalW * 0.5;
  const topY = padY;
  const lipY = topY + bellH * 0.80;
  const bodyH = lipY - topY;
  const hwTop = bellW * 0.22;
  const hwLip = bellW * 0.50;

  // 1. Gegossene Henkelkrone (hinter/ueber der Schulter)
  ctx.save();
  ctx.translate(cx, topY + 2);
  const crownGrad = ctx.createLinearGradient(-hwTop, -10, hwTop, 4);
  crownGrad.addColorStop(0, '#5a3914');
  crownGrad.addColorStop(0.35, '#d59d3c');
  crownGrad.addColorStop(0.65, '#8c5a1a');
  crownGrad.addColorStop(1, '#3f250a');
  ctx.strokeStyle = '#331d07';
  ctx.lineWidth = Math.max(1.2, bellW * 0.02);
  for (const ox of [-hwTop * 0.62, 0, hwTop * 0.62]) {
    ctx.fillStyle = crownGrad;
    ctx.beginPath();
    ctx.ellipse(ox, -bellH * 0.03, Math.max(4, bellW * 0.08), Math.max(5, bellH * 0.07), 0, Math.PI, TAU);
    ctx.fill();
    ctx.stroke();
    // Kleines Henkelloch
    ctx.fillStyle = 'rgba(25, 14, 5, 0.72)';
    ctx.beginPath();
    ctx.ellipse(ox, -bellH * 0.028, Math.max(1.5, bellW * 0.032), Math.max(2, bellH * 0.03), 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // 2. Pixel-Normalen-Shading fuer den Glockenmantel
  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const epsT = 0.008;

  for (let py = 0; py < ch; py += 1) {
    const ly = py / scale;
    // Unterkante leicht nach unten gewoelbt fuer 3D-Blick von leicht vorn
    const tBase = (ly - topY) / bodyH;
    if (tBase < -0.02 || tBase > 1.12) continue;

    for (let px = 0; px < cw; px += 1) {
      const lx = px / scale;
      const dx = lx - cx;
      const tClamped = clamp(tBase, 0, 1);
      const hw = evalBellHalfWidth(tClamped, hwTop, hwLip);
      const u = dx / Math.max(1, hw);
      const absU = Math.abs(u);
      if (absU > 1.03) continue;

      // Geschwungene untere Lippenkurve (perspektivischer Bogen)
      const lipCurve = (1 - Math.min(1, u * u)) * bellH * 0.078;
      const tLocal = (ly - topY) / (bodyH + lipCurve);
      if (tLocal < 0 || tLocal > 1.015) continue;

      // Weiches Anti-Aliasing an allen Raendern
      const edgeX = clamp((1.015 - absU) * hw * scale * 0.95, 0, 1);
      const edgeTop = clamp(tLocal * bodyH * scale * 0.9, 0, 1);
      const edgeBot = clamp((1.012 - tLocal) * bodyH * scale * 0.85, 0, 1);
      const alpha = edgeX * edgeTop * edgeBot;
      if (alpha <= 0.01) continue;

      // Normale aus Zylinder + Profilsteigung + Zierrippen-Gradient
      const uClamped = clamp(u, -0.995, 0.995);
      const nzRaw = Math.sqrt(Math.max(0.02, 1 - uClamped * uClamped));
      const hwA = evalBellHalfWidth(Math.max(0, tLocal - epsT), hwTop, hwLip);
      const hwB = evalBellHalfWidth(Math.min(1, tLocal + epsT), hwTop, hwLip);
      const slopeR = (hwB - hwA) / (2 * epsT * bodyH);
      const relA = evalBellRelief(Math.max(0, tLocal - epsT));
      const relB = evalBellRelief(Math.min(1, tLocal + epsT));
      const slopeRel = (relB - relA) / (2 * epsT);

      let nx = uClamped;
      let ny = -slopeR * 1.15 - slopeRel * 0.095;
      let nz = nzRaw;
      const nLen = Math.hypot(nx, ny, nz);
      nx /= nLen;
      ny /= nLen;
      nz /= nLen;

      // Feine Gusskoernung + gedrehte Rillen
      const grain = (hash2(px + seed * 17, py + seed * 31) - 0.5) * 0.08;
      const streak = Math.sin(tLocal * 92 + seed) * 0.022 + grain;
      const relief = evalBellRelief(tLocal);
      const crevice = evalBellCrevice(tLocal);
      const lipPolish = tLocal > 0.84 ? clamp((tLocal - 0.84) / 0.16, 0, 1) : 0;

      // Grundfarbe: warme gegossene Bronze mit dunkleren Schatten und goldener Lippe
      let r = 178 + relief * 36 + lipPolish * 28 + streak * 110;
      let g = 128 + relief * 28 + lipPolish * 24 + streak * 88;
      let b = 46 + relief * 10 + lipPolish * 10 + streak * 40;

      // Dezente Patina/Gruenspan-Spur tief in den Rillen
      const patMask = crevice * (0.22 + 0.18 * hash2(px >> 1, (py >> 1) + seed));
      r = r * (1 - patMask) + 66 * patMask;
      g = g * (1 - patMask) + 98 * patMask;
      b = b * (1 - patMask) + 74 * patMask;

      // Schulter-Schatten vom Holzjoch darueber
      const yokeAO = 0.72 + 0.28 * clamp(tLocal / 0.16, 0, 1);
      // Vertiefungs-AO in den Zierrippen
      const ao = yokeAO * (1 - crevice * 0.24);

      // Blinn-Phong Beleuchtung (diffuse + warm metallic spec + polierter Schlagring)
      const ndotl = clamp(nx * LX + ny * LY + nz * LZ, 0, 1);
      const ndoth = clamp(nx * HX + ny * HY + nz * HZ, 0, 1);
      const specSoft = Math.pow(ndoth, 18) * (0.42 + lipPolish * 0.22);
      const specSharp = Math.pow(ndoth, 64) * (0.55 + relief * 0.45 + lipPolish * 0.45);
      // Dezentes warmes Umgebungs-Rimlight auf rechter Kontur
      const rim = Math.pow(1 - nz, 2.3) * 0.22;
      const light = (0.30 + ndotl * 0.88) * ao;

      r = r * light + specSoft * 255 + specSharp * 255 + rim * 205;
      g = g * light + specSoft * 224 + specSharp * 246 + rim * 155;
      b = b * light + specSoft * 138 + specSharp * 202 + rim * 76;

      // Dunkle geschmiedete Randkontur fuer klare Lesbarkeit auf jedem Hintergrund
      if (absU > 0.945 || tLocal > 0.972) {
        const edgeDark = absU > 0.945 ? clamp((absU - 0.945) / 0.06, 0, 1) : clamp((tLocal - 0.972) / 0.03, 0, 1);
        const k = 1 - edgeDark * 0.62;
        r *= k;
        g *= k;
        b *= k;
      }

      const idx = (py * cw + px) * 4;
      data[idx] = clamp(Math.round(r), 0, 255);
      data[idx + 1] = clamp(Math.round(g), 0, 255);
      data[idx + 2] = clamp(Math.round(b), 0, 255);
      data[idx + 3] = clamp(Math.round(alpha * 255), 0, 255);
    }
  }

  // Pixeldaten direkt ueber ein Hilfs-Canvas compositen, damit die Krone erhalten bleibt
  const bodyCanvas = makeCanvas(cw, ch);
  bodyCanvas.getContext('2d').putImageData(img, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(bodyCanvas, 0, 0);

  // Feiner dunkler Lippen-Unterstrich und polierte Zierlinien als Vector-Finish
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.strokeStyle = 'rgba(255, 240, 184, 0.38)';
  ctx.lineWidth = Math.max(0.8, 1.15 * (bellW / 80));
  for (const tLine of [0.18, 0.71]) {
    const ly = topY + tLine * bodyH;
    const hw = evalBellHalfWidth(tLine, hwTop, hwLip) - 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - hw, ly);
    ctx.quadraticCurveTo(cx, ly + bodyH * 0.025, cx + hw, ly);
    ctx.stroke();
  }

  const bakeMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
  return {
    canvas,
    width: logicalW,
    height: logicalH,
    cx,
    padX,
    padY,
    topY,
    lipY,
    hwLip,
    bakeMs,
  };
}

/**
 * Erzeugt wiederverwendbare weiche Offscreen-Sprites fuer Wolken, Nebel,
 * Schnee (3 Ebenen), Funken, Staub, Kaminrauch und windverwehte Blaetter.
 */
export function createBellSprites() {
  const buildCloud = (topCol, midCol, botCol, shadowAlpha) => {
    const c = makeCanvas(240, 112);
    const ctx = c.getContext('2d');
    const blobs = [
      [58, 68, 44],
      [96, 52, 52],
      [138, 54, 50],
      [178, 68, 40],
      [118, 66, 54],
    ];
    // Weicher, nahtlos verschmolzener Wolkenkoerper
    for (const [bx, by, br] of blobs) {
      const g = ctx.createRadialGradient(bx, by - br * 0.12, br * 0.05, bx, by, br);
      g.addColorStop(0, topCol);
      g.addColorStop(0.68, midCol);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, TAU);
      ctx.fill();
    }
    // Weich abgedunkelte flachere Unterseite
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    const sg = ctx.createLinearGradient(0, 42, 0, 106);
    sg.addColorStop(0, 'rgba(0,0,0,0)');
    sg.addColorStop(0.64, botCol);
    sg.addColorStop(1, `rgba(15, 23, 42, ${shadowAlpha})`);
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.restore();
    return c;
  };

  // Nebel-Sprite: extrem weiche Mehr-Lappen-Schwade ohne sichtbare Raender
  const fog = makeCanvas(256, 128);
  const fctx = fog.getContext('2d');
  const fogBlobs = [
    [68, 66, 62],
    [128, 56, 72],
    [186, 68, 58],
    [128, 78, 60],
  ];
  for (const [fx, fy, fr] of fogBlobs) {
    const g = fctx.createRadialGradient(fx, fy, fr * 0.08, fx, fy, fr);
    g.addColorStop(0, 'rgba(241, 245, 249, 0.42)');
    g.addColorStop(0.55, 'rgba(226, 232, 240, 0.22)');
    g.addColorStop(1, 'rgba(226, 232, 240, 0)');
    fctx.fillStyle = g;
    fctx.beginPath();
    fctx.arc(fx, fy, fr, 0, TAU);
    fctx.fill();
  }

  // Schneeflocken: fern (Bokeh), mittel (weiche Flocke), nah (6-strahliger Kristall)
  const snowFar = makeCanvas(20, 20);
  {
    const g = snowFar.getContext('2d').createRadialGradient(10, 10, 1, 10, 10, 9);
    g.addColorStop(0, 'rgba(248, 250, 252, 0.90)');
    g.addColorStop(0.55, 'rgba(226, 232, 240, 0.45)');
    g.addColorStop(1, 'rgba(226, 232, 240, 0)');
    const sctx = snowFar.getContext('2d');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 20, 20);
  }

  const snowMid = makeCanvas(24, 24);
  {
    const sctx = snowMid.getContext('2d');
    const g = sctx.createRadialGradient(12, 12, 1, 12, 12, 11);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.42, 'rgba(240, 249, 255, 0.85)');
    g.addColorStop(1, 'rgba(224, 242, 254, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 24, 24);
  }

  const snowNear = makeCanvas(28, 28);
  {
    const sctx = snowNear.getContext('2d');
    const g = sctx.createRadialGradient(14, 14, 1, 14, 14, 12);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.5, 'rgba(224, 242, 254, 0.30)');
    g.addColorStop(1, 'rgba(224, 242, 254, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 28, 28);

    sctx.save();
    sctx.translate(14, 14);
    sctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    sctx.lineWidth = 1.6;
    sctx.lineCap = 'round';
    for (let i = 0; i < 6; i += 1) {
      sctx.rotate(Math.PI / 3);
      sctx.beginPath();
      sctx.moveTo(0, 0);
      sctx.lineTo(0, -10.5);
      sctx.moveTo(0, -6.2);
      sctx.lineTo(-2.8, -8.4);
      sctx.moveTo(0, -6.2);
      sctx.lineTo(2.8, -8.4);
      sctx.stroke();
    }
    sctx.restore();
  }

  // Goldener Funken-/Anschlag-Sprite
  const spark = makeCanvas(32, 32);
  {
    const sctx = spark.getContext('2d');
    const g = sctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    g.addColorStop(0, 'rgba(255, 254, 235, 1)');
    g.addColorStop(0.35, 'rgba(253, 224, 71, 0.85)');
    g.addColorStop(0.7, 'rgba(245, 158, 11, 0.25)');
    g.addColorStop(1, 'rgba(245, 158, 11, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 32, 32);
    sctx.strokeStyle = 'rgba(255, 251, 235, 0.9)';
    sctx.lineWidth = 1.4;
    sctx.lineCap = 'round';
    sctx.beginPath();
    sctx.moveTo(16, 4);
    sctx.lineTo(16, 28);
    sctx.moveTo(4, 16);
    sctx.lineTo(28, 16);
    sctx.stroke();
  }

  // Staubkoernchen fuer volumetrische Lichtstrahlen
  const dust = makeCanvas(16, 16);
  {
    const dctx = dust.getContext('2d');
    const g = dctx.createRadialGradient(8, 8, 0.5, 8, 8, 7.5);
    g.addColorStop(0, 'rgba(255, 248, 214, 0.95)');
    g.addColorStop(0.45, 'rgba(254, 240, 178, 0.42)');
    g.addColorStop(1, 'rgba(254, 240, 178, 0)');
    dctx.fillStyle = g;
    dctx.fillRect(0, 0, 16, 16);
  }

  // Weiches Kaminrauch-Woelkchen
  const smoke = makeCanvas(48, 48);
  {
    const sctx = smoke.getContext('2d');
    const g = sctx.createRadialGradient(24, 24, 2, 24, 24, 22);
    g.addColorStop(0, 'rgba(226, 232, 240, 0.65)');
    g.addColorStop(0.55, 'rgba(203, 213, 225, 0.28)');
    g.addColorStop(1, 'rgba(203, 213, 225, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 48, 48);
  }

  const buildLeaf = (fill, vein) => {
    const c = makeCanvas(18, 12);
    const lctx = c.getContext('2d');
    lctx.fillStyle = fill;
    lctx.beginPath();
    lctx.moveTo(2, 6);
    lctx.quadraticCurveTo(9, 0.5, 16, 6);
    lctx.quadraticCurveTo(9, 11.5, 2, 6);
    lctx.closePath();
    lctx.fill();
    lctx.strokeStyle = vein;
    lctx.lineWidth = 0.9;
    lctx.beginPath();
    lctx.moveTo(3, 6);
    lctx.lineTo(14.5, 6);
    lctx.stroke();
    return c;
  };

  return {
    clouds: [
      buildCloud('rgba(255, 255, 255, 0.88)', 'rgba(241, 245, 249, 0.62)', 'rgba(148, 163, 184, 0.22)', 0.14),
      buildCloud('rgba(218, 226, 236, 0.78)', 'rgba(156, 170, 188, 0.56)', 'rgba(71, 85, 105, 0.30)', 0.26),
      buildCloud('rgba(128, 142, 162, 0.82)', 'rgba(78, 92, 112, 0.64)', 'rgba(30, 41, 59, 0.44)', 0.40),
    ],
    fog,
    snow: [snowFar, snowMid, snowNear],
    spark,
    dust,
    smoke,
    leaves: [buildLeaf('#4d7c3f', '#2f5226'), buildLeaf('#b4692c', '#6e3c14')],
  };
}

/**
 * Malt variierendes Naturstein-Mauerwerk, Keilstein-Spitzbogen und tiefe Laibung
 * einmalig in den statischen Innenraum-Cache.
 */
export function paintStoneWall(sctx, w, h, floorY, arch, traceArchPath, pal) {
  const rng = createRng(0x51a7c3);

  const wallGrad = sctx.createLinearGradient(0, 0, w, h);
  wallGrad.addColorStop(0, '#5a4e42');
  wallGrad.addColorStop(0.45, '#6e5f52');
  wallGrad.addColorStop(1, '#3e342c');
  sctx.fillStyle = wallGrad;
  sctx.fillRect(0, 0, w, h);

  // Einzelne Naturstein-Quader mit leichter Farb-/Helligkeitsvariation
  const rowH = 30;
  for (let r = 0; r * rowH < floorY + rowH; r += 1) {
    const y = r * rowH;
    let x = -((r % 2) * 28 + Math.floor(rng() * 14));
    while (x < w) {
      const sw = 44 + Math.floor(rng() * 28);
      const tone = (rng() - 0.5) * 22;
      const warm = (rng() - 0.45) * 8;
      const cr = clamp(Math.round(98 + tone + warm), 52, 146);
      const cg = clamp(Math.round(86 + tone), 46, 130);
      const cb = clamp(Math.round(74 + tone - warm * 0.6), 38, 116);

      // Moertelfuge unten/rechts als dunkle Basis, Stein leicht eingerueckt
      sctx.fillStyle = `rgb(${cr}, ${cg}, ${cb})`;
      roundRectPath(sctx, x + 1.5, y + 1.5, sw - 3, rowH - 3, 2.5);
      sctx.fill();

      // Dezente Lichtkante oben links am Quader
      sctx.fillStyle = 'rgba(255, 244, 224, 0.08)';
      sctx.fillRect(x + 2, y + 2, sw - 5, 2);
      // Schattenkante unten
      sctx.fillStyle = 'rgba(20, 14, 10, 0.22)';
      sctx.fillRect(x + 2, y + rowH - 4, sw - 5, 2);

      // Feines Steinkorn
      for (let g = 0; g < 3; g += 1) {
        sctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,235,0.06)' : 'rgba(18,12,8,0.08)';
        sctx.fillRect(x + 4 + rng() * (sw - 10), y + 4 + rng() * (rowH - 10), 2 + rng() * 3, 1.5);
      }

      x += sw;
    }
  }

  // Dezent dunkle Ecken-Vignette fuer Raumtiefe
  const vig = sctx.createRadialGradient(w * 0.5, floorY * 0.45, Math.min(w, h) * 0.25, w * 0.5, floorY * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(12, 8, 5, 0.42)');
  sctx.fillStyle = vig;
  sctx.fillRect(0, 0, w, h);

  // Spitzbogen-Fenster vollstaendig transparent ausstanzen
  sctx.save();
  sctx.globalCompositeOperation = 'destination-out';
  sctx.fillStyle = '#000';
  traceArchPath(sctx, arch);
  sctx.fill();
  sctx.restore();

  // Tiefe gemauerte Fenster-Laibung & Keilstein-Kranz
  sctx.save();
  traceArchPath(sctx, arch);
  sctx.lineWidth = 18;
  sctx.strokeStyle = '#3a3027';
  sctx.stroke();
  sctx.lineWidth = 11;
  sctx.strokeStyle = '#7e6f5e';
  sctx.stroke();
  sctx.setLineDash([16, 4]);
  sctx.lineWidth = 9;
  sctx.strokeStyle = '#978572';
  sctx.stroke();
  sctx.setLineDash([]);
  sctx.lineWidth = 3;
  sctx.strokeStyle = '#2b221b';
  sctx.stroke();
  sctx.restore();

  // Verwitterte Stein-Fensterbank mit Unter-Schatten
  sctx.fillStyle = 'rgba(15, 10, 6, 0.42)';
  sctx.fillRect(arch.winX - 10, arch.winBottom + 6, arch.winW + 20, 8);
  const sillGrad = sctx.createLinearGradient(0, arch.winBottom - 5, 0, arch.winBottom + 10);
  sctx.fillStyle = sillGrad;
  sillGrad.addColorStop(0, '#a69480');
  sillGrad.addColorStop(0.35, '#7c6b5a');
  sillGrad.addColorStop(1, '#3b3129');
  roundRectPath(sctx, arch.winX - 12, arch.winBottom - 5, arch.winW + 24, 15, 4);
  sctx.fill();

  // Tageszeit-Toenung nur auf dem Mauerwerk
  sctx.save();
  sctx.globalCompositeOperation = 'source-atop';
  sctx.fillStyle = pal.wallTint;
  sctx.fillRect(0, 0, w, h);
  if (pal.ambientDark > 0) {
    sctx.fillStyle = `rgba(10, 18, 36, ${pal.ambientDark})`;
    sctx.fillRect(0, 0, w, h);
  }
  sctx.restore();
}

function paintWoodGrain(target, x, y, w, h, vertical, seed) {
  const rng = createRng(seed);
  target.save();
  roundRectPath(target, x, y, w, h, 3);
  target.clip();

  target.strokeStyle = 'rgba(30, 16, 6, 0.20)';
  target.lineWidth = 1;
  const lines = vertical ? Math.max(3, Math.floor(w / 4)) : Math.max(3, Math.floor(h / 4));
  target.beginPath();
  for (let i = 0; i < lines; i += 1) {
    if (vertical) {
      const lx = x + (i / lines) * w + rng() * 2;
      target.moveTo(lx, y);
      target.bezierCurveTo(lx + (rng() - 0.5) * 4, y + h * 0.33, lx + (rng() - 0.5) * 4, y + h * 0.66, lx, y + h);
    } else {
      const ly = y + (i / lines) * h + rng() * 2;
      target.moveTo(x, ly);
      target.bezierCurveTo(x + w * 0.33, ly + (rng() - 0.5) * 4, x + w * 0.66, ly + (rng() - 0.5) * 4, x + w, ly);
    }
  }
  target.stroke();

  // Gelegentliches Astloch
  if (Math.max(w, h) > 65 && rng() > 0.25) {
    const kx = x + w * (0.2 + rng() * 0.6);
    const ky = y + h * (0.25 + rng() * 0.5);
    target.fillStyle = 'rgba(38, 20, 8, 0.34)';
    target.beginPath();
    target.ellipse(kx, ky, vertical ? 2.4 : 5.5, vertical ? 5.5 : 2.4, 0, 0, TAU);
    target.fill();
  }
  target.restore();
}

/**
 * Malt Dielenboden und 2-Etagen-Eichen-Glockenstuhl mit Holzmaserung,
 * Astloechern, geschmiedeten Eisenbaendern und Kontaktschatten.
 */
export function paintTimberFrame(target, layout) {
  const { w, h, archCenterX, archLeft, archW, beam1Y, beam2Y, floorY, bellScale } = layout;
  const rng = createRng(0x8c2f41);

  // Dielenboden mit Perspektiv-Fugen & Holzmaserung
  const floorGrad = target.createLinearGradient(0, floorY, 0, h);
  floorGrad.addColorStop(0, '#724928');
  floorGrad.addColorStop(0.28, '#583519');
  floorGrad.addColorStop(1, '#2b180b');
  target.fillStyle = floorGrad;
  target.fillRect(0, floorY, w, h - floorY);
  target.fillStyle = '#a06c40';
  target.fillRect(0, floorY, w, 3);
  target.fillStyle = 'rgba(15, 8, 4, 0.45)';
  target.fillRect(0, floorY + 3, w, 5);

  target.strokeStyle = 'rgba(18, 10, 4, 0.40)';
  target.lineWidth = 1.4;
  target.beginPath();
  for (let x = -w * 0.1; x <= w * 1.1; x += archW / 7) {
    target.moveTo(x, floorY + 2);
    target.lineTo(x + (x - archCenterX) * 0.36, h);
  }
  target.stroke();
  paintWoodGrain(target, 0, floorY + 2, w, h - floorY, false, 991);

  // Glockenstuhl-Holzkonstruktion
  const beamH = 17 * bellScale;
  const postW = 19 * bellScale;
  const leftPostX = archLeft + archW * 0.04;
  const rightPostX = archLeft + archW * 0.96 - postW;

  // Weicher Schatten hinter den Staendern auf dem Mauerwerk
  target.fillStyle = 'rgba(12, 8, 4, 0.34)';
  target.fillRect(leftPostX + 6, beam1Y - 14, postW, floorY - (beam1Y - 14));
  target.fillRect(rightPostX + 6, beam1Y - 14, postW, floorY - (beam1Y - 14));

  const drawPost = (px, seed) => {
    const pg = target.createLinearGradient(px, 0, px + postW, 0);
    pg.addColorStop(0, '#8d5b30');
    pg.addColorStop(0.55, '#643c1c');
    pg.addColorStop(1, '#3b210d');
    target.fillStyle = pg;
    roundRectPath(target, px, beam1Y - 18, postW, floorY - (beam1Y - 18), 3);
    target.fill();
    paintWoodGrain(target, px, beam1Y - 18, postW, floorY - (beam1Y - 18), true, seed);
    target.strokeStyle = 'rgba(24, 12, 5, 0.62)';
    target.lineWidth = 1.4;
    target.stroke();
    // Fester Eisenschuh unten am Boden
    target.fillStyle = '#27303d';
    target.fillRect(px - 2, floorY - 12, postW + 4, 12);
    target.fillStyle = '#94a3b8';
    target.fillRect(px - 1, floorY - 12, postW + 2, 1.8);
  };

  drawPost(leftPostX, 311);
  drawPost(rightPostX, 419);

  // Schraegstreben mit Schatten und Kantenlicht
  const braces = [
    [leftPostX + postW * 0.5, beam1Y + 58 * bellScale, leftPostX + 54 * bellScale, beam1Y + 4],
    [rightPostX + postW * 0.5, beam1Y + 58 * bellScale, rightPostX - 40 * bellScale, beam1Y + 4],
    [leftPostX + postW * 0.5, beam2Y + 64 * bellScale, leftPostX + 58 * bellScale, beam2Y + 4],
    [rightPostX + postW * 0.5, beam2Y + 64 * bellScale, rightPostX - 44 * bellScale, beam2Y + 4],
  ];
  target.lineCap = 'butt';
  for (const [x1, y1, x2, y2] of braces) {
    target.strokeStyle = 'rgba(15, 8, 3, 0.35)';
    target.lineWidth = 10 * bellScale;
    target.beginPath();
    target.moveTo(x1 + 3, y1 + 4);
    target.lineTo(x2 + 3, y2 + 4);
    target.stroke();

    target.strokeStyle = '#683f1d';
    target.lineWidth = 9.5 * bellScale;
    target.beginPath();
    target.moveTo(x1, y1);
    target.lineTo(x2, y2);
    target.stroke();

    target.strokeStyle = 'rgba(224, 178, 122, 0.22)';
    target.lineWidth = 2 * bellScale;
    target.beginPath();
    target.moveTo(x1 - 2, y1 - 2);
    target.lineTo(x2 - 2, y2 - 2);
    target.stroke();
  }

  const drawBeam = (y, seed) => {
    const bx = leftPostX - 10;
    const bw = rightPostX + postW - leftPostX + 20;
    // Schatten unter dem Querbalken
    target.fillStyle = 'rgba(12, 8, 4, 0.38)';
    target.fillRect(bx + 2, y + beamH - 5, bw, 7);

    const woodGrad = target.createLinearGradient(0, y - 8, 0, y + beamH);
    woodGrad.addColorStop(0, '#9e6839');
    woodGrad.addColorStop(0.28, '#774a24');
    woodGrad.addColorStop(0.75, '#593518');
    woodGrad.addColorStop(1, '#361e0c');
    target.fillStyle = woodGrad;
    roundRectPath(target, bx, y - 7, bw, beamH, 3.5);
    target.fill();
    paintWoodGrain(target, bx, y - 7, bw, beamH, false, seed);
    target.strokeStyle = 'rgba(22, 12, 5, 0.65)';
    target.lineWidth = 1.5;
    target.stroke();
    // Lichtkante oben
    target.strokeStyle = 'rgba(245, 206, 152, 0.26)';
    target.lineWidth = 1.4;
    target.beginPath();
    target.moveTo(bx + 4, y - 5.5);
    target.lineTo(bx + bw - 4, y - 5.5);
    target.stroke();
  };

  drawBeam(beam1Y, 521);
  drawBeam(beam2Y, 617);

  // Geschmiedete Eisenbaender & Nieten an allen 4 Knotenpunkten
  for (const by of [beam1Y, beam2Y]) {
    for (const bx of [leftPostX + 0.5, rightPostX + 0.5]) {
      target.fillStyle = '#2c3645';
      target.fillRect(bx, by - 8, postW - 1, beamH + 2);
      target.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      target.lineWidth = 1.1;
      target.strokeRect(bx, by - 8, postW - 1, beamH + 2);
      for (const ry of [by - 2, by + beamH - 12]) {
        target.fillStyle = '#94a3b8';
        target.beginPath();
        target.arc(bx + 5, ry, 1.8, 0, TAU);
        target.arc(bx + postW - 6, ry, 1.8, 0, TAU);
        target.fill();
        if (rng() > 0.3) {
          target.fillStyle = 'rgba(255,255,255,0.45)';
          target.fillRect(bx + 4.4, ry - 0.8, 1.1, 1.1);
        }
      }
    }
  }
}

/**
 * Schieferziegel-Schuppenreihen auf Kirchturmhelm oder Kirchenschiff-Dach.
 */
export function paintSlateShingles(target, clipPathFn, xMin, yMin, xMax, yMax, rowH = 7, color = 'rgba(15, 23, 42, 0.24)') {
  target.save();
  clipPathFn(target);
  target.strokeStyle = color;
  target.lineWidth = 1;
  target.beginPath();
  let row = 0;
  for (let y = yMin; y < yMax; y += rowH) {
    target.moveTo(xMin, y);
    target.lineTo(xMax, y);
    const offset = (row % 2) * 5;
    for (let x = xMin + offset; x < xMax; x += 10) {
      target.moveTo(x, y);
      target.lineTo(x, y + rowH);
    }
    row += 1;
  }
  target.stroke();
  target.restore();
}

/**
 * Fachwerk-Balken und feine Ziegellinien fuer ein kleines Dorfhaus.
 */
export function paintHalfTimberHouse(target, hs, epal) {
  const left = hs.cx - hs.w / 2;
  const top = hs.y - hs.h;
  target.save();
  target.strokeStyle = epal.wallDark;
  target.globalAlpha = 0.42;
  target.lineWidth = 1.4;
  // Waagerechter Riegel + Eckstaender
  target.beginPath();
  target.moveTo(left + 1, top + hs.h * 0.62);
  target.lineTo(left + hs.w - 1, top + hs.h * 0.62);
  target.moveTo(left + hs.w * 0.5, top + 2);
  target.lineTo(left + hs.w * 0.5, hs.y);
  target.moveTo(left + 2, top + 2);
  target.lineTo(left + hs.w * 0.16, top + hs.h * 0.62);
  target.moveTo(left + hs.w - 2, top + 2);
  target.lineTo(left + hs.w * 0.84, top + hs.h * 0.62);
  target.stroke();
  target.restore();
}

/**
 * Gotisches Masswerk / Sprossen fuer ein Kirchenschiff-Fenster.
 */
export function paintWindowTracery(target, win, color) {
  target.save();
  target.strokeStyle = color;
  target.lineWidth = 1.1;
  const midY = win.top + (win.bottom - win.top) * 0.42;
  target.beginPath();
  target.moveTo(win.cx, win.top + 3);
  target.lineTo(win.cx, win.bottom);
  target.moveTo(win.cx - win.w * 0.46, midY);
  target.lineTo(win.cx + win.w * 0.46, midY);
  target.stroke();
  target.beginPath();
  target.arc(win.cx, win.top + win.w * 0.52, Math.max(1.8, win.w * 0.18), 0, TAU);
  target.stroke();
  target.restore();
}

/**
 * Kieselsteine und zarte Raender auf dem Kirchhof-Kiesweg sowie Mauerfugen.
 */
export function paintCourtyardDetails(target, o, epal) {
  const rng = createRng(0x4f19b2);
  // Dezenter Gebaeudeschatten von Turm und Schiff auf dem Kirchhuegel
  target.save();
  target.fillStyle = 'rgba(15, 23, 42, 0.22)';
  target.beginPath();
  target.ellipse(o.towerCenterX + 18, o.towerBaseY + 2, o.towerW * 0.72, 9, 0, 0, TAU);
  target.fill();
  target.beginPath();
  target.ellipse(o.nave.x + o.nave.w * 0.54, o.towerBaseY + 2, o.nave.w * 0.58, 8, 0, 0, TAU);
  target.fill();
  target.restore();

  // Feine Kiesel-Punkte auf dem Weg
  target.save();
  for (let i = 0; i < 24; i += 1) {
    const t = i / 24;
    const py = o.towerBaseY + 6 + t * (Math.max(o.towerBaseY + 60, o.horizonY + 120) - o.towerBaseY - 8);
    const px = o.towerCenterX - 10 + (rng() - 0.4) * (24 + t * 28);
    target.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.28)' : 'rgba(60,44,28,0.18)';
    target.fillRect(px, py, 2.2, 1.5);
  }
  target.restore();

  // Mauerfugen in der Kirchhofmauer
  target.save();
  target.strokeStyle = epal.wallDark;
  target.globalAlpha = 0.28;
  target.lineWidth = 1;
  const wy = o.towerBaseY + 18;
  for (const [x1, x2] of [
    [0, o.towerCenterX - 24],
    [o.towerCenterX + 18, o.w],
  ]) {
    for (let x = x1 + 12; x < x2; x += 16) {
      target.beginPath();
      target.moveTo(x, wy + 2);
      target.lineTo(x, wy + 10);
      target.stroke();
    }
  }
  target.restore();
}
