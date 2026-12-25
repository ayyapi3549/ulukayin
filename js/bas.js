'use strict';
/* ==================== BAŞ: seçilen yüz ve saç gövdeye takılır ==================== */
/* Gövde modellerinin kendi başı (yüz, saç, miğfer) baş kemiğine bağlı üçgenlerdir. Görünüş kodu olan kahramanda bunlar gizlenir,
   yerine Yuz ağı ve Sac modeli aynı iskelete takılır. Miğferi göster seçiliyse gövdenin kendi başı kalır. */
/* ---------- portre giysisi ---------- */
/* Yüz düzenlenirken savaş zırhının yerine geçen dik yakalı, işlemeli pelerin. Boyun ve omuz ölçüsünden (yuz.json, om) kurulur; kumaşı seçilen boyadadır. */
const Giy = {
  sus() {
    if (this.tx) return this.tx; const T = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f(x, w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; },
      kiv = (x, X, Y, r, a, y, w) => { x.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, R = r * (1 - u * .82), A = a + y * u * 5.4; x.lineTo(X + Math.cos(A) * R, Y + Math.sin(A) * R); } x.lineWidth = w; x.stroke(); }, yap = (x, X, Y, a, l) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .5, -l * .42, l, 0); x.quadraticCurveTo(l * .5, l * .30, 0, 0); x.fill(); x.restore(); };
    /* ip dokusu ve belli belirsiz sarmal desen */
    const desen = (x, w, h, R) => { x.lineCap = 'round'; for (const [X, Y, m] of [[.25, .25, 1], [.75, .75, -1]]) for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) { const px = (X + dx) * w, py = (Y + dy) * h; for (const q of [1, -1]) { kiv(x, px + q * w * .10, py, w * .105, q > 0 ? PI : 0, q * m, R); kiv(x, px, py + q * h * .155, w * .07, q * PI / 2, -q * m, R * .8); yap(x, px + q * w * .06, py + h * .13, q > 0 ? .7 : PI - .7, w * .11); yap(x, px + q * w * .06, py - h * .13, q > 0 ? -.7 : PI + .7, w * .11); } x.beginPath(); x.arc(px, py, w * .022, 0, 7); x.fill(); } };
    const ku = T(512, 512, (x, w, h) => { x.fillStyle = '#8f8f8f'; x.fillRect(0, 0, w, h); x.strokeStyle = x.fillStyle = '#c9c9c9'; desen(x, w, h, 7); const d = x.getImageData(0, 0, w, h), p = d.data; for (let i = 0; i < w * h; i++) { const X = i % w, Y = i / w | 0, k = ((X + Y) % 6 < 3 ? 5 : -5) + (Math.random() - .5) * 9; p[i * 4] += k; p[i * 4 + 1] += k; p[i * 4 + 2] += k; } x.putImageData(d, 0, 0); });
    const re = T(512, 512, (x, w, h) => { x.fillStyle = '#dedede'; x.fillRect(0, 0, w, h); x.strokeStyle = x.fillStyle = '#ffffff'; desen(x, w, h, 7); });
    /* altın şerit: ince kenar bordürü, arasında kıvrılan dal */
    const al = T(512, 128, (x, w, h) => { x.fillStyle = '#8c7f6e'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(0, 4, w, 13); x.fillRect(0, h - 17, w, 13); x.strokeStyle = '#f2f2f2'; x.lineCap = 'round'; for (let k = -1; k < 5; k++) { const X = k * 128 + 64, m = k & 1 ? 1 : -1; kiv(x, X, 64 + m * 4, 27, m > 0 ? -.6 : PI - .6, m, 8); yap(x, X + 34, 64 - m * 6, m * .9, 32); yap(x, X - 38, 64 + m * 12, PI - m * .6, 26); x.beginPath(); x.arc(X + 64, 64, 7, 0, 7); x.fill(); } });
    return this.tx = { ku, re, al };
  },
  /** ölçü tablosu: yumuşatılmış, kumaş gibi aşağı sarkan yarıçap */
  olcu(o) {
    if (o.R) return o.R; const { nt, ny } = o, a = new Float32Array(nt * ny); for (let t = 0; t < nt; t++) { let m = 0; for (let j = 0; j < ny; j++) { const v = o.r[t * ny + j] / 2000, y = o.h[0] + (o.h[1] - o.h[0]) * j / (ny - 1); if (y > .02) m = v; else m = Math.max(m, v); a[t * ny + j] = m; } }
    for (let n = 0; n < 7; n++) { const b = a.slice(); for (let t = 0; t < nt; t++) for (let j = 0; j < ny; j++) { const T = (q, i) => b[((q + nt) % nt) * ny + clamp(i, 0, ny - 1)]; const y = o.h[0] + (o.h[1] - o.h[0]) * j / (ny - 1); if (n > 2 && y > -.035) continue; a[t * ny + j] = T(t, j) * .4 + (T(t - 1, j) + T(t + 1, j)) * .2 + (T(t, j - 1) + T(t, j + 1)) * .1; } } return o.R = a;
  },
  /** g: cinsiyet; yer: baş ile aynı yerleşim. Dönüş: [kumaş, altın, iç yaka, taş] geometrileri */
  geo(g, yer) {
    const h = Yuz.t[g ? 'f' : 'm'].h, o = h.om, A = this.olcu(o), { nt, ny } = o, s = yer.s, hb = h.hb, NK = o.k, R = (t, y) => { const u = ((t / TAU % 1 + 1) % 1) * nt, i = u | 0, f = u - i, v = clamp((o.h[0] - y) / (o.h[0] - o.h[1]), 0, 1) * (ny - 1), j = Math.min(ny - 2, v | 0), e = v - j, q = (a, b) => A[(a % nt) * ny + b]; return (q(i, j) * (1 - e) + q(i, j + 1) * e) * (1 - f) + (q(i + 1, j) * (1 - e) + q(i + 1, j + 1) * e) * f; };
    const ys = t => { const f = Math.max(0, Math.cos(t)); return lerp(.062, .034, f * f) - .026 * Math.exp(-((((t + PI) % TAU + TAU) % TAU - PI) ** 2) / .045); }, NL = 40;
    /* her açının kesiti: yakanın ağzından omza, oradan aşağı; yaylar eşit aralıklı */
    const kesit = t => { const L = [], y0 = ys(t), Y1 = -.30; for (let i = 0; i <= 90; i++) { const y = lerp(y0, Y1, i / 90), k = sstep(.012, -.03, y), yk = sstep(-.012, y0, y); L.push([R(t, y) + lerp(.0085, .016, k) + yk * yk * .007, y]); } const D = [0]; for (let i = 1; i < L.length; i++) D.push(D[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const z = L[90]; L.push([z[0], z[1] - .5]); D.push(D[90] + .5); return { L, D, al(d) { let i = 1; while (i < D.length - 1 && D[i] < d) i++; const f = clamp((d - D[i - 1]) / (D[i] - D[i - 1] || 1), 0, 1); return [lerp(L[i - 1][0], L[i][0], f), lerp(L[i - 1][1], L[i][1], f)]; } }; };
    const K = new Map(), kes = t => { const k = Math.round(((t % TAU + TAU) % TAU) * 1e4); let q = K.get(k); if (!q) K.set(k, q = kesit(t)); return q; };
    /* yüzey noktası: açı, yaka ağzından uzaklık, yükselti */
    const nok = (t, d, e) => { const C = kes(t), p = C.al(d), q = C.al(d + .004); let nx = p[1] - q[1], ny_ = q[0] - p[0]; const l = Math.hypot(nx, ny_) || 1; nx /= l; ny_ /= l; const kv = sstep(.10, .24, d) * .0062 * (Math.sin(t * 13 + Math.sin(t * 3) * 1.6) + .5 * Math.sin(t * 23 + 1.3)) * (1 - .8 * Math.exp(-((((t + PI) % TAU + TAU) % TAU - PI) ** 2) / .10)); const r = p[0] + nx * (e + kv), y = p[1] + ny_ * (e + kv); return [Math.sin(t) * r, NK[1] + y, NK[2] + Math.cos(t) * r, y]; };
    const kur = () => ({ p: [], u: [], w: [], i: [] }), ekle = (G, q, u, v) => { G.p.push((q[0] - hb[0]) * s + yer.o[0], (q[1] - hb[1]) * s + yer.o[1], (q[2] - hb[2]) * s + yer.o[2]); G.u.push(u, v); const k = sstep(-.06, .05, q[3]); G.w.push(k * .85, 1 - k * .85); return G.p.length / 3 - 1; };
    const ag = (G, a, b, f, ters) => { const o0 = G.p.length / 3; for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) { const [q, u, v] = f(i / a, j / b); ekle(G, q, u, v); } for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const x = o0 + i * (b + 1) + j, y = x + b + 1; ters ? G.i.push(x, y, x + 1, y, y + 1, x + 1) : G.i.push(x, x + 1, y, y, x + 1, y + 1); } };
    const ku = kur(), al = kur(), ic = kur(), ta = kur(), DL = .50, on = .024;
    /* kumaş: yakanın içine kıvrılan ağızla başlar */
    ag(ku, 96, NL + 3, (a, b) => { const t = a * TAU, j = b * (NL + 3); if (j < 3) { const q = nok(t, .014 * (1 - j / 3), -.0045); return [q, a * 6, 0]; } const d = DL * ((j - 3) / NL) ** 1.25; return [nok(t, d, 0), a * 6, d * 9]; });
    /* altın: yaka ağzı, omuz çevresi ve öndeki kapanış */
    const serit = (d0, d1, e, n) => ag(al, 96, 5, (a, b) => { const t = a * TAU, k = b < .01 || b > .99 ? -.001 : e; return [nok(t, lerp(d0, d1, b), k), a * n, b]; }); serit(.0008, .0125, .0016, 12); serit(.088, .106, .0020, 22);
    ag(al, 10, 46, (a, b) => { const d = lerp(.012, DL - .02, b), x = lerp(-on / 2, on / 2, a), r = Math.max(.05, kes(0).al(d)[0]); return [nok(x / r, d, a < .01 || a > .99 ? -.001 : .0032), b * 9, a]; });
    /* iç yaka: ağızdan ince bir çizgi gibi görünen açık renk keten */
    ag(ic, 96, 4, (a, b) => { const t = a * TAU, q = nok(t, .012 * (1 - b), -.0058), k = [q[0], q[1] + b * .0095, q[2], q[3] + b * .0095]; return [k, a * 5, b * .2]; }); ag(ic, 96, 2, (a, b) => { const t = a * TAU, q = nok(t, 0, -.0058 - b * .0022); return [[q[0], q[1] + .0095 - b * .001, q[2], q[3]], a * 5, .2]; });
    /* boğazdaki taş ve altın yuvası */
    const M = nok(0, .030, .0048), N = nok(0, .034, .0048), ey = Math.atan2(N[2] - M[2], M[1] - N[1]), koy = (x, y, z) => [M[0] + x, M[1] + y * Math.cos(ey) + z * Math.sin(ey), M[2] - y * Math.sin(ey) + z * Math.cos(ey), M[3]], pr = (G, L, n, Y) => ag(G, n, L.length - 1, (a, b) => { const [r, z] = L[Math.round(b * (L.length - 1))], t = a * TAU; return [koy(Math.sin(t) * r * .78, Math.cos(t) * r * Y, z), a * 4, b]; });
    pr(al, [[.0205, -.004], [.0205, .0012], [.0188, .0034], [.0160, .0038], [.0142, .0022], [.0142, -.001]], 40, 1.22); pr(ta, [[.0146, .001], [.0140, .0034], [.0105, .0062], [.0060, .0074], [0, .0078]], 16, 1.22); for (const q of [1, -1]) { const z = nok(q * .30, .034, .004), m = koy(0, 0, 0); void z; void m; }
    return [ku, al, ic, ta].map(G => { const n = G.p.length / 3, B = new THREE.BufferGeometry(), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = yer.I[1]; si[i * 4 + 1] = yer.I[2]; sw[i * 4] = G.w[i * 2]; sw[i * 4 + 1] = G.w[i * 2 + 1]; } B.setAttribute('position', new THREE.Float32BufferAttribute(G.p, 3)); B.setAttribute('uv', new THREE.Float32BufferAttribute(G.u, 2)); B.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); B.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); B.setIndex(G.i); B.computeVertexNormals(); this.dik(B); return B; });
  },
  /** kapanan halkada ilk ve son sütunun eğimi birleşir, dikiş görünmez */
  dik(B) { const P = B.attributes.position, N = B.attributes.normal, M = new Map(); for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v * 2e4)).join(); const q = M.get(k); if (q) q.push(i); else M.set(k, [i]); } for (const L of M.values()) if (L.length > 1) { let x = 0, y = 0, z = 0; for (const i of L) { x += N.getX(i); y += N.getY(i); z += N.getZ(i); } const l = Math.hypot(x, y, z) || 1; for (const i of L) N.setXYZ(i, x / l, y / l, z / l); } },
  tak(h) {
    if (h.giy || !h.yer || !h.mesh) return; const T = this.sus(), g = h.o.body ? 1 : 0, M = (o) => new THREE.MeshStandardMaterial(o), c = new THREE.Color(DYE[h.o.dye | 0] || DYE[3]), H = {}; c.getHSL(H); c.setHSL(H.h, clamp(H.s * 1.05, 0, .62), clamp(H.l * .62, .10, .26));
    const mt = [M({ color: c, map: T.re, bumpMap: T.ku, bumpScale: 1.1, roughness: .66, metalness: .08, envMapIntensity: .75, side: THREE.DoubleSide }), M({ color: '#e0ad55', bumpMap: T.al, bumpScale: 2.2, map: T.al, roughness: .30, metalness: 1, envMapIntensity: 1.5 }), M({ color: '#e9dfcc', bumpMap: T.ku, bumpScale: .5, roughness: .85, envMapIntensity: .6, side: THREE.DoubleSide }), M({ color: this.TAS[h.o.cls] || '#c8213c', roughness: .06, metalness: .25, envMapIntensity: 2.4, emissive: this.TAS[h.o.cls] || '#c8213c', emissiveIntensity: .22, flatShading: true })];
    h.giy = this.geo(g, h.yer).map((G, i) => { const m = new THREE.SkinnedMesh(G, mt[i]); m.bind(h.mesh.skeleton, new THREE.Matrix4()); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = i === 0; m.layers.set(5); h.mesh.add(m); return m; });
  },
  TAS: { alp: '#c0162e', yayci: '#12935a', kam: '#1b74d8', boru: '#5fc8e8' },
  cikar(h) { if (!h.giy) return; for (const m of h.giy) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } h.giy = null; }
};
/* gövde: burun ucunun z yeri (mm); y: baş kemiğinden yukarı kayma (mm, yoksa 88) */
const BSZ = {yayci_f:92,alp:95,alp2:120,alp2_f:105,alp3:70,alp3_f:103,alp4:84,alp4_f:119,alp5:127,alp5_f:129,alp_f:95,altay:116,altay_f:144,ayhan:60,ayhan_f:77,boru:51,boru2:57,boru2_f:131,boru3:76,boru3_f:122,boru4:79,boru4_f:103,boru5:83,boru5_f:123,boru_f:95,bozkurt:58,bozkurt_f:100,buz:115,buz_f:98,ejder:79,gece:60,gece_f:136,gm:105,gm_f:261,gok:71,gok_f:72,kam:143,kam2:91,kam2_f:119,kam3:82,kam3_f:121,kam4:43,kam4_f:80,kam5:155,kam5_f:87,kam_f:112,kizil:79,kizil_f:128,nardugan:72,nardugan_f:90,nevruz:98,nevruz_f:46,simurg:77,simurg_f:121,yagmur:40,yagmur_f:50,yayci:73,yayci2:91,yayci2_f:125,yayci3:110,yayci3_f:89,yayci4:99,yayci4_f:105,yayci5:63,yayci5_f:119}, BSY = { boru: 70, altay: 76, bozkurt: 74, ejder: 80 }, BSK = new Set(['buz', 'ejder', 'gece', 'buz_f', 'gece_f']);
const Bas = {
  g0: {}, rt: new Map(),
  /** seçilen boyanın dokusu; aynı görünüş paylaşılır */
  doku(k, y, g, S) { let q = this.rt.get(k); if (!q) { q = { n: 0, t: Yuz.boya(y, g, null, S) }; this.rt.set(k, q); } q.n++; q.b = 0; if (this.rt.size > 8) for (const [a, x] of this.rt) if (!x.n && x !== q) { x.t.dispose(); this.rt.delete(a); break; } return q; },
  /** gövdenin kendi başı mı görünür: kostümde varsayılan evet (S.kb 0 ise kendi yüzü), zırhta yalnız istenirse (S.hm 1); Bahar Hanı’nın çiçek tacı kendi yüzüne takılır */
  mig: (cos, S = G.S) => cos === 'nevruz' ? false : cos && TRG_[cos] ? S.kb !== 0 : S.hm === 1,
  /** denenen giysiye göre baş seçimi */
  uy(l) { if (this.mig(l.cos)) l.mig = 1; else delete l.mig; return l; },
  /** h: Human; o.yz görünüş kodu. Yüz ve saç inene dek gövdenin kendi başı durur */
  tak(h) {
    const o = h.o, nm = h.name.slice(3); if (!o.yz || o.npc || o.mig || !(nm in BSZ)) return; if (!Yuz.t || !Sac.t) { Promise.all([Yuz.load(), Sac.load()]).then(([a, b]) => { if (a && !h.gone && h.mesh) this.tak(h); }); return; }
    const g = o.body ? 1 : 0, y = Yuz.oku(o.yz, g); if (!y) return; if (y.sm && !Sac.dok(y.sm)) { Sac.ac(y.sm).then(t => { if (t && !h.gone && h.mesh) this.tak(h); }); return; } this.ayir(h); const J = h.jI, B = h.J, hb = B[J.head][2], s = g ? 1.10 : 1.15, bz = BSZ[nm] / 1000 - .129 * s, by = hb[1] + (BSY[nm] ?? 88) / 1000, sk = h.mesh.skeleton, U_ = () => ({ uFlash: h.u.uFlash, uDis: h.u.uDis, uTint: h.u.uTint, uFC: h.u.uFC });
    h.govG ||= h.geos; const bz_ = this.yok(h.tp, h.govG, h.name + (o.helm ?? ''), nm);
    const yer = h.yer = { o: [0, by, bz], s, I: [J.head, J.neck, J.chest], S: [J.head, J.neck, J.chest, J.chest] }, q = h.bsQ = this.doku(this.ak(o.yz, g), y, g, this.S(o)), kur = (G, mt, tur, ince) => { const m = new THREE.SkinnedMesh(G[0], mt); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = !ince; m.receiveShadow = true; m.bg = G; m.tur = tur; m.ince = ince; if (ince) m.renderOrder = ince; this.ayr(m, h.sacL ?? h.lod); h.mesh.add(m); Derle.ekle(m); return m; }, ym = yuzMat(q.t, U_()); ym.envMapIntensity = .8;
    { const c = Yuz.renk(SACR, y.s1); ym.userData.uni.uDr.value.set(...(y.sm ? [c.r * .5, c.g * .5, c.b * .5, .97] : [c.r, c.g, c.b, .34])); } { const G = Yuz.geo(y, g, yer); h.yb = [kur(G, ym, 'yuz'), kur([G[0].kirp], kirpMat(q.t, U_()), 'kirp', 1)]; } if (y.sm) { const G = Sac.geo(y, g, yer); if (G) for (const e of [0, 2]) { const sm = Sac.renk(Sac.mat(U_(), y.sm, e), y); sm.envMapIntensity = .8; h.yb.push(kur(G, sm, 'sac', e)); } } if (h.u.uTen) { h.u.uTen.value.copy(Yuz.renk(TEN, y.tn)); h.u.uTk.value = 1; h.u.uSr.value.copy(Yuz.renk(SACR, y.s2 ? y.s2 - 1 : y.s1)); }
    const L = h.yb, gec = () => { if (h.yb !== L || L.some(m => !m.layers.mask)) return; this.at(h.ybE); h.ybE = null; h.geos = bz_; h.mesh.geometry = bz_[Math.min(h.lod, bz_.length - 1)]; }; for (const m of L) m.onac = gec; gec();
  },
  /** yeni baş çizilmeye hazır olana dek eskisi ekranda kalır, kahraman bir an bile başsız görünmez */
  ayir(h) { const L = h.yb; if (!L) return; const E = { L, q: h.bsQ }; h.yb = h.bsQ = null; if (h.ybE || L.some(m => !m.layers.mask)) this.at(E); else h.ybE = E; },
  at(E) { if (!E) return; for (const m of E.L) { m.removeFromParent(); m.bg.forEach(g => g.dispose()); m.material.dispose(); } if (E.q) E.q.n--; },
  /** simge ve vitrin ışığı güçlüdür: ten ve saç biraz kısılır */
  kis(h, k = .80, e = .42) { if (h.yb) for (const m of h.yb) { const s = m.tur === 'sac'; m.material.color.setScalar(s ? .92 : k); m.material.envMapIntensity = s ? e + .15 : e; } },
  /** uzakta başın ayrıntısı seçilmez: kaba dizin, gölgesiz çizim */
  ayr(m, l) { if (m.ince) { m.visible = !(l > 0); return; } const G = m.bg; if (l > 1) { const k = l > 2 ? 3 : 2; if (!G[k]) { for (let i = 2; i < k; i++) G[i] ||= paylas(G[1], seyrelt(G[1], .026)); G[k] ||= paylas(G[1], seyrelt(G[1], k > 2 ? .055 : .026)); } m.geometry = G[k]; } else m.geometry = G[l > 0 ? 1 : 0]; m.castShadow = !(l > 1); },
  /** boya anahtarı: kaydırıcılar dokuyu değiştirmez */
  S: o => !G.started || UI.cur || o.yz === G.S?.yz ? 1024 : 512, ak(k, g) { return g + k.slice(YKAY.length) + this.S({ yz: k }); },
  /** düzenlerken: yalnız boya değiştiyse ağ yeniden kurulmaz, aynı dokuya çizilir */
  guncel(h, kod) {
    const e = h.o.yz && Yuz.oku(h.o.yz, h.o.body), y = Yuz.oku(kod, h.o.body); if (!y) return; const g = h.o.body ? 1 : 0; h.o.yz = kod; if (!h.ready || !Yuz.t) return; if (!h.yb || !e) { this.tak(h); return; } const ag = e.sm !== y.sm || YKAY.some(k => e['_' + k] !== y['_' + k]), k = this.ak(kod, g), q = h.bsQ;
    if (!this.rt.has(k) && q.n === 1) { for (const [a, x] of this.rt) if (x === q) this.rt.delete(a); Yuz.boya(y, g, q.t); this.rt.set(k, q); } if (ag) { this.tak(h); return; }
    if (this.rt.get(k) !== q) { this.tak(h); return; } const c = Yuz.renk(SACR, y.s1); h.yb[0].material.userData.uni.uDr.value.set(...(y.sm ? [c.r * .5, c.g * .5, c.b * .5, .97] : [c.r, c.g, c.b, .34])); for (const m of h.yb) if (m.tur === 'sac') Sac.renk(m.material, y); if (h.u.uTen) { h.u.uTen.value.copy(Yuz.renk(TEN, y.tn)); h.u.uSr.value.copy(Yuz.renk(SACR, y.s2 ? y.s2 - 1 : y.s1)); }
  },
  cikar(h) { this.at(h.ybE); if (h.yb) this.at({ L: h.yb, q: h.bsQ }); h.yb = h.ybE = h.bsQ = null; },
  /** gövdenin başsız geometrileri (dizinler süzülür, köşeler ortaktır) */
  yok(t, gs, key, nm, o = {}) { const yr = /^boru/.test(nm) ? .0125 : .021 /* kürk yaka başa yakın durur */, bz = (BSZ[nm] ?? 100) / 1000 - .175;
    if (this.g0[key]) return this.g0[key]; const hi = t.h.bones.findIndex(b => b[0] === 'head'), ni = t.h.bones.findIndex(b => b[0] === 'neck'), h1 = t.h.bones.findIndex(b => b[0] === 'h1'), h2 = t.h.bones.findIndex(b => b[0] === 'h2'), hb = t.h.bones[hi][2], es = o.e ?? .5, S = t.s;
    let KP = null; return this.g0[key] = gs.map((g, gi) => { const A = g.attributes, n = A.position.count, si = A.skinIndex, sw = A.skinWeight, k = new Uint8Array(n); for (let i = 0; i < n; i++) { let w = 0; for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c); if (j === hi || j === h1 || j === h2) w += sw.getComponent(i, c); else if (j === ni) w += sw.getComponent(i, c) * (o.n ?? .5); } const y = A.position.getY(i) * S, x = A.position.getX(i) * S, z = A.position.getZ(i) * S - bz; k[i] = w > es && y > hb[1] - (o.a ?? .06) || !BSK.has(nm) && y > hb[1] + .02 && x * x + z * z < yr ? 1 : 0; }
      const x = g.index.array, L = []; for (let i = 0; i < x.length; i += 3) if (k[x[i]] + k[x[i + 1]] + k[x[i + 2]] < 2) L.push(x[i], x[i + 1], x[i + 2]); if (!BSK.has(nm)) { const no = this.ada(A, S, L, hb[1]); if (!gi) KP = this.yumus(A, S, x, L, no, hb[1]); } const G = new THREE.BufferGeometry(); for (const q in A) G.setAttribute(q, q === 'position' && KP || A[q]); G.setIndex(new THREE.BufferAttribute(new x.constructor(L), 1)); G.boundingSphere = g.boundingSphere; G.boundingBox = g.boundingBox; return G; });
  },
  /** başla birlikte asılı kalan küçük adaları (tüy, küpe, tel) atar: omza değmeyen, bütünüyle boynun üstündeki parçalar */
  ada(A, S, L, y0) {
    const P = A.position, M = new Map(), id = new Int32Array(P.count).fill(-1), U = [], kok = a => { while (U[a] !== a) a = U[a] = U[U[a]]; return a; }, no = i => { if (id[i] >= 0) return id[i]; const k = Math.round(P.getX(i) * S * 400) + ',' + Math.round(P.getY(i) * S * 400) + ',' + Math.round(P.getZ(i) * S * 400); let n = M.get(k); if (n === undefined) { n = U.length; U.push(n); M.set(k, n); } return id[i] = n; };
    for (let i = 0; i < L.length; i += 3) { const a = kok(no(L[i])), b = kok(no(L[i + 1])), c = kok(no(L[i + 2])); U[b] = a; U[kok(c)] = a; } const Y = new Map(); for (const i of new Set(L)) { const r = kok(id[i]), y = P.getY(i) * S; if (y < (Y.get(r) ?? 9)) Y.set(r, y); }
    let n = 0; for (let i = 0; i < L.length; i += 3) if (Y.get(kok(id[L[i]])) < y0 - .035) { L[n++] = L[i]; L[n++] = L[i + 1]; L[n++] = L[i + 2]; } L.length = n;
    /* yakada tek başına sivrilen üçgenler: iki kenarı da boşta olan dişler kırpılır */
    for (let t = 0; t < 4; t++) { const K = new Map(), kn = (a, b) => a < b ? a * 65536 + b : b * 65536 + a; for (let i = 0; i < L.length; i += 3) for (let c = 0; c < 3; c++) { const k = kn(id[L[i + c]], id[L[i + (c + 1) % 3]]); K.set(k, (K.get(k) || 0) + 1); } n = 0;
      for (let i = 0; i < L.length; i += 3) { let b = 0, y = 9; for (let c = 0; c < 3; c++) { if (K.get(kn(id[L[i + c]], id[L[i + (c + 1) % 3]])) < 2) b++; y = Math.min(y, P.getY(L[i + c]) * S); } if (b > 1 && y > y0 - .15) continue; L[n++] = L[i]; L[n++] = L[i + 1]; L[n++] = L[i + 2]; } if (n === L.length) break; L.length = n; }
    return no;
  },
  /** kesim çizgisi üçgen üçgen tırtıklıdır: sınır noktaları komşularının ortasına çekilir, yaka düzgün biter. Dönüş: yeni konumlar */
  yumus(A, S, x, L, no, y0) {
    const P = A.position, n0 = new Map(), n1 = new Map(), art = (m, k) => m.set(k, (m.get(k) || 0) + 1), E = new Map(), kn = (a, b) => a < b ? a * 65536 + b : b * 65536 + a, W = new Map(); for (let i = 0; i < x.length; i++) if (P.getY(x[i]) * S > y0 - .2) art(n0, no(x[i])); for (let i = 0; i < L.length; i += 3) { const T = [no(L[i]), no(L[i + 1]), no(L[i + 2])]; for (let c = 0; c < 3; c++) { art(n1, T[c]); art(E, kn(T[c], T[(c + 1) % 3])); } }
    const C = new Map(); for (let i = 0; i < L.length; i++) { const k = no(L[i]); if (n1.get(k) < (n0.get(k) || 0) && !W.has(k)) { W.set(k, []); C.set(k, [P.getX(L[i]), P.getY(L[i]), P.getZ(L[i])]); } } if (W.size < 6) return null;
    for (const [k, v] of E) if (v < 2) { const a = Math.floor(k / 65536), b = k % 65536; if (W.has(a) && W.has(b)) { W.get(a).push(b); W.get(b).push(a); } }
    for (let t = 0; t < 14; t++) { const Q = new Map(); for (const [k, N] of W) if (N.length > 1) { const c = C.get(k), m = [0, 0, 0]; for (const j of N) { const q = C.get(j); for (let e = 0; e < 3; e++) m[e] += q[e] / N.length; } Q.set(k, c.map((v, e) => v * .45 + m[e] * .55)); } for (const [k, v] of Q) C.set(k, v); }
    const d = P.data, a = d.array.slice(), st = d.stride, of = P.offset, gor = new Set(); for (const i of L) { if (gor.has(i)) continue; gor.add(i); const c = C.get(no(i)); if (c) for (let e = 0; e < 3; e++) a[i * st + of + e] = clamp(Math.round(c[e] * 32767), -32767, 32767); }
    return new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a, st), 3, of, P.normalized);
  }
};
{
  const f0 = Human.prototype.fit, l0 = Human.prototype.setLod, d0 = Human.prototype.dispose;
  Human.prototype.fit = function (t) { f0.call(this, t); if (this.o.yz) Bas.tak(this); };
  /* en ince saç yalnız kendi kahramanında (ve fotoğrafta): kalabalıkta telefon yorulmaz */
  Human.prototype.setLod = function (l) { l0.call(this, l); const b = l < 1 && G.started && this !== G.pl?.body && !Foto.on ? 1 : l; if (b !== (this.sacL ?? 0)) { this.sacL = b; for (const L of [this.yb, this.ybE?.L]) L?.forEach(m => Bas.ayr(m, b)); } };
  Human.prototype.dispose = function () { Giy.cikar(this); Bas.cikar(this); d0.call(this); };
}
