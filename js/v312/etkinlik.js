'use strict';
/* ==================== ETKİNLİKLER ==================== */
/* On beş dakikada bir, herkesin saatine göre aynı anda bir etkinlik başlar ve beş dakika sürer.
   Yerler ve yollar o anın numarasından üretilir; aynı dünyadaki herkes aynı halkayı, aynı yıldızı görür.
   Kazanılan "tamga" ile Dolap'taki bütün kostümler parasız alınır. */
const EPER = 900, ESUR = 300;
/** etkinliğin başladığı an, saniye (yönetimin başlattıkları kendi anını taşır) */
const ebas = e => e >= 4e6 ? Gm.d?.et?.e === e ? Gm.d.et.t : 0 : e * EPER;
const ETUR = {
  yaris: { ad: _t('dxz5sco', 'Gök Yarışı'), ic: 'horse', c: '#7ad8ff', s: _t('1tuj0ks', 'Halkaların içinden geç, çizgiye önce sen var.'), o: _t('vtr6qwa', 'En çok 30 tamga') },
  yildiz: { ad: _t('uric0mk', 'Yıldız Yağmuru'), ic: 'meteor', c: '#ffd46a', s: _t('572j8g4', 'Gökten yıldız düşüyor. Sönmeden topla.'), o: _t('zvad9wt', 'En çok 40 tamga') },
  ocak: { ad: _t('axgg0pc', 'Ocak Savunması'), ic: 'shield', c: '#ff8a3a', s: _t('nee1zpt', 'Kutlu ateşe yürüyenleri durdur. Ateş sönmesin.'), o: _t('nhid2d6', '35 tamgaya kadar') },
  geyik: { ad: _t('qybp0e0', 'Altın Geyik'), ic: 'paw', c: '#ffc860', s: _t('apmv8q2', 'Bineğine atla, ormanda koşan altın geyiğe yetiş.'), o: _t('20lyd3n', '30 tamgaya kadar') }
}, ESIRA = ['yaris', 'yildiz', 'ocak', 'geyik'];
const esur = s => { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }, esn = s => Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0').replace('.', ',');

/** ışıyan halka ve yıldızların ortak malzemeleri */
const EM = { m: {}, isik(c, k = 2.4) { return this.m[c + k] ||= new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); } };
/** ortada, açık ve düz bir yer */
function acikYer(ep, bi, r0, r1, bos = 5) { for (let i = 0; i < 60; i++) { const a = BIO[bi].a + (hash2(ep * 5 + i, bi * 13) - .5) * .8, R = lerp(r0, r1, hash2(ep * 11 + i, bi * 7)), x = Math.cos(a) * R, z = Math.sin(a) * R; if (slopeAt(x, z) < .32 && groundH(x, z) > 1.5 && COL.free(x, z, bos) && !Otlak.ic(x, z, 5) && Yol.acik(x, z) && !W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.4) && !ARENAS.some(A => dist2(x, z, A.x, A.z) < A.r * 1.7)) return { x, z }; } return { x: BIO[bi].x * 170, z: BIO[bi].z * 170 }; }

/** çevresi de düz bir yer: yaratıklar yamaçta takılmasın */
function duzYer(ep, bi, r0, r1, bos) { let b = null, bs = 1e9; for (let i = 0; i < 14; i++) { const c = acikYer(ep + i * 977, bi, r0, r1, bos), h = walkH(c.x, c.z); let s = 0; for (let j = 0; j < 24; j++) { const a = j / 12 * TAU, R = j < 12 ? 15 : 28, x = c.x + Math.cos(a) * R, z = c.z + Math.sin(a) * R; s = Math.max(s, Math.abs(walkH(x, z) - h), COL.free(x, z, .8) ? 0 : 3); } if (s < bs) { bs = s; b = c; } if (bs < 3.5) break; } return b; }

