'use strict';
/* ==================== EFSUN: becerilerin, halkaların ve yumurtaların modelleri ==================== */
/* assets/cv_efsun paketi: sekiz beceri modeli, altı aura halkası, üç yumurta. Paket inmeden çağrılırsa eski çizim çalışır. */
const Efsun = {
  hz: () => !!Yapi.mt.efsun,
  iste() { if (!this.is) { this.is = 1; Yapi.ince('efsun', () => { }); } },
  mt: {},
  /** ruh gibi saydam, kenarı parlayan malzeme */
  ruh(c) {
    return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: Yapi.mt.efsun.map }, c: { value: new THREE.Color(c) }, o: { value: 1 } }, vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
      fragmentShader: 'varying vec2 u;varying vec3 n,v;uniform sampler2D t;uniform vec3 c;uniform float o;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);vec3 a=texture2D(t,u).rgb;float l=dot(a,vec3(.3,.6,.1));gl_FragColor=vec4(mix(c*(.35+l*1.1),a,.25)+c*f*1.7,o*(.30+f*.7));}' });
  },
  /** modelin ağı; o.c verilirse ruh, yoksa kendi rengiyle */
  ag(n, s, o = {}) { const L = Cvr.lod('beceri_' + n), g = L[Math.min(L.length - 1, o.l ?? (Rn.qi ? 0 : 1))], m = new THREE.Mesh(g, o.c ? this.ruh(o.c) : this.mt[o.e || 0] ||= Yapi.yeniMat('beceri_' + n, o.e || .1)); m.scale.setScalar(s); return m; },
  /** kısa ömürlü model: f(p, ağ, dt) her karede; ruhsa sönerek biter */
  an(n, s, d, f, o = {}) { if (!this.hz()) { this.iste(); return null; } const m = this.ag(n, s, o); f(0, m, 0); Fx.add(m, d, (p, e, dt) => { f(p, m, dt); if (o.c) m.material.uniforms.o.value = (o.o || 1) * sstep(0, .12, p) * sstep(1, .62, p); }).end = () => { if (o.c) m.material.dispose(); }; return m; },
  /** ileri atılan ruh: at, kurt */
  gec(n, e, c, s, L = 4.5, d = .55) { const P = e.pos.clone(), a = e.ry, x = Math.sin(a), z = Math.cos(a); return this.an(n, s, d, (p, m) => { const q = lerp(-L * .55, L, easeOut(p)); m.position.set(P.x + x * q, P.y + Math.sin(p * PI) * .5, P.z + z * q); m.rotation.y = a - PI / 2; }, { c, o: .95 }); }
};
{
  /* göktaşı: yanan yontulu taş */
  const mt = Fx.meteor; Fx.meteor = function (to, r, c, dur, cb, from) { mt.call(this, to, r, c, dur, cb, from); const e = this.list[this.list.length - 1]; if (Efsun.hz()) { const m = Efsun.ag('tas', r * 2.1, { e: 1.4 }); m.position.y = -r * 1.05; const g = new THREE.Group(); g.add(m); g.position.copy(e.m.position); e.m.geometry?.dispose?.(); this.scene.remove(e.m); this.scene.add(g); e.m = g; e.own = 0; } else Efsun.iste(); };
  /* ok: tüylü savaş oku */
  const ar = Fx.arrow; Fx.arrow = function (from, to, o = {}) { if (!o.orb && !this.okm && Efsun.hz()) { this.okm = 1; const g = Cvr.lod('beceri_ok')[1].clone(), b = YPV.beceri_ok[1], k = 1.12 / (b[5] - b[2]); g.translate(0, -(b[1] + b[4]) / 2, 0); g.scale(k, k, k); this.gArrow = g; this.mArrow = Yapi.yeniMat('beceri_ok', .25); } ar.call(this, from, to, o); };
  /* kalkan açılınca kurtlu gök kalkanı önünde belirir, sonra iki küçüğü çevrende döner */
  const sh = Hero.prototype.shield; Hero.prototype.shield = function (on) {
    sh.call(this, on); if (!on) { this.klk?.forEach(m => { m.removeFromParent(); m.material.dispose(); }); this.klk = null; return; } if (this.dv > 60) return; const e = this;
    Efsun.an('kalkan', 2.1, .8, (p, m) => { const a = e.ry, k = 1.1 + easeOut(Math.min(1, p * 2.4)) * .5; m.scale.setScalar(2.1 * easeOut(Math.min(1, p * 4)) + .01); m.position.set(e.pos.x + Math.sin(a) * k, e.pos.y + .15, e.pos.z + Math.cos(a) * k); m.rotation.y = a; }, { c: '#6ac8ff' });
    if (Efsun.hz() && !this.klk) { this.klk = [0, 1, 2].map(() => { const m = Efsun.ag('kalkan', .62, { c: '#7ad0ff', l: 1 }); m.material.uniforms.o.value = .85; this.scene.add(m); return m; }); this.kla = 0; }
  };
  /* bineğe binerken at ruhu, bozkurda dönerken kurt ruhu geçer */
  const sr = Hero.prototype.setRide; Hero.prototype.setRide = function (r, f) { const o = this.ride; sr.call(this, r, f); if (this.ride && !o && !this.bot && this.dv < 40 && G.started && G.now > 3) Efsun.gec('atruhu', this, '#8ff0e0', 2.3, 4); };
  const sw = Hero.prototype.setWolf; Hero.prototype.setWolf = function (v) { const o = this.wolf; sw.call(this, v); if (this.wolf && !o && (this.dv ?? 0) < 60) Efsun.gec('kurtruhu', this, '#8fdfff', 2.2, 5, .6); };
  /* büyük pençe izi: üç kor tırnak */
  const pc = Fx.pence; Fx.pence = function (p, s, c, yon = 1, a = 0) { pc.call(this, p, s, c, yon, a); if (s < 1.6) return; const y = Math.atan2(Rn.cam.position.x - p.x, Rn.cam.position.z - p.z); Efsun.an('pence', s * 1.25, .34, (q, m) => { const k = s * (.7 + easeOut(Math.min(1, q * 2)) * .7); m.scale.set(k * yon, k, k); m.position.set(p.x + Math.sin(y) * .3, p.y - k * .5, p.z + Math.cos(y) * .3); m.rotation.set(0, y, yon * (.5 + a) - q * yon * .5, 'YXZ'); }, { c }); };
  /* Kam ata ruhunu çağırınca (ve göktaşını indirirken) arkasında dev bir ata yükselir; Yaycı'nın son okunda Simurg ruhu kanat açar */
  const sf = skillFx; skillFx = function (e, i, T, tg, dm) {
    sf(e, i, T, tg, dm); if (e.far || e.wolf || (e.dv ?? 0) > 45) return; const c = e.p.c, arka = (n, s, d, c_, m0, y1) => { const P = e.pos.clone(), a = e.ry; Efsun.an(n, s, d, (p, m) => { const k = easeOut(Math.min(1, p * 3)); m.scale.setScalar(s * (.55 + k * .45)); m.position.set(P.x - Math.sin(a) * m0, P.y - s * .35 * (1 - k) + y1 * p, P.z - Math.cos(a) * m0); m.rotation.y = a; }, { c: c_, o: .9 }); };
    if (c === 'kam' && i === 2) arka('ata', 4.2, 1.7, '#8ad8ff', 1.5, .5); else if (c === 'kam' && i === 3) arka('ata', 5.4, 1.5, '#ffb46a', 1.8, .3); else if (c === 'yayci' && i === 3) arka('simurg', 4.6, 1.1, '#ff9a3a', 1.1, 1.2);
  };
  /* karede bir: dönen kalkanlar */
  const ss = Hero.prototype.susle; Hero.prototype.susle = function (dt) {
    ss.call(this, dt); if (this.klk) { this.kla += dt * 2.2; const v = !this.hide && this.alive !== false; this.klk.forEach((m, i) => { const a = this.kla + i * TAU / 3; m.visible = v; m.position.set(this.pos.x + Math.sin(a) * 1.25, this.pos.y + .72 + Math.sin(this.kla * 1.3 + i) * .1, this.pos.z + Math.cos(a) * 1.25); m.rotation.y = a; }); }
  };
}
/* ---------- aura halkaları: ayak bileğinin çevresinde süzülen işlemeli çember ---------- */
const AUM = { kor: 'kor', ay: 'ay', kar: 'kar', yaprak: 'bahar', nar: 'nardugan', nevruz: 'nevruz' };
{
  const A0 = Aura.prototype.update, A1 = Aura.prototype.dispose, kur = o => {
    const n = 'aura_' + (AUM[o.x.k] || 'ay'); if (!YPV[n]) return; Yapi.ince(n, () => { if (o.gitti) return; const L = Cvr.lod(n), b = YPV[n][1], R = (b[3] - b[0] + b[5] - b[2]) / 4, k = 1.06 / R, m = o.cem = new THREE.Mesh(L[Rn.qi ? 0 : 1], Efsun.mt['a' + n] ||= Yapi.yeniMat(n, n === 'aura_kor' ? 1.1 : .35)); m.scale.set(k, Math.min(k, .17 / (b[4] - b[1])), k); m.castShadow = false; Derle.ekle(m); o.root.add(m); });
  };
  Aura.prototype.update = function (dt, px) { if (!this.kr) { this.kr = 1; kur(this); } A0.call(this, dt, px); const m = this.cem; if (m) { m.rotation.y = this.t * .5; m.position.y = this.r.position.y + .10 + Math.sin(this.t * 1.7) * .035; m.visible = this.r.visible; } };
  Aura.prototype.dispose = function () { this.gitti = 1; A1.call(this); };
}
