'use strict';
/* ==================== ÖZELLİKLER: kostüm, kanat, aura, iz, binek, yoldaş, VIP ==================== */
/* Katkılar kayda yazılmaz; her seferinde sahip olunan ve kuşanılan şeylerden yeniden hesaplanır. */
const OZN = {
  atk: _t('guuit2r', 'Saldırı'), hp: _t('10mx1mf', 'Can'), def: _t('2mz0410', 'Savunma'), crit: _t('ouxxrb7', 'Kritik şansı'), kh: _t('7wpkhlt', 'Kritik hasarı'), em: _t('b0xyz49', 'Can çalma'), bk: _t('15y6e5w', 'Beceri bekleme'), spd: _t('2cd6rnv', 'Koşu hızı'), bn: _t('p1qd0yy', 'Binek hızı'), ch: _t('ohn05h9', 'Can yenilenmesi'), rh: _t('cunkcdu', 'Ruh yenilenmesi'), ik: _t('0qlyzlz', 'İksir şifası'), xp: _t('jx7t4ao', 'Deneyim'), au: _t('fa74rph', 'Altın')
};
const ozYaz = (k, v) => (k === 'bk' ? '−' : '+') + _yz(ond(Math.round(v * 10) / 10));
/** o: yüzde katkılar, y: özel yetenek [ad, anlatım] */
const SOZ = {
  'kost:ejder': { o: { atk: 10, kh: 18, hp: 6, def: 5 } },
  'kost:gok': { o: { hp: 8, def: 10, atk: 4 }, y: [_t('r4e4dbr', 'Güneş Kalkanı'), _t('x3czk6o', 'Savaşta canın %30’un altına inince 5 saniyelik kalkan açılır. Dakikada bir çalışır.')] },
  'kost:kizil': { o: { atk: 9, kh: 20, hp: 3 }, y: [_t('ee8nbpr', 'Kor Patlaması'), _t('weqr85u', 'Kritik vuruşlarının dörtte biri çevredeki düşmanlara da saldırının %45’i kadar vurur.')] },
  'kost:nardugan': { o: { xp: 8, au: 8, hp: 5, ik: 40 }, y: [_t('hh32j3r', 'Şenlik Sofrası'), _t('ssiud5j', 'İçtiğin her iksir 40 ruh da doldurur.')] },
  'kost:altay': { o: { atk: 6, au: 10, hp: 4 } }, 'kost:bozkurt': { o: { atk: 5, spd: 6, em: 2 } }, 'kost:gece': { o: { crit: 4, kh: 15, spd: 3 } }, 'kost:yagmur': { o: { bk: 6, rh: 40, hp: 4 } },
  'kost:buz': { o: { def: 14, hp: 7, ch: 40 } }, 'kost:ayhan': { o: { bk: 5, atk: 6, crit: 3, hp: 3 } },
  'kanat:turna': { o: { hp: 4, spd: 5, ch: 40 } },
  'kanat:erlikk': { o: { atk: 6, em: 2, kh: 8 } },
  'kanat:karask': { o: { atk: 9, crit: 3, kh: 12 } },
  'kanat:gokk': { o: { atk: 4, spd: 6, bk: 4 }, y: [_t('wtrjvnt', 'Uzun Süzülüş'), _t('ugvbovc', 'Havada zıplamayı basılı tutunca %50 daha hızlı süzülürsün.')] },
  'kanat:kork': { o: { atk: 7, crit: 3 }, y: [_t('lf8ln2b', 'Kor Rüzgârı'), _t('rchl0c4', 'İkinci zıplayışın altındaki düşmanlara saldırının %80’i kadar vurur.')] },
  'kanat:zumrut': { o: { hp: 6, ch: 60, spd: 3 }, y: [_t('vrrcd49', 'Bahar Esintisi'), _t('4zt0rfp', 'İkinci zıplayışın canının %5’ini geri verir. Altı saniyede bir çalışır.')] },
  'aura:kor': { o: { atk: 4, crit: 1 }, y: [_t('l1ac2iw', 'Yakan Halka'), _t('00uir21', 'Sana saldıran yakındaki düşmanları her saniye saldırının %12’si kadar yakar.')] },
  'aura:ay': { o: { rh: 40, crit: 2, hp: 2 }, y: [_t('gm4lz9b', 'Ay Döngüsü'), _t('amc1o7q', 'Savaşırken her 10 saniyede bir becerilerin 1 saniye erken dolar.')] },
  'aura:kar': { o: { def: 7, hp: 3 }, y: [_t('623m8cs', 'Ayaz'), _t('d8oinix', 'Sana saldıran yakındaki düşmanları her 3 saniyede bir yavaşlatır.')] },
  'aura:yaprak': { o: { ch: 120, hp: 3 } },
  'iz:altin': { o: { au: 8, atk: 2 } }, 'iz:kan': { o: { em: 2, atk: 2 } }, 'iz:mor': { o: { kh: 12, crit: 2 } },
  'binek:karayel': { o: { bn: 20, atk: 5, crit: 2 } }, 'binek:altinsigin': { o: { bn: 16, hp: 6, xp: 5, au: 5 } }, 'binek:gokejder': { o: { bn: 22, atk: 6, hp: 4, crit: 2 } }, 'binek:konrul': { o: { bn: 24, atk: 5, crit: 3 } },
  'pet:akejder': { o: { def: 5, kh: 8 } }, 'pet:gecekedi': { o: { crit: 3, spd: 3 } }
};
/** oyunda kazanılan binekler ve bahar kanadı */
const BOZ = [{ rh: 10 }, { bn: 6, hp: 4, ch: 20 }, { bn: 10, atk: 4, crit: 1 }, SOZ['binek:karayel'].o, SOZ['binek:altinsigin'].o, SOZ['binek:gokejder'].o, { bn: 14, atk: 4, crit: 2 }, SOZ['binek:konrul'].o, { bn: 8, hp: 9, def: 8 }], KOZ = { hp: 2, spd: 2 };
/** VIP basamağının toplam katkısı (öncekilerle toplanmaz, onların yerine geçer) */
const VOZ = [{}, { atk: 1, hp: 2, xp: 2, au: 3 }, { atk: 2, hp: 3, xp: 3, au: 5 }, { atk: 3, hp: 4, def: 2, xp: 5, au: 6 }, { atk: 4, hp: 5, def: 3, crit: 1, xp: 6, au: 8 }, { atk: 5, hp: 6, def: 4, crit: 1, bk: 3, xp: 8, au: 10 }, { atk: 6, hp: 8, def: 5, crit: 2, bk: 4, xp: 10, au: 12 }, { atk: 7, hp: 10, def: 6, crit: 2, bk: 5, xp: 12, au: 15 }, { atk: 8, hp: 12, def: 8, crit: 3, bk: 6, xp: 15, au: 18 }, { atk: 10, hp: 15, def: 10, crit: 4, bk: 8, xp: 20, au: 25 }];
const KOLK = .5;

