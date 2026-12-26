'use strict';
/* ==================== OYUN VERİLERİ ==================== */
/** sınıfın ikinci silahı */
const IKT = { alp: 'mizrak', yayci: 'arbalet', kam: 'davul', boru: 'balta' };
const CLS = {
  alp: { ad: _t('rhyuobq', 'Alp'), soz: _t('j3cro7w', 'Kılıçla konuşan bozkır eri'), hp: 1.25, atk: 1, def: 1.25, spd: 1, rng: 2.9, kit: 1.36, cd: .56, stat: _t('sv5swkg', 'Dayanıklı · Yakın'), dye: 0, sk: [
    { ad: _t('prdl9b5', 'Yarma'), ic: 'dash', cd: 5, mp: 14, k: 2.9, r: 3.2, d: _t('sb2bu1q', 'Hedefe atılıp önündeki herkesi biçer.') }, { ad: _t('p01451z', 'Kasırga'), ic: 'spin', cd: 8, mp: 22, k: 4.1, r: 5, d: _t('dsmx98t', 'Dönen kılıç çevresindekileri doğrar.') },
    { ad: _t('74jtgde', 'Gök Kalkanı'), ic: 'shield', cd: 16, mp: 20, k: 0, r: 0, d: _t('4axjpdz', '6 sn hasarın %60’ını keser, canı yeniler.') }, { ad: _t('s0d5iwy', 'Akın'), ic: 'horse', cd: 32, mp: 45, k: 9, r: 7, ult: 1, d: _t('97oxnvt', 'Ata ruhlarının atlıları düşmanın üstünden geçer.') }] },
  yayci: { ad: _t('fggw6hc', 'Yaycı'), soz: _t('heythor', 'Rüzgârı okuyan avcı'), hp: .95, atk: 1.12, def: .85, spd: 1.06, rng: 13, kit: 1.44, cd: .6, stat: _t('jmft7jv', 'Çevik · Uzak'), dye: 5, sk: [
    { ad: _t('pjow63o', 'Üç Ok'), ic: 'arrows', cd: 4.5, mp: 12, k: 2.5, r: 14, d: _t('j272bvx', 'Yelpaze gibi açılan üç ok.') }, { ad: _t('5natvur', 'Ok Yağmuru'), ic: 'rain', cd: 9, mp: 24, k: 3.6, r: 5.5, d: _t('uih4nir', 'Hedefin üstüne ok bulutu iner.') },
    { ad: _t('1i01ju3', 'Geri Sekme'), ic: 'leap', cd: 9, mp: 12, k: 1.6, r: 5, d: _t('f5h1dbv', 'Geriye sıçrar, bıraktığı tuzak yavaşlatır.') }, { ad: _t('8k4a9tl', 'Simurg Oku'), ic: 'bird', cd: 30, mp: 45, k: 9, r: 30, ult: 1, d: _t('hoxs0vi', 'Ok, alevden bir Simurg’a dönüşüp her şeyi deler.') }] },
  kam: { ad: _t('86sno7k', 'Kam'), soz: _t('vdd7csg', 'Davuluyla ruhları çağıran'), hp: .9, atk: 1.22, def: .8, spd: 1, rng: 12, kit: 1.44, cd: .78, stat: _t('xa25daf', 'Büyü · Şifa'), dye: 3, sk: [
    { ad: _t('50hje98', 'Yıldırım'), ic: 'bolt', cd: 4.5, mp: 16, k: 2.6, r: 12, d: _t('ws6nzzp', 'Düşmandan düşmana seken gök ateşi.') }, { ad: _t('ayprguo', 'Davul Dalgası'), ic: 'drum', cd: 9, mp: 26, k: 2.6, r: 7, d: _t('2kntdk3', 'Ses dalgası düşmanı savurur, dostu iyileştirir.') },
    { ad: _t('jc3pf99', 'Ata Ruhu'), ic: 'ghost', cd: 18, mp: 28, k: 0, r: 0, d: _t('lg3i50j', '12 sn boyunca senin için savaşan iki ruh çağırır.') }, { ad: _t('z8iq9fp', 'Gök Çağrısı'), ic: 'meteor', cd: 34, mp: 55, k: 10, r: 8, ult: 1, d: _t('vony5kj', 'Çatlaktan bir göktaşı koparıp düşürür.') }] },
  boru: { ad: _t('965pjg1', 'Börü'), soz: _t('2p6w7kn', 'Yarı insan, yarı bozkurt'), hp: 1.05, atk: 1.08, def: .95, spd: 1.14, rng: 2.5, kit: .77, cd: .4, stat: _t('lru2ej4', 'Seri · Vahşi'), dye: 1, sk: [
    { ad: _t('71eh5ht', 'Atılış'), ic: 'pounce', cd: 3.5, mp: 10, k: 1.6, r: 3, d: _t('8evovy1', 'Hedefin içinden geçip arkasında belirir.') }, { ad: _t('za788ws', 'Kama Fırtınası'), ic: 'claw', cd: 7, mp: 20, k: 2.8, r: 3.6, d: _t('phs16ze', 'Göz açıp kapayana dek yedi darbe.') },
    { ad: _t('7zhkxtn', 'Uluma'), ic: 'howl', cd: 18, mp: 24, k: 0, r: 0, d: _t('0is3auu', 'İki kurt çağırır; 8 sn hızlanır, vurdukça iyileşirsin.') }, { ad: _t('aw7xy8k', 'Bozkurt'), ic: 'wolf', cd: 36, mp: 45, k: 5, r: 6, ult: 1, d: _t('bu2ovfj', '12 sn dev bir bozkurda dönüşürsün.') }] }
};
const RAR = [{ ad: _t('e2oe3dt', 'Sıradan'), c: '#d9d2c4' }, { ad: _t('8fa3run', 'Nadir'), c: '#4fc3b8' }, { ad: _t('587wq0g', 'Destansı'), c: '#d28bff' }, { ad: _t('3kdxq2y', 'Efsanevi'), c: '#ffb23e' }, { ad: _t('7a0rjk7', 'Göksel'), c: '#7db0ff' }, { ad: _t('nnos4dq', 'Kızıl'), c: '#ff3b30' }];
const SLOT = { silah: _t('92tlarg', 'Silah'), baslik: _t('hjsj755', 'Başlık'), zirh: _t('tyrvyuu', 'Zırh'), cizme: _t('6il3b2b', 'Çizme'), tilsim: _t('zrydupw', 'Takı') };
const INAME = {
  silah: { alp: [_t('nlgenun', 'Kılıç'), _t('b5lbde7', 'Pala'), _t('ck2jogi', 'Eğri Kılıç'), _t('gcsfx2b', 'Gaddare')], yayci: [_t('ulnfmha', 'Yay'), _t('msuljar', 'Boynuz Yay'), _t('wq0cmjo', 'Av Yayı'), _t('sseete9', 'Kiriş')], kam: [_t('cf6lgng', 'Asa'), _t('em597rp', 'Ruh Asası'), _t('y033sqg', 'Tokmak'), _t('7nbozd1', 'Değnek')], boru: [_t('hw7jy9e', 'Yatağan'), _t('43veydk', 'Kurt Dişi'), _t('l7gyarg', 'Hançer'), _t('2teb351', 'Kama')] },
  baslik: { alp: [_t('tbg3oy2', 'Tolga'), _t('utf6pnh', 'Miğfer'), _t('v1dl3tz', 'Zincir Börk'), _t('1zypz6l', 'Tuğlu Tolga')], yayci: [_t('1m65xhr', 'Kalpak'), _t('jnvo3wj', 'Avcı Börkü'), _t('68hw6ko', 'Tüylü Başlık'), _t('ta4vois', 'Kürklü Börk')], kam: [_t('y3vvt3d', 'Boynuzlu Başlık'), _t('5b0j9gx', 'Kam Börkü'), _t('fqn5fs1', 'Taç'), _t('cxl6kjw', 'Tüy Taç')], boru: [_t('kucz7yh', 'Post Başlık'), _t('8bx3s38', 'Kurt Maskesi'), _t('alianlb', 'Diş Taç'), _t('t9xs85w', 'Kemik Miğfer')] },
  zirh: { alp: [_t('1orowsa', 'Cebe'), _t('zyvxlqj', 'Pul Zırh'), _t('qzs497h', 'Göğüslük'), _t('6ecl4ew', 'Er Zırhı')], yayci: [_t('e9395sx', 'Yelek'), _t('kmj1ovo', 'Deri Cebe'), _t('y2jnetc', 'Avcı Kaftanı'), _t('jg3b2gs', 'Sadaklı Yelek')], kam: [_t('p21zc6g', 'Kaftan'), _t('5rripmt', 'Cübbe'), _t('40zokcq', 'Ruh Kaftanı'), _t('ubz9r3b', 'Boncuklu Kaftan')], boru: [_t('jxq5qme', 'Post Zırh'), _t('awa7b7j', 'Kürk Yelek'), _t('yuk4g3w', 'Kemik Göğüslük'), _t('r9h4iju', 'Kurt Postu')] },
  cizme: { alp: [_t('sc5hm4w', 'Demir Çizme'), _t('jzhtck2', 'Dizlik'), _t('2lq21pt', 'Baldırlık'), _t('sanc62q', 'Süvari Çizmesi')], yayci: [_t('jhrz06k', 'Edik'), _t('en491pl', 'Çarık'), _t('0brbf2h', 'Yumuşak Edik'), _t('7iajmri', 'Av Çizmesi')], kam: [_t('3uf49oj', 'Keçe Çizme'), _t('vx3i0e0', 'Mest'), _t('xtd0933', 'Ruh Çarığı'), _t('ar772ak', 'Keçe Edik')], boru: [_t('602jkna', 'Pençe Çizme'), _t('ulttxbt', 'Post Çarık'), _t('4sapaay', 'Kürklü Edik'), _t('s7pdeg0', 'Sessiz Çarık')] },
  tilsim: [_t('morfw4q', 'Muska'), _t('puvetif', 'Göz Boncuğu'), _t('fdix4bs', 'Kemik Tılsım'), _t('rogdb7r', 'Yüzük')]
};
/** silah, başlık ve zırh sınıfa özeldir; çizme ve takı bütün sınıflara ortaktır */
const OZEL = { silah: 1, baslik: 1, zirh: 1 }, CIZ = Object.values(INAME.cizme).flat();
/** o yere takılabilecek eşya adları; kendi: ortak eşyada da yalnız o sınıfın adları (takım parçaları) */
const iad = (slot, cls, kendi) => slot === 'cizme' && !kendi ? CIZ : INAME[slot][cls] || INAME[slot];
/** çizmenin resmi adından gelir: demir çizme, edik, keçe çizme, pençe çizme */
const cizC = (n, cls) => { let b = cls, u = 0; for (const c in INAME.cizme) for (const a of INAME.cizme[c]) for (const x of [a, IYE[a]]) if (x && x.length > u && (DIL === 'tr' || Dil.sira(DIL) ? String(n || '').endsWith(x) : String(n || '').startsWith(x))) { u = x.length; b = c; } return b; };
/** eşyanın sınıfı; boşsa ortak eşyadır. Eski kayıtlardaki eşya kahramanın kendi sınıfınındır */
const itC = it => OZEL[it.s] || it.ul || it.tk ? it.c || G.S.cls : '', itCy = it => { const c = itC(it); return c ? _t('pvkagvk', 'Yalnız {0}', CLS[c].ad) : _t('6jj9x8n', 'Bütün sınıflar'); };
const IPRE = [[_y(_t('1cju3kr', 'Yıpranmış'), 'on'), _y(_t('dbqq61a', 'Yalın'), 'on'), _y(_t('6fwd90z', 'Çoban işi'), 'on'), _y(_t('wqzar19', 'Eski'), 'on')], [_y(_t('99arqka', 'Bozkır'), 'on'), _y(_t('lb68jpd', 'Yel'), 'on'), _y(_t('13lunkd', 'Turna'), 'on'), _y(_t('23swhnl', 'Çelik'), 'on')], [_y(_t('gqq7den', 'Alaca'), 'on'), _y(_t('qxtad1p', 'Şahin'), 'on'), _y(_t('sd3so6c', 'Ay Işığı'), 'on'), _y(_t('7b6gx2f', 'Alaz'), 'on')], [_y(_t('ttr1vmr', 'Tulpar'), 'on'), _y(_t('69iwcji', 'Oğuz'), 'on'), _y(_t('miw2vap', 'Asena'), 'on'), _y(_t('ix7njtx', 'Ergenekon'), 'on')], [_y(_t('1zpa9cb', 'Ülgen’in'), 'on'), _y(_t('rqq1wp4', 'Dokuz Gök'), 'on'), _y(_t('hwcillb', 'Umay’ın'), 'on'), _y(_t('mcwx1pn', 'Gök Tanrı'), 'on')], [_y(_t('e8rn1jj', 'Kızıl Tan'), 'on'), _y(_t('3kjw64u', 'Al Alaz'), 'on'), _y(_t('ibu420q', 'Kor Yürek'), 'on'), _y(_t('gdtb8y0', 'Od Ana’nın'), 'on')]];

