'use strict';
/* ==================== AÇILIŞ, KAMERA, DÖNGÜ ==================== */
const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
const wait = ms => new Promise(r => setTimeout(r, ms));

/** aygıta uygun görüntü ayarı: 0 düşük, 1 orta, 2 yüksek */
function guessQuality() {
  const s = ls.get('ulukayin2.q'); if (s !== null && QUAL[+s]) return +s; const coarse = matchMedia('(pointer:coarse)').matches, small = Math.min(screen.width, screen.height) < 900; let g = '';
  try { const c = document.createElement('canvas').getContext('webgl2'), e = c.getExtension('WEBGL_debug_renderer_info'); g = String(c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER)); c.getExtension('WEBGL_lose_context')?.loseContext(); } catch (e) { }
  if (/swiftshader|llvmpipe|software|basic render/i.test(g)) return 0;
  if (coarse && small) return /apple/i.test(g) || /adreno.*? (6[4-9]\d|7\d\d|8\d\d)|mali-g(7[5-9]|6[8-9]|[67]1\d|9\d\d)|xclipse|immortalis/i.test(g) ? 1 : 0;
  return /intel.*(hd|uhd)/i.test(g) ? 1 : 2;
}

/* Telefon arka planda ekran kartı belleğini geri alabilir; o zaman ekran kararır ve oyun donmuş gibi durur.
   Oyun bunu fark eder, kaydeder, sayfayı kendiliğinden yeniler ve doğrudan dünyaya döner. */
const Onar = {
  on: 0, ses(k, v) { try { if (v === undefined) return sessionStorage.getItem('ulukayin2.' + k); v === null ? sessionStorage.removeItem('ulukayin2.' + k) : sessionStorage.setItem('ulukayin2.' + k, v); } catch (e) { } return null; },
  basla() {
    if (this.on) return; this.on = 1; try { G.save(1); } catch (e) { } const t = Date.now(), L = (this.ses('kyp') || '').split(',').map(Number).filter(x => t - x < 3e5).concat(t); this.ses('kyp', L.join(',')); if (G.started) this.ses('don', String(t));
    const sik = L.length > 2, d = document.createElement('div'); d.id = 'kyp'; d.innerHTML = `<div><b>Görüntü yenileniyor</b><p>${sik ? 'Telefonun belleği dolmuş görünüyor. Görüntü bir basamak hafifletildi.' : 'Yolculuğun kaydedildi, kaldığın yerden sürecek.'}</p><button class="btn gold">Şimdi yenile</button></div>`; document.body.append(d); if (sik && Rn.qi > 0) ls.set('ulukayin2.q', Rn.qi - 1);
    const git = () => location.reload(); d.querySelector('button').onclick = git; if (L.length > 4) return; const dene = () => { if (document.hidden) return; setTimeout(git, 900); document.removeEventListener('visibilitychange', dene); }; if (document.hidden) document.addEventListener('visibilitychange', dene); else dene();
  },
  /** yenilemeden sonra başlangıç ekranında bekletmeden oyuna döner */
  don(s) { const t = +this.ses('don'); this.ses('don', null); if (s && t && Date.now() - t < 6e5) setTimeout(() => { if (!G.started && !Title.gone && Title.S) Title.go(Title.S); }, 700); }
};

