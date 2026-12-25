'use strict';
/* ==================== YÖNETİM: GM hesabı ve paneli ==================== */
/* Oyunun sunucusu olmadığı için yetki imzayla kanıtlanır. Oyunda yalnız açık anahtar durur: imzayı denetler, imza atamaz.
   Yöneticinin kodu özel anahtara dönüşür; kod ne oyunda ne internette bulunur.
   Bütün komutlar tek bir "defter"de toplanır, imzalanır ve her dünyaya gider; en yeni tarihli defter geçerlidir. */
const GMX = { kty: 'EC', crv: 'P-256', x: 'Q7N4IdkIhFx9RKiVfun-IiOccsDD8GDeKUqSe9NzxW0', y: 'DsaigmqpP7z4Q8NgrrOBRoxaqiZJxz0RJAA3ZfOSBkc' };
const GMO = [['xp', _t('jx7t4ao', 'Deneyim')], ['au', _t('fa74rph', 'Altın')], ['ds', _t('he8sc8e', 'Eşya düşme')]], GMS = [[30, _t('qbejfln', '30 dk')], [60, _t('n7xrtvl', '1 saat')], [180, _t('0uzfjw3', '3 saat')], [1440, _t('8871var', '1 gün')], [4320, _t('kn3pldl', '3 gün')]], GMC = [[10, _t('2x5s9c1', '10 dk')], [60, _t('n7xrtvl', '1 saat')], [1440, _t('8871var', '1 gün')], [10080, _t('tzps4j0', '1 hafta')]], GMG = [[1, _t('8871var', '1 gün')], [7, _t('robthyt', '7 gün')], [30, _t('fhjrp9l', '30 gün')]];
/** armağan kalemleri: tür, ad, adım, en çok */
const GMK = [['altin', _t('fa74rph', 'Altın'), 1000, 1e6], ['akce', _t('vm54v5d', 'Gök Akçe'), 50, 5000], ['toz', _t('ajw1i8g', 'Düş tozu'), 5, 500], ['iksir', _t('4qyg23k', 'Şifa iksiri'), 10, 500], ['mus', _t('a823l6v', 'Örs muskası'), 1, 50], ['yum', _t('9u6u01m', 'Yoldaş yumurtası'), 1, 20], ['tamga', _t('4uph5ix', 'Tamga'), 20, 2000], ['xp', _t('86j9b0h', 'Tütsü, dakika'), 30, 1440]];
const gmB64 = b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); }, gmU8 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), gmY = s => new TextEncoder().encode('ulk-gm1|' + s), gmId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const gmSaat = t => { const d = new Date(t), s = d.toLocaleTimeString(YER, { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? s : d.toLocaleDateString(YER, { day: 'numeric', month: 'long' }) + ' ' + s; };
const gmTr = s => String(s).trim().toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/Ş/g, 'S').replace(/Ğ/g, 'G').replace(/Ü/g, 'U').replace(/Ö/g, 'O').replace(/Ç/g, 'C').replace(/[^A-Z0-9]/g, '');

const Gm = {
  /** GM yalnız ortak dünyası olan sürümde (Android, iPhone, web) vardır */
  var: typeof Ortak === 'object' && !!window.crypto?.subtle && !!window.isSecureContext, d: null, ham: null, key: null, rz: null, olmez: 0, guc: 0, sor: [], f: {},
  mod: (() => { try { return localStorage.getItem('ulukayin2.gmmod') === '1'; } catch (e) { return false; } })(),
  get ben() { return this.var ? Ortak.uid.slice(0, 9) : ''; },
  ls(k, v) { try { if (v === undefined) return localStorage.getItem('ulukayin2.' + k); v === null ? localStorage.removeItem('ulukayin2.' + k) : localStorage.setItem('ulukayin2.' + k, v); } catch (e) { } return null; },

  /* ---- anahtar ---- */
  async basla() {
    if (!this.var) { this.mod = false; return; } this.pub = crypto.subtle.importKey('jwk', GMX, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    Ortak.gmGel = async (b, v) => { let m; try { m = await Ortak.coz(await Ortak.gmA, v); } catch (e) { return; } const t = await this.gel(m); if (t) b.gt = Math.max(b.gt || 0, t); }; for (const [b, v] of Ortak.gmB || []) Ortak.gmGel(b, v); Ortak.gmB = null;
    try { const h = JSON.parse(this.ls('gmd') || 'null'); if (h) await this.gel(h); } catch (e) { }
    this.key = await this.depo('al').catch(() => null); if (this.key) await this.rozet(); else if (this.mod) { this.ls('gmmod', null); location.reload(); }
  },
  /** anahtar cihazda dışarı verilemeyen biçimde saklanır */
  depo(is, v) { return new Promise((ok, no) => { const q = indexedDB.open('ulukayin-gm', 1); q.onupgradeneeded = () => q.result.createObjectStore('a'); q.onerror = () => no(q.error); q.onsuccess = () => { const D = q.result, t = D.transaction('a', is === 'al' ? 'readonly' : 'readwrite'), s = t.objectStore('a'), r = is === 'al' ? s.get('k') : is === 'koy' ? s.put(v, 'k') : s.delete('k'); t.oncomplete = () => { D.close(); ok(r.result || null); }; t.onerror = t.onabort = () => { D.close(); no(t.error); }; }; }); },
  async gir(kod) {
    const k = String(kod).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (k.length !== 25) return _t('t7kubqt', 'Kod 25 harf ve rakamdan oluşur.'); const S = crypto.subtle;
    try {
      const h = await S.importKey('raw', new TextEncoder().encode(k), 'PBKDF2', false, ['deriveBits']), d = new Uint8Array(await S.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('ulukayin gm 1'), iterations: 310000 }, h, 256));
      const key = await S.importKey('jwk', { ...GMX, d: gmB64(d).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']); if (!await this.dogru('giris', await this.imza('giris', key))) return _t('k98qv7f', 'Bu kod tanınmadı.'); this.key = key;
    } catch (e) { return _t('k98qv7f', 'Bu kod tanınmadı.'); } await this.depo('koy', this.key).catch(() => { }); await this.rozet(); return '';
  },
  async cik() { await this.depo('sil').catch(() => { }); this.key = this.rz = null; if (this.mod) this.gec(0); },
  async imza(j, key = this.key) { return gmB64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, gmY(j))); },
  async dogru(j, s) { try { return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await this.pub, gmU8(s), gmY(j)); } catch (e) { return false; } },
  /** asıl kahraman ile GM kahramanı arasında geçiş; ikisi ayrı yerde kayıtlıdır */
  gec(v) { G.started && G.save(1); this.ls('gmmod', v ? '1' : null); G.started = false; location.reload(); },

  /* ---- rozet: adın önündeki GM yazısı da imzalıdır; oturuma bağlıdır ve saat başı yenilenir ---- */
  async rozet() { if (!this.key || !this.mod && !(G.started && Unvan.gmTak())) { if (this.rz) { this.rz = null; if (G.started) G.look(); } return; } const g = Math.floor(Date.now() / 36e5) + 2; this.rt = performance.now(); this.rz = [g, await this.imza('rozet|' + Ortak.id + '|' + g)]; if (G.started) G.look(); },
  yasak_: /^[^\p{L}\p{N}]*(g[^\p{L}\p{N}]*m(?![\p{L}])|y[öo]net[iı]c[iı]|adm[iı]n)[^\p{L}\p{N}]*/iu,
  yasakAd(t) { if (this.mod || !this.yasak_.test(t)) return false; UI.toast(_t('j1ehpv7', 'Bu ad yönetime ayrılmış, başka bir ad seç')); return true; },
  /** başka oyuncunun görünen adı; imzası tutmayan "GM" silinir */
  ad(q, c) {
    if (!c.gm && q.gmO) { q.gmO = 0; q.gmB = null; }
    if (c.gm && q.gmB !== c.gm[1]) { q.gmB = c.gm[1]; const g = Math.floor(Date.now() / 36e5); if (c.gm[0] >= g - 1 && c.gm[0] <= g + 4) this.dogru('rozet|' + q.id + '|' + c.gm[0], c.gm[1]).then(v => { if (v) { q.gmO = 1; q.sr = null; } }); }
    setTimeout(() => { const o = G.others.get(q.id); if (o) o.gm = q.gmO; }, 0); return q.gmO ? c.n : c.n.replace(this.yasak_, '').trim() || _t('rkru3nf', 'Yolcu');
  },

  /* ---- defter ---- */
  async gel(h) {
    if (!h || typeof h.j !== 'string' || typeof h.s !== 'string' || h.j.length > 16000 || !this.var) return 0; if (this.ham && this.ham.j === h.j) return this.d.t; if (!await this.dogru(h.j, h.s)) return 0; let D; try { D = JSON.parse(h.j); } catch (e) { return 0; }
    if (!D || D.v !== 1 || !Number.isFinite(D.t) || D.t > Date.now() + 1728e5) return 0; if (!this.d || D.t > this.d.t) this.koy(D, { j: h.j, s: h.s }); return D.t;
  },
  koy(D, ham) {
    for (const k of ['du', 'ar', 'kd', 'cz', 'ar2', 'kd2']) if (!Array.isArray(D[k])) D[k] = []; this.d = D; this.ham = ham; this.ls('gmd', JSON.stringify(ham)); const n = Date.now(), g = this.gorulen();
    const yeni = (k, f) => { if (!g.includes(k)) { g.push(k); f(); } };
    for (const q of D.du) if (q.b > n && (!q.u || q.u === this.ben)) yeni(q.i, () => this.sor.push([q.u ? _t('k9fdvvp', 'Yönetimden sana') : _t('asmnx99', 'Duyuru'), q.m])); if (D.or?.b > n) yeni(D.or.i, () => this.sor.push([this.oranAd(), _t('b3vnyro', 'Bitiş {0}', gmSaat(D.or.b))]));
    for (const q of [...D.ar, ...D.ar2]) if (this.benim(q)) yeni(q.i, () => this.sor.push([_t('u7c3zkj', 'Yönetimden armağan'), _t('1x2g09a', 'Menüde Armağan sayfasında seni bekliyor')])); this.ls('gmg', JSON.stringify(g.slice(-80))); Ortak.yasakla(!!this.ceza(this.ben, 'at')); for (const q of [...Net.peers.values()]) this.ele(q.id); UI.dirty = 1; if (UI.cur === 'gm') UI.redraw(1);
  },
  gorulen() { try { const a = JSON.parse(this.ls('gmg') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } },
  /** defteri değiştirir, imzalar, yollar */
  async yaz(f, ok) {
    if (!this.key) return false; const n = Date.now(), D = JSON.parse(JSON.stringify(this.d || { v: 1 })); D.v = 1; for (const k of ['du', 'ar', 'kd', 'cz', 'ar2', 'kd2']) D[k] = (D[k] || []).filter(q => q.b > n); if (!(D.or?.b > n)) delete D.or; if (D.et && (D.et.t + ESUR) * 1000 < n) delete D.et;
    f(D); D.t = Math.max(n, (this.d?.t || 0) + 1); const j = JSON.stringify(D); if (j.length > 15000) { UI.toast(_t('z1tgae8', 'Süren işler çok fazla. Önce eskilerden birkaçını kaldır'), 'warn'); return false; }
    const h = { j, s: await this.imza(j) }; this.koy(D, h); const k = await Ortak.gmYolla(h); for (const b of Ortak.bag) if (b.acik) { b.gt = D.t; b.gy = D.t; } UI.toast(k ? ok : _t('809ztkx', '{0}. Bağlantı gelince herkese ulaşır', ok), 'good'); return true;
  },
  oran(k) { const o = this.d?.or; return o && o.b > Date.now() && o[k] > 1 ? Math.min(5, o[k]) : 1; },
  oranAd() { const o = this.d.or, k = GMO.filter(([q]) => o[q] > 1).map(q => kuc(q[1])), x = Math.max(...GMO.map(([q]) => o[q] || 1)); return _t('0nt8el8', '{0} kat {1}', ond(x), k.join(', ')); },
  ceza(u, s) { const n = Date.now(); return this.d?.cz.find(q => q.u === u && q.s === s && q.b > n); },
  /** dünyadan çıkarılan oyuncu burada da görünmez */
  ele(id) { if (!this.d?.cz.length || !this.ceza(String(id).slice(0, 9), 'at')) return false; const q = Net.peers.get(id); if (q) { Net.peers.delete(id); Net.h.left?.(q); Net.onpeers?.(); } return true; },

  /* ---- armağan ---- */
  get al_() { const S = G.S; return Array.isArray(S.gma) ? S.gma : (S.gma = []); },
  benim(q) { return q.b > Date.now() && (!q.u || q.u === this.ben) && !(G.S && this.al_.includes(q.i)); },
  bekleyen() { return this.d && G.S ? [...this.d.ar, ...this.d.ar2].filter(q => this.benim(q)) : []; },
  al(i) { const q = this.bekleyen().find(x => x.i === i); if (!q) return 0; this.al_.push(i); if (this.al_.length > 120) this.al_.shift(); Arma.ver(q.L, q.m || _t('qwqmo26', 'Yönetimin armağanı')); return 1; },
  async ozet(k) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', gmY('kod|' + gmTr(k))))].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join(''); },
  async kod(v) { if (!this.var || !this.d) return null; const h = await this.ozet(v), q = [...this.d.kd, ...this.d.kd2].find(x => x.h === h); if (!q) return null; if (q.b < Date.now()) return _t('qob7hg3', 'Bu kodun süresi dolmuş.'); if (this.al_.includes(q.i)) return _t('rcxijlf', 'Bu kodu daha önce kullandın.'); this.al_.push(q.i); Arma.ver(q.L, _t('smmsvs3', 'Armağan kodu açıldı')); return ''; },

  /* ---- her karede ---- */
  adim(dt) {
    this.zt = (this.zt || 0) - dt; if (this.zt > 0) return; this.zt = 1; if (!this.var) return; const n = Date.now(); if (this.rz && performance.now() - this.rt > 36e5) this.rozet();
    if (this.sor.length && G.now > 5 && !Cine.on && !UI.busy()) { const [a, b] = this.sor.shift(); UI.banner(a, b); UI.chat(a, b, 'net gm'); Snd.fx('quest'); }
    if (Ortak.yasak && !this.ceza(this.ben, 'at')) { Ortak.yasakla(0); UI.toast(_t('cflp3q5', 'Ortak dünyaya geri döndün'), 'good'); } else if (Ortak.yasak && !this.ys) { this.ys = 1; UI.banner(_t('fp9d77x', 'Ortak dünyadan çıkarıldın'), _t('jsb3n9r', 'Tek başına oynamayı sürdürebilirsin. Dönüş {0}', gmSaat(this.ceza(this.ben, 'at').b))); }
    if (this.ham && Ortak.bag) for (const b of Ortak.bag) if (b.acik && b.gy !== this.d.t && (b.gt || 0) < this.d.t && performance.now() - (b.ga || 0) > 7000 + (this.rg ||= rnd() * 15000)) { b.gy = this.d.t; Ortak.gmYolla(this.ham, b); }
    const o = this.d?.or, v = o && o.b > n && G.started && !document.body.classList.contains('pan'), e = $('#gmo'); if (e) { if (e.hidden !== !v) e.hidden = !v; if (v) { const ad = this.oranAd(), t = (ad.match(/^\d+(?:[.,]\d+)?/) || ['+'])[0] + '× · ' + (o.b - n > 36e5 ? _t('3yeezr7', '{0} sa', Math.ceil((o.b - n) / 36e5)) : esur((o.b - n) / 1000)); if (this._oa !== ad + o.b) { this._oa = ad + o.b; e.setAttribute('aria-label', ad); } if (e.textContent !== t) e.textContent = t; } }
  }
};

