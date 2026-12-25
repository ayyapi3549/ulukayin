'use strict';
/* ==================== HAVA OLAYLARI ==================== */
/* Her bölgenin havası altı dakikada bir saate bakılarak seçilir; aynı anda oynayan herkes aynı havayı görür.
   Yağmur zemini ıslatır, sağanakta gök gürler; dağda tipi, vadide kum, Erlik’in Eşiği’nde kül fırtınası kopar. */
const HAVS = 36e4, HAVT = {
  yagmur: { ad: _t('s9qfgem', 'Yağmur'), s: _t('ppz1s2e', 'Balık daha çabuk vurur'), kap: .72, sis: .62, c: '#8b9aa8', yg: .75, rz: 1.35 }, saganak: { ad: _t('k2wmdkr', 'Sağanak'), s: _t('2e5hhm1', 'Gök gürlüyor, balık daha çabuk vurur'), kap: .95, sis: .46, c: '#5f6d7c', yg: 1, rz: 2, sim: 1 },
  sis: { ad: _t('gx9omye', 'Sis'), s: _t('qgb7xlx', 'Göz gözü görmüyor'), kap: .45, sis: .24, c: '#c3ccd0', rz: .6 }, tipi: { ad: _t('w067tz3', 'Tipi'), s: _t('0yv6ozs', 'Bu bölgede yaratıklar %10 fazla deneyim verir'), kap: .85, sis: .30, c: '#c9d8e6', kr: 1, rz: 2.4, xp: 1 },
  kum: { ad: _t('ebg7bj1', 'Kum fırtınası'), s: _t('0yv6ozs', 'Bu bölgede yaratıklar %10 fazla deneyim verir'), kap: .7, sis: .30, c: '#d8a868', tz: 1, rz: 2.3, xp: 1 }, kul: { ad: _t('fwk0q6o', 'Kül yağmuru'), s: _t('0yv6ozs', 'Bu bölgede yaratıklar %10 fazla deneyim verir'), kap: .55, sis: .55, c: '#5a2622', kl: 1, rz: 1.5, xp: 1 }
}, HAVB = [
  { yagmur: .05, saganak: .02, sis: .03 }, { yagmur: .06, saganak: .03, sis: .04 }, { yagmur: .07, saganak: .03, sis: .06 }, { kum: .15, yagmur: .02 }, { tipi: .18, sis: .05 }, { kul: .18 }
];
/* tanecik türleri: hız, boy, en, renk, örtücülük, ışıma */
const HAVP = { yg: { v: [1.6, -19, .8], l: .62, w: .011, c: '#cfe0f0', a: .42 }, kr: { v: [11, -4.6, 5], l: .13, w: .034, c: '#ffffff', a: .85 }, tz: { v: [15, -.5, 4], l: .75, w: .016, c: '#ffd9a0', a: .34 }, kl: { v: [2.4, -1.5, 1.2], l: .05, w: .036, c: '#8a7a78', a: .8 } };
for (const k in HAVT) HAVT[k].c = new THREE.Color(HAVT[k].c);
const Hava = {
  zor: null, w: { kap: 0, sis: 1, yg: 0, kr: 0, tz: 0, kl: 0, rz: 1, sim: 0 }, c: new THREE.Color('#8b9aa8'), isl: 0, sm: 0, st: 6, ne: '', son: '',
  /** b bölgesinin z anındaki havası */
  bolge(b, z = Date.now()) { if (this.zor) return this.zor === 'acik' ? null : this.zor; const s = Math.floor(z / HAVS), r = hash2(s * 7 + b * 131, s % 977 + b * 17); let t = 0; for (const k in HAVB[b]) if (r < (t += HAVB[b][k])) return k; return null; },
  get ben() { return ADA.on || ZIN.on || Kule.on || Arena.on ? null : this.bolge(biomeAt(G.pl.pos.x, G.pl.pos.z)); },
  kur(scene, q) {
    const S = 30, n = this.n = q.parts > 600 ? 1300 : q.parts > 300 ? 800 : 420, g = new THREE.InstancedBufferGeometry(), r = mulberry(91), p = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) p[i] = r(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute('q', new THREE.InstancedBufferAttribute(p, 4)); g.instanceCount = 0;
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { off: { value: V3() }, dir: { value: V3(0, -1, 0) }, len: { value: .6 }, wid: { value: .01 }, c: { value: new THREE.Color() }, a: { value: 0 }, lum: { value: 1 } }, vertexShader: `attribute vec4 q;uniform vec3 off,dir;uniform float len,wid;varying float a_;varying vec2 u;const float S=${S.toFixed(1)};void main(){vec3 p=q.xyz*S+off*(.82+.36*q.w);p=cameraPosition+mod(p-cameraPosition+S*.5,S)-S*.5;vec3 v=p-cameraPosition;float d=length(v);vec3 sd=normalize(cross(dir,v));float k=position.y-.5;p+=dir*k*len*(.7+.6*q.w)+sd*position.x*wid*(.7+.6*q.w)*(1.+d*.05);a_=smoothstep(S*.5,S*.28,d)*smoothstep(.6,2.2,d);u=vec2(position.x,position.y*2.-1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: 'uniform vec3 c;uniform float a,lum;varying float a_;varying vec2 u;void main(){float k=(1.-u.x*u.x)*(1.-u.y*u.y);gl_FragColor=vec4(c*lum,k*a_*a);}' })); this.m.frustumCulled = false; this.m.visible = false; this.m.renderOrder = 6; scene.add(this.m);
    const h = this.hn = q.parts > 300 ? 56 : 26, s = new THREE.InstancedBufferGeometry(), R = new THREE.RingGeometry(.55, 1, 12, 1).rotateX(-PI / 2); s.index = R.index; s.setAttribute('position', R.attributes.position); this.sa = new THREE.InstancedBufferAttribute(new Float32Array(h * 4).fill(-99), 4); this.sa.setUsage(THREE.DynamicDrawUsage); s.setAttribute('q', this.sa); s.instanceCount = h; this.hi = 0;
    this.s = new THREE.Mesh(s, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, a: { value: 0 } }, vertexShader: 'attribute vec4 q;uniform float uTime;varying float k;void main(){float t=(uTime-q.w)/.38;k=step(0.,t)*step(t,1.)*(1.-t);gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz+position*(.03+.17*t)*step(.001,k),1.);}', fragmentShader: 'uniform float a;varying float k;void main(){gl_FragColor=vec4(.85,.93,1.,k*a);}' })); this.s.frustumCulled = false; this.s.visible = false; this.s.renderOrder = 4; scene.add(this.s); this.off = V3();
  },
  /** World.update’in ardından: ışığı, sisi ve göğü havaya göre değiştirir */
  adim(dt, cam, pl) {
    const W_ = this.w, bw = World.bw, H = { kap: 0, sis: 0, yg: 0, kr: 0, tz: 0, kl: 0, rz: 0, sim: 0 }; let tot = 0, ck = 0; _cA.setRGB(0, 0, 0); const kp = ADA.on || ZIN.on || Kule.on || Arena.on; if (!kp) for (let b = 0; b < 6; b++) { const q = bw[b]; if (q < .02) continue; tot += q; const t = HAVT[this.bolge(b)]; if (!t) { H.sis += q; H.rz += q; continue; } for (const k of ['kap', 'sis', 'yg', 'kr', 'tz', 'kl', 'rz', 'sim']) H[k] += (t[k] || 0) * q; _cA.r += t.c.r * q; _cA.g += t.c.g * q; _cA.b += t.c.b * q; ck += q; }
    const rs = Math.max(0, 1 - tot); H.sis += rs; H.rz += rs; const hz = this.at ? 60 : kp ? 3 : .42; for (const k in W_) W_[k] = damp(W_[k], H[k], hz, dt); if (ck > .02) { _cA.multiplyScalar(1 / ck); this.c.lerp(_cA, 1 - Math.exp(-dt * hz * 2)); } this.at = 0; this.isl = damp(this.isl, W_.yg > .25 ? 1 : 0, W_.yg > .25 ? .16 : .045, dt); if (this.zor && this.hizli) this.isl = W_.yg > .25 ? 1 : 0; U.uIslak.value = this.isl; U.uWind.value = W_.rz;
    const nt = U.uNight.value, kap = W_.kap, S = World, sk = S.su; if (sk.kap) { sk.kap.value = kap; sk.kapC.value.copy(this.c).multiplyScalar(lerp(1, .16, nt)); }
    if (kap > .004) {
      const f = S.fog; f.color.lerp(_cB.copy(this.c).multiplyScalar(lerp(1, .16, nt)), kap * .88); f.near *= lerp(1, .55, kap); f.far *= W_.sis; S.sun.intensity *= 1 - .62 * kap; S.sun.color.lerp(_cB.setRGB(.86, .92, 1), kap * .5); S.hemi.intensity *= 1 + .62 * kap; S.hemi.color.lerp(_cB.copy(this.c).multiplyScalar(1.15), kap * .45); sk.sunC.value.multiplyScalar(1 - .9 * kap); U.uRim.value.multiplyScalar(1 - .55 * kap); if (Rn.sunI) Rn.sunI.k *= 1 - .9 * kap;
      for (const m of S.wm) m.material.uniforms.ff.value = f.far;
    }
    /* şimşek: tek, yumuşak parlama; hareketi azaltan ayarda yok */
    if (W_.sim > .4 && !kp && (this.st -= dt) <= 0) { this.st = 7 + rnd() * 12; const a = rnd() * TAU, u = 90 + rnd() * 110, x = pl.x + Math.cos(a) * u, z = pl.z + Math.sin(a) * u; this.sm = Main.calm ? 0 : 1; if (u < 170 && Math.hypot(x, z) < W.R) { const b = Fx.bolt.length ? V3(x, walkH(x, z), z) : null; b && Fx.bolt(V3(x + (rnd() - .5) * 26, b.y + 85, z + (rnd() - .5) * 26), b, '#cfe0ff', .5); } setTimeout(() => this.gok(clamp(1.25 - u / 240, .4, 1)), u * 7); }
    if (this.sm > 0) { this.sm = Math.max(0, this.sm - dt * 2.6); const k = this.sm * this.sm; S.hemi.intensity *= 1 + 1.5 * k; if (sk.sim) sk.sim.value = k; } else if (sk.sim) sk.sim.value = 0;
    if (S.gfr) { S.gsun.value.copy(S.sun.color).multiplyScalar(S.sun.intensity); S.gamb.value.copy(S.hemi.color).multiplyScalar(S.hemi.intensity); S.ggnd.value.copy(S.hemi.groundColor).multiplyScalar(S.hemi.intensity); S.gfr.value.set(S.fog.near, S.fog.far, 0); }
    if (!this.m) return; let en = null, ek = .04; for (const k in HAVP) if (W_[k] > ek) { ek = W_[k]; en = k; } const yk = 1 - sstep(38, 80, cam.position.y - groundH(cam.position.x, cam.position.z)), m = this.m, g = m.geometry; m.visible = !!en && yk > .02; this.s.visible = m.visible && en === 'yg';
    if (m.visible) { const p = HAVP[en], u = m.material.uniforms; _v.set(p.v[0], p.v[1], p.v[2]); this.off.addScaledVector(_v, dt); u.off.value.copy(this.off); u.dir.value.copy(_v).normalize(); u.len.value = p.l; u.wid.value = p.w; u.c.value.set(p.c); u.a.value = p.a * Math.min(1, ek * 1.3) * yk; u.lum.value = lerp(1, .42, nt) + this.sm * .8; g.instanceCount = Math.floor(this.n * clamp(ek, .25, 1)); }
    if (this.s.visible) { this.s.material.uniforms.a.value = .5 * ek * lerp(1, .5, nt) * yk; const T = U.uTime.value; this.sp = Math.min(6, (this.sp || 0) + dt * this.hn * 2.2 * ek); while (this.sp >= 1) { this.sp--; const a = rnd() * TAU, R = 1 + Math.sqrt(rnd()) * 11, yw = G.cam?.yaw || 0, x = pl.x + Math.cos(a) * R + Math.sin(yw) * 2, z = pl.z + Math.sin(a) * R + Math.cos(yw) * 2; let y = walkH(x, z); for (const L of W.lakes) if (!L.ice && dist2(x, z, L.x, L.z) < L.r && y < L.y) y = L.y; this.sa.setXYZW(this.hi, x, y + .04, z, T + rnd() * .1); this.hi = (this.hi + 1) % this.hn; } this.sa.needsUpdate = true; }
  },
  /** oyun saati: haber ver, sesi ayarla, deneyim katkısını yenile */
  saat(dt) {
    if ((this.t = (this.t || 0) - dt) > 0) return; this.t = .5; const k = this.ben; this.ses(); const x = !!(k && HAVT[k].xp); if (x !== this.xp) { this.xp = x; G.recalc(); } if (k === this.ne) return; this.ne = k; if (k && k !== this.son && !UI.busy() && !(G.combat > 0)) { this.son = k; UI.toast(HAVT[k].ad + '. ' + HAVT[k].s); } if (!k) this.son = '';
  },
  ses() {
    const c = Snd.c; if (!c || c.state !== 'running') return; const w = this.w, kp = ADA.on || ZIN.on || Kule.on || Arena.on, h = clamp(1 - (G.pl.pos.y - groundH(G.pl.pos.x, G.pl.pos.z)) / 90, .15, 1); if (!this.sg) { if (w.yg < .1 && w.kr < .1 && w.tz < .1 && w.kl < .1) return; const y = (ty, f, q) => { const s = c.createBufferSource(), a = c.createGain(), b = c.createBiquadFilter(); s.buffer = Snd.nb; s.loop = true; b.type = ty; b.frequency.value = f; b.Q.value = q; a.gain.value = 0; s.connect(b); b.connect(a); a.connect(Snd.sg); s.start(0, rnd() * .6); return { a, b }; }; this.sg = { y: y('highpass', 1700, .4), d: y('lowpass', 420, .5), r: y('bandpass', 380, .9) }; }
    const T = c.currentTime, k = kp ? 0 : h; this.sg.y.a.gain.setTargetAtTime(.075 * w.yg * k, T, .8); this.sg.d.a.gain.setTargetAtTime(.11 * w.yg * k, T, .8); this.sg.r.a.gain.setTargetAtTime((.24 * Math.max(w.kr, w.tz) + .07 * w.kl + .05 * w.sim) * k * (.7 + .3 * Math.sin(T * .9)), T, .6); this.sg.r.b.frequency.setTargetAtTime(340 + 190 * Math.sin(T * .55) + 90 * Math.sin(T * 1.7), T, .5);
  },
  gok(k) { if (!Snd.c || Snd.c.state !== 'running' || !Snd.on) return; const t = Snd.c.currentTime; Snd.nz(t, 2.6, .42 * k, 420, 45, { ty: 'lowpass', at: .05 }); Snd.nz(t + .22, 2.2, .3 * k, 240, 40, { ty: 'lowpass', at: .3 }); Snd.tone(62, 30, t, 1.8, .3 * k, { at: .06 }); }
};
{
  const a = World.air; World.air = function () { a.call(this); Hava.kur(this.scene, this.q); };
  const u = World.update; World.update = function (dt, cam, pl) { u.call(this, dt, cam, pl); if (G.S && G.started && G.pl) Hava.adim(dt, cam, pl); };
  const s = G.step; G.step = function (dt) { const r = s.call(this, dt); Hava.saat(dt); return r; };
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn); if (Hava.xp && Hava.ne) L.push([HAVT[Hava.ne]?.ad || _t('9wbkonc', 'Fırtına'), { xp: 10 }, 'hava']); return L; };
}
