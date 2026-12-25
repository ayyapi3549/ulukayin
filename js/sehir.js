'use strict';
/* ==================== KÖKOVA'NIN YAPILARI ====================
   Otağlar, demirci, pazar, kapılar, kuleler, fenerler. Yerler elle seçildi; hepsi meydana bakar. */
const _Kr = (r, g, b) => new THREE.Color().setRGB(r, g, b);
const Sehir = {
  /** b: şehrin ortak ağı. Çarpışmalar hemen, görüntüler paket inince */
  kur(sc, b) {
    const Y = W.cityY, H = (x, z) => groundH(x, z), orta = (x, z) => Math.atan2(-x, -z), K = (n, x, z, s, a = orta(x, z), o = {}) => { const y = o.y ?? H(x, z); if (o.e !== 0) Yapi.engel(n, x, y, z, s, a, o); return Yapi.koy(sc, n, { p: [x, y - (o.g ?? .04), z], a, s, d: o.d, isi: o.isi, renk: o.renk }); }, D = {}, T = (n, x, z, s, a, o = {}) => { const y = H(x, z); (D[n] ||= []).push(new THREE.Matrix4().compose(V3(x, y - (o.g ?? .04), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0)), V3(s, s, s))); if (o.e !== 0) Yapi.engel(n, x, y, z, s, a, o); };
    // demirci: çatılı ocak, taş fırın, örs, silahlık, zırh askıları
    K('sehir_demirci', 38.2, 1, 5.6, -PI / 2, { kutu: 1 }); K('sehir_ocakkuru', 36.4, -5.6, 2.7, -PI / 2 + .5, { isi: 1.2 }); K('sehir_ors', 33, 1, 1.22, 0); K('sehir_silahlik', 33.6, 5.6, 2.1, -PI / 2 - .3, { kutu: 1 }); K('sehir_zirhaski', 32.4, -3.3, 1.95, -PI / 2 + .2); K('sehir_zirhaski', 34.6, 8.2, 1.95, -PI / 2 - .5); World.fires.push(V3(35.7, Y + .75, -5.2));
    // pazar: dört tezgâh, halı askısı, çuval, fıçı, sandık yığınları
    K('sehir_tezgah1', -21.5, 37.6, 3.5, .5, { kutu: 1 }); K('sehir_tezgah3', -37, 22, 3.7, orta(-37, 22), { kutu: 1 }); K('sehir_tezgah2', 33, 29.5, 3.6, orta(33, 29.5), { kutu: 1 }); K('sehir_tezgah4', 26.6, 35, 3.5, orta(26.6, 35), { kutu: 1 }); K('sehir_hali', -26.2, 34.4, 2.5, orta(-26.2, 34.4), { kutu: 1 });
    for (const [n, x, z, s, a] of [['cuval', 36.8, 27.2, 1.3, 1], ['cuval', -24.4, 39.8, 1.2, 2.6], ['cuval', 52.6, 9.4, 1.3, .4], ['fici', 23.4, 37.4, 1.05, .4], ['fici', -39.8, 24.6, 1.05, 2], ['fici', 38.8, 6.4, 1.05, 1], ['sandikyigin', 30.2, 33.4, 1.35, .8], ['sandikyigin', -40.2, 20.4, 1.4, 2.2], ['sandikyigin', 41.6, -5.4, 1.4, .2]]) T('sehir_' + n, x, z, s, a);
    // kuyu, ilan, davul, sofralar, kazanlar, kağnılar, kartal tüneği
    K('sehir_kuyu', -11.5, 39.6, 3.1, .5); K('sehir_ilan', 16, 39.5, 3.3, -.77, { kutu: 1 }); K('sehir_davul', -6.2, 37.8, 2.5, PI + .2); K('sehir_kartallik', -41.5, 12.6, 2.5, PI / 2 + .3, { cr: .16 }); K('sehir_kartallik', 24, -34.6, 2.5, orta(24, -34.6), { cr: .16 });
    for (const [x, z] of [[-28.6, 27.6], [42.8, 25.2], [4.6, -46.6]]) K('sehir_sofra', x, z, .86, orta(x, z) + .3); for (const [x, z] of [[38, -20], [-32, 24], [0, -44]]) { K('sehir_kazan', x, z, 1.75, orta(x, z), { isi: 1.2 }); World.fires.push(V3(x, H(x, z) + .3, z)); }
    K('sehir_kagni', 45.4, -26.8, 2.1, .9, { kutu: .8 }); K('sehir_kagni', -44.4, 33.6, 2.1, 2.4, { kutu: .8 }); K('kervan_araba', 24.6, 58.4, 3.3, -.5, { kutu: .9 }); K('kervan_deve', 28.6, 55.4, 2.6, -1.1, { kutu: .8 });
    // ahır ve çiti
    K('sehir_ahir', 57.5, 5.5, 4.9, orta(57.5, 5.5), { kutu: 1 }); for (let i = 0; i < 7; i++) { const t = (i - 3) * 1.62; T('sehir_cit', 62.2 + t * .1, 5.9 - t, 1.42, orta(57.5, 5.5), { kutu: 1 }); } for (const e of [-1, 1]) for (let i = 0; i < 3; i++) T('sehir_cit', 60.8 - i * 1.62, 5.7 - e * 5.7, 1.42, 0, { kutu: 1 });
    // meydan: taş meşaleler, atlı kağan anıtı, tuğlar
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .17 + PI / 9, x = Math.cos(a) * 36.4, z = Math.sin(a) * 36.4; if (roadAt(x, z) > .05 || dist2(x, z, 38.2, 1) < 7 || dist2(x, z, 36.4, -5.6) < 3.4 || dist2(x, z, 0, -36.5) < 5) continue; if (i % 2) { T('sehir_mesale', x, z, 1.75, a); World.fires.push(V3(x, Y + 1.72, z)); } else T('tug_1', x, z, 4.7, orta(x, z), { cr: .06 }); }
    { const x = 0, z = -36.5, M = trs({ p: [x, Y, z] }), ts = [LAY.parke, 0, .35], kt = [LAY.kaya, 0, .4]; b.add(lathe([[0, -.3], [3.3, -.3], [3.3, .28], [3.1, .34], [2.75, .36], [2.75, .72], [2.6, .78], [2.3, .80], [2.2, 1.34], [2.36, 1.44], [2.3, 1.56], [0, 1.56]], 8), { m: M, r: [0, PI / 8, 0], c: _Kr(1.25, 1.16, 1.05), c2: _Kr(1.7, 1.6, 1.45), ao: .3, tx: ts }); for (const [y, r_] of [[1.44, 2.33], [.8, 2.62]]) b.add(torus(.045 / r_, 8), { m: M, p: [0, y, 0], r: [PI / 2, 0, PI / 8], s: r_, c: '#c8963c', c2: '#ffdf9a', e: .1 }); K('anit_kagan', x, z, 6.2, PI / 2 + .25, { y: Y + 1.58, e: 0 }); COL.add(x, z, 2.6, Y + 6); }
    // kapılar, kuleler, yol fenerleri, kurt anıtları
    for (let g = 1; g < 6; g++) { const a = BIO[g].a, c = Math.cos(a), s = Math.sin(a), x = c * 73, z = s * 73, A = Math.atan2(-c, -s); K('sehir_kapi', x, z, 10.8, A + PI, { kemer: .72, kr: .11 }); const q = g & 1 ? 1 : -1, yan = g === 1 ? 21.5 : 12.5 /* kapının iki yanında kurt anıtları durur, kule onların dışında */, tx = c * 69 - s * yan * q, tz = s * 69 + c * yan * q; K('sehir_kule', tx, tz, 11.5, Math.atan2(-tx, -tz), { cr: .17 }); for (let i = 0; i < 4; i++) { if (g === 1 && i === 2) continue; /* dönüş yerinin önü ve çadır açık kalsın */ const r = 41 + i * 9, e = i & 1 ? 1 : -1; T('sehir_fener', c * r - s * 5.4 * e, s * r + c * 5.4 * e, 2.9, A, { cr: .09 }); } }
    for (const e of [-1, 1]) K('anit_kurt', e * 14.5, 71, 3.9, e * -.35 + PI / 2 * -e * .2, { cr: .24, renk: [1.05, .74, .52] }); for (const [x, z] of [[62, 34], [-61, 41], [-64, -31], [60, -42]]) K('anit_geyik', x, z, 4.4, orta(x, z), { cr: .13 });
    for (const n in D) Yapi.tarla(n, D[n], { far: /fener|tug/.test(n) ? 240 : 170, d0: 22 });
  },
  /** dilek ağacı: çaputlar tacın içine bağlanır */
  dilek(sc, x, z) { const y = groundH(x, z), s = 7.2, P = []; Yapi.koy(sc, 'sehir_tarti', { p: [x, y - .1, z], a: .6, s }); COL.add(x, z, .95, y + 5); for (let i = 0; i < 54; i++) { const a = i * 2.39996, q = Math.sqrt((i + .5) / 54) * .40 * s; P.push(V3(x + Math.cos(a) * q, y + s * (.80 - .22 * (q / (.4 * s)) ** 2 - (i % 3) * .05), z + Math.sin(a) * q)); } return P; }
};
