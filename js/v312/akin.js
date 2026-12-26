'use strict';
/* ==================== BİRLİKTE DÖVÜŞ: grup, hasar sıralaması, grup bossları, boss künyesi ==================== */
/* Sira  : bir bossa kim ne kadar vurdu; ilk üçün düşme oranı artar. Yalnız gerçek oyuncular sıraya girer.
   Grup  : en çok beş kişi. Kimin hangi grupta olduğu herkesin kendi durumunda (gr) yazar, sunucu gerekmez.
   Birlik: yalnız grupla ya da gezginlerle girilen beş güçlü boss. Zindan düzenini kullanır (oz: 'akin').
   Kunye : bossun başındaki "Lv ?" düğmesi; seviyesi, vuruşu ve ne düşürdüğü. */
const GRN = 5, SIRK = [1.5, 1.25, 1.1], SIRE = .02, SIRB = .03, GRS = 9e5;
const carpY = m => '×' + (+m.toFixed(2)).toLocaleString(YER);

/* ---------- hasar sıralaması ---------- */
const Sira = {
  /** ödül dağıtılırken geçerli çarpan; başka her an 1 */
  m: 1, t: 0, im: '', kt: null,
  /** bossa vuranlar, payı büyükten küçüğe. y: verilen bütün hasarın içindeki payı, s: gerçek oyuncular arasındaki sırası */
  liste(b) {
    const L = [], gt = b.gezF || 0, A = b.adl ||= {}, ek = (id, f) => { if (!(f > .0005)) return; const o = G.others.get(id); if (o) A[id] = [o.name, o.p.c]; L.push({ id, f, ad: A[id]?.[0] || _t('rkru3nf', 'Yolcu'), c: A[id]?.[1] || 'alp', o }); };
    if (b.mineF - gt > .0005) L.push({ id: 'ben', ben: 1, f: b.mineF - gt, ad: G.S.name, c: G.S.cls });
    for (const n in b.gzpy || {}) L.push({ id: 'g' + n, gez: 1, f: b.gzpy[n], ad: n, c: b.gzsn?.[n] || 'alp' });
    if (b.zin) {
      const R = b.R, H = R.hg ||= {}; for (const [id, q] of Zindan.esler()) if (Array.isArray(q[2])) for (const e of q[2]) if (Array.isArray(e) && e[0] === 99) H[id] = Math.max(H[id] || 0, num(e[2], 0, 2, 0));
      for (const k in R.hf || {}) if (k.endsWith('|99')) { const id = k.slice(0, -3); ek(id, R.hf[k] - (H[id] || 0)); }
    } else if (!b.solo && !b.tek && b.paylar) for (const [id, f] of b.paylar()) ek(id, f);
    const t = L.reduce((a, q) => a + q.f, 0) || 1; L.sort((x, y) => y.f - x.f); for (const q of L) q.y = q.f / t;
    /* son vuruşlar öteki telefona geç ulaşır: farkı %3’ten az olanlar aynı sırayı paylaşır, iki ekranda da aynı sonuç çıkar */ for (const q of L) q.s = q.gez ? 0 : 1 + L.filter(w => !w.gez && w.y > q.y + SIRB).length; return L;
  },
  /** sıranın getirdiği çarpan: en az iki gerçek oyuncu gerekir, ikisi de en az %2 vurmuş olmalı */
  carp(L) { const G_ = L.filter(q => !q.gez && q.y >= SIRE), b = G_.find(q => q.ben); return G_.length > 1 && b ? SIRK[b.s - 1] || 1 : 1; },
  /** oranları çarpanla büyütür; toplam yüzü geçerse en sıradan olandan düşülür */
  kat(O, m = this.m) { if (m === 1) return O; const N = O.map(v => v * m); let f = N.reduce((a, v) => a + v, 0) - 100; for (let i = 0; i < N.length && f > 0; i++) { const k = Math.min(N[i], f); N[i] -= k; f -= k; } return N.map(v => +v.toFixed(2)); },
  /** boss devrilince: ödülden hemen önce */
  basla(b) { const L = this.liste(b); this.m = b.ulu ? 1 : this.carp(L); if (L.length > 1 && b.mineF > .002) this.kt = { ad: b.name, L: L.slice(0, 5), m: this.m, c: b.col, ulu: b.ulu, t: 0, sen: L.find(q => q.ben) }; },
  /** ne zaman gösterilir: ağır çekim bitip ekran boşalınca */
  kart(dt) {
    const K = this.kt, e = $('#hsk'); if (!K) return; if (!K.ac) { if ((K.t += dt) < 1.2 || Sahne.on || Cine.on || UI.cur) { if (K.t > 40) this.kt = null; return; } K.ac = 1; K.t = 0; e.hidden = false; e.style.setProperty('--c', K.c || '#ffb04a'); const tek = K.L.filter(q => !q.gez && q.y >= SIRE).length < 2, i = K.sen?.s || 0;
      e.innerHTML = `<h3>${_t('9wfm44c', 'Hasar sıralaması')}</h3><small>${esc(K.ad)}</small><ol>${K.L.map(q => `<li class="${q.ben ? 'ben' : ''} ${q.gez ? 'gez' : 's' + q.s}"><i>${q.gez ? '·' : q.s}</i><b>${esc(q.ad)}${q.gez ? ` <small>${_t('014o5qb', 'gezgin')}</small>` : ''}</b><u style="--k:${q.y.toFixed(3)}"></u><em>${_yz(Math.round(q.y * 100))}</em>${!K.ulu && !tek && !q.gez && q.y >= SIRE && SIRK[q.s - 1] ? `<s>${carpY(SIRK[q.s - 1])}</s>` : '<s></s>'}</li>`).join('')}</ol><p>${tek ? _t('3kdpqfc', 'Bir dostunla girersen hasar sırasına göre düşme oranın artar.') : K.ulu ? _t('yd3aqgc', 'Ödülün verdiğin hasarın payına göre geldi.') : K.m > 1 ? _t('wxdk9c7', '{0}. oldun, eşya düşme oranın <b>{1}</b> oldu.', i, carpY(K.m)) : _t('xi9c349', 'İlk üçe girersen düşme oranın artar.')}</p>`; Snd.fx('quest', .6); }
    else if ((K.t += dt) > 9 || UI.cur) this.kapat();
  },
  kapat() { this.kt = null; const e = $('#hsk'); if (e) e.hidden = true; },
  /** soldaki küçük pencere: dövüşte sıralama, dövüş dışında grubun canı */
  adim(dt) {
    this.kart(dt); if ((this.t -= dt) > 0) return; this.t = .3; const e = $('#brl'); if (!e) return; const b = G.bos(75), O = G.S.opt, kp = O?.brl === 0; let L = b?.alive && b.mineF > .0005 ? this.liste(b) : [], h = '', bas = '';
    if (L.length > 1) { const i = L.findIndex(q => q.ben), G4 = kp ? L.filter(q => q.ben) : L.slice(0, 4); if (!kp && i > 3) G4[3] = L[i]; bas = _t('9gcbgmi', 'Hasar'); h = G4.map(q => `<span class="${q.ben ? 'ben' : ''}${q.gez ? ' gez' : ''}"><i>${q.gez ? '·' : q.s}</i><b>${esc(q.ad)}</b><em>${_yz(Math.round(q.y * 100))}</em>${q.o ? `<u style="--k:${(q.o.hpf ?? 1).toFixed(2)}"></u>` : ''}</span>`).join(''); }
    else if (Grup.d && !Arena.on && !Kule.on) { const U_ = Grup.uyeler().filter(q => !q.ben); if (U_.length) { bas = _t('7s0xzf1', 'Grup {0}/{1}', U_.length + 1, GRN); h = kp ? '' : U_.map(q => `<span class="${q.o && q.o.pos.distanceTo(G.pl.pos) < 110 ? '' : 'uzak'}"><i>${q.lid ? '★' : ''}</i><b>${esc(q.ad)}</b><em>${q.o ? Math.round((q.o.hpf ?? 1) * 100) + '%' : ''}</em><u style="--k:${(q.o?.hpf ?? 1).toFixed(2)}"></u></span>`).join(''); } }
    const m = bas + kp + h; if (m === this.im) return; this.im = m; e.hidden = !bas; if (bas) e.innerHTML = `<small>${bas}<s>${kp ? '+' : '−'}</s></small>${h}`;
  }
};

