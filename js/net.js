'use strict';
/* ==================== AĞ: sunucusuz eşler arası dünya + kalıcı kayıt ==================== */
/* Konum ve olaylar "room presence" ile yayılır. Olaylar küçük bir halka tamponda taşınır:
   her eş, gördüğü son sıra numarasından sonrasını işler. Böylece izleyici yetkisi olanlar da oynayabilir. */
const Net = {
  room: null, db: null, user: null, sample: null, uid: null, st: {}, ring: [], seq: 1, peers: new Map(), h: {}, ready: false, wq: {}, lbd: [], wishes: [],
  async init() {
    const cl = window.claude; if (!cl || !cl.use) { this.ready = true; this.onready?.(); return; } const use = n => Promise.race([cl.use(n).catch(() => null), new Promise(r => setTimeout(() => r(null), 9000))]);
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
  /** asıl kayıt okunamıyorsa on dakikada bir alınan yedek açılır; kayıt hiç yoksa yedeğe bakılmaz (kahraman bilerek silinmiştir) */
  local() { let s = null; try { s = localStorage.getItem(this.yer); if (!s) return null; const o = JSON.parse(s); if (o && typeof o === 'object') return o; } catch (e) { } if (!s) return null; try { const o = JSON.parse(localStorage.getItem(this.yer + '.yedek') || 'null'); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } },
  /** cihaza yazar; yer kalmadıysa önce yedeği bırakır, yine olmazsa oyuncuya söyler */
  yaz(o) { const s = JSON.stringify(o), y = this.yer, t = Date.now(); try { localStorage.setItem(y, s); this.yzh = 0; } catch (e) { try { localStorage.removeItem(y + '.yedek'); localStorage.setItem(y, s); this.yzh = 0; } catch (e2) { if (!this.yzh || t - this.yzh > 6e5) { this.yzh = t; if (G.started) UI.toast(_t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç'), 'warn'); } return false; } } if (o.kim !== this.ydm || t - (this.ydk || 0) > 6e5) { this.ydm = o.kim; this.ydk = t; try { localStorage.setItem(y + '.yedek', s); } catch (e) { /* yedek için yer yok, asıl kayıt yazıldı */ } } return true; },
  /** iki kayıttan hangisi sürer: ötekinin yerine geçen, yoksa daha ileri olan, eşitse yenisi */
  best(a, b) {
    if (!a || !b) return a || b; const rp = (x, y) => [].concat(x.rp || []).includes(y.kim); if (rp(a, b)) return a; if (rp(b, a)) return b; if ((a.v === 1) !== (b.v === 1)) return a.v === 1 ? a : b;
    const sv = q => q.sv || sev(clamp(q.lvl | 0, 1, LVEN)), d = sv(b) - sv(a) || (b.xp || 0) - (a.xp || 0) || (b.seen || 0) - (a.seen || 0); return d > 0 ? b : a;
  },
  get path() { return 'data/users/' + this.uid + '/save'; },
  /** buluttaki kayıt; canSync ancak sunucu kesin yanıt verince açılır, böylece bilinmeyen bir kaydın üstüne yazılmaz */
  async cloud(ms) {
    const t0 = performance.now(); let c = null; for (let i = 0; i < 9; i++) {
      try { const s = await Promise.race([this.db.doc(this.path).get(), new Promise((_, j) => setTimeout(j, ms))]); if (s.exists) c = this.best(c, JSON.parse(JSON.stringify(s.data()))); if (!s.metadata?.fromCache) { this.canSync = true; return c; } } catch (e) { if (/revoked|not_granted|capability/.test(e?.code)) break; }
      if (performance.now() - t0 > ms) break; await new Promise(r => setTimeout(r, 700));
    } return c;
  },
  async load() { const L = this.local(); if (this.gm) return L; if (!this.db || !this.uid) { this.late(); return L; } const c = await this.cloud(6000); if (!this.canSync) this.late(); return this.best(L, c); },
  /** bağlantı sonradan gelirse kaydı arkadan eşler */
  late() {
    const cl = window.claude; if (this.lt || !cl?.use) return; this.lt = 1; (async () => {
      if (!this.db) { this.db = await cl.use('db').catch(() => null); if (this.db) this.subs(); } if (!this.uid) { this.user = this.user || await cl.use('user').catch(() => null); this.uid = this.user ? await this.user.id().catch(() => null) : null; }
      if (!this.db || !this.uid) return; for (let i = 0; i < 40 && !this.canSync; i++) { const c = await this.cloud(12000); if (this.canSync) { this.onlate?.(c); return; } await new Promise(r => setTimeout(r, 15000)); }
    })();
  },
  save(o, now) {
    this.yaz(o); if (this.gm || !this.db || !this.uid || !this.canSync) return; const t = Date.now(); if (!now && t - (this.ls || 0) < 25000) return; const k = JSON.stringify(Object.assign({}, o, { seen: 0, x: 0, z: 0 })); if (k === this.lk) return; this.lk = k; this.ls = t;
    this.write(this.path, o).then(ok => { if (ok === false) { this.canSync = false; this.lk = null; } });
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
