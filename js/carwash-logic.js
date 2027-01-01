/**
 * Spiel- und Simulationslogik der Portalwaschanlage (100 % DOM-frei, direkt in node:test prüfbar).
 * Koordinatenkonvention: u = 0 ist Heck (links), u = 1 ist Front (rechts).
 * Alle Fahrzeuge fahren bei wachsendem carX (-0.45 → 0.5 → 1.65) vorwärts nach rechts.
 * Das Portal rechnet in fahrzeugnormierten Koordinaten portalU ∈ [-0.08, 1.08].
 * Phasen: choose → enter → program → prewash → (foam →) brush → rinse → dry → done.
 * Kein Verlieren, keine Punkte, kein Zeitdruck: falsche Aktionen ändern nichts und liefern ok: false.
 */

export const FIXED_DT = 1 / 60;
export const GARAGE_SIZE = 6;
export const MIN_INTENSITY = 0.25;
const PORTAL_MIN_U = -0.06;
const PORTAL_MAX_U = 1.06;

export const WASH_STATIONS = ['prewash', 'foam', 'brush', 'rinse', 'dry'];
export const ALL_PHASES = [
  'choose',
  'enter',
  'program',
  'prewash',
  'foam',
  'brush',
  'rinse',
  'dry',
  'done',
];

