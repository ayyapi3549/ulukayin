'use strict';
/* ==================== EŞYA KARTI: Giy, Böl, Ayrıştır, Birleştir ==================== */
/* Çantada bir eşyaya dokununca kart açılır. Böl: bir eşya, bir alt nadirlikte iki eşya olur.
   Ayrıştır: altın ve düş tozu verir. Birleştir: üç yuvalı sayfaya bu eşyayla gider. */
Object.assign(GL, {
  giy: '<path d="M8.500 3 3 6l1.600 4.600L7 10v10.500h10V10l2.400.6L21 6l-5.500-3a3.600 3.600 0 0 1-7 0z"/>',
  bol: '<path d="M11 3H4.500v18H11zM13 3h6.500v18H13z"/><path d="m8.800 9.500-2.300 2.500 2.300 2.500M15.200 9.500l2.300 2.500-2.300 2.500" class="l k"/>',
  ayris: '<path d="m12 3 5 5-5 5-5-5z"/><circle cx="6" cy="17" r="2.200"/><circle cx="12" cy="19" r="2.200"/><circle cx="18" cy="17" r="2.200"/>'
});
const Esya = {
  id: 0,
  bul(id) { const S = G.S; return S.items.find(i => i.id === +id) || Object.values(S.eq).find(i => i && i.id === +id); },
  ad: it => `${esc(it.n)}${it.up ? ' +' + it.up : ''}`,
  im: (it, x = '') => `<span class="it r${it.ra} ${x}" style="--rc:${RAR[it.ra].c}"><img alt="" src="${Icon.item(it, G.S.cls)}">${it.up ? `<b>+${it.up}</b>` : ''}</span>`,
  /** ayrıştırınca ne çıkar */
  toz: it => ({ au: Math.round(4 + itemPow(it) * .9), d: it.ra > 1 ? it.ra - 1 : 0 }),
  bolBedel: it => ({ au: Math.round((60 + it.lv * 18) * [0, 1, 3, 8, 22, 60][it.ra]), dz: [0, 0, 0, 1, 3, 6][it.ra] }),
  bolNe(it) { return it.ul ? _t('s3b4371', 'Ulu eşya bölünmez') : !it.ra ? _t('afzh8li', 'Sıradan eşyanın bir altı yok') : ''; },
  birNe(it) { if (it.ul) return _t('56s0eio', 'Ulu eşya birleşmez'); if (it.ra > 4) return _t('9zhojg7', 'Kızıl, en üst nadirliktir'); const n = Birles.benzer(it).length; return n < 3 ? _t('hlmhdat', 'Bundan {0} tane daha gerek ({1} / 3)', 3 - n, n) : ''; },
  /** bir eşya → bir alt nadirlikte iki eşya; basamağın yarısı kalır */
  bol(it) {
    const S = G.S, b = this.bolBedel(it); if (this.bolNe(it) || !Birles.yeter(b) || S.eq[it.s] === it) return null; const r = mulberry(it.id * 31 + 7), ra = it.ra - 1; S.au -= b.au; S.dust -= b.dz; S.items = S.items.filter(i => i !== it);
    const Y = [0, 1].map(k => { const y = { id: S.id++, s: it.s, ...(OZEL[it.s] ? { c: itC(it) } : {}), n: adla(pick(r, IPRE[ra]), pick(r, iad(it.s, S.cls))), ra, lv: it.lv, up: it.up >> 1, yn: 1 }; if (it.g && it.s === 'silah') y.g = wGenome(S.cls, ra, y.up); return y; }); S.items.push(...Y); S.stat.bol = (S.stat.bol || 0) + 1; G.recalc(); G.save(1); UI.dirty = 1; return Y;
  },

  /* ---------- kart ---------- */
  ac(id) { const it = this.bul(id); if (!it) return; this.id = it.id; delete it.yn; let e = $('#esk'); if (!e) { e = document.createElement('div'); e.id = 'esk'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); $('#panel').append(e); e.addEventListener('click', v => { if (v.target === e) { this.kapat(); return; } const b = v.target.closest('[data-e]'); if (b && !b.disabled) this.yap(b.dataset.e, b.dataset.v); }); } e.hidden = false; this.onay = ''; this.ciz(); Snd.fx('ui'); if (!matchMedia('(pointer:coarse)').matches) $('.esx', e)?.focus({ preventScroll: true }); },
  kapat(yenile = true) { const e = $('#esk'); if (!e || e.hidden) return 0; e.hidden = true; this.id = 0; if (yenile && UI.cur) UI.redraw(); return 1; },
  ciz() {
    const e = $('#esk'), it = this.bul(this.id); if (!it) { this.kapat(); return; } const S = G.S, cur = S.eq[it.s], on = cur === it, R = RAR[it.ra], sg = on ? 0 : Sg.dene(it) - G.power(), so = Gelis.soy(it), t = this.toz(it), bb = this.bolBedel(it), bn = this.bolNe(it), rn = this.birNe(it), bo = Birles.yeter(bb);
    e.setAttribute('aria-label', it.n); const kar = (i, b) => i ? `<div class="${b === '' ? 'yeni' : ''}">${this.im(i)}<span><small>${b || (on ? _t('hcihxcr', 'Üstünde') : _t('k41su6i', 'Bu eşya'))}</small><b style="color:${RAR[i.ra].c}">${this.ad(i)}</b><i>${_t('ct3w5ad', 'Güç {0}', fmt(wear(itemPow(i))))}</i></span></div>` : `<div class="bosk"><span class="it"></span><span><small>${_t('aj0nt8d', 'Üstündeki')}</small>${_t('iiyv52t', '<b>Yok</b>')}</span></div>`;
    const D = (k, ic_, ad, alt, x = '', d = 0) => `<button class="esd ${x}" data-e="${k}" ${d ? 'disabled' : ''}><i>${ic(ic_)}</i><b>${ad}</b><small>${alt}</small></button>`;
    const au = b => _t('ed18g68', '{0} altın{1}', Sg.kisa(b.au), b.dz ? _t('d2tdczw', ', {0} toz', b.dz) : '');
    e.innerHTML = `<div class="esk" style="--rc:${R.c}"><button class="esx" data-e="x" aria-label="${_t('jm0pyv8', 'Kapat')}">${ic('x')}</button>
<header>${this.im(it, 'buy')}<div><h3>${this.ad(it)}</h3><p>${_t('5sam4do', '<b {0}>{1}</b> {2} · {3}. seviye', ` style="color:${R.c}"`, R.ad, kuc(SLOT[it.s]), sev(it.lv))}</p><p class="snf ${itC(it) ? 'oz' : ''}">${ic(itC(it) ? 'shield' : 'man')}${itCy(it)}</p><p class="esg">${_t('9hi29y5', 'Güç <b>{0}</b>{1}', fmt(wear(itemPow(it))), on ? _t('awyzct4', '<em>Üstünde</em>') : _t('o1z8bfl', '<em {0}>{1} SG</em>', ` class="${sg > 1 ? 'up' : sg < -1 ? 'dn' : ''}"`, sg > 1 ? '▲ +' + Sg.kisa(sg) : sg < -1 ? '▼ −' + Sg.kisa(-sg) : _t('34xe3zd', '= aynı')))}</p></div></header>
<div class="esb">${on ? '' : `<div class="ekr">${kar(cur, _t('aj0nt8d', 'Üstündeki'))}<span class="eok" aria-hidden="true"></span>${kar(it, '')}</div>`}${so >= 0 || it.eg ? `<p class="ess">${so >= 0 ? _t('xd11vz1', 'Soyu <b {0}>{1}</b>', ` style="color:${so === 4 ? '#ffd46a' : SOYL[so].c}"`, so === 4 ? _t('idwp97z', 'her soya uyar') : SOYL[so].ad) : ''}${it.eg ? ` <b>${esc(Dream.EGS[it.eg])}</b>` : ''}</p>` : ''}${it.soz ? `<p class="note">“${esc(it.soz)}”</p>` : ''}${Gan.det(it)}</div>
${this.onay ? `<div class="eso"><p>${this.onay === 'ayris' ? _t('qe9kgwq', '<b>{0}</b> yok olur. Karşılığında {1} altın{2} alırsın.', esc(it.n), fmt(t.au), t.d ? ` ${_t('x5mudp5', 've {0} düş tozu', t.d)}` : '') : _t('lt0bmwo', '<b>{0}</b> gider. Yerine iki tane {1} {2} gelir.', esc(it.n), kuc(RAR[it.ra - 1].ad), kuc(SLOT[it.s]))}</p><div class="row"><button class="btn ${this.onay === 'ayris' ? 'kir' : 'gold'}" data-e="${this.onay}!">${this.onay === 'ayris' ? _t('rlcoesw', 'Ayrıştır') : _t('wbbwfwf', 'Böl')}</button><button class="btn sec" data-e="vaz">${_t('7cb6n8v', 'Vazgeç')}</button></div></div>`
      : `<div class="esl">${on ? D('guc', 'anvil2', _t('d4fblcf', 'Güçlendir'), _t('rgds9g5', 'Demircide artı bas'), 'ana') : itC(it) && itC(it) !== S.cls ? D('giy', 'giy', _t('b2sksug', 'Giy'), _t('pdtjhep', '{0} giyer', itCy(it)), '', 1) : D('giy', 'giy', _t('b2sksug', 'Giy'), sg > 1 ? _t('cqz0mqu', '+{0} SG', Sg.kisa(sg)) : sg < -1 ? _t('dvw2lbf', '−{0} SG', Sg.kisa(-sg)) : _t('879nfuh', 'Üstüne geçir'), sg > 1 ? 'ana' : '')}${D('birles', 'birles', _t('q5ax91f', 'Birleştir'), rn || _t('jeoigk2', '3 eşya, 1 üst nadirlik'), rn ? 'sol' : '', it.ul || it.ra > 4)}${D('bol', 'bol', _t('wbbwfwf', 'Böl'), on ? _t('48l2r8n', 'Önce çıkar') : bn || au(bb), '', on || bn || !bo)}${D('ayris', 'ayris', _t('rlcoesw', 'Ayrıştır'), on ? _t('48l2r8n', 'Önce çıkar') : it.ul ? _t('694apgv', 'Ulu eşya ayrışmaz') : _t('re0qjkz', '+{0} altın{1}', Sg.kisa(t.au), t.d ? _t('y6tndnv', ', +{0} toz', t.d) : ''), '', on || it.ul)}${it.ra ? D('sentez', 'up', _t('8y0z3ip', 'Sentezle'), Sentez.neden(it) || _t('iaj6xer', '{0} → {1}. seviye', sev(it.lv), sev(Sentez.ust(it.lv))), 'tum', !!Sentez.neden(it)) : ''}</div>${on ? `<div class="row esa"><button class="btn sec" data-e="cikar">${_t('vunzref', 'Üstünden çıkar')}</button></div>` : ''}`}
<div class="row esa">${Gan.yukDug(it)}${on ? '' : Akt.dug(it)}</div></div>`;
    for (const b of $$('.esa [data-a]', e)) b.onclick = () => { ACT[b.dataset.a]?.(b.dataset.v, UI.U_); this.bul(this.id) ? this.ciz() : this.kapat(); };
  },
  yap(k) {
    const S = G.S, it = this.bul(this.id); if (k === 'x') { this.kapat(); return; } if (!it) return this.kapat(); const deg = it.ra > 2 || it.tk || it.up > 3;
    if (k === 'giy') { const d = G.equip(it); UI.toast(_t('zpqn654', 'Giydin: {0}{1} SG', d >= 0 ? '+' : '−', Sg.yaz(Math.abs(d))), d >= 0 ? 'good' : ''); G.save(); this.kapat(false); UI.redraw(1); }
    else if (k === 'cikar') { delete S.eq[it.s]; S.items.push(it); G.recalc(); G.look(); G.save(1); UI.toast(_t('838qpcr', 'Çantana koydun')); this.kapat(false); UI.redraw(1); }
    else if (k === 'guc') { this.kapat(); if (Dukkan.vip >= 2) ACT.ors2?.(); else ACT.git('temir'); }
    else if (k === 'birles') { const id = it.id; this.kapat(); UI.open('birles'); PAN.birles.koy(UI.U_, id); UI.redraw(1); }
    else if (k === 'sentez') { const id = it.id; this.kapat(); UI.open('birles', 'sentez'); ACT.snsec(id, UI.U_); }
    else if (k === 'vaz') { this.onay = ''; this.ciz(); }
    else if (k === 'ayris' && deg || k === 'bol') { this.onay = k; this.ciz(); }
    else if (k === 'ayris' || k === 'ayris!') { const r = G.melt([it]); Snd.fx('coin'); UI.toast(_t('re0qjkz', '+{0} altın{1}', fmt(r.au), r.d ? _t('rqzzb7t', ', +{0} düş tozu', r.d) : ''), 'dust'); G.save(1); this.kapat(); }
    else if (k === 'bol!') { const Y = this.bol(it); if (!Y) { UI.toast(_t('9ia7lpb', 'Bölmek için altının ya da tozun yetmiyor')); return; } Snd.fx('rare'); UI.toast(_t('d2gyp5n', 'İkiye bölündü: {0}', Y.map(y => esc(y.n)).join(', ')), 'good'); this.kapat(); }
  }
};
ACT.sec = v => { if (SLOT[v]) { UI.toast(_t('ctmr2za', '{0} yuvan boş', SLOT[v])); return; } Esya.ac(+v); };
{ const c = UI.close; UI.close = function () { const e = $('#esk'); if (e) e.hidden = true; Esya.id = 0; return c.call(this); }; const o = UI.open; UI.open = function (...a) { const e = $('#esk'); if (e) e.hidden = true; Esya.id = 0; return o.apply(this, a); }; }