const Main = {
  last: 0, ft: 16, fn: 0,
  async boot() {
    $('#load .ru').textContent = Runes('ulukayın'); const L = $('#lt'), bar = $('#load .bar u'); let v = 0; const go = (k, t) => { v = Math.max(v, k); bar.style.transform = `scaleX(${v.toFixed(3)})`; if (t) L.textContent = t; }; go(.04, 'Dokular iniyor');
    const qi = guessQuality(); Mdl.qi = qi; Rn.kare = +ls.get('ulukayin2.kare') || 0; if (!document.createElement('canvas').getContext('webgl2')) { L.textContent = 'Tarayıcın 3B çizimi (WebGL 2) açamıyor. Güncel bir Chrome, Safari ya da Firefox ile dene.'; return; }
    Rn.init($('#c'), qi); const net = Net.init(); const save = net.then(() => Net.load()).catch(() => Net.local()); await Promise.all([Doku.load(qi === 0), Doga.load(qi === 0), Cvr.load(qi === 0)]); go(.22);
    World.init(Rn.scene, Rn.q); const S = World.steps(); for (let i = 0; i < S.length; i++) { go(.22 + i / S.length * .5, S[i][0]); await wait(16); S[i][1](); } Rn.applyShadow(World.sun);
    go(.74, 'Kahramanlar uyanıyor'); await wait(16); Fx.init(Rn.scene, Rn.q); G.setup(Rn.scene); Input.init($('#c')); UI.init(); this.px(); Rn.onresize = () => this.px(); addEventListener('resize', () => this.resize()); new ResizeObserver(() => this.resize()).observe($('#game'));
    World.ribbons(Net.wishes.length); const got = await Promise.race([save, wait(7000).then(() => undefined)]); const s = this.fix(got ?? Net.local()); const first = s || { cls: 'alp', body: 0 }, gr = Title.gor(s); Mdl.own = insM(gr?.l || { cls: first.cls, body: first.body }); const n0 = Mdl.done; Mdl.on = () => go(.78 + Math.min(.2, (Mdl.done - n0) * .025)); await Promise.race([Promise.all([Mdl.load(Mdl.own), Mdl.load(wMod(gr?.w || wGenome(first.cls, 0)))]), wait(25000)]);
    await document.fonts?.ready?.catch?.(() => { }); go(.97, 'Ocaklar yanıyor'); await Derle.isit(); Title.open(Secim.acilis(s)); go(1, 'Hoş geldin'); this.last = performance.now(); this.loop(this.last); await wait(160); $('#load').classList.add('off'); setTimeout(() => $('#load').remove(), 1000); Onar.don(s);
    const late = d => { const q = this.fix(d); if (!q) return; if (!G.started) { if (!Title.busy && Net.best(Title.S, q) === q && q.seen !== Title.S?.seen) Title.open(q); return; } if (Net.best(G.S, q) === q) { Net.canSync = false; UI.toast('Bulutta daha ileri bir yolculuğun var. Sayfayı yenileyince ondan sürersin'); } };
    Net.onlate = late; if (got === undefined) save.then(late);
    addEventListener('visibilitychange', () => { if (document.hidden) G.save(1); }); addEventListener('pagehide', () => G.save(1)); addEventListener('pointerdown', () => Snd.start(), { capture: true }); addEventListener('keydown', () => Snd.start(), { capture: true, once: true });
  },
  /** kaydı bugünkü biçime tamamlar */
  fix(d) { if (d && d.v === 0) Title.rp = d.rp; if (!d || d.v !== 1 || !CLS[d.cls]) return null; const S = Object.assign(G.fresh({ kim: 'ilk' }), d); S.stat = Object.assign(G.fresh({}).stat, d.stat); S.srm = d.srm || ''; S.opt = S.opt || {}; S.ach = S.ach || {}; S.items = Array.isArray(S.items) ? S.items : []; S.pets = Array.isArray(S.pets) ? S.pets : []; S.mts = Array.isArray(S.mts) ? S.mts : [0]; return S; },
  px() { const k = Rn.ph / 620; if (World.lant) World.lant.material.uniforms.px.value = k; if (World.am) World.am.material.uniforms.px.value = k; UI.o && UI.resize(); Title.view(); },
  resize() { const e = $('#game'); if (e.clientWidth === Rn.w && e.clientHeight === Rn.h) return; Rn.resize(); },

  loop(t) {
    requestAnimationFrame(q => this.loop(q)); if (t - this.last < Pil.ara(t)) return; const real = Math.min(.25, (t - this.last) / 1000); this.last = t; if (real <= 0) return; let dt = Math.min(.05, real); try { this.step(dt, real); } catch (e) { if (!this.er || this.er < 5) { this.er = (this.er || 0) + 1; console.error(e); } } if (!Serin.on) Uyum.adim(real); Supur.adim(real); if (G.started && !Cine.on) Derle.bos(real);
  },
  step(dt, real) {
    const dt0 = dt; if (Fx.slow > 0) { Fx.slow -= dt; dt *= .12; } else if (Son.on) dt *= Son.zaman(dt); if (Foto.on && Foto.don) dt = 0; U.uTime.value += dt; const c = Rn.cam; let pos;
    if (G.started) { Cine.clock(dt); Input.cam(dt); G.step(dt); this.camera(dt0); pos = G.pl.pos; } else { Title.step(dt); pos = Title.p; }
    World.update(dt, c, pos); Fx.pm.uniforms.px.value = Rn.ph / (2 * Math.tan(c.fov * PI / 360)); Fx.update(dt); Rn.hurt = Math.max(0, Rn.hurt - dt * 1.5);
    const full = UI.cur && Rn.w < 700 && Rn.h > Rn.w || G.eggOn === 2, st = Stage.o && (UI.cur || G.eggOn); Rn.fade = damp(Rn.fade, st ? .42 : 1, 7, real); Rn.kt = clamp((Rn.kt || 0) + real / (Rn.black_ ? .34 : -.8), 0, 1); Rn.kap = Rn.black_ ? 1 - (1 - Rn.kt) ** 2 : Rn.kt * Rn.kt * (3 - 2 * Rn.kt); { const g_ = !!(Rn.black_ || Kapi.on); if (this.gc !== g_) document.body.classList.toggle('gecis', this.gc = g_); } if (Serin.on) { /* serin mod: yalnız hesap */ } else if (!full) Rn.render(dt); else { Rn.r.setRenderTarget(null); Rn.r.setClearColor(0x1a060b, 1); Rn.r.clear(); } if (st) Stage.render(real); if (G.started) UI.frame(dt);
  },

  /* ---------- kamera: kamera.js ---------- */
  camera(dt) { Kam.adim(dt); Kam.onAc(); Kes.adim(dt); Kes.canli(dt); },
  big(x, z) { const L = COL.m.get(Math.floor(x / COL.c) * 4096 + Math.floor(z / COL.c)); if (L) for (let i = 0; i < L.length; i += 5) if (L[i + 2] > 2.4 && dist2(x, z, L[i], L[i + 1]) < L[i + 2] + .2) return true; return false; },
  fov(b, add, dt) { const c = Rn.cam, v = damp(this.fv ?? b, b + add, 3, dt); if (Math.abs(v - c.fov) > .02) { c.fov = this.fv = v; c.updateProjectionMatrix(); } }
};

