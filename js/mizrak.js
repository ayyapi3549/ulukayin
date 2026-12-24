'use strict';
/* ==================== ALP'İN İKİNCİ SİLAHI: MIZRAK ==================== */
/* Aynı silah iki biçimde taşınır: Börteçin namluyu uzun bir sapa geçirir. Gücü, basamağı ve kostümü ortaktır.
   Mızrak uzaktan ve geniş vurur ama ağırdır; ilk iki beceri de değişir.
   Namlu kılıç modelinden kesilip doğrultulur, sap burada kurulur; böylece on bir silah görünüşünün hepsi mızrakta da çalışır. */
const MZSV = 40, MZSK = [
  { ad: 'Delici Atılış', ic: 'delme', cd: 6, mp: 15, k: 2.75, r: 2.5, d: 'Uzun bir çizgide ileri atılır, önündeki herkesi delip geçer.' },
  { ad: 'Kargı Çarkı', ic: 'cark', cd: 9, mp: 24, k: 3, r: 6.2, d: 'Mızrak iki tur döner: önce çevredekileri kendine çeker, sonra hepsini savurur.' },
  CLS.alp.sk[2], CLS.alp.sk[3]
];
HAR.mizrak = { a1: ['mz1', 0, .76, .27], a2: ['mz2', 0, .82, .30], a3: ['mz3', 0, .88, .31], a4: ['mz4', 0, 1.15, .52], spin: ['mzs', 0, .8, .1], roar: ['mzk', 0, .1, .02], delme: ['mzd', 0, .95, .28] };
/* m: vuruş dairesinin merkezi öne ne kadar */
KOM.mizrak = { D: [.76, .82, .88, 1.15], c: [.54, .58, .62, .98], k: [.98, .96, 1.11, 2.12], ln: [.8, .8, .9, 1.6], r: [1.9, 2.55, 2.55, 2.8], m: [2.5, 1.9, 1.9, 2.7] };
Object.assign(GL, {
  degis: '<path d="M4 9h13M20 15H7" class="l"/><path d="M15 3.500 22 9l-7 5.500zM9 9.500 2 15l7 5.500z"/>',
  mizrak: '<path d="M22 2l-2.200 7.400-5.200-5.200z"/><path d="M17 7 3 21" class="l"/><path d="M15.300 5.800l2.900 2.900-2.300 3.100-3.700-3.700z" class="hl"/><path d="M13.500 9.200c-2.400-.200-3.700.900-4.300 2.900M14.800 10.500c.200 2.400-.900 3.700-2.900 4.300" class="t"/>',
  delme: '<path d="M23 12l-7.500 3.400L17 12l-1.500-3.400z"/><path d="M1.500 12H17" class="l"/><path d="M4 7.500h7M2.500 16.500h8" class="t"/><path d="M12.500 5.500c3 1.500 4.500 3.700 4.500 6.500s-1.500 5-4.500 6.500" class="t"/>',
  cark: '<path d="M12 12 21.500 4.500M12 12 2.500 19.500" class="l"/><path d="M22.500 2.500l-1.200 4.800-3-3.700zM1.500 21.500l1.200-4.800 3 3.700z"/><path d="M4.500 10A8 8 0 0 1 14 4.300M19.500 14A8 8 0 0 1 10 19.700" class="l"/><circle cx="12" cy="12" r="2" class="h"/>'
});
/** varlığın hareket takımı ve becerileri: elindeki silaha bakar */
const takm = e => e.p.c === 'alp' && e.p.w?.t === 'mizrak' ? 'mizrak' : e.p.c, becl = (c = G.S.cls, mz = c === 'alp' && G.S?.cls === 'alp' && Mizrak.on) => mz && c === 'alp' ? MZSK : CLS[c].sk;

