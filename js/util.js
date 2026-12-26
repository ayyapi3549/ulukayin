'use strict';
/** hazır resmin adresi; dosya sayısı sınırı olan sayfada küçük resimler koda gömülüdür (RSV) */
const resY = ad => window.RSV?.[ad] || 'assets/' + ad + '.webp';
/* ---------- matematik, rastgelelik, gürültü ---------- */
const TAU = Math.PI * 2, PI = Math.PI;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
const angDamp = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
const dist2 = (ax, az, bx, bz) => { const x = ax - bx, z = az - bz; return Math.sqrt(x * x + z * z); };
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
const rnd = Math.random;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const easeOut = t => 1 - (1 - t) ** 3;
const easeIn = t => t * t * t;
const easeIO = t => t * t * (3 - 2 * t);
/* sayı ve saat biçimleyicisi her çağrıda yeniden kurulmaz: kurulması yazmasından yüz kat pahalıdır */
{
  const C = new Map(), al = (T, l, o) => { const k = T.name + l + (o ? JSON.stringify(o) : ''); let f = C.get(k); if (!f) C.set(k, f = new T(l, o)); return f; }, N = Number.prototype, Z = Date.prototype;
  N.toLocaleString = function (l, o) { return al(Intl.NumberFormat, l, o).format(this); };
  for (const [ad, t] of [['toLocaleTimeString', /hour|minute/], ['toLocaleDateString', /day|month|year/]]) { const e = Z[ad]; Z[ad] = function (l, o) { return o && t.test(Object.keys(o)) && !isNaN(this) ? al(Intl.DateTimeFormat, l, o).format(this) : e.call(this, l, o); }; }
}
const fmt = n => { n = Math.round(n); return n >= 1e6 ? _t('istc4hi', '{0} Mn', ond((n / 1e6).toFixed(n >= 1e8 ? 0 : 1))) : n >= 1e5 ? _t('t985kok', '{0} bin', Math.round(n / 1e3)) : n.toLocaleString(YER); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const hash2 = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

const Noise = (() => {
  const r = mulberry(90210), p = new Uint8Array(512), g = [];
  const perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  for (let i = 0; i < 256; i++) { const a = i / 256 * TAU; g.push(Math.cos(a), Math.sin(a)); }
  const f = t => t * t * t * (t * (t * 6 - 15) + 10);
  const n2 = (x, y) => {
    const X = Math.floor(x), Y = Math.floor(y); x -= X; y -= Y; const xi = X & 255, yi = Y & 255;
    const d = (h, a, b) => g[h * 2] * a + g[h * 2 + 1] * b, u = f(x), v = f(y);
    const A = p[p[xi] + yi], B = p[p[xi + 1] + yi], C = p[p[xi] + yi + 1], D = p[p[xi + 1] + yi + 1];
    return lerp(lerp(d(A, x, y), d(B, x - 1, y), u), lerp(d(C, x, y - 1), d(D, x - 1, y - 1), u), v) * 1.5;
  };
  const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += n2(x, y) * a; x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= .5; } return s; };
  const ridge = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { const v = 1 - Math.abs(n2(x, y)); s += v * v * a; x = x * 2.05 + 31.7; y = y * 2.05 + 5.3; a *= .5; } return s; };
  return { n2, fbm, ridge };
})();

/* ---------- Göktürk harfleri: Latin yazıyı sağdan sola Orhun alfabesine çevirir ---------- */
const Runes = (() => {
  const c = n => String.fromCodePoint(0x10C00 + n);
  // Unicode blok sırası (10C00–10C48): a, ı, o, ö, b, d, g, y, k, l, m, n, r, s, t ...
  const M = {
    a: 0x00, e: 0x00, 'ı': 0x03, i: 0x03, o: 0x06, u: 0x06, 'ö': 0x07, 'ü': 0x07,
    b: [0x09, 0x0B], d: [0x11, 0x13], g: [0x0D, 0x0F], 'ğ': [0x0D, 0x0F], y: [0x16, 0x18], j: [0x16, 0x18], k: [0x34, 0x1A], q: [0x34, 0x1A], c: [0x32, 0x32], 'ç': [0x32, 0x32],
    l: [0x1E, 0x20], m: [0x22, 0x22], n: [0x23, 0x24], h: [0x34, 0x1A], p: [0x2F, 0x2F], f: [0x2F, 0x2F], v: [0x09, 0x0B], w: [0x09, 0x0B], r: [0x3A, 0x3C],
    s: [0x3D, 0x3E], 'ş': [0x3F, 0x41], t: [0x43, 0x45], z: [0x14, 0x14], x: [0x34, 0x1A]
  };
  const front = 'eiöü', vowels = 'aeıioöuü';
  return s => {
    s = String(s).toLocaleLowerCase('tr'); let out = '', isF = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]; let near = '';
      for (let d = 0; d < 6 && !near; d++) { if (vowels.includes(s[i + d]) && s[i + d]) near = s[i + d]; else if (i - d >= 0 && vowels.includes(s[i - d])) near = s[i - d]; }
      if (near) isF = front.includes(near);
      const m = M[ch];
      if (m === undefined) { if (ch === ' ') out += ' ⁚ '; continue; }
      if (typeof m === 'number') { if ((ch === 'a' || ch === 'e') && i > 0 && i < s.length - 1) continue; out += c(m); }
      else out += c(m[isF ? 1 : 0]);
    }
    return out;
  };
})();

