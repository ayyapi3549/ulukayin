'use strict';
/* ==================== DÜŞMANLAR ==================== */
/* Sürü yuvaları tohumdan üretilir; herkes aynı dünyayı görür.
   İlk vuran ya da kovalanan oyuncu canavarın "sahibi" olur, benzetimini o yürütür ve yayar. */
const Slots = [];
function makeSlots() {
  const r = mulberry(777); for (const o of Otlak.liste()) { const k = o.k; for (let i = 0; i < Otlak.n; i++) { const [x, z] = Otlak.yer(o, i, r), e = i >= Otlak.n - 2 && MOBES[k] || k; Slots.push({ id: o.bi + '.' + o.i + '.' + i, k: e, bi: o.bi, o, iri: i === 0 && MOB[k].lv > 2 ? 1 : 0, lv: MOB[k].lv + Math.floor(r() * 2), x, z, dead: 0, m: null, s: r() * 100 }); } }
}
/* Kalabalıkta ayrı ayrı x/z hücrelerinin bitlerini kesiştir. Bit sırası, G.mobs
   sırasıdır. İtilen yaratık hücre değiştirirse kalan adaylar yeni yerde aranır. */
const MobAlan = {
  sira: 0, n: 0, tablo: new Uint32Array(0),
  kur(L) {
    this.n = 0;
    if (L.length < 48) return;
    let r = .15;
    for (let i = 0; i < L.length; i++) if (L[i].alive && L[i].r > r) r = L[i].r;
    // Büyük sürüde daha dar hücreler kullan. Her canlının kapsadığı komşu sayısı
    // en büyük rakiple de temas edebileceği uzaklığa göre değişir.
    this.maxR = r;
    this.oran = (L.length >= 128 ? 3 : 1) / (r * 1.70001);
    const w = this.w = (L.length + 31) >>> 5;
    if (this.tablo.length < 256 * w) this.tablo = new Uint32Array(256 * w);
    else this.tablo.fill(0, 0, 256 * w);
    this.n = L.length;
    for (let i = 0; i < L.length; i++) if (L[i].alive) this.ekle(L[i], i);
  },
  // Hücre numaralarının farkı en fazla ceil(temas uzaklığı / hücre genişliği).
  // En büyük canlı için bile iki yönde en çok üçer hücre gerekir.
  // Mod 128 çakışması yalnızca fazladan kontrol getirir.
  ekle(m, i) {
    const x = Math.floor(m.pos.x * this.oran), z = Math.floor(m.pos.z * this.oran);
    m.huX = x; m.huZ = z;
    const a = this.tablo, w = this.w, bit = 1 << i, s = i >>> 5;
    const pay = Math.ceil((m.r + this.maxR) * .85 * this.oran);
    for (let j = -pay; j <= pay; j++) {
      a[((x + j) & 127) * w + s] |= bit;
      a[(128 + ((z + j) & 127)) * w + s] |= bit;
    }
  },
  it(m, o) {
    if (o === m || !o.alive) return false;
    const P = m.pos, dx = P.x - o.pos.x, dz = P.z - o.pos.z, r = (m.r + o.r) * .85;
    // Yarıçap dışındaki adayları tek karşılaştırmada ele. Sınırda eski hassas hesabı koru.
    if (dx * dx + dz * dz > r * r * 1.00000000000001) return false;
    const q = Math.hypot(dx, dz);
    if (q < r && q > .01) {
      P.x += dx / q * (r - q) * .3; P.z += dz / q * (r - q) * .3;
      return true;
    }
    return false;
  },
  ayir(m, L) {
    // Sondan silinen ölüler dizinleri kaydırır. Bu adımın bitleri ilk sırayı gösterir.
    if (this.ilkListe && L.length === this.kalan) L = this.ilkListe;
    if (!this.n || L.length !== this.n) {
      for (let j = 0; j < L.length; j++) this.it(m, L[j]);
      return;
    }
    const a = this.tablo, w = this.w, P = m.pos, k = this.oran;
    let x = (Math.floor(P.x * k) & 127) * w, z = (128 + (Math.floor(P.z * k) & 127)) * w;
    for (let j = 0; j < w; j++) {
      let bits = a[x + j] & a[z + j];
      while (bits) {
        const bit = bits & -bits;
        bits ^= bit;
        if (!this.it(m, L[(j << 5) + 31 - Math.clz32(bit)])) continue;
        const nx = (Math.floor(P.x * k) & 127) * w, nz = (128 + (Math.floor(P.z * k) & 127)) * w;
        if (x !== nx || z !== nz) {
          x = nx; z = nz; bits = a[x + j] & a[z + j] & (-bit << 1);
        }
      }
    }
  },
  adim(L, dt) {
    this.kur(L);
    this.kalan = L.length;
    try {
      for (let i = L.length - 1; i >= 0; i--) {
        const m = L[i];
        if (!m.update(dt)) {
          if (m.slot) m.slot.m = null;
          if (m.alive || L.length !== this.kalan) this.n = 0;
          if (this.n && i && !this.ilkListe) this.ilkListe = L.slice();
          L.splice(i, 1);
          this.kalan--;
        } else if (this.n && m.alive && (m.huX !== Math.floor(m.pos.x * this.oran) || m.huZ !== Math.floor(m.pos.z * this.oran))) {
          // Ağ konumları ve oda sınırları dahil, son konumu önceki sıradakilere de bildir.
          this.ekle(m, i);
        }
      }
    } finally { this.n = 0; this.ilkListe = null; }
  }
};

