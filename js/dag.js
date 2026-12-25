'use strict';
/* ==================== DAĞLAR, YARIKLAR VE GEÇİTLER ==================== */
/* Sıradağlar ve yarıklar gerçek engeldir: üstlerinden ne yürünür ne uçulur. Her diyar iki komşusundan bir sınır dağıyla ayrılır;
   sınırda tek geçit vardır, ateş ile buz arasında hiç yoktur. Diyarın içinde sıralar onu seviye seviye bölümlere ayırır.
   Aralarında belli geçitler vardır, yol ordan geçer ya da dağın çevresinden dolaşır. Biçim koddan doğduğu için herkes aynı dünyayı görür.
   j: sivrilik. Uzaklıklar eski haritanın ölçüsündedir, kur() yeni ölçüye taşır.
   Nokta: [merkeze uzaklık, bölge ekseninden sapma -1..1]. g: geçidin çizgi üzerindeki yeri (0..1). Ana yolun kestiği yer kendiliğinden açılır. */
const DAGA = .628, DAGG = 9.5, DAGY = 11;
const DAGL = {
  1: [
    { p: [[224, -1.12], [216, -.55], [224, -.12], [218, .3], [228, .68], [220, 1.12]], h: 24, w: 17, g: [.2, .79], j: .45 },
    { p: [[354, -1.12], [346, -.55], [355, -.1], [348, .36], [358, .7], [350, 1.12]], h: 30, w: 19, g: [.23, .77], j: .55 }
  ],
  2: [
    { p: [[222, -1.12], [228, -.6], [218, -.15], [224, .3], [216, .7], [224, 1.12]], h: 28, w: 18, g: [.21, .8], j: .6 },
    { p: [[352, -1.12], [358, -.62], [348, -.12], [356, .34], [346, .68], [354, 1.12]], h: 34, w: 20, g: [.23, .78], j: .65 }
  ],
  3: [
    { p: [[220, -1.12], [228, -.55], [220, -.1], [226, .32], [218, .7], [224, 1.12]], h: 36, w: 19, g: [.2, .78], j: .8 },
    { p: [[354, -1.12], [346, -.6], [356, -.14], [348, .3], [358, .66], [350, 1.12]], h: 42, w: 21, g: [.24, .77], j: .85 }
  ],
  4: [
    { p: [[172, -1.25], [180, -.72], [172, -.3], [168, 0], [174, .34], [184, .74], [178, 1.25]], h: 46, w: 25, g: [.17, .82] },
    { p: [[205, -.46], [232, -.54], [262, -.46]], h: 38, w: 19, g: [.5] },
    { p: [[202, .42], [234, .34], [268, .44]], y: 1, w: 9.5, g: [.5] },
    { p: [[276, -1.25], [268, -.82], [280, -.44]], h: 50, w: 25, g: [.42] },
    { p: [[276, .36], [286, .7], [276, 1.25]], h: 50, w: 25, g: [.6] },
    { p: [[312, -.44], [352, -.52], [392, -.42]], h: 42, w: 20, g: [.5] },
    { p: [[312, .46], [352, .56], [394, .46]], y: 1, w: 10, g: [.52] },
    { p: [[404, -1.25], [394, -.72], [402, -.28], [396, 0], [402, .32], [394, .74], [404, 1.25]], h: 58, w: 28, g: [.2, .8] },
    { p: [[446, -.62], [462, -.34]], h: 30, w: 16 },
    { p: [[444, .34], [462, .66]], y: 1, w: 9 },
    { p: [[500, -1.3], [496, -.6], [501, 0], [496, .6], [500, 1.3]], h: 66, w: 27, kn: 1 }
  ],
  5: [
    { p: [[158, -1.25], [170, -.66], [162, -.12], [172, .38], [160, 1.25]], y: 1, w: 9.5, g: [.24, .76] },
    { p: [[200, -.38], [230, -.5], [258, -.38]], h: 36, w: 19, g: [.5] },
    { p: [[198, .42], [232, .5], [262, .4]], h: 36, w: 19, g: [.5] },
    { p: [[270, -1.25], [276, -.74], [262, -.3]], h: 46, w: 24, g: [.42] },
    { p: [[262, .3], [278, .7], [270, 1.25]], h: 46, w: 24, g: [.58] },
    { p: [[300, -.56], [344, -.64], [390, -.52]], y: 1, w: 10, g: [.48] },
    { p: [[298, .54], [346, .64], [390, .54]], y: 1, w: 10, g: [.52] },
    { p: [[404, -1.25], [396, -.64], [404, -.2], [398, .3], [406, .8], [400, 1.25]], h: 54, w: 27, g: [.22, .8] },
    { p: [[448, -.55], [470, -.26]], y: 1, w: 9 },
    { p: [[450, .26], [468, .6]], h: 32, w: 17 },
    { p: [[501, -1.3], [497, -.6], [502, 0], [497, .6], [501, 1.3]], h: 60, w: 27, kn: 1 }
  ]
};
/* sınır dağları: [bölge, bölge, başladığı uzaklık, yarı genişlik, yükseklik, sivrilik, geçidin uzaklığı] geçit 0 ise kapalı */
const DAGS = [[1, 2, 140, 27, 34, .6, 330], [2, 3, 140, 28, 40, .75, 330], [3, 4, 140, 30, 50, 1, 330], [4, 5, 90, 40, 74, 1.2, 0], [5, 1, 140, 30, 44, .9, 440]];
const DAG = {
  on: 0, B: null, v: 0, G: [],
  /** çizgileri dünya konumuna çevirir */
  kur() {
    if (this.L) return; this.L = {}; const bit = (e, Q, b, i) => { const U = [0]; for (let k = 1; k < Q.length; k++) U.push(U[k - 1] + dist2(Q[k][0], Q[k][1], Q[k - 1][0], Q[k - 1][1])); const en = U.at(-1), X = Q.map(q => q[0]), Z = Q.map(q => q[1]), pay = e.w * 1.4 + 16;
      return { ...e, i, b, Q, U, en, gu: (e.g || []).map(q => q * en), k: [Math.min(...X) - pay, Math.max(...X) + pay, Math.min(...Z) - pay, Math.max(...Z) + pay] }; };
    /* sınır: bölge payının iki yanda eşitlendiği açı, merkezden dışa doğru izlenir */
    DAGS.forEach(([b1, b2, r0, w, h, j, gr], i) => { const o = BIO[b1].a + angDiff(BIO[b1].a, BIO[b2].a) / 2, Q = []; let th = o, gu = 0; for (let r = r0; r <= W.R + 14; r += 14) { let en = 1e9, et = th; for (let q = -.3; q <= .3; q += .004) { const a = th + q, d = Math.abs(angDiff(a + biSap(Math.cos(a) * r, Math.sin(a) * r, r), o)) + Math.abs(q) * .15 * (Q.length ? 1 : .2); if (d < en) { en = d; et = a; } } th = Q.length ? th + clamp(et - th, -9 / r, 9 / r) : et; Q.push([Math.cos(th) * r, Math.sin(th) * r]); if (gr && Math.abs(r - gr) <= 7) gu = Q.length - 1; } const e = bit({ w, h, j, r0, sn: [b1, b2], kn: gr ? 0 : 1 }, Q, 6 + i, i); if (gr) e.gu = [e.U[gu]]; this.L[6 + i] = [e]; });
    this.BL = [1, 2, 3, 4, 5, ...DAGS.map((_, i) => 6 + i)]; for (const b of [1, 2, 3, 4, 5]) this.L[b] = DAGL[b].map((e, i) => {
      const Q = [], EP = e.p.map(([r, t]) => [uzr(r), t]); for (let k = 0; k < EP.length - 1; k++) { const [r0, t0] = EP[k], [r1, t1] = EP[k + 1], n = Math.max(1, Math.ceil(Math.abs(t1 - t0) * DAGA * (r0 + r1) / 2 / 22 + Math.abs(r1 - r0) / 22)); for (let j = 0; j < n; j++) { const f = j / n, r = lerp(r0, r1, f), a = BIO[b].a + lerp(t0, t1, f) * DAGA; Q.push([Math.cos(a) * r, Math.sin(a) * r]); } } { const [r, t] = EP.at(-1), a = BIO[b].a + t * DAGA; Q.push([Math.cos(a) * r, Math.sin(a) * r]); }
      return bit(e, Q, b, i);
    });
  },
  nokta(e, u) { const U = e.U; let k = 1; while (k < U.length - 1 && U[k] < u) k++; const f = (u - U[k - 1]) / (U[k] - U[k - 1]), a = e.Q[k - 1], c = e.Q[k]; return { x: lerp(a[0], c[0], f), z: lerp(a[1], c[1], f), dx: (c[0] - a[0]) / (U[k] - U[k - 1]), dz: (c[1] - a[1]) / (U[k] - U[k - 1]) }; },
  /** ana yolun ortasına metre olarak uzaklık */
  yolU(x, z, b, r) { return Math.abs(angDiff(Math.atan2(z, x), BIO[b].a + yolSap(r, b))) * r; },
  /** yüksekliği dağ ve yarıkla işler; this.v engelin içine kaç metre girildiğini tutar (dışarıda eksi) */
  yuk(x, z, w, r, h) {
    this.v = -30; if (r < 86 || r > W.R + 30) return h; this.kur(); let ek = 0, dn = 0;
    let X = 0, Z = 0, eg = 0; /* eğrilik en çok 11 metre: yakınında çizgi yoksa hiç hesaplanmaz */
    for (const b of this.BL) {
      if (b < 6 && (w[b] < .06 || r < 120)) continue; const tw = b > 5 ? sstep(.02, .3, 1 - w[0]) : sstep(.10, .5, w[b]), yu = b < 6 && r < W.R - 58 ? this.yolU(x, z, b, r) : 1e3;
      for (const e of this.L[b]) {
        const K = e.k; if (x < K[0] - 11 || x > K[1] + 11 || z < K[2] - 11 || z > K[3] + 11) continue; if (e.sn) { const m = clamp(Math.round((r - e.r0) / 14), 0, e.Q.length - 1), q = e.Q[m]; if (dist2(x, z, q[0], q[1]) > e.w * 1.4 + 60) continue; } if (!eg) { eg = 1; X = x + dgX(x, z); Z = z + dgZ(x, z); } if (X < K[0] || X > K[1] || Z < K[2] || Z > K[3]) continue; let d = 1e9, u = 0, k0 = 1, k1 = e.Q.length; if (e.sn) { const m = (r - e.r0) / 14; k0 = Math.max(1, Math.floor(m) - 5); k1 = Math.min(k1, Math.ceil(m) + 6); } for (let k = k0; k < k1; k++) { const a = e.Q[k - 1], c = e.Q[k], L = e.U[k] - e.U[k - 1], f = clamp(((X - a[0]) * (c[0] - a[0]) + (Z - a[1]) * (c[1] - a[1])) / (L * L), 0, 1), q = dist2(X, Z, lerp(a[0], c[0], f), lerp(a[1], c[1], f)); if (q < d) { d = q; u = e.U[k - 1] + f * L; } }
        const wi = e.w * (1 + .26 * Noise.n2(u * .031 + e.i * 7.3 + b, 3.3)) * (e.sn ? lerp(.42, 1, sstep(0, 150, u)) : 1), jj = e.j ?? 1; let m = wi - d; if (!e.kn) { for (const g of e.gu) m = Math.min(m, Math.abs(u - g) - DAGG); m = Math.min(m, yu - DAGY); } m -= (1 - tw) * wi * 1.2; if (m <= -30) continue; /* oyuklar ve payandalar: yüz düz duvar gibi durmaz */ if (!e.y && m > 0) m -= sstep(0, 7, m) * Math.max(0, 6.5 * (1 - Math.abs(Noise.n2(u * .085 + e.i * 5, b * 2.3)) * 4.2)) * (1 - sstep(.72, 1, m / wi) * .4); const s = clamp(m / wi, 0, 1);
        if (e.y) { if (m > 0) dn = Math.max(dn, sstep(0, 5.5, m)); this.v = Math.max(this.v, m - .9); }
        else { if (m > 0) ek = Math.max(ek, (.50 * sstep(0, .42, s) + .50 * Math.pow(clamp((s - .22) / .78, 0, 1), 1.15)) * e.h * (.92 + .42 * Noise.n2(u * .026 + e.i * 3.1, b * 5.7) + .20 * Noise.n2(u * .083 + e.i, 9.1)) + sstep(.10, .42, s) * (Noise.ridge(x * .042 + b, z * .042, 4) * 21 - 8) * jj); this.v = Math.max(this.v, m - 1.6); }
      }
    }
    h += ek; if (dn > 0) h = lerp(h, w[5] > w[4] ? -5 : -26, dn); return h;
  },
  b(x, z) { const B = this.B; if (!B || Math.abs(x) > W.R + 40 || Math.abs(z) > W.R + 40) return -30; const c = W.S / W.N, fx = (x + W.S / 2) / c, fz = (z + W.S / 2) / c, i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = W.N + 1, k = j * n + i; return lerp(lerp(B[k], B[k + 1], u), lerp(B[k + n], B[k + n + 1], u), v); },
  /** engelin dışına iter; ad verilirse en çok o kadar */
  it(p, rad, ad = 1e9) {
    if (!this.on) return false; let d = this.b(p.x, p.z) + rad; if (d <= 0) return false; const x0 = p.x, z0 = p.z;
    for (let i = 0; i < 6 && d > 0; i++) { const e = 1.6; let gx = this.b(p.x + e, p.z) - this.b(p.x - e, p.z), gz = this.b(p.x, p.z + e) - this.b(p.x, p.z - e); const g = Math.hypot(gx, gz); if (g < .02) { const r = Math.hypot(p.x, p.z) || 1; gx = p.x / r; gz = p.z / r; } else { gx /= g; gz /= g; } const q = d * clamp(2 * e / Math.max(g, .8), .6, 1.6); p.x -= gx * q; p.z -= gz * q; d = this.b(p.x, p.z) + rad; }
    const q = dist2(p.x, p.z, x0, z0); if (q > ad) { p.x = lerp(x0, p.x, ad / q); p.z = lerp(z0, p.z, ad / q); } return true;
  },
  bos(x, z, pay = 2) { return this.b(x, z) < -pay; },
  serbest: () => Etk.on?.k === 'yaris' || ADA.on || ZIN.on || KULE.on || OTG.on,
  /** en yakın serbest nokta */
  yakin(x, z, pay = 2) { const p = { x, z }, R = Math.hypot(x, z), yol = R > 88 && R < W.R - 12; if (!yol || !this.on) return p; this.it(p, pay); if (this.bos(p.x, p.z, pay * .6) && (this.bos(p.x, p.z, 12) || Yol.acik(p.x, p.z))) return p; /* cepte kalmasın: şehre yolu olan en yakın yer */
    for (let r = 4; r < 80; r += 4) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (this.bos(X, Z, pay) && Yol.acik(X, Z)) return { x: X, z: Z }; } return p; },
  /** dağ eteği, sırt, yarık kıyısı ve geçit ağzı süsleri. İçeride duranların çarpışması yoktur, dağın kendisi zaten duvar */
  suz(put, r, ok, far) {
    this.kur(); const sec = a => a[r() * a.length | 0], otur = (k, x, z, s, sk, tilt) => { /* dik yamaçta taşın alt kıyısı boşta kalmasın: çevresindeki en alçak yere gömülür, çok dikse konmaz */ const h = groundH(x, z); let e = h, u = h; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, q = groundH(x + Math.cos(a) * s * .75, z + Math.sin(a) * s * .75); if (q < e) e = q; if (q > u) u = q; } if (u - e > s * 2.2) return; put(k, x, z, s, { y: lerp(h, e, .85), sink: sk, tilt, nc: 1 }); };
    const KY = [, 'kaya', 'kaya', 'kayaC', 'kayaS', 'kayaE'], AG = [, ['kayin1', 'kayin2', 'bozkir_kayin1', 'cali'], ['guz1', 'guz2', 'guz3', 'orman_agac1', 'orman_agac2'], ['vadi_ardic', 'peri1', 'peri2', 'cali'], ['cam', 'cam2', 'cam3']];
    for (const bb of this.BL) for (const e of this.L[bb]) {
      let b = bb, buz = b === 4; const kaya = () => KY[b] + (1 + (r() * 3 | 0)), adm = (e.y ? 6.5 : e.sn ? 9 : 7.5) / far;
      for (let u = 2; u < e.en; u += adm * (.7 + r() * .6)) {
        const q = this.nokta(e, u); for (const y of [-1, 1]) {
          const nx = -q.dz * y, nz = q.dx * y; if (bb > 5) { b = e.sn[0]; const t = biomeAt(q.x + nx * (e.w + 6), q.z + nz * (e.w + 6)); if (t) b = t; buz = b === 4; } const at = m => { let x = q.x + nx * (e.w - m), z = q.z + nz * (e.w - m); x -= dgX(x, z); z -= dgZ(x, z); return [x, z, this.b(x, z)]; };
          if (e.y) { const [x, z, d] = at(-.4 + r() * 1.6); if (d > -1.8 && d < 2.4 && roadAt(x, z) < .02) { const s = .5 + r() ** 2 * 1.5; otur(buz ? r() < .55 ? 'buz' : kaya() : r() < .45 ? 'kor' : kaya(), x, z, buz ? s * .9 : s, .2 * s, .5); } if (!buz && r() < .28) { const [X, Z, D] = at(-3.5 - r() * 2); if (D < -2 && ok(X, Z, .9)) put('diken', X, Z, .45 + r() * .65, { tilt: .25 }); } continue; }
          { const [x, z, d] = at(.2 + r() * 1.5); if (d > -.8 && d < 2.6 && r() < .8) { const s = 1.2 + r() ** 1.8 * 2.2; otur(kaya(), x, z, s, s * .35, .35); } }
          if (e.kn) continue; for (let i = 0; i < (buz ? 2 : 1); i++) { const [x, z] = at(-2.5 - r() * 7); if (r() < .72 && ok(x, z, .95)) put(b < 5 ? sec(AG[b]) : r() < .5 ? 'olu' : r() < .4 ? 'diken' : 'kor', x, z, b < 5 ? .85 + r() * .7 : .5 + r() * .6, { tilt: .14 }); }
        }
      }
    }
    /* geçit ağızları: iki yanda dikili taşlar, uzaktan seçilir */
    for (const g of this.gecitler()) { const L = []; for (const y of [-1, 1]) { let k = 3; while (k < 26 && this.b(g.x + g.dx * k * y, g.z + g.dz * k * y) < -1.6) k += .5; k = Math.max(4.5, k - .8); const x = g.x + g.dx * k * y, z = g.z + g.dz * k * y; L.push([x, z]); if (roadAt(x, z) < .3) put('balbal', x, z, 2.5, { a: Math.atan2(-x, -z), tilt: .08 }); } g.ag = L; }
  },
  /** haritada geçitler: iki yandan açılan altın ayraç */
  isaret(g, f, sc, big) { const s = big ? 13 : 5.2; g.save(); g.lineCap = 'round'; for (const q of this.gecitler()) { const [x, y] = f(q.x, q.z), a = Math.atan2(q.dz, q.dx); g.save(); g.translate(x, y); g.rotate(a); for (const [w, c] of [[big ? 9 : 3.6, 'rgba(30,8,14,.9)'], [big ? 5 : 1.9, '#ffd86a']]) { g.lineWidth = w; g.strokeStyle = c; for (const k of [0, PI]) { g.beginPath(); g.arc(k ? s * .5 : -s * .5, 0, s * .8, k - .95, k + .95); g.stroke(); } } g.restore(); } g.restore(); },
  /** geçitlerin listesi: harita ve işaretler için */
  gecitler() {
    if (this.G.length) return this.G; this.kur(); for (const b of this.BL) for (const e of this.L[b]) { if (e.kn) continue; const ek = (u, yol) => { const q = this.nokta(e, u), a = q.x, c = q.z; for (let i = 0; i < 4; i++) { const X = a - dgX(q.x, q.z), Z = c - dgZ(q.x, q.z); q.x = X; q.z = Z; } if (b > 5 || biomeW(q.x, q.z, _dgw)[b] > .5) this.G.push({ ...q, b, y: e.y, yol, u, e }); }; for (const g of e.gu) ek(g, 0); if (b > 5) continue; let en = 1e9, eu = 0; for (let u = 0; u <= e.en; u += 1.5) { const q = this.nokta(e, u), d = this.yolU(q.x, q.z, b, Math.hypot(q.x, q.z)); if (d < en) { en = d; eu = u; } } if (en < 3) ek(eu, 1); } return this.G;
  }
};
const _dgw = new Float32Array(6);
/* çizgiler düz durmasın diye konum hafifçe eğrilir */
const dgX = (x, z) => Noise.n2(x * .021 + 3, z * .021) * 8 + Noise.n2(x * .066, z * .066 + 5) * 2.6, dgZ = (x, z) => Noise.n2(x * .021, z * .021 + 31) * 8 + Noise.n2(x * .066 + 17, z * .066) * 2.6;

