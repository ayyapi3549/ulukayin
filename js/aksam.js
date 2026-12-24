'use strict';
/* ==================== AKŞAM BULUŞMALARI ==================== */
/* Her gün Türkiye saatiyle 13.00 ve 21.00'de, günü belli bir buluşma. Ödülü günde bir kez tamdır; ikisinden birine
   yetişmek yeter. Nardugan'da 21.00 Sandık Gecesi'nindir, günün buluşması 21.15'e kayar. */
const AKH = ['ulu', 'bilgi', 'sandik', 'ulu', 'bilgi', 'sandik', 'ates'], AKG = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
ETUR.bilgi = { ad: 'Bilgi Taşı', ic: 'tomar', c: '#8fd8ff', s: 'On cümle. Doğruysa sol halkaya, yanlışsa sağ halkaya geç.', o: '45 tamgaya kadar, sandık. Gücün önemi yok' };
ETUR.ulu = { ad: 'Ulu Boss', ic: 'boss', c: '#ff7a5a', s: 'Dünyadaki herkes tek bir ulu bossa vuruyor. Kalabalık arttıkça canı da artar.', o: '45 tamgaya kadar, sandık' };
ETUR.ates = { ad: 'Oba Ocağı', ic: 'oba', c: '#ff9a4a', s: 'On dalga, tek ateş. Herkes aynı ocağı korur.', o: '45 tamgaya kadar, sandık. Obadaşınla %20 fazla' };
/** haftada kaç buluşmaya katılınca ne verilir */
const AKHF = [[3, [['yum', 1], ['tamga', 40]]], [5, [['mus', 2], ['toz', 10], ['tamga', 60]]]], AKN = 10;
const aksur = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ' sa ' + m + ' dk' : s < 600 ? esur(s) : m + ' dk'; };