class Mob {
  constructor(o) {
    const M = this.M = MOB[o.k]; this.k = o.k; this.slot = o.slot || null; this.ot = o.slot?.o || null; this.id = o.slot ? o.slot.id : null; this.lv = o.lv; { const h = o.slot?.id ? hash2(hashStr(o.slot.id), 3) : .55, iri = this.iri = o.slot?.iri && !o.el ? 1 : 0; this.boy = o.el ? 1 : iri ? 1.36 : .80 + h * .34; this.sc = (o.sc || 1) * this.boy; this.gk = iri ? 1.8 : clamp(.45 + this.boy * .57, .85, 1.12); } this.el = o.el || null; this.name = o.ad || (this.iri ? _t('zncyof2', 'İri {0}', M.ad) : M.ad); const t = this.el ? 9 : this.gk; this.max = this.hp = Math.round(mobHp(this.lv) * M.hp * t); this.atk = mobAtk(this.lv) * M.atk * (this.el ? 1.35 : this.iri ? 1.25 : 1); this.home = V3(o.x, 0, o.z); this.pos = V3(o.x, walkH(o.x, o.z), o.z); this.ry = rnd() * TAU; this.alive = true; this.um = ELITE[o.el]?.m; this.b = new Beast(this.um || o.k, this.sc); this.h = this.b.h; this.r = M.r * this.sc; this.st = 'idle'; this.cd = 1; this.kv = V3(); this.slow = 0; this.mine = 0; this.dmgBy = 0; this.mv = 0; this.hostile = o.hostile || 0; if (this.hostile) this.st = 'chase'; if (this.el && !this.um) this.b.u.uTint.value.setRGB(1.15, .82, .8), this.b.u.uGlow.value = 1.7; G.scene.add(this.b.root); this.b.u.uDis.value = .9; this.born = 0;
  }
  get peer() { if (!this.net) return null; if (performance.now() - this.net.t > 2600) { this.net = null; if (this.st === 'net') this.st = 'back'; return null; } return this.net; }
  hurt(d, o = {}) { if (!this.alive) return; if (this.peer) { Net.hq = Net.hq || {}; Net.hq[this.id] = (Net.hq[this.id] || 0) + d; this.dmgBy = performance.now(); this.hp = Math.max(1, this.hp - d); } else { this.hp -= d; if (!o.bot) { this.dmgBy = performance.now(); this.mine = 1; } if (this.st === 'idle' || this.st === 'back') { this.st = 'chase'; this.foe = o.from || G.pl; } else if (o.from && !o.bot) this.foe = o.from; } this.b.flash(.75, o.crit ? '#fff0c0' : '#ffd8c0'); if (o.kb && !this.el) { const a = Math.atan2(this.pos.x - G.pl.pos.x, this.pos.z - G.pl.pos.z), s = o.kb * 6 * (this.M.r > .6 ? .55 : 1); this.kv.x += Math.sin(a) * s; this.kv.z += Math.cos(a) * s; } if (o.up && !this.el && !this.peer) { this.vy = o.up * (this.M.r > .6 ? .72 : 1); this.air = 1; this.down = 0; this.wind = undefined; this.lun = null; this.b.act = null; this.sp_ = rnd() < .5 ? 1 : -1; } else if (o.crit && this.wind !== undefined && !this.el) { this.wind = undefined; this.b.act = null; this.cd = 1; Fx.float(V3(this.pos.x, this.pos.y + this.h + .2, this.pos.z), _t('69qi086', 'Kesildi'), '#ffd8a0', .8); } if (o.slow) this.slow = o.slow; if (!this.b.act && !this.el) this.b.play('hit', .3); this.tk = 1; if (this.hp <= 0 && !this.peer) this.die(o.bot && !this.mine ? 0 : 1); }
  die(rw, quiet) { if (!this.alive) return; this.alive = false; this.hp = 0; this.dt = 0; if (!this.air && !this.el) { this.vy = 3.4; this.air = 1; const a = Math.atan2(this.pos.x - G.pl.pos.x, this.pos.z - G.pl.pos.z); if (rw && !quiet) { this.kv.x += Math.sin(a) * 4; this.kv.z += Math.cos(a) * 4; } } this.b.play('die', 1.5); if (this.slot) { this.slot.dead = Date.now() + 13000 + hash2(this.slot.s * 99, 1) * 7000; if (!quiet && !this.peer) Net.ev('k', this.id); } Snd.fx('mdie', clamp(1.3 - this.pos.distanceTo(G.pl.pos) / 40, 0, 1)); if (rw && performance.now() - this.dmgBy < 15000) G.killed(this); }
  update(dt) {
    const P = this.pos, b = this.b, pl = G.pl; this.born += dt; if (this.alive && b.u.uDis.value > 0) b.u.uDis.value = Math.max(0, .9 - this.born * 1.6); if (!this.alive) { this.dt += dt; if (this.dt > .75) b.u.uDis.value = (this.dt - .75) / .85; this.ucus(dt); b.update(dt, {}); b.root.position.set(P.x, P.y, P.z); b.root.rotation.set(this.K_ ? 0 : -(this.tl || 0) * .6, this.ry, 0, 'YXZ'); if (this.dt > 1.6) { b.dispose(); return false; } return true; }
    const N = this.peer; let tx = P.x, tz = P.z, sp = 0; const M = this.M, yer = this.air || this.down > 0; if (this.stag > 0) this.stag -= dt; if (this.el && this.poi === undefined) this.poi = 0; if (yer || this.stag > 0) { if (this.st === 'idle' || this.st === 'back') { this.st = 'chase'; this.foe = this.foe || pl; } } else if (N) { this.st = 'net'; const d = dist2(P.x, P.z, N.x, N.z); if (d > 14) { P.x = N.x; P.z = N.z; } else if (d > .1) { tx = N.x; tz = N.z; sp = Math.min(M.spd * 1.6, d * 4); } if (this.hp > N.hp * this.max + 1 || N.t > this.dmgBy + 700) this.hp = N.hp * this.max; if (N.a !== this.na) { this.na = N.a; b.play('a1', .8); if (M.uz && this.dv < 45) this.at_(null, M.uz); } } else {
      if (this.st === 'net') this.st = 'back'; const d = pl.alive && !G.safe ? P.distanceTo(pl.pos) : 999;
      if (this.st === 'idle') { this.gezin(dt); if (this.lv >= 5 && d < (this.el ? 12 : 7.5) && this.lv > pl.lv - 9 && !pl.fly && !Foto.on && (!this.ot || dist2(pl.pos.x, pl.pos.z, this.ot.x, this.ot.z) < this.ot.r + 1)) { this.st = 'chase'; this.foe = pl; this.mine = 1; G.alert(this); } }
      if (this.st === 'chase') { const f = this.foe && this.foe.alive ? this.foe : null; if (!f || (!this.hostile && (this.ot ? dist2(P.x, P.z, this.ot.x, this.ot.z) > this.ot.r + 13 : dist2(P.x, P.z, this.home.x, this.home.z) > (this.el ? 55 : 34))) || Math.abs(f.pos.y - P.y) > 9) { this.st = this.hostile ? 'idle' : 'back'; if (this.hostile) this.home.copy(P); } else { const q = dist2(P.x, P.z, f.pos.x, f.pos.z), rg = this.r + .9 + (this.el ? .8 : 0), uz = !this.el && M.uz, rm = uz ? uz.r : rg; this.face = Math.atan2(f.pos.x - P.x, f.pos.z - P.z); if (this.lun) { const L = this.lun; L.t -= dt; if (L.w > 0) { L.w -= dt; if (L.w <= 0) { b.play('a1', .55); Snd.fx('swing', .8); } } else { P.x += Math.sin(L.a) * 13 * dt; P.z += Math.cos(L.a) * 13 * dt; this.ry = L.a; sp = 0; this.lmv = 2.2; if (!L.h && dist2(P.x, P.z, pl.pos.x, pl.pos.z) < this.r + 1 && Math.abs(pl.pos.y - P.y) < 1.6) { L.h = 1; G.hurtPl(this.atk * 1.35, this); if (!(pl.inv > 0) && !pl.ride) pl.adim = { x: Math.sin(L.a) * 9, z: Math.cos(L.a) * 9, t: .14 }; } } if (L.t <= 0) { this.lun = null; this.cd = 1.1; } } else if (uz && q < 3.6 && this.cd > .5 && this.wind === undefined && (this.ot ? dist2(P.x, P.z, this.ot.x, this.ot.z) < this.ot.r : dist2(P.x, P.z, this.home.x, this.home.z) < 24)) { /* yaklaşınca geri çekilir, yüzü sana dönük kalır */ const a = this.face; this.ge = 1; tx = P.x - Math.sin(a) * 3; tz = P.z - Math.cos(a) * 3; sp = M.spd * .5 * (this.slow > 0 ? .4 : 1); } else if (q > rm) { tx = f.pos.x; tz = f.pos.z; sp = M.spd * (this.slow > 0 ? .4 : 1); if (f === pl && this.lv > 1 && this.wind === undefined && KND[this.b.k_ || this.k]?.plan === 'quad' && q > 4 && q < 8.5 && G.now > (this.lnT || 0)) { this.lnT = G.now + 6 + rnd() * 5; if (rnd() < .6) { const a = this.face; this.lun = { a, w: .55, t: .55 + (q + 1.5) / 13 }; this.ry = a; b.play('hit', .5); Fx.tele(P.x, P.z, .75, .55, '#ff5a22', { line: q + 2, a, sf: 1 }); Fx.glint(V3(P.x + Math.sin(a) * this.r, P.y + this.h * .8, P.z + Math.cos(a) * this.r)); } } } this.cd -= dt; if (!this.lun && q < rm + .7 && this.cd <= 0 && this.wind === undefined) { const cz = this.cz = !this.el && M.ez && (this.ac || 0) % 3 === 2 ? M.ez : null; this.cd = (this.el ? 2.1 : uz ? 2.1 : cz ? 2.4 : 1.7) + rnd() * .5; this.wind = this.el ? .75 : cz ? cz.w : uz ? (uz.b ? .85 : .6) : .5; if (f === pl) Fx.glint(V3(P.x + Math.sin(this.face) * this.r * 1.2, P.y + this.h * .85, P.z + Math.cos(this.face) * this.r * 1.2), '#ff5a3a', clamp(this.h * .5, .5, 1.4)); this.ac = (this.ac || 0) + 1; b.play('a1', this.wind / .5); if (this.el) Fx.tele(P.x + Math.sin(this.face) * 2.2, P.z + Math.cos(this.face) * 2.2, 3.2, this.wind, '#ff3a22'); if (cz && f === pl) Fx.tele(P.x + Math.sin(this.face) * 1.6, P.z + Math.cos(this.face) * 1.6, cz.r * this.boy, this.wind, '#ff4a22', { sf: 1 }); this.hitAt = V3(P.x + Math.sin(this.face) * 2.2, 0, P.z + Math.cos(this.face) * 2.2); } if (this.wind !== undefined) { sp = 0; this.wind -= dt; if (this.wind <= 0) { this.wind = undefined; const cz = this.cz; if (uz) this.at_(f, uz); const g = uz ? 0 : this.el ? dist2(f.pos.x, f.pos.z, this.hitAt.x, this.hitAt.z) < 3.2 : cz ? dist2(f.pos.x, f.pos.z, P.x + Math.sin(this.face) * 1.6, P.z + Math.cos(this.face) * 1.6) < cz.r * this.boy : dist2(P.x, P.z, f.pos.x, f.pos.z) < rg + 1; if (cz) this.carp(cz); if (g && f === pl && Math.abs(pl.pos.y - P.y) < 3) G.hurtPl(this.atk * (.88 + rnd() * .24) * (cz ? 1.55 : 1), this); if (this.el) { Fx.ring(V3(this.hitAt.x, P.y, this.hitAt.z), 3.2, '#ff6a3a', .4); Fx.shakeAt(P, .3); } } } } }
      if (this.st === 'back') { tx = this.home.x; tz = this.home.z; sp = M.spd * 1.2; this.hp = Math.min(this.max, this.hp + this.max * dt * .5); this.mine = 0; if (dist2(P.x, P.z, tx, tz) < 2) { this.st = 'idle'; this.hp = this.max; } } }
    this.slow -= dt; const d = dist2(P.x, P.z, tx, tz); if (sp > 0 && d > .05) { P.x += (tx - P.x) / d * Math.min(d, sp * dt); P.z += (tz - P.z) / d * Math.min(d, sp * dt); this.ry = angDamp(this.ry, this.ge ? this.face : Math.atan2(tx - P.x, tz - P.z), 9, dt); this.ge = 0; } else if (this.st === 'chase' && this.face !== undefined) this.ry = angDamp(this.ry, this.face, 9, dt); this.ucus(dt);
    COL.resolve(P, this.r * .7); if (!N) MobAlan.ayir(this, G.mobs);
    if (this.st !== 'idle') this.gv = 0; this.mv = this.lun && this.lun.w <= 0 ? 2.2 : (sp || this.gv || 0) / 4.5; b.root.position.copy(P); { const q = this.b.K.plan === 'quad', t = this.tl || 0; b.root.rotation.set(q ? -t * .35 : -t * 1.25, this.ry, q ? t * 1.35 * (this.sp_ || 1) : 0, 'YXZ'); if (t > .01) b.root.position.y += t * this.r * .5; } if (M.sp && this.dv < 40 && rnd() < dt * (M.sr || 9)) Fx.p(P.x + (rnd() - .5) * this.r * 2, P.y + this.h * (.3 + rnd() * .5), P.z + (rnd() - .5) * this.r * 2, 0, .8 + rnd() * .9, 0, .8, (M.ss || .3) * this.boy, _cA.set(M.sp), {}); this.dv = Rn.cam.position.distanceTo(P); const uzak = G.suru_ && !this.el && this !== pl.target && this.dv > 5;
    const alt = uzak ? G.suru_ > 1 && this.dv > 9 && Rn.qi < 2 ? 3 : 2 : 0;
    b.setLod(Math.max(alt, lodSec(this.dv, this.h))); b.root.visible = this.dv < 130;
    if (b.root.visible) {
      // Hareket ve hasar her karede sürer. Yalnız kemik pozlarını karelere dağıt.
      const aralik = this.dv < 34 ? 1 : this.dv < 75 ? 2 : 3;
      const ad = uzak && !this.lun && this.wind === undefined && !this.air && !(this.stag > 0)
        ? Math.max(aralik, G.suru_ > 1 && this.dv > 9 ? 3 : 2) : aralik;
      if (this.fk === undefined) this.fk = MobAlan.sira++ % 6;
      this.animT = (this.animT || 0) + dt;
      if (++this.fk % ad === 0) {
        const st = this.animDurum ||= {};
        st.mv = this.mv;
        b.update(this.animT, st); this.animT = 0;
      }
    } else this.animT = 0;
    return true;
  }
  /** kimse yokken: durur, bakınır, sonra yakında bir yere gerçek bir yay çizerek yürür. Yerinde dönmez, itişmez */
  gezin(dt) {
    const P = this.pos, o = this.ot, H = this.home, g = this.gz_ ||= { y: 0, t: hash2((this.slot?.s || 1) * 13 | 0, 5) * 9, x: P.x, z: P.z };
    if (!g.y) {
      this.gv = Math.max(0, (this.gv || 0) - dt * 2.4); if (this.gv > 0) { P.x += Math.sin(this.ry) * this.gv * dt; P.z += Math.cos(this.ry) * this.gv * dt; } if ((g.t -= dt) > 0) return;
      const w = o ? Math.min(6.5, o.r * .5) : 6; g.t = 1.5; for (let i = 0; i < 8; i++) { const a = this.ry + (rnd() - .5) * (i < 4 ? 2.6 : TAU), d = 3 + rnd() * 5, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d; if (dist2(x, z, H.x, H.z) > w || o && dist2(x, z, o.x, o.z) > o.r - this.r || !COL.free(x, z, this.r + .5) || !COL.free((x + P.x) / 2, (z + P.z) / 2, this.r + .3)) continue; let dolu = 0; for (const m of G.mobs) if (m !== this && m.alive && (dist2(m.pos.x, m.pos.z, x, z) < (m.r + this.r) * 1.5 + .6 || m.gz_?.y && dist2(m.gz_.x, m.gz_.z, x, z) < 2.2)) { dolu = 1; break; } if (dolu) continue; g.x = x; g.z = z; g.y = 1; g.t = d / .8 + 4; break; }
      if (!g.y && dist2(P.x, P.z, H.x, H.z) > w) { g.x = H.x; g.z = H.z; g.y = 1; g.t = 14; } return;
    }
    const q = dist2(P.x, P.z, g.x, g.z); if (q < .7 || (g.t -= dt) <= 0) { g.y = 0; g.t = 3 + rnd() * 8; return; }
    const f = angDiff(this.ry, Math.atan2(g.x - P.x, g.z - P.z)), hz = clamp(this.M.spd * .27, .8, 1.35); this.ry += clamp(f, -1.7 * dt, 1.7 * dt); this.gv = damp(this.gv || 0, hz * clamp(Math.cos(f), .3, 1), 3, dt); P.x += Math.sin(this.ry) * this.gv * dt; P.z += Math.cos(this.ry) * this.gv * dt;
  }
  /** uzaktan vuruş: atıldığı andaki yerine gider, o arada kaçan kurtulur */
  at_(f, u) {
    const P = this.pos, a = this.face ?? this.ry, h = this.h * .62, from = V3(P.x + Math.sin(a) * this.r * 1.3, P.y + h, P.z + Math.cos(a) * this.r * 1.3), pl = G.pl, to = f ? V3(f.pos.x, f.pos.y + (u.b ? .1 : 1), f.pos.z) : V3(P.x + Math.sin(a) * 7, P.y + .8, P.z + Math.cos(a) * 7), me = this;
    if (u.b && f === pl) Fx.tele(to.x, to.z, u.b, from.distanceTo(to) / u.sp, '#ff5a1c', { sf: 1 });
    Fx.arrow(from, to, { orb: 1, c: u.c, s: u.s * this.boy, sp: u.sp, arc: u.y || 0, hit: p => { Fx.burst(p, u.b ? 22 : 9, u.c, { v: u.b ? 5 : 3, s: u.b ? .5 : .3 }); if (u.b) Fx.ring(V3(p.x, walkH(p.x, p.z), p.z), u.b, u.c, .4); if (f === pl && dist2(pl.pos.x, pl.pos.z, p.x, p.z) < (u.b || 1.15) && Math.abs(pl.pos.y - p.y) < 2.4) G.hurtPl(me.atk * (.8 + rnd() * .2) * (u.b ? 1.25 : 1), me); } }); Snd.fx('swing', .4);
  }
  /** iri yaratığın yere çarpması */
  carp(c) { const P = this.pos, a = this.face, p = V3(P.x + Math.sin(a) * 1.6, P.y, P.z + Math.cos(a) * 1.6), r = c.r * this.boy; Fx.ring(p, r, c.c || '#e0b070', .4); Fx.burst(p, 14, c.c || '#b8a488', { v: r * 1.4, s: .45, y: .2 }); Fx.burst(p, 8, '#8a7a6a', { v: r, s: 1.1, solid: 1, a: .3, k: .6, flat: 1 }); Fx.shakeAt(P, .28); Snd.fx('hit', .8); }
  gone() { this.alive = false; this.b.dispose(); if (this.slot) this.slot.m = null; }
  /** havada savrulma, yere düşme, doğrulma */
  ucus(dt) {
    const P = this.pos; if (this.kv.lengthSq() > .01) { P.x += this.kv.x * dt; P.z += this.kv.z * dt; this.kv.multiplyScalar(Math.exp(-(this.air ? 1.6 : 7) * dt)); } this.gy = damp(this.gy ?? P.y, walkH(P.x, P.z), 16, dt);
    if (this.air) { this.vy -= 21 * dt; this.yo = (this.yo || 0) + this.vy * dt; if (this.yo <= 0) { this.yo = 0; if (this.vy < -5) { Fx.burst(P, 9, '#b8a488', { v: 3, solid: 1, a: .35, k: .6, s: .6, flat: 1 }); this.vy *= -.25; if (this.vy < 1.2) { this.air = 0; this.down = this.alive ? .62 : 0; } } else { this.air = 0; this.down = this.alive ? .62 : 0; } } } else if (this.down > 0) this.down -= dt;
    P.y = this.gy + (this.yo || 0); const t = this.air ? 1 : this.down > .28 ? 1 : 0; this.tl = damp(this.tl || 0, t, this.air ? 11 : 9, dt);
  }
}

