'use strict';
/* ==================== NEVRUZ ŞENLİĞİ ==================== */
/* 15–25 Mart, Türkiye saati. Oyuncu gündelik işlerden ve avdan bahar çiçeği toplar, Ulukayın'a asar.
   Astığı çiçek kendi armağan yolunu, herkesinki birlikte Ulu Ağaç'ın on basamağını doldurur.
   Çiçek satılmaz, takas edilmez; şenlik bitince elde kalan düş tozuna döner. */
const NVB = 15, NVS = 25, NVGN = NVS - NVB + 1, NVAV = 15, NVBS = 3, NVTOP = 5, NVHED = 4000,
  NVY = [[30, [['tamga', 40], ['iksir', 10]]], [80, [['toz', 4], ['mus', 1]]], [140, [['iz', 'lale']]], [200, [['yum', 1], ['tamga', 60]]], [260, [['toz', 6], ['mus', 2]]], [320, [['kost', 'nevruz']]]],
  NVA = [[3, [['tamga', 30], ['toz', 2]]], [6, [['yum', 1], ['toz', 3]]], [10, [['aura', 'nevruz'], ['toz', 5]]]],
  NVM = { ates: [8.6, 61.4], ors: [14.6, 65.4], ana: [7.4, 54.6], masa: [10.6, 55.4] },
  NVR = ['#f58fb4', '#ffd0dc', '#ffc24a', '#e84f6a', '#b48cf0', '#fff3e4'];
SUS.kost.push({ k: 'nevruz', ad: 'Bahar Hanı', f: 0, kz: 'Nevruz’da Ulukayın’a 320 çiçek asana gelir', s: 'Yaprak yeşili pullar, çiçek baskılı ak ipek. Boynuzları dal olmuş, dalları çiçek açmış.' });
SUS.iz.push({ k: 'lale', ad: 'Lale İzi', f: 0, kz: 'Nevruz’da Ulukayın’a 140 çiçek asana gelir', c: '#ff7aa8', s: 'Her vuruş arkasında lale pembesi bir yay bırakır.' });
SUS.aura.push({ k: 'nevruz', ad: 'Nevruz Halkası', f: 0, kz: 'Nevruz’da Ulu Ağaç tam çiçek açınca, ağaca çiçek asan herkese gelir', c: ['#8fe86a', '#ff9ac4'], m: 3, s: 'Badem çiçekleri çevrende döner.' });
SOZ['kost:nevruz'] = { o: { xp: 10, hp: 5, spd: 4 } }; SOZ['iz:lale'] = { o: { crit: 2, kh: 6 } }; SOZ['aura:nevruz'] = { o: { hp: 4, au: 8 } };
GL.cicek = '<circle cx="12" cy="12" r="2.700"/><path d="M12 9.300C8.600 6.500 9.300 2.500 12 1.900c2.700.6 3.400 4.600 0 7.400zM14.600 11.200c1.600-4.100 5.600-4.600 7-2.200.3 2.800-3.200 4.700-7 2.200zM13.600 14.200c4.400.300 6.100 4 4.300 6.100-2.600 1-5.500-1.900-4.300-6.100zM10.400 14.200c1.200 4.200-1.700 7.100-4.300 6.100-1.800-2.100-.1-5.800 4.300-6.100zM9.400 11.200c-3.800 2.500-7.300.6-7-2.200 1.400-2.400 5.400-1.900 7 2.200z" class="l"/>';

GL.tik = '<path d="M4.500 12.800l5 5L19.800 6.600" class="l" stroke-width="3"/>';
/** b örgüsüne bir çiçek ekler: beş taç yaprağı ve ortası */
const nvCicek = (b, m, s, c, o = {}) => { const g = o.ince ? sph(6, 4) : octa(), M = m.clone().multiply(trs({ r: [0, o.d || 0, 0], s })); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; b.add(g, { m: M, p: [Math.sin(a) * .5, .10, Math.cos(a) * .5], r: [-.38, a, 0], s: [.34, .09, .5], o: 'YXZ', c: _nvc.set(c).multiplyScalar(.86).clone(), c2: c, e: o.e || .05 }); } b.add(o.ince ? sph(6, 4) : octa(), { m: M, p: [0, .13, 0], s: [.2, .14, .2], c: '#e8a020', c2: '#ffe08a', e: .5 }); }, _nvc = new THREE.Color();

/** armağan satırı; görünüşlerin kendi resmi vardır */
const nvArm = L => L.map(o => { const x = SUS[o[0]] && susOf(o[0], o[1]), r = x && (o[0] === 'iz' ? izRes(x.c) : susRes(o[0], x)); return r ? `<span class="nvi">${r[0] === '<' ? r : `<img alt="" src="${r}">`}<i>${x.ad}</i></span>` : armK([o]); }).join('');

