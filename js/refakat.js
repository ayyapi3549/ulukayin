'use strict';
/* ==================== YOL ARKADAŞI: zindana tek inene katılan gezgin ==================== */
/* Yapay zekâdır, adının altında ve sayfada "gezgin" yazar. Gerçek bir dost gelince yerini ona bırakır; +%25 dost ödülü yalnız gerçek dostladır. */
const REFO = { alp: 'kam', yayci: 'alp', kam: 'alp', boru: 'kam' }, REFR = {
  alp: { ad: [_t('yej15oj', 'Baybars'), _t('q0qdvyl', 'Alparslan')], b: 0, g: .75, cek: 9, s: _t('ueq7pw9', 'Düşmanı üstüne çeker') }, yayci: { ad: [_t('3yez923', 'Gökçe'), _t('y5q5nqp', 'Selcen')], b: 1, g: 1.05, cek: 0, s: _t('tl9871p', 'Uzaktan sürekli vurur') },
  kam: { ad: [_t('f0kod17', 'Burla'), _t('fmjf5tn', 'Umay')], b: 1, g: .6, cek: -4, s: _t('zugo5at', 'Seni iyileştirir') }, boru: { ad: [_t('e26wpqn', 'Teoman'), _t('j2cs0kw', 'Kürşad')], b: 0, g: 1.3, cek: 2, s: _t('c5m8uka', 'En sert vuran') }
};
class Gezgin extends Hero {
  constructor(p, i) { super(p, G.scene); this.no = i; this.rol = REFR[p.c]; this.cek = this.rol.cek; this.h = 2; this.r = .5; this.hp = 1; this.cd = 1 + i * .5; this.sk = [3 + i, 7, 5, 16 + i * 4]; this.tus = 0; this.yan = i ? -1 : 1; this.kv = V3(); this.sif = 6; }
  /** sn: kaç saniyelik emek; yaratığın canına oranlanır, oyuncunun kendi vuruşunun %40'ı kadardır */
  ver(m, sn) { if (!m?.alive || !Zindan.R || Zindan.R.son) return; sn *= this.rol.g; if (m === Zindan.R.boss) { if (m.t < 1.5) return; const x = sn * .0036 * (m.kor > 0 ? .2 : 1) * (Zindan.R.B.oz === 'akin' ? 1 / (Zindan.R.B.can * 2.2) : 1); m.mineF += x; m.gezF = (m.gezF || 0) + x; (m.gzsn ||= {})[this.name] = this.p.c; (m.gzpy ||= {})[this.name] = ((m.gzpy || {})[this.name] || 0) + x; m.b.flash(.3, '#ffd8b0'); } else { m.pay += sn * (m.el ? .036 : .12); m.b.flash(.6, '#ffd8c0'); m.oran(); } }
  dm(sn) { const v = new Set(), f = (x, z, r) => { for (const m of Ref.dus()) if (!v.has(m) && dist2(x, z, m.pos.x, m.pos.z) < r + m.r) { v.add(m); this.ver(m, sn); } }; f.chain = (s, tg) => { let a = s, n = 0; for (const m of Ref.dus()) if (n < 3 && dist2(m.pos.x, m.pos.z, this.pos.x, this.pos.z) < 16) { const b = V3(m.pos.x, m.pos.y + m.h * .5, m.pos.z); Fx.bolt(a, b, CCOL.kam); Fx.burst(b, 10, CCOL.kam, { v: 4 }); this.ver(m, sn * .8); a = b; n++; } }; return f; }
  sec() { const p = G.pl, R = Zindan.R, b = R.boss; if (b?.alive) return b.t > 1.5 ? b : null; const D = Ref.dus(); if (!D.length) return null; if (p.target?.alive && p.eng && D.includes(p.target) && this.p.c !== 'alp') return p.target; const o = this.p.c === 'alp' ? p.pos : this.pos; let t = null, bd = 1e9; for (const m of D) { const d = dist2(m.pos.x, m.pos.z, o.x, o.z) - (this.p.c === 'alp' && m.foe === p ? 6 : 0); if (d < bd) { bd = d; t = m; } } return t; }
  de(t) { this.say = { t, e: G.now + 4 }; }
  update(dt) {
    const P = this.pos, p = G.pl, R = Zindan.R, C = CLS[this.p.c], c = this.p.c; for (let i = 0; i < 4; i++) this.sk[i] -= dt; this.cd -= dt; this.sif -= dt; if (this.shT > 0 && (this.shT -= dt) <= 0) this.shield(0); if (this.wfT > 0 && (this.wfT -= dt) <= 0) this.setWolf(0); P.x += this.kv.x * dt; P.z += this.kv.z * dt; this.kv.multiplyScalar(Math.exp(-6 * dt));
    if (dist2(P.x, P.z, p.pos.x, p.pos.z) > 34) { const a = p.ry + PI + .6 * this.yan; P.set(p.pos.x + Math.sin(a) * 2.4, 0, p.pos.z + Math.cos(a) * 2.4); Fx.pillar(V3(P.x, walkH(P.x, P.z), P.z), .9, 8, CCOL[c], .8); }
    let sp = 0, tx = P.x, tz = P.z, sv = 0;
    if (this.tus > 0) { this.tus -= dt; if (this.tus <= 0) { this.alive = true; this.hp = .6; this.body.stop(); Fx.pillar(P, 1.2, 9, '#fff0c0', 1); this.de(_t('hquelkz', 'Kalktım, sürdür.')); } }
    else {
      const t = this.sec(); sv = t ? 1 : 0;
      if (t) {
        const dx = t.pos.x - P.x, dz = t.pos.z - P.z, d = Math.hypot(dx, dz) || .01, uz = C.rng > 5 && !this.wolf, m = d - t.r, rg = uz ? Math.min(C.rng * .8, 9) : 1.7; this.ry = angDamp(this.ry, Math.atan2(dx, dz), 9, dt); const bos = this.body.act && /roll|cast|spin|a4|jump/.test(this.body.act);
        /* çevresindeki düşman kadar yıpranır; Alp dayanıklıdır */
        let n = 0; for (const q of Ref.dus()) if (q.foe === this && dist2(q.pos.x, q.pos.z, P.x, P.z) < q.r + 3) n++; if (t === R.boss && m < 9) n += .9; this.hp -= n * dt * (c === 'alp' ? .009 : .019); if (this.hp <= 0) { this.hp = 0; this.alive = false; this.tus = 9; this.setWolf(0); this.shield(0); this.body.play('die', 2.2); this.de(_t('gdpui3m', 'Birazdan kalkarım…')); }
        else if (c === 'kam' && this.sif <= 0 && (p.alive && p.hp < p.max * .72 || Ref.L.some(q => q.alive && q.hp < .4))) { this.sif = 9; this.play('cast', .9); const h = p.max * .16; if (p.alive && p.hp < p.max) { p.hp = Math.min(p.max, p.hp + h); Fx.float(V3(p.pos.x, p.pos.y + 2.4, p.pos.z), '+' + Sg.kisa(Math.round(h)), '#8ff0a8', 1); Fx.pillar(p.pos, 1.1, 8, '#8ff0a8', .9); } for (const q of Ref.L) if (q.alive) q.hp = Math.min(1, q.hp + .4); Snd.fx('heal', .5); }
        else if (!bos && !this.wolf && m < (uz ? C.rng : 5)) {
          const i = [3, 1, 0].find(i => this.sk[i] <= 0 && (i !== 3 || t === R.boss || t.el || Ref.dus().length > 2)); if (c === 'alp' && this.sk[2] <= 0 && this.hp < .6) { this.sk[2] = 18; this.shT = 5; this.shield(1); this.hp = Math.min(1, this.hp + .15); }
          else if (i !== undefined) { this.sk[i] = [8, 11, 0, 30][i]; this.cd = 1; if (c === 'boru' && i === 3) { this.setWolf(1); this.wfT = 9; } skillFx(this, i, t.pos.clone(), t, this.dm(i === 3 ? 4.5 : 2.2)); }
        }
        if (this.alive && m > rg) { tx = t.pos.x; tz = t.pos.z; sp = 6; } else if (this.alive && uz && m < 3.5) { tx = P.x - dx / d * 4 + dz / d * this.yan * 3; tz = P.z - dz / d * 4 - dx / d * this.yan * 3; sp = 4.4; }
        if (this.alive && this.cd <= 0 && m < (uz ? C.rng : 2.6) && !bos) { const w = this.wolf ? 1.5 : 1; this.cd = Math.max(.35, G.atkFx(this, t, () => this.ver(t, C.cd * 1.15 * w)) * 1.15); }
      } else { const a = p.ry + PI + .75 * this.yan, x = p.pos.x + Math.sin(a) * 2.6, z = p.pos.z + Math.cos(a) * 2.6, d = dist2(x, z, P.x, P.z); if (d > (this.yur ? .5 : 1.8)) { this.yur = 1; tx = x; tz = z; sp = clamp(d * 2.2, 2.5, 8); } else this.yur = 0; this.hp = Math.min(1, this.hp + dt * .08); if (this.wolf && !(this.wfT > 0)) this.setWolf(0); }
      if (sp) { const d = dist2(P.x, P.z, tx, tz) || .01, k = Math.min(1, sp * dt / d); P.x += (tx - P.x) * k; P.z += (tz - P.z) * k; if (!t) this.ry = angDamp(this.ry, Math.atan2(tx - P.x, tz - P.z), 8, dt); }
      for (const q of [p, ...Ref.L]) if (q !== this) { const x = P.x - q.pos.x, z = P.z - q.pos.z, d = Math.hypot(x, z); if (d < 1.1 && d > .01) { P.x += x / d * (1.1 - d) * .5; P.z += z / d * (1.1 - d) * .5; } }
    }
    ZIN.kis(P, R.kapi, .5); P.y = damp(P.y || walkH(P.x, P.z), walkH(P.x, P.z), 16, dt); this.mv = damp(this.mv, sp / 5.6, 9, dt); this.hpf = this.hp; this.draw(dt, { fight: !!sv });
  }
}

