'use strict';
/* ---------- ortak uniformlar ve malzeme yamaları ---------- */
const U = {
  uTime: { value: 0 }, uKes: { value: 0 }, uDet: { value: null }, uWind: { value: 1 }, uPl: { value: V3() }, uSun: { value: V3(0, 1, 0) },
  uRim: { value: new THREE.Color(.5, .7, 1) }, uNight: { value: 0 }, uHM: { value: null }, uCM: { value: null }, uCam: { value: V3() },
  uTa: { value: null }, uTn: { value: null }, uOt: { value: null }, uIslak: { value: 0 }
};
/* yumuşak, çizgi film tadında ışık geçişi ve uzağa doğru yumuşayan sis */
THREE.ShaderChunk.lights_lambert_pars_fragment = THREE.ShaderChunk.lights_lambert_pars_fragment
  .replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = smoothstep( -.32, .95, dot( geometryNormal, directLight.direction ) );');
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
#ifndef FOGK
#define FOGK 1.0
#endif
float fogFactor = smoothstep( fogNear, fogFar * FOGK, vFogDepth ); fogFactor *= fogFactor * FOGK > 1.0 ? .82 : .96;
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, clamp( fogFactor, 0., .96 ) );
#endif`;

const WP_VS = `
vec4 wp_ = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
wp_ = instanceMatrix * wp_;
#endif
vWP = ( modelMatrix * wp_ ).xyz;`;

