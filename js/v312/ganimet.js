'use strict';
/* ==================== GANİMET: sınıf takımları, ulu eşyalar, kanatlar ==================== */
/* Bunların hiçbiri satılmaz. Hepsi boss, zindan ve etkinlikten düşer; olasılık ekranda yazar,
   şans gülmezse sayaç dolunca kesin gelir. Kayıttaki yeri S.gnm. */

/* ---------- sınıf takımları: beş parça, dördü takılınca imza beceri değişir ---------- */
/* b: Kızıl Ada ve dünya bosslarından, z: zindan sandığından */
const TKM = {
  alp: { b: { ad: _t('lpw6o2k', 'Kara Dağ'), o: { hp: 5, def: 6 }, bi: 2, y: [_t('to3fjrz', 'Yıkılmaz'), _t('jol10di', 'Gök Kalkanı %50 daha uzun sürer.')] }, z: { ad: _t('g3zk2pk', 'Boz Kasırga'), o: { atk: 4, crit: 2 }, bi: 1, y: [_t('vlnq5v9', 'Ardıl Yel'), _t('lzextn9', 'Kasırga’nın ardından %60 güçte bir tur daha döner.')] } },
  yayci: { b: { ad: _t('v15sbpz', 'Simurg Avcısı'), o: { atk: 4, kh: 8 }, bi: 3, y: [_t('ccbicvs', 'Alev Kanat'), _t('6l84vvr', 'Simurg Oku %25 daha güçlü vurur, %25 daha çabuk dolar.')] }, z: { ad: _t('58wy4qq', 'Yel Sadağı'), o: { crit: 3, spd: 3 }, bi: 0, y: [_t('7jsbf9l', 'İkinci Gerim'), _t('htnwcn0', 'Üç Ok’un ardından %60 güçte üç ok daha çıkar.')] } },
  kam: { b: { ad: _t('fn8baqi', 'Gök Davulu'), o: { hp: 5, rh: 25 }, bi: 1, y: [_t('d40uolo', 'Çift Tokmak'), _t('pcpm4r6', 'Davul Dalgası’nın ardından %60 güçte bir dalga daha yayılır.')] }, z: { ad: _t('w4s6ub0', 'Ata Ocağı'), o: { atk: 5, bk: 3 }, bi: 2, y: [_t('axbuy18', 'Uyanan Atalar'), _t('m7op1op', 'Ata Ruhu 20 saniye kalır, %25 daha güçlü vurur.')] } },
  boru: { b: { ad: _t('harh585', 'Dolunay Sürüsü'), o: { atk: 4, em: 2 }, bi: 3, y: [_t('xnk5v4n', 'Uzun Gece'), _t('15fohhh', 'Bozkurt biçimi 18 saniye sürer.')] }, z: { ad: _t('9y2njil', 'Gölge Pençe'), o: { crit: 2, spd: 4 }, bi: 0, y: [_t('55dx8dg', 'Av Kokusu'), _t('qy7cscg', 'Atılış %40 daha çabuk dolar, %30 daha güçlü vurur.')] } }
};
const TKN = { b: 26, z: 20 }, TKO = { b: 6, z: [6, 8, 11], d: 16 };