/* ---------- GÖKTAŞI ---------- */
const STP = 120; // saniye
/** çukurda ya da tepede değil: çevresiyle aynı boyda */
function duzMu(x, z, R = 13, k = 2.4) { const h = groundH(x, z); let o = 0; for (let i = 0; i < 8; i++) o += groundH(x + Math.cos(i * .785) * R, z + Math.sin(i * .785) * R) / 8; return Math.abs(o - h) < k; }
function stoneAt(bi, ep) { for (let i = 0; i < 40; i++) { const a = BIO[bi].a + (hash2(ep * 7 + i, bi * 31) - .5) * .8, R = 125 + hash2(ep * 13 + i, bi * 17) * (W.R - 205), x = Math.cos(a) * R, z = Math.sin(a) * R; if (slopeAt(x, z) < .4 && groundH(x, z) > 1.5 && COL.free(x, z, 4) && Yol.acik(x, z) && !W.lakes.some(L => dist2(x, z, L.x, L.z) < L.r * 1.3) && !ARENAS.some(A => dist2(x, z, A.x, A.z) < A.r * 1.6) && roadAt(x, z) < .1 && !Otlak.ic(x, z, 9) && duzMu(x, z)) return { x, z }; } return { x: BIO[bi].x * 200, z: BIO[bi].z * 200 }; }
let _stT = null;
class Stone {
  constructor(o) {
    this.id = o.id; this.me = o.me; this.bi = o.bi; this.lv = o.lv; this.name = _t('xozkqvy', 'Göktaşı'); this.pos = V3(o.x, walkH(o.x, o.z), o.z); this.r = 1.25; this.h = 3.4; this.alive = true; this.fr = 1; this.mineF = 0; this.max = mobHp(o.lv) * 8; this.wave = 3; this.t = 0; this.land = o.land || 0; const g = this.g = new THREE.Group(); g.position.copy(this.pos); G.scene.add(g); g.visible = false;
    if (!_stT) { const b = new GB(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, R = 2.3 + (i % 3) * .28; b.add(rockGeo(64 + i % 3, 2), { p: [Math.cos(a) * R, .06, Math.sin(a) * R], r: [i, i, 0], s: .34 + (i % 4) * .15, c: K(.8, .6, .5), tx: [LAY.kaya, 0, .5] }); } _stT = { g: b.build() }; }
    const yk = o.bi === 4 ? 'goktasi_2' : o.bi === 5 ? 'goktasi_3' : 0; this.mat = Cvr.yeniMat(1.5); this.L = Cvr.lod('goktasi'); const m = this.mesh = new THREE.Mesh(this.L[0], this.mat), h = hash2(o.x * 7 | 0, o.z * 3 | 0); m.scale.set(3.8, 3.8, 4.4); m.position.y = -.22; m.rotation.set((h - .5) * .24, h * TAU, .12); m.castShadow = m.receiveShadow = true; golgeAg(m, () => this.L[1].index); g.add(m); if (yk) Yapi.ince(yk, () => { if (!this.g.parent) return; const f = this.mat.userData.uni, y = this.mat; this.L = Cvr.lod(yk); this.mat = Yapi.yeniMat(yk, o.bi === 4 ? .42 : 1.3); if (o.bi === 4) this.mat.color.setRGB(5, 1.45, .92); this.mat.userData.uni.uFlash.value = f.uFlash.value; m.material = this.mat; m.geometry = this.L[0]; this.uz = undefined; y.dispose(); }); this.ren = o.bi === 4 ? '#6ac8ff' : '#ff6a2a'; const tas = new THREE.Mesh(_stT.g, World.pm); tas.scale.setScalar(.78); tas.castShadow = tas.receiveShadow = true; { const e = 2.2, X = this.pos.x, Z = this.pos.z; tas.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(groundH(X - e, Z) - groundH(X + e, Z), 2 * e, groundH(X, Z - e) - groundH(X, Z + e)).normalize()); } g.add(tas); this.beam = new THREE.Mesh(Fx.gPil, Fx.swM(this.ren, 'pil')); this.beam.scale.set(.7, 46, .7); this.beam.material.uniforms.p.value = .3; g.add(this.beam); if (this.land <= 0) this.show();
  }
  show() { this.g.visible = true; this.on = true; if (!this.cl) { this.cl = 1; } }
  frac() { let f = this.mineF + (this.botF || 0); if (!this.me) for (const p of Net.peers.values()) { const q = p.d.gd; if (Array.isArray(q)) for (const e of q) if (Array.isArray(e) && e[0] === this.id) f += num(e[1], 0, 2, 0); } return clamp(1 - f, 0, 1); }
  get hp() { return this.fr * this.max; }
  hurt(d, o = {}) { if (!this.alive || !this.on) return; if (o.bot) this.botF = (this.botF || 0) + d / this.max * .3; else { this.mineF += d / this.max; this.touched = 1; if (!this.me) G.gd.set(this.id, this.mineF); } this.mat.userData.uni.uFlash.value = .35; Fx.burst(V3(this.pos.x, this.pos.y + 1.6, this.pos.z), 5, '#ff8a4a', { v: 5, r: 1 }); if (rnd() < .4) Fx.burst(V3(this.pos.x, this.pos.y + 1.6, this.pos.z), 3, '#5c4838', { v: 4, r: 1, solid: 1, a: .8, k: .7, s: .4 }); }
  update(dt) {
    this.t += dt; if (!this.on) { this.land -= dt; if (this.land <= 1.7 && !this.fell) { this.fell = 1; const d = this.pos.distanceTo(G.pl.pos); if (d < 260) { Fx.meteor(this.pos, 2.1, '#ff7a2a', Math.max(.1, this.land), () => { this.show(); Fx.boom(this.pos, 7, '#ff6a2a'); Fx.shakeAt(this.pos, 1.3); if (d < 110) Snd.fx('boom', clamp(1.2 - d / 110, .1, 1)); }); if (d < 130) Snd.fx('fall', .6); } } if (this.land <= -.2) this.show(); return true; }
    const f = this.fr = this.frac(), u = this.mat.userData.uni; u.uFlash.value = Math.max(0, u.uFlash.value - dt * 4); u.uGlow.value = 1 + (1 - f) * 1.4 + Math.sin(this.t * 3) * .3; this.mesh.position.x = u.uFlash.value > .2 ? (rnd() - .5) * .08 : 0; { const uz = this.pos.distanceTo(Rn.cam.position) > 34 ? 1 : 0; if (uz !== this.uz) { this.uz = uz; this.mesh.geometry = this.L[uz]; } } if (rnd() < dt * 12) Fx.p(this.pos.x + (rnd() - .5) * 2, this.pos.y + rnd() * 3, this.pos.z + (rnd() - .5) * 2, 0, 1.5, 0, 1, .4, _cA.set(this.ren), {}); this.beam.visible = this.pos.distanceTo(G.pl.pos) > 18;
    if (this.touched && this.wave > 0 && f < this.wave * .25) { this.wave--; G.wave(this); } if (f <= 0 && this.alive) { this.alive = false; Fx.boom(this.pos, 8, '#ffb04a'); Fx.shakeAt(this.pos, 1.1); Snd.fx('boom', clamp(1.2 - this.pos.distanceTo(G.pl.pos) / 70, 0, 1)); G.stoneDown(this); return false; } return true;
  }
  dispose() { this.alive = false; this.g.removeFromParent(); this.mat.dispose(); this.beam.material.dispose(); }
}

