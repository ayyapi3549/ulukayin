'use strict';
/* ==================== DÜKKÂN: VIP, Ay Kartı, sezon yolu, günlük işler, süsler ==================== */
/* Bu sürümde dükkân "deneme" kipindedir: hiçbir yerde kart ya da ödeme bilgisi istenmez, para çekilmez.
   Gerçek satışa geçerken yalnız Odeme.al değişir: ödeme sağlayıcısının sayfası açılır, ödülü sunucu
   doğrulayıp verir. Ödül vermeyi istemciye bırakmak güvenli değildir. */
const Odeme = {
  kip: 'deneme',
  /** @returns {Promise<{ok: boolean}>} */
  async al(urun) { return { ok: this.kip === 'deneme', urun: urun.id }; }
};

/* ---------- ürünler ---------- */
/** Gök Akçe keseleri: v akçe, f planlanan fiyat (₺) */
const KESE = [
  { id: 'k1', v: 60, f: 39.99, ad: 'Bir avuç' }, { id: 'k2', v: 330, f: 199.99, ad: 'Kese', ek: 30 }, { id: 'k3', v: 690, f: 399.99, ad: 'Heybe', ek: 90 },
  { id: 'k4', v: 1420, f: 799.99, ad: 'Sandık', ek: 220 }, { id: 'k5', v: 3700, f: 1999.99, ad: 'Hazine', ek: 700 }
];
/** Süsler: t tür, k anahtar, f Gök Akçe */
const SUS = {
  kost: [
    { k: 'ejder', ad: 'Ejderha Lordu', f: 1680, s: 'Ejder pulundan kaftan, kor nakışlar ve savrulan etekler. Boynuzları ateşte dövüldü.' },
    { k: 'gok', ad: 'Gök Hanı', f: 1280, s: 'Dokuz göğün ak altın zırhı. Sırtında güneş çarkı döner.' },
    { k: 'kizil', ad: 'Yeraltı Beyi', f: 1280, s: 'Kor damarlı kara demir, omuzdan yükselen boynuzlar.' },
    { k: 'nardugan', ad: 'Nardugan Kaftanı', f: 980, s: 'Kar kürklü şenlik kaftanı ve kızıl börk.' },
    { k: 'altay', ad: 'Altay Hanı', f: 880, s: 'Ak kumaş, tan altını pullar. Eski hanların tören zırhı.' },
    { k: 'bozkurt', ad: 'Bozkurt Postu', f: 880, s: 'Gümüş tüylü post, buz mavisi gözler. Sürünün önünde yürürsün.' },
    { k: 'gece', ad: 'Yıldız Büyücüsü', f: 880, s: 'Gece göğünden biçilmiş kaftan. Başının ardında iki yıldız çemberi döner, çevrende küçük gezegenler salınır.' },
    { k: 'yagmur', ad: 'Yağmur Kamı', f: 880, s: 'Gölden çıkan kamın giysisi. Boncukları yağmur sesi çıkarır.' },
    { k: 'buz', ad: 'Buz Hükümdarı', f: 1280, s: 'Omuzlarından buz kristalleri yükselir, sırtında buzdan bir çember döner. Pelerininin ucu kar gibi dağılır.' },
    { k: 'ayhan', ad: 'Ay Hanı', f: 1280, s: 'Gece göğünden kesilmiş kumaş, ay gümüşünden çark.' }
  ],
  kanat: [
    { k: 'turna', ad: 'Kılıç Fırtınası', c: ['#38d0c4', '#d6fff6', 0], s: 'Işıktan dövülmüş kırk kılıç, sahibinin arkasında asılı durur.' },
    { k: 'zumrut', ad: 'Peri Kanadı', c: ['#3adf8a', '#e8ffe0', 0], s: 'Üstünde çiçekler açan, her çırpışta ışık saçan kelebek kanadı.' },
    { k: 'gokk', ad: 'Buz Kristali', c: ['#6ab8ff', '#ffffff', 0], s: 'Hiç erimeyen buzdan kesilmiş, etrafında kristaller süzülür.' },
    { k: 'erlikk', ad: 'Kızıl Anka', c: ['#ff4a3a', '#3a0c12', 1], s: 'Küllerinden doğan kuşun altın işlemeli kanadı.' },
    { k: 'kork', ad: 'Ejder Kanadı', c: ['#ff6a1c', '#2a1210', 1], s: 'Damarlarında lav akan ejderin kendi kanadı.' },
    { k: 'karask', ad: 'Karanlık Lord', c: ['#ff2a1c', '#140608', 1], s: 'Kemikten iskelet, geceden zar. Maskeleri hâlâ fısıldar.' }
  ],
  aura: [
    { k: 'kor', ad: 'Kor Halkası', f: 380, c: ['#ff7a2a', '#ffd06a'], m: 0, s: 'Ayağının altında ateş döner.' },
    { k: 'ay', ad: 'Ay Halkası', f: 380, c: ['#7ab8ff', '#e8f4ff'], m: 1, s: 'Gece yürürken yolunu aydınlatır.' },
    { k: 'kar', ad: 'Kar Halkası', f: 380, c: ['#bfe8ff', '#ffffff'], m: 2, s: 'Başına hiç bitmeyen kar yağar.' },
    { k: 'yaprak', ad: 'Bahar Halkası', f: 280, c: ['#7adf5a', '#ffb0d0'], m: 3, s: 'Çiçek yaprakları çevrende döner.' }
  ],
  iz: [
    { k: 'altin', ad: 'Altın İz', f: 240, c: '#ffc24a', s: 'Her vuruş altın bir yay çizer.' }, { k: 'kan', ad: 'Kızıl İz', f: 240, c: '#ff4a3a', s: 'Kor kızılı bir iz bırakır.' },
    { k: 'mor', ad: 'Gece İzi', f: 240, c: '#b07aff', s: 'Karanlığı mora boyar.' }
  ],
  binek: [
    { k: 'karayel', i: 3, ad: 'Karayel', f: 1680, s: 'Gece yarısı doğmuş kanatlı at. Tüylerinin ucu kor kor yanar.' }, { k: 'altinsigin', i: 4, ad: 'Altın Sığın', f: 1680, s: 'Tüyü tan altını, boynuzunda ay taşıyan geyik.' },
    { k: 'gokejder', i: 5, ad: 'Gök Ejderi', f: 2480, s: 'Altın yeleli, mavi pullu ejder. Kanatsız süzülür, yerin üstünde yüzer gibi gider.' }, { k: 'konrul', i: 7, ad: 'Konrul', f: 2280, s: 'Aslan gövdeli, kartal başlı altın kuş. Kanadını açınca güneşi örter.' }
  ],
  pet: [
    { k: 'akejder', ad: 'Ak Ejder', f: 880, s: 'Turkuaz boynuzlu, altın yeleli, altın kuşamlı ak ejder.', p: { ad: 'Ak Ejder', el: 'buz', ra: 2, soz: 'Göğün en üst katından düşen ilk kar.', g: { plan: 'quad', dragon: 1, L: .8, R: .24, leg: .34, head: .24, sn: .14, horn: 2, hs: .8, mane: 1, mc: '#ffd23a', wing: 2, ws: 1, wc: '#8fd8ff', wc2: '#ffffff', tail: 2, c1: '#f4f8ff', c2: '#a8d0ec', c3: '#ffffff', ec: '#38d8f0', gl: .7, cute: 1, size: .68 } } },
    { k: 'gecekedi', ad: 'Gece Parsı', f: 680, s: 'Tüyünde yıldızlar parlayan, mor gözlü, altın gerdanlıklı pars.', p: { ad: 'Gece Parsı', el: 'golge', ra: 2, soz: 'Karanlıkta yalnız gözleri görünür.', g: { plan: 'quad', L: .85, R: .22, leg: .36, head: .23, sn: .08, ear: 1, tail: 1, tl: 1.5, tr: .07, pat: 1, c1: '#2a2440', c2: '#171326', c3: '#a88aff', ec: '#c07aff', gl: .8, cute: 1, size: .66 } } }
  ]
};
/* kanat satılmaz: ilki armağandır, ötekiler boss ve etkinlik ganimetidir (ganimet.js) */
for (const x of SUS.kanat) { x.f = 0; x.kz = 'Satılmaz. Boss ve etkinlik ganimetidir.'; }
const SUST = { kost: 'Kostüm', kanat: 'Kanat', aura: 'Aura', iz: 'Silah izi', binek: 'Binek', pet: 'Yoldaş' };
const susOf = (t, k) => SUS[t]?.find(x => x.k === k);
/** İşe yarar eşyalar: içindekiler baştan bellidir, şansa bağlı kutu satılmaz */
const ESYA = [
  { k: 'iksir', ic: 'pot', ad: '20 şifa iksiri', s: 'Her biri canının %45’ini anında yeniler.', f: 40 },
  { k: 'toz', ic: 'dust', ad: '5 düş tozu', s: 'Umay’dan yeni yoldaş, Kader Örsü’nden sana özel silah.', f: 90 },
  { k: 'xp', ic: 'cup', ad: 'Bilge tütsüsü', s: 'Oyunda geçen 60 dakika boyunca %50 fazla deneyim.', f: 80 },
  { k: 'altin', ic: 'coin', ad: 'Bereket muskası', s: 'Oyunda geçen 60 dakika boyunca %50 fazla altın.', f: 60 },
  { k: 'mus', ic: 'anvil2', ad: '3 örs muskası', s: 'Tutmayan vuruşta örs çubuğu iki göz birden dolar, muska yanar.', f: 120 },
  { k: 'canta', ic: 'bag', ad: 'Çantaya 20 göz', s: 'En çok üç kez alınır.', f: 120, n: 3 }
];
/** Destansı eşya: yeri sen seçersin, haftada bir */
const DEST = 240;