/* ---------- ulu eşyalar: sınıf başına iki tane ---------- */
const ULU = {
  alp: [{ k: 'aybolen', s: 'silah', ad: _t('2xzqgb8', 'Ay Bölen'), y: _t('307bea4', 'Yarma’dan sonraki ilk vuruşun kesin kritik olur.'), soz: _t('jdxtir0', 'Bir gece ay ikiye ayrıldı. Yarısı göğe döndü, yarısı kına girdi.') }, { k: 'tasyurek', s: 'zirh', ad: _t('tc202aw', 'Taş Yürek'), y: _t('9y07b19', 'Canın %35’in altına inince 4 saniyelik kalkan açılır. 45 saniyede bir.'), soz: _t('agj8ado', 'Giyenin göğsünde dağ atar.') }],
  yayci: [{ k: 'turnateli', s: 'silah', ad: _t('51o8nkv', 'Turna Teli'), y: _t('lsl99wx', 'Her altıncı vuruşun yakındaki üç düşmana da seker.'), soz: _t('i2zv4hw', 'Kirişi turna sürüsünün gölgesinden eğrildi.') }, { k: 'sahin', s: 'baslik', ad: _t('7bipi9o', 'Şahin Gözü'), y: _t('xt5iuk6', 'Geri Sekme’den sonra 4 saniye boyunca %25 daha güçlü vurursun.'), soz: _t('nd3y0qi', 'Bulutun üstünden tarladaki fareyi görür.') }],
  kam: [{ k: 'umaydali', s: 'silah', ad: _t('j544ll5', 'Umay’ın Dalı'), y: _t('9pfulkx', 'Becerilerin değdiği her düşman canının %1’ini geri verir, saniyede en çok %4.'), soz: _t('py62aek', 'Kesilmedi, kendi düştü. Hâlâ yapraklanır.') }, { k: 'boncuk', s: 'tilsim', ad: _t('5bs97sr', 'Dokuzuncu Boncuk'), y: _t('swofc48', 'Her dokuzuncu becerin ruh harcamaz ve hemen yeniden dolar.'), soz: _t('9587hal', 'Sekizi göğü sayar, dokuzuncusu seni.') }],
  boru: [{ k: 'asenadisi', s: 'silah', ad: _t('4h0yk0k', 'Asena’nın Dişi'), y: _t('be9rxw5', 'Canı %30’un altındaki düşmana %30 daha güçlü vurursun.'), soz: _t('wn2qeyk', 'Dişi kurdun emzirdiği ele geçer, başkasını ısırır.') }, { k: 'tasma', s: 'tilsim', ad: _t('tg97br7', 'Dolunay Tasması'), y: _t('0czteyi', 'Bozkurt iken devirdiğin her düşman biçimini 1,5 saniye uzatır.'), soz: _t('e5jw7b9', 'Kapatıldığı gece sürünün sesi hiç kesilmez.') }]
};
const ULUN = 140, /* ada ve zindan, dünya bossu */ ULO = { a: .4, d: .8 };

/* ---------- kanatlar: o yüzde olasılık, n kesin gelen telek ---------- */
const KANK = {
  turna: { o: .8, n: 90, y: _t('57wj61i', 'Gök Yarışı, Yıldız Yağmuru, Bilgi Taşı ve Sandık Gecesi'), e: ['yaris', 'yildiz', 'bilgi', 'sandik'] }, zumrut: { o: .8, n: 90, y: _t('opljgp0', 'Ocak Savunması, Altın Geyik, Göç Kervanı, Ulu Boss ve Oba Ocağı'), e: ['ocak', 'geyik', 'kervan', 'ulu', 'ates'] },
  gokk: { o: .4, n: 130, y: _t('a9llfbh', 'Tepegöz ve Şahmeran') }, erlikk: { o: .4, n: 90, y: _t('qpzyti9', 'Erlik Han') }, kork: { o: .4, n: 130, y: _t('mucqeje', 'zindanların Yiğit kademesi') }, karask: { o: .2, n: 240, y: _t('a3afji5', 'Kızıl Ada’da Yutpa ve Karaş Han') }
};
const KHAK = 5, KBIR = 20, yuz = v => _yz((+v.toFixed(1)).toLocaleString(YER));

