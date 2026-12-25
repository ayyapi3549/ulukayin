'use strict';
/* ==================== BUGÜN: ne yapayım? ==================== */
/* Sırası bellidir: önce hazır duran armağan, sonra saati olan etkinlik, sonra zindan ile boss, en son destan.
   Hepsi gerekmez, 90 puan yeter. Kaçan gün bir şey yakmaz. */
const BUGS = [[30, [['iksir', 5], ['tamga', 8]]], [60, [['toz', 2], ['tamga', 12]]], [90, [['akce', 12], ['toz', 2], ['mus', 1]]]];
const Bugun = {
  get d() { const S = G.S; let d = S.bgn; if (!d || d.g !== gunK()) d = S.bgn = { g: gunK(), boss: 0, gor: 0, al: {} }; return d; },
  say(k) { this.d[k] = (this.d[k] | 0) + 1; UI.dirty = 1; },
  liste() {
    const S = G.S, d = this.d, g = Dukkan.gun, a = Etk.an(), T = ETUR[a.k], R = Rehber, is = g.p.filter((p, i) => p >= g.n[i]).length, e = Etk.s.gd === gunK() ? Object.values(Etk.s.gn || {}).reduce((x, y) => x + y, 0) : 0, L = [];
    L.push({ ic: 'gift', ad: _t('6eiurnt', 'Günlük armağanını al'), s: _t('zdgv3vt', 'Yedi günde bir en büyüğü gelir'), p: 10, v: !Arma.girVar(), b: _t('fmcww4e', 'Al'), a: 'armaga', x: 'giris' });
    if (R.acik('etkin')) L.push({ ic: T.ic, ad: _t('kmk2lo3', 'Bir etkinliğe katıl'), s: T.ad + (a.canli ? ` ${_t('vogynar', 'sürüyor, {0} kaldı', esur(a.kal))}` : ` ${_t('ur5ohe5', '{0} sonra başlıyor', esur(a.kal))}`), p: 15, v: e > 0, b: _t('l4zglm3', 'Bak'), a: 'gucac', x: 'etkin', ac: a.canli });
    if (R.acik('zindan')) L.push({ ic: 'zindan', ad: _t('5d7k8vm', 'Zindandan sandık çıkar'), s: _t('nndz49c', '{0} sandık hakkın var', Zindan.kalan()), p: 15, v: Zindan.d.n > 0, b: _t('cfr3kaw', 'Zindana'), a: 'gucac', x: 'zindan' });
    if (R.acik('ada')) L.push({ ic: 'boss', ad: _t('cbx36ms', 'Saat bossunda pay sahibi ol'), s: _t('g4j4lh7', '{0} · günde üç değerli ödül', Saat.canli() ? _t('8fo12mc', '{0} uyanık', BOSS[Saat.k(Saat.ep())].ad) : _t('0wb8ed2', '{0} sonra uyanıyor', esur(G.bossT))), p: 15, v: Saat.d.n > 0, b: _t('9gbkjwp', 'Bosslar'), a: 'tkac', x: 'ada:saat', ac: Saat.canli() });
    if (Takvim.acik('tek')) L.push({ ic: 'arena', ad: _t('mevqfmr', 'Ata Sınavı’na gir'), s: Tek.d.en < TEKN ? _t('c9p7moq', 'Sıradaki {0}. basamak: {1}', Tek.d.en + 1, Tek.ad(Tek.d.en + 1)) : _t('i85i9g7', '{0} ödüllü tekrar hakkın var', Tek.hak()), p: 10, v: d.tek > 0, b: _t('9ebh9a5', 'Sınava'), a: 'tkac', x: 'ada:tek' });
    if (Takvim.altinVar()) L.push({ ic: 'gunes', ad: _t('dy9blx1', 'Altın saatini başlat'), s: _t('opq9yng', '{0} dakika boyunca av deneyimi %50 fazla', Takvim.altinDk), p: 5, v: false, b: _t('25oga2a', 'Başlat'), a: 'altinbas' });
    if (R.acik('arena')) L.push({ ic: 'arena', ad: _t('jkri0b6', 'Er Meydanı’nda dövüş'), s: _t('vm8c5ph', '{0} hakkın var, yenilsen de sayılır', Arena.kalan()), p: 10, v: Arena.d.n > 0, b: _t('ry81gw4', 'Meydana'), a: 'gucac', x: 'arena' });
    L.push({ ic: 'yol', ad: _t('9jpisla', 'Günlük işlerden üçünü bitir'), s: _t('p9oon57', '{0} / 3 · avlanırken kendiliğinden ilerler', Math.min(3, is)), p: 30, k: Math.min(3, is) / 3, v: is > 2, b: _t('p34mb1n', 'İşler'), a: 'gucac', x: 'yol' });
    if (G.Q || S.bq) L.push({ ic: 'rib', ad: _t('qlv0h53', 'Bir görev ya da av ilanı bitir'), s: G.Q ? G.Q.ad : _t('0xxx7q7', '{0} avı', MOB[S.bq.k].ad), p: 20, v: d.gor > 0, b: _t('1393af4', 'Götür'), a: 'gucoto' }); else L.push({ ic: 'rib', ad: _t('qlv0h53', 'Bir görev ya da av ilanı bitir'), s: _t('uh7dxj3', 'Yazıt Bekçisi yeni ilan verir'), p: 20, v: d.gor > 0, b: _t('p0t1nuh', 'Git'), a: 'git', x: 'ilan' });
    if (Takvim.acik('kule')) L.push({ ic: 'etkin', ad: _t('cayojcj', 'Gök Kulesi’nden payını al'), s: Kule.en ? _t('e6m0o3k', 'Her gün bir kez') : _t('wiul3v3', 'Önce birinci kata çık'), p: 10, v: Kule.en > 0 && !Kule.gunVar(), b: Kule.en ? _t('fmcww4e', 'Al') : _t('u1at68q', 'Çık'), a: Kule.en ? 'bgkule' : 'tkac', x: 'etkin:kule' });
    return L;
  },
  /** küçük seviyede açık iş azdır; çubuk yine 100 üstünden dolar */
  puan(L = this.liste()) { const t = L.reduce((a, q) => a + q.p, 0), n = L.reduce((a, q) => a + q.p * (q.v ? 1 : q.k || 0), 0); return Math.min(100, Math.round(n * Math.max(1, 100 / t))); },
  bek() { const p = this.puan(); return BUGS.filter(([n]) => p >= n && !this.d.al[n]); },
  topla() { let n = 0; for (const [k, L] of this.bek()) { this.d.al[k] = 1; Arma.ver(L, _t('nfti15b', 'Günün {0} puan sandığı', k)); n++; } return n; },
  isik() { return this.bek().length > 0; },
  sayfa() {
    const L = this.liste(), p = this.puan(L), w = L.filter(q => !q.v), v = L.filter(q => q.v), hz = Arma.isik() || Avs.dolu() || this.isik() || Kule.gunVar() || Dukkan.isik('dukkan') || Dukkan.isik('yol');
    const kart = q => `<div class="gu ${q.v ? 'bit' : ''} ${q.ac ? 'acl' : ''}"><span class="kic">${ic(q.ic)}</span><span><b>${esc(q.ad)}</b><small>${q.v ? _t('7tomfcj', 'Tamam') : esc(q.s)}</small></span><em>${q.p}</em>${q.v ? `<i class="tik" aria-label="${_t('jn7a7wp', 'Bitti')}">✓</i>` : `<button class="btn sec" data-a="${q.a}" ${q.x ? `data-v="${q.x}"` : ''}>${q.b}</button>`}</div>`;
    return `${hz ? `<div class="row" style="margin-bottom:12px"><button class="btn gold" data-a="pktop">${_t('bnj8f59', 'Hepsini topla')}</button></div>` : ''}${Avs.kart()}<div class="bgc"><b>${p}</b><span><span class="bar xp"><u style="transform:scaleX(${p / 100})"></u></span><small>${_t('ay5tum0', 'Hepsi gerekmez, 90 puan yeter')}</small></span></div>
<div class="gir uc">${BUGS.map(([n, O]) => `<div class="${this.d.al[n] ? 'al' : p >= n ? 'on' : ''}">${_t('8n77n4z', '<b>{0} puan</b>{1}', n, armK(O))}</div>`).join('')}</div>
<h3>${w.length ? _t('w3x3g6k', 'Sıradaki işler') : _t('xduhovm', 'Bugünlük her şey tamam')}</h3><div class="gul bug">${w.map(kart).join('')}</div>${v.length ? `<h3>${_t('wqnz2t8', 'Bitenler')}</h3><div class="gul bug">${v.map(kart).join('')}</div>` : ''}`;
  }
};
{
  PAN.bugun = { ad: _t('hsgjjm1', 'Bugün'), body: () => Bugun.sayfa() };
  const ga = Gan.ada, du = Gan.dunya, tn = G.turnIn, bq = G.bqDone; Gan.ada = function (...a) { Bugun.say('boss'); return ga.apply(this, a); }; Gan.dunya = function (b) { Bugun.say('boss'); return du.call(this, b); }; G.turnIn = function (...a) { Bugun.say('gor'); return tn.apply(this, a); }; G.bqDone = function (...a) { Bugun.say('gor'); return bq.apply(this, a); };
  Object.assign(ACT, { bgkule() { Kule.gunAl(); UI.redraw(); } });
}