const Nvz = {
  g: null, el: [], bak: 0, at: null, dv: null, bas_: 0,
  /** şenliğin kaçıncı anı (gün, 0–11); şenlik yoksa -1. GM kahramanı istediği güne geçer */
  gun(t = Date.now()) { if (Gm.mod && Gm.nvz) return Gm.nvz - .5; const d = new Date(t + 108e5), g = d.getUTCDate(); return d.getUTCMonth() === 2 && g >= NVB && g <= NVS ? g - NVB + d.getUTCHours() / 24 + d.getUTCMinutes() / 1440 : -1; },
  acik() { return !!G.S && this.gun() >= 0; },
  yil() { return new Date(Date.now() + 108e5).getUTCFullYear(); },
  get d() {
    const S = G.S, y = this.yil(); let d = S.nv; if (!d || d.y !== y) d = S.nv = { y, c: 0, h: 0 };
    if (!d._ok) { for (const k of ['c', 'h', 'gn', 'bn', 'at', 'dm', 'ag']) d[k] = num(d[k], 0, 1e5, 0); for (const [k, n] of [['al', NVY.length], ['aa', NVA.length]]) if (!Array.isArray(d[k]) || d[k].length !== n) d[k] = Array(n).fill(0); if (!Array.isArray(d.tp) || d.tp.length !== NVTOP) d.tp = Array(NVTOP).fill(0); Object.defineProperty(d, '_ok', { value: 1 }); }
    if (d.g !== gunK()) { d.g = gunK(); d.gn = d.bn = d.at = d.dm = 0; d.tp = Array(NVTOP).fill(0); this.yer_ = null; } return d;
  },
  /** sıralama kaydına giren pay: [yıl, asılan çiçek] */
  satir() { return this.acik() && !Gm.mod ? [this.yil(), this.d.h | 0] : undefined; },
  /** Ulu Ağaç: gezginlerin gündelik süsü + dünyadaki oyuncuların astığı çiçekler (0–1) */
  oran() { const t = this.gun(); if (t < 0) return 0; let n = this.d.h; const y = this.yil(); for (const r of Net.lbd) if (r.id !== Net.uid && Array.isArray(r.nv) && r.nv[0] === y) n += num(r.nv[1], 0, 900, 0); const o = Math.min(1, t / 9 * .985 + n / NVHED); if (o > this.d.ag) this.d.ag = o; return Math.max(o, this.d.ag); },
  basamak() { return Math.min(10, Math.floor(this.oran() * 10 + 1e-6)); },

  /* ---------- çiçek kazanma ---------- */
  ver(n, ad, P) { if (!this.acik()) return; const d = this.d; d.c += n; UI.toast('+' + n + ' bahar çiçeği' + (ad ? ' · ' + ad : ''), 'good'); if (P) { Fx.burst(V3(P.x, P.y + 1, P.z), 16, NVR[0], { v: 4, s: .4 }); Fx.burst(V3(P.x, P.y + 1, P.z), 8, NVR[2], { v: 3, s: .3 }); } UI.dirty = 1; G.save(); },
  av(t, P) { if (!this.acik()) return; const d = this.d; if (t === 'boss') { if (d.bn >= NVBS) return; d.bn++; this.ver(5, 'boss', P); } else if (d.gn < NVAV && rnd() < .2) { d.gn++; this.ver(1, '', P); } },
  as() { const d = this.d, k = d.c | 0; if (!k) { UI.toast('Asacak çiçeğin yok. Bugünün işlerinden topla'); return; } const o = this.basamak(); d.c -= k; d.h += k; Snd.fx('quest'); const y = this.basamak(); UI.banner(k + ' çiçek astın', y > o ? 'Ulu Ağaç ' + y + '. basamağa geldi' : 'Ulukayın’a toplam ' + d.h + ' çiçek astın'); this.yagmur = 5; this.bak = 0; UI.dirty = 1; G.lbT = 0; G.saveLB(); G.save(1); },
  bek() { const d = this.d, y = this.basamak(); let n = 0; NVY.forEach(([k], i) => { if (d.h >= k && !d.al[i]) n++; }); if (d.h > 0) NVA.forEach(([k], i) => { if (y >= k && !d.aa[i]) n++; }); return n; },
  al() { const d = this.d, y = this.basamak(); let n = 0; NVY.forEach(([k, L], i) => { if (d.h >= k && !d.al[i]) { d.al[i] = 1; n++; Arma.ver(L, 'Nevruz armağanı'); } }); if (d.h > 0) NVA.forEach(([k, L], i) => { if (y >= k && !d.aa[i]) { d.aa[i] = 1; n++; Arma.ver(L, 'Ulu Ağaç ' + k + '. basamak'); } }); return n; },
  isik() { return this.acik() && (this.bek() > 0 || this.d.c >= 10); },
  /** şenlik bitti: alınmamış armağanlar verilir, elde kalan çiçek düş tozuna döner */
  kapan() { const S = G.S, d = S.nv; if (!d || d.son || Gm.mod || this.gun() >= 0) return; if (d.y === this.yil() && new Date(Date.now() + 108e5).getUTCMonth() < 2) return; const c = num(d.c, 0, 1e5, 0), h = num(d.h, 0, 1e5, 0) + c; let n = 0; NVY.forEach(([k, L], i) => { if (h >= k && !d.al?.[i]) { (d.al ||= [])[i] = 1; n++; Arma.ver(L, 'Nevruz armağanı'); } }); if (h > 0) NVA.forEach(([k, L], i) => { if (!d.aa?.[i]) { (d.aa ||= [])[i] = 1; n++; Arma.ver(L, 'Ulu Ağaç armağanı'); } }); d.h = h; d.c = 0; d.son = 1; const t = Math.ceil(c / 10); if (t) Dukkan.ver('toz', t, 1); if (t || n) UI.banner('Nevruz bitti', (n ? n + ' armağanın çantanda' : '') + (n && t ? ' · ' : '') + (t ? 'kalan çiçekler +' + t + ' düş tozu oldu' : '')); G.save(1); },

  /* ---------- meydan ---------- */
  mesh(b) { const m = new THREE.Mesh(b.build(), World.pm); m.castShadow = m.receiveShadow = true; this.g.add(m); return m; },
  kol(x, z, r, h) { COL.add(x, z, r, h); this.kl.push([x, z, r]); },
  kur() {
    const g = this.g = new THREE.Group(), r = mulberry(2103), b = new GB(), Y = (x, z) => walkH(x, z), wd = [LAY.ahsap, 0, .7], st = [LAY.kaya, 0, .5]; this.kl = []; this.el = []; G.scene.add(g);
    /* ateş */
    const [ax, az] = NVM.ates, ay = Y(ax, az); Yapi.al(g, 'nevruz_ates', 2.1, { p: [ax, ay - .05, az], isi: 1.9 });
    this.am = Fx.bmat('#ff8a2a', 2); this.a2 = Fx.bmat('#ffd46a', 2); const cg = Ocak.f ||= new THREE.ConeGeometry(.62, 2.1, 9, 1, true).translate(0, 1.2, 0); this.al_ = [this.am, this.a2].map((m, i) => { const c = new THREE.Mesh(cg, m); c.position.set(ax, ay - .05, az); c.scale.setScalar(i ? .3 : .5); g.add(c); return c; }); this.fv = V3(ax, ay + 1, az); World.fires.push(this.fv); this.kol(ax, az, .72, ay + .55);
    /* örs ve kızgın demir */
    const [ox, oz] = NVM.ors, oy = Y(ox, oz), _o = Yapi.koy(g, 'sehir_ors', { p: [ox, oy - .03, oz], s: 1.13 }); this.kol(ox, oz, .62, oy + 1.1);
    const ib = new GB(); ib.add(box(), { s: [.62, .07, .1], c: '#ff6a1c', c2: '#ffc04a', e: 2.6 }); this.dem = new THREE.Mesh(ib.build(), World.pm); this.dem.position.set(ox - .02, oy + 1.14, oz); g.add(this.dem); this.hal = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48).rotateX(-PI / 2), Fx.bmat('#ffd46a', 2)); this.hal.position.set(ox, oy + 1.2, oz); this.hal.visible = false; this.hal.renderOrder = 7; g.add(this.hal);
    /* sofra: semeni, boyalı yumurta, taslar */
    const [mx, mz] = NVM.masa, my = Y(mx, mz); Yapi.al(g, 'nevruz_sofra', 1.45, { p: [mx, my - .03, mz], a: .5 }); this.kol(mx, mz, .95, my + 1);
    /* kurdele direkleri ve flama ipleri */
    const D = [[4.4, 57.2], [4.6, 67.6], [15.6, 69.2], [17.2, 58.2]], hp = 4.6; D.forEach(([x, z], i) => { const y = Y(x, z); Yapi.al(g, 'nevruz_direk', 5, { p: [x, y - .05, z], a: i * 1.3, isi: .3 }); this.kol(x, z, .34, y + 5); });
    D.forEach(([x, z], i) => { const [u, v] = D[(i + 1) % 4], y0 = Y(x, z) + hp, y1 = Y(u, v) + hp, L = Math.hypot(u - x, v - z), n = Math.round(L / .62), pt = []; for (let k = 0; k <= 24; k++) { const t = k / 24; pt.push([lerp(x, u, t), lerp(y0, y1, t) - Math.sin(t * PI) * L * .075, lerp(z, v, t)]); } b.add(tube(pt, .016, .016, 24, 4), { c: '#e8d8b8' }); const a = Math.atan2(u - x, v - z); for (let k = 1; k < n; k++) { const t = k / n, y = lerp(y0, y1, t) - Math.sin(t * PI) * L * .075; k % 6 === 3 ? b.add(sph(9, 7), { p: [lerp(x, u, t), y - .2, lerp(z, v, t)], s: [.13, .17, .13], c: '#ff9a3a', c2: '#ffe09a', e: 2.2 }) : b.add(cone(4), { p: [lerp(x, u, t), y - .2, lerp(z, v, t)], r: [PI, a + PI / 4 + PI / 2, 0], o: 'YXZ', s: [.17, .4, .17], c: NVR[(k + i) % 5], e: .1 }); } });
    this.mesh(b);
    /* çayır: rüzgârda sallanan bahar çiçekleri */
    const c = new GB(), hq = World.q.shadow > 0; const ek = hq ? 95 : 46; let n = 0; for (let i = 0; i < 900 && n < ek; i++) { const X = -26 + r() * 56, Z = 40 + r() * 48, q = NVR[Math.floor(r() * 6)], m = 3 + Math.floor(r() * 4); if (Math.hypot(X, Z) < 41) continue; let v = 0; for (let k = 0; k < m; k++) { const x = X + (r() - .5) * 1.5, z = Z + (r() - .5) * 1.5; if (Math.abs(x) < 4.4 || roadAt(x, z) > .15 || !COL.free(x, z, .25) || rootH(x, z) > groundH(x, z) - .1 || dist2(x, z, ...NVM.ana) < 1 || dist2(x, z, ...NVM.ates) < 2.2) continue; v = 1; const y = groundH(x, z), h = .24 + r() * .3, e = [(r() - .5) * .5, r() * TAU, (r() - .5) * .5]; c.add(cone(3), { p: [x, y + h / 2, z], s: [.018, h, .018], c: '#4a8a34', c2: '#8fd05a' }); c.add(octa(), { p: [x + .07, y + h * .4, z], r: [0, r() * 6, .7], s: [.15, .02, .045], c: '#4f9a3a', c2: '#9ee06a' }); nvCicek(c, trs({ p: [x, y + h, z], r: e }), .15 + r() * .09, q); } n += v; } const cm = new THREE.Mesh(c.build(), World.pmSway || World.pm); cm.receiveShadow = true; g.add(cm);
    this.agac(); this.hava(1);
    /* Kıdır Ata: baharı getiren bilge */
    const [hx, hz] = NVM.ana; NPC.nevruz = { ad: 'Kıdır Ata', rol: 'Nevruz şenliği', x: hx, z: hz, a: -2.2, o: { cls: 'kam', body: 0, dye: 0, skin: 1, hair: 0, tier: 3, cos: 'nevruz' } }; const h = new Human(NPC.nevruz.o); h.root.position.set(hx, walkH(hx, hz), hz); h.root.rotation.y = NPC.nevruz.a; G.scene.add(h.root); G.npcs.push({ k: 'nevruz', n: NPC.nevruz, b: h, pos: h.root.position, h: 2.2, ry0: NPC.nevruz.a });
  },
  /** Ulukayın gövdesine on kuşak: her basamakta biri daha yakılır */
  agac() {
    const b = new GB(); this.ix = [0]; for (let k = 0; k < 10; k++) { const y = W.cityY + 10.5 + k * 4.1, R = govdeR(y) + .75, n = 72, w = 7 + (k % 3), f = k * .7, pt = [], H = a => y - Math.abs(Math.sin((a + f) * w / 2)) * 1.25; for (let i = 0; i <= n; i++) { const a = i / n * TAU; pt.push([Math.cos(a) * R, H(a), Math.sin(a) * R]); } b.add(tube(pt, .2, .2, n * 2, 6), { c: '#3f8a34', c2: '#8fd05a', e: .06 });
      for (let i = 0; i < w * 3; i++) { const a = i / (w * 3) * TAU - f, y1 = H(a), M = trs({ p: [Math.cos(a) * (R + .22), y1, Math.sin(a) * (R + .22)], r: [0, PI / 2 - a, 0] }); if (i % 3 === 0) nvCicek(b, M.multiply(trs({ r: [PI / 2, 0, 0] })), 1.15, NVR[(i / 3 + k) % 5], { ince: 1, e: .16 }); else { nvCicek(b, M.clone().multiply(trs({ r: [PI / 2, 0, 0] })), .62, NVR[(i + k) % 6], { ince: 1, e: .12 }); if (i % 3 === 1) b.add(sph(9, 7), { m: M, p: [0, -.85, .1], s: [.3, .4, .3], c: '#ff9a3a', c2: '#ffe6a8', e: 2.6 }); } } this.ix.push(b.idx.length); }
    const m = this.ag = new THREE.Mesh(b.build(), World.pm); m.frustumCulled = false; this.g.add(m); this.bas_ = -1;
  },
  /** ağacın süsünü basamağa getirir; son basamaklarda tepesi çiçek açar */
  susle(y) { if (y === this.bas_) return; const o = this.bas_; this.bas_ = y; this.ag.geometry.setDrawRange(0, this.ix[y]); this.ag.visible = y > 0; const u = sstep(5, 10, y); World.crown?.material.color.setRGB(1 + u * .55, 1 - u * .22, 1 + u * .28); if (o >= 0 && y > o) { this.yagmur = 9; UI.banner('Ulu Ağaç ' + y + '. basamakta', y > 9 ? 'Ulukayın tam çiçek açtı' : 'Gövdesinde ' + y + ' kuşak ışıldıyor'); Snd.fx('win'); } },
  hava(on) { if (on) { this.h0 ||= AIR[0]; AIR[0] = Object.assign({}, this.h0, { p: [1, .60, .76], v: [.7, -.62, .35], s: 1.3 }); } else if (this.h0) AIR[0] = this.h0; },
  kaldir() {
    for (const [x, z, r] of this.kl) for (const L of COL.m.values()) for (let i = L.length - 5; i >= 0; i -= 5) if (L[i] === x && L[i + 1] === z && L[i + 2] === r) L.splice(i, 5);
    const f = World.fires.indexOf(this.fv); if (f >= 0) World.fires.splice(f, 1); this.g.removeFromParent(); this.g.traverse(m => { if (m.isMesh && m.geometry !== Ocak.f) m.geometry.dispose(); }); for (const m of [this.am, this.a2, this.hal.material]) m.dispose(); const i = G.npcs.findIndex(n => n.k === 'nevruz'); if (i >= 0) { G.npcs[i].b.dispose(); G.npcs.splice(i, 1); } delete NPC.nevruz; World.crown?.material.color.setRGB(1, 1, 1); this.hava(0); this.el = []; this.ce = null; this.g = null; this.dv = this.at = null;
  },

  /* ---------- günün çiçekleri ---------- */
  yerler() { if (this.yer_) return this.yer_; const r = mulberry(hashStr('nevruz' + gunK())), L = []; for (let i = 0; i < NVTOP; i++) for (let k = 0; k < 90; k++) { const a = (i + r() * .8) / NVTOP * TAU, R = 58 + r() * 44, x = Math.cos(a) * R, z = Math.sin(a) * R; if (k < 89 && (rootH(x, z) > -50 || !COL.free(x, z, 1.6) || slopeAt(x, z) > .4 || W.lakes.some(l => dist2(x, z, l.x, l.z) < l.r * 1.15))) continue; L.push({ x, z }); break; } return this.yer_ = L; },
  demet() { const b = new GB(), r = mulberry(77); for (let i = 0; i < 13; i++) { const a = i * 2.4, q = Math.sqrt(i / 13) * .62, h = .5 + r() * .35 - q * .3, x = Math.cos(a) * q, z = Math.sin(a) * q; b.add(cone(5), { p: [x * .8, h / 2, z * .8], r: [z * .3, 0, -x * .3], s: [.028, h, .028], c: '#4a8a34', c2: '#8fd05a' }); nvCicek(b, trs({ p: [x, h, z], r: [z * .8, 0, -x * .8] }), .23, NVR[i % 6], { ince: 1, e: .3 }); } for (let i = 0; i < 9; i++) { const a = i * .7; b.add(octa(), { p: [Math.cos(a) * .42, .16, Math.sin(a) * .42], r: [0, -a, .5], s: [.36, .025, .1], c: '#3f7f30', c2: '#8fd860' }); } return b.build(); },
  cicekler() { if (this.ce) for (const m of this.ce) m?.removeFromParent(); const g = this.dg ||= this.demet(); this.cg = gunK(); this.ce = this.yerler().map((p, i) => { if (this.d.tp[i]) return null; const m = new THREE.Mesh(g, World.pm); m.position.set(p.x, groundH(p.x, p.z), p.z); m.castShadow = true; this.g.add(m); return m; }); },

  /* ---------- etkileşim ---------- */
  yakin(P) { const p = G.pl; if (!this.g || p.ride || p.fly || Kapi.on || Etk.on) return null; const o = this.dv, B = [['ates', o ? 0 : 4.4, 'Ateşten atla', 2.4], ['ors', 3, o ? 'Vur' : 'Demiri döv', 2]]; for (const [k, r, ad, h] of B) { const [x, z] = NVM[k]; if (dist2(P.x, P.z, x, z) < r) return { k: 'nvz' + k + (o ? 1 : ''), giz: { nvz: k, ad, h, pos: V3(x, walkH(x, z), z) } }; } return null; },
  dokun(n) {
    const p = G.pl, P = p.pos; if (this.at) return; UI.auto(0); G.way = null;
    if (n.nvz === 'ates') { const [x, z] = NVM.ates, a = Math.atan2(x - P.x, z - P.z), d = Math.max(3.2, dist2(P.x, P.z, x, z)); let b = a; for (const k of [0, .35, -.35, .7, -.7]) if (COL.free(x + Math.sin(a + k) * 3.3, z + Math.cos(a + k) * 3.3, .5)) { b = a + k; break; } this.at = { t: 0, x0: P.x, z0: P.z, y0: P.y, x1: x + Math.sin(b) * 3.3, z1: z + Math.cos(b) * 3.3, u: .55 + d * .1 }; p.ry = a; p.jump(); return; }
    const [x, z] = NVM.ors; p.ry = Math.atan2(x - P.x, z - P.z); if (this.d.dm) { UI.toast('Bugünkü demirini dövdün. Yarın ateş yine yanar'); return; }
    if (!this.dv) { this.dv = { n: 0, i: 0, t: 0, b: .5 }; UI.toast('Halka örse değince vur', 'good'); return; } const D = this.dv; if (D.b > 0) return; const u = D.t / 1.25, iyi = Math.abs(u - .82) < .13; D.n++; D.i += iyi ? 1 : 0; D.b = .55; D.t = 0; p.play('a' + (1 + D.n % 2), .5); setTimeout(() => { Snd.fx('crit', iyi ? 1 : .5); if (this.g) { const q = this.dem.position; Fx.burst(q, iyi ? 40 : 16, '#ffb03a', { v: iyi ? 7 : 4, s: .28, g: 9 }); this.dem.scale.set(1 + D.n * .16, 1 - D.n * .2, 1 + D.n * .2); } if (iyi) Fx.float(V3(x, P.y + 2.2, z), 'Tam!', '#ffd46a', 1.2); }, 190);
    if (D.n > 2) { this.d.dm = 1; const k = 7 + D.i; this.dv = null; setTimeout(() => { this.ver(k, D.i > 2 ? 'üç vuruşun da tam' : 'demiri dövdün', G.pl.pos); UI.banner('Demir dövüldü', 'Ergenekon’dan çıkışın anısına'); }, 700); }
  },
  /** ateşin üstünden geçti */
  atladi() { const d = this.d, P = G.pl.pos; Snd.fx('cast'); Fx.burst(this.fv, 46, '#ff9a3a', { v: 6, s: .5, g: -2 }); Fx.ring(V3(this.fv.x, this.fv.y - .8, this.fv.z), 3.2, '#ffc24a', .6); if (d.at) return; d.at = 1; UI.banner('Ağırlığım ateşe', 'Kışın yorgunluğu geride kaldı'); setTimeout(() => this.ver(10, 'ateşten atladın', P), 500); },

  adim(dt) {
    if ((this.bak -= dt) <= 0) { this.bak = 1.5; const a = this.acik(); if (a && !this.g && G.scene && Mdl.get(G.pl?.body?.name)) this.kur(); else if (!a && this.g) this.kaldir(); if (this.g) { this.susle(this.basamak()); if (!this.ce || this.cg !== this.d.g) this.cicekler(); if (!this.d.tn && !UI.busy()) { this.d.tn = 1; UI.banner('Nevruz geldi', 'Meydanda ateş yandı. Ayrıntılar Armağanlar sayfasında'); Snd.fx('quest'); } } else if (!a && G.S.nv) this.kapan(); }
    if (!this.g) return; const p = G.pl, P = p.pos, yok = ADA.on || ZIN.on || KULE.on || Arena.on, T = G.now, [ax, az] = NVM.ates, fd = dist2(P.x, P.z, ax, az); this.g.visible = !yok; if (yok) return;
    if (fd < 90) { this.al_.forEach((f, i) => { const s = i ? .5 : .85; f.scale.set(s * (1 + Math.sin(T * 13 + i) * .1), s * (1 + Math.sin(T * 17 + i * 2) * .14), s * (1 + Math.cos(T * 11 + i) * .1)); f.rotation.y += dt * (i ? -4 : 3); }); if (rnd() < dt * 34) Fx.p(ax + (rnd() - .5) * .8, this.fv.y - .4 + rnd() * .8, az + (rnd() - .5) * .8, 0, 1.8 + rnd() * 1.4, 0, .9, .34, _cA.set(rnd() < .5 ? '#ff7a1c' : '#ffc23a'), {}); }
    /* atlayış */
    const s = this.at; if (s) { s.t += dt; const u = Math.min(1, s.t / s.u); P.x = lerp(s.x0, s.x1, u); P.z = lerp(s.z0, s.z1, u); P.y = lerp(s.y0, walkH(s.x1, s.z1), u) + 7.2 * u * (1 - u); p.vy = u < .5 ? 3 : -3; p.gr = 0; p.air = 1; p.vel?.set(0, 0, 0); if (u >= 1 || !p.alive) this.at = null; }
    if (!p.ride && !p.gr && fd < 1.25 && P.y > this.fv.y - .7) { if (!this.us) { this.us = 1; this.atladi(); } } else if (p.gr) this.us = 0;
    /* demir */
    const D = this.dv; if (D) { const [ox, oz] = NVM.ors; if (dist2(P.x, P.z, ox, oz) > 4 || !p.alive) { this.dv = null; this.dem.scale.set(1, 1, 1); } if (D.b > 0) D.b -= dt; else if ((D.t += dt) > 1.25) D.t = 0; const u = D.t / 1.25, q = lerp(2.6, .28, u); this.hal.scale.set(q, 1, q); this.hal.material.color.set(Math.abs(u - .82) < .13 ? '#8fff6a' : '#ffd46a').multiplyScalar(2); } this.hal.visible = !!D && D.b <= 0;
    /* çiçek toplama */
    if (this.ce && !p.fly) this.ce.forEach((m, i) => { if (!m) return; const q = m.position, d = dist2(P.x, P.z, q.x, q.z); m.visible = d < 130; if (d > 130) return; m.rotation.y = Math.sin(T * .8 + i) * .12; if (d < 60 && rnd() < dt * 5) Fx.p(q.x + (rnd() - .5) * 1.2, q.y + .3, q.z + (rnd() - .5) * 1.2, 0, 1.1 + rnd(), 0, 1.4, .34, _cA.set(NVR[i % 5]), {}); if (d < 1.7 && Math.abs(P.y - q.y) < 2.5 && p.alive) { this.d.tp[i] = 1; m.removeFromParent(); this.ce[i] = null; Snd.fx('coin'); const n = this.d.tp.filter(Boolean).length; this.ver(3, 'günün çiçekleri ' + n + '/' + NVTOP, q); } });
    /* ağaçtan dökülen yapraklar */
    this.yagmur = Math.max(0, (this.yagmur || 0) - dt); const y = this.bas_, k = this.yagmur > 0 ? 26 : y > 4 ? (y - 4) * 1.4 : 0; if (k && Math.hypot(P.x, P.z) < 120 && rnd() < dt * k) { const c = Rn.cam.position; Fx.p(c.x + (rnd() - .5) * 26, c.y + 5 + rnd() * 5, c.z + (rnd() - .5) * 26, .6, -1.5, .4, 5, .34, _cA.set(NVR[rnd() < .7 ? 0 : 1]), { solid: 1, a: .9 }); }
  },
  konus() { const n = NPC.nevruz, d = this.d, bye = ['Esen kal', null, 'sec'], npc = G.npcs.find(x => x.k === 'nevruz'); if (G.pl.ride) G.pl.mount(0); Snd.fx('open'); npc?.b.play('wave', 1.6); const L = [d.c ? [d.c + ' çiçeği as', () => this.as(), 'gold'] : null, ['Şenliğe bak', () => UI.open('hediye', 'nev')], bye].filter(Boolean); UI.dlg(Icon.hero(n.o), n.ad, n.rol, d.c ? 'Elindeki çiçekler solmadan Ulukayın’ın dalına konsun. Asan da güler, ağaç da.' : !d.at ? 'Kış ağırdı. Şu ateşin üstünden atla, ağırlığın orada kalsın. Sonra demiri döv, çevreden çiçek topla, bana getir.' : 'Gece ile gündüz eşitlendi. Avda, bossta ve çayırda çiçek bulursun; hepsi Ulukayın’a.', L); },

  /* ---------- sayfa ---------- */
  resim(y) { const R = mulberry(9), k = sstep(4, 10, y), c = (a, b) => { const A = new THREE.Color(a).lerp(new THREE.Color(b), k); return '#' + A.getHexString(); }, L = [[60, 40, 26], [36, 48, 20], [84, 48, 20], [48, 26, 19], [73, 26, 19], [60, 54, 22]]; let s = L.map(([x, z, r], i) => `<circle cx="${x}" cy="${z}" r="${r}" fill="${c(['#2f7a4a', '#2a6a44', '#358a4c'][i % 3], ['#e07aa4', '#c8608c', '#f090b4'][i % 3])}"/>`).join(''); const P = []; for (let i = 0; i < 40; i++) { const [x, z, r] = L[i % 6], a = R() * TAU, q = Math.sqrt(R()) * r * .86; P.push([x + Math.cos(a) * q, z + Math.sin(a) * q]); } P.slice(0, y * 4).forEach(([x, z], i) => { s += `<circle cx="${x.toFixed(1)}" cy="${z.toFixed(1)}" r="${i % 3 ? 1.9 : 2.7}" fill="${NVR[i % 6]}"/>`; }); const g = Array.from({ length: Math.min(10, y) }, (_, i) => `<path d="M${54.2 - i * -.15} ${104 - i * 3.1}q6 3 ${11.6 - i * .3} 0" stroke="${NVR[i % 5]}" stroke-width="1.7" fill="none"/>`).join(''); return `<svg viewBox="0 0 120 116" aria-hidden="true"><ellipse cx="60" cy="110" rx="44" ry="5" fill="#1a0509" opacity=".5"/><path d="M52 112q3-26-2-52h20q-5 26-2 52l10 2H42z" fill="#d8ccb4"/>${s}${g}</svg>`; },
  sayfa() {
    const d = this.d, y = this.basamak(), o = this.oran(), kal = Math.max(1, Math.ceil(NVGN - this.gun())), tp = d.tp.filter(Boolean).length, b = this.bek(), is = (v, t, s, h, ic_) => `<div class="${v ? 'bit' : ''}"><i>${ic(v ? 'tik' : ic_)}</i><span><b>${t}</b><small>${s}</small></span><em>${h}</em></div>`, sn = NVY.find(([k]) => d.h < k);
    return `<div class="nvu"><div class="nvr">${this.resim(y)}</div><div><h3>Ulu Ağaç’ı süsle</h3><p>Topladığın çiçeği Ulukayın’a as. Dünyadaki herkesin çiçeği birleşir, ağaç on basamakta çiçek açar.</p><div class="nvb" role="img" aria-label="Ulu Ağaç ${y}. basamakta">${Array.from({ length: 10 }, (_, i) => `<i style="--d:${clamp(o * 10 - i, 0, 1).toFixed(2)}" class="${NVA.some(([k]) => k === i + 1) ? 'ar' : ''}"></i>`).join('')}</div><p class="note">${y > 9 ? 'Ağaç tam çiçek açtı.' : y + '. basamak bitti.'} Şenliğin bitmesine ${kal} gün var.</p></div></div>
<div class="nvc"><span>${ic('cicek')}<b>${d.c}</b> çiçeğin var</span><button class="btn ${d.c ? 'gold' : ''}" data-a="nvas" ${d.c ? '' : 'disabled'}>Ağaca as</button>${b ? `<button class="btn gold" data-a="nval">${b > 1 ? b + ' armağanı al' : 'Armağanını al'}</button>` : ''}</div>
<h3>Bugünün çiçekleri</h3><div class="nvg">${is(d.at, 'Ateşin üstünden atla', 'Meydandaki ateşe yaklaş, koş ve zıpla', '10', 'meteor')}${is(d.dm, 'Demiri döv', 'Halka örse değince vur, üç kez', '7–10', 'anvil2')}${is(tp >= NVTOP, 'Çayırdan çiçek topla', tp + '/' + NVTOP + ' demet · haritada pembe', '15', 'cicek')}${is(d.gn >= NVAV, 'Avlan', d.gn + '/' + NVAV + ' çiçek düştü', '' + NVAV, 'kilic')}${is(d.bn >= NVBS, 'Boss yen', d.bn + '/' + NVBS + ' boss', '15', 'boss')}</div><div class="row"><button class="btn" data-a="nvgit">Meydana git</button></div>
<h3>Senin yolun <small class="note">${d.h} çiçek astın</small></h3><p class="note">${sn ? 'Sıradaki armağana ' + (sn[0] - d.h) + ' çiçek kaldı. ' : 'Bütün armağanlara ulaştın. '}On bir günün yedisinde gelen kostümü, dokuzunda gelen kanadı alır.</p><div class="svs nvs">${NVY.map(([k, L], i) => `<div class="${d.al[i] ? 'al' : d.h >= k ? 'on' : ''}"><b>${k}<small>çiçek</small></b><div class="arm">${nvArm(L)}</div>${d.al[i] ? '<em>Alındı</em>' : ''}</div>`).join('')}</div>
<h3>Herkese gelen armağanlar</h3><p class="note">Ağaca bir çiçek bile asan herkes alır.</p><div class="svs nvs">${NVA.map(([k, L], i) => `<div class="${d.aa[i] ? 'al' : y >= k && d.h ? 'on' : ''}"><b>${k}<small>basamak</small></b><div class="arm">${nvArm(L)}</div>${d.aa[i] ? '<em>Alındı</em>' : ''}</div>`).join('')}</div>
<p class="note">Ağacı gezginler de her gün biraz süsler, bu yüzden şenlik bitmeden mutlaka çiçek açar. Oyuncuların astığı her çiçek o günü öne çeker. Çiçek satılmaz; sona kalanlar düş tozuna döner, alınmamış armağanlar kendiliğinden çantana gelir.</p>`;
  }
};
{
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.started) Nvz.adim(dt); return r; };
  const pr = G.prog; G.prog = function (t, v) { const r = pr.call(this, t, v); if (t === 'kill' || t === 'boss') Nvz.av(t, this.pl?.pos); return r; };
  const yk = Gizli.yakin, dk = Gizli.dokun; Gizli.yakin = function (P) { return Nvz.yakin(P) || yk.call(this, P); }; Gizli.dokun = function (n) { return n.nvz ? Nvz.dokun(n) : dk.call(this, n); };
  const tk = UI.talk; UI.talk = function (k) { if (k !== 'nevruz') return tk.call(this, k); if (NPC.nevruz && !this.busy()) Nvz.konus(); };
  const mr = UI.marks; UI.marks = function (g, f, sc, big) { mr.call(this, g, f, sc, big); if (!Nvz.g || !Nvz.ce) return; g.save(); g.lineWidth = 1.4 * sc; g.strokeStyle = '#4a1024'; Nvz.yerler().forEach((p, i) => { if (Nvz.d.tp[i]) return; const [x, y] = f(p.x, p.z), r = (big ? 3 : 2.3) * sc; g.fillStyle = '#ff9ac4'; for (let k = 0; k < 5; k++) { const a = k * TAU / 5; g.beginPath(); g.arc(x + Math.sin(a) * r, y + Math.cos(a) * r, r * .72, 0, TAU); g.fill(); } g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(x, y, r * .6, 0, TAU); g.fill(); }); g.restore(); };
  /* Bahar Hanı: seçilen yüzün saçına çiçek tacı oturur (gövdenin kendi başında taç modeldedir) */
  let dg = null; const tk0 = Bas.tak; Bas.tak = function (h) {
    tk0.call(this, h); if (h.dal) { h.dal.removeFromParent(); h.dal = null; } if (h.o.cos !== 'nevruz' || !h.yb) return;
    if (!dg) { const b = new GB(), r = mulberry(5); for (let i = 0; i < 26; i++) { const a = -2.5 + i / 25 * 5, c = Math.cos(a), s_ = Math.sin(a), n = V3(s_, .55, c).normalize(), M = new THREE.Matrix4().compose(V3(s_ * .108, .118 - c * .030 + (r() - .5) * .014, -.004 + c * .128), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), n), V3(1, 1, 1)); nvCicek(b, M, .019 + r() * .014, ['#ffb6cc', '#fff0f2', '#ff8fb2'][i % 3], { ince: 1, d: r() * 6, e: .05 }); if (i % 2) b.add(octa(), { m: M, p: [.024, -.003, .012], r: [0, r() * 6, .3], s: [.026, .003, .010], c: '#4f9e34', c2: '#a4de6a' }); } dg = b.build(); }
    const m = h.dal = new THREE.Mesh(dg, World.pm), J = h.J[h.jI.head][2]; m.position.set(0, h.yer.o[1] - J[1], h.yer.o[2] - J[2] + .05); m.scale.setScalar(h.yer.s * 1.04); m.castShadow = true; h.B.head.add(m); Derle.ekle(m);
  };
  const gt = ACT.gmt; Object.assign(ACT, { nvas() { Nvz.as(); UI.redraw(1); }, nval() { const n = Nvz.al(); UI.toast(n ? n + ' armağan aldın' : 'Alınacak armağan yok', n ? 'good' : ''); UI.redraw(1); }, nvgit() { UI.close(); UI.auto(0); const P = G.pl.pos; if (Math.hypot(P.x, P.z) > 150) UI.tp(5, 58); else { G.way = { x: 5, z: 58.5, yl: 1 }; UI.toast('Meydana gidiyorsun', 'good'); } },
    gmt(v) { if (!String(v).startsWith('nvz:')) return gt.call(this, v); if (!Gm.mod || !Gm.key) return; Gm.nvz = +String(v).slice(4) || 0; if (G.S.nv) G.S.nv.ag = 0; Nvz.bak = 0; UI.toast(Gm.nvz ? 'Nevruz’un ' + Gm.nvz + '. günü' : 'Nevruz kapandı', 'good'); UI.redraw(1); } });
}