const Etk = {
  on: null, ek: null,
  get s() { const S = G.S; return S.et && typeof S.et === 'object' ? S.et : (S.et = {}); },
  get tamga() { return Math.max(0, G.S.tm | 0); },
  ver(n, neden) { if (n <= 0) return; G.S.tm = this.tamga + n; UI.toast(_t('w9nmxyf', '+{0} tamga{1}', n, neden ? ', ' + neden : ''), 'dust'); UI.dirty = 1; },
  tur: e => ESIRA[((e % ESIRA.length) + ESIRA.length) % ESIRA.length],
  /** o anki ya da sıradaki etkinlik */
  pencere(k) {
    if (k === 'bilgi') return Math.min(ESUR, 20 + (AKN - 2) * 24 + 15);
    if (k === 'kervan') return Math.min(ESUR, KRV.bas + (KRV.r0 - KRV.sonKol) / KRV.v);
    return ESUR;
  },
  an(t = Date.now() / 1000) {
    const e = Math.floor(t / EPER), i = t - e * EPER, k = this.tur(e), sure = this.pencere(k), v = i < sure;
    return { e: v ? e : e + 1, k: v ? k : this.tur(e + 1), canli: v, kal: v ? sure - i : EPER - i };
  },
  liste(n = 6) { const a = this.an(), L = []; for (let i = 0; i < n; i++) L.push({ e: a.e + i, k: this.tur(a.e + i), t: ebas(a.e + i), canli: !i && a.canli }); return L; },
  /** bugün bu türden alınan ödül sayısı: ilk üçü tam, sonrası yarım */
  pay(k) { const s = this.s, d = gunK(); if (s.gd !== d) { s.gd = d; s.gn = {}; } const n = s.gn[k] = (s.gn[k] || 0) + 1; return n <= 3 ? 1 : .5; },
  odul(k, t, xp, au, d) { const p = this.pay(this.on?.k === k && !this.on.canli ? 'deneme_' + k : k); G.addXp(Math.round(mobXp(G.S.lvl) * xp * p * 5)); G.gold(Math.round((14 + G.S.lvl * 6) * au * p)); if (d) { G.S.dust += d; UI.toast(_t('hfiwrf1', '+{0} düş tozu', d), 'dust'); } this.ver(Math.max(1, Math.round(t * p)), p < 1 ? _t('hznb8ok', 'bugün dördüncüden itibaren yarısı') : ''); this.s.top = (this.s.top || 0) + 1; G.save(1); },
  katil(k, e) {
    const p = G.pl; if (!p.alive) return; if (Kule.on || Zindan.on) { UI.toast(Zindan.on ? _t('9errrdh', 'Önce zindandan çık') : _t('xpxo6sm', 'Önce kuleden in')); return; } if (!Isin.gec(() => this.katil(k, e))) return; if (this.on) this.birak(); UI.close(); UI.auto(0); G.way = null; const a = this.an(); e = e ?? (a.canli && a.k === k ? a.e : a.e - ESIRA.length);
    const O = { yaris: Yaris, yildiz: Yildiz, ocak: Ocak, geyik: Geyik, kervan: Kervan, sandik: Sandik, bilgi: Bilgi, ulu: Ulu, ates: ObaAtes }[k]; this.on = new O(e, a.canli && a.k === k && a.e === e); this.kut(1); Snd.fx('quest');
  },
  birak(m) { const o = this.on; if (!o) return; this.on = null; o.bitir?.(); this.kut(0); if (m) UI.toast(m); },
  /** ekrandaki etkinlik kutusu */
  kut(v) { const b = $('#ek'); b.hidden = !v; if (!v) this.kt = ''; },
  yaz(a, b, k) { const t = a + '|' + b; if (this.kt !== t) { this.kt = t; $('#ek b').textContent = a; $('#ek span span').textContent = b; } $('#ek u').style.transform = `scaleX(${clamp(k ?? 1, 0, 1).toFixed(3)})`; },
  adim(dt) {
    const o = this.on; if (o) { if (!G.pl.alive && !['ocak', 'kervan', 'bilgi', 'ulu', 'ates'].includes(o.k)) { if (o.n > 0 && (o.k === 'yildiz' || o.k === 'geyik' || o.k === 'sandik')) o.son(0); this.birak(_t('w2qh7gz', '{0} yarım kaldı{1}', ETUR[o.k].ad, o.n > 0 ? _t('5h3o7h7', ', topladığın sayıldı') : '')); } else if (o.adim(dt) === false) this.birak(); }
    this.t = (this.t || 0) - dt; if (this.t > 0) return; this.t = .5; const a = this.an(), T = ETUR[a.k], b = $('#etk'), g = !this.on && !Kule.on && !Arena.on && !Zindan.on && !Balik.on && (a.canli || a.kal < 90) && G.S.q > 2; b.hidden = !g; if (g) { const s = a.canli ? esur(a.kal) : _t('m9l08yo', '{0} sonra', esur(a.kal)); if (b._s !== a.k + s) { b._s = a.k + s; b.lastElementChild.innerHTML = '<b>' + T.ad + ' </b>' + s; } b.classList.toggle('live', a.canli); if (b._k !== a.k) { b._k = a.k; b.firstElementChild.innerHTML = ic(T.ic); } }
    if (a.canli && this.du !== a.e && a.kal > 60) { this.du = a.e; if (G.S.q > 2 && !this.on && !Kule.on && !Arena.on && !Zindan.on && !UI.busy()) { UI.banner(T.ad, _t('jwuxou8', '{0} Üstteki düğmeye dokun, katıl.', T.s)); Snd.fx('quest'); } }
    const gd = this.s.gir, d = gunK(); if ((!gd || gd.d !== d) && !this.gs && G.S.q > (gd ? 1 : 4) && !UI.mesgul() && !Cine.on && !KULE.on && !ZIN.on && !OTG.on && !(G.combat > 0) && G.now > 6) { this.gs = 1; UI.open('hediye', 'giris'); }
  },
  isik() { const g = this.s.gir; return Kule.gunVar() || (this.an().canli && this.an().k === 'sandik' && !Sen.gece()); }
};

