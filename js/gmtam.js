'use strict';
/* ==================== GM TAM DONANIM ==================== */
/* GM kahramanı oyundaki her şeye sahiptir ve en güçlü kuşam üstündedir. Tek düğmeyle açık bütün görevleri de bitirir.
   Yalnız GM kahramanının kaydına dokunur; oyuncunun kendi kahramanı ve sıralamalar bundan etkilenmez. */
const Gmt = {
  son: null,
  /** bir yer için en güçlü eşya: ulu, sınıf takımı ve sıradan en üst nadirlik arasından SG'si en yüksek olan */
  esya(s) {
    const S = G.S, U = Gan.U_().filter(u => u.s === s).map(u => ({ n: u.ad, kb: 1.15, ul: u.k, soz: u.soz })), T = ['b', 'z'].map(t => ({ n: Gan.parcaAd(t, s), kb: 1.08, tk: t }));
    return [...U, ...T].map(q => ({ id: S.id++, s, ra: 5, lv: 100, up: 9, ...q }));
  },
  /** beş yer için bütün dizilişler denenir (3 üzeri 5), en yüksek SG kalır */
  kusan() {
    const S = G.S, K = Object.keys(SLOT), L = K.map(s => this.esya(s)), olc = () => Sg.guc(Guc.isle(G.taban(S), Guc.topla())); let en = -1, iyi = null; const d = K.map(() => 0);
    for (; ;) { K.forEach((s, i) => { S.eq[s] = L[i][d[i]]; }); const g = olc(); if (g > en) { en = g; iyi = d.slice(); } let i = 0; while (i < K.length && ++d[i] >= L[i].length) d[i++] = 0; if (i >= K.length) break; }
    K.forEach((s, i) => { S.eq[s] = L[i][iyi[i]]; L[i].forEach((it, j) => { if (j !== iyi[i]) S.items.push(it); }); });
  },
  /** kahramana oyundaki her şeyi verir */
  donat(S = G.S) {
    if (!Gm.mod || !S) return 0; const D = Dukkan.d, t = Date.now(), hep = (o, k, v = 1) => { for (const q of k) o[q] = v; };
    S.sv = SVEN; S.lvl = icS(SVEN); S.xp = 0; S.mount = 1; S.wing = 1; S.pot = 99; S.au = Math.max(S.au | 0, 5e8); S.dust = Math.max(S.dust | 0, 99999); S.tm = Math.max(S.tm | 0, 99999); S.yum = Math.max(S.yum | 0, 20); S.tk = { n: Math.max(99, S.tk?.n | 0), g: gunK(), b: gunK(), e: 1 }; S.kp = 126;
    S.q = QUESTS.length; S.qs = 0; S.qp = 0; S.arb = YAN.map(y => y.id); S.ar = null; S.bq = null; S.mts = Array.from({ length: YILB }, (_, i) => i);
    D.vp = Math.max(D.vp | 0, 20000); D.av = Math.max(D.av | 0, 999999); D.goz = 3; D.mus = Math.max(D.mus | 0, 999); D.yol && (D.yol.xp = YB * YX, D.yol.pr = 1); for (const k in SUS) for (const q of SUS[k]) D.sah[k + ':' + q.k] = 1;
    /* yoldaşlar */ { const V = new Set(S.pets.map(p => p.ad)); for (const p of [...PETS0, ...SUS.pet.map(q => q.p)]) if (!V.has(p.ad)) { V.add(p.ad); S.pets.push(JSON.parse(JSON.stringify(p))); } for (const p of S.pets) { p.lv = 100; p.ra = 4; p.xp = 0; } if (!(S.pet >= 0)) S.pet = 0; }
    /* gelişim */ for (const k of TASK) Gelis.d.t[k][TASN - 1] = Math.max(99, Gelis.d.t[k][TASN - 1]); Gelis.d.binek = Gelis.d.kanat = YILN; Gelis.d.yem = Gelis.d.tuy = 9999; Bec.d.r.fill(BKN); Bec.d.p.fill(BPN);
    /* yükseliş, boss yüreği, on iki hayvan */ Yuksel.d.b = YKS.length; Yuksel.d.s = null; Yurek.d.l = YRKN; Yurek.d.o = Math.max(Yurek.d.o | 0, 999); OnIki.d.t = Math.max(OnIki.d.t | 0, 9999); for (const y of YHV) OnIki.d.l[y[0]] = YHN;
    /* yardımcılar */ Yar.d.a = YRD.map(q => q.k); Yar.d.t = ['elci', 'ejder', 'gece']; if (G.pl) Yar.kur();
    /* yerler ve defterler */ Kule.d.en = Math.max(45, Kule.d.en | 0); Tek.d.en = TEKN; for (let i = 0; i < ZINB.length; i++) for (let k = 0; k < ZINK.length; k++) Zindan.d.y[i + '.' + k] ||= 1; ADAB.forEach((_, i) => { Ada.d.y[i] = Math.max(1, Ada.d.y[i] | 0); });
    { const d = Yilki.d; DON.forEach((c, i) => { const v = d.L.find(a => a.c === i); if (v) Object.assign(v, { h: 100, d: 100, k: 100 }); else if (d.L.length < YAGIL && i >= DON.length - YAGIL) d.L.push({ c: i, h: 100, d: 100, k: 100, g: 1, ad: c.ad }); }); d.m = 1023; }
    { const d = Kitap.d; for (const k in MOB) d.k[k] = Math.max(d.k[k] | 0, KTAV.at(-1)); for (const k in BOSS) d.b[k] = Math.max(d.b[k] | 0, KTBS.at(-1)); for (const q of ADAB) d.b[q.k] = Math.max(d.b[q.k] | 0, KTBS.at(-1)); for (const s in SLOT) d.e[s] = 63; for (const y of Kitap.yerler()) d.y[y[0]] ||= t; for (const p of Kitap.sayfalar()) d.a[p.k] = p.b; }
    { const d = Gizli.d; for (const q of GZL) d.f[q.k] ||= t; hep(d.b, [1, 2, 3, 4, 5]); }
    for (const u of UNV) if (!u.vip && !u.gm) Unvan.d[u.k] ||= t;
    S.stat.kill = Math.max(S.stat.kill | 0, 100000); S.stat.stone = Math.max(S.stat.stone | 0, 5000); S.rhg = SYF.map(q => q.s[0][0]);
    this.kusan(); S.items = S.items.slice(-24); if (G.pl) { G.recalc(1); this.son = null; Gelis.dagit(); Guclu.hepsi(); S.un = 'gm'; G.recalc(1); G.look(); const p = G.pl; p.hp = p.max; } S.gmk = 2; UI.dirty = 1; return 1;
  },
  /** açık bütün görevleri bitirir; [iş, sayı] listesi döner */
  bitir() {
    if (!Gm.mod) return []; const S = G.S, L = [], ek = (ad, n) => { if (n > 0) L.push([ad, n]); }, b = UI.banner, to = UI.toast, eg = G.egg; UI.banner = () => { }; UI.toast = () => { }; G.egg = () => { }; let n;
    try {
      n = Math.max(0, QUESTS.length - S.q); S.q = QUESTS.length; S.qs = S.qp = 0; S.ar = null; ek(_t('nsgbbnz', 'Destan görevi'), n);
      n = YAN.filter(y => !(S.arb || []).includes(y.id)).length; S.arb = YAN.map(y => y.id); ek(_t('dyg6ltp', 'Yan hikâye'), n);
      if (S.bq) { S.bq.p = S.bq.n; G.bqDone(); Bugun.say('gor'); ek(_t('e3zwne3', 'Av ilanı'), 1); }
      { const q = G.Q; if (q?.sz) { Buyruk.bitti(q); ek(_t('eurrixg', 'Göğün buyruğu'), 1); } }
      for (const [g, ad] of [[Dukkan.gun, _t('hec5ntz', 'Günlük iş')], [Dukkan.hft, _t('ljyfrsh', 'Haftalık iş')]]) { n = 0; g.n.forEach((m, i) => { if (g.p[i] < m) { g.p[i] = m; n++; } }); ek(ad, n); }
      if (!S.bgn.hep) { S.bgn.hep = 1; ek(_t('dqf2aje', 'Bugünün listesi'), 1); } n = 0; for (const q of Otag.isler()) if (!Otag.d.is[q[0]]) { Otag.yap(q[0]); n++; } ek(_t('8tqoaai', 'Yurt işi'), n);
      n = GZL.filter(q => !Gizli.d.f[q.k]).length; for (const q of GZL) Gizli.d.f[q.k] ||= Date.now(); ek(_t('h2mcqvg', 'Gizli yer'), n); n = Kitap.bekleyen().length; Kitap.al(); ek(_t('6nuiho7', 'Kitap bilgisi'), n);
      n = Muhur.d.p.filter(v => v < MHN).length; Muhur.d.p.fill(MHN); ek(_t('o8tdy5g', 'Mühür'), n); for (const p of G.S.pets) if (p.sf) p.sf.b = Date.now() - 1; ek(_t('e4e6iqq', 'Posta ve sefer'), Posta.bek().length + Sefer.topla()); for (const q of Posta.bek()) Posta.al(q.i);
      if (Dukkan.d.yol) Dukkan.d.yol.xp = YB * YX; n = 0; for (let i = 0; i < 3; i++) { const k = Arma.topla(); n += k; if (!k) break; } ek(_t('wgfan11', 'Armağan ve ödül'), n);
    } finally { UI.banner = b; UI.toast = to; G.egg = eg; }
    G.recalc(); G.save(1); UI.dirty = 1; Snd.fx('win'); this.son = L; return L;
  },
  /** hikâyeyi baştan oynamak isteyen GM için */
  bastan() { const S = G.S; S.q = 0; S.qs = S.qp = 0; S.arb = []; S.ar = S.bq = S.sz = null; G.save(1); UI.dirty = 1; },
  kart() {
    const L = this.son; return `<div class="gmtam"><h3>${_t('cy0mlix', 'Tam donanım')}</h3><p>${_t('yulupmj', 'Kahramanın {0}. seviyede. Bütün görünüşler, yoldaşlar, binekler, taşlar ve beceriler açık, en güçlü kuşam üstünde. Haklar bu kahramanda bitmez.', SVEN)}</p><div class="row"><button class="btn gold" data-a="gmtam" data-v="bitir">${_t('tkv2fn9', 'Bütün görevleri bitir')}</button><button class="btn sec" data-a="gmtam" data-v="donat">${_t('0mkww8o', 'En güçlü yap')}</button><button class="btn sec" data-a="gmtam" data-v="bastan">${_t('mud95e5', 'Destanı baştan başlat')}</button></div>${L ? `<div class="det gmson"><h4>${L.length ? _t('hgjzix6', 'Hepsi bitti') : _t('pm7wa02', 'Bitirilecek görev kalmamıştı')}</h4>${L.length ? `<ul>${L.map(([a, n]) => `<li>${a}<b>${fmt(n)}</b></li>`).join('')}</ul>` : ''}</div>` : ''}</div>`;
  }
};
{
  /* yeni ya da eski GM kahramanı ilk açılışta donatılır */
  const st = G.start; G.start = function (S) { const r = st.call(this, S); if (Gm.mod && (S.gmk | 0) < 2) { try { Gmt.donat(S); G.save(1); setTimeout(() => UI.banner(_t('66br199', 'GM hazır'), _t('4sdd593', 'Oyundaki her şey açık, en güçlü kuşam üstünde')), 4000); } catch (e) { console.warn(e); } } return r; };
  /* haklar tükenmez */
  for (const [o, f, n] of [[Zindan, 'kalan', ZING], [Arena, 'kalan', ARG], [Saat, 'hak', SBG], [Tek, 'hak', TEKG], [Tug, 'hak', TUGH], [Gur, 'kalan', GUH]]) { const e = o[f]; o[f] = function (...a) { const v = e.apply(this, a); return Gm.mod ? Math.max(v, n) : v; }; }
  const bl = Bugun.liste; Bugun.liste = function () { const L = bl.call(this); if (Gm.mod && this.d.hep) for (const q of L) q.v = true; return L; };
  /* panelde ilk sırada durur */
  const B = PAN.gm.body; PAN.gm.body = function (U_) { let h = B.call(this, U_); if (Gm.mod && Gm.key && h.includes('<!--guc-->')) h = Gmt.kart() + h; return h; };
  ACT.gmtam = v => { if (!Gm.mod || !Gm.key) return; if (v === 'donat') { Gmt.donat(); G.save(1); UI.toast(_t('a679ti1', 'En güçlü hâlindesin · SG {0}', Sg.kisa(Sg.get())), 'good'); } else if (v === 'bitir') { const L = Gmt.bitir(), n = L.reduce((a, q) => a + q[1], 0); UI.toast(n ? _t('qe1ur61', '{0} iş bitti', fmt(n)) : _t('pm7wa02', 'Bitirilecek görev kalmamıştı'), n ? 'good' : ''); } else { Gmt.bastan(); UI.toast(_t('jodow98', 'Destan baştan başlıyor'), 'good'); } UI.redraw(1); };
}
