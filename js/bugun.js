'use strict';
/* ==================== BUGÜN: ne yapayım? ==================== */
/* Sırası bellidir: önce hazır duran armağan, sonra saati olan etkinlik, sonra zindan ile boss, en son destan.
   Hepsi gerekmez, 90 puan yeter. Kaçan gün bir şey yakmaz. */
const BUGS = [[30, [['iksir', 5], ['tamga', 10]]], [60, [['toz', 3], ['tamga', 15]]], [90, [['akce', 25], ['toz', 3], ['mus', 1]]]];
const Bugun = {
  get d() { const S = G.S; let d = S.bgn; if (!d || d.g !== gunK()) d = S.bgn = { g: gunK(), boss: 0, gor: 0, al: {} }; return d; },
  say(k) { this.d[k] = (this.d[k] | 0) + 1; UI.dirty = 1; },
  liste() {
    const S = G.S, d = this.d, g = Dukkan.gun, a = Etk.an(), T = ETUR[a.k], R = Rehber, is = g.p.filter((p, i) => p >= g.n[i]).length, e = Etk.s.gd === gunK() ? Object.values(Etk.s.gn || {}).reduce((x, y) => x + y, 0) : 0, L = [];
    L.push({ ic: 'gift', ad: 'Günlük armağanını al', s: 'Yedi günde bir en büyüğü gelir', p: 10, v: !Arma.girVar(), b: 'Al', a: 'armaga', x: 'giris' });
    if (R.acik('etkin')) L.push({ ic: T.ic, ad: 'Bir etkinliğe katıl', s: T.ad + (a.canli ? ' sürüyor, ' + esur(a.kal) + ' kaldı' : ' ' + esur(a.kal) + ' sonra başlıyor'), p: 15, v: e > 0, b: 'Bak', a: 'gucac', x: 'etkin', ac: a.canli });
    if (R.acik('zindan')) L.push({ ic: 'zindan', ad: 'Zindandan sandık çıkar', s: Zindan.kalan() + ' sandık hakkın var', p: 15, v: Zindan.d.n > 0, b: 'Zindana', a: 'gucac', x: 'zindan' });
    if (R.acik('ada')) L.push({ ic: 'boss', ad: 'Saat bossunda pay sahibi ol', s: (Saat.canli() ? BOSS[Saat.k(Saat.ep())].ad + ' uyanık' : esur(G.bossT) + ' sonra uyanıyor') + ' · günde üç değerli ödül', p: 15, v: Saat.d.n > 0, b: 'Bosslar', a: 'tkac', x: 'ada:saat', ac: Saat.canli() });
    if (Takvim.acik('tek')) L.push({ ic: 'arena', ad: 'Ata Sınavı’na gir', s: Tek.d.en < TEKN ? 'Sıradaki ' + (Tek.d.en + 1) + '. basamak: ' + Tek.ad(Tek.d.en + 1) : Tek.hak() + ' ödüllü tekrar hakkın var', p: 10, v: d.tek > 0, b: 'Sınava', a: 'tkac', x: 'ada:tek' });
    if (Takvim.altinVar()) L.push({ ic: 'gunes', ad: 'Altın saatini başlat', s: Takvim.altinDk + ' dakika boyunca av deneyimi %50 fazla', p: 5, v: false, b: 'Başlat', a: 'altinbas' });
    if (R.acik('arena')) L.push({ ic: 'arena', ad: 'Er Meydanı’nda dövüş', s: Arena.kalan() + ' hakkın var, yenilsen de sayılır', p: 10, v: Arena.d.n > 0, b: 'Meydana', a: 'gucac', x: 'arena' });
    L.push({ ic: 'yol', ad: 'Günlük işlerden üçünü bitir', s: Math.min(3, is) + ' / 3 · avlanırken kendiliğinden ilerler', p: 30, k: Math.min(3, is) / 3, v: is > 2, b: 'İşler', a: 'gucac', x: 'yol' });
    if (G.Q || S.bq) L.push({ ic: 'rib', ad: 'Bir görev ya da av ilanı bitir', s: G.Q ? G.Q.ad : MOB[S.bq.k].ad + ' avı', p: 20, v: d.gor > 0, b: 'Götür', a: 'gucoto' }); else L.push({ ic: 'rib', ad: 'Bir görev ya da av ilanı bitir', s: 'Yazıt Bekçisi yeni ilan verir', p: 20, v: d.gor > 0, b: 'Git', a: 'git', x: 'ilan' });
    if (Takvim.acik('kule')) L.push({ ic: 'etkin', ad: 'Gök Kulesi’nden payını al', s: Kule.en ? 'Her gün bir kez' : 'Önce birinci kata çık', p: 10, v: Kule.en > 0 && !Kule.gunVar(), b: Kule.en ? 'Al' : 'Çık', a: Kule.en ? 'bgkule' : 'tkac', x: 'etkin:kule' });
    return L;
  },
  /** küçük seviyede açık iş azdır; çubuk yine 100 üstünden dolar */
  puan(L = this.liste()) { const t = L.reduce((a, q) => a + q.p, 0), n = L.reduce((a, q) => a + q.p * (q.v ? 1 : q.k || 0), 0); return Math.min(100, Math.round(n * Math.max(1, 100 / t))); },
  bek() { const p = this.puan(); return BUGS.filter(([n]) => p >= n && !this.d.al[n]); },
  topla() { let n = 0; for (const [k, L] of this.bek()) { this.d.al[k] = 1; Arma.ver(L, 'Günün ' + k + ' puan sandığı'); n++; } return n; },
  isik() { return this.bek().length > 0; },
  sayfa() {
    const L = this.liste(), p = this.puan(L), w = L.filter(q => !q.v), v = L.filter(q => q.v), hz = Arma.isik() || Avs.dolu() || this.isik() || Kule.gunVar() || Dukkan.isik('dukkan') || Dukkan.isik('yol');
    const kart = q => `<div class="gu ${q.v ? 'bit' : ''} ${q.ac ? 'acl' : ''}"><span class="kic">${ic(q.ic)}</span><span><b>${esc(q.ad)}</b><small>${q.v ? 'Tamam' : esc(q.s)}</small></span><em>${q.p}</em>${q.v ? '<i class="tik" aria-label="Bitti">✓</i>' : `<button class="btn sec" data-a="${q.a}" ${q.x ? `data-v="${q.x}"` : ''}>${q.b}</button>`}</div>`;
    return `${hz ? '<div class="row" style="margin-bottom:12px"><button class="btn gold" data-a="pktop">Hepsini topla</button></div>' : ''}${Avs.kart()}<div class="bgc"><b>${p}</b><span><span class="bar xp"><u style="transform:scaleX(${p / 100})"></u></span><small>Hepsi gerekmez, 90 puan yeter</small></span></div>
<div class="gir uc">${BUGS.map(([n, O]) => `<div class="${this.d.al[n] ? 'al' : p >= n ? 'on' : ''}"><b>${n} puan</b>${armK(O)}</div>`).join('')}</div>
<h3>${w.length ? 'Sıradaki işler' : 'Bugünlük her şey tamam'}</h3><div class="gul bug">${w.map(kart).join('')}</div>${v.length ? `<h3>Bitenler</h3><div class="gul bug">${v.map(kart).join('')}</div>` : ''}`;
  }
};
{
  PAN.bugun = { ad: 'Bugün', body: () => Bugun.sayfa() };
  const ga = Gan.ada, du = Gan.dunya, tn = G.turnIn, bq = G.bqDone; Gan.ada = function (...a) { Bugun.say('boss'); return ga.apply(this, a); }; Gan.dunya = function (b) { Bugun.say('boss'); return du.call(this, b); }; G.turnIn = function (...a) { Bugun.say('gor'); return tn.apply(this, a); }; G.bqDone = function (...a) { Bugun.say('gor'); return bq.apply(this, a); };
  Object.assign(ACT, { bgkule() { Kule.gunAl(); UI.redraw(); } });
}

