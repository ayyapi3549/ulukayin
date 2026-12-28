'use strict';
/* ==================== BOSSLAR: saat bossu ve Ata Sınavı ==================== */
/* Saat bossu: her saat başı uyanır, yirmi dakika kalır, dünyadaki herkes aynı cana vurur. Günde üç yenişi değerlidir.
   Ata Sınavı: yalnız senin girdiğin meydan. Elli beş basamak, her basamakta bir öncekinden güçlü boss.
   Kızıl Ada sayfası (ada.js) üçüncü sekmede durur. */
const SBG = 3, SBPAY = .03, SBO = [87, 12.4, .6], SBKES = 9, SBULU = 75;
const TEKN = 55, TEKG = 3, TEKS = 210, TEKKES = 7, TEKO = [32, 56, 11, 1], TEKD = ['', _t('tnbxodg', 'Azgın'), _t('tsp2rln', 'Ulu'), _t('i9ka5l9', 'Kadim')];
const TEKL = (() => {
  const A = ADAB.map(b => Object.assign({}, b)), B = [
    { k: 'tepegoz', m: 'tepegoz', ad: BOSS.tepegoz.ad, sc: 2.9, c: '#ffb04a', sira: ['vur', 'yagmur', 'atil', 'vur'], ip: _t('5qosp63', 'Kaya fırlatır. Yerdeki halka kapanmadan çık.') },
    { k: 'sahmeran', m: 'sahmeran', ad: BOSS.sahmeran.ad, sc: 2.9, c: '#4aff9a', sira: ['yagmur', 'dalga', 'cizgi', 'halka'], fis: 1, ip: _t('47kwqmi', 'Zehri yerde fışkırır. Yerinde durma, hep yürü.') },
    { k: 'erlik', m: 'erlik', ad: BOSS.erlik.ad, sc: 3.2, c: '#ff4a22', sira: ['halka', 'cizgi', 'yagmur', 'vur', 'yavru'], yav: ['kormos', 'tazi'], ip: _t('ayydg4g', 'Öfkesi arttıkça hızlanır. Şifayı sona sakla.') },
    { k: 'bozata', m: 'bozata', ad: _t('oxjyodo', 'Boz Ata'), sc: 2.7, c: '#ffc27a', sira: ['atil', 'vur', 'atil', 'yavru'], yav: ['kurt', 'sirtlan'], ip: _t('1eqkk8w', 'Yolu işaretleyip koşar. Çizginin dışına yuvarlan.') },
    { k: 'ormanana', m: 'ormanana', ad: _t('xa1dif4', 'Orman Anası'), sc: 1.9, c: '#9be24a', sira: ['yagmur', 'yavru', 'vur', 'dalga'], yav: ['orumcek', 'cin'], fis: 1, ip: _t('g731jgd', 'Yavrularını çağırır. Önce onları temizle.') },
    { k: 'yediyel', m: 'yediyel', ad: _t('c6mb36n', 'Yedi Başlı Yel'), sc: 2, c: '#8fdcff', sira: ['cizgi', 'atil', 'yagmur', 'cizgi'], ip: _t('7mzglvb', 'Her baş ayrı yöne üfler. Işınların arasında dur.') },
    { k: 'balbalbey', m: 'balbalbey', ad: _t('edkpzp1', 'Balbal Bey'), sc: 1.95, c: '#ffb04a', sira: ['vur', 'dalga', 'vur', 'halka'], fis: 1, ip: _t('rwjm6k6', 'Ağır vurur, geç doğrulur. Vuruşundan sonra yüklen.') },
    { k: 'ayazbeyi', m: 'ayazbeyi', ad: _t('xhpx7tf', 'Ayaz Beyi'), sc: 2, c: '#9fe0ff', sira: ['halka', 'yagmur', 'atil', 'yavru'], yav: ['buzcuk', 'karparsi'], ip: _t('nh3o3zr', 'Halka çizince dibine gir, kenarda kalan donar.') },
    { k: 'kizilbey', m: 'kizilbey', ad: _t('jrbizt9', 'Kızıl Tepe Beyi'), sc: 2.3, c: '#ff5a3a', sira: ['atil', 'vur', 'cizgi', 'vur', 'yavru'], yav: ['tazi', 'demirer'], ip: _t('i8zwsqm', 'Üst üste vurur. Üçüncü vuruştan sonra karşılık ver.') },
    { k: 'ayazkagan', m: 'ayazkagan', ad: _t('a9ptqry', 'Ayaz Kağan'), sc: 2.2, c: '#7ad0ff', sira: ['halka', 'dalga', 'yagmur', 'atil'], fis: 1, ip: _t('gndyiq6', 'Önce halka, ardından dalga gelir. İçeri gir, sonra kaç.') },
    { k: 'abra', m: 'abra', ad: _t('afjwrdr', 'Abra'), sc: 1.6, c: '#ff5a2a', sira: ['cizgi', 'atil', 'halka', 'yagmur'], ip: _t('1mlivi1', 'Dört yana ışın salar, ardından atılır. Hiç durma.') },
    { k: 'yerkagan', m: 'yerkagan', ad: _t('a8regae', 'Yer Kağanı'), sc: 2.2, c: '#7aff8a', sira: ['vur', 'dalga', 'halka', 'yagmur', 'vur'], fis: 1, ip: _t('ubbptz7', 'Adımı yeri sarsar. Dalga geçince içeri gir.') }
  ], H = Object.fromEntries([...A, ...B].map(b => [b.k, b])); return 'bozata alabas ormanana kokbas bulan yediyel tepegoz balbalbey demir ayazbeyi yelbe sahmeran kizilbey karakura ayazkagan yutpa abra erlik yerkagan karas'.split(' ').map(k => H[k]);
})();
const tekLv = n => Math.max(2, Math.round(2 + (n - 1) * 98 / (TEKN - 1)));

