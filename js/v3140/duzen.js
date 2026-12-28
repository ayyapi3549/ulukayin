'use strict';
/* ==================== DÜZEN: Avcı Sandığı, kendi elinle ödülü, rahatlık ayarları, serin mod ==================== */
Object.assign(GL, {
  sandik: '<path d="M2 11V8.500A5.500 5.500 0 0 1 7.500 3h9A5.500 5.500 0 0 1 22 8.500V11h-7.500v-1.500h-5V11z"/><path d="M2 12.500h7.500V15h5v-2.500H22V20.500H2z"/><path d="M11 10.800h2v3h-2z" class="h"/>',
  degis: '<path d="M4 9.500A8 8 0 0 1 18.500 7M20 14.500A8 8 0 0 1 5.500 17" class="l"/><path d="M20.500 2.500v6.500H14zM3.500 21.500V15H10z"/>',
  kar: '<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17" class="l"/><path d="M8.800 3.500L12 6l3.200-2.500M8.800 20.500L12 18l3.200 2.500" class="l"/>'
});

/* ---------- sınıfa göre taş dizilişi ---------- */
const STAS = {
  alp: { a: { gok: 1.9, yer: 1.9, al: 1.2, kor: .6, ay: .6 }, s: _t('33ficuu', 'can, savunma ve saldırı taşları önde') }, yayci: { a: { al: 1.4, ay: 2.6, kor: 2.4, gok: .6, yer: .5 }, s: _t('va3n9ab', 'kritik ve saldırı taşları önde') },
  kam: { a: { al: 1.7, gok: 1.6, kor: 1.4, yer: .7, ay: .8 }, s: _t('wp0eyse', 'saldırı, can ve kritik hasar taşları önde') }, boru: { a: { al: 1.6, kor: 2, ay: 1.5, gok: .8, yer: .6 }, s: _t('z7np2su', 'saldırı ve kritik hasar taşları önde') }
};

/* ---------- Avcı Sandığı: sen yokken de dolar ----------
   Sekiz saatte dolar, yarısı alınabilir, taşan yanar. Kule katı ve seviye büyüdükçe içi de büyür. Kayıttaki yeri S.avs */
