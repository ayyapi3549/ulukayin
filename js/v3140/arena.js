'use strict';
/* ==================== ER MEYDANI: gölge dövüşleri ve düello ==================== */
/* Gölge dövüşü: rakip, gerçek bir oyuncunun ya da bir gezginin kılığındaki yapay zekâdır; sayfada açıkça yazar.
   Düello: aynı dünyadaki iki oyuncu karşı karşıya. Can ve vuruş ikisinde de eşitlenir, hüner kazanır. */
const ARK = [[0, _t('37d2u7g', 'Er'), '#d9d2c4'], [1100, _t('rhyuobq', 'Alp'), '#4fc3b8'], [1250, _t('br71qeq', 'Bahadır'), '#6ab8ff'], [1450, _t('ou9y7sn', 'Yabgu'), '#d28bff'], [1700, _t('w0yp0z4', 'Han'), '#ffb23e'], [2000, _t('7bs6lbh', 'Kağan'), '#ff5a3a']], ARG = 5, ART = 15, ARSN = 100, ARCAN = 100;
const arKat = p => { let i = 0; while (i < ARK.length - 1 && p >= ARK[i + 1][0]) i++; return i; };

/* ---------- yapay rakip ---------- */
class Rakip extends Hero {
  constructor(p, guc, scene) {
    super(p, scene); const P = G.pl; this.guc = guc; this.max = this.hp = Math.round(P.atk * ARCAN * guc); this.vur = P.max / 25 * guc; this.h = 2; this.r = .5; this.st = 'chase'; this.cds = [2.5, 5, 9, 14]; this.cd = 1; this.dus = 1; this.yan = rnd() < .5 ? 1 : -1; this.yt = 1; this.rl = 0; this.inv = 0; this.kv = V3(); this.poi = undefined; this.sif = 0;
  }
  get target() { return G.pl.alive ? G.pl : null; }
  hurt(d, o = {}) {
    if (!this.alive || Arena.hz) return; if (this.inv > 0) { Fx.float(V3(this.pos.x, this.pos.y + 2.2, this.pos.z), _t('lysyx57', 'Kaçtı'), '#bfe8ff', .9); return; } if (this.shT > 0) d *= .5; this.hp -= d; this.body.flash(.6, o.crit ? '#fff0c0' : '#ffd8c0'); if (o.slow) this.slow = o.slow; if (o.kb && !this.wolf) { const a = Math.atan2(this.pos.x - G.pl.pos.x, this.pos.z - G.pl.pos.z); this.kv.x += Math.sin(a) * o.kb * 5; this.kv.z += Math.cos(a) * o.kb * 5; } if (!this.body.act && rnd() < .25) this.play('hit', .22);
    if (this.hp <= 0) { this.hp = 0; this.alive = false; this.setWolf(0); this.play('die', 2.2); this.shield(0); Arena.bitti(1); }
  }
  /** beceri hasarı: oyuncunun canına oranla */
  dm(k) { const f = (x, z, r, kk, o) => { const p = G.pl; if (Arena.on && this.alive && dist2(x, z, p.pos.x, p.pos.z) < r + .4 && p.pos.y - this.pos.y < 2.6 && !o?.once?.has(p)) { o?.once?.add(p); G.hurtPl(this.vur * kk * k, this, 1); } }; f.chain = (s, tg, K) => { const p = G.pl; Fx.bolt(s, V3(p.pos.x, p.pos.y + 1, p.pos.z), CCOL.kam); Fx.burst(V3(p.pos.x, p.pos.y + 1, p.pos.z), 14, CCOL.kam, { v: 5 }); f(p.pos.x, p.pos.z, 1.5, K.k); }; return f; }
  beceri(i) {
    const p = G.pl, c = this.p.c, C = CLS[c], SK = becl(c, takm(this) === 'mizrak'), T = p.pos.clone(), g = [.55, .6, .5, .85][i]; this.cds[i] = SK[i].cd * (1.5 - this.guc * .3) * (i === 3 ? 1.1 : 1); this.haz = g; Fx.glint(V3(this.pos.x, this.pos.y + 1.7, this.pos.z), i === 3 ? '#ffb23e' : '#ff5a3a', i === 3 ? 1.2 : .8);
    if (i === 2 && c !== 'yayci') { setTimeout(() => { if (!this.alive || !Arena.on) return; skillFx(this, 2, this.pos, null, null); if (c === 'alp') { this.shT = 5; this.shield(1); } else if (c === 'boru') this.hiz = 6; else this.hp = Math.min(this.max, this.hp + this.max * .08); }, 60); return; }
    const uz = i === 3 && c !== 'boru' || (c === 'kam' || c === 'yayci') && i === 1; if (uz) Fx.tele(T.x, T.z, Math.min(6, SK[i].r), g + .5, '#ff5a3a'); else Fx.tele(this.pos.x + Math.sin(this.ry) * 1.6, this.pos.z + Math.cos(this.ry) * 1.6, 3, g, '#ff5a3a');
    setTimeout(() => { if (!this.alive || !Arena.on || Arena.hz) return; this.ry = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z); if (c === 'boru' && i === 3) { this.setWolf(1); this.wfT = 9; } if (i === 2 && c === 'yayci') { this.kv.x -= Math.sin(this.ry) * 13; this.kv.z -= Math.cos(this.ry) * 13; } if (i === 0 && (c === 'boru' || c === 'alp')) { this.kv.x += Math.sin(this.ry) * 9; this.kv.z += Math.cos(this.ry) * 9; } skillFx(this, i, uz ? T : p.pos, p, this.dm(i === 3 ? 1.05 : .95)); }, g * 1000);
  }
  update(dt) {
    const P = this.pos, p = G.pl, c = this.p.c, C = CLS[c], K = KULE; for (let i = 0; i < 4; i++) this.cds[i] -= dt; for (const k of ['cd', 'rl', 'inv', 'slow', 'hiz', 'haz', 'yt']) if (this[k] > 0) this[k] -= dt; if (this.shT > 0 && (this.shT -= dt) <= 0) this.shield(0); if (this.wfT > 0 && (this.wfT -= dt) <= 0) this.setWolf(0);
    P.x += this.kv.x * dt; P.z += this.kv.z * dt; this.kv.multiplyScalar(Math.exp(-6 * dt)); let sp = 0, mx = 0, mz = 0;
    if (this.alive && p.alive && !Arena.hz) {
      const dx = p.pos.x - P.x, dz = p.pos.z - P.z, d = Math.hypot(dx, dz) || .01, uz = C.rng > 5 && !this.wolf, rg = this.wolf ? 3 : C.rng - (uz ? 1.5 : .4), a = Math.atan2(dx, dz); if (this.yt <= 0) { this.yt = .8 + rnd() * 1.4; this.yan = rnd() < .5 ? 1 : -1; }
      /* oyuncunun büyük vuruşundan kaçınma */
      if (this.rl <= 0 && !this.haz && p.body.act && /^(a4|spin|cast)$/.test(p.body.act) && d < 7 && rnd() < dt * (.9 + this.guc)) { this.rl = 4.5 - this.guc; this.inv = .42; this.play('roll', .5); const q = a + PI / 2 * this.yan; this.kv.x += Math.sin(q) * 12; this.kv.z += Math.cos(q) * 12; }
      if (!(this.haz > 0)) {
        const i = [3, 2, 1, 0].find(i => this.cds[i] <= 0 && (i !== 3 || this.hp < this.max * .75) && (i !== 2 || this.hp < this.max * .85) && d < (uz ? C.rng : i === 0 ? 7 : 4.5));
        if (i !== undefined && !this.wolf && !this.body.act) this.beceri(i);
        else if (d > rg) { mx = dx / d; mz = dz / d; sp = 5.6; } else { if (uz && d < 5) { mx = -dx / d + dz / d * this.yan * .8; mz = -dz / d - dx / d * this.yan * .8; sp = 4.6; } else if (uz) { mx = dz / d * this.yan; mz = -dx / d * this.yan; sp = 2.6; } if (this.cd <= 0 && !(this.body.act && /roll|cast|spin|roar/.test(this.body.act))) { this.ry = a; const w = this.wolf ? 1.35 : 1; const y = (n, F) => { if (!Arena.on || !this.alive) return; const q = dist2(P.x, P.z, p.pos.x, p.pos.z); if (q < (uz ? 99 : C.rng + 1)) G.hurtPl(this.vur * C.cd * (F ? 1.5 : 1) * w, this, 1); }; this.cd = G.atkFx(this, p, y) * 1.12 / (this.hiz > 0 ? 1.3 : 1); if (uz) sp = 0; } }
      } this.ry = angDamp(this.ry, a, 9, dt); if (this.slow > 0) sp *= .55; if (this.hiz > 0) sp *= 1.25; const m = Math.hypot(mx, mz) || 1; P.x += mx / m * sp * dt; P.z += mz / m * sp * dt; if (d < .9) { P.x -= dx / d * (.9 - d); P.z -= dz / d * (.9 - d); }
    }
    const q = dist2(P.x, P.z, K.x, K.z); if (q > K.r - 1.2) { P.x = K.x + (P.x - K.x) * (K.r - 1.2) / q; P.z = K.z + (P.z - K.z) * (K.r - 1.2) / q; } P.y = KULE.y; this.mv = damp(this.mv, sp ? sp / 5.6 : 0, 9, dt); this.hpf = this.hp / this.max; this.draw(dt, { fight: true });
  }
}

