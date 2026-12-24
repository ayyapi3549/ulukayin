'use strict';
/* ==================== ARMAĞANLAR ==================== */
/* Tek sayfada: hoş geldin bohçası, seviye sandıkları, günlük giriş, ilk yükleme armağanı, armağan kodu.
   Hepsinde ne çıkacağı açmadan yazar. Sayaç yok, kaçırınca yanan bir şey yok. Kayıttaki yeri S.pkt. */
const HOSG = [['slh', 2], ['iksir', 20], ['toz', 4], ['xp', 60], ['yum', 1]];
const SVS = [
  [5, [['altin', 800], ['iksir', 5], ['toz', 2]]], [10, [['tkm', 'z'], ['mus', 2]]], [15, [['akce', 60], ['toz', 4]]], [20, [['tkm', 'b'], ['tamga', 40]]], [25, [['yum', 1], ['akce', 80]]], [30, [['tkm', 'z'], ['mus', 3]]],
  [35, [['akce', 100], ['toz', 6]]], [40, [['tkm', 'b'], ['tamga', 80]]], [45, [['yum', 2], ['mus', 4]]], [50, [['tkm', 'z'], ['akce', 150]]], [55, [['tkm', 'b'], ['toz', 10]]], [60, [['akce', 300], ['mus', 6], ['tamga', 150]]],
  [66, [['tkm', 'z'], ['toz', 12]]], [72, [['yum', 2], ['akce', 200]]], [78, [['tkm', 'b'], ['mus', 6]]], [84, [['akce', 250], ['toz', 16]]], [90, [['tkm', 'z'], ['yum', 3]]], [95, [['tkm', 'b'], ['mus', 8]]], [100, [['akce', 1000], ['mus', 12], ['tamga', 500]]]
];
/** ilk yükleme: tutar fark etmez, üç ayrı günde alınır, süresi dolmaz */
const ILKA = [[['silah', 'bahar'], ['xp', 60]], [['goz', 1], ['iz', 'altin']], [['aura', 'kor'], ['mus', 3], ['yum', 1]]];
/** armağan kodları: burada yalnız özetleri durur, kodu dostların birbirine söyler */
const KODL = { 1479669499: [['toz', 5], ['tamga', 40], ['tas', 3]], 696161577: [['yum', 1], ['iksir', 10], ['akce', 50]] };

