'use strict';
/* ==================== MENÜ: altı ana bölüm, her konunun kendi bölümü ==================== */
/* Altı ana bölüm (dikeyde altta, yatayda solda) hep görünür. Ana bölüme dokununca o konunun bölümleri resimli kartlarla açılır;
   her bölüm kendi adıyla, kendi resmiyle ve yalnız kendi sekmeleriyle gelir. Bir bölüm birden çok sayfanın sekmesini toplayabilir:
   "Kanatlar" hem Dolap'taki kanatları hem Geliştir'deki kanat yıldızlarını gösterir. Eski bağlantıların hepsi sayfa ve sekme adıyla çalışır.
   Ana bölümün renkleri a: açık, b: koyu, v: vurgu. Kırmızı sayı bekleyen işlerin sayısıdır. */
const BOL = [
  { k: 'kahraman', ic: 'man', ad: 'Kahraman', r: ['#2b3f86', '#131b42', '#8fb0ff'], p: 'ev' },
  { k: 'macera', ic: 'ada', ad: 'Macera', r: ['#1f6a4c', '#0b2c21', '#7fe0a8'], p: 'b_macera' },
  { k: 'guc', ic: 'gelis', ad: 'Güç', r: ['#8a4a16', '#381a08', '#ffb861'], p: 'b_guc' },
  { k: 'takvim', ic: 'takvim', ad: 'Takvim', r: ['#5b3c9c', '#241447', '#cdb6ff'], p: 'takvim' },
  { k: 'dost', ic: 'chat', ad: 'Dostlar', r: ['#146a78', '#072d37', '#74e2ea'], p: 'b_dost' },
  { k: 'arm', ic: 'gift', ad: 'Armağan', r: ['#96203a', '#400918', '#ff9fb0'], p: 'b_arm' }
];
/* k: anahtar, b: ana bölüm, r: resmin yeri, s: [sayfa, sekme, ad, simge], c: karttaki canlı satır, z: görünsün mü, kl: takvim kilidi, a: sayfa yerine eylem, g: geniş kart */
const SYF = [
  { k: 'canta', b: 'kahraman', ad: 'Çanta', ic: 'bag', r: 0, s: [['canta', '']], c: () => G.S.items.length + ' / ' + Dukkan.bag() + ' göz' },
  { k: 'beceri', b: 'kahraman', ad: 'Beceriler', ic: 'bolt', r: 1, s: [['kisi', 'bec', 'Beceriler', 'bolt'], ['kisi', 'kisi', 'Özellikler', 'man'], ['kisi', 'takim', 'Sınıf eşyaları', 'shield']], c: () => CLS[G.S.cls].ad },
  { k: 'kostum', b: 'kahraman', ad: 'Kostümler', ic: 'dolap', r: 2, s: [['dolap', 'kost', 'Kostüm', 'man'], ['dolap', 'silah', 'Silah', 'kilic'], ['dolap', 'aura', 'Aura', 'aura']], c: () => { const L = Dolap.liste('kost').filter(q => q.k); return L.filter(q => q.sende).length + ' / ' + L.length + ' sende'; } },
  { k: 'ayna', b: 'kahraman', ad: 'Yüz ve saç', ic: 'yuzg', r: 39, s: YSEK.map(q => ['ayna', ...q]), c: () => 'Göz, kaş, saç, makyaj' },
  { k: 'kanat', b: 'kahraman', ad: 'Kanatlar', ic: 'kanat', r: 3, s: [['dolap', 'kanat', 'Kanatlarım', 'kanat'], ['gelis', 'kanat', 'Geliştir', 'up']], c: () => { const L = Dolap.liste('kanat').filter(q => q.k); return L.filter(q => q.sende).length + ' / ' + L.length + ' sende'; } },
  { k: 'binek', b: 'kahraman', ad: 'Binekler', ic: 'horse', r: 4, s: [['dolap', 'binek', 'Bineklerim', 'horse'], ['gelis', 'binek', 'Besle', 'up'], ['yoldas', 'agil', 'Ağıl', 'cit']], c: () => G.S.mount ? (MOUNTS[G.S.mt || 0] || MOUNTS[0]).ad : 'Tulpar bekliyor' },
  { k: 'yoldas', b: 'kahraman', ad: 'Yoldaşlar', ic: 'paw', r: 5, s: [['yoldas', 'pet', 'Yoldaşlarım', 'paw'], ['yoldas', 'gures', 'Güreş', 'claw']], c: () => { const n = G.S.pets.length; return n ? n + ' yoldaş' : 'Henüz yok'; } },
  { k: 'yardim', b: 'kahraman', ad: 'Yardımcılar', ic: 'aura', r: 38, s: [['yardim', '']], c: () => { const n = Yar.ust().length; return n ? n + ' yardımcı yanında' : 'Omzunda küçük bir ruh'; } },
  { k: 'unvan', b: 'kahraman', ad: 'Unvanlar', ic: 'unvan', r: 6, s: [['unvan', 'gelisim', 'Gelişim', 'up'], ['unvan', 'savas', 'Savaş', 'kilic'], ['unvan', 'etkin', 'Etkinlik', 'etkin'], ['unvan', 'vip', 'VIP', 'unvan'], ['unvan', 'gizli', 'Gizli', 'ghost']], c: () => Unvan.takili()?.ad || 'Takılı değil' },
  { k: 'yurt', b: 'kahraman', ad: 'Yurdum', ic: 'yurt', r: 7, s: [['yurt', 'yurt', 'Yurdum', 'yurt'], ['yurt', 'ocak', 'Ocak', 'meteor'], ['yurt', 'bahce', 'Bahçe', 'cicek'], ['yurt', 'susle', 'Süsle', 'aura']], c: () => Otag.ozet() },

  { k: 'boss', b: 'macera', ad: 'Bosslar', ic: 'boss', r: 8, g: 1, s: [['ada', 'saat', 'Saat bossu', 'gunes'], ['ada', 'tek', 'Bireysel', 'arena'], ['ada', 'ada', 'Kızıl Ada', 'ada']], c: () => Saat.canli() ? BOSS[Saat.k(Saat.ep())].ad + ' uyanık!' : BOSS[Saat.k(Saat.ep() + 1)].ad + ' ' + aksur(G.bossT) + ' sonra', h: () => Saat.canli() },
  { k: 'zindan', b: 'macera', ad: 'Zindanlar', ic: 'zindan', r: 9, s: [['zindan', '']], c: () => Zindan.kalan() + ' sandık hakkın var' },
  { k: 'etkin', b: 'macera', ad: 'Etkinlikler', ic: 'etkin', r: 10, s: [['etkin', 'takvim', 'Etkinlikler', 'etkin'], ['etkin', 'tezgah', 'Tamga tezgâhı', 'dukkan']], c: () => { const a = Etk.an(); return ETUR[a.k].ad + (a.canli ? ' sürüyor' : ' ' + aksur(a.kal) + ' sonra'); }, h: () => Etk.an().canli },
  { k: 'kule', b: 'macera', ad: 'Gök Kulesi', ic: 'etkin', r: 11, kl: 'kule', s: [['etkin', 'kule']], c: () => Kule.en ? Kule.en + ' / ' + KAT + ' kat' : 'Birinci kata çık' },
  { k: 'meydan', b: 'macera', ad: 'Er Meydanı', ic: 'arena', r: 12, s: [['arena', '']], c: () => Arena.kalan() + ' dövüş hakkın var' },
  { k: 'balik', b: 'macera', ad: 'Balık', ic: 'fish', r: 13, kl: 'balik', s: [['etkin', 'balik']], c: () => 'Her gölün balığı ayrı' },
  { k: 'foto', b: 'kahraman', ad: 'Fotoğraf', ic: 'foto', r: 37, s: [['foto', '']], c: () => (G.S.ftn | 0) ? (G.S.ftn | 0) + ' fotoğraf çektin' : 'Manzarada poz ver' },
  { k: 'harita', b: 'macera', ad: 'Harita', ic: 'map', r: 14, s: [['harita', '', 'Harita', 'map'], ['kapi', '', 'Gök Kapıları', 'iz']], c: () => ADA.on ? 'Kızıl Ada' : BIO[biomeAt(G.pl.pos.x, G.pl.pos.z)]?.ad || 'Kökova' },
  { k: 'destan', b: 'macera', ad: 'Destan', ic: 'tomar', r: 15, s: [['destan', '']], c: () => { const q = G.Q; return q ? q.ad : 'Bölümleri oku'; } },

  { k: 'guclen', b: 'guc', ad: 'Güçlen', ic: 'guclen', r: 16, g: 1, s: [['guclen', '']], c: () => { const g = G.power(), e = Sg.esik.find(e => e > g); return e ? 'Sıradaki eşik ' + Sg.kisa(e) : 'Bütün eşikleri geçtin'; } },
  { k: 'ors', b: 'guc', ad: 'Demirci', ic: 'anvil2', r: 17, a: 'syfors', s: [['demirci', ''], ['kader', '']], c: () => { const L = Object.values(G.S.eq).filter(Boolean); return L.length ? 'En düşük eşyan +' + Math.min(...L.map(i => i.up | 0)) : 'Önce bir eşya kuşan'; } },
  { k: 'tas', b: 'guc', ad: 'Taşlar', ic: 'gelis', r: 18, s: [['gelis', 'tas', 'Taşlar', 'gelis'], ['gelis', 'soy', 'Soylar', 'shield']], c: () => 'Yuvaları doldur' },
  { k: 'birles', b: 'guc', ad: 'Birleştir', ic: 'birles', r: 19, s: [['birles', '']], c: () => 'Üç eşya, bir üst nadirlik' },
  { k: 'kitap', b: 'guc', ad: 'Kitap', ic: 'kitap', r: 20, s: [['kitap', 'yaratik', 'Yaratıklar', 'paw'], ['kitap', 'boss', 'Bosslar', 'boss'], ['kitap', 'esya', 'Eşyalar', 'bag'], ['kitap', 'yoldas', 'Yoldaşlar', 'horse'], ['kitap', 'yer', 'Yerler', 'map'], ['kitap', 'gizli', 'Gizli yerler', 'goz']], c: () => 'Her bilgi kalıcı güç' },

  { k: 'takvim', b: 'takvim', ad: 'Takvim', ic: 'takvim', r: 21, s: [['takvim', 'bugun', 'Bugün', 'gunes'], ['takvim', 'hafta', 'Hafta', 'takvim'], ['takvim', 'ay', 'Şenlikler', 'gift'], ['takvim', 'yol', 'Yolculuk', 'yol']] },

  { k: 'dost', b: 'dost', ad: 'Arkadaşlar', ic: 'chat', r: 22, g: 1, s: [['dost', 'ark', 'Arkadaşlar', 'man'], ['dost', 'dunya', 'Bu dünya', 'map'], ['dost', 'dostluk', 'Dostluk', 'gift']], c: () => G.others.size ? (G.others.size + 1) + ' oyuncu bu dünyada' : 'Arkadaşını çağır' },
  { k: 'oba', b: 'dost', ad: 'Oba', ic: 'oba', r: 23, s: [['oba', 'oba', 'Obam', 'oba'], ['oba', 'lig', 'Oba ligi', 'unvan']], c: () => Oba.d ? Oba.d.ad || 'Obam' : 'Bir oba kur' },
  { k: 'tug', b: 'dost', ad: 'Tuğ savaşı', ic: 'rib', r: 24, kl: 'tug', s: [['oba', 'tug']], c: () => Tug.say() + ' / 5 tuğ sende' },
  { k: 'sira', b: 'dost', ad: 'Sıralama', ic: 'cup', r: 25, s: [['sira', 'g', 'Savaş Gücü', 'guclen'], ['sira', 'b', 'Boss', 'boss'], ['sira', 's', 'Göktaşı', 'meteor']], c: () => 'Dünyanın en güçlüleri' },
  { k: 'dilek', b: 'dost', ad: 'Dilek ağacı', ic: 'rib', r: 26, s: [['dilek', '']], c: () => 'Bir dilek bağla' },

  { k: 'isler', b: 'arm', ad: 'Günün işleri', ic: 'gunes', r: 27, g: 1, s: [['bugun', '', 'Bugün', 'gunes'], ['yol', 'gun', 'Günlük', 'rib'], ['yol', 'hafta', 'Haftalık', 'takvim']], c: () => Bugun.puan() + ' / 90 puan' },
  { k: 'hediye', b: 'arm', ad: 'Hediyeler', ic: 'gift', r: 28, s: [['hediye', 'arma', 'Armağanlar', 'gift'], ['hediye', 'giris', 'Her gün', 'takvim'], ['hediye', 'ilk', 'İlk yükleme', 'akce']], c: () => 'Topladıkların ve bekleyenler' },
  { k: 'nar', b: 'arm', ad: 'Nardugan', ic: 'gift', r: 29, z: () => Sen.acik(), s: [['hediye', 'nar']], c: () => 'Tombala kartın ' + Math.min(3, Sen.dolu()) + ' / 3' },
  { k: 'nev', b: 'arm', ad: 'Nevruz', ic: 'cicek', r: 30, z: () => Nvz.acik(), s: [['hediye', 'nev']], c: () => 'Çiçek topla, ağaca as' },
  { k: 'yol', b: 'arm', ad: 'Sezon yolu', ic: 'yol', r: 31, s: [['yol', 'yol']], c: () => sezon().ad + ', ' + Dukkan.bas() + '. basamak' },
  { k: 'dukkan', b: 'arm', ad: 'Dükkân', ic: 'dukkan', r: 32, s: [['dukkan', 'sus', 'Kuşam', 'dolap'], ['dukkan', 'esya', 'Eşya', 'bag'], ['dukkan', 'yar', 'Yardımcı', 'paw'], ['dukkan', 'vip', 'VIP', 'unvan'], ['dukkan', 'ay', 'Ay Kartı', 'gunes'], ['dukkan', 'akce', 'Akçe', 'akce']], c: () => 'VIP ' + Dukkan.vip },
  { k: 'yeni', b: 'arm', ad: 'Yenilikler', ic: 'goz', r: 33, s: [['yeni', '']], c: () => SURUM + ' ile gelenler' },
  { k: 'ayar', b: 'arm', ad: 'Ayarlar', ic: 'gear', r: 34, s: [['ayar', '']], c: () => 'Görüntü, ses, kahraman' }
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
  acik: s => Rehber.acik(s.s[0][0]), var_: s => !s.z || !!s.z(),
  /** kapalı bölümün yazısı; açıksa boş */
  kilit(s) { if (!this.acik(s)) return Rehber.ne(s.s[0][0], 1); const g = s.kl ? Takvim.kilit(s.kl) : 0; return g ? g + '. gün' : ''; },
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
  sekme() { const U_ = UI.U_, D = PAN[UI.cur]; if (!U_ || !D) return; if (this.syf(UI.cur, U_.tab) !== this.sb) { this.ciz(UI.cur, U_); return; } const s = D.ic?.[U_.tab] || U_.tab || ''; $$('.tabs button').forEach(x => { const on = x.dataset.p === UI.cur && x.dataset.t === s; x.setAttribute('aria-pressed', on); if (on) x.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }); },
  /** başlığın sağındaki küçük bilgiler */
  cip() { const n = UI.cur, D = PAN[n], S = G.S, a = `<span>${smR('altin')}${Sg.kisa(S.au)}</span>`, k = `<span>${smR('akce')}${Sg.kisa(Dukkan.d.av)}</span>`, t = `<span>${smR('dus')}${fmt(S.dust)}</span>`, h = D?.cip ? D.cip(UI.U_).map(x => `<span>${x}</span>`).join('') : { ev: a + k, canta: a, gelis: a, birles: a + t, demirci: a, kader: a + t, tacir: a, umay: t }[n] || ''; const e = $('.cps'); if (e._h !== h) { e._h = h; e.innerHTML = h; } this.sigdir(); },
  /** başlık cüzdanın yanına sığmazsa yazı küçülür, üç noktayla kesilmez */
  sigdir() { const b = $('#panel h2'), w = b?.clientWidth; if (!w || (b._w === w && b._t === b.textContent)) return; b.style.fontSize = ''; const g = b.scrollWidth; if (g > w) b.style.fontSize = Math.max(14.5, Math.floor(parseFloat(getComputedStyle(b).fontSize) * w / g * 2 - 1) / 2) + 'px'; b._w = b.clientWidth; b._t = b.textContent; },

  /** 3B vitrin arkadaki tuvale çizilir; zeminde tam onun yerinde yuvarlak köşeli bir pencere açılır */
  pencere() {
    const z = $('.zem'), e = $('.ps'), P = $('.pw'); if (!this.go) { this.go = new ResizeObserver(() => this.pencere()); this.go.observe(e); this.go.observe(P); } if (P.classList.contains('nos') || e.classList.contains('rsm')) { z.style.clipPath = ''; return; }
    const A = P.getBoundingClientRect(), B = e.getBoundingClientRect(), W_ = P.offsetWidth, H = P.offsetHeight, k = A.width / W_ || 1, x = (B.left - A.left) / k, y = (B.top - A.top) / k, w = B.width / k, h = B.height / k, r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, w / 2, h / 2), n = v => v.toFixed(1); if (w < 2 || h < 2) { z.style.clipPath = ''; return; }
    z.style.clipPath = `path(evenodd, "M0 0H${W_}V${H}H0Z M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z")`;
  },

  /* ---------- rozetler ---------- */
  /** Kırmızı sayı bekleyen işlerin sayısıdır; her işin adı da burada durur: [yazı, sekme, sayfadaki yeri]. Sayfanın üstündeki şerit bunları tek tek yazar. */
  is: {
    takvim: () => Takvim.altinVar() ? [['Altın saatin hazır', 'bugun', '[data-a=altinbas]']] : [],
    canta: () => { const L = Rehber.iyiler(); return L.length ? [[L.length > 1 ? L.length + ' daha iyi eşyan var' : 'Daha iyi ' + SLOT[L[0].s].toLocaleLowerCase('tr') + ' var', '', L.map(i => `[data-a=sec][data-v="${i.id}"]`).join()]] : []; },
    kisi: () => Bec.bos() ? [[Bec.bos() + ' beceri puanın var', 'bec', '[data-a=bcdag]']] : [],
    yoldas: () => { const n = G.S.yum | 0, L = []; if (n) L.push([n > 1 ? n + ' yumurtan çatlamayı bekliyor' : 'Yumurtan çatlamayı bekliyor', 'pet', '[data-a=ycat]']); if (Yilki.isik()) L.push(['Tayın büyüdü', 'agil', '[data-a=yltal]']); return L; },
    unvan: () => { const n = Unvan.yeniler().length; return n ? [[n > 1 ? n + ' yeni unvanın var' : 'Yeni unvanın var', '', '']] : []; },
    yurt: () => { const n = Otag.isik(); return n ? [[n + ' evlek toplanmayı bekliyor', 'bahce', '']] : []; },
    etkin: () => Kule.gunVar() ? [['Günlük kule payın hazır', 'kule', '[data-a=kulegun]']] : [],
    gelis: () => { const L = []; if (!Gelis.isik()) return L; if (Gelis.bosTas()) L.push(['Boş yuvana taş tak', 'tas', '[data-a=gldag]']); if (Gelis.yilYeter('binek')) L.push(['Bineğini besle', 'binek', '[data-a=glbes]']); if (Gelis.yilYeter('kanat')) L.push(['Kanadına tüy ekle', 'kanat', '[data-a=glbes]']); return L; },
    birles: () => { const g = Birles.hazir().find(g => { const u = g[1] > 1 && Birles.uclu(g[2]); return u && Birles.yeter(Birles.bedel(u)); }); return g ? [['Üç eşyan birleşmeye hazır', '', `[data-a=birles]`]] : []; },
    kitap: () => { const n = Kitap.bekleyen().length; return n ? [[n + ' yeni bilgi işlenmeyi bekliyor', '', '[data-a=kitapal]']] : []; },
    dost: () => { const o = [...G.others.values()].find(o => Dost.keseVar(o)); return o ? [[o.name + ' burada, kese yolla', 'dunya', '[data-a=dkese]']] : []; },
    oba: () => { const L = []; if (Oba.hazir().length) L.push(['Oba ödülün hazır', 'oba', '[data-a=obaal]']); if (Tug.isik()) L.push(['Tuğ payın birikti', 'tug', '[data-a=tugal]']); return L; },
    bugun: () => { const L = []; if (Bugun.bek().length) L.push(['Günlük puan armağanın hazır', 'is', '[data-a=pktop]']); if (Avs.dolu()) L.push(['Avcı Sandığın doldu', 'is', '[data-a=avsal]']); return L; },
    hediye: () => { const A = Arma, L = [], n = A.svVar().length; if (A.hosVar()) L.push(['Hoş geldin bohçan seni bekliyor', 'arma', '[data-a=pkhos]']); if (A.girVar()) L.push(['Bugünün giriş armağanı hazır', 'giris', '[data-a=gir]']); if (n) L.push([n > 1 ? n + ' seviye sandığın hazır' : 'Seviye sandığın hazır', 'arma', '[data-a=pksv]']); if (A.ilkDur() === 1) L.push(['İlk yükleme armağanın hazır', 'ilk', '[data-a=pkilk]']); if (Sen.isik()) L.push(['Nardugan armağanın hazır', 'nar', '[data-a=senal]']); if (Nvz.isik()) L.push(['Nevruz armağanın hazır', 'nev', '[data-a=nval], [data-a=nvas]']); return L; },
    yol: () => { const D = Dukkan, y = D.yol, b = D.bas(), L = []; let n = 0; for (let i = 1; i <= b; i++) n += (y.a[i] ? 0 : 1) + (y.pr && !y.b[i] ? 1 : 0); if (D.gunVar()) L.push(['Günlük iş ödülün hazır', 'gun', '[data-a=gunal]']); if (D.hftSay()) L.push(['Haftalık iş ödülün hazır', 'hafta', '[data-a=hftal]']); if (n) L.push([n + ' sezon yolu ödülün hazır', 'yol', '[data-a=yolal]']); return L; },
    dukkan: () => { const L = []; if (Dukkan.vipVar()) L.push(['VIP armağanın hazır', 'vip', '[data-a=vipal]']); if (Dukkan.ayVar()) L.push(['Ay Kartı payın hazır', 'ay', '[data-a=ayal]']); return L; }
  },
  isler(k) { const f = this.is[k]; if (!f || !G.S || !Rehber.acik(k)) return []; try { return f(); } catch (e) { return []; } },
  /** bölümün bekleyen işleri: {k: sayfa, i: sırası, q: iş} */
  bis(s) { const L = [], G_ = new Set(); for (const [p] of s.s) { if (G_.has(p)) continue; G_.add(p); this.isler(p).forEach((q, i) => { if (this.syf(p, q[1]) === s) L.push({ k: p, i, q }); }); } return L; },
  /** sayfanın üstündeki şerit: bu bölümün kırmızı sayısı neleri sayıyor */
  serit(n) {
    const s = this.syf(n, UI.U_?.tab), L = n === 'ev' ? this.liste('kahraman').flatMap(s => this.bis(s).map(x => ({ ...x, s }))) : s ? this.bis(s).map(x => ({ ...x, s })) : []; if (!L.length || SERSIZ.has(n) || n === 'yoldas' && UI.U_?.tab === 'sefer') return '';
    return `<div class="isl" role="group" aria-label="Kırmızı sayının gösterdiği işler"><p><em>${L.length}</em>${L.length > 1 ? 'iş seni bekliyor. Dokun, yerine git.' : 'iş seni bekliyor'}</p>${L.map(({ k, i, q, s }) => `<button data-a="isgit" data-v="${k}:${i}" class="${k === n ? 'bu' : ''}"><i>${ic(s.ic)}</i><span>${esc(q[0])}</span>${n === 'ev' ? `<small>${s.ad}</small>` : ''}</button>`).join('')}</div>`;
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
ACT.syfors = () => { const L = Object.values(G.S.eq).filter(Boolean); if (!L.length) { UI.toast('Önce bir eşya kuşan'); return; } ACT.gucors(L.sort((a, b) => (a.up | 0) - (b.up | 0))[0].s); };

/* ---------- ana bölümlerin sayfaları: resimli kartlar ---------- */
const Karo = {
  /** kartın alt satırı: önce bekleyen iş, yoksa o anki durum */
  yazi(s) { const k = Menu.kilit(s); if (k) return [/gün$/.test(k) ? k + ' açılır' : k.replace(/\. sv$/, '. seviyede açılır'), 'klt']; const L = Menu.bis(s); if (L.length) return [L[0].q[0] + (L.length > 1 ? ' ve ' + (L.length - 1) + ' iş daha' : ''), 'is']; try { return [s.c?.() || '', s.h?.() ? 'cn' : '']; } catch (e) { return ['', '']; } },
  kart(s, kucuk, gen) {
    const [y, c] = this.yazi(s), kl = c === 'klt', yn = Rehber.y.has(s.s[0][0]) && Menu.syf(s.s[0][0]) === s;
    return `<button class="kr ${gen ? 'gen' : ''} ${kl ? 'kil' : ''}" data-a="syf" data-v="${s.k}"><span class="rs"><i style="${Menu.rs(s.r)}"></i></span><span class="kyz"><b>${s.ad}</b><small class="${c}" data-cs="${s.k}">${esc(y)}</small></span>${kl ? `<span class="kt">${ic('kilit')}</span>` : ''}${yn && !kl ? '<em class="yn">Yeni</em>' : ''}<em class="nb" data-nb="s:${s.k}" hidden></em></button>`;
  },
  izgara(b, kucuk) { const L = Menu.liste(b), tek = (L.length + L.filter(s => s.g).length) % 2; return `<div class="krs ${kucuk ? 'kck' : ''} n${L.length}">${L.map((s, i) => this.kart(s, kucuk, !kucuk && (s.g || (tek && i === L.length - 1)))).join('')}</div>`; },
  /** sayaçlar sayfayı yeniden çizmeden akar */
  tik(U_, B) { Menu.yaz(); clearInterval(U_.kz); U_.kz = setInterval(() => { if (!B.isConnected || UI.U_ !== U_) { clearInterval(U_.kz); return; } for (const e of $$('[data-cs]', B)) { const [y, c] = this.yazi(SYF.find(s => s.k === e.dataset.cs)); if (e.textContent !== y) e.textContent = y; if (e.className !== c) e.className = c; } }, 1000); }
};
for (const b of BOL) if (b.p.startsWith('b_')) PAN[b.p] = { ad: b.ad, body: () => Karo.izgara(b.k), after: (U_, B) => Karo.tik(U_, B) };

/* ---------- kahraman sayfası ---------- */
PAN.ev = {
  ad: 'Kahraman', st: 1,
  body() {
    const sg = G.power(), no = Sg.esik.find(e => e > sg), al = Sg.esik.filter(e => e <= sg).pop() || 0, gb = Rehber.acik('guclen');
    return `<div class="sgs"><span><small>Savaş Gücü</small><b>${Sg.yaz(sg)}</b></span><span class="bb"><span class="bar xp"><u style="transform:scaleX(${no ? clamp((sg - al) / (no - al), 0, 1).toFixed(3) : 1})"></u></span><small>${no ? 'Hedef ' + Sg.kisa(no).replace(' ', '\u00a0') : 'Bütün eşikleri geçtin'}</small></span>${gb ? '<button class="btn gold" data-a="gucac" data-v="guclen">Güçlen</button>' : ''}</div>${Karo.izgara('kahraman', 1)}`;
  },
  after(U_, B) { Karo.tik(U_, B); },
  /** kahramanın iki yanında kuşamı */
  ust() {
    const S = G.S, es = k => { const it = S.eq[k]; return `<button class="kus ${it ? 'r' + it.ra : 'bos'}" style="--rc:${it ? RAR[it.ra].c : '#8a93b8'}" data-a="${it ? 'esyaya' : 'gucac'}" data-v="${it ? it.id : 'canta'}" aria-label="${SLOT[k]}${it ? ': ' + esc(it.n) : ', boş'}">${it ? `<img alt="" src="${Icon.item(it, S.cls)}">` : `<span>${SLOT[k]}</span>`}${it?.up ? `<small>+${it.up}</small>` : ''}</button>`; };
    const u = Dolap.ust('kanat'), x = u && susOf('kanat', u), g = Rehber.acik('gelis') ? Gelis.d.kanat : 0, kn = `<button class="kus ${u ? 'kn' : 'bos'}" style="--rc:${u ? (x ? x.c[0] : BKAN[0]) : '#8a93b8'}" data-a="dolaba" data-v="kanat" aria-label="Kanat">${u ? `<img alt="" src="${rsm('k_' + u)}">` : '<span>Kanat</span>'}${g ? `<small>+${g}</small>` : ''}</button>`;
    return `<div class="evs l ustk">${es('baslik')}${es('zirh')}${es('cizme')}</div><div class="evs r ustk">${es('silah')}${es('tilsim')}${kn}</div>`;
  },
  alt() { const S = G.S, u = Unvan.takili(); return `<div class="alt"><small>${u ? `<span class="altu">${Unvan.yaz(u, 1)}</span> ` : ''}<span class="altu">${S.sv}. seviye ${Yuksel.ad()}</span></small></div>`; },
  stage() { const r = heroStage(); r[1] = { h: 2.24, w: 1.5, c: Menu.bul('ev').r[2], yaw: .3, ly: .47 }; return r; }
};

/* ---------- dolap: beş sekme, gerçek resimler ---------- */
{
  const D = PAN.dolap, b0 = D.body, a0 = D.alt; D.tabs = [['kost', 'Kostüm'], ['kanat', 'Kanat'], ['silah', 'Silah'], ['aura', 'Aura'], ['binek', 'Binek']]; D.ic = { boya: 'kost', iz: 'silah' };
  const sec = U_ => { const t = U_.tab, L = Dolap.liste(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k; return { t, L, k, x: L.find(q => q.k === k), u: Dolap.ust(t) }; };
  const renk = (t, x) => t === 'binek' ? MOUNTS.find(m => m.k === x.k)?.c : t === 'iz' ? x.c || '#8a93b8' : x.c?.[0] || '#8a93b8';
  const resim = (t, x) => t === 'binek' ? rsm('m_' + x.k) : !x.k ? '' : susRes(t, x);
  D.cip = U_ => { if (U_.tab === 'boya') return []; const L = Dolap.liste(U_.tab).filter(q => q.k); return [L.filter(q => q.sende).length + ' / ' + L.length + ' sende']; };
  const alt2 = U_ => U_.tab === 'kost' || U_.tab === 'boya' ? [['kost', 'Kostümler'], ['boya', 'Boya ve saç']] : U_.tab === 'silah' || U_.tab === 'iz' ? [['silah', 'Silah kostümü'], ['iz', 'Silah izi']] : null;
  D.body = function (U_) {
    const A = alt2(U_), sg = A ? `<div class="seg ikl">${A.map(q => `<button data-a="dlalt" data-v="${q[0]}" aria-pressed="${q[0] === U_.tab}">${q[1]}</button>`).join('')}</div>` : ''; if (U_.tab === 'boya') return sg + b0.call(this, U_);
    const { t, L, k, x, u } = sec(U_), s = U_.st, S = G.S, f = x.sende && k !== u || !x.sende ? Dolap.fark(t, k) : null, canli = this.canli(U_), re = !!resim(t, x), dn = s.dn && Object.keys(s.dn).some(q => s.dn[q] !== Dolap.ust(q)), tm = !x.sende && !x.kz && (x.dk || (t === 'binek' && x.i > 2));
    const kart = q => { const r = resim(t, q), n = t === 'kanat' && !q.sende && KANK[q.k] ? [Gan.say(q.k), KANK[q.k].n] : null; return `<button data-a="dlsec" data-v="${q.k}" class="t_${t} ${q.k === k ? 'sel' : ''} ${q.sende ? '' : 'yok'}" aria-pressed="${q.k === k}" style="--k:${renk(t, q)}">${r ? `<img alt="" src="${r}">` : t === 'iz' && q.k ? izRes(q.c) : `<span class="gi" style="--c:#c8cfe8">${ic({ kost: 'man', kanat: 'x', aura: 'x', iz: 'kilic', silah: 'kilic' }[t] || 'horse')}</span>`}<b>${q.ad}</b>${n ? `<span class="ib"><u style="width:${Math.min(100, 100 * n[0] / n[1]).toFixed(1)}%"></u></span>` : ''}<small class="${q.k === u ? 'ust' : ''}">${q.k === u ? 'Üstünde' : q.sende ? 'Sende' : n ? n[0] + ' / ' + n[1] + ' telek' : 'Sende yok'}</small></button>`; };
    const bt = [`<button class="btn sec" data-a="dlnas">${x.sende ? 'Ne katıyor?' : t === 'kanat' ? 'Nereden düşer?' : 'Nasıl alınır?'}</button>`]; if (x.sende && k !== u && !(t === 'binek' && !S.mount)) { if (re && !canli) bt[0] = '<button class="btn sec" data-a="dlcan">Üstümde dene</button>'; bt.push(`<button class="btn gold" data-a="dltak">${t === 'binek' ? 'Bineğim olsun' : k ? 'Kuşan' : 'Seç'}</button>`); } else if (re && !canli) bt.push(`<button class="btn gold" data-a="dlcan">${t === 'binek' || t === 'silah' ? 'Yakından bak' : 'Üstümde dene'}</button>`); else if (tm) bt.push(`<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga ile al</button>`);
    return `${sg}<div class="kart dol">${L.map(kart).join('')}</div>
<div class="det dld"><h4>${x.ad}</h4><p>${x.s}</p>${x.dk ? Guc.kart(t, k) : x.o ? Guc.sat(x.o) : ''}${t === 'kanat' ? (k ? Bicim.kart(k, U_.st.bc?.[0] === k ? U_.st.bc[1] : undefined) + Cark.kart(x.c || BKAN) : '') + Gan.telekKart(k) : ''}${f && f[1] !== f[0] ? `<p class="gf">Kuşanınca SG <b>${Sg.yaz(f[0])}</b> → <b class="${f[1] > f[0] ? 'up' : ''}">${Sg.yaz(f[1])}</b></p>` : ''}${x.sende ? t === 'binek' && !S.mount ? '<p class="note">Bineklere Tulpar geldikten sonra binebilirsin.</p>' : '' : `<h5>Nasıl alınır</h5><ul>${Dolap.yol(t, k).map(y => `<li>${y}</li>`).join('')}</ul>`}${tm ? `<div class="row"><button class="btn ${Etk.tamga < TAMF[t] ? 'sec' : 'gold'}" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga ile al</button><button class="btn sec" data-a="dukkana" data-v="${t}:${k}">Dükkânda gör</button><span class="cost">Sende ${Etk.tamga} tamga</span></div>` : ''}</div>${dn && canli ? '<div class="row"><button class="btn sec" data-a="dlsil">Denemeyi bırak</button><span class="note">Üstündekiler değişmedi, yalnız deniyorsun.</span></div>' : ''}<div class="alb">${bt.join('')}</div>`;
  };
  /** canlı deneme açık mı; açılana dek hazır resim görünür, telefon model indirmez */
  D.canli = U_ => !!U_.st.cn || U_.tab === 'iz' || U_.tab === 'boya';
  D.resim = function (U_) {
    if (this.canli(U_)) return ''; const { t, k, x, u } = sec(U_), r = resim(t, x); if (!r) return ''; const o = x.dk ? SOZ[t + ':' + k].o : x.o, y = x.dk ? SOZ[t + ':' + k].y : null, n = t === 'kanat' && !x.sende && KANK[k] ? [Gan.say(k), KANK[k].n] : null;
    return `<div class="vit t_${t}" style="--k:${renk(t, x)}"><i class="isn"></i><img alt="" src="${r}"><div class="vy"><b>${x.ad}</b><small>${k === u ? 'Şu an üstünde' : x.sende ? 'Sende' : x.s}</small><p>${o ? Guc.kisa(o, 3).split(/, | · /).map(q => `<q>${q}</q>`).join('') : ''}${y ? `<q class="oz">${y[0]}</q>` : ''}</p>${n ? `<span class="bar xp"><u style="transform:scaleX(${Math.min(1, n[0] / n[1]).toFixed(3)})"></u></span><small>${n[0]} / ${n[1]} telek</small>` : ''}</div></div>`;
  };
  D.alt = function (U_) { if (U_.tab === 'boya') return ''; const { t, x, k, u } = sec(U_), o = x.dk ? SOZ[t + ':' + k].o : x.o, L = [o ? Guc.kisa(o, 3) : '', k === u ? 'üstünde' : 'deniyorsun'].filter(Boolean); return `<div class="alt"><small>${x.ad} · ${L.join(' · ')}</small></div>`; };
  Object.assign(ACT, {
    dkdene(v, U_) { U_.st.cn = 1; UI.redraw(1); },
    dlalt(v) { UI.sekme(v); }, dlcan(v, U_) { U_.st.cn = 1; const t = U_.tab, k = Dolap.secili(U_); if (t !== 'binek' && t !== 'boya') (U_.st.dn ||= {})[t] = k; UI.redraw(1); }, dlnas() { $('.dld')?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    dolaba(v) { UI.open('dolap', v || undefined); }, kanata(v) { UI.open('dolap', 'kanat'); UI.U_.st.k_kanat = v; UI.redraw(1); }, geliste(v) { UI.open('gelis', v || undefined); }, becac() { UI.open('kisi', 'bec'); }, takima() { UI.open('kisi', 'takim'); }, agil() { UI.open('yoldas', 'agil'); }, tugac() { UI.open('oba', 'tug'); }, unvip() { UI.open('dukkan', 'vip'); }
  });
}
