'use strict';
/* ==================== KAMERA, GEÇİŞ VE SAHNE ==================== */
/** kritik sönümlü yay. Hedef düz çizgide ilerlerken çözüm tamdır; kare süresi değişse de titremez.
    o[k] değer, o[k+'V'] hız, o[k+'H'] önceki hedef */
function yay(o, k, T, w, dt) {
  const v = k + 'V', h = k + 'H'; if (o[h] === undefined || !Number.isFinite(o[k])) { o[k] = T; o[v] = 0; o[h] = T; return T; } if (!(dt > 0)) return o[k];
  const V = (T - o[h]) / dt, a = o[k] - o[h] + 2 * V / w, b = o[v] - V + w * a, e = Math.exp(-w * dt); o[k] = (a + b * dt) * e + T - 2 * V / w; o[v] = (b - w * (a + b * dt)) * e + V; o[h] = T; return o[k];
}
const _k = new THREE.Vector3(), _k2 = new THREE.Vector3(), yum5 = u => u * u * u * (u * (u * 6 - 15) + 10);

const Kam = {
  y: {}, kn: null, bt: 0,
  /** araya giren iri engel (çadır, kaya) */
  engel(f, sx, sy, sz, D, dt) {
    let d = D, b = 0; for (let i = 1; i <= 6; i++) { const q = D * i / 6, x = f.x + sx * q, z = f.z + sz * q, y = f.y + sy * q; if (Math.hypot(x, z) < Math.min(9.2, govdeR(y) - .4)) { d = Math.min(d, Math.max(1.6, D * (i - 1) / 6)); break; } if ((Kes.D || !Kes.hz || OTG.on) && y < walkH(x, z) + 5 && Main.big(x, z)) { b = Math.max(1.8, D * (i - .8) / 6); break; } }
    this.bt = b ? this.bt + dt : 0; if (b && this.bt > .14) d = Math.min(d, b); if (ZIN.on) for (let i = 1; i <= 16; i++) { const q = D * i / 16; if (!ZIN.icinde(f.x + sx * q, f.z + sz * q)) { d = Math.min(d, Math.max(2.6, D * (i - 1) / 16)); break; } } if (OTG.on && Otag.icde) for (let i = 1; i <= 16; i++) { const q = D * i / 16; if (dist2(f.x + sx * q, f.z + sz * q, OTG.x + OTG.o[0], OTG.z + OTG.o[1]) > OTG.or - .7) { d = Math.min(d, Math.max(3.1, D * (i - 1) / 16)); break; } } return d;
  },
  /** elle yürürken kameranın ardına alma hızı. Yana itince ağır ağır döner, geri itince hiç dönmez: kahraman daire çizmez */
  izle(p) { const a = Input.a, k = [0, 1, 1.7][G.S.opt?.kt ?? 1]; if (a === null || a === undefined || !k) return 0; const c = Math.cos(a), h = Math.hypot(p.vel.x, p.vel.z), q = Math.sin(a) * (c >= 0 ? 1 : Math.max(0, 1 + c * 1.35)); return clamp(-q * h / Math.max(4, G.cam.d) * (p.ride ? .55 : .5) * k, -1.25, 1.25); },
  /** kendiliğinden dönüş: hız sınırlı, yavaş başlar yavaş durur */
  don(dt) {
    const p = G.pl, C = G.cam, P = p.pos, bos = performance.now() - (Input.lookT || 0); let hz = 0;
    if (Kapi.on && Kapi.q && Kapi.st !== 'cik') { const q = Kapi.q.pos; hz = clamp(angDiff(C.yaw, Math.atan2(q.x - P.x, q.z - P.z)) * 2.4, -2.6, 2.6); if (dist2(q.x, q.z, P.x, P.z) < 1.5) hz = 0; }
    else if (Input.on && bos > 1100 && !Sahne.on) { this.dn = 0; hz = p.eng && p.target?.alive && !p.ride ? 0 : this.izle(p); }
    else if (bos > 2200 && !Sahne.on) {
      if ((G.auto || G.way) && p.mv > .3 && !(p.eng && p.target)) { hz = clamp(angDiff(C.yaw, p.ry) * (p.fly ? 1 : .8), -1.05, 1.05); this.dn = 0; }
      else if (p.eng && p.target?.alive && !Input.on && !p.ride) { /* dövüşürken düşman kadrajdan taşarsa kamera ağır ağır ona döner */ const t = p.target.pos, d = angDiff(C.yaw, Math.atan2(t.x - P.x, t.z - P.z)), a = Math.abs(d), L = Rn.h > Rn.w ? .34 : .62; if (a > L) this.dn = 1; else if (a < L * .6) this.dn = 0; if (this.dn) hz = Math.sign(d) * clamp((a - L * .5) * 1.5, 0, 1.15); } else this.dn = 0;
    }
    C.yv = bos < 140 ? 0 : damp(C.yv || 0, hz, hz ? 3 : 5, dt); C.yaw += C.yv * dt; if (C.sz) { C.yaw += C.sz * dt; C.sz *= Math.exp(-dt * 6.5); if (Math.abs(C.sz) < .02) C.sz = 0; }
  },
  /** buradan iki kişi de görünüyor mu: araya direk, çadır, tepe girmesin */
  gorur(x, y, z, P, Q) { if (!COL.free(x, z, .4) || walkH(x, z) > y - .15) return 0; for (const q of [P, Q]) { const l = dist2(x, z, q.x, q.z), n = Math.ceil(l / .3); for (let i = 1; i < n; i++) { const u = i / n; if (l * (1 - u) < .75) break; const X = lerp(x, q.x, u), Z = lerp(z, q.z, u); if (!COL.free(X, Z, .12)) return 0; } } return 1; },
  /** kameranın dibinde duran yavru ya da oyuncu görüntüyü kapatmasın */
  onAc() {
    const c = Rn.cam.position, L = this.giz_ ||= new Set(), kn = this.kn && this.kv, pl = G.pl, bak = (r, p, d) => { if (!r) return; const g = L.has(r), u = Math.hypot(c.x - p.x, c.y - (p.y + .5), c.z - p.z), y = !Sahne.on && !Cine.on && u < (g ? d * 1.25 : d); if (y && !g && r.visible) { L.add(r); } else if (!y && g) { L.delete(r); r.visible = true; } if (L.has(r)) r.visible = false; };
    if (pl.pet) bak(pl.pet.b.root, pl.pet.pos, kn ? 4.4 : 2.3); for (const n of G.npcs) if (n !== this.kn) bak(n.b.root, n.pos, 1.5); for (const o of G.others.values()) if (o.body) bak(o.body.root, o.pos, 1.4); for (const o of G.bots) if (o.body) bak(o.body.root, o.pos, 1.4);
  },
  /** iki kişi konuşurken yandan çekim */
  konus(por) {
    const n = this.kn; if (!n || $('#dlg').hidden) { this.kn = null; return 0; } const P = G.pl.pos, Q = n.pos, dx = Q.x - P.x, dz = Q.z - P.z, l = Math.hypot(dx, dz); if (l > 6 || l < .5) return 0;
    const kn0 = (P, Q, a, b, k) => [P.x - a * 3.4 + b * k * 1.15, y + 2.1, P.z - b * 3.4 - a * k * 1.15], a = dx / l, b = dz / l, y = Math.max(P.y, Q.y), kn = k => por ? [P.x - a * 3.4 * this.kb + b * k * 1.15, y + 2.1, P.z - b * 3.4 * this.kb - a * k * 1.15] : [P.x + dx * .5 + (b * k * (3.7 + l * .4) - a * 1.7) * this.kb, y + 1.75, P.z + dz * .5 - (a * k * (3.7 + l * .4) + b * 1.7) * this.kb];
    if (!this.ks) { this.kb = 1; const c = Rn.cam.position, s = (c.x - P.x) * b - (c.z - P.z) * a >= 0 ? 1 : -1; for (const b of [1, .72, .5]) { this.kb = b; for (const k of [s, -s]) { const [x, , z] = kn(k); if (this.gorur(x, y + 1.75, z, P, Q)) { this.ks = k; break; } } if (this.ks) break; } this.kr = null; if (!this.ks) { /* dar yer: ikisinin çevresinde açık bir nokta ara */ const mx = (P.x + Q.x) / 2, mz = (P.z + Q.z) / 2, a0 = por ? Math.atan2(P.x - Q.x, P.z - Q.z) : Math.atan2(c.x - mx, c.z - mz); for (const r of [4.2, 3.2, 2.5]) { for (let i = por ? 1 : 0; i < 12 && !this.kr; i++) { const q = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * PI / 6, x = mx + Math.sin(q) * r, z = mz + Math.cos(q) * r; if (this.gorur(x, y + 1.75, z, P, Q)) this.kr = [x, z]; } if (this.kr) break; } if (!this.kr) { this.kn = null; return 0; } this.ks = 1; } }
    if (this.kr) { Rn.cam.position.set(this.kr[0], y + 1.9, this.kr[1]); _k2.set((P.x + Q.x) / 2, y + (por ? .5 : .28), (P.z + Q.z) / 2); return 1; }
    let q = kn(this.ks); const c = Rn.cam, ky = por && this.ky ? 1 : 0; if (this.kz !== ky) { this.kz = ky; this.k_ = null; this.kyok = 0; if (ky) { const u = kn0(Q, P, -a, -b, -this.ks); if (!this.gorur(u[0], y + 1.75, u[2], P, Q)) this.kyok = 1; } } if (ky && !this.kyok) { q = kn0(Q, P, -a, -b, -this.ks); c.position.set(q[0], q[1] - .35, q[2]); _k2.set(lerp(Q.x, P.x, .8), y + .35, lerp(Q.z, P.z, .8)); return 1; } c.position.set(q[0], q[1] + Math.sin(G.now * .35) * .04, q[2]); if (por) _k2.set(lerp(P.x, Q.x, .8), y + .15, lerp(P.z, Q.z, .8)); else _k2.set(P.x + dx * .52, y + .28, P.z + dz * .52); return 1;
  },
  /** o anki kareden yumuşakça yeni kadraja geç: konum ile bakılan nokta birlikte kayar */
  kar(D = .8) { const s = this.son_; if (s) this.k_ = { t: 0, D, p: s.p.clone(), l: s.l.clone() }; },
  /** L: yeni kadrajın baktığı nokta */
  karis(dt, L) { const k = this.k_, c = Rn.cam, s = this.son_ ||= { p: new THREE.Vector3(), l: new THREE.Vector3() }; _k.copy(L); if (k) { k.t += dt; const u = clamp(k.t / k.D, 0, 1), e = yum5(u); c.position.lerpVectors(k.p, c.position, e); _k.lerpVectors(k.l, L, e); if (u >= 1) this.k_ = null; } c.lookAt(_k); s.p.copy(c.position); s.l.copy(_k); },
  adim(dt) {
    const p = G.pl, C = G.cam, c = Rn.cam, P = p.pos, por = Rn.h > Rn.w, Y = this.y, f = C.f || (C.f = P.clone()); if (Cine.on) return Cine.step(dt); if (Foto.on) return Foto.kare(dt); const s = C.snap; C.snap = 0;
    if (s) { this.k_ = null; this.bt = 0; C.yv = 0; for (const k in Y) delete Y[k]; if (Rn.kap > .5 && !Main.calm && !Serin.on) { const ic = ZIN.on || KULE.on; this.gel = { t: 0, D: 1.9, d: ic ? 3 : por ? 8 : 10, p: ic ? .16 : .34, y: (rnd() < .5 ? -1 : 1) * (ic ? .5 : .85) }; } else this.gel = null; }
    if (Sahne.on) return Sahne.kare(dt);
    if (Kapi.cm) { const q = Kapi.cm; c.position.set(q.x, q.y, q.z); this.kc = 1; C.snap = 1; _v.set(P.x, P.y + (p.yo || 0) + 1.35, P.z); if (s) this.lk = _v.clone(); this.lk.lerp(_v, 1 - Math.exp(-9 * dt)); this.karis(dt, this.lk); this.fv = por ? 58 : 46; if (c.fov !== this.fv) { c.fov = this.fv; c.updateProjectionMatrix(); } return; }
    if (this.kc) { this.kc = 0; const q = c.position, a = angDiff(C.yaw, Math.atan2(P.x - q.x, P.z - q.z)); this.gel = { t: 0, D: 1.25, y: a, p: 0, d: 0, yum: 1 }; this.kar(.6); }
    this.don(dt); if (this.kn) { if (this.konus(por)) { if (!this.kv) { this.kv = 1; this.kz = 0; this.kar(.75); document.body.classList.add('kns'); } this.karis(dt, _k2); return this.fov(por ? 54 : 42, dt); } } if (this.kv) { this.kv = 0; this.kar(.8); document.body.classList.remove('kns'); }
    const el = p.target?.el && p.target.alive && p.target.pos.distanceTo(P) < 18, boss = G.bos(45), D = C.dist * (por ? .94 : Rn.h < 560 ? .92 : .95) + (p.eng && !p.ride ? 1.3 : 0) + (C.dl || 0) * 1.6 + (p.fly ? 3.2 : p.ride ? 2.6 : 0) + (boss ? (por ? 4.5 : 3.8) : 0) + (p.wolf ? 1.5 : 0) + (el ? 2.5 : 0);
    C.dl = damp(C.dl || 0, p.dal ? 1 : 0, p.dal ? 2.2 : 5, dt); const w = 13, gy = P.y + (p.yo || 0), up = (p.ride ? 2.35 : p.wolf ? 1.6 : 1.5) + (boss ? Math.min(3.4, boss.h * (por ? .5 : .32)) : el ? Math.min(1.8, p.target.h * .3) : 0);
    /* yay geriden gelir; hızının payı eklenince kahraman koşarken de ekranın ortasında kalır */ f.x = yay(Y, 'x', P.x, w, dt) + Y.xV * 2 / w; f.z = yay(Y, 'z', P.z, w, dt) + Y.zV * 2 / w; f.y = yay(Y, 'y', gy, 11 + 34 * C.dl, dt) + Y.yV * (C.ya = damp(C.ya || 0, p.gr ? .05 : .13, 8, dt)) * (1 - C.dl) + yay(Y, 'up', up, 4.2, dt); C.d = yay(Y, 'd', D, 3, dt);
    { const pt = C.pitch + C.dl * Math.max(0, .62 - C.pitch); C.pt = s ? pt : damp(C.pt ?? pt, pt, 22, dt); } C.yw = s ? C.yaw : angDamp(C.yw ?? C.yaw, C.yaw, 22, dt); let ga = 0, gp = 0, gd = 0; const g_ = this.gel; if (g_) { g_.t += dt; const u = clamp(g_.t / g_.D, 0, 1), e = g_.yum ? 1 - yum5(u) : (1 - u) ** 3 * (1 + 3 * u * .6); ga = g_.y * e; gp = g_.p * e; gd = g_.d * e; if (u >= 1) this.gel = null; } else if (Rn.black_ && !Main.calm) gd = Rn.kap * Rn.kap * 3.5;
    /* arada tepe varsa kamera üstünden bakar */ { let pn = 0; if (!ADA.on && !ZIN.on && !Yel.ust(P)) { const q0 = Math.cos(C.pt), a = -Math.sin(C.yw), b = -Math.cos(C.yw); for (let i = 2; i <= 9; i++) { const q = C.d * i / 9 * q0, x = f.x + a * q, z = f.z + b * q; if (Math.hypot(x, z) < W.R) pn = Math.max(pn, Math.atan2(groundH(x, z) + .5 - f.y, q) - C.pt); } } pn = Math.min(pn, Math.max(0, 1.25 - C.pt)); C.pe = yay(Y, 'pe', pn, pn > (Y.pe || 0) ? 7 : 2.6, dt); }
    const ptt = Math.min(1.45, C.pt + C.pe + gp), yw = C.gy = C.yw + ga, cp = Math.cos(ptt), sp = Math.sin(ptt), sx = -Math.sin(yw) * cp, sz = -Math.cos(yw) * cp, D1 = C.d + gd; let d = this.engel(f, sx, sp, sz, D1, dt); C.dd = s ? d : damp(C.dd ?? d, d, d < (C.dd ?? d) - .05 ? 11 : 4, dt); if (g_ && d === D1) C.dd = d; C.kick = Math.max(0, (C.kick || 0) - dt * 4.5); d = C.dd * (1 - (Main.calm ? 0 : C.kick * C.kick) * .05);
    c.position.set(f.x + sx * d, f.y + sp * d, f.z + sz * d); const R = Math.hypot(c.position.x, c.position.z); if (R < W.R + 30) { const x = c.position.x, z = c.position.z, g = groundH(x, z) + .45, q = Math.max(0, walkH(x, z) + .45 - c.position.y); if (s) C.kal = q; C.kal = damp(C.kal || 0, q, q > (C.kal || 0) ? 9 : 3, dt); c.position.y += C.kal; if (c.position.y < g) c.position.y = g; } else { C.kal = 0; if (ADA.on && ADA.ic(c.position.x, c.position.z)) c.position.y = Math.max(c.position.y, ADA.h(c.position.x, c.position.z) + .5); if (OTE.on) { const e = OTE.par(c.position.x, c.position.z); if (e.d < 1.5) c.position.y = Math.max(c.position.y, OTE.y + e.h + .5); } else if (OTG.on && OTG.ic(c.position.x, c.position.z)) c.position.y = Math.max(c.position.y, OTG.h(c.position.x, c.position.z) + .45); } _v.set(f.x, f.y + (por ? .1 : .25), f.z); this.karis(dt, _v);
    const q = Math.min(Fx.shake, 1.1) * Rahat.sar(); if (q > .03 && !Main.calm) { const t = U.uTime.value * 30, a = q * q * .42 + q * .06; c.position.x += Math.sin(t * 1.3) * a; c.position.y += Math.sin(t * 1.7 + 1) * a; c.rotateZ(Math.sin(t) * a * .03); }
    this.fov((por ? 68 : 55) + (p.fly ? clamp(p.mv, 0, 1.2) * 6 : p.ride ? sstep(.5, 1.2, p.mv) * 4 : (p.dep > .4 ? (p.dep - .4) * 7 : 0) - (G.ws > 0 && !Main.calm ? 7 : 0)), dt);
  },
  fov(v, dt) { const c = Rn.cam; v = damp(this.fv ?? v, v, 3.2, dt); this.fv = v; if (Math.abs(v - c.fov) > .02) { c.fov = v; c.updateProjectionMatrix(); } }
};

