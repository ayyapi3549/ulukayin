'use strict';
/* ==================== EFEKTLER ==================== */
const Fx = {
  list: [], proj: [], shake: 0, slow: 0,
  init(scene, q) {
    this.scene = scene; const n = this.n = q.bloom ? 1500 : 700; this.i = 0; this.pp = new Float32Array(n * 3); this.pc = new Float32Array(n * 4); this.ps = new Float32Array(n); this.v = new Float32Array(n * 3); this.l = new Float32Array(n * 5); // yaş, ömür, boy, yerçekimi, sürtünme
    const g = this.pg = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pp, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.pc, 4)); g.setAttribute('s', new THREE.BufferAttribute(this.ps, 1)); g.boundingSphere = new THREE.Sphere(V3(), 1e6);
    this.pm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { px: { value: 1 }, maxPt: { value: 420 } }, vertexShader: 'attribute vec4 c;attribute float s;uniform float px,maxPt;varying vec4 k;void main(){k=c;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=min(maxPt,s*px/max(.3,-m.z));gl_Position=s<=0.?vec4(2.,2.,2.,1.):projectionMatrix*m;}', fragmentShader: 'varying vec4 k;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.6)+smoothstep(.45,.0,d)*.8;float al=abs(k.a);vec3 c=k.rgb*a*al;gl_FragColor=vec4(c,k.a<0.?min(1.,a*al):min(.7,a*al*.45));}' });
    this.pts = new THREE.Points(g, this.pm); this.pts.frustumCulled = false; this.pts.renderOrder = 8; scene.add(this.pts);
    const arc = (r0, r1, a, n) => { const P = [], Q = [], I = []; for (let i = 0; i <= n; i++) { const t = i / n, q = -a / 2 + a * t; for (let j = 0; j < 2; j++) { const r = j ? r1 : r0 + (1 - Math.sin(t * PI)) * (r1 - r0) * .5; P.push(Math.sin(q) * r, 0, Math.cos(q) * r); Q.push(t, j); } if (i < n) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2)); g.setIndex(I); return g; };
    this.gSw = arc(.42, 1, 3.4, 26); this.gSp = arc(.35, 1, TAU, 44); this.gRing = arc(.55, 1, TAU, 48); this.gPil = new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, .5, 0);
    const ab = new GB(); ab.add(cyl(1, 1, 5), { r: [PI / 2, 0, 0], s: [.018, .85, .018], c: '#caa066' }); ab.add(cone(4), { p: [0, 0, .5], r: [PI / 2, 0, 0], s: [.045, .18, .045], c: '#e8f4ff', e: 1.5 }); for (let i = 0; i < 3; i++) ab.add(box(), { p: [0, 0, -.38], r: [0, 0, i * PI / 3], s: [.12, .01, .16], c: '#d8485a', e: .4 }); this.gArrow = ab.build(); this.mArrow = propMat({ glow: 1.6 }); this.mBasic = {};
  },
  p(x, y, z, vx, vy, vz, life, size, c, o = {}) { const i = this.i; this.i = (i + 1) % this.n; const a = i * 3; this.pp[a] = x; this.pp[a + 1] = y; this.pp[a + 2] = z; this.v[a] = vx; this.v[a + 1] = vy; this.v[a + 2] = vz; const l = i * 5; this.l[l] = 0; this.l[l + 1] = life; this.l[l + 2] = size; this.l[l + 3] = o.g || 0; this.l[l + 4] = o.d || 0; const k = o.k ?? 1.6; this.pc[i * 4] = c.r * k; this.pc[i * 4 + 1] = c.g * k; this.pc[i * 4 + 2] = c.b * k; this.pc[i * 4 + 3] = o.solid ? -(o.a ?? .5) : (o.a ?? 1); this.ps[i] = size; },
  burst(pos, n, c, o = {}) {
    const C = _cA.set(c), v = o.v || 4, up = o.up ?? .6, s = o.s || .3;
    const r = o.r || 0, ayar = { g: o.g ?? 6, d: o.d ?? 1.5, solid: o.solid, a: o.a, k: o.k };
    for (let i = 0; i < n; i++) {
      const a = rnd() * TAU, u = rnd() * 2 - 1, q = Math.sqrt(1 - u * u), sp = v * (.4 + rnd() * .8);
      const x = q * Math.cos(a), z = q * Math.sin(a);
      this.p(pos.x + x * r, pos.y + (o.y || 0) + (o.flat ? 0 : u * r), pos.z + z * r,
        x * sp, (o.flat ? rnd() * .3 : u * sp) + up * v * rnd(), z * sp,
        (o.life || .6) * (.6 + rnd() * .7), s * (.5 + rnd()), C, ayar);
    }
  },
  add(m, dur, f, own) { m.renderOrder = 6; this.scene.add(m); const e = { m, t: 0, d: dur, f, own }; this.list.push(e); return e; },
  slash(pos, ry, r, c, tilt = 0, y = 1, spin) { const m = new THREE.Mesh(spin ? this.gSp : this.gSw, this.swM(c, 'sw')); m.position.copy(pos); m.position.y += y; m.rotation.set(0, ry, tilt, 'YXZ'); m.scale.setScalar(r); this.add(m, spin ? .42 : .3, (p, e) => { e.m.material.uniforms.p.value = p; if (spin) e.m.rotation.y += .3; }, 1); },
  // Aynı anda görünen efektler hiçbir zaman aynı malzemeyi paylaşmaz.
  // Yalnız sahneden ayrılmış olanları, tür başına sınırlı sayıda sakla.
  dalga(k, geo, c, pos, dur, f) {
    const havuz = k === 'ring' ? (this.halkaDepo ||= []) : (this.sutunDepo ||= []);
    let m = havuz.pop();
    if (!m) m = new THREE.Mesh(geo, this.swM(c, k));
    else {
      m.geometry = geo; m.material = this.swM(c, k, m.material);
      m.rotation.set(0, 0, 0); m.scale.setScalar(1); m.visible = true;
    }
    if (k === 'ring') m.material.forceSinglePass = true;
    m.position.copy(pos);
    const e = this.add(m, dur, f, 1);
    e.havuz = havuz; e.sinir = k === 'ring' ? 48 : 24;
    return m;
  },
  ring(pos, r, c, dur = .6, y = .15) {
    const m = this.dalga('ring', this.gRing, c, pos, dur, (p, e) => { e.m.scale.setScalar(.2 + r * easeOut(p)); e.m.material.uniforms.p.value = p; });
    m.position.y += y;
  },
  pillar(pos, r, h, c, dur = 1.2) {
    const m = this.dalga('pil', this.gPil, c, pos, dur, (p, e) => { e.m.material.uniforms.p.value = p; e.m.rotation.y = p * 2; e.m.scale.x = e.m.scale.z = r * (1 - p * .5); });
    m.scale.set(r, h, r);
  },
  bmat(c, k = 2.5) { return new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); },
  bolt(a, b, c, w = .09) { const n = 7, P = []; for (let i = 0; i <= n; i++) { const t = i / n, j = (i && i < n) ? .5 : 0; P.push([lerp(a.x, b.x, t) + (rnd() - .5) * j * 1.3, lerp(a.y, b.y, t) + (rnd() - .5) * j * 1.3, lerp(a.z, b.z, t) + (rnd() - .5) * j * 1.3]); } const m = new THREE.Mesh(tube(P, w, w * .5, 18, 4), this.bmat(c, 4)); m.userData.geo = 1; this.add(m, .24, (p, e) => { e.m.material.opacity = (1 - p) * (rnd() < .3 ? .4 : 1); }, 2); },
  /** yere düşecek saldırının işareti; zemine oturur */
  tele(x, z, r, dur, c = '#ff3a22', o = {}) {
    // Her etkin alanın kendi konum tamponu ve ilerleme sayacı var.
    // Yalnız süresi biten uyarıları aynı biçim ve gölgelendirici için sakla.
    const A = 30, R = 6, key = (o.line ? 1 : 0) + (o.sf ? 2 : 0);
    const pool = (this.uyariHavuz ||= [[], [], [], []])[key];
    let m = pool.pop();
    const aci = (this.uyariAci ||= Array.from({length:A+1}, (_, i) => {
      const a = i / A * TAU; return [Math.cos(a), Math.sin(a)];
    }));
    if (!m) {
      const g = new THREE.BufferGeometry(), Q = [], I = [];
      if (o.line) {
        for (let i=0; i<=16; i++) for (let j=0; j<=4; j++) {
          Q.push(j / 4, i / 16);
          if (i<16 && j<4) { const t = i * 5 + j; I.push(t, t+5, t+1, t+1, t+5, t+6); }
        }
      } else {
        for (let j=0; j<=R; j++) for (let i=0; i<=A; i++) {
          Q.push(aci[i][0] * j / R, aci[i][1] * j / R);
          if (j<R && i<A) { const t = j * (A+1) + i; I.push(t, t+1, t+A+1, t+1, t+A+2, t+A+1); }
        }
      }
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Q.length / 2 * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(Q, 2)); g.setIndex(I);
      m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { p: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;uniform float p;uniform vec3 c;void main(){${o.line ? 'float r=u.y;float e=smoothstep(.42,.5,abs(u.x-.5));float f=step(r,p);' : 'float r=length(u);float e=smoothstep(.88,.97,r);float f=step(r,p);'}float a=${o.sf ? '.06+f*.16+e*.5' : '.2+f*.32+e*.75'};gl_FragColor=vec4(c*(1.+e*1.5+f*.5),a*smoothstep(0.,.08,p));}` })); m.frustumCulled = false; m.material.forceSinglePass = true;
    }
    m.material.uniforms.c.value.set(c); m.material.uniforms.p.value = 0;
    const pos = m.geometry.attributes.position, P = pos.array;
    let at = 0;
    if (o.line) {
      const a = o.a || 0, s = Math.sin(a), k = Math.cos(a);
      for (let i=0; i<=16; i++) for (let j=0; j<=4; j++) {
        const f = i / 16 * o.line, g = (j / 4 - .5) * 2 * r;
        const X = x + s*f + k*g, Z = z + k*f - s*g;
        P[at++] = X; P[at++] = Math.max(walkH(X,Z), -3) + .14; P[at++] = Z;
      }
    } else {
      for (let j=0; j<=R; j++) {
        const q = lerp(o.ic || 0, r, j / R);
        for (let i=0; i<=A; i++) {
          const X = x + aci[i][0] * q, Z = z + aci[i][1] * q;
          P[at++] = X; P[at++] = Math.max(walkH(X,Z), -3) + .14; P[at++] = Z;
        }
      }
    }
    pos.needsUpdate = true; m.geometry.boundingSphere = m.geometry.boundingBox = null;
    const e = this.add(m, dur, (p, e) => { e.m.material.uniforms.p.value = p; }, 2);
    e.havuz = pool; e.sinir = key === 0 ? 48 : 8; e.end = o.end;
  },
  arrow(from, to, o = {}) { let m; if (o.orb) { m = new THREE.Mesh(sph(10, 8), this.bmat(o.c, 3)); m.scale.setScalar(o.s || .17); } else { m = new THREE.Mesh(this.gArrow, this.mArrow); m.scale.setScalar(o.s || 1); } m.position.copy(from); this.scene.add(m); this.proj.push({ m, from: from.clone(), to: to.clone ? to.clone() : to, tgt: o.tgt, t: 0, d: Math.max(.08, from.distanceTo(to) / (o.sp || 32)), arc: o.arc || 0, hit: o.hit, c: _cA.set(o.c || '#ffe0a0').clone(), orb: o.orb, tr: o.tr ?? 1 }); },
  float(pos, txt, c, s = 1, o = {}) { if (this.nums.length > 46) this.nums.shift(); const dm = o.dm | 0; let oy = 0; for (const n of this.nums) if (n.dm === dm && n.t < (dm === 1 ? .55 : .42) && Math.abs(n.x - pos.x) + Math.abs(n.z - pos.z) < 3.2 && Math.abs(n.y - pos.y) < 1.6) oy++; if (!dm) { /* sözler: yenisi hep eskisinin altına yazılır, yükselirken onu kesmez */ const L = this.nums.filter(n => !n.dm && n.t < n.d * .85 && Math.abs(n.x - pos.x) + Math.abs(n.z - pos.z) < 3.2 && Math.abs(n.y - pos.y) < 1.6); oy = L.length ? Math.min(...L.map(n => n.oy)) - 1 : 0; if (oy < -4) oy = 0; if (L.length) pos = { x: pos.x, y: L[L.length - 1].y, z: pos.z }; } /* aynı anda çıkanlar üst üste binmesin; vurduğun sayılar hedefin sağında sütun olur */ const j = dm ? 0 : .6; this.nums.push({ oy: oy % 6, dm, x: pos.x + (rnd() - .5) * j, y: pos.y, z: pos.z + (rnd() - .5) * j, txt, c, s, t: 0, vx: dm ? 0 : (rnd() - .5) * 46, crit: o.crit, d: o.d || .95 }); }, nums: [],
  meteor(to, r, c, dur, cb, from) { const s = from || V3(to.x + BIO[5].x * 90, to.y + 120, to.z + BIO[5].z * 90);
    // Model üç sabit boyutta. Aynı boyuttaki taşların hareketi ayrı, geometrisi ortak.
    const ortak = r === 1.3 || r === 2.1 || r === 2.2;
    const model = this.tasModel?.(r);
    let m = model;
    if (!m) {
      const taslar = this.gTas ||= new Map();
      let geo = taslar.get(r);
      if (!geo) {
        const g = new GB(); g.add(ico(1), { s: r, c: '#1b1015', c2: '#ff6a1c', nz: .4, e: 1.6 });
        geo = g.build(); if (ortak) taslar.set(r, geo);
      }
      m = new THREE.Mesh(geo, World.pm);
    }
    m.position.copy(s); const C = new THREE.Color(c); this.add(m, dur, (p, e, dt) => { const q = p * p; e.m.position.lerpVectors(s, to, q); e.m.rotation.x += dt * 5; e.m.rotation.y += dt * 3; for (let i = 0; i < 5; i++) this.p(e.m.position.x + (rnd() - .5) * r, e.m.position.y + (rnd() - .5) * r, e.m.position.z + (rnd() - .5) * r, (rnd() - .5) * 2, rnd() * 2, (rnd() - .5) * 2, .5 + rnd() * .6, r * (1 + rnd() * 1.4), C, { d: 1, k: 1.8 }); }, (ortak || model) ? 0 : 2); if (model) m.renderOrder = 0; this.list[this.list.length - 1].end = cb; },
  boom(pos, r, c) { this.ring(pos, r * 1.5, c, .7); this.ring(pos, r, '#ffffff', .4, .3); this.burst(pos, 46, c, { v: r * 1.9, s: .5, life: .9, y: .4 }); this.burst(pos, 16, '#6d5a4a', { v: r, s: 1.6, life: 1.3, solid: 1, a: .35, k: .6, g: 1, y: .5 }); this.pillar(pos, r * .4, r * 2.2, c, .6); },
  shakeAt(pos, k) { const d = pos ? pos.distanceTo(U.uPl.value) : 0; this.shake = Math.max(this.shake, k * clamp(1.4 - d / 45, 0, 1)); },
  update(dt) {
    // Yalnız telefonlarda yoğun savaşın ekranı dolduran saydam parçacıklarını sınırla.
    // Meteor ağı, saldırı alanı, vuruş anı ve hasar hesabı bağımsız.
    this.pm.uniforms.maxPt.value = TEL && G.suru_ && Rn.qi < 2
      ? Math.min(420, Math.max(112, Rn.ph * (G.suru_ > 1 ? .40 : .65))) : 420;
    const P = this.pp, V = this.v, L = this.l, S = this.ps, C = this.pc; for (let i = 0; i < this.n; i++) { const l = i * 5; if (S[i] <= 0) continue; const t = L[l] += dt, d = L[l + 1]; if (t >= d) { S[i] = 0; continue; } const a = i * 3, k = Math.exp(-L[l + 4] * dt); V[a] *= k; V[a + 1] = V[a + 1] * k - L[l + 3] * dt; V[a + 2] *= k; P[a] += V[a] * dt; P[a + 1] += V[a + 1] * dt; P[a + 2] += V[a + 2] * dt; const q = 1 - t / d; S[i] = Math.max(.0001, L[l + 2] * (.35 + .65 * q)); C[i * 4 + 3] = Math.sign(C[i * 4 + 3]) * Math.min(Math.abs(C[i * 4 + 3]), q * 1.4); }
    const g = this.pg.attributes; g.position.needsUpdate = g.c.needsUpdate = g.s.needsUpdate = true;
    for (let i = this.list.length - 1; i >= 0; i--) { const e = this.list[i]; e.t += dt; const p = Math.min(1, e.t / e.d); e.f && e.f(p, e, dt); if (p >= 1) { this.list.splice(i, 1); e.m.removeFromParent(); if (e.havuz && e.havuz.length < e.sinir) e.havuz.push(e.m); else if (e.own) { this.brak(e.m.material); if (e.own === 2) e.m.geometry?.dispose(); } e.end && e.end(e); } }
    for (let i = this.proj.length - 1; i >= 0; i--) { const e = this.proj[i]; e.t += dt; if (e.tgt && e.tgt.alive) e.to.set(e.tgt.pos.x, e.tgt.pos.y + e.tgt.h * .55, e.tgt.pos.z); const p = Math.min(1, e.t / e.d), m = e.m; _v.copy(m.position); m.position.lerpVectors(e.from, e.to, p); m.position.y += Math.sin(p * PI) * e.arc; if (!e.orb || e.yn) m.lookAt(_v2.copy(m.position).multiplyScalar(2).sub(_v)); if (e.tr) for (let k = 0; k < (e.orb ? 2 : 1); k++) this.p(m.position.x, m.position.y, m.position.z, (rnd() - .5) * .6, (rnd() - .5) * .6, (rnd() - .5) * .6, .28 + rnd() * .2, e.orb ? .5 : .22, e.c, { d: 1 }); if (p >= 1) { this.proj.splice(i, 1); m.removeFromParent(); if (e.orb) m.material.dispose(); if (e.iz) this.brak(e.iz); e.hit && e.hit(e.to); } }
    for (let i = this.nums.length - 1; i >= 0; i--) { const n = this.nums[i]; n.t += dt; if (n.t > n.d) this.nums.splice(i, 1); } this.shake = Math.max(0, this.shake - dt * 1.9);
  }
};