export const VEHICLES = [
  {
    id: 'compact-red',
    kind: 'compact',
    label: 'Roter Kleinwagen',
    bodyColor: '#ef4444',
    accentColor: '#fecaca',
    hornFreqs: [520, 650],
    hasBeacon: false,
    wheelPositions: [0.22, 0.78],
    contour: [
      { u: 0.0, h: 0.32 },
      { u: 0.10, h: 0.56 },
      { u: 0.26, h: 0.88 },
      { u: 0.61, h: 0.88 },
      { u: 0.76, h: 0.54 },
      { u: 0.92, h: 0.50 },
      { u: 1.0, h: 0.30 },
    ],
    stains: [
      { u: 0.13, v: 0.36, r: 0.060, type: 'leaf' },
      { u: 0.28, v: 0.26, r: 0.065, type: 'mud' },
      { u: 0.44, v: 0.34, r: 0.072, type: 'grass' },
      { u: 0.62, v: 0.22, r: 0.068, type: 'dust' },
      { u: 0.84, v: 0.28, r: 0.075, type: 'mud' },
    ],
  },
  {
    id: 'wagon-blue',
    kind: 'wagon',
    label: 'Blauer Kombi',
    bodyColor: '#2563eb',
    accentColor: '#bfdbfe',
    hornFreqs: [420, 520],
    hasBeacon: false,
    wheelPositions: [0.22, 0.80],
    contour: [
      { u: 0.0, h: 0.30 },
      { u: 0.05, h: 0.54 },
      { u: 0.14, h: 0.85 },
      { u: 0.60, h: 0.86 },
      { u: 0.74, h: 0.52 },
      { u: 0.93, h: 0.48 },
      { u: 1.0, h: 0.29 },
    ],
    stains: [
      { u: 0.11, v: 0.28, r: 0.062, type: 'leaf' },
      { u: 0.30, v: 0.36, r: 0.075, type: 'mud' },
      { u: 0.48, v: 0.25, r: 0.070, type: 'grass' },
      { u: 0.66, v: 0.31, r: 0.068, type: 'dust' },
      { u: 0.86, v: 0.24, r: 0.072, type: 'mud' },
    ],
  },
  {
    id: 'suv-yellow',
    kind: 'suv',
    label: 'Gelber Geländewagen',
    bodyColor: '#eab308',
    accentColor: '#fef08a',
    hornFreqs: [360, 450],
    hasBeacon: false,
    wheelPositions: [0.21, 0.80],
    contour: [
      { u: 0.0, h: 0.34 },
      { u: 0.04, h: 0.60 },
      { u: 0.12, h: 0.96 },
      { u: 0.61, h: 0.97 },
      { u: 0.73, h: 0.62 },
      { u: 0.94, h: 0.58 },
      { u: 1.0, h: 0.34 },
    ],
    stains: [
      { u: 0.08, v: 0.42, r: 0.065, type: 'dust' },
      { u: 0.17, v: 0.30, r: 0.085, type: 'mud' },
      { u: 0.36, v: 0.24, r: 0.088, type: 'mud' },
      { u: 0.52, v: 0.34, r: 0.082, type: 'grass' },
      { u: 0.69, v: 0.28, r: 0.088, type: 'mud' },
      { u: 0.86, v: 0.22, r: 0.090, type: 'mud' },
    ],
  },
  {
    id: 'fire-truck',
    kind: 'firetruck',
    label: 'Feuerwehrauto',
    bodyColor: '#dc2626',
    accentColor: '#f8fafc',
    hornFreqs: [440, 587],
    hasBeacon: true,
    wheelPositions: [0.22, 0.81],
    contour: [
      { u: 0.0, h: 0.34 },
      { u: 0.02, h: 0.62 },
      { u: 0.06, h: 0.96 },
      { u: 0.72, h: 0.98 },
      { u: 0.96, h: 0.92 },
      { u: 1.0, h: 0.32 },
    ],
    stains: [
      { u: 0.10, v: 0.28, r: 0.062, type: 'dust' },
      { u: 0.24, v: 0.36, r: 0.070, type: 'grass' },
      { u: 0.44, v: 0.24, r: 0.072, type: 'mud' },
      { u: 0.66, v: 0.30, r: 0.074, type: 'dust' },
      { u: 0.88, v: 0.26, r: 0.072, type: 'mud' },
    ],
  },
  {
    id: 'pickup-green',
    kind: 'pickup',
    label: 'Grüner Pickup',
    bodyColor: '#16a34a',
    accentColor: '#bbf7d0',
    hornFreqs: [380, 480],
    hasBeacon: false,
    wheelPositions: [0.22, 0.80],
    contour: [
      { u: 0.0, h: 0.33 },
      { u: 0.04, h: 0.58 },
      { u: 0.38, h: 0.58 },
      { u: 0.42, h: 0.92 },
      { u: 0.64, h: 0.92 },
      { u: 0.73, h: 0.58 },
      { u: 0.94, h: 0.56 },
      { u: 1.0, h: 0.32 },
    ],
    stains: [
      { u: 0.13, v: 0.28, r: 0.080, type: 'grass' },
      { u: 0.30, v: 0.38, r: 0.075, type: 'leaf' },
      { u: 0.50, v: 0.24, r: 0.068, type: 'mud' },
      { u: 0.64, v: 0.30, r: 0.074, type: 'leaf' },
      { u: 0.86, v: 0.25, r: 0.078, type: 'mud' },
    ],
  },
  {
    id: 'beetle-purple',
    kind: 'beetle',
    label: 'Lila Käfer',
    bodyColor: '#9333ea',
    accentColor: '#e9d5ff',
    hornFreqs: [540, 680],
    hasBeacon: false,
    wheelPositions: [0.21, 0.79],
    contour: [
      { u: 0.0, h: 0.30 },
      { u: 0.07, h: 0.50 },
      { u: 0.20, h: 0.68 },
      { u: 0.34, h: 0.88 },
      { u: 0.49, h: 0.93 },
      { u: 0.63, h: 0.84 },
      { u: 0.77, h: 0.62 },
      { u: 0.91, h: 0.52 },
      { u: 1.0, h: 0.30 },
    ],
    stains: [
      { u: 0.11, v: 0.34, r: 0.060, type: 'mud' },
      { u: 0.25, v: 0.26, r: 0.068, type: 'leaf' },
      { u: 0.44, v: 0.34, r: 0.072, type: 'dust' },
      { u: 0.62, v: 0.28, r: 0.066, type: 'grass' },
      { u: 0.83, v: 0.26, r: 0.070, type: 'mud' },
    ],
  },
  {
    id: 'dump-orange',
    kind: 'dump',
    label: 'Oranger Kipper',
    bodyColor: '#ea580c',
    accentColor: '#fed7aa',
    hornFreqs: [260, 330],
    hasBeacon: false,
    wheelPositions: [0.24, 0.81],
    contour: [
      { u: 0.0, h: 0.38 },
      { u: 0.05, h: 0.90 },
      { u: 0.56, h: 0.92 },
      { u: 0.64, h: 0.76 },
      { u: 0.68, h: 0.94 },
      { u: 0.96, h: 0.88 },
      { u: 1.0, h: 0.34 },
    ],
    stains: [
      { u: 0.14, v: 0.34, r: 0.084, type: 'mud' },
      { u: 0.32, v: 0.28, r: 0.088, type: 'dust' },
      { u: 0.52, v: 0.40, r: 0.090, type: 'mud' },
      { u: 0.72, v: 0.32, r: 0.078, type: 'mud' },
      { u: 0.88, v: 0.24, r: 0.082, type: 'dust' },
    ],
  },
  {
    id: 'van-white',
    kind: 'van',
    label: 'Weißer Lieferbus',
    bodyColor: '#f1f5f9',
    accentColor: '#38bdf8',
    hornFreqs: [480, 600],
    hasBeacon: false,
    wheelPositions: [0.21, 0.80],
    contour: [
      { u: 0.0, h: 0.32 },
      { u: 0.02, h: 0.60 },
      { u: 0.06, h: 0.97 },
      { u: 0.70, h: 0.97 },
      { u: 0.81, h: 0.64 },
      { u: 0.94, h: 0.56 },
      { u: 1.0, h: 0.32 },
    ],
    stains: [
      { u: 0.09, v: 0.26, r: 0.066, type: 'mud' },
      { u: 0.24, v: 0.34, r: 0.075, type: 'leaf' },
      { u: 0.44, v: 0.28, r: 0.078, type: 'grass' },
      { u: 0.64, v: 0.30, r: 0.072, type: 'dust' },
      { u: 0.85, v: 0.24, r: 0.074, type: 'mud' },
    ],
  },
];