/* ---------- araya giren kaya, çadır, kök ve iri yaratık ---------- */
const Kes = {
  M: new Map(), L: new Set(), k: 0, t: 0, n: 0, hz: 0,
  /** dünyanın malzemeleri ve açılan eşleri; ilk saniyelerde arka planda derlenir */
  kur() {
    if (this.hz || !World.pm || !Orman.tur.length) return; this.hz = 1; const T = new Set([World.pm, World.kilimMat, Cvr.mat]); for (const L of World.lodlar) if (L.m.parent && World.trunk && L.m.parent === World.trunk) T.add(L.m.material); this.K = [];
    for (const t of Orman.tur) if (t.o.d0 && !t.k.startsWith('peri')) for (const p of t.P) if (p[0].gol && p[0].material.type === 'MeshLambertMaterial' && !/gor|leaf/.test(PATCH.get(p[0].material)?.key || 'leaf')) { this.K.push(p[0]); T.add(p[0].material); }
    const D = []; for (const m of T) { const v = kesik(m); if (!v) continue; this.M.set(m, v); for (const im of new Set([this.K.some(q => q.material === m), World.lodlar.some(q => q.m.material === m)].map((x, i) => x ? i : -1))) { if (im < 0) continue; const src = im ? World.lodlar.find(q => q.m.material === m).m : this.K.find(q => q.material === m), g = new THREE.BufferGeometry(); for (const k in src.geometry.attributes) { const a = src.geometry.attributes[k], b = new THREE.BufferAttribute(new a.array.constructor(3 * a.itemSize), a.itemSize, a.normalized); g.setAttribute(k, b); } const q = im ? new THREE.Mesh(g, v) : new THREE.InstancedMesh(g, v, 1); q.frustumCulled = false; q.receiveShadow = true; Rn.scene.add(q); D.push(Derle.ekle(q)); } }
    this.D = D;
  },
  hazir() { if (!this.D) return !!this.hz; if (this.D.every(m => m.layers.mask)) { for (const m of this.D) { m.removeFromParent(); m.geometry.dispose(); } this.D = null; return true; } return false; },
  /** kameradan oyuncuya uzanan çizgiyi kesen, belden yukarı bir şey var mı */
  arada(c, P) {
    const X = P.x - c.x, Y = P.y + 1.3 - c.y, Z = P.z - c.z, l = Math.hypot(X, Y, Z); if (l < 2 || l > 34) return 0; const n = Math.ceil(l / .45);
    for (let i = 1; i < n; i++) { const u = i / n; if (l * (1 - u) < .9) break; const x = c.x + X * u, y = c.y + Y * u, z = c.z + Z * u; if (Math.abs(x) < 73 && Math.abs(z) < 73 && rootH(x, z) > y - .2) return 1; const L = COL.cell(x, z); if (L) for (let j = 0; j < L.length; j += 5) { if (L[j + 2] < .8 || L[j + 3] < y || L[j + 3] < -1e8) continue; if (dist2(x, z, L[j], L[j + 1]) > L[j + 2] + .35) continue; const h = L[j + 4]; if (h && h.h(x, z) < y - .25 && h.h(x, z) > -50) continue; return 1; } } return 0;
  },
  tak(m, on) { const a = m.userData.km_ || m.material, v = this.M.get(a); if (!v) return; if (on) { m.userData.km_ = a; m.material = v; this.L.add(m); } else { m.material = a; m.userData.km_ = null; this.L.delete(m); } },
  adim(dt) {
    const c = Rn.cam.position, P = G.pl.pos; if (!this.hz) { if ((this.bk = (this.bk || 0) + dt) > 2.5) this.kur(); return; } if (this.D && !this.hazir()) return;
    if (++this.n % 3 === 0) this.t = !Cine.on && !Kapi.cm && this.arada(c, P) ? .3 : this.t - dt * 3; const h = this.t > 0 ? 1 : 0; this.k = damp(this.k, h, h ? 9 : 5, dt); if (this.k < .02 && !h) { this.k = 0; for (const m of [...this.L]) this.tak(m, 0); U.uKes.value = 0; return; }
    U.uKes.value = this.k; if (this.n % 6 && this.L.size) return; for (const m of this.K) if (!this.L.has(m)) this.tak(m, 1);
    const X = P.x - c.x, Y = P.y + 1.3 - c.y, Z = P.z - c.z, q = X * X + Y * Y + Z * Z || 1; for (const L of World.lodlar) { const a = L.m.userData.km_ || L.m.material; if (!this.M.has(a)) continue; const u = clamp(((L.c.x - c.x) * X + (L.c.y - c.y) * Y + (L.c.z - c.z) * Z) / q, 0, 1), d = Math.hypot(c.x + X * u - L.c.x, c.y + Y * u - L.c.y, c.z + Z * u - L.c.z), on = d < L.r + 2.4; if (on !== this.L.has(L.m)) this.tak(L.m, on); }
  },
  /** kamerayla oyuncunun arasında kalan iri yaratık yarı saydam olur */
  canli(dt) {
    const c = Rn.cam.position, P = G.pl.pos, X = P.x - c.x, Y = P.y + 1.2 - c.y, Z = P.z - c.z, q = X * X + Y * Y + Z * Z || 1, bak = f => {
      const e = f.b?.u?.uDis; if (!e) return; let h = 0; if (f.alive && f.r > .7 && !Cine.on && !Sahne.on) { const y0 = f.pos.y + (f.h || 2) * .5, u = ((f.pos.x - c.x) * X + (y0 - c.y) * Y + (f.pos.z - c.z) * Z) / q; if (u > -.05 && u < .93) { const d = Math.hypot(c.x + X * u - f.pos.x, c.z + Z * u - f.pos.z), y = c.y + Y * u - f.pos.y; if (d < f.r * 1.15 + .3 && y < (f.h || 2) * 1.12 && y > -.5) h = .82; } }
      if (!h && !f.say_) return; f.say_ = damp(f.say_ || 0, h, h ? 7 : 5, dt); if (f.say_ < .02 && !h) f.say_ = 0; if (e.value <= 0) e.value = f.alive ? -f.say_ : 0;
    }; for (const m of G.mobs) bak(m); if (G.boss) bak(G.boss);
  }
};

