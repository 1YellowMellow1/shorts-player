/**
 * DOM-freie Effekt- und Bewegungsphysik fuer die Portalwaschanlage.
 * Beinhaltet:
 * - Deterministischen Zufallsgenerator (Mulberry32)
 * - Monotone kubische Hermite-Kontur (Fritsch-Carlson, kein Ueberschwingen)
 * - Kreis-Kontur-Kontaktberechnung fuer die Dachwalze
 * - Festen Partikel-Pool (max. 180 Partikel, max. 8 grosse Seifenblasen)
 * - Zweistufige Federung vorne/hinten, Traegheit fuer Tor/Portal/Walze/Trockner
 * - Fransen-Dynamik, Schaum-Sackung/Ablauf, Pfuetzen & Tropfenringe
 * - Innenraum-Tropfenphysik und 3-stufige Qualitaetssteuerung mit Hysterese
 */

export const MAX_FX_PARTICLES = 180;
export const MAX_FX_BUBBLES = 8;
export const FIXED_FX_DT = 1 / 60;
export const ZONE_FX_COUNT = 10;

export const QUALITY_TIERS = [
  { id: 0, maxDpr: 1.25, particleScale: 0.5, waveStrips: 4, reflectionStep: 2 },
  { id: 1, maxDpr: 1.5, particleScale: 0.75, waveStrips: 7, reflectionStep: 1 },
  { id: 2, maxDpr: 2.0, particleScale: 1.0, waveStrips: 12, reflectionStep: 1 },
];

const clamp = (v, min, max) => Math.max(min, Math.min(max, Number.isFinite(v) ? v : min));

/** Deterministischer PRNG (Mulberry32) mit einstellbarem Startwert. */
export function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const splineCache = new WeakMap();

/**
 * Berechnet Fritsch-Carlson Tangenten fuer monotone kubische Interpolation.
 * Trifft alle Stuetzpunkte exakt und schwingt zwischen zwei Punkten nie ueber.
 */
function getContourSpline(vehicle) {
  if (splineCache.has(vehicle)) return splineCache.get(vehicle);
  const pts = vehicle.contour;
  const n = pts.length;
  const u = new Float64Array(n);
  const h = new Float64Array(n);
  for (let i = 0; i < n; i += 1) {
    u[i] = pts[i].u;
    h[i] = pts[i].h;
  }

  const dx = new Float64Array(n - 1);
  const d = new Float64Array(n - 1);
  for (let i = 0; i < n - 1; i += 1) {
    dx[i] = Math.max(1e-6, u[i + 1] - u[i]);
    d[i] = (h[i + 1] - h[i]) / dx[i];
  }

  const m = new Float64Array(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];

  // Industrie-Kanten bei Kipper/Koffer bewusst leicht absetzen
  const sharpCorners = vehicle.kind === 'dump' || vehicle.kind === 'firetruck' || vehicle.kind === 'van';
  for (let i = 1; i < n - 1; i += 1) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else if (sharpCorners && (Math.abs(d[i] - d[i - 1]) > 1.8 || (vehicle.kind === 'dump' && i === 3))) {
      m[i] = (d[i - 1] + d[i]) * 0.25;
    } else {
      const w1 = 2 * dx[i] + dx[i - 1];
      const w2 = dx[i] + 2 * dx[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }

  // Fritsch-Carlson Monotonie-Begrenzung (verhindert jedes Ueberschwingen)
  for (let i = 0; i < n - 1; i += 1) {
    if (Math.abs(d[i]) < 1e-8) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const s = a * a + b * b;
      if (s > 9) {
        const t = 3 / Math.sqrt(s);
        m[i] = t * a * d[i];
        m[i + 1] = t * b * d[i];
      }
    }
  }

  const data = { u, h, dx, m, n };
  splineCache.set(vehicle, data);
  return data;
}

/**
 * Weiche Fahrzeughoehe in [0.2, 1.05] per monotoner kubischer Interpolation.
 * Karosserie, Schaum, Dachwalze und Trockner teilen sich exakt diese Funktion.
 */