const Aks = {
  t: 2, hb: 0,
  /** bu etkinlik diliminde buluşma var mı; e: on beş dakikalık dilim numarası */
  tur(e) { const q = e + 12, c = ((q % 96) + 96) % 96; if (c !== 52 && c !== 84 && c !== 85) return null; const k = AKH[((Math.floor(q / 96) + 4) % 7 + 7) % 7], n = Sen.gunu(e * EPER * 1000); return c === 52 ? k : c === 84 ? n ? 'sandik' : k : n && k !== 'sandik' ? k : null; },
  /** süren ya da sıradaki buluşma */
  sonraki(t = Date.now() / 1000) { for (let e = Math.floor(t / EPER), i = 0; i < 200; i++, e++) { const k = this.tur(e); if (k && t < e * EPER + ESUR) return { e, k, t: e * EPER, canli: t >= e * EPER, kal: t >= e * EPER ? e * EPER + ESUR - t : e * EPER - t }; } return null; },
  gunNo: (t = Date.now()) => new Date(t + 108e5).getUTCDay(),
  /** Türkiye saatini oyuncunun kendi saatiyle yazar */
  saat(h, m = 0) { const d = new Date(); d.setUTCHours(h - 3, m, 0, 0); return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); },
  get d() { const S = G.S; let d = S.aks; if (!d || typeof d !== 'object') d = S.aks = {}; const h = haftaK(); if (d.h !== h) { d.h = h; d.n = 0; d.al = 0; } for (const k of ['n', 'al', 'dog', 'top', 'enb']) d[k] = d[k] | 0; return d; },
  /** bugünün tam ödülü duruyor mu */
  hak() { return this.d.g !== gunK(); },
  /** oran 0..1: ne kadar iyi geçti; ek: çarpan */
  odul(k, oran, ek = 1) {
    oran = clamp(oran, 0, 1); const d = this.d, S = G.S; if (!this.hak()) { Etk.odul(k, Math.round((3 + 6 * oran) * ek), 2 + 3 * oran, .5 + oran, 0); return 0; }
    d.g = gunK(); d.n++; d.top++; Etk.odul(k, Math.round((18 + 27 * oran) * ek), 10 + 14 * oran, 2 + 4 * oran, 1 + Math.round(2 * oran)); this.sandik(oran); this.hafta(); UI.dirty = 1; G.save(1); return 1;
  },
  sandik(oran) { const S = G.S; setTimeout(() => { G.drop(oran > .75 ? [0, 24, 58, 16.5, 1.5] : [0, 48, 44, 7.5, .5], S.lvl, G.pl.pos); if (oran > .75) Dukkan.ver('mus', 1, 1); G.save(1); }, 1500); },
  hafta() { const d = this.d; for (const [i, [n, L]] of AKHF.entries()) if (d.n >= n && d.al <= i) { d.al = i + 1; setTimeout(() => { UI.banner('Bu hafta ' + n + ' buluşma', 'Hafta armağanın geldi'); Arma.ver(L, 'Akşam buluşmaları'); G.save(1); }, 3600); } },
  /** haber: on dakika kala, başlayınca Etk kendisi duyurur */
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 1; if (!G.started || G.S.q < 3 || !Gunce.haber('bul')) return; const a = this.sonraki(); if (!a || a.canli || this.hb === a.e || a.kal > 600 || a.kal < 60 || Arena.on || Kule.on || Zindan.on || Cine.on || !this.hak()) return; this.hb = a.e; UI.toast(ETUR[a.k].ad + ' ' + Math.round(a.kal / 60) + ' dakika sonra başlıyor', 'warn'); Snd.fx('quest', .6);
  },
  /** Bugün sayfasındaki büyük kart */
  kart() {
    const a = this.sonraki(); if (!a) return ''; const T = ETUR[a.k], s = new Date(a.t * 1000).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), bug = this.gunNo(a.t * 1000) === this.gunNo();
    return `<div class="aksk ${a.canli ? 'live' : ''}" style="--c:${T.c}"><i>${ic(T.ic)}</i><span><small>${a.canli ? 'Şu an sürüyor' : (bug ? 'Bugün ' : 'Yarın ') + s}</small><b>${T.ad}</b><small>${a.canli ? 'Bitmesine ' + esur(a.kal) : aksur(a.kal) + ' sonra'}${this.hak() || a.k === 'sandik' && Sen.acik() && !Sen.gece() ? '' : ' · bugünkü ödülünü aldın'}</small></span>${a.canli ? `<button class="btn gold" data-a="etkat" data-v="${a.k}">Katıl</button>` : '<button class="btn sec" data-a="tkac" data-v="takvim:bugun">Bak</button>'}</div>`;
  },
  /** Etkinlik sayfasındaki haftalık çizelge */
  cizelge() {
    const g = this.gunNo(), d = this.d, n = Sen.acik(), a = this.sonraki();
    return `<h3>Akşam buluşmaları</h3>${a?.canli ? '' : this.kart()}<p class="note">Her gün saat ${this.saat(13)} ve ${n ? this.saat(21, 15) : this.saat(21)}. İkisinden birine yetişmen yeter, tam ödül günde bir kezdir.${n ? ' Nardugan boyunca ' + this.saat(21) + ' Sandık Gecesi’nindir.' : ''}</p>
<div class="akh">${[1, 2, 3, 4, 5, 6, 0].map(i => { const T = ETUR[AKH[i]]; return `<div class="${i === g ? 'on' : ''}" style="--c:${T.c}"><small>${AKG[i]}</small>${ic(T.ic)}<b>${T.ad}</b></div>`; }).join('')}</div>
<div class="gir uc iki">${AKHF.map(([k, L], i) => `<div class="${d.al > i ? 'al' : ''}"><b>Haftada ${k} buluşma</b>${armK(L)}<small>${d.al > i ? 'Alındı' : Math.min(k, d.n) + ' / ' + k}</small></div>`).join('')}</div>`;
  },
  /** giriş satırı: kaç gerçek oyuncu var, sıradaki buluşma ne */
  canlilik() { const n = G.others.size, a = this.sonraki(); return (n ? 'Bu dünyada seninle birlikte ' + (n + 1) + ' oyuncu var.' : 'Bu dünyada şu an tek oyuncu sensin; çevrendeki ötekiler gezgin.') + (a ? a.canli ? ' ' + ETUR[a.k].ad + ' sürüyor.' : ' Sıradaki buluşma ' + new Date(a.t * 1000).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ', ' + ETUR[a.k].ad + '.' : ''); }
};

