// ============================================================
// THE BLACK FILE — Complete Horror Audio Engine v2
// Procedural Web Audio API — zero external files
// ============================================================

class HorrorAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneOscillators = [];
    this.heartbeatInterval = null;
    this.whisperIntervals = [];
    this.enabled = true;
    this.initialized = false;
    this.currentAmbience = null;
    this.reverbNode = null;
    this.longReverbNode = null;
    this.compressor = null;
    this.whisperGain = null;
  }

  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.75, this.ctx.currentTime + 2.5);

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 10;
      this.compressor.ratio.value = 5;
      this.compressor.attack.value = 0.002;
      this.compressor.release.value = 0.2;

      this.reverbNode = this._createReverb(3.5, 0.25);
      this.longReverbNode = this._createReverb(8.0, 0.15);

      // Whisper channel — separate gain so we can control independently
      this.whisperGain = this.ctx.createGain();
      this.whisperGain.gain.value = 0.0;
      this.whisperGain.connect(this.longReverbNode);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      this.initialized = true;
    } catch(e) {
      console.warn('Web Audio not available:', e);
      this.enabled = false;
    }
  }

  _createReverb(duration, decay) {
    const sr = this.ctx.sampleRate;
    const len = sr * duration;
    const buf = this.ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay * 7);
      }
    }
    const conv = this.ctx.createConvolver();
    conv.buffer = buf;
    conv.connect(this.masterGain);
    return conv;
  }

  _f(type, freq, Q = 1) {
    const f = this.ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = Q;
    return f;
  }

  // ── STOP ALL ─────────────────────────────────────────────
  stopAmbience() {
    this.droneOscillators.forEach(n => {
      if (n._interval) { clearInterval(n._interval); clearTimeout(n._interval); return; }
      try { n.gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1.8); } catch(e){}
      setTimeout(() => { try { n.osc.stop(); } catch(e){} }, 2200);
    });
    this.droneOscillators = [];
    this.stopWhispers();
    if (this.heartbeatInterval) { clearInterval(this.heartbeatInterval); this.heartbeatInterval = null; }
  }

  stopWhispers() {
    this.whisperIntervals.forEach(id => clearTimeout(id));
    this.whisperIntervals = [];
    if (this.whisperGain) {
      try { this.whisperGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1); } catch(e){}
    }
  }

  // ── DRONE BUILDER ────────────────────────────────────────
  _drone(freq, vol, detune = 0, wave = 'sawtooth', fadein = 3) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filt = this._f('lowpass', 280, 0.4);
    osc.type = wave; osc.frequency.value = freq; osc.detune.value = detune;
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + fadein);
    osc.connect(filt); filt.connect(gain);
    gain.connect(this.reverbNode); gain.connect(this.masterGain);
    osc.start();
    return { osc, gain };
  }

  // ── EERIE WHISPER SYSTEM ─────────────────────────────────
  // Synthesizes whispering from filtered noise + pitch modulation
  // Different whisper "phrases" have different rhythmic patterns
  _makeWhisperBurst(delayMs, durationMs, pitch = 180, vol = 0.04) {
    const id = setTimeout(() => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime;
      const dur = durationMs / 1000;

      // Noise source shaped like breath/voice
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, Math.floor(sr * dur), sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        // Noise envelope: attack, sustain, decay
        const env = Math.sin(Math.PI * i / d.length);
        d[i] = (Math.random() * 2 - 1) * env;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      // Band-pass shaped like a human voice formant
      const formant1 = this._f('bandpass', pitch, 12);
      const formant2 = this._f('bandpass', pitch * 2.7, 8);
      const formant3 = this._f('bandpass', pitch * 4.2, 6);

      // Subtle pitch wobble (LFO)
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 3 + Math.random() * 2;
      lfoGain.gain.value = pitch * 0.04;
      lfo.connect(lfoGain);

      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(vol, t + 0.05);
      gain.gain.setValueAtTime(vol, t + dur - 0.08);
      gain.gain.linearRampToValueAtTime(0, t + dur);

      // Mix formants
      src.connect(formant1); src.connect(formant2); src.connect(formant3);
      formant1.connect(gain); formant2.connect(gain); formant3.connect(gain);
      gain.connect(this.whisperGain);
      gain.connect(this.longReverbNode);

      lfo.start(t); lfo.stop(t + dur + 0.1);
      src.start(t); src.stop(t + dur + 0.05);
    }, delayMs);
    this.whisperIntervals.push(id);
    return id;
  }

  // Play a sequence of whisper syllables — sounds like actual words
  _whisperPhrase(startDelayMs, pattern, pitch, vol) {
    // pattern: array of [syllableDuration, pauseAfter]
    let t = startDelayMs;
    pattern.forEach(([dur, pause]) => {
      this._makeWhisperBurst(t, dur, pitch + Math.random() * 20 - 10, vol);
      t += dur + pause;
    });
  }

  startWhispers(type = 'default') {
    if (!this.enabled || !this.initialized) return;
    if (this.whisperGain) {
      this.whisperGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.whisperGain.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 2);
    }

    const scheduleWhispers = () => {
      if (!this.enabled || !this.initialized) return;

      switch(type) {
        case 'name': {
          // "your name... your name..."
          // 2 short bursts close together (2 syllables), then pause
          this._whisperPhrase(0, [[180,60],[220,0]], 165, 0.055);
          this._whisperPhrase(700, [[180,60],[220,0]], 168, 0.048);
          const next = 6000 + Math.random() * 8000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        case 'dont_look': {
          // "don't... look... behind... you"
          // 4 syllables, each separated
          this._whisperPhrase(0, [
            [200, 500],   // don't
            [160, 500],   // look
            [230, 400],   // be-
            [200, 400],   // hind
            [180, 0],     // you
          ], 155, 0.06);
          const next = 9000 + Math.random() * 10000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        case 'i_see_you': {
          // "i... see... you"
          this._whisperPhrase(0, [
            [130, 400],
            [140, 400],
            [180, 0],
          ], 140, 0.065);
          // Then immediately repeat closer/louder
          this._whisperPhrase(2200, [
            [130, 400],
            [140, 400],
            [180, 0],
          ], 145, 0.08);
          const next = 11000 + Math.random() * 9000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        case 'remember': {
          // "re... mem... ber"
          this._whisperPhrase(0, [
            [160, 300],
            [200, 200],
            [180, 0],
          ], 175, 0.05);
          const next = 7000 + Math.random() * 9000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        case 'help_me': {
          // "help... me..." — desperate, slightly faster
          this._whisperPhrase(0, [
            [180, 250],
            [220, 0],
          ], 200, 0.07);
          // Echo
          this._whisperPhrase(800, [
            [140, 200],
            [180, 0],
          ], 195, 0.04);
          const next = 8000 + Math.random() * 7000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        case 'its_reading': {
          // Layered unsettling — multiple voices at once
          this._whisperPhrase(0,    [[200,300],[250,200],[180,0]], 160, 0.05);
          this._whisperPhrase(150,  [[180,320],[220,200],[160,0]], 175, 0.04);
          this._whisperPhrase(300,  [[160,300],[200,200],[140,0]], 145, 0.035);
          const next = 12000 + Math.random() * 10000;
          const id = setTimeout(scheduleWhispers, next);
          this.whisperIntervals.push(id);
          break;
        }
        default: {
          // Random from pool
          const types = ['name','dont_look','remember','i_see_you'];
          const pick = types[Math.floor(Math.random() * types.length)];
          type = pick;
          scheduleWhispers();
        }
      }
    };

    // Initial delay before first whisper (give player a moment to settle)
    const initDelay = 4000 + Math.random() * 6000;
    const id = setTimeout(scheduleWhispers, initDelay);
    this.whisperIntervals.push(id);
  }

  // ── AMBIENCE ─────────────────────────────────────────────
  playAmbience(sceneType) {
    if (!this.enabled || !this.initialized) return;
    if (this.currentAmbience === sceneType) return;
    this.stopAmbience();
    this.currentAmbience = sceneType;

    const add = (freq, vol, det=0, wave='sawtooth', fi=3) => {
      this.droneOscillators.push(this._drone(freq, vol, det, wave, fi));
    };

    switch(sceneType) {

      case 'hospital_exterior': {
        add(28, 0.12, 0, 'sine'); add(30, 0.06, -8, 'triangle'); add(56, 0.04, 4, 'sine');
        // Wind
        const w = this.ctx.createOscillator(), wg = this.ctx.createGain(), wf = this._f('bandpass', 600, 8);
        w.type = 'sawtooth'; w.frequency.value = 180; wg.gain.value = 0.008;
        const wl = this.ctx.createOscillator(), wlg = this.ctx.createGain();
        wl.frequency.value = 0.12; wlg.gain.value = 90;
        wl.connect(wlg); wlg.connect(w.frequency);
        w.connect(wf); wf.connect(wg); wg.connect(this.masterGain);
        w.start(); wl.start();
        this.droneOscillators.push({ osc: w, gain: wg },{ osc: wl, gain: wlg });
        this.startWhispers('dont_look');
        break;
      }

      case 'lobby': case 'lobby_lit': {
        add(35, 0.08, 0, 'sine'); add(70, 0.03, -5, 'triangle');
        this._scheduleNoise(0.018, 2800, 12, 5000, 10000);
        this.startWhispers('name');
        break;
      }

      case 'booth': case 'guard': {
        add(50, 0.04, 0, 'sawtooth'); add(100, 0.02, 0, 'sawtooth'); add(38, 0.05, 0, 'sine');
        break;
      }

      case 'elevator': {
        add(60, 0.06, 0, 'sawtooth'); add(120, 0.03, 7, 'square'); add(40, 0.07, -3, 'sine');
        const c = this.ctx.createOscillator(), cg = this.ctx.createGain();
        c.type = 'triangle'; c.frequency.value = 340; cg.gain.value = 0.01;
        const cl = this.ctx.createOscillator(), clg = this.ctx.createGain();
        cl.frequency.value = 0.3; clg.gain.value = 60;
        cl.connect(clg); clg.connect(c.frequency);
        c.connect(cg); cg.connect(this.masterGain);
        c.start(); cl.start();
        this.droneOscillators.push({ osc:c, gain:cg },{ osc:cl, gain:clg });
        this.startWhispers('remember');
        break;
      }

      case 'staircase': {
        add(32, 0.09, 0, 'sine'); add(48, 0.04, -10, 'triangle');
        this._scheduleDrip(5500);
        this.startWhispers('dont_look');
        break;
      }

      case 'basement': {
        add(22, 0.14, 0, 'sine'); add(27, 0.08, 5, 'sine'); add(44, 0.04, -8, 'triangle');
        // Moan
        const m = this.ctx.createOscillator(), mg = this.ctx.createGain(), mf = this._f('bandpass', 220, 3);
        m.type = 'sawtooth'; m.frequency.value = 110; mg.gain.value = 0.02;
        const ml = this.ctx.createOscillator(), mlg = this.ctx.createGain();
        ml.frequency.value = 0.07; mlg.gain.value = 18;
        ml.connect(mlg); mlg.connect(m.frequency);
        m.connect(mf); mf.connect(mg); mg.connect(this.reverbNode);
        m.start(); ml.start();
        this.droneOscillators.push({ osc:m, gain:mg },{ osc:ml, gain:mlg });
        this._scheduleDrip(4000);
        this.startWhispers('help_me');
        break;
      }

      case 'corridor': case 'corridor_patients': {
        add(30, 0.07, 0, 'sine'); add(61, 0.03, -6, 'triangle');
        this._scheduleDistantFootsteps(5000);
        this.startWhispers('name');
        break;
      }

      case 'dark_corridor': {
        add(25, 0.10, 0, 'sine'); add(50, 0.05, 3, 'sine');
        this._startHeartbeat(68);
        this.startWhispers('i_see_you');
        break;
      }

      case 'nurse': case 'nurse_scared': {
        add(55, 0.05, 0, 'sawtooth'); add(440, 0.006, 2, 'sine'); add(28, 0.08, 0, 'sine');
        this.startWhispers('remember');
        break;
      }

      case 'mirror_room': {
        [55, 55.2, 110, 110.3, 220, 219.8].forEach((f,i) => add(f, 0.03, 0, i%2===0?'sine':'triangle'));
        this.startWhispers('i_see_you');
        break;
      }

      case 'chapel': {
        [55, 110, 165, 220].forEach((f,i) => add(f, 0.04-i*0.005, i%2===0?5:-5, 'sawtooth'));
        add(330, 0.012, 0, 'triangle');
        this.startWhispers('remember');
        break;
      }

      case 'operating_theatre': {
        add(38, 0.06, 0, 'sine'); add(520, 0.005, 0, 'sine'); add(42, 0.08, -4, 'triangle');
        this.startWhispers('dont_look');
        break;
      }

      case 'records_room': {
        add(33, 0.06, 0, 'sine'); add(66, 0.03, -5, 'triangle');
        this._scheduleNoise(0.015, 1800, 6, 5000, 12000);
        this.startWhispers('its_reading');
        break;
      }

      case 'cctv_room': {
        add(60, 0.04, 0, 'sawtooth');
        this._scheduleNoise(0.028, 3500, 10, 2000, 6000);
        this.startWhispers('i_see_you');
        break;
      }

      case 'ward': {
        add(28, 0.08, 0, 'sine'); add(42, 0.04, -8, 'triangle');
        // Synchronized breathing
        const br = this.ctx.createOscillator(), brg = this.ctx.createGain(), brf = this._f('bandpass', 350, 5);
        br.type = 'triangle'; br.frequency.value = 120; brg.gain.value = 0.022;
        const brl = this.ctx.createOscillator(), brlg = this.ctx.createGain();
        brl.frequency.value = 0.22; brlg.gain.value = 0.016;
        brl.connect(brlg); brlg.connect(brg.gain);
        br.connect(brf); brf.connect(brg); brg.connect(this.reverbNode);
        br.start(); brl.start();
        this.droneOscillators.push({ osc:br, gain:brg },{ osc:brl, gain:brlg });
        this.startWhispers('name');
        break;
      }

      case 'tv_screen': {
        add(35, 0.07, 0, 'sine');
        this._scheduleNoise(0.02, 4000, 8, 1500, 4000);
        this.startWhispers('its_reading');
        break;
      }

      case 'long_corridor': {
        add(24, 0.10, 0, 'sine'); add(36, 0.06, -7, 'sine');
        this._scheduleDistantFootsteps(7000);
        this.startWhispers('dont_look');
        break;
      }

      case 'shaking_corridor': {
        add(18, 0.15, 0, 'sine'); add(22, 0.12, 7, 'sine'); add(36, 0.08, -4, 'triangle');
        this._playRumble();
        this.startWhispers('help_me');
        break;
      }

      case 'archive': case 'archive_dark': {
        [55, 82.5, 110, 165, 220, 275].forEach((f,i) => add(f, 0.03-i*0.003, (i-3)*4, i%2===0?'sine':'triangle'));
        this._startHeartbeat(50);
        this.startWhispers('its_reading');
        break;
      }

      case 'archive_light': {
        add(55, 0.04, 0, 'sine'); add(110, 0.025, 4, 'triangle'); add(165, 0.015, -4, 'sine');
        this.startWhispers('remember');
        break;
      }

      case 'revelation': {
        add(20, 0.12, 0, 'sine'); add(25, 0.10, 8, 'sawtooth'); add(40, 0.07, -5, 'triangle'); add(80, 0.04, 3, 'sawtooth');
        this._playRumble();
        this.startWhispers('its_reading');
        break;
      }

      case 'iron_door': {
        add(30, 0.08, 0, 'sine'); add(45, 0.05, -6, 'sawtooth');
        this._scheduleMetal(7000);
        this.startWhispers('dont_look');
        break;
      }

      case 'pure_dark': {
        add(20, 0.06, 0, 'sine');
        this._startHeartbeat(54);
        this.startWhispers('i_see_you');
        break;
      }

      default: {
        add(30, 0.06, 0, 'sine'); add(60, 0.03, -5, 'triangle');
        break;
      }
    }
  }

  // ── JUMP SCARE AUDIO ─────────────────────────────────────
  // 3 layers: sub-bass impact + high screech + dissonant chord + noise burst
  // Designed to be genuinely startling
  playJumpScare() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;

    // 1. MASSIVE sub-bass THUD — physical impact feeling
    const thud = this.ctx.createOscillator();
    const thudGain = this.ctx.createGain();
    const thudDist = this.ctx.createWaveShaper();
    // Soft clipping for punch
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = (3 + 20) * x * 20 * (Math.PI / 180) / (Math.PI + 20 * Math.abs(x));
    }
    thudDist.curve = curve;
    thud.type = 'sine';
    thud.frequency.setValueAtTime(120, t);
    thud.frequency.exponentialRampToValueAtTime(18, t + 0.45);
    thudGain.gain.setValueAtTime(0.95, t);
    thudGain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
    thud.connect(thudDist); thudDist.connect(thudGain); thudGain.connect(this.masterGain);
    thud.start(t); thud.stop(t + 0.8);

    // 2. HIGH SCREECH — two dissonant pitches (tritone)
    [[2800, 3960], [1400, 1980]].forEach(([f1, f2], layer) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const filt = this._f('bandpass', (f1+f2)/2, 5);
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f1, t + layer * 0.01);
      o.frequency.exponentialRampToValueAtTime(f2 * 0.15, t + 0.65);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.45 - layer * 0.1, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      o.connect(filt); filt.connect(g);
      g.connect(this.reverbNode); g.connect(this.masterGain);
      o.start(t + layer * 0.01); o.stop(t + 1.0);
    });

    // 3. NOISE BURST — fills all frequencies
    const noiseDur = 0.5;
    const nb = this.ctx.createBuffer(2, Math.floor(this.ctx.sampleRate * noiseDur), this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = nb.getChannelData(ch);
      for (let i = 0; i < d.length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i/d.length, 1.2) * (0.8 + Math.sin(i*0.01)*0.2);
      }
    }
    const ns = this.ctx.createBufferSource();
    ns.buffer = nb;
    const ng = this.ctx.createGain();
    const nf = this._f('highpass', 400, 0.5);
    ng.gain.value = 0.6;
    ns.connect(nf); nf.connect(ng); ng.connect(this.masterGain);
    ns.start(t + 0.005);

    // 4. AFTERSHOCK — second smaller impact 0.65s later
    const af = this.ctx.createOscillator();
    const afg = this.ctx.createGain();
    af.type = 'sine';
    af.frequency.setValueAtTime(80, t + 0.65);
    af.frequency.exponentialRampToValueAtTime(22, t + 1.1);
    afg.gain.setValueAtTime(0, t + 0.65);
    afg.gain.linearRampToValueAtTime(0.45, t + 0.66);
    afg.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    af.connect(afg); afg.connect(this.masterGain);
    af.start(t + 0.65); af.stop(t + 1.3);

    // 5. WHISPER right after — "don't look" as scare settles
    setTimeout(() => {
      this._makeWhisperBurst(0, 280, 155, 0.12);
      this._makeWhisperBurst(400, 200, 158, 0.09);
      this._makeWhisperBurst(700, 160, 150, 0.07);
    }, 1200);
  }

  // ── DEATH SFX ────────────────────────────────────────────
  playDeath() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(80, t); o.frequency.exponentialRampToValueAtTime(20, t+0.8);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t+1.2);
    o.connect(g); g.connect(this.masterGain); o.start(t); o.stop(t+1.5);
    const o2 = this.ctx.createOscillator(), g2 = this.ctx.createGain(), f2 = this._f('bandpass', 3200, 8);
    o2.type = 'sawtooth'; o2.frequency.setValueAtTime(3200, t); o2.frequency.exponentialRampToValueAtTime(200, t+0.6);
    g2.gain.setValueAtTime(0.0, t); g2.gain.linearRampToValueAtTime(0.14, t+0.04); g2.gain.exponentialRampToValueAtTime(0.001, t+0.9);
    o2.connect(f2); f2.connect(g2); g2.connect(this.reverbNode); o2.start(t); o2.stop(t+1.0);
    const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*0.3, this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i=0;i<nd.length;i++) nd[i]=(Math.random()*2-1)*Math.pow(1-i/nd.length,2);
    const ns = this.ctx.createBufferSource(); ns.buffer=nb;
    const ng = this.ctx.createGain(); ng.gain.value=0.3;
    ns.connect(ng); ng.connect(this.masterGain); ns.start(t+0.02);
  }

  playGoodEnding() {
    if (!this.enabled || !this.initialized) return;
    this.stopAmbience();
    const t = this.ctx.currentTime;
    [110, 165, 220, 330].forEach((f,i) => {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t+i*0.8); g.gain.linearRampToValueAtTime(0.06, t+i*0.8+1.5); g.gain.linearRampToValueAtTime(0, t+i*0.8+6);
      o.connect(g); g.connect(this.reverbNode); o.start(t+i*0.8); o.stop(t+i*0.8+7);
    });
    setTimeout(() => this.playAmbience('archive_light'), 3000);
  }

  playTransition() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*0.08, this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i=0;i<nd.length;i++) {
      nd[i]=(Math.random()*2-1)*(i<nd.length*0.3?i/(nd.length*0.3):Math.pow(1-(i-nd.length*0.3)/(nd.length*0.7),2))*0.15;
    }
    const ns = this.ctx.createBufferSource(); ns.buffer=nb;
    const g = this.ctx.createGain(); const f = this._f('highpass', 2000, 1);
    g.gain.value=0.5; ns.connect(f); f.connect(g); g.connect(this.masterGain); ns.start(t);
  }

  playPageTurn() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*0.12, this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i=0;i<nd.length;i++) nd[i]=(Math.random()*2-1)*Math.pow(1-i/nd.length,3)*0.25;
    const ns = this.ctx.createBufferSource(); ns.buffer=nb;
    const g = this.ctx.createGain(); const f = this._f('bandpass', 1200, 2);
    g.gain.value=0.4; ns.connect(f); f.connect(g); g.connect(this.masterGain); ns.start(t);
  }

  playItemPickup() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type='triangle'; o.frequency.setValueAtTime(600,t); o.frequency.exponentialRampToValueAtTime(400,t+0.15);
    g.gain.setValueAtTime(0.08,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.3);
    o.connect(g); g.connect(this.masterGain); o.start(t); o.stop(t+0.35);
  }

  playWarningReveal() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this._f('lowpass', 800, 2);
    o.type='sawtooth'; o.frequency.setValueAtTime(55,t); o.frequency.linearRampToValueAtTime(45,t+1.5);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.12,t+0.2); g.gain.linearRampToValueAtTime(0,t+2.0);
    o.connect(f); f.connect(g); g.connect(this.reverbNode); o.start(t); o.stop(t+2.5);
  }

  playSpeakerCrackle() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*0.4, this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i=0;i<nd.length;i++) {
      nd[i] = (Math.random()>0.97)?(Math.random()*2-1)*0.8*Math.pow(1-i/nd.length,0.5):0;
    }
    const ns = this.ctx.createBufferSource(); ns.buffer=nb;
    const f = this._f('bandpass', 1800, 4), g = this.ctx.createGain();
    g.gain.value=0.3; ns.connect(f); f.connect(g); g.connect(this.masterGain); ns.start(t);
  }

  playQuoteReveal() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type='sine'; o.frequency.value=80;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.04,t+0.5); g.gain.linearRampToValueAtTime(0,t+1.5);
    o.connect(g); g.connect(this.reverbNode); o.start(t); o.stop(t+2);
  }

  playEmphasisStinger() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this._f('lowpass', 400, 0.5);
    o.type='sine'; o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(30,t+2);
    g.gain.setValueAtTime(0.18,t); g.gain.exponentialRampToValueAtTime(0.001,t+2.5);
    o.connect(f); f.connect(g); g.connect(this.reverbNode); o.start(t); o.stop(t+3);
  }

  playPhoneRing() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    [0, 0.5, 1.0].forEach(d => {
      [480, 620].forEach(f => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type='sine'; o.frequency.value=f;
        g.gain.setValueAtTime(0,t+d); g.gain.linearRampToValueAtTime(0.12,t+d+0.05);
        g.gain.setValueAtTime(0.12,t+d+0.15); g.gain.linearRampToValueAtTime(0,t+d+0.20);
        o.connect(g); g.connect(this.masterGain); o.start(t+d); o.stop(t+d+0.25);
      });
    });
  }

  // ── HELPERS ──────────────────────────────────────────────
  _scheduleDrip(ms) {
    const drip = () => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this._f('bandpass', 1200, 8);
      o.type='sine'; o.frequency.setValueAtTime(1200,t); o.frequency.exponentialRampToValueAtTime(400,t+0.08);
      g.gain.setValueAtTime(0.05,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.2);
      o.connect(f); f.connect(g); g.connect(this.reverbNode); o.start(t); o.stop(t+0.3);
    };
    drip();
    const id = setInterval(() => { if (!this.droneOscillators.length) { clearInterval(id); return; } drip(); }, ms + Math.random()*ms*0.5);
    this.droneOscillators.push({ osc:{stop:()=>{}}, gain:{gain:{linearRampToValueAtTime:()=>{}}}, _interval:id });
  }

  _scheduleDistantFootsteps(ms) {
    const step = () => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this._f('lowpass', 200, 0.5);
      o.type='sine'; o.frequency.setValueAtTime(60,t); o.frequency.exponentialRampToValueAtTime(30,t+0.15);
      g.gain.setValueAtTime(0.08,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.3);
      o.connect(f); f.connect(g); g.connect(this.reverbNode); o.start(t); o.stop(t+0.4);
    };
    const id = setInterval(() => { if (!this.droneOscillators.length){clearInterval(id);return;} step(); setTimeout(step,600); }, ms+Math.random()*3000);
    this.droneOscillators.push({ osc:{stop:()=>{}}, gain:{gain:{linearRampToValueAtTime:()=>{}}}, _interval:id });
  }

  _scheduleMetal(ms) {
    const metal = () => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime;
      const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*0.5, this.ctx.sampleRate);
      const nd = nb.getChannelData(0);
      [440,660,880,1320].forEach(f => { const dec=0.3+Math.random()*0.4; for(let i=0;i<nd.length;i++) nd[i]+=Math.sin(2*Math.PI*f*i/this.ctx.sampleRate)*Math.pow(1-i/nd.length,dec)*0.02; });
      const ns = this.ctx.createBufferSource(); ns.buffer=nb;
      const g = this.ctx.createGain(); g.gain.value=0.25;
      ns.connect(g); g.connect(this.reverbNode); ns.start(t);
    };
    setTimeout(metal, ms); setTimeout(metal, ms+200);
  }

  _scheduleNoise(vol, ffreq, fQ, minD, maxD) {
    const burst = () => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime; const dur=0.05+Math.random()*0.1;
      const nb = this.ctx.createBuffer(1, this.ctx.sampleRate*dur, this.ctx.sampleRate);
      const nd = nb.getChannelData(0);
      for (let i=0;i<nd.length;i++) nd[i]=(Math.random()*2-1)*Math.pow(1-i/nd.length,2);
      const ns = this.ctx.createBufferSource(); ns.buffer=nb;
      const f = this._f('bandpass', ffreq, fQ), g = this.ctx.createGain(); g.gain.value=vol;
      ns.connect(f); f.connect(g); g.connect(this.masterGain); ns.start(t);
      const next = minD+Math.random()*(maxD-minD);
      const id = setTimeout(burst, next);
      this.droneOscillators.push({ osc:{stop:()=>clearTimeout(id)}, gain:{gain:{linearRampToValueAtTime:()=>{}}} });
    };
    const id = setTimeout(burst, minD+Math.random()*(maxD-minD));
    this.droneOscillators.push({ osc:{stop:()=>clearTimeout(id)}, gain:{gain:{linearRampToValueAtTime:()=>{}}} });
  }

  _playRumble() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const nb = this.ctx.createBuffer(2, this.ctx.sampleRate*2, this.ctx.sampleRate);
    for (let ch=0;ch<2;ch++) { const d=nb.getChannelData(ch); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*0.3*Math.sin(2*Math.PI*20*i/this.ctx.sampleRate); }
    const ns = this.ctx.createBufferSource(); ns.buffer=nb;
    const f = this._f('lowpass', 60, 0.5), g = this.ctx.createGain();
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.28,t+0.3); g.gain.linearRampToValueAtTime(0,t+2.5);
    ns.connect(f); f.connect(g); g.connect(this.masterGain); ns.start(t);
  }

  _startHeartbeat(bpm = 72) {
    if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
    const beat = () => {
      if (!this.enabled || !this.initialized) return;
      const t = this.ctx.currentTime;
      [[55,0.15,0,0.18],[45,0.10,0.18,0.32]].forEach(([freq,vol,start,stop]) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this._f('lowpass', 80, 0.5);
        o.type='sine'; o.frequency.setValueAtTime(freq,t+start); o.frequency.exponentialRampToValueAtTime(freq*0.5,t+stop);
        g.gain.setValueAtTime(0,t+start); g.gain.setValueAtTime(vol,t+start+0.005); g.gain.exponentialRampToValueAtTime(0.001,t+stop+0.05);
        o.connect(f); f.connect(g); g.connect(this.masterGain); o.start(t+start); o.stop(t+stop+0.1);
      });
    };
    beat();
    this.heartbeatInterval = setInterval(beat, (60/bpm)*1000);
  }


  // ── ATMOSPHERIC SCARE AUDIO ──────────────────────────────

  // BANG — sudden physical impact thud
  playBang() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Massive sub-bass thud
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const dist = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = (Math.PI + 100) * x / (Math.PI + 100 * Math.abs(x));
    }
    dist.curve = curve;
    o.type = 'sine';
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(15, t + 0.35);
    g.gain.setValueAtTime(1.0, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    o.connect(dist); dist.connect(g); g.connect(this.masterGain);
    o.start(t); o.stop(t + 0.6);
    // Short crack on top
    const nb = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.06), this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nd.length, 1.5);
    const ns = this.ctx.createBufferSource();
    ns.buffer = nb;
    const ng = this.ctx.createGain(); ng.gain.value = 0.7;
    const nf = this._f('highpass', 1200, 0.5);
    ns.connect(nf); nf.connect(ng); ng.connect(this.masterGain);
    ns.start(t);
    // Ringing after
    const ring = this.ctx.createOscillator();
    const rg = this.ctx.createGain();
    ring.type = 'sine'; ring.frequency.value = 1200;
    rg.gain.setValueAtTime(0.08, t + 0.05);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    ring.connect(rg); rg.connect(this.reverbNode);
    ring.start(t + 0.05); ring.stop(t + 1.0);
  }

  // SCREAM — distant human scream synthesized from filtered noise
  playScream() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Screaming is a narrow band of noise swept across formants
    const duration = 1.2;
    const nb = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * duration), this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    // Shape like a scream: builds up, peaks, trails off
    for (let i = 0; i < nd.length; i++) {
      const progress = i / nd.length;
      const env = progress < 0.1 ? progress / 0.1 : progress < 0.7 ? 1.0 : Math.pow(1 - (progress - 0.7) / 0.3, 2);
      nd[i] = (Math.random() * 2 - 1) * env;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = nb;
    // Formants that make it sound human/vocal
    const f1 = this._f('bandpass', 900, 18);
    const f2 = this._f('bandpass', 2200, 12);
    const f3 = this._f('bandpass', 3400, 8);
    // Sweep the pitch up like a real scream
    f1.frequency.setValueAtTime(600, t);
    f1.frequency.linearRampToValueAtTime(1400, t + 0.4);
    f1.frequency.linearRampToValueAtTime(900, t + duration);
    f2.frequency.setValueAtTime(1800, t);
    f2.frequency.linearRampToValueAtTime(3000, t + 0.4);
    f2.frequency.linearRampToValueAtTime(2200, t + duration);
    const g = this.ctx.createGain();
    g.gain.value = 0.45;
    src.connect(f1); src.connect(f2); src.connect(f3);
    f1.connect(g); f2.connect(g); f3.connect(g);
    g.connect(this.longReverbNode);
    g.connect(this.masterGain);
    src.start(t); src.stop(t + duration + 0.1);
    // Low rumble under it
    const lo = this.ctx.createOscillator();
    const lg = this.ctx.createGain();
    lo.type = 'sawtooth'; lo.frequency.value = 80;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(0.1, t + 0.1);
    lg.gain.linearRampToValueAtTime(0, t + duration);
    lo.connect(lg); lg.connect(this.masterGain);
    lo.start(t); lo.stop(t + duration);
  }

  // STATIC — TV static burst
  playStatic() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    const duration = 1.0;
    const nb = this.ctx.createBuffer(2, Math.floor(this.ctx.sampleRate * duration), this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const nd = nb.getChannelData(ch);
      for (let i = 0; i < nd.length; i++) {
        // Shaped envelope — burst in, hold, fade
        const progress = i / nd.length;
        const env = progress < 0.05 ? progress / 0.05 : progress < 0.8 ? 1.0 : Math.pow(1 - (progress - 0.8) / 0.2, 2);
        nd[i] = (Math.random() * 2 - 1) * env;
      }
    }
    const src = this.ctx.createBufferSource();
    src.buffer = nb;
    // Shaped to sound like TV static — all frequencies
    const g = this.ctx.createGain();
    g.gain.value = 0.5;
    // Brief LFO for the "tuning" feel
    const lfo = this.ctx.createOscillator();
    const lfog = this.ctx.createGain();
    lfo.frequency.value = 12; lfog.gain.value = 0.15;
    lfo.connect(lfog); lfog.connect(g.gain);
    src.connect(g); g.connect(this.masterGain);
    lfo.start(t); lfo.stop(t + duration + 0.1);
    src.start(t); src.stop(t + duration + 0.1);
  }

  // FLASH — camera flash click + electrical pop
  playFlash() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Sharp electrical click
    const nb = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.02), this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
    const src = this.ctx.createBufferSource();
    src.buffer = nb;
    const g = this.ctx.createGain(); g.gain.value = 0.9;
    const f = this._f('highpass', 3000, 0.5);
    src.connect(f); f.connect(g); g.connect(this.masterGain);
    src.start(t);
    // High-freq ringing after
    const ring = this.ctx.createOscillator();
    const rg = this.ctx.createGain();
    ring.type = 'sine'; ring.frequency.value = 8000;
    rg.gain.setValueAtTime(0.06, t + 0.02);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    ring.connect(rg); rg.connect(this.masterGain);
    ring.start(t + 0.02); ring.stop(t + 0.5);
  }

  // WHISPER STING — a single very close synthesized whisper
  playWhisperSting() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Two slow syllables right in your ear
    [0, 0.45].forEach((delay, i) => {
      const dur = 0.35;
      const nb = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
      const nd = nb.getChannelData(0);
      for (let j = 0; j < nd.length; j++) {
        const env = Math.sin(Math.PI * j / nd.length);
        nd[j] = (Math.random() * 2 - 1) * env;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = nb;
      const pitch = 160 + i * 15;
      const f1 = this._f('bandpass', pitch, 14);
      const f2 = this._f('bandpass', pitch * 2.5, 10);
      const g = this.ctx.createGain();
      g.gain.value = 0.22;
      src.connect(f1); src.connect(f2);
      f1.connect(g); f2.connect(g);
      g.connect(this.longReverbNode);
      src.start(t + delay); src.stop(t + delay + dur + 0.1);
    });
  }

  // GLITCH — digital corruption sound
  playGlitch() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Rapid pitch-hopping square wave
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this._f('bandpass', 800, 3);
    o.type = 'square';
    // Stutter through random pitches
    const pitches = [440, 880, 220, 1760, 110, 3520, 55, 440, 880, 1320];
    pitches.forEach((p, i) => {
      o.frequency.setValueAtTime(p, t + i * 0.06);
    });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.3, t + 0.02);
    g.gain.setValueAtTime(0.3, t + 0.5);
    g.gain.linearRampToValueAtTime(0, t + 0.65);
    o.connect(f); f.connect(g); g.connect(this.masterGain);
    o.start(t); o.stop(t + 0.7);
    // Noise burst layered
    const nb = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.6), this.ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) {
      const gate = Math.floor(i / (this.ctx.sampleRate * 0.05)) % 2;
      nd[i] = gate * (Math.random() * 2 - 1) * 0.4;
    }
    const ns = this.ctx.createBufferSource();
    ns.buffer = nb;
    const ng = this.ctx.createGain(); ng.gain.value = 0.25;
    const nf = this._f('highpass', 2000, 0.5);
    ns.connect(nf); nf.connect(ng); ng.connect(this.masterGain);
    ns.start(t);
  }

  // RED FLASH — deep blood tone
  playRedFlash() {
    if (!this.enabled || !this.initialized) return;
    const t = this.ctx.currentTime;
    // Very low ominous tone that surges up
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this._f('lowpass', 200, 0.5);
    o.type = 'sine'; o.frequency.value = 40;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.6, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    o.connect(f); f.connect(g); g.connect(this.masterGain);
    o.start(t); o.stop(t + 1.2);
    // Mid-range surge
    const o2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    o2.type = 'sawtooth'; o2.frequency.value = 55;
    o2.frequency.linearRampToValueAtTime(35, t + 0.8);
    g2.gain.setValueAtTime(0, t);
    g2.gain.linearRampToValueAtTime(0.2, t + 0.08);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
    o2.connect(g2); g2.connect(this.reverbNode);
    o2.start(t); o2.stop(t + 1.1);
  }

  setVolume(v) { if (!this.initialized) return; this.masterGain.gain.linearRampToValueAtTime(v, this.ctx.currentTime+0.5); }
  mute()   { this.setVolume(0); }
  unmute() { this.setVolume(0.75); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(()=>{}); }
}

export const audio = new HorrorAudio();
