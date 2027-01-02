/**
 * Geräusche der Waschmaschine, komplett mit WebAudio erzeugt.
 * Lautstärke ist begrenzt (Master 0,9 plus Kompressor als Begrenzer).
 */
const MASTER = 0.9;
const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

export function createWashSound() {
  let ctx = null;
  let master = null;
  let noise = null;
  let loops = null;
  let muted = false;
  let lastThud = 0;

  function setup() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (ctx || !AudioCtx) return;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : MASTER;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -16;
    limiter.ratio.value = 12;
    master.connect(limiter).connect(ctx.destination);

    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 4), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

    const noiseLoop = (type, frequency, q, offsetSec = 0) => {
      const source = ctx.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(filter).connect(gain).connect(master);
      source.start(0, offsetSec);
      return { filter, gain };
    };

    const motor = ctx.createOscillator();
    motor.type = 'sawtooth';
    motor.frequency.value = 60;
    const motorFilter = ctx.createBiquadFilter();
    motorFilter.type = 'lowpass';
    motorFilter.frequency.value = 420;
    const motorGain = ctx.createGain();
    motorGain.gain.value = 0;
    motor.connect(motorFilter).connect(motorGain).connect(master);
    motor.start();

    loops = {
      water: noiseLoop('bandpass', 1100, 0.8, 0),
      drain: noiseLoop('bandpass', 420, 6, 1.3),
      air: noiseLoop('lowpass', 700, 0.5, 2.6),
      motor: { osc: motor, filter: motorFilter, gain: motorGain },
    };
  }

  const set = (param, value, time = 0.12) => param.setTargetAtTime(value, ctx.currentTime, time);

  function silenceLoops(time = 0.04) {
    if (!ctx || !loops) return;
    set(loops.water.gain.gain, 0, time);
    set(loops.drain.gain.gain, 0, time);
    set(loops.air.gain.gain, 0, time);
    set(loops.motor.gain.gain, 0, time);
  }

  function tone(frequency, duration, { type = 'sine', volume = 0.18, delay = 0, to } = {}) {
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(master);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  function burst(frequency, duration, volume, type = 'lowpass') {
    if (!ctx) return;
    const start = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(gain).connect(master);
    source.start(start, Math.random());
    source.stop(start + duration + 0.02);
  }

  return {
    resume() {
      setup();
      ctx?.resume?.();
    },
    suspend() {
      silenceLoops(0.04);
      ctx?.suspend?.();
    },
    setMuted(value) {
      muted = Boolean(value);
      if (master) master.gain.value = muted ? 0 : MASTER;
      if (muted) silenceLoops(0.03);
    },
    plop: () => tone(420, 0.16, { to: 150, volume: 0.22 }),
    pop: () => tone(520, 0.07, { to: 1150, volume: 0.16 }),
    blip: () => tone(700, 0.08, { type: 'triangle', volume: 0.12 }),
    beep: (frequency) => tone(frequency, 0.22, { type: 'triangle', volume: 0.16 }),
    pour: () => burst(1600, 0.7, 0.14, 'bandpass'),
    spray: () => burst(1900, 0.35, 0.14, 'bandpass'),
    drawerClick() {
      burst(420, 0.09, 0.24);
      tone(1400, 0.03, { type: 'square', volume: 0.05, delay: 0.04 });
    },
    chime(index = 0) {
      const note = CHIME_NOTES[Math.abs(Math.floor(index)) % CHIME_NOTES.length];
      tone(note, 0.38, { type: 'sine', volume: 0.15 });
      tone(note * 2, 0.24, { type: 'triangle', volume: 0.05 });
    },
    door() {
      burst(260, 0.16, 0.5);
      tone(1800, 0.04, { type: 'square', volume: 0.05, delay: 0.14 });
    },
    done(theme = 'classic') {
      if (theme === 'steel') {
        [659.25, 783.99, 987.77, 1318.51].forEach((freq, i) => {
          tone(freq, 0.32, { type: 'sine', volume: 0.17, delay: i * 0.26 });
        });
      } else if (theme === 'mint') {
        [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((freq, i) => {
          tone(freq, i === 4 ? 0.55 : 0.2, { type: 'triangle', volume: 0.16, delay: i * 0.2 });
        });
      } else {
        [0, 0.45, 0.9].forEach((delay) => tone(988, 0.3, { type: 'triangle', volume: 0.18, delay }));
        tone(1319, 0.5, { type: 'triangle', volume: 0.16, delay: 1.35 });
      }
    },
    thud(strength, wet) {
      if (!ctx || ctx.currentTime - lastThud < 0.09) return;
      lastThud = ctx.currentTime;
      burst(wet ? 900 : 240, wet ? 0.18 : 0.12, 0.08 + strength * 0.18);
    },
    update(state, omega) {
      if (!ctx) return;
      const { water, drain, air, motor } = loops;
      const absOmega = Math.abs(omega);
      const washing = state.phase === 'wash';
      const rinsing = state.phase === 'rinse';
      const spinning = state.phase === 'spin' || state.phase === 'stop';
      const filling = washing && state.washProgress < 0.22;
      const rinseDraining = rinsing && state.rinseProgress < 0.30 && state.water > 0.05;
      const rinseFilling = rinsing && state.rinseProgress >= 0.30 && state.rinseProgress < 0.62;
      const manualSpin = state.doorOpen && absOmega > 0.35;

      const waterGain = filling || rinseFilling
        ? 0.16
        : washing || (rinsing && !rinseDraining)
          ? Math.min(0.09, absOmega * 0.03)
          : 0;
      set(water.gain.gain, waterGain);
      set(water.filter.frequency, filling || rinseFilling ? 1550 : 720 + Math.sin(ctx.currentTime * 6) * 280);

      set(drain.gain.gain, (spinning && state.water > 0.02) || rinseDraining ? 0.22 : 0);
      set(drain.filter.frequency, 380 + Math.sin(ctx.currentTime * 17) * 140, 0.02);

      const speed = spinning ? state.rpm / 1600 : 0;
      const airGain = manualSpin ? Math.min(0.11, absOmega * 0.015) : speed * speed * 0.3;
      set(air.gain.gain, airGain);
      set(air.filter.frequency, manualSpin ? 260 + absOmega * 45 : 500 + speed * 2200);

      const motorGain = spinning
        ? (state.rpm > 0 ? 0.025 + speed * 0.075 : 0)
        : (washing || rinsing) && absOmega > 0.4
          ? 0.035
          : 0;
      set(motor.gain.gain, motorGain);
      set(motor.osc.frequency, spinning ? 55 + speed * 260 : 52 + absOmega * 4);
      set(motor.filter.frequency, 300 + speed * 900);
    },
  };
}
