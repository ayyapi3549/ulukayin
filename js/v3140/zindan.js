'use strict';
/* ==================== YERALTI ZİNDANLARI: tek başına ya da dört dosta kadar ==================== */
/* Üç oda, beş dalga, sonunda bir bey. Herkes kendi telefonunda oynatır; canları, herkesin verdiği hasar
   oranlarının toplamı belirler. Böylece sunucu olmadan aynı yaratığa birlikte vurulur.
   Giriş numarası (id) bütün dalgaları belirler, sonradan gelen de aynı dalgayı bulur. */
const ZINB = [
  { k: 'balbal', can: .5, vur: .6, m: 'balbalbey', ad: _t('goehmu2', 'Taş İni'), bad: _t('edkpzp1', 'Balbal Bey'), nin: _t('47aud5v', 'Balbal Bey’in'), un: _t('4bfiile', 'Bin yıldır nöbet tutan taş'), s: _t('i76rt59', 'Taşlar kıpırdıyor. İçeride bir bey uyanmış.'), ac: 8, lv: 10, sc: 2.15, c: '#ffb04a', t: ['#ffffff', '#ffa03a'], ks: ['haydut', 'engerek', 'tasbebek'], us: 'tasbebek', sira: ['vur', 'dalga', 'yagmur', 'yavru'], fis: 1, yav: ['engerek', 'haydut'], ip: _t('uapy9hl', 'Yere vurunca dalgalar dışa yürür. Dalga geçince içeri gir.'), z: [LAY.kaya, '#d8c4a8', '#b0987c', '#8a7258'], sis: [.075, .047, .03], hem: [1, .85, .68], ses: .8 },
  { k: 'ayaz', can: .95, vur: .9, m: 'ayazkagan', ad: _t('aw67a50', 'Ayaz Kuyusu'), bad: _t('a9ptqry', 'Ayaz Kağan'), nin: _t('pfljqs4', 'Ayaz Kağan’ın'), un: _t('o0tzvwr', 'Kışı kuyuya saklayan'), s: _t('n70rvmb', 'Kuyunun dibinde kış hiç bitmiyor.'), ac: 22, lv: 25, sc: 2.3, c: '#7ad0ff', t: ['#ffffff', '#5ac0ff'], ks: ['buzkurdu', 'karakon', 'buzkurdu'], us: 'ayi', sira: ['halka', 'yagmur', 'atil', 'dalga'], fis: 1, yav: ['buzkurdu', 'karakon'], ip: _t('nh3o3zr', 'Halka çizince dibine gir, kenarda kalan donar.'), z: [LAY.kaya, '#c4d8ec', '#8caccc', '#6484a4'], sis: [.03, .06, .1], hem: [.7, .88, 1.08], ses: 1.1 },
  { k: 'abra', can: 1.6, vur: 1.2, m: 'abra', ad: _t('tfjpiwu', 'Demir Zindan'), bad: _t('afjwrdr', 'Abra'), nin: _t('afoxb2v', 'Abra’nın'), un: _t('m110zuf', 'Yeraltı denizinin yılanı'), s: _t('v6b6nf1', 'Erlik’in tutsakları burada bekler. Kapıyı Abra tutar.'), ac: 38, lv: 41, sc: 1.75, c: '#ff5a2a', t: ['#ffffff', '#ff3a1a'], ks: ['kormos', 'tazi', 'kormos'], us: 'tazi', sira: ['cizgi', 'atil', 'halka', 'yagmur', 'yavru'], yav: ['tazi', 'kormos'], ip: _t('1mlivi1', 'Dört yana ışın salar, ardından atılır. Hiç durma.'), z: [LAY.kaya, '#c0a49c', '#98706a', '#74484a'], sis: [.075, .024, .02], hem: [1.05, .74, .64], ses: .6 },
  /* özel zindanlar: her biri tek bir şey verir. zk: duvar takımı, oz: verdiği */
  { k: 'altin', oz: 'altin', zk: 0, can: .8, vur: .8, m: 'hazine', ad: _t('b8pskj4', 'Ejder Hazinesi'), bad: _t('vla6rej', 'Hazine Ejderi'), nin: _t('prn3jqz', 'Hazine Ejderi’nin'), un: _t('dgjqhr5', 'Altının üstünde uyuyan'), s: _t('ujw9glc', 'Yalnız altın düşer. Bol bol.'), ac: 12, lv: 14, sc: 1.9, c: '#ffcf3a', t: ['#ffe6a0', '#ffb400'], ks: ['tasbebek', 'haydut', 'tasbebek'], us: 'tasbebek', sira: ['atil', 'dalga', 'cizgi', 'yagmur'], yav: ['haydut'], ip: _t('2wmed7p', 'Atılmadan önce yere çöker. Yana yuvarlan.'), z: [LAY.kaya, '#d8c4a0', '#a88a62', '#7c6244'], sis: [.060, .042, .022], hem: [1.0, .88, .70], ses: .7 },
  { k: 'tas', oz: 'tas', zk: 1, can: 1, vur: .9, m: 'billur', ad: _t('9mijqck', 'Billur Ocağı'), bad: _t('ty56w5w', 'Billur Dev'), nin: _t('0iuxcfi', 'Billur Dev’in'), un: _t('8su7noh', 'Damarında taş yürüyen'), s: _t('tp9fc2k', 'Yalnız takı taşı düşer.'), ac: 16, lv: 18, sc: 1.55, c: '#c07aff', t: ['#e6d0ff', '#a050ff'], ks: ['buzkaya', 'kivilcim', 'buzkaya'], us: 'buzkaya', sira: ['vur', 'dalga', 'halka', 'yagmur'], fis: 1, yav: ['kivilcim'], ip: _t('0cwdtnz', 'Yumruğu yeri çatlatır. Dalga geçince içeri gir.'), z: [LAY.kaya, '#cdb8e4', '#9680b4', '#6a5688'], sis: [.055, .032, .095], hem: [.92, .80, 1.14], ses: .55 },
  { k: 'efsane', oz: 'efsane', zk: 2, can: 1.9, vur: 1.25, m: 'golge', ad: _t('rpqclap', 'Efsane Mahzeni'), bad: _t('16b14pa', 'Karaş’ın Gölgesi'), nin: _t('fgbnlst', 'Mahzenin'), un: _t('t74phnr', 'Efsaneleri kilitli tutan'), s: _t('1q32vq7', 'Yalnız efsanevi eşya düşer.'), ac: 40, lv: 42, sc: 1.95, c: '#ff9a2a', t: ['#ffd8b0', '#ff8a1a'], ks: ['kormos', 'demirer', 'kormos'], us: 'demirer', sira: ['vur', 'cizgi', 'atil', 'halka', 'yagmur'], yav: ['kormos', 'tazi'], ip: _t('q60ec9a', 'Vuruşları hızlı ve ağır. Halkanın dibinde durma.'), z: [LAY.kaya, '#b89c94', '#86686a', '#5e4448'], sis: [.075, .034, .016], hem: [1.1, .82, .62], ses: .65 }
];
/** özel zindanların hakkı: ilk ikisi günde iki kez, Mahzen haftada üç kez. Biriktirilmez */
const ZOH = { altin: 2, tas: 2, efsane: 3, akin: 2 }, ZOE = [14, 20, 28], ZOK = 6;
const ZINK = [[_t('122e1k5', 'Olağan'), 1, 0, [0, 80, 18.3, 1.6, .1]], [_t('bw9o9k', 'Zor'), 1.3, 6, [0, 64, 31.6, 4, .4]], [_t('n0udhhx', 'Yiğit'), 1.65, 12, [0, 42, 48.2, 8.4, 1.4]]], ZING = 3, ZINT = 9, ZINS = 480;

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
  constructor(R) { const B = R.B, o = ZIN.ODA[2]; super(B.k, R.no, 1, { B: Object.assign({ c: B.c, bi: 5 }, B, { ad: B.bad, r: B.g ? B.sc * .42 : bossR(B.m) * B.sc * 1.05 }), A: { x: o.x, z: o.z - (B.oz === 'akin' ? 2 : 5), r: o.r - 3 } }); this.R = R; this.lv = this.mlv = R.lv; this.gor = 40; this.don = 46; this.gez = o.r * .55; this.ry = 0; this.b.u.uTint?.value.set(B.oz ? '#ffffff' : B.t[0]); this.zin = 1; }
  soloHp() { return (this.sg ||= this.canL(BOSN.zindan) * this.R.B.can) * (.85 + .15 * this.R.kat) * Zindan.kisiK(); }
  frac() { return clamp(1 - this.mineF - Zindan.payi(99), 0, 1); }
  bildir() { }
  atkPl(k) { this.vurL(k, .8 * this.R.kat * this.R.B.vur); }
  dustu() {
    for (const m of G.mobs) if (m.alive && m.zinBey === this) m.die(0, 1);
    Zindan.bitti();
  }
}

