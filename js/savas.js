'use strict';
/* ==================== DÖVÜŞ: kombolar, silah izi, savurma, denge, kıl payı ==================== */
/* D: canlandırma süresi, c: sıradaki vuruşa kadar, k: hasar, ln: adım, yer: vuruş yarıçapı */
const KOM = {
  alp: { D: [.68, .72, 1.05, 1.15], c: [.42, .46, .74, .96], k: [.92, .96, 1.3, 2], ln: [1.1, 1.1, 1.3, 2.2], r: [2, 2, 2.4, 2.9] },
  boru: { D: [.52, .52, .56, .9], c: [.29, .31, .36, .62], k: [.85, .85, 1, 1.75], ln: [1, 1, 1, 2], r: [1.9, 1.9, 2, 2.6] },
  kam: { D: [.78, .74, .78, 1], c: [.62, .6, .62, .9], k: [.86, .86, .95, 1.6] },
  yayci: { D: [.6, .56, .56, .8], c: [.5, .46, .46, .72], k: [.82, .82, .9, 1.7] }
};

/* ---------- silah izi: ucun geçtiği yoldan örülen şerit ---------- */
class Iz {
  constructor(scene, c) {
    const N = this.N = 64, g = this.g = new THREE.BufferGeometry(), I = []; this.p = new Float32Array(N * 6); this.a = new Float32Array(N * 4); for (let i = 0; i < N - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(this.a, 2)); g.setIndex(I); g.setDrawRange(0, 0);
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) }, k: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float k;void main(){float a=1.-u.x;float e=smoothstep(.0,.75,u.y)*smoothstep(1.02,.93,u.y);float q=a*a*e*k;float w=pow(u.y,7.)*a*a*a*smoothstep(1.02,.95,u.y)*k;gl_FragColor=vec4(c*q*.85+vec3(1.,.96,.9)*w*1.1,1.);}' })); this.m.frustumCulled = false; this.m.renderOrder = 6; scene.add(this.m); this.L = []; this.life = .17;
  }
  step(dt, on, A, B) {
    const L = this.L; for (const s of L) s.t += dt; while (L.length && L[0].t > this.life) L.shift(); if (on) { const l = L[L.length - 1]; if (!l || l.b.distanceToSquared(B) > .0009) L.push({ a: A.clone(), b: B.clone(), t: 0 }); if (L.length > 15) L.shift(); } if (L.length < 2) { this.g.setDrawRange(0, 0); this.m.visible = false; return; }
    this.m.visible = true; const S = 4, P = this.p, U_ = this.a, n = L.length, cr = (p, q, r, s, t) => .5 * ((2 * q) + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t); let v = 0;
    for (let i = 0; i < n - 1; i++) { const a = L[Math.max(0, i - 1)], b = L[i], c = L[i + 1], d = L[Math.min(n - 1, i + 2)]; for (let j = 0; j < S + (i === n - 2 ? 1 : 0); j++) { const t = j / S, w = v * 6, z = v * 4, age = clamp(lerp(b.t, c.t, t) / this.life, 0, 1); for (let h = 0; h < 2; h++) { const K = h ? 'b' : 'a', o = w + h * 3; P[o] = cr(a[K].x, b[K].x, c[K].x, d[K].x, t); P[o + 1] = cr(a[K].y, b[K].y, c[K].y, d[K].y, t); P[o + 2] = cr(a[K].z, b[K].z, c[K].z, d[K].z, t); U_[z + h * 2] = age; U_[z + h * 2 + 1] = h; } if (++v >= this.N) break; } if (v >= this.N) break; }
    this.g.setDrawRange(0, Math.max(0, (v - 1) * 6)); this.g.attributes.position.needsUpdate = this.g.attributes.uv.needsUpdate = true;
  }
  dispose() { this.m.removeFromParent(); this.g.dispose(); this.m.material.dispose(); }
}
const _iA = new THREE.Vector3(), _iB = new THREE.Vector3();
/** kahramanın elindeki silahların izi */
Hero.prototype.izle = function (dt) {
  const b = this.body, w = b.wp, A = b.act, tr = this.iz; if (!w || this.p.c === 'yayci') { if (tr) for (const t of tr) t.step(dt, 0); return; } const at = A && /^a\d$|^spin$|^delme$/.test(A) && !this.wolf && !this.far; if (!at && !(tr && tr[0].L.length)) return; if (!this.iz) this.iz = w.map(() => new Iz(this.scene, this.izc || CCOL[this.p.c]));
  for (const x of w) x.root.updateWorldMatrix(true, false); const p = b.actT / b.actD, s = A === 'spin' ? .5 : strikeAt(takm(this), A), on = at && (A === 'spin' || (p > s * .42 && p < s + .24)); this.iz.forEach((t, i) => { if (on && w[i]) { b.tipPos(_iB, 1.02, i); b.tipPos(_iA, .3, i); t.step(dt, 1, _iA, _iB); } else t.step(dt, 0); });
};