/* ---------- Gök Yarışı ---------- */
class Yaris {
  constructor(e, canli) {
    this.k = 'yaris'; this.canli = canli; this.yol = ((e / 4 | 0) % 3 + 3) % 3; this.uc = !!G.S.mount; const n = this.uc ? 15 : 10, r = mulberry(4001 + this.yol * 97 + (this.uc ? 0 : 7)), u0 = r(), y = r() < .5 ? 1 : -1, L = [], yay = this.uc ? 3.3 : 1.5, a0 = 198 * PI / 180 + y * (.32 + u0 * (TAU - yay - .64)); /* ateş ile buz arasındaki duvara çarpmadan döner */ r(); const ph = r() * 9;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), a = a0 + y * t * (this.uc ? 3.3 : 1.5), R = 118 + Math.sin(i * .9 + ph) * (this.uc ? 18 : 14); let x = Math.cos(a) * R, z = Math.sin(a) * R, h = Math.max(groundH(x, z), 0); for (let q = 0; q < 24 && !(COL.free(x, z, this.uc ? 4 : 2.4) && slopeAt(x, z) < .5 && DAG.b(x, z) < -5 && Yol.acik(x, z)); q++) { const b = q * 2.4, w = 1 + q * .5; x = Math.cos(a) * R + Math.cos(b) * w; z = Math.sin(a) * R + Math.sin(b) * w; h = groundH(x, z); } L.push(V3(x, walkH(x, z) + (this.uc ? 2.6 : 1.9), z)); }
    this.L = L; { let u = 0; for (let i = 1; i < n; i++) u += L[i].distanceTo(L[i - 1]); const b = u / (this.uc ? 17.5 : 6.2) + 3; this.m = [Math.round(b * 1.16), Math.round(b * 1.5), Math.round(b * 2)]; } this.r = this.uc ? 4.2 : 2.7; this.i = 0; this.t = 0; this.g = new THREE.Group(); const T = Yaris.g ||= new THREE.TorusGeometry(1, .035, 8, 48), I = Yaris.i ||= new THREE.TorusGeometry(.93, .012, 6, 48);
    this.H = L.map((p, i) => { const o = new THREE.Group(), q = L[Math.min(n - 1, i + 1)], w = L[Math.max(0, i - 1)]; o.position.copy(p); o.lookAt(p.x + q.x - w.x, p.y + (this.uc ? (q.y - w.y) * .5 : 0), p.z + q.z - w.z); o.scale.setScalar(this.r); o.add(new THREE.Mesh(T, EM.isik('#5ab8e8', .7)), new THREE.Mesh(I, EM.isik('#bfeaff', .8))); this.g.add(o); return o; }); G.scene.add(this.g);
    const f = L[0], s = L[1], d = Math.atan2(s.x - f.x, s.z - f.z), P = G.pl; Rn.black_ = 1; this.bek = 1e9; setTimeout(() => { if (Etk.on !== this) return; const b = this.uc ? 14 : 9, x = f.x - Math.sin(d) * b, z = f.z - Math.cos(d) * b; if (P.ride && !this.uc) P.setRide(0); P.pos.set(x, walkH(x, z), z); if (this.uc) { P.setRide(1, 1); } P.ry = d; P.vel.set(0, 0, 0); P.vy = 0; P.eng = false; P.target = null; G.cam.snap = 1; G.cam.yaw = d; Rn.black_ = 0; this.bas_ = P.pos.clone(); this.bek = 3.4; }, 380);
  }
  adim(dt) {
    const P = G.pl; this.H.forEach((h, i) => { h.visible = i >= this.i && i < this.i + 5; const a = h.children; if (i === this.i) { h.scale.setScalar(this.r * (1 + Math.sin(G.now * 6) * .035)); a[0].material = EM.isik('#ffc83a', 2.6); a[1].material = EM.isik('#fff2c0', 2.2); } });
    if (this.bek > 0) { if (this.bek > 1e8) return; const o = Math.ceil(this.bek); this.bek -= dt; P.pos.copy(this.bas_); P.vel.set(0, 0, 0); P.vy = 0; const n = Math.ceil(this.bek); if (n !== o && n < 4) { Snd.fx(n > 0 ? 'ui' : 'win', 1); if (n > 0) UI.banner(String(n), '', 'rg'); } Etk.yaz(_t('u4gw2bk', 'Hazır ol'), this.uc ? _t('kuemzwr', 'Halkaların içinden süzül') : _t('ao86bpt', 'Halkaların içinden koş'), 1); return; }
    if (this.uc && !P.fly && P.ride) P.setRide(1, 1); this.t += dt; const h = this.L[this.i], d = P.pos.distanceTo(h) - Math.abs(P.pos.y - h.y); if (d < this.r * 1.15) { this.i++; const c = '#ffd46a'; Fx.ring(P.pos, this.r, c, .5, .6); Fx.burst(P.pos, 20, c, { v: 7, s: .4, y: .8 }); Snd.fx('coin', 1); if (this.i >= this.L.length) return this.son(); }
    const m = this.m; Etk.yaz(esn(this.t), _t('tenqsoa', '{0} / {1} halka · altın {2} sn', this.i, this.L.length, m[0]), 1 - this.t / m[2]); if (this.t > m[2] * 2.2) { UI.toast(_t('bg6ujlr', 'Yarış süresi doldu')); return false; }
  }
  hedef() { return this.bek > 0 ? null : this.L[this.i]; }
  son() { const t = this.t, m = this.m, d = t < m[0] ? 0 : t < m[1] ? 1 : 2, s = Etk.s, k = (this.uc ? 'u' : 'y') + this.yol, R = s.rek || (s.rek = {}), y = !R[k] || t < R[k]; if (y) R[k] = +t.toFixed(1); UI.banner([_t('fa74rph', 'Altın'), _t('226ioxq', 'Gümüş'), _t('7wz890z', 'Tunç')][d] + ': ' + esn(t), y ? _t('c3gab57', 'Bu yoldaki en iyi dereceni kırdın') : _t('trsx539', 'En iyi derecen {0}', esn(R[k]))); Snd.fx('win'); Fx.pillar(G.pl.pos, 2, 14, ['#ffd23a', '#d8e4f0', '#d89a5a'][d], 1.4); Etk.odul('yaris', (this.canli ? [30, 22, 15] : [10, 7, 5])[d], [14, 10, 7][d], [5, 4, 3][d], this.canli && d === 0 ? 1 : 0); Net.ev('y', +t.toFixed(1), this.uc ? 1 : 0); return false; }
  bitir() { this.g.removeFromParent(); Rn.black_ = 0; }
}