export const VEHICLE_MAP = Object.fromEntries(VEHICLES.map((v) => [v.id, v]));

export const PROGRAMS = {
  quick: {
    id: 'quick',
    label: 'Kurz',
    stations: ['prewash', 'brush', 'rinse', 'dry'],
    durations: { prewash: 4.5, brush: 6.5, rinse: 4.5, dry: 5.0 },
    underbody: false,
    wax: false,
    doublePass: false,
  },
  standard: {
    id: 'standard',
    label: 'Standard',
    stations: ['prewash', 'foam', 'brush', 'rinse', 'dry'],
    durations: { prewash: 5.0, foam: 5.5, brush: 8.0, rinse: 5.0, dry: 5.5 },
    underbody: false,
    wax: false,
    doublePass: false,
  },
  deluxe: {
    id: 'deluxe',
    label: 'Glanz',
    stations: ['prewash', 'foam', 'brush', 'rinse', 'dry'],
    durations: { prewash: 5.5, foam: 6.0, brush: 10.5, rinse: 6.5, dry: 6.5 },
    underbody: true,
    wax: true,
    doublePass: true,
  },
};

export const FOAMS = {
  white: { id: 'white', label: 'Weißer Schaum', color: '#f8fafc', glow: '#e0f2fe', rainbow: false },
  pink: { id: 'pink', label: 'Rosa Schaum', color: '#f472b6', glow: '#fbcfe8', rainbow: false },
  blue: { id: 'blue', label: 'Blauer Schaum', color: '#38bdf8', glow: '#bae6fd', rainbow: false },
  rainbow: { id: 'rainbow', label: 'Regenbogen-Schaum', color: '#f59e0b', glow: '#c084fc', rainbow: true },
};

export const HALL_THEMES = {
  day: { id: 'day', label: 'Sonnen-Halle', swatch: '#7dd3fc', melody: 'day' },
  warm: { id: 'warm', label: 'Werkstatt-Gelb', swatch: '#fbbf24', melody: 'warm' },
  neon: { id: 'neon', label: 'Neon-Abend', swatch: '#6366f1', melody: 'neon' },
};

const HALL_THEME_ORDER = Object.keys(HALL_THEMES);

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, Number.isFinite(val) ? val : min));
}

function clamp01(val) {
  return clamp(Number(val) || 0, 0, 1);
}

function approach(value, target, step) {
  return value < target ? Math.min(target, value + step) : Math.max(target, value - step);
}