/* ön ad iyelik istiyorsa eşyanın adı ona uyar: Ülgen’in Kılıcı, Bozkır Kılıç */
/*dil-*/ const IYE = { 'Kılıç': 'Kılıcı', 'Pala': 'Palası', 'Eğri Kılıç': 'Eğri Kılıcı', 'Gaddare': 'Gaddaresi', 'Yay': 'Yayı', 'Boynuz Yay': 'Boynuz Yayı', 'Kiriş': 'Kirişi', 'Asa': 'Asası', 'Tokmak': 'Tokmağı', 'Değnek': 'Değneği', 'Yatağan': 'Yatağanı', 'Hançer': 'Hançeri', 'Kama': 'Kaması', 'Börk': 'Börkü', 'Tolga': 'Tolgası', 'Miğfer': 'Miğferi', 'Taç': 'Tacı', 'Kaftan': 'Kaftanı', 'Cebe': 'Cebesi', 'Pul Zırh': 'Pul Zırhı', 'Yelek': 'Yeleği', 'Çizme': 'Çizmesi', 'Çarık': 'Çarığı', 'Dizlik': 'Dizliği', 'Edik': 'Ediği', 'Muska': 'Muskası', 'Kemik Tılsım': 'Kemik Tılsımı', 'Yüzük': 'Yüzüğü', 'Zincir Börk': 'Zincir Börkü', 'Tuğlu Tolga': 'Tuğlu Tolgası', 'Kalpak': 'Kalpağı', 'Tüylü Başlık': 'Tüylü Başlığı', 'Kürklü Börk': 'Kürklü Börkü', 'Boynuzlu Başlık': 'Boynuzlu Başlığı', 'Tüy Taç': 'Tüy Tacı', 'Post Başlık': 'Post Başlığı', 'Diş Taç': 'Diş Tacı', 'Kemik Miğfer': 'Kemik Miğferi', 'Göğüslük': 'Göğüslüğü', 'Deri Cebe': 'Deri Cebesi', 'Sadaklı Yelek': 'Sadaklı Yeleği', 'Cübbe': 'Cübbesi', 'Boncuklu Kaftan': 'Boncuklu Kaftanı', 'Post Zırh': 'Post Zırhı', 'Kürk Yelek': 'Kürk Yeleği', 'Kemik Göğüslük': 'Kemik Göğüslüğü', 'Demir Çizme': 'Demir Çizmesi', 'Baldırlık': 'Baldırlığı', 'Yumuşak Edik': 'Yumuşak Ediği', 'Keçe Çizme': 'Keçe Çizmesi', 'Mest': 'Mesti', 'Keçe Edik': 'Keçe Ediği', 'Pençe Çizme': 'Pençe Çizmesi', 'Post Çarık': 'Post Çarığı', 'Kürklü Edik': 'Kürklü Ediği', 'Sessiz Çarık': 'Sessiz Çarığı', 'Süvari Çizmesi': 'Süvari Çizmesi', 'Göz Boncuğu': 'Göz Boncuğu', 'Er Zırhı': 'Er Zırhı', 'Avcı Kaftanı': 'Avcı Kaftanı', 'Av Yayı': 'Av Yayı', 'Ruh Çarığı': 'Ruh Çarığı', 'Ruh Asası': 'Ruh Asası', 'Kam Börkü': 'Kam Börkü', 'Avcı Börkü': 'Avcı Börkü', 'Av Çizmesi': 'Av Çizmesi', 'Kurt Dişi': 'Kurt Dişi', 'Ruh Kaftanı': 'Ruh Kaftanı', 'Kurt Maskesi': 'Kurt Maskesi', 'Kurt Postu': 'Kurt Postu' }; /*-dil*/
const adlaTr = (on, ad, iy) => on + ' ' + (iy || /’n?[iıuü]n$/.test(on) ? IYE[ad] || ad : ad);
const TIR = DIL === 'de' ? '„' : '«';
/* öteki dillerde ek yoktur; bazılarında ön ad sona gelir: Sable del Viento */
const adla = (on, ad, iy) => DIL === 'tr' ? adlaTr(on, ad, iy) : Dil.sira(DIL) ? on + ' ' + ad : ad + ' ' + (iy ? TIR + on + (DIL === 'de' ? '“' : '»') : on);
/** ad bu ön adla mı kurulmuş; kuruluysa kalan ad */
const adKok = (n, on) => { n = String(n); return DIL === 'tr' ? n.startsWith(on + ' ') ? (k => Object.keys(IYE).find(q => IYE[q] === k) || k)(n.slice(on.length + 1)) : '' : Dil.sira(DIL) ? n.startsWith(on + ' ') ? n.slice(on.length + 1) : '' : n.endsWith(' ' + on) ? n.slice(0, -on.length - 1) : ''; };
/* nadirlik + ad: sıfatın ada göre çekildiği dillerde ad önce gelir (Сабля · Эпический) */
const radAd = (r, ad) => Dil.sira(DIL) ? RAR[r].ad + ' ' + ad : ad + ' · ' + RAR[r].ad;
const radSlot = (r, s) => Dil.sira(DIL) ? RAR[r].ad + ' ' + kuc(SLOT[s]) : SLOT[s] + ' · ' + RAR[r].ad;
const MAHZ = _t('fgbnlst', 'Mahzenin');