const Ref = {
  L: [], R: null,
  /** seçim: '' yalnız iner; boş bırakılmışsa sınıfını tamamlayan gelir */
  get d() { const S = G.S; let d = S.ref; if (!d || typeof d !== 'object') d = S.ref = { c: REFO[S.cls], i: 0 }; if (d.c && !REFR[d.c]) d.c = REFO[S.cls]; return d; },
  dus() { const R = Zindan.R; if (!R) return []; if (this.dT === G.now && this.dL) return this.dL.filter(m => m.alive); this.dT = G.now; this.dL = R.ML.filter(m => m.alive); if (R.boss?.alive) this.dL.push(R.boss); return this.dL; },
  ucret() { return 90 + G.S.lvl * 18; },
  p(c, i) { const S = G.S, r = mulberry(hashStr(c + i + (S.kim || ''))), t = clamp(Math.floor(S.lvl / 11), 0, 4), R = REFR[c], n = R.ad.find(n => n !== S.name && !(i && n === this.L[0]?.name)) || R.ad[1]; return cleanP({ n, c, b: R.b, d: r() * 6 | 0, k: r() * 4 | 0, h: r() * 5 | 0, t, lv: S.lvl, w: wGenome(c, t, r() * 9 | 0) }); },
  ikinci(c) { return ['alp', 'yayci', 'boru', 'kam'].find(k => k !== c && k !== G.S.cls) || 'yayci'; },
  /** zindan açılınca bir kez */
  kur() {
    const d = this.d, L = [], ak = Zindan.R.B.oz === 'akin'; if (!d.c && !ak || Zindan.esler().length) return; if (ak) L.push(...['kam', 'alp', 'yayci', 'boru'].filter(k => k !== G.S.cls)); else L.push(d.c); if (d.i && !ak) { const u = this.ucret(); if (G.S.au >= u) { G.S.au -= u; UI.dirty = 1; L.push(this.ikinci(d.c)); UI.toast(_t('0ewfeb2', 'İkinci gezgine {0} altın verdin', Sg.kisa(u))); } else UI.toast(_t('q4jjscs', 'İkinci gezgin için altının yetmedi')); }
    for (const [i, c] of L.entries()) { const g = new Gezgin(this.p(c, ak ? 0 : i), i), p = G.pl, a = p.ry + PI + .8 * (i ? i > 1 ? 0 : -1 : 1); g.pos.set(p.pos.x + Math.sin(a) * 2.4, 0, p.pos.z + Math.cos(a) * 2.4); g.pos.y = walkH(g.pos.x, g.pos.z); g.ry = p.ry; this.L.push(g); } setTimeout(() => this.L[0]?.de(pick(rnd, [_t('3597qfq', 'Arkandayım.'), _t('94tdeo8', 'Birlikte ineriz.'), _t('jwa417p', 'Sen önden yürü.')])), 1500);
  },
  sil(m) { if (!this.L.length) return; for (const g of this.L) { if (m) Fx.burst(g.pos, 24, CCOL[g.p.c], { v: 4, y: 1 }); g.dispose(); } this.L = []; if (m) UI.toast(m); },
  adim(dt) {
    const R = Zindan.R; if (!R || !ZIN.on) { if (this.L.length || this.R) { this.sil(); this.R = null; } return; } if (this.R !== R) { if (Rn.black_ || Birlik.bekliyor()) return; this.sil(); this.R = R; this.kur(); } if (this.L.length && Zindan.esler().length) this.sil(_t('sww4xqp', 'Dostun geldi, gezgin yerini ona bıraktı'));
    for (const g of this.L) g.update(dt); if (R.boss?.alive && !R.rb && this.L[0]) { R.rb = 1; this.L[0].de({ alp: _t('ckn8wkg', 'Ben önünde dururum!'), kam: _t('9lzeglo', 'Canını bana bırak.'), yayci: _t('apua2jk', 'Gözünü ayırma!'), boru: _t('2x27fib', 'Bu bizim avımız.') }[this.L[0].p.c]); }
  },
  sayfa() {
    const d = this.d, S = G.S, y = Object.keys(REFR); return `<h3>${_t('2zpt5oh', 'Yol arkadaşın')} <small class="note">${_t('4wtit0t', 'gezgin, yapay zekâ')}</small></h3><p class="note">${_t('ihlpibc', 'Tek başına inersen yanına bir gezgin gelir. Ücret istemez, ödülünden pay almaz. Bir dostun katılırsa yerini ona bırakır.')}</p>
<div class="refl">${y.map(c => { const p = this.p(c, 0); return `<button data-a="refsec" data-v="${c}" class="${d.c === c ? 'sel' : ''}" aria-pressed="${d.c === c}"><img alt="" src="${Icon.hero(p.l, p.w)}"><b>${CLS[c].ad}</b><small>${REFR[c].s}</small></button>`; }).join('')}</div>
<div class="row refr"><button class="btn sec ${d.c ? '' : 'sel'}" data-a="refsec" data-v="" aria-pressed="${!d.c}">${_t('efh663k', '{0} Yalnız inerim', ic(d.c ? 'close' in GL ? 'close' : 'kilit' : 'shield'))}</button><button class="btn sec ${d.i && d.c ? 'sel' : ''}" data-a="refiki" aria-pressed="${!!d.i}" ${d.c ? '' : 'disabled'}>${_t('1ddk08k', '{0} {1} da gelsin · {2} altın', ic('coin'), d.c ? CLS[this.ikinci(d.c)].ad : _t('lvdtdqz', 'Biri'), Sg.kisa(this.ucret()))}</button></div>`;
  }
};
{
  const a = Zindan.adim; Zindan.adim = function (dt) { const r = a.call(this, dt); Ref.adim(dt); return r; };
  const u = Zindan.uyeler; Zindan.uyeler = function () { return [...u.call(this), ...Ref.L.filter(g => g.alive)]; };
  const Z = PAN.zindan, b = Z.body; Z.body = function (U_) { return b.call(this, U_).replace('<!--dst-->', () => Ref.sayfa()); };
}
Object.assign(ACT, { refsec(v) { Ref.d.c = v; Snd.fx('ui'); UI.redraw(); G.save(1); }, refiki() { Ref.d.i = Ref.d.i ? 0 : 1; Snd.fx('ui'); UI.redraw(); G.save(1); } });