/* ---------- saat bossu ---------- */
const Saat = {
  ep: (t = Date.now() / 1000) => Math.floor(t / BP), k: e => BOSS_ORDER[(e % BOSS_ORDER.length + BOSS_ORDER.length) % BOSS_ORDER.length], bas: e => new Date(e * BP * 1000),
  get d() { const S = G.S; let d = S.sb; if (!d || typeof d !== 'object') d = S.sb = {}; if (d.g !== gunK()) { d.g = gunK(); d.n = 0; } for (const k of ['n', 's', 'u']) d[k] = d[k] | 0; return d; },
  hak() { return Math.max(0, SBG - this.d.n); },
  /** yeniş yazılır; değerli ödül hakkı varsa harcanır */
  al(ep) { const d = this.d; d.o = ep; if (d.n >= SBG) return 0; d.n++; G.S.stat.sb = (G.S.stat.sb | 0) + 1; return 1; },
  /** iki eşya, bir muska; efsanevi en geç SBKES, göksel en geç SBULU yenişte kesin */
  esya(b) {
    const d = this.d, S = G.S, O = Sira.kat(SBO), O2 = Sira.kat([12, 60, 26, 1.9, .1]); let c = 2 + (r => r < O[0] ? 0 : r < O[0] + O[1] ? 1 : 2)(rnd() * 100); d.s++; d.u++; if (d.s >= SBKES) c = Math.max(c, 3); if (d.u >= SBULU) c = 4; if (c > 2) d.s = 0; if (c > 3) d.u = 0;
    // G.bossDown hakla birlikte eşyaları da kaydeder. Yalnız bildirim bekler.
    const ikinci = rnd() < .4, it = G.item(pick(rnd, Object.keys(SLOT)), S.lvl + 1, c);
    it.kb = 1.1; it.bs = b.k; G.give(it, b.pos);
    if (c > 2) setTimeout(() => UI.banner(it.n, _t('souh0qc', '{0} eşya düştü', RAR[c].ad)), 900);
    if (ikinci) G.drop(O2, S.lvl, b.pos);
    Dukkan.ver('mus', 1, 1);
  },
  /** beş dakika kala ve uyanınca haber verir */
  adim(dt) {
    if ((this.t = (this.t || 0) - dt) > 0) return; this.t = 1; const T = G.bossT; if (!T || G.S.q < 3 || Arena.on || Kule.on || Zindan.on) return; const e = this.ep() + 1; if (T <= 300 && T > 240 && this.hb !== e && this.hak()) { this.hb = e; UI.toast(_t('l0plosu', '{0} beş dakika sonra Öte Âlem’de uyanıyor', BOSS[this.k(e)].ad), 'warn'); }
  },
  canli: () => !G.bossT && !!G.bossK,
  isik() { return this.canli() && this.hak() > 0; }
};