export function sampleSmoothContour(vehicle, rawU) {
  const sp = getContourSpline(vehicle);
  const { u, h, dx, m, n } = sp;
  const x = clamp(rawU, 0, 1);
  if (x <= u[0]) return clamp(h[0], 0.2, 1.05);
  if (x >= u[n - 1]) return clamp(h[n - 1], 0.2, 1.05);

  let i = 0;
  while (i < n - 2 && x > u[i + 1]) i += 1;
  const seg = dx[i];
  const t = (x - u[i]) / seg;
  const t2 = t * t;
  const t3 = t2 * t;

  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + t;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;

  const val = h00 * h[i] + h10 * seg * m[i] + h01 * h[i + 1] + h11 * seg * m[i + 1];
  return clamp(val, 0.2, 1.05);
}

/**
 * Berechnet die hoechste sichere Walzen-Mittelpunkt-Y-Koordinate (in Canvas-Pixeln,
 * nach unten wachsend), sodass der Kreis der Dachwalze an keiner Stelle ihrer Breite
 * die weiche Fahrzeugkontur durchdringt.
 */
export function computeRollerContactY(vehicle, portalU, rollerRadiusPx, carW, carH, floorY, samples = 0) {
  const r = Math.max(4, rollerRadiusPx);
  const safeW = Math.max(1, carW);
  const n = samples > 0 ? samples : Math.max(56, Math.ceil(r * 2));
  let minCenterY = floorY - r;
  for (let i = 0; i <= n; i += 1) {
    const dxPx = (i / n) * 2 * r - r;
    const sampleU = portalU + dxPx / safeW;
    if (sampleU < -0.02 || sampleU > 1.02) continue;
    const surfY = floorY - sampleSmoothContour(vehicle, sampleU) * carH;
    const verticalDrop = Math.sqrt(Math.max(0, r * r - dxPx * dxPx));
    const maxAllowedCenterY = surfY - verticalDrop;
    if (maxAllowedCenterY < minCenterY) {
      minCenterY = maxAllowedCenterY;
    }
  }
  return minCenterY - 0.15;
}

function makeParticleSlot() {
  return {
    active: false,
    kind: 'drop',
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    r: 2,
    life: 0,
    maxLife: 1,
    sizeIdx: 0,
    colorIdx: 0,
    seed: 0,
    bounced: false,
  };
}

function makeGlassDrops(rng, count = 34) {
  const list = [];
  for (let i = 0; i < count; i += 1) {
    list.push({
      x: 0.04 + rng() * 0.92,
      y: rng(),
      r: 2.2 + rng() * 4.8,
      vy: 0.04 + rng() * 0.14,
      vx: 0,
      wobble: rng() * 6.283,
      trail: 0.02 + rng() * 0.06,
      cleared: 0,
    });
  }
  return list;
}

export function createFxState({ seed = 4242, reducedMotion = false } = {}) {
  const rng = createRng(seed);
  const pool = [];
  for (let i = 0; i < MAX_FX_PARTICLES; i += 1) {
    pool.push(makeParticleSlot());
  }

  return {
    seed,
    rng,
    reducedMotion: Boolean(reducedMotion),
    accum: 0,
    time: 0,

    // Federung vorne/hinten getrennt (Pixel-Versatz nach unten + Geschwindigkeit)
    suspFront: 0,
    suspFrontVel: 0,
    suspRear: 0,
    suspRearVel: 0,
    prevCarX: 0.5,
    carVelX: 0,
    wheelAngle: 0,

    // Portal-, Walzen-, Tor- und Trockner-Traegheit
    portalUVisual: 0.94,
    prevPortalU: 0.94,
    portalVelU: 0,
    portalLurch: 0,
    portalWheelAngle: 0,
    rollerRpm: 0,
    rollerAngle: 0,
    rollerY: null,
    rollerYVel: 0,
    doorVisual: 0,
    doorVel: 0,
    dryerVisual: 0,
    dryerVel: 0,
    brushDeployVisual: 0,
    wheelBrushVisual: 0,
    fringeLift: 0,
    sheetTremor: 0,
    cabinShakeX: 0,
    cabinShakeY: 0,
    cabinDarken: 0,

    // Hallenboden-Feuchte, Pfuetzen & Tropfenringe
    floorWetness: 0.30,
    puddles: [0.35, 0.42, 0.28],
    ripples: [],
    runoffStreaks: [],

    // Schaum-Massen-Dynamik (Sacken & Rutschen)
    foamSag: new Float32Array(ZONE_FX_COUNT),
    foamSlide: new Float32Array(ZONE_FX_COUNT),

    // Fester Partikel-Pool
    pool,
    activeParticles: 0,
    activeBubbles: 0,

    // Innenansicht-Scheibe & Wischer-Kante
    glassDrops: makeGlassDrops(rng, 34),
    wiperPhasePrev: 0,
    wiperStreak: 0,
    glassDirtyFilm: 0.15,

    // 3-stufige Qualitaetssteuerung mit Hysterese
    qualityTier: 2,
    slowAccumMs: 0,
    fastAccumMs: 0,
    tierCooldown: 0,
  };
}

