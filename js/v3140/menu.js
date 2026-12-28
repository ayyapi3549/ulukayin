'use strict';
/* ==================== MENÜ: altı ana bölüm, her konunun kendi bölümü ==================== */
/* Altı ana bölüm (dikeyde altta, yatayda solda) hep görünür. Ana bölüme dokununca o konunun bölümleri resimli kartlarla açılır;
   her bölüm kendi adıyla, kendi resmiyle ve yalnız kendi sekmeleriyle gelir. Bir bölüm birden çok sayfanın sekmesini toplayabilir:
   "Kanatlar" hem Dolap'taki kanatları hem Geliştir'deki kanat yıldızlarını gösterir. Eski bağlantıların hepsi sayfa ve sekme adıyla çalışır.
   Ana bölümün renkleri a: açık, b: koyu, v: vurgu. Kırmızı sayı bekleyen işlerin sayısıdır. */
const BOL = [
  { k: 'kahraman', ic: 'man', ad: _t('k5m02d4', 'Kahraman'), r: ['#2b3f86', '#131b42', '#8fb0ff'], p: 'ev' },
  { k: 'macera', ic: 'ada', ad: _t('9thbuf2', 'Macera'), r: ['#1f6a4c', '#0b2c21', '#7fe0a8'], p: 'b_macera' },
  { k: 'guc', ic: 'gelis', ad: _t('pb65ncr', 'Güç'), r: ['#8a4a16', '#381a08', '#ffb861'], p: 'b_guc' },
  { k: 'takvim', ic: 'takvim', ad: _t('psiux67', 'Takvim'), r: ['#5b3c9c', '#241447', '#cdb6ff'], p: 'takvim' },
  { k: 'dost', ic: 'chat', ad: _t('lfw1eqw', 'Dostlar'), r: ['#146a78', '#072d37', '#74e2ea'], p: 'b_dost' },
  { k: 'arm', ic: 'gift', ad: _t('s5kuqbo', 'Armağan'), r: ['#96203a', '#400918', '#ff9fb0'], p: 'b_arm' }
];
/* k: anahtar, b: ana bölüm, r: resmin yeri, s: [sayfa, sekme, ad, simge], c: karttaki canlı satır, z: görünsün mü, kl: takvim kilidi, a: sayfa yerine eylem, g: geniş kart */
const SYF = [
  { k:'sefer314',b:'macera',ad:DIL==='tr'?'Seferler':'Expeditions',ic:'boss',r:8,a:'seferler',s:[['seferler','']],c:()=>DIL==='tr'?'Ay Yutan · Yankı Kuyusu':'Moon Eater · Echo Well' },
  { k:'cephe314',b:'dost',ad:DIL==='tr'?'Üç Sancak':'Three Banners',ic:'shield',r:22,a:'cephe',s:[['cephe314','']],c:()=>DIL==='tr'?'Lonca savaşı ve pazar':'Guild war and market' },
  { k: 'canta', b: 'kahraman', ad: _t('bl0be56', 'Çanta'), ic: 'bag', r: 0, s: [['canta', '']], c: () => _t('dyp1eoy', '{0} / {1} göz', G.S.items.length, Dukkan.bag()) },
  { k: 'beceri', b: 'kahraman', ad: _t('1m3fwzu', 'Beceriler'), ic: 'bolt', r: 1, s: [['kisi', 'bec', _t('1m3fwzu', 'Beceriler'), 'bolt'], ['kisi', 'kisi', _t('3gknr5z', 'Özellikler'), 'man'], ['kisi', 'takim', _t('52pe61w', 'Sınıf eşyaları'), 'shield']], c: () => CLS[G.S.cls].ad },
  { k: 'kostum', b: 'kahraman', ad: _t('tj0gmfq', 'Kostümler'), ic: 'dolap', r: 2, s: [['dolap', 'kost', _t('121yje1', 'Kostüm'), 'man'], ['dolap', 'silah', _t('92tlarg', 'Silah'), 'kilic'], ['dolap', 'aura', _t('wtkcecc', 'Aura'), 'aura']], c: () => { const L = Dolap.liste('kost').filter(q => q.k); return _t('wjguaqk', '{0} / {1} sende', L.filter(q => q.sende).length, L.length); } },
  { k: 'ayna', b: 'kahraman', ad: _t('dlw921a', 'Yüz ve saç'), ic: 'yuzg', r: 39, s: YSEK.map(q => ['ayna', ...q]), c: () => _t('o840xsl', 'Göz, kaş, saç, makyaj') },
  { k: 'kanat', b: 'kahraman', ad: _t('odcefel', 'Kanatlar'), ic: 'kanat', r: 3, s: [['dolap', 'kanat', _t('y1h31np', 'Kanatlarım'), 'kanat'], ['gelis', 'kanat', _t('g1luusc', 'Geliştir'), 'up']], c: () => { const L = Dolap.liste('kanat').filter(q => q.k); return _t('wjguaqk', '{0} / {1} sende', L.filter(q => q.sende).length, L.length); } },
  { k: 'binek', b: 'kahraman', ad: _t('gpcptdn', 'Binekler'), ic: 'horse', r: 4, s: [['dolap', 'binek', _t('e7r3jur', 'Bineklerim'), 'horse'], ['gelis', 'binek', _t('norkenm', 'Besle'), 'up'], ['yoldas', 'agil', _t('wltm4r8', 'Ağıl'), 'cit']], c: () => G.S.mount ? (MOUNTS[G.S.mt || 0] || MOUNTS[0]).ad : _t('usrt6zc', 'Tulpar bekliyor') },
  { k: 'yoldas', b: 'kahraman', ad: _t('x87lwj4', 'Yoldaşlar'), ic: 'paw', r: 5, s: [['yoldas', 'pet', _t('udqcmns', 'Yoldaşlarım'), 'paw'], ['yoldas', 'gures', _t('fxtmc4s', 'Güreş'), 'claw']], c: () => { const n = G.S.pets.length; return n ? _t('9q3cbhp', '{0} yoldaş', n) : _t('554ljm7', 'Henüz yok'); } },
  { k: 'yardim', b: 'kahraman', ad: _t('l9hkexw', 'Yardımcılar'), ic: 'aura', r: 38, s: [['yardim', '']], c: () => { const n = Yar.ust().length; return n ? _t('y18edd1', '{0} yardımcı yanında', n) : _t('2dreyf8', 'Omzunda küçük bir ruh'); } },
  { k: 'unvan', b: 'kahraman', ad: _t('vwrci6q', 'Unvanlar'), ic: 'unvan', r: 6, s: [['unvan', 'gelisim', _t('go2b9af', 'Gelişim'), 'up'], ['unvan', 'savas', _t('cfnchgd', 'Savaş'), 'kilic'], ['unvan', 'etkin', _t('o235uwg', 'Etkinlik'), 'etkin'], ['unvan', 'vip', 'VIP', 'unvan'], ['unvan', 'gizli', _t('ai4py12', 'Gizli'), 'ghost']], c: () => Unvan.takili()?.ad || _t('fnhs0y2', 'Takılı değil') },
  { k: 'yurt', b: 'kahraman', ad: _t('su08n01', 'Yurdum'), ic: 'yurt', r: 7, s: [['yurt', 'yurt', _t('su08n01', 'Yurdum'), 'yurt'], ['yurt', 'ocak', _t('nuvyz65', 'Ocak'), 'meteor'], ['yurt', 'bahce', _t('nsr0cbe', 'Bahçe'), 'cicek'], ['yurt', 'susle', _t('w7cv4lq', 'Süsle'), 'aura']], c: () => Otag.ozet() },

  { k: 'boss', b: 'macera', ad: _t('9gbkjwp', 'Bosslar'), ic: 'boss', r: 8, g: 1, s: [['ada', 'saat', _t('4a5u8lc', 'Saat bossu'), 'gunes'], ['ada', 'tek', _t('g0gckzc', 'Bireysel'), 'arena'], ['ada', 'ada', _t('tvgrsii', 'Kızıl Ada'), 'ada']], c: () => Saat.canli() ? _t('c1ps5vt', '{0} uyanık!', BOSS[Saat.k(Saat.ep())].ad) : _t('r1wir6v', '{0} {1} sonra', BOSS[Saat.k(Saat.ep() + 1)].ad, aksur(G.bossT)), h: () => Saat.canli() },
  { k: 'zindan', b: 'macera', ad: _t('07k74gi', 'Zindanlar'), ic: 'zindan', r: 9, s: [['zindan', '']], c: () => _t('nndz49c', '{0} sandık hakkın var', Zindan.kalan()) },
  { k: 'etkin', b: 'macera', ad: _t('nwlmlvf', 'Etkinlikler'), ic: 'etkin', r: 10, s: [['etkin', 'takvim', _t('nwlmlvf', 'Etkinlikler'), 'etkin'], ['etkin', 'tezgah', _t('v128gsa', 'Tamga tezgâhı'), 'dukkan']], c: () => { const a = Etk.an(); return ETUR[a.k].ad + (a.canli ? ` ${_t('uq83asy', 'sürüyor')}` : ` ${_t('m9l08yo', '{0} sonra', aksur(a.kal))}`); }, h: () => Etk.an().canli },
  { k: 'kule', b: 'macera', ad: _t('fln98k8', 'Gök Kulesi'), ic: 'etkin', r: 11, kl: 'kule', s: [['etkin', 'kule']], c: () => Kule.en ? _t('nhrujbz', '{0} / {1} kat', Kule.en, KAT) : _t('q8ji1ah', 'Birinci kata çık') },
  { k: 'meydan', b: 'macera', ad: _t('j5p85d3', 'Er Meydanı'), ic: 'arena', r: 12, s: [['arena', '']], c: () => _t('d6c8fwh', '{0} dövüş hakkın var', Arena.kalan()) },
  { k: 'balik', b: 'macera', ad: _t('w8r880u', 'Balık'), ic: 'fish', r: 13, kl: 'balik', s: [['etkin', 'balik']], c: () => _t('bzct4as', 'Her gölün balığı ayrı') },
  { k: 'foto', b: 'kahraman', ad: _t('eb8ttnf', 'Fotoğraf'), ic: 'foto', r: 37, s: [['foto', '']], c: () => (G.S.ftn | 0) ? _t('e1pkpdb', '{0} fotoğraf çektin', G.S.ftn | 0) : _t('lo5ycto', 'Manzarada poz ver') },
  { k: 'harita', b: 'macera', ad: _t('w42z81s', 'Harita'), ic: 'map', r: 14, s: [['harita', '', _t('w42z81s', 'Harita'), 'map'], ['kapi', '', _t('t4goykc', 'Gök Kapıları'), 'iz']], c: () => ADA.on ? _t('tvgrsii', 'Kızıl Ada') : BIO[biomeAt(G.pl.pos.x, G.pl.pos.z)]?.ad || _t('w56g3mt', 'Kökova') },
  { k: 'destan', b: 'macera', ad: _t('lscpita', 'Destan'), ic: 'tomar', r: 15, s: [['destan', '']], c: () => { const q = G.Q; return q ? q.ad : _t('g6qd3q1', 'Bölümleri oku'); } },

  { k: 'guclen', b: 'guc', ad: _t('zc4ein4', 'Güçlen'), ic: 'guclen', r: 16, g: 1, s: [['guclen', '']], c: () => { const g = G.power(), e = Sg.esik.find(e => e > g); return e ? _t('6hcgbfr', 'Sıradaki eşik {0}', Sg.kisa(e)) : _t('x9l753r', 'Bütün eşikleri geçtin'); } },
  { k: 'ors', b: 'guc', ad: _t('zh9xi5m', 'Demirci'), ic: 'anvil2', r: 17, a: 'syfors', s: [['demirci', ''], ['kader', '']], c: () => { const L = Object.values(G.S.eq).filter(Boolean); return L.length ? _t('vm8ursh', 'En düşük eşyan +{0}', Math.min(...L.map(i => i.up | 0))) : _t('xxpz03w', 'Önce bir eşya kuşan'); } },
  { k: 'tas', b: 'guc', ad: _t('ptdnuxe', 'Taşlar'), ic: 'gelis', r: 18, s: [['gelis', 'tas', _t('ptdnuxe', 'Taşlar'), 'gelis'], ['gelis', 'soy', _t('g0bfl65', 'Soylar'), 'shield']], c: () => _t('zfc1mvi', 'Yuvaları doldur') },
  { k: 'birles', b: 'guc', ad: _t('q5ax91f', 'Birleştir'), ic: 'birles', r: 19, s: [['birles', '']], c: () => _t('jv6ko0y', 'Üç eşya, bir üst nadirlik') },
  { k: 'kitap', b: 'guc', ad: _t('tzo5290', 'Kitap'), ic: 'kitap', r: 20, s: [['kitap', 'yaratik', _t('6d8kdfh', 'Yaratıklar'), 'paw'], ['kitap', 'boss', _t('9gbkjwp', 'Bosslar'), 'boss'], ['kitap', 'esya', _t('8xfl2ne', 'Eşyalar'), 'bag'], ['kitap', 'yoldas', _t('x87lwj4', 'Yoldaşlar'), 'horse'], ['kitap', 'yer', _t('kmswec2', 'Yerler'), 'map'], ['kitap', 'gizli', _t('uvmklo7', 'Gizli yerler'), 'goz']], c: () => _t('guybquc', 'Her bilgi kalıcı güç') },

  { k: 'takvim', b: 'takvim', ad: _t('psiux67', 'Takvim'), ic: 'takvim', r: 21, s: [['takvim', 'bugun', _t('hsgjjm1', 'Bugün'), 'gunes'], ['takvim', 'hafta', _t('56757g1', 'Hafta'), 'takvim'], ['takvim', 'ay', _t('nkdg5t7', 'Şenlikler'), 'gift'], ['takvim', 'yol', _t('m3f4xjt', 'Yolculuk'), 'yol']] },

  { k: 'dost', b: 'dost', ad: _t('8ujpxhj', 'Arkadaşlar'), ic: 'chat', r: 22, g: 1, s: [['dost', 'ark', _t('8ujpxhj', 'Arkadaşlar'), 'man'], ['dost', 'dunya', _t('4qvqw8a', 'Bu dünya'), 'map'], ['dost', 'dostluk', _t('9bg15fd', 'Dostluk'), 'gift']], c: () => G.others.size ? _t('dshe6b2', '{0} oyuncu bu dünyada', G.others.size + 1) : _t('txivqbo', 'Arkadaşını çağır') },
  { k: 'oba', b: 'dost', ad: _t('3qwa703', 'Oba'), ic: 'oba', r: 23, s: [['oba', 'oba', _t('eqt9i9i', 'Obam'), 'oba'], ['oba', 'lig', _t('1grhyro', 'Oba ligi'), 'unvan']], c: () => Oba.d ? Oba.d.ad || _t('eqt9i9i', 'Obam') : _t('1fsa8pu', 'Bir oba kur') },
  { k: 'tug', b: 'dost', ad: _t('y5p28k6', 'Tuğ savaşı'), ic: 'rib', r: 24, kl: 'tug', s: [['oba', 'tug']], c: () => _t('357aqxs', '{0} / 5 tuğ sende', Tug.say()) },
  { k: 'sira', b: 'dost', ad: _t('3yzatwr', 'Sıralama'), ic: 'cup', r: 25, s: [['sira', 'g', _t('diwkvx1', 'Savaş Gücü'), 'guclen'], ['sira', 'b', _t('nhp9oam', 'Boss'), 'boss'], ['sira', 's', _t('xozkqvy', 'Göktaşı'), 'meteor']], c: () => _t('9ng7ppp', 'Dünyanın en güçlüleri') },
  { k: 'dilek', b: 'dost', ad: _t('whqf1n1', 'Dilek ağacı'), ic: 'rib', r: 26, s: [['dilek', '']], c: () => _t('tyylq3w', 'Bir dilek bağla') },

  { k: 'isler', b: 'arm', ad: _t('70zgsos', 'Günün işleri'), ic: 'gunes', r: 27, g: 1, s: [['bugun', '', _t('hsgjjm1', 'Bugün'), 'gunes'], ['yol', 'gun', _t('vmqk9hl', 'Günlük'), 'rib'], ['yol', 'hafta', _t('vt8t1xz', 'Haftalık'), 'takvim']], c: () => _t('btllbht', '{0} / 90 puan', Bugun.puan()) },
  { k: 'hediye', b: 'arm', ad: _t('noxpiq4', 'Hediyeler'), ic: 'gift', r: 28, s: [['hediye', 'arma', _t('jx9nte3', 'Armağanlar'), 'gift'], ['hediye', 'giris', _t('f2k0z8h', 'Her gün'), 'takvim'], ['hediye', 'ilk', _t('ibaldkb', 'İlk yükleme'), 'akce']], c: () => _t('ta8j25g', 'Topladıkların ve bekleyenler') },
  { k: 'nar', b: 'arm', ad: _t('fjur1of', 'Nardugan'), ic: 'gift', r: 29, z: () => Sen.acik(), s: [['hediye', 'nar']], c: () => _t('nhx5ow2', 'Tombala kartın {0} / 3', Math.min(3, Sen.dolu())) },
  { k: 'nev', b: 'arm', ad: _t('jc1jvo7', 'Nevruz'), ic: 'cicek', r: 30, z: () => Nvz.acik(), s: [['hediye', 'nev']], c: () => _t('yqb3v7t', 'Çiçek topla, ağaca as') },
  { k: 'yol', b: 'arm', ad: _t('sekdzw9', 'Sezon yolu'), ic: 'yol', r: 31, s: [['yol', 'yol']], c: () => _t('b3s32wa', '{0}, {1}. basamak', sezon().ad, Dukkan.bas()) },
  { k: 'dukkan', b: 'arm', ad: _t('zpfbznn', 'Dükkân'), ic: 'dukkan', r: 32, s: [['dukkan', 'sus', _t('o0ursee', 'Kuşam'), 'dolap'], ['dukkan', 'esya', _t('pz4g7td', 'Eşya'), 'bag'], ['dukkan', 'yar', _t('pihovfz', 'Yardımcı'), 'paw'], ['dukkan', 'vip', 'VIP', 'unvan'], ['dukkan', 'akce', _t('9db3tob', 'Akçe'), 'akce']], c: () => 'VIP ' + Dukkan.vip },
  { k: 'yeni', b: 'arm', ad: _t('zwzw1ip', 'Yenilikler'), ic: 'goz', r: 33, s: [['yeni', '']], c: () => _t('yvvvpaz', '{0} ile gelenler', SURUM) },
  { k: 'ayar', b: 'arm', ad: _t('dz2ynqj', 'Ayarlar'), ic: 'gear', r: 34, s: [['ayar', '']], c: () => _t('egwualg', 'Görüntü, ses, kahraman') }
];
/** bölümü olmayan küçük sayfalar hangi rengi alır ve geri oku nereye döner */
const BOLD = { umay: 'kahraman', tacir: 'arm', korkut: 'dost', armagan: 'dost', tasi: 'arm', tamek: 'arm', guncel: 'arm', gm: 'arm', gmver: 'arm' };
const GERI = { umay: 'yoldas', tasi: 'ayar', tamek: 'ayar', guncel: 'ayar', gm: 'ayar', armagan: 'dost' };
/** eski yerinden taşınan sekmeler */
const TASIN = { 'bugun:takvim': ['takvim', 'yol'], 'yoldas:binek': ['dolap', 'binek'] };
/** sayfa içi sekmelerin simgeleri (bölümü olmayan sayfalar için) */
const SIC = { yoldas: {} };
/** ana düğmesi bekleyen işi zaten söyleyen sayfalar: şerit bir kez daha yazmaz */
const SERSIZ = new Set(['posta', 'yuksel', 'yurek', 'yildiz', 'muhur']);
const Menu = {
  n: {}, iz: [],
  /** sayfa ve sekmenin bölümü */
  syf(n, t) { const D = PAN[n], q = D?.ic?.[t] || t || D?.tabs?.[0][0] || ''; return this.M[n + ':' + q] || this.M[n + ':'] || null; },
  get M() { const M = {}; for (const s of SYF) for (const q of s.s) M[q[0] + ':' + q[1]] = s; Object.defineProperty(this, 'M', { value: M }); return M; },
  bul(n, t) { const h = BOL.find(b => b.p === n); if (h) return h; const s = this.syf(n, t), k = s ? s.b : BOLD[n]; return BOL.find(b => b.k === k) || BOL[0]; },
  acik: s => ['sefer314','cephe314'].includes(s.k) || Rehber.acik(s.s[0][0]), var_: s => !s.z || !!s.z(),
  /** kapalı bölümün yazısı; açıksa boş */
  kilit(s) { if (!this.acik(s)) return Rehber.ne(s.s[0][0], 1); const g = s.kl ? Takvim.kilit(s.kl) : 0; return g ? _t('61njaky', '{0}. gün', g) : ''; },
  liste(b) { return SYF.filter(s => s.b === b && this.var_(s)); },
  kur() {
    const h = b => `<button data-b="${b.k}" style="--a:${b.r[0]};--b:${b.r[1]};--v:${b.r[2]}"><i>${ic(b.ic)}</i><b>${b.ad}</b><em class="nb" data-nb="b:${b.k}" hidden></em></button>`, f = e => { const b = e.target.closest('button'); if (b) this.bolum(b.dataset.b); };
    for (const s of ['.bolb', '#menu']) { $(s).innerHTML = BOL.map(h).join(''); $(s).onclick = f; } $('#mb').insertAdjacentHTML('beforeend', '<em class="nb" data-nb="hep" hidden></em>'); $('.ge').innerHTML = ic('geri'); $('.ge').onclick = () => this.geri(); $('.ayb').innerHTML = ic('gear'); $('.ayb').onclick = () => UI.open('ayar'); setTimeout(() => { const i = this.rsm_ = new Image(); i.src = 'assets/bolum.webp'; i.decode?.().catch(() => { }); }, 9000);
    $('.tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = b.dataset.p || UI.cur; if (p === UI.cur) { UI.sekme(b.dataset.t); return; } if (!Rehber.acik(p)) { Rehber.ac(p); return; } this.gz = 1; UI.open(p, b.dataset.t); };
  },
  /** ana bölüme dokununca hep kendi sayfası açılır */
  bolum(k) { const b = BOL.find(x => x.k === k); if (!b) return; if (UI.cur === b.p) { $('.pb').scrollTop = 0; return; } this.iz = []; this.gz = 1; UI.open(b.p); },
  /** geri oku: nereden geldiysen oraya, yoksa bölümün sayfasına */
  geri() { const q = this.iz.pop(); this.gz = 1; if (q) { UI.open(q[0], q[1]); return; } const g = GERI[UI.cur] || this.bul(UI.cur, UI.U_?.tab).p; g === UI.cur ? UI.close() : UI.open(g); },
  /** UI.open'dan önce: taşınan sekmeyi yeni yerine çevirir, geldiğin yeri yazar */
  yol(n, t) {
    const T = TASIN[n + ':' + (t || '')]; if (T) [n, t] = T; const c = UI.cur, U_ = UI.U_; if (!c) this.iz = []; else if (!this.gz && c !== n && PAN[n]) { this.iz.push([c, U_?.tab]); if (this.iz.length > 8) this.iz.shift(); } this.gz = 0; return [n, t];
  },
  /** resim: bütün bölümlerin sahneleri tek dosyada, altı sütun altı sıra */
  rs: r => `background-position:${(r % 6) * 20}% ${(Math.floor(r / 6) * 100 / 7).toFixed(3)}%`,
  /** başlık, ana bölümler ve sekmeler */
  ciz(n, U_) {
    const D = PAN[n], s = this.syf(n, U_?.tab), b = this.bul(n, U_?.tab), P = $('.pw'), kok = b.p === n; this.sb = s; P.style.cssText = `--a:${b.r[0]};--b:${b.r[1]};--v:${b.r[2]}`; P.dataset.b = b.k; Stage.zemin(b.r[0], b.r[1]);
    $('h2', P).textContent = kok ? b.ad : s && !s.a ? s.ad : D.ad; $('.ge', P).hidden = kok; $('.ayb', P).hidden = !kok; P.classList.toggle('kok', kok); P.classList.toggle('sekli', !!s && !s.a && s.s.length > 1);
    const R = $('.sahn', P), r = s && !kok && !s.a && !D.st ? s.r : kok && n !== 'ev' ? { macera: 14, guc: 17, takvim: 21, dost: 22, arm: 28 }[b.k] : -1; R.hidden = r < 0; if (r >= 0) R.firstElementChild.style.cssText = this.rs(r);
    $$('.bolb button', P).forEach(x => x.dataset.b === b.k ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    const T = $('.tabs', P), L = s && !s.a ? (s.s.length > 1 ? s.s : []) : (D.tabs || []).map(t => [n, t[0], t[1], SIC[n]?.[t[0]]]); T.className = 'tabs' + (L.length ? ' n' + L.length : '') + (L.length > 4 ? ' cok' : ''); T.hidden = L.length < 2; clearTimeout(this.oy); this.oy = setTimeout(() => UI.cur === n && this.onyukle(b.k), 700);
    T.innerHTML = L.length < 2 ? '' : L.filter(q => q[0] !== n || !D.tabs || D.tabs.some(t => t[0] === q[1]) || !q[1]).map(q => { const a = Rehber.acik(q[0]); return `<button data-p="${q[0]}" data-t="${q[1]}" class="${a ? '' : 'kil'}">${q[3] || !a ? `<i>${ic(a ? q[3] : 'kilit')}</i>` : ''}<b>${q[2]}</b></button>`; }).join(''); this.sekme(); this.yaz();
  },
  /** bölüm açılınca o bölümün yüzleri ve modelleri önden hazırlanır, sayfaya geçince beklenmez */
  onyukle(k) {
    if (k === 'macera') { if (Rehber.acik('arena')) for (const r of Arena.rakipler()) Icon.hero(r.p.l, r.p.w); } else if (k === 'kahraman') { const S = G.S, p = S.pets[S.pet]; if (p) Mdl.load(petSpec(G.petG(p)).m); }
    else if (k === 'dost') for (const r of Net.lbd.slice(0, 3)) if (r.id !== Net.uid && CLS[r.c] && typeof r.n === 'string') UI.yuz(r.c, hashStr(str(r.n, 16)) & 1);
  },
  /** seçili sekme; Dolap'ta boya kostümün, iz silahın içindedir */
  sekme() { const U_ = UI.U_, D = PAN[UI.cur]; if (!U_ || !D) return; if (this.syf(UI.cur, U_.tab) !== this.sb) { this.ciz(UI.cur, U_); return; } const s = D.ic?.[U_.tab] || U_.tab || ''; $$('.tabs button').forEach(x => { const on = x.dataset.p === UI.cur && x.dataset.t === s; x.setAttribute('aria-pressed', on); if (on) Yerles.son(x, x => x.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })); }); },
  /** başlığın sağındaki küçük bilgiler */
  cip() { const n = UI.cur, D = PAN[n], S = G.S, a = `<span>${smR('altin')}${Sg.kisa(S.au)}</span>`, k = `<span>${smR('akce')}${Sg.kisa(Dukkan.d.av)}</span>`, t = `<span>${smR('dus')}${fmt(S.dust)}</span>`, h = D?.cip ? D.cip(UI.U_).map(x => `<span>${x}</span>`).join('') : { ev: a + k, canta: a, gelis: a, birles: a + t, demirci: a, kader: a + t, tacir: a, umay: t }[n] || ''; const e = $('.cps'); if (e._h !== h) { e._h = h; e.innerHTML = h; } this.sigdir(); },
  /** başlık cüzdanın yanına sığmazsa yazı küçülür, üç noktayla kesilmez */
  sigdir() { const b = $('#panel h2'), k = b && b.textContent + '|' + Rn.w + '|' + $('.cps')._h; if (!b || b._k === k) return; b._k = k; Yerles.son(b, () => { if (b.style.fontSize) b.style.fontSize = ''; const w = b.clientWidth, g = b.scrollWidth; if (g > w) b.style.fontSize = Math.max(14.5, Math.floor(parseFloat(getComputedStyle(b).fontSize) * w / g * 2 - 1) / 2) + 'px'; }); },

  /** 3B vitrin arkadaki tuvale çizilir; zeminde tam onun yerinde yuvarlak köşeli bir pencere açılır */
  pencere() {
    const z = $('.zem'), e = $('.ps'), P = $('.pw'); if (!this.go) { this.go = new ResizeObserver(() => this.pencere()); this.go.observe(e); this.go.observe(P); } if (P.classList.contains('nos') || e.classList.contains('rsm')) { z.style.clipPath = ''; return; }
    const A = P.getBoundingClientRect(), B = e.getBoundingClientRect(), W_ = P.offsetWidth, H = P.offsetHeight, k = A.width / W_ || 1, x = (B.left - A.left) / k, y = (B.top - A.top) / k, w = B.width / k, h = B.height / k, r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, w / 2, h / 2), n = v => v.toFixed(1); if (w < 2 || h < 2) { z.style.clipPath = ''; return; }
    z.style.clipPath = `path(evenodd, "M0 0H${W_}V${H}H0Z M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z")`;
  },

  /* ---------- rozetler ---------- */
  /** Kırmızı sayı bekleyen işlerin sayısıdır; her işin adı da burada durur: [yazı, sekme, sayfadaki yeri]. Sayfanın üstündeki şerit bunları tek tek yazar. */
  is: {
    takvim: () => Takvim.altinVar() ? [[_t('32frvqt', 'Altın saatin hazır'), 'bugun', '[data-a=altinbas]']] : [],
    canta: () => { const L = Rehber.iyiler(); return L.length ? [[L.length > 1 ? _t('9qywbht', '{0} daha iyi eşyan var', L.length) : _t('z7amnot', 'Daha iyi {0} var', kuc(SLOT[L[0].s])), '', L.map(i => `[data-a=sec][data-v="${i.id}"]`).join()]] : []; },
    kisi: () => Bec.bos() ? [[_t('3tahj2r', '{0} beceri puanın var', Bec.bos()), 'bec', '[data-a=bcdag]']] : [],
    yoldas: () => { const n = G.S.yum | 0, L = []; if (n) L.push([n > 1 ? _t('w19wmoi', '{0} yumurtan çatlamayı bekliyor', n) : _t('eo6c0vg', 'Yumurtan çatlamayı bekliyor'), 'pet', '[data-a=ycat]']); if (Yilki.isik()) L.push([_t('2avqpor', 'Tayın büyüdü'), 'agil', '[data-a=yltal]']); return L; },
    unvan: () => { const n = Unvan.yeniler().length; return n ? [[n > 1 ? _t('0l1pag2', '{0} yeni unvanın var', n) : _t('so7fw7o', 'Yeni unvanın var'), '', '']] : []; },
    yurt: () => { const n = Otag.isik(); return n ? [[_t('3802f2t', '{0} evlek toplanmayı bekliyor', n), 'bahce', '']] : []; },
    etkin: () => Kule.gunVar() ? [[_t('zic1dxt', 'Günlük kule payın hazır'), 'kule', '[data-a=kulegun]']] : [],
    gelis: () => { const L = []; if (!Gelis.isik()) return L; if (Gelis.bosTas()) L.push([_t('pdx6f8x', 'Boş yuvana taş tak'), 'tas', '[data-a=gldag]']); if (Gelis.yilYeter('binek')) L.push([_t('2lkqdfj', 'Bineğini besle'), 'binek', '[data-a=glbes]']); if (Gelis.yilYeter('kanat')) L.push([_t('ld6kkei', 'Kanadına tüy ekle'), 'kanat', '[data-a=glbes]']); return L; },
    birles: () => { const g = Birles.hazir().find(g => { const u = g[1] > 1 && Birles.uclu(g[2]); return u && Birles.yeter(Birles.bedel(u)); }); return g ? [[_t('r62tb4b', 'Üç eşyan birleşmeye hazır'), '', `[data-a=birles]`]] : []; },
    kitap: () => { const n = Kitap.bekleyen().length; return n ? [[_t('8js7dnf', '{0} yeni bilgi işlenmeyi bekliyor', n), '', '[data-a=kitapal]']] : []; },
    dost: () => { const o = [...G.others.values()].find(o => Dost.keseVar(o)); return o ? [[_t('idlvjc3', '{0} burada, kese yolla', o.name), 'dunya', '[data-a=dkese]']] : []; },
    oba: () => { const L = []; if (Oba.hazir().length) L.push([_t('6e8m9dj', 'Oba ödülün hazır'), 'oba', '[data-a=obaal]']); if (Tug.isik()) L.push([_t('c8wg4s8', 'Tuğ payın birikti'), 'tug', '[data-a=tugal]']); return L; },
    bugun: () => { const L = []; if (Bugun.bek().length) L.push([_t('k1m51kv', 'Günlük puan armağanın hazır'), 'is', '[data-a=pktop]']); if (Avs.dolu()) L.push([_t('es0b3o1', 'Avcı Sandığın doldu'), 'is', '[data-a=avsal]']); return L; },
    hediye: () => { const A = Arma, L = [], n = A.svVar().length; if (A.hosVar()) L.push([_t('ufxo3hn', 'Hoş geldin bohçan seni bekliyor'), 'arma', '[data-a=pkhos]']); if (A.girVar()) L.push([_t('v7addkn', 'Bugünün giriş armağanı hazır'), 'giris', '[data-a=gir]']); if (n) L.push([n > 1 ? _t('1w56p9h', '{0} seviye sandığın hazır', n) : _t('bgf7rl7', 'Seviye sandığın hazır'), 'arma', '[data-a=pksv]']); if (A.ilkDur() === 1) L.push([_t('txj1nl3', 'İlk yükleme armağanın hazır'), 'ilk', '[data-a=pkilk]']); if (Sen.isik()) L.push([_t('uu6g7az', 'Nardugan armağanın hazır'), 'nar', '[data-a=senal]']); if (Nvz.isik()) L.push([_t('jlid1b7', 'Nevruz armağanın hazır'), 'nev', '[data-a=nval], [data-a=nvas]']); return L; },
    yol: () => { const D = Dukkan, y = D.yol, b = D.bas(), L = []; let n = 0; for (let i = 1; i <= b; i++) n += (y.a[i] ? 0 : 1) + (y.pr && !y.b[i] ? 1 : 0); if (D.gunVar()) L.push([_t('mxfolrf', 'Günlük iş ödülün hazır'), 'gun', '[data-a=gunal]']); if (D.hftSay()) L.push([_t('9lnspdp', 'Haftalık iş ödülün hazır'), 'hafta', '[data-a=hftal]']); if (n) L.push([_t('s2nbz1n', '{0} sezon yolu ödülün hazır', n), 'yol', '[data-a=yolal]']); return L; },
    dukkan: () => { const L = []; if (Dukkan.vipVar()) L.push([_t('6bhmadw', 'VIP armağanın hazır'), 'vip', '[data-a=vipal]']); if (Dukkan.ayVar()) L.push([_t('omy8za9', 'Ay Kartı payın hazır'), 'akce', '[data-a=ayal]']); return L; }
  },
  isler(k) { const f = this.is[k]; if (!f || !G.S || !Rehber.acik(k)) return []; try { return f(); } catch (e) { return []; } },
  /** bölümün bekleyen işleri: {k: sayfa, i: sırası, q: iş} */
  bis(s) { const L = [], G_ = new Set(); for (const [p] of s.s) { if (G_.has(p)) continue; G_.add(p); this.isler(p).forEach((q, i) => { if (this.syf(p, q[1]) === s) L.push({ k: p, i, q }); }); } return L; },
  /** sayfanın üstündeki şerit: bu bölümün kırmızı sayısı neleri sayıyor */
  serit(n) {
    const s = this.syf(n, UI.U_?.tab), L = n === 'ev' ? this.liste('kahraman').flatMap(s => this.bis(s).map(x => ({ ...x, s }))) : s ? this.bis(s).map(x => ({ ...x, s })) : []; if (!L.length || SERSIZ.has(n) || n === 'yoldas' && UI.U_?.tab === 'sefer') return '';
    return `<div class="isl" role="group" aria-label="${_t('1rcd6b4', 'Kırmızı sayının gösterdiği işler')}"><p><em>${L.length}</em>${L.length > 1 ? _t('hmqvyqw', 'iş seni bekliyor. Dokun, yerine git.') : _t('j5v2b61', 'iş seni bekliyor')}</p>${L.map(({ k, i, q, s }) => `<button data-a="isgit" data-v="${k}:${i}" class="${k === n ? 'bu' : ''}"><i>${ic(s.ic)}</i><span>${esc(q[0])}</span>${n === 'ev' ? `<small>${s.ad}</small>` : ''}</button>`).join('')}</div>`;
  },
  /** işin düğmesine kırmızı nokta, sekmesine sayı koyar */
  isaret() {
    const U_ = UI.U_, n = UI.cur; if (!U_ || !this.is[n]) return; const L = this.isler(n), T = {}; for (const [, t, s] of L) { if (t) T[t] = (T[t] || 0) + 1; if (s && (!t || t === U_.tab)) for (const e of $$('.pb ' + s.split(',').join(', .pb '))) if (!e.disabled && !e.closest('.isl') && !e.classList.contains('isr')) { e.classList.add('isr'); e.insertAdjacentHTML('beforeend', '<s class="nkt"></s>'); } }
    for (const b of $$('#panel .tabs button')) { const p = b.dataset.p, t = b.dataset.t; if (p === n && !PAN[n].yeni) b.dataset.yn = T[t] || ''; else if (p !== n) b.dataset.yn = this.isler(p).filter(q => (q[1] || PAN[p].tabs?.[0][0] || '') === t).length || ''; }
  },
  /** şeritten seçilen işin yerine götürür ve orayı parlatır */
  isgit(v) {
    const [k, i] = String(v).split(':'), q = this.isler(k)[+i]; if (!q) { UI.redraw(); return; } const [, t, s] = q; if (UI.cur !== k) { Rehber.ac(k); if (UI.cur !== k) return; } if (t && UI.U_.tab !== t && PAN[k].tabs?.some(x => x[0] === t)) UI.sekme(t);
    if (!s) return; const B = $('.pb'), e = $$('.pb ' + s.split(',').join(', .pb ')).find(e => !e.disabled); if (!e) return; const a = e.getBoundingClientRect(), b = B.getBoundingClientRect(), z = b.height / B.offsetHeight || 1; B.scrollTo({ top: B.scrollTop + (a.top - b.top) / z - Math.max(20, (B.clientHeight - a.height / z) / 2), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    e.classList.remove('isp'); void e.offsetWidth; e.classList.add('isp'); setTimeout(() => e.classList.remove('isp'), 2600);
  },
  isik() {
    const N = this.n = {}; let hep = 0; for (const k in this.is) N[k] = this.isler(k).length;
    for (const b of BOL) { let t = 0; for (const s of this.liste(b.k)) { const v = this.kilit(s) ? 0 : this.bis(s).length; N['s:' + s.k] = v; t += v; } N['b:' + b.k] = t; hep += t ? 1 : 0; } N.hep = hep; this.yaz();
  },
  yaz() { for (const e of $$('[data-nb]')) { const v = this.n[e.dataset.nb] | 0, s = v > 99 ? '99+' : String(v); if (e.textContent !== s) e.textContent = s; if (e.hidden !== !v) e.hidden = !v; } }
};

ACT.isgit = v => Menu.isgit(v);
/** karttan bölüme */
ACT.syf = v => { const s = SYF.find(q => q.k === v); if (!s) return; if (!Menu.acik(s)) { Rehber.ac(s.s[0][0]); return; } if (s.a) { ACT[s.a](); return; } const [p, t] = s.s[0]; if (Rehber.y.delete(p)) { (G.S.rhg ||= []).push(p); UI.dirty = 1; } UI.open(p, t); };
/** demirciye: en zayıf parçayla */
ACT.syfors = () => { const L = Object.values(G.S.eq).filter(Boolean); if (!L.length) { UI.toast(_t('xxpz03w', 'Önce bir eşya kuşan')); return; } ACT.gucors(L.sort((a, b) => (a.up | 0) - (b.up | 0))[0].s); };

/* ---------- ana bölümlerin sayfaları: resimli kartlar ---------- */
const Karo = {
  /** kartın alt satırı: önce bekleyen iş, yoksa o anki durum */
  yazi(s) { const k = Menu.kilit(s); if (k) return [Menu.acik(s) ? _t('50lxcl2', '{0}. gün açılır', Takvim.kilit(s.kl)) : Rehber.ne(s.s[0][0]), 'klt']; const L = Menu.bis(s); if (L.length) return [L[0].q[0] + (L.length > 1 ? ` ${_t('a0m8qws', 've {0} iş daha', L.length - 1)}` : ''), 'is']; try { return [s.c?.() || '', s.h?.() ? 'cn' : '']; } catch (e) { return ['', '']; } },
  kart(s, kucuk, gen) {
    const [y, c] = this.yazi(s), kl = c === 'klt', yn = Rehber.y.has(s.s[0][0]) && Menu.syf(s.s[0][0]) === s;
    return `<button class="kr ${gen ? 'gen' : ''} ${kl ? 'kil' : ''}" data-a="syf" data-v="${s.k}"><span class="rs"><i style="${Menu.rs(s.r)}"></i></span><span class="kyz"><b>${s.ad}</b><small class="${c}" data-cs="${s.k}">${esc(y)}</small></span>${kl ? `<span class="kt">${ic('kilit')}</span>` : ''}${yn && !kl ? _t('0kn7jpt', '<em {0}>Yeni</em>', ` class="yn"`) : ''}<em class="nb" data-nb="s:${s.k}" hidden></em></button>`;
  },
  izgara(b, kucuk) { const L = Menu.liste(b), tek = (L.length + L.filter(s => s.g).length) % 2; return `<div class="krs ${kucuk ? 'kck' : ''} n${L.length}">${L.map((s, i) => this.kart(s, kucuk, !kucuk && (s.g || (tek && i === L.length - 1)))).join('')}</div>`; },
  /** sayaçlar sayfayı yeniden çizmeden akar */
  tik(U_, B) { Menu.yaz(); clearInterval(U_.kz); U_.kz = setInterval(() => { if (!B.isConnected || UI.U_ !== U_) { clearInterval(U_.kz); return; } for (const e of $$('[data-cs]', B)) { const [y, c] = this.yazi(SYF.find(s => s.k === e.dataset.cs)); if (e.textContent !== y) e.textContent = y; if (e.className !== c) e.className = c; } }, 1000); }
};
for (const b of BOL) if (b.p.startsWith('b_')) PAN[b.p] = { ad: b.ad, body: () => Karo.izgara(b.k), after: (U_, B) => Karo.tik(U_, B) };

/* ---------- kahraman sayfası ---------- */
PAN.ev = {
  ad: _t('k5m02d4', 'Kahraman'), st: 1,
  body() {
    const sg = G.power(), no = Sg.esik.find(e => e > sg), al = Sg.esik.filter(e => e <= sg).pop() || 0, gb = Rehber.acik('guclen');
    return `<div class="sgs"><span><small>${_t('diwkvx1', 'Savaş Gücü')}</small><b>${Sg.yaz(sg)}</b></span><span class="bb"><span class="bar xp"><u style="transform:scaleX(${no ? clamp((sg - al) / (no - al), 0, 1).toFixed(3) : 1})"></u></span><small>${no ? _t('c3203qr', 'Hedef {0}', Sg.kisa(no).replace(' ', '\u00a0')) : _t('x9l753r', 'Bütün eşikleri geçtin')}</small></span>${gb ? `<button class="btn gold" data-a="gucac" data-v="guclen">${_t('zc4ein4', 'Güçlen')}</button>` : ''}</div>${Karo.izgara('kahraman', 1)}`;
  },
  after(U_, B) { Karo.tik(U_, B); },
  /** kahramanın iki yanında kuşamı */
  ust() {
    const S = G.S, es = k => { const it = S.eq[k]; return `<button class="kus ${it ? 'r' + it.ra : 'bos'}" style="--rc:${it ? RAR[it.ra].c : '#8a93b8'}" data-a="${it ? 'esyaya' : 'gucac'}" data-v="${it ? it.id : 'canta'}" aria-label="${SLOT[k]}${it ? ': ' + esc(it.n) : _t('ds4pjd1', ', boş')}">${it ? `<img alt="" src="${Icon.item(it, S.cls)}">` : `<span>${SLOT[k]}</span>`}${it?.up ? `<small>+${it.up}</small>` : ''}</button>`; };
    const u = Dolap.ust('kanat'), x = u && susOf('kanat', u), g = Rehber.acik('gelis') ? Gelis.d.kanat : 0, kn = `<button class="kus ${u ? 'kn' : 'bos'}" style="--rc:${u ? (x ? x.c[0] : BKAN[0]) : '#8a93b8'}" data-a="dolaba" data-v="kanat" aria-label="${_t('6cbyoyi', 'Kanat')}">${u ? `<img alt="" src="${rsm('k_' + u)}">` : `<span>${_t('6cbyoyi', 'Kanat')}</span>`}${g ? `<small>+${g}</small>` : ''}</button>`;
    return `<div class="evs l ustk">${es('baslik')}${es('zirh')}${es('cizme')}</div><div class="evs r ustk">${es('silah')}${es('tilsim')}${kn}</div>`;
  },
  alt() { const S = G.S, u = Unvan.takili(); return `<div class="alt"><small>${u ? `<span class="altu">${Unvan.yaz(u, 1)}</span> ` : ''}<span class="altu">${_t('o178b15', '{0}. seviye {1}', S.sv, Yuksel.ad())}</span></small></div>`; },
  stage() { const r = heroStage(); r[1] = { h: 2.24, w: 1.5, c: Menu.bul('ev').r[2], yaw: .3, ly: .47 }; return r; }
};

/* ---------- dolap: beş sekme, gerçek resimler ---------- */
{
  const D = PAN.dolap, b0 = D.body, a0 = D.alt; D.tabs = [['kost', _t('121yje1', 'Kostüm')], ['kanat', _t('6cbyoyi', 'Kanat')], ['silah', _t('92tlarg', 'Silah')], ['aura', _t('wtkcecc', 'Aura')], ['binek', _t('p6xq640', 'Binek')]]; D.ic = { boya: 'kost', iz: 'silah' };
  const sec = U_ => { const t = U_.tab, L = Dolap.liste(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k; return { t, L, k, x: L.find(q => q.k === k), u: Dolap.ust(t) }; };
  const renk = (t, x) => t === 'binek' ? MOUNTS.find(m => m.k === x.k)?.c : t === 'iz' ? x.c || '#8a93b8' : x.c?.[0] || '#8a93b8';
  const resim = (t, x) => t === 'binek' ? rsm('m_' + x.k) : !x.k ? '' : susRes(t, x);
  D.cip = U_ => { if (U_.tab === 'boya') return []; const L = Dolap.liste(U_.tab).filter(q => q.k); return [_t('wjguaqk', '{0} / {1} sende', L.filter(q => q.sende).length, L.length)]; };
  const alt2 = U_ => U_.tab === 'kost' || U_.tab === 'boya' ? [['kost', _t('tj0gmfq', 'Kostümler')], ['boya', _t('lkk90ic', 'Boya ve saç')]] : U_.tab === 'silah' || U_.tab === 'iz' ? [['silah', _t('n4vtg76', 'Silah kostümü')], ['iz', _t('m625s4u', 'Silah izi')]] : null;
  D.body = function (U_) {
    const A = alt2(U_), sg = A ? `<div class="seg ikl">${A.map(q => `<button data-a="dlalt" data-v="${q[0]}" aria-pressed="${q[0] === U_.tab}">${q[1]}</button>`).join('')}</div>` : ''; if (U_.tab === 'boya') return sg + b0.call(this, U_);
    const { t, L, k, x, u } = sec(U_), s = U_.st, S = G.S, f = x.sende && k !== u || !x.sende ? Dolap.fark(t, k) : null, canli = this.canli(U_), re = !!resim(t, x), dn = s.dn && Object.keys(s.dn).some(q => s.dn[q] !== Dolap.ust(q)), tm = !x.sende && !x.kz && (x.dk || (t === 'binek' && x.i > 2));
    const kart = q => { const r = resim(t, q), n = t === 'kanat' && !q.sende && KANK[q.k] ? [Gan.say(q.k), KANK[q.k].n] : null; return `<button data-a="dlsec" data-v="${q.k}" class="t_${t} ${q.k === k ? 'sel' : ''} ${q.sende ? '' : 'yok'}" aria-pressed="${q.k === k}" style="--k:${renk(t, q)}">${r ? `<img alt="" src="${r}">` : t === 'iz' && q.k ? izRes(q.c) : `<span class="gi" style="--c:#c8cfe8">${ic({ kost: 'man', kanat: 'x', aura: 'x', iz: 'kilic', silah: 'kilic' }[t] || 'horse')}</span>`}<b>${q.ad}</b>${n ? `<span class="ib"><u style="width:${Math.min(100, 100 * n[0] / n[1]).toFixed(1)}%"></u></span>` : ''}<small class="${q.k === u ? 'ust' : ''}">${q.k === u ? _t('hcihxcr', 'Üstünde') : q.sende ? _t('f7yxqcu', 'Sende') : n ? _t('afllygy', '{0} / {1} telek', n[0], n[1]) : _t('ri9jfm3', 'Sende yok')}</small></button>`; };
    const bt = [`<button class="btn sec" data-a="dlnas">${x.sende ? _t('faumsoo', 'Ne katıyor?') : t === 'kanat' ? _t('qvf4vkj', 'Nereden düşer?') : _t('agp6i64', 'Nasıl alınır?')}</button>`]; if (x.sende && k !== u && !(t === 'binek' && !S.mount)) { if (re && !canli) bt[0] = `<button class="btn sec" data-a="dlcan">${_t('njbv63a', 'Üstümde dene')}</button>`; bt.push(`<button class="btn gold" data-a="dltak">${t === 'binek' ? _t('kcta7v3', 'Bineğim olsun') : k ? _t('hznuppt', 'Kuşan') : _t('n64xynq', 'Seç')}</button>`); } else if (re && !canli) bt.push(`<button class="btn gold" data-a="dlcan">${t === 'binek' || t === 'silah' ? _t('twre8z4', 'Yakından bak') : _t('njbv63a', 'Üstümde dene')}</button>`); else if (tm) bt.push(`<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${_t('4fieg1i', '{0} tamga ile al', TAMF[t])}</button>`);
    return `${sg}<div class="kart dol">${L.map(kart).join('')}</div>
<div class="det dld"><h4>${x.ad}</h4><p>${x.s}</p>${t === 'kost' && TRG_[k] && k !== 'nevruz' ? `<div class="row">${basDg(k)}</div>` : ''}${x.dk ? Guc.kart(t, k) : x.o ? Guc.sat(x.o) : ''}${t === 'kanat' ? (k ? Bicim.kart(k, U_.st.bc?.[0] === k ? U_.st.bc[1] : undefined) + Cark.kart(x.c || BKAN) : '') + Gan.telekKart(k) : ''}${f && f[1] !== f[0] ? `<p class="gf">${_t('ps45ltf', 'Kuşanınca SG <b>{0}</b> → <b {1}>{2}</b>', Sg.yaz(f[0]), ` class="${f[1] > f[0] ? 'up' : ''}"`, Sg.yaz(f[1]))}</p>` : ''}${x.sende ? t === 'binek' && !S.mount ? `<p class="note">${_t('fuhfueo', 'Bineklere Tulpar geldikten sonra binebilirsin.')}</p>` : '' : `<h5>${_t('8mpy99f', 'Nasıl alınır')}</h5><ul>${Dolap.yol(t, k).map(y => `<li>${y}</li>`).join('')}</ul>`}${tm ? `<div class="row"><button class="btn ${Etk.tamga < TAMF[t] ? 'sec' : 'gold'}" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${_t('4fieg1i', '{0} tamga ile al', TAMF[t])}</button><button class="btn sec" data-a="dukkana" data-v="${t}:${k}">${_t('wmqldz1', 'Dükkânda gör')}</button><span class="cost">${_t('0yloify', 'Sende {0} tamga', Etk.tamga)}</span></div>` : ''}</div>${dn && canli ? `<div class="row"><button class="btn sec" data-a="dlsil">${_t('s2phipy', 'Denemeyi bırak')}</button><span class="note">${_t('cll3elu', 'Üstündekiler değişmedi, yalnız deniyorsun.')}</span></div>` : ''}<div class="alb">${bt.join('')}</div>`;
  };
  /** canlı deneme açık mı; açılana dek hazır resim görünür, telefon model indirmez */
  D.canli = U_ => !!U_.st.cn || U_.tab === 'iz' || U_.tab === 'boya';
  D.resim = function (U_) {
    if (this.canli(U_)) return ''; const { t, k, x, u } = sec(U_), r = resim(t, x); if (!r) return ''; const o = x.dk ? SOZ[t + ':' + k].o : x.o, y = x.dk ? SOZ[t + ':' + k].y : null, n = t === 'kanat' && !x.sende && KANK[k] ? [Gan.say(k), KANK[k].n] : null;
    return `<div class="vit t_${t}" style="--k:${renk(t, x)}"><i class="isn"></i><img alt="" src="${r}"><div class="vy"><b>${x.ad}</b><small>${k === u ? _t('i5u814n', 'Şu an üstünde') : x.sende ? _t('f7yxqcu', 'Sende') : x.s}</small><p>${o ? Guc.kisa(o, 3).split(/, | · /).map(q => `<q>${q}</q>`).join('') : ''}${y ? `<q class="oz">${y[0]}</q>` : ''}</p>${n ? `<span class="bar xp"><u style="transform:scaleX(${Math.min(1, n[0] / n[1]).toFixed(3)})"></u></span><small>${_t('afllygy', '{0} / {1} telek', n[0], n[1])}</small>` : ''}</div></div>`;
  };
  D.alt = function (U_) { if (U_.tab === 'boya') return ''; const { t, x, k, u } = sec(U_), o = x.dk ? SOZ[t + ':' + k].o : x.o, L = [o ? Guc.kisa(o, 3) : '', k === u ? _t('qdxqdtn', 'üstünde') : 'deniyorsun'].filter(Boolean); return `<div class="alt"><small>${x.ad} · ${L.join(' · ')}</small></div>`; };
  Object.assign(ACT, {
    dkdene(v, U_) { U_.st.cn = 1; UI.redraw(1); },
    dlalt(v) { UI.sekme(v); }, dlcan(v, U_) { U_.st.cn = 1; const t = U_.tab, k = Dolap.secili(U_); if (t !== 'binek' && t !== 'boya') (U_.st.dn ||= {})[t] = k; UI.redraw(1); }, dlnas() { $('.dld')?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    dolaba(v) { UI.open('dolap', v || undefined); }, kanata(v) { UI.open('dolap', 'kanat'); UI.U_.st.k_kanat = v; UI.redraw(1); }, geliste(v) { UI.open('gelis', v || undefined); }, becac() { UI.open('kisi', 'bec'); }, takima() { UI.open('kisi', 'takim'); }, agil() { UI.open('yoldas', 'agil'); }, tugac() { UI.open('oba', 'tug'); }, unvip() { UI.open('dukkan', 'vip'); }
  });
}
