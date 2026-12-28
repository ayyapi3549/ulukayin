'use strict';
/* ==================== AÇILIŞ, KAMERA, DÖNGÜ ==================== */
const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
const wait = ms => new Promise(r => setTimeout(r, ms));

/** aygıta uygun görüntü ayarı: 0 düşük, 1 orta, 2 yüksek */
function guessQuality() {
  const s = ls.get('ulukayin2.q'); if (s !== null && QUAL[+s]) return +s; let g = '';
  try { const c = document.createElement('canvas').getContext('webgl2'), e = c.getExtension('WEBGL_debug_renderer_info'); g = String(c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER)); c.getExtension('WEBGL_lose_context')?.loseContext(); } catch (e) { }
  if (/swiftshader|llvmpipe|software|basic render/i.test(g)) return 0;
  if (TEL) return /apple/i.test(g) || /adreno.*? (6[4-9]\d|7\d\d|8\d\d)|mali-g(7[5-9]|6[8-9]|[67]1\d|9\d\d)|xclipse|immortalis/i.test(g) ? 1 : 0;
  return /intel.*(hd|uhd)/i.test(g) ? 1 : 2;
}

/* Telefon arka planda ekran kartı belleğini geri alabilir; o zaman ekran kararır ve oyun donmuş gibi durur.
   Oyun bunu fark eder, kaydeder, sayfayı kendiliğinden yeniler ve doğrudan dünyaya döner. */
/* Bellek yetmeyince telefon sayfayı habersiz kapatır: olay gelmez, kod çalışmaz, aynı ayarla açılıp yine kapanır.
   Açılışta konan iz düzgün çıkışta silinir. İz duruyorsa son oyun yarıda ölmüştür, görüntü bir basamak iner. */
const Nobet = {
  y: 'ulukayin2.nbt', on: 0, dus: 0,
  async bak() {
    /* öteki sekme açıkken iz onundur */ this.on = await new Promise(r => { try { if (!navigator.locks) return r(1); navigator.locks.request(this.y, { ifAvailable: true }, k => { r(k ? 1 : 0); return k ? new Promise(() => { }) : 0; }).catch(() => r(1)); } catch (e) { r(1); } }); if (!this.on) return;
    let e = null; try { e = JSON.parse(ls.get(this.y)); } catch (x) { /* bozuk iz */ } const t = Date.now(), q = guessQuality(), c = +e?.c || 0; this.c = c;
    if (e?.a) { this.c = t; if (q > 0 && (TEL && q > 1 || t - c < 36e5)) { ls.set('ulukayin2.q', q - 1); this.dus = 1; this.c = 0; } } this.iz(1);
    addEventListener('visibilitychange', () => this.iz(document.hidden ? 0 : 1)); addEventListener('pagehide', () => this.iz(0)); addEventListener('pageshow', () => this.iz(document.hidden ? 0 : 1));
  },
  /** a: oyun şu an ekranda ve çalışıyor · c: son çökmenin zamanı */
  iz(a) { if (this.on) ls.set(this.y, JSON.stringify({ a, c: this.c })); },
  haber() { if (!this.dus) return; this.dus = 0; UI.toast(_t('o9o59wr', 'Görüntü ayarı telefonuna ağır geldi. Bir basamak hafifletildi, kaydın yerinde'), 'good'); }
};
/** başlık ekranından görüntü ayarı: oyuna giremeyen de değiştirebilsin */
const Grf = {
  sor() {
    if ($('#dilp')) return; const e = document.createElement('div'), N = [_t('zitw018', 'Eski telefonlar, en serin çalışan'), _t('h0phvk3', 'Çoğu telefon için'), _t('reml6se', 'Güçlü telefon ve bilgisayar')]; e.id = 'dilp'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', _t('epkyoiy', 'Görüntü'));
    e.innerHTML = `<div class="gk"><h2>${_t('vot2kco', '{0}Görüntü', ic('gear'))}</h2><div class="dill">${QUAL.map((q, i) => `<button type="button" data-k="${i}" aria-pressed="${i === Rn.qi}">${q.ad}<small>${N[i]}</small></button>`).join('')}</div></div>`;
    e.onclick = q => { const b = q.target.closest('[data-k]'); if (b && +b.dataset.k !== Rn.qi) { ls.set('ulukayin2.q', +b.dataset.k); location.reload(); } else if (b || q.target === e) e.remove(); }; document.body.append(e); $('[aria-pressed=true]', e)?.focus();
  }
};
const Onar = {
  on: 0, ses(k, v) { try { if (v === undefined) return sessionStorage.getItem('ulukayin2.' + k); v === null ? sessionStorage.removeItem('ulukayin2.' + k) : sessionStorage.setItem('ulukayin2.' + k, v); } catch (e) { } return null; },
  basla() {
    if (this.on) return; this.on = 1; try { G.save(1); } catch (e) { } const t = Date.now(), L = (this.ses('kyp') || '').split(',').map(Number).filter(x => t - x < 3e5).concat(t); this.ses('kyp', L.join(',')); if (G.started) this.ses('don', String(t));
    const sik = L.length > 2 || TEL && Rn.qi > 1 && !document.hidden, d = document.createElement('div'); d.id = 'kyp'; d.innerHTML = `<div>${_t('hkeayfw', '<b>Görüntü yenileniyor</b>')}<p>${sik ? _t('4xdipjx', 'Telefonun belleği dolmuş görünüyor. Görüntü bir basamak hafifletildi.') : _t('jwnd5ot', 'Yolculuğun kaydedildi, kaldığın yerden sürecek.')}</p><button class="btn gold">${_t('bqmrwhq', 'Şimdi yenile')}</button></div>`; document.body.append(d); if (sik && Rn.qi > 0) ls.set('ulukayin2.q', Rn.qi - 1);
    const git = () => location.reload(); d.querySelector('button').onclick = git; if (L.length > 4) return; const dene = () => { if (document.hidden) return; setTimeout(git, 900); document.removeEventListener('visibilitychange', dene); }; if (document.hidden) document.addEventListener('visibilitychange', dene); else dene();
  },
  /** yenilemeden sonra başlangıç ekranında bekletmeden oyuna döner */
  don(s) { const t = +this.ses('don'); this.ses('don', null); if (s && t && Date.now() - t < 6e5) setTimeout(() => { if (!G.started && !Title.gone && Title.S) Title.go(Title.S); }, 700); }
};