/* canavarlar: anahtar aynı zamanda model adıdır; r gövde yarıçapı, sp saçtığı kıvılcım, sr sıklığı, ss iriliği
   uz uzaktan vurur: r menzil, c renk, s boy, sp hız, y yay, b düştüğü yerde alan · ez üç vuruşta bir yere çarpar: r yarıçap, w hazırlık */
const MOB = {
  kurt: { ad: _t('moio4py', 'Kır Kurdu'), lv: 1, bi: 1, hp: 1, atk: 1, spd: 4.6, xp: 1, r: 0.30 },
  domuz: { ad: _t('cykly9q', 'Yaban Domuzu'), lv: 3, bi: 1, hp: 1.35, atk: 1.05, spd: 4, xp: 1.2, r: 0.45 },
  sirtlan: { ad: _t('dbutvgh', 'Gece Sırtlanı'), lv: 4, bi: 1, hp: 1.2, atk: 1.15, spd: 4.9, xp: 1.25, r: 0.32 },
  haydut: { ad: _t('ueanfi1', 'Taş Çakal'), lv: 5, bi: 1, hp: 1.15, atk: 1.2, spd: 5, xp: 1.3, r: 0.26 },
  boga: { ad: _t('p5j9hc1', 'Bozkır Boğası'), lv: 6, bi: 1, hp: 2, atk: 1.2, spd: 4.2, xp: 1.8, r: 0.62, ez: { r: 2.7, w: .95 } },
  cin: { ad: _t('3047tml', 'Orman Cini'), lv: 7, bi: 2, hp: .95, atk: 1.15, spd: 4.8, xp: 1.1, r: 0.26, uz: { r: 7.5, c: '#9be24a', s: .15, sp: 15 } },
  kutuk: { ad: _t('j5jp98x', 'Kütükayak'), lv: 9, bi: 2, hp: 1.7, atk: 1.1, spd: 3, xp: 1.6, r: 0.66, ez: { r: 2.8, w: .95 } },
  vasak: { ad: _t('d3s8173', 'Alaca Vaşak'), lv: 10, bi: 2, hp: 1.05, atk: 1.35, spd: 6, xp: 1.35, r: 0.28 },
  orumcek: { ad: _t('gvi77tz', 'Ağ Ana'), lv: 11, bi: 2, hp: 1.15, atk: 1.25, spd: 4.4, xp: 1.4, r: 0.52, uz: { r: 7.5, c: '#eef4ff', s: .17, sp: 15 } },
  sigin: { ad: _t('x1jy2zo', 'Kızıl Sığın'), lv: 12, bi: 2, hp: 1.4, atk: 1.35, spd: 5.4, xp: 1.5, r: 0.40 },
  engerek: { ad: _t('diw1uso', 'Kum Engereği'), lv: 14, bi: 3, hp: 1.05, atk: 1.35, spd: 4.4, xp: 1.2, r: 0.19, uz: { r: 7, c: '#a8d83a', s: .14, sp: 16 } },
  yelkusu: { ad: _t('2m4sxh3', 'Yelkuşu'), lv: 16, bi: 3, hp: 1.1, atk: 1.4, spd: 5.6, xp: 1.4, r: 0.33 },
  keler: { ad: _t('jjkrub8', 'Kum Keleri'), lv: 17, bi: 3, hp: 1.3, atk: 1.35, spd: 4.6, xp: 1.45, r: 0.42 },
  akrep: { ad: _t('stfkc28', 'Taş Akrep'), lv: 18, bi: 3, hp: 1.55, atk: 1.45, spd: 4, xp: 1.65, r: 0.62 },
  tasbebek: { ad: _t('78tkkwy', 'Taşbebek'), lv: 19, bi: 3, hp: 2, atk: 1.25, spd: 2.8, xp: 1.8, r: 0.86, ez: { r: 3.1, w: 1 } },
  karakon: { ad: _t('qpdy0ns', 'Karakoncolos'), lv: 23, bi: 4, hp: 1.45, atk: 1.4, spd: 4.7, xp: 1.4, r: 0.62 },
  buzcuk: { ad: _t('ux97rlz', 'Buzcuk'), lv: 24, bi: 4, hp: .85, atk: 1.3, spd: 4.4, xp: 1.05, r: 0.30, sp: '#cfeeff', sr: 3, ss: .2, uz: { r: 8.5, c: '#8fdcff', s: .15, sp: 17 } },
  buzkurdu: { ad: _t('suh57m7', 'Buz Kurdu'), lv: 26, bi: 4, hp: 1.25, atk: 1.55, spd: 6, xp: 1.4, r: 0.38 },
  karparsi: { ad: _t('afofuha', 'Kar Parsı'), lv: 27, bi: 4, hp: 1.15, atk: 1.7, spd: 6.4, xp: 1.5, r: 0.30 },
  buzkaya: { ad: _t('b74tg68', 'Buz Kaya'), lv: 28, bi: 4, hp: 2.3, atk: 1.55, spd: 2.7, xp: 2, r: 0.85, sp: '#cfeeff', sr: 3, ss: .25, ez: { r: 3.4, w: 1.05, c: '#8fdcff' } },
  ayi: { ad: _t('v3pugec', 'Ak Ayı'), lv: 29, bi: 4, hp: 2.2, atk: 1.5, spd: 4.2, xp: 2, r: 0.70 },
  mamut: { ad: _t('ki5by6u', 'Yavru Mamut'), lv: 30, bi: 4, hp: 2.5, atk: 1.55, spd: 3.4, xp: 2.2, r: 0.95, ez: { r: 3.4, w: 1.05, c: '#cfe8ff' } },
  kormos: { ad: _t('1ke523o', 'Körmös'), lv: 32, bi: 5, hp: 1.4, atk: 1.65, spd: 5, xp: 1.5, r: 0.47, sp: '#ff5a1c' },
  kivilcim: { ad: _t('iclrjid', 'Kıvılcım'), lv: 33, bi: 5, hp: .8, atk: 1.4, spd: 5.6, xp: 1.1, r: 0.34, sp: '#ffa03a', sr: 16, ss: .34, uz: { r: 9, c: '#ffae3a', s: .15, sp: 18 } },
  korteke: { ad: _t('kyq6iom', 'Kor Teke'), lv: 35, bi: 5, hp: 1.35, atk: 1.75, spd: 5.8, xp: 1.6, r: 0.40, sp: '#ff7a24', sr: 5, ss: .26 },
  tazi: { ad: _t('0124z5d', 'Alev Tazısı'), lv: 36, bi: 5, hp: 1.3, atk: 1.85, spd: 6.6, xp: 1.6, r: 0.33, sp: '#ff8a2a' },
  komur: { ad: _t('21zo4pw', 'Kömür Golemi'), lv: 38, bi: 5, hp: 2.3, atk: 1.75, spd: 2.8, xp: 2.1, r: 0.78, sp: '#ff7a24', sr: 9, ss: .26, ez: { r: 3.3, w: 1.05, c: '#ff5a1c' } },
  alev: { ad: _t('r1kf7y3', 'Alev Ruhu'), lv: 40, bi: 5, hp: 1.35, atk: 1.7, spd: 4.4, xp: 1.6, r: 0.42, sp: '#ff8a26', sr: 26, ss: .5, uz: { r: 10, c: '#ff7a1c', s: .26, sp: 13, y: 2.2, b: 2.2 } },
  evren: { ad: _t('yitboho', 'Kara Evren'), lv: 41, bi: 5, hp: 2.3, atk: 1.9, spd: 4.6, xp: 2.4, r: 0.33, sp: '#ff5a1c' },
  demirer: { ad: _t('6dflbjz', 'Yeraltı Eri'), lv: 43, bi: 5, hp: 1.9, atk: 1.95, spd: 4.8, xp: 2.1, r: 0.46, sp: '#ff5a1c', sr: 4, ss: .24 }
};
const MOBS_BY = [[], ['kurt', 'domuz', 'sirtlan', 'haydut', 'boga'], ['cin', 'kutuk', 'vasak', 'orumcek', 'sigin'], ['engerek', 'yelkusu', 'keler', 'akrep', 'tasbebek'], ['karakon', 'buzcuk', 'buzkurdu', 'karparsi', 'buzkaya', 'ayi', 'mamut'], ['kormos', 'kivilcim', 'korteke', 'tazi', 'komur', 'alev', 'evren', 'demirer']];
/** sürüye karışan ikinci tür: yakından vuranların arkasında uzaktan vuran durur */
const MOBES = { kutuk: 'cin', ayi: 'buzcuk', buzkaya: 'buzcuk', komur: 'kivilcim', tazi: 'kivilcim', evren: 'alev', mamut: 'buzcuk', demirer: 'alev' };
const BOSS = {
  tepegoz: { ad: _t('48mhmdo', 'Tepegöz'), un: _t('wcl72xi', 'Bozkırın Tek Gözlü Belası'), bi: 1, sc: 4.2 },
  sahmeran: { ad: _t('y6t0jbl', 'Şahmeran'), un: _t('r1m3chq', 'Yılanların Şahı'), bi: 3, sc: 4 },
  erlik: { ad: _t('qpzyti9', 'Erlik Han'), un: _t('1eb31gr', 'Yeraltının Efendisi'), bi: 5, sc: 4.6 },
  kizilbey: { ad: _t('jrbizt9', 'Kızıl Tepe Beyi'), un: _t('b5rq43y', 'Dört Boynuzlu Savaş Beyi'), bi: 2, sc: 4.1, c: '#ff5a3a', sira: ['vur', 'atil', 'dalga', 'vur', 'yavru'] }
};
const BOSS_ORDER = ['tepegoz', 'kizilbey', 'sahmeran', 'erlik'];
/* bölge ustaları: görevlerde çıkan iri canavarlar */
const ELITE = { bozata: { ad: _t('oxjyodo', 'Boz Ata'), of: 'kurt', m: 'bozata', sc: 2.15, lv: 6 }, alkarisi: { ad: _t('xa1dif4', 'Orman Anası'), of: 'kutuk', m: 'ormanana', sc: 2, lv: 13 }, kulkedisi: { ad: _t('c6mb36n', 'Yedi Başlı Yel'), of: 'yelkusu', m: 'yediyel', sc: 2.05, lv: 21 }, ayazbey: { ad: _t('xhpx7tf', 'Ayaz Beyi'), of: 'karakon', m: 'ayazbeyi', sc: 2, lv: 30 } };

