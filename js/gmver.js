'use strict';
/* ==================== ARMAĞAN VİTRİNİ ==================== */
/* Yönetimin göndereceği her şey burada resmiyle, adıyla ve özellikleriyle seçilir: eşya, yoldaş, binek, at,
   kostüm, kanat, silah, aura, iz, unvan, taş ve kese. Alan oyuncu da aynı kartları görür.
   Yeni türler deftere ayrı bir listede (ar2, kd2) yazılır; oyunu güncel olmayan oyuncu onları yarım almaz,
   güncelleyince karşısına çıkar. */
const HSV = [[0, _t('3l0ifq1', 'Alanın seviyesi')], [100, '100'], [250, '250'], [500, '500'], [750, '750'], [1000, '1000']];
const HPET = [...PETS0.map(p => ({ p })), ...SUS.pet.map(q => ({ p: q.p, s: q.s }))];
/** renkli kese resimleri: [açık, koyu, çizim] */
const HRS = {
  altin: `<circle cx="24" cy="27" r="16" fill="#8a4a08"/><circle cx="24" cy="24" r="16" fill="url(#a)"/><circle cx="24" cy="24" r="11.500" fill="none" stroke="#9a5a10" stroke-width="1.600"/><path d="M24 15.500 26.600 21l6 .7-4.400 4.100 1.200 5.900L24 28.800l-5.400 2.900 1.200-5.900-4.400-4.100 6-.7z" fill="#fff3c0"/>${_t('n30jdbv', '|#ffe58a|#d98a14')}`,
  akce: `<circle cx="24" cy="27" r="16" fill="#0c2a5a"/><circle cx="24" cy="24" r="16" fill="url(#a)"/><circle cx="24" cy="24" r="12" fill="none" stroke="#dff4ff" stroke-width="1.400" opacity=".8"/><path d="M27.500 15.500a9 9 0 1 0 4.700 12.900 7.200 7.200 0 1 1-4.700-12.900z" fill="#f4fbff"/>${_t('6vu2dfn', '|#a8e4ff|#2a6ad0')}`,
  toz: `<path d="M14 20h20l5 13c1.500 5-2 8-6 8H15c-4 0-7.500-3-6-8z" fill="url(#a)"/><path d="M13 14h22l-3 6H16z" fill="#5a2a8a"/><path d="M14 19.500h20" stroke="#ffd98a" stroke-width="2.400"/><path d="m24 23 1.800 5 5.200.2-4.100 3.200 1.400 5L24 33.500l-4.300 2.900 1.400-5-4.100-3.200 5.200-.2z" fill="#fff4ff"/><circle cx="12" cy="9" r="1.800" fill="#f0c8ff"/><circle cx="30" cy="7" r="2.400" fill="#ffe0ff"/>${_t('bevl6w8', '|#d8a0ff|#6a2ab0')}`,
  iksir: `<path d="M20 8h8v9l8 13c3 6-1 11-7 11H19c-6 0-10-5-7-11l8-13z" fill="#ffffff" opacity=".28"/><path d="M15.500 26h17l3 5c2 5-1.500 8.500-6 8.500h-11c-4.500 0-8-3.500-6-8.500z" fill="url(#a)"/><rect x="18.500" y="5" width="11" height="5" rx="1.600" fill="#a8703a"/><circle cx="20" cy="32" r="1.800" fill="#ffd0c8"/><circle cx="27" cy="35" r="1.300" fill="#ffd0c8"/><path d="M17 27c-2 3-3.500 5-3 8" stroke="#fff" stroke-width="1.600" fill="none" opacity=".7"/>${_t('kemohkd', '|#ff7a6a|#c01c28')}`,
  mus: '<path d="M8 12h32L24 40z" fill="url(#a)"/><path d="M12.500 14.500h23L24 34.500z" fill="none" stroke="#ffe9b0" stroke-width="1.600"/><circle cx="24" cy="21" r="4.400" fill="#5ae0dc"/><circle cx="22.700" cy="19.700" r="1.300" fill="#fff"/><path d="M24 6v6" stroke="#e8c070" stroke-width="2.200"/><circle cx="24" cy="6" r="2.200" fill="#e8c070"/>|#d06a3a|#6a2414',
  yum: `<path d="M24 5c8 0 14 12 14 21s-6 15-14 15-14-6-14-15S16 5 24 5z" fill="url(#a)"/><path d="m11 25 5-4 5 4 5-4 5 4 6-4.500" stroke="#ffd46a" stroke-width="2.600" fill="none"/><path d="m11.500 31 5-3.500 5 3.500 5-3.500 5 3.500 5-3.500" stroke="#fff" stroke-width="1.800" fill="none" opacity=".8"/><ellipse cx="19" cy="14" rx="3" ry="5" fill="#fff" opacity=".45" transform="rotate(20 19 14)"/>${_t('p4m99tp', '|#8ff0e0|#1a7a8a')}`,
  tamga: `<path d="m24 4 5 5 7-.500.500 7 5 5-5 5 .500 7.500-7.500-.500-5.500 5-5-5-7.500.500.500-7.500-5-5 5-5-.500-7 7.500.500z" fill="url(#a)"/><circle cx="24" cy="21" r="9.500" fill="none" stroke="#fff0c8" stroke-width="1.600"/><path d="M24 14v14M19 17v5c0 3 10 3 10 0v-5" stroke="#fff0c8" stroke-width="2.200" fill="none"/>${_t('5jqsoae', '|#ff8a5a|#a01c2a')}`,
  xp: `<path d="M12 27h24l-3 10c-1 3-3 4-6 4h-6c-3 0-5-1-6-4z" fill="url(#a)"/><path d="M10 24h28v4H10z" fill="#e8c070"/><path d="M24 22c-5-4 3-6 0-10-1.500-2 0-5 2-7M18 21c-3-3 1-5 0-8" stroke="#d8f4ff" stroke-width="2.200" fill="none" opacity=".85" stroke-linecap="round"/><circle cx="24" cy="34" r="2.600" fill="#ffb45a"/>${_t('a06j5mx', '|#5ab88a|#1a5a4a')}`,
  goz: '<path d="M11 18h26l3 18c.500 3-2 5-4.500 5h-23C10 41 7.500 39 8 36z" fill="url(#a)"/><path d="M17 18v-4a7 7 0 0 1 14 0v4" stroke="#7a4a20" stroke-width="3" fill="none"/><path d="M9.500 26h29" stroke="#ffe0a0" stroke-width="1.800"/><rect x="20" y="23" width="8" height="7" rx="1.500" fill="#ffd46a"/>|#c88a4a|#6a3a14',
  yem: '<path d="M12 18c-4 6-5 14-2 19 2 4 26 4 28 0 3-5 2-13-2-19z" fill="url(#a)"/><path d="M13 12h22l-2 7H15z" fill="#a87a3a"/><path d="M14 18.500h20" stroke="#6a3a10" stroke-width="2"/><path d="M24 35V24m0 4-4-3m4 3 4-3m-4 7-4-3m4 3 4-3" stroke="#ffe48a" stroke-width="2" fill="none"/>|#e0b870|#8a5a20',
  tuy: `<path d="M38 6C22 8 11 19 10 34l-3 7 3-1 3-5c14 0 24-11 25-29z" fill="url(#a)"/><path d="M11 36C16 25 24 16 34 10" stroke="#fff" stroke-width="1.600" fill="none"/><path d="m17 27 1-8M23 21l1-8M20 24l9 0M25 19l8-1" stroke="#fff" stroke-width="1.100" opacity=".7"/>${_t('k6agudq', '|#ffe9a0|#e08a1a')}`,
  tas: `<path d="M10 14 24 6l14 8v17L24 41 10 31z" fill="url(#a)"/><circle cx="18" cy="18" r="2.400" fill="#fff"/><circle cx="30" cy="18" r="2.400" fill="#fff"/><circle cx="24" cy="24" r="2.400" fill="#fff"/><circle cx="18" cy="30" r="2.400" fill="#fff"/><circle cx="30" cy="30" r="2.400" fill="#fff"/>${_t('uyeh0ig', '|#ff9ab0|#b01c4a')}`
};
const HNE = { altin: _t('gsjd3ol', 'Demirci, sentez ve alışverişte harcanır.'), akce: _t('k6kdjwn', 'Gök Dükkânı’nda kostüm, silah ve aura alır.'), toz: _t('b9hxh9p', 'Birleştirme, bölme ve dilek için gerekir.'), iksir: _t('dibuyio', 'Canı bir anda doldurur.'), mus: _t('f4fvb2l', 'Örste basamak düşmesini önler, şansı artırır.'), yum: _t('rbge6ps', 'Kırınca rastgele bir yoldaş çıkar.'), tamga: _t('redaulw', 'Etkinlik dükkânında harcanır.'), xp: _t('fb0uhib', 'Süresi boyunca av deneyimi %50 fazla.'), goz: _t('859u9id', 'Çantaya kalıcı 20 göz ekler.'), yem: _t('c3m1b21', 'Bineğin yıldızını büyütür.'), tuy: _t('qlvy9uv', 'Kanadın yıldızını büyütür.'), tas: _t('8cd585k', 'Tombala kartını doldurur.') };
{ const r = {}; for (const k in HRS) { const [d, a, b] = HRS[k].split('|'); r[k] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${d}</svg>`); } Object.assign(HRS, r); }

/** eski sürümlerin tanımadığı türler */
const HYT = new Set(['esy', 'yav', 'bnk', 'at', 'unv', 'gem', 'yem', 'tuy']);
const Hed = {
  /* ---- değerler kısa yazıdır; bozuk değer null olur ---- */
  sayi: (v, a, b) => { const n = Math.round(+v); return Number.isFinite(n) ? clamp(n, a, b) : a; },
  /** eşya: yer.nadirlik.basamak.seviye.tür   (tür n düz, z ve b takım, u0 ve u1 ulu) */
  es(v) { const [s, ra, up, lv, t] = String(v).split('.'); if (!SLOT[s]) return null; return { s, ra: this.sayi(ra, 0, 5), up: this.sayi(up, 0, 9), lv: this.sayi(lv, 0, SVEN), t: ['z', 'b', 'u0', 'u1'].includes(t) ? t : 'n' }; },
  /** verilen sınıfın gözüyle çalışır */
  sinifla(c, f) { const S = G.S, o = S.cls; if (!CLS[c]) c = o; S.cls = c; try { return f(); } finally { S.cls = o; } },
  /** gerçek eşya; i 0 ise yalnız göstermek içindir */
  esya(v, i, sv) {
    const q = typeof v === 'string' ? this.es(v) : v, S = G.S; if (!q) return null; const lv = Math.max(1, q.lv ? icS(q.lv) : icS(sv || S.sv || 1)), u = q.t[0] === 'u' ? Gan.U_()[+q.t[1]] : null, s = u ? u.s : q.s, ra = u ? Math.max(3, q.ra) : q.ra, A = iad(s, S.cls);
    const it = { id: i ? S.id++ : 0, s, n: u ? u.ad : q.t !== 'n' ? Gan.parcaAd(q.t, s) : i ? adla(pick(Math.random, IPRE[ra]), pick(Math.random, A)) : adla(IPRE[ra][0], A[Math.min(ra, A.length - 1)]), ra, lv, up: q.up }; if (u) Object.assign(it, { kb: 1.15, ul: u.k, soz: u.soz }); else if (q.t !== 'n') Object.assign(it, { kb: 1.08, tk: q.t }); return it;
  },
  /** yoldaş: sıra.nadirlik.seviye   (nadirlik 9 kendi nadirliği, seviye 0 alana göre) */
  yav(v) { const [i, ra, lv] = String(v).split('.'), q = HPET[+i]; if (!q) return null; const p = JSON.parse(JSON.stringify(q.p)); if (+ra >= 0 && +ra <= 4) p.ra = +ra; p.lv = this.sayi(lv, 0, 100); delete p.secret; if (q.s && !p.soz) p.soz = q.s; return p; },
  gem(v) { const [k, l, n] = String(v).split('.'); return TASL[k] ? { k, l: this.sayi(l, 1, TASN), n: this.sayi(n, 1, 99) } : null; },
  at(v) { const [c, h] = String(v).split('.'); return DON[+c] ? { c: +c, h: this.sayi(h, 1, 100), d: this.sayi(h, 1, 100), k: this.sayi(h, 1, 100), g: 1, ad: DON[+c].ad.slice(0, 14) } : null; },

  /* ---- ad, resim, renk, özellik ---- */
  ad([t, v], sv) {
    if (t === 'esy') { const q = this.es(v); if (!q) return ''; const it = this.esya(q, 0, sv); return (q.t === 'n' ? radSlot(q.ra, q.s) : it.n) + (q.up ? ' +' + q.up : ''); }
    if (t === 'yav') return this.yav(v)?.ad || ''; if (t === 'bnk') return MOUNTS[v]?.ad || ''; if (t === 'at') return DON[parseInt(v)] ? _t('phq98r4', '{0} donlu at', DON[parseInt(v)].ad) : ''; if (t === 'unv') { const u = UNV.find(q => q.k === v); return u ? _t('rmg1p6v', '“{0}” unvanı', u.ad) : ''; }
    if (t === 'gem') { const g = this.gem(v); return g ? _t('h6qyqq6', '{0}. basamak {1}', (g.n > 1 ? g.n + ' × ' : '') + g.l, TASL[g.k].ad) : ''; } if (t === 'yem') return fmt(v) + ' ' + YIL.binek.mad; if (t === 'tuy') return fmt(v) + ' ' + YIL.kanat.mad; return '';
  },
  im([t, v], sv) {
    const r = (s, x = '') => `<img alt="" ${x} src="${s}">`; if (HRS[t]) return hrsR(t); if (t === 'esy') { const it = this.esya(v, 0, sv); return it ? r(Icon.item(it, G.S.cls)) : ''; } if (t === 'yav') { const p = this.yav(v); return p ? r(Icon.pet(p.g)) : ''; } if (t === 'bnk') return MOUNTS[v] ? r(Icon.mob(MOUNTS[v].k)) : ''; if (t === 'at') return r(Icon.mob('y' + parseInt(v)));
    if (t === 'unv') { const u = UNV.find(q => q.k === v); return u ? `<span class="hun">${Unvan.yaz(u)}</span>` : ''; } if (t === 'gem') { const g = this.gem(v); return g ? `<span class="htas">${tasSvg(g.k, g.l)}</span>` : ''; } if (t === 'slh' || t === 'tkm') return r(Icon.item(this.esya({ s: t === 'slh' ? 'silah' : 'zirh', ra: t === 'slh' ? +v : 2, up: 0, lv: 0, t: t === 'slh' ? 'n' : v }, 0), G.S.cls));
    const x = susOf(t, v); return x ? susIc(t, x) : odIc([t, v]);
  },
  renk([t, v]) { if (t === 'esy') { const q = this.es(v); return RAR[q && q.t[0] === 'u' ? Math.max(3, q.ra) : q?.ra || 0].c; } if (t === 'yav') return RAR[this.yav(v)?.ra || 0].c; if (t === 'gem') return TASL[String(v).split('.')[0]]?.c[0] || '#e3b04b'; if (t === 'at') return RAR[DON[parseInt(v)]?.n || 0].c; if (t === 'unv') return UNR[UNV.find(q => q.k === v)?.r]?.[1] || '#ffd98a'; if (t === 'bnk') return '#8fd4ff'; return [].concat(susOf(t, v)?.c || '#e3b04b')[0]; },
  /** [kısa özellikler, uzun açıklama] */
  oz([t, v], sv) {
    if (t === 'esy') { const q = this.es(v); if (!q) return ['', '']; const it = this.esya(q, 0, sv), u = it.ul && Gan.U_().find(x => x.k === it.ul), c = it.tk && Gan.T_()[it.tk]; return [_t('n9gxzj5', '{0}. seviye · Güç {1} · {2}', sev(it.lv), fmt(wear(itemPow(it))), Guc.esya(it)), u ? _t('0vjnqye', '<b>Ulu güç</b> {0}', u.y) : c ? _t('iqw0hpf', '<b>{0} takımı</b> 2 parça: {1}. 4 parça: {2}, {3}', c.ad, Guc.kisa(c.o, 9), c.y[0], c.y[1]) : '']; }
    if (t === 'yav') { const p = this.yav(v); if (!p) return ['', '']; const lv = Math.max(p.lv || 1, Math.floor(icS(sv || G.S.sv || 1) * .3)), y = YVT[p.el], b = ond((2 + p.ra * 2 + lv * .2).toFixed(1)); return [_t('3dqtdhf', '{0} · {1} · {2}. seviye · {3} +%{4}', RAR[p.ra].ad, EL[p.el].ad, sev(lv), PETA.includes(p.el) ? _t('guuit2r', 'Saldırı') : _t('10mx1mf', 'Can'), b), `<b>${y.ad}</b> ${y.y(1 + p.ra * .06 + lv * .005)}.`]; }
    if (t === 'bnk') { const m = MOUNTS[v]; return m ? [Guc.kisa(BOZ[v] || SOZ['binek:' + m.k]?.o || {}, 9), m.d + '.'] : ['', '']; }
    if (t === 'at') { const a = this.at(v); return a ? [Guc.kisa(Yilki.katki(a), 9), _t('71bnqsy', '{0} don. Hız, dayanıklılık ve kut {1} puan. Ağıla girer.', RAR[DON[a.c].n].ad, a.h)] : ['', '']; }
    if (t === 'unv') { const u = UNV.find(q => q.k === v); return u ? [Guc.kisa(u.o, 9), _t('uum32po', 'Oyunda kazanılışı: {0}.', u.s)] : ['', '']; }
    if (t === 'gem') { const g = this.gem(v); return g ? [`${OZN[TASL[g.k].o]} +${_yz(ond(TASL[g.k].v[g.l - 1]))}${g.n > 1 ? _t('4kkmb6n', ', tanesi') : ''}`, _t('ge0ldkt', 'Eşya yuvasına takılır.')] : ['', '']; }
    if (HNE[t]) return ['', HNE[t]]; const z = SOZ[t + ':' + v]; return z ? [Guc.kisa(z.o, 9), z.y ? `<b>${z.y[0]}</b> ${z.y[1]}` : ''] : ['', ''];
  },
  tur: { esy: _t('pz4g7td', 'Eşya'), yav: _t('i4io5eb', 'Yoldaş'), pet: _t('i4io5eb', 'Yoldaş'), bnk: _t('p6xq640', 'Binek'), binek: _t('p6xq640', 'Binek'), at: _t('3ctk8s6', 'At'), unv: _t('3sizn61', 'Unvan'), gem: _t('qh5zvkp', 'Taş'), kost: _t('121yje1', 'Kostüm'), kanat: _t('6cbyoyi', 'Kanat'), silah: _t('k7ih0nu', 'Silah görünüşü'), aura: _t('wtkcecc', 'Aura'), iz: _t('m625s4u', 'Silah izi') },
  /** gönderilen ya da gelen bir parçanın kartı; x sağdaki düğme */
  kart(o, sv, x = '') { const [k, u] = this.oz(o, sv); return `<div style="--rc:${this.renk(o)}"><i class="hkr">${this.im(o, sv)}</i><span><small>${this.tur[o[0]] || _t('pqlbxp7', 'Kese')}</small><b>${odAd(o)}</b>${k ? `<em>${k}</em>` : ''}${u ? `<p>${u}</p>` : ''}</span>${x}</div>`; },
  liste(L, sv, f) { return `<div class="hkl">${L.map((o, i) => this.kart(o, sv, f ? f(o, i) : '')).join('')}</div>`; },

  /* ---- verme ---- */
  ver(t, v) {
    const S = G.S, d = Dukkan.d, akc = (n, a) => { d.av += n; return _t('qo8z4a8', '{0} zaten sende: +{1} Gök Akçe', a, n); };
    if (t === 'esy') { const it = this.esya(v, 1); if (!it) return ''; if (S.items.length >= Dukkan.bag()) { const z = S.items.filter(i => i.ra < 2 && !i.tk && !i.ul && !i.up).sort((a, b) => itemPow(a) - itemPow(b))[0]; if (z) G.melt([z]); } it.yn = 1; S.items.push(it); return it.n + (it.up ? ' +' + it.up : ''); }
    if (t === 'yav') { const p = this.yav(v); if (!p) return ''; p.lv ||= 1; p.yn = 1; G.addPet(p, S.pet < 0); return p.ad; }
    if (t === 'bnk') { const m = MOUNTS[v], i = +v; if (!m || i >= YILB) return ''; if (i ? S.mts.includes(i) : S.mount) return akc(400, m.ad); if (!i) S.mount = 1; else { S.mts.push(i); if (m.dk) d.sah['binek:' + m.k] = 1; if (S.mount) S.mt = i; } Mdl.load(mMod(m.k)); return m.ad; }
    if (t === 'at') { const a = this.at(v), y = Yilki.d; if (!a) return ''; if (y.L.length >= YAGIL) { d.av += 300; return _t('z5cqxxb', 'Ağılın dolu, atın yerine: +300 Gök Akçe'); } a.ad = pick(Math.random, YAD); y.L.push(a); y.m |= 1 << a.c; return _t('mtnm7hn', '{0}, {1} donlu at', a.ad, DON[a.c].ad); }
    if (t === 'unv') { const u = UNV.find(q => q.k === v); if (!u || u.gm) return ''; if (Unvan.d[u.k]) return akc(200, u.ad); Unvan.d[u.k] = Date.now(); return _t('rmg1p6v', '“{0}” unvanı', u.ad); }
    if (t === 'gem') { const g = this.gem(v); if (!g) return ''; Gelis.ver(g.k, g.l, g.n, 1); return this.ad([t, v]); }
    if (t === 'yem' || t === 'tuy') { const n = this.sayi(v, 1, 99999); Gelis.d[t] = (Gelis.d[t] | 0) + n; return '+' + this.ad([t, n]); }
    return '';
  }
};
{ const v = Dukkan.ver; Dukkan.ver = function (t, x, s) { if (!HYT.has(t)) return v.call(this, t, x, s); const a = Hed.ver(t, x); UI.dirty = 1; if (!s && a) UI.toast(a, 'good'); if (G.pl) G.recalc(); return a; }; }

/* ---------- vitrin sayfası ---------- */
GMK.push(['goz', _t('skbdiuo', 'Çanta gözü, 20’lik'), 1, 3], ['yem', _t('171rzrt', 'Gök arpası'), 50, 5000], ['tuy', _t('nzrlwgg', 'Kut tüyü'), 50, 5000]);
const HTR = [['esy', _t('pz4g7td', 'Eşya'), 'bag'], ['yav', _t('i4io5eb', 'Yoldaş'), 'paw'], ['bnk', _t('p6xq640', 'Binek'), 'horse'], ['at', _t('3ctk8s6', 'At'), 'horse'], ['kost', _t('121yje1', 'Kostüm'), 'man'], ['kanat', _t('6cbyoyi', 'Kanat'), 'kanat'], ['silah', _t('92tlarg', 'Silah'), 'kilic'], ['aura', _t('wtkcecc', 'Aura'), 'aura'], ['iz', _t('m625s4u', 'Silah izi'), 'iz'], ['unv', _t('3sizn61', 'Unvan'), 'unvan'], ['gem', _t('qh5zvkp', 'Taş'), 'dust']];
const HedV = {
  get f() { return Gm.f.v ||= { t: 'esy', k: {}, s: 'silah', ra: 4, up: 0, lv: 0, pr: 9, pl: 0, ak: 80, gl: 4, gn: 1, c: '' }; },
  /** seçilen oyuncu dünyada duruyorsa onun sınıfı ve seviyesi */
  alan() { const u = Gm.f.u?.[0], o = u && [...G.others.entries()].find(([id]) => String(id).slice(0, 9) === u)?.[1]; return { c: this.f.c || o?.p?.c || G.S.cls, sv: o?.sv || G.S.sv, o }; },
  liste(t = this.f.t) {
    const f = this.f; if (t === 'esy') return Object.keys(SLOT).flatMap(s => ['n', 'z', 'b'].map(e => [t, `${s}.${f.ra}.${f.up}.${f.lv}.${e}`])).concat([0, 1].map(i => [t, `${Gan.U_()[i].s}.${Math.max(3, f.ra)}.${f.up}.${f.lv}.u${i}`]));
    if (t === 'yav') return HPET.map((_, i) => [t, `${i}.${f.pr}.${f.pl}`]); if (t === 'bnk') return MOUNTS.slice(0, YILB).map((_, i) => [t, String(i)]); if (t === 'at') return DON.map((_, i) => [t, `${i}.${f.ak}`]); if (t === 'unv') return UNV.filter(u => !u.vip && !u.gm).map(u => [t, u.k]); if (t === 'gem') return TASK.map(k => [t, `${k}.${f.gl}.${f.gn}`]); return SUS[t].filter(x => x.k !== 'gm').map(x => [t, x.k]);
  },
  /** değer değişse de aynı parça seçili kalır */
  no(t = this.f.t) { return clamp(this.f.k[t] | 0, 0, this.liste(t).length - 1); },
  sec() { return this.liste()[this.no()]; },
  ek(o) { const S = Gm.f.S ||= []; if (S.length >= 12) { UI.toast(_t('tyo5d4f', 'Bir armağana en çok 12 parça konur'), 'warn'); return 0; } if (o[0] !== 'esy' && o[0] !== 'yav' && S.some(q => q[0] === o[0] && q[1] === o[1])) { UI.toast(_t('4dzcfwh', '{0} zaten içinde', odAd(o))); return 0; } S.push(o); return 1; }
};
PAN.gmver = {
  ad: _t('77hb10r', 'Armağan vitrini'), st: 1,
  body(U_) {
    if (!Gm.key) return `<p>${_t('2ryqquu', 'Bu sayfa yalnız yönetici içindir.')}</p>`; const f = HedV.f, A = HedV.alan(), F = Gm.f, S = F.S ||= [];
    const cip = (k, L, s) => `<div class="sug" role="group">${L.map(([v, a]) => `<button type="button" data-a="hdf" data-v="${k}:${v}" aria-pressed="${String(s) === String(v)}">${a}</button>`).join('')}</div>`;
    return Hed.sinifla(A.c, () => {
      const L = HedV.liste(), i = HedV.no(), o = L[i], [kz, uz] = Hed.oz(o, A.sv), t = f.t;
      const ay = t === 'esy' ? `<h5>${_t('bgc1l15', 'Nadirlik')}</h5>${cip('ra', RAR.map((r, j) => [j, r.ad]), f.ra)}<h5>${_t('iuezzhh', 'Basamak')}</h5>${cip('up', [0, 1, 3, 5, 7, 9].map(n => [n, '+' + n]), f.up)}<h5>${_t('538yioi', 'Seviye')}</h5>${cip('lv', HSV, f.lv)}<h5>${_t('uj6l9p3', 'Sınıfa göre bak')}</h5>${cip('c', Object.keys(CLS).map(c => [c, CLS[c].ad]), A.c)}<p class="note">${_t('13wcvwt', 'Eşya, alanın kendi sınıfına göre gelir.')}</p>`
        : t === 'yav' ? `<h5>${_t('bgc1l15', 'Nadirlik')}</h5>${cip('pr', [[9, _t('d861dfd', 'Kendi nadirliği')], ...RAR.slice(0, 5).map((r, j) => [j, r.ad])], f.pr)}<h5>${_t('538yioi', 'Seviye')}</h5>${cip('pl', [[0, _t('j82g69e', 'Alana göre')], ...[25, 50, 75, 100].map(n => [n, sev(n)])], f.pl)}`
          : t === 'at' ? `<h5>${_t('qcvd5kx', 'Atın gücü')}</h5>${cip('ak', [40, 60, 80, 100].map(n => [n, _t('08mcbkz', '{0} puan', n)]), f.ak)}` : t === 'gem' ? `<h5>${_t('iuezzhh', 'Basamak')}</h5>${cip('gl', [1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, n]), f.gl)}<h5>${_t('vywcs7o', 'Kaç tane')}</h5>${cip('gn', [1, 3, 5, 10, 25].map(n => [n, n]), f.gn)}` : '';
      return `<div class="sug tur">${HTR.map(([k, a, ik]) => `<button data-a="hdt" data-v="${k}" aria-pressed="${k === t}">${ic(ik)}<span>${a}</span></button>`).join('')}</div>
<div class="det hdt" style="--rc:${Hed.renk(o)}"><h4>${odAd(o)}</h4>${kz ? `<ul>${kz.split(/ · |, /).map(q => `<li>${q}</li>`).join('')}</ul>` : ''}${uz ? `<p>${uz}</p>` : ''}<div class="row"><button class="btn gold" data-a="hdek">${_t('yyx3sia', 'Armağana ekle')}</button>${Gm.mod ? `<button class="btn sec" data-a="hdben">${_t('kfipppn', 'Kendime al')}</button>` : ''}</div>${ay}</div>
<div class="kart hdk">${L.map((q, j) => `<button data-a="hds" data-v="${j}" class="${j === i ? 'sel' : ''}" style="--k:${Hed.renk(q)}">${Hed.im(q, A.sv)}<b>${odAd(q)}</b><small class="ozk">${Hed.oz(q, A.sv)[0].split(/ · |, /).slice(t === 'esy' ? 1 : t === 'yav' ? 3 : 0).slice(0, 2).join(', ')}</small></button>`).join('')}</div>
<h3>${_t('zvd76h0', 'Armağanın içi')} <small>${S.length} / 12</small></h3>${S.length ? Hed.liste(S, A.sv, (q, j) => `<button class="btn sec" data-a="gmsus" data-v="${j}" aria-label="${_t('gff2n87', '{0} çıkar', esc(odAd(q)))}">${_t('2w3d52x', 'Çıkar')}</button>`) : `<p class="note">${_t('6yb2jy3', 'Daha bir şey eklemedin.')}</p>`}<div class="row"><button class="btn ${S.length ? 'gold' : 'sec'}" data-a="hdon">${S.length ? _t('vtcpaku', 'Tamam, gönderme sayfasına dön') : _t('pe17cie', 'Geri dön')}</button></div>`;
    });
  },
  resim() { if (!Gm.key) return '<span></span>'; const A = HedV.alan(), o = Hed.sinifla(A.c, () => HedV.sec()), t = o[0]; if (!['esy', 'unv', 'gem'].includes(t)) return ''; return Hed.sinifla(A.c, () => `<div class="vit hdv t_${t}" style="--k:${Hed.renk(o)}"><i class="isn"></i>${Hed.im(o, A.sv)}<div class="vy"><b>${odAd(o)}</b></div></div>`); },
  stage() {
    const o = HedV.sec(), [t, v] = o, a = Hed.tur[t]; if (t === 'yav') { const p = Hed.yav(v); return [Stage.pet(p.g), { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .4 }, p.ad, p.ad]; }
    if (t === 'bnk' || t === 'at') return [Stage.mount(t === 'at' ? 'y' + parseInt(v) : MOUNTS[v].k), { h: 3, w: 3.3, c: Hed.renk(o), yaw: .7 }, odAd(o), a]; const s = susVitrin(t, v); s[2] = odAd(o); return s;
  }
};
Object.assign(ACT, {
  gmver(v, U_) { if (v) HedV.f.t = v; UI.open('gmver'); }, hdon() { UI.open('gm', 'arm'); },
  hdt(v) { HedV.f.t = v; Snd.fx('ui'); UI.redraw(1); $('.pb').scrollTop = 0; }, hds(v) { HedV.f.k[HedV.f.t] = +v; Snd.fx('ui'); UI.redraw(1); $('.pb').scrollTop = 0; },
  hdf(v) { const [k, x] = gmBol(v); HedV.f[k] = k === 'c' ? x : +x; UI.redraw(1); },
  hdek() { const o = HedV.sec(); if (HedV.ek([...o])) { Snd.fx('coin'); UI.toast(_t('m8jsz4z', '{0} armağana eklendi', odAd(o)), 'good'); UI.redraw(); } },
  hdben() { if (!Gm.mod) return; const o = HedV.sec(), a = Dukkan.ver(o[0], o[1], 1); Snd.fx('rare'); UI.toast(a || _t('avxbnw3', 'Verilemedi'), a ? 'good' : 'warn'); G.look(); G.save(1); UI.redraw(); }
});
