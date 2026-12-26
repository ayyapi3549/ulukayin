'use strict';
/* ==================== KANAT ALEVİ VE KANAT ÇARKI ==================== */
/* Alev: kanadın kemiklerine bağlı dilimler; kanat çırpınca, koşunca, uçunca arkaya yatar. Kanat başına tek çizim.
   Çark: sırtta ters yöne dönen iki halka, yazı kuşağı ve sekiz köşeli yıldız; kahraman başına tek çizim.
   Çark savaşırken dolar, dolunca kanadın kendi gücünü salar. Kanat yıldızı çarkı büyütür ve hızlandırır. */
const KAR_ = { gunes: ['#ffcf5c', '#ff6a12'], turkuaz: ['#6cf5e4', '#0682cc'], zumrut: ['#a8f56a', '#0a9c50'], gokk: ['#a4dcff', '#2470ff'], kizil: ['#ff9a68', '#dc0a28'], kork: ['#ffbe5c', '#ff3000'], karas: ['#ff7038', '#a80618'], nardugan: ['#ffe2a0', '#e02838'], nevruz: ['#ffd0ec', '#e04a9a'], vip: ['#f0d0ff', '#8a3cff'], gm: ['#fff4c8', '#ff9a20'] };
/** kanat modeli → çarkın gücü */
const KCG = {
  gunes: { ad: _t('ezfgz29', 'Tan Işığı'), s: _t('1zaqleh', 'Canının %5’ini geri verir, 6 saniye %15 hızlı koşarsın.'), can: .05, hz: 6 },
  turkuaz: { ad: _t('agsquik', 'Göç Yeli'), s: _t('jlfqu9i', 'Bütün becerilerin 3 saniye erken dolar, 6 saniye %15 hızlı koşarsın.'), bek: 3, hz: 6 },
  zumrut: { ad: _t('npdekuw', 'Bahar Soluğu'), s: _t('sujw01u', 'Canının %9’unu ve 25 ruh geri verir.'), can: .09, ruh: 25 },
  gokk: { ad: _t('qveuemy', 'Ayaz Çarkı'), s: _t('jfdznsl', 'Çevrendeki düşmanlara saldırının %90’ı kadar vurur, 4 saniye yavaşlatır.'), vur: .9, r: 6.5, yav: 4 },
  kizil: { ad: _t('l4f9n2h', 'Kan Çarkı'), s: _t('47gmp5h', 'Çevrendeki düşmanlara saldırının %110’u kadar vurur, canının %3’ünü geri verir.'), vur: 1.1, r: 6, can: .03 },
  kork: { ad: _t('thtn464', 'Kor Fırtınası'), s: _t('cgcmb5l', 'Çevrende ateş döner, saldırının %55’i kadar üç kez vurur.'), vur: .55, r: 6.5, kez: 3 },
  karas: { ad: _t('6l50y64', 'Karanlık Kor'), s: _t('qgqk0ie', 'Çevrendeki düşmanlara saldırının %180’i kadar vurur.'), vur: 1.8, r: 5 },
  nardugan: { ad: _t('cdbeohe', 'Uzun Gece Işığı'), s: _t('sndmewm', 'Canının %6’sını geri verir, çevrendekileri 4 saniye yavaşlatır.'), can: .06, vur: .5, r: 6, yav: 4 },
  nevruz: { ad: _t('kiwvll3', 'Çiçek Seli'), s: _t('tk486r6', 'Canının %7’sini geri verir, becerilerin 2 saniye erken dolar.'), can: .07, bek: 2 },
  vip: { ad: _t('7pxqm6w', 'Mor Yıldız'), s: _t('8458nbv', 'Çevrendeki düşmanlara saldırının %120’si kadar vurur, 6 saniye %15 hızlı koşarsın.'), vur: 1.2, r: 6, hz: 6 },
  gm: { ad: _t('ncgzbm5', 'Kurucu Işığı'), s: _t('elkdzon', 'Çevrendeki düşmanlara saldırının üç katı vurur, canının %20’sini geri verir.'), vur: 3, r: 8, can: .20 }
};
const KCS = 22;

