/**
 * Spielablauf der Waschmaschine, ohne DOM (direkt in node:test prüfbar).
 * Phasen: load → detergent → close → program → wash → spin → stop → done.
 * Kein Verlieren: falsche Aktionen ändern nichts und liefern ok: false.
 */

export const LAUNDRY = [
  { id: 'sock-red', kind: 'sock', color: '#ef4444', label: 'Rote Socke' },
  { id: 'shirt-blue', kind: 'shirt', color: '#3b82f6', label: 'Blaues T-Shirt' },
  { id: 'towel-yellow', kind: 'towel', color: '#facc15', label: 'Gelbes Handtuch' },
  { id: 'pants-green', kind: 'pants', color: '#22c55e', label: 'Grüne Hose' },
  { id: 'sock-purple', kind: 'sock', color: '#a855f7', label: 'Lila Socke' },
  { id: 'shirt-orange', kind: 'shirt', color: '#fb923c', label: 'Oranges T-Shirt' },
];

export const DETERGENTS = [
  { id: 'pink', color: '#f472b6', foam: '#ffd6ec', label: 'Rosa Waschmittel' },
  { id: 'blue', color: '#38bdf8', foam: '#d9f3ff', label: 'Blaues Waschmittel' },
  { id: 'green', color: '#4ade80', foam: '#dcfce7', label: 'Grünes Waschmittel' },
];

export const PROGRAMS = {
  sanft: { id: 'sanft', label: 'Sanft waschen', tumble: 1.5, water: 0.55, washSeconds: 16, maxRpm: 800, foam: 0.65 },
  normal: { id: 'normal', label: 'Normal waschen', tumble: 2.6, water: 0.42, washSeconds: 13, maxRpm: 1200, foam: 0.85 },
  turbo: { id: 'turbo', label: 'Turbo waschen', tumble: 3.6, water: 0.34, washSeconds: 10, maxRpm: 1600, foam: 1 },
};

export const FILL_SHARE = 0.22;
export const MIN_SPIN_RPM = 200;

export function createGame() {
  return {
    phase: 'load',
    loaded: [],
    detergent: null,
    program: 'normal',
    doorOpen: true,
    water: 0,
    foam: 0,
    rpm: 0,
    spinControl: 0.25,
    washProgress: 0,
    spinProgress: 0,
  };
}

const clamp01 = (value) => Math.max(0, Math.min(1, Number(value) || 0));

export function spinTargetRpm(state) {
  const program = PROGRAMS[state.program] || PROGRAMS.normal;
  return Math.round(MIN_SPIN_RPM + clamp01(state.spinControl) * (program.maxRpm - MIN_SPIN_RPM));
}

const reject = (state) => ({ ok: false, state });
const accept = (state, patch) => ({ ok: true, state: { ...state, ...patch } });

export function act(state, action) {
  switch (action?.type) {
    case 'add': {
      if (state.phase !== 'load') return reject(state);
      if (!LAUNDRY.some((item) => item.id === action.id) || state.loaded.includes(action.id)) return reject(state);
      const loaded = [...state.loaded, action.id];
      // Ist alles drin, geht es von selbst weiter
      return accept(state, { loaded, phase: loaded.length === LAUNDRY.length ? 'detergent' : 'load' });
    }
    case 'next':
      if (state.phase !== 'load' || !state.loaded.length) return reject(state);
      return accept(state, { phase: 'detergent' });
    case 'detergent':
      if (state.phase !== 'detergent' || !DETERGENTS.some((d) => d.id === action.id)) return reject(state);
      return accept(state, { detergent: action.id, phase: 'close' });
    case 'closeDoor':
      if (state.phase !== 'close') return reject(state);
      return accept(state, { doorOpen: false, phase: 'program' });
    case 'program':
      if (state.phase !== 'program' || !PROGRAMS[action.id]) return reject(state);
      return accept(state, { program: action.id });
    case 'start':
      if (state.phase !== 'program') return reject(state);
      return accept(state, { phase: 'wash', washProgress: 0 });
    case 'spinControl':
      if (state.phase !== 'spin') return reject(state);
      return accept(state, { spinControl: clamp01(action.value) });
    case 'reset':
      return { ok: true, state: createGame() };
    default:
      return reject(state);
  }
}

const approach = (value, target, step) =>
  value < target ? Math.min(target, value + step) : Math.max(target, value - step);

/** Zeit fortschreiben (dt in Sekunden). Läuft ohne Zutun bis „done“ durch. */
export function tick(state, dt) {
  const step = Math.max(0, Math.min(0.1, Number(dt) || 0));
  const program = PROGRAMS[state.program] || PROGRAMS.normal;

  if (state.phase === 'wash') {
    const washProgress = Math.min(1, state.washProgress + step / program.washSeconds);
    const water = program.water * Math.min(1, washProgress / FILL_SHARE);
    const foam = approach(state.foam, washProgress > FILL_SHARE * 0.6 ? program.foam : 0, step * 0.14);
    return { ...state, washProgress, water, foam, phase: washProgress >= 1 ? 'spin' : 'wash' };
  }

  if (state.phase === 'spin') {
    const rpm = approach(state.rpm, spinTargetRpm(state), step * 450);
    // Schneller schleudern macht schneller fertig, aber auch ohne Regler geht es voran
    const speed = 0.035 + 0.075 * clamp01(rpm / 1600);
    const spinProgress = Math.min(1, state.spinProgress + step * speed);
    return {
      ...state,
      rpm,
      spinProgress,
      water: approach(state.water, 0, step * 0.22),
      foam: approach(state.foam, 0, step * 0.16),
      phase: spinProgress >= 1 ? 'stop' : 'spin',
    };
  }

  if (state.phase === 'stop') {
    const rpm = approach(state.rpm, 0, step * 420);
    const done = rpm <= 0;
    return { ...state, rpm, water: 0, foam: 0, phase: done ? 'done' : 'stop', doorOpen: done };
  }

  return state;
}