const PATCH = new WeakMap();
function patch(mat, o) {
  PATCH.set(mat, o);
  mat.defines = Object.assign(mat.defines || {}, o.def || {});
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uni || {}, mat.userData.uni || {});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime,uWind; uniform vec3 uPl; varying vec3 vWP;\n' + (o.vp || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vb || ''))
      .replace('#include <project_vertex>', (o.vpre || '') + '\n#include <project_vertex>\n' + WP_VS + (o.va || ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime,uNight; uniform vec3 uPl,uSun,uRim; uniform sampler2D uDet; varying vec3 vWP;\n' + (o.fp || ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.fc || ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.fe || ''));
    for (const [a, b] of o.rep || []) s.fragmentShader = s.fragmentShader.replace(a, b);
    if (o.noflip) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
  };
  mat.customProgramCacheKey = () => o.key + JSON.stringify(o.def || {});
  return mat;
}
/* Pişmiş doku dizisi: 0 çim 1 yaprak 2 yol 3 kum 4 kar 5 kül 6 kaya 7 parke 8 huş 9 kabuk 10 ulukabuk 11 ahşap */
const LAY = { cim: 0, yaprak: 1, yol: 2, kum: 3, kar: 4, kul: 5, kaya: 6, parke: 7, hus: 8, kabuk: 9, uluk: 10, ahsap: 11 };
const Doku = {
  async load(low) {
    const one = (c, s) => { const t = new THREE.DataArrayTexture(new Uint8Array(c), 1, 1, 1); if (s) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }; U.uTa.value = one([150, 150, 150, 255], 1); U.uTn.value = one([128, 128, 128, 255]); const R = low ? 256 : 512;
    const arr = async (u, srgb) => { const b = await fetch(u).then(r => { if (!r.ok) throw Error(u); return r.blob(); }), im = await createImageBitmap(b); if (srgb && Etc.hazir()) try { const t = await Etc.dizi(R, 12, (i, g) => g.drawImage(im, 0, i * im.width, im.width, im.width, 0, 0, R, R)); t.anisotropy = low ? 1 : 2; im.close?.(); return t; } catch (e) { console.warn(e.message); } const c = document.createElement('canvas'); c.width = R; c.height = R * 12; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; for (let i = 0; i < 12; i++) g.drawImage(im, 0, i * im.width, im.width, im.width, 0, i * R, R, R); const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, R, R * 12).data.buffer), R, R, 12); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = low ? 1 : 2; t.needsUpdate = true; t.onUpdate = () => { t.onUpdate = null; t.image.data = null; }; im.close?.(); return t; };
    const card = u => dokuAc(u, 2048, { an: low ? 1 : 4 });
    const [a, n, y, o] = await Promise.all([arr('assets/doku_a.webp', 1), arr('assets/doku_n.webp'), card('assets/yaprak.webp'), card('assets/ot.webp')]); U.uTa.value = a; U.uTn.value = n; this.leaf = y; U.uOt.value = o;
  }
};
/* üç yüzlü ya da boru eşlemeli doku: tx = (katman+1, u, v) */
const TX_FP = `uniform highp sampler2DArray uTa,uTn; varying vec3 vTx,vLP,vLN; varying vec2 vTu; vec3 tn_, kr_;`,
  TX_VP = 'attribute vec3 tx; varying vec3 vTx,vLP,vLN; varying vec2 vTu;', TX_VB = 'vTx = tx; vLP = position; vLN = normal; vTu = uv;',
  /* 90: billur. İçi bakışa göre kayan çatlaklı, yüzleri ayrı tonda, kenarı ışık tutan taş */
  TX_FC = `tn_ = vec3( 0. ); kr_ = vec3( 0. );
if ( vTx.x > 80. ) { vec3 kv_ = normalize( cameraPosition - vWP ), kn_ = normalize( cross( dFdx( vWP ), dFdy( vWP ) ) ), kr2_ = refract( - kv_, kn_, .74 ); float ku_ = vTu.x * 6., kf_ = fract( sin( floor( ku_ ) * 12.9898 + floor( vLP.x * .5 + 9. ) ) * 43758.5453 ), ke_ = smoothstep( .84, .98, abs( fract( ku_ ) - .5 ) * 2. ), kq_ = pow( 1. - abs( dot( kv_, kn_ ) ), 2.5 );
 vec3 k1_ = vLP + kr2_ * .35, k2_ = vLP + kr2_ * 1.1; float ki_ = texture2D( uDet, vec2( k1_.x + k1_.z, k1_.y * .45 ) * .55 ).r, kj_ = texture2D( uDet, vec2( k2_.z - k2_.x, k2_.y * .5 + 3. ) * .34 ).g; float kc_ = smoothstep( .5, .62, ki_ ) * ( 1. - smoothstep( .62, .74, ki_ ) ), kd_ = smoothstep( .38, .7, kj_ );
 diffuseColor.rgb *= mix( .34, 1.15, kf_ * .55 + kd_ * .45 ) + ke_ * .5; kr_ = vColor.rgb * ( kq_ * .55 + ke_ * .22 + kc_ * .22 + kd_ * vTu.y * .16 ) * ( 1. + uNight * .9 ); } else
if ( vTx.x > .5 ) { float l_ = floor( vTx.x + .5 ) - 1.; vec3 q_ = vLP * vTx.z, dx_ = dFdx( q_ ), dy_ = dFdy( q_ ); vec4 a_, n_;
 if ( vTx.y > .001 ) { vec2 u_ = vec2( vTu.x * vTx.y, - vTu.y * vTx.z ), ux_ = dFdx( u_ ), uy_ = dFdy( u_ ); a_ = textureGrad( uTa, vec3( u_, l_ ), ux_, uy_ ); n_ = textureGrad( uTn, vec3( u_, l_ ), ux_, uy_ ) * 2. - 1.; vec3 px_ = dFdx( vWP ), py_ = dFdy( vWP ), N_ = normalize( cross( px_, py_ ) ), T_ = cross( py_, N_ ) * ux_.x + cross( N_, px_ ) * uy_.x, B_ = cross( py_, N_ ) * ux_.y + cross( N_, px_ ) * uy_.y; float iv_ = inversesqrt( max( max( dot( T_, T_ ), dot( B_, B_ ) ), 1e-20 ) ); tn_ = ( T_ * n_.x - B_ * n_.y ) * iv_; }
 else { vec3 w_ = pow( abs( normalize( vLN ) ), vec3( 4. ) ); w_ /= w_.x + w_.y + w_.z; a_ = vec4( 0. ); n_ = a_; vec4 m_;
  if ( w_.x > .02 ) { a_ += w_.x * textureGrad( uTa, vec3( q_.z, - q_.y, l_ ), vec2( dx_.z, - dx_.y ), vec2( dy_.z, - dy_.y ) ); m_ = textureGrad( uTn, vec3( q_.z, - q_.y, l_ ), vec2( dx_.z, - dx_.y ), vec2( dy_.z, - dy_.y ) ) * 2. - 1.; n_ += w_.x * m_; tn_ += w_.x * vec3( 0., m_.y, m_.x ); }
  if ( w_.y > .02 ) { a_ += w_.y * textureGrad( uTa, vec3( q_.xz, l_ ), dx_.xz, dy_.xz ); m_ = textureGrad( uTn, vec3( q_.xz, l_ ), dx_.xz, dy_.xz ) * 2. - 1.; n_ += w_.y * m_; tn_ += w_.y * vec3( m_.x, 0., - m_.y ); }
  if ( w_.z > .02 ) { a_ += w_.z * textureGrad( uTa, vec3( q_.x, - q_.y, l_ ), vec2( dx_.x, - dx_.y ), vec2( dy_.x, - dy_.y ) ); m_ = textureGrad( uTn, vec3( q_.x, - q_.y, l_ ), vec2( dx_.x, - dx_.y ), vec2( dy_.x, - dy_.y ) ) * 2. - 1.; n_ += w_.z * m_; tn_ += w_.z * vec3( m_.x, m_.y, 0. ); } }
 diffuseColor.rgb *= a_.rgb * 1.9; } else`,
  TX_FE = 'totalEmissiveRadiance += kr_; if ( vTx.x > .5 && vTx.x < 80. ) normal = normalize( normal + mat3( viewMatrix ) * tn_ * .85 );';
