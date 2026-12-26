'use strict';
/* ==================== AKŞAM BULUŞMALARI ==================== */
/* Her gün Türkiye saatiyle 13.00 ve 21.00'de, günü belli bir buluşma. Ödülü günde bir kez tamdır; ikisinden birine
   yetişmek yeter. Nardugan'da 21.00 Sandık Gecesi'nindir, günün buluşması 21.15'e kayar. */
const AKH = ['ulu', 'bilgi', 'sandik', 'ulu', 'bilgi', 'sandik', 'ates'], AKG = [_t('ddvn4gc', 'Paz'), _t('tvsu91d', 'Pzt'), _t('xsw7jj1', 'Sal'), _t('w649h1j', 'Çar'), _t('ssp50gg', 'Per'), _t('5xs8o44', 'Cum'), _t('5y5dn4p', 'Cmt')];
ETUR.bilgi = { ad: _t('rihnj8x', 'Bilgi Taşı'), ic: 'tomar', c: '#8fd8ff', s: _t('mxg8r9r', 'On cümle. Doğruysa sol halkaya, yanlışsa sağ halkaya geç.'), o: _t('5qallz3', '45 tamgaya kadar, sandık. Gücün önemi yok') };
ETUR.ulu = { ad: _t('q3eiwsa', 'Ulu Boss'), ic: 'boss', c: '#ff7a5a', s: _t('81828r6', 'Dünyadaki herkes tek bir ulu bossa vuruyor. Kalabalık arttıkça canı da artar.'), o: _t('upo7rkb', '45 tamgaya kadar, sandık') };
ETUR.ates = { ad: _t('bbyfumk', 'Oba Ocağı'), ic: 'oba', c: '#ff9a4a', s: _t('9gcm3av', 'On dalga, tek ateş. Herkes aynı ocağı korur.'), o: _t('29gwidi', '45 tamgaya kadar, sandık. Obadaşınla %20 fazla') };
/** haftada kaç buluşmaya katılınca ne verilir */
const AKHF = [[3, [['yum', 1], ['tamga', 40]]], [5, [['mus', 2], ['toz', 10], ['tamga', 60]]]], AKN = 10;
const aksur = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? _t('xjf5haf', '{0} sa {1} dk', h, m) : s < 600 ? esur(s) : _t('uhgwif2', '{0} dk', m); };

const Aks = {
  t: 2, hb: 0,
  /** bu etkinlik diliminde buluşma var mı; e: on beş dakikalık dilim numarası */
  tur(e) { const q = e + 12, c = ((q % 96) + 96) % 96; if (c !== 52 && c !== 84 && c !== 85) return null; const k = AKH[((Math.floor(q / 96) + 4) % 7 + 7) % 7], n = Sen.gunu(e * EPER * 1000); return c === 52 ? k : c === 84 ? n ? 'sandik' : k : n && k !== 'sandik' ? k : null; },
  /** süren ya da sıradaki buluşma */
  sonraki(t = Date.now() / 1000) { for (let e = Math.floor(t / EPER), i = 0; i < 200; i++, e++) { const k = this.tur(e); if (k && t < e * EPER + Etk.pencere(k)) return { e, k, t: e * EPER, canli: t >= e * EPER, kal: t >= e * EPER ? e * EPER + Etk.pencere(k) - t : e * EPER - t }; } return null; },
  gunNo: (t = Date.now()) => new Date(t + 108e5).getUTCDay(),
  /** Türkiye saatini oyuncunun kendi saatiyle yazar */
  saat(h, m = 0) { const d = new Date(); d.setUTCHours(h - 3, m, 0, 0); return d.toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }); },
  get d() { const S = G.S; let d = S.aks; if (!d || typeof d !== 'object') d = S.aks = {}; const h = haftaK(); if (d.h !== h) { d.h = h; d.n = 0; d.al = 0; } for (const k of ['n', 'al', 'dog', 'top', 'enb']) d[k] = d[k] | 0; return d; },
  /** bugünün tam ödülü duruyor mu */
  hak() { return this.d.g !== gunK(); },
  /** oran 0..1: ne kadar iyi geçti; ek: çarpan */
  odul(k, oran, ek = 1) {
    oran = clamp(oran, 0, 1); const d = this.d, S = G.S; if (!this.hak()) { Etk.odul(k, Math.round((3 + 6 * oran) * ek), 2 + 3 * oran, .5 + oran, 0); return 0; }
    d.g = gunK(); d.n++; d.top++; Etk.odul(k, Math.round((18 + 27 * oran) * ek), 10 + 14 * oran, 2 + 4 * oran, 1 + Math.round(2 * oran)); this.sandik(oran); this.hafta(); UI.dirty = 1; G.save(1); return 1;
  },
  sandik(oran) { const S = G.S; setTimeout(() => { G.drop(oran > .75 ? [0, 40, 51, 8.5, .5] : [0, 62, 34, 3.8, .2], S.lvl, G.pl.pos); if (oran > .75) Dukkan.ver('mus', 1, 1); G.save(1); }, 1500); },
  hafta() { const d = this.d; for (const [i, [n, L]] of AKHF.entries()) if (d.n >= n && d.al <= i) { d.al = i + 1; setTimeout(() => { UI.banner(_t('lvqs3tp', 'Bu hafta {0} buluşma', n), _t('o9sjawe', 'Hafta armağanın geldi')); Arma.ver(L, _t('2g0tfzl', 'Akşam buluşmaları')); G.save(1); }, 3600); } },
  /** haber: on dakika kala, başlayınca Etk kendisi duyurur */
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 1; if (!G.started || G.S.q < 3 || !Gunce.haber('bul')) return; const a = this.sonraki(); if (!a || a.canli || this.hb === a.e || a.kal > 600 || a.kal < 60 || Arena.on || Kule.on || Zindan.on || Cine.on || !this.hak()) return; this.hb = a.e; UI.toast(_t('3kj112z', '{0} {1} dakika sonra başlıyor', ETUR[a.k].ad, Math.round(a.kal / 60)), 'warn'); Snd.fx('quest', .6);
  },
  /** Bugün sayfasındaki büyük kart */
  kart() {
    const a = this.sonraki(); if (!a) return ''; const T = ETUR[a.k], s = new Date(a.t * 1000).toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }), bug = this.gunNo(a.t * 1000) === this.gunNo();
    return `<div class="aksk ${a.canli ? 'live' : ''}" style="--c:${T.c}"><i>${ic(T.ic)}</i><span><small>${a.canli ? _t('dbt5mba', 'Şu an sürüyor') : (bug ? `${_t('hsgjjm1', 'Bugün')} ` : `${_t('kd4dgrq', 'Yarın')} `) + s}</small><b>${T.ad}</b><small>${a.canli ? _t('6th593v', 'Bitmesine {0}', esur(a.kal)) : _t('m9l08yo', '{0} sonra', aksur(a.kal))}${this.hak() || a.k === 'sandik' && Sen.acik() && !Sen.gece() ? '' : ` ${_t('2l9idlf', '· bugünkü ödülünü aldın')}`}</small></span>${a.canli ? `<button class="btn gold" data-a="etkat" data-v="${a.k}">${_t('lnvhuog', 'Katıl')}</button>` : `<button class="btn sec" data-a="tkac" data-v="takvim:bugun">${_t('l4zglm3', 'Bak')}</button>`}</div>`;
  },
  /** Etkinlik sayfasındaki haftalık çizelge */
  cizelge() {
    const g = this.gunNo(), d = this.d, n = Sen.acik(), a = this.sonraki();
    return `<h3>${_t('2g0tfzl', 'Akşam buluşmaları')}</h3>${a?.canli ? '' : this.kart()}<p class="note">${_t('zylfdgh', 'Her gün saat {0} ve {1}. İkisinden birine yetişmen yeter, tam ödül günde bir kezdir.{2}', this.saat(13), n ? this.saat(21, 15) : this.saat(21), n ? ` ${_t('4f2m73d', 'Nardugan boyunca {0} Sandık Gecesi’nindir.', this.saat(21))}` : '')}</p>
<div class="akh">${[1, 2, 3, 4, 5, 6, 0].map(i => { const T = ETUR[AKH[i]]; return `<div class="${i === g ? 'on' : ''}" style="--c:${T.c}"><small>${AKG[i]}</small>${ic(T.ic)}<b>${T.ad}</b></div>`; }).join('')}</div>
<div class="gir uc iki">${AKHF.map(([k, L], i) => `<div class="${d.al > i ? 'al' : ''}">${_t('ou0cjyb', '<b>Haftada {0} buluşma</b>{1}', k, armK(L))}<small>${d.al > i ? _t('hu36w34', 'Alındı') : Math.min(k, d.n) + ' / ' + k}</small></div>`).join('')}</div>`;
  },
  /** giriş satırı: kaç gerçek oyuncu var, sıradaki buluşma ne */
  canlilik() { const n = G.others.size, a = this.sonraki(); return (n ? _t('99y4py5', 'Bu dünyada seninle birlikte {0} oyuncu var.', n + 1) : _t('fu2esbm', 'Bu dünyada şu an tek oyuncu sensin; çevrendeki ötekiler gezgin.')) + (a ? a.canli ? ` ${_t('1lomaje', '{0} sürüyor.', ETUR[a.k].ad)}` : ` ${_t('6ic7vuf', 'Sıradaki buluşma {0}, {1}.', new Date(a.t * 1000).toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }), ETUR[a.k].ad)}` : ''); }
};

