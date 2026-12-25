'use strict';
/* ==================== YOLDAŞ GÜREŞİ ==================== */
/* Üç oyun: Kapış, Diren'i söker; Diren, Çelme'yi tutar; Çelme, Kapış'ı düşürür. Rakip oyunundan önce belli eder, bazen de aldatır.
   Oyuncular arasında herkes kendi oyununu seçince yollar; iki telefon da aynı iki oyundan aynı sonucu bulur. */
const GUO = [['kapis', _t('30r6jej', 'Kapış'), 'claw', _t('ag6ogdy', 'Diren’i söker'), _t('2blhuaq', 'Atılacak gibi geriliyor')], ['celme', _t('iokd561', 'Çelme'), 'spin', _t('mq10g90', 'Kapış’ı düşürür'), _t('9oari4g', 'Yana kayıyor, ayaklarına bakıyor')], ['diren', _t('vkp3rk3', 'Diren'), 'shield', _t('44m98ca', 'Çelme’yi tutar'), _t('8lhr7s1', 'Yere sağlam bastı, bekliyor')]], GUH = 3, GUR = [[.88, .12, 6, _t('bs3w3zr', 'Kolay')], [1, .28, 9, _t('bjce5xj', 'Denk')], [1.12, .42, 14, _t('bw9o9k', 'Zor')]];
/** a, b'yi yener mi */
const guYen = (a, b) => (a === 0 && b === 2) || (a === 2 && b === 1) || (a === 1 && b === 0);
const Gur = {
  s: null, cg: null,
  get d() { const S = G.S; let d = S.gur; if (!d || typeof d !== 'object') d = S.gur = {}; const g = gunK(); if (d.g !== g) { d.g = g; d.n = 0; d.y = []; } if (!Array.isArray(d.y)) d.y = []; d.n |= 0; d.t |= 0; return d; },
  kalan() { return Math.max(0, GUH - this.d.n); },
  yav() { const S = G.S; return S.pets[S.pet] || S.pets[0] || null; },
  q: p => Math.round(sev(p.lv) / 10 + (p.ra | 0) * 6),
  /** günün üç gezgini ve yoldaşları */
  rakipler() {
    const S = G.S, k = gunK() + S.kim; if (this.rk?.k === k) return this.rk.L; const r = mulberry(hashStr('gur' + k)), A = BOTN.filter(n => n !== S.name).sort(() => r() - .5), P = PETS0.filter(p => !p.secret).sort(() => r() - .5);
    return (this.rk = { k, L: GUR.map(([g, al, tm, zad], i) => { const p = P[i], lv = clamp((this.yav()?.lv || S.lvl) + [-4, 0, 4][i], 1, LVEN); return { i, ad: A[i], pad: p.ad, g: p.g, el: p.el, lv, ra: p.ra, guc: g, al, tm, zad }; }) }).L;
  },
  mesgul() { return this.s || Arena.on || Zindan.on || Kule.on || Etk.on || G.combat > 2.5 || !G.pl.alive || Cine.on; },
  kur(o, ek) { const p = this.yav(); if (!p) return; this.s = Object.assign({ ben: { ad: p.ad, g: G.petG(p), q: this.q(p), el: p.el }, o, d: [100, 100], tur: 0, t: 0, faz: 'gir', h: null, oh: null, say: [0, 0, 0], ser: 0, ph: {}, son: '', L: [] }, ek); Snd.fx('quest'); if (UI.cur !== 'yoldas') UI.open('yoldas', 'gures'); else if (UI.U_.tab !== 'gures') UI.sekme('gures'); else UI.redraw(1); $('.pb').scrollTop = 0; },
  basla(i) { if (this.s || !this.yav()) return; const R = this.rakipler()[i]; if (R) this.kur({ ad: R.ad, pad: R.pad, g: R.g, el: R.el, q: 0, guc: R.guc, al: R.al }, { k: 'gez', i, tm: R.tm, gun: !this.d.y.includes(i) && this.kalan() > 0 }); },
  /* ---------- oyuncular arasında ---------- */
  cagir(id) { const o = G.others.get(id), p = this.yav(); if (!o || !p || this.s) return; const no = 1 + (rnd() * 1e6 | 0); this.cg = { id, no, t: Date.now() }; Net.ev('gs', id, no, p.ad, this.q(p)); UI.toast(_t('63cu8bo', '{0} güreşe çağrıldı', o.name), 'good'); UI.redraw(); },
  olay(q, t, a) {
    if (a[0] !== G.peerId()) return; const o = G.others.get(q.id), no = num(a[1], 1, 1e7, 0) | 0; if (!no) return; const s = this.s;
    if (t === 'gs') { if (!o?.p.pet || !this.yav()) return; if (this.mesgul()) { Net.ev('gx', q.id, no); return; } const pad = str(a[2], 24) || _t('i4io5eb', 'Yoldaş'), oq = num(a[3], 0, 160, 0); Cagri.ac({ k: 'gs' + q.id, ad: _t('vpi16ve', '{0} yoldaşını güreşe çıkarıyor', o.name), s: _t('sbc8xrf', '{0} ile {1} karşılaşacak. Yaklaşık bir dakika sürer.', pad, this.yav().ad), ev: _t('fxtmc4s', 'Güreş'), t: 30, evet: () => { if (this.mesgul()) return; Net.ev('gk', q.id, no, this.yav().ad, this.q(this.yav())); this.pvp(q.id, no, o, pad, oq); }, hayir: () => Net.ev('gx', q.id, no) }); }
    else if (t === 'gk') { const c = this.cg; if (!c || c.id !== q.id || c.no !== no || !o?.p.pet || Date.now() - c.t > 45e3) return; this.cg = null; if (this.mesgul()) { Net.ev('gx', q.id, no); return; } UI.toast(_t('ojtyw3u', '{0} güreşi kabul etti', o.name), 'good'); this.pvp(q.id, no, o, str(a[2], 24) || _t('i4io5eb', 'Yoldaş'), num(a[3], 0, 160, 0)); }
    else if (t === 'gh') { if (s?.no === no && s.id === q.id) s.ph[num(a[2], 1, 30, 0) | 0] = num(a[3], 0, 2, 2) | 0; }
    else if (t === 'gx') { if (this.cg?.no === no) { this.cg = null; UI.toast(_t('dmaq0ue', '{0} şu an güreşemiyor', o?.name || _t('3uibumw', 'Oyuncu'))); if (UI.cur === 'yoldas') UI.redraw(); } else if (s?.no === no && s.id === q.id && s.faz !== 'son') this.bitir(s.tur > 2 ? 1 : -1, _t('wetruwy', 'Rakibin çekildi')); }
  },
  pvp(id, no, o, pad, oq) { this.kur({ ad: o.name, pad, g: o.p.pet, el: null, q: oq, guc: 1 }, { k: 'oyn', id, no, tm: 10, gun: this.kalan() > 0 }); },
  /* ---------- güreş ---------- */
  sec(h) { const s = this.s; if (!s || s.faz !== 'sec' || s.h !== null) return; s.h = h; s.say[h]++; Snd.fx('ui', 1); if (s.k === 'oyn') Net.ev('gh', s.id, s.no, s.tur, h); this.yaz(); },
  tur_() { const s = this.s; s.tur++; s.faz = 'sec'; s.t = 0; s.h = s.oh = null; if (s.k === 'gez') { const e = s.say.indexOf(Math.max(...s.say)), ak = s.o.al > .35 && s.tur > 2 && rnd() < .4; s.oh = ak ? [1, 2, 0][e] : rnd() * 3 | 0; s.ip = rnd() < s.o.al ? (s.oh + 1 + (rnd() * 2 | 0)) % 3 : s.oh; } this.yaz(); },
  /** kazananın vuruşu: güç farkı en çok %15 oynatır; iki yanda da aynı sayı çıkar */
  hasar(k) { const s = this.s, f = s.k === 'oyn' ? 1 + clamp((s.ben.q - s.o.q) / 100, -.15, .15) * (k ? 1 : -1) : k ? 1 / s.o.guc : s.o.guc; return Math.round(32 * f + Math.min(12, Math.max(0, Math.abs(s.ser) - 1) * 6)); },
  coz() {
    const s = this.s, a = s.h, b = s.oh; s.faz = 'vur'; s.t = 0; s.vr = 0; if (a === b) { s.ser = 0; s.kz = 0; s.d[0] -= 5; s.d[1] -= 5; s.son = _t('1bcd3td', 'İkisi de {0} dedi. Denge ikisinde de sarsıldı.', GUO[a][1]); } else { const k = guYen(a, b) ? 1 : 0; s.kz = k ? 1 : -1; s.ser = k ? Math.max(1, s.ser + 1) : Math.min(-1, s.ser - 1); const h = this.hasar(k); s.d[k ? 1 : 0] -= h; s.son = _t('0nlo86y', '{0}, {1}{2}{3} sarsıldı.', GUO[k ? a : b][1], GUO[k ? b : a][1], k ? '’yi yendi. ' : '’yi yendi. ', k ? s.o.pad : s.ben.ad); s.son = s.son.replace('Kapış’yi', _t('ywqlxwn', 'Kapış’ı')).replace('Diren’yi', _t('4u8yh6f', 'Diren’i')); }
    s.d = s.d.map(v => Math.max(0, v)); this.yaz();
  },
  adim(dt) {
    const s = this.s; if (!s) return; s.t += dt; const S_ = s.k === 'oyn' ? 7 : 5.5; if (s.faz === 'gir') { if (s.t > 1.8) this.tur_(); return; }
    if (s.faz === 'sec') {
      const u = $('#guz u'); if (u) u.style.transform = `scaleX(${clamp(1 - s.t / S_, 0, 1).toFixed(3)})`; if (s.k === 'oyn' && s.ph[s.tur] !== undefined) s.oh = s.ph[s.tur]; if (s.h === null && s.t > S_) { this.sec(rnd() * 3 | 0); if (s.k === 'gez') UI.toast(_t('vb2u8di', 'Süre doldu, {0} kendi seçti', s.ben.ad)); }
      if (s.h !== null && s.oh !== null) { if (s.k === 'oyn' || s.t > .5) this.coz(); } else if (s.t > S_ + 12) this.bitir(-1, _t('py5jap0', 'Bağlantı koptu')); return;
    }
    if (s.faz === 'vur' && s.t > 2.3) { if (s.d[0] <= 0 || s.d[1] <= 0 || s.tur >= 9) this.bitir(s.d[0] === s.d[1] ? 0 : s.d[0] > s.d[1] ? 1 : -2, ''); else this.tur_(); }
  },
  /** 1 yendi, 0 berabere, -2 yenildi, -1 sonuçsuz */
  bitir(v, ne) {
    const s = this.s; if (!s || s.faz === 'son') return; s.faz = 'son'; s.t = 0; s.v = v; s.ne = ne; const d = this.d, S = G.S; if (v === -1) { this.yaz(); return; } if (v === 1) { d.t++; Snd.fx('win'); } else Snd.fx(v ? 'die' : 'ui', .5);
    if (s.gun && this.kalan() > 0) { d.n++; if (s.k === 'gez') d.y.push(s.i); s.od = v === 1 ? s.tm : v === 0 ? 4 : 2; Etk.ver(s.od); G.addXp(dkXp(S.lvl, v === 1 ? 2 : .7)); } else if (v === 1) G.addXp(dkXp(S.lvl, .3)); UI.dirty = 1; G.save(1); this.yaz();
  },
  birak() { const s = this.s; if (!s) return; if (s.k === 'oyn' && s.faz !== 'son') Net.ev('gx', s.id, s.no); this.s = null; if (UI.cur === 'yoldas' && UI.U_.tab === 'gures') UI.redraw(1); },
  yaz() { if (UI.cur === 'yoldas' && UI.U_.tab === 'gures') UI.redraw(); },
  /* ---------- sayfa ---------- */
  meydan() {
    const s = this.s, D = (i, ad, alt) => `<div class="gud ${i ? 'sag' : ''}"><b>${esc(ad)}</b><small>${esc(alt)}</small><i class="bar"><u style="transform:scaleX(${(s.d[i] / 100).toFixed(2)})"></u></i></div>`, son = s.faz === 'son';
    const ust = son ? { 1: _t('goyh90n', 'Kazandın'), 0: _t('list5pr', 'Berabere'), '-2': _t('nhzr17z', 'Yenildin'), '-1': _t('ffz8xu1', 'Güreş yarım kaldı') }[s.v] : s.faz === 'gir' ? _t('70ol86s', 'Peşrev') : s.faz === 'sec' ? _t('6jyjw1a', '{0}. oyun', s.tur) : s.kz > 0 ? _t('f6il3yx', 'Oyun senin') : s.kz < 0 ? _t('vqngsoy', 'Oyun rakibin') : _t('bjce5xj', 'Denk');
    const alt = son ? s.ne || (s.v === 1 ? _t('uy204n4', '{0}, {1} karşısında meydanı aldı.', s.ben.ad, s.o.pad) : s.v === 0 ? _t('n572els', 'İkisi de ayakta kaldı.') : _t('zedeqf4', '{0} bu kez daha kurnazdı.', s.o.pad)) : s.faz === 'gir' ? _t('zmibh7j', 'İki yoldaş birbirini tartıyor.') : s.faz === 'sec' ? s.h !== null ? _t('h46hw38', '{0} seçtin. Rakip bekleniyor.', GUO[s.h][1]) : s.k === 'gez' ? GUO[s.ip][4] + '.' : _t('zsyjmaw', 'Oyununu seç. Rakibin seni göremez.') : s.son;
    return `<div class="gus">${D(0, s.ben.ad, _y(_t('f9jzmek', 'senin')))}<span class="vs">${s.tur || ''}</span>${D(1, s.o.pad, s.o.ad + (s.k === 'gez' ? ` ${_t('r25duqs', '· gezgin')}` : ''))}</div><div class="guy" aria-live="polite"><b>${ust}</b><p>${esc(alt)}</p>${son && s.od ? `<p class="up">${_t('qzhfko8', '+{0} tamga ve deneyim', s.od)}</p>` : ''}</div>${son ? `<div class="row"><button class="btn gold" data-a="gurcik">${_t('7tomfcj', 'Tamam')}</button></div>` : `<i class="bar guz" id="guz"><u></u></i><div class="guo">${GUO.map((o, i) => `<button data-a="gursec" data-v="${i}" ${s.faz === 'sec' && s.h === null ? '' : 'disabled'} class="${s.h === i && s.faz !== 'gir' ? 'sel' : ''}">${ic(o[2])}<b>${o[1]}</b><small>${o[3]}</small></button>`).join('')}</div><p class="note">${s.k === 'gez' ? _t('dq9hlbr', 'Rakibin duruşu çoğu zaman doğruyu söyler, bazen aldatır.') : _t('noz1lev', 'Üst üste kazandığın oyunlar daha çok sarsar.')}</p><div class="row"><button class="btn sec" data-a="gurcik">${_t('5sg8eyu', 'Güreşi bırak')}</button></div>`}`;
  },
  sayfa() {
    const p = this.yav(); if (this.s) return this.meydan(); if (!p) return `<h3>${_t('utjwo5c', 'Henüz yoldaşın yok')}</h3><p>${_t('856fk8k', 'Güreş için önce bir yumurta çatlat.')}</p>`; const d = this.d, R = this.rakipler(), n = this.kalan(), O = [...G.others.values()].filter(o => o.p.pet), c = this.cg && Date.now() - this.cg.t < 3e4 ? this.cg.id : null;
    return `<p>${_t('i7zk6t0', '<b>{0}</b> güreşe hazır. Bugün {1} var.', esc(p.ad), n ? _t('qhl4lx7', '{0} ödüllü güreşin', n) : _t('3ramkla', 'ödüllü güreşin kalmadı, alıştırma'))}</p><div class="guk">${GUO.map((o, i) => `<span>${ic(o[2])}<b>${o[1]}</b><small>${o[3]}</small></span>`).join('')}</div>
<h3>${_t('rbpjlhp', 'Bugünün gezginleri')} <small class="note">${_t('hk25tv5', 'yapay zekâ')}</small></h3><div class="li gurl">${R.map((r, i) => `<div><img alt="" src="${Icon.pet(r.g)}"><span><b>${esc(r.pad)}</b><small>${_t('jn1ki2y', '{0}’in yoldaşı · {1}{2}', esc(r.ad), r.zad, d.y.includes(i) ? ` ${_t('1sewv9p', '· bugün güreştiniz')}` : n ? ` ${_t('8rtnues', '· {0} tamga', r.tm)}` : '')}</small></span><button class="btn ${d.y.includes(i) || !n ? 'sec' : 'gold'}" data-a="gurbas" data-v="${i}">${_t('fxtmc4s', 'Güreş')}</button></div>`).join('').replace(/’in yoldaşı/g, ' ile')}</div>
<h3>${_t('pj8ahph', 'Bu dünyadaki oyuncular')}</h3>${O.length ? `<div class="li gurl">${O.map(o => `<div><img alt="" src="${Icon.pet(o.p.pet)}"><span><b>${esc(o.name)}</b><small>${_t('box0zzl', '{0}. seviye{1}', o.sv, n ? ` ${_t('wsith1v', '· kazanırsan 10 tamga')}` : '')}</small></span><button class="btn ${c === o.net.id ? 'sec' : ''}" data-a="gurcag" data-v="${esc(o.net.id)}" ${c ? 'disabled' : ''}>${c === o.net.id ? _t('f7x6at4', 'Çağrıldı') : _t('dw4a5u5', 'Çağır')}</button></div>`).join('')}</div>` : `<p>${_t('kyortdz', 'Aynı dünyada yoldaşı olan bir oyuncu gelince burada görünür.')}</p>`}<p class="note">${_t('ego41sl', 'Bugüne dek {0} güreş kazandın. Seviye ve nadirlik az, seçimin çok etkiler.', d.t)}</p>`;
  },
  sahne() {
    const s = this.s, p = this.yav(); if (!s) { const o = Stage.pet(G.petG(p)); return [o, { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .4 }, p.ad, _t('0e5lgik', 'güreş')]; }
    const root = new THREE.Group(), mk = (g, i) => { const h0 = new Beast(g, 1), k = clamp(.95 / (h0.h || 1), .4, 2); h0.dispose(); const b = new Beast(g, k), w = new THREE.Group(); w.add(b.root); w.rotation.y = i ? -PI / 2 : PI / 2; root.add(w); return { b, w, x: i ? 1.7 : -1.7, z: 0, y: 0, rz: 0 }; }, A = [mk(s.ben.g, 0), mk(s.o.g, 1)]; let la = 0;
    return [{ root, h: 1.5, b: A[0].b, flex: 0, dispose: () => A.forEach(a => a.b.dispose()), update: dt => {
      this.adim(dt); la += dt; const f = s.faz; A.forEach((a, i) => {
        const y = i ? 1 : -1; let tx = .92 * y, tz = 0, ry = 0, rz = 0; if (f === 'gir') { tx = lerp(1.7, .92, sstep(0, 1.6, s.t)) * y; tz = Math.sin(la * 2.2 + i * PI) * .25; } else if (f === 'sec') { const m = i ? (s.k === 'gez' ? s.ip : null) : s.h; if (m === 0) tx = (.92 + .14 + Math.abs(Math.sin(la * 5)) * .06) * y; else if (m === 1) tz = Math.sin(la * 3) * .3 * -y; else if (m === 2) ry = -.07; else tz = Math.sin(la * 1.6 + i * 2) * .07; }
        else if (f === 'vur') { const u = s.t, ben = i ? -s.kz : s.kz; if (u < .45) tx = lerp(.92, .4, sstep(0, .45, u)) * y; else if (ben > 0) tx = lerp(.34, .92, sstep(1.2, 2.1, u)) * y; else if (ben < 0) { tx = lerp(1.35, .92, sstep(1.3, 2.2, u)) * y; ry = u < 1.1 ? Math.sin((u - .45) * 5) * .16 : 0; rz = u < 1.4 ? .5 * Math.sin(clamp((u - .45) / .95, 0, 1) * PI) : 0; } else tx = lerp(.62, .92, sstep(1, 2, u)) * y; }
        else if (f === 'son') { if (i ? s.v === 1 : s.v === -2) { tx = 1.05 * y; rz = 1.35 * sstep(0, .5, s.t); } else tx = .8 * y; }
        const k = 1 - Math.exp(-dt * (f === 'vur' ? 13 : 6)); a.x += (tx - a.x) * k; a.z += (tz - a.z) * k; a.y += (ry - a.y) * k; a.rz += (rz - a.rz) * k; a.w.position.set(a.x, Math.max(0, a.y) + Math.sin(Math.min(1.5, a.rz)) * .16, a.z); a.w.scale.y = 1 + Math.min(0, a.y); a.b.root.rotation.z = a.rz; a.b.update(dt, { mv: f === 'gir' ? .3 : 0, fight: 1 });
      });
      if (f === 'vur' && !s.vr && s.t > .38) { s.vr = 1; const w = s.kz > 0 ? 0 : 1; Stage.fl = .5; Snd.fx(s.kz ? 'hit' : 'ui', 1); if (s.kz) { A[w].b.play('a1', .6); A[1 - w].b.play('hit', .5); A[1 - w].b.flash(1, '#ffd8b0'); } else A.forEach(a => a.b.play('hit', .35)); } if (f === 'son' && !s.dz && (s.v === 1 || s.v === -2)) { s.dz = 1; A[s.v === 1 ? 0 : 1].b.play('dance', 2.4); }
    } }, { h: 1.35, w: 3.5, c: '#e3b04b', yaw: 0, spin: 0, ly: .4 }, _t('kh0sygm', '{0} ile {1}', s.ben.ad, s.o.pad), _t('0e5lgik', 'güreş')];
  }
};
{
  const Y = PAN.yoldas, b = Y.body, g = Y.stage; Y.tabs.push(['gures', _t('fxtmc4s', 'Güreş')]); SIC.yoldas.gures = 'claw';
  Y.body = function (U_) { return U_.tab === 'gures' ? Takvim.kart('gures') || Gur.sayfa() : b.call(this, U_); };
  Y.stage = function (U_) { return U_.tab === 'gures' && G.S.pets.length ? Gur.sahne() : g.call(this, U_); };
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'gs' || t === 'gk' || t === 'gh' || t === 'gx') { Takvim.acik('gures') && Gur.olay(q, t, a); return; } return e.call(this, q, t, a); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (Gur.s && (UI.cur !== 'yoldas' || UI.U_.tab !== 'gures')) Gur.birak(); return r; };
}
Object.assign(ACT, { gurbas(v) { Gur.basla(+v); }, gursec(v) { Gur.sec(+v); }, gurcik() { Gur.birak(); }, gurcag(v) { Gur.cagir(v); } });
UNV.push({ k: 'pehlivan', g: 'etkin', r: 1, ad: _t('jvvhq5i', 'Pehlivan'), s: _t('1ytkj43', '10 yoldaş güreşi kazan'), n: 10, h: S => S.gur?.t || 0, o: { hp: 3 } }, { k: 'baspeh', g: 'etkin', r: 3, ad: _t('el7b6ze', 'Başpehlivan'), s: _t('m9520gs', '60 yoldaş güreşi kazan'), n: 60, h: S => S.gur?.t || 0, o: { hp: 6, def: 5 } });
