'use strict';
/* ==================== UNVANLAR ==================== */
/* Her unvanın bir koşulu ve bir katkısı var. Takılı olan bütün katkısını verir; kazandığın öbür unvanlar
   defterde durur ve her biri saldırına, canına %0,3 ekler. VIP unvanları deftere sayılmaz.
   Koşullar oyunun kendi sayaçlarından okunur; yeni kazanılanı oyun kendisi haber verir. */
const UNG = [['gelisim', _t('go2b9af', 'Gelişim')], ['savas', _t('cfnchgd', 'Savaş')], ['etkin', _t('o235uwg', 'Etkinlik')], ['vip', 'VIP'], ['gizli', _t('ai4py12', 'Gizli')]], UNK = .3;
/** renk kademeleri: [açık, koyu, ışık] */
const UNR = [['#f4ead8', '#b9a88c', '#00000000'], ['#c4ffd0', '#4fbf78', '#3adf8a'], ['#cfe6ff', '#5a9cf0', '#5aa8ff'], ['#f0d0ff', '#b06af0', '#b46aff'], ['#fff2b8', '#f0a020', '#ffb52a'], ['#ffd6c8', '#ff4a3a', '#ff4a2a']];
const _st = S => S.stat, _es = S => S.et || {}, _sy = (S, k) => _es(S).say?.[k] || 0;
/** k anahtar, g bölüm, r renk, ad, s koşul, n hedef, h ölçülen değer, o katkı */
const UNV = [
  ...[[1, 'yolcu', 0, _t('rkru3nf', 'Yolcu'), { hp: 1 }], [5, 'akinci', 0, _t('7m56ir8', 'Akıncı'), { atk: 1, spd: 1 }], [10, 'batur', 1, _t('n6ur3bb', 'Batur'), { atk: 2, hp: 1 }], [15, 'tarkan', 1, _t('gusl2ag', 'Tarkan'), { def: 3, hp: 2 }], [20, 'yabgu', 2, _t('ou9y7sn', 'Yabgu'), { atk: 3, crit: 1 }], [27, 'tigin', 2, _t('hznl4iu', 'Tigin'), { atk: 3, hp: 3, bk: 1 }], [34, 'kagan', 3, _t('7bs6lbh', 'Kağan'), { atk: 4, hp: 4, def: 3 }], [42, 'gokkagan', 4, _t('lk13fun', 'Gök Kağan'), { atk: 5, hp: 5, crit: 2 }], [50, 'bekci', 5, _t('t21cvnz', 'Ulukayın Bekçisi'), { atk: 7, hp: 7, def: 5, crit: 2 }], [62, 'gokeri', 5, _t('i4g2ip4', 'Dokuz Gök Eri'), { atk: 8, hp: 9, def: 5, crit: 2 }], [74, 'yildizkagan', 5, _t('ndbp2va', 'Yıldız Kağan'), { atk: 9, hp: 10, def: 6, crit: 3 }], [87, 'ulukagan', 5, _t('yjmeha9', 'Ulu Kağan'), { atk: 11, hp: 11, def: 7, crit: 3 }], [100, 'binyil', 5, _t('2wh9w2e', 'Binyılın Kağanı'), { atk: 14, hp: 14, def: 9, crit: 4 }]]
    .map(([n, k, r, ad, o]) => ({ k, g: 'gelisim', sv: 1, r, ad, s: _t('nx163ol', '{0}. seviyeye ulaş', sev(n)), n: sev(n), h: S => S.sv || sev(S.lvl), o })),
  ...[[1e5, 'sg1', 1, _t('0f1roxq', 'Dağ Deviren'), { atk: 2, def: 2 }], [5e5, 'sg2', 2, _t('bjxqm2c', 'Yer Titreten'), { atk: 3, hp: 2 }], [1e6, 'sg3', 3, _t('jyv5vb7', 'Milyon Yürekli'), { atk: 4, hp: 4 }], [3e6, 'sg4', 4, _t('bbnypnv', 'Göğü Tutan'), { atk: 6, hp: 5, def: 4 }], [1e7, 'sg5', 5, _t('m1voqn8', 'Dokuz Göğün Gücü'), { atk: 8, hp: 8, crit: 3 }]]
    .map(([n, k, r, ad, o]) => ({ k, g: 'gelisim', r, ad, s: _t('n1doigy', 'Savaş gücün {0} olsun', n.toLocaleString(YER)), n, h: S => S.stat.sg || 0, o, sg: 1 })),
  { k: 'orsci', g: 'gelisim', r: 1, ad: _t('0udvb3x', 'Örs Dostu'), s: _t('wdtfaaa', '25 kez başarıyla döv'), n: 25, h: S => _st(S).up || 0, o: { au: 5, def: 1 } },
  { k: 'orsbey', g: 'gelisim', r: 4, ad: _t('k8zq39d', 'Örsün Efendisi'), s: _t('liwsote', 'Bir eşyayı +9 yap'), n: 9, h: S => Math.max(0, ...Object.values(S.eq).concat(S.items).map(i => i?.up || 0)), o: { atk: 5, kh: 10 } },

  { k: 'avci', g: 'savas', r: 0, ad: _t('y81w2oi', 'Avcı'), s: _t('jcyez7h', '100 yaratık avla'), n: 100, h: S => _st(S).kill, o: { atk: 1, au: 3 } },
  { k: 'bozkir', g: 'savas', r: 2, ad: _t('1xr8hzp', 'Bozkır Fırtınası'), s: _t('11v754r', '1.000 yaratık avla'), n: 1000, h: S => _st(S).kill, o: { atk: 3, spd: 2 } },
  { k: 'kiyim', g: 'savas', r: 4, ad: _t('biki9jz', 'Bin Pençe'), s: _t('3mzu53j', '5.000 yaratık avla'), n: 5000, h: S => _st(S).kill, o: { atk: 5, em: 1, crit: 1 } },
  { k: 'tas', g: 'savas', r: 1, ad: _t('gtdimyi', 'Taş Kıran'), s: _t('mwv399n', '10 göktaşı parçala'), n: 10, h: S => _st(S).stone, o: { def: 3 } },
  { k: 'tasusta', g: 'savas', r: 3, ad: _t('fnh9lu9', 'Göktaşı Avcısı'), s: _t('ksq8dub', '100 göktaşı parçala'), n: 100, h: S => _st(S).stone, o: { atk: 4, def: 4 } },
  { k: 'dev', g: 'savas', r: 2, ad: _t('n3mbk4s', 'Dev Yıkan'), s: _t('3slbuzc', 'Bir dünya bossu devir'), n: 1, h: S => _st(S).boss, o: { atk: 3, kh: 5 } },
  { k: 'erlikk', g: 'savas', r: 4, ad: _t('rf38ei6', 'Erlik’in Korkusu'), s: _t('sncsb2t', '15 dünya bossu devir'), n: 15, h: S => _st(S).boss, o: { atk: 5, kh: 12, hp: 2 } },
  { k: 'ruzgar', g: 'savas', r: 2, ad: _t('a8ximj4', 'Rüzgârın Kardeşi'), s: _t('2ahuio4', '50 saldırıyı kıl payı savuştur'), n: 50, h: S => _st(S).kp || 0, o: { spd: 3, bk: 2 } },
  { k: 'durmaz', g: 'savas', r: 3, ad: _t('jhemghy', 'Durmaz'), s: _t('d77xinu', '100 vuruşluk seri yap'), n: 100, h: S => _st(S).kb || 0, o: { bk: 4, atk: 2 } },

  { k: 'yel', g: 'etkin', r: 2, ad: _t('bp97c4q', 'Yel Süvarisi'), s: _t('ozhd0n8', 'Gök Yarışı’nda altın derece yap'), n: 1, h: S => _es(S).yg || 0, o: { bn: 8, spd: 2 } },
  { k: 'enhizli', g: 'etkin', r: 4, ad: _t('kxgpqlk', 'Göğün En Hızlısı'), s: _t('w5xjb9l', 'Gök Yarışı’nda 10 altın derece yap'), n: 10, h: S => _es(S).yg || 0, o: { bn: 15, spd: 4, atk: 2 } },
  { k: 'yildizt', g: 'etkin', r: 3, ad: _t('e49t03o', 'Yıldız Toplayan'), s: _t('k5qotwj', 'Bir yağmurda 40 yıldız topla'), n: 40, h: S => _es(S).yr || 0, o: { crit: 2, rh: 15, xp: 4 } },
  { k: 'ocakb', g: 'etkin', r: 3, ad: _t('cowdqr6', 'Ocağın Bekçisi'), s: _t('6rn0me0', 'Ocak Savunması’nda bütün dalgaları 3 kez durdur'), n: 3, h: S => _es(S).ot || 0, o: { def: 5, hp: 4 } },
  { k: 'geyikd', g: 'etkin', r: 3, ad: _t('u0c2aw2', 'Altın Geyiğin Dostu'), s: _t('ff0t2vk', 'Altın geyiğe 3 kez boyun eğdir'), n: 3, h: S => _es(S).gt || 0, o: { bn: 8, hp: 3, au: 6 } },
  { k: 'senlik', g: 'etkin', r: 4, ad: _t('nfhztil', 'Şenliğin Yıldızı'), s: _t('1qgnj3t', '50 etkinlik bitir'), n: 50, h: S => _es(S).top || 0, o: { xp: 8, au: 8, atk: 3 } },
  { k: 'buyruk1', g: 'savas', r: 2, ad: _t('28pdjyj', 'Göğün Eli'), s: _t('61muy22', '25 buyruğu yerine getir'), n: 25, h: S => S.szn || 0, o: { atk: 3, xp: 4 } },
  { k: 'buyruk2', g: 'savas', r: 4, ad: _t('td3pyfi', 'Göğün Kılıcı'), s: _t('zl6s9a1', '150 buyruğu yerine getir'), n: 150, h: S => S.szn || 0, o: { atk: 6, hp: 4, kh: 8 } },
  { k: 'kule1', g: 'etkin', r: 1, ad: _t('xivpk72', 'Bulut Basan'), s: _t('dvyelev', 'Gök Kulesi’nde 10. katı geç'), n: 10, h: S => S.kule?.en || 0, o: { atk: 2, hp: 2 } },
  { k: 'kule2', g: 'etkin', r: 3, ad: _t('j0xztzr', 'Göğe Yükselen'), s: _t('peth9px', 'Gök Kulesi’nde 25. katı geç'), n: 25, h: S => S.kule?.en || 0, o: { atk: 4, hp: 4 } },
  { k: 'kule3', g: 'etkin', r: 5, ad: _t('z4itbj3', 'Dokuz Göğün Fatihi'), s: _t('dk7kvzx', 'Gök Kulesi’nin 45 katını da geç'), n: 45, h: S => S.kule?.en || 0, o: { atk: 7, hp: 7, crit: 2, bk: 3 } },
  { k: 'balikci', g: 'etkin', r: 1, ad: _t('fozenmr', 'Göl Yoldaşı'), s: _t('r9zpr0d', '4 tür balık tut'), n: 4, h: () => Balik.tur?.() || 0, o: { ch: 30, hp: 1 } },
  { k: 'golata', g: 'etkin', r: 4, ad: _t('v8611uz', 'Göl Ata’nın Dostu'), s: _t('tdcbmhy', '12 balık türünün hepsini tut'), n: 12, h: () => Balik.tur?.() || 0, o: { hp: 6, ch: 80, rh: 20 } },
  { k: 'sadik', g: 'etkin', r: 2, ad: _t('xhh4xg7', 'Sadık Yoldaş'), s: _t('h3n8yw0', '7 gün giriş armağanı al'), n: 7, h: S => _es(S).gir?.n || 0, o: { xp: 5, ik: 15 } },
  { k: 'nardugan', g: 'etkin', r: 3, ad: _t('06jpski', 'Nardugan Konuğu'), s: _t('ot2iu36', 'Şenlikte Ayaz Ata’dan armağan al'), n: 1, h: S => S.nar ? 1 : 0, o: { hp: 3, au: 5, ik: 20 } },

  ...[[1, _t('9x2z70b', 'Tan Beyi'), 1, { atk: 1, hp: 1, xp: 2 }], [2, _t('do624ba', 'Bulut Beyi'), 1, { atk: 1, hp: 2, au: 4 }], [3, _t('o232vfn', 'Şimşek Beyi'), 2, { atk: 2, crit: 1, spd: 1 }], [4, _t('efx8uwc', 'Ay Beyi'), 2, { atk: 2, hp: 2, rh: 15 }], [5, _t('mgvezs7', 'Güneş Beyi'), 3, { atk: 3, hp: 3, def: 2 }], [6, _t('tt0j7vf', 'Yıldız Beyi'), 3, { atk: 4, crit: 2, bk: 2 }], [7, _t('bkbrdc3', 'Kutup Beyi'), 4, { atk: 5, hp: 5, bn: 8 }], [8, _t('ue210ns', 'Ülgen’in Elçisi'), 4, { atk: 6, hp: 6, crit: 2, xp: 6 }], [9, _t('ab2577p', 'Dokuzuncu Gök Hanı'), 5, { atk: 8, hp: 8, def: 6, crit: 3, bk: 4 }]]
    .map(([n, ad, r, o]) => ({ k: 'vip' + n, g: 'vip', r, ad, s: _t('0v7ul9p', 'VIP {0} ol', n), n, h: () => Dukkan.vip, o, vip: 1 })),

  { k: 'atlayan', g: 'gizli', r: 3, ad: _t('6404ek2', 'Göğe Atlayan'), s: _t('lgg94k0', 'Ağacın tepesinden aşağı daldın'), i: _t('vhd4pcn', 'En yüksek yerden korkmayan bilir.'), n: 1, h: S => S.ach?.dalis ? 1 : 0, o: { spd: 3, crit: 1 } },
  { k: 'goz', g: 'gizli', r: 4, ad: _t('uun03sv', 'Dünyanın Gözü'), s: _t('a94obw3', 'Dünyayı taşıyan kaplumbağayla göz göze geldin'), i: _t('mgcmr7v', 'Toprağın nerede bittiğine bak.'), n: 1, h: S => S.ach?.kaplumbaga ? 1 : 0, o: { hp: 6, def: 4 } },
  { k: 'dilekci', g: 'gizli', r: 1, ad: _t('p601d77', 'Dilek Bağlayan'), s: _t('0sxhgwm', 'Ulu ağaca bir dilek bağladın'), i: _t('qkbqtr9', 'Ağaç dinler, yeter ki söyle.'), n: 1, h: S => S.ach?.dilek ? 1 : 0, o: { xp: 4 } },
  { k: 'olumsuz', g: 'gizli', r: 2, ad: _t('ep60731', 'Dokuz Canlı'), s: _t('vzedtft', '20 kez öldün, 20 kez kalktın'), i: _t('7jkh6k4', 'Düşmekten yılmayan bilir.'), n: 20, h: S => _st(S).dead || 0, o: { hp: 5, ch: 30 } },
  { k: 'dusler', g: 'gizli', r: 3, ad: _t('obw5cjg', 'Düş Çobanı'), s: _t('dhakehe', '8 yoldaşın oldu'), i: _t('vcdn2h4', 'Umay’ı sık gören bilir.'), n: 8, h: S => S.pets.length, o: { atk: 3, hp: 3 } },
  { k: 'ucdev', g: 'gizli', r: 4, ad: _t('7ze1b9n', 'Üç Devin Avcısı'), s: _t('z0b0auo', 'Üç dünya bossunun üçünü de devirdin'), i: _t('q0hcfb5', 'Biri göz, biri orman, biri…'), n: 3, h: S => Object.keys(_st(S).bk || {}).length, o: { atk: 5, def: 3, kh: 6 } },
  { k: 'suslu', g: 'gizli', r: 3, ad: _t('ko1jmb8', 'Dolabı Dar Gelen'), s: _t('jdjqfzb', '15 süsün oldu'), i: _t('fldwas8', 'Aynanın önünden geçemeyen bilir.'), n: 15, h: () => Guc.kol(), o: { au: 6, atk: 2, hp: 2 } }
];
/** yönetici unvanı: yalnız GM anahtarı olan takabilir. Başkaları ancak imzası doğruysa görür */
const GMU = { k: 'gm', g: 'gizli', r: 6, ad: 'GM', s: _t('i64gzzx', 'Oyunun yöneticisi. Bu unvan yalnız GM koduyla açılır'), n: 1, h: () => 1, gm: 1, vip: 1, o: { atk: 60, hp: 60, def: 45, crit: 12, kh: 60, em: 6, bk: 25, spd: 20, bn: 30, ch: 200, rh: 100, ik: 100, xp: 50, au: 50 } };
UNR.push(['#fffbe2', '#ffb300', '#ffd34a']);
const unvOf = k => k === 'gm' ? GMU : UNV.find(u => u.k === k);

