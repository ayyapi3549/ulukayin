'use strict';
/* ==================== GÖRKEM: büyük beceri efektleri ve canlı savaş sesleri ==================== */
/* Efektler ayrı dosyadadır (assets/efekt.js, 00GameDevs VFX Library, MIT). Oyun açıldıktan sonra iner, yalnız kendi sınıfının
   efektleri hazırlanır; hazır olmayan ya da ayardan kapatılan yerde eski ışıklar çalışır. Vuruş anları ve çarpanlar değişmez. */
const Gork = {
  /** sınıf → efektler; [renk, kopya sayısı, seçenekler] */
  KN: {
    alp: { tas: ['#ffa040', 1, { quantity: 15 }], kesik: ['#ffb040', 1, { detail: 1 }], muhur: ['#6ae4ff', 1], zincir: ['#ffd166', 1, { quantity: 5 }] },
    yayci: { okyagmuru: ['', 1, { quantity: 70 }], diken: ['#8fe86a', 1, { quantity: 5 }], patlama: ['#ff7a2a', 1] },
    kam: { yildirim: ['#4a9aff', 2], sifa: ['#8fffb0', 1], gecit: ['#7ac8ff', 1], patlama: ['#ff7a2a', 1] },
    boru: { kivilcim: ['#4ab8ff', 2, { quantity: 14 }], kesik: ['#3aa8ff', 1, { detail: 1 }], ruzgar: ['#7fd0ff', 1], mizrak: ['', 1, { coreColor: '#ffffff', midColor: '#6ad0ff', outerColor: '#1a5cff' }] }
  },
  /** oyuna uymayan parçalar çıkar ya da boyanır: ışık (bütün malzemeleri baştan derletir), soluk taş, gri kaya, kapkara duman */
  ayikla(k, f) {
    const at = []; f.group.traverse(m => { if (m.isLight || /^relic-(triangle|descent)/.test(m.name)) at.push(m); if (k === 'tas' && m.name === 'utility-body') m.material.fragmentShader = m.material.fragmentShader.replace('color=mix(uColor*.13,vec3(.10,.12,.14),.65)*(.65+shade*.4)', 'color=vec3(.17,.115,.075)*(.35+light*1.15)*(.82+.36*rand(floor(vP.x*8.)+floor(vP.y*8.)*3.+floor(vP.z*8.)*7.))+uColor*.3*smoothstep(.2,-.05,vP.y)'); if (k === 'patlama' && m.name === 'fire-explosion-billowing-volume') m.material.fragmentShader = m.material.fragmentShader.replace('mix(vec3(.003,.0035,.005),vec3(.022,.023,.028),', 'mix(vec3(.06,.05,.045),vec3(.26,.225,.2),').replace('smoothstep(.45,2.10,uTime)*.95', 'smoothstep(.3,1.25,uTime)*1.1'); });
    for (const m of at) m.removeFromParent();
  },
  H: {}, sn: null, d: 0,
  /** ayar: açık mı (en düşük görüntüde hep kapalı) */
  get ac() { return Rn.qi > 0 && G.S?.opt?.gk !== 0; },
  /** paketi indir; bir kez */
  yukle() { return this.yk ||= new Promise((ok, no) => { if (window.EFK) return ok(); const s = document.createElement('script'); s.src = 'assets/efekt.js'; s.onload = () => window.EFK ? ok() : no(Error('efekt')); s.onerror = () => { this.yk = null; no(Error('efekt inmedi')); }; document.head.append(s); }); },
  var_(k) { return !!this.H[k]?.some(q => q.hz); },
  /** kendi sınıfının efektlerini sırayla kur, derlet, bir kez görünmeden çiz */
  async hazirla(c) {
    if (this.sn === c || this.is) return; this.is = 1; try {
      await this.yukle(); for (const k in this.H) if (!this.KN[c][k]) { for (const q of this.H[k]) if (!q.mk) q.fx.dispose?.(); delete this.H[k]; }
      for (const k in this.KN[c]) { if (this.H[k]) continue; const [r, n, o] = this.KN[c][k], L = []; for (let i = 0; i < n; i++) { await kareSon(); L.push(await this.kur(k, r, o)); } this.H[k] = L; }
      this.sn = c;
    } catch (e) { console.warn('gorkem', e.message); this.ht = (this.ht || 0) + 1; } this.is = 0;
  },
  async kur(k, r, o) {
    const q = { k, fx: EFK[k](Object.assign(r ? { color: r } : {}, o)), hz: 0, mk: 0 }, g = q.g = new THREE.Group(), T = new Set(); this.ayikla(k, q.fx); g.add(q.fx.group); q.fx.update(1 / 60, Rn.cam); g.position.set(G.pl.pos.x, G.pl.pos.y - 90, G.pl.pos.z); g.traverse(m => { if (m.isMesh || m.isPoints || m.isLine) { q.n = (q.n || 0) + 1; for (const M of [].concat(m.material)) for (const u of [...Object.values(M.uniforms || {}).map(u => u?.value), M.map, M.alphaMap]) if (u?.isTexture && !u.isRenderTargetTexture && u.image) T.add(u); } });
    Rn.scene.add(g); for (const t of T) await Yuk.doku(t); const bek = () => { let b = 0; g.traverse(m => { if (m.isMesh && !m.layers.mask) b++; }); return b || Derle.Y.some(y => y.o === g); };
    for (let i = 0; i < 1400 && (i < 4 || bek()); i++) await kareSon(); const F = []; g.traverse(m => { if (m.frustumCulled) { F.push(m); m.frustumCulled = false; } }); await kareSon(); await kareSon(); for (const m of F) m.frustumCulled = true; g.removeFromParent(); q.hz = 1; return q;
  },
  /** efekti oynat. s: boy, d: süre (sn), hz: hız, yon: dönüş, bas: baştan atlanan süre, iz: izlenecek kahraman, dur: sönmeye başladığı an, y: yükseklik, dik: arazi eğimine yatma */
  oyna(k, p, o = {}) {
    const q = this.H[k]?.find(q => q.hz && !q.mk) || this.H[k]?.filter(q => q.hz).sort((a, b) => b.t - a.t)[0]; if (!q) return null; if (q.mk) { const i = Fx.list.findIndex(e => e.m === q.g); if (i >= 0) Fx.list.splice(i, 1); q.g.removeFromParent(); }
    const f = q.fx, g = q.g, d = o.d || 1.5, hz = o.hz || 1, dur = o.dur ?? d - .35, y0 = o.y ?? .08; let st = 0; q.mk = 1; q.t = 0; f.reset?.(); if (o.c && f.setOptions) f.setOptions({ color: o.c }); g.scale.setScalar(o.s || 1); g.position.set(p.x, (o.iz ? p.y : walkH(p.x, p.z)) + y0, p.z);
    g.quaternion.identity(); if (!o.dik) { const h = 1.6, nx = clamp((walkH(p.x - h, p.z) - walkH(p.x + h, p.z)) / (2 * h), -.5, .5), nz = clamp((walkH(p.x, p.z - h) - walkH(p.x, p.z + h)) / (2 * h), -.5, .5); g.quaternion.setFromUnitVectors(_gy, _gn.set(nx, 1, nz).normalize()); } if (o.yon) g.quaternion.multiply(_gq.setFromAxisAngle(_gy, o.yon));
    for (let t = o.bas || 0; t > 0; t -= .1) f.update(Math.min(.1, t), Rn.cam); f.update(1 / 120, Rn.cam); if (o.vur) f.hit?.();
    Fx.add(g, d, (n, e, dt) => { q.t = e.t; if (o.iz) g.position.set(o.iz.pos.x, o.iz.pos.y + y0, o.iz.pos.z); f.update(dt * (typeof hz === 'function' ? hz(e.t) : hz), Rn.cam); if (e.t > dur) { if (!st) { st = 1; f.stop?.(); } const b = clamp((d - e.t) / (d - dur), 0, 1); if (!f.stop) { g.scale.setScalar((o.s || 1) * (.6 + .4 * b)); g.position.y -= dt * (1 - b) * 3; } } }).end = () => { q.mk = 0; }; return q;
  },
  /** oyun döngüsünden: sınıf değişince ya da ilk girişte, dövüş yokken hazırla */
  adim(dt) { if ((this.d += dt) < 1) return; this.d = 0; if (!G.started || !this.ac || this.is || this.sn === G.S.cls || (this.ht || 0) > 2 || G.combat > 0) return; if ((this.b = (this.b || 0) + 1) > 4) { this.b = 0; this.hazirla(G.S.cls); } }
};
const _gy = new THREE.Vector3(0, 1, 0), _gn = new THREE.Vector3(), _gq = new THREE.Quaternion();
{
  const eski = skillFx;
  skillFx = function (e, i, T, tg, dm) {
    const c = e.p.c, mz = takm(e) === 'mizrak', V = k => Gork.var_(k); if (e !== G.pl || e.far || !Gork.ac) return eski(e, i, T, tg, dm);
    const P = e.pos, C = CCOL[c], K = becl(c, mz)[i], a = Math.atan2(T.x - P.x, T.z - P.z), hit = (x, z, r, k, o) => dm && dm(x, z, r, k, o), at = (x, z, y = 0) => V3(x, walkH(x, z) + y, z), later = (t, f) => Fx.add(new THREE.Object3D(), t, null).end = f, on = (d, y = 1.1) => V3(e.pos.x + Math.sin(e.ry) * d, e.pos.y + y, e.pos.z + Math.cos(e.ry) * d), sk = (p, k) => Fx.shakeAt(p, k), A = Gork;
    /* kurt hâli: eski pençelerin üstüne şimşek */
    if (c === 'boru' && e.wolf) { eski(e, i, T, tg, dm); if (i === 0) later(.17, () => A.oyna('kivilcim', at(T.x, T.z), { s: 1.9, d: 1, y: .5 })); else if (i === 1) A.oyna('kesik', P, { s: .62, d: 1.05, hz: 2.1, iz: e, dik: 1 }); return; }
    if (c === 'alp' && i === 0 && !mz && V('tas')) {
      e.ry = a; e.play('a4', .8); Fx.serit(e, C, .5); later(.8 * strikeAt('alp', 'a4'), () => { const q = on(1.9, 0), Y = at(q.x, q.z), u = on(3, 0); Fx.slash(e.pos, e.ry, 4.4, C, 1.25, 1.2); Fx.slash(e.pos, e.ry, 3.8, '#ffe0a0', -.25, .9); Fx.yarik(Y, K.r + .8, C, 1.4); A.oyna('tas', u, { s: 2.1, d: 1.5, hz: 1.7, yon: e.ry - PI / 2 }); Fx.darbe(V3(q.x, q.y + 1.1, q.z), 2.1, '#ffd08a'); sk(e.pos, .45); Snd.fx('crit', .7); Snd.fx('yarma', .8); hit(q.x, q.z, K.r, K.k, { up: 5.4, kb: .8, fin: 1 }); });
    } else if (c === 'alp' && i === 1 && !mz && V('kesik')) {
      e.ry = a; e.play('spin', .75); A.oyna('kesik', P, { s: K.r / 8.2, d: 1.15, hz: 2, iz: e, dik: 1 }); Snd.fx('kasirga', .8); for (let k = 0; k < 3; k++) later(.12 + k * .2, () => { const s = k === 2; Fx.slash(e.pos, rnd() * 6, K.r, k % 2 ? '#ffe0a0' : C, 0, .55 + k * .35, 1); if (s) { Fx.ring(e.pos, K.r + 1, '#ffd08a', .5); sk(e.pos, .35); } Snd.fx('swing', 1.4); hit(e.pos.x, e.pos.z, K.r, K.k / 3, s ? { up: 6, kb: 1.1, fin: 1 } : { kb: -.35 }); });
    } else if (c === 'alp' && i === 2 && V('muhur')) {
      e.ry = a; e.play('roar', .7); A.oyna('muhur', P, { s: 1.5, d: 1.7, iz: e, dik: 1 }); Fx.ring(P, 4.4, '#58e8ff', .6); Fx.pillar(P, 1.5, 6, '#58e8ff', .9); Snd.fx('kalkan');
    } else if (c === 'alp' && i === 3 && V('zincir')) {
      eski(e, i, T, tg, dm); A.oyna('zincir', T, { s: K.r / 3, d: 1.75, hz: 1.7, dur: 1.25 }); Snd.fx('zincir', .7);
    } else if (c === 'yayci' && i === 1 && V('okyagmuru')) {
      e.ry = a; const s = V3(P.x + Math.sin(a) * .5, P.y + 1.35, P.z + Math.cos(a) * .5); e.play('shoot', .6); A.oyna('okyagmuru', T, { s: K.r / 4.4, d: 2.2, hz: t => t < 1.3 ? 1.75 : 1.2, bas: .1, dur: 1.75 }); later(.25, () => { Snd.fx('bow'); Fx.arrow(s, V3(P.x + Math.sin(a) * 2, P.y + 16, P.z + Math.cos(a) * 2), { c: C, s: 1.6 }); }); later(.45, () => Snd.fx('okyagmuru', .8)); for (let k = 0; k < 4; k++) later(.55 + k * .25, () => { sk(T, .16); Fx.ring(at(T.x + (rnd() - .5) * K.r, T.z + (rnd() - .5) * K.r), 1.6, C, .3); hit(T.x, T.z, K.r, K.k / 4); });
    } else if (c === 'yayci' && i === 2 && V('diken')) {
      e.ry = a; e.play('roll', .4); Fx.serit(e, C, .42, .1, 1.7, .4); Fx.muhur(P, K.r, '#8fe86a', 1.5); Fx.ring(P, K.r, '#8fe86a', .6); A.oyna('diken', P.clone(), { s: K.r / 1.7, d: 2.4, hz: 1.6, dur: 1.9 }); Snd.fx('roll'); Snd.fx('diken', .7); hit(P.x, P.z, K.r, K.k, { slow: 4 });
    } else if (c === 'yayci' && i === 3 && V('patlama')) {
      eski(e, i, T, tg, dm); const D = clamp(dist2(P.x, P.z, T.x, T.z), 3, 34); later(.35 + D / 36 * 1.25, () => { A.oyna('patlama', T, { s: 1.9, d: 1.7, hz: 1.5 }); Snd.fx('patlama', .8); sk(T, .5); });
    } else if (c === 'kam' && i === 0 && V('yildirim')) {
      eski(e, i, T, tg, dm); later(.16, () => { const q = tg?.alive ? tg.pos : T; A.oyna('yildirim', q, { s: 1.5, d: 1, hz: 1.2, dik: 1 }); });
    } else if (c === 'kam' && i === 1 && V('sifa')) {
      e.ry = a; e.play('cast', .6); A.oyna('sifa', P, { s: K.r / 2.2, d: 2, hz: 1.5, iz: e, dik: 1 }); Snd.fx('sifa', .8); for (let k = 0; k < 3; k++) later(.15 + k * .17, () => { Snd.fx('drum'); Fx.ring(e.pos, K.r * (.85 + k * .16), k % 2 ? '#d8ffe0' : '#8fffb0', .65); if (k === 2) Fx.darbe(V3(e.pos.x, e.pos.y + 1, e.pos.z), 2.4, '#d8ffe0', .35); sk(e.pos, .25); hit(e.pos.x, e.pos.z, K.r, K.k / 3, { kb: 1.6, up: k === 2 ? 5.6 : 0 }); }); Fx.burst(P, 18, '#8fffb0', { v: 3, g: -2, s: .3, life: 1.1 });
    } else if (c === 'kam' && i === 2 && V('gecit')) {
      e.ry = a; e.play('cast', .6); Snd.fx('howl', .5); Snd.fx('kapi', .8); Fx.muhur(P, 3.4, C, 1.8); A.oyna('gecit', V3(P.x - Math.sin(a) * 1.7, P.y, P.z - Math.cos(a) * 1.7), { s: 1.9, d: 2, hz: 1.6, yon: a - PI / 2, dik: 1 });
    } else if (c === 'kam' && i === 3 && V('patlama')) {
      eski(e, i, T, tg, dm); later(1.25, () => { A.oyna('patlama', T, { s: K.r / 3.4, d: 1.5, hz: 1.5 }); Snd.fx('patlama'); });
    } else if (c === 'boru' && i === 0 && V('kivilcim')) {
      eski(e, i, T, tg, dm); later(.17, () => A.oyna('kivilcim', at(T.x, T.z), { s: 1.6, d: .95, y: .5 }));
    } else if (c === 'boru' && i === 1 && V('kesik')) {
      e.ry = a; e.play('spin', .8); A.oyna('kesik', P, { s: K.r / 6.4, d: 1.1, hz: 2.1, iz: e, dik: 1 }); for (let k = 0; k < 7; k++) later(.05 + k * .1, () => { const s = k === 6, q = on(1.6 + rnd() * .8, .7 + rnd() * .8); if (s || k % 2 === 0) Fx.pence(q, s ? 2.1 : 1.2, C, k % 4 ? 1 : -1, rnd() * .6); if (s) { Fx.darbe(q, 2.2, C); Fx.ring(e.pos, K.r + .8, C, .45); } Snd.fx('swing'); hit(e.pos.x + Math.sin(e.ry), e.pos.z + Math.cos(e.ry), K.r, K.k / 7, s ? { up: 6, kb: 1, fin: 1 } : null); });
    } else if (c === 'boru' && i === 2 && V('ruzgar')) {
      eski(e, i, T, tg, dm); A.oyna('ruzgar', P, { s: 1.1, d: 1.15, dur: .75, iz: e, dik: 1 }); Snd.fx('kasirga', .5);
    } else if (c === 'boru' && i === 3 && V('mizrak')) {
      e.ry = a; Snd.fx('roar', .7); Snd.fx('howl'); Snd.fx('bolt'); A.oyna('mizrak', P, { s: K.r / 8.5, d: 1.45, bas: 2.45, hz: 1.35 }); Fx.pillar(P, 2.4, 12, C, 1.1); Fx.yarik(P, K.r, C, 1.5); Fx.darbe(V3(P.x, P.y + 1.4, P.z), 2.8, C, .45); sk(P, .6); hit(P.x, P.z, K.r, K.k, { kb: 1.6, up: 6, fin: 1 });
    } else eski(e, i, T, tg, dm);
  };
}
/* Savaş sesleri: tek dosyada kısa kayıtlar (assets/ses_savas.mp3, plinkfx, CC0). Dosya inmediyse ya da ayardan kapatıldıysa sesler eskisi gibi canlı üretilir. */
const Tin = {
  /** ad → [başlangıç, süre] listesi; efekt/ses_yap.py yazar */
  T: {swing: [[0.12, 0.308], [0.4876, 0.297], [0.8446, 0.311], [1.2155, 0.4], [1.6755, 0.4]], kilic: [[2.1355, 0.267], [2.4622, 0.264], [2.7864, 0.267], [3.1138, 0.267]], hancer: [[3.441, 0.176], [3.6772, 0.176], [3.9131, 0.176], [4.1496, 0.176]], ok: [[4.3854, 0.216], [4.6618, 0.205], [4.9263, 0.215]], vur: [[5.2014, 0.111], [5.3725, 0.116], [5.5489, 0.113]], crit: [[5.7219, 0.6], [6.3819, 0.6], [7.0419, 0.6]], bow: [[7.7019, 0.365], [8.1271, 0.379], [8.5657, 0.372]], cast: [[8.9973, 0.9], [9.9573, 0.9]], bolt: [[10.9173, 1.0], [11.9773, 1.0], [13.0373, 1.0]], heal: [[14.0973, 1.3]], roll: [[15.4573, 0.186], [15.7031, 0.196]], boom: [[15.9595, 1.7], [17.7195, 1.7]], coin: [[19.4795, 0.489], [20.0284, 0.556]], rare: [[20.6444, 1.223]], loot: [[21.9275, 0.141], [22.1285, 0.148]], equip: [[22.3368, 0.209], [22.6058, 0.208]], lvl: [[22.874, 1.21]], yarma: [[24.1439, 1.101]], kasirga: [[25.3045, 1.1]], kalkan: [[26.4645, 0.803]], zincir: [[27.3272, 1.262]], okyagmuru: [[28.6494, 1.356]], diken: [[30.0658, 0.9]], patlama: [[31.0258, 1.175], [32.2606, 1.183]], sifa: [[33.5034, 1.498]]},
  /** ses yüksekliği: eski sesle eşit duyulsun diye ölçülerek kondu */
  /* duyulan güç eski seslere göre ayarlandı (scripts: ses_olc) */ G: {swing: 0.1, kilic: 0.46, hancer: 0.4, ok: 0.27, vur: 0.48, crit: 0.76, bow: 0.22, cast: 0.28, bolt: 0.57, heal: 0.25, roll: 0.1, boom: 0.8, coin: 0.14, rare: 0.44, loot: 0.24, equip: 0.29, lvl: 0.47, yarma: 1.04, kasirga: 0.51, kalkan: 0.37, zincir: 0.49, okyagmuru: 0.36, diken: 0.48, patlama: 0.9, sifa: 0.39},
  /** yeni adların, kayıt yokken çalınacak eski karşılığı */
  E: { yarma: 'boom', kasirga: 'swing', kalkan: 'heal', zincir: 'anvil', okyagmuru: 'bow', diken: 'roll', patlama: 'boom', sifa: 'heal' }, b: null, kay: 0,
  get ac() { return G.S?.opt?.ss !== 0; },
  yukle() {
    if (this.is || this.b || !Snd.c) return; this.is = 1; let o = Snd.c; try { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; o = new O(1, 32, 32000); } catch { }
    fetch('assets/ses_savas.mp3').then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(a => new Promise((t, h) => { const s = o.decodeAudioData(a, t, h); s?.then?.(t, h); })).then(b => { /* kodlayıcının eklediği boşluk tarayıcıya göre değişir: baştaki tık yerini gösterir */ const d = b.getChannelData(0); let i = 0; const n = Math.min(d.length, b.sampleRate); while (i < n && Math.abs(d[i]) < .25) i++; if (i < n) { this.kay = i / b.sampleRate; this.b = b; } }).catch(() => { this.sn = Date.now(); }).then(() => { this.is = 0; });
  },
  /** çalabilirse '' döner; yoksa eski sesin adını */
  cal(n, k, t, r) {
    if (this.ac && !this.b && G.started && Date.now() - (this.sn || 0) > 20000) this.yukle(); let a = n; if (n === 'hit') a = { yayci: 'ok', kam: 'vur', boru: 'hancer' }[G.S?.cls] || 'kilic'; const L = this.T[a]; if (!L || !this.b || !this.ac) return this.E[n] || n;
    const [d, s] = L[Math.random() * L.length | 0], c = Snd.c, q = c.createBufferSource(), g = c.createGain(); q.buffer = this.b; q.playbackRate.value = r; g.gain.value = (this.G[a] ?? .4) * k; q.connect(g); g.connect(Snd.sg); q.start(t, Math.max(0, d + this.kay), s + .03); return '';
  }
};
Object.assign(ACT, { rgk(v) { G.S.opt.gk = +v; Gork.b = 9; G.save(1); UI.redraw(); }, rss(v) { G.S.opt.ss = +v; G.save(1); UI.redraw(); setTimeout(() => Snd.fx('crit'), 120); } });
