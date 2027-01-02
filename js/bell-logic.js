/**
 * Spiel- und Physiklogik der Glockenstube (100 % DOM-frei, direkt in node:test prüfbar).
 * Kein Verlieren, keine Punkte, kein Zeitdruck: jede Glocke schwingt mit echter
 * Pendeldynamik und eigenem Klöppel-Pendel.
 */

export const FIXED_DT = 1 / 60;
export const TIMES_OF_DAY = ['morning', 'day', 'evening', 'night'];
export const VIEWS = ['inside', 'outside'];
export const WEATHER_TYPES = ['clouds', 'rain', 'storm', 'snow', 'hail', 'wind', 'fog', 'rainbow'];
export const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
export const HOLIDAYS = [
  'none',
  'christmas',
  'newyear',
  'easter',
  'halloween',
  'martin',
  'carnival',
  'advent',
  'birthday',
];

export function normalizeSeason(val) {
  return SEASONS.includes(val) ? val : 'summer';
}

export function normalizeHoliday(val) {
  return HOLIDAYS.includes(val) ? val : 'none';
}

export function normalizeWeather(savedWeather = {}) {
  const out = {};
  for (const id of WEATHER_TYPES) {
    out[id] = Boolean(savedWeather && typeof savedWeather === 'object' && savedWeather[id]);
  }
  return out;
}

export const BELLS = [
  {
    id: 'big',
    label: 'Große Glocke',
    freq: 220.0,
    omega0: 1.85,
    damping: 0.40,
    targetAmp: 1.14,
    maxAmp: 1.36,
    clapperLimit: 0.34,
    clapperOmega: 3.1,
    pan: 0.0,
    decay: 9.5,
    mass: 1.0,
    size: 1.0,
  },
  {
    id: 'mid',
    label: 'Mittlere Glocke',
    freq: 261.63,
    omega0: 2.15,
    damping: 0.42,
    targetAmp: 1.12,
    maxAmp: 1.36,
    clapperLimit: 0.33,
    clapperOmega: 3.55,
    pan: -0.35,
    decay: 7.4,
    mass: 0.78,
    size: 0.84,
  },
  {
    id: 'small',
    label: 'Kleine Glocke',
    freq: 329.63,
    omega0: 2.55,
    damping: 0.44,
    targetAmp: 1.10,
    maxAmp: 1.36,
    clapperLimit: 0.32,
    clapperOmega: 4.1,
    pan: 0.35,
    decay: 5.8,
    mass: 0.58,
    size: 0.69,
  },
];

export const BELL_MAP = Object.fromEntries(BELLS.map((b) => [b.id, b]));

const MAX_DT = 0.05;
const STRIKE_MIN_ANGLE = 0.40;
const STRIKE_MIN_REL_VEL = 0.45;
const STRIKE_SIDE_COOLDOWN = 0.24;
const MOTOR_ACTIVE_ANGLE = 0.56;
const HAMMER_COOLDOWN = 0.35;
const HAMMER_STRIKE_DELAY = 0.14;
const BIRD_COOLDOWN = 16;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function createSingleBellState(spec) {
  return {
    id: spec.id,
    angle: 0,
    vel: 0,
    clapperAngle: 0,
    clapperVel: 0,
    motorOn: false,
    ropePull: 0,
    lastStrikeLeft: -10,
    lastStrikeRight: -10,
    strikeFlash: 0,
    wheelAngle: 0,
    creakCooldown: 0,
    prevVelSign: 0,
    vibAmp: 0,
    vibPhase: 0,
    ropeWave: 0,
    ropeWaveVel: 0,
    tasselAngle: 0,
    tasselVel: 0,
    motorSpin: 0,
  };
}