/* ---------- petler ---------- */
const EL = { ates: { ad: _t('erf3s74', 'Ateş'), c: '#ff6a2a' }, su: { ad: _t('38kqdcp', 'Su'), c: '#3aa8f0' }, yel: { ad: _t('kednhvv', 'Yel'), c: '#a8f0d8' }, toprak: { ad: _t('f8semgo', 'Toprak'), c: '#c89a4a' }, isik: { ad: _t('868w1lj', 'Işık'), c: '#ffe07a' }, golge: { ad: _t('f09s4pk', 'Gölge'), c: '#a86af0' }, buz: { ad: _t('k8gimf6', 'Buz'), c: '#9ae4ff' }, simsek: { ad: _t('dvui4h8', 'Şimşek'), c: '#f0e03a' } };
const PETS0 = [
  { ad: _t('3886sac', 'Bozkurt Eniği'), el: 'yel', ra: 1, g: { plan: 'quad', L: .8, R: .24, leg: .36, head: .24, sn: .16, ear: 1, tail: 1, tl: 1.1, tr: .09, mane: 2, mc: '#8a93a4', c1: '#9aa4b4', c2: '#6d7686', c3: '#f0f4f8', ec: '#38b8e0', cute: 1, size: .62 } },
  { ad: _t('wpfz1sz', 'Simurg Yavrusu'), el: 'ates', ra: 3, g: { plan: 'bird', R: .22, head: .17, neck: .1, ws: 1.15, tl: 1.7, crest: 1, c1: '#e8482a', c2: '#ff9a3a', c3: '#ffe07a', wc: '#e8482a', wc2: '#ffd23a', tc: '#ffb03a', ec: '#ffe07a', gl: .8, cute: 1, size: .62 } },
  { ad: _t('qursuyq', 'Evren Yavrusu'), el: 'isik', ra: 3, g: { plan: 'snake', R: .13, sg: .19, head: .2, up: 4, dragon: 1, horn: 1, hs: .8, mane: 1, mc: '#ffd23a', wing: 2, ws: .9, wc: '#0f8f80', c1: '#1fae9c', c2: '#0f7d80', c3: '#ffe9a0', ec: '#ffd23a', gl: .6, cute: 1, size: .62 } },
  { ad: _t('498t7y1', 'Çor'), el: 'golge', ra: 2, g: { plan: 'wisp', R: .3, c1: '#6a3ad0', c2: '#a87af0', c3: '#58f0dc', horn: 1, hs: .7, ec: '#58f0dc', gl: 1, cute: 1, size: .7 } },
  { ad: _t('c10ju6c', 'Ceren'), el: 'toprak', ra: 1, g: { plan: 'quad', L: .75, R: .2, leg: .5, head: .19, neck: .26, na: 1, sn: .12, ear: 4, horn: 1, hs: .7, tail: 4, tr: .05, pat: 1, c1: '#d99a5a', c2: '#b0703a', c3: '#fff0d4', ec: '#6d3a1c', lt: .06, cute: 1, size: .66 } },
  { ad: _t('nmq15wb', 'Van Kedisi'), el: 'su', ra: 2, g: { plan: 'quad', L: .72, R: .2, leg: .3, head: .23, sn: .07, ear: 1, tail: 1, tl: 1.5, tr: .06, tc: '#d98a4a', c1: '#fbf8f2', c2: '#e8e0d4', c3: '#ffffff', ec: '#3ac0f0', nc: '#e89a9a', cute: 1, size: .64 } },
  { ad: _t('pul1vlx', 'Kangal'), el: 'toprak', ra: 2, g: { plan: 'quad', L: .95, R: .28, leg: .44, head: .25, sn: .16, ear: 4, tail: 1, tl: 1.2, tr: .07, tu: 1.3, c1: '#e0c08a', c2: '#c8a068', c3: '#3a2a24', ec: '#5a3214', cute: 1, size: .7 } },
  { ad: _t('ftzayks', 'Yer Kaplumbağası'), el: 'toprak', ra: 4, secret: 1, g: { plan: 'quad', L: .8, R: .22, leg: .22, head: .2, neck: .22, na: .5, sn: .08, ear: 0, tail: 2, tl: .5, tr: .05, shell: 1, c1: '#8a9a62', c2: '#5d6b42', c3: '#b9c08c', ec: '#1fae9c', gl: .9, shc: '#5d5236', shc2: '#c8d07a', cute: 1, size: .72 } }
];
/** tohumdan (ya da rüya metninden) sonsuz çeşitte pet genomu */
function randomPet(seed, hint = {}) {
  const r = mulberry(seed), hue = hint.hue ?? r(), H = (h, s, l) => '#' + new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l).getHexString(), plan = hint.plan || pick(r, ['quad', 'quad', 'quad', 'bird', 'snake', 'wisp', 'biped']), el = hint.el || pick(r, Object.keys(EL)), roll = r(), ra = hint.ra ?? (roll > .96 ? 4 : roll > .84 ? 3 : roll > .58 ? 2 : roll > .25 ? 1 : 0), sat = hint.sat ?? .35 + r() * .45, li = hint.li ?? .4 + r() * .25, ec = EL[el].c;
  const g = { plan, cute: 1, size: .55 + r() * .2, c1: H(hue, sat, li), c2: H(hue + .04, sat, li * .7), c3: r() < .5 ? H(hue + .5, .5, .8) : H(hue + .1, .4, .88), ec: r() < .5 ? ec : H(hue + .5, .8, .55), gl: ra * .28 };
  if (plan === 'quad') Object.assign(g, { L: .65 + r() * .4, R: .19 + r() * .12, leg: .2 + r() * .4, head: .19 + r() * .08, neck: .16 + r() * .18, na: .4 + r() * .7, sn: .06 + r() * .16, ear: 1 + Math.floor(r() * 4), tail: 1 + Math.floor(r() * 4), tl: .8 + r() * .9, tr: .05 + r() * .06, pat: Math.floor(r() * 3), tc: g.c3 }); if (plan === 'bird') Object.assign(g, { R: .19 + r() * .08, head: .14 + r() * .06, neck: .06 + r() * .14, ws: .9 + r() * .5, tl: .7 + r() * 1.3, crest: r() * 1.2, wc: g.c1, wc2: g.c3 }); if (plan === 'snake') Object.assign(g, { R: .1 + r() * .06, sg: .16 + r() * .06, head: .17 + r() * .05, up: 3 + Math.floor(r() * 2), pat: 1, hood: r() < .4 ? 1 : 0, dragon: r() < .6 ? 1 : 0 }); if (plan === 'wisp') Object.assign(g, { R: .24 + r() * .1, gl: .6 + ra * .15 }); if (plan === 'biped') Object.assign(g, { H: .95 + r() * .25, bulk: .9 + r() * .5, head: .27 + r() * .06, al: .4, ear: 1 + Math.floor(r() * 2), belly: 1.2, fur: r() < .4 ? 1 : 0, claw: 0 });
  if (r() < .25 + ra * .17) { g.horn = 1 + Math.floor(r() * 4); g.hs = .5 + r() * .5; } if (r() < ra * .24 && !g.wing) { g.wing = 1 + Math.floor(r() * 2); g.ws = .7 + r() * .5; g.wc = ec; g.wc2 = g.c3; } if (r() < .3 + ra * .15) { g.mane = plan === 'quad' && r() < .5 ? 2 : 1; g.mc = ec; } if (ra > 1 && r() < .45) { g.spike = .6; g.sc = ec; } if (ra > 2 && plan === 'quad' && r() < .45) g.tails = 3 + 2 * Math.floor(r() * 3); if (r() < .1) g.eyes = 3; Object.assign(g, hint.g || {});
  const A = { ates: [_t('xm2d3qd', 'Kor'), _t('gsb4bol', 'Alaz'), _t('vltxmcs', 'Köz'), _t('falm7wn', 'Yalım')], su: [_t('8mnr68i', 'Damla'), _t('a44qcpc', 'Çay'), _t('bkifh7b', 'Irmak'), _t('0o0b81q', 'Göl')], yel: [_t('kednhvv', 'Yel'), _t('t9n4au6', 'Esin'), _t('nlpa7vp', 'Bora'), _t('2byzwoo', 'Poyraz')], toprak: [_t('8sj23e1', 'Kaya'), _t('2pz08l6', 'Tomur'), _t('yrwgl61', 'Yosun'), _t('hoyfron', 'Çakıl')], isik: [_t('w8zso5w', 'Tan'), _t('i5ul098', 'Işıl'), _t('s8jds9k', 'Güneş'), _t('z07kadc', 'Aydın')], golge: [_t('7g0nl87', 'Gece'), _t('u9zi121', 'Tün'), _t('01gr6fw', 'Karan'), _t('gqqznu5', 'Alaca')], buz: [_t('623m8cs', 'Ayaz'), _t('spd5oog', 'Kırağı'), _t('agqbdwr', 'Kar'), _t('srk87zf', 'Buzul')], simsek: [_t('1o5tpd9', 'Çakın'), _t('fz3swf0', 'Yıldır'), _t('pafjfnd', 'Şavk'), _t('t506vq7', 'Gürle')] }, Bn = { quad: ['pati', _t('l1w2r41', 'diş'), 'kuyruk', 'yele'], bird: ['kanat', 'gaga', _t('k59ngqi', 'tüy'), _t('cvgzabu', 'uçan')], snake: [_t('s9vibqh', 'kıvrım'), 'pul', _t('8lh6h21', 'çıngı'), 'evren'], wisp: ['ruh', _t('1mrc9md', 'çırağ'), 'soluk', 'cin'], biped: ['bebek', _t('tatsa8m', 'cüce'), 'tosun', 'can'] };
  return { ad: hint.ad || pick(r, A[el]) + pick(r, Bn[plan]), el, ra, g };
}
/** saldırıyı artıran özler; ötekiler canı artırır */
const PETA = ['ates', 'simsek', 'golge', 'yel'];
const PSK = { ates: _t('mlavon2', 'Köz Tükürüğü'), su: _t('hk6ccoo', 'Şifa Damlası'), yel: _t('7x43mww', 'Yel Bıçağı'), toprak: _t('9g5k98f', 'Taş Kabuk'), isik: _t('qm33286', 'Umay Işığı'), golge: _t('ea5yzm3', 'Can Emme'), buz: _t('bbkhcti', 'Kırağı Nefesi'), simsek: _t('1o5tpd9', 'Çakın') };

