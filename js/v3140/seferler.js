'use strict';
// 3.14.0 • Eşik Nöbeti. Eski diyar, akın ve zindan kimliklerinin sırası korunur.
(() => {
  if (ACT.seferler) return;
  const ay = {
    k: 'ayyutan', ad: 'Ay Yutan', nin: 'Ay Yutan’ın', un: 'Eşiğin üstündeki karanlık',
    bi: 5, m: 'evren', sc: 3.25, lv: 55, can: 1.55, vur: 1.05, per: 1800, c: '#93bfff',
    sira: ['halka', 'atil', 'cizgi', 'yagmur', 'dalga'], fis: 1,
    ip: 'Halkadan sonra yana kaç. Işınlar sönünce yağmurdan çık.'
  };
  const kuyu = {
    k: 'yankikuyusu', ad: 'Yankı Kuyusu', bad: 'Çınaraz', nin: 'Çınaraz’ın',
    un: 'Yitik seslerin bekçisi', s: 'Her dalganın ardından gölgeler uyanır.',
    oz: 'akin', zk: 2, m: 'golge', sc: 2.4, lv: 76, ac: 62, can: 2.05, vur: 1.28,
    c: '#c7a2ff', t: ['#dad4ff', '#ae73ff'], ks: ['kormos'], us: 'kormos',
    sira: ['cizgi', 'dalga', 'yavru', 'halka', 'atil', 'yagmur'], yav: ['kormos', 'tazi'],
    ip: 'Dalga geçince gölgeleri birlikte indir. Halkadan sonra aynı yerde toplanma.',
    z: [LAY.kaya, '#b9a6d9', '#786c98', '#4c415c'], sis: [.05, .035, .085], hem: [.83, .74, 1], ses: .6
  };
  const j = DYRB.length, i = ZINB.length;
  // Dyr.ara(15) ile belirlenen yer. Açılışta araziyi yeniden tarama.
  DYRY[ay.k] = { x: -540, z: -23, r: 15 };
  DYRB.push(ay);
  ZINB.push(kuyu);
  Birlik.L.push(i);
  const bey = Dyr.bey;
  Dyr.bey = function (b) {
    const ids = bey.call(this, b);
    return b === ay.bi ? [...ids, j] : ids;
  };

  // Grup davetlerinde de aynı kademe kilidi uygulanır.
  const gir = Zindan.git;
  Zindan.git = function (id, k, ...rest) {
    if (id === i && !(Number.isInteger(k) && k >= 0 && k < 3 && Birlik.acik(i, k))) {
      UI.toast('Bu kademe henüz açılmadı.', 'warn');
      return;
    }
    return gir.call(this, id, k, ...rest);
  };

  // m bu haftanın üç hedefi, n tamamlanan hafta sayısı, sec seçili beceri yolu.
  // Veriyi okurken eski kayıtları değiştirme. Yeni haftada sadece hedefler yenilenir.
  function durum() {
    const d = G.S.sf314, h = haftaK();
    return {
      h, m: d?.h === h && Number.isInteger(d.m) ? d.m & 7 : 0,
      n: Number.isSafeInteger(d?.n) && d.n > 0 ? d.n : 0,
      sec: Number.isInteger(d?.sec) && d.sec >= 1 && d.sec <= 3 ? d.sec : 0
    };
  }
  function yaz(d) {
    const S = G.S, eski = S.sf314;
    S.sf314 = d;
    try { if (G.save(1) === true) return true; } catch (_) {}
    if (eski === undefined) delete S.sf314;
    else S.sf314 = eski;
    UI.toast('Sefer kaydedilemedi. Depolama alanını kontrol et.', 'warn');
    return false;
  }
  function ilerle(mask) {
    const d = durum();
    if ((d.m & mask) === mask) return;
    d.m |= mask;
    if (d.m === 7) d.n++;
    if (yaz(d)) UI.toast(d.m === 7 ? 'Eşik Nöbeti tamamlandı! Bir nişan kazandın.' : 'Eşik Nöbeti ilerledi.', 'good');
  }
  // Yerleşik ganimet işleyicisi zaferi kaydetmedikçe hedef sayılmaz.
  const dustu = Dyr.dustu;
  Dyr.dustu = function (b) {
    if (b.i !== j || b.B !== ay || !(b.mineF >= .02)) return dustu.call(this, b);
    const once = this.d.y[j] | 0;
    const sonuc = dustu.call(this, b);
    if (this.d.y[j] > once) ilerle(1);
    return sonuc;
  };
  const odul = Birlik.odul;
  Birlik.odul = function (r) {
    if (r.B !== kuyu || r !== Zindan.R || !r.son) return odul.call(this, r);
    const key = i + '.' + r.k, once = Zindan.d.y[key] | 0;
    const sonuc = odul.call(this, r);
    if (Zindan.d.y[key] > once && r.boss?.mineF >= .02) {
      ilerle(r.k === 2 && G.pl.alive && r.olu === 0 && r.t > 0 && r.t <= 180 ? 6 : 2);
    }
    return sonuc;
  };

  // Bu değişiklikler yalnızca etkin kuyu karşılaşmasında, dönüş değeri üstünde.
  const ham = Bec.ham;
  Bec.ham = function (s) {
    const b = ham.call(this, s), r = Zindan.R;
    if (!ZIN.on || r?.B !== kuyu || r.son || r.cikiyor) return b;
    switch (G.S.sf314?.sec) {
      case 1: return { ...b, mp: b.mp * .85 };
      case 2: return { ...b, cd: b.cd * .9 };
      case 3: return { ...b, k: b.k * 1.08, h: b.h * 1.08 };
      default: return b;
    }
  };

  const yollar = [['Yalın', 'Ek güç yok'], ['Nefes', 'Ruh bedeli −%15'], ['Akış', 'Bekleme −%10'], ['Yankı', 'Hasar ve şifa +%8']];
  const hedef = ['Ay Yutan’ı yen', 'Yankı Kuyusu’nu bitir', 'Yiğit’te ölmeden en çok 180 sn içinde bitir'];
  const uygun = () => G.started && G.S && G.pl?.alive && !Zindan.R;
  ACT.seferler = () => { if (G.started && G.S) UI.open('seferler'); };
  ACT.sfSec = v => {
    if (!uygun() || G.combat > 0 || !/^[0-3]$/.test(v)) return;
    const d = durum();
    if (d.sec !== +v && yaz({ ...d, sec: +v })) UI.redraw();
  };
  ACT.sfAy = () => {
    if (!uygun()) return;
    const engel = Kapi.engel();
    if (engel) return UI.toast(engel, 'warn');
    Dyr.git(j);
  };
  ACT.sfGir = v => {
    if (!uygun() || !/^[0-2]$/.test(v) || !Birlik.acik(i, +v)) return;
    Birlik.gir(i, +v);
  };
  ACT.sfGrup = () => UI.open('akin', 'grup');
  PAN.seferler = {
    ad: 'Seferler',
    body() {
      const d = durum(), yapti = k => !!(d.m & (1 << k));
      const tamam = hedef.filter((_, k) => yapti(k)).length, kilit = !uygun() || G.combat > 0;
      const zaman = Dyr.olu(j) ? Math.ceil(Dyr.kal(j) / 60) + ' dk sonra' : 'Ayakta';
      return `<h3>Eşik Nöbeti · ${tamam} / 3</h3>
<div class="det etk" style="--c:#eac784"><h4>Haftalık nişan · ${d.n} kazanıldı</h4>
${hedef.map((h, k) => `<p${yapti(k) ? ' style="color:#9ee6ac"' : ''}>${yapti(k) ? '✓' : '○'} ${h}</p>`).join('')}
<p class="note">Her dövüşte en az %2 hasar ver. Üç hedef bir nişan kazandırır. Hedefler pazartesi 03.00’te (TSİ) yenilenir.</p></div>
<h3>Dünya bossu · Ay Yutan</h3>
<div class="det etk" style="--c:${ay.c}"><h4>Erlik’in Eşiği · ${zaman}</h4>
<p>${ay.ip}</p><p class="note">Önerilen SG ${Sg.kisa(Dyr.oner(j))} · Tam ödül hakkı ${Dyr.gun(j)}</p>
<button class="btn gold" data-a="sfAy" ${uygun() ? '' : 'disabled'}>Ay Yutan’a git</button></div>
<h3>Grup akını · Yankı Kuyusu</h3>
<div class="det etk" style="--c:${kuyu.c}"><h4>Çınaraz · ${sev(kuyu.ac)}. seviyede açılır</h4>
<p>${kuyu.ip}</p><p>Grubunla gir veya yalnız girip gezginlerle savaş. Diğer akınlarla ortak tam ödül hakkı ${Birlik.hak()}.</p>
<button class="btn" data-a="sfGrup">Grubu düzenle</button></div>
<h3>Kuyudaki beceri yolu</h3>
<p class="note">${kilit ? 'Seçim için dövüşü ve zindanı bitir.' : 'Akından önce ücretsiz seç. Dört becerini de yalnızca kuyuda etkiler.'}</p>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px">${yollar.map(([ad, not], k) =>
`<button class="btn${d.sec === k ? ' gold' : ''}" style="height:auto;white-space:normal;display:block;padding:8px 3px" data-a="sfSec" data-v="${k}" aria-pressed="${d.sec === k}" ${kilit ? 'disabled' : ''}>${d.sec === k ? '✓ ' : ''}${ad}<br><small>${not}</small></button>`).join('')}</div>
<h3>Kademeyi seç</h3>
${ZINK.map(([ad], k) => {
  const acik = Birlik.acik(i, k), rekor = Zindan.d.r[i + '.' + k];
  return `<p><button class="btn gold" data-a="sfGir" data-v="${k}" ${!acik || !uygun() ? 'disabled' : ''}>${ad} · Gir</button>
<small>${acik ? 'SG ' + Sg.kisa(Birlik.oner(i, k)) + (rekor ? ' · Rekor ' + rekor + ' sn' : '') : G.S.lvl < kuyu.ac ? sev(kuyu.ac) + '. seviye gerekli' : 'Önce ' + ZINK[k - 1][0] + ' bitmeli'}</small></p>`;
}).join('')}`;
    }
  };
})();
