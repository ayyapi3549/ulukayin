'use strict';
/* ==================== AV ALANLARI ==================== */
/* Her sürünün belli bir yeri vardır: düz, çiğnenmiş bir toprak, çevresinde sınır taşları.
   Yerler bir kez hesaplanıp tabloya yazıldı; böylece her telefonda birebir aynıdır. [bölge, x, z, yarıçap, tür] */
const OTLY = [
  [1, 40.8, 177.4, 12.5, 'kurt'], [1, -19.6, 172.9, 12.5, 'kurt'], [1, 28.2, 131, 12.5, 'kurt'], [1, 17.2, 381.6, 12.5, 'sirtlan'], [1, 54.6, 374, 12.5, 'sirtlan'], [1, 1.2, 302, 12.5, 'domuz'], [1, -37.9, 287.5, 11.5, 'domuz'], [1, 128.5, 472.9, 12.5, 'haydut'], [1, 187.9, 478.4, 12.5, 'haydut'], [1, -13.2, 477.8, 12.5, 'boga'], [1, 31.6, 505, 12.5, 'boga'],
  [2, 170, 3.4, 12.5, 'cin'], [2, 171.1, 72.8, 12.5, 'cin'], [2, 206, -2.9, 12.5, 'cin'], [2, 338.3, 72.6, 12.5, 'kutuk'], [2, 361, -27.4, 12.5, 'kutuk'], [2, 262.6, 141, 12.5, 'vasak'], [2, 331.8, 154.4, 10.5, 'vasak'], [2, 493.1, 69.4, 12.5, 'orumcek'], [2, 529.2, 28.5, 12.5, 'orumcek'], [2, 379.3, 310.2, 12.5, 'sigin'], [2, 387.8, 349.4, 12.5, 'sigin'],
  [3, 65.3, -212.2, 12.5, 'engerek'], [3, 35.2, -125.1, 12.5, 'engerek'], [3, 165.1, -101.9, 12.5, 'engerek'], [3, 245.2, -154.8, 11.5, 'yelkusu'], [3, 293.5, -197.9, 12.5, 'yelkusu'], [3, 52, -289.4, 10.5, 'keler'], [3, 142.4, -261.8, 11.5, 'keler'], [3, 515.1, -270.8, 12.5, 'akrep'], [3, 491.4, -326.6, 12.5, 'akrep'], [3, 251.7, -520.3, 12.5, 'tasbebek'], [3, 253.4, -483.7, 11.5, 'tasbebek'],
  [4, -35.2, -125.1, 12.5, 'karakon'], [4, -105, -83.3, 11.5, 'karakon'], [4, -154.7, -180.9, 12.5, 'buzcuk'], [4, -165.6, -238.1, 11.5, 'buzcuk'], [4, -213.2, -219.5, 12.5, 'buzkurdu'], [4, -196.2, -185.5, 10.5, 'buzkurdu'], [4, -83.3, -385.1, 12.5, 'karparsi'], [4, -161.1, -403, 12.5, 'karparsi'], [4, -272.5, -262, 11.5, 'buzkaya'], [4, -318, -307, 12.5, 'buzkaya'], [4, -134.5, -516.8, 12.5, 'ayi'], [4, -76.2, -548.7, 12.5, 'ayi'], [4, -487.5, -245.8, 12.5, 'mamut'], [4, -520.8, -211.2, 12.5, 'mamut'],
  [5, -129.8, 66.9, 10.5, 'kormos'], [5, -149, 17.1, 10.5, 'kormos'], [5, -231.1, 57, 12.5, 'kivilcim'], [5, -288.1, 90.7, 11.5, 'kivilcim'], [5, -154.9, 135.8, 10.5, 'korteke'], [5, -202.7, 178.4, 10.5, 'korteke'], [5, -327.9, 225.6, 12.5, 'tazi'], [5, -354.3, 198.3, 12.5, 'tazi'], [5, -381.4, 21.2, 12.5, 'komur'], [5, -433.8, 60.2, 12.5, 'komur'], [5, -329.3, 76.3, 11.5, 'alev'], [5, -361.3, 58.3, 10.5, 'alev'], [5, -418.9, 380.6, 12.5, 'evren'], [5, -370.9, 389.7, 12.5, 'evren'], [5, -533.9, 114.3, 10.5, 'demirer'], [5, -521.5, 68.7, 12.5, 'demirer']
];
const OTLN = { sirtlan: _t('u69hjbz', 'Sırtlan İni'), boga: _t('a1k0qzs', 'Boğa Otlağı'), vasak: _t('3gzzjq9', 'Vaşak Koruluğu'), orumcek: _t('patk29a', 'Ağ Ana Yuvası'), keler: _t('aha0wl2', 'Keler Kumluğu'), akrep: _t('lhdjhuh', 'Akrep Çukuru'), karparsi: _t('hpxs60m', 'Pars Kayalığı'), mamut: _t('qpquqee', 'Mamut Düzlüğü'), korteke: _t('615aow8', 'Kor Teke Yaylası'), demirer: _t('xstlbsx', 'Yeraltı Karakolu'), kurt: _t('r3mnujg', 'Kurt İni'), domuz: _t('1qlhhst', 'Domuz Yatağı'), haydut: _t('imybrb9', 'Çakal Kampı'), cin: _t('57dpsks', 'Cin Açıklığı'), kutuk: _t('u55nepy', 'Kütük Korusu'), sigin: _t('4687j0h', 'Sığın Otlağı'), engerek: _t('gv0v3fv', 'Engerek Yuvası'), yelkusu: _t('wjzlqry', 'Yelkuşu Tüneği'), tasbebek: _t('uzqtdzb', 'Taşbebek Halkası'), karakon: _t('n01t1ut', 'Karakoncolos Sığınağı'), buzcuk: _t('l0td27q', 'Buzcuk Düzlüğü'), buzkurdu: _t('g8wtmvo', 'Buz Kurdu İni'), buzkaya: _t('pyiydzr', 'Buz Kaya Ocağı'), ayi: _t('2bkun39', 'Ayı İni'), kormos: _t('fivwl85', 'Körmös Eşiği'), kivilcim: _t('01ryyz6', 'Kıvılcım Ocağı'), tazi: _t('xcgvan2', 'Tazı İni'), komur: _t('3i7u4w6', 'Kömür Ocağı'), alev: _t('b6uag2q', 'Alev Çanağı'), evren: _t('j080iwg', 'Evren Yuvası') };
/* bölümler: diyar içten dışa sıradağlarla ayrılır, seviye dışa doğru artar. [bittiği uzaklık, [tür, alan sayısı, yolun hangi yanı]...] */
const OTLB = [, 
  [[250, ['kurt', 3, .1]], [428, ['sirtlan', 2, -.5], ['domuz', 2, .55]], [600, ['haydut', 2, -.45], ['boga', 2, .45]]],
  [[252, ['cin', 3, .1]], [426, ['kutuk', 2, -.5], ['vasak', 2, .5]], [600, ['orumcek', 2, -.45], ['sigin', 2, .45]]],
  [[252, ['engerek', 3, -.1]], [426, ['yelkusu', 2, .5], ['keler', 2, -.5]], [600, ['akrep', 2, .45], ['tasbebek', 2, -.45]]],
  [[198, ['karakon', 2, 0]], [326, ['buzcuk', 2, .45], ['buzkurdu', 2, -.45]], [488, ['karparsi', 2, .5], ['buzkaya', 2, -.5]], [600, ['ayi', 2, .5], ['mamut', 2, -.5]]],
  [[182, ['kormos', 2, 0]], [314, ['kivilcim', 2, -.45], ['korteke', 2, .45]], [488, ['tazi', 2, -.5], ['komur', 2, .45], ['alev', 2, 0]], [600, ['evren', 2, -.5], ['demirer', 2, .5]]]
];
/** dünyadaki bir yerin bölümü: 0 en içteki */
const bolumu = (x, z, b = biomeAt(x, z)) => { const L = OTLB[b]; if (!L) return -1; const r = Math.hypot(x, z); for (let i = 0; i < L.length; i++) if (r < L[i][0]) return i; return L.length - 1; };
const Otlak = {
  L: null, n: 8,
  /** arazi ilk kez kurulunca çağrılır */
  liste() { return this.L ||= (OTLY || this.hesap()).map((q, i) => ({ i, bi: q[0], x: q[1], z: q[2], r: q[3], k: q[4], y: 0 })); },
  /** nokta bir av alanının içinde mi; pay sınırı dışarı iter */
  ic(x, z, pay = 0) { for (const o of this.liste()) if (Math.abs(x - o.x) < o.r + pay && dist2(x, z, o.x, o.z) < o.r + pay) return o; return null; },
  /** çukur ve tümsekler alınır: alan düz, kıyısı yumuşak bir geçiş */
  duzle(H) {
    const n = W.N + 1, c = W.S / W.N, S2 = W.S / 2; for (const o of this.liste()) {
      let t = 0, m = 0; for (let i = 0; i < 24; i++) for (const q of [0, .45, .85]) { t += groundH(o.x + Math.cos(i / 24 * TAU) * o.r * q, o.z + Math.sin(i / 24 * TAU) * o.r * q); m++; } o.y = Math.max(1.8, t / m); }
    for (const o of this.liste()) { const R = o.r * 1.62, i0 = Math.floor((o.x - R + S2) / c), i1 = Math.ceil((o.x + R + S2) / c), j0 = Math.floor((o.z - R + S2) / c), j1 = Math.ceil((o.z + R + S2) / c); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * c - S2, z = j * c - S2, d = dist2(x, z, o.x, o.z); if (d >= R) continue; const k = j * n + i, q = (1 - sstep(o.r * 1.02, R, d)) * sstep(-.5, -4, DAG.B[k]) * (1 - roadAt(x, z)); H[k] = lerp(H[k], o.y + Noise.n2(x * .13, z * .13) * .16, q); } }
  },
  /** çiğnenmiş zeminin payı 0..1; w: bölge ağırlıkları */
  iz(x, z) { const o = this.ic(x, z, 3); return o ? 1 - sstep(o.r * .84, o.r + 1.4, dist2(x, z, o.x, o.z) + Noise.n2(x * .31, z * .31) * 1.5) : 0; },
  /** sınır taşları: kendi rastgelesi vardır, dünyanın kalanı değişmez. Çarpışması yoktur, kimse takılmaz */
  suz(put) {
    const T = [, ['kaya1', 'kaya2', 'kaya3'], ['kaya1', 'mantar', 'kaya3', 'mantarK'], ['kayaC1', 'kayaC2', 'kayaC3'], ['buz', 'kayaS1', 'buz', 'kayaS2'], ['kor', 'kayaE1', 'kor', 'kayaE2']], B = [0, .34, .40, .40, .42, .40];
    for (const o of this.liste()) { const r = mulberry(9100 + o.i), n = 18, a0 = r() * TAU; for (let i = 0; i < n; i++) { const a = a0 + (i + (r() - .5) * .3) / n * TAU, R = o.r + .9 + r() * .5, x = o.x + Math.cos(a) * R, z = o.z + Math.sin(a) * R, t = T[o.bi][i % T[o.bi].length], k = /mantar/.test(t) ? 1.7 : /buz|kor/.test(t) ? .62 : 1; if (i % 6 === 0) { put('balbal', x, z, .82, { a: Math.atan2(o.x - x, o.z - z) + PI, tilt: .1, nc: 1 }); continue; } put(t, x, z, B[o.bi] * k * (.8 + r() * .5), { tilt: .3, sink: .1, nc: 1 }); } }
  },
  /** sürünün yerleri: ortada en irisi, çevresinde iki halka. i: sürüdeki sıra */
  yer(o, i, r) { if (!i) return [o.x + (r() - .5) * 1.6, o.z + (r() - .5) * 1.6]; const ic = i < 4, a = ic ? i / 3 * TAU + .5 : (i - 4) / 4 * TAU + 1.1, d = o.r * (ic ? .42 : .74) + (r() - .5) * 1.2, q = a + o.i + (r() - .5) * .3; return [o.x + Math.cos(q) * d, o.z + Math.sin(q) * d]; },
  lv(o) { return gokLv(MOB[o.k].lv, .4); },
  /** kahramana göre zorluk: 0 kolay, 1 uygun, 2 zor, 3 çok zor */
  zor(o) { const d = this.lv(o) - G.S.lvl; return d < -7 ? 0 : d < 3 ? 1 : d < 7 ? 2 : 3; },
  RNK: ['#d8cdbd', '#a6f0a0', '#ffd25a', '#ff8a74'], ZOR: ['kolay', _t('2dh9oku', 'sana uygun'), 'zor', _t('7pzbn6r', 'çok zor')],
  ad(o) { return OTLN[o.k]; }, svy(o) { return _t('ezb984m', '{0}. seviye', sev(this.lv(o))); },
  /** yanındayken yerde ince bir sınır çizgisi belirir */
  halka(o) {
    const N = 120, g = this.g_ ||= (() => { const q = new THREE.BufferGeometry(), I = [], U_ = new Float32Array((N + 1) * 4); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); for (let i = 0; i <= N; i++) { U_.set([i / N * 40, 0, i / N * 40, 1], i * 4); if (i < N) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } q.setAttribute('uv', new THREE.BufferAttribute(U_, 2)); q.setIndex(I); return q; })();
    if (!this.m) { const c = document.createElement('canvas'); c.width = 64; c.height = 32; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 32); for (const [k, a] of [[0, 0], [.34, .22], [.46, 1], [.58, 1], [.7, .22], [1, 0]]) gr.addColorStop(k, `rgba(255,255,255,${a})`); x.fillStyle = gr; x.beginPath(); x.roundRect ? x.roundRect(5, 0, 46, 32, 12) : x.rect(5, 0, 46, 32); x.fill(); const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, opacity: 0, fog: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 })); this.m.renderOrder = 2; this.m.frustumCulled = false; G.scene.add(this.m); Derle.ekle(this.m); }
    const P = g.attributes.position; for (let i = 0; i <= N; i++) { const a = i / N * TAU, c = Math.cos(a), s = Math.sin(a); for (let j = 0; j < 2; j++) { const R = o.r - .1 + (j ? .55 : -.55), x = o.x + c * R, z = o.z + s * R; P.setXYZ(i * 2 + j, x, groundH(x, z) + .09, z); } } P.needsUpdate = true; this.m.material.color.set(this.RNK[this.zor(o)]); this.h = o; this.hz = this.zor(o);
  },
  adim(dt) {
    const p = G.pl; if (!p) return; const P = p.pos, kp = ADA.on || ZIN.on || KULE.on || OTG.on || Arena.on; if ((this.t = (this.t || 0) - dt) <= 0) { this.t = .2; let e = null, ed = 1e9; if (!kp && P.y - walkH(P.x, P.z) < 30) for (const o of this.liste()) { const d = dist2(P.x, P.z, o.x, o.z) - o.r; if (d < ed) { ed = d; e = o; } } this.yk = ed < 60 ? e : null; this.yd = ed; if (this.yk && ed < 34 && (this.h !== e || this.hz !== this.zor(e)) && !(this.m?.visible && this.m.material.opacity > .03)) this.halka(e); }
    if (this.m) { const o = this.h, d = o ? Math.abs(dist2(P.x, P.z, o.x, o.z) - o.r) : 99, v = !kp && this.yk === o && this.hz === this.zor(o) ? 1 - sstep(9, 26, d) : 0, M = this.m.material; M.opacity = damp(M.opacity, v * .8, 5, dt); this.m.visible = M.opacity > .015; }
  },
  /** dünyadaki tabela: alanın üstünde adı ve seviyesi */
  tabela(pr, tx, FH, F, g, P) { this.gecitYazi(pr, tx, FH, F, g, P); const o = this.yk; if (!o || this.yd < -2 || this.yd > 52 || Etk.on || G.combat > 0) return; const q = pr(o.x, o.y + 6.2, o.z); if (!q || q[1] < 136 && q[0] < 300) return; const z = this.zor(o); g.globalAlpha = clamp((52 - this.yd) / 10, 0, 1) * clamp((this.yd + 2) / 4, 0, 1); tx(this.ad(o), q[0], q[1], this.RNK[z], FH(16)); tx(this.svy(o) + ', ' + this.ZOR[z], q[0], q[1] + 17, '#f0dcc0', F(13, 700)); g.globalAlpha = 1; },
  /** bölümün yaratıkları ve seviyesi */
  bolum(b, i) { const L = OTLB[b]?.[i]; if (!L) return null; const K = L.slice(1).map(q => q[0]), S = K.map(k => sev(gokLv(MOB[k].lv, .4))); return { ad: K.map(k => MOB[k].ad).join(', '), sv: S.length > 1 && Math.min(...S) !== Math.max(...S) ? Math.min(...S) + '-' + Math.max(...S) : '' + S[0], z: this.zor({ k: K[0] }) }; },
  /** geçide yaklaşınca öte yanda ne olduğu yazar */
  gecitYazi(pr, tx, FH, F, g, P) {
    if (Etk.on || G.combat > 0 || ADA.on || ZIN.on || KULE.on || OTG.on) return; let e = null, ed = 54; for (const q of DAG.gecitler()) { const d = dist2(P.x, P.z, q.x, q.z); if (d < ed) { ed = d; e = q; } } if (!e || ed < 5) return;
    const nx = -e.dz, nz = e.dx, y = (P.x - e.x) * nx + (P.z - e.z) * nz > 0 ? -1 : 1, ox = e.x + nx * 40 * y, oz = e.z + nz * 40 * y, b = e.b > 5 ? e.e.sn.find(k => k !== biomeAt(P.x, P.z)) ?? biomeAt(ox, oz) : e.b, L = OTLB[b]; if (!L) return; const r = Math.hypot(ox, oz); let i = 0; while (i < L.length - 1 && r > L[i][0]) i++; if (e.b < 6 && i === bolumu(P.x, P.z, e.b)) return;
    const o = this.bolum(b, i), h = e.h_ ??= Math.max(groundH(e.x, e.z), 0) + 7.5, q = pr(e.x, h, e.z); if (!o || !q || q[1] < 150 || q[1] > g.canvas.height) return; g.globalAlpha = clamp((54 - ed) / 12, 0, 1) * clamp((ed - 5) / 5, 0, 1); tx(e.b > 5 ? _t('o369k9c', '{0} geçidi', BIO[b].ad) : _t('ab1nu6u', '{0}. bölüm', i + 1), q[0], q[1], '#ffe6ae', FH(16)); tx(o.ad, q[0], q[1] + 17, '#f0dcc0', F(12, 700)); tx(_t('fa5pog8', 'Lv {0}, {1}', o.sv, this.ZOR[o.z]), q[0], q[1] + 32, this.RNK[o.z], F(13, 700)); g.globalAlpha = 1;
  },
  /** haritada: rengi zorluğu söyler */
  harita(g, f, sc, big) { if (ADA.on || ZIN.on || KULE.on || OTG.on) return; const P = G.pl.pos; g.save(); if (big) { for (const o of this.liste()) { const [x, y] = f(o.x, o.z), z = this.zor(o); g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fillStyle = 'rgba(40,6,14,.62)'; g.fill(); g.lineWidth = 5; g.strokeStyle = this.RNK[z]; g.stroke(); } } else { const k = f(P.x + 1, P.z)[0] - f(P.x, P.z)[0]; for (const o of this.liste()) if (dist2(P.x, P.z, o.x, o.z) < 170) { const n = g.canvas.width / 2, x = n + (o.x - P.x) * k, y = n + (o.z - P.z) * k, r = o.r * k; if (Math.hypot(x - n, y - n) > n + r) continue; g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = 2.6; g.strokeStyle = this.RNK[this.zor(o)]; g.stroke(); } } g.restore(); },
  /** sınırın sana yakın kıyısına götürür */
  git(i) { const o = this.liste()[i], P = G.pl.pos, d = dist2(P.x, P.z, o.x, o.z) || 1, k = d < o.r ? 1 : (o.r + 1.5) / d, oto = G.auto; UI.close(); UI.auto(0); if (d < o.r) { UI.toast(_t('292qrdx', 'Zaten {0} içindesin', this.ad(o))); if (oto) UI.auto(1); G.avSec = o.k; return; } /* oto açıkken seçildiyse varınca orada avlanır */ G.way = { x: o.x + (P.x - o.x) * k, z: o.z + (P.z - o.z) * k, av: o.k, oto }; UI.toast(_t('fnk0hu1', '{0} yolundasın', this.ad(o)), 'good'); },
  /** buyruk göktaşının düşeceği yer: önerilen av alanının hemen dışı */
  tasYeri(k) { const P = G.pl.pos, o = this.liste().filter(o => o.k === k).sort((a, b) => dist2(P.x, P.z, a.x, a.z) - dist2(P.x, P.z, b.x, b.z))[0]; if (!o) return null; for (const R of [11, 15, 20, 26]) for (let i = 0; i < 18; i++) { const a = i * 2.4, x = o.x + Math.cos(a) * (o.r + R), z = o.z + Math.sin(a) * (o.r + R); if (biomeAt(x, z) === o.bi && Yol.acik(x, z) && DAG.bos(x, z, 4) && COL.free(x, z, 3) && groundH(x, z) > 1.5 && slopeAt(x, z) < .45 && roadAt(x, z) < .2 && !this.ic(x, z, 5) && !W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.3)) return { x, z, bi: o.bi, ad: this.ad(o) }; } return null; },
  /** harita sayfasındaki liste: başta önerilen alan, sonra sana uygun olanlar */
  sec() { const P = G.pl.pos, L = this.liste().map(o => ({ o, z: this.zor(o), d: Math.round(dist2(P.x, P.z, o.x, o.z)) })), q = z => z === 1 ? 0 : z === 2 ? 1 : z === 0 ? 2 : 3, on = G.avTur(); const T = new Map(); for (const e of L) e.on = e.o.k === on; L.sort((a, b) => b.on - a.on || q(a.z) - q(b.z) || MOB[b.o.k].lv - MOB[a.o.k].lv || a.d - b.d); for (const e of L) if (!T.has(e.o.k)) T.set(e.o.k, e); return [...T.values()].slice(0, 5); },
  /** dünyanın kalan yerleriyle çakışmayan, düz ve yola yakın yerler */
  hesap() {
    const out = []; for (let bi = 1; bi < 6; bi++) {
      const A = []; for (let r = 118; r < W.R - 34; r += 4) for (let a = -.6; a <= .6; a += 4 / r) { const t = BIO[bi].a + a, x = Math.cos(t) * r, z = Math.sin(t) * r; for (const R of [12.5, 11.5, 10.5]) { const p = this.puan(x, z, R, bi); if (p < 90) { A.push([x, z, R, p, r]); break; } } }
      const S = []; let r0 = 112; for (const [r1, ...K] of OTLB[bi]) { for (const [k, n, y] of K) for (let i = 0; i < n; i++) { const hr = r0 === 112 ? 128 + (i + 1) * (r1 - 150) / (n + .4) : lerp(r0 + 34, Math.min(r1, W.R - 40) - 34, (i + .5) / n), ha = BIO[bi].a + (y + (n > 2 ? (i % 2 ? .3 : -.3) : 0)) * .628, hx = Math.cos(ha) * hr, hz = Math.sin(ha) * hr, es = S.filter(q => q[5] === k); let e = null, ep = 1e9; for (const ara of [36, 30]) { for (const c of A) { if (c[4] < r0 + 6 || c[4] > r1 - 6 || bi && S.some(q => dist2(q[0], q[1], c[0], c[1]) < Math.max(ara, q[2] + c[2] + (q[5] === k ? 7 : 18)))) continue; const p = c[3] + dist2(c[0], c[1], hx, hz) * .10 + (es.length ? Math.max(0, dist2(c[0], c[1], es[0][0], es[0][1]) - 62) * .3 : 0); if (p < ep) { ep = p; e = c; } } if (e) break; } if (e) S.push([...e, k]); else console.log(_t('js942vk', 'yer yok'), bi, k, i); } r0 = r1; }
      for (const c of S) out.push([bi, +c[0].toFixed(1), +c[1].toFixed(1), c[2], c[5]]);
    } return out;
  },
  /** 0 en iyi, 99 olmaz */
  puan(x, z, R, bi) {
    const h = groundH(x, z); if (h < 1.6) return 99; let mn = h, mx = h, o = 0, yo = 99; for (let i = 0; i < 16; i++) { const c = Math.cos(i / 16 * TAU), s = Math.sin(i / 16 * TAU); for (const q of [.35, .7, 1, 1.3]) { const X = x + c * R * q, Z = z + s * R * q, y = groundH(X, Z); if (biomeAt(X, Z) !== bi || roadAt(X, Z) > .02 || !DAG.bos(X, Z, 3) || !Yol.acik(X, Z) || y < 1.2) return 99; if (q < 1.1) { mn = Math.min(mn, y); mx = Math.max(mx, y); } } o += groundH(x + c * 27, z + s * 27) / 16; for (let q = R + 3; q < 46; q += 4) if (roadAt(x + c * q, z + s * q) > .5) yo = Math.min(yo, q); }
    if (mx - mn > 3.6 || o - h > 2.6 || h - o > 2.6) return 99; if (W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.2 + R + 4) || ARENAS.some(M => dist2(x, z, M.x, M.z) < M.r * 1.5 + R + 6) || Tug.yerler().some(T => dist2(x, z, T.x, T.z) < R + 14) || KAPL.some(T => !T.ada && dist2(x, z, T.x, T.z) < R + 18) || DAG.gecitler().some(g => dist2(x, z, g.x, g.z) < R + 15)) return 99;
    for (const [X, Z, q] of [[BIO[1].x * 205 - 74, BIO[1].z * 205, 18], [BIO[5].x * 250 - 14, BIO[5].z * 250 + 14, 24], [BIO[5].x * 352 + 26, BIO[5].z * 352 + 52, 20]]) if (dist2(x, z, X, Z) < R + q) return 99;
    { const G_ = Gizli.yerler(); for (let i = 0; i < G_.length; i++) { const p = G_[i], q = GZL[i]; if (dist2(x, z, p.x, p.z) < R + q.pr + 7) return 99; if (q.tur === 'ata') { const c = Math.cos(p.a), s = Math.sin(p.a), u = clamp((x - p.x) * c + (z - p.z) * s, 0, 28); if (dist2(x, z, p.x + c * u, p.z + s * u) < R + 9) return 99; } } }
    return (mx - mn) * 5 + Math.abs(o - h) * 5 + (yo < 99 ? Math.abs(yo - 22) * .12 : 9) - (R - 10.5) * 1.5;
  }
};