/* ==================== HIZLI SÖZLER: yazmadan anlaş ==================== */
const HSOZ = [_t('66aewuw', 'Selam!'), _t('urunywo', 'Boss var, gel!'), _t('i656cak', 'Zindana gidelim mi?'), _t('3b9xqec', 'Bana yardım et'), _t('telyg7q', 'Beni bekle'), _t('salzil4', 'Geliyorum'), _t('e0tr08o', 'Sağ ol!'), _t('z1s5zi5', 'Helal olsun!')];
{
  const en = UI.enter; UI.enter = function () { const r = en.call(this), f = $('#cf'); if (f && !$('#hsz')) { const e = document.createElement('div'); e.id = 'hsz'; e.setAttribute('aria-label', _t('8ilnh2l', 'Hızlı sözler')); $('#chat').insertBefore(e, f); } return r; };
}

/* ==================== YAZI BOYU ==================== */
const Yazi = { L: [[1, _t('122e1k5', 'Olağan')], [1.12, _t('ayw7zzz', 'Büyük')], [1.25, _t('uf882kw', 'En büyük')]], uygula() { document.documentElement.style.setProperty('--yz', G.S?.opt?.yz || 1); } };
{
  const st = G.start; G.start = function (S) { const r = st.call(this, S); Yazi.uygula(); return r; };
  const A = PAN.ayar, b0 = A.body; A.body = function (U_) { const v = G.S.opt.yz || 1; return b0.call(this, U_).replace('<!--muz-->', () => `<label>${_t('rk2dzw1', 'Yazı boyu')}<span class="seg">${Yazi.L.map(q => `<button data-a="yaziboy" data-v="${q[0]}" aria-pressed="${v === q[0]}">${q[1]}</button>`).join('')}</span></label>`); };
  ACT.yaziboy = v => { G.S.opt.yz = +v; Yazi.uygula(); G.save(1); UI.redraw(); };
}

