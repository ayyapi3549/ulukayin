'use strict';
/* ==================== YOLCULUK TAKVİMİ: her gün yeni bir şey ==================== */
/* Sayılan gün, oyuna girilen gündür: kaçan gün bir şey yakmaz, sıradaki özellik bekler.
   Kayıttaki yeri S.tk = { n: gün, g: son sayılan tarih, b: haberi verilen gün, e: takvimden önce başlamış kahraman }
   Eski kahramana takvimden önce var olan hiçbir şey kapanmaz; on beşinci günden, yani yeni özelliklerden başlar.
   [gün, anahtar, ad, simge, açıklama, eylem, değer, yeni mi] */
const TKV = [
  [1, 'saat', 'Saat bossu', 'boss', 'Her saat başı uyanır, dünyadaki herkes aynı cana vurur. Günde üç yeniş değerli ödül getirir.', 'tkac', 'ada:saat'],
  [2, 'tek', 'Ata Sınavı', 'arena', 'Yalnız senin girdiğin meydan. Elli beş basamak, her birinde daha güçlü bir boss.', 'tkac', 'ada:tek'],
  [3, 'birles', 'Birleştirme', 'birles', 'Aynı eşyadan üç tane, bir üst nadirliğe döner.', 'gucac', 'birles'],
  [4, 'etkin', 'Etkinlikler', 'etkin', 'Yarış, yıldız yağmuru, ocak savunması ve Ak Geyik. Tamga kazandırır.', 'gucac', 'etkin'],
  [5, 'ada', 'Kızıl Ada', 'ada', 'Göğe asılı ada. Sekiz boss, her birinin düşürdükleri ayrı.', 'tkac', 'ada:ada'],
  [6, 'arena', 'Er Meydanı', 'arena', 'Öteki kahramanların gölgeleriyle teke tek dövüş.', 'gucac', 'arena'],
  [7, 'zindan', 'Taş İni zindanı', 'zindan', 'Üç oda, beş dalga, sonunda bir bey. Dostlarınla birlikte inebilirsin.', 'gucac', 'zindan'],
  [8, 'oba', 'Oba', 'oba', 'Arkadaşlarınla bir oba kur, haftalık hedefi birlikte doldur.', 'gucac', 'oba'],
  [9, 'gelis', 'Geliştirme', 'gelis', 'Taş yuvaları, kanat ve binek yıldızları.', 'gucac', 'gelis'],
  [10, 'kule', 'Gök Kulesi', 'etkin', 'Kırk beş kat. Geçtiğin her kat gücünü kalıcı artırır.', 'tkac', 'etkin:kule'],
  [11, 'yilki', 'Yılkı atları', 'horse', 'Bozkırda yabani sürüye sinerek yaklaş, kement at, kendi atını tut.', 'agil', ''],
  [12, 'balik', 'Balık tutma', 'fish', 'Göllerin kıyısında olta at. Her gölün balığı ayrı.', 'tkac', 'etkin:balik'],
  [13, 'tug', 'Tuğ savaşları', 'oba', 'Haritadaki beş tuğu tut, tamga biriktir, obana güç ver.', 'tugac', ''],
  [14, 'kervan', 'Göç Kervanı', 'oba', 'Çadır yüklü arabayı yağmacılardan koru.', 'gucac', 'etkin'],
  [15, 'bereket', 'Bereketli bölge', 'map', 'Her gün bir bölge bereketlenir. Orada avlanınca deneyim %30 fazla gelir.', 'git', 'bereket', 1],
  [16, 'gunboss', 'Günün bossu', 'ada', 'Kızıl Ada’da her gün bir boss seçilir. Efsanevi ve göksel olasılığı bir buçuk katına çıkar, bir ödül hakkı fazla verir.', 'tkac', 'ada:ada', 1],
  [17, 'iki', 'İkinci yoldaş', 'paw', 'Yanında iki yavru birden taşırsın.', 'gucac', 'yoldas'],
  [18, 'altin', 'Altın saat', 'gunes', 'Günde bir kez sen başlatırsın. Bir saat boyunca canavar ve göktaşı deneyimi %50 fazla gelir.', 'tkac', 'bugun:takvim', 1],
  [19, 'sandik', 'Büyük Avcı Sandığı', 'gift', 'Avcı Sandığı on iki saat dolar, içi de bir buçuk katı olur.', 'gucac', 'bugun', 1],
  [20, 'ayaz', 'Ayaz Kuyusu', 'zindan', 'İkinci zindan. Kuyunun dibinde kış hiç bitmiyor.', 'gucac', 'zindan'],
  [21, 'demir', 'Demir Zindan', 'zindan', 'Üçüncü zindan. En zor kademesi seninle birlikte derinleşir.', 'gucac', 'zindan'],
  [22, 'tek4', 'Dördüncü sınav hakkı', 'arena', 'Ata Sınavı’nda her gün bir ödüllü tekrar daha.', 'tkac', 'ada:tek', 1],
  [23, 'gures', 'Yoldaş güreşi', 'claw', 'Yoldaşını meydana çıkar. Rakibin duruşunu oku, doğru oyunu seç.', 'tkac', 'yoldas:gures', 0, [['akce', 40], ['toz', 10], ['mus', 2]]],
  [24, 'bereket2', 'Altın bereketi', 'coin', 'Bereketli bölgede altın da %30 fazla düşer.', 'git', 'bereket', 1],
  [25, 'arm2', 'Tamga kesesi', 'gift', 'Bol tamga ve iksir.', '', '', 1, [['tamga', 80], ['iksir', 15], ['toz', 8]]],
  [26, 'altin2', 'Uzun altın saat', 'gunes', 'Altın saat doksan dakika sürer.', 'tkac', 'bugun:takvim', 1],
  [27, 'arm3', 'Ustanın kesesi', 'gift', 'Örs için muska ve düş tozu.', '', '', 1, [['mus', 4], ['toz', 20], ['akce', 40]]],
  [28, 'ay', 'Ay Yolcusu', 'unvan', 'Bir unvan ve sınıfına uygun, kesin efsanevi bir eşya.', 'gucac', 'unvan', 1, 3],
  [29, 'arm4', 'Büyük azık', 'gift', 'Akçe, tamga ve düş tozu.', '', '', 1, [['akce', 80], ['tamga', 60], ['toz', 15]]],
  [30, 'otuz', 'Otuz Günün Eri', 'unvan', 'Bir unvan ve sınıfına uygun, kesin göksel bir eşya.', 'gucac', 'unvan', 1, 4]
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
  neden(k) { return this.M[k][4] + ' Bugün ' + this.d.n + '. günündesin.'; },
  kart(k) { const g = this.kilit(k); return g ? `<div class="det etk"><h4>${this.M[k][2]} ${g}. gün açılır</h4><p>${this.neden(k)} Her gün oyuna girince sıradaki açılır.</p><div class="row"><button class="btn sec" data-a="tkac" data-v="bugun:takvim">Yolculuk Takvimi</button></div></div>` : ''; },
  uyar(k) { const g = this.kilit(k); if (g) UI.toast(this.M[k][2] + ' ' + g + '. gün açılır. Bugün ' + this.d.n + '. gün'); return !!g; },

  /* ---------- her gün değişenler ---------- */
  /** bereketli bölge: 1–5, seviyene uygun olanlardan */
  ber() { const l = G.S.lvl, L = [1, 2, 3, 4, 5].filter(i => l >= GOKB || BIO[i].lv[0] <= l + 1 && BIO[i].lv[1] >= l - 9); return L.length ? L[hashStr('ber' + gunK()) % L.length] : 1; },
  /** günün bossu: gücünün yettiklerinden biri */
  gb() { const l = G.S.lvl, n = ADAB.filter(b => b.lv <= l + 3).length || 1; return hashStr('gb' + gunK()) % n; },
  burada() { const P = G.pl.pos; return this.acik('bereket') && !(ADA.on || ZIN.on || Kule.on || Arena.on) && Math.hypot(P.x, P.z) > 90 && biomeAt(P.x, P.z) === this.ber(); },
  get altinDk() { return this.acik('altin2') ? 90 : 60; },
  altin() { return Math.max(0, (this.d.as || 0) - Date.now()); }, altinVar() { return this.acik('altin') && this.d.ag !== gunK() && !this.altin(); },
  altinBas() { if (!this.altinVar()) return; const d = this.d; d.ag = gunK(); d.as = Date.now() + this.altinDk * 6e4; this.sr = 1; UI.banner('Altın saat başladı', this.altinDk + ' dakika boyunca av deneyimi %50 fazla'); Snd.fx('rare'); Fx.pillar(G.pl.pos, 2, 14, '#ffd46a', 1.4); UI.dirty = 1; G.save(1); },
  /** av deneyimi ve altını kaç kat */
  kat() { const b = this.burada(); return [(b ? 1.3 : 1) * (this.altin() ? 1.5 : 1), b && this.acik('bereket2') ? 1.3 : 1]; },

  /* ---------- yeni gün ---------- */
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 1; const S = G.S, d = this.d; if (this.sr && !this.altin()) { this.sr = 0; UI.toast('Altın saat bitti. Yarın yine başlatabilirsin'); } else if (this.altin()) this.sr = 1;
    { const b = this.burada(); if (b && !this.bb) UI.toast('Bereketli bölge: burada av deneyimi %30 fazla', 'good'); this.bb = b; }
    if (d.b >= d.n || S.srm !== SURUM || UI.busy() || Cine.on || KULE.on || ZIN.on || Arena.on || G.combat > 0 || !G.pl.alive || G.now < 7) return; this.haber(d.b = d.b + 1 < d.n - 3 ? d.n : d.b + 1); G.save(1);
  },
  haber(n) {
    const q = TKV[n - 1], y = TKV[n]; Snd.fx('quest'); UI.dirty = 1; Fx.pillar(G.pl.pos, 2.4, 18, '#8fe6dc', 1.6);
    if (q) { UI.banner(q[2] + (q[8] && q[1] !== 'gures' ? '' : ' açıldı'), n + '. gün · ' + q[4], 'boss'); const s = { gucac: q[6], tkac: q[6].split(':')[0] }[q[5]]; if (s && s !== 'bugun') Rehber.y.add(s); Array.isArray(q[8]) ? setTimeout(() => Arma.ver(q[8], q[2]), 3500) : q[8] && this.esya(q[8]); }
    else if (n % 7 === 0) { UI.banner(n + '. gün', 'Haftalık yol armağanın: kesin efsanevi bir eşya', 'boss'); this.esya(3); }
    if (y) setTimeout(() => UI.toast('Yarın: ' + y[2], 'good'), 6500);
  },
  esya(c) { setTimeout(() => { const it = G.item(pick(rnd, Object.keys(SLOT)), G.S.lvl + 1, c); it.kb = 1.1; G.give(it, G.pl.pos); G.save(1); }, 3500); },

  sayfa() {
    const n = this.d.n, y = TKV[n], q = TKV[n - 1], b = this.ber(), al = this.altin();
    const buyuk = (q, u, c) => `<div class="gu"><span class="kic">${ic(q[3])}</span><span><b>${q[2]}</b><small>${u}. ${q[4]}</small></span>${c && q[5] ? `<button class="btn gold" data-a="${q[5]}" ${q[6] ? `data-v="${q[6]}"` : ''}>${q[5] === 'git' ? 'Git' : 'Aç'}</button>` : ''}</div>`;
    return `<div class="unust"><span><b>${n}. gün</b><small>Oyuna girdiğin her gün yeni bir şey açılır. Kaçan gün bir şey yakmaz.</small></span></div><div class="gul bug">${q ? buyuk(q, 'Bugün', 1) : ''}${y ? buyuk(y, 'Yarın', 0) : `<div class="gu"><span class="kic">${ic('gift')}</span><span><b>Haftalık yol armağanı</b><small>${7 - n % 7} gün sonra kesin efsanevi bir eşya. Her yedi günde bir gelir.</small></span></div>`}</div>
${this.acik('altin') || this.acik('bereket') ? `<h3>Bugüne özel</h3><div class="gul bug">${this.acik('altin') ? `<div class="gu ${al ? 'acl' : ''}"><span class="kic">${ic('gunes')}</span><span><b>Altın saat</b><small>${al ? 'Sürüyor, ' + esur(al / 1000) + ' kaldı. Av deneyimi %50 fazla' : this.altinVar() ? this.altinDk + ' dakika boyunca av deneyimi %50 fazla' : 'Bugünkünü kullandın, yarın yenisi gelir'}</small></span>${this.altinVar() ? '<button class="btn gold" data-a="altinbas">Başlat</button>' : ''}</div>` : ''}${this.acik('bereket') ? `<div class="gu"><span class="kic">${ic('map')}</span><span><b>Bereketli bölge: ${BIO[b].ad}</b><small>Orada av deneyimi${this.acik('bereket2') ? ' ve altını' : ''} %30 fazla</small></span><button class="btn sec" data-a="git" data-v="bereket">Git</button></div>` : ''}${this.acik('gunboss') ? `<div class="gu"><span class="kic">${ic('ada')}</span><span><b>Günün bossu: ${ADAB[this.gb()].ad}</b><small>Efsanevi ve göksel olasılığı bir buçuk katı</small></span><button class="btn sec" data-a="tkada">Bak</button></div>` : ''}</div>` : ''}
<h3>Otuz gün</h3><div class="tkv">${TKV.map(q => { const k = this.kilit(q[1]) && n < q[0], b = q[0] === n; return `<div class="${k ? 'kil' : b ? 'bug' : 'ac'}"><i>${ic(k ? 'kilit' : q[3])}</i><small>${q[0]}. gün</small><b>${q[2]}</b></div>`; }).join('')}</div>`;
  }
};

