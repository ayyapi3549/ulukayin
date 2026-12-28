'use strict';
/* ==================== DOKUZ GÖK KULESİ ==================== */
/* Dünyanın dışında, göğe asılı bir meydan. 45 kat, dokuz gök. Her kat bir kez ödül verir;
   geçilen her kat kalıcı güç bırakır (Gök Mührü). Kat bitince sıradaki kendiliğinden başlar. */
const GOKL = [[_t('dahw91n', 'Bulut Göğü'), '#bfe4ff', _t('srjerg1', 'Bulut Bekçisi')], [_t('h1tq919', 'Yel Göğü'), '#a8f0d8', _t('dd2rvlr', 'Yel Bekçisi')], [_t('swy8tmh', 'Turna Göğü'), '#ffd0a0', _t('q67vz3f', 'Turna Bekçisi')], [_t('dyqoefa', 'Şimşek Göğü'), '#ffe45a', _t('0vqt2bs', 'Şimşek Bekçisi')], [_t('ekk6ipy', 'Ayaz Göğü'), '#7ad0ff', _t('dfhxmko', 'Ayaz Bekçisi')], [_t('n20q38x', 'Ay Göğü'), '#c0b0ff', _t('bbp902e', 'Ay Dede’nin Kurdu')], [_t('gqfne0y', 'Güneş Göğü'), '#ffb03a', _t('ugizc3o', 'Gün Ana’nın Aslanı')], [_t('axdj6r2', 'Yıldız Göğü'), '#ff8ad0', _t('3d4xgou', 'Yedi Yıldızın Bekçisi')], [_t('ov7cs54', 'Ülgen’in Eşiği'), '#ffffff', _t('o2x3gi4', 'Eşiğin Bekçisi')]];
const KBEK = ['domuz', 'yelkusu', 'sigin', 'tasbebek', 'buzkurdu', 'kurt', 'ayi', 'karakon', 'evren'], KATM = .4, KAT = 45;
const Kule = {
  on: 0, n: 0, ML: [],
  get d() { const S = G.S; return S.kule && typeof S.kule === 'object' ? S.kule : (S.kule = { en: 0, g: '' }); },
  get en() { return clamp(this.d.en | 0, 0, KAT); },
  seviye: n => clamp(Math.round(1 + n * 1.32), 1, 60),
  /** bu kat için önerilen güç */
  oner(n) { return Math.round(Sg.seviye(this.seviye(n) * .72)); },
  /** Gök Mührü: geçilen her kat için yüzde */
  muhur() { const n = this.en; return n ? { atk: +(n * KATM).toFixed(1), hp: +(n * KATM).toFixed(1) } : null; },
  gunVar() { return this.en > 0 && this.d.g !== gunK(); },
  gunluk() { const n = this.en; return { au: 60 + n * 45 + G.S.lvl * 12, tm: 4 + Math.floor(n / 3), dz: 1 + Math.floor(n / 15) }; },
  gunAl() { if (!this.gunVar()) return; const o = this.gunluk(); this.d.g = gunK(); G.gold(o.au); Etk.ver(o.tm); G.S.dust += o.dz; UI.toast(_t('hfiwrf1', '+{0} düş tozu', o.dz), 'dust'); Snd.fx('rare'); G.save(1); },
  kur() {
    if (this.g) return; const K = KULE, g = this.g = new THREE.Group(), b = new GB(); b.add(cyl(1, .86, 48), { p: [0, -1, 0], s: [K.r + 1.6, 2, K.r + 1.6], c: '#fff4e0', c2: '#fff4e0', ao: .3, tx: [LAY.parke, 0, .22] }); b.add(cone(28), { p: [0, -12, 0], r: [PI, 0, 0], s: [K.r * .82, 20, K.r * .82], c: '#d8ccc0', c2: '#fff0e0', ao: .5, tx: [LAY.kaya, 0, .12] });
    b.add(torus(.045, 90), { p: [0, .06, 0], r: [PI / 2, 0, 0], s: K.r + .3, c: '#e3b04b', e: .25 }); for (const r of [6, 13]) b.add(torus(.012, 72), { p: [0, .02, 0], r: [PI / 2, 0, 0], s: r, c: '#e3b04b', e: .3 });
    b.add(cyl(1, 1, 40), { p: [0, .02, 0], s: [1.7, .05, 1.7], c: '#e3b04b', e: .3 }); b.add(cyl(1, 1, 40), { p: [0, .035, 0], s: [1.35, .05, 1.35], c: '#1c8f88' }); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, u = i % 2 ? 2.7 : 4; b.add(octa(), { p: [Math.sin(a) * (1.5 + u / 2), .02, Math.cos(a) * (1.5 + u / 2)], r: [0, a, 0], s: [i % 2 ? .2 : .34, .035, u / 2], c: i % 2 ? '#a8323a' : '#e3b04b', e: .25 }); } for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.add(cyl(1, 1, 24), { p: [Math.sin(a) * 9.5, .02, Math.cos(a) * 9.5], s: [.85, .04, .85], c: GOKL[i][1], e: .35 }); }
    this.gs = new THREE.Group(); this.as = new THREE.Group(); g.add(this.gs, this.as); this.as.visible = false;
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = Math.sin(a) * (K.r + .3), z = Math.cos(a) * (K.r + .3); Yapi.al(this.gs, 'kule_sutun', 7.6, { p: [x, -.05, z], a, isi: .5 }); b.add(octa(), { p: [x, 8.3, z], s: [.32, .55, .32], c: GOKL[i][1], e: 1.4 }); }
    /* göğün kapısı kuzeyde; aşağıda ve yukarıda öteki katlar asılı */ Yapi.al(this.gs, 'kule_kapi', 11, { p: [0, -.05, -(K.r + 1.4)], isi: .7 }); [[-46, -9, -34, 13], [52, 8, -48, 11], [-58, 20, 26, 9], [40, 30, 52, 8]].forEach(([x, y, z, s]) => Yapi.al(this.gs, 'kule_kat', s, { p: [x, y, z], a: x, isi: .5, gol: 0 }));
    /* arena: dört tribün, iki kapı, kalkanlı kuleler */ for (const q of [-1, 1]) { for (const u of [-.62, .62]) Yapi.al(this.as, 'arena_tribun', 9.5, { p: [q * Math.cos(u) * (K.r + 4), -.6, Math.sin(u) * (K.r + 4)], a: -q * PI / 2 + q * u }); Yapi.al(this.as, 'arena_kapi', 8.4, { p: [0, -.1, q * (K.r + 1.6)], a: q > 0 ? PI : 0, isi: .5 }); for (const u of [-1, 1]) Yapi.al(this.as, 'arena_sutun', 7.4, { p: [q * 11, -.05, u * (K.r - 1.4)], a: u > 0 ? PI : 0, isi: .9 }); }
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 9 + (i % 7) * 2.6; b.add(rockGeo(120 + i % 5, 2), { p: [Math.cos(a) * r, -4 - (i % 5) * 2.6 - r * .1, Math.sin(a) * r], s: [1.6 + i % 3, 2.4 + i % 4, 1.6 + i % 2], c: '#e8dccc', tx: [LAY.kaya, 0, .2] }); }
    const m = new THREE.Mesh(b.build(), World.pm); m.receiveShadow = true; m.castShadow = false; g.add(m); this.hm = EM.isik('#bfe4ff', 1.8).clone(); this.ha = [K.r + 5, K.r + 9].map((r, i) => { const h = new THREE.Mesh(new THREE.TorusGeometry(r, .07, 6, 90), this.hm); h.position.y = 5 + i * 5; g.add(h); return h; });
    const bg = new THREE.PlaneGeometry(1, 1), bm = this.bm = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: .34, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 8 + (i % 6) * 5, x = 64 + Math.cos(a) * r, y = 70 + Math.sin(a) * r * .5, R = 18 + i % 9, w = q.createRadialGradient(x, y, 0, x, y, R); w.addColorStop(0, 'rgba(255,255,255,.28)'); w.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = w; q.fillRect(0, 0, 128, 128); } const t = new THREE.CanvasTexture(c); return t; })() });
    this.bu = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + (i % 3) * .1, r = K.r + 14 + (i * 7) % 34, s = new THREE.Mesh(bg, bm); s.position.set(Math.cos(a) * r, -10 - (i % 5) * 5, Math.sin(a) * r); s.scale.set(34 + i % 4 * 8, 17 + i % 3 * 4, 1); g.add(s); this.bu.push(s); }
    g.position.set(K.x, K.y, K.z);
  },
  gir() {
    const p = G.pl; if (this.on || Zindan.on || !p.alive) return; if (!Isin.gec(() => this.gir())) return; if (this.en >= KAT) { UI.toast(_t('symsrzv', 'Dokuz göğün hepsini geçtin. Günlük payını almayı unutma')); return; } Etk.birak(); Balik.bitir(); UI.close(); UI.auto(0); G.way = null; this.kur(); const P = p.pos; this.ev = { x: P.x, z: P.z }; if (Math.hypot(P.x, P.z) > W.R - 10) this.ev = { x: 6, z: 58 }; this.on = 1; this.olu = 0; Rn.black_ = 1; Snd.fx('quest'); Fx.pillar(P, 1.8, 18, '#ffffff', 1);
    setTimeout(() => { if (!this.on) return; KULE.on = 1; this.gs.visible = true; this.as.visible = false; G.scene.add(this.g); if (p.ride) p.setRide(0); p.setWolf(0); this.koy(); Rn.black_ = 0; Etk.kut(1); this.kat(this.en + 1, 2.2); }, 420);
  },
  koy() { const p = G.pl; p.pos.set(KULE.x, KULE.y, KULE.z + 9); p.vel.set(0, 0, 0); p.vy = 0; p.gr = 1; p.air = 0; p.ry = PI; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.cam.yaw = PI; },
  kat(n, b) { this.n = n; this.bek = b; this.hz = 1; const g = GOKL[Math.floor((n - 1) / 5)]; this.hm.color.set(g[1]).multiplyScalar(1.8); if ((n - 1) % 5 === 0) UI.banner(_t('2lh401s', '{0}. gök: {1}', Math.floor((n - 1) / 5) + 1, g[0]), _t('6tt1m0o', '{0}. kattan {1}. kata', n, n + 4)); },
  doldur() {
    const n = this.n, r = mulberry(n * 77), lv = this.seviye(n), bos = n % 5 === 0, gi = Math.floor((n - 1) / 5), hav = [].concat(...MOBS_BY.slice(1, 2 + Math.min(4, Math.floor(gi * .6)))), m = bos ? 2 : 3 + Math.min(4, Math.floor(n / 8)); this.sure = this.T = bos ? 120 : 75;
    for (let i = 0; i < m; i++) { const a = PI + (i - (m - 1) / 2) * .62, R = 14 + r() * 4; this.dog({ k: hav[Math.floor(r() * hav.length)], lv, x: KULE.x + Math.sin(a) * R, z: KULE.z + Math.cos(a) * R, hostile: 1 }); } if (bos) this.dog({ k: KBEK[gi], lv, sc: 1.8 + gi * .09, el: 'kule', ad: GOKL[gi][2], x: KULE.x, z: KULE.z - 12, hostile: 1 }); this.hz = 0; this.nl = this.ML.length; Snd.fx('roar', bos ? .8 : .3); if (bos) UI.banner(GOKL[gi][2], _t('fhq30vm', '{0}. katın sahibi', n), 'boss');
  },
  dog(o) { const m = G.spawn(o); m.foe = G.pl; m.kule = 1; m.max = m.hp = Math.round(m.max * (1 + this.n * .06)); m.atk *= 1 + this.n * .05; this.ML.push(m); Fx.pillar(m.pos, 1, 7, GOKL[Math.floor((this.n - 1) / 5)][1], .8); },
  adim(dt) {
    if (!this.on || this.cikiyor || !KULE.on) return; const p = G.pl, P = p.pos, K = KULE; this.ha.forEach((h, i) => { h.rotation.set(PI / 2 + Math.sin(G.now * .3 + i * 2) * .12, Math.cos(G.now * .24 + i) * .12, 0); }); for (const s of this.bu) s.quaternion.copy(Rn.cam.quaternion);
    if (!p.alive) { if (!this.olu) { this.olu = 1; Etk.yaz(_t('fsrtlo1', '{0}. kat', this.n), _t('kheav9b', 'Yıkıldın. Kalkınca aşağıda olacaksın'), 0); } return; } if (this.olu) { this.in_(this.en ? _t('5o0ecvg', 'Kuledeki yerin duruyor: {0}. kat', this.en + 1) : _t('5km44e4', 'Kule seni bekliyor')); return; }
    const d = dist2(P.x, P.z, K.x, K.z); if (d > K.r + 40) { this.in_('', 1); return; } if (d > K.r - .6) { const q = (K.r - .6) / d; P.x = K.x + (P.x - K.x) * q; P.z = K.z + (P.z - K.z) * q; } G.combat = this.hz ? 0 : Math.max(G.combat, .5);
    for (let i = this.ML.length - 1; i >= 0; i--) { const m = this.ML[i]; if (!m.alive || !G.mobs.includes(m)) { this.ML.splice(i, 1); continue; } const q = dist2(m.pos.x, m.pos.z, K.x, K.z); if (q > K.r - 1) { m.pos.x = K.x + (m.pos.x - K.x) * (K.r - 1) / q; m.pos.z = K.z + (m.pos.z - K.z) * (K.r - 1) / q; } if (m.st === 'idle' || m.st === 'back') { m.st = 'chase'; m.foe = p; } }
    if (this.hz) { this.bek -= dt; Etk.yaz(_t('fsrtlo1', '{0}. kat', this.n), _t('82b9mts', 'Önerilen SG {0} · {1}', Sg.kisa(this.oner(this.n)), Math.ceil(Math.max(0, this.bek))), clamp(this.bek / 4, 0, 1)); if (this.bek <= 0) this.doldur(); return; }
    this.sure -= dt; if (!this.ML.length) { this.gec(); return; } if (this.sure <= 0) { this.in_(_t('33ubfr5', 'Süre doldu. {0}. kat seni bekliyor', this.n)); Snd.fx('die', .6); return; } Etk.yaz(_t('fsrtlo1', '{0}. kat', this.n), _t('33y0u5s', '{0} düşman · {1}', this.ML.length, esur(this.sure)), this.sure / this.T);
  },
  gec() {
    const n = this.n, D = this.d, bos = n % 5 === 0, p = G.pl; Fx.pillar(p.pos, 3, 22, GOKL[Math.floor((n - 1) / 5)][1], 1.4); Snd.fx('win'); p.hp = Math.min(p.max, p.hp + p.max * .35); p.mp = p.mpm;
    if (n >= KAT && !Dukkan.var_('silah', 'dokuz')) { Dukkan.ver('silah', 'dokuz', 1); setTimeout(() => UI.toast(_t('b2fci72', 'Dokuz Gök silah kostümü senin oldu'), 'good'), 2600); }
    if (n > this.en) { D.en = n; G.gold(40 + n * 30); const sl = Math.min(this.seviye(n), G.S.lvl + 2); G.addXp(dkXp(sl, bos ? 4 : 1.5)); Etk.ver(bos ? 15 : 4); G.S.dust += bos ? 3 : 1; if (bos) G.drop(n % 15 === 0 ? [0, 0, 62, 34, 4] : [0, 38, 51, 10.4, .6], sl, p.pos); G.recalc(); } G.save(1);
    if (n >= KAT) { UI.banner(_t('7x3yof0', 'Dokuz göğü geçtin'), _t('hhijire', 'Ülgen kapıyı açtı. Gök Mührü tamamlandı')); this.in_('', 0, 3200); return; } UI.banner(_t('s10ca9k', '{0}. kat geçildi', n), _t('xnextgz', 'Gök Mührü: saldırı ve can +%{0}', fmtOn(n * KATM))); this.kat(n + 1, 4.5);
  },
  hedef() { let b = null, bd = 1e9; for (const m of this.ML) if (m.alive) { const d = m.pos.distanceTo(G.pl.pos); if (d < bd) { bd = d; b = m; } } return b; },
  in_(m, kal, gec) {
    // Gecikmeli dönüş bitene dek ortak meydanı başka dövüşe açma.
    if (!this.on || this.cikiyor) return;
    this.cikiyor = 1;
    const bit = () => { this.on = this.cikiyor = KULE.on = 0; this.g?.removeFromParent(); const p = G.pl; if (!kal && p.alive) { p.pos.set(this.ev.x, walkH(this.ev.x, this.ev.z), this.ev.z); p.vel.set(0, 0, 0); p.vy = 0; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; } Rn.black_ = 0; }; for (const x of this.ML) if (x.alive) x.die(0, 1); this.ML = []; Etk.kut(0); G.combat = 0; UI.auto(0); const son = () => { if (m) UI.toast(m); if (kal) { bit(); return; } Rn.black_ = 1; setTimeout(bit, 420); }; gec ? setTimeout(son, gec) : son();
  },
  sayfa() {
    const n = this.en, q = Math.min(KAT, n + 1), sv = this.seviye(q), o = this.oner(q), g = this.gunluk(), sg = G.power(), gi = Math.floor((q - 1) / 5);
    return `<div class="det etk" style="--c:${GOKL[gi][1]}"><h4>${n >= KAT ? _t('xdb7cei', 'Dokuz göğün hepsi geçildi') : _t('dbfgjjp', '{0}. kat · {1}', q, GOKL[gi][0])}</h4><p>${_t('f01ralc', 'Göğe asılı meydanda her katı geçince kalıcı olarak güçlenirsin. Beş katta bir bekçi çıkar.')}</p>${n < KAT ? `<p class="note">${_t('q3mkqbm', 'Önerilen SG <b {0}>{1}</b> · seninki {2}', ` class="${sg >= o ? 'up' : 'dn'}"`, Sg.yaz(o), Sg.yaz(sg))}</p><div class="row"><button class="btn gold" data-a="kulegir">${_t('9akdlm9', 'Kuleye çık')}</button></div>` : ''}</div>
<h3>${_t('5xj2w4u', 'Gök Mührü')}</h3><div class="st"><div>${_t('73owtj3', 'Geçilen kat <b>{0} / {1}</b>', n, KAT)}</div><div>${_t('9qwbwba', 'Kalıcı saldırı <b {0}>+%{1}</b>', ` class="up"`, fmtOn(n * KATM))}</div><div>${_t('xi12w1e', 'Kalıcı can <b {0}>+%{1}</b>', ` class="up"`, fmtOn(n * KATM))}</div></div>
<div class="goks dokuz">${GOKL.map((x, i) => { const k = clamp(n - i * 5, 0, 5); return `<div style="--c:${x[1]};--k:${k / 5}" class="${k === 5 ? 'var' : ''}"><i></i><span>${x[0]}</span><small>${k} / 5</small></div>`; }).join('')}</div>
<h3>${_t('ewh6x43', 'Günlük kule payı')}</h3><p class="note">${_t('hq2itdf', 'Çıktığın en yüksek kata göre her gün bir kez.')}</p><div class="row"><button class="btn ${this.gunVar() ? 'gold' : 'sec'}" data-a="kulegun" ${this.gunVar() ? '' : 'disabled'}>${n ? this.gunVar() ? _t('amjvqq0', 'Payını al') : _t('oj4s3s7', 'Yarın yine gel') : _t('6qcnlxj', 'Önce bir kat geç')}</button>${n ? `<span class="cost">${_t('on6wzn9', '{0} altın · {1} tamga · {2} düş tozu', fmt(g.au), g.tm, g.dz)}</span>` : ''}</div>`;
  }
};
const fmtOn = v => (+v.toFixed(1)).toLocaleString(YER);
Object.assign(ACT, { kulegir() { Kule.gir(); }, kulegun() { Kule.gunAl(); UI.redraw(); } });