function effectiveIntensity(intensity) {
  return MIN_INTENSITY + clamp01(intensity) * (1 - MIN_INTENSITY);
}

/** Liefert die normierte Fahrzeughöhe (ca. 0.25..1.0) für Position u in [0..1] (0 = Heck, 1 = Front). */
export function sampleVehicleContour(vehicle, u) {
  const pts = vehicle && Array.isArray(vehicle.contour) && vehicle.contour.length
    ? vehicle.contour
    : [{ u: 0, h: 0.35 }, { u: 0.5, h: 0.85 }, { u: 1, h: 0.35 }];
  const x = Number.isFinite(u) ? u : 0.5;
  if (x <= pts[0].u) {
    const dist = pts[0].u - x;
    return clamp(Math.max(0.28, pts[0].h - dist * 0.25), 0.2, 1.05);
  }
  const last = pts[pts.length - 1];
  if (x >= last.u) {
    const dist = x - last.u;
    return clamp(Math.max(0.28, last.h - dist * 0.25), 0.2, 1.05);
  }
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    if (x >= a.u && x <= b.u) {
      const span = b.u - a.u;
      const t = span > 0 ? (x - a.u) / span : 0;
      return clamp(a.h + (b.h - a.h) * t, 0.2, 1.05);
    }
  }
  return 0.5;
}

function shuffleIds(ids, rng) {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.max(0, Math.min(0.999999, rng())) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Wählt 6 Fahrzeuge pro Runde aus, möglichst mit mindestens 2 neuen gegenüber der Vorrunde. */
export function pickGarage(rng = Math.random, previous = []) {
  const allIds = VEHICLES.map((v) => v.id);
  const prevSet = new Set(Array.isArray(previous) ? previous : []);
  if (!prevSet.size) return shuffleIds(allIds, rng).slice(0, GARAGE_SIZE);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = shuffleIds(allIds, rng).slice(0, GARAGE_SIZE);
    const newCount = candidate.filter((id) => !prevSet.has(id)).length;
    if (newCount >= 2) return candidate;
  }

  const fresh = shuffleIds(allIds.filter((id) => !prevSet.has(id)), rng);
  const old = shuffleIds(allIds.filter((id) => prevSet.has(id)), rng);
  return shuffleIds([...fresh.slice(0, Math.min(4, fresh.length)), ...old].slice(0, GARAGE_SIZE), rng);
}

export function createCarwashState(options = {}) {
  const customGarage = Array.isArray(options.garage)
    ? [...new Set(options.garage.filter((id) => VEHICLE_MAP[id]))].slice(0, GARAGE_SIZE)
    : null;
  const garage = customGarage && customGarage.length === GARAGE_SIZE
    ? customGarage
    : pickGarage(options.rng || Math.random, options.previousGarage || []);
  const hallTheme = HALL_THEMES[options.hallTheme] ? options.hallTheme : 'day';
  const view = options.view === 'inside' ? 'inside' : 'outside';

  return {
    phase: 'choose',
    garage,
    vehicleId: null,
    view,
    hallTheme,
    lightShow: options.lightShow !== false,
    program: 'standard',
    foamColor: 'rainbow',
    paused: false,
    intensity: 0.55,
    carX: -0.65,
    exiting: false,
    doorOpen: 0,
    trafficLight: 'red',
    portalU: 1.04,
    portalDir: -1,
    brushRpm: 0,
    wheelBrushExtend: 0,
    phaseProgress: 0,
    dirtDust: 1,
    dirtStains: 1,
    wheelDirt: 1,
    foamCoverage: 0,
    wetness: 0,
    waxShine: 0,
    hornFlash: 0,
    beaconTimer: 0,
    wiperActive: false,
    wiperPhase: 0,
    extraFoamPulse: 0,
    spraySpot: null,
    time: 0,
  };
}

/** Findet die nächste Station des gewählten Programms (auch wenn current nicht darin liegt). */
function nextStationAfter(program, current) {
  const stations = program.stations;
  const idx = stations.indexOf(current);
  if (idx !== -1) {
    return idx >= stations.length - 1 ? 'done' : stations[idx + 1];
  }
  const orderIdx = WASH_STATIONS.indexOf(current);
  if (orderIdx === -1) return 'done';
  for (let i = orderIdx + 1; i < WASH_STATIONS.length; i += 1) {
    if (stations.includes(WASH_STATIONS[i])) return WASH_STATIONS[i];
  }
  return 'done';
}

