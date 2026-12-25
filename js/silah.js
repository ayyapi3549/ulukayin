'use strict';
/* ==================== SİLAH KOSTÜMLERİ ==================== */
/* Kostüm silahın türünü değiştirmez: kılıç kılıç, yay yay kalır. Metalin rengi, üstündeki ekler,
   çevresini saran enerji ve tanecikler değişir. Aynı kostüm dört sınıfta da çalışır; eklerin yeri
   silah ağının kendi kenarından ölçülür. */
SUS.silah = [
  { k: 'kor', ad: _t('ii2eh01', 'Alaz Dili'), f: 880, c: ['#ff7a2a', '#ffd06a'], m: 0, g: ['#5a3a30', '#ff8a3a', '#ffb23e', 1.1, 1.1, 1], s: _t('y828gzs', 'Sönmeyen ateşte dövüldü. Savurdukça alevi uzar.') },
  { k: 'buzul', ad: _t('danrjir', 'Buzul Özü'), f: 880, c: ['#6ac8ff', '#e8fbff'], m: 1, g: ['#a8d4f0', '#8fe0ff', '#dff4ff', 1, 1.1, 0], s: _t('pkwwd9l', 'Kutup buzundan koparıldı. Kenarında buz iğneleri biter.') },
  { k: 'yildirim', ad: _t('ak957lz', 'Gök Gürleyen'), f: 980, c: ['#5a8cff', '#dfeaff'], m: 2, g: ['#4a5878', '#7ab0ff', '#c8d8ff', 1.3, 1.05, 1], s: _t('4xmsdsp', 'Şimşek düşen kayadan çıktı. İçinde hâlâ çakın gezer.') },
  { k: 'ay', ad: _t('i8hcfr3', 'Hilal'), f: 680, c: ['#a8b8ff', '#ffffff'], m: 3, g: ['#c8d0e8', '#c0c8ff', '#f0f4ff', .9, 1, 0], s: _t('um85n8l', 'Ay gümüşü. Kabzasında bir hilal durur.') },
  { k: 'bahar', ad: _t('v71r9dv', 'Bahar Dalı'), f: 580, c: ['#6adf5a', '#ffc0dc'], m: 4, g: ['#8a9a6a', '#8fff7a', '#c8a050', .8, 1, 0], s: _t('r30t42y', 'Kesildiği daldan hâlâ filiz verir.') },
  { k: 'erlik', ad: _t('ovn9hmf', 'Erlik’in Dişi'), f: 980, c: ['#a03aff', '#ff3a5a'], m: 5, g: ['#2a2230', '#c04aff', '#6a2a48', 1.2, 1.2, 1], s: _t('qnd1ugc', 'Yeraltının kapısından söküldü. Baktıkça karanlık bakar.') },
  { k: 'tan', ad: _t('a2t767s', 'Tan Kanadı'), f: 980, c: ['#ffc24a', '#fff6d8'], m: 6, g: ['#f0d8a0', '#fff0a0', '#ffc83a', 1.2, 1.1, 1], s: _t('q5g50h8', 'Günün ilk ışığından dövüldü, kabzasından kanat açar.') },
  { k: 'dokuz', ad: _t('k9jj42m', 'Dokuz Gök'), f: 0, kz: _t('dyh43sr', 'Gök Kulesi’nin 45. katını geçince gelir. Satılmaz.'), c: ['#5ae0ff', '#ffd46a'], m: 7, g: ['#28406a', '#6af0ff', '#ffd46a', 1.6, 1.15, 1], s: _t('aeb2jfr', 'Dokuz göğün her birinden bir yıldız taşır.') }
];
{ const o = Object.assign({}, SUST); for (const k in o) delete SUST[k]; for (const k in o) { SUST[k] = o[k]; if (k === 'kost') SUST.silah = _t('92tlarg', 'Silah'); } } TAMF.silah = 200; DTUR.splice(3, 0, ['silah', _t('92tlarg', 'Silah')]); Dolap.bos.silah = [_t('hueag1y', 'Kendi silahın'), _t('3by3xqh', 'Elindeki silah nasılsa öyle görünür.')];
Object.assign(SOZ, {
  'silah:kor': { o: { atk: 5, kh: 8 }, y: [_t('gsb4bol', 'Alaz'), _t('izrm280', 'Her sekizinci vuruşun çevreye saldırının %60’ı kadar ateş saçar.')] },
  'silah:buzul': { o: { atk: 3, def: 5, crit: 1 }, y: [_t('spd5oog', 'Kırağı'), _t('ba0r5eb', 'Her sekizinci vuruşun çevredeki düşmanları 2 saniye yavaşlatır.')] },
  'silah:yildirim': { o: { atk: 4, bk: 4 }, y: [_t('ccis9gx', 'Çakın Zinciri'), _t('k7l6at0', 'Her sekizinci vuruşun yakındaki üç düşmana da sıçrar.')] },
  'silah:ay': { o: { crit: 3, rh: 20, atk: 2 } },
  'silah:bahar': { o: { hp: 5, ch: 60, em: 1 }, y: [_t('yxf29d5', 'Can Suyu'), _t('zdwy82s', 'Her on ikinci vuruşun canının %2’sini geri verir.')] },
  'silah:erlik': { o: { atk: 7, em: 2, kh: 10 } },
  'silah:tan': { o: { atk: 5, hp: 4, au: 6 } },
  'silah:dokuz': { o: { atk: 6, hp: 6, crit: 2, bk: 3 }, y: [_t('4exvk4c', 'Yıldız Düşüşü'), _t('oa7xh61', 'Her onuncu vuruşunda hedefe bir yıldız düşer, saldırının %120’si kadar vurur.')] }
});
/* VIP 8 armağanı */
VIPO[7].push(_t('crb8hrh', 'Tan Kanadı silah kostümü'));