/* ==================== YOL BULMA ==================== */
/* Oto yürüyüş dağın çevresinden dolaşır: 6 metrelik gözlerde en kısa yol, sonra düz görüşle sadeleştirme. */
const Yol = {
  c: 6, n: 0, K: null, P: null, h: null, i: 0, t: 0,
  kur() {
    if (this.K) return; const n = this.n = Math.ceil((W.R + 12) * 2 / this.c), K = this.K = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = this.X(i), z = this.X(j), r = Math.hypot(x, z); let k = 1; if (r > W.R - 9 || r < 21) k = 0; else if (r > 84 && DAG.b(x, z) > -3.4) k = 0; else { for (const L of W.lakes) if (!L.ice && dist2(x, z, L.x, L.z) < L.r * 1.05) k = 4; if (k === 1 && slopeAt(x, z) > .8) k = 3; } K[j * n + i] = k; }
    /* şehre bağlı olmayan gözler kapalı sayılır */ const S = new Uint8Array(n * n), Q = [this.I(6, 58)]; S[Q[0]] = 1; for (let q = 0; q < Q.length; q++) { const k = Q[q]; for (const d of [1, -1, n, -n]) if (K[k + d] && !S[k + d]) { S[k + d] = 1; Q.push(k + d); } } this.ulasan = Q.length; for (let k = 0; k < n * n; k++) if (!S[k]) K[k] = 0;
    this.g = new Float32Array(n * n); this.o = new Int32Array(n * n); this.d = new Uint32Array(n * n); this.dn = 0;
  },
  X(i) { return (i + .5) * this.c - this.n * this.c / 2; }, J(x) { return clamp(Math.floor((x + this.n * this.c / 2) / this.c), 1, this.n - 2); }, I(x, z) { return this.J(z) * this.n + this.J(x); },
  /** büyük kaya ve gövde olan gözler pahalı: yol çevresinden dolanır */
  engel() { this.kur(); if (this.eg) return; this.eg = 1; const { K, n } = this; for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) if (K[j * n + i]) { const x = this.X(i), z = this.X(j); const q = x * x + z * z; if (q > 4900 ? !COL.free(x, z, 2.2) : !COL.free(x, z, 1.6) || rootH(x, z) > groundH(x, z) + 1) K[j * n + i] = 7; } },
  acik(x, z) { this.kur(); return !!this.K[this.I(x, z)]; },
  /** en yakın açık göz */
  yer(x, z) { this.kur(); const n = this.n, i = this.J(x), j = this.J(z); if (this.K[j * n + i]) return j * n + i; for (let r = 1; r < 14; r++) { let en = 1e9, k = -1; for (let a = -r; a <= r; a++) for (const [I, J] of [[i + a, j - r], [i + a, j + r], [i - r, j + a], [i + r, j + a]]) if (I > 0 && J > 0 && I < n && J < n && this.K[J * n + I]) { const d = dist2(this.X(I), this.X(J), x, z); if (d < en) { en = d; k = J * n + I; } } if (k >= 0) return k; } return -1; },
  /** iki nokta arası düz gidilir mi */
  duz(x0, z0, x1, z1) { this.kur(); const d = dist2(x0, z0, x1, z1), m = Math.ceil(d / 2.5); for (let i = 1; i < m; i++) { const f = i / m, x = lerp(x0, x1, f), z = lerp(z0, z1, f), r = Math.hypot(x, z); if (r > 84 && r < W.R - 5 && DAG.b(x, z) > -1.5 || r < 21 || r > 24 && d - f * d > 4 && f * d > 2 && (!COL.free(x, z, .45) || r < 74 && rootH(x, z) > groundH(x, z) + 1)) return false; } return true; },
  ara(x0, z0, x1, z1) {
    this.engel(); const n = this.n, a = this.yer(x0, z0), b = this.yer(x1, z1); if (a < 0 || b < 0) return null; const { K, g, o, d } = this, D = ++this.dn, H = [], F = [], bi = b % n, bj = b / n | 0; const koy = (k, f) => { let i = H.length; H.push(k); F.push(f); while (i) { const p = i - 1 >> 1; if (F[p] <= f) break; H[i] = H[p]; F[i] = F[p]; i = p; } H[i] = k; F[i] = f; }, al = () => { const r = H[0], k = H.pop(), f = F.pop(), m = H.length; if (m) { let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= m) break; if (c + 1 < m && F[c + 1] < F[c]) c++; if (F[c] >= f) break; H[i] = H[c]; F[i] = F[c]; i = c; } H[i] = k; F[i] = f; } return r; };
    const uz = k => Math.hypot(k % n - bi, (k / n | 0) - bj), kap = new Uint8Array(n * n); g[a] = 0; d[a] = D; o[a] = -1; koy(a, uz(a)); let bul = 0; while (H.length) { const k = al(); if (kap[k]) continue; kap[k] = 1; if (k === b) { bul = 1; break; } for (const [q, m] of [[1, 1], [-1, 1], [n, 1], [-n, 1], [n + 1, 1.414], [n - 1, 1.414], [1 - n, 1.414], [-n - 1, 1.414]]) { const y = k + q; if (!K[y] || kap[y] || m > 1 && !(K[k + (q > 0 ? n : -n)] && K[y - (q > 0 ? n : -n)])) continue; const G_ = g[k] + m * K[y]; if (d[y] !== D || G_ < g[y]) { d[y] = D; g[y] = G_; o[y] = k; koy(y, G_ + uz(y)); } } }
    if (!bul) return null; const L = []; for (let k = b; k >= 0; k = o[k]) L.push([this.X(k % n), this.X(k / n | 0)]); L.reverse(); L[0] = [x0, z0]; if (dist2(x1, z1, L.at(-1)[0], L.at(-1)[1]) < 9) L[L.length - 1] = [x1, z1];
    const R = [L[0]]; for (let i = 0; i < L.length - 1;) { let j = L.length - 1; while (j > i + 1 && !this.gor(L[i], L[j])) j = j - i > 24 ? i + (j - i >> 1) : j - 1; R.push(L[j]); i = j; } return R;
  },
  /** sadeleştirme için geniş görüş: kenara sürtmez */
  gor(a, c) { const d = dist2(a[0], a[1], c[0], c[1]), m = Math.ceil(d / 3); for (let i = 1; i < m; i++) { const f = i / m, x = lerp(a[0], c[0], f), z = lerp(a[1], c[1], f); const k = this.K[this.I(x, z)]; if (!k || k === 7) return false; } return true; },
  /** hedefe giderken sıradaki ara nokta; düz gidilebiliyorsa null */
  sonraki(P, x, z) {
    if (!DAG.on || Math.hypot(P.x, P.z) > W.R || Math.hypot(x, z) > W.R || DAG.serbest()) return null; const q = this.h, yeni = !q || dist2(q[0], q[1], x, z) > 5 || G.now - this.t > 14 && !this.duz(P.x, P.z, this.P?.[this.i]?.[0] ?? x, this.P?.[this.i]?.[1] ?? z);
    if (yeni) { this.h = [x, z]; this.t = G.now; this.i = 1; this.P = this.duz(P.x, P.z, x, z) ? null : this.ara(P.x, P.z, x, z); } const L = this.P; if (!L) return null;
    while (this.i < L.length - 1 && (dist2(P.x, P.z, L[this.i][0], L[this.i][1]) < 5 || this.duz(P.x, P.z, L[this.i + 1][0], L[this.i + 1][1]) && this.gor([P.x, P.z], L[this.i + 1]))) this.i++; if (this.i >= L.length - 1) return null; return { x: L[this.i][0], z: L[this.i][1] };
  }
};