const AVST = 288e5, Avs = {
  acik: () => (G.S?.lvl || 1) >= 5,
  get d() { const S = G.S, n = Date.now(); let d = S.avs; if (!d || typeof d !== 'object' || !Number.isFinite(d.t)) d = S.avs = { t: n - AVST / 4, n: 0 }; if (d.t > n) d.t = n; return d; },
  get kt() { return Takvim.acik('sandik') ? 1.5 : 1; }, oran() { return G.S && this.acik() ? clamp((Date.now() - this.d.t) / AVST / this.kt, 0, 1) : 0; }, dolu() { return this.oran() >= 1; },
  icinde(f = this.oran()) { f *= this.kt; const l = G.S.lvl, e = Kule.en, t = (v, o = 0) => Math.floor(v * f + o); return { xp: Math.round(dkXp(l, 25 + e * .2) * f), altin: Math.round((3 + l * 1.7) * 130 * (1 + e * .02) * f), tamga: t(4 + e / 5), iksir: t(4), toz: t(1 + e / 20), esya: t(2), tas: l >= YUVA[0] ? t(2) : 0 }; },
  yaz(o) { return [['up', _t('ftlku3i', '{0} deneyim', Sg.kisa(o.xp)), o.xp], ['coin', _t('tpcnlk3', '{0} altın', Sg.kisa(o.altin)), o.altin], ['kilic', _t('fvgfd0f', '{0} eşya', o.esya), o.esya], ['gelis', _t('uway9sf', '{0} taş', o.tas), o.tas], ['boss', _t('q415bhj', '{0} tamga', o.tamga), o.tamga], ['pot', _t('kyijrir', '{0} iksir', o.iksir), o.iksir], ['dust', _t('emazcym', '{0} düş tozu', o.toz), o.toz]].filter(q => q[2] > 0); },
  /** hep: toplu alımda yarısı dolmadan dokunma */
  al(hep) {
    const f = this.oran(), S = G.S; if (f < (hep ? .5 : .1)) return 0; const o = this.icinde(f), d = this.d; d.t = Date.now(); d.n = (d.n | 0) + 1; S.au += o.altin; G.addXp(o.xp / Dukkan.carp('xp')); S.pot += o.iksir; S.dust += o.toz; if (o.tamga) Etk.ver(o.tamga); if (o.tas) Gelis.dus(o.tas);
    for (let i = 0; i < o.esya; i++) G.give(G.item(pick(rnd, Object.keys(SLOT)), Math.max(1, S.lvl), G.roll([60, 35.5, 4.3, .2, 0])), G.pl.pos); UI.banner(_t('9laznbv', 'Avcı Sandığı açıldı'), this.yaz(o).slice(0, 4).map(q => q[1]).join(' · ')); Snd.fx('rare'); Fx.pillar(G.pl.pos, 2, 14, '#ffd46a', 1.4); UI.dirty = 1; G.save(1); return 1;
  },
  sure() { const k = Math.max(1, Math.ceil(AVST * this.kt * (1 - this.oran()) / 6e4)), s = Math.floor(k / 60), d = k % 60; return s ? _t('636hxe9', '{0} saat{1}', s, d ? ` ${_t('uhgwif2', '{0} dk', d)}` : '') : _t('5wjb0a4', '{0} dakika', d); },
  kart() {
    if (!this.acik()) return ''; const f = this.oran(), D = f >= 1, o = this.icinde(Math.max(f, .02)), y = this.yaz(o);
    return `<div class="avs ${D ? 'on' : ''}"><i>${smR(D ? 'sandik3' : 'sandik2')}</i><span>${_t('ehslwly', '<b>Avcı Sandığı</b>')}<small>${D ? _t('jbeb9fd', 'Doldu. Topla ki yeniden dolmaya başlasın') : _t('eensaas', '%{0} dolu, {1} sonra dolar', Math.floor(f * 100), this.sure())}</small><span class="bar xp"><u style="transform:scaleX(${f.toFixed(3)})"></u></span></span><button class="btn ${f >= .5 ? 'gold' : 'sec'}" data-a="avsal" ${f >= .1 ? '' : 'disabled'}>${_t('lg5b7lh', 'Topla')}</button><div class="arm">${y.map(q => `<span>${ic(q[0])}<i>${q[1]}</i></span>`).join('')}</div><p class="note">${_t('fynrq6k', 'Oyun kapalıyken de dolar. Seviyen ve kule katın yükseldikçe içi büyür.')}</p></div>`;
  },
  /** oyuna dönünce bir kez haber ver */
  sor(dt) { if (this.sr || !this.acik()) return; this.st = (this.st || 0) + dt; if (this.st < 9 || UI.mesgul() || G.combat > 0 || Cagri.L.length || Zindan.on || Arena.on) return; this.sr = 1; if (this.oran() < .5) return; const L = this.yaz(this.icinde()).slice(0, 4).map(q => q[1]).join(', '); Cagri.ac({ k: 'avs', ad: this.dolu() ? _t('es0b3o1', 'Avcı Sandığın doldu') : _t('cxvakda', 'Avcı Sandığın %{0} dolu', Math.floor(this.oran() * 100)), s: _t('8y8jwg2', 'Sen yokken biriken: {0}', L), ev: _t('lg5b7lh', 'Topla'), ha: _t('eq8f2dq', 'Sonra'), t: 30, evet: () => this.al() }); }
};
ACT.avsal = () => { Avs.al(); UI.redraw(1); };
ACT.isler = v => UI.open('yol', v || undefined);

