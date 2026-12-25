'use strict';
/* ==================== ALP'İN İKİNCİ SİLAHI: MIZRAK ==================== */
/* Aynı silah iki biçimde taşınır: Börteçin namluyu uzun bir sapa geçirir. Gücü, basamağı ve kostümü ortaktır.
   Mızrak uzaktan ve geniş vurur ama ağırdır; ilk iki beceri de değişir.
   Namlu kılıç modelinden kesilip doğrultulur, sap burada kurulur; böylece on bir silah görünüşünün hepsi mızrakta da çalışır. */
const MZSV = 40, MZSK = [
  { ad: _t('pklivkn', 'Delici Atılış'), ic: 'delme', cd: 6, mp: 15, k: 2.75, r: 2.5, d: _t('ylrijvz', 'Uzun bir çizgide ileri atılır, önündeki herkesi delip geçer.') },
  { ad: _t('u95ef1z', 'Kargı Çarkı'), ic: 'cark', cd: 9, mp: 24, k: 3, r: 6.2, d: _t('4n78lxb', 'Mızrak iki tur döner: önce çevredekileri kendine çeker, sonra hepsini savurur.') },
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

/* Öteki sınıfların ikinci silahı: Yaycı arbalet, Kam davul, Börü çift balta. Gücü ve becerileri aynıdır, yalnız elde duruşu ve görünüşü değişir. */
const IKA = { alp: ['kilic', _t('nlgenun', 'Kılıç'), _t('x773pgx', 'Hızlı, yakın'), 'mizrak', _t('a7z4n19', 'Mızrak'), _t('0jy2ym0', 'Uzun, geniş, ağır'), _t('tf02zlj', 'Mızrak elinde: uzun ve geniş vurur'), _t('ahv18d6', 'Kılıç elinde: hızlı ve yakından vurur')], yayci: ['yay', _t('ulnfmha', 'Yay'), _t('zxpwy4e', 'Alıştığın silah'), 'arbalet', _t('7bh4sji', 'Arbalet'), _t('npu02f8', 'Gücü yayla aynı'), _t('fargpyd', 'Arbalet elinde'), _t('2xtn3r9', 'Yay elinde')], kam: ['asa', _t('cf6lgng', 'Asa'), _t('zxpwy4e', 'Alıştığın silah'), 'davul', _t('azfqxd1', 'Davul'), _t('r0q519r', 'Gücü asayla aynı'), _t('nuqsq5m', 'Davul elinde'), _t('25xox4v', 'Asa elinde')], boru: ['pence', _t('l7gyarg', 'Hançer'), _t('zxpwy4e', 'Alıştığın silah'), 'balta', _t('98zwfzh', 'Çift Balta'), _t('8565ahm', 'Gücü hançerle aynı'), _t('cwjcj6h', 'Baltalar elinde'), _t('ecxsulc', 'Hançerler elinde')] };
Object.assign(GL, {
  arbalet: '<path d="M12 2v18" class="l" stroke-width="2.600"/><path d="M2.500 10.500C5 5 8.500 3.800 12 3.800s7 1.200 9.500 6.700" class="l" stroke-width="2.200"/><path d="M2.500 10.500 12 13.500l9.500-3" class="t"/><path d="M12 .800l2.400 4h-4.800z"/><path d="M9.500 19.500h5v3h-5z"/>',
  davul: '<ellipse cx="12" cy="7.500" rx="9" ry="4.200"/><path d="M3 7.500v8.500c0 2.300 4 4.200 9 4.200s9-1.900 9-4.200V7.500" class="l" stroke-width="2"/><path d="M3.500 10l4.500 9M20.500 10 16 19M8 11.500l4 8.500 4-8.500" class="t"/><path d="M20.500 1.500 13 7" class="l" stroke-width="2"/>',
  balta: '<path d="M7 22 15.500 4" class="l" stroke-width="2.400"/><path d="M14 2.500c3.500-.800 7 1.200 8.300 4.700-2.300 1-3.800 2.900-4.300 5.300-1.200-2.500-3.300-4-6.500-4.500z"/><path d="M13.200 5.200 9 3.500l-1 4 3.700.800z" class="t"/>'
});
if (!GL.pence) GL.pence = '<path d="M20.500 2.500 9 14l-2-2z"/><path d="M4.500 11.500l8 8M8.500 15.500 3 21" class="l" stroke-width="2.400"/>';
if (!GL.yay) GL.yay = '<path d="M6 2c9 2 13 8 13 10s-4 8-13 10" class="l" stroke-width="2.600"/><path d="M6 2v20M2 12h17" class="t"/><path d="M23 12l-5 3v-6z"/>';
if (!GL.asa) GL.asa = '<path d="M4 22 14.500 9.500" class="l" stroke-width="2.600"/><circle cx="17" cy="6.500" r="4"/><path d="M11.500 6.500a5.500 5.500 0 0 1 5.500-5.500M22.500 6.500a5.500 5.500 0 0 1-5.500 5.500" class="l"/>';
const Mizrak = {
  /** ikinci silah elde mi (bütün sınıflar) */
  get iks() { const S = G.S; return !!(S && S.mz === 1 && this.acik()); },
  get on() { const S = G.S; return !!(S && S.cls === 'alp' && S.mz === 1 && this.acik()); },
  acik() { const S = G.S; return !!S && S.sv >= MZSV; },
  /** oyuncunun düz vuruş menzili */
  menzil() { return this.on ? 4.3 : CLS[G.S.cls].rng; },
  gec(v = !this.iks) {
    const S = G.S, p = G.pl; const A = IKA[S.cls]; if (!this.acik()) { UI.toast(_t('jxwxuq0', '{0} {1}. seviyede açılır', A[4], MZSV)); return; } if (!p.alive || p.act_ || G.now - (this.t ?? -9) < .8) return; if (p.body.act && /^a\d|spin|delme|cast|roar/.test(p.body.act)) p.body.stop();
    this.t = G.now; S.mz = v ? 1 : 0; S.mzg = 1; p.cd = Math.max(p.cd, .45); p.cb = -1; G.look(); p.body.wT = 2.2; Snd.fx('swing', 1.2); Snd.fx('crit', .25); Fx.ring(p.pos, 2.4, v ? '#ffd27a' : CCOL[S.cls], .4); Fx.burst(V3(p.pos.x, p.pos.y + 1.1, p.pos.z), 14, v ? '#ffe2a0' : '#ffb08a', { v: 3.4, s: .28 }); UI.toast(A[v ? 6 : 7]); UI.dirty = 1; UI.full(); G.save(1); if (UI.cur) UI.redraw();
  },

  /* ---------- beceriler ---------- */
  /** atılış: çizgi boyunca herkese bir kez */
  del(e, a, C, K, hit, later) {
    e.play('delme', .85); Snd.fx('roll', .6); later(.15, () => { Snd.fx('swing', 1.6); Snd.fx('crit', .5); const s = new Set(); for (let i = 0; i < 6; i++) later(.02 + i * .05, () => { const P = e.pos, dx = Math.sin(e.ry), dz = Math.cos(e.ry); hit(P.x + dx * 2.2, P.z + dz * 2.2, K.r, K.k, { once: s, up: 4.6, kb: .7, fin: 1 }); if (e.far) return; const q = V3(P.x + dx * 2.3, P.y + 1.15, P.z + dz * 2.3); Fx.cut(q, i % 2 ? '#ffe6b0' : C, 1.5 - i * .1, 0); Fx.burst(V3(P.x, P.y + .3, P.z), 5, '#c8b08a', { v: 3, solid: 1, a: .4, k: .6, s: .6, flat: 1 }); }); Fx.shakeAt(e.pos, .3); });
  },
  cark(e, C, K, hit, later) {
    e.play('spin', .92); Snd.fx('swing', 1.2); for (let k = 0; k < 4; k++) later(.10 + k * .22, () => { const P = e.pos, son = k === 3; Fx.slash(P, rnd() * 6, K.r, k % 2 ? '#ffe6b0' : C, 0, .7 + k * .15, 1); if (son) { Fx.ring(P, K.r + .6, C, .5); Fx.shakeAt(P, .45); Snd.fx('boom', .35); } else if (!e.far) for (let i = 0; i < 14; i++) { const u = rnd() * TAU, r = K.r * (.7 + rnd() * .3); Fx.p(P.x + Math.cos(u) * r, P.y + .5 + rnd(), P.z + Math.sin(u) * r, -Math.cos(u) * r * 2.2, .2, -Math.sin(u) * r * 2.2, .4, .5, _cA.set(k % 2 ? '#ffe6b0' : C), { d: 1 }); } Snd.fx('swing', 1.3); hit(P.x, P.z, K.r, K.k * (son ? .4 : .2), son ? { up: 6, kb: 1.5, fin: 1 } : { kb: -.75 }); });
  },

  /** savaş düğmelerinin yanındaki silah değiştirme düğmesi */
dugme() { let b = $('#slh'); const a = this.acik(); if (!b) { if (!a) return; b = document.createElement('button'); b.id = 'slh'; b.className = 'ut'; Tus.giydir(b, ''); b.insertAdjacentHTML('beforeend', `<img alt=""><i class="dn">${ic('degis')}</i><kbd>5</kbd>`); b.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); Tus.bas(b); this.gec(); }); b.addEventListener('keydown', v => { if (v.key === 'Enter') this.gec(); }); $('#act').append(b); } b.hidden = !a; b.setAttribute('aria-label', _t('a8srfjn', '{0}: silah değiştir', IKA[G.S.cls][this.iks ? 1 : 4])); },

  /* ---------- sayfa ---------- */
  secim() {
    const S = G.S, A = IKA[S.cls], a = this.acik(), o = this.iks, B = (v, i, ad, s) => `<button data-a="mzsec" data-v="${v}" class="${o === !!v ? 'sel' : ''}" aria-pressed="${o === !!v}" ${a || !v ? '' : 'disabled'}>${ic(i)}<b>${ad}</b><small>${s}</small></button>`;
    return `<div class="mzs">${B(0, A[0], A[1], A[2])}${B(1, A[3], A[4], a ? A[5] : _t('min07ur', '{0}. seviyede açılır', MZSV))}</div>`;
  }
};
Object.assign(ACT, { mzsec(v) { if (!!+v !== Mizrak.iks) Mizrak.gec(!!+v); } });
BOYN.mizrak = ['delme', 'spin', 'roar', 'roar'];
/* 40. seviyeye gelen (ya da güncelleyip zaten geçmiş olan) kahramana bir kez haber verilir, düğme ilk dokunuşa dek parlar */
{
  let t = 2; const st = G.step; G.step = function (dt) {
    const r = st.call(this, dt); if ((t -= dt) > 0 || !this.started) return r; t = 1; const S = this.S; if (!Mizrak.acik()) return r; const b = $('#slh'); if (!b) UI.full(); $('#slh')?.classList.toggle('yeni', S.mzg === 2);
    if (!S.mzg && S.srm === SURUM && S.q > 1 && !UI.busy() && !Cine.on && !Kapi.on && !Arena.on && !Zindan.on && !Kule.on && !OTG.on && !(this.combat > 0) && this.pl.alive) { S.mzg = 2; UI.banner(_t('e456vmp', 'İkinci silahın hazır: {0}', IKA[S.cls][4]), _t('a568hmb', 'Küçük silah düğmesiyle iki silahın arasında geç')); Snd.fx('win'); Fx.ring(this.pl.pos, 3, '#ffd27a', .7); this.save(1); $('#slh')?.classList.add('yeni'); } return r;
  };
}