/* ---------- Yıldız Yağmuru ---------- */
class Yildiz {
  constructor(e, canli) {
    this.k = 'yildiz'; this.canli = canli; this.e = e; this.bi = 1 + ((e / 4 | 0) % 5 + 5) % 5; if (BIO[this.bi].lv[0] > G.S.lvl + 6) this.bi = 1 + (e % 2 + 2) % 2; const c = this.c = this.merkez(e); this.t0 = canli ? ebas(e) : Date.now() / 1000; this.sure = canli ? ESUR : 120; this.al = new Set(); this.n = 0; this.r = 46; this.M = []; this.g = new THREE.Group(); G.scene.add(this.g);
    const k = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .22 : .5; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 2 }).translate(0, 0, -.06); }); Yildiz.g ||= k(); Yildiz.m ||= [new THREE.MeshStandardMaterial({ color: '#ffd46a', emissive: '#ff9a1a', emissiveIntensity: 1.6, metalness: .6, roughness: .25 }), new THREE.MeshStandardMaterial({ color: '#bfe8ff', emissive: '#4ab8ff', emissiveIntensity: 2, metalness: .5, roughness: .2 })];
    UI.tp(c.x, c.z);
  }
  merkez(e) { return acikYer(e, this.bi, 150, 210, 8); }
  cisim(b) { return new THREE.Mesh(Yildiz.g, Yildiz.m[b ? 1 : 0]); }
  yer(i) { const a = hash2(this.e * 3 + 1, i * 1.7) * TAU, r = Math.sqrt(hash2(i * 2.3, this.e + 9)) * this.r, x = this.c.x + Math.cos(a) * r, z = this.c.z + Math.sin(a) * r; return V3(x, Math.max(walkH(x, z), COL.sert(x, z), -1) + 1.1, z); }
  adim(dt) {
    const t = Date.now() / 1000 - this.t0, P = G.pl.pos, AR = 1.7, OM = 17; if (t > this.sure) return this.son(); const i1 = Math.floor(t / AR), i0 = Math.max(0, i1 - Math.ceil(OM / AR));
    for (let i = i0; i <= i1; i++) if (!this.al.has(i) && !this.M.some(m => m.i === i)) { const y = t - i * AR, p = this.yer(i), b = i % 12 === 7, m = this.cisim(b); m.scale.setScalar(b ? 1.7 : 1.05); const o = { i, m, p, b, y }; m.position.set(p.x + 14, p.y + 46, p.z - 9); this.g.add(m); this.M.push(o); }
    for (let j = this.M.length - 1; j >= 0; j--) { const o = this.M[j]; o.y += dt; const q = clamp(o.y / .9, 0, 1), w = 1 - q * q; o.m.position.set(o.p.x + 14 * w, o.p.y + 46 * w + (q >= 1 ? Math.sin(G.now * 3 + o.i) * .14 : 0), o.p.z - 9 * w); o.m.rotation.y += dt * 2.6; if (q < 1) Fx.p(o.m.position.x, o.m.position.y, o.m.position.z, 0, 0, 0, .5, .5, _cA.set(o.b ? '#8fd8ff' : '#ffd46a'), {}); else if (!o.d) { o.d = 1; Fx.ring(o.p, 2.4, o.b ? '#8fd8ff' : '#ffd46a', .5, -.9); }
      const s = OM - o.y; o.m.visible = s > 3 || Math.sin(s * 16) > -.3; if (q >= 1 && dist2(P.x, P.z, o.p.x, o.p.z) < (G.pl.ride ? 2.6 : 2) && Math.abs(P.y - o.p.y) < 3.4) { this.al.add(o.i); this.n += o.b ? 5 : 1; Fx.burst(o.p, 18, o.b ? '#8fd8ff' : '#ffd46a', { v: 5, s: .35 }); Fx.float(V3(P.x, P.y + 2.2, P.z), (o.b ? '+5 ' : '+1 ') + (this.bir || _t('0ghrspw', 'yıldız')), '#ffe07a', .9); Snd.fx('coin', .9); if (o.b) { G.S.dust++; Snd.fx('rare', .5); } o.y = 99; }
      if (o.y > OM) { o.m.removeFromParent(); this.M.splice(j, 1); } }
    if (dist2(P.x, P.z, this.c.x, this.c.z) > 140 && t > 6 && !Rn.black_ && (this.uz = (this.uz || 0) + dt) > 4) { UI.toast(this.bir ? _t('hhp6k9y', 'Meydandan uzaklaştın') : _t('p0g9x1p', 'Yağmurdan uzaklaştın')); return this.son(); } Etk.yaz(this.n + ' ' + (this.bir || _t('0ghrspw', 'yıldız')), _t('6eq9i0k', 'Kalan {0}', esur(this.sure - t)), 1 - t / this.sure);
  }
  hedef() { const P = G.pl.pos; let b = null, d = 1e9; for (const o of this.M) if (o.y > .9) { const q = dist2(P.x, P.z, o.p.x, o.p.z); if (q < d) { d = q; b = o.p; } } return b || null; }
  son() { const n = this.n; if (n) { UI.banner(_t('byood9f', '{0} yıldız topladın', n), _t('1s0fiuc', 'Gök bir dahaki yağmura dek sustu')); Snd.fx('win'); Etk.odul('yildiz', Math.min(this.canli ? 40 : 14, Math.ceil(n * (this.canli ? .7 : .4))), Math.min(18, n * .35), Math.min(6, n * .12), n >= 40 && this.canli ? 1 : 0); } return false; }
  bitir() { this.g.removeFromParent(); }
}

