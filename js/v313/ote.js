'use strict';
/* ==================== ÖTE ÂLEM ==================== */
/* Efsanevi eşya veren dört boss burada yaşar. Kökova’daki yarıktan geçilir; göğü, zemini ve ışığı dünyadan başkadır.
   Her boss kendi adasında mühürlü bekler, saati gelince uyanır (Saat, bosslar.js). Aradaki muhafızlar mührü korur. */
const OTT = [
  { c: '#ffb04a', z: '#a89a92', z2: '#6b5f63', s: ['gizli_sutun1', 7.8], hy: ['anit_balbal2', 5.2], ks: 'tasbebek', kr: 'gizli_halka' },
  { c: '#ff4a3a', z: '#8f7a80', z2: '#5a4650', s: ['zindan_demir_sutun', 8.4], hy: ['zindan_demir_heykel', 5.8], ks: 'demirer', kr: 'arena_kapi' },
  { c: '#3affa0', z: '#86a29c', z2: '#486660', s: ['gizli_sutun2', 8.2], hy: ['orman_tapinak', 7], ks: 'engerek', kr: 'orman_tapinak' },
  { c: '#c04aff', z: '#6c627c', z2: '#40364e', s: ['zindan_demir_sutun', 9.2], hy: ['zindan_demir_heykel', 6.4], ks: 'kormos', kr: 'esik_kapi' }
], OTC = ['#8a4aff', '#bff4ff'], OTYR = [-34.2, -12.6];
const Ote = {
  g: null, L: [], M: [], mh: null, kz: [],
  /** saat bossunun dövüş yeri */
  A(k) { const i = Math.max(0, BOSS_ORDER.indexOf(k)), [x, z] = OTE.yer(i); return (this.AR ||= [])[i] ||= { k, x, z, r: OTE.ar, ote: 1 }; },
  boss(k, e) { const b = new Boss(k, e, 0, { A: this.A(k) }), h = this.pay; b.gor = 27; b.don = 34; b.gez = 11; b.ry = Math.atan2(OTE.x - b.pos.x, OTE.z - b.pos.z); if (h && h[0] === e) b.mineF = h[1]; this.coz(BOSS_ORDER.indexOf(k)); Fx.pillar(b.pos, 4, 30, OTT[BOSS_ORDER.indexOf(k)].c, 2.2); return b; },
  /** i. bossun uyanık olup olmadığı ve sıradaki uyanışı (saniye) */
  hal(i) { const t = Date.now() / 1000, e = Math.floor(t / BP), k = BOSS_ORDER[i]; if (Saat.k(e) === k && !G.bossT) return { u: 1, s: BLEN - t % BP }; for (let n = 1; n <= BOSS_ORDER.length; n++) if (Saat.k(e + n) === k) return { u: 0, s: (e + n) * BP - t }; return { u: 0, s: BP }; },
  acik: () => G.S.q > 3 || G.S.lvl >= 5,

  /* ---------- yarık: iki dünyada da aynı ---------- */
  yarik(sc, x, y, z, ry, c1, c2, b) {
    const g = new THREE.Group(), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uDet: U.uDet, c1: { value: new THREE.Color(c1) }, c2: { value: new THREE.Color(c2) }, k: { value: 1 }, so: { value: 1 } },
      vertexShader: 'varying vec2 v;varying vec3 e;void main(){v=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);e=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `varying vec2 v;varying vec3 e;uniform float uTime,k,so;uniform vec3 c1,c2;uniform sampler2D uDet;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float yl(vec2 p){vec2 i=floor(p),f=fract(p)-.5;float r=h21(i);vec2 o=(vec2(h21(i+3.),h21(i+7.))-.5)*.6;return smoothstep(.13*r,0.,length(f-o))*step(.62,r)*(.6+.4*sin(uTime*3.+r*40.));}
void main(){float y=v.y;float j=(texture2D(uDet,vec2(y*.55,uTime*.05)).g-.5)*.55+(texture2D(uDet,vec2(y*1.9+.3,-uTime*.08)).r-.5)*.24;float x=v.x+j*(1.-.4*y*y)*.55;float w=pow(max(0.,1.-y*y),.85)*.40*k;float d=abs(x)-w;
vec3 r=normalize(-e);vec2 q=v*vec2(.62,1.)+r.xy/max(.25,abs(r.z))*.9;float n=texture2D(uDet,q*.33+uTime*.012).g,m=texture2D(uDet,q*.8-uTime*.02+n*.4).g;
vec3 c=mix(vec3(.020,.008,.055),c1*.62,smoothstep(.40,.72,n))+c2*pow(m,3.)*.95+vec3(1.)*(yl(q*5.)+yl(q*9.+4.)*.8);c+=c1*.55*exp(-max(0.,-d)*7.);
float in_=smoothstep(.012,-.012,d),a=abs(d),kn=exp(-a*42.)*1.5+exp(-a*9.)*.62,sd=smoothstep(1.,.80,abs(y))*smoothstep(1.,.72,abs(v.x));vec3 g=mix(c1,mix(c2,vec3(1.),.45),exp(-a*20.))*kn;
float al=max(in_,min(1.,kn*1.15*sd));al*=so;if(al<.004)discard;gl_FragColor=vec4(c*in_+g*(1.3+.25*sin(uTime*7.+y*9.)),al);}` });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 8.4), m); p.position.y = 4.3; p.renderOrder = 4; g.add(p); g.position.set(x, y, z); g.rotation.y = ry;
    /* çevresinde asılı kalan taş ve billur kırıkları */
    const kr = [], r = mulberry(b ? 71 : 37); for (let i = 0; i < 2; i++) { const q = new GB(), n = new THREE.Group(); for (let j = 0; j < 9; j++) { const a = r() * TAU, R = 2.3 + r() * 1.5, Y = 1 + r() * 6.6, s = .12 + r() * .34, u = r() < .45; q.add(u ? octa() : rockGeo(230 + j % 5, 1), { p: [Math.cos(a) * R, Y - 4.3, Math.sin(a) * R * .55], r: [r() * 6, r() * 6, r() * 6], s: u ? [s * .5, s * 1.7, s * .5] : s * 1.2, c: u ? c2 : '#8d7f93', c2: u ? c1 : '#b9abc0', e: u ? 1.6 : .05, tx: u ? undefined : [LAY.kaya, 0, .5] }); } const me = new THREE.Mesh(q.build(), World.pm); n.position.y = 4.3; n.add(me); g.add(n); kr.push(n); }
    { const q = new GB(); q.add(cyl(1, 1.12, 40), { p: [0, .02, 0], s: [3.3, .22, 3.3], c: '#b9a9bd', tx: [LAY.parke, 0, .26] }); for (const [R, e] of [[3.18, .9], [2.3, .55]]) q.add(torus(.014, 64), { p: [0, .15, 0], r: [PI / 2, 0, 0], s: R, c: c1, e }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.add(octa(), { p: [Math.sin(a) * 2.74, .14, Math.cos(a) * 2.74], r: [0, a, 0], s: [.10, .02, .30], c: c2, e: 1 }); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const h = [3.1, 2, 1.2][i], X = s * (2.7 + i * .55), Z = [-.1, .55, -.6][i]; q.add(rockGeo(236 + i, 2), { p: [X, h * .42, Z], r: [0, i * 2, s * (.16 + i * .1)], s: [.62 - i * .1, h * .62, .55 - i * .08], c: '#8d7f93', c2: '#c2b4c8', tx: [LAY.kaya, 0, .42] }); q.add(octa(), { p: [X * .97, h + .5, Z], s: [.13, .34, .13], c: c2, e: 2 }); } const me = new THREE.Mesh(q.build(), World.pm); me.receiveShadow = true; g.add(me); }
    sc.add(g); const o = { g, m, kr, pos: V3(x, y, z), ry, dx: Math.sin(ry), dz: Math.cos(ry), c: [c1, c2], gec: 0 }; return o;
  },
  yarikAdim(o, dt) { const T = G.now; o.kr[0].rotation.y = T * .21; o.kr[1].rotation.y = -T * .15 + 1; o.kr[0].position.y = 4.3 + Math.sin(T * .8) * .16; o.kr[1].position.y = 4.3 + Math.cos(T * .66) * .2; { const C = Rn.cam.position, P = G.pl.pos, a = (C.x - o.pos.x) * o.dx + (C.z - o.pos.z) * o.dz, b = (P.x - o.pos.x) * o.dx + (P.z - o.pos.z) * o.dz, h = a < .6 && b > .3 && Math.abs((C.x - o.pos.x) * o.dz - (C.z - o.pos.z) * o.dx) < 7; o.so = damp(o.so ?? 1, h ? 0 : 1, h ? 14 : 5, dt); if (G.cam.snap && h) o.so = 0; o.m.uniforms.so.value = o.so; o.g.children[0].visible = o.so > .02; for (const q of o.kr) q.visible = o.so > .6; } o.m.uniforms.k.value = .92 + .08 * Math.sin(T * 1.7) + (this.gc || 0) * .35; if (rnd() < dt * 8) { const a = rnd() * TAU, R = 2.4 + rnd() * 1.4, y = .4 + rnd() * 6.4; Fx.p(o.pos.x + o.dz * Math.cos(a) * R, o.pos.y + y, o.pos.z - o.dx * Math.cos(a) * R, -o.dz * Math.cos(a) * 1.3, (4.2 - y) * .3, o.dx * Math.cos(a) * 1.3, 1.5, .15, _cA.set(o.c[rnd() < .5 ? 0 : 1]), { d: 1 }); } },

  /* ---------- boyutun kendisi ---------- */
  kur() {
    if (this.g) return; const O = OTE, g = this.g = new THREE.Group(), r = mulberry(613), b = new GB(), kx = [LAY.kaya, 0, .16], Y0 = O.y;
    const alt = (cx, cy, cz, R, D, s0, c, c2) => { const NA = 44, NH = 9, P = [], I = []; for (let v = 0; v <= NH; v++) for (let u = 0; u <= NA; u++) { const a = u / NA * TAU, h = v / NH, ca = Math.cos(a), sa = Math.sin(a), n = Noise.fbm(ca * 2.4 + s0, sa * 2.4 + h * 2.2, 3), q = R * Math.pow(1 - h, .62) * (1 + n * .62 * Math.sin(Math.min(1, h * 1.6) * PI * .5)) + (v === NH ? .2 : 0); P.push(cx + ca * q, cy - .5 - D * Math.pow(h, 1.12) * (1 + n * .4), cz + sa * q); if (v < NH && u < NA) { const k = v * (NA + 1) + u, m = k + NA + 1; I.push(k, k + 1, m, k + 1, m + 1, m); } } const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); e.setIndex(I); const q = e.toNonIndexed(); q.computeVertexNormals(); b.add(q, { c, c2, tx: kx }); };
    const taban = (cx, cy, cz, R, z, z2, c, hal) => { b.add(cyl(1, 1.03, 72), { p: [cx, cy - .3, cz], s: [R + .7, .6, R + .7], c: z2, c2: z, tx: [LAY.parke, 0, .10] }); b.add(cyl(1, 1, 64), { p: [cx, cy - .015, cz], s: [R * .60, .06, R * .60], c: z, c2: z2, tx: [LAY.kaya, 0, .15] }); for (const [q, e] of hal) b.add(torus(.075 / q, 96), { p: [cx, cy + .02, cz], r: [PI / 2, 0, 0], s: q, c, e }); };
    /* giriş meydanı */
    alt(O.x, Y0, O.z, O.hr + .6, 30, 2.2, '#4a3c5e', '#8a7a9c'); taban(O.x, Y0, O.z, O.hr, '#958cab', '#5d5374', '#9a6aff', [[5.4, .8], [12.4, .55], [O.hr - .3, 1]]); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, u = i % 3 ? 1.5 : 4.6; b.add(octa(), { p: [O.x + Math.sin(a) * (5.8 + u / 2), Y0 + .02, O.z + Math.cos(a) * (5.8 + u / 2)], r: [0, a, 0], s: [i % 3 ? .12 : .32, .025, u / 2], c: i % 3 ? '#bff4ff' : '#9a6aff', e: .8 }); }
    Yapi.koy(g, 'gizli_saat', { p: [O.x, Y0, O.z], a: 0, s: 5, isi: 1.1, lod: 0 }); COL.add(O.x, O.z, 2.3, Y0 + 5);
    this.bl = []; this.is = []; this.mz = []; this.et = [];
    BOSS_ORDER.forEach((k, i) => {
      const T = OTT[i], [x, z, t, y] = O.yer(i), A = O.A[i], s = Math.sin(t), c = -Math.cos(t), ry = Math.atan2(-s, -c); alt(x, y, z, O.ar + .6, 26 + i * 3, 9 + i * 5, T.z2, T.z); taban(x, y, z, O.ar, T.z, T.z2, T.c, [[6.2, .9], [13.2, .5], [O.ar - .3, 1]]); for (let j = 0; j < 20; j++) { const a = j / 20 * TAU, u = j % 5 ? 1.3 : 5.2; b.add(octa(), { p: [x + Math.sin(a) * (6.7 + u / 2), y + .02, z + Math.cos(a) * (6.7 + u / 2)], r: [0, a, 0], s: [j % 5 ? .12 : .36, .025, u / 2], c: T.c, e: .8 }); }
      /* sütunlar: yolun ağzı açık kalır */
      for (let j = 0; j < 9; j++) { const a = t + (j - 4) / 9 * (TAU - 1.0), R = O.ar - 1.5, X = x + Math.sin(a) * R, Z = z - Math.cos(a) * R; if (j % 2) Yapi.koy(g, T.s[0], { p: [X, y - .1, Z], a: -a, s: T.s[1] + (j === 3 || j === 5 ? 1.6 : 0), isi: 1.2, lod: 0 }), COL.add(X, Z, 1, y + T.s[1]); else { const h = 1.9 + r() * 2.6; for (let q = 0; q < 5; q++) { const u = r() * TAU, w = q ? .5 + r() * .7 : 0, H = q ? h * (.35 + r() * .4) : h; b.add(octa(), { p: [X + Math.cos(u) * w, y + H * .55, Z + Math.sin(u) * w], r: [(r() - .5) * .7, r() * 3, (r() - .5) * .7], s: [H * .17, H * .8, H * .17], c: T.c, c2: '#ffffff', e: .85 }); } COL.add(X, Z, .9, y + h); } }
      { const X = x + s * (O.ar - 2.2), Z = z + c * (O.ar - 2.2); Yapi.koy(g, T.kr, { p: [X, y - .2, Z], a: ry, s: i === 2 ? 9 : 10.5, isi: 1.1, lod: 0 }); COL.add(X, Z, 3, y + 9); } for (const e of [-1, 1]) { const a = t + e * .42, X = x + Math.sin(a) * (O.ar - 3), Z = z - Math.cos(a) * (O.ar - 3); if (i !== 2) { Yapi.koy(g, T.hy[0], { p: [X, y - .05, Z], a: Math.atan2(x - X, z - Z), s: T.hy[1], isi: 1.2, lod: 0 }); COL.add(X, Z, 1.2, y + 4); } }
      /* taş yol: havada duran döşemeler, iki yanında ışık */
      const a0 = O.hr - .6, a1 = A.R - O.ar + .6, N = 9, dl = (a1 - a0) / N; for (let j = 0; j < N; j++) { const f = a0 + (j + .5) * dl, h0 = O.h(O.x + s * (f - dl * .5), O.z + c * (f - dl * .5)), h1 = O.h(O.x + s * (f + dl * .5), O.z + c * (f + dl * .5)), M = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-Math.atan2(h1 - h0, dl), Math.atan2(s, c), 0, 'YXZ')).setPosition(O.x + s * f, (h0 + h1) / 2, O.z + c * f), k = j / (N - 1); b.add(box(), { m: M, p: [0, -.26, 0], s: [O.bw * 2 + .5 + r() * .7, .5, dl - .16], c: k < .5 ? '#6f6086' : T.z2, c2: k < .5 ? '#b6a8c8' : T.z, tx: [LAY.parke, 0, .14] }); b.add(rockGeo(240 + j % 5, 2), { m: M, p: [(r() - .5) * 2, -1.5 - r() * .8, 0], r: [r(), r() * 6, r()], s: [2.2 + r(), 1.4 + r() * 1.6, 1.4], c: '#4a3c5e', c2: T.z2, tx: kx }); for (const e of [-1, 1]) b.add(box(), { m: M, p: [e * (O.bw + .05), .03, 0], s: [.10, .07, dl - .5], c: T.c, e: 1.3 }); }
      for (const e of [-1, 1]) { const X = O.x + s * (O.hr - 1.6) + c * e * 4.5, Z = O.z + c * (O.hr - 1.6) - s * e * 4.5; b.add(rockGeo(250 + i, 2), { p: [X, Y0 + 1, Z], r: [0, r() * 6, 0], s: [.7, 1.6, .7], c: '#6f6086', c2: '#b6a8c8', tx: kx }); b.add(octa(), { p: [X, Y0 + 3.5, Z], s: [.34, .82, .34], c: T.c, c2: '#ffffff', e: 1.9 }); COL.add(X, Z, .8, Y0 + 3); }
      /* mühür billuru, uyanınca gökten inen ışık, ad levhası */
      const bm = this.muhurMat(T.c), me = new THREE.Mesh(this.bg ||= new THREE.OctahedronGeometry(1, 0), bm); me.scale.set(5.4, 8.6, 5.4); me.position.set(x, y + 7.2, z); me.renderOrder = 5; g.add(me); this.bl.push(me);
      const im = new THREE.Mesh(this.ig ||= new THREE.CylinderGeometry(1, 1, 1, 36, 1, true), this.isikMat(T.c)); im.scale.set(3.6, 130, 3.6); im.position.set(x, y + 64, z); im.renderOrder = 4; im.visible = false; g.add(im); this.is.push(im);
      const cv = canvasTex(512, 176, () => { }), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cv, transparent: true, depthWrite: false, fog: false })); sp.scale.set(7.4, 2.54, 1); sp.position.set(O.x + s * (O.hr - 1.2), Y0 + 6.4, O.z + c * (O.hr - 1.2)); sp.renderOrder = 6; g.add(sp); const s2 = sp.clone(); s2.position.set(x, y + 15.6, z); s2.scale.multiplyScalar(1.5); g.add(s2); this.et.push({ cv, c: T.c, ad: BOSS[k].ad, y: '' });
    });
    const m = new THREE.Mesh(b.build(), World.pm); m.receiveShadow = true; m.castShadow = true; g.add(m);
    /* çevrede ağır ağır süzülen kayalar */
    for (let i = 0; i < 17; i++) { const a = i / 17 * TAU + r() * .4, R = O.r + 6 + r() * 60, y = Y0 - 26 + r() * 62, s = 6 + r() * 17, q = new THREE.Group(); q.position.set(O.x + Math.cos(a) * R, y, O.z + Math.sin(a) * R); Yapi.koy(q, i % 4 === 3 ? 'esik_kristal' : 'ada_kaya', { p: [0, 0, 0], a: r() * TAU, s, gol: 0, lod: 0, isi: .9 }); g.add(q); this.kz.push({ q, y, p: r() * TAU, h: .1 + r() * .16 }); }
    this.ic = this.yarik(g, O.x, Y0, O.z + O.hr - 3.6, PI, '#4ab8ff', '#ffe9b0', 1);
    this.gokKur(g); g.visible = false; G.scene.add(g);
  },
  muhurMat(c) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime, c: { value: new THREE.Color(c) }, a: { value: 1 } }, vertexShader: 'varying vec3 w,o;void main(){o=position;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying vec3 w,o;uniform float uTime,a;uniform vec3 c;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w))),v=normalize(cameraPosition-w);float f=pow(1.-abs(dot(n,v)),2.2);vec3 q=abs(o);float e=min(q.x,min(q.y,q.z)),k=smoothstep(.030,.0,e),s=smoothstep(.93,1.,sin(o.y*9.-uTime*1.4)*.5+.5);gl_FragColor=vec4(mix(c,vec3(1.),k*.5)*(f*.55+k*.95+s*.22+.045)*a,1.);}' }); },
  isikMat(c) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime, uDet: U.uDet, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 v;varying float f;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 v;varying float f;uniform float uTime;uniform vec3 c;uniform sampler2D uDet;void main(){float n=texture2D(uDet,vec2(v.x*2.,v.y*3.-uTime*.25)).g;float a=f*f*f*(.2+n*.9)*smoothstep(1.,.4,v.y)*(.05+.95*smoothstep(.09,.24,v.y));gl_FragColor=vec4(mix(c,vec3(1.),f*f*.25)*a*.62,1.);}' }); },
  /** gök: bulutsu, yıldızlar, kara güneş, halkalı gezegen; altta dönen girdap */
  gokKur(g) {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uTime: U.uTime, uDet: U.uDet }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform float uTime;uniform sampler2D uDet;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}vec4 T(vec2 p){return textureLod(uDet,p,0.);}
float yl(vec2 g,float e){vec2 i=floor(g),f=fract(g)-.5;float r=h21(i);vec2 o=(vec2(h21(i+3.),h21(i+7.))-.5)*.66;return smoothstep(.085*r*r,0.,length(f-o))*step(e,r)*(.65+.35*sin(uTime*2.+r*50.));}
void main(){vec3 v=normalize(d);float y=v.y;vec2 p=v.xz/(1.05+abs(y));float s=0.;
float a=T(p*.42+s+uTime*.0009).g,b=T(p*.95+a*.28-uTime*.0013+s).g,e=T(p*2.3+b*.2+s).r;float n=a*.55+b*.32+e*.13;
vec3 c=mix(vec3(.016,.010,.050),vec3(.040,.020,.115),smoothstep(-.2,.8,y));
float to=.35+.9*smoothstep(.62,.36,T(p*1.35+a*.2).r);c+=(vec3(.34,.10,.62)*pow(smoothstep(.44,.80,n),1.7)*.62+vec3(.80,.18,.42)*pow(smoothstep(.54,.84,b*.7+e*.3),2.4)*.50+vec3(.06,.44,.66)*pow(smoothstep(.50,.84,a*.4+T(p*.7+.5).g*.6),2.1)*.62)*to;
vec2 g=vec2(atan(v.z,v.x)*22.9183,asin(y)*24.);c+=(yl(g,.86)*1.4*vec3(.85,.9,1.)+yl(g*2.+9.,.74)*.8*vec3(1.,.85,.95)+yl(g*4.3+3.,.6)*.45)*(1.-smoothstep(.55,.8,n)*.7);
/* kara güneş */{vec3 S=normalize(vec3(.02,.36,-.93));vec3 X=normalize(cross(S,vec3(0.,1.,0.))),Y=cross(X,S);vec2 u=vec2(dot(v,X),dot(v,Y));float f=step(0.,dot(v,S)),r=length(u),h=atan(u.y,u.x),R=.135;float k=T(vec2(h*.4775+.02*uTime,r*.7-uTime*.03)).g,q=T(vec2(h*1.2732-.01*uTime,.4)).r;
 float co=exp(-max(0.,r-R)*13.)*(.10+k*k*.85)+exp(-max(0.,r-R)*60.)*1.35+pow(max(0.,1.-abs(r-R)*3.2),6.)*q*q*.42;c+=f*step(R,r)*co*mix(vec3(1.,.42,.86),vec3(1.,.90,.78),exp(-(r-R)*24.));c=mix(c,vec3(.006,.002,.016),f*smoothstep(R+.002,R-.002,r));
 vec2 w=vec2(u.x*.94+u.y*.34,(u.y*.94-u.x*.34)*4.6);float rr=length(w),di=smoothstep(.20,.24,rr)*smoothstep(.46,.30,rr)*(.45+.9*T(vec2(rr*3.,atan(w.y,w.x)*.159-uTime*.01)).g);if(r>R||w.y<0.)c+=f*di*mix(vec3(1.,.55,.32),vec3(.8,.35,1.),smoothstep(.24,.44,rr))*.62;}
/* halkalı gezegen */{vec3 S=normalize(vec3(-.80,.24,-.42));vec3 X=normalize(cross(S,vec3(0.,1.,0.))),Y=cross(X,S);vec2 u=vec2(dot(v,X),dot(v,Y));float f=step(0.,dot(v,S)),r=length(u),R=.150;vec2 w=vec2(u.x*.96-u.y*.28,(u.y*.96+u.x*.28)*5.);float rr=length(w),hl=smoothstep(.20,.215,rr)*smoothstep(.33,.31,rr)*(.35+.65*step(.4,fract(rr*34.)));
 if(r<R){vec3 N=vec3(u/R,sqrt(max(0.,1.-r*r/R/R)));float li=max(0.,dot(N,normalize(vec3(.75,.35,.35)))),bt=T(vec2(N.x*.12+uTime*.001,(N.y*.96+N.x*.28)*.55)).g;vec3 q=mix(vec3(.10,.34,.52),vec3(.56,.86,.90),bt)*(.05+li*1.15)+vec3(.35,.7,1.)*pow(1.-N.z,3.)*.55*(.3+li);c=mix(c,q,f*smoothstep(R,R-.003,r));if(w.y>0.)hl=0.;}
 c+=f*hl*vec3(.62,.80,.95)*.42;c+=f*step(R,r)*exp(-(r-R)*28.)*vec3(.12,.34,.5)*.6;}
/* aşağıda dönen girdap */if(y<.02){float r=length(v.xz)/max(.04,-y+.02),h=atan(v.z,v.x),L_=log(r+.12),q=T(vec2((h+L_*2.1-uTime*.05)*.31831,L_*.32+uTime*.012)).g,z=T(vec2((h+L_*2.6-uTime*.08)*.63662,L_*.7+uTime*.02)).g,f2=T(vec2((h+L_*2.3-uTime*.06)*1.2732,L_*1.6+uTime*.03)).r,k=smoothstep(.02,-.16,y);vec3 e2=vec3(.30,.10,.60)*pow(smoothstep(.40,.78,q),1.6)*(.35+f2)*.80+vec3(.08,.42,.66)*pow(smoothstep(.50,.84,z),2.)*(.3+f2)*.62;e2+=vec3(1.,.72,.92)*exp(-r*3.4)*1.3+vec3(.45,.20,.9)*exp(-r*1.1)*.30;c=mix(c,vec3(.012,.006,.036)+e2,k);}
gl_FragColor=vec4(c,1.);}` });
    const d = this.dome = new THREE.Mesh(new THREE.SphereGeometry(800, 40, 28), m); d.frustumCulled = false; d.renderOrder = 2; /* gök en son */ g.add(d);
  },
  /** dünyayı gizler ya da geri getirir; ışığı ve sisi boyuta çevirir. World.update sonrasında çağrılır */
  hava() {
    const v = !!OTE.on, w = World; if (v !== !!this.hv) { this.hv = v; w.lampLock = v; if (!v) { for (const c of w.kok || []) if (c._ot) { c._ot = 0; c.visible = true; } if (this.g) this.g.visible = false; } } if (!v) return;
    for (const c of w.kok || []) if (c.visible && !c.isLight && !c._ot0) { if (c.type === 'Object3D' && !c.children.length) { c._ot0 = 1; continue; } c.visible = false; c._ot = 1; } this.g.visible = true;
    const T = G.now, P = G.pl.pos; w.fog.color.setRGB(.085, .036, .165); w.fog.near = 46; w.fog.far = 270; U.uSun.value.set(.10, .74, -.52).normalize(); w.sun.target.position.copy(P); w.sun.position.copy(P).addScaledVector(U.uSun.value, 90); w.sun.color.setRGB(1, .86, .98); w.sun.intensity = 2.7; w.hemi.color.setRGB(.66, .60, 1); w.hemi.groundColor.setRGB(.62, .36, .74); w.hemi.intensity = 2.5; U.uNight.value = .3; U.uRim.value.setRGB(.95, .72, 1.25); if (Rn.sunI) Rn.sunI.k = 0;
    let bi = -1, bd = 34; for (let i = 0; i < 4; i++) { const [x, z] = OTE.yer(i), d = dist2(P.x, P.z, x, z); if (d < bd) { bd = d; bi = i; } } w.lamp.position.set(P.x, P.y + 4.4, P.z); w.lamp.color.set(bi < 0 ? '#b48aff' : OTT[bi].c).lerp(_cB.setRGB(1, .95, 1), .5); w.lamp.intensity = 13 + Math.sin(T * 2.1) * 1.2;
  },

  /* ---------- her adım ---------- */
  /** Öte Âlem’de saat başını beklerken de uyanacak tek bossu hazırla. */
  hazirla() {
    if (G.bossK && (Saat.canli() || G.bossT > 0 && G.bossT <= 10)) Boss.hazirla(G.bossK);
  },
  adim(dt) {
    const p = G.pl; if (!p) return; const P = p.pos, on = OTE.ic(P.x, P.z, 14) && P.y > OTE.y - 40 ? 1 : 0;
    if (!this.yr && G.now > 1) { const [x, z] = OTYR; this.yr = this.yarik(G.scene, x, walkH(x, z), z, Math.atan2(-x, -z), OTC[0], OTC[1]); }
    if (this.yr) { const d = dist2(P.x, P.z, ...OTYR), v = !on && !ADA.on && !ZIN.on && !KULE.on && !OTG.on && d < 150; this.yr.g.visible = v; if (v && d < 70) this.yarikAdim(this.yr, dt); }
    if (on !== OTE.on) { OTE.on = on; if (on) { this.kur(); ADA.on = 2; this.ic.so = 0; this.etT = 0; this.mT = 0; } else { if (ADA.on === 2) ADA.on = 0; this.bosalt(); } this.hava(); }
    if (!on) return; ADA.on = 2; if (p.fly) p.setRide(0); if (OTE.kis(P, .45) && P.y < OTE.y - 1) P.y = walkH(P.x, P.z); for (const m of G.mobs) if (m.alive) OTE.kis(m.pos, .6); if (p.pet) OTE.kis(p.pet.pos, .3);
    const T = G.now, B = G.boss && !G.boss.solo ? G.boss : null; if (B?.mineF > 0) this.pay = [B.ep, B.mineF]; this.yarikAdim(this.ic, dt); for (const k of this.kz) { k.q.position.y = k.y + Math.sin(T * k.h + k.p) * 3.2; k.q.rotation.y = T * k.h * .22 + k.p; } if (rnd() < dt * 16) { const a = rnd() * TAU, R = rnd() * 26; Fx.p(P.x + Math.cos(a) * R, P.y - 3 + rnd() * 9, P.z + Math.sin(a) * R, (rnd() - .5) * .3, .35 + rnd() * .5, (rnd() - .5) * .3, 3.4, .13, _cA.set(rnd() < .5 ? '#c49aff' : '#8fe8ff'), { d: 1 }); }
    for (let i = 0; i < 4; i++) {
      const [x, z, , y] = OTE.yer(i), u = !!(B && B.k === BOSS_ORDER[i]), d = dist2(P.x, P.z, x, z), s = this.bl[i]; this.is[i].visible = u && B.alive; s.visible = !u; if (s.visible) { s.rotation.y = T * .12 + i; s.material.uniforms.a.value = .85 + .15 * Math.sin(T * 1.1 + i * 2); }
      /* mühürlü boss: billurun içinde uyur */ let h = this.L[i]; if (u) { this.coz(i); continue; } const uz = Rn.qi ? 74 : 44; if (!h && d < uz && (Math.floor(T * 60) + i * 7) % 24 === 0) { const q = BOSS[BOSS_ORDER[i]]; h = this.L[i] = new Beast(BOSS_ORDER[i], q.sc * .92); h.u.uTint.value.set(OTT[i].c).lerp(_cB.setRGB(.55, .5, .75), .72); h.root.position.set(x, y, z); h.root.rotation.y = Math.atan2(OTE.x - x, OTE.z - z); G.scene.add(h.root); } else if (h && d > uz + 14) { this.coz(i); continue; }
      if (h) { h.setLod(lodSec(Rn.cam.position.distanceTo(h.root.position), h.h)); h.root.position.y = y + .5 + Math.sin(T * .7 + i) * .22; h.update(dt * .16, { mv: 0 }); }
    }
    if ((this.etT -= dt) <= 0) { this.etT = 1; this.levha(); if (!B) this.hazirla(); } if ((this.mT -= dt) <= 0) { this.mT = 3; this.muhafiz(); }
  },
  coz(i) { const h = this.L[i]; if (h) { h.dispose(); this.L[i] = null; } },
  bosalt() { for (let i = 0; i < 4; i++) this.coz(i); for (let i = G.mobs.length - 1; i >= 0; i--) if (G.mobs[i].ote) { G.mobs[i].gone(); G.mobs.splice(i, 1); } this.M = []; const b = G.boss; if (b && !b.solo) { b.alive = false; b.b.dispose(); G.boss = null; } G.bosIs = 0; },
  levha() {
    this.et.forEach((e, i) => { const h = this.hal(i), n = Math.ceil(h.s / 60), v = h.s < 600 ? esur(h.s) : n < 60 ? _t('uhgwif2', '{0} dk', n) : _t('xjf5haf', '{0} sa {1} dk', Math.floor(n / 60), n % 60), y = h.u ? _t('on9p0uc', 'Uyanık · {0} kaldı', v) : _t('tv6xur0', '{0} sonra uyanır', v); if (e.y === y) return; e.y = y; const c = e.cv.image, g = c.getContext('2d'); g.clearRect(0, 0, 512, 176); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '700 74px Marhey, "Alegreya Sans", sans-serif'; g.lineWidth = 12; g.strokeStyle = 'rgba(14,4,30,.92)'; g.strokeText(e.ad, 256, 82, 490); g.fillStyle = e.c; g.fillText(e.ad, 256, 82, 490); g.font = '700 42px "Alegreya Sans"'; g.lineWidth = 9; g.strokeText(y, 256, 144, 490); g.fillStyle = h.u ? '#ffe9a0' : '#efe6ff'; g.fillText(y, 256, 144, 490); e.cv.needsUpdate = true; });
  },
  /** her mühürlü adada iki muhafız; boss uyanınca çekilirler */
  muhafiz() {
    const S = G.S, B = G.boss; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const n = i * 2 + j, q = this.M[n] ||= { t: 0 }, u = B && !B.solo && B.k === BOSS_ORDER[i]; if (q.m && !q.m.alive) { q.m = null; q.t = G.now + 75; } if (u) { if (q.m && !(q.m.foe === G.pl && q.m.st === 'chase')) { const k = G.mobs.indexOf(q.m); if (k >= 0) { q.m.gone(); G.mobs.splice(k, 1); } q.m = null; } continue; } if (q.m || q.t > G.now) continue; const [x, z, t] = OTE.yer(i), a = t + PI + (j ? .9 : -.9), X = x + Math.sin(a) * 14, Z = z - Math.cos(a) * 14; q.m = G.spawn({ k: OTT[i].ks, lv: S.lvl + 1, sc: 1.35, ad: _t('3y937m9', 'Mühür Muhafızı'), x: X, z: Z }); q.m.ote = 1; }
  },
  /** otonun hedefi: uyanık boss, yoksa en yakın muhafız */
  hedef() { const P = G.pl.pos, b = G.boss; if (G.bosIs && b?.alive && !b.solo && b.ep === G.bosIs) return b; let e = null, d = 1e9; for (const m of G.mobs) if (m.alive && m.ote) { const q = dist2(P.x, P.z, m.pos.x, m.pos.z); if (q < d) { d = q; e = m; } } return e; },
  /** adalar arası yürüyüş: önce yolun ağzına, sonra karşıya */
  yol(P, x, z) {
    const a = OTE.par(P.x, P.z).b, b = OTE.par(x, z).b, no = k => k < 0 ? -1 : k % 10, ag = (i, R) => { const t = OTE.A[i].t; return [OTE.x + Math.sin(t) * R, OTE.z - Math.cos(t) * R]; }; if (a === b) return [x, z]; const i = no(a), j = no(b);
    if (a >= 10) return i === j ? [x, z] : ag(i, OTE.hr - 4); if (a >= 0) { const [X, Z] = ag(i, OTE.A[i].R - OTE.ar + 2); return dist2(P.x, P.z, X, Z) > 3 ? [X, Z] : ag(i, OTE.hr - 4); }
    const [X, Z] = ag(j, OTE.hr - 3), t = OTE.A[j].t, y = Math.abs((P.x - OTE.x) * -Math.cos(t) - (P.z - OTE.z) * Math.sin(t)), f = (P.x - OTE.x) * Math.sin(t) - (P.z - OTE.z) * Math.cos(t); return y < 1.6 && f > OTE.hr - 7 ? ag(j, OTE.A[j].R - OTE.ar + 3) : dist2(OTE.x, OTE.z, P.x, P.z) < 5 || this.saatte(P, X, Z) ? this.dolas(P, X, Z) : [X, Z];
  },
  ara(P, x, z) { const [X, Z] = this.yol(P, x, z); return X === x && Z === z ? null : { x: X, z: Z }; },
  saatte(P, X, Z) { const dx = X - P.x, dz = Z - P.z, l = Math.hypot(dx, dz) || 1, t = clamp(((OTE.x - P.x) * dx + (OTE.z - P.z) * dz) / l, 0, l); return Math.hypot(P.x + dx / l * t - OTE.x, P.z + dz / l * t - OTE.z) < 3.4; },
  dolas(P, X, Z) { const dx = X - P.x, dz = Z - P.z, l = Math.hypot(dx, dz) || 1, s = (OTE.x - P.x) * dz - (OTE.z - P.z) * dx > 0 ? 1 : -1; return [OTE.x - dz / l * 5.6 * s, OTE.z + dx / l * 5.6 * s]; },

  /* ---------- geçiş ---------- */
  /** i: yanına gidilecek boss; boşsa giriş meydanı */
  git(i) {
    const p = G.pl, son = () => { if (i === undefined || !OTE.on) return; const [x, z] = OTE.yer(i), t = OTE.A[i].t; G.way = { x: x - Math.sin(t) * 15, z: z + Math.cos(t) * 15 }; }; UI.close(); if (OTE.on) { son(); return; } if (!this.acik()) { UI.toast(_t('rbf4xd7', 'Yarık daha açılmadı. Hikâyede biraz daha ilerle')); return; } const e = Kapi.engel(); if (e) { UI.toast(e, 'warn'); return; }
    Etk.birak(); Balik.bitir(); UI.auto(0); G.way = null; this.kur(); const y = this.yr, yk = y && dist2(p.pos.x, p.pos.z, y.pos.x, y.pos.z) < 9; Rn.oa = 1; this.gc = 1;
    if (!Kapi.gec(() => { this.gc = 0; Kapi.koy(OTE.x, OTE.z + OTE.hr - 6.4, PI, OTE.y); this.adim(0); }, { g: yk ? y : undefined, c: OTC, yk: 1, sure: 1.05, son: () => { const S = G.S; UI.banner(_t('uegh6ji', 'Öte Âlem'), Saat.canli() ? _t('8fo12mc', '{0} uyanık', BOSS[Saat.k(Saat.ep())].ad) : _t('se5w86q', 'Efsanevi bosslar burada mühürlü'), 'rg'); if (!S.ote) { S.ote = 1; UI.toast(_t('dlk1i2s', 'Her boss kendi adasında uyur. Saati gelince mührü kırılır'), 'good'); G.save(1); } son(); } })) { Rn.oa = 0; this.gc = 0; }
    else this.hazirla();
  },
  don() { const p = G.pl; if (!OTE.on || !p.alive) return; if (!Isin.gec(() => this.don())) return; UI.auto(0); G.way = null; Rn.oa = 1; const y = this.yr; Kapi.gec(() => { Kapi.koy(y.pos.x + y.dx * 2.6, y.pos.z + y.dz * 2.6, y.ry); this.adim(0); }, { g: this.ic, c: ['#4ab8ff', '#ffe9b0'], yk: 1, sure: 1.05, son: () => G.save(1) }); },
  canlan(p) { p.pos.set(OTE.x, OTE.y, OTE.z + 11); p.ry = PI; G.cam.snap = 1; G.cam.yaw = PI; },
  harita(g, f, k) { const c = (x, z, r, q) => { const [X, Y] = f(x, z, 1); g.fillStyle = q; g.beginPath(); g.arc(X, Y, r * k, 0, TAU); g.fill(); return [X, Y]; }; g.save(); g.fillStyle = '#1a0c34'; { const [X, Y] = f(OTE.x, OTE.z, 1); g.beginPath(); g.arc(X, Y, 400 * k, 0, TAU); g.fill(); } g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const [x, z] = OTE.yer(i), a = f(OTE.x, OTE.z, 1), b = f(x, z, 1); g.strokeStyle = '#8f7fae'; g.lineWidth = OTE.bw * 2 * k; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } c(OTE.x, OTE.z, OTE.hr, '#a898c4'); for (let i = 0; i < 4; i++) { const [x, z] = OTE.yer(i), u = this.hal(i).u; c(x, z, OTE.ar, OTT[i].z2); c(x, z, OTE.ar * .5, u ? OTT[i].c : 'rgba(240,230,255,.28)'); } c(OTE.x, OTE.z + OTE.hr - 3.6, 3.4, '#7ad8ff'); g.restore(); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Ote.adim(dt); return r; };
  const w = World.update; World.update = function (...a) { const v = w.apply(this, a); if (OTE.on || Ote.hv) Ote.hava(); return v; };
  const yk = Gizli.yakin, dk = Gizli.dokun; Gizli.yakin = function (P) { if (OTG.on || Kapi.on) return yk.call(this, P); const y = OTE.on ? Ote.ic : Ote.yr; if (y && y.g.visible && dist2(P.x, P.z, y.pos.x, y.pos.z) < 4.6 && Math.abs(P.y - y.pos.y) < 4) return { k: 'ote' + OTE.on, giz: { ote: 1, ad: OTE.on ? _t('mp2c458', 'Kökova’ya dön') : _t('px3flwj', 'Öte Âlem’e geç'), h: 3, pos: y.pos } }; return OTE.on ? null : yk.call(this, P); }; Gizli.dokun = function (n) { if (n.ote) return OTE.on ? Ote.don() : Ote.git(Saat.canli() ? BOSS_ORDER.indexOf(Saat.k(Saat.ep())) : undefined); return dk.call(this, n); };
  const mr = UI.marks; UI.marks = function (g, f, sc, big) { mr.call(this, g, f, sc, big); if (OTE.on || ADA.on || ZIN.on || KULE.on) return; const [x, y] = f(...OTYR), r = (big ? 6 : 4.4) * sc; g.save(); g.translate(x, y); g.fillStyle = '#b07aff'; g.strokeStyle = 'rgba(30,6,50,.95)'; g.lineWidth = 1.2 * sc; g.beginPath(); g.ellipse(0, 0, r * .5, r, 0, 0, TAU); g.stroke(); g.fill(); g.fillStyle = '#f0e4ff'; g.beginPath(); g.ellipse(0, 0, r * .18, r * .66, 0, 0, TAU); g.fill(); g.restore(); };
}
