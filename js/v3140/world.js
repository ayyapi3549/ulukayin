'use strict';
/* ==================== DÜNYA ==================== */
const W = { R: 636, S: 1428, N: 476, city: 74, cityY: 6, lakes: [{ x: 104, z: 322, r: 44, y: 1.4 }, { x: -212, z: -284, r: 40, y: 9.5, ice: 1 }] };
/* 3.2: harita büyüdü. Eski çizimdeki merkeze uzaklık yenisine böyle taşınır, şehir çevresi yerinde kalır */
/** ana yolun bölge ekseninden sapması; sona doğru düzelir, yol diyar bossunun meydanında biter */
const yolSap = (r, i) => Math.sin(r * .021 + i) * .085 * sstep(60, 160, r) * (1 - sstep(440, 535, r));
const uzr = r => r < 120 ? r : 120 + (r - 120) * (W.R - 120) / 390;
const BIO = [
  { id: 'sehir', ad: _t('w56g3mt', 'Kökova'), alt: _t('aa6s3x5', 'Ulukayın’ın kökleri'), lv: [1, 60] },
  { id: 'bozkir', ad: _t('iedfv5b', 'Ötüken Bozkırı'), alt: _t('qz2u0gc', 'Rüzgârın yurdu'), lv: [1, 7], a: 90 },
  { id: 'orman', ad: _t('84f78zu', 'Alaca Orman'), alt: _t('qs48k4a', 'Yaprakların fısıldadığı yer'), lv: [7, 14], a: 18 },
  { id: 'peri', ad: _t('98v6nl1', 'Peri Vadisi'), alt: _t('c3uv5o7', 'Taş kulelerin gölgesi'), lv: [14, 22], a: -54 },
  { id: 'ayaz', ad: _t('mj1fa4m', 'Ak Ayaz'), alt: _t('mkwkrtp', 'Gökyüzünün donduğu dağlar'), lv: [22, 31], a: -126 },
  { id: 'erlik', ad: _t('14b1tel', 'Erlik’in Eşiği'), alt: _t('rad5zyp', 'Yeraltının ağzı'), lv: [31, 60], a: 162 }
];
BIO.forEach(b => { if (b.a !== undefined) { b.a = b.a * PI / 180; b.x = Math.cos(b.a); b.z = Math.sin(b.a); } });
const _bw = new Float32Array(6);
/** bölge sınırının kıvrımı; sınır dağları da aynı kıvrımı izler */
const biSap = (x, z, r) => Noise.n2(x * .0055, z * .0055) * .2 * sstep(80, 230, r);
function biomeW(x, z, out = _bw) {
  const r = Math.sqrt(x * x + z * z), a = Math.atan2(z, x) + biSap(x, z, r), c = 1 - sstep(W.city, W.city + 34, r);
  out[0] = c;
  for (let i = 1; i < 6; i++) out[i] = (1 - sstep(.628 - .13, .628 + .13, Math.abs(angDiff(a, BIO[i].a)))) * (1 - c);
  return out;
}
function biomeAt(x, z) { const w = biomeW(x, z); let b = 0; for (let i = 1; i < 6; i++) if (w[i] > w[b]) b = i; return b; }
/** şehirden bölgelere giden yolun yakınlığı 0..1 */
function roadAt(x, z) {
  const r = Math.sqrt(x * x + z * z); if (r < 40 || r > W.R - 58) return 0; let m = 0; const a = Math.atan2(z, x);
  for (let i = 1; i < 6; i++) { const d = angDiff(a, BIO[i].a + yolSap(r, i)); if (Math.abs(d) < 1) m = Math.max(m, 1 - sstep(1.6, 4.2, Math.abs(d) * r)); }
  return m;
}
function genHeight(x, z) {
  const r = Math.sqrt(x * x + z * z); if (r > W.R + 64) { DAG.v = -30; return -86; } const w = biomeW(x, z), out = sstep(90, 330, r); let h = w[0] * W.cityY;
  if (w[1] > 0) h += w[1] * (6 + Noise.fbm(x * .0085, z * .0085, 4) * 9 + Noise.fbm(x * .03, z * .03, 2) * 1.2);
  if (w[2] > 0) h += w[2] * (8 + Noise.fbm(x * .0125 + 40, z * .0125, 4) * 19);
  if (w[3] > 0) { const n = Noise.fbm(x * .011 - 20, z * .011, 4) * .95 + .5, t = n * 5, f = Math.floor(t); h += w[3] * (7 + (f + sstep(.55, .95, t - f)) * 4.6); }
  if (w[4] > 0) h += w[4] * (8.5 + Noise.fbm(x * .0095 + 9, z * .0095, 4) * 12 + Noise.ridge(x * .021, z * .021, 3) * 3.2);
  if (w[5] > 0) h += w[5] * (6.5 + Noise.fbm(x * .012 + 70, z * .012, 4) * 9 + Noise.ridge(x * .026, z * .026, 3) * 2.6);
  const road = roadAt(x, z); if (road > 0) h = lerp(h, Math.max(h, 4.5), road);
  for (const L of W.lakes) { const d = dist2(x, z, L.x, L.z); if (d < L.r * 2) { h = lerp(L.y + 1.7 + Math.max(0, h - L.y - 1.7) * .35, h, sstep(L.r * 1.05, L.r * 2, d)); h = lerp(L.y - (L.ice ? .8 : 5), h, sstep(L.r * .3, L.r * 1.12, d)); } }
  for (const A of ARENAS) { const d = dist2(x, z, A.x, A.z); if (d < A.r * 1.8) h = lerp(A.y, h, sstep(A.r, A.r * 1.8, d)); }
  h = DAG.yuk(x, z, w, r, h);
  const ed = r + Noise.n2(x * .03, z * .03) * 13 + Noise.n2(x * .09, z * .09) * 4;
  if (ed > W.R - 22) h = lerp(h, h * .5 + 3, sstep(W.R - 22, W.R, ed)) - sstep(W.R - 6, W.R + 34, ed) ** 1.3 * 92;
  return h;
}
/* dünya bosslarının meydanları */
const ARENAS = [
  { k: 'tepegoz', x: -76, z: 338, r: 30, y: 7 },
  { k: 'sahmeran', x: BIO[3].x * 345, z: BIO[3].z * 345, r: 30, y: 14 },
  { k: 'erlik', x: BIO[5].x * 400, z: BIO[5].z * 400, r: 34, y: 6 },
  { k: 'kizilbey', x: 279, z: 203, r: 30, y: 8.6 },
  /* diyar bosslarının meydanları: ana yolun bittiği yer */
  ...[1, 2, 3, 4, 5].map(i => ({ k: 'dyr' + i, dy: i, x: BIO[i].x * 560, z: BIO[i].z * 560, r: 25, y: [0, 9, 12, 14, 13, 8][i] }))
];
const HT = { h: null }, ROOT = new Float32Array(90000).fill(-99);
function rootH(x, z) { x = x * 2 + 150; z = z * 2 + 150; const i = Math.floor(x), j = Math.floor(z); if (i < 0 || j < 0 || i > 298 || j > 298) return -99; const u = x - i, v = z - j, k = j * 300 + i, a = ROOT[k], b = ROOT[k + 1], c = ROOT[k + 300], d = ROOT[k + 301]; return Math.min(a, b, c, d) < -50 ? Math.max(a, b, c, d) - (Math.min(a, b, c, d) < -50 ? .9 : 0) : lerp(lerp(a, b, u), lerp(c, d, u), v); }
function groundH(x, z) {
  const c = W.S / W.N, fx = clamp((x + W.S / 2) / c, 0, W.N - .001), fz = clamp((z + W.S / 2) / c, 0, W.N - .001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = W.N + 1, H = HT.h;
  const a = H[j * n + i], b = H[j * n + i + 1], d = H[(j + 1) * n + i], e = H[(j + 1) * n + i + 1];
  return u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v);
}
const slopeAt = (x, z) => { const e = 1.5; return Math.hypot(groundH(x + e, z) - groundH(x - e, z), groundH(x, z + e) - groundH(x, z - e)) / (2 * e); };
/* dünyanın dışında, göğe asılı kule meydanı */
const KULE = { x: 738, y: 120, z: -600, r: 24, on: 0 };
/* göğün batısında asılı boss adası: ortada bir meydan, çevresinde sekiz dövüş yeri */
const ADA = {
  x: -723, y: 64, z: 502, r: 88, R: 59, ar: 16, n: 8, on: 0, H: null,
  yer(i) { const a = i / this.n * TAU - 1.18; return [this.x + Math.cos(a) * this.R, this.z + Math.sin(a) * this.R, a]; },
  kot: i => i * .6 - .6,
  ic(x, z, k = 0) { return Math.hypot(x - this.x, z - this.z) < this.r + k; },
  ham(x, z) {
    const X = x - this.x, Z = z - this.z, r = Math.hypot(X, Z), n = Noise.fbm(x * .034, z * .034, 3); let h = 1.4 + n * 6 + sstep(70, 82, r) * (2.2 + n * 7), a = Math.atan2(Z, X) + 1.18, i = ((Math.round(a / TAU * this.n) % this.n) + this.n) % this.n;
    const [px, pz, pa] = this.yer(i), d = dist2(x, z, px, pz), l = Math.abs(X * Math.sin(pa) - Z * Math.cos(pa)); if (r < this.R) h = lerp(h, this.kot(i) * sstep(18, 42, r), sstep(6.5, 2.6, l)); h = lerp(h, this.kot(i), sstep(this.ar + 6, this.ar + .5, d)); h = lerp(h, 0, sstep(27, 17, r)); return this.y + h - Math.max(0, r - 85) ** 2 * .5;
  },
  h(x, z) {
    const N = 180; if (!this.H) { this.H = new Float32Array((N + 1) * (N + 1)); for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) this.H[j * (N + 1) + i] = this.ham(this.x - 90 + i, this.z - 90 + j); }
    const u = clamp(x - this.x + 90, 0, N - .001), v = clamp(z - this.z + 90, 0, N - .001), i = u | 0, j = v | 0, k = j * (N + 1) + i, H = this.H; return lerp(lerp(H[k], H[k + 1], u - i), lerp(H[k + N + 1], H[k + N + 2], u - i), v - j);
  },
  /** kayanın alt yüzü */
  alt(r) { return this.y - 5 - 46 * Math.pow(clamp(1 - r / this.r, 0, 1), .62); },
  /** ağaç ve kayalar: dövüş yerleri ve yollar boş kalır */
  ek(put, kaya, r) {
    const bos = (x, z, p = 2) => { const R = Math.hypot(x - this.x, z - this.z); if (R < 24 || R > 82) return false; for (let i = 0; i < this.n; i++) { const [px, pz, a] = this.yer(i); if (dist2(x, z, px, pz) < this.ar + 3 + p) return false; if (R < this.R && Math.abs((x - this.x) * Math.sin(a) - (z - this.z) * Math.cos(a)) < 4 + p && (x - this.x) * Math.cos(a) + (z - this.z) * Math.sin(a) > 0) return false; } return true; };
    const ser = (n, f, p) => { let c = 0; for (let t = 0; t < n * 12 && c < n; t++) { const a = r() * TAU, R = 22 + Math.sqrt(r()) * 62, x = this.x + Math.cos(a) * R, z = this.z + Math.sin(a) * R; if (bos(x, z, p)) { f(x, z, this.h(x, z)); c++; } } };
    ser(44, (x, z, y) => put(['guz3', 'guz1', 'guz3', 'olu'][r() * 4 | 0], x, z, .75 + r() * .6, { tilt: .12, y }), 2.5); ser(30, (x, z, y) => put(['kayaE1', 'kayaE2', 'kayaE3'][r() * 3 | 0], x, z, .6 + r() ** 2 * 2.4, { tilt: .35, sink: .3, y }), 2.5); ser(40, (x, z, y) => put(r() < .6 ? 'egreltiG' : 'caliG', x, z, .8 + r() * .6, { y }), 1); ser(16, (x, z, y) => put('kor', x, z, .6 + r() * .9, { y }), 1.5);
  }
};
/* yeraltı: art arda üç oda, aralarında inen iki geçit */
const ZIN = {
  x: 738, y: 120, z: 600, on: 0, ODA: [{ x: 738, y: 120, z: 600, r: 17 }, { x: 738, y: 118, z: 554, r: 17 }, { x: 738, y: 116, z: 504, r: 21 }],
  ic(x, z) { return Math.abs(x - this.x) < 34 && z < this.z + 24 && z > this.z - 126; },
  h(x, z) { const O = this.ODA; for (const o of O) if (dist2(x, z, o.x, o.z) < o.r + .5) return o.y; for (let n = 0; n < 2; n++) { const a = O[n].z - O[n].r, b = O[n + 1].z + O[n + 1].r; if (z > b && z < a) return lerp(O[n].y, O[n + 1].y, sstep(a, b, z)); } let y = O[0].y, d = 1e9; for (const o of O) { const q = dist2(x, z, o.x, o.z) - o.r; if (q < d) { d = q; y = o.y; } } return y; },
  /** kamera için: nokta bir odanın ya da geçidin içinde mi */
  icinde(x, z) { const O = this.ODA; for (const o of O) if (dist2(x, z, o.x, o.z) < o.r + .2) return true; return Math.abs(x - this.x) < 3.4 && z < O[0].z && z > O[2].z; },
  /** açık odalarla geçitlerin dışına çıkanı en yakın yere çeker */
  kis(P, kapi, r = .5) {
    const O = this.ODA; let bx = P.x, bz = P.z, bd = 1e9; for (let n = 0; n <= kapi; n++) { const o = O[n], q = dist2(P.x, P.z, o.x, o.z), m = o.r - 1.3 - Math.min(r, 3); if (q <= m) return; const e = q - m; if (e < bd) { bd = e; bx = o.x + (P.x - o.x) * m / q; bz = o.z + (P.z - o.z) * m / q; } if (n < kapi) { const w = Math.max(.2, 3.5 - r), z1 = o.z - o.r + 3.4, z0 = O[n + 1].z + O[n + 1].r - 3.4, X = clamp(P.x, o.x - w, o.x + w), Z = clamp(P.z, z0, z1), d = dist2(X, Z, P.x, P.z); if (d < .001) return; if (d < bd) { bd = d; bx = X; bz = Z; } } } P.x = bx; P.z = bz;
  }
};
/* her oyuncunun kendi yurdu: gökte küçük bir çayır. Hepsi aynı yerdedir, kimin yurdunda olduğunu `kim` söyler (otag.js) */
const OTG = {
  x: -680, y: 120, z: -680, r: 35, on: 0, o: [0, -10], or: 7.4, ag: [17.5, 4], bh: [-17, 3.5], kp: [0, 28], gl: [14.2, 20.2, 3.7],
  ic(x, z, k = 0) { return Math.hypot(x - this.x, z - this.z) < this.r + k; },
  ham(x, z) {
    const X = x - this.x, Z = z - this.z, r = Math.hypot(X, Z), n = Noise.fbm(x * .05 + 3, z * .05, 3); let h = .5 + n * 3.4 + sstep(26, 34, r) * (1.1 + n * 4); const du = (q, a, b) => { h *= sstep(a, b, dist2(X, Z, q[0], q[1])); };
    du(this.o, 8.6, 13); du(this.ag, 7.6, 11); du(this.bh, 5.6, 9); du(this.kp, 3, 7); du([0, 11], 5, 10); du(this.gl, 5, 8.5); h *= Z > -4 && Z < 28 ? sstep(1.7, 5, Math.abs(X - Math.sin(Z * .16) * 1.1)) : 1; return h - Math.max(0, r - 33.4) ** 2 * .6;
  },
  h(x, z) {
    if (dist2(x - this.x, z - this.z, this.o[0], this.o[1]) < this.or + .1) return this.y + .14;
    const N = 74; if (!this.H) { this.H = new Float32Array((N + 1) * (N + 1)); for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) this.H[j * (N + 1) + i] = this.ham(this.x - 37 + i, this.z - 37 + j); }
    const u = clamp(x - this.x + 37, 0, N - .001), v = clamp(z - this.z + 37, 0, N - .001), i = u | 0, j = v | 0, k = j * (N + 1) + i, H = this.H; return this.y + lerp(lerp(H[k], H[k + 1], u - i), lerp(H[k + N + 1], H[k + N + 2], u - i), v - j);
  },
  /** ağaç, kaya ve çiçekler; kendi rastgelesi var, dünyanın geri kalanı değişmez */
  ek(put) {
    const r = mulberry(4107), bos = (X, Z, p) => dist2(X, Z, ...this.o) > 9.4 + p && dist2(X, Z, ...this.ag) > 8.4 + p && dist2(X, Z, ...this.bh) > 6.2 + p && dist2(X, Z, ...this.kp) > 3.4 + p && dist2(X, Z, this.gl[0], this.gl[1]) > 5 + p && dist2(X, Z, 0, 11) > 4.6 + p && !(Z > -4 && Z < 28 && Math.abs(X - Math.sin(Z * .16) * 1.1) < 1.6 + p * .6);
    const ser = (n, R0, R1, p, f) => { let c = 0; for (let t = 0; t < n * 20 && c < n; t++) { const a = r() * TAU, R = Math.sqrt(lerp(R0 * R0, R1 * R1, r())), X = Math.cos(a) * R, Z = Math.sin(a) * R; if (!bos(X, Z, p)) continue; f(this.x + X, this.z + Z, this.h(this.x + X, this.z + Z), X, Z); c++; } };
    const ag = []; for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .36 + (r() - .5) * .16, R = 27.5 + r() * 4, X = Math.cos(a) * R, Z = Math.sin(a) * R; ag.push([X, Z]); put(i % 3 ? 'kayin1' : 'kayin2', this.x + X, this.z + Z, .72 + r() * .34, { tilt: .1, y: this.h(this.x + X, this.z + Z), a: r() * TAU }); }
    for (const [X, Z] of [[-27, 17], [26.500, 19], [-29, -9]]) put('kayin1', this.x + X, this.z + Z, .62 + r() * .2, { tilt: .1, y: this.h(this.x + X, this.z + Z) });
    ser(12, 24, 33, 1.2, (x, z, y) => put('kaya' + (1 + (r() * 3 | 0)), x, z, .35 + r() ** 2 * 1.1, { tilt: .35, sink: .15, y })); ser(16, 14, 33, 1, (x, z, y) => put('cali', x, z, .55 + r() * .5, { y })); ser(170, 4, 33.4, .1, (x, z, y) => put(pick(r, ['cicek', 'cicek2', 'yaprakli', 'yonca', 'bitki', 'cicek']), x, z, .65 + r() * .6, { y, nc: 1 }));
  }
};
/* Öte Âlem: efsanevi bossların boyutu. Boşlukta asılı bir meydan ve dört boss adası, aralarında taş yollar (ote.js) */
const OTE = {
  x: 0, y: 300, z: -802, r: 100, on: 0, hr: 21, ar: 22, bw: 3.3,
  /** t: kuzeyden sapma, R: uzaklık, y: yükseklik. Sıra BOSS_ORDER ile aynı */
  A: [{ t: -1.23, R: 66, y: 1.6 }, { t: -.41, R: 66, y: 3.4 }, { t: 1.23, R: 66, y: 1.6 }, { t: .41, R: 66, y: 3.4 }],
  yer(i) { const A = this.A[i]; return [this.x + Math.sin(A.t) * A.R, this.z - Math.cos(A.t) * A.R, A.t, this.y + A.y]; },
  ic(x, z, k = 0) { return z < -680 && Math.hypot(x - this.x, z - this.z) < this.r + k; },
  /** en yakın parça: d kenara uzaklık (içeride eksi), itme yönü, yükseklik, bölge (-1 meydan, 0-3 ada, 10-13 yol) */
  par(x, z) {
    const X = x - this.x, Z = z - this.z, r = Math.hypot(X, Z), q = r || 1; let e = { d: r - this.hr, nx: X / q, nz: Z / q, h: 0, b: -1 };
    for (let i = 0; i < 4; i++) {
      const A = this.A[i], s = Math.sin(A.t), c = -Math.cos(A.t), dx = X - s * A.R, dz = Z - c * A.R, l = Math.hypot(dx, dz) || 1; if (l - this.ar < e.d) e = { d: l - this.ar, nx: dx / l, nz: dz / l, h: A.y, b: i };
      const f = X * s + Z * c, a0 = this.hr - 1.5, a1 = A.R - this.ar + 1.5; if (f > a0 && f < a1) { const y = X * c - Z * s, d = Math.abs(y) - this.bw; if (d < e.d) { const k = y < 0 ? -1 : 1, u = (f - a0) / (a1 - a0); e = { d, nx: c * k, nz: -s * k, h: A.y * u * u * (3 - 2 * u), b: 10 + i }; } }
    } return e;
  },
  h(x, z) { return this.y + this.par(x, z).h; },
  kis(P, r = .5) { const e = this.par(P.x, P.z), d = e.d + r; if (d <= 0) return 0; P.x -= e.nx * d; P.z -= e.nz * d; return 1; }
};
/** yürünecek yüzey: zemin, göl buzu; adanın dışında -Infinity */
function walkH(x, z) {
  if (x < -500 && ADA.ic(x, z)) return ADA.h(x, z); if (z < -680 && OTE.ic(x, z)) return OTE.h(x, z);
  if (KULE.on && dist2(x, z, KULE.x, KULE.z) < KULE.r + .8) return KULE.y;
  if (ZIN.on && ZIN.ic(x, z)) return ZIN.h(x, z);
  if (OTG.on && OTG.ic(x, z)) return OTG.h(x, z);
  if (Math.hypot(x, z) > W.R + 18) return -1e3; let h = groundH(x, z);
  for (const L of W.lakes) if (dist2(x, z, L.x, L.z) < L.r * 1.2) h = Math.max(h, L.ice ? L.y : L.y - 1.05);
  // Biyom yalnızca taban sınırının altındaki yüksekliği değiştirir.
  if (h < -.2 && biomeAt(x, z) === 5) h = -.2;
  if (Math.abs(x) < 74 && Math.abs(z) < 74) h = Math.max(h, rootH(x, z));
  return h;
}

/* ---------- çarpışma ızgarası ---------- */
/* Kayıt beşlidir: x, z, yarıçap, üst yükseklik, üstüne çıkılabiliyorsa yüzeyi. Yerdeki canlılar yalnız ilk üçüne bakar. */
const COL = { c: 10, m: new Map(), cell(x, z) { return this.m.get(Math.floor(x / this.c) * 4096 + Math.floor(z / this.c)); },
  add(x, z, r, top = 1e9, yuz = null, rc = r) { const k = this.c; for (let i = Math.floor((x - rc) / k); i <= Math.floor((x + rc) / k); i++) for (let j = Math.floor((z - rc) / k); j <= Math.floor((z + rc) / k); j++) { const q = i * 4096 + j; (this.m.get(q) || this.m.set(q, []).get(q)).push(x, z, r, top, yuz); } },
  resolve(p, rad) { const L = this.cell(p.x, p.z); let hit = DAG.it(p, rad); if (!L) return hit; for (let i = 0; i < L.length; i += 5) { const dx = p.x - L[i], dz = p.z - L[i + 1], R = L[i + 2] + rad, d = dx * dx + dz * dz; if (d < R * R) { const q = Math.sqrt(d) || .01, f = R / q; p.x = L[i] + dx * f; p.z = L[i + 1] + dz * f; hit = true; } } return hit; },
  free(x, z, rad) { if (DAG.b(x, z) > -rad) return false; const L = this.cell(x, z); if (!L) return true; for (let i = 0; i < L.length; i += 5) if (dist2(x, z, L[i], L[i + 1]) < L[i + 2] + rad) return false; return true; },
  /** oyuncu: engelin üstündeyse geçer, içindeyse en çok `ad` kadar dışarı süzülür */
  it(p, rad, ad) { DAG.it(p, rad, ad + 2); const L = this.cell(p.x, p.z); if (!L) return; for (let i = 0; i < L.length; i += 5) { const o = L[i + 4]; if (o?.sert || p.y > L[i + 3] - .1) continue; const dx = p.x - L[i], dz = p.z - L[i + 1], R = L[i + 2] + rad, d = dx * dx + dz * dz; if (d < R * R) { if (o && p.y > o.h(p.x, p.z) - .6) continue; const q = Math.sqrt(d) || .01, m = Math.min(R - q, ad) / q; p.x += dx * m; p.z += dz * m; } } },
  /** uçarken: bu noktadaki kule, kaya ya da ağacın tepesi (sonsuz engeller sayılmaz) */
  tepe(x, z) { const L = this.cell(x, z); let h = -99; if (L) for (let i = 0; i < L.length; i += 5) if (L[i + 3] < 1e8 && L[i + 3] > h && dist2(x, z, L[i], L[i + 1]) < L[i + 2] + 3) h = L[i + 3]; return h; },
  /** kaya yüzeyi: yandan duvar, üstü zemin */
  sert(x, z) { const L = this.cell(x, z); let h = -99; if (L) for (let i = 4; i < L.length; i += 5) if (L[i]?.sert) h = Math.max(h, L[i].h(x, z)); return h; },
  /** otağ damı, tezgâh gibi yalnız üstünden basılan yüzeyler */
  kat(x, z, y) { const L = this.cell(x, z); let h = -99; if (L) for (let i = 4; i < L.length; i += 5) if (L[i] && !L[i].sert) { const q = L[i].h(x, z); if (q > h && q < y + .6) h = q; } return h; } };
