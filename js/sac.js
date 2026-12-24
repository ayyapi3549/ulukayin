'use strict';
/* ==================== SAÇ ==================== */
/* Saç modelleri bu oyun için üretildi: teller başın, boynun ve omzun üstünden akıtılmış kartlar. kd: 0 saç, 1 altın süs, 2 kurdele, 3 taş */
const Sac = {
  t: null, p: null,
  load() { return this.p ||= Promise.all([fetch('assets/sac.json').then(r => { if (!r.ok) throw Error('sac ' + r.status); return r.json(); }).then(async j => { j.ham = await acVeri(j); j.veri = null; return j; }), Mdl.blob('assets/sac.webp')]).then(([j, im]) => { const t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; this.doku = t; this.b = j.ham; this.t = j.baslik; return this.t; }).catch(e => { this.p = null; console.warn('saç', e.message); return null; }); },
  ad(i) { return i ? this.t?.ad[i - 1] || '' : 'Saçsız'; },
  /** sm: 0 saçsız, 1.. modeller */
  geo(y, g, yer) {
    const h = this.t?.[g ? 'f' : 'm'][(y.sm | 0) - 1]; if (!h) return null; const b = this.b, at = (T, k) => new T(b, h[k][0], h[k][1]), n = h.n, P = at(Int16Array, 'p'), V = new Float32Array(n * 3), s = yer?.s || 1, B = Yuz.t[g ? 'f' : 'm'].h, hb = B.hb, O = yer?.o || hb, kx = 1 + ((y._yg ?? 10) - 10) / 10 * .065, ey = B.eye[1];
    for (let i = 0; i < n; i++) { const x = P[i * 3] / 32767 * h.s + h.c[0], Y = P[i * 3 + 1] / 32767 * h.s + h.c[1], z = P[i * 3 + 2] / 32767 * h.s + h.c[2]; V[i * 3] = (x * (Y > ey - .10 ? kx : lerp(1, kx, clamp((Y - ey + .2) / .1, 0, 1))) - hb[0]) * s + O[0]; V[i * 3 + 1] = (Y - hb[1]) * s + O[1]; V[i * 3 + 2] = (z - hb[2]) * s + O[2]; }
    const q = at(Int8Array, 'q'), kd = new Uint8Array(n); for (let i = 0; i < n; i++) kd[i] = q[i * 4 + 3]; const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(V, 3)); G.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(q, 4), 3, 0, true)); G.setAttribute('uv', new THREE.BufferAttribute(at(Uint16Array, 'u'), 2, true)); G.setAttribute('kd', new THREE.BufferAttribute(kd, 1)); const I = yer?.S || [0, 0, 0, 0], si = new Uint8Array(n * 4); for (let i = 0; i < n * 4; i++) si[i] = I[i & 3]; G.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(at(Uint8Array, 'w'), 4, true)); const id = at(Uint16Array, 't'), uv = at(Uint16Array, 'u'), tg = new Float32Array(n * 3);
    for (let i = 0; i < id.length; i += 3) { const a = id[i], b_ = id[i + 1], c = id[i + 2], x1 = V[b_ * 3] - V[a * 3], y1 = V[b_ * 3 + 1] - V[a * 3 + 1], z1 = V[b_ * 3 + 2] - V[a * 3 + 2], x2 = V[c * 3] - V[a * 3], y2 = V[c * 3 + 1] - V[a * 3 + 1], z2 = V[c * 3 + 2] - V[a * 3 + 2], u1 = uv[b_ * 2] - uv[a * 2], v1 = uv[b_ * 2 + 1] - uv[a * 2 + 1], u2 = uv[c * 2] - uv[a * 2], v2 = uv[c * 2 + 1] - uv[a * 2 + 1], D = Math.sign(u1 * v2 - u2 * v1) || 1, X = (x2 * u1 - x1 * u2) * D, Y = (y2 * u1 - y1 * u2) * D, Z = (z2 * u1 - z1 * u2) * D, L = Math.hypot(X, Y, Z) || 1; for (const k of [a, b_, c]) { tg[k * 3] += X / L; tg[k * 3 + 1] += Y / L; tg[k * 3 + 2] += Z / L; } }
    const tq = new Int8Array(n * 4); for (let i = 0; i < n; i++) { const L = Math.hypot(tg[i * 3], tg[i * 3 + 1], tg[i * 3 + 2]) || 1; for (let c = 0; c < 3; c++) tq[i * 4 + c] = tg[i * 3 + c] / L * 127; } G.setAttribute('tel', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(tq, 4), 3, 0, true));
    G.boundingSphere = new THREE.Sphere(new THREE.Vector3(O[0], O[1] - .1, O[2]), .8);
    const F = new THREE.BufferGeometry(); for (const k in G.attributes) F.setAttribute(k, G.attributes[k]); F.boundingSphere = G.boundingSphere; G.setIndex(new THREE.BufferAttribute(at(Uint16Array, 't'), 1)); F.setIndex(new THREE.BufferAttribute(at(Uint16Array, 't1'), 1)); return [G, F];
  },
  renk(m, y) { const u = m.userData.uni, A = Yuz.renk(SACR, y.s1); u.uS1.value.copy(A); u.uS2.value.copy(y.s2 ? Yuz.renk(SACR, y.s2 - 1) : A); u.uS3.value.copy(y.s3 ? Yuz.renk(SACR, y.s3 - 1) : A); u.uSm.value = y.s3 ? 1 : 0; return m; },
  mat(u = {}) {
    const m = new THREE.MeshStandardMaterial({ map: this.doku, roughness: 1, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 1 }), C = () => ({ value: new THREE.Color() }), uni = Object.assign(u, { uS1: C(), uS2: C(), uS3: C(), uSm: { value: 0 } }); for (const [k, v] of Object.entries(newU())) uni[k] ||= v; m.userData.uni = uni;
    return patch(m, { key: 'sac', noflip: 1, vp: 'attribute float kd; attribute vec3 tel; flat varying float vKd; varying vec3 vLP,vTel;', vb: `vKd = kd; vLP = position; vec3 tl_ = tel;
#ifdef USE_SKINNING
tl_ = mat3( skinMatrix ) * tl_;
#endif
vTel = ( modelViewMatrix * vec4( tl_, 0. ) ).xyz;`, fp: 'flat varying float vKd; varying vec3 vLP,vTel; uniform float uFlash,uDis,uSm; uniform vec3 uTint,uFC,uS1,uS2,uS3; float sac_, tel_, dn_;',
      fc: `vec3 dk_ = diffuseColor.rgb; float t_ = vMapUv.y; sac_ = vKd < .5 ? 1. : 0.; tel_ = dk_.r; if ( sac_ > .5 && dk_.g < .46 ) discard;
vec3 sr_ = mix( uS1, uS2, smoothstep( .28, .92, t_ ) ); float me_ = uSm * step( .72, fract( dk_.b * 3.7 + floor( vMapUv.x * 8. ) * .37 ) ); sr_ = mix( sr_, uS3, me_ * .85 );
diffuseColor.rgb = sac_ > .5 ? sr_ * ( .30 + .95 * tel_ ) * mix( .62, 1., smoothstep( 0., .16, t_ ) ) : vKd < 1.5 ? vec3( .95, .62, .22 ) : vKd < 2.5 ? mix( uS2, vec3( .50, .05, .07 ), .75 ) : vec3( .05, .55, .60 ); diffuseColor.rgb *= uTint; diffuseColor.a = 1.; dn_ = 0.; if ( uDis > 0. ) { dn_ = texture2D( uDet, vLP.xy * .35 + vLP.z * .21 ).r; if ( dn_ < uDis * 1.15 - .1 ) discard; }`,
      fe: `{ vec3 sl_ = normalize( ( viewMatrix * vec4( uSun, 0. ) ).xyz ), vd_ = normalize( vViewPosition ); float nl_ = dot( normal, sl_ ), nv_ = saturate( dot( normal, vd_ ) ), gn_ = 1. - uNight * .7;
if ( sac_ > .5 ) { vec3 ht_ = normalize( vTel + 1e-5 ); ht_ = normalize( ht_ + normal * ( tel_ - .62 ) * .55 );
vec3 h1_ = normalize( sl_ + vd_ ), h2_ = normalize( vec3( -.25, .85, .45 ) + vd_ ); float a_ = dot( ht_, h1_ ), b_ = dot( ht_, h2_ ), s1_ = pow( max( 1. - a_ * a_, 0. ), 90. ), s2_ = pow( max( 1. - ( a_ + .14 ) * ( a_ + .14 ), 0. ), 22. ), s3_ = pow( max( 1. - b_ * b_, 0. ), 42. ); float k_ = smoothstep( -.25, .45, nl_ ) * ( .4 + tel_ );
totalEmissiveRadiance += ( vec3( .16, .15, .14 ) * s1_ * k_ + diffuseColor.rgb * s2_ * 1.25 * k_ + ( diffuseColor.rgb * .9 + .035 ) * s3_ * .55 * tel_ ) * gn_; totalEmissiveRadiance += diffuseColor.rgb * .10 * gn_ + uRim * pow( 1. - nv_, 3. ) * ( .10 + diffuseColor.rgb ) * .5; }
totalEmissiveRadiance += uFC * uFlash * ( .10 + 1.5 * pow( 1. - nv_, 2.2 ) ); if ( uDis > 0. ) totalEmissiveRadiance += vec3( 3., 1.1, .35 ) * smoothstep( .12, 0., dn_ - ( uDis * 1.15 - .1 ) ); }`,
      rep: [['#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nif ( sac_ > .5 ) material.specularColor *= .35;'], ['#include <roughnessmap_fragment>', 'float roughnessFactor = sac_ > .5 ? .62 : vKd > 2.5 ? .12 : vKd > 1.5 ? .7 : .28;'], ['#include <metalnessmap_fragment>', 'float metalnessFactor = vKd > .5 && vKd < 1.5 ? 1. : 0.;'], DIZ('.44', '.46', 'sac_')] });
  },
  /** önizleme: iskeletsiz ağ */
  kur(y, g) { const G = this.geo(y, g); if (!G) return null; const m = new THREE.Mesh(G[0], this.renk(this.mat(), y)); m.material.envMapIntensity = .42; return m; }
};
