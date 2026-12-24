'use strict';
/* ==================== YABAN HAYATI ==================== */
/* Bozkırda koyun, keçi ve çoban köpeği; ormanda ceylan, tilki, tavşan; vadide deve; buzda yak. Gökte turna katarı, kartal ve karga,
   kütüklerde baykuş, gölde sıçrayan balık. Hiçbiri av değildir: yaklaşınca kaçar ya da kenara çekilirler. */
const YBK = { /* kaçma uzaklığı, kaçış ve yürüyüş hızı, boy payı */
  koyun: { u: 3.2, k: 5.2, y: .9, o: .82 }, keci: { u: 3.6, k: 6.2, y: 1, o: .74 }, ceylan: { u: 15, k: 11.5, y: 1.2, o: .72 }, tilki: { u: 10, k: 9, y: 1.5, o: .4 }, tavsan: { u: 7, k: 7.5, y: 1.4, o: .5 },
  deve: { u: 2.8, k: 4.6, y: 1, o: .5 }, yak: { u: 3, k: 4.8, y: .8, o: .84 }, coban: { u: 0, k: 7.5, y: 1.7, o: 0 }
}, YBS = [ /* bölge, kaç sürü, sürüdekiler */
  [1, 3, 'koyun koyun koyun koyun koyun koyun keci keci coban'], [1, 2, 'ceylan ceylan ceylan ceylan ceylan'], [1, 1, 'keci keci keci keci keci coban'], [1, 2, 'tavsan tavsan tavsan'],
  [2, 3, 'ceylan ceylan ceylan ceylan'], [2, 2, 'tilki tilki'], [2, 3, 'tavsan tavsan tavsan tavsan'], [3, 3, 'deve deve deve deve'], [3, 2, 'keci keci keci keci'], [3, 1, 'tilki tilki'], [4, 3, 'yak yak yak yak yak'], [4, 2, 'tavsan tavsan tavsan'], [4, 1, 'tilki tilki']
];
const _yk1 = new THREE.Matrix4(), _yk2 = new THREE.Euler(0, 0, 0, 'YXZ'), _yk3 = new THREE.Quaternion(), _yk4 = V3(), _yk5 = V3();
const Yaban = {
  L: null, A: [], K: {}, t: 0, bk: 0, bz: 5,
  /** sürü yerleri dünyaya göre hep aynıdır */
  yerler() {
    const L = this.L = []; let no = 0; for (const [b, n, s] of YBS) for (let i = 0; i < n; i++) { no++; for (let j = 0; j < 70; j++) { const p = hash2(no * 61 + j, 7), q = hash2(no * 61 + j, 23), a = BIO[b].a + (p - .5) * 1.1, r = 120 + q * (W.R - 175), x = Math.cos(a) * r, z = Math.sin(a) * r; if (!this.iyi(x, z, b) || L.some(o => dist2(o.x, o.z, x, z) < 62)) continue; L.push({ no, b, x, z, s: s.split(' ') }); break; } }
  },
  iyi(x, z, b) { const r = Math.hypot(x, z); if (r < 108 || r > W.R - 30 || roadAt(x, z) > .1 || biomeAt(x, z) !== b || !COL.free(x, z, 2.4) || Otlak.ic(x, z, 8) || !DAG.bos(x, z, 3)) return 0; for (const L of W.lakes) if (dist2(x, z, L.x, L.z) < L.r * 1.35) return 0; for (const a of ARENAS) if (dist2(x, z, a.x, a.z) < a.r + 10) return 0; const h = groundH(x, z); for (const [u, v] of [[7, 0], [-7, 0], [0, 7], [0, -7]]) if (Math.abs(groundH(x + u, z + v) - h) > 2.6) return 0; return 1; },
  gecer(x, z) { const r = Math.hypot(x, z); return r > 84 && r < W.R - 20 && slopeAt(x, z) < .6 && DAG.bos(x, z, .5) && !W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.05); },
  kur(o) {
    const n = Rn.qi === 0 ? Math.ceil(o.s.length * .55) : o.s.length, S = Rn.qi === 0 && o.s.includes('coban') ? [...o.s.slice(0, n - 1), 'coban'] : o.s.slice(0, n), g = { o, kx: 0, kz: 0, urk: 0, L: [] };
    S.forEach((k, i) => {
      const a = i / S.length * TAU + o.no, r = 2.2 + hash2(o.no, i) * 4, x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r, h = { k, i, Y: YBK[k], ry: hash2(o.no, i + 40) * TAU, v: 0, yr: 0, zp: 0, s: .9 + hash2(o.no * 3, i) * .2 };
      if (k === 'tavsan') { h.kk = new THREE.Group(); Yapi.ince('hayvan_tavsan', () => { const m = new THREE.Mesh(Cvr.lod('hayvan_tavsan')[1], Yapi.mat('hayvan_tavsan')); m.castShadow = true; m.scale.setScalar(.56 * h.s); h.m = m; h.kk.add(m); Derle.ekle(m); }); } else { h.b = new Beast('hy_' + k, h.s); h.kk = h.b.root; }
      h.pos = h.kk.position; h.pos.set(x, walkH(x, z), z); G.scene.add(h.kk); g.L.push(h);
    }); this.A.push(g);
  },
  sil(g) { for (const h of g.L) h.b ? h.b.dispose() : h.kk.removeFromParent(); this.A.splice(this.A.indexOf(g), 1); },
  suru(g, dt, P, hz) {
    const o = g.o, t = G.now, cx = o.x + g.kx, cz = o.z + g.kz, kf = g.kf = (g.kf || 0) + 1; g.urk = Math.max(0, g.urk - dt); if (!g.urk) { const q = Math.exp(-dt * .05); g.kx *= q; g.kz *= q; }
    for (const h of g.L) {
      const Q = h.pos, Y = h.Y, u = Math.floor(t / (17 + h.i % 4 * 3) + h.i * .41), a = hash2(o.no * 13 + h.i, u) * TAU, r = 2 + hash2(o.no * 17 + h.i, u) * (h.k === 'coban' ? 8 : 5.5); let tx = cx + Math.cos(a) * r, tz = cz + Math.sin(a) * r; const pd = dist2(P.x, P.z, Q.x, Q.z);
      if (h.k === 'coban') { const d = dist2(P.x, P.z, cx, cz); h.kv = d < 20; if (h.kv) { const q = Math.min(d * .55, 6.5) / Math.max(d, .1); tx = cx + (P.x - cx) * q; tz = cz + (P.z - cz) * q; if (h.v < .3 && (h.hv = (h.hv ?? 1) - dt) < 0 && Snd.c?.state === 'running' && Snd.on) { h.hv = 3.5 + rnd() * 6; const T = Snd.c.currentTime; for (const e of [0, .2]) Snd.tone(420, 190, T + e, .11, .05 * clamp(1 - pd / 24, 0, 1), { ty: 'sawtooth' }); } } }
      const dx = tx - Q.x, dz = tz - Q.z, d = Math.hypot(dx, dz); if (h.yr ? d < .8 : d > 2.6) h.yr = d > 2.6 ? 1 : 0; let v = g.urk > 0 && Y.u && d > 3 ? Y.k * (.92 + h.i * .03) : d > 16 ? Y.k * .75 : h.yr ? (h.kv ? 3.6 : Y.y) : 0, ya = Math.atan2(dx, dz); if (h.kv && !h.yr) ya = Math.atan2(P.x - Q.x, P.z - Q.z);
      if (Y.u && pd < Y.u * (hz > 7 ? 1.7 : hz < 3 ? .75 : 1) && !g.urk) { const w = Math.atan2(Q.z - P.z, Q.x - P.x); let ok = 0; if (Y.u > 5) for (let j = 0; j < 9 && !ok; j++) { const q = w + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * .42, R = 24 + Y.u, X = Q.x + Math.cos(q) * R, Z = Q.z + Math.sin(q) * R; if (this.gecer(X, Z) && this.gecer((X + Q.x) / 2, (Z + Q.z) / 2)) { g.kx = X - o.x; g.kz = Z - o.z; g.urk = 4.2; ok = 1; } } if (!ok) { ya = Math.atan2(Q.x - P.x, Q.z - P.z); v = Math.max(v, Y.y * 2.2); } }
      h.v = damp(h.v, v, v > h.v ? 3 : 4, dt); if (h.v > .12) { h.ry = angDamp(h.ry, ya, h.v > 4 ? 4 : 2.6, dt); const x = Q.x, z = Q.z; if (h.m === undefined || h.zp > 0 || h.k !== 'tavsan') { Q.x += Math.sin(h.ry) * h.v * dt; Q.z += Math.cos(h.ry) * h.v * dt; } COL.resolve(Q, .45); if (!this.gecer(Q.x, Q.z)) { Q.x = x; Q.z = z; h.ry += dt * 2.4; } } else if (h.kv) h.ry = angDamp(h.ry, ya, 3, dt);
      const y = walkH(Q.x, Q.z), dk = Rn.cam.position.distanceTo(Q); h.ty = h.ty === undefined || Math.abs(h.ty - y) > 2.5 ? y : damp(h.ty, y, 14, dt); Q.y = h.ty; h.kk.visible = dk < 125; if (!h.kk.visible) continue; h.kk.rotation.y = h.ry;
      if (h.b) { h.b.setLod(lodSec(dk, h.b.h || 1)); const od = dk > 55 ? 3 : dk > 32 ? 2 : 1; if ((kf + h.i) % od === 0) h.b.update(dt * od, { mv: h.v / 4.5, otla: h.v < .25 && Y.o > 0 && hash2(o.no * 7 + h.i, Math.floor(t / 9 + h.i * .6)) < Y.o }); } else if (h.m) this.zipla(h, dt, t);
    }
  },
  /** tavşan: kısa sekişler, dururken kulak kabartma */
  zipla(h, dt, t) {
    const m = h.m, s = .56 * h.s; if (h.v > .3 || h.zp > 0) { const T = h.v > 4 ? .34 : .46; h.zp += dt / T; if (h.zp >= 1) h.zp = h.v > .3 ? h.zp % 1 + .001 : 0; const q = h.zp, w = Math.sin(q * PI), g = h.v > 4 ? 1.5 : 1; m.position.y = w * .17 * g; m.rotation.x = -Math.cos(q * PI) * .30 * g * (q > 0 ? 1 : 0); m.scale.set(s, s * (1 - w * .10), s * (1 + w * .20 * g)); }
    else { const n = Math.sin(t * .7 + h.i * 2) > .55 ? 1 : 0, z = h.nz = damp(h.nz || 0, n, 5, dt); m.position.y = 0; m.rotation.x = z * .13; m.scale.set(s, s * (1 + Math.sin(t * 5 + h.i) * .008 - z * .05), s); }
  },
  /* ---------- kuşlar ---------- */
  kus(k, n, en, x0, l1) {
    const K = this.K[k] = { n, hz: 0 }; Yapi.ince('hayvan_' + k, () => {
      const L = Cvr.lod('hayvan_' + k), bb = L[0].boundingBox, yr = bb.max.x, m0 = Yapi.yeniMat('hayvan_' + k, .03), o = PATCH.get(m0); K.s = en / 2 / yr; m0.userData.uni.uKs = { value: new THREE.Vector2(yr * x0, yr * l1) };
      patch(m0, Object.assign({}, o, { key: o.key + 'kus', vp: 'attribute vec2 aK; uniform vec2 uKs;' + o.vp, vb: `{ float r_ = abs( transformed.x ), s_ = sign( transformed.x ), q_ = max( r_ - uKs.x, 0. ), u_ = min( q_, uKs.y ), v_ = max( q_ - uKs.y, 0. ), a_ = sin( aK.x ) * aK.y + .06, b_ = a_ + sin( aK.x - 1.1 ) * aK.y * .8;
transformed.x = s_ * ( min( r_, uKs.x ) + u_ * cos( a_ ) + v_ * cos( b_ ) ); transformed.y += u_ * sin( a_ ) + v_ * sin( b_ ); }
` + o.vb })); K.g = L.map(g => { const q = g.clone(); q.setAttribute('aK', K.ak ||= new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage)); return q; });
      const im = K.m = new THREE.InstancedMesh(K.g[1], m0, n); im.frustumCulled = false; im.castShadow = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.visible = false; G.scene.add(im); Derle.ekle(im);
    });
  },
  /** dağsız, açık bir gök parçası */
  acik(b, R) { const C = this.ac ||= {}; return C[b + '_' + R] ||= (() => { for (let i = 0; i < 160; i++) { const a = BIO[b].a + (hash2(i, b * 7 + 1) - .5) * .9, r = 130 + hash2(i, b * 5 + 2) * 230, x = Math.cos(a) * r, z = Math.sin(a) * r; let ok = DAG.bos(x, z, 3); for (let j = 0; j < 16 && ok; j++) { const u = j / 8 * TAU, q = j < 8 ? R : R * .55; ok = DAG.bos(x + Math.cos(u) * q, z + Math.sin(u) * q, 3); } if (ok) return [x, z]; } return [BIO[b].x * 150, BIO[b].z * 150]; })(); },
  /** i. kuşu yerine koy: yön, yatış, burun, kanat evresi ve gücü */
  koy(K, i, x, y, z, ry, yt, br, ev, gc) { _yk2.set(-br, ry, yt); _yk1.compose(_yk4.set(x, y - Math.sin(ev) * gc * .16 * K.s, z), _yk3.setFromEuler(_yk2), _yk5.setScalar(K.s)); K.m.setMatrixAt(i, _yk1); K.ak.setXY(i, ev, gc); const d = Rn.cam.position.distanceToSquared(_yk4); if (d < K.en) K.en = d; },
  bas(K, n) { const g = K.g[K.en < (Rn.qi === 0 ? 300 : 900) ? 0 : 1]; if (K.m.geometry !== g) K.m.geometry = g; K.m.count = n; K.m.visible = n > 0 && K.en < 300 * 300; K.m.instanceMatrix.needsUpdate = K.ak.needsUpdate = true; },
  kuslar(P, dis) {
    const K = this.K, t = Date.now() / 1000 % 86400, gn = U.uNight.value, az = Rn.qi === 0; let k;
    /* turna katarı: gölün ve bozkırın üstünde V dizisi */
    if ((k = K.turna)?.m) { const L = W.lakes[0], d = dis ? 1e3 : dist2(P.x, P.z, L.x, L.z), n = d < 300 && gn < .55 ? az ? 5 : 9 : 0; k.en = 1e9; if (n) { const f = (s, w, o) => { const a = s / 128, r = 118 + Math.sin(a * 3.1) * 34 + w; o.set(L.x + Math.cos(a) * r, 0, L.z + Math.sin(a) * r); return a; }; const s0 = t * 9.2; for (let i = 0; i < n; i++) { const q = Math.ceil(i / 2), sd = i % 2 ? 1 : -1, s = s0 - q * 2.5, a = f(s, sd * q * 2.1, _v); const x = _v.x, z = _v.z; f(s + 1.2, sd * q * 2.1, _v); const sz = Math.sin(t * .23 + q * .7), yv = Math.sin(t * .11) > .55 ? .12 : .52; this.koy(k, i, x, L.y + 34 + Math.sin(a * 2) * 5 + Math.sin(t * .9 + i * 1.7) * .35 + q * .12, z, Math.atan2(_v.x - x, _v.z - z), .14, .03 + sz * .02, t * 5.4 - q * .75, yv); } } this.bas(k, n); }
    /* kartallar: bozkır, vadi ve buz dağlarında süzülür, ara sıra kanat vurur */
    if ((k = K.kartal)?.m) { const n = !dis && gn < .7 ? 2 : 0; k.en = 1e9; if (n) { let b = 1, u = 1e9; for (const i of [1, 3, 4]) { const C = this.acik(i, 52), d = dist2(P.x, P.z, C[0], C[1]); if (d < u) { u = d; b = i; } } const [X, Z] = this.acik(b, 52); this.kh = this.kb === b ? this.kh : groundH(X, Z); this.kb = b; for (let i = 0; i < n; i++) { const R = 34 + i * 17, w = 7.6 / R, a = t * w * (i ? -1 : 1) + i * 2, y = this.kh + 27 + i * 9 + Math.sin(t * .13 + i) * 6, v = sstep(.80, .97, Math.sin(t * .37 + i * 2.2)), sg = i ? -1 : 1; this.koy(k, i, X + Math.cos(a) * R, y, Z + Math.sin(a) * R, Math.atan2(-Math.sin(a) * sg, Math.cos(a) * sg), .34 * sg, .02, t * 7.5, .05 + v * .5); } } this.bas(k, n); }
    /* kargalar: Erlik’in Eşiği’nde ve ormanda dönüp durur */
    if ((k = K.karga)?.m) { const n = !dis ? az ? 5 : 8 : 0; k.en = 1e9; if (n) { let b = 5, u = 1e9; for (const i of [2, 5]) { const C = this.acik(i, 27), d = dist2(P.x, P.z, C[0], C[1]); if (d < u) { u = d; b = i; } } const [X, Z] = this.acik(b, 27); this.gh = this.gb === b ? this.gh : groundH(X, Z); this.gb = b; for (let i = 0; i < n; i++) { const R = 11 + hash2(i, 3) * 15, sg = i % 3 ? 1 : -1, w = (6 + hash2(i, 5) * 2) / R, a = t * w * sg + i * 2.4, e = .7 + hash2(i, 9) * .3, y = this.gh + 13 + hash2(i, 7) * 9 + Math.sin(t * .6 + i * 1.3) * 2.2, v = Math.sin(t * .8 + i * 2.1) > -.35 ? .62 : .1; this.koy(k, i, X + Math.cos(a) * R, y, Z + Math.sin(a) * R * e, Math.atan2(-Math.sin(a) * sg, Math.cos(a) * sg * e), .42 * sg, Math.cos(t * .6 + i * 1.3) * .12, t * 11 + i, v); } if (u < 90 && Snd.c?.state === 'running' && Snd.on && Math.random() < .0016) { const T = Snd.c.currentTime; for (const q of [0, .26, .5]) Snd.tone(760, 520, T + q, .15, .022, { ty: 'sawtooth' }); } } this.bas(k, n); }
  },
  /** baykuş: gece ormanda kütüğün üstünde durur, yüzünü sana döner */
  baykus(dt, P) {
    const L = World.kutuk; if (!L?.length) return; const o = this.by ||= { s: null, m: null, t: 0 }; if (!o.m) { if (o.ist) return; o.ist = 1; Yapi.ince('hayvan_baykus', () => { o.m = new THREE.Mesh(Cvr.lod('hayvan_baykus')[0], Yapi.mat('hayvan_baykus')); o.m.castShadow = true; o.m.visible = false; o.m.scale.setScalar(.62); G.scene.add(o.m); Derle.ekle(o.m); }); return; }
    if ((o.t -= dt) < 0) { o.t = 2; let b = null, u = 60; for (const m of L) { const e = m.elements, d = dist2(P.x, P.z, e[12], e[14]); if (d > 7 && d < u && hash2(e[12] | 0, e[14] | 0) < .5) { u = d; b = m; } } if (b !== o.s && (!o.s || dist2(P.x, P.z, o.m.position.x, o.m.position.z) > 45 || !b)) { o.s = b; if (b) { const e = b.elements, s = Math.hypot(e[4], e[5], e[6]), bb = Yapi.bb('orman_kutuk'); o.m.position.set(e[12], e[13] + s * bb[4] * .86, e[14]); o.m.rotation.y = hash2(e[12] | 0, 3) * TAU; } } }
    const v = o.m.visible = !!o.s && U.uNight.value > .35; if (!v) return; const Q = o.m.position, d = dist2(P.x, P.z, Q.x, Q.z); if (d < 16) o.m.rotation.y = angDamp(o.m.rotation.y, Math.atan2(P.x - Q.x, P.z - Q.z) - .62, 1.6, dt); o.m.scale.y = .62 * (1 + Math.sin(G.now * 1.5) * .008);
    if (d < 34 && (o.h = (o.h ?? 3) - dt) < 0 && Snd.c?.state === 'running' && Snd.on) { o.h = 9 + rnd() * 12; const T = Snd.c.currentTime, g = .06 * clamp(1 - d / 36, .1, 1); Snd.tone(360, 330, T, .28, g); Snd.tone(345, 300, T + .42, .55, g); }
  },
  /** gölde sıçrayan balık */
  balik(dt, P) {
    const L = W.lakes[0], o = this.bl ||= { m: null, t: 0 }; if (dist2(P.x, P.z, L.x, L.z) > L.r + 46) { if (o.m) o.m.visible = false; o.q = 0; return; } if (!o.m) { if (o.ist) return; o.ist = 1; Yapi.ince('hayvan_balik', () => { o.m = new THREE.Mesh(Cvr.lod('hayvan_balik')[1], Yapi.mat('hayvan_balik')); o.m.visible = false; G.scene.add(o.m); Derle.ekle(o.m); }); return; }
    if (!o.q) { if ((this.bz -= dt) > 0) return; this.bz = 3.5 + rnd() * 8; for (let i = 0; i < 12; i++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * L.r * .8, x = L.x + Math.cos(a) * r, z = L.z + Math.sin(a) * r, u = rnd() * TAU, g = 1.7 + rnd() * .9; if (groundH(x, z) > L.y - .7 || groundH(x + Math.cos(u) * g, z + Math.sin(u) * g) > L.y - .5) continue; Object.assign(o, { q: .001, x, z, u, g, s: .20 + rnd() * .16, h: .75 + rnd() * .6 }); o.m.scale.setScalar(o.s); this.sicra(V3(x, L.y + .05, z)); break; } return; }
    o.q += dt / .95; const q = Math.min(1, o.q), m = o.m; m.visible = q < 1; m.position.set(o.x + Math.cos(o.u) * o.g * q, L.y - .25 + Math.sin(q * PI) * o.h, o.z + Math.sin(o.u) * o.g * q); m.rotation.set(-Math.cos(q * PI) * 1.05, Math.atan2(Math.cos(o.u), Math.sin(o.u)), Math.sin(q * 24) * .22, 'YXZ'); if (o.q >= 1) { this.sicra(V3(m.position.x, L.y + .05, m.position.z)); o.q = 0; }
  },
  sicra(p) { const d = Rn.cam.position.distanceTo(p); if (d > 75) return; Fx.ring(p, 1.3, '#e4f6ff', .8, .02); Fx.burst(p, 9, '#dff4ff', { v: 2.1, s: .16 }); if (d < 34) Snd.fx('step', .5); },
  adim(dt) {
    const p = G.pl, P = p.pos, dis = ADA.on || KULE.on || ZIN.on || Math.hypot(P.x, P.z) > W.R + 40; if (!this.L) { if (G.now < 4 || !World.kutuk) return; this.yerler(); this.kus('turna', 9, 3.3, .12, .42); this.kus('kartal', 2, 3.6, .12, .42); this.kus('karga', 8, 1.5, .1, .42); return; }
    if ((this.t -= dt) < 0) { this.t = .5; for (const g of [...this.A]) if (dis || dist2(P.x, P.z, g.o.x, g.o.z) > 132) this.sil(g); if (!dis && this.A.length < (Rn.qi === 0 ? 1 : 2)) { let b = null, u = 104; for (const o of this.L) { if (this.A.some(g => g.o === o)) continue; const d = dist2(P.x, P.z, o.x, o.z); if (d < u) { u = d; b = o; } } if (b) this.kur(b); } }
    const hz = p.ride ? p.fly && P.y - p.floor() > 14 ? 0 : 9 : (p.mv || 0) * 5.9; for (const g of this.A) this.suru(g, dt, P, hz); this.kuslar(P, dis); if (!dis) { this.balik(dt, P); this.baykus(dt, P); } else { if (this.bl?.m) this.bl.m.visible = false; if (this.by?.m) this.by.m.visible = false; }
  }
};
