'use strict';
/* ==================== UNVANLAR ==================== */
/* Her unvanın bir koşulu ve bir katkısı var. Takılı olan bütün katkısını verir; kazandığın öbür unvanlar
   defterde durur ve her biri saldırına, canına %0,3 ekler. VIP unvanları deftere sayılmaz.
   Koşullar oyunun kendi sayaçlarından okunur; yeni kazanılanı oyun kendisi haber verir. */
const UNG = [['gelisim', 'Gelişim'], ['savas', 'Savaş'], ['etkin', 'Etkinlik'], ['vip', 'VIP'], ['gizli', 'Gizli']], UNK = .3;
/** renk kademeleri: [açık, koyu, ışık] */
const UNR = [['#f4ead8', '#b9a88c', '#00000000'], ['#c4ffd0', '#4fbf78', '#3adf8a'], ['#cfe6ff', '#5a9cf0', '#5aa8ff'], ['#f0d0ff', '#b06af0', '#b46aff'], ['#fff2b8', '#f0a020', '#ffb52a'], ['#ffd6c8', '#ff4a3a', '#ff4a2a']];
const _st = S => S.stat, _es = S => S.et || {}, _sy = (S, k) => _es(S).say?.[k] || 0;
/** k anahtar, g bölüm, r renk, ad, s koşul, n hedef, h ölçülen değer, o katkı */
const UNV = [
  ...[[1, 'yolcu', 0, 'Yolcu', { hp: 1 }], [5, 'akinci', 0, 'Akıncı', { atk: 1, spd: 1 }], [10, 'batur', 1, 'Batur', { atk: 2, hp: 1 }], [15, 'tarkan', 1, 'Tarkan', { def: 3, hp: 2 }], [20, 'yabgu', 2, 'Yabgu', { atk: 3, crit: 1 }], [27, 'tigin', 2, 'Tigin', { atk: 3, hp: 3, bk: 1 }], [34, 'kagan', 3, 'Kağan', { atk: 4, hp: 4, def: 3 }], [42, 'gokkagan', 4, 'Gök Kağan', { atk: 5, hp: 5, crit: 2 }], [50, 'bekci', 5, 'Ulukayın Bekçisi', { atk: 7, hp: 7, def: 5, crit: 2 }], [62, 'gokeri', 5, 'Dokuz Gök Eri', { atk: 8, hp: 9, def: 5, crit: 2 }], [74, 'yildizkagan', 5, 'Yıldız Kağan', { atk: 9, hp: 10, def: 6, crit: 3 }], [87, 'ulukagan', 5, 'Ulu Kağan', { atk: 11, hp: 11, def: 7, crit: 3 }], [100, 'binyil', 5, 'Binyılın Kağanı', { atk: 14, hp: 14, def: 9, crit: 4 }]]
    .map(([n, k, r, ad, o]) => ({ k, g: 'gelisim', r, ad, s: sev(n) + '. seviyeye ulaş', n: sev(n), h: S => S.sv || sev(S.lvl), o })),
  ...[[1e5, 'sg1', 1, 'Dağ Deviren', { atk: 2, def: 2 }], [5e5, 'sg2', 2, 'Yer Titreten', { atk: 3, hp: 2 }], [1e6, 'sg3', 3, 'Milyon Yürekli', { atk: 4, hp: 4 }], [3e6, 'sg4', 4, 'Göğü Tutan', { atk: 6, hp: 5, def: 4 }], [1e7, 'sg5', 5, 'Dokuz Göğün Gücü', { atk: 8, hp: 8, crit: 3 }]]
    .map(([n, k, r, ad, o]) => ({ k, g: 'gelisim', r, ad, s: 'Savaş gücün ' + n.toLocaleString('tr-TR') + ' olsun', n, h: S => S.stat.sg || 0, o, sg: 1 })),
  { k: 'orsci', g: 'gelisim', r: 1, ad: 'Örs Dostu', s: '25 kez başarıyla döv', n: 25, h: S => _st(S).up || 0, o: { au: 5, def: 1 } },
  { k: 'orsbey', g: 'gelisim', r: 4, ad: 'Örsün Efendisi', s: 'Bir eşyayı +9 yap', n: 9, h: S => Math.max(0, ...Object.values(S.eq).concat(S.items).map(i => i?.up || 0)), o: { atk: 5, kh: 10 } },

  { k: 'avci', g: 'savas', r: 0, ad: 'Avcı', s: '100 yaratık avla', n: 100, h: S => _st(S).kill, o: { atk: 1, au: 3 } },
  { k: 'bozkir', g: 'savas', r: 2, ad: 'Bozkır Fırtınası', s: '1.000 yaratık avla', n: 1000, h: S => _st(S).kill, o: { atk: 3, spd: 2 } },
  { k: 'kiyim', g: 'savas', r: 4, ad: 'Bin Pençe', s: '5.000 yaratık avla', n: 5000, h: S => _st(S).kill, o: { atk: 5, em: 1, crit: 1 } },
  { k: 'tas', g: 'savas', r: 1, ad: 'Taş Kıran', s: '10 göktaşı parçala', n: 10, h: S => _st(S).stone, o: { def: 3 } },
  { k: 'tasusta', g: 'savas', r: 3, ad: 'Göktaşı Avcısı', s: '100 göktaşı parçala', n: 100, h: S => _st(S).stone, o: { atk: 4, def: 4 } },
  { k: 'dev', g: 'savas', r: 2, ad: 'Dev Yıkan', s: 'Bir dünya bossu devir', n: 1, h: S => _st(S).boss, o: { atk: 3, kh: 5 } },
  { k: 'erlikk', g: 'savas', r: 4, ad: 'Erlik’in Korkusu', s: '15 dünya bossu devir', n: 15, h: S => _st(S).boss, o: { atk: 5, kh: 12, hp: 2 } },
  { k: 'ruzgar', g: 'savas', r: 2, ad: 'Rüzgârın Kardeşi', s: '50 saldırıyı kıl payı savuştur', n: 50, h: S => _st(S).kp || 0, o: { spd: 3, bk: 2 } },
  { k: 'durmaz', g: 'savas', r: 3, ad: 'Durmaz', s: '100 vuruşluk seri yap', n: 100, h: S => _st(S).kb || 0, o: { bk: 4, atk: 2 } },

  { k: 'yel', g: 'etkin', r: 2, ad: 'Yel Süvarisi', s: 'Gök Yarışı’nda altın derece yap', n: 1, h: S => _es(S).yg || 0, o: { bn: 8, spd: 2 } },
  { k: 'enhizli', g: 'etkin', r: 4, ad: 'Göğün En Hızlısı', s: 'Gök Yarışı’nda 10 altın derece yap', n: 10, h: S => _es(S).yg || 0, o: { bn: 15, spd: 4, atk: 2 } },
  { k: 'yildizt', g: 'etkin', r: 3, ad: 'Yıldız Toplayan', s: 'Bir yağmurda 40 yıldız topla', n: 40, h: S => _es(S).yr || 0, o: { crit: 2, rh: 15, xp: 4 } },
  { k: 'ocakb', g: 'etkin', r: 3, ad: 'Ocağın Bekçisi', s: 'Ocak Savunması’nda bütün dalgaları 3 kez durdur', n: 3, h: S => _es(S).ot || 0, o: { def: 5, hp: 4 } },
  { k: 'geyikd', g: 'etkin', r: 3, ad: 'Altın Geyiğin Dostu', s: 'Altın geyiğe 3 kez boyun eğdir', n: 3, h: S => _es(S).gt || 0, o: { bn: 8, hp: 3, au: 6 } },
  { k: 'senlik', g: 'etkin', r: 4, ad: 'Şenliğin Yıldızı', s: '50 etkinlik bitir', n: 50, h: S => _es(S).top || 0, o: { xp: 8, au: 8, atk: 3 } },
  { k: 'buyruk1', g: 'savas', r: 2, ad: 'Göğün Eli', s: '25 buyruğu yerine getir', n: 25, h: S => S.szn || 0, o: { atk: 3, xp: 4 } },
  { k: 'buyruk2', g: 'savas', r: 4, ad: 'Göğün Kılıcı', s: '150 buyruğu yerine getir', n: 150, h: S => S.szn || 0, o: { atk: 6, hp: 4, kh: 8 } },
  { k: 'kule1', g: 'etkin', r: 1, ad: 'Bulut Basan', s: 'Gök Kulesi’nde 10. katı geç', n: 10, h: S => S.kule?.en || 0, o: { atk: 2, hp: 2 } },
  { k: 'kule2', g: 'etkin', r: 3, ad: 'Göğe Yükselen', s: 'Gök Kulesi’nde 25. katı geç', n: 25, h: S => S.kule?.en || 0, o: { atk: 4, hp: 4 } },
  { k: 'kule3', g: 'etkin', r: 5, ad: 'Dokuz Göğün Fatihi', s: 'Gök Kulesi’nin 45 katını da geç', n: 45, h: S => S.kule?.en || 0, o: { atk: 7, hp: 7, crit: 2, bk: 3 } },
  { k: 'balikci', g: 'etkin', r: 1, ad: 'Göl Yoldaşı', s: '4 tür balık tut', n: 4, h: () => Balik.tur?.() || 0, o: { ch: 30, hp: 1 } },
  { k: 'golata', g: 'etkin', r: 4, ad: 'Göl Ata’nın Dostu', s: '12 balık türünün hepsini tut', n: 12, h: () => Balik.tur?.() || 0, o: { hp: 6, ch: 80, rh: 20 } },
  { k: 'sadik', g: 'etkin', r: 2, ad: 'Sadık Yoldaş', s: '7 gün giriş armağanı al', n: 7, h: S => _es(S).gir?.n || 0, o: { xp: 5, ik: 15 } },
  { k: 'nardugan', g: 'etkin', r: 3, ad: 'Nardugan Konuğu', s: 'Şenlikte Ayaz Ata’dan armağan al', n: 1, h: S => S.nar ? 1 : 0, o: { hp: 3, au: 5, ik: 20 } },

  ...[[1, 'Tan Beyi', 1, { atk: 1, hp: 1, xp: 2 }], [2, 'Bulut Beyi', 1, { atk: 1, hp: 2, au: 4 }], [3, 'Şimşek Beyi', 2, { atk: 2, crit: 1, spd: 1 }], [4, 'Ay Beyi', 2, { atk: 2, hp: 2, rh: 15 }], [5, 'Güneş Beyi', 3, { atk: 3, hp: 3, def: 2 }], [6, 'Yıldız Beyi', 3, { atk: 4, crit: 2, bk: 2 }], [7, 'Kutup Beyi', 4, { atk: 5, hp: 5, bn: 8 }], [8, 'Ülgen’in Elçisi', 4, { atk: 6, hp: 6, crit: 2, xp: 6 }], [9, 'Dokuzuncu Gök Hanı', 5, { atk: 8, hp: 8, def: 6, crit: 3, bk: 4 }]]
    .map(([n, ad, r, o]) => ({ k: 'vip' + n, g: 'vip', r, ad, s: 'VIP ' + n + ' ol', n, h: () => Dukkan.vip, o, vip: 1 })),

  { k: 'atlayan', g: 'gizli', r: 3, ad: 'Göğe Atlayan', s: 'Ağacın tepesinden aşağı daldın', i: 'En yüksek yerden korkmayan bilir.', n: 1, h: S => S.ach?.dalis ? 1 : 0, o: { spd: 3, crit: 1 } },
  { k: 'goz', g: 'gizli', r: 4, ad: 'Dünyanın Gözü', s: 'Dünyayı taşıyan kaplumbağayla göz göze geldin', i: 'Toprağın nerede bittiğine bak.', n: 1, h: S => S.ach?.kaplumbaga ? 1 : 0, o: { hp: 6, def: 4 } },
  { k: 'dilekci', g: 'gizli', r: 1, ad: 'Dilek Bağlayan', s: 'Ulu ağaca bir dilek bağladın', i: 'Ağaç dinler, yeter ki söyle.', n: 1, h: S => S.ach?.dilek ? 1 : 0, o: { xp: 4 } },
  { k: 'olumsuz', g: 'gizli', r: 2, ad: 'Dokuz Canlı', s: '20 kez öldün, 20 kez kalktın', i: 'Düşmekten yılmayan bilir.', n: 20, h: S => _st(S).dead || 0, o: { hp: 5, ch: 30 } },
  { k: 'dusler', g: 'gizli', r: 3, ad: 'Düş Çobanı', s: '8 yoldaşın oldu', i: 'Umay’ı sık gören bilir.', n: 8, h: S => S.pets.length, o: { atk: 3, hp: 3 } },
  { k: 'ucdev', g: 'gizli', r: 4, ad: 'Üç Devin Avcısı', s: 'Üç dünya bossunun üçünü de devirdin', i: 'Biri göz, biri orman, biri…', n: 3, h: S => Object.keys(_st(S).bk || {}).length, o: { atk: 5, def: 3, kh: 6 } },
  { k: 'suslu', g: 'gizli', r: 3, ad: 'Dolabı Dar Gelen', s: '15 süsün oldu', i: 'Aynanın önünden geçemeyen bilir.', n: 15, h: () => Guc.kol(), o: { au: 6, atk: 2, hp: 2 } }
];
const unvOf = k => UNV.find(u => u.k === k);