/* ---------- kendi elinle: oto çoğunlukla kapalıyken alınan büyük zafere ek ödül, günde 10 kez ---------- */
const ELN = 10, El = {
  t: 0, a: 0, b: 0, y: 0,
  adim(dt) { const y = (Zindan.on ? 1 : 0) + (Arena.on ? 2 : 0) + (Kule.on ? 4 : 0); if (y !== this.y) { this.y = y; this.t = this.a = 0; } if (G.combat > 0) { this.t += dt; if (G.auto) this.a += dt; this.b = 0; } else if ((this.b += dt) > 8 && !Zindan.on) this.t = this.a = 0; },
  get d() { const S = G.S, k = gunK(); if (!S.elo || !/^\d{4}-\d{2}-\d{2}$/.test(S.elo.g) || S.elo.g < k) S.elo = { g: k, n: 0 }; return S.elo; },
  el() { return this.t > 3 && this.a < this.t * .3; },
  odul() { if (!this.el()) return 0; const S = G.S, d = this.d, l = S.lvl; this.t = this.a = 0; S.stat.el = (S.stat.el | 0) + 1; if (d.n >= ELN) return 0; d.n++; const x = Math.round(dkXp(l, 1)), a = 25 + l * 12; S.au += a; G.addXp(x / Dukkan.carp('xp')); Etk.ver(2); G.save(1); setTimeout(() => { UI.toast(_t('9caxefm', 'Kendi elinle yendin: +{0} deneyim, +{1} altın, 2 tamga', Sg.kisa(x), fmt(a)), 'good'); }, 2300); return 1; }
};
{
  const bd = G.bossDown; G.bossDown = function (b) { const v = b.solo ? b.mineF > 0 : b.mineF >= SBPAY, r = bd.call(this, b); if (v) El.odul(); return r; };
  const ad = Ada.dustu; Ada.dustu = function (b) { const v = b.mineF >= .02, r = ad.call(this, b); if (v) El.odul(); return r; };
  const zb = Zindan.bitti; Zindan.bitti = function () { const v = this.R && !this.R.son && !this.R.B.oz && this.kalan() > 0, r = zb.call(this); if (v) El.odul(); return r; };
  const ab = Arena.bitti; Arena.bitti = function (v, ne) { const o = v && !this.son && this.on && this.tur === 'golge', r = ab.call(this, v, ne); if (o) El.odul(); return r; };
  const oo = Oba.olay; Oba.olay = function (k, n = 1) { if ('kill stone elite ada zindan etkin kat arena'.split(' ').includes(k)) Dukkan.hftOlay(k, n); return oo.call(this, k, n); };
  UNV.push({ k: 'el1', g: 'savas', r: 2, ad: _t('jvlxbv5', 'Kendi Elinle'), s: _t('8nuwgm8', 'Otoya güvenmeden 25 büyük zafer kazan'), n: 25, h: S => S.stat?.el || 0, o: { atk: 3, crit: 1 } }, { k: 'avs1', g: 'gelisim', r: 1, ad: _t('ep3j1px', 'Sandık Bekçisi'), s: _t('foandd7', 'Avcı Sandığını 20 kez boşalt'), n: 20, h: S => S.avs?.n || 0, o: { hp: 2, au: 5 } });
}

