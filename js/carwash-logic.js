/**
 * Spiel- und Simulationslogik der Selbstbedienungs-Portalwaschanlage (100 % DOM-frei).
 * Koordinatenkonvention: u = 0 ist Heck (links), u = 1 ist Front (rechts).
 * Alle Fahrzeuge fahren bei wachsendem carX (-0.55 -> 0.5 -> 1.65) vorwärts nach rechts.
 * Das Portal rechnet in fahrzeugnormierten Koordinaten portalU in [PORTAL_MIN_U, PORTAL_MAX_U].
 * Keine automatischen Programme: Jedes Werkzeug (water, foam, brush, wheelBrush, underbody, dryer),
 * das Portal, der Pendel-Motor, das Rolltor und der Fahrzeugwechsel werden komplett frei gesteuert.
 * Räumliche Wirkung: Nur dort, wo das Portal wirklich steht/drüberfährt, wird geschäumt,
 * gebürstet, abgespült oder getrocknet (10 Zonen + individuelle Flecken + beide Räder).
 */

export const FIXED_DT = 1 / 60;
export const ZONE_COUNT = 10;
export const PORTAL_MIN_U = -0.06;
export const PORTAL_MAX_U = 1.06;

export const TOOL_IDS = ['water', 'foam', 'brush', 'wheelBrush', 'underbody', 'dryer'];
export const FOAM_ORDER = ['white', 'pink', 'blue', 'rainbow'];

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

export const HALL_THEME_ORDER = Object.keys(HALL_THEMES);

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, Number.isFinite(val) ? val : min));
}

