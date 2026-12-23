'use strict';
/* ==================== KANAT ALEVİ VE KANAT ÇARKI ==================== */
/* Alev: kanadın kemiklerine bağlı dilimler; kanat çırpınca, koşunca, uçunca arkaya yatar. Kanat başına tek çizim.
   Çark: sırtta ters yöne dönen iki halka, yazı kuşağı ve sekiz köşeli yıldız; kahraman başına tek çizim.
   Çark savaşırken dolar, dolunca kanadın kendi gücünü salar. Kanat yıldızı çarkı büyütür ve hızlandırır. */
const KAR_ = { gunes: ['#ffcf5c', '#ff6a12'], turkuaz: ['#6cf5e4', '#0682cc'], zumrut: ['#a8f56a', '#0a9c50'], gokk: ['#a4dcff', '#2470ff'], kizil: ['#ff9a68', '#dc0a28'], kork: ['#ffbe5c', '#ff3000'], karas: ['#ff7038', '#a80618'] };
/** kanat modeli → çarkın gücü */
const KCG = {
  gunes: { ad: 'Tan Işığı', s: 'Canının %5’ini geri verir, 6 saniye %15 hızlı koşarsın.', can: .05, hz: 6 },
  turkuaz: { ad: 'Göç Yeli', s: 'Bütün becerilerin 3 saniye erken dolar, 6 saniye %15 hızlı koşarsın.', bek: 3, hz: 6 },
  zumrut: { ad: 'Bahar Soluğu', s: 'Canının %9’unu ve 25 ruh geri verir.', can: .09, ruh: 25 },
  gokk: { ad: 'Ayaz Çarkı', s: 'Çevrendeki düşmanlara saldırının %90’ı kadar vurur, 4 saniye yavaşlatır.', vur: .9, r: 6.5, yav: 4 },
  kizil: { ad: 'Kan Çarkı', s: 'Çevrendeki düşmanlara saldırının %110’u kadar vurur, canının %3’ünü geri verir.', vur: 1.1, r: 6, can: .03 },
  kork: { ad: 'Kor Fırtınası', s: 'Çevrende ateş döner, saldırının %55’i kadar üç kez vurur.', vur: .55, r: 6.5, kez: 3 },
  karas: { ad: 'Karanlık Kor', s: 'Çevrendeki düşmanlara saldırının %180’i kadar vurur.', vur: 1.8, r: 5 }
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
    if (w.lz <= 0) { w.lz = .35; let r = R; while (r.parent) r = r.parent; w.sah = r === Rn.scene; const d = w.sah ? _dn.setFromMatrixPosition(R.matrixWorld).distanceTo(Rn.cam.position) : 0; _dn.set(0, -1, 0); w.ks = w.ben || !w.sah ? 0 : d < (Rn.qi ? 17 : 10) ? 0 : d < (Rn.qi ? 34 : 18) ? 1 : 2; w.kn = this.acik() || !w.sah ? this.adet(w.ks) : 0; }
    if (w.kn && !w.al) { const c = KAR_[w.kv_] || KAR_.gunes, m = w.al = new THREE.SkinnedMesh(this.geo(w.k, w.t), this.mat(c)); m.bind(w.mesh.skeleton, new THREE.Matrix4()); m.scale.copy(w.mesh.scale); m.position.copy(w.mesh.position); m.frustumCulled = false; m.renderOrder = 7; m.onBeforeRender = () => m.geometry.setDrawRange(0, w.kn * 6); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3); Derle.ekle(m); R.add(m); }
    if (w.al) { const m = w.al, u = m.material.uniforms, yl = w.c_?.[3] || 0; m.visible = w.kn > 0; if (m.visible) { u.t.value = w.kt; u.b.value = (1 + yl * .10) * (fly ? 1.22 : 1) * (.8 + .2 * Math.min(1, w.kn / 28)); u.o.value = (w.sah ? .60 - U.uNight.value * .08 : .74) * (.85 + yl * .05) * (this.cv(w) > .01 ? 1 + this.cv(w) * .7 : 1); _dn.setFromMatrixPosition(R.matrixWorld); if (w.kp && dt > 0) { _v2.copy(_dn).sub(w.kp).divideScalar(dt); if (_v2.lengthSq() > 900) _v2.setScalar(0); w.kw.lerp(_v2.multiplyScalar(.085).clampLength(0, 1.5), 1 - Math.exp(-dt * 6)); } (w.kp ||= new THREE.Vector3()).copy(_dn); _dn.set(0, -1, 0); u.v.value.copy(w.kw); } }
    if (w.sol) this.carkAdim(w, fly, mv, dt);
  },
  cv: w => w.kbs || 0,
  carkAdim(w, fly, mv, dt) {
    const yl = w.c_?.[3] || 0; if (w.kn && !w.ck) { const m = w.ck = new THREE.Mesh(this.pl(), this.cark(KAR_[w.kv_] || KAR_.gunes)); m.renderOrder = 6; m.position.set(-.05, .10, -.13); m.material.uniforms.y.value = yl; Derle.ekle(m); w.root.add(m); w.cb = .2; }
    if (!w.ck) return; const m = w.ck, u = m.material.uniforms; m.visible = w.kn > 0; if (!m.visible) return; w.kbs = Math.max(0, (w.kbs || 0) - dt * 1.1); const b = w.kbs, sv = w.ben ? G.combat > 0 : 0, h = (w.sah ? .78 : .92) + yl * .05 + (fly ? .10 : 0) + b * .5; w.cb += (h - w.cb) * (1 - Math.exp(-dt * 7)); m.scale.setScalar(w.cb); w.cs = (w.cs ?? 0) + dt * (1 + yl * .12 + (sv ? .8 : 0) + b * 5); u.t.value = w.cs; u.p.value = b; u.d.value = w.ben ? Cark.d : 0; u.o.value = (w.sah ? .52 : .62) + (sv ? .16 : 0) + yl * .03; m.position.z = -.13 - b * .1;
  }
};