/* ---------- giriş uçuşu: ağacın tepesinden kahramana ---------- */
const Cine = {
  on: 0, t: 0,
  play(long) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) { G.cam.snap = 1; return; } const P = G.pl.pos, u = V3(P.x, P.y + 1.5, P.z), a = G.cam.yaw, e = V3(u.x - Math.sin(a) * 7 * .955, u.y + 7 * .3, u.z - Math.cos(a) * 7 * .955); this.D = long ? 9.5 : 3.2; this.t = 0; this.on = 1; this.long = long; const T = V3(0, 95, 0);
    this.cp = new THREE.CatmullRomCurve3(long ? [V3(150, 205, 330), V3(-90, 150, 210), V3(-62, 78, 96), V3(-12, 26, 96), e] : [V3(e.x + 16, e.y + 34, e.z + 46), V3(e.x + 5, e.y + 9, e.z + 16), e]); this.ct = new THREE.CatmullRomCurve3(long ? [T, V3(0, 80, 0), V3(0, 44, 0), V3(u.x, u.y + 5, u.z - 6), u] : [V3(u.x, u.y + 14, u.z - 20), u, u]);
    if (long) { $('#hud').hidden = true; const say = ['Dokuz gök vardı. Hepsini bir ağaç tutardı.', 'Erlik onuncu göğü istedi ve göğü çatlattı.', 'Şimdi parçaları yağıyor. Kökler seni uyandırdı.'], c = document.createElement('button'); c.id = 'cine'; c.innerHTML = '<p></p><small>Geçmek için dokun</small>'; document.body.append(c); c.onclick = () => this.end(); this.el = c; this.say = say; this.si = -1; }
  },
  step(dt) { this.t += dt; const k = clamp(this.t / this.D, 0, 1), e = k * k * k * (k * (k * 6 - 15) + 10), c = Rn.cam; this.cp.getPoint(e, c.position); const g = walkH(c.position.x, c.position.z) + .5; if (c.position.y < g) c.position.y = g; this.ct.getPoint(e, _v); c.lookAt(_v); Main.fov(Rn.h > Rn.w ? 68 : 55, 0, dt); if (this.el) { const i = Math.min(2, Math.floor(this.t / this.D * 3.05)); if (i !== this.si) { this.si = i; const p = $('p', this.el); p.textContent = this.say[i]; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } } if (k >= 1) this.end(); },
  /** giriş gündüz geçer; bitince gök, dünyanın ortak saatine doğru hızla döner */
  clock(dt) { if (this.on || Foto.on || World.force === undefined) return; World.force = undefined; const r = World.timeNow(); this.ck ??= .17; if (G.S && G.S.q < 3 && G.S.lvl < 5) { if (this.ck < .24) this.ck += dt / 1080; World.force = this.ck; return; } this.ck += dt * .05; if (this.ck >= (r < .17 ? r + 1 : r)) { this.ck = undefined; return; } World.force = this.ck % 1; },
  end() { if (!this.on) return; this.on = 0; this.ck = .17; this.el?.remove(); this.el = null; G.cam.snap = 1; $('#hud').hidden = false; if (this.long) { UI.dirty = 1; UI.region(BIO[0]); setTimeout(() => G.Q && UI.questNew(G.Q), 2600); if (Input.touch || matchMedia('(pointer:coarse)').matches) setTimeout(() => !UI.cur && UI.toast('Solda yürü, sağda bak. “Oto” senin yerine oynar', 'ipuc'), 6200); else setTimeout(() => UI.toast('WASD ile yürü, F ile saldır, X ile otoya geç'), 6200); } }
};

