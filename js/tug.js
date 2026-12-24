'use strict';
/* ==================== TUĞ SAVAŞI ==================== */
/* Beş bölgenin her birinde bir tuğ dikilidir. Koruyucusunu yenen kendi sancağını asar; sancak durdukça
   kendisi ve obadaşları güç alır. Sahibi olan tuğu almak isteyen, sahibinin gölgesiyle (yapay zekâ) dövüşür.
   Sunucu yoktur: tuğların son hâli oyuncular arasında aktarılır, en yeni fetih geçerlidir. */
const TUGH = 5, TUGS = 48 * 36e5, TUGR = '#d9c39a';
const TUGL = [
  { b: 1, ad: 'Ötüken Tuğu', k: 'Bozkır Bekçisi', c: 'alp', o: { spd: 3, xp: 3 }, r: '#e3b04b' }, { b: 2, ad: 'Alaca Tuğ', k: 'Orman Bekçisi', c: 'yayci', o: { hp: 4 }, r: '#6ac86a' },
  { b: 3, ad: 'Peri Tuğu', k: 'Vadi Bekçisi', c: 'kam', o: { crit: 2, kh: 6 }, r: '#ff9a5a' }, { b: 4, ad: 'Ayaz Tuğu', k: 'Buz Bekçisi', c: 'boru', o: { def: 6 }, r: '#8fd8ff' }, { b: 5, ad: 'Kara Tuğ', k: 'Eşik Bekçisi', c: 'alp', o: { atk: 5 }, r: '#ff5a3a' }
];
const Tug = {
  L: [], t: 2, sr: [], gor: new Set(), duyd: {}, saldiri: -1,
  get d() { const S = G.S; let d = S.tg; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const r = { s: TUGL.map((_, i) => this.temiz(d.s?.[i])), a: TUGL.map((_, i) => num(d.a?.[i], 0, 1e14, 0)), b: num(d.b, 0, 1e4, 0), g: typeof d.g === 'string' ? d.g : '', n: num(d.n, 0, 99, 0) | 0, w: num(d.w, 0, 1e6, 0) | 0, cd: TUGL.map((_, i) => num(d.cd?.[i], 0, 1e14, 0)), gr: d.gr ? 1 : 0 }; Object.defineProperty(r, '_ok', { value: 1 }); return S.tg = r; },
  /** dışarıdan gelen ya da kayıttan okunan tuğ durumu */
  temiz(s) { if (!s || typeof s !== 'object' || !Number.isFinite(s.t) || s.t > Date.now() + 12e4 || typeof s.id !== 'string' || !/^[a-z0-9]{4,24}$/.test(s.id)) return null; const p = s.p && typeof s.p === 'object' ? s.p : {}, q = { n: str(s.n, 16) || 'Yolcu' }; for (const k of ['c', 'lv', 'b', 'd', 'k', 'h', 't', 'co', 'hl']) if (['string', 'number'].includes(typeof p[k]) && String(p[k]).length < 14) q[k] = p[k]; if (p.w && JSON.stringify(p.w).length < 400) q.w = p.w; if (Array.isArray(p.wn)) q.wn = p.wn.slice(0, 4); return { t: Math.floor(s.t), id: s.id, n: q.n, o: Oba.temiz(s.o), g: Math.round(num(s.g, 1, 1e12, 1)), p: q }; },
  /** geçerli sahip; süresi dolan tuğ koruyucuya döner */
  sahip(i) { const s = G.S && this.d.s[i]; return s && Date.now() - s.t < TUGS ? s : null; },
  /** 2 benim, 1 obamın, 0 başkasının, -1 koruyucunun */
  kim(i) { const s = this.sahip(i); return !s ? -1 : s.id === G.S.kim ? 2 : Oba.d && s.o?.[0] === Oba.iz(Oba.d.k) ? 1 : 0; },
  say() { let n = 0; for (let i = 0; i < 5; i++) if (this.kim(i) > 0) n++; return n; },
  hak() { const d = this.d, g = gunK(); if (d.g !== g) { d.g = g; d.n = 0; } return Math.max(0, TUGH - d.n); },
  acik: i => G.S.lvl >= Math.max(6, BIO[TUGL[i].b].lv[0]),
  kat() { const T = {}; let n = 0; for (let i = 0; i < 5; i++) if (this.kim(i) > 0) { n++; for (const k in TUGL[i].o) T[k] = (T[k] || 0) + TUGL[i].o[k]; } if (n === 5) { T.atk = (T.atk || 0) + 3; T.hp = (T.hp || 0) + 3; } return n ? T : null; },
  /** benim tuğlarımın birikmiş payı: saat başına 2 tamga, en çok 12 saat */
  saat(i, son = Date.now()) { const s = this.d.s[i]; if (!s || s.id !== G.S.kim) return 0; return clamp((Math.min(son, s.t + TUGS) - Math.max(s.t, this.d.a[i])) / 36e5, 0, 12); },
  pay() { let h = this.d.b; for (let i = 0; i < 5; i++) h += this.saat(i); return Math.floor(h * 2); },
  al() { const n = this.pay(); if (n < 1) return 0; const d = this.d; d.b = 0; d.a = d.a.map(() => Date.now()); Etk.ver(n); G.gold(n * (20 + G.S.lvl * 6)); G.save(1); UI.dirty = 1; Snd.fx('rare'); return n; },
  isik() { return this.pay() >= 12; }, oba: { isik: () => Oba.isik() || Tug.isik() },

  /* ---------- dünya ---------- */
  /** herkeste aynı yer: yola yakın, düz, boş */
  yerler() {
    if (this.yr) return this.yr; const R = []; for (const q of TUGL) { const B = BIO[q.b]; let e = null, ep = 1e9; for (let r = 170; r < 236; r += 4) for (let k = -14; k < 15; k++) { const a = B.a + k * .02, x = Math.cos(a) * r, z = Math.sin(a) * r, ro = Math.max(roadAt(x, z), roadAt(x + 5, z), roadAt(x - 5, z), roadAt(x, z + 5), roadAt(x, z - 5)); if (ro > .04 || groundH(x, z) < 1.5 || !DAG.bos(x, z, 9) || !Yol.acik(x, z) || Otlak.ic(x, z, 13)) continue; let eg = 0; for (let j = 0; j < 8; j++) eg = Math.max(eg, Math.abs(groundH(x + Math.cos(j * .785) * 5, z + Math.sin(j * .785) * 5) - groundH(x, z))); if (W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r + 12) || ARENAS.some(A => dist2(x, z, A.x, A.z) < A.r + 14)) continue; let yd = 99; for (let s = 6; s < 24; s += 2) for (let j = 0; j < 12; j++) if (roadAt(x + Math.cos(j * .524) * s, z + Math.sin(j * .524) * s) > .5) yd = Math.min(yd, s); const p = eg * 9 + Math.abs(yd - 10) + Math.abs(r - 205) * .12; if (p < ep) { ep = p; e = { x, z }; } } R.push(e || { x: B.x * 205 + B.z * 14, z: B.z * 205 - B.x * 14 }); } return this.yr = R;
  },
  kur(scene) {
    this.L = this.yerler().map((q, i) => {
      const y = groundH(q.x, q.z), g = new THREE.Group(), b = new GB(), st = [LAY.kaya, 0, .5], wd = [LAY.kabuk, 0, .8]; g.position.set(q.x, y, q.z); g.rotation.y = Math.atan2(-q.x, -q.z);
      b.add(cyl(1.06, 1.16, 9), { p: [0, .16, 0], s: [2.5, .7, 2.5], c: K(1.5, 1.4, 1.3), tx: st, ao: .3 }); b.add(cyl(.95, 1.05, 9), { p: [0, .68, 0], s: [1.7, .5, 1.7], c: K(1.8, 1.7, 1.55), tx: st, ao: .2 }); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; b.add(box(), { p: [Math.cos(a) * 2.02, .52, Math.sin(a) * 2.02], r: [0, -a, 0], s: [.18, .06, .34], c: TUGL[i].r, e: 1.3, ao: 0 }); }
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + .3; b.add(rockGeo(60 + k, 2), { p: [Math.cos(a) * 1.25, .95, Math.sin(a) * 1.25], r: [k, k * 2, 0], s: .34, c: K(1.7, 1.6, 1.5), tx: st }); }
      b.add(cyl(.72, 1, 9), { p: [0, 4.6, 0], s: [.15, 8, .15], c: K(.85, .34, .26), tx: wd }); for (const h of [2, 4.6, 7.2]) b.add(torus(.3, 14), { p: [0, h, 0], r: [PI / 2, 0, 0], s: [.17, .17, .2], c: '#ffcf62', e: .25 }); b.add(sph(12, 9), { p: [0, 8.75, 0], s: [.3, .34, .3], c: '#ffd36a', e: .4 }); b.add(cone(7), { p: [0, 9.4, 0], s: [.12, .9, .12], c: '#ffd36a', e: .4 }); b.add(cyl(1, 1, 7), { p: [0, 7.7, .62], r: [PI / 2, 0, 0], s: [.07, 2.7, .07], c: K(.85, .34, .26), tx: wd }); for (const z of [-.72, 1.96]) b.add(sph(8, 6), { p: [0, 7.7, z], s: .12, c: '#ffcf62', e: .3 });
      const ta = new THREE.Mesh(b.build(), World.pm); ta.castShadow = true; ta.receiveShadow = true; g.add(ta);
      const kl = new THREE.Mesh(this.kilGeo ||= this.kil(), this.kilMat ||= patch(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { key: 'tugkil', vb: 'float kq_ = clamp( -position.y / 2.6, 0., 1. ); transformed.x += ( sin( uTime * 1.7 + position.y * 1.3 ) * .18 + .12 ) * kq_ * uWind; transformed.z += cos( uTime * 1.3 + position.y ) * .13 * kq_ * uWind;' })); kl.castShadow = true; kl.position.y = 8.6; g.add(kl);
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 384; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const pg = new THREE.PlaneGeometry(2.3, 3.45, 8, 14); pg.rotateY(PI / 2); pg.translate(0, -1.725, 0);
      const bz = new THREE.Mesh(pg, patch(new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide, alphaTest: .4, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .16 }), { key: 'tugbez', vb: 'float bq_ = clamp( -position.y / 3.45, 0., 1. ); transformed.x += ( sin( uTime * 2.1 + position.y * 1.5 + position.z * 1.1 ) * .22 + .1 ) * bq_ * uWind; transformed.z += sin( uTime * 1.4 + position.y ) * .06 * bq_ * uWind;' })); bz.position.set(0, 7.66, .66); bz.castShadow = true; g.add(bz);
      const hl = new THREE.Mesh(new THREE.RingGeometry(3.6, 3.95, 48), Fx.bmat(TUGR, 1)); hl.rotation.x = -PI / 2; hl.position.y = .25; hl.material.opacity = .5; g.add(hl); scene.add(g); COL.add(q.x, q.z, 2.3, y + .5); COL.add(q.x, q.z, .5, y + 9);
      const T = { i, g, cv, tx, hl, pos: V3(q.x, y, q.z), k: '' }; return T;
    }); this.boya();
  },
  /** at kılı püsküller */
  kil() { const b = new GB(); for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + .5; b.add(lathe([[.03, 0], [.2, -.12], [.24, -.7], [.17, -1.9], [.05, -2.6], [0, -2.6]], 9), { p: [Math.cos(a) * .22, 0, Math.sin(a) * .22], r: [Math.sin(a) * .16, 0, -Math.cos(a) * .16], c: '#1b1512', c2: '#4a2a1c', nz: .12, nf: 6 }); } return b.build(); },
  renk(i) { const s = this.sahip(i); return s ? s.o ? ORENK[s.o[2]] : CCOL[CLS[s.p.c] ? s.p.c : 'alp'] : TUGR; },
  /** sancak bezi: sahibinin obası, yoksa adının baş harfi; koruyucuda bölgenin damgası */
  boya() {
    for (const T of this.L) { const s = this.sahip(T.i), k = s ? s.id + s.t + (s.o || '') : '-'; if (T.k === k) continue; T.k = k; const c = T.cv, g = c.getContext('2d'), w = 256, h = 384, R = this.renk(T.i), D = hex2(R, .42), Z = '#f6e3b4'; g.clearRect(0, 0, w, h); g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h - 70); for (let j = 0; j < 3; j++) { g.lineTo(w - (j + .5) * w / 3, h - 4); g.lineTo(w - (j + 1) * w / 3, h - 70); } g.closePath(); g.clip(); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, R); f.addColorStop(1, D); g.fillStyle = f; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 1.5); g.fillStyle = D; g.fillRect(0, 0, 26, h); g.fillRect(w - 26, 0, 26, h); g.fillStyle = Z; for (let y = 6; y < h; y += 30) for (const x of [13, w - 13]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 9, y + 12); g.lineTo(x, y + 24); g.lineTo(x - 9, y + 12); g.fill(); } g.fillRect(26, 0, 3, h); g.fillRect(w - 29, 0, 3, h); g.fillStyle = D; g.fillRect(0, 0, w, 20); g.fillStyle = Z; g.fillRect(0, 20, w, 4);
      g.translate(w / 2, 158); g.strokeStyle = Z; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 72, 0, TAU); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 60, 0, TAU); g.stroke(); g.fillStyle = 'rgba(30,6,10,.32)'; g.beginPath(); g.arc(0, 0, 59, 0, TAU); g.fill(); g.fillStyle = Z; g.textAlign = 'center'; g.textBaseline = 'middle'; if (s?.o) { g.font = '84px "Noto Sans Old Turkic"'; g.fillText(OTAM[s.o[3]], 0, 4); } else if (s) { g.font = '700 84px ' + getComputedStyle(document.documentElement).getPropertyValue('--h'); g.fillText([...s.n][0].toLocaleUpperCase('tr'), 0, 6); } else { for (let j = 0; j < 8; j++) { g.rotate(PI / 4); g.beginPath(); g.moveTo(0, -48); g.lineTo(11, -20); g.lineTo(-11, -20); g.fill(); } g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.fill(); }
      g.restore(); T.tx.needsUpdate = true; T.hl.material.color.set(R).multiplyScalar(1.5); }
  },
  yakin(P) { if (ADA.on || ZIN.on || Kule.on || Arena.on || G.pl.fly) return null; for (const T of this.L) if (dist2(P.x, P.z, T.pos.x, T.pos.z) < 6.5 && Math.abs(P.y - T.pos.y) < 5) return T; return null; },
  adim(dt) {
    if (!this.L.length) return; const P = G.pl.pos; for (const T of this.L) { const d = dist2(P.x, P.z, T.pos.x, T.pos.z); T.g.visible = d < 330 && !ZIN.on && !ADA.on; if (d < 60) { T.hl.material.opacity = .38 + .2 * Math.sin(G.now * 2.2); } }
    if ((this.t -= dt) > 0) return; this.t = 1.5; this.boya(); const n = this.say(); if (n !== this.sn) { const o = this.sn; this.sn = n; if (o !== undefined) { G.recalc(); UI.dirty = 1; } }
    /* yeni gelene tuğların son hâlini aktar; az önce başkası söylediyse sus */
    for (const id of G.others.keys()) if (!this.gor.has(id)) { this.gor.add(id); this.bek = G.now + 2 + rnd() * 7; } if (this.gor.size > 300) this.gor = new Set(G.others.keys()); if (this.bek && G.now > this.bek) { this.bek = 0; for (let i = 0; i < 5; i++) if (this.sahip(i) && !(this.duyd[i] > G.now - 12) && !this.sr.includes(i)) this.sr.push(i); } if (this.sr.length && G.others.size) this.yolla(this.sr.shift());
  },
  yolla(i) { const s = this.sahip(i); if (s) Net.ev('tg', i, s); },
  duy(o, i, s) {
    i = Math.round(num(i, 0, 4, -1)); s = this.temiz(s); if (i < 0 || !s || Date.now() - s.t > TUGS) return; const d = this.d, e = d.s[i]; this.duyd[i] = G.now; if (e && (e.t > s.t || e.t === s.t && e.id >= s.id)) { if (e.t > s.t && this.sahip(i) && !this.sr.includes(i)) this.sr.push(i); return; }
    const k = this.kim(i); if (k === 2) d.b = Math.min(200, d.b + this.saat(i, s.t)); d.s[i] = s; this.boya(); G.save(); const y = Date.now() - s.t < 12e4; if (k > 0 && this.kim(i) < 1) { UI.banner(TUGL[i].ad + ' elden gitti', s.n + ' sancağını dikti. Geri almak için meydan oku', 'boss'); Snd.fx('quest'); } else if (y) UI.chat('Tuğ', s.n + (s.o ? ' [' + s.o[1] + ']' : '') + ', ' + TUGL[i].ad + ' için dövüştü ve sancağını dikti', 'sys'); this.t = 0; if (UI.cur === 'oba') UI.redraw();
  },
  /** savaşçı: sahibinin gölgesi ya da koruyucu */
  rakip(i) { const s = this.sahip(i), S = G.S, q = TUGL[i]; if (s) return { ad: s.n, sah: s, p: cleanP(s.p), guc: clamp(Math.pow(s.g / Math.max(1, G.power()), 1 / 1.8), .85, 1.22), sg: s.g }; const t = clamp(Math.floor(S.lvl / 11), 0, 4), z = 1 + q.b * .02; return { ad: q.k, p: cleanP({ n: q.k, c: q.c, b: q.b % 2, d: q.b, k: q.b % 4, h: q.b % 5, t, lv: Math.max(S.lvl, BIO[q.b].lv[0]), w: wGenome(q.c, t, q.b) }), guc: z, sg: Math.round(G.power() * Math.pow(z, 1.8)) }; },
  meydan(i) {
    const d = this.d; if (!this.acik(i)) { UI.toast(sev(Math.max(6, BIO[TUGL[i].b].lv[0])) + '. seviyede meydan okuyabilirsin'); return; } if (this.kim(i) > 0) return; if (!this.hak()) { UI.toast('Bugünkü meydan okuma hakkın bitti'); return; } const s = this.sahip(i), w = d.cd[i] - Date.now(); if (w > 0) { UI.toast('Biraz soluklan: ' + Math.ceil(w / 1000) + ' saniye'); return; } if (s && Date.now() - s.t < 3e5) { UI.toast('Bu tuğ yeni alındı. ' + Math.ceil((3e5 - Date.now() + s.t) / 6e4) + ' dakika dokunulmaz'); return; }
    if (!Arena.uygun()) return; const R = this.rakip(i); this.saldiri = i; Arena.rak = { p: R.p, guc: R.guc, kz: 1, a: 0, e: 0 }; Arena.gir('tug', () => { const r = new Rakip(R.p, R.guc, G.scene); r.pos.set(KULE.x, KULE.y, KULE.z - 7); r.ry = 0; return r; });
  },
  /** dövüş bitti (Arena çağırır) */
  sonuc(v, ne) {
    const i = this.saldiri, d = this.d, S = G.S; this.hak(); d.n++; if (!v) { d.cd[i] = Date.now() + 9e4; G.addXp(Math.round(dkXp(S.lvl, .5))); UI.banner('Tuğ düşmedi', (ne ? ne + ' · ' : '') + TUGL[i].ad + ' hâlâ ayakta'); G.save(1); return; }
    d.w++; d.s[i] = this.temiz({ t: Date.now(), id: S.kim, n: S.name, o: Oba.kimlik(), g: G.power(), p: G.prof || {} }); d.a[i] = Date.now(); Etk.ver(8); S.dust += 2; G.gold(80 + S.lvl * 26); G.addXp(Math.round(dkXp(S.lvl, 4))); Oba.olay('tug'); UI.banner('Tuğ senin', TUGL[i].ad + ' artık sancağını taşıyor'); this.dik = i; this.yolla(i); G.save(1); UI.dirty = 1; this.t = 0;
  },
  /** meydandan dönünce sancak dikilir */
  dondu() { const i = this.dik; this.dik = undefined; if (i === undefined || !this.L[i]) return; const T = this.L[i]; setTimeout(() => { Fx.pillar(T.pos, 3, 26, this.renk(i), 2); Fx.ring(T.pos, 7, this.renk(i), 1); Snd.fx('win'); G.pl.play?.('roar', 1.6); UI.toast(ozList(TUGL[i].o) + (Oba.d ? ' · obana da işler' : ''), 'good'); }, 500); },
  yol(i) { const T = this.L[i]; UI.close(); if (ADA.on || ZIN.on || Kule.on || Arena.on) { UI.toast('Önce buradan çık'); return; } const P = G.pl.pos; if (dist2(P.x, P.z, T.pos.x, T.pos.z) > 60) { const a = Math.atan2(-T.pos.z, -T.pos.x); UI.tp(T.pos.x + Math.cos(a) * 9, T.pos.z + Math.sin(a) * 9); } else G.way = { x: T.pos.x - T.pos.x * .02, z: T.pos.z - T.pos.z * .02 }; },
  harita(dot, sc) { for (const T of this.L) dot(T.pos.x, T.pos.z, 4.6 * sc, this.renk(T.i), 1); },

  /* ---------- sayfa ---------- */
  sayfa(U_) {
    const d = this.d, h = this.hak(), P = G.pl.pos, n = this.say(), py = this.pay(), my = this.yakin(P), F = k => new Date(k).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); d.gr = 1;
    return `<div class="unust"><span><b>${n ? n + ' tuğ ' + (Oba.d ? 'obanın' : 'senin') : 'Henüz tuğun yok'}</b><small>Bugün ${h} meydan okuma hakkın var</small></span><span class="unsay"><b>${py}</b><small>birikmiş tamga</small></span></div>
<div class="row" style="margin:8px 0 4px"><button class="btn ${py ? 'gold' : 'sec'}" data-a="tugal" ${py ? '' : 'disabled'}>Payını al</button><span class="note">Tuttuğun her tuğ saatte 2 tamga biriktirir, en çok 12 saat</span></div>
<div class="gul tgl">${TUGL.map((q, i) => { const s = this.sahip(i), k = this.kim(i), a = this.acik(i), r = this.rakip(i), yk = my?.i === i, dk = s ? Math.ceil((s.t + TUGS - Date.now()) / 36e5) : 0; return `<div class="gu ${k > 0 ? 'ben' : ''}" style="--c:${this.renk(i)}"><img alt="" src="${Icon.hero(r.p.l, r.p.w)}"><span><b>${q.ad}</b><small>${k === 2 ? 'Sende' : k === 1 ? esc(s.n) + ' tutuyor, obandan' : s ? esc(s.n) + (s.o ? ' · ' + esc(s.o[1]) + ' obası' : '') : q.k}${s ? ' · ' + dk + ' saat sonra boşa düşer' : ''}</small><small>${ozList(q.o)}${k < 1 ? ` · SG <b class="${r.sg > G.power() * 1.05 ? 'dn' : 'up'}">${Sg.kisa(r.sg)}</b>` : ''}</small></span><em></em>${k > 0 ? '<span class="up tik">✓</span>' : !a ? `<small>${sev(Math.max(6, BIO[q.b].lv[0]))}. seviye</small>` : `<button class="btn ${yk && h ? 'gold' : 'sec'}" data-a="${yk ? 'tugmey' : 'tugyol'}" data-v="${i}" ${yk && !h ? 'disabled' : ''}>${yk ? 'Meydan oku' : 'Yanına git'}</button>`}</div>`; }).join('')}</div>
<p class="note">Beşini birden tutan oba ek olarak +%3 saldırı ve +%3 can alır. Rakibi yapay zekâ oynatır: sahibi olan tuğda sahibinin gölgesiyle, boş tuğda bekçisiyle dövüşürsün. Yeni alınan tuğa 5 dakika dokunulmaz. Tuğların hâli, seninle aynı dünyada buluşan oyunculardan aktarılır.</p>`;
  }
};
const hex2 = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString(), ozList = o => Object.keys(o).map(k => OZN[k] + ' ' + ozYaz(k, o[k])).join(', ');
OPU.tug = [30, 'Tuğ almak'];
{
  const b = World.cityBuild; World.cityBuild = function () { const r = b.call(this); Tug.kur(this.scene); return r; };
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), t = Tug.kat(); if (t) L.push(['Tuğlar (' + Tug.say() + ')', t, 'tug']); return L; };
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'tg') { const o = this.others.get(q.id); if (o) Tug.duy(o, a[0], a[1]); return; } return e.call(this, q, t, a); };
  const s = G.step; G.step = function (dt) { const r = s.call(this, dt); Tug.adim(dt); Otlak.adim(dt); return r; };
  const O = PAN.oba, bd = O.body, af = O.after; O.tabs = [['oba', 'Oba'], ['tug', 'Tuğ savaşı']]; O.body = function (U_) { return U_.tab === 'tug' ? Tug.sayfa(U_) : bd.call(this, U_); }; O.after = function (U_, p) { if (U_.tab !== 'tug') af.call(this, U_, p); };
}
Object.assign(ACT, { tugal() { const n = Tug.al(); if (n) UI.toast('+' + n + ' tamga ve altın', 'good'); UI.redraw(); }, tugmey(v) { Tug.meydan(+v); }, tugyol(v) { Tug.yol(+v); }, tugac() { UI.open('oba'); $('#panel .tabs [data-t="tug"]')?.click(); } });
UNV.push(
  { k: 'tug1', g: 'savas', r: 2, ad: 'Sancak Diken', s: 'Bir tuğ al', n: 1, h: S => S.tg?.w || 0, o: { atk: 2, hp: 2 } },
  { k: 'tug2', g: 'savas', r: 4, ad: 'Beş Yelin Beyi', s: 'Beş tuğu aynı anda sen ya da oban tutsun', n: 5, h: () => G.started ? Tug.say() : 0, o: { atk: 6, hp: 6, spd: 3 } }
);