/* ==================== SİSTEM HABERLERİ: kim ne düşürdü, ne üretti ==================== */
/** [ne: d düşürdü, k kazandı, u üretti, o dövdü, r kader örsü, y yoldaş, a yabani at, s süs, n unvan, w kanat, ul ulu eşya] */
const HBF = { d: _t('xrrd0xm', 'düşürdü'), k: _t('t6n81ol', 'kazandı'), u: _t('c0m9lc5', 'üretti'), o: _t('l3rgzgz', 'dövdü'), r: _t('929oi4s', 'adlı silahı kader örsünde dövdü'), y: _t('an832vs', 'adlı yoldaşı kazandı'), a: _t('2sgmq1s', 'adlı yabani atı dizginledi'), s: _t('t6n81ol', 'kazandı'), n: _t('43sw57t', 'unvanını kazandı'), w: _t('t6n81ol', 'kazandı'), ul: _t('lhc813b', 'adlı ulu eşyayı buldu') };
const Haber = {
  L: [], Q: [], G: [], gt: 0, an: null, h: null, yer: 'ulukayin2.haber', MAX: 60, sk: 'd',
  yukle() { try { const L = JSON.parse(localStorage.getItem(this.yer)); if (Array.isArray(L)) this.L = L.filter(h => h && HBF[h.t] && typeof h.a === 'string' && typeof h.n === 'string').slice(-40); } catch (e) { } },
  sakla() { try { localStorage.setItem(this.yer, JSON.stringify(this.L.filter(h => h.t !== '-').slice(-40))); } catch (e) { } },
  /** haberin ağırlığı: 2 yalnız Sistem bölümüne, 3 ve üstü kayan yazıya da */
  onem(h) { return h.t === 'o' ? [0, 0, 0, 0, 0, 2, 2, 3, 4, 5][h.u] | 0 : h.t === 'w' || h.t === 'ul' ? 5 : h.t === 'r' || h.t === 'a' || h.t === 's' ? Math.max(3, h.r) : h.r; },
  /** kendi haberin: buraya yazılır, dünyadakilere de gider */
  ben(t, a, r = 2, u = 0) {
    if (!G.started || !(G.now > 2) || !G.S) return; const h = { t, r, u }; if (this.onem(h) < 2) return; if (t === 'w') Net.ev('Gk', a); else if (t === 'ul') Net.ev('Gu', a); else if (Net.n) { this.G.push([this.onem(h), t, 'dkuor'.includes(t) ? Dil.tr(a) : a, r, u]); if (this.G.length > 6) { this.G.sort((x, y) => y[0] - x[0]); this.G.length = 6; } }
    this.ekle(G.S.name, t, this.ad(t, a), r, u, 1);
  },
  /** anahtarla gelenlerin adı oyunun kendi listesinden okunur */
  ad(t, a) { return t === 'n' ? unvOf(a)?.ad : t === 's' ? (([x, k]) => susOf(x, k)?.ad)(String(a).split(':')) : t === 'w' ? susOf('kanat', a)?.ad : t === 'ul' ? ULU[G.S.cls]?.[a]?.ad : Dil.yer(str(a, 44).trim()); },
  ekle(n, t, a, r = 2, u = 0, b = 0) { if (!a || !HBF[t]) return; const h = { z: Date.now(), n: str(n, 16), t, a, r, u, b }; this.L.push(h); if (this.L.length > this.MAX) this.L.shift(); this.satir(h); this.sakla(); if (this.onem(h) >= (G.S.lvl < 15 ? 2 : 3) && G.S.opt.ky !== 0) { this.Q.push(h); if (this.Q.length > 5) { this.Q.sort((x, y) => this.onem(y) - this.onem(x)); this.Q.length = 5; this.Q.sort((x, y) => x.z - y.z); } } },
  /** eşyasız satır: katıldı, ayrıldı, seviye atladı */
  duz(t) { const h = { z: Date.now(), t: '-', a: str(t, 160) }; this.L.push(h); if (this.L.length > this.MAX) this.L.shift(); this.satir(h); },
  olay(q, a) {
    const o = G.others.get(q.id), t = str(a[0], 2); if (!o || !Object.hasOwn(HBF, t) || t === 'w' || t === 'ul') return; const n = performance.now(), H = (o.hbz ||= []); while (H.length && n - H[0] > 6e4) H.shift(); if (H.length > 24) return; H.push(n);
    this.ekle((o.gm ? 'GM ' : '') + o.name, t, this.ad(t, a[1]), num(a[2], 0, 5, 0) | 0, num(a[3], 0, 9, 0) | 0);
  },
  renk(h) { return h.t === 'n' ? UNR[clamp(h.r, 0, 5)][0] : h.t === 'w' || h.t === 'ul' || h.t === 's' ? '#ffd46a' : RAR[h.r].c; },
  /** haberin parçaları: ad, eşya, eylem */
  dok_(e, h) { const b = document.createElement('b'), i = document.createElement('i'); b.textContent = h.n; i.textContent = (h.t === 'n' ? '“' + h.a + '”' : h.a) + (h.t === 'o' ? ' +' + h.u : ''); i.style.color = this.renk(h); if (h.b) b.className = 'ben'; e.append(b, ', ', i, ' ' + HBF[h.t]); },

  /* ---- sohbetteki bölüm ---- */
  satir(h) { const S = $('#sis'); if (!S || !$('#chat').classList.contains('open') || this.sk !== 's') return; const dip = S.scrollHeight - S.scrollTop - S.clientHeight < 40; $('.bosh', S)?.remove(); S.append(this.p(h)); while (S.children.length > this.MAX) S.firstChild.remove(); if (dip) S.scrollTop = 1e6; },
  p(h) { const p = document.createElement('p'), z = document.createElement('time'), d = new Date(h.z), g = new Date(); z.textContent = d.toDateString() === g.toDateString() ? d.toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString(YER, { day: 'numeric', month: 'short' }); p.append(z); const s = document.createElement('span'); if (h.t === '-') { s.className = 'dz'; s.textContent = h.a; } else this.dok_(s, h); p.append(s); return p; },
  /** Sistem bölümü baştan çizilir */
  sayfa() { const S = $('#sis'); S.replaceChildren(...this.L.map(h => this.p(h))); if (!this.L.length) { const p = document.createElement('p'); p.className = 'bosh'; p.textContent = _t('smklabm', 'Henüz haber yok. Biri değerli bir eşya düşürünce ya da üretince burada adıyla yazar.'); S.append(p); } S.scrollTop = 1e6; },

  /* ---- yukarıdaki kayan yazı ---- */
  musait() { const c = document.body.classList; return !UI.cur && !Cine.on && !document.hidden && $('#egg').hidden && !c.contains('shn') && !c.contains('fot') && !c.contains('gecis') && !c.contains('kns') && !c.contains('srm') && !c.contains('sohb') && !c.contains('bilh'); },
  sustur() { this.Q.length = 0; this.an?.cancel(); this.an = null; this.h = null; const e = $('#kay'); if (e) e.hidden = true; },
  oyna(h) {
    const e = $('#kay'), s = e.firstChild; s.replaceChildren(); this.dok_(s, h); if (h.r > 1 && h.t !== 'n' && h.t !== 'w' && h.t !== 'ul' && h.t !== 's') { const q = document.createElement('small'); q.textContent = RAR[h.r].ad; s.append(' ', q); } e.style.setProperty('--rc', this.renk(h)); e.hidden = false; this.h = h;
    const W = e.clientWidth, w = s.offsetWidth, az = matchMedia('(prefers-reduced-motion: reduce)').matches, x = Math.max(8, (W - w) / 2);
    this.an = az ? s.animate([{ transform: `translateX(${x}px)` }, { transform: `translateX(${x}px)` }], 5000) : s.animate([{ transform: `translateX(${W}px)` }, { transform: `translateX(${-w - 10}px)` }], { duration: (W + w) / 72 * 1000, easing: 'linear' });
    this.an.onfinish = () => { this.an = null; this.h = null; if (!this.Q.length || !this.musait()) e.hidden = true; };
  },
  adim(dt) {
    if ((this.gt -= dt) <= 0) { this.gt = 2.4; if (this.G.length) { if (!Net.n) this.G.length = 0; else { this.G.sort((x, y) => y[0] - x[0]); const [, ...a] = this.G.shift(); Net.ev('Hb', ...a); } } }
    const m = this.musait(); if (this.an) { const p = this.an.playState; if (!m && p === 'running') { this.an.pause(); $('#kay').hidden = true; } else if (m && p === 'paused') { $('#kay').hidden = false; this.an.play(); } return; }
    if (!m) return; while (this.Q.length && Date.now() - this.Q[0].z > 24e4) this.Q.shift(); if (this.Q.length) this.oyna(this.Q.shift()); else if (!$('#kay').hidden) $('#kay').hidden = true;
  },

  /* ---- dolapta ve çantada "Yeni" ---- */
  dyn(U_) { return U_.st.dyn ||= new Set(Array.isArray(Dukkan.d.yn) ? Dukkan.d.yn : []); }
};
{
  const st = G.start; G.start = function (S) { Haber.yukle(); return st.call(this, S); };
  const ua = Unvan.adim; Unvan.adim = function (dt) { ua.call(this, dt); Haber.adim(dt); };
  const ne = G.netEv; G.netEv = function (q, t, a) { if (t === 'Hb') { Haber.olay(q, a); return; } return ne.call(this, q, t, a); };
  /* düşen ve kazanılan eşya */
  const gv = G.give; G.give = function (it, from) { const h = this.started && this.now > 2; if (h) it.yn = 1; const r = gv.call(this, it, from); if (Object.values(this.S.eq).includes(it)) delete it.yn; if (h && !it.ul) Haber.ben(from && from !== this.pl.pos ? 'd' : 'k', it.n, it.ra); return r; };
  /* birleştirme, örs, kader örsü */
  const by = Birles.yap; Birles.yap = function (U3, s) { const r = by.call(this, U3, s); if (r) { if (Object.values(G.S.eq).includes(r)) delete r.yn; else r.yn = 1; if (!s) Haber.ben('u', r.n, r.ra); } return r; };
  const bh = Birles.hepsi; Birles.hepsi = function () { const r = bh.call(this); if (r.n) Haber.ben('u', r.son.n, r.son.ra); return r; };
  const up = G.upgrade; G.upgrade = function (it) { const r = up.call(this, it); if (r) Haber.ben('o', it.n, it.ra, it.up); return r; };
  const bc = ACT['biçim']; ACT['biçim'] = async function (v, U_) { const o = U_.st.son; await bc.call(this, v, U_); const w = U_.st.son; if (w && w !== o) Haber.ben('r', w.ad, G.S.eq.silah?.ra | 0); };
  /* yoldaş, yabani at, kostüm ve kanat */
  const ap = G.addPet; G.addPet = function (p, a) { const r = ap.call(this, p, a); Haber.ben('y', p.ad, clamp(p.ra | 0, 0, 5)); return r; };
  const yk = Yilki.kazan; Yilki.kazan = function () { const r = yk.call(this), a = this.d.L[this.d.L.length - 1]; if (a) Haber.ben('a', a.ad, clamp(DON[a.c].n + 1, 2, 5)); return r; };
  const dv = Dukkan.ver; Dukkan.ver = function (t, v, s) { const y = SUS[t] && !this.var_(t, v), r = dv.call(this, t, v, s); if (y && this.var_(t, v)) { const d = this.d; d.yn = [...new Set([...(Array.isArray(d.yn) ? d.yn : []), t + ':' + v])].slice(-30); if (t === 'kanat') Haber.ben('w', v, 5); else if (t !== 'pet') Haber.ben('s', t + ':' + v, 4); } return r; };
  /* işaretler bakılınca kalkar */
  const D = PAN.dolap, a0 = D.after; D.after = function (U_, b) { a0?.call(this, U_, b); const d = Dukkan.d; if (!d.yn?.length) return; const q = U_.tab + ':' + Dolap.secili(U_); if (d.yn.includes(q)) { d.yn = d.yn.filter(x => x !== q); G.save(); } }; D.yeni = t => (Dukkan.d.yn || []).filter(q => q.startsWith(t + ':')).length; D.ilk = () => { const q = (Dukkan.d.yn || []).slice(-1)[0]?.split(':')[0]; return D.tabs.some(t => t[0] === q) ? q : undefined; };
  const cl = UI.close; UI.close = function () { if (this.cur === 'canta') for (const i of G.S.items) delete i.yn; if (this.cur === 'yoldas') for (const q of G.S.pets) delete q.yn; return cl.call(this); };
  const eq = G.equip; G.equip = function (it, q) { delete it.yn; return eq.call(this, it, q); };
}