/* ---------- Ocak Savunması ---------- */
class Ocak {
  constructor(e, canli) {
    this.k = 'ocak'; this.canli = canli; const S = G.S, bi = S.lvl < 8 ? 1 : S.lvl < 15 ? 2 : S.lvl < 23 ? 3 : S.lvl < 32 ? 4 : 5; this.bi = bi; const c = duzYer(e, bi, 120, 190, 7); this.pos = V3(c.x, walkH(c.x, c.z), c.z); this.alive = true; this.hp = 1; this.dal = 0; this.bw = 4; this.ML = []; this.g = new THREE.Group(); this.g.position.copy(this.pos); this.r = 1.4;
    Yapi.al(this.g, 'oba_ocagi', 3.3, { isi: .5 }); this.al = Fx.bmat('#ff8a2a', 2); this.f = new THREE.Mesh(Ocak.f ||= new THREE.ConeGeometry(.62, 2.1, 9, 1, true).translate(0, 1.2, 0), this.al); this.f.position.y = this.fy = 2.35; this.g.add(this.f); G.scene.add(this.g); UI.tp(c.x + 5.5, c.z + 5.5); this.en = this.canli ? 8 : 5;
  }
  alev(dt) {
    const f = this.f; this.t = (this.t || 0) + dt; f.scale.set(1 + Math.sin(this.t * 13) * .1, (.35 + this.hp * .75) * (1 + Math.sin(this.t * 17) * .12), 1 + Math.cos(this.t * 11) * .1); f.rotation.y += dt * 3; if (rnd() < dt * 40) Fx.p(this.pos.x + (rnd() - .5) * .9, this.pos.y + 3 + rnd(), this.pos.z + (rnd() - .5) * .9, 0, 2 + rnd() * 1.6, 0, .9, .35 * (.4 + this.hp), _cA.set(rnd() < .5 ? '#ff7a1c' : '#ffc23a'), {});
  }
  adim(dt) {
    this.alev(dt); const P = G.pl.pos;
    for (let i = this.ML.length - 1; i >= 0; i--) { const m = this.ML[i]; if (!m.alive || !G.mobs.includes(m)) { this.ML.splice(i, 1); continue; } if (m.foe === this && dist2(m.pos.x, m.pos.z, this.pos.x, this.pos.z) < m.r + 3.2) this.hp -= dt * .009 * (m.el ? 4 : 1); }
    if (this.hp <= 0) { this.alive = false; UI.banner(_t('wcl2asi', 'Ocak söndü'), this.dal > 1 ? _t('r9hbnh1', '{0} dalgayı durdurdun', this.dal - 1) : _t('lctwah6', 'Bir dahaki sefere')); Snd.fx('die'); return this.son(this.dal - 1, 0); }
    if (dist2(P.x, P.z, this.pos.x, this.pos.z) > 90 && this.t > 3 && !Rn.black_) { UI.toast(_t('yy612la', 'Ocaktan uzaklaştın')); return this.son(this.dal - 1, 0); }
    if (!this.ML.length || this.bw > 0) { this.bw -= dt; if (this.bw <= 0 && !this.ML.length) { if (this.dal >= this.en) { UI.banner(_t('exojviz', 'Ateş yanıyor'), _t('u3coxld', 'Bütün dalgaları durdurdun')); Snd.fx('win'); return this.son(this.en, 1); } this.salla(); } else if (!this.ML.length && this.bw <= -1) this.bw = 3.5; }
    Etk.yaz(this.dal ? _t('a1jf27w', '{0}. dalga / {1}', this.dal, this.en) : _t('k4m1yg0', 'Hazırlan'), this.ML.length ? _t('du0dvjz', '{0} düşman kaldı', this.ML.length) : _t('5h9bt4d', 'Sıradaki dalga geliyor'), this.hp);
  }
  salla() { this.dal++; this.bw = 0; const n = 3 + Math.ceil(this.dal * .7), K = MOBS_BY[this.bi], lv = clamp(G.S.lvl - 1 + Math.floor(this.dal / 3), 1, LVEN), a0 = rnd() * TAU, son = this.dal === this.en; for (let i = 0; i < n; i++) { const a = a0 + (i % 3) * TAU / 3 + (rnd() - .5) * .7, R = 22 + rnd() * 6, x = this.pos.x + Math.cos(a) * R, z = this.pos.z + Math.sin(a) * R, m = G.spawn({ k: K[Math.min(2, Math.floor(rnd() * (1 + this.dal * .4)))], lv, x, z, hostile: 1 }); m.foe = this; this.ML.push(m); Fx.pillar(V3(x, walkH(x, z), z), .8, 5, '#ff6a2a', .7); } if (son) { const E = Object.entries(ELITE).find(q => BIO[this.bi].id === 'erlik' || MOBS_BY[this.bi].includes(q[1].of)) || Object.entries(ELITE)[0], a = a0 + 1, x = this.pos.x + Math.cos(a) * 26, z = this.pos.z + Math.sin(a) * 26, m = G.spawn({ k: K[2], lv, sc: 1.7, el: 'ocak', ad: _t('42lwvur', 'Yağmacı Başı'), x, z, hostile: 1 }); m.foe = this; this.ML.push(m); } UI.banner(son ? _t('sa8sa2y', 'Son dalga') : _t('97fdkuo', '{0}. dalga', this.dal), son ? _t('jiibcoa', 'Başlarında bir ulu var') : '', 'rg'); Snd.fx('roar', .4); }
  hedef() { return this.ML.length ? null : this.pos; }
  son(n, tam) { if (n > 0) Etk.odul('ocak', Math.round((this.canli ? 30 : 11) * n / this.en) + (tam ? this.canli ? 5 : 2 : 0), n * 2.4, n * .8, tam ? 2 : 0); return false; }
  bitir() { this.alive = false; for (const m of this.ML) if (m.alive && !m.el) m.hostile = 0; else if (m.alive) m.die(0, 1); this.g.removeFromParent(); this.al.dispose(); }
}

