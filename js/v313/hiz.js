'use strict';
/* ==================== HIZ: sıkışık dokular, uzak ayrıntı, akışkan orman, kare uyumu ==================== */

/* ---------- donanım karşılaştırmalı yumuşak gölge: 25 okuma yerine 4 ---------- */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace('uniform sampler2D directionalShadowMap[', 'uniform highp sampler2DShadow directionalShadowMap[').replace('float getShadow( sampler2D shadowMap', `float getShadow( highp sampler2DShadow sm_, vec2 sz_, float bias_, float rad_, vec4 c_ ) {
 vec3 q_ = c_.xyz / c_.w; q_.z += bias_; if ( q_.z > 1. ) return 1.; vec2 e_ = abs( q_.xy - .5 ); float k_ = smoothstep( .5, .43, max( e_.x, e_.y ) ); if ( k_ <= 0. ) return 1.;
 if ( rad_ > 1.5 ) { /* portre: geniş ve yumuşak gölge kenarı */ float a_ = 6.2832 * fract( 52.9829 * fract( dot( gl_FragCoord.xy, vec2( .06711, .00584 ) ) ) ), t_ = 0.; for ( int i = 0; i < 12; i ++ ) { float r_ = sqrt( ( float( i ) + .5 ) / 12. ), b_ = a_ + float( i ) * 2.39996; t_ += texture( sm_, vec3( q_.xy + vec2( cos( b_ ), sin( b_ ) ) * r_ * rad_ / sz_, q_.z ) ); } return mix( 1., t_ / 12., k_ ); }
 vec2 o_ = vec2( .9, .38 ) / sz_;
 float s_ = .25 * ( texture( sm_, vec3( q_.xy + o_, q_.z ) ) + texture( sm_, vec3( q_.xy - o_, q_.z ) ) + texture( sm_, vec3( q_.xy + vec2( - o_.y, o_.x ), q_.z ) ) + texture( sm_, vec3( q_.xy + vec2( o_.y, - o_.x ), q_.z ) ) ); return mix( 1., s_, k_ ); }
float getShadow( sampler2D shadowMap`);
/** renk + derinlik hedefi; ışıklar derinliği okur, gölge geçişi renge yazar */
function golgeHedef(s) {
  const rt = new THREE.WebGLRenderTarget(s, s, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }), d = new THREE.DepthTexture(s, s, THREE.UnsignedIntType); d.minFilter = d.magFilter = THREE.LinearFilter; d.compareFunction = THREE.LessEqualCompare; rt.depthTexture = d;
  const renk = rt.texture; let ic = 0; Object.defineProperty(rt, 'texture', { configurable: true, get: () => ic ? renk : d, set() { } }); rt.gec = v => { ic = v; }; ic = 1; return rt;
}

