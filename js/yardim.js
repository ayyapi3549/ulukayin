'use strict';
/* ==================== YARDIMCILAR ==================== */
/* Omzunun yanında kanat çırpan küçük periler. Bir kez alınır, hep senin kalır. Aynı anda ikisi, VIP 5'te üçü yanında durur.
   Her birinin üstüne eklenen bir özelliği ve kendi başına yaptığı bir işi vardır.
   İlk altısı Gök Akçe ile, son dördü yalnız VIP basamağı açılınca yine Gök Akçe ile alınır. Kayıttaki yeri S.yr. */
/** l: gövde ve giysi, w: kanat */
const YRD = [
  { k: 'altin', l: { cls: 'alp', body: 1, cos: 'gok' }, w: 'gunes', ad: _t('k270rrb', 'Altın Peri'), un: _t('gjkprpz', 'Altının kokusunu alır'), f: 380, c: '#ffc64a', o: { au: 12 }, is: [_t('jhzammo', 'Ayıklama'), _t('ud6hm2e', 'Çantandaki işe yaramaz sıradan eşyaları altına çevirir. Kapatabilirsin.')] },
  { k: 'sifa', l: { cls: 'kam', body: 1 }, w: 'zumrut', ad: _t('41f65jz', 'Şifa Perisi'), un: _t('vbpv797', 'Kelebek kanatlı, yaraya iyi gelir'), f: 460, c: '#8ff0b0', o: { ch: 60, hp: 4 }, is: [_t('64apfdx', 'Şifalı Nefes'), _t('pu5v3cf', 'Canın %40’ın altına inince iksirini içirir. 30 saniyede bir canının %15’ini kendisi yeniler.')] },
  { k: 'bilge', l: { cls: 'kam', body: 1, cos: 'yagmur' }, w: 'gokk', ad: _t('p7i76sw', 'Bilge Peri'), un: _t('0dd8smu', 'Hiçbir ödülü unutmaz'), f: 420, c: '#8fd0ff', o: { xp: 10 }, is: [_t('39hvlor', 'Derleyici'), _t('0hyjjgh', 'Biten günlük ve haftalık işlerin ödülünü senin yerine toplar.')] },
  { k: 'avci', l: { cls: 'yayci', body: 1 }, w: 'turna', ad: _t('vpap0lo', 'Avcı Peri'), un: _t('p48gp87', 'Hedefini kaçırmaz'), f: 520, c: '#6cf5e4', o: { crit: 2, atk: 3 }, is: [_t('n53na68', 'Pusu'), _t('jl19xct', 'Savaşta 8 saniyede bir hedefine saldırının %140’ı kadar vurur.')] },
  { k: 'ors', l: { cls: 'alp', body: 0, cos: 'kizil' }, w: 'erlikk', ad: _t('kjicsbo', 'Kor Cini'), un: _t('as6084a', 'Demirin dilinden anlar'), f: 560, c: '#ff8a5a', o: { def: 4 }, is: [_t('ej4durs', 'Usta Eli'), _t('t9y64e0', 'Örste tutma şansı 5 puan artar, güçlendirme %15 ucuzlar.')] },
  { k: 'bekci', l: { cls: 'alp', body: 0, cos: 'altay' }, w: 'gunes', ad: _t('h172zit', 'Ak Muhafız'), un: _t('awd7wve', 'Seni ışığına alır'), f: 600, c: '#fff0c0', o: { hp: 6, def: 6 }, is: [_t('ethp0kg', 'Işık Kalkanı'), _t('tdiuig0', 'Canın yarının altına inince 5 saniyelik kalkan açar. Dakikada bir çalışır.')] },
  { k: 'yel', l: { cls: 'yayci', body: 1, cos: 'ayhan' }, w: 'turna', ad: _t('jfhq1wn', 'Yel Perisi'), un: _t('mvjn3gn', 'Yolu herkesten önce bulur'), f: 650, vip: 2, c: '#9ac8ff', o: { spd: 5, bn: 10 }, is: [_t('ql22jv7', 'İz Sürücü'), _t('gssgji3', 'Her gün bir zindan sandığı ve bir Er Meydanı hakkı daha verir.')] },
  { k: 'gece', l: { cls: 'kam', body: 1, cos: 'gece' }, w: 'karask', ad: _t('00imyiw', 'Gece Meleği'), un: _t('gq5c8fc', 'Düşeni kaldırır'), f: 900, vip: 4, c: '#a08bff', o: { hp: 8, ch: 80 }, is: [_t('p1h2991', 'İkinci Can'), _t('cu0swya', 'Açık dünyada düşersen seni olduğun yerde, canının %60’ıyla kaldırır. Günde üç kez.')] },
  { k: 'ejder', l: { cls: 'alp', body: 0, cos: 'ejder' }, w: 'kork', ad: _t('gvbedob', 'Ejder Perisi'), un: _t('6v5vpe5', 'Nefesi alev alev'), f: 1300, vip: 6, c: '#ff9a3a', o: { atk: 7, kh: 15 }, is: [_t('wdx7tnj', 'Alev Nefesi'), _t('l9cmfmt', 'Savaşta 10 saniyede bir hedefini ve çevresini saldırının %160’ı kadar yakar.')] },
  { k: 'elci', l: { cls: 'alp', body: 0, cos: 'buz' }, w: 'gokk', ad: _t('wrvqe9o', 'Gök Elçisi'), un: _t('akq55y9', 'Göğün en üst katından'), f: 1800, vip: 8, c: '#c8f0ff', o: { atk: 8, hp: 8, xp: 12, au: 12, bk: 6 }, is: [_t('j3q3l1r', 'Gök Yargısı'), _t('86u4tcf', 'Savaşta 15 saniyede bir hedefine gökten iner, saldırının %300’ü kadar vurur.')] }
];
const yarL = q => Object.assign({ dye: 0, skin: 0, hair: 0, tier: 4 }, q.l), yarW = q => q.w === 'gunes' ? BKAN : susOf('kanat', q.w).c;

