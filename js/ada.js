'use strict';
/* ==================== KIZIL ADA: seviye basamaklı bosslar ==================== */
/* Göğün batısında asılı bir ada, sekiz dövüş yeri. Bosslar saate göre uyanır; can, herkesin verdiği hasar
   oranlarının toplamından çıkar. Bu yüzden sunucuya gerek kalmadan herkes aynı bossa vurur.
   Dünya bosslarından farkı: canı ve vuruşu kendi seviyesine göredir. Eşya düşmesi orana bağlıdır,
   uzun süre düşmezse kesin düşer. */
const ADAB = [
  { k: 'alabas', can: 0.6, vur: 0.95, m: 'alabas', ad: _t('6rc3fvj', 'Alabaş'), nin: _t('qt5k1sp', 'Alabaş’ın'), un: _t('qsjx5if', 'Adanın kapısını bekleyen kurt'), lv: 8, sc: 2.9, per: 720, c: '#ff9a4a', t: ['#ffffff', '#ff5a2a'], sira: ['atil', 'vur', 'atil', 'yavru'], yav: ['kurt', 'haydut'], ip: _t('g9jz12r', 'Yolu işaretleyip üstüne atılır. Çizginin dışına yuvarlan.'), d: [35, 13.9, 2, 0.1], z: 0 },
  { k: 'kokbas', can: 1.15, vur: 0.7, m: 'kokbas', ad: _t('86jtdhp', 'Kökbaş'), nin: _t('ydozj4z', 'Kökbaş’ın'), un: _t('xom6dlp', 'Bin yıllık öfkeli kök'), lv: 15, sc: 1.75, per: 720, c: '#8adf5a', t: ['#ffffff', '#7aff5a'], sira: ['vur', 'yagmur', 'dalga', 'yavru'], yav: ['cin', 'kutuk'], fis: 1, ip: _t('gns31g5', 'Yere vurunca üç dalga dışa yürür. Dalga geçince içeri gir.'), d: [34.1, 15.6, 2.7, 0.3], z: 1 },
  { k: 'bulan', can: 0.7, vur: 1.2, m: 'bulan', ad: _t('otquruj', 'Bulan'), nin: _t('8fq7dnh', 'Bulan’ın'), un: _t('k04n4a8', 'Boynuzu yıldırım tutan sığın'), lv: 22, sc: 1.9, per: 900, c: '#ffd24a', t: ['#ffffff', '#ffd23a'], sira: ['atil', 'cizgi', 'vur', 'atil'], ip: _t('bh92pzt', 'Dört yana ışın salar. Işınların arasında dur.'), d: [32.5, 17.3, 3.4, 0.4], z: 2 },
  { k: 'demir', can: 1.4, vur: 0.8, m: 'demir', ad: _t('mqwopsb', 'Demirkıynak'), nin: _t('l4p1zul', 'Demirkıynak’ın'), un: _t('0mj27tf', 'Demir tırnaklı dağ iyesi'), lv: 30, sc: 2.5, per: 900, c: '#9fc4ff', t: ['#ffffff', '#7ab8ff'], sira: ['vur', 'atil', 'halka', 'yagmur'], ip: _t('8s9yk5g', 'Halka çizince dibine gir, kenarda kalan yanar.'), d: [30.8, 18.4, 4.1, 0.6], z: 6 },
  { k: 'yelbe', can: 0.85, vur: 1.3, m: 'yelbe', ad: _t('ed0eaqw', 'Yelbegen'), nin: _t('px0yq96', 'Yelbegen’in'), un: _t('fyryugk', 'Ayı yutmak isteyen'), lv: 38, sc: 2.4, per: 1080, c: '#d08aff', t: ['#ffffff', '#d07aff'], sira: ['cizgi', 'yagmur', 'atil', 'yavru'], yav: ['yelkusu', 'engerek'], fis: 1, ip: _t('fp5ot1h', 'Gökten düşen ışıklar seni izler. Hiç durmadan yürü.'), d: [28.3, 20.1, 4.8, 0.7], z: 3 },
  { k: 'karakura', can: 1.7, vur: 0.85, m: 'karakura', ad: _t('nxgpl27', 'Karakura'), nin: _t('g9ibhpj', 'Karakura’nın'), un: _t('9wudxsh', 'Uykuya basan ağırlık'), lv: 46, sc: 2.35, per: 1260, c: '#7af0ff', t: ['#ffffff', '#7af0ff'], sira: ['dalga', 'halka', 'yagmur', 'yavru'], yav: ['karakon', 'buzkurdu'], fis: 1, ip: _t('xabgnzr', 'Dalganın ardından halka gelir. Önce kaç, sonra dibine gir.'), d: [25.8, 20.6, 5.5, 0.9], z: 4 },
  { k: 'yutpa', can: 1.05, vur: 1.45, m: 'yutpa', ad: _t('2ergq7a', 'Yutpa'), nin: _t('whanqa6', 'Yutpa’nın'), un: _t('qklp4vm', 'Yeraltı denizinin evreni'), lv: 55, sc: 2.1, per: 1440, c: '#3affc0', t: ['#ffffff', '#3affc0'], sira: ['cizgi', 'halka', 'dalga', 'yagmur'], fis: 1, ip: _t('zt5pqye', 'Öfkelenince altı ışın salar. Şifayı o ana sakla.'), d: [23.3, 21.2, 6.2, 1.2], z: 5 },
  { k: 'karas', can: 2, vur: 1.25, m: 'karas', ad: _t('6q6jqx2', 'Karaş Han'), nin: _t('ixz7yy4', 'Karaş Han’ın'), un: _t('jprfwz4', 'Erlik’in dokuz oğlunun en büyüğü'), lv: 62, sc: 2.5, per: 1800, c: '#ff3a2a', t: ['#ffffff', '#ff2a1a'], sira: ['halka', 'cizgi', 'atil', 'dalga', 'yagmur', 'yavru'], yav: ['kormos', 'tazi'], ip: _t('ik9engf', 'Bütün saldırıları bilir. Dost çağırmadan zor yenilir.'), d: [20.8, 21.2, 7, 1.6], z: 5 }
];
const adaTip = B => _t('ph9f5nl', 'Canı {0}, vuruşu {1}', B.can > 1.6 ? _t('g6w9v6n', 'çok yüksek') : B.can > 1.1 ? _t('09oxa7k', 'yüksek') : B.can > .8 ? _y(_t('69dte6c', 'orta'), 'can') : _t('1bwwvdb', 'düşük'), B.vur > 1.22 ? _t('fipev2t', 'çok ağır') : B.vur > 1.05 ? _t('uvkharm', 'ağır') : B.vur > .88 ? _y(_t('z86g5zh', 'orta'), 'vur') : _t('9ssaj67', 'hafif'));
const ADAK = 2, ADAKES = 18; // günlük tam şans, kesin efsanevi