const Zindan = {
  R: null, g: null,
  get on() { return this.R ? 1 : 0; },
  get d() { const S = G.S, d = S.zin && typeof S.zin === 'object' ? S.zin : (S.zin = {}); Birik.don(d, ZING, ZINT); d.t |= 0; if (!d.y || typeof d.y !== 'object') d.y = {}; if (!d.r || typeof d.r !== 'object') d.r = {}; return d; },
  kalan() { return Birik.kalan(this.d, ZING + Yar.hak()); },
  /** 62. iç seviyeden sonra Demir Zindan'ın en zor kademesi oyuncuyla birlikte derinleşir */
  seviye: (i, k) => Math.max(ZINB[i].lv + ZINK[k][2], i === 2 ? (G.S?.lvl || 1) - 8 + k * 4 : i > 2 ? (G.S?.lvl || 1) - 6 + k * 3 : 0),
  oner(i, k) { return Math.round(Sg.seviye(this.seviye(i, k)) * .5 * (1 + k * .22)); },
  /** özel zindanın kalan hakkı */
  ozd() { const d = this.d, o = d.oz && typeof d.oz === 'object' ? d.oz : (d.oz = {}), g = gunK(), h = haftaK(); if (o.g !== g) { o.g = g; o.altin = o.tas = o.akin = 0; } if (o.h !== h) { o.h = h; o.efsane = 0; } o.kr |= 0; return o; },
  ozk(k) { return Math.max(0, ZOH[k] - (this.ozd()[k] | 0)); },
  /** özel zindandayken v türü kazanç bastırılır mı: her zindan yalnız kendi ganimetini verir */
  tek(v) { const o = this.R?.B.oz; return !!o && o !== v; },
  bas(i) { if (ZINB[i].oz) return G.S.lvl >= ZINB[i].ac; return Takvim.acik(['zindan', 'ayaz', 'demir'][i], G.S.lvl >= ZINB[i].ac); },
  ne(i) { return ZINB[i].oz || G.S.tk?.e ? _t('min07ur', '{0}. seviyede açılır', sev(ZINB[i].ac)) : _t('50lxcl2', '{0}. gün açılır', Takvim.kilit(['zindan', 'ayaz', 'demir'][i])); },
  acik(i, k) { return this.bas(i) && (!k || (this.d.y[i + '.' + (k - 1)] | 0) > 0); },

  /* ---------- dostlar ---------- */
  /** ağdan gelen durum: [giriş, adım, [[no, pay, x, z]…]] */
  ag(p) { const q = p?.d?.zn; return this.R && Array.isArray(q) && q[0] === this.R.id ? q : null; },
  esler() { if (this.eT === G.now && this.eL) return this.eL; this.eT = G.now; const L = []; for (const p of Net.peers.values()) { const q = this.ag(p); if (q) L.push([p.id, q, G.others.get(p.id)]); } return this.eL = L.slice(0, this.R?.B.oz === 'akin' ? GRN - 1 : 3); },
  uyeler() { return [G.pl, ...this.esler().map(e => e[2]).filter(o => o && dist2(o.pos.x, o.pos.z, ZIN.x, ZIN.z - 50) < 120)]; },
  kisiK() { const n = this.esler().length; return this.R?.B.oz === 'akin' ? n ? 1 + n * .8 : 2.2 : 1 + n * .7; },
  /** dostların bu yaratıktaki payı; bağlantısı kopanın verdiği hasar sayılmaya devam eder */
  payi(j) { const R = this.R; if (!R) return 0; if (R.hfA !== R.adim) { R.hfA = R.adim; R.hf = {}; } for (const [id, q] of this.esler()) { if (q[1] > R.adim) return 9; if (q[1] === R.adim && Array.isArray(q[2])) for (const e of q[2]) if (Array.isArray(e) && e[0] === j) { const k = id + '|' + j; R.hf[k] = Math.max(R.hf[k] || 0, num(e[1], 0, 2, 0)); } } let f = 0; for (const k in R.hf) if (k.endsWith('|' + j)) f += R.hf[k]; return f; },
  /** yaratıkların yerini numarası en küçük oyuncu belirler */
  yer(j) { const R = this.R, L = this.esler(), ben = G.peerId(); let b = null; for (const e of L) if (e[1][1] === R.adim && e[0] < ben && (!b || e[0] < b[0])) b = e; if (!b || !Array.isArray(b[1][2])) return null; for (const e of b[1][2]) if (Array.isArray(e) && e[0] === j && e.length > 3) return [ZIN.x + num(e[2], -40, 40, 0), ZIN.z + num(e[3], -160, 40, 0)]; return null; },
  bildir() { const R = this.R; if (!R || !ZIN.on) return null; const L = [], r1 = v => Math.round(v * 2) / 2; for (const m of R.ML) L.push(m.alive ? [m.j, +m.pay.toFixed(3), r1(m.pos.x - ZIN.x), r1(m.pos.z - ZIN.z)] : [m.j, 2]); if (R.boss) L.push([99, +R.boss.mineF.toFixed(4), +(R.boss.gezF || 0).toFixed(3)]); return [R.id, R.adim, L.slice(0, 12)]; },

  /* ---------- yer ---------- */
  paket(i) { return 'zindan_' + ['tas', 'ayaz', 'demir'][ZINB[i].zk ?? i]; },
  hazirla(R, sonOda) {
    const B = R.B;
    // Grup doğrudan son odaya girer. Diğerlerinde ilk iki dalgada
    // gerekmeyen bossun 75 saniyelik önbellek süresini girişte başlatma.
    const L = sonOda ? [...Boss.modeller(B), ...B.yav.map(mMod)] : [...B.ks, B.us].map(mMod);
    return Mdl.hazirla(L, () => this.R === R && !R.cikiyor && !R.son && (sonOda || R.adim < 4));
  },
  kur(i) {
    if (this.g?.i === i) {
      // Önceki zaferin açık kapıları, yeniden girişte fiziksel sınırla aynı anda kapansın.
      for (const k of this.ka) {
        k.material.opacity = .4;
        k.userData.kp.position.y = 0;
        k.visible = k.userData.kp.visible = true;
      }
      return;
    }
    // Yalnız doğrudan buraya eklediğimiz ağlar bu alana aittir. Yapi gruplarının
    // altındaki Cvr geometrileri, World.pm ve kapı dokusu ortak kullanılır.
    if (this.g) for (const o of this.g.children) {
      if (o.isGroup) { o.gitti = 1; continue; }
      o.geometry?.dispose();
      if (o.material?.isMeshBasicMaterial && o.material !== World.pm) o.material.dispose();
    }
    this.mes = []; const T = ZINB[i], zi = T.zk ?? i, g = this.g = new THREE.Group(); g.i = i; const zk = this.paket(i) + '_', Z_ = (n, x, y, z, s, a, e = .9) => Yapi.koy(g, zk + n, { p: [x, y, z], a, s, isi: e, lod: 0, gol: 0 }); const b = new GB(), kx = [T.z[0], 0, .26], r = mulberry(410 + i), Y = (x, z) => ZIN.h(x, z);
    ZIN.ODA.forEach((o, n) => {
      const R = o.r, y = o.y; b.add(cyl(1, 1, 64), { p: [o.x, y - .5, o.z], s: [R + 2.6, 1, R + 2.6], c: T.z[2], c2: T.z[1], tx: kx, ao: .2 }); b.add(cyl(1, 1, 56), { p: [o.x, y + .012, o.z], s: [R * .62, .03, R * .62], c: T.z[1], tx: [LAY.parke, 0, .22] });
      for (const q of [R * .3, R * .62, R * .93]) b.add(torus(.05 / q, 90), { p: [o.x, y + .02, o.z], r: [PI / 2, 0, 0], s: q, c: T.c, e: .22 }); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, u = k % 2 ? 1.6 : 3; b.add(octa(), { p: [o.x + Math.sin(a) * (R * .3 + u / 2 + .3), y + .03, o.z + Math.cos(a) * (R * .3 + u / 2 + .3)], r: [0, a, 0], s: [k % 2 ? .13 : .22, .03, u / 2], c: T.c, e: .16 }); }
      /* duvar: içe bakan pürüzlü kaya; dışarıda kalan kamera içini görür */
      { const NA = 72, NH = 7, H = 13, P = [], I = [], bos = a => { const x = Math.sin(a) * R, z = Math.cos(a) * R; return Math.abs(x) < 4.3 && (z > 0 ? n > 0 : n < 2); }; for (let v = 0; v <= NH; v++) for (let u = 0; u <= NA; u++) { const a = u / NA * TAU, h = v / NH, q = R + 1.5 + Noise.fbm(Math.sin(a) * 3 + n * 7, Math.cos(a) * 3 + h * 3 + i * 5, 3) * 3.4 - h * h * 4.6; P.push(o.x + Math.sin(a) * q, y - .6 + h * H, o.z + Math.cos(a) * q); if (v < NH && u < NA && !(v < 4 && bos((u + .5) / NA * TAU))) { const k = v * (NA + 1) + u, m = k + NA + 1; I.push(k, k + 1, m, k + 1, m + 1, m); } } const G_ = new THREE.BufferGeometry(); G_.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G_.setIndex(I); const q = G_.toNonIndexed(); q.computeVertexNormals(); { const N = q.attributes.normal, p = q.attributes.position; let s = 0; for (let k = 0; k < 90; k++) s += N.getX(k) * (o.x - p.getX(k)) + N.getZ(k) * (o.z - p.getZ(k)); if (s < 0) for (let k = 0; k < p.count; k += 3) { const c = [p.getX(k), p.getY(k), p.getZ(k)]; p.setXYZ(k, p.getX(k + 1), p.getY(k + 1), p.getZ(k + 1)); p.setXYZ(k + 1, ...c); for (const m of [k, k + 1, k + 2]) N.setXYZ(m, -N.getX(m), -N.getY(m), -N.getZ(m)); } } b.add(q, { c: T.z[3], c2: T.z[2], tx: [T.z[0], 0, .16] }); }
      /* sütunlar, taşlar, ışıltılı kristaller, meşaleler */
      const ns = 8; for (let k = 0; k < ns; k++) { const a = (k + .5) / ns * TAU, x = o.x + Math.sin(a) * (R + .9), z = o.z + Math.cos(a) * (R + .9); Z_('sutun', x, y - .15, z, 7.4, a + PI); if (k % 2) { const u = a + .30, mx = o.x + Math.sin(u) * (R + .7), mz = o.z + Math.cos(u) * (R + .7); Z_('isik', mx, y + 1.5, mz, 2.6, u + PI, 1.6); this.mes.push([o.x + Math.sin(u) * (R - .1), y + 3.7, o.z + Math.cos(u) * (R - .1)]); } else { const u = a + .30; if (Math.abs(Math.sin(u) * R) > 6) Z_('heykel', o.x + Math.sin(u) * (R + .1), y - .05, o.z + Math.cos(u) * (R + .1), 4.6, u + PI); for (let q = 0; q < 4; q++) { const s = .28 + r() * .5, da = a - .24 + (r() - .5) * .2, X = o.x + Math.sin(da) * (R + .5), Z = o.z + Math.cos(da) * (R + .5); b.add(octa(), { p: [X, y + s * 1.2, Z], r: [(r() - .5) * .9, r() * 3, (r() - .5) * .9], s: [s * .45, s * 2.1, s * .45], c: T.c, c2: T.c, e: .5 }); } } }
      /* yan duvarlar */ for (const e of [-1, 1]) for (const u of [-.2, .2]) { const a = e * PI / 2 + u; Z_('duvar', o.x + Math.sin(a) * (R + 1.5), y - .2, o.z + Math.cos(a) * (R + 1.5), zi === 0 ? 4.6 : 5.2, a + PI, 1.1); }
      for (let k = 0; k < 16; k++) { const a = r() * TAU, d = R + .8 + r() * 1.2, s = .5 + r() * 1.3; if (Math.abs(Math.sin(a) * R) < 5) continue; b.add(rockGeo(210 + k % 6, 2), { p: [o.x + Math.sin(a) * d, y + s * .25, o.z + Math.cos(a) * d], r: [r(), r() * 6, r()], s, c: T.z[2], tx: kx }); }
      for (let k = 0; k < 13; k++) { const a = r() * TAU, d = R * (.72 + r() * .3), h = 2 + r() * 4; b.add(cone(6), { p: [o.x + Math.sin(a) * d, y + 12.6 - h / 2, o.z + Math.cos(a) * d], r: [PI, r() * 3, 0], s: [.4 + r() * .7, h, .4 + r() * .7], c: T.z[2], c2: T.z[3], tx: kx }); }
    });
    /* geçitler ve kapılar */
    this.ka = []; for (let n = 0; n < 2; n++) {
      const A = ZIN.ODA[n], B = ZIN.ODA[n + 1], z0 = A.z - A.r + 1, z1 = B.z + B.r - 1, m = 10, P = [], I = []; for (let v = 0; v <= m; v++) { const z = lerp(z0, z1, v / m), y = Y(ZIN.x, z); for (const x of [-4.4, -4, 4, 4.4]) P.push(ZIN.x + x, Math.abs(x) > 4.2 ? y - 1.4 : y + .02, z); if (v < m) for (let u = 0; u < 3; u++) { const k = v * 4 + u, q = k + 4; I.push(k, k + 1, q, k + 1, q + 1, q); } } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); const w = q.toNonIndexed(); w.computeVertexNormals(); b.add(w, { c: T.z[1], tx: [LAY.parke, 0, .22] });
      for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const z = lerp(z0 - 2, z1 + 2, k / 8), y = Y(ZIN.x, z), h = 2.4 + r() * 2.8; b.add(rockGeo(220 + (k + (s > 0 ? 3 : 0)) % 6, 2), { p: [ZIN.x + s * (5 + r() * .7), y + h * .35, z], r: [(r() - .5) * .3, r() * 6, (r() - .5) * .3], s: [1.15, h, 1.5], c: T.z[2], c2: T.z[3], tx: kx }); }
      const kz = z0 - .4, y = Y(ZIN.x, kz); const kp = Z_('kapi', ZIN.x, y - .1, kz, [8.4, 9, 8.2][zi], 0, 1.1); for (const s of [-1, 1]) Z_('sutun', ZIN.x + s * 5.1, y - .2, kz + .3, 7.6, 0);
      const k = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 5.3), new THREE.MeshBasicMaterial({ map: this.kapiT(), color: new THREE.Color(T.c).multiplyScalar(1.5), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false })); k.position.set(ZIN.x, y + 2.65, kz + 1.9); k.userData.kp = kp; k.userData.y = kp.position.y; g.add(k); this.ka.push(k);
    }
    { const o = ZIN.ODA[2], y = o.y; b.add(cyl(1, 1.1, 40), { p: [o.x, y + .16, o.z - o.r + 5.5], s: [5, .4, 3.4], c: T.z[1], tx: [LAY.parke, 0, .22] }); Z_('sunak', o.x, y + .3, o.z - o.r + 4.4, [5.6, 3.6, 6.4][zi], 0, 1.3); for (const s of [-1, 1]) Z_('heykel', o.x + s * 6.2, y, o.z - o.r + 5.4, 6.2, -s * .3); b.add(octa(), { p: [o.x, y + 7.2, o.z - o.r + 3.8], s: [.6, 1.1, .6], c: T.c, e: .9 }); }
    { const o = ZIN.ODA[0], y = o.y, z = o.z + o.r - 4.5; for (const q of [1.5, 1.9]) b.add(torus(.02, 48), { p: [o.x, y + .04, z], r: [PI / 2, 0, 0], s: q, c: '#e3b04b', e: .4 }); const c = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), new THREE.MeshBasicMaterial({ map: this.kapiT(), color: new THREE.Color('#bfe4ff').multiplyScalar(.7), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); c.rotation.x = -PI / 2; c.position.set(o.x, y + .06, z); g.add(c); this.cks = c; }
    { const c = new THREE.Mesh(new THREE.SphereGeometry(130, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(...T.sis), side: THREE.BackSide, fog: false, depthWrite: false })); c.position.set(ZIN.x, ZIN.y, ZIN.z - 50); c.renderOrder = -20; g.add(c); }
    /* hazine: çoğu karşı duvarın iki yanında, girince göz önünde dursun; kapı ağızları boş kalır */
    if (T.oz && T.oz !== 'akin') ZIN.ODA.forEach((o, n) => { const A = n > 1 ? [.24, .40, .56, .78, 1.05, 1.4, 1.9, 2.4] : [.40, .54, .72, .95, 1.3, 1.8, 2.3]; for (let k = 0; k < A.length * 2; k++) { const a = PI + (k % 2 ? 1 : -1) * (A[k >> 1] + (r() - .5) * .08), d = o.r - 1.7 - r() * 1.5, x = o.x + Math.sin(a) * d, z = o.z + Math.cos(a) * d; if (T.oz === 'altin') this.altinY(b, x, o.y, z, 1.1 + r() * 1.2, r); else if (T.oz === 'tas') for (let q = 0; q < 7; q++) { const u = r() * TAU, h = (q ? .5 + r() * .9 : 1.9) * (.8 + r() * .5), w = q ? .3 + r() * .7 : 0, c = pick(r, ['#c07aff', '#5ad0ff', '#ff6ab0', '#6affb0', '#ffc24a']); b.add(octa(), { p: [x + Math.sin(u) * w, o.y + h * .6, z + Math.cos(u) * w], r: [(r() - .5) * .8, r() * 3, (r() - .5) * .8], s: [h * .24, h, h * .24], c, c2: c, e: .16 }); } else if (k % 2) { b.add(box(), { p: [x, o.y + .55, z], r: [0, a, 0], s: [1.5, 1.1, 1.0], c: '#5a3a24', c2: '#7a5232', tx: [LAY.ahsap, 0, .5] }); b.add(cyl(1, 1, 14), { p: [x, o.y + 1.1, z], r: [0, a, PI / 2], s: [.5, 1.5, .5], c: '#6a4428', tx: [LAY.ahsap, 0, .5] }); for (const e of [-.55, 0, .55]) b.add(box(), { p: [x + Math.cos(a) * e, o.y + .84, z - Math.sin(a) * e], r: [0, a, 0], s: [.12, 1.62, 1.08], c: '#e3a83b', e: .28 }); this.altinY(b, x - Math.sin(a) * 1.1, o.y, z - Math.cos(a) * 1.1, .45, r); } } });
    const m = new THREE.Mesh(b.build(), World.pm); m.receiveShadow = true; m.castShadow = false; g.add(m);
  },
  /** altın yığını: tepecik ve üstüne saçılmış sikkeler */
  altinY(b, x, y, z, s, r) { b.add(cone(12), { p: [x, y + s * .30, z], r: [0, r() * 3, 0], s: [s * 1.25, s * .72, s * 1.15], c: '#a8640e', c2: '#e8a82c', e: .05 }); for (let i = 0; i < 34; i++) { const a = r() * TAU, d = Math.sqrt(r()) * s * 1.55, h = Math.max(.03, s * .62 * (1 - d / (s * 1.25))); b.add(cyl(1, 1, 10), { p: [x + Math.cos(a) * d, y + h + .03, z + Math.sin(a) * d], r: [(r() - .5) * 1.2, r() * 3, (r() - .5) * 1.2], s: [.13 + s * .03, .035, .13 + s * .03], c: pick(r, ['#e8a020', '#ffc23a', '#d88a14']), c2: '#ffdf80', e: .12 }); } if (s > 1.1) for (const [c, u] of [['#ff4a5a', .3], ['#4ac8ff', 1.9], ['#5affa0', 4]]) b.add(octa(), { p: [x + Math.cos(u) * s * .5, y + s * .52, z + Math.sin(u) * s * .5], r: [.4, u, .3], s: .16, c, e: .9 }); },
  kapiT() { return this.kt_ ||= canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const X = (i * 73) % w, g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(X, 0, 4 + i % 7, h); } x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '58px "Noto Sans Old Turkic"'; x.textAlign = 'center';[...Runes('erlik')].slice(0, 4).forEach((c, i) => x.fillText(c, 44 + i * 56, 150)); }); },
  /** yeraltının ışığı ve sisi: World.update sonrasında çağrılır */
  hava() {
    const v = !!ZIN.on; if (v !== !!this.hv) { this.hv = v; World.dome.visible = World.crack.visible = !v; if (World.am) World.am.visible = !v; World.lampLock = v; Rn.cam.far = v ? 190 : 1700; Rn.cam.updateProjectionMatrix(); } if (!v) return; const T = ZINB[this.R ? this.R.i : this.g.i], P = G.pl.pos, w = World; w.fog.color.setRGB(...T.sis); w.fog.near = 20; w.fog.far = 92; w.sun.intensity = 1.5; w.sun.color.setRGB(...T.hem); w.hemi.color.setRGB(...T.hem); w.hemi.groundColor.setRGB(...T.hem).multiplyScalar(.6); w.hemi.intensity = 3.1; U.uNight.value = .35; if (Rn.sunI) Rn.sunI.k = 0;
    w.lamp.position.set(P.x, P.y + 4.2, P.z); w.lamp.color.set(T.c).lerp(_cB.setRGB(1, .9, .78), .6); w.lamp.intensity = 26 + Math.sin(G.now * 9) * 1.4;
  },

  /* ---------- giriş çıkış ---------- */
  git(i, k, id) {
    const p = G.pl; if (this.R || !p.alive) return; if (!Isin.gec(() => this.git(i, k, id))) return; if (Kule.on || Arena.on) { UI.toast(_t('z9pmerm', 'Önce bulunduğun meydandan ayrıl')); return; } if (!ZINB[i] || !ZINK[k]) return; if (ZINB[i].oz && !this.ozk(ZINB[i].oz)) UI.toast(_t('wfr8lgp', 'Bu zindanda hakkın bitti. Yardım edebilirsin, sana ödül düşmez'));
    Etk.birak(); Balik.bitir(); UI.close(); UI.auto(0); G.way = null; UI.bsil(); const P = p.pos, no = hashStr(id) >>> 0; this.ev = Math.hypot(P.x, P.z) > W.R - 10 ? { x: 6, z: 58 } : { x: P.x, z: P.z };
    this.R = { id, no, i, k, B: ZINB[i], lv: this.seviye(i, k), kat: ZINK[k][1], adim: -1, kapi: 0, ML: [], boss: null, t: 0, sure: ZINS, olu: 0, bek: 2.6, es: 0 }; this.id_ = null;
    // Kararma sürerken yalnız bu duvar takımını ve ilk karşılaşmayı hazırla.
    Yapi.ac(this.paket(i));
    this.hazirla(this.R, this.R.B.oz === 'akin');
    Rn.black_ = 1; Snd.fx('quest');
    const giris = this.R; setTimeout(() => { const R = this.R; if (R !== giris || R.cikiyor) return; this.kur(i); ZIN.on = 1; G.scene.add(this.g); this.hava(); if (p.ride) p.setRide(0); p.setWolf(0); p.wfT = 0; this.koy(0); p.hp = p.max; p.mp = p.mpm; Rn.black_ = 0; Etk.kut(1); let a = 0; for (const [, q] of this.esler()) a = Math.max(a, q[1] | 0); if (R.B.oz === 'akin') Birlik.kapi(R); else if (a > 0) { /* dostlar ilerideyse onların dalgasından başlanır */ R.adim = Math.min(4, a) - 1; if (R.adim === 3) this.hazirla(R, true); R.hz = 1; R.kapi = R.adim >= 3 ? 2 : R.adim >= 1 ? 1 : 0; this.koy(R.kapi); } UI.banner(R.B.ad, _t('23zsafe', '{0} · {1}. seviye', ZINK[k][0], sev(R.lv)), 'boss'); }, 450);
  },
  koy(n) { const p = G.pl, o = ZIN.ODA[n]; p.pos.set(o.x, o.y, o.z + o.r - 4.5); p.vel.set(0, 0, 0); p.vy = 0; p.gr = 1; p.air = 0; p.ry = PI; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.cam.yaw = PI; },
  cik(m, gec = 0, kal = 0) {
    const R = this.R; if (!R) return; const son = () => {
      if (this.R !== R || R.cikiyor) return;
      R.cikiyor = R.son = 1;
      if (m) UI.toast(m); Rn.black_ = 1;
      setTimeout(() => { if (this.R !== R) return; for (const x of R.ML) if (x.alive) x.die(0, 1); if (R.boss) { R.boss.alive = false; if (!R.boss.birakildi) { R.boss.b.dispose(); R.boss.birakildi = true; } } if (R.boss === G.boss) G.boss = null; for (const x of G.mobs) if (!x.slot && x.alive && dist2(x.pos.x, x.pos.z, ZIN.x, ZIN.z - 50) < 160) x.die(0, 1); this.R = null; ZIN.on = 0; this.g?.removeFromParent(); this.hava(); Etk.kut(0); const p = G.pl; if (!p.alive) { p.alive = true; p.body.stop(); UI.dead(0); p.hp = p.max; } p.inv = 2; if (!kal) p.pos.set(this.ev.x, walkH(this.ev.x, this.ev.z), this.ev.z); p.vel.set(0, 0, 0); p.vy = 0; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.combat = 0; UI.auto(0); Rn.black_ = 0; G.save(1); }, 420); }; gec ? setTimeout(son, gec) : son();
  },
  canlan() { const R = this.R, p = G.pl; R.olu++; if (R.olu > 3) { this.cik(_t('d5jql91', 'Üç kez kalktın, bu kez zindan kazandı')); return; } p.alive = true; p.body.stop(); p.hp = p.max; p.mp = p.mpm; p.inv = 3; UI.dead(0); this.koy(R.kapi); Fx.pillar(p.pos, 1.8, 14, '#fff0c0', 1.4); Snd.fx('heal'); UI.toast(R.olu < 3 ? _t('vdngk9o', 'Kalkma hakkın: {0}', 3 - R.olu) : _t('jdqvc1s', 'Son hakkını kullandın')); },

  /* ---------- dalgalar ---------- */
  /** 0,1 birinci oda; 2,3 ikinci oda; 4 bey */
  doldur() {
    const R = this.R, a = R.adim, r = mulberry(R.no + a * 97), n = a >> 1, o = ZIN.ODA[n], B = R.B; R.ML = []; R.hz = 0;
    if (a === 3) this.hazirla(R, true);
    if (a === 4) { if (G.boss?.b && !G.boss.birakildi) { G.boss.b.dispose(); G.boss.birakildi = true; } R.boss = G.boss = new ZinBoss(R); UI.banner(B.bad, B.un, 'boss'); Snd.fx('roar', B.ses); Fx.pillar(V3(o.x, o.y, o.z - 5), 4, 20, B.c, 1.6); return; }
    const m = 4 + (a > 0) + (a === 2), usta = a % 2; for (let j = 0; j < m; j++) { const q = PI + (j - (m - 1) / 2) * .5, d = o.r * (.34 + r() * .3), x = o.x + Math.sin(q) * d, z = o.z + Math.cos(q) * d; this.dog({ k: B.ks[r() * B.ks.length | 0], lv: R.lv, x, z, hostile: 1, kat: R.kat }, j); } if (usta) this.dog({ k: B.us, lv: R.lv, sc: 1.55, el: 'zin', ad: n ? _t('07lef3h', '{0} Bekçisi', B.ad) : _t('dafqw18', 'Kapı Bekçisi'), x: o.x, z: o.z - o.r * .55, hostile: 1, kat: R.kat }, m); Snd.fx('roar', usta ? .7 : .35);
  },
  dog(o, j) { const m = new ZinMob(o, j); G.mobs.push(m); this.R.ML.push(m); Fx.pillar(m.pos, 1, 8, this.R.B.c, .9); },
  adim(dt) {
    this.hava(); const R = this.R; if (!R || !ZIN.on) return; const p = G.pl, P = p.pos, o = ZIN.ODA[Math.max(0, R.adim) >> 1], es = this.esler(); if (!ZIN.ic(P.x, P.z) && dist2(P.x, P.z, ZIN.x, ZIN.z - 50) > 160) { if (!R.gt) { R.gt = R.son = 1; this.cik(_t('46xv42a', 'Zindandan ayrıldın'), 0, 1); } return; } if (p.fly || p.ride) p.setRide(0); ZIN.kis(P, R.kapi, .5); R.t += dt;
    if (es.length !== R.es) { if (es.length > R.es) { UI.toast(_t('w986s9k', '{0} zindana katıldı', es[es.length - 1][2]?.name || _t('xtaufp1', 'Bir dostun')), 'good'); Snd.fx('quest'); } R.es = es.length; }
    this.ka.forEach((k, n) => { const a = R.kapi > n && R.B.oz !== 'akin'; k.material.opacity = damp(k.material.opacity, a ? 0 : .4, 3, dt); k.visible = k.material.opacity > .02; { const K = k.userData.kp, h = a ? -9.4 : 0; if (Math.abs(K.position.y - h) > .02) { K.position.y += clamp(h - K.position.y, -3.4 * dt, 3.4 * dt); if (Rn.qi && rnd() < .5) Fx.p(ZIN.x + (rnd() - .5) * 7, k.position.y - 2.5, k.position.z - 1.5 + rnd(), 0, .8, 0, .9, .9, _cA.set('#a89880'), { solid: 1, a: .3, k: .6 }); } K.visible = K.position.y > -9; } }); this.cks.rotation.z += dt * .4;
    if (Rn.qi && rnd() < dt * 26) { const L = this.mes.filter(m => Math.abs(m[2] - P.z) < 34), m = L[rnd() * L.length | 0]; if (m) Fx.p(m[0] + (rnd() - .5) * .4, m[1], m[2] + (rnd() - .5) * .4, 0, 1.8, 0, .7, .6, _cA.set(R.B.c), { a: .8 }); }
    if (R.son) return; if (!p.alive) { Etk.yaz(R.B.ad, _t('r1ahvan', 'Yıkıldın. Kalkma hakkın: {0}', Math.max(0, 3 - R.olu)), 0); return; } R.sure -= dt; if (R.sure <= 0) { R.son = 1; this.cik(_t('3ztcxc1', 'Süre doldu. Zindan kapandı')); return; }
    /* dostlar ileride ise onlara yetiş */
    for (const [, q] of es) if ((q[1] | 0) > R.adim && R.adim >= 0 && !R.hz) { for (const m of R.ML) if (m.alive) m.oran(); }
    const sag = R.ML.filter(m => m.alive); for (const m of G.mobs) if (m.alive && m.zinBey === R.boss && R.boss) ZIN.kis(m.pos, R.kapi, m.r);
    if (R.adim < 0 || R.hz) {
      const n = R.adim + 1, od = ZIN.ODA[n >> 1]; R.bek -= dt; const ic = dist2(P.x, P.z, od.x, od.z) < od.r - 1.5 || es.some(e => e[1][1] >= n && e[1][2]?.length); Etk.yaz(R.B.ad, n % 2 === 0 && n && !ic ? (n === 4 ? _t('hw34tx1', 'Beyin odasına gir') : _t('ntl9hz1', 'Kapı açıldı, ilerle')) : _t('b8pgxj1', 'Hazırlan · {0}', esur(R.sure)), R.sure / ZINS); if (R.bek <= 0 && ic) { R.adim = n; this.doldur(); } G.combat = 0; return;
    }
    G.combat = Math.max(G.combat, .5); if (R.adim < 4) { Etk.yaz(R.B.ad + ' · ' + (R.adim + 1) + '/5', _t('33y0u5s', '{0} düşman · {1}', sag.length, esur(R.sure)), R.sure / ZINS); if (!sag.length && R.ML.length) { R.hz = 1; R.bek = 1.8; if (R.B.oz) this.ozDalga(R); if (R.adim === 1 || R.adim === 3) { R.kapi = (R.adim + 1) >> 1; UI.banner(_t('aa4146u', 'Kapı açıldı'), R.adim === 3 ? _t('c06hw9o', 'İçeride {0} bekliyor', R.B.bad) : _t('vo89z3j', 'Yolun yarısı'), 'rg'); Snd.fx('open'); Fx.shakeAt(P, .5); p.hp = Math.min(p.max, p.hp + p.max * .4); G.S.pot = Math.min(99, G.S.pot + 1); } } } else Etk.yaz(R.B.bad, esur(R.sure), R.sure / ZINS);
  },

  /* ---------- ödül ---------- */
  /** bir girişin toplam altını: o seviyede yaklaşık yarım saatlik av */
  altinT: (lv, k) => (3 + lv * 1.7) * 300 * (1 + k * .3),
  // Özel ganimet yalnız o anki koşuda bekler. Çıkışta kayda aktarılmaz.
  avAltini(n) {
    const R = this.R;
    if (!R || R.son || R.cikiyor) return;
    if (!R.B.oz) { G.gold(n); return; }
    if (R.B.oz === 'altin' && this.ozk('altin')) R.av = (R.av || 0) + n * Takvim.kat()[1];
  },
  ozDalga(R) {
    const tur = R.B.oz;
    if (R !== this.R || R.son || R.adim < 0 || R.adim > 3 || (tur !== 'altin' && tur !== 'tas') || !this.ozk(tur)) return;
    const bit = 1 << R.adim;
    if (R.dalgalar & bit) return;
    R.dalgalar = (R.dalgalar || 0) | bit;
    if (tur === 'altin') R.top = (R.top || 0) + this.altinT(R.lv, R.k) * .1;
    else R.tas = (R.tas || 0) + 1;
  },
  ozBitti(R) {
    if (R.B.oz === 'akin') { Birlik.odul(R); return; }
    const S = G.S, d = this.d, B = R.B, o = this.ozd(), a = R.i + '.' + R.k, tam = this.ozk(B.oz) > 0, sn = Math.round(R.t), ilk = !d.y[a], eski = d.r[a], P = G.pl.pos; d.t++; d.y[a] = (d.y[a] | 0) + 1; if (!eski || sn < eski) d.r[a] = sn; if (R.es) d.d = (d.d | 0) + 1; if (tam) o[B.oz] = (o[B.oz] | 0) + 1; Muz.zafer(); UI.banner(_t('qsgqg58', '{0} temizlendi', B.ad), esn(sn) + (tam ? '' : ` ${_t('o181mds', '· hakkın bittiği için ödülsüz')}`), 'boss'); Fx.pillar(P, 3, 24, B.c, 2);
    // Hak ve ganimeti aynı güncellemede yaz. Gecikmeli işlemler yalnız görseldir.
    if (tam) {
      if (B.oz === 'altin') { G.gold((R.top || 0) + (R.av || 0) + this.altinT(R.lv, R.k) * .6, P); for (let i = 0; i < 90; i++) Fx.p(P.x + (rnd() - .5) * 7, P.y + 6 + rnd() * 5, P.z + (rnd() - .5) * 7, (rnd() - .5) * 2, -1, (rnd() - .5) * 2, 1.6, .32, _cA.set(rnd() < .3 ? '#fff0a0' : '#ffc62a'), { g: 9 }); }
      else if (B.oz === 'tas') { Gelis.dus((R.tas || 0) + 2 + R.k); Gelis.dus(1, 1); }
      else { const lv = Math.max(1, Math.min(R.lv, S.lvl + 3)); if (rnd() * 100 < ZOE[R.k]) { const it = G.item(pick(rnd, Object.keys(SLOT)), lv, 3); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.kb = 1.06; G.give(it, P); } else UI.toast(_t('hfbbbwb', 'Sandıktan efsane kırığı çıktı'), 'dust'); o.kr = Math.min(99, o.kr + 1 + (R.k > 1 ? 1 : 0)); UI.toast(_t('cqrrguk', 'Efsane kırığı {0} / {1}', o.kr, ZOK), 'good'); }
    }
    if (ilk && R.k < 2) setTimeout(() => UI.toast(_t('6cmd77x', '{0}: {1} kademe açıldı', B.ad, ZINK[R.k + 1][0]), 'good'), 3200); G.prog('zindan', B.k); UI.dirty = 1; G.save(1); this.cik('', 6500);
  },
  /** altı kırık, seçilen yere bir efsanevi eşya olur */
  dok(sl) { const o = this.ozd(), S = G.S; if (o.kr < ZOK || !SLOT[sl]) return; o.kr -= ZOK; const it = G.item(sl, S.lvl, 3); it.n = adla(MAHZ, pick(rnd, iad(sl, S.cls))); it.kb = 1.06; G.give(it, G.pl.pos); Snd.fx('win'); G.save(1); UI.redraw(1); },
  bitti() {
    const R = this.R; if (!R || R.son) return; if (R.B.oz) { R.son = 1; this.ozBitti(R); return; } R.son = 1; const S = G.S, d = this.d, B = R.B, a = R.i + '.' + R.k, tam = this.kalan() > 0, es = R.es, sn = Math.round(R.t), ilk = !d.y[a], lv = Math.min(R.lv, S.lvl + 3), hz = sn < 90; d.n++; d.t++; d.y[a] = (d.y[a] | 0) + 1; const eski = d.r[a]; if (!eski || sn < eski) d.r[a] = sn; if (es) d.d = (d.d | 0) + 1;
    const m = Sira.m, c = (tam ? 1 : .3) * (1 + (es ? .25 : 0)); G.addXp(dkXp(lv, 8) * (1 + R.k * .3) * c); G.gold((80 + R.lv * 21) * (1 + R.k * .35) * c); Etk.ver(Math.max(1, Math.round((8 + R.i * 4 + R.k * 4) * c))); S.dust += tam ? 1 + R.k + (hz ? 1 : 0) : 0; Muz.zafer(); UI.banner(_t('qsgqg58', '{0} temizlendi', B.ad), esn(sn) + (es ? ` ${_t('pzxxx8t', '· dostunla birlikte +%25')}` : '') + (hz ? ` ${_t('0p5tdvf', '· hızlı bitiş')}` : '') + (!eski || sn < eski ? ` ${_t('7oyqcws', '· en iyi süren')}` : ''), 'boss'); Fx.pillar(G.pl.pos, 3, 24, B.c, 2);
    // Zafer hakkı ve eşya aynı adımda kaydedilir. Yalnız bildirim bekler.
    if (!tam) { setTimeout(() => UI.toast(_t('8f55f5t', 'Sandık hakkın bitti. Yarın üç yenisi gelir')), 1500); } else { const w = Sira.kat(ZINK[R.k][3], m), n = 1 + (R.k > 0 ? 1 : 0) + (ilk ? 1 : 0); for (let j = 0; j < n; j++) { let c = G.roll(w); if (ilk && !j) c = Math.max(c, 2); const it = G.item(pick(rnd, Object.keys(SLOT)), Math.max(1, lv), c); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.kb = 1.06; G.give(it, G.pl.pos); } Gan.zindan(R.k, lv, m); }
    if (ilk && R.k < 2) setTimeout(() => UI.toast(_t('6cmd77x', '{0}: {1} kademe açıldı', B.ad, ZINK[R.k + 1][0]), 'good'), 3200); G.prog('zindan', B.k); UI.dirty = 1; G.save(1); this.cik('', 6500);
  },
  hedef() { const R = this.R, P = G.pl.pos; if (!R) return null; if (R.boss?.alive && R.boss.t > 1.5) return R.boss; let b = null, bd = 1e9; for (const m of R.ML) if (m.alive) { const d = m.pos.distanceTo(P); if (d < bd) { bd = d; b = m; } } return b; },
  /** oto-yürüyüş ve işaret: sıradaki odanın ortası, önce geçidin ağzı */
  yol() { const R = this.R, P = G.pl.pos; if (!R || R.son || R.adim < 0) return null; const n = Math.min(R.kapi, (R.adim + 1) >> 1), o = ZIN.ODA[n], q = ZIN.ODA[Math.max(0, n - 1)]; if (dist2(P.x, P.z, o.x, o.z) < o.r - 3) return null; return P.z > q.z - q.r + 3 && Math.abs(P.x - q.x) > 2.2 ? { x: q.x, z: q.z - q.r + 6 } : { x: o.x, z: o.z + o.r - 5 }; },
  isik() { return Rehber.acik('zindan') && this.kalan() > 0 && this.d.n === 0 && this.d.gr !== this.d.g; },
  /** küçük harita: odalar ve kapılar */
  harita(g, f, k) { g.save(); g.fillStyle = '#1a0a10'; g.fillRect(0, 0, 4000, 4000); const T = this.R?.B.c || '#ffb04a'; ZIN.ODA.forEach((o, n) => { const [x, y] = f(o.x, o.z); g.globalAlpha = this.R && this.R.kapi < n ? .35 : 1; g.fillStyle = '#6a5040'; if (n) { const q = ZIN.ODA[n - 1], [X, Y] = f(q.x, q.z); g.fillRect(X - 4 * k, Math.min(Y, y), 8 * k, Math.abs(Y - y)); } g.beginPath(); g.arc(x, y, o.r * k, 0, TAU); g.fill(); g.strokeStyle = T; g.lineWidth = 2; g.stroke(); }); g.globalAlpha = 1; g.restore(); },
  /* ---------- dost çağırma ---------- */
  yeniId() { return this.id_ ||= G.S.kim.slice(-6) + (Date.now() % 1e7).toString(36); },
  cagir(id, i, k) { const o = G.others.get(id); if (!o) return; const n = this.R ? this.R.id : this.yeniId(); Net.ev('zc', id, n, this.R ? this.R.i : i, this.R ? this.R.k : k); (this.cg ||= {})[id] = Date.now(); UI.toast(_t('8lul5gt', '{0} zindana çağrıldı', o.name), 'good'); },
  olay(q, a) { const o = G.others.get(q.id); if (!o || a[0] !== G.peerId() || this.R) return; const id = str(a[1], 16), i = num(a[2], 0, ZINB.length - 1, 0) | 0, k = num(a[3], 0, 2, 0) | 0; if (!/^[a-z0-9]{4,16}$/i.test(id)) return; Cagri.ac({ k: 'zi' + q.id, ad: _t('633rw9k', '{0} seni zindana çağırıyor', o.name), s: _t('hqffslk', '{0} · {1} · {2}. seviye. Dostunla +%25 ödül.', ZINB[i].ad, ZINK[k][0], sev(this.seviye(i, k))), ev: _t('lnvhuog', 'Katıl'), t: 40, evet: () => Davet.gir(() => this.git(i, k, id)) }); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'zc') { Zindan.olay(q, a); return; } return e.call(this, q, t, a); };
  const r = G.revive; G.revive = function () { if (Zindan.R && ZIN.on) { Zindan.canlan(); return; } return r.call(this); };
  const s = G.otherStep; G.otherStep = function (o, dt) { const v = s.call(this, o, dt); if (o.body?.root && dist2(o.pos.x, o.pos.z, ZIN.x, ZIN.z - 50) < 150 && !(Zindan.R && Zindan.ag(o.net))) o.body.root.visible = false; return v; };
  const w = World.update; World.update = function (...a) { const v = w.apply(this, a); if (ZIN.on) Zindan.hava(); return v; };
}