/* ==================== RAHATLIK ==================== */
const DOKUN = matchMedia('(pointer: coarse)').matches, APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const Titre = {
  /** Android uygulamasında köprüden, Android tarayıcısında doğrudan. iPhone sayfalara titreşim izni vermez */
  get var_() { const K = window.Kabuk; return K ? typeof K.titre === 'function' : DOKUN && !APPLE && typeof navigator.vibrate === 'function'; },
  ver(ms, ara = 140) { const n = performance.now(); if (n - (this.s || -1e4) < ara || G.S?.opt?.tit === 0 || !this.var_ || document.hidden) return; this.s = n; try { window.Kabuk ? window.Kabuk.titre(ms) : navigator.vibrate(ms); } catch (e) { /* cihaz istemedi */ } }
};
/* can azalınca: kenarda yavaş kızıl nabız, savaşta kalp atışı, iksir tuşunda çerçeve. Saniyede en çok bir buçuk atış; hareket azaltılmışsa nabız atmaz, sabit durur */
const AzCan = {
  on: false, f: 0, v: 0,
  adim(dt) {
    const p = G.pl, k = p?.alive && !Cine.on && !Foto.on ? p.hp / p.max : 1, on = k < (this.on ? .36 : .3); if (on !== this.on) { this.on = on; this.f = 0; this.v = -1; $('#pot').classList.toggle('acil', on); if (!this.e) { this.e = document.createElement('i'); this.e.id = 'azc'; $('#hud').before(this.e); } this.e.hidden = !on; } if (!on) return;
    this.f += dt * (k < .15 ? 1.5 : 1.1); this.e.style.opacity = Main.calm ? .7 : (.35 + .65 * Math.max(0, Math.cos(this.f * TAU)) ** 2).toFixed(2); const v = Math.floor(this.f); if (v !== this.v) { this.v = v; if (G.combat > 0) Snd.fx('kalp'); }
  }
};
const Rahat = {
  ayar() {
    const o = G.S.opt, seg = (a, v, L) => `<span class="seg">${L.map(q => `<button data-a="${a}" data-v="${q[0]}" aria-pressed="${v === q[0]}">${q[1]}</button>`).join('')}</span>`;
    return `<h3>${_t('mpvwz0f', 'Rahatlık')}</h3><div class="set"><label>${_t('952lal0', 'Koşarken kamera ardına geçsin{0}', seg('rkt', o.kt ?? 1, [[0, _t('8eweet4', 'Hayır')], [1, _t('0d2vi3m', 'Ağır')], [2, _t('8pnlt45', 'Çabuk')]]))}</label><label>${_t('vjgs1y9', 'Beceri ışıkları{0}', seg('rgk', o.gk === 0 ? 0 : 1, [[1, _t('g6xbuw8', 'Yeni')], [0, _t('rd5z1o7', 'Eski')]]))}</label><label>${_t('mj6kkng', 'Savaş sesleri{0}', seg('rss', o.ss === 0 ? 0 : 1, [[1, _t('g6xbuw8', 'Yeni')], [0, _t('rd5z1o7', 'Eski')]]))}</label><label>${_t('te9cgmg', 'Hasar sayısı{0}', seg('rhs', o.hs | 0, [[0, _t('b75ny18', 'Hepsi')], [1, _t('ynp7hjt', 'Kritik')], [2, _t('xmknhap', 'Kapalı')]]))}</label><label>${_t('aedjo94', 'Başkalarının kanadı{0}', seg('rkg', o.kg === 0 ? 0 : 1, [[1, _t('ruaukwi', 'Göster')], [0, _t('mdd1m16', 'Gizle')]]))}</label><label>${_t('fm90itu', 'Kanat alevi ve çarkı{0}', seg('rka', o.ka === 0 ? 0 : 1, [[1, _t('fn6r5l3', 'Açık')], [0, _t('xmknhap', 'Kapalı')]]))}</label><label>${_t('uzyfjcl', 'Boss yıkılırken ağır çekim{0}', seg('rsd', o.sd === 0 ? 0 : 1, [[1, _t('fn6r5l3', 'Açık')], [0, _t('xmknhap', 'Kapalı')]]))}</label><label>${_t('t6amhgh', 'Ekran sarsıntısı{0}', seg('rsar', this.sar(), [[1, _t('p3qwh5v', 'Tam')], [.4, _t('jdm6ag0', 'Az')], [0, _t('xmknhap', 'Kapalı')]]))}</label><label>${_t('cpfiuyw', 'Yukarıdaki kayan yazı{0}', seg('rky', o.ky === 0 ? 0 : 1, [[1, _t('fn6r5l3', 'Açık')], [0, _t('xmknhap', 'Kapalı')]]))}</label>${Titre.var_ ? `<label>${_t('gq24w50', 'Titreşim{0}', seg('rtit', o.tit === 0 ? 0 : 1, [[1, _t('fn6r5l3', 'Açık')], [0, _t('xmknhap', 'Kapalı')]]))}</label>` : ''}</div><div class="gmd" style="margin-top:14px"><i>${ic('kar')}</i><span>${_t('7mkf585', '<b>Serin mod</b>')}<small>${_t('u8ky4lk', 'Ekran kararır, kahramanın avlanmayı sürdürür. Telefon az ısınır, pil az gider.')}</small></span><button class="btn" data-a="serin">${_t('25oga2a', 'Başlat')}</button></div><div class="set"><label>${_t('1mnmkya', 'Otoda dokunmazsan karart{0}', seg('srd', Pil.sure(), [[0, _t('sv0x3fp', 'Hiç')], [3, _t('rt3ptzn', '3 dk’da')], [10, _t('bhhwn5d', '10 dk’da')]]))}</label></div><p class="note">${_t('i4weei0', '“Akıllı” akıcılık, parmağın ekrandayken 60 kare, otoda ve menüde 30 kare çizer. Üç dakika dokunmazsan ekran açık kalır, yalnız daha az çizer. Telefonu en az bu yorar.')}</p>`;
  },
  /** ekran sarsıntısının payı: 0, .4 ya da 1 */
  sar() { return G.S?.opt?.sar ?? 1; },
  /** başka oyuncunun kanadı ve aurası */
  gizle(o) { const g = G.S?.opt?.kg === 0; if (!g && !o._gz) return; o._gz = g; o.body?.wn?.forEach(w => { w.root.visible = !g; }); if (o.aur) o.aur.o.root.visible = !g; }
};
Object.assign(ACT, { rkt(v) { G.S.opt.kt = +v; G.save(1); UI.redraw(); }, rhs(v) { G.S.opt.hs = +v; G.save(1); UI.redraw(); }, rkg(v) { G.S.opt.kg = +v; G.save(1); UI.redraw(); }, rka(v) { G.S.opt.ka = +v; G.save(1); UI.redraw(); }, rsd(v) { G.S.opt.sd = +v; G.save(1); UI.redraw(); }, rky(v) { G.S.opt.ky = +v; if (!+v) Haber.sustur(); G.save(1); UI.redraw(); }, rsar(v) { G.S.opt.sar = +v; if (+v) Fx.shake = .7; G.save(1); UI.redraw(); }, rtit(v) { G.S.opt.tit = +v; Titre.ver(40, 0); G.save(1); UI.redraw(); }, serin() { Serin.ac(); } });