/* ---------- Bilgi Taşı ---------- */
/* [cümle, doğru mu, kısa açıklama] */
const BSOR = [
  ['Umay Ana, çocukları ve anneleri koruyan iyedir.', 1, 'Umay bereketin ve doğumun koruyucusudur.'], ['Erlik, göğün en üst katında oturur.', 0, 'Erlik yer altının hanıdır. Göğün üstünde Ülgen oturur.'], ['Tulpar, kanatlı bir attır.', 1, 'Yiğitlerin göğe uçan atıdır.'], ['Tepegöz’ün alnında tek gözü vardır.', 1, 'Adı da buradan gelir.'],
  ['Dede Korkut hikâyelerinde Tepegöz’ü Basat yener.', 1, 'Basat onu gözünden vurur.'], ['Dede Korkut davul çalar.', 0, 'Dede Korkut’un çalgısı kopuzdur.'], ['Kopuz, telli bir çalgıdır.', 1, 'Bağlamanın atası sayılır.'], ['Şahmeran’ın gövdesi yılandır.', 1, 'Başı insan, gövdesi yılandır. Yılanların şahıdır.'],
  ['Ergenekon’dan çıkarken Türklere yolu kurt gösterir.', 1, 'Destanda yol gösteren bozkurttur.'], ['Ergenekon’dan çıkmak için demir dağ eritilir.', 1, 'Dağ, körüklerle eritilip yol açılır.'], ['Orhun Yazıtları bugün Mısır’dadır.', 0, 'Moğolistan’da, Orhun Irmağı’nın yakınındadır.'], ['Orhun Yazıtları’nı Göktürkler diktirmiştir.', 1, 'Bilge Kağan ve Kül Tigin adına dikildiler.'],
  ['Nardugan yaz ortasında kutlanır.', 0, 'Kışın, geceler kısalmaya başlayınca kutlanır.'], ['Nevruz, baharın gelişini kutlar.', 1, '21 Mart’ta kutlanır.'], ['Hıdırellez mayıs ayında kutlanır.', 1, '5 Mayıs’ı 6 Mayıs’a bağlayan gece kutlanır.'], ['Kımız, kısrak sütünden yapılır.', 1, 'Bozkırın mayalı içeceğidir.'],
  ['Kamlar törenlerinde davul kullanır.', 1, 'Davul, kamın göğe çıkan bineği sayılır.'], ['Çadırın tepesindeki açıklığa tündük denir.', 1, 'Işık girer, ocağın dumanı oradan çıkar.'], ['Manas, Kırgızların destanıdır.', 1, 'Dünyanın en uzun destanlarından biridir.'], ['Köroğlu’nun atının adı Kırat’tır.', 1, 'Kırat, destanda Köroğlu kadar ünlüdür.'],
  ['Oğuz boyları on iki tanedir.', 0, 'Yirmi dört Oğuz boyu vardır.'], ['Oğuz Kağan’ın altı oğlu vardır.', 1, 'Gün, Ay, Yıldız, Gök, Dağ ve Deniz.'], ['Kutadgu Bilig’i Yusuf Has Hacib yazmıştır.', 1, 'Adı “mutluluk veren bilgi” demektir.'], ['Divânu Lugâti’t-Türk’ü Kaşgarlı Mahmud yazmıştır.', 1, 'İlk büyük Türkçe sözlüktür.'],
  ['On İki Hayvanlı Türk Takvimi’nde kedi yılı vardır.', 0, 'Sıçan, pars, at, koyun, köpek vardır; kedi yoktur.'], ['On İki Hayvanlı Türk Takvimi’nde at yılı vardır.', 1, 'Eski adıyla yund yılı.'], ['Simurg, dev bir balıktır.', 0, 'Simurg efsanevi bir kuştur. Zümrüdüanka da denir.'], ['Yada taşının yağmur yağdırdığına inanılırdı.', 1, 'Yadacılar onunla yağmur ve kar çağırırdı.'],
  ['Türk inanışında kayın kutlu bir ağaçtır.', 1, 'Oyunun adı da oradan gelir.'], ['Söylencede Ulu Kayın yeri göğe bağlar.', 1, 'Kökleri yer altında, dalları göktedir.'], ['Yelbegen, çok başlı bir devdir.', 1, 'Altay masallarında ayı yemeye çalışır.'], ['Karakura, uyuyanın üstüne çöken bir varlıktır.', 1, 'Karabasan da denir.'],
  ['Kangal, bir at cinsidir.', 0, 'Kangal, sürüyü koruyan bir köpektir.'], ['Ahal Teke, bir at cinsidir.', 1, 'Parlak tüyüyle bilinen Türkmen atı.'], ['Van kedisinin iki gözü ayrı renkte olabilir.', 1, 'Biri mavi, biri kehribar olabilir.'], ['Cirit, at üstünde oynanır.', 1, 'Atlılar birbirine değnek atar.'],
  ['Balbal, taş bir anıttır.', 1, 'Mezarların çevresine dikilirdi.'], ['Turna, Türk kültüründe uğursuz sayılır.', 0, 'Turna uğurun ve sevginin kuşudur.'], ['Türk söylencesinde Ay’a “Ay Dede” denir.', 1, 'Güneş’e de Gün Ana denir.'], ['Tuğ, savaşta yenilen bir yemektir.', 0, 'Tuğ, at kılından sancaktır. Kağanlığı gösterir.'],
  ['Alp, eski Türkçede yiğit demektir.', 1, 'Alp Er Tunga’nın adında da geçer.'], ['Kurultay, bir kılıç türüdür.', 0, 'Kurultay, beylerin toplanıp karar aldığı meclistir.'], ['Yılkı, serbest dolaşan at sürüsüdür.', 1, 'Oyunda da kementle yakalarsın.'], ['Bozkurt destanı, balıkçıların destanıdır.', 0, 'Göktürklerin türeyiş destanıdır.'],
  ['Aynı eşyadan üç tane birleşince bir üst nadirliğe çıkar.', 1, 'Güç bölümündeki Birleştir sayfasında yapılır.'], ['Demircide dövme tutmazsa eşya kırılır.', 0, 'Kırılmaz. Çubuk dolar, dolunca kesin tutar.'], ['Gök Kulesi kırk beş kattır.', 1, 'Dokuz gök, her birinde beş kat.'], ['Kızıl Ada’da sekiz boss vardır.', 1, 'Alabaş’tan Karaş Han’a kadar.'],
  ['En yüksek seviye 100’dür.', 0, 'Seviye 1000’e kadar çıkar.'], ['Boss halka çizince dibine girmek seni korur.', 1, 'Halkanın ortası boştur.'], ['Yaycı, kılıçla dövüşür.', 0, 'Yaycı uzaktan ok atar. Kılıç Alp’indir.'], ['Kam, asa kullanır.', 1, 'Yıldırımı da asasıyla çağırır.'],
  ['Saat bossu günde yalnız bir kez uyanır.', 0, 'Her saat başı uyanır. Değerli ödülü günde üç kezdir.'], ['Ata Sınavı elli beş basamaktır.', 1, 'Her basamakta bir öncekinden güçlü boss bekler.'], ['Şahmeran, saat bosslarından biridir.', 1, 'Ötekiler Tepegöz ve Erlik.'], ['Göllerde balık tutulur.', 1, 'Kıyıya yaklaşınca olta düğmesi çıkar.'],
  ['Zindana tek başına inilebilir.', 1, 'İstersen dostlarınla, istersen gezginle.'], ['Oba ateşinin hedefi her hafta yenilenir.', 1, 'Pazartesi günü baştan başlar.'], ['Uçarken de kılıç sallayabilirsin.', 0, 'Dövüşmek için inmen gerekir.'], ['Yumurtadan yoldaş çıkar.', 1, 'Yanındaki yavru sana güç verir.']
];
/** tohumdan on soru: beşi mutlaka yanlış cümle olmaz ama en az üçü yanlıştır */
function bsec(t) { const r = mulberry(t >>> 0), K = L => L.map(q => [r(), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]), n = 3 + Math.floor(r() * 3); return K([...K(BSOR.filter(q => !q[1])).slice(0, n), ...K(BSOR.filter(q => q[1])).slice(0, AKN - n)]); }