function isWashPhase(phase) {
  return WASH_STATIONS.includes(phase);
}

function movePortalSmooth(state, speed, step) {
  let u = state.portalU + state.portalDir * speed * step;
  let dir = state.portalDir;
  if (u >= PORTAL_MAX_U) {
    u = PORTAL_MAX_U;
    dir = -1;
  } else if (u <= PORTAL_MIN_U) {
    u = PORTAL_MIN_U;
    dir = 1;
  }
  return { portalU: u, portalDir: dir };
}

const reject = (state) => ({ ok: false, state });
const accept = (state, patch, event = null) => ({
  ok: true,
  state: { ...state, ...patch },
  ...(event ? { event } : {}),
});

export function carwashAction(state, action) {
  if (!state || !action || typeof action !== 'object') return reject(state);

  switch (action.type) {
    case 'selectVehicle': {
      if (state.phase !== 'choose') return reject(state);
      if (!state.garage.includes(action.id) || !VEHICLE_MAP[action.id]) return reject(state);
      return accept(
        state,
        {
          vehicleId: action.id,
          phase: 'enter',
          trafficLight: 'green',
          carX: -0.45,
          exiting: false,
          doorOpen: 0.25,
          portalU: 1.04,
          portalDir: -1,
          phaseProgress: 0,
          dirtDust: 1,
          dirtStains: 1,
          wheelDirt: 1,
          foamCoverage: 0,
          wetness: 0,
          waxShine: 0,
          paused: false,
          beaconTimer: 0,
          hornFlash: 0,
          spraySpot: null,
        },
        'door'
      );
    }

    case 'driveInBoost': {
      if (state.phase !== 'enter') return reject(state);
      const carX = Math.min(0.5, state.carX + 0.14);
      const reached = carX >= 0.499;
      return accept(
        state,
        {
          carX: reached ? 0.5 : carX,
          trafficLight: reached ? 'stop' : carX >= 0.35 ? 'amber' : 'green',
          phase: reached ? 'program' : 'enter',
        },
        reached ? 'traffic_stop' : null
      );
    }

    case 'setProgram': {
      if (!PROGRAMS[action.id]) return reject(state);
      if (state.phase !== 'program' && !isWashPhase(state.phase)) return reject(state);
      return accept(state, { program: action.id });
    }

    case 'setFoam': {
      if (!FOAMS[action.id]) return reject(state);
      return accept(state, { foamColor: action.id });
    }

    case 'startWash': {
      if (state.phase !== 'program') return reject(state);
      const prog = PROGRAMS[state.program] || PROGRAMS.standard;
      const first = prog.stations[0] || 'prewash';
      return accept(
        state,
        {
          phase: first,
          phaseProgress: 0,
          portalDir: state.portalU > 0.5 ? -1 : 1,
          paused: false,
          trafficLight: 'stop',
          exiting: false,
        },
        'start'
      );
    }

    case 'jumpStation': {
      const prog = PROGRAMS[state.program] || PROGRAMS.standard;
      if (!WASH_STATIONS.includes(action.station) || !prog.stations.includes(action.station)) {
        return reject(state);
      }
      if (!isWashPhase(state.phase) && !(state.phase === 'done' && !state.exiting)) {
        return reject(state);
      }
      const patch = {
        phase: action.station,
        phaseProgress: 0,
        paused: false,
        exiting: false,
        trafficLight: 'stop',
        portalDir: state.portalU > 0.5 ? -1 : 1,
      };
      if (action.station === 'foam') {
        patch.foamCoverage = Math.min(1, Math.max(state.foamCoverage, 0.25));
      } else if (action.station === 'brush') {
        patch.foamCoverage = Math.max(state.foamCoverage, 0.45);
      } else if (action.station === 'rinse') {
        patch.wetness = Math.max(state.wetness, 0.4);
      } else if (action.station === 'dry') {
        patch.wetness = Math.max(state.wetness, 0.55);
      }
      return accept(state, patch, 'jump');
    }

    case 'setIntensity': {
      return accept(state, { intensity: clamp01(action.value) });
    }

    case 'togglePause': {
      if (!isWashPhase(state.phase)) return reject(state);
      return accept(state, { paused: !state.paused });
    }

    case 'toggleView': {
      return accept(state, { view: state.view === 'outside' ? 'inside' : 'outside' }, 'view');
    }

    case 'toggleLightShow': {
      return accept(state, { lightShow: !state.lightShow });
    }

    case 'setHallTheme': {
      if (!HALL_THEMES[action.id]) return reject(state);
      return accept(state, { hallTheme: action.id });
    }

    case 'cycleHallTheme': {
      const idx = HALL_THEME_ORDER.indexOf(state.hallTheme);
      const next = HALL_THEME_ORDER[(idx + 1) % HALL_THEME_ORDER.length];
      return accept(state, { hallTheme: next });
    }

    case 'sprayAt': {
      if (state.phase !== 'prewash') return reject(state);
      const u = clamp01(action.u);
      return accept(state, {
        dirtDust: Math.max(0, state.dirtDust - 0.06),
        wetness: Math.min(1, state.wetness + 0.04),
        spraySpot: { u, ttl: 0.35 },
      });
    }

    case 'extraFoam': {
      if (!['prewash', 'foam', 'brush'].includes(state.phase)) return reject(state);
      return accept(
        state,
        {
          foamCoverage: Math.min(1, state.foamCoverage + 0.22),
          extraFoamPulse: 0.6,
        },
        'foam'
      );
    }

    case 'triggerHorn': {
      if (!state.vehicleId) return reject(state);
      const vehicle = VEHICLE_MAP[state.vehicleId];
      return accept(
        state,
        {
          hornFlash: 0.65,
          beaconTimer: vehicle?.hasBeacon ? 2.4 : state.beaconTimer,
        },
        'horn'
      );
    }

    case 'triggerWiper': {
      if (!state.vehicleId) return reject(state);
      return accept(
        state,
        {
          wiperActive: true,
          wiperPhase: 0,
          wetness: state.phase === 'dry' ? Math.max(0, state.wetness - 0.14) : Math.max(0, state.wetness - 0.06),
          foamCoverage: state.phase === 'foam' ? Math.max(0.25, state.foamCoverage - 0.10) : state.foamCoverage,
        },
        'wiper'
      );
    }

    case 'repeatWash': {
      if (state.phase !== 'done' || state.exiting) return reject(state);
      return accept(
        state,
        {
          phase: 'program',
          carX: 0.5,
          exiting: false,
          trafficLight: 'stop',
          doorOpen: 0,
          portalU: 1.04,
          portalDir: -1,
          phaseProgress: 0,
          brushRpm: 0,
          wheelBrushExtend: 0,
          dirtDust: 0.72,
          dirtStains: 0.72,
          wheelDirt: 0.65,
          foamCoverage: 0,
          wetness: 0,
          waxShine: 0,
          paused: false,
        },
        'repeat'
      );
    }

    case 'driveOut': {
      if (state.phase !== 'done' || state.exiting) return reject(state);
      return accept(state, { exiting: true, trafficLight: 'green' }, 'door');
    }

    case 'reset': {
      return {
        ok: true,
        state: createCarwashState({
          hallTheme: state.hallTheme,
          lightShow: state.lightShow,
          view: state.view,
          previousGarage: state.garage,
          rng: action.rng,
        }),
      };
    }

    default:
      return reject(state);
  }
}

