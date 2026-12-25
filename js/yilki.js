'use strict';
/* ==================== YILKI ==================== */
/* Ötüken Bozkırı’nda gezen yabani at sürüsü. Yeri ve içindeki atlar saate bağlıdır, aynı anda herkes aynı sürüyü görür.
   Sinerek yaklaş, kement at, sırtında dengede kal. Tuttuğun at ağılında durur, bineğin olur, eşlenince tay verir. */
const YPER = 900, YDUR = 75, YOT = 48, YAGIL = 8, YKEM = 13.5, YTAY = 7200, YTARPA = 30, YILB = MOUNTS.length;
const YAD = ['Boztay', 'Alkuş', 'Karaduman', 'Rüzgâr', 'Şimşek', 'Çakır', 'Yıldız', 'Tozkopar', 'Akkız', 'Demirtay', 'Ayaz', 'Kumral', 'Börte', 'Yelda', 'Turna', 'Sarıca', 'Bulut', 'Kıvılcım', 'Aksak Kula', 'Tengiz', 'Uçar', 'Gökçe', 'Yağmur', 'Kartal'];
MOUNTS.push(...DON.map((d, i) => ({ k: 'y' + i, ad: d.ad + ' yılkı', d: 'Yılkıdan tutulan at', y: 1 })));
const _ya = V3(), _yb = V3(), _yc = V3();
const Yilki = {
  A: [], e: -1, st: '', ur: 0, urk: 0, kx: 0, kz: 0, dn: 99, t: 0, bt: 0, den: 0, vel: 0, bag: 0,
  get d() {
    const S = G.S; let d = S.yk; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const n = (v, a, b) => Math.round(num(v, a, b, a)), at = q => q && typeof q === 'object' ? { c: n(q.c, 0, DON.length - 1), h: n(q.h, 1, 100), d: n(q.d, 1, 100), k: n(q.k, 1, 100), g: q.g ? 1 : 0, ad: str(q.ad, 14) || 'Yılkı' } : null;
    const r = { L: (Array.isArray(d.L) ? d.L : []).slice(0, YAGIL).map(at).filter(Boolean), s: 0, t: n(d.t, 0, 1e6), m: n(d.m, 0, 1023), e: n(d.e, 0, 1e9), y: Array.isArray(d.y) ? d.y.slice(0, 9).map(q => n(q, 0, 9)) : [], ty: n(d.ty, 0, 1e6), tay: null }; r.s = n(d.s, 0, Math.max(0, r.L.length - 1)); if (d.tay) { r.tay = at(d.tay); if (r.tay) r.tay.t = num(d.tay.t, 0, Date.now() + YTAY * 1000, 0); }
    Object.defineProperty(r, '_ok', { value: 1 }); S.yk = r; /* 2.8 kaydı: ağıldaki at beşinci sıradan başlıyordu */ if (S.mt > 4 && S.mt < YILB && !(S.mts || []).includes(S.mt)) S.mt = YILB; if ((S.mt || 0) >= YILB) { if (r.L.length) S.mt = YILB + r.L[r.s].c; else S.mt = 0; } return r;
  },
  at() { const d = this.d; return d.L[d.s] || null; },
  /** atın verdiği güç */
  katki(a = this.at()) { if (!a) return {}; const f = v => +v.toFixed(1); return { bn: f(4 + a.h * .2), hp: f(a.d * .07), def: f(a.d * .05), atk: f(a.k * .03), crit: f(a.k * .022) }; },
  puan: a => Math.round((a.h + a.d + a.k) / 3),
  /** sürüdeki i. at; 0 aygır, 6 tay */
  bilgi(e, i) {
    const h = j => hash2(e * 31 + i * 7 + 5, j * 17 + 3), W = DON.map(q => q.o * (q.n > 1 && !i ? 2.2 : 1)), T = W.reduce((a, b) => a + b, 0); let r = h(1) * T, c = 0; while (c < W.length - 1 && (r -= W[c]) > 0) c++; const n = DON[c].n, v = j => Math.round(clamp(18 + h(j) * 46 + n * 9 + (i ? 0 : 12), 5, n > 3 ? 96 : 90)); return { i, c, h: v(2), d: v(3), k: v(4), g: i === 0 || (i > 3 && i < 6 && h(5) < .5) ? 1 : 0, ad: YAD[Math.floor(h(6) * YAD.length)], tay: i === 6 ? 1 : 0 };
  },
  iyi(x, z) { const r = Math.hypot(x, z); if (r < 128 || r > W.R - 34) return 0; for (const L of W.lakes) if (dist2(x, z, L.x, L.z) < L.r * 1.5 + 10) return 0; for (const a of ARENAS) if (dist2(x, z, a.x, a.z) < a.r + 14) return 0; const h = groundH(x, z); for (const [a, b] of [[8, 0], [-8, 0], [0, 8], [0, -8]]) if (Math.abs(groundH(x + a, z + b) - h) > 3) return 0; return COL.free(x, z, 3) && !Otlak.ic(x, z, 6) && biomeAt(x, z) === 1; },
  /** sürünün bu turdaki yolu */
  yol(e) {
    if (this._e === e) return this._y; const L = [], n = Math.ceil(YPER / YDUR) + 1, A = BIO[1].a; let x = 0, z = 0; for (let k = 0; k < n; k++) { let o = 0; for (let j = 0; j < 40 && !o; j++) { const p = hash2(e * 53 + k * 41 + j, 11), q = hash2(e * 53 + k * 41 + j, 29); let a, b; if (k) { const u = p * TAU, r = 34 + q * 34; a = x + Math.cos(u) * r; b = z + Math.sin(u) * r; } else { const u = A + (p - .5) * .9, r = 150 + q * 130; a = Math.cos(u) * r; b = Math.sin(u) * r; } if (this.iyi(a, b)) { x = a; z = b; o = 1; } } if (!o && !k) { x = Math.cos(A) * 190; z = Math.sin(A) * 190; } L.push([x, z]); } this._e = e; return this._y = L;
  },
  tur: () => Math.floor(Date.now() / 1000 / YPER),
  /** [x, z, yürüyor mu] */
  merkez(e = this.tur()) { const L = this.yol(e), el = clamp(Date.now() / 1000 - e * YPER, 0, YPER - 1), k = Math.floor(el / YDUR), f = el - k * YDUR, a = L[k], b = L[k + 1] || a, q = sstep(YOT, YDUR, f); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), f > YOT]; },
  yok(e) { const d = this.d; return d.e === e ? d.y : []; },
  kur(e) {
    this.e = e; this.ur = this.urk = this.kx = this.kz = 0; const M = this.merkez(e), Y = this.yok(e); for (let i = 0; i < 7; i++) { if (Y.includes(i)) continue; const q = this.bilgi(e, i), b = new Beast(q.tay ? 'hy_tay' : 'yb' + q.c, q.tay ? .92 : i ? .94 + hash2(e, i) * .1 : 1.08), a = i / 7 * TAU, x = M[0] + Math.cos(a) * 6, z = M[1] + Math.sin(a) * 6; b.root.position.set(x, walkH(x, z), z); G.scene.add(b.root); this.A.push({ q, b, pos: b.root.position, ry: hash2(e, i + 40) * TAU, v: 0, yr: 0, kf: 0 }); }
  },
  bosalt() { for (const h of this.A) h.b.dispose(); this.A.length = 0; this.dn = 99; this.yk_ = null; if (this.st === 'sin') this.st = ''; },
  urkut(x, z, s = 1) {
    const M = this.merkez(this.e), cx = M[0] + this.kx, cz = M[1] + this.kz; let a = Math.atan2(cz - z, cx - x); for (let j = 0; j < 9; j++) { const u = a + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * .5, X = cx + Math.cos(u) * 46 * s, Z = cz + Math.sin(u) * 46 * s; if (this.iyi(X, Z) || j === 8) { this.kx = X - M[0]; this.kz = Z - M[1]; break; } } this.urk = 5; this.ur = .3; Snd.fx('horse'); this.nal = 0;
  },
  /** sürüyü yürüt, ürkme payını hesapla */
  suru(dt) {
    const e = this.tur(), p = G.pl, P = p.pos, dis = ADA.on || KULE.on || ZIN.on, M0 = this.merkez(this.A.length ? this.e : e), d0 = dis ? 1e3 : dist2(P.x, P.z, M0[0], M0[1]); if (this.A.length && (d0 > 230 || (this.e !== e && d0 > 90))) this.bosalt(); if (!this.A.length) { if (d0 < 165 && !dis) this.kur(e); else return; }
    if (this.e !== e && !this.urk_ && this.st === '' && this.tur() * YPER + 40 < Date.now() / 1000) { this.urk_ = 1; this.urkut(P.x, P.z, 2.4); } if (this.e === e) this.urk_ = 0;
    const M = M0, t = Date.now() / 1000, cx = M[0] + this.kx, cz = M[1] + this.kz, S = Snd.c?.state === 'running'; this.urk = Math.max(0, this.urk - dt); if (!this.urk) { const k = Math.exp(-dt * .03); this.kx *= k; this.kz *= k; } let dn = 99, yk = null; const kf = (this.ks = (this.ks || 0) + 1);
    for (const h of this.A) {
      const Q = h.pos, i = h.q.i, u = Math.floor(t / 23 + i * .37), a = hash2(this.e * 13 + i, u) * TAU, r = h.q.tay ? 2.4 : 3.5 + hash2(this.e * 17 + i, u) * 7.5, bs = h.q.tay && this.A[1] ? this.A[1].pos : null; if (h.tut) { h.v = damp(h.v, 0, 8, dt); h.ry = angDamp(h.ry, Math.atan2(P.x - Q.x, P.z - Q.z) + .5, 3, dt); } else {
        const tx = (bs ? bs.x : cx) + Math.cos(a) * r, tz = (bs ? bs.z : cz) + Math.sin(a) * r, dx = tx - Q.x, dz = tz - Q.z, d = Math.hypot(dx, dz); if (h.yr ? d < .9 : d > 3) h.yr = d > 3 ? 1 : 0; let v = this.urk > 0 || d > 24 ? 9.5 + i * .25 : d > 8 ? 4.4 : h.yr ? 1.35 : 0, ya = Math.atan2(dx, dz); if (this.urk > 3.6 && d < 14) ya = Math.atan2(this.kx || dx, this.kz || dz); const pd = dist2(P.x, P.z, Q.x, Q.z); if (this.st !== 'diz' && pd < 2.2 && v < 2) { ya = Math.atan2(Q.x - P.x, Q.z - P.z); v = 2; }
        if (h.kac > 0) { h.kac -= dt; v = 10; } h.v = damp(h.v, v, v > h.v ? 2.2 : 3, dt); if (h.v > .15) { h.ry = angDamp(h.ry, ya, h.v > 6 ? 2.6 : 2.2, dt); Q.x += Math.sin(h.ry) * h.v * dt; Q.z += Math.cos(h.ry) * h.v * dt; COL.resolve(Q, .7); }
      }
      const y = walkH(Q.x, Q.z); Q.y = Math.abs(Q.y - y) > 3 ? y : damp(Q.y, y, 14, dt); const dk = Rn.cam.position.distanceTo(Q), od = dk > 70 ? 3 : 1; h.b.root.rotation.y = h.ry; h.b.root.visible = dk < 190; h.b.setLod(lodSec(dk, 2.3)); if (h.b.root.visible && (od === 1 || (kf + i) % od === 0)) h.b.update(dt * od, { mv: h.v / 11, otla: h.v < .3 && !h.tut && this.ur < .22 && hash2(this.e * 7 + i, Math.floor(t / 11 + i * .6)) < .78 });
      if (!h.q.tay && !h.tut) { const d = dist2(P.x, P.z, Q.x, Q.z); if (d < dn) { dn = d; yk = h; } } if (this.urk > 0 && h.v > 5 && dk < 60 && rnd() < dt * 9) Fx.p(Q.x, Q.y + .1, Q.z, (rnd() - .5) * 1.4, 1, (rnd() - .5) * 1.4, .8, .9, _cA.setRGB(.62, .54, .38), { solid: 1, a: .3, k: .7 });
    }
    if (this.urk > 0 && dn < 80 && S && (this.nal = (this.nal || 0) - dt) < 0) { this.nal = .085; Snd.fx('hoof', clamp(1.4 - dn / 70, .2, 1)); }
    this.dn = dn; this.yk_ = yk; if (this.st === 'at' || this.st === 'bin' || this.st === 'diz') return; const hz = (p.mv || 0) * (p.ride ? 11 : 5.9);
    if (dn < 28 && !this.urk) { const y = 1 - dn / 30; let v = -.11; if (p.ride) v = p.fly && P.y - p.floor() > 14 ? -.1 : .16 + hz * .05 * y; else if (hz > 3) v = (hz - 2.6) * .17 * (.35 + y); else if (dn < 5.5) v = .13; else if (hz > .4) v = .015; if (G.combat > 0) v += .4; this.ur = clamp(this.ur + v * dt, 0, 1); if (this.ur > .62 && !this.uy) { this.uy = 1; Snd.fx('horse', .6); if (this.st === 'sin') UI.toast('Kulakları dikildi. Dur, sakinleşsinler', 'warn'); } if (this.ur < .3) this.uy = 0; if (this.ur >= 1) { this.urkut(P.x, P.z); this.uy = 0; if (this.st === 'sin' || !this.ilk) { this.ilk = 1; UI.toast('Yılkı ürktü'); } } } else this.ur = Math.max(0, this.ur - dt * .1);
  },
  /* ---------- tutma ---------- */
  get hazir() { const p = G.pl; return !!(this.yk_ && this.dn < 26 && !this.urk && G.S.mount && p.alive && !p.wolf && !p.air && !(G.combat > 0) && !Balik.on && !UI.busy()); },
  get mesgul() { return this.st === 'at' || this.st === 'bin' || this.st === 'diz'; },
  dugme() {
    if (this.mesgul || !this.hazir) return; const p = G.pl; if (this.st !== 'sin') { if (this.d.L.length >= YAGIL) { UI.toast('Ağılın dolu. Önce bir atını yılkıya sal', 'warn'); return; } if (p.ride) p.mount(0); UI.auto(0); G.way = null; this.st = 'sin'; if (this.dn > YKEM) UI.toast('Sinerek yaklaş. Kement ' + Math.round(YKEM) + ' adımdan tutar', 'good'); return; }
    if (this.dn > YKEM) { UI.toast('Biraz daha yaklaş'); return; } this.st = 'at'; this.t = 0; this.h = this.yk_; const Q = this.h.pos; p.ry = Math.atan2(Q.x - p.pos.x, Q.z - p.pos.z); p.vel.set(0, 0, 0); p.play('a2', .72); Snd.fx('swing', .8); if (!this.ip) { this.ip = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 30), 3)), new THREE.LineBasicMaterial({ color: '#ead9b0' })); this.ip.frustumCulled = false; this.hl = new THREE.Mesh(torus(.045, 30), new THREE.MeshLambertMaterial({ color: '#d8c090' })); } G.scene.add(this.ip, this.hl);
  },
  /** ipi elden halkaya çiz */
  ipCiz(H, sar) { const p = G.pl, u = p.body.tipPos ? p.body.tipPos(_yc, .15) : _yc.set(p.pos.x, p.pos.y + 1.5, p.pos.z), A = this.ip.geometry.attributes.position; for (let i = 0; i < 30; i++) { const k = i / 29; A.setXYZ(i, lerp(u.x, H.x, k), lerp(u.y, H.y, k) - Math.sin(k * PI) * sar, lerp(u.z, H.z, k)); } A.needsUpdate = true; },
  ipKal() { this.ip?.removeFromParent(); this.hl?.removeFromParent(); },
  /** oyuncunun yönü bizdeyken: null durur, {x, z} o yana gider; undefined karışma */
  girdi() { if (this.st === 'at' || this.st === 'bin') return null; if (this.st !== 'diz') return undefined; const m = this.gz; return { x: Math.sin(this.ya) * m, z: Math.cos(this.ya) * m }; },
  get hk() { return this.st === 'sin' ? .42 : 1; },
  bindir() {
    const p = G.pl, h = this.h, q = h.q, Q = h.pos; p.pos.set(Q.x, walkH(Q.x, Q.z), Q.z); p.ry = this.ya = h.ry; p.vel.set(0, 0, 0); this.A.splice(this.A.indexOf(h), 1); h.b.dispose(); this.mt = YILB + q.c; G.look(); p.p.mt = 'yb' + q.c; p.setRide(1, 0); p.mb && (p.mb.t = 0); this.ipKal(); this.st = 'diz'; this.t = 0; this.den = 0; this.vel = 0; this.bag = .08; this.itk = 0; this.it = .5; this.gz = .7; this.fz = this.ht = this.hr = 0; this.cd = G.cam.dist; G.cam.dist = Math.min(G.cam.dist, 7.4); this.x0 = Q.x; this.z0 = Q.z; this.zr = .62 + this.puan(q) / 100 * .75 + DON[q.c].n * .07; Snd.fx('horse'); Fx.burst(p.pos, 24, '#c8b89a', { v: 5, solid: 1, a: .4, k: .7, s: .8, flat: 1 }); this.kutu(1); $('#hud').classList.add('dzg'); document.activeElement?.blur?.();
  },
  bitir() { const p = G.pl; this.st = ''; this.h = null; this.mt = undefined; p.sil = null; if (this.cd) { G.cam.dist = this.cd; this.cd = 0; } this.kutu(0); this.bas = 0; $('#hud').classList.remove('dzg'); this.ipKal(); },
  dizgin(dt) {
    const p = G.pl, P = p.pos, z = this.zr; if (!p.alive) { this.bitir(); G.look(); return; } if (UI.cur) return; this.t += dt; p.inv = Math.max(p.inv, .4); G.combat = 0; const k = Input.k, i = clamp((Input.jx || 0) * 1.25 + (k.has('r') || k.has('tr') ? 1 : 0) - (k.has('l') || k.has('tl') ? 1 : 0) + (this.bas || 0), -1, 1);
    if ((this.it -= dt) <= 0) { const o = Math.sign(this.itk) || 1; this.itk = (rnd() < .68 ? -o : o) * (.55 + rnd() * .65); this.it = .75 + rnd() * .8 / z; Snd.fx('hoof'); if (rnd() < .3) Snd.fx('horse', .5); try { navigator.vibrate?.(25); } catch (e) { /* yok */ } }
    const isin = sstep(0, 1.4, this.t); this.vel += (this.itk * z * 2.5 * isin + this.den * 1.1 * z + i * 4.3) * dt; this.vel *= Math.exp(-1.9 * dt); this.den += this.vel * dt; const a = Math.abs(this.den), ic = a < .42; this.bag = clamp(this.bag + (ic ? 1 / (5.6 + z * 3) : a < .75 ? 0 : -.09) * dt, 0, 1);
    /* atın koşusu: çekilen yana kıvrılır, başladığı yerden uzaklaşmaz */
    const dx = this.x0 - P.x, dz = this.z0 - P.z, u = Math.hypot(dx, dz); this.ya += (this.itk * 1.5 + Math.sin(this.t * .9) * .5) * dt; if (u > 17) this.ya += clamp(angDiff(this.ya, Math.atan2(dx, dz)), -2.4, 2.4) * dt * (1.2 + (u - 17) * .25); this.gz = damp(this.gz, .48 + .28 * Math.sin(this.t * 1.7) + .2 * (1 - this.bag), 3, dt);
    /* silkelenme: şaha kalkar, arka ayaklarını savurur ya da sıçrayarak koşar; yoruldukça küçülür */
    const g = 1 - this.bag * .6; if ((this.ht -= dt) <= 0) { const r = rnd(); this.hr = this.t < .6 ? 1 : this.hr ? 0 : r < .42 ? 1 : r < .8 ? 2 : 0; this.hs = this.ht = this.hr === 1 ? 1.15 : this.hr === 2 ? .72 : .5 + rnd() * .6; if (this.hr === 1) Snd.fx('horse', .7); this.in = 0; }
    const hq = 1 - this.ht / this.hs, hv = Math.sin(clamp(hq, 0, 1) * PI), hu = this.hr === 1 ? Math.pow(hv, .7) : hv; this.gz *= this.hr === 1 ? 1 - .8 * hu : 1; this.fz += dt * (7 + z); const zp = Math.max(0, Math.sin(this.fz)), fi = this.hr === 1 ? -.88 * hu * g : this.hr === 2 ? .52 * hu * g : (zp * .16 - .06) * g; p.sil = [fi, this.den * .42 + Math.sin(this.fz * .5) * .05, (fi < 0 ? .64 * Math.sin(-fi) : .43 * Math.sin(fi)) + (this.hr ? 0 : zp * .2 * g), this.hr === 1 ? Math.min(1, hu * 1.3) : this.hr === 2 ? -Math.min(1, hu * 1.3) : 0];
    if (hq > .86 && !this.in && this.hr) { this.in = 1; Fx.burst(P, 14, '#c8b89a', { v: 4, solid: 1, a: .4, k: .7, s: .8, flat: 1 }); Fx.shake = Math.max(Fx.shake, .3 * g); Snd.fx('hoof', 1.4); } if (this.fz % TAU < dt * 8) Snd.fx('hoof', .7);
    const e = this.kt.style; e.setProperty('--d', clamp(this.den, -1, 1).toFixed(3)); e.setProperty('--b', this.bag.toFixed(3)); this.kt.classList.toggle('ici', ic); const y = Math.abs(this.den) > .2 ? -Math.sign(this.den) : 0; if (y !== this.yy) { this.yy = y; this.bL.classList.toggle('on', y < 0); this.bR.classList.toggle('on', y > 0); } if (a >= 1) return this.dus(); if (this.bag >= 1) return this.kazan();
  },
  dus() {
    const p = G.pl, P = p.pos, q = this.h.q, s = Math.sign(this.den); this.bitir(); G.look(); p.setRide(0); p.play('knock', 1.3); p.vy = 5; p.air = 1; p.gr = 0; p.dash = { x: Math.cos(p.ry) * 5 * -s, z: -Math.sin(p.ry) * 5 * -s, t: .35 }; Snd.fx('hit'); Snd.fx('horse'); Fx.shake = Math.max(Fx.shake, .6); const b = new Beast('yb' + q.c, 1); b.root.position.copy(P); G.scene.add(b.root); this.A.push({ q, b, pos: b.root.position, ry: p.ry, v: 9, yr: 1, kac: 1.6 }); this.urkut(P.x, P.z); UI.toast('At seni sırtından attı. Sürü sakinleşince yeniden dene'); G.save();
  },
  kazan() {
    const p = G.pl, q = this.h.q, d = this.d, S = G.S, n = DON[q.c].n, e = this.e, a = { c: q.c, h: q.h, d: q.d, k: q.k, g: q.g, ad: q.ad }; this.bitir(); if (d.e !== e) { d.e = e; d.y = []; } d.y.push(q.i); d.L.push(a); d.t++; const yeni = !(d.m >> q.c & 1); d.m |= 1 << q.c; const i = d.L.length - 1, f = this.fark(i); if (f >= 0 || d.t === 1) { d.s = i; S.mt = YILB + a.c; } G.recalc(); const mk = (S.mt || 0) >= YILB && d.s === i; if (!mk) { p.setRide(0); } else p.setRide(1, 0); G.addXp(Math.round(dkXp(S.lvl, 2 + n))); if (Rehber.acik('gelis')) Gelis.mal(8 + n * 8, 0); UI.banner(DON[a.c].ad + (a.g ? ' aygır' : ' kısrak') + ' senin', a.ad + ' · ' + this.puan(a) + ' puan' + (yeni ? ' · yeni don' : '')); if (!mk) UI.toast(a.ad + ' ağılında bekliyor', 'good'); Snd.fx('win'); Fx.pillar(p.pos, 2, 13, RAR[n].c, 1.6); Fx.burst(p.pos, 60, RAR[n].c, { v: 6, s: .4, life: 1.4, y: 1.2 }); if (n > 2) Net.ev('yt', a.c); Unvan.bak?.(); UI.dirty = 1; G.save(1);
  },
  /** i. at takılsa SG ne kadar değişir */
  fark(i) { const d = this.d; return Rehber.dene(S => { const o = [d.s, S.mt]; d.s = i; S.mt = YILB + d.L[i].c; return () => { d.s = o[0]; S.mt = o[1]; }; }); },
  sec(i) { const d = this.d, p = G.pl; if (!d.L[i]) return; d.s = i; G.S.mt = YILB + d.L[i].c; G.recalc(); if (p.ride) { const f = p.fly; p.setRide(0); p.setRide(1, f); } G.save(1); Snd.fx('horse'); },
  sal(i) { const d = this.d, S = G.S, a = d.L[i]; if (!a) return; const tk = S.mt >= YILB && d.s === i; d.L.splice(i, 1); if (d.s > i) d.s--; d.s = clamp(d.s, 0, Math.max(0, d.L.length - 1)); if (tk) { S.mt = 0; if (G.pl.ride) G.pl.setRide(0); } const y = 10 + Math.round(this.puan(a) / 5) + DON[a.c].n * 12; Gelis.d.yem += y; UI.toast(a.ad + ' yılkıya karıştı: +' + y + ' gök arpası', 'dust'); G.recalc(); G.save(1); },
  esle(i, j) {
    const d = this.d, a = d.L[i], b = d.L[j]; if (!a || !b || i === j || d.tay || Gelis.d.yem < YTARPA) return 0; Gelis.d.yem -= YTARPA; const v = k => { const o = (a[k] + b[k]) / 2, u = Math.max(a[k], b[k]); return Math.round(clamp(o + (rnd() * 26 - 9), 8, Math.min(100, u + 10))); }; let c = rnd() < .5 ? a.c : b.c; if (rnd() < .14) { const W = DON.map(q => Math.sqrt(q.o)), T = W.reduce((x, y) => x + y, 0); let r = rnd() * T; c = 0; while (c < W.length - 1 && (r -= W[c]) > 0) c++; }
    d.tay = { c, h: v('h'), d: v('d'), k: v('k'), g: rnd() < .5 ? 1 : 0, ad: YAD[Math.floor(rnd() * YAD.length)], t: Date.now() + YTAY * 1000 }; Snd.fx('egg'); G.save(1); return 1;
  },
  tayAl() { const d = this.d, t = d.tay; if (!t || t.t > Date.now()) return 0; if (d.L.length >= YAGIL) { UI.toast('Ağılın dolu. Önce bir atını yılkıya sal', 'warn'); return 0; } const yeni = !(d.m >> t.c & 1); d.L.push({ c: t.c, h: t.h, d: t.d, k: t.k, g: t.g, ad: t.ad }); d.m |= 1 << t.c; d.ty++; d.tay = null; UI.banner(t.ad + ' büyüdü', DON[t.c].ad + ' · ' + this.puan(t) + ' puan' + (yeni ? ' · yeni don' : '')); Snd.fx('rare'); Unvan.bak?.(); G.save(1); return 1; },
  /** oyuncuyu sürünün yakınına götür */
  git() { const M = this.merkez(), P = G.pl.pos, a = Math.atan2(P.z - M[1], P.x - M[0]); UI.close(); UI.auto(0); G.way = { x: M[0] + Math.cos(a) * 34, z: M[1] + Math.sin(a) * 34, yl: 1 }; UI.toast('Yılkının yolundasın', 'good'); },
  /* ---------- ekran ---------- */
  dom() {
    const b = this.bt_ = document.createElement('button'); b.id = 'kem'; b.hidden = true; b.type = 'button'; $('#hud').append(b); b.onpointerdown = e => { e.preventDefault(); this.dugme(); }; b.onclick = e => { if (!e.detail) this.dugme(); }; const k = this.kt = document.createElement('div'); k.id = 'dzg'; k.hidden = true; k.innerHTML = '<b>Dizginle</b><span class="dy"><i class="dg"></i><i class="di"></i></span><span class="dq"><u></u></span><button type="button" class="dl" aria-label="Sola yatır">' + ic('oksol') + '</button><button type="button" class="dr" aria-label="Sağa yatır">' + ic('oksag') + '</button>'; $('#hud').append(k); this.bL = $('.dl', k); this.bR = $('.dr', k);
    for (const [e, v] of [[this.bL, -1], [this.bR, 1]]) { e.onpointerdown = q => { q.preventDefault(); e.setPointerCapture?.(q.pointerId); this.bas = v; }; e.onpointerup = e.onpointercancel = e.onlostpointercapture = () => { if (this.bas === v) this.bas = 0; }; }
  },
  kutu(v) { this.kt.hidden = !v; if (v) { this.yy = 9; const s = this.kt.style; s.setProperty('--d', 0); s.setProperty('--b', 0); } },
  adim(dt) {
    if (!this.kt) this.dom(); const p = G.pl, P = p.pos; this.suru(dt);
    if (this.st === 'sin') { if (this.dn > 36 || !p.alive || p.ride || p.wolf || G.combat > 0 || G.auto || G.way || UI.cur) this.st = ''; }
    else if (this.st === 'at') { this.t += dt; const h = this.h, k = clamp((this.t - .22) / .42, 0, 1), Q = h.pos, H = _ya.set(Q.x + Math.sin(h.ry) * .7, Q.y + 1.75, Q.z + Math.cos(h.ry) * .7), u = p.body.tipPos ? p.body.tipPos(_yb, .15) : _yb.set(P.x, P.y + 1.6, P.z), L = this.hl.position; if (!k) { const a = this.t * 24; L.set(P.x + Math.cos(a) * .5, P.y + 2.5, P.z + Math.sin(a) * .5); } else { L.lerpVectors(u, H, k); L.y += Math.sin(k * PI) * 1.7; } this.hl.rotation.set(PI / 2 + Math.sin(this.t * 9) * .3, 0, this.t * 7); this.hl.scale.setScalar(lerp(.62, .34, k)); this.ipCiz(L, .3); if (k > .2) h.tut = 1; if (k >= 1) { h.tut = 1; this.st = 'bin'; this.t = 0; this.p0 = P.clone(); this.urkut(P.x, P.z); Snd.fx('horse'); p.play('jump', .6); } }
    else if (this.st === 'bin') { this.t += dt; const h = this.h, k = clamp(this.t / .62, 0, 1), q = k * k * (3 - 2 * k), Q = h.pos; P.set(lerp(this.p0.x, Q.x, q), lerp(this.p0.y, Q.y + 1.1, q) + Math.sin(k * PI) * 1.7, lerp(this.p0.z, Q.z, q)); p.vy = 0; p.gr = 0; p.ry = Math.atan2(Q.x - this.p0.x, Q.z - this.p0.z); this.hl.position.set(Q.x + Math.sin(h.ry) * .7, Q.y + 1.75, Q.z + Math.cos(h.ry) * .7); this.ipCiz(this.hl.position, .1); if (k >= 1) this.bindir(); }
    else if (this.st === 'diz') this.dizgin(dt);
    if ((this.gt = (this.gt || 0) - dt) <= 0) {
      this.gt = .12; const b = this.bt_, v = this.hazir && !this.mesgul && !(UI.near && this.st !== 'sin'), w = v ? this.st === 'sin' ? this.dn <= YKEM ? 'kem' : 'yak' : 'sin' : ''; if (w !== this.bw) { this.bw = w; b.hidden = !v; if (v) { b.className = w; b.innerHTML = (w === 'sin' ? ic('horse') : smR('kement')) + `<span>${{ sin: 'Sin', yak: 'Yaklaş', kem: 'Kement' }[w]}</span>`; b.setAttribute('aria-label', { sin: 'Yılkıya sinerek yaklaş', yak: 'Daha yakına gel', kem: 'Kement at' }[w]); } } if (v) b.style.setProperty('--u', this.ur.toFixed(2)); if (v && !this.ogr) { this.ogr = 1; if (!this.d.t) UI.toast('Yılkı! Sin, yavaşça yaklaş ve kement at', 'good'); }
      if ((this.nt = (this.nt || 0) - .12) <= 0) { this.nt = 4; const e = this.tur(); if (this.ne !== e) { const ilk = this.ne === undefined; this.ne = e; const N = [0, 1, 2, 3, 4, 5].map(i => this.bilgi(e, i)).filter(q => DON[q.c].n > 2 && !this.yok(e).includes(q.i)); if (N.length && G.S.mount && Takvim.acik('yilki', G.S.lvl > 5)) setTimeout(() => UI.toast('Bozkırda nadir bir at görüldü: ' + DON[N[0].c].ad + ' donlu', 'warn'), ilk ? 9000 : 500); } const t = this.d.tay; if (t && t.t < Date.now() && !this.tb) { this.tb = 1; UI.toast(t.ad + ' büyüdü. Yoldaş sayfasından ağıla al', 'good'); } if (!t) this.tb = 0; }
    }
  },
  isik() { const t = G.S.yk?.tay; return !!t && t.t < Date.now(); },
  harita(g, f, sc, big) { if (ADA.on || ZIN.on || KULE.on || !G.S?.mount) return; const ci = (x, z, r) => { const p = f(x, z); g.fillStyle = '#e9b26a'; g.strokeStyle = 'rgba(40,6,14,.9)'; g.lineWidth = 1.5; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.stroke(); g.fill(); return p; }; if (big || !this.A.length) { const M = this.merkez(); if (big) { const p = ci(M[0], M[1], 9); g.font = '700 25px "Alegreya Sans"'; g.textAlign = 'center'; g.lineWidth = 6; /* bölge adının üstüne binmesin */ const q = f(Math.cos(BIO[1].a) * 190, Math.sin(BIO[1].a) * 190), yk = Math.abs(p[0] - q[0]) < 150 && Math.abs(p[1] - 16 - q[1]) < 52, yy = p[1] + (yk ? 34 : -16); g.strokeText('Yılkı', p[0], yy); g.fillStyle = '#ffe0a8'; g.fillText('Yılkı', p[0], yy); } else if (dist2(G.pl.pos.x, G.pl.pos.z, M[0], M[1]) < 260 && this.bi_ !== 0) ci(M[0], M[1], 3 * sc); } else for (const h of this.A) ci(h.pos.x, h.pos.z, 2.6 * sc); }
};
GL.kement = '<path d="M12 3c5 0 8.5 2 8.5 4.8S17 12.6 12 12.6c-1.6 0-3.1-.2-4.3-.6-.4 2.6-1.7 5.300-4.700 9L1.400 19.700c2.700-3.300 3.900-5.900 4.200-8.600C4.200 10.200 3.500 9.100 3.500 7.800 3.500 5 7 3 12 3zm0 2C8.300 5 5.600 6.300 5.600 7.800c0 .7.600 1.300 1.600 1.800 1.200-.9 2.800-1.400 4.700-1.400v1.600c-1.300 0-2.400.200-3.300.7 1 .2 2.200.3 3.400.3 3.700 0 6.400-1.300 6.400-2.900S15.700 5 12 5z"/>'; GL.oksol = '<path d="M15.500 4 7 12l8.500 8 2-2.200L11.300 12l6.200-5.800z"/>'; GL.oksag = '<path d="M8.500 4 17 12l-8.500 8-2-2.200L12.700 12 6.500 6.200z"/>';