class Bilgi {
  constructor(e, canli) {
    this.k = 'bilgi'; this.ac = Date.now(); this.canli = canli; this.e = e; this.t0 = canli ? ebas(e) : Date.now() / 1000; this.bas = canli ? 20 : 7; this.per = canli ? 24 : 16; this.cev = canli ? 15 : 10; this.S = bsec(canli ? hashStr('bilgi' + e) : rnd() * 4e9); this.i = -1; this.n = this.kat = 0; this.se = null; this.kl = 0; this.r = 4;
    /* şehrin açık meydanı; oyuncu dışa bakar, taş karşısında, halkalar iki yanında */ const m = this.m = { x: -21, z: -52 }, a = this.a = Math.atan2(m.x, m.z), fx = Math.sin(a), fz = Math.cos(a), C = G.cam; this.C = [{ x: m.x - fz * 4.5, z: m.z + fx * 4.5, c: '#ff6a5a', ad: 'YANLIŞ' }, { x: m.x + fz * 4.5, z: m.z - fx * 4.5, c: '#4ae0c8', ad: 'DOĞRU' }]; this.kam = [C.dist, C.pitch]; C.dist = Rn.h > Rn.w ? 13 : 10; C.pitch = .4; this.g = new THREE.Group(); G.scene.add(this.g);
    if (!Bilgi.g) { const b = new GB(); b.add(rockGeo(61, 3), { p: [0, .25, 0], s: [1.9, .55, 1.5], c: '#a89880', tx: [LAY.kaya, 0, .4] }); b.add(box(), { p: [0, 2.3, 0], r: [0, 0, .015], s: [1.5, 4.2, .62], c: '#c8bca8', c2: '#8a7c6a', tx: [LAY.kaya, 0, .35], ao: .4 }); b.add(cyl(1, 1, 24), { p: [0, 4.4, 0], r: [PI / 2, 0, 0], s: [.75, .62, .75], c: '#c8bca8', tx: [LAY.kaya, 0, .35] }); for (const z of [-.33, .33]) { b.add(torus(.045, 30), { p: [0, 4.45, z], s: .48, c: '#e3b04b', e: .7 }); for (let i = 0; i < 4; i++) b.add(box(), { p: [0, 3.35 - i * .62, z], r: [0, 0, (i % 2 ? -1 : 1) * .5], s: [.62, .07, .05], c: '#8fd8ff', e: 1.4 }); } Bilgi.g = b.build(); Bilgi.h = new THREE.RingGeometry(.93, 1, 72).rotateX(-PI / 2); Bilgi.d = new THREE.CircleGeometry(.93, 60).rotateX(-PI / 2); }
    const tx = m.x + fx * 8, tz = m.z + fz * 8, y = walkH(tx, tz), t = this.tas = new THREE.Mesh(Bilgi.g, World.pm); t.castShadow = t.receiveShadow = true; t.position.set(tx, y - .1, tz); t.rotation.y = a; this.g.add(t);
    this.H = this.C.map(c => { const o = new THREE.Group(), h = walkH(c.x, c.z) + .14, mk = a => new THREE.MeshBasicMaterial({ color: new THREE.Color(c.c).multiplyScalar(1.6), transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }), R = new THREE.Mesh(Bilgi.h, mk(.95)), D = new THREE.Mesh(Bilgi.d, mk(.16)); R.scale.setScalar(this.r); D.scale.setScalar(this.r); R.renderOrder = D.renderOrder = 4; o.add(R, D); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.yazi(c.ad, c.c), transparent: true, depthWrite: false, fog: false })); sp.scale.set(4.4, 1.1, 1); sp.position.y = 1.8; o.add(sp); o.position.set(c.x, h, c.z); this.g.add(o); return { o, R, D, sp }; });
    UI.tp(m.x - fx * 8, m.z - fz * 8); setTimeout(() => { if (Etk.on !== this) return; const p = G.pl; if (p.ride) p.setRide(0); p.ry = a; G.cam.yaw = a; G.cam.snap = 1; }, 520); this.kutu('Bilgi Taşı uyandı', 'Cümle doğruysa soldaki, yanlışsa sağdaki halkaya geç. Aşağıdaki düğmeler de seni götürür.', 0);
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
    if (dist2(P.x, P.z, this.m.x, this.m.z) > 70 && !Rn.black_ && (this.uz = (this.uz || 0) + dt) > 4) { UI.toast('Taştan uzaklaştın'); return this.son(); }
    if (T < 0) { Etk.yaz('Bilgi Taşı', 'Başlamasına ' + Math.ceil(-T) + ' saniye', -T / this.bas); this.se = this.hal(); this.sec(this.se); return; } const i = Math.floor(T / this.per), u = T - i * this.per; if (i >= AKN) return this.son();
    if (i !== this.i) { this.i = i; this.kl = 0; this.sn = 9; this.kutu(this.S[i][0], ''); Snd.fx('quest', .7); const t = this.tas.position; Fx.ring(V3(t.x, t.y + .2, t.z), 5, '#8fd8ff', .8); Fx.burst(V3(t.x, t.y + 3, t.z + .5), 22, '#8fd8ff', { v: 4 }); }
    if (u < this.cev) { const h = this.hal(), k = Math.ceil(this.cev - u); if (h !== this.se) { this.se = h; this.sec(h); } if (k < 4 && k !== this.sn) { this.sn = k; Snd.fx('ui', 1.2); } Etk.yaz('Soru ' + (i + 1) + ' / ' + AKN, this.n + ' doğru · ' + k + ' saniye', 1 - u / this.cev); return; }
    if (!this.kl) this.kilit(); Etk.yaz('Soru ' + (i + 1) + ' / ' + AKN, this.n + ' doğru · sıradaki ' + Math.ceil(this.per - u) + ' sn', 1 - (u - this.cev) / (this.per - this.cev));
  }
  kilit() {
    this.kl = 1; const [, d, s] = this.S[this.i], o = this.se === d, c = this.C[d], y = walkH(c.x, c.z); if (this.se !== null) this.kat++; let b = 0; for (const q of G.others.values()) if (dist2(q.pos.x, q.pos.z, c.x, c.z) < this.r + .6) b++; if (o) { this.n++; if (this.canli) Aks.d.dog++; }
    this.kutu((d ? 'Doğru. ' : 'Yanlış. ') + s, (this.se === null ? 'Halkaya yetişemedin' : o ? 'Bildin' : 'Bu kez olmadı') + (b ? ' · ' + b + ' oyuncu daha bildi' : ''), 1); $('#bil').classList.toggle('iyi', o); Fx.pillar(V3(c.x, y, c.z), this.r * .7, 12, c.c, 1.2); Fx.ring(V3(c.x, y + .1, c.z), this.r + 2, c.c, .7); Snd.fx(o ? 'rare' : 'hurt', o ? .8 : .4); if (o) Fx.float(V3(G.pl.pos.x, G.pl.pos.y + 2.4, G.pl.pos.z), 'Doğru', '#8ff0d8', 1.1); if (this.canli) Net.set({ bt: [this.e, this.n] });
  }
  hedef() { return this.se === null && !this.kl && this.i >= 0 ? null : null; }
  son() {
    const n = this.n, d = Aks.d; if (this.kat < (this.canli ? 2 : 1)) { UI.toast('Bilgi Taşı sustu'); return false; } let en = null; if (this.canli) { d.enb = Math.max(d.enb, n); for (const p of Net.peers.values()) { const q = p.d.bt, o = G.others.get(p.id); if (o && Array.isArray(q) && q[0] === this.e) { const v = num(q[1], 0, AKN, 0) | 0; if (v > (en?.v ?? n)) en = { v, ad: o.name }; } } }
    UI.banner(n + ' / ' + AKN + ' doğru', en ? 'Bugünün bilgesi ' + en.ad + ', ' + en.v + ' doğru' : n === AKN ? 'Taş sana boyun eğdi' : n > 6 ? 'Bilge sayılırsın' : 'Dede Korkut’u bir daha dinle'); Snd.fx('win'); if (this.canli) Aks.odul('bilgi', n / AKN); else Etk.odul('bilgi', Math.ceil(n * .8), n * .4, n * .12, 0); return false;
  }
  bitir() { clearTimeout(this.gz); $('#bil').hidden = true; [G.cam.dist, G.cam.pitch] = this.kam; $('#hud').classList.remove('bilh'); if (G.way?.bil) G.way = null; if (this.canli) Net.set({ bt: null }); this.g.removeFromParent(); for (const h of this.H) { h.R.material.dispose(); h.D.material.dispose(); h.sp.material.map.dispose(); h.sp.material.dispose(); } }
}

