'use strict';
/* ==================== YOLCULUK TAKVİMİ: her gün yeni bir şey ==================== */
/* Sayılan gün, oyuna girilen gündür: kaçan gün bir şey yakmaz, sıradaki özellik bekler.
   Kayıttaki yeri S.tk = { n: gün, g: son sayılan tarih, b: haberi verilen gün, e: takvimden önce başlamış kahraman }
   Eski kahramana takvimden önce var olan hiçbir şey kapanmaz; on beşinci günden, yani yeni özelliklerden başlar.
   [gün, anahtar, ad, simge, açıklama, eylem, değer, yeni mi] */
const TKV = [
  [1, 'saat', _t('4a5u8lc', 'Saat bossu'), 'boss', _t('v5qy41q', 'Her saat başı uyanır, dünyadaki herkes aynı cana vurur. Günde üç yeniş değerli ödül getirir.'), 'tkac', 'ada:saat'],
  [2, 'tek', _t('blu09m1', 'Ata Sınavı'), 'arena', _t('t3ljwqg', 'Yalnız senin girdiğin meydan. Elli beş basamak, her birinde daha güçlü bir boss.'), 'tkac', 'ada:tek'],
  [3, 'birles', _t('ldzj3v3', 'Birleştirme'), 'birles', _t('t493e04', 'Aynı eşyadan üç tane, bir üst nadirliğe döner.'), 'gucac', 'birles'],
  [4, 'etkin', _t('nwlmlvf', 'Etkinlikler'), 'etkin', _t('wph4aiu', 'Yarış, yıldız yağmuru, ocak savunması ve Altın Geyik. Tamga kazandırır.'), 'gucac', 'etkin'],
  [5, 'ada', _t('tvgrsii', 'Kızıl Ada'), 'ada', _t('ntgqafk', 'Göğe asılı ada. Sekiz boss, her birinin düşürdükleri ayrı.'), 'tkac', 'ada:ada'],
  [6, 'arena', _t('j5p85d3', 'Er Meydanı'), 'arena', _t('6f7eizw', 'Öteki kahramanların gölgeleriyle teke tek dövüş.'), 'gucac', 'arena'],
  [7, 'zindan', _t('22vr99p', 'Taş İni zindanı'), 'zindan', _t('2381rtz', 'Üç oda, beş dalga, sonunda bir bey. Dostlarınla birlikte inebilirsin.'), 'gucac', 'zindan'],
  [8, 'oba', _t('3qwa703', 'Oba'), 'oba', _t('juhbdfv', 'Arkadaşlarınla bir oba kur, haftalık hedefi birlikte doldur.'), 'gucac', 'oba'],
  [9, 'gelis', _t('o0uakog', 'Geliştirme'), 'gelis', _t('4txhefi', 'Taş yuvaları, kanat ve binek yıldızları.'), 'gucac', 'gelis'],
  [10, 'kule', _t('fln98k8', 'Gök Kulesi'), 'etkin', _t('rpxe57v', 'Kırk beş kat. Geçtiğin her kat gücünü kalıcı artırır.'), 'tkac', 'etkin:kule'],
  [11, 'yilki', _t('ddv1cv2', 'Yılkı atları'), 'horse', _t('jyfk6j4', 'Bozkırda yabani sürüye sinerek yaklaş, kement at, kendi atını tut.'), 'agil', ''],
  [12, 'balik', _t('kxmmz63', 'Balık tutma'), 'fish', _t('lvomrop', 'Göllerin kıyısında olta at. Her gölün balığı ayrı.'), 'tkac', 'etkin:balik'],
  [13, 'tug', _t('vdr2bbt', 'Tuğ savaşları'), 'oba', _t('yd73dnj', 'Haritadaki beş tuğu tut, tamga biriktir, obana güç ver.'), 'tugac', ''],
  [14, 'kervan', _t('n503zfd', 'Göç Kervanı'), 'oba', _t('or4zvlh', 'Çadır yüklü arabayı yağmacılardan koru.'), 'gucac', 'etkin'],
  [15, 'bereket', _t('juzbg5i', 'Bereketli bölge'), 'map', _t('k7xjivs', 'Her gün bir bölge bereketlenir. Orada avlanınca deneyim %30 fazla gelir.'), 'git', 'bereket', 1],
  [16, 'gunboss', _t('oicpevo', 'Günün bossu'), 'ada', _t('ju8dq1u', 'Kızıl Ada’da her gün bir boss seçilir. Efsanevi ve göksel olasılığı bir buçuk katına çıkar, bir ödül hakkı fazla verir.'), 'tkac', 'ada:ada', 1],
  [17, 'iki', _t('v3g819l', 'İkinci yoldaş'), 'paw', _t('c9uzssc', 'Yanında iki yavru birden taşırsın.'), 'gucac', 'yoldas'],
  [18, 'altin', _t('85upk7e', 'Altın saat'), 'gunes', _t('akqko6q', 'Günde bir kez sen başlatırsın. Bir saat boyunca canavar ve göktaşı deneyimi %50 fazla gelir.'), 'tkac', 'takvim:bugun', 1],
  [19, 'sandik', _t('jkwofrd', 'Büyük Avcı Sandığı'), 'gift', _t('s288qfs', 'Avcı Sandığı on iki saat dolar, içi de bir buçuk katı olur.'), 'gucac', 'bugun', 1],
  [20, 'ayaz', _t('aw67a50', 'Ayaz Kuyusu'), 'zindan', _t('rlmhhol', 'İkinci zindan. Kuyunun dibinde kış hiç bitmiyor.'), 'gucac', 'zindan'],
  [21, 'demir', _t('tfjpiwu', 'Demir Zindan'), 'zindan', _t('2ebx30b', 'Üçüncü zindan. En zor kademesi seninle birlikte derinleşir.'), 'gucac', 'zindan'],
  [22, 'tek4', _t('5bty5rx', 'Dördüncü sınav hakkı'), 'arena', _t('m0eh5fb', 'Ata Sınavı’nda her gün bir ödüllü tekrar daha.'), 'tkac', 'ada:tek', 1],
  [23, 'gures', _t('33hb10l', 'Yoldaş güreşi'), 'claw', _t('1f1pkw0', 'Yoldaşını meydana çıkar. Rakibin duruşunu oku, doğru oyunu seç.'), 'tkac', 'yoldas:gures', 0, [['akce', 40], ['toz', 10], ['mus', 2]]],
  [24, 'bereket2', _t('gfmnqaa', 'Altın bereketi'), 'coin', _t('58atoio', 'Bereketli bölgede altın da %30 fazla düşer.'), 'git', 'bereket', 1],
  [25, 'arm2', _t('c36hnc3', 'Tamga kesesi'), 'gift', _t('iza077j', 'Bol tamga ve iksir.'), '', '', 1, [['tamga', 80], ['iksir', 15], ['toz', 8]]],
  [26, 'altin2', _t('8sa02sq', 'Uzun altın saat'), 'gunes', _t('zkmxbzv', 'Altın saat doksan dakika sürer.'), 'tkac', 'takvim:bugun', 1],
  [27, 'arm3', _t('gdlvx2b', 'Ustanın kesesi'), 'gift', _t('e0mj4v6', 'Örs için muska ve düş tozu.'), '', '', 1, [['mus', 4], ['toz', 20], ['akce', 40]]],
  [28, 'ay', _t('fz1kvp5', 'Ay Yolcusu'), 'unvan', _t('txjd8n8', 'Bir unvan ve sınıfına uygun, kesin efsanevi bir eşya.'), 'gucac', 'unvan', 1, 3],
  [29, 'arm4', _t('f2kcuby', 'Büyük azık'), 'gift', _t('8duzdmn', 'Akçe, tamga ve düş tozu.'), '', '', 1, [['akce', 80], ['tamga', 60], ['toz', 15]]],
  [30, 'otuz', _t('sundypu', 'Otuz Günün Eri'), 'unvan', _t('atdbxzd', 'Bir unvan ve sınıfına uygun, kesin göksel bir eşya.'), 'gucac', 'unvan', 1, 4]
];
Object.assign(GL, { takvim: '<path d="M4 5h16a1.500 1.500 0 0 1 1.500 1.500V20a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 20V6.500A1.500 1.500 0 0 1 4 5z"/><path d="M7.500 2.500v4M16.500 2.500v4" class="l"/><path d="M5.500 10h13v8.500h-13z" class="hl"/><path d="M12 11.200l1 2.100 2.300.300-1.700 1.600.400 2.300-2-1.100-2 1.100.400-2.300-1.700-1.600 2.300-.300z" class="h"/>' });
const Takvim = {
  t: 1, M: Object.fromEntries(TKV.map(q => [q[1], q])),
  /** gün sayacı; saat geri alınırsa gün eksilmez, ileri alınıp düzeltilirse takılmaz */
  get d() {
    const S = G.S, g = gunK(); let d = S.tk; if (!d || typeof d !== 'object' || !Number.isFinite(d.n)) d = S.tk = S.lvl > 1 || S.q > 1 ? { n: 15, g, b: 14, e: 1 } : { n: 1, g, b: 1 };
    if (d.g !== g) { if (g > d.g) d.n = Math.min(9999, d.n + 1); d.g = g; } return d;
  },
  /** kapalıysa açılacağı gün, açıksa 0. sv: takvimden önceki kahraman için eski seviye koşulu */
  kilit(k, sv = true) { const q = this.M[k]; if (!q || !G.S) return 0; const d = this.d; return d.n >= q[0] || d.e && !q[7] && sv ? 0 : q[0]; },
  acik(k, sv) { return !this.kilit(k, sv); },
  neden(k) { return _t('scwyady', '{0} Bugün {1}. günündesin.', this.M[k][4], this.d.n); },
  kart(k) { const g = this.kilit(k); return g ? `<div class="det etk"><h4>${_t('88uy3i1', '{0} {1}. gün açılır', this.M[k][2], g)}</h4><p>${_t('esd3wy6', '{0} Her gün oyuna girince sıradaki açılır.', this.neden(k))}</p><div class="row"><button class="btn sec" data-a="tkac" data-v="takvim:yol">${_t('cxl2yqw', 'Yolculuk Takvimi')}</button></div></div>` : ''; },
  uyar(k) { const g = this.kilit(k); if (g) UI.toast(_t('fcd9gte', '{0} {1}. gün açılır. Bugün {2}. gün', this.M[k][2], g, this.d.n)); return !!g; },

  /* ---------- her gün değişenler ---------- */
  /** bereketli bölge: 1–5, seviyene uygun olanlardan */
  ber(t) { const l = G.S.lvl, L = [1, 2, 3, 4, 5].filter(i => l >= GOKB || BIO[i].lv[0] <= l + 1 && BIO[i].lv[1] >= l - 9); return L.length ? L[hashStr('ber' + gunK(t)) % L.length] : 1; },
  /** günün bossu: gücünün yettiklerinden biri */
  gb(t) { const l = G.S.lvl, n = ADAB.filter(b => b.lv <= l + 3).length || 1; return hashStr('gb' + gunK(t)) % n; },
  burada() { const P = G.pl.pos; return this.acik('bereket') && !(ADA.on || ZIN.on || Kule.on || Arena.on) && Math.hypot(P.x, P.z) > 90 && biomeAt(P.x, P.z) === this.ber(); },
  get altinDk() { return this.acik('altin2') ? 90 : 60; },
  altin() { return Math.max(0, (this.d.as || 0) - Date.now()); }, altinVar() { return this.acik('altin') && this.d.ag !== gunK() && !this.altin(); },
  altinBas() { if (!this.altinVar()) return; const d = this.d; d.ag = gunK(); d.as = Date.now() + this.altinDk * 6e4; this.sr = 1; UI.banner(_t('nxx32ju', 'Altın saat başladı'), _t('opq9yng', '{0} dakika boyunca av deneyimi %50 fazla', this.altinDk)); Snd.fx('rare'); Fx.pillar(G.pl.pos, 2, 14, '#ffd46a', 1.4); UI.dirty = 1; G.save(1); },
  /** av deneyimi ve altını kaç kat */
  kat() { const b = this.burada(); return [(b ? 1.3 : 1) * (this.altin() ? 1.5 : 1), b && this.acik('bereket2') ? 1.3 : 1]; },

  /* ---------- yeni gün ---------- */
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 1; const S = G.S, d = this.d; if (this.sr && !this.altin()) { this.sr = 0; UI.toast(_t('7xqps3k', 'Altın saat bitti. Yarın yine başlatabilirsin')); } else if (this.altin()) this.sr = 1;
    { const b = this.burada(); if (b && !this.bb) UI.toast(_t('ke1x09e', 'Bereketli bölge: burada av deneyimi %30 fazla'), 'good'); this.bb = b; }
    if (d.b >= d.n || S.srm !== SURUM || UI.mesgul() || Cine.on || KULE.on || ZIN.on || Arena.on || G.combat > 0 || !G.pl.alive || G.now < 7) return; this.haber(d.b = d.b + 1 < d.n - 3 ? d.n : d.b + 1); G.save(1);
  },
  haber(n) {
    const q = TKV[n - 1], y = TKV[n]; Snd.fx('quest'); UI.dirty = 1; Fx.pillar(G.pl.pos, 2.4, 18, '#8fe6dc', 1.6);
    if (q) { UI.banner(q[2] + (q[8] && q[1] !== 'gures' ? '' : ` ${_t('ddo2r7h', 'açıldı')}`), _t('ugef09i', '{0}. gün · {1}', n, q[4]), 'boss'); const s = { gucac: q[6], tkac: q[6].split(':')[0] }[q[5]]; if (s && s !== 'bugun') Rehber.y.add(s); Array.isArray(q[8]) ? setTimeout(() => Arma.ver(q[8], q[2]), 3500) : q[8] && this.esya(q[8]); }
    else if (n % 7 === 0) { UI.banner(_t('61njaky', '{0}. gün', n), _t('imu7hi3', 'Haftalık yol armağanın: kesin efsanevi bir eşya'), 'boss'); this.esya(3); }
    if (y) setTimeout(() => UI.toast(_t('p9b8wju', 'Yarın: {0}', y[2]), 'good'), 6500);
  },
  esya(c) { setTimeout(() => { const it = G.item(pick(rnd, Object.keys(SLOT)), G.S.lvl + 1, c); it.kb = 1.1; G.give(it, G.pl.pos); G.save(1); }, 3500); },

  /** her gün değişen üç şey */
  ozel() { const b = this.ber(), al = this.altin(); return this.acik('altin') || this.acik('bereket') ? `<h3>${_t('jxqv7bl', 'Bugüne özel')}</h3><div class="gul bug">${this.acik('altin') ? `<div class="gu ${al ? 'acl' : ''}"><span class="kic">${ic('gunes')}</span><span>${_t('snk8zf9', '<b>Altın saat</b>')}<small>${al ? _t('w1u1g2s', 'Sürüyor, {0} kaldı. Av deneyimi %50 fazla', esur(al / 1000)) : this.altinVar() ? _t('opq9yng', '{0} dakika boyunca av deneyimi %50 fazla', this.altinDk) : _t('ve2y1wz', 'Bugünkünü kullandın, yarın yenisi gelir')}</small></span>${this.altinVar() ? `<button class="btn gold" data-a="altinbas">${_t('25oga2a', 'Başlat')}</button>` : ''}</div>` : ''}${this.acik('bereket') ? `<div class="gu"><span class="kic">${ic('map')}</span><span>${_t('g5jgjxh', '<b>Bereketli bölge: {0}</b>', BIO[b].ad)}<small>${_t('mmivleb', 'Orada av deneyimi{0} %30 fazla', this.acik('bereket2') ? ` ${_t('jvmuv3f', 've altını')}` : '')}</small></span><button class="btn sec" data-a="git" data-v="bereket">${_t('p0t1nuh', 'Git')}</button></div>` : ''}${this.acik('gunboss') ? `<div class="gu"><span class="kic">${ic('ada')}</span><span>${_t('g42jxdb', '<b>Günün bossu: {0}</b>', ADAB[this.gb()].ad)}<small>${_t('lxkk0z2', 'Efsanevi ve göksel olasılığı bir buçuk katı')}</small></span><button class="btn sec" data-a="tkada">${_t('l4zglm3', 'Bak')}</button></div>` : ''}</div>` : ''; },
  sayfa() {
    const n = this.d.n, y = TKV[n], q = TKV[n - 1];
    const buyuk = (q, u, c) => `<div class="gu"><span class="kic">${ic(q[3])}</span><span><b>${q[2]}</b><small>${u}. ${q[4]}</small></span>${c && q[5] ? `<button class="btn gold" data-a="${q[5]}" ${q[6] ? `data-v="${q[6]}"` : ''}>${q[5] === 'git' ? _t('p0t1nuh', 'Git') : _t('00wq95t', 'Aç')}</button>` : ''}</div>`;
    return `<div class="unust"><span>${_t('b9vzhcl', '<b>{0}. gün</b>', n)}<small>${_t('mrs6plt', 'Oyuna girdiğin her gün yeni bir şey açılır. Kaçan gün bir şey yakmaz.')}</small></span></div><div class="gul bug">${q ? buyuk(q, _t('hsgjjm1', 'Bugün'), 1) : ''}${y ? buyuk(y, _t('kd4dgrq', 'Yarın'), 0) : `<div class="gu"><span class="kic">${ic('gift')}</span><span>${_t('h3qbsps', '<b>Haftalık yol armağanı</b>')}<small>${_t('tma05tn', '{0} gün sonra kesin efsanevi bir eşya. Her yedi günde bir gelir.', 7 - n % 7)}</small></span></div>`}</div>
<h3>${_t('q32kay6', 'Otuz gün')}</h3><div class="tkv">${TKV.map(q => { const k = this.kilit(q[1]) && n < q[0], b = q[0] === n; return `<div class="${k ? 'kil' : b ? 'bug' : 'ac'}"><i>${ic(k ? 'kilit' : q[3])}</i><small>${_t('61njaky', '{0}. gün', q[0])}</small><b>${q[2]}</b></div>`; }).join('')}</div>`;
  }
};

