/**
 * Waschmaschinen-Spiel: Zeichnung (Canvas), Trommel-Physik, Bedienung und Ton.
 * Alles wird im Browser erzeugt, ohne fremde Dateien und ohne Internet.
 * Die Trommel rechnet in Einheiten des Trommelradius (Radius = 1).
 */
import { LAUNDRY, DETERGENTS, PROGRAMS, FILL_SHARE, createGame, act, tick } from './game-logic.js';
import { createWashSound } from './game-sound.js';

const TAU = Math.PI * 2;
const GRAVITY = 9;
const ITEM_RADIUS = 0.2;
const WALL = 1 - ITEM_RADIUS * 0.85;
const STICK_OMEGA = 6.5;
const itemById = Object.fromEntries(LAUNDRY.map((item) => [item.id, item]));
const detergentById = Object.fromEntries(DETERGENTS.map((d) => [d.id, d]));
const PROGRAM_EMOJI = { sanft: '🐢', normal: '👕', turbo: '🚀' };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

/** Ein Wäschestück um (0,0), s = Kantenlänge. */
function drawLaundry(ctx, kind, color, s) {
  const h = s / 2;
  ctx.fillStyle = color;
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = Math.max(1, s * 0.035);
  ctx.lineJoin = 'round';
  const poly = (points) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x * h, y * h) : ctx.moveTo(x * h, y * h)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  if (kind === 'shirt') {
    poly([[-0.4, -0.85], [-1, -0.45], [-0.75, 0.05], [-0.5, -0.1], [-0.5, 0.85], [0.5, 0.85], [0.5, -0.1], [0.75, 0.05], [1, -0.45], [0.4, -0.85], [0.15, -0.65], [-0.15, -0.65]]);
  } else if (kind === 'sock') {
    poly([[-0.45, -0.95], [0.2, -0.95], [0.2, 0.05], [0.75, 0.35], [0.85, 0.7], [0.55, 0.95], [-0.05, 0.75], [-0.45, 0.4]]);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(-0.45 * h, -0.75 * h, 0.65 * h, 0.2 * h);
  } else if (kind === 'pants') {
    poly([[-0.65, -0.9], [0.65, -0.9], [0.8, 0.95], [0.2, 0.95], [0, -0.1], [-0.2, 0.95], [-0.8, 0.95]]);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(-0.65 * h, -0.9 * h, 1.3 * h, 0.2 * h);
  } else {
    roundRect(ctx, -0.8 * h, -0.9 * h, 1.6 * h, 1.8 * h, 0.2 * h);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillRect(-0.8 * h, 0.35 * h, 1.6 * h, 0.14 * h);
    ctx.fillRect(-0.8 * h, 0.6 * h, 1.6 * h, 0.1 * h);
  }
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
  drawLaundry(ctx, item.kind, item.color, size * 0.9);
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

function bottleIcon(color) {
  const wrap = document.createElement('span');
  wrap.className = 'game-bottle';
  wrap.style.setProperty('--bottle', color);
  wrap.setAttribute('aria-hidden', 'true');
  return wrap;
}

