'use strict';
/* ==================== GÖK KAPILARI ==================== */
/* Uzak yerlere bir anda uçulmaz, kapıdan geçilir. Her bölgede duran taş bir kapı vardır; uzaktaysan önünde
   geçici bir kapı açılır. Kahraman kapıya yürür, içinden geçer, öteki kapıdan yürüyerek çıkar. */
const KAPL = [
  { ad: _t('w56g3mt', 'Kökova'), alt: _t('38kcchi', 'Ulukayın’ın kökleri, dükkânlar ve dostlar'), x: 22, z: 58, d: [-1, 0], c: ['#1fae9e', '#ffe08a'] },
  { ad: _t('iedfv5b', 'Ötüken Bozkırı'), alt: _t('8zmegas', 'Kurt, yaban domuzu ve haydut'), x: -3.1, z: 142, d: [0, 1], c: ['#c79a2c', '#fff0a8'] },
  { ad: _t('84f78zu', 'Alaca Orman'), alt: _t('l1tsa4e', 'Cin, uyanan kütük ve sığın'), x: 137.7, z: 19.1, d: [1, 0], c: ['#d8501e', '#ffc06a'] },
  { ad: _t('98v6nl1', 'Peri Vadisi'), alt: _t('ex9aeb8', 'Engerek, yel kuşu ve taş bebek'), x: 93.2, z: -107.1, d: [.925, -.38], c: ['#a24ad0', '#ffb8ea'] },
  { ad: _t('mj1fa4m', 'Ak Ayaz'), alt: _t('fax6w6a', 'Karakoncolos, buz kurdu ve ayı'), x: -75.5, z: -90.7, d: [-.5, -.86], c: ['#3a86e0', '#d8f6ff'] },
  { ad: _t('14b1tel', 'Erlik’in Eşiği'), alt: _t('2hdzc6o', 'Körmös, kara tazı ve evren yılanı'), x: -113.9, z: 15.8, d: [-.86, .5], c: ['#a31626', '#ff9a5a'] },
  { ad: _t('tvgrsii', 'Kızıl Ada'), alt: _t('3jdnntp', 'Göğe asılı ada, sekiz boss'), c: ['#c2261c', '#ffd06a'], ada: 1, sv: 6 }
];
const Kapi = {
  L: [], on: 0, yon: null, gt: 0, uz: 0,
  sv: i => KAPL[i].sv || (i ? Math.max(1, BIO[i].lv[0] - 2) : 1),
  acik(i) { return i < 2 || G.S.lvl >= this.sv(i) || !!((G.S.kp | 0) >> i & 1); },

  /* ---------- biçim ---------- */
  gy: 2.52,
  yuzMat(c) {
    return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.uTime, a: { value: 0 }, k: { value: 1 }, c1: { value: new THREE.Color(c[0]) }, c2: { value: new THREE.Color(c[1]) } },
      vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float uTime,a,k;uniform vec3 c1,c2;varying vec2 v;void main(){float r=length(v),h=atan(v.y,v.x),R=a*(1.+.012*sin(h*7.+uTime*3.)*(1.-step(.98,a)));if(r>1.||a<.01)discard;float q=r/max(R,.01),z=1./(q+.16);
float s=pow(.5+.5*sin(h*3.+z*2.6-uTime*2.1),2.5),w=pow(.5+.5*sin(h*5.-z*3.7+uTime*3.2+q*2.),4.),n=.5+.5*sin(q*17.-uTime*3.6+sin(h*2.)*1.4);
vec3 c=mix(c1*.09,c1*1.05,s*.62+n*.14)+c2*w*.62+mix(c2,vec3(1.),.6)*exp(-q*4.6)*1.25;float e=exp(-abs(r-R)*13.);gl_FragColor=vec4(c*k+c2*e*(1.4+.5*sin(uTime*4.+h*3.)),max(smoothstep(R,R-.05,r)*(.35+.61*k),e*.85));}` });
  },
  yap(c) {
    const g = new THREE.Group(), m = Yapi.al(g, 'kapi_gok', 9, { p: [0, -1.1, 0], isi: .9 }), u = this.yuzMat(c), y = new THREE.Mesh(this.yg ||= new THREE.CircleGeometry(2.26, 56), u), h = new THREE.Mesh(this.hg ||= new THREE.PlaneGeometry(1, 1), Fx.bmat(c[1], .55)); y.position.set(0, this.gy, -.1); y.scale.set(.80, .98, 1); y.renderOrder = 3; h.geometry = this.hg2 ||= new THREE.RingGeometry(.2, 4.2, 40, 1); h.rotation.x = -PI / 2; h.position.y = .16; h.material.opacity = 0; g.add(y, h); g.visible = false; this.sc.add(g); return { g, m, y, u: u.uniforms, h, a: 0, c };
  },
  kur(sc) {
    this.sc = sc; this.L = KAPL.map((k, i) => { if (k.ada) { const a = PI, R = 27; k.x = ADA.x + Math.cos(a) * R; k.z = ADA.z + Math.sin(a) * R; k.d = [-Math.cos(a), -Math.sin(a)]; } const q = this.yap(k.c), l = Math.hypot(...k.d); q.i = i; q.pos = V3(k.x, k.ada ? ADA.h(k.x, k.z) : groundH(k.x, k.z), k.z); q.dx = k.d[0] / l; q.dz = k.d[1] / l; q.ry = Math.atan2(q.dx, q.dz); q.g.position.copy(q.pos); q.g.rotation.y = q.ry; for (const s of [-1, 1]) for (const [w, r] of [[2.75, .95], [4.1, .8]]) COL.add(k.x + q.dz * w * s, k.z - q.dx * w * s, r, q.pos.y + 4); return q; });
    this.gc = [0, 1].map(() => { const q = this.yap(KAPL[0].c); q.pos = V3(); q.gec = 1; q.bk = 0; return q; });
  },
  /** ekranı kapatan perde kapının renginde */
  perde(c) { const u = Rn.mS.uniforms, a = new THREE.Color(c[0]), m = Math.max(a.r, a.g, a.b) || 1; u.kr.value.copy(a).multiplyScalar(.8 / m); u.kr2.value.set(c[1]); },
  renk(q, c) { q.c = c; q.u.c1.value.set(c[0]); q.u.c2.value.set(c[1]); q.h.material.color.set(c[1]).multiplyScalar(.55); },

  /* ---------- geçici kapı ---------- */
  ac(n, x, y, z, ry, c) { const q = this.gc[n]; this.renk(q, c); q.pos.set(x, y, z); q.ry = ry; q.dx = Math.sin(ry); q.dz = Math.cos(ry); q.g.position.copy(q.pos); q.g.rotation.y = ry; q.bk = 1; q.t = 0; q.a = 0; q.g.visible = true; return q; },
  /** kahramanın önünde kapıya uygun yer */
  yer() {
    const p = G.pl, P = p.pos, a0 = Math.abs(angDiff(G.cam.yaw, p.ry)) < 1.2 ? p.ry : G.cam.yaw; for (const D of [6.2, 5, 7.6]) for (const k of [0, .4, -.4, .8, -.8, 1.3, -1.3, 1.9, -1.9, 2.6]) { const a = a0 + k, x = P.x + Math.sin(a) * D, z = P.z + Math.cos(a) * D; if (p.fly && P.y - p.floor() > 4) return { x, y: P.y - 1.4, z, a }; const h = walkH(x, z); if (Math.abs(h - P.y) > 1.3 || !COL.free(x, z, 1.5) || !COL.free(lerp(P.x, x, .5), lerp(P.z, z, .5), .5) || (OTE.on ? OTE.par(x, z).d > -2.5 : ADA.on && Math.hypot(x - ADA.x, z - ADA.z) > ADA.r - 6)) continue; return { x, y: h, z, a }; } const a = a0; return { x: P.x + Math.sin(a) * 3.4, y: P.y, z: P.z + Math.cos(a) * 3.4, a, dar: 1 };
  },

  /* ---------- geçiş ---------- */
  /** Sabit kapının konumu hem hızlı hem de animasyonlu geçişte uygulanır. */
  cikisKapisi(o) {
    const g = o.cik === undefined ? null : this.L[o.cik];
    if (g) { this.koy(g.pos.x + g.dx * .5, g.pos.z + g.dz * .5, g.ry); g.g.visible = true; g.d = 1; }
    return g;
  },
  /** is: ekran kapanınca kahramanı taşıyan iş. o: {g: duran kapı, c: renk, kendi: işin kendi kararması var, cik: çıkılacak duran kapı, ad, son, oto} */
  gec(is, o = {}) {
    const p = G.pl; if (this.on || this.hizli || !p.alive) return false; UI.close();
    if (Main.calm || Serin.on || Sahne.on) {
      this.o = o;
      if (o.kendi) is?.();
      else {
        this.hizli = Rn.black_ = 1;
        setTimeout(() => {
          try { const g = this.cikisKapisi(o); is?.(g); this.uz = 0; }
          finally { this.hizli = Rn.black_ = 0; }
          o.son?.();
        }, 360);
      }
      return true;
    }
    let q = o.g; if (!q) { const y = this.yer(); q = this.ac(0, y.x, y.y, y.z, y.a + PI, o.c || KAPL[0].c); } this.q = q; this.o = o; this.is = is; this.on = 1; this.st = 'ac'; this.t = 0; this.T = 0; this.perde(o.c || q.c); this.yon = null; p.eng = false; p.target = null; Input.k.clear(); p.vel.multiplyScalar(.3); Snd.fx('kapi'); if (o.ad) UI.bolge?.(o.ad); return true;
  },
  /** kapıdan çıkış: kahraman kapının önüne konur, yürüyerek uzaklaşır */
  cikis(ry, g) { const p = G.pl, P = p.pos, s = Math.sin(ry), c = Math.cos(ry); if (!g && !this.o?.yk) { const x = P.x - s * 1.5, z = P.z - c * 1.5; this.ac(1, x, P.y, z, ry, this.o?.c || KAPL[0].c).a = 1; this.gc[1].t = 1; } p.ry = ry; this.st = 'cik'; this.t = 0; this.yon = { x: s, z: c }; this.on = 1; this.cekim(P, s, c); },
  /** çıkışta kamera yandan bakar: kahraman kapıdan yürüyerek çıkar, sonra kamera omzunun arkasına süzülür */
  cekim(P, s, c) { this.cm = null; const p = G.pl; if (Main.calm) return; const por = Rn.h > Rn.w; for (const [i, y] of por ? [[7.4, 5.4], [6.4, 4.2]] : [[6.2, 5.6], [5.4, 4.4]]) for (const k of rnd() < .5 ? [1, -1] : [-1, 1]) { const x = P.x + s * i + c * y * k, z = P.z + c * i - s * y * k; if (!COL.free(x, z, .6) || !COL.free(lerp(P.x + s * 3, x, .5), lerp(P.z + c * 3, z, .5), .4)) continue; const h = Math.max(walkH(x, z), P.y - 1); if (h > P.y + 2.2) continue; this.cm = { x, y: Math.max(h, P.y) + (por ? 1.9 : 1.6), z }; return; } },
  /** kahramanı yerine koyar (ekran kapalıyken) */
  koy(x, z, ry, y) { const p = G.pl, P = p.pos; if (p.ride) p.setRide(0); p.bnT = 0; if (!p.wolf) p.vy = 0; P.set(x, y ?? walkH(x, z), z); p.vel.set(0, 0, 0); p.yo = 0; p.gr = 1; p.air = 0; p.eng = false; p.target = null; p.ry = ry; if (p.pet) p.pet.pos.set(x - Math.sin(ry) * .4 + 1.2 * Math.cos(ry), P.y, z - Math.cos(ry) * .4 - 1.2 * Math.sin(ry)); G.cam.snap = 1; G.cam.yaw = ry; },
  adim(dt) {
    const p = G.pl, P = p.pos; this.uz += dt; for (const q of this.gc) { if (!q.bk) continue; q.t += dt; if (q.bk === 1) q.a = Math.min(1, q.a + dt / .55); else { q.a -= dt / .6; if (q.a <= 0) { q.bk = 0; q.g.visible = false; continue; } } const e = q.a * q.a * (3 - 2 * q.a); q.g.scale.setScalar(Math.max(.02, .25 + .75 * e)); q.g.position.y = q.pos.y - (1 - e) * 3.4; q.u.a.value = clamp(q.a * 1.6 - .6, 0, 1); q.u.k.value = 1; q.h.material.opacity = e * .5; }
    if ((this.gt -= dt) <= 0) { this.gt = .25; for (const q of this.L) { const d = dist2(P.x, P.z, q.pos.x, q.pos.z); q.d = d; q.g.visible = d < (q.i === 6 ? 200 : 170) && !KULE.on && !ZIN.on; q.ak = this.acik(q.i); } }
    for (const q of this.L) { if (!q.g.visible) continue; q.a = damp(q.a, q.ak ? 1 : .16, 1.6, dt); q.u.a.value = q.a; q.u.k.value = q.ak ? 1 : .25; q.h.material.opacity = q.a * .35; if (q.d < 34 && q.ak && rnd() < dt * 9) { const a = rnd() * TAU, r = 1 + rnd() * 1.2; Fx.p(q.pos.x + q.dz * Math.cos(a) * r, q.pos.y + this.gy + Math.sin(a) * r, q.pos.z - q.dx * Math.cos(a) * r, q.dx * (.6 + rnd()), .25, q.dz * (.6 + rnd()), 1.6, .16, _cA.set(q.c[1]), { d: 1 }); } }
    if (this.on) return this.git_(dt); if (UI.busy() || KULE.on || ZIN.on || Etk.on || Arena.on || !p.alive) return;
    /* duran kapıya yaklaşma */ let y = null; for (const q of this.L) if (q.d < 12 && q.g.visible) { q.d = dist2(P.x, P.z, q.pos.x, q.pos.z); if (Math.abs(P.y - q.pos.y) < 3) y = q; }
    if (y && y.d < 7 && !y.ak) { G.S.kp = (G.S.kp | 0) | 1 << y.i; y.ak = 1; Fx.pillar(y.pos, 2.4, 20, y.c[1], 1.6); Fx.ring(y.pos, 9, y.c[1], 1); Snd.fx('win'); UI.banner(_t('y9una9i', '{0} kapısı uyandı', KAPL[y.i].ad), _t('4ayjvqd', 'Artık her kapıdan buraya geçebilirsin')); G.save(1); }
    if (!y || y.d > 4.6) { this.kpl = 0; return; } const k = (P.x - y.pos.x) * y.dx + (P.z - y.pos.z) * y.dz, w = Math.abs((P.x - y.pos.x) * y.dz - (P.z - y.pos.z) * y.dx); if (Math.abs(k) < .75 && w < 1.9 && !this.kpl && y.ak && !G.auto && !G.way && !(G.combat > 2.5)) { this.kpl = 1; UI.open('kapi'); }
  },
  git_(dt) {
    const p = G.pl, P = p.pos, q = this.q, o = this.o; this.t += dt; this.T += dt; p.inv = Math.max(p.inv, .5); if (!p.alive) { this.bit(); return; }
    if (this.st === 'ac') { const a = Math.atan2(q.pos.x - P.x, q.pos.z - P.z); p.ry = angDamp(p.ry, a, 7, dt); this.yon = null; if (this.t > (q.gec ? .62 : .12)) { this.st = 'kos'; this.t = 0; } return; }
    if (this.st === 'kos') {
      const dx = q.pos.x - P.x, dz = q.pos.z - P.z, d = Math.hypot(dx, dz); this.yon = { x: dx / (d || 1), z: dz / (d || 1) }; if (d < 2.7 || this.t > 3) { this.sy = this.yon; this.st = 'gir'; this.t = 0; this.v0 = P.clone(); Snd.fx('gecit'); if (o.kendi) { this.kb = 0; try { this.is(); } catch (e) { console.error(e); this.bit(); } } else Rn.black_ = 1; } return;
    }
    if (this.st === 'gir') {
      this.yon = this.sy; if (o.kendi) { if (Rn.black_) this.kb = 1; if (this.kb ? !Rn.black_ : this.t > 1) { if (q.gec) { q.bk = 0; q.g.visible = false; } if (this.kb && P.distanceTo(this.v0) > 6) this.cikis(p.ry); else this.bit(); } else if (this.t > 3) this.bit(); return; }
      if (this.t > (o.sure || .38)) { if (q.gec) { q.bk = 0; q.g.visible = false; } const G_ = this.cikisKapisi(o); try { this.is?.(G_); } catch (e) { console.error(e); /* geçiş yarım kalmasın */ } this.uz = 0; Rn.black_ = 0; this.cikis(G_ ? G_.ry : p.ry, G_); } return;
    }
    if (this.st === 'cik') { if (this.t > (this.cm ? 1.05 : .62)) this.bit(); }
  },
  bit() { const o = this.o; this.cm = null; this.on = 0; this.st = ''; this.yon = null; this.kpl = 1; if (this.gc[1].bk) setTimeout(() => { if (this.gc[1].bk === 1) this.gc[1].bk = 2; }, 700); if (this.gc[0].bk === 1) this.gc[0].bk = 2; this.o = null; o?.son?.(); },

  /* ---------- duran kapılar arası yol ---------- */
  engel() { return Kule.on || Arena.on || Zindan.on ? _t('rbstj1f', 'Önce buradan çık') : ''; },
  git(i, son) {
    const e = this.engel(); if (e) { UI.toast(e, 'warn'); return false; } if (!this.acik(i)) { UI.toast(_t('abur0bm', '{0} kapısı uyuyor. {1}. seviyede uyanır ya da yanına yürüyüp uyandırırsın', KAPL[i].ad, sev(this.sv(i))), 'warn'); return false; }
    const P = G.pl.pos, h = this.L[i]; if (dist2(P.x, P.z, h.pos.x, h.pos.z) < 14) { UI.toast(_t('td2ftu5', 'Zaten {0} kapısının yanındasın', KAPL[i].ad)); return false; } Etk.birak(); Balik.bitir(); if (i === 6) Ada.kur(); UI.auto(0); G.way = null; return this.gec(null, { g: this.yakin(13), c: KAPL[i].c, cik: i, son });
  },
  yakin(r) { const P = G.pl.pos; let b = null, m = r; if (G.pl.fly && P.y - G.pl.floor() > 4) return null; for (const q of this.L) { const d = dist2(P.x, P.z, q.pos.x, q.pos.z); if (d < m && this.acik(q.i) && Math.abs(P.y - q.pos.y) < 4) { m = d; b = q; } } return b; },
  /** iki kapı arasından gitmek yürümekten belirgin kısaysa o yol */
  rota(P, x, z) { const D = dist2(P.x, P.z, x, z); if (D < 125 || ZIN.on || KULE.on) return null; let a = null, b = null, m = 1e9, n = 1e9; for (const q of this.L) { if (!this.acik(q.i)) continue; const u = dist2(P.x, P.z, q.pos.x, q.pos.z), v = dist2(x, z, q.pos.x, q.pos.z); if (u < m) { m = u; a = q; } if (v < n) { n = v; b = q; } } return a && b && a !== b && m + n + 34 < D ? { a, b, x, z } : null; }
};

{
  /* geçerken oyuncu ve oto karışmaz; kahraman kapıya kendi yürür */
  const busy = UI.busy; UI.busy = function () { return Kapi.on > 0 || busy.call(this); }; const dir = Input.dir; Input.dir = function () { if (!Kapi.on) return dir.call(this); this.on = false; return Kapi.yon; };
  /* oto ve görev yolu: uzak hedefe duran kapılardan gidilir */
  const go = Auto.go; Auto.go = function (x, z, stop) {
    const p = G.pl, P = p.pos; if (Etk.on || Yel.ust(P)) return go.call(this, x, z, stop); let r = this.kr; if (r && dist2(r.x, r.z, x, z) > 30) r = this.kr = null; if (!r && (this.krT = (this.krT || 0) - 1) < 0) { this.krT = 45; r = this.kr = Kapi.rota(P, x, z); } if (!r) return go.call(this, x, z, stop);
    const q = r.a, d = dist2(P.x, P.z, q.pos.x, q.pos.z); if (d < 9 && !p.ride && G.combat <= 2.5) { this.dir = null; this.kr = null; this.krT = 90; Kapi.gec(null, { g: q, cik: r.b.i, c: KAPL[r.b.i].c }); return false; } const k = q.i === 6 ? 1 : (P.x - q.pos.x) * q.dx + (P.z - q.pos.z) * q.dz >= 0 ? 1 : -1; go.call(this, q.pos.x + q.dx * 3.4 * k, q.pos.z + q.dz * 3.4 * k, 1.2); if (d < 9 && p.ride) p.mount(0); return false;
  };
  /* ışınlanmanın yerini kapı alır */
  UI.tp = function (x, z, o = {}) {
    const p = G.pl; if (!p.alive) return false; if (!Isin.gec(() => UI.tp(x, z, o))) return false; const ry = o.ry ?? Math.atan2(-x, -z) + (Math.hypot(x, z) > 90 ? PI : 0), is = () => { const s = Math.sin(ry), c = Math.cos(ry); let k = 2.4; while (k > 0 && (!COL.free(x - s * k, z - c * k, .5) || Math.abs(walkH(x - s * k, z - c * k) - walkH(x, z)) > 1)) k -= .8; k = Math.max(0, k); Kapi.koy(x - s * k, z - c * k, ry); };
    if (Kapi.on && Kapi.st === 'gir') { Rn.black_ = 1; setTimeout(() => { is(); o.son?.(); Rn.black_ = 0; }, 380); return true; } G.way = null; this.auto(0); return Kapi.gec(is, { c: o.c || Kapi.renkAt(x, z), son: o.son, g: Kapi.yakin(10) });
  };
  Kapi.renkAt = (x, z) => (Math.hypot(x - ADA.x, z - ADA.z) < 120 ? KAPL[6] : KAPL[clamp(biomeAt(x, z), 0, 5)]).c;
  /* kule, er meydanı, zindan ve etkinlikler de kapıdan girilir */
  const sar = (o, n, c, uy) => { const f = o[n]; o[n] = function (...a) { if (G.pl.alive && !Isin.gec(() => o[n](...a))) return; if (Kapi.on || !G.pl.alive || Kule.on || Arena.on || Zindan.on || (uy && !uy.apply(this, a))) return f.apply(this, a); UI.auto(0); G.way = null; Kapi.gec(() => f.apply(this, a), { kendi: 1, c }); }; };
  sar(Kule, 'gir', ['#4a8af0', '#fff0c0'], function () { return this.en < KAT; }); sar(Arena, 'gir', ['#d8641e', '#ffd98a']); sar(Zindan, 'git', ['#6a2ac0', '#ffb070'], (i, k) => ZINB[i] && ZINK[k]);
  const kt = Etk.katil; Etk.katil = function (k, e) { if (G.pl.alive && !Isin.gec(() => Etk.katil(k, e))) return; if (Kapi.on || !G.pl.alive || Kule.on || Zindan.on || Arena.on) return kt.call(this, k, e); if (this.on) this.birak(); UI.auto(0); G.way = null; Kapi.gec(() => kt.call(this, k, e), { kendi: 1, c: ['#2a9ac8', '#ffe9a0'] }); };
  for (const [o, n] of [[Kule, 'in_'], [Arena, 'cik'], [Zindan, 'cik']]) { const f = o[n]; o[n] = function (...a) { const v = this.on || this.R; const r = f.apply(this, a); if (v && !(n === 'in_' && a[1])) Kapi.dns = 9; return r; }; }
  { const ad = Kapi.adim; Kapi.adim = function (dt) { if (this.dns > 0) { this.dns -= dt; if (Rn.black_) this.dk = 1; else if (this.dk) { this.dk = 0; this.dns = 0; const p = G.pl; if (!this.on && p.alive && !Main.calm && !KULE.on && !ZIN.on) { this.o = null; this.cikis(p.ry); } } } else this.dk = 0; return ad.call(this, dt); }; }
  const sh = World.cityBuild; World.cityBuild = function (...r) { const v = sh.apply(this, r); Kapi.kur(this.scene); return v; };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Kapi.adim(dt); return r; };
  /* harita */
  const mk = UI.marks; UI.marks = function (g, f, sc, big) { mk.call(this, g, f, sc, big); for (const q of Kapi.L) { if (q.i === 6 && !ADA.on) continue; const [x, y] = f(q.pos.x, q.pos.z), r = (big ? 6.2 : 3.4) * sc, a = Kapi.acik(q.i); g.lineWidth = r * .55; g.strokeStyle = 'rgba(40,6,14,.85)'; g.beginPath(); g.arc(x, y, r + r * .2, 0, TAU); g.stroke(); g.fillStyle = a ? '#0f3a40' : '#3a3038'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.lineWidth = r * .42; g.strokeStyle = a ? '#7ff0e2' : '#8a7a78'; g.stroke(); } };
}

/* ---------- kapı sayfası ---------- */
PAN.kapi = {
  ad: _t('t4goykc', 'Gök Kapıları'),
  body() {
    const P = G.pl.pos, S = G.S, ep = Math.floor(Date.now() / 1000 / BP), bs = !G.bossT && G.bossK ? BOSS[Saat.k(ep)] : null; return `<p class="kpg">${_t('wf42lit', 'Bir kapıdan girer, ötekinden çıkarsın. Uyuyan kapıyı uyandırmak için yanına yürü ya da seviyeni yükselt.')}</p><div class="kps">${KAPL.map((k, i) => { const q = Kapi.L[i], a = Kapi.acik(i), b = dist2(P.x, P.z, q.pos.x, q.pos.z) < 14, B = BIO[i], sv = k.ada ? _t('npzc6hy', '{0} – {1}. seviye', sev(8), sev(62)) : i ? (S.lvl >= GOKB ? _t('jvhruma', 'Senin seviyende') : _t('npzc6hy', '{0} – {1}. seviye', sev(B.lv[0]), sev(B.lv[1]))) : _t('dyrefcn', 'Şehir'), h = ''; return `<button class="kp${a ? '' : ' uy'}${b ? ' bu' : ''}" data-a="kapigec" data-v="${i}" style="--k1:${k.c[0]};--k2:${k.c[1]}" ${b ? 'disabled' : ''}><img alt="" src="assets/rs_y_${i}.webp" loading="lazy"><span><b>${k.ad}</b><small>${a ? k.alt : k.ada ? _t('fjy9ome', '{0}. gün uyanır', Takvim.kilit('ada')) : _t('cs7mrgr', '{0}. seviyede uyanır', sev(Kapi.sv(i)))}</small><em>${b ? _t('1d9hola', 'Buradasın') : sv}</em>${h ? `<em class="bo">${h}</em>` : ''}</span></button>`; }).join('')}</div>`;
  }
};
Object.assign(ACT, {
  kapigec(v) { Kapi.git(+v); }, sehre() { Kapi.git(0); }, adaya() { Ada.git(); }, kapilar() { UI.open('kapi'); },
  bolge(v) { v = +v; if (Kapi.acik(v)) { Kapi.git(v); return; } const q = Kapi.L[v]; UI.close(); UI.auto(0); G.way = { x: q.pos.x + q.dx * 3, z: q.pos.z + q.dz * 3 }; UI.toast(_t('0lf1fed', '{0} kapısı uyuyor. Yanına gidip uyandırıyorsun', KAPL[v].ad), 'good'); }
});
Ada.git = function (i) {
  const p = G.pl; if (!p.alive) return; const e = Kapi.engel(); if (e) { UI.toast(e, 'warn'); return; } Etk.birak(); Balik.bitir(); this.kur(); this.sec = i; if (i === undefined) { Kapi.git(6); return; } const a = ADA.yer(i)[2], x = ADA.x + Math.cos(a) * 24, z = ADA.z + Math.sin(a) * 24; UI.close(); UI.tp(x, z, { ry: PI / 2 - a, c: KAPL[6].c });
};

