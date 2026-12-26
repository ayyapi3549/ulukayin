'use strict';
/* ==================== SES: oyun sesleri canlı üretilir; ezgiler (assets/muz_*.mp3) gerçek çalgı kayıtlarıyla bu oyun için bestelendi ==================== */
/* savaşta art arda çalan sesler: perde ve güç her seferinde biraz oynar, hiçbir vuruş ötekinin aynısı olmaz */
const CESR = /^(hit|crit|swing|bow|cast|bolt|roll|hurt|mdie|hoof|adimb|wing)$/, CEKR = /^(boom|roar|turtle|howl)$/;
const Snd = {
  on: true, mus: .55, sfxv: .8, inten: 0, bi: 0,
  start() {
    if (this.c) { this.c.resume?.(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.c = new AC();
    const cp = c.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; this.out = c.createGain(); this.out.gain.value = this.on ? 1 : 0; this.out.connect(cp); cp.connect(c.destination);
    const n = c.sampleRate * 2.4 | 0, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / n, 3.2); } this.rv = c.createConvolver(); this.rv.buffer = b; const rg = c.createGain(); rg.gain.value = .5; this.rv.connect(rg); rg.connect(this.out);
    this.mg = c.createGain(); this.mg.gain.value = this.mus; this.mg.connect(this.out); this.ms = c.createGain(); this.ms.gain.value = .5; this.ms.connect(this.rv); this.mg.connect(this.ms); this.sg = c.createGain(); this.sg.gain.value = this.sfxv; this.sg.connect(this.out); this.ss = c.createGain(); this.ss.gain.value = .22; this.sg.connect(this.ss); this.ss.connect(this.rv);
    const nb = this.nb = c.createBuffer(1, c.sampleRate, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1;
    this.dk = c.createGain(); this.dk.connect(this.out); this.pk = {}; Muz.kur(c, this.dk);
    document.addEventListener('visibilitychange', () => { document.hidden ? c.suspend() : c.resume(); });
  },
  /** kükreme, patlama gibi anlarda müzik kısa süre geri çekilir ki ses duyulsun */
  cekil(s) { const g = this.dk?.gain, t = this.c?.currentTime; if (!g) return; g.cancelScheduledValues(t); g.setTargetAtTime(.6, t, .08); g.setTargetAtTime(1, t + s, 1.1); },
  mute(v) { this.on = !v; if (this.out) this.out.gain.setTargetAtTime(v ? 0 : 1, this.c.currentTime, .05); },
  vol(m, s) { this.mus = m; this.sfxv = s; if (this.c) { this.mg.gain.value = m; this.sg.gain.value = s; Muz.ses(); } },
  /* Karplus-Strong tel */
  pluck(f, bright = .5) { const k = Math.round(f * 10) + '|' + bright; if (this.pk[k]) return this.pk[k]; const c = this.c, sr = c.sampleRate, n = sr * 1.7 | 0, b = c.createBuffer(1, n, sr), d = b.getChannelData(0), N = Math.round(sr / f), q = new Float32Array(N); for (let i = 0; i < N; i++) q[i] = (rnd() * 2 - 1) * (i < N * .5 ? 1 : .55); for (let s = 0; s < 3 - bright * 2; s++) for (let i = 0; i < N; i++) q[i] = (q[i] + q[(i + 1) % N]) * .5; let j = 0; const dc = .9965; let mx = 1e-6; for (let i = 0; i < n; i++) { const a = q[j], s = j + 1 === N ? 0 : j + 1; d[i] = a; if (a > mx) mx = a; else if (-a > mx) mx = -a; q[j] = (a * .52 + q[s] * .48) * dc; j = s; } mx = 1 / mx; for (let i = 0; i < n; i++) d[i] *= i > n - 3000 ? mx * (n - i) / 3000 : mx; return this.pk[k] = b; },
  play(b, t, g, o = {}) { const c = this.c, s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = o.r || 1; const a = c.createGain(); a.gain.value = g; let x = s; if (o.f) { const f = c.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.value = o.f; f.Q.value = o.q || .7; x.connect(f); x = f; } x.connect(a); a.connect(o.to || this.mg); s.start(t); return s; },
  tone(f0, f1, t, dur, g, o = {}) { const c = this.c, s = c.createOscillator(), a = c.createGain(); s.type = o.ty || 'sine'; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + (o.at || .005)); a.gain.exponentialRampToValueAtTime(.0008, t + dur); let x = s; if (o.f) { const f = c.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.value = o.f; f.Q.value = o.q || 1; x.connect(f); x = f; } x.connect(a); a.connect(o.to || this.sg); s.start(t); s.stop(t + dur + .05); },
  nz(t, dur, g, f0, f1, o = {}) { const c = this.c, s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const f = c.createBiquadFilter(); f.type = o.ty || 'bandpass'; f.Q.value = o.q || 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); const a = c.createGain(); a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(g, t + (o.at || .008)); a.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(a); a.connect(o.to || this.sg); s.start(t, rnd() * .5); s.stop(t + dur + .05); },
  davul(t, g, low) { this.tone(low ? 118 : 165, low ? 44 : 70, t, .34, g, { to: this.mg }); this.nz(t, .05, g * .4, 900, 300, { to: this.mg }); }, tek(t, g) { this.nz(t, .06, g, 2900, 1900, { to: this.mg, q: 2 }); this.tone(520, 380, t, .05, g * .4, { to: this.mg }); },
  ney(f, t, d, g) { const c = this.c, o = c.createOscillator(), o2 = c.createOscillator(), a = c.createGain(), v = c.createOscillator(), vg = c.createGain(); o.type = 'sine'; o2.type = 'triangle'; o.frequency.setValueAtTime(f * .97, t); o.frequency.linearRampToValueAtTime(f, t + .09); o2.frequency.value = f * 2; v.frequency.value = 5.2; vg.gain.value = f * .007; v.connect(vg); vg.connect(o.frequency); a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(g, t + .12); a.gain.setValueAtTime(g, t + d * .7); a.gain.linearRampToValueAtTime(.0001, t + d); const g2 = c.createGain(); g2.gain.value = .12; o.connect(a); o2.connect(g2); g2.connect(a); a.connect(this.ms); a.connect(this.mg); for (const x of [o, o2, v]) { x.start(t); x.stop(t + d + .05); } this.nz(t, d, g * .35, f * 2, f * 2, { to: this.ms, q: 6, at: .1 }); },
  /* oyun sesleri */
  fx(n, k = 1) {
    if (!this.c || this.c.state !== 'running' || !this.on) return; const t = this.c.currentTime, L = this.last || (this.last = {}); if (t - (L[n] || 0) < .045) return; L[n] = t; if (CESR.test(n)) { k *= .82 + rnd() * .36; } const cs = CESR.test(n) ? 2 ** ((rnd() * 2.6 - 1.3) / 12) : 1; if (CEKR.test(n)) this.cekil(n === 'boom' ? .7 : 1.3); const T = (a, b, ...z) => this.tone(a * cs, b * cs, ...z), N = (t0, d, g, a, b, o) => this.nz(t0, d, g, a * cs, b * cs, o);
    if (typeof Tin === 'object' && (n = Tin.cal(n, k, t, cs)) === '') return;
    switch (n) {
      case 'bolum': T(98, 98, t, 2.6, .34 * k); T(147, 147, t + .05, 2.6, .2 * k); T(55, 41, t, .8, .7 * k); N(t, .5, .3 * k, 300, 80, { q: .7 }); [294, 440, 587].forEach((f, i) => T(f, f, t + .35 + i * .28, 1.6, .09 * k, { ty: 'triangle' })); break;
      case 'kamera': N(t, .05, .5 * k, 5200, 1800, { q: .8 }); T(1500, 700, t, .03, .12 * k, { ty: 'square' }); N(t + .085, .06, .42 * k, 4200, 1200, { q: .8 }); break;
      case 'kapi': N(t, 1.1, .26 * k, 260, 2600, { q: 1.4 }); [0, .16, .32, .5].forEach((d, i) => T([392, 523, 659, 880][i], [394, 525, 661, 882][i], t + d, .9, .07 * k, { ty: 'triangle' })); T(70, 120, t, 1, .3 * k); break; case 'gecit': N(t, .8, .4 * k, 3800, 180, { q: .8 }); T(660, 165, t, .7, .13 * k, { ty: 'triangle' }); T(90, 45, t, .6, .4 * k); break;
      case 'adimb': T(78, 30, t, .34, .5 * k); N(t, .22, .30 * k, 420, 70, { ty: 'lowpass' }); break;
      case 'swing': N(t, .16, .22 * k, 700, 2600, { q: 1.6 }); break; case 'hit': T(190, 60, t, .14, .4 * k); N(t, .09, .35 * k, 1700, 400); break; case 'crit': T(260, 50, t, .22, .55 * k); N(t, .16, .5 * k, 3600, 500); T(1900, 900, t, .1, .1, { ty: 'square' }); break;
      case 'bow': N(t, .1, .28 * k, 2400, 700, { q: 2 }); T(420, 180, t, .12, .16); break; case 'cast': T(320, 960, t, .26, .14 * k, { ty: 'triangle' }); N(t, .3, .1 * k, 900, 3600); break; case 'bolt': N(t, .35, .5 * k, 5200, 240); T(90, 40, t, .3, .4 * k); break; case 'heal': [0, .07, .14].forEach((d, i) => T(520 * [1, 1.25, 1.5][i], 530 * [1, 1.25, 1.5][i], t + d, .4, .13)); break;
      case 'roll': N(t, .22, .22, 420, 1300); break; case 'hurt': T(150, 70, t, .2, .4); N(t, .1, .3, 700, 260); break; case 'die': T(300, 55, t, .9, .4, { ty: 'sawtooth', f: 800 }); break; case 'mdie': T(170, 45, t, .32, .3 * k); N(t, .3, .16 * k, 900, 200); break;
      case 'lvl': [0, 4, 7, 12, 16].forEach((s, i) => { T(293.7 * 2 ** (s / 12), 293.7 * 2 ** (s / 12), t + i * .085, .7, .2, { ty: 'triangle' }); this.play(this.pluck(293.7 * 2 ** (s / 12), .8), t + i * .085, .4, { to: this.sg }); }); this.davul(t, .6, 1); this.davul(t + .34, .7, 1); break;
      case 'kalp': T(116, 58, t, .13, .42 * k, { ty: 'triangle' }); T(98, 50, t + .19, .15, .28 * k, { ty: 'triangle' }); break; case 'coin': T(1250, 1260, t, .08, .1, { ty: 'square', f: 4000 }); T(1870, 1880, t + .06, .16, .1, { ty: 'square', f: 4000 }); break; case 'loot': [0, .06, .12].forEach((d, i) => this.play(this.pluck([440, 587, 880][i], .9), t + d, .3, { to: this.sg })); break; case 'rare': [0, 5, 9, 12, 17].forEach((s, i) => this.play(this.pluck(349 * 2 ** (s / 12), .9), t + i * .07, .42, { to: this.sg })); T(700, 1400, t, .7, .08); break;
      case 'ui': this.play(this.pluck(587, .9), t, .16, { to: this.sg }); break; case 'open': this.play(this.pluck(293.7, .6), t, .24, { to: this.sg }); this.play(this.pluck(440, .8), t + .05, .2, { to: this.sg }); break;
      case 'anvil': T(2200, 2150, t, .5, .16, { ty: 'square', f: 5200, ft: 'bandpass', q: 4 }); T(3350, 3300, t, .7, .1); N(t, .05, .5, 5000, 2000); break; case 'fail': T(220, 90, t, .5, .32, { ty: 'sawtooth', f: 900 }); N(t, .4, .3, 1200, 200); break; case 'win': [0, 3, 7, 10, 12].forEach((s, i) => this.play(this.pluck(293.7 * 2 ** (s / 12), .9), t + .25 + i * .07, .4, { to: this.sg })); break;
      case 'fall': N(t, 1.7, .5 * k, 3000, 140, { at: 1.2 }); break; case 'boom': T(95, 26, t, 1.1, .9 * k); N(t, .9, .7 * k, 700, 70, { ty: 'lowpass' }); break; case 'roar': T(130, 58, t, 1.3, .6 * k, { ty: 'sawtooth', f: 620, q: 5, at: .18 }); T(97, 44, t, 1.4, .6 * k, { ty: 'sawtooth', f: 380, q: 4, at: .2 }); N(t, 1.1, .28 * k, 640, 260, { at: .15 }); break;
      case 'howl': T(300, 620, t, .5, .22, { at: .1 }); T(620, 400, t + .45, 1.1, .22, { at: .02 }); break; case 'horse': T(900, 420, t, .5, .13, { ty: 'sawtooth', f: 1900, ft: 'bandpass', q: 5 }); T(700, 1100, t + .1, .3, .08, { ty: 'sawtooth', f: 2200, ft: 'bandpass', q: 5 }); break; case 'wing': N(t, .28, .14 * k, 260, 700, { q: .8, at: .08 }); break; case 'hoof': T(130, 70, t, .06, .16 * k); N(t, .03, .12 * k, 1500, 700); break; case 'step': N(t, .05, .05 * k, 900, 400); break;
      case 'drum': this.davul(t, 1, 1); this.davul(t + .12, .5, 0); break; case 'quest': [0, 7, 12].forEach((s, i) => this.play(this.pluck(293.7 * 2 ** (s / 12), .8), t + i * .11, .42, { to: this.sg })); this.ney(587, t + .2, 1.1, .1); break; case 'turtle': T(52, 38, t, 4.2, .9, { ty: 'sawtooth', f: 210, at: 1.1 }); T(78, 60, t + .4, 3.8, .5, { ty: 'sawtooth', f: 330, at: 1 }); break; case 'egg': N(t, .1, .4, 2600, 1200); N(t + .28, .12, .5, 2600, 1000); break;
    }
  }
};