PAN.zindan = {
  ad: _t('wr4fl6x', 'Zindan'), st: 1,
  sec(U_) { const s = U_.st, d = Zindan.d; if (s.i === undefined) { s.i = 0; ZINB.forEach((b, i) => { if (!b.oz && Zindan.bas(i)) s.i = i; }); s.k = 0; for (let k = 1; k < 3; k++) if (Zindan.acik(s.i, k) && Zindan.oner(s.i, k) <= G.power() * 1.1) s.k = k; } if (d.gr !== d.g) { d.gr = d.g; UI.dirty = 1; } return [s.i, s.k]; },
  body(U_) {
    const [i, k] = this.sec(U_), B = ZINB[i], S = G.S, sg = G.power(), on = Zindan.oner(i, k), a = Zindan.acik(i, k), d = Zindan.d, n = Zindan.kalan(), O = [...G.others.values()], w = ZINK[k][3];
    const kart = oz => `<div class="arl zil">${ZINB.map((b, j) => !b.oz === !oz && b.oz !== 'akin' ? `<button data-a="zinsec" data-v="${j}" class="${j === i ? 'sel' : ''} ${!Zindan.bas(j) ? 'kpl' : ''}" aria-pressed="${j === i}" style="--c:${b.c}"><img alt="" src="${Icon.mob(b.m)}"><span><b>${b.ad}</b><small>${!Zindan.bas(j) ? Zindan.ne(j) : b.s}</small></span><span class="ap">${b.oz ? `<b>${Zindan.ozk(b.oz)}/${ZOH[b.oz]}</b><small>${b.oz === 'efsane' ? _t('8tw6tpz', 'haftalık') : _t('uksm1pl', 'günlük')}</small>` : `<b>${sev(b.lv)}.</b><small>${_t('q8d8axe', 'seviye')}</small>`}</span></button>` : '').join('')}</div>`;
    return `<p>${_t('7a53t3n', 'Üç oda, beş dalga, sonunda bir bey. Yanına en çok üç dostunu alabilirsin. Tek inersen sana bir gezgin katılır.')}</p>
${kart(0)}<h3>${_t('7zzbvar', 'Özel zindanlar')} <small class="note">${_t('bd6k066', 'her biri tek bir şey verir')}</small></h3>${kart(1)}
<div class="seg zik">${ZINK.map((z, j) => `<button data-a="zinkad" data-v="${j}" aria-pressed="${j === k}" class="${j === k ? 'sel' : ''}" ${Zindan.acik(i, j) ? '' : 'disabled'}><b>${z[0]}</b><small>${Zindan.acik(i, j) ? _t('ezb984m', '{0}. seviye', sev(Zindan.seviye(i, j))) : !Zindan.bas(i) ? _t('xmknhap', 'Kapalı') : _t('9hu1ttv', '{0} bitince', ZINK[j - 1]?.[0])}</small></button>`).join('')}</div>
<div class="det etk" style="--c:${B.c}"><h4>${B.bad} <small class="note">${B.un}</small></h4><p>${B.ip}</p><p class="note">${_t('9y0dzqv', 'Önerilen SG <b {0}>{1}</b> · seninki {2}{3}', ` class="${sg >= on ? 'up' : 'dn'}"`, Sg.yaz(on), Sg.yaz(sg), d.r[i + '.' + k] ? ` ${_t('8gad2mi', '· en iyi süren {0}', esn(d.r[i + '.' + k]))}` : '')}</p><div class="row"><button class="btn gold" data-a="zingit" ${a && (!B.oz || Zindan.ozk(B.oz)) ? '' : 'disabled'}>${!a ? Zindan.ne(i) : B.oz && !Zindan.ozk(B.oz) ? _t('810b3ub', 'Hakkın bitti') : _t('1fwxbtz', 'Zindana in')}</button><span class="cost">${B.oz ? _t('0i1i0va', '{0} hakkın var', (B.oz === 'efsane' ? `${_t('ggnbcmu', 'Bu hafta')} ` : `${_t('hsgjjm1', 'Bugün')} `) + Zindan.ozk(B.oz)) : _t('ludrr7z', '{0} sandık hakkın var{1}', n, Birik.birikmis(d, ZING) ? _t('rku1f99', ', {0} tanesi birikmiş', Birik.birikmis(d, ZING)) : '')}</span></div></div>
${B.oz ? this.ozel(B, k, i) : `<h3>${_t('2rlkh2p', 'Sandıkta ne var?')}</h3><div class="oran">${[4, 3, 2, 1].map(r => `<div style="--c:${RAR[r].c};--k:${w[r] / 60}"><span>${_t('fvgfd0f', '{0} eşya', RAR[r].ad)}</span><i></i><b>${_yz(w[r])}</b></div>`).join('')}</div><p class="note">${_t('m9gbmbw', 'Her sandıkta {0} eşya, altın, tamga ve düş tozu var. İlk bitirişte bir eşya fazladan gelir, en az destansıdır. Her gün üç hak gelir. Kullanmadığın birikir, en çok {1} olur. Hakkın bitince ödül üçte bire iner. Otoyu kapatıp kendi elinle bitirirsen günde 10 zafere dek ek ödül gelir.', k ? _y(_t('3ro1ofo', 'iki')) : _y(_t('irmaqhi', 'bir')), ZINT)}</p>`}
<!--dst--><h3>${_t('70nzup0', 'Dostlarını çağır')} <small class="note">${_t('12wr8yy', '+%25 deneyim, altın ve tamga')}</small></h3>${O.length ? `<div class="li">${O.map(o => { const c = Zindan.cg?.[o.net.id] > Date.now() - 4e4; return `<div><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${esc(o.name)}</b><small>${_t('o178b15', '{0}. seviye {1}', o.sv, CLS[o.p.c].ad)}</small></span><button class="btn ${c ? 'sec' : ''}" data-a="zincag" data-v="${esc(o.net.id)}" ${a ? '' : 'disabled'}>${c ? _t('f7x6at4', 'Çağrıldı') : _t('dw4a5u5', 'Çağır')}</button></div>`; }).join('')}</div><p class="note">${_t('ine2kse', 'Önce çağır, sonra in. Dostun sonradan da yetişebilir. Kişi arttıkça yaratıkların canı da artar.')}</p>` : `<p>${_t('dpoif13', 'Aynı dünyada bir dostun olunca burada görünür.')}</p>`}`;
  },
  ozel(B, k, i) {
    const o = Zindan.ozd(), not = _t('zodul31', 'Dalga ödüllerini son düşmanı yenince alırsın. Erken ayrılırsan hakkın saklı kalır.');
    if (B.oz === 'altin') return `<h3>${_t('206t6r4', 'Ne düşürür?')}</h3><ul class="dyo"><li>${_t('mi0x80m', '<b>Bir girişte</b>')}<span>${_t('wpi69b7', '≈ {0} altın', fmt(Math.round(Zindan.altinT(Zindan.seviye(i, k), k) / 100) * 100))}</span></li><li>${_t('bdb2985', '<b>Her dalgada</b>')}<span>%10’u</span></li><li>${_t('gyg7gs6', '<b>Ejder yenilince</b>')}<span>${_t('zdmh01g', '%60’ı')}</span></li></ul><p class="note">${_t('i9kvum6', 'Yalnız altın verir. Seviyen ve kademe yükseldikçe altın artar. Her gün iki hak gelir, birikmez.')} ${not}</p>`;
    if (B.oz === 'tas') return `<h3>${_t('206t6r4', 'Ne düşürür?')}</h3><ul class="dyo"><li>${_t('bdb2985', '<b>Her dalgada</b>')}<span>${_t('qv6e2lu', '1 takı taşı')}</span></li><li>${_t('g8ps9x5', '<b>Dev yenilince</b>')}<span>${_t('x4voni1', '{0} takı taşı', 2 + k)}</span></li><li>${_t('k4vpjxl', '<b>Üst basamak</b>')}<span>${_t('gwpwqdi', '1 taş kesin')}</span></li></ul><p class="note">${_t('9hd48es', 'Yalnız takı taşı verir. Taşları Gelişim sayfasında eşyana takarsın. Her gün iki hak gelir, birikmez.')} ${not}</p>`;
    return `<h3>${_t('206t6r4', 'Ne düşürür?')}</h3><ul class="dyo"><li>${_t('g0peugw', '<b>{0} eşya</b>', RAR[3].ad)}<span>${_yz(ZOE[k])}</span></li><li>${_t('y4yezy9', '<b>Efsane kırığı</b>')}<span>${_t('02u39b5', '{0} tane, kesin', k > 1 ? 2 : 1)}</span></li></ul><p class="note">${_t('ypwblf3', 'Yalnız efsanevi eşya verir. {0} kırık, seçtiğin yere bir efsanevi eşya olur. Haftada üç hak gelir.', ZOK)}</p><div class="det" style="--c:${RAR[3].c}"><h4>${_t('5shf3jd', 'Kırıkların')} <small class="note">${o.kr} / ${ZOK}</small></h4><div class="row">${Object.keys(SLOT).map(s => `<button class="btn sec" data-a="zindok" data-v="${s}" ${o.kr >= ZOK ? '' : 'disabled'}>${SLOT[s]}</button>`).join('')}</div></div>`;
  },
  alt(U_) { const [i, k] = this.sec(U_), a = Zindan.acik(i, k) && (!ZINB[i].oz || Zindan.ozk(ZINB[i].oz) > 0); return `<div class="alt"><small>${_t('4reqpwd', '{0} · SG {1}', ZINK[k][0], Sg.kisa(Zindan.oner(i, k)))}</small><button class="btn gold" data-a="zingit" ${a ? '' : 'disabled'}>${a ? _t('1fwxbtz', 'Zindana in') : _t('xmknhap', 'Kapalı')}</button></div>`; },
  stage(U_) { const B = ZINB[this.sec(U_)[0]], b = new Beast(B.m, 1); b.u.uTint.value.set(B.t[0]); let t = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if ((t -= dt) < 0 && !b.act) { t = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c: B.c, yaw: .5, im: rsm('m_' + (B.r || B.m)) }, B.bad, _t('jh1st69', 'yeraltı')]; }
};
Object.assign(ACT, {
  zinsec(v, U_) { const s = U_.st; s.i = +v; s.k = 0; for (let k = 1; k < 3; k++) if (Zindan.acik(s.i, k) && Zindan.oner(s.i, k) <= G.power() * 1.1) s.k = k; UI.redraw(1); }, zinkad(v, U_) { U_.st.k = +v; UI.redraw(); },
  zingit(v, U_) { const [i, k] = PAN.zindan.sec(U_); if (Zindan.acik(i, k) && (!ZINB[i].oz || Zindan.ozk(ZINB[i].oz))) Zindan.git(i, k, Zindan.yeniId()); }, zindok(v) { Zindan.dok(v); }, zincag(v, U_) { const [i, k] = PAN.zindan.sec(U_); Zindan.cagir(v, i, k); UI.redraw(); }
});
UNV.push(
  { k: 'zin1', g: 'savas', r: 1, ad: _t('vpoubzv', 'Kapı Kıran'), s: _t('wd0ehlh', 'Bir zindanı bitir'), n: 1, h: S => S.zin?.t || 0, o: { atk: 1, def: 1 } },
  { k: 'zin2', g: 'savas', r: 3, ad: _t('hse4q0s', 'Yeraltı Gezgini'), s: _t('9p2k026', '30 kez zindan bitir'), n: 30, h: S => S.zin?.t || 0, o: { atk: 3, hp: 3, au: 8 } },
  { k: 'zin3', g: 'savas', r: 5, ad: _t('clipyda', 'Zindanların Beyi'), s: _t('heiuijm', 'Üç zindanı da Yiğit kademede bitir'), n: 3, h: S => [0, 1, 2].filter(i => S.zin?.y?.[i + '.2']).length, o: { atk: 8, hp: 6, kh: 14 } },
  { k: 'zin4', g: 'savas', r: 2, ad: _t('2zm2kpu', 'Omuz Omuza'), s: _t('01uf4ve', 'Dostunla 10 zindan bitir'), n: 10, h: S => S.zin?.d || 0, o: { hp: 3, xp: 5 } }
);
