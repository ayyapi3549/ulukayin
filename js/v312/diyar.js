'use strict';
/* ==================== DİYAR BOSSLARI ==================== */
/* Her diyarın kendi bossları vardır: seviyesine göre iki bey, yolun sonundaki meydanda bir hükümdar.
   Belli aralıkla doğarlar, canı herkesin verdiği hasar oranlarının toplamından çıkar.
   Altın, taş, örs muskası ve sıradan–destansı eşya verirler; efsanevi eşya düşürmezler. */
const DYRB = [
  { k: 'db11', m: 'bozata', bi: 1, lv: 4, sc: 1.9, can: .7, vur: .9, per: 900, ad: _t('oxjyodo', 'Boz Ata'), nin: _t('18nbgis', 'Boz Ata’nın'), un: _t('ch10m8o', 'Bozkır sürülerinin atası'), c: '#ffc27a', sira: ['atil', 'vur', 'atil', 'yavru'], yav: ['kurt'], ip: _t('1eqkk8w', 'Yolu işaretleyip koşar. Çizginin dışına yuvarlan.') },
  { k: 'db12', m: 'balbalbey', bi: 1, lv: 6, sc: 1.7, can: 1.2, vur: .75, per: 900, ad: _t('edkpzp1', 'Balbal Bey'), nin: _t('47aud5v', 'Balbal Bey’in'), un: _t('p9vpfh5', 'Bozkırın taş bekçisi'), c: '#ffb04a', sira: ['vur', 'dalga', 'vur', 'halka'], fis: 1, ip: _t('rwjm6k6', 'Ağır vurur, geç doğrulur. Vuruşundan sonra yüklen.') },
  { k: 'db21', m: 'ormanana', bi: 2, lv: 10, sc: 1.7, can: 1.15, vur: .8, per: 1080, ad: _t('xa1dif4', 'Orman Anası'), nin: _t('h7f4i1k', 'Orman Anası’nın'), un: _t('fsnjcu4', 'Ağların ve köklerin anası'), c: '#9be24a', sira: ['yagmur', 'yavru', 'vur', 'dalga'], yav: ['orumcek', 'cin'], fis: 1, ip: _t('g731jgd', 'Yavrularını çağırır. Önce onları temizle.') },
  { k: 'db22', m: 'bulan', bi: 2, lv: 12, sc: 1.8, can: .75, vur: 1.15, per: 1080, ad: _t('kvyv3kz', 'Kara Boynuz'), nin: _t('spr699d', 'Kara Boynuz’un'), un: _t('i2d5ddn', 'Alaca Orman’ın koruyucusu'), c: '#ffd24a', t: '#b8c0a0', sira: ['atil', 'cizgi', 'vur', 'atil'], ip: _t('bh92pzt', 'Dört yana ışın salar. Işınların arasında dur.') },
  { k: 'db31', m: 'akrep', bi: 3, lv: 17, sc: 3.4, can: 1.2, vur: .85, per: 1080, ad: _t('nrdknf5', 'Akrep Kraliçe'), nin: _t('0um9vfl', 'Akrep Kraliçe’nin'), un: _t('fe82bl5', 'Vadinin kumuna hükmeden'), c: '#ffb45a', sira: ['vur', 'yavru', 'halka', 'dalga'], yav: ['akrep'], fis: 1, ip: _t('4jx275h', 'Halka çizince dibine gir, kenarda kalan zehirlenir.') },
  { k: 'db32', m: 'yediyel', bi: 3, lv: 20, sc: 1.8, can: .8, vur: 1.2, per: 1080, ad: _t('c6mb36n', 'Yedi Başlı Yel'), nin: _t('6yculpt', 'Yedi Başlı Yel’in'), un: _t('tecld6v', 'Taş kulelerin fırtınası'), c: '#8fdcff', sira: ['cizgi', 'atil', 'yagmur', 'cizgi'], ip: _t('7mzglvb', 'Her baş ayrı yöne üfler. Işınların arasında dur.') },
  { k: 'db41', m: 'ayazbeyi', bi: 4, lv: 25, sc: 1.9, can: .8, vur: 1.2, per: 1260, ad: _t('xhpx7tf', 'Ayaz Beyi'), nin: _t('5phavzn', 'Ayaz Beyi’nin'), un: _t('g4z9dgn', 'Donmuş ordunun beyi'), c: '#9fe0ff', sira: ['halka', 'yagmur', 'atil', 'yavru'], yav: ['buzcuk', 'karparsi'], ip: _t('nh3o3zr', 'Halka çizince dibine gir, kenarda kalan donar.') },
  { k: 'db42', m: 'mamut', bi: 4, lv: 28, sc: 2.1, can: 1.35, vur: .85, per: 1260, ad: _t('v56i7ez', 'Ulu Mamut'), nin: _t('3dq01p5', 'Ulu Mamut’un'), un: _t('jzhd5wb', 'Buzun altından uyanan dev'), c: '#bfe4ff', sira: ['vur', 'atil', 'dalga', 'vur'], fis: 1, ip: _t('ubbptz7', 'Adımı yeri sarsar. Dalga geçince içeri gir.') },
  { k: 'db51', m: 'abra', bi: 5, lv: 36, sc: 1.5, can: .85, vur: 1.25, per: 1440, ad: _t('afjwrdr', 'Abra'), nin: _t('afoxb2v', 'Abra’nın'), un: _t('wuh91yr', 'Eşiğin altında yatan yılan'), c: '#ff5a2a', sira: ['cizgi', 'atil', 'halka', 'yagmur'], ip: _t('1mlivi1', 'Dört yana ışın salar, ardından atılır. Hiç durma.') },
  { k: 'db52', m: 'evren', bi: 5, lv: 41, sc: 3.1, can: 1.25, vur: .95, per: 1440, ad: _t('iutduqy', 'Kara Ejder'), nin: _t('qjswytc', 'Kara Ejder’in'), un: _t('ee0l3n3', 'Lav ırmaklarının bekçisi'), c: '#ff7a2a', sira: ['yagmur', 'cizgi', 'vur', 'dalga'], fis: 1, ip: _t('xh2stpz', 'Gökten ateş yağdırır. Yerinde durma, hep yürü.') },
  { k: 'dyr1', h: 1, bi: 1, lv: 8, sc: 3.1, can: .9, vur: 1, per: 1800, ad: _t('sr51bb5', 'Fırtına Kralı'), nin: _t('qiu3n95', 'Fırtına Kralı’nın'), un: _t('eudn4jm', 'Bozkır göğünün hükümdarı'), c: '#ffd87a', im: 'c_gok_m', g: { cls: 'alp', body: 0, cos: 'gok' }, w: 'gunes', si: { t: 'mizrak', len: 1.1, e: 1.2 }, sira: ['cizgi', 'vur', 'yagmur', 'atil'], ip: _t('fcgvxm9', 'Yıldırımı önce yere çizer. Çizgilerin arasında dur.') },
  { k: 'dyr2', h: 1, bi: 2, lv: 15, sc: 2.9, can: 1.05, vur: .95, per: 1800, ad: _t('vesvjtd', 'Orman Kraliçesi'), nin: _t('fqnwbnl', 'Orman Kraliçesi’nin'), un: _t('tncyt41', 'Bin yaprağın sahibi'), c: '#7af0a0', im: 'c_yagmur_f', g: { cls: 'kam', body: 1, cos: 'yagmur' }, w: 'zumrut', si: { t: 'asa', len: 1.1, e: 1.2 }, sira: ['yagmur', 'halka', 'yavru', 'dalga'], yav: ['cin', 'orumcek'], fis: 1, ip: _t('1k9ssla', 'Kökler yerden fışkırır. Işık görünen yerden çık.') },
  { k: 'dyr3', h: 1, bi: 3, lv: 23, sc: 2.9, can: .9, vur: 1.15, per: 1800, ad: _t('5ftys3w', 'Peri Kraliçesi'), nin: _t('3265kfg', 'Peri Kraliçesi’nin'), un: _t('xf3t9bh', 'Yıldızları indiren büyücü'), c: '#d9a0ff', im: 'c_gece_f', g: { cls: 'kam', body: 1, cos: 'gece' }, w: 'turna', si: { t: 'asa', len: 1.1, e: 1.3 }, sira: ['yagmur', 'cizgi', 'halka', 'yagmur'], ip: _t('0kgi3bx', 'Yıldızlar seni izleyerek düşer. Hiç durmadan yürü.') },
  { k: 'dyr4', h: 1, bi: 4, lv: 32, sc: 3, can: 1.1, vur: 1.1, per: 1800, ad: _t('p1eatbn', 'Buz Kraliçesi'), nin: _t('iek4x6b', 'Buz Kraliçesi’nin'), un: _t('vg6xkns', 'Ak Ayaz’ın tahtında oturan'), c: '#8fe0ff', im: 'c_buz_f', g: { cls: 'kam', body: 1, cos: 'buz' }, w: 'gokk', si: { t: 'asa', len: 1.15, e: 1.3 }, sira: ['halka', 'yagmur', 'cizgi', 'yavru', 'dalga'], yav: ['buzcuk', 'buzkurdu'], fis: 1, ip: _t('ox60v2p', 'Buz halkası dıştan kapanır. Dibine gir, sonra dalgadan kaç.') },
  { k: 'dyr5', h: 1, bi: 5, lv: 46, sc: 3.3, can: 1.2, vur: 1.2, per: 1800, ad: _t('58ianl5', 'Ateş Kralı'), nin: _t('k7thf1t', 'Ateş Kralı’nın'), un: _t('5od7fi5', 'Lavın ve külün hükümdarı'), c: '#ff7a2a', im: 'c_ejder_m', g: { cls: 'alp', body: 0, cos: 'ejder' }, w: 'kork', si: { t: 'kilic', len: 1.3, e: 1.4 }, sira: ['vur', 'yagmur', 'atil', 'cizgi', 'yavru', 'dalga'], yav: ['kivilcim', 'tazi'], fis: 1, ip: _t('rq5bxzp', 'Öfkelenince gökten kor yağar. Şifayı o ana sakla.') }
];
/** beylerin yerleri: av alanlarından, yollardan ve yapılardan uzak düzlükler (Dyr.ara ile bulundu) */
const DYRY = { db11: { x: -168, z: 355, r: 15 }, db12: { x: -202, z: 447, r: 15 }, db21: { x: 335, z: 37, r: 15 }, db22: { x: 487, z: 105, r: 15 }, db31: { x: 125, z: -290, r: 15 }, db32: { x: 229, z: -427, r: 15 }, db41: { x: -342, z: -194, r: 15 }, db42: { x: -177, z: -374, r: 15 }, db51: { x: -267, z: 279, r: 15 }, db52: { x: -422, z: -69, r: 15 } };
const DYHAK = 2, DYO = [[46, 42, 12], [30, 48, 22]], DYAG = 10;
/** hükümdar gövdesi: kostümlü, kanatlı, silahlı dev insan. Boss sınıfının beklediği yaratık arayüzünü verir */
class Hukum {
  constructor(B) { const H = this.H = new Human(Object.assign({ dye: 0, skin: 0, hair: B.bi === 4 ? 3 : 0, tier: 4 }, B.g), B.sc); this.root = H.root; this.u = H.u; this.B = H.B; this.K = { plan: 'biped' }; this.sc = B.sc; this.h = 2.12 * B.sc; this.kam = B.g.cls === 'kam'; H.weapon(B.si); H.wings(B.w === 'gunes' ? BKAN : susOf('kanat', B.w).c); this.n = 0; }
  get ready() { return this.H.ready; } get mesh() { return this.H.mesh; } get act() { return this.H.act; }
  play(a, d = 1) { const k = a === 'a1' ? 'a' + (this.n++ % 3 + 1) : a === 'roar' ? 'cast' : a; this.H.play(k, a === 'die' ? 2.6 : d); }
  flash(v, c) { this.H.flash(v * .5, c); } setLod(l) { this.H.setLod(l); } dispose() { this.H.dispose(); }
  update(dt, st) { const v = (st.mv || 0) * 4 / 5.9; this.H.update(dt, { mv: v, fight: this.H.act !== 'die', ik: 0 }); }
}
class DiyarBoss extends Boss {
  constructor(i, ep) {
    const B = DYRB[i], y = Dyr.yer(i); super(B.k, ep, 0, { B: Object.assign(B, { r: B.h ? B.sc * .42 : bossR(B.m) * B.sc * 1.05 }), A: { x: y.x, z: y.z, r: y.r } }); this.i = i; this.dyr = 1; this.lv = this.mlv = gokLv(B.lv, .9); this.gor = y.r + 6; this.don = y.r + 12; this.gez = y.r * .55; this.vt = -99; if (B.t) this.b.u.uTint?.value.set(B.t); this.b.root.rotation.y = this.ry;
  }
  soloHp() { return this.sh ||= this.canL(this.B.h ? BOSN.ada * 1.2 : BOSN.ada * .62) * this.B.can; }
  paylar() { if (this.hep !== this.ep) { this.hep = this.ep; this.hf = new Map(); } for (const p of Net.peers.values()) { const f = Ada.pay(p, this.i + DYAG, this.ep); if (f > 0) this.hf.set(p.id, Math.max(this.hf.get(p.id) || 0, f)); } return this.hf; }
  frac() { return clamp(1 - payTop([this.mineF, ...this.paylar().values()]), 0, 1); }
  bildir() { Dyr.kir = 1; }
  atkPl(k) { this.vurL(k, (this.B.h ? .95 : .78) * this.B.vur); }
  dustu() { Dyr.dustu(this); }
}
const Dyr = {
  L: [], M: [], kir: 0, kt: 0, sav: null,
  get d() { const S = G.S; let d = S.dyr; if (!d || typeof d !== 'object') d = S.dyr = {}; for (const k of ['o', 'y']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; if (d.g !== gunK()) { d.g = gunK(); d.gn = {}; } d.gn ||= {}; return d; },
  huk: b => 9 + b, bey: b => [b * 2 - 2, b * 2 - 1],
  t: i => Date.now() / 1000 + i * 137,
  ep(i) { return Math.floor(this.t(i) / DYRB[i].per); },
  kal(i) { const p = DYRB[i].per; return p - this.t(i) % p; },
  gun(i) { return Math.max(0, DYHAK - (this.d.gn[i] | 0)); },
  olu(i) { const ep = this.ep(i); if (this.d.o[i] === ep) return true; const b = this.L[i], F = [b?.alive && b.ep === ep ? b.mineF : 0]; for (const p of Net.peers.values()) F.push(Ada.pay(p, i + DYAG, ep)); return payTop(F) >= 1; },
  oner: i => Math.round(Sg.seviye(DYRB[i].lv * .98) * (DYRB[i].h ? .6 : .5)),
  oran(i) {
    const tam = this.gun(i) > 0, k = tam ? 1 : 1 / 3;
    const oranlar = Sira.kat(DYO[DYRB[i].h ? 1 : 0].map(v => +(v * k).toFixed(1)));
    // Yarım şansı tek kez uygula. Kart, künye ve çekiliş aynı tabloyu okur.
    return tam ? oranlar : oranlar.map(v => v / 2);
  },
  yer(i) { const B = DYRB[i]; if (B.h) return ARENAS.find(a => a.k === B.k); return DYRY[B.k] || (this.Y ||= {})[B.k] || (this.Y[B.k] = this.ara(i)); },
  /** beyin düzlüğü: kendi diyarında, seviyesine yakışan uzaklıkta en düz ve en açık yer */
  ara(i) {
    const B = DYRB[i], b = BIO[B.bi], R0 = i % 2 ? 470 : 330, UZ = [...Object.values(DYRY), ...Object.values(this.Y || {})]; let e = null, ep = 1e9;
    for (let r = R0 - 70; r <= R0 + 70; r += 7) for (let k = -30; k <= 30; k++) {
      const a = b.a + k * .017, x = Math.cos(a) * r, z = Math.sin(a) * r, h = groundH(x, z); if (h < 1.6 || biomeAt(x, z) !== B.bi || !DAG.bos(x, z, 16) || Otlak.ic(x, z, 19) || !Yol.acik(x, z)) continue; if (W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.2 + 20) || ARENAS.some(M => dist2(x, z, M.x, M.z) < M.r * 1.5 + 24) || Tug.yerler().some(T => dist2(x, z, T.x, T.z) < 26) || GZY.some(g => dist2(x, z, g[0], g[1]) < 26) || UZ.some(u => dist2(x, z, u.x, u.z) < 70)) continue;
      let mn = h, mx = h, yo = 0, co = 0; for (let s = 0; s < 16; s++) for (const q of [6, 11, 15]) { const X = x + Math.cos(s * TAU / 16) * q, Z = z + Math.sin(s * TAU / 16) * q, y = groundH(X, Z); mn = Math.min(mn, y); mx = Math.max(mx, y); yo = Math.max(yo, roadAt(X, Z)); if (!COL.free(X, Z, 1.2)) co++; } if (yo > .1) continue;
      const p = (mx - mn) * 1.6 + co * .22 + Math.abs(r - R0) * .012; if (p < ep) { ep = p; e = { x: Math.round(x), z: Math.round(z), r: 15, p: +p.toFixed(2) }; }
    }
    return e || { x: b.x * R0, z: b.z * R0, r: 15 };
  },

  /* ---------- hükümdarın meydanı ---------- */
  kurM(b) {
    const A = ARENAS.find(a => a.dy === b), g = new THREE.Group(), an = BIO[b].a, ca = Math.cos(an), sa = Math.sin(an), Y = walkH(A.x, A.z), c = DYRB[this.huk(b)].c, q = new GB(), yr = (R, u) => [A.x + Math.cos(an + u) * R, A.z + Math.sin(an + u) * R];
    const D = [0, { s: ['gizli_sutun1', 7.6], hy: 'anit_kagan', z: '#e9dcc4', al: '#e3b04b' }, { s: ['zindan_tas_sutun', 7.2], hy: 'orman_tapinak', z: '#c9d2b0', al: '#8adf8a' }, { s: ['gizli_sutun2', 7.8], hy: 'zindan_tas_heykel', z: '#e6cdb8', al: '#d9a0ff' }, { s: ['zindan_ayaz_sutun', 8], hy: 'zindan_ayaz_heykel', z: '#cfe2f4', al: '#8fe0ff', kp: 'zindan_ayaz_kapi' }, { s: ['zindan_demir_sutun', 8], hy: 'zindan_demir_heykel', z: '#5a4448', al: '#ff7a2a', kp: 'zindan_demir_kapi' }][b];
    q.add(cyl(1, 1.03, 64), { p: [A.x, Y - .2, A.z], s: [20.5, .5, 20.5], c: D.z, tx: [LAY.parke, 0, .22] }); for (const [r, e] of [[6.5, .5], [13.2, .35], [20.2, .7]]) q.add(torus(.011, 88), { p: [A.x, Y + .07, A.z], r: [PI / 2, 0, 0], s: r, c: D.al, e });
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, u = i % 3 ? 1.6 : 4.4; q.add(octa(), { p: [A.x + Math.sin(a) * (6.9 + u / 2), Y + .06, A.z + Math.cos(a) * (6.9 + u / 2)], r: [0, a, 0], s: [i % 3 ? .14 : .34, .03, u / 2], c: D.al, e: .45 }); }
    for (let i = 0; i < 5; i++) { const w = 7.4 - i * 1.1; q.add(box(), { p: [A.x + ca * (17.8 + i * .55), Y + .12 + i * .3, A.z + sa * (17.8 + i * .55)], r: [0, -an, 0], s: [4.6 - i * .5, .34, w], c: D.z, tx: [LAY.parke, 0, .3] }); }
    const m = new THREE.Mesh(q.build(), World.pm); m.receiveShadow = true; g.add(m);
    for (let i = 0; i < 10; i++) { const [x, z] = yr(22.6, .42 + (i + .5) / 10 * (TAU - .84) + PI), h = walkH(x, z); Yapi.koy(g, D.s[0], { p: [x, h - .15, z], a: -an - i, s: D.s[1], isi: 1.1, lod: 0 }); COL.add(x, z, .95, h + D.s[1]); }
    for (const s of [-1, 1]) { const [x, z] = yr(19.4, s * .42), h = walkH(x, z); Yapi.koy(g, D.hy === 'orman_tapinak' || D.hy === 'anit_kagan' ? 'esik_mangal' : D.hy, { p: [x, h - .05, z], a: -an - PI / 2, s: D.hy === 'orman_tapinak' || D.hy === 'anit_kagan' ? 2.6 : 5.6, isi: 1.2, lod: 0 }); COL.add(x, z, 1.1, h + 4); const [X, Z] = yr(23.4, PI + s * .30), H = walkH(X, Z); Yapi.koy(g, 'esik_mangal', { p: [X, H - .05, Z], a: 0, s: 2.6, isi: 1.5, lod: 0 }); COL.add(X, Z, .9, H + 2.4); }
    { const [x, z] = yr(20.6, 0), h = Y + 1.3; Yapi.koy(g, 'gizli_taht', { p: [x, h, z], a: -an - PI / 2, s: 5.4, isi: .7, lod: 0 }); COL.add(x, z, 2.2, h + 5); const [X, Z] = yr(25.5, 0), H = walkH(X, Z); Yapi.koy(g, D.kp || D.hy, { p: [X, H - .2, Z], a: -an - PI / 2, s: 11, isi: .9, lod: 0 }); COL.add(X, Z, 3, H + 9); }
    G.scene.add(g); return { g, A };
  },

  /* ---------- her adım ---------- */
  adim(dt) {
    const p = G.pl; if (!p) return; const P = p.pos; if (ADA.on || KULE.on || ZIN.on || OTG.on || Math.hypot(P.x, P.z) > W.R + 30) { this.bosalt(); return; } this.kt -= dt; const f = this.fk = (this.fk || 0) + 1; if (this.sav && !this.sav.alive) this.sav = null;
    if (f % 20 === 0) for (let b = 1; b < 6; b++) { const A = ARENAS.find(a => a.dy === b), d = dist2(P.x, P.z, A.x, A.z), M = this.M[b]; if (!M && d < 210) this.M[b] = this.kurM(b); else if (M) M.g.visible = d < 260; }
    for (let i = 0; i < DYRB.length; i++) {
      let b = this.L[i]; const y = this.yer(i), q = dist2(P.x, P.z, y.x, y.z); if (!b) { if ((f + i * 4) % 30 || q > 120 || this.olu(i)) continue; b = this.L[i] = new DiyarBoss(i, this.ep(i)); if (q < 90) Fx.pillar(V3(y.x, walkH(y.x, y.z), y.z), 3, 22, DYRB[i].c, 1.6); if (q < 50) Snd.fx('roar', .7); continue; }
      if (q > 150 && b.alive && !(b.mineF > 0 && G.now - b.vt < 20)) { this.at(i); continue; } const ep = this.ep(i); if (b.alive && b.ep !== ep) { b.ep = ep; if (b.mineF) this.kir = 1; }
      const at = q < 46 || !b.alive ? 1 : q < 80 ? 2 : 4; b.b.setLod(lodSec(Rn.cam.position.distanceTo(b.pos), b.h)); if ((f + i) % at) continue; if (b.alive && b.mineF > 0 && G.now - b.vt > 40) { b.mineF = 0; this.kir = 1; UI.toast(_t('fpswokq', '{0} yerine döndü, canı doldu', b.name)); } if (!b.update(dt * at)) this.L[i] = null;
    }
    /* diyarda gezerken: hükümdar uyanınca haber */
    if ((this.ht = (this.ht || 0) - dt) < 0) { this.ht = 2; const bi = G.bi; if (bi > 0 && bi < 6 && G.S.q > 3) { const i = this.huk(bi), e = this.ep(i), k = i + ':' + e; if (this.hb !== k && !this.olu(i)) { this.hb = k; const B = DYRB[i]; UI.chat('', _t('oj8e46g', '{0} {1} meydanında uyandı', B.ad, BIO[bi].ad), 'sys'); } } }
  },
  at(i) { const b = this.L[i]; if (!b) return; if (b.mineF) this.kir = 1; b.alive = false; b.b.dispose(); this.L[i] = null; if (this.sav === b) this.sav = null; },
  bosalt() { for (let i = 0; i < this.L.length; i++) this.at(i); for (const M of this.M) if (M) M.g.visible = false; },
  pay() { if (!this.kir || this.kt > 0) return null; this.kir = 0; this.kt = .3; const a = []; for (let i = 0; i < DYRB.length; i++) { const b = this.L[i]; if (b && b.mineF > 0) a.push([i + DYAG, b.ep, +b.mineF.toFixed(4)]); else if (this.sonP?.[i] && this.sonP[i][1] === this.ep(i)) a.push(this.sonP[i]); } return a.slice(-4); },
  yakin(r = 40) { let b = null, bd = r; for (const q of this.L) if (q?.alive) { const d = dist2(q.pos.x, q.pos.z, G.pl.pos.x, G.pl.pos.z); if (d < bd) { bd = d; b = q; } } return b; },

  /* ---------- ödül ---------- */
  dustu(b) {
    const i = b.i, B = b.B, D = this.d, S = G.S, P = b.pos.clone(); (this.sonP ||= {})[i] = [i + DYAG, b.ep, +b.mineF.toFixed(4)]; D.o[i] = b.ep; this.kir = 1; Fx.boom(P, 9, B.c); if (b.mineF < .02) { if (b.mineF > 0) UI.toast(_t('9v9f8xa', '{0} devrildi. Ödül için en az %2 hasar gerekir', B.ad)); return; }
    const O = this.oran(i), tam = this.gun(i) > 0, lv = Math.min(b.lv, S.lvl + 3), az = clamp(1 - Math.max(0, S.lvl - b.lv - 8) * .06, .3, 1), ilk = !D.y[i]; D.y[i] = (D.y[i] | 0) + 1; D.gn[i] = (D.gn[i] | 0) + 1; S.stat.dyr = (S.stat.dyr | 0) + 1; if (B.h) S.stat.dyh = (S.stat.dyh | 0) + 1;
    UI.banner(_t('qpvavdv', '{0} yenildi', B.ad), ilk ? _t('f5mrp0l', 'İlk yenişin. {0} adını öğrendi', BIO[B.bi].ad) : _t('zkczyu0', '{0}. yenişin', D.y[i]), 'boss'); Muz.zafer(); G.addXp(dkXp(lv, (B.h ? 6 : 3.5) * (tam ? 1 : .3)) * az); G.gold((90 + b.lv * 30) * (B.h ? 3.2 : 1.8) * (tam ? 1 : .3), P); if (tam) { S.dust += B.h ? 2 : 1; Gelis.dus(B.h ? 3 : 1, B.h ? 1 : 0); Gelis.mal(B.h ? 8 : 4, B.h ? 7 : 3); if (B.h || rnd() < .35) Dukkan.ver('mus', 1, 1); }
    const w = [Math.max(0, 100 - O.reduce((x, y) => x + y, 0)), ...O]; let r = rnd() * 100, c = 0; while (c < 3 && r > w[c]) r -= w[c++]; if (c) setTimeout(() => { const it = G.item(pick(rnd, Object.keys(SLOT)), Math.max(1, lv), c - 1); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.bs = B.k; G.give(it, P); G.save(1); }, 1300);
    G.prog('dyr', B.k); G.saveLB(); G.save(1); UI.dirty = 1;
  },

  /* ---------- gidiş ---------- */
  git(i) { const y = this.yer(i), B = DYRB[i]; if (!Kapi.acik(B.bi)) { UI.toast(_t('iq8mc4s', '{0} kapısı daha uyanmadı. {1}. seviyede açılır, yürüyerek de gidebilirsin', BIO[B.bi].ad, sev(Kapi.sv(B.bi))), 'warn'); } else if (!Isin.gec(() => this.git(i))) return; this.is = i; const r = Math.hypot(y.x, y.z), k = (r - y.r - 7) / r; UI.close(); if (Kapi.acik(B.bi)) UI.tp(y.x * k, y.z * k); else { UI.auto(0); G.way = { x: y.x * k, z: y.z * k }; } },
  harita(g, f, sc, big) {
    if (ADA.on || ZIN.on || KULE.on) return; g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < DYRB.length; i++) { const B = DYRB[i], y = this.yer(i); if (!big && dist2(y.x, y.z, G.pl.pos.x, G.pl.pos.z) > 96) continue; const [x, Y] = f(y.x, y.z), r = (big ? B.h ? 6.6 : 4.4 : B.h ? 5 : 3.6) * sc, ol = this.olu(i); g.beginPath(); for (let k = 0; k < 10; k++) { const a = -PI / 2 + k * PI / 5, q = k % 2 ? r * .52 : r; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, Y + Math.sin(a) * q); } g.closePath(); g.lineWidth = 1.1 * sc; g.strokeStyle = 'rgba(40,6,14,.92)'; g.fillStyle = ol ? 'rgba(200,190,180,.55)' : B.h ? '#ff3a2a' : '#ff9a3a'; g.stroke(); g.fill(); } g.restore();
  },
  isik() { const S = G.S; return S.q > 3 && DYRB.some((B, i) => B.lv <= S.lvl + 1 && B.lv >= S.lvl - 6 && this.gun(i) > 0 && !this.olu(i)); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const f = G.foes; G.foes = function () { const a = f.call(this); for (const b of Dyr.L) if (b?.alive && dist2(b.pos.x, b.pos.z, this.pl.pos.x, this.pl.pos.z) < 60) a.push(b); return a; };
  const bs = G.bos; G.bos = function (r = 60) { return bs.call(this, r) || (Arena.on || ADA.on || KULE.on || ZIN.on ? null : Dyr.yakin(r)); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Dyr.adim(dt); return r; };
  const nb = Ada.bildir; Ada.bildir = function () { const a = nb.call(this), b = Dyr.pay(); return a || b ? [...(a || []), ...(b || [])] : null; };
  const mr = UI.marks; UI.marks = function (g, f, sc, big) { mr.call(this, g, f, sc, big); Dyr.harita(g, f, sc, big); };
  /* bossun yanında Oto'ya basan onunla savaşmak istiyordur */
  const ot = UI.auto; UI.auto = function (v, ...x) { const r = ot.call(this, v, ...x), b = G.pl && Dyr.yakin(34); Dyr.sav = G.auto && b ? b : null; return r; };
}