const TITLES = [[1, _t('rkru3nf', 'Yolcu')], [5, _t('7m56ir8', 'Akıncı')], [10, _t('n6ur3bb', 'Batur')], [15, _t('gusl2ag', 'Tarkan')], [20, _t('ou9y7sn', 'Yabgu')], [27, _t('hznl4iu', 'Tigin')], [34, _t('7bs6lbh', 'Kağan')], [42, _t('lk13fun', 'Gök Kağan')], [50, _t('t21cvnz', 'Ulukayın Bekçisi')], [62, _t('i4g2ip4', 'Dokuz Gök Eri')], [74, _t('ndbp2va', 'Yıldız Kağan')], [87, _t('yjmeha9', 'Ulu Kağan')], [100, _t('2wh9w2e', 'Binyılın Kağanı')]];
const titleOf = lv => { let t = TITLES[0][1]; for (const [l, n] of TITLES) if (lv >= l) t = n; return t; };

/* ---------- görevler ---------- */
/* t: talk|kill|stone|hatch|fly|up|elite|boss|reach|edge */
const NPC = {
  korkut: { ad: _t('53ua903', 'Korkut Ata'), rol: _t('m99y3ln', 'Ozan ve bilge'), x: 4.6, z: 42, a: .9, o: { cls: 'kam', body: 0, dye: 3, skin: 1, hair: 3, tier: 0 }, sit: 1 },
  umay: { ad: _t('fmjf5tn', 'Umay'), rol: _t('0yz186g', 'Yumurta Anası'), x: -29, z: 12.2, a: PI / 2, o: { cls: 'yayci', body: 1, dye: 4, skin: 0, hair: 3, tier: 3 }, wing: ['#ffd9a0', '#ffffff', 0] },
  temir: { ad: _t('inryj0x', 'Demirci Börteçin'), rol: _t('atj4kli', 'Ergenekon ustası'), x: 31.5, z: 1, a: PI / 2 , o: { cls: 'alp', body: 0, dye: 2, skin: 2, hair: 0, tier: 1 }, act: 'work', cek: 1 },
  ilan: { ad: _t('l6tt8qw', 'Yazıt Bekçisi'), rol: _t('yhhwmyw', 'Av ilanları'), x: 13.4, z: 42.2, a: -.2, o: { cls: 'boru', body: 1, dye: 1, skin: 2, hair: 1, tier: 2 }, sl: ['alp', 2] },
  tacir: { ad: _t('h9yfjsp', 'Kervancı Nar'), rol: _t('gvotse6', 'Tacir'), x: -20.4, z: 40, a: .1, o: { cls: 'yayci', body: 1, dye: 0, skin: 1, hair: 4, tier: 1 } },
  ayazata: { ad: _t('nkjz0yw', 'Ayaz Ata'), rol: _t('glr9q56', 'Nardugan armağanları'), x: 7.6, z: 48.6, a: PI * .95, o: { cls: 'kam', body: 0, dye: 1, skin: 0, hair: 3, tier: 4 }, season: 1, sl: ['kam', 4] }
};
for (const k in NPC) NPC[k].o.npc = k; // her köylünün kendi gövdesi var
const QUESTS = [
  { ad: _t('0dviogk', 'Kökler seni çağırdı'), t: 'talk', npc: 'korkut', s: _t('ewpv5ij', 'Korkut Ata ile konuş'), say: _t('z15le8a', 'Uyandın demek. Dokuz gök vardı, evlat. Erlik onuncusunu istedi ve göğü çatlattı. Şimdi parçaları yağıyor üstümüze. Bak yukarı: çatlağı görüyor musun? Önce bozkırın kurtlarını sustur. Sonra konuşuruz.'), xp: 30, au: 40 },
  { ad: _t('lp94bcv', 'Bozkırın dişleri'), t: 'kill', m: 'kurt', n: 4, npc: 'korkut', s: _t('pf6w45c', 'Kır Kurdu avla'), say: _t('shqjfnb', 'Elin silaha alışmış. Yalnız yürünmez bu yolda. Umay’a git, yumurtaların arasında seni bekleyen bir can var.'), xp: 70, au: 60, it: ['silah', 1] },
  { ad: _t('d1q45dp', 'Düşte görülen can'), t: 'hatch', npc: 'umay', s: _t('r7hbwf4', 'Umay’dan bir rüya yumurtası çatlat'), say: _t('pl1ol9t', 'Bu yumurta, gördüğün düşün şeklini alır. Anlat bana: nasıl bir can düşledin?'), xp: 60, au: 0 },
  { ad: _t('z3kiqm6', 'Gökten düşen'), t: 'stone', n: 1, npc: 'korkut', s: _t('pgmuelw', 'Bir göktaşını parçala'), say: _t('1nv1phf', 'Taşın içinden kişneme mi duydun? O bir Tulpar’dı. Al şu ak kılı, yak. Yanan kılın dumanına Tulpar gelir. Artık göğün senin.'), xp: 160, au: 150, mount: 1 },
  { ad: _t('ew0igdy', 'Göğe binmek'), t: 'fly', npc: 'korkut', s: _t('1ujbt4d', 'Gök Yeli’ne gir, Ulukayın’ın tepesindeki yuvaya çık'), say: _t('gsh4e7y', 'Gördün mü dünyayı? Bir ağacın çevresinde küçücük bir halka. Onu kim taşıyor, hiç merak ettin mi? Yuvadan bir kanat düşmüş, al, sırtına tak. Artık atsız da süzülürsün.'), xp: 200, au: 120, dust: 2, wing: 1 },
  { ad: _t('85fvfob', 'Demirin sesi'), t: 'up', n: 3, npc: 'temir', s: _t('trzlftp', 'Börteçin’de silahını +3 yap'), say: _t('m9l45uj', 'Ergenekon’un dağını eriten körük bu. Yedide parlar, dokuzda göğü utandırır. Ama demir nazlıdır, bazen küser.'), xp: 220, au: 250 },
  { ad: _t('oxjyodo', 'Boz Ata'), t: 'elite', e: 'bozata', bi: 1, npc: 'korkut', s: _t('r8weoei', 'Bozkırın ulu kurdu Boz Ata’yı yen'), say: _t('0xkwo3c', 'Boz Ata düşmanın değildi; taş onu delirtti. Ruhu şimdi rahat. Doğuda yapraklar kızarmış. Alaca Orman’a git.'), xp: 420, au: 300, it: ['zirh', 2] },
  { ad: _t('dl1cagi', 'Fısıldayan yapraklar'), t: 'kill', m: 'cin', n: 8, npc: 'ilan', s: _t('65ygnsn', 'Orman Cini avla'), say: _t('7edfl3r', 'Cinler çalar, saklar, güler. Azaldılar, yol açıldı.'), xp: 700, au: 380 },
  { ad: _t('aosy9tj', 'Ormanın öfkesi'), t: 'elite', e: 'alkarisi', bi: 2, npc: 'umay', s: _t('mc9oqr2', 'Orman Anası’nı dindir'), say: _t('ulbczkr', 'Kökleri çatlağın zehrini içmiş. Sen onu değil, zehri kestin. Sağ ol.'), xp: 1300, au: 520, it: ['baslik', 2], dust: 2 },
  { ad: _t('9d6bqsm', 'Taş kulelerin dili'), t: 'kill', m: 'engerek', n: 10, npc: 'ilan', s: _t('6bbiy8u', 'Kum Engereği avla'), say: _t('u1yv9mp', 'Vadi yeniden nefes alıyor. Balonlar bile alçaktan uçuyor.'), xp: 2300, au: 700 },
  { ad: _t('c6mb36n', 'Yedi Başlı Yel'), t: 'elite', e: 'kulkedisi', bi: 3, npc: 'korkut', s: _t('6m00fmv', 'Peri Vadisi’nde Yedi Başlı Yel’i indir'), say: _t('fptu4kg', 'Yedi baş, yedi türkü. Hepsini susturdun. Kuzeybatıda kar hiç dinmez, kürkünü al.'), xp: 4200, au: 1000, it: ['tilsim', 3] },
  { ad: _t('dns7mhe', 'Kara kışın gecesi'), t: 'kill', m: 'karakon', n: 12, npc: 'ilan', s: _t('5pymohq', 'Karakoncolos avla'), say: _t('6h3h0f8', 'Adını soran olursa içinde “kara” geçen bir şey söyle derler. İşe yaramış belli ki.'), xp: 7000, au: 1400 },
  { ad: _t('xhpx7tf', 'Ayaz Beyi'), t: 'elite', e: 'ayazbey', bi: 4, npc: 'korkut', s: _t('d8fu0um', 'Ak Ayaz’da Ayaz Beyi’ni yen'), say: _t('33mei96', 'Geriye tek yön kaldı. Göğün çatlağının altı. Erlik’in Eşiği.'), xp: 12000, au: 2200, it: ['silah', 3], dust: 4 },
  { ad: _t('4t5adk3', 'Eşik'), t: 'kill', m: 'kormos', n: 14, npc: 'ilan', s: _t('w21zaoa', 'Körmös avla'), say: _t('zuzt20i', 'Bekçiler düştü. Şimdi efendileri seni biliyor.'), xp: 20000, au: 3000 },
  { ad: _t('nodix0h', 'Onuncu gök'), t: 'boss', b: 'erlik', npc: 'korkut', s: _t('ditakxa', 'Erlik Han’ın çöküşüne katıl'), say: _t('c4rpr2r', 'Çatlak daralıyor. Onuncu gök hiç var olmadı, evlat. Erlik’in aradığı şey, dünyayı taşıyanın düşüydü. Kenardan aşağı bak.'), xp: 42000, au: 6000, ulu: 1 },
  { ad: _t('af3l8p0', 'Dünyayı taşıyan'), t: 'edge', npc: 'korkut', s: _t('wtz2zkx', 'Bozkırın güney ucuna git, kenardan aşağı bak'), say: _t('lnbt9sl', 'Demek gördün onu. Biz konuşurken bile yürüyor. Ne yöne gittiğini bilen yok. Belki de sen soracaksın.'), xp: 60000, au: 9000 }
];
const DIALOG = { korkut: _t('50d8pvh', 'Bir soyluma, bir öğüt, bir av. Sor, kopuzum cevap versin.'), umay: _t('tff1hej', 'Her yumurta bir düştür. Düş tozun varsa yeni bir can çağırabiliriz.'), temir: _t('grba3uf', 'Demir tavında dövülür. Ne getirdin?'), ilan: _t('d07p8ly', 'Taşa yazılan silinmez. Yeni bir av ister misin?'), tacir: _t('bgq43s5', 'Kervan dokuz gökten geçti, ucuza veriyorum!'), ayazata: _t('hn8xpb5', 'Nardugan kutlu olsun! En uzun gece bitti, güneş artık büyüyecek.') };
const BOTN = [_t('o82prdh', 'Tomris'), _t('q0qdvyl', 'Alparslan'), _t('m8j3lsd', 'Bengü'), _t('j2cs0kw', 'Kürşad'), _t('xzonmia', 'Aybike'), _t('pzwlgne', 'Mete'), _t('y5q5nqp', 'Selcen'), _t('yej15oj', 'Baybars'), _t('ex1oy38', 'Ülkü'), _t('pzdkvxt', 'Çağrı'), _t('f0kod17', 'Burla'), _t('e26wpqn', 'Teoman'), _t('3yez923', 'Gökçe'), _t('bj06yw6', 'Ilgaz'), _t('s9qfgem', 'Yağmur'), _t('i38c3dh', 'Toygar')];
const BOTSAY = [_t('lk64xan', 'Vadiye taş düştü, kim geliyor?'), _t('6dr2vc9', 'Dokuza bastım, elim titredi.'), _t('d7kn15z', 'Bu gece aurora varsa Ak Ayaz’a gidin.'), _t('30cswne', 'Korkut Ata bana bilmece sordu, hâlâ düşünüyorum.'), _t('oj9hrtz', 'Umay’dan üç kuyruklu bir şey çıktı!'), _t('9ihzonu', 'Tepegöz gelmeden pot alın.'), _t('umgap2l', 'Balonların tepesine konulabiliyor mu sizce?'), _t('l2ao8lc', 'Güney ucunda bulutların altında bir şey kıpırdadı. Yemin ederim.'), _t('o4b29fh', 'Satılık edik, az giyilmiş.'), _t('qwksz6d', 'Boz Ata beni üç kere yedi.'), _t('n2t62de', 'Yuvadan gün doğumu izliyorum, gelin.'), _t('7jw1e2o', 'Karakoncolos adımı sordu, “Karaca” dedim, bıraktı.'), _t('yanyjgb', 'Demirci bugün keyifsiz, +7 patladı.'), _t('0qv71bp', 'Tulpar yelesi rüzgârda ses çıkarıyor, duydunuz mu?'), _t('2wb5gtg', 'Erlik’in kapısında ayak sesleri var.')];
const TIPS = [_t('c3xzzhd', 'Kökova’daki Gök Yeli seni ağacın tepesindeki yuvaya çıkarır.'), _t('sccoz59', 'Bozkırın güney ucundan aşağı bakmayı dene.'), _t('fvzpwno', 'Göktaşları her bölgeye iki dakikada bir düşer.'), _t('05bgbdz', 'Dünya bossları herkes için aynı anda gelir.'), _t('k5c42l2', 'Silahın +5, +7 ve +9’da parlar.'), _t('ikb20sg', 'Bağlantıyı paylaştığın arkadaşların aynı dünyada belirir.'), _t('5mafhp7', 'Oto düğmesi görevleri de kendi yürütür.'), _t('rl55kc2', 'Dilek çaputuna yazdığını Göktürk harfleriyle herkes görür.'), _t('z7uv723', 'Umay’a düşünü anlat, yumurta o şekli alsın.')];