/* ---------- düelloda karşındaki gerçek oyuncu ---------- */
class DuelloEs {
  constructor(o) { this.o = o; this.h = 2; this.r = .5; this.max = 1000; this.st = 'chase'; this.bek = 0; this.bt = 0; }
  get pos() { return this.o.pos; } get alive() { return this.o.alive && Arena.on; } get name() { return this.o.name; } get lv() { return this.o.lv; } get hp() { return this.max * clamp(this.o.hpf ?? 1, 0, 1); }
  hurt(d) { if (Arena.hz) return; this.bek += d / (G.pl.atk * ARCAN) * (Arena.ag || 1); this.o.body.flash(.5, '#ffd8c0'); }
  update(dt) { const P = G.pl.pos, dx = P.x - this.pos.x, dz = P.z - this.pos.z, d = Math.hypot(dx, dz); if (d < .95) { const k = d > .05 ? (.95 - d) * .5 / d : 0; P.x += dx * k + (d > .05 ? 0 : .3 * (Arena.taraf ? 1 : -1)); P.z += dz * k; } this.bt -= dt; if (this.bek > 0 && this.bt <= 0) { this.bt = .2; Net.ev('dv', this.o.net.id, +Math.min(.4, this.bek).toFixed(4)); this.bek = 0; } }
}