/* süzülen bulut gölgeleri */
const CLOUD_FC = `
float cs_ = texture2D( uDet, vWP.xz * .0021 + vec2( uTime * .0035, uTime * .0016 ) ).g;
diffuseColor.rgb *= mix( .66, 1.06, smoothstep( .36, .62, cs_ ) );`;

/* kamerayla oyuncu arasına giren yaprak ve gövde noktalanarak açılır */
const gorFC = (a, b) => `{ vec3 co_ = uPl + vec3( 0., 1.1, 0. ) - cameraPosition, cp_ = vWP - cameraPosition; float cl_ = length( co_ ); if ( cl_ < 16. ) { float ct_ = dot( cp_, co_ ) / ( cl_ * cl_ ); if ( ct_ < .97 ) { float cr_ = length( cp_ - co_ * clamp( ct_, 0., 1. ) ), ck_ = smoothstep( ${a.toFixed(2)}, ${b.toFixed(2)}, cr_ ); if ( ck_ < fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) + .02 ) discard; } } }`;

/* gövdeler boydan boya açılır: yalnız yatay uzaklığa bakılır */
const govFC = `{ vec3 co_ = uPl - cameraPosition, cp_ = vWP - cameraPosition; float cl_ = dot( co_.xz, co_.xz ); if ( cl_ < 256. && cl_ > 1. ) { float ct_ = dot( cp_.xz, co_.xz ) / cl_; if ( ct_ < .93 ) { float cr_ = length( cp_.xz - co_.xz * clamp( ct_, 0., 1. ) ), ck_ = max( min( smoothstep( .5, 1.5, cr_ ), smoothstep( .7, 3.2, length( cp_ ) ) ), smoothstep( 5., 8., vWP.y - uPl.y ) ); if ( ck_ < fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) + .02 ) discard; } } }`;

/* Kaya, çadır, kök kamerayla oyuncunun arasına girince ortası açılan ikinci malzeme. Ayağın altındaki zemin açılmaz.
   Yalnız araya giren parçaya ve yalnız o sırada takılır (Kes), öbür zamanlar hiçbir ek yükü yoktur. */
const kesFC = `if ( uKes > .01 ) { vec3 co_ = uPl + vec3( 0., 1.25, 0. ) - cameraPosition, cp_ = vWP - cameraPosition; float cl_ = length( co_ ), ct_ = dot( cp_, co_ ) / ( cl_ * cl_ ); if ( ct_ < .985 ) { float cr_ = length( cp_ - co_ * clamp( ct_, 0., 1. ) ), cg_ = uKes * ( .16 + .84 * clamp( ct_, 0., 1. ) ), ck_ = max( smoothstep( 1.05 * cg_, 2.2 * cg_, cr_ ), smoothstep( .62, .22, vWP.y - uPl.y ) ); if ( ck_ < fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) + .02 ) discard; } }`;
function kesik(mat) {
  const o = PATCH.get(mat); if (!o) return null; const ud = mat.userData; mat.userData = {}; const m = mat.clone(); mat.userData = ud; m.userData = ud;
  return patch(m, Object.assign({}, o, { key: o.key + 'K', fp: 'uniform float uKes;' + (o.fp || ''), fc: kesFC + (o.fc || '') }));
}