/* ---------- VIP: dokuz gök ---------- */
const VIPE = [60, 300, 700, 1400, 2600, 4500, 7500, 12000, 20000];
const VIPN = ['Yolcu', 'Tan', 'Bulut', 'Şimşek', 'Ay', 'Güneş', 'Yıldız', 'Kutup', 'Ülgen', 'Dokuzuncu Gök'];
const VIPO = [
  ['Her gün 5 iksir', 'Adın altın rengi görünür', 'Çantada 10 göz daha'], ['Çantandan her yerde silah dövebilirsin'], ['Ay Halkası aurası'], ['Sen yokken kazancın %25 artar', 'Her gün 1 düş tozu'],
  ['Ak Ejder yoldaşı', 'Çantada 20 göz daha'], ['Mor Yıldız kanadı', 'Her gün 2 düş tozu'], ['Karayel bineği', 'Altın İz'], ['Her gün 3 düş tozu'], ['Gök Hanı kostümü', 'Adının yanında dokuz gök mührü']
];
const vipOf = p => { let i = 0; while (i < 9 && p >= VIPE[i]) i++; return i; };

/* ---------- sezon ---------- */
const SEZON = [['Nardugan Yolu', 'nardugan'], ['Nevruz Yolu', 'gok'], ['Yaylak Yolu', 'gok'], ['Güz Yolu', 'kizil']], YB = 30, YX = 250, YF = 199.99, AYF = 149.99, ILKF = 29.99;
/** sezon: aralık–şubat, mart–mayıs, haziran–ağustos, eylül–kasım */
function sezon(d = new Date()) { const m = d.getMonth(), q = Math.floor(((m + 1) % 12) / 3), y = d.getFullYear() + (m === 11 ? 1 : 0), son = new Date(y, q * 3 + 2, 1); return { id: y + '-' + q, q, ad: SEZON[q][0], kost: SEZON[q][1], son }; }
/** ödül: [tür, değer]; a bedava, b altın yol */
function yolOdul(q) {
  const A = [], B = [], K = SEZON[q][1];
  for (let i = 1; i <= YB; i++) {
    A.push(i === 10 ? ['iz', 'mor'] : i === 20 ? ['mus', 3] : i === 30 ? ['aura', 'yaprak'] : i % 5 === 0 ? ['akce', 20] : i % 3 === 0 ? ['toz', 1] : i % 2 ? ['altin', 60 + i * 30] : ['iksir', 3]);
    B.push(i === 1 ? ['aura', 'kar'] : i === 10 ? ['pet', 'gecekedi'] : i === 20 ? ['silah', 'bahar'] : i === 30 ? ['kost', K] : i % 5 === 0 ? ['akce', 100] : i % 4 === 0 ? ['mus', 1] : i % 3 === 0 ? ['xp', 30] : i % 2 ? ['toz', 2] : ['altin', 200 + i * 60]);
  }
  return [A, B];
}
/* ---------- günlük işler ---------- */
const GIS = [
  { k: 'kill', ic: 'paw', ad: 'yaratık avla', n: [30, 45, 60] }, { k: 'stone', ic: 'meteor', ad: 'göktaşı parçala', n: [2, 3, 4] }, { k: 'kombo', ic: 'spin', ad: 'vuruşluk kesintisiz seri yap', n: [30, 40, 60], mx: 1 },
  { k: 'kilpayi', ic: 'roll', ad: 'saldırıyı kıl payı savuştur', n: [3, 5, 8] }, { k: 'denge', ic: 'boss', ad: 'seçkin düşmanın dengesini kır', n: [1, 2, 2] }, { k: 'orsla', ic: 'anvil2', ad: 'kez örse vur', n: [2, 3, 4] },
  { k: 'erit', ic: 'coin', ad: 'eşya erit', n: [5, 8, 10] }, { k: 'av', ic: 'rib', ad: 'av ilanı bitir', n: [1, 2, 2] }, { k: 'beceri', ic: 'bolt', ad: 'beceri kullan', n: [25, 40, 60] }
];
const gunK = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const haftaK = () => Math.floor((Date.now() / 864e5 + 3) / 7);
/* Biriken haklar: kullanılmayan günlük hak yanmaz, tavana dek sonraki güne geçer. d.g son gün, d.n o gün kullanılan, d.bk biriken */
const gunFark = (a, b) => { const t = s => Date.parse(String(s) + 'T00:00:00Z'), n = Math.round((t(b) - t(a)) / 864e5); return Number.isFinite(n) ? n : null; };
const Birik = {
  don(d, gun, tav) {
    const k = gunK(); d.n = Math.max(0, d.n | 0); d.bk = clamp(d.bk | 0, 0, tav - gun); if (d.g === k) return 0; const f = d.g ? gunFark(d.g, k) : null; d.g = k; if (f !== null && f < 0) return 0; /* saat geri alınmış: yeni hak doğmaz */
    d.bk = f === null ? 0 : clamp(Math.max(0, gun + d.bk - d.n) + gun * (Math.min(f, 60) - 1), 0, tav - gun); d.n = 0; return 1;
  },
  kalan: (d, gun) => Math.max(0, gun + (d.bk | 0) - d.n), birikmis(d, gun) { return Math.max(0, this.kalan(d, gun) - gun); }
};
/* ---------- haftalık işler: sekizinden altısı yeter. ac: açıldığı seviye ---------- */
const HIS = [
  { k: 'kill', ic: 'paw', ad: 'yaratık avla', n: [200, 400, 600], ac: 1 }, { k: 'zindan', ic: 'zindan', ad: 'zindan bitir', n: [5, 6, 8], ac: 8 }, { k: 'ada', ic: 'ada', ad: 'ada bossu yen', n: [4, 6, 8], ac: 5 }, { k: 'arena', ic: 'arena', ad: 'Er Meydanı zaferi', n: [4, 6, 8], ac: 6 }, { k: 'kat', ic: 'etkin', ad: 'kule katı çık', n: [2, 2, 3], ac: 3 }, { k: 'etkin', ic: 'gunes', ad: 'etkinlik bitir', n: [3, 4, 5], ac: 3 },
  { k: 'stone', ic: 'meteor', ad: 'göktaşı parçala', n: [10, 15, 20], ac: 1 }, { k: 'orsla', ic: 'anvil2', ad: 'kez örse vur', n: [8, 12, 15], ac: 1 }, { k: 'av', ic: 'rib', ad: 'av ilanı bitir', n: [4, 6, 8], ac: 1 }, { k: 'elite', ic: 'boss', ad: 'seçkin düşman yen', n: [4, 8, 10], ac: 1 }, { k: 'kilpayi', ic: 'roll', ad: 'saldırıyı kıl payı savuştur', n: [15, 20, 30], ac: 1 }, { k: 'beceri', ic: 'bolt', ad: 'beceri kullan', n: [150, 250, 350], ac: 1 }, { k: 'erit', ic: 'coin', ad: 'eşya erit', n: [25, 40, 50], ac: 1 }
];
const GYE = 3, HYE = 6, HODL = [['akce', 30], ['toz', 4], ['mus', 2], ['tkm', 'z']];
const tl = f => f.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺';