/* ---------- davete evet demek ---------- */
/** Avdayken gelen davet "savaşırken giremezsin" diye boşa gitmez: oto durur, yaratıklar bırakılır. Boss dövüşü bölünmez, bitince gidilir */
const Davet = {
  n: 0,
  boss: () => { const b = G.bos(75); return !!b?.alive && b.mineF > .0005; },
  gir(is, no = ++this.n, t = 0) {
    if (no !== this.n || !G.pl.alive) return; if (G.combat > 2.5) { if (t > 40) { UI.toast(_t('7v4hn5j', 'Dövüş uzun sürdü, davet geçti'), 'warn'); return; } if (!t && this.boss()) UI.toast(_t('56prf0v', 'Boss dövüşün bitince gideceksin')); if (this.boss()) { setTimeout(() => this.gir(is, no, t + .5), 500); return; } UI.auto(0); G.pl.eng = false; G.pl.target = null; G.combat = 0; }
    is();
  }
};

/* ---------- ışınlanma: savaş engel olmaz ---------- */
const Isin = {
  bk: 0,
  /** 1: hemen git. Yaratıklarla dövüşürken dövüş bırakılıp gidilir. Boss dövüşünden üç saniyede çıkılır, sonra fn yeniden çağrılır */
  gec(fn) {
    if (!(G.combat > 2.5) || Kule.on || Arena.on || Zindan.on) return 1; const p = G.pl, b = Davet.boss(); UI.auto(0); p.eng = false; p.target = null; if (!b) { G.combat = 0; return 1; }
    if (this.bk || !fn) { if (!fn) UI.toast(_t('223r5gh', 'Önce boss dövüşünden uzaklaş')); return 0; } this.bk = 1; UI.close(); UI.toast(_t('2hvqbyx', 'Boss dövüşünden çıkıyorsun, üç saniye dayan'), 'warn'); Fx.pillar(p.pos, 1.4, 9, '#8ff0e0', 3); Snd.fx('quest', .6);
    setTimeout(() => { this.bk = 0; if (!G.started || !G.pl.alive) return; G.combat = 0; fn(); }, 3000); return 0;
  }
};