function approach(value, target, step) {
  return value < target ? Math.min(target, value + step) : Math.max(target, value - step);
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

export function createDirtyVehicleState(vehicleId) {
  const vehicle = VEHICLE_MAP[vehicleId] || VEHICLES[0];
  const zones = [];
  for (let i = 0; i < ZONE_COUNT; i += 1) {
    zones.push({ dust: 1, foam: 0, wetness: 0, wax: 0 });
  }
  const stainLevels = vehicle.stains.map(() => 1);
  return {
    vehicleId: vehicle.id,
    zones,
    stainLevels,
    wheelDirt: [1, 1],
  };
}

function createEmptyTools() {
  return {
    water: false,
    foam: false,
    brush: false,
    wheelBrush: false,
    underbody: false,
    dryer: false,
  };
}

export function createCarwashState(options = {}) {
  const startId = VEHICLE_MAP[options.vehicleId] ? options.vehicleId : 'fire-truck';
  const dirty = createDirtyVehicleState(startId);
  const hallTheme = HALL_THEMES[options.hallTheme] ? options.hallTheme : 'day';
  const view = options.view === 'inside' ? 'inside' : 'outside';

  return {
    vehicleId: dirty.vehicleId,
    pendingVehicleId: null,
    carState: 'parked',
    carX: 0.5,
    zones: dirty.zones,
    stainLevels: dirty.stainLevels,
    wheelDirt: dirty.wheelDirt,
    portalU: 1.02,
    portalDir: -1,
    portalMoveDir: 0,
    portalAutoSweep: false,
    tools: createEmptyTools(),
    brushDeploy: 0,
    brushRpm: 0,
    wheelBrushExtend: 0,
    dryerDeploy: 0,
    doorOpen: 0,
    doorTarget: 0,
    trafficLight: 'stop',
    foamColor: FOAMS[options.foamColor] ? options.foamColor : 'rainbow',
    hallTheme,
    lightShow: options.lightShow !== false,
    view,
    garageOpen: false,
    celebratedClean: false,
    sparkleTimer: 0,
    hornFlash: 0,
    beaconTimer: 0,
    wiperActive: false,
    wiperPhase: 0,
    time: 0,
  };
}

export function computeCleanMetrics(state) {
  const zones = Array.isArray(state?.zones) && state.zones.length ? state.zones : [];
  const stains = Array.isArray(state?.stainLevels) ? state.stainLevels : [];
  const wheels = Array.isArray(state?.wheelDirt) ? state.wheelDirt : [0, 0];

  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  const dustAvg = avg(zones.map((z) => z.dust));
  const foamAvg = avg(zones.map((z) => z.foam));
  const wetAvg = avg(zones.map((z) => z.wetness));
  const waxAvg = avg(zones.map((z) => z.wax));
  const stainAvg = avg(stains);
  const wheelAvg = avg(wheels);

  const cleanliness = clamp(1 - (dustAvg * 0.3 + stainAvg * 0.35 + wheelAvg * 0.2 + foamAvg * 0.1 + wetAvg * 0.05), 0, 1);
  const isSparklingClean =
    dustAvg < 0.08 &&
    stainAvg < 0.08 &&
    wheelAvg < 0.08 &&
    foamAvg < 0.08 &&
    wetAvg < 0.12;

  return { dustAvg, stainAvg, wheelAvg, foamAvg, wetAvg, waxAvg, cleanliness, isSparklingClean };
}

/** Liefert ein kompaktes Diagnose-Tag für den aktuellen Zustand. */
export function describeCarwashPhase(state) {
  if (!state) return 'idle';
  if (state.carState === 'exiting') return 'exiting';
  if (state.carState === 'entering') return 'entering';
  const active = TOOL_IDS.filter((id) => state.tools?.[id]);
  if (active.length) return active.join('+');
  if (state.celebratedClean) return 'clean';
  return 'manual';
}

const reject = (state) => ({ ok: false, state });
const accept = (state, patch, event = null) => ({
  ok: true,
  state: { ...state, ...patch },
  ...(event ? { event } : {}),
});

function startVehicleSwap(state, targetId) {
  if (!VEHICLE_MAP[targetId]) return reject(state);
  return accept(
    state,
    {
      garageOpen: false,
      pendingVehicleId: targetId,
      carState: 'exiting',
      doorTarget: 1,
      trafficLight: 'green',
      portalAutoSweep: false,
      portalMoveDir: 0,
      tools: createEmptyTools(),
      celebratedClean: false,
      sparkleTimer: 0,
    },
    'door'
  );
}

export function carwashAction(state, action) {
  if (!state || !action || typeof action !== 'object') return reject(state);

  switch (action.type) {
    case 'toggleTool': {
      if (!TOOL_IDS.includes(action.tool)) return reject(state);
      const nextVal = !state.tools[action.tool];
      return accept(state, { tools: { ...state.tools, [action.tool]: nextVal } }, 'tool');
    }

    case 'setTool': {
      if (!TOOL_IDS.includes(action.tool)) return reject(state);
      return accept(state, { tools: { ...state.tools, [action.tool]: Boolean(action.value) } }, 'tool');
    }

    case 'allToolsOff': {
      return accept(state, {
        tools: createEmptyTools(),
        portalAutoSweep: false,
        portalMoveDir: 0,
      }, 'tool');
    }

    case 'setPortalMove': {
      const dir = action.dir < 0 ? -1 : action.dir > 0 ? 1 : 0;
      const patch = { portalMoveDir: dir };
      if (dir !== 0) patch.portalAutoSweep = false;
      return accept(state, patch);
    }

    case 'setPortalU': {
      const u = clamp(Number(action.u), PORTAL_MIN_U, PORTAL_MAX_U);
      return accept(state, {
        portalU: u,
        portalAutoSweep: false,
        portalMoveDir: 0,
      });
    }

    case 'toggleAutoSweep': {
      const nextAuto = !state.portalAutoSweep;
      return accept(state, {
        portalAutoSweep: nextAuto,
        portalMoveDir: 0,
        portalDir: state.portalU > 0.5 ? -1 : 1,
      }, 'tool');
    }

    case 'setFoam': {
      if (!FOAMS[action.id]) return reject(state);
      return accept(state, { foamColor: action.id }, 'foam');
    }

    case 'cycleFoamColor': {
      const idx = FOAM_ORDER.indexOf(state.foamColor);
      const next = FOAM_ORDER[(idx + 1) % FOAM_ORDER.length];
      return accept(state, { foamColor: next }, 'foam');
    }

    case 'toggleDoor': {
      const nextDoor = state.doorTarget > 0.5 ? 0 : 1;
      return accept(state, { doorTarget: nextDoor }, 'door');
    }

    case 'toggleGarage': {
      return accept(state, { garageOpen: !state.garageOpen }, 'tool');
    }

    case 'closeGarage': {
      return accept(state, { garageOpen: false });
    }

    case 'selectVehicle': {
      if (!VEHICLE_MAP[action.id]) return reject(state);
      if (action.immediate) {
        const dirty = createDirtyVehicleState(action.id);
        return accept(
          state,
          {
            vehicleId: dirty.vehicleId,
            pendingVehicleId: null,
            carState: 'parked',
            carX: 0.5,
            zones: dirty.zones,
            stainLevels: dirty.stainLevels,
            wheelDirt: dirty.wheelDirt,
            garageOpen: false,
            doorTarget: 0,
            trafficLight: 'stop',
            celebratedClean: false,
            sparkleTimer: 0,
            tools: createEmptyTools(),
            portalAutoSweep: false,
            portalMoveDir: 0,
          },
          'door'
        );
      }
      return startVehicleSwap(state, action.id);
    }

    case 'nextVehicle': {
      const idx = VEHICLES.findIndex((v) => v.id === state.vehicleId);
      const next = VEHICLES[(idx + 1) % VEHICLES.length];
      return startVehicleSwap(state, next.id);
    }

    case 'makeDirty': {
      const dirty = createDirtyVehicleState(state.vehicleId);
      return accept(state, {
        zones: dirty.zones,
        stainLevels: dirty.stainLevels,
        wheelDirt: dirty.wheelDirt,
        celebratedClean: false,
        sparkleTimer: 0,
        trafficLight: 'stop',
      }, 'foam');
    }

    case 'toggleView': {
      return accept(state, { view: state.view === 'outside' ? 'inside' : 'outside' }, 'view');
    }

    case 'toggleLightShow': {
      return accept(state, { lightShow: !state.lightShow }, 'tool');
    }

    case 'setHallTheme': {
      if (!HALL_THEMES[action.id]) return reject(state);
      return accept(state, { hallTheme: action.id }, 'tool');
    }

    case 'cycleHallTheme': {
      const idx = HALL_THEME_ORDER.indexOf(state.hallTheme);
      const next = HALL_THEME_ORDER[(idx + 1) % HALL_THEME_ORDER.length];
      return accept(state, { hallTheme: next }, 'tool');
    }

    case 'triggerHorn': {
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
      const zones = state.zones.map((z, i) => {
        if (i < 5 || i > 8) return z;
        return {
          ...z,
          wetness: Math.max(0, z.wetness - 0.25),
          foam: Math.max(0, z.foam - 0.22),
        };
      });
      return accept(
        state,
        {
          wiperActive: true,
          wiperPhase: 0,
          zones,
        },
        'wiper'
      );
    }

    default:
      return reject(state);
  }
}

export function tickCarwash(state, dt) {
  const step = clamp(Number(dt) || 0, 0, 0.1);
  if (step <= 0) return state;

  let next = {
    ...state,
    time: state.time + step,
    hornFlash: Math.max(0, state.hornFlash - step),
    beaconTimer: Math.max(0, state.beaconTimer - step),
    sparkleTimer: Math.max(0, state.sparkleTimer - step),
  };

  if (next.wiperActive) {
    next.wiperPhase += step * 2.1;
    if (next.wiperPhase >= 2) {
      next.wiperActive = false;
      next.wiperPhase = 0;
    }
  }

  // Rolltor bewegt sich immer weich Richtung doorTarget
  next.doorOpen = approach(next.doorOpen, next.doorTarget, step * 1.8);

  // Fahrzeugwechsel: erst sauber vorwärts ausfahren, dann neues schmutziges Auto einfahren
  if (next.carState === 'exiting') {
    next.doorTarget = 1;
    next.trafficLight = 'green';
    next.carX += step * 0.85;
    if (next.carX >= 1.65) {
      const nextId = next.pendingVehicleId || VEHICLES[0].id;
      const dirty = createDirtyVehicleState(nextId);
      next.vehicleId = dirty.vehicleId;
      next.pendingVehicleId = null;
      next.zones = dirty.zones;
      next.stainLevels = dirty.stainLevels;
      next.wheelDirt = dirty.wheelDirt;
      next.carX = -0.55;
      next.carState = 'entering';
      next.celebratedClean = false;
      next.sparkleTimer = 0;
    }
  } else if (next.carState === 'entering') {
    next.doorTarget = 1;
    next.carX = Math.min(0.5, next.carX + step * 0.72);
    if (next.carX >= 0.499) {
      next.carX = 0.5;
      next.carState = 'parked';
      next.trafficLight = 'stop';
      next.doorTarget = 0;
    } else if (next.carX >= 0.35) {
      next.trafficLight = 'amber';
    } else {
      next.trafficLight = 'green';
    }
  }

  // Portal-Steuerung: entweder direkte Taste (portalMoveDir) oder optionaler Pendel-Motor
  if (next.portalMoveDir !== 0) {
    next.portalU = clamp(next.portalU + 0.62 * step * next.portalMoveDir, PORTAL_MIN_U, PORTAL_MAX_U);
  } else if (next.portalAutoSweep) {
    let u = next.portalU + 0.42 * step * next.portalDir;
    let dir = next.portalDir;
    if (u >= PORTAL_MAX_U) {
      u = PORTAL_MAX_U;
      dir = -1;
    } else if (u <= PORTAL_MIN_U) {
      u = PORTAL_MIN_U;
      dir = 1;
    }
    next.portalU = u;
    next.portalDir = dir;
  }

  // Sanfte Mechanik-Bewegungen für Bürsten & Trockner
  const tools = next.tools;
  next.brushDeploy = approach(next.brushDeploy, tools.brush ? 1 : 0, step * 3.8);
  next.brushRpm = approach(next.brushRpm, tools.brush || tools.wheelBrush ? 260 : 0, step * 420);
  next.wheelBrushExtend = approach(next.wheelBrushExtend, tools.wheelBrush ? 1 : 0, step * 4.2);
  next.dryerDeploy = approach(next.dryerDeploy, tools.dryer ? 1 : 0, step * 3.8);

  // Räumliche Waschwirkung nur, wenn das Fahrzeug in der Halle parkt
  if (next.carState === 'parked') {
    const vehicle = VEHICLE_MAP[next.vehicleId] || VEHICLES[0];
    const zones = next.zones.map((z, i) => {
      const zu = (i + 0.5) / ZONE_COUNT;
      const dist = Math.abs(next.portalU - zu);
      const hit = dist < 0.19 ? 1 - dist / 0.19 : 0;

      let { dust, foam, wetness, wax } = z;

      if (tools.water && hit > 0) {
        dust = Math.max(0, dust - step * 1.15 * hit);
        foam = Math.max(0, foam - step * 1.25 * hit);
        wetness = Math.min(1, wetness + step * 1.10 * hit);
      }
      if (tools.foam && hit > 0) {
        foam = Math.min(1, foam + step * 1.15 * hit);
        dust = Math.max(0, dust - step * 0.18 * hit);
      }
      if (tools.brush && next.brushDeploy > 0.35 && hit > 0) {
        dust = Math.max(0, dust - step * 0.95 * hit);
        foam = approach(foam, Math.min(foam, 0.28), step * 0.55 * hit);
      }
      if (tools.underbody && i >= 1 && i <= 8) {
        dust = Math.max(0, dust - step * 0.32);
        wetness = Math.min(0.85, wetness + step * 0.35);
        wax = Math.min(1, wax + step * 0.55);
      }
      if (tools.dryer && next.dryerDeploy > 0.35 && hit > 0) {
        wetness = Math.max(0, wetness - step * 1.35 * hit);
        foam = Math.max(0, foam - step * 0.45 * hit);
      }

      return { dust, foam, wetness, wax };
    });

    const stainLevels = vehicle.stains.map((st, idx) => {
      let lv = next.stainLevels[idx] ?? 0;
      if (lv <= 0) return 0;
      const dist = Math.abs(next.portalU - st.u);
      const hit = dist < 0.16 ? 1 - dist / 0.16 : 0;
      if (hit <= 0) return lv;

      const zIdx = Math.min(ZONE_COUNT - 1, Math.max(0, Math.floor(st.u * ZONE_COUNT)));
      const foamBoost = 1 + (zones[zIdx]?.foam || 0) * 0.5;

      if (tools.brush && next.brushDeploy > 0.35) {
        lv = Math.max(0, lv - step * 1.15 * hit * foamBoost);
      }
      if (tools.foam) {
        lv = Math.min(lv, Math.max(0.72, lv - step * 0.25 * hit));
      }
      if (tools.water) {
        const floorTarget = lv < 0.18 ? 0 : 0.65;
        lv = Math.min(lv, Math.max(floorTarget, lv - step * 0.42 * hit));
      }
      return lv < 0.03 ? 0 : lv;
    });

    const wheelDirt = [0, 1].map((wi) => {
      let wd = next.wheelDirt[wi] ?? 0;
      if (wd <= 0) return 0;
      const wu = vehicle.wheelPositions[wi];
      const dist = Math.abs(next.portalU - wu);
      if (tools.wheelBrush && next.wheelBrushExtend > 0.35 && dist < 0.24) {
        wd = Math.max(0, wd - step * 1.35);
      }
      if (tools.water && dist < 0.18) {
        wd = Math.min(wd, Math.max(0.55, wd - step * 0.35));
      }
      return wd < 0.03 ? 0 : wd;
    });

    next.zones = zones;
    next.stainLevels = stainLevels;
    next.wheelDirt = wheelDirt;

    const metrics = computeCleanMetrics(next);
    if (metrics.isSparklingClean) {
      next.trafficLight = 'green';
      if (!next.celebratedClean) {
        next.celebratedClean = true;
        next.sparkleTimer = 4.0;
      }
    } else if (metrics.foamAvg > 0.45) {
      next.celebratedClean = false;
    }
  }

  return next;
}