/* ---------- kapılar: hangi sayfa ne zaman açılır ---------- */
Object.assign(RHA, { ada: 2, birles: 3, etkin: 3 });
{
  const TKP = ['etkin', 'birles', 'arena', 'oba', 'zindan', 'gelis'];
  Rehber.acik = k => { const l = G.S?.lvl || 1; return TKP.includes(k) ? Takvim.acik(k, l >= (RHA[k] || 1)) : l >= (RHA[k] || 1); };
  /** kapalı sayfanın yazısı; kisa: sekmede */
  Rehber.ne = (k, kisa) => { const g = TKP.includes(k) && !G.S.tk?.e ? Takvim.kilit(k) : 0; const v = sev(RHA[k] || 1); return g ? kisa ? _t('61njaky', '{0}. gün', g) : _t('50lxcl2', '{0}. gün açılır', g) : kisa ? `${v}. sv` : _t('min07ur', '{0}. seviyede açılır', v); };
  /* Kızıl Ada */
  const or = Ada.oran; Ada.oran = function (i) { const O = or.call(this, i); if (!Takvim.acik('gunboss') || i !== Takvim.gb()) return O; const Q = O.slice(), n = Q.length; for (const j of [n - 1, n - 2]) Q[j] = +(Q[j] * 1.5).toFixed(1); return Q; };
  const gu = Ada.gun; Ada.gun = function (i) { const g = gu.call(this, i); if (!Takvim.acik('gunboss') || i !== Takvim.gb()) return g; return Math.max(0, ADAK + 1 - (this.d.gn[i] || 0)); };
  const ag = Ada.git; Ada.git = function (...a) { return Takvim.uyar('ada') ? undefined : ag.apply(this, a); };
  const kg = Kapi.git; Kapi.git = function (i, ...a) { return i === 6 && Takvim.uyar('ada') ? false : kg.call(this, i, ...a); };
  const ka = Kapi.acik; Kapi.acik = function (i) { return i === 6 ? Takvim.acik('ada', G.S.lvl >= 6) : ka.call(this, i); };
  /* kule, balık, yılkı, tuğ, kervan */
  const kr = Kule.gir; Kule.gir = function (...a) { return Takvim.uyar('kule') ? undefined : kr.apply(this, a); };
  const by = Balik.yer; Balik.yer = function () { return Takvim.acik('balik') ? by.call(this) : null; };
  const hz = Object.getOwnPropertyDescriptor(Yilki, 'hazir').get; Object.defineProperty(Yilki, 'hazir', { configurable: true, get() { return Takvim.acik('yilki') && hz.call(this); } });
  const yg = Yilki.git; Yilki.git = function () { return Takvim.uyar('yilki') ? undefined : yg.call(this); };
  const ta = Tug.acik; Tug.acik = function (i) { return Takvim.acik('tug') && ta.call(this, i); }; const th = Tug.hak; Tug.hak = function () { return Takvim.acik('tug') ? th.call(this) : 0; };
  const ek = Etk.katil; Etk.katil = function (k, ...a) { const q = k || this.an().k; return q === 'kervan' && Takvim.uyar('kervan') ? undefined : ek.call(this, k, ...a); };
  /* sayfalarda kilit kartı */
  const kilitle = (p, t, k) => { const D = PAN[p], b = D.body, a = D.alt; D.body = function (U_) { return U_.tab === t && Takvim.kart(k) || b.call(this, U_); }; if (a) D.alt = function (U_) { return U_.tab === t && Takvim.kilit(k) ? '' : a.call(this, U_); }; };
  kilitle('etkin', 'kule', 'kule'); kilitle('etkin', 'balik', 'balik'); kilitle('yoldas', 'agil', 'yilki');
  /* av: bereketli bölge ve altın saat */
  let kt = null; const ax = G.addXp, go = G.gold; G.addXp = function (n) { return ax.call(this, kt ? n * kt[0] : n); }; G.gold = function (n, ...a) { return go.call(this, kt ? n * kt[1] : n, ...a); };
  for (const f of ['killed', 'stoneDown']) { const o = G[f]; G[f] = function (...a) { kt = Takvim.kat(); try { return o.apply(this, a); } finally { kt = null; } }; }
  const av = G.avYeri; G.avYeri = function () { if (Takvim.acik('bereket') && !this.S.bq) { const l = this.S.lvl; for (const k of MOBS_BY[Takvim.ber()].slice().reverse()) if (l >= GOKB || MOB[k].lv <= l + 1) { const g = this.mobSpot(k); if (g) return g; } } return av.call(this); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Takvim.adim(dt); return r; };
  const bs = G.start; G.start = function (S) { this.S = S; if (S.sv) Takvim.d; const r = bs.call(this, S); Takvim.d; return r; };
}

