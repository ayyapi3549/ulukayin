'use strict';
/* ==================== HANGİSİ GÜÇLÜ? ==================== */
/* Her şeyin gücü aynı ölçüyle, takılınca SG'ye ne kattığıyla yazılır. Listeler güçlüden zayıfa dizilir,
   en güçlüsü taç taşır. "Tek dokunuşla en güçlü" elindekilerin en iyisini kuşanır; beğenmezsen geri alırsın. */
GL.tac = '<path d="M3 18.500h18L22.500 7.500l-5.700 4L12 4 7.200 11.500 1.500 7.500z"/><path d="M4 21.500h16" class="l"/>';
const GDER = [[_t('4xqp2ik', 'En güçlü'), '#ffd46a'], [_t('rfn97nv', 'Güçlü'), '#7ee08a'], [_t('t2mdfsn', 'Orta'), '#8fc8ff'], [_t('uznu4ee', 'Zayıf'), '#c0aca0']];
const GTUR = { pet: _t('i4io5eb', 'Yoldaş'), binek: _t('p6xq640', 'Binek'), kanat: _t('6cbyoyi', 'Kanat'), kost: _t('121yje1', 'Kostüm'), silah: _t('n4vtg76', 'Silah kostümü'), aura: _t('wtkcecc', 'Aura'), iz: _t('m625s4u', 'Silah izi'), unvan: _t('3sizn61', 'Unvan') };
const Guclu = {
  son: null,
  /** f kaydı geçici değiştirir ve geri alma işlevi döndürür; o hâlin SG'si ölçülür */
  olc(f) { const g = f(G.S); try { return Sg.guc(Guc.isle(G.taban(G.S), Guc.topla())); } finally { g(); } },
  koy: (o, k, v) => { const e = o[k]; o[k] = v; return () => { o[k] = e; }; },

  /* ---------- yoldaş ---------- */
  petsiz() { return this.olc(S => this.koy(S, 'pet', -1)); },
  /** [sıra, yoldaş, kattığı SG], güçlüden zayıfa */
  petler() { const S = G.S, b = this.petsiz(); return S.pets.map((p, i) => [i, p, Math.max(0, this.olc(S => this.koy(S, 'pet', i)) - b)]).sort((a, c) => c[2] - a[2] || c[1].ra - a[1].ra || c[1].lv - a[1].lv); },
  der: (v, en) => v >= en * .999 ? 0 : v >= en * .7 ? 1 : v >= en * .4 ? 2 : 3,
  rozet(d) { return `<em class="gder d${d}">${d ? '' : ic('tac')}${GDER[d][0]}</em>`; },
  petListe(sec) {
    const S = G.S, L = this.petler(), en = Math.max(1, L[0]?.[2] || 1);
    return `<div class="gpl">${L.map(([i, q, g]) => { const d = this.der(g, en), y = i === S.pet; return `<div class="${i === sec ? 'sel' : ''} ${y ? 'on' : ''}" style="--rc:${RAR[q.ra].c};--gc:${GDER[d][1]};--k:${(g / en).toFixed(3)}"><button class="gpb" data-a="pbak" data-v="${i}" aria-label="${esc(q.ad)}, ${GDER[d][0]}"><img alt="" src="${Icon.pet(G.petG(q))}"><span><b>${esc(q.ad)}${q.yn ? ` ${_t('0kn7jpt', '<em {0}>Yeni</em>', ` class="yn"`)}` : ''}</b><small>${_t('r1kzfp1', '{0} · {1}. seviye · {2}', RAR[q.ra].ad, sev(q.lv), EL[q.el].ad)}</small><u><i></i></u></span><span class="gps">${this.rozet(d)}<b>+${Sg.kisa(g)}</b><small>${_t('z30fznn', 'SG')}</small></span></button>${y ? `<span class="gyz">${_t('1grhrbv', 'Yanında')}</span>` : `<button class="btn sec" data-a="yanal" data-v="${i}">${_t('8lj7hzl', 'Yanıma al')}</button>`}</div>`; }).join('')}</div>`;
  },

  /* ---------- her tür için eldekilerin en güçlüsü ---------- */
  /** {t, ad, g: o hâlde SG, koy: geçici, yap: kalıcı}; şimdiki en iyiyse null */
  eniyi(t) {
    const S = G.S, d = Dukkan.d, sg = G.power(); let b = null; const bak = (ad, koy, yap) => { const g = this.olc(koy); if (g > sg + 1 && (!b || g > b.g)) b = { t, ad, g, koy, yap }; };
    if (t === 'pet') S.pets.forEach((p, i) => { if (i !== S.pet) bak(p.ad, S => this.koy(S, 'pet', i), () => { S.pet = i; }); });
    else if (t === 'binek') {
      if (!S.mount) return null; const y = Yilki.d; for (const i of new Set([0, ...S.mts])) if (i < YILB && i !== S.mt) bak(MOUNTS[i].ad, S => this.koy(S, 'mt', i), () => { S.mt = i; });
      y.L.forEach((a, j) => { const m = YILB + a.c; if (S.mt >= YILB && y.s === j) return; bak(a.ad, S => { const g = this.koy(S, 'mt', m), h = this.koy(y, 's', j); return () => { h(); g(); }; }, () => { y.s = j; S.mt = m; }); });
    } else if (t === 'unvan') { const T = Unvan.takili(); for (const u of Gm.key && Gm.mod ? [GMU, ...UNV] : UNV) if (u !== T && Unvan.sahip(u)) bak(u.ad, S => this.koy(S, 'un', u.k), () => { S.un = u.k; }); }
    else for (const x of SUS[t] || []) if (d.tak[t] !== x.k && Dukkan.var_(t, x.k)) bak(x.ad, () => this.koy(d.tak, t, x.k), () => { d.tak[t] = x.k; });
    return b;
  },
  /** takılınca SG'ye katacağı fark (sahip olunmasa da) */
  fark(t, k) {
    const S = G.S; if (t === 'binek') { const i = MOUNTS.findIndex(m => m.k === k); return i < 0 || !S.mount ? 0 : this.olc(S => this.koy(S, 'mt', i)) - G.power(); } if (t === 'unvan') { const f = Unvan.fark(k); return f[1] - f[0]; } if (t === 'pet' || !k || /^b\d$/.test(k)) return 0; const f = Guc.fark(t, k); return f[1] - f[0];
  },
  yz: n => n > 1 ? `<small class="gsg up">${_t('cqz0mqu', '+{0} SG', Sg.kisa(n))}</small>` : n < -1 ? `<small class="gsg dn">${_t('dvw2lbf', '−{0} SG', Sg.kisa(-n))}</small>` : '',
  /** bir türün düğmesi: daha güçlüsü varsa göster */
  dug(t) { const b = this.eniyi(t); return b ? `<button class="engb" data-a="enguct" data-v="${t}"><i>${ic('tac')}</i><span>${_t('lq8q4us', '<b>En güçlüsünü tak</b>')}<small>${esc(b.ad)}</small></span><em>+${Sg.kisa(b.g - G.power())}</em></button>` : ''; },

  /* ---------- hepsi birden ---------- */
  /** yapılacaklar: [ad, tür, geçici, kalıcı] */
  plan() {
    const S = G.S, P = []; for (const it of Rehber.iyiler()) P.push({ ad: it.n, t: SLOT[it.s], koy: S => { const o = Object.assign({}, S.eq); S.eq[it.s] = it; return () => { S.eq = o; }; }, yap: () => G.equip(it, 1) });
    for (const t in GTUR) { const b = this.eniyi(t); if (b) P.push({ ad: b.ad, t: GTUR[t], koy: b.koy, yap: b.yap }); }
    if (Rehber.acik('gelis') && Gelis.dagitFark() > 1) P.push({ ad: _t('hgbqmji', 'En iyi dizilişe geçer'), t: _t('ptdnuxe', 'Taşlar'), f: Gelis.dagitFark(), yap: () => Gelis.dagit() });
    if (Bec.bos()) P.push({ ad: _t('5mvps9y', '{0} puan dağıtılır', Bec.bos()), t: _t('1m3fwzu', 'Beceriler'), yap: () => Bec.dagit() }); return P;
  },
  /** hepsi yapılsa SG ne kadar artar */
  toplam(P) { const g = this.olc(S => { const R = P.filter(p => p.koy).map(p => p.koy(S)); return () => { while (R.length) R.pop()(); }; }); return g - G.power() + P.reduce((a, p) => a + (p.f || 0), 0); },
  resim() { const S = G.S, y = Yilki.d, g = Gelis.d, b = Bec.d; return { eq: Object.assign({}, S.eq), items: S.items.slice(), pet: S.pet, mt: S.mt, ys: y.s, un: S.un, tak: Object.assign({}, Dukkan.d.tak), gy: JSON.stringify(g.y), gt: JSON.stringify(g.t), br: b.r.slice(), bp: b.p.slice() }; },
  hepsi() {
    const P = this.plan(); if (!P.length) return 0; const o = G.power(), R = this.resim(), bn = UI.banner; UI.banner = () => { }; try { for (const p of P) p.yap(); } finally { UI.banner = bn; } G.recalc(); G.look(); const s = G.power(); this.son = { t: G.now, o, s, R, L: P.map(p => [p.t, p.ad]) }; Snd.fx('win'); Fx.pillar(G.pl.pos, 1.8, 14, '#ffd46a', 1.4); if (Stage.o) Stage.fl = .6; G.save(1); return s - o;
  },
  geri() {
    const q = this.son?.R, S = G.S; if (!q) return; const var_ = new Set([...S.items, ...Object.values(S.eq)]), eq = {}; for (const k in q.eq) if (q.eq[k] && var_.has(q.eq[k])) eq[k] = q.eq[k]; const us = new Set(Object.values(eq)); S.items = [...var_].filter(i => i && !us.has(i)); S.eq = eq; if (S.pets[q.pet]) S.pet = q.pet; S.mt = q.mt; Yilki.d.s = q.ys; if (q.un === undefined) delete S.un; else S.un = q.un; Object.assign(Dukkan.d.tak, q.tak); const g = Gelis.d; g.y = JSON.parse(q.gy); g.t = JSON.parse(q.gt); const b = Bec.d; b.r.splice(0, 4, ...q.br); b.p.splice(0, 3, ...q.bp); this.son = null; G.recalc(); G.look(); G.save(1); UI.toast(_t('79mcnkx', 'Eski hâline döndün'));
  },
  /** sayfaların başındaki kart */
  kart() {
    const s = this.son && G.now - this.son.t < 90 ? this.son : null; if (s) return `<div class="det gsn"><h4>${_t('xzn0oqi', '{0} SG {1} → <b {2}>{3}</b>', ic('tac'), Sg.kisa(s.o), ` class="up"`, Sg.kisa(s.s))}</h4><ul>${s.L.slice(0, 9).map(([t, a]) => `<li><b>${t}:</b> ${esc(a)}</li>`).join('')}${s.L.length > 9 ? `<li>${_t('8v5qrch', 've {0} şey daha', s.L.length - 9)}</li>` : ''}</ul><div class="row"><button class="btn sec" data-a="engeri">${_t('qa0c5t3', 'Geri al')}</button></div></div>`;
    const P = this.plan(); if (!P.length) return `<div class="engb tam"><i>${ic('tac')}</i><span>${_t('b5bsl5d', '<b>Elindekilerin en güçlüsü üstünde</b>')}<small>${_t('39aei36', 'Yeni bir şey bulunca burada görünür')}</small></span></div>`; const n = this.toplam(P);
    return `<button class="engb" data-a="engucl"><i>${ic('tac')}</i><span>${_t('srsabut', '<b>Tek dokunuşla en güçlü</b>')}<small>${_t('qadj76p', '{0}{1} değişir', P.slice(0, 3).map(p => p.t).join(', '), P.length > 3 ? ` ${_t('8v5qrch', 've {0} şey daha', P.length - 3)}` : '')}</small></span>${n > 1 ? `<em>+${Sg.kisa(n)}</em>` : ''}</button>`;
  }
};
{
  /* Güçlen, Çanta ve Özellikler sayfalarının başında */
  for (const [k, t] of [['guclen'], ['canta'], ['kisi', 'kisi']]) { const P = PAN[k], b = P.body; P.body = function (U_) { const h = b.call(this, U_); return t && U_.tab && U_.tab !== t ? h : Guclu.kart() + h; }; }
  /* çantada her eşyanın yanında kuşanınca ne olacağı yazar */
  const cb = PAN.canta.body; PAN.canta.body = function (U_) { return cb.call(this, U_).replace(/(<button class="it r\d[^>]*data-a="sec" data-v="(\d+)"[\s\S]*?)<\/button>/g, (m, a, id) => { const it = G.S.items.find(i => i.id === +id); if (!it) return m; const f = Sg.dene(it) - G.power(); return a.replace('<i></i>', '') + (f > 1 ? `<small class="isg up">▲ ${Sg.kisa(f)}</small>` : f < -1 ? `<small class="isg dn">${_t('28oy0cy', '▼ zayıf')}</small>` : '') + '</button>'; }); };
  /* Dolap: her parçada SG farkı, en güçlüsünde taç */
  const db = PAN.dolap.body; PAN.dolap.body = function (U_) {
    const t = U_.tab, h = db.call(this, U_); if (t === 'boya') return h; const L = Dolap.liste(t).filter(q => q.k && q.sende), u = Dolap.ust(t), F = {}; for (const q of Dolap.liste(t)) if (q.k) F[q.k] = q.k === u ? 0 : Guclu.fark(t, q.k); const e = L.length ? L.reduce((a, q) => F[q.k] > F[a.k] ? q : a) : null;
    return Guclu.dug(t) + h.replace(/(<button data-a="dlsec" data-v="([^"]*)"[^>]*>)([\s\S]*?)<\/button>/g, (m, a, k, i) => k ? `${a}${e && e.k === k && L.length > 1 ? `<em class="tac">${ic('tac')}</em>` : ''}${i}${Guclu.yz(F[k] || 0)}</button>` : m);
  };
  /* Unvanlar */
  const ub = PAN.unvan.body; PAN.unvan.body = function (U_) { const T = Unvan.takili(); return Guclu.dug('unvan') + ub.call(this, U_).replace(/(<button data-a="unsec" data-v="([^"]*)"[^>]*>)([\s\S]*?)<\/button>/g, (m, a, k, i) => { const u = unvOf(k); return !u || u === T || u.g === 'gizli' && !Unvan.sahip(u) ? m : `${a}${i}${Guclu.yz(Guclu.fark('unvan', k))}</button>`; }); };
  /* Dükkân: alınca ne kadar güçlendirir */
  const kb = PAN.dukkan.body; PAN.dukkan.body = function (U_) { const h = kb.call(this, U_); if (U_.tab !== 'sus' || U_.st.on) return h; const t = U_.st.t || 'kost'; return h.replace(/(<button data-a="dsec" data-v="([^"]*)"[^>]*>)([\s\S]*?)<\/button>/g, (m, a, k, i) => `${a}${i}${Guclu.yz(Guclu.fark(t, k))}</button>`); };
  Object.assign(ACT, {
    engucl() { const n = Guclu.hepsi(); if (n > 0) UI.toast(_t('ns6twjm', 'SG +{0}', Sg.kisa(n)), 'good'); UI.redraw(1); }, engeri() { Guclu.geri(); UI.redraw(1); },
    enguct(t, U_) { const b = Guclu.eniyi(t), o = G.power(); if (!b) return; b.yap(); if (U_?.st) { delete U_.st['k_' + t]; if (U_.st.dn) delete U_.st.dn[t]; if (t === 'pet') delete U_.st.p; } G.recalc(); G.look(); Snd.fx('rare'); UI.toast(_t('5eqvwv0', '{0} seçildi, SG +{1}', b.ad, Sg.kisa(G.power() - o)), 'good'); G.save(1); UI.redraw(1); if (Stage.o) Stage.fl = .6; }
  });
}
