/**
 * Geräusche der Waschmaschine, komplett mit WebAudio erzeugt.
 * Lautstärke ist begrenzt (Master 0,9 plus Kompressor als Begrenzer).
 */
const MASTER = 0.9;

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

    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

    const noiseLoop = (type, frequency, q) => {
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
      source.start();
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
      water: noiseLoop('bandpass', 1100, 0.8),
      drain: noiseLoop('bandpass', 420, 6),
      air: noiseLoop('lowpass', 700, 0.5),
      motor: { osc: motor, filter: motorFilter, gain: motorGain },
    };
  }

  const set = (param, value, time = 0.12) => param.setTargetAtTime(value, ctx.currentTime, time);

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
      ctx?.suspend?.();
    },
    setMuted(value) {
      muted = Boolean(value);
      if (master) master.gain.value = muted ? 0 : MASTER;
    },
    plop: () => tone(420, 0.16, { to: 150, volume: 0.22 }),
    blip: () => tone(700, 0.08, { type: 'triangle', volume: 0.12 }),
    beep: (frequency) => tone(frequency, 0.22, { type: 'triangle', volume: 0.16 }),
    pour: () => burst(1600, 0.7, 0.14, 'bandpass'),
    door() {
      burst(260, 0.16, 0.5);
      tone(1800, 0.04, { type: 'square', volume: 0.05, delay: 0.14 });
    },
    done() {
      [0, 0.45, 0.9].forEach((delay) => tone(988, 0.3, { type: 'triangle', volume: 0.18, delay }));
      tone(1319, 0.5, { type: 'triangle', volume: 0.16, delay: 1.35 });
    },
    thud(strength, wet) {
      if (!ctx || ctx.currentTime - lastThud < 0.09) return;
      lastThud = ctx.currentTime;
      burst(wet ? 900 : 240, wet ? 0.18 : 0.12, 0.08 + strength * 0.18);
    },
    update(state, omega) {
      if (!ctx) return;
      const { water, drain, air, motor } = loops;
      const washing = state.phase === 'wash';
      const spinning = state.phase === 'spin' || state.phase === 'stop';
      const filling = washing && state.washProgress < 0.22;
      set(water.gain.gain, filling ? 0.16 : washing ? Math.min(0.09, Math.abs(omega) * 0.03) : 0);
      set(water.filter.frequency, filling ? 1500 : 700 + Math.sin(ctx.currentTime * 6) * 300);
      set(drain.gain.gain, spinning && state.water > 0.02 ? 0.22 : 0);
      set(drain.filter.frequency, 380 + Math.sin(ctx.currentTime * 17) * 140, 0.02);
      const speed = spinning ? state.rpm / 1600 : 0;
      set(air.gain.gain, speed * speed * 0.3);
      set(air.filter.frequency, 500 + speed * 2200);
      set(motor.gain.gain, spinning ? (state.rpm > 0 ? 0.025 + speed * 0.075 : 0) : washing && Math.abs(omega) > 0.4 ? 0.035 : 0);
      set(motor.osc.frequency, spinning ? 55 + speed * 260 : 52 + Math.abs(omega) * 4);
      set(motor.filter.frequency, 300 + speed * 900);
    },
  };
}
