'use strict';
/* ==================== SAVRULAN KOSTÜM PARÇALARI ==================== */
/* Etek, yen, kurdele ve zincirler gerçek kumaş gibi davranır: her parça birkaç eklemli bir zincirdir; bedenle birlikte
   taşınır, yürürken geride kalır, rüzgârla kıpırdar, bacağın içinden geçmez. Madenler ve taşlar doğrudan bedene bağlıdır.
   is: ışıyan nakış, sm: sim, k1/k2: etek ucundaki kor */
const GYS = { ejder: { is: '#ff6a1c', sm: '#d9a24a', k1: '#ffc05a', k2: '#ff3a08' }, buz: { is: '#5ae0ff', sm: '#cfe2f0', k1: '#e8fbff', k2: '#2aa4ff' }, gece: { is: '#9ad8ff', sm: '#e0b860', k1: '#ffe0ff', k2: '#7a3aff' } };
function giysiMat(t, u, c) {
  const m = new THREE.MeshStandardMaterial({ map: t.tx, roughness: 1, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 1 }), V = s => { const q = new THREE.Color(s); return new THREE.Vector3(q.r, q.g, q.b); };
  m.userData.uni = { uFlash: u.uFlash, uDis: u.uDis, uGlow: u.uGlow, uFC: u.uFC, uMS: { value: t.s }, uIs: { value: V(c.is) }, uSm: { value: V(c.sm) }, uK1: { value: new THREE.Color(c.k1) }, uK2: { value: new THREE.Color(c.k2) } };
  return patch(m, {
    key: 'giysi', vp: 'attribute float kd; varying float vKd; varying vec3 vLP; uniform float uMS;', vb: 'vKd = kd; vLP = position * uMS; transformed *= uMS;',
    fp: 'varying float vKd; varying vec3 vLP; uniform float uFlash,uDis,uGlow; uniform vec3 uFC,uIs,uSm,uK1,uK2; float mt_, gm_, em_, kg_, kf_, dn_, al_, ko_; vec3 gn3_;',
    fc: `mt_ = vKd > 150. && vKd < 220. ? 1. : 0.; gm_ = vKd > 235. ? 1. : vKd > 222. ? .38 : 0.; kg_ = vKd < 108. ? vKd * .01 : 0.; kf_ = texture2D( uDet, vMapUv * vec2( 7., 3. ) + vec2( 0., - uTime * .035 ) ).r; if ( kg_ > .80 && kf_ < ( kg_ - .80 ) * 2.3 ) discard;
{ float a_ = max( diffuseColor.r, max( diffuseColor.g, diffuseColor.b ) ); vec3 n_ = diffuseColor.rgb / max( length( diffuseColor.rgb ), .001 ); float cl_ = 1. - max( mt_, gm_ );
em_ = cl_ * smoothstep( .20, .08, distance( n_, normalize( uIs ) ) ) * smoothstep( .58, .92, a_ ); al_ = smoothstep( .30, .14, distance( n_, normalize( uSm ) ) ) * smoothstep( .08, .22, a_ ); ko_ = mt_ * ( 1. - al_ ); mt_ = max( mt_, cl_ * al_ ) * al_; diffuseColor.rgb *= 1. - ko_ * .42; }
dn_ = 0.; if ( uDis > 0. ) { dn_ = texture2D( uDet, vLP.xy * .35 + vLP.z * .21 ).r; if ( dn_ < uDis * 1.15 - .1 ) discard; }`,
    rep: [['#include <roughnessmap_fragment>', 'float roughnessFactor = mix( mix( mix( .74, .46, mt_ ), .72, ko_ ), .14, min( 1., gm_ * 2.6 ) );'], ['#include <metalnessmap_fragment>', 'float metalnessFactor = mt_ * .80;'], ['#include <normal_fragment_maps>', `gn3_ = normal; { vec2 dx_ = dFdx( vMapUv ), dy_ = dFdy( vMapUv ); vec3 w_ = vec3( .34 ); float h0_ = sqrt( dot( texture2D( map, vMapUv ).rgb, w_ ) ), hx_ = sqrt( dot( texture2D( map, vMapUv + dx_ ).rgb, w_ ) ) - h0_, hy_ = sqrt( dot( texture2D( map, vMapUv + dy_ ).rgb, w_ ) ) - h0_; vec3 sx_ = dFdx( -vViewPosition ), sy_ = dFdy( -vViewPosition ), r1_ = cross( sy_, normal ), r2_ = cross( normal, sx_ ); float dt_ = dot( sx_, r1_ ); vec3 gr_ = sign( dt_ ) * ( hx_ * r1_ + hy_ * r2_ ); vec3 q_ = sign( dt_ ) * .0032 * smoothstep( 16., 3., length( vViewPosition ) ) * gr_ / max( abs( dt_ ), 1e-9 ); q_ *= min( 1., .42 / max( length( q_ ), 1e-4 ) ); normal = normalize( normal - q_ ); }`]],
    fe: `{ vec3 vd_ = normalize( vViewPosition ), sl_ = normalize( ( viewMatrix * vec4( uSun, 0. ) ).xyz ); float nv_ = saturate( abs( dot( gn3_, vd_ ) ) ), cl_ = ( 1. - mt_ ) * ( 1. - gm_ ), gn_ = 1. - uNight * .7;
totalEmissiveRadiance += diffuseColor.rgb * cl_ * pow( 1. - nv_, 2.6 ) * ( .35 + .5 * smoothstep( -.4, .8, dot( normal, sl_ ) ) ) * gn_ + uRim * pow( 1. - nv_, 4. ) * ( .25 + .75 * max( normal.y, 0. ) ) * ( .08 + diffuseColor.rgb ) * .7;
totalEmissiveRadiance += diffuseColor.rgb * ( mt_ * .30 + ko_ * .22 ) * gn_ + diffuseColor.rgb * gm_ * ( .75 + .30 * sin( uTime * 2. + vLP.y * 4. ) ) * uGlow;
float pu_ = .5 + .5 * sin( uTime * 1.5 - vLP.y * 6. + vLP.x * 2. ); totalEmissiveRadiance += diffuseColor.rgb * em_ * ( .55 + .95 * pu_ * pu_ ) * uGlow;
float ke_ = kg_ > .80 ? smoothstep( .20, 0., kf_ - ( kg_ - .80 ) * 2.3 ) : 0.; totalEmissiveRadiance += ( mix( uK2, uK1, ke_ ) * ke_ * 1.35 + uK2 * smoothstep( .55, 1., kg_ ) * .16 ) * uGlow;
totalEmissiveRadiance += uFC * uFlash * ( .08 + 1.3 * pow( 1. - nv_, 2.2 ) ); if ( uDis > 0. ) totalEmissiveRadiance += vec3( 3., 1.1, .35 ) * smoothstep( .12, 0., dn_ - ( uDis * 1.15 - .1 ) ); }`
  });
}
const gyQ = new THREE.Quaternion(), gyA = new THREE.Vector3(), gyB = new THREE.Vector3(), gyC = new THREE.Vector3(1, 1, 1), gyD = new THREE.Vector3(), gyI = new THREE.Matrix4();
class Giysi {
  constructor(hb, k) { this.hb = hb; this.k = k; const f = t => { if (t && !this.gone && hb.mesh) this.kur(t); }, t = Mdl.get('gy_' + k); if (t) f(t); else Mdl.load('gy_' + k).then(f); }
  kur(t) {
    const h = t.h, hb = this.hb, D = hb.J, I = hb.jI, tas = new THREE.Group(), bs = h.kok.map(n => hb.B[n]), iv = h.kok.map(n => { const p = D[I[n]][2]; return new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2]); }); let n = 0; for (const z of h.z) n += z.p.length;
    const R = this.R = new Float32Array(n * 3), X = this.X = new Float32Array(n * 3), O = this.O = new Float32Array(n * 3), Z = this.Z = []; let o = 0;
    for (const z of h.z) { const c = D[I[h.kok[z.k]]][2], L = [], W = [], P = z.y >= 0 ? Z[z.y] : null; z.p.forEach((p, i) => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; tas.add(b); bs.push(b); iv.push(new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2])); const q = (o + i) * 3; R[q] = p[0] - c[0]; R[q + 1] = p[1] - c[1]; R[q + 2] = p[2] - c[2]; if (i) { const a = z.p[i - 1]; L.push(Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2])); } if (P && i) { const g = (P.o + i) * 3; W.push(Math.hypot(R[q] - R[g], R[q + 1] - R[g + 1], R[q + 2] - R[g + 2])); } }); Z.push({ o, n: z.p.length, k: z.k, s: z.s, g: z.g, y: P, L, W, kp: bs.slice(-z.p.length) }); o += z.p.length; }
    this.kok = h.kok.map(n => hb.B[n]); this.KM = h.kok.map(() => new THREE.Matrix4()); this.KQ = h.kok.map(() => new THREE.Quaternion()); this.bac = ['legL', 'shinL', 'footL', 'legR', 'shinR', 'footR'].map(n => hb.B[n]); this.BP = this.bac.map(() => new THREE.Vector3()); this.t = t; this.lod = -1; this.sn = 1; Z.forEach((z, i) => z.d = h.z[i].d || 0); this.tt = rnd() * 50;
    const m = this.mesh = new THREE.SkinnedMesh(t.lods[0], this.mat = giysiMat(t, hb.u, GYS[this.k])); m.bind(new THREE.Skeleton(bs, iv), new THREE.Matrix4()); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 3); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = depthMat(t.s); golgeAg(m, () => t.lods[2].index); hb.sk.add(tas, m); this.tas = tas; Derle.ekle(m);
    const kz = this.koz = new THREE.SkinnedMesh(t.koz ||= this.kozGeo(t), Kalev.seritMat([GYS[this.k].k1, GYS[this.k].k2])); kz.bind(m.skeleton, new THREE.Matrix4()); kz.boundingSphere = m.boundingSphere; hb.sk.add(kz); Derle.ekle(kz); this.hz = new THREE.Vector3();
  }
  /** etek uçlarından ve ejder ağızlarından kopan közler */
  kozGeo(t) {
    const G = t.lods[0].attributes, N = G.kd.count, A = [], r = mulberry(5), p = [], k = [], f = [], si = [], sw = [], ix = []; for (let i = 0; i < N; i++) if (G.kd.array[i] > 78 && G.kd.array[i] < 101) A.push(i);
    for (let n = 0; n < 34 && A.length; n++) { const i = A[Math.floor(r() * A.length)], h = r(), b = p.length / 3, l = .35 + r() * .75, w = .010 + r() * .014; for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { p.push(G.position.getX(i) * t.s, G.position.getY(i) * t.s, G.position.getZ(i) * t.s); k.push(x, y); f.push(l, h, w, 1); for (let q = 0; q < 4; q++) { si.push(G.skinIndex.array[i * 4 + q]); sw.push(G.skinWeight.array[i * 4 + q] / 255); } } ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 2)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 4)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); return g;
  }
  adim(dt, st) {
    const hb = this.hb, m = this.mesh; if (!m) return; const l = Math.min(hb.lod, 2); if (l !== this.lod) { this.lod = l; m.geometry = this.t.lods[l]; } const R = this.R, X = this.X, O = this.O, KM = this.KM, KQ = this.KQ, BP = this.BP;
    hb.sk.updateWorldMatrix(true, false); gyI.copy(hb.sk.matrixWorld).invert(); for (let i = 0; i < this.kok.length; i++) { const b = this.kok[i]; b.updateWorldMatrix(true, false); KM[i].multiplyMatrices(gyI, b.matrixWorld); KM[i].decompose(gyA, KQ[i], gyB); } for (let i = 0; i < 6; i++) { const b = this.bac[i]; b.updateWorldMatrix(false, false); BP[i].setFromMatrixPosition(b.matrixWorld).applyMatrix4(gyI); }
    /* gövdenin bu karedeki yer değiştirmesi, gövdenin kendi ekseninde */
    const P = hb.root.position, y = hb.root.rotation.y, Q = this.P ||= { x: P.x, y: P.y, z: P.z, a: y }, s = Math.sin(y), c = Math.cos(y), k = 1 / hb.scale; let dx = (P.x - Q.x) * k, dy = (P.y - Q.y) * k, dz = (P.z - Q.z) * k, da = angDiff(Q.a, y); const sic = this.sn || Math.hypot(dx, dy, dz) > 2.5 || dt > .3; { const K = this.koz, u = K.material.uniforms, e = 1 - Math.exp(-dt * 5), q = 1 / Math.max(dt, .004); this.hz.x += (clamp((P.x - Q.x) * q, -14, 14) * .05 - this.hz.x) * e; this.hz.y += (clamp((P.y - Q.y) * q, -14, 14) * .04 - this.hz.y) * e; this.hz.z += (clamp((P.z - Q.z) * q, -14, 14) * .05 - this.hz.z) * e; u.v.value.copy(this.hz); u.t.value = this.tt; u.b.value = hb.scale; u.o.value = hb.u.uGlow.value * (1 - hb.u.uDis.value); K.visible = l < 2 && !(Uyum.k > 3); } Q.x = P.x; Q.y = P.y; Q.z = P.z; Q.a = y; let lx = dx * c - dz * s, lz = dx * s + dz * c;
    const Tg = this.T ||= new Float32Array(R.length); for (const z of this.Z) { const M = KM[z.k].elements; for (let i = 0; i < z.n; i++) { const q = (z.o + i) * 3, a = R[q], b = R[q + 1], e = R[q + 2]; Tg[q] = M[0] * a + M[4] * b + M[8] * e + M[12]; Tg[q + 1] = M[1] * a + M[5] * b + M[9] * e + M[13]; Tg[q + 2] = M[2] * a + M[6] * b + M[10] * e + M[14]; } }
    if (sic) { X.set(Tg); O.set(Tg); this.sn = 0; }
    else if (l < 2 && !(Uyum.k > 2 && hb !== G.pl?.body)) {
      const ad = Math.min(3, Math.max(1, Math.round(dt * 60))), h = dt / ad, h2 = h * h, h1 = Math.min(1.2, h * 60); const vx = lx / dt, vy = dy / dt, vz = lz / dt; this.tt += dt; const t = this.tt, hv = Math.hypot(vx, vz), F = .42; /* kumaş yerinde kalmak ister, bir payı bedenle taşınır */
      const kx = lx * F, ky = clamp(dy, -.2, .2) * F, kz = lz * F, ka = clamp(-da * .55, -.5, .5), cs = Math.cos(ka), sn = Math.sin(ka); for (const z of this.Z) for (let i = 1; i < z.n; i++) { const q = (z.o + i) * 3; for (const A of [X, O]) { const a = A[q] - kx, e = A[q + 2] - kz; A[q] = a * cs + e * sn; A[q + 1] -= ky; A[q + 2] = e * cs - a * sn; } }
      const wx = -vx * 2.1, wy = -clamp(vy, -9, 9) * 1.5, wz = -vz * 2.1, dol = .5 + .5 * Math.sin(t * .47) * Math.sin(t * .31 + 1);
      for (let ss = 0; ss < ad; ss++) for (const z of this.Z) {
        const f = (z.o * .37) % 6.28, gs = Math.sin(t * 1.7 + f), g2 = Math.sin(t * 2.9 + f * 1.7), rz = (.55 + 1.5 * dol + hv * .12), M = KM[z.k].elements;
        for (let i = 0; i < z.n; i++) {
          const q = (z.o + i) * 3; if (!i) { X[q] = O[q] = Tg[q]; X[q + 1] = O[q + 1] = Tg[q + 1]; X[q + 2] = O[q + 2] = Tg[q + 2]; continue; } const u = i / (z.n - 1), sn_ = .945; let ax = wx + (gs * .9 + g2 * .5) * rz * u, ay = wy - 7.5 + g2 * .5 * rz * u, az = wz + (g2 * .9 - gs * .4) * rz * u - .4 * rz * u;
          const nx = X[q] + (X[q] - O[q]) * sn_ + ax * h2, ny = X[q + 1] + (X[q + 1] - O[q + 1]) * sn_ + ay * h2, nz = X[q + 2] + (X[q + 2] - O[q + 2]) * sn_ + az * h2; O[q] = X[q]; O[q + 1] = X[q + 1]; O[q + 2] = X[q + 2];
          const kk = Math.min(.9, z.s * (.34 * Math.pow(1 - u, 1.5) + .045) * h1); X[q] = nx + (Tg[q] - nx) * kk; X[q + 1] = ny + (Tg[q + 1] - ny) * kk; X[q + 2] = nz + (Tg[q + 2] - nz) * kk;
        }
        for (let r = 0; r < 2; r++) {
          if (z.y && z.W.length) for (let i = 1; i < z.n; i++) { const q = (z.o + i) * 3, g = (z.y.o + i) * 3; let a = X[q] - X[g], b = X[q + 1] - X[g + 1], e = X[q + 2] - X[g + 2]; const d = Math.hypot(a, b, e) || 1e-5, w = z.W[i - 1], j = d > w * 1.12 ? (d - w * 1.12) / d * .4 : d < w * .72 ? (d - w * .72) / d * .4 : 0; if (j) { X[q] -= a * j; X[q + 1] -= b * j; X[q + 2] -= e * j; X[g] += a * j; X[g + 1] += b * j; X[g + 2] += e * j; } }
          for (let i = 1; i < z.n; i++) this.cek(z, i);
        }
      }
    } else { const e = 1 - Math.exp(-dt * 10); for (let i = 0; i < X.length; i++) { X[i] += (Tg[i] - X[i]) * e; O[i] = X[i]; } }
    this.kemik();
  }
  /** bacak ve gövdeden dışarı iter, sonra boyunu korur */
  cek(z, i) {
    const X = this.X, B = this.BP, q = (z.o + i) * 3, g = q - 3; let x = X[q], y = X[q + 1], e = X[q + 2];
    if (z.g || z.k === 0) for (let b = 0; b < 6; b++) { if (b === 2 || b === 5) continue; const A = B[b], C = B[b + 1], r = b % 3 ? .125 : .150, dx = C.x - A.x, dy = C.y - A.y, dz = C.z - A.z, u = clamp(((x - A.x) * dx + (y - A.y) * dy + (e - A.z) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1.25), px = x - A.x - dx * u, py = y - A.y - dy * u, pz = e - A.z - dz * u, d = Math.hypot(px, py, pz); if (d < r && d > 1e-4) { const j = (r - d) / d; x += px * j; y += py * j * .3; e += pz * j; } }
    if (z.g) { const H = this.KM[0].elements, v = clamp((H[13] + .05 - y) / .84, 0, 1), rx = .24 * (1 + 1.45 * Math.pow(v, 1.25)), rz = .22 * (1 + 1.45 * Math.pow(v, 1.25)), a = (x - H[12]) / rx, b = (e - H[14]) / rz, d = Math.hypot(a, b); if (y < H[13] + .32 && d < 1 && d > .01) { x = H[12] + a / d * rx; e = H[14] + b / d * rz; } }
    let a = x - X[g], b = y - X[g + 1], c = e - X[g + 2]; const d = Math.hypot(a, b, c) || 1e-5, L = z.L[i - 1] / d; X[q] = X[g] + a * L; X[q + 1] = X[g + 1] + b * L; X[q + 2] = X[g + 2] + c * L;
  }
  /** eklemlerin yönü: dururkenki yön şimdiki yöne en kısa yoldan döner */
  kemik() {
    const X = this.X, R = this.R; for (const z of this.Z) { const Q = this.KQ[z.k]; if (z.d) { /* kendi ekseninde dönen halka; kanat takılıyken görünmez, kanadın kendi halkası vardır */ const q = z.o * 3, b = z.kp[0], s = this.hb.wn?.length ? 0 : 1; gyA.set(X[q], X[q + 1], X[q + 2]); gyQ.setFromAxisAngle(gyB.set(0, 0, 1), this.tt * z.d).premultiply(Q); b.matrix.compose(gyA, gyQ, gyD.setScalar(s)); b.matrixWorldNeedsUpdate = true; continue; } for (let i = 0; i < z.n; i++) { const q = (z.o + i) * 3, j = i < z.n - 1 ? q : q - 3; gyA.set(R[j + 3] - R[j], R[j + 4] - R[j + 1], R[j + 5] - R[j + 2]).normalize().applyQuaternion(Q); gyB.set(X[j + 3] - X[j], X[j + 4] - X[j + 1], X[j + 5] - X[j + 2]).normalize(); gyQ.setFromUnitVectors(gyA, gyB).multiply(Q); gyA.set(X[q], X[q + 1], X[q + 2]); const b = z.kp[i]; b.matrix.compose(gyA, gyQ, gyC); b.matrixWorldNeedsUpdate = true; } }
  }
  dispose() { this.gone = 1; if (!this.mesh) return; this.mesh.removeFromParent(); this.koz.removeFromParent(); this.koz.material.dispose(); this.tas.removeFromParent(); this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
/** gövde, kumaşı da inince görünür: arada eteksiz an olmaz */
{ const ld = Mdl.load; Mdl.load = function (n, ...a) { const r = ld.call(this, n, ...a), k = String(n).startsWith('kt_') && n.slice(3).replace(/_f$/, ''); return k && GYS[k] ? Promise.all([r, ld.call(this, 'gy_' + k)]).then(q => q[0]) : r; }; }
{
  const H = Human.prototype, ft = H.fit, up = H.update, ds = H.dispose, gh = H.ghost;
  H.fit = function (t) { ft.call(this, t); const k = this.o.npc ? '' : this.o.cos; if (GYS[k] && this.name.replace(/_f$/, '') === 'kt_' + k) this.gy = new Giysi(this, k); };
  H.update = function (dt, st) { const sn = this.snap; up.call(this, dt, st); if (this.gy && this.root.visible && this.mesh) { if (sn) this.gy.sn = 1; this.gy.adim(Math.min(dt, .1), st); } };
  H.dispose = function () { this.gy?.dispose(); ds.call(this); }; H.ghost = function (o) { this.gy?.dispose(); this.gy = null; return gh.call(this, o); };
}