Object.assign(Fx, {
  /** vuruşun kesik izi: kameraya dönük, ince parlak yırtık */
  cut(p, c, s = 1, a = rnd() * PI) {
    const m = new THREE.Mesh(this.gCut || (this.gCut = new THREE.PlaneGeometry(2, 2)), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { p: { value: 0 }, c: { value: new THREE.Color(c) }, s: { value: s }, a: { value: a } }, vertexShader: 'varying vec2 u;uniform float s,a;void main(){u=position.xy;vec2 q=u*vec2(1.25,.42)*s;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));vec4 m=viewMatrix*vec4(modelMatrix[3].xyz,1.);m.xy+=q;m.z+=.5;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;uniform float p;uniform vec3 c;void main(){float x=u.x,w=(1.-x*x);w*=w*(1.-p);float l=exp(-abs(u.y)*(6.+p*16.)/max(w,.001));float g=exp(-dot(u*vec2(1.3,1.),u*vec2(1.3,1.))*5.)*(1.-p);float h=smoothstep(p*2.6-1.6,p*2.6-1.,-x*.5+.0+p);gl_FragColor=vec4(c*(l*.85+g*.16)+vec3(1.)*pow(l,4.)*.8,1.)*(1.-p*p);}' })); m.position.copy(p); m.frustumCulled = false; this.add(m, .2, (q, e) => { e.m.material.uniforms.p.value = q; }, 1);
  },
  /** saldırı habercisi: kısa bir göz parıltısı */
  glint(p, c = '#ff5a3a', s = .7) { this.cut(p, c, s * .8, 0); this.cut(p, '#ffd8c0', s * .4, PI / 2); }
});

