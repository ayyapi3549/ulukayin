'use strict';
/* ==================== ORTAK DÜNYA ==================== */
/* Android, iPhone ve tarayıcı aynı dünyada buluşur. Hesap gerekmez.
   İletiler, herkese açık ücretsiz MQTT sunucularından geçer (WebSocket, MQTT 3.1.1).
   - Aynı anda birden çok sunucuya bağlanılır; biri giderse oyun ötekinden sürer.
   - Konu adı da içerik de dünya kodundan türeyen anahtarla şifrelenir (AES-GCM).
   - Sık giden konum bilgisi, herkesin bağlı olduğu tek sunucudan yollanır; veri boşa gitmez.
   net.js, claude.ai'deki "room", "db" ve "user" arayüzünün aynısını buradan alır. */
class Mqtt {
  /** tek sunucuya bağlantı: yalnız gereken kadar MQTT (QoS 0) */
  constructor(url, kimlik, h) { this.url = url; this.kimlik = kimlik; this.h = h; this.acik = false; this.konu = new Set(); this.dene = 0; this.rtt = 999; this.ac(); }
  static yaz(s) { return new TextEncoder().encode(s); }
  static paket(b, ...p) { let n = 0; for (const x of p) n += x.length; const u = []; let l = n; do { let d = l % 128; l = Math.floor(l / 128); if (l) d |= 128; u.push(d); } while (l); const o = new Uint8Array(1 + u.length + n); o[0] = b; o.set(u, 1); let k = 1 + u.length; for (const x of p) { o.set(x, k); k += x.length; } return o; }
  static dizgi(s) { const b = Mqtt.yaz(s), o = new Uint8Array(b.length + 2); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
  ac() {
    if (this.bitti || this.uyku || this.w) return; clearTimeout(this.zt); let w; try { w = new WebSocket(this.url, 'mqtt'); } catch (e) { this.kop(); return; } this.w = w; w.binaryType = 'arraybuffer'; this.tam = new Uint8Array(0);
    this.sure = setTimeout(() => { if (!this.acik) this.kop(w); }, 9000);
    w.onopen = () => this.w === w && this.at(Mqtt.paket(0x10, Mqtt.dizgi('MQTT'), new Uint8Array([4, 2, 0, 40]), Mqtt.dizgi((this.kimlik + Math.random().toString(36).slice(2, 7)).slice(0, 23))));
    w.onmessage = e => { if (this.w === w) this.oku(new Uint8Array(e.data)); }; w.onclose = w.onerror = () => this.kop(w);
  }
  at(b) { const w = this.w; if (w && w.readyState === 1) try { w.send(b); return true; } catch (e) { } if (w) this.kop(w); return false; }
  oku(y) {
    let b = y; if (this.tam.length) { b = new Uint8Array(this.tam.length + y.length); b.set(this.tam); b.set(y, this.tam.length); } let i = 0;
    while (i < b.length) { let n = 0, c = 1, k = i + 1, d; do { if (k >= b.length) { this.tam = b.slice(i); return; } d = b[k++]; n += (d & 127) * c; c *= 128; } while (d & 128 && c < 3e8); if (n > 2e5) { this.kop(this.w); return; } if (k + n > b.length) { this.tam = b.slice(i); return; } this.gel(b[i], b.subarray(k, k + n)); if (!this.w) return; i = k + n; } this.tam = new Uint8Array(0);
  }
  gel(b, v) {
    const t = b >> 4; if (t === 2) { if (this.acik || !this.w) return; if (v.length !== 2 || v[1]) { this.red = v[1]; this.kop(this.w); return; } this.acik = true; this.dene = 0; clearTimeout(this.sure); clearInterval(this.pt); this.pt = setInterval(() => this.nabiz(), 20000); this.nabiz();
      /* Yeni taşıyıcıda her konu tam bir kez yeniden dinlenir. */
      for (const k of this.konu) if (this.acik) this.aboneYaz(k);
      if (this.acik) this.h.durum(this); }
    else if (t === 3) { const l = v[0] << 8 | v[1], q = b >> 1 & 3, k = new TextDecoder().decode(v.subarray(2, 2 + l)); this.h.ileti(this, k, v.slice(2 + l + (q ? 2 : 0)), b & 1); }
    else if (t === 13) { clearTimeout(this.pz); this.rtt = performance.now() - this.p0; }
  }
  nabiz() { const w = this.w; this.p0 = performance.now(); if (!this.at(new Uint8Array([0xC0, 0]))) return; clearTimeout(this.pz); this.pz = setTimeout(() => this.kop(w), 9000); }
  abone(k) { if (this.konu.has(k)) return; this.konu.add(k); if (this.acik) this.aboneYaz(k); }
  aboneYaz(k) { this.no = (this.no || 0) % 65535 + 1; this.at(Mqtt.paket(0x82, new Uint8Array([this.no >> 8, this.no & 255]), Mqtt.dizgi(k), new Uint8Array([0]))); }
  birak(k) { if (!this.konu.delete(k)) return; if (this.acik) { this.no = (this.no || 0) % 65535 + 1; this.at(Mqtt.paket(0xA2, new Uint8Array([this.no >> 8, this.no & 255]), Mqtt.dizgi(k))); } }
  yolla(k, v, kalici) { return this.acik && this.at(Mqtt.paket(0x30 | (kalici ? 1 : 0), Mqtt.dizgi(k), v)); }
  kop(w) {
    if (w && w !== this.w) return; const v = this.acik; this.acik = false; clearTimeout(this.sure); clearTimeout(this.pz); clearInterval(this.pt); if (this.w) { const x = this.w; this.w = null; x.onopen = x.onmessage = x.onclose = x.onerror = null; try { x.close(); } catch (e) { } } if (v) this.h.durum(this);
    if (this.bitti || this.uyku) return; clearTimeout(this.zt); this.zt = setTimeout(() => this.ac(), Math.min(30000, 900 * 2 ** this.dene++) * (.7 + Math.random() * .6));
  }
  dur() { this.uyku = true; clearTimeout(this.zt); if (this.acik) this.at(new Uint8Array([0xE0, 0])); this.kop(this.w); }
  uyan() { this.uyku = false; this.dene = 0; if (!this.w) this.ac(); }
}

const Ortak = {
  durum: 'baglaniyor', ANAHTAR: 'ulukayin.dunya', HIZLI: ['p', 'm', 'f', 'a', 'hp', 'v', 't'], EN: 40,
  sunucu: window.SUNUCULAR || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'],
  es: new Map(), ben: {}, kir: new Set(), ca: [], cc: [], lb: {}, dilek: {}, izle: {}, sira: 1,

  /* ---- dünya seçimi ---- */
  /** "Dünya 1" gibi açık dünyalar d1, d2, d3; dostlara özel dünya, kodun kendisidir */
  temizKod(t) { return String(t || '').toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/Ş/g, 'S').replace(/Ğ/g, 'G').replace(/Ü/g, 'U').replace(/Ö/g, 'O').replace(/Ç/g, 'C').replace(/[^A-Z0-9]/g, '').slice(0, 16); },
  yeniKod() { const a = 'ABCDEFGHJKMNPRSTUVYZ23456789', r = crypto.getRandomValues(new Uint8Array(8)); return [...r].map(x => a[x % a.length]).join(''); },
  get ad() { if (this.kanal) return this.kanal.oda ? 'Kanal ' + this.kanal.oda : 'Hesap kanalı'; return /^D[123]$/.test(this.kod) ? _t('iapnxiz', 'Dünya {0}', this.kod[1]) : _t('s3okwck', 'Özel dünya'); }, get ozel() { return !/^D[123]$/.test(this.kod); },