const Kalev = {
  g: {}, L: [],
  /** alevlerin çıkacağı yerler: kanat yüzeyine olabildiğince eşit dağılmış noktalar, en uçtakiler önce */
  geo(k, t) {
    if (this.g[k]) return this.g[k]; const q = t.lods[t.lods.length - 1], A = q.attributes, P = A.position, n = P.count, X = new Float32Array(n * 3), N = 36, D = new Float32Array(n).fill(1e9), S = []; for (let i = 0; i < n; i++) { X[i * 3] = P.getX(i) * t.s; X[i * 3 + 1] = P.getY(i) * t.s; X[i * 3 + 2] = P.getZ(i) * t.s; }
    let b = 0, m = -1; for (let i = 0; i < n; i++) { const d = Math.hypot(X[i * 3], X[i * 3 + 1]); if (d > m) { m = d; b = i; } } for (let j = 0; j < N; j++) { S.push(b); let e = -1, y = 0; for (let i = 0; i < n; i++) { const d = (X[i * 3] - X[b * 3]) ** 2 + (X[i * 3 + 1] - X[b * 3 + 1]) ** 2 + (X[i * 3 + 2] - X[b * 3 + 2]) ** 2; if (d < D[i]) D[i] = d; const w = D[i] * (.25 + Math.min(1, Math.hypot(X[i * 3], X[i * 3 + 1]) / m)); if (w > e) { e = w; y = i; } } b = y; }
    const p = [], c = [], f = [], si = [], sw = [], ix = [], r = mulberry(hashStr(k)); S.forEach((v, j) => { const h = r(), z = r(), u = Math.hypot(X[v * 3], X[v * 3 + 1]) / m; for (let i = 0; i < 4; i++) { p.push(X[v * 3], X[v * 3 + 1], X[v * 3 + 2]); c.push(i & 1 ? 1 : -1, i > 1 ? 1 : 0); f.push(.17 + h * .16 + u * .26, z, .8 + h * .5); for (const [a, o] of [[A.skinIndex, si], [A.skinWeight, sw]]) o.push(a.getX(v), a.getY(v), a.getZ(v), a.getW(v)); } const o = j * 4; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(c, 2)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); return this.g[k] = g;
  },
  mat(c, u) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, b: { value: 1 }, o: { value: 1 }, v: { value: new THREE.Vector3() }, a1: { value: new THREE.Color(c[0]) }, a2: { value: new THREE.Color(c[1]) }, ...u },
      vertexShader: `attribute vec2 k;attribute vec3 f;uniform float t,b;uniform vec3 v;varying vec2 u;varying float h,w;
#include <common>
#include <skinning_pars_vertex>
void main(){
#include <skinbase_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 m=modelViewMatrix*vec4(transformed,1.);h=f.y;w=.78+.22*sin(t*(5.+f.y*6.)+f.y*40.);
vec3 U=(viewMatrix*vec4(vec3(0.,1.,0.)-v,0.)).xyz;float L=length(U.xy);vec2 q=L>.05?U.xy/L:vec2(0.,1.),r=vec2(q.y,-q.x);
float H=f.x*b*w*(1.+min(1.2,length(v)*.7)),W=f.x*b*.62;m.xyz*=1.-.05/max(.6,-m.z);m.xy+=r*k.x*W+q*(k.y*1.25-.27)*H;u=vec2(k.x,k.y);gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform float t,o;uniform vec3 a1,a2;varying vec2 u;varying float h,w;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
void main(){float y=u.y,s=h*37.;float n=ns(vec2(u.x*1.9+s,y*2.4-t*2.5-s))*.6+ns(vec2(u.x*4.2-s,y*5.-t*4.4))*.4;
float d=abs(u.x+(n-.5)*1.7*y),W=mix(.86,.10,pow(y,.7));float a=smoothstep(W,W*.1,d)*smoothstep(1.,.3,y+(n-.5)*.75)*smoothstep(0.,.24,y)*smoothstep(1.,.8,abs(u.x));a*=.35+.95*n;if(a<.008)discard;
vec3 c=mix(a2,a1,smoothstep(.12,.62,a*(1.2-y)));c+=a1*pow(a,3.)*smoothstep(.6,.05,y)*.7;gl_FragColor=vec4(c*a*o*w,1.);}`
    }); m.customProgramCacheKey = () => 'kalev'; return m;
  },
  /** ön kenardan süzülen ışık şeritleri ve uçlardan kopan kıvılcımlar: kemiklere bağlı, tek çizim */
  seritGeo(B, tp, ad = '') {
    const D = this._sg ||= {}; if (D[ad]) return D[ad]; const O = tp ? .66 : 1, E = [[0, 0, 0], ...B.slice(2).map(x => x[2])]; E.push(tp ? E[3].map((v, i) => v + (v - E[2][i]) * .55) : [1.78, 1.06, -.22]); const p = [], k = [], f = [], si = [], sw = [], ix = [], r = mulberry(27), S = 16;
    const yer = s => { const i = Math.min(3, Math.floor(s)), t = s - i; return [0, 1, 2].map(q => lerp(E[i][q], E[i + 1][q], t)); }, ag = s => { const w = [1, 0, 0, 0]; for (let i = 1; i < 4; i++) { const q = sstep(i - .32, i + .32, s); w[i] = w[i - 1] * q; w[i - 1] *= 1 - q; } return w; }, ek = (P, s, K, F) => { p.push(...P); k.push(...K); f.push(...F); si.push(1, 2, 3, 4); sw.push(...ag(s)); };
    [[.55, 1.0, .060], [1.05, 1.35, .075], [1.7, 1.05, .055], [2.05, 1.5, .080], [2.7, 1.1, .060], [3.3, 1.25, .060], [3.9, 1.0, .050]].forEach(([s, L, w], n) => { const P = yer(s), h = r(), b = p.length / 3; for (let j = 0; j <= S; j++) for (const e of [-1, 1]) ek(P, s, [e, j / S], [L * O, h, w * O, 0]); for (let j = 0; j < S; j++) { const m = b + j * 2; ix.push(m, m + 2, m + 1, m + 1, m + 2, m + 3); } });
    for (let n = 0; n < 22; n++) { const s = .3 + r() * 3.6, P = yer(s), a = (-112 + Math.pow(s / 4, 1.1) * 120) * PI / 180, l = (.45 + r() * .75) * (s > 2 ? 1.25 : 1) * O, h = r(), b = p.length / 3; P[0] += Math.cos(a) * l; P[1] += Math.sin(a) * l; for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) ek(P, s, [x, y], [.5 + r() * .5, h, .012 + r() * .016, 1]); ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 2)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 4)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); return D[ad] = g;
  },
  seritMat(c) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, b: { value: 1 }, o: { value: 1 }, v: { value: new THREE.Vector3() }, a1: { value: new THREE.Color(c[0]) }, a2: { value: new THREE.Color(c[1]) }, uDet: U.uDet },
      vertexShader: `attribute vec2 k;attribute vec4 f;uniform float t,b;uniform vec3 v;varying vec3 u;varying float h;
#include <common>
#include <skinning_pars_vertex>
void main(){
#include <skinbase_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vec3 o0=normalize((modelMatrix*vec4(.55,.0,.0,0.)).xyz);h=f.y;
if(f.w<.5){float y=k.y,s=f.y*6.283,L=f.x*b;vec3 D=vec3(0.,.78,0.)+o0*.34-v*1.5;
vec3 q=D*L*y;vec3 yn=normalize(vec3(-o0.z,0.,o0.x));float A=y*y*.34*L;q+=o0*sin(y*4.6-t*1.25+s)*A+yn*cos(y*3.8-t*1.05+s*1.7)*A*.8;
float e=.03;float y2=y+e;vec3 q2=D*L*y2;float A2=y2*y2*.34*L;q2+=o0*sin(y2*4.6-t*1.25+s)*A2+yn*cos(y2*3.8-t*1.05+s*1.7)*A2*.8;
vec4 p1=viewMatrix*vec4(w.xyz+q,1.),p2=viewMatrix*vec4(w.xyz+q2,1.);vec2 d=normalize(p2.xy-p1.xy+1e-5);float W=f.z*b*(.35+1.1*sin(3.1416*pow(y,.6)))*(1.-y*.55);p1.xy+=vec2(-d.y,d.x)*k.x*W;u=vec3(k.x,y,0.);gl_Position=projectionMatrix*p1;}
else{float l=fract(t*(.16+f.y*.16)+f.y*7.);vec3 q=vec3(0.,1.,0.)*l*f.x*.9+vec3(sin(t*1.4+f.y*50.),0.,cos(t*1.1+f.y*70.))*.13*l-v*l*1.6;vec4 p1=viewMatrix*vec4(w.xyz+q,1.);float W=f.z*b*(1.-l)*smoothstep(0.,.08,l);p1.xy+=vec2(k.x,k.y*2.-1.)*W;u=vec3(k.x,k.y*2.-1.,1.);gl_Position=projectionMatrix*p1;}}`,
      fragmentShader: `uniform float t,o;uniform vec3 a1,a2;uniform sampler2D uDet;varying vec3 u;varying float h;
void main(){if(u.z>.5){float d=1.-length(u.xy);if(d<0.)discard;gl_FragColor=vec4(mix(a2,a1,d)*d*d*2.6*o,1.);return;}
float y=u.y,x=u.x,n=texture2D(uDet,vec2(x*.10+h*3.,y*.55-t*.16+h)).r,n2=texture2D(uDet,vec2(x*.22-h,y*1.3-t*.30)).g;float x2=x+(n-.5)*1.1*y;float a=pow(max(0.,1.-abs(x2)),1.6)*(.30+.9*smoothstep(.30,.72,n2))+exp(-x2*x2*26.)*.65*smoothstep(1.,.35,y);
a*=smoothstep(0.,.10,y)*smoothstep(1.,.45,y+(n2-.5)*.35);if(a<.006)discard;gl_FragColor=vec4(mix(a2,a1,clamp(a*1.2,0.,1.))*a*o,1.);}`
    }); m.customProgramCacheKey = () => 'kserit'; return m;
  },
  cark(c) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, d: { value: 0 }, y: { value: 0 }, o: { value: 1 }, p: { value: 0 }, a1: { value: new THREE.Color(c[0]) }, a2: { value: new THREE.Color(c[1]) }, r_: { value: World.runeTex || Rn.black } },
      vertexShader: 'varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float t,d,y,o,p;uniform vec3 a1,a2;uniform sampler2D r_;varying vec2 u;