/* ---------- Altın Geyik ---------- */
class Geyik {
  constructor(e, canli) {
    this.k = 'geyik'; this.canli = canli; const c = acikYer(e, 2, 150, 200, 6); this.pos = V3(c.x, walkH(c.x, c.z), c.z); this.b = new Beast('altinsigin', .92); G.scene.add(this.b.root); this.n = 0; this.en = canli ? 7 : 5; this.t = canli ? Math.min(200, Etk.an().kal) : 100; this.T = this.t; this.a = Math.atan2(c.z, c.x) + PI / 2; this.ry = 0; this.v = 0; this.kac = 0; this.dur = 2.5; UI.tp(c.x + 9, c.z + 9);
  }
  adim(dt) {
    if (Rn.black_) return; const P = G.pl.pos, p = this.pos; this.t -= dt; if (this.t <= 0) { UI.banner(_t('rok9f77', 'Geyik ormana karıştı'), this.n ? _t('2r4zdfl', '{0} kez dokundun', this.n) : _t('homplr5', 'Bineğinle daha çabuk yetişirsin')); return this.son(0); } const d = dist2(P.x, P.z, p.x, p.z), hz = G.pl.ride ? 12.4 : 5.6; this.kac = Math.max(0, this.kac - dt); this.dur = Math.max(0, this.dur - dt);
    /* kaçış yönü: oyuncudan uzağa, dünyanın içinde ve engelsiz yere */
    if ((this.yt = (this.yt || 0) - dt) <= 0) { this.yt = .35; let b = -1e9, ba = this.ry; for (let i = 0; i < 14; i++) { const a = this.ry + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .42, x = p.x + Math.sin(a) * 11, z = p.z + Math.cos(a) * 11, R = Math.hypot(x, z); let s = dist2(x, z, P.x, P.z) * .55 - Math.abs(angDiff(this.ry, a)) * 2.4 + Math.sin(G.now * .7 + i) * 1.2; if (R > W.R - 45) s -= (R - W.R + 45) * 2; if (R < 100) s -= (100 - R) * 2; if (slopeAt(x, z) > .6) s -= 9; if (!COL.free(x, z, 1.4)) s -= 5; if (W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.15)) s -= 30; if (s > b) { b = s; ba = a; } } this.yn = ba; }
    const hd = this.dur > 0 && d > 5 ? 0 : this.kac > 0 ? hz * 1.55 : d < 34 ? hz : d < 60 ? hz * .5 : 0; this.v = damp(this.v, hd, 3, dt); if (this.v > .3) this.ry = angDamp(this.ry, this.yn ?? this.ry, 4.5, dt); p.x += Math.sin(this.ry) * this.v * dt; p.z += Math.cos(this.ry) * this.v * dt; COL.resolve(p, .8); p.y = damp(p.y, walkH(p.x, p.z), 14, dt); this.b.root.position.copy(p); this.b.root.rotation.y = this.ry; const dv = Rn.cam.position.distanceTo(p); this.b.setLod(lodSec(dv, 3)); this.b.update(dt, { mv: this.v / 4.5 });
    if (rnd() < dt * 26) Fx.p(p.x + (rnd() - .5), p.y + .5 + rnd() * 1.4, p.z + (rnd() - .5), 0, .5, 0, 1, .32, _cA.set('#ffd46a'), {});
    if (d < (G.pl.ride ? 3 : 2.3) && this.kac <= 0 && Math.abs(P.y - p.y) < 5) { this.n++; this.kac = 1.9; this.yt = 0; Fx.burst(p, 40, '#ffd23a', { v: 7, y: 1.2, s: .4 }); Fx.ring(p, 5, '#ffd46a', .6); Snd.fx('coin', 1); G.gold(8 + G.S.lvl * 3, p); if (this.n >= this.en) { this.b.play('jump', 1); UI.banner(_t('hdkvvtl', 'Altın geyik sana boyun eğdi'), _t('qegk7np', 'Boynuzundan bir tutam ışık düştü')); Snd.fx('win'); Fx.pillar(p, 2.4, 16, '#ffd46a', 1.8); return this.son(1); } else UI.toast(_t('yti5u98', '{0} / {1} dokunuş', this.n, this.en), 'good'); }
    if (d > 170) { UI.toast(_t('w15z1iv', 'Geyiğin izini kaybettin')); return this.son(0); } Etk.yaz(_t('yti5u98', '{0} / {1} dokunuş', this.n, this.en), Math.round(d) + ' m · ' + esur(this.t), this.t / this.T);
  }
  hedef() { return this.pos; }
  son(tam) { if (this.n) Etk.odul('geyik', Math.round((this.canli ? 20 : 8) * this.n / this.en) + (tam ? this.canli ? 10 : 4 : 0), this.n * 1.6 + tam * 4, this.n * .5 + tam * 2, tam ? 1 : 0); return false; }
  bitir() { const b = this.b; setTimeout(() => b.dispose(), 700); }
}