/* ==================== BİRLEŞTİRME: üç yuva ==================== */
Object.assign(Birles, {
  /** aynı yerden, aynı nadirlikte olanlar (iyiden kötüye) */
  benzer(it) { const S = G.S, uy = i => i && !i.ul && i.s === it.s && i.ra === it.ra; return [...Object.values(S.eq), ...S.items].filter(uy).sort((a, b) => itemPow(b) - itemPow(a)); },
  /** kendiliğinden birleşebilecek öbekler */
  hazir() { return this.gruplar().filter(g => this.uclu(g[2])); },
  /** elle seçilen üçlü: takım parçası, yoksa en iyisi temel olur */
  sirala(L) { const t = [...L].sort((a, b) => !!b.tk - !!a.tk || itemPow(b) - itemPow(a))[0]; return [t, ...L.filter(i => i !== t)]; }
});
Object.assign(PAN.birles, {
  yuva(U_) { const L = (U_.st.y || []).map(id => Esya.bul(id)).filter(i => i && !i.ul && i.ra < 5), a = L[0]; return a ? L.filter(i => i.s === a.s && i.ra === a.ra) : []; },
  /** eşyayı yuvaya koyar, kalan iki yuvayı en zayıf eşlerle doldurur */
  koy(U_, id) { const it = Esya.bul(id); if (!it || it.ul || it.ra > 4) return; U_.st.son = null; U_.st.y = [it.id]; this.doldur(U_); },
  doldur(U_) { const L = this.yuva(U_); if (!L.length) { const g = Birles.hazir()[0]; if (g) U_.st.y = Birles.uclu(g[2]).map(i => i.id); return; } const e = G.S.eq[L[0].s], B = Birles.benzer(L[0]).filter(i => !L.includes(i) && !i.tk && i !== e).reverse(); while (L.length < 3 && B.length) L.push(B.shift()); U_.st.y = L.map(i => i.id); },
  neden(L) { if (!L.length) return _t('1jco7k1', 'Aşağıdan bir eşyaya dokun'); const a = L[0], n = Birles.benzer(a).length; return n < 3 ? _t('9d8hqsk', 'Sende bundan {0} tane var, 3 gerek', n) : _t('ywy7qki', '{0} tane daha seç', 3 - L.length); },
  body(U_) {
    const S = G.S, st = U_.st, k = Birles.say(), kc = Birles.katki(), H = Birles.hazir(), bol = H.some(g => g[1] < 2); if (!st.y && !st.son) { st.y = []; this.doldur(U_); }
    const Y = this.yuva(U_), a = Y[0], U3 = Y.length === 3 ? Birles.sirala(Y) : null, R = U3 && Birles.sonuc(U3), b = U3 && Birles.bedel(U3), ok = b && Birles.yeter(b), son = st.son && !U3 ? st.son : null, X = R || son;
    const yuv = i => { const it = Y[i]; return it ? `<button class="by dolu" data-a="bcik" data-v="${it.id}" aria-label="${_t('xq3lvc3', '{0}, yuvadan çıkar', esc(it.n))}">${Esya.im(it)}</button>` : `<span class="by"><i>+</i></span>`; };
    const e = R && S.eq[R.s], f = R ? (!e || itemPow(R) > itemPow(e) || U3.includes(e) ? Sg.dene(R) - G.power() : 0) : 0, tk2 = U3 && U3.filter(i => i.tk).length > 1, us = U3 && U3.includes(e);
    const T = [...Object.values(S.eq).filter(Boolean), ...S.items].filter(i => !i.ul && i.ra < 5), G_ = {}; for (const i of T) (G_[i.ra + i.s] ||= []).push(i); const O = Object.values(G_).sort((x, y) => (y.length > 2) - (x.length > 2) || y[0].ra - x[0].ra || y.length - x.length);
    return `<p>${_t('d1byb11', 'Aynı yerden, aynı nadirlikte <b>üç eşya</b> birleşip bir üst nadirliğe çıkar. Her seferinde tutar, en iyisinin seviyesi ve basamağı kalır.')}</p>
<div class="bky ${U3 ? 'tam' : ''}">${yuv(0)}${yuv(1)}${yuv(2)}<span class="bok" aria-hidden="true"></span><span class="by son ${X ? 'dolu' : ''}" style="--rc:${X ? RAR[X.ra].c : '#8a7a68'}">${X ? Esya.im(X) : '<i>?</i>'}</span></div>
<div class="bkn">${X ? `<b style="color:${RAR[X.ra].c}">${esc(X.n)}${X.up ? ' +' + X.up : ''}</b><small>${_t('xwkgvi9', '{0}, {1}. seviye{2}', radSlot(X.ra, X.s), sev(X.lv), R ? ` ${_t('tluauvo', '· güç {0} →', fmt(wear(itemPow(U3[0]))))} <i class="up">${fmt(wear(itemPow(R)))}</i>${f > 1 ? ` · <i class="up">${_t('cqz0mqu', '+{0} SG', Sg.kisa(f))}</i>` : ''}` : ` ${_t('7nx30jq', '· hazır, çantanda')}`)}</small>` : `<b>${this.neden(Y)}</b><small>${a ? _t('arvesx0', '{0} seçili', radSlot(a.ra, a.s)) : _t('vyxpk6e', 'Ya da “Otomatik seç” düğmesine bas')}</small>`}${tk2 ? `<small class="dn">${_t('mhai80u', 'İki takım parçası var, biri kaybolur.')}</small>` : us ? `<small>${_t('ph9kml8', 'Üstündeki eşya da katılıyor, sonuç üstüne geçer.')}</small>` : ''}</div>
<div class="row bkd"><button class="btn gold" data-a="birles" ${ok ? '' : 'disabled'}>${_t('q5ax91f', 'Birleştir')}</button><button class="btn sec" data-a="botos">${_t('bxztmq4', 'Otomatik seç')}</button>${Y.length ? `<button class="btn sec" data-a="btem">${_t('hibxqyg', 'Boşalt')}</button>` : ''}</div>
${b ? `<p class="cost ${ok ? '' : 'dn'}">${_t('2r7r00k', '{0} altın{1}{2}', fmt(b.au), b.dz ? ` ${_t('x5mudp5', 've {0} düş tozu', b.dz)}` : '', ok ? '' : _t('jzvzgvc', '. Yetmiyor: sende {0} altın{1} var', fmt(S.au), b.dz ? _t('d2tdczw', ', {0} toz', S.dust) : ''))}</p>` : ''}
${bol ? `<div class="row" style="margin-top:10px"><button class="btn sec" data-a="birhep">${_t('akrn6ci', 'Sıradan ve nadirlerin hepsini birleştir')}</button></div>` : ''}
<h3>${_t('x4mddf1', 'Eşyaların')}</h3>${O.length ? O.map(L => { L.sort((x, y) => itemPow(y) - itemPow(x)); const it = L[0]; return `<div class="bkg ${L.length > 2 ? 'haz' : ''}"><h4><span style="color:${RAR[it.ra].c}">${radSlot(it.ra, it.s)}</span><em>${L.length > 2 ? _t('0su0bsn', 'Hazır') : L.length + ' / 3'}</em></h4><div class="grid">${L.map(i => { const q = Y.includes(i); return `<button class="it r${i.ra} ${q ? 'sel' : ''}" data-a="bsec" data-v="${i.id}" aria-pressed="${q}" style="--rc:${RAR[i.ra].c}" aria-label="${esc(i.n)}"><img alt="" src="${Icon.item(i, S.cls)}">${S.eq[i.s] === i ? _t('awyzct4', '<em>Üstünde</em>') : i.tk ? _t('ym0iyyw', '<em {0}>Takım</em>', ` class="tk"`) : ''}${i.up ? `<b>+${i.up}</b>` : ''}</button>`; }).join('')}</div></div>`; }).join('') : `<p class="note">${_t('yuelewa', 'Birleşecek eşyan yok. En çok eşya bosslardan ve göktaşlarından düşer.')}</p>`}
<div class="row" style="margin-top:12px"><button class="btn sec" data-a="adaya">${_t('sq8cj1r', 'Kızıl Ada’ya bak')}</button></div>
<h3>${_t('v86tnkv', 'Kızıl kuşam')} <small class="note">${_t('3qqjcxm', '{0} / 5 parça', k)}</small></h3><p class="note">${_t('9407igq', 'Üstündeki her kızıl parça gücünü artırır. Beşi tamamlanınca çevrende korlar uçuşur.')}</p>${kc ? Guc.sat(kc) : ''}<div class="kzs">${[1, 2, 3, 4, 5].map(i => `<div class="${k >= i ? 'var' : ''}">${_t('1gditgv', '<b>{0} parça</b>', i)}<small>${Guc.kisa(KZO[i], 6)}</small></div>`).join('')}</div>`;
  },
  alt: undefined, sec: undefined,
  stage(U_) {
    const S = G.S, Y = this.yuva(U_), it = U_.st.son || (Y.length === 3 ? Birles.sonuc(Birles.sirala(Y)) : Y[0] || S.eq.silah); if (!it) return heroStage(); const C = RAR[it.ra].c;
    if (it.s === 'silah') return [Stage.weapon(it.g ? cleanW(it.g, S.cls) : wGenome(S.cls, it.ra, it.up)), { h: 2.1, w: 1.5, c: C, yaw: 1.2 }, it.n, RAR[it.ra].ad];
    const p = Object.assign({}, G.pl.p, { l: Object.assign({}, G.pl.p.l, { tier: it.ra, cos: undefined, helm: 1 }), wn: null, au: null }); delete p.l.cos; Bas.uy(p.l); return [Stage.hero(p), { h: 2.3, w: 1.6, c: C, yaw: .3 }, it.n, RAR[it.ra].ad];
  }
});
Object.assign(ACT, {
  bsec(v, U_) { const it = Esya.bul(v); if (!it) return; let L = PAN.birles.yuva(U_); U_.st.son = null; if (L.includes(it)) L = L.filter(i => i !== it); else if (!L.length || L[0].s !== it.s || L[0].ra !== it.ra) L = [it]; else { if (L.length > 2) L.pop(); L.push(it); } U_.st.y = L.map(i => i.id); Snd.fx('ui'); UI.redraw(L.length !== 2); },
  bcik(v, U_) { U_.st.y = PAN.birles.yuva(U_).filter(i => i.id !== +v).map(i => i.id); UI.redraw(); },
  btem(v, U_) { U_.st.y = []; U_.st.son = null; UI.redraw(1); },
  botos(v, U_) { const P = PAN.birles, L = P.yuva(U_); U_.st.son = null; if (!L.length || L.length > 2 || Birles.benzer(L[0]).length < 3) { const H = Birles.hazir(); if (!H.length) { UI.toast(L.length ? P.neden(L) : _t('bmxietk', 'Birleşmeye hazır üçlün yok')); return; } const i = L.length ? H.findIndex(g => g[0] === L[0].s && g[1] === L[0].ra) : -1; U_.st.y = Birles.uclu(H[(i + 1) % H.length][2]).map(i => i.id); } else P.doldur(U_); UI.redraw(1); },
  birles(v, U_) { const Y = PAN.birles.yuva(U_); if (Y.length !== 3) return; const r = Birles.yap(Birles.sirala(Y)); if (!r) { UI.toast(_t('pkop765', 'Altının ya da tozun yetmiyor')); return; } U_.st.son = r; U_.st.y = []; UI.toast(_t('wb9m3gz', '{0} oldu', esc(r.n)), 'good'); if (r.ra === 5) UI.banner(r.n, _t('1qa330h', 'Kızıl eşya doğdu')); UI.redraw(1); $('.pb').scrollTop = 0; Stage.fl = 1.4; Stage.shk = .5; },
  birsec(v, U_) { const [s, ra] = v.split(':'), g = Birles.hazir().find(g => g[0] === s && g[1] === +ra); if (g) { U_.st.y = Birles.uclu(g[2]).map(i => i.id); U_.st.son = null; UI.redraw(1); } },
  birhep(v, U_) { const r = Birles.hepsi(); if (!r.n) { UI.toast(_t('l1s8e3q', 'Altının yetmiyor')); return; } Snd.fx('rare'); UI.toast(_t('5ckipqp', '{0} birleştirme yapıldı', r.n), 'good'); U_.st.y = []; U_.st.son = r.son; UI.redraw(1); Stage.fl = 1; }
});