/* ---------- ETC2 sıkıştırıcı: 32 bit piksel -> 4 bit; ekran kartında bir kez kodlanır ---------- */
const Etc = {
  ok: null,
  hazir() {
    if (this.ok !== null) return this.ok; this.ok = false; try {
      const r = Rn.r, gl = r.getContext(); if (!r.extensions.has('WEBGL_compressed_texture_etc')) return false;
      this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { t: { value: null }, lv: { value: 0 }, sz: { value: new THREE.Vector2(1, 1) }, of: { value: 0 } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `precision highp float;precision highp int;uniform highp sampler2D t;uniform int lv;uniform vec2 sz;uniform float of;out vec4 o;
const vec4 T[8]=vec4[8](vec4(2,8,-2,-8),vec4(5,17,-5,-17),vec4(9,29,-9,-29),vec4(13,42,-13,-42),vec4(18,60,-18,-60),vec4(24,80,-24,-80),vec4(33,106,-33,-106),vec4(47,183,-47,-183));
const vec3 L=vec3(.35,.55,.10);vec3 P[16];
float alt(int f,int s,vec3 b,out int tb,out uint ix){float be=1e9;tb=0;ix=0u;for(int k=0;k<8;k++){float e=0.;uint m=0u;for(int i=0;i<16;i++){int x=i>>2,y=i&3;if(((f==0?x:y)>>1)!=s)continue;vec3 d=P[i]-b;float g=dot(d,L);vec4 q=abs(vec4(g)-T[k]);int j=0;float w=q.x;if(q.y<w){w=q.y;j=1;}if(q.z<w){w=q.z;j=2;}if(q.w<w){w=q.w;j=3;}vec3 r=P[i]-clamp(b+T[k][j],0.,255.);e+=dot(r*r,L);m|=uint(j&1)<<uint(i);m|=uint(j>>1)<<uint(i+16);}if(e<be){be=e;tb=k;ix=m;}}return be;}
void main(){ivec2 c=ivec2(gl_FragCoord.xy-vec2(0.,of));int hi=c.x&1;ivec2 bk=ivec2(c.x>>1,c.y)*4;for(int i=0;i<16;i++)P[i]=floor(texelFetch(t,min(bk+ivec2(i>>2,i&3),ivec2(sz)-1),lv).rgb*255.+.5);
float be=1e9;uint H=0u,W=0u;for(int f=0;f<2;f++){vec3 a=vec3(0.),b=vec3(0.);for(int i=0;i<16;i++){if(((f==0?(i>>2):(i&3))>>1)==0)a+=P[i];else b+=P[i];}a*=.125;b*=.125;
ivec3 A=ivec3(clamp(floor(a/255.*31.+.5),0.,31.)),B=ivec3(clamp(floor(b/255.*31.+.5),0.,31.)),D=B-A;bool df=all(greaterThanEqual(D,ivec3(-4)))&&all(lessThanEqual(D,ivec3(3)));vec3 qa,qb;uint h;
if(df){qa=vec3((A<<3)|(A>>2));qb=vec3((B<<3)|(B>>2));uvec3 u=uvec3(A),d=uvec3(D&7);h=(u.r<<27)|(d.r<<24)|(u.g<<19)|(d.g<<16)|(u.b<<11)|(d.b<<8)|2u;}
else{A=ivec3(clamp(floor(a/17.+.5),0.,15.));B=ivec3(clamp(floor(b/17.+.5),0.,15.));qa=vec3(A*17);qb=vec3(B*17);uvec3 u=uvec3(A),d=uvec3(B);h=(u.r<<28)|(d.r<<24)|(u.g<<20)|(d.g<<16)|(u.b<<12)|(d.b<<8);}
int t0,t1;uint i0,i1;float e=alt(f,0,qa,t0,i0)+alt(f,1,qb,t1,i1);if(e<be){be=e;H=h|(uint(t0)<<5)|(uint(t1)<<2)|uint(f);W=i0|i1;}}
uint v=hi==0?H:W;o=vec4(float(v>>24),float((v>>16)&255u),float((v>>8)&255u),float(v&255u))/255.;}` });
      /* kendini sına: kodla, geri oku, karşılaştır */
      const S = 32, px = new Uint8Array(S * S * 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) px.set([x * 8, y * 8, (x ^ y) * 6, 255], (y * S + x) * 4); const q = new THREE.DataTexture(px, S, S); q.generateMipmaps = true; q.minFilter = THREE.LinearMipmapLinearFilter; q.needsUpdate = true; const c = this.doku(this.mip(q, S, S), S, S); q.dispose(); c.minFilter = c.magFilter = THREE.NearestFilter; c.colorSpace = THREE.NoColorSpace; const rt = new THREE.WebGLRenderTarget(S, S, { depthBuffer: false }), m = new THREE.ShaderMaterial({ depthTest: false, uniforms: { t: { value: c } }, vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}' }); while (gl.getError()); Rn.pass(m, rt); const o = new Uint8Array(S * S * 4); r.readRenderTargetPixels(rt, 0, 0, S, S, o); r.setRenderTarget(null); let e = 0; for (let i = 0; i < o.length; i++) if (i % 4 < 3) e += Math.abs(o[i] - px[i]); e /= S * S * 3; this.hata = e; this.ok = e < 14 && !gl.getError(); rt.dispose(); m.dispose(); c.dispose();
    } catch (x) { console.warn('etc', x.message); this.ok = false; } return this.ok;
  },
  /** ara boyları (mip) hazır doku -> sıkışık doku */
  async kod(t, S, S2 = S) { return this.doku(await this.topla(await this.kodla(t, S, S2)), S, S2); },
  doku(m, S, S2) { const c = new THREE.CompressedTexture(m, S, S2, THREE.RGB_ETC2_Format, THREE.UnsignedByteType); c.minFilter = THREE.LinearMipmapLinearFilter; c.magFilter = THREE.LinearFilter; c.colorSpace = THREE.SRGBColorSpace; c.needsUpdate = true; return c; },
  /** bütün boyları tek hedefe kodlar. Oyun sürerken karelere bölünür, açılışta bir kerede biter */
  kodla(t, S, S2) { return this.sira = (this.sira || Promise.resolve()).then(() => this.kodla_(t, S, S2), () => this.kodla_(t, S, S2)); },
  async kodla_(t, S, S2) {
    if (typeof G === 'object' && G.started) await kareSon();
    const L = [], r = Rn.r, u = this.m.uniforms, W = Math.max(1, S >> 2) * 2; let y = 0; for (let a = S, b = S2; ; a = Math.max(1, a >> 1), b = Math.max(1, b >> 1)) { const w = (a + 3 >> 2) * 2, h = b + 3 >> 2; L.push({ y, w, h, a, b }); y += h; if (a === 1 && b === 1) break; }
    const rt = new THREE.WebGLRenderTarget(W, y, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), BUT = Rn.qi ? 98304 : 49152; let kal = BUT; rt.scissorTest = true;
    for (let l = 0; l < L.length; l++) { const q = L[l]; for (let k = 0; k < q.h;) {
      const oyun = typeof G === 'object' && G.started; if (oyun && kal <= 0) { await kareSon(); kal = BUT; } const n = oyun ? Math.min(q.h - k, Math.max(8, Math.floor(kal / q.w))) : q.h - k; kal -= n * q.w;
      const e = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; u.t.value = t; u.lv.value = l; u.sz.value.set(q.a, q.b); u.of.value = q.y; rt.viewport.set(0, q.y, q.w, q.h); rt.scissor.set(0, q.y + k, q.w, n); r.setRenderTarget(rt); Rn.qm.material = this.m; r.render(Rn.qs, Rn.qc); r.setRenderTarget(e); r.autoClear = ac; k += n; } }
    u.t.value = null; return { rt, L };
  },
  async topla(q) { const D = await Geri.oku(q.rt, q.L.map(x => [0, x.y, x.w, x.h])); q.rt.dispose(); let v = 0; for (let i = 0; i < D[0].length; i += 509) v |= D[0][i]; if (!v) { this.ok = false; throw Error(_t('g55kcny', 'etc okunamadı')); } return q.L.map((x, i) => ({ data: D[i], width: x.a, height: x.b })); },
  mip(t, S, S2) {
    const r = Rn.r, old = r.getRenderTarget(), mips = [], rt = new THREE.WebGLRenderTarget(Math.max(1, S >> 2) * 2, Math.max(1, S2 >> 2), { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }), u = this.m.uniforms, gl = r.getContext(); u.t.value = t; Rn.qm.material = this.m;
    for (let l = 0, a = S, b = S2; ; l++, a = Math.max(1, a >> 1), b = Math.max(1, b >> 1)) { const w = a + 3 >> 2, h = b + 3 >> 2; u.lv.value = l; u.sz.value.set(a, b); rt.viewport.set(0, 0, w * 2, h); r.setRenderTarget(rt); r.render(Rn.qs, Rn.qc); const d = new Uint8Array(w * h * 8); gl.readPixels(0, 0, w * 2, h, gl.RGBA, gl.UNSIGNED_BYTE, d); mips.push({ data: d, width: a, height: b }); if (a === 1 && b === 1) break; }
    r.setRenderTarget(old); rt.dispose(); return mips;
  },
  /** katman katman çizilen dizi doku: ciz(i, bağlam) */
  async dizi(R, n, ciz) {
    const c = document.createElement('canvas'); c.width = c.height = R; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; const L = []; for (let i = 0; i < n; i++) { ciz(i, g); const t = new THREE.CanvasTexture(c); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; const q = await this.kodla(t, R, R); L.push(this.topla(q)); t.dispose(); } const M = await Promise.all(L);
    const mips = M[0].map((m, k) => { const q = m.data.length, d = new Uint8Array(q * n); M.forEach((x, i) => d.set(x[k].data, i * q)); return { data: d, width: m.width, height: m.height }; }), t = new THREE.CompressedArrayTexture(mips, R, R, n, THREE.RGB_ETC2_Format, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
  }
};
/** resim -> doku: büyütmez, gerekirse küçültür, olanak varsa sıkıştırır, kaynağı bellekten atar */
async function dokuAc(u, max, o = {}) {
  const b = await fetch(u).then(r => { if (!r.ok) throw Error(u + ' ' + r.status); return r.blob(); }), im = await Isci.resim(b, max, o.etc);
  const t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; if (o.etc && im.width % 4 === 0 && im.height % 4 === 0 && Etc.hazir()) try { const c = await Etc.kod(t, im.width, im.height); c.anisotropy = o.an || 1; t.dispose(); im.close?.(); return c; } catch (e) { console.warn(e.message); }
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = o.an || 1; const w = im.width, h = im.height; t.onUpdate = () => { t.onUpdate = null; t.userData.w = w; im.close?.(); t.source.data = { width: w, height: h }; }; return t;
}

/* ---------- uzak ayrıntı üreticileri ---------- */
const paylas = (g, ix) => { const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(ix.isBufferAttribute ? ix : new THREE.BufferAttribute(g.attributes.position.count > 65535 ? new Uint32Array(ix) : new Uint16Array(ix), 1)); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; return q; };
/** köşe kümeleme: cell boyundaki kutularda tek köşe kalır; köşe verisi ortak, yalnız üçgen listesi yeni */
function seyrelt(g, cell, src = g.index.array) {
  const P = g.attributes.position, N = g.attributes.normal, n = P.count, M = new Map(), key = new Float64Array(n).fill(-1), k0 = 2048; for (const i of src) { if (key[i] >= 0) continue; const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i), A = Math.abs(a), B = Math.abs(b), C = Math.abs(c), ax = A > B && A > C ? (a > 0 ? 0 : 1) : B > C ? (b > 0 ? 2 : 3) : c > 0 ? 4 : 5, k = (((Math.floor(x / cell) + k0) * 4096 + Math.floor(y / cell) + k0) * 4096 + Math.floor(z / cell) + k0) * 6 + ax; key[i] = k; let q = M.get(k); if (!q) M.set(k, q = [0, 0, 0, 0, -1, 1e9]); q[0] += x; q[1] += y; q[2] += z; q[3]++; }
  for (let i = 0; i < n; i++) if (key[i] >= 0) { const q = M.get(key[i]), d = (P.getX(i) - q[0] / q[3]) ** 2 + (P.getY(i) - q[1] / q[3]) ** 2 + (P.getZ(i) - q[2] / q[3]) ** 2; if (d < q[5]) { q[5] = d; q[4] = i; } }
  const out = [], S = new Set(); for (let i = 0; i < src.length; i += 3) { const a = M.get(key[src[i]])[4], b = M.get(key[src[i + 1]])[4], c = M.get(key[src[i + 2]])[4]; if (a === b || b === c || a === c) continue; const l = Math.min(a, b, c), h = Math.max(a, b, c), k = (l * n + (a + b + c - l - h)) * n + h; if (S.has(k)) continue; S.add(k); out.push(a, b, c); } return out;
}
/** büyük ağı parçalara böler, her parçaya uzak ayrıntı verir. o: {b kutu, lod [[uzaklık, küme]…], cast, receive, pos} */
function parcala(g, mat, o) {
  const P = g.attributes.position, ix = g.index.array, G = new Map(), grp = new THREE.Group(), b = o.b; for (let i = 0; i < ix.length; i += 3) { const x = (P.getX(ix[i]) + P.getX(ix[i + 1]) + P.getX(ix[i + 2])) / 3, y = (P.getY(ix[i]) + P.getY(ix[i + 1]) + P.getY(ix[i + 2])) / 3, z = (P.getZ(ix[i]) + P.getZ(ix[i + 1]) + P.getZ(ix[i + 2])) / 3, k = Math.floor(x / b[0]) + ',' + Math.floor(y / b[1]) + ',' + Math.floor(z / b[2]); (G.get(k) || G.set(k, []).get(k)).push(ix[i], ix[i + 1], ix[i + 2]); }
  for (const L of G.values()) { const B = new THREE.Box3(); for (const i of L) B.expandByPoint(_v.set(P.getX(i), P.getY(i), P.getZ(i))); const sp = B.getBoundingSphere(new THREE.Sphere()), gs = [paylas(g, L), ...o.lod.map(l => paylas(g, seyrelt(g, l[1], L)))]; for (const q of gs) { q.boundingSphere = sp; q.boundingBox = B; } const m = new THREE.Mesh(gs[0], mat); if (o.pos) m.position.copy(o.pos); m.castShadow = !!o.cast; m.receiveShadow = !!o.receive; const c = sp.center.clone().add(m.position); World.lodlar.push({ m, c, r: sp.radius, g: gs, d: o.lod.map(l => l[0]), far: o.far || 1e9 }); if (o.cast) { const si = gs[Math.min(gs.length - 1, o.gol ?? 1)].index; golgeAg(m, () => si); } grp.add(m); } return grp;
}
/** gölge geçişinde seyrek üçgen listesi kullan */
function golgeAg(m, ix) { let eski = null; m.onBeforeShadow = (r, ob, c, sc, g) => { eski = g.index; const q = ix(); if (q) g.index = q; }; m.onAfterShadow = (r, ob, c, sc, g) => { if (eski) { g.index = eski; eski = null; } }; }
/** arazi kareleri: iç kısım seyrek, kenar sık; komşularla dikiş açılmaz */
/** aynı öznitelikli, dünyaya oturmuş geometrileri tek geometri yapar; kullanılmayan köşeleri atar */
function birGeo(L) {
  const g = new THREE.BufferGeometry(), I = [], K = []; let n = 0; for (const e of L) { const y = new Map(), x = e.index.array; for (let i = 0; i < x.length; i++) { let v = y.get(x[i]); if (v === undefined) y.set(x[i], v = n++); I.push(v); } K.push([...y.keys()]); }
  for (const k in L[0].attributes) { const a = L[0].attributes[k], t = a.itemSize, b = new a.array.constructor(n * t); let o = 0; L.forEach((e, i) => { const s = e.attributes[k].array; for (const v of K[i]) for (let q = 0; q < t; q++) b[o++] = s[v * t + q]; }); g.setAttribute(k, new THREE.BufferAttribute(b, t, a.normalized)); }
  g.setIndex(I); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
}
function kareLod(n, s, var_) {
  const m = n + 1, o = [], T = (a, b, c) => { if (var_(a, b, c)) o.push(a, b, c); }; for (let j = 0; j < n; j += s) for (let i = 0; i < n; i += s) {
    const id = (x, y) => (j + y) * m + i + x, L = i === 0, R = i + s >= n, U_ = j === 0, D = j + s >= n, p = []; const ek = (x0, y0, dx, dy, ince) => { for (let q = 0; q < s; q += ince ? 1 : s) p.push([x0 + dx * q, y0 + dy * q]); };
    ek(0, 0, 0, 1, L); ek(0, s, 1, 0, D); ek(s, s, 0, -1, R); ek(s, 0, -1, 0, U_); /* saat yönü tersine çevre */
    if (p.length === 4) { T(id(0, 0), id(0, s), id(s, 0)); T(id(s, 0), id(0, s), id(s, s)); continue; }
    const c = [L ? s : R ? 0 : 0, U_ ? s : D ? 0 : 0]; if (!L && !R) c[0] = 0; if (!U_ && !D) c[1] = 0; const k = p.findIndex(q => q[0] === c[0] && q[1] === c[1]), q = p.slice(k).concat(p.slice(0, k)); for (let e = 1; e + 1 < q.length; e++) { const [a, b, d] = [q[0], q[e], q[e + 1]]; if ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) === 0) continue; T(id(...a), id(...b), id(...d)); }
  } return o;
}

