'use strict';
/* ==================== ARMAĞANLAR ==================== */
/* Tek sayfada: hoş geldin bohçası, seviye sandıkları, günlük giriş, ilk yükleme armağanı, armağan kodu.
   Hepsinde ne çıkacağı açmadan yazar. Sayaç yok, kaçırınca yanan bir şey yok. Kayıttaki yeri S.pkt. */
const HOSG = [['slh', 2], ['iksir', 20], ['toz', 4], ['xp', 60], ['yum', 1]];
const SVS = [
  [5, [['altin', 800], ['iksir', 5], ['toz', 2]]], [10, [['tkm', 'z'], ['mus', 1]]], [15, [['akce', 30], ['toz', 4]]], [20, [['tkm', 'b'], ['tamga', 40]]], [25, [['yum', 1], ['akce', 40]]], [30, [['tkm', 'z'], ['mus', 2]]],
  [35, [['akce', 50], ['toz', 6]]], [40, [['tkm', 'b'], ['tamga', 80]]], [45, [['yum', 1], ['mus', 2]]], [50, [['tkm', 'z'], ['akce', 75]]], [55, [['tkm', 'b'], ['toz', 10]]], [60, [['akce', 150], ['mus', 4], ['tamga', 150]]],
  [66, [['tkm', 'z'], ['toz', 12]]], [72, [['yum', 1], ['akce', 100]]], [78, [['tkm', 'b'], ['mus', 4]]], [84, [['akce', 125], ['toz', 16]]], [90, [['tkm', 'z'], ['yum', 1]]], [95, [['tkm', 'b'], ['mus', 5]]], [100, [['akce', 500], ['mus', 7], ['tamga', 500]]]
];
/** ilk yükleme: tutar fark etmez, üç ayrı günde alınır, süresi dolmaz */
const ILKA = [[['silah', 'bahar'], ['xp', 60]], [['goz', 1], ['iz', 'altin']], [['aura', 'kor'], ['mus', 3], ['yum', 1]]];
/** armağan kodları: burada yalnız özetleri durur, kodu dostların birbirine söyler */
const KODL = { 1479669499: [['toz', 5], ['tamga', 40], ['tas', 3]], 696161577: [['yum', 1], ['iksir', 10], ['akce', 50]] };