const Unvan = {
  ilk: 1, t: 1, rs: {},
  /** kazanılanlar: anahtar → zaman */
  get d() { const S = G.S; return S.unv && typeof S.unv === 'object' ? S.unv : (S.unv = {}); },
  sahip(u) { return u.vip ? Dukkan.vip >= u.n : !!this.d[u.k]; },
  /** takılı unvan; hiç seçilmediyse gelişim unvanlarının en yükseği */
  takili() { const S = G.S, u = S.un ? unvOf(S.un) : null; if (S.un === '') return null; if (u && this.sahip(u)) return u; return UNV.filter(q => q.g === 'gelisim' && !q.sg && q.n > 0 && /seviyeye/.test(q.s) && S.sv >= q.n).pop() || UNV[0]; },
  say() { return UNV.filter(u => !u.vip && this.d[u.k]).length; },
  /** defter katkısı */
  defter() { const n = this.say(), v = +(n * UNK).toFixed(1); return n ? { atk: v, hp: v } : null; },
  tak(k) { G.S.un = k; G.recalc(); G.save(); UI.dirty = 1; },
  /** yeni kazanılanlar */
  bak() {
    const S = G.S, D = this.d, Y = []; S.stat.sg = Math.max(S.stat.sg || 0, G.power()); S.stat.kb = Math.max(S.stat.kb || 0, G.kom?.best || 0);
    for (const u of UNV) if (!u.vip && !D[u.k] && num(u.h(S), 0, 1e12, 0) >= u.n) { D[u.k] = Date.now(); Y.push(u); }
    const v = Dukkan.vip; if ((S.unvv || 0) !== v) { if (v > (S.unvv || 0) && !this.ilk) { const u = unvOf('vip' + v); this.haber(u); } S.unvv = v; }
    if (!Y.length) { this.ilk = 0; return; }
    if (this.ilk) { this.ilk = 0; G.recalc(); if (Y.length > 1 && S.q > 0) UI.toast(Y.length + ' unvan defterine işlendi', 'good'); return; }
    S.dust += Y.reduce((a, u) => a + 1 + (u.r > 2 ? 2 : 0), 0); S.unvy = Y[Y.length - 1].k; G.recalc(); G.save(1); this.haber(Y[Y.length - 1], Y.length);
  },
  haber(u, n = 1) { if (!u) return; UI.banner(u.ad, 'Yeni unvan · ' + Guc.kisa(u.o, 3) + (n > 1 ? ' · ' + (n - 1) + ' unvan daha' : '')); Snd.fx('win'); if (G.pl?.pos) { Fx.pillar(G.pl.pos, 1.6, 13, UNR[u.r][1], 1.5); Fx.burst(G.pl.pos, 40, UNR[u.r][0], { v: 6, g: -2, s: .4, y: 1 }); } UI.dirty = 1; },
  adim(dt) { if ((this.t -= dt) > 0) return; this.t = 1.5; if (!G.S || !G.started) return; if (this.ilk || (!UI.busy() && !Cine.on && !Kule.on && !Arena.on && !Zindan.on && !(G.combat > 0) && !(Etk.on && Etk.on.k === 'yaris'))) this.bak(); },
  isik() { return !!G.S?.unvy; },

  /* ---------- baş üstünde ---------- */
  /** unvanın süslü levhası; bir kez çizilir */
  levha(k) {
    const D = Math.min(3, (UI.d || 1) * 1.25), q = k + D; if (this.rs[q]) return this.rs[q]; const u = unvOf(k); if (!u) return null; if (!document.fonts?.check?.('800 16px Marhey')) return null;
    const R = UNR[u.r], c = document.createElement('canvas'), g = c.getContext('2d'), F = '800 ' + (u.r > 3 ? 17 : 15.5) + 'px Marhey'; g.font = F; const w = g.measureText(u.ad).width, W0 = Math.ceil(w + (u.r > 2 ? 84 : u.r ? 58 : 24)), H0 = 34; c.width = W0 * D; c.height = H0 * D; g.scale(D, D); const cx = W0 / 2, cy = H0 / 2;
    if (u.r) { const z = g.createLinearGradient(0, 0, W0, 0); z.addColorStop(0, 'rgba(24,4,14,0)'); z.addColorStop(.22, 'rgba(24,4,14,.66)'); z.addColorStop(.78, 'rgba(24,4,14,.66)'); z.addColorStop(1, 'rgba(24,4,14,0)'); g.fillStyle = z; g.fillRect(0, 7, W0, 20); const l = g.createLinearGradient(0, 0, W0, 0); l.addColorStop(0, R[1] + '00'); l.addColorStop(.5, R[0]); l.addColorStop(1, R[1] + '00'); g.fillStyle = l; g.fillRect(0, 6.4, W0, 1.2); g.fillRect(0, 26.4, W0, 1.2); }
    /* iki yanda koç boynuzu kıvrımı */
    if (u.r) for (const s of [-1, 1]) { g.save(); g.translate(cx + s * (w / 2 + 13), cy); g.scale(s, 1); g.lineCap = 'round'; for (const [col, lw] of [['rgba(24,4,14,.9)', 4.2], [R[1], 1.9]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(-3, 0); g.bezierCurveTo(5, -9, 13, -6, 10, -1.5); g.bezierCurveTo(8.5, 1, 5.5, -.5, 7, -2.6); g.moveTo(-3, 0); g.bezierCurveTo(5, 9, 13, 6, 10, 1.5); g.bezierCurveTo(8.5, -1, 5.5, .5, 7, 2.6); if (u.r > 2) { g.moveTo(14, 0); g.lineTo(24, 0); } g.stroke(); } g.fillStyle = R[0]; g.beginPath(); g.moveTo(-6.5, 0); g.lineTo(-3, -3.6); g.lineTo(.5, 0); g.lineTo(-3, 3.6); g.fill(); g.restore(); }
    g.font = F; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (u.r > 1) { g.shadowColor = R[2]; g.shadowBlur = (u.r > 3 ? 11 : 7) * D; } g.strokeStyle = 'rgba(28,4,12,.95)'; g.lineWidth = 3.6; g.strokeText(u.ad, cx, cy + .5); const f = g.createLinearGradient(0, cy - 9, 0, cy + 9); f.addColorStop(0, '#ffffff'); f.addColorStop(.35, R[0]); f.addColorStop(1, R[1]); g.fillStyle = f; g.fillText(u.ad, cx, cy + .5); g.shadowBlur = 0; c._w = W0; c._h = H0; return this.rs[q] = c;
  },
  /** g: üst katman; x, y levhanın alt orta noktası */
  ciz(g, k, x, y, s = 1) { const c = this.levha(k); if (!c) return; const w = c._w * s, h = c._h * s; g.drawImage(c, x - w / 2, y - h, w, h); },
  /** sayfalarda gösterim */
  yaz(u, buy) { return `<span class="unv r${u.r}${buy ? ' buy' : ''}">${u.ad}</span>`; }
};

/* ---------- sayaçlar ---------- */
{
  const b = G.bossDown; G.bossDown = function (o) { const n = this.S.stat.boss, r = b.call(this, o); if (this.S.stat.boss > n) (this.S.stat.bk ||= {})[o.k] = 1; return r; };
  const sar = (C, f) => { const e = C.prototype.son; C.prototype.son = function (...a) { f(Etk.s, this, a); return e.apply(this, a); }; };
  sar(Yaris, (s, o) => { if (o.t < o.m[0]) s.yg = (s.yg || 0) + 1; }); sar(Yildiz, (s, o) => { s.yr = Math.max(s.yr || 0, o.n || 0); }); sar(Ocak, (s, o, a) => { if (a[1]) s.ot = (s.ot || 0) + 1; }); sar(Geyik, (s, o, a) => { if (a[0]) s.gt = (s.gt || 0) + 1; });
}

/* ---------- sayfa ---------- */
PAN.unvan = {
  ad: 'Unvanlar', st: 1, tabs: UNG,
  body(U_) {
    const S = G.S, s = U_.st, t = U_.tab, L = UNV.filter(u => u.g === t), T = Unvan.takili(); S.unvy = 0; const sec = this.sec(U_), var_ = Unvan.sahip(sec), giz = q => q.g === 'gizli' && !Unvan.sahip(q), n = Unvan.say(), top = UNV.filter(u => !u.vip).length, h = num(sec.h(S), 0, 1e12, 0), f = var_ && sec !== T ? Unvan.fark(sec.k) : null;
    return `<div class="unust"><span>${T ? Unvan.yaz(T, 1) : '<b>Unvan takılı değil</b>'}<small>${T ? Guc.kisa(T.o, 5) : 'Bir unvan seçip tak'}</small></span><span class="unsay"><b>${n} / ${top}</b><small>defterde · saldırı ve can +%${fmtOn(n * UNK)}</small></span></div>
<div class="unl">${L.map(u => { const v = Unvan.sahip(u), g = giz(u); return `<button data-a="unsec" data-v="${u.k}" class="${u === sec ? 'sel' : ''} ${v ? '' : 'yok'}" aria-pressed="${u === sec}">${g ? '<span class="unv r0">? ? ?</span>' : Unvan.yaz(u)}<small class="${u === T ? 'ust' : ''}">${u === T ? 'Takılı' : v ? 'Sende' : g ? 'Gizli' : u.n > 1 ? Sg.kisa(Math.min(u.n, num(u.h(S), 0, 1e12, 0))) + ' / ' + Sg.kisa(u.n) : 'Sende yok'}</small></button>`; }).join('')}</div>
<div class="det">${giz(sec) ? `<h4>Gizli unvan</h4><p>${sec.i}</p><p class="note">Koşulu ancak yerine getirince görünür.</p>` : `<h4>${sec.ad}</h4><p>${sec.s}${var_ && !sec.vip && Unvan.d[sec.k] > 1e6 ? `. <span class="note">${new Date(Unvan.d[sec.k]).toLocaleDateString('tr-TR')} günü kazandın.</span>` : ''}</p>${var_ || sec.n < 2 ? '' : `<span class="bar xp" style="height:9px"><u style="transform:scaleX(${clamp(h / sec.n, 0, 1).toFixed(3)})"></u></span><p class="note">${Sg.yaz(Math.min(h, sec.n))} / ${Sg.yaz(sec.n)}</p>`}${Guc.sat(sec.o)}`}${f ? `<p class="gf">Takınca SG <b>${Sg.yaz(f[0])}</b> → <b class="${f[1] >= f[0] ? 'up' : ''}">${Sg.yaz(f[1])}</b></p>` : ''}<div class="row">${var_ ? sec === T ? '<button class="btn sec" data-a="uncik">Çıkar</button><span class="cost">Şu an takılı</span>' : '<button class="btn gold" data-a="untak">Bu unvanı tak</button>' : sec.vip ? '<button class="btn" data-a="unvip">VIP sayfasını aç</button>' : ''}</div></div>
<div class="row"><button class="btn sec" data-a="ungor">${S.ug === 0 ? 'Başımın üstünde göster' : 'Başımın üstünde gizle'}</button><span class="note">${t === 'vip' ? 'VIP unvanları deftere sayılmaz, takınca katkı verir.' : 'Takılı unvan bütün katkısını verir, defterdekiler azar azar ekler.'}</span></div>`;
  },
  sec(U_) { const L = UNV.filter(u => u.g === U_.tab), T = Unvan.takili(); return L.find(u => u.k === U_.st['u_' + U_.tab]) || L.find(u => u === T) || L.find(u => Unvan.sahip(u)) || L[0]; },
  alt(U_) { const u = this.sec(U_), v = Unvan.sahip(u), h = clamp(num(u.h(G.S), 0, 1e12, 0) / u.n, 0, 1); return `<div class="alt">${u.g === 'gizli' && !v ? `<small>${u.i}</small>` : `<small>${Guc.kisa(u.o, 5)}</small>${v ? u === Unvan.takili() ? '<span class="gf">Takılı</span>' : '<button class="btn gold" data-a="untak">Tak</button>' : `<small class="ks">${u.s}</small>${u.n > 1 ? `<span class="bar xp"><u style="transform:scaleX(${h.toFixed(3)})"></u></span>` : ''}`}`}</div>`; },
  stage(U_) { const s = U_.st, u = this.sec(U_), g = u.g === 'gizli' && !Unvan.sahip(u); return [Stage.hero(G.pl.p), { h: 2.4, w: 1.8, c: UNR[u.r][1], yaw: .35 }, g ? '? ? ?' : u.ad, g ? 'gizli' : u.ad]; }
};
Unvan.fark = k => { const b = G.pl.ham; return b ? [Guc.guc(Guc.isle(b, G.pl.oz)), Guc.guc(Guc.isle(b, Guc.topla({ t: 'unvan', k })))] : [0, 0]; };
Object.assign(ACT, {
  unsec(v, U_) { U_.st['u_' + U_.tab] = v; UI.redraw(1); }, untak(v, U_) { const u = PAN.unvan.sec(U_); if (!Unvan.sahip(u)) return; Unvan.tak(u.k); Snd.fx('open', .7); UI.toast(u.ad + ' unvanı takıldı', 'good'); UI.redraw(1); Stage.fl = .5; },
  uncik() { Unvan.tak(''); UI.redraw(1); }, unvip() { UI.open('dukkan'); $('#panel .tabs [data-t="vip"]')?.click(); }, ungor() { G.S.ug = G.S.ug === 0 ? 1 : 0; G.save(); UI.redraw(); }, unvana() { UI.open('unvan'); }
});