class AdaBoss extends Boss {
  constructor(i, ep) { const B = ADAB[i], [x, z] = ADA.yer(i); super(B.k, ep, 0, { B: Object.assign(B, { r: bossR(B.m) * B.sc * 1.05 }), A: { x, z, r: ADA.ar } }); this.i = i; this.lv = this.mlv = B.lv; this.gor = ADA.ar + 3; this.don = ADA.ar + 8; this.gez = ADA.ar * .6; this.ada = 1; this.ry = Math.atan2(ADA.x - x, ADA.z - z); this.vt = -99; this.b.u.uTint.value.set(B.t[0]); this.b.root.rotation.y = this.ry; }
  /** boss canı kendi seviyesine göre, o seviyede tek kişinin üç dakikadan uzun dövüşü */
  soloHp() { return this.sh ||= this.canL(BOSN.ada) * ADAB[this.i].can; }
  paylar() { if (this.hep !== this.ep) { this.hep = this.ep; this.hf = new Map(); } for (const p of Net.peers.values()) { const f = Ada.pay(p, this.i, this.ep); if (f > 0) this.hf.set(p.id, Math.max(this.hf.get(p.id) || 0, f)); } return this.hf; }
  frac() { return clamp(1 - payTop([this.mineF, ...this.paylar().values()]), 0, 1); }
  bildir() { Ada.kir = 1; }
  /** aynı seviyede, kuşamı yerinde bir yolcunun canına oranla; savunma işler */
  atkPl(k) { this.vurL(k, (.66 + this.i * .066) * ADAB[this.i].vur); }
  dustu() { Ada.dustu(this); }
}