export function spawnFxParticle(fx, cfg) {
  const isBubble = cfg.kind === 'bubble';
  if (isBubble && fx.activeBubbles >= MAX_FX_BUBBLES) return false;

  const tier = QUALITY_TIERS[fx.qualityTier] || QUALITY_TIERS[2];
  const motionScale = fx.reducedMotion ? 0.5 : 1;
  const softCap = Math.max(24, Math.floor(MAX_FX_PARTICLES * tier.particleScale * motionScale));
  if (!isBubble && fx.activeParticles >= softCap) return false;

  for (let i = 0; i < MAX_FX_PARTICLES; i += 1) {
    const slot = fx.pool[i];
    if (!slot.active) {
      slot.active = true;
      slot.kind = cfg.kind || 'drop';
      slot.x = cfg.x || 0;
      slot.y = cfg.y || 0;
      slot.vx = cfg.vx || 0;
      slot.vy = cfg.vy || 0;
      slot.r = cfg.r || 2.5;
      slot.life = cfg.life || 0.7;
      slot.maxLife = Math.max(0.05, cfg.maxLife || slot.life);
      slot.sizeIdx = cfg.sizeIdx || 0;
      slot.colorIdx = cfg.colorIdx || 0;
      slot.seed = fx.rng();
      slot.bounced = false;
      fx.activeParticles += 1;
      if (isBubble) fx.activeBubbles += 1;
      return true;
    }
  }
  return false;
}

export function popBubbleAt(fx, x, y, hitPad = 14) {
  for (let i = fx.pool.length - 1; i >= 0; i -= 1) {
    const p = fx.pool[i];
    if (!p.active || p.kind !== 'bubble') continue;
    if (Math.hypot(x - p.x, y - p.y) <= p.r + hitPad) {
      p.active = false;
      fx.activeParticles = Math.max(0, fx.activeParticles - 1);
      fx.activeBubbles = Math.max(0, fx.activeBubbles - 1);
      for (let s = 0; s < 3; s += 1) {
        spawnFxParticle(fx, {
          kind: 'sparkle',
          x: p.x + (fx.rng() - 0.5) * 14,
          y: p.y + (fx.rng() - 0.5) * 14,
          vx: (fx.rng() - 0.5) * 44,
          vy: (fx.rng() - 0.5) * 44,
          r: 6,
          life: 0.36,
          maxLife: 0.36,
        });
      }
      return { x: p.x, y: p.y };
    }
  }
  return null;
}

export function updateQualityTier(fx, renderMs, dtSec) {
  fx.tierCooldown = Math.max(0, fx.tierCooldown - dtSec);
  if (fx.tierCooldown > 0) return fx.qualityTier;

  if (renderMs > 8.5) {
    fx.slowAccumMs += dtSec * 1000;
    fx.fastAccumMs = 0;
    if (fx.slowAccumMs >= 1800 && fx.qualityTier > 0) {
      fx.qualityTier -= 1;
      fx.slowAccumMs = 0;
      fx.tierCooldown = 4.0;
    }
  } else if (renderMs < 4.2) {
    fx.fastAccumMs += dtSec * 1000;
    fx.slowAccumMs = 0;
    if (fx.fastAccumMs >= 5000 && fx.qualityTier < 2) {
      fx.qualityTier += 1;
      fx.fastAccumMs = 0;
      fx.tierCooldown = 5.0;
    }
  } else {
    fx.slowAccumMs = Math.max(0, fx.slowAccumMs - dtSec * 300);
    fx.fastAccumMs = Math.max(0, fx.fastAccumMs - dtSec * 300);
  }
  return fx.qualityTier;
}

