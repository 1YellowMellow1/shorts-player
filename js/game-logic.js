/**
 * Spielablauf der Waschmaschine, ohne DOM (direkt in node:test prüfbar).
 * Phasen: load → detergent → close → program → wash → rinse → spin → stop → done.
 * Kein Verlieren: falsche Aktionen ändern nichts und liefern ok: false.
 */

export const BASKET_SIZE = 6;
export const FILL_SHARE = 0.22;
export const RINSE_DRAIN_SHARE = 0.30;
export const MIN_SPIN_RPM = 200;

const STAIN_COLORS = {
  mud: '#6d4c3d',
  grass: '#3f7d20',
  cocoa: '#5c3a21',
  berry: '#9d174d',
};

export const LAUNDRY = [
  {
    id: 'sock-red',
    kind: 'sock',
    color: '#ef4444',
    label: 'Rote Socke',
    stains: [
      { x: -0.18, y: -0.25, r: 0.2, color: STAIN_COLORS.mud },
      { x: 0.36, y: 0.56, r: 0.17, color: STAIN_COLORS.grass },
    ],
  },
  {
    id: 'shirt-blue',
    kind: 'shirt',
    color: '#3b82f6',
    label: 'Blaues T-Shirt',
    stains: [
      { x: -0.14, y: -0.12, r: 0.2, color: STAIN_COLORS.cocoa },
      { x: 0.22, y: 0.42, r: 0.16, color: STAIN_COLORS.berry },
      { x: -0.26, y: 0.52, r: 0.14, color: STAIN_COLORS.mud },
    ],
  },
  {
    id: 'towel-yellow',
    kind: 'towel',
    color: '#facc15',
    label: 'Gelbes Handtuch',
    stains: [
      { x: -0.28, y: -0.18, r: 0.22, color: STAIN_COLORS.grass },
      { x: 0.24, y: 0.14, r: 0.18, color: STAIN_COLORS.mud },
    ],
  },
  {
    id: 'pants-green',
    kind: 'pants',
    color: '#22c55e',
    label: 'Grüne Hose',
    stains: [
      { x: -0.42, y: 0.32, r: 0.18, color: STAIN_COLORS.mud },
      { x: 0.44, y: 0.12, r: 0.19, color: STAIN_COLORS.grass },
      { x: 0.14, y: -0.46, r: 0.14, color: STAIN_COLORS.cocoa },
    ],
  },
  {
    id: 'sock-purple',
    kind: 'sock',
    color: '#a855f7',
    label: 'Lila Socke',
    stains: [
      { x: -0.12, y: -0.32, r: 0.18, color: STAIN_COLORS.cocoa },
      { x: 0.32, y: 0.5, r: 0.19, color: STAIN_COLORS.mud },
    ],
  },
  {
    id: 'shirt-orange',
    kind: 'shirt',
    color: '#fb923c',
    label: 'Oranges T-Shirt',
    stains: [
      { x: 0.08, y: -0.04, r: 0.22, color: STAIN_COLORS.berry },
      { x: -0.22, y: 0.48, r: 0.16, color: STAIN_COLORS.grass },
    ],
  },
  {
    id: 'teddy-brown',
    kind: 'teddy',
    color: '#b47844',
    label: 'Kuscheltier-Teddy',
    stains: [
      { x: -0.58, y: 0.16, r: 0.13, color: STAIN_COLORS.mud },
      { x: 0.34, y: 0.72, r: 0.13, color: STAIN_COLORS.grass },
    ],
  },
  {
    id: 'sweater-teal',
    kind: 'sweater',
    color: '#14b8a6',
    label: 'Türkiser Pullover',
    stains: [
      { x: 0.18, y: -0.16, r: 0.19, color: STAIN_COLORS.cocoa },
      { x: -0.22, y: 0.38, r: 0.17, color: STAIN_COLORS.mud },
      { x: 0.26, y: 0.52, r: 0.14, color: STAIN_COLORS.berry },
    ],
  },
  {
    id: 'beanie-pink',
    kind: 'beanie',
    color: '#ec4899',
    label: 'Rosa Mütze',
    stains: [
      { x: -0.2, y: 0.06, r: 0.18, color: STAIN_COLORS.mud },
      { x: 0.24, y: 0.18, r: 0.15, color: STAIN_COLORS.grass },
    ],
  },
  {
    id: 'overalls-indigo',
    kind: 'overalls',
    color: '#4f46e5',
    label: 'Blaue Latzhose',
    stains: [
      { x: 0.02, y: -0.12, r: 0.2, color: STAIN_COLORS.cocoa },
      { x: -0.36, y: 0.44, r: 0.19, color: STAIN_COLORS.grass },
      { x: 0.38, y: 0.56, r: 0.17, color: STAIN_COLORS.mud },
    ],
  },
  {
    id: 'shirt-stripe',
    kind: 'striped',
    color: '#0ea5e9',
    label: 'Gestreiftes Shirt',
    stains: [
      { x: -0.16, y: 0.1, r: 0.18, color: STAIN_COLORS.berry },
      { x: 0.22, y: 0.42, r: 0.17, color: STAIN_COLORS.mud },
    ],
  },
  {
    id: 'shorts-sky',
    kind: 'shorts',
    color: '#0284c7',
    label: 'Kurze Hose',
    stains: [
      { x: -0.34, y: 0.16, r: 0.19, color: STAIN_COLORS.grass },
      { x: 0.36, y: 0.06, r: 0.18, color: STAIN_COLORS.mud },
    ],
  },
];

