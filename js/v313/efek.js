'use strict';
/* ==================== BECERİ IŞIKLARI ==================== */
/* Her ışık tek bir yüzeydir, biçimi gölgelendiricide çizilir: keskin çekirdek, renkli gövde. Işık arkasını biraz örter, bu yüzden
   gündüz çimenin üstünde de net görünür. Malzemeler havuzda bekler; her vuruşta yeniden derlenip oyunu takmaz. */
{
  const VD = 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    /* kameraya dönük kare; a: dönüş, s: en ve boy, on: kameraya doğru pay */
    VK = 'varying vec2 u;uniform float a;uniform vec3 s;void main(){u=position.xy;vec2 q=u*s.xy;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));vec4 m=viewMatrix*vec4(modelMatrix[3].xyz,1.);m.xyz*=1.-min(.4,s.z/max(1.,-m.z));m.xy+=q;gl_Position=projectionMatrix*m;}',
    B0 = 'varying vec2 u;uniform float p;uniform vec3 c;float h_(float n){return fract(sin(n*91.7)*4375.5);}', AK = 'vec3 ak=mix(c,vec3(1.),.72);';
  const EF = {
    /* biçme: baştan kuyruğa incelen hilal */
    sw: [VD, B0 + `void main(){float q=1.-(1.-p)*(1.-p),hd=q*1.6,t=(hd-u.x)/.66;if(t<0.||t>1.)discard;float ta=smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x)*smoothstep(0.,.05,t),r=u.y,w=mix(1.,.30,t)*ta,b=(r-(1.-w))/max(w,.01);if(b<0.)discard;${AK}float st=.42+.58*smoothstep(h_(floor(r*24.))*.7,h_(floor(r*24.))*.7+.3,1.-t),ed=smoothstep(.80,.94,r)*smoothstep(1.,.97,r),bo=pow(b,1.6)*smoothstep(1.,.96,r),f=(1.-t*t)*(1.-smoothstep(.7,1.,p));gl_FragColor=vec4(c*bo*st*1.25*f+ak*ed*f*1.7,clamp((bo*st*.6+ed*.85)*f,0.,.9));}`],
    /* yerde açılan darbe halkası */
    ring: [VD, B0 + `void main(){float r=u.y,e=smoothstep(.70,.92,r)*smoothstep(1.,.95,r),g=pow(r,3.)*smoothstep(1.,.9,r),n=.72+.28*sin(u.x*62.8+p*5.),f=(1.-p)*(1.-p*.5);${AK}gl_FragColor=vec4(c*g*n*1.1*f+ak*e*f*1.35,clamp((g*.35+e*.7)*f,0.,.85));}`],
    /* ışık sütunu */
    pil: ['varying vec2 u;varying float n;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),hq=q.xyz-up*dot(q.xyz,up);n=dot(normalize(normalMatrix*normal),-normalize(hq));gl_Position=projectionMatrix*q;}',
      'varying vec2 u;varying float n;uniform float p;uniform vec3 c;void main(){float y=u.y,s=pow(abs(sin(u.x*44.+p*5.)),7.)*.5+pow(abs(sin(u.x*25.-p*8.)),12.)*.8,w=.65+.35*sin(y*8.-p*24.+u.x*12.56);float ex=sqrt(max(0.,1.-n*n)),fd=1.-smoothstep(.58,.99,ex),rm=smoothstep(.15,.66,ex)*fd;float k=pow(1.-y,1.5)*smoothstep(0.,.10,y)*smoothstep(0.,.12,p)*(1.-smoothstep(.45,1.,p))*w*(rm*.34+fd*(.05+s*.12)+rm*s*.30+fd*.14*smoothstep(.2,.05,y));gl_FragColor=vec4(c*k*1.25+vec3(1.)*k*k*.5,clamp(k*.75,0.,.6));}'],
    /* pençe: yukarıdan aşağı yırtılan dört iz */
    pence: [VK, B0 + `void main(){vec2 q=u;float L=0.,K=0.,fr=1.25-2.7*min(1.,p*3.);for(int i=0;i<4;i++){float o=(float(i)-1.5),ln=1.-.13*abs(o),yy=q.y/ln,m=max(0.,1.-yy*yy),x=q.x-o*.34-.24*yy*yy+.12,w=.062*m*(1.-.65*p),d=abs(x),v=smoothstep(fr,fr+.22,yy+h_(float(i)+3.)*.25);K+=v*smoothstep(w,w*.4,d)*step(.004,w);L+=v*exp(-d*d/(w*w*6.+.0004))*m;}L=min(L,1.);float f=1.-smoothstep(.38,1.,p);${AK}gl_FragColor=vec4((c*L*.62+ak*K*1.05)*f,clamp(L*.42+K,0.,.95)*f);}`],
    /* vuruş yıldızı */
    darbe: [VK, B0 + `void main(){float r=length(u),an=(atan(u.y,u.x)+3.1416)*2.0690+h_(p*0.+floor(c.r*37.))*3.,i=floor(an),q=abs(fract(an)-.5)*2.,L=(.4+.6*h_(i+c.g*9.))*(.62+.38*min(1.,p*4.)),y=max(0.,1.-r/L),ra=smoothstep(.95*y,.35*y,q)*step(.01,y)*(1.-smoothstep(.25,.9,p)),co=exp(-r*r*(42.+90.*p))*(1.-p),ri=smoothstep(.055,0.,abs(r-(.22+.72*(1.-(1.-p)*(1.-p)))))*(1.-p);${AK}gl_FragColor=vec4(c*(ra*.8+ri*.8)+ak*(ra*y*.8+co*1.1),clamp(ra*.7+ri*.5+co,0.,.92));}`],
    /* yerdeki tılsım çemberi */
    muhur: [VD, B0 + `uniform float d;float l_(float r,float a,float w){return smoothstep(w,w*.35,abs(r-a));}float ng(float a,float n){float g=6.28318/n;return cos(floor(.5+a/g)*g-a);}void main(){float r=length(u);if(r>1.)discard;float an=atan(u.y,u.x),s=min(1.,p*d*3.2),f=smoothstep(0.,.05,p)*(1.-smoothstep(1.-.35/d,1.,p)),a1=an+p*d*.8,a2=an-p*d*1.1;float k=l_(r,.965,.020)+l_(r,.80,.013)+l_(r,.44,.013);k+=step(.55,fract(a1*3.8197))*step(.845,r)*step(r,.92)*.8;k+=l_(r*ng(a2,3.),.40,.013)*step(r,.80)+l_(r*ng(a2+1.0472,3.),.40,.013)*step(r,.80);k+=step(.62,fract(a2*1.9099))*step(.49,r)*step(r,.53);k*=step(fract(an/6.28318+.5),s);float g=pow(r,4.)*.35+exp(-r*r*7.)*.22;${AK}gl_FragColor=vec4((c*g+mix(c,ak,.45)*k*1.35)*f,clamp(g*.5+k*.8,0.,.88)*f);}`],
    /* yarılan yer */
    yarik: [VD, B0 + `void main(){float r=length(u);if(r>1.)discard;float an=atan(u.y,u.x),K=0.,G=0.;for(int i=0;i<8;i++){float f=float(i),b=f*.7854+h_(f+1.)*.6,z=b+.16*sin(r*11.+f*4.)+.07*sin(r*27.+f*9.),e=abs(mod(an-z+3.14159,6.28318)-3.14159)*r,ln=.55+.45*h_(f+7.),w=.052*max(0.,1.-r/ln);K+=smoothstep(w,w*.3,e)*step(.001,w);G+=exp(-e*e/(w*w*9.+.0005))*step(r,ln);}float s=smoothstep(p*5.+.05,p*5.-.1,r),f=1.-smoothstep(.55,1.,p),is=1.-smoothstep(.12,.75,p);K=min(K,1.)*s;G=min(G,1.)*s;gl_FragColor=vec4((c*G*.7+mix(c,vec3(1.),.5)*K*1.7)*is*f+vec3(.02,.01,.01)*K*f,clamp(K*.92+G*.3*is,0.,.95)*f);}`],
    /* dönen rüzgâr duvarı */
    girdap: [VD, B0 + `void main(){float y=u.y,s=0.,k=0.;for(int i=0;i<3;i++){float f=float(i),x=fract(u.x*(1.+f)+y*(.55+.3*f)-p*(3.2-f*.5)+f*.37),t=smoothstep(.45,.97,x)*smoothstep(1.,.985,x);float b=smoothstep(.0,.12,y-.1*f)*smoothstep(1.,.55,y);float n=h_(floor(y*15.)+f*7.),g=smoothstep(.0,.35,fract(y*15.))*smoothstep(1.,.65,fract(y*15.));s+=t*b*g*step(.35,n)*n;k+=smoothstep(.80,.97,x)*smoothstep(1.,.97,x)*b*g*step(.62,n);}float f=smoothstep(0.,.1,p)*(1.-smoothstep(.72,1.,p));${AK}gl_FragColor=vec4((c*s*1.1+ak*k*.8)*f,clamp(s*.5+k*.6,0.,.8)*f);}`],
    /* şimşek ve atılış şeridi: v ortada 0 */
    sim: ['varying vec2 u;varying vec3 k;attribute vec3 k_;void main(){u=uv;k=k_;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', `varying vec2 u;uniform float p;uniform vec3 c;void main(){float d=abs(u.y),co=smoothstep(.30,.08,d),g=exp(-d*d*7.),f=(1.-smoothstep(.35,1.,p))*(.75+.25*sin(p*70.+u.x*30.));gl_FragColor=vec4((c*g*1.1+vec3(1.)*co*2.)*f,clamp(g*.4+co,0.,.95)*f);}`],
    serit: ['varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', B0 + `void main(){float y=u.y,t=u.x,n=h_(floor(y*13.)),b=smoothstep(0.,.12,y)*smoothstep(1.,.88,y),l=smoothstep(n*.8,n*.8+.35,1.-t)*(.35+.65*n),e=step(.82,h_(floor(y*13.)+5.))*smoothstep(.75,.2,t),f=b*(1.-t)*(1.-smoothstep(.55,1.,p));${AK}gl_FragColor=vec4((c*l*1.0+ak*e*1.2)*f,clamp(l*.55+e*.7,0.,.85)*f);}`],
    /* okun ardındaki ışık çizgisi */
    ok: ['varying vec2 u;uniform vec3 s;void main(){u=uv;vec3 o=modelMatrix[3].xyz,d=normalize((modelMatrix*vec4(0.,0.,1.,0.)).xyz),v=normalize(cameraPosition-o),y=normalize(cross(d,v));vec3 w=o-d*(1.-uv.x)*s.x+y*(uv.y-.5)*s.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', `varying vec2 u;uniform vec3 c;uniform float p;void main(){float d=abs(u.y-.5)*2.,t=u.x*u.x,co=smoothstep(.34*t,.04,d)*t,g=exp(-d*d*6.)*t*smoothstep(1.,.75,d);gl_FragColor=vec4(c*g*1.1+mix(c,vec3(1.),.75)*co*1.6,clamp(g*.4+co*.9,0.,.92));}`],
    /* yağmur: yukarıdan inen çizgiler */
    yagmur: [VD, B0 + `void main(){float x=u.x*46.,i=floor(x),h=h_(i+3.),y=fract(u.y*.5+p*(3.4+h*1.6)+h),l=smoothstep(.62,.98,1.-y)*smoothstep(0.,.02,y),d=abs(fract(x)-.5)*2.,w=smoothstep(.34,.0,d),b=smoothstep(0.,.04,u.y)*smoothstep(1.,.7,u.y),f=smoothstep(0.,.08,p)*(1.-smoothstep(.78,1.,p));${AK}gl_FragColor=vec4((c*l*w*.9+ak*l*w*w*.9)*b*f,clamp(l*w*.85,0.,.85)*b*f);}`]
  };
  const HV = {}, KR = { pence: 1, darbe: 1 }, _h = {}, _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), _n = new THREE.Vector3();
  Object.assign(Fx, {
    /** havuzdan malzeme */
    mt(k, c, kendi) {
      let m = kendi?.userData?.hv === k ? kendi : HV[k]?.pop(); if (!m) { m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { p: { value: 0 }, c: { value: new THREE.Color() }, a: { value: 0 }, d: { value: 1 }, s: { value: new THREE.Vector3(1, 1, 0) } }, vertexShader: EF[k][0], fragmentShader: EF[k][1] }); if (k === 'muhur' || k === 'yarik') { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -5; } m.userData.hv = k; }
      m.uniforms.p.value = 0; const C = m.uniforms.c.value.set(c), H = C.getHSL(_h); if (H.s < .12) C.multiplyScalar(.62); else C.setHSL(H.h, Math.min(1, H.s * 1.15 + .1), Math.min(H.l, .5)); return m;
    },
    brak(M) { if (!M || M === World.pm) return; const k = M.userData.hv; if (k) (HV[k] ||= []).length < 24 ? HV[k].push(M) : M.dispose(); else M.dispose(); },
    swM(c, k, kendi) { return this.mt(k, c, kendi); },
    kare(k, p, c, sx, sy, a, dur, on = .7) { const M = this.mt(k, c), m = new THREE.Mesh(this.gK2 ||= new THREE.PlaneGeometry(2, 2), M); M.uniforms.s.value.set(sx, sy, on); M.uniforms.a.value = a; m.position.copy(p); m.frustumCulled = false; this.add(m, dur, (q, e) => { e.m.material.uniforms.p.value = q; }, 1); m.renderOrder = 9; return m; },
    /** pençe izi. yon: 1 sağdan, -1 soldan */
    pence(p, s, c, yon = 1, a = 0) { this.kare('pence', p, c, s * .95 * yon, s * 1.15, yon * (.5 + a), .3, .8); },
    /** vuruş yıldızı */
    darbe(p, s, c, dur = .3) { this.kare('darbe', p, c, s, s, rnd() * TAU, dur, .6); },
    /** engebeye oturan yuvarlak yüzey */
    yuz(x, z, r, y0) {
      const A = 28, R = 5, P = [], Q = [], I = [], k = y0 === undefined; for (let j = 0; j <= R; j++) for (let i = 0; i <= A; i++) { const a = i / A * TAU, q = r * j / R, X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; P.push(X, (k ? walkH(X, Z) : y0) + .12, Z); Q.push(Math.cos(a) * j / R, Math.sin(a) * j / R); if (j < R && i < A) { const t = j * (A + 1) + i; I.push(t, t + 1, t + A + 1, t + 1, t + A + 2, t + A + 1); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2)); g.setIndex(I); return g;
    },
    yer(k, x, z, r, c, dur) { const M = this.mt(k, c), m = new THREE.Mesh(this.yuz(x, z, r), M); M.uniforms.d.value = Math.max(.6, dur); m.frustumCulled = false; m.userData.sus = 1; this.add(m, dur, (p, e) => { e.m.material.uniforms.p.value = p; }, 2); m.renderOrder = 4; return m; },
    /** yerde parlayan tılsım çemberi */
    muhur(p, r, c, dur = 1.2) { this.yer('muhur', p.x, p.z, r, c, dur); },
    /** yerde yarık */
    yarik(p, r, c, dur = 1.3) { this.yer('yarik', p.x, p.z, r, c, dur); },
    /** kahramanı izleyen dönen rüzgâr */
    girdap(e, r, h, c, dur, k = 'girdap') { const m = new THREE.Mesh(this.gGir ||= new THREE.CylinderGeometry(1, .72, 1, 40, 1, true).translate(0, .5, 0), this.mt(k, c)); m.scale.set(r, h, r); m.frustumCulled = false; const s = e.isVector3 ? e : e.pos; this.add(m, dur, (p, q) => { q.m.position.set(s.x, s.y + .1, s.z); q.m.material.uniforms.p.value = p; const o = .75 + .25 * easeOut(Math.min(1, p * 3)); q.m.scale.set(r * o, h, r * o); }, 1); },
    /** atılışın ardında kalan şerit */
    serit(e, c, dur = .5, y0 = .15, y1 = 1.75, ku = .3) {
      const N = 22, P = new Float32Array(N * 6), T = new Float32Array(N * 4), I = [], L = []; for (let i = 0; i < N - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(I); g.setDrawRange(0, 0);
      const m = new THREE.Mesh(g, this.mt('serit', c)); m.frustumCulled = false; const s = e.pos || e;
      this.add(m, dur + ku, (p, q, dt) => { const t = p * (dur + ku); for (const l of L) l[3] += dt; while (L.length && L[0][3] > ku) L.shift(); const b = L[L.length - 1]; if (t < dur && (!b || Math.hypot(b[0] - s.x, b[2] - s.z) > .12)) { L.push([s.x, s.y, s.z, 0]); if (L.length > N) L.shift(); } const n = L.length; for (let i = 0; i < n; i++) { const l = L[i], o = i * 6, w = i * 4; P[o] = P[o + 3] = l[0]; P[o + 2] = P[o + 5] = l[2]; P[o + 1] = l[1] + y0; P[o + 4] = l[1] + y1; T[w] = T[w + 2] = Math.min(1, l[3] / ku); T[w + 1] = 0; T[w + 3] = 1; } g.setDrawRange(0, Math.max(0, n - 1) * 6); g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; }, 2);
    },
    /** kırık çizgili şimşek: tek yüzey, iki kolu var */
    bolt(a, b, c, w = .09) {
      const cam = Rn.cam.position, P = [], T = [], K = [], I = [], kol = (A, B, w, n, j) => { _d.subVectors(B, A); const L = _d.length(); let v0 = P.length / 3; const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, q = i && i < n ? j * L : 0; pts.push(new THREE.Vector3(lerp(A.x, B.x, t) + (rnd() - .5) * q, lerp(A.y, B.y, t) + (rnd() - .5) * q, lerp(A.z, B.z, t) + (rnd() - .5) * q)); } for (let i = 0; i <= n; i++) { const p = pts[i]; _a.subVectors(pts[Math.min(n, i + 1)], pts[Math.max(0, i - 1)]); _b.subVectors(cam, p); _n.crossVectors(_a, _b).normalize().multiplyScalar(w * (1 - .55 * i / n)); P.push(p.x + _n.x, p.y + _n.y, p.z + _n.z, p.x - _n.x, p.y - _n.y, p.z - _n.z); T.push(i / n, 1, i / n, -1); K.push(0, 0, 0, 0, 0, 0); if (i < n) { const o = v0 + i * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } } return pts; };
      const M_ = kol(a, b, w * 4.2, 11, .10); if (w > .06) for (const i of [3, 7]) { const s = M_[i]; kol(s, new THREE.Vector3(s.x + (rnd() - .5) * 3, s.y + (rnd() - .3) * 2, s.z + (rnd() - .5) * 3), w * 2.2, 5, .16); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setAttribute('k_', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); const m = new THREE.Mesh(g, this.mt('sim', c)); m.frustumCulled = false; this.add(m, .30, (p, e) => { e.m.material.uniforms.p.value = p; }, 2); m.renderOrder = 9;
    },
    /** kesik izi: ince parlak yırtık (vuruşta) */
    cut(p, c, s = 1, a = rnd() * PI) { this.kare('darbe', p, c, s * .95, s * .95, a, .2, .5); },
    glint(p, c = '#ff5a3a', s = .7) { this.kare('darbe', p, c, s, s, 0, .28, .5); },
    /** gözle görülmeyen ilk çizim: gölgelendiriciler savaşta değil, girişte derlenir */
    isit(P) { for (const k in EF) { if (k === 'sim') { this.bolt(V3(P.x, P.y - 3, P.z), V3(P.x + .1, P.y - 3.1, P.z), '#ffffff', .01); continue; } const m = new THREE.Mesh(k === 'ok' ? this.gOk : this.gK2 ||= new THREE.PlaneGeometry(2, 2), this.mt(k, '#000000')); m.position.set(P.x, P.y + 1, P.z); m.scale.setScalar(.01); m.material.uniforms.s.value.set(.01, .01, 0); m.frustumCulled = false; this.add(m, .4, (p, e) => { e.m.material.uniforms.p.value = 1; }, 1); } }
  });
  Fx.gOk = new THREE.PlaneGeometry(1, 1);
  /* oklar ve büyü topları: ardında ışık çizgisi */
  const ar = Fx.arrow; Fx.arrow = function (from, to, o = {}) {
    const n = this.proj.length; ar.call(this, from, to, o); const e = this.proj[n]; if (!e) return; const M = this.mt('ok', o.c || '#ffe0a0'), L = new THREE.Mesh(this.gOk, M); M.uniforms.p.value = .5; M.uniforms.s.value.set(o.orb ? 1.5 + (o.s || .17) * 4 : 2.2 * Math.min(1.6, o.s || 1), o.orb ? (o.s || .17) * 2.6 : .26 * Math.min(2, o.s || 1), 0); L.frustumCulled = false; L.renderOrder = 7; e.m.add(L); e.iz = M; if (o.orb) { e.yn = 1; e.m.lookAt(e.to); }
  };
  const go = G.start; G.start = function (S) { const r = go.call(this, S); Fx.isit(this.pl.pos); return r; };
}