const Arma = {
  get d() { const S = G.S, d = S.pkt && typeof S.pkt === 'object' ? S.pkt : (S.pkt = {}); for (const k of ['sv', 'kod', 'ilk']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; return d; },
  ver(L, ad) { const A = L.map(([t, v]) => Dukkan.ver(t, v, 1) || odAd([t, v])); UI.banner(ad, A.join(' · ')); Snd.fx('rare'); Fx.pillar(G.pl.pos, 2, 14, '#ffd46a', 1.4); UI.dirty = 1; G.look(); G.save(1); return A; },
  hosVar() { return !this.d.hos; }, hosAl() { if (this.d.hos) return 0; this.d.hos = 1; this.ver(HOSG, _t('pyap5j3', 'Hoş geldin bohçası')); return 1; },
  svVar() { const S = G.S; return SVS.filter(([l]) => S.lvl >= l && !this.d.sv[l]); }, svAl(l) { const q = SVS.find(x => x[0] === +l); if (!q || G.S.lvl < q[0] || this.d.sv[l]) return 0; this.d.sv[l] = 1; this.ver(q[1], _t('re9wdgd', '{0}. seviye sandığı', sev(q[0]))); return 1; },
  girVar() { const g = Etk.s.gir; return !g || g.d !== gunK(); },
  /** 0: daha yükleme yok, -1: hepsi alındı, 1: alınabilir, 2: yarın */
  ilkDur() { const d = this.d.ilk; return (d.n | 0) > 2 ? -1 : !Dukkan.d.ilk ? 0 : d.g === gunK() ? 2 : 1; },
  ilkAl() { if (this.ilkDur() !== 1) return 0; const d = this.d.ilk, n = d.n | 0; d.n = n + 1; d.g = gunK(); this.ver(ILKA[n], _t('uazgg74', 'İlk yükleme armağanı, {0}. gün', n + 1)); return 1; },
  kod(m) { const k = hashStr(String(m).trim().toLocaleUpperCase(DIL).replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '')), L = KODL[k]; if (!L) return _t('dmb4inc', 'Bu kod tanınmadı. Harfleri yeniden dene.'); if (this.d.kod[k]) return _t('rcxijlf', 'Bu kodu daha önce kullandın.'); this.d.kod[k] = 1; this.ver(L, _t('smmsvs3', 'Armağan kodu açıldı')); return ''; },
  isikla() { UI.dirty = 1; },
  isik() { return this.hosVar() || this.girVar() || this.svVar().length > 0 || this.ilkDur() === 1 || Sen.isik() || Nvz.isik(); },
  /** toplayabildiği her şeyi toplar, kaç şey aldığını döndürür */
  topla() {
    let n = 0; const b = UI.banner; UI.banner = () => { }; try {
      n += this.hosAl(); for (const [l] of this.svVar()) n += this.svAl(l); if (this.girVar()) { Etk.girAl(); n++; } n += this.ilkAl(); if (Kule.gunVar()) { Kule.gunAl(); n++; } if (Tug.al()) n++; for (const i of Oba.hazir()) { Oba.al(i); n++; }
      const D = Dukkan; if (D.ayVar()) { D.ayAl(); n++; } if (D.vipVar()) { D.vipAl(); n++; } { const g = D.gun; g.p.forEach((p, i) => { if (p >= g.n[i] && !g.a[i]) { D.gunAl(i); n++; } }); if (D.gunSon(g)) { D.gunAl('son'); n++; } } { const h = D.hft; h.i.forEach((_, i) => { n += D.hftAl(i); }); n += D.hftAl('son'); } n += Avs.al(1); if (D.yolVar()) { D.yolAl(); n++; } n += Bugun.topla(); if (Sen.acik()) n += Sen.al(); if (Nvz.acik()) n += Nvz.al();
    } finally { UI.banner = b; } return n;
  }
};
/** armağan kutucukları */
const armK = L => L.map(o => `<span>${HRS[o[0]] ? hrsR(o[0]) : odIc(o)}<i>${odAd(o)}</i></span>`).join('');
PAN.hediye = {
  ad: _t('jx9nte3', 'Armağanlar'), get tabs() { return [['arma', _t('jx9nte3', 'Armağanlar')], ['giris', _t('f2k0z8h', 'Her gün')], ...(Sen.acik() ? [['nar', _t('fjur1of', 'Nardugan')]] : []), ...(Nvz.acik() ? [['nev', _t('jc1jvo7', 'Nevruz')]] : []), ['ilk', _t('ibaldkb', 'İlk yükleme')]]; },
  body(U_) {
    const S = G.S, d = Arma.d, t = U_.tab; if (t === 'nar') return Sen.sayfa(); if (t === 'nev') return Nvz.sayfa();
    if (t === 'giris') { const g = Etk.s.gir || { n: 0 }, al = g.d === gunK(), i = al ? (g.n - 1) % 7 : g.n % 7; return `<h3>${_t('xaecvuz', 'Her gün bir armağan')}</h3><p class="note">${_t('6hmbwja', 'Gün atlasan da sıran bozulmaz. Yedinci gün en büyüğü gelir.')}</p><div class="gir">${GIR.map((L, k) => `<div class="${k < i || (k === i && al) ? 'al' : ''} ${k === i && !al ? 'on' : ''} ${k === 6 ? 'buy' : ''}">${_t('oa664za', '<b>{0}. gün</b>{1}', k + 1, armK(L.map(o => o[0] === 'altin' ? ['altin', o[1] + S.lvl * 25] : o)))}</div>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn gold" data-a="gir" ${al ? 'disabled' : ''}>${al ? _t('oj4s3s7', 'Yarın yine gel') : _t('5e0sroh', 'Bugünkünü al')}</button></div>`; }
    if (t === 'ilk') { const q = Arma.ilkDur(), n = d.ilk.n | 0; return `<h3>${_t('e574yds', 'İlk yüklemeye armağan')}</h3><p>${_t('q9yypex', 'İlk alışverişinde tutarı ne olursa olsun bu üç armağan da senin olur. Üç ayrı günde alırsın, süresi hiç dolmaz.')}</p><div class="gir uc">${ILKA.map((L, k) => `<div class="${k < n ? 'al' : k === n && q === 1 ? 'on' : ''}">${_t('oa664za', '<b>{0}. gün</b>{1}', k + 1, armK(L))}</div>`).join('')}</div><div class="row" style="margin-top:14px">${q === 0 ? `<button class="btn" data-a="dukkana" data-v="akce">${_t('2d3y4ye', 'Dükkâna bak')}</button>` : `<button class="btn gold" data-a="pkilk" ${q === 1 ? '' : 'disabled'}>${q === 1 ? _t('wiyqvj7', '{0}. günü al', n + 1) : q === 2 ? _t('oj4s3s7', 'Yarın yine gel') : _t('drxsnst', 'Hepsi sende')}</button>`}</div><p class="note">${_t('h5c160y', 'Bu armağanların hiçbiri sınıf takımı, ulu eşya ya da boss kanadı değil; onlar yalnız oynayarak kazanılır.')}</p>${DENE}`; }
    const V = Arma.svVar(), s = SVS.find(([l]) => S.lvl < l), hz = Arma.isik();
    return `${hz ? `<div class="row" style="margin-bottom:12px"><button class="btn gold" data-a="pktop">${_t('bnj8f59', 'Hepsini topla')}</button></div>` : ''}${d.hos ? '' : `<div class="det pkh">${smR('bohca', 'sbg')}<h4>${_t('pyap5j3', 'Hoş geldin bohçası')}</h4><p class="note">${_t('96vl9f9', 'Herkese bir kez, parasız.')}</p><div class="arm">${armK(HOSG)}</div><div class="row"><button class="btn gold" data-a="pkhos">${_t('tl95why', 'Bohçayı aç')}</button></div></div>`}
<h3>${_t('o7oi2qm', 'Seviye sandıkları')}</h3><p class="note">${_t('fwtkll9', '{0}İçinde ne olduğu açmadan yazar.', s ? `${_t('bnst7q5', 'Sıradaki sandık {0}. seviyede.', sev(s[0]))} ` : `${_t('djtb9kp', 'Bütün sandıklara ulaştın.')} `)}</p>${(() => { const kt = ([l, L]) => { const a = d.sv[l], v = S.lvl >= l; return `<div class="${a ? 'al' : v ? 'on' : ''}">${smR('sandik' + (l < 15 ? 1 : l < 45 ? 2 : 3), 'sbg')}<b>${sev(l)}<small>${_t('q8d8axe', 'seviye')}</small></b><div class="arm">${armK(L)}</div>${a ? _t('iqy4z73', '<em>Alındı</em>') : v ? `<button class="btn gold" data-a="pksv" data-v="${l}">${_t('00wq95t', 'Aç')}</button>` : _t('u206qpg', '<em>{0} seviye kaldı</em>', sev(l) - S.sv)}</div>`; }, hz = SVS.filter(q => S.lvl >= q[0] && !d.sv[q[0]]), ge = SVS.filter(q => S.lvl < q[0]), al = SVS.filter(q => d.sv[q[0]]), u = [...hz, ...ge.slice(0, 1)], kp = (k, ad, L) => L.length ? `<details class="kat" ${UI.ac(k)}><summary>${ad} <small>${L.length}</small></summary><div class="svs">${L.map(kt).join('')}</div></details>` : ''; return `${u.length ? `<div class="svs">${u.map(kt).join('')}</div>` : ''}${kp('svg', _t('dcnc7xh', 'Sonraki sandıklar'), ge.slice(1))}${kp('sva', _t('p0u2975', 'Açtığın sandıklar'), al)}`; })()}
<h3>${_t('3q9hva1', 'Armağan kodu')}</h3><p class="note">${_t('c4c2kji', 'Dostundan ya da güncelleme notlarından bir kod aldıysan buraya yaz.')}</p><form class="nform pkod"><input maxlength="24" placeholder="${_t('bv2wm7k', 'Kodun')}" aria-label="${_t('3q9hva1', 'Armağan kodu')}" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn sec">${_t('00wq95t', 'Aç')}</button></form>${U_.st.km ? `<p class="yet" role="status">${esc(U_.st.km)}</p>` : ''}`;
  },
  after(U_, b) { const f = $('.pkod', b); if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value; if (!v.trim()) return; U_.st.km = Arma.kod(v) || _t('blrf6aa', 'Kod açıldı, armağanların çantanda.'); UI.redraw(1); }; }
};
Object.assign(ACT, {
  pkhos() { Arma.hosAl(); UI.redraw(1); }, pksv(v) { Arma.svAl(v); UI.redraw(1); }, pkilk() { Arma.ilkAl(); UI.redraw(1); }, pktop() { const n = Arma.topla(); UI.toast(n ? _t('aofi5c7', '{0} armağan toplandı', n) : _t('9h3ochi', 'Toplanacak bir şey kalmadı'), n ? 'good' : ''); UI.redraw(1); }, armaga(v) { UI.open('hediye', v || undefined); }
});