/* ==================== AKIŞKAN ORMAN ==================== */
/* Dünyadaki bütün ağaç, kaya ve bitkiler tek listede durur. Her birkaç karede yalnız görünenler
   uzaklığına göre üç kademeye dağıtılır; en uzaktakiler tek çizimde ışıklı resim kartı olur. */
const Orman = {
  tur: [], D: null, say: 0, fr: 0, cp: new THREE.Vector3(1e9, 0, 0), cd: new THREE.Vector3(), son: null,
  kur(scene, q) { this.sc = scene; this.q = q; this.D = q.orman; },
  /** k ad, ms dönüşümler, P: [{g:[yakın, orta], m, gol}], o: {far, kart, seyrek, sinir} */
  ekle(k, ms, P, o) {
    const n = ms.length, M = new Float32Array(n * 16), C = new Float32Array(n * 5); let s0 = null; for (const p of P) { p.g[0].computeBoundingSphere(); const b = p.g[0].boundingSphere; s0 = s0 ? s0.union(b) : b.clone(); }
    ms.forEach((m, i) => { m.toArray(M, i * 16); const s = m.getMaxScaleOnAxis(); _v.copy(s0.center).applyMatrix4(m); C.set([_v.x, _v.y, _v.z, s0.radius * s, hash2(i, n + k.length)], i * 5); });
    const T = { k, n, M, C, o, r1: s0.radius, L: new Int8Array(n), P: P.map(p => p.g.map((g, l) => { const im = new THREE.InstancedMesh(g, !l && p.m0 || p.m, n); im.count = 0; im.visible = false; im.frustumCulled = false; im.receiveShadow = true; im.gol = p.gol && this.q.shadow > 0; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.gs = 0; if (im.gol) { let e = 0; im.onBeforeShadow = () => { e = im.count; im.count = im.gs; }; im.onAfterShadow = () => { im.count = e; }; } this.sc.add(im); return im; })) }; this.tur.push(T); return T;
  },
  /** kart ormanı: karolar pişirilir, tek örneklemeli ağ */
  kartlar(list) {
    const n = this.tur.reduce((a, t) => a + (t.o.kart !== undefined ? t.n : 0), 0), g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); const a = this.ka = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * 4), 4), b = this.kb = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, n) * 2), 2); a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ip', a); g.setAttribute('iq', b); g.instanceCount = 0;
    const A = this.pisir(list), W = World, m = new THREE.ShaderMaterial({ alphaToCoverage: !!this.q.msaa, defines: Object.assign({ N: list.length }, this.q.msaa ? { A2C: 1 } : {}), uniforms: { t: { value: A.t }, bx: { value: A.bx }, sunC: W.gsun ||= { value: new THREE.Color() }, amb: W.gamb ||= { value: new THREE.Color() }, gnd: W.ggnd = { value: new THREE.Color() }, fogC: { value: W.fog.color }, fr: W.gfr ||= { value: V3(40, 420, 0) }, uSun: U.uSun, uDet: U.uDet, uTime: U.uTime, uWind: U.uWind },
      vertexShader: `attribute vec4 ip;attribute vec2 iq;uniform vec4 bx[N];uniform sampler2D uDet;uniform float uTime,uWind;varying vec2 u;varying float fd,cs,rn;varying vec3 X,Y,Z;varying vec2 q;void main(){int i=int(iq.x+.5);vec4 b=bx[i];vec3 c=ip.xyz,v=normalize(cameraPosition-c-vec3(0.,b.y*ip.w*.5,0.)),up=normalize(mix(vec3(0.,1.,0.),cross(v,normalize(cross(vec3(0.,1.,0.),v))),smoothstep(.15,.85,abs(v.y))));vec3 r=normalize(cross(up,v));q=position.xy;float s=iq.y<.5?-1.:1.;vec3 p=c+r*q.x*b.x*ip.w+up*mix(b.z,b.y,q.y)*ip.w;p.x+=sin(uTime*1.3+c.x*.2+c.z*.13)*q.y*.10*uWind;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;fd=-m.z;u=vec2((iq.x+.5+q.x*s*.492)/float(N),q.y);X=r;Y=up;Z=v;rn=iq.y;cs=texture2D(uDet,c.xz*.0021+vec2(uTime*.0035,uTime*.0016)).g;}`,
      fragmentShader: `uniform sampler2D t;uniform vec3 sunC,amb,gnd,fogC,fr,uSun;varying vec2 u,q;varying float fd,cs,rn;varying vec3 X,Y,Z;void main(){vec4 c=texture2D(t,u);
#ifdef A2C
float a=clamp((c.a-.42)/max(fwidth(c.a),.10)+.5,0.,1.);if(a<.05)discard;
#else
if(c.a<.40)discard;float a=1.;
#endif
vec3 k=c.rgb/max(c.a,.01);k*=k*(.6+.4*k)*(1.16+.28*fract(rn*7.3));vec3 n=normalize(X*q.x*1.1+Y*(q.y*1.7-.55)+Z*.65);float d=smoothstep(-.32,.95,dot(n,uSun));k*=(sunC*d*mix(.62,1.04,smoothstep(.36,.62,cs))+mix(gnd,amb,n.y*.5+.5))*.3183*mix(.84,1.10,smoothstep(0.,.6,q.y));float f=smoothstep(fr.x,fr.y,fd);gl_FragColor=vec4(mix(k,fogC,f*f*.96),a);}` });
    this.km = new THREE.Mesh(g, m); this.km.frustumCulled = false; this.km.visible = false; this.sc.add(this.km);
  },
  /** taç hangi yandan bakınca en dolgun: kart o açıdan çekilir */
  dolgun(g) {
    const a = g.attributes.position; let y0 = 1e9, y1 = -1e9, r = 0, en = -1, ea = 0; for (let k = 0; k < a.count; k++) { const y = a.getY(k); y0 = Math.min(y0, y); y1 = Math.max(y1, y); r = Math.max(r, Math.hypot(a.getX(k), a.getZ(k))); }
    for (let q = 0; q < 12; q++) { const t = q / 12 * TAU, c = Math.cos(t), s = Math.sin(t), H = new Uint8Array(14 * 14); let n = 0; for (let k = 0; k < a.count; k += 2) { const x = clamp((((a.getX(k) * c + a.getZ(k) * s) / r) * .5 + .5) * 14 | 0, 0, 13), y = clamp((a.getY(k) - y0) / (y1 - y0 || 1) * 14 | 0, 0, 13); if (++H[y * 14 + x] === 3) n += 1 + (x > 3 && x < 10 ? 1 : 0); } if (n > en) { en = n; ea = t; } } return ea;
  },
  /** ağaçların düz ışıkta resmini çeker: [{P, box}] */
  pisir(list) {
    const r = Rn.r, w = this.q.kart || 128, h = Math.round(w * 1.5), n = list.length, rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }), at = new THREE.WebGLRenderTarget(w * n, h, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }), s = new THREE.Scene(), cam = new THREE.OrthographicCamera(), bx = [], cc = r.getClearColor(new THREE.Color()).clone(), ca = r.getClearAlpha(), rim = U.uRim.value.clone(), sun = U.uSun.value.clone(), ac = r.autoClear, sh = r.shadowMap.enabled, tm = U.uTime.value, ni = U.uNight.value, wi = U.uWind.value, pl = U.uPl.value.clone();
    s.add(new THREE.HemisphereLight(0xffffff, 0xb8b4a8, PI)); U.uRim.value.setRGB(0, 0, 0); U.uSun.value.set(0, -1, 0); U.uNight.value = 0; U.uWind.value = 0; U.uTime.value = 0; U.uPl.value.set(1e5, 1e5, 1e5); r.shadowMap.enabled = false; r.autoClear = true;
    const cp = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: rt.texture } }, vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D t;void main(){vec4 c=texture2D(t,u);c.a=clamp(c.a,0.,1.);gl_FragColor=vec4(pow(clamp(c.rgb,0.,1.),vec3(.4545))*1.,1.)*c.a;}' });
    list.forEach((L, i) => { const add = [], G2 = L.P.map(p => !L.tam && p.g[1] || p.g[0]), ac_ = this.dolgun(G2[1] || G2[0]), ca_ = Math.cos(ac_), sa_ = Math.sin(ac_); let R = 0, y0 = 1e9, y1 = -1e9; L.P.forEach((p, j) => { const g = G2[j], a = g.attributes.position; for (let k = 0; k < a.count; k++) { const y = a.getY(k); R = Math.max(R, Math.abs(a.getX(k) * ca_ + a.getZ(k) * sa_)); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const m = new THREE.Mesh(g, p.m); m.rotation.y = ac_; m.updateMatrixWorld(true); s.add(m); add.push(m); }); R *= .97; y0 = Math.max(y0, -.4); bx.push(new THREE.Vector4(R, y1, y0, 0)); Object.assign(cam, { left: -R, right: R, bottom: y0, top: y1, near: .1, far: 200 }); cam.position.set(0, 0, 100); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); r.setClearColor(L.c, 0); r.setRenderTarget(rt); r.render(s, cam); for (const m of add) s.remove(m); at.viewport.set(i * w, 0, w, h); r.autoClear = false; Rn.pass(cp, at); r.autoClear = true; });
    r.setRenderTarget(null); r.setClearColor(cc, ca); r.autoClear = ac; r.shadowMap.enabled = sh; U.uRim.value.copy(rim); U.uSun.value.copy(sun); U.uNight.value = ni; U.uWind.value = wi; U.uTime.value = tm; U.uPl.value.copy(pl); rt.dispose(); cp.dispose(); return { t: at.texture, bx };
  },
  /** görünenleri dağıt */
  adim(cam, pl, zor) {
    this.fr++; cam.getWorldDirection(_v2); const mv = this.cp.distanceToSquared(cam.position); if (!zor && this.fr < 14 && mv < 2.2 && this.cd.dot(_v2) > .9965) return; if (!zor && this.fr < 3 && this.cd.dot(_v2) > .97) return; /* ani dönüşte beklemez */ this.fr = 0; this.cp.copy(cam.position); this.cd.copy(_v2); Goz.kur(cam); const gk = Goz.v;
    const E = cam.matrixWorld.elements, cx = cam.position.x, cy = cam.position.y, cz = cam.position.z, rx = E[0], ry = E[1], rz = E[2], ux = E[4], uy = E[5], uz = E[6], fx = _v2.x, fy = _v2.y, fz = _v2.z, ty = Math.tan(cam.fov * PI / 360) , tx = ty * cam.aspect, mx = tx * 1.12 + .12, my = ty * 1.12 + .12, sx = Math.hypot(1, mx), sy = Math.hypot(1, my), K = Rn.yk ? Rn.yk.uz : 1, D = this.D, d0 = D[0] * K, d1 = D[1] * K, fk = (this.q.far || 1) * (.6 + .4 * K), SH = this.q.shadow ? Rn.golR || 34 : 0, px = pl.x, pz = pl.z; let nk = 0, top = 0; const ka = this.ka?.array, kb = this.kb?.array;
    for (const T of this.tur) {
      const { n, M, C, L, o } = T, far = o.far * fk, kart = o.kart !== undefined, dA = o.d0 ? o.d0 * K : d0, dB = kart ? d1 : 1e9; let any = 0;
      for (let i = 0; i < n; i++) { const j = i * 5, dx = C[j] - cx, dy = C[j + 1] - cy, dz = C[j + 2] - cz, r = C[j + 3]; L[i] = -1; const d2 = dx * dx + dy * dy + dz * dz, lim = o.sey ? far * (.38 + .62 * C[j + 4]) : far; if (d2 > (lim + r) * (lim + r)) continue; const ax = C[j] - px, az = C[j + 2] - pz, gol = SH && ax * ax + az * az < (SH + r) * (SH + r) && o.gol; let v = 1; const z = dx * fx + dy * fy + dz * fz; if (z < -r || Math.abs(dx * rx + dy * ry + dz * rz) > z * mx + r * sx || Math.abs(dx * ux + dy * uy + dz * uz) > z * my + r * sy) v = 0; if (!v && !(gol && Goz.gor(gk.set(C[j], C[j + 1], C[j + 2]), r, 1))) continue; const d = Math.sqrt(d2) - r * .4; let l = d < dA ? 0 : d < dB ? 1 : 2; if (!v) l = 1; L[i] = l | (gol ? 4 : 0) | (v ? 0 : 8); any = 1; if (l === 2) { const e = i * 16; ka[nk * 4] = M[e + 12]; ka[nk * 4 + 1] = M[e + 13]; ka[nk * 4 + 2] = M[e + 14]; ka[nk * 4 + 3] = C[j + 3] / T.r1; kb[nk * 2] = o.kart; kb[nk * 2 + 1] = C[j + 4]; nk++; } }
      for (const p of T.P) for (let l = 0; l < p.length; l++) { const im = p[l]; if (!any) { im.visible = false; im.count = 0; continue; } const A = im.instanceMatrix.array, tek = p.length === 1; let c = 0; for (let pass = 0; pass < 2; pass++) { for (let i = 0; i < n; i++) { const q = L[i]; if (q < 0) continue; const lv = q & 3; if (tek ? lv === 2 : lv !== l) continue; if ((pass === 0) !== (q >= 4)) continue; const e = i * 16, f = c * 16; for (let t = 0; t < 16; t++) A[f + t] = M[e + t]; c++; } if (!pass) im.gs = c; } im.count = c; im.visible = c > 0; im.castShadow = im.gol && im.gs > 0; if (c) { const a = im.instanceMatrix; a.clearUpdateRanges ? (a.clearUpdateRanges(), a.addUpdateRange(0, c * 16)) : (a.updateRange.count = c * 16); a.needsUpdate = true; top += c; } }
    }
    if (this.km) { this.km.visible = nk > 0; this.km.geometry.instanceCount = nk; if (nk) for (const [a, w] of [[this.ka, 4], [this.kb, 2]]) { a.clearUpdateRanges ? (a.clearUpdateRanges(), a.addUpdateRange(0, nk * w)) : (a.updateRange.count = nk * w); a.needsUpdate = true; } } this.say = top; this.nk = nk;
  }
};