/* ---------- ekran uyumasın: oto sürerken ---------- */
const Uyanik = { t: 0, adim(dt) { if ((this.t -= dt) > 0) return; this.t = 4; const g = !!(G.auto || Serin.on) && !document.hidden; if (g && !this.k && !this.b && navigator.wakeLock) { this.b = 1; navigator.wakeLock.request('screen').then(k => { this.b = 0; this.k = k; k.addEventListener('release', () => { this.k = null; }); }, () => { this.b = 0; this.t = 60; }); } else if (!g && this.k) { this.k.release().catch(() => { }); this.k = null; } } };

/* ---------- serin mod: çizim durur, oyun sürer ---------- */
const Serin = {
  on: 0, el: performance.now(),
  ac() {
    if (this.on || !G.started || !G.pl || Arena.on) return; UI.close(); if (!Balik.on && !G.auto) UI.auto(1); const S = G.S; this.b = { t: Date.now(), k: S.stat.kill, au: S.au, sv: S.sv, id: S.id }; let e = $('#srn'); if (!e) { e = document.createElement('section'); e.id = 'srn'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', _t('18whab6', 'Serin mod')); e.innerHTML = `<div><time></time><p class="sa"></p><span class="bar hp"><u></u></span><dl></dl><p class="sn"></p><button class="btn sec">${_t('b3xcl2r', 'Oyuna dön')}</button></div>`; document.body.append(e); $('button', e).onclick = () => this.kapat(); }
    e.hidden = false; document.body.classList.add('srm'); this.on = 1; this.y = 0; this.z = 0; this.yaz(); if (!DOKUN) $('button', e).focus({ preventScroll: true });
  },
  kapat() { if (!this.on) return; this.on = 0; this.el = performance.now(); $('#srn').hidden = true; document.body.classList.remove('srm'); G.cam.snap = 1; UI.dirty = 1; },
  yaz() {
    const e = $('#srn'), S = G.S, b = this.b, p = G.pl, n = Date.now(), T = (q, v) => { if (q.textContent !== v) q.textContent = v; }, dk = Math.floor((n - b.t) / 6e4), al = S.sv - b.sv; T($('time', e), new Date(n).toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' })); T($('.sa', e), _t('vnyarnj', '{0} · {1}. seviye, %{2}', S.name, S.sv, Math.floor(clamp(S.xp / svNeed(S.sv), 0, 1) * 100))); $('.hp u', e).style.transform = `scaleX(${clamp(p.hp / p.max, 0, 1).toFixed(3)})`;
    const L = [[_t('v4shze7', 'Süre'), dk < 60 ? _t('uhgwif2', '{0} dk', dk) : _t('xjf5haf', '{0} sa {1} dk', Math.floor(dk / 60), dk % 60)], [_t('dsjh6io', 'Avlanan'), fmt(S.stat.kill - b.k)], [_t('fa74rph', 'Altın'), Sg.kisa(Math.max(0, S.au - b.au))], [_t('538yioi', 'Seviye'), al ? '+' + al : _t('zhwg6p0', 'Aynı')]], h = L.map(q => `<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join(''), dl = $('dl', e); if (dl._h !== h) { dl._h = h; dl.innerHTML = h; }
    T($('.sn', e), !p.alive ? _t('pqclltl', 'Yıkıldın, birazdan kalkıyorsun.') : S.pot < 3 ? _t('7zbnkpe', 'İksirin azalıyor.') : _t('eiz4dnt', 'Görev konuşmaları sen dönünce sürer.'));
    /* yazı hep aynı yerde kalıp ekranı yormasın */ const k = Math.floor(n / 45e3) % 8; $('div', e).style.transform = `translate(${[0, 9, 14, 9, 0, -9, -14, -9][k]}px, ${[-14, -9, 0, 9, 14, 9, 0, -9][k]}px)`;
  },
  adim(dt) {
    if (this.on) { if ((this.y -= dt) <= 0) { this.y = 1; this.yaz(); } if (Arena.on || (UI.busy() && (this.z += dt) > 1.2)) this.kapat(); else if (!UI.busy()) this.z = 0; return; }
    /* uzun süre dokunulmadan oto sürerse */
    if (!DOKUN || !Pil.sure() || !G.auto || UI.mesgul() || Zindan.on || Kule.on || Arena.on || Balik.on || Cagri.L.length || performance.now() - this.el < Pil.sure() * 6e4) return; Pil.sor();
  }
};
addEventListener('pointerdown', () => { Serin.el = performance.now(); }, { capture: true, passive: true });

/* ---------- oyuna bağlantılar ---------- */
{
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); El.adim(dt); Avs.sor(dt); Serin.adim(dt); Uyanik.adim(dt); return r; };
  const ot = G.otherStep; G.otherStep = function (o, dt) { const r = ot.call(this, o, dt); Rahat.gizle(o); return r; };
  const bt = G.botStep; G.botStep = function (o, dt) { const r = bt.call(this, o, dt); Rahat.gizle(o); return r; };
  /* hasar sayıları: yalnız senin vuruşların süzülür, aldığın hasar hep görünür */
  const fl = Fx.float; Fx.float = function (p, t, c, s, o) { if (Serin.on) return; if (o && 'crit' in o && /^\d/.test(t)) { if (o.crit) Titre.ver(9, 260); const h = G.S?.opt?.hs | 0; if (h > 1 || (h && !o.crit)) return; } return fl.call(this, p, t, c, s, o); };
  const hp = G.hurtPl; G.hurtPl = function (...a) { const p = this.pl, o = p.hp, r = hp.apply(this, a); if (p.hp < o) Titre.ver(p.hp <= 0 ? 120 : 24, 320); return r; };
  const up = G.upgrade; G.upgrade = function (it) { const r = up.call(this, it); if (r !== null) Titre.ver(r ? 60 : 18, 0); return r; };
  const ax = G.addXp; G.addXp = function (n) { const l = this.S.lvl, r = ax.call(this, n); if (this.S.lvl > l) Titre.ver(90, 0); return r; };
  const rl = Rehber.liste; Rehber.liste = function () { const r = rl.call(this); if (Avs.oran() >= .5) r[0].push({ ic: 'sandik', ad: Avs.dolu() ? _t('es0b3o1', 'Avcı Sandığın doldu') : _t('tyk7so8', 'Avcı Sandığında birikenler var'), s: Avs.yaz(Avs.icinde()).slice(0, 3).map(q => q[1]).join(', '), b: _t('lg5b7lh', 'Topla'), a: 'avsal' }); return r; };
  ACT.muska = () => { const d = Dukkan.d; d.mk = d.mk === 0 ? 1 : 0; G.save(1); UI.redraw(1); };
}
