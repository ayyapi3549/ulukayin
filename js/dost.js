'use strict';
/* ==================== DOSTLUK ==================== */
/* Dost listesi her oyuncunun kendi kaydında durur. Kese ve eşya, karşı taraf aldığını bildirince kesinleşir:
   yanıt gelmezse eşya çantaya döner. Birlikte vakit geçirmek dostluğu artırır; yeterince artınca ant içilir. */
const DOSB = [[0, _t('sknulc7', 'Tanıdık')], [3, _t('ozbyrlt', 'Ahbap')], [10, _t('gtx2bq3', 'Dost')], [25, _t('gqarhrv', 'Can dost')]], DANT = 10, DKES = 5, DESY = 3, DKAR = 3, DSEV = 6;
const Dost = {
  t: 0, kal: null, no: 1,
  get d() {
    const S = G.S; let d = S.ds; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const L = {}, iz = v => /^[a-z0-9]{6,16}$/.test(v), dz = a => (Array.isArray(a) ? a : []).filter(iz).slice(0, 60); let i = 0;
    if (d.L && typeof d.L === 'object') for (const k of Object.keys(d.L)) { const q = d.L[k]; if (iz(k) && q && typeof q === 'object' && i++ < 60) L[k] = { n: str(q.n, 16) || _t('rkru3nf', 'Yolcu'), c: CLS[q.c] ? q.c : 'alp', lv: num(q.lv, 1, LVEN, 1) | 0, p: num(q.p, 0, 9999, 0) | 0, k: q.k ? 1 : 0, z: num(q.z, 0, 1e14, 0) }; }
    const r = { g: str(d.g, 10), v: dz(d.v), al: dz(d.al), e: num(d.e, 0, 99, 0) | 0, bt: d.bt && typeof d.bt === 'object' ? d.bt : {}, n: num(d.n, 0, 1e6, 0) | 0, kl: num(d.kl, 0, 1e6, 0) | 0, L, yol: Array.isArray(d.yol) ? d.yol.filter(y => y && y.it && SLOT[y.it.s]) : [] };
    Object.defineProperty(r, '_ok', { value: 1 }); S.ds = r; for (const y of r.yol) S.items.push(y.it); r.yol = []; return r;
  },
  gun() { const d = this.d, k = gunK(); if (d.g !== k) { d.g = k; d.v = []; d.al = []; d.e = 0; d.bt = {}; } return d; },
  /** başkalarına gösterilen kimlik: kaydın kimliği değil, özeti */
  iz() { const k = G.S.kim; return this._k === k ? this._i : (this._k = k, this._i = (hashStr('dost' + k) >>> 0).toString(36).padStart(6, '0') + (hashStr(k + 'yol') >>> 0).toString(36)); },
  bul(iz) { return [...G.others.values()].find(o => o.p.di === iz); },
  b: p => { let i = DOSB.length - 1; while (p < DOSB[i][0]) i--; return i; },
  ad(q) { return !q ? _t('x7whvgj', 'Yeni yüz') : q.k ? _t('31ytkqk', 'Kan kardeşi') : DOSB[this.b(q.p)][1]; },
  kar() { return Object.entries(this.d.L).filter(([, q]) => q.k); },
  yan() { return this.kar().filter(([iz]) => this.bul(iz)).length; },
  katki() { const n = this.yan(); return n ? { xp: 6, atk: 4, hp: 4 } : null; },
  /** dostluk puanı */
  art(o, n) {
    const iz = o.p.di; if (!iz) return; const d = this.d; let q = d.L[iz]; if (!q) { const K = Object.entries(d.L); if (K.length >= 60) delete d.L[K.filter(k => !k[1].k).sort((a, b) => a[1].p - b[1].p || a[1].z - b[1].z)[0]?.[0]]; q = d.L[iz] = { n: o.name, c: o.p.c, lv: o.lv, p: 0, k: 0, z: 0 }; }
    const e = this.b(q.p); q.p = Math.min(9999, q.p + n); q.n = o.name; q.c = o.p.c; q.lv = o.lv; q.z = Date.now(); const y = this.b(q.p); if (y > e && !q.k) { UI.toast(_t('dm5yffj', '{0} ile dostluğun arttı: {1}', o.name, DOSB[y][1]), 'good'); if (DOSB[y][0] === DANT) UI.banner(_t('0gmqgfw', 'Ant içebilirsiniz'), _t('ih5hmn6', '{0} ile dostluğun kan kardeşliğine hazır', o.name)); } UI.dirty = 1;
  },
  /* ---- kese ---- */
  keseVar(o) { const d = this.gun(); return !!o?.p.di && d.v.length < DKES && !d.v.includes(o.p.di); },
  kese(id) { const o = G.others.get(id), d = this.gun(); if (!o || !this.keseVar(o)) return; d.v.push(o.p.di); d.n++; Net.ev('Dk', id); this.art(o, 1); UI.toast(_t('zi48cga', '{0} keseni aldı, dostluğunuz arttı', o.name), 'good'); Snd.fx('coin'); Fx.burst(o.pos, 22, '#ffd23a', { v: 4, y: 1.2 }); G.pl.play('wave', 1.6); G.save(1); },
  /* ---- eşya ---- */
  uygun(it, o) { const lv = o ? o.lv : 0; return !it || it.ra > 4 ? _t('dzalllp', 'Kızıl eşya elden çıkmaz') : it.g || it.eg || it.tk || it.ul ? _t('2gkg6x2', 'Bu eşya sana bağlı') : o?.p?.c && itC(it) && itC(it) !== o.p.c ? _t('oozt4zq', 'Bunu yalnız {0} giyebilir', CLS[itC(it)].ad) : lv && it.lv > lv + DSEV ? _t('6gzig5g', 'Dostunun seviyesi yetmiyor') : ''; },
  ver(id, eid) {
    const o = G.others.get(id), d = this.gun(), S = G.S, it = S.items.find(i => i.id === eid); if (!o || !it || d.e >= DESY || d.yol.length || this.uygun(it, o)) return false; S.items = S.items.filter(i => i !== it); const y = { n: this.no = (this.no + 1 + (rnd() * 1e6 | 0)) % 1e9, it, id, t: G.now }; d.yol.push(y); d.e++;
    Net.ev('De', id, y.n, { s: it.s, n: Dil.tr(it.n), ra: it.ra, lv: it.lv, up: it.up || 0, sy: Gelis.soy(it), ...(it.bs ? { bs: it.bs } : {}) }); UI.toast(_t('knijaza', '{0} yolda', it.n)); UI.dirty = 1; G.save(1); return true;
  },
  /** gelen eşyayı kendi kurallarımızla yeniden kur */
  kur(q) { if (!q || typeof q !== 'object' || !Object.hasOwn(SLOT, q.s)) return null; const ra = num(q.ra, 0, 4, 0) | 0, S = G.S; let n = Dil.yer(str(q.n, 40).trim()); if (!iad(q.s, S.cls).some(a => n.includes(a) || n.includes(IYE[a] || a)) || n.length < 3) n = adla(pick(rnd, IPRE[ra]), pick(rnd, iad(q.s, S.cls))); return { id: S.id++, s: q.s, ...(OZEL[q.s] ? { c: S.cls } : {}), n, ra, lv: num(q.lv, 1, LVEN + 5, 1) | 0, up: num(q.up, 0, 9, 0) | 0, ...(ra && q.sy >= 0 && q.sy < 4 ? { sy: q.sy | 0 } : {}), ...(typeof q.bs === 'string' && Ada.B.some(b => b.k === q.bs) ? { bs: q.bs } : {}) }; },
  don(y, m) { const d = this.d, i = d.yol.indexOf(y); if (i < 0) return; d.yol.splice(i, 1); d.e = Math.max(0, d.e - 1); G.S.items.push(y.it); (this.eski ||= []).push(y); UI.toast(m, 'warn'); UI.dirty = 1; G.save(1); if (UI.cur === 'armagan') UI.redraw(); },
  /* ---- ant ---- */
  antVar(o) { const q = this.d.L[o?.p.di]; return !!q && !q.k && q.p >= DANT && this.kar().length < DKAR; },
  ant(id) { const o = G.others.get(id); if (!this.antVar(o)) return; if (o.pos.distanceTo(G.pl.pos) > 14) { UI.toast(_t('4b8x7vb', 'Ant yan yana içilir. Önce yanına git'), 'warn'); return; } this.cg = { id, t: Date.now() }; Net.ev('Da', id); UI.toast(_t('8r3t537', '{0} andına çağrıldı', o.name), 'good'); },
  icil(o) {
    this.art(o, 0); const q = this.d.L[o.p.di]; if (!q || q.k) return; q.k = 1; const p = G.pl, M = p.pos.clone().add(o.pos).multiplyScalar(.5); M.y = walkH(M.x, M.z); if (p.alive && !p.ride && !p.air) { p.ry = Math.atan2(o.pos.x - p.pos.x, o.pos.z - p.pos.z); Davran.yap('drink'); } Fx.pillar(M, 2.2, 20, '#ff5a4a', 2.4); Fx.ring(M, 7, '#ffd46a'); Fx.burst(M, 60, '#ffb04a', { v: 6, y: 1, r: 1.4 }); Snd.fx('win'); UI.banner(_t('byr0ta3', 'Kan kardeşi oldunuz'), _t('y84o6zs', '{0} ile aynı dünyadayken ikiniz de güçlenirsiniz', o.name)); G.recalc(); G.save(1); UI.dirty = 1;
  },
  boz(iz) { const q = this.d.L[iz]; if (!q) return; if (q.k) { q.k = 0; UI.toast(_t('mnhbasa', '{0} ile andın bozuldu', q.n)); G.recalc(); } else delete this.d.L[iz]; G.save(1); UI.dirty = 1; },
  /** armağan verilecek kimse yokken: neden boş olduğunu ve ne yapılacağını söyler */
  bos() { const A = typeof Ark !== 'undefined' && Ark.hzr, h = this.hd && G.others.size ? _t('s60oqgo', 'Bu dostun şu an dünyada değil.') : _t('itc71xj', 'Şu an yanında armağan verecek kimse yok.'); return `<div class="bosk">${ic('gift')}<b>${h}</b><p>${_t('76yluwa', 'Armağan vermek için ikinizin de aynı dünyada olması gerekir. Kodunu arkadaşına yolla, birlikte girin.')}</p><div class="row">${A ? `<button class="btn gold" data-a="arkpay">${_t('txivqbo', 'Arkadaşını çağır')}</button>` : ''}<button class="btn sec" data-a="dgeri">${_t('fk6fouy', 'Arkadaşlara dön')}</button></div></div>`; },
  /* ---- ağdan gelen ---- */
  duy(q, t, a) {
    const o = G.others.get(q.id); if (!o || a[0] !== G.peerId()) return; const d = this.gun(), iz = o.p.di;
    if (t === 'Dk') { if (!iz || d.al.includes(iz) || d.al.length >= 20) return; d.al.push(iz); G.gold(90 + G.S.lvl * 32); Etk.ver(3); this.art(o, 1); UI.banner(_t('rzrd63y', '{0} sana kese yolladı', o.name), _t('ap0si4m', '3 tamga ve altın · sen de ona yolla')); UI.chat('', _t('rzrd63y', '{0} sana kese yolladı', o.name), 'sys'); Fx.burst(G.pl.pos, 26, '#ffd23a', { v: 4, y: 1.4 }); G.save(1); }
    else if (t === 'De') { const n = num(a[1], 0, 1e9, 0); if ((this.gl ||= []).includes(q.id + n)) { Net.ev('Dy', q.id, n); return; } const it = this.kur(a[2]), S = G.S; if (!it || it.lv > S.lvl + DSEV) { Net.ev('Dx', q.id, n, 1); return; } if (S.items.length >= Dukkan.bag()) { Net.ev('Dx', q.id, n, 2); UI.toast(_t('yiumozy', '{0} sana eşya vermek istiyor, çantan dolu', o.name), 'warn'); return; } this.gl.push(q.id + n); if (this.gl.length > 40) this.gl.shift(); Net.ev('Dy', q.id, n); this.art(o, 2); UI.banner(_t('pd0utxn', '{0} sana armağan verdi', o.name), it.n); UI.chat('', _t('62unbs7', '{0} sana {1} verdi', o.name, it.n), 'sys'); G.give(it); G.save(1); }
    else if (t === 'Dy' || t === 'Dx') { const n = num(a[1], 0, 1e9, 0), y = d.yol.find(y => y.n === n && y.id === q.id); if (t === 'Dx') { if (y) this.don(y, a[2] === 2 ? _t('7sg2d47', '{0} çantası dolu, eşya sana döndü', o.name) : _t('acg6zaj', 'Dostunun seviyesi yetmiyor, eşya sana döndü')); return; } if (y) d.yol.splice(d.yol.indexOf(y), 1); else { const e = this.eski?.find(y => y.n === n && y.id === q.id); if (!e) return; this.eski = this.eski.filter(z => z !== e); G.S.items = G.S.items.filter(i => i !== e.it); for (const k in G.S.eq) if (G.S.eq[k] === e.it) { delete G.S.eq[k]; G.recalc(); } } d.n++; this.art(o, 2); UI.toast(_t('2mdm4hc', '{0} armağanını aldı', o.name), 'good'); Snd.fx('win'); G.save(1); if (UI.cur === 'armagan') UI.redraw(); }
    else if (t === 'Da') { if (Arena.on || Kule.on || this.sus?.[q.id] > Date.now() || o.pos.distanceTo(G.pl.pos) > 24) return; Cagri.ac({ k: 'ant' + q.id, ad: _t('lnhryl6', '{0} seninle ant içmek istiyor', o.name), s: _t('achbowo', 'Kan kardeşi olursunuz. Aynı dünyadayken ikinizin de saldırısı, canı ve deneyimi artar.'), ev: _t('h1lz69e', 'Ant iç'), evet: () => { if (!G.others.has(q.id)) return; if (this.kar().length >= DKAR) { UI.toast(_t('w58beys', 'En çok {0} kan kardeşin olur', DKAR), 'warn'); return; } Net.ev('Dc', q.id); this.icil(o); }, hayir: () => { (this.sus ||= {})[q.id] = Date.now() + 6e4; } }); }
    else if (t === 'Dc') { if (this.cg?.id === q.id && Date.now() - this.cg.t < 4e4) { this.cg = null; this.icil(o); } }
    else if (t === 'Dr') { const p = G.pl; if (p.alive || Arena.on || Kule.on || o.pos.distanceTo(p.pos) > 14) return; p.alive = true; p.body.stop(); p.hp = p.max * .5; p.mp = p.mpm * .5; p.inv = 3; UI.dead(0); Fx.pillar(p.pos, 1.8, 14, '#8ff0a0', 1.4); Snd.fx('heal'); UI.toast(_t('hpaedhb', '{0} seni ayağa kaldırdı', o.name), 'good'); if (this.pay(iz, 'k')) this.art(o, 1); }
  },
  /** günde kişi başı en çok 3 puan: birlikte dolaşma ve ayağa kaldırma */
  pay(iz) { const b = this.gun().bt; if (!iz || (b[iz] | 0) >= 3) return false; b[iz] = (b[iz] | 0) + 1; return true; },
  adim(dt) {
    this.kaldir(dt); if ((this.t -= dt) > 0) return; this.t = 1; const d = this.d, P = G.pl.pos; for (const y of [...d.yol]) if (G.now - y.t > 14 || !G.others.has(y.id)) this.don(y, _t('rmpkhlt', 'Armağan ulaşmadı, eşya sana döndü'));
    const n = this.yan(); if (n !== this.on_) { const o = this.on_ || 0; this.on_ = n; G.recalc(); UI.dirty = 1; if (n > o) for (const [iz, q] of this.kar()) { const k = this.bul(iz); if (k && !k.kkg) { k.kkg = 1; UI.toast(_t('7lrwrl5', 'Kan kardeşin {0} burada, ikiniz de güçlendiniz', q.n), 'good'); } } }
    for (const o of G.others.values()) { const q = d.L[o.p.di]; if (q) { q.z = Date.now(); q.lv = o.lv; q.n = o.name; } if (o.alive && o.pos.distanceTo(P) < 45) { o.brl = (o.brl || 0) + 1; if (o.brl >= 300) { o.brl = 0; if (this.pay(o.p.di)) this.art(o, 1); } } }
  },
  /** düşen oyuncunun yanında durunca ayağa kaldır */
  kaldir(dt) {
    const p = G.pl; let k = null; if (p.alive && !p.ride && !Arena.on && !Kule.on) for (const o of G.others.values()) if (!o.alive && !(o.kld > G.now) && o.pos.distanceTo(p.pos) < 3.6) { k = o; break; }
    if (k !== this.kal) { this.kal = k; this.kt = 0; if (k) UI.toast(_t('y6uzpg3', '{0} yıkılmış, yanında dur', k.name)); } if (!k) return; this.kt += dt; if (rnd() < dt * 40) { const a = rnd() * TAU; Fx.p(k.pos.x + Math.cos(a) * 1.4, k.pos.y + .2, k.pos.z + Math.sin(a) * 1.4, -Math.cos(a), 2.4, -Math.sin(a), .9, .3, _cA.set('#8ff0a0'), { d: 1 }); }
    if (this.kt > 1.6) { k.kld = G.now + 8; this.kal = null; Net.ev('Dr', k.net.id); this.d.kl++; UI.toast(_t('07c5iqu', '{0} ayağa kalktı', k.name), 'good'); Snd.fx('heal'); if (this.pay(k.p.di)) this.art(k, 1); }
  },
  isik() { for (const o of G.others.values()) if (this.keseVar(o) || this.antVar(o)) return true; return false; },
  once: z => { const m = (Date.now() - z) / 6e4; return m < 2 ? _t('acc2isi', 'az önce') : m < 60 ? _t('nbsksbq', '{0} dakika önce', Math.round(m)) : m < 1440 ? _t('lrnx2is', '{0} saat önce', Math.round(m / 60)) : _t('l18626i', '{0} gün önce', Math.round(m / 1440)); },
  cub(q) { if (!q) return ''; if (q.k) return ''; const i = this.b(q.p), N = DOSB[i + 1]; return N ? `<i class="bar dsb"><u style="transform:scaleX(${((q.p - DOSB[i][0]) / (N[0] - DOSB[i][0])).toFixed(3)})"></u></i>` : ''; },
  /** Dostlar sayfasındaki satır */
  satir(o, U_) {
    const q = this.d.L[o.p.di], id = esc(o.net.id), ac = U_.st.ds === o.net.id, kv = this.keseVar(o);
    return `<div class="dst${q?.k ? ' kan' : ''}"><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${o.p.ob ? '<small class="obt">[' + esc(o.p.ob[1]) + ']</small> ' : ''}${esc(o.name)}</b><small>${_t('w2sb939', '{0}. seviye {1}, {2}', o.sv, CLS[o.p.c].ad, BIO[biomeAt(o.pos.x, o.pos.z)].ad)}</small><small class="dsk">${this.ad(q)}</small>${this.cub(q)}</span><span class="dbt">${kv ? `<button class="btn gold" data-a="dkese" data-v="${id}">${_t('fbk96qk', 'Kese yolla')}</button>` : ''}<button class="btn" data-a="yanina" data-v="${id}">${_t('yhpm729', 'Yanına git')}</button><button class="btn sec" data-a="dsac" data-v="${id}" aria-expanded="${ac}">${ac ? _t('jm0pyv8', 'Kapat') : _t('qrhvlxz', 'Daha')}</button>${ac ? `${this.antVar(o) ? `<button class="btn gold" data-a="dant" data-v="${id}">${_t('h1lz69e', 'Ant iç')}</button>` : ''}<button class="btn sec" data-a="dver" data-v="${id}">${_t('p574yk0', 'Eşya ver')}</button>${o.p.yr ? `<button class="btn sec" data-a="yrkon" data-v="${id}">${_t('nixypbp', 'Yurduna git')}</button>` : ''}<button class="btn sec" data-a="duello" data-v="${id}">${_t('1bqrhel', 'Düello')}</button>${Oba.d && !o.p.ob ? `<button class="btn sec" data-a="obacagir" data-v="${id}">${_t('kaqa0sy', 'Obana çağır')}</button>` : ''}` : ''}</span></div>`;
  },
  liste(U_) {
    const d = this.gun(), L = Object.entries(d.L).sort((a, b) => b[1].k - a[1].k || b[1].p - a[1].p || b[1].z - a[1].z), t = this.katki();
    return `<h3>${_t('y8lh1lb', 'Dostların')}</h3>${L.length ? `<div class="li uye">${L.map(([iz, q]) => { const o = this.bul(iz), e = U_.st.db === iz; return `<div class="${q.k ? 'kan' : ''}"><span><b>${esc(q.n)}</b><small>${_t('iu9fa9y', '{0}. seviye {1} · {2}', sev(q.lv), CLS[q.c].ad, o ? _t('qtr4fdn', 'şu an burada') : this.once(q.z))}</small></span><span class="k dsp"><b>${this.ad(q)}</b>${q.k ? '' : `<small>${_t('9kj9whg', '{0}{1} puan', q.p, DOSB[this.b(q.p) + 1] ? ' / ' + DOSB[this.b(q.p) + 1][0] : '')}</small>`}${this.cub(q)}</span><button class="btn sec dsx" data-a="dboz" data-v="${iz}" aria-label="${esc(q.n)}: ${q.k ? _t('0c3x22y', 'andı boz') : _t('g6slxn5', 'listeden çıkar')}">${e ? _t('ad7mp1v', 'Emin misin?') : q.k ? _t('p2y9iei', 'Andı boz') : _t('2w3d52x', 'Çıkar')}</button></div>`; }).join('')}</div>` : `<p>${_t('i8rpynk', 'Aynı dünyada karşılaştığın bir oyuncuya kese yolla, burada görünsün.')}</p>`}${t ? `<p class="yet">${_t('s6mz1n1', '<b>Kan kardeşin yanında:</b> {0}', Guc.kisa(t, 4))}</p>` : ''}<p class="note">${_t('4vff78d', 'Dostluk; kese yollayınca, eşya verince, birlikte dolaşınca ve düşeni kaldırınca artar. {0} puanda ant içip kan kardeşi olabilirsiniz (en çok {1} kişi). Düşen dostunun yanında dur, ayağa kalksın.', DANT, DKAR)}</p>`;
  }
};