/* ---------- Ata Sınavı: bireysel boss ---------- */
class TekBoss extends Boss {
  constructor(n) {
    const q = TEKL[(n - 1) % TEKL.length], sc = q.sc * .86, B = Object.assign({ bi: 5 }, q, { ad: Tek.ad(n), sc, r: bossR(q.m) * sc * 1.05 }); if (BOSS[q.k]) delete B.r;
    super(q.k, 9e6 + n, 1, { B, A: { x: KULE.x, z: KULE.z - 4, r: KULE.r - 4 } }); this.no = n; this.lv = this.mlv = tekLv(n); this.gor = 60; this.don = 60; this.gez = KULE.r * .62; this.tek = 1; this.ry = 0; this.gir = 1; this.cd = 5.4; if (q.t) this.b.u.uTint.value.set(q.t[0]);
  }
  soloHp() { return this.sh ||= this.canL(BOSN.tek); }
  frac() { return clamp(1 - this.mineF, 0, 1); }
  kisi() { return 1; }
  bildir() { }
  hurt(d, o) { if (Arena.hz || Arena.son) return; super.hurt(d, o); }
  /** aynı seviyede, kuşamı yerinde bir yolcunun canına oranla; savunma işler */
  atkPl(k) { if (!Arena.son) this.vurL(k, .74); }
  dustu() { Arena.bitti(1); }
}
const Tek = {
  get d() { const S = G.S; let d = S.tek; if (!d || typeof d !== 'object') d = S.tek = {}; if (d.g !== gunK()) { d.g = gunK(); d.n = 0; } for (const k of ['n', 'en', 's']) d[k] = d[k] | 0; d.en = Math.min(TEKN, d.en); return d; },
  get gun() { return TEKG + (Takvim.acik('tek4') ? 1 : 0); }, hak() { return Math.max(0, this.gun - this.d.n); },
  ad(n) { return (TEKD[Math.floor((n - 1) / TEKL.length)] + ' ' + TEKL[(n - 1) % TEKL.length].ad).trim(); },
  oner: n => Math.round(Sg.seviye(tekLv(n)) * .72),
  gir(n) {
    const d = this.d; n = clamp(n | 0, 1, TEKN); if (Takvim.uyar('tek') || !Arena.uygun()) return; if (Zindan.on) { UI.toast(_t('9errrdh', 'Önce zindandan çık')); return; } if (n > d.en + 1) { UI.toast(_t('iuaervr', 'Önce {0}. basamağı geç', d.en + 1)); return; } if (n <= d.en && !this.hak()) { UI.toast(d.en < TEKN ? _t('ykxuijw', 'Bugünkü tekrar hakların bitti. Yeni basamak denemek hak istemez') : _t('82ip8x0', 'Bugünkü hakların bitti, yarın üç yenisi gelir')); return; }
    this.n = n; Arena.gir('tek', () => new TekBoss(n));
  },
  duyur(b) { UI.banner(b.name, _t('z7b56to', 'Ata Sınavı, {0}. basamak · {1}. seviye', b.no, sev(b.lv)), 'boss'); },
  /** çağırdığı yaratıklar meydanda kalsın */
  meydan() { const p = G.pl; for (const m of G.mobs) if (m.alive && !m.slot && dist2(m.pos.x, m.pos.z, KULE.x, KULE.z) < KULE.r + 14) { m.meyd = m.kule = 1; const q = dist2(m.pos.x, m.pos.z, KULE.x, KULE.z); if (q > KULE.r - 1) { m.pos.x = KULE.x + (m.pos.x - KULE.x) * (KULE.r - 1) / q; m.pos.z = KULE.z + (m.pos.z - KULE.z) * (KULE.r - 1) / q; } if (m.st === 'idle' || m.st === 'back') { m.st = 'chase'; m.foe = p; } } },
  topla(b) { if (b && !b.yok) { b.alive = false; b.b.dispose(); } for (const m of G.mobs) if (m.meyd && m.alive) m.die(0, 1); },
  sonuc(v, ne) {
    const n = this.n, d = this.d, S = G.S, lv = Math.min(tekLv(n), S.lvl + 3), b = Arena.r; for (const m of G.mobs) if (m.meyd && m.alive) m.die(0, 1);
    if (!v) { UI.banner(ne || _t('nhzr17z', 'Yenildin'), _t('t0imnyd', '{0} daha %{1} canla ayakta', b.name, Math.max(1, Math.ceil(b.fr * 100))), ''); UI.toast(_t('37ij20g', 'Hakkın gitmedi. Güçlenip yeniden dene'), ''); return; }
    const ilk = n > d.en, bes = n % 5 === 0; S.stat.tek = (S.stat.tek | 0) + 1; if (ilk) d.en = n; else { d.n++; d.s++; }
    let c = 1 + (r => { let i = 0; while (i < 3 && r > TEKO[i]) r -= TEKO[i++]; return i; })(rnd() * 100); if (ilk) c = Math.max(c, bes ? 3 : 2); else if (d.s >= TEKKES) c = Math.max(c, 3); if (!ilk && c > 2) d.s = 0;
    G.addXp(dkXp(lv, ilk ? 6 : 8)); G.gold(200 + lv * 70); S.dust += 2; if (bes && ilk) Dukkan.ver('mus', 1, 1); Gelis.dus(1, 1); UI.banner(_t('qpvavdv', '{0} yenildi', b.name), ilk ? _t('a6fvtnj', '{0}. basamak geçildi{1}', n, n < TEKN ? _t('ss5dx2n', ', sıradaki {0}', this.ad(n + 1)) : _t('5thv2bc', '. Atalar sana baş eğdi')) : _t('llmm6n2', 'Bugünkü ödül {0} / {1}', d.n, this.gun), 'boss');
    // Basamak veya tekrar hakkı ile eşyayı aynı kayda yaz.
    const it = G.item(pick(rnd, Object.keys(SLOT)), lv, c); it.kb = 1.07; G.give(it, G.pl.pos);
    if (ilk && n % TEKL.length === 0) Gan.parcaVer('b', lv, 3, G.pl.pos);
    Bugun.say('tek'); this.binek(); G.saveLB(); G.save(1);
  },
  isik() { return this.hak() > 0 && this.d.en > 0; },
  /** sınavın verdiği binekler; eski kayıtlarda geçilmiş basamaklar da sayılır */
  binek() { if (!G.S.mount) return; const i = MOUNTS.findIndex((m, i) => m.tek && this.d.en >= m.tek && !G.S.mts.includes(i)); if (i > 0) G.gainMount(i, _t('kieau2a', 'Ata Sınavı’nın {0}. basamağı', MOUNTS[i].tek)); }
};
Otag.once(Tek, 'gir'); /* yurttayken önce dünyaya dönülür */
{
  /* saat bossunun yanında Oto'ya basan onunla savaşmak istiyordur; Oto başka işe gitmesin */
  const ot = UI.auto; UI.auto = function (v, ...x) { const r = ot.call(this, v, ...x), b = G.boss; if (G.auto && b?.alive && G.pl && !(Arena.on || KULE.on || ZIN.on || ADA.on === 1) && dist2(G.pl.pos.x, G.pl.pos.z, b.pos.x, b.pos.z) < 34) G.bosIs = b.ep; return r; };
  const bs = G.bos; G.bos = function (r) { return Arena.on && Arena.tur === 'tek' ? (Arena.r?.alive ? Arena.r : null) : bs.call(this, r); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Saat.adim(dt); return r; };
}