/* Dekor malzemesi: köşe rengi + ışıma */
function propMat(o = {}) {
  return patch(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, o.mat || {})), {
    key: 'prop' + (o.sway || 0) + (o.fogk || 1) + (o.glow || 1) + (o.gor ? 'g' + o.gor : ''), def: o.fogk ? { FOGK: o.fogk.toFixed(1) } : {},
    vp: 'attribute float emi; varying float vEmi;' + TX_VP,
    vb: 'vEmi = emi;' + TX_VB + (o.sway ? `
#ifdef USE_INSTANCING
vec4 ip_ = instanceMatrix * vec4( 0., 0., 0., 1. );
#else
vec4 ip_ = vec4( 0. );
#endif
float sw_ = position.y * ${o.sway.toFixed(3)} * uWind;
transformed.x += sin( uTime * 1.3 + ip_.x * .2 + ip_.z * .13 ) * sw_ + sin( uTime * 4. + position.y * 2. + position.x * 3. ) * sw_ * .25;
transformed.z += cos( uTime * 1.1 + ip_.x * .15 ) * sw_ * .7;` : ''),
    fp: 'varying float vEmi;' + TX_FP, fc: (o.gor === 2 ? gorFC( .8, 2.2 ) : o.gor ? govFC : '') + CLOUD_FC + TX_FC + `
diffuseColor.rgb *= .82 + .36 * texture2D( uDet, vWP.xz * .11 + vWP.y * .13 ).r;`,
    fe: TX_FE + `totalEmissiveRadiance += vColor.rgb * vEmi * ${(o.glow || 1).toFixed(2)};`
  });
}
/* Yaprak kartları */
function leafMat(tex, o = {}) {
  return patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: tex, alphaTest: .36, side: THREE.DoubleSide, alphaToCoverage: !!o.a2c }), {
    noflip: 1, key: 'leaf' + (o.a2c ? 'c' : '') + (o.dal ? 'd' : '') + (o.fogk || 1) + (o.big || 0) + (o.glow || 0), def: o.fogk ? { FOGK: o.fogk.toFixed(1) } : {},
    vp: 'attribute float emi; varying float vEmi;',
    vb: `vEmi = emi;
#ifdef USE_INSTANCING
vec4 ip_ = instanceMatrix * vec4( 0., 0., 0., 1. );
#else
vec4 ip_ = vec4( 0. );
#endif
float s1_ = ${o.dal ? 'sin( uTime * .8 + position.x * .06 + position.z * .05 + position.y * .03 ) * .07 * uWind' : 'sin( uTime * 1.3 + ip_.x * .2 + ip_.z * .13 ) * position.y * .012 * uWind'};
transformed.x += s1_ * ${(o.big || 1).toFixed(1)} + sin( uTime * 3.1 + position.x * 2.3 + position.y * 1.7 ) * .045 * ${(o.big || 1).toFixed(1)} * uWind;
transformed.y += sin( uTime * 2.3 + position.z * 2.9 ) * .035 * ${(o.big || 1).toFixed(1)} * uWind;`,
    fp: 'varying float vEmi;',
    fc: gorFC( .9, 2.6 ) + (o.a2c ? 'diffuseColor.a = clamp( ( diffuseColor.a - .42 ) / max( fwidth( diffuseColor.a ), .08 ) + .5, 0., 1. );' : '') + CLOUD_FC,
    fe: `float bk_ = pow( max( dot( normalize( vWP - cameraPosition ), uSun ), 0. ), 3. );
totalEmissiveRadiance += diffuseColor.rgb * ( ( .16 + bk_ * .8 ) * ( 1. - uNight ) + vEmi + ${(o.glow || 0).toFixed(2)} * uNight );`
  });
}
/* Canlı malzemesi: kenar ışığı, vuruş parlaması, çözülme */
function heroMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  const uni = { uFlash: { value: 0 }, uDis: { value: 0 }, uGlow: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uFC: { value: new THREE.Color(1, .9, .8) } };
  m.userData.uni = uni;
  return patch(m, {
    key: 'hero', vp: 'attribute float emi; varying float vEmi;' + TX_VP, vb: 'vEmi = emi;' + TX_VB,
    fp: 'varying float vEmi;' + TX_FP + ' uniform float uFlash,uDis,uGlow; uniform vec3 uTint,uFC;',
    fc: TX_FC + ` diffuseColor.rgb *= 1.;
diffuseColor.rgb *= uTint;
float dn_ = 0.;
if ( uDis > 0. ) { dn_ = texture2D( uDet, vLP.xy * .35 + vLP.z * .21 ).r; if ( dn_ < uDis * 1.15 - .1 ) discard; }`,
    fe: TX_FE + `float rim_ = pow( 1. - max( dot( normal, normalize( vViewPosition ) ), 0. ), 2.6 );
totalEmissiveRadiance += uRim * rim_ * ( .35 + .65 * max( normal.y, 0. ) ) * .8;
totalEmissiveRadiance += vColor.rgb * vEmi * uGlow;
totalEmissiveRadiance = mix( totalEmissiveRadiance, uFC, uFlash );
if ( uDis > 0. ) totalEmissiveRadiance += vec3( 3., 1.1, .35 ) * smoothstep( .12, 0., dn_ - ( uDis * 1.15 - .1 ) );`
  });
}
