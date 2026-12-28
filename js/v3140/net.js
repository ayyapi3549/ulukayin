'use strict';
/* ==================== AĞ: sunucusuz eşler arası dünya + kalıcı kayıt ==================== */
/* Konum ve olaylar "room presence" ile yayılır. Olaylar küçük bir halka tamponda taşınır:
   her eş, gördüğü son sıra numarasından sonrasını işler. Böylece izleyici yetkisi olanlar da oynayabilir. */
const Net = {
  room: null, db: null, user: null, sample: null, uid: null, st: {}, ring: [], seq: 1, peers: new Map(), h: {}, ready: false, wq: {}, lbd: [], wishes: [],
  async init() {
    const cl = window.claude; if (!cl || !cl.use) { this.ready = true; this.onready?.(); return; } const use = n => Promise.race([cl.use(n).catch(() => null), new Promise(r => setTimeout(() => r(null), 9000))]);
    /* Ortak dünyada kaydı açmak bir MQTT sunucusu beklememeli. */
    if (cl.yerel) {
      this.canSync = false;
      cl.use('room').then(r => { if (r && !this.room) { this.room = r; this.join(r); } }).catch(() => { });
      this.db = await cl.use('db'); this.user = await cl.use('user'); this.uid = await this.user.id();
      this.ready = true; this.onready?.(); this.subs(); return;
    }
    cl.use('sample').then(s => { this.sample = s; this.onsample?.(); }).catch(() => { });
    const [room, db, user] = await Promise.all([use('room'), use('db'), use('user')]); this.db = db; this.user = user; try { this.uid = user ? await user.id() : null; } catch (e) { } this.room = room; this.ready = true; if (room) this.join(room); this.onready?.(); if (db) this.subs();
    if (!room) cl.use('room').then(r => { if (r && !this.room) { this.room = r; this.join(r); } }).catch(() => { });
  },
  join(room) { const er = () => { this.room = null; this.peers.clear(); this.onpeers?.(); }; room.onPeers(ch => { for (const p of ch.left) { const q = this.peers.get(p.peer); if (q) { this.peers.delete(p.peer); this.h.left?.(q); } } for (const p of ch.peers) { if (p.sameTab || p.kind !== 'viewer') continue; this.peer(p); } this.onpeers?.(); }, er); room.onConnection?.(c => { this.conn = c; this.onpeers?.(); }, () => { }); if (Object.keys(this.st).length) room.presence(this.st).catch(() => { }); },
  peer(p) {
    const d = p.presence; if (!d || !d.s || typeof d.s !== 'object') return; let q = this.peers.get(p.peer); const ev = Array.isArray(d.ev) ? d.ev : []; if (!q) { q = { id: p.peer, seq: ev.reduce((m, e) => Math.max(m, +e?.[0] || 0), 0), d }; this.peers.set(p.peer, q); this.h.join?.(q); } q.d = d; q.t = performance.now();
    for (const e of ev) if (Array.isArray(e) && Number.isFinite(e[0]) && e[0] > q.seq) { q.seq = e[0]; try { this.h.ev?.(q, e[1], e.slice(2)); } catch (x) { console.warn(x); } }
  },
  set(p) { for (const k in p) p[k] === null ? delete this.st[k] : this.st[k] = p[k]; if (this.room) this.room.presence(p).catch(() => { }); },
  ev(...a) { this.ring.push([this.seq++, ...a]); if (this.ring.length > 7) this.ring.shift(); this.dirty = true; },
  get n() { return this.peers.size; },
  /* ---- kayıt ---- */
  /** GM kahramanı ayrı yerde durur; asıl kahramana dokunmaz */
  get yer() { return typeof Gm === 'object' && Gm.mod ? 'ulukayin2.gm' : 'ulukayin2.v1'; }, get gm() { return this.yer !== 'ulukayin2.v1'; },
  /** Eski v1 sürümlerinde kim alanı yoktu. Silme kaydı (v0) kahraman değildir. */
  kahraman(o) {
    if (!o || o.v !== 1 || typeof o.cls !== 'string' || !Object.prototype.hasOwnProperty.call(CLS, o.cls)) return false;
    if (o.kim !== undefined && (typeof o.kim !== 'string' || !o.kim)) return false;
    /* Eski kayıtlarda eksik alanları Main.fix tamamlar. Açılışta okunamayanları ayır. */
    if (o.lvl !== undefined && (!Number.isInteger(o.lvl) || o.lvl < 1 || o.lvl > LVEN)) return false;
    if (o.xp !== undefined && !Number.isFinite(o.xp)) return false;
    if (o.eq !== undefined && (!o.eq || typeof o.eq !== 'object' || Array.isArray(o.eq))) return false;
    if (o.opt && (typeof o.opt !== 'object' || Array.isArray(o.opt))) return false;
    for (const a of [o.items, o.pets]) if (a != null && (!Array.isArray(a) || a.some(q => !q || typeof q !== 'object' || Array.isArray(q)))) return false;
    return true;
  },
  coz(s) { try { return JSON.parse(s); } catch (e) { return null; } },
  eskiV1(o) {
    /* Uygun yedek yoksa boş bırakılmış eski alanlar için Main.fix varsayılanlarını kullan. */
    if (o?.v !== 1) return null;
    const q = { ...o };
    for (const k of ['eq', 'xp', 'lvl']) if (q[k] === null) delete q[k];
    for (const k of ['xp', 'lvl']) if (typeof q[k] === 'string' && /^\d+$/.test(q[k])) q[k] = +q[k];
    return this.kahraman(q) ? q : null;
  },
  local() {
    try {
      const y = this.yer, s = GecisKaydi.oku(y);
      /* Silinmiş kahraman ve daha yeni bir sürüm eski yedekten başlatılmaz. */
      if (s === null) return null;
      const a = this.coz(s);
      if (a?.v === 0 || this.kahraman(a)) return a;
      if (a?.v > 1) return null;
      /* Yalnız sayısal metin dönüşümü gerekiyorsa eski yedeğe dönme. */
      const eski = this.eskiV1(a);
      if (eski && a.lvl !== null && a.xp !== null && a.eq !== null) return eski;
      let ham;
      try { ham = localStorage.getItem(y + '.yedek'); } catch (e) { return eski; }
      const b = this.coz(ham);
      if (!this.kahraman(b) || (a?.kim && a.kim !== (b.kim ?? 'ilk'))) return eski;
      /* Kabuk yön ayarını geçiş denetiminden önce okur. O sırada diske dokunma. */
      if (!GecisKaydi.bilinen && !this.sonHam) return b;
      /* Tek sağlam kopyayı silmeden onar. Kota doluysa da yedekten oynanabilir. */
      try { if (localStorage.getItem(y) === s && GecisKaydi.uyumlu(y, s)) { localStorage.setItem(y, ham); GecisKaydi.izle(y, ham); } } catch (e) { }
      return b;
    } catch (e) { return null; }
  },
  yazHata(kota) {
    const t = Date.now();
    if (G.started && (!this.yzh || t < this.yzh || t - this.yzh > 6e5)) {
      this.yzh = t;
      UI.toast(kota ? _t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç') : _t('6chdia6', 'Kayıt yazılamadı'), 'warn');
    }
    return false;
  },
  yaz(o, zorla = false) {
    if (!this.kahraman(o)) return this.yazHata(false);
    const y = this.yer, k = y + '.yedek', t = Date.now();
    let s, once, eski, bosaltildi = false;
    try {
      s = JSON.stringify(o);
      once = localStorage.getItem(y);
      if (!GecisKaydi.uyumlu(y, once)) return GecisKaydi.dur(1);
      /* Başka sekmede güncellenmiş dosyayı tanımayan eski sürüm üstüne yazmasın. */
      if (once !== null && once !== this.sonHam && this.coz(once)?.v > 1) return this.yazHata(false);
    } catch (e) { return this.yazHata(false); }
    if (once !== s) try { localStorage.setItem(y, s); }
    catch (e) {
      const kota = e?.code === 22 || e?.code === 1014 || /QuotaExceeded|QUOTA_REACHED/i.test(e?.name + ' ' + e?.message);
      if (!kota) return this.yazHata(false);
      try {
        /* Yalnız aynı kahramanın sağlam ana kopyası varken yedeğinden yer aç. */
        const a = this.coz(once);
        eski = localStorage.getItem(k);
        const b = this.coz(eski);
        const ayni = () => localStorage.getItem(y) === once && GecisKaydi.uyumlu(y, once);
        if (!ayni()) return GecisKaydi.dur(1);
        if (eski && this.kahraman(a) && b?.v === 1 && (a.kim ?? 'ilk') === (b.kim ?? 'ilk')) {
          localStorage.removeItem(k); bosaltildi = true; this.ydk = 0;
          if (!ayni()) return GecisKaydi.dur(1);
        }
        localStorage.setItem(y, s);
      } catch (e2) {
        if (bosaltildi) try { if (localStorage.getItem(k) === null) localStorage.setItem(k, eski); } catch (e3) { /* Ana kayıt yerinde. */ }
        return this.yazHata(true);
      }
    }
    GecisKaydi.izle(y, s); this.sonHam = s; this.yzh = 0;
    const degisti = this.ydy !== y || this.ydm !== o.kim;
    if (zorla || degisti || !bosaltildi && (!this.ydk || t < this.ydk || t - this.ydk > 6e5)) {
      try {
        const ham = localStorage.getItem(k);
        /* Ana yazımla yedek arasında başka sekme öne geçmiş olabilir. */
        if (!GecisKaydi.guncel(y)) { this.ydk = 0; return GecisKaydi.dur(1); }
        if (ham !== s) {
          if (this.coz(ham)?.v > 1) { this.ydk = 0; return true; }
          localStorage.setItem(k, s);
        }
        this.ydy = y; this.ydm = o.kim; this.ydk = t;
      } catch (e) {
        this.ydk = 0;
        /* Eski kahramana ait yedek, yeni kahramanın kurtarma kaydı olamaz. */
        try { const b = this.coz(localStorage.getItem(k)); if (b?.v === 1 && (b.kim ?? 'ilk') !== (o.kim ?? 'ilk') && GecisKaydi.guncel(y)) localStorage.removeItem(k); } catch (e2) { }
      }
    }
    return true;
  },
  silYer() {
    try {
      if (!GecisKaydi.guncel(this.yer)) return GecisKaydi.dur(1);
      localStorage.removeItem(this.yer);
      GecisKaydi.izle(this.yer, null);
      if (!GecisKaydi.guncel(this.yer)) return GecisKaydi.dur(1);
    } catch (e) { return false; }
    try { localStorage.removeItem(this.yer + '.yedek'); } catch (e) { /* Ana kayıt yokken yedek açılmaz. */ }
    this.ydk = 0; this.sonHam = null;
    return true;
  },
  /** iki kayıttan hangisi sürer: ötekinin yerine geçen, yoksa daha ileri olan, eşitse yenisi */
  best(a, b) {
    if (a?.v !== 0 && !this.kahraman(a)) a = null;
    if (b?.v !== 0 && !this.kahraman(b)) b = null;
    if (!a || !b) return a || b; const rp = (x, y) => [].concat(x.rp || []).includes(y.kim); if (rp(a, b)) return a; if (rp(b, a)) return b; if ((a.v === 1) !== (b.v === 1)) return a.v === 1 ? a : b;
    const sv = q => q.sv || sev(clamp(q.lvl | 0, 1, LVEN)), d = sv(b) - sv(a) || (b.xp || 0) - (a.xp || 0) || (b.seen || 0) - (a.seen || 0); return d > 0 ? b : a;
  },
  get path() { return 'data/users/' + this.uid + '/save'; },
  /** buluttaki kayıt; canSync ancak sunucu kesin yanıt verince açılır, böylece bilinmeyen bir kaydın üstüne yazılmaz */
  async cloud(ms) {
    if (this.db?.yerel) return null;
    const t0 = performance.now(); let c = null; for (let i = 0; i < 9; i++) {
      try { const s = await Promise.race([this.db.doc(this.path).get(), new Promise((_, j) => setTimeout(j, ms))]); if (s.exists) c = this.best(c, JSON.parse(JSON.stringify(s.data()))); if (!s.metadata?.fromCache) { this.canSync = true; return c; } } catch (e) { if (/revoked|not_granted|capability/.test(e?.code)) break; }
      if (performance.now() - t0 > ms) break; await new Promise(r => setTimeout(r, 700));
    } return c;
  },
  async load() { const L = this.local(); if (this.gm || this.db?.yerel) return L; if (!this.db || !this.uid) { this.late(); return L; } const c = await this.cloud(6000); if (!this.canSync) this.late(); return this.best(L, c); },
  /** bağlantı sonradan gelirse kaydı arkadan eşler */
  late() {
    const cl = window.claude; if (this.lt || !cl?.use) return; this.lt = 1; (async () => {
      if (!this.db) { this.db = await cl.use('db').catch(() => null); if (this.db) this.subs(); } if (!this.uid) { this.user = this.user || await cl.use('user').catch(() => null); this.uid = this.user ? await this.user.id().catch(() => null) : null; }
      if (!this.db || !this.uid) return; for (let i = 0; i < 40 && !this.canSync; i++) { const c = await this.cloud(12000); if (this.canSync) { this.onlate?.(c); return; } await new Promise(r => setTimeout(r, 15000)); }
    })();
  },
  save(o, now) {
    const yerel = this.yaz(o); if (this.gm || !this.db || this.db.yerel || !this.uid || !this.canSync) return yerel;
    if (!yerel) return false;
    const t = Date.now(); if (!now && t - (this.ls || 0) < 25000) return yerel;
    let k;
    try { k = JSON.stringify(Object.assign({}, o, { seen: 0, x: 0, z: 0 })); } catch (e) { return false; }
    if (k === this.lk) return yerel; this.lk = k; this.ls = t;
    this.write(this.path, o).then(ok => { if (ok === false) { this.canSync = false; this.lk = null; } });
    return yerel;
  },
  /** belge başına tek yazım; arada gelenler birleşir. Yetki yoksa false döner */
  async write(path, o) {
    const q = this.wq[path] || (this.wq[path] = {}); q.next = JSON.parse(JSON.stringify(o)); if (q.busy) return; q.busy = 1; let ok = true, n = 0;
    while (q.next) { const d = q.next; q.next = null; try { await this.db.doc(path).set(d); n = 0; } catch (e) { if (!/unavailable|exhausted/.test(e?.code) || ++n > 5) { ok = false; break; } await new Promise(r => setTimeout(r, 1500 * n + 1000 * Math.random())); if (!q.next) q.next = d; } } q.busy = 0; q.next = null; return ok;
  },
  subs() {
    const say = f => s => { try { f(s.docs.map(d => ({ id: d.id, ...d.data() }))); } catch (e) { console.warn(e); } };
    try { this.db.collection('lb').orderBy('g', 'desc').limit(100).onSnapshot(say(a => { this.lbd = a; this.onlb?.(); }), () => { }); this.db.collection('dilek').orderBy('z', 'desc').limit(200).onSnapshot(say(a => { this.wishes = a.filter(w => typeof w.t === 'string').concat(this.wishes.filter(w => w.id === 'ben')); this.onwish?.(); }), () => { }); } catch (e) { console.warn(e); }
  },
  lb(o) { if (this.gm || !this.db || !this.uid || this.lbNo) return; const k = JSON.stringify(Object.assign({}, o, { t: 0 })); if (k === this.lbk) return; this.lbk = k; this.write('lb/' + this.uid, o).then(ok => { if (ok === false) this.lbNo = 1; }); },
  wish(o) { const me = () => { this.wishes = this.wishes.filter(w => w.id !== 'ben').concat({ id: 'ben', ...o }); this.onwish?.(); }; if (!this.gm && this.db && this.uid) this.write('dilek/' + this.uid, o).then(ok => { if (ok === false) me(); }); else me(); },
  /* ---- yapay zekâ ---- */
  async json(prompt, opt = {}) { if (!this.sample) throw { code: 'none' }; return this.sample.json(prompt, Object.assign({ cache: false }, opt)); }
};

/* Her yeni derlemenin ilk açılışında, dönüştürmeden önceki kayıtları sakla.
   Bu kopya olağan on dakikalık yedekten ayrıdır. Silinen karakteri diriltmez. */
const GecisKaydi = {
  damga: 'ulukayin2.derleme', kopya: 'ulukayin2.gecis', raf: 'ulukayin2.raf',
  alanlar: ['ulukayin2.v1', 'ulukayin2.raf', 'ulukayin2.gm'],
  bilinen: null, uyari: 0,
  mesaj(k) {
    const m = {
      tr: ['Kayıt korunamadı. Boş alanı ve site izinlerini kontrol edip yeniden dene. Oyun verilerini silme.', 'Kayıt başka bir pencerede değişti. Eski kopya kaydedilmedi. Diğer pencereleri kapatıp oyunu yeniden aç.', 'Bu kayıt daha yeni bir sürüme ait veya okunamıyor. Kayıt korunuyor. Güncel sürümle yeniden dene.', 'Yeniden dene'],
      en: ['Save failed. Check free space and storage access. Keep the app data.', 'Another window changed the save. Close other windows and reopen the game.', 'This save is newer or unreadable. It was kept. Retry with the latest version.', 'Retry'],
      de: ['Speichern fehlgeschlagen. Speicherplatz und Zugriff prüfen. Keine Daten löschen.', 'Spielstand in einem anderen Fenster geändert. Andere Fenster schließen und Spiel neu öffnen.', 'Spielstand neuer oder nicht lesbar. Daten erhalten. Aktuelle Version verwenden.', 'Erneut versuchen'],
      es: ['No se pudo guardar. Revisa el espacio y los permisos. Conserva los datos.', 'Otra ventana cambió la partida. Cierra las demás ventanas y vuelve a abrir el juego.', 'Partida más reciente o ilegible. Datos conservados. Usa la última versión.', 'Reintentar'],
      ru: ['Не удалось сохранить игру. Проверьте место и доступ. Не удаляйте данные.', 'Другое окно изменило сохранение. Закройте другие окна и откройте игру заново.', 'Сохранение новее или не читается. Данные сохранены. Откройте новую версию.', 'Повторить']
    };
    return (m[typeof DIL === 'string' ? DIL : 'tr'] || m.en)[k];
  },
  dur(k) {
    const t = Date.now();
    if (!this.uyari || t - this.uyari >= 5000) { this.uyari = t; UI.toast(this.mesaj(k), 'warn'); }
    return false;
  },
  // İlk açılışta bozuk ana kaydı ancak aynı kahramana ait geçerli bir yedek varsa onar.
  hazirla() {
    if (typeof Kasa !== "undefined" && !Kasa.onar()) return 1;
    const d = localStorage.getItem(this.damga);
    const n = BU_SURUM.n;
    if (!Number.isInteger(n) || n < 1 || (d !== null && (!/^\d+$/.test(d) || Number(d) > n))) return 2;
    const ham = {}, temiz = {}, duzelt = [];
    const eski = Net.coz(localStorage.getItem(this.kopya));
    for (const y of this.alanlar) {
      const s = ham[y] = temiz[y] = localStorage.getItem(y);
      if (s === null) continue;
      const o = Net.coz(s);
      if (y === this.raf) {
        if (!Array.isArray(o) || o.some(a => !Net.eskiV1(a))) return 2;
        continue;
      }
      if (o?.v === 0 || Net.kahraman(o) || Net.eskiV1(o)) continue;
      if (o?.v > 1) return 2;
      const b = [localStorage.getItem(y + '.yedek')];
      if (o?.kim && eski?.n <= n) b.push(eski.veri?.[y]);
      const iyi = b.find(t => { const q = Net.coz(t); return Net.kahraman(q) && (!o?.kim || o.kim === (q.kim ?? 'ilk')); });
      if (!iyi) return 2;
      temiz[y] = iyi; duzelt.push(y);
    }
    const ayni = () => localStorage.getItem(this.damga) === d && this.alanlar.every(y => localStorage.getItem(y) === ham[y]);
    if (!ayni()) return 1;
    if (d !== String(n)) {
      if (this.alanlar.some(y => temiz[y] !== null)) {
        const veri = JSON.stringify({n, onceki:d, zaman:Date.now(), veri:temiz});
        localStorage.setItem(this.kopya, veri);
        if (localStorage.getItem(this.kopya) !== veri) return 0;
      }
      if (!ayni()) return 1;
      localStorage.setItem(this.damga, String(n));
      if (localStorage.getItem(this.damga) !== String(n)) return 0;
    }
    for (const y of duzelt) {
      if (localStorage.getItem(y) !== ham[y]) return 1;
      localStorage.setItem(y, temiz[y]);
    }
    if (!this.alanlar.every(y => localStorage.getItem(y) === temiz[y])) return 1;
    this.bilinen = temiz;
    return -1;
  },
  basla() {
    let hata = 0;
    try { hata = this.hazirla(); } catch (e) {}
    if (hata < 0) return true;
    const kutu = document.createElement('section');
    kutu.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#221520;color:white;display:grid;justify-items:center;align-content:center;gap:18px;padding:24px;text-align:center;pointer-events:auto';
    const metin = document.createElement('p'), tekrar = document.createElement('button');
    metin.textContent = this.mesaj(hata); tekrar.textContent = this.mesaj(3);
    tekrar.className = 'btn gold'; tekrar.onclick = () => location.reload();
    kutu.append(metin, tekrar); document.body.append(kutu);
    return false;
  },
  /* Geçici okuma hatasında boş yuva varsayma. Yazarken yine gerçek depoyu denetle. */
  oku(y) {
    try { return localStorage.getItem(y); }
    catch (e) { if (!this.bilinen) throw e; return this.bilinen[y]; }
  },
  uyumlu(y, s) {
    if (!this.bilinen) return true;
    return localStorage.getItem(this.damga) === String(BU_SURUM.n) && this.bilinen[y] === s &&
      (y === this.raf || y === 'ulukayin2.gm' || localStorage.getItem(this.raf) === this.bilinen[this.raf]);
  },
  guncel(y) { return this.uyumlu(y, localStorage.getItem(y)); },
  izle(y, s) { if (this.bilinen) this.bilinen[y] = s; },
  rafYaz(y, L) {
    if (!this.uyumlu(y, localStorage.getItem(y)) || !this.uyumlu(Net.yer, localStorage.getItem(Net.yer))) {
      this.dur(1); throw Error('Kayıt değişti');
    }
    const s = JSON.stringify(L);
    localStorage.setItem(y, s); this.izle(y, s);
  },
  kaydet() {
    try {
      if (G.started && G.save(1) !== true) return this.dur(0);
      if (!this.bilinen || !this.alanlar.every(y => this.uyumlu(y,localStorage.getItem(y)))) return this.dur(1);
      if (G.started && localStorage.getItem(Net.yer) !== JSON.stringify(G.S)) return this.dur(0);
      return true;
    } catch (e) { return this.dur(0); }
  }
};
