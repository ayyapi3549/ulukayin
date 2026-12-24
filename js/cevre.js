'use strict';
/* ==================== ÇEVRE MODELLERİ ====================
   Otağ, çadır, göktaşı, yazıt, sandık, sancak, köprü ve balbal: hepsi tek dosyada, tek dokuda. Boyları 1 birimdir. */
const Cvr = {
  t: null, g: {},
  async load(low) {
    const [j, tx] = await Promise.all([fetch('assets/cevre.json').then(r => { if (!r.ok) throw Error('cevre ' + r.status); return r.json(); }), dokuAc('assets/cevre.webp', low ? 1024 : 2048, { an: low ? 1 : 4, etc: 1 })]); this.b = await acVeri(j); this.t = j.m; this.tx = tx;
  },
  /** ayrıntı basamakları: yakın, orta, uzak */
  lod(n) {
    if (this.g[n]) return this.g[n]; const h = this.t[n], b = h.b_ || this.b, N = h.n, V = new Int16Array(b, h.p, N * 3), Q = new Int8Array(b, h.q, N * 3), P = new Float32Array(N * 3), S = h.s / 32767; for (let i = 0; i < N * 3; i++) P[i] = V[i] * S;
    const A = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(Q.slice(), 3, true), uv: new THREE.BufferAttribute(new Uint16Array(b, h.u, N * 2).slice(), 2, true), kd: new THREE.BufferAttribute(new Uint8Array(b, h.k, N).slice(), 1) }, bb = new THREE.Box3(V3(...h.bb.slice(0, 3)), V3(...h.bb.slice(3))), sp = bb.getBoundingSphere(new THREE.Sphere());
    return this.g[n] = h.x.map(([o, c]) => { const g = new THREE.BufferGeometry(); for (const k in A) g.setAttribute(k, A[k]); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, o, c).slice(), 1)); g.boundingBox = bb; g.boundingSphere = sp; return g; });
  },
  yeniMat(gem = .03) { return charMat(this.tx, 1, { mt: 1, tr: 1, bmp: .05, gem }); },
  get mat() { return this.m_ ||= this.yeniMat(); },
  /** sahneye koyar: o {p, a, s, d: uzaklık basamakları, far} */
  koy(sc, n, o) {
    const L = this.lod(n), m = new THREE.Mesh(L[0], o.mat || this.mat); m.position.set(...o.p); if (o.r) m.rotation.set(...o.r); else m.rotation.y = o.a || 0; o.sv ? m.scale.set(...o.sv) : m.scale.setScalar(o.s || 1); m.castShadow = o.gol !== 0; m.receiveShadow = true; m.updateMatrix(); m.matrixAutoUpdate = false; if (m.castShadow) golgeAg(m, () => L[Math.min(1, L.length - 1)].index); sc.add(m);
    if (o.lod !== 0) { m.updateWorldMatrix(true, false); const c = V3(0, .5, 0).applyMatrix4(m.matrixWorld), r = L[0].boundingSphere.radius * (o.sv ? Math.max(...o.sv) : o.s || 1), d = o.d || [Math.max(r * 6, 13), Math.max(r * 17, 40)]; /* küçük eşya da on üç metreye dek tam ayrıntılı */ World.lodlar.push({ m, c, r, g: L, d: d.slice(0, L.length - 1), far: 1e9, yer: 1 }); } return m;
  },
  /** çadır damı: ortadan kenara yükseklik */
  dam(n, x, y, z, s) { const p = this.t[n].pr, R = Math.hypot(this.t[n].bb[3], 0) * s, K = p.length; return { h: (a, c) => { const d = dist2(a, c, x, z) / R * K; if (d >= K - 1.2) return -99; const i = Math.floor(d); return y + s * Math.min(.9, lerp(p[i], p[Math.min(K - 1, i + 1)], d - i)); } }; },
  /** köprü: boyuna kemer, yanları boş */
  kemer(x, y, z, a, s) { const h = this.t.kopru, p = h.pr, L = h.bb[3] * s, E = h.bb[5] * s * .72, c = Math.cos(a), q = Math.sin(a), K = p.length - 1; return { h: (X, Z) => { const dx = X - x, dz = Z - z, u = dx * c - dz * q, v = dx * q + dz * c; if (Math.abs(u) > L || Math.abs(v) > E) return -99; const t = (u / L + 1) / 2 * K, i = Math.min(K - 1, Math.floor(t)); return y + s * lerp(p[i], p[i + 1], t - i); } }; }
};
/** örs: yandan görünüşü çekilir, kenarları pahlanır. Kütüğün üstünde durur, burnu +x yönündedir */
function orsKur(b, M, o = {}) {
  const s = new THREE.Shape(); s.moveTo(-.46, 0); s.lineTo(.46, 0); s.quadraticCurveTo(.44, .13, .26, .16); s.quadraticCurveTo(.17, .20, .19, .30); s.quadraticCurveTo(.24, .37, .46, .40); s.quadraticCurveTo(.80, .43, 1.10, .575); s.quadraticCurveTo(.86, .585, .60, .585); s.lineTo(.60, .62); s.lineTo(-.62, .62); s.lineTo(-.66, .47); s.quadraticCurveTo(-.34, .42, -.22, .32); s.quadraticCurveTo(-.17, .22, -.26, .16); s.quadraticCurveTo(-.44, .13, -.46, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: .30, bevelEnabled: true, bevelThickness: .055, bevelSize: .035, bevelSegments: 3, curveSegments: 9 }); g.translate(0, 0, -.15); { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), k = sstep(.60, 1.14, x), u = sstep(.10, .0, y); P.setZ(i, P.getZ(i) * (1 - .86 * k) * (1 + .34 * u)); P.setY(i, y + (k > 0 ? (.585 - y) * .15 * k : 0)); } g.computeVertexNormals(); }
  const y = o.y ?? .62; b.add(lathe([[0, 0], [.60, 0], [.58, .10], [.53, .30], [.55, y - .06], [.52, y], [0, y]], 18), { m: M, c: K(.95, .72, .5), c2: K(1.15, .9, .66), nz: .035, nf: 3, tx: [LAY.kabuk, 0, .8] }); for (const h of [.14, y - .12]) b.add(torus(.045, 26), { m: M, p: [0, h, 0], r: [PI / 2, 0, 0], s: h < .3 ? .585 : .56, c: '#3a3f47', c2: '#8a929c' }); b.add(g, { m: M, p: [0, y, 0], s: o.s || 1, c: '#2e333b', c2: '#aab3bf', nz: .012, nf: 9, ...(o.k || {}) });
}
/** demircinin elindeki çekiç */
function cekicTak(h) {
  const b = new GB(), wd = [LAY.ahsap, 0, .4]; b.add(cyl(.9, 1, 9), { p: [0, .16, 0], s: [.021, .62, .021], c: K(.75, .5, .34), tx: wd }); b.add(torus(.3, 10), { p: [0, -.10, 0], r: [PI / 2, 0, 0], s: .024, c: '#3a2a20' }); const s = new THREE.Shape(); s.moveTo(-.075, -.085); s.lineTo(.075, -.085); s.lineTo(.085, 0); s.lineTo(.075, .085); s.lineTo(-.075, .085); s.lineTo(-.085, 0); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: .24, bevelEnabled: true, bevelThickness: .02, bevelSize: .012, bevelSegments: 2 }); g.translate(0, .47, -.12); b.add(g, { c: '#3c424b', c2: '#b4bcc6' }); for (const z of [-.115, .115]) b.add(torus(.12, 4), { p: [0, .47, z], r: [0, 0, PI / 4], s: .105, c: '#e3b04b', e: .1 });
  const m = new THREE.Mesh(b.build(), World.pm); m.castShadow = true; m.rotation.set(PI / 2, 0, 0); h.hands.R.add(m); return m;
}