/* ---------- sayfa: üç sekme ---------- */
{
  const A = PAN.ada, sek = U_ => U_.tab || 'saat', bs = (B, m, c, t, ad, yk) => { const b = new Beast(m, 1); if (t) b.u.uTint.value.set(t[0]); let z = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if ((z -= dt) < 0 && !b.act) { z = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c, yaw: .5, im: rsm('m_' + m) }, ad, yk || Dil.tr(ad).toLocaleLowerCase('tr').split(' ')[0]]; },
    yz = v => v.toLocaleString(YER), pip = (n, t) => `<span class="pip" aria-label="${n} / ${t}">${Array.from({ length: t }, (_, i) => `<i class="${i < n ? 'v' : ''}"></i>`).join('')}</span>`, sa = d => d.toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }), oran = (O, k) => `<div class="oran">${O.map((v, i) => [v, i + k]).reverse().map(([v, r]) => `<div style="--c:${RAR[r].c};--k:${v / 100}"><span>${_t('fvgfd0f', '{0} eşya', RAR[r].ad)}</span><i></i><b>%${yz(v)}</b></div>`).join('')}</div>`;
  const kilit = k => Takvim.kart(k), gbk = () => { const i = Takvim.acik('gunboss') ? Takvim.gb() : -1; return i < 0 ? '' : `<div class="unust"><span>${_t('g42jxdb', '<b>Günün bossu: {0}</b>', ADAB[i].ad)}<small>${_t('7b1i3o9', 'Efsanevi ve göksel olasılığı bir buçuk katı, bir ödül hakkı fazla')}</small></span></div>`; };
  const S_ = {
    saat: {
      body() {
        const e = Saat.ep(), cn = Saat.canli(), k = Saat.k(cn ? e : e + 1), B = BOSS[k], d = Saat.d, h = Saat.hak();
        return `<div class="det etk" style="--c:${k === 'sahmeran' ? '#4aff9a' : '#ff8a4a'}"><h4>${B.ad} <small class="note">${_t('uegh6ji', 'Öte Âlem')}</small></h4><p>${_t('2qpqegs', '{0}. Efsanevi bosslar kendi boyutunda yaşar, oraya Kökova’daki yarıktan geçilir. Dünyadaki herkes aynı cana vurur, en az %3 hasar veren ödül alır.', B.un)}</p><p class="note"><b class="sbs"></b></p><div class="row">${cn ? `<button class="btn gold" data-a="bossa">${_t('9fas9s9', 'Yarıktan yanına geç')}</button>` : OTE.on ? '' : `<button class="btn gold" data-a="oteye">${_t('px3flwj', 'Öte Âlem’e geç')}</button>`}${ADA.on ? `<button class="btn sec" data-a="sehre">${_t('mp2c458', 'Kökova’ya dön')}</button>` : ''}</div></div>
<div class="unust"><span>${_t('myoz739', '<b>Bugünkü değerli ödülün</b>')}<small>${h ? _t('ktgfrpp', '{0} yeniş daha değerli ödül getirir', h) : _t('lsub0wi', 'Üçünü de aldın. Yenişlerin yarına dek küçük ödül getirir')}</small></span>${pip(d.n, SBG)}</div>
<h3>${_t('z1ln7ql', 'Değerli ödül')}</h3>${oran(SBO, 2)}<p class="note">${_t('z5ejjqn', 'Üstüne bir muska, 3 düş tozu, taş ve bol deneyim gelir; ikinci eşya %40 olasılıkla düşer. Efsanevi en geç <b>{0}</b>, göksel en geç <b>{1}</b> yenişte kesindir. Sınıf takımı parçası {2}, ulu eşya {3}.', SBKES - d.s, SBULU - d.u, yuz(TKO.d), yuz(ULO.d))}</p>
<h3>${_t('ujwdbhl', 'Sıradaki saatler')}</h3><div class="li sbl">${Array.from({ length: 6 }, (_, i) => { const q = (cn ? e : e + 1) + i, b = BOSS[Saat.k(q)]; return `<div><img alt="" src="${Icon.mob(Saat.k(q))}"><span><b>${b.ad}</b><small>${b.un}</small></span><span class="k">${!i && cn ? _t('392q0tk', 'Şimdi') : sa(Saat.bas(q))}</span></div>`; }).join('')}</div>`;
      },
      after(U_, b) { const y = () => { const e = $('.sbs', b); if (!e) return; const cn = Saat.canli(), t = Date.now() / 1000, s = cn ? _t('jsygkpm', 'Uyandı, {0} daha burada', esur(BLEN - t % BP)) : _t('tv6xur0', '{0} sonra uyanır', esur(BP - t % BP)); if (e.textContent !== s) e.textContent = s; if (this.cn !== undefined && this.cn !== cn) UI.redraw(1); this.cn = cn; }; this.cn = undefined; y(); const t = setInterval(() => { if (UI.cur !== 'ada' || sek(UI.U_) !== 'saat' || !b.isConnected) { clearInterval(t); return; } y(); }, 1000); },
      alt() { const cn = Saat.canli(); return cn ? `<div class="alt"><small>${_t('i19xrcv', 'Değerli ödül {0} / {1}', Saat.d.n, SBG)}</small><button class="btn gold" data-a="bossa">${_t('6h9lirm', 'Yanına geç')}</button></div>` : ''; },
      stage() { const e = Saat.ep(), k = Saat.k(Saat.canli() ? e : e + 1); return bs(BOSS[k], k, k === 'sahmeran' ? '#4aff9a' : '#ff8a4a', null, BOSS[k].ad); }
    },
    tek: {
      sec(U_) { return U_.st.n ||= Math.min(TEKN, Tek.d.en + 1); },
      body(U_) {
        const kl = kilit('tek'); if (kl) return kl; Tek.binek(); const d = Tek.d, n = this.sec(U_), q = TEKL[(n - 1) % TEKL.length], sg = G.power(), on = Tek.oner(n), gec = n <= d.en, a0 = clamp(n - 3, 1, TEKN - 7), h = Tek.hak();
        return `<div class="adl">${Array.from({ length: 8 }, (_, i) => a0 + i).map(k => { const b = TEKL[(k - 1) % TEKL.length], ac = k <= d.en + 1; return `<button data-a="teksec" data-v="${k}" class="${k === n ? 'sel' : ''} ${ac ? '' : 'uy'}" aria-pressed="${k === n}" style="--c:${b.c}"><img alt="" src="${Icon.mob(b.m)}"><b>${k}.</b><small class="${tekLv(k) > G.S.lvl + 4 ? 'zor' : ''}">${_t('ezb984m', '{0}. seviye', sev(tekLv(k)))}</small><small>${k <= d.en ? _t('6cwk8za', 'Geçildi') : ac ? _t('7g3qfed', 'Sıradaki') : _t('xmknhap', 'Kapalı')}</small></button>`; }).join('')}</div>
<div class="det etk" style="--c:${q.c}"><h4>${Tek.ad(n)} <small class="note">${_t('ezb984m', '{0}. seviye', sev(tekLv(n)))}</small></h4><p>${_t('jg30bnb', '{0} Üç buçuk dakikan var, meydanda yalnız sen varsın.', q.ip)}</p><p class="note">${_t('q3mkqbm', 'Önerilen SG <b {0}>{1}</b> · seninki {2}', ` class="${sg >= on ? 'up' : 'dn'}"`, Sg.yaz(on), Sg.yaz(sg))}</p><div class="row"><button class="btn gold" data-a="tekgir" data-v="${n}" ${n > d.en + 1 || gec && !h ? 'disabled' : ''}>${gec ? _t('958qdvt', 'Yeniden yen') : _t('emicbsl', 'Sınava gir')}</button></div></div>
<div class="unust"><span><b>${gec ? _t('an2n1dv', 'Bugünkü tekrar hakkın') : _t('h0ql959', 'İlk geçiş ödülü')}</b><small>${gec ? (h ? _t('5q0554j', 'Her yeniş aşağıdaki orandan eşya getirir') : _t('ua9iv1l', 'Yarın üç yenisi gelir')) : _t('vgaj6w4', '{0}. Hak harcamaz, yenilsen de yeniden denersin', (n % 5 ? _t('2brquwe', 'En az destansı eşya') : _t('0yyqlnr', 'En az efsanevi eşya ve bir muska')) + (n % TEKL.length ? '' : _t('08ftg4k', ', sınıf takımı parçası')))}</small></span>${gec ? pip(d.n, Tek.gun) : ''}</div>
<h3>${_t('f7xomka', 'Tekrar ödülü')}</h3>${oran(TEKO, 1)}<p class="note">${_t('zlc93zh', 'Efsanevi en geç <b>{0}</b> yenişte kesindir. Altın, düş tozu, taş ve deneyim her yenişte gelir.', TEKKES - d.s)}</p><p class="note">${_t('x71jaka', 'Dokuz ata, torunlarını sınamak için göğün altındaki her canavarı birer birer çağırır. {0}', d.en ? _t('z4hts6g', '{0} basamaktan {1} tanesini geçtin.', TEKN, d.en) : _t('42a9vzr', 'Önünde {0} basamak var.', TEKN))}</p>`;
      },
      alt(U_) { if (Takvim.kilit('tek')) return ''; const n = this.sec(U_), g = n <= Tek.d.en; return `<div class="alt"><small>${_t('8naahql', '{0}. basamak · SG {1}', n, Sg.kisa(Tek.oner(n)))}</small><button class="btn gold" data-a="tekgir" data-v="${n}" ${n > Tek.d.en + 1 || g && !Tek.hak() ? 'disabled' : ''}>${g ? _t('958qdvt', 'Yeniden yen') : _t('emicbsl', 'Sınava gir')}</button></div>`; },
      stage(U_) { const n = this.sec(U_), q = TEKL[(n - 1) % TEKL.length]; return bs(q, q.m, q.c, q.t, Tek.ad(n), Dil.tr(q.ad).toLocaleLowerCase('tr').split(' ')[0]); }
    },
    ada: { body: U_ => kilit('ada') || gbk() + A.body(U_), after: (U_, b) => Takvim.kilit('ada') ? 0 : A.after(U_, b), alt: U_ => Takvim.kilit('ada') ? '' : A.alt(U_), stage: U_ => A.stage(U_) }
  };
  PAN.ada = { ad: _t('9gbkjwp', 'Bosslar'), st: 1, tabs: [['saat', _t('4a5u8lc', 'Saat bossu')], ['tek', _t('g0gckzc', 'Bireysel')], ['ada', _t('tvgrsii', 'Kızıl Ada')]], body: U_ => S_[sek(U_)].body(U_), after(U_, b) { S_[sek(U_)].after?.(U_, b); }, alt: U_ => S_[sek(U_)].alt(U_), stage: U_ => S_[sek(U_)].stage(U_) };
  SIC.ada = { saat: 'gunes', tek: 'arena', ada: 'ada' };
  Object.assign(ACT, { teksec(v, U_) { U_.st.n = +v; UI.redraw(1); }, tekgir(v) { Tek.gir(+v); } });
}
UNV.push(
  { k: 'saat10', g: 'savas', r: 2, ad: _t('i130zyf', 'Saat Avcısı'), s: _t('oajmp0z', 'Saat bossundan 10 değerli ödül al'), n: 10, h: S => S.stat.sb || 0, o: { atk: 3, bk: 2 } },
  { k: 'tek11', g: 'savas', r: 2, ad: _t('34n4gc6', 'Ata Yoldaşı'), s: _t('tj1nx3b', 'Ata Sınavı’nda 11. basamağı geç'), n: 11, h: S => S.tek?.en || 0, o: { atk: 2, hp: 3 } },
  { k: 'tek33', g: 'savas', r: 4, ad: _t('id04wjk', 'Ata Yadigârı'), s: _t('effshq7', 'Ata Sınavı’nda 33. basamağı geç'), n: 33, h: S => S.tek?.en || 0, o: { atk: 6, hp: 6, bk: 3 } },
  { k: 'tek55', g: 'savas', r: 5, ad: _t('7olkh7z', 'Dokuz Atanın Eri'), s: _t('l687cja', 'Ata Sınavı’nın son basamağını geç'), n: TEKN, h: S => S.tek?.en || 0, o: { atk: 11, hp: 11, def: 6, crit: 3 } }
);