const Arma = {
  get d() { const S = G.S, d = S.pkt && typeof S.pkt === 'object' ? S.pkt : (S.pkt = {}); for (const k of ['sv', 'kod', 'ilk']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; return d; },
  ver(L, ad) { const A = L.map(([t, v]) => Dukkan.ver(t, v, 1) || odAd([t, v])); UI.banner(ad, A.join(' · ')); Snd.fx('rare'); Fx.pillar(G.pl.pos, 2, 14, '#ffd46a', 1.4); UI.dirty = 1; G.look(); G.save(1); return A; },
  hosVar() { return !this.d.hos; }, hosAl() { if (this.d.hos) return 0; this.d.hos = 1; this.ver(HOSG, 'Hoş geldin bohçası'); return 1; },
  svVar() { const S = G.S; return SVS.filter(([l]) => S.lvl >= l && !this.d.sv[l]); }, svAl(l) { const q = SVS.find(x => x[0] === +l); if (!q || G.S.lvl < q[0] || this.d.sv[l]) return 0; this.d.sv[l] = 1; this.ver(q[1], sev(q[0]) + '. seviye sandığı'); return 1; },
  girVar() { const g = Etk.s.gir; return !g || g.d !== gunK(); },
  /** 0: daha yükleme yok, -1: hepsi alındı, 1: alınabilir, 2: yarın */
  ilkDur() { const d = this.d.ilk; return (d.n | 0) > 2 ? -1 : !Dukkan.d.ilk ? 0 : d.g === gunK() ? 2 : 1; },
  ilkAl() { if (this.ilkDur() !== 1) return 0; const d = this.d.ilk, n = d.n | 0; d.n = n + 1; d.g = gunK(); this.ver(ILKA[n], 'İlk yükleme armağanı, ' + (n + 1) + '. gün'); return 1; },
  kod(m) { const k = hashStr(String(m).trim().toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '')), L = KODL[k]; if (!L) return 'Bu kod tanınmadı. Harfleri yeniden dene.'; if (this.d.kod[k]) return 'Bu kodu daha önce kullandın.'; this.d.kod[k] = 1; this.ver(L, 'Armağan kodu açıldı'); return ''; },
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
  ad: 'Armağanlar', get tabs() { return [['arma', 'Armağanlar'], ['giris', 'Her gün'], ...(Sen.acik() ? [['nar', 'Nardugan']] : []), ...(Nvz.acik() ? [['nev', 'Nevruz']] : []), ['ilk', 'İlk yükleme']]; },
  body(U_) {
    const S = G.S, d = Arma.d, t = U_.tab; if (t === 'nar') return Sen.sayfa(); if (t === 'nev') return Nvz.sayfa();
    if (t === 'giris') { const g = Etk.s.gir || { n: 0 }, al = g.d === gunK(), i = al ? (g.n - 1) % 7 : g.n % 7; return `<h3>Her gün bir armağan</h3><p class="note">Gün atlasan da sıran bozulmaz. Yedinci gün en büyüğü gelir.</p><div class="gir">${GIR.map((L, k) => `<div class="${k < i || (k === i && al) ? 'al' : ''} ${k === i && !al ? 'on' : ''} ${k === 6 ? 'buy' : ''}"><b>${k + 1}. gün</b>${armK(L.map(o => o[0] === 'altin' ? ['altin', o[1] + S.lvl * 25] : o))}</div>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn gold" data-a="gir" ${al ? 'disabled' : ''}>${al ? 'Yarın yine gel' : 'Bugünkünü al'}</button></div>`; }
    if (t === 'ilk') { const q = Arma.ilkDur(), n = d.ilk.n | 0; return `<h3>İlk yüklemeye armağan</h3><p>İlk alışverişinde tutarı ne olursa olsun bu üç armağan da senin olur. Üç ayrı günde alırsın, süresi hiç dolmaz.</p><div class="gir uc">${ILKA.map((L, k) => `<div class="${k < n ? 'al' : k === n && q === 1 ? 'on' : ''}"><b>${k + 1}. gün</b>${armK(L)}</div>`).join('')}</div><div class="row" style="margin-top:14px">${q === 0 ? '<button class="btn" data-a="dukkana" data-v="akce">Dükkâna bak</button>' : `<button class="btn gold" data-a="pkilk" ${q === 1 ? '' : 'disabled'}>${q === 1 ? n + 1 + '. günü al' : q === 2 ? 'Yarın yine gel' : 'Hepsi sende'}</button>`}</div><p class="note">Bu armağanların hiçbiri sınıf takımı, ulu eşya ya da boss kanadı değil; onlar yalnız oynayarak kazanılır.</p>${DENE}`; }
    const V = Arma.svVar(), s = SVS.find(([l]) => S.lvl < l), hz = Arma.isik();
    return `${hz ? '<div class="row" style="margin-bottom:12px"><button class="btn gold" data-a="pktop">Hepsini topla</button></div>' : ''}${d.hos ? '' : `<div class="det pkh">${smR('bohca', 'sbg')}<h4>Hoş geldin bohçası</h4><p class="note">Herkese bir kez, parasız.</p><div class="arm">${armK(HOSG)}</div><div class="row"><button class="btn gold" data-a="pkhos">Bohçayı aç</button></div></div>`}
<h3>Seviye sandıkları</h3><p class="note">${s ? 'Sıradaki sandık ' + sev(s[0]) + '. seviyede. ' : 'Bütün sandıklara ulaştın. '}İçinde ne olduğu açmadan yazar.</p>${(() => { const kt = ([l, L]) => { const a = d.sv[l], v = S.lvl >= l; return `<div class="${a ? 'al' : v ? 'on' : ''}">${smR('sandik' + (l < 15 ? 1 : l < 45 ? 2 : 3), 'sbg')}<b>${sev(l)}<small>seviye</small></b><div class="arm">${armK(L)}</div>${a ? '<em>Alındı</em>' : v ? `<button class="btn gold" data-a="pksv" data-v="${l}">Aç</button>` : `<em>${sev(l) - S.sv} seviye kaldı</em>`}</div>`; }, hz = SVS.filter(q => S.lvl >= q[0] && !d.sv[q[0]]), ge = SVS.filter(q => S.lvl < q[0]), al = SVS.filter(q => d.sv[q[0]]), u = [...hz, ...ge.slice(0, 1)], kp = (k, ad, L) => L.length ? `<details class="kat" ${UI.ac(k)}><summary>${ad} <small>${L.length}</small></summary><div class="svs">${L.map(kt).join('')}</div></details>` : ''; return `${u.length ? `<div class="svs">${u.map(kt).join('')}</div>` : ''}${kp('svg', 'Sonraki sandıklar', ge.slice(1))}${kp('sva', 'Açtığın sandıklar', al)}`; })()}
<h3>Armağan kodu</h3><p class="note">Dostundan ya da güncelleme notlarından bir kod aldıysan buraya yaz.</p><form class="nform pkod"><input maxlength="24" placeholder="Kodun" aria-label="Armağan kodu" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn sec">Aç</button></form>${U_.st.km ? `<p class="yet" role="status">${esc(U_.st.km)}</p>` : ''}`;
  },
  after(U_, b) { const f = $('.pkod', b); if (f) f.onsubmit = e => { e.preventDefault(); const v = $('input', f).value; if (!v.trim()) return; U_.st.km = Arma.kod(v) || 'Kod açıldı, armağanların çantanda.'; UI.redraw(1); }; }
};
Object.assign(ACT, {
  pkhos() { Arma.hosAl(); UI.redraw(1); }, pksv(v) { Arma.svAl(v); UI.redraw(1); }, pkilk() { Arma.ilkAl(); UI.redraw(1); }, pktop() { const n = Arma.topla(); UI.toast(n ? n + ' armağan toplandı' : 'Toplanacak bir şey kalmadı', n ? 'good' : ''); UI.redraw(1); }, armaga(v) { UI.open('hediye', v || undefined); }
});