export function createBellState(saved = {}) {
  const timeOfDay = TIMES_OF_DAY.includes(saved.timeOfDay) ? saved.timeOfDay : 'day';
  const louversOpen = saved.louversOpen !== false;
  const lampOn = Boolean(saved.lampOn ?? false);
  const view = VIEWS.includes(saved.view) ? saved.view : 'inside';
  const weather = normalizeWeather(saved.weather);
  const season = normalizeSeason(saved.season);
  const holiday = normalizeHoliday(saved.holiday);
  const darkTarget = weather.storm ? 1 : (weather.rain || weather.hail) ? 0.65 : weather.clouds ? 0.42 : 0;

  return {
    bells: Object.fromEntries(BELLS.map((spec) => [spec.id, createSingleBellState(spec)])),
    fullPealActive: false,
    pealQueue: [],
    clock: { hour: 11, quarter: 3, flash: 0 },
    hammer: { phase: 0, active: false, cooldown: 0 },
    hammerQueue: [],
    timeOfDay,
    lampOn,
    louversOpen,
    louverAnim: louversOpen ? 1 : 0,
    view,
    viewAnim: view === 'outside' ? 1 : 0,
    weather,
    weatherOpen: false,
    season,
    holiday,
    seasonOpen: false,
    festiveBurst: 0,
    lightning: {
      flash: 0,
      timer: 1.4,
      boltSeed: 1,
      xFrac: 0.24,
      targetYFrac: 0.94,
      isSpireHit: false,
    },
    windGust: { dir: 1, strength: 0 },
    sunPulse: 0,
    rainbowGlow: 0,
    cloudShift: 0,
    shootingStars: [],
    snowCover: weather.snow ? 1 : season === 'winter' ? 0.72 : 0,
    fogAnim: weather.fog ? 1 : 0,
    rainbowAnim: weather.rainbow ? 1 : 0,
    stormDarkAnim: darkTarget,
    weathervaneAngle: 0,
    weathervaneVel: 0,
    lampAngle: 0,
    lampVel: 0,
    gearAngle: 0,
    gearVel: 0,
    clockHandAnim: 0,
    time: 0,
    birdCooldown: 0,
    birds: [],
    rings: [],
  };
}

function updateFullPealFlag(state) {
  const anyPendingOn = state.pealQueue.some((item) => item.motorOn);
  const allOn = BELLS.every((spec) => state.bells[spec.id].motorOn);
  state.fullPealActive = allOn || anyPendingOn;
}

function spawnBirds(state) {
  const archIds = ['mid', 'big', 'small', 'big'];
  const outVxs = [-0.20, 0.16, 0.26, -0.10];
  const outVys = [-0.15, -0.22, -0.17, -0.26];
  const birds = [];
  for (let i = 0; i < 4; i += 1) {
    birds.push({
      x: -0.08 - i * 0.11,
      y: 0.22 + (i % 3) * 0.065 + (i === 3 ? 0.02 : 0),
      vx: 0.24 + (i % 2) * 0.04,
      vy: -0.025 + (i % 3) * 0.014,
      archId: archIds[i],
      outVx: outVxs[i],
      outVy: outVys[i],
      wingPhase: i * 1.4,
      scale: 0.85 + (i % 3) * 0.14,
      age: 0,
      maxAge: 6.5,
    });
  }
  state.birds.push(...birds);
  state.birdCooldown = BIRD_COOLDOWN;
}

