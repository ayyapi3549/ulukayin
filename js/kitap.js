'use strict';
/* ==================== KÖK BİTİG: DÜNYANIN KİTABI ==================== */
/* Avladığın, bulduğun, gördüğün her şey bir sayfaya yazılır. Her yeni basamak bir "bilgi" verir;
   bilgi kalıcı olarak saldırı, can ve savunma ekler. Çok avladığın yaratığı tanırsın, ona daha sert vurursun. */
const KTB = .06, KTAV = [1, 25, 100, 500], KTBS = [1, 5, 20], KTHS = [0, 0, 3, 6, 10];
const KTG = [['yaratik', 'Yaratıklar'], ['boss', 'Bosslar'], ['esya', 'Eşyalar'], ['yoldas', 'Yoldaşlar'], ['yer', 'Yerler']];
const KTS = {
  sirtlan: 'Güler gibi ses çıkarır. Aslında yolunu yitirmiştir.', boga: 'Bozkırın en eski inadı. Önünden değil, yanından geç.', vasak: 'Göz göze gelirsen seni çoktan görmüştür.', orumcek: 'Ağını ay ışığıyla örer, sabah kendisi toplar.', keler: 'Güneşi sırtında biriktirir, gece kuma yazar.', akrep: 'Kabuğu taştır. Vadinin ilk nöbetçisi oydu.', karparsi: 'Karda iz bırakmaz, yalnız gölgesi kalır.', mamut: 'Annesini arar. Bulana kadar kimseye güvenmez.', korteke: 'Boynuzundaki kor, dağdan aldığı ilk kıvılcım.', demirer: 'Erlik’in kapısında adını unutmuş bir er.',
  kizilbey: 'Dört boynuzunun her biri bir savaştan kalma.',
  kurt: 'Sürüyle gezer, ay doğunca Ulukayın’a dönüp ulur.', domuz: 'Kök arar. Bozkırın toprağını en iyi o bilir.', haydut: 'Sırtındaki taşlar eski bir göktaşından kalma.', cin: 'Yaprak hışırtısını sese çevirir, yolcuyu adıyla çağırır.', kutuk: 'Yüz yıl kıpırdamadan durur, sonra bir gün yürür.', sigin: 'Boynuzuna konan kuş uğur sayılır.', engerek: 'Kumun altında gölgesini bekler.', yelkusu: 'Rüzgâr dönünce yön değil, renk değiştirir.', tasbebek: 'Eski bir ustanın elinden çıkmış. Ustasını hâlâ arar.', karakon: 'Kışın kapıları çalar. Açana değil, açmayana kızar.', buzkurdu: 'Nefesi değdiği yerde kar yağar.', ayi: 'Dağın sahibi. Uyurken bile izin ister.', buzcuk: 'Buz kırılınca doğar, ilk işi seni taşlamaktır.', buzkaya: 'Dağ uykusunda dönünce omzundan kopmuş.', kivilcim: 'Erlik’in ocağından sıçradı, sönmeyi hiç öğrenmedi.', komur: 'İçindeki ateş bin yıldır yanar, dışı hâlâ soğuk sanır.', alev: 'Bedeni yok, öfkesi var. Taşları kendine zırh etmiş.', kormos: 'Yeraltından kaçmış bir öfke. Suya bakamaz.', tazi: 'Erlik’in kapısında doğdu, ateşle beslendi.', evren: 'Göğü devirmek isteyen ilk ejderin torunu.',
  tepegoz: 'Tek gözüyle geleceği görür. Kendi sonunu gördüğünden beri öfkeli.', sahmeran: 'Her derdin devasını bilir, soranı affetmez.', erlik: 'Yeraltının hanı. Bir zamanlar göğün de dostuydu.'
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
    if (!g || g === 'yaratik') for (const k in MOB) { const n = d.k[k] || 0, b = this.basamak(n, KTAV); L.push({ k: 'k:' + k, ad: MOB[k].ad, b, n: 4, v: n, h: KTAV[Math.min(3, b)], s: n ? KTS[k] : BIO[MOB[k].bi].ad + '’nda yaşar', im: () => Icon.mob(k), ek: b ? 'Hasar +%' + KTHS[b] : '', lv: MOB[k].lv }); }
    if (!g || g === 'boss') { for (const k in BOSS) { const n = d.b[k] || 0, b = this.basamak(n, KTBS); L.push({ k: 'b:' + k, ad: BOSS[k].ad, b, n: 3, v: n, h: KTBS[Math.min(2, b)], s: n ? KTS[k] : 'Öte Âlem’in bossu', im: () => Icon.mob(k) }); } for (const q of ADAB) { const n = d.b[q.k] || 0, b = this.basamak(n, KTBS); L.push({ k: 'b:' + q.k, ad: q.ad, b, n: 3, v: n, h: KTBS[Math.min(2, b)], s: q.un, im: () => Icon.mob(q.m), lv: q.lv }); } }
    if (!g || g === 'esya') for (const s in SLOT) for (let r = 0; r < 6; r++) { const v = (d.e[s] | 0) >> r & 1; L.push({ k: 'e:' + s + r, ad: RAR[r].ad + ' ' + SLOT[s].toLocaleLowerCase('tr'), b: v, n: 1, s: r === 5 ? 'Üç göksel eşyadan doğar' : '', c: RAR[r].c, im: () => Icon.item({ s, ra: r, lv: 10, up: 0, id: r * 7 + 3, n: '' }, S.cls), it: 1 }); }
    if (!g || g === 'yoldas') { MOUNTS.slice(0, YILB).forEach((m, i) => { const v = (S.mount && (S.mts || [0]).includes(i)) || Dukkan.var_('binek', SUS.binek.find(x => x.i === i)?.k); L.push({ k: 'm:' + i, ad: m.ad, b: v ? 1 : 0, n: 1, s: 'Binek', im: () => Icon.mob(m.k) }); }); DON.forEach((m, i) => L.push({ k: 'a:' + i, ad: m.ad + ' at', b: (S.yk?.m || 0) >> i & 1, n: 1, s: 'Yılkıdan tut ya da tay doğsun', c: RAR[m.n].c, im: () => Icon.mob('yb' + i) })); [1, 3, 6, 10, 15].forEach(n => L.push({ k: 'p:' + n, ad: n + ' yoldaş', b: S.pets.length >= n ? 1 : 0, n: 1, v: S.pets.length, h: n, s: 'Umay’a düş anlat', ic: 'paw' })); [1, 4, 8, 12].forEach(n => L.push({ k: 'f:' + n, ad: n + ' tür balık', b: (Balik.tur?.() || 0) >= n ? 1 : 0, n: 1, v: Balik.tur?.() || 0, h: n, s: 'Göl kıyısında olta at', ic: 'balik' })); }
    if (!g || g === 'yer') for (const y of this.yerler()) L.push({ k: 'y:' + y[0], ad: y[1], b: d.y[y[0]] ? 1 : 0, n: 1, s: y[2], ic: y[3] || 'map' });
    return L;
  },
  yerler: () => [...BIO.map(b => [b.id, b.ad, b.alt]), ['yuva', 'Ulu ağacın tepesi', 'Dalların bittiği yuva', 'rib'], ['kule', 'Dokuz Gök Kulesi', 'Göğe asılı meydan', 'etkin'], ['ada', 'Kızıl Ada', 'Sekiz bossun yurdu', 'ada'], ['ote', 'Öte Âlem', 'Efsanevi bossların boyutu', 'boss'], ['zindan', 'Yeraltı Zindanları', 'Üç odalı eski kuyular', 'zindan'], ['goz', 'Dünyanın gözü', 'Güney ucunda, bulutların altında', 'kitap'], ['ustu', 'Bulutların üstü', 'Yüz kırk metre yükseğe uç', 'up']],
  /** kazanılmış ama kitaba işlenmemiş basamaklar */
  bekleyen() { const a = this.d.a; return this.sayfalar().filter(p => p.b > (a[p.k] | 0)); },
  puan() { let n = 0; for (const k in this.d.a) n += this.d.a[k] | 0; return n; },
  top() { return this.tp ||= this.sayfalar().reduce((a, p) => a + p.n, 0); },
  katki() { const S = G.S; if (!S?.kit) return null; let n = 0; for (const k in S.kit.a || {}) n += S.kit.a[k] | 0; const v = +(n * KTB).toFixed(1); return v ? { atk: v, hp: v, def: v } : null; },
  al() { const L = this.bekleyen(), a = this.d.a; if (!L.length) return; let n = 0; for (const p of L) { n += p.b - (a[p.k] | 0); a[p.k] = p.b; } G.gold(n * (15 + G.S.lvl * 4)); const dz = Math.floor(n / 4); if (dz) { G.S.dust += dz; } G.recalc(); G.save(1); Snd.fx('win'); UI.toast(n + ' bilgi işlendi' + (dz ? ' · +' + dz + ' düş tozu' : ''), 'good'); this.yeni = 0; UI.dirty = 1; },
  isik() { return this.yeni > 0; },
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 2; const P = G.pl.pos, d = this.d, r = Math.hypot(P.x, P.z), y = k => { if (d.y[k]) return; d.y[k] = Date.now(); const q = this.yerler().find(q => q[0] === k); if (this.hz) UI.toast('Kitaba yazıldı: ' + q[1], 'good'); };
    if (KULE.on) { if (Kule.on) y('kule'); } else if (ZIN.on) y('zindan'); else if (ADA.on) y(OTE.on ? 'ote' : 'ada'); else if (r < W.R - 6) { y(BIO[biomeAt(P.x, P.z)].id); if (r < 26 && P.y > 62) y('yuva'); if (P.y > 140) y('ustu'); } if (G.S.ach?.kaplumbaga) y('goz'); if (G.S.ach?.dalis) y('yuva'); this.hz = 1; const n = this.bekleyen().length; if (n !== this.yeni) { this.yeni = n; UI.dirty = 1; }
  }
};
{
  const p = G.prog; G.prog = function (t, v) { const d = Kitap.d; if (t === 'kill' && MOB[v]) { const o = Kitap.basamak(d.k[v] || 0, KTAV); d.k[v] = (d.k[v] || 0) + 1; const n = Kitap.basamak(d.k[v], KTAV); if (n > o && n > 1) UI.toast(MOB[v].ad + ' hakkında yeni bilgi: hasarın +%' + KTHS[n], 'good'); } else if (t === 'boss' || t === 'ada') d.b[v] = (d.b[v] || 0) + 1; return p.call(this, t, v); };
  const g = G.give; G.give = function (it, f) { if (Kitap.esya(it) && it.ra > 1) UI.toast('Kitaba yazıldı: ' + RAR[it.ra].ad + ' ' + SLOT[it.s].toLocaleLowerCase('tr'), 'good'); return g.call(this, it, f); };
  const b = Birles.yap; Birles.yap = function (...a) { const r = b.apply(this, a); if (r) Kitap.esya(r); return r; };
  const h = G.dmgTo; G.dmgTo = function (f, k, o) { return h.call(this, f, f?.M && MOB[f.k] ? k * Kitap.hasar(f.k) : k, o); };
  const q = Guc.kaynak; Guc.kaynak = function (dn) { const L = q.call(this, dn), k = Kitap.katki(); if (k) L.push(['Kök Bitig (' + Kitap.puan() + ' bilgi)', k, 'kitap']); return L; };
}
PAN.kitap = {
  ad: 'Kök Bitig', tabs: KTG,
  body(U_) {
    const L = Kitap.sayfalar(U_.tab), d = Kitap.d, w = Kitap.bekleyen(), n = Kitap.puan(), T = Kitap.top(), v = fmtOn(n * KTB), bn = w.reduce((a, p) => a + p.b - (d.a[p.k] | 0), 0);
    const esy = () => `<div class="kte">${Object.keys(SLOT).map((s, i) => { const Q = L.slice(i * 6, i * 6 + 6); return `<section><h4>${SLOT[s]}<small>${Q.filter(p => p.b).length} / 6</small></h4><div>${Q.map((p, r) => `<span class="${p.b ? '' : 'yok'} ${p.b > (d.a[p.k] | 0) ? 'yn' : ''}" style="--c:${p.c}"><img alt="" loading="lazy" src="${p.im()}">${RAR[r].ad}</span>`).join('')}</div></section>`; }).join('')}</div><p class="note" style="margin-top:12px">Göksel eşya, üç göksel eşyanın birleşmesinden de doğar.</p>`;
    return `<div class="unust"><span><b>Dünyanın kitabı</b><small>Avladığın, bulduğun, gördüğün her şey yazılır ve seni kalıcı olarak güçlendirir.</small></span><span class="unsay"><b>${n} / ${T}</b><small>bilgi · saldırı, can, savunma${n ? ' +%' + v : 'na eklenir'}</small></span></div>
<div class="row" style="margin-bottom:12px"><button class="btn ${bn ? 'gold' : 'sec'}" data-a="kitapal" ${bn ? '' : 'disabled'}>${bn ? bn + ' yeni bilgiyi kitaba işle' : 'Yeni bilgi yok'}</button>${bn ? `<span class="cost">+%${fmtOn(bn * KTB)} kalıcı güç</span>` : ''}</div>
${U_.tab === 'esya' ? esy() : `<div class="ktl ${U_.tab}">${L.map(p => { const y = p.b > (d.a[p.k] | 0), a = p.b > 0; return `<div class="${a ? '' : 'yok'} ${y ? 'yn' : ''}" ${p.c ? `style="--c:${p.c}"` : ''}>${p.im ? `<img alt="" loading="lazy" src="${p.im()}">` : `<span class="kic">${ic(p.ic)}</span>`}<span><b>${p.ad}${p.lv ? ` <small>${sev(p.lv)}. sv</small>` : ''}</b>${p.s ? `<small>${p.s}</small>` : ''}${p.n > 1 ? `<span class="kba" aria-label="${p.b} / ${p.n} basamak">${Array.from({ length: p.n }, (_, i) => `<i class="${i < p.b ? 'd' : ''}"></i>`).join('')}<em>${p.b >= p.n ? Sg.yaz(p.v) : Sg.yaz(p.v) + ' / ' + p.h}${p.ek ? ' · ' + p.ek : ''}</em></span>` : p.h && !a ? `<small class="kh">${p.v} / ${p.h}</small>` : ''}</span></div>`; }).join('')}</div>`}
${U_.tab === 'yaratik' ? '<p class="note" style="margin-top:12px">Basamaklar 1, 25, 100 ve 500 avda açılır. Tanıdığın yaratığa daha çok hasar verirsin.</p>' : U_.tab === 'boss' ? '<p class="note" style="margin-top:12px">Basamaklar 1, 5 ve 20 yenişte açılır.</p>' : ''}`;
  }
};
Object.assign(ACT, { kitapal() { Kitap.al(); UI.redraw(); } });
UNV.push(
  { k: 'bilge1', g: 'gelisim', r: 1, ad: 'Bitig Okuyan', s: 'Kök Bitig’e 25 bilgi işle', n: 25, h: S => { let n = 0; for (const k in S.kit?.a || {}) n += S.kit.a[k] | 0; return n; }, o: { xp: 3, atk: 1 } },
  { k: 'bilge2', g: 'gelisim', r: 4, ad: 'Bilge Kağan', s: 'Kök Bitig’e 100 bilgi işle', n: 100, h: S => { let n = 0; for (const k in S.kit?.a || {}) n += S.kit.a[k] | 0; return n; }, o: { xp: 8, atk: 5, def: 4 } }
);