/* ---------- yedi günlük giriş armağanı ---------- */
const GIR = [[['altin', 200], ['iksir', 5]], [['toz', 3]], [['tamga', 25]], [['xp', 30], ['iksir', 5]], [['toz', 4]], [['mus', 1], ['tamga', 25]], [['tamga', 50], ['toz', 6], ['akce', 30]]];
const girAd = ([t, v]) => t === 'tamga' ? _t('q415bhj', '{0} tamga', v) : odAd([t, v]);
Etk.girAl = function () { const s = this.s, d = gunK(), g = s.gir || (s.gir = { n: 0 }); if (g.d === d) return; const L = GIR[g.n % 7]; g.d = d; g.n++; for (const [t, v] of L) t === 'tamga' ? this.ver(v) : Dukkan.ver(t, t === 'altin' ? v + G.S.lvl * 25 : v); Snd.fx('rare'); G.save(1); };

/* ---------- sayfa ---------- */
PAN.etkin = {
  ad: _t('o235uwg', 'Etkinlik'), tabs: [['takvim', _t('nwlmlvf', 'Etkinlikler')], ['kule', _t('fln98k8', 'Gök Kulesi')], ['balik', _t('w8r880u', 'Balık')], ['tezgah', _t('v128gsa', 'Tamga tezgâhı')]],
  body(U_) {
    const t = U_.tab, S = G.S, kasa = `<div class="kasa"><span class="tam">${_t('ypis6as', '{0}{1} tamga', ic('boss'), Sg.yaz(Etk.tamga))}</span></div>`;
    if (t === 'kule') return Kule.sayfa(U_); if (t === 'balik') return Balik.sayfa(U_);
    if (t === 'tezgah') return `${kasa}<p>${_t('jyzt1ht', 'Etkinliklerde kazandığın tamgalarla kostüm, aura, iz ve yoldaş alırsın. Para gerekmez.')}</p>${Object.keys(TAMF).map(q => `<h3>${SUST[q]} <small class="note">${_t('q415bhj', '{0} tamga', TAMF[q])}</small></h3><div class="kart">${SUS[q].filter(x => !x.kz).map(x => { const v = Dukkan.var_(q, x.k); return `<button data-a="tezal" data-v="${q}:${x.k}" ${v ? 'disabled' : ''}>${susIc(q, x)}<b>${x.ad}</b><small class="ozk">${Guc.kisa(SOZ[q + ':' + x.k].o, 1).replace(' …', '')}</small><small>${v ? _t('f7yxqcu', 'Sende') : _t('q415bhj', '{0} tamga', TAMF[q])}</small></button>`; }).join('')}</div>`).join('')}`;
    const L = Etk.liste(6), a = Etk.an(), s = x => new Date(x * 1000).toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }), T = ETUR[a.k];
    return `${kasa}<div class="det etk" style="--c:${T.c}"><h4>${ic(T.ic)} ${T.ad}</h4><p>${T.s}</p><p class="note">${a.canli ? _t('crcgso2', 'Şu an açık. Kalan {0}', esur(a.kal)) : _t('s3sze16', 'Saat {0} olunca başlar, {1} dakika kaldı', s(ebas(a.e)), Math.ceil(a.kal / 60))} · ${T.o}</p><div class="row"><button class="btn ${a.canli ? 'gold' : 'sec'}" data-a="etkat" data-v="${a.k}">${a.canli ? _t('lnvhuog', 'Katıl') : _t('f3qgns7', 'Alıştırma yap')}</button></div></div>
<!--sra--><h3>${_t('3dd2ib6', 'Sıradakiler')}</h3><div class="li">${L.slice(1).map(q => `<div>${ic(ETUR[q.k].ic)}<span><b>${ETUR[q.k].ad}</b><small>${ETUR[q.k].s}</small></span><span class="k">${s(q.t)}</span></div>`).join('')}</div>
<h3>${_t('sws4v45', 'Beklemeden alıştır')}</h3><p class="note">${_t('srcaqke', 'Alıştırmanın ödülü üçte biri kadardır.')}</p><div class="row">${ESIRA.map(k => `<button class="btn sec" data-a="etkat" data-v="${k}">${ETUR[k].ad}</button>`).join('')}</div>
${Etk.s.rek ? `<h3>${_t('iluu9p7', 'Yarış derecelerin')}</h3><div class="st">${Object.entries(Etk.s.rek).map(([k, v]) => `<div>${_t('u6gekwu', '{0} yolu {1} <b>{2}</b>', k[0] === 'u' ? _t('qoem9ph', 'Gök') : _t('4dl1f85', 'Yer'), +k[1] + 1, esn(num(v, 0, 9999, 0)))}</div>`).join('')}</div>` : ''}`;
  }
};
Object.assign(ACT, {
  etkat(v) { Etk.katil(v); }, gir() { Etk.girAl(); UI.redraw(); }, etkbirak() { Etk.birak(_t('wxlir9b', 'Etkinlikten ayrıldın')); },
  tezal(v) { const [t, k] = v.split(':'), x = susOf(t, k); if (!x || x.kz || Dukkan.var_(t, k)) return; if (Etk.tamga < TAMF[t]) { UI.toast(_t('hozbf95', '{0} tamga daha gerek', TAMF[t] - Etk.tamga)); return; } G.S.tm -= TAMF[t]; Dukkan.ver(t, k, 1); Snd.fx('rare'); UI.toast(_t('0lha0do', '{0} senin oldu', x.ad), 'good'); G.look(); G.save(1); UI.redraw(); }
});