/* denge */
/* seviye eğrisi: ilk altı seviye çabuk geçer, sonra her basamak biraz daha emek ister */
const xpEski = lv => (30 * Math.pow(lv, 1.6) + 18 * lv) * (1 + clamp(lv - 5, 0, 30) * .085);
const xpV1 = lv => Math.round(xpEski(lv) * (1 + Math.max(0, lv - 6) * .1 + Math.pow(Math.max(0, lv - 30), 2) * .01)); /* 1.4'e kadarki eğri; yalnız eski kayıtları çevirmek için */
const xpNeed = lv => Math.round(xpEski(lv) * (1 + Math.max(0, lv - 6) * .07 + Math.pow(Math.max(0, lv - 30), 2) * .004));
/* ---------- görünen seviye: 1-1000 ---------- */
/* Güç, canavar ve eşya hesabı 1-100 arası "iç seviye" ile yürür (S.lvl, it.lv, m.lv). Oyuncu ise 1-1000 arası seviyeyi görür (S.sv).
   Aradaki eğri: her görünen seviye gücü biraz artırır, ortalama onu bir iç seviye eder.
   Tempo saatle tanımlı (3.6.2): 30. seviyeye bir saatte gelinir, 30-50 arası her seviye 3-4 dakika sürer, 100 altı buçuk, 200 otuz iki saat; 1000 iki yıla yakındır. */