/* ---------- geometri yığını: parçaları tek çizime toplar ---------- */
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _nm = new THREE.Matrix3();
const _cA = new THREE.Color(), _cB = new THREE.Color();
function trs(o = {}) {
  const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0], s = o.s ?? 1;
  return new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2], o.o || 'XYZ')), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));
}
class GB {
  constructor() { this.pos = []; this.nor = []; this.col = []; this.emi = []; this.uv = []; this.bone = []; this.idx = []; this.tx = []; }
  /** geo ekle. c alt renk, c2 üst renk, e ışıma, bone kemik no, m ek matris, nz tepe gürültüsü, ns küresel normal merkezi,
      tx [katman, u tekrar, v tekrar] boru eşlemesi ya da [katman, 0, ölçek] üç yüzlü eşleme */
  add(geo, o = {}) {
    const m = o.m ? o.m.clone().multiply(trs(o)) : trs(o);
    const P = geo.attributes.position, N = geo.attributes.normal, UV = geo.attributes.uv, base = this.pos.length / 3;
    geo.computeBoundingBox(); const y0 = geo.boundingBox.min.y, yh = Math.max(1e-5, geo.boundingBox.max.y - y0);
    _nm.getNormalMatrix(m); _cA.set(o.c ?? 0xffffff); _cB.set(o.c2 ?? o.c ?? 0xffffff);
    const flip = m.determinant() < 0;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i); const ty = (_v.y - y0) / yh;
      if (o.nz) { const k = 1 + o.nz * Noise.n2(_v.x * (o.nf || 3) + 5.1 + (o.no || 0), _v.y * (o.nf || 3) + _v.z * (o.nf || 3) * 1.7); _v.multiplyScalar(k); }
      _v.applyMatrix4(m); this.pos.push(_v.x, _v.y, _v.z);
      _v2.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize();
      if (o.ns) { _v2.set(_v.x - o.ns[0], _v.y - o.ns[1], _v.z - o.ns[2]).normalize(); }
      this.nor.push(_v2.x, _v2.y, _v2.z);
      const ao = (o.ao === undefined ? .16 : o.ao), sh = 1 - ao * .5 + ao * .5 * _v2.y;
      const j = o.j ? 1 + (hash2(i * 7 + base, 13) - .5) * o.j : 1;
      this.col.push(lerp(_cA.r, _cB.r, ty) * sh * j, lerp(_cA.g, _cB.g, ty) * sh * j, lerp(_cA.b, _cB.b, ty) * sh * j);
      this.emi.push(o.e || 0); this.bone.push(o.bone || 0); if (o.tx) this.tx.push(o.tx[0] + 1, o.tx[1], o.tx[2]); else this.tx.push(0, 0, 0);
      if (UV) this.uv.push(UV.getX(i), UV.getY(i)); else this.uv.push(0, 0);
    }
    const I = geo.index, n = I ? I.count : P.count;
    for (let i = 0; i < n; i += 3) {
      const a = I ? I.getX(i) : i, b = I ? I.getX(i + 1) : i + 1, c = I ? I.getX(i + 2) : i + 2;
      flip ? this.idx.push(base + a, base + c, base + b) : this.idx.push(base + a, base + b, base + c);
    }
    return this;
  }
  build(skin) {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.pos, 3)); g.setAttribute('normal', f(this.nor, 3)); g.setAttribute('color', f(this.col, 3));
    g.setAttribute('emi', f(this.emi, 1)); g.setAttribute('uv', f(this.uv, 2)); if (this.tx.some(x => x)) g.setAttribute('tx', f(this.tx, 3));
    if (skin) {
      const n = this.bone.length, si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4);
      for (let i = 0; i < n; i++) { si[i * 4] = this.bone[i]; sw[i * 4] = 255; }
      g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true));
    }
    g.setIndex(this.pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
/* ilkel kısayolları (önbellekli) */
const _gc = {};
const gk = (k, f) => _gc[k] || (_gc[k] = f());
const sph = (w = 12, h = 9) => gk('s' + w + ',' + h, () => new THREE.SphereGeometry(1, w, h));
const box = () => gk('b', () => new THREE.BoxGeometry(1, 1, 1));
const cyl = (t = 1, b = 1, n = 10, open = false) => gk('c' + [t, b, n, open], () => new THREE.CylinderGeometry(t, b, 1, n, 1, open));
const cone = (n = 8) => gk('k' + n, () => new THREE.ConeGeometry(1, 1, n));
const ico = (d = 0) => gk('i' + d, () => new THREE.IcosahedronGeometry(1, d));
const octa = () => gk('o', () => new THREE.OctahedronGeometry(1, 0));
const torus = (r = .2, n = 20, a = TAU) => gk('t' + [r, n, a], () => new THREE.TorusGeometry(1, r, 6, n, a));
const lathe = (pts, n = 16) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
/** incelen boru: gövde, boynuz, kuyruk, kök */
function tube(pts, r0, r1, seg = 10, rad = 7, prof) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p))), fr = cv.computeFrenetFrames(seg, false);
  const pos = [], nor = [], uv = [], idx = [], c = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg; cv.getPointAt(t, c); const r = prof ? prof(t) : lerp(r0, r1, t), N = fr.normals[i], B = fr.binormals[i];
    for (let j = 0; j <= rad; j++) {
      const a = j / rad * TAU, s = Math.sin(a), k = -Math.cos(a), nx = k * N.x + s * B.x, ny = k * N.y + s * B.y, nz = k * N.z + s * B.z;
      pos.push(c.x + nx * r, c.y + ny * r, c.z + nz * r); nor.push(nx, ny, nz); uv.push(j / rad, t);
      if (i < seg && j < rad) { const a0 = i * (rad + 1) + j, b0 = a0 + rad + 1; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/* ---------- sıkıştırılmış veri ---------- */
/** taban64 -> bayt */
const taban64 = s => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s); const q = atob(s), u = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) u[i] = q.charCodeAt(i); return u; };
/** {veri, sik: ham boy}: zlib ile sıkışmış ya da düz veri -> ArrayBuffer */
async function acVeri(j) {
  const u = taban64(j.veri); if (!j.sik) return u.buffer;
  if (typeof DecompressionStream === 'function') try { return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer(); } catch (e) { }
  return sis(u, j.sik).buffer;
}
/** eski tarayıcılar için küçük açıcı (RFC 1951) */
function sis(s, N) {
  const o = new Uint8Array(N); let p = 2, bb = 0, bn = 0, q = 0; const bit = n => { while (bn < n) { bb |= s[p++] << bn; bn += 8; } const v = bb & ((1 << n) - 1); bb >>>= n; bn -= n; return v; };
  const agac = L => { const c = new Uint16Array(16), of = new Uint16Array(16), y = new Uint16Array(L.length); for (const l of L) c[l]++; c[0] = 0; for (let i = 1; i < 16; i++) of[i] = of[i - 1] + c[i - 1]; for (let i = 0; i < L.length; i++) if (L[i]) y[of[L[i]]++] = i; return { c, y }; };
  const coz = t => { let k = 0, f = 0, ix = 0; for (let l = 1; l < 16; l++) { k |= bit(1); const c = t.c[l]; if (k - c < f) return t.y[ix + k - f]; ix += c; f = (f + c) << 1; k <<= 1; } throw Error(_t('gssrck4', 'sıkışma')); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; let son = 0;
  while (!son) {
    son = bit(1); const t = bit(2); if (!t) { bb = bn = 0; const n = s[p] | s[p + 1] << 8; p += 4; o.set(s.subarray(p, p + n), q); p += n; q += n; continue; } let A, B;
    if (t === 1) { const L = new Uint8Array(288); L.fill(8, 0, 144); L.fill(9, 144, 256); L.fill(7, 256, 280); L.fill(8, 280, 288); A = agac(L); B = agac(new Uint8Array(30).fill(5)); }
    else { const a = bit(5) + 257, b = bit(5) + 1, c = bit(4) + 4, K = new Uint8Array(19); for (let i = 0; i < c; i++) K[S[i]] = bit(3); const T = agac(K), L = new Uint8Array(a + b); for (let i = 0; i < a + b;) { const v = coz(T); if (v < 16) L[i++] = v; else { const w = v === 16 ? L[i - 1] : 0; let n = v === 16 ? 3 + bit(2) : v === 17 ? 3 + bit(3) : 11 + bit(7); while (n--) L[i++] = w; } } A = agac(L.subarray(0, a)); B = agac(L.subarray(a)); }
    for (; ;) { const v = coz(A); if (v === 256) break; if (v < 256) { o[q++] = v; continue; } let n = LB[v - 257] + bit(LE[v - 257]); const d = coz(B), m = DB[d] + bit(d < 4 ? 0 : (d >> 1) - 1); while (n--) { o[q] = o[q - m]; q++; } }
  } return o;
}
/** yalnız değişen yazıyı yazar: aynı yazıyı yeniden yazmak bile sayfayı baştan dizdirir */
const yaz_ = (e, t) => { t = String(t); if (e.textContent !== t) e.textContent = t; };
/** öğe yerleştikten hemen sonra, ekrana çizilmeden önce bir kez çalışır: ölçmek için sayfayı ikinci kez dizdirmez. Gizli öğede görünene dek bekler */
const Yerles = { m: new WeakMap(), o: null, son(e, f) { this.o ||= new ResizeObserver(L => { for (const { target: t } of L) { const f = this.m.get(t); this.m.delete(t); this.o.unobserve(t); f?.(t); } }); this.m.set(e, f); this.o.unobserve(e); this.o.observe(e); } };