{
  const gt = ACT.git, gb = ACT.bolge; Object.assign(ACT, { bolge(v) { if (+v === 6 && Takvim.uyar('ada')) return; return gb.call(this, v); },
    tkac(v) { const [p, t] = v.split(':'); if (!Rehber.acik(p)) { Rehber.ac(p); return; } Rehber.y.delete(p); UI.open(p, t); }, altinbas() { Takvim.altinBas(); UI.redraw(1); }, tkada() { UI.open('ada', 'ada'); UI.U_.st.i = Takvim.gb(); UI.redraw(1); },
    git(v, ...a) { if (v !== 'bereket') return gt.call(this, v, ...a); const i = Takvim.ber(); UI.close(); if (Kapi.acik(i)) Kapi.git(i); else { const g = G.mobSpot(MOBS_BY[i][0]); if (g) G.way = { x: g.x, z: g.z }; } }
  });
}
UNV.push(
  { k: 'ay28', g: 'gelisim', r: 3, ad: _t('fz1kvp5', 'Ay Yolcusu'), s: _t('xih7hl5', 'Yirmi sekiz ayrı gün oyuna gir'), n: 28, h: S => S.tk?.n || 0, o: { atk: 4, hp: 4, xp: 6 } },
  { k: 'gun30', g: 'gelisim', r: 4, ad: _t('sundypu', 'Otuz Günün Eri'), s: _t('tncob5t', 'Otuz ayrı gün oyuna gir'), n: 30, h: S => S.tk?.n || 0, o: { atk: 6, hp: 6, xp: 8 } },
  { k: 'gun100', g: 'gelisim', r: 5, ad: _t('u82u4do', 'Yüz Günün Kağanı'), s: _t('44coa8u', 'Yüz ayrı gün oyuna gir'), n: 100, h: S => S.tk?.n || 0, o: { atk: 10, hp: 10, def: 5, xp: 12 } }
);