function stepSingle(fx, state, dt, metrics) {
  fx.time += dt;
  const tools = state.tools || {};
  const parked = state.carState === 'parked';
  const inside = state.view === 'inside';
  const width = metrics?.width || 412;
  const floorY = metrics?.floorY || 650;
  const carW = metrics?.carW || 300;
  const carH = metrics?.carH || 132;
  const carLeft = metrics?.carLeft ?? width * 0.5 - carW / 2;
  const dashY = metrics?.dashY || floorY * 0.8;
  const wheelR = Math.max(18, Math.min(28, carW * 0.090));
  const portalPx = metrics?.portalPx ?? (width * 0.5 - carW / 2 + state.portalU * carW);
  const targetSurfY = metrics?.contourY ?? floorY - carH * 0.6;

  // Fahrzeugbewegung & exakte Raddrehung nach gefahrener Strecke
  const dxNorm = state.carX - fx.prevCarX;
  const nextCarVelX = dxNorm / dt;
  const carAccel = clamp((nextCarVelX - fx.carVelX) / dt, -8, 8);
  fx.carVelX = nextCarVelX;
  fx.prevCarX = state.carX;
  if (Math.abs(dxNorm) < 0.4) {
    fx.wheelAngle += (dxNorm * width) / Math.max(8, wheelR);
  }

  // Portal-Traegheit & Anfahr-Rucken
  const du = state.portalU - fx.prevPortalU;
  fx.prevPortalU = state.portalU;
  const targetVelU = du / dt;
  const pAccel = clamp((targetVelU - fx.portalVelU) / dt, -10, 10);
  fx.portalVelU += (targetVelU - fx.portalVelU) * Math.min(1, dt * 12);
  fx.portalUVisual += (state.portalU - fx.portalUVisual) * Math.min(1, dt * 16);
  fx.portalWheelAngle += du * (carW / 5.2);
  if (!fx.reducedMotion) {
    fx.portalLurch += (clamp(-pAccel * 0.008, -0.028, 0.028) - fx.portalLurch) * Math.min(1, dt * 8);
  } else {
    fx.portalLurch = 0;
  }

  // Schwere Tor-Dynamik mit kleinem Nachfedern beim Aufsetzen
  const doorTarget = state.doorOpen;
  fx.doorVel += (doorTarget - fx.doorVisual) * 58 * dt;
  fx.doorVel *= Math.exp(-9.5 * dt);
  fx.doorVisual = clamp(fx.doorVisual + fx.doorVel * dt, 0, 1.06);

  // Schwere Walzen-Drehzahl (Anlauf/Auslauf mit Traegheit) & Fransen-Aufstellung
  const brushActive = Boolean(tools.brush || tools.wheelBrush);
  const targetRpm = brushActive ? 1.0 : 0.0;
  fx.rollerRpm += (targetRpm - fx.rollerRpm) * Math.min(1, dt * (brushActive ? 2.4 : 1.5));
  if (fx.rollerRpm > 0.005) {
    fx.rollerAngle += fx.rollerRpm * dt * 7.2;
  }
  fx.fringeLift += (Math.min(1, fx.rollerRpm * 1.15) - fx.fringeLift) * Math.min(1, dt * 5);

  fx.brushDeployVisual += (state.brushDeploy - fx.brushDeployVisual) * Math.min(1, dt * 5.2);
  fx.wheelBrushVisual += (state.wheelBrushExtend - fx.wheelBrushVisual) * Math.min(1, dt * 6.0);
  fx.dryerVel += (state.dryerDeploy - fx.dryerVisual) * 32 * dt;
  fx.dryerVel *= Math.exp(-7.5 * dt);
  fx.dryerVisual = clamp(fx.dryerVisual + fx.dryerVel * dt, 0, 1.05);

  // Getrennte Federung vorne und hinten
  const brushOnCar = parked && fx.brushDeployVisual > 0.25 && state.portalU >= 0.03 && state.portalU <= 0.97;
  const weightFront = brushOnCar ? clamp((state.portalU - 0.15) / 0.7, 0, 1) * 4.2 * fx.brushDeployVisual : 0;
  const weightRear = brushOnCar ? clamp((0.85 - state.portalU) / 0.7, 0, 1) * 4.2 * fx.brushDeployVisual : 0;
  const diveFront = clamp(carAccel * -1.4, -4, 4);
  const diveRear = clamp(carAccel * 1.4, -4, 4);
  const roadJitter = !fx.reducedMotion && state.carState !== 'parked' ? Math.sin(fx.time * 22) * 0.7 : 0;
  const hornKick = !fx.reducedMotion && state.hornFlash > 0.55 ? -26 : 0;

  if (hornKick !== 0 && Math.abs(fx.suspFrontVel) < 10) {
    fx.suspFrontVel = hornKick;
    fx.suspRearVel = hornKick * 0.8;
  }

  fx.suspFrontVel += (weightFront + diveFront + roadJitter - fx.suspFront) * 105 * dt;
  fx.suspFrontVel *= Math.exp(-9.2 * dt);
  fx.suspFront = clamp(fx.suspFront + fx.suspFrontVel * dt, -6, 6);

  fx.suspRearVel += (weightRear + diveRear - roadJitter * 0.6 - fx.suspRear) * 98 * dt;
  fx.suspRearVel *= Math.exp(-9.0 * dt);
  fx.suspRear = clamp(fx.suspRear + fx.suspRearVel * dt, -6, 6);

  // Minimales Blech-Zittern unter Hochdruck & Kabinen-Wackeln bei Buerstenkontakt
  if (!fx.reducedMotion && parked && tools.water) {
    fx.sheetTremor = Math.sin(fx.time * 68) * 0.45;
  } else {
    fx.sheetTremor *= Math.exp(-12 * dt);
  }
  const rollerNearWindshield = inside && brushOnCar && state.portalU >= 0.55 && state.portalU <= 0.96;
  fx.cabinDarken += ((rollerNearWindshield ? 0.34 : 0) - fx.cabinDarken) * Math.min(1, dt * 6);
  if (!fx.reducedMotion && rollerNearWindshield) {
    fx.cabinShakeX = Math.sin(fx.time * 34) * 1.4 * fx.rollerRpm;
    fx.cabinShakeY = Math.cos(fx.time * 29) * 1.1 * fx.rollerRpm;
  } else {
    fx.cabinShakeX = 0;
    fx.cabinShakeY = 0;
  }

  // Bodenfeuchte & Pfuetzen
  const anyWet = Boolean(tools.water || tools.foam || tools.underbody);
  if (anyWet) {
    fx.floorWetness = clamp(fx.floorWetness + dt * 0.24, 0.12, 1);
    for (let i = 0; i < fx.puddles.length; i += 1) {
      fx.puddles[i] = clamp(fx.puddles[i] + dt * 0.09, 0.08, 1);
    }
  } else if (tools.dryer) {
    fx.floorWetness = clamp(fx.floorWetness - dt * 0.10, 0.12, 1);
    for (let i = 0; i < fx.puddles.length; i += 1) {
      fx.puddles[i] = clamp(fx.puddles[i] - dt * 0.12, 0.05, 1);
    }
  } else {
    fx.floorWetness = clamp(fx.floorWetness - dt * 0.015, 0.14, 1);
  }

  // Schaum-Sacken und langsames Abrutschen je Zone
  const zones = state.zones || [];
  for (let i = 0; i < Math.min(ZONE_FX_COUNT, zones.length); i += 1) {
    const f = zones[i].foam || 0;
    if (f > 0.08) {
      fx.foamSag[i] = clamp(fx.foamSag[i] + dt * 0.08, 0, 1);
      fx.foamSlide[i] = (fx.foamSlide[i] + dt * (0.04 + f * 0.06)) % 1;
    } else {
      fx.foamSag[i] = Math.max(0, fx.foamSag[i] - dt * 0.35);
      fx.foamSlide[i] = Math.max(0, fx.foamSlide[i] - dt * 0.25);
    }
  }

  // Brauner Schmutz-Ablauf unter bearbeiteten Stellen
  if (!inside && parked && (tools.water || tools.foam || tools.brush)) {
    const idx = clamp(Math.floor(state.portalU * ZONE_FX_COUNT), 0, ZONE_FX_COUNT - 1);
    const z = zones[idx];
    if (z && z.dust > 0.08 && fx.runoffStreaks.length < 18 && fx.rng() < 0.22) {
      fx.runoffStreaks.push({
        xNorm: clamp((idx + 0.15 + fx.rng() * 0.7) / ZONE_FX_COUNT, 0.04, 0.96),
        yFrac: 0.45 + fx.rng() * 0.25,
        len: 0.12 + fx.rng() * 0.16,
        alpha: 0.45 + z.dust * 0.45,
        speed: 0.35 + fx.rng() * 0.28,
      });
    }
  }
  for (let i = fx.runoffStreaks.length - 1; i >= 0; i -= 1) {
    const rs = fx.runoffStreaks[i];
    rs.yFrac += rs.speed * dt;
    rs.alpha -= dt * 0.32;
    if (rs.alpha <= 0.02 || rs.yFrac > 1.08) {
      fx.runoffStreaks.splice(i, 1);
    }
  }

  // Tropfenringe auf dem nassen Boden
  if (!inside && anyWet && fx.floorWetness > 0.28 && fx.ripples.length < 12 && fx.rng() < 0.18) {
    fx.ripples.push({
      x: carLeft + fx.rng() * carW,
      y: floorY + 26 + fx.rng() * 34,
      r: 3,
      life: 0.75,
      maxLife: 0.75,
    });
  }
  for (let i = fx.ripples.length - 1; i >= 0; i -= 1) {
    const rp = fx.ripples[i];
    rp.life -= dt;
    rp.r += 24 * dt;
    if (rp.life <= 0) fx.ripples.splice(i, 1);
  }

  // Partikel emittieren (Pool <= 180, grosse Seifenblasen <= 8)
  const spawnX = inside ? width * (0.14 + fx.rng() * 0.72) : portalPx + (fx.rng() - 0.5) * 56;
  const spawnTopY = inside ? fx.rng() * dashY * 0.48 : floorY - carH - 42;

  if (parked && tools.water) {
    if (fx.rng() < 0.85) {
      spawnFxParticle(fx, {
        kind: 'drop',
        x: spawnX,
        y: inside ? spawnTopY : targetSurfY - 4,
        vx: (fx.rng() - 0.5) * 140,
        vy: inside ? 220 + fx.rng() * 140 : -75 - fx.rng() * 85,
        r: 1.9 + fx.rng() * 1.9,
        life: 0.58 + fx.rng() * 0.24,
        maxLife: 0.82,
      });
    }
    if (fx.rng() < 0.42) {
      spawnFxParticle(fx, {
        kind: 'mist',
        x: spawnX,
        y: inside ? fx.rng() * dashY * 0.7 : targetSurfY + 4,
        vx: (fx.rng() - 0.5) * 48,
        vy: -16 - fx.rng() * 22,
        r: 16 + fx.rng() * 16,
        life: 0.65 + fx.rng() * 0.35,
        maxLife: 1.0,
      });
    }
  }

  if (parked && tools.underbody) {
    if (fx.rng() < 0.65) {
      spawnFxParticle(fx, {
        kind: 'drop',
        x: inside ? spawnX : carLeft + fx.rng() * carW,
        y: inside ? dashY - 12 : floorY - 2,
        vx: (fx.rng() - 0.5) * 90,
        vy: -145 - fx.rng() * 75,
        r: 2.0 + fx.rng() * 1.7,
        colorIdx: 1,
        life: 0.52,
        maxLife: 0.52,
      });
    }
  }

  if (parked && tools.foam) {
    // Dichter Schaum-Flockenspray + max 8 grosse Blasen
    if (fx.rng() < 0.42) {
      spawnFxParticle(fx, {
        kind: 'foam',
        x: spawnX,
        y: inside ? fx.rng() * dashY * 0.75 : targetSurfY + fx.rng() * 28,
        vx: (fx.rng() - 0.5) * 44,
        vy: 18 + fx.rng() * 48,
        r: 5 + fx.rng() * 7,
        sizeIdx: Math.floor(fx.rng() * 3),
        life: 0.9 + fx.rng() * 0.6,
        maxLife: 1.5,
      });
    }
    if (fx.activeBubbles < MAX_FX_BUBBLES && fx.rng() < 0.08) {
      spawnFxParticle(fx, {
        kind: 'bubble',
        x: spawnX,
        y: inside ? fx.rng() * dashY * 0.75 : floorY - carH * (0.45 + fx.rng() * 0.55),
        vx: (fx.rng() - 0.5) * 32,
        vy: -26 - fx.rng() * 38,
        r: 12 + fx.rng() * 10,
        life: 3.0 + fx.rng() * 1.8,
        maxLife: 4.8,
      });
    }
  }

  if (parked && (tools.brush || tools.wheelBrush) && fx.rng() < 0.35) {
    spawnFxParticle(fx, {
      kind: 'mist',
      x: spawnX,
      y: inside ? fx.rng() * dashY * 0.7 : targetSurfY + fx.rng() * 24,
      vx: (fx.rng() - 0.5) * 72,
      vy: -14 - fx.rng() * 24,
      r: 14 + fx.rng() * 12,
      life: 0.55,
      maxLife: 0.55,
    });
  }

  if (parked && tools.dryer && fx.rng() < 0.72) {
    const dir = fx.rng() > 0.5 ? 1 : -1;
    spawnFxParticle(fx, {
      kind: 'drop',
      x: inside ? spawnX : portalPx + (fx.rng() - 0.5) * 48,
      y: inside ? fx.rng() * dashY * 0.8 : targetSurfY + 4,
      vx: dir * (175 + fx.rng() * 130),
      vy: inside ? -160 : -15 + fx.rng() * 75,
      r: 1.7 + fx.rng() * 1.6,
      life: 0.42,
      maxLife: 0.42,
    });
  }

  if (parked && state.sparkleTimer > 0 && fx.rng() < 0.25) {
    spawnFxParticle(fx, {
      kind: 'sparkle',
      x: inside ? fx.rng() * width : carLeft + fx.rng() * carW,
      y: inside ? fx.rng() * dashY * 0.78 : floorY - carH * (0.25 + fx.rng() * 0.72),
      vx: (fx.rng() - 0.5) * 10,
      vy: -12 - fx.rng() * 14,
      r: 8 + fx.rng() * 7,
      life: 0.85,
      maxLife: 0.85,
    });
  }

  // Pool integrieren
  const limitY = inside ? dashY : floorY + 26;
  let countAll = 0;
  let countBub = 0;
  for (let i = 0; i < MAX_FX_PARTICLES; i += 1) {
    const p = fx.pool[i];
    if (!p.active) continue;
    p.life -= dt;
    if (p.life <= 0 || p.y > limitY + 18 || p.y < -50 || p.x < -60 || p.x > width + 60) {
      p.active = false;
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.kind === 'drop') {
      if (!(inside && tools.dryer)) p.vy += 320 * dt;
      if (!inside && !p.bounced && p.y >= floorY + 2) {
        p.bounced = true;
        p.y = floorY + 2;
        p.vy = -Math.abs(p.vy) * 0.28;
        p.vx *= 0.65;
        p.life = Math.min(p.life, 0.22);
      }
    } else if (p.kind === 'foam') {
      p.vy += 90 * dt;
      p.vx *= Math.exp(-2.8 * dt);
    } else if (p.kind === 'bubble') {
      p.x += Math.sin(fx.time * 2.6 + p.seed * 12) * 16 * dt;
    } else if (p.kind === 'mist') {
      p.r += 20 * dt;
      p.vx *= Math.exp(-2.2 * dt);
    }
    countAll += 1;
    if (p.kind === 'bubble') countBub += 1;
  }
  fx.activeParticles = countAll;
  fx.activeBubbles = countBub;

  // Innenansicht-Scheibentropfen (wachsen, verbinden sich, laufen ab / reissen im Trockner ab)
  for (let i = 0; i < fx.glassDrops.length; i += 1) {
    const d = fx.glassDrops[i];
    if (tools.dryer) {
      d.y -= (d.vy * 3.1 + 0.14) * dt;
      d.x += Math.sin(fx.time * 10 + d.wobble) * 0.04 * dt;
      d.cleared = Math.max(0, d.cleared - dt * 0.4);
      if (d.y < -0.06) {
        d.y = 1.04;
        d.x = 0.04 + fx.rng() * 0.92;
        d.r = 1.8 + fx.rng() * 3.5;
      }
    } else if (tools.water || tools.foam || tools.underbody) {
      d.r = Math.min(8.5, d.r + dt * (tools.foam ? 0.4 : 0.75));
      d.y += d.vy * (tools.foam ? 0.28 : 1.0) * (0.6 + d.r * 0.12) * dt;
      if (d.y > 1.05) {
        d.y = -0.04;
        d.x = 0.04 + fx.rng() * 0.92;
        d.r = 2.0 + fx.rng() * 3.0;
      }
    }
  }
}

/** Fester Schrittweite-Integrator (sicher auch bei dt = 0.05). */
export function stepFx(fx, state, rawDt, metrics) {
  const clampedDt = clamp(rawDt, 0.001, 0.05);
  fx.accum = Math.min(0.1, fx.accum + clampedDt);
  while (fx.accum >= FIXED_FX_DT) {
    stepSingle(fx, state, FIXED_FX_DT, metrics);
    fx.accum -= FIXED_FX_DT;
  }
  return fx;
}