  basla() {
    const al = (k, y) => { try { let v = localStorage.getItem(k); if (!v && y) localStorage.setItem(k, v = y()); return v; } catch (e) { return y ? y() : null; } }, rs = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
    this.uid = al('ulukayin.kimlik', () => 'u' + rs(13)); this.id = this.uid.slice(0, 9) + rs(4); const Q = new URLSearchParams(location.search), q = Q.get('dunya'), ar = this.temizKod(Q.get('ark')); this.kod = this.temizKod(q) || this.temizKod(al(this.ANAHTAR)) || 'D1'; if (q) { try { localStorage.setItem(this.ANAHTAR, this.kod); } catch (e) { } } if (ar.length === 8) try { localStorage.setItem('ulukayin.ark', ar); } catch (e) { } if (q || ar) try { history.replaceState(null, '', location.pathname); } catch (e) { }
    if (!window.crypto?.subtle || !window.WebSocket) { this.durum = 'hata'; return; }
    try { const o = JSON.parse(localStorage.getItem('ulukayin.sicil') || '{}'); this.lb = o.lb || {}; this.dilek = o.dl || {}; } catch (e) { }
    this.anahtar = this.kur(this.kod); this.bag = this.sunucu.map((u, i) => { const b = new Mqtt(u, 'ulk' + this.id, { durum: () => this.baglanti(), ileti: (b, k, v, e) => this.ileti(b, k, v, e) }); b.i = i; return b; });
    this.gmA = this.kur('GM DEFTERİ'); this.gmA.then(A => { this.gmK = A.konu + '/d'; for (const b of this.bag) if (b.acik) b.abone(this.gmK); });
    this.ilk = new Promise(r => this.ilkAc = r); setInterval(() => this.tik(), 500);
    const baglan = () => {
      if (this.kanal || this.uykuda || this.agYok || document.hidden) return;
      for (const b of this.bag) if (!b.acik) b.uyan();
    };
    const bagKes = () => { this.agYok = true; for (const b of this.bag) b.dur(); };
    if (navigator.onLine === false) bagKes();
    addEventListener('offline', bagKes);
    addEventListener('online', () => { this.agYok = false; baglan(); });
    const uyu = () => {
      if (this.uykuda) return;
      this.uykuda = 1; clearTimeout(this.sz); this.gonder('b', 0, 1); this.uyuK?.();
      this.kapatT = setTimeout(() => { if (this.uykuda) for (const b of this.bag) b.dur(); }, 250);
    };
    const kalk = () => {
      clearTimeout(this.ut); clearTimeout(this.kapatT);
      const uyudu = this.uykuda; this.uykuda = 0;
      if (this.agYok && navigator.onLine === true) this.agYok = false;
      baglan();
      /* Hızlı dönüşte soket kapanmadan veda gönderilmiş olabilir. */
      if (uyudu && this.maske) this.gonder('s', this.hepsi(), 1);
    };
    document.addEventListener('visibilitychange', () => { clearTimeout(this.ut); if (document.hidden) this.ut = setTimeout(uyu, 4000); else kalk(); }); addEventListener('pagehide', uyu); addEventListener('pageshow', kalk);
    const use = n => n === 'room' ? this.ilk.then(() => this.oda()) : n === 'db' ? Promise.resolve(this.db()) : n === 'user' ? Promise.resolve({ id: async () => this.uid }) : Promise.reject({ code: 'not_granted' }); window.claude = { use, yerel: true };
  },
  /** dünya kodundan konu adı ve anahtar türetir */
  async kur(kod) {
    const S = crypto.subtle, e = s => new TextEncoder().encode(s), k = await S.importKey('raw', e('ulukayin|' + kod), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await S.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e('dokuz gök'), iterations: 60000 }, k, 256));
    return { konu: 'ulk3/' + [...b.subarray(16, 26)].map(x => x.toString(16).padStart(2, '0')).join(''), key: await S.importKey('raw', b.slice(0, 16), 'AES-GCM', false, ['encrypt', 'decrypt']) };
  },
  async sifrele(A, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, A.key, new TextEncoder().encode(JSON.stringify(o)))), v = new Uint8Array(12 + c.length); v.set(iv); v.set(c, 12); return v; },
  async coz(A, v) { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: v.subarray(0, 12) }, A.key, v.subarray(12)))); },

  /* ---- bağlantı ---- */
  get maske() { let m = 0; for (const b of this.bag) if (b.acik) m |= 1 << b.i; return m; },
  async baglanti() {
    const beklenen = this.anahtar, A = await beklenen; if (this.kanal || beklenen !== this.anahtar) return;
    const v = !!this.maske, once = this.durum; this.durum = v ? 'acik' : 'baglaniyor'; if (v) { this.ilkAc(); for (const b of this.bag) if (b.acik && b.kk !== b.w) { b.kk = b.w; if (b.gw !== b.w) { b.gw = b.w; b.gt = 0; b.ga = performance.now(); if (this.gmK) b.abone(this.gmK); } this.acK?.(b); b.abone(A.konu + '/e/+'); b.abone(A.konu + '/lb/+'); b.abone(A.konu + '/dl/+'); clearTimeout(this.sz); this.sz = setTimeout(() => { this.gonder('s', this.hepsi(), 1); this.sicilYolla(); }, 350); } }
    if (once !== this.durum) for (const f of this.cc) f({ state: v ? 'connected' : 'reconnecting' });
  },
  /** başka dünyaya geçiş: eskisine veda edilir, yenisine selam verilir */
  async gec(kod) {
    if (this.kanal) { UI.toast('Önce Ayarlar’dan hesap kanalından ayrıl.'); return false; }
    kod = this.temizKod(kod); if (!kod || kod === this.kod) return false; await this.gonder('b', 0, 1); const E = await this.anahtar; this.kod = kod; try { localStorage.setItem(this.ANAHTAR, kod); } catch (e) { } const gid = [...this.es.values()]; this.es.clear(); this.lb = {}; this.dilek = {}; this.sicilSay(); if (gid.length) this.duyur({ peers: [], joined: [], left: gid });
    this.anahtar = this.kur(kod); await this.anahtar; for (const b of this.bag) { for (const x of ['/e/+', '/lb/+', '/dl/+']) b.birak(E.konu + x); b.kk = null; } await this.baglanti(); return true;
  },
  /* ---- gönderme ---- */
  hepsi() { const o = {}; for (const k in this.ben) if (!this.HIZLI.includes(k)) o[k] = this.ben[k]; o.h = this.HIZLI.map(k => this.ben[k] ?? 0); return o; },
  /** herkesi kapsayan en hızlı sunucu; yoksa hepsi */
  yol(hep) { const a = this.bag.filter(b => b.acik); if (hep || a.length < 2) return a; const o = a.filter(b => { for (const e of this.es.values()) if (!(e.maske >> b.i & 1)) return false; return true; }).sort((x, y) => x.rtt - y.rtt); return o.length ? [o[0]] : a; },
  async gonder(t, d, hep) {
    if (this.kanal) { if (!this.uykuda && !this.yasak) this.kanal.ilet(t,d); return; }
    if (!this.bag || !this.maske || ((this.uykuda || this.yasak) && t !== 'b')) return; const A = await this.anahtar, v = await this.sifrele(A, [this.sira++, t, d, this.maske]); for (const b of this.yol(hep)) b.yolla(A.konu + '/e/' + this.id, v); if (t === 't' || t === 's') this.tamT = performance.now(); this.son = performance.now(); },
  /** yakında biri varsa saniyede 7, uzaktaysa 1-2 gönderilir */
  ara() { if (!this.es.size) return 1e9; let d = 1e9; const p = this.ben.p; if (p) for (const e of this.es.values()) { const q = e.presence.p; if (Array.isArray(q)) d = Math.min(d, Math.hypot(q[0] - p[0], q[2] - p[2])); } const k = Math.max(1, this.es.size / 14); return (d < 70 ? 145 : d < 180 ? 400 : 900) * k; },
  iste() {
    // Uzak konum paketini beklerken yedi olaylık tampon dolmasın.
    const acil = this.kir.has('ev');
    if (!this.es.size || (this.gz && !acil)) return;
    const hedef = (this.son || 0) + (acil ? 90 : this.ara());
    if (this.gz) {
      if (this.gzHedef <= hedef) return;
      clearTimeout(this.gz);
    }
    this.gzHedef = hedef;
    this.gz = setTimeout(() => {
      this.gz = 0; if (!this.kir.size || !(this.kanal ? this.kanal.bagli : this.maske) || this.uykuda) return;
      const o = {}, ev = this.kir.has('ev');
      if (this.HIZLI.some(k => this.kir.has(k))) o.h = this.HIZLI.map(k => this.ben[k] ?? 0);
      for (const k of this.kir) if (!this.HIZLI.includes(k)) o[k] = this.ben[k] === undefined ? null : this.ben[k];
      const onem = ev || 's' in o; this.kir.clear(); this.gonder('d', o, onem);
    }, Math.max(0, hedef - performance.now()));
  },
  tik() {
    if (this.kanal) { this.kanal.nabiz(); return; }
    const t = performance.now(), gid = []; for (const [k, e] of this.es) if (t - e.t > 16000) { this.es.delete(k); gid.push(e); } if (gid.length) this.duyur({ peers: [], joined: [], left: gid }); if (!this.maske || this.uykuda || !Object.keys(this.ben).length) return;
    if (t - (this.tamT || -1e9) > (this.es.size ? 12000 : 20000)) this.gonder('t', this.hepsi(), 1); else if (this.es.size && t - (this.son || 0) > 3500) this.gonder('d', { h: this.HIZLI.map(k => this.ben[k] ?? 0) }, 1);
  },
  /* ---- alma ---- */
  duyur(ch) { for (const f of this.ca) f(ch); },
  /** başka işler (arkadaşlar) için konu dinleme: f(sunucu, konu, veri, sunucuda duran eski ileti mi) */
  dny: new Map(), dinle(kok, f, alt = '') { this.dny.set(kok, [f, kok + alt]); for (const b of this.bag || []) b.abone(kok + alt); }, birak(kok) { const q = this.dny.get(kok); if (!q) return; this.dny.delete(kok); for (const b of this.bag || []) b.birak(q[1]); },
  /** sunucuda duran iletiyi bütün açık bağlantılara yazar; veri yoksa siler */
  async birakYaz(A, konu, o, b) { const v = o === undefined ? new Uint8Array(0) : await this.sifrele(A, o); let n = 0; for (const x of b ? [b] : this.bag || []) if (x.yolla(konu, v, 1)) n++; return n; },
  async ileti(b, konu, v, eski) {
    if (this.kanal) return;
    for (const [k, q] of this.dny) if (konu === k || konu.startsWith(k + '/')) { if (v.length > 28 && v.length < 12000 && !this.yasak) q[0](b, konu, v, eski); return; }
    if (konu === this.gmK) { if (v.length > 28 && v.length < 24000) { if (this.gmGel) this.gmGel(b, v); else (this.gmB ||= []).push([b, v]); } return; }
    if (this.tasi && konu === this.tasi.konu) { this.tasi.gel(v); return; } if (this.yasak || v.length < 29 || v.length > 24000) return; const A = await this.anahtar; if (!konu.startsWith(A.konu + '/')) return; const [t, id] = konu.slice(A.konu.length + 1).split('/'); if (!id || id === this.id || !/^[a-z0-9]{6,20}$/.test(id)) return;
    let m; try { m = await this.coz(A, v); } catch (e) { return; } if (A !== await this.anahtar || this.kanal) return; if (t === 'lb' || t === 'dl') { this.sicil(t, id, m); return; } if (!Array.isArray(m) || !Number.isFinite(m[0])) return; const [n, tur, d, mk] = m, now = performance.now(); let e = this.es.get(id);
    if (tur === 'b') { if (e && n > e.n) { this.es.delete(id); this.duyur({ peers: [], joined: [], left: [e] }); } return; }
    if (tur === 'i') { if (Array.isArray(d) && d.includes(this.id) && now - (this.yt || -1e9) > 1500) { this.yt = now; setTimeout(() => this.gonder('t', this.hepsi(), 1), Math.random() * 250); } return; }
    if (!d || typeof d !== 'object') return; const yeni = !e; if (yeni) { if (this.es.size >= this.EN) return; this.es.set(id, e = { peer: id, kind: 'viewer', sameTab: false, presence: {}, ham: {}, sn: {}, n: 0, t: now, sy: 0, st: now }); } if (now - e.st > 1000) { e.st = now; e.sy = 0; } if (++e.sy > 60) return;
    e.t = now; e.maske = num(mk, 0, 255, 255) | 0; e.n = Math.max(e.n, n); let deg = false; const koy = (k, w) => { if (n <= (e.sn[k] || 0)) return; e.sn[k] = n; const h = JSON.stringify(w); if (e.ham[k] === h) return; deg = true; if (w === null || w === undefined) { delete e.ham[k]; delete e.presence[k]; } else { e.ham[k] = h; e.presence[k] = w; } };
    for (const k in d) { if (k === 'h') { if (Array.isArray(d.h)) this.HIZLI.forEach((x, i) => koy(x, d.h[i])); } else if (k.length < 4) koy(k, d[k]); } if (tur !== 'd') for (const k of Object.keys(e.ham)) if (!(k in d) && !this.HIZLI.includes(k)) koy(k, null);
    if (tur === 's') { clearTimeout(this.cz); this.cz = setTimeout(() => this.gonder('t', this.hepsi(), 1), 80 + Math.random() * 500); } else if (!e.presence.s && now - (e.is || -1e9) > 2500) { e.is = now; this.gonder('i', [id], 1); }
    if (deg || yeni) this.duyur({ peers: [e], joined: yeni ? [e] : [], left: [] }); if (yeni) this.iste();
  },

  /* ---- yönetim defteri: her dünyada aynı konuda, sunucuda "son ileti" olarak durur; içeriği imzalıdır (gm.js) ---- */
  async gmYolla(o, b) { const A = await this.gmA, v = await this.sifrele(A, o); let n = 0; for (const x of b ? [b] : this.bag) if (x.yolla(this.gmK, v, 1)) n++; return n; },
  /** yönetim bu cihazı ortak dünyadan çıkardı ya da geri aldı */
  yasakla(v) { if (!!this.yasak === !!v) return; if (v) { this.gonder('b', 0, 1); this.yasak = 1; const g = [...this.es.values()]; this.es.clear(); if (g.length) this.duyur({ peers: [], joined: [], left: g }); } else { this.yasak = 0; this.gonder('s', this.hepsi(), 1); } },

  /* ---- sıralama ve dilekler: sunucuda "son ileti" olarak durur, her telefonda da saklanır ---- */
  sicil(t, id, o) { if (!o || typeof o !== 'object') return; const K = t === 'lb' ? this.lb : this.dilek, z = t === 'lb' ? 't' : 'z', T = num(o[z], 0, Date.now() + 9e5, 0); if (!T || (K[id] && K[id][z] >= T)) return; K[id] = o; const a = Object.keys(K); if (a.length > 200) delete K[a.sort((x, y) => K[x][z] - K[y][z])[0]]; this.sicilSay(); },
  sicilSay() { clearTimeout(this.sc); this.sc = setTimeout(() => { try { localStorage.setItem('ulukayin.sicil', JSON.stringify({ lb: this.lb, dl: this.dilek })); } catch (e) { } for (const ad in this.izle) for (const f of this.izle[ad]) f(); }, 250); },
  async sicilYolla(t) { if (this.yasak || Net.gm) return; const A = await this.anahtar; for (const [k, K] of [['lb', this.lb], ['dl', this.dilek]]) { if (t && t !== k || !K[this.uid]) continue; const v = await this.sifrele(A, K[this.uid]); for (const b of this.bag) b.yolla(A.konu + '/' + k + '/' + this.uid, v, 1); } },
  db() {
    const T = ad => ad === 'lb' ? this.lb : this.dilek;
    return {
      /* Bu sağlayıcı sıralamayı ve dilekleri paylaşır. Kahraman yalnız cihazda tutulur. */
      yerel: true,
      doc: p => ({ get: async () => ({ exists: false, data: () => null, metadata: { fromCache: false } }), set: async d => { const [ad, id] = p.split('/'); if (ad !== 'lb' && ad !== 'dilek') return; T(ad)[id] = JSON.parse(JSON.stringify(d)); this.sicilSay(); this.sicilYolla(ad === 'lb' ? 'lb' : 'dl'); } }),
      collection: ad => { let f, n = 100; const q = { orderBy: k => { f = k; return q; }, limit: v => { n = v; return q; }, onSnapshot: cb => { const y = () => cb({ docs: Object.entries(T(ad)).sort((a, b) => num(b[1][f], 0, 1e15, 0) - num(a[1][f], 0, 1e15, 0)).slice(0, n).map(([id, d]) => ({ id, data: () => d })) }); (this.izle[ad] ||= []).push(y); y(); } }; return q; }
    };
  },
  oda() {
    return this.R ||= {
      peers: () => [{ peer: this.id, kind: 'viewer', sameTab: true, presence: this.ben }, ...this.es.values()], onPeers: f => { this.ca.push(f); if (this.es.size) f({ peers: [...this.es.values()], joined: [], left: [] }); }, onConnection: f => { this.cc.push(f); f({ state: this.maske ? 'connected' : 'reconnecting' }); },
      presence: async p => { const ilk = !this.ben.s && p.s; for (const k in p) { if (p[k] === null || p[k] === undefined) delete this.ben[k]; else this.ben[k] = p[k]; this.kir.add(k); } if (ilk) this.gonder('s', this.hepsi(), 1); else this.iste(); }
    };
  },

  /* ---- kahramanı başka cihaza taşıma ---- */
  /** kayıt, 8 harflik koddan türeyen anahtarla şifrelenir; öteki cihaz kodu girince alır. Kod 10 dakika yaşar. */
  async tasiKur(kod, gel) { const A = await this.kur('TASI' + kod); this.tasiBitir(); const T = this.tasi = { konu: A.konu + '/t', A, gel: async v => { let m; try { m = await this.coz(A, v); } catch (e) { return; } gel(m); } }; for (const b of this.bag) b.abone(T.konu); T.at = async o => { const v = await this.sifrele(A, o); for (const b of this.bag) b.yolla(T.konu, v); }; return T; },
  tasiBitir(T) { if (!this.tasi || (T && T !== this.tasi)) return; clearTimeout(this.tasi.z); clearInterval(this.tasi.i); for (const b of this.bag) b.birak(this.tasi.konu); this.tasi = null; },
  async tasiVer(kayit, bitti) { const kod = this.yeniKod(), T = await this.tasiKur(kod, m => { if (m?.iste) T.at({ kayit: kayit() }); if (m?.tamam) { this.tasiBitir(); bitti(); } }); T.z = setTimeout(() => this.tasiBitir(T), 6e5); return kod; },
  async tasiAl(kod) { return new Promise(async (ok, no) => { let son = 0; const T = await this.tasiKur(this.temizKod(kod), m => { if (son || !m?.kayit) return; son = 1; T.at({ tamam: 1 }); setTimeout(() => this.tasiBitir(T), 600); ok(m.kayit); }); let n = 0; const s = () => { if (son || this.tasi !== T) { clearInterval(T.i); if (!son) no(); return; } if (++n > 9) { this.tasiBitir(T); no(); } else T.at({ iste: 1 }); }; T.i = setInterval(s, 1500); setTimeout(s, 300); }); }
};
Ortak.basla();
