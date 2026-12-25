'use strict';
/* ==================== YERALTI ZİNDANLARI: tek başına ya da dört dosta kadar ==================== */
/* Üç oda, beş dalga, sonunda bir bey. Herkes kendi telefonunda oynatır; canları, herkesin verdiği hasar
   oranlarının toplamı belirler. Böylece sunucu olmadan aynı yaratığa birlikte vurulur.
   Giriş numarası (id) bütün dalgaları belirler, sonradan gelen de aynı dalgayı bulur. */
const ZINB = [
  { k: 'balbal', can: .5, vur: .6, m: 'balbalbey', ad: 'Taş İni', bad: 'Balbal Bey', nin: 'Balbal Bey’in', un: 'Bin yıldır nöbet tutan taş', s: 'Taşlar kıpırdıyor. İçeride bir bey uyanmış.', ac: 8, lv: 10, sc: 2.15, c: '#ffb04a', t: ['#ffffff', '#ffa03a'], ks: ['haydut', 'engerek', 'tasbebek'], us: 'tasbebek', sira: ['vur', 'dalga', 'yagmur', 'yavru'], fis: 1, yav: ['engerek', 'haydut'], ip: 'Yere vurunca dalgalar dışa yürür. Dalga geçince içeri gir.', z: [LAY.kaya, '#d8c4a8', '#b0987c', '#8a7258'], sis: [.075, .047, .03], hem: [1, .85, .68], ses: .8 },
  { k: 'ayaz', can: .95, vur: .9, m: 'ayazkagan', ad: 'Ayaz Kuyusu', bad: 'Ayaz Kağan', nin: 'Ayaz Kağan’ın', un: 'Kışı kuyuya saklayan', s: 'Kuyunun dibinde kış hiç bitmiyor.', ac: 22, lv: 25, sc: 2.3, c: '#7ad0ff', t: ['#ffffff', '#5ac0ff'], ks: ['buzkurdu', 'karakon', 'buzkurdu'], us: 'ayi', sira: ['halka', 'yagmur', 'atil', 'dalga'], fis: 1, yav: ['buzkurdu', 'karakon'], ip: 'Halka çizince dibine gir, kenarda kalan donar.', z: [LAY.kaya, '#c4d8ec', '#8caccc', '#6484a4'], sis: [.03, .06, .1], hem: [.7, .88, 1.08], ses: 1.1 },
  { k: 'abra', can: 1.6, vur: 1.2, m: 'abra', ad: 'Demir Zindan', bad: 'Abra', nin: 'Abra’nın', un: 'Yeraltı denizinin yılanı', s: 'Erlik’in tutsakları burada bekler. Kapıyı Abra tutar.', ac: 38, lv: 41, sc: 1.75, c: '#ff5a2a', t: ['#ffffff', '#ff3a1a'], ks: ['kormos', 'tazi', 'kormos'], us: 'tazi', sira: ['cizgi', 'atil', 'halka', 'yagmur', 'yavru'], yav: ['tazi', 'kormos'], ip: 'Dört yana ışın salar, ardından atılır. Hiç durma.', z: [LAY.kaya, '#c0a49c', '#98706a', '#74484a'], sis: [.075, .024, .02], hem: [1.05, .74, .64], ses: .6 }
];
const ZINK = [['Olağan', 1, 0, [0, 80, 18.3, 1.6, .1]], ['Zor', 1.3, 6, [0, 64, 31.6, 4, .4]], ['Yiğit', 1.65, 12, [0, 42, 48.2, 8.4, 1.4]]], ZING = 3, ZINT = 9, ZINS = 480;

class ZinMob extends Mob {
  constructor(o, j) { super(o); this.j = j; this.kule = 1; this.zin = 1; this.pay = 0; this.max = this.hp = Math.round(this.max * o.kat * (this.el ? .62 : 1) * 2.4); this.atk *= o.kat; this.foe = G.pl; }
  /** pay: bu yaratığa verdiğim hasarın canına oranı; kişi artınca can da artar */
  hurt(d, o = {}) { if (!this.alive) return; const h = this.hp; this.hp = 1e12; super.hurt(d, o); this.hp = h; this.pay += d / (this.max * Zindan.kisiK()); this.oran(); }
  oran() { if (!this.alive) return; const f = 1 - this.pay - Zindan.payi(this.j); this.hp = Math.max(0, f) * this.max; if (f <= 0) { this.dmgBy = performance.now(); this.die(1); } }
  update(dt) {
    if (this.alive) {
      this.oran(); if (this.alive) {
        if ((this.ft = (this.ft || 0) - dt) <= 0) { this.ft = .6; let b = null, bd = 1e9; for (const q of Zindan.uyeler()) if (q.alive) { const d = dist2(q.pos.x, q.pos.z, this.pos.x, this.pos.z) - (q.cek || 0); if (d < bd) { bd = d; b = q; } } this.foe = b || G.pl; if (this.st === 'idle' || this.st === 'back') this.st = 'chase'; }
        const Y = Zindan.yer(this.j); if (Y && !this.air && !this.lun) { const d = dist2(Y[0], Y[1], this.pos.x, this.pos.z); if (d > 1.2) { const k = d > 9 ? 1 : 1 - Math.exp(-2.4 * dt); this.pos.x += (Y[0] - this.pos.x) * k; this.pos.z += (Y[1] - this.pos.z) * k; } }
      }
    } const r = super.update(dt); if (r) ZIN.kis(this.pos, Zindan.R?.kapi ?? 2, this.r); return r;
  }
}
class ZinBoss extends Boss {
  constructor(R) { const B = R.B, o = ZIN.ODA[2]; super(B.k, R.no, 1, { B: Object.assign({ c: B.c, bi: 5 }, B, { ad: B.bad, r: bossR(B.m) * B.sc * 1.05 }), A: { x: o.x, z: o.z - 5, r: o.r - 3 } }); this.R = R; this.lv = this.mlv = R.lv; this.gor = 40; this.don = 46; this.gez = o.r * .55; this.ry = 0; this.b.u.uTint.value.set(B.t[0]); this.zin = 1; }
  soloHp() { return (this.sg ||= this.canL(BOSN.zindan) * this.R.B.can) * (.85 + .15 * this.R.kat) * Zindan.kisiK(); }
  frac() { return clamp(1 - this.mineF - Zindan.payi(99), 0, 1); }
  bildir() { }
  atkPl(k) { this.vurL(k, .8 * this.R.kat * this.R.B.vur); }
  dustu() { Zindan.bitti(); }
}

