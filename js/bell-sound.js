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
  let view = 'inside';
  let weather = { rain: false, wind: false, hail: false, snow: false };
  let weatherLoopsReady = false;
  let rainGain = null;
  let rainFilter = null;
  let windGain = null;
  let hailGain = null;
  let hailLfoDepth = null;
  let weatherLoopTargets = { rain: 0, wind: 0, hail: 0 };
  let thunderCount = 0;
  let fxCount = 0;
  let lastCreak = 0;
  let activeVoices = [];
  let prunedCount = 0;
  let totalNodesStopped = 0;

  function getAcousticParams() {
    if (view === 'outside') {
      if (louversOpen) {
        return { freq: 2800, lGain: 0.84, dry: 0.34, wet: 0.66 };
      }
      return { freq: 1200, lGain: 0.62, dry: 0.30, wet: 0.64 };
    }
    if (louversOpen) {
      return { freq: 9500, lGain: 1.0, dry: 0.64, wet: 0.36 };
    }
    return { freq: 2100, lGain: 0.78, dry: 0.64, wet: 0.36 };
  }

  function setup() {
    const AudioCtx =
      options.AudioContextClass ||
      (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext));
    if (ctx || !AudioCtx) return;
    ctx = new AudioCtx();

    const ac = getAcousticParams();
    louverFilter = ctx.createBiquadFilter();
    louverFilter.type = 'lowpass';
    louverFilter.Q.value = 0.65;
    louverFilter.frequency.value = ac.freq;

    louverGain = ctx.createGain();
    louverGain.gain.value = ac.lGain;

    dryGain = ctx.createGain();
    dryGain.gain.value = ac.dry;

    wetGain = ctx.createGain();
    wetGain.gain.value = ac.wet;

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

    noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 4.0), ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

    ensureWeatherLoops();
    applyWeatherLoops();
  }

  function ensureWeatherLoops() {
    if (weatherLoopsReady || !ctx || !noiseBuffer || !master) return;
    weatherLoopsReady = true;

    const makeLoopSource = () => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      src.loop = true;
      return src;
    };

    // Regen-Loop
    const rainSrc = makeLoopSource();
    const rainBp = ctx.createBiquadFilter();
    rainBp.type = 'bandpass';
    rainBp.frequency.value = 1150;
    rainBp.Q.value = 0.6;
    rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = view === 'outside' ? 3200 : 1100;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0;
    rainSrc.connect(rainBp).connect(rainFilter).connect(rainGain).connect(master);
    rainSrc.start(0, 0);

    // Wind-/Sturm-Loop mit langsam wanderndem Heulen
    const windSrc = makeLoopSource();
    const windBp = ctx.createBiquadFilter();
    windBp.type = 'bandpass';
    windBp.frequency.value = 340;
    windBp.Q.value = 2.4;
    if (typeof ctx.createOscillator === 'function') {
      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.18;
      const windLfoDepth = ctx.createGain();
      windLfoDepth.gain.value = 140;
      windLfo.connect(windLfoDepth).connect(windBp.frequency);
      windLfo.start();
    }
    windGain = ctx.createGain();
    windGain.gain.value = 0;
    windSrc.connect(windBp).connect(windGain).connect(master);
    windSrc.start(0, 1.3);

    // Hagel-Prasseln (Modulation vor hailGain, damit hailGain=0 echte Stille garantiert)
    const hailSrc = makeLoopSource();
    const hailBp = ctx.createBiquadFilter();
    hailBp.type = 'bandpass';
    hailBp.frequency.value = 2400;
    hailBp.Q.value = 1.4;
    const hailModGain = ctx.createGain();
    hailModGain.gain.value = 1;
    hailGain = ctx.createGain();
    hailGain.gain.value = 0;
    if (typeof ctx.createOscillator === 'function') {
      const hailLfo = ctx.createOscillator();
      hailLfo.type = 'triangle';
      hailLfo.frequency.value = 14;
      hailLfoDepth = ctx.createGain();
      hailLfoDepth.gain.value = 0;
      hailLfo.connect(hailLfoDepth).connect(hailModGain.gain);
      hailLfo.start();
    }
    hailSrc.connect(hailBp).connect(hailModGain).connect(hailGain).connect(master);
    hailSrc.start(0, 2.7);
  }

  function applyWeatherLoops() {
    const out = view === 'outside';
    const openScale = louversOpen ? 1.0 : 0.65;
    const rainTarget = weather.rain ? (out ? 0.075 : 0.035 * openScale) : 0;
    const windTarget = weather.wind ? (out ? 0.065 : 0.025 * openScale) : 0;
    const hailTarget = weather.hail ? (out ? 0.045 : 0.020 * openScale) : 0;
    weatherLoopTargets = { rain: rainTarget, wind: windTarget, hail: hailTarget };

    if (!ctx || !weatherLoopsReady) return;
    const now = ctx.currentTime;
    rainGain?.gain?.setTargetAtTime(rainTarget, now, 0.25);
    windGain?.gain?.setTargetAtTime(windTarget, now, 0.25);
    hailGain?.gain?.setTargetAtTime(hailTarget, now, 0.22);
    hailLfoDepth?.gain?.setTargetAtTime(weather.hail ? 0.3 : 0, now, 0.15);
    rainFilter?.frequency?.setTargetAtTime(out ? 3200 : louversOpen ? 1400 : 880, now, 0.16);
  }

  function applyAcoustics() {
    if (!ctx || !louverFilter || !louverGain || !dryGain || !wetGain) return;
    const now = ctx.currentTime;
    const ac = getAcousticParams();
    const tc = view === 'inside' ? 0.08 : 0.09;
    louverFilter.frequency.setTargetAtTime(ac.freq, now, tc);
    louverGain.gain.setTargetAtTime(ac.lGain, now, tc);
    dryGain.gain.setTargetAtTime(ac.dry, now, tc);
    wetGain.gain.setTargetAtTime(ac.wet, now, tc);
    applyWeatherLoops();
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    if (ctx && master) {
      master.gain.setTargetAtTime(muted ? 0 : MASTER, ctx.currentTime, 0.025);
    }
  }

  function setLouvers(open) {
    const next = Boolean(open);
    if (next === louversOpen) return;
    louversOpen = next;
    applyAcoustics();
  }

  function setView(nextView) {
    const next = nextView === 'outside' ? 'outside' : 'inside';
    if (next === view) return;
    view = next;
    applyAcoustics();
  }

  function setWeather(nextWeather = {}) {
    weather = {
      rain: Boolean(nextWeather.rain),
      wind: Boolean(nextWeather.wind),
      hail: Boolean(nextWeather.hail),
      snow: Boolean(nextWeather.snow),
    };
    applyWeatherLoops();
  }

  function playThunder(intensity = 0.8, delay = 0.45) {
    if (muted || !ctx || !noiseBuffer || !master) return;
    const t0 = ctx.currentTime + Math.max(0, Number(delay) || 0);
    const scale = Math.max(0.25, Math.min(1.0, Number(intensity) || 0.8));
    const viewFactor = view === 'outside' ? 1.0 : 0.55;
    thunderCount += 1;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(185, t0);
    lp.frequency.exponentialRampToValueAtTime(55, t0 + 2.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22 * scale * viewFactor, t0 + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.8);
    src.connect(lp).connect(g).connect(master);
    src.start(t0);
    src.stop(t0 + 2.85);

    const rumble = ctx.createOscillator();
    rumble.type = 'sine';
    rumble.frequency.setValueAtTime(62, t0);
    rumble.frequency.exponentialRampToValueAtTime(34, t0 + 2.2);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.0001, t0);
    rg.gain.exponentialRampToValueAtTime(0.16 * scale * viewFactor, t0 + 0.10);
    rg.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.35);
    rumble.connect(rg).connect(master);
    rumble.start(t0);
    rumble.stop(t0 + 2.4);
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
    const strikeSoften = view === 'outside' ? 0.38 : 1.0;
    if (noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(ctx.sampleRate * 0.4, freq * (isHammer ? 4.4 : 3.6));
      bp.Q.value = isHammer ? 4.2 : 3.2;
      const ng = ctx.createGain();
      const burstDur = isHammer ? 0.028 : 0.042;
      const burstAmp = (isHammer ? 0.24 : 0.16) * Math.pow(s, 1.3) * strikeSoften;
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
    tg.gain.exponentialRampToValueAtTime((isHammer ? 0.20 : 0.26) * s * strikeSoften, now + 0.004);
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
      cg.gain.exponentialRampToValueAtTime(0.11 * s * strikeSoften, now + 0.002);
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
    if (muted || view === 'outside' || !ctx || !noiseBuffer || !master) return;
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
    if (muted || view === 'outside' || !ctx || !master) return;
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

  function playGust(strength = 0.8) {
    if (muted || !ctx || !noiseBuffer || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    const s = Math.max(0.3, Math.min(1.3, Number(strength) || 0.8));
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(220, now);
    bp.frequency.exponentialRampToValueAtTime(560, now + 0.18);
    bp.frequency.exponentialRampToValueAtTime(190, now + 0.56);
    bp.Q.value = 2.0;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11 * s, now + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);
    src.connect(bp).connect(g).connect(master);
    src.start(now);
    src.stop(now + 0.62);
  }

  function playHailBurst() {
    if (muted || !ctx || !noiseBuffer || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    for (let i = 0; i < 5; i += 1) {
      const t = now + i * 0.048;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1850 + i * 280, t);
      osc.frequency.exponentialRampToValueAtTime(920, t + 0.032);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.055, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 0.05);
    }
  }

  const RAINBOW_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];

  function playRainbowChime(stepIndex = 0) {
    if (muted || !ctx || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    const idx = Math.abs(Math.floor(Number(stepIndex) || 0)) % RAINBOW_SCALE.length;
    const freq = RAINBOW_SCALE[idx];
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const over = ctx.createOscillator();
    over.type = 'sine';
    over.frequency.setValueAtTime(freq * 2, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.exponentialRampToValueAtTime(0.032, now + 0.008);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(g).connect(master);
    over.connect(og).connect(master);
    osc.start(now);
    osc.stop(now + 0.68);
    over.start(now);
    over.stop(now + 0.38);
  }

  function playSnowSlide() {
    if (muted || !ctx || !noiseBuffer || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(950, now);
    bp.frequency.exponentialRampToValueAtTime(420, now + 0.34);
    bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.085, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    src.connect(bp).connect(g).connect(master);
    src.start(now);
    src.stop(now + 0.40);
  }

  function playSparkle() {
    if (muted || !ctx || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    for (const [freq, delay] of [[1046.5, 0], [1567.98, 0.065]]) {
      const t = now + delay;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.065, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 0.38);
    }
  }

  function playFirework() {
    if (muted || !ctx || !noiseBuffer || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    // Tiefer kurzer Knall (Bandpass-Rauschen)
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(120, now + 0.32);
    bp.Q.value = 0.85;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.18, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    src.connect(bp).connect(g).connect(master);
    src.start(now);
    src.stop(now + 0.46);

    // Kurzer Sub-Impuls
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(118, now);
    sub.frequency.exponentialRampToValueAtTime(42, now + 0.16);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.exponentialRampToValueAtTime(0.14, now + 0.006);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    sub.connect(sg).connect(master);
    sub.start(now);
    sub.stop(now + 0.24);

    // 4 feine Knister-Fuenkchen
    for (let i = 0; i < 4; i += 1) {
      const t = now + 0.05 + i * 0.065;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(2200 + i * 310, t);
      osc.frequency.exponentialRampToValueAtTime(1050, t + 0.036);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.0001, t);
      cg.gain.exponentialRampToValueAtTime(0.038, t + 0.004);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);
      osc.connect(cg).connect(master);
      osc.start(t);
      osc.stop(t + 0.055);
    }
  }

  function playPop() {
    if (muted || !ctx || !master) return;
    fxCount += 1;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.025);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.07);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.14, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.09);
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
      view,
      weatherLoops: { ...weatherLoopTargets },
      thunderCount,
      fxCount,
      filterFreq: louverFilter ? louverFilter.frequency.value : null,
      dryGain: dryGain ? Number(dryGain.gain.value.toFixed(3)) : null,
      wetGain: wetGain ? Number(wetGain.gain.value.toFixed(3)) : null,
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
    setView,
    setWeather,
    playThunder,
    playGust,
    playHailBurst,
    playRainbowChime,
    playSnowSlide,
    playSparkle,
    playFirework,
    playPop,
    playStrike,
    playSwitch,
    playRopePull,
    playCreak,
    getDebugMetrics,
  };
}