/* ---------- grup ---------- */
const Grup = {
  /** {id, s: sıram, a: herkese açık mı, l: tanıdığım lider}. Bu bilgi herkese açık yazılır, yabancı biri "lider benim" diyebilir;
      o yüzden lider katılırken öğrenilir, sonra yalnız o ayrılınca değişir. gor: kimi ne zaman gördüm, at: liderin çıkardıkları */
  d: null, cg: {}, gor: new Map(), at: new Set(), yok: 0, yeni: 0, red: new Set(),
  oku(p) { const g = p?.d?.gr; return Array.isArray(g) && typeof g[0] === 'string' && /^[a-z0-9]{4,14}$/i.test(g[0]) && Number.isFinite(g[1]) ? [g[0], num(g[1], 1, 999, 9) | 0, g[2] === 1 ? 1 : 0, typeof g[3] === 'string' ? g[3].slice(0, 40) : ''] : null; },
  hepsi(id = this.d?.id) {
    const L = [], bz = this.d?.id === id; if (!id) return L; if (this.d?.id === id) L.push({ id: G.peerId(), s: this.d.s, a: this.d.a, ben: 1, ad: G.S.name, c: G.S.cls, sv: G.S.sv });
    for (const p of Net.peers.values()) { const g = this.oku(p); if (g && g[0] === id && !(bz && this.at.has(p.id))) { const o = G.others.get(p.id); L.push({ id: p.id, s: g[1], a: g[2], l: g[3], o, ad: o?.name || _t('rkru3nf', 'Yolcu'), c: o?.p.c || 'alp', sv: o?.sv || 1 }); } }
    L.sort((a, b) => a.s - b.s || (a.id < b.id ? -1 : 1)); if (!L.length) return L; let l = bz ? this.d.l : ''; if (!bz) { const S_ = Object.create(null); for (const q of L) if (q.l && L.some(w => w.id === q.l)) S_[q.l] = (S_[q.l] || 0) + 1; l = Object.keys(S_).sort((x, y) => S_[y] - S_[x])[0] || ''; }
    /* önce lider, sonra ben gelmeden burada olanlar */ const T = q => q.id === l ? -1 : q.ben ? this.d.t : bz ? (this.gor.get(q.id) ?? Date.now()) - 6000 <= this.d.t ? this.d.t : this.gor.get(q.id) ?? Date.now() : 0; L.sort((x, y) => T(x) - T(y) || x.s - y.s || (x.id < y.id ? -1 : 1)); const q = L.find(w => w.id === l) || (bz ? null : L[0]); if (q) q.lid = 1; return L;
  },
  uyeler(id) { return this.hepsi(id).slice(0, GRN); },
  n() { return this.d ? this.uyeler().length : 0; },
  lider() { return !!this.d && this.d.l === G.peerId(); },
  /** dünyadaki açık gruplar */
  acik() { const S_ = new Set(); for (const p of Net.peers.values()) { const g = this.oku(p); if (g && g[0] !== this.d?.id && !this.red.has(g[0])) S_.add(g[0]); } return [...S_].map(id => [id, this.uyeler(id)]).filter(q => q[1][0]?.a && q[1].length < GRN); },
  yaz() { const d = this.d; Net.set({ gr: d ? [d.id, d.s, d.a, d.l] : null }); d ? G.S.grp = { id: d.id, s: d.s, a: d.a, l: d.l, t: Date.now() } : delete G.S.grp; Sira.t = 0; UI.dirty = 1; if (UI.cur === 'akin') UI.redraw(); },
  kur() { if (this.d) return; this.d = { id: G.S.kim.slice(-5) + (Date.now() % 1e6).toString(36), s: 1, a: 1, l: G.peerId(), t: Date.now() }; this.sil(); this.yaz(); UI.toast(_t('j6g5xmp', 'Grup kuruldu. Yanına en çok dört kişi alabilirsin'), 'good'); Snd.fx('quest'); },
  sil() { this.gor.clear(); this.at.clear(); this.yok = 0; this.eL = null; this.im = ''; },
  katil(id) { const L = this.uyeler(id); if (!L.length) { UI.toast(_t('c7rcsrg', 'Bu grup dağılmış'), 'warn'); return; } if (L.length >= GRN) { UI.toast(_t('8gullwl', 'Grup dolu'), 'warn'); return; } this.sil(); for (const q of L) this.gor.set(q.id, 0); this.d = { id, s: Math.min(999, Math.max(...L.map(q => q.s)) + 1), a: L[0].a, l: (L.find(q => q.lid) || L[0]).id, t: Date.now() }; this.yeni = Date.now() + 1e4; this.yaz(); UI.toast(_t('vv0k38t', '{0} grubuna katıldın', L[0].ad), 'good'); Snd.fx('quest'); },
  ayril(m) { if (!this.d) return; this.d = null; this.yaz(); UI.toast(m || _t('fpefk94', 'Gruptan ayrıldın')); },
  cagir(id) { const o = G.others.get(id); if (!o) return; if (!this.d) this.kur(); if (this.n() >= GRN) { UI.toast(_t('8gullwl', 'Grup dolu'), 'warn'); return; } this.at.delete(id); Net.ev('gd', id, this.d.id); this.cg[id] = Date.now(); UI.toast(_t('l0sj0ti', '{0} grubuna çağrıldı', o.name), 'good'); },
  /** herkesi yanına çağırır: açık dünyada, adada ya da Öte Âlem’de */
  yanima() { const e = Kapi.engel(); if (Zindan.on || Arena.on || Kule.on) { UI.toast(e, 'warn'); return; } if (this.n() < 2) { UI.toast(_t('rxtnj7x', 'Grubunda başka kimse yok')); return; } if (Date.now() - (this.yc || 0) < 8000) { UI.toast(_t('1dtjt4p', 'Çağrın az önce gitti')); return; } this.yc = Date.now(); const b = G.bos(75); Net.ev('gy', this.d.id, b ? b.name : ''); UI.toast(_t('utdafhd', 'Grubun çağrıldı'), 'good'); },
  olay(q, t, a) {
    const o = G.others.get(q.id), ben = G.peerId(), g = this.oku(Net.peers.get(q.id)); if (!o) return;
    if (t === 'gd') { const gid = str(a[1], 14); if (this.d && this.d.l === q.id && gid === this.d.id) this.at.delete(a[0]); if (a[0] !== ben || this.d || !/^[a-z0-9]{4,14}$/i.test(gid)) return; const n = Math.max(1, this.uyeler(gid).length); Cagri.ac({ k: 'gr' + q.id, ad: _t('upchj5b', '{0} seni grubuna çağırıyor', o.name), s: _t('7i4kkoo', '{0} / {1} kişi. Güçlü bosslara birlikte girersiniz.', n, GRN), ev: _t('lnvhuog', 'Katıl'), t: 40, evet: () => { this.red.delete(gid); if (!this.d) this.katil(gid); } }); return; }
    if (!this.d || !g || g[0] !== this.d.id) return;
    if (t === 'gt') { if (this.d.l !== q.id) return; if (a[0] === ben) { this.red.add(this.d.id); this.ayril(_t('k7yhwqo', 'Lider seni gruptan çıkardı')); } else if (typeof a[0] === 'string' && this.at.size < 60) { this.at.add(a[0].slice(0, 40)); this.im = ''; UI.dirty = 1; } }
    else if (t === 'gy') { const bs = str(a[1], 30); Cagri.ac({ k: 'gy' + q.id, ad: _t('ufminzp', '{0} grubu yanına çağırıyor', o.name), s: bs ? _t('rs4msls', '{0} ile dövüşüyor.', bs) : _t('u0glh57', 'Bulunduğu yere geçersin.'), ev: _t('yhpm729', 'Yanına git'), t: 30, evet: () => Davet.gir(() => { const e = Kapi.engel(); if (e) UI.toast(e, 'warn'); else ACT.yanina(q.id); }) }); }
    else if (t === 'ga') { const id = str(a[0], 16), i = num(a[1], 0, ZINB.length - 1, 0) | 0, k = num(a[2], 0, 2, 0) | 0; if (!/^[a-z0-9]{4,16}$/i.test(id) || ZINB[i].oz !== 'akin' || Zindan.R) return; Cagri.ac({ k: 'ga' + q.id, ad: _t('on9e2o8', 'Grubun {0} için toplanıyor', ZINB[i].bad), s: _t('sb0h7ul', '{0} · {1} · {2}. seviye', o.name, ZINK[k][0], sev(Zindan.seviye(i, k))), ev: _t('cyf7hi7', 'Gir'), t: 25, evet: () => Davet.gir(() => Zindan.git(i, k, id)) }); }
  },
  /** fazla gelen son kişi çekilir; ağ geri gelince durum yeniden yazılır */
  adim(dt) {
    if ((this.t = (this.t || 0) - dt) > 0) return; this.t = 2; if (!this.d) { const g = G.S.grp; if (g && !this.bk) { this.bk = 1; if (Date.now() - (+g.t || 0) < GRS && /^[a-z0-9]{4,14}$/i.test(g.id)) { this.sil(); this.d = { id: g.id, s: num(g.s, 1, 999, 9) | 0, a: g.a ? 1 : 0, l: str(g.l || '', 40), t: Date.now() }; this.yeni = Date.now() + 1e4; this.yaz(); } else delete G.S.grp; } this.bk = 1; return; }
    if (G.S.grp) G.S.grp.t = Date.now(); const ben = G.peerId(); let L = this.hepsi(); for (const q of L) if (!q.ben && !this.gor.has(q.id)) this.gor.set(q.id, Date.now());
    /* yeni gelen, çoğunluğun lider dediğini tanır */ if (Date.now() < this.yeni) { const S_ = Object.create(null); for (const q of L) if (!q.ben && q.l && (q.l === ben || L.some(w => w.id === q.l))) S_[q.l] = (S_[q.l] || 0) + 1; const l = Object.keys(S_).sort((x, y) => S_[y] - S_[x])[0]; if (l && l !== this.d.l) { this.d.l = l; this.yaz(); L = this.hepsi(); } }
    /* lider sekiz saniye görünmezse sıradaki geçer */ if (L.some(q => q.id === this.d.l)) this.yok = 0; else if (++this.yok > 3 || !this.d.l) { this.yok = 0; const y = L.slice().sort((x, w) => x.s - w.s || (x.id < w.id ? -1 : 1))[0]; this.d.l = y.id; this.yaz(); if (y.ben && L.length > 1) UI.toast(_t('1yza8a8', 'Grubun lideri artık sensin'), 'good'); L = this.hepsi(); }
    if (L.findIndex(q => q.ben) >= GRN) { this.ayril(_t('97qai68', 'Grup doldu, yer kalmadı')); return; } { const l = L.find(q => q.lid); if (l && this.d.a !== l.a) { this.d.a = l.a; this.yaz(); } } L = L.slice(0, GRN); const k = L.map(q => q.id).join(); if (k !== this.im) { const e = this.eL; if (e) for (const q of L) if (!q.ben && !e.has(q.id)) { UI.toast(_t('m7gu68w', '{0} gruba katıldı', q.ad), 'good'); Snd.fx('quest', .6); } this.im = k; this.eL = new Set(L.map(q => q.id)); if (UI.cur === 'akin') UI.redraw(); }
  }
};