/* ==================== BECERİLER: her sınıfın dört becerisi ==================== */
/* e: kahraman, i: beceri no, T: hedef nokta, tg: hedef varlık, dm: hasar uygula (yalnız sahibi). Vuruş anları ve çarpanlar eskisiyle aynıdır. */
const Akin = {
  L: [],
  /** atlı ruhlar bir kez kurulur, sonra hep aynıları koşar */
  al() { const q = this.L.find(q => !q.mk); if (q) { q.mk = 1; q.g.visible = true; return q; } const b = new Beast('tulpar', 1.1).ghost(.62), r = new Human({ cls: 'alp', body: 0, dye: 0, skin: 0, hair: 0, tier: 2 }); r.ghost(.62); r.weapon(wGenome('alp', 2)); const g = new THREE.Group(); b.root.add(r.root); r.root.position.set(0, KND.tulpar.seat - r.hip, KND.tulpar.sz); g.add(b.root); Fx.scene.add(g); const y = { g, b, r, mk: 1 }; this.L.push(y); return y; },
  ver(q) { q.mk = 0; q.g.visible = false; }
};
skillFx = function (e, i, T, tg, dm) {
  const c = e.p.c, P = e.pos, C = CCOL[c], a = Math.atan2(T.x - P.x, T.z - P.z), hit = (x, z, r, k, o) => dm && dm(x, z, r, k, o), mz = takm(e) === 'mizrak', K = becl(c, mz)[i], at = (x, z, y = 0) => V3(x, walkH(x, z) + y, z), later = (t, f) => Fx.add(new THREE.Object3D(), t, null).end = f, uz = e.far, on = (d, y = 1.1) => V3(e.pos.x + Math.sin(e.ry) * d, e.pos.y + y, e.pos.z + Math.cos(e.ry) * d), kt = e.wolf, sk = (p, k) => Fx.shakeAt(p, k); e.ry = a;
  /* kurt hâlinde beceriler pençeyle çıkar */
  if (kt && c === 'boru') { Kurt.beceri(e, i, T, tg, K, hit, later, at, on); return; }
  if (mz && i < 2) { if (i) { Fx.girdap(e, K.r * .95, 1.5, C, .95); Mizrak.cark(e, C, K, hit, later); } else { later(.15, () => Fx.serit(e, C, .36, .5, 1.6)); Mizrak.del(e, a, C, K, hit, later); } }
  else if (c === 'alp') {
    if (i === 0) { e.play('a4', .8); Fx.serit(e, C, .5); later(.8 * strikeAt('alp', 'a4'), () => { const q = on(1.9, 0), Y = at(q.x, q.z); Fx.slash(e.pos, e.ry, 4.4, C, 1.25, 1.2); Fx.slash(e.pos, e.ry, 3.8, '#ffe0a0', -.25, .9); Fx.yarik(Y, K.r + .8, C, 1.4); Fx.ring(Y, K.r + .6, C, .5); Fx.darbe(V3(q.x, q.y + 1.1, q.z), 2.1, '#ffd08a'); if (!uz) Fx.burst(Y, 16, '#8a7258', { v: 6, solid: 1, a: .7, k: .8, s: .32, g: 16, y: .2, life: .8 }); sk(e.pos, .4); Snd.fx('crit', .7); Snd.fx('boom', .3); hit(q.x, q.z, K.r, K.k, { up: 5.4, kb: .8, fin: 1 }); }); }
    if (i === 1) { e.play('spin', .75); Fx.girdap(e, K.r * .92, 2.1, C, .95); for (let k = 0; k < 3; k++) later(.12 + k * .2, () => { const s = k === 2; Fx.slash(e.pos, rnd() * 6, K.r, k % 2 ? '#ffe0a0' : C, 0, .55 + k * .35, 1); if (s) { Fx.ring(e.pos, K.r + 1, '#ffd08a', .5); Fx.yarik(e.pos, K.r * .8, C, 1); sk(e.pos, .35); } Snd.fx('swing', 1.4); hit(e.pos.x, e.pos.z, K.r, K.k / 3, s ? { up: 6, kb: 1.1, fin: 1 } : { kb: -.35 }); }); }
    if (i === 2) { e.play('roar', .7); Fx.muhur(P, 2.7, '#58e8ff', 1.6); Fx.ring(P, 4.4, '#58e8ff', .6); Fx.pillar(P, 1.5, 6, '#58e8ff', .9); Fx.darbe(V3(P.x, P.y + 1.3, P.z), 2, '#a8f6ff', .4); Snd.fx('heal'); Snd.fx('anvil', .4); }
    if (i === 3) {
      e.play('roar', .9); Snd.fx('horse'); Snd.fx('drum'); Fx.muhur(T, K.r, '#ffb04a', 1.5); const dx = Math.sin(a), dz = Math.cos(a), N = uz ? 3 : 5;
      for (let k = 0; k < N; k++) { const y = Akin.al(), off = (k - (N - 1) / 2) * 2.3, dl = Math.abs(k - (N - 1) / 2) * 1.7, yp = V3(); let s = 0; Fx.add(new THREE.Object3D(), 1.5, (p, en, dt) => { const q = lerp(-8 - dl, 20 - dl, p), x = T.x + dx * q + dz * off, z = T.z + dz * q - dx * off; y.g.position.set(x, walkH(x, z), z); y.g.rotation.y = a; yp.copy(y.g.position); if (!s) { s = 1; Fx.serit(yp, k % 2 ? '#ffd46a' : '#5ae8e0', 1.3, .2, 2.4, .26); } y.b.update(dt, { mv: 1.2 }); y.r.update(dt, { ride: 1, mv: 1 }); const o = .62 * Math.min(1, Math.sin(p * PI) * 1.8); y.b.op(o); if (y.r.mesh) y.r.mesh.material.opacity = o; y.r.wp?.forEach(w => w.root.visible = o > .3); if (rnd() < .06) Snd.fx('hoof', 1.5); }).end = () => Akin.ver(y); }
      for (let k = 0; k < 5; k++) later(.45 + k * .16, () => { sk(T, .4); const q = rnd() * TAU, r = rnd() * K.r * .6, z = at(T.x + Math.cos(q) * r, T.z + Math.sin(q) * r); Fx.darbe(V3(z.x, z.y + 1.2, z.z), 2.2, k % 2 ? '#ffd46a' : C); Fx.ring(z, 4, C, .45); if (!uz) Fx.burst(z, 12, '#a08a68', { v: 6, solid: 1, a: .5, k: .7, s: .7, flat: 1, life: .8 }); hit(T.x, T.z, K.r, K.k / 5, { up: k % 2 ? 0 : 5, kb: 1.4 }); });
    }
  } else if (c === 'yayci') {
    const s = V3(P.x + Math.sin(a) * .5, P.y + 1.35, P.z + Math.cos(a) * .5);
    if (i === 0) { e.play('shoot', .6); later(.6 * strikeAt('yayci', 'shoot'), () => { Snd.fx('bow'); Fx.darbe(on(.9, 1.4), 1.2, C, .25); const L = Math.max(1.8, dist2(P.x, P.z, T.x, T.z)); for (let k = -1; k < 2; k++) { const x = P.x + Math.sin(a + k * .16) * L, z = P.z + Math.cos(a + k * .16) * L; Fx.arrow(s, at(x, z, 1), { c: C, s: 1.6, hit: q => { Fx.darbe(q, k ? 1.3 : 1.8, C); Fx.burst(q, 8, C, { v: 5, s: .25 }); hit(x, z, 2.4, K.k / 2.2); } }); } }); }
    if (i === 1) { e.play('shoot', .6); Fx.muhur(T, K.r, C, 1.9); later(.25, () => { Snd.fx('bow'); Fx.arrow(s, V3(P.x + Math.sin(a) * 2, P.y + 16, P.z + Math.cos(a) * 2), { c: C, s: 1.6 }); }); later(.4, () => Fx.girdap(V3(T.x, walkH(T.x, T.z), T.z), K.r * .9, 9, C, 1.25, 'yagmur')); for (let k = 0; k < (uz ? 6 : 14); k++) { const q = rnd() * TAU, d = Math.sqrt(rnd()) * K.r * .95, x = T.x + Math.cos(q) * d, z = T.z + Math.sin(q) * d; later(.4 + rnd() * .85, () => Fx.arrow(at(x + 1.5, z - 2, 13), at(x, z), { c: C, s: 1.4, sp: 46, tr: 0, hit: v => { Fx.ring(v, 1.1, C, .3); if (k % 5 === 0) Snd.fx('hit', .5); } })); } for (let k = 0; k < 4; k++) later(.55 + k * .25, () => { sk(T, .14); hit(T.x, T.z, K.r, K.k / 4); }); }
    if (i === 2) { e.play('roll', .4); Fx.serit(e, C, .42, .1, 1.7, .4); Fx.muhur(P, K.r, '#8fe86a', 1.5); Fx.ring(P, K.r, '#8fe86a', .6); Fx.yarik(P, K.r * .7, '#6ad84a', 1.4); Fx.burst(P, 18, C, { v: 5, flat: 1, s: .3 }); Snd.fx('roll'); hit(P.x, P.z, K.r, K.k, { slow: 4 }); }
    if (i === 3) { e.play('shoot', .7); Snd.fx('cast'); Fx.muhur(P, 2.6, '#ff8a2a', .9); later(.35, () => { Snd.fx('boom', .5); Snd.fx('wing', 2); Fx.darbe(on(1, 1.4), 2.6, '#ffb04a', .4); const b = Simurg.al(), sx = P.x, sz = P.z, done = new Set(), yp = V3(sx, walkH(sx, sz), sz); let yn = 0; Fx.serit(yp, '#ff7a2a', 1.15, .1, 3.4, .42); Fx.add(new THREE.Object3D(), 1.25, (p, en, dt) => { const d = p * 36, x = sx + Math.sin(a) * d, z = sz + Math.cos(a) * d, y = walkH(x, z); yp.set(x, y, z); b.root.position.set(x, y - 3.6, z); b.root.rotation.y = a; b.update(dt, { mv: .6 }); b.u.uDis.value = sstep(.75, 1, p); for (let k = 0; k < (uz ? 1 : 3); k++) Fx.p(x + (rnd() - .5) * 6, y + .5 + rnd() * 4, z + (rnd() - .5) * 6, 0, 2, 0, .8, .8, _cA.set(k % 2 ? '#ff7a2a' : '#ffd23a'), { d: 1 }); if ((yn += dt) > .16) { yn = 0; Fx.yarik(yp, 3.4, '#ff6a1c', .9); } if (dm) hit(x, z, 4.2, K.k * .6, { once: done, kb: 2 }); sk(b.root.position, .25); }).end = () => Simurg.ver(b); }); }
  } else if (c === 'kam') {
    if (i === 0) { e.play('cast', .5); Fx.muhur(P, 1.8, C, .7); later(.16, () => { Snd.fx('bolt', .8); const s = e.body.tipPos(V3()); Fx.darbe(s, 1, '#a8d8ff', .25); if (dm) dm.chain(s, tg, K); else { const q = at(T.x, T.z, 1); Fx.bolt(s, q, C, .11); Fx.darbe(q, 1.7, C); } }); }
    if (i === 1) { e.play('cast', .6); Fx.muhur(P, K.r, '#ffd08a', 1.3); for (let k = 0; k < 3; k++) later(.15 + k * .17, () => { Snd.fx('drum'); Fx.ring(e.pos, K.r * (.85 + k * .16), k % 2 ? '#ffe0a0' : C, .65); Fx.girdap(e, K.r * (.45 + k * .22), 1.3, k % 2 ? '#ffe0a0' : C, .45); if (k === 2) Fx.darbe(V3(e.pos.x, e.pos.y + 1, e.pos.z), 2.4, '#ffe0a0', .35); sk(e.pos, .25); hit(e.pos.x, e.pos.z, K.r, K.k / 3, { kb: 1.6, up: k === 2 ? 5.6 : 0 }); }); Fx.burst(P, 18, '#8fffb0', { v: 3, g: -2, s: .3, life: 1.1 }); }
    if (i === 2) { e.play('cast', .6); Snd.fx('howl', .7); Fx.muhur(P, 3.4, C, 1.8); Fx.pillar(P, 1.7, 7, C, 1.1); Fx.girdap(e, 1.6, 2.6, C, .9); }
    if (i === 3) { e.play('cast', 1); Snd.fx('fall'); const q = at(T.x, T.z); Fx.muhur(q, K.r, '#6ab8ff', 1.35); Fx.tele(q.x, q.z, K.r, 1.25, '#6ab8ff'); Fx.pillar(q, 1.6, 22, '#ff8a3a', 1.2); Fx.meteor(q, 2.2, '#ff8a3a', 1.25, () => { Fx.boom(q, K.r, '#ff7a2a'); Fx.yarik(q, K.r * 1.1, '#ff6a1c', 2.4); Fx.darbe(V3(q.x, q.y + 1.5, q.z), 5, '#ffb04a', .45); sk(q, 1.1); Snd.fx('boom'); hit(q.x, q.z, K.r, K.k, { kb: 1.8, up: 9, fin: 1 }); }); }
  } else {
    if (i === 0) { e.play('a1', .3); Snd.fx('roll'); Fx.serit(e, C, .34, .2, 1.6, .34); Fx.slash(P, a, 3, C, .5, .9); later(.17, () => { const q = at(T.x, T.z, 1.1); Fx.slash(e.pos, e.ry + PI, 3.2, '#ffffff', -.5, .9); Fx.pence(q, 1.7, C, 1); later(.2, () => Fx.pence(q, 1.5, C, -1)); Fx.darbe(q, 1.3, C); Snd.fx('crit', .6); hit(T.x, T.z, K.r, K.k, { kb: -.5 }); }); }
    if (i === 1) { e.play('spin', .8); Fx.girdap(e, K.r * .9, 1.9, C, .85); for (let k = 0; k < 7; k++) later(.05 + k * .1, () => { const s = k === 6, q = on(1.6 + rnd() * .8, .7 + rnd() * .8); Fx.slash(e.pos, e.ry + (rnd() - .5) * 1.4, 2.8 + rnd(), k % 2 ? '#ffffff' : C, (rnd() - .5) * 1.8, .7 + rnd() * .6); if (s || k % 2 === 0) Fx.pence(q, s ? 2.1 : 1.2, C, k % 4 ? 1 : -1, rnd() * .6); if (s) { Fx.darbe(q, 2.2, C); Fx.ring(e.pos, K.r + .8, C, .45); } Snd.fx('swing'); hit(e.pos.x + Math.sin(e.ry), e.pos.z + Math.cos(e.ry), K.r, K.k / 7, s ? { up: 6, kb: 1, fin: 1 } : null); }); }
    if (i === 2) { e.play('roar', 1); Kurt.ulu(e, later); }
    if (i === 3) { Snd.fx('roar', .7); Snd.fx('howl'); Fx.muhur(P, K.r, C, 1.6); Fx.pillar(P, 2.4, 12, C, 1.1); Fx.girdap(e, 2.4, 3.4, C, .9); Fx.yarik(P, K.r, C, 1.5); Fx.darbe(V3(P.x, P.y + 1.4, P.z), 2.8, C, .45); sk(P, .6); hit(P.x, P.z, K.r, K.k, { kb: 1.6, up: 6, fin: 1 }); }
  }
};
const Simurg = { L: [], al() { const q = this.L.find(b => !b._mk); if (q) { q._mk = 1; q.root.visible = true; q.u.uDis.value = 0; return q; } const b = new Beast(Object.assign({}, PETS0[1].g, { size: .62, gl: 2, ws: 1.3, tl: 1.6 }), 5.5); b._mk = 1; Fx.scene.add(b.root); this.L.push(b); return b; }, ver(b) { b._mk = 0; b.root.visible = false; } };

