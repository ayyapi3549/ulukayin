'use strict';
/* ==================== ARKADAŞLAR ==================== */
/* Her kahramanın bir anahtar çifti vardır; 8 harflik arkadaş kodu açık anahtarın özetidir, başkası taklit edemez.
   İstekler kodun posta kutusuna bırakılır (sunucuda durur, arkadaş oyunu açınca görür). Kabul edilince iki kişinin
   ortak anahtarıyla şifreli bir kanal açılır: oyunda mı, hangi dünyada, yazdıkları ve çağrıları buradan gelir.
   Ortak dünyası olmayan yerde (claude.ai sayfası) yalnız yandaki oyuncu eklenir. */
const ARKH = 'ABCDEFGHJKMNPRSTUVYZ23456789', ARKN = 40, ARKI = 30, ARKG = 14 * 864e5, ARKC = 1e5, ARKM = 8, ARKY = 160, ARKR = new RegExp('^[' + ARKH + ']{8}$');
const ARKHZ = ['Geliyorum', 'Boss’a gidelim mi?', 'Zindana girelim mi?', 'Teşekkür ederim'];
const ark64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), arkB = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const Ark = {
  t: 0, C: new Map(), O: new Map(), G: new Map(), gy: new Map(), yk: new Map(), gz: {}, cg: {}, ye: [],
  get o() { return typeof Ortak === 'object' && Ortak.bag ? Ortak : null; },
  /** ağdan ya da kayıttan gelen kişi bilgisi temizlenir */
  kisi(q) { const p = q.p && typeof q.p === 'object' && JSON.stringify(q.p).length < 700 ? q.p : {}; return { n: str(q.n, 16).trim() || 'Yolcu', c: typeof q.c === 'string' && Object.hasOwn(CLS, q.c) ? q.c : 'alp', sv: num(q.sv, 1, SVEN, 1) | 0, iz: /^[a-z0-9]{6,16}$/.test(q.iz) ? q.iz : '', p }; },
  pbOk: v => typeof v === 'string' && /^[\w-]{87}$/.test(v),
  get d() {
    const S = G.S; let d = S.ark; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const n = Date.now(), obj = v => v && typeof v === 'object' ? v : {}, top = (v, k, f) => { const o = {}; let i = 0; for (const x of Object.keys(obj(v))) if (k.test(x) && i < 60) { const q = f(v[x]); if (q) { o[x] = q; i++; } } return o; };
    const r = {
      j: d.j && [d.j.d, d.j.x, d.j.y].every(v => typeof v === 'string' && /^[\w-]{40,50}$/.test(v)) ? { d: d.j.d, x: d.j.x, y: d.j.y } : null, k: ARKR.test(d.k) ? d.k : '',
      L: top(d.L, ARKR, q => q && this.pbOk(q.pb) ? { ...this.kisi(q), pb: q.pb, t: num(q.t, 0, 1e14, n), rz: num(q.rz, 0, 1e15, 0), z: num(q.z, 0, 1e15, 0), gz: num(q.gz, 0, 1e15, 0), son: num(q.son, 0, 1e14, 0), al: num(q.al, 0, 1e15, 0), ok: num(q.ok, 0, 99, 0) | 0, ms: (Array.isArray(q.ms) ? q.ms : []).filter(m => Array.isArray(m) && m[0] > 0).slice(-ARKM).map(m => [+m[0], str(m[1], ARKY)]) } : null),
      gi: top(d.gi, ARKR, q => q && q.t > n - ARKG ? { t: +q.t, n: q.n ? str(q.n, 16) : '' } : null), ge: top(d.ge, ARKR, q => q && this.pbOk(q.pb) && q.t > n - ARKG * 2 ? { ...this.kisi(q), pb: q.pb, z: num(q.z, 0, 1e15, 0), t: +q.t } : null),
      gy: top(d.gy, /^[a-z0-9]{6,16}$/, q => q > n - ARKG ? +q : 0), rd: top(d.rd, ARKR, q => q > n - ARKG ? +q : 0), en: top(d.en, ARKR, q => q ? str(q, 16) : ''), yr: d.yr === 0 ? 0 : 1, ist: d.ist === 0 ? 0 : 1
    };
    Object.defineProperty(r, '_ok', { value: 1 }); S.ark = r; return r;
  },
  say() { return Object.keys(this.d.L).length; }, bekleyen() { return Object.keys(this.d.ge).length; }, yeni() { let n = 0; for (const k in this.d.L) n += this.d.L[k].ok; return n; },
  yaz4: k => k.slice(0, 4) + '-' + k.slice(4),
  /** yapıştırılan yazıdan kodu bul: çıplak kod, tireli kod, bağlantı ya da bütün çağrı iletisi */
  bulKod(t) {
    t = String(t || '').toLocaleUpperCase('tr').replace(/İ/g, 'I'); const s = t.replace(/[\s-]/g, ''); if (ARKR.test(s)) return s; const m = t.match(/ARK=([A-Z0-9-]{8,9})/) || t.match(new RegExp('(?:^|[^A-Z0-9])([' + ARKH + ']{4}-[' + ARKH + ']{4})(?![A-Z0-9])')); const k = m ? m[1].replace('-', '') : ''; return ARKR.test(k) ? k : '';
  },
  async kodu(pb) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', arkB(pb))); return [...h.subarray(0, 8)].map(x => ARKH[x % 28]).join(''); },
  ben() { const p = G.prof || {}, L = {}; for (const k of ['b', 'd', 'k', 'h', 't', 'co', 'hl', 'w']) if (p[k] !== undefined) L[k] = p[k]; return { n: G.S.name, c: G.S.cls, sv: G.S.sv, iz: Dost.iz(), p: L }; },

  /* ---------- açılış ---------- */
  async kur() {
    if (!window.crypto?.subtle) return; const S = G.S, d = this.d, E = { name: 'ECDH', namedCurve: 'P-256' }, C = crypto.subtle;
    try {
      if (!d.j) { const j = await C.exportKey('jwk', (await C.generateKey(E, true, ['deriveBits'])).privateKey); d.j = { d: j.d, x: j.x, y: j.y }; }
      this.sk = await C.importKey('jwk', { kty: 'EC', crv: 'P-256', ...d.j, ext: true }, E, false, ['deriveBits']); const b = new Uint8Array(65); b[0] = 4; b.set(arkB(d.j.x), 1); b.set(arkB(d.j.y), 33); this.pb = ark64(b); const k = await this.kodu(this.pb), y = d.k !== k; d.k = k; if (y) G.save(1);
    } catch (e) { console.warn('arkadaş anahtarı', e); this.sk = null; return; }
    if (G.S !== S) return; this.hzr = 1; try { this.ls = JSON.parse(localStorage.getItem('ulukayin.yazi.' + d.k) || '{}'); } catch (e) { this.ls = {}; } if (!this.ls || typeof this.ls !== 'object') this.ls = {};
    if (this.o) { const O = this.o; this.A = await O.kur('POSTA' + d.k); O.dinle(this.A.konu, (...a) => this.posta(...a), '/i/+'); for (const k in d.L) this.bagla(k); for (const k in d.gi) this.kartIzle(k); O.acK = () => this.acildi(); O.uyuK = () => { for (const k in this.d.L) this.yolla(k, 0); }; if (O.maske) this.acildi(); this.baglanti(); }
    this.tazele();
  },
  /** ?ark=KOD ile gelindiyse sor */
  baglanti() { let k = ''; try { k = localStorage.getItem('ulukayin.ark') || ''; } catch (e) { } if (!ARKR.test(k)) return; const bit = () => { try { localStorage.removeItem('ulukayin.ark'); } catch (e) { } }; if (k === this.d.k || this.d.L[k]) { bit(); return; } setTimeout(() => Cagri.ac({ k: 'ark' + k, ad: 'Arkadaşlık bağlantısıyla geldin', s: this.yaz4(k) + ' kodlu oyuncuya arkadaşlık isteği yollansın mı?', ev: 'İstek yolla', evet: () => { bit(); this.iste(k); }, hayir: bit, t: 40 }), 2500); },
  acildi() { clearTimeout(this.acz); this.acz = setTimeout(async () => { const O = this.o, d = this.d; if (!O || !this.hzr) return; O.birakYaz(this.A, this.A.konu + '/k', { ...this.ben(), pb: this.pb, z: Date.now() }); let i = 0; for (const k in d.L) setTimeout(() => this.yolla(k), 60 * i++); for (const k in d.gi) this.istekYolla(k); this.ist_ = performance.now(); }, 700); },
  /** iki kişinin ortak kanalı */
  cift(k) {
    let p = this.C.get(k); if (p) return p; p = (async () => { const C = crypto.subtle, q = this.d.L[k], y = await C.importKey('raw', arkB(q.pb), { name: 'ECDH', namedCurve: 'P-256' }, false, []), s = new Uint8Array(await C.deriveBits({ name: 'ECDH', public: y }, this.sk, 256)), oz = async e => { const t = new TextEncoder().encode(e), b = new Uint8Array(t.length + 32); b.set(s); b.set(t, 32); return new Uint8Array(await C.digest('SHA-256', b)); }, a = await oz('arkadaş konusu'), h = 'ulk3/a' + [...a.subarray(0, 10)].map(x => x.toString(16).padStart(2, '0')).join(''), ilk = this.d.k < k; return { key: await C.importKey('raw', (await oz('arkadaş anahtarı')).slice(0, 16), 'AES-GCM', false, ['encrypt', 'decrypt']), ben: h + (ilk ? '/0' : '/1'), on: h + (ilk ? '/1' : '/0') }; })();
    this.C.set(k, p); p.catch(() => this.C.delete(k)); return p;
  },
  async bagla(k) { try { const A = await this.cift(k); if (this.d.L[k]) this.o?.dinle(A.on, (b, t, v, e) => this.hal(k, A, v, e)); } catch (e) { console.warn('arkadaş kanalı', e); } },

  /* ---------- istek ---------- */
  engelMi(k) { const d = this.d; return k === d.k ? 'Bu senin kendi kodun' : d.L[k] ? d.L[k].n + ' zaten arkadaşın' : this.say() >= ARKN ? 'Arkadaş listen dolu (' + ARKN + ')' : ''; },
  async iste(k) {
    const d = this.d, e = this.engelMi(k); if (e) { UI.toast(e, 'warn'); return false; } if (!this.o || !this.hzr) { UI.toast('Şu an çevrimdışısın', 'warn'); return false; } delete d.en[k]; delete d.rd[k]; if (d.ge[k]) { this.kabul(k); return true; }
    if (!d.gi[k] && Object.keys(d.gi).length >= ARKI) { UI.toast('Çok sayıda bekleyen isteğin var, önce birkaçını geri al', 'warn'); return false; } d.gi[k] = { t: Date.now(), n: d.gi[k]?.n || '' }; G.save(1); this.kartIzle(k); this.istekYolla(k); UI.toast(this.o.maske ? 'İstek yollandı' : 'İstek hazır, bağlanınca yollanacak', 'good'); Snd.fx('quest'); this.tazele(); return true;
  },
  async kutu(k) { return this.G.get(k) || (this.G.set(k, this.o.kur('POSTA' + k)), this.G.get(k)); },
  async at(k, t) { if (!this.o?.maske) return; const A = await this.kutu(k); await this.o.birakYaz(A, A.konu + '/i/' + this.d.k.toLowerCase(), { t, k: this.d.k, pb: this.pb, ...this.ben(), z: Date.now() }); },
  istekYolla(k) { return this.at(k, 'i'); },
  /** kodun sahibinin kartı: isteğin kime gittiği görünsün */
  async kartIzle(k) { if (!this.o) return; const A = await this.kutu(k); this.o.dinle(A.konu + '/k', async (b, t, v) => { const g = this.d.gi[k]; if (!g) return; try { const m = await this.o.coz(A, v); if (!this.pbOk(m.pb) || await this.kodu(m.pb) !== k) return; const n = this.kisi(m).n; if (g.n !== n) { const y = !g.n; g.n = n; if (y && UI.cur === 'dost') UI.toast('İsteğin ' + n + ' adlı oyuncuya gitti', 'good'); this.tazele(); } } catch (e) { /* bozuk kart */ } }); },
  async geri(k) { const d = this.d; delete d.gi[k]; if (this.o) { const A = await this.kutu(k); this.o.birak(A.konu + '/k'); this.o.birakYaz(A, A.konu + '/i/' + d.k.toLowerCase()); } G.save(1); this.tazele(); },
  async posta(b, konu, v) {
    const O = this.o, d = this.d, g = konu.slice(this.A.konu.length + 3); if (!/^[a-z0-9]{8}$/.test(g) || v.length > 4000) return; let m; try { m = await O.coz(this.A, v); } catch (e) { return; } O.birakYaz(null, konu, undefined, b); if (!m || typeof m !== 'object') return;
    const k = m.k; if (!ARKR.test(k) || k.toLowerCase() !== g || k === d.k || !this.pbOk(m.pb) || await this.kodu(m.pb) !== k || d.en[k]) return; const K = this.kisi(m), z = num(m.z, 0, 1e15, 0);
    if (m.t === 'k') { if (!d.L[k] && (d.gi[k] || d.gy[K.iz])) this.ekle(k, m); return; } if (m.t !== 'i') return;
    if (d.L[k]) { d.L[k].rz = Math.max(d.L[k].rz, z); if (performance.now() - (this.gz['k' + k] || -1e9) > 5000) { this.gz['k' + k] = performance.now(); this.at(k, 'k'); } return; } if (d.gi[k] || d.gy[K.iz]) { if (this.ekle(k, m)) this.at(k, 'k'); return; }
    this.gelen(k, { ...K, pb: m.pb, z });
  },
  /** yeni gelen istek listeye yazılır, bir kez haber verilir */
  gelen(k, q, id) {
    const d = this.d; if (!d.ist || d.rd[k]) return; const y = !d.ge[k]; if (y && this.bekleyen() >= ARKI) delete d.ge[Object.keys(d.ge).sort((a, b) => d.ge[a].t - d.ge[b].t)[0]]; d.ge[k] = { ...q, t: d.ge[k]?.t || Date.now() }; if (id) this.yk.set(k, id); if (!y) return; G.save(1); this.tazele();
    if (performance.now() - (this.hb || -1e9) < 6000) return; this.hb = performance.now(); Cagri.ac({ k: 'ark' + k, ad: q.n + ' arkadaş olmak istiyor', s: q.sv + '. seviye ' + CLS[q.c].ad, ev: 'Kabul et', evet: () => this.kabul(k), hayir: () => UI.toast('İstek Dostlar sayfasında bekliyor'), t: 25 });
  },
  kabul(k) { const q = this.d.ge[k]; if (!q) return; if (this.ekle(k, q)) { this.at(k, 'k'); const id = this.yk.get(k); if (id && G.others.has(id)) Net.ev('Ak', id, this.d.k, this.pb, Date.now()); } },
  red(k) { const d = this.d; Cagri.kapat('ark' + k); if (!d.ge[k]) return; delete d.ge[k]; d.rd[k] = Date.now(); G.save(1); this.tazele(); },
  ekle(k, m) {
    const d = this.d; if (d.L[k]) return true; if (this.say() >= ARKN) { UI.toast('Arkadaş listen dolu (' + ARKN + ')', 'warn'); return false; } const K = this.kisi(m), n = Date.now(); d.L[k] = { ...K, pb: m.pb, t: n, rz: num(m.z, 0, 1e15, 0), z: 0, gz: 0, son: n, al: 0, ok: 0, ms: [] }; if (d.gi[k] && this.o) this.kutu(k).then(A => this.o.birak(A.konu + '/k')); Cagri.kapat('ark' + k); delete d.gi[k]; delete d.ge[k]; delete d.rd[k]; delete d.en[k]; if (K.iz) delete d.gy[K.iz]; this.C.delete(k);
    if (this.o) this.bagla(k).then(() => this.yolla(k)); UI.banner(K.n + ' artık arkadaşın', 'Dostlar sayfasından yaz, çağır ya da yanına git'); Snd.fx('win'); if (!d.ilk && !G.S.arkil) { G.S.arkil = 1; G.S.dust += 5; UI.toast('İlk arkadaşın: +5 düş tozu', 'dust'); } G.save(1); this.tazele(); return true;
  },
  async sil(k, eng) { const d = this.d, q = d.L[k]; if (!q) return; if (eng) d.en[k] = q.n; delete d.L[k]; this.O.delete(k); delete this.ls?.[k]; this.lsYaz(); G.save(1); this.tazele(); UI.toast(q.n + (eng ? ' engellendi' : ' listenden çıktı')); if (!this.o) return; const p = this.C.get(k); this.C.delete(k); try { const A = await p; this.o.birak(A.on); this.o.birakYaz(A, A.ben, { z: Math.max(Date.now(), q.gz + 1), sil: 1 }); } catch (e) { /* kanal hiç açılmamış */ } },

  /* ---------- hal: oyunda mı, nerede, ne yazdı ---------- */
  async yolla(k, on = 1) {
    const q = this.d.L[k], O = this.o; if (!q || !O?.maske || !this.hzr || O.yasak) return; this.gz[k] = performance.now(); let A; try { A = await this.cift(k); } catch (e) { return; } if (!this.d.L[k]) return; q.gz = Math.max(Date.now(), q.gz + 1); const c = this.cg[k];
    return O.birakYaz(A, A.ben, { z: q.gz, on, ...this.ben(), u: O.uid.slice(0, 9), al: q.al, ...(q.ms.length ? { ms: q.ms } : {}), ...(O.ozel ? { oz: 1 } : this.d.yr ? { d: O.kod } : {}), ...(c && Date.now() - c[0] < 6e4 ? { cg: c } : {}) });
  },
  yakinda(k, ms = 250) { clearTimeout(this.gz['t' + k]); this.gz['t' + k] = setTimeout(() => this.yolla(k), ms); },
  async hal(k, A, v, eski) {
    let m; try { m = await this.o.coz(A, v); } catch (e) { return; } const q = this.d.L[k]; if (!q || !m || typeof m !== 'object') return; const z = num(m.z, 0, 1e15, 0); if (!z || z <= q.z) return;
    if (m.sil) { if (z <= q.rz) return; delete this.d.L[k]; this.O.delete(k); this.C.delete(k); this.o.birak(A.on); G.save(1); this.tazele(); return; }
    q.z = z; Object.assign(q, this.kisi(m)); q.son = Math.min(Date.now(), z); const al = num(m.al, 0, 1e15, 0); const bk = q.ms.length; if (bk) q.ms = q.ms.filter(x => x[0] > al);
    let y = 0; const yz = []; if (Array.isArray(m.ms) && !(typeof Gm === 'object' && Gm.ceza(String(m.u).slice(0, 9), 'sus'))) for (const x of m.ms.slice(0, ARKM)) if (Array.isArray(x) && Number.isFinite(x[0]) && x[0] > q.al && x[0] < 1e15) { q.al = x[0]; const t = str(x[1], ARKY).trim(); if (t) { y++; yz.push(t); this.not(k, 0, t); } }
    if (y) { const ac = UI.cur === 'dost' && UI.U_?.st.yz === k || Soh.bakiyor(k); if (!ac) { q.ok = Math.min(99, q.ok + y); Soh.geldi(k, yz); } Snd.fx('quest', .7); this.yakinda(k); G.save(); }
    if (!eski) {
      const vardi = this.O.has(k); if (m.on) { this.O.set(k, { t: performance.now(), d: /^D[123]$/.test(m.d) ? m.d : '', oz: m.oz ? 1 : 0 }); if (!vardi) { this.geldi(q); if (performance.now() - (this.gz[k] || -1e9) > 1500 || !y) this.yakinda(k, 200 + Math.random() * 400); } } else this.O.delete(k);
      const c = m.cg; if (m.on && Array.isArray(c) && Number.isFinite(c[0]) && c[0] > (q.cgi || 0) && this.kodOk(c[1])) { q.cgi = c[0]; Cagri.ac({ k: 'arkc' + k, ad: q.n + ' seni yanına çağırıyor', s: c[1] === this.o.kod ? 'Kapıdan geçip yanına varırsın.' : 'Onun dünyasına geçip yanına varırsın.', ev: 'Yanına git', evet: () => Davet.gir(() => this.git(k, c[1])), t: 40 }); }
    }
    this.tazele(y || bk !== q.ms.length);
  },
  kodOk: k => typeof k === 'string' && /^[A-Z0-9]{2,16}$/.test(k),
  geldi(q) { this.ye.push(q.n); clearTimeout(this.yt); this.yt = setTimeout(() => { const L = this.ye.splice(0); UI.toast(L.length > 2 ? L[0] + ' ve ' + (L.length - 1) + ' arkadaşın oyunda' : L.join(' ve ') + ' oyunda', 'good'); }, 1800); },
  /** 0 yok, 1 oyunda, 2 aynı dünyada yanımızda */
  durum(k) { const q = this.d.L[k]; if (q?.iz && Dost.bul(q.iz)) return 2; const o = this.O.get(k); return o && performance.now() - o.t < ARKC ? 1 : 0; },
  neYapar(k) { const q = this.d.L[k], s = this.durum(k); if (s === 2) { const o = Dost.bul(q.iz); return 'Yanında, ' + BIO[biomeAt(o.pos.x, o.pos.z)].ad; } if (s) { const o = this.O.get(k); return o.oz ? 'Oyunda, özel dünyada' : o.d ? 'Oyunda, Dünya ' + o.d[1] : 'Oyunda'; } return Dost.once(q.son); },
  sirali() { const L = this.d.L; return Object.keys(L).sort((a, b) => this.durum(b) - this.durum(a) || (L[b].ok > 0) - (L[a].ok > 0) || L[b].son - L[a].son); },
  /** yakındaki oyuncu arkadaşım mı */
  izden(iz) { if (!iz) return null; const L = this.d.L; for (const k in L) if (L[k].iz === iz) return k; return null; },

  /* ---------- yazışma ---------- */
  not(k, b, t) { const L = this.ls[k] = (Array.isArray(this.ls[k]) ? this.ls[k] : []); L.push([b, Date.now(), t]); if (L.length > 30) L.shift(); this.lsYaz(); },
  lsYaz() { clearTimeout(this.lt); this.lt = setTimeout(() => { try { localStorage.setItem('ulukayin.yazi.' + this.d.k, JSON.stringify(this.ls || {})); } catch (e) { } }, 300); },
  soyle(k, t) {
    const q = this.d.L[k]; t = str(t, ARKY).trim(); if (!q || !t) return false; if (typeof Gm === 'object') { const c = Gm.ceza(Gm.ben, 'sus'); if (c) { UI.toast('Sohbetin kapalı, açılış ' + gmSaat(c.b)); return false; } } if (!this.o) return false; if (q.ms.length >= ARKM) { UI.toast(q.n + ' önceki yazdıklarını daha görmedi', 'warn'); return false; }
    q.ms.push([Math.max(Date.now(), (q.ms.at(-1)?.[0] || 0) + 1), t]); this.not(k, 1, t); G.save(); this.yolla(k); Snd.fx('ui'); this.tazele(1); return true;
  },

  /* ---------- buluşma ---------- */
  cagir(k) { const q = this.d.L[k], O = this.o; if (!q || !O) return; const s = this.durum(k); if (!s) { UI.toast(q.n + ' şu an oyunda değil', 'warn'); return; } if (Date.now() - (this.cg[k]?.[0] || 0) < 8000) { UI.toast('Çağrın az önce gitti'); return; } this.cg[k] = [Date.now(), O.kod]; this.yolla(k); UI.toast(q.n + ' çağrıldı', 'good'); Snd.fx('quest'); },
  async git(k, w) {
    const q = this.d.L[k]; if (!q) return; const e = Kapi.engel(); if (e) { UI.toast(e, 'warn'); return; } let o = Dost.bul(q.iz); if (o) { ACT.yanina(o.net.id); return; } const O = this.o; w = w || this.O.get(k)?.d; if (!O || !w) { UI.toast(q.n + (this.durum(k) ? ' yerini göstermiyor, seni çağırmasını iste' : ' şu an oyunda değil'), 'warn'); return; }
    if (this.gd) return; this.gd = 1; try { UI.close(); if (w !== O.kod) await ACT.dunya(w); else UI.toast(q.n + ' aranıyor'); for (let i = 0; i < 56 && !(o = Dost.bul(q.iz)); i++) await new Promise(r => setTimeout(r, 250)); if (!o) UI.toast(q.n + ' bu dünyada görünmüyor', 'warn'); else if (!Kapi.engel()) ACT.yanina(o.net.id); } finally { this.gd = 0; }
  },
  /** yanındaki oyuncuya istek: kod gerekmez */
  yandan(id) { const o = G.others.get(id), d = this.d, iz = o?.p.di; if (!o || !iz || !this.hzr) return; if (this.say() >= ARKN) { UI.toast('Arkadaş listen dolu (' + ARKN + ')', 'warn'); return; } d.gy[iz] = Date.now(); this.gy.set(id, G.now); Net.ev('Ai', id, d.k, this.pb, Date.now()); UI.toast(o.name + ' isteğini aldı', 'good'); Snd.fx('quest'); G.save(1); this.tazele(); },
  async duy(q, t, a) {
    if (a[0] !== G.peerId() || !this.hzr) return; const o = G.others.get(q.id), k = a[1], pb = a[2], d = this.d; if (!o || !ARKR.test(k) || k === d.k || d.en[k] || !this.pbOk(pb) || await this.kodu(pb) !== k) return; const m = { n: o.name, c: o.p.c, sv: o.sv, iz: o.p.di, p: q.d.s, pb, z: num(a[3], 0, 1e15, 0) }, P = {}; for (const x of ['b', 'd', 'k', 'h', 't', 'co', 'hl', 'w']) if (m.p?.[x] !== undefined) P[x] = m.p[x]; m.p = P;
    if (t === 'Ak') { if (!d.L[k] && d.gy[m.iz]) this.ekle(k, m); return; } if (d.L[k]) { d.L[k].rz = Math.max(d.L[k].rz, m.z); Net.ev('Ak', q.id, d.k, this.pb, Date.now()); return; } if (d.gi[k] || d.gy[m.iz]) { if (this.ekle(k, m)) Net.ev('Ak', q.id, d.k, this.pb, Date.now()); return; } this.gelen(k, { ...this.kisi(m), pb, z: m.z }, q.id);
  },
  async paylas() {
    const k = this.yaz4(this.d.k), y = 'Ulukayın’da arkadaş olalım. Arkadaş kodum: ' + k + '. Oyunda Dostlar sayfasına yaz' + (window.SITE ? ' ya da dokun: ' + SITE + '?ark=' + this.d.k : '.'); if (window.Kabuk?.yaziGonder) { window.Kabuk.yaziGonder(y); return; }
    if (navigator.share) { try { await navigator.share({ text: y }); return; } catch (e) { if (e?.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(y); UI.toast('Kodun kopyalandı, arkadaşına yapıştır', 'good'); } catch (e) { UI.toast('Kodun: ' + k); }
  },
  adim(dt) {
    if ((this.t -= dt) > 0 || !this.hzr) return; this.t = 1; const O = this.o, n = performance.now(); let y = 0; for (const [k, o] of this.O) if (n - o.t > ARKC) { this.O.delete(k); y = 1; } if (y) this.tazele(); for (const [id, o] of G.others) { const e = this.gy.get(id); if (o.p.di && this.d.gy[o.p.di] && !this.izden(o.p.di) && (e === undefined ? o.gyn === undefined : G.now - e > 40) && (o.gyn = (o.gyn || 0) + 1) < 4) { this.gy.set(id, G.now); Net.ev('Ai', id, this.d.k, this.pb, Date.now()); } } if (!O?.maske) return; let i = 0;
    for (const k in this.d.L) if (n - (this.gz[k] ?? -1e9) > (this.durum(k) ? 4e4 : 6e5) && i++ < 2) this.yolla(k); if (n - (this.ist_ ?? n) > 6e5) { this.ist_ = n; for (const k in this.d.gi) this.istekYolla(k); }
  },

  /* ---------- sayfa ---------- */
  tazele(yz) {
    UI.dirty = 1; if (UI.cur !== 'dost' || !UI.U_ || UI.U_.tab !== 'ark') return; const k = UI.U_.st.yz; if (k) { if (!this.d.L[k]) { UI.U_.st.yz = 0; UI.redraw(); return; } this.d.L[k].ok = 0; const e = $('.yzl'), h = $('.yzb small'); if (h) h.textContent = this.neYapar(k); if (e && yz) { e.innerHTML = this.yazilar(k); e.scrollTop = 1e6; } return; }
    if (document.activeElement?.matches?.('.akf input')) { clearTimeout(this.tt); this.tt = setTimeout(() => this.tazele(), 1500); return; } UI.redraw();
  },
  resim(q) { const c = cleanP({ ...q.p, c: q.c, n: q.n }); return `<img alt="" src="${Icon.hero(c.l, c.w)}">`; },
  yazilar(k) { const L = this.ls[k] || [], q = this.d.L[k], b = q.ms.length; return L.length ? L.map(([ben, t, s], i) => `<p class="${ben ? 'bn' : ''}">${esc(s)}<small>${new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}${ben ? (L.slice(i).filter(x => x[0]).length <= b ? ', yolda' : ', ulaştı') : ''}</small></p>`).join('') : `<p class="bos">${esc(q.n)} oyunda değilse bile yaz, girince görür.</p>`; },
  sayfa(U_) {
    const d = this.d, s = U_.st, O = this.o; if (s.yz && d.L[s.yz]) { const q = d.L[s.yz]; q.ok = 0; return `<div class="yzb"><button class="btn sec" data-a="arkdon">Geri</button>${this.resim(q)}<span><b>${esc(q.n)}</b><small>${this.neYapar(s.yz)}</small></span></div><div class="yzl" aria-live="polite">${this.yazilar(s.yz)}</div><div class="sug">${ARKHZ.map((t, i) => `<button data-a="arkhzl" data-v="${i}">${t}</button>`).join('')}</div><form class="nform akf yzf"><input maxlength="${ARKY}" placeholder="Yaz" aria-label="${esc(q.n)} için yazı" autocomplete="off" enterkeyhint="send"><button class="btn gold">Yolla</button></form>`; }
    const L = this.sirali(), ge = Object.entries(d.ge).sort((a, b) => b[1].t - a[1].t), gi = Object.entries(d.gi), en = Object.entries(d.en), yan = [...G.others.values()].filter(o => o.p.ar && o.p.di && !this.izden(o.p.di)), seg = (a, v) => `<span class="seg">${[[1, 'Açık'], [0, 'Kapalı']].map(x => `<button data-a="${a}" data-v="${x[0]}" aria-pressed="${v === x[0]}">${x[1]}</button>`).join('')}</span>`;
    const ust = O ? `<div class="akk"><span><small>Arkadaş kodun</small><b>${d.k ? this.yaz4(d.k) : '…'}</b></span><button class="btn gold" data-a="arkpay" ${d.k ? '' : 'disabled'}>Kodunu yolla</button></div><form class="nform akf akg"><input maxlength="300" placeholder="Arkadaşının kodu" aria-label="Arkadaşının kodu" autocapitalize="characters" autocomplete="off" spellcheck="false" enterkeyhint="send"><button class="btn">Ekle</button></form>${O.maske ? '' : '<p class="note">Şu an bağlantı yok. İsteklerin ve yazdıkların bağlanınca gider.</p>'}` : '<p class="note">Kodla eklemek, uzaktan yazışmak ve arkadaşının oyunda olduğunu görmek uygulamada ve telefon sürümünde çalışır. Burada yanındaki oyuncuyu ekleyebilirsin.</p>';
    return ust + (ge.length ? `<h3>Gelen istekler</h3><div class="li ark">${ge.map(([k, q]) => `<div>${this.resim(q)}<span><b>${esc(q.n)}</b><small>${q.sv}. seviye ${CLS[q.c].ad}</small></span><span class="dbt"><button class="btn gold" data-a="arkkab" data-v="${k}">Kabul et</button><button class="btn sec" data-a="arkred" data-v="${k}">Reddet</button></span></div>`).join('')}</div>` : '')
      + (yan.length ? `<h3>Yanındaki oyuncular</h3><div class="li ark">${yan.slice(0, 8).map(o => `<div><img alt="" src="${Icon.hero(o.p.l, o.p.w)}"><span><b>${esc(o.name)}</b><small>${o.sv}. seviye ${CLS[o.p.c].ad}</small></span><span class="dbt">${this.dugme(o)}</span></div>`).join('')}</div>` : '')
      + `<h3>Arkadaşların <small>${L.length} / ${ARKN}</small></h3>${L.length ? `<div class="li ark">${L.map(k => { const q = d.L[k], h = this.durum(k), ac = s.ac === k; return `<div class="${h ? 'var' : 'yok'}"><i class="nk">${this.resim(q)}</i><span><b>${esc(q.n)}</b><small>${q.sv}. seviye ${CLS[q.c].ad}</small><small class="${h ? 'dsk' : ''}">${this.neYapar(k)}</small></span><span class="dbt">${h ? `<button class="btn gold" data-a="arkyan" data-v="${k}">Yanına git</button>` : ''}${O ? `<button class="btn ${h ? 'sec' : ''}" data-a="arkyaz" data-v="${k}">Yaz${q.ok ? `<em class="nb">${q.ok}</em>` : ''}</button>` : ''}<button class="btn sec" data-a="arkac" data-v="${k}" aria-expanded="${ac}">${ac ? 'Kapat' : 'Daha'}</button>${ac ? `${O && h ? `<button class="btn sec" data-a="arkcag" data-v="${k}">Yanıma çağır</button>` : ''}<button class="btn sec" data-a="arksil" data-v="${k}">${s.em === 's' + k ? 'Emin misin?' : 'Listeden çıkar'}</button><button class="btn sec" data-a="arkeng" data-v="${k}">${s.em === 'e' + k ? 'Emin misin?' : 'Engelle'}</button>` : ''}</span></div>`; }).join('')}</div>` : `<p>${O ? 'Kodunu arkadaşına yolla ya da onunkini buraya yaz. Kabul edince burada görünür; oyunda olduğunu görür, yazışır, tek dokunuşla yanına gidersin.' : 'Aynı dünyada karşılaştığın oyuncuya istek yolla.'}</p>`}`
      + (gi.length ? `<h3>Yanıt beklenenler</h3><div class="li ark">${gi.map(([k, q]) => `<div><span><b>${q.n ? esc(q.n) : this.yaz4(k)}</b><small>${q.n ? 'İstek ona ulaştı' : 'Kodun sahibi henüz görülmedi. Kodu bir daha denetle'}</small></span><span class="dbt"><button class="btn sec" data-a="arkger" data-v="${k}">Geri al</button></span></div>`).join('')}</div>` : '')
      + `${O ? `<h3>Tercihlerin</h3><div class="set"><label>Arkadaşlık isteği${seg('arkist', d.ist)}</label><label>Dünyamı göster${seg('arkyr', d.yr)}</label></div><p class="note">Hangi dünyada olduğunu yalnız arkadaşların görür. Özel dünyanın kodu, sen çağırmadıkça kimseye gitmez.</p>` : ''}${en.length ? `<h3>Engellediklerin</h3><div class="li ark">${en.map(([k, n]) => `<div><span><b>${esc(n)}</b></span><span class="dbt"><button class="btn sec" data-a="arkeac" data-v="${k}">Engeli kaldır</button></span></div>`).join('')}</div>` : ''}`;
  },
  /** yandaki oyuncunun satırındaki düğme */
  dugme(o) { const k = this.izden(o.p.di), d = this.d; if (!this.hzr || !o.p.ar || !o.p.di) return ''; if (k) return ''; const g = Object.keys(d.ge).find(x => d.ge[x].iz === o.p.di); return g ? `<button class="btn gold" data-a="arkkab" data-v="${g}">İsteğini kabul et</button>` : G.now - (this.gy.get(o.net.id) ?? -99) < 30 ? '<button class="btn sec" disabled>İstek gitti</button>' : `<button class="btn" data-a="arkekle" data-v="${esc(o.net.id)}">Arkadaş ekle</button>`; }
};

Object.assign(ACT, {
  arkpay() { Ark.paylas(); }, arkkab(k) { Ark.kabul(k); }, arkred(k) { Ark.red(k); }, arkger(k) { Ark.geri(k); }, arkekle(id) { Ark.yandan(id); if (UI.cur === 'dost') UI.redraw(); },
  arkac(k, U_) { U_.st.ac = U_.st.ac === k ? 0 : k; U_.st.em = 0; UI.redraw(); }, arkyan(k) { Ark.git(k); }, arkcag(k) { Ark.cagir(k); }, arkyaz(k, U_) { U_.st.yz = k; Ark.d.L[k].ok = 0; UI.dirty = 1; UI.redraw(); $('.pb').scrollTop = 0; }, arkdon(v, U_) { U_.st.yz = 0; UI.redraw(); }, arkhzl(i, U_) { Ark.soyle(U_.st.yz, ARKHZ[+i]); },
  arksil(k, U_) { if (U_.st.em !== 's' + k) { U_.st.em = 's' + k; UI.redraw(); return; } U_.st.em = 0; Ark.sil(k); }, arkeng(k, U_) { if (U_.st.em !== 'e' + k) { U_.st.em = 'e' + k; UI.redraw(); return; } U_.st.em = 0; Ark.sil(k, 1); }, arkeac(k) { delete Ark.d.en[k]; G.save(1); Ark.tazele(); },
  arkist(v) { Ark.d.ist = +v; G.save(1); UI.redraw(); }, arkyr(v) { Ark.d.yr = +v; G.save(1); UI.redraw(); for (const k in Ark.d.L) Ark.yakinda(k, 300); }
});
{
  const D = PAN.dost, b = D.body, a = D.after; D.tabs = [['ark', 'Arkadaşlar'], ['dunya', 'Bu dünya'], ['dostluk', 'Dostluk']]; SIC.dost = { ark: 'man', dunya: 'map', dostluk: 'gift' };
  D.body = function (U_) { return U_.tab === 'dunya' ? b.call(this, U_) : U_.tab === 'dostluk' ? Dost.liste(U_) : Ark.sayfa(U_); };
  D.after = function (U_, B) { a?.call(this, U_, B); const f = $('.akg', B), y = $('.yzf', B); if (f) f.onsubmit = e => { e.preventDefault(); const i = $('input', f), k = Ark.bulKod(i.value); if (!k) { UI.toast('Kod 8 harf ve rakamdan oluşur. Harfleri denetle', 'warn'); i.focus(); return; } i.blur(); i.value = ''; Ark.iste(k); }; if (y) { const l = $('.yzl', B); l.scrollTop = 1e6; y.onsubmit = e => { e.preventDefault(); const i = $('input', y); if (Ark.soyle(U_.st.yz, i.value)) i.value = ''; }; } };
  const sy = Menu.is.dost; Menu.is.dost = () => { const L = sy(); if (Ark.hzr) { const b = Ark.bekleyen(), y = Ark.yeni(); if (y) L.unshift([y > 1 ? y + ' yeni ileti' : 'Yeni ileti', 'ark', '']); if (b) L.unshift([b > 1 ? b + ' arkadaşlık isteği geldi' : 'Arkadaşlık isteği geldi', 'ark', '[data-a=arkkab]']); } return L; };
  const st = G.start; G.start = function (S) { const r = st.call(this, S); Ark.kur(); return r; };
  const ad = G.step; G.step = function (dt) { const r = ad.call(this, dt); if (this.started) Ark.adim(dt); return r; };
  const ne = G.netEv; G.netEv = function (q, t, x) { if (t === 'Ai' || t === 'Ak') { Ark.duy(q, t, x); return; } return ne.call(this, q, t, x); };
  const sr = Dost.satir; Dost.satir = function (o, U_) { const h = sr.call(this, o, U_), k = Ark.izden(o.p.di), g = Ark.dugme(o); return g ? h.replace('<span class="dbt">', '<span class="dbt">' + g) : k ? h.replace('<small class="dsk">', '<small class="dsk">Arkadaşın · ') : h; };
}
UNV.push({ k: 'ark3', g: 'etkin', r: 1, ad: 'Yol Arkadaşı', s: '3 arkadaş edin', n: 3, h: S => Object.keys(S.ark?.L || {}).length, o: { xp: 3, hp: 2 } });

/* ==================== SOHBET: Dünya, Arkadaş, Oba, Sistem ==================== */
/* Oyun ekranındaki geniş "Mesaj yaz" çubuğu pencereyi açar. Arkadaşla yazışma, Arkadaşlar sayfasındakiyle aynı
   deftere (Ark.ls) yazılır. Pencere klavye açılınca onun üstünde durur; yollayınca kapanmaz, muhabbet sürer. */
const SOHB = { d: ['Dünyaya yaz', 120], a: ['Arkadaşına yaz', ARKY], o: ['Obana yaz', 120], s: ['', 1] };
const Soh = {
  sk: 'd', kis: '', ob: 0, tas: {}, enb: {},
  acik: () => $('#chat').classList.contains('open'), dokun: () => document.body.classList.contains('touch'),
  /** şu an ekranda bu arkadaşın yazışması mı var */
  bakiyor(k) { return this.acik() && this.sk === 'a' && this.kis === k && !document.hidden; },
  anahtar() { return this.sk === 'a' ? 'a' + this.kis : this.sk; },

  /* ---------- açma, kapama, bölüm ---------- */
  ac(v) {
    const C = $('#chat'), f = $('#cf'), o = !!(v ?? !this.acik()); if (!o && !this.acik()) { f.hidden = true; return; } this.kur(); if (!o) this.tas[this.anahtar()] = $('#ci').value;
    f.hidden = !o; C.classList.toggle('open', o); document.body.classList.toggle('sohb', o); if (!o) { $('#ci').blur(); this.klavye(); this.cubuk(); return; }
    for (const p of $('#log').children) p.classList.add('gec'); $('#ci').value = ''; this.sekme(typeof v === 'string' ? v : this.ilk(), 1); Input.k.clear(); if (!this.dokun()) $('#ci').focus();
  },
  /** okunmamış nerede ise orası, yoksa en son baktığın bölüm */
  ilk() { return Ark.hzr && Ark.yeni() ? 'a' : this.ob && Oba.d ? 'o' : this.sk === 's' || this.sk === 'o' && !Oba.d ? 'd' : this.sk; },
  kisi(k) { if (!Ark.d.L[k]) return; if (this.acik()) this.tas[this.anahtar()] = $('#ci').value; this.kis = k; this.sec = 1; if (this.acik()) this.sekme('a', 1); else this.ac('a'); },
  sekme(k, y) {
    if (!SOHB[k] || k === 'o' && !Oba.d) k = 'd'; const i = $('#ci'), C = $('#chat'); if (!y) this.tas[this.anahtar()] = i.value; this.sk = Haber.sk = k;
    if (k === 'a') { const L = Ark.d.L; if (!this.sec && !(L[this.kis]?.ok)) { const S = Ark.hzr ? Ark.sirali() : []; this.kis = S.find(q => L[q].ok) || (L[this.kis] ? this.kis : S[0] || ''); } this.sec = 0; } if (k === 'o') this.ob = 0;
    C.dataset.s = k; for (const b of $$('#csk [data-s]')) if (b.dataset.s !== 'x') b.setAttribute('aria-pressed', b.dataset.s === k); $('#csk [data-s=o]').hidden = !Oba.d;
    i.placeholder = SOHB[k][0]; i.setAttribute('aria-label', SOHB[k][0]); i.maxLength = SOHB[k][1]; i.value = this.tas[this.anahtar()] || ''; if (k === 's') i.blur();
    const H = $('#hsz'); if (H) H.innerHTML = (k === 'a' ? ARKHZ : HSOZ).map(s => `<button type="button">${s}</button>`).join('');
    if (k === 's') Haber.sayfa(); else if (k === 'd') $('#log').scrollTop = 1e6; else this.ciz(1); this.rozet(); this.klavye();
  },

  /* ---------- arkadaş ve oba yazışması ---------- */
  ciz(dip) {
    const Y = $('#yzs'), A = $('#ars'), alt = dip || Y.scrollHeight - Y.scrollTop - Y.clientHeight < 60; if (this.sk === 'o') { A.replaceChildren(); $('#chat').classList.remove('yok'); Y.innerHTML = Oba.L.length ? Oba.L.map(([n, t, b]) => `<p class="${b ? 'bn' : ''}">${b ? '' : `<b>${esc(n)}</b>`}${esc(t)}</p>`).join('') : '<p class="bos">Yazdıkların yalnız obadaşlarının ekranında görünür.</p>'; if (alt) Y.scrollTop = 1e6; return; }
    const d = Ark.d, L = Ark.hzr ? Ark.sirali() : []; if (!d.L[this.kis]) this.kis = L[0] || ''; const k = this.kis, q = d.L[k], O = Ark.o, x = $('.arc', A)?.scrollLeft || 0; if (q && q.ok && !document.hidden) { q.ok = 0; UI.dirty = 1; }
    A.innerHTML = `<div class="arc">${L.map(z => { const p = d.L[z]; return `<button type="button" data-k="${z}" class="${Ark.durum(z) ? 'var' : 'yok'}" aria-pressed="${z === k}"><i class="nk">${Ark.resim(p)}</i><b>${esc(p.n)}</b>${p.ok ? `<em class="nb">${p.ok}</em>` : ''}</button>`; }).join('')}<button type="button" data-x="ekle" class="eks"><i>+</i><b>Ekle</b></button></div>${q ? `<div class="arh"><span><b>${esc(q.n)}</b><small>${Ark.neYapar(k)}</small></span>${Ark.durum(k) ? '<button type="button" class="btn sec" data-x="git">Yanına git</button>' : ''}</div>` : ''}`;
    if (x) $('.arc', A).scrollLeft = x; $('#chat').classList.toggle('yok', !q || !O);
    Y.innerHTML = !O ? '<p class="bos">Arkadaşınla uzaktan yazışmak uygulamada ve telefon sürümünde çalışır. Burada aynı dünyadakilere Dünya bölümünden yazabilirsin.</p>' : !q ? '<p class="bos">Henüz arkadaşın yok. Kodunu yolla; kabul edince burada yazışırsınız.<button type="button" class="btn gold" data-x="kod">Kodunu yolla</button></p>' : (O.maske ? '' : '<p class="bos">Şu an bağlantı yok. Yazdıkların bağlanınca gider.</p>') + Ark.yazilar(k); if (alt) Y.scrollTop = 1e6;
  },
  /** arkadaştan yazı geldi: pencere açıksa oraya düşer, değilse oyun ekranında belli olur */
  geldi(k, L) { const q = Ark.d.L[k]; if (!q || this.bakiyor(k)) return; const s = L.at(-1) || ''; for (const t of L.slice(-3)) UI.chat(q.n, t, 'ark', k); if (UI.cur) { const d = document.createElement('div'); d.className = 'to arkt'; d.textContent = q.n + ': ' + (s.length > 60 ? s.slice(0, 58) + '…' : s); d.onclick = () => { d.remove(); UI.close(); this.kisi(k); }; UI.pushT(d, 1); } const e = $('#cb'); e.classList.remove('gel'); void e.offsetWidth; e.classList.add('gel'); this.cubuk(); },
  /** arkadaş listesi, hali ya da yazışması değişti */
  tazele() { if (this.acik() && this.sk === 'a') this.ciz(); this.rozet(); this.cubuk(); },
  oba(ben) { const b = this.acik() && this.sk === 'o'; if (b) this.ciz(ben); else if (!ben) this.ob = Math.min(99, this.ob + 1); this.rozet(); this.cubuk(); },

  /* ---------- yollama ---------- */
  yolla(t, hazir) {
    const i = $('#ci'); t = String(t).trim(); if (!t) { if (this.dokun()) i.focus(); else this.ac(0); return; }
    if (this.sk === 'a') { if (!Ark.soyle(this.kis, t)) return; } else if (this.sk === 'o') Oba.soyle(t); else UI.sayIt(t);
    if (!hazir) i.value = ''; if (this.sk === 'd') { $('#log').scrollTop = 1e6; if (hazir || !this.dokun()) this.ac(0); }
  },

  /* ---------- işaretler ---------- */
  rozet() { const n = Ark.hzr ? Ark.yeni() : 0; for (const [s, v] of [['a', n], ['o', this.ob]]) { const e = $(`#csk [data-s=${s}] .nb`); if (e) { e.hidden = !v; e.textContent = v; } } },
  cubuk() {
    const e = $('#cb'), y = Ark.hzr ? Ark.yeni() : 0, n = y + this.ob, k = y ? Ark.sirali().find(q => Ark.d.L[q].ok) : '', t = k ? Ark.d.L[k].n + ' yazdı' : this.ob ? 'Obandan mesaj var' : 'Sohbet'; if (e._t === t + n) return; e._t = t + n;
    $('span', e).textContent = t; const r = $('.nb', e); r.hidden = !n; r.textContent = n; e.classList.toggle('dolu', !!n); e.setAttribute('aria-label', n ? t + ', ' + n + ' yeni mesaj' : 'Sohbet, mesaj yaz');
  },

  /* ---------- klavye: pencere hep üstünde kalır ---------- */
  klavye() {
    const v = window.visualViewport, C = $('#chat'), w = innerWidth, y = v ? v.height : innerHeight; this.enb[w] = Math.max(this.enb[w] || 0, innerHeight, y); const od = this.acik() && document.activeElement === $('#ci'), a = od && this.enb[w] - y > 120;
    C.classList.toggle('kbd', a); C.classList.toggle('dar', a && y < 400); C.style.setProperty('--ky', (a && v ? Math.max(0, Math.round($('#hud').getBoundingClientRect().bottom - v.height - v.offsetTop)) : 0) + 'px'); C.style.setProperty('--kh', Math.round(y) + 'px'); if (this.klv !== a) { this.klv = a; if (!a && !od) scrollTo(0, 0); for (const q of ['#log', '#yzs']) $(q).scrollTop = 1e6; }
  },
  kur() {
    const C = $('#chat'); if (C.k_) return; C.k_ = 1; $('#csk [data-s=x]').innerHTML = ic('x'); const i = $('#ci');
    C.addEventListener('mousedown', e => { if (e.target !== i) e.preventDefault(); });
    $('#csk').onclick = e => { const s = e.target.closest('button')?.dataset.s; if (s === 'x') this.ac(0); else if (s) this.sekme(s); };
    $('#ars').onclick = $('#yzs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k, x = b.dataset.x; if (k) this.kisi(k); else if (x === 'ekle') { this.ac(0); UI.open('dost', 'ark'); } else if (x === 'git') { const q = this.kis; this.ac(0); Ark.git(q); } else if (x === 'kod') Ark.paylas(); };
    $('#log').addEventListener('click', e => { const p = e.target.closest('.ark'); if (p?.dataset.k) this.kisi(p.dataset.k); });
    $('#cf').onsubmit = e => { e.preventDefault(); this.yolla(i.value); }; i.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); this.ac(0); } });
    i.onfocus = () => { this.klavye(); setTimeout(() => this.klavye(), 350); }; i.onblur = () => setTimeout(() => this.klavye(), 60); for (const n of ['resize', 'scroll']) window.visualViewport?.addEventListener(n, () => { if (this.acik()) this.klavye(); }); addEventListener('resize', () => this.klavye());
    document.addEventListener('pointerdown', e => { if (this.acik() && !e.target.closest?.('#chat, #hud button, #gunp')) this.ac(0); }, true); document.addEventListener('visibilitychange', () => { if (!document.hidden) this.tazele(); });
  }
};
UI.chatOpen = function (v) { Soh.ac(v); };
{
  const en = UI.enter; UI.enter = function () { const r = en.call(this), H = $('#hsz'); if (H) H.onclick = e => { const b = e.target.closest('button'); if (b) Soh.yolla(b.textContent, 1); }; Soh.kur(); Soh.cubuk(); return r; };
  const tz = Ark.tazele; Ark.tazele = function (y) { tz.call(this, y); Soh.tazele(); };
}
