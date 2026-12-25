'use strict';
/* ==================== KANAT BİÇİMLERİ ==================== */
/* Her kanadın yıldızla açılan öteki biçimleri vardır: 20. yıldızda ikinci, 40. yıldızda ulu biçim. Kızıl Anka, Ejder Kanadı ve
   Karanlık Lord'un ayrıca yeni bir yorumu daha var, o 10. yıldızda açılır. Açılan biçim kendiliğinden takılır, Kanatlarım
   sayfasından eskisine dönülebilir. Nardugan, Nevruz, VIP ve kurucu kanatları da burada. */
{
  const K = [
    { k: 'nardugan', ad: _t('ftdh3tz', 'Uzun Gece Kanadı'), c: ['#ff5a6a', '#fff0d0', 0], kz: _t('yj8enix', 'Satılmaz. Nardugan ganimetidir.'), s: _t('0a43v13', 'En uzun gecenin sonunda doğan güneşin kanadı. Çıngırakları kar yağarken çalar.') },
    { k: 'nevruz', ad: _t('ncbdw34', 'Çiçek Kanadı'), c: ['#ff9ad0', '#e8ffd0', 0], kz: _t('xbg7pqp', 'Nevruz’da Ulukayın’a 400 çiçek asana gelir'), s: _t('mpahsza', 'Badem dallarından örülmüş. Her çırpışta yaprak döker, hiç solmaz.') },
    { k: 'vip', ad: _t('hqcasqk', 'Mor Yıldız Kanadı'), c: ['#c79aff', '#fff2c8', 0], kz: _t('ku0zi8s', 'VIP 6 armağanı'), s: _t('0ir2ksc', 'Ametist tüyler, altın damarlar. Gece göğünde bir takımyıldız gibi açılır.') },
    { k: 'gm', ad: _t('9l2729w', 'Kurucu Kanadı'), c: ['#ffe9a0', '#ffffff', 0], kz: _t('cqgdq20', 'Yalnız kurucularda bulunur'), s: _t('xsf2g2m', 'Dünyayı kuranların kanadı. Tüylerinin arasından ışık sızar.') }
  ];
  for (const x of K) SUS.kanat.push(Object.assign({ f: 0 }, x));
  SUS.kost.push({ k: 'simurg', ad: _t('7q8g61i', 'Simurg Hanı'), f: 1480, s: _t('ns2xabw', 'Göğün en yaşlı kuşundan kalan tüyler. Omuzları kanat gibi açılır, her adımda kor saçar.') },
    { k: 'gm', ad: _t('4c7naxo', 'Kurucu Zırhı'), f: 0, kz: _t('cqgdq20', 'Yalnız kurucularda bulunur'), s: _t('aozkl25', 'Dünyayı kuranların ak altın zırhı. Göğsünde küçük bir güneş durur.') });
  Object.assign(SOZ, {
    'kost:simurg': { o: { atk: 8, crit: 3, kh: 12, hp: 5 } }, 'kost:gm': { o: { atk: 30, def: 30, hp: 40, crit: 10, kh: 50, spd: 8 } },
    'kanat:nardugan': { o: { hp: 5, xp: 8, au: 8 } }, 'kanat:nevruz': { o: { hp: 7, spd: 5, ch: 60 } },
    'kanat:vip': { o: { atk: 7, crit: 3, hp: 4, spd: 4 } }, 'kanat:gm': { o: { atk: 25, crit: 10, kh: 40, hp: 25, def: 20, spd: 10 } }
  });
  KANK.nardugan = { o: 1.2, n: 60, y: _t('3ghkjhr', 'Nardugan’da Boss Adası, dünya bossları ve armağan gecesi') };
  NVY.push([400, [['kanat', 'nevruz']]]);
  const yl = Dolap.yol; Dolap.yol = function (t, k) { return t === 'kanat' && k !== 'b0' && !KANK[k] ? [susOf(t, k).kz] : yl.call(this, t, k); };
  const vr = Dukkan.var_; Dukkan.var_ = function (t, k) { return k === 'gm' && (t === 'kanat' || t === 'kost') ? !!Gm.mod : vr.call(this, t, k); };
  const ls = Dolap.liste; Dolap.liste = function (t) { const L = ls.call(this, t); return !Gm.mod ? L.filter(q => q.k !== 'gm') : L; };
  const sv = Sen.ver; Sen.ver = function (n, P) { const r = sv.call(this, n, P); if (this.acik() && n) Gan.telek('nardugan'); return r; };
}
const Bicim = {
  AD: { '': _t('0apbirg', 'İlk biçim'), y: _t('bgjlm8k', 'Yeni yorum'), 2: _t('h0oy3tx', 'İkinci biçim'), 3: _t('voq1vez', 'Ulu biçim') }, B: { '': 0, y: 1, 2: 2, 3: 4 },
  /** kanadın rengi → açılabilen biçimler */
  L(c) { const q = KNF[kanatM(c)] || ''; return ['', ...(q.includes('y') ? ['y'] : []), ...(q.includes('2') ? ['2', '3'] : [])]; },
  c0: k => k === 'b0' ? BKAN : susOf('kanat', k)?.c,
  acik(b) { return Gm.mod || Gelis.basamak('kanat') >= this.B[b]; },
  sec(k) { const b = String(Dukkan.d?.kb?.[k] ?? ''), c = this.c0(k); return c && b && this.L(c).includes(b) && this.acik(b) ? b : ''; },
  /** kanadın çizileceği renk dizisi, seçili biçimiyle */
  c(k, b = this.sec(k)) { const c = this.c0(k); return c ? b ? [c[0], c[1], c[2], c[3] || 0, b] : c : null; },
  tak(k, b) { if (!this.acik(b)) return 0; const d = Dukkan.d; if (!d.kb || typeof d.kb !== 'object') d.kb = {}; if (b) d.kb[k] = b; else delete d.kb[k]; return 1; },
  /** yıldız basamağı atlayınca yeni açılan biçim üstündeki kanada takılır */
  basamak(o, n) { const k = Dolap.ust('kanat'), c = k && this.c0(k); if (!c) return; const b = this.L(c).filter(q => this.B[q] > o && this.B[q] <= n).pop(); if (!b || !this.tak(k, b)) return; G.look(); setTimeout(() => UI.toast(_t('d72k8ji', '{0} açıldı. Kanatlarım sayfasından değiştirebilirsin', this.AD[b]), 'good'), 2400); },
  res: (k, b) => rsm('k_' + k + (b ? '_' + b : '')),
  kart(k, s) {
    const c = this.c0(k), L = c ? this.L(c) : []; if (L.length < 2) return ''; const v = s ?? this.sec(k);
    return `<h5>${_t('s4bmys6', 'Biçimi')}</h5><div class="bcm">${L.map(b => { const a = this.acik(b), r = this.res(k, b); return `<button data-a="dlbic" data-v="${b}" class="${b === v ? 'sel' : ''} ${a ? '' : 'yok'}" aria-pressed="${b === v}">${r ? `<img alt="" src="${r}">` : ''}<b>${this.AD[b]}</b><small>${a ? b === this.sec(k) ? _t('xm5wele', 'Seçili') : _t('fn6r5l3', 'Açık') : _t('m8rh90p', '{0}. yıldızda', this.B[b] * 10)}</small></button>`; }).join('')}</div>`;
  }
};
{
  const su = Dukkan.sus; Dukkan.sus = function () { const X = su.call(this), t = this.d.tak, S = G.S; if (X.kn) X.kn = Bicim.c(t.kanat); else if (S.wing && S.wst !== 9) X.kn = Bicim.c('b0'); return X; };
  const go = Dolap.gorunus; Dolap.gorunus = function (s) { const p = go.call(this, s), k = s.dn && 'kanat' in s.dn ? s.dn.kanat : null; if (k) p.wn = Bicim.c(k, s.bc && s.bc[0] === k ? s.bc[1] : undefined).slice(); if (p.wn) p.wn[3] = Gelis.basamak('kanat'); return p; };
  const bs = Gelis.besle; Gelis.besle = function (k, cok) { const o = this.basamak(k), r = bs.call(this, k, cok), n = this.basamak(k); if (k === 'kanat' && n > o) Bicim.basamak(o, n); return r; };
  Object.assign(ACT, {
    dlbic(v, U_) { const k = Dolap.secili(U_), s = U_.st; s.k_kanat = k; if (Bicim.acik(v) && (k === 'b0' ? G.S.wing : Dukkan.var_('kanat', k))) { Bicim.tak(k, v); s.bc = null; G.look(); G.save(); Snd.fx('open', .7); } else UI.toast(Bicim.acik(v) ? _t('ewo5gv4', 'Önce kanadı kazan, şimdilik üstünde dene') : _t('y96q921', '{0}. kanat yıldızında açılır, şimdilik üstünde dene', Bicim.B[v] * 10)); (s.dn = s.dn || {}).kanat = k; s.bc = [k, v]; s.cn = 1; UI.redraw(1); }
  });
}