export const DETERGENTS = [
  { id: 'pink', kind: 'bottle', color: '#f472b6', foam: '#ffd6ec', label: 'Rosa Waschmittel' },
  { id: 'blue', kind: 'bottle', color: '#38bdf8', foam: '#d9f3ff', label: 'Blaues Waschmittel' },
  { id: 'green', kind: 'bottle', color: '#4ade80', foam: '#dcfce7', label: 'Grünes Waschmittel' },
  { id: 'pod', kind: 'pod', color: '#818cf8', foam: '#e0e7ff', label: 'Bunter Wasch-Pod' },
];

export const TEMPERATURES = {
  cold: { id: 'cold', label: 'Kalt 20 Grad', degrees: 20, steam: 0, color: '#38bdf8' },
  warm: { id: 'warm', label: 'Warm 40 Grad', degrees: 40, steam: 0.45, color: '#f59e0b' },
  hot: { id: 'hot', label: 'Heiß 60 Grad', degrees: 60, steam: 1, color: '#ef4444' },
};

export const THEMES = {
  classic: {
    id: 'classic',
    label: 'Klassisch Weiß',
    swatch: '#f1f5f9',
    shell: ['#ffffff', '#f1f5f9', '#cbd5e1'],
    fascia: ['#f8fafc', '#e2e8f0'],
    kick: '#dbe4ee',
    display: '#38bdf8',
    melody: 'classic',
  },
  steel: {
    id: 'steel',
    label: 'Edelstahl-Silber',
    swatch: '#94a3b8',
    shell: ['#e2e8f0', '#94a3b8', '#475569'],
    fascia: ['#cbd5e1', '#64748b'],
    kick: '#64748b',
    display: '#fbbf24',
    melody: 'steel',
  },
  mint: {
    id: 'mint',
    label: 'Retro-Mint',
    swatch: '#6ee7b7',
    shell: ['#d1fae5', '#6ee7b7', '#10b981'],
    fascia: ['#ecfdf5', '#a7f3d0'],
    kick: '#6ee7b7',
    display: '#4ade80',
    melody: 'mint',
  },
};

export const PROGRAMS = {
  sanft: { id: 'sanft', label: 'Sanft waschen', tumble: 1.5, water: 0.55, washSeconds: 13, rinseSeconds: 6, maxRpm: 800, foam: 0.65 },
  normal: { id: 'normal', label: 'Normal waschen', tumble: 2.6, water: 0.42, washSeconds: 11, rinseSeconds: 5.5, maxRpm: 1200, foam: 0.85 },
  turbo: { id: 'turbo', label: 'Turbo waschen', tumble: 3.6, water: 0.34, washSeconds: 9, rinseSeconds: 4.5, maxRpm: 1600, foam: 1 },
};

const clamp01 = (value) => Math.max(0, Math.min(1, Number(value) || 0));

function shuffleIds(ids, rng) {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.max(0, Math.min(0.999999, rng())) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Wählt 6 Wäschestücke pro Runde frisch aus, nach Möglichkeit mit mindestens 2 neuen. */
export function pickBasket(rng = Math.random, previous = []) {
  const allIds = LAUNDRY.map((item) => item.id);
  const prevSet = new Set(Array.isArray(previous) ? previous : []);
  if (!prevSet.size) return shuffleIds(allIds, rng).slice(0, BASKET_SIZE);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = shuffleIds(allIds, rng).slice(0, BASKET_SIZE);
    const newCount = candidate.filter((id) => !prevSet.has(id)).length;
    if (newCount >= 2) return candidate;
  }

  const fresh = shuffleIds(allIds.filter((id) => !prevSet.has(id)), rng);
  const old = shuffleIds(allIds.filter((id) => prevSet.has(id)), rng);
  return shuffleIds([...fresh.slice(0, Math.min(4, fresh.length)), ...old].slice(0, BASKET_SIZE), rng);
}