/* ---------- oyuna bağlanan yerler ---------- */
{
  const cp = Dukkan.carp; Dukkan.carp = function (k) { return cp.call(this, k) * Gm.oran(k); };
  const dn = Gan.dene; Gan.dene = function (t, o, ...a) { return dn.call(this, t, o * Gm.oran('ds'), ...a); };
  const kl = G.killed; G.killed = function (m) { const r = kl.call(this, m), k = Gm.oran('ds'); if (k > 1 && !m.kule && !m.el && rnd() < .15 * (k - 1)) this.drop([70, 25.4, 4.1, .5, 0], m.lv, m.pos); return r; };
  /* yönetimin başlattığı etkinlik, saatli etkinliğin yerine geçer */
  const an = Etk.an, tu = Etk.tur, li = Etk.liste; Etk.tur = e => e >= 4e6 ? (Gm.d?.et?.e === e ? Gm.d.et.k : ESIRA[0]) : tu(e);
  Etk.an = function (t = Date.now() / 1000) { const q = Gm.d?.et; if (q && ETUR[q.k] && t >= q.t && t < q.t + ESUR) return { e: q.e, k: q.k, canli: true, kal: q.t + ESUR - t }; return an.call(this, t); };
  Etk.liste = function (n = 6) { const a = this.an(); if (a.e < 4e6) return li.call(this, n); const e = Math.floor(Date.now() / 1000 / EPER), L = [{ e: a.e, k: a.k, t: ebas(a.e), canli: true }]; for (let i = 1; i < n; i++) L.push({ e: e + i, k: this.tur(e + i), t: (e + i) * EPER, canli: false }); return L; };
  /* susturma ve çıkarma: alan taraf da denetler */
  const pe = Net.peer; Net.peer = function (p) { if (Gm.ele(p.peer)) return; return pe.call(this, p); };
  const ne = G.netEv; G.netEv = function (q, t, a) { if ((t === 'c' || t === 'os' || t === 'Hb') && Gm.ceza(String(q.id).slice(0, 9), 'sus')) return; return ne.call(this, q, t, a); };
  const sus = () => { const c = Gm.ceza(Gm.ben, 'sus'); if (c) UI.toast(_t('xiwl6su', 'Sohbetin kapalı, açılış {0}', gmSaat(c.b))); return !!c; }, sy = UI.sayIt, so = Oba.soyle; UI.sayIt = function (t) { if (!sus()) return sy.call(this, t); }; Oba.soyle = function (t) { if (!sus()) return so.call(this, t); };
  /* armağanlar */
  const is = Arma.isik, to = Arma.topla, sh = Menu.is.hediye, bd = PAN.hediye.body, af = PAN.hediye.after; Arma.isik = function () { return Gm.bekleyen().length > 0 || is.call(this); }; Menu.is.hediye = () => { const n = Gm.bekleyen().length; return n ? [[n > 1 ? _t('ko8dqce', 'Yönetimden {0} armağan geldi', n) : _t('g4cnk4w', 'Yönetimden armağan geldi'), 'arma', '[data-a=gmal]'], ...sh()] : sh(); };
  Arma.topla = function () { let n = 0; const b = UI.banner; UI.banner = () => { }; try { for (const q of Gm.bekleyen()) n += Gm.al(q.i); } finally { UI.banner = b; } return n + to.call(this); };
  PAN.hediye.body = function (U_) { const h = bd.call(this, U_); return U_.tab !== 'arma' ? h : Gm.bekleyen().map(q => `<div class="det gmh"><h4>${_t('aoe9p1h', '{0} Yönetimden armağan', ic('gm'))}</h4>${q.m ? `<p>${esc(q.m)}</p>` : ''}${Hed.liste(q.L)}<div class="row"><button class="btn gold" data-a="gmal" data-v="${esc(q.i)}">${_t('fmcww4e', 'Al')}</button></div></div>`).join('') + h; };
  PAN.hediye.after = function (U_, b) { af.call(this, U_, b); const f = $('.pkod', b); if (f) f.onsubmit = async e => { e.preventDefault(); const v = $('input', f).value; if (!v.trim()) return; const r = await Gm.kod(v), m = r === null ? Arma.kod(v) : r; U_.st.km = m || _t('blrf6aa', 'Kod açıldı, armağanların çantanda.'); if (UI.cur === 'hediye') UI.redraw(1); }; };
  /* bugün sayfasında duyuru ve artış */
  const bs = Bugun.sayfa; Bugun.sayfa = function () { const n = Date.now(), D = Gm.d, L = D ? D.du.filter(q => q.b > n && (!q.u || q.u === Gm.ben)) : [], o = D?.or?.b > n; return (o ? `<div class="gmd"><i>${ic('up')}</i><span><b>${Gm.oranAd()}</b><small>${_t('b3vnyro', 'Bitiş {0}', gmSaat(D.or.b))}</small></span></div>` : '') + L.slice(-3).reverse().map(q => `<div class="gmd"><i>${ic('gm')}</i><span><b>${q.u ? _t('k9fdvvp', 'Yönetimden sana') : _t('asmnx99', 'Duyuru')}</b><small>${esc(q.m)}</small></span></div>`).join('') + bs.call(this); };
  /* deneme güçleri yalnız GM kahramanında çalışır */
  const hp = G.hurtPl; G.hurtPl = function (...a) { if (Gm.mod && Gm.olmez) return; return hp.apply(this, a); };
  for (const C of [Mob, Stone, Boss]) { const h = C.prototype.hurt; C.prototype.hurt = function (d, o = {}) { return h.call(this, Gm.mod && Gm.guc && !o.bot && (!o.from || o.from === G.pl) ? d * 40 : d, o); }; }
  const st = G.start; G.start = function (S) { if (Gm.mod && !S.gmk) { S.gmk = 1; S.lvl = 60; S.sv = sev(60); S.q = QUESTS.length; S.mount = 1; S.wing = 1; S.pot = 99; } return st.call(this, S); };
  const gs = G.step; G.step = function (dt) { const r = gs.call(this, dt); Gm.adim(dt); return r; };
  /* ayarlar */
  const ab = PAN.ayar.body; PAN.ayar.body = function (U_) { const h = ab.call(this, U_); if (!Gm.var) return h; return Gm.key ? `<div class="gmd bas"><i>${ic('gm')}</i><span>${_t('prlxl6l', '<b>GM paneli</b>')}<small>${Gm.mod ? _t('yzjdqua', 'GM kahramanıyla oynuyorsun') : _t('epsvine', 'Kendi kahramanınla oynuyorsun')}</small></span><button class="btn gold" data-a="gma">${_t('00wq95t', 'Aç')}</button></div>${h}` : `${h}<h3>${_t('pmmdzxn', 'Yönetim')}</h3><p class="note">${_t('uuvybc1', 'Oyunun sahibi için. Oyuncuların buraya girmesi gerekmez.')}</p><div class="row"><button class="btn sec" data-a="gma">${_t('f2s6hcr', 'Yönetici girişi')}</button></div>`; };
}

