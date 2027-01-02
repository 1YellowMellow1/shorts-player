/**
 * Prozedurale WebAudio-Engine für die Portalwaschanlage (0 Audiodateien, offline).
 * Master -> Innenraum-Tiefpass (12000 Hz außen <-> 1700 Hz innen) -> Kompressor -> Ausgang.
 * 6 überblendete Dauer-Loops (spray, foam, bristle, brushMotor, dryerNoise, dryerHum).
 * Strenger Mute-Fast-Path (keine Nodes bei Stummschaltung), echtes Stimmenlimit & Cleanup.
 */

const MASTER_GAIN = 0.85;
const EXTERIOR_CUTOFF = 12000;
const INTERIOR_CUTOFF = 1700;
export const MAX_ONE_SHOTS = 12;

export function createCarwashSound({ AudioContextClass = null } = {}) {
  let ctx = null;
  let master = null;
  let interiorFilter = null;
  let noiseBuffer = null;
  let loops = null;
  let muted = false;
  let interior = false;
  let interiorCutoff = EXTERIOR_CUTOFF;
  let activeVoices = [];
  let stoppedOneShots = 0;

  function resolveAudioCtx() {
    if (AudioContextClass) return AudioContextClass;
    return globalThis.window?.AudioContext || globalThis.window?.webkitAudioContext || null;
  }

  function setup() {
    if (ctx) return true;
    const Ctor = resolveAudioCtx();
    if (!Ctor) return false;
    ctx = new Ctor();

    master = ctx.createGain();
    master.gain.value = muted ? 0 : MASTER_GAIN;

    interiorFilter = ctx.createBiquadFilter();
    interiorFilter.type = 'lowpass';
    interiorFilter.frequency.value = interior ? INTERIOR_CUTOFF : EXTERIOR_CUTOFF;
    interiorCutoff = interiorFilter.frequency.value;
    interiorFilter.Q.value = 0.7;

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -16;
    limiter.ratio.value = 12;

    master.connect(interiorFilter);
    interiorFilter.connect(limiter);
    limiter.connect(ctx.destination);

    const len = Math.max(1, Math.floor(ctx.sampleRate * 4));
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = noiseBuffer.getChannelData(0);
    for (let i = 0; i < ch.length; i += 1) {
      ch[i] = Math.random() * 2 - 1;
    }

    const createNoiseLoop = (type, freq, q, offsetSec = 0) => {
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      source.start(0, offsetSec);
      return { source, filter, gain };
    };

    const brushMotor = ctx.createOscillator();
    brushMotor.type = 'sawtooth';
    brushMotor.frequency.value = 78;
    const brushMotorFilter = ctx.createBiquadFilter();
    brushMotorFilter.type = 'lowpass';
    brushMotorFilter.frequency.value = 340;
    const brushMotorGain = ctx.createGain();
    brushMotorGain.gain.value = 0;
    brushMotor.connect(brushMotorFilter);
    brushMotorFilter.connect(brushMotorGain);
    brushMotorGain.connect(master);
    brushMotor.start();

    const dryerHum = ctx.createOscillator();
    dryerHum.type = 'triangle';
    dryerHum.frequency.value = 135;
    const dryerHumGain = ctx.createGain();
    dryerHumGain.gain.value = 0;
    dryerHum.connect(dryerHumGain);
    dryerHumGain.connect(master);
    dryerHum.start();

    loops = {
      spray: createNoiseLoop('bandpass', 2200, 0.9, 0),
      foam: createNoiseLoop('bandpass', 780, 1.2, 1.0),
      bristle: createNoiseLoop('bandpass', 520, 0.8, 2.0),
      brushMotor: { osc: brushMotor, filter: brushMotorFilter, gain: brushMotorGain },
      dryerNoise: createNoiseLoop('bandpass', 620, 0.6, 3.0),
      dryerHum: { osc: dryerHum, gain: dryerHumGain },
    };

    return true;
  }

  function setTarget(param, value, timeConstant = 0.12) {
    if (!ctx || !param) return;
    param.setTargetAtTime(value, ctx.currentTime, timeConstant);
  }

  function disconnectVoice(voice, stopNow = false) {
    if (!voice || voice.cleaned) return;
    voice.cleaned = true;
    if (stopNow) {
      try {
        voice.source.stop();
      } catch {
        // Stimme evtl. noch nicht gestartet oder bereits beendet
      }
      stoppedOneShots += 1;
    }
    for (const node of voice.nodes) {
      try {
        node.disconnect?.();
      } catch {
        // Bereits getrennt
      }
    }
  }

  function pruneVoices() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const keep = [];
    for (const v of activeVoices) {
      if (v.cleaned || v.endAt <= now) {
        disconnectVoice(v, false);
      } else {
        keep.push(v);
      }
    }
    activeVoices = keep;
  }

  function enforceVoiceCap() {
    pruneVoices();
    while (activeVoices.length >= MAX_ONE_SHOTS) {
      const oldest = activeVoices.shift();
      disconnectVoice(oldest, true);
    }
  }

  function registerVoice(source, nodes, endAt) {
    const voice = { source, nodes, endAt, cleaned: false };
    activeVoices.push(voice);
    source.onended = () => {
      disconnectVoice(voice, false);
      activeVoices = activeVoices.filter((v) => v !== voice);
    };
  }

  function tone(freq, duration, { type = 'sine', volume = 0.16, delay = 0, to = null } = {}) {
    if (muted || !setup() || !ctx) return;
    enforceVoiceCap();
    const start = ctx.currentTime + delay;
    const stopAt = start + duration + 0.04;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(master);
    registerVoice(osc, [osc, gain], stopAt);
    osc.start(start);
    osc.stop(stopAt);
  }

  function noiseBurst(freq, duration, volume, type = 'bandpass', q = 1.0, endFreq = null) {
    if (muted || !setup() || !ctx || !noiseBuffer) return;
    enforceVoiceCap();
    const start = ctx.currentTime;
    const stopAt = start + duration + 0.03;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, start);
    if (endFreq) filter.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0001, volume), start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    registerVoice(src, [src, filter, gain], stopAt);
    src.start(start, Math.random() * 0.5);
    src.stop(stopAt);
  }

  function silenceLoops(timeConstant = 0.08) {
    if (!loops || !ctx) return;
    setTarget(loops.spray.gain.gain, 0, timeConstant);
    setTarget(loops.foam.gain.gain, 0, timeConstant);
    setTarget(loops.bristle.gain.gain, 0, timeConstant);
    setTarget(loops.brushMotor.gain.gain, 0, timeConstant);
    setTarget(loops.dryerNoise.gain.gain, 0, timeConstant);
    setTarget(loops.dryerHum.gain.gain, 0, timeConstant);
  }

  return {
    resume() {
      if (muted) return;
      if (!setup()) return;
      ctx?.resume?.()?.catch?.(() => {});
    },

    suspend() {
      silenceLoops(0.04);
      ctx?.suspend?.()?.catch?.(() => {});
    },

    setMuted(value) {
      muted = Boolean(value);
      if (master) {
        master.gain.value = muted ? 0 : MASTER_GAIN;
      }
      if (muted) silenceLoops(0.03);
    },

    setInterior(value) {
      interior = Boolean(value);
      interiorCutoff = interior ? INTERIOR_CUTOFF : EXTERIOR_CUTOFF;
      if (interiorFilter && ctx) {
        interiorFilter.frequency.setTargetAtTime(interiorCutoff, ctx.currentTime, 0.14);
      }
    },

    update(state) {
      if (!state) return;
      const shouldBeInterior = state.view === 'inside';
      if (shouldBeInterior !== interior) {
        this.setInterior(shouldBeInterior);
      }
      if (!loops || !ctx || muted) {
        silenceLoops(0.08);
        return;
      }

      const tools = state.tools || {};
      const parked = state.carState === 'parked';
      const portalMoving = state.portalMoveDir !== 0 || Boolean(state.portalAutoSweep);

      const sprayAmt = parked ? (tools.water ? 0.14 : 0) + (tools.underbody ? 0.09 : 0) : 0;
      const foamAmt = parked && tools.foam ? 0.14 : 0;
      const bristleAmt = (tools.brush ? 0.095 : 0) + (tools.wheelBrush ? 0.06 : 0);
      const motorAmt =
        (tools.brush ? 0.055 : 0) + (tools.wheelBrush ? 0.04 : 0) + (portalMoving ? 0.025 : 0);
      const dryerAmt = tools.dryer ? 0.21 : 0;

      setTarget(loops.spray.gain.gain, sprayAmt, 0.10);
      setTarget(loops.spray.filter.frequency, tools.underbody && !tools.water ? 1650 : 2300, 0.12);

      setTarget(loops.foam.gain.gain, foamAmt, 0.12);
      setTarget(loops.foam.filter.frequency, 720 + Math.sin(state.time * 3.1) * 140, 0.15);

      setTarget(loops.bristle.gain.gain, bristleAmt, 0.10);
      setTarget(loops.brushMotor.gain.gain, motorAmt, 0.10);
      setTarget(
        loops.brushMotor.osc.frequency,
        tools.wheelBrush && !tools.brush ? 135 : tools.brush ? 92 : 68,
        0.12
      );

      setTarget(loops.dryerNoise.gain.gain, dryerAmt, 0.12);
      setTarget(loops.dryerNoise.filter.frequency, 960, 0.12);
      setTarget(loops.dryerHum.gain.gain, dryerAmt * 0.24, 0.12);
      setTarget(loops.dryerHum.osc.frequency, 155, 0.12);
    },

    stopAll() {
      silenceLoops(0.02);
      const pending = activeVoices;
      activeVoices = [];
      for (const voice of pending) {
        disconnectVoice(voice, true);
      }
    },

    horn(vehicle) {
      if (muted) return;
      const freqs = Array.isArray(vehicle?.hornFreqs) && vehicle.hornFreqs.length >= 2
        ? vehicle.hornFreqs
        : [440, 554];
      tone(freqs[0], 0.26, { type: 'sawtooth', volume: 0.09, delay: 0 });
      tone(freqs[1], 0.26, { type: 'triangle', volume: 0.12, delay: 0 });
      if (vehicle?.hasBeacon) {
        tone(587.33, 0.22, { type: 'triangle', volume: 0.11, delay: 0.30 });
        tone(440.0, 0.24, { type: 'triangle', volume: 0.11, delay: 0.54 });
      }
    },

    doorMove() {
      if (muted) return;
      noiseBurst(280, 0.34, 0.12, 'lowpass', 0.8, 180);
      tone(110, 0.28, { type: 'triangle', volume: 0.05, to: 145 });
    },

    trafficBeep(kind = 'green') {
      if (muted) return;
      if (kind === 'stop') {
        tone(440, 0.12, { type: 'triangle', volume: 0.11, delay: 0 });
        tone(349.23, 0.16, { type: 'triangle', volume: 0.11, delay: 0.14 });
      } else {
        tone(523.25, 0.12, { type: 'sine', volume: 0.10, delay: 0 });
        tone(783.99, 0.16, { type: 'sine', volume: 0.10, delay: 0.12 });
      }
    },

    bubblePop() {
      if (muted) return;
      tone(480, 0.08, { type: 'sine', volume: 0.15, to: 1220 });
    },

    wiperSwish() {
      if (muted) return;
      noiseBurst(900, 0.18, 0.09, 'bandpass', 1.4, 1500);
      noiseBurst(1400, 0.18, 0.08, 'bandpass', 1.4, 700);
    },

    buttonClick() {
      if (muted) return;
      tone(680, 0.065, { type: 'triangle', volume: 0.09, to: 760 });
    },

    done(hallTheme = 'day') {
      if (muted) return;
      if (hallTheme === 'warm') {
        [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((freq, i) => {
          tone(freq, i === 4 ? 0.5 : 0.18, { type: 'triangle', volume: 0.13, delay: i * 0.16 });
        });
      } else if (hallTheme === 'neon') {
        [587.33, 739.99, 880, 1174.66].forEach((freq, i) => {
          tone(freq, i === 3 ? 0.55 : 0.22, { type: 'sine', volume: 0.13, delay: i * 0.18 });
        });
      } else {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          tone(freq, i === 3 ? 0.52 : 0.2, { type: 'sine', volume: 0.13, delay: i * 0.17 });
        });
      }
    },

    getDebugState() {
      return {
        muted,
        interior,
        interiorCutoff,
        activeOneShots: activeVoices.length,
        maxOneShots: MAX_ONE_SHOTS,
        stoppedOneShots,
        hasContext: Boolean(ctx),
      };
    },
  };
}