/* ==================== TAKVİM: her şeyin günü ve saati ==================== */
/* Dört bakış: Bugün (saat saat), Hafta (yedi gün), Şenlikler (ay), Yolculuk (otuz gün).
   Saatler hep oyuncunun kendi saatiyle yazılır. Olayların kaynağı tek yerdedir: Etk.tur, Aks.tur, Saat ve şenliklerin günleri. */
const AYAD = [_t('67eu0te', 'Ocak'), _t('g8s274r', 'Şubat'), _t('go3nxud', 'Mart'), _t('p9i161s', 'Nisan'), _t('yih4i7g', 'Mayıs'), _t('4xiiwi0', 'Haziran'), _t('11f67xh', 'Temmuz'), _t('232qdc3', 'Ağustos'), _t('olf9haz', 'Eylül'), _t('gf9z3gx', 'Ekim'), _t('lsykogm', 'Kasım'), _t('yos0rsb', 'Aralık')], GNAD = [_t('abkirlb', 'Pazar'), _t('ss4dsd0', 'Pazartesi'), _t('g7ziyj0', 'Salı'), _t('8mrt1sn', 'Çarşamba'), _t('iensiks', 'Perşembe'), _t('a0dgbl5', 'Cuma'), _t('h747cf0', 'Cumartesi')];
const SENL = [
  { k: 'nar', ad: _t('fjur1of', 'Nardugan'), s: _t('kxi53fr', 'Tombala, her akşam Sandık Gecesi, Nardugan kostümü'), r: 29, c: '#ff8a7a', v: 'hediye:nar', g: t => Sen.gunu(t), tr: _t('twe5ryp', '15 Aralık – 7 Ocak') },
  { k: 'nev', ad: _t('jc1jvo7', 'Nevruz'), s: _t('7i3rpmd', 'Ulukayın’a çiçek as, ateşten atla, örs döv, Bahar Hanı kostümü'), r: 30, c: '#ff9ac4', v: 'hediye:nev', g: t => { const d = new Date(t + 108e5), n = d.getUTCDate(); return d.getUTCMonth() === 2 && n >= 15 && n <= 25; }, tr: _t('i0yoltx', '15 – 25 Mart') }
];
const HTUR = [['boss', _t('u4l2nzn', 'Saat bossları'), 'boss'], ['bul', _t('yelet7h', 'Buluşmalar'), 'oba'], ['etk', _t('nwlmlvf', 'Etkinlikler'), 'etkin']];
const Gunce = {
  ss: t => new Date(t * 1000).toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }),
  /** i gün sonrasının öğlesi: yaz saati geçişinde gün kaymaz */
  gun(i = 0) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; },
  /** t0–t1 arası bütün saatli olaylar, sırayla: {t, b, tur, k} */
  olay(t0, t1) {
    const L = []; for (let e = Math.floor(t0 / BP); e * BP < t1; e++) if (e * BP + BLEN > t0) L.push({ t: e * BP, b: e * BP + BLEN, tur: 'boss', k: Saat.k(e) });
    if (Rehber.acik('etkin')) for (let e = Math.floor(t0 / EPER); e * EPER < t1; e++) if (e * EPER + ESUR > t0) L.push({ t: e * EPER, b: e * EPER + ESUR, tur: Aks.tur(e) ? 'bul' : 'etk', k: Etk.tur(e) });
    return L.sort((a, b) => a.t - b.t || (a.tur === 'boss' ? -1 : 1));
  },
  ad: o => o.tur === 'boss' ? BOSS[o.k].ad : ETUR[o.k].ad,
  res(o) { return o.tur === 'boss' ? `<img alt="" src="${rsm('m_' + o.k)}">` : ic(ETUR[o.k].ic); },
  /** o günün buluşması; saatler oyuncunun saatiyle */
  bul(d) { const g = Aks.gunNo(+d), k = AKH[g], n = Sen.gunu(+d); return { k, n, s: n && k !== 'sandik' ? [Aks.saat(13), Aks.saat(21, 15)] : [Aks.saat(13), Aks.saat(21)] }; },
  senl: d => SENL.filter(q => q.g(+d)),
  /** sezonun son günü mü */
  sezS(d) { const z = sezon(d), y = new Date(+d + 864e5); return sezon(y).id !== z.id ? z : null; },
  gece() { const d = new Date(); d.setHours(24, 0, 0, 0); return (d - Date.now()) / 1000; },
  haftaSon: () => ((haftaK() + 1) * 7 - 3) * 864e2 - Date.now() / 1000,
  sure(s) { s = Math.max(0, s); const g = Math.floor(s / 864e2); return g > 0 ? _t('sibyxqv', '{0} gün{1}', g, g < 3 ? ` ${_t('3yeezr7', '{0} sa', Math.floor(s % 864e2 / 3600))}` : '') : aksur(s); },
  haber(k) { const h = G.S.htr; return !h || h[k] !== 0; },

  /* ---------- bugün ---------- */
  serit(o, T) {
    const c = o.t <= T, C = o.tur === 'boss' ? BOSS[o.k].c || '#ff7a5a' : ETUR[o.k].c, k = c ? (o.b - T) / (o.b - o.t) : 0, bas = { boss: _t('4a5u8lc', 'Saat bossu'), bul: _t('df7b2sa', 'Buluşma'), etk: _t('o235uwg', 'Etkinlik') }[o.tur], s = o.tur === 'boss' ? _t('yc93igu', 'Günde üç değerli ödül') : o.tur === 'bul' ? _t('hhoxkek', 'Günde bir kez tam ödül') : ETUR[o.k].o;
    return `<div class="gck ${c ? 'cn' : ''}" style="--c:${C}"><span class="gr">${this.res(o)}</span><span class="gy"><small>${bas} · ${c ? _t('zz18ngd', 'şimdi') : (new Date(o.t * 1000).getDate() === new Date().getDate() ? '' : `${_t('c25l01i', 'yarın')} `) + this.ss(o.t)}</small><b>${this.ad(o)}</b><small class="ga">${s || ''}</small></span><span class="gs"><b data-gc="${c ? o.b : o.t}">${this.kis((c ? o.b : o.t) - T)}</b><small>${c ? _t('2o1q0h0', 'kaldı') : _y(_t('rmutadq', 'sonra'))}</small>${c ? `<button class="btn gold" data-a="${o.tur === 'boss' ? 'bossa' : 'etkat'}" data-v="${o.k}">${o.tur === 'boss' ? _t('2g6l7cf', 'Yanına') : _t('lnvhuog', 'Katıl')}</button>` : ''}</span>${c ? `<i class="gb"><u style="transform:scaleX(${k.toFixed(3)})"></u></i>` : ''}</div>`;
  },
  kis: s => s < 3600 ? esur(s) : aksur(s),
  sayac() {
    const S = G.S, L = [], a = (i, ad, s, k, v) => L.push(`<div class="gu ${k >= 1 ? 'acl' : ''}"><span class="kic">${ic(i)}</span><span><b>${ad}</b><small>${s}</small><span class="bar xp"><u style="transform:scaleX(${clamp(k, 0, 1).toFixed(3)})"></u></span></span>${v ? `<button class="btn ${k >= 1 ? 'gold' : 'sec'}" data-a="tkac" data-v="${v}">${k >= 1 ? _t('lg5b7lh', 'Topla') : _t('l4zglm3', 'Bak')}</button>` : ''}</div>`);
    if (Avs.acik()) a('gift', _t('a3wknv5', 'Avcı Sandığı'), Avs.dolu() ? _t('a7k193j', 'Doldu, topla') : _t('4m5wglo', '{0} sonra dolar', Avs.sure()), Avs.oran(), 'bugun:is');
    const E = Otag.d.bh.filter(Boolean); if (Rehber.acik('yurt') && E.length) { const n = Otag.hazirEv(), m = Math.max(...E.map(p => Otag.oran(p))); a('cicek', _t('amdu30t', 'Bahçendeki evlekler'), n ? _t('hdome8g', '{0} evlek toplanmaya hazır', n) : _t('0hvczpx', 'En yakını %{0} büyüdü', Math.floor(m * 100)), n ? 1 : m, 'yurt:bahce'); }
    if (Yilki.d.tay) { const h = Yilki.isik(); a('horse', _t('3lrk09a', '{0} adlı tayın', esc(Yilki.d.tay.ad)), h ? _t('ly74r53', 'Büyüdü, ağıla al') : _t('cv09g6o', 'Büyüyor'), h ? 1 : .5, 'yoldas:agil'); }
    if (Dukkan.ayGun()) a('gunes', _t('n1afe8a', 'Ay Kartı'), _t('vejspyr', '{0} gün daha{1}', Dukkan.ayGun(), Dukkan.ayVar() ? _t('lkg95kh', ', bugünkü payın hazır') : ''), Dukkan.ayVar() ? 1 : Dukkan.ayGun() / 30, 'dukkan:ay');
    return L.join('');
  },
  bugun() {
    const T = Date.now() / 1000, d = this.gun(), son = Math.max(T + 5 * 3600, T + this.gece()), O = this.olay(T, son), F = this.senl(d), bul = O.find(o => o.tur === 'bul') || this.olay(T, T + 864e2 * 1.6).find(o => o.tur === 'bul'), ilk = [O.find(o => o.tur === 'boss'), bul, O.find(o => o.tur === 'etk')].filter(Boolean).sort((a, b) => (a.t > T) - (b.t > T) || a.t - b.t), sy = this.sayac(), oz = Takvim.ozel();
    const H = []; for (let h = Math.floor(T / 3600); h * 3600 < son; h++) H.push(h); const st = h => { const L = O.filter(o => o.t >= h * 3600 && o.t < h * 3600 + 3600), b = L.find(o => o.tur === 'boss'), e = L.filter(o => o.tur === 'etk'), u = L.filter(o => o.tur === 'bul'); return `<li class="${h === Math.floor(T / 3600) ? 'simdi' : ''}"><time>${this.ss(h * 3600)}</time><div>${u.map(o => `<p class="gbl" style="--c:${ETUR[o.k].c}">${ic(ETUR[o.k].ic)}<b>${ETUR[o.k].ad}</b><small>${this.ss(o.t)}</small></p>`).join('')}${b ? `<p class="gbs">${this.res(b)}<b>${BOSS[b.k].ad}</b></p>` : ''}${e.length ? `<p class="get">${e.map(o => `<span style="--c:${ETUR[o.k].c}">${ic(ETUR[o.k].ic)}<small>${this.ss(o.t).slice(-2)}</small></span>`).join('')}</p>` : ''}</div></li>`; };
    const et = [...new Set(O.filter(o => o.tur === 'etk').map(o => o.k))];
    return `<div class="gbas"><span class="gno"><b>${d.getDate()}</b><small>${AYAD[d.getMonth()]}</small></span><span><b>${GNAD[d.getDay()]}</b><small>${F.length ? F.map(f => _t('froll3j', '{0} şenliği sürüyor', f.ad)).join(', ') : _t('vgf78e4', '{0}, {1} gün kaldı', sezon().ad, Math.max(0, Math.ceil((sezon().son - Date.now()) / 864e5)))}</small></span><span class="gsa" data-gs="1">${this.ss(T)}</span></div>
<h3>${_t('i87zpnh', 'Şimdi ve sıradaki')}</h3><div class="gckl">${ilk.map(o => this.serit(o, T)).join('')}</div>${oz}
<h3>${_t('18zs1wz', 'Saat saat')}</h3>${et.length ? `<p class="gan">${et.map(k => `<span style="--c:${ETUR[k].c}">${ic(ETUR[k].ic)}${ETUR[k].ad}</span>`).join('')}</p>` : ''}<ol class="gsl">${H.slice(0, 6).map(st).join('')}</ol>${H.length > 6 ? `<details class="kat" ${UI.ac('gece')}><summary>${_t('ww4ug68', 'Günün kalanı')} <small>${_t('dkb5ahi', '{0} saat', H.length - 6)}</small></summary><ol class="gsl">${H.slice(6).map(st).join('')}</ol></details>` : ''}
${sy ? `<h3>${_t('7nw4brd', 'Senin sayaçların')}</h3><div class="gul gsy">${sy}</div>` : ''}
<h3>${_t('91fsiey', 'Ne zaman yenilenir')}</h3><div class="gyn"><div><b data-gc="${T + this.gece()}">${this.kis(this.gece())}</b><span>${_t('74gcs2u', 'Gece yarısı')}</span><small>${_t('sqnhztz', 'Günlük işler, giriş armağanı, dövüş ve zindan hakları, bereketli bölge')}</small></div><div><b>${this.sure(this.haftaSon())}</b><span>${GNAD[new Date((T + this.haftaSon()) * 1000).getDay()]} ${this.ss(T + this.haftaSon() + 1)}</span><small>${_t('cevuoai', 'Haftalık işler, oba ligi, haftalık buluşma armağanı')}</small></div><div>${_t('hrjahx3', '<b>{0} gün</b>', Math.max(0, Math.ceil((sezon().son - Date.now()) / 864e5)))}<span>${sezon().ad}</span><small>${_t('0qjbdm7', 'Sezon yolu biter, yenisi başlar')}</small></div></div>
<h3>${_t('sloh0yy', 'Neyi haber vereyim?')}</h3><p class="note">${_t('j1ut7hp', 'Oyundayken başlamadan önce yazıyla bildirilir.')}</p><div class="ghb">${HTUR.map(([k, ad, i]) => { const v = this.haber(k); return `<button data-a="gchab" data-v="${k}" role="switch" aria-checked="${v}">${ic(i)}<b>${ad}</b><i></i></button>`; }).join('')}</div>`;
  },

  /* ---------- hafta ---------- */
  gunKart(d, i) {
    const B = this.bul(d), b = Takvim.ber(d), F = this.senl(d), z = this.sezS(d), g = Takvim.acik('gunboss') || i ? ADAB[Takvim.gb(d)] : null, T = ETUR[B.k];
    return `<div class="ghk ${i === 0 ? 'on' : ''}"><i class="gz" style="background-image:url(assets/rs_y_${b}.webp)"></i><span class="gno"><b>${d.getDate()}</b><small>${i === 0 ? _t('hsgjjm1', 'Bugün') : i === 1 ? _t('kd4dgrq', 'Yarın') : GNAD[d.getDay()]}</small></span><div>${F.map(f => `<em style="--c:${f.c}">${f.ad}</em>`).join('')}${z ? _t('j78xd93', '<em {0}>{1} bitiyor</em>', ` style="--c:#ffd46a"`, z.ad) : ''}${d.getDay() === 0 ? _t('zl9667o', '<em {0}>Oba ligi sonucu</em>', ` style="--c:#8fd8ff"`) : ''}
<p style="--c:${T.c}">${ic(T.ic)}<b>${T.ad}</b><small>${B.s.join(_y(` ${_t('22fusxo', 've')} `))}</small></p>${B.n && B.k !== 'sandik' ? `<p style="--c:${ETUR.sandik.c}">${_t('74ppmju', '{0}<b>Sandık Gecesi</b>', ic(ETUR.sandik.ic))}<small>${Aks.saat(21)}</small></p>` : ''}${g ? `<p>${`<img alt="" src="${rsm('m_' + g.m) || Icon.mob(g.m)}">`}<b>${g.ad}</b><small>${_t('dsy7mpw', 'günün bossu')}</small></p>` : ''}<p>${ic('map')}<b>${BIO[b].ad}</b><small>${_t('861bg1i', 'bereketli bölge')}</small></p></div></div>`;
  },
  hafta() {
    const d = Aks.d, h = Rehber.acik('yol') ? Dukkan.hft : null, bt = h ? h.p.filter((p, i) => p >= h.n[i]).length : 0;
    return `<div class="ghf">${[0, 1, 2, 3, 4, 5, 6].map(i => this.gunKart(this.gun(i), i)).join('')}</div>
<h3>${_t('xtywcr4', 'Bu haftaki armağanlar')}</h3><div class="gir uc iki">${AKHF.map(([k, L], i) => `<div class="${d.al > i ? 'al' : ''}">${_t('1u6kiag', '<b>{0} buluşma</b>{1}', k, armK(L))}<small>${d.al > i ? _t('hu36w34', 'Alındı') : Math.min(k, d.n) + ' / ' + k}</small></div>`).join('')}</div>${h ? `<div class="gu gust"><span class="kic">${ic('yol')}</span><span>${_t('evehl41', '<b>Haftalık işler</b>')}<small>${_t('rqxj6yk', '{0} / {1} bitti, {2} kaldı', bt, h.n.length, this.sure(this.haftaSon()))}</small></span><button class="btn sec" data-a="isler" data-v="hafta">${_t('l4zglm3', 'Bak')}</button></div>` : ''}`;
  },

  /* ---------- şenlikler: ay ---------- */
  ay(U_) {
    const n = new Date(), o = clamp(U_.st.ay | 0, 0, 11), A = new Date(n.getFullYear(), n.getMonth() + o, 1, 12), y = A.getFullYear(), m = A.getMonth(), bos = (A.getDay() + 6) % 7, sg = new Date(y, m + 1, 0).getDate(), bg = !o ? n.getDate() : 0, sc = clamp(U_.st.gn ?? (bg || 1), 1, sg), S_ = new Date(y, m, sc, 12), fark = Math.round((S_ - this.gun()) / 864e5);
    const hc = i => { const d = new Date(y, m, i, 12), F = this.senl(d), z = this.sezS(d), g = bg && i < bg; return `<button data-a="gcgun" data-v="${i}" class="${i === bg ? 'bg' : ''} ${i === sc ? 'sel' : ''} ${g ? 'gc' : ''} ${F.length ? 'sn' : ''}" ${F.length ? `style="--c:${F[0].c}"` : ''} aria-label="${i} ${AYAD[m]}${F.length ? ', ' + F[0].ad : ''}"><b>${i}</b><i style="--c:${ETUR[AKH[Aks.gunNo(+d)]].c}">${ic(z ? 'yol' : ETUR[AKH[Aks.gunNo(+d)]].ic)}</i></button>`; };
    const kac = f => { for (let i = 0; i < 400; i++) if (f.g(+this.gun(i))) return i; return 0; }, bit = f => { let i = 0; while (i < 60 && f.g(+this.gun(i))) i++; return i; };
    return `<div class="gay"><div class="gab"><button data-a="gcay" data-v="-1" aria-label="${_t('ige05gn', 'Önceki ay')}" ${o ? '' : 'disabled'}>${ic('geri')}</button><b>${AYAD[m]} ${y}</b><button class="ile" data-a="gcay" data-v="1" aria-label="${_t('9zlhgxo', 'Sonraki ay')}" ${o < 11 ? '' : 'disabled'}>${ic('geri')}</button></div><div class="gag">${[_t('tvsu91d', 'Pzt'), _t('xsw7jj1', 'Sal'), _t('w649h1j', 'Çar'), _t('ssp50gg', 'Per'), _t('5xs8o44', 'Cum'), _t('5y5dn4p', 'Cmt'), _t('ddvn4gc', 'Paz')].map(q => `<small>${q}</small>`).join('')}${'<span></span>'.repeat(bos)}${Array.from({ length: sg }, (_, i) => hc(i + 1)).join('')}</div></div>
<h3>${sc} ${AYAD[m]} ${GNAD[S_.getDay()]}</h3>${fark < 0 ? `<p class="note">${_t('k8nulun', 'Bu gün geçti.')}</p>` : this.gunKart(S_, fark)}
<h3>${_t('nkdg5t7', 'Şenlikler')}</h3><div class="gsn">${SENL.map(f => { const k = kac(f), c = !k; return `<button class="kr" ${c ? `data-a="tkac" data-v="${f.v}"` : 'data-a="gcsen" data-v="' + f.k + '"'}><span class="rs"><i style="${Menu.rs(f.r)}"></i></span><span class="kyz"><b>${f.ad}</b><small class="${c ? 'cn' : ''}">${c ? _t('tcwtg16', 'Sürüyor, {0} gün kaldı', bit(f)) : _t('kgam565', '{0} · {1} gün sonra', f.tr, k)}</small><small>${f.s}</small></span></button>`; }).join('')}<button class="kr" data-a="tkac" data-v="yol:yol"><span class="rs"><i style="${Menu.rs(31)}"></i></span><span class="kyz"><b>${sezon().ad}</b><small>${_t('l7d4xbf', '{0} gün kaldı', Math.max(0, Math.ceil((sezon().son - Date.now()) / 864e5)))}</small><small>${_t('wqej3qt', 'Otuz basamaklık sezon yolu')}</small></span></button></div>`;
  }
};
PAN.takvim = {
  ad: _t('psiux67', 'Takvim'), tabs: [['bugun', _t('hsgjjm1', 'Bugün')], ['hafta', _t('56757g1', 'Hafta')], ['ay', _t('nkdg5t7', 'Şenlikler')], ['yol', _t('m3f4xjt', 'Yolculuk')]],
  body(U_) { return U_.tab === 'hafta' ? Gunce.hafta() : U_.tab === 'ay' ? Gunce.ay(U_) : U_.tab === 'yol' ? Takvim.sayfa() : Gunce.bugun(); },
  /** sayaçlar yerinde akar; bir olay başlayınca ya da bitince sayfa yenilenir */
  after(U_, B) {
    clearInterval(U_.kz); if (U_.tab !== 'bugun') return; const T0 = Date.now() / 1000;
    U_.kz = setInterval(() => { if (!B.isConnected || UI.U_ !== U_ || U_.tab !== 'bugun') { clearInterval(U_.kz); return; } const T = Date.now() / 1000; let y = 0; for (const e of $$('[data-gc]', B)) { const s = +e.dataset.gc - T, m = Gunce.kis(s); if (s <= 0) y = 1; if (e.textContent !== m) e.textContent = m; } const k = $('[data-gs]', B), m = Gunce.ss(T); if (k && k.textContent !== m) k.textContent = m; if (y || T - T0 > 60) UI.redraw(); }, 1000);
  }
};
Object.assign(ACT, {
  gchab(k) { const h = G.S.htr ||= {}; h[k] = Gunce.haber(k) ? 0 : 1; Snd.fx('ui'); G.save(1); UI.redraw(); }, gcay(v, U_) { U_.st.ay = clamp((U_.st.ay | 0) + +v, 0, 11); U_.st.gn = undefined; UI.redraw(); }, gcgun(v, U_) { U_.st.gn = +v; UI.redraw(); },
  gcsen(k, U_) { const f = SENL.find(q => q.k === k), n = new Date(); for (let i = 0; i < 400; i++) { const d = Gunce.gun(i); if (f.g(+d)) { U_.st.ay = (d.getFullYear() - n.getFullYear()) * 12 + d.getMonth() - n.getMonth(); U_.st.gn = d.getDate(); break; } } UI.redraw(); $('.pb').scrollTop = 0; }
});
/* haber tercihleri */
{
  const sa = Saat.adim; Saat.adim = function (dt) { if (Gunce.haber('boss')) return sa.call(this, dt); };
  const ea = Etk.adim; Etk.adim = function (dt) { const a = this.an(); if (a.canli && this.du !== a.e && !Gunce.haber(Aks.tur(a.e) ? 'bul' : 'etk')) this.du = a.e; return ea.call(this, dt); };
}