/* ==================== DAHA İYİ EŞYA DÜŞÜNCE: “Giy” kartı ==================== */
/* Oyun eşyayı kendi giydirmez; ekranın solunda ufak bir kart çıkar, dokununca giyilir. */
const Giysin = {
  id: 0, t: 0,
  sor(it) { const e = Esya.bul(this.id); if (!G.started || !G.S.items.includes(it) || !G.daha(it)) return; if (e && G.S.items.includes(e) && G.daha(e) && Sg.dene(e) >= Sg.dene(it)) { this.t = G.now + 9; return; } this.id = it.id; this.t = G.now + 9; this.ciz(it); },
  ciz(it) {
    let e = $('#gyk'); if (!e) { e = document.createElement('div'); e.id = 'gyk'; e.addEventListener('click', v => { const b = v.target.closest('[data-g]'); if (!b) return; const it = Esya.bul(this.id); if (b.dataset.g === 'g' && it && G.S.items.includes(it)) { const d = G.equip(it); G.save(1); if (d < 0) UI.toast(_t('n0n93jh', '{0} üstünde', it.n)); } else if (b.dataset.g === 'k' && it) { this.kapat(); UI.open('canta'); Esya.ac(it.id); return; } this.kapat(); const o = Rehber.iyiler()[0]; if (b.dataset.g === 'g' && o) this.sor(o); }); $('#hud').append(e); }
    e.hidden = false; e.style.setProperty('--rc', RAR[it.ra].c); e.innerHTML = `<button data-g="k" aria-label="${_t('pihstjx', '{0}, bak', esc(it.n))}">${Esya.im(it)}<span><b>${esc(it.n)}</b><i>${_t('xvqxoro', '▲ +{0} SG', Sg.kisa(Math.max(1, Sg.dene(it) - G.power())))}</i></span></button><button class="btn gold" data-g="g">${_t('b2sksug', 'Giy')}</button><button class="gyx" data-g="x" aria-label="${_t('jm0pyv8', 'Kapat')}">${ic('x')}</button>`;
  },
  kapat() { this.id = 0; const e = $('#gyk'); if (e) e.hidden = true; },
  adim() { if (!this.id) return; const it = Esya.bul(this.id); if (G.now > this.t || !it || !G.S.items.includes(it)) this.kapat(); }
};
{ const s = G.step; G.step = function (dt) { const r = s.call(this, dt); Giysin.adim(); return r; }; }
ACT.gsn = v => { G.S.opt.gsn = +v; G.save(1); UI.redraw(); };
