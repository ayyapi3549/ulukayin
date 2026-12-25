'use strict';
/* ==================== GÜÇ SIRALAMASI ==================== */
/* Yoldaş, kanat, binek, kostüm, silah kostümü ve auralar güçlerine göre sınıflara ayrılır.
   Ölçü hep aynı: boş yere takılınca SG'ye ne katar. Sende olan buradan kuşanılır, olmayanın nereden çıktığı yazar. */
const DSN = [['S', _t('gacmv61', 'Efsane'), '#ffd46a', .88], ['A', _t('tex30e8', 'Çok güçlü'), '#ff9a5a', .68], ['B', _t('rfn97nv', 'Güçlü'), '#c78bff', .45], ['C', _t('t2mdfsn', 'Orta'), '#7ab8ff', .22], ['D', _t('tdh3pbl', 'Başlangıç'), '#b8a898', 0]];
const DTR = [['pet', _t('i4io5eb', 'Yoldaş'), 'paw'], ['kanat', _t('6cbyoyi', 'Kanat'), 'kanat'], ['binek', _t('p6xq640', 'Binek'), 'horse'], ['kost', _t('121yje1', 'Kostüm'), 'man'], ['silah', _t('92tlarg', 'Silah'), 'kilic'], ['aura', _t('wtkcecc', 'Aura'), 'aura']];
const Derece = {
  /** boş yuvaya o katkı takılınca SG farkı */
  kat(t) {
    const S = G.S, d = Dukkan.d, b = G.taban(S), g = t === 'binek' ? Guclu.koy(S, 'mount', 0) : Guclu.koy(d.tak, t, null); let T; try { T = Guc.topla(); } finally { g(); }
    if (t === 'kanat' && S.wing) for (const k in KOZ) T[k] -= KOZ[k]; const s = Sg.guc(Guc.isle(b, T)); return o => { const Q = Object.assign({}, T); for (const k in o || {}) Q[k] = (Q[k] || 0) + o[k]; return Math.max(0, Sg.guc(Guc.isle(b, Q)) - s); };
  },
  /** [{k, ad, im, g, sende, ust, alt, renk}], güçlüden zayıfa */
  liste(t) {
    const S = G.S; let L = [];
    if (t === 'pet') {
      L = Guclu.petler().map(([i, p, g]) => ({ k: 'p' + i, i, p, ad: p.ad, g, sende: 1, ust: i === S.pet, alt: _t('23zsafe', '{0} · {1}. seviye', RAR[p.ra].ad, sev(p.lv)), c: RAR[p.ra].c }));
      /* olmayanlar, en iyi yoldaşının seviyesinde ölçülür */
      const lv = Math.max(1, Math.floor(S.lvl * .3), ...S.pets.map(p => p.lv)), b = Guclu.petsiz(), var_ = new Set(S.pets.map(p => p.ad)), ek = (p, x) => { if (var_.has(p.ad)) return; const q = Object.assign({}, p, { lv }), g = Guclu.olc(S => { const a = S.pets, h = S.pet; S.pets = [...a, q]; S.pet = a.length; return () => { S.pets = a; S.pet = h; }; }) - b; L.push({ k: (x ? 'd' + x.k : 'y' + p.ad), p: q, x, ad: p.ad, g: Math.max(0, g), alt: RAR[p.ra].ad + ' · ' + EL[p.el].ad, c: RAR[p.ra].c, yol: x ? Dolap.yol('pet', x.k) : [p.secret ? _t('7n7hd6v', 'Gizli yoldaş. Dünyanın kenarında bir sır saklı') : _t('a72y3kh', 'Umay’ın rüya yumurtasından çıkar')] }); };
      for (const x of SUS.pet) ek(x.p, x); for (const p of PETS0) ek(p);
    } else {
      const f = this.kat(t); for (const q of Dolap.liste(t)) { if (!q.k) continue; const o = q.dk ? SOZ[t + ':' + q.k]?.o : q.o; L.push({ k: q.k, q, ad: q.ad, g: f(o), sende: !!q.sende, ust: q.k === Dolap.ust(t) && !(t === 'binek' && S.mt >= YILB), alt: o ? Guc.kisa(o, 2) : '', c: t === 'binek' ? '#8fd4ff' : [].concat(q.c || '#e3b04b')[0], yol: q.sende ? null : Dolap.yol(t, q.k) }); }
      if (t === 'binek') Yilki.d.L.forEach((a, j) => L.push({ k: 'at' + j, j, ad: a.ad, g: f(Yilki.katki(a)), sende: 1, ust: S.mt >= YILB && Yilki.d.s === j, alt: _t('cjvtqmc', 'Ağılındaki at · {0}', Guc.kisa(Yilki.katki(a), 1)), c: '#c8a878' }));
    }
    const en = Math.max(1, ...L.map(q => q.g)); for (const q of L) { q.o = q.g / en; q.s = DSN.findIndex(d => q.o >= d[3]); } return L.sort((a, b) => b.g - a.g || (b.sende ? 1 : 0) - (a.sende ? 1 : 0));
  },
  resim(t, q) { return t === 'pet' ? `<img alt="" src="${Icon.pet(G.petG(q.p))}">` : t === 'binek' ? `<img alt="" src="${Icon.mob(q.q ? q.k : 'y' + Yilki.d.L[q.j].c)}">` : susIc(t, q.q); },
  sec(U_, L) { const t = U_.tab, k = U_.st['d_' + t]; return L.find(q => q.k === k) || L.find(q => q.ust) || L[0]; }
};
PAN.derece = {
  ad: _t('tsn2dbl', 'Güç Sıralaması'), st: 1, tabs: DTR.map(q => [q[0], q[1]]),
  body(U_) {
    const t = U_.tab, L = Derece.liste(t), x = Derece.sec(U_, L); if (!x) return `<p class="note">${_t('krkyeqq', 'Burada henüz bir şey yok.')}</p>`; const gz = U_.st.dy, n = L.filter(q => q.sende).length;
    const sat = q => `<div class="${q === x ? 'sel' : ''} ${q.ust ? 'on' : ''} ${q.sende ? '' : 'yok'}" style="--rc:${q.c};--gc:${DSN[q.s][2]};--k:${q.o.toFixed(3)}"><button class="gpb" data-a="drsec" data-v="${q.k}" aria-pressed="${q === x}">${Derece.resim(t, q)}<span><b>${esc(q.ad)}</b><small>${q.alt}</small><u><i></i></u></span><span class="gps"><b>+${Sg.kisa(q.g)}</b><small>${_t('z30fznn', 'SG')}</small></span></button>${q.ust ? `<span class="gyz">${t === 'pet' ? _t('1grhrbv', 'Yanında') : _t('hcihxcr', 'Üstünde')}</span>` : q.sende ? `<button class="btn sec" data-a="drtak" data-v="${q.k}">${t === 'pet' ? _t('8lj7hzl', 'Yanıma al') : t === 'binek' ? _t('80m72oa', 'Bin') : _t('hznuppt', 'Kuşan')}</button>` : `<span class="gyz yk">${_t('ri9jfm3', 'Sende yok')}</span>`}</div>`;
    return `${Guclu.dug(t)}<p class="note">${_t('njx3ns5', 'En güçlüden zayıfa. {0} / {1} tanesi sende. Birine dokun, yukarıda gör.', n, L.length)}</p><div class="det drd" style="--gc:${DSN[x.s][2]}"><h4><em>${DSN[x.s][0]}</em>${esc(x.ad)}</h4><p>${_t('cp5wyfa', '{0} sınıf · SG’ye <b {1}>+{2}</b> katar', DSN[x.s][1], ` class="up"`, Sg.kisa(x.g))}</p>${x.sende ? '' : `<h5>${_t('8mpy99f', 'Nasıl alınır')}</h5><ul>${(x.yol || []).map(y => `<li>${y}</li>`).join('')}</ul>`}</div><div class="row"><button class="btn sec" data-a="drgiz" aria-pressed="${!!gz}">${gz ? _t('q0qh4t6', 'Hepsini göster') : _t('gk6gfo7', 'Yalnız bendekiler')}</button></div>${DSN.map((d, i) => { const Q = L.filter(q => q.s === i && (q.sende || !gz)); return Q.length ? `<h3 class="drb" style="--gc:${d[2]}"><em>${d[0]}</em>${d[1]}<small>${Q.length}</small></h3><div class="gpl">${Q.map(sat).join('')}</div>` : ''; }).join('')}`;
  },
  /** yazı ayakları örtmesin: görüntü biraz küçülür, yukarı kayar */
  stage(U_) { return this.sahne(U_); },
  sahne(U_) {
    const t = U_.tab, L = Derece.liste(t), x = Derece.sec(U_, L); if (!x) return heroStage(); const al = x.sende ? _t('iq23ium', '{0} · +{1} SG', DSN[x.s][1], Sg.kisa(x.g)) : _t('ri9jfm3', 'Sende yok');
    if (t === 'pet') return [Stage.pet(G.petG(x.p)), { h: 1.35, w: 1.3, c: EL[x.p.el].c, yaw: .4 }, x.ad, al];
    if (x.j !== undefined) { const c = Yilki.d.L[x.j].c; return [Stage.mount('y' + c), { h: 3, w: 3.3, c: RAR[DON[c].n].c, yaw: .7 }, x.ad, al]; }
    const s = PAN.dolap.stage({ tab: t, st: { ['k_' + t]: x.k, dn: t === 'binek' ? undefined : { [t]: x.k } } }); s[2] = x.ad; s[3] = al; return s;
  }
};
Object.assign(ACT, {
  drsec(v, U_) { U_.st['d_' + U_.tab] = v; Snd.fx('ui'); UI.redraw(1); $('.pb').scrollTop = 0; },
  drgiz(v, U_) { U_.st.dy = !U_.st.dy; UI.redraw(); },
  drtak(v, U_) {
    const t = U_.tab, S = G.S, q = Derece.liste(t).find(q => q.k === v), o = G.power(); if (!q?.sende) return; U_.st['d_' + t] = undefined;
    if (t === 'pet') S.pet = q.i; else if (q.j !== undefined) { Yilki.d.s = q.j; S.mt = YILB + Yilki.d.L[q.j].c; } else Dolap.tak(t, q.k);
    G.recalc(); G.look(); const f = G.power() - o; Snd.fx('open', .7); UI.toast(_t('zea056j', '{0} seçildi{1}', q.ad, Math.abs(f) > 1 ? _t('aqgfgi2', ', SG {0}{1}', f > 0 ? '+' : '−', Sg.kisa(Math.abs(f))) : ''), f >= 0 ? 'good' : ''); G.save(1); UI.redraw(1); if (Stage.o) Stage.fl = .5;
  }
});
SIC.derece = Object.fromEntries(DTR.map(q => [q[0], q[2]]));
SYF.splice(SYF.findIndex(s => s.k === 'unvan'), 0, { k: 'derece', b: 'kahraman', ad: _t('tsn2dbl', 'Güç Sıralaması'), ic: 'tac', r: 36, s: DTR.map(q => ['derece', q[0], q[1], q[2]]), c: () => _t('0tvh2ei', 'En güçlü yoldaş, kanat, binek') });