export function bellAction(state, action) {
  if (!action || typeof action !== 'object') return { ok: false };

  if (action.type === 'toggleMotor') {
    const spec = BELL_MAP[action.id];
    if (!spec) return { ok: false };
    const bell = state.bells[spec.id];
    state.pealQueue = state.pealQueue.filter((item) => item.bellId !== spec.id);
    bell.motorOn = !bell.motorOn;
    updateFullPealFlag(state);
    return { ok: true, motorOn: bell.motorOn, bellId: spec.id };
  }

  if (action.type === 'toggleFullPeal') {
    const shouldStart = !state.fullPealActive && !BELLS.every((s) => state.bells[s.id].motorOn);
    state.pealQueue = [];
    if (shouldStart) {
      state.fullPealActive = true;
      state.bells.small.motorOn = true;
      state.pealQueue.push({ at: state.time + 1.2, bellId: 'mid', motorOn: true });
      state.pealQueue.push({ at: state.time + 2.4, bellId: 'big', motorOn: true });
      return { ok: true, fullPealActive: true };
    }
    state.fullPealActive = false;
    state.bells.big.motorOn = false;
    state.pealQueue.push({ at: state.time + 0.8, bellId: 'mid', motorOn: false });
    state.pealQueue.push({ at: state.time + 1.6, bellId: 'small', motorOn: false });
    return { ok: true, fullPealActive: false };
  }

  if (action.type === 'pull') {
    const spec = BELL_MAP[action.id];
    if (!spec) return { ok: false };
    const bell = state.bells[spec.id];
    const strength = clamp(Number(action.strength ?? 1) || 1, 0.35, 1.4);
    bell.ropePull = 1;
    // Kinderfreundlicher Richtungs-Helfer: immer in sinnvolle Schwungrichtung beschleunigen
    let dir;
    if (Math.abs(bell.vel) >= 0.14) {
      dir = bell.vel > 0 ? 1 : -1;
    } else {
      dir = bell.angle <= 0 ? 1 : -1;
    }
    const baseBoost = spec.omega0 * 0.62 * strength;
    bell.vel = clamp(bell.vel + dir * baseBoost, -spec.omega0 * 1.55, spec.omega0 * 1.55);
    bell.ropeWaveVel = clamp(bell.ropeWaveVel + dir * 9.5 * strength, -18, 18);
    bell.tasselVel = clamp(bell.tasselVel - dir * 5.2 * strength, -10, 10);
    return { ok: true, bellId: spec.id, dir };
  }

  if (action.type === 'hammer') {
    if (state.hammer.cooldown > 0) return { ok: false };
    state.hammer.active = true;
    state.hammer.phase = 0;
    state.hammer.cooldown = HAMMER_COOLDOWN;
    state.gearVel = clamp(state.gearVel + 5.0, -14, 14);
    state.hammerQueue.push({
      at: state.time + HAMMER_STRIKE_DELAY,
      bellId: 'big',
      strength: 0.92,
      kind: 'hour',
    });
    return { ok: true };
  }

  if (action.type === 'advanceClock') {
    state.clock.quarter = (state.clock.quarter + 1) % 4;
    if (state.clock.quarter === 0) {
      state.clock.hour = (state.clock.hour % 12) + 1;
    }
    state.clock.flash = 1;
    state.clockHandAnim = 1;
    state.gearVel = clamp(state.gearVel + 7.5, -14, 14);
    // Offene Uhrschläge ersetzen, damit schnelles Antippen sauber bleibt
    state.hammerQueue = state.hammerQueue.filter((item) => item.kind !== 'quarter' && item.kind !== 'hour');
    const qCount = state.clock.quarter === 0 ? 4 : state.clock.quarter;
    for (let i = 0; i < qCount; i += 1) {
      state.hammerQueue.push({
        at: state.time + 0.08 + i * 0.55,
        bellId: 'small',
        strength: 0.66 + (i === qCount - 1 ? 0.08 : 0),
        kind: 'quarter',
      });
    }
    if (state.clock.quarter === 0) {
      const hourStrokes = Math.min(state.clock.hour, 6);
      const baseAt = state.time + 0.08 + qCount * 0.55 + 0.85;
      for (let i = 0; i < hourStrokes; i += 1) {
        state.hammerQueue.push({
          at: baseAt + i * 1.15,
          bellId: 'big',
          strength: 0.94,
          kind: 'hour',
        });
      }
    }
    return { ok: true, hour: state.clock.hour, quarter: state.clock.quarter };
  }

  if (action.type === 'chime') {
    state.hammerQueue = state.hammerQueue.filter((item) => item.kind !== 'chime');
    state.gearVel = clamp(state.gearVel + 6.0, -14, 14);
    const motif = ['small', 'mid', 'big', 'mid'];
    motif.forEach((bellId, idx) => {
      state.hammerQueue.push({
        at: state.time + 0.04 + idx * 0.62,
        bellId,
        strength: idx === 2 ? 0.88 : 0.72,
        kind: 'chime',
      });
    });
    return { ok: true };
  }

  if (action.type === 'cycleTimeOfDay') {
    const idx = TIMES_OF_DAY.indexOf(state.timeOfDay);
    const next = TIMES_OF_DAY[(idx + 1) % TIMES_OF_DAY.length];
    state.timeOfDay = next;
    if (next === 'night') state.lampOn = true;
    return { ok: true, timeOfDay: next, lampOn: state.lampOn };
  }

  if (action.type === 'toggleLamp') {
    state.lampOn = !state.lampOn;
    return { ok: true, lampOn: state.lampOn };
  }

  if (action.type === 'toggleLouvers') {
    state.louversOpen = !state.louversOpen;
    if (state.louversOpen && state.birdCooldown <= 0) {
      const swinging = BELLS.some((s) => Math.abs(state.bells[s.id].angle) > 0.35);
      if (swinging) spawnBirds(state);
    }
    return { ok: true, louversOpen: state.louversOpen };
  }

  if (action.type === 'toggleView') {
    state.view = state.view === 'outside' ? 'inside' : 'outside';
    state.weatherOpen = false;
    state.seasonOpen = false;
    return { ok: true, view: state.view };
  }

  if (action.type === 'setView') {
    if (!VIEWS.includes(action.view)) return { ok: false };
    state.view = action.view;
    state.weatherOpen = false;
    state.seasonOpen = false;
    return { ok: true, view: state.view };
  }

  if (action.type === 'closePanels') {
    state.weatherOpen = false;
    state.seasonOpen = false;
    return { ok: true };
  }

  if (action.type === 'toggleWeather') {
    if (!WEATHER_TYPES.includes(action.id)) return { ok: false };
    state.weather[action.id] = !state.weather[action.id];
    if (action.id === 'storm' && state.weather.storm) {
      state.lightning.timer = 0.25;
    }
    if (action.id === 'storm' && !state.weather.storm) {
      state.lightning.flash = Math.min(state.lightning.flash, 0.2);
    }
    const anyActive = WEATHER_TYPES.some((id) => state.weather[id]);
    return { ok: true, id: action.id, active: state.weather[action.id], anyActive };
  }

  if (action.type === 'clearWeather') {
    for (const id of WEATHER_TYPES) state.weather[id] = false;
    state.lightning.flash = 0;
    return { ok: true };
  }

  if (action.type === 'toggleWeatherPanel') {
    if (state.view !== 'outside') {
      state.weatherOpen = false;
      return { ok: false, weatherOpen: false };
    }
    state.weatherOpen = !state.weatherOpen;
    if (state.weatherOpen) state.seasonOpen = false;
    return { ok: true, weatherOpen: state.weatherOpen };
  }

  if (action.type === 'setSeason') {
    if (!SEASONS.includes(action.season)) return { ok: false };
    state.season = action.season;
    state.seasonOpen = false;
    return { ok: true, season: state.season };
  }

  if (action.type === 'setHoliday') {
    if (!HOLIDAYS.includes(action.holiday)) return { ok: false };
    if (action.holiday === state.holiday && action.holiday !== 'none') {
      state.holiday = 'none';
    } else {
      state.holiday = action.holiday;
    }
    state.seasonOpen = false;
    return { ok: true, holiday: state.holiday };
  }

  if (action.type === 'toggleSeasonPanel') {
    state.seasonOpen = !state.seasonOpen;
    if (state.seasonOpen) state.weatherOpen = false;
    return { ok: true, seasonOpen: state.seasonOpen };
  }

  if (action.type === 'triggerFestiveBurst') {
    state.festiveBurst = 1.0;
    return { ok: true };
  }

  if (action.type === 'triggerLightning') {
    state.lightning.boltSeed += 1;
    state.lightning.flash = 1.0;
    state.lightning.xFrac = clamp(Number(action.xFrac ?? 0.5), 0.06, 0.94);
    state.lightning.targetYFrac = clamp(Number(action.targetYFrac ?? 0.92), 0.16, 0.98);
    state.lightning.isSpireHit = Boolean(action.spireHit);
    state.lightning.timer = 3.4 + ((state.lightning.boltSeed * 19) % 40) / 10;
    if (state.lightning.isSpireHit) {
      state.weathervaneVel = clamp(state.weathervaneVel + 10.5, -18, 18);
    }
    const thunder = {
      delay: state.lightning.isSpireHit ? 0.14 : 0.28,
      intensity: state.lightning.isSpireHit ? 1.0 : 0.88,
    };
    return { ok: true, spireHit: state.lightning.isSpireHit, thunder };
  }

  if (action.type === 'triggerGust') {
    const dir = Number(action.dir) < 0 ? -1 : 1;
    const strength = clamp(Number(action.strength ?? 1) || 1, 0.3, 1.4);
    state.windGust = { dir, strength: Math.max(state.windGust.strength, strength) };
    state.weathervaneVel = clamp(state.weathervaneVel + dir * 8.5 * strength, -18, 18);
    state.cloudShift += dir * 0.045 * strength;
    return { ok: true, dir, strength };
  }

  if (action.type === 'triggerSunPulse') {
    state.sunPulse = 1.0;
    state.snowCover = Math.max(0, state.snowCover - 0.16);
    return { ok: true, snowCover: state.snowCover };
  }

  if (action.type === 'spawnShootingStar') {
    const x = clamp(Number(action.xFrac ?? 0.3), 0.08, 0.92);
    const y = clamp(Number(action.yFrac ?? 0.22), 0.08, 0.52);
    state.shootingStars.push({
      x,
      y,
      vx: x > 0.5 ? -0.48 : 0.48,
      vy: 0.24,
      age: 0,
      maxAge: 0.85,
    });
    if (state.shootingStars.length > 5) state.shootingStars.shift();
    return { ok: true, count: state.shootingStars.length };
  }

  if (action.type === 'triggerRainbowSparkle') {
    state.rainbowGlow = 1.0;
    return { ok: true };
  }

  if (action.type === 'shakeRoofSnow') {
    if (state.snowCover < 0.08) return { ok: false, snowCover: state.snowCover };
    state.snowCover = Math.max(0, state.snowCover - 0.22);
    return { ok: true, snowCover: state.snowCover };
  }

  if (action.type === 'nudgeSnowCover') {
    state.snowCover = Math.min(1, state.snowCover + 0.06);
    return { ok: true, snowCover: state.snowCover };
  }

  if (action.type === 'spinWeathervane') {
    state.weathervaneVel = clamp(state.weathervaneVel + 7.5, -18, 18);
    let birdsSpawned = false;
    if (state.birdCooldown <= 0) {
      spawnBirds(state);
      birdsSpawned = true;
    }
    return { ok: true, birdsSpawned };
  }

  return { ok: false };
}

