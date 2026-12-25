'use strict';
/* ==================== GÖK YELİ ==================== */
/* Ulu Kayın'ın dibinde dönen rüzgâr. İçine gireni ağacın tepesindeki yuvaya çıkarır, yuvadaki eşi de aşağı indirir.
   Binekler yükseğe uçmadığı için yuvanın tek yolu budur. */
const Yel = {
  x: 0, z: 25, ux: 0, uz: -4.6, L: [], on: 0, t: 0, kur_: 1, gt: 0, u: { t: { value: 0 } },
  /** yuvada mı */
  ust(P) { const n = World.nest; return !!n && P.y > n.y - 6 && P.x * P.x + P.z * P.z < 420; },
  acik: () => G.S.q >= 4,
  kur(sc) {
    /* gövdeye yakın, köksüz, köylülerden uzak bir yer */
    let en = -1e9; for (let i = 0; i < 72; i++) for (const R of [24, 26, 28, 31]) { const a = i / 72 * TAU, x = Math.sin(a) * R, z = Math.cos(a) * R; if (!COL.free(x, z, 3.4) || [1.12, 1.25, 1.4, 1.55, 1.7].some(m => !COL.free(x * m, z * m, 2.2))) continue; /* önü açık olsun, uzaktan görünsün */ let kok = 0; for (let k = 0; k < 8; k++) kok = Math.max(kok, rootH(x + Math.cos(k * .785) * 2.6, z + Math.sin(k * .785) * 2.6) - groundH(x, z)); if (kok > .4) continue; let u = 1e9; for (const k in NPC) u = Math.min(u, dist2(x, z, NPC[k].x, NPC[k].z)); if (u < 6) continue; const s = Math.min(u, 14) - Math.abs(angDiff(a, 0)) * 3 - R * .2; if (s > en) { en = s; this.x = x; this.z = z; } }
    const n = World.nest; this.L = [[this.x, groundH(this.x, this.z), this.z, 0], [this.ux, n.y + .62, this.uz, 1]].map(([x, y, z, ust]) => {
      const g = new THREE.Group(); g.position.set(x, y, z); sc.add(g); const tas = Yapi.al(g, 'gizli_halka', 3.6, { isi: .9, gol: 0 }); tas.rotation.x = -PI / 2; tas.position.set(0, .12, 1.8);
      const m = new THREE.Mesh(Yel.geo ||= new THREE.CylinderGeometry(1, 1, 1, 36, 12, true).translate(0, .5, 0), Yel.mat ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u,
        vertexShader: 'varying vec2 v; varying float f; uniform float t; void main(){ v = uv; vec3 p = position; float r = 1.3 + .8 * p.y + .12 * sin(p.y * 9. - t * 3.); p.xz *= r; p.x += sin(p.y * 4. - t * 1.7) * .28 * p.y; p.z += cos(p.y * 3.4 - t * 1.3) * .28 * p.y; p.y *= 15.; vec4 q = modelViewMatrix * vec4(p, 1.); vec3 n = normalize(normalMatrix * vec3(normal.x, 0., normal.z)); f = abs(dot(n, normalize(-q.xyz))); gl_Position = projectionMatrix * q; }',
        fragmentShader: 'varying vec2 v; varying float f; uniform float t; float s(float x, float w){ return smoothstep(w, 0., abs(fract(x) - .5)); } void main(){ float a = v.x * 3. + v.y * 1.6 - t * .34, b = v.x * 5. + v.y * 2.3 - t * .52; float k = s(a, .26) * .7 + s(b, .12) * .9; k *= smoothstep(0., .08, v.y) * pow(1. - v.y, 1.5) * (.25 + .75 * f); k = clamp(k, 0., 1.); gl_FragColor = vec4(mix(vec3(.42, .93, .9), vec3(1., .93, .68), clamp(v.y * 1.5 + k * .25, 0., 1.)) * (1. + k * .5), k * .95); }' }));
      m.frustumCulled = false; m.renderOrder = 5; g.add(m); return { g, m, ust, pos: V3(x, y, z) };
    });
  },
  adim(dt) {
    const p = G.pl; if (!p || !this.L.length) return; const P = p.pos; this.u.t.value += dt; if ((this.gt -= dt) <= 0) { this.gt = .3; const yok = KULE.on || ZIN.on || ADA.on || OTG.on || Arena.on; for (const q of this.L) q.g.visible = !yok && P.distanceTo(q.pos) < 120; }
    if (this.on) return this.git(dt); let y = null, d = 1e9; for (const q of this.L) if (q.g.visible) { const k = dist2(P.x, P.z, q.pos.x, q.pos.z); if (k < d && Math.abs(P.y - q.pos.y) < 4) { d = k; y = q; } if (k < 40 && rnd() < dt * 14) { const a = rnd() * TAU, r = .6 + rnd() * 1.1; Fx.p(q.pos.x + Math.cos(a) * r, q.pos.y + .2, q.pos.z + Math.sin(a) * r, -Math.sin(a) * 1.6, 3 + rnd() * 3, Math.cos(a) * 1.6, 1.5, .16, _cA.set(rnd() < .6 ? '#a8fff0' : '#ffe9a8'), { d: .4 }); } }
    if (!y || d > 3.4) { this.kur_ = 1; if (y && d < 9 && !y.ust && this.acik() && !G.S.yel) { G.S.yel = 1; UI.toast(_t('23rxy0q', 'Gök Yeli: içine gir, seni ağacın tepesindeki yuvaya çıkarsın'), 'good'); } return; }
    if (d > 1.35 || !this.kur_ || !p.alive || Kapi.on || UI.busy() || Etk.on || Balik.on) return; if (G.combat > 2.5) return; this.kur_ = 0; if (!this.acik()) { UI.toast(_t('jop8q12', 'Rüzgâr henüz seni tanımıyor. Görevlerini sürdür')); return; }
    if (p.ride) p.mount(0); p.eng = false; p.target = null; this.on = 1; this.t = 0; this.y = y; Snd.fx('wing', 2); Snd.fx('gecit', .7); Fx.ring(y.pos, 4, '#a8fff0', .8);
  },
  /** yelin içindeki yükseliş ya da iniş: kısa bir an kaldırır, karartır, öteki uca koyar */
  git(dt) {
    const p = G.pl, P = p.pos, y = this.y, q = this.L[y.ust ? 0 : 1]; this.t += dt; if (!p.alive) { this.on = 0; Rn.black_ = 0; return; } p.vel.set(0, 0, 0); p.vy = 0; p.inv = Math.max(p.inv, .5);
    if (this.on === 1) { const k = clamp(this.t / 1.05, 0, 1); P.x = damp(P.x, y.pos.x, 6, dt); P.z = damp(P.z, y.pos.z, 6, dt); P.y = y.pos.y + k * k * (y.ust ? 1.6 : 9); p.gr = 0; p.air = 1; p.ry += dt * (2 + k * 5); if (this.t > .8) Rn.black_ = 1; if (this.t > 1.2) { this.on = 2; this.t = 0; const a = y.ust ? Math.atan2(q.pos.x, q.pos.z) : 0, m = y.ust ? 4 : 5.4; P.set(q.pos.x + Math.sin(a) * m, 0, q.pos.z + Math.cos(a) * m); P.y = y.ust ? walkH(P.x, P.z) : q.pos.y + .05; p.ry = a; p.vy = 0; p.gr = 1; p.air = 0; p.tepe = undefined; Object.assign(G.cam, { yaw: a, snap: 1 }); } return; }
    if (this.t > .16) { Rn.black_ = 0; this.on = 0; this.kur_ = 0; Snd.fx('wing', 1.4); Fx.burst(P, 22, '#c8fff4', { v: 4, g: -2, y: .4, s: .3 }); if (!y.ust && G.Q?.t === 'fly' && !G.S.qs) { G.prog('fly', 1); UI.banner(_t('d0ahd6x', 'Dokuz göğün eşiği'), _t('iilq5mx', 'Buradan bütün dünya görünür')); Snd.fx('win'); } }
  }
};
{
  const sh = World.cityBuild; World.cityBuild = function (...r) { const v = sh.apply(this, r); setTimeout(() => Yel.kur(World.scene), 0); return v; };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Yel.adim(dt); return r; };
  const b = UI.busy; UI.busy = function () { return Yel.on > 0 || b.call(this); };
  const mk = UI.marks; UI.marks = function (g, f, sc, big) { mk.call(this, g, f, sc, big); if (!Yel.L.length || ADA.on || !Yel.acik()) return; const [x, y] = f(Yel.x, Yel.z), r = (big ? 5.4 : 3) * sc; g.save(); g.lineCap = 'round'; for (const [w, c] of [[r * .95, 'rgba(8,40,44,.9)'], [r * .5, '#a8fff0']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); for (let i = 0; i < 26; i++) { const a = i * .5, q = r * (.15 + i / 26); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } g.stroke(); } g.restore(); };
}