const Mizrak = {
  gC: new Map(), sC: {},
  get on() { const S = G.S; return !!(S && S.cls === 'alp' && S.mz === 1 && this.acik()); },
  acik() { const S = G.S; return S?.cls === 'alp' && S.sv >= MZSV; },
  /** oyuncunun düz vuruş menzili */
  menzil() { return this.on ? 4.3 : CLS[G.S.cls].rng; },
  gec(v = !this.on) {
    const S = G.S, p = G.pl; if (S.cls !== 'alp') return; if (!this.acik()) { UI.toast('Mızrak ' + MZSV + '. seviyede açılır'); return; } if (!p.alive || p.act_ || G.now - (this.t ?? -9) < .8) return; if (p.body.act && /^a\d|spin|delme|cast|roar/.test(p.body.act)) p.body.stop();
    this.t = G.now; S.mz = v ? 1 : 0; S.mzg = 1; p.cd = Math.max(p.cd, .45); p.cb = -1; G.look(); p.body.wT = 2.2; Snd.fx('swing', 1.2); Snd.fx('crit', .25); Fx.ring(p.pos, 2.4, v ? '#ffd27a' : CCOL.alp, .4); Fx.burst(V3(p.pos.x, p.pos.y + 1.1, p.pos.z), 14, v ? '#ffe2a0' : '#ffb08a', { v: 3.4, s: .28 }); UI.toast(v ? 'Mızrak elinde: uzun ve geniş vurur' : 'Kılıç elinde: hızlı ve yakından vurur'); UI.dirty = 1; UI.full(); G.save(1); if (UI.cur) UI.redraw();
  },

  /* ---------- model ---------- */
  /** kılıç namlusunu keser, doğrultur ve sapın ucuna taşır */
  uc(t) {
    const E = this.gC.get(t); if (E) return E; const s = t.s, P = t.lods[0].attributes.position, n = P.count, Y0 = .085, N = 40, D = Array.from({ length: N }, () => [9, -9]), y1 = 1.02; let ym = 0; const px = i => P.getX(i) * s, py = i => P.getY(i) * s, pz = i => P.getZ(i) * s;
    for (let i = 0; i < n; i++) ym = Math.max(ym, py(i)); const dl = y => clamp(Math.floor((y - Y0) / (ym - Y0) * N), 0, N - 1); for (let i = 0; i < n; i++) { const y = py(i); if (y < Y0) continue; const d = D[dl(y)]; d[0] = Math.min(d[0], pz(i)); d[1] = Math.max(d[1], pz(i)); }
    for (let i = 1; i < N; i++) if (D[i][0] > 5) D[i] = D[i - 1].slice(); const c0 = D.map(d => (d[0] + d[1]) / 2), C = c0.map((_, i) => { let a = 0, w = 0; for (let j = -4; j <= 4; j++) { const q = c0[clamp(i + j, 0, N - 1)]; a += q; w++; } return a / w; });
    const A = new Float32Array(n * 3), kc = y => { const u = clamp((y - Y0) / (ym - Y0) * N - .5, 0, N - 1), i = Math.floor(u); return lerp(C[i], C[Math.min(N - 1, i + 1)], u - i); };
    for (let i = 0; i < n; i++) { const y = py(i), b = sstep(Y0, Y0 + .12, y); A[i * 3] = px(i) * .92 / s; A[i * 3 + 1] = (y1 + (y - Y0) * .60) / s; A[i * 3 + 2] = (pz(i) - kc(Math.max(y, Y0)) * .82 * b) * lerp(.62, .86, b) / s; }
    const at = new THREE.BufferAttribute(A, 3), L = t.lods.map(g => { const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, k === 'position' ? at : g.attributes[k]); const I = g.index.array, o = []; for (let i = 0; i < I.length; i += 3) if (py(I[i]) >= Y0 && py(I[i + 1]) >= Y0 && py(I[i + 2]) >= Y0) o.push(I[i], I[i + 1], I[i + 2]); q.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(o) : new Uint16Array(o), 1)); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.3 / s, 0), .6 / s); q.boundingBox = new THREE.Box3(new THREE.Vector3(-.1 / s, y1 / s, -.2 / s), new THREE.Vector3(.1 / s, (y1 + (ym - Y0) * .6) / s, .2 / s)); return q; });
    this.gC.set(t, L); return L;
  },
  /** sap: ahşap ya da maden gövde, deri sargı, boyunda at kılından tuğ */
  sapG(g) {
    const x = g.sk && susOf('silah', g.sk), k = g.sk || 'k' + WKAD(g), E = this.sC[k]; if (E) return E; const b = new GB(), T = [['#5a3b26', '#7a5434', '#a8a49a', '#6a2a22', '#2a1c14'], ['#3c2f2a', '#5a463a', '#b8c4cc', '#1f5a78', '#241a16'], ['#1f3a3c', '#2c5a58', '#c8ccd0', '#1f8a80', '#16201f'], ['#5a1a16', '#8a2a20', '#e0a63c', '#c22a1c', '#2a1410'], ['#20304a', '#34507a', '#f0d890', '#e8eef8', '#18202e'], ['#4a0c0c', '#8a1414', '#ffcf6a', '#ff5a2a', '#200a0a']][x ? 3 : WKAD(g)], [w1, w2, md, tg, dr] = x ? [x.g[0], x.g[0], x.g[2], x.c[0], '#1c1614'] : T, el = x ? .3 : 0;
    b.add(cyl(.9, 1.06, 10, true), { p: [0, .18, 0], s: [.0165, 1.70, .0165], c: w1, c2: w2, ao: .25, j: .12 });
    for (const [a, z] of [[-.14, .16], [.34, .58]]) { b.add(cyl(1, 1, 10, true), { p: [0, (a + z) / 2, 0], s: [.0195, z - a, .0195], c: dr, ao: .2 }); for (let i = 0; i < 7; i++) b.add(torus(.18, 10), { p: [0, lerp(a, z, (i + .5) / 7), 0], r: [PI / 2 + .22, 0, 0], s: [.0195, .0195, .024], c: dr, c2: '#6a4a34', ao: .2 }); for (const y of [a, z]) b.add(torus(.26, 12), { p: [0, y, 0], r: [PI / 2, 0, 0], s: .0205, c: md, c2: '#fff4d8', ao: .1 }); }
    b.add(cyl(.72, 1, 10), { p: [0, .975, 0], s: [.027, .13, .027], c: md, c2: '#fff4d8', ao: .15 }); b.add(torus(.3, 12), { p: [0, .915, 0], r: [PI / 2, 0, 0], s: .028, c: md, ao: .1 }); b.add(sph(10, 7), { p: [0, 1.035, 0], s: [.024, .03, .024], c: md, c2: '#fff4d8' });
    b.add(cone(8), { p: [0, -.745, 0], r: [PI, 0, 0], s: [.022, .13, .022], c: md, c2: '#fff4d8', ao: .2 }); b.add(torus(.3, 12), { p: [0, -.675, 0], r: [PI / 2, 0, 0], s: .022, c: md, ao: .1 });
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, u = .17 + .05 * ((i * 7) % 5) / 4, q = .30 + .12 * (i % 3) / 2; b.add(cone(5), { p: [Math.sin(a) * (.022 + u * q * .5), .905 - u * .5 * Math.cos(q), Math.cos(a) * (.022 + u * q * .5)], r: [PI - q * Math.cos(a), 0, q * Math.sin(a)], s: [.011, u, .011], c: tg, c2: tg, e: el, ao: .5, j: .3 }); }
    return this.sC[k] = b.build();
  },
  get sM() { return this._sm ||= propMat({ glow: 1.2 }); },
  sap(w, L) { const m = new THREE.Mesh(this.sapG(w.g), this.sM); m.castShadow = true; m.scale.setScalar(L); w.root.add(m); w.sap = m; },

  /* ---------- beceriler ---------- */
  /** atılış: çizgi boyunca herkese bir kez */
  del(e, a, C, K, hit, later) {
    e.play('delme', .85); Snd.fx('roll', .6); later(.15, () => { Snd.fx('swing', 1.6); Snd.fx('crit', .5); const s = new Set(); for (let i = 0; i < 6; i++) later(.02 + i * .05, () => { const P = e.pos, dx = Math.sin(e.ry), dz = Math.cos(e.ry); hit(P.x + dx * 2.2, P.z + dz * 2.2, K.r, K.k, { once: s, up: 4.6, kb: .7, fin: 1 }); if (e.far) return; const q = V3(P.x + dx * 2.3, P.y + 1.15, P.z + dz * 2.3); Fx.cut(q, i % 2 ? '#ffe6b0' : C, 1.5 - i * .1, 0); Fx.burst(V3(P.x, P.y + .3, P.z), 5, '#c8b08a', { v: 3, solid: 1, a: .4, k: .6, s: .6, flat: 1 }); }); Fx.shakeAt(e.pos, .3); });
  },
  cark(e, C, K, hit, later) {
    e.play('spin', .92); Snd.fx('swing', 1.2); for (let k = 0; k < 4; k++) later(.10 + k * .22, () => { const P = e.pos, son = k === 3; Fx.slash(P, rnd() * 6, K.r, k % 2 ? '#ffe6b0' : C, 0, .7 + k * .15, 1); if (son) { Fx.ring(P, K.r + .6, C, .5); Fx.shakeAt(P, .45); Snd.fx('boom', .35); } else if (!e.far) for (let i = 0; i < 14; i++) { const u = rnd() * TAU, r = K.r * (.7 + rnd() * .3); Fx.p(P.x + Math.cos(u) * r, P.y + .5 + rnd(), P.z + Math.sin(u) * r, -Math.cos(u) * r * 2.2, .2, -Math.sin(u) * r * 2.2, .4, .5, _cA.set(k % 2 ? '#ffe6b0' : C), { d: 1 }); } Snd.fx('swing', 1.3); hit(P.x, P.z, K.r, K.k * (son ? .4 : .2), son ? { up: 6, kb: 1.5, fin: 1 } : { kb: -.75 }); });
  },

  /** savaş düğmelerinin yanındaki silah değiştirme düğmesi */