const Main = {
  last: 0, ft: 16, fn: 0,
  async boot() {
    $('#load .ru').textContent = Runes('ulukayın'); const L = $('#lt'), bar = $('#load .bar u'); let v = 0; const go = (k, t) => { v = Math.max(v, k); bar.style.transform = `scaleX(${v.toFixed(3)})`; if (t) L.textContent = t; }; go(.04, _t('lbzf56j', 'Dokular iniyor'));
    if (!GecisKaydi.basla()) return; const surumKontrol = Guncel.baslat();
    await Nobet.bak(); const qi = guessQuality(), kare = +ls.get('ulukayin2.kare'); Mdl.qi = qi; Rn.kare = kare === 30 || kare === 60 ? kare : 0; if (!document.createElement('canvas').getContext('webgl2')) { L.textContent = _t('0kasg02', 'Tarayıcın 3B çizimi (WebGL 2) açamıyor. Güncel bir Chrome, Safari ya da Firefox ile dene.'); return; }
    Rn.init($('#c'), qi); const net = Net.init(); const save = net.then(() => Net.load()).catch(() => Net.local()); await Promise.all([Doku.load(qi === 0), Doga.load(qi === 0), Cvr.load(qi === 0)]); go(.22);
    const sh = Promise.all(['sehir_a', 'sehir_b', 'sehir_c'].map(k => Yapi.ac(k))); World.init(Rn.scene, Rn.q); const S = World.steps(); for (let i = 0; i < S.length; i++) { go(.22 + i / S.length * .5, S[i][0]); await wait(16); S[i][1](); } Rn.applyShadow(World.sun);
    go(.74, _t('cejf165', 'Kahramanlar uyanıyor')); await wait(16); World.kok = Rn.scene.children.slice(); Fx.init(Rn.scene, Rn.q); G.setup(Rn.scene); Input.init($('#c')); UI.init(); Dilim.kos(UI.worldG()); this.px(); Rn.onresize = () => this.px(); addEventListener('resize', () => this.resize()); new ResizeObserver(() => this.resize()).observe($('#game'));
    World.ribbons(Net.wishes.length); const got = await Promise.race([save, wait(7000).then(() => undefined)]); const s = this.fix(got ?? Net.local()); const first = s || (Title.ilk = { cls: pick(Math.random, Object.keys(CLS)), body: Math.random() < .5 ? 0 : 1, tier: 5 }), gr = Title.gor(s); Mdl.own = insM(gr?.l || first); Yuz.load(); Sac.load(); const n0 = Mdl.done; Mdl.on = () => go(.78 + Math.min(.2, (Mdl.done - n0) * .025)); await Promise.race([Promise.all([Mdl.load(Mdl.own), Mdl.load(wMod(gr?.w || wGenome(first.cls, s ? 0 : 5))), Yuz.load(), Sac.load()]), wait(25000)]); await Promise.race([sh, wait(9000)]);
    await document.fonts?.ready?.catch?.(() => { }); go(.97, _t('u4mjdt1', 'Ocaklar yanıyor')); await Derle.isit(); await Guncel.giris(surumKontrol); Title.open(Secim.acilis(s)); go(1, _t('46vf8mu', 'Hoş geldin')); this.last = performance.now(); this.loop(this.last); await wait(160); $('#load').classList.add('off'); setTimeout(() => $('#load').remove(), 1000); Yapi.sirayla(); Nobet.haber(); Onar.don(s);
    const late = d => { const q = this.fix(d); if (!q) return; if (!G.started) { if (!Title.busy && Net.best(Title.S, q) === q && q.seen !== Title.S?.seen) Title.open(q); return; } if (Net.best(G.S, q) === q) { Net.canSync = false; UI.toast(_t('yguu49m', 'Bulutta daha ileri bir yolculuğun var. Sayfayı yenileyince ondan sürersin')); } };
    Net.onlate = late; if (got === undefined) save.then(late);
    addEventListener('visibilitychange', () => { if (document.hidden) G.save(1); }); addEventListener('pagehide', () => G.save(1)); addEventListener('pointerdown', () => Snd.start(), { capture: true }); /* tarayıcı yer açarken kaydı silmesin (Firefox bunu sorarak yaptığı için orada istenmez) */ if (!/Firefox/.test(navigator.userAgent)) addEventListener('pointerdown', () => { navigator.storage?.persist?.().catch(() => { }); }, { once: true }); addEventListener('keydown', () => Snd.start(), { capture: true, once: true });
  },
  /** kaydı bugünkü biçime tamamlar */
  fix(d) { if (d && d.v === 0) Title.rp = d.rp; if (!d || d.v !== 1 || typeof d.cls !== 'string' || !Object.prototype.hasOwnProperty.call(CLS, d.cls)) return null; const S = Object.assign(G.fresh({ kim: 'ilk' }), d); S.stat = Object.assign(G.fresh({}).stat, d.stat); S.srm = d.srm || ''; S.opt = S.opt || {}; S.ach = S.ach || {}; S.items = Array.isArray(S.items) ? S.items : []; S.pets = Array.isArray(S.pets) ? S.pets : []; S.mts = Array.isArray(S.mts) ? S.mts : [0]; return S; },
  px() { const k = Rn.ph / 620; if (World.lant) World.lant.material.uniforms.px.value = k; if (World.am) World.am.material.uniforms.px.value = k; UI.o && UI.resize(); Title.view(); },
  resize() { const e = $('#game'); if (e.clientWidth === Rn.w && e.clientHeight === Rn.h) return; Rn.resize(); },

  loop(t) {
    requestAnimationFrame(q => this.loop(q));
    if (document.hidden) return;
    /* Bazı WebView sürümlerinde görünürlük olayı gelmeden de kare akışı durabilir. */
    if (!Pil.donus && t - this.last > 5000) Pil.uyan();
    if (Pil.donus) { Pil.donus = false; this.last = t; this.artik = 0; return; }
    if (t <= this.last || !Pil.hazir(t)) return;
    if (typeof Olcum !== "undefined" && Olcum.acik) Olcum.kare(t - this.last);
    const real = Math.min(.25, (t - this.last) / 1000); this.last = t;
    /* 90 Hz ekranda 20 kare için 44 ve 56 ms aralıklar sırayla gelir.
       50 ms fizik sınırından artan küçük süreyi sonraki kısa karede kullan. */
    const tasima = Pil.hd === 20 && real < .08;
    const sure = real + (tasima ? this.artik || 0 : 0), dt = Math.min(.05, sure);
    this.artik = tasima ? Math.min(.025, sure - dt) : 0;
    try { this.step(dt, real); } catch (e) { /* iPhone ekran kartını geri alınca haber geç ya da hiç gelmeyebilir */ if (Rn.r.getContext().isContextLost()) { Onar.basla(); return; } if (!this.er || this.er < 5) { this.er = (this.er || 0) + 1; console.error(e); } } if (!Serin.on) Uyum.adim(real); Supur.adim(real); if (G.started && !Cine.on) Derle.bos(real);
  },
  step(dt, real) {
    const dt0 = dt; if (Fx.slow > 0) { Fx.slow -= dt; dt *= .12; } else if (Son.on) dt *= Son.zaman(dt); else if (Tanit.on) dt *= Tanit.hz; if (Foto.on && Foto.don) dt = 0; U.uTime.value += dt; const c = Rn.cam; let pos;
    if (G.started) { Cine.clock(dt); Input.cam(dt); G.step(dt); Gork.adim(dt); this.camera(dt0); pos = G.pl.pos; } else { Title.step(dt); pos = Tanit.on && Tanit.hazir ? Tanit.p : Title.p; }
    World.update(dt, c, pos); if (!G.started) Title.isik(); Fx.pm.uniforms.px.value = Rn.ph / (2 * Math.tan(c.fov * PI / 360)); Fx.update(dt); Rn.hurt = Math.max(0, Rn.hurt - dt * 1.5); if (G.started) AzCan.adim(dt);
    const full = UI.cur && Rn.w < 700 && Rn.h > Rn.w || G.eggOn === 2, st = Stage.o && (UI.cur || G.eggOn); Rn.fade = damp(Rn.fade, st ? .42 : 1, 7, real); Rn.kt = clamp((Rn.kt || 0) + real / (Rn.black_ ? Rn.oa ? .95 : .34 : Rn.oa ? -1.5 : -.8), 0, 1); if (Rn.oa && !Rn.black_ && !Rn.kt && !Kapi.on) Rn.oa = 0; Rn.kap = Rn.black_ ? 1 - (1 - Rn.kt) ** 2 : Rn.kt * Rn.kt * (3 - 2 * Rn.kt); { const g_ = !!(Rn.black_ || Kapi.on); if (this.gc !== g_) document.body.classList.toggle('gecis', this.gc = g_); } if (Serin.on) { /* serin mod: yalnız hesap */ } else if (!full) Rn.render(dt); else { Rn.r.setRenderTarget(null); Rn.r.setClearColor(0x1a060b, 1); Rn.r.clear(); } if (st) Stage.render(real); if (G.started) UI.frame(dt);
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
    if (long) { $('#hud').hidden = true; const say = [_t('jz4ekao', 'Dokuz gök vardı. Hepsini bir ağaç tutardı.'), _t('27ukvhr', 'Erlik onuncu göğü istedi ve göğü çatlattı.'), _t('8n2iav4', 'Şimdi parçaları yağıyor. Kökler seni uyandırdı.')], c = document.createElement('button'); c.id = 'cine'; c.innerHTML = `<p></p><small>${_t('ctcwtpr', 'Geçmek için dokun')}</small>`; document.body.append(c); c.onclick = () => this.end(); this.el = c; this.say = say; this.si = -1; }
  },
  step(dt) { this.t += dt; const k = clamp(this.t / this.D, 0, 1), e = k * k * k * (k * (k * 6 - 15) + 10), c = Rn.cam; this.cp.getPoint(e, c.position); const g = walkH(c.position.x, c.position.z) + .5; if (c.position.y < g) c.position.y = g; this.ct.getPoint(e, _v); c.lookAt(_v); Main.fov(Rn.h > Rn.w ? 68 : 55, 0, dt); if (this.el) { const i = Math.min(2, Math.floor(this.t / this.D * 3.05)); if (i !== this.si) { this.si = i; const p = $('p', this.el); p.textContent = this.say[i]; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } } if (k >= 1) this.end(); },
  /** giriş gündüz geçer; bitince gök, dünyanın ortak saatine doğru hızla döner */
  clock(dt) { if (this.on || Foto.on || World.force === undefined) return; World.force = undefined; const r = World.timeNow(); this.ck ??= .17; if (G.S && G.S.q < 3 && G.S.lvl < 5) { if (this.ck < .24) this.ck += dt / 1080; World.force = this.ck; return; } this.ck += dt * .05; if (this.ck >= (r < .17 ? r + 1 : r)) { this.ck = undefined; return; } World.force = this.ck % 1; },
  end() { if (!this.on) return; this.on = 0; this.ck = .17; this.el?.remove(); this.el = null; G.cam.snap = 1; $('#hud').hidden = false; if (this.long) { UI.dirty = 1; UI.region(BIO[0]); setTimeout(() => G.Q && UI.questNew(G.Q), 2600); if (Input.touch || matchMedia('(pointer:coarse)').matches) setTimeout(() => !UI.cur && UI.toast(_t('awl3s9u', 'Solda yürü, sağda bak. “Oto” senin yerine oynar'), 'ipuc'), 6200); else setTimeout(() => UI.toast(_t('6elerrf', 'WASD ile yürü, F ile saldır, X ile otoya geç')), 6200); } }
};