/* ---------- grup bossları ---------- */
const AKB = ZINB.length;
ZINB.push(
  { k: 'ak1', oz: 'akin', zk: 0, can: 1.5, vur: 1, m: 'tepegoz', ad: _t('rjepu9c', 'Tepegöz’ün İni'), bad: _t('48mhmdo', 'Tepegöz'), nin: _t('lug83yr', 'Tepegöz’ün'), un: _t('n875lfn', 'Dağı omzunda taşıyan'), s: _t('g10t60e', 'Kaya fırlatır, yeri sarsar. İlk grup bossu.'), ac: 12, lv: 16, sc: 3.3, c: '#ffb04a', t: ['#ffffff', '#ffa03a'], ks: ['haydut'], us: 'haydut', sira: ['vur', 'yagmur', 'atil', 'dalga'], fis: 0, yav: ['haydut', 'tasbebek'], ip: _t('5qosp63', 'Kaya fırlatır. Yerdeki halka kapanmadan çık.'), z: [LAY.kaya, '#d8c4a8', '#b0987c', '#8a7258'], sis: [.075, .047, .03], hem: [1, .85, .68], ses: .7 },
  { k: 'ak2', oz: 'akin', zk: 1, can: 1.6, vur: 1.08, m: 'buzcuk', bi: 4, im: 'c_buz_f', g: { cls: 'kam', body: 1, cos: 'buz' }, w: 'gokk', si: { t: 'asa', len: 1.15, e: 1.3 }, ad: _t('ufd5wx2', 'Buz Tahtı'), bad: _t('6iixb51', 'Ayaz Kraliçesi'), nin: _t('y4qfvx1', 'Ayaz Kraliçesi’nin'), un: _t('quah7qn', 'Kışı tahtında bekleyen'), s: _t('akffegm', 'Buz halkası dıştan kapanır, dibinde durulur.'), ac: 24, lv: 30, sc: 3.1, c: '#8fe0ff', t: ['#ffffff', '#5ac0ff'], ks: ['buzkurdu'], us: 'buzkurdu', sira: ['halka', 'yagmur', 'cizgi', 'dalga', 'yavru'], fis: 1, yav: ['buzcuk', 'buzkurdu'], ip: _t('9axx365', 'Halka çizince dibine gir, ardından gelen dalgadan kaç.'), z: [LAY.kaya, '#c4d8ec', '#8caccc', '#6484a4'], sis: [.03, .06, .1], hem: [.7, .88, 1.08], ses: 1.1 },
  { k: 'ak3', oz: 'akin', zk: 2, can: 1.7, vur: 1.16, m: 'kivilcim', bi: 5, im: 'c_ejder_m', g: { cls: 'alp', body: 0, cos: 'ejder' }, w: 'kork', si: { t: 'kilic', len: 1.3, e: 1.4 }, ad: _t('huqyp1t', 'Kor Tahtı'), bad: _t('t8xjvq5', 'Kor Hükümdarı'), nin: _t('uy41r2d', 'Kor Hükümdarı’nın'), un: _t('trvny3y', 'Lavın ve külün efendisi'), s: _t('whzclax', 'Öfkelenince gökten kor yağdırır.'), ac: 36, lv: 44, sc: 3.4, c: '#ff7a2a', t: ['#ffffff', '#ff3a1a'], ks: ['tazi'], us: 'tazi', sira: ['vur', 'yagmur', 'atil', 'cizgi', 'dalga', 'yavru'], fis: 0, yav: ['kivilcim', 'tazi'], ip: _t('rq5bxzp', 'Öfkelenince gökten kor yağar. Şifayı o ana sakla.'), z: [LAY.kaya, '#c0a49c', '#98706a', '#74484a'], sis: [.075, .024, .02], hem: [1.05, .74, .64], ses: .6 },
  { k: 'ak4', oz: 'akin', zk: 0, can: 1.75, vur: 1.22, m: 'sahmeran', ad: _t('mkkt9jj', 'Yılanlı Kuyu'), bad: _t('y6t0jbl', 'Şahmeran'), nin: _t('fae7tvz', 'Şahmeran’ın'), un: _t('cqblnh3', 'Bin yılanın ecesi'), s: _t('1whb5uf', 'Zehri yerden fışkırır, durana acımaz.'), ac: 46, lv: 56, sc: 3.1, c: '#4aff9a', t: ['#ffffff', '#4aff9a'], ks: ['engerek'], us: 'engerek', sira: ['yagmur', 'dalga', 'cizgi', 'halka', 'yavru'], fis: 1, yav: ['engerek'], ip: _t('47kwqmi', 'Zehri yerde fışkırır. Yerinde durma, hep yürü.'), z: [LAY.kaya, '#b8c8ac', '#84987c', '#5e7258'], sis: [.03, .06, .04], hem: [.8, 1.02, .8], ses: 1 },
  { k: 'ak5', oz: 'akin', zk: 2, can: 1.9, vur: 1.32, m: 'erlik', ad: _t('etfu5c3', 'Karanlık Taht'), bad: _t('qpzyti9', 'Erlik Han'), nin: _t('lo9bnkv', 'Erlik Han’ın'), un: _t('hmzyabo', 'Yeraltının hükümdarı'), s: _t('benkwxi', 'Bütün saldırıları bilir. En güçlü grup bossu.'), ac: 58, lv: 70, sc: 3.5, c: '#ff4a22', t: ['#ffffff', '#ff2a1a'], ks: ['kormos'], us: 'kormos', sira: ['halka', 'cizgi', 'atil', 'yagmur', 'vur', 'yavru'], fis: 0, yav: ['kormos', 'tazi'], ip: _t('7gw77k9', 'Öfkesi arttıkça hızlanır. Biri düşerse ötekiler dayanmalı.'), z: [LAY.kaya, '#b89c94', '#86686a', '#5e4448'], sis: [.07, .02, .03], hem: [1.0, .70, .66], ses: .55 }
);
/** eşya oranları: nadir, destansı, efsanevi, göksel. BRK: en geç kaçıncı yenişte efsanevi */
const BRO = [[70, 26, 3.7, .3], [60, 34.6, 5, .4], [40, 51, 8.2, .8]], BRK = 12;
const Birlik = {
  L: [0, 1, 2, 3, 4].map(j => AKB + j),
  im: B => B.im ? rsm(B.im) : Icon.mob(B.m),
  get d() { const S = G.S; let d = S.akn; if (!d || typeof d !== 'object') d = S.akn = {}; d.n |= 0; d.s |= 0; return d; },
  hak() { return Zindan.ozk('akin'); },
  acik(i, k) { return G.S.lvl >= ZINB[i].ac && (!k || (Zindan.d.y[i + '.' + (k - 1)] | 0) > 0); },
  oner: (i, k) => Math.round(Sg.seviye(Zindan.seviye(i, k)) * .56 * (1 + k * .22)),
  /** grup varsa herkese haber gider, yoksa üç gezgin katılır */
  gir(i, k) { if (!this.acik(i, k)) return; const e = Kapi.engel(); if (e) { UI.toast(e, 'warn'); return; } const id = G.S.kim.slice(-6) + (Date.now() % 1e7).toString(36); if (Grup.n() > 1) { Net.ev('ga', id, i, k); UI.toast(_t('7t0ykro', 'Grubuna haber gitti')); } Zindan.git(i, k, id); },
  /** içeri girilince doğruca bossun odası */
  kapi(R) { R.adim = 3; R.hz = 1; R.kapi = 2; R.bek = Grup.n() > 1 ? 16 : 3; Zindan.koy(2); },
  bekliyor() { const R = Zindan.R; return !!R && R.B.oz === 'akin' && R.adim === 3 && R.bek > 2.3 && Grup.n() > 1; },
  adim() {
    const R = Zindan.R; if (!R || R.B.oz !== 'akin' || !ZIN.on) return; const o = ZIN.ODA[2], P = G.pl.pos, d = dist2(P.x, P.z, o.x, o.z), m = o.r - 1.2; if (d > m && !Rn.black_ && d < 40) { P.x = o.x + (P.x - o.x) * m / d; P.z = o.z + (P.z - o.z) * m / d; }
    if (R.adim === 3 && !R.son) { const n = Grup.n(), i = Zindan.esler().length + 1; if (n > 1 && i < n && R.bek > 2.3) Etk.yaz(_t('g8b3ai2', 'Grup toplanıyor'), _t('1tu842i', '{0} / {1} kişi · {2}', i, n, Math.ceil(R.bek)), R.bek / 16); else R.bek = Math.min(R.bek, 2.3); }
  },
  odul(R) {
    const S = G.S, B = R.B, o = Zindan.ozd(), a = R.i + '.' + R.k, Z = Zindan.d, tam = this.hak() > 0, m = Sira.m, es = R.es, sn = Math.round(R.t), ilk = !Z.y[a], lv = Math.max(1, Math.min(R.lv, S.lvl + 3)), D = this.d, P = G.pl.pos, eski = Z.r[a];
    Z.y[a] = (Z.y[a] | 0) + 1; if (!eski || sn < eski) Z.r[a] = sn; o.akin = (o.akin | 0) + 1; D.n++; if (es) D.g = (D.g | 0) + 1; S.stat.akin = (S.stat.akin | 0) + 1; Muz.zafer(); UI.banner(_t('qpvavdv', '{0} yenildi', B.bad), esn(sn) + (tam ? '' : ` ${_t('l7jo44i', '· hakkın bittiği için küçük ödül')}`), 'boss'); Fx.pillar(P, 3, 24, B.c, 2);
    const c = (tam ? 1 : .2) * (1 + R.k * .3); G.addXp(dkXp(lv, 7) * c); G.gold((110 + R.lv * 26) * c, P); Bugun.say('boss'); if (tam) { S.dust += 2 + R.k; Dukkan.ver('mus', 1, 1); Yurek.ver(8); }
    if (tam) setTimeout(() => { let r = 1 + G.roll(Sira.kat(BRO[R.k], m)); D.s++; if (D.s >= BRK) r = Math.max(r, 3); if (r > 2) D.s = 0; const it = G.item(pick(rnd, Object.keys(SLOT)), lv, r); it.n = adla(B.nin, pick(rnd, iad(it.s, S.cls))); it.kb = 1.09; G.give(it, G.pl.pos); if (r > 2) UI.banner(it.n, _t('souh0qc', '{0} eşya düştü', RAR[r].ad)); Gan.dene('b', TKO.b * m, 1, lv, G.pl.pos); if (R.k) Gan.uluDene(ULO.a * m, 1); UI.dirty = 1; G.save(1); }, 1500);
    if (ilk && R.k < 2) setTimeout(() => UI.toast(_t('6cmd77x', '{0}: {1} kademe açıldı', B.bad, ZINK[R.k + 1][0]), 'good'), 3200); UI.dirty = 1; G.save(1); Zindan.cik('', 7500);
  }
};