/* ---------- Bilgi Taşı ---------- */
/* [cümle, doğru mu, kısa açıklama] */
const BSOR = [
  [_t('vxb28gm', 'Umay Ana, çocukları ve anneleri koruyan iyedir.'), 1, _t('6up1eyg', 'Umay bereketin ve doğumun koruyucusudur.')], [_t('we9m9ob', 'Erlik, göğün en üst katında oturur.'), 0, _t('wugqtmf', 'Erlik yer altının hanıdır. Göğün üstünde Ülgen oturur.')], [_t('28bmwp0', 'Tulpar, kanatlı bir attır.'), 1, _t('4hhusna', 'Yiğitlerin göğe uçan atıdır.')], [_t('9tfonor', 'Tepegöz’ün alnında tek gözü vardır.'), 1, _t('vqaj8km', 'Adı da buradan gelir.')],
  [_t('hi6a6ti', 'Dede Korkut hikâyelerinde Tepegöz’ü Basat yener.'), 1, _t('1j122zg', 'Basat onu gözünden vurur.')], [_t('z1nd4z6', 'Dede Korkut davul çalar.'), 0, _t('6cgtzj1', 'Dede Korkut’un çalgısı kopuzdur.')], [_t('4ap0i1s', 'Kopuz, telli bir çalgıdır.'), 1, _t('6v2hql2', 'Bağlamanın atası sayılır.')], [_t('a2txlj9', 'Şahmeran’ın gövdesi yılandır.'), 1, _t('q4lew8a', 'Başı insan, gövdesi yılandır. Yılanların şahıdır.')],
  [_t('kdyhx7j', 'Ergenekon’dan çıkarken Türklere yolu kurt gösterir.'), 1, _t('r2eb7f9', 'Destanda yol gösteren bozkurttur.')], [_t('2q4f309', 'Ergenekon’dan çıkmak için demir dağ eritilir.'), 1, _t('h00nnbh', 'Dağ, körüklerle eritilip yol açılır.')], [_t('y5py7i3', 'Orhun Yazıtları bugün Mısır’dadır.'), 0, _t('p9giajo', 'Moğolistan’da, Orhun Irmağı’nın yakınındadır.')], [_t('47x3jap', 'Orhun Yazıtları’nı Göktürkler diktirmiştir.'), 1, _t('cxgglnp', 'Bilge Kağan ve Kül Tigin adına dikildiler.')],
  [_t('pewlcl8', 'Nardugan yaz ortasında kutlanır.'), 0, _t('g6dcxwb', 'Kışın, geceler kısalmaya başlayınca kutlanır.')], [_t('theaj2l', 'Nevruz, baharın gelişini kutlar.'), 1, _t('dltkq06', '21 Mart’ta kutlanır.')], [_t('g16ce4a', 'Hıdırellez mayıs ayında kutlanır.'), 1, _t('an4n107', '5 Mayıs’ı 6 Mayıs’a bağlayan gece kutlanır.')], [_t('hdg3auc', 'Kımız, kısrak sütünden yapılır.'), 1, _t('7qgosj8', 'Bozkırın mayalı içeceğidir.')],
  [_t('w5l0zb3', 'Kamlar törenlerinde davul kullanır.'), 1, _t('6ut3nfd', 'Davul, kamın göğe çıkan bineği sayılır.')], [_t('uw1yi8i', 'Çadırın tepesindeki açıklığa tündük denir.'), 1, _t('g1ozqqg', 'Işık girer, ocağın dumanı oradan çıkar.')], [_t('hcud8xe', 'Manas, Kırgızların destanıdır.'), 1, _t('vqxlm7c', 'Dünyanın en uzun destanlarından biridir.')], [_t('ftrdxtd', 'Köroğlu’nun atının adı Kırat’tır.'), 1, _t('ljm0nsv', 'Kırat, destanda Köroğlu kadar ünlüdür.')],
  [_t('py5xvc7', 'Oğuz boyları on iki tanedir.'), 0, _t('bgwinfb', 'Yirmi dört Oğuz boyu vardır.')], [_t('83o7nlp', 'Oğuz Kağan’ın altı oğlu vardır.'), 1, _t('2jg7ctk', 'Gün, Ay, Yıldız, Gök, Dağ ve Deniz.')], [_t('cpojc2s', 'Kutadgu Bilig’i Yusuf Has Hacib yazmıştır.'), 1, _t('whs3pgd', 'Adı “mutluluk veren bilgi” demektir.')], [_t('mvejspo', 'Divânu Lugâti’t-Türk’ü Kaşgarlı Mahmud yazmıştır.'), 1, _t('q6vyxk7', 'İlk büyük Türkçe sözlüktür.')],
  [_t('tt4dut0', 'On İki Hayvanlı Türk Takvimi’nde kedi yılı vardır.'), 0, _t('thijxoz', 'Sıçan, pars, at, koyun, köpek vardır; kedi yoktur.')], [_t('3ojwglu', 'On İki Hayvanlı Türk Takvimi’nde at yılı vardır.'), 1, _t('5wrx46q', 'Eski adıyla yund yılı.')], [_t('pnd02ra', 'Simurg, dev bir balıktır.'), 0, _t('oq5gn13', 'Simurg efsanevi bir kuştur. Zümrüdüanka da denir.')], [_t('udf0ml4', 'Yada taşının yağmur yağdırdığına inanılırdı.'), 1, _t('0uup8oc', 'Yadacılar onunla yağmur ve kar çağırırdı.')],
  [_t('glm4jyp', 'Türk inanışında kayın kutlu bir ağaçtır.'), 1, _t('d9r0ixs', 'Oyunun adı da oradan gelir.')], [_t('v6m84lq', 'Söylencede Ulu Kayın yeri göğe bağlar.'), 1, _t('9corxoz', 'Kökleri yer altında, dalları göktedir.')], [_t('alzwpid', 'Yelbegen, çok başlı bir devdir.'), 1, _t('b0iar19', 'Altay masallarında ayı yemeye çalışır.')], [_t('v2mxlrd', 'Karakura, uyuyanın üstüne çöken bir varlıktır.'), 1, _t('5o7eqy6', 'Karabasan da denir.')],
  [_t('j4hjooq', 'Kangal, bir at cinsidir.'), 0, _t('cspfnvb', 'Kangal, sürüyü koruyan bir köpektir.')], [_t('3axzzrn', 'Ahal Teke, bir at cinsidir.'), 1, _t('5fjzt0h', 'Parlak tüyüyle bilinen Türkmen atı.')], [_t('3fc4cj2', 'Van kedisinin iki gözü ayrı renkte olabilir.'), 1, _t('gpcc2so', 'Biri mavi, biri kehribar olabilir.')], [_t('76lu1jd', 'Cirit, at üstünde oynanır.'), 1, _t('7optwsk', 'Atlılar birbirine değnek atar.')],
  [_t('gswstov', 'Balbal, taş bir anıttır.'), 1, _t('lvwxrwf', 'Mezarların çevresine dikilirdi.')], [_t('gktn61q', 'Turna, Türk kültüründe uğursuz sayılır.'), 0, _t('r2z2q0c', 'Turna uğurun ve sevginin kuşudur.')], [_t('ndidj7d', 'Türk söylencesinde Ay’a “Ay Dede” denir.'), 1, _t('au0gy5k', 'Güneş’e de Gün Ana denir.')], [_t('qj07td5', 'Tuğ, savaşta yenilen bir yemektir.'), 0, _t('h0ldphj', 'Tuğ, at kılından sancaktır. Kağanlığı gösterir.')],
  [_t('s3qi3xp', 'Alp, eski Türkçede yiğit demektir.'), 1, _t('xwaz0zy', 'Alp Er Tunga’nın adında da geçer.')], [_t('bth8rl9', 'Kurultay, bir kılıç türüdür.'), 0, _t('5rhc0kw', 'Kurultay, beylerin toplanıp karar aldığı meclistir.')], [_t('0s846n0', 'Yılkı, serbest dolaşan at sürüsüdür.'), 1, _t('tilwudg', 'Oyunda da kementle yakalarsın.')], [_t('edth0wq', 'Bozkurt destanı, balıkçıların destanıdır.'), 0, _t('qe7c7ql', 'Göktürklerin türeyiş destanıdır.')],
  [_t('i5t91s3', 'Aynı eşyadan üç tane birleşince bir üst nadirliğe çıkar.'), 1, _t('pgrbgmi', 'Güç bölümündeki Birleştir sayfasında yapılır.')], [_t('g03qyu0', 'Demircide dövme tutmazsa eşya kırılır.'), 0, _t('dwhaya4', 'Kırılmaz. Çubuk dolar, dolunca kesin tutar.')], [_t('t52tq6o', 'Gök Kulesi kırk beş kattır.'), 1, _t('64ld2lq', 'Dokuz gök, her birinde beş kat.')], [_t('7yuhhqt', 'Kızıl Ada’da sekiz boss vardır.'), 1, _t('rzlqhaj', 'Alabaş’tan Karaş Han’a kadar.')],
  [_t('ekj8iv2', 'En yüksek seviye 100’dür.'), 0, _t('6ajdqii', 'Seviye 1000’e kadar çıkar.')], [_t('vbgwgks', 'Boss halka çizince dibine girmek seni korur.'), 1, _t('0v910y4', 'Halkanın ortası boştur.')], [_t('hl49wtq', 'Yaycı, kılıçla dövüşür.'), 0, _t('duev8n0', 'Yaycı uzaktan ok atar. Kılıç Alp’indir.')], [_t('5bmk5zr', 'Kam, asa kullanır.'), 1, _t('e7mdqce', 'Yıldırımı da asasıyla çağırır.')],
  [_t('icago7u', 'Saat bossu günde yalnız bir kez uyanır.'), 0, _t('o6r0kj0', 'Her saat başı uyanır. Değerli ödülü günde üç kezdir.')], [_t('zdj7466', 'Ata Sınavı elli beş basamaktır.'), 1, _t('4dmb9sb', 'Her basamakta bir öncekinden güçlü boss bekler.')], [_t('dgtm32t', 'Şahmeran, saat bosslarından biridir.'), 1, _t('4z6linu', 'Ötekiler Tepegöz ve Erlik.')], [_t('gjltqto', 'Göllerde balık tutulur.'), 1, _t('bb470qu', 'Kıyıya yaklaşınca olta düğmesi çıkar.')],
  [_t('mmjavwp', 'Zindana tek başına inilebilir.'), 1, _t('wb5lirc', 'İstersen dostlarınla, istersen gezginle.')], [_t('qm9wzs3', 'Oba ateşinin hedefi her hafta yenilenir.'), 1, _t('3xnunl3', 'Pazartesi günü baştan başlar.')], [_t('acd1qhw', 'Binek üstünde de kılıç sallayabilirsin.'), 0, _t('r5ilqgc', 'Dövüşmek için inmen gerekir.')], [_t('hqj8xoj', 'Yumurtadan yoldaş çıkar.'), 1, _t('3u6fd3x', 'Yanındaki yavru sana güç verir.')]
];
/** tohumdan on soru: beşi mutlaka yanlış cümle olmaz ama en az üçü yanlıştır */
function bsec(t) { const r = mulberry(t >>> 0), K = L => L.map(q => [r(), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]), n = 3 + Math.floor(r() * 3); return K([...K(BSOR.filter(q => !q[1])).slice(0, n), ...K(BSOR.filter(q => q[1])).slice(0, AKN - n)]); }