/* ---------- kapılar: hangi sayfa ne zaman açılır ---------- */
Object.assign(RHA, { ada: 2, birles: 3, etkin: 3 });
{
  const TKP = ['etkin', 'birles', 'arena', 'oba', 'zindan', 'gelis'];
  Rehber.acik = k => { const l = G.S?.lvl || 1; return TKP.includes(k) ? Takvim.acik(k, l >= (RHA[k] || 1)) : l >= (RHA[k] || 1); };
  /** kapalı sayfanın yazısı; kisa: sekmede */
  Rehber.ne = (k, kisa) => { const g = TKP.includes(k) && !G.S.tk?.e ? Takvim.kilit(k) : 0; return g ? g + '. gün' + (kisa ? '' : ' açılır') : sev(RHA[k] || 1) + (kisa ? '. sv' : '. seviyede açılır'); };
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

/* ---------- Bugün sayfasında ikinci sekme ---------- */
{
  const B = PAN.bugun, b = B.body; B.tabs = [['is', 'Bugün'], ['takvim', 'Takvim']]; B.body = function (U_) { return U_.tab === 'takvim' ? Takvim.sayfa() : b.call(this, U_); }; SIC.bugun = { is: 'gunes', takvim: 'takvim' };
  B.after = (U_, b) => { if (U_.tab !== 'takvim' || !Takvim.altin()) return; const t = setInterval(() => { if (UI.cur !== 'bugun' || UI.U_.tab !== 'takvim' || !b.isConnected) { clearInterval(t); return; } UI.redraw(); }, 15000); };
  const gt = ACT.git, gb = ACT.bolge; Object.assign(ACT, { bolge(v) { if (+v === 6 && Takvim.uyar('ada')) return; return gb.call(this, v); },
    tkac(v) { const [p, t] = v.split(':'); if (!Rehber.acik(p)) { Rehber.ac(p); return; } Rehber.y.delete(p); UI.open(p, t); }, altinbas() { Takvim.altinBas(); UI.redraw(1); }, tkada() { UI.open('ada', 'ada'); UI.U_.st.i = Takvim.gb(); UI.redraw(1); },
    git(v, ...a) { if (v !== 'bereket') return gt.call(this, v, ...a); const i = Takvim.ber(); UI.close(); if (Kapi.acik(i)) Kapi.git(i); else { const g = G.mobSpot(MOBS_BY[i][0]); if (g) G.way = { x: g.x, z: g.z }; } }
  });
}
UNV.push(
  { k: 'ay28', g: 'gelisim', r: 3, ad: 'Ay Yolcusu', s: 'Yirmi sekiz ayrı gün oyuna gir', n: 28, h: S => S.tk?.n || 0, o: { atk: 4, hp: 4, xp: 6 } },
  { k: 'gun30', g: 'gelisim', r: 4, ad: 'Otuz Günün Eri', s: 'Otuz ayrı gün oyuna gir', n: 30, h: S => S.tk?.n || 0, o: { atk: 6, hp: 6, xp: 8 } },
  { k: 'gun100', g: 'gelisim', r: 5, ad: 'Yüz Günün Kağanı', s: 'Yüz ayrı gün oyuna gir', n: 100, h: S => S.tk?.n || 0, o: { atk: 10, hp: 10, def: 5, xp: 12 } }
);