const Zindan = {
  R: null, g: null,
  get on() { return this.R ? 1 : 0; },
  get d() { const S = G.S, d = S.zin && typeof S.zin === 'object' ? S.zin : (S.zin = {}); Birik.don(d, ZING, ZINT); d.t |= 0; if (!d.y || typeof d.y !== 'object') d.y = {}; if (!d.r || typeof d.r !== 'object') d.r = {}; return d; },
  kalan() { return Birik.kalan(this.d, ZING + Yar.hak()); },
  /** 62. iç seviyeden sonra Demir Zindan'ın en zor kademesi oyuncuyla birlikte derinleşir */
  seviye: (i, k) => Math.max(ZINB[i].lv + ZINK[k][2], i === 2 ? (G.S?.lvl || 1) - 8 + k * 4 : 0),
  oner(i, k) { return Math.round(Sg.seviye(this.seviye(i, k)) * .5 * (1 + k * .22)); },
  bas(i) { return Takvim.acik(['zindan', 'ayaz', 'demir'][i], G.S.lvl >= ZINB[i].ac); },
  ne(i) { return G.S.tk?.e ? sev(ZINB[i].ac) + '. seviyede açılır' : Takvim.kilit(['zindan', 'ayaz', 'demir'][i]) + '. gün açılır'; },
  acik(i, k) { return this.bas(i) && (!k || (this.d.y[i + '.' + (k - 1)] | 0) > 0); },

  /* ---------- dostlar ---------- */
  /** ağdan gelen durum: [giriş, adım, [[no, pay, x, z]…]] */
  ag(p) { const q = p?.d?.zn; return this.R && Array.isArray(q) && q[0] === this.R.id ? q : null; },
  esler() { if (this.eT === G.now && this.eL) return this.eL; this.eT = G.now; const L = []; for (const p of Net.peers.values()) { const q = this.ag(p); if (q) L.push([p.id, q, G.others.get(p.id)]); } return this.eL = L.slice(0, 3); },
  uyeler() { return [G.pl, ...this.esler().map(e => e[2]).filter(o => o && dist2(o.pos.x, o.pos.z, ZIN.x, ZIN.z - 50) < 120)]; },
  kisiK() { return 1 + this.esler().length * .7; },
  /** dostların bu yaratıktaki payı; bağlantısı kopanın verdiği hasar sayılmaya devam eder */
  payi(j) { const R = this.R; if (!R) return 0; if (R.hfA !== R.adim) { R.hfA = R.adim; R.hf = {}; } for (const [id, q] of this.esler()) { if (q[1] > R.adim) return 9; if (q[1] === R.adim && Array.isArray(q[2])) for (const e of q[2]) if (Array.isArray(e) && e[0] === j) { const k = id + '|' + j; R.hf[k] = Math.max(R.hf[k] || 0, num(e[1], 0, 2, 0)); } } let f = 0; for (const k in R.hf) if (k.endsWith('|' + j)) f += R.hf[k]; return f; },
  /** yaratıkların yerini numarası en küçük oyuncu belirler */
  yer(j) { const R = this.R, L = this.esler(), ben = G.peerId(); let b = null; for (const e of L) if (e[1][1] === R.adim && e[0] < ben && (!b || e[0] < b[0])) b = e; if (!b || !Array.isArray(b[1][2])) return null; for (const e of b[1][2]) if (Array.isArray(e) && e[0] === j && e.length > 3) return [ZIN.x + num(e[2], -40, 40, 0), ZIN.z + num(e[3], -160, 40, 0)]; return null; },
  bildir() { const R = this.R; if (!R || !ZIN.on) return null; const L = [], r1 = v => Math.round(v * 2) / 2; for (const m of R.ML) L.push(m.alive ? [m.j, +m.pay.toFixed(3), r1(m.pos.x - ZIN.x), r1(m.pos.z - ZIN.z)] : [m.j, 2]); if (R.boss) L.push([99, +R.boss.mineF.toFixed(4)]); return [R.id, R.adim, L.slice(0, 12)]; },

  /* ---------- yer ---------- */
  kur(i) {
    if (this.g?.i === i) return; this.mes = []; this.g?.traverse(o => { o.geometry?.dispose(); }); const T = ZINB[i], g = this.g = new THREE.Group(); g.i = i; const zk = 'zindan_' + ['tas', 'ayaz', 'demir'][i] + '_', Z_ = (n, x, y, z, s, a, e = .9) => Yapi.koy(g, zk + n, { p: [x, y, z], a, s, isi: e, lod: 0, gol: 0 }); const b = new GB(), kx = [T.z[0], 0, .26], r = mulberry(410 + i), Y = (x, z) => ZIN.h(x, z);
    ZIN.ODA.forEach((o, n) => {
      const R = o.r, y = o.y; b.add(cyl(1, 1, 64), { p: [o.x, y - .5, o.z], s: [R + 2.6, 1, R + 2.6], c: T.z[2], c2: T.z[1], tx: kx, ao: .2 }); b.add(cyl(1, 1, 56), { p: [o.x, y + .012, o.z], s: [R * .62, .03, R * .62], c: T.z[1], tx: [LAY.parke, 0, .22] });
      for (const q of [R * .3, R * .62, R * .93]) b.add(torus(.05 / q, 90), { p: [o.x, y + .02, o.z], r: [PI / 2, 0, 0], s: q, c: T.c, e: .22 }); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, u = k % 2 ? 1.6 : 3; b.add(octa(), { p: [o.x + Math.sin(a) * (R * .3 + u / 2 + .3), y + .03, o.z + Math.cos(a) * (R * .3 + u / 2 + .3)], r: [0, a, 0], s: [k % 2 ? .13 : .22, .03, u / 2], c: T.c, e: .16 }); }
      /* duvar: içe bakan pürüzlü kaya; dışarıda kalan kamera içini görür */
      { const NA = 72, NH = 7, H = 13, P = [], I = [], bos = a => { const x = Math.sin(a) * R, z = Math.cos(a) * R; return Math.abs(x) < 4.3 && (z > 0 ? n > 0 : n < 2); }; for (let v = 0; v <= NH; v++) for (let u = 0; u <= NA; u++) { const a = u / NA * TAU, h = v / NH, q = R + 1.5 + Noise.fbm(Math.sin(a) * 3 + n * 7, Math.cos(a) * 3 + h * 3 + i * 5, 3) * 3.4 - h * h * 4.6; P.push(o.x + Math.sin(a) * q, y - .6 + h * H, o.z + Math.cos(a) * q); if (v < NH && u < NA && !(v < 4 && bos((u + .5) / NA * TAU))) { const k = v * (NA + 1) + u, m = k + NA + 1; I.push(k, k + 1, m, k + 1, m + 1, m); } } const G_ = new THREE.BufferGeometry(); G_.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G_.setIndex(I); const q = G_.toNonIndexed(); q.computeVertexNormals(); { const N = q.attributes.normal, p = q.attributes.position; let s = 0; for (let k = 0; k < 90; k++) s += N.getX(k) * (o.x - p.getX(k)) + N.getZ(k) * (o.z - p.getZ(k)); if (s < 0) for (let k = 0; k < p.count; k += 3) { const c = [p.getX(k), p.getY(k), p.getZ(k)]; p.setXYZ(k, p.getX(k + 1), p.getY(k + 1), p.getZ(k + 1)); p.setXYZ(k + 1, ...c); for (const m of [k, k + 1, k + 2]) N.setXYZ(m, -N.getX(m), -N.getY(m), -N.getZ(m)); } } b.add(q, { c: T.z[3], c2: T.z[2], tx: [T.z[0], 0, .16] }); }
      /* sütunlar, taşlar, ışıltılı kristaller, meşaleler */
      const ns = 8; for (let k = 0; k < ns; k++) { const a = (k + .5) / ns * TAU, x = o.x + Math.sin(a) * (R + .9), z = o.z + Math.cos(a) * (R + .9); Z_('sutun', x, y - .15, z, 7.4, a + PI); if (k % 2) { const u = a + .30, mx = o.x + Math.sin(u) * (R + .7), mz = o.z + Math.cos(u) * (R + .7); Z_('isik', mx, y + 1.5, mz, 2.6, u + PI, 1.6); this.mes.push([o.x + Math.sin(u) * (R - .1), y + 3.7, o.z + Math.cos(u) * (R - .1)]); } else { const u = a + .30; if (Math.abs(Math.sin(u) * R) > 6) Z_('heykel', o.x + Math.sin(u) * (R + .1), y - .05, o.z + Math.cos(u) * (R + .1), 4.6, u + PI); for (let q = 0; q < 4; q++) { const s = .28 + r() * .5, da = a - .24 + (r() - .5) * .2, X = o.x + Math.sin(da) * (R + .5), Z = o.z + Math.cos(da) * (R + .5); b.add(octa(), { p: [X, y + s * 1.2, Z], r: [(r() - .5) * .9, r() * 3, (r() - .5) * .9], s: [s * .45, s * 2.1, s * .45], c: T.c, c2: T.c, e: .5 }); } } }
      /* yan duvarlar */ for (const e of [-1, 1]) for (const u of [-.2, .2]) { const a = e * PI / 2 + u; Z_('duvar', o.x + Math.sin(a) * (R + 1.5), y - .2, o.z + Math.cos(a) * (R + 1.5), i === 0 ? 4.6 : 5.2, a + PI, 1.1); }
      for (let k = 0; k < 16; k++) { const a = r() * TAU, d = R + .8 + r() * 1.2, s = .5 + r() * 1.3; if (Math.abs(Math.sin(a) * R) < 5) continue; b.add(rockGeo(210 + k % 6, 2), { p: [o.x + Math.sin(a) * d, y + s * .25, o.z + Math.cos(a) * d], r: [r(), r() * 6, r()], s, c: T.z[2], tx: kx }); }
      for (let k = 0; k < 13; k++) { const a = r() * TAU, d = R * (.72 + r() * .3), h = 2 + r() * 4; b.add(cone(6), { p: [o.x + Math.sin(a) * d, y + 12.6 - h / 2, o.z + Math.cos(a) * d], r: [PI, r() * 3, 0], s: [.4 + r() * .7, h, .4 + r() * .7], c: T.z[2], c2: T.z[3], tx: kx }); }
    });
    /* geçitler ve kapılar */
    this.ka = []; for (let n = 0; n < 2; n++) {
      const A = ZIN.ODA[n], B = ZIN.ODA[n + 1], z0 = A.z - A.r + 1, z1 = B.z + B.r - 1, m = 10, P = [], I = []; for (let v = 0; v <= m; v++) { const z = lerp(z0, z1, v / m), y = Y(ZIN.x, z); for (const x of [-4.4, -4, 4, 4.4]) P.push(ZIN.x + x, Math.abs(x) > 4.2 ? y - 1.4 : y + .02, z); if (v < m) for (let u = 0; u < 3; u++) { const k = v * 4 + u, q = k + 4; I.push(k, k + 1, q, k + 1, q + 1, q); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); const w = q.toNonIndexed(); w.computeVertexNormals(); b.add(w, { c: T.z[1], tx: [LAY.parke, 0, .22] });
      for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const z = lerp(z0 - 2, z1 + 2, k / 8), y = Y(ZIN.x, z), h = 2.4 + r() * 2.8; b.add(rockGeo(220 + (k + (s > 0 ? 3 : 0)) % 6, 2), { p: [ZIN.x + s * (5 + r() * .7), y + h * .35, z], r: [(r() - .5) * .3, r() * 6, (r() - .5) * .3], s: [1.15, h, 1.5], c: T.z[2], c2: T.z[3], tx: kx }); }
      const kz = z0 - .4, y = Y(ZIN.x, kz); const kp = Z_('kapi', ZIN.x, y - .1, kz, [8.4, 9, 8.2][i], 0, 1.1); for (const s of [-1, 1]) Z_('sutun', ZIN.x + s * 5.1, y - .2, kz + .3, 7.6, 0);
      const k = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 5.3), new THREE.MeshBasicMaterial({ map: this.kapiT(), color: new THREE.Color(T.c).multiplyScalar(1.5), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false })); k.position.set(ZIN.x, y + 2.65, kz + 1.9); k.userData.kp = kp; k.userData.y = kp.position.y; g.add(k); this.ka.push(k);
    }
    { const o = ZIN.ODA[2], y = o.y; b.add(cyl(1, 1.1, 40), { p: [o.x, y + .16, o.z - o.r + 5.5], s: [5, .4, 3.4], c: T.z[1], tx: [LAY.parke, 0, .22] }); Z_('sunak', o.x, y + .3, o.z - o.r + 4.4, [5.6, 3.6, 6.4][i], 0, 1.3); for (const s of [-1, 1]) Z_('heykel', o.x + s * 6.2, y, o.z - o.r + 5.4, 6.2, -s * .3); b.add(octa(), { p: [o.x, y + 7.2, o.z - o.r + 3.8], s: [.6, 1.1, .6], c: T.c, e: .9 }); }
    { const o = ZIN.ODA[0], y = o.y, z = o.z + o.r - 4.5; for (const q of [1.5, 1.9]) b.add(torus(.02, 48), { p: [o.x, y + .04, z], r: [PI / 2, 0, 0], s: q, c: '#e3b04b', e: .4 }); const c = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), new THREE.MeshBasicMaterial({ map: this.kapiT(), color: new THREE.Color('#bfe4ff').multiplyScalar(.7), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); c.rotation.x = -PI / 2; c.position.set(o.x, y + .06, z); g.add(c); this.cks = c; }
    { const c = new THREE.Mesh(new THREE.SphereGeometry(130, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(...T.sis), side: THREE.BackSide, fog: false, depthWrite: false })); c.position.set(ZIN.x, ZIN.y, ZIN.z - 50); c.renderOrder = -20; g.add(c); }
    const m = new THREE.Mesh(b.build(), World.pm); m.receiveShadow = true; m.castShadow = false; g.add(m);
  },
  kapiT() { return this.kt_ ||= canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const X = (i * 73) % w, g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(X, 0, 4 + i % 7, h); } x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '58px "Noto Sans Old Turkic"'; x.textAlign = 'center';[...Runes('erlik')].slice(0, 4).forEach((c, i) => x.fillText(c, 44 + i * 56, 150)); }); },
  /** yeraltının ışığı ve sisi: World.update sonrasında çağrılır */
  hava() {
    const v = !!ZIN.on; if (v !== !!this.hv) { this.hv = v; World.dome.visible = World.crack.visible = !v; if (World.am) World.am.visible = !v; World.lampLock = v; Rn.cam.far = v ? 190 : 1700; Rn.cam.updateProjectionMatrix(); } if (!v) return; const T = ZINB[this.R ? this.R.i : this.g.i], P = G.pl.pos, w = World; w.fog.color.setRGB(...T.sis); w.fog.near = 20; w.fog.far = 92; w.sun.intensity = 1.5; w.sun.color.setRGB(...T.hem); w.hemi.color.setRGB(...T.hem); w.hemi.groundColor.setRGB(...T.hem).multiplyScalar(.6); w.hemi.intensity = 3.1; U.uNight.value = .35; if (Rn.sunI) Rn.sunI.k = 0;
    w.lamp.position.set(P.x, P.y + 4.2, P.z); w.lamp.color.set(T.c).lerp(_cB.setRGB(1, .9, .78), .6); w.lamp.intensity = 26 + Math.sin(G.now * 9) * 1.4;
  },

  /* ---------- giriş çıkış ---------- */
  git(i, k, id) {
    const p = G.pl; if (this.R || !p.alive) return; if (G.combat > 2.5) { UI.toast('Savaşırken zindana inemezsin'); return; } if (Kule.on || Arena.on) { UI.toast('Önce bulunduğun meydandan ayrıl'); return; } if (!ZINB[i] || !ZINK[k]) return;
    Etk.birak(); Balik.bitir(); UI.close(); UI.auto(0); G.way = null; UI.bsil(); const P = p.pos, no = hashStr(id) >>> 0; this.ev = Math.hypot(P.x, P.z) > W.R - 10 ? { x: 6, z: 58 } : { x: P.x, z: P.z };
    this.R = { id, no, i, k, B: ZINB[i], lv: this.seviye(i, k), kat: ZINK[k][1], adim: -1, kapi: 0, ML: [], boss: null, t: 0, sure: ZINS, olu: 0, bek: 2.6, es: 0 }; this.id_ = null; for (const m of new Set([ZINB[i].m, ZINB[i].us, ...ZINB[i].ks, ...ZINB[i].yav])) Mdl.load(mMod(m)); Rn.black_ = 1; Snd.fx('quest');
    setTimeout(() => { const R = this.R; if (!R) return; this.kur(i); ZIN.on = 1; G.scene.add(this.g); this.hava(); if (p.ride) p.setRide(0); p.setWolf(0); p.wfT = 0; this.koy(0); p.hp = p.max; p.mp = p.mpm; Rn.black_ = 0; Etk.kut(1); let a = 0; for (const [, q] of this.esler()) a = Math.max(a, q[1] | 0); if (a > 0) { R.adim = Math.min(4, a) - 1; R.kapi = R.adim >= 3 ? 2 : R.adim >= 1 ? 1 : 0; this.koy(R.kapi); } UI.banner(R.B.ad, ZINK[k][0] + ' · ' + sev(R.lv) + '. seviye', 'boss'); }, 450);
  },
  koy(n) { const p = G.pl, o = ZIN.ODA[n]; p.pos.set(o.x, o.y, o.z + o.r - 4.5); p.vel.set(0, 0, 0); p.vy = 0; p.gr = 1; p.air = 0; p.ry = PI; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.cam.yaw = PI; },
  cik(m, gec = 0, kal = 0) {
    const R = this.R; if (!R) return; const son = () => { if (this.R !== R) return; if (m) UI.toast(m); Rn.black_ = 1; setTimeout(() => { for (const x of R.ML) if (x.alive) x.die(0, 1); if (R.boss) { R.boss.alive = false; R.boss.b.dispose(); } if (R.boss === G.boss) G.boss = null; for (const x of G.mobs) if (!x.slot && x.alive && dist2(x.pos.x, x.pos.z, ZIN.x, ZIN.z - 50) < 160) x.die(0, 1); this.R = null; ZIN.on = 0; this.g?.removeFromParent(); this.hava(); Etk.kut(0); const p = G.pl; if (!p.alive) { p.alive = true; p.body.stop(); UI.dead(0); p.hp = p.max; } p.inv = 2; if (!kal) p.pos.set(this.ev.x, walkH(this.ev.x, this.ev.z), this.ev.z); p.vel.set(0, 0, 0); p.vy = 0; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.combat = 0; UI.auto(0); Rn.black_ = 0; G.save(1); }, 420); }; gec ? setTimeout(son, gec) : son();
  },
  canlan() { const R = this.R, p = G.pl; R.olu++; if (R.olu > 3) { this.cik('Üç kez kalktın, bu kez zindan kazandı'); return; } p.alive = true; p.body.stop(); p.hp = p.max; p.mp = p.mpm; p.inv = 3; UI.dead(0); this.koy(R.kapi); Fx.pillar(p.pos, 1.8, 14, '#fff0c0', 1.4); Snd.fx('heal'); UI.toast(R.olu < 3 ? 'Kalkma hakkın: ' + (3 - R.olu) : 'Son hakkını kullandın'); },

  /* ---------- dalgalar ---------- */
  /** 0,1 birinci oda; 2,3 ikinci oda; 4 bey */
  doldur() {
    const R = this.R, a = R.adim, r = mulberry(R.no + a * 97), n = a >> 1, o = ZIN.ODA[n], B = R.B; R.ML = []; R.hz = 0; if (a === 4) { if (G.boss?.b) G.boss.b.dispose(); R.boss = G.boss = new ZinBoss(R); UI.banner(B.bad, B.un, 'boss'); Snd.fx('roar', B.ses); Fx.pillar(V3(o.x, o.y, o.z - 5), 4, 20, B.c, 1.6); return; }
    const m = 4 + (a > 0) + (a === 2), usta = a % 2; for (let j = 0; j < m; j++) { const q = PI + (j - (m - 1) / 2) * .5, d = o.r * (.34 + r() * .3), x = o.x + Math.sin(q) * d, z = o.z + Math.cos(q) * d; this.dog({ k: B.ks[r() * B.ks.length | 0], lv: R.lv, x, z, hostile: 1, kat: R.kat }, j); } if (usta) this.dog({ k: B.us, lv: R.lv, sc: 1.55, el: 'zin', ad: n ? B.ad + ' Bekçisi' : 'Kapı Bekçisi', x: o.x, z: o.z - o.r * .55, hostile: 1, kat: R.kat }, m); Snd.fx('roar', usta ? .7 : .35);
  },
  dog(o, j) { const m = new ZinMob(o, j); G.mobs.push(m); this.R.ML.push(m); Fx.pillar(m.pos, 1, 8, this.R.B.c, .9); },
  adim(dt) {
    this.hava(); const R = this.R; if (!R || !ZIN.on) return; const p = G.pl, P = p.pos, o = ZIN.ODA[Math.max(0, R.adim) >> 1], es = this.esler(); if (!ZIN.ic(P.x, P.z) && dist2(P.x, P.z, ZIN.x, ZIN.z - 50) > 160) { if (!R.gt) { R.gt = R.son = 1; this.cik('Zindandan ayrıldın', 0, 1); } return; } if (p.fly || p.ride) p.setRide(0); ZIN.kis(P, R.kapi, .5); R.t += dt;
    if (es.length !== R.es) { if (es.length > R.es) { UI.toast((es[es.length - 1][2]?.name || 'Bir dostun') + ' zindana katıldı', 'good'); Snd.fx('quest'); } R.es = es.length; }
    this.ka.forEach((k, n) => { const a = R.kapi > n; k.material.opacity = damp(k.material.opacity, a ? 0 : .4, 3, dt); k.visible = k.material.opacity > .02; { const K = k.userData.kp, h = a ? -9.4 : 0; if (Math.abs(K.position.y - h) > .02) { K.position.y += clamp(h - K.position.y, -3.4 * dt, 3.4 * dt); if (Rn.qi && rnd() < .5) Fx.p(ZIN.x + (rnd() - .5) * 7, k.position.y - 2.5, k.position.z - 1.5 + rnd(), 0, .8, 0, .9, .9, _cA.set('#a89880'), { solid: 1, a: .3, k: .6 }); } K.visible = K.position.y > -9; } }); this.cks.rotation.z += dt * .4;
    if (Rn.qi && rnd() < dt * 26) { const L = this.mes.filter(m => Math.abs(m[2] - P.z) < 34), m = L[rnd() * L.length | 0]; if (m) Fx.p(m[0] + (rnd() - .5) * .4, m[1], m[2] + (rnd() - .5) * .4, 0, 1.8, 0, .7, .6, _cA.set(R.B.c), { a: .8 }); }
    if (R.son) return; if (!p.alive) { Etk.yaz(R.B.ad, 'Yıkıldın. Kalkma hakkın: ' + Math.max(0, 3 - R.olu), 0); return; } R.sure -= dt; if (R.sure <= 0) { R.son = 1; this.cik('Süre doldu. Zindan kapandı'); return; }
    /* dostlar ileride ise onlara yetiş */
    for (const [, q] of es) if ((q[1] | 0) > R.adim && R.adim >= 0 && !R.hz) { for (const m of R.ML) if (m.alive) m.oran(); }
    const sag = R.ML.filter(m => m.alive); for (const m of G.mobs) if (!m.slot && !m.zin && m.alive) ZIN.kis(m.pos, R.kapi, m.r);
    if (R.adim < 0 || R.hz) {
      const n = R.adim + 1, od = ZIN.ODA[n >> 1]; R.bek -= dt; const ic = dist2(P.x, P.z, od.x, od.z) < od.r - 1.5 || es.some(e => e[1][1] >= n && e[1][2]?.length); Etk.yaz(R.B.ad, n % 2 === 0 && n && !ic ? (n === 4 ? 'Beyin odasına gir' : 'Kapı açıldı, ilerle') : 'Hazırlan · ' + esur(R.sure), R.sure / ZINS); if (R.bek <= 0 && ic) { R.adim = n; this.doldur(); } G.combat = 0; return;
    }
    G.combat = Math.max(G.combat, .5); if (R.adim < 4) { Etk.yaz(R.B.ad + ' · ' + (R.adim + 1) + '/5', sag.length + ' düşman · ' + esur(R.sure), R.sure / ZINS); if (!sag.length && R.ML.length) { R.hz = 1; R.bek = 1.8; if (R.adim === 1 || R.adim === 3) { R.kapi = (R.adim + 1) >> 1; UI.banner('Kapı açıldı', R.adim === 3 ? 'İçeride ' + R.B.bad + ' bekliyor' : 'Yolun yarısı', 'rg'); Snd.fx('open'); Fx.shakeAt(P, .5); p.hp = Math.min(p.max, p.hp + p.max * .4); G.S.pot = Math.min(99, G.S.pot + 1); } } } else Etk.yaz(R.B.bad, esur(R.sure), R.sure / ZINS);
  },

  /* ---------- ödül ---------- */
  bitti() {
    const R = this.R; if (!R || R.son) return; R.son = 1; const S = G.S, d = this.d, B = R.B, a = R.i + '.' + R.k, tam = this.kalan() > 0, es = R.es, sn = Math.round(R.t), ilk = !d.y[a], lv = Math.min(R.lv, S.lvl + 3), hz = sn < 90; d.n++; d.t++; d.y[a] = (d.y[a] | 0) + 1; const eski = d.r[a]; if (!eski || sn < eski) d.r[a] = sn; if (es) d.d = (d.d | 0) + 1;
    const c = (tam ? 1 : .3) * (1 + (es ? .25 : 0)); G.addXp(dkXp(lv, 8) * (1 + R.k * .3) * c); G.gold((80 + R.lv * 21) * (1 + R.k * .35) * c); Etk.ver(Math.max(1, Math.round((8 + R.i * 4 + R.k * 4) * c))); S.dust += tam ? 1 + R.k + (hz ? 1 : 0) : 0; Muz.zafer(); UI.banner(B.ad + ' temizlendi', esn(sn) + (es ? ' · dostunla birlikte +%25' : '') + (hz ? ' · hızlı bitiş' : '') + (!eski || sn < eski ? ' · en iyi süren' : ''), 'boss'); Fx.pillar(G.pl.pos, 3, 24, B.c, 2);
    setTimeout(() => { if (!tam) { UI.toast('Sandık hakkın bitti. Yarın üç yenisi gelir'); return; } const n = 1 + (R.k > 0 ? 1 : 0) + (ilk ? 1 : 0); for (let j = 0; j < n; j++) { let c = G.roll(ZINK[R.k][3]); if (ilk && !j) c = Math.max(c, 2); const it = G.item(pick(rnd, Object.keys(SLOT)), Math.max(1, lv), c); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.kb = 1.06; G.give(it, G.pl.pos); } Gan.zindan(R.k, lv); G.save(1); }, 1500);
    if (ilk && R.k < 2) setTimeout(() => UI.toast(B.ad + ': ' + ZINK[R.k + 1][0] + ' kademe açıldı', 'good'), 3200); G.prog('zindan', B.k); UI.dirty = 1; G.save(1); this.cik('', 6500);
  },
  hedef() { const R = this.R, P = G.pl.pos; if (!R) return null; if (R.boss?.alive && R.boss.t > 1.5) return R.boss; let b = null, bd = 1e9; for (const m of R.ML) if (m.alive) { const d = m.pos.distanceTo(P); if (d < bd) { bd = d; b = m; } } return b; },
  /** oto-yürüyüş ve işaret: sıradaki odanın ortası, önce geçidin ağzı */
  yol() { const R = this.R, P = G.pl.pos; if (!R || R.son || R.adim < 0) return null; const n = Math.min(R.kapi, (R.adim + 1) >> 1), o = ZIN.ODA[n], q = ZIN.ODA[Math.max(0, n - 1)]; if (dist2(P.x, P.z, o.x, o.z) < o.r - 3) return null; return P.z > q.z - q.r + 3 && Math.abs(P.x - q.x) > 2.2 ? { x: q.x, z: q.z - q.r + 6 } : { x: o.x, z: o.z + o.r - 5 }; },
  isik() { return Rehber.acik('zindan') && this.kalan() > 0 && this.d.n === 0 && this.d.gr !== this.d.g; },
  /** küçük harita: odalar ve kapılar */
  harita(g, f, k) { g.save(); g.fillStyle = '#1a0a10'; g.fillRect(0, 0, 4000, 4000); const T = this.R?.B.c || '#ffb04a'; ZIN.ODA.forEach((o, n) => { const [x, y] = f(o.x, o.z); g.globalAlpha = this.R && this.R.kapi < n ? .35 : 1; g.fillStyle = '#6a5040'; if (n) { const q = ZIN.ODA[n - 1], [X, Y] = f(q.x, q.z); g.fillRect(X - 4 * k, Math.min(Y, y), 8 * k, Math.abs(Y - y)); } g.beginPath(); g.arc(x, y, o.r * k, 0, TAU); g.fill(); g.strokeStyle = T; g.lineWidth = 2; g.stroke(); }); g.globalAlpha = 1; g.restore(); },
  /* ---------- dost çağırma ---------- */
  yeniId() { return this.id_ ||= G.S.kim.slice(-6) + (Date.now() % 1e7).toString(36); },
  cagir(id, i, k) { const o = G.others.get(id); if (!o) return; const n = this.R ? this.R.id : this.yeniId(); Net.ev('zc', id, n, this.R ? this.R.i : i, this.R ? this.R.k : k); (this.cg ||= {})[id] = Date.now(); UI.toast(o.name + ' zindana çağrıldı', 'good'); },
  olay(q, a) { const o = G.others.get(q.id); if (!o || a[0] !== G.peerId() || this.R) return; const id = str(a[1], 16), i = num(a[2], 0, 2, 0) | 0, k = num(a[3], 0, 2, 0) | 0; if (!/^[a-z0-9]{4,16}$/i.test(id)) return; Cagri.ac({ k: 'zi' + q.id, ad: o.name + ' seni zindana çağırıyor', s: ZINB[i].ad + ' · ' + ZINK[k][0] + ' · ' + sev(this.seviye(i, k)) + '. seviye. Dostunla +%25 ödül.', ev: 'Katıl', t: 40, evet: () => this.git(i, k, id) }); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'zc') { Zindan.olay(q, a); return; } return e.call(this, q, t, a); };
  const r = G.revive; G.revive = function () { if (Zindan.R && ZIN.on) { Zindan.canlan(); return; } return r.call(this); };
  const s = G.otherStep; G.otherStep = function (o, dt) { const v = s.call(this, o, dt); if (o.body?.root && dist2(o.pos.x, o.pos.z, ZIN.x, ZIN.z - 50) < 150 && !(Zindan.R && Zindan.ag(o.net))) o.body.root.visible = false; return v; };
  const w = World.update; World.update = function (...a) { const v = w.apply(this, a); if (ZIN.on) Zindan.hava(); return v; };
}