const Gan = {
  T: { yurek: 0, dal: 0, dalT: 0, sahin: 0, vur: 0, bec: 0 },
  get d() {
    const S = G.S; let d = S.gnm; if (d && d._ok) return d; const yeni = !d || typeof d !== 'object'; if (yeni) d = S.gnm = {};
    for (const k of ['t', 'u', 'tl', 'hk', 'kz']) if (!d[k] || typeof d[k] !== 'object') d[k] = {}; d.us = num(d.us, 0, 999, 0); Object.defineProperty(d, '_ok', { value: 1 }); if (yeni) this.goc(S, d); return d;
  },
  /** eski kayıtlar: kazanılmış hiçbir şey kaybolmaz */
  goc(S, d) {
    const h = S.dk && typeof S.dk === 'object' ? (S.dk.sah ||= {}) : null;
    if (S.wing) { if (h) { h['kanat:turna'] = 1; h['kanat:erlikk'] = 1; } if (S.wst === 1 || S.wst === 2) { if (h) (S.dk.tak ||= {}).kanat ||= S.wst === 1 ? 'turna' : 'erlikk'; S.wst = 0; } else if (S.wst !== 9) S.wst = 0; }
    else if (S.q > 4) { S.wing = 1; S.wst = 0; d.ar = 1; } if (S.ada?.kn) d.tl.karask = Math.min(KANK.karask.n - 1, S.ada.kn * 2); if (S.q > 14) d.on = 1;
  },
  /** göçten doğan armağanlar oyun açılınca verilir */
  acilis() { const d = this.d; if (d.ar) { delete d.ar; setTimeout(() => { UI.banner(_t('i4qa684', 'Bahar Kanadı senin'), _t('9pk0ss8', 'İlk kanat artık herkese armağan. Atlayıp basılı tutunca süzülürsün')); Snd.fx('rare'); }, 5200); } if (d.on) { delete d.on; setTimeout(() => this.uluVer(0, 4), 9000); } },

  /* ---------- takım ---------- */
  T_: c => TKM[c || G.S.cls], U_: c => ULU[c || G.S.cls],
  sayim(eq = G.S.eq) { const n = { b: 0, z: 0 }; for (const k in eq) if (n[eq[k]?.tk] !== undefined) n[eq[k].tk]++; return n; },
  parcaAd(t, slot) { const x = iad(slot, G.S.cls, 1)[t === 'b' ? 0 : 1]; return adla(this.T_()[t].ad, x, 1); },
  /** o yerde sahip olunan en iyi parça */
  parca(t, slot) { const S = G.S, e = S.eq[slot]; let b = e?.tk === t ? e : null; for (const i of S.items) if (i.tk === t && i.s === slot && (!b || itemPow(i) > itemPow(b))) b = i; return b; },
  /** eksik yerden başlar; hepsi varsa en zayıfını yeniler */
  parcaVer(t, lv, ra, P) { const S = G.S, L = Object.keys(SLOT).map(k => [k, this.parca(t, k)]), y = L.filter(x => !x[1]), k = y.length ? pick(rnd, y)[0] : L.sort((a, b) => itemPow(a[1]) - itemPow(b[1]))[0][0], it = { id: S.id++, s: k, n: this.parcaAd(t, k), ra, lv: Math.max(1, lv), up: 0, kb: 1.08, tk: t }; G.give(it, P); setTimeout(() => UI.banner(it.n, _t('pj40ohe', '{0} takımı, {1} / 5 parça', this.T_()[t].ad, Object.keys(SLOT).filter(q => this.parca(t, q)).length)), 900); G.save(1); return it; },
  /** o: yüzde, q: sayaca eklenen */
  dene(t, o, q, lv, P) { const d = this.d; d.t[t] = (d.t[t] | 0) + q; if (rnd() * 100 >= o && d.t[t] < TKN[t]) return 0; d.t[t] = 0; this.parcaVer(t, lv, [2, 3, 4][G.roll([80, 18, 2])], P); return 1; },

  /* ---------- ulu eşya ---------- */
  uluAd(i) { return this.U_()[i].ad; },
  uluBul(k) { const S = G.S; return Object.values(S.eq).find(i => i?.ul === k) || S.items.find(i => i.ul === k); },
  uluVer(i, ra = 3) {
    const S = G.S, L = this.U_(); if (i === undefined) { const y = [0, 1].filter(j => !this.uluBul(L[j].k)); i = y.length ? pick(rnd, y) : (this.uluBul(L[0].k).ra <= this.uluBul(L[1].k).ra ? 0 : 1); } const u = L[i], e = this.uluBul(u.k); this.d.us = 0; this.d.u[u.k] = 1;
    if (e) { if (e.ra < 5) { e.ra++; e.lv = Math.max(e.lv, S.lvl); G.recalc(); UI.banner(_t('xlhfqvw', '{0} yükseldi', u.ad), _t('0ju60zk', 'İkincisi düştü, eşyan {0} oldu', kuc(RAR[e.ra].ad))); } else { S.dust += 25; UI.toast(_t('984bnxj', '{0} zaten en ulu hâlinde: +25 düş tozu', u.ad), 'dust'); } }
    else { G.give({ id: S.id++, s: u.s, n: u.ad, ra, lv: Math.max(1, S.lvl), up: 0, kb: 1.15, ul: u.k, soz: u.soz }, G.pl.pos); UI.banner(u.ad, _t('cfujhk5', 'Ulu eşya, yalnız {0} taşıyabilir', CLS[S.cls].ad)); Haber.ben('ul', i, 5); }
    Fx.pillar(G.pl.pos, 2.6, 22, '#ffd46a', 2.4); Snd.fx('win'); UI.dirty = 1; G.save(1);
  },
  uluDene(o, q) { const d = this.d; d.us += q; if (rnd() * 100 < o || d.us >= ULUN) this.uluVer(); },

  /* ---------- seviye yetiştirme: takım ve ulu parça hep işe yarar kalsın ---------- */
  yukBedel(it) { const f = G.S.lvl - it.lv; return { f, au: Math.round(f * (30 + G.S.lvl * 9)), dz: Math.ceil(f / 4) * (it.ul ? 2 : 1) }; },
  yuk(it) { const S = G.S, b = this.yukBedel(it); if (b.f < 1 || !(it.tk || it.ul)) return 0; if (S.au < b.au || S.dust < b.dz) { UI.toast(S.au < b.au ? _t('2kbphet', '{0} altın daha gerek', fmt(b.au - S.au)) : _t('gdzmyd8', '{0} düş tozu daha gerek', b.dz - S.dust), 'warn'); return 0; } S.au -= b.au; S.dust -= b.dz; it.lv = S.lvl; G.recalc(); G.save(1); return 1; },

  /* ---------- kanat ---------- */
  say(k) { return Math.min(KANK[k].n, this.d.tl[k] | 0); },
  /** tam şanslı hak: her gün beş, kaçan günler yirmiye dek birikir */
  hak(k) { const h = this.d.hk[k] ||= { g: 0, n: 0 }, g = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); if (h.g !== g) { h.n = Math.min(KBIR, (h.n | 0) + KHAK * Math.max(1, h.g ? g - h.g : 1)); h.g = g; } return h; },
  telek(k, m = 1) {
    if (Dukkan.var_('kanat', k)) { Gelis.mal(0, 2); return; } const K = KANK[k], d = this.d, h = this.hak(k), tam = h.n > 0, ad = susOf('kanat', k).ad; if (tam) { h.n--; d.tl[k] = (d.tl[k] | 0) + 1; }
    if (rnd() * 100 < K.o * m * (tam ? 1 : 1 / 3) || d.tl[k] >= K.n) { d.kz[k] = [Date.now(), d.tl[k] | 0]; delete d.tl[k]; Dukkan.ver('kanat', k, 1); G.look(); setTimeout(() => { UI.banner(ad, _t('hdpgbyr', 'Bu kanat artık senin')); Snd.fx('win'); Fx.pillar(G.pl.pos, 2.6, 24, susOf('kanat', k).c[0], 2.6); Fx.burst(G.pl.pos, 70, susOf('kanat', k).c[0], { v: 7, y: 1.2, r: 1.2 }); }, 2600); G.save(1); }
    else if (tam) setTimeout(() => UI.toast(_t('133z1wt', '+1 {0} teleği, {1} / {2}', ad, d.tl[k], K.n), 'dust'), 1800);
  },
  yol(k) { const K = KANK[k]; return [_t('k6xtuc0', '{0}, {1} olasılık', K.y[0].toLocaleUpperCase(DIL) + K.y.slice(1), yuz(K.o)), _t('lprsdil', 'Her seferinde bir telek gelir, {0} telekte kanat kesin senindir', K.n), _t('u2do2fu', 'Satılmaz')]; },
  telekKart(k) {
    const K = KANK[k]; if (!K) return ''; const z = this.d.kz[k]; if (Dukkan.var_('kanat', k)) return z ? `<p class="note">${_t('lyggl8h', '{0} günü {1}. telekte kazandın.', new Date(z[0]).toLocaleDateString(YER, { day: 'numeric', month: 'long', year: 'numeric' }), z[1])}</p>` : ''; const n = this.say(k), h = this.hak(k);
    return `<div class="telek">${smR('telek')}<span class="bar xp"><u style="transform:scaleX(${(n / K.n).toFixed(3)})"></u></span><small>${_t('ea19z4d', '{0} / {1} telek · {2}', n, K.n, h.n ? _t('qp5ea6w', 'bugün {0} tam şanslı denemen var', h.n) : _t('mmrwv8r', 'bugünkü denemelerin bitti, yarın {0} tane daha', KHAK))}</small></div>`;
  },

  /* ---------- ganimet yerleri ---------- */
  ada(i, lv, P, tam) { const m = Sira.m; if (tam) { if (this.dene('b', TKO.b * m, 1, lv, P)) { /* parça kendini duyurur */ } if (i > 1) setTimeout(() => this.uluDene(ULO.a * m, 1), 3200); } if (i > 5) this.telek('karask', m); },
  dunya(b) { const m = Sira.m; setTimeout(() => { this.dene('b', TKO.d * m, 3, G.S.lvl, b.pos); this.uluDene(ULO.d * m, 2); this.telek(b.k === 'erlik' ? 'erlikk' : 'gokk', m); }, 3400); },
  zindan(k, lv, m = 1) { this.dene('z', TKO.z[k] * m, 1, lv, G.pl.pos); if (k === 2) { this.uluDene(ULO.a * m, 1); this.telek('kork', m); } },
  adaKart(i) { const c = this.T_().b, n = TKN.b - (this.d.t.b | 0); return `<div class="det"><h4>${_t('3j23gx2', 'Sana özel ganimet')}</h4><ul><li>${_t('9u684vm', '<b>{0} takımı</b> parçası: {1}, en geç {2} yenişte kesin', c.ad, yuz(TKO.b), n)}</li>${i > 1 ? `<li>${_t('nwan832', '<b>{0}</b>: {1}, en geç {2} yenişte kesin', this.U_().map(u => u.ad).join(`</b> ${_y(_t('898i6nm', 'ya da'))} <b>`), yuz(ULO.a), ULUN - this.d.us)}</li>` : ''}${i > 5 ? `<li>${_t('kq5xqxg', '<b>Karanlık Lord kanadı</b>: {0}', Dukkan.var_('kanat', 'karask') ? _y(_t('f9jzmek', 'senin')) : _t('ejk1cam', '{0}, {1} / {2} telek', yuz(KANK.karask.o), this.say('karask'), KANK.karask.n))}</li>` : ''}</ul><div class="row"><button class="btn sec" data-a="takima">${_t('i77s0wi', 'Sınıf eşyaların')}</button></div></div>`; },

  /* ---------- çanta kartı ---------- */
  det(it) {
    const boz = this.bozar(it); if (it.ul) { const u = this.U_().find(q => q.k === it.ul); return (u ? `<p class="yet">${_t('0vjnqye', '<b>Ulu güç</b> {0}', u.y)}</p>` : '') + boz; } if (!it.tk) return boz; const c = this.T_()[it.tk], n = this.sayim()[it.tk];
    return `<div class="gtk">${_t('79tsqhc', '<b>{0} takımı, üstünde {1} / 5</b>', c.ad, n)}<span class="${n > 1 ? 'var' : ''}">${_t('k081m6o', '2 parça: {0}', Guc.kisa(c.o, 9))}</span><span class="${n > 3 ? 'var' : ''}">${_t('s5i01k7', '4 parça: {0}. {1}', c.y[0], c.y[1])}</span></div>${boz}`;
  },
  /** kuşanınca takım gücü kaybolacaksa söyler */
  bozar(it) { const e = G.S.eq[it.s], t = e?.tk; if (!t || e === it || it.tk === t) return ''; const n = this.sayim()[t], c = this.T_()[t]; return n === 2 || n === 4 ? `<p class="note" style="color:#ffb0a4">${_t('xgokffp', 'Kuşanırsan {0} takımının {1} parça gücü gider: {2}.', c.ad, n, n === 4 ? c.y[0] : Guc.kisa(c.o, 9))}</p>` : ''; },
  yukDug(it) { if (!it.tk && !it.ul || it.lv >= G.S.lvl) return ''; const b = this.yukBedel(it), v = G.S.au >= b.au && G.S.dust >= b.dz; return `<button class="btn ${v ? 'gold' : 'sec'}" data-a="yukselt" data-v="${it.id}">${_t('ltp5k96', '{0}. seviyeye yükselt', sev(G.S.lvl))}</button><span class="cost">${_t('p5jhvd3', '{0} altın, {1} düş tozu', fmt(b.au), b.dz)}</span>`; },

  /* ---------- sayfa ---------- */
  sayfa() {
    const S = G.S, N = this.sayim(), d = this.d, C = CLS[S.cls];
    const tk = t => { const c = this.T_()[t], n = N[t], kn = TKN[t] - (d.t[t] | 0); return `<div class="det"><h4>${_t('ces7yay', '{0} takımı', c.ad)} <small class="note">${_t('4ru1t6n', 'üstünde {0} / 5', n)}</small></h4><div class="eq">${Object.keys(SLOT).map(k => { const p = this.parca(t, k); return p ? itBtn(p, 'esyaya', p.id, S.eq[k] === p ? 'sel' : '') : `<span class="it bos"><span>${SLOT[k]}</span></span>`; }).join('')}</div><div class="gtk"><span class="${n > 1 ? 'var' : ''}">${_t('k081m6o', '2 parça: {0}', Guc.kisa(c.o, 9))}</span><span class="${n > 3 ? 'var' : ''}">${_t('ictiebs', '4 parça: <b>{0}</b>. {1}', c.y[0], c.y[1])}</span></div><p class="note">${_t('pam26x6', '{0}. Önce eksik parçan gelir, en geç {1} {2} kesindir.', t === 'b' ? _t('arlexyx', 'Kızıl Ada’da her yeniş {0}, dünya bossları {1}', yuz(TKO.b), yuz(40)) : _t('mih7mo8', 'Zindan sandığı kademesine göre {0}', TKO.z.map(yuz).join(', ')), kn, t === 'b' ? _t('0ilmkv2', 'yenişte') : _t('kztywaw', 'sandıkta'))}</p><div class="row"><button class="btn sec" data-a="gucac" data-v="${t === 'b' ? 'ada' : 'zindan'}">${t === 'b' ? _t('tvgrsii', 'Kızıl Ada') : _t('wr4fl6x', 'Zindan')}</button></div></div>`; };
    return `<p>${_t('y7vao7k', 'Bunları yalnız {0} taşır. Satılmaz, dükkânda bulunmaz; boss ve zindandan düşer. Dört parça bir takım, bir de ulu eşya en güçlü dizilimdir.', C.ad)}</p>${tk('b')}${tk('z')}<h3>${_t('7pogqli', 'Ulu eşyalar')}</h3>${this.U_().map(u => { const e = this.uluBul(u.k), o = e && S.eq[e.s] === e; return `<div class="det ulu ${e ? 'var' : ''}"><h4>${e ? `<span style="color:${RAR[e.ra].c}">${u.ad}</span>` : u.ad} <small class="note">${SLOT[u.s]}${e ? _t('4zwyn9x', ', {0}. seviye{1}', sev(e.lv), o ? _t('5oyndkf', ', üstünde') : '') : ''}</small></h4><p class="yet">${u.y}</p><p class="note">“${u.soz}”</p>${e ? `<div class="row"><button class="btn sec" data-a="esyaya" data-v="${e.id}">${_t('8lfb8ro', 'Çantada gör')}</button></div>` : ''}</div>`; }).join('')}<p class="note">${_t('jwn9ncz', 'Kızıl Ada’nın üçüncü bossundan sonra {0}, dünya bosslarında {1}, zindanın Yiğit kademesinde {2}. En geç {3} yenişte biri kesin gelir. İkincisi düşerse eşyan bir nadirlik yükselir.', yuz(1), yuz(2), yuz(1), Math.max(1, ULUN - d.us))}</p>`;
  }
};