function stepSingle(state, dt, events) {
  state.time += dt;
  state.birdCooldown = Math.max(0, state.birdCooldown - dt);
  state.clock.flash = Math.max(0, state.clock.flash - dt * 2.4);
  state.hammer.cooldown = Math.max(0, state.hammer.cooldown - dt);

  if (state.hammer.active) {
    state.hammer.phase += dt / 0.44;
    if (state.hammer.phase >= 1) {
      state.hammer.phase = 0;
      state.hammer.active = false;
    }
  }

  // Geplante Vollgeläut-Schaltungen
  if (state.pealQueue.length > 0) {
    const remaining = [];
    for (const item of state.pealQueue) {
      if (item.at <= state.time) {
        const bell = state.bells[item.bellId];
        if (bell && bell.motorOn !== item.motorOn) {
          bell.motorOn = item.motorOn;
          events.motorClicks.push({ bellId: item.bellId, motorOn: item.motorOn });
        }
      } else {
        remaining.push(item);
      }
    }
    state.pealQueue = remaining;
    updateFullPealFlag(state);
  }

  // Geplante Hammer- & Uhrschläge
  if (state.hammerQueue.length > 0) {
    const remaining = [];
    for (const item of state.hammerQueue) {
      if (item.at <= state.time) {
        const bell = state.bells[item.bellId];
        if (bell) {
          if (item.bellId === 'big' && !state.hammer.active) {
            state.hammer.active = true;
            state.hammer.phase = 0.31;
          }
          bell.strikeFlash = Math.max(bell.strikeFlash, 0.9);
          bell.vibAmp = Math.max(bell.vibAmp, 0.55 + 0.45 * item.strength);
          state.gearVel = clamp(state.gearVel + 2.4, -14, 14);
          state.rings.push({
            bellId: item.bellId,
            side: 1,
            age: 0,
            maxAge: 1.5,
            strength: item.strength,
          });
          events.hammerStrikes.push({
            bellId: item.bellId,
            strength: item.strength,
            kind: item.kind,
          });
        }
      } else {
        remaining.push(item);
      }
    }
    state.hammerQueue = remaining;
  }

  // Glocken- und Klöppel-Physik
  for (const spec of BELLS) {
    const bell = state.bells[spec.id];
    const prevAngle = bell.angle;

    let accel = -spec.omega0 * spec.omega0 * Math.sin(bell.angle) - spec.damping * bell.vel;

    if (bell.motorOn) {
      // Energiebasierter Linearmotor im unteren Durchgang: schwingt organisch hoch
      const currentEnergy =
        0.5 * bell.vel * bell.vel + spec.omega0 * spec.omega0 * (1 - Math.cos(bell.angle));
      const targetEnergy = spec.omega0 * spec.omega0 * (1 - Math.cos(spec.targetAmp));

      if (Math.abs(bell.angle) < MOTOR_ACTIVE_ANGLE && currentEnergy < targetEnergy * 1.04) {
        const deficit = clamp((targetEnergy - currentEnergy) / targetEnergy, 0, 1);
        let dir;
        if (Math.abs(bell.vel) < 0.1) {
          dir = bell.angle <= 0 ? 1 : -1;
        } else {
          dir = bell.vel > 0 ? 1 : -1;
        }
        const drive = (1.65 + 4.2 * deficit) * spec.omega0;
        accel += dir * drive;
      }
    }

    bell.vel += accel * dt;
    bell.angle += bell.vel * dt;
    if (Math.abs(bell.angle) > spec.maxAmp) {
      bell.angle = Math.sign(bell.angle) * spec.maxAmp;
      bell.vel *= -0.25;
    }

    bell.wheelAngle = bell.angle * 1.08;
    bell.ropePull = Math.max(0, bell.ropePull - dt * 3.8);
    bell.strikeFlash = Math.max(0, bell.strikeFlash - dt * 3.2);
    bell.creakCooldown = Math.max(0, bell.creakCooldown - dt);

    // Sekundaere Anzeige-Physik: Bronze-Vibration, Seilwelle, Quasten-Pendel, Motor-Riemen
    if (bell.vibAmp > 0.002) {
      bell.vibAmp *= Math.exp(-11 * dt);
      bell.vibPhase += dt * 42 * Math.PI * 2;
      if (bell.vibAmp < 0.003) bell.vibAmp = 0;
    }
    const ropeDrive = bell.vel * 0.65 - bell.ropeWave * 28 - bell.ropeWaveVel * 5.2;
    bell.ropeWaveVel += ropeDrive * dt;
    bell.ropeWave = clamp(bell.ropeWave + bell.ropeWaveVel * dt, -1.6, 1.6);

    const tasselDrive = -bell.tasselAngle * 18 - bell.tasselVel * 3.2 + bell.ropeWaveVel * 0.52;
    bell.tasselVel += tasselDrive * dt;
    bell.tasselAngle = clamp(bell.tasselAngle + bell.tasselVel * dt, -0.55, 0.55);

    if (bell.motorOn) {
      bell.motorSpin += dt * (4.2 + Math.abs(bell.vel) * 1.2);
    } else if (Math.abs(bell.vel) > 0.08) {
      bell.motorSpin += dt * Math.abs(bell.vel) * 0.5;
    }

    // Dezentes Holzknarren an den Umkehrpunkten beim kräftigen Schwingen
    const velSign = Math.abs(bell.vel) > 0.15 ? Math.sign(bell.vel) : 0;
    if (velSign !== 0 && bell.prevVelSign !== 0 && velSign !== bell.prevVelSign) {
      if (Math.abs(bell.angle) > 0.35 && bell.creakCooldown <= 0) {
        events.creaks.push({
          bellId: spec.id,
          intensity: clamp(Math.abs(bell.angle) / spec.targetAmp, 0.2, 1),
        });
        bell.creakCooldown = 0.7;
      }
    }
    if (velSign !== 0) bell.prevVelSign = velSign;

    // Eigenes Klöppel-Pendel (träges Mitschwingen innerhalb des Glockenmantels)
    const relAccel =
      -spec.clapperOmega * spec.clapperOmega * Math.sin(bell.angle + bell.clapperAngle) -
      accel * 0.96 -
      1.25 * bell.clapperVel;
    bell.clapperVel += relAccel * dt;
    bell.clapperAngle += bell.clapperVel * dt;

    if (bell.clapperAngle >= spec.clapperLimit) {
      const impact = Math.abs(bell.clapperVel);
      bell.clapperAngle = spec.clapperLimit;
      if (
        Math.abs(bell.angle) >= STRIKE_MIN_ANGLE &&
        impact >= STRIKE_MIN_REL_VEL &&
        state.time - bell.lastStrikeRight >= STRIKE_SIDE_COOLDOWN &&
        (Math.abs(prevAngle) <= Math.abs(bell.angle) || impact >= 0.9)
      ) {
        const strength = clamp((impact - 0.15) / 3.0 + Math.abs(bell.angle) * 0.34, 0.24, 1.0);
        bell.lastStrikeRight = state.time;
        bell.strikeFlash = 1;
        bell.vibAmp = Math.max(bell.vibAmp, 0.55 + 0.45 * strength);
        state.rings.push({ bellId: spec.id, side: 1, age: 0, maxAge: 1.45, strength });
        events.strikes.push({ bellId: spec.id, side: 1, strength, angle: bell.angle });
        if (state.louversOpen && strength >= 0.56 && state.birdCooldown <= 0) {
          spawnBirds(state);
          events.birdsSpawned = true;
        }
      }
      bell.clapperVel = -Math.abs(bell.clapperVel) * 0.22;
    } else if (bell.clapperAngle <= -spec.clapperLimit) {
      const impact = Math.abs(bell.clapperVel);
      bell.clapperAngle = -spec.clapperLimit;
      if (
        Math.abs(bell.angle) >= STRIKE_MIN_ANGLE &&
        impact >= STRIKE_MIN_REL_VEL &&
        state.time - bell.lastStrikeLeft >= STRIKE_SIDE_COOLDOWN &&
        (Math.abs(prevAngle) <= Math.abs(bell.angle) || impact >= 0.9)
      ) {
        const strength = clamp((impact - 0.15) / 3.0 + Math.abs(bell.angle) * 0.34, 0.24, 1.0);
        bell.lastStrikeLeft = state.time;
        bell.strikeFlash = 1;
        bell.vibAmp = Math.max(bell.vibAmp, 0.55 + 0.45 * strength);
        state.rings.push({ bellId: spec.id, side: -1, age: 0, maxAge: 1.45, strength });
        events.strikes.push({ bellId: spec.id, side: -1, strength, angle: bell.angle });
        if (state.louversOpen && strength >= 0.56 && state.birdCooldown <= 0) {
          spawnBirds(state);
          events.birdsSpawned = true;
        }
      }
      bell.clapperVel = Math.abs(bell.clapperVel) * 0.22;
    }
  }

  // Schallluken weich öffnen/schließen
  const targetLouver = state.louversOpen ? 1 : 0;
  state.louverAnim += (targetLouver - state.louverAnim) * Math.min(1, dt * 6.5);

  // Ansicht weich überblenden
  const targetView = state.view === 'outside' ? 1 : 0;
  state.viewAnim += (targetView - state.viewAnim) * Math.min(1, dt * 8.5);
  if (Math.abs(targetView - state.viewAnim) < 0.002) state.viewAnim = targetView;

  // Wetterhahn ausdrehen lassen (bei Sturm dauerhaft angetrieben)
  if (state.weather.wind) {
    state.weathervaneVel += (2.8 + Math.sin(state.time * 2.1) * 1.6) * dt;
    state.weathervaneVel = clamp(state.weathervaneVel, -18, 18);
  }
  state.weathervaneVel *= Math.exp(-2.6 * dt);
  state.weathervaneAngle += state.weathervaneVel * dt;

  // Gerichtete Windboee abklingen lassen
  state.windGust.strength *= Math.exp(-1.9 * dt);
  if (state.windGust.strength < 0.02) state.windGust.strength = 0;

  // Gekoppeltes Laternen-Pendel (sanftes Eigenpendeln + Glockenstube + Wind bei offenen Luken)
  const bigBell = state.bells.big;
  const windPush =
    state.louverAnim *
    ((state.weather.wind ? 0.52 : 0.04) * Math.sin(state.time * 1.65) +
      state.windGust.dir * state.windGust.strength * 0.75);
  const lampTargetForce =
    -state.lampAngle * 5.8 -
    state.lampVel * 1.15 +
    bigBell.vel * 0.065 +
    windPush +
    Math.sin(state.time * 0.85) * 0.08;
  state.lampVel += lampTargetForce * dt;
  state.lampAngle = clamp(state.lampAngle + state.lampVel * dt, -0.35, 0.35);

  // Uhrwerk-Zahnrad und Zeiger-Nachfedern
  state.gearVel *= Math.exp(-2.8 * dt);
  if (Math.abs(state.gearVel) < 0.01) state.gearVel = 0;
  state.gearAngle += state.gearVel * dt;
  state.clockHandAnim = Math.max(0, state.clockHandAnim - dt * 3.0);

  // Sonnenstrahlen, Regenbogen-Glanz & Sternschnuppen
  state.sunPulse = Math.max(0, state.sunPulse - dt * 1.35);
  if (state.sunPulse > 0.05) {
    state.snowCover = Math.max(0, state.snowCover - dt * 0.24 * state.sunPulse);
  }
  state.rainbowGlow = Math.max(0, state.rainbowGlow - dt * 1.25);
  if (state.shootingStars.length > 0) {
    const alive = [];
    for (const st of state.shootingStars) {
      st.age += dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      if (st.age < st.maxAge) alive.push(st);
    }
    state.shootingStars = alive;
  }

  // Festliche Impulse und weiche Wetter-/Jahreszeiten-Uebergaenge
  state.festiveBurst = Math.max(0, state.festiveBurst - dt * 1.8);
  const snowFloor = state.season === 'winter' ? 0.72 : 0;
  if (state.weather.snow) {
    state.snowCover = Math.min(1, state.snowCover + dt * 0.22);
  } else if (state.snowCover > snowFloor) {
    state.snowCover = Math.max(snowFloor, state.snowCover - dt * 0.35);
  } else if (state.snowCover < snowFloor) {
    state.snowCover = Math.min(snowFloor, state.snowCover + dt * 0.38);
  }
  const targetFog = state.weather.fog ? 1 : 0;
  state.fogAnim += (targetFog - state.fogAnim) * Math.min(1, dt * 1.4);
  if (Math.abs(targetFog - state.fogAnim) < 0.004) state.fogAnim = targetFog;

  const targetRainbow = state.weather.rainbow ? 1 : 0;
  state.rainbowAnim += (targetRainbow - state.rainbowAnim) * Math.min(1, dt * 1.6);
  if (Math.abs(targetRainbow - state.rainbowAnim) < 0.004) state.rainbowAnim = targetRainbow;

  const targetDark = state.weather.storm
    ? 1
    : state.weather.rain || state.weather.hail
      ? 0.65
      : state.weather.clouds
        ? 0.42
        : 0;
  state.stormDarkAnim += (targetDark - state.stormDarkAnim) * Math.min(1, dt * 1.8);
  if (Math.abs(targetDark - state.stormDarkAnim) < 0.004) state.stormDarkAnim = targetDark;

  // Gewitter-Blitze und zeitversetzter Donner
  if (state.weather.storm) {
    state.lightning.flash = Math.max(0, state.lightning.flash - dt * 3.8);
    state.lightning.timer -= dt;
    if (state.lightning.timer <= 0) {
      state.lightning.boltSeed += 1;
      state.lightning.flash = 1.0;
      state.lightning.xFrac = 0.14 + ((state.lightning.boltSeed * 37) % 72) / 100;
      state.lightning.targetYFrac = 0.94;
      state.lightning.isSpireHit = false;
      state.lightning.timer = 3.2 + ((state.lightning.boltSeed * 19) % 45) / 10;
      events.thunderStrikes.push({
        delay: 0.35 + ((state.lightning.boltSeed * 13) % 45) / 100,
        intensity: 0.72 + ((state.lightning.boltSeed * 7) % 28) / 100,
      });
    }
  } else {
    state.lightning.flash = Math.max(0, state.lightning.flash - dt * 4.5);
  }

  // Schallwellen-Ringe altern lassen
  if (state.rings.length > 0) {
    const alive = [];
    for (const r of state.rings) {
      r.age += dt;
      if (r.age < r.maxAge) alive.push(r);
    }
    state.rings = alive;
  }

  // Vögel weiterbewegen
  if (state.birds.length > 0) {
    const alive = [];
    for (const b of state.birds) {
      b.age += dt;
      b.x += b.vx * dt;
      b.y += (b.vy + Math.sin(b.age * 3.2 + b.wingPhase) * 0.015) * dt;
      b.wingPhase += dt * 11.5;
      if (b.age < b.maxAge && b.x < 1.25) alive.push(b);
    }
    state.birds = alive;
  }
}

export function stepBellState(state, rawDt) {
  const dtTotal = clamp(Number(rawDt) || 0, 0, MAX_DT);
  const events = {
    strikes: [],
    hammerStrikes: [],
    creaks: [],
    motorClicks: [],
    thunderStrikes: [],
    birdsSpawned: false,
  };
  let remaining = dtTotal;
  while (remaining > 1e-6) {
    const step = Math.min(remaining, FIXED_DT);
    stepSingle(state, step, events);
    remaining -= step;
  }
  return events;
}