const Unvan = {
  ilk: 1, t: 1, rs: {},
  /** kazanılanlar: anahtar → zaman */
  get d() { const S = G.S; return S.unv && typeof S.unv === 'object' ? S.unv : (S.unv = {}); },
  sahip(u) { return u.gm ? !!Gm.key : u.vip ? Dukkan.vip >= u.n : !!this.d[u.k]; },
  /** takılı unvan; hiç seçilmediyse gelişim unvanlarının en yükseği */
  takili() { const S = G.S, u = S.un ? unvOf(S.un) : null; if (S.un === '') return null; if (u && this.sahip(u)) return u; if (!S.un && Gm.mod && Gm.key) return GMU; return UNV.filter(q => q.sv && S.sv >= q.n).pop() || UNV[0]; },
  say() { return UNV.filter(u => !u.vip && this.d[u.k]).length; },
  /** defter katkısı */
  defter() { const n = this.say(), v = +(n * UNK).toFixed(1); return n ? { atk: v, hp: v } : null; },
  /** GM unvanı takılıyken güç kaydı ve sıralama yazılmaz: rekorlar oyuncuların kalır */
  gmTak() { return this.takili() === GMU; },
  tak(k) { G.S.un = k; if (Gm.key) Gm.rozet(); G.recalc(); G.save(); UI.dirty = 1; },
  /** yeni kazanılanlar */
  bak() {
    const S = G.S, D = this.d, Y = []; if (!this.gmTak()) S.stat.sg = Math.max(S.stat.sg || 0, G.power()); S.stat.kb = Math.max(S.stat.kb || 0, G.kom?.best || 0);
    for (const u of UNV) if (!u.vip && !D[u.k] && num(u.h(S), 0, 1e12, 0) >= u.n) { D[u.k] = Date.now(); Y.push(u); }
    const v = Dukkan.vip; if ((S.unvv || 0) !== v) { if (v > (S.unvv || 0) && !this.ilk) { const u = unvOf('vip' + v); this.haber(u); } S.unvv = v; }
    if (!Y.length) { this.ilk = 0; return; }
    if (this.ilk) { this.ilk = 0; G.recalc(); if (Y.length > 1 && S.q > 0) UI.toast(_t('9lgl5x5', '{0} unvan defterine işlendi', Y.length), 'good'); return; }
    S.dust += Y.reduce((a, u) => a + 1 + (u.r > 2 ? 2 : 0), 0); S.unvy = Y[Y.length - 1].k; S.unvn = [...new Set([...this.yeniler(), ...Y.map(u => u.k)])].slice(-40); { const u = Y.reduce((a, u) => u.r > a.r ? u : a); if (u.r > 1) Haber.ben('n', u.k, Math.min(5, u.r)); } G.recalc(); G.save(1); this.haber(Y[Y.length - 1], Y.length);
  },
  haber(u, n = 1) { if (!u) return; UI.banner(u.ad, _t('6qm6cgg', 'Yeni unvan · {0}{1}', Guc.kisa(u.o, 3), n > 1 ? ` ${_t('a37z87c', '· {0} unvan daha', n - 1)}` : '')); Snd.fx('win'); if (G.pl?.pos) { Fx.pillar(G.pl.pos, 1.6, 13, UNR[u.r][1], 1.5); Fx.burst(G.pl.pos, 40, UNR[u.r][0], { v: 6, g: -2, s: .4, y: 1 }); } UI.dirty = 1; },
  adim(dt) { if ((this.t -= dt) > 0) return; this.t = 1.5; if (!G.S || !G.started) return; if (this.ilk || (!UI.busy() && !Cine.on && !Kule.on && !Arena.on && !Zindan.on && !(G.combat > 0) && !(Etk.on && Etk.on.k === 'yaris'))) this.bak(); },
  isik() { return !!G.S?.unvy; },
  /** kazanılıp henüz bakılmamış olanlar; üç gün sonra işaret kendiliğinden kalkar */
  yeniler() { const S = G.S, D = this.d, t = Date.now() - 2592e5; return Array.isArray(S.unvn) ? S.unvn.filter(k => D[k] > t) : []; },
  gorul(k) { const S = G.S; if (S.unvn?.includes(k)) { S.unvn = S.unvn.filter(q => q !== k); G.save(); } },

  /* ---------- baş üstünde ---------- */
  /** unvanın süslü levhası; bir kez çizilir */
  levha(k) {
    const D = Math.min(3, (UI.d || 1) * 1.25), q = k + D; if (this.rs[q]) return this.rs[q]; const u = unvOf(k); if (!u) return null; if (!document.fonts?.check?.('800 16px Marhey')) return null;
    const R = UNR[u.r], c = document.createElement('canvas'), g = c.getContext('2d'), F = '800 ' + (u.r > 3 ? 17 : 15.5) + 'px Marhey, "Alegreya Sans", sans-serif'; g.font = F; const w = g.measureText(u.ad).width, W0 = Math.ceil(w + (u.r > 2 ? 84 : u.r ? 58 : 24)), H0 = 34; c.width = W0 * D; c.height = H0 * D; g.scale(D, D); const cx = W0 / 2, cy = H0 / 2;
    if (u.r) { const z = g.createLinearGradient(0, 0, W0, 0); z.addColorStop(0, 'rgba(24,4,14,0)'); z.addColorStop(.22, 'rgba(24,4,14,.66)'); z.addColorStop(.78, 'rgba(24,4,14,.66)'); z.addColorStop(1, 'rgba(24,4,14,0)'); g.fillStyle = z; g.fillRect(0, 7, W0, 20); const l = g.createLinearGradient(0, 0, W0, 0); l.addColorStop(0, R[1] + '00'); l.addColorStop(.5, R[0]); l.addColorStop(1, R[1] + '00'); g.fillStyle = l; g.fillRect(0, 6.4, W0, 1.2); g.fillRect(0, 26.4, W0, 1.2); }
    /* iki yanda koç boynuzu kıvrımı */
    if (u.r) for (const s of [-1, 1]) { g.save(); g.translate(cx + s * (w / 2 + 13), cy); g.scale(s, 1); g.lineCap = 'round'; for (const [col, lw] of [['rgba(24,4,14,.9)', 4.2], [R[1], 1.9]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(-3, 0); g.bezierCurveTo(5, -9, 13, -6, 10, -1.5); g.bezierCurveTo(8.5, 1, 5.5, -.5, 7, -2.6); g.moveTo(-3, 0); g.bezierCurveTo(5, 9, 13, 6, 10, 1.5); g.bezierCurveTo(8.5, -1, 5.5, .5, 7, 2.6); if (u.r > 2) { g.moveTo(14, 0); g.lineTo(24, 0); } g.stroke(); } g.fillStyle = R[0]; g.beginPath(); g.moveTo(-6.5, 0); g.lineTo(-3, -3.6); g.lineTo(.5, 0); g.lineTo(-3, 3.6); g.fill(); g.restore(); }
    g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (u.r > 1) { g.shadowColor = R[2]; g.shadowBlur = (u.r > 3 ? 11 : 7) * D; } g.strokeStyle = 'rgba(28,4,12,.95)'; g.lineWidth = 3.6; g.strokeText(u.ad, cx, cy + .5); const f = g.createLinearGradient(0, cy - 9, 0, cy + 9); f.addColorStop(0, '#ffffff'); f.addColorStop(.35, R[0]); f.addColorStop(1, R[1]); g.fillStyle = f; g.fillText(u.ad, cx, cy + .5); g.shadowBlur = 0; c._w = W0; c._h = H0; return this.rs[q] = c;
  },
  /** g: üst katman; x, y levhanın alt orta noktası */
  ciz(g, k, x, y, s = 1) { if (k === 'gm') { GmLevha.ciz(g, x, y, s); return; } const c = this.levha(k); if (!c) return; const w = c._w * s, h = c._h * s; g.drawImage(c, x - w / 2, y - h, w, h); },
  /** sayfalarda gösterim */
  yaz(u, buy) { return `<span class="unv r${u.r}${buy ? ' buy' : ''}">${u.ad}</span>`; }
};

/* ---------- GM levhası: dönen ışınlar, altın kanatlar, yazının üstünden geçen parıltı, yıldızlar ---------- */
const GmLevha = {
  c: null, W: 190, H: 84, Y: [[-58, -16, 0], [54, -21, .37], [-26, 19, .62], [70, 9, .81], [-76, 7, .19], [22, -27, .5]],
  yap() {
    if (this.c) return this.c; if (!document.fonts?.check?.('800 16px Marhey')) return null; const D = 3, W = this.W, H = this.H, cx = W / 2, cy = H / 2 - 2, tuv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w * D; c.height = h * D; const g = c.getContext('2d'); g.scale(D, D); f(g); return c; };
    const isin = tuv(120, 120, g => { g.translate(60, 60); for (let i = 0; i < 16; i++) { g.rotate(TAU / 16); const l = i & 1 ? 58 : 42, z = g.createLinearGradient(0, 0, 0, -l); z.addColorStop(0, 'rgba(255,214,90,.0)'); z.addColorStop(.35, 'rgba(255,214,90,.42)'); z.addColorStop(1, 'rgba(255,170,30,0)'); g.fillStyle = z; g.beginPath(); g.moveTo(-2, 0); g.lineTo(-5.5, -l); g.lineTo(5.5, -l); g.lineTo(2, 0); g.fill(); } }),
      hale = tuv(W, H, g => { g.translate(cx, cy); g.scale(1, .52); const z = g.createRadialGradient(0, 0, 4, 0, 0, 88); z.addColorStop(0, 'rgba(255,196,64,.62)'); z.addColorStop(.45, 'rgba(255,140,20,.26)'); z.addColorStop(1, 'rgba(255,120,0,0)'); g.fillStyle = z; g.fillRect(-W, -H, W * 2, H * 2); }),
      yazi = (g, st) => { g.font = '800 40px Marhey, "Alegreya Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; st(g); },
      alt = tuv(W, H, g => {
        /* iki yanda üç telekli altın kanat */
        for (const s of [-1, 1]) { g.save(); g.translate(cx + s * 33, cy + 2); g.scale(s, 1); for (let i = 0; i < 4; i++) { const a = -.62 + i * .30, L = 46 - i * 7; g.save(); g.rotate(a); const z = g.createLinearGradient(0, 0, L, 0); z.addColorStop(0, '#fff6c8'); z.addColorStop(.4, '#ffc52e'); z.addColorStop(1, '#b86a00'); g.beginPath(); g.moveTo(0, -1); g.bezierCurveTo(L * .3, -9, L * .8, -7, L, -1.5); g.bezierCurveTo(L * .75, 3, L * .35, 4.5, 0, 3); g.closePath(); g.strokeStyle = 'rgba(46,8,10,.92)'; g.lineWidth = 3.4; g.stroke(); g.fillStyle = z; g.fill(); g.strokeStyle = 'rgba(255,250,220,.75)'; g.lineWidth = .8; g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(L * .5, -4, L - 4, -1.6); g.stroke(); g.restore(); } g.restore(); }
        /* taç */
        g.save(); g.translate(cx, cy - 24); g.beginPath(); g.moveTo(-15, 5); g.lineTo(-17, -6); g.lineTo(-8, 0); g.lineTo(0, -11); g.lineTo(8, 0); g.lineTo(17, -6); g.lineTo(15, 5); g.closePath(); g.strokeStyle = 'rgba(46,8,10,.95)'; g.lineWidth = 3.6; g.lineJoin = 'round'; g.stroke(); let z = g.createLinearGradient(0, -11, 0, 5); z.addColorStop(0, '#fffbe0'); z.addColorStop(.5, '#ffcb3a'); z.addColorStop(1, '#d98400'); g.fillStyle = z; g.fill(); for (const [x, y, r, c] of [[0, -.5, 2.5, '#ff3b4e'], [-9.5, 1.6, 1.6, '#4fe3ff'], [9.5, 1.6, 1.6, '#4fe3ff']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(x - r * .3, y - r * .35, r * .32, 0, TAU); g.fill(); } g.restore();
        yazi(g, g => { g.shadowColor = '#ff9a00'; g.shadowBlur = 16 * D; g.strokeStyle = 'rgba(52,6,10,.98)'; g.lineWidth = 9; g.strokeText('GM', cx, cy + 5); g.shadowBlur = 0; g.strokeStyle = '#ffdf7a'; g.lineWidth = 4.6; g.strokeText('GM', cx, cy + 5); g.strokeStyle = '#6a1c04'; g.lineWidth = 2; g.strokeText('GM', cx, cy + 5); const z = g.createLinearGradient(0, cy - 13, 0, cy + 22); z.addColorStop(0, '#ffffff'); z.addColorStop(.36, '#ffe684'); z.addColorStop(.52, '#ffb31a'); z.addColorStop(.58, '#fff0a8'); z.addColorStop(1, '#f08a00'); g.fillStyle = z; g.fillText('GM', cx, cy + 5); });
        g.font = '800 9.5px Marhey, "Alegreya Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(40,4,12,.95)'; g.lineWidth = 3.4; g.strokeText(_t('0uhocva', 'OYUN YÖNETİCİSİ'), cx, cy + 31); g.fillStyle = '#ffe9a8'; g.fillText(_t('0uhocva', 'OYUN YÖNETİCİSİ'), cx, cy + 31);
      }), maske = tuv(W, H, g => yazi(g, g => { g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeText('GM', cx, cy + 5); g.fillText('GM', cx, cy + 5); })), ust = document.createElement('canvas'); ust.width = maske.width; ust.height = maske.height;
    return this.c = { isin, hale, alt, maske, ust, ug: ust.getContext('2d'), D };
  },
  ciz(g, x, y, s) {
    const c = this.yap(); if (!c) return; const t = performance.now() / 1000, W = this.W, H = this.H, D = c.D, a0 = g.globalAlpha; g.save(); g.translate(x, y - H * s); g.scale(s, s); g.translate(-W / 2, 0); const cx = W / 2, cy = H / 2 - 2;
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = a0 * (.75 + .25 * Math.sin(t * 2.4)); g.drawImage(c.hale, 0, 0, W, H); g.globalAlpha = a0 * .9; for (const k of [.35, -.24]) { g.save(); g.translate(cx, cy + 3); g.scale(1.25, .72); g.rotate(t * k); g.drawImage(c.isin, -60, -60, 120, 120); g.restore(); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = a0; g.drawImage(c.alt, 0, 0, W, H);
    const p = t % 2.6 / 1.15; if (p < 1) { const q = c.ug, X = (cx - 60 + p * 120) * D; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, c.ust.width, c.ust.height); q.drawImage(c.maske, 0, 0); q.globalCompositeOperation = 'source-in'; const z = q.createLinearGradient(X - 16 * D, 0, X + 16 * D, 9 * D); z.addColorStop(0, 'rgba(255,255,255,0)'); z.addColorStop(.5, 'rgba(255,255,255,.95)'); z.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = z; q.fillRect(0, 0, c.ust.width, c.ust.height); g.globalCompositeOperation = 'lighter'; g.drawImage(c.ust, 0, 0, W, H); }
    g.globalCompositeOperation = 'lighter'; for (const [dx, dy, f] of this.Y) { const l = (t * .55 + f) % 1, k = Math.sin(l * PI) ** 3; if (k < .03) continue; const r = 2 + k * 6.5; g.globalAlpha = a0 * k; g.fillStyle = '#fff6cf'; g.save(); g.translate(cx + dx, cy + dy); g.rotate(l * 1.2); g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4, m = i & 1 ? r * .16 : r; g.lineTo(Math.cos(a) * m, Math.sin(a) * m); } g.fill(); g.restore(); }
    g.restore(); g.globalAlpha = a0;
  }
};

/* ---------- sayaçlar ---------- */
{
  const b = G.bossDown; G.bossDown = function (o) { const n = this.S.stat.boss, r = b.call(this, o); if (this.S.stat.boss > n) (this.S.stat.bk ||= {})[o.k] = 1; return r; };
  const sar = (C, f) => { const e = C.prototype.son; C.prototype.son = function (...a) { f(Etk.s, this, a); return e.apply(this, a); }; };
  sar(Yaris, (s, o) => { if (o.t < o.m[0]) s.yg = (s.yg || 0) + 1; }); sar(Yildiz, (s, o) => { s.yr = Math.max(s.yr || 0, o.n || 0); }); sar(Ocak, (s, o, a) => { if (a[1]) s.ot = (s.ot || 0) + 1; }); sar(Geyik, (s, o, a) => { if (a[0]) s.gt = (s.gt || 0) + 1; });
}

/* ---------- sayfa ---------- */
PAN.unvan = {
  ad: _t('vwrci6q', 'Unvanlar'), st: 1, tabs: UNG,
  /** sayfa en son kazanılan unvanın sekmesinde açılır */
  ilk() { return unvOf(Unvan.yeniler().pop())?.g; },
  yeni(t) { return Unvan.yeniler().filter(k => unvOf(k)?.g === t).length; },
  body(U_) {
    const S = G.S, s = U_.st, t = U_.tab, yn = s.yen ||= new Set(Unvan.yeniler()), L = this.liste(t), T = Unvan.takili(); S.unvy = 0; const sec = this.sec(U_), var_ = Unvan.sahip(sec), giz = q => q.g === 'gizli' && !Unvan.sahip(q), n = Unvan.say(), top = UNV.filter(u => !u.vip).length, h = num(sec.h(S), 0, 1e12, 0), f = var_ && sec !== T ? Unvan.fark(sec.k) : null;
    return `<div class="unust"><span>${T ? Unvan.yaz(T, 1) : _t('iwafnuz', '<b>Unvan takılı değil</b>')}<small>${T ? Guc.kisa(T.o, 5) : _t('fggay6i', 'Bir unvan seçip tak')}</small></span><span class="unsay"><b>${n} / ${top}</b><small>${_t('cq05wti', 'defterde · saldırı ve can +%{0}', fmtOn(n * UNK))}</small></span></div>
${yn.size ? `<p class="note ynb">${_t('21aoly7', '<em {0}>Yeni</em> {1}, işaretli duruyor.', ` class="yn"`, yn.size > 1 ? _t('0l1pag2', '{0} yeni unvanın var', yn.size) : _t('h77xd6t', 'Yeni bir unvanın var'))}</p>` : ''}<div class="unl">${L.map(u => { const v = Unvan.sahip(u), g = giz(u); return `<button data-a="unsec" data-v="${u.k}" class="${u === sec ? 'sel' : ''} ${v ? '' : 'yok'}" aria-pressed="${u === sec}">${yn.has(u.k) ? _t('0kn7jpt', '<em {0}>Yeni</em>', ` class="yn"`) : ''}${g ? '<span class="unv r0">? ? ?</span>' : Unvan.yaz(u)}<small class="${u === T ? 'ust' : ''}">${u === T ? _t('dy301tp', 'Takılı') : v ? _t('f7yxqcu', 'Sende') : g ? _t('ai4py12', 'Gizli') : u.n > 1 ? Sg.kisa(Math.min(u.n, num(u.h(S), 0, 1e12, 0))) + ' / ' + Sg.kisa(u.n) : _t('ri9jfm3', 'Sende yok')}</small></button>`; }).join('')}</div>
<div class="det">${giz(sec) ? `<h4>${_t('3hxieuo', 'Gizli unvan')}</h4><p>${sec.i}</p><p class="note">${_t('i0k2rbj', 'Koşulu ancak yerine getirince görünür.')}</p>` : `<h4>${sec.ad}</h4><p>${sec.s}${var_ && !sec.vip && Unvan.d[sec.k] > 1e6 ? `. <span class="note">${_t('z3up03q', '{0} günü kazandın.', new Date(Unvan.d[sec.k]).toLocaleDateString(YER))}</span>` : ''}</p>${var_ || sec.n < 2 ? '' : `<span class="bar xp" style="height:9px"><u style="transform:scaleX(${clamp(h / sec.n, 0, 1).toFixed(3)})"></u></span><p class="note">${Sg.yaz(Math.min(h, sec.n))} / ${Sg.yaz(sec.n)}</p>`}${Guc.sat(sec.o)}`}${f ? `<p class="gf">${_t('b1rhbkf', 'Takınca SG <b>{0}</b> → <b {1}>{2}</b>', Sg.yaz(f[0]), ` class="${f[1] >= f[0] ? 'up' : ''}"`, Sg.yaz(f[1]))}</p>` : ''}<div class="row">${var_ ? sec === T ? `<button class="btn sec" data-a="uncik">${_t('2w3d52x', 'Çıkar')}</button><span class="cost">${_t('dimklqh', 'Şu an takılı')}</span>` : `<button class="btn gold" data-a="untak">${_t('gm247pd', 'Bu unvanı tak')}</button>` : sec.vip && !sec.gm ? `<button class="btn" data-a="unvip">${_t('xmrgdcj', 'VIP sayfasını aç')}</button>` : ''}</div></div>
<div class="row"><button class="btn sec" data-a="ungor">${S.ug === 0 ? _t('5xo5j7x', 'Başımın üstünde göster') : _t('1slf3cx', 'Başımın üstünde gizle')}</button><span class="note">${t === 'vip' ? _t('ocjo6gi', 'VIP unvanları deftere sayılmaz, takınca katkı verir.') : _t('av3rtur', 'Takılı unvan bütün katkısını verir, defterdekiler azar azar ekler.')}</span></div>`;
  },
  liste(t) { const y = UI.U_?.st.yen, q = u => y?.has(u.k) ? 1 : 0, L = UNV.filter(u => u.g === t).sort((a, b) => q(b) - q(a)); return Gm.key && t === 'gizli' ? [GMU, ...L] : L; },
  after(U_) { Unvan.gorul(this.sec(U_).k); },
  sec(U_) { const L = this.liste(U_.tab), T = Unvan.takili(); return L.find(u => u.k === U_.st['u_' + U_.tab]) || (U_.st.yen?.size && U_.st.yen.has(L[0]?.k) ? L.filter(u => U_.st.yen.has(u.k)).sort((a, b) => Unvan.d[b.k] - Unvan.d[a.k])[0] : 0) || L.find(u => u === T) || L.find(u => Unvan.sahip(u)) || L[0]; },
  alt(U_) { const u = this.sec(U_), v = Unvan.sahip(u), h = clamp(num(u.h(G.S), 0, 1e12, 0) / u.n, 0, 1); return `<div class="alt">${u.g === 'gizli' && !v ? `<small>${u.i}</small>` : `<small>${Guc.kisa(u.o, 5)}</small>${v ? u === Unvan.takili() ? `<span class="gf">${_t('dy301tp', 'Takılı')}</span>` : `<button class="btn gold" data-a="untak">${_t('92yaf5x', 'Tak')}</button>` : `<small class="ks">${u.s}</small>${u.n > 1 ? `<span class="bar xp"><u style="transform:scaleX(${h.toFixed(3)})"></u></span>` : ''}`}`}</div>`; },
  stage(U_) { const s = U_.st, u = this.sec(U_), g = u.g === 'gizli' && !Unvan.sahip(u); return [Stage.hero(G.pl.p), { h: 2.4, w: 1.8, c: UNR[u.r][1], yaw: .35 }, g ? '? ? ?' : u.ad, g ? 'gizli' : u.ad]; }
};
Unvan.fark = k => { const b = G.pl.ham; return b ? [Guc.guc(Guc.isle(b, G.pl.oz)), Guc.guc(Guc.isle(b, Guc.topla({ t: 'unvan', k })))] : [0, 0]; };
Object.assign(ACT, {
  unsec(v, U_) { U_.st['u_' + U_.tab] = v; UI.redraw(1); }, untak(v, U_) { const u = PAN.unvan.sec(U_); if (!Unvan.sahip(u)) return; Unvan.tak(u.k); Snd.fx('open', .7); UI.toast(_t('fl40a80', '{0} unvanı takıldı', u.ad), 'good'); UI.redraw(1); Stage.fl = .5; },
  uncik() { Unvan.tak(''); UI.redraw(1); }, unvip() { UI.open('dukkan'); $('#panel .tabs [data-t="vip"]')?.click(); }, ungor() { G.S.ug = G.S.ug === 0 ? 1 : 0; G.save(); UI.redraw(); }, unvana() { UI.open('unvan'); }
});
