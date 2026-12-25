'use strict';
/* ==================== OBA LİGİ ==================== */
/* Herkes sıralama satırına obasını ve haftalık puanını yazar; ligi her telefon bu satırlardan kendisi toplar. */
const LIGB = [[_t('zossotk', 'Yedi Su'), 2, 4, 320], [_t('0sd1nw3', 'Ak Kartallar'), 7, 1, 900], [_t('250faey', 'Demir Dağ'), 3, 6, 1900], [_t('odn3sl0', 'Kızıl Tuğ'), 0, 3, 3600], [_t('300esbk', 'Gökbörü Yurdu'), 4, 0, 6800]], LIGK = 5;
const LIGO = [[1, _t('bde2huf', 'Birinci'), [['tamga', 80], ['mus', 2], ['yum', 1]]], [3, _t('z4xl09g', 'İkinci ve üçüncü'), [['tamga', 55], ['toz', 12], ['mus', 1]]], [6, _t('x4cpcsw', 'İlk altı'), [['tamga', 35], ['toz', 6]]], [999, _t('msc0lk9', 'Ötekiler'), [['tamga', 15]]]], LIGE = 100;
const Lig = {
  t: 6, yt: 40,
  ben() { const d = Oba.d, u = d?.u[Oba.ben]; return u && u[1] === haftaK() ? num(u[2], 0, 2e4, 0) : 0; },
  /** sıralama satırına eklenen parça */
  satir() { const d = Oba.d; return d ? [...Oba.kimlik(), Math.round(this.ben()), haftaK()] : null; },
  liste() {
    const h = haftaK(), M = new Map(), d = Oba.d, bz = d ? Oba.iz(d.k) : ''; for (const r of Net.lbd) { if (r.id === Net.uid) continue; const o = Oba.temiz(r.o); if (!o || r.o[5] !== h) continue; const v = num(r.o[4], 0, 2e4, 0); let q = M.get(o[0]); if (!q) M.set(o[0], q = { iz: o[0], ad: o[1], c: o[2], t: o[3], P: [] }); q.P.push(v); }
    const top = P => P.sort((a, b) => b - a).slice(0, LIGK).reduce((a, v) => a + v, 0); if (d) { const U3 = Oba.uye().map(u => u.p), q = M.get(bz), P = q ? [...q.P, this.ben()] : [], a = top(U3), b = top(P); M.set(bz, { iz: bz, ad: d.n || _t('rmg9tn1', 'Oba {0}', d.k), c: d.c, t: d.t, P: a >= b ? U3 : P, ben: 1 }); }
    const f = ((Date.now() / 864e5 + 3) / 7) % 1, L = [...M.values()].map(q => ({ ...q, n: q.P.length, v: Math.round(top(q.P)) })).filter(q => q.v > 0 || q.ben); for (const [ad, c, t, m] of LIGB) L.push({ iz: 'gez' + ad, ad, c, t, n: 5, gez: 1, v: Math.round(m * (.8 + .4 * hash2(h, hashStr(ad) % 997)) * Math.pow(f, .92)) });
    return L.sort((a, b) => b.v - a.v || (a.ben ? -1 : 1));
  },
  sira() { return this.liste().findIndex(q => q.ben) + 1; }, odul: s => LIGO.find(o => s <= o[0]),
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 8; const d = Oba.d; if (!d || !G.started) return; const h = haftaK(), l = d.lig; if (l && l.h < h) { if (UI.mesgul() || G.combat > 0 || Cine.on || Arena.on || Zindan.on || !G.pl.alive) return; d.lig = null; if (l.p >= LIGE && l.s > 0) { const o = this.odul(l.s); UI.banner(_t('kw4vqqq', 'Oba ligi bitti'), _t('a2exuqo', '{0} haftayı {1}. sırada kapattı', d.n, l.s), 'boss'); Snd.fx('win'); setTimeout(() => { Arma.ver(o[2], _t('1grhyro', 'Oba ligi')); G.save(1); }, 3400); if (l.s === 1) G.S.stat.lig = (G.S.stat.lig | 0) + 1; } G.save(1); return; }
    if (Net.lbd.length || !Net.ready) d.lig = { h, s: this.sira(), p: Math.round(this.ben()) }; if ((this.yt -= 8) <= 0) { this.yt = 90; G.saveLB(); }
  },
  sayfa() {
    const d = Oba.d, L = this.liste(), s = L.findIndex(q => q.ben) + 1, b = Math.round(this.ben()), kal = 7 * 864e5 - (Date.now() + 3 * 864e5) % (7 * 864e5), g = Math.floor(kal / 864e5), sa = Math.floor(kal / 36e5) % 24, bir = L[0]?.v || 1;
    return `<div class="obust"><span><b>${d ? _t('mbbfds3', '{0}. sıradasın', s) : _t('6sxl06c', 'Haftalık oba ligi')}</b><small>${_t('g5glojc', '{0}{1} saat sonra biter', g ? `${_t('f7b36m0', '{0} gün', g)} ` : '', sa)}</small></span>${d ? `<span class="unsay"><b>${Sg.yaz(b)}</b><small>${_t('ld2shrh', 'senin puanın')}</small></span>` : ''}</div><p class="note">${d ? _t('awjmpn5', 'Obanın en çok puan toplayan {0} üyesi sayılır. Ödül için hafta içinde en az {1} puan topla{2}', LIGK, LIGE, b >= LIGE ? _t('i34rm30', ', sen topladın.') : '.') : _t('rtr2cc6', 'Lige girmek için bir oba kur ya da dostunun obasına katıl.')}</p>
<div class="lgl">${L.slice(0, 20).map((q, i) => `<div class="${q.ben ? 'me' : ''}" style="--c:${ORENK[q.c]};--k:${(q.v / Math.max(1, bir)).toFixed(3)}"><span class="n">${i + 1}</span><span class="tm">${TAMG(q.c, q.t)}</span><span><b>${esc(q.ad)}</b><small>${q.gez ? _t('d2drd2f', 'gezgin obası, yapay zekâ') : q.ben ? _t('lgvog3a', 'senin oban') : _t('3fblvnh', '{0} üye', q.n)}</small><i class="bar"><u></u></i></span><span class="k">${Sg.yaz(q.v)}</span></div>`).join('')}</div>
<h3>${_t('h8veehm', 'Hafta sonu ödülleri')}</h3><div class="gir iki">${LIGO.map((o, i) => `<div class="${d && this.odul(s) === o ? 'on' : ''}"><b>${o[1]}</b>${armK(o[2])}</div>`).join('')}</div><p class="note">${_t('lj7vc7y', 'Ödül pazartesi günü oyuna girince kendiliğinden gelir.')}</p>`;
  }
};
{
  const O = PAN.oba, b = O.body, a = O.after; O.tabs = [['oba', _t('eqt9i9i', 'Obam')], ['tug', _t('y5p28k6', 'Tuğ savaşı')], ['lig', _t('1grhyro', 'Oba ligi')]]; SIC.oba = { oba: 'oba', tug: 'rib', lig: 'unvan' };
  O.body = function (U_) { return U_.tab === 'lig' ? Lig.sayfa() : b.call(this, U_); }; O.after = function (U_, B) { if (U_.tab !== 'lig') a?.call(this, U_, B); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Lig.adim(dt); return r; };
}
UNV.push({ k: 'ligbir', g: 'etkin', r: 3, ad: _t('yobqgds', 'Ocağın Gururu'), s: _t('prckps3', 'Oba ligini birinci bitir'), n: 1, h: S => S.stat?.lig || 0, o: { atk: 4, hp: 4 } });