/* ---------- Bosslar sayfasının ilk sekmesi ---------- */
{
  const A = PAN.ada, dy = U_ => U_.tab === 'dyr', yz = v => v.toLocaleString(YER), im = B => B.h ? rsm(B.im) : Icon.mob(B.m), yk = i => Dyr.olu(i) ? _t('m9l08yo', '{0} sonra', esur(Dyr.kal(i))) : _t('mygx4ve', 'Uyanık');
  const D_ = {
    sec(U_) { if (U_.st.dy === undefined) { const S = G.S; let i = 0; DYRB.forEach((B, k) => { if (B.lv <= S.lvl + 2 && B.lv >= DYRB[i].lv) i = k; }); U_.st.dy = Dyr.L.findIndex(b => b?.alive && b.mineF > 0) >= 0 ? Dyr.L.findIndex(b => b?.alive && b.mineF > 0) : i; } return U_.st.dy; },
    body(U_) {
      const S = G.S, i = this.sec(U_), B = DYRB[i], b = B.bi, O = Dyr.oran(i), D = Dyr.d, sg = G.power(), on = Dyr.oner(i), tam = Dyr.gun(i) > 0, bos = Math.max(0, +(100 - O.reduce((a, b) => a + b, 0)).toFixed(3)), L = [...Dyr.bey(b), Dyr.huk(b)];
      return `<div class="dyd" role="tablist">${BIO.slice(1).map((q, k) => `<button data-a="dyb" data-v="${k + 1}" class="${b === k + 1 ? 'sel' : ''}" aria-pressed="${b === k + 1}"><b>${q.ad}</b><small>${sev(DYRB[Dyr.bey(k + 1)[0]].lv)} – ${sev(DYRB[Dyr.huk(k + 1)].lv)}</small></button>`).join('')}</div>
<div class="adl dyl">${L.map(k => { const q = DYRB[k], u = Dyr.olu(k); return `<button data-a="dys" data-v="${k}" class="${k === i ? 'sel' : ''} ${u ? 'uy' : ''}" aria-pressed="${k === i}" style="--c:${q.c}"><img alt="" src="${im(q)}"><b>${q.ad}</b><small class="${q.lv > S.lvl + 4 ? 'zor' : ''}">${_t('ezb984m', '{0}. seviye', sev(gokLv(q.lv, .9)))}</small><small class="du" data-k="${k}">${yk(k)}</small></button>`; }).join('')}</div>
<div class="det etk" style="--c:${B.c}"><h4>${B.ad} <small class="note">${B.h ? _t('ledw1vn', 'Diyarın hükümdarı') : _t('b93t143', 'Diyar beyi')}</small></h4><p>${B.un}. ${B.ip}</p><p class="note">${_t('xyf1gg8', '<b>{0}</b> · {1} dakikada bir doğar', adaTip(B), Math.round(B.per / 60))}</p><p class="note">${_t('q3mkqbm', 'Önerilen SG <b {0}>{1}</b> · seninki {2}', ` class="${sg >= on ? 'up' : 'dn'}"`, Sg.yaz(on), Sg.yaz(sg))}</p><div class="row"><button class="btn gold" data-a="dyg" data-v="${i}">${Kapi.acik(b) ? _t('oxw4hcl', 'Yanına ışınlan') : _t('njpg7ad', 'Yola çık')}</button></div></div>
<h3>${_t('3l68x9b', 'Ne düşürür')}</h3><ul class="dyo"><li>${_t('i89f0t6', '<b>Altın</b>')}<span>${!tam ? _yz(30) : B.h ? _t('nel6euu', 'Bol') : _t('t2mdfsn', 'Orta')}</span></li>${tam ? `<li>${_t('xwp9qmo', '<b>Takı taşı</b>')}<span>${B.h ? _t('355heyc', '3 adet') : _t('oqj6g92', '1 adet')}</span></li><li>${_t('xp3lmqw', '<b>Örs muskası</b>')}<span>${B.h ? _t('khd5h3p', 'Kesin') : '%35'}</span></li><li>${_t('mjohlgf', '<b>Düş tozu</b>')}<span>${B.h ? 2 : 1}</span></li>` : ''}</ul>
<div class="oran">${[2, 1, 0].map(r => `<div style="--c:${RAR[r].c};--k:${O[r] / 60}"><span>${_t('fvgfd0f', '{0} eşya', RAR[r].ad)}</span><i></i><b>${_yz(yz(O[r]))}</b></div>`).join('')}<div style="--c:#8a7a70;--k:${bos / 100}"><span>${_t('xxgj6v8', 'Eşya düşmez')}</span><i></i><b>${_yz(yz(bos))}</b></div></div>
<p class="note">${_t('qotiip8', 'Diyar bossları efsanevi eşya düşürmez. {0} {1}', Dyr.gun(i) ? _t('2nc7adg', 'Bugün tam ödüllü <b>{0}</b> yenişin kaldı.', Dyr.gun(i)) : _t('p60msn6', 'Bugünkü tam ödülleri aldın. Yarına dek altın ve deneyimin %30’unu alırsın. Eşya şansı azalır.'), D.y[i] ? _t('1u21t1v', 'Bugüne dek {0} kez yendin.', D.y[i]) : '')}</p>`;
    },
    after(U_, b) { const t = setInterval(() => { if (UI.cur !== 'ada' || !b.isConnected || !$('.dyl', b)) { clearInterval(t); return; } $$('.dyl .du', b).forEach(e => { const k = +e.dataset.k, s = yk(k); if (e.textContent !== s) { e.textContent = s; e.parentNode.classList.toggle('uy', Dyr.olu(k)); } }); }, 1000); },
    alt(U_) { const i = this.sec(U_); return `<div class="alt"><small>${_t('qq3cmxi', '{0}. seviye · SG {1}', sev(gokLv(DYRB[i].lv, .9)), Sg.kisa(Dyr.oner(i)))}</small><button class="btn gold" data-a="dyg" data-v="${i}">${Kapi.acik(DYRB[i].bi) ? _t('97z3pj9', 'Işınlan') : _t('njpg7ad', 'Yola çık')}</button></div>`; },
    stage(U_) {
      const B = DYRB[this.sec(U_)]; let t = 2; const b = B.h ? new Hukum(Object.assign({}, B, { sc: 1 })) : new Beast(B.m, 1); if (B.t) b.u.uTint?.value.set(B.t);
      return [{ root: b.root, h: b.h * 1.04, b: b.H || b, update: dt => { b.update(dt, { mv: 0 }); if ((t -= dt) < 0 && !b.act) { t = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.5); } }, dispose: () => b.dispose() }, { h: b.h * 1.14, w: Math.max(1.7, b.h * 1.15), c: B.c, yaw: .3, im: B.h ? rsm(B.im) : rsm('m_' + B.m) }, B.ad, Dil.tr(B.ad).toLocaleLowerCase('tr').split(' ')[0]];
    }
  };
  for (const k of ['body', 'after', 'alt', 'stage']) { const o = A[k]; A[k] = function (U_, ...x) { return dy(U_) ? D_[k](U_, ...x) : o.call(this, U_, ...x); }; } A.tabs.unshift(['dyr', _t('41kfxrj', 'Diyar bossları')]);
  { const m = SYF.find(q => q.k === 'boss'); if (m) m.s.unshift(['ada', 'dyr', _t('wk3ca5o', 'Diyar'), 'map']); }
  Object.assign(ACT, { dyb(v, U_) { U_.st.dy = (L => { let i = L[0]; for (const k of L) if (DYRB[k].lv <= G.S.lvl + 2) i = k; return i; })([...Dyr.bey(+v), Dyr.huk(+v)]); UI.redraw(1); }, dys(v, U_) { U_.st.dy = +v; UI.redraw(1); }, dyg(v) { Dyr.git(+v); } });
}
UNV.push(
  { k: 'dyr1', g: 'savas', r: 1, ad: _t('6lr911l', 'Diyar Gezgini'), s: _t('1gdczqb', 'Bir diyar bossu yen'), n: 1, h: S => S.stat.dyr || 0, o: { atk: 1, hp: 1 } },
  { k: 'dyr30', g: 'savas', r: 3, ad: _t('kqzr8qi', 'Bey Deviren'), s: _t('er8gfqd', '30 diyar bossu yen'), n: 30, h: S => S.stat.dyr || 0, o: { atk: 3, crit: 1, au: 5 } },
  { k: 'dyr5', g: 'savas', r: 4, ad: _t('8yipkim', 'Beş Tahtın Fatihi'), s: _t('7wd546g', 'Beş hükümdarı da yen'), n: 5, h: S => Object.keys(S.dyr?.y || {}).filter(k => +k > 9).length, o: { atk: 5, hp: 5, def: 2 } }
);
