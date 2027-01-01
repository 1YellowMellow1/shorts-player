/**
 * Kirchenglocken-Audio-Engine (100 % WebAudio, offline, ohne Audiodateien).
 * Echte Bronze-Modal-Synthese (11 historische Teiltöne inkl. Guss-Schwebung),
 * physischer Klöppel-Anschlag, prozeduraler Stereo-Kirchturm-Faltungshall,
 * steuerbare Schallluken-Filterung und Gehörschutz-Limiter.
 */

const MASTER = 0.85;
const MAX_ACTIVE_VOICES = 10;
const IR_SECONDS = 2.8;

/**
 * Eigenmoden einer klassischen Moll-Oktav-Kirchenglocke:
 * [Frequenz-Verhältnis, Basis-Pegel, Auskling-Faktor]
 */
const BRONZE_MODES = [
  [0.5000, 0.40, 1.00], // Hum (langer warmer Unterton)
  [1.0000, 0.34, 0.76], // Prime (Grundton)
  [1.0018, 0.19, 0.72], // Prime-Doppelmode (leichte Guss-Schwebung)
  [1.1892, 0.28, 0.56], // Kleine Terz (typischer Kirchenglocken-Charakter)
  [1.1915, 0.16, 0.52], // Terz-Doppelmode (lebendiges Wogen)
  [1.4983, 0.17, 0.38], // Quinte
  [2.0000, 0.29, 0.30], // Nominal (strahlende Oberoktave)
  [2.5140, 0.11, 0.18], // Decime
  [2.9966, 0.09, 0.13], // Duodecime
  [4.0000, 0.065, 0.08], // Doppeloktave
  [5.3300, 0.038, 0.045], // Bronze-Schimmer
];

function createTowerImpulse(ctx, seconds = IR_SECONDS) {
  const rate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(rate * seconds));
  const buffer = ctx.createBuffer(2, length, rate);

  // Deterministischer PRNG für reproduzierbaren, weichen Raumklang
  let seed = 0x51a7b3c9;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const t = i / rate;
      const env = Math.pow(1 - t / seconds, 2.55) * Math.exp(-t * 1.15);
      const white = rand() * 2 - 1;
      // Zunehmende Höhenbedämpfung entlang der Hallfahne (warmer Steinraum)
      const alpha = 0.08 + 0.32 * (1 - t / seconds);
      lp += alpha * (white - lp);
      data[i] = lp * env * 0.42;
    }

    // Frühe Steinwand-Reflexionen (unkorreliert L/R für realistische Glockenstube)
    const reflections = ch === 0
      ? [[0.014, 0.36], [0.029, 0.25], [0.047, 0.18], [0.063, 0.12]]
      : [[0.018, 0.34], [0.034, 0.24], [0.052, 0.17], [0.068, 0.11]];
    for (const [delaySec, amp] of reflections) {
      const idx = Math.floor(delaySec * rate);
      if (idx >= 0 && idx < length) {
        data[idx] += amp;
        if (idx + 1 < length) data[idx + 1] -= amp * 0.35;
      }
    }
  }
  return buffer;
}