float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 q,float N){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);vec2 j=vec2(mod(i.x,N),i.y),k=vec2(mod(i.x+1.,N),i.y);return mix(mix(hs(j),hs(k),f.x),mix(hs(j+vec2(0.,1.)),hs(k+vec2(0.,1.)),f.x),f.y);}
float cz(float x,float w){return smoothstep(w,w*.2,abs(x));}
float kr(vec2 q,float a){float s=sin(a),c=cos(a);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);return max(abs(q.x),abs(q.y));}
void main(){float r=length(u);if(r>1.)discard;float A=atan(u.y,u.x)/6.28318,T=t;
float k=cz(r-.80,.014)+cz(r-.615,.011)*.9;
float b=(r-.632)/.150;if(b>0.&&b<1.)k+=texture2D(r_,vec2(fract(-A*2.+T*.045),b)).r*1.15;
float S=.41;k+=(cz(kr(u,T*.42)-S,.011)+cz(kr(u,-T*.42+.785)-S,.011))*step(r,.60)*.85;k+=cz(r-.235,.009)*.7;
float P=fract(A*12.+T*.12)-.5;k+=smoothstep(.17,.05,abs(P)+abs(r-.30)*3.2)*.55;
float D=step(fract(.25-A),d);k+=cz(r-.835,.013)*D*2.2;
float N=0.;for(int i=0;i<6;i++){float f=float(i);if(f>y+1.5)break;float a=T*1.15+f*6.28318/(floor(y)+2.);vec2 q=u-vec2(cos(a),sin(a))*.715;N+=exp(-dot(q,q)*420.)*1.7+exp(-dot(q,q)*70.)*.35;}
float G=(A+.5)*22.,n=ns(vec2(G+T*.8,r*7.-T*3.1),22.)*.6+ns(vec2(G*2.-T,r*13.-T*5.),44.)*.4;float e=(r-.80)/.20;float al=e>0.?smoothstep(.62,.95,n+(1.-e)*.55)*(1.-e):0.;
vec3 c=mix(a2,a1,clamp(k*.55,0.,1.))*k+a1*N+mix(a2,a1,1.-clamp(e,0.,1.))*al*1.35+a2*(exp(-r*r*5.)*.16+smoothstep(.62,.80,r)*smoothstep(.86,.80,r)*.18);
gl_FragColor=vec4(c*o*(1.+p*1.6),1.);}`
    }); m.customProgramCacheKey = () => 'kcark'; return m;
  },
  pl: () => Kalev._pl || (Kalev._pl = new THREE.PlaneGeometry(2, 2)),
  acik: () => G.S?.opt?.ka !== 0,
  /** alev yoğunluğu: görüntü seviyesine ve telefonun hızına göre */
  adet(l) { const s = Rn.yk?.sade || (Uyum.k > 2); return l > 1 ? 0 : (Rn.qi > 1 ? 36 : Rn.qi ? 28 : 16) * (l ? .5 : 1) * (s ? .6 : 1) | 0; },

  /** kanat başına her kare */
  adim(w, t, fly, mv, dt) {
    if (w.kv_ === undefined) { w.kv_ = kanatM(w.c_ || []); w.kt = rnd() * 9; w.kw = new THREE.Vector3(); w.kp = null; w.lz = 0; }
    const R = w.root; w.kt += dt; w.lz -= dt;
    if (w.lz <= 0) { w.lz = .35; let r = R; while (r.parent) r = r.parent; w.sah = r === Rn.scene; const d = w.sah ? _dn.setFromMatrixPosition(R.matrixWorld).distanceTo(Rn.cam.position) : 0; _dn.set(0, -1, 0); w.ks = w.ben || !w.sah ? 0 : w.h_?.peri ? 1 : d < (Rn.qi ? 17 : 10) ? 0 : d < (Rn.qi ? 34 : 18) ? 1 : 2; w.kn = this.acik() || !w.sah ? this.adet(w.ks) : 0; }
    if (w.kn && !w.al) { const c = (w.yn ? KNI : KAR_)[w.kv_] || KAR_.gunes, m = w.al = new THREE.SkinnedMesh(w.yn ? this.seritGeo(w.t.h.bones, w.tp, w.tp ? w.k : '') : this.geo(w.k, w.t), w.yn ? this.seritMat(c) : this.mat(c)); m.bind(w.mesh.skeleton, new THREE.Matrix4()); m.scale.copy(w.mesh.scale); m.position.copy(w.mesh.position); m.boundingSphere = w.mesh.boundingSphere; m.renderOrder = 7; if (!w.yn) m.onBeforeRender = () => m.geometry.setDrawRange(0, w.kn * 6); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3); Derle.ekle(m); R.add(m); }
    if (w.yn && w.mat) { /* hava akışı: koşu ve uçuş hızı + esinti, kanadın kendi eksenlerinde */
      const u = w.mat.userData.uni, z = this._rz ||= new THREE.Vector3(), M3 = this._m3 ||= new THREE.Matrix3(), M4 = this._m4 ||= new THREE.Matrix4(); _dn.setFromMatrixPosition(R.matrixWorld); if (w.rp && dt > 0) { z.copy(_dn).sub(w.rp).divideScalar(dt); if (z.lengthSq() > 900) z.setScalar(0); (w.rv ||= new THREE.Vector3()).lerp(z, 1 - Math.exp(-dt * 5)); } (w.rp ||= new THREE.Vector3()).copy(_dn); _dn.set(0, -1, 0);
      const h = w.rv ? Math.min(1.4, w.rv.length() / 9) : 0, es = (.35 + .30 * Math.sin(w.kt * .47) + .22 * Math.sin(w.kt * 1.13 + 2)) * (.6 + .4 * U.uWind.value); if (w.rv) z.copy(w.rv).multiplyScalar(-.11).clampLength(0, 1.35); else z.setScalar(0); z.x += es * .42; z.z += es * .55; M3.setFromMatrix4(M4.copy(R.matrixWorld).invert()); z.applyMatrix3(M3); u.uRz.value.lerp(z, 1 - Math.exp(-dt * 6)); u.uRt.value = (u.uRt.value + dt * (1 + h * .9)) % 6283.18; u.uRh.value += (h - u.uRh.value) * (1 - Math.exp(-dt * 4));
    }
    if (w.al) { const m = w.al, u = m.material.uniforms, yl = w.c_?.[3] || 0; m.visible = w.kn > 0; if (w.yn) { m.scale.copy(w.mesh.scale); if (!w.tp) w.mat.userData.uni.uKi.value = 1 + (w.c_?.[3] || 0) * .08 + this.cv(w) * 1.6; } if (m.visible) { u.t.value = w.kt; u.b.value = (w.h_?.scale || 1) * (1 + yl * .10) * (fly ? 1.22 : 1) * (.8 + .2 * Math.min(1, w.kn / 28)); u.o.value = (w.sah ? .60 - U.uNight.value * .08 : .74) * (.85 + yl * .05) * (this.cv(w) > .01 ? 1 + this.cv(w) * .7 : 1); _dn.setFromMatrixPosition(R.matrixWorld); if (w.kp && dt > 0) { _v2.copy(_dn).sub(w.kp).divideScalar(dt); if (_v2.lengthSq() > 900) _v2.setScalar(0); w.kw.lerp(_v2.multiplyScalar(.085).clampLength(0, 1.5), 1 - Math.exp(-dt * 6)); } (w.kp ||= new THREE.Vector3()).copy(_dn); _dn.set(0, -1, 0); u.v.value.copy(w.kw); } }
    if (w.sol) { this.carkAdim(w, fly, mv, dt); this.dik(w, dt); }
  },
  cv: w => w.kbs || 0,
  /** savaşta gövde dönerken iki kanat da sırtın ardında dik kalsın: göğsün dönüşünün çoğu geri alınır */
  dik(w, dt) { const h = w.hb, k = h?.back; if (!k || !k.parent || !w.yn) return; const q = this._q1 ||= new THREE.Quaternion(), p = this._q2 ||= new THREE.Quaternion(), v = this._v1 ||= new THREE.Vector3(); h.root.getWorldQuaternion(q).invert(); k.parent.getWorldQuaternion(p).premultiply(q); v.set(0, 1, 0).applyQuaternion(p); const up = sstep(.45, .85, v.y), rl = Math.atan2(v.x, v.y); v.set(0, 0, 1).applyQuaternion(p); const y = Math.atan2(v.x, v.z), e = 1 - Math.exp(-dt * 12); h.ky = (h.ky || 0) + (-clamp(y, -1.1, 1.1) * .78 * up - (h.ky || 0)) * e; h.kz = (h.kz || 0) + (clamp(rl, -.6, .6) * .6 * up - (h.kz || 0)) * e; k.rotation.set(0, h.ky, h.kz); },
  carkAdim(w, fly, mv, dt) {
    const yl = w.c_?.[3] || 0; if (w.kn && !w.ck) { const m = w.ck = new THREE.Mesh(this.pl(), this.cark((w.yn ? KNI : KAR_)[w.kv_] || KAR_.gunes)); m.renderOrder = 6; m.position.set(-.05, w.yn ? .515 : .10, -.13); m.material.uniforms.y.value = yl; Derle.ekle(m); w.root.add(m); w.cb = .2; }
    if (!w.ck) return; const m = w.ck, u = m.material.uniforms; m.visible = w.kn > 0; if (!m.visible) return; w.kbs = Math.max(0, (w.kbs || 0) - dt * 1.1); const b = w.kbs, sv = w.ben ? G.combat > 0 : 0, h = (w.sah ? .78 : .92) + yl * .05 + (fly ? .10 : 0) + b * .5; w.cb += (h - w.cb) * (1 - Math.exp(-dt * 7)); m.scale.setScalar(w.cb * (w.yn ? .66 : 1)); w.cs = (w.cs ?? 0) + dt * (1 + yl * .12 + (sv ? .8 : 0) + b * 5); u.t.value = w.cs; u.p.value = b; u.d.value = w.ben ? Cark.d : 0; u.o.value = (w.sah ? .52 : .62) + (sv ? .16 : 0) + yl * .03; if (w.yn) u.o.value *= .8; m.position.z = -.13 - b * .1;
  }
};

/* ---------- oyuna bağlanış: çizim ---------- */
{
  const w = Human.prototype.wings; Human.prototype.wings = function (c) { w.call(this, c); if (this.wn) this.wn.forEach((q, i) => { q.c_ = c; q.sol = !i; q.h_ = this; }); };
  const f = BackWing.prototype.flap; BackWing.prototype.flap = function (t, fly, m, dt) { f.call(this, t, fly, m, dt); if (this.B && this.t && !this.bnk) { this.ben = G.pl?.body === this.h_; Kalev.adim(this, t, fly, m, dt); } };
  const d = BackWing.prototype.dispose; BackWing.prototype.dispose = function () { this.al?.material.dispose(); this.ck?.material.dispose(); d.call(this); };
  /* açılışta derlensin */
  const o = Derle.ornek; Derle.ornek = function () {
    const G_ = o.call(this), g = new THREE.BufferGeometry(), F = (k, n, T = Float32Array) => g.setAttribute(k, new THREE.BufferAttribute(new T(3 * n), n)); F('position', 3); F('k', 2); F('f', 3); F('skinIndex', 4, Uint16Array); F('skinWeight', 4); const m = new THREE.SkinnedMesh(g, Kalev.mat(KAR_.gunes)), b = new THREE.Bone(); m.add(b); m.bind(new THREE.Skeleton([b]), new THREE.Matrix4()); m.frustumCulled = false /* hep çizilsin: yalnız ön derleme */; G_.add(m, new THREE.Mesh(Kalev.pl(), Kalev.cark(KAR_.gunes))); return G_;
  };
}

/* ==================== ÇARKIN GÜCÜ ==================== */
const Cark = {
  d: 0, hz: 0, vt: -9, bk: 0,
  k() { const c = G.pl?.p?.wn; return c ? kanatM(c) : null; },
  guc() { const k = this.k(); return k ? KCG[k] : null; },
  /** Dolap’taki anlatım */
  kart(c) { const q = KCG[kanatM(c)]; return q ? `<p class="yet">${_t('2h1525w', '<b>Kanat Çarkı: {0}</b> {1} Savaşırken {2} saniyede dolar, kanat yıldızı arttıkça hızlanır.', q.ad, q.s, KCS)}</p>` : ''; },
  adim(dt) {
    const p = G.pl; if (!p) return; if (this.hz > 0 && (this.hz -= dt) <= 0) { this.hz = 0; G.recalc(); } const q = this.guc(); if (!q || !p.alive || p.wolf) { if (!q) this.d = 0; return; }
    if (Arena.on && Arena.tur === 'duello') { this.d = 0; return; } if (G.now - this.vt < 2.2) this.d = Math.min(1, this.d + dt / KCS * (1 + .06 * Gelis.basamak('kanat')));
    if (this.d >= 1 && G.now - this.vt < 1.2 && !p.ride && !UI.cur && !Cine.on) this.sal(q);
  },
  sal(q) {
    const p = G.pl, P = p.pos, k = this.k(), g = 1 + .08 * Gelis.basamak('kanat'); this.d = 0; this.goster(p, k); Net.ev('kc');
    if (q.vur) { const V = n => { if (!p.alive || !G.started) return; G.aoe(P.x, P.z, q.r, q.vur * g, { pet: 1, nocrit: 1, yan: 1, ...(q.yav ? { slow: q.yav } : {}) }); if (n) this.halka(P, q.r * (.7 + n * .15), k); }; for (let i = 0; i < (q.kez || 1); i++) setTimeout(() => V(i), 180 + i * 420); }
    if (q.can && p.hp < p.max) { const n = p.max * q.can * g; p.hp = Math.min(p.max, p.hp + n); Fx.float(V3(P.x, P.y + 2, P.z), '+' + Sg.sy(n), '#8fffa0', 1); } if (q.ruh) p.mp = Math.min(p.mpm, p.mp + q.ruh * g); if (q.bek) for (let i = 0; i < 4; i++) p.cds[i] = Math.max(0, p.cds[i] - q.bek * g); if (q.hz) { this.hz = q.hz; G.recalc(); }
    Fx.float(V3(P.x, P.y + 2.6, P.z), q.ad, (KAR_[k] || KAR_.gunes)[0], 1.15, { d: 1.3 }); Snd.fx('wing', 1.6); Snd.fx('cast', 1.1); UI.dirty = 1; if (!G.S.krk) { G.S.krk = 1; UI.toast(_t('3b9eive', 'Kanat çarkın doldu ve gücünü saldı: {0}', q.ad), 'good'); }
  },
  halka(P, r, k) { const c = KAR_[k] || KAR_.gunes, m = new THREE.Mesh(Kalev.pl(), Kalev.cark(c)); m.position.set(P.x, P.y + .16, P.z); m.rotation.x = -PI / 2; m.material.uniforms.y.value = 4; m.material.uniforms.d.value = 1; Fx.add(m, .95, (p, e) => { const u = e.m.material.uniforms; e.m.scale.setScalar(r * (.25 + .75 * easeOut(Math.min(1, p * 1.5)))); u.t.value = p * 9; u.o.value = 1.1 * (1 - p) * Math.min(1, p * 9); u.p.value = 1 - p; }, 1); m.renderOrder = 5; },
  /** kendi kahramanında ve öbür oyuncularda aynı görüntü */
  goster(h, k) { const P = h.pos, c = KAR_[k] || KAR_.gunes, w = h.body?.wn; if (w) for (const q of w) q.kbs = 1; if (!Kalev.acik()) return; this.halka(P, (KCG[k]?.r || 4.2), k); Fx.burst(V3(P.x, P.y + 1.2, P.z), Rn.qi ? 34 : 16, c[0], { v: 7, s: .34, g: -1.5 }); Fx.pillar(P, 1.1, 6, c[1], .7); }
};
{
  const dt_ = G.dmgTo; G.dmgTo = function (f, k, o = {}) { const r = dt_.call(this, f, k, o); if (r && !o.pet && !o.yan) Cark.vt = this.now; return r; };
  const rc = G.recalc; G.recalc = function (f) { rc.call(this, f); if (Cark.hz > 0 && this.pl) this.pl.spd *= 1.15; };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Cark.adim(dt); return r; };
  const ne = G.netEv; G.netEv = function (q, t, a) { if (t !== 'kc') return ne.call(this, q, t, a); const o = this.others.get(q.id); if (!o || o.hide || !o.p.wn || this.now - (o.kcT ?? -9) < 6 || this.S.opt?.kg === 0) return; o.kcT = this.now; if (o.pos.distanceTo(this.pl.pos) < 60) Cark.goster(o, kanatM(o.p.wn)); };
}
