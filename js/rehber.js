'use strict';
/* ==================== GÜÇLEN: sırada ne var? ==================== */
/* Menüdeki sayfalar seviyeyle birer birer açılır, böylece yeni gelen hepsini birden görmez.
   Güçlen sayfası o an yapılabilecek işleri, getireceği SG'ye göre sıralar. */
const RHA = { hediye: 1, bugun: 1, guclen: 2, unvan: 2, kitap: 2, etkin: 3, birles: 3, yol: 3, sira: 4, dilek: 4, ada: 5, oba: 5, arena: 6, gelis: 7, zindan: 8, yurt: 9 };
const Rehber = {
  t: 1, y: new Set(),
  acik: k => (G.S?.lvl || 1) >= (RHA[k] || 1),
  ac(k) { if (!this.acik(k)) { UI.toast(UI.M.find(m => m[0] === k)[2] + ' ' + Rehber.ne(k)); return; } if (this.y.delete(k)) { (G.S.rhg ||= []).push(k); UI.dirty = 1; } UI.open(k); },
  adim(dt) {
    if (this.mk !== !!(KULE.on || ZIN.on || OTG.on)) { this.mk = !!(KULE.on || ZIN.on || OTG.on); document.body.classList.toggle('mey', this.mk); }
    if ((this.t -= dt) > 0) return; this.t = 1; const S = G.S; if (S.rh === undefined) { S.rh = S.lvl; for (const k of ['guclen', 'kitap', 'oba', 'arena', 'ada', 'birles', 'gelis', 'zindan', 'yurt']) if (S.lvl > 1 && this.acik(k)) this.y.add(k); this.boya(); UI.dirty = 1; return; }
    if (S.rh !== S.lvl) { const L = UI.M.filter(m => RHA[m[0]] > S.rh && RHA[m[0]] <= S.lvl && this.acik(m[0])); S.rh = S.lvl; if (L.length) { for (const m of L) this.y.add(m[0]); UI.banner(L.map(m => m[2]).join(', '), L.length > 1 ? 'Menüde yeni sayfalar açıldı' : 'Menüde yeni bir sayfa açıldı'); } this.boya(); UI.dirty = 1; }
    if (this.bl !== S.lvl) this.boya();
  },
  /** açılan sayfalar menüde de açılsın */
  boya() { this.bl = G.S.lvl; if (UI.cur) Menu.ciz(UI.cur, UI.U_); },
  /** kuşam denemesi: f geçici değişikliği yapar, geri alma işlevi döndürür */
  dene(f) { const S = G.S, geri = f(S); let g = 0; try { g = Sg.guc(Guc.isle(G.taban(S), Guc.topla())); } finally { geri(); } return g - G.power(); },
  ek(o) { const T = Guc.topla(); for (const k in o) T[k] = (T[k] || 0) + o[k]; return Sg.guc(Guc.isle(G.pl.ham, T)) - G.power(); },
  /** en iyi eşyaların hepsi takılsa */
  iyiler() { const S = G.S, L = {}, g = G.power(); for (const it of S.items) { const e = S.eq[it.s], c = itC(it); if (c && c !== S.cls) continue; if (e && itemPow(it) < itemPow(e) * .85) continue; const v = e ? Sg.dene(it) : 1e15 + itemPow(it); if (v > g + 1 && (!L[it.s] || v > L[it.s][1])) L[it.s] = [it, v]; } return Object.values(L).map(x => x[0]); },
  ors() { let b = null; for (const it of Object.values(G.S.eq)) { if (!it || it.up >= 9) continue; const c = upCost(it), g = this.dene(() => { it.up++; return () => it.up--; }), r = upSans(it), v = g * r / Math.max(30, c); if (c <= G.S.au && (!b || v > b.v)) b = { it, c, g, r, v }; } return b; },
  sus() { let b = null; const d = Dukkan.d; for (const t of ['kost', 'silah', 'kanat', 'aura', 'iz']) for (const x of SUS[t] || []) { if (d.tak[t] === x.k || !Dukkan.var_(t, x.k)) continue; const f = Guc.fark(t, x.k), g = f[1] - f[0]; if (g > 0 && (!b || g > b.g)) b = { t, x, g }; } return b; },
  unvan() { let b = null; const T = Unvan.takili(); for (const u of UNV) { if (u === T || !Unvan.sahip(u)) continue; const f = Unvan.fark(u.k), g = f[1] - f[0]; if (g > 0 && (!b || g > b.g)) b = { u, g }; } return b; },
  /** [hemen yapılacaklar, kazanılacaklar] */
  liste() {
    const S = G.S, A = [], B = [], sg = G.power(), I = this.iyiler();
    if (I.length) A.push({ ic: 'bag', ad: I.length > 1 ? 'Çantanda ' + I.length + ' daha iyi eşya var' : 'Çantanda daha iyi bir ' + SLOT[I[0].s].toLocaleLowerCase('tr') + ' var', s: I.map(i => i.n).join(', '), g: this.dene(S => { const e = Object.assign({}, S.eq); for (const i of I) S.eq[i.s] = i; return () => { S.eq = e; }; }), b: 'Kuşan', a: 'guckus' });
    { const w = Kitap.bekleyen(), n = w.reduce((a, p) => a + p.b - (Kitap.d.a[p.k] | 0), 0); if (n) A.push({ ic: 'kitap', ad: n + ' yeni bilgi kitabı bekliyor', s: 'Kök Bitig’e işlenen bilgi kalıcı güç verir', g: this.ek({ atk: n * KTB, hp: n * KTB, def: n * KTB }), b: 'İşle', a: 'guckit' }); }
    { const u = this.unvan(); if (u) A.push({ ic: 'unvan', ad: u.u.ad + ' unvanı daha güçlü', s: Guc.kisa(u.u.o, 4), g: u.g, b: 'Tak', a: 'gucun', v: u.u.k }); }
    { const s = this.sus(); if (s) A.push({ ic: 'dolap', ad: s.x.ad + ' takılı değil', s: SUST[s.t] || 'Silah kostümü', g: s.g, b: 'Tak', a: 'gucsus', v: s.t + ':' + s.x.k }); }
    { const g = Birles.gruplar().find(g => { const u = Birles.uclu(g[2]); return u && Birles.yeter(Birles.bedel(u)); }); if (g) { const u = Birles.uclu(g[2]), r = Birles.sonuc(u), f = Sg.dene(r) - sg; A.push({ ic: 'birles', ad: 'Üç eşya birleşmeye hazır', s: RAR[r.ra].ad + ' ' + SLOT[r.s].toLocaleLowerCase('tr') + ' olacak', g: Math.max(0, f), b: 'Birleştir', a: 'gucac', v: 'birles' }); } }
    if (Bec.bos()) { const n = Bec.bos(), d = Bec.d, e = { r: d.r.slice(), p: d.p.slice() }; A.push({ ic: 'dash', ad: n + ' beceri puanın var', s: 'Becerilerin hasarını ve etkisini artırır', g: this.dene(() => { const h = Bec.son; Bec.son = () => { }; Bec.dagit(); Bec.son = h; return () => { d.r.splice(0, 4, ...e.r); d.p.splice(0, 3, ...e.p); }; }), b: 'Dağıt', a: 'becac' }); }
    if (this.acik('gelis')) { const f = Gelis.dagitFark(); if (f > 0) A.push({ ic: 'gelis', ad: Gelis.bosTas() ? 'Boş yuvan ve takılacak taşın var' : 'Taşlarını daha iyi dizebilirsin', s: 'En güçlü taşlar yuvalara dağıtılır', g: f, b: 'Tak', a: 'gucdag' }); for (const k of ['binek', 'kanat']) if (Gelis.yilYeter(k)) A.push({ ic: k === 'binek' ? 'horse' : 'kanat', ad: k === 'binek' ? 'Bineğin beslenmeye hazır' : 'Kanadına tüy ekleyebilirsin', s: YIL[k].bs[Gelis.basamak(k)] + ', ' + Gelis.d[k] + ' yıldız', g: this.dene(() => { const d = Gelis.d, o = d[k]; d[k]++; return () => { d[k] = o; }; }), b: 'Git', a: 'geliste', v: k }); }
    { const o = this.ors(); if (o) A.push({ ic: 'anvil2', ad: o.it.n + ' +' + (o.it.up + 1) + ' olabilir', s: fmt(o.c) + ' altın, ' + (o.r >= 1 ? 'kesin tutar' : 'tutma olasılığı %' + Math.round(o.r * 100)), g: o.g, b: 'Örse git', a: 'gucors', v: o.it.s }); }
    if (Kule.gunVar()) A.push({ ic: 'etkin', ad: 'Günlük kule payın hazır', s: Kule.gunluk().tm + ' tamga ve altın', b: 'Al', a: 'guckul' }); if (Tug.isik()) A.push({ ic: 'oba', ad: 'Tuğ payın birikti', s: Tug.pay() + ' tamga ve altın', b: 'Al', a: 'tugac' }); if (Oba.hazir().length) A.push({ ic: 'oba', ad: 'Obanın haftalık ödülü hazır', s: OHED[Oba.hazir()[0]][1] + ' ateşi', b: 'Al', a: 'gucac', v: 'oba' });
    { const o = [...G.others.values()].find(o => Dost.keseVar(o)); if (o) A.push({ ic: 'gift', ad: o.name + ' burada, kese yolla', s: 'Dostluğunuz artar, sana da kese yollayabilir', b: 'Dostlara', a: 'gucac', v: 'dost' }); }
    if (Yilki.isik()) A.push({ ic: 'horse', ad: Yilki.d.tay.ad + ' adlı tayın büyüdü', s: DON[Yilki.d.tay.c].ad + ' donlu, ' + Yilki.puan(Yilki.d.tay) + ' puan', b: 'Ağıla', a: 'agil' });
    A.sort((a, b) => (b.g || 0) - (a.g || 0));
    const q = G.Q; if (q) B.push({ ic: 'rib', ad: q.sz ? q.ad : 'Destan: ' + q.ad, s: q.s + (q.xp ? ' · ' + Sg.yaz(G.qxp(q)) + ' deneyim' : ''), b: 'Götür', a: 'gucoto' });
    if (Takvim.acik('ada', this.acik('ada'))) { let i = -1; ADAB.forEach((b, k) => { if (!Ada.olu(k) && Ada.oner(k) <= sg * 1.1 && b.lv <= S.lvl + 6) i = k; }); if (i >= 0) { const O = Ada.oran(i); B.push({ ic: 'ada', ad: ADAB[i].ad + ' uyanık, gücün yetiyor', s: 'Efsanevi ve üstü %' + (O[2] + O[3]).toLocaleString('tr-TR') + ', destansı %' + O[1].toLocaleString('tr-TR'), b: 'Adaya', a: 'adagit', v: i }); } }
    if (G.S.q > 2 && Saat.hak()) { const c = Saat.canli(), k = BOSS[Saat.k(Saat.ep() + (c ? 0 : 1))]; B.push({ ic: 'boss', ad: k.ad + (c ? ' uyanık' : ' yaklaşıyor'), s: (c ? 'Öte Âlem’de' : esur(G.bossT) + ' sonra') + ' · bugün ' + Saat.hak() + ' değerli ödülün kaldı', b: c ? 'Yanına' : 'Bak', a: c ? 'bossa' : 'tkac', v: 'ada:saat' }); }
    if (Takvim.acik('tek') && Tek.d.en < TEKN) { const n = Tek.d.en + 1, o = Tek.oner(n), y = sg >= o * .85; B.push({ ic: 'arena', ad: 'Ata Sınavı ' + n + '. basamak', s: Tek.ad(n) + ' · önerilen SG ' + Sg.kisa(o) + (y ? '' : ', biraz daha güçlen'), b: 'Bak', a: 'tkac', v: 'ada:tek', z: !y }); }
    if (Takvim.acik('kule') && Kule.en < KAT) { const n = Kule.en + 1, o = Kule.oner(n), y = sg >= o * .9; B.push({ ic: 'etkin', ad: 'Gök Kulesi ' + n + '. kat', s: 'Önerilen SG ' + Sg.kisa(o) + (y ? '' : ', biraz daha güçlen'), g: this.ek({ atk: KATM, hp: KATM }), b: 'Çık', a: 'kulegir', z: !y }); }
    if (this.acik('arena') && Arena.kalan()) B.push({ ic: 'arena', ad: 'Er Meydanı', s: Arena.kalan() + ' dövüş hakkın var', b: 'Bak', a: 'gucac', v: 'arena' }); if (this.acik('zindan') && Zindan.kalan()) B.push({ ic: 'zindan', ad: 'Zindan', s: Zindan.kalan() + ' sandık hakkın var, dostunla +%25', b: 'Bak', a: 'gucac', v: 'zindan' }); if (Takvim.acik('tug', S.lvl >= 6) && Tug.hak() && Tug.say() < 5) { const i = TUGL.findIndex((q, i) => Tug.acik(i) && Tug.kim(i) < 1); if (i >= 0) B.push({ ic: 'oba', ad: 'Tuğ savaşı', s: TUGL[i].ad + ': ' + ozList(TUGL[i].o), b: 'Bak', a: 'tugac' }); } if (this.acik('oba') && !Oba.d) B.push({ ic: 'oba', ad: 'Bir obaya katıl', s: 'Hep +%2 deneyim, yanındaki her obadaş için +%2 daha', b: 'Bak', a: 'gucac', v: 'oba' });
    if (S.mount && Takvim.acik('yilki', S.lvl >= 5) && Yilki.d.L.length < 3) B.push({ ic: 'horse', ad: Yilki.d.t ? 'Yılkıdan yeni bir at' : 'Yılkıdan at tut', s: 'Sinerek yaklaş, kement at, sırtında dengede kal', b: 'Ağıl', a: 'agil' });
    if (this.acik('etkin')) { const a = Etk.an(); B.push({ ic: ETUR[a.k].ic, ad: ETUR[a.k].ad + (a.canli ? ' sürüyor' : ''), s: (a.canli ? 'Bitmesine ' : 'Başlamasına ') + esur(a.kal) + ' · tamga ve deneyim', b: 'Bak', a: 'gucac', v: 'etkin' }); }
    return [A, B];
  },
  isik() { const S = G.S; return this.acik('guclen') && (this.iyiler().length > 0 || !!this.unvan() || Kitap.yeni > 3); }
};
PAN.guclen = {
  ad: 'Güçlen',
  body() {
    const S = G.S, sg = G.power(), [A, B] = Rehber.liste(), no = Sg.esik.find(e => e > sg), al = Sg.esik.filter(e => e <= sg).pop() || 0, o = Sg.seviye(S.lvl), k = sg / o, E = Object.keys(SLOT).map(s => [s, S.eq[s], S.eq[s] ? itemPow(S.eq[s]) : 0]), m = Math.max(1, ...E.map(e => e[2])), z = E.slice().sort((a, b) => a[2] - b[2])[0];
    const kart = (x) => `<div class="gu ${x.z ? 'z' : ''}"><span class="kic">${ic(x.ic)}</span><span><b>${esc(x.ad)}</b><small>${esc(x.s)}</small></span>${x.g > 0 ? `<em class="up">+${Sg.kisa(x.g)}</em>` : '<em></em>'}<button class="btn ${x.g > 0 && !x.z ? 'gold' : 'sec'}" data-a="${x.a}" ${x.v !== undefined ? `data-v="${x.v}"` : ''}>${x.b}</button></div>`;
    return `<div class="unust"><span><b>${Sg.yaz(sg)} SG</b><small>${k > 1.15 ? 'Seviyene göre güçlüsün' : k > .8 ? 'Seviyene uygun güçtesin' : 'Seviyene göre geridesin, aşağıdakilerle hızlı toparlarsın'}</small></span>${no ? `<span class="unsay"><b>${Sg.kisa(no)}</b><small>sıradaki eşik</small></span>` : ''}</div>${no ? `<span class="bar xp" style="height:9px"><u style="transform:scaleX(${clamp((sg - al) / (no - al), 0, 1).toFixed(3)})"></u></span>` : ''}
<h3>Hemen yapabileceklerin</h3>${A.length ? `<div class="gul">${A.map(kart).join('')}</div>` : '<p>Elindeki her şeyi kullandın. Şimdi yeni şeyler kazanma zamanı.</p>'}
<h3>Güç kazanabileceğin yerler</h3><div class="gul">${B.map(kart).join('')}</div>
<h3>Kuşamın</h3><div class="oran kusl">${E.map(([s, it, p]) => `<div style="--c:${it ? RAR[it.ra].c : '#8a7a70'};--k:${p / m}"><span>${SLOT[s]}</span><i></i><b>${it ? fmt(wear(p)) : 'Boş'}</b></div>`).join('')}</div><p class="note">${z[2] > m * .93 ? 'Kuşamın dengeli, hepsini birlikte yükselt.' : `En zayıf halkan: <b>${SLOT[z[0]].toLocaleLowerCase('tr')}</b>. ${z[1] ? 'Onu dövmek ya da daha iyisini bulmak en çok kazandırır.' : 'Buraya ne taksan güçlenirsin.'}`}</p>`;
  }
};
Object.assign(ACT, {
  guckus() { const o = G.power(); for (const i of Rehber.iyiler()) G.equip(i, 1); Snd.fx('anvil'); UI.toast('SG +' + Sg.kisa(G.power() - o), 'good'); G.save(1); UI.redraw(1); }, guckit() { Kitap.al(); UI.redraw(); }, gucun(v) { Unvan.tak(v); Snd.fx('rare'); UI.redraw(1); },
  gucsus(v) { const [t, k] = v.split(':'); Dolap.tak(t, k); Snd.fx('rare'); UI.toast(susOf(t, k).ad + ' takıldı', 'good'); UI.redraw(1); }, gucac(v) { Rehber.ac(v); }, guckul() { Kule.gunAl(); UI.redraw(); }, gucoto() { UI.close(); UI.auto(1); },
  gucors(v) { if (Dukkan.vip >= 2) { UI.open('demirci'); UI.U_.st.k = v; UI.redraw(1); return; } const n = G.npcs.find(n => n.k === 'temir'); UI.close(); if (!n) return; if (n.pos.distanceTo(G.pl.pos) > 45) { Kapi.git(0, () => { G.way = { x: n.pos.x, z: n.pos.z, npc: 'temir' }; }); } else G.way = { x: n.pos.x, z: n.pos.z, npc: 'temir' }; }
});