export function createBellSound(options = {}) {
  let ctx = null;
  let master = null;
  let louverFilter = null;
  let louverGain = null;
  let dryGain = null;
  let wetGain = null;
  let convolver = null;
  let analyser = null;
  let noiseBuffer = null;
  let muted = false;
  let louversOpen = true;
  let lastCreak = 0;
  let activeVoices = [];
  let prunedCount = 0;
  let totalNodesStopped = 0;

  function setup() {
    const AudioCtx =
      options.AudioContextClass ||
      (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext));
    if (ctx || !AudioCtx) return;
    ctx = new AudioCtx();

    louverFilter = ctx.createBiquadFilter();
    louverFilter.type = 'lowpass';
    louverFilter.Q.value = 0.65;
    louverFilter.frequency.value = louversOpen ? 9500 : 2100;

    louverGain = ctx.createGain();
    louverGain.gain.value = louversOpen ? 1.0 : 0.78;

    dryGain = ctx.createGain();
    dryGain.gain.value = 0.64;

    wetGain = ctx.createGain();
    wetGain.gain.value = 0.36;

    convolver = ctx.createConvolver();
    convolver.buffer = createTowerImpulse(ctx, IR_SECONDS);

    master = ctx.createGain();
    master.gain.value = muted ? 0 : MASTER;

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -14;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.18;

    analyser = ctx.createAnalyser();
    analyser.fftSize = 256;

    louverFilter.connect(louverGain);
    louverGain.connect(dryGain);
    louverGain.connect(convolver);
    convolver.connect(wetGain);
    dryGain.connect(master);
    wetGain.connect(master);
    master.connect(limiter);
    limiter.connect(analyser);
    analyser.connect(ctx.destination);

    noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.2), ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }

  function applyLouvers() {
    if (!ctx || !louverFilter || !louverGain) return;
    const now = ctx.currentTime;
    louverFilter.frequency.setTargetAtTime(louversOpen ? 9500 : 2100, now, 0.08);
    louverGain.gain.setTargetAtTime(louversOpen ? 1.0 : 0.78, now, 0.08);
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    if (ctx && master) {
      master.gain.setTargetAtTime(muted ? 0 : MASTER, ctx.currentTime, 0.025);
    }
  }

  function setLouvers(open) {
    louversOpen = Boolean(open);
    applyLouvers();
  }

  function resume() {
    setup();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function suspend() {
    if (!ctx) return;
    if (ctx.state === 'running') {
      ctx.suspend().catch(() => {});
    }
  }

  function disconnectVoice(voice) {
    try {
      voice.lfoDepth?.disconnect?.();
    } catch {
      // bereits getrennt
    }
    try {
      voice.gain?.disconnect?.();
    } catch {
      // bereits getrennt
    }
    if (voice.outNode && voice.outNode !== voice.gain) {
      try {
        voice.outNode.disconnect?.();
      } catch {
        // bereits getrennt
      }
    }
  }

  function pruneVoices(now) {
    const stillActive = [];
    for (const v of activeVoices) {
      if (v.endAt > now) {
        stillActive.push(v);
      } else {
        disconnectVoice(v);
      }
    }
    activeVoices = stillActive;

    while (activeVoices.length >= MAX_ACTIVE_VOICES) {
      const oldest = activeVoices.shift();
      if (!oldest || oldest.pruned) continue;
      oldest.pruned = true;
      prunedCount += 1;
      if (oldest.gain?.gain) {
        try {
          oldest.gain.gain.cancelScheduledValues(now);
          oldest.gain.gain.setValueAtTime(Math.max(0.0001, oldest.gain.gain.value || 0.0001), now);
          oldest.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        } catch {
          // Ignore already stopped gain param
        }
      }
      // LFO-Tiefe explizit auf 0 fahren, damit keine Geister-Stimme moduliert
      if (oldest.lfoDepth?.gain) {
        try {
          oldest.lfoDepth.gain.cancelScheduledValues(now);
          oldest.lfoDepth.gain.setTargetAtTime(0, now, 0.012);
        } catch {
          // Ignore already stopped LFO gain
        }
      }
      // Alle Quell-Oszillatoren & Noise-Sources sofort stoppen (echte CPU-Entlastung)
      for (const src of oldest.sources || []) {
        try {
          src.stop(now + 0.06);
          totalNodesStopped += 1;
        } catch {
          // Quelle evtl. bereits gestoppt
        }
      }
      oldest.endAt = now + 0.065;
      if (typeof setTimeout === 'function') {
        const timer = setTimeout(() => disconnectVoice(oldest), 80);
        if (typeof timer?.unref === 'function') timer.unref();
      } else {
        disconnectVoice(oldest);
      }
    }
  }

  function playStrike({ freq = 220, decay = 8.0, pan = 0, side = 1, strength = 0.8, isHammer = false } = {}) {
    if (muted || !ctx || !louverFilter) return;
    const now = ctx.currentTime;
    const s = Math.max(0.22, Math.min(1.0, Number(strength) || 0.7));
    pruneVoices(now);

    const sources = [];
    const voiceGain = ctx.createGain();
    const panVal = Math.max(-0.85, Math.min(0.85, pan + (side === -1 ? -0.06 : 0.06)));
    let outNode = voiceGain;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = panVal;
      voiceGain.connect(panner);
      outNode = panner;
    }
    outNode.connect(louverFilter);

    // Subtile Asymmetrie zwischen Vorwärts- und Rückwärtsschlag
    const sideGain = side === -1 ? 0.94 : 1.0;
    const sideBright = side === -1 ? 0.93 : 1.0;
    const baseLevel = (0.38 + 0.56 * Math.pow(s, 0.95)) * sideGain * 0.42;
    voiceGain.gain.setValueAtTime(baseLevel, now);

    // Dezentes Schwung-Wogen bei schwingender Glocke (kein mechanischer Loop)
    let lfoDepth = null;
    if (!isHammer && typeof ctx.createOscillator === 'function') {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 1.25 + (freq / 330) * 0.45;
      lfoDepth = ctx.createGain();
      lfoDepth.gain.value = baseLevel * 0.065 * s;
      lfo.connect(lfoDepth).connect(voiceGain.gain);
      lfo.start(now);
      lfo.stop(now + decay + 0.25);
      sources.push(lfo);
    }

    let maxEnd = now + 0.2;
    const brightScale = Math.pow(s, 1.85) * sideBright * (isHammer ? 1.22 : 1.0);
    const humScale = isHammer ? 0.80 : 1.0;

    // 9 verschiedene Bronze-Eigenmoden (+ 2 gedoppelte Schwebungs-Moden = 11 Oszillatoren)
    for (let i = 0; i < BRONZE_MODES.length; i += 1) {
      const [ratio, modeAmp, decayFactor] = BRONZE_MODES[i];
      const modeFreq = freq * ratio;
      if (modeFreq > ctx.sampleRate * 0.45) continue;

      const isHigh = ratio >= 2.0;
      const isHum = ratio < 0.7;
      const amp =
        modeAmp *
        (isHigh ? brightScale : Math.pow(s, 0.9)) *
        (isHum ? humScale : 1.0);
      if (amp < 0.002) continue;

      const modeDecay = Math.max(0.28, decay * decayFactor * (isHammer && isHum ? 0.85 : 1.0));
      const attack = isHigh ? 0.0025 : isHum ? 0.012 : 0.005;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(modeFreq * (isHammer ? 1.0005 : 1.0), now);
      if (isHigh) {
        osc.frequency.exponentialRampToValueAtTime(modeFreq, now + 0.045);
      }

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp, now + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, now + modeDecay);

      osc.connect(g).connect(voiceGain);
      osc.start(now);
      osc.stop(now + modeDecay + 0.05);
      sources.push(osc);
      if (now + modeDecay + 0.08 > maxEnd) maxEnd = now + modeDecay + 0.08;
    }

    // Physischer Klöppel-/Hammer-Anschlag: metallischer Burst + kurzer Klick
    if (noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(ctx.sampleRate * 0.4, freq * (isHammer ? 4.4 : 3.6));
      bp.Q.value = isHammer ? 4.2 : 3.2;
      const ng = ctx.createGain();
      const burstDur = isHammer ? 0.028 : 0.042;
      const burstAmp = (isHammer ? 0.24 : 0.16) * Math.pow(s, 1.3);
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.exponentialRampToValueAtTime(burstAmp, now + 0.003);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + burstDur);
      noise.connect(bp).connect(ng).connect(voiceGain);
      noise.start(now);
      noise.stop(now + burstDur + 0.02);
      sources.push(noise);
    }

    // Tiefer Eisen-Masse-Impuls („Thump“ des Klöppels)
    const thump = ctx.createOscillator();
    thump.type = 'sine';
    const thumpStart = isHammer ? 145 : 122;
    thump.frequency.setValueAtTime(thumpStart, now);
    thump.frequency.exponentialRampToValueAtTime(68, now + 0.068);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, now);
    tg.gain.exponentialRampToValueAtTime((isHammer ? 0.20 : 0.26) * s, now + 0.004);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    thump.connect(tg).connect(voiceGain);
    thump.start(now);
    thump.stop(now + 0.09);
    sources.push(thump);

    // Zusätzlicher kleiner Metall-Klick beim äußeren Uhrhammer
    if (isHammer) {
      const click = ctx.createOscillator();
      click.type = 'triangle';
      click.frequency.setValueAtTime(freq * 4.8, now);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.0001, now);
      cg.gain.exponentialRampToValueAtTime(0.11 * s, now + 0.002);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
      click.connect(cg).connect(voiceGain);
      click.start(now);
      click.stop(now + 0.03);
      sources.push(click);
    }

    activeVoices.push({ gain: voiceGain, lfoDepth, outNode, sources, endAt: maxEnd, pruned: false });
  }

  function playSwitch(on) {
    if (muted || !ctx || !master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(on ? 420 : 290, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 190 : 140, now + 0.045);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playRopePull() {
    if (muted || !ctx || !noiseBuffer || !master) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(640, now);
    bp.frequency.exponentialRampToValueAtTime(980, now + 0.07);
    bp.Q.value = 1.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.085, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    src.connect(bp).connect(g).connect(master);
    src.start(now);
    src.stop(now + 0.11);
  }

  function playCreak(intensity = 0.5) {
    if (muted || !ctx || !master) return;
    const now = ctx.currentTime;
    if (now - lastCreak < 0.45) return;
    lastCreak = now;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(118 + Math.random() * 18, now);
    osc.frequency.linearRampToValueAtTime(96 + Math.random() * 12, now + 0.11);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 260;
    bp.Q.value = 3.5;
    const g = ctx.createGain();
    const vol = 0.014 * Math.max(0.2, Math.min(1, intensity));
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(bp).connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function getDebugMetrics() {
    let rms = 0;
    let peak = 0;
    if (analyser) {
      const buf = new Float32Array(analyser.fftSize);
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i += 1) {
        const v = buf[i];
        sum += v * v;
        const a = Math.abs(v);
        if (a > peak) peak = a;
      }
      rms = Math.sqrt(sum / buf.length);
    }
    return {
      running: Boolean(ctx && ctx.state === 'running'),
      state: ctx ? ctx.state : 'uninitialized',
      muted,
      louversOpen,
      filterFreq: louverFilter ? louverFilter.frequency.value : null,
      convolverChannels: convolver?.buffer ? convolver.buffer.numberOfChannels : 0,
      convolverDuration: convolver?.buffer ? Number(convolver.buffer.duration.toFixed(2)) : 0,
      activeVoices: ctx ? activeVoices.filter((v) => v.endAt > ctx.currentTime).length : 0,
      prunedCount,
      totalNodesStopped,
      rms: Number(rms.toFixed(5)),
      peak: Number(peak.toFixed(5)),
    };
  }

  return {
    resume,
    suspend,
    setMuted,
    setLouvers,
    playStrike,
    playSwitch,
    playRopePull,
    playCreak,
    getDebugMetrics,
  };
}