/* ---------- Ulu Boss ---------- */
/** o saat başı bosslarının uğramadığı meydan ve o günün bossu; herkes aynısını bulur */
const uluYer = e => { const h = Math.floor(ebas(e) / BP), k = [Saat.k(h), Saat.k(h + 1)]; return ARENAS.find(a => !k.includes(a.k)) || ARENAS[0]; }, uluKim = e => ADAB[3 + (Math.floor((ebas(e) + 10800) / 86400) % 5)];
class UluBoss extends Boss {
  constructor(e, A, q) { const sc = q.sc * 1.22; super(q.k, e, 0, { B: Object.assign({ bi: 5 }, q, { ad: 'Ulu ' + q.ad, sc, r: bossR(q.m) * sc * 1.05 }), A: { x: A.x, z: A.z, r: A.r } }); this.ulu = 1; this.mlv = G.S.lvl; if (q.t) this.b.u.uTint.value.set(q.t[0]); }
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
    const P = G.pl.pos, A = this.A, kal = this.sure - (Date.now() / 1000 - this.t0); if (Rn.black_) return; if ((this.bek -= dt) > 0) return; let b = this.b; if (!b) { b = this.b = new UluBoss(this.canli ? this.e : -1 - (rnd() * 1e6 | 0), A, this.q); this.ML = [b]; UI.banner(b.name, 'Herkes aynı cana vuruyor', 'boss'); Snd.fx('roar'); Fx.pillar(b.pos, 5, 30, b.col, 1.8); }
    const v = b.update(dt); if (!v) { b.yok = 1; return this.son(1); } if (!b.alive) { Etk.yaz(b.name, 'Devrildi', 0); return; } if ((this.bt -= dt) <= 0) { this.bt = .4; if (b.kir && this.canli) { b.kir = 0; Net.set({ ub: [this.e, +b.mineF.toFixed(4)] }); } }
    if (kal <= 0) { UI.banner(b.name + ' göğe çekildi', 'Canının %' + Math.round((1 - b.fr) * 100) + ' kadarı gitti'); return this.son(0); } if (dist2(P.x, P.z, A.x, A.z) > 130 && G.pl.alive && (this.uz = (this.uz || 0) + dt) > 5) { UI.toast('Ulu bosstan uzaklaştın'); return this.son(0); }
    const n = b.kisi(); Etk.yaz(b.name, (n > 1 ? n + ' yolcu vuruyor · ' : '') + 'Payın %' + Math.round(Math.min(1, b.mineF) * 100) + ' · ' + esur(kal), b.fr);
  }
  hedef() { return this.b?.alive ? this.b.pos : this.A; }
  son(old) {
    const b = this.b; if (!b) return false; const f = Math.min(1, b.mineF); if (f < .03) { if (old) UI.toast('Ödül için en az %3 hasar gerekir'); return false; } const o = old ? .7 + .3 * Math.min(1, f * 2.2) : .45 * (1 - b.fr); if (old) { UI.banner(b.name + ' devrildi', b.kisi() > 1 ? b.kisi() + ' yolcu birlikte yendiniz' : 'Tek başına devirdin'); Muz.zafer(); }
    if (this.canli) { Aks.odul('ulu', o); if (old) { G.S.stat.ulu = (G.S.stat.ulu | 0) + 1; Bugun.say('boss'); } } else Etk.odul('ulu', Math.round(9 * o), 5 * o, 1.4 * o, 0); return false;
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
    this.alev(dt); const P = G.pl.pos, E = this.esler(), kal = this.sure - (Date.now() / 1000 - this.t0), n = E.length; if ((this.bt -= dt) <= 0) { this.bt = .3; this.duyur(); } if (n > (this.es | 0)) UI.toast('Ocakta ' + (n + 1) + ' yolcu var', 'good'); this.es = n; if (n) this.enk = Math.max(this.enk | 0, n);
    let y = 0; for (const [, q] of E) { y = Math.max(y, num(q[1], 0, this.en, 0) | 0); const h = num(q[2], 0, 1, 1); if (q[1] >= this.dal && h < this.hp - .04) this.hp -= dt * .15; }
    for (let i = this.ML.length - 1; i >= 0; i--) { const m = this.ML[i]; if (m.alive) m.oran(); if (!m.alive || !G.mobs.includes(m)) { this.ML.splice(i, 1); continue; } if (dist2(m.pos.x, m.pos.z, this.pos.x, this.pos.z) < m.r + 3.6) this.hp -= dt * .0055 * (m.el ? 3 : 1); }
    if (this.hp <= 0) { this.alive = false; UI.banner('Ocak söndü', this.dal > 1 ? this.dal - 1 + ' dalgayı durdurdunuz' : 'Bir dahaki sefere'); Snd.fx('die'); return this.son(this.dal - 1, 0); } if (kal <= 0) { UI.banner('Süre doldu', 'Ateş hâlâ yanıyor'); return this.son(this.ML.length ? this.dal - 1 : this.dal, 0); }
    if (dist2(P.x, P.z, this.pos.x, this.pos.z) > 95 && this.t > 3 && G.pl.alive && !Rn.black_ && (this.uz = (this.uz || 0) + dt) > 6) { UI.toast('Ocaktan uzaklaştın'); return this.son(this.dal - 1, 0); }
    if (y > this.dal && !this.ML.length) { this.dal = y - 1; this.salla(); } else if (!this.ML.length) { if (this.dal >= this.en) { UI.banner('Ateş sönmedi', 'On dalganın onu da durdu'); Muz.zafer(); return this.son(this.en, 1); } this.bw -= dt; if (this.bw <= 0) this.salla(); }
    Etk.yaz(this.dal ? this.dal + '. dalga / ' + this.en : 'Hazırlan', (this.ML.length ? this.ML.length + ' düşman' : 'Sıradaki dalga geliyor') + (n ? ' · ' + (n + 1) + ' yolcu' : '') + ' · ' + esur(kal), this.hp);
  }
  salla() {
    if (this.dal) this.hp = Math.min(1, this.hp + .05); this.dal++; this.bw = 2.6; const d = this.dal, r = mulberry(hashStr('oc' + this.e + ':' + d)), n = 3 + Math.ceil(d * .5), K = MOBS_BY[this.bi], lv = clamp(G.S.lvl - 1 + Math.floor(d / 4), 1, LVEN), a0 = r() * TAU, ulu = d === this.en || d === Math.ceil(this.en / 2); this.HL = [];
    const koy = (o, a, R, j) => { const x = this.pos.x + Math.cos(a) * R, z = this.pos.z + Math.sin(a) * R, m = new AtesMob(Object.assign({ lv, x, z, hostile: 1 }, o), this, j); G.mobs.push(m); this.ML.push(m); this.HL.push(m); Fx.pillar(V3(x, walkH(x, z), z), .8, 5, '#ff6a2a', .7); };
    for (let i = 0; i < n; i++) koy({ k: K[Math.min(2, Math.floor(r() * (1 + d * .35)))] }, a0 + (i % 3) * TAU / 3 + (r() - .5) * .7, 24 + r() * 6, i); if (ulu) koy({ k: K[2], sc: 1.7, el: 'ocak', ad: d === this.en ? 'Yağmacı Hanı' : 'Yağmacı Başı' }, a0 + 1, 28, 20);
    UI.banner(d === this.en ? 'Son dalga' : d + '. dalga', ulu ? 'Başlarında bir ulu var' : '', 'rg'); Snd.fx('roar', .4); this.bt = 0;
  }
  son(n, tam) { n = clamp(n, 0, this.en); const ob = Oba.cev().some(o => dist2(o.pos.x, o.pos.z, this.pos.x, this.pos.z) < 100); if (n > 0) { if (this.canli) { Aks.odul('ates', n / this.en, ob ? 1.2 : 1); Oba.puanla(n * 6); if (tam) G.S.stat.ates = (G.S.stat.ates | 0) + 1; if (ob) setTimeout(() => UI.toast('Obadaşınla korudun, tamga %20 fazla', 'good'), 900); } else Etk.odul('ates', Math.round(9 * n / this.en), n * .8, n * .25, 0); } return false; }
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
  const E = PAN.etkin, eb = E.body; E.body = function (U_) { const h = eb.call(this, U_); return U_.tab === 'takvim' ? h.replace('<h3>Sıradakiler</h3>', Aks.cizelge().replace(/\$/g, '$$$$') + '<h3>Sıradakiler</h3>') : h; };
  const bl = Bugun.liste; Bugun.liste = function () { const L = bl.call(this), a = Aks.sonraki(), n = Sen.acik() && a?.k === 'sandik'; if (a) L.splice(1, 0, { ic: ETUR[a.k].ic, ad: 'Akşam buluşmasına katıl', s: ETUR[a.k].ad + (a.canli ? ' sürüyor, ' + esur(a.kal) + ' kaldı' : ', ' + aksur(a.kal) + ' sonra'), p: 10, v: !Aks.hak() || (n && Sen.gece()), b: a.canli ? 'Katıl' : 'Bak', a: a.canli ? 'etkat' : 'tkac', x: a.canli ? a.k : 'etkin:takvim', ac: a.canli }); return L; };
  const bp = Bugun.sayfa; Bugun.sayfa = function () { return Aks.kart() + bp.call(this); };
  const en = UI.enter; UI.enter = function () { const r = en.call(this), b = $('#bil'); if (b && !b._k) { b._k = 1; for (const q of $$('button', b)) { q.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); Etk.on?.git?.(+q.dataset.v); }); q.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') Etk.on?.git?.(+q.dataset.v); }); } } return r; };
}
UNV.push({ k: 'bilge', g: 'etkin', r: 2, ad: 'Bilge', s: 'Bilgi Taşı’nda 60 soruyu doğru bil', n: 60, h: S => S.aks?.dog || 0, o: { rh: 6, atk: 2 } }, { k: 'aksam', g: 'etkin', r: 3, ad: 'Akşam Yıldızı', s: '15 akşam buluşmasına katıl', n: 15, h: S => S.aks?.top || 0, o: { hp: 5, atk: 3 } }, { k: 'uluav', g: 'savas', r: 4, ad: 'Ulu Avcısı', s: '10 Ulu Boss devir', n: 10, h: S => S.stat?.ulu || 0, o: { atk: 7, crit: 1 } });
/* akşam buluşmaları da kanat teleği verir (telek sayacı ganimet.js'te) */
for (const k in KANK) for (const e of KANK[k].e || []) if (['bilgi', 'sandik', 'ulu', 'ates'].includes(e)) ETUR[e].o += ' · ' + yuz(KANK[k].o) + ' ' + susOf('kanat', k).ad;