/* Ezgiler: her yörenin kendi parçası, savaşta aynı ölçüde giren davullar, bosslarda ayrı parça.
   Dosyanın başı ve sonu döngünün devamını taşır (PAY); o yüzden kodlayıcının eklediği boşluk dikişte duyulmaz. */
const MPAY = .15, MUZ = { // vuruş/dk, ölçüdeki vuruş, ölçü sayısı, davul döngüsü (ölçü)
  sehir: [84, 4, 26], bozkir: [104, 4, 32, 4], orman: [186, 9, 24, 4], vadi: [204, 10, 24, 4], buz: [68, 4, 20, 4], yeralti: [70, 4, 20, 4], savas: [138, 4, 40] };
/* her parçanın duyulan yüksekliği eşitlenir (ölçü: muzol.py); savaş ve zafer bölge ezgisinden gür çalmaz */
const MUZG = { sehir: .97, bozkir: .99, orman: 1, vadi: .95, buz: 1.1, yeralti: 1.08, savas: .86, zafer: .64 };
const MUZY = ['sehir', 'bozkir', 'orman', 'vadi', 'buz', 'yeralti'];
const Muz = {
  B: {}, su: null, sus: 0, bek: 0,
  boy(ad, v) { const m = MUZ[ad]; return Math.round((v ? m[3] : m[2]) * m[1] * 60 / m[0] * 44100) / 44100; },
  kur(c, out) { this.c = c; this.g = c.createGain(); this.g.gain.value = Snd.mus * 1.05; this.g.connect(out); this.tm = setInterval(() => this.adim(), 250); this.adim(); },
  ses() { this.g?.gain.setTargetAtTime(Snd.mus * 1.05, this.c.currentTime, .08); },
  /** 32 kHz'de açılır: telefonda bellek üçte bir azalır */
  ac(ad) {
    const B = this.B; if (B[ad]) { B[ad].z = Date.now(); return B[ad]; } const k = B[ad] = { z: Date.now() };
    k.s = fetch('assets/muz_' + ad + '.mp3').then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(a => { let o = this.c; try { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; o = new O(2, 32, 32000); } catch { } return new Promise((t, h) => { const s = o.decodeAudioData(a, t, h); s?.then?.(t, h); }); }).then(b => { k.b = b; }).catch(() => { k.h = 1; setTimeout(() => { if (B[ad] === k) delete B[ad]; }, 20000); }); return k;
  },
  /** çalan ve sıradaki dışında kalanlar bellekten çıkar */
  at() { const L = Object.keys(this.B).filter(k => !k.endsWith('_v') && this.B[k].b && k !== this.su?.ad && k !== this.is).sort((a, b) => this.B[a].z - this.B[b].z); while (L.length > 1) delete this.B[L.shift()]; for (const k of Object.keys(this.B)) if (k.endsWith('_v') && this.B[k].b && k !== this.su?.ad + '_v') delete this.B[k]; },
  hedef() {
    if (!G.started) return 'sehir'; const n = Date.now(); if (OTG.on) return 'sehir'; this.kv = this.kavga(); if (!this.kv) this.kz = 0; else { this.kz ||= n; if (this.sv > n) this.sv = Math.max(this.sv, n + 9000); else if (n - this.kz > 1200) this.sv = n + 14000; } if (this.sv > n) return 'savas';
    return Kule.on || ZIN.on || ADA.on ? 'yeralti' : MUZY[Snd.bi] || 'sehir';
  },
  /** savaş ezgisi yalnız gerçekten dövüşülen bossta çalar: yanından geçmek yetmez */
  kavga() { if (Arena.on) return true; const b = G.combat > 0 && G.bos(40); return !!b && (G.pl.target === b || b.mineF > 0); },
  cal(b, L, t, bas, to) { const s = this.c.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = MPAY; s.loopEnd = MPAY + L; s.connect(to); s.start(t, bas); return s; },
  basla(ad, b, gir) { const c = this.c, t = c.currentTime + .06, g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(MUZG[ad], t + gir); g.connect(this.g); this.su = { ad, g, t, L: this.boy(ad), s: this.cal(b, this.boy(ad), t, .25, g) }; },
  bitir(sn) { const u = this.su; if (!u) return; this.su = null; const t = this.c.currentTime; u.g.gain.cancelScheduledValues(t); u.g.gain.setTargetAtTime(0, t, sn / 3.5); for (const s of [u.s, u.v]) try { s?.stop(t + sn * 1.6); } catch { } setTimeout(() => u.g.disconnect(), sn * 1700 + 200); },
  adim() {
    const c = this.c; if (!c || c.state !== 'running') return; const ad = this.hedef(), u = this.su, t = c.currentTime; this.is = ad;
    if (!Snd.on || Snd.mus < .01) { if (u) this.bitir(.3); return; } if (this.sus > t) return;
    if (u?.ad !== ad) { if (this.dn > t && ad === this.dna) return; const k = this.ac(ad); if (!k.b) return; this.bitir(ad === 'savas' ? 2.6 : 3.4); this.basla(ad, k.b, ad === 'savas' ? 2.6 : u ? 3 : 4); this.dn = 0; this.at(); return; }
    /* iki tur çalan ezgi biraz susar, kulak dinlenir */
    if (ad !== 'savas' && t - u.t > u.L * 2 - 5 && !(Snd.inten > .1)) { this.bitir(5); this.dn = t + 22; this.dna = ad; return; }
    if (!MUZ[ad][3]) return; const I = clamp(Snd.inten / .5, 0, 1); if (!u.v && I > .06) { const k = this.ac(ad + '_v'); if (k.b) { const L = this.boy(ad, 1), z = t + .06, f = ((z - u.t) % L + L) % L; u.vg = c.createGain(); u.vg.gain.value = 0; u.vg.connect(u.g); let ba = .25 + f; if (ba >= MPAY + L) ba -= L; u.v = this.cal(k.b, L, z, ba, u.vg); } } if (u.vg) u.vg.gain.setTargetAtTime(I * .6, t, 1.1);
  },
  /** zafer ezgisi: parça kısılır, ardından kaldığı yerden sürer */
  zafer() { if (!this.c || this.c.state !== 'running' || !Snd.on) return; const k = this.ac('zafer'), f = () => { if (!k.b) return; const c = this.c, t = c.currentTime + .05, g = c.createGain(), s = c.createBufferSource(); s.buffer = k.b; g.gain.value = MUZG.zafer; s.connect(g); g.connect(this.g); s.start(t); this.sv = 0; this.bitir(.8); this.sus = t + 5.2; }; k.b ? f() : k.s.then(f); }
};