dugme() { let b = $('#slh'); const a = this.acik(); if (!b) { if (!a) return; b = document.createElement('button'); b.id = 'slh'; b.className = 'ut'; Tus.giydir(b, ''); b.insertAdjacentHTML('beforeend', `<img alt=""><i class="dn">${ic('degis')}</i><kbd>5</kbd>`); b.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); Tus.bas(b); this.gec(); }); b.addEventListener('keydown', v => { if (v.key === 'Enter') this.gec(); }); $('#act').append(b); } b.hidden = !a; b.setAttribute('aria-label', this.on ? 'Kılıca geç' : 'Mızrağa geç'); },

  /* ---------- sayfa ---------- */
  secim() {
    const S = G.S; if (S.cls !== 'alp') return ''; const a = this.acik(), o = this.on, B = (v, i, ad, s) => `<button data-a="mzsec" data-v="${v}" class="${o === !!v ? 'sel' : ''}" aria-pressed="${o === !!v}" ${a || !v ? '' : 'disabled'}>${ic(i)}<b>${ad}</b><small>${s}</small></button>`;
    return `<div class="mzs">${B(0, 'kilic', 'Kılıç', 'Hızlı, yakın')}${B(1, 'mizrak', 'Mızrak', a ? 'Uzun, geniş, ağır' : MZSV + '. seviyede açılır')}</div>`;
  }
};
Object.assign(ACT, { mzsec(v) { if (!!+v !== Mizrak.on) Mizrak.gec(!!+v); } });
BOYN.mizrak = ['delme', 'spin', 'roar', 'roar'];
/* 40. seviyeye gelen (ya da güncelleyip zaten geçmiş olan) Alp'e bir kez haber verilir, düğme ilk dokunuşa dek parlar */
{
  let t = 2; const st = G.step; G.step = function (dt) {
    const r = st.call(this, dt); if ((t -= dt) > 0 || !this.started) return r; t = 1; const S = this.S; if (S.cls !== 'alp' || !Mizrak.acik()) return r; const b = $('#slh'); if (!b) UI.full(); $('#slh')?.classList.toggle('yeni', S.mzg === 2);
    if (!S.mzg && S.srm === SURUM && S.q > 1 && !UI.busy() && !Cine.on && !Kapi.on && !Arena.on && !Zindan.on && !Kule.on && !OTG.on && !(this.combat > 0) && this.pl.alive) { S.mzg = 2; UI.banner('Mızrağın hazır', 'Küçük silah düğmesiyle kılıç ile mızrak arasında geç'); Snd.fx('win'); Fx.ring(this.pl.pos, 3, '#ffd27a', .7); this.save(1); $('#slh')?.classList.add('yeni'); } return r;
  };
}