const Arena = {
  on: 0, hz: 0, r: null, tur: '',
  get d() { const S = G.S, d = S.arn && typeof S.arn === 'object' ? S.arn : (S.arn = {}); if (!Number.isFinite(d.p)) d.p = 1000; if (Birik.don(d, ARG, ART)) d.tz = (d.tz | 0) + 1; for (const k of ['w', 'l', 'en', 'dw', 'ser']) d[k] = d[k] | 0; return d; },
  kalan() { return Birik.kalan(this.d, ARG + Yar.hak()); },
  /** üç rakip: kolay, denk, zor. Adlar sıralamadaki gerçek oyunculardan, yetmezse gezginlerden */
  rakipler() {
    const d = this.d, S = G.S, k = d.g + ':' + d.tz + ':' + d.n + ':' + S.lvl; if (this.rk?.k === k) return this.rk.L; const r = mulberry(hashStr(S.kim + k)), H = Net.lbd.filter(q => q.id !== Net.uid && typeof q.n === 'string' && str(q.n, 16).trim() && str(q.n, 16) !== S.name).map(q => ({ n: str(q.n, 16), c: CLS[q.c] ? q.c : pick(r, Object.keys(CLS)), l: num(q.l, 1, LVEN, S.lvl) | 0, g: 1 })), T = arKat(d.p);
    for (const o of G.others.values()) H.push({ n: o.name, c: o.p.c, l: o.lv, g: 1, p: o.p }); H.sort(() => r() - .5); const kl = new Set();
    const L = [[.8, 10, 6], [1, 18, 9], [1.24, 30, 12]].map(([z, a, e], i) => { let h = H.find(q => !kl.has(q.n) && r() < .8); if (!h) { let n, t = 0; do n = pick(r, BOTN); while ((kl.has(n) || n === S.name) && t++ < 20); h = { n, c: pick(r, Object.keys(CLS)), l: Math.max(1, S.lvl + (r() * 5 | 0) - 2) }; } kl.add(h.n); const ti = clamp(Math.floor(S.lvl / 11) + (i === 2 ? 1 : 0), 0, 4), zor = z * (1 + T * .03); return { ad: h.n, g: !!h.g, kz: i, guc: zor, a, e, sg: Math.round(G.power() * Math.pow(zor, 1.8)), p: h.p ? h.p : cleanP({ n: h.n, c: h.c, b: r() < .5 ? 1 : 0, d: r() * 6 | 0, k: r() * 4 | 0, h: r() * 5 | 0, t: ti, lv: h.l, w: wGenome(h.c, ti, r() * 9 | 0), wn: i === 2 ? ['#ff4a3a', '#3a0c12', 1] : null, co: i === 2 && r() < .5 ? pick(r, SUS.kost).k : null }) }; }); this.rk = { k, L }; return L;
  },
  uygun() { const p = G.pl; if (this.on || !p.alive) return 0; if (Kule.on || Zindan.on) { UI.toast(Zindan.on ? _t('9errrdh', 'Önce zindandan çık') : _t('xpxo6sm', 'Önce kuleden in')); return 0; } if (!Isin.gec()) return 0; return 1; },
  gir(tur, kur) {
    const p = G.pl, P = p.pos; Etk.birak(); Balik.bitir(); UI.close(); UI.auto(0); G.way = null; Kule.kur(); this.tur = tur; this.ev = { x: P.x, y: P.y, z: P.z }; if (Math.hypot(P.x, P.z) > W.R - 10 && !ADA.on) this.ev = { x: 6, z: 58 }; this.on = 1; this.hz = 1; this.son = 0; Rn.black_ = 1; Snd.fx('quest'); UI.bsil(); $('#toasts').replaceChildren();
    setTimeout(() => { if (!this.on) return; KULE.on = 1; Kule.gs.visible = false; Kule.as.visible = true; Kule.hm.color.set('#ffb03a').multiplyScalar(1.8); G.scene.add(Kule.g); if (p.ride) p.setRide(0); p.setWolf(0); p.wfT = 0; const s = tur === 'duello' && this.taraf ? -1 : 1; P.set(KULE.x, KULE.y, KULE.z + (tur === 'tek' ? 13 : 7 * s)); p.vel.set(0, 0, 0); p.vy = 0; p.gr = 1; p.air = 0; p.ry = s > 0 ? PI : 0; p.eng = false; p.hp = p.max; p.mp = p.mpm; for (let i = 0; i < 4; i++) p.cds[i] = 0; if (p.pet) p.pet.pos.copy(P); this.r = kur(); p.target = this.r; G.cam.snap = 1; G.cam.yaw = p.ry; Rn.black_ = 0; Etk.kut(1); this.bek = tur === 'duello' ? 4.2 : 3.4; this.sure = this.top = tur === 'tek' ? TEKS : ARSN; if (tur === 'tek') Tek.duyur(this.r); else UI.banner(this.r.name, tur === 'duello' ? _t('2uwmyle', 'Düello. Can ve vuruş eşitlendi') : _t('bb59avy', '{0} · {1}. seviye {2}', tur === 'tug' ? TUGL[Tug.saldiri].ad : _t('j5p85d3', 'Er Meydanı'), this.rak.p.sv, CLS[this.rak.p.c].ad), 'boss'); }, 420);
  },
  basla(i) { if (!this.uygun()) return; const L = this.rakipler(), R = L[i]; if (!R) return; if (!this.kalan()) { UI.toast(_t('asefhph', 'Dövüş hakkın bitti. Yarın {0} yenisi gelir', ARG)); return; } this.rak = R; this.gir('golge', () => { const r = new Rakip(R.p, R.guc, G.scene); r.pos.set(KULE.x, KULE.y, KULE.z - 7); r.ry = 0; return r; }); },
  adim(dt) {
    if (!this.on || !KULE.on || !this.r) return; const p = G.pl, P = p.pos, K = KULE, d = dist2(P.x, P.z, K.x, K.z); for (const s of Kule.bu) s.quaternion.copy(Rn.cam.quaternion); Kule.ha.forEach((h, i) => h.rotation.set(PI / 2 + Math.sin(G.now * .3 + i * 2) * .12, Math.cos(G.now * .24 + i) * .12, 0)); if (d > K.r - .6 && d < K.r + 40) { const q = (K.r - .6) / d; P.x = K.x + (P.x - K.x) * q; P.z = K.z + (P.z - K.z) * q; } if (p.fly || p.ride) p.setRide(0); if (!this.r.yok && this.r.update(dt) === false) this.r.yok = 1; if (this.tur === 'tek') Tek.meydan(); G.combat = this.son ? 0 : 1;
    if (this.tur === 'duello' && !this.son && (!G.others.has(this.r.o.net.id))) { this.bitti(1, _t('uvpl7ul', 'Rakibin ayrıldı')); return; }
    if (this.hz) { const o = Math.ceil(this.bek); this.bek -= dt; const n = Math.ceil(this.bek); p.hp = p.max; p.vel.set(0, 0, 0); if (n !== o && n < 4) { Snd.fx(n > 0 ? 'ui' : 'win', 1); UI.banner(n > 0 ? String(n) : _t('tnoymvg', 'Dövüş'), '', 'rg'); } Etk.yaz(this.r.name, _t('u4gw2bk', 'Hazır ol'), 1); if (this.bek <= 0) { this.hz = 0; this.shp = p.hp; this.ag = 1; p.target = this.r; p.eng = false; } return; }
    /* meydanda şifa zayıftır, düelloda dövüş uzadıkça vuruşlar ağırlaşır: kimse sonsuza dek dayanamaz */
    if (this.son) return; { const h = p.hp - this.shp; if (h > 0 && p.alive) p.hp = this.shp + h * (this.tur === 'duello' ? .12 : this.tur === 'tek' ? 1 : .5); this.shp = p.hp; } this.sure -= dt; this.ag = this.tur === 'duello' ? 1 + Math.max(0, ARSN - 18 - this.sure) * .05 : 1; if (!p.alive) { this.bitti(0); return; } if (this.sure <= 0) { if (this.tur === 'tek') { this.bitti(0, _t('5yd2bfx', 'Süre doldu')); return; } const a = p.hp / p.max, b = this.r.hp / this.r.max; this.bitti(a > b ? 1 : 0, _t('5yd2bfx', 'Süre doldu')); return; } Etk.yaz(this.tur === 'duello' ? _t('1bqrhel', 'Düello') : this.tur === 'tug' ? TUGL[Tug.saldiri].ad : this.tur === 'tek' ? this.r instanceof MuhurBoss ? _t('4fojl1t', 'Yedi Mühür') : _t('8zoyjmn', 'Ata Sınavı {0}. basamak', this.r.no) : _t('j5p85d3', 'Er Meydanı'), _t('rnfa0qg', 'Kalan süre {0}', esur(this.sure)), this.sure / this.top);
  },
  bitti(v, ne) {
    if (this.son || !this.on) return; this.son = 1; const d = this.d, p = G.pl, S = G.S; if (this.tur === 'tug') Tug.sonuc(v, ne); else if (this.tur === 'tek') Tek.sonuc(v, ne); else if (this.tur === 'duello') { if (!v) Net.ev('dl', this.r.o.net.id); if (v) { d.dw++; Etk.ver(5); G.addXp(Math.round(dkXp(S.lvl, 1.5))); Oba.olay('arena'); } UI.banner(v ? _t('p72k1hp', 'Düelloyu kazandın') : _t('nja2cq2', 'Bu kez olmadı'), ne || (v ? _t('qpvavdv', '{0} yenildi', this.r.name) : _t('g883tpv', '{0} daha hızlıydı', this.r.name))); }
    else { const R = this.rak, o = d.p, k0 = arKat(o); d.n++; d.p = Math.max(800, d.p + (v ? R.a : -R.e)); v ? (d.w++, d.ser++) : (d.l++, d.ser = 0); if (v && d.ser > 2) d.p += 3; d.en = Math.max(d.en, d.p); const k1 = arKat(d.p); if (v) { Etk.ver(4 + k1 + R.kz * 2); G.gold((50 + S.lvl * 18) * (1 + R.kz * .4)); G.addXp(Math.round(dkXp(S.lvl, 2 + R.kz))); if (R.kz === 2) S.dust++; Oba.olay('arena'); } else G.addXp(Math.round(dkXp(S.lvl, .8))); UI.banner(k1 > k0 ? _t('i0n33o1', '{0} oldun', ARK[k1][1]) : v ? _t('4eb3lw5', 'Zafer') : _t('nhzr17z', 'Yenildin'), _t('4vidnzx', '{0}Meydan puanı {1} → {2}', ne ? ne + ' · ' : '', o, d.p)); }
    Snd.fx(v ? 'win' : 'die', v ? 1 : .6); if (v) { Fx.pillar(p.pos, 2.6, 20, '#ffc24a', 1.6); if (p.alive) p.play('roar', 1.6); } else if (this.r instanceof Rakip) { this.r.setWolf(0); this.r.play('roar', 1.6); } p.target = null; p.eng = false; UI.dirty = 1;
    if (this.tur === 'golge' || this.tur === 'duello' && v) G.save(1);
    this.donusT = setTimeout(() => this.cik(), Son.on ? 5200 : 3000);
  },
  cik(m) {
    if (!this.on || this.cikiyor || !this.r && !this.son) return; if (!this.son && !m) return; if (!this.son) { this.bitti(0, m); return; }
    // Elle dönülürse maçın eski zamanlayıcısı sonraki etkinliği kapatmasın.
    this.cikiyor = 1; clearTimeout(this.donusT);
    Rn.black_ = 1; Etk.kut(0); const mh = this.r instanceof MuhurBoss; setTimeout(() => { this.cikiyor = this.on = 0; this.hz = 0; KULE.on = 0; Kule.g?.removeFromParent(); const p = G.pl; if (this.r instanceof Rakip) this.r.dispose(); else if (this.tur === 'tek') Tek.topla(this.r); this.r = null; if (!p.alive) { p.alive = true; p.body.stop(); UI.dead(0); } p.hp = p.max; p.mp = p.mpm; p.inv = 2; p.pos.set(this.ev.x, walkH(this.ev.x, this.ev.z), this.ev.z); p.vel.set(0, 0, 0); p.vy = 0; p.target = null; p.eng = false; if (p.pet) p.pet.pos.copy(p.pos); G.cam.snap = 1; G.combat = 0; Rn.black_ = 0; G.save(1); if (this.tur === 'tug') Tug.dondu(); if (this.tur === 'tek') setTimeout(() => !UI.mesgul() && !(G.combat > 0) && (mh ? UI.open('muhur') : UI.open('ada', 'tek')), 500); if (this.tur === 'golge') setTimeout(() => !UI.mesgul() && !(G.combat > 0) && UI.open('arena'), 500); }, 420);
  },
  isik() { return this.kalan() > 0 && Rehber.acik('arena') && this.d.gr !== this.d.g; },
  /* ---------- düello çağrısı ---------- */
  cagir(id) { const o = G.others.get(id); if (!o || !this.uygun()) return; this.cg = { id, t: Date.now() }; Net.ev('dc', id); UI.toast(_t('a9wwbkr', '{0} düelloya çağrıldı. Yanıt bekleniyor', o.name), 'good'); },
  duelloBasla(id, taraf) { const o = G.others.get(id); if (!o || !this.uygun()) return; this.taraf = taraf; this.gir('duello', () => new DuelloEs(o)); },
  olay(q, t, a) {
    const o = G.others.get(q.id), ben = G.peerId(); if (!o || a[0] !== ben) return; if (t === 'dc') { if (this.on || Kule.on || Zindan.on || this.sus?.[q.id] > Date.now()) { Net.ev('dr', q.id); return; } Cagri.ac({ k: 'du' + q.id, ad: _t('ywiz1ol', '{0} seni düelloya çağırıyor', o.name), s: _t('6hb50xm', 'Can ve vuruş ikinizde de eşit. Kaybeden bir şey yitirmez.'), ev: _t('150ndkr', 'Kabul et'), evet: () => { if (this.uygun() && G.others.has(q.id)) { Net.ev('dk', q.id); this.duelloBasla(q.id, 1); } }, hayir: () => { (this.sus ||= {})[q.id] = Date.now() + 6e4; Net.ev('dr', q.id); } }); }
    else if (t === 'dk') { if (this.cg?.id === q.id && Date.now() - this.cg.t < 4e4) { this.cg = null; this.duelloBasla(q.id, 0); } } else if (t === 'dr') { if (this.cg?.id === q.id) { this.cg = null; UI.toast(_t('713luvy', '{0} şimdi düello istemiyor', o.name)); } }
    else if (this.on && this.tur === 'duello' && this.r?.o === o && !this.son) { if (t === 'dv' && !this.hz) { const p = G.pl; G.hurtPl(p.max * num(a[1], 0, .45, 0), this.r, 1); } else if (t === 'dl') this.bitti(1); }
  }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const f = G.foes; G.foes = function () { if (Arena.on) { const L = Arena.r?.alive ? [Arena.r] : []; if (Arena.tur === 'tek') for (const m of G.mobs) if (m.alive && m.meyd) L.push(m); return L; } return f.call(this); };
  const e = G.netEv; G.netEv = function (q, t, a) { if (/^d[ckrvl]$/.test(t)) { Arena.olay(q, t, a); return; } return e.call(this, q, t, a); };
  const r = G.revive; G.revive = function () { if (Arena.on) { Arena.bitti(0); return; } return r.call(this); };
  const i = Player.prototype.potion; Player.prototype.potion = function (...a) { if (Arena.on && Arena.tur !== 'tek') { if (!G.auto) UI.toast(_t('l834rqr', 'Meydanda iksir içilmez')); return; } return i.apply(this, a); };
  const s = G.otherStep; G.otherStep = function (o, dt) { if (Arena.on && Arena.tur === 'duello' && Arena.r?.o === o) { const x = KULE.x; KULE.x = 1e6; try { return s.call(this, o, dt); } finally { KULE.x = x; } } return s.call(this, o, dt); };
  const k = Etk.katil; Etk.katil = function (...a) { if (Arena.on) return; return k.apply(this, a); }; const g = Kule.gir; Kule.gir = function () { if (Arena.on) return; return g.call(this); };
}