/* ==================== KARE UYUMU ==================== */
/* Görüntü önce ayrıntıdan kısar, çözünürlüğe en son ve az dokunur; bulanıklaşma yerine sadeleşir. */
const Uyum = {
  k: 0, ft: 16, n: 0, iyi: 0, kotu: 0, sb: 0, geciken: 0, toplam: 0,
  B: [{ uz: 1, s: 1, g: 1, c: 1 }, { uz: .8, s: 1, g: 2, c: .75 }, { uz: .65, s: .9, g: 3, c: .5, sade: 1 }, { uz: .5, s: .8, g: 4, c: .35, sade: 1 }, { uz: .42, s: .7, g: 0, c: .25, sade: 1 }],
  uygula() { const b = this.B[this.k], z = Rn.yk = Pil.din ? this.B[Math.max(this.k, 1)] : b, s = b.s * (Pil.din > 1 ? .87 : 1); if (Math.abs(Rn.scale - s) > .01) { Rn.scale = s; Rn.resize(); } Orman.fr = 99; return z; },
  /** istenen kare hızı değişti: ölçüm baştan başlar, eski hızın süresi yeni hıza suç yazmasın */
  gec(ms, koru = false) {
    this.ft = ms; this.n = this.geciken = this.sb = this.toplam = 0;
    /* Aralıklı dokunuşlarla 30 ve 60 arasında gidip gelirken tamamlanmış ölçümler kalsın. */
    if (!koru) this.iyi = this.kotu = 0;
  },
  adim(real) {
    /* Pil için bilerek seyreltilen kareler yük ölçümüne girmez. */
    if (Pil.hd === 20) return;
    if (document.hidden || real > .24 || UI.cur || Cine.on || !G.started) { this.gec(1000 / Pil.hd); return; }
    const ms = real * 1000;
    this.toplam += ms;
    if (ms > (Pil.hd === 30 ? 48 : 35)) this.geciken++;
    if (Math.abs(ms - 1000 / 30) < 4.5) this.sb++;
    if (++this.n < 30) return;
    /* Kısa ve uzun karelerin ortalaması ekranın gerçek hızını verir. Telefonun
       30 kare sınırını tek bir gecikme veya düzensiz yavaşlamadan ayır. */
    const sure = this.toplam;
    this.ft = sure / this.n;
    const sabit30 = this.sb >= this.n * .86 && Math.abs(this.ft - 1000 / 30) < 1;
    const esik = Pil.hd === 30 || sabit30 ? 41 : 21.5;
    // Ortalama iyi görünse bile sıkça kaçan kareleri hesaba kat. Tek gecikmede çözünürlüğe dokunma.
    const yogun = this.geciken >= 6;
    this.n = this.geciken = this.sb = this.toplam = 0;
    if (this.ft > esik || yogun) {
      this.iyi = 0;
      if (++this.kotu >= (yogun ? 2 : 3) && this.k < this.B.length - 1) { this.k++; this.kotu = 0; this.uygula(); }
      return;
    }
    this.kotu = 0;
    if (this.k && this.ft < esik * .86) {
      /* Kararlı 12 saniyeden sonra bir basamak geri al. Geçmiş düşüşler iyileşmeyi engellemez. */
      this.iyi += sure;
      if (this.iyi >= 12000) { this.k--; this.iyi = 0; this.uygula(); }
    } else this.iyi = 0;
  }
};
/** uzun süredir görünmeyen modellerin dokularını ve ağlarını bellekten atar */
const Supur = {
  t: 0,
  adim(dt) { this.t += dt; if (this.t < 20) return; this.t = 0; const now = performance.now(), v = new Set(); const bak = o => { const m = o.material; if (m) { const u = m.userData?.uni; if (m.map) v.add(m.map); if (u?.uNR?.value) v.add(u.uNR.value); if (o.isSkinnedMesh || o.isMesh) v.add(o.geometry.attributes.position); } }; Rn.scene.traverse(bak); if (typeof Stage !== 'undefined' && Stage.s) Stage.s.traverse(bak);
    for (const n in Mdl.c) { const e = Mdl.c[n], t = e.t; if (!t) continue; if (v.has(t.tx) || v.has(t.lods[0].attributes.position) || Mdl.tut?.has(n)) { e.son = now; continue; } if (now - (e.son ||= now) < 75000) continue; for (const c of [_hg, _opG]) for (const k in c) if (c[k][0]?.attributes.position === t.lods[0].attributes.position) { c[k].forEach(g => g.dispose()); delete c[k]; } Mdl.birak(t); delete Mdl.c[n]; } }
};
