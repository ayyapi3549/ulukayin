'use strict';
/* ==================== FOTOĞRAF ==================== */
/* Yazılar kalkar, kamera kahramana iyice yaklaşır. Parmakla çevresinde dönülür, iki parmakla yaklaşılır.
   Kahraman güzel bir yere götürülebilir; kapanınca eski yerine döner, bu yüzden yol kısaltmaya yaramaz. */
/* ad, x, z, kahramandan kameraya yön, uzaklık, yükseliş, saat */
const FOTY = [
  [_t('4jjqp8f', 'Ulu Ağaç'), 60, 120, .5, 8, 0, 'gun'], [_t('tk2h8kg', 'Kökova Gölü'), 74, 284, 0, 8, 0, 'aksam'], [_t('0fdjoh2', 'Kızılyaprak'), 160, 112, 3.9, 8, 0, 'gun'], [_t('nz5k9mx', 'Taş Kanyon'), 150, -300, .4, 8, 0, 'gun'],
  [_t('xll316l', 'Karlı Orman'), -95, -205, 2.6, 8, 0, 'gun'], [_t('1hlsm3g', 'Donmuş Göl'), -140, -215, 1.26, 8, 0, 'gece'], [_t('dezjecc', 'Kor Geçidi'), -160, 43, 1.85, 8, 0, 'gece'], [_t('xtzr2ig', 'Lav Vadisi'), -300, 150, 2.15, 8, 0, 'gece']
];
const FOTS = { sabah: [_t('iy8rcei', 'Sabah'), .06], gun: [_t('ue0jics', 'Gündüz'), .36], aksam: [_t('lrycw1s', 'Gün batımı'), .615], gece: [_t('7g0nl87', 'Gece'), .84] };
const FOTK = [[_t('f31pim4', 'Yüz'), 1.5, .02, 1], [_t('ytr3f2x', 'Yarım boy'), 2.7, .04, .72], [_t('esh8oyg', 'Boydan'), 5, .06, .42], [_t('0lilnnl', 'Manzara'), 9.5, .14, .5]];
const FOTP = [['dur', _t('nbjg8sm', 'Dik dur')], ['sav', _t('w29792h', 'Savaş duruşu')], ['fold', _t('1khie1m', 'Kol kavuştur')], ['wave', _t('6215oco', 'Selam ver')], ['roar', _t('qijod57', 'Haykır')], ['otur', _t('lxj71dx', 'Bağdaş kur')], ['diz', _t('nk4lutu', 'Diz çök')], ['dance', _t('o7zjttr', 'Halay çek')]];
const Foto = {
  on: 0, don: 0, yw: 0, pt: 0, d: 5, od: .5, s: {}, pts: new Map(), sek: 'k', saat: '', poz: 'dur', yz: 1, yer: -1,
  /** neden açılamadığını söyler; açılabiliyorsa boş */
  engel() { const p = G.pl; return !p?.alive ? _t('91lfd6f', 'Önce ayağa kalk') : G.combat > 0 ? _t('z7e3n5j', 'Savaş bitince fotoğraf çekebilirsin') : KULE.on || ZIN.on || Arena.on || Etk.on ? _t('6rdmep8', 'Burada fotoğraf çekilmez') : Kapi.on || Sahne.on || Cine.on || Son.on ? _t('58whma0', 'Birazdan dene') : ''; },
  ac() {
    const e = this.engel(); if (e) return UI.toast(e); if (this.on) return; UI.close(); UI.chatOpen?.(0); UI.auto(0); G.way = null; Input.k.clear(); const p = G.pl, C = G.cam; p.target = null; p.eng = false; p.vel.set(0, 0, 0);
    this.on = 1; this.don = 0; this.yer = -1; this.eski = null; this.f0 = World.force; this.saat = ''; this.poz = 'dur'; this.sek = 'k'; this.kat(por_() ? 2 : 1); this.kur(); document.body.classList.add('fot'); if (p.body?.yb) Bas.tak(p.body); this.s = { yw: C.yaw + PI, pt: C.pitch, d: C.d || C.dist, od: .5 }; this.yw = p.ry + .32; Snd.fx('ui', .5);
  },
  kapat() {
    if (!this.on) return; const son = () => { this.on = 0; this.don = 0; if (G.pl.body?.yb) Bas.tak(G.pl.body); World.force = this.f0; G.pl.body.stop?.(); G.pl.eng = false; document.body.classList.remove('fot'); $('#fot').hidden = true; $('#fotr').hidden = true; this.res = null; G.cam.snap = 1; const y = G.pl.pet; if (y) (y.b || y.body).root.visible = true; }; if (this.eski) { const e = this.eski; this.eski = null; this.gecis(() => { Kapi.koy(e.x, e.z, e.ry, e.y); if (e.ride) G.pl.setRide(e.ride); son(); }); } else son();
  },
  gecis(is) { if (this.gc) return; this.gc = 1; this.don = 0; Rn.black_ = 1; setTimeout(() => { is(); setTimeout(() => { Rn.black_ = 0; this.gc = 0; }, 90); }, 380); },
  /* ---------- ekran ---------- */
  kur() {
    const e = $('#fot'); if (!e.dataset.k) { e.dataset.k = 1; $('.fb', e).innerHTML = ic('kapa'); $('.fdn i', e).outerHTML = ic('durdur'); $('.fyz i', e).outerHTML = ic('kalem'); const al = $('.fal', e), P = this.pts; al.onpointerdown = q => { al.setPointerCapture?.(q.pointerId); P.set(q.pointerId, { x: q.clientX, y: q.clientY }); this.ar = 0; };
      al.onpointermove = q => { const o = P.get(q.pointerId); if (!o) return; const dx = q.clientX - o.x, dy = q.clientY - o.y; if (P.size === 1) { const k = this.d < 2.4 ? .0045 : .0065; this.yw -= dx * k; this.pt = clamp(this.pt + dy * k * .8, -.55, 1.25); } else if (P.size === 2) { const [a, b] = [...P.values()], t = q.pointerId === [...P.keys()][0] ? b : a, d0 = Math.hypot(o.x - t.x, o.y - t.y), d1 = Math.hypot(q.clientX - t.x, q.clientY - t.y); if (d0 > 8 && d1 > 8) this.yak(d0 / d1); this.od = clamp(this.od + dy * .0011 * Math.min(this.d, 6) * .6, .06, 1.15); } o.x = q.clientX; o.y = q.clientY; };
      al.onpointerup = al.onpointercancel = q => { P.delete(q.pointerId); }; al.addEventListener('wheel', q => { q.preventDefault(); this.yak(Math.exp(q.deltaY * .001)); }, { passive: false }); al.oncontextmenu = q => q.preventDefault();
      e.addEventListener('click', q => { const b = q.target.closest('button'); if (!b || b.disabled) return; const a = b.dataset.a, v = b.dataset.v; if (a) { Snd.fx('ui', .4); this['b_' + a]?.(v); } }); $('#fotr').addEventListener('click', q => { const b = q.target.closest('button'); if (b) this['r_' + b.dataset.a]?.(); });
      addEventListener('keydown', q => { if (this.on && q.key === 'Escape') { q.stopPropagation(); $('#fotr').hidden ? this.kapat() : this.r_yeni(); } }, true); }
    this.pts.clear(); e.hidden = false; this.ciz();
  },
  ciz() {
    const S = [['k', _t('de1dhz1', 'Yakınlık'), 'yakin'], ['p', _t('c1bfyg2', 'Poz'), 'man'], ['s', _t('pxss4f4', 'Saat'), 'gunes'], ['y', _t('4dl1f85', 'Yer'), 'map']], q = this.sek, c = (a, v, ad, s) => `<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${!!s}">${ad}</button>`;
    $('#fot .fsk').innerHTML = S.map(([k, ad, i]) => `<button type="button" data-a="sek" data-v="${k}" aria-pressed="${k === q}">${ic(i)}<span>${ad}</span></button>`).join('');
    $('#fot .fsc').innerHTML = q === 'k' ? FOTK.map((o, i) => c('kat', i, o[0], this.kt === i)).join('') : q === 'p' ? FOTP.map(o => c('poz', o[0], o[1], this.poz === o[0])).join('') + (G.pl.pet ? c('pet', 1, this.py ? _t('5m6d94r', 'Yoldaşı göster') : _t('ipv157z', 'Yoldaşı gizle'), 0) : '') + (Binek_() ? c('bin', 1, G.pl.ride ? _t('7jp2k8c', 'Binekten in') : _t('o25h0i0', 'Bineğe bin'), G.pl.ride) : '') : q === 's' ? c('saat', '', _t('ltxcgzy', 'Şimdiki'), !this.saat) + Object.entries(FOTS).map(([k, o]) => c('saat', k, o[0], this.saat === k)).join('') : c('yer', -1, _t('en22iq0', 'Bulunduğun yer'), this.yer < 0) + (ADA.on || OTG.on ? '' : FOTY.map((o, i) => c('yer', i, o[0], this.yer === i)).join(''));
    const d = $('#fot .fdn'); d.setAttribute('aria-pressed', !!this.don); d.lastElementChild.textContent = this.don ? _t('gx7a69o', 'Sürdür') : _t('cgx3tsh', 'Dondur'); $('#fot .fyz').setAttribute('aria-pressed', !!this.yz);
  },
  b_sek(v) { this.sek = v; this.ciz(); $('#fot .fsc').scrollLeft = 0; }, b_kat(v) { this.kat(+v); this.ciz(); }, b_kapat() { this.kapat(); }, b_dn() { this.don = this.don ? 0 : 1; this.ciz(); }, b_yz() { this.yz = this.yz ? 0 : 1; this.ciz(); UI.toast?.(this.yz ? _t('c999g52', 'Fotoğrafta adın yazacak') : _t('d64ix77', 'Fotoğrafta yazı olmayacak')); }, b_cek() { this.cek(); },
  b_poz(k) { const p = G.pl; this.don = 0; if (p.ride && k !== 'dur') p.mount(0); if (p.wolf) p.setWolf(0); p.eng = k === 'sav'; p.engT = 1e9; this.poz = k; const s = Davran.sure(k); s ? p.play(k, s) : p.body.stop?.(); this.ciz(); },
  b_pet() { this.py = this.py ? 0 : 1; this.ciz(); },
  /** yoldaş kahramanın yanında durur, kameranın önüne geçmez */
  yoldas() { const p = G.pl, t = p.pet; if (!t) return; const a = p.ry, k = p.ride ? 2.4 : 1.35, x = p.pos.x + Math.cos(a) * k - Math.sin(a) * .35, z = p.pos.z - Math.sin(a) * k - Math.cos(a) * .35; t.pos.set(x, ADA.on || OTG.on || p.fly ? p.pos.y : walkH(x, z), z); t.ry = a; const b = t.b || t.body; if (b?.root) { b.root.position.copy(t.pos); b.root.rotation.y = a; b.root.visible = !this.py; } },
  b_bin() { const p = G.pl; this.don = 0; p.body.stop?.(); p.eng = false; this.poz = 'dur'; p.ride ? p.mount(0) : p.mount(1); this.ciz(); },
  b_saat(k) { this.saat = k; World.force = k ? FOTS[k][1] : this.f0; this.ciz(); },
  b_yer(v) {
    v = +v; if (v === this.yer || this.gc) return; const p = G.pl; if (v < 0) { const e = this.eski; if (!e) return; this.gecis(() => { Kapi.koy(e.x, e.z, e.ry, e.y); this.eski = null; this.yer = -1; this.yw = p.ry + .3; this.s.yw = this.yw; this.ciz(); }); return; }
    const o = FOTY[v]; this.eski ||= { x: p.pos.x, y: p.pos.y, z: p.pos.z, ry: p.ry, ride: 0 }; this.gecis(() => { Kapi.koy(o[1], o[2], o[3] + .18); this.yer = v; this.yw = o[3]; this.d = o[4]; this.pt = o[5]; this.od = .9; this.kt = -1; this.s = { yw: this.yw, pt: this.pt, d: this.d, od: this.od }; this.b_saat(o[6]); });
  },
  kat(i) { const o = FOTK[i]; this.kt = i; this.d = o[1] * (i < 2 || !por_() ? 1 : 1.12); this.pt = o[2]; this.od = o[3]; },
  yak(k) { this.d = clamp(this.d * k, .95, 16); if (this.kt >= 0) { this.kt = -1; $('#fot .fsc [aria-pressed="true"]')?.setAttribute('aria-pressed', this.sek === 'k' ? 'false' : 'true'); } },
  /* ---------- kamera ---------- */
  boy() { const p = G.pl; return p.ride ? 2.95 : p.wolf ? 1.9 : this.poz === 'otur' ? 1.12 : this.poz === 'diz' ? 1.35 : 1.74; },
  kare(dt) {
    const p = G.pl, P = p.pos, c = Rn.cam, s = this.s, k = q => 1 - Math.exp(-q * Math.min(dt, .05)); s.yw += angDiff(s.yw, this.yw) * k(9); s.pt += (this.pt - s.pt) * k(9); s.d += (this.d - s.d) * k(7); s.od += (this.od - s.od) * k(8); s.b = s.b === undefined ? this.boy() : s.b + (this.boy() - s.b) * k(6);
    const f = _k1f.set(P.x, P.y + (p.yo || 0) + s.b * (.06 + .88 * s.od), P.z), cp = Math.cos(s.pt), sx = Math.sin(s.yw) * cp, sy = Math.sin(s.pt), sz = Math.cos(s.yw) * cp, d = Math.max(.9, Kam.engel(f, sx, sy, sz, s.d, dt)); c.position.set(f.x + sx * d, f.y + sy * d, f.z + sz * d);
    const g = ADA.on || OTG.on ? P.y + .15 : Math.max(groundH(c.position.x, c.position.z), walkH(c.position.x, c.position.z) - 1.2) + .22; if (c.position.y < g) c.position.y = g; c.up.set(0, 1, 0); c.lookAt(f); const fv = por_() ? 46 : 36; Kam.fv = fv; Main.fv = fv; if (Math.abs(c.fov - fv) > .01) { c.fov = fv; c.updateProjectionMatrix(); } c.updateMatrixWorld(true); G.cam.snap = 1; this.yoldas();
  },
  /* ---------- çekim ---------- */
  /** aynı karenin daha yüksek çözünürlüklüsü: çizim yapılır yapılmaz okunur */
  async cek() {
    if (this.is || this.gc) return; this.is = 1; const q0 = Rn.q, sc = Rn.scale, yk = Rn.yk; let tv = null; try {
      const u = Math.max(Rn.w, Rn.h), k = clamp(2000 / u, 1, 3); Rn.dz = Math.max(window.devicePixelRatio || 1, k); Rn.q = { ...q0, pr: k, cpr: k }; Rn.scale = 1; Rn.yk = null; Rn.resize(); const kp = Rn.kap; Rn.kap = 0; Rn.fade = 1; Rn.render(0); tv = document.createElement('canvas'); const d = Rn.r.domElement; tv.width = d.width; tv.height = d.height; tv.getContext('2d').drawImage(d, 0, 0); Rn.kap = kp;
    } catch (e) { tv = null; } finally { Rn.dz = 0; Rn.q = q0; Rn.scale = sc; Rn.yk = yk; Rn.resize(); }
    const fl = $('#fot .ffl'); fl.classList.remove('v'); void fl.offsetWidth; fl.classList.add('v'); Snd.fx('kamera', .8); G.pl && Titre_(12); if (!tv) { this.is = 0; return UI.toast(_t('w9d1t4p', 'Fotoğraf çekilemedi, yeniden dene')); } if (this.yz) this.imza(tv);
    const b = await new Promise(r => tv.toBlob(r, 'image/jpeg', .93)); this.is = 0; if (!b) return UI.toast(_t('w9d1t4p', 'Fotoğraf çekilemedi, yeniden dene')); this.res = b; this.goster(b); G.S.ftn = (G.S.ftn | 0) + 1; Unvan.bak?.();
  },
  imza(tv) {
    const g = tv.getContext('2d'), W_ = tv.width, H_ = tv.height, u = Math.min(W_, H_) / 100, S = G.S, gr = g.createLinearGradient(0, H_ - u * 26, 0, H_); gr.addColorStop(0, 'rgba(20,4,10,0)'); gr.addColorStop(1, 'rgba(20,4,10,.62)'); g.fillStyle = gr; g.fillRect(0, H_ - u * 26, W_, u * 26); g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(20,4,10,.8)'; g.shadowBlur = u * 1.2;
    const yer = this.yer >= 0 ? FOTY[this.yer][0] : ADA.on ? _t('tvgrsii', 'Kızıl Ada') : BIO[biomeAt(G.pl.pos.x, G.pl.pos.z)]?.ad || _t('w56g3mt', 'Kökova'), m = u * 4.5; g.textAlign = 'left'; g.fillStyle = '#fff4dc'; g.font = `700 ${u * 6}px Marhey, "Alegreya Sans", sans-serif`; let ad = S.name; while (ad.length > 3 && g.measureText(ad).width > W_ * .56) ad = ad.slice(0, -1); g.fillText(ad, m, H_ - m - u * 4.6); g.font = `700 ${u * 3.4}px "Alegreya Sans", sans-serif`; g.fillStyle = '#f0d6ae'; g.fillText(_t('w2sb939', '{0}. seviye {1}, {2}', S.sv, CLS[S.cls].ad, yer), m, H_ - m); g.textAlign = 'right'; g.font = `700 ${u * 4.4}px Marhey, "Alegreya Sans", sans-serif`; g.fillStyle = '#ffd98a'; g.fillText(_t('46rw1qz', 'Ulukayın'), W_ - m, H_ - m); g.shadowBlur = 0;
  },
  goster(b) { const e = $('#fotr'), i = $('img', e); if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(b); i.src = this.url; e.hidden = false; const K = window.Kabuk, pay = this.payOlur(b); $('[data-a="pay"]', e).hidden = !pay; $('[data-a="kay"]', e).hidden = !!K && !K.resimKaydet; $('p', e).textContent = K && !K.resimKaydet ? _t('iyj22h2', 'Saklamak için telefonunun ekran görüntüsünü al.') : ''; $(pay ? '[data-a="pay"]' : '[data-a="yeni"]', e).focus?.(); },
  ad() { const d = new Date(), z = q => String(q).padStart(2, '0'); return `ulukayin-${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.jpg`; },
  dosya(b) { return new File([b], this.ad(), { type: 'image/jpeg' }); },
  payOlur(b) { if (window.Kabuk) return !!window.Kabuk.resimGonder; try { return !!navigator.canShare?.({ files: [this.dosya(b)] }); } catch (e) { return false; } },
  b64(b) { return new Promise((r, h) => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.onerror = h; f.readAsDataURL(b); }); },
  async r_pay() { const b = this.res; if (!b) return; if (window.Kabuk) { window.Kabuk.resimGonder(await this.b64(b)); return; } try { await navigator.share({ files: [this.dosya(b)] }); } catch (e) { if (e?.name !== 'AbortError') UI.toast(_t('yo40sgo', 'Paylaşılamadı, Kaydet’i dene')); } },
  async r_kay() { const b = this.res; if (!b) return; if (window.Kabuk) { const s = window.Kabuk.resimKaydet(await this.b64(b), this.ad()); this.not(s ? _t('8wz1ehi', 'Fotoğraf galerine kaydedildi') : _t('9qrpou0', 'Kaydedilemedi, Paylaş’ı dene')); return; } if (this.payOlur(b) && /iPhone|iPad|Mac/.test(navigator.userAgent) && matchMedia('(pointer: coarse)').matches) return this.r_pay(); const a = document.createElement('a'); a.href = this.url; a.download = this.ad(); document.body.append(a); a.click(); a.remove(); this.not(_t('wvjqp8z', 'Fotoğraf indirildi')); },
  not(t) { $('#fotr p').textContent = t; },
  r_yeni() { $('#fotr').hidden = true; $('#fotr p').textContent = ''; this.res = null; }
};
const _k1f = new THREE.Vector3(), por_ = () => Rn.h > Rn.w, Binek_ = () => G.S.mount && !ADA.on && !OTG.on, Titre_ = ms => { try { window.Kabuk?.titre ? window.Kabuk.titre(ms) : navigator.vibrate?.(ms); } catch (e) { } };
UNV.push({ k: 'foto1', g: 'etkin', r: 1, ad: _t('jul2sa2', 'Anı Avcısı'), s: _t('q1qs1ab', '10 fotoğraf çek'), n: 10, h: S => S.ftn || 0, o: { xp: 2, hp: 1 } });
{
  const o = UI.open; UI.open = function (k, ...a) { if (k === 'foto') return Foto.ac(); if (Foto.on) Foto.kapat(); return o.call(this, k, ...a); };
  const pl = Fx.pillar; Fx.pillar = function (...a) { if (Foto.on) return; return pl.apply(this, a); };
  const h = G.hurtPl; G.hurtPl = function (...a) { if (Foto.on) return; return h.apply(this, a); };
  /* oyunda iyice yaklaşınca fotoğraf düğmesi kısa süre görünür */
  const z = Input.zoom; Input.zoom = function (k) { z.call(this, k); if (G.cam.dist < 4.6 && !Foto.engel()) { const b = $('#ftb'); b.hidden = false; clearTimeout(Foto.bt); Foto.bt = setTimeout(() => { b.hidden = true; }, 6000); } }; $('#ftb i').outerHTML = ic('foto'); $('#ftb').onclick = () => { $('#ftb').hidden = true; Foto.ac(); };
}
