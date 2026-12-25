'use strict';
/* ==================== KÖK BİTİG: DÜNYANIN KİTABI ==================== */
/* Avladığın, bulduğun, gördüğün her şey bir sayfaya yazılır. Her yeni basamak bir "bilgi" verir;
   bilgi kalıcı olarak saldırı, can ve savunma ekler. Çok avladığın yaratığı tanırsın, ona daha sert vurursun. */
const KTB = .06, KTAV = [1, 25, 100, 500], KTBS = [1, 5, 20], KTHS = [0, 0, 3, 6, 10];
const KTG = [['yaratik', _t('6d8kdfh', 'Yaratıklar')], ['boss', _t('9gbkjwp', 'Bosslar')], ['esya', _t('8xfl2ne', 'Eşyalar')], ['yoldas', _t('x87lwj4', 'Yoldaşlar')], ['yer', _t('kmswec2', 'Yerler')]];
const KTS = {
  sirtlan: _t('c8v7dpl', 'Güler gibi ses çıkarır. Aslında yolunu yitirmiştir.'), boga: _t('e4bo09e', 'Bozkırın en eski inadı. Önünden değil, yanından geç.'), vasak: _t('i05mxxv', 'Göz göze gelirsen seni çoktan görmüştür.'), orumcek: _t('zx1w5jt', 'Ağını ay ışığıyla örer, sabah kendisi toplar.'), keler: _t('dcvozip', 'Güneşi sırtında biriktirir, gece kuma yazar.'), akrep: _t('0blcipw', 'Kabuğu taştır. Vadinin ilk nöbetçisi oydu.'), karparsi: _t('e293zjr', 'Karda iz bırakmaz, yalnız gölgesi kalır.'), mamut: _t('iaz0n9z', 'Annesini arar. Bulana kadar kimseye güvenmez.'), korteke: _t('clfxrd5', 'Boynuzundaki kor, dağdan aldığı ilk kıvılcım.'), demirer: _t('rqw1g5g', 'Erlik’in kapısında adını unutmuş bir er.'),
  kizilbey: _t('i0lznp5', 'Dört boynuzunun her biri bir savaştan kalma.'),
  kurt: _t('w0ugcwg', 'Sürüyle gezer, ay doğunca Ulukayın’a dönüp ulur.'), domuz: _t('bsphphd', 'Kök arar. Bozkırın toprağını en iyi o bilir.'), haydut: _t('zokadan', 'Sırtındaki taşlar eski bir göktaşından kalma.'), cin: _t('za4i9rp', 'Yaprak hışırtısını sese çevirir, yolcuyu adıyla çağırır.'), kutuk: _t('jqrnj49', 'Yüz yıl kıpırdamadan durur, sonra bir gün yürür.'), sigin: _t('bjkoqoy', 'Boynuzuna konan kuş uğur sayılır.'), engerek: _t('gq44jsn', 'Kumun altında gölgesini bekler.'), yelkusu: _t('bi5584e', 'Rüzgâr dönünce yön değil, renk değiştirir.'), tasbebek: _t('e0ebn9d', 'Eski bir ustanın elinden çıkmış. Ustasını hâlâ arar.'), karakon: _t('ntpdgp4', 'Kışın kapıları çalar. Açana değil, açmayana kızar.'), buzkurdu: _t('flr0bop', 'Nefesi değdiği yerde kar yağar.'), ayi: _t('2dy66g6', 'Dağın sahibi. Uyurken bile izin ister.'), buzcuk: _t('gu0yuf0', 'Buz kırılınca doğar, ilk işi seni taşlamaktır.'), buzkaya: _t('mi48jsn', 'Dağ uykusunda dönünce omzundan kopmuş.'), kivilcim: _t('h65g71r', 'Erlik’in ocağından sıçradı, sönmeyi hiç öğrenmedi.'), komur: _t('1drbxyz', 'İçindeki ateş bin yıldır yanar, dışı hâlâ soğuk sanır.'), alev: _t('dl9dd0z', 'Bedeni yok, öfkesi var. Taşları kendine zırh etmiş.'), kormos: _t('cavr2t4', 'Yeraltından kaçmış bir öfke. Suya bakamaz.'), tazi: _t('8nsppit', 'Erlik’in kapısında doğdu, ateşle beslendi.'), evren: _t('3sgjxpf', 'Göğü devirmek isteyen ilk ejderin torunu.'),
  tepegoz: _t('5vwct8v', 'Tek gözüyle geleceği görür. Kendi sonunu gördüğünden beri öfkeli.'), sahmeran: _t('84uw7v3', 'Her derdin devasını bilir, soranı affetmez.'), erlik: _t('bwk5dt1', 'Yeraltının hanı. Bir zamanlar göğün de dostuydu.')
};
const Kitap = {
  yeni: 0, t: 1,
  get d() { const S = G.S, d = S.kit && typeof S.kit === 'object' ? S.kit : (S.kit = {}); for (const k of ['k', 'b', 'e', 'y', 'a']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; if (!d.ilk) { d.ilk = 1; this.gecmis(d); } return d; },
  /** kitap gelmeden önce yaşananlar */
  gecmis(d) { const S = G.S; for (const k in S.stat.bk || {}) if (BOSS[k]) d.b[k] = Math.max(d.b[k] || 0, num(S.stat.bk[k], 1, 1e6, 1)); ADAB.forEach((b, i) => { const n = S.ada?.y?.[i]; if (n) d.b[b.k] = n; }); for (const it of Object.values(S.eq).concat(S.items)) if (it) this.esya(it, d); for (const k in MOB) if (MOB[k].bi === 1 && S.stat.kill > 20) d.k[k] = Math.max(d.k[k] || 0, 1); },
  esya(it, d = this.d) { if (!it || !(it.s in SLOT)) return 0; const o = d.e[it.s] | 0, n = o | 1 << it.ra; d.e[it.s] = n; return n !== o; },
  basamak: (n, T) => { let i = 0; while (i < T.length && n >= T[i]) i++; return i; },
  /** çok avladığın yaratığa ek hasar */
  hasar(k) { const n = G.S?.kit?.k?.[k]; return n ? 1 + KTHS[this.basamak(n, KTAV)] / 100 : 1; },
  /** bütün sayfalar: [anahtar, bölüm, ad, ulaşılan basamak, toplam basamak, açıklama, resim] */
  sayfalar(g) {
    const d = this.d, S = G.S, L = [];
    if (!g || g === 'yaratik') for (const k in MOB) { const n = d.k[k] || 0, b = this.basamak(n, KTAV); L.push({ k: 'k:' + k, ad: MOB[k].ad, b, n: 4, v: n, h: KTAV[Math.min(3, b)], s: n ? KTS[k] : _t('qeud18j', '{0}’nda yaşar', BIO[MOB[k].bi].ad), im: () => Icon.mob(k), ek: b ? _t('j5kiqy6', 'Hasar +%{0}', KTHS[b]) : '', lv: MOB[k].lv }); }
    if (!g || g === 'boss') { for (const k in BOSS) { const n = d.b[k] || 0, b = this.basamak(n, KTBS); L.push({ k: 'b:' + k, ad: BOSS[k].ad, b, n: 3, v: n, h: KTBS[Math.min(2, b)], s: n ? KTS[k] : _t('viylajw', 'Öte Âlem’in bossu'), im: () => Icon.mob(k) }); } for (const q of ADAB) { const n = d.b[q.k] || 0, b = this.basamak(n, KTBS); L.push({ k: 'b:' + q.k, ad: q.ad, b, n: 3, v: n, h: KTBS[Math.min(2, b)], s: q.un, im: () => Icon.mob(q.m), lv: q.lv }); } }
    if (!g || g === 'esya') for (const s in SLOT) for (let r = 0; r < 6; r++) { const v = (d.e[s] | 0) >> r & 1; L.push({ k: 'e:' + s + r, ad: radSlot(r, s), b: v, n: 1, s: r === 5 ? _t('qqro2wa', 'Üç göksel eşyadan doğar') : '', c: RAR[r].c, im: () => Icon.item({ s, ra: r, lv: 10, up: 0, id: r * 7 + 3, n: '' }, S.cls), it: 1 }); }
    if (!g || g === 'yoldas') { MOUNTS.slice(0, YILB).forEach((m, i) => { const v = (S.mount && (S.mts || [0]).includes(i)) || Dukkan.var_('binek', SUS.binek.find(x => x.i === i)?.k); L.push({ k: 'm:' + i, ad: m.ad, b: v ? 1 : 0, n: 1, s: _t('p6xq640', 'Binek'), im: () => Icon.mob(m.k) }); }); DON.forEach((m, i) => L.push({ k: 'a:' + i, ad: _t('nr5darc', '{0} at', m.ad), b: (S.yk?.m || 0) >> i & 1, n: 1, s: _t('z6q9ylu', 'Yılkıdan tut ya da tay doğsun'), c: RAR[m.n].c, im: () => Icon.mob('yb' + i) })); [1, 3, 6, 10, 15].forEach(n => L.push({ k: 'p:' + n, ad: _t('9q3cbhp', '{0} yoldaş', n), b: S.pets.length >= n ? 1 : 0, n: 1, v: S.pets.length, h: n, s: _t('fkq9uji', 'Umay’a düş anlat'), ic: 'paw' })); [1, 4, 8, 12].forEach(n => L.push({ k: 'f:' + n, ad: _t('ff0xole', '{0} tür balık', n), b: (Balik.tur?.() || 0) >= n ? 1 : 0, n: 1, v: Balik.tur?.() || 0, h: n, s: _t('9lxiytu', 'Göl kıyısında olta at'), ic: 'balik' })); }
    if (!g || g === 'yer') for (const y of this.yerler()) L.push({ k: 'y:' + y[0], ad: y[1], b: d.y[y[0]] ? 1 : 0, n: 1, s: y[2], ic: y[3] || 'map' });
    return L;
  },
  yerler: () => [...BIO.map(b => [b.id, b.ad, b.alt]), ['yuva', _t('ij5s2pi', 'Ulu ağacın tepesi'), _t('5a2a5s9', 'Dalların bittiği yuva'), 'rib'], ['kule', _t('onipjm7', 'Dokuz Gök Kulesi'), _t('msfecxc', 'Göğe asılı meydan'), 'etkin'], ['ada', _t('tvgrsii', 'Kızıl Ada'), _t('94fwewk', 'Sekiz bossun yurdu'), 'ada'], ['ote', _t('uegh6ji', 'Öte Âlem'), _t('6cgx1tv', 'Efsanevi bossların boyutu'), 'boss'], ['zindan', _t('35dyltd', 'Yeraltı Zindanları'), _t('o1gbyyi', 'Üç odalı eski kuyular'), 'zindan'], ['goz', _t('ehi4zy7', 'Dünyanın gözü'), _t('535zvor', 'Güney ucunda, bulutların altında'), 'kitap'], ['ustu', _t('9r3p05y', 'Bulutların üstü'), _t('ecy4gyo', 'Yüz kırk metre yükseğe uç'), 'up']],
  /** kazanılmış ama kitaba işlenmemiş basamaklar */
  bekleyen() { const a = this.d.a; return this.sayfalar().filter(p => p.b > (a[p.k] | 0)); },
  puan() { let n = 0; for (const k in this.d.a) n += this.d.a[k] | 0; return n; },
  top() { return this.tp ||= this.sayfalar().reduce((a, p) => a + p.n, 0); },
  katki() { const S = G.S; if (!S?.kit) return null; let n = 0; for (const k in S.kit.a || {}) n += S.kit.a[k] | 0; const v = +(n * KTB).toFixed(1); return v ? { atk: v, hp: v, def: v } : null; },
  al() { const L = this.bekleyen(), a = this.d.a; if (!L.length) return; let n = 0; for (const p of L) { n += p.b - (a[p.k] | 0); a[p.k] = p.b; } G.gold(n * (15 + G.S.lvl * 4)); const dz = Math.floor(n / 4); if (dz) { G.S.dust += dz; } G.recalc(); G.save(1); Snd.fx('win'); UI.toast(_t('k97wpdr', '{0} bilgi işlendi{1}', n, dz ? ` ${_t('6q5yuue', '· +{0} düş tozu', dz)}` : ''), 'good'); this.yeni = 0; UI.dirty = 1; },
  isik() { return this.yeni > 0; },
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 2; const P = G.pl.pos, d = this.d, r = Math.hypot(P.x, P.z), y = k => { if (d.y[k]) return; d.y[k] = Date.now(); const q = this.yerler().find(q => q[0] === k); if (this.hz) UI.toast(_t('mhg4z41', 'Kitaba yazıldı: {0}', q[1]), 'good'); };
    if (KULE.on) { if (Kule.on) y('kule'); } else if (ZIN.on) y('zindan'); else if (ADA.on) y(OTE.on ? 'ote' : 'ada'); else if (r < W.R - 6) { y(BIO[biomeAt(P.x, P.z)].id); if (r < 26 && P.y > 62) y('yuva'); if (P.y > 140) y('ustu'); } if (G.S.ach?.kaplumbaga) y('goz'); if (G.S.ach?.dalis) y('yuva'); this.hz = 1; const n = this.bekleyen().length; if (n !== this.yeni) { this.yeni = n; UI.dirty = 1; }
  }
};
{
  const p = G.prog; G.prog = function (t, v) { const d = Kitap.d; if (t === 'kill' && MOB[v]) { const o = Kitap.basamak(d.k[v] || 0, KTAV); d.k[v] = (d.k[v] || 0) + 1; const n = Kitap.basamak(d.k[v], KTAV); if (n > o && n > 1) UI.toast(_t('56sen5d', '{0} hakkında yeni bilgi: hasarın +%{1}', MOB[v].ad, KTHS[n]), 'good'); } else if (t === 'boss' || t === 'ada') d.b[v] = (d.b[v] || 0) + 1; return p.call(this, t, v); };
  const g = G.give; G.give = function (it, f) { if (Kitap.esya(it) && it.ra > 1) UI.toast(_t('mhg4z41', 'Kitaba yazıldı: {0}', radSlot(it.ra, it.s)), 'good'); return g.call(this, it, f); };
  const b = Birles.yap; Birles.yap = function (...a) { const r = b.apply(this, a); if (r) Kitap.esya(r); return r; };
  const h = G.dmgTo; G.dmgTo = function (f, k, o) { return h.call(this, f, f?.M && MOB[f.k] ? k * Kitap.hasar(f.k) : k, o); };
  const q = Guc.kaynak; Guc.kaynak = function (dn) { const L = q.call(this, dn), k = Kitap.katki(); if (k) L.push([_t('vbt2uzy', 'Kök Bitig ({0} bilgi)', Kitap.puan()), k, 'kitap']); return L; };
}
PAN.kitap = {
  ad: _t('rqwfmzo', 'Kök Bitig'), tabs: KTG,
  body(U_) {
    const L = Kitap.sayfalar(U_.tab), d = Kitap.d, w = Kitap.bekleyen(), n = Kitap.puan(), T = Kitap.top(), v = fmtOn(n * KTB), bn = w.reduce((a, p) => a + p.b - (d.a[p.k] | 0), 0);
    const esy = () => `<div class="kte">${Object.keys(SLOT).map((s, i) => { const Q = L.slice(i * 6, i * 6 + 6); return `<section><h4>${SLOT[s]}<small>${Q.filter(p => p.b).length} / 6</small></h4><div>${Q.map((p, r) => `<span class="${p.b ? '' : 'yok'} ${p.b > (d.a[p.k] | 0) ? 'yn' : ''}" style="--c:${p.c}"><img alt="" loading="lazy" src="${p.im()}">${RAR[r].ad}</span>`).join('')}</div></section>`; }).join('')}</div><p class="note" style="margin-top:12px">${_t('76juy6k', 'Kızıl eşya, yalnız üç göksel eşyanın birleşmesinden doğar.')}</p>`;
    return `<div class="unust"><span>${_t('8ocb9wn', '<b>Dünyanın kitabı</b>')}<small>${_t('xmdm8f0', 'Avladığın, bulduğun, gördüğün her şey yazılır ve seni kalıcı olarak güçlendirir.')}</small></span><span class="unsay"><b>${n} / ${T}</b><small>${_t('cnjuc8g', 'bilgi · saldırı, can, savunma{0}', n ? ' +' + _yz(v) : _t('a3jlwwu', 'na eklenir'))}</small></span></div>
<div class="row" style="margin-bottom:12px"><button class="btn ${bn ? 'gold' : 'sec'}" data-a="kitapal" ${bn ? '' : 'disabled'}>${bn ? _t('7cxxomw', '{0} yeni bilgiyi kitaba işle', bn) : _t('8cdegso', 'Yeni bilgi yok')}</button>${bn ? `<span class="cost">${_t('tlxmo76', '+%{0} kalıcı güç', fmtOn(bn * KTB))}</span>` : ''}</div>
${U_.tab === 'esya' ? esy() : `<div class="ktl ${U_.tab}">${L.map(p => { const y = p.b > (d.a[p.k] | 0), a = p.b > 0; return `<div class="${a ? '' : 'yok'} ${y ? 'yn' : ''}" ${p.c ? `style="--c:${p.c}"` : ''}>${p.im ? `<img alt="" loading="lazy" src="${p.im()}">` : `<span class="kic">${ic(p.ic)}</span>`}<span><b>${p.ad}${p.lv ? ` <small>${_t('ibzpihe', '{0}. sv', sev(p.lv))}</small>` : ''}</b>${p.s ? `<small>${p.s}</small>` : ''}${p.n > 1 ? `<span class="kba" aria-label="${_t('arzbfiv', '{0} / {1} basamak', p.b, p.n)}">${Array.from({ length: p.n }, (_, i) => `<i class="${i < p.b ? 'd' : ''}"></i>`).join('')}<em>${p.b >= p.n ? Sg.yaz(p.v) : Sg.yaz(p.v) + ' / ' + p.h}${p.ek ? ' · ' + p.ek : ''}</em></span>` : p.h && !a ? `<small class="kh">${p.v} / ${p.h}</small>` : ''}</span></div>`; }).join('')}</div>`}
${U_.tab === 'yaratik' ? `<p class="note" style="margin-top:12px">${_t('0zmh23m', 'Basamaklar 1, 25, 100 ve 500 avda açılır. Tanıdığın yaratığa daha çok hasar verirsin.')}</p>` : U_.tab === 'boss' ? `<p class="note" style="margin-top:12px">${_t('hapbi0g', 'Basamaklar 1, 5 ve 20 yenişte açılır.')}</p>` : ''}`;
  }
};
Object.assign(ACT, { kitapal() { Kitap.al(); UI.redraw(); } });
UNV.push(
  { k: 'bilge1', g: 'gelisim', r: 1, ad: _t('so2vrhh', 'Bitig Okuyan'), s: _t('wjkflul', 'Kök Bitig’e 25 bilgi işle'), n: 25, h: S => { let n = 0; for (const k in S.kit?.a || {}) n += S.kit.a[k] | 0; return n; }, o: { xp: 3, atk: 1 } },
  { k: 'bilge2', g: 'gelisim', r: 4, ad: _t('z0jh2e4', 'Bilge Kağan'), s: _t('4bncb4b', 'Kök Bitig’e 100 bilgi işle'), n: 100, h: S => { let n = 0; for (const k in S.kit?.a || {}) n += S.kit.a[k] | 0; return n; }, o: { xp: 8, atk: 5, def: 4 } }
);