Object.assign(G, {
  kom: { n: 0, t: 0, best: 0 }, ws: 0,
  /** düz saldırı: canlandırma, iz, adım ve vuruş anı aynı saatte. Sıradaki vuruşa kadar süreyi döndürür */
  atkFx(e, t, cb) {
    const c = e.p.c, tk = takm(e), mz = tk === 'mizrak', C = e.izc || CCOL[c], K = KOM[tk], me = e === this.pl, hs = 1 / (e.haste || 1), vol = me ? 1 : .35, later = (d, f) => Fx.add(new THREE.Object3D(), Math.max(.01, d), null).end = f, q = () => V3(t.pos.x, t.pos.y + Math.min(t.h * .55, 4), t.pos.z);
    if (this.now - (e.cbT ?? -9) > 1.5) e.cb = -1; e.cb = ((e.cb ?? -1) + 1) % 4; e.cbT = this.now; const n = e.cb, D = K.D[n] * hs, ct = K.c[n] * hs, act = 'a' + (n + 1);
    if (e.wolf) { const d = .42 * hs; e.play('a1', d); later(d * .36, () => { Fx.slash(e.pos, e.ry, 4 + (n === 3 ? 1 : 0), '#8fe8ff', [.35, -.35, .9, 1.35][n], 1.1); Snd.fx('swing', vol); if (n === 3 && me) Fx.shakeAt(e.pos, .3); cb && cb(n, 1); }); return d; }
    if (c === 'alp' || c === 'boru') {
      e.play(act, D); const s = D * strikeAt(tk, act); if (me && e.gr !== 0) { const g = dist2(e.pos.x, e.pos.z, t.pos.x, t.pos.z) - (t.r || 0) - (mz ? 2.5 : 1.25), L = clamp(g, 0, K.ln[n]), w = Math.min(s, clamp(L / 7, .15, .32)); if (L > .05) later(Math.max(.01, s - w), () => { e.adim = { x: Math.sin(e.ry) * L / w, z: Math.cos(e.ry) * L / w, t: w }; }); }
      later(s, () => { const F = n === 3; if (mz && n === 0) { if (!e.far) { const u = V3(e.pos.x + Math.sin(e.ry) * 2.5, e.pos.y + 1.2, e.pos.z + Math.cos(e.ry) * 2.5); Fx.cut(u, C, 1.5, 0); Fx.burst(u, 8, C, { v: 4, s: .25 }); } } else Fx.slash(e.pos, e.ry, (mz ? 3.7 : c === 'alp' ? 2.4 : 2) + (F ? .5 : 0), C, (mz ? [0, .05, -.55, 1.3] : [.35, -.35, .15, 1.2])[n], 1); Snd.fx('swing', vol * (F ? 1.5 : 1)); if (F) { const u = mz ? 2.8 : 1.7, x = e.pos.x + Math.sin(e.ry) * u, z = e.pos.z + Math.cos(e.ry) * u, P = V3(x, walkH(x, z), z); if (!e.far) { Fx.ring(P, 2.8, C, .4); Fx.burst(P, 14, '#b8a488', { v: 5, solid: 1, a: .4, k: .6, s: .7, flat: 1, life: .8 }); } if (me) { Fx.shakeAt(e.pos, .34); this.cam.kick = 1; Snd.fx('boom', .25); } } cb && cb(n, F ? 1 : 0); });
    } else {
      const o = c === 'kam', F = n === 3; e.play(o ? act : 'shoot', D); const s = D * (o ? strikeAt(c, act) : strikeAt(c, 'shoot'));
      later(s, () => { const f = o ? e.body.tipPos(V3()) : V3(e.pos.x + Math.sin(e.ry) * .6, e.pos.y + 1.4, e.pos.z + Math.cos(e.ry) * .6); Snd.fx(o ? 'cast' : 'bow', vol * (F ? 1.2 : .8)); const go = (dl, off, sz, main) => later(dl, () => { const T = q(); if (off) { T.x += Math.cos(e.ry) * off; T.z -= Math.sin(e.ry) * off; } Fx.arrow(f, T, { c: C, orb: o, s: (o ? .19 : 1.3) * sz, sp: o ? 25 : 44, tgt: off ? null : t, arc: o ? .5 : 0, hit: () => { const p = q(); Fx.burst(p, F ? 16 : 7, C, { v: F ? 6 : 4, s: .3 }); if (F && main) { Fx.ring(V3(p.x, walkH(p.x, p.z), p.z), 2.4, C, .45); if (me) Fx.shakeAt(p, .2); } if (main) cb && cb(n, F ? 1 : 0); } }); }); if (F && !o) { go(.01, -.9, 1, 0); go(.01, .9, 1, 0); go(.01, 0, 1.5, 1); if (me && e.gr !== 0) e.adim = { x: -Math.sin(e.ry) * 7, z: -Math.cos(e.ry) * 7, t: .16 }; } else go(.01, 0, F ? 1.9 : 1, 1); });
    } return ct;
  },
  /** oyuncunun düz vuruşu bitti: hasar, duraklama, savurma */
  vur(t, n, F) {
    const p = this.pl, C = CLS[this.S.cls], K = KOM[takm(p)] || KOM[this.S.cls], k = C.kit * K.k[n], mel = C.rng < 5 || p.wolf, o = F ? { fin: 1, up: 6.2, kb: 1 } : { kb: .28 }; p.mp = Math.min(p.mpm, p.mp + (F ? 7 : 4)); let h = 0;
    if (mel) { const a = p.ry, R = p.wolf ? 3.4 : K.r[n], mr = K.m?.[n] ?? 1.4; h = this.aoe(p.pos.x + Math.sin(a) * mr, p.pos.z + Math.cos(a) * mr, R, k, o); if (!h && t.alive && dist2(p.pos.x, p.pos.z, t.pos.x, t.pos.z) - t.r < Mizrak.menzil() + .9) { this.dmgTo(t, k, o); h = 1; } if (h && F) { Fx.slow = Math.max(Fx.slow, .06); this.cam.kick = 1; } } else { h = 1; this.dmgTo(t, k, o); if (F) this.aoe(t.pos.x, t.pos.z, 2.2, k * .45, { kb: .6, not: t }); }
    return h;
  },
  /** havadan yere iniş darbesi */
  slam(p) { const C = CCOL[this.S.cls], P = p.pos; Fx.ring(P, 4.6, C, .55); Fx.ring(P, 3, '#ffffff', .35); Fx.burst(P, 30, '#b8a488', { v: 7, solid: 1, a: .45, k: .6, s: .9, flat: 1, life: .9 }); Fx.burst(P, 22, C, { v: 8, s: .35, y: .3 }); Fx.shakeAt(P, .6); this.cam.kick = 1; Snd.fx('boom', .6); if (this.aoe(P.x, P.z, 3.9, CLS[this.S.cls].kit * 1.7, { fin: 1, up: 6.5, kb: .8 })) Fx.slow = Math.max(Fx.slow, .08); },
  /** son anda kaçış: dünya ağırlaşır, sıradaki vuruş yıkıcı olur */
  kilpayi(src) { const p = this.pl; if (this.now - (p.kpT ?? -9) < 1.2) return; p.kpT = this.now; this.ws = 1.15; p.kar = 5; p.mp = Math.min(p.mpm, p.mp + 25); for (let i = 0; i < 4; i++) p.cds[i] = Math.max(0, p.cds[i] - 1.5); this.S.stat.kp = (this.S.stat.kp || 0) + 1; Fx.ring(p.pos, 5, '#8fe8ff', .7, .9); Fx.burst(p.pos, 26, '#bff4ff', { v: 6, s: .3, y: 1 }); Fx.float(V3(p.pos.x, p.pos.y + 2.3, p.pos.z), 'Kıl payı!', '#8ff4ff', 1.5, { crit: 1, d: 1.2 }); Snd.fx('cast', 1.2); this.cam.kick = .6; if (src?.poi !== undefined) this.sars(src, .16); this.olay?.('kilpayi'); },
  /** bossun ya da ulu yaratığın dengesi */
  sars(f, v) { if (!f.alive || f.stag > 0) return; f.poi = Math.min(1, (f.poi || 0) + v); f.poT = this.now; if (f.poi >= 1) { f.poi = 0; const b = f instanceof Boss; f.stag = b ? 4.6 : 3; f.wind = undefined; f.busy = f.stag; f.cd = f.stag + 1.2; f.b.play('sers', f.stag); const P = f.pos; Fx.ring(P, f.r + 6, '#ffd23a', .8); Fx.burst(V3(P.x, P.y + f.h * .6, P.z), 40, '#ffe08a', { v: 9, s: .5 }); Fx.shakeAt(P, .9); Fx.slow = .12; Snd.fx('crit', 1.4); Snd.fx('boom', .7); Fx.float(V3(P.x, P.y + f.h + .4, P.z), 'Dengesi bozuldu!', '#ffd23a', 1.6, { crit: 1, d: 1.8 }); this.olay?.('denge'); } },
  komboAt(dt) { const k = this.kom; if (k.t > 0 && (k.t -= dt) <= 0) { if (k.n >= 30) this.olay?.('kombo', k.n); k.n = 0; } }
});