/** hep havada: ayaklar sallanmaz, kanatlar çırpar */
const YRH = { mv: 0, fly: 1, air: 1, ik: 0 };
const Yar = {
  L: [], T: {}, el: 0,
  get d() { const S = G.S; let d = S.yr; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = S.yr = {}; d.a = (Array.isArray(d.a) ? d.a : []).filter(k => YRD.some(q => q.k === k)); d.t = (Array.isArray(d.t) ? d.t : []).filter(k => d.a.includes(k)); d.n = num(d.n, 0, 9, 0); d.er = d.er === 0 ? 0 : 1; Object.defineProperty(d, '_ok', { value: 1 }); return d; },
  bul: k => YRD.find(q => q.k === k),
  yer: () => Dukkan.vip >= 5 ? 3 : 2,
  /** yanında olanlar */
  ust() { return this.d.t.slice(0, this.yer()); },
  var_(k) { return !!G.S && this.ust().includes(k); },
  kilit: q => q.vip && Dukkan.vip < q.vip ? q.vip : 0,
  al(k) {
    const q = this.bul(k), d = this.d; if (!q || d.a.includes(k)) return 0; if (this.kilit(q)) { UI.toast(_t('q8av0s6', '{0} VIP {1} olunca alınır', q.ad, q.vip), 'warn'); return 0; } if (!Dukkan.harca(q.f)) return 0;
    return this.ver(k);
  },
  /** hediye ya da satın alma: listeye girer, yer varsa hemen yanına gelir */
  ver(k) { const q = this.bul(k), d = this.d; if (!q) return ''; if (!d.a.includes(k)) d.a.push(k); if (d.t.length < this.yer() && !d.t.includes(k)) d.t.push(k); Snd.fx('rare'); UI.toast(_t('x9pe6be', '{0} artık seninle', q.ad), 'good'); if (G.pl) { G.recalc(); this.kur(); } G.save(1); UI.dirty = 1; return q.ad; },
  tak(k) { const d = this.d, i = d.t.indexOf(k); if (!d.a.includes(k)) return; d.t.length = Math.min(d.t.length, this.yer()); if (i >= 0) d.t.splice(i, 1); else { if (d.t.length >= this.yer()) { const c = d.t.shift(); UI.toast(_t('xsyoi6k', '{0} dinlenmeye çekildi', this.bul(c).ad)); } d.t.push(k); } G.recalc(); this.kur(); Snd.fx('ui'); G.save(1); },

  /* ---------- özellikler ---------- */
  kaynak() { return this.ust().map(k => { const q = this.bul(k); return [q.ad, q.o, 'yar']; }); },
  ors: () => Yar.var_('ors') ? .05 : 0, ucuz: () => Yar.var_('ors') ? .85 : 1, hak: () => Yar.var_('yel') ? 1 : 0,

  /* ---------- görünüş ---------- */
  isikT() {
    return this._t ||= canvasTex(256, 256, g => {
      g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); const r = g.createRadialGradient(128, 128, 0, 128, 128, 126); r.addColorStop(0, 'rgba(255,255,255,.5)'); r.addColorStop(.45, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256);
      const q = mulberry(41); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + q() * .2, R = 84 + q() * 30, x = 128 + Math.cos(a) * R, y = 128 + Math.sin(a) * R, k = 2 + q() * 5, w = g.createRadialGradient(x, y, 0, x, y, k * 1.6); w.addColorStop(0, 'rgba(255,255,255,.95)'); w.addColorStop(.35, 'rgba(255,255,255,.4)'); w.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = w; g.fillRect(x - 12, y - 12, 24, 24); }
      for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(128, 128, 98, k * TAU / 3, k * TAU / 3 + 1.25); g.lineWidth = 2.2; g.strokeStyle = 'rgba(255,255,255,.42)'; g.stroke(); }
    });
  },
  /** iri başlı küçük gövde, sırtında kendi kanadı; hep havada süzülür */
  yap(k, s, l = 0) {
    const q = this.bul(k), b = new Human({ ...yarL(q), sade: l ? 1 : 0 }, s), h = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.isikT(), color: q.c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 }));
    b.peri = 1; const f = b.fit; b.fit = function (t) { f.call(this, t); this.B.head.scale.setScalar(1.55); this.B.neck?.scale.setScalar(.92); this.mesh.castShadow = false; }; if (b.mesh) { b.B.head.scale.setScalar(1.55); b.mesh.castShadow = false; } b.wings(yarW(q)); b.setLod(l); return { k, q, b, h, H: 2.2 * s, pos: V3(), ry: 0, t: rnd() * 9, at: 0 };
  },
  sok(o) { o.b.dispose(); o.h.material.dispose(); o.h.removeFromParent(); },
  kur() { for (const o of this.L) this.sok(o); this.L = []; if (!G.pl || !G.S) return; const p = G.pl; this.ust().forEach((k, i) => { const o = this.yap(k, .27, 2); o.i = i; G.scene.add(o.b.root); G.scene.add(o.h); o.pos.copy(p.pos); o.pos.y += 1.8; this.L.push(o); }); },

  /* ---------- her kare ---------- */
  ciz(dt) {
    const p = G.pl, giz = p.hide || !p.alive || (Foto.on && Foto.py), s = Math.sin(p.ry), c = Math.cos(p.ry), yk = p.ride ? 2.7 : 1.62;
    for (const o of this.L) {
      const y = [-1, 1, 0][o.i], g = o.b.root; if (!o.hz && o.b.wn?.[1]?.mesh) { o.hz = 1; o.b.root.traverse(m => { m.castShadow = false; }); } g.visible = o.h.visible = !giz && !!o.hz; if (giz) continue; o.t += dt; let ar = y ? .12 : -.35, tx = p.pos.x + c * y * .82 + s * ar, tz = p.pos.z - s * y * .82 + c * ar, ty = p.pos.y + (p.yo || 0) + yk + (y ? 0 : .72) + Math.sin(o.t * 1.7 + o.i * 2) * .08;
      if (o.at > 0 && o.hd?.alive) { o.at -= dt; tx = o.hd.pos.x; tz = o.hd.pos.z; ty = o.hd.pos.y + Math.min(o.hd.h * .7, 3); }
      const d = o.pos.distanceTo(p.pos); if (d > 26) o.pos.set(tx, ty, tz); else { const k = 1 - Math.exp(-dt * (o.at > 0 ? 9 : p.fly || p.ride ? 11 : 5.5)); o.pos.x += (tx - o.pos.x) * k; o.pos.y += (ty - o.pos.y) * k; o.pos.z += (tz - o.pos.z) * k; }
      o.ry = angDamp(o.ry, o.at > 0 && o.hd ? Math.atan2(o.hd.pos.x - p.pos.x, o.hd.pos.z - p.pos.z) : p.ry, 7, dt); g.position.copy(o.pos); g.rotation.y = o.ry; o.dt = (o.dt || 0) + dt; if ((o.n = (o.n || o.i) + 1) & 1) { o.b.update(o.dt, YRH); o.dt = 0; } o.h.position.set(o.pos.x, o.pos.y + o.H * .62, o.pos.z); o.h.scale.setScalar(o.H * (1.9 + Math.sin(o.t * 2.3) * .18)); o.h.material.rotation = o.t * .5; o.h.material.opacity = o.at > 0 ? 1 : .78;
    }
  },
  git(k, f) { const o = this.L.find(q => q.k === k); if (o) { o.at = .5; o.hd = f; if (!o.b.act) o.b.play('cast', .7); } },
  hazir(k, sn) { if (!this.var_(k) || G.now < (this.T[k] || 0)) return 0; this.T[k] = G.now + sn; return 1; },
  adim(dt) {
    const p = G.pl; if (!p || !G.S) return; if (!this.L.length && this.ust().length && !this.kr) { this.kr = 1; this.kur(); } this.ciz(dt); if (Foto.on) return;
    if (!p.alive) { this.kaldir(dt); return; } this.dt_ = 0; const f = p.target?.alive ? p.target : null, can = p.hp / p.max, sv = G.combat > 0 && f && dist2(p.pos.x, p.pos.z, f.pos.x, f.pos.z) < 26;
    if (can < .4 && p.potT <= 0 && G.S.pot > 0 && this.var_('sifa')) p.potion(); if (can < .7 && this.hazir('sifa', 30)) { const h = p.max * .15; p.hp = Math.min(p.max, p.hp + h); Fx.float(V3(p.pos.x, p.pos.y + 2, p.pos.z), '+' + Sg.sy(h), '#8fffa0', 1); Fx.burst(p.pos, 18, '#8ff0b0', { v: 2, g: -3, y: .4, s: .4 }); }
    if (can < .5 && G.combat > 0 && this.hazir('bekci', 60)) { p.shT = Math.max(p.shT || 0, 5); p.shield(1); Fx.ring(p.pos, 4, '#c8d07a', .7); }
    if (sv) {
      if (this.hazir('avci', 8)) { this.git('avci', f); this.sonra(f, 260, () => G.dmgTo(f, 1.4, { pet: 1 })); }
      if (this.hazir('ejder', 10)) { this.git('ejder', f); this.sonra(f, 260, () => { G.aoe(f.pos.x, f.pos.z, 3.6, 1.6, { pet: 1 }); Fx.burst(f.pos, 34, '#ff9a3a', { v: 5, y: .8, s: .6 }); Fx.ring(f.pos, 3.6, '#ffb03a', .5); }); }
      if (this.hazir('elci', 15)) { this.git('elci', f); this.sonra(f, 340, () => { G.dmgTo(f, 3, { pet: 1 }); Fx.pillar(f.pos, 1.3, 12, '#fff0b8', .8); Fx.ring(f.pos, 3, '#fff0b8', .6); }); }
    }
    if ((this.el += dt) < 6) return; this.el = 0; if (this.var_('bilge')) this.derle(); if (this.var_('altin') && this.d.er && !UI.cur) this.ayikla();
  },
  sonra(f, ms, is) { setTimeout(() => { if (f.alive && G.pl?.alive) is(); }, ms); },
  /** biten günlük ve haftalık işler */
  derle() { const D = Dukkan, g = D.gun, h = D.hft; let n = 0; if (UI.cur) return; g.p.forEach((p, i) => { if (p >= g.n[i] && !g.a[i]) { D.gunAl(i); n++; } }); if (D.gunSon(g)) { D.gunAl('son'); n++; } h.p.forEach((p, i) => { if (p >= h.n[i] && !h.a[i]) { n += D.hftAl(i); } }); if (n) UI.toast(_t('izl15rv', 'Bilge Peri {0} ödülü topladı', n), 'good'); },
  /** yalnız sıradan eşya; üçü bir araya gelmiş olan birleştirmeye kalsın */
  ayikla() { const S = G.S, M = {}; for (const i of S.items) if (!i.ra) M[i.s] = (M[i.s] || 0) + 1; const L = S.items.filter(i => !i.ra && !i.ul && !i.tk && !i.g && !i.up && !G.daha(i) && M[i.s] % 3 !== 0 && M[i.s]--).slice(0, 6); if (!L.length || S.items.length < 6) return; const r = G.melt(L); UI.toast(_t('qksf9qn', 'Altın Peri {0} sıradan eşyayı ayıkladı: +{1} altın', L.length, fmt(r.au)), 'dust'); },
  /** açık dünyada düşünce kaldırır */
  kaldir(dt) {
    const p = G.pl, d = this.d; if (!this.var_('gece') || Kule.on || Zindan.on || Arena.on) return; if (d.g !== gunK()) { d.g = gunK(); d.n = 0; } if (d.n >= 3) return; this.dt_ = (this.dt_ || 0) + dt; if (this.dt_ < 1.6) return; this.dt_ = 0; d.n++;
    const x = p.pos.x, y = p.pos.y, z = p.pos.z; G.revive(); p.pos.set(x, y, z); p.hp = p.max * .6; Fx.pillar(p.pos, 1.8, 12, '#a08bff', 1.2); UI.toast(_t('gsgicki', 'Gece Meleği seni kaldırdı. Bugün {0} kez daha yapabilir', 3 - d.n), 'good'); G.save(1);
  }
};
{
  const kay = Guc.kaynak; Guc.kaynak = function (dn) { const L = kay.call(this, dn); if (G.S) for (const q of Yar.kaynak()) L.push(q); return L; };
  const st = G.step; G.step = function (dt, ...a) { const r = st.call(this, dt, ...a); if (this.pl && this.S) Yar.adim(dt); return r; };
  const vr = Dukkan.ver; Dukkan.ver = function (t, v, s) { return t === 'yar' ? Yar.ver(v) : vr.call(this, t, v, s); };
}