/* ---------- bağlantılar ---------- */
{
  const m = UI.marks; UI.marks = function (g, f, sc, big) { m.call(this, g, f, sc, big); Yilki.harita(g, f, sc, big); };
  const e = G.netEv; G.netEv = function (q, t, a) { if (t === 'yt') { const o = this.others.get(q.id), c = DON[num(a[0], 0, DON.length - 1, 0) | 0]; if (o) UI.chat('', o.name + ' yılkıdan ' + c.ad + ' donlu bir at tuttu', 'sys'); return; } return e.call(this, q, t, a); };
}

/* ---------- ağıl sayfası ---------- */
{
  const Y = PAN.yoldas, bd = Y.body, sg = Y.stage; Y.tabs.push(['agil', 'Ağıl']);
  const secili = U_ => { const L = Yilki.d.L; return clamp(U_.st.at ?? Yilki.d.s, 0, Math.max(0, L.length - 1)); }, cub = (ad, v) => `<div class="atc"><span>${ad}</span><i><u style="width:${v}%"></u></i><b>${v}</b></div>`;
  Y.body = function (U_) {
    if (U_.tab !== 'agil') return bd.call(this, U_); const S = G.S, d = Yilki.d, L = d.L, i = secili(U_), e = Yilki.tur(), M = Yilki.merkez(), P = G.pl.pos, uz = Math.round(dist2(P.x, P.z, M[0], M[1])), kal = Math.ceil(((e + 1) * YPER - Date.now() / 1000) / 60), N = [0, 1, 2, 3, 4, 5].filter(i => !Yilki.yok(e).includes(i)).map(i => Yilki.bilgi(e, i)).sort((a, b) => DON[b.c].n - DON[a.c].n);
    const yl = `<div class="det"><h4>Yılkı Ötüken Bozkırı’nda</h4><p>${N.length ? 'İçinde: ' + [...new Set(N.map(q => q.c))].map(c => `<b style="color:${RAR[DON[c].n].c}">${DON[c].ad}</b>`).join(', ') + '.' : 'Bu yılkıdaki atların hepsini tuttun.'} ${kal} dakika sonra yeni bir sürü iner.</p><div class="row">${S.mount ? `<button class="btn" data-a="ylgit">Yılkıya git</button><span class="cost">${uz} m</span>` : '<span class="note">Önce Tulpar’ı kazan, sonra yılkıdan at tutabilirsin.</span>'}</div></div>`;
    const bolme = k => { const q = L[k]; return q ? `<button class="${k === i ? 'sel' : ''} ${S.mt >= YILB && d.s === k ? 'on' : ''}" data-a="ylbak" data-v="${k}" style="--c:${RAR[DON[q.c].n].c}" aria-label="${esc(q.ad)}"><img alt="" src="${Icon.mob('yb' + q.c)}"><b>${esc(q.ad)}</b><small>${Yilki.puan(q)} puan</small></button>` : `<span class="bos">${ic('horse')}<small>Boş bölme</small></span>`; }, cit = n => `<div class="cit">${Array.from({ length: n }, (_, k) => bolme(k)).join('')}</div>`, sr = N.length ? `<h3>Bugünkü sürü <small class="note">${kal} dakika sonra değişir</small></h3><div class="sru">${N.map(q => `<span style="--c:${RAR[DON[q.c].n].c}"><img alt="" src="${Icon.mob('yb' + q.c)}"><b>${DON[q.c].ad}</b><small>${RAR[DON[q.c].n].ad}</small></span>`).join('')}</div>` : '';
    if (!L.length && !d.tay) return `${cit(4)}<p>Ağılın boş. Yabani atlara sinerek yaklaş, kement at ve sırtında dengede kal. Tuttuğun at bineğin olur.</p>${S.mount ? `<div class="row"><button class="btn gold" data-a="ylgit">Yılkıya git</button><span class="cost">${uz} m</span></div>` : '<p class="note">Önce Tulpar’ı kazan, sonra yılkıdan at tutabilirsin.</p>'}${sr}`;
    const a = L[i], n = a ? DON[a.c].n : 0, tk = a && S.mt >= YILB && d.s === i, f = a && !tk ? Yilki.fark(i) : 0, es = U_.st.es, b = es !== undefined && es !== i ? L[es] : null, yem = Gelis.d.yem, t = d.tay, tk_ = t ? Math.max(0, Math.ceil((t.t - Date.now()) / 60000)) : 0;
    return `${a ? `<h3 style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${esc(a.ad)} ${rarTag(n)}</h3><p class="note">${DON[a.c].ad} donlu ${a.g ? 'aygır' : 'kısrak'}, ${Yilki.puan(a)} puan</p><div class="atcs">${cub('Hız', a.h)}${cub('Dayanıklılık', a.d)}${cub('Kut', a.k)}</div><p style="margin-top:10px">${Guc.kisa(Yilki.katki(a), 9)}</p>
<div class="row">${tk ? '<button class="btn" data-a="bin">Bin ve uç</button>' : `<button class="btn" data-a="ylsec" data-v="${i}">Bineğim bu olsun</button><span class="cost">SG ${f > 0 ? `<b class="up">+${Sg.kisa(f)}</b>` : f < 0 ? `<b class="dn">−${Sg.kisa(-f)}</b>` : 'aynı'}</span>`}${L.length > 1 && !t ? `<button class="btn sec" data-a="yles" data-v="${i}" aria-pressed="${es === i}">${es === i ? 'Eşini seç' : 'Eşle'}</button>` : ''}<button class="btn ${U_.st.sl === i ? 'red' : 'sec'}" data-a="ylsal" data-v="${i}">${U_.st.sl === i ? 'Emin misin?' : 'Yılkıya sal'}</button></div>${b ? `<div class="det"><h4>${esc(b.ad)} ile ${esc(a.ad)}</h4><p>Tay iki saatte büyür. Özellikleri anasıyla babasının ortasından başlar, ikisini de geçebilir. Yedi tayda bir, bambaşka bir donla doğar.</p><div class="row"><button class="btn gold" data-a="yltay" data-v="${es}:${i}" ${yem < YTARPA ? 'disabled' : ''}>Tay iste</button><span class="cost">${YTARPA} gök arpası (sende ${fmt(yem)})</span></div></div>` : ''}` : ''}
${t ? `<div class="det"><h4>Tay: ${esc(t.ad)}</h4><p>${DON[t.c].ad} donlu. ${tk_ ? (tk_ > 59 ? Math.floor(tk_ / 60) + ' saat ' : '') + tk_ % 60 + ' dakika sonra büyüyecek.' : 'Büyüdü, ağıla girmek istiyor.'}</p>${tk_ ? '' : '<div class="row"><button class="btn gold" data-a="yltal">Ağıla al</button></div>'}</div>` : ''}
<h3>Ağıl <small class="note">${L.length} / ${YAGIL}</small></h3>${cit(YAGIL)}${sr}${yl}<h3>Donlar <small class="note">${DON.filter((q, k) => d.m >> k & 1).length} / ${DON.length}</small></h3><p>${DON.map((q, k) => `<span style="${d.m >> k & 1 ? 'color:' + RAR[q.n].c : 'opacity:.5'}">${q.ad}</span>`).join(', ')}</p>`;
  };
  Y.stage = function (U_) { if (U_.tab !== 'agil') { return sg.call(this, U_); } const a = Yilki.d.L[secili(U_)], c = a ? a.c : Yilki.bilgi(Yilki.tur(), 0).c, k = (a ? 'y' : 'yb') + c; return [Stage.mount(k), { h: 3, w: 3.3, c: RAR[DON[c].n].c, yaw: .7 }, a ? a.ad : DON[c].ad, k + (a?.ad || '')]; };
}
Object.assign(ACT, {
  ylgit() { Yilki.git(); }, ylbak(v, U_) { U_.st.at = +v; U_.st.sl = -1; UI.redraw(1); }, ylsec(v) { Yilki.sec(+v); UI.redraw(); }, yles(v, U_) { U_.st.es = U_.st.es === +v ? undefined : +v; UI.redraw(); },
  ylsal(v, U_) { v = +v; if (U_.st.sl !== v) { U_.st.sl = v; UI.redraw(); return; } Yilki.sal(v); U_.st.sl = -1; U_.st.es = U_.st.at = undefined; UI.redraw(1); },
  yltay(v, U_) { const [a, b] = v.split(':').map(Number); if (Yilki.esle(a, b)) { U_.st.es = undefined; UI.toast('Tay yolda. İki saat sonra gel', 'good'); } UI.redraw(); }, yltal() { if (Yilki.tayAl()) UI.redraw(1); }, agil() { UI.open('yoldas'); $('#panel .tabs [data-t="agil"]')?.click(); }
});
UNV.push(
  { k: 'yl1', g: 'etkin', r: 1, ad: 'Kement Atan', s: 'Yılkıdan bir at tut', n: 1, h: S => S.yk?.t || 0, o: { bn: 3, hp: 1 } },
  { k: 'yl2', g: 'etkin', r: 3, ad: 'Yılkı Beyi', s: 'Yılkıdan 15 at tut', n: 15, h: S => S.yk?.t || 0, o: { bn: 6, hp: 4, def: 3 } },
  { k: 'yl3', g: 'etkin', r: 4, ad: 'At Atası', s: 'On donun onunu da ağılına kat', n: 10, h: S => { let n = 0; for (let m = S.yk?.m || 0; m; m >>= 1) n += m & 1; return n; }, o: { bn: 10, atk: 4, crit: 1 } }
);