/* ---------- sahne: kısa, geçilebilir çekimler ---------- */
const Sahne = {
  on: 0, gor: new Set(),
  /** K: [{t, p:[başlangıç, bitiş] kamera, b:[başlangıç, bitiş] bakış, f: açı, ad, alt, kim, soz, an}]. son: bitince. o.gec: ilk kareye yumuşak geç */
  oyna(K, son, o = {}) {
    if (this.on || Cine.on || !G.started || !G.pl.alive || Serin.on) { son?.(); return 0; } if (Main.calm) { for (const k of K) { k.an?.(); if (k.ad) UI.banner(k.ad, k.alt || ''); } son?.(); return 0; }
    this.on = 1; this.K = K; this.i = -1; this.son_ = son; this.o = o; UI.close(); Input.k.clear(); G.pl.vel.set(0, 0, 0); document.body.classList.add('shn'); const e = this.el ||= this.kur(); e.hidden = false; void e.offsetWidth; e.classList.add('ac'); if (o.gec) Kam.kar(o.gec); else Kam.k_ = null; this.sira(); return 1;
  },
  kur() { const e = document.createElement('div'); e.id = 'sahne'; e.hidden = true; e.innerHTML = `<i></i><i></i><div class="sb"><h2></h2><small></small></div><div class="sz"><b></b><p></p></div><button type="button">${_t('v2nuiai', 'Geç')}</button>`; document.body.append(e); e.onclick = v => v.target.closest('button') ? this.bitir() : this.t > .5 && this.sira(); return e; },
  sira() {
    const k = this.K[++this.i]; if (!k) return this.bitir(); this.t = 0; const e = this.el, sb = $('.sb', e), sz = $('.sz', e); if (k.ad !== undefined) { sb.className = 'sb'; void sb.offsetWidth; if (k.ad) { $('h2', sb).textContent = k.ad; $('small', sb).textContent = k.alt || ''; sb.className = 'sb ac ' + (k.sn || ''); } } sz.className = 'sz'; if (k.soz) { void sz.offsetWidth; $('b', sz).textContent = k.kim || ''; $('p', sz).textContent = k.soz; sz.className = 'sz ac'; } if (k.kes && this.i) Kam.k_ = null; else if (this.i && k.p) Kam.kar(k.gec || .9); k.an?.();
  },
  kare(dt) {
    const k = this.K[this.i]; if (!k) return; this.t += dt; G.pl.inv = Math.max(G.pl.inv, .4); const u = clamp(this.t / k.t, 0, 1), e = k.dz ? u : u * u * (3 - 2 * u), al = v => typeof v === 'function' ? v() : v, c = Rn.cam; if (k.p) { const a = al(k.p[0]), b = al(k.p[1] || k.p[0]), m = al(k.b[0]), n = al(k.b[1] || k.b[0]); c.position.lerpVectors(a, b, e); const x = c.position.x, z = c.position.z, g = (Math.hypot(x, z) < W.R + 20 || ADA.on || ZIN.on || KULE.on ? walkH(x, z) : -99) + .5; if (c.position.y < g) c.position.y = g; _v.lerpVectors(m, n, e); Kam.karis(dt, _v); }
    if (Fx.shake > .03) { const t = U.uTime.value * 30, a = Math.min(1, Fx.shake) * .16 * Rahat.sar(); c.position.x += Math.sin(t * 1.3) * a; c.position.y += Math.sin(t * 1.7) * a; } Kam.fov((k.f || 50) * (Rn.h > Rn.w ? 1.32 : 1), dt); if (this.t >= k.t) this.sira();
  },
  bitir() { if (!this.on) return; this.on = 0; const e = this.el; for (let i = this.i + 1; i < this.K.length; i++) if (this.K[i].sart) this.K[i].an?.(); e.classList.remove('ac'); $('.sz', e).className = 'sz'; $('.sb', e).className = 'sb'; document.body.classList.remove('shn'); setTimeout(() => { if (!this.on) e.hidden = true; }, 420); for (const k in Kam.y) delete Kam.y[k]; Kam.gel = null; Kam.kar(1); const s = this.son_; this.son_ = null; s?.(); },
  /** boss ilk kez karşına çıkınca: alttan bakış, kükreme, geri çekilme */
  boss(b) {
    const k = (b.zin ? 'z' : b.ada ? 'a' : 'd') + b.k; if (this.gor.has(k)) return; this.gor.add(k); if (this.on || Cine.on || UI.mesgul() || !b.b.ready || G.pl.fly || G.pl.pos.distanceTo(b.pos) > 42) return; const P = G.pl.pos, B = b.pos, h = b.h, a = Math.atan2(P.x - B.x, P.z - B.z), por = Rn.h > Rn.w, m = por ? 1.35 : 1, at = (q, d, y) => V3(B.x + Math.sin(a + q) * d, B.y + y, B.z + Math.cos(a + q) * d); b.cd = Math.max(b.cd, 4.2); b.busy = Math.max(b.busy || 0, 2.4); b.ry = a; b.b.play('cast', 1.7);
    this.oyna([{ t: 1.5, p: [at(.55, h * 1.25 * m, h * .22), at(.38, h * 1.05 * m, h * .3)], b: [V3(B.x, B.y + h * .62, B.z), V3(B.x, B.y + h * .7, B.z)], f: 46, ad: b.name, alt: b.B.un || '', sn: 'bsk', an: () => { Snd.fx('roar'); Fx.shake = .7; } }, { t: 1.3, gec: .8, p: [at(-.3, h * 1.9 * m, h * .8), at(-.12, h * 2.2 * m, h * .95)], b: [V3(B.x, B.y + h * .5, B.z), V3(B.x, B.y + h * .42, B.z)], f: 50 }], null, { gec: .45 });
  }
};