const Silah = {
  /** silah genomuna kostümü giydir */
  giy(g, k) { const x = k && susOf('silah', k); if (!x) return g; const q = x.g; return Object.assign({}, g, { c1: q[0], c2: q[1], cg: q[2], e: Math.min(2.4, Math.max(q[3], g.e || 0)), wid: Math.max(g.wid || 1, q[4]), spikes: q[5], sk: k }); },
  px: { value: 400 }, prof: {}, ekG: {}, n: 0,
  /** ağın kenar çizgisi: y dilimi başına [z en az, z en çok, x en çok] */
  profil(t, geo, s) {
    const K = this.prof[t]; if (K) return K; const P = geo.attributes.position, B = { y0: 9, y1: -9, d: [] }, v = i => [P.getX(i) * s, P.getY(i) * s, P.getZ(i) * s]; for (let i = 0; i < P.count; i++) { const y = v(i)[1]; B.y0 = Math.min(B.y0, y); B.y1 = Math.max(B.y1, y); }
    const n = 28; for (let i = 0; i < n; i++) B.d.push([9, -9, 0]); for (let i = 0; i < P.count; i++) { const [x, y, z] = v(i), d = B.d[Math.min(n - 1, Math.floor((y - B.y0) / (B.y1 - B.y0) * n))]; d[0] = Math.min(d[0], z); d[1] = Math.max(d[1], z); d[2] = Math.max(d[2], Math.abs(x)); }
    for (let i = 1; i < n; i++) if (B.d[i][0] > 5) B.d[i] = B.d[i - 1].slice(); B.at = y => B.d[clamp(Math.floor((y - B.y0) / (B.y1 - B.y0) * n), 0, n - 1)]; return this.prof[t] = B;
  },
  /** kostümün silaha eklediği parçalar */
  ek(k, t, B) {
    const key = k + t; if (key in this.ekG) return this.ekG[key]; const x = susOf('silah', k), [c, c2] = x.c, b = new GB(), r = mulberry(hashStr(key)), big = t === 'pence' ? .5 : t === 'asa' ? .9 : 1;
    /* etkin kenar: ek dizilecek y aralıkları; kök (kabza) ve uç */
    const R = { kilic: [[.24, .86]], pence: [[.12, .36]], yay: [[.2, .66], [-.66, -.2]], asa: [[B.y1 - .42, B.y1 - .1]] }[t], kok = { kilic: .13, pence: .055, yay: 0, asa: B.y1 - .46 }[t], uc = B.y1;
    const diz = (n, f) => R.forEach(([a, z], q) => { for (let i = 0; i < n; i++) { const y = lerp(a, z, (i + .5) / n), d = B.at(y); f(y, d, i, q); } });
    if (k === 'buzul') { diz(t === 'pence' ? 4 : 6, (y, d, i) => { for (const s of [1, -1]) { if (t !== 'asa' && s > 0 === (i % 2 > 0)) continue; const u = (.06 + r() * .075) * big, z = s > 0 ? d[1] : d[0]; b.add(octa(), { p: [(r() - .5) * .02, y, z + s * u * .32], r: [s * (.62 + r() * .5), r() * 2, 0], s: [.017 * big, u, .017 * big], c: '#bfeaff', c2: '#ffffff', e: .55, ao: .05 }); } }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; b.add(octa(), { p: [Math.cos(a) * .045 * big, kok, Math.sin(a) * .06 * big], r: [Math.sin(a) * .9, 0, -Math.cos(a) * .9], s: [.016 * big, .075 * big, .016 * big], c: '#9fdcff', c2: '#ffffff', e: .6, ao: .05 }); } }
    if (k === 'ay') { const h = torus(.10, 34, Math.PI * 1.25), R0 = .16 * big, y = t === 'asa' ? uc - .12 : kok; b.add(h, { p: [0, y, 0], r: [0, PI / 2, t === 'asa' ? -PI * .125 : PI * .875], s: [R0, R0, R0 * .7], c: '#dfe6ff', c2: '#ffffff', e: .7, ao: .05 }); b.add(sph(12, 9), { p: [0, y + (t === 'asa' ? 0 : -.0), 0], s: .035 * big, c: '#ffffff', e: 1.5 }); if (t === 'yay') for (const s of [1, -1]) b.add(torus(.12, 22, Math.PI * 1.2), { p: [0, s * .58, B.at(s * .58)[0]], r: [0, PI / 2, s > 0 ? .3 : PI + .3], s: .07, c: '#dfe6ff', e: .7 }); }
    if (k === 'bahar') { diz(t === 'pence' ? 4 : 7, (y, d, i) => { const s = i % 2 ? 1 : -1, z = s > 0 ? d[1] : d[0]; for (let q = 0; q < 2; q++) b.add(sph(7, 5), { p: [(q ? 1 : -1) * .014 * big, y + q * .02, z + s * .022 * big], r: [s * .8, q ? .7 : -.7, 0], s: [.007 * big, .042 * big, .019 * big], c: '#3a8a34', c2: '#9ff06a', e: .12, ao: .1 }); if (i % 3 === 1) { for (let p = 0; p < 5; p++) { const a = p / 5 * TAU; b.add(sph(7, 5), { p: [d[2] + .010, y + Math.cos(a) * .022 * big, Math.sin(a) * .022 * big + (d[0] + d[1]) / 2], s: [.006, .017 * big, .017 * big], c: '#ff9ac4', c2: '#ffe4f0', e: .25 }); } b.add(sph(7, 5), { p: [d[2] + .014, y, (d[0] + d[1]) / 2], s: .010 * big, c: '#ffe26a', e: .6 }); } }); }
    if (k === 'erlik') { diz(t === 'pence' ? 3 : 5, (y, d, i) => { for (const s of [1, -1]) { const z = s > 0 ? d[1] : d[0], u = (.07 + .03 * (i % 2)) * big; b.add(cone(6), { p: [0, y - u * .15, z + s * u * .36], r: [s * 2.05, 0, 0], s: [.014 * big, u, .02 * big], c: '#1c1420', c2: '#c86aff', e: .12, ao: .2 }); } }); b.add(sph(12, 9), { p: [0, kok, 0], s: [.045 * big, .035 * big, .035 * big], c: '#ff3a5a', e: 1.6 }); for (const s of [1, -1]) b.add(cone(7), { p: [0, kok + .055 * big, s * .11 * big], r: [s * .95, 0, 0], s: [.02 * big, .16 * big, .024 * big], c: '#2a1c2c', c2: '#d8b8c8', e: .06 }); }
    if (k === 'tan' || k === 'dokuz') { const N = 5; for (const s of [1, -1]) for (let i = 0; i < N; i++) { const a = .35 + i * .3, u = (.19 - i * .022) * big; b.add(sph(8, 6), { p: [0, kok + Math.cos(a) * u * .62, s * (Math.sin(a) * u * .62 + .03 * big)], r: [s * a, 0, 0], s: [.009 * big, u * .56, .024 * big], c: k === 'tan' ? '#ffb72a' : '#3a7ae0', c2: k === 'tan' ? '#fff4cc' : '#ffe08a', e: .45, ao: .1 }); } b.add(octa(), { p: [0, kok, 0], s: [.03 * big, .045 * big, .03 * big], c: x.c[1], e: 1.7 }); }
    if (k === 'dokuz') { let q = 0; diz(t === 'yay' ? 5 : 9, (y, d) => { if (q++ > 8) return; b.add(octa(), { p: [d[2] + .008, y, (d[0] + d[1]) / 2], s: [.008, .02 * big, .013 * big], c: '#fff2b0', e: 2 }); b.add(octa(), { p: [-d[2] - .008, y, (d[0] + d[1]) / 2], s: [.008, .02 * big, .013 * big], c: '#fff2b0', e: 2 }); }); }
    if (k === 'kor') { b.add(sph(12, 9), { p: [0, kok, 0], s: [.04 * big, .04 * big, .04 * big], c: '#ffb23a', e: 1.9 }); diz(t === 'pence' ? 3 : 5, (y, d, i) => { const s = i % 2 ? 1 : -1, z = s > 0 ? d[1] : d[0], u = .075 * big; b.add(cone(5), { p: [0, y + u * .3, z + s * u * .16], r: [s * .5, 0, 0], s: [.012 * big, u, .022 * big], c: '#3a2420', c2: '#ff9a3a', e: .7 }); }); }
    if (k === 'yildirim') { diz(t === 'pence' ? 3 : 4, (y, d, i) => { const s = i % 2 ? 1 : -1, z = s > 0 ? d[1] : d[0]; for (let q = 0; q < 2; q++) b.add(box(), { p: [0, y + q * .032 * big, z + s * (.018 + q * .022) * big], r: [s * (q ? .35 : 1.1), 0, 0], s: [.010, .052 * big, .013 * big], c: '#a8c8ff', c2: '#ffffff', e: 1.3 }); }); b.add(octa(), { p: [0, kok, 0], s: [.032 * big, .05 * big, .032 * big], c: '#cfe0ff', e: 1.9 }); }
    return this.ekG[key] = b.pos.length ? b.build() : null;
  },
  get ekM() { return this._em ||= propMat({ glow: 1.5 }); },
  /** silahı saran enerji: her kostümün ayrı akışı var */
  kabuk(x, s, bend) {
    return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { t: U.uTime, s: { value: s }, bd: { value: bend }, a: { value: new THREE.Color(x.c[0]) }, b: { value: new THREE.Color(x.c[1]) }, m: { value: x.m } },
      vertexShader: `uniform float t,s,bd,m;varying vec3 p,n,v;
void main(){p=position*s;p.z-=bd*p.y*p.y;float w=sin(p.y*31.-t*7.)*.5+.5;float e=.008+(m<.5?.020*w*w:m<1.5?.004:m<2.5?.010*w:.007);vec4 q=modelViewMatrix*vec4(p+normal*e,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
      fragmentShader: `uniform float t,m;uniform vec3 a,b;varying vec3 p,n,v;
float h(vec3 q){return fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5);}
float N(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float r=1.-abs(dot(normalize(n),normalize(v)));float k=0.,z=0.;
if(m<.5){float q=N(vec3(p.x*20.,p.y*13.-t*3.4,p.z*20.));k=smoothstep(.38,.85,q)*(.5+r)+r*r*.35;z=smoothstep(.55,.95,q);}
else if(m<1.5){float q=N(p*34.);k=pow(r,2.2)*1.1+smoothstep(.8,.97,q)*(.6+.4*sin(t*3.+q*40.));z=smoothstep(.5,1.,k);}
else if(m<2.5){float q=N(vec3(p.x*9.,p.y*9.-t*1.3,p.z*9.+t*2.));float l=smoothstep(.055,.0,abs(q-.5));float f=step(.35,fract(sin(floor(t*9.)*7.7)*43.));k=l*(1.2+f)+r*r*.35;z=l;}
else if(m<3.5){float q=fract(p.y*1.1-t*.32);k=smoothstep(.22,.0,abs(q-.5))*.7+pow(r,2.4)*.8;z=smoothstep(.12,.0,abs(q-.5));}
else if(m<4.5){float q=N(vec3(p.x*12.,p.y*7.-t*.7,p.z*12.));k=smoothstep(.5,.9,q)*.5+pow(r,2.6)*.55;z=smoothstep(.7,.95,q);}
else if(m<5.5){float q=N(vec3(p.x*14.,p.y*8.+t*1.5,p.z*14.));k=smoothstep(.42,.8,q)*.8*(.4+r)+pow(r,3.)*.7;z=smoothstep(.62,.9,q);}
else if(m<6.5){float q=fract(p.y*1.4-t*.55);k=smoothstep(.16,.0,abs(q-.5))*.9+pow(r,2.)*.75;z=.35+smoothstep(.1,.0,abs(q-.5));}
else{float q=N(p*42.);float w=N(vec3(p.x*7.,p.y*5.-t*.5,p.z*7.));k=pow(r,2.)*.7+smoothstep(.86,.98,q)*(1.4+sin(t*5.+q*90.))+w*w*.35;z=smoothstep(.4,.7,w);}
if(k<.02)discard;vec3 c=mix(a,b,clamp(z,0.,1.))*k*1.35;c*=.42;gl_FragColor=vec4(c,min(1.,k*.2));}` });
  },
  /** silahtan kopan tanecikler */
  toz(x, B, t) {
    const n = 18, S = new Float32Array(n * 4), P = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const y = t === 'asa' ? lerp(B.y1 - .5, B.y1, rnd()) : lerp(Math.max(.05, B.y0), B.y1, rnd()) * (t === 'yay' && i % 2 ? -1 : 1), d = B.at(y); P[i * 3] = (rnd() - .5) * .03; P[i * 3 + 1] = y; P[i * 3 + 2] = lerp(d[0], d[1], rnd()); for (let j = 0; j < 4; j++) S[i * 4 + j] = rnd(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('s', new THREE.BufferAttribute(S, 4)); const px = this.px, v = new THREE.Vector4();
    const o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { t: U.uTime, px, a: { value: new THREE.Color(x.c[0]) }, b: { value: new THREE.Color(x.c[1]) }, m: { value: x.m } },
      vertexShader: `attribute vec4 s;uniform float t,px,m;varying float o,h;
void main(){float l=fract(s.x+t*mix(.5,1.1,s.y));vec4 w=modelMatrix*vec4(position,1.);vec2 d=vec2(cos(s.z*6.28+t),sin(s.z*6.28+t*1.3));w.xz+=d*l*(m>3.5&&m<4.5?.22:.09);w.y+=(m>.5&&m<1.5||m>3.5&&m<4.5?-.28:.34)*l;vec4 q=viewMatrix*w;o=sin(l*3.1416);h=s.w;gl_Position=projectionMatrix*q;gl_PointSize=px*projectionMatrix[1][1]*mix(.018,.045,s.w)*o/max(.1,-q.z);}`,
      fragmentShader: `uniform vec3 a,b;varying float o,h;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float k=(exp(-r*r*5.)+smoothstep(.16,.0,min(abs(q.x),abs(q.y)))*(1.-r)*.6)*o;gl_FragColor=vec4(mix(a,b,h)*k*1.6,k*.5);}` }));
    o.frustumCulled = false; o.onBeforeRender = r => { r.getCurrentViewport(v); if (px.value !== v.w) { px.value = v.w; o.material.uniformsNeedUpdate = true; } }; return o;
  },
  /** Weapon ağı hazır olunca çağrılır */
  giydir(w) {
    const g = w.g, x = g.sk && susOf('silah', g.sk); if (!x || w.sx) return; const geo = w.geos[0], ms = w.mat.userData.uni.uMS.value, bend = w.mat.userData.uni.uBend.value, B = this.profil(w.mn + (g.t === 'mizrak' ? '_m' : ''), geo, ms), E = null, S = w.mesh.scale; w.sx = [];
    if (E) { const e = new THREE.Mesh(E, this.ekM); e.scale.copy(S); e.castShadow = false; w.root.add(e); w.sx.push(e); if (bend) e.rotation.x = -bend * .4; } const k = new THREE.Mesh(w.geos[Math.min(1, w.geos.length - 1)], this.kabuk(x, ms, bend)); k.scale.copy(S); k.renderOrder = 3; w.root.add(k); w.sx.push(k); const t = this.toz(x, B, g.t); t.scale.copy(S); t.renderOrder = 4; w.root.add(t); w.sx.push(t); this.gor(w);
  },
  gor(w) { const l = w.lod || 0; if (w.sx) w.sx.forEach((m, i) => { m.visible = i === w.sx.length - 1 ? l < 1 : l < 2; }); },

  /* ---------- savaşta ---------- */
  vurus(f) {
    const k = Dukkan.d.tak.silah, p = G.pl; if (!k || !Dukkan.var_('silah', k)) return; const n = ++this.n, x = f.pos.x, y = f.pos.y, z = f.pos.z, o = { pet: 1, nocrit: 1, yan: 1 };
    if (k === 'kor' && n % 8 === 0) setTimeout(() => { Fx.ring(V3(x, y, z), 3.2, '#ff7a2a', .5); Fx.burst(V3(x, y + .8, z), 26, '#ff8a3a', { v: 7, s: .42, g: -3 }); G.aoe(x, z, 3, .6, o); Snd.fx('boom', .35); }, 70);
    if (k === 'buzul' && n % 8 === 0) setTimeout(() => { Fx.ring(V3(x, y, z), 3.4, '#bfeaff', .6); Fx.burst(V3(x, y + .5, z), 20, '#dff6ff', { v: 5, s: .3, g: 6 }); G.aoe(x, z, 3.4, .1, Object.assign({ slow: 2 }, o)); }, 70);
    if (k === 'yildirim' && n % 8 === 0) setTimeout(() => { const L = G.foes().filter(q => q !== f && dist2(x, z, q.pos.x, q.pos.z) < 8 + q.r).sort((a, b) => dist2(x, z, a.pos.x, a.pos.z) - dist2(x, z, b.pos.x, b.pos.z)).slice(0, 3); for (const q of L) { for (let i = 0; i < 9; i++) { const u = i / 8; Fx.p(lerp(x, q.pos.x, u) + (rnd() - .5) * .5, lerp(y + 1, q.pos.y + .8, u) + (rnd() - .5) * .5, lerp(z, q.pos.z, u) + (rnd() - .5) * .5, 0, 0, 0, .28, .4, _cA.set('#9fc4ff'), {}); } Fx.burst(V3(q.pos.x, q.pos.y + .8, q.pos.z), 14, '#bfd8ff', { v: 7, s: .25 }); G.dmgTo(q, .55, o); } if (L.length) Snd.fx('cast', .6); }, 60);
    if (k === 'bahar' && n % 12 === 0 && p.hp < p.max) { const h = p.max * .02; p.hp = Math.min(p.max, p.hp + h); Fx.burst(p.pos, 12, '#8fff9a', { v: 2, g: -2, s: .3 }); Fx.float(V3(p.pos.x, p.pos.y + 2, p.pos.z), '+' + Sg.sy(h), '#8fffa0', .9); UI.dirty = 1; }
    if (k === 'dokuz' && n % 10 === 0) setTimeout(() => { Fx.pillar(V3(x, y, z), .9, 14, '#8fe8ff', .7); Fx.burst(V3(x, y + .8, z), 30, '#ffe08a', { v: 8, s: .4 }); if (f.alive) G.dmgTo(f, 1.2, o); Snd.fx('crit', .8); }, 160);
  }
};
Object.defineProperty(Weapon.prototype, 'onfit', { get() { return () => { Silah.giydir(this); this._of?.(); }; }, set(f) { this._of = f; } });
{ const l = Weapon.prototype.setLod, d = Weapon.prototype.dispose; Weapon.prototype.setLod = function (v) { l.call(this, v); Silah.gor(this); }; Weapon.prototype.dispose = function () { d.call(this); this.sx?.forEach((m, i) => { if (m.material !== Silah._em) m.material.dispose(); if (m.isPoints) m.geometry.dispose(); }); this.sx = null; }; }