const Guc = {
  t: { k: 0, kor: 0, kar: 0, ay: 0, es: 0 },
  /** dükkândan gelen, sahip olunan süs sayısı */
  kol() { return Object.keys(Dukkan.d.sah).length; },
  /** takılı yoldaş bir dükkân yoldaşı mı */
  petK(p) { return p && SUS.pet.find(x => x.p.ad === p.ad && x.p.ra === p.ra)?.k; },
  /** katkı kaynakları: [ad, katkı]; dn ile bir süs takılıymış gibi denenir */
  kaynak(dn) {
    const S = G.S, d = Dukkan.d, L = [], v = Dukkan.vip, tk = t => dn?.t === t ? dn.k : d.tak[t] && Dukkan.var_(t, d.tak[t]) ? d.tak[t] : null;
    for (const t of ['kost', 'silah', 'kanat', 'aura', 'iz']) { const k = tk(t); if (k) L.push([susOf(t, k).ad, SOZ[t + ':' + k].o, t]); else if (t === 'kanat' && S.wing) L.push([_t('n6h63r3', 'Bahar kanadı'), KOZ, t]); }
    const m = dn?.t === 'binek' ? susOf('binek', dn.k).i : S.mount ? S.mt || 0 : -1; if (m >= 0) { const q = m >= YILB ? Yilki.at() : 0; L.push(q ? [q.ad, Yilki.katki(q), 'binek'] : [MOUNTS[m].ad, BOZ[m] || {}, 'binek']); }
    const p = dn?.t === 'pet' ? dn.k : this.petK(S.pets[S.pet]); if (p) L.push([susOf('pet', p).ad, SOZ['pet:' + p].o, 'pet']);
    if (v) L.push(['VIP ' + v, VOZ[v], 'vip']); if (S.kut > 0) { const n = +(Math.min(100, S.kut) * .4).toFixed(1); L.push([_t('56jt1jr', 'Kut {0}', S.kut), { atk: n, hp: n, def: n }, 'kut']); } const n = this.kol() + (dn && !Dukkan.var_(dn.t, dn.k) ? 1 : 0); if (n) L.push([_t('z2wvkow', 'Koleksiyon ({0} süs)', n), { atk: n * KOLK, hp: n * KOLK }, 'kol']); const mh = Kule.muhur(), bl = Balik.katki(); if (mh) L.push([_t('8s7nfgx', 'Gök Mührü ({0}. kat)', Kule.en), mh, 'kule']); if (bl) L.push([_t('xayg98b', 'Balık defteri'), bl, 'balik']); const uk = dn?.t === 'unvan' ? unvOf(dn.k) : Unvan.takili(), ud = Unvan.defter(); if (uk) L.push([_t('4bmpxu9', 'Unvan: {0}', uk.ad), uk.o, 'unvan']); const kc = Birles.katki(); if (kc) L.push([_t('97l93g9', 'Kızıl kuşam ({0} parça)', Birles.say()), kc, 'kizil']); if (ud) L.push([_t('ad6xnxb', 'Unvan defteri ({0})', Unvan.say()), ud, 'defter']); return L;
  },
  topla(dn) { const T = {}; for (const [, o] of this.kaynak(dn)) for (const k in o) T[k] = (T[k] || 0) + o[k]; return T; },
  /** ham değerlere katkıyı işler */
  isle(b, o) { const y = k => 1 + (o[k] || 0) / 100; return { atk: b.atk * y('atk'), max: Math.round(b.max * y('hp')), def: b.def * y('def'), crit: Math.min(.65, b.crit + (o.crit || 0) / 100), spd: b.spd * y('spd'), kh: o.kh || 0 }; },
  guc: q => Sg.guc(q),
  /** bu süs takılınca güç ne olur: [şimdi, sonra] */
  fark(t, k) { const b = G.pl.ham; return b ? [this.guc(this.isle(b, G.pl.oz)), this.guc(this.isle(b, this.topla({ t, k })))] : [0, 0]; },

  /* ---------- gösterim ---------- */
  sat(o, on) { return `<div class="st oz">${Object.keys(OZN).filter(k => o[k]).map(k => `<div>${OZN[k]} <b class="up">${on && on[k] ? `<i>${ozYaz(k, on[k])}</i> ` : ''}${ozYaz(k, o[k])}</b></div>`).join('')}</div>`; },
  kisa(o, n = 2) { const a = n === 1 ? Object.keys(o) : Object.keys(OZN).filter(k => o[k]); return a.slice(0, n).map(k => OZN[k] + ' ' + ozYaz(k, o[k])).join(', ') + (a.length > n ? ' …' : ''); },
  /** süsün ayrıntı kartındaki özellikleri */
  kart(t, k) { const q = SOZ[t + ':' + k]; return this.sat(q.o) + (q.y ? `<p class="yet"><b>${q.y[0]}</b> ${q.y[1]}</p>` : ''); },
  /** karakter sayfası dökümü */
  dokum() { const L = this.kaynak(); return L.length ? `<h3>${_t('ijpc3vz', 'Üstündekilerin katkısı')}</h3>${this.sat(this.topla())}<div class="li kay">${L.map(([a, o]) => `<div><span><b>${a}</b><small>${this.kisa(o, 9)}</small></span></div>`).join('')}</div>` : ''; },
  /** eşya, takılınca ne verir */
  esya(it) { const P = itemPow(it); return { silah: [[_t('guuit2r', 'Saldırı'), P * 1.45]], zirh: [[_t('10mx1mf', 'Can'), P * 5.2], [_t('2mz0410', 'Savunma'), P * .5]], baslik: [[_t('10mx1mf', 'Can'), P * 3.4], [_t('2mz0410', 'Savunma'), P * .35]], cizme: [[_t('2mz0410', 'Savunma'), P * .3], [_t('1a508fo', 'Hız'), Math.min(16, P * .06), 1]], tilsim: [[_t('guuit2r', 'Saldırı'), P * .35], [_t('ynp7hjt', 'Kritik'), P * .11, 1]] }[it.s].map(([a, v, y]) => a + (y ? ' +' + _yz(ond(v.toFixed(1))) : ' +' + Sg.sy(v))).join(', '); },

  /* ---------- özel yetenekler ---------- */
  var_(t, k) { const d = Dukkan.d; return d.tak[t] === k && Dukkan.var_(t, k); },
  saldiran(r) { const p = G.pl, P = p.pos; return G.foes().filter(f => dist2(P.x, P.z, f.pos.x, f.pos.z) < r + f.r && Math.abs(f.pos.y - P.y) < 5 && ((f.st === 'chase' && f.foe === p) || f instanceof Boss || (f === p.target && p.eng))); },
  adim(dt) {
    const p = G.pl, T = this.t, P = p.pos; for (const k in T) T[k] -= dt; if (!p.alive || !(G.combat > 0)) return; const a = Dukkan.d.tak.aura;
    if (T.k <= 0 && p.hp < p.max * .3 && this.var_('kost', 'gok')) { T.k = 60; p.shT = Math.max(p.shT || 0, 5); p.shield(1); Fx.pillar(P, 1.4, 9, '#ffe08a', .9); Fx.ring(P, 4, '#ffe08a'); Snd.fx('heal'); Fx.float(V3(P.x, P.y + 2.3, P.z), _t('r4e4dbr', 'Güneş Kalkanı'), '#ffe08a', 1.1); }
    if (!a || !Dukkan.var_('aura', a) || p.ride || p.wolf) return;
    if (a === 'kor' && T.kor <= 0) { T.kor = 1; for (const f of this.saldiran(3.2)) { G.dmgTo(f, .12, { pet: 1, nocrit: 1, yan: 1 }); Fx.burst(V3(f.pos.x, f.pos.y + .6, f.pos.z), 6, '#ff7a2a', { v: 2, g: -3, s: .3 }); } }
    if (a === 'kar' && T.kar <= 0) { T.kar = 3; const L = this.saldiran(4); if (L.length) { Fx.ring(P, 4, '#bfe8ff', .6); for (const f of L) G.dmgTo(f, .05, { pet: 1, nocrit: 1, yan: 1, slow: 1.6 }); } }
    if (a === 'ay' && T.ay <= 0) { T.ay = 10; for (let i = 0; i < 4; i++) p.cds[i] = Math.max(0, p.cds[i] - 1); }
  },
  /** kritik vuruş */
  kritik(f, o) { if (o.pet || o.yan || rnd() > .25 || !this.var_('kost', 'kizil')) return; const x = f.pos.x, y = f.pos.y, z = f.pos.z; setTimeout(() => { Fx.ring(V3(x, y, z), 3, '#ff6a2a', .5); Fx.burst(V3(x, y + .8, z), 22, '#ff7a2a', { v: 6, s: .4, g: -2 }); G.aoe(x, z, 2.8, .45, { pet: 1, nocrit: 1, yan: 1 }); }, 90); },
  /** havadaki ikinci zıplayış */
  zipla(p) { const P = p.pos; if (this.var_('kanat', 'kork')) { Fx.ring(V3(P.x, p.floor(), P.z), 3.6, '#ff6a2a', .6); Fx.burst(P, 26, '#ff7a2a', { v: 5, s: .4, flat: 1 }); G.aoe(P.x, P.z, 3.4, .8, { pet: 1, nocrit: 1, yan: 1 }); } if (this.t.es <= 0 && this.var_('kanat', 'zumrut') && p.hp < p.max) { this.t.es = 6; p.hp = Math.min(p.max, p.hp + p.max * .05); Fx.burst(P, 18, '#7af0a0', { v: 2, g: -2, s: .35 }); Fx.float(V3(P.x, P.y + 2, P.z), '+' + Sg.sy(p.max * .05), '#8fffa0', 1); UI.dirty = 1; } }
};