/* ---------- sayfa ---------- */
Icon.yar = function (k) {
  const z = rsm('y_' + k); if (z) return z; const q = Yar.bul(k), l = yarL(q); return this.need('yr' + k, [insM(l), 'kn_' + kanatM(yarW(q))], () => { const o = Yar.yap(k, 1), b = o.b, g = new THREE.Group(); for (let i = 0; i < 12; i++) b.update(.08, YRH); g.add(b.root); return { o: g, bb: new THREE.Box3(V3(-1.15, .55, -.4), V3(1.15, 2.85, .4)), k: .92, dx: .35, dy: .06, done: () => Yar.sok(o) }; });
};
const YarS = {
  sec(U_) { const k = U_.st.yk; return Yar.bul(k) || Yar.bul(Yar.ust()[0]) || YRD[0]; },
  body(U_) {
    const d = Yar.d, x = this.sec(U_), v = Dukkan.vip, U = Yar.ust(), var_ = d.a.includes(x.k), us = U.includes(x.k), kl = Yar.kilit(x), g = us ? 0 : Rehber.ek(x.o);
    const dug = var_ ? `<button class="btn ${us ? 'sec' : 'gold'}" data-a="yrtak" data-v="${x.k}">${us ? _t('ljgzqrk', 'Dinlendir') : _t('jqypw7a', 'Yanına al')}</button>` : kl ? `<button class="btn sec" data-a="yrvip">${_t('cdgfk0c', 'VIP {0} olunca açılır', kl)}</button>` : `<button class="btn gold" data-a="yral" data-v="${x.k}">${_t('wl5qyvs', 'Al {0}', akce(x.f))}</button>`;
    const sat = q => { const s = d.a.includes(q.k), u = U.includes(q.k), kk = Yar.kilit(q); return `<div class="${q === x ? 'sel' : ''} ${u ? 'on' : ''} ${s ? '' : 'yok'}" style="--rc:${q.c}"><button class="gpb" data-a="yrsec" data-v="${q.k}" aria-pressed="${q === x}"><img alt="" src="${Icon.yar(q.k)}"><span><b>${q.ad}</b><small>${Guc.kisa(q.o, 3)}</small></span><span class="gps yrs">${u ? _t('nt1309g', '<b>Yanında</b>') : s ? _t('h42ux97', '<b>Senin</b>') : kk ? _t('w3emmpa', '<b {0}>VIP {1}</b>', ` class="vk"`, kk) : akce(q.f)}</span></button></div>`; };
    return `<p class="note">${_t('0fu1ku0', 'Bir kez alırsın, hep senin kalır. Aynı anda <b>{0}</b> yardımcı yanında durur{1}. Yanında: {2} / {3}', Yar.yer(), v < 5 ? _t('96ftcoi', ', VIP 5’te 3 olur') : '', U.length, Yar.yer())}</p>
<div class="det yrd" style="--c:${x.c}"><h4>${x.ad} <small class="note">${x.un}</small></h4>${Guc.sat(x.o)}<p><b>${x.is[0]}:</b> ${x.is[1]}</p>${us ? '' : `<p class="note">${_t('tuzsp6p', 'Yanına gelince SG <b {0}>+{1}</b>', ` class="up"`, Sg.kisa(Math.max(0, g)))}</p>`}<div class="row yrb">${dug}</div>${x.k === 'altin' && var_ ? `<div class="row"><button class="btn sec" data-a="yrer" aria-pressed="${!!d.er}">${_t('f10ouxg', 'Ayıklama: {0}', d.er ? _t('97g7l5j', 'açık') : _t('4opv1pd', 'kapalı'))}</button></div>` : ''}</div>
<h3>${_t('utt336x', 'Gök Akçe ile')}</h3><div class="gpl">${YRD.filter(q => !q.vip).map(sat).join('')}</div><h3>${_t('xnd7w82', 'VIP yardımcıları')} <small class="note">${_t('q6z5g0i', 'sen VIP {0}', v)}</small></h3><div class="gpl">${YRD.filter(q => q.vip).map(sat).join('')}</div>`;
  },
  /** dükkândaki hazır resimli vitrin */
  resim(U_) {
    const x = this.sec(U_), var_ = Yar.d.a.includes(x.k), us = Yar.ust().includes(x.k), kl = Yar.kilit(x), yt = Dukkan.d.av >= x.f, r = Icon.yar(x.k); if (!r.startsWith('assets')) return '';
    return `<div class="vit dkv t_yar" style="--k:${x.c}"><i class="isn"></i><img alt="" src="${r}"><div class="vy"><b>${x.ad}</b><p>${Guc.kisa(x.o, 3).split(', ').map(q => `<q>${q}</q>`).join('')}</p><div class="alt"><button class="btn sec" data-a="dkdene">${_t('twre8z4', 'Yakından bak')}</button>${var_ ? `<button class="btn ${us ? 'sec' : 'gold'}" data-a="yrtak" data-v="${x.k}">${us ? _t('ljgzqrk', 'Dinlendir') : _t('jqypw7a', 'Yanına al')}</button>` : kl ? `<button class="btn sec" data-a="yrvip">${_t('59ejae8', 'VIP {0} olunca', kl)}</button>` : yt ? `<button class="btn gold" data-a="yral" data-v="${x.k}">${_t('79nye48', 'Al: {0} Gök Akçe', fmt(x.f))}</button>` : `<button class="btn sec eks" data-a="dsek" data-v="akce">${_t('np74uui', '{0} akçe gerekiyor', fmt(x.f))}</button>`}</div></div></div>`;
  },
  stage(U_) {
    const x = this.sec(U_), o = Yar.yap(x.k, 1), g = new THREE.Group(), h = o.H; g.add(o.b.root); o.h.position.set(0, h * .72, -.5); o.h.scale.setScalar(h * 1.75); g.add(o.h); let t = 0, n = 3;
    return [{ root: g, h, b: o.b, update: dt => { t += dt; o.h.material.rotation = t * .4; o.b.root.position.y = .42 + Math.sin(t * 1.7) * .08; o.b.update(dt, YRH); if ((n -= dt) < 0 && !o.b.act) { n = 5 + rnd() * 3; o.b.play(rnd() < .5 ? 'wave' : 'cast', 1.4); } }, dispose: () => Yar.sok(o) }, { h: 3.35, w: 3.3, c: x.c, yaw: .3, im: (r => r.startsWith('assets') ? r : '')(Icon.yar(x.k)) }, x.ad, x.ad];
  }
};
PAN.yardim = { ad: _t('l9hkexw', 'Yardımcılar'), st: 1, body: U_ => YarS.body(U_), stage: U_ => YarS.stage(U_) };
{
  const D = PAN.dukkan, b = D.body, s = D.stage; D.tabs.splice(2, 0, ['yar', _t('pihovfz', 'Yardımcı')]); D.body = function (U_) { return U_.tab === 'yar' ? this.kasa() + YarS.body(U_) : b.call(this, U_); }; const rs = D.resim; D.resim = function (U_) { return U_.tab === 'yar' ? U_.st.cn ? '' : YarS.resim(U_) : rs.call(this, U_); }; D.stage = function (U_) { return U_.tab === 'yar' ? YarS.stage(U_) : s.call(this, U_); };
}
Object.assign(ACT, {
  yrsec(v, U_) { U_.st.yk = v; Snd.fx('ui'); UI.redraw(1); $('.pb').scrollTop = 0; }, yral(v) { if (Yar.al(v)) UI.redraw(1); }, yrtak(v) { Yar.tak(v); UI.redraw(); },
  yrer() { Yar.d.er = Yar.d.er ? 0 : 1; G.save(1); UI.redraw(); }, yrvip() { UI.open('dukkan', 'vip'); }
});