/* ---------- son darbe: boss yıkılırken zaman ağırlaşır, kamera yıkılışın çevresini dolanır ---------- */
const Son = {
  on: 0, t: 0, L: 1, gor: new Map(), sira: [], bn: [],
  /** zamanın hızı: darbede neredeyse durur, yıkılırken ağır akar, sonunda açılır. t: geçen gerçek süre, L: uzunluk çarpanı */
  hiz(t) { return t < .8 ? .05 : t < 3 ? lerp(.05, .46, sstep(.8, 1.5, t)) : lerp(.46, 1, sstep(3, 3.9, t)); },
  zaman(dt) { if (!Sahne.on) { this.on = 0; return 1; } this.t += dt; return this.hiz(this.t / this.L); },
  uygun(b) { const p = G.pl; return G.S.opt?.sd !== 0 && !this.on && b.mineF > .002 && p.alive && !p.fly && b.b.ready && !Sahne.on && !Cine.on && !Main.calm && !Serin.on && !UI.mesgul() && dist2(b.pos.x, b.pos.z, p.pos.x, p.pos.z) < 34; },
  /** ödül hemen verilir ve kaydedilir; yalnız başlık yazısı çekimin sonuna saklanır */
  dar(b) {
    if (!this.uygun(b)) { b.dustu(); return; } this.on = 1; this.t = 0; this.bn = []; b.dustu(); if (Sahne.on) { this.bit(); return; } /* bossun kendi yazısı çekimin başlığı olur, ötekiler (seviye, kitap) sonraya kalır */ const y = this.bn.splice(Math.max(0, this.bn.findIndex(q => q[0].includes(b.name) || q[2] === 'boss')), 1)[0];
    const p = G.pl, P = p.pos.clone(), B = b.pos.clone(), h = clamp(b.h || 3, 2, 13), a = Math.atan2(P.x - B.x, P.z - B.z), D = Math.max(2.5, dist2(P.x, P.z, B.x, B.z)), m = Rn.h > Rn.w ? 1.34 : 1, r0 = Math.max(h * 1.05, (b.r || 2) + 3.4) * m, C = b.col || b.B?.c || '#ffb04a', id = b.name + gunK(), kisa = this.gor.has(id); this.gor.set(id, 1); this.L = kisa ? .62 : 1; const L = this.L;
    const at = (q, d, yk) => V3(B.x + Math.sin(a + q) * d, B.y + yk, B.z + Math.cos(a + q) * d), u = () => clamp(Sahne.t / (Sahne.K[Sahne.i]?.t || 1), 0, 1), bk = k => () => V3(B.x, B.y + h * k(u()), B.z), yn = rnd() < .5 ? 1 : -1;
    const son = () => { this.bit(); const q = this.sira.shift(); if (q) Sahne.oyna(...q); };
    const K = [
      { t: .95 * L, p: [() => at(yn * lerp(.95, .72, u()), r0 * lerp(.92, .80, u()), h * lerp(.14, .22, u()))], b: [bk(e => .56 + .06 * e)], f: 44, an: () => { b.b.flash(1, '#fff4dc'); Fx.ring(B, h * 1.2, C, .8, .2); Fx.burst(V3(B.x, B.y + h * .55, B.z), 60, C, { v: 9, s: .5, y: .2 }); Fx.burst(V3(B.x, B.y + h * .55, B.z), 26, '#ffffff', { v: 12, s: .25 }); Fx.shake = 1.1; Snd.fx('boom', 1); Titre.ver(90, 0); } },
      { t: 2.15 * L, p: [() => { const e = u(), q = e * e * (3 - 2 * e); return at(yn * lerp(.72, -.62, q), r0 * lerp(.80, 1.12, q), h * lerp(.22, .62, q)); }], b: [bk(e => lerp(.62, .22, e * e))], f: 48, gec: .5, an: () => { Snd.fx('drum', .8); } },
      { t: 1.35 * L, p: [() => { const e = u(); return at(yn * lerp(-.30, -.16, e), D + lerp(3.2, 4.4, e) * m, lerp(1.5, 2.3, e)); }], b: [bk(e => lerp(.30, .22, e))], f: 50, gec: .7, ad: y?.[0] || _t('w24547a', '{0} yıkıldı', b.name), alt: y?.[1] || '', sn: 'bsk', sart: 0, an: () => { Snd.fx('win', .8); if (p.alive && !p.ride) p.play('roar', 1.6); } }
    ]; p.ry = Math.atan2(B.x - P.x, B.z - P.z); p.target = null; if (!Sahne.oyna(K, son, { gec: .18 })) { this.bit(); y && UI.banner(...y); }
  },
  bit() { this.on = 0; for (const q of this.bn.splice(0)) UI.banner(...q); }
};
{ const o = UI.banner; UI.banner = function (...a) { if (Son.on) { Son.bn.push(a); return; } return o.apply(this, a); }; }
{ const o = G.egg; G.egg = function (ac, yum) { if (!ac && Sahne.on) { setTimeout(() => this.egg(ac, yum), 500); return; } return o.call(this, ac, yum); }; }
{ const o = Sahne.oyna; Sahne.oyna = function (K, son, q) { if (this.on && Son.on) { Son.sira.push([K, son, q]); return 1; } return o.call(this, K, son, q); }; }
{ const busy = UI.busy; UI.busy = function () { return Sahne.on || busy.call(this); }; const dir = Input.dir; Input.dir = function () { return Sahne.on ? (this.on = false, null) : dir.call(this); }; const talk = UI.talk; UI.talk = function (k) { const n = G.npcs.find(x => x.k === k), acik = !this.busy(); talk.call(this, k); if (n && acik && !$('#dlg').hidden && G.pl.pos.distanceTo(n.pos) < 6) { Kam.kn = n; Kam.ks = 0; G.pl.ry = Math.atan2(n.pos.x - G.pl.pos.x, n.pos.z - G.pl.pos.z); } }; }
