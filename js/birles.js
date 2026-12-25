'use strict';
/* ==================== BİRLEŞTİRME ==================== */
/* Aynı yerden ve aynı nadirlikte üç eşya, bir üst nadirlikte tek eşya olur. Her zaman tutar.
   En iyi eşya temel alınır: seviyesi, basamağı ve biçimi kalır, öbür ikisi ona karışır.
   Üç göksel eşyadan kızıl eşya doğar; kızılın başka yolu yoktur. */
CMET[5] = '#ff4030'; TIERC[5] = ['#8a121a', '#ff4a2a', '#ffcf86'];
/** üstündeki kızıl parça sayısına göre katkı (öncekinin yerine geçer) */
const KZO = [null, { atk: 2, kh: 5 }, { atk: 4, hp: 4, kh: 8 }, { atk: 7, hp: 7, kh: 12 }, { atk: 10, hp: 10, kh: 18, em: 1 }, { atk: 15, hp: 15, kh: 30, em: 2, crit: 3 }];
const Birles = {
  /** [yer, nadirlik, eşyalar] — iyiden kötüye */
  gruplar() {
    const S = G.S, M = new Map(), koy = it => { if (it.ul) return; const k = it.s + it.ra; (M.get(k) || M.set(k, []).get(k)).push(it); }; for (const k in S.eq) if (S.eq[k]) koy(S.eq[k]); S.items.forEach(koy);
    return [...M.values()].filter(L => L[0].ra < 5).map(L => [L[0].s, L[0].ra, L.sort((a, b) => itemPow(b) - itemPow(a))]).sort((a, b) => (b[2].length > 2) - (a[2].length > 2) || b[1] - a[1] || b[2].length - a[2].length);
  },
  /** birleşecek üçlü: en iyisi ve en zayıf ikisi; üstündeki eşya gerekmedikçe yakılmaz */
  uclu(L) { if (L.length < 3) return null; const e = G.S.eq[L[0].s], t = L.find(i => i.tk) || L[0], q = L.filter(i => i !== t && !i.tk); if (q.length < 2) return null; q.sort((a, b) => (a === e) - (b === e) || itemPow(a) - itemPow(b)); return [t, q[0], q[1]]; },
  bedel(U3) { const ra = U3[0].ra, lv = Math.max(...U3.map(i => i.lv)); return { au: Math.round((40 + lv * 14) * [1.5, 3, 11, 36, 110][ra]), dz: [0, 0, 3, 10, 28][ra] }; },
  yeter(b) { return G.S.au >= b.au && G.S.dust >= b.dz; },
  sonuc(U3) {
    const t = U3[0], ra = t.ra + 1, r = mulberry(U3.reduce((a, i) => a * 31 + i.id, 7)), kb = Math.max(...U3.map(i => i.kb || 1)), bs = U3.find(i => i.bs), ad = t.g || t.tk ? t.n : adla(bs && ra < 5 ? Ada.B.find(b => b.k === bs.bs)?.nin || pick(r, IPRE[ra]) : pick(r, IPRE[ra]), pick(r, iad(t.s, G.S.cls)));
    return Object.assign({}, t, { id: 0, ra, n: ad, lv: Math.max(...U3.map(i => i.lv)), up: Math.max(...U3.map(i => i.up)) }, kb > 1 ? { kb } : {}, bs ? { bs: bs.bs } : {});
  },
  yap(U3, sessiz) {
    const S = G.S, b = this.bedel(U3); if (!this.yeter(b)) return null; const it = this.sonuc(U3), ust = U3.includes(S.eq[it.s]); it.id = S.id++; S.au -= b.au; S.dust -= b.dz; S.items = S.items.filter(i => !U3.includes(i)); if (ust) delete S.eq[it.s]; S.items.push(it); S.stat.bir = (S.stat.bir || 0) + 1; if (it.ra === 5) S.stat.kz = (S.stat.kz || 0) + 1;
    if (ust || !S.eq[it.s]) G.equip(it, 1); else { G.recalc(); if (!sessiz) Giysin.sor(it); } G.prog('birles', it.ra); if (!sessiz) { Snd.fx(it.ra > 2 ? 'win' : 'rare'); if (it.ra > 3) { Fx.pillar(G.pl.pos, 2.2, 18, RAR[it.ra].c, 2); Fx.ring(G.pl.pos, 7, RAR[it.ra].c, .9); } G.save(1); } UI.dirty = 1; return it;
  },
  /** destansıya kadar olan her şeyi sırayla birleştirir */
  hepsi() { let n = 0, son = null; for (let ra = 0; ra < 2; ra++) for (let d = 1; d;) { d = 0; for (const g of this.gruplar()) { const U3 = g[1] === ra && this.uclu(g[2]); if (!U3) continue; const r = this.yap(U3, 1); if (r) { n++; son = r; d = 1; } } } if (n) G.save(1); return { n, son }; },
  /** üstteki kızıl parça */
  say() { return Object.values(G.S.eq).filter(i => i?.ra === 5).length; },
  katki() { return KZO[this.say()]; },
  isik() { return this.gruplar().some(g => { const U3 = g[1] > 1 && this.uclu(g[2]); return U3 && this.yeter(this.bedel(U3)); }); }
};

