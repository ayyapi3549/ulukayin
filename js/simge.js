'use strict';
/* ==================== RESİMLİ SİMGELER ==================== */
/* Para, taş, tohum, sandık, yumurta, balık ve düş hayvanları tek levhada durur: assets/simge.webp, 10 sütun, 6 sıra.
   smR(ad) sayfaya konacak küçük resmi verir. */
const SMG = 'altin akce iksir tamga kut arpa dus orsmuska tutsu kitap olta kement anahtar bohca sandik1 sandik2 sandik3 telek yakut yesim firuze aytasi kehribar yemek bugday kekik kokboya y_nadir y_destansi y_efsanevi b_sazan b_alabalik b_levrek b_yayin b_altinturna b_inci b_akalabalik b_karturna b_mersin b_yildiz b_ata b_atruhu b_kalkan b_kurtruhu b_ok b_pence b_simurg b_tas r_ayi r_baykus r_ejder r_geyik r_kaplumbaga r_kedi r_kus r_tavsan r_tilki'.split(' ');
const smR = (k, c = '', st = '') => { const i = SMG.indexOf(k); return i < 0 ? '' : `<i class="smr ${c}" aria-hidden="true" style="background-position:${(i % 10 / 9 * 100).toFixed(3)}% ${(i / 10 | 0) * 20}%;${st}"></i>`; };
/** ödül türü -> resim */
const SMO = { altin: 'altin', akce: 'akce', toz: 'dus', iksir: 'iksir', mus: 'orsmuska', yum: 'y_destansi', tamga: 'tamga', xp: 'tutsu', goz: 'bohca', yem: 'arpa', tuy: 'kut' };
/** taş türü -> resim */
const SMT = { al: 'yakut', gok: 'firuze', yer: 'yesim', kor: 'kehribar', ay: 'aytasi' };
/** ödülün resmi; levhada yoksa çizimi */
const hrsR = k => SMO[k] ? smR(SMO[k]) : `<img alt="" src="${HRS[k]}">`;
/** sınıf takımlarının silahları (b: boss, z: zindan) */
const TKR = { alp: { b: 'karadag', z: 'bozkasirga' }, yayci: { b: 'simurg', z: 'yelsadagi' }, kam: { b: 'gokdavulu', z: 'ataocagi' }, boru: { b: 'dolunay', z: 'golgepence' } };
/** düş sayfasındaki hayvanlar: resim, ad, örnek düş */
const DHAY = [['ayi', _t('mk29mue', 'Ayı'), _t('qgcq7dj', 'Bal renkli, tombul bir ayıcık')], ['tilki', _t('6otvuig', 'Tilki'), _t('iacweko', 'Alev kuyruklu kızıl bir tilki')], ['kedi', _t('alqwm3k', 'Kedi'), _t('zvteipm', 'Gece mavisi benekli bir kedi')], ['tavsan', _t('lzzxqg8', 'Tavşan'), _t('7yltxaf', 'Kar gibi beyaz, pembe kulaklı bir tavşan')], ['geyik', _t('1owkg4q', 'Geyik'), _t('2jz81xb', 'Altın boynuzlu yeşil bir geyik')], ['baykus', _t('72fv0f0', 'Baykuş'), _t('5t5yv5d', 'Yıldız gözlü mor bir baykuş')], ['kus', _t('9v4c64m', 'Kuş'), _t('p5yy2tk', 'Güneş sarısı yuvarlak bir kuş')], ['kaplumbaga', _t('540g2wg', 'Kaplumbağa'), _t('2fkw78p', 'Firuze kabuklu bir kaplumbağa')], ['ejder', _t('wgh6hbr', 'Ejder'), _t('ey7w040', 'Kızıl pullu küçük bir ejder')]];
/** takım ve ulu silahların kendi modelleri: ad -> sınıf */
const WSM = { u_aybolen: 'alp', u_turnateli: 'yayci', u_umaydali: 'kam', u_asenadisi: 'boru' }; for (const c in TKR) for (const t in TKR[c]) WSM['t_' + TKR[c][t]] = c;
/** nadirliğe göre yumurta */
const yumR = ra => ra > 2 ? 'y_efsanevi' : ra > 1 ? 'y_destansi' : 'y_nadir';