/* ==================== BAŞLIK VE KAHRAMAN YARATMA ==================== */
/* Göl kıyısında gece: arkada göl, ulu ağaç ve gök ışıkları. Kahraman önde durur; kanatlıysa havada süzülür.
   Yeni kahramanda alttaki sekmeler Cehre düzenleyicisini açar, yüzle ilgili sekmelerde kamera yüze yaklaşır. */
const Title = {
  p: V3(), o: null, a: 0, new_: 1, sek: 'sinif', on: 2, yk: 0, yw: 0, up: 0, TH: .305, ONT: [0, 3, 5],
  KN: { alp: 'erlikk', yayci: 'zumrut', kam: 'gokk', boru: 'kork' },
  spot() {
    if (this.set) return; this.set = 1; const L = W.lakes[0], a = this.TH; let en = 1e9, x = L.x, z = L.z; /* kıyıda, kameranın durduğu yanı en düz olan yer: yamaç varsa kamera yukarı itilir, kahraman tepeden görünür */
    for (let r = L.r - 6; r < L.r + 12; r += .5) { const X = L.x + Math.sin(a) * r, Z = L.z + Math.cos(a) * r, y = walkH(X, Z); if (y < L.y + 1.2 || !COL.free(X, Z, 1.6)) continue; let m = 0; for (let d = 1; d <= 9.5; d += .5) m = Math.max(m, walkH(X + Math.sin(a) * d, Z + Math.cos(a) * d) - y - 1.35 * Math.min(1, d / 8)); m += Math.abs(r - L.r) * .004; if (m < en) { en = m; x = X; z = Z; } }
    this.p.set(x, walkH(x, z), z); World.force = .9; $('#title').style.setProperty('--gece', 1);
    const c = $('#c'); c.addEventListener('pointerdown', e => { if (!G.started) { this.dr = e.clientX; c.setPointerCapture?.(e.pointerId); } }); c.addEventListener('pointermove', e => { if (G.started || this.dr === undefined || !e.buttons) return; this.yw += (e.clientX - this.dr) * .011; this.dr = e.clientX; }); c.addEventListener('pointerup', () => { this.dr = undefined; });
  },
  /** kayıttaki kahramanın oyundaki görünüşü: kostüm, silah görünüşü, kanat, başlık. Girişte de aynısı görünür */
  gor(S) {
    if (!S) return null; const o = G.S; try { G.S = S; const X = Dukkan.sus(); return cleanP({ n: S.name, c: S.cls, b: S.body, d: S.dye, k: S.skin, h: S.hair, yz: Cehre.kod(S), t: G.tier(), lv: S.lvl, sv: S.sv, w: Silah.giy(G.weaponG(), X.si), wn: X.kn ? X.kn : S.wing && S.wst !== 9 ? BKAN : null, co: X.co, hl: Bas.mig(X.co, S) ? 1 : 0, yk: Gelis.basamak('kanat') }); } catch (e) { return null; } finally { G.S = o; }
  },
  open(S) {
    this.spot(); this.S = S; this.gr = this.gor(S); const T = $('#title'); T.hidden = false; const n = this.new_ = S ? 0 : 1; T.classList.toggle('new', !!n); this.yw = 0; this.sek = 'sinif'; const r = Math.random;
    if (S) this.o_ = { cls: S.cls, body: S.body, dye: S.dye, skin: S.skin, hair: S.hair }; else if (!this.o_) { const q = this.ilk || { cls: pick(r, Object.keys(CLS)), body: r() < .5 ? 0 : 1 }; this.o_ = { cls: q.cls, body: q.body, dye: CLS[q.cls].dye, skin: 0, hair: 0 }; this.yz_ = [0, 1].map(g => Yuz.yaz(Cehre.hazir(g, Math.floor(r() * 8)))); }
    T.innerHTML = `<button type="button" class="dilb" aria-label="${_t('us7mj7d', 'Language')}">${ic('dunya')}${DILL.find(q => q[0] === DIL)[1]}</button><button type="button" class="dilb grfb" aria-label="${_t('epkyoiy', 'Görüntü')}">${ic('gear')}</button><div class="logo"><h1>${_t('46rw1qz', 'Ulukayın')}</h1><p class="ru">${Runes('ulukayın')}</p><p>${_t('s5qemdw', 'Dokuz göğü tutan ağaç çatladı. Kökleri seni çağırıyor.')}</p></div>${S ? Secim.kart(S) : `<form class="card make yap">${Secim.bek ? `<button type="button" class="vzg">${_t('v68wrh9', '{0}Kahramanlarım', ic('geri'))}</button>` : ''}<div class="ysek" role="tablist" aria-label="${_t('s6rfyti', 'Kahramanını kur')}">${[['sinif', _t('yx0su2w', 'Sınıf'), 'kilic'], ...YSEK].map(q => `<button type="button" role="tab" data-t="${q[0]}">${ic(q[2])}<b>${q[1]}</b></button>`).join('')}</div><div class="yic"></div><div class="yalt"><button type="button" class="zar" aria-label="${_t('nwevper', 'Rastgele yüz')}">${ic('zar')}</button><input maxlength="16" placeholder="${_t('l790fa9', 'Adın')}" aria-label="${_t('l790fa9', 'Adın')}" autocomplete="off" autocapitalize="words" enterkeyhint="go"><button class="btn gold">${_t('njpg7ad', 'Yola çık')}</button></div></form>`}`;
    $('.dilb', T).onclick = e => { e.stopPropagation(); Dil.sor(); }; $('.grfb', T).onclick = e => { e.stopPropagation(); Grf.sor(); };
    if (S) Secim.bagla(T, S);
    else {
      const f = $('form', T), i = $('input', f), ru = $('.logo .ru', T), kon = $('.yic', f); i.oninput = () => { this.busy = 1; ru.textContent = Runes(i.value) || Runes('ulukayın'); }; const yz = k => { this.busy = 1; this.yz_[this.o_.body] = k; if (this.o?.ready) Bas.guncel(this.o, k); };
      Cehre.bagla(kon, yz); f.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const o = this.o_, d = b.dataset; if (b.classList.contains('vzg')) { this.busy = 0; Secim.vazgec(); return; }
        if (b.classList.contains('zar')) { Snd.fx('equip'); Cehre.g = o.body; Cehre.zar(yz); if (this.sek === 'sinif') this.sec('hazir'); else this.ciz(); return; } if (d.t) { this.sec(d.t); return; }
        if (d.f) { this.busy = 1; Tanit.oyna(o.cls, d.f === 'hep' ? undefined : +d.f); return; } if (d.c) { this.busy = 1; if (o.cls === d.c) { this.act(); return; } o.cls = d.c; o.dye = CLS[o.cls].dye; this.ciz(); this.hero(1); if (!Tanit.gordu(o.cls) && !Main.calm) Tanit.oyna(o.cls); } else if (d.b) { this.busy = 1; o.body = +d.b; this.ciz(); this.hero(); } else if (d.o) { this.on = +d.o; this.ciz(); this.hero(); } else if (d.k === 'dye') { this.busy = 1; o.dye = +d.v; this.ciz(); const h = this.o; if (h?.ready) { h.o.dye = o.dye; h.u.uK.value[3].copy(_tc.set(DYE2[o.dye % 6])); h.boya(KOST[h.o.cos], h.o.tier); } else this.hero(); }
      });
      f.onsubmit = e => { e.preventDefault(); const t = str(i.value, 16).trim(); if (t.length < 2) { i.focus(); i.placeholder = _t('q7l8xc9', 'En az iki harf'); UI.toast(_t('4s1w26e', 'Kökler adını bilmek istiyor')); return; } if (Gm.yasakAd(t)) return; const N = G.fresh(Object.assign({ name: t, rp: this.rp || [], yz: this.yz_[this.o_.body] }, this.o_)); if (Secim.yeni(N)) this.go(N, 1); }; this.sec('sinif');
    }
    this.hero(); this.view(); clearTimeout(this.pl); this.pl = setTimeout(() => { for (const k in CLS) if (!G.started && !S) Mdl.load(insM({ cls: k, body: this.o_?.body ? 1 : 0, tier: this.ONT[this.on] })); }, 1500);
  },
  /** sekme: yüzle ilgili olanlarda kamera yaklaşır */
  sec(t) { this.sek = t; const T = $('#title'); $$('[data-t]', T).forEach(b => { const s = b.dataset.t === t; b.setAttribute('aria-selected', s); if (s) { const e = b.parentNode; e.scrollTo({ left: b.offsetLeft - e.clientWidth / 2 + b.offsetWidth / 2, behavior: Main.calm ? 'auto' : 'smooth' }); } }); if (t !== 'sinif' && Math.abs(this.yw) > .9) this.yw = 0; this.ciz(1); },
  ciz(ust) {
    const e = $('#title .yic'); if (!e) return; const o = this.o_, C = CLS[o.cls]; Cehre.g = o.body; Cehre.y = Yuz.oku(this.yz_[o.body], o.body); const y = e.scrollTop;
    e.innerHTML = this.sek === 'sinif' ? `<div class="cls" role="group" aria-label="${_t('yx0su2w', 'Sınıf')}">${Object.entries(CLS).map(([k, c]) => `<button type="button" data-c="${k}" aria-pressed="${k === o.cls}">${ic({ alp: 'kilic', yayci: 'yay', kam: 'drum', boru: 'wolf' }[k])}${c.ad}</button>`).join('')}</div><p class="csay"><b>${TNT[o.cls].rol}.</b> ${TNT[o.cls].is}</p><button type="button" class="tnb" data-f="hep">${ic('oynat')}<span>${_t('eemanh7', '<b>{0} neler yapar, izle</b>', C.ad)}<small>${_t('zqwwrud', 'Dört becerisi, kısa film')}</small></span></button><div class="yiki"><span class="seg">${[_t('3uwafbt', 'Erkek'), _t('wsasc4q', 'Kadın')].map((q, i) => `<button type="button" data-b="${i}" aria-pressed="${o.body === i}">${q}</button>`).join('')}</span><span class="seg">${[_t('shkmt45', 'İlk gün'), _t('k934yns', 'Usta'), _t('gacmv61', 'Efsane')].map((q, i) => `<button type="button" data-o="${i}" aria-pressed="${this.on === i}">${q}</button>`).join('')}</span></div><div class="ybar">${[[_t('10mx1mf', 'Can'), C.hp / 1.25], [_t('guuit2r', 'Saldırı'), C.atk / 1.15], [_t('2mz0410', 'Savunma'), C.def / 1.25], [_t('1a508fo', 'Hız'), (C.spd - .6) / .5], [_t('6ac5y8u', 'Menzil'), .28 + C.rng / 13 * .72]].map(q => `<span>${q[0]}<i style="--k:${clamp(q[1], .08, 1).toFixed(2)}"></i></span>`).join('')}</div><div class="ysk">${C.sk.map((k, i) => `<button type="button" data-f="${i}" aria-label="${_t('eoqjew0', '{0} becerisini izle', k.ad)}">${bcR(k.ic)}<b>${k.ad}</b></button>`).join('')}</div><h4>${_t('ngqkkjq', 'Kumaş')}</h4><div class="yrk" role="group" aria-label="${_t('ngqkkjq', 'Kumaş')}">${DYE.map((c, i) => `<button type="button" class="sw" style="--c:${c}" data-k="dye" data-v="${i}" aria-label="${_t('aiuyulc', 'Kumaş {0}', i + 1)}" aria-pressed="${o.dye === i}"></button>`).join('')}</div>` : Cehre.govde(this.sek); e.scrollTop = ust ? 0 : y;
  },
  hero(act) {
    const o = this.o_, gr = this.S && this.gr, t = this.ONT[this.on], h = new Human(gr ? gr.l : Object.assign({ tier: t, yz: this.yz_[o.body] }, o)), old = this.o; h.weapon(gr ? gr.w : wGenome(o.cls, t, 5)); const K = SUS.kanat.find(q => q.k === this.KN[o.cls]); if (gr ? gr.wn : t === 5 && K) h.wings(gr ? gr.wn : [...K.c, 1, '']); h.root.position.copy(this.p); h.root.position.y += this.up;
    const sw = () => { if (this.o !== h) { h.dispose(); return; } old?.dispose(); Rn.scene.add(h.root); if (!gr) { const k = this.yz_[o.body]; if (h.o.yz !== k) Bas.guncel(h, k); } h.update(.3, {}); if (act) this.act(); else if (!this.seen) { this.seen = 1; if (this.new_ && !this.S && !Main.calm && !Tanit.gordu(o.cls)) setTimeout(() => { if (!this.busy && this.new_ && this.o_.cls === o.cls && $('#load') === null) Tanit.oyna(o.cls); else h.play('wave', 1.8); }, 900); else h.play('wave', 1.8); } }; this.prev = old; this.o = h; Promise.all([h.o.yz && !h.o.mig ? Yuz.load() : 0, h.o.yz && !h.o.mig ? Sac.hazirla(h.o.yz, h.o.body) : 0]).then(() => { if (h.ready) sw(); else h.onfit = sw; });
  },
  /** kahramanın ardında bekleyen Tulpar; yalnız kayıtlı kahramanda, bineği varsa */
  at(dt) { if (this.new_ || !this.S?.mount) { if (this.b) this.b.root.visible = false; return; } if (!this.b) { if (!this.o?.ready || this.bl) return; this.bl = 1; Mdl.load(mMod('tulpar')).then(() => { if (this.gone || G.started) return; const b = this.b = new Beast('tulpar'), P = this.p, s = Math.sin(this.TH), c = Math.cos(this.TH), x = P.x - s * 2.3 - c * 2.1, z = P.z - c * 2.3 + s * 2.1; b.root.position.set(x, walkH(x, z), z); b.root.rotation.y = this.TH + .62; b.root.visible = false; Rn.scene.add(b.root); this.bt = 0; }); return; } const b = this.b; if (!b.ready) return; if (!b.root.visible) { b.root.visible = true; Fx.burst(b.root.position, 30, '#8ff0e0', { v: 3, s: .4, y: 1, r: .9 }); } b.update(dt, { mv: 0 }); },
  act() { const h = this.o; if (!h?.ready) return; const c = this.o_.cls; h.play({ alp: 'a3', yayci: 'shoot', kam: 'cast', boru: 'a2' }[c], .9); Fx.ring(this.p, 3, CCOL[c], .8); Fx.burst(V3(this.p.x, this.p.y + 1, this.p.z), 26, CCOL[c], { v: 4, y: .4 }); Snd.fx('quest', .5); },
  view() { const c = Rn.cam; if (G.started || !this.set) { c.clearViewOffset?.(); return; } const w = Rn.w, h = Rn.h, e = $('#title .make'); if (w > h) { const m = e?.offsetWidth || w * .4; c.setViewOffset(w, h, m * .5, 0, w, h); } else { const m = e?.offsetHeight || h * .5; c.setViewOffset(w, h, 0, m * .5 - h * .02, w, h); } },
  /** gece manzarası dururken kahramana önden yumuşak bir ışık düşer; yakında renkler gündüz gibi okunur */
  isik() { if (!this.set || Tanit.on) return; const k = this.yk, a = this.TH + lerp(.72, .86, k), S = World.sun, D = U.uSun.value.set(Math.sin(a) * .8, lerp(.55, .56, k), Math.cos(a) * .8).normalize(); if (k && this.by) S.target.position.set(this.p.x, this.by - .06, this.p.z); S.position.copy(S.target.position).addScaledVector(D, 90); S.color.set(k ? '#fff4ea' : '#fff1e2'); S.intensity = lerp(1.6, 1.36, k); U.uNight.value = lerp(.62, .12, k); const H = World.hemi; H.color.lerp(_cA.set(k ? '#e9eefc' : '#fff0e4'), .25 + .6 * k); H.groundColor.lerp(_cA.set('#a88474'), .8 * k); H.intensity *= lerp(1, .40, k); },
  /** portre: yüz düzenlenirken yalnız baş, pelerin ve sade fon çizilir; dünya, zırh ve kanat görünmez (5. katman). Geçiş kararıp açılır */
  portre(v) {
    if (this.pt !== v) { if (this.pt !== undefined && !Main.calm) Rn.fade = 0; this.pt = v; this.yk = v; this.by = 0; } const c = Rn.cam; this.golge(v); if (!v) { c.layers.mask = 1; return; } c.layers.mask = 32; World.sun.layers.enable(5); World.hemi.layers.enable(5);
    for (const h of [this.o, this.prev]) if (h?.yb && h.mesh) { Giy.tak(h); for (const m of h.yb) if (m.layers.mask) m.layers.enable(5); }
  },
  /** portrede güneş gölgesi yalnız baş ve omza odaklanır: çene altı, saç dibi ve yaka yumuşak gölgelenir */
  golge(v) {
    if (this.gl === v) return; this.gl = v; const S = World.sun?.shadow; if (!S) return; const c = S.camera, d = v ? .72 : Rn.golR; c.left = c.bottom = -d; c.right = c.top = d; Object.assign(c, v ? { near: 87, far: 93 } : { near: 1, far: 190 }); c.updateProjectionMatrix(); S.bias = v ? -.0006 : -.0004; S.normalBias = v ? .0035 : .06; S.radius = v ? S.mapSize.x / 1.44 * .011 : 1; if (Rn.gAt) Rn.gAt.set(1e9, 0, 0); Rn.r.shadowMap.needsUpdate = true;
  },
  /** portre fonu: başın ardında sıcak bir ışık, kenarlara doğru koyu gece mavisi, uzakta bulanık fenerler */
  perde(c, k) {
    let m = this.pr; if (k < .5) { if (m) m.visible = false; return; } if (!m) { m = this.pr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ depthWrite: false, uniforms: { t: { value: 0 }, r: { value: 1 }, ck: { value: new THREE.Color() } }, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float t,r;uniform vec3 ck;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 p=v*vec2(r,1.)*13.5;float d=length((p-vec2(.04,.10))*vec2(1.05,.88)),u=n2(p*1.7+3.)*.6+n2(p*3.9)*.4;vec3 c=mix(vec3(.205,.150,.128),vec3(.020,.026,.052),smoothstep(.05,1.35,d+(u-.5)*.34));c=mix(c,c*.55+ck*.16,smoothstep(.35,1.3,d)*.8);c*=.90+.22*u;
for(int i=0;i<3;i++){float s=i==0?1.5:i==1?2.4:3.7;vec2 q=p*s+vec2(t*.010+float(i)*9.,t*(.014+float(i)*.012)),g=floor(q),f=fract(q)-.5;float n=h(g+float(i)*17.);vec2 o=vec2(h(g+3.1),h(g+7.7))*.44-.22;float R=.13+.15*h(g+1.7),e=length(f-o);c+=(n>.66?1.:0.)*smoothstep(R,R*.78,e)*(.55+.45*smoothstep(R*.3,R*.95,e))*mix(vec3(.20,.115,.050),mix(vec3(.05,.10,.15),ck*.5,.5),step(.55,h(g+5.)))*(.42+.28*sin(t*.4+n*40.))*smoothstep(.25,.95,d);}
gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; m.renderOrder = -5; m.layers.set(5); Rn.scene.add(m); }
    m.visible = true; m.material.uniforms.t.value = this.a; m.material.uniforms.ck.value.set(CCOL[this.o_.cls] || '#5fc8e8'); const w = Rn.w / Rn.h, s = 6.5; m.scale.set(s * Math.max(1.6, w * 1.6), s, 1); m.material.uniforms.r.value = Math.max(1.6, w * 1.6); m.quaternion.copy(c.quaternion); _v.set(0, 0, -1).applyQuaternion(c.quaternion); m.position.copy(c.position).addScaledVector(_v, this.pd + .9);
  },
  /** yüz düzenlenirken kahraman başını kaldırıp oyuncunun gözüne bakar */
  bak(h, c, k) {
    const B = h.B; if (k < .01 || !B?.head || !B.neck || !h.mesh) return; const I = h.mesh.skeleton, i = I.bones.indexOf(B.head), F = this.bf ||= new THREE.Vector3(), U_ = this.bu ||= new THREE.Vector3(), Q = this.bq ||= new THREE.Quaternion(), R = this.br ||= new THREE.Quaternion(), M = this.bm ||= new THREE.Matrix4(); if (i < 0) return;
    for (const [n, g] of [['neck', .5], ['head', 1]]) { const b = B[n]; h.root.updateMatrixWorld(true); M.multiplyMatrices(B.head.matrixWorld, I.boneInverses[i]); F.set(0, 0, 1).transformDirection(M); B.head.getWorldPosition(_v); _v.y += .07; _v.sub(c.position).negate(); const ry = h.root.rotation.y, a = clamp(angDiff(ry, Math.atan2(_v.x, _v.z)), -.32, .32) * .7 + ry, l = Math.hypot(_v.x, _v.z), e = clamp(_v.y / l, -.25, .25) + .02; U_.set(Math.sin(a), e, Math.cos(a)).normalize(); Q.setFromUnitVectors(F, U_); Q.slerp(R.identity(), 1 - g * k); b.parent.getWorldQuaternion(R); b.quaternion.premultiply(R).premultiply(Q).premultiply(R.invert()); }
    h.root.updateMatrixWorld(true);
  },
  step(dt) {
    if (Tanit.on) { this.perde(Rn.cam, 0); this.portre(0); Tanit.step(dt); return; } this.a += dt; this.at(dt); const h = this.o, c = Rn.cam, P = this.p, por = Rn.h > Rn.w, yk = this.new_ && this.sek !== 'sinif' ? 1 : 0, k = (this.portre(yk), this.yk), kn = !!h?.wn?.length && !yk; this.up = damp(this.up, kn ? .36 : 0, 2.600, dt); const hv = this.up > .1 ? 1 : 0, y = P.y + this.up + (hv ? Math.sin(this.a * 1.300) * .05 : 0);
    if (h?.ready) { h.root.position.y = y; if (h.wn) for (const w of h.wn) w.root.visible = k < .6; if (h.wp) for (const w of h.wp) w.root.visible = k < .6; h.update(dt, { air: hv, fly: hv, vy: 0 }); } if (this.prev?.ready && this.prev !== h && !h.ready) { this.prev.root.position.y = y; this.prev.update(dt, { air: hv, fly: hv, vy: 0 }); }
    const q = h?.ready ? h : this.prev, hb = q?.B?.head; if (hb) { hb.getWorldPosition(_v); this.by = damp(this.by || _v.y, _v.y + .085, k > .5 ? 5 : 30, dt); } const a = this.TH + Math.sin(this.a * .13) * .13 * (1 - k), d = lerp((por ? 7.400 : 6.200) + this.up * 3.200, this.pd = damp(this.pd || 1.3, (this.sek === 'sac' ? 1.36 : 1.02) * (por ? 1.18 : 1), 5, dt), k), ly = lerp(P.y + 1.120 + this.up * 1.150, this.by || P.y + 1.8, k); c.position.set(P.x + Math.sin(a) * d, lerp(P.y + 1.35 + this.up * .5, ly + .03, k), P.z + Math.cos(a) * d); const g = walkH(c.position.x, c.position.z) + .4; if (c.position.y < g) c.position.y = g; c.lookAt(P.x, ly, P.z); if (h?.ready) this.bak(h, c, this.new_ ? Math.max(k, .85) : .7); this.perde(c, k);
    for (const e of [h, this.prev]) if (e) e.root.rotation.y = this.TH + this.yw + .06; Main.fov(por ? 44 : 38, 0, dt); if (rnd() < dt * 9 * (1 - k)) Fx.p(P.x + (rnd() - .5) * 7, P.y + rnd() * 2.4, P.z + (rnd() - .5) * 5, (rnd() - .5) * .3, .35, 0, 3, .09, _cA.set('#ffd98a'), { k: 1 });
  },
  go(S, fresh) {
    if (this.gone) return; this.gone = 1; Tanit.bitir(); if (Tam.dok && S.opt?.tam !== 0 && !Tam.acik) Tam.ac().then(() => S.opt?.yon && Tam.yon()); Snd.start(); const o = S.opt; Rn.parla(o.par); Snd.vol(o.mus ?? .55, o.sfx ?? .8); if (o.mute) Snd.mute(true); Snd.fx('win'); $$('#title button').forEach(b => b.disabled = true); Rn.black_ = 1; for (const k of ['kurt', 'domuz', 'haydut', mMod('tulpar'), 'pt_yumurta']) Mdl.load(k);
    setTimeout(() => { World.force = fresh ? .17 : undefined; this.b?.dispose(); this.b = null; if (this.pr) { this.pr.removeFromParent(); this.pr.material.dispose(); this.pr = null; } this.golge(0); this.pt = undefined; Rn.cam.layers.mask = 1; this.o?.dispose(); if (this.prev && this.prev !== this.o) this.prev.dispose(); this.o = null; if (fresh && Net.canSync) Net.ls = 0; G.start(S); this.view(); Main.fv = Rn.h > Rn.w ? 68 : 55; Rn.cam.fov = Main.fv; Rn.cam.updateProjectionMatrix(); G.cam.snap = 1; Cine.play(fresh); Rn.black_ = 0; }, 520);
  }
};

addEventListener('error', e => { const l = $('#lt'); if (l && !G.started && $('#load')) l.textContent = _t('1vx0mli', 'Bir şey ters gitti. Sayfayı yenilemeyi dene.'); });
Main.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
Main.boot().catch(e => { console.error(e); const l = $('#lt'); if (l) l.textContent = _t('ks18ce0', 'Dünya kurulamadı. Sayfayı yenilemeyi dene.'); });
