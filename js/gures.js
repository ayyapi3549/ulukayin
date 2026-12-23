'use strict';
/* ==================== YOLDAŞ GÜREŞİ ==================== */
/* Üç oyun: Kapış, Diren'i söker; Diren, Çelme'yi tutar; Çelme, Kapış'ı düşürür. Rakip oyunundan önce belli eder, bazen de aldatır.
   Oyuncular arasında herkes kendi oyununu seçince yollar; iki telefon da aynı iki oyundan aynı sonucu bulur. */
const GUO = [['kapis', 'Kapış', 'claw', 'Diren’i söker', 'Atılacak gibi geriliyor'], ['celme', 'Çelme', 'spin', 'Kapış’ı düşürür', 'Yana kayıyor, ayaklarına bakıyor'], ['diren', 'Diren', 'shield', 'Çelme’yi tutar', 'Yere sağlam bastı, bekliyor']], GUH = 3, GUR = [[.88, .12, 6, 'Kolay'], [1, .28, 9, 'Denk'], [1.12, .42, 14, 'Zor']];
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
  cagir(id) { const o = G.others.get(id), p = this.yav(); if (!o || !p || this.s) return; const no = 1 + (rnd() * 1e6 | 0); this.cg = { id, no, t: Date.now() }; Net.ev('gs', id, no, p.ad, this.q(p)); UI.toast(o.name + ' güreşe çağrıldı', 'good'); UI.redraw(); },
  olay(q, t, a) {
    if (a[0] !== G.peerId()) return; const o = G.others.get(q.id), no = num(a[1], 1, 1e7, 0) | 0; if (!no) return; const s = this.s;
    if (t === 'gs') { if (!o?.p.pet || !this.yav()) return; if (this.mesgul()) { Net.ev('gx', q.id, no); return; } const pad = str(a[2], 24) || 'Yoldaş', oq = num(a[3], 0, 160, 0); Cagri.ac({ k: 'gs' + q.id, ad: o.name + ' yoldaşını güreşe çıkarıyor', s: pad + ' ile ' + this.yav().ad + ' karşılaşacak. Yaklaşık bir dakika sürer.', ev: 'Güreş', t: 30, evet: () => { if (this.mesgul()) return; Net.ev('gk', q.id, no, this.yav().ad, this.q(this.yav())); this.pvp(q.id, no, o, pad, oq); }, hayir: () => Net.ev('gx', q.id, no) }); }
    else if (t === 'gk') { const c = this.cg; if (!c || c.id !== q.id || c.no !== no || !o?.p.pet || Date.now() - c.t > 45e3) return; this.cg = null; if (this.mesgul()) { Net.ev('gx', q.id, no); return; } UI.toast(o.name + ' güreşi kabul etti', 'good'); this.pvp(q.id, no, o, str(a[2], 24) || 'Yoldaş', num(a[3], 0, 160, 0)); }
    else if (t === 'gh') { if (s?.no === no && s.id === q.id) s.ph[num(a[2], 1, 30, 0) | 0] = num(a[3], 0, 2, 2) | 0; }
    else if (t === 'gx') { if (this.cg?.no === no) { this.cg = null; UI.toast((o?.name || 'Oyuncu') + ' şu an güreşemiyor'); if (UI.cur === 'yoldas') UI.redraw(); } else if (s?.no === no && s.id === q.id && s.faz !== 'son') this.bitir(s.tur > 2 ? 1 : -1, 'Rakibin çekildi'); }
  },
  pvp(id, no, o, pad, oq) { this.kur({ ad: o.name, pad, g: o.p.pet, el: null, q: oq, guc: 1 }, { k: 'oyn', id, no, tm: 10, gun: this.kalan() > 0 }); },
  /* ---------- güreş ---------- */
  sec(h) { const s = this.s; if (!s || s.faz !== 'sec' || s.h !== null) return; s.h = h; s.say[h]++; Snd.fx('ui', 1); if (s.k === 'oyn') Net.ev('gh', s.id, s.no, s.tur, h); this.yaz(); },
  tur_() { const s = this.s; s.tur++; s.faz = 'sec'; s.t = 0; s.h = s.oh = null; if (s.k === 'gez') { const e = s.say.indexOf(Math.max(...s.say)), ak = s.o.al > .35 && s.tur > 2 && rnd() < .4; s.oh = ak ? [1, 2, 0][e] : rnd() * 3 | 0; s.ip = rnd() < s.o.al ? (s.oh + 1 + (rnd() * 2 | 0)) % 3 : s.oh; } this.yaz(); },
  /** kazananın vuruşu: güç farkı en çok %15 oynatır; iki yanda da aynı sayı çıkar */
  hasar(k) { const s = this.s, f = s.k === 'oyn' ? 1 + clamp((s.ben.q - s.o.q) / 100, -.15, .15) * (k ? 1 : -1) : k ? 1 / s.o.guc : s.o.guc; return Math.round(32 * f + Math.min(12, Math.max(0, Math.abs(s.ser) - 1) * 6)); },
  coz() {
    const s = this.s, a = s.h, b = s.oh; s.faz = 'vur'; s.t = 0; s.vr = 0; if (a === b) { s.ser = 0; s.kz = 0; s.d[0] -= 5; s.d[1] -= 5; s.son = 'İkisi de ' + GUO[a][1] + ' dedi. Denge ikisinde de sarsıldı.'; } else { const k = guYen(a, b) ? 1 : 0; s.kz = k ? 1 : -1; s.ser = k ? Math.max(1, s.ser + 1) : Math.min(-1, s.ser - 1); const h = this.hasar(k); s.d[k ? 1 : 0] -= h; s.son = GUO[k ? a : b][1] + ', ' + GUO[k ? b : a][1] + (k ? '’yi yendi. ' : '’yi yendi. ') + (k ? s.o.pad : s.ben.ad) + ' sarsıldı.'; s.son = s.son.replace('Kapış’yi', 'Kapış’ı').replace('Diren’yi', 'Diren’i'); }
    s.d = s.d.map(v => Math.max(0, v)); this.yaz();
  },
  adim(dt) {
    const s = this.s; if (!s) return; s.t += dt; const S_ = s.k === 'oyn' ? 7 : 5.5; if (s.faz === 'gir') { if (s.t > 1.8) this.tur_(); return; }
    if (s.faz === 'sec') {
      const u = $('#guz u'); if (u) u.style.transform = `scaleX(${clamp(1 - s.t / S_, 0, 1).toFixed(3)})`; if (s.k === 'oyn' && s.ph[s.tur] !== undefined) s.oh = s.ph[s.tur]; if (s.h === null && s.t > S_) { this.sec(rnd() * 3 | 0); if (s.k === 'gez') UI.toast('Süre doldu, ' + s.ben.ad + ' kendi seçti'); }
      if (s.h !== null && s.oh !== null) { if (s.k === 'oyn' || s.t > .5) this.coz(); } else if (s.t > S_ + 12) this.bitir(-1, 'Bağlantı koptu'); return;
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
    const ust = son ? { 1: 'Kazandın', 0: 'Berabere', '-2': 'Yenildin', '-1': 'Güreş yarım kaldı' }[s.v] : s.faz === 'gir' ? 'Peşrev' : s.faz === 'sec' ? s.tur + '. oyun' : s.kz > 0 ? 'Oyun senin' : s.kz < 0 ? 'Oyun rakibin' : 'Denk';
    const alt = son ? s.ne || (s.v === 1 ? s.ben.ad + ', ' + s.o.pad + ' karşısında meydanı aldı.' : s.v === 0 ? 'İkisi de ayakta kaldı.' : s.o.pad + ' bu kez daha kurnazdı.') : s.faz === 'gir' ? 'İki yoldaş birbirini tartıyor.' : s.faz === 'sec' ? s.h !== null ? GUO[s.h][1] + ' seçtin. Rakip bekleniyor.' : s.k === 'gez' ? GUO[s.ip][4] + '.' : 'Oyununu seç. Rakibin seni göremez.' : s.son;
    return `<div class="gus">${D(0, s.ben.ad, 'senin')}<span class="vs">${s.tur || ''}</span>${D(1, s.o.pad, s.o.ad + (s.k === 'gez' ? ' · gezgin' : ''))}</div><div class="guy" aria-live="polite"><b>${ust}</b><p>${esc(alt)}</p>${son && s.od ? `<p class="up">+${s.od} tamga ve deneyim</p>` : ''}</div>${son ? `<div class="row"><button class="btn gold" data-a="gurcik">Tamam</button></div>` : `<i class="bar guz" id="guz"><u></u></i><div class="guo">${GUO.map((o, i) => `<button data-a="gursec" data-v="${i}" ${s.faz === 'sec' && s.h === null ? '' : 'disabled'} class="${s.h === i && s.faz !== 'gir' ? 'sel' : ''}">${ic(o[2])}<b>${o[1]}</b><small>${o[3]}</small></button>`).join('')}</div><p class="note">${s.k === 'gez' ? 'Rakibin duruşu çoğu zaman doğruyu söyler, bazen aldatır.' : 'Üst üste kazandığın oyunlar daha çok sarsar.'}</p><div class="row"><button class="btn sec" data-a="gurcik">Güreşi bırak</button></div>`}`;
  },
  sayfa() {
    const p = this.yav(); if (this.s) return this.meydan(); if (!p) return '<h3>Henüz yoldaşın yok</h3><p>Güreş için önce bir yumurta çatlat.</p>'; const d = this.d, R = this.rakipler(), n = this.kalan(), O = [...G.others.values()].filter(o => o.p.pet), c = this.cg && Date.now() - this.cg.t < 3e4 ? this.cg.id : null;
    return `<p><b>${esc(p.ad)}</b> güreşe hazır. Bugün ${n ? n + ' ödüllü güreşin' : 'ödüllü güreşin kalmadı, alıştırma'} var.</p><div class="guk">${GUO.map((o, i) => `<span>${ic(o[2])}<b>${o[1]}</b><small>${o[3]}</small></span>`).join('')}</div>
<h3>Bugünün gezginleri <small class="note">yapay zekâ</small></h3><div class="li gurl">${R.map((r, i) => `<div><img alt="" src="${Icon.pet(r.g)}"><span><b>${esc(r.pad)}</b><small>${esc(r.ad)}’in yoldaşı · ${r.zad}${d.y.includes(i) ? ' · bugün güreştiniz' : n ? ' · ' + r.tm + ' tamga' : ''}</small></span><button class="btn ${d.y.includes(i) || !n ? 'sec' : 'gold'}" data-a="gurbas" data-v="${i}">Güreş</button></div>`).join('').replace(/’in yoldaşı/g, ' ile')}</div>
<h3>Bu dünyadaki oyuncular</h3>${O.length ? `<div class="li gurl">${O.map(o => `<div><img alt="" src="${Icon.pet(o.p.pet)}"><span><b>${esc(o.name)}</b><small>${o.sv}. seviye${n ? ' · kazanırsan 10 tamga' : ''}</small></span><button class="btn ${c === o.net.id ? 'sec' : ''}" data-a="gurcag" data-v="${esc(o.net.id)}" ${c ? 'disabled' : ''}>${c === o.net.id ? 'Çağrıldı' : 'Çağır'}</button></div>`).join('')}</div>` : '<p>Aynı dünyada yoldaşı olan bir oyuncu gelince burada görünür.</p>'}<p class="note">Bugüne dek ${d.t} güreş kazandın. Seviye ve nadirlik az, seçimin çok etkiler.</p>`;
  },
  sahne() {
    const s = this.s, p = this.yav(); if (!s) { const o = Stage.pet(G.petG(p)); return [o, { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .4 }, p.ad, 'güreş']; }
    const root = new THREE.Group(), mk = (g, i) => { const h0 = new Beast(g, 1), k = clamp(.95 / (h0.h || 1), .4, 2); h0.dispose(); const b = new Beast(g, k), w = new THREE.Group(); w.add(b.root); w.rotation.y = i ? -PI / 2 : PI / 2; root.add(w); return { b, w, x: i ? 1.7 : -1.7, z: 0, y: 0, rz: 0 }; }, A = [mk(s.ben.g, 0), mk(s.o.g, 1)]; let la = 0;
    return [{ root, h: 1.5, b: A[0].b, flex: 0, dispose: () => A.forEach(a => a.b.dispose()), update: dt => {
      this.adim(dt); la += dt; const f = s.faz; A.forEach((a, i) => {
        const y = i ? 1 : -1; let tx = .92 * y, tz = 0, ry = 0, rz = 0; if (f === 'gir') { tx = lerp(1.7, .92, sstep(0, 1.6, s.t)) * y; tz = Math.sin(la * 2.2 + i * PI) * .25; } else if (f === 'sec') { const m = i ? (s.k === 'gez' ? s.ip : null) : s.h; if (m === 0) tx = (.92 + .14 + Math.abs(Math.sin(la * 5)) * .06) * y; else if (m === 1) tz = Math.sin(la * 3) * .3 * -y; else if (m === 2) ry = -.07; else tz = Math.sin(la * 1.6 + i * 2) * .07; }
        else if (f === 'vur') { const u = s.t, ben = i ? -s.kz : s.kz; if (u < .45) tx = lerp(.92, .4, sstep(0, .45, u)) * y; else if (ben > 0) tx = lerp(.34, .92, sstep(1.2, 2.1, u)) * y; else if (ben < 0) { tx = lerp(1.35, .92, sstep(1.3, 2.2, u)) * y; ry = u < 1.1 ? Math.sin((u - .45) * 5) * .16 : 0; rz = u < 1.4 ? .5 * Math.sin(clamp((u - .45) / .95, 0, 1) * PI) : 0; } else tx = lerp(.62, .92, sstep(1, 2, u)) * y; }
        else if (f === 'son') { if (i ? s.v === 1 : s.v === -2) { tx = 1.05 * y; rz = 1.35 * sstep(0, .5, s.t); } else tx = .8 * y; }
        const k = 1 - Math.exp(-dt * (f === 'vur' ? 13 : 6)); a.x += (tx - a.x) * k; a.z += (tz - a.z) * k; a.y += (ry - a.y) * k; a.rz += (rz - a.rz) * k; a.w.position.set(a.x, Math.max(0, a.y) + Math.sin(Math.min(1.5, a.rz)) * .16, a.z); a.w.scale.y = 1 + Math.min(0, a.y); a.b.root.rotation.z = a.rz; a.b.update(dt, { mv: f === 'gir' ? .3 : 0, fight: 1 });
      });
      if (f === 'vur' && !s.vr && s.t > .38) { s.vr = 1; const w = s.kz > 0 ? 0 : 1; Stage.fl = .5; Snd.fx(s.kz ? 'hit' : 'ui', 1); if (s.kz) { A[w].b.play('a1', .6); A[1 - w].b.play('hit', .5); A[1 - w].b.flash(1, '#ffd8b0'); } else A.forEach(a => a.b.play('hit', .35)); } if (f === 'son' && !s.dz && (s.v === 1 || s.v === -2)) { s.dz = 1; A[s.v === 1 ? 0 : 1].b.play('dance', 2.4); }
    } }, { h: 1.35, w: 3.5, c: '#e3b04b', yaw: 0, spin: 0, ly: .4 }, s.ben.ad + ' ile ' + s.o.pad, 'güreş'];
  }
};
{
  const Y = PAN.yoldas, b = Y.body, g = Y.stage; Y.tabs.push(['gures', 'Güreş']); SIC.yoldas.gures = 'claw';
  Y.body = function (U_) { return U_.tab === 'gures' ? Takvim.kart('gures') || Gur.sayfa() : b.call(this, U_); };
  Y.stage = function (U_) { return U_.tab === 'gures' && G.S.pets.length ? Gur.sahne() : g.call(this, U_); };
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'gs' || t === 'gk' || t === 'gh' || t === 'gx') { Takvim.acik('gures') && Gur.olay(q, t, a); return; } return e.call(this, q, t, a); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (Gur.s && (UI.cur !== 'yoldas' || UI.U_.tab !== 'gures')) Gur.birak(); return r; };
}
Object.assign(ACT, { gurbas(v) { Gur.basla(+v); }, gursec(v) { Gur.sec(+v); }, gurcik() { Gur.birak(); }, gurcag(v) { Gur.cagir(v); } });
UNV.push({ k: 'pehlivan', g: 'etkin', r: 1, ad: 'Pehlivan', s: '10 yoldaş güreşi kazan', n: 10, h: S => S.gur?.t || 0, o: { hp: 3 } }, { k: 'baspeh', g: 'etkin', r: 3, ad: 'Başpehlivan', s: '60 yoldaş güreşi kazan', n: 60, h: S => S.gur?.t || 0, o: { hp: 6, def: 5 } });