export function createWashGame({ root, isMuted, onToggleMute, onOpen, onClose }) {
  const stage = root.querySelector('#game-stage');
  const canvas = root.querySelector('#game-canvas');
  const drumBtn = root.querySelector('#game-drum');
  const dock = root.querySelector('#game-dock');
  const closeBtn = root.querySelector('#game-close');
  const muteBtn = root.querySelector('#game-mute');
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
  let doneTime = 0;
  let items = [];
  let bubbles = [];
  let drops = [];

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bodyW = Math.min(width - 28, (height - 16) / 1.18);
    const bodyH = bodyW * 1.18;
    const x = (width - bodyW) / 2;
    const y = (height - bodyH) / 2;
    const panelH = bodyH * 0.17;
    const cx = x + bodyW / 2;
    const cy = y + panelH + (bodyH - panelH) * 0.49;
    const outer = Math.min(bodyW, bodyH - panelH) * 0.43;
    layout = { width, height, x, y, bodyW, bodyH, panelH, cx, cy, outer, r: outer * 0.8 };
    const size = outer * 2;
    Object.assign(drumBtn.style, {
      left: `${cx - outer}px`,
      top: `${cy - outer}px`,
      width: `${size}px`,
      height: `${size}px`,
    });
  }

  function addItem(id, at) {
    const item = itemById[id];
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
    const result = act(state, action);
    if (!result.ok) {
      nudge();
      return false;
    }
    state = result.state;
    if (action.type === 'add') {
      addItem(action.id, at);
      sound.plop();
    } else if (action.type === 'detergent') {
      sound.pour();
    } else if (action.type === 'closeDoor') {
      sound.door();
    } else if (action.type === 'start') {
      sound.beep(660);
    } else if (action.type !== 'spinControl') {
      sound.blip();
    }
    if (action.type === 'reset') {
      items = [];
      bubbles = [];
      drops = [];
      doneTime = 0;
    }
    renderDock();
    return true;
  }

  function nudge() {
    dock.classList.remove('nudge');
    void dock.offsetWidth;
    dock.classList.add('nudge');
  }

  function makeFoam() {
    for (let i = 0; i < 14; i += 1) addBubble((Math.random() - 0.5) * 1.2, 0.2 + Math.random() * 0.6, 1.6);
    sound.pour();
  }

  function toStage(event) {
    const rect = stage.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function wireDrag(button, item) {
    let start = null;
    let ghost = null;
    const move = (event) => {
      const rect = root.getBoundingClientRect();
      ghost.style.transform = `translate(${event.clientX - rect.left - 32}px, ${event.clientY - rect.top - 32}px)`;
    };
    const finish = () => {
      start = null;
      ghost?.remove();
      ghost = null;
      button.classList.remove('dragging');
    };
    button.addEventListener('pointerdown', (event) => {
      start = { x: event.clientX, y: event.clientY };
      button.setPointerCapture(event.pointerId);
      ghost = document.createElement('div');
      ghost.className = 'game-ghost';
      ghost.appendChild(itemCanvas(item, 64));
      root.appendChild(ghost);
      button.classList.add('dragging');
      move(event);
    });
    button.addEventListener('pointermove', (event) => {
      if (start && ghost) move(event);
    });
    button.addEventListener('pointerup', (event) => {
      if (!start) return;
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      const point = toStage(event);
      finish();
      if (moved < 12) {
        dispatch({ type: 'add', id: item.id });
        return;
      }
      const dx = (point.x - layout.cx) / layout.r;
      const dy = (point.y - layout.cy) / layout.r;
      if (Math.hypot(dx, dy) <= 1.35) {
        const scale = Math.min(1, WALL / (Math.hypot(dx, dy) || 1));
        dispatch({ type: 'add', id: item.id }, { x: dx * scale, y: dy * scale });
      }
    });
    button.addEventListener('pointercancel', finish);
    // Tastatur / Screenreader: Klick ohne Zeiger
    button.addEventListener('click', (event) => {
      if (event.detail === 0) dispatch({ type: 'add', id: item.id });
    });
  }

  function progressBar(icon) {
    const row = document.createElement('div');
    row.className = 'game-progress-row';
    const emoji = document.createElement('span');
    emoji.setAttribute('aria-hidden', 'true');
    emoji.textContent = icon;
    const track = document.createElement('div');
    track.className = 'game-progress';
    const fill = document.createElement('div');
    fill.className = 'game-progress-fill';
    fill.id = 'game-progress-fill';
    track.appendChild(fill);
    row.append(emoji, track);
    return row;
  }

  function renderDock() {
    const key = `${state.phase}|${state.loaded.join(',')}|${state.program}`;
    if (key === dockKey) return;
    dockKey = key;
    dock.textContent = '';
    dock.dataset.phase = state.phase;
    drumBtn.setAttribute('aria-label', state.phase === 'close' ? 'Tür schließen' : 'Trommel');

    if (state.phase === 'load') {
      const grid = document.createElement('div');
      grid.className = 'game-basket';
      for (const item of LAUNDRY) {
        const button = makeButton('game-btn game-item', item.label, itemCanvas(item, 52));
        button.dataset.item = item.id;
        if (state.loaded.includes(item.id)) {
          button.disabled = true;
          button.classList.add('used');
        } else {
          wireDrag(button, item);
        }
        grid.appendChild(button);
      }
      const next = makeButton('game-btn game-next', 'Weiter zum Waschmittel', '➜');
      next.id = 'game-next';
      if (!state.loaded.length) next.classList.add('used');
      next.disabled = !state.loaded.length;
      next.addEventListener('click', () => dispatch({ type: 'next' }));
      grid.appendChild(next);
      dock.appendChild(grid);
    } else if (state.phase === 'detergent') {
      for (const detergent of DETERGENTS) {
        const button = makeButton('game-btn game-big pulse', detergent.label, bottleIcon(detergent.color));
        button.dataset.detergent = detergent.id;
        button.addEventListener('click', () => dispatch({ type: 'detergent', id: detergent.id }));
        dock.appendChild(button);
      }
    } else if (state.phase === 'close') {
      const button = makeButton('game-btn game-wide pulse', 'Tür schließen', '🚪 ✓');
      button.id = 'game-door';
      button.addEventListener('click', () => dispatch({ type: 'closeDoor' }));
      dock.appendChild(button);
    } else if (state.phase === 'program') {
      for (const program of Object.values(PROGRAMS)) {
        const button = makeButton('game-btn game-program', program.label, PROGRAM_EMOJI[program.id]);
        button.dataset.program = program.id;
        button.setAttribute('aria-pressed', String(state.program === program.id));
        button.addEventListener('click', () => dispatch({ type: 'program', id: program.id }));
        dock.appendChild(button);
      }
      const start = makeButton('game-btn game-start pulse', 'Waschen starten', '▶');
      start.id = 'game-start';
      start.addEventListener('click', () => dispatch({ type: 'start' }));
      dock.appendChild(start);
    } else if (state.phase === 'wash') {
      const foam = makeButton('game-btn game-foam', 'Mehr Schaum', '🫧 +');
      foam.id = 'game-foam';
      foam.addEventListener('click', makeFoam);
      dock.append(foam, progressBar('💧'));
    } else if (state.phase === 'spin') {
      const row = document.createElement('div');
      row.className = 'game-slider-row';
      const slow = document.createElement('span');
      slow.textContent = '🐢';
      slow.setAttribute('aria-hidden', 'true');
      const fast = slow.cloneNode();
      fast.textContent = '🚀';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = 'game-slider';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(Math.round(state.spinControl * 100));
      slider.setAttribute('aria-label', 'Schleudern: langsam bis schnell');
      slider.addEventListener('input', () => dispatch({ type: 'spinControl', value: Number(slider.value) / 100 }));
      row.append(slow, slider, fast);
      dock.append(row, progressBar('🌀'));
    } else if (state.phase === 'stop') {
      dock.appendChild(progressBar('🌀'));
    } else {
      const again = makeButton('game-btn game-wide pulse', 'Nochmal waschen', '🔁 🧺');
      again.id = 'game-again';
      again.addEventListener('click', () => dispatch({ type: 'reset' }));
      dock.appendChild(again);
    }
  }

  /* ---------- Bewegung ---------- */

  function drumSpeed() {
    const program = PROGRAMS[state.program];
    if (state.phase === 'wash' && state.washProgress > FILL_SHARE * 0.6) {
      // Hin, kurz stehen, zurück – wie eine echte Maschine
      const beat = (clock % 8) / 8;
      if (beat < 0.42) return program.tumble;
      if (beat < 0.5) return 0;
      if (beat < 0.92) return -program.tumble;
      return 0;
    }
    if (state.phase === 'spin') return program.tumble + (state.rpm / 1600) * 15;
    if (state.phase === 'stop') return (state.rpm / 1600) * 15;
    return 0;
  }

  function movePhysics(dt) {
    omega += (drumSpeed() - omega) * Math.min(1, dt * 3.5);
    drumAngle = (drumAngle + omega * dt) % TAU;
    const waterY = 1 - state.water * 2;
    const stuck = Math.abs(omega) > STICK_OMEGA;

    for (const item of items) {
      if (stuck) {
        // Fliehkraft: Wäsche klebt an der Trommelwand und dreht mit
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
        // Drei Mitnehmer heben die Wäsche an und lassen sie oben fallen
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
        // Beim Schleudern verteilt sich die Wäsche nach und nach rundherum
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
    if (bubbles.length > 90) return;
    bubbles.push({ x, y, r: (0.02 + Math.random() * 0.055) * boost, v: 0.15 + Math.random() * 0.4, life: 1 + Math.random() * 1.5 });
  }

  function movePieces(dt, waterY) {
    if (state.foam > 0.05 && state.water > 0.02 && Math.random() < state.foam * (0.25 + Math.abs(omega) * 0.12)) {
      addBubble((Math.random() - 0.5) * 1.5, Math.min(0.85, waterY + Math.random() * 0.3));
    }
    for (const bubble of bubbles) {
      bubble.y -= bubble.v * dt;
      bubble.x += Math.sin(clock * 3 + bubble.r * 90) * dt * 0.08;
      bubble.life -= dt;
    }
    bubbles = bubbles.filter((b) => b.life > 0 && Math.hypot(b.x, b.y) < 0.98);

    // Beim Schleudern fliegt Wasser nach außen
    if (state.phase === 'spin' && state.water > 0.01 && items.length) {
      for (let i = 0; i < 2; i += 1) {
        const from = items[Math.floor(Math.random() * items.length)];
        const angle = Math.atan2(from.y, from.x);
        drops.push({ x: from.x, y: from.y, vx: Math.cos(angle) * 1.6, vy: Math.sin(angle) * 1.6, life: 0.35 });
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

  function displayNumber() {
    if (state.phase === 'spin' || state.phase === 'stop') return Math.round(state.rpm / 10) * 10;
    // Beim Waschen zählt die Anzeige die Sekunden herunter
    if (state.phase === 'wash') return Math.ceil((1 - state.washProgress) * PROGRAMS[state.program].washSeconds);
    if (state.phase === 'program') return PROGRAMS[state.program].maxRpm;
    return 0;
  }

  function drawBody() {
    const { x, y, bodyW, bodyH, panelH } = layout;
    ctx.fillStyle = '#475569';
    roundRect(ctx, x + bodyW * 0.08, y + bodyH - 6, bodyW * 0.14, 12, 5);
    ctx.fill();
    roundRect(ctx, x + bodyW * 0.78, y + bodyH - 6, bodyW * 0.14, 12, 5);
    ctx.fill();

    const shell = ctx.createLinearGradient(x, y, x + bodyW, y + bodyH);
    shell.addColorStop(0, '#ffffff');
    shell.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = shell;
    roundRect(ctx, x, y, bodyW, bodyH, bodyW * 0.07);
    ctx.fill();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + panelH);
    ctx.lineTo(x + bodyW, y + panelH);
    ctx.stroke();

    // Waschmittelfach in der Farbe des gewählten Mittels
    ctx.fillStyle = '#e2e8f0';
    roundRect(ctx, x + bodyW * 0.06, y + panelH * 0.24, bodyW * 0.27, panelH * 0.52, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = detergentById[state.detergent]?.color || '#94a3b8';
    roundRect(ctx, x + bodyW * 0.11, y + panelH * 0.56, bodyW * 0.17, panelH * 0.09, 3);
    ctx.fill();

    // Drehknopf
    const kx = x + bodyW * 0.45;
    const ky = y + panelH * 0.5;
    const kr = panelH * 0.3;
    circle(ctx, kx, ky, kr, '#94a3b8');
    circle(ctx, kx, ky, kr * 0.78, '#f8fafc');
    const turn = { sanft: -1, normal: 0, turbo: 1 }[state.program] - Math.PI / 2;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.lineTo(kx + Math.cos(turn) * kr * 0.72, ky + Math.sin(turn) * kr * 0.72);
    ctx.stroke();

    // Leuchtanzeige mit Drehzahl
    const lx = x + bodyW * 0.57;
    const ly = y + panelH * 0.18;
    const lw = bodyW * 0.37;
    const lh = panelH * 0.64;
    ctx.fillStyle = '#0b1220';
    roundRect(ctx, lx, ly, lw, lh, 8);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.font = `bold ${Math.round(lh * 0.66)}px ui-monospace, monospace`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(displayNumber()), lx + lw * 0.8, ly + lh * 0.54);
    const running = ['wash', 'spin', 'stop'].includes(state.phase);
    circle(ctx, lx + lw * 0.9, ly + lh * 0.5, lh * 0.11, running && clock % 1 < 0.5 ? '#f87171' : state.phase === 'done' ? '#4ade80' : '#334155');
  }

  function drawDrum() {
    const { cx, cy, outer, r } = layout;
    const ring = ctx.createLinearGradient(cx - outer, cy - outer, cx + outer, cy + outer);
    ring.addColorStop(0, '#f8fafc');
    ring.addColorStop(0.5, '#64748b');
    ring.addColorStop(1, '#e2e8f0');
    circle(ctx, cx, cy, outer, ring);
    circle(ctx, cx, cy, r * 1.08, '#1e293b');

    ctx.save();
    circle(ctx, cx, cy, r);
    ctx.clip();
    const inner = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    inner.addColorStop(0, '#475569');
    inner.addColorStop(0.75, '#64748b');
    inner.addColorStop(1, '#334155');
    ctx.fillStyle = inner;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.translate(cx, cy);
    const blur = Math.min(1, Math.max(0, (Math.abs(omega) - 5) / 8));
    // Lochmuster der Trommel
    ctx.fillStyle = `rgba(15,23,42,${0.6 * (1 - blur * 0.6)})`;
    for (let ringIndex = 1; ringIndex <= 4; ringIndex += 1) {
      const count = ringIndex * 9;
      for (let i = 0; i < count; i += 1) {
        const a = drumAngle + (i / count) * TAU;
        circle(ctx, Math.cos(a) * r * ringIndex * 0.215, Math.sin(a) * r * ringIndex * 0.215, r * 0.022);
        ctx.fill();
      }
    }
    // Mitnehmer
    for (let k = 0; k < 3; k += 1) {
      ctx.save();
      ctx.rotate(drumAngle + (k * TAU) / 3);
      ctx.fillStyle = '#cbd5e1';
      roundRect(ctx, r * 0.82, -r * 0.075, r * 0.22, r * 0.15, r * 0.07);
      ctx.fill();
      ctx.restore();
    }

    for (const item of items) {
      if (state.phase === 'done') break;
      ctx.save();
      ctx.translate(item.x * r, item.y * r);
      ctx.rotate(item.rot);
      drawLaundry(ctx, item.kind, item.color, r * ITEM_RADIUS * 2.4);
      ctx.restore();
    }

    drawWater(r);

    ctx.fillStyle = 'rgba(224,242,254,0.95)';
    for (const drop of drops) {
      circle(ctx, drop.x * r, drop.y * r, r * 0.018);
      ctx.fill();
    }

    if (blur > 0) {
      ctx.lineWidth = r * 0.03;
      for (let i = 0; i < 7; i += 1) {
        ctx.strokeStyle = `rgba(255,255,255,${0.22 * blur})`;
        ctx.beginPath();
        const a = drumAngle * 2 + i * 1.7;
        ctx.arc(0, 0, r * (0.3 + i * 0.095), a, a + 1.2 * blur);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawWater(r) {
    const foamColor = detergentById[state.detergent]?.foam || '#f1f5f9';
    if (state.water > 0.005) {
      const level = (1 - state.water * 2) * r;
      const slosh = Math.min(0.09, Math.abs(omega) * 0.022) * r;
      const tilt = Math.max(-0.16, Math.min(0.16, omega * 0.05)) * r;
      ctx.fillStyle = 'rgba(56,189,248,0.48)';
      ctx.beginPath();
      ctx.moveTo(-r, r);
      for (let i = 0; i <= 20; i += 1) {
        const x = -r + (i / 10) * r;
        ctx.lineTo(x, level + Math.sin(i * 0.9 + clock * 5) * (r * 0.018 + slosh * 0.5) + (x / r) * tilt);
      }
      ctx.lineTo(r, r);
      ctx.closePath();
      ctx.fill();

      // Schaumkrone
      if (state.foam > 0.05) {
        ctx.fillStyle = foamColor;
        ctx.globalAlpha = 0.9;
        for (let i = 0; i <= 26; i += 1) {
          const x = -r + (i / 13) * r;
          const size = r * state.foam * (0.05 + 0.06 * Math.abs(Math.sin(i * 2.3 + clock * 1.4)));
          circle(ctx, x, level + (x / r) * tilt + Math.sin(i + clock * 4) * slosh * 0.4, size);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    for (const bubble of bubbles) {
      circle(ctx, bubble.x * r, bubble.y * r, bubble.r * r, foamColor);
      circle(ctx, (bubble.x - bubble.r * 0.3) * r, (bubble.y - bubble.r * 0.3) * r, bubble.r * r * 0.28, '#ffffff');
    }
  }

  function drawDoor() {
    const { cx, cy, outer, r } = layout;
    const amount = doorOpenAmount;
    const scale = 1 - amount * 0.8;
    const center = cx - outer + outer * scale - amount * outer * 0.2;
    ctx.save();
    ctx.translate(center, cy);
    ctx.scale(scale, 1);
    const chrome = ctx.createLinearGradient(-outer, -outer, outer, outer);
    chrome.addColorStop(0, '#ffffff');
    chrome.addColorStop(0.45, '#94a3b8');
    chrome.addColorStop(0.7, '#e2e8f0');
    chrome.addColorStop(1, '#64748b');
    ctx.lineWidth = outer - r * 0.98;
    ctx.strokeStyle = chrome;
    ctx.beginPath();
    ctx.arc(0, 0, (outer + r * 0.98) / 2, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(30,41,59,0.55)';
    for (const edge of [outer - 1.5, r * 0.98]) {
      ctx.beginPath();
      ctx.arc(0, 0, edge, 0, TAU);
      ctx.stroke();
    }
    circle(ctx, 0, 0, r * 0.98, amount > 0.02 ? 'rgba(186,230,253,0.45)' : 'rgba(186,230,253,0.07)');
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = r * 0.07;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, Math.PI * 1.08, Math.PI * 1.38);
    ctx.stroke();
    ctx.fillStyle = '#64748b';
    roundRect(ctx, outer * 0.88, -outer * 0.13, outer * 0.09, outer * 0.26, 4);
    ctx.fill();
    ctx.restore();

    if (state.phase === 'load' || state.phase === 'close') {
      const pulse = (Math.sin(clock * 4) + 1) / 2;
      ctx.strokeStyle = `rgba(250,204,21,${0.45 + pulse * 0.5})`;
      ctx.lineWidth = 4 + pulse * 3;
      ctx.beginPath();
      ctx.arc(cx, cy, outer + 6, 0, TAU);
      ctx.stroke();
    }
  }

  /** Fertig: die saubere Wäsche hängt draußen in der Sonne auf der Leine. */
  function drawGarden() {
    const { x, y, bodyW, bodyH } = layout;
    const appear = Math.min(1, (doneTime - 0.5) / 0.8);
    ctx.save();
    ctx.globalAlpha = appear;
    ctx.translate(0, (1 - appear) * 30);
    roundRect(ctx, x, y, bodyW, bodyH, bodyW * 0.07);
    ctx.clip();

    const sky = ctx.createLinearGradient(0, y, 0, y + bodyH);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, bodyW, bodyH);

    const sunX = x + bodyW * 0.84;
    const sunY = y + bodyH * 0.11;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * TAU + doneTime * 0.4;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(a) * bodyW * 0.09, sunY + Math.sin(a) * bodyW * 0.09);
      ctx.lineTo(sunX + Math.cos(a) * bodyW * 0.125, sunY + Math.sin(a) * bodyW * 0.125);
      ctx.stroke();
    }
    circle(ctx, sunX, sunY, bodyW * 0.07, '#facc15');

    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.moveTo(x, y + bodyH);
    ctx.lineTo(x, y + bodyH * 0.88);
    ctx.quadraticCurveTo(x + bodyW * 0.5, y + bodyH * 0.8, x + bodyW, y + bodyH * 0.89);
    ctx.lineTo(x + bodyW, y + bodyH);
    ctx.fill();

    const left = x + bodyW * 0.05;
    const right = x + bodyW * 0.95;
    ctx.fillStyle = '#a16207';
    ctx.fillRect(left - 5, y + bodyH * 0.22, 8, bodyH * 0.66);
    ctx.fillRect(right - 3, y + bodyH * 0.22, 8, bodyH * 0.66);

    // Zwei Leinen, damit die Stücke groß bleiben
    const rows = [state.loaded.slice(0, 3), state.loaded.slice(3)].filter((row) => row.length);
    const size = Math.min(bodyW * 0.25, bodyH * 0.23);
    rows.forEach((row, rowIndex) => {
      const top = y + bodyH * (0.25 + rowIndex * 0.33);
      const sag = 14;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.quadraticCurveTo((left + right) / 2, top + sag * 2, right, top);
      ctx.stroke();
      row.forEach((id, i) => {
        const item = itemById[id];
        const t = (i + 0.5) / row.length;
        const px = left + (right - left) * t;
        const py = top + 4 * t * (1 - t) * sag;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(doneTime * 2.4 + i + rowIndex * 2) * 0.12);
        ctx.translate(0, size * 0.52);
        drawLaundry(ctx, item.kind, item.color, size);
        ctx.restore();
        ctx.fillStyle = '#f97316';
        roundRect(ctx, px - 5, py - 10, 10, 22, 3);
        ctx.fill();
      });
    });

    ctx.font = `${Math.round(bodyW * 0.09)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 7; i += 1) {
      const phase = (doneTime * 0.8 + i * 0.37) % 1;
      ctx.globalAlpha = appear * Math.sin(phase * Math.PI);
      ctx.fillText('✨', x + bodyW * ((i * 0.151 + 0.08) % 1), y + bodyH * (0.2 + ((i * 0.29) % 0.65)));
    }
    ctx.restore();
  }

  function draw() {
    if (!layout) return;
    ctx.clearRect(0, 0, layout.width, layout.height);
    const force = state.phase === 'spin' || state.phase === 'stop' ? state.rpm / 1600 : 0;
    ctx.save();
    ctx.translate(Math.sin(clock * 71) * force * 3.5, Math.cos(clock * 57) * force * 2);
    drawBody();
    drawDrum();
    drawDoor();
    ctx.restore();
    if (state.phase === 'done' && doneTime > 0.5) drawGarden();
  }

  /* ---------- Ablauf ---------- */

  function frame(time) {
    if (!open) return;
    const dt = lastTime ? Math.min(0.033, (time - lastTime) / 1000) : 0.016;
    lastTime = time;
    clock += dt;

    const before = state.phase;
    state = tick(state, dt);
    if (state.phase !== before) {
      if (state.phase === 'done') sound.done();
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
      const value = state.phase === 'wash' ? state.washProgress : state.spinProgress;
      fill.style.width = `${(value * 100).toFixed(1)}%`;
    }
    raf = requestAnimationFrame(frame);
  }

  function updateMuteButton() {
    const muted = isMuted();
    muteBtn.textContent = muted ? '🔇' : '🔊';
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
    root.classList.remove('hidden');
    sound.resume();
    updateMuteButton();
    resize();
    dockKey = '';
    renderDock();
    history.pushState({ washGame: true }, '');
    start();
  }

  function closeGame({ fromHistory = false } = {}) {
    if (!open) return;
    open = false;
    cancelAnimationFrame(raf);
    sound.suspend();
    root.classList.add('hidden');
    root.querySelectorAll('.game-ghost').forEach((node) => node.remove());
    if (!fromHistory && history.state?.washGame) history.back();
    onClose?.();
  }

  closeBtn.addEventListener('click', () => closeGame());
  muteBtn.addEventListener('click', () => {
    onToggleMute();
    updateMuteButton();
  });
  drumBtn.addEventListener('click', () => {
    if (state.phase === 'close') {
      dispatch({ type: 'closeDoor' });
    } else if (state.phase === 'wash') {
      makeFoam();
    } else if (state.phase === 'load' || state.phase === 'detergent' || state.phase === 'program') {
      nudge();
    }
  });
  // Android-Zurück-Geste schließt das Spiel statt die App
  window.addEventListener('popstate', () => closeGame({ fromHistory: true }));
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
