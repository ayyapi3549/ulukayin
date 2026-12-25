'use strict';
/* ==================== KASABA HALKI ==================== */
/* Kökova’da yaşayanlar: kapılarda nöbetçiler, tezgâhlarda tüccarlar, meydanda ozan, sokaklarda gezen kadınlar ve erkekler. Görev vermezler, yanlarından geçince laf atarlar. */
const HLF = {
  muhafiz: [_t('2wz9qpy', 'Kapıdan çıkınca gözünü dört aç.'), _t('molue7w', 'Gece kapıda ben varım, rahat uyu.'), _t('2dsod6d', 'Bozkırda sürüler huzursuz.'), _t('lrn6zab', 'Silahın bilenmiş mi?')], tuccar: [_t('q3lbfdf', 'Gel yolcu, bakması bedava!'), _t('0ph16sw', 'Bu ipek ta Kaşgar’dan geldi.'), _t('2qsphr9', 'Pazarlık edelim, üzmem seni.')],
  ozan: [_t('i36sakm', 'Bir türkü de sana yakayım.'), _t('gf5e812', 'Dokuz gök vardı, biri çatladı…'), _t('lwrjbvr', 'Kopuzum susarsa bozkır susar.')], kadin: [_t('jqahjg7', 'Kolay gelsin yolcu.'), _t('wq1r9md', 'Ulukayın bu yıl çok çiçek açtı.'), _t('e0w3bxl', 'Kuyunun suyu buz gibi, iç de git.'), _t('hh44715', 'Umay Ana seni korusun.')], erkek: [_t('5eslfk7', 'Yolun açık olsun.'), _t('veb9cy8', 'Atın sağlam mı, yol uzun.'), _t('3zuwqyy', 'Demirci sabahtan beri çekiç sallıyor.'), _t('c53nksq', 'Dün gece yine göktaşı düştü.')]
};
const Halk = {
  Y: null, L: [], N: [], t: 0,
  yerler() {
    const Y = this.Y = [], kb = YPV.sehir_kapi[1][3] * 10.8; for (let g = 1; g < 6; g++) { const a = BIO[g].a, c = Math.cos(a), s = Math.sin(a); for (const e of [-1, 1]) { const u = kb * .72 * e, r = 75.4; Y.push({ m: e < 0 ? 'muhafiz1' : 'muhafiz2', t: 'muhafiz', b: e > 0 ? 1 : 0, x: c * r - s * u, z: s * r + c * u, a: Math.atan2(c, s), dur: 1, sl: ['alp', 3] }); } }
    /* tezgâhın arkasında */ for (const [x, z, a, m, b] of [[33, 29.5, null, 'tuccar', 0], [26.6, 35, null, 'kadin2', 1], [-37, 22, null, 'tuccar', 0]]) { const o = a ?? Math.atan2(-x, -z); Y.push({ m, t: 'tuccar', b, x: x + Math.sin(o) * 2.1 + Math.cos(o) * .9, z: z + Math.cos(o) * 2.1 - Math.sin(o) * .9, a: o, dur: 1, ey: 'talk' }); }
    Y.push({ m: 'ozan', t: 'ozan', b: 0, x: -8.6, z: 46.4, a: .5, dur: 1, ey: 'talk', nota: 1 }); /* gezenler */ for (const [m, b, x, z] of [['kadin1', 1, -14, 44], ['erkek1', 0, 20, 45], ['erkek2', 0, 44, 14], ['kadin2', 1, -40, -8], ['kadin1', 1, 30, -30], ['erkek1', 0, -26, -34]]) Y.push({ m, t: m.slice(0, -1), b, x, z, a: 0 });
    /* yürünen boş noktalar */ for (let i = 0; i < 400 && this.N.length < 44; i++) { const a = hash2(i, 71) * TAU, r = 39 + hash2(i, 73) * 26, x = Math.cos(a) * r, z = Math.sin(a) * r; if (COL.free(x, z, 1.5) && slopeAt(x, z) < .3 && !this.N.some(n => dist2(n[0], n[1], x, z) < 6.5)) this.N.push([x, z]); }
  },
  acikYol(x, z, u, v) { const d = dist2(x, z, u, v), n = Math.ceil(d / .9); for (let i = 1; i < n; i++) { const t = i / n; if (!COL.free(lerp(x, u, t), lerp(z, v, t), .5)) return 0; } return 1; },
  kur(y) {
    const b = new Human({ cls: 'alp', body: y.b, dye: 0, skin: 1, hair: 0, tier: 1, npc: y.m }, y.b ? .96 : 1); if (y.sl) b.weapon(wGenome(...y.sl)); const h = { y, b, pos: b.root.position, ry: y.a, v: 0, bk: 1 + rnd() * 3, g: null, say: null, fk: 0 }; h.pos.set(y.sx ?? y.x, 0, y.sz ?? y.z); h.pos.y = walkH(h.pos.x, h.pos.z); G.scene.add(b.root); this.L.push(h); y.h = h;
  },
  sil(h) { h.y.sx = h.pos.x; h.y.sz = h.pos.z; h.y.h = null; h.b.dispose(); this.L.splice(this.L.indexOf(h), 1); },
  adim(dt) {
    const p = G.pl, P = p.pos, r = Math.hypot(P.x, P.z), dis = r > 150 || ADA.on || KULE.on || ZIN.on; if (!this.Y) { if (G.now < 3) return; this.yerler(); return; }
    if ((this.t -= dt) < 0) { this.t = .4; for (const h of [...this.L]) if (dis || dist2(P.x, P.z, h.pos.x, h.pos.z) > 74) this.sil(h); if (!dis && this.L.length < (Rn.qi === 0 ? 6 : 12)) { let b = null, u = Rn.qi === 0 ? 40 : 58; for (const y of this.Y) if (!y.h) { const d = dist2(P.x, P.z, y.sx ?? y.x, y.sz ?? y.z); if (d < u) { u = d; b = y; } } if (b) this.kur(b); } }
    for (const h of this.L) {
      const y = h.y, Q = h.pos, d = dist2(P.x, P.z, Q.x, Q.z), dk = Rn.cam.position.distanceTo(Q), b = h.b; let v = 0, ya = y.a;
      if (!y.dur) {
        if (d < 2.6 && !p.ride) ya = Math.atan2(P.x - Q.x, P.z - Q.z); else if (h.g) { const dx = h.g[0] - Q.x, dz = h.g[1] - Q.z, u = Math.hypot(dx, dz); ya = Math.atan2(dx, dz); v = u < .5 ? 0 : 1.25; if (u < .5 || (h.tk = (h.tk || 0) + (h.v < .3 ? dt : -dt * .5)) > 3) { h.g = null; h.tk = 0; h.bk = 3 + rnd() * 9; if (rnd() < .4) b.play(rnd() < .5 ? 'wave' : 'yes', 1.6); } }
        else { ya = h.ry; if ((h.bk -= dt) < 0) { const A = this.N.filter(n => { const u = dist2(n[0], n[1], Q.x, Q.z); return u > 5 && u < 22; }); for (let i = 0; i < 5 && A.length && !h.g; i++) { const n = A[Math.floor(rnd() * A.length)]; if (this.acikYol(Q.x, Q.z, n[0], n[1])) h.g = n; } h.bk = 2; } }
        h.v = damp(h.v, v, 4, dt); h.ry = angDamp(h.ry, ya, 4, dt); if (h.v > .05) { Q.x += Math.sin(h.ry) * h.v * dt; Q.z += Math.cos(h.ry) * h.v * dt; COL.resolve(Q, .4); } Q.y = damp(Q.y, walkH(Q.x, Q.z), 14, dt);
      } else { if (d < 5 && y.t !== 'muhafiz') ya = Math.atan2(P.x - Q.x, P.z - Q.z); h.ry = angDamp(h.ry, ya, 4, dt); if (y.ey && !b.act && (h.bk -= dt) < 0) { h.bk = 3 + rnd() * 5; b.play(y.ey, 3.2 + rnd() * 3); } }
      b.root.rotation.y = h.ry; b.root.visible = dk < 110; if (b.root.visible) { b.setLod(lodSec(dk + 2)); const od = dk > 40 ? 3 : dk > 24 ? 2 : 1; if (++h.fk % od === 0) b.update(dt * od, { mv: h.v / 5.9, walk: 1, hold: y.sl ? 1 : 0 }); }
      if (y.nota && d < 26 && rnd() < dt * 1.6) Fx.p(Q.x + (rnd() - .5) * .7, Q.y + 1.9, Q.z + (rnd() - .5) * .7, (rnd() - .5) * .5, .8, (rnd() - .5) * .5, 1.5, .26, _cA.set(pick(rnd, ['#ffd46a', '#8fe8ff', '#ff9ac0'])), { a: .9 });
      if (d < 4.2 && !UI.busy() && !(G.combat > 0) && (h.sk || 0) < G.now) { h.sk = G.now + 40 + rnd() * 30; const F = HLF[y.t] || HLF.erkek; h.say = { t: F[Math.floor(rnd() * F.length)], e: G.now + 4.5 }; if (!y.dur) b.play('wave', 1.6); }
    }
  }
};