/* ---------- kızıl kuşamın korları ---------- */
{
  const e = Hero.prototype.susle; Hero.prototype.susle = function (dt) {
    e.call(this, dt); const k = this.p.kz | 0; if (!k || this.far || this.ride || this.wolf || !this.body.root.visible) return; const P = this.pos;
    if (rnd() < dt * (1.5 + k * 3.2)) { const a = rnd() * TAU, r = .25 + rnd() * .35; Fx.p(P.x + Math.cos(a) * r, P.y + .2 + rnd() * 1.4, P.z + Math.sin(a) * r, Math.cos(a) * .3, .7 + rnd() * .9, Math.sin(a) * .3, .9 + rnd() * .5, .09 + rnd() * .1, _cA.set(rnd() < .6 ? '#ff4a1c' : '#ffb04a'), { d: .6 }); }
    if (k > 4 && (this.kzt = (this.kzt || 0) - dt) < 0) { this.kzt = 2.6; Fx.ring(V3(P.x, P.y + .04, P.z), 1.5, '#ff3a1c', 1.1); }
  };
}

/* ---------- sayfa ---------- */
PAN.birles = {
  ad: _t('q5ax91f', 'Birleştir'), st: 1,
  body(U_) {
    const S = G.S, L = Birles.gruplar(), H = L.filter(g => g[2].length > 2), Y = L.filter(g => g[2].length < 3 && g[1] > 1), k = Birles.say(), kc = Birles.katki(), sec = this.sec(U_), bol = H.some(g => g[1] < 2), im = (it, x = '') => `<span class="it r${it.ra} ${x}" style="--rc:${RAR[it.ra].c}"><img alt="" src="${Icon.item(it, S.cls)}">${it.up ? `<b>+${it.up}</b>` : ''}</span>`;
    const satir = g => { const U3 = Birles.uclu(g[2]), R = Birles.sonuc(U3), b = Birles.bedel(U3), ok = Birles.yeter(b), on = sec && sec[0] === g[0] && sec[1] === g[1]; return `<button class="bir ${on ? 'sel' : ''}" data-a="birsec" data-v="${g[0]}:${g[1]}" aria-pressed="${!!on}"><span class="uc">${U3.map(i => im(i)).join('')}</span><span class="ok" aria-hidden="true"></span>${im(R)}<span class="ba"><b style="color:${RAR[R.ra].c}">${radSlot(R.ra, g[0])}</b><small>${_t('1lzpssq', '{0} parça · {1} altın{2}', g[2].length, fmt(b.au), b.dz ? ` ${_t('47h1vch', '· {0} düş tozu', b.dz)}` : '')}</small></span></button>`; };
    let det = ''; if (sec) { const U3 = Birles.uclu(sec[2]), R = Birles.sonuc(U3), b = Birles.bedel(U3), ok = Birles.yeter(b), e = S.eq[R.s], f = !e || itemPow(R) > itemPow(e) || U3.includes(e) ? Sg.dene(R) - G.power() : 0; det = `<div class="det"><h4 style="color:${RAR[R.ra].c}">${esc(R.n)}${R.up ? ' +' + R.up : ''}</h4><p class="note">${_t('cgps569', '{0}, {1}. seviye', radSlot(R.ra, R.s), sev(R.lv))}</p><div class="st"><div>${_t('mnra7qh', 'Eşya gücü <b>{0} →', fmt(wear(itemPow(U3[0]))))} <i class="up">${fmt(wear(itemPow(R)))}</i></b></div>${f > 0 ? `<div>${_t('i1i6zvx', 'Kuşanınca SG <b>{0}</b>', fark(f))}</div>` : ''}</div><div class="row"><button class="btn gold" data-a="birles" ${ok ? '' : 'disabled'}>${_t('q5ax91f', 'Birleştir')}</button><span class="cost">${_t('2r7r00k', '{0} altın{1}{2}', fmt(b.au), b.dz ? ` ${_t('47h1vch', '· {0} düş tozu', b.dz)}` : '', ok ? '' : ` ${_t('n5ijoqi', '(sende {0}{1})', fmt(S.au), b.dz ? ' · ' + S.dust : '')}`)}</span></div></div>`; }
    return `<p>${_t('gd3b244', 'Aynı türden, aynı nadirlikte üç eşya birleşip bir üst nadirliğe çıkar. Her seferinde tutar. En iyisinin seviyesi ve basamağı kalır.')}</p>
<div class="zin">${RAR.map((r, i) => `<span style="--c:${r.c}" class="${i === 5 ? 'kz' : ''}"><i></i>${r.ad}</span>`).join('')}</div>${det}
${H.length ? `<h3>${_t('kupbmq8', 'Birleşmeye hazır')}</h3><div class="birl">${H.map(satir).join('')}</div>${bol ? `<div class="row" style="margin-top:12px"><button class="btn sec" data-a="birhep">${_t('akrn6ci', 'Sıradan ve nadirlerin hepsini birleştir')}</button></div>` : ''}` : `<div class="det"><h4>${_t('l5axyrm', 'Henüz üçlün yok')}</h4><p>${_t('tamz1xx', 'Aynı türden üç eşya biriktir. Çantandakiler ve üstündekiler birlikte sayılır. En çok eşya Kızıl Ada’nın bosslarından düşer.')}</p><div class="row"><button class="btn" data-a="adaya">${_t('sq8cj1r', 'Kızıl Ada’ya bak')}</button></div></div>`}
${Y.length ? `<h3>${_t('7edqsku', 'Biriken eşyalar')}</h3><div class="li yar">${Y.map(g => `<div>${im(g[2][0])}<span><b>${radSlot(g[1], g[0])}</b><small>${_t('1aitdc5', '{0} için {1} tane daha', RAR[g[1] + 1].ad, 3 - g[2].length)}</small></span><span class="k">${g[2].length} / 3</span></div>`).join('')}</div>` : ''}
<h3>${_t('v86tnkv', 'Kızıl kuşam')} <small class="note">${_t('3qqjcxm', '{0} / 5 parça', k)}</small></h3><p class="note">${_t('9407igq', 'Üstündeki her kızıl parça gücünü artırır. Beşi tamamlanınca çevrende korlar uçuşur.')}</p>${kc ? Guc.sat(kc) : ''}<div class="kzs">${[1, 2, 3, 4, 5].map(i => `<div class="${k >= i ? 'var' : ''}">${_t('1gditgv', '<b>{0} parça</b>', i)}<small>${Guc.kisa(KZO[i], 6)}</small></div>`).join('')}</div>`;
  },
  sec(U_) { const L = Birles.gruplar().filter(g => g[2].length > 2), v = U_.st.b; return L.find(g => g[0] + ':' + g[1] === v) || L[0]; },
  alt(U_) { const g = this.sec(U_); if (!g) return ''; const U3 = Birles.uclu(g[2]), b = Birles.bedel(U3), ok = Birles.yeter(b); return `<div class="alt"><small>${_t('ed18g68', '{0} altın{1}', fmt(b.au), b.dz ? ` ${_t('47h1vch', '· {0} düş tozu', b.dz)}` : '')}</small><button class="btn gold" data-a="birles" ${ok ? '' : 'disabled'}>${_t('q5ax91f', 'Birleştir')}</button></div>`; },
  stage(U_) {
    const g = this.sec(U_), r = U_.st.son, S = G.S, it = r || (g ? Birles.sonuc(Birles.uclu(g[2])) : S.eq.silah); if (!it) return heroStage(); const C = RAR[it.ra].c;
    if (it.s === 'silah') return [Stage.weapon(it.g ? cleanW(it.g, S.cls) : wGenome(S.cls, it.ra, it.up)), { h: 2.1, w: 1.5, c: C, yaw: 1.2 }, it.n, RAR[it.ra].ad];
    const p = Object.assign({}, G.pl.p, { l: Object.assign({}, G.pl.p.l, { tier: it.ra, cos: undefined, helm: 1 }), wn: null, au: null }); delete p.l.cos; Bas.uy(p.l); return [Stage.hero(p), { h: 2.3, w: 1.6, c: C, yaw: .3 }, it.n, RAR[it.ra].ad];
  }
};
Object.assign(ACT, {
  birsec(v, U_) { U_.st.b = v; U_.st.son = null; UI.redraw(1); },
  birles(v, U_) { const g = PAN.birles.sec(U_); if (!g) return; const r = Birles.yap(Birles.uclu(g[2])); if (!r) return; U_.st.son = r; UI.toast(_t('wb9m3gz', '{0} oldu', esc(r.n)), 'good'); if (r.ra === 5) UI.banner(r.n, _t('1qa330h', 'Kızıl eşya doğdu')); UI.redraw(1); Stage.fl = 1.4; Stage.shk = .5; },
  birhep(v, U_) { const r = Birles.hepsi(); if (!r.n) { UI.toast(_t('l1s8e3q', 'Altının yetmiyor')); return; } Snd.fx('rare'); UI.toast(_t('5ckipqp', '{0} birleştirme yapıldı', r.n), 'good'); U_.st.son = r.son; UI.redraw(1); Stage.fl = 1; },
  birac() { UI.open('birles'); }, adaya() { UI.open('ada'); }
});
UNV.push(
  { k: 'orscu3', g: 'gelisim', r: 1, ad: _t('zxwjhwn', 'Üçü Bir Eden'), s: _t('msx6izy', '10 birleştirme yap'), n: 10, h: S => S.stat.bir || 0, o: { atk: 1, def: 2 } },
  { k: 'kizilk', g: 'gelisim', r: 5, ad: _t('cbx3t2f', 'Kızıl Kuşanan'), s: _t('te9n6xg', 'Bir kızıl eşya elde et'), n: 1, h: S => S.stat.kz || 0, o: { atk: 5, hp: 3, kh: 10 } },
  { k: 'kizilh', g: 'gelisim', r: 5, ad: _t('fx11qhe', 'Kor Yürekli Han'), s: _t('r8rhfc9', 'Beş parçanın beşi de kızıl olsun'), n: 5, h: S => Object.values(S.eq).filter(i => i?.ra === 5).length, o: { atk: 9, hp: 7, crit: 2, kh: 15 } }
);