const SVEN = 1000, LVEN = 100, SVU = 1.12, SVT = 3300, SVK = 2.826, XPDK = 50;
const icL = sv => 1 + (LVEN - 1) * Math.pow((clamp(sv, 1, SVEN) - 1) / (SVEN - 1), 1 / SVU), icS = sv => Math.floor(icL(sv) + 1e-6);
/** iç seviyenin görünen karşılığı: o iç seviyeye ilk erişilen basamak */
const sev = l => l <= 1 ? 1 : Math.min(SVEN, Math.ceil(1 + (SVEN - 1) * Math.pow((l - 1) / (LVEN - 1), SVU) - 1e-6));
/** bir basamağın avla geçen süresi (dakika) ve deneyim karşılığı */
const svDk0 = sv => .2 + .3 * Math.min(1, sv / 40) + 60 * SVT * (Math.pow(icL(sv + 1) / LVEN, SVK) - Math.pow(icL(sv) / LVEN, SVK)); /* 3.1-3.6.1 arasındaki eğri */
/** orta seviyelerin kolaylığı: 22'de başlar, 45-160 arası yarı süre, 900'e doğru biter */
const yumB = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, svKol = sv => 1 - .5 * yumB(22, 45, sv) * (1 - yumB(160, 900, sv)), svDk = sv => svDk0(sv) * svKol(sv);
/** bir iç seviyenin toplam süresi, dakika */
const icDk = l => 60 * SVT * (Math.pow((l + 1) / LVEN, SVK) - Math.pow(l / LVEN, SVK)) * svKol(sev(l));
/** m dakikalık avın deneyimi: ödüller bununla ölçülür */
const dkXp = (l, m) => mobXp(l) * XPDK * m, svEskiN = sv => Math.round((.1 + .14 * Math.min(1, sv / 40) + 60 * 2050 * (Math.pow(icL(sv + 1) / LVEN, SVK) - Math.pow(icL(sv) / LVEN, SVK))) * XPDK * mobXp(icL(sv))), svNeed = sv => Math.round(svDk(Math.min(sv, SVEN - 1)) * XPDK * mobXp(icL(sv))), svNeed0 = sv => Math.round(svDk0(Math.min(sv, SVEN - 1)) * XPDK * mobXp(icL(sv)));
/** 45. iç seviyeden sonra bütün dünya oyuncuyla birlikte yükselir: her bölgenin canavarı ona denk olur */
const GOKB = 46, gokLv = (lv, h = 0) => { const l = G.S?.lvl || 1; return l < GOKB ? lv : Math.max(lv, l - 3 + Math.floor(h * 4)); };
const hard = lv => clamp((lv - 4) / 22, 0, 1), mobHp = lv => (34 + 19 * lv + 1.35 * lv * lv) * (1 + hard(lv) * .22), mobAtk = lv => (5 + 2.5 * lv + .06 * lv * lv) * (1 + hard(lv) * .85), mobXp = lv => (9 + 5.6 * lv + .42 * lv * lv) * (1 + clamp((lv - 4) / 14, 0, 1) * .95);
const baseAtk = lv => 11 + 3.7 * lv + .1 * lv * lv, baseHp = lv => 120 + 27 * lv + .9 * lv * lv, baseDef = lv => 3 + 1.4 * lv;
/* boss canları süreyle tanımlı: orta kuşamlı bir oyuncunun saniyelik hasarı ölçüldü, can onun katı.
   vurK: becerilerle birlikte saniyede kaç saldırı gücü vurulduğu */