/* ---------- panel ---------- */
const gmCip = (a, L, s, x = '') => `<div class="sug" role="group" ${x}>${L.map(([k, t]) => `<button type="button" data-a="gmf" data-v="${a}:${k}" aria-pressed="${String(s) === String(k)}">${t}</button>`).join('')}</div>`;
const gmListe = L => L.map(([t, v]) => odAd([t, v])).join(', ');
PAN.gm = {
  ad: _t('uikg6sq', 'GM paneli'), get tabs() { if (!Gm.key) return undefined; const L = [['yay', _t('bwqmdrd', 'Yayın')], ['arm', _t('s5kuqbo', 'Armağan')], ['kisi', _t('q5vmp6f', 'Oyuncular')]], g = ['dene', _t('3aj6ebg', 'Güçler')]; return Gm.mod ? [g, ...L] : [...L, g]; /* GM kahramanında ilk açılan sekme: tam donanım ve görevleri bitirme */ },
  body(U_) {
    const F = Gm.f, n = Date.now(), D = Gm.d || { du: [], ar: [], kd: [], cz: [], ar2: [], kd2: [] }, t = U_.tab || 'yay';
    if (!Gm.key) return `<div class="gmg">${ic('gm')}<h3>${_t('f2s6hcr', 'Yönetici girişi')}</h3><p>${_t('jiuf55t', 'Sana verilen 25 haneli kodu yaz. Bir kez girmen yeter, bu cihaz hatırlar.')}</p><form class="nform gmform"><input maxlength="40" placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX" aria-label="${_t('bqqktb5', 'Yönetici kodu')}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false"><button class="btn gold" ${F.ara ? 'disabled' : ''}>${F.ara ? _t('jy0pr59', 'Bakılıyor…') : _t('cyf7hi7', 'Gir')}</button></form>${F.hata ? `<p class="yet" role="alert">${esc(F.hata)}</p>` : ''}</div>`;
    const bag = `<p class="gmb ${Ortak.durum === 'acik' ? 'on' : ''}">${Ortak.durum === 'acik' ? _t('pofw8x4', 'Bağlı. Komutların bütün dünyalardaki oyunculara gider.') : _t('36u1lcd', 'Bağlanıyor. Komutların bağlantı gelince gider.')}</p>`;
    if (t === 'yay') {
      const o = D.or?.b > n ? D.or : null, e = D.et && (D.et.t + ESUR) * 1000 > n ? D.et : null, du = D.du.filter(q => q.b > n);
      return `${bag}<h3>${_t('asmnx99', 'Duyuru')}</h3><textarea class="gmm" data-g="m" maxlength="160" rows="3" placeholder="${_t('c7tfoie', 'Bu akşam 21.00’de meydanda buluşalım!')}" aria-label="${_t('6z74epq', 'Duyuru metni')}">${esc(F.m || '')}</textarea>${gmCip('ds', GMS, F.ds || 180)}<div class="row"><button class="btn gold" data-a="gmdu">${_t('w2sjxdn', 'Herkese duyur')}</button></div>
<h3>${_t('xb01xf9', 'Oran artışı')}</h3>${o ? `<div class="gmd"><i>${ic('up')}</i><span><b>${Gm.oranAd()}</b><small>${_t('b3vnyro', 'Bitiş {0}', gmSaat(o.b))}</small></span><button class="btn red" data-a="gmsil" data-v="or">${_t('vghrfzn', 'Bitir')}</button></div>` : `<div class="sug" role="group">${GMO.map(([k, a]) => `<button type="button" data-a="gmo" data-v="${k}" aria-pressed="${!!(F.o ||= { xp: 1 })[k]}">${a}</button>`).join('')}</div>${gmCip('ok', [[1.5, _t('slk07ul', '1,5 kat')], [2, _t('b66e14v', '2 kat')], [3, _t('vm2wygi', '3 kat')], [5, _t('fvlwcc4', '5 kat')]], F.ok || 2)}${gmCip('os', GMS, F.os || 60)}<div class="row"><button class="btn gold" data-a="gmor">${_t('vn3jciu', 'Artışı başlat')}</button></div>`}
<h3>${_t('o235uwg', 'Etkinlik')}</h3>${e ? `<div class="gmd"><i>${ic(ETUR[e.k].ic)}</i><span>${_t('3xebf2r', '<b>{0} sürüyor</b>', ETUR[e.k].ad)}<small>${_t('yq8pqd6', '{0} kaldı', esur(e.t + ESUR - n / 1000))}</small></span><button class="btn red" data-a="gmsil" data-v="et">${_t('vghrfzn', 'Bitir')}</button></div>` : `${gmCip('ek', Object.keys(ETUR).map(k => [k, ETUR[k].ad]), F.ek || 'yaris')}<p class="note">${_t('glkfi9y', 'Bütün dünyalarda hemen başlar, beş dakika sürer.')}</p><div class="row"><button class="btn gold" data-a="gmet">${_t('nnam3vd', 'Şimdi başlat')}</button></div>`}
${du.length ? `<h3>${_t('c2tkldr', 'Yayındaki duyurular')}</h3><div class="gml">${du.map(q => `<div><span><b>${esc(q.m)}</b><small>${_t('v7kpb4v', '{0}Bitiş {1}', q.u ? `${_t('x0gjeta', 'Yalnız {0} için ·', esc(q.n || _t('2v8lxz1', 'bir oyuncu')))} ` : '', gmSaat(q.b))}</small></span><button class="btn sec" data-a="gmsil" data-v="du:${q.i}">${_t('oxulavy', 'Kaldır')}</button></div>`).join('')}</div>` : ''}`;
    }
    if (t === 'arm') {
      const L = F.L ||= {}, S = F.S ||= [], P = [...Net.peers.values()].map(q => [String(q.id).slice(0, 9), G.others.get(q.id)?.name || _t('3uibumw', 'Oyuncu')]); if (F.u && !P.some(q => q[0] === F.u[0])) P.push(F.u); const top = GMK.some(q => L[q[0]]) || S.length;
      const ar = [...D.ar, ...D.ar2].filter(q => q.b > n), kd = [...D.kd, ...D.kd2].filter(q => q.b > n), kes = GMK.filter(q => L[q[0]]).map(q => [q[0], L[q[0]]]), Q = [...kes, ...S], al = HedV.alan();
      return `${bag}<h3>${_t('wcfpvgl', 'İçinde ne olsun?')}</h3><div class="hdy">${HTR.map(([k, a, i]) => `<button data-a="gmver" data-v="${k}">${ic(i)}<b>${a}</b></button>`).join('')}</div>
<div class="gmk">${GMK.map(([k, a, ad, en]) => `<div class="${L[k] ? 'on' : ''}">${hrsR(k)}<b>${a}<small>${HNE[k] || ''}</small></b><button data-a="gmk" data-v="${k}:-1" aria-label="${_t('1ctj3rn', '{0} azalt', a)}" ${L[k] ? '' : 'disabled'}>−</button><output>${fmt(L[k] || 0)}</output><button data-a="gmk" data-v="${k}:1" aria-label="${_t('frrtvhl', '{0} artır', a)}">+</button></div>`).join('')}</div>
<h3>${_t('z3be6ry', 'Gidecekler')} <small>${Q.length}</small></h3>${Q.length ? Hed.sinifla(al.c, () => Hed.liste(Q, al.sv, (q, j) => `<button class="btn sec" data-a="${j < kes.length ? 'gmsif' : 'gmsus'}" data-v="${j < kes.length ? q[0] : j - kes.length}" aria-label="${_t('gff2n87', '{0} çıkar', esc(odAd(q)))}">${_t('2w3d52x', 'Çıkar')}</button>`)) : `<p class="note">${_t('jw3gafo', 'Yukarıdan bir bölüme dokun. Resmi ve özellikleri görüp seçersin.')}</p>`}
<h3>${_t('ji1xo6u', 'Kime?')}</h3><div class="sug" role="group"><button data-a="gmu" data-v="" aria-pressed="${!F.u}">${_t('wo7okr4', 'Herkese')}</button>${P.map(([u, a]) => `<button data-a="gmu" data-v="${esc(u + ':' + a)}" aria-pressed="${F.u?.[0] === u}">${esc(a)}</button>`).join('')}</div><input class="gmm" data-g="am" maxlength="60" placeholder="${_t('bburodi', 'Not (istersen)')}" aria-label="${_t('i1oxum4', 'Armağan notu')}" value="${esc(F.am || '')}">${gmCip('ag', GMG, F.ag || 7)}<p class="note">${_t('17zi662', 'Bu süre içinde oyuna giren herkes bir kez alabilir.')}</p><div class="row"><button class="btn gold" data-a="gmar" ${top ? '' : 'disabled'}>${_t('1u72b9l', 'Armağanı gönder')}</button></div>
<h3>${_t('2vsvekq', 'Ya da kod yap')}</h3><p class="note">${_t('ofpycyi', 'Yukarıda seçtiklerin koda konur. Kodu istediğin yerde paylaş.')}</p><div class="nform"><input class="gmm" data-g="kd" maxlength="16" placeholder="${_t('f9062s8', 'Örnek: BAHAR27')}" aria-label="${_t('tgi2p1v', 'Kod')}" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(F.kd || '')}"><button class="btn sec" data-a="gmkd" ${top ? '' : 'disabled'}>${_t('88u2ghw', 'Kodu aç')}</button></div>
${ar.length || kd.length ? `<h3>${_t('pl94nzv', 'Açık armağanlar')}</h3><div class="gml">${ar.map(q => `<div><span><b>${q.u ? esc(q.n || _t('3uibumw', 'Oyuncu')) : _t('wo7okr4', 'Herkese')}: ${esc(gmListe(q.L))}</b><small>${_t('b3vnyro', 'Bitiş {0}', gmSaat(q.b))}</small></span><button class="btn sec" data-a="gmsil" data-v="ar:${q.i}">${_t('oxulavy', 'Kaldır')}</button></div>`).join('')}${kd.map(q => `<div><span><b>${esc(Gm.kodAd(q.i))}: ${esc(gmListe(q.L))}</b><small>${_t('b3vnyro', 'Bitiş {0}', gmSaat(q.b))}</small></span><button class="btn sec" data-a="gmsil" data-v="kd:${q.i}">${_t('jm0pyv8', 'Kapat')}</button></div>`).join('')}</div>` : ''}`;
    }
    if (t === 'kisi') {
      const P = [...Net.peers.values()], cz = D.cz.filter(q => q.b > n), se = F.p;
      return `${bag}<h3>${_t('8yp0qm8', 'Bulunduğun dünya')}</h3><div class="sug" role="group">${['D1', 'D2', 'D3'].map(x => `<button data-a="gmdn" data-v="${x}" aria-pressed="${Ortak.kod === x}">${_t('iapnxiz', 'Dünya {0}', x[1])}</button>`).join('')}${Ortak.ozel ? `<button aria-pressed="true">${esc(Ortak.kod)}</button>` : ''}</div><p class="note">${_t('pu8k5b7', 'Yalnız seçili dünyada olanları görürsün. Özel dünyaya Dostlar sayfasından kodla girersin.')}</p>
<h3>${_t('suiu8ga', 'Şu an {0} oyuncu', P.length)}</h3>${P.length ? `<div class="gmp">${P.map(q => { const o = G.others.get(q.id), u = String(q.id).slice(0, 9), a = o?.name || _t('3uibumw', 'Oyuncu'), on = se === u; return `<div class="${on ? 'on' : ''}"><button class="u" data-a="gmp" data-v="${esc(u)}" aria-expanded="${on}"><b>${esc(a)}${q.gmO ? ' · GM' : ''}</b><small>${o ? _t('kxmqciu', '{0}. seviye {1} · SG {2}', o.sv, CLS[o.p.c].ad, Sg.kisa(o.p.sg || 0)) : ''}</small></button>${on ? `<div class="row"><button class="btn sec" data-a="gmyan" data-v="${esc(q.id)}">${_t('yhpm729', 'Yanına git')}</button><button class="btn sec" data-a="gmarm" data-v="${esc(u + ':' + a)}">${_t('rlxtjbx', 'Armağan ver')}</button></div><div class="nform"><input class="gmm" data-g="pm" maxlength="120" placeholder="${_t('qp5zmdq', 'Yalnız ona mesaj')}" aria-label="${_t('3ch34zk', '{0} için mesaj', esc(a))}" value="${esc(F.pm || '')}"><button class="btn sec" data-a="gmpm" data-v="${esc(u + ':' + a)}">${_t('so7fxh3', 'Gönder')}</button></div><small class="note">${_t('wg4jid8', 'Ceza süresi')}</small>${gmCip('cs', GMC, F.cs || 60)}<div class="row"><button class="btn sec" data-a="gmcz" data-v="${esc('sus:' + u + ':' + a)}">${_t('3jm511l', 'Sustur')}</button><button class="btn red" data-a="gmcz" data-v="${esc('at:' + u + ':' + a)}">${F.at === u ? _t('oq7tz8d', 'Emin misin? Çıkar') : _t('a5iccj0', 'Dünyadan çıkar')}</button></div>` : ''}</div>`; }).join('')}</div>` : `<p class="note">${_t('2q65qss', 'Bu dünyada senden başka kimse yok.')}</p>`}
${cz.length ? `<h3>${_t('841ovb7', 'Süren cezalar')}</h3><div class="gml">${cz.map(q => `<div><span><b>${esc(q.n)}</b><small>${_t('qs1tovc', '{0} · Bitiş {1}', q.s === 'at' ? _t('96ch6c8', 'Dünyadan çıkarıldı') : _t('tepm7xh', 'Susturuldu'), gmSaat(q.b))}</small></span><button class="btn sec" data-a="gmsil" data-v="cz:${q.i}">${_t('oxulavy', 'Kaldır')}</button></div>`).join('')}</div>` : ''}`;
    }
    const gec = `<div class="gmd bas"><i>${ic('man')}</i><span><b>${Gm.mod ? _t('bs0vygc', 'GM kahramanındasın') : _t('c8hk9cr', 'Kendi kahramanındasın')}</b><small>${Gm.mod ? _t('3rn9alo', 'Başının üstünde GM levhası parlar. Sıralamaya girmez, asıl kaydına dokunmaz.') : _t('yjoding', 'GM kahramanı ayrı kaydedilir, buradaki kahramanın olduğu gibi durur.')}</small></span><button class="btn ${Gm.mod ? 'sec' : 'gold'}" data-a="gmgec">${Gm.mod ? _t('h0wmllb', 'Kendi kahramanına dön') : _t('qbmdn4h', 'GM kahramanına geç')}</button></div>`, cik = `<h3>${_t('2kle23s', 'Çıkış')}</h3><p class="note">${_t('470wcy0', 'Bu cihaz kodu unutur. Panele dönmek için kodu yeniden yazarsın.')}</p><div class="row"><button class="btn sec" data-a="gmcik">${F.ck ? _t('q4yxgb2', 'Emin misin? Çık') : _t('6lszvn1', 'Yönetimden çık')}</button></div>`;
    const un = `<div class="gmd bas"><i>${ic('unvan')}</i><span><b>${Unvan.yaz(GMU)}</b><small>${_t('q1s1ici', '{0}{1} Takılıyken sıralamaya ve güç rekoruna yazılmazsın.', Unvan.gmTak() ? `${_t('ucua5db', 'Takılı.')} ` : '', Guc.kisa(GMU.o, 4))}</small></span><button class="btn ${Unvan.gmTak() ? 'sec' : 'gold'}" data-a="gmun">${Unvan.gmTak() ? _t('2w3d52x', 'Çıkar') : _t('eeg8meq', 'Unvanı tak')}</button></div>`;
    if (!Gm.mod) return `${gec + un}<p>${_t('9136ec4', 'Seviye atlama, eşya alma, ışınlanma, boss çağırma ve ölümsüzlük yalnız GM kahramanında açılır. Böylece kendi kahramanın ve sıralama bozulmaz.')}</p>${cik}`;
    const B = (a, v, t, on) => `<button data-a="gmt" data-v="${a}:${v}" ${on === undefined ? '' : `aria-pressed="${!!on}"`}>${t}</button>`, sg = L => `<div class="sug">${L.join('')}</div>`, f = World.force;
    return `${gec + un}<!--guc--><h3>${_t('pb65ncr', 'Güç')}</h3>${sg([B('olmez', '', _t('kq07fqd', 'Ölümsüz'), Gm.olmez), B('guc', '', _t('on4t4ma', '40 kat vuruş'), Gm.guc), B('can', '', _t('9gjeem6', 'Canı doldur'))])}<h3>${_t('538yioi', 'Seviye')}</h3>${sg([1, 50, 100, 200, 350, 500, 750, 1000].map(l => B('lv', l, l, G.S.sv === l)))}
<h3>${_t('pzxbxln', 'Oyun takvimi')}</h3>${sg([1, 2, 3, 5, 7, 10, 14, 21, 30].map(n => B('tkv', n, _t('61njaky', '{0}. gün', n), G.S.tk?.n === n)))}<p class="note">${_t('b8j8k9w', 'Kahramanı o güne getirir. Açılan özellikleri sırayla böyle denersin.')}</p>
<h3>${_t('pz4g7td', 'Eşya')}</h3>${sg([...RAR.map((r, i) => B('esya', i, _t('0kmyixs', '{0} kuşam', r.ad))), B('tkm', 'z', _t('ces7yay', '{0} takımı', Gan.T_().z.ad)), B('tkm', 'b', _t('ces7yay', '{0} takımı', Gan.T_().b.ad)), B('kese', '', _t('85e2zyj', 'Keseyi doldur')), B('dolap', '', _t('brjs9l5', 'Bütün görünüşleri aç'))])}
<h3>${_t('97z3pj9', 'Işınlan')}</h3>${sg([...BIO.map((b, i) => B('git', 'b' + i, b.ad)), ...Object.keys(NPC).filter(k => !NPC[k].season || Sen.acik()).map(k => B('git', 'n' + k, NPC[k].ad))])}<h3>${_t('gdsbeoc', 'Boss çağır')}</h3>${sg(ARENAS.filter(a => !a.dy).map(a => B('boss', a.k, BOSS[a.k].ad)))}<p class="note">${_t('8hx947w', 'Seni bossun yerine götürür. Yalnız sen görürsün.')}</p><h3>${_t('0hrkw1q', 'Diyar bossu çağır')}</h3>${sg(DYRB.map((b, i) => B('dyr', i, b.ad)))}
<h3>${_t('cr73uws', 'Nevruz şenliği')}</h3>${sg([[0, _t('xmknhap', 'Kapalı')], [1, _t('taj2tqd', '1. gün')], [4, _t('0n7v4gg', '4. gün')], [7, _t('ikng7tn', '7. gün')], [11, _t('az8fgq0', 'Son gün')]].map(([v, t]) => B('nvz', v, t, (Gm.nvz || 0) === v)))}<p class="note">${_t('adk5hqh', 'Mart gelmeden denemek için. Yalnız GM kahramanında görünür.')}</p><h3>${_t('pzvpcz2', 'Gün')}</h3>${sg([['', _t('ymo22w8', 'Kendi saati')], [.06, _t('iy8rcei', 'Sabah')], [.36, _t('rhacd57', 'Öğle')], [.66, _t('fziuomi', 'Akşam')], [.86, _t('7g0nl87', 'Gece')]].map(([v, t]) => B('gun', v, t, v === '' ? f === undefined : f === v)))}<h3>${_t('ueicnzh', 'Hava')}</h3>${sg([['', _t('01vev2x', 'Kendi hâli')], ['acik', _t('fn6r5l3', 'Açık')], ...Object.keys(HAVT).map(k => [k, HAVT[k].ad])].map(([v, t]) => B('hava', v, t, (Hava.zor || '') === v)))}${cik}`;
  },
  after(U_, b) {
    for (const e of $$('[data-g]', b)) { e.oninput = () => { Gm.f[e.dataset.g] = e.value; }; }
    const f = $('.gmform', b); if (f) f.onsubmit = async e => { e.preventDefault(); const v = $('input', f).value; if (!v.trim() || Gm.f.ara) return; Gm.f.ara = 1; Gm.f.hata = ''; UI.redraw(1); await wait(30); Gm.f.hata = await Gm.gir(v); Gm.f.ara = 0; if (!Gm.f.hata) { UI.toast(_t('2gs59kd', 'Hoş geldin, yönetici'), 'good'); Snd.fx('rare'); } if (UI.cur === 'gm') UI.open('gm'); };
  }
};
Gm.kodAd = function (i) { try { return JSON.parse(this.ls('gmk') || '{}')[i] || _t('tgi2p1v', 'Kod'); } catch (e) { return _t('tgi2p1v', 'Kod'); } };
const gmSepet = () => [...GMK.filter(q => Gm.f.L?.[q[0]]).map(q => [q[0], Gm.f.L[q[0]]]), ...(Gm.f.S || [])], gmBol = v => { const i = v.indexOf(':'); return [v.slice(0, i), v.slice(i + 1)]; };
Object.assign(ACT, {
  gma() { UI.open('gm'); }, gmun() { const v = Unvan.gmTak(); Unvan.tak(v ? '' : 'gm'); if (!v) { Unvan.haber(GMU); } UI.redraw(1); }, gmal(i) { Gm.al(i); UI.redraw(1); }, gmf(v) { const [k, x] = gmBol(v); Gm.f[k] = Number.isFinite(+x) ? +x : x; UI.redraw(1); }, gmo(k) { const o = Gm.f.o ||= { xp: 1 }; o[k] = o[k] ? 0 : 1; UI.redraw(1); },
  async gmdu() { const m = str(Gm.f.m, 160).trim(); if (m.length < 2) { UI.toast(_t('zvs91gt', 'Önce duyuruyu yaz')); return; } if (await Gm.yaz(D => { D.du.push({ i: gmId(), m, b: Date.now() + (Gm.f.ds || 180) * 6e4 }); if (D.du.length > 12) D.du.shift(); }, _t('cfi1t69', 'Duyuru gönderildi'))) Gm.f.m = ''; UI.redraw(1); },
  async gmor() { const o = Gm.f.o || { xp: 1 }, k = Gm.f.ok || 2; if (!GMO.some(([q]) => o[q])) { UI.toast(_t('ox2kci2', 'Neyin artacağını seç')); return; } await Gm.yaz(D => { D.or = { i: gmId(), b: Date.now() + (Gm.f.os || 60) * 6e4 }; for (const [q] of GMO) if (o[q]) D.or[q] = k; }, _t('9eyxcny', 'Artış başladı')); UI.redraw(1); },
  async gmet() { const k = Gm.f.ek || 'yaris', t = Math.floor(Date.now() / 1000); await Gm.yaz(D => { D.et = { k, t, e: 4e6 + Math.floor(t / 10) % 1e6 }; }, _t('2rqyb3d', '{0} başladı', ETUR[k].ad)); UI.redraw(1); },
  async gmsil(v) { const [k, i] = v.includes(':') ? gmBol(v) : [v]; await Gm.yaz(D => { if (i) for (const z of [k, k + '2']) { if (D[z]) D[z] = D[z].filter(q => q.i !== i); } else delete D[k]; }, k === 'cz' ? _t('m7fgan6', 'Ceza kalktı') : _t('rc6bpj3', 'Bitirildi')); UI.redraw(1); },
  gmk(v) { const [k, y] = gmBol(v), q = GMK.find(x => x[0] === k), L = Gm.f.L ||= {}, c = L[k] || 0, ad = c >= q[2] * 10 ? q[2] * 10 : c >= q[2] * 5 ? q[2] * 5 : q[2]; L[k] = clamp(c + (+y > 0 ? ad : -(c > q[2] * 10 ? q[2] * 10 : c > q[2] * 5 ? q[2] * 5 : q[2])), 0, q[3]); UI.redraw(1); }, gmsus(i) { Gm.f.S.splice(+i, 1); UI.redraw(UI.cur !== 'gmver'); }, gmsif(k) { delete Gm.f.L[k]; UI.redraw(1); },
  gmu(v) { Gm.f.u = v ? gmBol(v) : null; UI.redraw(1); }, gmarm(v) { Gm.f.u = gmBol(v); UI.open('gm', 'arm'); },
  async gmar() { const L = gmSepet(); if (!L.length) return; const u = Gm.f.u, m = str(Gm.f.am, 60).trim(); if (await Gm.yaz(D => { (L.some(([t]) => HYT.has(t)) ? D.ar2 : D.ar).push({ i: gmId(), L, m, b: Date.now() + (Gm.f.ag || 7) * 864e5, ...(u ? { u: u[0], n: u[1] } : {}) }); }, u ? _t('53wbyx4', '{0} için armağan yola çıktı', u[1]) : _t('81wx5sn', 'Armağan herkese gönderildi'))) { Gm.f.L = {}; Gm.f.S = []; Gm.f.am = ''; } UI.redraw(1); },
  async gmkd() { const L = gmSepet(), k = gmTr(Gm.f.kd || ''); if (!L.length) return; if (k.length < 4) { UI.toast(_t('q07zhhx', 'Kod en az 4 harf olsun')); return; } const i = gmId(), h = await Gm.ozet(k); if (await Gm.yaz(D => { for (const z of ['kd', 'kd2']) D[z] = D[z].filter(q => q.h !== h); (L.some(([t]) => HYT.has(t)) ? D.kd2 : D.kd).push({ i, h, L, b: Date.now() + (Gm.f.ag || 7) * 864e5 }); }, _t('tiowc5y', '{0} kodu açıldı', k))) { try { Gm.ls('gmk', JSON.stringify({ ...JSON.parse(Gm.ls('gmk') || '{}'), [i]: k })); } catch (e) { } Gm.f.L = {}; Gm.f.S = []; Gm.f.kd = ''; } UI.redraw(1); },
  async gmdn(k) { await ACT.dunya?.(k); if (UI.cur === 'gm') UI.redraw(1); }, gmp(u) { Gm.f.p = Gm.f.p === u ? '' : u; Gm.f.at = ''; UI.redraw(1); }, gmyan(id) { const o = G.others.get(id); if (!o) { UI.toast(_t('l3yyklg', 'Bu oyuncu az önce ayrıldı')); return; } UI.close(); UI.tp(o.pos.x + 1.8, o.pos.z + 1.8); },
  async gmpm(v) { const [u, n] = gmBol(v), m = str(Gm.f.pm, 120).trim(); if (m.length < 2) { UI.toast(_t('9qmcod2', 'Önce mesajı yaz')); return; } if (await Gm.yaz(D => { D.du.push({ i: gmId(), u, n, m, b: Date.now() + 864e5 }); }, _t('z5vhafs', '{0} için mesaj gönderildi', n))) Gm.f.pm = ''; UI.redraw(1); },
  async gmcz(v) { const [s, r] = gmBol(v), [u, n] = gmBol(r); if (s === 'at' && Gm.f.at !== u) { Gm.f.at = u; UI.redraw(1); return; } Gm.f.at = ''; await Gm.yaz(D => { D.cz = D.cz.filter(q => q.u !== u || q.s !== s); D.cz.push({ i: gmId(), u, n, s, b: Date.now() + (Gm.f.cs || 60) * 6e4 }); }, n + (s === 'at' ? ` ${_t('klg5m0o', 'dünyadan çıkarıldı')}` : _y(` ${_t('dafinlx', 'susturuldu')}`))); UI.redraw(1); },
  gmgec() { Gm.gec(!Gm.mod); }, async gmcik() { if (!Gm.f.ck) { Gm.f.ck = 1; UI.redraw(1); return; } Gm.f = {}; await Gm.cik(); if (!Gm.mod) UI.open('ayar'); },
  gmt(v) {
    if (!Gm.mod || !Gm.key) return; const [a, x] = gmBol(v), S = G.S, p = G.pl;
    if (a === 'olmez' || a === 'guc') Gm[a] = Gm[a] ? 0 : 1; else if (a === 'can') { p.hp = p.max; p.mp = p.mpm; S.pot = 99; UI.toast(_t('fni37zr', 'Canın ve iksirlerin doldu'), 'good'); }
    else if (a === 'lv') { S.sv = clamp(+x | 0, 1, SVEN); S.lvl = icS(S.sv); S.xp = 0; G.recalc(1); UI.toast(_t('xpyxv1z', '{0}. seviyedesin', x), 'good'); } else if (a === 'tkv') { S.tk = { n: clamp(+x | 0, 1, 99), g: gunK(), b: 0 }; UI.toast(_t('yqhs17f', '{0}. gündesin', x), 'good'); } else if (a === 'esya') { for (const k in SLOT) { const it = G.item(k, S.lvl, +x); S.items.push(it); G.equip(it, 1); } S.items = S.items.slice(-20); UI.toast(_t('0j33si4', '{0} kuşam üstünde', RAR[+x].ad), 'good'); }
    else if (a === 'tkm') { const b = UI.banner; UI.banner = () => { }; for (const k in SLOT) { const it = { id: S.id++, s: k, n: Gan.parcaAd(x, k), ra: 4, lv: S.lvl, up: 0, kb: 1.08, tk: x }; S.items.push(it); G.equip(it, 1); } UI.banner = b; S.items = S.items.slice(-20); UI.toast(_t('thy7wsm', '{0} takımı üstünde', Gan.T_()[x].ad), 'good'); }
    else if (a === 'kese') { S.au += 1e6; S.dust += 500; Dukkan.d.av += 5000; Dukkan.d.mus += 20; S.yum = (S.yum || 0) + 3; S.tm = (S.tm | 0) + 500; UI.toast(_t('v0xapir', 'Kesen doldu'), 'good'); } else if (a === 'dolap') { for (const t in SUS) for (const q of SUS[t]) { if (t === 'pet') continue; Dukkan.d.sah[t + ':' + q.k] = 1; if (t === 'binek' && !S.mts.includes(q.i)) S.mts.push(q.i); } UI.toast(_t('acr3awk', 'Bütün görünüşler açıldı'), 'good'); }
    else if (a === 'git') { const q = x[0] === 'n' ? NPC[x.slice(1)] : BIO[+x.slice(1)]; UI.close(); x[0] === 'n' ? UI.tp(q.x + 1.6, q.z + 1.6) : +x.slice(1) ? UI.tp(q.x * 190, q.z * 190) : UI.tp(4, 52); return; }
    else if (a === 'dyr') { delete Dyr.d.o[x]; const y = Dyr.yer(+x), r = Math.hypot(y.x, y.z), k = (r - y.r - 5) / r; UI.close(); UI.tp(y.x * k, y.z * k); return; }
    else if (a === 'boss') { const A = ARENAS.find(q => q.k === x); UI.close(); UI.tp(A.x + A.r * .55, A.z, { son: () => { if (!G.pl.alive || dist2(G.pl.pos.x, G.pl.pos.z, A.x, A.z) > 60) return; if (G.boss) { G.boss.alive = false; G.boss.b.dispose(); } G.boss = new Boss(x, 0, 1); UI.banner(BOSS[x].ad, BOSS[x].un, 'boss'); Snd.fx('roar'); } }); return; }
    else if (a === 'gun') World.force = x === '' ? undefined : +x; else if (a === 'hava') { Hava.zor = x || null; Hava.at = 1; }
    G.recalc(); G.save(1); UI.redraw(1);
  }
});
Gm.hazir = Gm.basla().catch(e => console.warn(e));