/* ---------- eşya armağanı sayfası ---------- */
PAN.armagan = {
  ad: _t('s5kuqbo', 'Armağan'),
  body(U_) {
    const o = G.others.get(Dost.hd), d = Dost.gun(), S = G.S; if (!o) return Dost.bos(); const n = DESY - d.e, L = [...S.items].sort((a, b) => !!Dost.uygun(a, o) - !!Dost.uygun(b, o) || itemPow(b) - itemPow(a)), s = L.find(i => i.id === U_.st.i), y = d.yol[0], w = s && Dost.uygun(s, o);
    return `<div class="obust"><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${esc(o.name)}</b><small>${_t('iu9fa9y', '{0}. seviye {1} · {2}', o.sv, CLS[o.p.c].ad, Dost.ad(d.L[o.p.di]))}</small></span><span class="unsay"><b>${n}</b><small>${_t('9jtneks', 'armağan hakkı')}</small></span></div>${y ? `<p class="yet">${_t('8nrizqr', '<b>Yolda:</b> {0}', esc(y.it.n))}</p>` : s ? `<div class="det"><h4 style="color:${RAR[s.ra].c}">${esc(s.n)}${s.up ? ' +' + s.up : ''}</h4><p class="note">${_t('cgps569', '{0}, {1}. seviye', radSlot(s.ra, s.s), sev(s.lv))}</p>${w ? `<p>${w}.</p>` : ''}<div class="row"><button class="btn gold" data-a="dyolla" data-v="${s.id}" ${w || n < 1 ? 'disabled' : ''}>${n < 1 ? _t('6jlo804', 'Bugünlük bitti') : _t('l0147xh', 'Armağan et')}</button></div></div>` : `<p>${_t('r6vxfxd', 'Çantandan bir eşya seç. {0}', s ? '' : _t('6l5sk3a', 'Silah verirsen dostunun sınıfına uyar.'))}</p>`}<h3>${_t('0jbw6wc', 'Çantandakiler')}</h3>${L.length ? `<div class="grid">${L.map(i => itBtn(i, 'armsec', i.id, (s === i ? 'sel' : '') + (Dost.uygun(i, o) ? ' sol' : ''))).join('')}</div>` : `<p class="note">${_t('nj942rg', 'Çantan boş.')}</p>`}<div class="row" style="margin-top:14px"><button class="btn sec" data-a="dgeri">${_t('3zsr1w9', 'Dostlara dön')}</button></div>`;
  }
};
Object.assign(ACT, {
  dkese(v) { Dost.kese(v); UI.redraw(1); }, dsac(v, U_) { U_.st.ds = U_.st.ds === v ? null : v; UI.redraw(1); }, dant(v) { UI.close(); Dost.ant(v); }, dver(v) { Dost.hd = v; UI.open('armagan'); }, dgeri() { UI.open('dost'); }, armsec(v, U_) { U_.st.i = +v; UI.redraw(1); }, dyolla(v, U_) { if (Dost.ver(Dost.hd, +v)) U_.st.i = 0; UI.redraw(1); },
  dboz(v, U_) { if (U_.st.db !== v) { U_.st.db = v; UI.redraw(1); return; } U_.st.db = null; Dost.boz(v); UI.redraw(1); }
});
UNV.push(
  { k: 'ds1', g: 'etkin', r: 1, ad: _t('4e4td1b', 'Eli Açık'), s: _t('onbv7m3', 'Dostlarına 10 kese ya da eşya yolla'), n: 10, h: S => S.ds?.n || 0, o: { au: 5, xp: 2 } },
  { k: 'ds2', g: 'etkin', r: 3, ad: _t('2l2egt8', 'Kan Kardeşi'), s: _t('6s5kzt1', 'Bir dostunla ant iç'), n: 1, h: S => Object.values(S.ds?.L || {}).filter(q => q.k).length, o: { atk: 3, hp: 5, xp: 4 } },
  { k: 'ds3', g: 'etkin', r: 2, ad: _t('rp0a9jz', 'El Uzatan'), s: _t('27qss36', 'Yıkılan 10 oyuncuyu ayağa kaldır'), n: 10, h: S => S.ds?.kl || 0, o: { hp: 4, def: 3 } }
);
{
  const n = G.netEv; G.netEv = function (q, t, a) { if (/^D[keyxacr]$/.test(t)) { Dost.duy(q, t, a); return; } return n.call(this, q, t, a); };
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), v = Dost.katki(); if (v) L.push([_t('zzpg2km', 'Kan kardeşin yanında'), v, 'dost']); return L; };
}