const Dukkan = {
  /** kayıttaki dükkân alanı; eksik alanlar tamamlanır */
  get d() {
    const S = G.S; if (!S) return null; let d = S.dk; if (!d || typeof d !== 'object') d = S.dk = {};
    if (!d.v) { d.v = 1; d.av = num(d.av, 0, 1e7, 0); d.vp = num(d.vp, 0, 1e7, 0); for (const k of ['sah', 'tak', 'ay', 'yol', 'gun', 'vg', 'hc', 'hf']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; d.gc = Array.isArray(d.gc) ? d.gc : []; d.tx = num(d.tx, 0, 1e6, 0); d.ta = num(d.ta, 0, 1e6, 0); d.mus = num(d.mus, 0, 9999, 0); d.goz = num(d.goz, 0, 3, 0); if (d.vg[8] && !d.sah['silah:tan']) delete d.vg[8]; } if (d.vg[6] && !d.sah['kanat:vip']) delete d.vg[6];
    return d;
  },
  get vip() { return vipOf(this.d?.vp || 0); },
  var_(t, k) { return !!this.d.sah[t + ':' + k]; },
  bag() { const v = this.vip; return 60 + (this.d?.goz || 0) * 20 + (v >= 1 ? 10 : 0) + (v >= 5 ? 20 : 0); },
carp(k) { const d = this.d; return 1 + ((k === 'xp' ? d.tx : d.ta) > 0 ? .5 : 0) + (G.pl?.oz?.[k] || 0) / 100; },

  /* ---------- ödül verme ---------- */
  ver(t, v, sus) {
    const S = G.S, d = this.d; let ad = '';
    if (t === 'akce') { d.av += v; ad = '+' + fmt(v) + ' Gök Akçe'; } else if (t === 'altin') { S.au += v; ad = '+' + fmt(v) + ' altın'; } else if (t === 'toz') { S.dust += v; ad = '+' + v + ' düş tozu'; } else if (t === 'iksir') { S.pot += v; ad = '+' + v + ' iksir'; }
    else if (t === 'tamga') { Etk.ver(v); return '+' + v + ' tamga'; } else if (t === 'yum') { S.yum = (S.yum || 0) + v; ad = v > 1 ? '+' + v + ' yoldaş yumurtası' : 'Yoldaş yumurtası'; } else if (t === 'goz') { if (d.goz < 3) { d.goz++; ad = 'Çantana 20 göz eklendi'; } else { d.av += 60; ad = 'Çantan zaten en büyük: +60 Gök Akçe'; } } else if (t === 'tas') { Sen.ver(v); return '+' + v + ' tombala taşı'; }
    else if (t === 'tkm') return Gan.parcaVer(v, S.lvl, 2, G.pl.pos).n; else if (t === 'slh') { const i = G.item('silah', Math.max(1, S.lvl), v); G.give(i, G.pl.pos); return i.n; }
    else if (t === 'mus') { d.mus += v; ad = '+' + v + ' örs muskası'; } else if (t === 'xp') { d.tx += v * 60; ad = v + ' dakika bilge tütsüsü'; }
    else {
      const x = susOf(t, v); if (!x) return ''; ad = x.ad; if (this.var_(t, v)) { const g = Math.round(x.f / 4); d.av += g; ad += ' zaten sende: +' + g + ' Gök Akçe'; } else { d.sah[t + ':' + v] = 1; if (t === 'pet') { const p = JSON.parse(JSON.stringify(x.p)); G.addPet(p, 1); } else if (t === 'binek') { if (!S.mts.includes(x.i)) S.mts.push(x.i); if (S.mount) S.mt = x.i; } else this.tak(t, v, 1); G.pl && G.recalc(); }
    }
    if (!sus) UI.toast(ad, t === 'akce' ? 'dust' : 'good'); UI.dirty = 1; return ad;
  },
  /** süsü tak ya da çıkar */
  tak(t, k, zor) { const d = this.d; if (t === 'binek') { const x = susOf(t, k); if (!G.S.mount) { UI.toast('Bineklere Tulpar geldikten sonra binebilirsin'); return; } ACT.msec(x.i); return; } if (!this.var_(t, k)) return; d.tak[t] = !zor && d.tak[t] === k ? null : k; G.recalc(); G.save(); },

  /* ---------- satın alma ---------- */
  /** planlanan ₺ fiyatlı ürün: önce onay penceresi, sonra ödeme bağdaştırıcısı */
  async nakit(u) {
    const d = this.d, ay = gunK().slice(0, 7); if (d.hc.a !== ay) d.hc = { a: ay, t: 0 }; if (d.sn && d.hc.t + u.f > d.sn) { UI.toast('Aylık sınırın ' + d.sn + ' ₺. Bu alışveriş sınırı aşıyor', 'warn'); return false; }
    const r = await Odeme.al(u); if (!r.ok) { UI.toast('Alışveriş tamamlanmadı', 'warn'); return false; }
    d.hc.t = Math.round((d.hc.t + u.f) * 100) / 100; d.gc.unshift([Date.now(), u.ad, u.f]); d.gc.length = Math.min(d.gc.length, 12); u.ver(); this.puan(u.p); if (!d.ilk) { d.ilk = 1; setTimeout(() => { UI.banner('İlk yükleme armağanın hazır', 'Üç parça, Armağanlar sayfasında seni bekliyor'); Arma.isikla(); UI.cur && UI.redraw(); }, 900); }
    Snd.fx('rare'); G.save(1); UI.dirty = 1; return true;
  },
  puan(n) { const o = this.vip; this.d.vp += n; const v = this.vip; if (v > o) { setTimeout(() => { UI.banner('VIP ' + v + ': ' + VIPN[v], [Guc.kisa(VOZ[v], 3), ...VIPO[v - 1]].join(' · ')); Snd.fx('win'); }, 300); G.recalc(); } },
  /** Gök Akçe ile */
  harca(f) { const d = this.d; if (d.av < f) { UI.toast('Gök Akçen yetmiyor: ' + fmt(f - d.av) + ' eksik'); return false; } d.av -= f; Snd.fx('coin'); return true; },
  urun(id) {
    const k = KESE.find(x => x.id === id); if (k) return { id, ad: fmt(k.v) + ' Gök Akçe', f: k.f, p: k.v, ver: () => this.ver('akce', k.v) };
    if (id === 'ay') return { id, ad: 'Ay Kartı', f: AYF, p: 180, ver: () => { const a = this.d.ay; a.son = Math.max(Date.now(), a.son || 0) + 30 * 864e5; this.ver('akce', 200); } };
    if (id === 'yol') return { id, ad: sezon().ad + ' altın yolu', f: YF, p: 240, ver: () => { this.yol.pr = 1; UI.toast('Altın yol açıldı', 'good'); } };
    if (id === 'ilk') return { id, ad: 'Yola çıkış bohçası', f: ILKF, p: 60, ver: () => { this.d.bh = 1; this.ver('akce', 120, 1); this.ver('iksir', 15, 1); this.ver('toz', 6, 1); this.ver('xp', 60, 1); UI.toast('Bohça açıldı: 120 akçe, 15 iksir, 6 düş tozu, 60 dakika bilge tütsüsü', 'good'); } };
  },

  /* ---------- Ay Kartı ---------- */
  ayGun() { const s = this.d.ay.son || 0; return Math.max(0, Math.ceil((s - Date.now()) / 864e5)); },
  ayVar() { return this.ayGun() > 0 && this.d.ay.al !== gunK(); },
  ayAl() { if (!this.ayVar()) return; this.d.ay.al = gunK(); this.ver('akce', 40); this.ver('toz', 1); this.ver('iksir', 5); Snd.fx('quest'); G.save(1); },

  /* ---------- VIP günlüğü ---------- */
  vipVar() { const v = this.vip; if (!v) return false; if (this.d.va !== gunK()) return true; for (let i = 1; i <= v; i++) if (!this.d.vg[i]) return true; return false; },
  vipAl() {
    const v = this.vip, d = this.d; if (!v) return; if (d.va !== gunK()) { d.va = gunK(); this.ver('iksir', 5); const t = v >= 8 ? 3 : v >= 6 ? 2 : v >= 4 ? 1 : 0; t && this.ver('toz', t); this.ver('altin', 100 * v + G.S.lvl * 10 * v); }
    for (let i = 1; i <= v; i++) if (!d.vg[i]) { d.vg[i] = 1; const o = { 3: [['aura', 'ay']], 5: [['pet', 'akejder']], 6: [['kanat', 'vip']], 7: [['binek', 'karayel'], ['iz', 'altin']], 8: [['silah', 'tan']], 9: [['kost', 'gok']] }[i]; o?.forEach(x => this.ver(x[0], x[1])); } G.look(); Snd.fx('rare'); G.save(1);
  },

  /* ---------- sezon yolu ---------- */
  get yol() { const d = this.d, s = sezon(); if (d.yol.s !== s.id) d.yol = { s: s.id, xp: 0, pr: 0, a: {}, b: {} }; return d.yol; },
  bas() { return Math.min(YB, Math.floor(this.yol.xp / YX)); },
  yolVar() { const y = this.yol, b = this.bas(); for (let i = 1; i <= b; i++) if (!y.a[i] || (y.pr && !y.b[i])) return true; return false; },
  yolAl(i) { const y = this.yol, [A, B] = yolOdul(sezon().q), L = i ? [i] : Array.from({ length: this.bas() }, (_, k) => k + 1); let n = 0; for (const k of L) { if (k > this.bas()) continue; if (!y.a[k]) { y.a[k] = 1; this.ver(...A[k - 1], L.length > 3); n++; } if (y.pr && !y.b[k]) { y.b[k] = 1; this.ver(...B[k - 1], L.length > 3); n++; } } if (n) { Snd.fx('rare'); if (L.length > 3) UI.toast(n + ' ödül toplandı', 'good'); G.look(); G.save(1); } },
  yolXp(n) { const o = this.bas(); this.yol.xp += n; const b = this.bas(); if (b > o) { UI.toast(sezon().ad + ': ' + b + '. basamak', 'good'); Snd.fx('quest', .7); } },

  /* ---------- günlük işler ---------- */
  get gun() {
    const d = this.d, k = gunK(); if (d.gun.d !== k) { const r = mulberry(hashStr(k + (G.S.kim || ''))), z = G.S.lvl < 8 ? 0 : G.S.lvl < 25 ? 1 : 2, L = GIS.map((g, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), I = [0, ...L.filter(i => i)].slice(0, 5); d.gun = { d: k, i: I, n: I.map(i => GIS[i].n[z]), p: I.map(() => 0), a: I.map(() => 0), son: 0 }; } return d.gun;
  },
  gunSon(g = this.gun) { return !g.son && g.a.filter(Boolean).length >= GYE; },
  gunVar() { const g = this.gun; return g.p.some((p, i) => p >= g.n[i] && !g.a[i]) || this.gunSon(g); },
  /** günde bir iş, bitmemişse başkasıyla değiştirilir */
  gunDeg(i) { const g = this.gun; i = +i; if (g.dg || !(i in g.i) || g.p[i] >= g.n[i]) return; const L = GIS.map((_, j) => j).filter(j => !g.i.includes(j)); if (!L.length) return; const j = pick(rnd, L), z = G.S.lvl < 8 ? 0 : G.S.lvl < 25 ? 1 : 2; g.dg = 1; g.i[i] = j; g.n[i] = GIS[j].n[z]; g.p[i] = 0; Snd.fx('quest', .6); UI.toast('Yeni işin: ' + g.n[i] + ' ' + GIS[j].ad, 'good'); G.save(1); },
  get hft() {
    const d = this.d, h = haftaK(); if (d.hft?.h !== h) { const l = G.S.lvl, z = l < 12 ? 0 : l < 30 ? 1 : 2, r = mulberry(hashStr(h + 'h' + (G.S.kim || ''))), A = HIS.map((q, i) => [i > 5, r(), i]).filter(q => l >= HIS[q[2]].ac).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 8).map(q => q[2]); d.hft = { h, i: A.map(i => HIS[i].k), n: A.map(i => HIS[i].n[z]), p: A.map(() => 0), a: A.map(() => 0), son: 0 }; } return d.hft;
  },
  hftSon(g = this.hft) { return !g.son && g.a.filter(Boolean).length >= HYE; },
  hftSay() { const g = this.hft; return g.p.filter((p, i) => p >= g.n[i] && !g.a[i]).length + (this.hftSon(g) ? 1 : 0); },
  hftAl(i) { const g = this.hft, l = G.S.lvl; if (i === 'son') { if (!this.hftSon(g)) return 0; g.son = 1; const A = HODL.map(([t, v]) => this.ver(t, v, 1)); UI.banner('Haftanın büyük ödülü', A.join(' · ')); } else { i = +i; if (!(i in g.i) || g.a[i] || g.p[i] < g.n[i]) return 0; g.a[i] = 1; this.yolXp(120); G.gold(120 + l * 40); G.addXp(dkXp(l, 6)); } Snd.fx(i === 'son' ? 'rare' : 'quest'); G.save(1); return 1; },
  hftOlay(k, v = 1) { if (!G.S || !this.d) return; const g = this.hft, j = g.i.indexOf(k); if (j < 0 || g.p[j] >= g.n[j]) return; g.p[j] = Math.min(g.n[j], g.p[j] + v); if (g.p[j] >= g.n[j]) { UI.toast('Haftalık iş bitti: ' + g.n[j] + ' ' + HIS.find(q => q.k === k).ad, 'good'); UI.dirty = 1; } },
  gunAl(i) { const g = this.gun; if (i === 'son') { if (!this.gunSon(g)) return; g.son = 1; this.ver('akce', 8); this.yolXp(150); this.ver('toz', 1); } else { i = +i; if (g.a[i] || g.p[i] < g.n[i]) return; g.a[i] = 1; this.yolXp(70); G.gold(30 + G.S.lvl * 9); G.addXp(dkXp(G.S.lvl, 3)); } Snd.fx('quest'); G.save(1); },
  olay(k, v = 1) {
    if (!G.S || !this.d) return; if ('orsla erit av beceri kilpayi'.includes(k)) this.hftOlay(k, v); const g = this.gun; g.i.forEach((q, j) => { const T = GIS[q]; if (T.k !== k || g.p[j] >= g.n[j]) return; g.p[j] = Math.min(g.n[j], T.mx ? Math.max(g.p[j], v) : g.p[j] + v); if (g.p[j] >= g.n[j]) { UI.toast('Günlük iş bitti: ' + g.n[j] + ' ' + T.ad, 'good'); Snd.fx('quest', .6); } }); const x = { elite: 12, stone: 8, boss: 40 }[k]; if (x) this.yolXp(x);
  },
  /** alınmamış bir şey var mı: menüde ışık yanar */
  isik(k) { if (!this.d) return false; return k === 'dukkan' ? this.vipVar() || this.ayVar() : k === 'yol' ? this.gunVar() || this.hftSay() > 0 || this.yolVar() : false; },
  /** oyunda geçen süre: tütsüler yalnız oynarken yanar */
  adim(dt) { const d = this.d; if (!d) return; if (d.tx > 0 && (d.tx -= dt) <= 0) { d.tx = 0; UI.toast('Bilge tütsüsü söndü'); } if (d.ta > 0 && (d.ta -= dt) <= 0) { d.ta = 0; UI.toast('Bereket muskası söndü'); } },
  /** görünüşe eklenecek süsler */
  sus() { const t = this.d.tak, x = (k) => t[k] && this.var_(k, t[k]) ? susOf(k, t[k]) : null; return { co: x('kost')?.k || null, au: x('aura')?.k || null, iz: x('iz')?.k || null, kn: x('kanat')?.c || null, si: x('silah')?.k || null, vp: this.vip }; }
};
G.olay = (k, v) => Dukkan.olay(k, v);
{ const o = G.prog; G.prog = function (t, v) { const m = { kill: 'kill', stone: 'stone', boss: 'boss', elite: 'elite' }[t]; if (m) Dukkan.olay(m, 1); return o.call(this, t, v); }; const b = G.bqDone; G.bqDone = function () { Dukkan.olay('av', 1); return b.call(this); }; }

/* ---------- aura: ayak altında dönen tamga halkası ve tanecikler ---------- */
class Aura {
  constructor(k) {
    const x = this.x = susOf('aura', k) || SUS.aura[0], c = x.c.map(q => new THREE.Color(q)); this.root = new THREE.Group(); this.t = rnd() * 9;
    const U_ = this.u = { t: { value: 0 }, a: { value: c[0] }, b: { value: c[1] }, m: { value: x.m }, px: { value: 600 }, al: { value: 1 } };
    const g = Aura.g || (Aura.g = new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2)); const r = this.r = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U_, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: 'varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float t,m,al;uniform vec3 a,b;
float bn(float r,float c,float w){return smoothstep(w,w*.25,abs(r-c));}
void main(){float r=length(u),an=atan(u.y,u.x);if(r>1.)discard;float k=0.;
k+=bn(r,.93,.022)*.9+bn(r,.70,.014)*.8+bn(r,.34,.012)*.5;
float A=an+t*.35,s=24.,f=fract(A/6.2832*s)-.5,i=floor(A/6.2832*s);float h=fract(sin(i*12.99+3.1)*437.5);
float y=(r-.815)/.095;if(abs(y)<1.){k+=smoothstep(.09,.03,abs(f-(h-.5)*.25))*.9;float d=y*(h>.5?1.:-1.)*.35;k+=smoothstep(.10,.03,abs(f-d+(h-.5)*.2))*step(.3,h)*.8;}
float B=an-t*.55;float st=abs(fract(B/6.2832*9.)-.5)*2.;float R=mix(.36,.68,pow(st,1.6));k+=smoothstep(.03,.0,abs(r-R))*.7;
float gl=exp(-r*r*3.2)*.30+smoothstep(1.,.4,r)*.10;float p=.82+.18*sin(t*2.6);
gl_FragColor=vec4((mix(a,b,smoothstep(.2,1.,k*.6))*k*1.25+a*gl)*p*al*smoothstep(1.,.95,r),1.);}` })); r.scale.setScalar(1.28); r.renderOrder = 4; r.position.y = .05; this.root.add(r);
    const n = 34, s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = rnd(); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); q.setAttribute('s', new THREE.BufferAttribute(s, 4));
    const P = this.p = new THREE.Points(q, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U_, vertexShader: `attribute vec4 s;uniform float t,m,px;varying float o,h;varying vec2 q;
void main(){float sp=m<1.5?mix(.35,.7,s.y):mix(.16,.3,s.y),l=fract(s.x+t*sp),a=s.z*6.2832+t*(m>2.5?1.6:m<.5?.5:.25)*(s.w>.5?1.:.7),r=mix(.55,1.25,s.w);vec3 p;
if(m<1.5){r*=1.-l*(m<.5?.45:.1);p=vec3(cos(a)*r,l*(m<.5?1.9:2.3)*mix(.6,1.,s.y),sin(a)*r);}else if(m<2.5){p=vec3(cos(a)*r,2.7*(1.-l),sin(a)*r);p.x+=sin(t*1.3+s.y*9.)*.12;}else p=vec3(cos(a)*r,.25+l*1.9,sin(a)*r);
o=smoothstep(0.,.15,l)*smoothstep(1.,.65,l);h=s.y;q=vec2(cos(t*2.+s.x*9.),sin(t*2.+s.x*9.));vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=px*(m<.5?.050:m<1.5?.060:m<2.5?.062:.085)*mix(.6,1.3,s.w)/-v.z;}`,
      fragmentShader: `uniform vec3 a,b;uniform float m,al;varying float o,h;varying vec2 q;void main(){vec2 u=(gl_PointCoord-.5)*2.;float r=length(u),k;
if(m<1.5)k=exp(-r*r*7.)*1.7+exp(-r*r*40.)*1.5;else if(m<2.5){vec2 v=vec2(u.x*q.x-u.y*q.y,u.x*q.y+u.y*q.x);float an=atan(v.y,v.x),w=abs(fract(an/6.2832*6.)-.5);k=(smoothstep(.09,.0,abs(w-.5)*r)*step(r,.8)+exp(-r*r*18.))*.9;}
else{vec2 v=vec2(u.x*q.x-u.y*q.y,(u.x*q.y+u.y*q.x));float e=length(v*vec2(1.9,1.));k=smoothstep(.85,.6,e+v.y*.3)*(.55+.3*v.y);}
if(r>1.||k<.01)discard;gl_FragColor=vec4(mix(a,b,h)*k*o*al*1.4,1.);}` })); P.frustumCulled = false; P.renderOrder = 7; this.root.add(P);
  }
  update(dt, px) { this.t += dt; this.u.t.value = this.t; this.u.px.value = px || Rn.ph * 1.3; }
  dispose() { this.root.removeFromParent(); this.r.material.dispose(); this.p.geometry.dispose(); this.p.material.dispose(); }
}
/** kahramanın üstündeki süsler: her karede */
Hero.prototype.susle = function (dt) {
  const k = this.p.au; if ((this.aur?.k || null) !== (k || null)) { this.aur?.o.dispose(); this.aur = null; if (k) { this.aur = { k, o: new Aura(k) }; this.scene.add(this.aur.o.root); } } if (!this.aur) return; const o = this.aur.o, P = this.pos, g = walkH(P.x, P.z), v = !this.hide && !this.ride && !this.wolf && this.alive !== false && this.dv < 60; o.root.visible = v; if (!v) return;
  const h = P.y - g; o.root.position.set(P.x, P.y, P.z); o.r.position.y = .05 - Math.min(h, 3); o.r.visible = h < 3; o.u.al.value = 1 - U.uNight.value * .25; if (h < .3) { const e = .5, nx = walkH(P.x + e, P.z) - walkH(P.x - e, P.z), nz = walkH(P.x, P.z + e) - walkH(P.x, P.z - e); o.r.rotation.set(clamp(nz / (2 * e), -.7, .7), 0, clamp(-nx / (2 * e), -.7, .7)); } o.update(dt);
};

/* ---------- vitrin ---------- */
/** seçilen süs üstündeyken nasıl duracağı */
function susVitrin(t, k) {
  const S = G.S, x = susOf(t, k), C = { kost: '#e8b64e', kanat: x.c?.[0], aura: x.c?.[0], iz: x.c }[t] || '#e8b64e';
  if (t === 'silah') return [Stage.weapon(Silah.giy(G.weaponG(), k)), { h: 2.1, w: 1.5, c: x.c[0], yaw: 1.2 }, x.ad, x.ad];
  if (t === 'binek') { const o = Stage.mount(bnkK(MOUNTS[x.i].k)); return [o, { h: 3.1, w: 3.4, c: MOUNTS[x.i].c, yaw: .7 }, x.ad, x.ad]; } if (t === 'pet') return [Stage.pet(x.p.g), { h: 1.35, w: 1.3, c: EL[x.p.el].c, yaw: .4 }, x.ad, x.ad];
  const p = JSON.parse(JSON.stringify(G.pl.p)); if (t === 'kost') { p.l.cos = k; p.wn = null; } if (t === 'kanat') p.wn = x.c; if (t === 'aura') p.au = k; if (t === 'iz') p.iz = k; return [Stage.hero(p, t === 'iz'), { h: t === 'kanat' ? 2.6 : 2.4, w: t === 'kanat' ? 2.6 : 1.8, c: C, yaw: t === 'kanat' ? PI + .5 : .35 }, x.ad, x.ad];
}
const akce = n => `<span class="ak">${ic('akce')}${fmt(n)}</span>`;
const susIc = (t, x) => t === 'iz' ? izRes(x.c) : susRes(t, x) ? `<img alt="" class="r${t[0]}" src="${susRes(t, x)}">` : t === 'silah' ? `<img alt="" src="${Icon.weapon(Silah.giy(G.weaponG(), x.k))}">` : t === 'kost' ? `<img alt="" src="${Icon.hero(Object.assign({}, G.pl.p.l, { cos: x.k }), G.pl.p.w)}">` : t === 'binek' ? `<img alt="" src="${Icon.mob(x.k)}">` : t === 'pet' ? `<img alt="" src="${Icon.pet(x.p.g)}">` : `<span class="gi" style="--c:${t === 'iz' ? x.c : x.c[0]}">${ic({ kanat: 'kanat', aura: 'aura', iz: 'iz' }[t])}</span>`;
const odAd = ([t, v]) => HYT.has(t) ? Hed.ad([t, v]) : t === 'tamga' ? v + ' tamga' : t === 'yum' ? (v > 1 ? v + ' yoldaş yumurtası' : 'Yoldaş yumurtası') : t === 'goz' ? 'Çantada 20 göz daha' : t === 'tas' ? v + ' tombala taşı' : t === 'tkm' ? Gan.T_()[v].ad + ' takımından bir parça' : t === 'slh' ? RAR[v].ad + ' ' + iad('silah', G.S.cls)[Math.min(v, iad('silah', G.S.cls).length - 1)] : t === 'akce' ? fmt(v) + ' Gök Akçe' : t === 'altin' ? fmt(v) + ' altın' : t === 'toz' ? v + ' düş tozu' : t === 'iksir' ? v + ' iksir' : t === 'mus' ? v + ' örs muskası' : t === 'xp' ? v + ' dk tütsü' : susOf(t, v)?.ad || '';
const odIc = ([t]) => SMO[t] ? smR(SMO[t]) : ic({ tamga: 'boss', yum: 'paw', goz: 'bag', tas: 'dust', tkm: 'shield', slh: 'kilic', akce: 'akce', altin: 'coin', toz: 'dust', iksir: 'pot', mus: 'anvil2', xp: 'cup', kost: 'man', kanat: 'kanat', aura: 'aura', iz: 'iz', pet: 'paw', binek: 'horse', silah: 'kilic' }[t]);
const DENE = '<p class="dene"><b>Deneme mağazası.</b> Para alınmaz, kart istenmez. ₺ fiyatları yalnız plandır.</p>';

/** ₺ fiyatlı ürünün onay kartı */
function onayKart(u) {
  return `<div class="det onay"><h4>${esc(u.ad)}</h4><div class="st"><div>Planlanan fiyat <b>${tl(u.f)}</b></div><div>Şimdi ödenecek <b class="up">0,00 ₺</b></div><div>VIP puanı <b>+${fmt(u.p)}</b></div></div><p class="note" style="margin-top:10px">Bu bir denemedir: kart bilgisi istenmez, para çekilmez. Ürün hesabına işlenir, istediğin zaman Akçe bölümünden sıfırlarsın.</p><div class="row"><button class="btn gold" data-a="odetamam">Denemeyi onayla</button><button class="btn sec" data-a="odevaz">Vazgeç</button></div></div>`;
}

/** eşya sekmesinin resimleri */
const DKR = { iksir: 'iksir', toz: 'dus', xp: 'tutsu', altin: 'altin', mus: 'orsmuska', canta: 'bohca' };
PAN.dukkan = {
  ad: 'Gök Dükkânı', st: 1, tabs: [['sus', 'Kuşam'], ['esya', 'Eşya'], ['vip', 'VIP'], ['akce', 'Akçe']], ic: { ay: 'akce' },
  /** yalnız liste olan sekmelerde vitrin yer kaplamaz */
  yalin: U_ => !!U_.st.on || !['sus', 'yar'].includes(U_.tab),
  /** her sekmenin başındaki kese: akçen ve VIP basamağın */
  kasa() { const D = Dukkan; return `<div class="kasa"><button data-a="dsek" data-v="akce" aria-label="Gök Akçe al">${akce(D.d.av)}<i>+</i></button><button data-a="dsek" data-v="vip" class="vb">VIP ${D.vip}<small>${VIPN[D.vip]}</small></button></div>`; },
  body(U_) {
    const D = Dukkan, d = D.d, s = U_.st, T = U_.tab, ust = this.kasa();
    if (s.on) return ust + onayKart(D.urun(s.on));
    if (T === 'sus') {
      const t = SUS[s.t] ? s.t : 'kost', L = SUS[t].filter(q => !q.kz), k = s.k && susOf(t, s.k) ? s.k : L[0].k, x = susOf(t, k), v = D.var_(t, k) || (t === 'binek' && G.S.mts.includes(x.i)), ta = t === 'binek' ? G.S.mount && G.S.mt === x.i : t === 'pet' ? 0 : d.tak[t] === k; s.t = t; s.k = k;
      const bn = q => D.var_(t, q.k) || (t === 'binek' && G.S.mts.includes(q.i)), N = L.filter(q => !bn(q)).sort((a, b) => a.f - b.f), B = L.filter(bn), kart = A => A.length ? `<div class="kart">${A.map(q => `<button data-a="dsec" data-v="${q.k}" class="${q.k === k ? 'sel' : ''}">${susIc(t, q)}<b>${q.ad}</b><small class="ozk">${Guc.kisa(SOZ[t + ':' + q.k].o, 1).replace(' …', '')}</small>${D.var_(t, q.k) || (t === 'binek' && G.S.mts.includes(q.i)) ? '<small>Sende</small>' : akce(q.f)}</button>`).join('')}</div>` : '';
      return ust + `<div class="sug tur">${Object.keys(SUST).filter(q => SUS[q].some(x => !x.kz)).map(q => `<button data-a="dtur" data-v="${q}" aria-pressed="${q === t}">${SUST[q]}</button>`).join('')}</div>${kart(N)}${B.length ? `<h3>Sende olanlar <small class="note">${B.length} / ${L.length}</small></h3>${kart(B)}` : ''}<div class="det"><h4>${x.ad}</h4><p>${x.s}</p>${Guc.kart(t, k)}${t === 'pet' ? `<p class="yet"><b>${PSK[x.p.el]}</b> Yoldaş becerisi. Ayrıca ${PETA.includes(x.p.el) ? 'saldırını' : 'canını'} %6 artırır, seviyesiyle büyür.</p>` : ''}${ta || (t === 'pet' && Guc.petK(G.S.pets[G.S.pet]) === k) ? '<p class="gf">Şu an üstünde, katkısı işliyor.</p>' : t === 'pet' ? '' : (([a, b]) => `<p class="gf">Kuşanınca SG <b>${Sg.yaz(a)}</b> → <b class="up">${Sg.yaz(b)}</b></p>`)(Guc.fark(t, k))}<div class="row">${v ? t === 'pet' ? '<span class="note">Yoldaşların arasında.</span>' : `<button class="btn ${ta ? 'sec' : ''}" data-a="dtak">${ta ? t === 'binek' ? 'Bineğin bu' : 'Çıkar' : t === 'binek' ? 'Bineğim olsun' : 'Kuşan'}</button>` : d.av < x.f ? `<button class="btn sec eks" data-a="dal">${fmt(x.f)} Gök Akçe</button><button class="btn" data-a="dsek" data-v="akce">Akçe al</button>${d.av ? `<span class="cost">${fmt(x.f - d.av)} akçe daha gerekiyor</span>` : ''}` : `<button class="btn gold" data-a="dal">Al: ${fmt(x.f)} Gök Akçe</button>`}</div></div><p class="note">Katkı, takılı olduğu sürece işler. Sahip olduğun her süs, takmasan da saldırına ve canına %0,5 ekler: şu an ${Guc.kol()} süs.${t === 'pet' ? ' Yoldaşlar destansı düzeydedir; efsanevi ve göksel olanlar yalnız düşten doğar.' : ''}</p>`;
    }
    if (T === 'esya') {
      const h = d.hf.h === haftaK(), sat = L => `<div class="li dke">${L.map(k => { const e = ESYA.find(q => q.k === k); const dolu = e.k === 'canta' && d.goz >= 3, sl = s.e === e.k; return `<div class="sec ${sl ? 'sel' : ''}" data-a="desec" data-v="${e.k}" role="button" tabindex="0" aria-pressed="${sl}"><i class="dkr">${smR(DKR[e.k])}</i><span><b>${e.ad}</b><small>${e.s}${e.k === 'canta' ? ' Şu an ' + D.bag() + ' göz.' : e.k === 'mus' && d.mus ? ' Sende ' + d.mus + ' tane.' : e.k === 'xp' && d.tx > 0 ? ' Kalan ' + Math.ceil(d.tx / 60) + ' dk.' : e.k === 'altin' && d.ta > 0 ? ' Kalan ' + Math.ceil(d.ta / 60) + ' dk.' : ''}</small></span><span class="k"><button class="btn ${d.av < e.f || dolu ? 'sec' : ''}" data-a="desya" data-v="${e.k}" ${dolu ? 'disabled' : ''}>${dolu ? 'Tamam' : akce(e.f)}</button></span></div>${sl && !dolu ? `<div class="adt">${(e.k === 'canta' ? [1] : [1, 5, 10]).map(n => `<button class="btn ${d.av < e.f * n ? 'sec eks' : 'gold'}" data-a="desya" data-v="${e.k}:${n}"><b>${n} kez al</b>${akce(e.f * n)}</button>`).join('')}${d.av < e.f ? `<button class="btn" data-a="dsek" data-v="akce">Akçe al</button>` : ''}</div>` : ''}`; }).join('')}</div>`, w = SLOT[(s.e || '').slice(2)] && s.e[1] === ':' ? s.e.slice(2) : 'silah', wi = { s: w, lv: G.S.lvl, ra: 2, up: 0 }, wc = G.S.eq[w];
      return ust + `<h3>Savaşta</h3>${sat(['iksir', 'mus'])}<h3>Gelişirken</h3>${sat(['toz', 'xp', 'altin', 'canta'])}
<h3>Haftanın destansı eşyası</h3><p class="note">${G.S.sv}. seviyeye göre dövülür, haftada bir alınır.${h ? ' <b>Bu haftakini aldın, pazartesi yenisi gelir.</b>' : ''}</p><div class="kart dkh">${Object.keys(SLOT).map(k => `<button data-a="desec" data-v="d:${k}" class="${k === w ? 'sel' : ''}" aria-pressed="${k === w}"><img alt="" src="${Icon.item({ s: k, lv: G.S.lvl, ra: 2, up: 0 }, G.S.cls)}"><b>${SLOT[k]}</b></button>`).join('')}</div><div class="det dkd"><p>${Guc.esya(wi)}${wc ? `<br><span class="note">Üstündeki: ${Guc.esya(wc)}</span>` : ''}</p><button class="btn ${!h && d.av >= DEST ? 'gold' : 'sec'}" data-a="ddest" data-v="${w}" ${h ? 'disabled' : ''}>${h ? 'Haftaya' : 'Al ' + akce(DEST)}</button></div><p class="note" style="margin-top:14px">Dükkânda şansa bağlı sandık yoktur, ne aldığını baştan görürsün. Efsanevi ve göksel eşyalar satılmaz, yalnız oyunda düşer.</p>`;
    }
    if (T === 'vip') {
      const v = D.vip, n = VIPE[v], o = v ? VIPE[v - 1] : 0, s_ = s.v ?? Math.min(9, v + (v < 9 ? 1 : 0));
      return ust + `<div class="vipb"><b>VIP ${v}</b><span><span class="bar xp"><u style="transform:scaleX(${v === 9 ? 1 : clamp((d.vp - o) / (n - o), 0, 1).toFixed(3)})"></u></span><small class="note">${v === 9 ? 'Son göğe ulaştın' : fmt(d.vp) + ' / ' + fmt(n) + ' puan · sıradaki ' + VIPN[v + 1]}</small></span></div>${v ? `<div class="row" style="margin-bottom:12px"><button class="btn gold" data-a="vipal" ${D.vipVar() ? '' : 'disabled'}>${D.vipVar() ? 'Armağanlarını al' : 'Bugünkü armağan alındı'}</button></div>` : '<p class="note">Aldığın her Gök Akçe kadar puan kazanırsın. Puanın hiç silinmez.</p>'}<div class="goks">${VIPO.map((_, i) => `<button data-a="vsec" data-v="${i + 1}" class="${i < v ? 'var' : ''} ${s_ === i + 1 ? 'sel' : ''}" aria-label="VIP ${i + 1}">${i + 1}</button>`).join('')}</div><div class="det"><h4>VIP ${s_}: ${VIPN[s_]}</h4>${Guc.sat(VOZ[s_], s_ !== v && VOZ[v])}<ul>${VIPO[s_ - 1].map(q => `<li>${q}</li>`).join('')}</ul><p class="note">${fmt(VIPE[s_ - 1])} puanda açılır. Armağanların hepsi sende kalır; yüzdeler basamak basamak büyür.${v && s_ !== v ? ' Soluk yazılan, şimdiki katkın.' : ''}</p></div>`;
    }
    const h = d.hc.a === gunK().slice(0, 7) ? d.hc.t : 0;
    const g = D.ayGun();
    return ust + DENE + `<h3>Ay Kartı</h3><div class="aykart"><span class="ay"></span><div><p>Hemen <b>200</b>, sonra 30 gün her gün <b>40 Gök Akçe</b>, 1 düş tozu ve 5 iksir. Kendiliğinden yenilenmez.</p><div class="row">${g ? `<button class="btn gold" data-a="ayal" ${D.ayVar() ? '' : 'disabled'}>${D.ayVar() ? 'Bugünkünü al' : 'Yarın yine gel'}</button><button class="btn sec" data-a="ode" data-v="ay">30 gün uzat</button><span class="cost">${g} gün kaldı</span>` : `<button class="btn gold" data-a="ode" data-v="ay">${tl(AYF)}</button>`}</div></div></div><h3>Gök Akçe</h3><div class="kart kes">${KESE.map((k, i) => `<button data-a="ode" data-v="${k.id}"><span class="yig" data-n="${i}">${ic('akce').repeat(Math.min(5, i + 1))}</span><b>${fmt(k.v)}</b>${k.ek ? `<small>${k.ek} tanesi armağan</small>` : `<small>${k.ad}</small>`}<span class="tl">${tl(k.f)}</span></button>`).join('')}</div>${d.bh ? '' : `<h3>Yola çıkış bohçası</h3><div class="det dkd"><p>120 Gök Akçe, 15 iksir, 6 düş tozu ve 60 dakika bilge tütsüsü. Bir kez alınır.</p><button class="btn gold" data-a="ode" data-v="ilk">${tl(ILKF)}</button></div>`}<h3>Aylık harcama sınırın</h3><div class="row"><span class="seg">${[0, 250, 500, 1000].map(n => `<button data-a="dsinir" data-v="${n}" aria-pressed="${(d.sn || 0) === n}">${n ? n + ' ₺' : 'Yok'}</button>`).join('')}</span><span class="note">Bu ay denenen: ${tl(h)}</span></div>${d.gc.length ? `<h3>Deneme alışverişlerin</h3><div class="li">${d.gc.map(q => `<div><span>${esc(q[1])}<small>${new Date(q[0]).toLocaleDateString('tr-TR')}</small></span><span class="k">${tl(q[2])}</span></div>`).join('')}</div><div class="row" style="margin-top:10px"><button class="btn sec" data-a="dsifir">${s.z ? 'Emin misin? Akçe, VIP ve süsler silinir' : 'Denemeyi sıfırla'}</button></div>` : ''}`;
  },
  alt(U_) {
    if (U_.tab !== 'sus' || U_.st.on) return ''; const t = U_.st.t || 'kost', k = U_.st.k && susOf(t, U_.st.k) ? U_.st.k : SUS[t][0].k, x = susOf(t, k), v = Dukkan.var_(t, k) || (t === 'binek' && G.S.mts.includes(x.i)), ta = t === 'binek' ? G.S.mount && G.S.mt === x.i : Dukkan.d.tak[t] === k;
    return `<div class="alt"><small>${Guc.kisa(SOZ[t + ':' + k].o, 3)}</small>${v ? t === 'pet' ? '<span class="gf">Sende</span>' : ta ? '<span class="gf">Üstünde</span>' : `<button class="btn" data-a="dtak">${t === 'binek' ? 'Bineğim olsun' : 'Kuşan'}</button>` : Dukkan.d.av < x.f ? `<button class="btn sec eks" data-a="dsek" data-v="akce">${fmt(x.f)} akçe gerekiyor</button>` : `<button class="btn gold" data-a="dal">Al: ${fmt(x.f)} Gök Akçe</button>`}</div>`;
  },
  /** kuşam sayfasında önce hazır resim görünür; "Üstümde dene" 3B kahramanı açar */
  resim(U_) {
    const s = U_.st; if (U_.tab !== 'sus' || s.on || s.cn) return ''; const t = SUS[s.t] ? s.t : 'kost', x = s.k && susOf(t, s.k) || SUS[t][0], r = susRes(t, x); if (!r || t === 'iz') return ''; const z = SOZ[t + ':' + x.k];
    return `<div class="vit dkv t_${t}" style="--k:${x.c?.[0] || Menu.bul('dukkan').r[2]}"><i class="isn"></i><img alt="" src="${r}"><div class="vy"><b>${x.ad}</b><p>${Guc.kisa(z.o, 3).split(', ').map(q => `<q>${q}</q>`).join('')}${z.y ? `<q class="oz">${z.y[0]}</q>` : ''}</p>${this.alt(U_).replace(/<small>.*?<\/small>/, `<button class="btn sec" data-a="dkdene">${t === 'binek' || t === 'pet' || t === 'silah' ? 'Yakından bak' : 'Üstümde dene'}</button>`)}</div></div>`;
  },
  stage(U_) { const T = U_.tab, s = U_.st; if (T === 'sus') { const t = SUS[s.t] ? s.t : 'kost'; return susVitrin(t, s.k && susOf(t, s.k) ? s.k : SUS[t][0].k); } if (T === 'vip') { const v = s.v ?? Math.min(9, Dukkan.vip + 1); return v >= 8 ? susVitrin('kost', 'gok') : v >= 6 ? susVitrin('binek', 'karayel') : v >= 4 ? susVitrin('pet', 'akejder') : susVitrin('aura', 'ay'); } return heroStage(); }
};

PAN.yol = {
  ad: 'Sezon', tabs: [['gun', 'Günlük'], ['hafta', 'Haftalık'], ['yol', 'Sezon yolu']],
  body(U_) {
    const D = Dukkan, z = sezon(), y = D.yol, b = D.bas(), kal = Math.max(0, Math.ceil((z.son - Date.now()) / 864e5)); if (U_.st.on) return onayKart(D.urun(U_.st.on));
    const bas = `<div class="vipb"><b>${b}</b><span><strong>${z.ad}</strong><span class="bar xp"><u style="transform:scaleX(${b >= YB ? 1 : ((y.xp % YX) / YX).toFixed(3)})"></u></span><small class="note">${b >= YB ? 'Son basamaktasın' : y.xp % YX + ' / ' + YX + ' iz'} · ${kal} gün kaldı</small></span></div>`;
    if (U_.tab === 'gun') {
      const g = D.gun, hep = D.gunSon(g), bt = g.a.filter(Boolean).length; return bas + `<div class="li gun">${g.i.map((q, i) => { const T = GIS[q], o = g.p[i] >= g.n[i]; return `<div>${ic(T.ic)}<span><b>${g.n[i]} ${T.ad}</b><span class="bar xp"><u style="transform:scaleX(${(g.p[i] / g.n[i]).toFixed(3)})"></u></span><small>${g.p[i]} / ${g.n[i]} · 70 iz, altın, deneyim</small></span><span class="k">${!g.dg && !o ? `<button class="btn sec dgs" data-a="gundeg" data-v="${i}" aria-label="Bu işi değiştir">${ic('degis')}</button>` : ''}<button class="btn ${o && !g.a[i] ? 'gold' : 'sec'}" data-a="gunal" data-v="${i}" ${o && !g.a[i] ? '' : 'disabled'}>${g.a[i] ? 'Alındı' : 'Al'}</button></span></div>`; }).join('')}<div class="me">${ic('gift')}<span><b>Üçünü bitir, büyük ödülü al</b><small>${Math.min(GYE, bt)} / ${GYE} · 150 iz, 8 Gök Akçe, 1 düş tozu</small></span><span class="k"><button class="btn ${hep ? 'gold' : 'sec'}" data-a="gunal" data-v="son" ${hep ? '' : 'disabled'}>${g.son ? 'Alındı' : 'Al'}</button></span></div></div><p class="note" style="margin-top:12px">Beş işten üçü yeter. ${g.dg ? 'Bugünkü değiştirme hakkını kullandın.' : 'Hoşuna gitmeyen bir işi günde bir kez değiştirebilirsin.'} İşler her gece yenilenir.</p>`;
    }
    if (U_.tab === 'hafta') {
      const g = D.hft, hep = D.hftSon(g), bt = g.a.filter(Boolean).length, kg = Math.max(1, Math.ceil(((haftaK() + 1) * 7 - 3) - Date.now() / 864e5)); return bas + `<div class="det hfb"><h4>Haftanın büyük ödülü</h4><p class="note">${g.son ? 'Bu haftakini aldın.' : `Sekiz işten altısı yeter. ${Math.min(bt, HYE)} / ${HYE} bitti.`} ${kg} gün sonra yenilenir.</p><span class="bar xp"><u style="transform:scaleX(${Math.min(1, bt / HYE).toFixed(3)})"></u></span><div class="arm">${HODL.map(o => `<span>${odIc(o)}<i>${odAd(o)}</i></span>`).join('')}</div><div class="row"><button class="btn ${hep ? 'gold' : 'sec'}" data-a="hftal" data-v="son" ${hep ? '' : 'disabled'}>${g.son ? 'Alındı' : hep ? 'Büyük ödülü al' : HYE - bt + ' iş kaldı'}</button></div></div><div class="li gun">${g.i.map((k, i) => { const T = HIS.find(q => q.k === k), o = g.p[i] >= g.n[i]; return `<div>${ic(T.ic)}<span><b>${g.n[i]} ${T.ad}</b><span class="bar xp"><u style="transform:scaleX(${(g.p[i] / g.n[i]).toFixed(3)})"></u></span><small>${g.p[i]} / ${g.n[i]} · 120 iz, altın, deneyim</small></span><span class="k"><button class="btn ${o && !g.a[i] ? 'gold' : 'sec'}" data-a="hftal" data-v="${i}" ${o && !g.a[i] ? '' : 'disabled'}>${g.a[i] ? 'Alındı' : 'Al'}</button></span></div>`; }).join('')}</div>`;
    }
    const [A, B] = yolOdul(z.q), hu = (r, i, on, al) => `<span class="od ${al ? 'al' : ''} ${on ? 'on' : ''} ${'kost kanat aura iz pet binek silah'.includes(r[0]) ? 'oz' : ''}">${odIc(r)}<i>${odAd(r)}${SOZ[r[0] + ':' + r[1]] ? `<small>${Guc.kisa(SOZ[r[0] + ':' + r[1]].o, 1).replace(' …', '')}</small>` : ''}</i></span>`;
    return bas + `<div class="row" style="margin:4px 0 12px"><button class="btn gold" data-a="yolal" ${D.yolVar() ? '' : 'disabled'}>Hepsini topla</button>${y.pr ? '<span class="cost">Altın yol açık</span>' : `<button class="btn" data-a="ode" data-v="yol">Altın yolu aç: ${tl(YF)}</button>`}</div>${y.pr ? '' : DENE}<div class="yolc"><div class="ybs"><span></span><b>Bedava yol</b><b class="gl">Altın yol</b></div>${A.map((a, i) => { const n = i + 1, on = n <= b; return `<div class="${on ? 'on' : ''}"><span>${n}</span>${hu(a, n, on && !y.a[n], y.a[n])}${hu(B[i], n, on && y.pr && !y.b[n], y.b[n])}</div>`; }).join('')}</div>`;
  }
};

Object.assign(ACT, {
  dsek(v, U_) { const b = $(`#panel .tabs [data-t="${v}"]`); U_.st.on = 0; b?.click(); b?.scrollIntoView({ block: 'nearest', inline: 'center' }); },
  dtur(v, U_) { U_.st.t = v; U_.st.k = null; UI.redraw(1); }, dsec(v, U_) { U_.st.k = v; UI.redraw(1); }, vsec(v, U_) { U_.st.v = +v; UI.redraw(1); },
  dal(v, U_) { const { t, k } = U_.st, x = susOf(t, k); if (!x || Dukkan.var_(t, k)) return; if (!Dukkan.harca(x.f)) return; Dukkan.ver(t, k, 1); Snd.fx('rare'); UI.toast(x.ad + ' senin oldu', 'good'); G.look(); G.save(1); Stage.fl = .6; UI.redraw(1); Stage.fl = .6; },
  dtak(v, U_) { const { t, k } = U_.st; Dukkan.tak(t, k); Snd.fx('open', .7); UI.redraw(1); },
  desec(v, U_) { U_.st.e = U_.st.e === v ? null : v; UI.redraw(); },
  desya(w) { const [v, q] = w.split(':'), n = clamp(+q || 1, 1, 10), e = ESYA.find(x => x.k === v), d = Dukkan.d; if (!e || (v === 'canta' && d.goz >= 3) || !Dukkan.harca(e.f * n)) return; if (v === 'iksir') Dukkan.ver('iksir', 20 * n); else if (v === 'toz') Dukkan.ver('toz', 5 * n); else if (v === 'xp') { d.tx += 3600 * n; UI.toast('Bilge tütsüsü yandı: ' + n * 60 + ' dakika', 'good'); } else if (v === 'altin') { d.ta += 3600 * n; UI.toast('Bereket muskası takıldı: ' + n * 60 + ' dakika', 'good'); } else if (v === 'mus') Dukkan.ver('mus', 3 * n); else { d.goz++; UI.toast('Çantan ' + Dukkan.bag() + ' göz oldu', 'good'); } G.save(1); UI.redraw(); },
  ddest(v) { const d = Dukkan.d; if (!SLOT[v] || d.hf.h === haftaK() || !Dukkan.harca(DEST)) return; d.hf.h = haftaK(); G.give(G.item(v, G.S.lvl, 2)); Snd.fx('rare'); G.save(1); UI.redraw(); },
  vipal(v, U_) { Dukkan.vipAl(); UI.redraw(1); }, ayal() { Dukkan.ayAl(); UI.redraw(); }, gunal(v) { Dukkan.gunAl(v); UI.redraw(); }, gundeg(v) { Dukkan.gunDeg(v); UI.redraw(); }, hftal(v) { Dukkan.hftAl(v); UI.redraw(); }, yolal() { Dukkan.yolAl(0); UI.redraw(); },
  ode(v, U_) { U_.st.on = v; UI.redraw(); $('.pb').scrollTop = 0; $('.onay .btn')?.focus({ preventScroll: true }); }, odevaz(v, U_) { U_.st.on = 0; UI.redraw(); },
  async odetamam(v, U_) { if (U_.st.bk) return; U_.st.bk = 1; try { await Dukkan.nakit(Dukkan.urun(U_.st.on)); } catch (e) { console.warn('dükkân', e?.message); UI.toast('Bu kez olmadı, bir daha dene', 'warn'); } finally { U_.st.bk = 0; U_.st.on = 0; if (UI.U_ === U_) UI.redraw(1); } },
  dsinir(v) { Dukkan.d.sn = +v || 0; G.save(); UI.redraw(); },
  dsifir(v, U_) { if (!U_.st.z) { U_.st.z = 1; UI.redraw(); return; } const S = G.S, y = Dukkan.yol, g = Dukkan.gun; S.dk = { yol: { s: y.s, xp: y.xp, pr: 0, a: y.a, b: {} }, gun: g, sah: Object.fromEntries(Object.entries(Dukkan.d.sah).filter(([q]) => susOf(...q.split(':'))?.kz)) }; S.mts = S.mts.filter(i => i < 3); if (S.mt > 2) S.mt = 0; if (G.pl.ride) G.pl.setRide(0); U_.st.z = 0; Dukkan.d; G.recalc(); G.save(1); UI.toast('Deneme alışverişleri silindi'); UI.redraw(1); },
  dukkana(v) { const [t, k] = v.split(':'); if (!SUS[t]) { UI.open('dukkan', t); return; } UI.open('dukkan'); UI.U_.st.t = t; UI.U_.st.k = k || null; UI.redraw(1); }, ors2() { UI.open('demirci'); },
  basl(v) { G.S.hm = +v; G.look(); UI.dirty = 1; UI.redraw(1); G.save(); }
});