/* ---------- DÜNYA BOSSU ---------- */
/* Can, herkesin verdiği hasar oranlarının toplamından hesaplanır: sunucu gerekmez, çakışma olmaz. */
/** saat bossu: her saat başı uyanır, yirmi dakika kalır */
const BP = 3600, BLEN = 1200;
/* BSVK: ara vermeden gelen vuruş, BSTAB: çok güçlü yolcunun bile hissettiği pay, BSDAY: canın güce göre artışı, BSGUC: bütün boss vuruşlarının çarpanı */
const BSVK = .050, BSTAB = .74, BSDAY = .62, BSGUC = 1.38;
class Boss {
  /** Grup bossunun gerçek gövdesi ve donanımı. İnsan biçimindeyse
      B.m çağırdığı yaratık olabilir, Hukum ile aynı modeli seç. */
  static modeller(B) {
    if (B.g) {
      const c = B.w === 'gunes' ? BKAN : susOf('kanat', B.w).c;
      return [insM({ tier: 4, ...B.g }), wMod(B.si), kanatD(c)];
    }
    const K = KND[B.m], L = [mMod(B.m)];
    if (K?.tr && K.sword) L.push(wMod({ t: 'kilic', sk: K.sword }));
    if (K?.ek?.length) L.push('p_yavru');
    return L;
  }
  /** Dünyada yaklaşırken yalnız karşılaşılacak gövde ile donanımını iste. */
  static hazirla(k) {
    if (!k) return;
    for (const n of Boss.modeller({ m: k })) {
      if (!Mdl.c[n]) Mdl.load(n);
      else if (Mdl.c[n].t) Mdl.c[n].son = performance.now();
    }
  }
  /** o: {B: tanım, A: dövüş yeri} — verilmezse dünya bossu */
  constructor(k, ep, solo, o) { const B = this.B = o?.B || BOSS[k], A = this.A = o?.A || ARENAS.find(a => a.k === k); this.k = k; this.ep = ep; this.solo = solo; this.name = B.ad; this.pos = V3(A.x, walkH(A.x, A.z), A.z); this.alive = true; this.b = B.g ? new Hukum(B) : new Beast(B.m || k, B.sc); this.h = this.b.h; this.r = B.r || B.sc * (KND[B.m || k].plan === 'snake' ? .55 : .5); this.fr = 1; this.mineF = 0; this.lv = solo ? 40 : G.pl.lv; this.ry = Math.atan2(-A.x, -A.z); this.t = 0; this.cd = 3.5; this.n = 0; this.b.u.uDis.value = 1; G.scene.add(this.b.root); this.b.root.position.copy(this.pos); this.max = 1; this.poi = 0; this.stag = 0; this.gor = 46; this.don = 60; this.gez = 14; this.col = B.c || (k === 'sahmeran' ? '#4aff9a' : '#ff4a22'); this.sira = B.sira || ['vur', 'yagmur', 'cizgi', 'vur', 'yavru']; }
  get hp() { return this.fr; }
  /** tek başına ne kadar dayanır: saat bossu altı, hikâye bossu bir buçuk dakika. Güçlü oyuncu daha çabuk devirir ama kat kat değil */
  soloHp() { if (this.sh) return this.sh; const l = icL(G.S.sv || 1); return this.sh = Math.sqrt(bosDps(l) * clamp(G.pl.atk, nakG(l) * .5, nakG(l) * 30) * vurK(l)) * (this.solo ? BOSN.hikaye : BOSN.saat); }
  /** dostların payı: bağlantısı kopanın verdiği hasar sayılmaya devam eder */
  paylar() { const H = this.hf ||= new Map(); if (!this.solo) for (const p of Net.peers.values()) { const q = p.d.bd; if (Array.isArray(q) && q[0] === this.ep) H.set(p.id, Math.max(H.get(p.id) || 0, num(q[1], 0, 1.5, 0))); } return H; }
  kisi() { let n = this.mineF > .002 ? 1 : 0; if (this.hf) for (const f of this.hf.values()) if (f > .002) n++; return n; }
  frac() { return clamp(1 - payTop([this.mineF, ...this.paylar().values()]) - (this.botF || 0), 0, 1); }
  bildir() { G.bd = [this.ep, +this.mineF.toFixed(4)]; }
  dustu() { G.bossDown(this); }
  hurt(d, o = {}) { if (!this.alive || this.t < 1.5) return; if (this.kor > 0) d *= .2; if (o.bot) this.botF = Math.min(.12, (this.botF || 0) + .00008); else { this.mineF += d / this.soloHp(); this.vt = G.now; this.bildir(); } this.b.flash(.4, '#ffd8b0'); }
  /** uzun dövüş: saat bossunun tek vuruşu öldürmez, üst üste yenen vuruş öldürür */
  atkPl(k) { if (!this.alive) return; G.hurtPl(G.pl.max * k * (this.solo ? .78 : 1), this, 1); }
  /** seviyesi belli bossların vuruşu: aynı seviyedeki yolcunun canına oranla; çok güçlü yolcu da canının en az BSTAB kadarını hisseder */
  vurH(k, c) { const l = this.lv, p = G.pl, h = baseHp(l) + (5 + l * 2.3) * 10, d = baseDef(l) + (5 + l * 2.3) * 1.4; return Math.max(h * k * c * BSGUC * (100 + d * 1.15) / (100 + p.def * 1.15), p.max * k * BSTAB); }
  vurL(k, c) { this.vc_ = c; if (!this.olc) G.hurtPl(this.vurH(k, c), this, 1); }
  /** en ağır vuruşu oyuncunun canının yüzde kaçı: bilgi kartı için, vurmadan ölçer */
  agir() { this.olc = 1; this.vc_ = 0; const h = G.hurtPl; let v = 0; G.hurtPl = d => { v = d; }; try { this.atkPl(.3); } finally { G.hurtPl = h; this.olc = 0; } if (this.vc_) v = this.vurH(.3, this.vc_); return v / G.pl.max; }
  /** seviyesi belli bossların canı: güçlü yolcu yine çabuk devirir ama göz açıp kapayıncaya kadar değil */
  canL(n) { const l = this.lv, b = bosDps(l), g = G.pl.atk * vurK(l); return b * n * Math.pow(Math.max(1, g / b), BSDAY); }
  near(x, z, r, k, kb, ic = 0) { if (!this.alive) return; const p = G.pl, d = dist2(x, z, p.pos.x, p.pos.z); if (p.alive && d < r && d >= ic && p.pos.y - walkH(p.pos.x, p.pos.z) < 3.5) { this.atkPl(k); if (kb) { const a = Math.atan2(p.pos.x - x, p.pos.z - z); p.dash = { x: Math.sin(a) * kb, z: Math.cos(a) * kb, t: .3 }; } } }
  update(dt) {
    if (this.birakildi) return false;
    this.t += dt; const b = this.b, P = this.pos, pl = G.pl; if (b.u.uDis.value > 0 && this.alive) b.u.uDis.value = Math.max(0, 1 - this.t * .6); if (!this.alive) { this.dt += dt; if (this.dt > 1.8) b.u.uDis.value = (this.dt - 1.8) / 2; if (rnd() < .5) Fx.burst(V3(P.x + (rnd() - .5) * 4, P.y + rnd() * this.h, P.z + (rnd() - .5) * 4), 4, '#ffb04a', { v: 3 }); b.update(dt, {}); if (this.dt > 3.7) { this.birakildi = true; b.dispose(); return false; } return true; }
    this.fr = this.frac(); if (this.kor > 0) this.kor -= dt; { const e = this.fr > .66 ? 0 : this.fr > .33 ? 1 : 2; if (this.ev === undefined) this.ev = e; else if (e > this.ev && this.fr > 0) { this.ev = e; this.evre(e); } } if (this.fr <= 0) { this.alive = false; this.dt = 0; b.play('die', 3); Snd.fx('roar'); Fx.shakeAt(P, 1); Son.dar(this); return true; }
    let best = null, bd = this.don; const ps = [pl, ...G.others.values()]; for (const q of ps) if (q.alive !== false) { const d = dist2(P.x, P.z, q.pos.x, q.pos.z); if (d < bd) { bd = d; best = q; } } const near = pl.alive && dist2(P.x, P.z, pl.pos.x, pl.pos.z) < this.gor; let mv = 0; if (near && this.gir === undefined && this.t > 1.2 && !(this.stag > 0)) { this.gir = 1; Sahne.boss(this); } const dt_ = Math.max(dt, .001), W = this.yuru(), er = best ? angDiff(this.ry, Math.atan2(best.pos.x - P.x, best.pos.z - P.z)) : angDiff(this.ry, Math.atan2(this.A.x - P.x, this.A.z - P.z)), dur = this.stag > 0 || Sahne.on || (this.busy > 0 && this.busy < 1.1);
    /* dönüş: hızı boyuna göre, ağır kalkar ağır durur */ const dw = dur ? 0 : clamp(er * 2, -W.w, W.w) * (Math.abs(er) < .06 ? 0 : 1); this.dv = damp(this.dv || 0, dw, 3.4, dt); this.ry += this.dv * dt;
    /* yürüyüş: önce yüzünü döner, sonra hızlanır; uzaktaysa adımını açar */ let hv = 0; if (best && !dur && !this.busy && !this.atl) { const uz = bd - this.r - 5; if (uz > (this.hv > .1 ? 0 : 1.2)) hv = W.v * (uz > 11 ? 1.55 : clamp(.45 + uz * .3, .45, 1)) * clamp(1.35 - Math.abs(er) * 1.1, 0, 1); } this.hv = damp(this.hv || 0, hv, hv > (this.hv || 0) ? 1.9 : 3.2, dt); if (this.hv > .04) { const k = W.pl === 'snake' ? .55 + .9 * Math.sin((this.sf = (this.sf || 0) + dt * 2.6)) ** 2 : 1, nx = P.x + Math.sin(this.ry) * this.hv * k * dt, nz = P.z + Math.cos(this.ry) * this.hv * k * dt; if (dist2(nx, nz, this.A.x, this.A.z) < this.gez) { P.x = nx; P.z = nz; mv = clamp(this.hv / 4, .12, 1); } else this.hv = 0; } if (this.atl) { const D = this.atl; D.t -= dt; const q = dist2(P.x + D.x * dt, P.z + D.z * dt, this.A.x, this.A.z); if (q < this.A.r || q < dist2(P.x, P.z, this.A.x, this.A.z)) { P.x += D.x * dt; P.z += D.z * dt; } mv = 1.6; Fx.p(P.x + (rnd() - .5) * this.r, P.y + .4, P.z + (rnd() - .5) * this.r, 0, 2, 0, .6, .9, _cA.set(this.col), { a: .5 }); if (D.t <= 0) this.atl = null; } P.y = damp(P.y, walkH(P.x, P.z), 5, dt); this.busy = Math.max(0, (this.busy || 0) - dt);
    if (this.stag > 0) { this.stag -= dt; mv = 0; if (rnd() < dt * 14) Fx.p(P.x + (rnd() - .5) * this.r * 1.6, P.y + this.h * (.85 + rnd() * .25), P.z + (rnd() - .5) * this.r * 1.6, 0, .4, 0, .7, .5, _cA.set('#ffd23a'), {}); } else { if (G.now - (this.poT || 0) > 7) this.poi = Math.max(0, this.poi - dt * .03); if (near) { this.cd -= dt; if (this.cd <= 0) this.attack(); else if (this.gir !== undefined && !Sahne.on) this.sade(dt); } } b.root.position.copy(P); b.root.rotation.y = this.ry; b.update(dt, { mv }); this.bas(dt, mv); if (this.k === 'erlik' && rnd() < dt * 30) Fx.p(P.x + (rnd() - .5) * 6, P.y + rnd() * 9, P.z + (rnd() - .5) * 6, 0, 2, 0, 1.2, .5, _cA.set('#ff4a1c'), {}); return true;
  }
  /** boyuna göre doğal yürüyüş ve dönüş hızı: bacağı uzadıkça adımı açılır, sıklığı azalır */
  yuru() { if (this.yu) return this.yu; const b = this.b, pl = b.K.plan, h = b.h, W = pl === 'quad' ? .62 * Math.sqrt(9.8 * h * .42) : pl === 'bird' ? 3.4 : pl === 'snake' ? 2.6 : 1.3 * Math.sqrt(h / 1.75); return this.yu = { pl, v: W, w: clamp(2.1 / Math.sqrt(h / 1.8), .7, 1.7) }; }
  /** ayak yere değince: ağırlığınca ses, toz, sarsıntı */
  bas(dt, mv) {
    const b = this.b, B = b.B, W = this.yuru(), d = G.pl.pos.distanceTo(this.pos); if (d > 46 || !b.mesh) return; const agir = clamp((b.h - 2) / 7, .15, 1), vur = (x, z, k) => { const y = walkH(x, z); for (let i = 0; i < 5 + agir * 7; i++) { const a = rnd() * TAU, q = .8 + rnd() * 1.6; Fx.p(x + Math.cos(a) * .3 * b.h * .2, y + .12, z + Math.sin(a) * .3 * b.h * .2, Math.cos(a) * q, .7 + rnd(), Math.sin(a) * q, .7, .35 + agir * .6, _cA.set('#b8a488'), { solid: 1, a: .32, k: .6 }); } if (d < 30) { Snd.fx('adimb', k * agir * clamp(1.25 - d / 32, .1, 1)); Fx.shake = Math.max(Fx.shake, .20 * agir * k * clamp(1.1 - d / 26, 0, 1)); } };
    if (W.pl === 'quad') { for (const f of b.lg || []) { if (f.os === 2 && f.st === 1 && mv > .05) vur(f.wx + b.sx, f.wz + b.sz, .55); f.os = f.st; } } else if (W.pl === 'biped') for (const n of ['footL', 'footR']) { const q = B[n]; if (!q) continue; q.getWorldPosition(_v3); const y = (_v3.y - this.pos.y) / b.h, o = this['y' + n] ||= { a: y, m: y, k: 0 }; o.m = Math.min(o.m + dt * .02, y); if (y > o.m + .030) o.k = 1; else if (o.k && y < o.m + .012) { o.k = 0; if (mv > .05 || b.dnh > .2) vur(_v3.x, _v3.z, 1); } o.a = y; } else if (W.pl === 'snake' && mv > .1 && rnd() < dt * 14) Fx.p(this.pos.x + (rnd() - .5) * b.h * .5, this.pos.y + .15, this.pos.z + (rnd() - .5) * b.h * .5, (rnd() - .5) * 2, .6, (rnd() - .5) * 2, .8, .7, _cA.set('#b8a488'), { solid: 1, a: .3, k: .6 });
  }
  /** üçte iki ve üçte bir canda öfkelenir: kısa süre taş kesilir, halka salar, hızlanır */
  evre(n) {
    const P = this.pos, c = this.col, later = (t, f) => Fx.add(new THREE.Object3D(), t, null).end = () => this.alive && f(); this.kor = 3; this.stag = 0; this.poi = 0; this.cd = Math.max(this.cd, 3.8); this.busy = 2.6; this.b.play('cast', 2); Snd.fx('roar'); Fx.shakeAt(P, 1); Fx.ring(P, 18, c, .9); Fx.pillar(P, this.r * 1.1, 26, c, 1.8); this.b.flash(1, c);
    if (dist2(P.x, P.z, G.pl.pos.x, G.pl.pos.z) < this.gor + 6) UI.banner(this.name + (n > 1 ? ` ${_t('k26xofs', 'son gücünü topladı')}` : ` ${_t('0v0n7sr', 'öfkelendi')}`), n > 1 ? _t('6hc2mze', 'Artık ara vermeden saldırıyor') : _t('lx8hdm7', 'Kısa süre gövdesi taş kesilir, vuruşların az işler'), 'boss'); later(.5, () => { this.s_halka(later, true, this.n + 50, this.pos.clone(), G.pl, c); if (n > 1) this[this.B.yav || MOBS_BY[this.B.bi] ? 's_yavru' : 's_yagmur'](later, true, this.n, this.pos.clone(), G.pl, c); });
  }
  /** iki büyük saldırı arasında durmaz: yakındakine pençe ya da yumruk, uzaktakine atış. Bunlar işaretlenmez, kaçılmaz ama tek başına öldürmez */
  sade(dt) {
    if (this.vc === undefined) this.vc = 2.4; if ((this.vc -= dt) > 0 || this.busy > .15 || this.atl || this.cd < .5) return; const pl = G.pl, P = this.pos; if (!pl.alive || pl.fly) { this.vc = .5; return; }
    const d = dist2(P.x, P.z, pl.pos.x, pl.pos.z) - this.r, a = Math.atan2(pl.pos.x - P.x, pl.pos.z - P.z); if (Math.abs(angDiff(this.ry, a)) > 1.1) { this.vc = .25; return; } const e = this.ev | 0, k = BSVK * (1 + e * .22), T = [2.3, 2, 1.6][e];
    const son = f => { Fx.add(new THREE.Object3D(), f, null).end = () => { if (!this.alive || this.stag > 0 || !pl.alive) return; const q = dist2(P.x, P.z, pl.pos.x, pl.pos.z) - this.r; if (d < 5.5 && q > 7.5) return; this.atkPl(k); Fx.burst(V3(pl.pos.x, pl.pos.y + 1.1, pl.pos.z), 9, this.col, { v: 5 }); }; };
    if (d < 5.5) { this.vc = T; this.busy = .5; this.b.play('a1', .9); if (Snd.fx) Snd.fx('hit', .5); son(.34); }
    else if (d < 26) { this.vc = T * 1.35; this.busy = .5; this.b.play('cast', .9); const h = V3(P.x + Math.sin(this.ry) * this.r * .8, P.y + this.h * .62, P.z + Math.cos(this.ry) * this.r * .8); Fx.arrow(h, V3(pl.pos.x, pl.pos.y + 1.1, pl.pos.z), { c: this.col, orb: 1 }); son(.42); }
  }
  attack() { const pl = G.pl, rage = this.fr < .4, n = this.n++, later = (t, f) => Fx.add(new THREE.Object3D(), t, null).end = () => this.alive && !(this.stag > 0) && f(); this.cd = [3.6, 3.1, 2.6][this.ev | 0]; this.busy = 2; this['s_' + this.sira[n % this.sira.length]](later, rage, n, this.pos.clone(), pl, this.col); }
  /** yere vuruş: çevresi */
  s_vur(later, rage, n, P, pl, col) { const r = this.r + 7.5; this.b.play('a1', 2.4); Fx.tele(P.x, P.z, r, 1.35, col); later(1.35, () => { Fx.boom(P, r * .7, col); Fx.shakeAt(P, 1.2); Snd.fx('boom', .8); this.near(P.x, P.z, r, .3, 13); }); }
  /** gökten yağan darbeler: ikisi oyuncunun üstüne */
  s_yagmur(later, rage, n, P, pl, col) { this.b.play('cast', 1.6); Snd.fx('roar', .6); for (let i = 0; i < (rage ? 9 : 6); i++) { const mine = i < 2, a = hash2(this.ep + i, n) * TAU, d = 6 + hash2(n + 9, i) * (this.A.r > 20 ? 18 : 9), x = mine ? pl.pos.x + (i ? (rnd() - .5) * 7 : 0) : P.x + Math.cos(a) * d, z = mine ? pl.pos.z + (i ? (rnd() - .5) * 7 : 0) : P.z + Math.sin(a) * d, dl = i * .18; later(dl + .01, () => { Fx.tele(x, z, 3.8, 1.3, col); const g = V3(x, walkH(x, z), z); if (this.k === 'sahmeran' || this.B.fis) later(1.3, () => { Fx.pillar(g, 3, 9, col, .8); Fx.burst(g, 26, col, { v: 7 }); this.near(x, z, 3.8, .2); }); else Fx.meteor(g, 1.3, col, 1.3, () => { if (!this.alive) return; Fx.boom(g, 3.8, col); Fx.shakeAt(g, .5); Snd.fx('boom', .4); this.near(x, z, 3.8, .22, 7); }, this.k === 'tepegoz' ? V3(P.x, P.y + this.h, P.z) : null); }); } }
  /** gövdeden çıkan ışın kolları */
  s_cizgi(later, rage, n, P, pl, col) { this.b.play('cast', 1.4); const k = rage ? 6 : 4, a0 = Math.atan2(pl.pos.x - P.x, pl.pos.z - P.z); for (let i = 0; i < k; i++) { const a = a0 + i / k * TAU; Fx.tele(P.x, P.z, 2, 1.4, col, { line: 26, a }); later(1.4, () => { for (let j = 3; j < 26; j += 3) { const x = P.x + Math.sin(a) * j, z = P.z + Math.cos(a) * j; Fx.burst(V3(x, walkH(x, z), z), 7, col, { v: 6, up: 1.4 }); } const dx = pl.pos.x - P.x, dz = pl.pos.z - P.z, f = dx * Math.sin(a) + dz * Math.cos(a), s = Math.abs(dx * Math.cos(a) - dz * Math.sin(a)); if (f > 0 && f < 26 && s < 2 && pl.pos.y - P.y < 4) this.atkPl(.25); }); } later(1.4, () => { Snd.fx('boom', .6); Fx.shakeAt(P, .8); }); }
  /** yardıma çağırdıkları */
  s_yavru(later, rage, n, P, pl, col) { this.b.play('cast', 1.8); Snd.fx('roar'); Fx.ring(P, 16, col, 1); const ks = this.B.yav || MOBS_BY[this.B.bi]; for (let i = 0; i < 3; i++) { const a = rnd() * TAU, x = P.x + Math.cos(a) * 9, z = P.z + Math.sin(a) * 9; const m = G.spawn({ k: ks[i % ks.length], lv: Math.max(1, (this.mlv ?? pl.lv) - 2), x, z, hostile: 1 });
      // Zindan yardımcısı dalga düşmanıyla aynı ganimet kurallarını kullanır.
      if (this.zin) { m.foe = pl; m.zin = m.kule = 1; m.zinBey = this; }
      Fx.pillar(V3(x, walkH(x, z), z), 1, 6, col, .8); } }
  /** atılış: çizdiği yolu boydan boya geçer */
  s_atil(later, rage, n, P, pl, col) {
    const f = m => { const Q = this.pos.clone(), a = Math.atan2(pl.pos.x - Q.x, pl.pos.z - Q.z), L = clamp(dist2(Q.x, Q.z, pl.pos.x, pl.pos.z) + 5, 9, 20), w = this.r * .8 + 1; this.ry = a; Fx.tele(Q.x, Q.z, w, .95, col, { line: L, a }); later(.95, () => { this.ry = a; this.b.play('a1', .8); Snd.fx('roar', .5); this.atl = { x: Math.sin(a) * L / .34, z: Math.cos(a) * L / .34, t: .34 }; const dx = pl.pos.x - Q.x, dz = pl.pos.z - Q.z, q = dx * Math.sin(a) + dz * Math.cos(a), s = Math.abs(dx * Math.cos(a) - dz * Math.sin(a)); if (pl.alive && q > -1 && q < L + 1 && s < w && pl.pos.y - Q.y < 3.5) { this.atkPl(.26); pl.dash = { x: Math.cos(a) * 9, z: -Math.sin(a) * 9, t: .25 }; } Fx.shakeAt(Q, .7); if (m) later(.7, () => f(m - 1)); }); }; this.busy = 2.4 + (rage ? 1.4 : 0); this.cd += rage ? 1.2 : 0; f(rage ? 1 : 0);
  }
  /** halka: dibine giren kurtulur */
  s_halka(later, rage, n, P, pl, col) { const ic = this.r + 3.2, r = this.r + 13; this.b.play('cast', 1.7); Snd.fx('roar', .5); Fx.tele(P.x, P.z, r, 1.5, col, { ic }); later(1.5, () => { Fx.ring(P, r, col, .5); Fx.ring(P, r * .8, col, .6, .5); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, q = lerp(ic, r, hash2(i, n)); Fx.burst(V3(P.x + Math.cos(a) * q, P.y + .3, P.z + Math.sin(a) * q), 5, col, { v: 5, up: 1.4 }); } Fx.shakeAt(P, 1); Snd.fx('boom', .7); this.near(P.x, P.z, r, .3, 0, ic); }); }
  /** içten dışa yürüyen üç dalga */
  s_dalga(later, rage, n, P, pl, col) { this.b.play('a1', 1.6); for (let i = 0; i < 3; i++) { const ic = i ? this.r + i * 4.6 : 0, r = this.r + 4.6 + i * 4.6; later(i * .55 + .01, () => { Fx.tele(P.x, P.z, r, 1.1, col, { ic }); later(1.1, () => { Fx.ring(P, r, col, .45); Fx.shakeAt(P, .6); Snd.fx('boom', .4); this.near(P.x, P.z, r, .2, 6, ic); }); }); } this.busy = 2.6; }
}