/* ---------- oyuna bağlanış: çizim ---------- */
{
  const w = Human.prototype.wings; Human.prototype.wings = function (c) { w.call(this, c); if (this.wn) this.wn.forEach((q, i) => { q.c_ = c; q.sol = !i; q.h_ = this; }); };
  const f = BackWing.prototype.flap; BackWing.prototype.flap = function (t, fly, m, dt) { f.call(this, t, fly, m, dt); if (this.B && this.t) { this.ben = G.pl?.body === this.h_; Kalev.adim(this, t, fly, m, dt); } };
  const d = BackWing.prototype.dispose; BackWing.prototype.dispose = function () { this.al?.material.dispose(); this.ck?.material.dispose(); d.call(this); };
  /* açılışta derlensin */
  const o = Derle.ornek; Derle.ornek = function () {
    const G_ = o.call(this), g = new THREE.BufferGeometry(), F = (k, n, T = Float32Array) => g.setAttribute(k, new THREE.BufferAttribute(new T(3 * n), n)); F('position', 3); F('k', 2); F('f', 3); F('skinIndex', 4, Uint16Array); F('skinWeight', 4); const m = new THREE.SkinnedMesh(g, Kalev.mat(KAR_.gunes)), b = new THREE.Bone(); m.add(b); m.bind(new THREE.Skeleton([b]), new THREE.Matrix4()); m.frustumCulled = false; G_.add(m, new THREE.Mesh(Kalev.pl(), Kalev.cark(KAR_.gunes))); return G_;
  };
}

/* ==================== ÇARKIN GÜCÜ ==================== */
const Cark = {
  d: 0, hz: 0, vt: -9, bk: 0,
  k() { const c = G.pl?.p?.wn; return c ? kanatM(c) : null; },
  guc() { const k = this.k(); return k ? KCG[k] : null; },
  /** Dolap’taki anlatım */
  kart(c) { const q = KCG[kanatM(c)]; return q ? `<p class="yet"><b>Kanat Çarkı: ${q.ad}</b> ${q.s} Savaşırken ${KCS} saniyede dolar, kanat yıldızı arttıkça hızlanır.</p>` : ''; },
  adim(dt) {
    const p = G.pl; if (!p) return; if (this.hz > 0 && (this.hz -= dt) <= 0) { this.hz = 0; G.recalc(); } const q = this.guc(); if (!q || !p.alive || p.wolf) { if (!q) this.d = 0; return; }
    if (Arena.on && Arena.tur === 'duello') { this.d = 0; return; } if (G.now - this.vt < 2.2) this.d = Math.min(1, this.d + dt / KCS * (1 + .06 * Gelis.basamak('kanat')));
    if (this.d >= 1 && G.now - this.vt < 1.2 && !p.ride && !UI.cur && !Cine.on) this.sal(q);
  },
  sal(q) {
    const p = G.pl, P = p.pos, k = this.k(), g = 1 + .08 * Gelis.basamak('kanat'); this.d = 0; this.goster(p, k); Net.ev('kc');
    if (q.vur) { const V = n => { if (!p.alive || !G.started) return; G.aoe(P.x, P.z, q.r, q.vur * g, { pet: 1, nocrit: 1, yan: 1, ...(q.yav ? { slow: q.yav } : {}) }); if (n) this.halka(P, q.r * (.7 + n * .15), k); }; for (let i = 0; i < (q.kez || 1); i++) setTimeout(() => V(i), 180 + i * 420); }
    if (q.can && p.hp < p.max) { const n = p.max * q.can * g; p.hp = Math.min(p.max, p.hp + n); Fx.float(V3(P.x, P.y + 2, P.z), '+' + Sg.sy(n), '#8fffa0', 1); } if (q.ruh) p.mp = Math.min(p.mpm, p.mp + q.ruh * g); if (q.bek) for (let i = 0; i < 4; i++) p.cds[i] = Math.max(0, p.cds[i] - q.bek * g); if (q.hz) { this.hz = q.hz; G.recalc(); }
    Fx.float(V3(P.x, P.y + 2.6, P.z), q.ad, (KAR_[k] || KAR_.gunes)[0], 1.15, { d: 1.3 }); Snd.fx('wing', 1.6); Snd.fx('cast', 1.1); UI.dirty = 1; if (!G.S.krk) { G.S.krk = 1; UI.toast('Kanat çarkın doldu ve gücünü saldı: ' + q.ad, 'good'); }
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