/** dallar: iki metrelik gözlerde üst yarım küreler */
const DAL = { m: new Map(), add(x, y, z, r) { for (let i = Math.floor((x - r) / 2); i <= Math.floor((x + r) / 2); i++) for (let j = Math.floor((z - r) / 2); j <= Math.floor((z + r) / 2); j++) { const q = i * 4096 + j; (this.m.get(q) || this.m.set(q, []).get(q)).push(x, y, z, r); } },
  h(x, z, y) { const L = this.m.get(Math.floor(x / 2) * 4096 + Math.floor(z / 2)); let h = -99; if (L) for (let i = 0; i < L.length; i += 4) { const a = x - L[i], b = z - L[i + 2], r = L[i + 3], d = r * r - a * a - b * b; if (d > 0) { const t = L[i + 1] + Math.sqrt(d); if (t > h && t < y + .8) h = t; } } return h; } };
/** Ulu Kayın gövdesinin yarıçapı, yüksekliğe göre */
const GOVDE = [[3.4, 17.9], [9, 11.6], [14, 10.4], [36, 9.6], [70, 8], [106, 6.9], [168, 0]], govdeR = y => { y -= W.cityY; if (y <= 3.4) return 17.9; for (let i = 1; i < GOVDE.length; i++) if (y < GOVDE[i][0]) { const a = GOVDE[i - 1], b = GOVDE[i]; return lerp(a[1], b[1], (y - a[0]) / (b[0] - a[0])); } return 0; };
/** kayanın üst yüzeyi: şablondan bir kez 24x24 yükseklik haritası çıkar, her kopya kendi dönüşümüyle okur */
function kayaYuz(T, m) {
  const N = 24, H = T.hm ||= (() => { const g = T.t, P = g.attributes.position, I = g.index, n = I ? I.count : P.count; g.computeBoundingBox(); const b = g.boundingBox, R = Math.max(b.max.x, -b.min.x, b.max.z, -b.min.z) + .02, h = new Float32Array(N * N).fill(-99), k = (N - 1) / (2 * R); T.rr = R; T.kk = k; for (let i = 0; i < n; i += 3) { const v = [0, 1, 2].map(q => { const j = I ? I.getX(i + q) : i + q; return [(P.getX(j) + R) * k, P.getY(j), (P.getZ(j) + R) * k]; }), [A, B, C] = v, D = (B[2] - C[2]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[2] - C[2]); if (Math.abs(D) < 1e-9) continue; for (let x = Math.ceil(Math.min(A[0], B[0], C[0])); x <= Math.max(A[0], B[0], C[0]); x++) for (let z = Math.ceil(Math.min(A[2], B[2], C[2])); z <= Math.max(A[2], B[2], C[2]); z++) { const a = ((B[2] - C[2]) * (x - C[0]) + (C[0] - B[0]) * (z - C[2])) / D, c = ((C[2] - A[2]) * (x - C[0]) + (A[0] - C[0]) * (z - C[2])) / D, e = 1 - a - c; if (a < -.001 || c < -.001 || e < -.001) continue; const y = a * A[1] + c * B[1] + e * C[1], q = z * N + x; if (y > h[q]) h[q] = y; } } return h; })();
  const inv = m.clone().invert(), p = V3(), y0 = m.elements[13], oku = (x, z) => { x = (x + T.rr) * T.kk; z = (z + T.rr) * T.kk; const i = Math.floor(x), j = Math.floor(z); if (i < 0 || j < 0 || i > N - 2 || j > N - 2) return -99; const u = x - i, v = z - j, k = j * N + i; let s = 0, w = 0; for (const [q, g] of [[k, (1 - u) * (1 - v)], [k + 1, u * (1 - v)], [k + N, (1 - u) * v], [k + N + 1, u * v]]) if (H[q] > -50) { s += H[q] * g; w += g; } return w > .5 ? s / w : -99; };
  return { sert: 1, h(x, z) { let y = y0 + .5; for (let i = 0; i < 2; i++) { p.set(x, y, z).applyMatrix4(inv); const t = oku(p.x, p.z); if (t < -50) return -99; p.y = t; p.applyMatrix4(m); y = p.y; } return y; } };
}