export function tickCarwash(state, dt, rng = Math.random) {
  const step = clamp(Number(dt) || 0, 0, 0.1);
  if (step <= 0) return state;

  let next = {
    ...state,
    time: state.time + step,
    hornFlash: Math.max(0, state.hornFlash - step),
    beaconTimer: Math.max(0, state.beaconTimer - step),
    extraFoamPulse: Math.max(0, state.extraFoamPulse - step),
  };

  if (next.spraySpot) {
    const ttl = next.spraySpot.ttl - step;
    next.spraySpot = ttl > 0 ? { u: next.spraySpot.u, ttl } : null;
  }

  if (next.wiperActive) {
    next.wiperPhase += step * 2.1;
    if (next.wiperPhase >= 2) {
      next.wiperActive = false;
      next.wiperPhase = 0;
    }
  }

  if (next.paused && isWashPhase(next.phase)) {
    next.brushRpm = approach(next.brushRpm, 0, step * 400);
    return next;
  }

  const prog = PROGRAMS[next.program] || PROGRAMS.standard;
  const effInt = effectiveIntensity(next.intensity);
  const speedMul = 0.65 + effInt * 0.85;
  const vehicle = next.vehicleId ? VEHICLE_MAP[next.vehicleId] : null;
  const wheelPos = vehicle ? vehicle.wheelPositions : [0.22, 0.78];

  if (next.phase === 'choose') {
    next.doorOpen = approach(next.doorOpen, 0, step * 1.4);
    next.brushRpm = approach(next.brushRpm, 0, step * 350);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 2.8);
    next.portalU = approach(next.portalU, 1.04, step * 0.55);
    return next;
  }

  if (next.phase === 'enter') {
    next.doorOpen = approach(next.doorOpen, 1, step * 1.6);
    next.carX = Math.min(0.5, next.carX + step * 0.48);
    next.portalU = approach(next.portalU, 1.04, step * 0.55);
    if (next.carX >= 0.499) {
      next.carX = 0.5;
      next.trafficLight = 'stop';
      next.phase = 'program';
    } else if (next.carX >= 0.35) {
      next.trafficLight = 'amber';
    } else {
      next.trafficLight = 'green';
    }
    return next;
  }

  if (next.phase === 'program') {
    next.doorOpen = approach(next.doorOpen, 0, step * 1.4);
    next.trafficLight = 'stop';
    next.brushRpm = approach(next.brushRpm, 0, step * 300);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3);
    next.portalU = approach(next.portalU, 1.04, step * 0.55);
    return next;
  }

  // In allen aktiven Waschphasen das Rolltor schließen (auch nach jumpStation aus 'done')
  if (isWashPhase(next.phase)) {
    next.doorOpen = approach(next.doorOpen, 0, step * 1.6);
  }

  if (next.phase === 'prewash') {
    const dur = prog.durations.prewash || 5;
    next.phaseProgress = Math.min(1, next.phaseProgress + (step * speedMul) / dur);
    Object.assign(next, movePortalSmooth(next, (1.12 / dur) * speedMul, step));
    next.brushRpm = approach(next.brushRpm, 0, step * 280);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3);
    next.dirtDust = Math.min(next.dirtDust, Math.max(0, 1 - next.phaseProgress * 1.05));
    next.wetness = Math.max(next.wetness, Math.min(0.55, next.phaseProgress * 0.65));

    if (next.phaseProgress >= 1) {
      next.dirtDust = 0;
      next.phase = nextStationAfter(prog, 'prewash');
      next.phaseProgress = 0;
      next.portalDir = next.portalU > 0.5 ? -1 : 1;
    }
    return next;
  }

  if (next.phase === 'foam') {
    const dur = prog.durations.foam || 5.5;
    next.phaseProgress = Math.min(1, next.phaseProgress + (step * speedMul) / dur);
    Object.assign(next, movePortalSmooth(next, (1.12 / dur) * speedMul, step));
    next.brushRpm = approach(next.brushRpm, 0, step * 280);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3);
    next.foamCoverage = Math.max(next.foamCoverage, Math.min(1, next.phaseProgress * 1.15));
    next.dirtStains = Math.min(next.dirtStains, 1 - next.phaseProgress * 0.22);

    if (next.phaseProgress >= 1) {
      next.foamCoverage = 1;
      next.phase = nextStationAfter(prog, 'foam');
      next.phaseProgress = 0;
      next.portalDir = next.portalU > 0.5 ? -1 : 1;
    }
    return next;
  }

  if (next.phase === 'brush') {
    const dur = prog.durations.brush || 8;
    const passes = prog.doublePass ? 2.0 : 1.5;
    next.phaseProgress = Math.min(1, next.phaseProgress + (step * speedMul) / dur);
    Object.assign(next, movePortalSmooth(next, ((passes * 1.12) / dur) * speedMul, step));

    const targetRpm = 120 + effInt * 280;
    next.brushRpm = approach(next.brushRpm, targetRpm, step * 380);

    // Exakte Prüfung in fahrzeugnormierter Koordinate u (unabhängig von Bildschirmbreite!)
    const nearWheel = wheelPos.some((wu) => Math.abs(next.portalU - wu) < 0.16);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, nearWheel ? 1 : 0, step * 4.5);

    next.dirtDust = Math.min(next.dirtDust, Math.max(0, 0.35 * (1 - next.phaseProgress)));
    next.dirtStains = Math.min(next.dirtStains, Math.max(0, 0.78 * (1 - next.phaseProgress * 1.08)));
    next.wheelDirt = Math.min(
      next.wheelDirt,
      Math.max(0, 1 - next.phaseProgress * (nearWheel ? 1.28 : 1.06))
    );
    const foamTarget = Math.max(0.28, 1 - next.phaseProgress * 0.68);
    next.foamCoverage = approach(next.foamCoverage, foamTarget, step * 0.45);

    if (next.phaseProgress >= 1) {
      next.dirtStains = 0;
      next.wheelDirt = 0;
      next.dirtDust = 0;
      next.phase = nextStationAfter(prog, 'brush');
      next.phaseProgress = 0;
      next.portalDir = next.portalU > 0.5 ? -1 : 1;
    }
    return next;
  }

  if (next.phase === 'rinse') {
    const dur = prog.durations.rinse || 5;
    next.phaseProgress = Math.min(1, next.phaseProgress + (step * speedMul) / dur);
    Object.assign(next, movePortalSmooth(next, (1.12 / dur) * speedMul, step));
    next.brushRpm = approach(next.brushRpm, 0, step * 380);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3.5);
    next.foamCoverage = approach(next.foamCoverage, 0, step * 0.85);
    next.dirtDust = 0;
    next.dirtStains = 0;
    next.wheelDirt = 0;
    next.wetness = approach(next.wetness, 0.92, step * 0.55);
    if (prog.wax) {
      next.waxShine = Math.min(1, next.waxShine + step * (1.25 / dur) * speedMul);
    }

    if (next.phaseProgress >= 1) {
      next.foamCoverage = 0;
      if (prog.wax) next.waxShine = 1;
      next.phase = nextStationAfter(prog, 'rinse');
      next.phaseProgress = 0;
      next.portalDir = next.portalU > 0.5 ? -1 : 1;
    }
    return next;
  }

  if (next.phase === 'dry') {
    const dur = prog.durations.dry || 5.5;
    const drySpeed = 0.65 + effInt * 0.85;
    next.phaseProgress = Math.min(1, next.phaseProgress + (step * drySpeed) / dur);
    Object.assign(next, movePortalSmooth(next, (1.12 / dur) * drySpeed, step));
    next.brushRpm = approach(next.brushRpm, 0, step * 350);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3.5);
    next.foamCoverage = approach(next.foamCoverage, 0, step * 0.9);
    next.wetness = Math.max(0, 0.92 * (1 - next.phaseProgress * 1.06));

    if (next.phaseProgress >= 1) {
      next.wetness = 0;
      next.foamCoverage = 0;
      next.phase = 'done';
      next.phaseProgress = 1;
      next.trafficLight = 'green';
    }
    return next;
  }

  if (next.phase === 'done') {
    next.doorOpen = approach(next.doorOpen, 1, step * 1.5);
    next.trafficLight = 'green';
    next.brushRpm = approach(next.brushRpm, 0, step * 350);
    next.wheelBrushExtend = approach(next.wheelBrushExtend, 0, step * 3.5);
    next.portalU = approach(next.portalU, -0.06, step * 0.55);
    if (next.exiting) {
      next.carX += step * 0.72;
      if (next.carX >= 1.65) {
        return createCarwashState({
          hallTheme: next.hallTheme,
          lightShow: next.lightShow,
          view: next.view,
          previousGarage: next.garage,
          rng,
        });
      }
    }
    return next;
  }

  return next;
}