PAN.zindan = {
  ad: 'Zindan', st: 1,
  sec(U_) { const s = U_.st, d = Zindan.d; if (s.i === undefined) { s.i = 0; ZINB.forEach((b, i) => { if (Zindan.bas(i)) s.i = i; }); s.k = 0; for (let k = 1; k < 3; k++) if (Zindan.acik(s.i, k) && Zindan.oner(s.i, k) <= G.power() * 1.1) s.k = k; } if (d.gr !== d.g) { d.gr = d.g; UI.dirty = 1; } return [s.i, s.k]; },
  body(U_) {
    const [i, k] = this.sec(U_), B = ZINB[i], S = G.S, sg = G.power(), on = Zindan.oner(i, k), a = Zindan.acik(i, k), d = Zindan.d, n = Zindan.kalan(), O = [...G.others.values()], w = ZINK[k][3];
    return `<p>Üç oda, beş dalga, sonunda bir bey. Yanına en çok üç dostunu alabilirsin. Tek inersen sana bir gezgin katılır.</p>
<div class="arl zil">${ZINB.map((b, j) => `<button data-a="zinsec" data-v="${j}" class="${j === i ? 'sel' : ''} ${!Zindan.bas(j) ? 'kpl' : ''}" aria-pressed="${j === i}" style="--c:${b.c}"><img alt="" src="${Icon.mob(b.m)}"><span><b>${b.ad}</b><small>${!Zindan.bas(j) ? Zindan.ne(j) : b.s}</small></span><span class="ap"><b>${sev(b.lv)}.</b><small>seviye</small></span></button>`).join('')}</div>
<div class="seg zik">${ZINK.map((z, j) => `<button data-a="zinkad" data-v="${j}" aria-pressed="${j === k}" class="${j === k ? 'sel' : ''}" ${Zindan.acik(i, j) ? '' : 'disabled'}><b>${z[0]}</b><small>${Zindan.acik(i, j) ? sev(Zindan.seviye(i, j)) + '. seviye' : !Zindan.bas(i) ? 'Kapalı' : ZINK[j - 1]?.[0] + ' bitince'}</small></button>`).join('')}</div>
<div class="det etk" style="--c:${B.c}"><h4>${B.bad} <small class="note">${B.un}</small></h4><p>${B.ip}</p><p class="note">Önerilen SG <b class="${sg >= on ? 'up' : 'dn'}">${Sg.yaz(on)}</b> · seninki ${Sg.yaz(sg)}${d.r[i + '.' + k] ? ' · en iyi süren ' + esn(d.r[i + '.' + k]) : ''}</p><div class="row"><button class="btn gold" data-a="zingit" ${a ? '' : 'disabled'}>${a ? 'Zindana in' : Zindan.ne(i)}</button><span class="cost">${n} sandık hakkın var${Birik.birikmis(d, ZING) ? ', ' + Birik.birikmis(d, ZING) + ' tanesi birikmiş' : ''}</span></div></div>
<h3>Sandıkta ne var?</h3><div class="oran">${[4, 3, 2, 1].map(r => `<div style="--c:${RAR[r].c};--k:${w[r] / 60}"><span>${RAR[r].ad} eşya</span><i></i><b>%${w[r]}</b></div>`).join('')}</div><p class="note">Her sandıkta ${k ? 'iki' : 'bir'} eşya, altın, tamga ve düş tozu var. İlk bitirişte bir eşya fazladan gelir, en az destansıdır. Her gün üç hak gelir. Kullanmadığın birikir, en çok ${ZINT} olur. Hakkın bitince ödül üçte bire iner. Otoyu kapatıp kendi elinle bitirirsen günde 10 zafere dek ek ödül gelir.</p>
<h3>Dostlarını çağır <small class="note">+%25 deneyim, altın ve tamga</small></h3>${O.length ? `<div class="li">${O.map(o => { const c = Zindan.cg?.[o.net.id] > Date.now() - 4e4; return `<div><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${esc(o.name)}</b><small>${o.sv}. seviye ${CLS[o.p.c].ad}</small></span><button class="btn ${c ? 'sec' : ''}" data-a="zincag" data-v="${esc(o.net.id)}" ${a ? '' : 'disabled'}>${c ? 'Çağrıldı' : 'Çağır'}</button></div>`; }).join('')}</div><p class="note">Önce çağır, sonra in. Dostun sonradan da yetişebilir. Kişi arttıkça yaratıkların canı da artar.</p>` : '<p>Aynı dünyada bir dostun olunca burada görünür.</p>'}`;
  },
  alt(U_) { const [i, k] = this.sec(U_), a = Zindan.acik(i, k); return `<div class="alt"><small>${ZINK[k][0]} · SG ${Sg.kisa(Zindan.oner(i, k))}</small><button class="btn gold" data-a="zingit" ${a ? '' : 'disabled'}>${a ? 'Zindana in' : 'Kapalı'}</button></div>`; },
  stage(U_) { const B = ZINB[this.sec(U_)[0]], b = new Beast(B.m, 1); b.u.uTint.value.set(B.t[0]); let t = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if ((t -= dt) < 0 && !b.act) { t = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c: B.c, yaw: .5, im: rsm('m_' + (B.r || B.m)) }, B.bad, 'yeraltı']; }
};
Object.assign(ACT, {
  zinsec(v, U_) { const s = U_.st; s.i = +v; s.k = 0; for (let k = 1; k < 3; k++) if (Zindan.acik(s.i, k) && Zindan.oner(s.i, k) <= G.power() * 1.1) s.k = k; UI.redraw(1); }, zinkad(v, U_) { U_.st.k = +v; UI.redraw(); },
  zingit(v, U_) { const [i, k] = PAN.zindan.sec(U_); if (Zindan.acik(i, k)) Zindan.git(i, k, Zindan.yeniId()); }, zincag(v, U_) { const [i, k] = PAN.zindan.sec(U_); Zindan.cagir(v, i, k); UI.redraw(); }
});
UNV.push(
  { k: 'zin1', g: 'savas', r: 1, ad: 'Kapı Kıran', s: 'Bir zindanı bitir', n: 1, h: S => S.zin?.t || 0, o: { atk: 1, def: 1 } },
  { k: 'zin2', g: 'savas', r: 3, ad: 'Yeraltı Gezgini', s: '30 kez zindan bitir', n: 30, h: S => S.zin?.t || 0, o: { atk: 3, hp: 3, au: 8 } },
  { k: 'zin3', g: 'savas', r: 5, ad: 'Zindanların Beyi', s: 'Üç zindanı da Yiğit kademede bitir', n: 3, h: S => [0, 1, 2].filter(i => S.zin?.y?.[i + '.2']).length, o: { atk: 8, hp: 6, kh: 14 } },
  { k: 'zin4', g: 'savas', r: 2, ad: 'Omuz Omuza', s: 'Dostunla 10 zindan bitir', n: 10, h: S => S.zin?.d || 0, o: { hp: 3, xp: 5 } }
);