/* ==================== HIZLI SÖZLER: yazmadan anlaş ==================== */
const HSOZ = ['Selam!', 'Boss var, gel!', 'Zindana gidelim mi?', 'Bana yardım et', 'Beni bekle', 'Geliyorum', 'Sağ ol!', 'Helal olsun!'];
{
  const en = UI.enter; UI.enter = function () { const r = en.call(this), f = $('#cf'); if (f && !$('#hsz')) { const e = document.createElement('div'); e.id = 'hsz'; e.setAttribute('aria-label', 'Hızlı sözler'); e.innerHTML = HSOZ.map(s => `<button type="button">${s}</button>`).join(''); f.append(e); e.addEventListener('pointerdown', v => v.preventDefault()); e.onclick = v => { const b = v.target.closest('button'); if (!b) return; v.preventDefault(); UI.sayIt(b.textContent); UI.chatOpen(0); }; } return r; };
}

/* ==================== YAZI BOYU ==================== */
const Yazi = { L: [[1, 'Olağan'], [1.12, 'Büyük'], [1.25, 'En büyük']], uygula() { document.documentElement.style.setProperty('--yz', G.S?.opt?.yz || 1); } };
{
  const st = G.start; G.start = function (S) { const r = st.call(this, S); Yazi.uygula(); return r; };
  const A = PAN.ayar, b0 = A.body; A.body = function (U_) { const v = G.S.opt.yz || 1; return b0.call(this, U_).replace('<label>Müzik', `<label>Yazı boyu<span class="seg">${Yazi.L.map(q => `<button data-a="yaziboy" data-v="${q[0]}" aria-pressed="${v === q[0]}">${q[1]}</button>`).join('')}</span></label><label>Müzik`); };
  ACT.yaziboy = v => { G.S.opt.yz = +v; Yazi.uygula(); G.save(1); UI.redraw(); };
}