/* ==================== KURT HÂLİ ==================== */
/* Dönüşünce düz vuruşlar ve dört beceri pençe, ısırık ve uluma olur; kurt her vuruşta ileri atılır. */
const Kurt = {
  C: '#4ac8ff',
  /** atılma: gövde m kadar ileri ve yukarı gider, d saniyede geri oturur */
  atil(e, m, d, y = .35) { e.kat = { t: 0, d, m, y }; },
  poz(e, dt) { const k = e.kat; if (!k) return [0, 0, 0]; k.t += dt; const p = k.t / k.d; if (p >= 1) { e.kat = null; return [0, 0, 0]; } const u = Math.sin(PI * Math.min(1, p * 1.15)); return [u * k.m, u * k.y, (p < .45 ? -.30 * sstep(0, .25, p) : .24 * sstep(.45, .6, p) * (1 - sstep(.75, 1, p))) * Math.min(1, k.y * 2)]; },
  ulu(e, later) { Snd.fx('howl'); Fx.muhur(e.pos, 5, CCOL.boru, 1.7); for (let k = 0; k < 3; k++) later(.05 + k * .2, () => { Fx.ring(e.pos, 7 + k, k % 2 ? '#ffffff' : CCOL.boru, .8); Fx.shakeAt(e.pos, .18); }); Fx.girdap(e, 1.8, 2.4, CCOL.boru, 1); },
  /** düz vuruş: sol pençe, sağ pençe, ısırık, ağır pençe */
  vur(e, t, n, cb, later, hs, me, vol) {
    const d = [.40, .40, .44, .62][n] * hs, C = this.C, F = n === 3, on = (m, y) => V3(e.pos.x + Math.sin(e.ry) * m, e.pos.y + y, e.pos.z + Math.cos(e.ry) * m); e.play('a1', d); this.atil(e, F ? 1.5 : .8, d * .95, F ? .9 : .25);
    later(d * (F ? .46 : .38), () => { const g = clamp(dist2(e.pos.x, e.pos.z, t.pos.x, t.pos.z) - (t.r || .5) * .6, 1.3, 3.2), q = on(g, 1.15); if (n === 2) { Fx.pence(q, 1.25, C, 1, .3); later(.12, () => Fx.pence(q, 1.25, C, -1, .3)); } else Fx.pence(q, F ? 2 : 1.45, C, n === 1 ? -1 : 1); Fx.slash(e.pos, e.ry, F ? 4.6 : 3.8, C, [.45, -.45, .1, 1.3][n], 1.1); Fx.darbe(q, F ? 1.7 : 1, C); Snd.fx('swing', vol); Snd.fx('claw' in Snd ? 'claw' : 'hit', vol * .6); if (F) { const y = on(g, 0); y.y = walkH(y.x, y.z); Fx.yarik(y, 3.2, C, 1.1); Fx.ring(y, 3.6, C, .45); if (me) { Fx.shakeAt(e.pos, .4); G.cam.kick = 1; } Snd.fx('boom', .3); } cb && cb(n, F ? 1 : 0); }); return d;
  },
  beceri(e, i, T, tg, K, hit, later, at, on) {
    const C = this.C, P = e.pos;
    if (i === 0) { e.play('a1', .5); this.atil(e, .6, .45, 1.1); Snd.fx('roll'); Snd.fx('roar', .3); Fx.serit(e, C, .4, .2, 2.1, .4); later(.17, () => { const q = at(T.x, T.z, 1.2); Fx.pence(q, 2.1, C, 1); later(.2, () => Fx.pence(q, 1.9, C, -1)); Fx.darbe(q, 1.7, C); Fx.yarik(at(T.x, T.z), 3.4, C, 1.1); Fx.shakeAt(q, .35); Snd.fx('crit', .7); hit(T.x, T.z, K.r, K.k, { kb: -.5 }); }); }
    else if (i === 1) { Fx.girdap(e, K.r, 2.2, C, .9); for (let k = 0; k < 7; k++) later(.05 + k * .1, () => { const s = k === 6, q = on(1.9 + rnd(), .8 + rnd() * .9); if (k % 2 === 0) { e.play('a1', .22); this.atil(e, .7, .2, .3); } if (s || k % 2 === 0) Fx.pence(q, s ? 2.6 : 1.6, C, k % 4 ? 1 : -1, rnd() * .7); Fx.slash(e.pos, e.ry + (rnd() - .5) * 1.4, 3.6 + rnd(), k % 2 ? '#ffffff' : C, (rnd() - .5) * 1.6, 1); if (s) { Fx.darbe(q, 3, C); Fx.ring(P, K.r + 1.4, C, .5); Fx.shakeAt(P, .4); } Snd.fx('swing'); hit(P.x + Math.sin(e.ry), P.z + Math.cos(e.ry), K.r, K.k / 7, s ? { up: 6, kb: 1, fin: 1 } : null); }); }
    else if (i === 2) this.ulu(e, later);
    else { Snd.fx('roar', .7); Fx.muhur(P, K.r, C, 1.4); Fx.yarik(P, K.r, C, 1.4); Fx.ring(P, K.r + 1, C, .6); this.atil(e, 0, .6, 1.6); Fx.shakeAt(P, .6); hit(P.x, P.z, K.r, K.k, { kb: 1.6, up: 6, fin: 1 }); }
  }
};