export function createGame(options = {}) {
  const validIds = new Set(LAUNDRY.map((item) => item.id));
  const customBasket = Array.isArray(options.basket)
    ? [...new Set(options.basket.filter((id) => validIds.has(id)))].slice(0, BASKET_SIZE)
    : null;
  const basket = customBasket && customBasket.length
    ? customBasket
    : pickBasket(options.rng || Math.random, options.previousBasket || []);
  const theme = THEMES[options.theme] ? options.theme : 'classic';

  return {
    phase: 'load',
    basket,
    loaded: [],
    detergent: null,
    program: 'normal',
    temperature: 'warm',
    theme,
    drumLight: Boolean(options.drumLight),
    doorOpen: true,
    water: 0,
    foam: 0,
    dirt: 1,
    steam: 0,
    rpm: 0,
    spinControl: 0.25,
    washProgress: 0,
    rinseProgress: 0,
    spinProgress: 0,
  };
}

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
      const allowed = state.basket || LAUNDRY.slice(0, BASKET_SIZE).map((item) => item.id);
      if (!allowed.includes(action.id) || state.loaded.includes(action.id)) return reject(state);
      const loaded = [...state.loaded, action.id];
      // Ist der Korb leer, geht es von selbst weiter
      return accept(state, { loaded, phase: loaded.length === allowed.length ? 'detergent' : 'load' });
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
    case 'temperature':
      if (state.phase !== 'program' || !TEMPERATURES[action.id]) return reject(state);
      return accept(state, { temperature: action.id });
    case 'theme':
      if (!THEMES[action.id]) return reject(state);
      return accept(state, { theme: action.id });
    case 'toggleLight':
      return accept(state, { drumLight: !state.drumLight });
    case 'cleanBoost':
      if (state.phase !== 'wash') return reject(state);
      return accept(state, {
        dirt: Math.max(0.08, state.dirt - 0.08),
        foam: Math.min(1, state.foam + 0.08),
      });
    case 'start':
      if (state.phase !== 'program') return reject(state);
      return accept(state, { phase: 'wash', washProgress: 0, rinseProgress: 0, spinProgress: 0 });
    case 'spinControl':
      if (state.phase !== 'spin') return reject(state);
      return accept(state, { spinControl: clamp01(action.value) });
    case 'reset':
      return {
        ok: true,
        state: createGame({
          theme: state.theme,
          drumLight: state.drumLight,
          previousBasket: state.basket,
          rng: action.rng,
        }),
      };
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
  const temperature = TEMPERATURES[state.temperature] || TEMPERATURES.warm;

  if (state.phase === 'wash') {
    const washProgress = Math.min(1, state.washProgress + step / program.washSeconds);
    const water = program.water * Math.min(1, washProgress / FILL_SHARE);
    const foam = approach(state.foam, washProgress > FILL_SHARE * 0.6 ? program.foam : 0, step * 0.14);
    const activeShare = Math.max(0, (washProgress - FILL_SHARE * 0.6) / (1 - FILL_SHARE * 0.6));
    const dirtTarget = 1 - activeShare * 0.92;
    const dirt = Math.min(state.dirt, dirtTarget);
    const steam = approach(state.steam, washProgress > FILL_SHARE ? temperature.steam : 0, step * 0.18);
    return {
      ...state,
      washProgress,
      water,
      foam,
      dirt: Math.max(0.08, dirt),
      steam,
      phase: washProgress >= 1 ? 'rinse' : 'wash',
    };
  }

  if (state.phase === 'rinse') {
    const rinseProgress = Math.min(1, state.rinseProgress + step / program.rinseSeconds);
    const draining = rinseProgress < RINSE_DRAIN_SHARE;
    const waterTarget = draining ? 0.04 : program.water * 0.88;
    const foamTarget = draining ? 0.15 : 0.04;
    const water = approach(state.water, waterTarget, step * (draining ? 0.45 : 0.38));
    const foam = approach(state.foam, foamTarget, step * 0.25);
    const dirt = draining ? state.dirt : approach(state.dirt, 0, step * 0.22);
    const steam = approach(state.steam, 0, step * 0.22);
    return {
      ...state,
      rinseProgress,
      water,
      foam,
      dirt: rinseProgress >= 1 ? 0 : dirt,
      steam: rinseProgress >= 1 ? 0 : steam,
      phase: rinseProgress >= 1 ? 'spin' : 'rinse',
    };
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
      dirt: 0,
      steam: approach(state.steam, 0, step * 0.3),
      phase: spinProgress >= 1 ? 'stop' : 'spin',
    };
  }

  if (state.phase === 'stop') {
    const rpm = approach(state.rpm, 0, step * 420);
    const done = rpm <= 0;
    return { ...state, rpm, water: 0, foam: 0, dirt: 0, steam: 0, phase: done ? 'done' : 'stop', doorOpen: done };
  }

  return state;
}