/* ==================== BAŞLIK VE KAHRAMAN YARATMA ==================== */
const Title = {
  p: V3(), o: null, a: 0, spin: 0, new_: 1,
  spot() { if (this.set) return; this.set = 1; let x = 4, z = 215; for (let i = 0; i < 40 && !(COL.free(x, z, 2.4) && slopeAt(x, z) < .3); i++) { x = 4 + Math.sin(i * 2.4) * i * .8; z = 215 + Math.cos(i * 2.4) * i * .6; } this.p.set(x, walkH(x, z), z); World.force = .125; },
  /** kayıttaki kahramanın oyundaki görünüşü: kostüm, silah görünüşü, kanat, başlık. Girişte de aynısı görünür */
  gor(S) {
    if (!S) return null; const o = G.S; try { G.S = S; const X = Dukkan.sus(); return cleanP({ n: S.name, c: S.cls, b: S.body, d: S.dye, k: S.skin, h: S.hair, t: G.tier(), lv: S.lvl, sv: S.sv, w: Silah.giy(G.weaponG(), X.si), wn: X.kn ? X.kn : S.wing && S.wst !== 9 ? BKAN : null, co: X.co, hl: S.hm === 0 ? 0 : 1, yk: Gelis.basamak('kanat') }); } catch (e) { return null; } finally { G.S = o; }
  },
  open(S) {
    this.spot(); this.S = S; this.gr = this.gor(S); const T = $('#title'); T.hidden = false; const n = this.new_ = S ? 0 : 1; T.classList.toggle('new', !!n); const r = Math.random; if (!this.o_ || S) this.o_ = S ? { cls: S.cls, body: S.body, dye: S.dye, skin: S.skin, hair: S.hair } : { cls: pick(r, Object.keys(CLS)), body: r() < .5 ? 0 : 1, dye: 0, skin: 0, hair: 1 }; if (!S) this.o_.dye = CLS[this.o_.cls].dye;
    T.innerHTML = `<div class="logo"><h1>Ulukayın</h1><p class="ru">${Runes('ulukayın')}</p><p>Dokuz göğü tutan ağaç çatladı. Kökleri seni çağırıyor.</p></div>` + (S ? Secim.kart(S) : `<form class="card make">${Secim.bek ? `<button type="button" class="vzg">${ic('geri')}Kahramanlarım</button>` : ''}<div class="cls" role="group" aria-label="Sınıf">${Object.entries(CLS).map(([k, c]) => `<button type="button" data-c="${k}">${ic({ alp: 'kilic', yayci: 'yay', kam: 'drum', boru: 'wolf' }[k])}${c.ad}</button>`).join('')}</div><div class="csay"></div><div class="look"><span class="seg"><button type="button" data-b="0">Erkek</button><button type="button" data-b="1">Kadın</button></span><div role="group" aria-label="Ten">${SKIN.map((c, i) => `<button type="button" class="sw" style="--c:${i ? c : '#f6dcc4'}" data-k="skin" data-v="${i}" aria-label="Ten ${i + 1}"></button>`).join('')}</div><div role="group" aria-label="Saç">${HAIR.map((c, i) => `<button type="button" class="sw" style="--c:${c}" data-k="hair" data-v="${i}" aria-label="Saç ${i + 1}"></button>`).join('')}</div><div role="group" aria-label="Kumaş">${DYE.map((c, i) => `<button type="button" class="sw" style="--c:${c}" data-k="dye" data-v="${i}" aria-label="Kumaş ${i + 1}"></button>`).join('')}</div></div><div class="name"><input maxlength="16" placeholder="Adın" aria-label="Adın" autocomplete="off" autocapitalize="words" enterkeyhint="go"><button class="btn gold">Yola çık</button><span class="ru"></span></div></form>`);
    if (S) Secim.bagla(T, S);
    else {
      const f = $('form', T), i = $('input', f), ru = $('.name .ru', f); i.oninput = () => { this.busy = 1; ru.textContent = Runes(i.value) || Runes('adın'); }; ru.textContent = Runes('adın');
      f.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('vzg')) { this.busy = 0; Secim.vazgec(); return; } const o = this.o_; this.busy = 1; if (b.dataset.c) { if (o.cls === b.dataset.c) { this.act(); return; } o.cls = b.dataset.c; o.dye = CLS[o.cls].dye; } else if (b.dataset.b) o.body = +b.dataset.b; else if (b.dataset.k) o[b.dataset.k] = +b.dataset.v; else return; this.paint(); this.hero(!!b.dataset.c); };
      f.onsubmit = e => { e.preventDefault(); const t = str(i.value, 16).trim(); if (t.length < 2) { i.focus(); ru.textContent = ''; i.placeholder = 'En az iki harf'; UI.toast('Kökler adını bilmek istiyor'); return; } if (Gm.yasakAd(t)) return; const N = G.fresh(Object.assign({ name: t, rp: this.rp || [] }, this.o_)); if (Secim.yeni(N)) this.go(N, 1); }; this.paint();
    }
    this.hero(); this.view(); clearTimeout(this.pl); this.pl = setTimeout(() => { for (const k in CLS) if (!G.started && !S) Mdl.load(insM({ cls: k, body: this.o_?.body ? 1 : 0 })); }, 1500);
  },
  paint() { const T = $('#title'), o = this.o_, C = CLS[o.cls]; $$('[data-c]', T).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === o.cls)); $$('[data-b]', T).forEach(b => b.setAttribute('aria-pressed', +b.dataset.b === o.body)); $$('[data-k]', T).forEach(b => b.setAttribute('aria-pressed', o[b.dataset.k] === +b.dataset.v)); $('.csay', T).innerHTML = `<b>${C.soz}</b><br>${C.stat}`; },
  hero(act) { const o = this.o_, gr = this.S && this.gr, h = new Human(gr ? gr.l : Object.assign({ tier: 3 }, o)), old = this.o; h.weapon(gr ? gr.w : wGenome(o.cls, 3, 5)); if (gr?.wn) h.wings(gr.wn); h.root.position.copy(this.p); const sw = () => { if (this.o !== h) { h.dispose(); return; } old?.dispose(); Rn.scene.add(h.root); h.update(.3, {}); if (act) this.act(); else if (!this.seen) { this.seen = 1; h.play('wave', 1.8); } }; this.prev = old; this.o = h; if (h.ready) sw(); else { h.onfit = sw; } },
  /** kahramanın ardında bekleyen Tulpar; kahraman yerleşince yüklenir */
  at(dt) { if (!this.b) { if (!this.o?.ready || this.bl) return; this.bl = 1; Mdl.load(mMod('tulpar')).then(() => { if (this.gone || G.started) return; const b = this.b = new Beast('tulpar'), P = this.p, x = P.x - 1.75, z = P.z - 1.9; b.root.position.set(x, walkH(x, z), z); b.root.rotation.y = .62; b.root.visible = false; Rn.scene.add(b.root); this.bt = 0; }); return; } const b = this.b; if (!b.ready) return; if (!b.root.visible) { b.root.visible = true; Fx.burst(b.root.position, 30, '#8ff0e0', { v: 3, s: .4, y: 1, r: .9 }); } b.update(dt, { mv: 0 }); },
  act() { const h = this.o; if (!h?.ready) return; const c = this.o_.cls; h.play({ alp: 'a3', yayci: 'shoot', kam: 'cast', boru: 'a2' }[c], .9); Fx.ring(this.p, 3, CCOL[c], .8); Fx.burst(V3(this.p.x, this.p.y + 1, this.p.z), 26, CCOL[c], { v: 4, y: .4 }); Snd.fx('quest', .5); },
  view() { const c = Rn.cam; if (G.started || !this.set) { c.clearViewOffset?.(); return; } const w = Rn.w, h = Rn.h; if (w > h) { const m = $('#title .make')?.offsetWidth || w * .4; c.setViewOffset(w, h, m * .5, 0, w, h); } else { const m = $('#title .make')?.offsetHeight || h * .5; c.setViewOffset(w, h, 0, m * .5 - h * .02, w, h); } },
  step(dt) { this.a += dt; this.at(dt); const h = this.o, c = Rn.cam, P = this.p, por = Rn.h > Rn.w, s = this.new_, d = por ? 5.6 : 5.3; h?.ready && h.update(dt, {}); if (this.prev?.ready && this.prev !== h && !h.ready) this.prev.update(dt, {}); const a = Math.sin(this.a * .13) * .16 + .1; c.position.set(P.x + Math.sin(a) * d, P.y + 1.05, P.z + Math.cos(a) * d); const g = walkH(c.position.x, c.position.z) + .4; if (c.position.y < g) c.position.y = g; c.lookAt(P.x, P.y + (por ? 1.45 : 1.5), P.z); if (h) h.root.rotation.y = a + .1; Main.fov(por ? 46 : 40, 0, dt); if (rnd() < dt * 9) Fx.p(P.x + (rnd() - .5) * 7, P.y + rnd() * 2.4, P.z + (rnd() - .5) * 5, (rnd() - .5) * .3, .35, 0, 3, .09, _cA.set('#ffd98a'), { k: 1 }); },
  go(S, fresh) {
    if (this.gone) return; this.gone = 1; if (Tam.dok && S.opt?.tam !== 0 && !Tam.acik) Tam.ac().then(() => S.opt?.yon && Tam.yon()); Snd.start(); const o = S.opt; Rn.parla(o.par); Snd.vol(o.mus ?? .55, o.sfx ?? .8); if (o.mute) Snd.mute(true); Snd.fx('win'); $$('#title button').forEach(b => b.disabled = true); Rn.black_ = 1; for (const k of ['kurt', 'domuz', 'haydut', mMod('tulpar'), 'pt_yumurta']) Mdl.load(k);
    setTimeout(() => { World.force = fresh ? .17 : undefined; this.b?.dispose(); this.b = null; this.o?.dispose(); if (this.prev && this.prev !== this.o) this.prev.dispose(); this.o = null; if (fresh && Net.canSync) Net.ls = 0; G.start(S); this.view(); Main.fv = Rn.h > Rn.w ? 68 : 55; Rn.cam.fov = Main.fv; Rn.cam.updateProjectionMatrix(); G.cam.snap = 1; Cine.play(fresh); Rn.black_ = 0; }, 520);
  }
};

addEventListener('error', e => { const l = $('#lt'); if (l && !G.started && $('#load')) l.textContent = 'Bir şey ters gitti. Sayfayı yenilemeyi dene.'; });
Main.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
Main.boot().catch(e => { console.error(e); const l = $('#lt'); if (l) l.textContent = 'Dünya kurulamadı. Sayfayı yenilemeyi dene.'; });
