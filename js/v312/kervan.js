'use strict';
/* ==================== GÖÇ KERVANI ==================== */
/* Üstünde çadır taşıyan araba, geyiklerin ardında yoldan Kökova’ya iner. Yeri saate bağlıdır; aynı dünyadaki herkes aynı arabayı korur.
   Yağmacılar ortak kimlik taşır: birinin vurduğu, ötekinin ekranında da yaralanır. */
const KRV = { r0: 352, r1: 84, bas: 12, v: 1.06, n: 7, sonKol: 122 };
ETUR.kervan = { ad: _t('n503zfd', 'Göç Kervanı'), ic: 'oba', c: '#ffb86a', s: _t('7ewc9ox', 'Çadır yüklü araba Kökova’ya iniyor. Yağmacıları ona yaklaştırma.'), o: _t('k1w0aoc', '40 tamgaya kadar') }; ESIRA.push('kervan');
class Kervan {
  constructor(e, canli) {
    this.k = 'kervan'; this.canli = canli; this.e = e; this.bi = 1 + ((e / ESIRA.length | 0) % 3 + 3) % 3; this.pos = V3(); this.alive = true; this.hp = 1; this.dal = 0; this.ML = []; this.t = 0; this.sag = 0; this.ry = 0; this.ot = 0; this.r0 = canli ? KRV.r0 : 236; this.n = canli ? KRV.n : 4; this.g = new THREE.Group(); this.D = [];
    const m = new THREE.Mesh(Kervan.geo(), World.pm); m.castShadow = m.receiveShadow = true; this.go = new THREE.Group(); this.go.add(m); this.W = []; this.ar = Yapi.al(this.go, 'kervan_araba', 3.9, { isi: .5 }); this.g.add(this.go);
    for (const x of [-1, 1]) { const b = new Beast('sigin', .82); b.yan = x * .92; this.D.push(b); this.g.add(b.root); } for (const x of [0, 1]) { const b = new Beast('hy_kervan', 1 - x * .04); b.yan = x ? .5 : -.35; b.geri = 5.2 + x * 4.6; this.D.push(b); this.g.add(b.root); } this.lm = new THREE.PointLight(0xff9a40, 0, 14, 1.6); this.lm.position.set(0, 2.6, -2.6); this.go.add(this.lm); G.scene.add(this.g); this.koy(0);
    while (this.canli && this.dal < this.n && this.R < this.esik(this.dal)) { this.dal++; this.gec = (this.gec || 0) + 1; } const a = Math.atan2(this.pos.z, this.pos.x), R = Math.max(90, this.R - 9); UI.tp(Math.cos(a + 5 / R) * R, Math.sin(a + 5 / R) * R);
  }
  static aci(b, r) { return BIO[b].a + yolSap(r, b); }
  static geo() {
    if (this.g) return this.g; const b = new GB(), wd = [LAY.ahsap, 0, .6], ah = K(.95, .72, .5);
    /* ok ve boyunduruk */
    b.add(tube([[0, 1.02, 2.3], [0, 1.0, 3.6], [0, 1.24, 5.3]], .08, .06, 10, 8), { c: ah, tx: wd }); b.add(tube([[-1.35, 1.34, 5.1], [-.9, 1.5, 5.1], [-.4, 1.34, 5.1], [.4, 1.34, 5.1], [.9, 1.5, 5.1], [1.35, 1.34, 5.1]], .075, .075, 18, 8), { c: K(.8, .34, .22), tx: wd }); for (const x of [-.92, .92]) { for (const q of [-.3, .3]) b.add(tube([[x + q * 1.1, 1.4, 5.1], [x + q * .9, .92, 5.12], [x, .74, 5.12]], .03, .03, 7, 5), { c: '#7a4a2a' }); b.add(sph(10, 8), { p: [x, .68, 5.16], s: .08, c: '#ffcf5a', e: .25 }); }
    return this.g = b.build();
  }
  /** i. yağmacı kolunun çıktığı uzaklık */
  esik(i) { return lerp(this.r0 - 16, KRV.sonKol, i / Math.max(1, this.n - 1)); }
  yer(r, o = V3()) { const a = Kervan.aci(this.bi, r); return o.set(Math.cos(a) * r, 0, Math.sin(a) * r); }
  /** arabayı yolun üstüne oturtur */
  koy(dt) {
    const el = this.canli ? Math.max(0, Date.now() / 1000 - ebas(this.e) - KRV.bas) : Math.max(0, this.t - 6), v = this.canli ? KRV.v : 1.25, r = this.R = Math.max(KRV.r1, this.r0 - el * v), P = this.pos, yur = r > KRV.r1 && el > 0; this.yer(r, P); const F = this.yer(r - 2.1, _v), h = Math.atan2(F.x - P.x, F.z - P.z), s = Math.sin(h), c = Math.cos(h), H = (x, z) => groundH(P.x + s * z + c * x, P.z + c * z - s * x); const a = H(0, 1.42), b = H(0, -1.42), l = H(-1.3, 0), q = H(1.3, 0); P.y = Math.max((a + b) / 2, (l + q) / 2); this.ry = h; const g = this.go; g.position.copy(P); g.rotation.set(-Math.atan2(a - b, 2.84), h, Math.atan2(q - l, 2.6) * .8, 'YXZ'); g.position.y += yur ? Math.abs(Math.sin(r * 2.7)) * .02 : 0; g.rotation.z += yur ? Math.sin(r * 1.9) * .012 : 0; for (const w of this.W) w.rotation.x = -r / .87;
    const X = this.yer(r - 4.55), Y = this.yer(r - 6.4), d0 = Math.atan2(Y.x - X.x, Y.z - X.z); for (const e of this.D) { let x0 = X.x, z0 = X.z, d = d0; if (e.geri) { const u = this.yer(r + e.geri), w = this.yer(r + e.geri - 1.8); x0 = u.x; z0 = u.z; d = Math.atan2(w.x - u.x, w.z - u.z); } const x = x0 + Math.cos(d) * e.yan, z = z0 - Math.sin(d) * e.yan, y = groundH(x, z), y2 = groundH(x + Math.sin(d), z + Math.cos(d)); e.root.position.set(x, y, z); e.root.rotation.set(-Math.atan2(y2 - y, 1) * .8, d, 0, 'YXZ'); if (dt) { const u = Rn.cam.position.distanceTo(e.root.position); e.setLod(lodSec(u, e.h)); e.root.visible = u < 170; if (e.root.visible) e.update(dt, { mv: yur ? v / 4.5 : 0 }); } }
    this.g.visible = Rn.cam.position.distanceTo(P) < 240; this.lm.intensity = U.uNight.value * 9; return yur;
  }
  adim(dt) {
    this.t += dt; const P = G.pl.pos, p = this.pos, y = this.koy(dt), d = dist2(P.x, P.z, p.x, p.z), kl = clamp(1 - d / 34, 0, 1); if (y && kl > 0 && (this.cn = (this.cn || 0) - dt) < 0 && Snd.c?.state === 'running' && Snd.on) { this.cn = .52 + rnd() * .5; const t = Snd.c.currentTime; Snd.tone(2350 + rnd() * 90, 2340, t, .5, .035 * kl); Snd.tone(3520, 3510, t, .3, .014 * kl); }
    if (y && rnd() < dt * 7 && kl > 0) { const s = rnd() < .5 ? -1 : 1; Fx.p(p.x + Math.cos(this.ry) * 1.36 * s - Math.sin(this.ry) * 1.4, p.y + .15, p.z - Math.sin(this.ry) * 1.36 * s - Math.cos(this.ry) * 1.4, 0, .5, 0, .9, .4, _cA.setRGB(.7, .58, .42), { solid: 1, a: .35 }); }
    for (let i = this.ML.length - 1; i >= 0; i--) { const m = this.ML[i]; if (!m.alive || !G.mobs.includes(m)) { this.ML.splice(i, 1); this.ot += m.alive ? 0 : 1; continue; } if (m.foe === this && dist2(m.pos.x, m.pos.z, p.x, p.z) < m.r + 3.2) this.hp -= dt * .007 * (m.el ? 3.5 : 1); }
    if (this.hp <= 0) { this.alive = false; UI.banner(_t('9tjbl7v', 'Kervan yağmalandı'), this.dal - (this.gec || 0) > 1 ? _t('xa9d3ah', 'Yine de payını aldın') : _t('lctwah6', 'Bir dahaki sefere')); Snd.fx('die'); return this.son(this.dal - 1, 0); }
    if (d > 95 && this.t > 3 && !Rn.black_) { UI.toast(_t('blbiv0x', 'Kervandan uzaklaştın')); return this.son(this.dal - (this.ML.length ? 1 : 0), 0); }
    if (this.dal < this.n && this.R < this.esik(this.dal)) this.salla(); if (this.R <= KRV.r1 && !this.ML.length) { UI.banner(_t('99jnk0u', 'Göç yurda vardı'), this.hp > .7 ? _t('es1nm78', 'Araba sapasağlam') : _t('ndamv8z', 'Araba yaralı ama çadır ayakta')); Snd.fx('win'); Fx.pillar(p, 2.4, 14, '#ffd46a', 1.6); return this.son(this.n, this.hp > .4 ? 1 : 0); }
    if (this.canli && Date.now() / 1000 > ebas(this.e) + EPER - 10) return this.son(this.dal, 0); Etk.yaz(this.ML.length ? _t('037nkl4', '{0} yağmacı', this.ML.length) : _t('pkn85mv', 'Kökova’ya {0} m', Math.max(0, Math.round(this.R - KRV.r1))), _t('1ak0g36', 'Kol {0} / {1} · araba %{2}', this.dal, this.n, Math.ceil(this.hp * 100)), this.hp);
  }
  salla() {
    const w = this.dal++, L = MOBS_BY[this.bi], S = G.S, lv = clamp(S.lvl - 1 + Math.floor(w / 3), 1, LVEN), son = this.dal === this.n, n = Math.min(6, 3 + (w >> 1)), a = this.ry, h = (i, j) => hash2(this.e * 31 + w * 7 + i, j * 13 + this.bi); G.slotById('');
    const cik = (i, o) => { const yn = i % 2 ? 1 : -1, il = 7 + h(i, 1) * 9, ya = yn * (14 + h(i, 2) * 6), x = this.pos.x + Math.sin(a) * il + Math.cos(a) * ya, z = this.pos.z + Math.cos(a) * il - Math.sin(a) * ya, id = 'kv' + this.e + '.' + w + '.' + i, s = { id, s: w * 10 + i, x, z, lv, dead: 0 }; s.m = G.spawn(Object.assign({ slot: this.canli ? s : null, lv, x, z, hostile: 1 }, o)); if (this.canli) G._si.set(id, s); s.m.foe = this; this.ML.push(s.m); Fx.pillar(V3(x, walkH(x, z), z), .8, 5, '#ff6a2a', .7); };
    for (let i = 0; i < n; i++) cik(i, { k: L[Math.min(2, Math.floor(h(i, 3) * (1 + w * .4)))] }); if (son) cik(n, { k: L[2], sc: 1.7, el: 'kervan', ad: _t('42lwvur', 'Yağmacı Başı') }); UI.banner(son ? _t('vqa0ty5', 'Son kol') : _t('ehtelkh', 'Yağmacılar'), son ? _t('bow9t2n', 'Başları da geldi') : _t('xhbr44o', 'Yolun iki yanından çıktılar'), 'rg'); Snd.fx('roar', .4);
  }
  hedef() { return !this.ML.length && dist2(G.pl.pos.x, G.pl.pos.z, this.pos.x, this.pos.z) > 11 ? this.pos : null; }
  son(n, tam) { n = clamp(n - (this.gec || 0), 0, this.n); if (tam && this.canli && !this.gec) Etk.s.kv = (Etk.s.kv || 0) + 1; if (n > 0) Etk.odul('kervan', Math.round((this.canli ? 32 : 11) * n / this.n) + (tam ? this.canli ? 8 : 2 : 0), n * 2.6, n * .9, tam ? 2 : 0); return false; }
  bitir() { this.alive = false; for (const m of this.ML) if (m.alive && !m.el) { m.hostile = 0; m.slot = null; } else if (m.alive) m.die(0, 1); if (G._si) for (const k of [...G._si.keys()]) if (k.startsWith('kv')) G._si.delete(k); this.g.removeFromParent(); for (const d of this.D) d.dispose(); }
}
UNV.push({ k: 'krv1', g: 'etkin', r: 3, ad: _t('3dpgzxh', 'Göç Bekçisi'), s: _t('nbidvmj', 'Göç Kervanı’nı 3 kez baştan sona koru'), n: 3, h: S => S.et?.kv || 0, o: { hp: 5, def: 4, au: 5 } });