const nakG = l => baseAtk(l) + (5 + l * 2.3) * 1.45 * 1.3, vurK = l => 3.2 + .082 * l, bosDps = l => nakG(l) * 1.7 * vurK(l);
const BOSN = { saat: 360, hikaye: 100, ada: 200, tek: 130, zindan: 120 };
/** ortak bossta payların toplamı: kalabalık arttıkça boss da dayanır (iki kişi 1,3, dört kişi 1,7, on kişi 2,5 kat hızlı) */
const PAYU = 2.5, payTop = L => { let t = 0; for (const f of L) if (f > 0) t += Math.pow(f, PAYU); return Math.pow(t, 1 / PAYU); };
const upRate = u => [1, 1, .9, .68, .54, .42, .32, .22, .14][u] ?? .12, upCost = (it) => G.Q?.t === 'up' && it.s === 'silah' && it.up < 3 ? 0 : Math.round((36 + it.lv * 12.6) * (1 + it.up * .9) * (1 + it.ra * .5) * (1 + it.lv / 30) * Yar.ucuz());
/* Örs çubuğu: tutmayan her vuruş bir göz doldurur, dolu çubukta sıradaki vuruş kesin tutar. CUB: o basamakta en çok kaç vuruş gerekir */
const CUB = [1, 1, 2, 3, 4, 7, 9, 13, 18], cubD = it => clamp(it.cb | 0, 0, (CUB[it.up] || 1) - 1), cubK = it => (CUB[it.up] || 0) - cubD(it), upSans = it => cubK(it) <= 1 ? 1 : Math.min(1, upRate(it.up) + Yar.ors()), cubH = it => { let n = cubK(it); for (let i = it.up + 1; i < 9; i++) n += CUB[i]; return n; };
/* nadirliğin güce katkısı: kızıl eşya ancak üç gökselin birleşmesinden doğar */
const RAG = [1, 1.28, 1.56, 1.84, 2.12, 2.8];
const itemPow = it => (5 + it.lv * 2.3) * RAG[clamp(it.ra | 0, 0, 5)] * (1 + it.up * .13) * (it.kb || 1);
