'use strict';
/* ==================== SAÇ ==================== */
/* Her model, saç derisinden çıkan tutamların orta çizgileridir; kartlar burada örülür. Örgü, topuz ve süsler hazır ağdır.
   kd: 0 saç, 1 altın süs, 2 kurdele, 3 taş. sactel.webp: x boy (kök-uç), y sekiz tutam türü; R tel parlaklığı, G örtü. */
const Sac = {
  t: null, p: null, tx: null,
  load() { return this.p ||= Promise.all([fetch('assets/sac.json').then(r => { if (!r.ok) throw Error('sac ' + r.status); return r.json(); }).then(async j => { j.ham = await acVeri(j); j.veri = null; return j; }), Mdl.blob('assets/sactel.webp')]).then(([j, im]) => { const t = new THREE.Texture(im); t.flipY = false; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; this.tx = t; this.b = j.ham; this.t = j.baslik; return this.t; }).catch(e => { this.p = null; console.warn(_t('lzkeyxm', 'saç'), e.message); return null; }); },
  hazirla() { return this.load(); },
  dok() { return this.tx; },
  ac() { return this.load(); },
  ad(i) { return i ? this.t?.ad[i - 1] || '' : _t('67fek32', 'Saçsız'); },
  /** sm: 0 saçsız, 1.. modeller. Tutamların orta çizgisinden kartlar örülür; [yakın, uzak] */
  geo(y, g, yer) {
    const h = this.t?.[g ? 'f' : 'm'][(y.sm | 0) - 1]; if (!h) return null; const b = this.b, at = (T, k) => new T(b, k[0], k[1]), E = h.e, s = yer?.s || 1, B = Yuz.t[g ? 'f' : 'm'].h, hb = B.hb, O = yer?.o || hb, kx = 1 + ((y._yg ?? 10) - 10) / 10 * .065, ey = B.eye[1], I = yer?.S || [0, 0, 0, 0];
    let n = E ? E.n : 0, nt = E ? E.t[1] : 0, n1 = E ? E.t1[1] : 0; const sik = window.G?.started ? 1 : 2; for (const q of h.g) { q.k = q.n && at(Uint8Array, q.e)[0] < 78 ? 2 : 3; q.M = (q.m - 1) * sik + 1; n += q.n * q.M * q.k; nt += q.n * (q.M - 1) * (q.k - 1) * 6; if (q.u) n1 += q.n * Math.ceil((q.M - 1) / (3 * sik)) * 6; }
    const V = new Float32Array(n * 3), N = new Int8Array(n * 4), U = new Uint16Array(n * 2), G4 = new Int8Array(n * 4), A = new Uint8Array(n), kd = new Uint8Array(n), sw = new Uint8Array(n * 4), si = new Uint8Array(n * 4), T = n > 65535 ? new Uint32Array(nt) : new Uint16Array(nt), T1 = n > 65535 ? new Uint32Array(n1) : new Uint16Array(n1); let o = 0, ti = 0, t1 = 0;
    const kon = (i, x, Y, z) => { V[i * 3] = (x * (Y > ey - .10 ? kx : lerp(1, kx, clamp((Y - ey + .2) / .1, 0, 1))) - hb[0]) * s + O[0]; V[i * 3 + 1] = (Y - hb[1]) * s + O[1]; V[i * 3 + 2] = (z - hb[2]) * s + O[2]; }, c = h.c, S = h.s / 32767;
    for (const q of h.g) {
      let P = at(Int16Array, q.p), NN = at(Int8Array, q.q), a8 = at(Uint8Array, q.a), w8 = at(Uint8Array, q.w); const en = at(Uint8Array, q.e), sr = at(Uint8Array, q.r), m = q.M, K = q.k;
      if (sik > 1) { const m0 = q.m, cr = (A, z, T, yuv) => { const R = new T(q.n * m * z); for (let j = 0; j < q.n; j++) for (let i = 0; i < m; i++) { const a = i >> 1, u = (j * m0 + a) * z, w = (j * m + i) * z; for (let k = 0; k < z; k++) { if (!(i & 1)) { R[w + k] = A[u + k]; continue; } const p1 = A[u + k], p2 = A[u + z + k], p0 = a ? A[u - z + k] : p1, p3 = a + 2 < m0 ? A[u + 2 * z + k] : p2; R[w + k] = yuv ? (9 * (p1 + p2) - p0 - p3) / 16 : (p1 + p2) / 2; } } return R; }; P = cr(P, 3, Float32Array, 1); NN = cr(NN, 3, Float32Array); a8 = cr(a8, 1, Uint8Array); w8 = cr(w8, 4, Uint8Array); }
      for (let j = 0; j < q.n; j++) {
        const j0 = j * m, W0 = en[j] * 1e-4, sat = sr[j] & 15, u0 = sr[j] > 15 ? .085 : .002;
        for (let i = 0; i < m; i++) {
          const p = (j0 + i) * 3, i0 = (j0 + Math.max(i - 1, 0)) * 3, i2 = (j0 + Math.min(i + 1, m - 1)) * 3, t = Math.pow(i / (m - 1), .92); let tx = P[i2] - P[i0], ty = P[i2 + 1] - P[i0 + 1], tz = P[i2 + 2] - P[i0 + 2], l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; let nx = NN[p] / 127, ny = NN[p + 1] / 127, nz = NN[p + 2] / 127; const d = nx * tx + ny * ty + nz * tz; nx -= tx * d; ny -= ty * d; nz -= tz * d; l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const sx = ty * nz - tz * ny, sy = tz * nx - tx * nz, sz = tx * ny - ty * nx, r = clamp(t / .16, 0, 1), W = W0 * (1 - (1 - q.v) * Math.pow(t, 2.2)) * (q.o + (1 - q.o) * r * r * (3 - 2 * r)), X = P[p] * S + c[0], Y = P[p + 1] * S + c[1], Z = P[p + 2] * S + c[2];
          for (let k = 0; k < K; k++) { const e = k / (K - 1) * 2 - 1, b_ = (1 - e * e) * W * q.y, v = o + (j * m + i) * K + k, f = e * W / 2; kon(v, X + sx * f + nx * b_, Y + sy * f + ny * b_, Z + sz * f + nz * b_); const g_ = e * q.y * 1.9, L = Math.hypot(1, g_) * 1.004; N[v * 4] = (nx + sx * g_) / L * 127; N[v * 4 + 1] = (ny + sy * g_) / L * 127; N[v * 4 + 2] = (nz + sz * g_) / L * 127; G4[v * 4] = tx * 126; G4[v * 4 + 1] = ty * 126; G4[v * 4 + 2] = tz * 126; G4[v * 4 + 3] = t * (sat > 5 ? 36 : 127); U[v * 2] = (u0 + (.998 - u0) * t) * 65535; U[v * 2 + 1] = (sat + .03 + .94 * k / (K - 1)) / 8 * 65535; A[v] = a8[j0 + i]; for (let z = 0; z < 4; z++) { sw[v * 4 + z] = w8[(j0 + i) * 4 + z]; si[v * 4 + z] = I[z]; } }
        }
        const v0 = o + j * m * K; for (let i = 0; i < m - 1; i++) for (let k = 0; k < K - 1; k++) { const v = v0 + i * K + k; T[ti++] = v; T[ti++] = v + K; T[ti++] = v + 1; T[ti++] = v + 1; T[ti++] = v + K; T[ti++] = v + K + 1; }
        if (q.u) for (let i = 0; i < m - 1; i += 3 * sik) { const v = v0 + i * K, w = v0 + Math.min(i + 3 * sik, m - 1) * K; T1[t1++] = v; T1[t1++] = w; T1[t1++] = v + K - 1; T1[t1++] = v + K - 1; T1[t1++] = w; T1[t1++] = w + K - 1; }
      }
      o += q.n * m * K;
    }
    if (E) { const P = at(Int16Array, E.p), q = at(Int8Array, E.q), w = at(Uint8Array, E.w), t = at(Uint16Array, E.t), t_ = at(Uint16Array, E.t1); for (let i = 0; i < E.n; i++) { kon(o + i, P[i * 3] * S + c[0], P[i * 3 + 1] * S + c[1], P[i * 3 + 2] * S + c[2]); kd[o + i] = q[i * 4 + 3]; } N.set(q, o * 4); G4.set(at(Int8Array, E.g), o * 4); U.set(at(Uint16Array, E.u), o * 2); A.set(at(Uint8Array, E.a), o); sw.set(w, o * 4); for (let i = 0; i < E.n * 4; i++) si[o * 4 + i] = I[i & 3]; for (let i = 0; i < t.length; i++) T[ti++] = t[i] + o; for (let i = 0; i < t_.length; i++) T1[t1++] = t_[i] + o; }
    tamla(sw);
    const G = new THREE.BufferGeometry(), BA = THREE.BufferAttribute; G.setAttribute('position', new BA(V, 3)); G.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(N, 4), 3, 0, true)); G.setAttribute('uv', new BA(U, 2, true)); G.setAttribute('kd', new BA(kd, 1)); G.setAttribute('skinIndex', new BA(si, 4)); G.setAttribute('skinWeight', new BA(sw, 4, true)); G.setAttribute('tel', new BA(G4, 4, true)); G.setAttribute('sao', new BA(A, 1, true));
    G.boundingSphere = new THREE.Sphere(new THREE.Vector3(O[0], O[1] - .1, O[2]), .8); const F = new THREE.BufferGeometry(); for (const k in G.attributes) F.setAttribute(k, G.attributes[k]); F.boundingSphere = G.boundingSphere; G.setIndex(new BA(T, 1)); F.setIndex(new BA(T1, 1)); return [G, F];
  },
  renk(m, y) { const u = m.userData.uni, A = Yuz.renk(SACR, y.s1); u.uS1.value.copy(A); u.uS2.value.copy(y.s2 ? Yuz.renk(SACR, y.s2 - 1) : A); u.uS3.value.copy(y.s3 ? Yuz.renk(SACR, y.s3 - 1) : A); u.uSm.value = y.s3 ? 1 : 0; return m; },
  /** sm: model; kenar: yumuşak uçların çizildiği ikinci tur (yalnız yakında) */
  mat(u = {}, sm = 1, kenar) {
    const m = new THREE.MeshStandardMaterial({ map: this.dok(sm) || Rn.white, roughness: 1, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 1, transparent: !!kenar, depthWrite: !kenar, forceSinglePass: true }), C = () => ({ value: new THREE.Color() }), uni = Object.assign(u, { uS1: C(), uS2: C(), uS3: C(), uSm: { value: 0 } }); for (const [k, v] of Object.entries(newU())) uni[k] ||= v; m.userData.uni = uni;
    return patch(m, { key: 'sac', def: kenar ? { KENAR: 1 } : {}, noflip: 1, vp: 'attribute float kd,sao; attribute vec4 tel; flat varying float vKd; varying vec2 vAt; varying vec3 vLP,vTel;', vb: `vKd = kd; vLP = position; vAt = vec2( sao, tel.w ); vec3 tl_ = tel.xyz;
#ifdef USE_SKINNING
tl_ = mat3( skinMatrix ) * tl_;
#endif
vTel = ( modelViewMatrix * vec4( tl_, 0. ) ).xyz;`, fp: 'flat varying float vKd; varying vec2 vAt; varying vec3 vLP,vTel; uniform float uFlash,uDis,uSm; uniform vec3 uTint,uFC,uS1,uS2,uS3; float sac_, tel_, dn_;',
      fc: `vec4 dk_ = diffuseColor; float t_ = vAt.y; sac_ = vKd < .5 ? 1. : 0.; tel_ = dk_.r;
#ifdef KENAR
if ( sac_ < .5 || dk_.g >= .5 || dk_.g < .03 ) discard; float al_ = smoothstep( .03, .5, dk_.g );
#else
if ( sac_ > .5 && dk_.g < .5 ) discard; float al_ = 1.;
#endif
vec3 sr_ = mix( uS1, uS2, smoothstep( .22, .88, t_ ) ); sr_ = mix( sr_, vec3( dot( sr_, vec3( .3, .59, .11 ) ) ), .16 ) * mix( .68, 1., smoothstep( 0., .22, t_ ) ); float an_ = atan( vLP.x, vLP.z + .02 ), me_ = uSm * smoothstep( .44, .72, texture2D( uDet, vec2( an_ * 2.9, .31 + t_ * .07 ) ).r * .6 + texture2D( uDet, vec2( an_ * 9.3, .73 + t_ * .05 ) ).r * .4 ) * ( .30 + .9 * tel_ ) * smoothstep( .02, .3, t_ ); sr_ = mix( sr_, uS3, min( me_, .82 ) );
diffuseColor.rgb = sac_ > .5 ? sr_ * ( .16 + 1.25 * tel_ ) * mix( .22, 1., vAt.x ) : vKd < 1.5 ? vec3( .95, .62, .22 ) : vKd < 2.5 ? mix( uS2, vec3( .50, .05, .07 ), .75 ) : vec3( .05, .55, .60 ); diffuseColor.rgb *= uTint; diffuseColor.a = al_; dn_ = 0.; if ( uDis > 0. ) { dn_ = texture2D( uDet, vLP.xy * .35 + vLP.z * .21 ).r; if ( dn_ < uDis * 1.15 - .1 ) discard; }`,
      fe: `{ vec3 sl_ = normalize( ( viewMatrix * vec4( uSun, 0. ) ).xyz ), vd_ = normalize( vViewPosition ); float nl_ = dot( normal, sl_ ), nv_ = saturate( dot( normal, vd_ ) ), gn_ = 1. - uNight * .7;
if ( sac_ > .5 ) { vec3 ht_ = normalize( vTel + 1e-5 ); ht_ = normalize( ht_ + normal * ( tel_ - .5 ) * .50 );
vec3 h1_ = normalize( sl_ + vd_ ), h2_ = normalize( vec3( -.25, .85, .45 ) + vd_ ); float a_ = dot( ht_, h1_ ), b_ = dot( ht_, h2_ ), s1_ = pow( max( 1. - a_ * a_, 0. ), 90. ), s2_ = pow( max( 1. - ( a_ + .14 ) * ( a_ + .14 ), 0. ), 22. ), s3_ = pow( max( 1. - b_ * b_, 0. ), 42. ); float k_ = smoothstep( -.25, .45, nl_ ) * ( .25 + 1.3 * tel_ ) * vAt.x;
totalEmissiveRadiance += ( vec3( .10, .095, .09 ) * s1_ * k_ + diffuseColor.rgb * s2_ * .95 * k_ + ( diffuseColor.rgb * .8 + .02 ) * s3_ * .5 * tel_ * vAt.x ) * gn_; totalEmissiveRadiance += diffuseColor.rgb * .05 * gn_ + uRim * pow( 1. - nv_, 3. ) * ( .06 + diffuseColor.rgb ) * .35 * vAt.x; }
totalEmissiveRadiance += uFC * uFlash * ( .10 + 1.5 * pow( 1. - nv_, 2.2 ) ); if ( uDis > 0. ) totalEmissiveRadiance += vec3( 3., 1.1, .35 ) * smoothstep( .12, 0., dn_ - ( uDis * 1.15 - .1 ) ); }`,
      rep: [['#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nif ( sac_ > .5 ) material.specularColor *= .30;'], ['#include <roughnessmap_fragment>', 'float roughnessFactor = sac_ > .5 ? .66 : vKd > 2.5 ? .12 : vKd > 1.5 ? .7 : .28;'], ['#include <metalnessmap_fragment>', 'float metalnessFactor = vKd > .5 && vKd < 1.5 ? 1. : 0.;'], DIZ('.44', '.46', 'sac_')] });
  },
  /** önizleme: iskeletsiz ağ */
  kur(y, g) { const G = this.geo(y, g); if (!G) return null; const o = new THREE.Group(); for (const k of [0, 1]) { const m = new THREE.Mesh(G[0], this.renk(this.mat({}, y.sm, k), y)); m.material.envMapIntensity = .42; m.renderOrder = k * 2; o.add(m); } return o; }
};