const Ada = {
  B: ADAB, L: [], kir: 0, kt: 0,
  get d() { const S = G.S, d = S.ada && typeof S.ada === 'object' ? S.ada : (S.ada = {}); for (const k of ['o', 'y', 's']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; if (d.g !== gunK()) { d.g = gunK(); d.gn = {}; } d.gn ||= {}; return d; },
  ep(i) { const t = Date.now() / 1000 + i * 37; return Math.floor(t / ADAB[i].per); },
  kal(i) { const p = ADAB[i].per, t = Date.now() / 1000 + i * 37; return p - t % p; },
  pay(p, i, ep) { const q = p.d.ad; if (Array.isArray(q)) for (const e of q) if (Array.isArray(e) && e[0] === i && e[1] === ep) return num(e[2], 0, 1.5, 0); return 0; },
  /** bu çağda devrildi mi: ben bildiysem ya da dostların payı canını bitirdiyse */
  olu(i) { const ep = this.ep(i); if (this.d.o[i] === ep) return true; const b = this.L[i]; const F = [b?.alive && b.ep === ep ? b.mineF : 0]; for (const p of Net.peers.values()) F.push(this.pay(p, i, ep)); return payTop(F) >= 1; },
  oner: i => Math.round(Sg.seviye(ADAB[i].lv * .98) * .55),
  gun(i) { return Math.max(0, ADAK - (this.d.gn[i] || 0)); },
  kesin(i) { return Math.max(1, ADAKES - (this.d.s[i] || 0)); },
  /** gösterilen oranlar günlük payı da hesaba katar */
  oran(i) { const k = this.gun(i) ? 1 : 1 / 3; return Sira.kat(ADAB[i].d.map(v => +(v * k).toFixed(1))); },

  /* ---------- adanın kendisi ---------- */
  kur() {
    if (this.g) return; const A = ADA, g = this.g = new THREE.Group(), zemin = World.lodlar[0].m.material, NR = 58, NA = 156, P = [], C = [], LA = [], LB = [], I = [], kat = (w, c) => { let q = 0; for (const v of w) q += v; q = q || 1; for (let i = 0; i < 4; i++) { LA.push(w[i] / q * 255); LB.push(w[i + 4] / q * 255); } C.push(...c.map(v => v / q)); };
    const T = [[1.5, .9, .62], [1, 1.1, .8], [1.5, 1.2, .8], [1.3, .85, .9], [.8, .9, 1.05], [1, .8, .85], [1.3, 1.25, 1.35], [1, .9, .9]];
    const boya = (x, z, r) => {
      const w = new Float32Array(8), c = [0, 0, 0], ek = (l, q, R, G_, B_) => { if (q <= 0) return; w[l] += q; c[0] += R * q; c[1] += G_ * q; c[2] += B_ * q; }, kis = q => { for (let i = 0; i < 8; i++) w[i] *= 1 - q; for (let i = 0; i < 3; i++) c[i] *= 1 - q; }, n = Noise.fbm(x * .05 + 7, z * .05, 3) + .5;
      ek(1, sstep(.35, .62, n), 1.55, .74, .62); ek(2, 1 - sstep(.35, .62, n), 1.35, .72, .58); const e = .8, sl = Math.hypot(A.ham(x + e, z) - A.ham(x - e, z), A.ham(x, z + e) - A.ham(x, z - e)) / (2 * e), k = sstep(.3, .62, sl); kis(k); ek(6, k, 1.15, .82, .74);
      for (let i = 0; i < A.n; i++) { const [px, pz, pa] = A.yer(i), d = dist2(x, z, px, pz), X = x - A.x, Z = z - A.z, l = Math.abs(X * Math.sin(pa) - Z * Math.cos(pa)), y = X * Math.cos(pa) + Z * Math.sin(pa) > 0 && r < A.R ? sstep(3.4, 1.8, l) : 0; if (y > 0) { kis(y); ek(7, y, 1.15, .92, .84); } const q = sstep(A.ar + 2.5, A.ar - 1, d); if (q > 0) { kis(q); const m = ADAB[i].z, v = sstep(.3, .7, Noise.n2(x * .16, z * .16) * .5 + .5); ek(m, q * (.45 + .55 * v), ...T[m]); ek(2, q * .55 * (1 - v), 1.1, .85, .72); const h = sstep(1.1, .3, Math.abs(d - A.ar + 1.4)); if (h > 0) { kis(h); ek(7, h, 1.2, 1, .9); } } }
      const pl = sstep(15.5, 14, r); if (pl > 0) { kis(pl); ek(7, pl, 1.15, .95, .88); } kat(w, c);
    };
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NA; i++) { const r = Math.min(A.r, j / NR * A.r), a = i / NA * TAU, x = A.x + Math.cos(a) * r, z = A.z + Math.sin(a) * r; P.push(x, A.ham(x, z), z); boya(x, z, r); if (j < NR && i < NA) { const k = j * (NA + 1) + i, m = k + NA + 1; I.push(k, k + 1, m, k + 1, m + 1, m); } }
    /* altı: aşağı incelen kaya */
    const U0 = P.length / 3, NU = 16; for (let j = 0; j <= NU; j++) for (let i = 0; i <= NA; i += 3) { const u = j / NU, r = A.r * (1 - u) + (j ? Noise.fbm(i * .12, j * .5, 2) * 9 * Math.sin(u * PI) : 0), a = i / NA * TAU, x = A.x + Math.cos(a) * r, z = A.z + Math.sin(a) * r, y = j ? A.alt(A.r * (1 - u)) + Noise.fbm(Math.cos(a) * 3 + j * .4, Math.sin(a) * 3, 2) * 8 * Math.sin(u * PI) : A.ham(x, z); P.push(x, y, z); kat([0, 0, 0, 0, 0, 0, 1, 0], [.95, .72, .66]); if (j < NU && i < NA) { const n = NA / 3 + 1, k = U0 + j * n + i / 3, m = k + n; I.push(k, k + 1, m, k + 1, m + 1, m); } }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); ge.setAttribute('la', new THREE.BufferAttribute(new Uint8Array(LA), 4, true)); ge.setAttribute('lb', new THREE.BufferAttribute(new Uint8Array(LB), 4, true)); ge.setIndex(I); ge.computeVertexNormals(); const me = new THREE.Mesh(ge, zemin); me.receiveShadow = true; me.renderOrder = 1; g.add(me);
    /* taşlar, meydan, sancaklar */
    const b = new GB(), Y = (x, z) => A.h(x, z), ks = [LAY.kaya, 0, .3], r = mulberry(91), fl = [];
    b.add(cyl(1, 1.04, 56), { p: [A.x, A.y - .12, A.z], s: [13.6, .5, 13.6], c: '#f0d8c8', tx: [LAY.parke, 0, .22] }); for (const q of [6.2, 9.6, 13.3]) b.add(torus(.012, 80), { p: [A.x, A.y + .15, A.z], r: [PI / 2, 0, 0], s: q, c: '#e3b04b', e: .35 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, u = i % 2 ? 2.4 : 4.6; b.add(octa(), { p: [A.x + Math.sin(a) * (2 + u / 2), A.y + .14, A.z + Math.cos(a) * (2 + u / 2)], r: [0, a, 0], s: [i % 2 ? .22 : .38, .035, u / 2], c: i % 2 ? '#e3b04b' : '#8c1420', e: .3 }); }
    Yapi.koy(g, 'ada_sunak', { p: [A.x, A.y + .1, A.z], a: 0, s: 6.4, isi: 1.1, lod: 0 }); b.add(octa(), { p: [A.x, A.y + 6.2, A.z], s: [.8, 1.6, .8], c: '#ff2a1c', c2: '#ff9a5a', e: 2.2 });
    ADAB.forEach((B, i) => {
      const [x, z, a] = A.yer(i), y0 = Y(x, z); for (let k = 0; k < 9; k++) { const q = a + PI + (k + .5) / 9 * (TAU - .9) + .45, R = A.ar + 1.2, X = x + Math.cos(q) * R, Z = z + Math.sin(q) * R, h = 1.7 + r() * 1.6 + i * .12; b.add(rockGeo(140 + (k + i) % 6, 2), { p: [X, Y(X, Z) + h * .42, Z], r: [(r() - .5) * .2, r() * TAU, (r() - .5) * .2], s: [.8 + r() * .3, h, .62 + r() * .2], c: '#c8a498', tx: ks }); if (k % 3 === 1) b.add(octa(), { p: [X, Y(X, Z) + h * 1.45 + .5, Z], s: [.17, .34, .17], c: B.c, e: 1.8 }); COL.add(X, Z, .8, y0 + h * 1.4); }
      const ca = Math.cos(a), sa = Math.sin(a); for (const s of [-1, 1]) { const X = x - ca * (A.ar + 1.4) - sa * s * 6.4, Z = z - sa * (A.ar + 1.4) + ca * s * 6.4, yy = Y(X, Z); Yapi.koy(g, 'ada_sutun', { p: [X, yy - .1, Z], a: -a - PI / 2, s: 8.2, isi: .9, lod: 0 }); COL.add(X, Z, 1.05, yy + 7.6); fl.push([X, yy + 4.5, Z, a, i, s]); }
      b.add(torus(.02, 60), { p: [x, y0 + .06, z], r: [PI / 2, 0, 0], s: A.ar - .6, c: B.c, e: .55 });
    });
    for (let i = 0; i < 30; i++) { const a = i * 2.4 + r() * .6, k = r(), R = A.r - 3.4 - k * 9, x = A.x + Math.cos(a) * R, z = A.z + Math.sin(a) * R, s = 2 + r() * 3.2; b.add(rockGeo(150 + i % 6, 3), { p: [x, A.y - 3 - k * 17, z], r: [(r() - .5) * .5, r() * TAU, (r() - .5) * .5], s: [s * 1.5, s * (1.1 + r()), s * 1.1], c: '#b08a80', tx: ks }); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + r() * .5, R = A.r + 14 + r() * 30, s = 8 + r() * 13; Yapi.koy(g, 'ada_kaya', { p: [A.x + Math.cos(a) * R, A.y - 24 + r() * 30, A.z + Math.sin(a) * R], a: r() * TAU, s, gol: 0, lod: 0, isi: .6 }); }
    const m = new THREE.Mesh(b.build(), World.pm); m.receiveShadow = true; m.castShadow = true; g.add(m); COL.add(A.x, A.z, 3.3, A.y + 6);
    /* sancaklar: seviye ve ad */
    const tx = canvasTex(1024, 1024, (q, W_) => { ADAB.forEach((B, i) => { const X = i % 4 * 256, Y_ = (i / 4 | 0) * 512; q.save(); q.translate(X, Y_); const gr = q.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#8c1420'); gr.addColorStop(1, '#3a0810'); q.fillStyle = gr; q.fillRect(0, 0, 256, 512); q.strokeStyle = '#e3b04b'; q.lineWidth = 10; q.strokeRect(14, 14, 228, 484); q.fillStyle = B.c; q.textAlign = 'center'; q.font = '700 ' + (sev(B.lv) > 99 ? 104 : 132) + 'px Marhey, "Alegreya Sans", sans-serif'; q.fillText(sev(B.lv), 128, 194); q.font = '110px "Noto Sans Old Turkic"'; q.fillStyle = '#ffd98a'; q.fillText([...Runes(Dil.tr(B.ad).toLocaleLowerCase('tr'))].slice(0, 2).join(''), 128, 356); q.font = '700 ' + (B.ad.length > 9 ? 34 : 42) + 'px "Alegreya Sans"'; q.fillText(B.ad, 128, 446); q.restore(); }); });
    const fg = [], fm = new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .22 }); for (const [x, y, z, a, i] of fl) { const p = new THREE.PlaneGeometry(1.5, 3, 1, 5), v = p.attributes.uv; for (let k = 0; k < v.count; k++) v.setXY(k, (i % 4 + v.getX(k)) / 4, 1 - ((i / 4 | 0) + 1 - v.getY(k)) / 2); const q = new THREE.Mesh(p, fm); q.position.set(x - Math.cos(a) * 1.02, y - .2, z - Math.sin(a) * 1.02); q.rotation.y = -a - PI / 2; g.add(q); fg.push(q); } this.fl = fg;
    Kule.kur(); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + (i % 3) * .1, R = A.r + 16 + (i * 7) % 46, s = new THREE.Mesh(Kule.bu[0].geometry, Kule.bm); s.position.set(A.x + Math.cos(a) * R, A.y - 16 - (i % 5) * 8, A.z + Math.sin(a) * R); s.scale.set(44 + i % 4 * 10, 22 + i % 3 * 5, 1); g.add(s); (this.bu ||= []).push(s); }
    g.traverse(o => { if (!(this.bu || []).includes(o)) { o.updateMatrixWorld(); } }); G.scene.add(g);
  },

  /* ---------- her adım ---------- */
  adim(dt) {
    const p = G.pl, P = p.pos, d = Math.hypot(P.x - ADA.x, P.z - ADA.z); if (d > 360) { if (this.g?.visible) { this.g.visible = false; this.bosalt(); } if (ADA.on !== 2) ADA.on = 0; return; } this.kur(); this.g.visible = true; for (const s of this.bu) s.quaternion.copy(Rn.cam.quaternion);
    const on = d < ADA.r + 14 && P.y > ADA.y - 12 ? 1 : 0; if (on !== ADA.on) { ADA.on = on; if (on) { UI.banner(_t('tvgrsii', 'Kızıl Ada'), _t('jz158ki', 'Sekiz dövüş yeri, sekiz boss'), 'rg'); if (!this.d.gor) { this.d.gor = 1; UI.toast(_t('esc6ysq', 'Her boss bir öncekinden güçlü. Sancaklarda seviyeleri yazar'), 'good'); } } }
    /* kenar ve alt yüz */
    if (d > ADA.r - 3.4 && P.y > ADA.y - 6 && d < ADA.r) { const k = (ADA.r - 3.4) / d; P.x = ADA.x + (P.x - ADA.x) * k; P.z = ADA.z + (P.z - ADA.z) * k; if (!this.kn || G.now - this.kn > 8) { this.kn = G.now; UI.toast(_t('e6ww02w', 'Adanın kenarı')); } }
    if (d < ADA.r + 2 && P.y < ADA.h(P.x, P.z) - 5 && P.y > ADA.alt(d) - 3) { const r = Math.min(ADA.r + 2.2, d + 30 * dt); const k = r / Math.max(d, .1); P.x = ADA.x + (P.x - ADA.x) * k; P.z = ADA.z + (P.z - ADA.z) * k; }
    if (d > 190) { this.bosalt(); return; } this.kt -= dt; const D = this.d; this.fk = (this.fk || 0) + 1;
    for (let i = 0; i < ADAB.length; i++) {
      let b = this.L[i]; const ep = this.ep(i); if (b?.alive && b.ep !== ep) { b.ep = ep; if (b.mineF) this.kir = 1; } if (!b) { if ((this.fk + i * 4) % 30 || this.olu(i)) continue; const [x, z] = ADA.yer(i); b = this.L[i] = new AdaBoss(i, ep); if (d < 120) Fx.pillar(V3(x, walkH(x, z), z), 3, 22, ADAB[i].c, 1.6); if (dist2(P.x, P.z, x, z) < 40) Snd.fx('roar', .7); continue; }
      const q = dist2(P.x, P.z, b.pos.x, b.pos.z), at = q < 34 || !b.alive ? 1 : q < 80 ? 2 : 4; b.b.setLod(lodSec(Rn.cam.position.distanceTo(b.pos), b.h)); if ((this.fk + i) % at) continue; if (b.alive && b.mineF > 0 && G.now - b.vt > 40) { b.mineF = 0; this.kir = 1; } if (!b.update(dt * at)) this.L[i] = null;
    }
    if (this.fl && Rn.qi) for (let i = 0; i < this.fl.length; i++) this.fl[i].rotation.z = Math.sin(G.now * 1.3 + i) * .03;
  },
  bosalt() { for (let i = 0; i < 8; i++) if (this.L[i]) { if (this.L[i].mineF) this.kir = 1; this.L[i].alive = false; this.L[i].b.dispose(); this.L[i] = null; } },
  /** ağa giden pay: [boss, çağ, oran] */
  bildir() { if (!this.kir || this.kt > 0) return null; this.kir = 0; this.kt = .3; const a = []; for (let i = 0; i < 8; i++) { const b = this.L[i]; if (b && b.mineF > 0) a.push([i, b.ep, +b.mineF.toFixed(4)]); else if (this.sonP?.[i] && this.sonP[i][1] === this.ep(i)) a.push(this.sonP[i]); } return a.slice(-6); },
  /** oyuncuya en yakın, dövüşülen boss */
  yakin(r = 40) { let b = null, bd = r; if (!ADA.on) return null; for (const q of this.L) if (q?.alive) { const d = dist2(q.pos.x, q.pos.z, G.pl.pos.x, G.pl.pos.z); if (d < bd) { bd = d; b = q; } } return b; },
  /** oto-savaşın hedefi: seçilen boss, yoksa seviyene uyan en güçlüsü */
  hedef() { const L = this.L.filter(b => b?.alive && b.t > 1.5), s = this.sec !== undefined && L.find(b => b.i === this.sec); return s || L.filter(b => b.lv <= G.S.lvl + 3).pop() || null; },

  hedefY() { const b = this.hedef(); return b && dist2(b.pos.x, b.pos.z, G.pl.pos.x, G.pl.pos.z) > ADA.ar ? { x: b.pos.x, z: b.pos.z } : null; },

  /* ---------- ödül ---------- */
  dustu(b) {
    const i = b.i, B = b.B, D = this.d, S = G.S, P = b.pos.clone(); (this.sonP ||= {})[i] = [i, b.ep, +b.mineF.toFixed(4)]; D.o[i] = b.ep; this.kir = 1; Fx.boom(P, 9, B.c); if (b.mineF < .02) { if (b.mineF > 0) UI.toast(_t('9v9f8xa', '{0} devrildi. Ödül için en az %2 hasar gerekir', B.ad)); return; }
    const O = this.oran(i), tam = this.gun(i) > 0, lv = Math.min(B.lv, S.lvl + 3), az = clamp(1 - Math.max(0, S.lvl - B.lv - 8) * .06, .3, 1); D.y[i] = (D.y[i] || 0) + 1; D.gn[i] = (D.gn[i] || 0) + 1; S.stat.ada = (S.stat.ada || 0) + 1; UI.banner(_t('qpvavdv', '{0} yenildi', B.ad), D.y[i] === 1 ? _t('anmasvi', 'İlk yenişin. Kızıl Ada adını öğrendi') : _t('zkczyu0', '{0}. yenişin', D.y[i]), 'boss'); Muz.zafer(); G.addXp(dkXp(lv, tam ? 5 : 1.5) * az); G.gold((60 + B.lv * 19) * (tam ? 2.5 : 1), P); if (tam || i > 3) S.dust++; Etk.ver(3 + i);
    const w = [Math.max(0, 100 - O.reduce((x, y) => x + y, 0)), ...O], ilk = D.y[i] === 1; let r = rnd() * 100, c = 0; while (c < 4 && r > w[c]) r -= w[c++]; D.s[i] = (D.s[i] || 0) + (tam ? 1 : 0); if (D.s[i] >= ADAKES) c = Math.max(c, 3); if (ilk) c = Math.max(c, 2); if (c >= 3) D.s[i] = 0;
    setTimeout(() => { if (!c) { UI.toast(_t('n967yb8', 'Bu kez eşya düşmedi. En geç {0} yenişte efsanevi kesin', this.kesin(i)), ''); return; } const it = G.item(pick(rnd, Object.keys(SLOT)), Math.max(1, Math.min(B.lv, S.lvl + 3)), c); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.kb = +(1.08 + i * .01).toFixed(2); it.bs = B.k; G.give(it, P); if (c > 2) UI.banner(it.n, _t('souh0qc', '{0} eşya düştü', RAR[c].ad)); G.save(1); }, 1300);
    Gan.ada(i, lv, P, tam);
    G.prog('ada', B.k); G.saveLB(); G.save(1); UI.dirty = 1;
  },

  /* ---------- gidiş geliş ---------- */
  git(i) { const p = G.pl; if (!p.alive) return; if (!Isin.gec(() => this.git(i))) return; if (Kule.on || Arena.on || Zindan.on) return; Etk.birak(); Balik.bitir(); this.kur(); this.sec = i; const a = i === undefined ? 0 : ADA.yer(i)[2], R = i === undefined ? 8 : 20, x = ADA.x + Math.cos(a) * R, z = ADA.z + Math.sin(a) * R; UI.close(); UI.tp(x, z); setTimeout(() => { G.pl.ry = G.cam.yaw = PI / 2 - a; G.cam.snap = 1; }, 460); },
  canlan(p) { const b = this.yakin(60), i = b?.i ?? 0, a = ADA.yer(i)[2]; p.pos.set(ADA.x + Math.cos(a) * 10, 0, ADA.z + Math.sin(a) * 10); p.pos.y = walkH(p.pos.x, p.pos.z); G.cam.snap = 1; },
  /** harita üstünde ada */
  harita(g, f, k) { const [x, y] = f(ADA.x, ADA.z, 1); g.save(); g.fillStyle = '#8a4a3a'; g.beginPath(); g.arc(x, y, ADA.r * k, 0, TAU); g.fill(); g.fillStyle = '#c8a08a'; g.beginPath(); g.arc(x, y, 14 * k, 0, TAU); g.fill(); for (let i = 0; i < 8; i++) { const [X, Y] = f(...ADA.yer(i).slice(0, 2), 1), b = this.L[i]; g.fillStyle = 'rgba(40,6,14,.45)'; g.beginPath(); g.arc(X, Y, ADA.ar * k, 0, TAU); g.fill(); g.fillStyle = b?.alive ? ADAB[i].c : 'rgba(240,220,190,.4)'; g.font = '700 21px Marhey, "Alegreya Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ADAB[i].lv, X, Y + 1); } g.restore(); },
  /** seviyene uygun, hazır bir boss var mı */
  isik() { return Takvim.acik('ada', G.S.lvl >= 6) && !this.d.ac || Saat.isik() || Tek.isik(); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const f = G.foes; G.foes = function () { const a = f.call(this); if (ADA.on) for (const b of Ada.L) if (b?.alive) a.push(b); return a; };
  /** yakındaki boss: dünya bossu ya da adadaki */
  G.bos = function (r = 60) { const b = this.boss?.alive && this.boss.pos.distanceTo(this.pl.pos) < r ? this.boss : null; return b || Ada.yakin(Math.min(r, ADA.ar + 8)); };
}

/* ---------- sayfa ---------- */
PAN.ada = {
  ad: _t('tvgrsii', 'Kızıl Ada'), st: 1,
  sec(U_) { let i = U_.st.i; if (i === undefined) { const S = G.S; i = 0; ADAB.forEach((b, k) => { if (b.lv <= S.lvl + 2) i = k; }); U_.st.i = i; } return i; },
  durum(i) { return Ada.olu(i) ? [_t('tv6xur0', '{0} sonra uyanır', esur(Ada.kal(i))), ''] : [_t('mygx4ve', 'Uyanık'), 'gf']; },
  body(U_) {
    const S = G.S, i = this.sec(U_), B = ADAB[i], O = Ada.oran(i), D = Ada.d, sg = G.power(), on = Ada.oner(i), bos = +(100 - O.reduce((a, b) => a + b, 0)).toFixed(1), yz = v => v.toLocaleString(YER), st = this.durum(i); if (!D.ac) { D.ac = 1; UI.dirty = 1; }
    return `<div class="adl">${ADAB.map((b, k) => { const u = Ada.olu(k); return `<button data-a="adasec" data-v="${k}" class="${k === i ? 'sel' : ''} ${u ? 'uy' : ''}" aria-pressed="${k === i}" style="--c:${b.c}"><img alt="" src="${Icon.mob(b.m)}"><b>${b.ad}</b><small class="${b.lv > S.lvl + 4 ? 'zor' : ''}">${_t('ezb984m', '{0}. seviye', sev(b.lv))}</small><small class="du" data-k="${k}">${u ? esur(Ada.kal(k)) : _t('mygx4ve', 'Uyanık')}</small></button>`; }).join('')}</div>
<div class="det etk" style="--c:${B.c}"><h4>${B.ad} <small class="note">${_t('ezb984m', '{0}. seviye', sev(B.lv))}</small></h4><p>${B.un}. ${B.ip}</p><p class="note"><b>${adaTip(B)}</b></p><p class="note">${_t('zkmq3nl', 'Önerilen SG <b {0}>{1}</b> · seninki {2} ·', ` class="${sg >= on ? 'up' : 'dn'}"`, Sg.yaz(on), Sg.yaz(sg))} <span class="du2 ${st[1]}">${st[0]}</span></p><div class="row"><button class="btn gold" data-a="adagit" data-v="${i}">${ADA.on === 1 ? _t('oxw4hcl', 'Yanına ışınlan') : _t('lpwf9qp', 'Adaya git')}</button>${ADA.on ? `<button class="btn sec" data-a="sehre">${_t('mp2c458', 'Kökova’ya dön')}</button>` : ''}</div></div>
<h3>${_t('y0vy0h0', 'Düşme oranları')}</h3><div class="oran">${[4, 3, 2, 1].map(r => `<div style="--c:${RAR[r].c};--k:${O[r - 1] / 40}"><span>${_t('fvgfd0f', '{0} eşya', RAR[r].ad)}</span><i></i><b>${_yz(yz(O[r - 1]))}</b></div>`).join('')}<div style="--c:#8a7a70;--k:${bos / 100}"><span>${_t('xxgj6v8', 'Eşya düşmez')}</span><i></i><b>%${yz(bos)}</b></div></div>
<p class="note">${_t('8k6s9pt', 'Altın, tamga, düş tozu ve deneyim her yenişte gelir. İlk yeniş en az destansı düşürür. Efsanevi ya da göksel en geç <b>{0}</b> yenişte kesindir.', Ada.kesin(i))}</p>
<p class="note">${Ada.gun(i) ? _t('6q33fyz', 'Bugün bu bossta tam şanslı <b>{0}</b> yenişin kaldı.', Ada.gun(i)) : _t('4bb1pbz', 'Bugünkü tam şanslı yenişlerin bitti. Oranlar yarına dek üçte bire iner.')} ${D.y[i] ? _t('1u21t1v', 'Bugüne dek {0} kez yendin.', D.y[i]) : ''}</p>${Gan.adaKart(i)}
<p class="note">${_t('wh1fn9v', 'Göğe asılı adada her bossun kendi seviyesi var. Sekizi de belli aralıklarla uyanır, dostlarınla aynı bossa vurursun.')}</p>
<h3>${_t('lb5uo7y', 'Üçünü birleştir')}</h3><p>${_t('2z2cxz9', 'Aynı türden üç eşya bir üst nadirliğe çıkar. Üç göksel eşyadan kızıl eşya doğar.')}</p><div class="row"><button class="btn sec" data-a="birac">${_t('o9ua7np', 'Birleştir sayfası')}</button></div>`;
  },
  after(U_, b) { const t = setInterval(() => { if (UI.cur !== 'ada' || !b.isConnected || !$('.adl', b)) { clearInterval(t); return; } $$('.adl .du', b).forEach(e => { const k = +e.dataset.k, u = Ada.olu(k), s = u ? esur(Ada.kal(k)) : _t('mygx4ve', 'Uyanık'); if (e.textContent !== s) { e.textContent = s; e.parentNode.classList.toggle('uy', u); } }); const e = $('.du2', b); if (e) { const s = this.durum(this.sec(U_)); e.textContent = s[0]; e.className = 'du2 ' + s[1]; } }, 1000); },
  alt(U_) { const i = this.sec(U_); return `<div class="alt"><small>${_t('qq3cmxi', '{0}. seviye · SG {1}', sev(ADAB[i].lv), Sg.kisa(Ada.oner(i)))}</small><button class="btn gold" data-a="adagit" data-v="${i}">${ADA.on === 1 ? _t('97z3pj9', 'Işınlan') : _t('lpwf9qp', 'Adaya git')}</button></div>`; },
  stage(U_) { const B = ADAB[this.sec(U_)], b = new Beast(B.m, 1); b.u.uTint.value.set(B.t[0]); let t = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if ((t -= dt) < 0 && !b.act) { t = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c: B.c, yaw: .5, im: rsm('m_' + (B.r || B.m)) }, B.ad, Dil.tr(B.ad).toLocaleLowerCase('tr').split(' ')[0]]; }
};
Object.assign(ACT, { adasec(v, U_) { U_.st.i = +v; UI.redraw(1); }, adagit(v) { Ada.git(+v); } });
UNV.push(
  { k: 'ada1', g: 'savas', r: 1, ad: _t('1d06z8d', 'Ada Yolcusu'), s: _t('d56fuj4', 'Kızıl Ada’da bir boss yen'), n: 1, h: S => S.stat.ada || 0, o: { atk: 1, hp: 1 } },
  { k: 'ada50', g: 'savas', r: 3, ad: _t('333x7fl', 'Boss Avcısı'), s: _t('ijb4qpw', 'Kızıl Ada’da 50 boss yen'), n: 50, h: S => S.stat.ada || 0, o: { atk: 4, crit: 1, au: 5 } },
  { k: 'ada8', g: 'savas', r: 5, ad: _t('lua7jol', 'Kızıl Ada’nın Beyi'), s: _t('z8h961o', 'Adanın sekiz bossunu da yen'), n: 8, h: S => Object.keys(S.ada?.y || {}).length, o: { atk: 7, hp: 5, kh: 12, def: 3 } }
);