PAN.arena = {
  ad: _t('j5p85d3', 'Er Meydanı'), st: 1,
  sec: U_ => U_.st.i ??= 1,
  body(U_) {
    const d = Arena.d, L = Arena.rakipler(), i = this.sec(U_), k = arKat(d.p), n = Arena.kalan(), N = ARK[k + 1], S = G.S, sg = G.power(), O = [...G.others.values()]; if (d.gr !== d.g) { d.gr = d.g; UI.dirty = 1; }
    return `<div class="unust ark" style="--c:${ARK[k][2]}"><span><b>${ARK[k][1]}</b><small>${_t('w727ihm', '{0} · {1} zafer, {2} yenilgi', N ? _t('dols9gd', '{0} için {1} puan', N[1], N[0] - d.p) : _t('n0na4qo', 'En üst basamaktasın'), d.w, d.l)}</small></span><span class="unsay"><b>${d.p}</b><small>${_t('z3o2qbq', 'meydan puanı')}</small></span></div>${N ? `<span class="bar xp" style="height:9px"><u style="transform:scaleX(${clamp((d.p - ARK[k][0]) / (N[0] - ARK[k][0]), 0, 1).toFixed(3)})"></u></span>` : ''}
<h3>${_t('gxq64pq', 'Rakiplerin')} <small class="note">${_t('bzbzyi2', '{0} dövüş hakkın var{1}', n, Birik.birikmis(d, ARG) ? _t('rku1f99', ', {0} tanesi birikmiş', Birik.birikmis(d, ARG)) : '')}</small></h3>
<div class="arl">${L.map((r, j) => `<button data-a="arsec" data-v="${j}" class="${j === i ? 'sel' : ''}" aria-pressed="${j === i}"><img alt="" src="${Icon.hero(r.p.l, r.p.w)}"><span><b>${esc(r.ad)}</b><small>${_t('iu9fa9y', '{0}. seviye {1} · {2}', r.p.sv, CLS[r.p.c].ad, r.g ? _t('mqsesdi', 'gölgesi') : _y(_t('014o5qb', 'gezgin')))}</small><small>${_t('fg8zx9h', 'SG <b {0}>{1}</b>', ` class="${r.sg > sg * 1.05 ? 'dn' : 'up'}"`, Sg.kisa(r.sg))}</small></span><span class="ap"><b>+${r.a}</b><small>${[_t('bs3w3zr', 'Kolay'), _t('bjce5xj', 'Denk'), _t('bw9o9k', 'Zor')][r.kz]}</small></span></button>`).join('')}</div>
<div class="row" style="margin-top:10px"><button class="btn gold" data-a="argir" data-v="${i}" ${n ? '' : 'disabled'}>${n ? _t('0n02pox', 'Meydana çık') : _t('oj4s3s7', 'Yarın yine gel')}</button><span class="cost">${_t('wrh8gg6', '{0} tamga, altın{1}', 4 + k + L[i].kz * 2, L[i].kz === 2 ? _t('qh6bb8t', ', 1 düş tozu') : '')}</span></div>
<p class="note">${_t('k8pcpul', 'Her gün {0} hak gelir, kullanmadığın birikir, en çok {1} olur. Rakipleri yapay zekâ oynatır. “Gölgesi” yazanlar sıralamadaki gerçek oyuncuların adını ve sınıfını taşır.', ARG, ART)}</p>
<h3>${_t('o6t21u3', 'Dostunla düello')}</h3>${O.length ? `<div class="li">${O.map(o => `<div><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${esc(o.name)}</b><small>${_t('o178b15', '{0}. seviye {1}', o.sv, CLS[o.p.c].ad)}</small></span><button class="btn" data-a="duello" data-v="${esc(o.net.id)}">${_t('dw4a5u5', 'Çağır')}</button></div>`).join('')}</div>` : `<p>${_t('ytkiplh', 'Aynı dünyada bir dostun olunca burada görünür. Düelloda can ve vuruş eşitlenir, seviye fark etmez.')}</p>`}${d.dw ? `<p class="note">${_t('d7tmx01', '{0} düello kazandın.', d.dw)}</p>` : ''}
<h3>${_t('0ik9a0m', 'Basamaklar')}</h3><div class="kzs">${ARK.map((a, j) => `<div class="${j <= k ? 'ar' : ''}" style="--c:${a[2]}"><b>${a[1]}</b><small>${_t('pg2l0as', '{0} · zafer başına +{1} tamga', j ? _t('08mcbkz', '{0} puan', a[0].toLocaleString(YER)) : _t('tdh3pbl', 'Başlangıç'), j)}</small></div>`).join('')}</div>`;
  },
  alt(U_) { const n = Arena.kalan(), i = this.sec(U_), r = Arena.rakipler()[i]; return `<div class="alt"><small>${_t('xkafvch', 'SG {0} · {1}', Sg.kisa(r.sg), [_t('bs3w3zr', 'Kolay'), _t('bjce5xj', 'Denk'), _t('bw9o9k', 'Zor')][r.kz])}</small><button class="btn gold" data-a="argir" data-v="${i}" ${n ? '' : 'disabled'}>${n ? _t('tnoymvg', 'Dövüş') : _t('kd4dgrq', 'Yarın')}</button></div>`; },
  stage(U_) { const r = Arena.rakipler()[this.sec(U_)]; return [Stage.hero(r.p), { h: 2.3, w: 1.7, c: ARK[Math.min(5, arKat(Arena.d.p) + r.kz)][2], yaw: .35 }, r.ad, _t('t83udxj', 'er meydanı')]; }
};
Object.assign(ACT, { arsec(v, U_) { U_.st.i = +v; UI.redraw(1); }, argir(v) { Arena.basla(+v); }, duello(v) { UI.close(); Arena.cagir(v); } });
UNV.push(
  { k: 'er1', g: 'savas', r: 1, ad: _t('aaftb7f', 'Meydan Eri'), s: _t('tev1s40', 'Er Meydanı’nda bir dövüş kazan'), n: 1, h: S => S.arn?.w || 0, o: { atk: 1, crit: 1 } },
  { k: 'er2', g: 'savas', r: 3, ad: _t('4e6wyxy', 'Meydanın Bahadırı'), s: _t('8wk2vmh', 'Er Meydanı’nda 40 dövüş kazan'), n: 40, h: S => S.arn?.w || 0, o: { atk: 4, kh: 8, bk: 2 } },
  { k: 'er3', g: 'savas', r: 5, ad: _t('is5vnt1', 'Meydanın Kağanı'), s: _t('fosb7ql', 'Er Meydanı’nda 2.000 puana ulaş'), n: 2000, h: S => S.arn?.en || 0, o: { atk: 8, hp: 5, crit: 3, bk: 3 } },
  { k: 'er4', g: 'savas', r: 2, ad: _t('lvcwo70', 'Düello Ustası'), s: _t('pzw33kl', 'Gerçek oyunculara karşı 10 düello kazan'), n: 10, h: S => S.arn?.dw || 0, o: { spd: 3, kh: 8 } }
);