class Bilgi {
  constructor(e, canli) {
    this.k = 'bilgi'; this.ac = Date.now(); this.canli = canli; this.e = e; this.t0 = canli ? ebas(e) : Date.now() / 1000; this.bas = canli ? 20 : 7; this.per = canli ? 24 : 16; this.cev = canli ? 15 : 10; this.S = bsec(canli ? hashStr('bilgi' + e) : rnd() * 4e9); this.i = -1; this.n = this.kat = 0; this.se = null; this.kl = 0; this.r = 4;
    /* şehrin açık meydanı; oyuncu dışa bakar, taş karşısında, halkalar iki yanında */ const m = this.m = { x: -21, z: -52 }, a = this.a = Math.atan2(m.x, m.z), fx = Math.sin(a), fz = Math.cos(a), C = G.cam; this.C = [{ x: m.x - fz * 4.5, z: m.z + fx * 4.5, c: '#ff6a5a', ad: _t('f5gk65e', 'YANLIŞ') }, { x: m.x + fz * 4.5, z: m.z - fx * 4.5, c: '#4ae0c8', ad: _t('oqwqrs1', 'DOĞRU') }]; this.kam = [C.dist, C.pitch]; C.dist = Rn.h > Rn.w ? 13 : 10; C.pitch = .4; this.g = new THREE.Group(); G.scene.add(this.g);
    if (!Bilgi.h) { Bilgi.h = new THREE.RingGeometry(.93, 1, 72).rotateX(-PI / 2); Bilgi.d = new THREE.CircleGeometry(.93, 60).rotateX(-PI / 2); }
    const tx = m.x + fx * 8, tz = m.z + fz * 8, y = walkH(tx, tz), t = this.tas = Yapi.al(this.g, 'bilgi_tasi', 5.2, { isi: 1.4 }); t.position.set(tx, y - .1, tz); t.rotation.y = a + PI;
    this.H = this.C.map(c => { const o = new THREE.Group(), h = walkH(c.x, c.z) + .14, mk = a => new THREE.MeshBasicMaterial({ color: new THREE.Color(c.c).multiplyScalar(1.6), transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }), R = new THREE.Mesh(Bilgi.h, mk(.95)), D = new THREE.Mesh(Bilgi.d, mk(.16)); R.scale.setScalar(this.r); D.scale.setScalar(this.r); R.renderOrder = D.renderOrder = 4; o.add(R, D); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.yazi(c.ad, c.c), transparent: true, depthWrite: false, fog: false })); sp.scale.set(4.4, 1.1, 1); sp.position.y = 1.8; o.add(sp); o.position.set(c.x, h, c.z); this.g.add(o); return { o, R, D, sp }; });
    UI.tp(m.x - fx * 8, m.z - fz * 8); setTimeout(() => { if (Etk.on !== this) return; const p = G.pl; if (p.ride) p.setRide(0); p.ry = a; G.cam.yaw = a; G.cam.snap = 1; }, 520); this.kutu(_t('lxpb3ab', 'Bilgi Taşı uyandı'), _t('ux09gxu', 'Cümle doğruysa soldaki, yanlışsa sağdaki halkaya geç. Aşağıdaki düğmeler de seni götürür.'), 0);
  }
  yazi(s, c) { return canvasTex(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '700 84px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 14; x.strokeStyle = 'rgba(30,6,12,.85)'; x.strokeText(s, w / 2, h / 2); x.fillStyle = c; x.fillText(s, w / 2, h / 2); }); }
  kutu(b, s, d) { const e = $('#bil'); e.hidden = false; $('p', e).textContent = b; $('small', e).textContent = s || ''; e.classList.toggle('yanit', !!d); $('#hud').classList.add('bilh'); this.sec(this.se); }
  sec(v) { for (const b of $$('#bil button')) b.setAttribute('aria-pressed', String(v !== null && +b.dataset.v === v)); }
  /** hangi halkadayım */
  hal() { const P = G.pl.pos; for (const i of [0, 1]) if (dist2(P.x, P.z, this.C[i].x, this.C[i].z) < this.r) return i; return null; }
  git(v) { if (this.kl || !G.pl.alive) return; if (Rn.black_ || Kapi.on || Date.now() - this.ac < 700) { clearTimeout(this.gz); this.gz = setTimeout(() => { if (Etk.on === this) this.git(v); }, 250); return; } const c = this.C[v], a = rnd() * TAU, r = rnd() * 2; UI.auto(0); if (G.pl.ride) G.pl.setRide(0); G.way = { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r, yl: 1, bil: 1 }; Snd.fx('ui'); }
  adim(dt) {
    const T = Date.now() / 1000 - this.t0 - this.bas, P = G.pl.pos; this.H.forEach((h, i) => { const s = this.se === i && !this.kl, w = this.kl && this.i >= 0, d = w && this.S[this.i][1] === i; h.D.material.opacity = damp(h.D.material.opacity, w ? d ? .5 : .05 : s ? .34 : .16, 6, dt); h.R.material.opacity = damp(h.R.material.opacity, w && !d ? .25 : .95, 6, dt); h.sp.position.y = 1.8 + Math.sin(G.now * 2 + i) * .12; h.R.rotation.y += dt * .3; });
    if (!Rn.black_ && ![...Input.pts.values()].some(o => !o.joy)) { G.cam.yaw = angDamp(G.cam.yaw, this.a, 2, dt); G.cam.yv = 0; }
    if (dist2(P.x, P.z, this.m.x, this.m.z) > 70 && !Rn.black_ && (this.uz = (this.uz || 0) + dt) > 4) { UI.toast(_t('eexqeiq', 'Taştan uzaklaştın')); return this.son(); }
    if (T < 0) { Etk.yaz(_t('rihnj8x', 'Bilgi Taşı'), _t('3bpiyrg', 'Başlamasına {0} saniye', Math.ceil(-T)), -T / this.bas); this.se = this.hal(); this.sec(this.se); return; } const i = Math.floor(T / this.per), u = T - i * this.per; if (i >= AKN) return this.son();
    if (i !== this.i) { this.i = i; this.kl = 0; this.sn = 9; this.kutu(this.S[i][0], ''); Snd.fx('quest', .7); const t = this.tas.position; Fx.ring(V3(t.x, t.y + .2, t.z), 5, '#8fd8ff', .8); Fx.burst(V3(t.x, t.y + 3, t.z + .5), 22, '#8fd8ff', { v: 4 }); }
    if (u < this.cev) { const h = this.hal(), k = Math.ceil(this.cev - u); if (h !== this.se) { this.se = h; this.sec(h); } if (k < 4 && k !== this.sn) { this.sn = k; Snd.fx('ui', 1.2); } Etk.yaz(_t('svu4ynu', 'Soru {0} / {1}', i + 1, AKN), _t('mvvrr6r', '{0} doğru · {1} saniye', this.n, k), 1 - u / this.cev); return; }
    if (!this.kl) this.kilit(); Etk.yaz(_t('svu4ynu', 'Soru {0} / {1}', i + 1, AKN), _t('cbqhxrt', '{0} doğru · sıradaki {1} sn', this.n, Math.ceil(this.per - u)), 1 - (u - this.cev) / (this.per - this.cev));
  }
  kilit() {
    this.kl = 1; const [, d, s] = this.S[this.i], o = this.se === d, c = this.C[d], y = walkH(c.x, c.z); if (this.se !== null) this.kat++; let b = 0; for (const q of G.others.values()) if (dist2(q.pos.x, q.pos.z, c.x, c.z) < this.r + .6) b++; if (o) { this.n++; if (this.canli) Aks.d.dog++; }
    this.kutu((d ? `${_t('cc77ide', 'Doğru.')} ` : `${_t('gtqr1id', 'Yanlış.')} `) + s, (this.se === null ? _t('gg5a618', 'Halkaya yetişemedin') : o ? _t('zu7kb63', 'Bildin') : _t('nja2cq2', 'Bu kez olmadı')) + (b ? ` ${_t('eii1hlj', '· {0} oyuncu daha bildi', b)}` : ''), 1); $('#bil').classList.toggle('iyi', o); Fx.pillar(V3(c.x, y, c.z), this.r * .7, 12, c.c, 1.2); Fx.ring(V3(c.x, y + .1, c.z), this.r + 2, c.c, .7); Snd.fx(o ? 'rare' : 'hurt', o ? .8 : .4); if (o) Fx.float(V3(G.pl.pos.x, G.pl.pos.y + 2.4, G.pl.pos.z), _t('sh7qc0k', 'Doğru'), '#8ff0d8', 1.1); if (this.canli) Net.set({ bt: [this.e, this.n] });
  }
  hedef() { return this.se === null && !this.kl && this.i >= 0 ? null : null; }
  son() {
    const n = this.n, d = Aks.d; if (this.kat < (this.canli ? 2 : 1)) { UI.toast(_t('45t991l', 'Bilgi Taşı sustu')); return false; } let en = null; if (this.canli) { d.enb = Math.max(d.enb, n); for (const p of Net.peers.values()) { const q = p.d.bt, o = G.others.get(p.id); if (o && Array.isArray(q) && q[0] === this.e) { const v = num(q[1], 0, AKN, 0) | 0; if (v > (en?.v ?? n)) en = { v, ad: o.name }; } } }
    UI.banner(_t('iwc60g6', '{0} / {1} doğru', n, AKN), en ? _t('jog1sb6', 'Bugünün bilgesi {0}, {1} doğru', en.ad, en.v) : n === AKN ? _t('9eok4ww', 'Taş sana boyun eğdi') : n > 6 ? _t('rkkolb3', 'Bilge sayılırsın') : _t('w2644uo', 'Dede Korkut’u bir daha dinle')); Snd.fx('win'); if (this.canli) Aks.odul('bilgi', n / AKN); else Etk.odul('bilgi', Math.ceil(n * .8), n * .4, n * .12, 0); return false;
  }
  bitir() { clearTimeout(this.gz); $('#bil').hidden = true; [G.cam.dist, G.cam.pitch] = this.kam; $('#hud').classList.remove('bilh'); if (G.way?.bil) G.way = null; if (this.canli) Net.set({ bt: null }); this.g.removeFromParent(); for (const h of this.H) { h.R.material.dispose(); h.D.material.dispose(); h.sp.material.map.dispose(); h.sp.material.dispose(); } }
}

/* ---------- Ulu Boss ---------- */
/** o saat başı bosslarının uğramadığı meydan ve o günün bossu; herkes aynısını bulur */
const uluYer = e => { const h = Math.floor(ebas(e) / BP), k = [Saat.k(h), Saat.k(h + 1)]; return ARENAS.find(a => !k.includes(a.k)) || ARENAS[0]; }, YERK = { k: 'yerkagan', m: 'yerkagan', ad: _t('a8regae', 'Yer Kağanı'), nin: _t('sq4ro7i', 'Yer Kağanı’nın'), un: _t('q0c5xs3', 'Dağ boyunda, taç takmış toprak'), sc: 2.3, c: '#7aff8a', sira: ['vur', 'dalga', 'yagmur', 'vur', 'halka'], fis: 1, ip: _t('vzpubd5', 'Yere vurunca dalga yürür. Dalga geçince içeri gir.') },
  /** gün aşırı Yer Kağanı, öteki günler Kızıl Ada'nın ulularından biri */
  uluKim = e => { const g = Math.floor((ebas(e) + 10800) / 86400); return g % 2 ? ADAB[3 + (g >> 1) % 5] : YERK; };
class UluBoss extends Boss {
  constructor(e, A, q) { const sc = q.sc * 1.22; super(q.k, e, 0, { B: Object.assign({ bi: 5 }, q, { ad: _t('t2qgtw5', 'Ulu {0}', q.ad), sc, r: bossR(q.m) * sc * 1.05 }), A: { x: A.x, z: A.z, r: A.r } }); this.ulu = 1; this.mlv = G.S.lvl; if (q.t) this.b.u.uTint.value.set(q.t[0]); }
  soloHp() { if (this.sh) return this.sh; const l = icL(G.S.sv || 1); return this.sh = Math.sqrt(bosDps(l) * clamp(G.pl.atk, nakG(l) * .5, nakG(l) * 30) * vurK(l)) * 200; }
  paylar() { const H = this.hf ||= new Map(); for (const p of Net.peers.values()) { const q = p.d.ub; if (Array.isArray(q) && q[0] === this.ep) H.set(p.id, Math.max(H.get(p.id) || 0, num(q[1], 0, 1.5, 0))); } return H; }
  bildir() { this.kir = 1; }
  dustu() { this.bitti = 1; }
}
class Ulu {
  constructor(e, canli) {
    this.k = 'ulu'; this.canli = canli; this.e = e; const A = this.A = uluYer(e), q = this.q = uluKim(e); this.t0 = canli ? ebas(e) : Date.now() / 1000; this.sure = canli ? ESUR + 180 : 300; this.bt = 0; this.ML = []; Mdl.load(mMod(q.m)); for (const m of q.yav || []) Mdl.load(mMod(m)); UI.tp(A.x + 15, A.z + 15); this.bek = 1.2;
  }
  adim(dt) {
    const P = G.pl.pos, A = this.A, kal = this.sure - (Date.now() / 1000 - this.t0); if (Rn.black_) return; if ((this.bek -= dt) > 0) return; let b = this.b; if (!b) { b = this.b = new UluBoss(this.canli ? this.e : -1 - (rnd() * 1e6 | 0), A, this.q); this.ML = [b]; UI.banner(b.name, _t('oa6e3pz', 'Herkes aynı cana vuruyor'), 'boss'); Snd.fx('roar'); Fx.pillar(b.pos, 5, 30, b.col, 1.8); }
    const v = b.update(dt); if (!v) { b.yok = 1; return this.son(1); } if (!b.alive) { Etk.yaz(b.name, _t('gotmwi6', 'Devrildi'), 0); return; } if ((this.bt -= dt) <= 0) { this.bt = .4; if (b.kir && this.canli) { b.kir = 0; Net.set({ ub: [this.e, +b.mineF.toFixed(4)] }); } }
    if (kal <= 0) { UI.banner(_t('hlkcdun', '{0} göğe çekildi', b.name), _t('nqu1ldj', 'Canının %{0} kadarı gitti', Math.round((1 - b.fr) * 100))); return this.son(0); } if (dist2(P.x, P.z, A.x, A.z) > 130 && G.pl.alive && (this.uz = (this.uz || 0) + dt) > 5) { UI.toast(_t('9c595z5', 'Ulu bosstan uzaklaştın')); return this.son(0); }
    const n = b.kisi(); Etk.yaz(b.name, _t('ir2yhk3', '{0}Payın %{1} · {2}', n > 1 ? `${_t('yzbdyy2', '{0} yolcu vuruyor ·', n)} ` : '', Math.round(Math.min(1, b.mineF) * 100), esur(kal)), b.fr);
  }
  hedef() { return this.b?.alive ? this.b.pos : this.A; }
  son(old) {
    const b = this.b; if (!b) return false; const f = Math.min(1, b.mineF); if (f < .03) { if (old) UI.toast(_t('s97g27i', 'Ödül için en az %3 hasar gerekir')); return false; } const o = old ? .7 + .3 * Math.min(1, f * 2.2) : .45 * (1 - b.fr); if (old) { UI.banner(_t('w3c9yww', '{0} devrildi', b.name), b.kisi() > 1 ? _t('twdzt4p', '{0} yolcu birlikte yendiniz', b.kisi()) : _t('gk0moy8', 'Tek başına devirdin')); Muz.zafer(); }
    if (this.canli) { if (old) { G.S.stat.ulu = (G.S.stat.ulu | 0) + 1; Bugun.say('boss'); } Aks.odul('ulu', o); } else Etk.odul('ulu', Math.round(9 * o), 5 * o, 1.4 * o, 0); return false;
  }
  bitir() { const b = this.b; if (this.canli) Net.set({ ub: null }); if (b && !b.yok) { b.alive = false; b.b.dispose(); } if (b) for (const m of G.mobs) if (!m.slot && m.alive && m.hostile && dist2(m.pos.x, m.pos.z, this.A.x, this.A.z) < 60) m.die(0, 1); }
}

/* ---------- Oba Ocağı ---------- */
/* Dalgalar etkinliğin numarasından üretilir. Herkes yaratıklara verdiği hasarın payını duyurur; can paylardan hesaplanır. */
class AtesMob extends Mob {
  constructor(o, E, j) { super(o); this.E = E; this.j = j; this.pay = 0; this.foe = E; }
  hurt(d, o = {}) { if (!this.alive) return; const h = this.hp; this.hp = 1e12; super.hurt(d, o); this.hp = h; this.foe = this.E; this.pay += d / (this.max * this.E.kisiK()); this.oran(); }
  oran() { if (!this.alive) return; const f = 1 - this.pay - this.E.payi(this.j); this.hp = Math.max(0, f) * this.max; if (f <= 0) { this.dmgBy = performance.now(); this.die(1); } }
  update(dt) { if (this.alive) { this.oran(); if (this.st === 'idle' || this.st === 'back') { this.st = 'chase'; this.foe = this.E; } } return super.update(dt); }
}
class ObaAtes extends Ocak {
  constructor(e, canli) { super(e, canli); this.k = 'ates'; this.e = canli ? e : -1 - (rnd() * 1e6 | 0); this.en = canli ? AKN : 6; this.bw = 6; this.t0 = canli ? ebas(e) : Date.now() / 1000; this.sure = canli ? ESUR + 150 : 330; this.hf = {}; this.bt = 0; this.g.scale.setScalar(1.35); }
  esler() { if (this.eT === G.now && this.eL) return this.eL; this.eT = G.now; const L = []; if (this.canli) for (const p of Net.peers.values()) { const q = p.d.oo; if (Array.isArray(q) && q[0] === this.e) L.push([p.id, q]); } return this.eL = L; }
  kisiK() { return 1 + Math.min(9, this.esler().length) * .7; }
  payi(j) { if (this.hfA !== this.dal) { this.hfA = this.dal; this.hf = {}; } for (const [id, q] of this.esler()) { if (q[1] > this.dal) return 9; if (q[1] === this.dal && Array.isArray(q[3])) for (const e of q[3]) if (Array.isArray(e) && e[0] === j) { const k = id + '|' + j; this.hf[k] = Math.max(this.hf[k] || 0, num(e[1], 0, 2, 0)); } } let f = 0; for (const k in this.hf) if (k.endsWith('|' + j)) f += this.hf[k]; return f; }
  duyur() { if (!this.canli) return; const o = [this.e, this.dal, +this.hp.toFixed(3), this.HL ? this.HL.map(m => [m.j, m.alive ? +m.pay.toFixed(3) : 2]).filter(q => q[1] > 0).slice(0, 14) : []], s = JSON.stringify(o); if (s !== this.ds) { this.ds = s; Net.set({ oo: o }); } }
  adim(dt) {
    this.alev(dt); const P = G.pl.pos, E = this.esler(), kal = this.sure - (Date.now() / 1000 - this.t0), n = E.length; if ((this.bt -= dt) <= 0) { this.bt = .3; this.duyur(); } if (n > (this.es | 0)) UI.toast(_t('c8nb73n', 'Ocakta {0} yolcu var', n + 1), 'good'); this.es = n; if (n) this.enk = Math.max(this.enk | 0, n);
    let y = 0; for (const [, q] of E) { y = Math.max(y, num(q[1], 0, this.en, 0) | 0); const h = num(q[2], 0, 1, 1); if (q[1] >= this.dal && h < this.hp - .04) this.hp -= dt * .15; }
    for (let i = this.ML.length - 1; i >= 0; i--) { const m = this.ML[i]; if (m.alive) m.oran(); if (!m.alive || !G.mobs.includes(m)) { this.ML.splice(i, 1); continue; } if (dist2(m.pos.x, m.pos.z, this.pos.x, this.pos.z) < m.r + 3.6) this.hp -= dt * .0055 * (m.el ? 3 : 1); }
    if (this.hp <= 0) { this.alive = false; UI.banner(_t('wcl2asi', 'Ocak söndü'), this.dal > 1 ? _t('lzaqg5e', '{0} dalgayı durdurdunuz', this.dal - 1) : _t('lctwah6', 'Bir dahaki sefere')); Snd.fx('die'); return this.son(this.dal - 1, 0); } if (kal <= 0) { UI.banner(_t('5yd2bfx', 'Süre doldu'), _t('6pctzr3', 'Ateş hâlâ yanıyor')); return this.son(this.ML.length ? this.dal - 1 : this.dal, 0); }
    if (dist2(P.x, P.z, this.pos.x, this.pos.z) > 95 && this.t > 3 && G.pl.alive && !Rn.black_ && (this.uz = (this.uz || 0) + dt) > 6) { UI.toast(_t('yy612la', 'Ocaktan uzaklaştın')); return this.son(this.dal - 1, 0); }
    if (y > this.dal && !this.ML.length) { this.dal = y - 1; this.salla(); } else if (!this.ML.length) { if (this.dal >= this.en) { UI.banner(_t('vbmqcze', 'Ateş sönmedi'), _t('gmb1xf3', 'On dalganın onu da durdu')); Muz.zafer(); return this.son(this.en, 1); } this.bw -= dt; if (this.bw <= 0) this.salla(); }
    Etk.yaz(this.dal ? _t('a1jf27w', '{0}. dalga / {1}', this.dal, this.en) : _t('k4m1yg0', 'Hazırlan'), (this.ML.length ? _t('1lme8do', '{0} düşman', this.ML.length) : _t('5h9bt4d', 'Sıradaki dalga geliyor')) + (n ? ` ${_t('t07qo2u', '· {0} yolcu', n + 1)}` : '') + ' · ' + esur(kal), this.hp);
  }
  salla() {
    if (this.dal) this.hp = Math.min(1, this.hp + .05); this.dal++; this.bw = 2.6; const d = this.dal, r = mulberry(hashStr('oc' + this.e + ':' + d)), n = 3 + Math.ceil(d * .5), K = MOBS_BY[this.bi], lv = clamp(G.S.lvl - 1 + Math.floor(d / 4), 1, LVEN), a0 = r() * TAU, ulu = d === this.en || d === Math.ceil(this.en / 2); this.HL = [];
    const koy = (o, a, R, j) => { const x = this.pos.x + Math.cos(a) * R, z = this.pos.z + Math.sin(a) * R, m = new AtesMob(Object.assign({ lv, x, z, hostile: 1 }, o), this, j); G.mobs.push(m); this.ML.push(m); this.HL.push(m); Fx.pillar(V3(x, walkH(x, z), z), .8, 5, '#ff6a2a', .7); };
    for (let i = 0; i < n; i++) koy({ k: K[Math.min(2, Math.floor(r() * (1 + d * .35)))] }, a0 + (i % 3) * TAU / 3 + (r() - .5) * .7, 24 + r() * 6, i); if (ulu) koy({ k: K[2], sc: 1.7, el: 'ocak', ad: d === this.en ? _t('l3mbcco', 'Yağmacı Hanı') : _t('42lwvur', 'Yağmacı Başı') }, a0 + 1, 28, 20);
    UI.banner(d === this.en ? _t('sa8sa2y', 'Son dalga') : _t('97fdkuo', '{0}. dalga', d), ulu ? _t('jiibcoa', 'Başlarında bir ulu var') : '', 'rg'); Snd.fx('roar', .4); this.bt = 0;
  }
  son(n, tam) { n = clamp(n, 0, this.en); const ob = Oba.cev().some(o => dist2(o.pos.x, o.pos.z, this.pos.x, this.pos.z) < 100); if (n > 0) { if (this.canli) { if (tam) G.S.stat.ates = (G.S.stat.ates | 0) + 1; Aks.odul('ates', n / this.en, ob ? 1.2 : 1); Oba.puanla(n * 6); if (ob) setTimeout(() => UI.toast(_t('hgesw7q', 'Obadaşınla korudun, tamga %20 fazla'), 'good'), 900); } else Etk.odul('ates', Math.round(9 * n / this.en), n * .8, n * .25, 0); } return false; }
  bitir() { super.bitir(); if (this.canli) Net.set({ oo: null }); }
}

/* ---------- oyuna bağlantılar ---------- */
{
  const tu = Etk.tur; Etk.tur = e => e < 4e6 && Aks.tur(e) || tu(e);
  const f = G.foes; G.foes = function () { const a = f.call(this), b = Etk.on?.k === 'ulu' ? Etk.on.b : null; if (b?.alive) a.push(b); return a; };
  const bs = G.bos; G.bos = function (r = 60) { const b = Etk.on?.k === 'ulu' ? Etk.on.b : null; return b?.alive && b.pos.distanceTo(this.pl.pos) < Math.max(r, 60) ? b : bs.call(this, r); };
  /* ulu bossta ve ocakta düşen, meydanın kıyısında kalkar */
  const rv = G.revive; G.revive = function () { const o = Etk.on, v = o && (o.k === 'ulu' || o.k === 'ates') && !Arena.on && !Zindan.on, r = rv.call(this); if (v && Etk.on === o) { const c = o.k === 'ulu' ? o.A : o.pos, p = this.pl, a = Math.atan2(p.pos.z - c.z, p.pos.x - c.x), R = o.k === 'ulu' ? 24 : 9, x = c.x + Math.cos(a) * R, z = c.z + Math.sin(a) * R; p.pos.set(x, walkH(x, z), z); G.cam.snap = 1; } return r; };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Aks.adim(dt); return r; };
  const gs = G.start; G.start = function (S) { const r = gs.call(this, S); setTimeout(() => { if (G.started && !Cine.on) UI.chat('', Aks.canlilik(), 'sys'); }, 11000); return r; };
  const E = PAN.etkin, eb = E.body; E.body = function (U_) { const h = eb.call(this, U_); return U_.tab === 'takvim' ? h.replace('<!--sra-->', () => Aks.cizelge()) : h; };
  const bl = Bugun.liste; Bugun.liste = function () { const L = bl.call(this), a = Aks.sonraki(), n = Sen.acik() && a?.k === 'sandik'; if (a) L.splice(1, 0, { ic: ETUR[a.k].ic, ad: _t('qp3oxb9', 'Akşam buluşmasına katıl'), s: ETUR[a.k].ad + (a.canli ? ` ${_t('vogynar', 'sürüyor, {0} kaldı', esur(a.kal))}` : _t('ke6dw8s', ', {0} sonra', aksur(a.kal))), p: 10, v: !Aks.hak() || (n && Sen.gece()), b: a.canli ? _t('lnvhuog', 'Katıl') : _t('l4zglm3', 'Bak'), a: a.canli ? 'etkat' : 'tkac', x: a.canli ? a.k : 'etkin:takvim', ac: a.canli }); return L; };
  const bp = Bugun.sayfa; Bugun.sayfa = function () { return Aks.kart() + bp.call(this); };
  const en = UI.enter; UI.enter = function () { const r = en.call(this), b = $('#bil'); if (b && !b._k) { b._k = 1; for (const q of $$('button', b)) { q.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); Etk.on?.git?.(+q.dataset.v); }); q.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') Etk.on?.git?.(+q.dataset.v); }); } } return r; };
}
UNV.push({ k: 'bilge', g: 'etkin', r: 2, ad: _t('9tni0ha', 'Bilge'), s: _t('rrwv4j2', 'Bilgi Taşı’nda 60 soruyu doğru bil'), n: 60, h: S => S.aks?.dog || 0, o: { rh: 6, atk: 2 } }, { k: 'aksam', g: 'etkin', r: 3, ad: _t('qbuxwj0', 'Akşam Yıldızı'), s: _t('0mo79s9', '15 akşam buluşmasına katıl'), n: 15, h: S => S.aks?.top || 0, o: { hp: 5, atk: 3 } }, { k: 'uluav', g: 'savas', r: 4, ad: _t('hkf4280', 'Ulu Avcısı'), s: _t('udm15yf', '10 Ulu Boss devir'), n: 10, h: S => S.stat?.ulu || 0, o: { atk: 7, crit: 1 } });
/* akşam buluşmaları da kanat teleği verir (telek sayacı ganimet.js'te) */
for (const k in KANK) for (const e of KANK[k].e || []) if (['bilgi', 'sandik', 'ulu', 'ates'].includes(e)) ETUR[e].o += ' · ' + yuz(KANK[k].o) + ' ' + susOf('kanat', k).ad;
