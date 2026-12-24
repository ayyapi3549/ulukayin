'use strict';
/* ==================== BİNEK HAMLELERİ ==================== */
/* Her bineğin kendine özgü bir hareketi vardır. Binek üstündeyken yuvarlanma tuşu bu hareketi yapar.
   Hepsi uçar; ama yükseğe en çabuk Ak Sığın, uzağa Gökbörü, gökte ileri Tulpar gider. */
const BNH = [
  { k: 'kanat', ad: 'Kanat Hamlesi', ic: 'bkan', cd: 7, c: '#8ff0e0', s: 'Yerdeyken göğe fırlar, uçarken iki saniye ok gibi ileri gider.' },
  { k: 'sicra', ad: 'Ay Sıçrayışı', ic: 'bsic', cd: 5, c: '#a8c8ff', s: 'Olduğu yerden on beş metre yükselir, en sarp kayanın tepesine konar.' },
  { k: 'atla', ad: 'Uzun Atlayış', ic: 'bata', cd: 6, c: '#6ad0ff', s: 'Otuz metre ileri atlar, indiği yerdeki yaratıkları savurur. Uçarken yere dalar.' },
  { k: 'kor', ad: 'Kor Koşusu', ic: 'bkor', cd: 11, c: '#ff8a2a', s: 'Dört saniye boyunca ardında ateş bırakarak koşar.' },
  { k: 'sicra', ad: 'Tan Sıçrayışı', ic: 'bsic', cd: 5, c: '#ffd46a', s: 'Olduğu yerden on beş metre yükselir, bastığı yere tan ışığı düşer.' },
  { k: 'kanat', ad: 'Bulut Hamlesi', ic: 'bkan', cd: 7, c: '#5ab0ff', s: 'Yerdeyken göğe fırlar, uçarken iki saniye bulutların arasından ok gibi geçer.' },
  { k: 'atla', ad: 'Kar Atlayışı', ic: 'bata', cd: 6, c: '#bfe8ff', s: 'Otuz metre ileri atlar, indiği yerdeki yaratıkları savurur. Uçarken yere dalar.' },
  { k: 'kanat', ad: 'Güneş Hamlesi', ic: 'bkan', cd: 7, c: '#ffc04a', s: 'Yerdeyken göğe fırlar, uçarken iki saniye güneş gibi parlayıp ileri gider.' },
  { k: 'atla', ad: 'Yer Sarsan', ic: 'bata', cd: 6, c: '#ff8a5a', s: 'Otuz metre ileri atlar, indiği yer sarsılır ve yaratıklar savrulur.' },
  { k: 'dort', ad: 'Dörtnal', ic: 'bdort', cd: 10, c: '#ffd9a0', s: 'Beş saniye boyunca rüzgârla yarışır.' }
];
const Bnk = {
  cd: 0, hz: 0, hzT: 0, sz: null, od: null, odT: 0,
  /** şu an binilen bineğin sırası */
  i(m = Yilki.mt ?? this.od ?? (G.S.mt || 0)) { return m >= YILB ? BNH.length - 1 : BNH[m] && m < BNH.length - 1 ? m : 0; },
  get h() { return BNH[this.i()]; },
  carp() { return this.hzT > 0 ? this.hz : 1; },
  hamle() {
    const p = G.pl, H = this.h, P = p.pos; if (!p.alive || !p.ride || this.cd > 0 || Yilki.mesgul || this.sz) return false; this.cd = H.cd; const d = Input.dir(), a = d ? Math.atan2(d.x, d.z) : p.fly && p.uh !== undefined ? p.uh : p.ry, sx = Math.sin(a), cz = Math.cos(a); p.ry = a; p.adim = null;
    if (H.k === 'kanat') { if (!p.fly) { p.setRide(1, 1); p.vy = 17; } this.hz = 2.05; this.hzT = 1.9; p.uh = a; p.uw = 0; p.us = Math.max(p.us || 0, 40); this.iz(H.c, 1); Snd.fx('wing', 2.4); Snd.fx('swing', 1.2); }
    else if (H.k === 'sicra') { this.bas(P, H.c, 5); if (p.fly) { p.vy = 21; p.va = 0; } else { this.sz = { k: 'sicra', x: P.x, y: P.y, z: P.z, t: 0, i: this.i() }; p.vy = 26.2; p.gr = 0; p.air = 1; } Snd.fx('wing', 1.4); Snd.fx('lvl', .3); }
    else if (H.k === 'atla') { this.bas(P, H.c, 3.5); const t = 1.18; if (p.fly) { p.setRide(1, 0); p.vy = -12; } else p.vy = 13; this.sz = { k: 'atla', x: P.x, y: P.y, z: P.z, t: 0, i: this.i() }; p.gr = 0; p.air = 1; p.vel.set(sx * 14, 0, cz * 14); p.dash = { x: sx * 30 / t, z: cz * 30 / t, t }; Snd.fx('howl', .5); Snd.fx('swing', 1.4); }
    else { this.hz = H.k === 'kor' ? 1.7 : 1.5; this.hzT = H.k === 'kor' ? 4 : 5; this.iz(H.c, 0); Snd.fx('horse'); Snd.fx(H.k === 'kor' ? 'cast' : 'hoof', 1.2); this.bas(P, H.c, 2.6); }
    Net.ev('bh', this.i()); Titre.ver(14); return true;
  },
  /** kalkış ve iniş halkası */
  bas(P, c, r) { if (P.distanceToSquared(Rn.cam.position) > 8100) return; Fx.ring(P, r, c, .55); Fx.burst(P, 22, c, { v: 5, s: .4, flat: 1, life: .8 }); Fx.burst(P, 10, '#c8b89a', { v: 3.5, solid: 1, a: .4, k: .7, s: .8, flat: 1 }); },
  iz(c, u) { this.izc = c; this.izu = u; },
  /** sıçrayış bitti */
  indi(p) {
    const s = this.sz, H = BNH[s.i], P = p.pos; this.sz = null; p.dash = null; if (s.t < .2) return; this.bas(P, H.c, H.k === 'atla' ? 6.5 : 4); Snd.fx('boom', .4); Fx.shake = Math.max(Fx.shake, .22);
    if (H.k === 'atla') for (const f of G.mobs) if (f.alive && !f.peer) { const d = dist2(P.x, P.z, f.pos.x, f.pos.z); if (d < 6.5 && Math.abs(f.pos.y - P.y) < 5) { const k = (7.5 - d) / Math.max(.4, d), x = f.pos.x + (f.pos.x - P.x) * k * .6, z = f.pos.z + (f.pos.z - P.z) * k * .6; f.pos.x = x; f.pos.z = z; f.slow = Math.max(f.slow || 0, 3); f.b?.play?.('knock', .7); } }
    if (s.i === 4) Fx.pillar(P, 2.2, 8, '#ffd46a', .9); Gizli.indi(s, P);
  },
  /** ödünç binek: gizli yerlerdeki ruhlar üç dakikalığına taşır */
  odunc(i, sn = 180) { const p = G.pl; if (!p.alive) return; this.od = i; this.odT = sn; Mdl.load(mMod(MOUNTS[i].k)); G.look(); if (p.ride) p.setRide(0); p.setRide(1, 0); p.vy = 0; this.cd = 0; UI.dirty = 1; Snd.fx('horse'); UI.toast(MOUNTS[i].ad + ' ruhu ' + Math.round(sn / 60) + ' dakikalığına seninle', 'good'); },
  birak() { if (this.od === null) return; this.od = null; this.odT = 0; const p = G.pl; if (p.ride) { const f = p.fly; p.setRide(0); if (f) p.air = 1; } G.look(); UI.dirty = 1; UI.toast('Binek ruhu yerine döndü'); },
  adim(dt) {
    const p = G.pl; this.cd = Math.max(0, this.cd - dt); if (this.od !== null && ((this.odT -= dt) <= 0 || !p.alive)) this.birak(); if (!p.ride) { this.hzT = 0; if (this.sz) { this.sz = null; p.dash = null; } }
    if (this.hzT > 0) { this.hzT -= dt; if (p.mv > .3) { const P = p.pos, c = _cA.set(this.izc), n = this.izu ? 3 : 2; for (let k = 0; k < n; k++) { const o = (rnd() - .5) * (this.izu ? 3.4 : 1.1); Fx.p(P.x + Math.cos(p.ry) * o - Math.sin(p.ry) * 1.2, P.y + (this.izu ? 1.6 + rnd() : .2 + rnd() * .5), P.z - Math.sin(p.ry) * o - Math.cos(p.ry) * 1.2, (rnd() - .5) * 1.5, this.izu ? 0 : 1.4 + rnd() * 2, (rnd() - .5) * 1.5, .5 + rnd() * .4, this.izu ? .55 : .75, c, { d: .6 }); } } }
    const s = this.sz; if (s) { s.t += dt; if (rnd() < .7) Fx.p(p.pos.x + (rnd() - .5), p.pos.y + .4, p.pos.z + (rnd() - .5), 0, -1, 0, .6, .5, _cA.set(BNH[s.i].c), { d: .5 }); if (p.fly) this.sz = null; else if (p.gr && s.t > .12) this.indi(p); else if (s.t > 7) this.sz = null; }
    /* yuvarlanma tuşu binek üstünde bineğin hareketine döner */
    const b = $('#rol'), k = p.ride ? this.h.ic : 'roll'; if (this.bk !== k) { this.bk = k; Tus.res(b, k); b.classList.toggle('bnk', !!p.ride); b.setAttribute('aria-label', p.ride ? this.h.ad : 'Yuvarlan'); document.body.classList.toggle('binde', !!p.ride); if (p.ride && !G.S.bnh) { G.S.bnh = 1; UI.toast('Yuvarlanma tuşu artık ' + MOUNTS[Math.min(MOUNTS.length - 1, this.od ?? (G.S.mt || 0))].ad.replace(' yılkı', '') + ' için: ' + this.h.ad, 'good'); } }
  }
};
{
  const r = Player.prototype.roll; Player.prototype.roll = function () { if (this.ride) { Bnk.hamle(); return; } return r.call(this); };
  const st = G.step; G.step = function (dt) { const q = st.call(this, dt); if (this.started) Bnk.adim(dt); return q; };
  const ne = G.netEv; G.netEv = function (q, t, a) { if (t !== 'bh') return ne.call(this, q, t, a); const o = this.others.get(q.id), H = BNH[num(a?.[0], 0, BNH.length - 1, 0) | 0]; if (!o || this.now - (o.bhT ?? -9) < 1) return; o.bhT = this.now; Bnk.bas(o.pos, H.c, 3.5); };
}