/* ---------- boss künyesi: "Lv ?" ---------- */
const Kunye = {
  b: null, ac_: null, yz: '',
  /** eşya oranları [nadirlik, yüzde], ötekiler [resim, ad, oran] */
  veri(b) {
    const S = G.S, L = this.L = Sira.liste(b), m = b.ulu ? 1 : Sira.carp(L), T = Gan.T_(), U_ = Gan.U_().map(u => u.ad).join(_y(` ${_t('898i6nm', 'ya da')} `)), O = (a, ilk) => Sira.kat(a, m).map((v, j) => [ilk + j, v]).filter(q => q[1] > 0), P = v => yuz(Math.min(100, v * m)), kn = k => [`kanat`, susOf('kanat', k).ad, Dukkan.var_('kanat', k) ? _y(_t('f9jzmek', 'senin')) : P(KANK[k].o * (Gan.hak(k).n > 0 ? 1 : 1 / 3))], V = { yer: _t('whryb05', 'Dünya'), O: [], E: [], hak: '', kes: '', m };
    if (b.zin) {
      const R = b.R, B = R.B, k = R.k; V.yer = B.ad + ' · ' + ZINK[k][0];
      if (B.oz === 'akin') { V.O = O(BRO[k], 1); V.E.push(['takim', _t('ydkr5ad', '{0} takımı parçası', T.b.ad), P(TKO.b)]); if (k) V.E.push(['ulu', U_, P(ULO.a)]); V.E.push(['mus', _t('a823l6v', 'Örs muskası'), _y(_t('c46r9v9', 'kesin'))]); V.hak = _t('1r9ao5q', 'Bugün {0} ödül hakkın var', Birlik.hak()); V.kes = _t('h56sfo7', 'En geç {0} yenişte efsanevi eşya kesin', Math.max(1, BRK - Birlik.d.s)); }
      else if (B.oz === 'altin') { V.E.push(['coin', _t('wpi69b7', '≈ {0} altın', fmt(Math.round((Zindan.altinT(R.lv, k) * .6 + (R.top || 0) + (R.av || 0)) / 100) * 100)), _y(_t('c46r9v9', 'kesin'))]); V.hak = _t('zfv1ciw', 'Bugün {0} hakkın var', Zindan.ozk('altin')); }
      else if (B.oz === 'tas') { V.E.push(['tas', _t('x4voni1', '{0} takı taşı', (R.tas || 0) + 2 + k), _y(_t('c46r9v9', 'kesin'))], ['tas', _t('4xxiuou', 'Üst basamak takı taşı'), _y(_t('c46r9v9', 'kesin'))]); V.hak = _t('zfv1ciw', 'Bugün {0} hakkın var', Zindan.ozk('tas')); }
      else if (B.oz === 'efsane') { V.O = [[3, ZOE[k]]]; V.E.push(['yildizt', _t('6lmbiog', '{0} efsane kırığı', k > 1 ? 2 : 1), _y(_t('c46r9v9', 'kesin'))]); V.hak = _t('0ebnpyb', 'Bu hafta {0} hakkın var', Zindan.ozk('efsane')); }
      else { V.O = O(ZINK[k][3], 0); V.E.push(['takim', _t('ydkr5ad', '{0} takımı parçası', T.z.ad), P(TKO.z[k])]); if (k > 1) V.E.push(['ulu', U_, P(ULO.a)], kn('kork')); V.hak = _t('nndz49c', '{0} sandık hakkın var', Zindan.kalan()); }
      /* hak bittiyse eşya gelmez; kart da göstermesin */
      if (!(B.oz ? Zindan.ozk(B.oz) : Zindan.kalan())) { V.O = []; V.kes = ''; V.E = B.oz && B.oz !== 'akin' ? [] : [['coin', _t('jrnykn6', 'Az altın ve deneyim'), _y(_t('c46r9v9', 'kesin'))]]; V.hak = B.oz === 'efsane' ? _t('vzzze4w', 'Bu haftaki hakkın bitti') : _t('9x8ps3o', 'Bugünkü hakkın bitti, eşya gelmez'); }
    } else if (b.ada && !b.dyr) { const i = b.i, t = Ada.gun(i); V.yer = _t('tvgrsii', 'Kızıl Ada'); V.O = O(Ada.oran(i), 1); if (t) { V.E.push(['takim', _t('ydkr5ad', '{0} takımı parçası', T.b.ad), P(TKO.b)]); if (i > 1) V.E.push(['ulu', U_, P(ULO.a)]); } if (i > 5) V.E.push(kn('karask')); V.hak = t ? _t('6kgdmnu', 'Bugün {0} tam ödül hakkın var', t) : _t('j1hjb9d', 'Bugünkü tam ödülün bitti, oranlar üçte bire indi'); V.kes = _t('zo9fwx2', '{0}En geç {1} yenişte efsanevi kesin', Ada.d.y[i] ? '' : `${_t('ulm84e0', 'İlk yenişte en az destansı.')} `, Ada.kesin(i)); }
    else if (b.dyr) { const t = Dyr.gun(b.i), h = b.B.h; V.yer = BIO[b.B.bi].ad; V.O = O(Dyr.oran(b.i), 0); if (t) V.E.push(['tas', _t('x4voni1', '{0} takı taşı', h ? 3 : 1), _y(_t('c46r9v9', 'kesin'))], ['mus', _t('a823l6v', 'Örs muskası'), h ? _y(_t('c46r9v9', 'kesin')) : '%35']); V.hak = t ? _t('6kgdmnu', 'Bugün {0} tam ödül hakkın var', t) : _t('0icyinq', 'Bugünkü tam ödülün bitti, oranlar düştü'); V.kes = _t('yas7v5l', 'Efsanevi eşya Öte Âlem’den, Kızıl Ada’dan ve grup bosslarından düşer'); }
    else if (b.tek) { const mh = !b.no, ilk = !mh && b.no > Tek.d.en; V.yer = mh ? _t('4fojl1t', 'Yedi Mühür') : _t('blu09m1', 'Ata Sınavı'); V.O = mh ? [[3, 88], [4, 12]] : ilk ? [[b.no % 5 ? 2 : 3, 99], [4, 1]].map((q, j, A) => j || b.no % 5 === 0 ? q : [2, 88]).concat(b.no % 5 ? [[3, 11]] : []).sort((x, y) => x[0] - y[0]) : TEKO.map((v, j) => [1 + j, v]); V.E.push(['tas', _t('mf47han', 'Takı taşı'), mh ? '' : _y(_t('c46r9v9', 'kesin'))]); if (mh) V.E = [['mus', _t('tksvjxh', '2 örs muskası'), _y(_t('c46r9v9', 'kesin'))], ['akce', _t('7hjjt7t', '40 Gök Akçe'), _y(_t('c46r9v9', 'kesin'))]]; V.hak = mh ? _t('0vhavkx', 'Haftada bir kez') : ilk ? _t('vwces4k', 'İlk geçiş, hak istemez') : _t('uz34pgv', 'Bugün {0} tekrar hakkın var', Tek.hak()); }
    else if (b.ulu) { V.yer = _t('6w8l1zt', 'Akşam buluşması'); V.E.push(['coin', _t('1z37n13', 'Altın, tamga ve deneyim'), _t('jwd9nsv', 'payına göre')], kn('zumrut')); V.hak = _t('vgaaz99', 'Herkes aynı cana vurur'); }
    else if (b.solo) { V.yer = _t('k4jghp3', 'Hikâye'); V.O = O([14, 73, 12.3, .7], 1); V.E.push(['canta', _t('3ahwctq', 'İkinci bir eşya'), '%40'], ['takim', _t('ydkr5ad', '{0} takımı parçası', T.b.ad), P(TKO.d)], ['ulu', U_, P(ULO.d)], kn(b.k === 'erlik' ? 'erlikk' : 'gokk')); V.hak = _t('f6z85yj', 'Yalnız senin görevin için'); }
    else { const t = Saat.hak(), d = Saat.d; V.yer = _t('uegh6ji', 'Öte Âlem'); V.O = t ? O(SBO, 2) : [[0, 55], [1, 39.5], [2, 5.2], [3, .3]]; if (t) V.E.push(['canta', _t('3ahwctq', 'İkinci bir eşya'), '%40'], ['takim', _t('ydkr5ad', '{0} takımı parçası', T.b.ad), P(TKO.d)], ['ulu', U_, P(ULO.d)], kn(b.k === 'erlik' ? 'erlikk' : 'gokk'), ['mus', _t('a823l6v', 'Örs muskası'), _y(_t('c46r9v9', 'kesin'))]); V.hak = t ? _t('m1hxol6', 'Bugün {0} değerli ödül hakkın var', t) : _t('stap5fn', 'Bugünkü üç değerli ödülünü aldın'); if (t) V.kes = _t('75mwp6f', 'En geç {0} yenişte efsanevi, {1} yenişte göksel kesin', Math.max(1, SBKES - d.s), Math.max(1, SBULU - d.u)); }
    return V;
  },
  ic(k) { return k === 'yildizt' ? ic(k) : odIc([{ takim: 'tkm', ulu: 'slh', coin: 'altin', canta: 'goz' }[k] || k]); },
  ac(b) {
    if (!b?.alive) return; const e = $('#knk'), V = this.veri(b), L = this.L, G4 = L.filter(q => !q.gez && q.y >= SIRE).length > 1, i = L.find(q => q.ben)?.s, ag = Math.round(b.agir() * 100), B = b.B, top = V.O.reduce((a, q) => a + q[1], 0), f = b.lv - G.S.lvl; this.ac_ = b; this.ot = Date.now(); e.hidden = false; e.style.setProperty('--c', b.col);
    e.innerHTML = `<button class="knkp" aria-label="${_t('jm0pyv8', 'Kapat')}">${ic('kapa')}</button><h3>${esc(b.name)}</h3><p class="knyr">${_t('eo7ik9s', '<b {0}>Lv {1}</b> · {2}', ` class="${f > 3 ? 'zr' : f < -8 ? 'ky' : ''}"`, sev(b.lv), esc(V.yer))}</p>
<div class="knoz"><span><small>${_t('suhuke6', 'Canı')}</small><b>${Sg.sk(b.soloHp())}</b></span><span><small>${_t('tcyqv4n', 'En ağır vuruşu')}</small>${_t('l34i51x', '<b {0}>canının %{1}’{2}</b>', ` class="${ag > 40 ? 'zr' : ''}"`, ag, ek3(ag))}</span></div>${B.ip ? `<p class="knip">${B.ip}</p>` : ''}
<h4>${_t('3rdgsly', 'Ne düşürür?{0}', V.m > 1 ? ` <small>${_t('l1zjgcs', '{0}. sıradasın, {1}', i, carpY(V.m))}</small>` : '')}</h4>${V.O.length ? `<div class="oran">${V.O.slice().reverse().map(([r, v]) => `<div style="--c:${RAR[r].c};--k:${(v / 60).toFixed(3)}"><span>${_t('fvgfd0f', '{0} eşya', RAR[r].ad)}</span><i></i><b>${yuz(+v.toFixed(v < 1 ? 2 : 1))}</b></div>`).join('')}</div>${top < 98 ? `<p class="knnt">${_t('3c7ckt6', '%{0} olasılıkla eşya düşmez.', Math.round(100 - top))}</p>` : ''}` : ''}${V.E.length ? `<ul>${V.E.map(q => `<li>${this.ic(q[0])}<span>${q[1]}</span><b>${q[2]}</b></li>`).join('')}</ul>` : ''}
<p class="knnt">${[V.hak, V.kes].filter(Boolean).join('. ')}.</p>${!b.tek && !b.solo && !b.ulu ? `<div class="crp"><small>${_t('7e8tukc', 'Hasar sırasına göre düşme oranı')}</small>${SIRK.map((v, j) => `<span class="${G4 && i === j + 1 ? 'on' : ''}">${j + 1}. ${carpY(v)}</span>`).join('')}</div>` : ''}${Grup.n() > 1 && !Zindan.on && !Arena.on ? `<button class="btn gold" data-gy>${_t('nf7ioqy', 'Grubumu buraya çağır')}</button>` : ''}`;
    e.scrollTop = 0; Snd.fx('ui');
  },
  kapat() { this.ac_ = null; const e = $('#knk'); if (e) e.hidden = true; },
  /** her karede: düğme bossun başını izler */
  ciz() {
    const e = $('#kny'), q = $('#tgq'); if (!e) return; const kap = UI.cur || Cine.on || Sahne.on || Foto.on || !G.started, b = kap ? null : G.bos(75), v = !!b?.alive && b.t > 1; if (this.ac_ && (kap || !this.ac_.alive)) this.kapat(); this.b = v ? b : null; if (q.hidden === v) q.hidden = !v; let g = v; if (v) {
      _v3.set(b.pos.x, b.pos.y + b.h * 1.05 + .35, b.pos.z).project(Rn.cam); const W = Rn.w, H = Rn.h, x = (_v3.x * .5 + .5) * W, y = (.5 - _v3.y * .5) * H, kt = !$("#ek")?.hidden, ust = (H > W ? kt ? 300 : 232 : kt ? 134 : 66) + this.pay; g = _v3.z < 1 && x > 24 && x < W - 24 && y > (G.target === b ? ust : -H * .4) && y < H * .72; if (g) { e.style.transform = `translate(${x.toFixed(1)}px,${Math.max(ust, y).toFixed(1)}px) translate(-50%,-100%)`; const m = _t('8wh95vz', 'Lv {0}', sev(b.lv)), f = b.lv - G.S.lvl; if (this.yz !== m + (f > 3)) { this.yz = m + (f > 3); e.firstChild.textContent = m; e.classList.toggle('zr', f > 3); } }
    } if (e.hidden === g) e.hidden = !g;
  },
  pay: 0,
  kur() {
    if ($('#kny')) return; $('#hud').insertAdjacentHTML('beforeend', `<button id="kny" hidden aria-label="${_t('mwdsgx0', 'Bossun seviyesi ve ne düşürdüğü')}"><b></b><i>?</i></button><button id="brl" hidden aria-label="${_t('4q4gjjj', 'Grup ve hasar sıralaması')}"></button>`); $('#tgt').insertAdjacentHTML('beforeend', `<button id="tgq" hidden aria-label="${_t('mwdsgx0', 'Bossun seviyesi ve ne düşürdüğü')}">?</button>`); document.body.insertAdjacentHTML('beforeend', `<div id="knk" role="dialog" aria-label="${_t('bamrtad', 'Boss künyesi')}" hidden></div><button id="hsk" hidden></button>`);
    const ac = e => { e.stopPropagation(); this.ac_ ? this.kapat() : this.ac(this.b); }; for (const s of ['#kny', '#tgq']) { $(s).onclick = ac; $(s).onpointerdown = e => e.stopPropagation(); } $('#knk').onclick = e => { if (e.target.closest('.knkp')) this.kapat(); else if (e.target.closest('[data-gy]')) { Grup.yanima(); this.kapat(); } };
    document.addEventListener('pointerdown', e => { if (this.ac_ && Date.now() - this.ot > 250 && !e.target.closest('#knk,#kny,#tgq')) this.kapat(); }, true); $('#hsk').onclick = () => Sira.kapat(); $('#brl').onpointerdown = e => e.stopPropagation(); $('#brl').onclick = () => { const O = G.S.opt ||= {}; O.brl = O.brl === 0 ? 1 : 0; Sira.t = 0; Snd.fx('ui'); };
    const d = document.createElement('i'); d.style.cssText = 'position:fixed;top:0;height:var(--st);width:1px;visibility:hidden'; document.body.append(d); this.pay = d.offsetHeight; d.remove();
  }
};
/** yüzdenin son sesine göre iyelik eki: %34’ü, %20’si */
const ek3 = n => n % 10 ? ['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'][n % 10] : ['ü', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'][n / 10 % 10];

/* ---------- sayfa ---------- */
PAN.akin = {
  ad: _t('o9kp1zn', 'Grup Bossu'), st: 1, tabs: [['akin', _t('ykn48k4', 'Grup bossları')], ['grup', _t('fj8vp85', 'Grubum')]],
  sec(U_) { const s = U_.st; if (s.i === undefined) { s.i = AKB; for (const i of Birlik.L) if (Birlik.acik(i, 0)) s.i = i; s.k = 0; for (let k = 1; k < 3; k++) if (Birlik.acik(s.i, k) && Birlik.oner(s.i, k) <= G.power() * 1.1) s.k = k; } return [s.i, s.k]; },
  body(U_) {
    if (U_.tab === 'grup') return this.grup(); const [i, k] = this.sec(U_), B = ZINB[i], S = G.S, sg = G.power(), on = Birlik.oner(i, k), a = Birlik.acik(i, k), r = Zindan.d.r[i + '.' + k], n = Grup.n(), h = Birlik.hak(), w = BRO[k];
    return `<div class="arl zil">${Birlik.L.map(j => { const b = ZINB[j], v = S.lvl >= b.ac; return `<button data-a="aksec" data-v="${j}" class="${j === i ? 'sel' : ''} ${v ? '' : 'kpl'}" aria-pressed="${j === i}" style="--c:${b.c}"><img alt="" src="${Birlik.im(b)}"><span><b>${b.bad}</b><small>${v ? b.s : _t('min07ur', '{0}. seviyede açılır', sev(b.ac))}</small></span><span class="ap"><b>${sev(b.lv)}.</b><small>${_t('q8d8axe', 'seviye')}</small></span></button>`; }).join('')}</div>
<div class="seg zik">${ZINK.map((z, j) => `<button data-a="akkad" data-v="${j}" aria-pressed="${j === k}" class="${j === k ? 'sel' : ''}" ${Birlik.acik(i, j) ? '' : 'disabled'}><b>${z[0]}</b><small>${Birlik.acik(i, j) ? _t('ezb984m', '{0}. seviye', sev(Zindan.seviye(i, j))) : S.lvl < B.ac ? _t('xmknhap', 'Kapalı') : _t('9hu1ttv', '{0} bitince', ZINK[j - 1]?.[0])}</small></button>`).join('')}</div>
<div class="det etk" style="--c:${B.c}"><h4>${B.bad} <small class="note">${B.un}</small></h4><p>${B.ip}</p><p class="note"><b>${adaTip(B)}</b></p><p class="note">${_t('9y0dzqv', 'Önerilen SG <b {0}>{1}</b> · seninki {2}{3}', ` class="${sg >= on ? 'up' : 'dn'}"`, Sg.yaz(on), Sg.yaz(sg), r ? ` ${_t('8gad2mi', '· en iyi süren {0}', esn(r))}` : '')}</p><p class="note">${n > 1 ? _t('vvim1ef', 'Grubunda <b>{0} kişi</b> var. Sen girince hepsine haber gider.', n) : _t('uhijtgh', 'Grubun yok. Girersen yanına üç gezgin katılır; bir dostun gelirse yerlerini ona bırakırlar.')}</p><div class="row"><button class="btn gold" data-a="akgir" ${a ? '' : 'disabled'}>${!a ? _t('xmknhap', 'Kapalı') : n > 1 ? _t('uages9u', 'Grupla gir') : _t('5fmrdxt', 'Gezginlerle gir')}</button><span class="cost">${h ? _t('1r9ao5q', 'Bugün {0} ödül hakkın var', h) : _t('8h8atbt', 'Bugünkü ödüllerini aldın. Yine de yardım edebilirsin')}</span></div></div>
<h3>${_t('206t6r4', 'Ne düşürür?')}</h3><div class="oran">${[3, 2, 1, 0].map(j => `<div style="--c:${RAR[j + 1].c};--k:${w[j] / 60}"><span>${_t('fvgfd0f', '{0} eşya', RAR[j + 1].ad)}</span><i></i><b>${yuz(w[j])}</b></div>`).join('')}</div><p class="note">${_t('yznszwx', 'Her yenişte bir eşya, altın, düş tozu ve örs muskası. {0} takımının parçası {1}{2}. En geç {3} yenişte efsanevi kesin. Günde iki hak, birikmez.', Gan.T_().b.ad, yuz(TKO.b), k ? _t('ymodtun', ', ulu eşya {0}', yuz(ULO.a)) : '', Math.max(1, BRK - Birlik.d.s))}</p>
<h3>${_t('9wfm44c', 'Hasar sıralaması')}</h3><div class="crp by">${SIRK.map((v, j) => `<span>${_t('yk42f57', '<b>{0}.</b> düşme oranı {1}', j + 1, carpY(v))}</span>`).join('')}</div><p class="note">${_t('koz27wd', 'En az iki gerçek oyuncu vurunca geçerlidir. Bütün ortak bosslarda ve dostla girilen zindanlarda da sayılır. Dövüşürken solda kimin ne kadar vurduğu yazar.')}</p>`;
  },
  grup() {
    const d = Grup.d, L = Grup.uyeler(), ld = Grup.lider(), O = [...G.others.values()].filter(o => !Grup.oku(Net.peers.get(o.net.id))), A = d ? [] : Grup.acik(), kis = (q, s, b) => `<div><img alt="" src="${q.ben ? Icon.hero(G.pl.p.l, G.pl.p.w) : q.o ? Icon.hero(q.o.p.l, q.o.p.w) : ''}"><span><b>${esc(q.ad)}</b><small>${s}</small></span>${b || ''}</div>`;
    return `${d ? `<h3>${_t('lkfssvu', 'Grubun')} <small class="note">${L.length} / ${GRN}</small></h3><div class="li">${L.map(q => kis(q, _t('8ft1agw', '{0}. seviye {1}{2}{3}', q.sv, CLS[q.c].ad, q.lid ? ` ${_t('2syfwt6', '· lider')}` : '', q.ben ? ` ${_t('7s7zocg', '· sen')}` : ''), ld && !q.ben ? `<button class="btn sec" data-a="grat" data-v="${esc(q.id)}">${_t('2w3d52x', 'Çıkar')}</button>` : '')).join('')}</div><div class="row"><button class="btn gold" data-a="gryan" ${L.length > 1 ? '' : 'disabled'}>${_t('uvykeda', 'Yanıma çağır')}</button><button class="btn sec" data-a="gracik" ${ld ? '' : 'disabled'} aria-pressed="${!!d.a}">${d.a ? _t('w3jigng', 'Herkese açık') : _t('lbc5ak4', 'Yalnız çağrıyla')}</button><button class="btn sec" data-a="grayr">${_t('pkytmpo', 'Ayrıl')}</button></div>`
      : `<p>${_t('g2fdmfo', 'En çok beş kişilik bir grup kur. Güçlü bosslara birlikte girin, birbirinizi yanınıza çağırın. Üyelerin canı solda görünür.')}</p><div class="row"><button class="btn gold" data-a="grkur">${_t('g8w4v4z', 'Grup kur')}</button></div>${A.length ? `<h3>${_t('e2anqyo', 'Açık gruplar')}</h3><div class="li">${A.map(([id, U]) => kis(U[0], _t('1tu842i', '{0} / {1} kişi · {2}', U.length, GRN, U.map(q => esc(q.ad)).slice(1).join(', ')), `<button class="btn" data-a="grkat" data-v="${esc(id)}">${_t('lnvhuog', 'Katıl')}</button>`)).join('')}</div>` : ''}`}<h3>${_t('wmo7hdp', 'Grubuna çağır')}</h3>${O.length ? `<div class="li">${O.map(o => { const c = Grup.cg[o.net.id] > Date.now() - 4e4; return kis({ o, ad: o.name }, _t('o178b15', '{0}. seviye {1}', o.sv, CLS[o.p.c].ad), `<button class="btn ${c ? 'sec' : ''}" data-a="grcag" data-v="${esc(o.net.id)}" ${L.length < GRN ? '' : 'disabled'}>${c ? _t('f7x6at4', 'Çağrıldı') : _t('dw4a5u5', 'Çağır')}</button>`); }).join('')}</div>` : `<p>${Net.n ? _t('3k5syfy', 'Dünyadaki herkes bir grupta.') : _t('33obksy', 'Şu an dünyada başka oyuncu yok. Bir arkadaşın girince burada görünür.')}</p>`}`;
  },
  alt(U_) { if (U_.tab === 'grup') return ''; const [i, k] = this.sec(U_), a = Birlik.acik(i, k), n = Grup.n(); return `<div class="alt"><small>${_t('4reqpwd', '{0} · SG {1}', ZINK[k][0], Sg.kisa(Birlik.oner(i, k)))}</small><button class="btn gold" data-a="akgir" ${a ? '' : 'disabled'}>${!a ? _t('xmknhap', 'Kapalı') : n > 1 ? _t('uages9u', 'Grupla gir') : _t('5fmrdxt', 'Gezginlerle gir')}</button></div>`; },
  stage(U_) { const B = ZINB[this.sec(U_)[0]], b = B.g ? new Hukum(Object.assign({}, B, { sc: 1 })) : new Beast(B.m, 1); let t = 2; return [{ root: b.root, h: b.h * 1.04, b: b.H || b, update: dt => { b.update(dt, { mv: 0 }); if ((t -= dt) < 0 && !b.act) { t = 4 + rnd() * 3; b.play(rnd() < .5 ? 'a1' : 'cast', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * (U_.tab === 'grup' ? 1.12 : 1.5), w: Math.max(1.6, b.h * 1.1), c: B.c, yaw: .4, ...(U_.tab === 'grup' ? {} : { ly: .2 }), im: B.im ? rsm(B.im) : rsm('m_' + B.m) }, B.bad, B.ad]; }
};
Object.assign(ACT, {
  aksec(v, U_) { const s = U_.st; s.i = +v; s.k = 0; for (let k = 1; k < 3; k++) if (Birlik.acik(s.i, k) && Birlik.oner(s.i, k) <= G.power() * 1.1) s.k = k; UI.redraw(1); }, akkad(v, U_) { U_.st.k = +v; UI.redraw(); }, akgir(v, U_) { Birlik.gir(...PAN.akin.sec(U_)); },
  grkur() { Grup.kur(); }, grkat(v) { Grup.katil(v); }, grayr() { Grup.ayril(); }, grcag(v) { Grup.cagir(v); UI.redraw(); }, gryan() { Grup.yanima(); }, gracik() { if (!Grup.lider()) return; Grup.d.a = Grup.d.a ? 0 : 1; Grup.yaz(); }, grat(v) { if (!Grup.lider()) return; Net.ev('gt', v); Grup.at.add(v); Grup.im = ''; UI.toast(_t('8s8pot2', 'Gruptan çıkarıldı')); UI.redraw(); }
});
UNV.push({ k: 'akn1', g: 'savas', r: 2, ad: _t('thulf5f', 'Omuz Verenler'), s: _t('ux348rk', '5 grup bossu yen'), n: 5, h: S => S.akn?.n || 0, o: { atk: 2, hp: 2 } }, { k: 'akn2', g: 'savas', r: 4, ad: _t('m91lj57', 'Bir Yumruk'), s: _t('crk0yzi', 'Gerçek oyuncularla 30 grup bossu yen'), n: 30, h: S => S.akn?.g || 0, o: { atk: 5, hp: 4, def: 2 } });

/* ---------- oyuna bağlantılar ---------- */
{
  const nv = G.netEv; G.netEv = function (q, t, a) { if (t === 'gd' || t === 'gt' || t === 'gy' || t === 'ga') { Grup.olay(q, t, a); return; } return nv.call(this, q, t, a); };
  const dr = Son.dar; Son.dar = function (b) { Sira.basla(b); try { return dr.call(this, b); } finally { Sira.m = 1; } };
  const za = Zindan.adim; Zindan.adim = function (dt) { const r = za.call(this, dt); Birlik.adim(); return r; };
  const st = G.step; G.step = function (d) { const r = st.call(this, d); if (this.started) { Grup.adim(d); Sira.adim(d); } return r; };
  const dc = UI.draw2d; UI.draw2d = function (dt) { const r = dc.call(this, dt); Kunye.ciz(); return r; };
  const en = UI.enter; UI.enter = function () { const r = en.call(this); Kunye.kur(); Grup.d = null; Grup.bk = 0; Grup.im = ''; Grup.eL = null; Sira.kt = null; Sira.im = ''; if (!this.M.some(q => q[0] === 'akin')) this.M.push(['akin', 'akin', _t('o9kp1zn', 'Grup Bossu'), '']); return r; };
  RHA.akin = 12; SIC.akin = { akin: 'boss', grup: 'akin' };
  GL.akin = '<circle cx="12" cy="6.500" r="3.600"/><circle cx="4.700" cy="9.300" r="2.600"/><circle cx="19.300" cy="9.300" r="2.600"/><path d="M5.600 21c0-6 2.400-9.600 6.400-9.600s6.400 3.600 6.400 9.600z"/><path d="M.900 19.500c0-4.200 1.300-6.600 3.800-6.600.700 0 1.200.1 1.700.4-1.600 1.700-2.400 3.900-2.600 6.200zM23.100 19.500c0-4.200-1.300-6.600-3.800-6.600-.700 0-1.200.1-1.700.4 1.600 1.700 2.400 3.900 2.600 6.200z"/>';
  SYF.push({ k: 'akin', b: 'macera', ad: _t('o9kp1zn', 'Grup Bossu'), ic: 'akin', r: 45, s: [['akin', 'akin', _t('ykn48k4', 'Grup bossları'), 'boss'], ['akin', 'grup', _t('fj8vp85', 'Grubum'), 'akin']], c: () => Grup.n() > 1 ? _t('4ia4u54', 'Grubun {0} kişi', Grup.n()) : _t('1r9ao5q', 'Bugün {0} ödül hakkın var', Birlik.hak()) });
}