/* ---------- becerilere etkisi ---------- */
{
  let n = { b: 0, z: 0 }, u = new Set(); const dort = t => n[t] > 3;
  const rc = G.recalc; G.recalc = function (f) { Gan.d; n = Gan.sayim(); u = new Set(Object.values(this.S.eq).map(i => i?.ul).filter(Boolean)); Gan.u = u; Gan.n = n; return rc.call(this, f); };
  const kay = Guc.kaynak; Guc.kaynak = function (dn) { const L = kay.call(this, dn), m = Gan.sayim(); for (const t of ['b', 'z']) if (m[t] > 1) L.push([_t('6w26pr5', '{0} takımı ({1} parça)', Gan.T_()[t].ad, m[t]), Gan.T_()[t].o, 'takim']); return L; };
  const hm = Bec.ham; Bec.ham = function (i) { const b = hm.call(this, i), c = G.S.cls; for (const t of ['b', 'z']) if (dort(t) && TKM[c][t].bi === i) { const q = c + t; if (q === 'alpb' || q === 'borub') b.s *= 1.5; else if (q === 'yaycib') { b.k *= 1.25; b.cd *= .75; } else if (q === 'kamz') { b.s *= 20 / 12; b.k *= 1.25; } else if (q === 'boruz') { b.cd *= .6; b.k *= 1.3; } } return b; };
  const tekrar = { alpz: 1, yayciz: 0, kamb: 1 };
  const ar = Bec.ardi; Bec.ardi = function (p, i, b, T, t, zn) {
    ar.call(this, p, i, b, T, t, zn); const c = G.S.cls, X = Gan.T;
    for (const s of ['b', 'z']) if (dort(s) && tekrar[c + s] === i) setTimeout(() => { if (!p.alive || p.ride || !G.started) return; const Q = t?.alive ? V3(t.pos.x, t.pos.y, t.pos.z) : T, dm = this.vur(p, i, b, .6); dm.chain = (a, g, K) => zn(a, g, K, .6); skillFx(p, i, Q, t, dm); p.play(BOYN[c][i], .8); }, 620);
    if (u.has('aybolen') && i === 0) setTimeout(() => { p.kar = Math.max(p.kar || 0, 5); }, 700); if (u.has('sahin') && i === 2) { X.sahin = G.now + 4; Fx.float(V3(p.pos.x, p.pos.y + 2.4, p.pos.z), _t('7bipi9o', 'Şahin Gözü'), '#ffe08a', 1); }
    if (u.has('boncuk') && ++X.bec % 9 === 0) { p.cds[i] = 0; p.mp = Math.min(p.mpm, p.mp + Bec.bedel(becl()[i], b)); Fx.float(V3(p.pos.x, p.pos.y + 2.4, p.pos.z), _t('5bs97sr', 'Dokuzuncu Boncuk'), '#d28bff', 1); Snd.fx('rare', .6); }
  };
  const oran = f => f.frac ? f.frac() : f.hp / (f.max || 1);
  const dt = G.dmgTo; G.dmgTo = function (f, k, o = {}) { if (!o.pet && f?.alive) { if (Gan.T.sahin > this.now) k *= 1.25; if (u.has('asenadisi') && oran(f) < .3) k *= 1.3; } const d = dt.call(this, f, k, o); if (d && o.sk && u.has('umaydali')) { const p = this.pl, X = Gan.T; if (this.now - X.dalT > 1) { X.dalT = this.now; X.dal = 0; } if (X.dal < .04 && p.alive && p.hp < p.max) { X.dal += .01; p.hp = Math.min(p.max, p.hp + p.max * .01); UI.dirty = 1; } } return d; };
  const hp = G.hurtPl; G.hurtPl = function (d, s, r) { hp.call(this, d, s, r); const p = this.pl, X = Gan.T; if (u.has('tasyurek') && p.alive && p.hp < p.max * .35 && this.now >= X.yurek) { X.yurek = this.now + 45; p.shT = Math.max(p.shT || 0, 4); p.shield(1); Fx.ring(p.pos, 4, '#c8d8e8'); Snd.fx('heal'); Fx.float(V3(p.pos.x, p.pos.y + 2.4, p.pos.z), _t('tc202aw', 'Taş Yürek'), '#dfe8f4', 1.2); } };
  const vu = Silah.vurus; Silah.vurus = function (f) { vu.call(this, f); if (!u.has('turnateli') || ++Gan.T.vur % 6) return; const x = f.pos.x, y = f.pos.y + 1, z = f.pos.z; setTimeout(() => { const L = G.foes().filter(q => q !== f && dist2(x, z, q.pos.x, q.pos.z) < 8 + q.r).sort((a, b) => dist2(x, z, a.pos.x, a.pos.z) - dist2(x, z, b.pos.x, b.pos.z)).slice(0, 3); for (const q of L) { Fx.bolt(V3(x, y, z), V3(q.pos.x, q.pos.y + .9, q.pos.z), '#bff4ec', .06); G.dmgTo(q, .5, { pet: 1, nocrit: 1, yan: 1 }); } }, 60); };
  const kl = G.killed; G.killed = function (m) { const p = this.pl; if (u.has('tasma') && p.wolf && p.wfT > 0) p.wfT = Math.min(30, p.wfT + 1.5); return kl.call(this, m); };
  const bd = G.bossDown; G.bossDown = function (b) { bd.call(this, b); if (b.tam) Gan.dunya(b); };
  /* etkinlik bitince: yalnız canlı olanlar telek verir */
  const od = Etk.odul; Etk.odul = function (k, ...a) { const c = this.on?.canli; od.call(this, k, ...a); if (c) for (const q in KANK) if (KANK[q].e?.includes(k)) Gan.telek(q); };
  /* dostların kazandığı duyulur */
  const ne = G.netEv; G.netEv = function (q, t, a) { if (t !== 'Gk' && t !== 'Gu') return ne.call(this, q, t, a); const o = this.others.get(q.id); if (!o || this.now - (o.gkT ?? -99) < 8) return; o.gkT = this.now; const x = t === 'Gk' ? susOf('kanat', a[0]) : ULU[o.p.c]?.[a[0] | 0]; if (!x) return; Haber.ekle(o.name, t === 'Gk' ? 'w' : 'ul', x.ad, 5); Fx.pillar(o.pos, 2.4, 20, t === 'Gk' ? x.c[0] : '#ffd46a', 2); Snd.fx('rare', .6); };
  const st = G.start; G.start = function (S) { const r = st.call(this, S); Gan.acilis(); return r; };
  for (const k in KANK) for (const e of KANK[k].e || []) if (ETUR[e]) ETUR[e].o += ' · ' + yuz(KANK[k].o) + ' ' + susOf('kanat', k).ad;
  /* karakter sayfası sekmesi */
  const K = PAN.kisi, b0 = K.body; K.tabs.push(['takim', _t('52pe61w', 'Sınıf eşyaları')]); K.body = function (U_) { return U_.tab === 'takim' ? Gan.sayfa() : b0.call(this, U_); };
  /* Güçlen: en yakın kanat */
  const rl = Rehber.liste; Rehber.liste = function () { const r = rl.call(this); if (this.acik('etkin')) { let m = null; for (const k in KANK) { const v = Gan.say(k) / KANK[k].n; if (!Dukkan.var_('kanat', k) && Gan.hak(k).n && (!m || v > m[1])) m = [k, v]; } if (m) { const x = susOf('kanat', m[0]); r[1].push({ ic: 'kanat', ad: _t('ejk1cam', '{0}, {1} / {2} telek', x.ad, Gan.say(m[0]), KANK[m[0]].n), s: _t('zj35jlh', 'Kaynağı: {0}', KANK[m[0]].y), b: _t('l4zglm3', 'Bak'), a: 'kanata', v: m[0] }); } } return r; };
}
Object.assign(ACT, {
  yukselt(v) { const it = byId(v); if (it && Gan.yuk(it)) { Snd.fx('anvil'); UI.toast(_t('l12hus4', '{0} {1}. seviyeye yükseldi', it.n, sev(it.lv)), 'good'); } UI.redraw(1); },
  takima() { UI.open('kisi'); $('#panel .tabs [data-t="takim"]')?.click(); }, esyaya(v) { UI.open('canta'); Esya.ac(+v); UI.redraw(); },
  kanata(v) { UI.open('dolap'); UI.U_.st.k_kanat = v; $('#panel .tabs [data-t="kanat"]')?.click(); }
});
UNV.push(
  { k: 'gan1', g: 'savas', r: 2, ad: _t('sgjfsr6', 'Takım Kuran'), s: _t('v2jqtwf', 'Bir sınıf takımının dört parçasını birden kuşan'), n: 4, h: S => { const n = { b: 0, z: 0 }; for (const k in S.eq) if (n[S.eq[k]?.tk] !== undefined) n[S.eq[k].tk]++; return Math.max(n.b, n.z); }, o: { atk: 3, hp: 3 } },
  { k: 'gan2', g: 'savas', r: 4, ad: _t('yt7dmim', 'Ulu Taşıyan'), s: _t('2rcaol2', 'Sınıfının iki ulu eşyasını da bul'), n: 2, h: S => Object.keys(S.gnm?.u || {}).length, o: { atk: 6, crit: 1 } },
  { k: 'gan3', g: 'etkin', r: 3, ad: _t('al1wqq8', 'Telek Toplayan'), s: _t('zes4u5y', 'Boss ya da etkinlikten üç kanat kazan'), n: 3, h: S => Object.keys(S.gnm?.kz || {}).length, o: { hp: 3, spd: 3 } }
);