/* ---------- dokular ---------- */
function makeDetail() {
  const n = 256, d = new Uint8Array(n * n * 4), r = mulberry(5), lat = {};
  const val = (x, y, p, s) => { const L = lat[p + '_' + s] || (lat[p + '_' + s] = Float32Array.from({ length: p * p }, r)); const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, U_ = u * u * (3 - 2 * u), V_ = v * v * (3 - 2 * v), g = (i, j) => L[((j % p) + p) % p * p + ((i % p) + p) % p]; return lerp(lerp(g(X, Y), g(X + 1, Y), U_), lerp(g(X, Y + 1), g(X + 1, Y + 1), U_), V_); };
  const f = (x, y, p, o, s) => { let q = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { q += val(x * p, y * p, p, s) * a; t += a; a *= .55; p *= 2; } return q / t; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / n, y = j / n, k = (j * n + i) * 4; d[k] = f(x, y, 8, 5, 1) * 255; d[k + 1] = clamp((f(x, y, 4, 6, 2) - .5) * 1.7 + .5, 0, 1) * 255; d[k + 2] = f(x, y, 32, 3, 3) * 255; d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
/* kilim bandı çizer: eli belinde, koçboynuzu, göz motifleri */
const KC = ['#8c1c2b', '#f1e3c4', '#0f7d80', '#1d1815', '#d99a2b', '#27406f'];
function kilimBand(g, x, y, w, h, seed, base = KC[0]) {
  const r = mulberry(seed); g.fillStyle = base; g.fillRect(x, y, w, h); const u = h / 10; const n = Math.max(1, Math.round(w / h)), cw = w / n;
  const st = Math.floor(r() * 4), c1 = pick(r, KC.filter(c => c !== base)), c2 = pick(r, KC.filter(c => c !== base && c !== c1));
  const step = (cx, cy, k, c) => { g.fillStyle = c; for (let i = 0; i < k; i++) { const ww = (k - i) * 2 * u * .5; g.fillRect(cx - ww, cy - (i + 1) * u * .5, ww * 2, u); } };
  for (let i = 0; i < n; i++) {
    const cx = x + cw * (i + .5), cy = y + h / 2;
    if (st === 0) { step(cx, cy, 7, c1); step(cx, cy, 4, c2); step(cx, cy, 2, base); }
    else if (st === 1) { g.fillStyle = c1; for (const s of [-1, 1]) { g.fillRect(cx + s * u * 2.4 - u * .5, y + u * 2, u, u * 6); g.fillRect(cx + s * u * 1.6 - u * 1.2, y + u * 2, u * 2.4, u); g.fillRect(cx + s * u * .9 - u * .5, y + u * 2, u, u * 2.6); } g.fillRect(cx - u * 2.6, y + u * 7, u * 5.2, u); step(cx, cy + u * .5, 2, c2); }
    else if (st === 2) { g.fillStyle = c1; for (let k = 0; k < 8; k++) { const hh = (k < 4 ? k : 7 - k) * u * 1.1 + u; g.fillRect(x + cw * i + cw * k / 8, cy - hh, cw / 8 + .5, hh * 2); } step(cx, cy, 3, c2); step(cx, cy, 1, '#f1e3c4'); }
    else { g.fillStyle = c1; g.beginPath(); g.moveTo(x + cw * i, y + h); g.lineTo(cx, y + u); g.lineTo(x + cw * (i + 1), y + h); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(x + cw * i + cw * .25, y + h); g.lineTo(cx, y + u * 4.5); g.lineTo(x + cw * (i + .75), y + h); g.fill(); }
  }
  g.fillStyle = '#1d1815'; g.fillRect(x, y, w, u * .5); g.fillRect(x, y + h - u * .5, w, u * .5); g.fillStyle = '#f1e3c4'; g.fillRect(x, y + u * .5, w, u * .35); g.fillRect(x, y + h - u * .85, w, u * .35);
}
/* UV atlası: 0-.5 keçe çadır yüzeyi + kilim, .5-1 balonlar */
const kilimAtlas = () => canvasTex(1024, 1024, (g, w) => {
  g.fillStyle = '#efe0c2'; g.fillRect(0, 0, w, w); const r = mulberry(3);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${120 + r() * 60 | 0},${90 + r() * 40 | 0},50,.07)`; g.fillRect(r() * w, r() * w, 20 + r() * 40, 2); }
  for (let i = 0; i < 8; i++) kilimBand(g, 0, i * 128, w, 128, 11 + i * 7, KC[[0, 2, 1, 0, 5, 4, 2, 0][i]]);
});

const K = (r, g, b) => new THREE.Color().setRGB(r, g, b), _c3 = new THREE.Color(), _v3c = h => _c3.set(h);
/** dizinsiz geometriyi kaynaştırır; rastgele düzlemlerle yontulmuş kaya */
const _rk = {}, _rt = {};
/** yontulacak temel küre: ortak köşeler ve dizin, ayrıntı basamağı başına bir kez */
function kayaTemel(d) {
  if (_rt[d]) return _rt[d]; const P = new THREE.IcosahedronGeometry(1, (1 << d) - 1).attributes.position, m = new Map(), V = [], I = []; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = ((Math.round(x * 4e3) + 8192) * 16384 + Math.round(y * 4e3) + 8192) * 16384 + Math.round(z * 4e3) + 8192; let q = m.get(k); if (q === undefined) { m.set(k, q = V.length / 3); V.push(x, y, z); } I.push(q); } return _rt[d] = { V, I };
}
function rockGeo(seed, d) {
  const key = seed + ',' + d; if (_rk[key]) return _rk[key].clone();
  const { V, I } = kayaTemel(d), pos = new Float32Array(V.length), r = mulberry(seed * 77 + 5), pl = []; for (let i = 0; i < 13; i++) { const u = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - u * u); pl.push([q * Math.cos(a), u, q * Math.sin(a), .62 + r() * .26]); }
  for (let i = 0; i < V.length; i += 3) { const x = V[i], y = V[i + 1], z = V[i + 2]; let R = 1 + .16 * Noise.n2(x * 1.3 + seed * 3, y * 1.3 + z * 1.9); for (const [a, b, c, e] of pl) { const t = x * a + y * b + z * c; if (t * R > e) R = lerp(R, e / t, .92); } R *= 1 + .05 * Noise.n2(x * 5 + seed, y * 5 + z * 7) - .03 * Math.abs(Noise.n2(x * 11, y * 11 - z * 13)); pos[i] = x * R; pos[i + 1] = y * R; pos[i + 2] = z * R; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(I); g.computeVertexNormals(); _rk[key] = g; return g.clone();
}
/** boru/torna dikişinde normalleri birleştirir */
/* ışıldak mantar öbeği: dalgalı şapka, benekler, altında ışık saçan lameller */
function mantarYap(hq, kat) {
  const t = new GB(), r = mulberry(77), n = hq ? 36 : 20, boya = (i0, f) => { for (let i = i0; i < t.pos.length / 3; i++) { const c = f(t.pos[i * 3], t.pos[i * 3 + 1], t.pos[i * 3 + 2], i - i0); t.col[i * 3] = c[0]; t.col[i * 3 + 1] = c[1]; t.col[i * 3 + 2] = c[2]; } }, son = () => t.pos.length / 3, mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  for (const [x, z, h, R, ex, ez] of [[0, 0, 3.9, 1.75, .25, -.15], [-1.35, .75, 2.75, 1.25, -.45, .2], [1.3, .55, 2.25, 1.15, .4, .25], [.5, -1.3, 1.5, .8, .15, -.4], [-.75, -1.05, .95, .55, -.2, -.25]]) {
    const cx = x + ex, cz = z + ez, f = r() * 9, W = (a, q) => (.055 * Math.sin(a * 5 + f) + .03 * Math.sin(a * 9 + f * 2)) * R * q * q; let i0 = son();
    t.add(tube([[x, -.4, z], [x - ex * .25, h * .35, z - ez * .25], [x + ex * .45, h * .72, z + ez * .45], [cx, h + R * .30, cz]], .17 + R * .07, .09 + R * .04, hq ? 12 : 7, hq ? 10 : 6), { tx: [kat, 0, .7] }); boya(i0, (X, Y) => { const k = clamp(Y / h, 0, 1), a = .82 + .18 * Math.sin(Y * 9 + X * 6); return mix([.16 * a, .24 * a, .20 * a], [.42 * a, .62 * a, .56 * a], k); });
    { const g = lathe([[.17 + R * .05, .05], [.30 + R * .10, -.10], [.27 + R * .09, -.12], [.13 + R * .04, .03]], n); t.add(g, { p: [lerp(x, cx, .62), h * .78, lerp(z, cz, .62)], c: K(.5, .72, .62), c2: K(.62, .9, .8), tx: [kat, 0, .7] }); }
    const ust = [[1.0, -.05], [1.02, .0], [.97, .10], [.86, .24], [.70, .37], [.50, .48], [.28, .55], [.10, .575], [0, .58]], alt = [[.0, .24], [.12, .20], [.35, .15], [.62, .06], [.85, -.02], [1.0, -.05]], sap = P => { const g = lathe(P.map(p => [p[0] * R, p[1] * R]), n), A = g.attributes.position; for (let i = 0; i < A.count; i++) { const X = A.getX(i), Z = A.getZ(i), q = Math.hypot(X, Z) / R, a = Math.atan2(Z, X); A.setY(i, A.getY(i) + W(a, q)); } g.computeVertexNormals(); weldSeam(g); return g; }, M = { p: [cx, h, cz], r: [ez * .28, 0, -ex * .28] };
    i0 = son(); t.add(sap(ust), Object.assign({ tx: [kat, 0, .45], e: .10 }, M)); boya(i0, (X, Y, Z) => { const dx = X - cx, dz = Z - cz, q = Math.min(1, Math.hypot(dx, dz) / R), a = Math.atan2(dz, dx), st = .86 + .14 * Math.sin(a * 22 + f) * sstep(.3, .9, q), b = q < .55 ? mix([.012, .085, .15], [.03, .30, .36], q / .55) : mix([.03, .30, .36], [.34, .72, .62], sstep(.55, 1, q)); return b.map(v => v * st); });
    i0 = son(); t.add(sap(alt), Object.assign({ e: .42 }, M)); boya(i0, (X, Y, Z) => { const dx = X - cx, dz = Z - cz, q = Math.min(1, Math.hypot(dx, dz) / R), a = Math.atan2(dz, dx), g = .55 + .45 * Math.cos(a * n / 2), v = (.35 + .65 * g) * lerp(1.1, .5, q); return [.50 * v, .95 * v, .72 * v]; });
    for (let i = 0, m = hq ? 11 : 6; i < m; i++) { const a = i * 2.4 + f, q = .22 + .66 * ((i + .5) / m) ** .7, y = q < .5 ? lerp(.56, .48, (q - .28) / .22) : q < .7 ? lerp(.48, .37, (q - .5) / .2) : q < .86 ? lerp(.37, .24, (q - .7) / .16) : lerp(.24, .10, (q - .86) / .11), b = (.045 + .05 * r()) * R, X = Math.cos(a) * q * R, Z = Math.sin(a) * q * R; t.add(sph(8, 5), { m: trs(M), p: [X, y * R + W(a, q), Z], r: [Math.sin(a) * q * .8, 0, -Math.cos(a) * q * .8], s: [b, b * .32, b], c: K(.62, 1.0, .85), e: .5 }); }
  }
  return t.build();
}
/* balbal: tek parça taş levhaya yüz, kollar, kadeh, kemer ve kılıç oyulur */
function balbalYont(hq, kat) {
  const nx = hq ? 52 : 30, ny = hq ? 86 : 44, P = [], D = [], I = [], g3 = (v, s) => Math.exp(-v * v / (s * s)), sg = (x, y, A) => { let m = 9; for (let i = 0; i < A.length - 1; i++) { const [ax, ay] = A[i], [bx, by] = A[i + 1], dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1); m = Math.min(m, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return m; }, bom = (d, r) => d < r ? Math.sqrt(1 - (d / r) ** 2) : 0;
  const EN = [[-.3, .43, .27], [.3, .43, .26], [.8, .45, .255], [1.2, .47, .25], [1.36, .455, .24], [1.47, .36, .215], [1.55, .20, .175], [1.60, .185, .165], [1.68, .23, .19], [1.80, .265, .21], [1.96, .27, .215], [2.08, .255, .21], [2.18, .19, .165], [2.25, .0, .0]], en = y => { let k = 0; while (k < EN.length - 2 && y > EN[k + 1][0]) k++; const a = EN[k], b = EN[k + 1], t = sstep(0, 1, (y - a[0]) / (b[0] - a[0])) * .5 + (y - a[0]) / (b[0] - a[0]) * .5; return [lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; };
  const kr = [[-.40, 1.27], [-.41, .98], [-.06, 1.03]], kl = [[.40, 1.27], [.42, .90], [.10, .82]], kc = [[.10, .80], [.33, .22]];
  for (let j = 0; j <= ny; j++) { const q = j / ny, y = q < .06 ? lerp(-.3, .15, q / .06) : q < .46 ? lerp(.15, 1.22, (q - .06) / .40) : q < .54 ? lerp(1.22, 1.62, (q - .46) / .08) : lerp(1.62, 2.25, (q - .54) / .46), [w, d] = en(y), e = y < 1.5 ? .62 : .86;
    for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1, a = PI / 2 + (u * .44 + u * u * u * .56) * PI, c = Math.cos(a), s = Math.sin(a), X0 = Math.sign(c) * Math.abs(c) ** e * w, Z0 = Math.sign(s) * Math.abs(s) ** e * d, f = sstep(.05, .55, s), x = X0, ax = Math.abs(x); let h = 0, k = 0;
      if (f > 0) { if (y > 1.5) { h += .040 * g3(y - 2.005 + ax * .12, .026) * sstep(.23, .17, ax); const ey = g3(ax - .092, .040) * g3(y - 1.948, .024); h -= .040 * ey; k += ey; h += .012 * g3(ax - .092, .024) * g3(y - 1.946, .011); const nb = lerp(.030, .052, sstep(1.98, 1.86, y)); h += (y > 1.835 && y < 2.02 ? sstep(2.02, 1.86, y) * .075 : 0) * bom(ax, nb) * sstep(1.832, 1.85, y); const by = 1.812 - ax * .30 + ax * ax * .9; h += .034 * g3(y - by, .019) * sstep(.175, .13, ax); const ag = g3(y - 1.768, .010) * sstep(.085, .06, ax); h -= .016 * ag; k += ag * .7; h += .030 * g3(y - 1.70, .045) * sstep(.12, .03, ax); h += .018 * g3(ax - .19, .05) * g3(y - 1.87, .05); const br = g3(y - 2.075, .013); h -= .014 * br; k += br * .4; }
        else { const r1 = sg(x, y, kr), r2 = sg(x, y, kl), sw = sg(x, y, kc), cu = Math.hypot(x / .075, (y - 1.115) / .105); h += .060 * bom(r1, .085) + .052 * bom(r2, .08); h += .10 * bom(cu, 1); k += .55 * (g3(r1 - .092, .014) + g3(r2 - .088, .014)) + .5 * g3(cu - 1.12, .12); if (y < 1.06 && y > .94) h += .012 * bom(Math.hypot((x + .05) / .055, (y - 1.03) / .05), 1); const kb = sstep(.052, .040, Math.abs(y - .70)); h += .022 * kb; k += .4 * g3(Math.abs(y - .70) - .058, .010); h += .016 * kb * bom(Math.hypot((((x + 1.06) % .12) - .06) / .035, (y - .70) / .028), 1); h += .030 * bom(sw, .034) * (1 - kb); k += .45 * g3(sw - .042, .010); const ks = Math.abs(Math.hypot(x, (y - 1.66) * .9) - .27); h += .014 * bom(ks, .022); k += .3 * g3(ks - .028, .008); } }
      const er = Noise.n2(X0 * 5 + 3, y * 3.2 + Z0 * 4) * .018 + Noise.n2(X0 * 13 + Z0 * 9, y * 11) * .007, hz = y < .25 ? 1 + .10 * sstep(.25, -.1, y) : 1; h *= f * (y > 1.5 ? 1.45 : 1.6); P.push(X0 * hz + c * er + .02 * Math.sin(y * 1.7), y, Z0 * hz + s * er + h); D.push(clamp(k * f, 0, 1), h); } }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(), n = P.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(I); g.computeVertexNormals(); weldSeam(g); const t = new GB(); t.add(g, { c: K(.40, .355, .30), tx: [kat, 0, .5] });
  for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], ka = (1 - .80 * D[i * 2] + clamp(D[i * 2 + 1] * 2.6, 0, .32)) * (.88 + .24 * Noise.n2(x * 19 + z * 11, y * 17)), l = sstep(.12, .42, Noise.n2(x * 4 + z * 3 + 9, y * 3.1)), m = sstep(.5, -.2, y); t.col[i * 3] *= ka * lerp(1, 1.02, l) * (1 - .35 * m); t.col[i * 3 + 1] *= ka * lerp(1, .92, l) * (1 - .22 * m); t.col[i * 3 + 2] *= ka * lerp(1, .55, l) * (1 - .5 * m); }
  return t.build();
}
function weldSeam(g) { const P = g.attributes.position, N = g.attributes.normal, m = new Map(); for (let i = 0; i < P.count; i++) { const k = `${P.getX(i).toFixed(3)},${P.getY(i).toFixed(3)},${P.getZ(i).toFixed(3)}`; (m.get(k) || m.set(k, []).get(k)).push(i); } for (const L of m.values()) if (L.length > 1) { let x = 0, y = 0, z = 0; for (const i of L) { x += N.getX(i); y += N.getY(i); z += N.getZ(i); } const q = Math.hypot(x, y, z) || 1; for (const i of L) N.setXYZ(i, x / q, y / q, z / q); } return g; }
const flatten = g => { const q = g.toNonIndexed(); q.computeVertexNormals(); return q; };
/** yaprak atlasından karo: 0 kayın 1 akçaağaç 2 çam dalı 3 çalı */
function leafQ(t) { const g = new THREE.PlaneGeometry(1, 1), u = g.attributes.uv, e = .004; for (let i = 0; i < 4; i++) u.setXY(i, (t % 2 + lerp(e, 1 - e, u.getX(i))) / 2, (Math.floor(t / 2) + lerp(1 - e, e, u.getY(i))) / 2); return g; }

/* ---------- gökyüzü anahtarları ---------- */
const SKY = [
  { t: 0, z: '#0a1233', h: '#274a7c', s: '#a9c4ff', i: 1.15, a: '#6f8bd6', g: '#2a3350', ai: 1.15 },
  { t: .17, z: '#101a45', h: '#37588e', s: '#a9c4ff', i: 1.05, a: '#7a90d6', g: '#2e3654', ai: 1.1 },
  { t: .235, z: '#4a68b0', h: '#ffbe94', s: '#ffc490', i: 2.1, a: '#c9b9d8', g: '#6b5a55', ai: 1.3 },
  { t: .33, z: '#2f7ccb', h: '#c3e4ea', s: '#fff0d2', i: 3.0, a: '#cfe4ff', g: '#8c8260', ai: 1.45 },
  { t: .5, z: '#2472c8', h: '#bfe2ee', s: '#fff6e2', i: 3.25, a: '#d3e8ff', g: '#8f8765', ai: 1.5 },
  { t: .68, z: '#3a77c2', h: '#f4dfb8', s: '#ffe0a6', i: 3.0, a: '#d9dcec', g: '#8f7a5a', ai: 1.4 },
  { t: .77, z: '#40488e', h: '#ff9a5e', s: '#ff9f58', i: 2.4, a: '#c79fc0', g: '#6b4c4a', ai: 1.25 },
  { t: .84, z: '#161f52', h: '#5b5f9c', s: '#b4b4ff', i: 1.0, a: '#8088cf', g: '#343354', ai: 1.1 },
  { t: 1, z: '#0a1233', h: '#274a7c', s: '#a9c4ff', i: 1.15, a: '#6f8bd6', g: '#2a3350', ai: 1.15 }
].map(k => { for (const q of 'zhsag') k[q] = new THREE.Color(k[q]); return k; });
/* bölge havası: sis rengi, karışım, sis uzaklığı, parçacık */
const AIR = [
  { c: '#ffe2a8', k: .1, f: 1, p: [1, .85, .45], v: [.4, -.5, .2], s: 1 },
  { c: '#ffe9b0', k: .08, f: 1.12, p: [1, .95, .7], v: [1.2, .1, .3], s: .7 },
  { c: '#f0a860', k: .3, f: .78, p: [1, .5, .15], v: [.7, -1.1, .4], s: 1.5 },
  { c: '#f7c9a0', k: .28, f: 1, p: [1, .8, .55], v: [1.6, .15, .1], s: .6 },
  { c: '#cfe6ff', k: .5, f: .72, p: [1, 1, 1], v: [1.4, -2.6, .7], s: 1.25 },
  { c: '#5a0f12', k: .74, f: .62, p: [1, .32, .06], v: [.5, 1.5, .2], s: 1.1 }
].map(a => (a.c = new THREE.Color(a.c), a));

const World = {
  t: .3, sky: { zen: new THREE.Color(), hor: new THREE.Color() }, bw: new Float32Array(6), lodlar: [], anim: [], fires: [],
  init(scene, q) {
    this.scene = scene; this.q = q; U.uDet.value = makeDetail(); this.leaf = Doku.leaf; this.kilim = kilimAtlas(); this.kilim.wrapS = THREE.RepeatWrapping;
    this.kilimMat = patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: this.kilim, side: THREE.DoubleSide }), { key: 'kilim', fc: 'vec2 wv_ = vMapUv * vec2( 210., 1500. ); float wf_ = 1. - smoothstep( .15, .6, max( fwidth( wv_.x ), fwidth( wv_.y ) ) ); diffuseColor.rgb *= ( .86 + .28 * texture2D( uDet, vWP.xz * .11 + vWP.y * .17 ).g ) * mix( 1., .72 + .42 * abs( sin( wv_.y * 3.14159 ) ) * ( .7 + .3 * abs( sin( wv_.x * 3.14159 + step( 1., mod( wv_.y, 2. ) ) * 1.57 ) ) ), wf_ );', vp: 'attribute float emi;varying float vEmi;', vb: 'vEmi=emi;', fp: 'varying float vEmi;', fe: 'totalEmissiveRadiance+=diffuseColor.rgb*vEmi*uNight;' });
    this.pm = propMat({ glow: 1.6 }); this.pmSway = propMat({ sway: .01, glow: 1.6 }); this.pmGor = propMat({ sway: .01, glow: 1.6, gor: 1 }); this.pmBil = propMat({ glow: 1.6, gor: 2 }); this.pmFar = propMat({ fogk: 2.2, glow: 1.4 });
  },
  steps() { return [[_t('9pqpp6b', 'Toprak yoğruluyor'), () => this.terrain()], [_t('zx7g9l1', 'Gök geriliyor'), () => this.skyDome()], [_t('fxw2j3x', 'Ulukayın dikiliyor'), () => this.tree()], [_t('demn7b9', 'Ormanlar uyanıyor'), () => this.props()], [_t('08w9tuh', 'Otağlar kuruluyor'), () => this.cityBuild()], [_t('q7klbjb', 'Göller doluyor'), () => (this.waters(), this.iskele())], [_t('q0j2vof', 'Çayır biçiliyor'), () => this.grass()], [_t('hyu4c5s', 'Kaplumbağa uyandırılıyor'), () => this.turtle()], [_t('4weh3g7', 'Rüzgâr çağrılıyor'), () => this.air()]]; },

  terrain() {
    DAG.B = new Float32Array((W.N + 1) ** 2);
    const N = W.N, n = N + 1, c = W.S / N, H = HT.h = new Float32Array(n * n), col = new Uint8Array(n * n * 4), half = new Uint16Array(n * n), la = new Uint8Array(n * n * 4), lb = new Uint8Array(n * n * 4), gc = new Uint8Array(n * n * 4), LW = new Float32Array(8), T3 = [0, 0, 0], tint = (r, g, b, k) => { T3[0] += r * k; T3[1] += g * k; T3[2] += b * k; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { H[j * n + i] = genHeight(i * c - W.S / 2, j * c - W.S / 2); DAG.B[j * n + i] = DAG.v; } DAG.on = 1; Otlak.duzle(H);
    const P = { bz: [new THREE.Color('#6f9a4a'), new THREE.Color('#b5a66a')], or: [new THREE.Color('#5c7d38'), new THREE.Color('#a4682f')], pe: [new THREE.Color('#e2b184'), new THREE.Color('#c67f58')], ay: [new THREE.Color('#e9f2fb'), new THREE.Color('#b9d2ea')], er: [new THREE.Color('#3b2527'), new THREE.Color('#1d1417')], ci: [new THREE.Color('#73944a'), new THREE.Color('#9d9a5c')], road: new THREE.Color('#b89a6c'), rk: new THREE.Color('#8b8377'), rkA: new THREE.Color('#6c7f98'), rkE: new THREE.Color('#2b1a1d'), rkP: new THREE.Color('#d99a72'), cliff: new THREE.Color('#7a6a58') };
    const C = new THREE.Color(), D = new THREE.Color(), nor = new Float32Array(n * n * 3), cc = new Float32Array(n * n * 3);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i * c - W.S / 2, z = j * c - W.S / 2, k = j * n + i, h = H[k], hx = H[j * n + Math.min(N, i + 1)] - H[j * n + Math.max(0, i - 1)], hz = H[Math.min(N, j + 1) * n + i] - H[Math.max(0, j - 1) * n + i];
      _v.set(-hx, 2 * c, -hz).normalize(); nor.set([_v.x, _v.y, _v.z], k * 3);
      const w = biomeW(x, z), nz = clamp(Noise.fbm(x * .035, z * .035, 3) + .5, 0, 1), sl = 1 - _v.y; C.setRGB(0, 0, 0); let gd = 0; const rd = roadAt(x, z);
      const mix = (p, q, t) => { D.copy(p[0]).lerp(p[1], t); C.r += D.r * q; C.g += D.g * q; C.b += D.b * q; };
      if (w[0]) { mix(P.ci, w[0], nz); gd += w[0] * .55; } if (w[1]) { mix(P.bz, w[1], nz); gd += w[1]; } if (w[2]) { mix(P.or, w[2], sstep(.35, .7, nz)); gd += w[2] * .8; }
      if (w[3]) { mix(P.pe, w[3], sstep(.2, .8, (Math.sin(h * 1.5) * .5 + .5) * .7 + nz * .3)); gd += w[3] * .16 * sstep(.5, .7, nz); } if (w[4]) { mix(P.ay, w[4], nz * .7 + sl); gd += 0; } if (w[5]) { mix(P.er, w[5], nz); gd += w[5] * .1 * sstep(.5, .7, nz); }
      const rock = sstep(.12, .3, sl) * (w[3] > .5 ? .5 : 1); D.copy(P.rk); if (w[4] > .3) D.lerp(P.rkA, w[4]); if (w[5] > .3) D.lerp(P.rkE, w[5]); if (w[3] > .3) D.lerp(P.rkP, w[3]);
      C.lerp(D, rock); gd *= 1 - sstep(.05, .16, sl); const r = Math.hypot(x, z);
      if (rd) { C.lerp(w[4] > .5 ? D.set('#c3cfdd') : w[5] > .5 ? D.set('#51383a') : P.road, rd * .85); gd *= 1 - rd; }
      for (const L of W.lakes) { const d = dist2(x, z, L.x, L.z); if (d < L.r * 1.3) { const s = 1 - sstep(L.r * .95, L.r * 1.28, d); C.lerp(L.ice ? D.set('#8fc3e0') : D.set('#dcc68c'), s * .8); gd *= 1 - s; } }
      for (const A of ARENAS) { const d = dist2(x, z, A.x, A.z), s = 1 - sstep(A.r * .75, A.r * 1.25, d); if (s > 0) { C.lerp(D.set(A.k === 'erlik' ? '#1c1013' : A.k === 'sahmeran' ? '#b98a63' : A.k === 'kizilbey' ? '#8a4f3a' : A.dy === 5 ? '#241417' : A.dy === 4 ? '#b9cde2' : A.dy === 3 ? '#c39068' : A.dy === 2 ? '#7a6a3e' : '#a3915c'), s * .75); gd *= 1 - s; } }
      const oz = Otlak.iz(x, z); if (oz > 0) { C.lerp(D.set(w[4] > .5 ? '#b4c9de' : w[5] > .5 ? '#2a1a1c' : w[3] > .5 ? '#c08a5e' : w[2] > .5 ? '#8a5c36' : '#a08a56'), oz * .8); gd *= 1 - oz * .82; }
      if (h < 0) C.lerp(w[5] > .5 ? D.set('#ff5a12') : w[4] > .5 && r < W.R - 20 ? D.set('#1d5f8f') : P.cliff, sstep(0, -3, h) * (w[5] > .5 && r < W.R - 20 ? .6 : 1)); if (r > W.R - 14) { gd *= 1 - sstep(W.R - 14, W.R - 2, r); C.lerp(P.cliff, sstep(W.R - 4, W.R + 10, r)); }
      if (r < 36) gd *= sstep(33, 37, r);
      /* katman payları ve büyük ölçekli ton */
      LW.fill(0); T3[0] = T3[1] = T3[2] = 0; const n2 = clamp(Noise.fbm(x * .011 + 9, z * .011, 3) + .5, 0, 1), n3 = Noise.n2(x * .06, z * .06) * .5 + .5, gold = sstep(.42, .75, n2);
      const add = (l, q, a, b, c) => { if (q > 0) { LW[l] += q; tint(a, b, c, q); } };
      if (w[0]) { const pv = r < 40 ? 1 : sstep(.62, .5, n3 + sstep(40, 66, r) * .5); add(7, w[0] * pv, 1.02, .98, .92); add(0, w[0] * (1 - pv), lerp(1, 1.35, nz), lerp(1, 1.12, nz), .85); gd *= 1 - w[0] * pv; }
      if (w[1]) { const dr = sstep(.72, .86, n3) * .55; add(0, w[1] * (1 - dr), lerp(1, 2.05, gold), lerp(1.02, 1.42, gold), lerp(.9, .95, gold)); add(2, w[1] * dr, 1.05, 1, .85); }
      if (w[2]) { const lf = sstep(.3, .55, nz); add(1, w[2] * lf, lerp(.95, 1.5, n2), lerp(.9, 1.35, n2), 1); add(0, w[2] * (1 - lf), 1.15, 1, .8); }
      if (w[3]) { const st = Math.sin(h * 1.5) * .5 + .5, gr = sstep(.62, .8, n3) * .6; add(3, w[3] * (1 - gr), lerp(1.05, .78, st), lerp(1.02, .66, st), lerp(1, .62, st)); add(0, w[3] * gr, 2.2, 1.4, 1); }
      if (w[4]) add(4, w[4], .70, .75, .82); if (w[5]) { /* kor çatlaklar öbek öbek, arası kül ve kömür */ const ku = clamp(sstep(.34, .66, n3) * .75 + .12, 0, .85); add(5, w[5] * (1 - ku), 1.0, .92, .98); add(2, w[5] * ku, .25, .29, .46); }
      if (rd > 0) { const q = Math.min(1, rd * 1.1), inC = w[0]; for (let i = 0; i < 8; i++) LW[i] *= 1 - q; for (let i = 0; i < 3; i++) T3[i] *= 1 - q; add(7, q * inC, 1, .97, .9); const t = w[4] > .5 ? [1.1, 1.25, 1.6] : w[5] > .5 ? [.42, .34, .42] : w[3] > .5 ? [1.5, 1.4, 1.35] : [1.12, 1.08, 1]; add(2, q * (1 - inC), ...t); }
      for (const L of W.lakes) { const d = dist2(x, z, L.x, L.z); if (d < L.r * 1.3) { const q = (1 - sstep(L.r * .98, L.r * 1.26, d)) * .95; for (let i = 0; i < 8; i++) LW[i] *= 1 - q; for (let i = 0; i < 3; i++) T3[i] *= 1 - q; L.ice ? add(4, q, .7, .9, 1.1) : add(2, q, 1.25, 1.2, 1.05); } }
      for (const A of ARENAS) { const d = dist2(x, z, A.x, A.z), q = 1 - sstep(A.r * .7, A.r * 1.15, d); if (q > 0) { for (let i = 0; i < 8; i++) LW[i] *= 1 - q; for (let i = 0; i < 3; i++) T3[i] *= 1 - q; A.k === 'erlik' ? (add(7, q * .74, .34, .25, .29), add(5, q * .26, .8, .7, .8)) : A.k === 'sahmeran' ? add(7, q, 1.5, 1.1, .85) : A.dy === 5 ? (add(7, q * .7, .36, .26, .30), add(5, q * .3, .8, .7, .8)) : A.dy === 4 ? (add(7, q * .55, .92, 1.06, 1.3), add(4, q * .45, .8, .9, 1.04)) : A.dy === 3 ? add(7, q, 1.42, 1.08, .86) : A.dy ? add(7, q, 1.02, 1.0, .84) : add(2, q, 1.1, 1.05, .9); } }
      if (oz > 0) { const q = oz * .94; for (let i = 0; i < 8; i++) LW[i] *= 1 - q; for (let i = 0; i < 3; i++) T3[i] *= 1 - q; w[4] > .5 ? (add(2, q * .3, 1.0, 1.16, 1.5), add(4, q * .7, .70, .79, .92)) : w[5] > .5 ? (add(2, q * .8, .30, .25, .28), add(5, q * .2, .62, .52, .56)) : w[3] > .5 ? add(2, q, 1.42, 1.16, .98) : w[2] > .5 ? add(2, q, .98, .80, .66) : add(2, q, 1.06, .98, .84); }
      const rk = Math.max(sstep(lerp(.10, .24, w[4]), lerp(.26, .46, w[4]), sl) * (w[4] > .5 ? .94 : 1), r > W.R - 6 ? sstep(W.R - 6, W.R + 6, r) : 0, sstep(0, -3, h)); if (rk > 0) { for (let i = 0; i < 8; i++) LW[i] *= 1 - rk; for (let i = 0; i < 3; i++) T3[i] *= 1 - rk; const e = w[5], y = w[4], p = w[3]; add(6, rk, 1.25 + p * 1.9 - e * .85 + y * .3, 1.2 + p * .55 - e * .88 + y * .55, 1.1 + p * .1 - e * .74 + y * 1.1); }
      { let q = 0; for (let i = 0; i < 8; i++) q += LW[i]; q = q || 1; for (let i = 0; i < 4; i++) { la[k * 4 + i] = LW[i] / q * 255; lb[k * 4 + i] = LW[i + 4] / q * 255; } const v = .94 + .12 * hash2(i, j); for (let i = 0; i < 3; i++) cc[k * 3 + i] = T3[i] / q * v; const f = w[2] > .4 ? .55 + n3 * .3 : 1; D.setRGB(.178 * lerp(1, 2.05, gold * w[1]) * (1 + w[2] * .9 + w[3] * 1.3 + w[0] * .25), .225 * lerp(1, 1.42, gold * w[1]) * (1 + w[3] * .45 + w[0] * .08), .062 * (1 + w[3] * .4)).convertLinearToSRGB(); gc[k * 4] = clamp(D.r, 0, 1) * 255; gc[k * 4 + 1] = clamp(D.g, 0, 1) * 255; gc[k * 4 + 2] = clamp(D.b, 0, 1) * 255; gc[k * 4 + 3] = clamp(gd * f, 0, 1) * 255; }
      D.copy(C).convertLinearToSRGB(); col[k * 4] = clamp(D.r, 0, 1) * 255; col[k * 4 + 1] = clamp(D.g, 0, 1) * 255; col[k * 4 + 2] = clamp(D.b, 0, 1) * 255; col[k * 4 + 3] = clamp(gd, 0, 1) * 255; half[k] = THREE.DataUtils.toHalfFloat(h);
    }
    this.colors = col;
    const mat = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
      key: 'terrain' + (this.q.shadow ? 1 : 0), def: this.q.shadow ? { HQ: 1 } : {}, vp: 'attribute vec4 la,lb; varying vec4 vA,vB; varying vec3 vN;', vb: 'vA = la; vB = lb; vN = normal;',
      fp: 'uniform highp sampler2DArray uTa,uTn; varying vec4 vA,vB; varying vec3 vN; uniform float uIslak; vec3 tn_; float em_, ispk_; vec3 yn_;',
      fc: `vec2 g_ = vWP.xz, dx_ = dFdx( g_ ), dy_ = dFdy( g_ ); float ds_ = distance( vWP, cameraPosition ), fr_ = smoothstep( 14., 90., ds_ ); vec3 al_ = vec3( 0. ); tn_ = vec3( 0. ); em_ = 0.; float tw_ = 0.; vec3 cr_ = normalize( vN );
#define LY( L, W, S ) if ( W > .015 ) { vec3 u_ = vec3( g_ * S, L ); vec4 n_ = vec4( .5 ); if ( fr_ < .999 ) n_ = textureGrad( uTn, u_, dx_ * S, dy_ * S ); vec3 a_ = textureGrad( uTa, u_, dx_ * S, dy_ * S ).rgb; vec2 g2_ = mat2( .8, .6, -.6, .8 ) * g_ * S * .23; a_ = mix( a_, textureGrad( uTa, vec3( g2_, L ), mat2( .8, .6, -.6, .8 ) * dx_ * S * .23, mat2( .8, .6, -.6, .8 ) * dy_ * S * .23 ).rgb, .28 + .5 * fr_ ); float lav_ = 0.; if ( L == 5. ) { float ld_ = log2( 512. * S * max( length( dx_ ), length( dy_ ) ) + 1e-6 ); vec3 b_ = textureLod( uTa, u_, max( ld_, 2.6 ) ).rgb; lav_ = smoothstep( .02, .26, b_.r - b_.g * 2.4 ) * mix( smoothstep( .30, .07, n_.b + .10 * ( texture2D( uDet, g_ * 1.7 ).g - .4 ) ), 1., fr_ ); a_ = mix( a_ * vec3( 1., .75, .7 ), b_, lav_ * .8 ); } float w_ = W * ( .06 + exp( ( n_.b - .5 ) * 5. * ( 1. - fr_ * .7 ) ) * W ); al_ += a_ * w_; tn_ += vec3( n_.x * 2. - 1., 0., 1. - n_.y * 2. ) * w_; tw_ += w_; if ( L == 5. ) em_ += w_ * lav_ * ( .25 + .75 * smoothstep( -.1, .6, sin( g_.x * .05 + 1.3 * sin( g_.y * .043 ) ) * sin( g_.y * .051 + g_.x * .013 ) ) ); }
LY( 0., vA.x, .42 ) LY( 1., vA.y, .40 ) LY( 2., vA.z, .34 ) LY( 3., vA.w, .26 ) LY( 4., vB.x, .22 ) LY( 5., vB.y, .14 ) LY( 7., vB.w, .30 )
#ifdef HQ
#define RKA( U, E, F ) mix( textureGrad( uTa, U, E, F ), textureGrad( uTa, vec3( ( U ).yx * .27 + .37, 6. ), ( E ).yx * .27, ( F ).yx * .27 ), rf_ )
#define RKN( U, E, F ) mix( textureGrad( uTn, U, E, F ), textureGrad( uTn, vec3( ( U ).yx * .27 + .37, 6. ), ( E ).yx * .27, ( F ).yx * .27 ).grba, rf_ )
#define RKS .115
#else
#define RKA( U, E, F ) textureGrad( uTa, U, E, F )
#define RKN( U, E, F ) textureGrad( uTn, U, E, F )
#define RKS .058
#endif
if ( vB.z > .015 ) { float rf_ = .25 + .75 * smoothstep( 9., 46., ds_ ); vec3 q_ = vWP * RKS, X_ = dFdx( q_ ), Y_ = dFdy( q_ ), k_ = pow( abs( cr_ ), vec3( 3. ) ); k_ /= k_.x + k_.y + k_.z; vec3 a_ = vec3( 0. ), m_ = vec3( 0. ); vec4 n_; float h_ = 0.;
 if ( k_.x > .03 ) { vec3 u_ = vec3( q_.z, - q_.y, 6. ); vec2 e_ = vec2( X_.z, - X_.y ), f_ = vec2( Y_.z, - Y_.y ); a_ += k_.x * RKA( u_, e_, f_ ).rgb; n_ = RKN( u_, e_, f_ ); h_ += k_.x * n_.b; m_ += k_.x * vec3( 0., n_.y * 2. - 1., n_.x * 2. - 1. ); }
 if ( k_.z > .03 ) { vec3 u_ = vec3( q_.x, - q_.y, 6. ); vec2 e_ = vec2( X_.x, - X_.y ), f_ = vec2( Y_.x, - Y_.y ); a_ += k_.z * RKA( u_, e_, f_ ).rgb; n_ = RKN( u_, e_, f_ ); h_ += k_.z * n_.b; m_ += k_.z * vec3( n_.x * 2. - 1., n_.y * 2. - 1., 0. ); }
 if ( k_.y > .03 ) { vec3 u_ = vec3( q_.xz, 6. ); a_ += k_.y * RKA( u_, X_.xz, Y_.xz ).rgb; n_ = RKN( u_, X_.xz, Y_.xz ); h_ += k_.y * n_.b; m_ += k_.y * vec3( n_.x * 2. - 1., 0., 1. - n_.y * 2. ); }
 float w_ = vB.z * ( .06 + exp( ( h_ - .4 ) * 5. ) * vB.z ); al_ += a_ * w_; tn_ += m_ * w_ * 1.3; tw_ += w_; }
al_ /= max( tw_, 1e-4 ); tn_ /= max( tw_, 1e-4 ); em_ /= max( tw_, 1e-4 );
diffuseColor.rgb = al_ * vColor * ( .74 + .52 * texture2D( uDet, g_ * .031 + .37 ).g );
ispk_ = 0.; if ( uIslak > .01 ) { float dz_ = smoothstep( .955, .995, cr_.y ) * ( 1. - vB.x ) * ( 1. - .55 * vA.x ); ispk_ = uIslak * dz_ * smoothstep( .50, .60, texture2D( uDet, g_ * .053 + .11 ).g + .10 * vA.z ); diffuseColor.rgb *= mix( 1., .60 - .18 * ispk_, uIslak * ( 1. - vB.x * .8 ) ); }` + CLOUD_FC,
      fe: `yn_ = normal; normal = normalize( normal + mat3( viewMatrix ) * tn_ * ( 1.15 - .75 * fr_ ) );
if ( uIslak > .01 ) { vec2 rp_ = texture2D( uDet, g_ * .9 + vec2( uTime * .11, uTime * .07 ) ).rg - texture2D( uDet, g_ * .9 - vec2( uTime * .08, uTime * .12 ) + .4 ).rg; vec3 wn_ = normalize( mix( normal, normalize( yn_ + mat3( viewMatrix ) * vec3( rp_.x, 0., rp_.y ) * .16 ), ispk_ ) ), vd_ = normalize( vViewPosition ); float fr2_ = pow( 1. - clamp( dot( wn_, vd_ ), 0., 1. ), 4. ); totalEmissiveRadiance += uRim * uIslak * fr2_ * ( .10 + .62 * ispk_ ) * ( 1. - vB.x ) * ( 1. - .82 * uNight ); }
totalEmissiveRadiance += mix( vec3( 1.7, .16, .02 ), vec3( 2.7, .80, .16 ), smoothstep( .15, .85, em_ ) ) * em_ * ( .7 + .5 * sin( uTime * 1.1 + vWP.x * .35 + vWP.z * .27 ) );
float lv_ = smoothstep( 1.2, -.4, vWP.y ) * vB.y; totalEmissiveRadiance += vec3( 1.9, .4, .05 ) * lv_ * .6;
float sn_ = vB.x * step( .982, texture2D( uDet, g_ * 3.7 + floor( cameraPosition.xz * 3. ) * .013 ).b * ( 1. - fr_ ) + .28 ); totalEmissiveRadiance += vec3( .9, 1.1, 1.4 ) * sn_ * ( 1. - uNight * .6 );`
    });
    const g = this.ground = new THREE.Group(), CS = 28, kume = {};
    for (let J = 0; J < N; J += CS) for (let I = 0; I < N; I += CS) {
      const cx = (I + CS / 2) * c - W.S / 2, cz = (J + CS / 2) * c - W.S / 2; if (Math.hypot(cx, cz) > W.R + 90) continue;
      const m = CS + 1, p = new Float32Array(m * m * 3), nn = new Float32Array(m * m * 3), q = new Float32Array(m * m * 3), A4 = new Uint8Array(m * m * 4), B4 = new Uint8Array(m * m * 4), idx = [];
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const k = (J + j) * n + I + i, l = (j * m + i) * 3; p[l] = (I + i) * c - W.S / 2; p[l + 1] = H[k]; p[l + 2] = (J + j) * c - W.S / 2; for (let t = 0; t < 3; t++) { nn[l + t] = nor[k * 3 + t]; q[l + t] = cc[k * 3 + t]; } for (let t = 0; t < 4; t++) { A4[(j * m + i) * 4 + t] = la[k * 4 + t]; B4[(j * m + i) * 4 + t] = lb[k * 4 + t]; } if (i < CS && j < CS) { const a = j * m + i; if (Math.hypot(p[l], p[l + 2]) < W.R + 48) idx.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); } }
      if (!idx.length) continue; const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(p, 3)); ge.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); ge.setAttribute('color', new THREE.BufferAttribute(q, 3)); ge.setAttribute('la', new THREE.BufferAttribute(A4, 4, true)); ge.setAttribute('lb', new THREE.BufferAttribute(B4, 4, true)); ge.setIndex(idx);
      const me = new THREE.Mesh(ge, mat), ic = (a, b, e) => [a, b, e].every(i => Math.hypot(p[i * 3], p[i * 3 + 2]) < W.R + 56); me.receiveShadow = true; me.renderOrder = 1; /* zemin en son: önündekilerin kapattığı yer boşuna boyanmasın */ me.matrixAutoUpdate = false; g.add(me); ge.computeBoundingSphere(); ge.computeBoundingBox(); const kk = (I / CS >> 1) + ',' + (J / CS >> 1); this.lodlar.push({ m: me, c: ge.boundingSphere.center, r: 62, g: [ge, paylas(ge, kareLod(CS, 2, ic)), paylas(ge, kareLod(CS, 4, ic))], d: [this.q.uzak[0], this.q.uzak[1]], far: 1e9 }); (kume[kk] ||= []).push(this.lodlar[this.lodlar.length - 1]);
    }
    /* uzaktaki dört komşu parça tek çizimde: üçgenler aynı, yalnız çağrı azalır */
    this.kume = Object.values(kume).filter(L => L.length > 1).map(L => { const m = new THREE.Mesh(birGeo(L.map(l => l.g[2])), mat); m.receiveShadow = true; m.renderOrder = 1; m.matrixAutoUpdate = false; m.visible = false; g.add(m); return { m, L }; });
    this.scene.add(g);
    const ht = new THREE.DataTexture(half, n, n, THREE.RedFormat, THREE.HalfFloatType); ht.magFilter = ht.minFilter = THREE.LinearFilter; ht.needsUpdate = true; U.uHM.value = ht;
    const ct = new THREE.DataTexture(gc, n, n); ct.colorSpace = THREE.SRGBColorSpace; ct.magFilter = ct.minFilter = THREE.LinearFilter; ct.needsUpdate = true; U.uCM.value = ct; const lt = new THREE.DataTexture(la, n, n); lt.magFilter = lt.minFilter = THREE.LinearFilter; lt.needsUpdate = true; this.layT = lt;
  },

  skyDome() {
    const uni = this.su = { zen: { value: this.sky.zen }, hor: { value: this.sky.hor }, sunC: { value: new THREE.Color() }, sunD: { value: V3(0, 1, 0) }, moonD: { value: V3(0, 1, 0) }, night: { value: 0 }, uTime: U.uTime, uDet: U.uDet, aur: { value: 0 }, hell: { value: 0 }, kap: { value: 0 }, sim: { value: 0 }, kapC: { value: new THREE.Color() } };
    const m = this.skyM = new THREE.ShaderMaterial({ uniforms: uni, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform vec3 zen,hor,sunC,sunD,moonD;uniform float night,uTime,aur,hell,kap,sim;uniform vec3 kapC;uniform sampler2D uDet;
vec4 L(vec2 p){return textureLod(uDet,p,0.);}float CB(vec2 q){vec2 p=vec2(q.x*7.,q.y*1.1+uTime*.00012);return L(p).g*.52+L(p*vec2(2.,2.3)+.31).g*.26+L(p*vec2(5.,5.2)+.7).r*.14+L(p*vec2(11.,11.)+uTime*.0009).r*.08;}float CA(vec2 p){return texture2D(uDet,p).g*.54+texture2D(uDet,p*2.3+.17).g*.25+texture2D(uDet,p*5.1-uTime*.0006).r*.13+texture2D(uDet,p*12.3+uTime*.0012).r*.08;}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float y=v.y;float t=pow(clamp(y,0.,1.),.52);vec3 c=mix(hor,zen,t);
float sd=max(dot(v,sunD),0.);c+=sunC*(pow(sd,6.)*.16+pow(sd,40.)*.3)*(1.-night);c+=sunC*smoothstep(.9991,.9995,sd)*7.*(1.-night);
float md=max(dot(v,moonD),0.);if(night>.01){
 vec3 mx=normalize(cross(moonD,vec3(0.,1.,0.)));vec2 mu=vec2(dot(v,mx),dot(v,cross(mx,moonD)));float disc=smoothstep(.052,.049,length(mu))*step(0.,dot(v,moonD));float cr=texture2D(uDet,mu*3.+.3).g;
 c+=night*(disc*vec3(.95,.97,1.)*(.55+cr*.9)*1.3+pow(md,60.)*vec3(.25,.33,.5)*.7);
 vec2 g=vec2(atan(v.z,v.x)*38.1972,asin(y)*38.);vec2 id=floor(g),f=fract(g)-.5;float r=h21(id);vec2 o=(vec2(h21(id+3.),h21(id+7.))-.5)*.7;float st=smoothstep(.11*r,0.,length((f-o)*vec2(max(.15,cos(asin(y))),1.)));
 c+=night*(1.-disc)*st*step(.52,r)*smoothstep(.02,.3,y)*(.7+.5*sin(uTime*2.+r*40.))*mix(vec3(.7,.85,1.),vec3(1.,.85,.6),h21(id+9.))*1.7;
 float mw=L(vec2(atan(v.z,v.x)*.3183099,y*.9)).g*smoothstep(.55,.0,abs(v.x*.5+v.y*.6-v.z*.45));c+=night*mw*vec3(.16,.2,.38)*smoothstep(0.,.4,y);}
if(aur>.01&&y>.02){float a=atan(v.z,v.x);float w=L(vec2(a*.3183099+uTime*.004,uTime*.006)).g;float b=abs(y-.32-(w-.5)*.55);float s=L(vec2(a*2.5464791+uTime*.01,.4)).r;float k=smoothstep(.26,0.,b)*(.35+s*1.1)*smoothstep(.02,.18,y);c+=aur*k*mix(vec3(.05,.95,.55),vec3(.35,.25,1.),smoothstep(.2,.6,y+(w-.5)*.4))*.8;}
if(y>-.06){vec3 lit=mix(vec3(1.),sunC,.55)*(1.-night*.86)*.80+hor*.08,shd=mix(zen*.95+hor*.26,hor*.62,.42)*(1.-night*.35);
 /* ufukta yükselen küme bulutlar */
 {float a=atan(v.z,v.x)/6.28319,yy=y+.05;vec2 q=vec2(a,yy);float hi=.13+.34*L(vec2(a*2.,.37)).g+.08*L(vec2(a*5.,.71)).r;float n=CB(q),k=n-pow(yy/hi,1.3)*.34-.20;float al=smoothstep(.0,.10,k)*smoothstep(-.06,.0,y);
 if(al>.002){float sa=atan(sunD.z,sunD.x)/6.28319,da=fract(sa-a+.5)-.5;vec2 to=normalize(vec2(da*.35,max(sunD.y,.12)*.10+.001))*vec2(.010,.030);float sh=clamp((CB(q+to)-n)*4.6+.62+smoothstep(0.,hi,yy)*-.55,0.,1.);vec3 cc=mix(lit,shd,sh);cc+=sunC*pow(sd,10.)*(1.-smoothstep(.0,.16,k))*1.2*(1.-night);cc=mix(cc,hor,.30+.45*smoothstep(.12,-.02,y));c=mix(c,cc,al*.95);}}
 /* tepeden geçen pamuk öbekleri */
 if(y>.03){vec2 p=v.xz/(y+.16)*.105+uTime*vec2(.0011,.0005);float n=CA(p),al=smoothstep(.47,.60,n)*smoothstep(.05,.26,y);if(al>.002){float s1=CA(p+sunD.xz*.014),s2=CA(p+sunD.xz*.036);float sh=clamp((s1-.46)*1.9+(s2-.46)*1.5+(n-.56)*.9,0.,1.);vec3 cc=mix(lit,shd*1.04,sh*.85);cc+=sunC*pow(sd,14.)*(1.-smoothstep(.48,.62,n))*1.6*(1.-night);c=mix(c,mix(cc,c,.10),al*.93);}}}
c=mix(c,vec3(.36,.06,.035)*(.55+.9*texture2D(uDet,v.xz/(abs(y)+.25)*.12+uTime*.002).g),hell*smoothstep(.75,-.05,y)*.85);
if(kap>.004){vec2 p=v.xz/(abs(y)+.22)*.085+uTime*vec2(.0016,.0007);float n=CA(p),h=smoothstep(.0,.28,y);vec3 g=kapC*mix(1.,.62+.95*smoothstep(.34,.66,n),h);g*=mix(1.,.86,h);g+=sim*vec3(.55,.62,.8)*(.35+1.3*smoothstep(.4,.62,n))*h;c=mix(c,g,min(1.,kap*1.08));}
gl_FragColor=vec4(c,1.);}` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), m); this.dome.frustumCulled = false; this.dome.renderOrder = 2; /* gök en son: yalnız açıkta kalan yeri boyanır */ this.scene.add(this.dome);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; this.sun.shadow.normalBias = .06; this.sun.shadow.bias = -.0004; this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); this.scene.add(this.hemi);
    this.lamp = new THREE.PointLight(0xffa050, 0, 26, 1.4); this.scene.add(this.lamp);
    this.fog = this.scene.fog = new THREE.Fog(0xffffff, 40, 420);
    /* gökteki çatlak: göktaşları buradan düşer */
    const ck = canvasTex(256, 512, (g, w, h) => {
      const r = mulberry(77); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
      const br = (x, y, a, l, t) => { for (let i = 0; i < l; i++) { const nx = x + Math.cos(a) * 10, ny = y + Math.sin(a) * 10; for (const [lw, al] of [[t * 7, .05], [t * 3.2, .12], [t, .9]]) { g.strokeStyle = `rgba(255,${lw > t * 2 ? 90 : 210},${lw > t * 2 ? 60 : 170},${al})`; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); } x = nx; y = ny; a += (r() - .5) * .9; if (r() < .17 && t > .8) br(x, y, a + (r() < .5 ? -1 : 1) * (.6 + r() * .5), l * .32 | 0, t * .55); t *= .985; } };
      br(128, 30, PI / 2, 44, 4.5);
    });
    this.crack = new THREE.Mesh(new THREE.PlaneGeometry(210, 420), new THREE.MeshBasicMaterial({ map: ck, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.5, 1, .9) })); this.crack.renderOrder = -9; this.scene.add(this.crack);
  },

  tree() {
    const b = new GB(), b0_ = b, r = mulberry(9), hq = this.q.shadow > 0, yq = this.q.shadow > 1024, by = W.cityY; this.brTips = []; this.bulut = []; this.isikD = [];
    /* Ulu Kayın: Süt Ak Göl'ün ortasında ak kabuklu dokuz damar birbirine sarılır, dokuz dala açılır.
       Kökler havuzun içinde kalır; meydana taşmaz, üstlerine çıkılmaz. */
    const strand = (P, seg, rad, seed, o) => {
      const cv = new THREE.CatmullRomCurve3(P.map(p => V3(p[0], p[1], p[2])), false, 'centripetal'), L = cv.getLength(), n = P.length - 1, pos = [], uv = [], idx = [], T = V3(), N = V3(), B = V3(), q = V3(), pT = V3(); cv.arcLengthDivisions = 300; cv.updateArcLengths();
      for (let j = 0; j <= seg; j++) { const s = j / seg, t = cv.getUtoTmapping(s); cv.getPoint(t, q); cv.getTangent(t, T); if (!j) { N.set(0, 1, 0).cross(T); if (N.lengthSq() < .01) N.set(1, 0, 0).cross(T); N.normalize(); } else { N.addScaledVector(T, -N.dot(T)).normalize(); } B.crossVectors(T, N); const f = t * n, i = Math.min(n - 1, f | 0), R0 = lerp(P[i][3], P[i + 1][3], f - i), v = s * L;
        for (let k = 0; k <= rad; k++) { const a = k / rad * TAU, c = Math.cos(a), d = Math.sin(a), rg = (Math.abs(Math.sin(a * 2.5 + v * .06 + seed)) - .5) * .16 + Noise.n2(c * 1.7 + seed * 5, d * 1.7 + v * .13) * .22 + Noise.n2(c * 4 + seed, d * 4 + v * .4) * .07, R = R0 * (1 + rg); pos.push(q.x + (N.x * c + B.x * d) * R, q.y + (N.y * c + B.y * d) * R, q.z + (N.z * c + B.z * d) * R); uv.push(k / rad, v / 4.6); if (j < seg && k < rad) { const m = j * (rad + 1) + k; idx.push(m, m + 1, m + rad + 1, m + 1, m + rad + 2, m + rad + 1); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); weldSeam(g); const i0 = b.pos.length / 3; b.add(g, Object.assign({ ao: 0 }, o)); g.computeBoundingBox();
      for (let i = i0; i < b.pos.length / 3; i++) { const x = b.pos[i * 3], y = b.pos[i * 3 + 1], z = b.pos[i * 3 + 2], nx = b.nor[i * 3], ny = b.nor[i * 3 + 1], nz = b.nor[i * 3 + 2], R = Math.hypot(x, z) || 1, in_ = sstep(16, 9, R) * sstep(-4, 6, y), k = lerp(1, lerp(.20, 1.06, sstep(-.45, .75, (nx * x + nz * z) / R)), in_) * lerp(.55, 1, sstep(-2, 5, y)), m = sstep(.35, .85, ny + Noise.n2(x * .4, z * .4) * .35) * sstep(9, 1.5, y) * .3; b.col[i * 3] *= k * lerp(1, .50, m); b.col[i * 3 + 1] *= k * lerp(1, .80, m); b.col[i * 3 + 2] *= k * lerp(1, .32, m); }
    };
    const dalla = (P, i0) => { const cv = new THREE.CatmullRomCurve3(P.map(p => V3(p[0], p[1], p[2])), false, 'centripetal'), n = P.length - 1, q = V3(), N = (n - i0) * 44; for (let k = 0; k <= N; k++) { const f = Math.min(n - 1e-4, i0 + (n - i0) * k / N), j = f | 0, R = lerp(P[j][3], P[j + 1][3], f - j) * .97; if (R < .32) continue; cv.getPoint(f / n, q); if (Math.hypot(q.x, q.z) > 6.5) DAL.add(q.x, q.y + by, q.z, R); } };
    const hx = (a, y, o = 0) => { const R = lerp(7.0, 3.4, Math.pow(clamp(y / 112, 0, 1), .8)) + o + .7 * Math.sin(y * .11 + a * 3); return [Math.cos(a) * R, y, Math.sin(a) * R]; }, c1 = K(.66, .585, .49), c2 = K(.90, .83, .73), KBK = [LAY.hus, 5, .62];
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * TAU + .35, pts = []; r(); { const uz = i % 3 ? 0 : 1.3; for (const [R, y, q, s] of [[0, 9, 3.4, 0], [8.3, 8.4, 3.1, .02], [10.0, 4.7, 2.35, .06], [11.9 + uz * .4, 2.35, 1.6, .15], [13.5 + uz * .7, 1.1, 1.0, .27], [14.4 + uz, -.5, .55, .36]]) { const aa = a + s * (i % 2 ? 1 : -1); pts.push([Math.cos(aa) * R, y, Math.sin(aa) * R, q]); } }
      
      const kt = i * 4 % 9, kk = kt / 8, y0 = 47 + kt * 8.4, ba = a + y0 * .017, L = lerp(61, 31, kk) + r() * 5, up = lerp(13, 20, kk) + r() * 4, tip = [Math.cos(ba + .5) * L, y0 + up, Math.sin(ba + .5) * L, .5], S = pts.slice(1).reverse();
      for (const y of [13, 23, 34, 45, 56, 67, 78, 90, 101]) if (y < y0 - 8) S.push([...hx(a + y * .017, y), lerp(3.7, 2.3, y / 100)]); S.push([...hx(ba, y0 - 3), lerp(2.9, 2.1, kk)], [Math.cos(ba + .15) * L * .30, y0 + up * .30, Math.sin(ba + .15) * L * .30, lerp(2.2, 1.6, kk)], [Math.cos(ba + .33) * L * .66, y0 + up * .55, Math.sin(ba + .33) * L * .66, 1.25], tip);
      if (kt < 4) this.isikD.push([Math.atan2(Math.sin(ba + .1), Math.cos(ba + .1)), y0 + up * .16 - 1]);
      strand(S, yq ? 120 : hq ? 96 : 60, yq ? 22 : hq ? 18 : 12, i * 1.7, { c: c1, c2, tx: KBK }); dalla(S, S.length - 4);
      const PR = lerp(18.5, 13, kk), R1 = [Math.cos(ba + .29) * L * .58, y0 + up * .52, Math.sin(ba + .29) * L * .58]; this.bulut.push([tip[0], tip[1] + 2, tip[2], PR, kk], [R1[0], R1[1] + PR * .42, R1[2], PR * .70, kk]);
      for (let k = 0; k < 2; k++) { const q = ba + .42 + (k ? 1.05 : -1.05), l = PR * (.95 + r() * .25), e = [R1[0] + Math.cos(q) * l, R1[1] + 4 + r() * 4, R1[2] + Math.sin(q) * l], S2 = [[...R1, 1.0], [R1[0] + Math.cos(q - .2) * l * .5, R1[1] + 1.4, R1[2] + Math.sin(q - .2) * l * .5, .62], [...e, .2]]; dalla(S2, 0); strand(S2, hq ? 14 : 7, hq ? 9 : 6, i + k * 3, { c: c1, c2, tx: [LAY.hus, 2, .7] }); this.bulut.push([e[0], e[1] + 1, e[2], PR * .62, kk]); }
      this.brTips.push(V3(tip[0], tip[1] + by, tip[2]));
    }
    // damarların arasındaki oluklarda altın ışık yürür; öz içeriden parlar
    const damar = i => { const P = [], a0 = (i + .5) / 9 * TAU + .35; for (let k = 0; k <= 15; k++) { const y = 11.5 + k * 4.4, a = a0 + y * .017, c = Math.cos(PI / 9), Rc = lerp(7.0, 3.4, Math.pow(clamp(y / 112, 0, 1), .8)), q = lerp(3.7, 2.5, y / 80), R = Rc * c + Math.sqrt(Math.max(.2, q * q - (Rc * Math.sin(PI / 9)) ** 2)) - .12 + Math.sin(y * .33 + i) * .1; P.push([Math.cos(a) * R, y, Math.sin(a) * R]); } return P; };
    const kb_ = new GB(); for (let i = 0; i < 9; i++) kb_.add(tube(damar(i), .20, .05, hq ? 60 : 30, 5), { c: '#ffa42e', c2: '#ffd88a', ao: 0, e: 1.15 });
    b.add(cyl(.7, 1, 20), { p: [0, 31, 0], s: [6.2, 70, 6.2], c: '#8f6236', c2: '#5e4024', tx: KBK, ao: 0, e: .1 });
    /* dalların açıldığı yer: öz de kabuklu, tepesi yuvarlak */
    strand([[0, 52, 0, 4.0], [.2, 74, .1, 4.3], [-.3, 92, .3, 4.0], [.5, 110, -.3, 3.7], [-.3, 128, .4, 3.1], [.2, 146, -.2, 2.5], [0, 163, 0, 1.9]], hq ? 52 : 26, hq ? 18 : 12, 4.4, { c: K(.6, .54, .46), c2: K(.86, .80, .70), tx: KBK });
    this.kusak(kb_, hq); { const m = this.ksk = new THREE.Mesh(kb_.build(), propMat({ fogk: 2.2, glow: 1 })); m.position.y = by; m.receiveShadow = true; this.scene.add(m); }
    const tr = this.trunk = parcala(b.build(), propMat({ fogk: 2.2, glow: 1 }), { b: [80, 26, 80], lod: [[hq ? 60 : 30, .6], [hq ? 150 : 90, 1.3]], pos: V3(0, by, 0), cast: 1, receive: 1 }); this.scene.add(tr);
    COL.add(0, 0, 17.9, -1e9); this.sutGol(b0_, by);
    /* yaprak bulutları: her dalın kendi bulutu var. Renk katla değişir: altta koyu altın, ortada gün sarısı, tepede ışıklı gül */
    const lb = new GB(), quad = leafQ(0), dn = hq ? 1 : .52, RK = ['#e8701a', '#ff9a24', '#ffb52e', '#ffcb55', '#ffb79a', '#ffaec2'].map(c => new THREE.Color(c)), gol = new THREE.Color('#8a3a1c'), pr = new THREE.Color('#fff6cf'), kc = new THREE.Color();
    const puf = (cx, cy, cz, R, t, sk = 1) => { const n = R * R * .86 * dn * sk; for (let i = 0; i < n; i++) { const a = r() * TAU, u = 1 - 2 * Math.pow(r(), 1.25), q = Math.sqrt(1 - u * u), d = R * (.62 + .42 * Math.sqrt(r())), x = cx + Math.cos(a) * q * d, z = cz + Math.sin(a) * q * d, y = cy + (u > 0 ? u * .62 : u * .30) * d, s = (3.0 + r() * 1.7 + R * .06) * (hq ? 1 : 1.35), f = clamp(t * 5 + (r() - .5) * .9, 0, 4.999), j = f | 0; kc.copy(RK[j]).lerp(RK[j + 1], f - j); const v = u * .5 + .5; if (v < .5) kc.lerp(gol, (.5 - v) * 1.0); else kc.lerp(pr, (v - .5) * .62 * (.5 + r())); lb.add(quad, { p: [x, y, z], r: [r() * TAU, r() * TAU, r() * TAU], s, c: kc.multiplyScalar(lerp(.72, 1.28, v)), ns: [cx * .92, cy - R * .55, cz * .92], ao: 0, e: lerp(.24, .62, v) }); } };
    const bulut = (cx, cy, cz, R, t) => { puf(cx, cy, cz, R * .80, t); puf(cx + (r() - .5) * R * .3, cy + R * .30, cz + (r() - .5) * R * .3, R * .52, t + .06); const n = R > 11 ? 5 : 3, a0 = r() * TAU; for (let i = 0; i < n; i++) { const a = a0 + (i + r() * .4) / n * TAU, d = R * .70; puf(cx + Math.cos(a) * d, cy - R * .06 + (r() - .5) * R * .16, cz + Math.sin(a) * d, R * (.36 + r() * .12), t - .03); } };
    for (const [x, y, z, R, k] of this.bulut) bulut(x, y, z, R, k * .74);
    /* tepe: yuvayı taşıyan son bulutlar */
    bulut(0, 150, 0, 21, .86); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .4, d = 19 + (i % 2) * 4, y = 138 + (i % 3) * 5; bulut(Math.cos(a) * d, y, Math.sin(a) * d, 11.5, .80); this.bulut.push([Math.cos(a) * d, y, Math.sin(a) * d, 11.5, 1]); } puf(0, 166, 0, 15, .95); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; puf(Math.cos(a) * 11.5, 174.5 + (i % 3), Math.sin(a) * 11.5, 6.2, .98); }
    const lm = this.crown = new THREE.Mesh(lb.build(), leafMat(this.leaf, { fogk: 2.2, big: 5, dal: 1, glow: .3, a2c: this.q.msaa })); lm.position.y = by; lm.castShadow = true; this.scene.add(lm); this.salkim(by, hq); this.caglayan(by, hq);
    // gövdede dolanan Göktürk yazısı
    const txt = Runes('ulukayın gök ile yeri bağlar dokuz dal dokuz gök');
    const rt = this.runeTex = canvasTex(2048, 128, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.font = '92px "Noto Sans Old Turkic",sans-serif'; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.shadowColor = '#fff'; g.shadowBlur = 14; g.fillText(txt, w / 2, h / 2, w - 20); }, { repeat: true });
    this.runeRings = []; for (let k = 0; k < 4; k++) { const y = 13 + k * 17, R = 0, g = new THREE.CylinderGeometry(1, 1, 1, 60, 1, true); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: rt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(.25, 1.1, 1), fog: false })); const q = [12.4, 11.3, 10.4, 9.6][k]; m.scale.set(q, 3.4 - k * .3, q); m.position.y = by + y; this.scene.add(m); this.runeRings.push(m); }
    // tepe yuvası
    const nb = new GB(), kab = [LAY.uluk, 2, 1]; nb.add(cyl(1, .66, 30), { p: [0, -1.1, 0], s: [8.7, 3.3, 8.7], c: '#7a6044', c2: '#c4a478', tx: [LAY.uluk, 0, .3], ao: .3 });
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .2; nb.add(tube([[Math.cos(a) * 1.5, -22, Math.sin(a) * 1.5], [Math.cos(a + .2) * 4.6, -11, Math.sin(a + .2) * 4.6], [Math.cos(a + .35) * 8, -3, Math.sin(a + .35) * 8], [Math.cos(a + .5) * 10.4, 1.6, Math.sin(a + .5) * 10.4], [Math.cos(a + .6) * 11.6, 5.2 + r() * 2, Math.sin(a + .6) * 11.6]], 1.2, .1, 16, 7), { c: '#8a745c', c2: '#b89a74', tx: kab }); }
    { const n = hq ? 130 : 64; for (let i = 0; i < n; i++) { const a = r() * TAU, l = .32 + r() * .5, h = Math.pow(r(), 1.3) * 2.3, R0 = 8.5 + (r() - .5) * 1.5 + h * .35, P = []; for (let k = 0; k <= 4; k++) { const t = k / 4 - .5, q = a + t * l * 2; P.push([Math.cos(q) * (R0 + Math.abs(t) * (r() - .2) * 1.6), .25 + h + t * (r() - .5) * 2.4, Math.sin(q) * (R0 + Math.abs(t) * (r() - .2) * 1.6)]); } const c = .7 + r() * .5; nb.add(tube(P, .1 + r() * .17, .04, 6, 5), { c: K(.60 * c, .46 * c, .30 * c), c2: K(.80 * c, .63 * c, .42 * c), tx: kab }); } }
    for (let i = 0; i < 46; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 7.6; nb.add(tube([[-.9, 0, 0], [0, .05, .16], [.9, 0, 0]], .05, .02, 3, 4), { p: [Math.cos(a) * d, .58, Math.sin(a) * d], r: [0, r() * 6, 0], s: .8 + r(), c: '#c8a86a', c2: '#ecd49a' }); }
    [[5.4, -4.2, 1.5, '#f4e6c4', '#ffd27a'], [6.6, -1.4, 1.2, '#c8efe6', '#5ad8c4'], [3.1, -6.3, 1.1, '#f0cfd8', '#e88aa8']].forEach(([x, z, k, c, c2], i) => { nb.add(new THREE.SphereGeometry(1, 22, 16), { p: [x, .5 + k * 1.1, z], r: [.16, i, (i - 1) * .2], s: [k * .86, k * 1.22, k * .86], c, c2, e: .12 }); for (let q = 0; q < 9; q++) { const u = q * 2.4 + i, v = -.7 + q / 9 * 1.5, w = Math.sqrt(Math.max(0, 1 - v * v)); nb.add(octa(), { p: [x + Math.cos(u) * w * k * .84, .5 + k * 1.1 + v * k * 1.2, z + Math.sin(u) * w * k * .84], s: [k * .13, k * .15, k * .13], c: '#e3b04b', e: .3 }); } });
    const nest = new THREE.Mesh(nb.build(), this.pmFar); this.nest = V3(0, by + 181, 0); nest.position.copy(this.nest); this.scene.add(nest);
  },

  /* ---- bitki ve taş şablonları ---- */
  templates() {
    const r = mulberry(21), T = {}, L = LAY, hq = this.q.shadow > 0;
    const cards = (b, tl, cx, cy, cz, R, n, lo, hi, sq = .8) => { const quad = leafQ(tl), A = new THREE.Color(lo), B = new THREE.Color(hi); for (let i = 0; i < n; i++) { const u = 1 - 2 * (i + .5) / n, a = i * 2.39996 + r() * .5, q = Math.sqrt(1 - u * u), d = R * (.5 + r() * .5); b.add(quad, { p: [cx + q * Math.cos(a) * d, cy + u * d * sq, cz + q * Math.sin(a) * d], r: [r() * TAU, r() * TAU, r() * TAU], s: R * (1 + r() * .55), c: A.clone().lerp(B, clamp(u * .5 + .5 + (r() - .5) * .35, 0, 1)), ns: [cx, cy - R * .55, cz], ao: 0 }); } };
    // geniş yapraklı ağaç: tl yaprak karosu, bark kabuk katmanı
    const birch = (n, h, lo, hi, tl = 0, bark = L.hus, bc = K(1.05, 1.05, 1.05)) => { const t = new GB(), l = new GB(), w = bark === L.hus ? .30 : .40, tw = [[0, -1, 0], [.12 * Math.sin(n), h * .3, .1], [-.14, h * .62, .12 * Math.cos(n)], [.1, h * .98, 0]], cv = new THREE.CatmullRomCurve3(tw.map(p => V3(...p)));
      t.add(tube(tw, 0, 0, hq ? 14 : 8, hq ? 10 : 6, t => w * (1 - t * .72) + .30 * Math.exp(-t * 16)), { c: bc, ao: .1, tx: [bark, 1, bark === L.hus ? 2.6 : 3] });
      if (hq) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + n; t.add(tube([[Math.cos(a) * .15, .35, Math.sin(a) * .15], [Math.cos(a) * .5, .06, Math.sin(a) * .5], [Math.cos(a) * 1.0, -.25, Math.sin(a) * 1.0]], .16, .05, 4, 5), { c: bc, tx: [bark, 1, 1] }); }
      const N = 6; for (let i = 0; i < N; i++) { const a = i * 2.4 + n, k = .42 + i * .085, q = cv.getPoint(clamp((k * h + 1) / (h + 1), 0, 1)), R = 1.95 - i * .16, e = [q.x + Math.cos(a) * R, q.y + 1.15 + i * .04, q.z + Math.sin(a) * R]; t.add(tube([[q.x, q.y - .1, q.z], [q.x + Math.cos(a) * R * .5, q.y + .45, q.z + Math.sin(a) * R * .5], e], .11, .03, 5, 5), { c: bc, tx: [bark, 1, 1.5] }); cards(l, tl, e[0] * .92, e[1] + .25, e[2] * .92, 1.2 - i * .05, hq ? 13 : 8, lo, hi); }
      cards(l, tl, 0, h + .15, 0, 1.6, hq ? 24 : 14, lo, hi); return { t: t.build(), l: l.build(), cr: .4 }; };
    const D = Doga, kb = L.kabuk, hu = [L.hus, 1, .85], ka = [kb, 1, .8];
    T.kayin1 = D.tree('g_a', 'y_a', hq, { tx: hu, bc: K(1.0, .99, .95), s: .92, tile: 0, lo: '#3c6420', hi: '#c4d658', n: [330, 110], w: 1.55, k: .74, puff: 11 }); T.kayin2 = D.tree('g_c', 'y_c', hq, { tx: hu, bc: K(1.0, .98, .93), s: 1.15, tile: 0, lo: '#8a4a12', hi: '#ffb63c', n: [300, 100], w: 1.5, k: .74, puff: 9 });
    T.guz1 = D.tree('g_b', 'y_b', hq, { tx: ka, bc: K(1, .9, .85), s: 1.1, tile: 1, lo: '#6e2614', hi: '#fb7a30', n: [340, 120], w: 1.5, k: .76, puff: 10 }); T.guz2 = D.tree('g_d', 'y_d', hq, { tx: ka, bc: K(1.05, .95, .88), s: .66, tile: 1, lo: '#8a4816', hi: '#ffbe4a', n: [460, 160], cr: .7, k: .8, puff: 13 }); T.guz3 = D.tree('g_e', 'y_e', hq, { tx: ka, bc: K(.95, .85, .85), s: .62, tile: 1, lo: '#621a24', hi: '#e84a4e', n: [460, 160], cr: .7, k: .8, puff: 13 });
    T.cam = D.pine('g_p', 'y_p', hq, { tx: ka, bc: K(.50, .54, .66), s: 1.25, lo: '#12382e', hi: '#3f8264' }); T.cam2 = D.pine('g_q', 'y_q', hq, { tx: ka, bc: K(.50, .54, .66), s: .8, lo: '#143c34', hi: '#478a72' }); T.cam3 = D.pine('g_r', 'y_r', hq, { tx: ka, bc: K(.50, .54, .66), s: 1.05, lo: '#12382e', hi: '#3f8264' });
    for (const [n, k] of [['kaya', 0], ['kayaS', 1], ['kayaE', 2], ['kayaC', 3]]) for (let i = 1; i < 4; i++) T[n + i] = { t: D.geo('kaya' + i, { fn: P => { for (let j = 0; j < P.length; j += 3) P[j + 1] -= .12; } }), cr: 1.25, km: k };
    for (const n of ['kaya', 'kayaS', 'kayaE', 'kayaC']) for (let i = 1; i < 4; i++) { const u = T[n + i].t.attributes.uv; for (let j = 0; j < u.count; j++) u.setX(j, (u.getX(j) % 1) * .5 + (n === 'kayaC' ? .5 : 0)); }
    const chim = s => { const t = new GB(), hh = 9 + s * 4, pr = []; for (let i = 0; i <= 26; i++) { const k = i / 26; pr.push([lerp(2.8, 1.05, k ** .8) + Math.sin(k * 21 + s) * .07 + Math.exp(-k * 14) * .8, k * hh * .82]); } pr.push([0, hh * .82]); const g = lathe(pr, hq ? 30 : 14), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), q = 1 + .16 * Noise.n2(Math.cos(a) * 1.4 + s * 5, Math.sin(a) * 1.4 + y * .16) - .10 * Math.max(0, Noise.n2(Math.cos(a) * 4 + s, Math.sin(a) * 4 + y * .05)); P.setX(i, x * q + Math.sin(y * .3 + s) * .25); P.setZ(i, z * q); } g.computeVertexNormals(); weldSeam(g); const gb = t.pos.length / 3; t.add(g, { p: [0, -1.5, 0], c: K(1.05, .80, .72), c2: K(1.12, 1.05, 1), ao: .35, tx: [L.kum, 0, .22] });
      for (let i = gb; i < t.pos.length / 3; i++) { const y = t.pos[i * 3 + 1], q = .82 + .18 * Math.sin(y * 3.1 + Noise.n2(y, s) * 2) * Math.sin(y * 1.27 + 1); t.col[i * 3] *= .96 + q * .06; t.col[i * 3 + 1] *= q; t.col[i * 3 + 2] *= q * q; }
      const cp = lathe([[0, 0], [1.0, -.1], [1.85, .15], [2.15, .55], [1.95, 1.1], [1.5, 1.75], [.9, 2.6], [.35, 3.1], [0, 3.2]], hq ? 26 : 12), Q = cp.attributes.position; for (let i = 0; i < Q.count; i++) { const x = Q.getX(i), y = Q.getY(i), z = Q.getZ(i), q = 1 + .22 * Noise.n2(x * .7 + s * 3, z * .7 + y * .6); Q.setX(i, x * q); Q.setZ(i, z * q); } cp.computeVertexNormals(); weldSeam(cp); t.add(cp, { p: [Math.sin((hh * .8) * .3 + s) * .25, hh * .8 - 1.8, 0], r: [.06, 0, .08], c: K(1.5, .95, .8), c2: K(2.1, 1.5, 1.25), ao: .5, tx: [L.kaya, 0, .3] });
      for (let i = 0; i < 3 + s; i++) { const a = r() * TAU, y = 1.6 + r() * hh * .42, yl = y + 1.5, kk = yl / (hh * .82), ca = Math.cos(a), sa = Math.sin(a), R = (lerp(2.8, 1.05, kk ** .8) + Math.sin(kk * 21 + s) * .07 + Math.exp(-kk * 14) * .8) * (1 + .16 * Noise.n2(ca * 1.4 + s * 5, sa * 1.4 + yl * .16) - .10 * Math.max(0, Noise.n2(ca * 4 + s, sa * 4 + yl * .05))) - .06; const at = (d, S, o) => t.add(sph(12, 9), Object.assign({ p: [Math.cos(a) * (R + d) + Math.sin(yl * .3 + s) * .25, y - (o.dy || 0), Math.sin(a) * (R + d)], r: [0, -a, 0], s: S, ao: 0 }, o)); at(0, [.20, .66, .46], { c: K(.62, .44, .37), c2: K(1.0, .86, .78), tx: [L.kum, 0, .3] }); at(.06, [.20, .52, .34], { c: '#150a07', c2: '#2c1610' }); if (i % 2) at(.10, [.19, .36, .25], { c: '#ff8a2e', c2: '#7a2408', e: .34, dy: .12 }); } return { t: t.build(), cr: 2.5 }; };
    T.peri1 = chim(0); T.peri2 = chim(1); T.peri3 = chim(2);
    /* billur öbeği: eğri altıgen gövdeler, yana kaçık uçlar, dipte kaya */
    const crys = (c, c2, kc, e) => {
      const t = new GB(), bil = (h, w) => { const P = [], V = [], UV = [], f = (a, b, d, u, v, w_, y0, y1, y2) => { P.push(...a, ...b, ...d); UV.push(u, y0, v, y1, w_, y2); }, R = [0, 1, 2, 3, 4, 5].map(i => { const q = i * TAU / 6 + (r() - .5) * .34, k = w * (.78 + r() * .44); return [Math.cos(q) * k, Math.sin(q) * k, h * (.66 + r() * .17)]; }), T_ = [(r() - .5) * w * .7, h, (r() - .5) * w * .7]; for (let i = 0; i < 6; i++) { const A = R[i], B = R[(i + 1) % 6], u = i / 6 + .001, v = (i + 1) / 6 - .001, a0 = [A[0] * .8, 0, A[1] * .8], b0 = [B[0] * .8, 0, B[1] * .8], a1 = [A[0], A[2], A[1]], b1 = [B[0], B[2], B[1]]; f(a0, a1, b1, u, u, v, 0, .75, .75); f(a0, b1, b0, u, v, v, 0, .75, 0); f(a1, T_, b1, u, (u + v) / 2, v, .75, 1, .75); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.computeVertexNormals(); return g; };
      for (let i = 0; i < 13; i++) { const a = i * 2.4 + r() * .5, b = i < 1 ? 0 : i < 4 ? 1 : 2, h = [4.8, 2.9 + r() * 1.1, 1.2 + r() * 1.0][b], q = [0, .42, .8 + r() * .5][b], eg = [.06, .28 + r() * .15, .45 + r() * .3][b], w = [.5, .33, .17 + r() * .07][b]; t.add(bil(h, w), { p: [Math.cos(a) * q, [-.45, -.5, -.42][b], Math.sin(a) * q], r: [Math.sin(a) * eg, 0, -Math.cos(a) * eg], c, c2, e, ao: 0, tx: [89, 0, 1] }); }
      for (let i = 0; i < 4; i++) { const a = i * 1.7 + .4; t.add(rockGeo(31 + i, 1), { p: [Math.cos(a) * .75, -.12, Math.sin(a) * .75], r: [0, a, 0], s: [.62, .3, .55], c: kc, c2: kc, ao: .4, tx: [kc === 'kar' ? L.kar : L.kaya, 0, .6], ...(kc === 'kar' ? { c: K(1, 1.02, 1.06), c2: K(1.1, 1.1, 1.12) } : { c: K(.4, .26, .3), c2: K(.7, .4, .42) }) }); } return { t: t.build(), cr: .9 }; };
    T.buz = crys('#2478c4', '#a6e0f6', 'kar', .09); T.kor = crys('#3c060e', '#ff5220', 'kaya', .15);
    { const t = new GB(); for (let i = 0; i < 4; i++) { const a = i * 1.7, h = 4 + (i * 7 % 4) * 2.4, g = rockGeo(20 + i, hq ? 3 : 2), P = g.attributes.position; for (let j = 0; j < P.count; j++) { const y = P.getY(j) * .5 + .5, k = (1 - y) ** .75 * 1.25 + .02; P.setX(j, P.getX(j) * k + y * y * .5); P.setZ(j, P.getZ(j) * k); } g.computeVertexNormals(); t.add(g, { p: [Math.cos(a) * 1.0, h / 2 - .8, Math.sin(a) * 1.0], r: [Math.sin(a) * .2, a, -Math.cos(a) * .2], s: [1.15, h / 2, 1.15], c: K(.20, .15, .19), c2: K(.52, .34, .38), ao: .4, tx: [L.kaya, 0, .26] }); } T.diken = { t: t.build(), cr: 1.8 }; }
    for (const [n, g, s] of [['olu', 'g_o', .72], ['olu2', 'g_o2', .62]]) T[n] = { t: D.geo(hq ? g : g + '_u', { c: K(.50, .42, .48), tx: [kb, 1, .8], s }), t1: D.geo(g + '_u', { c: K(.50, .42, .48), tx: [kb, 1, .8], s }), cr: .6 };
    { const pl = (n, o = {}) => ({ b: D.geo(n, o) }), glow = (n, s, c, e) => ({ b: D.geo(n, { s, c, c2: c, e }), cr: s > 4 ? .22 * s : 0 }); T.mantar = pl('mantar1', { s: 1.1 }); T.mantarK = pl('mantar2', { s: .9 }); T.mantarB = { t: mantarYap(hq, L.kar), cr: 2.42 }; T.egrelti = pl('egrelti', { s: .78, c: K(1.1, 1.05, .9), c2: K(1.5, 1.35, .8) }); T.egreltiG = pl('egrelti', { s: .84, c: K(1.7, .8, .35), c2: K(2.4, 1.2, .45) }); T.bitki = pl('bitki1', { s: .30, c2: K(1.3, 1.25, .9) }); T.yaprakli = pl('bitki7', { s: 1.1 }); T.cicek = pl('cicek3', { s: .42 }); T.cicek2 = pl('cicek4', { s: .40 }); T.yonca = pl('yonca', { s: .5 }); for (const k of ['egrelti', 'egreltiG', 'bitki', 'yaprakli', 'cicek', 'cicek2', 'yonca']) T[k].sk = .03; }
    { const bl = (lo, hi) => ({ l: D.leaf('y_f', hq ? 120 : 60, { tile: 3, lo, hi, s: 1.5, k: .82 }), l1: D.leaf('y_f', 45, { tile: 3, lo, hi, s: 1.5, k: .82 }) }); T.cali = bl('#33561c', '#9dba48'); T.caliG = bl('#6a2412', '#ec8434'); }
    { const L_ = Cvr.lod('balbal').map(g => { const q = g.clone(); q.scale(2.35, 2.35, 2.35); return q; }); T.balbal = { t: L_[0], t1: L_[1], cr: .6, cv: 1 }; }
    { const t = new GB(), c = K(.80, 1.12, 1.42), x = [L.kum, 0, .30]; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const z = i * 4 - 14, k = 1 - Math.abs(i - 3.5) / 7; t.add(tube([[0, 9 * k + 4, z], [s * 6 * k, 9.5 * k + 3, z + .8], [s * 8.5 * k, 4.5 * k, z + 1.4], [s * 6 * k, -2, z + 2.2]], .66, .22, 16, 9), { c, tx: x }); } for (let i = 0; i < 15; i++) t.add(rockGeo(40 + i % 3, 2), { p: [0, 4 + 9 * (1 - Math.abs(i / 2 - 3.5) / 7), i * 2 - 14], s: [1.1, 1, .85], c, tx: [L.kum, 0, .3] }); T.kaburga = { t: t.build() }; }
    for (const n in YPV) T[n] = { yp: 1, cr: YPV[n][2], hh: 1 };
    /* ulu ağaçlar: gövdesi ve dalları modelden, yaprakları modelin tacına dizilmiş gerçek yaprak kartları; sekiz metre boyunda */
    for (const [n, i, tx, bc, tile, lo, hi, cr] of [['orman_agac1', 1, ka, K(.82, .74, .72), 1, '#4c1216', '#d0402c', .5], ['orman_agac2', 2, ka, K(1, .9, .82), 1, '#8c4c10', '#ffc440', .6], ['orman_agac3', 3, ka, K(1, .86, .78), 1, '#7c260a', '#ff8a34', .8], ['bozkir_kayin1', 4, hu, K(1, .99, .95), 0, '#2c5418', '#a8d050', .4], ['bozkir_kayin2', 5, hu, K(1, .98, .93), 0, '#42581e', '#c8d062', .45], ['vadi_ardic', 6, ka, K(.95, .86, .8), 0, '#26421e', '#86a44a', .5], ['altin_agac', 7, hu, K(1, .96, .86), 0, '#a86a10', '#ffe06a', .6]]) T[n] = D.tree('g_t' + i, 'y_t' + i, hq, { tx, bc, s: 1, tile, lo, hi, n: [520, 180], k: .80, puff: 16, cr });
    return T;
  },
  props() {
    const T = this.T = this.templates(), r = mulberry(1234), cells = new Map(), lm = leafMat(this.leaf, { a2c: this.q.msaa }), put = (k, x, z, s, o = {}) => {
      const y = (o.y ?? groundH(x, z)) - (o.sink ?? T[k].sk ?? .1), m = new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((o.tilt || 0) * (r() - .5), o.a ?? r() * TAU, (o.tilt || 0) * (r() - .5))), V3(s, s * (o.sy || 1), s)); (cells.get(k) || cells.set(k, []).get(k)).push(m); const q = T[k]; if (q.cr && !o.nc) { if (q.hh === undefined) q.hh = Math.max(...['t', 'l', 'b'].map(e => { if (!q[e]) return 0; q[e].computeBoundingBox(); return q[e].boundingBox.max.y; })); if (q.km !== undefined) { const yz = kayaYuz(q, m); COL.add(x, z, q.cr * s, y + q.hh * s, yz, q.rr * s * 1.1); } else COL.add(x, z, q.cr * s, y + q.hh * s * (o.sy || 1)); }
    };
    const ok = (x, z, sl = .5, rd = .05) => { const R = Math.hypot(x, z); if (R < 84 || R > W.R - 16) return false; if (roadAt(x, z) > rd || slopeAt(x, z) > sl || !DAG.bos(x, z, 2)) return false; for (const L of W.lakes) if (dist2(x, z, L.x, L.z) < L.r * 1.12) return false; for (const A of ARENAS) if (dist2(x, z, A.x, A.z) < A.r * 1.35) return false; for (const T of Tug.yerler()) if (dist2(x, z, T.x, T.z) < 8.5) return false; return !Otlak.ic(x, z, 2.4) && Gizli.bos(x, z); };
    const AK = this.q.shadow > 0 ? 1.5 : 1.3 /* harita büyüdü, sıklık aynı kalsın */, sow = (n, bi, f) => { let c = 0; n = Math.round(n * AK); for (let t = 0; t < n * 14 && c < n; t++) { const a = BIO[bi].a + (r() - .5) * 1.5, R = 84 + Math.sqrt(r()) * (W.R - 98), x = Math.cos(a) * R, z = Math.sin(a) * R; if (biomeAt(x, z) !== bi) continue; if (f(x, z)) c++; } }, grp = (x, z, s = .02) => Noise.n2(x * s + 50, z * s);
    const kaya = (n, x, z, s) => put(n + (1 + (r() * 3 | 0)), x, z, s, { tilt: .35, sink: .15 * s }), far = this.q.shadow > 0 ? 1 : .55, top = (n, bi, f) => sow(n * far | 0, bi, f), near = (n, x, z, k, s, d) => { for (let i = 0; i < n; i++) { const a = r() * TAU, q = d * (.4 + r() * .9), X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; if (ok(X, Z, .8)) put(pick(r, k), X, Z, s * (.7 + r() * .7), { tilt: .25, nc: 1 }); } };
    sow(170, 1, (x, z) => ok(x, z) && grp(x, z) > .10 && (put(r() < .62 ? 'kayin1' : 'kayin2', x, z, .72 + r() * .55, { tilt: .12 }), near(2, x, z, ['cali', 'bitki', 'cicek', 'egrelti'], .9, 2.2), 1)); sow(26, 1, (x, z) => ok(x, z) && (put(r() < .5 ? 'bozkir_kayin1' : 'bozkir_kayin2', x, z, .85 + r() * .45), 1)); sow(40, 1, (x, z) => ok(x, z) && (put(r() < .6 ? 'bozkir_kaya1' : 'bozkir_kaya2', x, z, .8 + r() ** 2 * 2.6, { sink: .3 }), near(2, x, z, ['bitki', 'yonca'], 1, 2), 1)); sow(34, 1, (x, z) => ok(x, z) && (put('bozkir_cali', x, z, 1 + r() * .8, { nc: 1 }), 1)); sow(40, 1, (x, z) => ok(x, z) && (kaya('kaya', x, z, .3 + r() ** 2 * 1.5), near(2, x, z, ['bitki', 'yonca', 'cicek2'], 1, 1.8), 1)); sow(130, 1, (x, z) => ok(x, z) && (put('cali', x, z, .7 + r() * .8), 1)); top(260, 1, (x, z) => ok(x, z) && grp(x, z, .05) > .1 && (put(pick(r, ['cicek', 'cicek2', 'cicek', 'yaprakli', 'yonca']), x, z, .8 + r() * .6), 1)); sow(26, 1, (x, z) => ok(x, z) && (put(pick(r, ['anit_balbal1', 'anit_balbal2', 'anit_balbal3']), x, z, 2.1 + r() * .8, { tilt: .2, a: PI + (r() - .5) }), 1));
    sow(430, 2, (x, z) => ok(x, z, .7) && grp(x, z, .03) > -.3 && (put(pick(r, ['guz1', 'guz2', 'guz2', 'guz3', 'guz1', 'kayin2']), x, z, .8 + r() * .75, { tilt: .12 }), 1)); sow(130, 2, (x, z) => ok(x, z) && (put('caliG', x, z, .7 + r()), 1)); top(420, 2, (x, z) => ok(x, z) && (put(pick(r, ['egreltiG', 'egreltiG', 'egrelti', 'bitki']), x, z, .8 + r() * .8), 1)); sow(60, 2, (x, z) => ok(x, z, .7) && (put(pick(r, ['orman_agac1', 'orman_agac2', 'orman_agac3']), x, z, .95 + r() * .65), 1)); sow(40, 2, (x, z) => ok(x, z) && (put('orman_egrelti', x, z, .8 + r() * .7, { nc: 1 }), 1)); sow(34, 2, (x, z) => ok(x, z) && (put('orman_kaya', x, z, .9 + r() ** 2 * 2.4, { sink: .3 }), 1)); sow(22, 2, (x, z) => ok(x, z) && (put('orman_kutuk', x, z, 1 + r() * .5, { nc: 1 }), near(3, x, z, ['mantar', 'mantarK', 'orman_egrelti'], .9, 2.4), 1)); sow(150, 2, (x, z) => ok(x, z) && (put(r() < .7 ? 'mantar' : 'mantarK', x, z, .7 + r() * 1.3), 1)); sow(26, 2, (x, z) => ok(x, z) && (r() < .55 ? put('orman_mantar', x, z, 2 + r() * 2.4) : put('mantarB', x, z, .55 + r() * .75, { tilt: .2 }), near(3, x, z, ['mantar'], 2.2, 2.6), 1)); sow(50, 2, (x, z) => ok(x, z) && (kaya('kaya', x, z, .4 + r()), 1));
    sow(100, 3, (x, z) => ok(x, z, .9) && grp(x, z, .025) > -.18 && (put(pick(r, ['peri1', 'peri2', 'peri3']), x, z, .8 + r() * 1.1, { tilt: .08, sink: 1 }), 1)); sow(46, 3, (x, z) => ok(x, z, .8) && grp(x, z, .025) > -.25 && (r() < .6 ? put('vadi_peri1', x, z, 9 + r() * 9, { sink: .8 }) : put('vadi_peri2', x, z, 10 + r() * 8, { sink: .8 }), 1)); sow(40, 3, (x, z) => ok(x, z) && (put('vadi_kaya', x, z, .9 + r() ** 2 * 2.6, { sink: .3 }), 1)); sow(40, 3, (x, z) => ok(x, z) && (put('vadi_kaktus', x, z, .7 + r() * .6, { nc: 1 }), 1)); sow(24, 3, (x, z) => ok(x, z) && (put('vadi_ardic', x, z, .55 + r() * .32), 1)); sow(40, 3, (x, z) => ok(x, z, .9) && (kaya('kayaC', x, z, .4 + r() ** 2 * 2.2), 1)); sow(50, 3, (x, z) => ok(x, z) && (put('cali', x, z, .6 + r() * .6), 1)); sow(18, 3, (x, z) => ok(x, z) && (put('kayin1', x, z, .6 + r() * .3), 1)); top(90, 3, (x, z) => ok(x, z) && (put(pick(r, ['bitki', 'cicek2', 'yaprakli']), x, z, .8 + r() * .5), 1));
    sow(330, 4, (x, z) => ok(x, z, .75) && grp(x, z, .022) > -.15 && (put(pick(r, ['cam', 'cam2', 'cam3', 'cam']), x, z, .75 + r() * .8), 1)); sow(36, 4, (x, z) => ok(x, z, .7) && (put(r() < .55 ? 'ayaz_cam1' : 'ayaz_cam2', x, z, 6.5 + r() * 4), 1)); sow(60, 4, (x, z) => ok(x, z, .9) && (kaya('kayaS', x, z, .5 + r() ** 2 * 2.6), 1)); sow(34, 4, (x, z) => ok(x, z, .7) && (put('ayaz_kaya', x, z, .9 + r() ** 2 * 2.8, { sink: .3 }), 1)); sow(24, 4, (x, z) => ok(x, z, .8) && (put('buz', x, z, .7 + r() * 1.4), 1)); sow(38, 4, (x, z) => ok(x, z, .8) && (put('ayaz_kristal', x, z, 1.4 + r() ** 2 * 3.6), 1)); sow(12, 4, (x, z) => ok(x, z, .4) && (put('ayaz_donmus', x, z, 2.1 + r() * .5), 1)); sow(10, 4, (x, z) => ok(x, z, .4) && (put('ayaz_tas', x, z, 3 + r() * 1.6), 1));
    sow(110, 5, (x, z) => ok(x, z, .9) && groundH(x, z) > 1.5 && (r() < .5 ? put('diken', x, z, .45 + r() * .75, { tilt: .2 }) : put('esik_kule1', x, z, 5 + r() * 9, { sink: .5 }), 1)); sow(60, 5, (x, z) => ok(x, z) && groundH(x, z) > 1.5 && (put(r() < .5 ? 'olu' : 'olu2', x, z, .8 + r() * .7, { tilt: .2 }), 1)); sow(44, 5, (x, z) => ok(x, z) && groundH(x, z) > 1.5 && (put('esik_agac', x, z, 5 + r() * 4), 1)); sow(34, 5, (x, z) => ok(x, z, .9) && groundH(x, z) > 1 && (put('kor', x, z, .5 + r() * 1.1), 1)); sow(46, 5, (x, z) => ok(x, z, .9) && groundH(x, z) > 1 && (put('esik_kristal', x, z, 1.2 + r() ** 2 * 3), 1)); sow(44, 5, (x, z) => ok(x, z, .8) && groundH(x, z) > .8 && (put('esik_kaya', x, z, .9 + r() ** 2 * 2.6, { sink: .3 }), 1)); sow(9, 5, (x, z) => ok(x, z, .4) && groundH(x, z) > 1 && (put('esik_kafatasi', x, z, 1.8 + r() * 1.8, { sink: .25 }), 1)); sow(16, 5, (x, z) => ok(x, z, .4) && groundH(x, z) > 1 && (put(r() < .5 ? 'esik_mangal' : 'esik_zincir', x, z, r() < .5 ? 1.6 : 3), 1)); sow(46, 5, (x, z) => ok(x, z, .9) && groundH(x, z) > .5 && (kaya('kayaE', x, z, .6 + r() ** 2 * 2.4), 1));
    ADA.ek(put, kaya, r); DAG.suz(put, r, ok, far); Otlak.suz(put);
    // büyük işaretler
    const bz = BIO[1], sx = bz.x * 205 - 74, sz = bz.z * 205; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; put(['anit_balbal1', 'anit_balbal2', 'anit_balbal3'][i % 3], sx + Math.cos(a) * 15, sz + Math.sin(a) * 15, 5.2, { a: -a - PI / 2 }); } W.circle = { x: sx, z: sz };
    const eb = BIO[5]; put('dunya_iskelet', eb.x * 250 - 14, eb.z * 250 + 14, 15, { a: eb.a + .8, cr: .3 }); put('kaburga', eb.x * 352 + 26, eb.z * 352 + 52, 1.1, { a: 2, nc: 1 });
    { // az sayıda büyük yapı: geniş, düz yerlere, birbirinden uzağa
      const YR = [], bul = (bi, r0, eg) => { for (let t = 0; t < 900; t++) { const a = BIO[bi].a + (r() - .5) * 1.15, R = 100 + Math.sqrt(r()) * (W.R - 140), x = Math.cos(a) * R, z = Math.sin(a) * R; if (biomeAt(x, z) !== bi || !ok(x, z, eg, .01) || groundH(x, z) < 1) continue; let k = 1, lo = 1e9, hi = -1e9; for (let i = 0; i < 8 && k; i++) { const X = x + Math.cos(i * PI / 4) * r0, Z = z + Math.sin(i * PI / 4) * r0, h = groundH(X, Z); lo = Math.min(lo, h); hi = Math.max(hi, h); if (!ok(X, Z, eg + .2, .02)) k = 0; } if (!k || hi - lo > r0 * .55 || YR.some(q => dist2(q[0], q[1], x, z) < 38)) continue; YR.push([x, z]); return [x, z, lo]; } return null; };
      for (const [n, bi, c, s, r0, o] of [['bozkir_kurgan', 1, 3, 5.6, 5, {}], ['bozkir_obo', 1, 3, 4.2, 3, {}], ['bozkir_otag', 1, 4, 4.6, 5, { kutu: .9 }], ['orman_tapinak', 2, 3, 5.4, 4, {}], ['dunya_kok', 2, 3, 11, 6, { kemer: .62, kr: .16 }], ['vadi_kemer', 3, 4, 12, 6, { kemer: .76, kr: .15 }], ['vadi_peri3', 3, 4, 8.5, 6, { kutu: 1 }], ['ayaz_igdir', 4, 3, 11, 6, { kemer: .78, kr: .16 }], ['ayaz_gemi', 4, 2, 6.4, 7, { kutu: .5 }], ['esik_kapi', 5, 3, 9.5, 7, { kemer: .68, kr: .22 }]]) for (let i = 0; i < c; i++) { const q = bul(bi, r0, .34); if (!q) continue; const a = r() * TAU; put(n, q[0], q[1], s * (.9 + r() * .2), { a, y: q[2], sink: .25, nc: 1 }); Yapi.engel(n, q[0], q[2] - .25, q[1], s, a, o); (this.buyuk ||= []).push([n, q[0], q[1]]); } }
    // şehir çevresi kayınları
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + r() * .1, x = Math.cos(a) * (66 + r() * 7), z = Math.sin(a) * (66 + r() * 7); if (roadAt(x, z) < .05) put(r() < .5 ? 'kayin1' : 'kayin2', x, z, .8 + r() * .35); }
    const km = [0, 1, 2, 3].map(kayaMat), kar = karMat(this.leaf, { a2c: this.q.msaa }), bm = leafMat(Doga.bitki, { a2c: this.q.msaa, glow: .15 });
    Orman.kur(this.scene, this.q); const KL = []; const KR = { kayin1: '#8aa040', kayin2: '#d09a40', guz1: '#b85424', guz2: '#cc8838', guz3: '#a83a38', cam: '#2a5a4a', cam2: '#30604c', cam3: '#2a5a4a', olu: '#6a5a60', olu2: '#6a5a60', orman_agac1: '#8a2c26', orman_agac2: '#c88830', orman_agac3: '#c05a24', bozkir_kayin1: '#6a9038', bozkir_kayin2: '#8a9640', vadi_ardic: '#566e34' };
    OTG.ek(put);
    this.kutuk = []; for (const [t, ms] of cells) { const Q = T[t]; if (Q.yp) { if (/^orman_kutuk/.test(t)) this.kutuk.push(...ms); Yapi.tarla(t, ms, YPO[t]); continue; } const kk = Q.km !== undefined, ag = KR[t], P = [], kc = /peri/.test(t) ? .8 : /kaburga/.test(t) ? 1.1 : /diken/.test(t) ? .55 : kk ? .36 : /balbal/.test(t) ? .22 : t === 'mantarB' ? .3 : 0, sm = Q.b && t !== 'mantarB'; for (const part of ['t', 'l', 'b']) if (Q[part]) { const g = Q[part], g1 = Q[part + '1'] || (kc ? paylas(g, seyrelt(g, kc)) : part === 'b' && g.index.count > 900 ? paylas(g, g.index.array.slice(0, Math.floor(g.index.count / 6) * 3)) : null); P.push({ g: g1 ? [g, g1] : [g], m: Q.cv ? Cvr.mat : part === 'b' ? bm : part === 'l' ? (Q.sn ? kar : lm) : kk ? km[Q.km] : ag ? this.pmSway : this.pm, m0: part === 't' && ag ? this.pmGor : t === 'buz' || t === 'kor' || t === 'diken' || t === 'mantarB' ? this.pmBil : null, gol: part !== 'b' && !/cali/.test(t) || t === 'mantarB' }); }
      const o = { gol: !sm && !/cali/.test(t), sey: sm || /cali/.test(t) ? 1 : 0, far: Q.cv ? 190 : sm ? 78 : /cali/.test(t) ? 130 : kk ? 230 : /kaburga|peri/.test(t) ? 430 : ag ? 460 : 280, d0: Q.cv ? 24 : /peri/.test(t) ? 48 : /kaburga|diken/.test(t) ? 40 : kk ? 26 : 0 }; if (ag) { o.kart = KL.length; KL.push({ P, c: new THREE.Color(ag), tam: Q.sn || /olu/.test(t) }); } Orman.ekle(t, ms, P, o); }
    Orman.kartlar(KL);
    // Peri Vadisi balonları
    this.balloons = []; const pv = BIO[3]; for (let i = 0; i < 11; i++) { const m = new THREE.Group(), a = pv.a + (r() - .5) * .9, d = 150 + r() * 210; m.position.set(Math.cos(a) * d, 58 + r() * 46, Math.sin(a) * d); m.userData = { y: m.position.y, p: r() * TAU }; const s = 17 + r() * 8; m.rotation.y = r() * TAU; this.scene.add(m); this.balloons.push(m); Yapi.ince('vadi_balon', () => { const L = Cvr.lod('vadi_balon'), k = new THREE.Mesh(L[0], Yapi.isimat('vadi_balon', .25)); k.scale.setScalar(s); m.add(k); Derle.ekle(k); World.lodlar.push({ m: k, c: m.position, r: s, g: L, d: [s * 3, s * 9], far: 1e9 }); }, 0); }
  },

  /** gövdenin altın kuşağı: güneş, ay ve yıldız tamgaları, aralarında levhalar */
  kusak(b, hq) {
    const al = '#c98f2c', al2 = '#ffe09a', cn = '#0f6f78', Y0 = 20.5, RK = 10.15, n = hq ? 96 : 48; for (const [y, q] of [[-1.15, .17], [1.15, .17]]) b.add(torus(q / RK, n), { p: [0, Y0 + y, 0], r: [PI / 2, 0, 0], s: [RK, RK, RK], c: al, c2: al2, e: .22, ao: 0 });
    b.add(new THREE.CylinderGeometry(RK, RK, 2.1, n, 1, true), { p: [0, Y0, 0], c: '#7c1f2a', c2: '#a83238', ao: 0, e: .04 });
    const lev = (a, S, tip) => { const M = trs({ p: [Math.cos(a) * (RK + .06), Y0, Math.sin(a) * (RK + .06)], r: [0, PI / 2 - a, 0], s: S }); if (!tip) { b.add(octa(), { m: M, s: [.62, .82, .16], c: al, c2: al2, e: .25, ao: 0 }); b.add(octa(), { m: M, p: [0, 0, .12], s: [.26, .36, .12], c: '#3ff0e0', e: 1.1, ao: 0 }); return; }
      b.add(cyl(1, 1, 48), { m: M, r: [PI / 2, 0, 0], s: [1, .34, 1], c: cn, c2: cn, ao: 0, e: .1 }); b.add(torus(.085, 60), { m: M, p: [0, 0, .16], c: al, c2: al2, e: .35, ao: 0 }); b.add(torus(.03, 60), { m: M, p: [0, 0, .19], s: .8, c: al2, e: .5, ao: 0 });
      if (tip === 1) { b.add(sph(20, 14), { m: M, p: [0, 0, .14], s: [.32, .32, .16], c: '#ffd25a', c2: '#fff2b8', e: 1.1, ao: 0 }); for (let k = 0; k < 12; k++) { const q = k / 12 * TAU, l = k % 2 ? .13 : .2; b.add(octa(), { m: M, p: [Math.cos(q) * (.38 + l), Math.sin(q) * (.38 + l), .19], r: [0, 0, q - PI / 2], s: [.055, l, .05], c: al2, e: .9, ao: 0 }); } }
      else if (tip === 2) { const P = []; for (let k = 0; k <= 22; k++) { const q = -2.25 + k / 22 * 4.5; P.push([Math.cos(q) * .5 - .08, Math.sin(q) * .5, .2]); } b.add(tube(P.slice(0, 12).reverse(), .16, .015, 16, 8), { m: M, c: '#e8f4ff', c2: '#ffffff', e: 1, ao: 0 }); b.add(tube(P.slice(11), .16, .015, 16, 8), { m: M, c: '#e8f4ff', c2: '#ffffff', e: 1, ao: 0 }); b.add(octa(), { m: M, p: [-.2, 0, .2], s: [.09, .14, .06], c: '#bff6ff', e: 1.6, ao: 0 }); }
      else for (let k = 0; k < 8; k++) { const q = k / 8 * TAU, l = k % 2 ? .2 : .34; b.add(octa(), { m: M, p: [Math.cos(q) * l, Math.sin(q) * l, .19], r: [0, 0, q - PI / 2], s: [.075, l, .06], c: k % 2 ? '#8ff0e0' : '#fff2b8', e: 1.1, ao: 0 }); } };
    for (let i = 0; i < 24; i++) { const a = PI / 2 + i / 24 * TAU; if (i % 8 === 0) lev(a, 3.3, i / 8 + 1); else if (i % 8 !== 1 && i % 8 !== 7) lev(a, 1.05, 0); }
  },
  /** bulutların kenarından sarkan ışıklı çiçek salkımları; rüzgârda uçları salınır */
  salkim(by, hq) {
    const r = mulberry(61), P = [], N = [], I = []; for (const [x, y, z, R, k] of this.bulut) { const n = Math.round((R > 10 ? 9 : 5) * (hq ? 1 : .55)); for (let i = 0; i < n; i++) { const a = (i + r() * .7) / n * TAU, d = R * (.42 + r() * .42), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, L = (5 + r() * 9) * (R > 10 ? 1.25 : .9), ph = r() * 6.28, w = .85 + r() * .4, S = 6, y0 = by + y + R * .04; for (const q of [ph, ph + PI / 2]) { const b0 = P.length / 3, c = Math.cos(q) * w, s = Math.sin(q) * w; for (let j = 0; j <= S; j++) { const t = j / S; for (const e of [-1, 1]) { P.push(X + c * e, y0 - t * L, Z + s * e); N.push(e, t * L, L, k + ph); } if (j < S) { const m = b0 + j * 2; I.push(m, m + 2, m + 1, m + 1, m + 2, m + 3); } } } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(N, 4)); g.setIndex(I);
    const m = this.slk = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { uTime: U.uTime, uNight: U.uNight, sun: this.su.sunC, fogC: { value: this.fog.color } },
      vertexShader: 'attribute vec4 q;varying vec4 v;varying float d;uniform float uTime;void main(){vec3 p=position;float h=q.y;p.x+=sin(uTime*.9+q.w*3.+h*.16)*h*.055;p.z+=cos(uTime*.75+q.w*5.+h*.14)*h*.05;v=q;vec4 e=viewMatrix*vec4(p,1.);d=-e.z;gl_Position=projectionMatrix*e;}',
      fragmentShader: `varying vec4 v;varying float d;uniform float uTime,uNight;uniform vec3 sun,fogC;float dai(vec2 p,float r){return length(p)-r;}void main(){float t=v.y/v.z,id=floor(v.y*1.35),f=fract(v.y*1.35)-.5,h=fract(sin(id*12.7+v.w*41.)*4375.5),w=mix(1.,.34,t);vec2 p=vec2(v.x+(h-.5)*.7*w,f*1.0);float an=atan(p.y,p.x),pe=.30*w*(.72+.28*cos(an*5.+h*6.)),a=dai(p,pe+.10*w),k2=fract(h*7.3);vec2 p2=vec2(v.x-(k2-.5)*1.3*w,f+.28*(k2-.5));float b=dai(p2,.17*w),ip=abs(v.x)-.05;float mn=min(min(a,b),ip);if(mn>0.||t>.995)discard;
vec3 c1=mix(vec3(1.,.62,.16),vec3(1.,.60,.66),clamp(fract(v.w*.159)*.0+t*.75+h*.3,0.,1.)),c=ip<min(a,b)?vec3(.55,.38,.16):mix(c1,vec3(1.,.95,.78),smoothstep(0.,-.28,mn));float tw=.72+.28*sin(uTime*1.6+h*40.);c*=(.42+sun*.62)+uNight*.85*tw;c+=c1*(.18+.5*uNight)*tw;c=mix(c,fogC,smoothstep(120.,520.,d)*.75);gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; this.scene.add(m);
  },
  /** dört alt daldan Süt Ak Göl'e dökülen ışık */
  caglayan(by, hq) {
    const P = [], Q = [], I = [], S = 14; this.isikD.forEach(([a, y], i) => { const y0 = by + y, y1 = by + 1.4; for (let j = 0; j <= S; j++) for (let k = 0; k < 2; k++) { const t = j / S, R = 13.6 + .5 * Math.sin(t * 5 + i) * (1 - t); P.push(Math.cos(a) * R, lerp(y0, y1, t), Math.sin(a) * R); Q.push(k, t, y0 - y1, i); if (j < S && !k) { const m = (S + 1) * 2 * i + j * 2; I.push(m, m + 2, m + 1, m + 1, m + 2, m + 3); } } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(Q, 4)); g.setIndex(I);
    const m = this.cag = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime, uDet: U.uDet, uNight: U.uNight }, vertexShader: 'attribute vec4 q;varying vec4 v;varying float d;void main(){v=q;vec3 p=position;vec2 n=normalize(cameraPosition.xz-p.xz);p.xz+=vec2(n.y,-n.x)*(q.x*2.-1.)*mix(1.2,2.7,pow(q.y,.7));vec4 e=viewMatrix*vec4(p,1.);d=-e.z;gl_Position=projectionMatrix*e;}',
      fragmentShader: `varying vec4 v;varying float d;uniform float uTime,uNight;uniform sampler2D uDet;void main(){float y=v.y*v.z,x=v.x;float n=texture2D(uDet,vec2(x*.34+v.w*.31,y*.014-uTime*.16)).g,m=texture2D(uDet,vec2(x*.9+v.w*.17,y*.03-uTime*.30)).r;float s=smoothstep(.38,.78,n*.62+m*.5),e=pow(max(0.,1.-abs(x*2.-1.)),1.35)*1.5,tp=smoothstep(0.,.05,v.y),al=smoothstep(.90,1.,v.y);vec3 c=mix(vec3(1.,.70,.28),vec3(.62,.96,1.),smoothstep(.1,.85,v.y));c=mix(c,vec3(1.),s*.45);float k=(e*(.20+s*.85)+al*e*.6)*tp;gl_FragColor=vec4(c*k*mix(.50,.95,uNight)*smoothstep(420.,120.,d)*smoothstep(8.,24.,d),1.);}` })); m.renderOrder = 3; m.frustumCulled = false; this.scene.add(m);
  },

  /** Süt Ak Göl: taş basamaklı, çini kuşaklı yuvarlak havuz ve içindeki ışıklı su */
  sutGol(b_, by) {
    const b = new GB(), n = this.q.shadow > 0 ? 108 : 60, tas = [LAY.parke, 0, .3], M = trs({ p: [0, by, 0] }), at = K(1.55, 1.42, 1.25), ak = K(1.95, 1.85, 1.7);
    b.add(lathe([[17.9, -.4], [17.9, .34], [17.35, .38], [17.35, .72], [16.85, .76], [16.85, 1.5]], n), { m: M, c: at, c2: ak, tx: tas }); b.add(lathe([[16.85, 1.42], [17.2, 1.5], [17.24, 1.74], [17.05, 1.86], [15.75, 1.86], [15.6, 1.72], [15.6, .3]], n), { m: M, c: ak, tx: [LAY.kaya, 0, .4] });
    b.add(lathe([[16.9, .84], [16.93, .86], [16.93, 1.36], [16.9, 1.38]], n), { m: M, c: '#0f6f78', c2: '#1fa3a2', ao: 0 }); for (const [y, q, R] of [[.84, .035, 16.94], [1.38, .035, 16.94], [1.87, .06, 16.4]]) b.add(torus(q / R, n), { m: M, p: [0, y, 0], r: [PI / 2, 0, 0], s: R, c: '#e3b04b', e: .18 });
    for (let i = 0; i < 72; i++) { const a = i / 72 * TAU, k = i % 2; b.add(octa(), { m: M, p: [Math.cos(a) * 16.95, 1.11, Math.sin(a) * 16.95], r: [0, -a, 0], s: k ? [.03, .1, .1] : [.045, .2, .3], c: k ? '#f1e3c4' : '#e3b04b', e: .25 }); }
    /* dokuz ışık çanağı: dokuz göğün her biri için bir tane */
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, p = [Math.cos(a) * 16.4, 1.86, Math.sin(a) * 16.4]; b.add(lathe([[0, 0], [.34, 0], [.3, .1], [.14, .2], [.12, .42], [.36, .62], [.44, .82], [.38, .84], [0, .7]], 18), { m: M, p, c: '#b8862f', c2: '#f0c868', e: .12 }); b.add(octa(), { m: M, p: [p[0], 3.05, p[2]], s: [.17, .4, .17], c: '#bff6ff', c2: '#ffffff', e: 2 }); }
    const m = new THREE.Mesh(b.build(), this.pm); m.castShadow = m.receiveShadow = true; this.scene.add(m); this.havuz = m;
    const s = this.sut = new THREE.Mesh(new THREE.RingGeometry(5, 15.65, 72, 5).rotateX(-PI / 2), new THREE.ShaderMaterial({ fog: false, uniforms: { uTime: U.uTime, uDet: U.uDet, uNight: U.uNight, zen: { value: this.sky.zen } }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec3 w;uniform float uTime,uNight;uniform sampler2D uDet;uniform vec3 zen;void main(){vec2 p=w.xz;float r=length(p),a=atan(p.y,p.x),t=uTime;vec2 q=p*.055+vec2(sin(a+t*.05),cos(a-t*.04))*.05;float n=texture2D(uDet,q+t*.006).g,m=texture2D(uDet,q*2.3-t*.009).g,k=smoothstep(.055,.0,abs(n-m));float ring=smoothstep(.72,1.,sin(r*2.6-t*.9+n*5.))*.22;vec3 c=mix(vec3(.60,.86,.88),vec3(.96,.98,.95),smoothstep(.35,.65,n));c=mix(c,vec3(.26,.66,.72),smoothstep(15.7,13.6,r)*0.+smoothstep(14.4,15.6,r)*.55);c+=vec3(1.,.86,.55)*smoothstep(12.5,8.,r)*.35;c+=vec3(.9,1.,1.)*(k*.30+ring);${this.isikD.map(([a]) => `{float d=distance(p,vec2(${(Math.cos(a) * 13.7).toFixed(2)},${(Math.sin(a) * 13.7).toFixed(2)}));c+=vec3(1.,.95,.82)*(smoothstep(2.6,.3,d)*.8+smoothstep(.75,1.,sin(d*4.6-t*4.2))*smoothstep(5.2,1.4,d)*.45);}`).join('')}vec3 V=normalize(cameraPosition-w);c=mix(c,zen*1.25,.32*pow(1.-max(V.y,0.),3.));c*=mix(.92,.62,uNight);gl_FragColor=vec4(c,1.);}` })); s.position.y = by + 1.38; this.scene.add(s);
  },

  /* ---- Kökova: otağlar, tuğlar, çini meydan ---- */
  cityBuild() {
    const Y = W.cityY, b = new GB(), k = new GB(), r = mulberry(44);
    // çini meydan
    const tile = canvasTex(1024, 1024, (g, w) => {
      const C = w / 2; g.fillStyle = '#d9cbb0'; g.fillRect(0, 0, w, w); g.translate(C, C);
      const ring = (R1, R2, n, f) => { for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU); f(R1, R2, i, TAU / n); g.restore(); } };
      const disc = (R, c) => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill(); };
      disc(510, '#8a7b63'); disc(500, '#e9dfc9'); disc(486, '#10686f'); ring(400, 486, 36, (a, d, i, s) => { g.fillStyle = i % 2 ? '#e9dfc9' : '#9c2331'; g.beginPath(); g.moveTo(443, -40); g.lineTo(480, 0); g.lineTo(443, 40); g.lineTo(406, 0); g.fill(); g.fillStyle = i % 2 ? '#17415f' : '#e3b04b'; g.beginPath(); g.moveTo(443, -20); g.lineTo(462, 0); g.lineTo(443, 20); g.lineTo(424, 0); g.fill(); });
      disc(400, '#e9dfc9'); disc(392, '#1b8f92'); ring(300, 392, 18, (a, d, i) => { g.fillStyle = '#0c4f63'; g.beginPath(); g.moveTo(392, 0); g.bezierCurveTo(350, 60, 330, 40, 300, 0); g.bezierCurveTo(330, -40, 350, -60, 392, 0); g.fill(); g.fillStyle = '#e9dfc9'; g.beginPath(); g.ellipse(346, 0, 24, 11, 0, 0, TAU); g.fill(); g.fillStyle = '#9c2331'; g.beginPath(); g.arc(346, 0, 7, 0, TAU); g.fill(); });
      disc(300, '#e9dfc9'); disc(290, '#17415f'); ring(0, 290, 9, () => { g.fillStyle = '#e3b04b'; g.beginPath(); g.moveTo(286, 0); g.lineTo(200, 40); g.lineTo(200, -40); g.fill(); });
    });
    const pl = new THREE.Mesh(new THREE.RingGeometry(16.5, 35, 72, 1).rotateX(-PI / 2), patch(new THREE.MeshLambertMaterial({ map: tile, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), { key: 'plaza', fc: CLOUD_FC + 'diffuseColor.rgb*=.7+.5*texture2D(uDet,vWP.xz*.2).r;' })); pl.position.y = Y + .07; pl.receiveShadow = true; this.scene.add(pl);
    // otağ
    const hq = this.q.shadow > 0, wd = [LAY.ahsap, 0, .5], st = [LAY.kaya, 0, .55], felt = [LAY.kar, 0, .5];
    const yurt = (x, z, s, a, row) => {
      const y = groundH(x, z), n = s > 1.2 ? 'otag' : 'yurt', yk = s > 1.2 ? (ys.length % 2 ? 0 : 'sehir_hanotagi') : [0, 'sehir_yurt2', 'sehir_yurt3'][ys.length % 3]; if (yk) { const S = yk === 'sehir_hanotagi' ? 9.4 : 5.4, R = YPV[yk][1][3] * S; Yapi.koy(this.scene, yk, { p: [x, y - .08, z], a, s: S, d: [24, 75] }); COL.add(x, z, R * .93, y + S * .9, Yapi.dam(yk, x, y, z, S), R); return; }
      const S = s > 1.2 ? 8.3 : 5.75 + (row % 3) * .22; Cvr.koy(this.scene, n, { p: [x, y - .08, z], a: a + (n === 'yurt' ? -.12 : 0), s: S, d: [22, 70] }); const M = trs({ p: [x, y, z], r: [0, a, 0], s: S / 5.75 }), zk = n === 'otag' ? 4.55 : 4.35;
      for (const X of [-1.55, 1.55]) { b.add(cyl(.8, 1, 8), { m: M, p: [X, 1.2, zk], s: [.055, 2.4, .055], c: K(.95, .40, .24), tx: wd }); b.add(tube([[X, 2.3, zk], [X, 2.52, zk + .12], [X, 2.42, zk + .32]], .03, .025, 6, 5), { m: M, c: '#4a2a1a' }); b.add(lathe([[0, 0], [.13, .03], [.17, .2], [.12, .36], [.04, .42], [0, .43]], 12), { m: M, p: [X, 1.98, zk + .32], c: '#ff9a3a', c2: '#ffd98a', e: 1.5 }); }
      COL.add(x, z, Cvr.t[n].bb[3] * S * .95, y + S * .9, Cvr.dam(n, x, y, z, S), Cvr.t[n].bb[3] * S);
    };
    const ys = []; for (let i = 0; i < 13; i++) { const a = i / 13 * TAU + .24, R = 51 + (i % 2) * 6; const x = Math.cos(a) * R, z = Math.sin(a) * R; if (roadAt(x, z) > .02 || !COL.free(x, z, 3) || rootH(x, z) > 5.4 || rootH(x + 2.6, z) > 6 || rootH(x - 2.6, z) > 6 || rootH(x, z + 2.6) > 6 || rootH(x, z - 2.6) > 6) continue; yurt(x, z, i % 4 === 0 ? 1.5 : 1.08, -a - PI / 2, [0, 3, 4, 6, 7][i % 5]); ys.push([x, z]); }
    // dokuz sancak: meydana bakan kurt başlı bezler
    const sancak = (x, z, y, a, S = 6.4) => { const M = trs({ p: [x, y, z] }); Cvr.koy(this.scene, 'sancak', { p: [x, y + 1.75, z], a, s: S, d: [20, 60] }); b.add(cyl(.9, 1, 10), { m: M, p: [0, 1.05, 0], s: [.10, 2.1, .10], c: K(.42, .27, .22), tx: wd }); b.add(lathe([[0, 0], [.62, 0], [.6, .16], [.42, .24], [.38, .46], [.2, .56], [0, .58]], 16), { m: M, c: K(1.5, 1.4, 1.3), c2: K(1.8, 1.7, 1.55), tx: st }); b.add(torus(.2, 16), { m: M, p: [0, .6, 0], r: [PI / 2, 0, 0], s: .15, c: '#e3b04b', e: .1 }); COL.add(x, z, .4, y + 8); };
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .17, x = Math.cos(a) * 36.5, z = Math.sin(a) * 36.5; sancak(x, z, Y, Math.atan2(-x, -z)); }
    // ateş çukurları
    for (const [x, z] of [[8, 44], [-38, -20], [40, 22], [-44, 4]]) { if (rootH(x, z) > 5.8) continue; const M = trs({ p: [x, groundH(x, z), z] }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; b.add(rockGeo(30 + i % 3, 2), { m: M, p: [Math.cos(a) * .95, .1, Math.sin(a) * .95], s: .36, r: [i, i * 2, 0], c: K(1.7, 1.6, 1.5), tx: st }); } for (let i = 0; i < 4; i++) b.add(cyl(1, 1, 6), { m: M, p: [0, .28, 0], r: [1.2, i * PI / 2, 0], s: [.12, 1.4, .12], c: K(.8, .6, .5), tx: [LAY.kabuk, 0, .8] }); this.fires.push(V3(x, groundH(x, z) + .4, z)); COL.add(x, z, 1.1, Y + .75); }
    Sehir.kur(this.scene, b);
    // Umay sunağı
    { const M = trs({ p: [-31, Y, 11.4], r: [0, PI / 2 + .35, 0] }); b.add(cyl(1, 1.1, 24), { m: M, p: [0, .25, -1.6], s: [1.9, .5, 1.9], c: K(1.8, 1.7, 1.55), tx: [LAY.parke, 0, .45] }); b.add(cyl(1, 1.1, 24), { m: M, p: [0, .65, -1.6], s: [1.35, .4, 1.35], c: '#1b8f92' }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; b.add(sph(10, 8), { m: M, p: [Math.cos(a) * .62, 1.12, -1.6 + Math.sin(a) * .62], s: [.27, .37, .27], c: ['#d8485a', '#3fb8b0', '#f0c04a', '#f2ead8', '#5d7ad0'][i], c2: '#ffffff', e: .35 }); } COL.add(-32.5, 10.85, 1.9, Y + 1.5); }
    { Cvr.koy(this.scene, 'yazit', { p: [-9, Y - .06, -38.5], a: .1, s: 5.2, d: [18, 60] }); COL.add(-9, -38.5, 1.35, Y + 4.6); }
    // bölge kapılarının iki yanında sancaklar
    for (let g = 1; g < 6; g++) { const a = BIO[g].a, x = Math.cos(a) * 73, z = Math.sin(a) * 73, M = trs({ p: [x, groundH(x, z), z], r: [0, -a + PI / 2, 0] }); for (const s of [-1, 1]) { const p = V3(s * 7.6, 0, 1.2).applyMatrix4(M); sancak(p.x, p.z, groundH(p.x, p.z), -a + PI / 2 + (Math.cos(-a + PI / 2) * -z + Math.sin(-a + PI / 2) * -x > 0 ? 0 : PI), 5.2); } }
    for (const [g, m] of [[b, this.pm]]) this.scene.add(parcala(g.build(), m, { b: [30, 80, 30], lod: [[hq ? 48 : 26, .2], [hq ? 115 : 70, .55]], cast: 1, receive: 1 }));
    // dilek ağacı ve çaputlar
    this.wishPts = Sehir.dilek(this.scene, -13, 47); this.wishAt = V3(-13, groundH(-13, 47), 47); this.ribbons(0);
    // fener ışıkları (köklerin arasında asılı)
    const n = 90, gp = new Float32Array(n * 3), gc = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * TAU, d = 15 + r() * 45; gp.set([Math.cos(a) * d, Y + 7 + r() * 16 + (d < 25 ? r() * 40 : 0), Math.sin(a) * d], i * 3); const c = pick(r, [[1, .6, .2], [1, .75, .35], [.3, .9, .8], [1, .35, .25]]); gc.set(c, i * 3); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(gp, 3)); pg.setAttribute('color', new THREE.BufferAttribute(gc, 3));
    this.lant = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uNight: U.uNight, px: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec3 color;varying vec3 c;uniform float uTime,px;void main(){c=color;vec3 p=position;p.y+=sin(uTime*.8+p.x)*.35;p.x+=sin(uTime*.5+p.z)*.3;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=min(90.,px*620./-m.z);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec3 c;uniform float uNight;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.4)+smoothstep(.24,.12,d)*1.4;gl_FragColor=vec4(c*a*(.35+uNight*1.5),1.);}' })); this.scene.add(this.lant);
  },

  /* Nardugan: şehre kar yağar, akçam süslenir */
  festive() {
    AIR[0] = Object.assign({}, AIR[0], { p: [1, 1, 1], v: [.5, -1.7, .3], s: 1.1 });
    const x = 11.5, z = 51, y0 = groundH(x, z), M = trs({ p: [x, y0, z] }), b = new GB(), S = 10.5, hq = this.q.shadow > 0; Yapi.koy(this.scene, 'nardugan_agac', { p: [x, y0 - .1, z], a: PI, s: S, isi: .8 });
    /* ışık zinciri: koni üstünde sarmal */ for (let i = 0; i < (hq ? 96 : 54); i++) { const t = (i + .5) / (hq ? 96 : 54), h = .13 + t * .74, a = i * 2.39996, R = S * .335 * (1 - h) ** .86; b.add(sph(6, 5), { m: M, p: [Math.cos(a) * R, h * S - .1, Math.sin(a) * R], s: .06, c: ['#ffcf5a', '#ff5a4a', '#4af0dc', '#fff0d0'][i % 4], e: 3.4 }); } for (let k = 0; k < 4; k++) b.add(octa(), { m: M, p: [0, S - .3, .02], r: [0, 0, k * PI / 4], s: k % 2 ? [.12, .4, .1] : [.16, .62, .12], c: '#ffd86a', e: 2.8 });
    /* armağan yığınları ve kızak */ for (const [u, v, s, a, rk] of [[-3.5, 1.6, 1.5, .6, [1.18, .86, .82]], [2.9, 2.7, 1.25, -.5, [.84, 1.12, .9]], [.6, 3.9, 1.0, .2, [1.12, 1.06, .9]], [-1.7, 4.4, 1.35, -1.6, [.84, .96, 1.22]]]) { const X = x + u, Z = z + v; Yapi.koy(this.scene, 'nardugan_hediye', { p: [X, groundH(X, Z) - .04, Z], a, s, renk: rk }); COL.add(X, Z, s * .55, groundH(X, Z) + s * .8); } { const X = x - 4.6, Z = z - 2.6; Yapi.koy(this.scene, 'nardugan_kizak', { p: [X, groundH(X, Z) - .03, Z], a: .9, s: 1.9, isi: .3 }); COL.add(X, Z, 1.25, groundH(X, Z) + 1.5); }
    const m = new THREE.Mesh(b.build(), this.pm); this.scene.add(m); COL.add(x, z, 2.2, y0 + S); this.fires.push(V3(x, y0 + 1.5, z));
  },

  /* her dilek bir çaput: ilk 16'sı süs, kalanlar oyuncuların dilekleri */
  ribbons(n) { const N = Math.min(54, 16 + n); if (this.rbn) { this.rbn.count = N; this.rbn.instanceMatrix.needsUpdate = true; return; } const g = new THREE.PlaneGeometry(.17, 1.3, 1, 7).translate(0, -.65, 0), im = this.rbn = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uNight: U.uNight, sun: this.su.sunC }, vertexShader: 'varying float v;varying vec3 c;uniform float uTime;void main(){vec4 p=instanceMatrix*vec4(position,1.);float h=-position.y;p.x+=sin(uTime*2.2+p.x*2.+h*2.4)*h*.16;p.z+=cos(uTime*1.9+p.z*2.+h*2.1)*h*.13;v=h;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying float v;varying vec3 c;uniform vec3 sun;uniform float uNight;void main(){float s=step(.5,fract(v*3.));gl_FragColor=vec4(c*mix(.75,1.15,s)*(.35+sun*.6+uNight*.35),1.);}' }), 54); const r = mulberry(31), m = new THREE.Matrix4(); for (let i = 0; i < 54; i++) { const p = this.wishPts[(i * 17) % 54]; m.compose(p, new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), r() * 6), V3(1, .8 + r() * .6, 1)); im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(KC[[0, 1, 2, 4, 5][i % 5]])); } im.count = N; im.frustumCulled = false; this.scene.add(im); },

  waters() {
    const mk = (g, x, y, z, lava, ice) => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: !lava, fog: false, uniforms: { uTime: U.uTime, uDet: U.uDet, zen: { value: this.sky.zen }, hor: { value: this.sky.hor }, sunD: U.uSun, sunC: this.su.sunC, uHM: U.uHM, fogC: { value: this.fog.color }, ff: { value: 420 }, kind: { value: lava ? 1 : ice ? 2 : 0 } },
      vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec3 w;uniform float uTime,kind,ff;uniform sampler2D uDet,uHM;uniform vec3 zen,hor,sunD,sunC,fogC;
vec2 G(vec2 u){float e=.012,a=texture2D(uDet,u).r;return vec2(a-texture2D(uDet,u+vec2(e,0.)).r,a-texture2D(uDet,u+vec2(0.,e)).r);}
void main(){float t=uTime;vec2 p=w.xz;vec3 V=normalize(cameraPosition-w);vec3 c;float al=1.;
if(kind>.5&&kind<1.5){vec2 fl=vec2(t*.010,-t*.007);float n=texture2D(uDet,p*.028+fl*.4).g,m=texture2D(uDet,p*.13-fl*1.3).r;vec2 q=p*.21+(vec2(n,m)-.5)*2.2+fl*2.,ip=floor(q),fp=fract(q);float d1=9.,d2=9.,id=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),h=fract(sin(vec2(dot(ip+g,vec2(127.1,311.7)),dot(ip+g,vec2(269.5,183.3))))*43758.5453);float d=length(g+h*.86-fp);if(d<d1){d2=d1;d1=d;id=h.x;}else if(d<d2)d2=d;}
float ed=d2-d1,kr=smoothstep(.03,.20+.30*n,ed)*smoothstep(.12,.34,id+n*.5),dp=w.y-texture2D(uHM,(p+${(W.S / 2).toFixed(1)})/${W.S.toFixed(1)}).r;vec3 ho=mix(vec3(1.35,.20,.02),vec3(2.1,.82,.12),smoothstep(.42,.74,m*.6+n*.45))*(.88+.2*sin(t*1.1+n*16.+id*5.));vec2 e=G(p*.22);vec3 kb=mix(vec3(.085,.034,.030),vec3(.20,.085,.065),clamp(.5+(e.x-e.y)*5.,0.,1.))*(.7+.6*m)+ho*.16*smoothstep(.5,.1,ed);c=mix(ho,kb,kr*.96);c=mix(ho*1.15,c,smoothstep(.0,.7,dp));}
else{float dep=w.y-texture2D(uHM,(p+${(W.S / 2).toFixed(1)})/${W.S.toFixed(1)}).r;vec2 q=G(p*.047+vec2(t*.010,t*.007))*.9+G(mat2(.80,-.60,.60,.80)*p*.113-vec2(t*.013,t*.017))*.7+G(mat2(.28,.96,-.96,.28)*p*.29+vec2(t*.031,-t*.022))*.45*(1.-smoothstep(30.,140.,distance(cameraPosition,w)));q*=1.-.6*smoothstep(60.,260.,distance(cameraPosition,w));
if(kind>1.5)q*=.15;vec3 N=normalize(vec3(q.x*1.35,1.,q.y*1.35));float f=pow(1.-max(dot(N,V),0.),4.);vec3 R=reflect(-V,N);vec3 sk=mix(hor,zen,pow(max(R.y,0.),.5));{vec2 cp=R.xz/(max(R.y,0.)+.16)*.105+uTime*vec2(.0011,.0005);float cn=texture2D(uDet,cp).g*.6+texture2D(uDet,cp*2.3+.17).g*.4;sk=mix(sk,vec3(.80)*(.3+sunC*.6),smoothstep(.45,.70,cn)*.5);}vec3 deep=kind>1.5?vec3(.16,.42,.58):vec3(.015,.2,.24),sh=kind>1.5?vec3(.55,.8,.92):vec3(.16,.55,.5);
c=mix(sh,deep,smoothstep(.2,4.,dep));c=mix(c,sk,.10+.72*f);c+=sunC*pow(max(dot(R,sunD),0.),180.)*2.5;
if(kind>1.5){float k=abs(texture2D(uDet,p*.02).g-texture2D(uDet,p*.021+.4).g);c+=vec3(.5)*smoothstep(.025,.0,k);}
else{float fo=smoothstep(.75,.1,dep+.25*sin(t*1.4+texture2D(uDet,p*.08).g*12.));c=mix(c,vec3(1.),fo*.7);al=smoothstep(-.05,.35,dep)*mix(.82,.97,f);}}
float fg=smoothstep(40.,ff,distance(cameraPosition,w));c=mix(c,fogC,fg*fg*.96);gl_FragColor=vec4(c,al);}` })); m.position.set(x, y, z); this.scene.add(m); (this.wm = this.wm || []).push(m); return m; };
    for (const L of W.lakes) mk(new THREE.CircleGeometry(L.r * 1.25, 48).rotateX(-PI / 2), L.x, L.y, L.z, 0, L.ice);
    const s = new THREE.Shape(), a0 = BIO[5].a - .72, a1 = BIO[5].a + .72; s.moveTo(Math.cos(a0) * 90, Math.sin(a0) * 90); for (let i = 0; i <= 20; i++) { const a = lerp(a0, a1, i / 20); s.lineTo(Math.cos(a) * (W.R - 18), Math.sin(a) * (W.R - 18)); } for (let i = 20; i >= 0; i--) { const a = lerp(a0, a1, i / 20); s.lineTo(Math.cos(a) * 90, Math.sin(a) * 90); }
    const lg = new THREE.ShapeGeometry(s); lg.rotateX(PI / 2); const li = lg.index.array; for (let i = 0; i < li.length; i += 3) { const t = li[i]; li[i] = li[i + 1]; li[i + 1] = t; } mk(lg, 0, -.35, 0, 1).material.side = THREE.DoubleSide;
    // bulut denizi
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3200).rotateX(-PI / 2), new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uDet: U.uDet, hor: { value: this.sky.hor }, zen: { value: this.sky.zen }, sunC: this.su.sunC, sunD: U.uSun, night: U.uNight }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec3 w;uniform float uTime,night;uniform sampler2D uDet;uniform vec3 hor,zen,sunC,sunD;float f(vec2 p){return texture2D(uDet,p*.0011+vec2(0.,uTime*.0016)).g*.62+texture2D(uDet,p*.0043+vec2(uTime*.0008,uTime*.003)).r*.38;}
void main(){vec2 p=w.xz;float n=f(p),m=f(p+sunD.xz*28.);float l=clamp(.5+(n-m)*5.,0.,1.);vec3 hi=mix(hor,vec3(1.),.4*(1.-night))+sunC*.16,lo=mix(zen,hor,.35)*.8;vec3 c=mix(lo,hi,l*.75+n*.35);c=mix(c,lo*.7,smoothstep(.42,.2,n));float d=distance(cameraPosition.xz,p);c=mix(c,hor,smoothstep(250.,1300.,d));gl_FragColor=vec4(c,1.);}` })); this.sea.position.y = -52; this.scene.add(this.sea);
  },

  grass() {
    const S = this.grassS = 78, TS = 13, nT = Math.round(this.q.grass / 36), mk = (cnt, cards, seg, gen) => { const r = mulberry(4), g = new THREE.InstancedBufferGeometry(), p = [], h = [], o = [], idx = []; let v = 0; for (let n = 0; n < cnt; n++) { const of_ = [r() * TS, r() * TS, r(), r()]; for (let k = 0; k < cards; k++) { const a = k * PI / 2 + .3, c = Math.cos(a) * .5 * gen, s = Math.sin(a) * .5 * gen; for (let i = 0; i <= seg; i++) { const t = i / seg; p.push(-c, t, -s, c, t, s); h.push(0, t, 1, t); o.push(...of_, ...of_); if (i < seg) idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); v += 2; } } }
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(h, 2)); g.setAttribute('off', new THREE.Float32BufferAttribute(o, 4)); g.setIndex(idx); const tp = new THREE.InstancedBufferAttribute(new Float32Array(98), 2); tp.setUsage(THREE.DynamicDrawUsage); g.setAttribute('tp', tp); g.instanceCount = 0; g.boundingSphere = new THREE.Sphere(V3(), 1e5); return { g, tp, ix: cards * seg * 6, n: cnt }; };
    this.cim = [mk(nT, 2, 2, 1), mk(Math.round(nT * .62), 1, 1, 1.45)];
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, alphaToCoverage: !!this.q.msaa, defines: this.q.msaa ? { A2C: 1 } : {}, uniforms: { uTime: U.uTime, uPl: U.uPl, uHM: U.uHM, uCM: U.uCM, uLT: { value: this.layT }, uOt: U.uOt, uDet: U.uDet, uWind: U.uWind, uSun: U.uSun, S: { value: S }, sunC: this.gsun ||= { value: new THREE.Color() }, amb: this.gamb ||= { value: new THREE.Color() }, fogC: { value: this.fog.color }, fr: this.gfr ||= { value: V3(40, 420, 0) }, ctr: this.gctr = { value: V3() } },
      vertexShader: `attribute vec4 off;attribute vec2 tp;uniform float uTime,S,uWind;uniform vec3 uPl,ctr;uniform sampler2D uHM,uCM,uDet,uLT;varying vec3 c;varying vec2 t2;varying float h,fd,tl,guz;
void main(){float th=fract(sin(dot(tp,vec2(12.9898,78.233)))*43758.5453);vec2 lo=th>.5?off.yx:off.xy;if(fract(th*7.)>.5)lo.x=13.-lo.x;if(fract(th*13.)>.5)lo.y=13.-lo.y;vec2 p=tp+lo,zw=fract(off.zw+vec2(th*3.7,th*5.3));vec2 uv0=(p+${(W.S / 2).toFixed(1)}+${(W.S / W.N / 2).toFixed(2)})/${(W.S + W.S / W.N).toFixed(2)};vec4 cm=texture2D(uCM,uv0),lw=texture2D(uLT,uv0);float y=texture2D(uHM,uv0).r;float d=distance(p,ctr.xz);
float gd=cm.a*(1.-smoothstep(S*.36,S*.5,d));float k=step(zw.x*.9+.06,gd)*(.6+.4*gd);float n=texture2D(uDet,p*.02).g,q1=fract(zw.y*7.31+zw.x*3.17),q2=fract(zw.y*13.7+zw.x*5.9);
float gold=clamp((cm.r-cm.g*.80)*9.,0.,1.);tl=q1<.45?7.:0.;if(gold>.35&&q1>.80)tl=1.;float fw=smoothstep(.50,.66,n);if(q2<.025+fw*.10)tl=2.+floor(fract(p.x*.043+n*3.+floor(p.y*.05)*.37)*4.);guz=smoothstep(.15,.4,lw.g);if(lw.g>.25){tl=q1<.09?6.:q1<.24?1.:q1<.74?7.:0.;k*=step(guz*.34,fract(q1*17.3+q2*5.1));}
float big=tl==6.?mix(.66,.50,guz):tl==7.?.5:tl>1.5?.6:.62;float H=big*(.62+zw.y*.5+n*.25)*k;
float a=zw.x*6.283;vec3 q=position;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz*big*(1.15+.35*q2+smoothstep(14.,38.,d)*.5);q.y*=H;float hh=position.y;
float w=(texture2D(uDet,p*.012+uTime*.03).g-.32)*1.3*uWind;q.x+=(w+sin(uTime*2.2+p.x+p.y)*.06)*hh*hh*H;q.z+=w*.6*hh*hh*H;
vec2 e=p-uPl.xz;float ed=length(e);float pu=smoothstep(1.3,.2,ed)*step(abs(uPl.y-y),1.6);q.xz+=normalize(e+.001)*pu*hh*.5;q.y*=1.-pu*.6;if(k<.01)q*=0.;
vec4 mv=viewMatrix*vec4(p.x+q.x,y+q.y-.05,p.y+q.z,1.);h=hh;fd=-mv.z;t2=vec2((mod(tl,4.)+mix(.01,.99,uv.x))*.25,(floor(tl*.25)+mix(.99,.01,uv.y))*.5);gl_Position=projectionMatrix*mv;float cs=texture2D(uDet,p*.0021+vec2(uTime*.0035,uTime*.0016)).g;
c=cm.rgb*mix(vec3(1.),vec3(.86,.97,1.02),gold)*mix(.62,1.04,smoothstep(.36,.62,cs))*(.8+.45*n)*mix(vec3(1.),vec3(.92,1.06,.9),q2);}`,
      fragmentShader: `uniform sampler2D uOt;varying vec3 c;varying vec2 t2;varying float h,fd,tl,guz;uniform vec3 sunC,amb,fogC,fr;void main(){vec4 t=texture2D(uOt,t2);float a=t.a*(1.+min(fd*.012,.7));
#ifdef A2C
a=clamp((a-.45)/max(fwidth(a),.12)+.5,0.,1.);if(a<.04)discard;
#else
if(a<.42)discard;a=1.;
#endif
float mx=max(t.r,max(t.g,t.b)),mn=min(t.r,min(t.g,t.b)),st=smoothstep(.22,.42,(mx-mn)/max(mx,.01));if(tl==3.)st=max(st,step(.44,h)*smoothstep(.45,.6,mn));vec3 q=t.rgb*mix(c*2.5,tl==1.?vec3(.58,.44,.24):vec3(.80),st);if(tl==6.)q*=vec3(.62,.95,.75);if(guz>.01){float L=dot(q,vec3(.35,.5,.15));L=tl==6.?L*L*2.1:L;q=mix(q,L*(tl==6.?vec3(1.40,.56,.16):tl==1.?vec3(1.04,.66,.27):mix(vec3(.92,.62,.20),vec3(.98,.46,.15),fract(c.r*37.)))*.86,guz*.9);}if(tl>1.5&&tl<5.5&&st>.3){float L=dot(q,vec3(.3,.6,.1));q=mix(vec3(L),q,.74);if(tl==4.)q=q*vec3(1.7,1.35,.85)+vec3(.05,.035,.05);}
q=q*(sunC*.27+amb*.34)*mix(.36,1.10,smoothstep(0.,.8,h))*1.16+q*vec3(.94,mix(1.,.72,guz),mix(.50,.22,guz))*sunC*.07*h;float f=smoothstep(fr.x,fr.y,fd);gl_FragColor=vec4(mix(q,fogC,f*f*.96),a);}` });
    this.gm = new THREE.Group(); for (const c of this.cim) { c.m = new THREE.Mesh(c.g, m); c.m.frustumCulled = false; this.gm.add(c.m); } this.scene.add(this.gm);
  },

  /* ---- Dünyayı taşıyan kaplumbağa ---- */
  turtle() {
    const G = this.turt = new THREE.Group(), m = propMat({ fogk: 2, glow: 1.4 }), b = new GB();
    // kabuk
    const sg = new THREE.SphereGeometry(1, 64, 26, 0, TAU, PI * .46, PI * .42), P = sg.attributes.position; b.add(sg, { s: [W.R + 72, 210, W.R + 72], p: [0, -36, 0], c: '#4d5a3c', c2: '#7f8a58', ao: .3 });
    const seeds = []; const r = mulberry(6); for (let i = 0; i < 120; i++) { const a = r() * TAU, y = r(); seeds.push([Math.cos(a), y, Math.sin(a)]); }
    for (let i = 0; i < b.pos.length / 3; i++) { const a = Math.atan2(b.pos[i * 3 + 2], b.pos[i * 3]), y = (b.pos[i * 3 + 1] + 220) / 200, x = Math.cos(a), z = Math.sin(a); let d1 = 9, d2 = 9; for (const s of seeds) { const d = Math.hypot(x - s[0], (y - s[1]) * .9, z - s[2]); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } const e = sstep(.0, .05, d2 - d1), k = .45 + .6 * e; for (let t = 0; t < 3; t++) b.col[i * 3 + t] *= k; }
    const rim = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU; rim.push([Math.cos(a) * (W.R + 66), -44 + Math.sin(a * 13) * 3, Math.sin(a) * (W.R + 66)]); } b.add(tube(rim, 13, 13, 120, 8), { c: '#5d5236', c2: '#a89a68', ao: .4 });
    const sh = new THREE.Mesh(b.build(), m); G.add(sh);
    // baş
    const h = new GB(), hd = this.thead = new THREE.Group(); h.add(tube([[0, -26, -150], [0, -22, -90], [0, -4, -40], [0, 0, 0]], 46, 34, 16, 18), { c: '#5b6b47', c2: '#93a26c', nz: .03, nf: .06, ao: .3 }); h.add(sph(28, 20), { p: [0, 3, 22], s: [42, 34, 48], c: '#55663f', c2: '#a3b078', nz: .05, nf: 1.4, ao: .3 }); h.add(sph(22, 14), { p: [0, -7, 58], s: [30, 20, 28], c: '#6d7a50', c2: '#b9c08c', nz: .05, nf: 1.2 }); h.add(cone(9), { p: [0, -6, 86], r: [PI / 2 + .5, 0, 0], s: [14, 16, 11], c: '#8a7c50', c2: '#d8c890' });
    h.add(tube([[-27, -14, 52], [-16, -15, 76], [0, -14, 87], [16, -15, 76], [27, -14, 52]], 1.4, 1.4, 16, 5), { c: '#2d3322' });
    for (const s of [-1, 1]) { h.add(torus(.24, 18), { p: [s * 33, 9, 44], r: [0, s * 1.05, 0], s: 10.5, c: '#46552f', c2: '#7d8b58' }); h.add(sph(16, 12), { p: [s * 30, 9, 42], s: 9.6, c: '#0c1a16' }); h.add(sph(16, 12), { p: [s * 32.8, 9.4, 44], r: [0, s * 1.05, 0], s: [6.4, 6.4, 7], c: '#1fae9c', c2: '#e8d06a', e: .9 }); h.add(sph(12, 9), { p: [s * 36.4, 9.4, 46.3], r: [0, s * 1.05, 0], s: [2.2, 5, 2.8], c: '#04100d' }); h.add(sph(8, 6), { p: [s * 37.6, 12.6, 44.6], s: 1.3, c: '#ffffff', e: 1.5 }); }
    for (let i = 0; i < 46; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 30, x = Math.cos(a) * d, z = 16 + Math.sin(a) * d * 1.1, y = 3 + 34 * Math.sqrt(Math.max(0, 1 - (x / 42) ** 2 - ((z - 22) / 48) ** 2)); h.add(sph(7, 5), { p: [x, y - .5, z], s: [2 + r() * 3.5, 1 + r() * 1.6, 2 + r() * 3.5], c: '#4c7a2c', c2: '#a9c45a', nz: .3 }); }
    for (let i = 0; i < 9; i++) h.add(ico(1), { p: [(r() - .5) * 44, 30 + r() * 5, -30 + i * 6], s: 3 + r() * 4, c: '#6d665d', c2: '#a9a293', nz: .4 });
    hd.add(new THREE.Mesh(h.build(), m)); const lid = new GB(); for (const s of [-1, 1]) lid.add(sph(16, 10), { p: [s * 31.4, 9, 43], s: 11.4, c: '#55663f', c2: '#8a9a62' }); this.lid = new THREE.Mesh(lid.build(), m); hd.add(this.lid);
    const rt = new THREE.Mesh(new THREE.CircleGeometry(11, 32), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, color: new THREE.Color(.4, 1.4, 1.2), map: canvasTex(256, 256, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 112, 0, TAU); g.stroke(); g.beginPath(); g.arc(128, 128, 76, 0, TAU); g.stroke(); g.font = '88px "Noto Sans Old Turkic"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(Runes('yer'), 128, 132); }) })); rt.position.set(0, 31.5, 49); rt.rotation.x = -.62; hd.add(rt); this.tmark = rt;
    hd.position.set(0, -24, W.R + 128); G.add(hd);
    // yüzgeçler
    this.fins = []; for (const [sx, sz, a, s] of [[1, .62, -.5, 1], [-1, .62, .5, 1], [1, -.75, .7, .7], [-1, -.75, -.7, .7]]) { const f = new GB(); f.add(sph(20, 10), { p: [sx * 92, 0, 0], s: [104, 13, 40], c: '#55663f', c2: '#98a76e', nz: .05, nf: 1.5, ao: .35 }); for (let i = 0; i < 5; i++) f.add(cone(6), { p: [sx * (188 - i * 5), 0, 22 - i * 11], r: [0, 0, -sx * PI / 2], s: [4, 13, 4], c: '#8a7c50', c2: '#d8c890' }); const q = new THREE.Mesh(f.build(), m), o = Math.hypot(sx, sz); q.position.set(sx / o * (W.R + 40), -50, sz / o * (W.R + 40)); q.rotation.y = a; q.scale.setScalar(s); q.userData.s = sx; G.add(q); this.fins.push(q); }
    this.scene.add(G); this.turtPos = V3(0, -20, W.R + 170);
    /* dünyayı taşıyanın soyu: iki yavru kaplumbağa bulutların arasında ağır ağır yüzer */ this.kap = [[W.R + 130, 34, 88, 0, .011], [W.R + 210, 92, 62, 2.6, -.015]].map(([R, y, s, a, v]) => { const g = Yapi.koy(this.scene, 'dunya_kaplumbaga', { p: [0, 0, 0], a: 0, s, lod: 0, gol: 0 }, 0); return { g, R, y, a, v }; });
  },

  air() {
    const n = this.q.parts, S = 46, p = new Float32Array(n * 3), q = new Float32Array(n), r = mulberry(12); for (let i = 0; i < n; i++) { p.set([r() * S, r() * S, r() * S], i * 3); q[i] = r(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('q', new THREE.BufferAttribute(q, 1)); g.boundingSphere = new THREE.Sphere(V3(), 1e5);
    this.am = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, ctr: U.uCam, vel: { value: V3() }, off: { value: V3() }, col: { value: new THREE.Color() }, sz: { value: 1 }, px: { value: 1 }, k: { value: 0 }, lum: { value: 1 } }, vertexShader: `attribute float q;uniform float uTime,sz,px;uniform vec3 ctr,off;varying float a;varying float qq;const float S=${S.toFixed(1)};void main(){vec3 p=position+off*(.6+.8*q);p.x+=sin(uTime*(.5+q)+q*30.)*1.4;p.z+=cos(uTime*(.4+q)+q*20.)*1.4;p=ctr+mod(p-ctr+S*.5,S)-S*.5;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;a=smoothstep(S*.5,S*.3,d)*smoothstep(.5,3.,d);qq=q;gl_PointSize=sz*px*(.5+q)*70./max(d,1.);gl_Position=projectionMatrix*m;}`, fragmentShader: 'uniform vec3 col;uniform float k,lum;varying float a,qq;void main(){float d=length(gl_PointCoord-.5)*2.;float s=smoothstep(1.,.35,d);gl_FragColor=vec4(col*lum*(.7+.6*qq),s*a*k);}' })); this.am.frustumCulled = false; this.am.renderOrder = 5; this.scene.add(this.am); this.aoff = V3();
  },

  kapAdim(dt) { for (const k of this.kap || []) { k.a += k.v * dt; const d = k.v > 0 ? 1 : -1, b = Math.sin(k.a * 40); k.g.position.set(Math.cos(k.a) * k.R, k.y + b * 6, Math.sin(k.a) * k.R); k.g.rotation.set(Math.cos(k.a * 40) * .07, -k.a + (d > 0 ? 0 : PI), d * .22, 'YXZ'); } },
  /** göl iskelesi: üstünden yürünür, ucunda balık tutulur */
  iskele() { for (const L of W.lakes) { if (L.ice) continue; const a = Math.atan2(-L.x, -L.z) + .5, S = 5.4; let R = L.r; for (let q = L.r * .7; q < L.r * 1.6; q += .4) if (groundH(L.x + Math.sin(a) * q, L.z + Math.cos(a) * q) > L.y + .42) { R = q; break; } const d = R - 2.1, x = L.x + Math.sin(a) * d, z = L.z + Math.cos(a) * d, y = L.y + .55 - .39 * S; Yapi.koy(this.scene, 'sehir_iskele', { p: [x, y, z], a, s: S }); COL.add(x, z, .01, y + S, Yapi.guverte(x, y, z, a, .33 * S, .78 * S, () => .39 * S), S); this.isk = { x, z, a, y: y + .39 * S }; } },

  /* ---- her kare ---- */
  /** göğü küçük bir yansıma küpüne çeker: metal ve kumaş çevrenin ışığını alır */
  envStep(t) {
    const n = performance.now(); if (this._et !== undefined && Math.abs(t - this._et) < .012 && n - this._en < 45000 || typeof Rn === 'undefined' || !Rn.r) return; if (this._et !== undefined && n - this._en < 900 && Math.abs(t - this._et) < .05) return; this._et = t; this._en = n;
    if (!this.pmrem) { this.pmrem = new THREE.PMREMGenerator(Rn.r); const s = this.envS = new THREE.Scene(), sky = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), this.skyM); sky.frustumCulled = false; s.add(sky); const g = new THREE.Mesh(new THREE.CircleGeometry(60, 24).rotateX(-PI / 2), this.envG = new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide })); g.position.y = -2.2; s.add(g); }
    this.envG.color.copy(this.hemi.groundColor).lerp(_cB.setRGB(.10, .12, .06), .45).multiplyScalar(.55 * this.hemi.intensity * .5); const o = Rn.r.getRenderTarget(), ac = Rn.r.autoClear; Rn.r.autoClear = true; const rt = this.pmrem.fromScene(this.envS, .02, .1, 100); Rn.r.setRenderTarget(o); Rn.r.autoClear = ac; this.envRT?.dispose(); this.envRT = rt; this.scene.environment = rt.texture;
  },
  timeNow() { return this.force ?? ((Date.now() / 1000) % 1080) / 1080; },
  /** görünen çim karoları: yakında çift, uzakta tek kart */
  cimAdim(cam) {
    if ((this.cn = (this.cn || 0) + 1) % 3) return; const C = this.gctr.value, E = cam.matrixWorld.elements, S = this.grassS * .5, TS = 13, fx = -E[8], fz = -E[10], fl = Math.hypot(fx, fz) || 1, ax = fx / fl, az = fz / fl, t = Math.tan(cam.fov * PI / 360) * cam.aspect * 1.1 + Math.abs(E[9]) * .8 + .1, cx = cam.position.x, cz = cam.position.z, N = [0, 0], yk = Rn.yk?.c ?? 1, ak = cam.position.y - groundH(cx, cz) > 14 ? 1 : 0;
    for (let i = Math.floor((C.x - S) / TS); i <= Math.floor((C.x + S) / TS); i++) for (let j = Math.floor((C.z - S) / TS); j <= Math.floor((C.z + S) / TS); j++) { const x = i * TS, z = j * TS, dx = x + 6.5 - cx, dz = z + 6.5 - cz; if (Math.hypot(x + 6.5 - C.x, z + 6.5 - C.z) > S + 9) continue; const f = dx * ax + dz * az, si = Math.abs(dx * az - dz * ax); if (f < -9.5 || si > f * t + 9.5 * (1 + t)) continue; const l = !ak && Math.hypot(dx, dz) < (this.q.shadow ? 21 : 15) ? 0 : 1, c = this.cim[l], n = N[l]++; if (n < 49) { c.tp.array[n * 2] = x; c.tp.array[n * 2 + 1] = z; } }
    this.cim.forEach((c, l) => { c.g.instanceCount = Math.min(49, N[l]); c.m.visible = N[l] > 0; c.tp.needsUpdate = true; c.g.setDrawRange(0, Math.floor(c.n * yk) * c.ix); });
  },
  update(dt, cam, pl) {
    const T = U.uTime.value, tt = this.timeNow(), t = this.t = tt < .72 ? lerp(.2, .8, tt / .72) : (lerp(.8, 1.2, (tt - .72) / .28)) % 1; U.uCam.value.copy(cam.position);
    let i = 0; while (i < SKY.length - 2 && SKY[i + 1].t < t) i++; const A = SKY[i], B = SKY[i + 1], k = clamp((t - A.t) / (B.t - A.t), 0, 1), S = this.sky; S.zen.copy(A.z).lerp(B.z, k); S.hor.copy(A.h).lerp(B.h, k);
    const bw = this.bw, w = biomeW(pl.x, pl.z), rr = Math.hypot(pl.x, pl.z), alt = sstep(30, 95, pl.y), far = sstep(W.R - 5, W.R + 60, rr); for (let j = 0; j < 6; j++) bw[j] = damp(bw[j], w[j] * (1 - far) * (1 - alt * .75), 1.2, dt);
    let fk = 0, ff = 0, tot = 0; _cA.setRGB(0, 0, 0); const vel = this._vel || (this._vel = V3()), pc = this._pc || (this._pc = new THREE.Color()); let vs = 0; const tv = [0, 0, 0], tc = [0, 0, 0]; AIR.forEach((a, j) => { const q = bw[j]; tot += q; fk += a.k * q; ff += a.f * q; _cA.r += a.c.r * q; _cA.g += a.c.g * q; _cA.b += a.c.b * q; vs += a.s * q; for (let c = 0; c < 3; c++) { tv[c] += a.v[c] * q; tc[c] += a.p[c] * q; } });
    const nm = 1 / Math.max(.001, tot); _cA.multiplyScalar(nm); const nn = sstep(.2, .16, t) + sstep(.8, .86, t), night = U.uNight.value = clamp(nn, 0, 1); _cA.multiplyScalar(lerp(1, .22, night));
    this.fog.color.copy(S.hor).lerp(_cA, fk); this.fog.near = 26; this.fog.far = lerp(900, 480 * ff + 120 * (1 - tot), tot) * lerp(1, 1.5, alt); if (this.q.far) this.fog.far *= this.q.far; if (this.acik_) { this.fog.near *= 5; this.fog.far *= this.acik_; }
    const sa = (t - .25) * TAU, sd = this.su.sunD.value.set(Math.cos(sa), Math.sin(sa) * .86 + .05, .42 + Math.sin(sa) * .12).normalize(), ma = sa + PI, md = this.su.moonD.value.set(Math.cos(ma) * .8, Math.abs(Math.sin(ma)) * .7 + .3, -.5).normalize();
    const ld = night > .5 ? md : sd; U.uSun.value.copy(ld); this.sun.color.copy(A.s).lerp(B.s, k); let si = lerp(A.i, B.i, k) * (night > .5 ? sstep(.5, .85, night) : 1 - sstep(.2, .5, night)); si *= 1 - bw[5] * .2; this.sun.intensity = Math.max(.05, si); if (bw[5] > .01) this.sun.color.lerp(_cB.setRGB(1, .45, .3), bw[5] * .6);
    ld === sd && sd.y < .34 && (_v.copy(sd).setY(.34).normalize(), U.uSun.value.copy(_v)); const alc = this.alc = (1 - night) * sstep(.62, .12, sd.y); const D = U.uSun.value; this.sun.target.position.copy(pl); const g = 3; this.sun.target.position.x = Math.round(pl.x / g) * g; this.sun.target.position.z = Math.round(pl.z / g) * g; this.sun.position.copy(this.sun.target.position).addScaledVector(D, 90);
    this.hemi.color.copy(A.a).lerp(B.a, k); this.hemi.groundColor.copy(A.g).lerp(B.g, k); this.hemi.intensity = lerp(A.ai, B.ai, k) * (1.25 + U.uNight.value * 1.35 + alc * 1.15) * (1 + bw[5] * .85 + bw[2] * .12); if (alc > .01) { this.hemi.color.lerp(_cB.setRGB(.86, .80, .92), alc * .45); this.hemi.groundColor.lerp(_cB.setRGB(.46, .36, .30), alc * .6); } if (bw[5] > .01) { this.hemi.color.lerp(_cB.setRGB(.92, .60, .56), bw[5] * .7); this.hemi.groundColor.lerp(_cB.setRGB(.9, .34, .18), bw[5] * .7); }
    this.su.sunC.value.copy(this.sun.color).multiplyScalar(si / 3); this.su.night.value = night; this.su.aur.value = night * (.35 + bw[4] * .9) + bw[4] * .12; this.su.hell.value = bw[5]; U.uRim.value.copy(S.hor).lerp(_cB.setRGB(1, 1, 1), .25).multiplyScalar(lerp(1, 1.5, night));
    this.dome.position.copy(cam.position); const e = BIO[5]; this.crack.position.set(cam.position.x + e.x * 700, 290, cam.position.z + e.z * 700); this.crack.lookAt(cam.position.x, 220, cam.position.z); this.crack.material.color.setRGB(1.6, .8, .6).multiplyScalar(.75 + .35 * Math.sin(T * 1.7) * Math.sin(T * .43));
    if (this.gfr) { this.gsun.value.copy(this.sun.color).multiplyScalar(si); this.gamb.value.copy(this.hemi.color).multiplyScalar(this.hemi.intensity); this.ggnd.value.copy(this.hemi.groundColor).multiplyScalar(this.hemi.intensity); this.gfr.value.set(this.fog.near, this.fog.far, 0); } if (this.gm) { _v.set(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize(); this.gctr.value.copy(cam.position).addScaledVector(_v, this.grassS * .3); this.gm.visible = cam.position.y - groundH(cam.position.x, cam.position.z) < 45; if (this.gm.visible) this.cimAdim(cam); }
    this.envStep(t); { const I = Rn.sunI; if (I) { I.d.copy(ld); I.c.copy(this.sun.color).multiplyScalar(night > .5 ? .08 : .34 * si / 3); I.k = (1 - night) * (1 - bw[5] * .6) * (.55 + .75 * sstep(.75, .15, sd.y)); I.mist = (1 + bw[2] * .9 + bw[4] * .4 + bw[5] * .5) * lerp(1, .35, alt); } }
    for (const m of this.wm) m.material.uniforms.ff.value = this.fog.far;
    if (this.am) { const u = this.am.material.uniforms; for (let c = 0; c < 3; c++) this.aoff.setComponent(c, this.aoff.getComponent(c) + (tv[c] * nm) * dt); u.off.value.copy(this.aoff); u.col.value.setRGB(tc[0] * nm, tc[1] * nm, tc[2] * nm); u.sz.value = vs * nm; u.k.value = clamp(tot, .0, 1) * (.55 + .4 * bw[4]); u.lum.value = lerp(1, .6, night) + bw[5] * 2.2 + bw[0] * night * 1.4; }
    // uzak parçaları gizle
    Orman.adim(cam, pl); this._cn = (this._cn || 0) + 1; if (this._cn % 6 === 1) { const K = Rn.yk ? Rn.yk.uz : 1; for (const L of this.lodlar) { if (L.yer) { L.yer = 0; L.m.updateWorldMatrix(true, false); L.c.set(0, .5, 0).applyMatrix4(L.m.matrixWorld); } const d = L.c.distanceTo(cam.position) - L.r; let k = 0; while (k < L.d.length && d > L.d[k] * K) k++; if (L.k !== k) { L.k = k; L.m.geometry = L.g[k]; } } for (const Q of this.kume) { const v = Q.L.every(l => l.k === 2); if (v !== Q.m.visible) { Q.m.visible = v; for (const l of Q.L) l.m.visible = !v; } } }
    this.runeRings.forEach((m, i) => { m.rotation.y = T * (.05 + i * .013) * (i % 2 ? -1 : 1); m.material.color.setRGB(.15, .8, .75).multiplyScalar((.45 + night * .9) * (.75 + .25 * Math.sin(T * 1.3 + i * 1.7))); });
    for (const b of this.balloons) { b.position.y = b.userData.y + Math.sin(T * .22 + b.userData.p) * 7; b.position.x += Math.sin(T * .05 + b.userData.p) * dt * .6; b.rotation.y = T * .05 + b.userData.p; }
    // kaplumbağa: nefes, göz kırpma, yüzgeçler
    const h = this.thead; h.position.y = -24 + Math.sin(T * .22) * 6; h.rotation.x = Math.sin(T * .22 + 1) * .05; h.rotation.y = Math.sin(T * .09) * .1 + (this.lookT || 0); const bl = (T % 9) < .7 ? Math.sin((T % 9) / .7 * PI) : 0, sl = Math.max(bl, this.asleep ?? .55); this.lid.scale.set(1, Math.max(.01, sl), 1); this.lid.position.y = 9 * (1 - sl) + (1 - sl) * 9; this.lid.visible = sl > .03; this.tmark.material.color.setRGB(.3, 1.2, 1).multiplyScalar(.7 + .5 * Math.sin(T));
    this.kapAdim(1 / 60); this.fins.forEach((f, i) => { f.rotation.z = f.userData.s * (Math.sin(T * .33 + i) * .22 - .05); f.rotation.x = Math.cos(T * .33 + i) * .1; });
    // en yakın ateş ışığı
    let bd = 1e9, bf = null; for (const f of this.fires) { const d = f.distanceToSquared(pl); if (d < bd) { bd = d; bf = f; } } if (bf && !this.lampLock) {
      /* ateş yakınsa onun ışığı, değilse gece yolcunun başucunda ay ışığı; geçişte önce söner */
      const m = bd < 520 ? 1 : 0; this.lk = damp(this.lk ?? 1, m === this.lm ? 1 : 0, 5, dt); if (m !== this.lm && this.lk < .06) this.lm = m; const L = this.lamp;
      if (this.lm) { L.position.copy(bf).y += 1.2; L.color.setRGB(1, .55, .22); L.intensity = (14 + Math.sin(T * 11) * 3 + Math.sin(T * 7.3) * 3) * (.3 + night * 1.4) * this.lk; }
      else { L.position.set(lerp(pl.x, cam.position.x, .42), pl.y + 3.4, lerp(pl.z, cam.position.z, .42)); L.color.setRGB(.86, .92, 1); L.intensity = 16 * (1 - this.bw[4] * .45) * night * this.lk; }
    }
  }
};
