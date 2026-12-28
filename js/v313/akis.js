'use strict';
/* ==================== AKIŞ: oyun ekran kartını beklemez ==================== */
/* İki şey oyunu takar: ekran kartından veri okumak ve o anda gölgelendirici derlemek.
   Okuma önce tampona yazılır, kart işini bitirince alınır. Derleme açılışta topluca başlar;
   oyun sırasında yeni bir tür çıkarsa hazır olana dek çizilmez, kare düşmez. */
const kareSon = () => new Promise(r => { let k = 0; const f = () => { if (!k) { k = 1; r(); } }; requestAnimationFrame(f); setTimeout(f, 90); });

/* ---------- dilim: uzun hesaplar karelere bölünür ---------- */
const Dilim = {
  L: [], on: 0,
  /** g: üreteç; yield yazan her yerde ara verilebilir. Oyunda kare başına en çok 4 ms çalışır */
  kos(g) { return new Promise((ok, no) => { this.L.push({ g, ok, no }); if (!this.on) { this.on = 1; this.don(); } }); },
  async don() { while (this.L.length) { await kareSon(); this.pay(typeof G === 'object' && G.started ? 4 : 12); } this.on = 0; },
  pay(ms) { const t = performance.now(); while (this.L.length && performance.now() - t < ms) { const q = this.L[0]; let r; try { r = q.g.next(); } catch (e) { this.L.shift(); q.no(e); continue; } if (r.done) { const i = this.L.indexOf(q); if (i >= 0) this.L.splice(i, 1); q.ok(r.value); } } },
  /** beklemeden sonuna kadar */
  bitir(g) { let r; do r = g.next(); while (!r.done); return r.value; }
};
/* ---------- işçi: resim küçültme ve veri açma başka çekirdekte yapılır ---------- */
/* Sayfa buna izin vermezse ya da işçi yanıtlamazsa aynı iş ana kolda yapılır; oyun hiçbir şey fark etmez. */
// WebP başlığı yeterliyse tarayıcıdan doğrudan hedef boyu iste. Böylece
// küçültme için JS katmanına ikinci, tam boy bir ImageBitmap taşınmaz.
// İşçi ve ana iş parçacığı aynı kodu kullanır.
async function akisResim(b, max, etc) {
  const O = { colorSpaceConversion: 'none', premultiplyAlpha: 'none' };
  const boy = (w, h) => ({
    ...O, resizeWidth: max, resizeQuality: 'high',
    resizeHeight: etc ? Math.max(4, Math.round(h * max / w / 4) * 4) : Math.max(1, Math.round(h * max / w))
  });
  if (max && b.size >= 30) try {
    const a = new DataView(await b.slice(0, 30).arrayBuffer());
    let w = 0, h = 0;
    if (a.getUint32(0) === 0x52494646 && a.getUint32(8) === 0x57454250) {
      switch (a.getUint32(12)) {
        case 0x56503820: // VP8
          if ((a.getUint32(22) & 0xffffff) === 0x9d012a) {
            w = a.getUint16(26, true) & 16383; h = a.getUint16(28, true) & 16383;
          }
          break;
        case 0x5650384c: // VP8L
          if (a.getUint8(20) === 47) {
            const v = a.getUint32(21, true);
            w = (v & 16383) + 1; h = ((v >>> 14) & 16383) + 1;
          }
          break;
        case 0x56503858: // VP8X
          w = (a.getUint32(24, true) & 0xffffff) + 1; h = (a.getUint32(26, true) >>> 8) + 1;
      }
    }
    if (w > max && h && h <= 16384 && w <= 16384) {
      const opt = boy(w, h), im = await createImageBitmap(b, opt);
      if (im.width === max && im.height === opt.resizeHeight) return im;
      im.close?.();
    }
  } catch (e) { /* WebView doğrudan küçültmeyi desteklemiyorsa iki adımı kullan. */ }
  const im = await createImageBitmap(b, O);
  if (max && im.width > max) {
    const opt = boy(im.width, im.height);
    try {
      const q = await createImageBitmap(im, opt);
      if (q.width === max && q.height === opt.resizeHeight) { im.close?.(); return q; }
      q.close?.();
    } catch (e) { /* Eski tarayıcılarda özgün boyu koru. */ }
  }
  return im;
}
const Isci = {
  w: null, n: 0, B: new Map(), yok: 0,
  kod() {
    const f = async (e, sis) => {
      const { id, t, b, max, etc } = e.data; try {
        if (t === 'resim') {
          const im = await akisResim(b, max, etc);
          try { postMessage({ id, v: im }, [im]); } catch (x) { im.close?.(); throw x; }
        } else {
          const j = JSON.parse(await b.text()); let u; if (Uint8Array.fromBase64) u = Uint8Array.fromBase64(j.veri); else { const q = atob(j.veri); u = new Uint8Array(q.length); for (let i = 0; i < q.length; i++) u[i] = q.charCodeAt(i); } j.veri = null; let h = u.buffer;
          if (j.sik) { h = null; if (typeof DecompressionStream === 'function') try { h = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer(); } catch (x) { h = null; } h ||= sis(u, j.sik).buffer; } j.ham = h; postMessage({ id, v: j }, [h]);
        }
      } catch (x) { postMessage({ id, e: String(x?.message || x) }); }
    };
    return `'use strict';${sis.toString()}\n${akisResim.toString()}\nconst f_=${f.toString()};onmessage=e=>f_(e,sis);`;
  },
  ac() {
    if (this.w || this.yok) return this.w;
    let url;
    try {
      url = URL.createObjectURL(new Blob([this.kod()], { type: 'text/javascript' }));
      const w = new Worker(url);
      w.onmessage = e => { const q = this.B.get(e.data.id); if (!q) { e.data.v?.close?.(); return; } this.B.delete(e.data.id); clearTimeout(q.z); this.iyi = 1; e.data.e ? q.no(Error(e.data.e)) : q.ok(e.data.v); }; w.onerror = e => { e.preventDefault?.(); this.kapat(); }; this.w = w;
    } catch (e) { this.yok = 1; } finally { if (url) URL.revokeObjectURL(url); }
    return this.w;
  },
  kapat() { this.yok = 1; try { this.w?.terminate(); } catch (e) { } this.w = null; const L = [...this.B.values()]; this.B.clear(); for (const q of L) { clearTimeout(q.z); q.no(Error('isci')); } },
  is(o) { const w = this.ac(); if (!w) return Promise.reject(Error('isci')); return new Promise((ok, no) => { const id = ++this.n; this.B.set(id, { ok, no, z: setTimeout(() => { if (this.B.has(id)) this.kapat(); }, this.iyi ? 20000 : 6000) }); try { w.postMessage(Object.assign({ id }, o)); } catch (e) { clearTimeout(this.B.get(id)?.z); this.B.delete(id); no(e); } }); },
  /** resim → ImageBitmap, en çok max geniş */
  async resim(b, max, etc) {
    try { return await this.is({ t: 'resim', b, max, etc }); } catch (e) { }
    return akisResim(b, max, etc);
  },
  /** {…, veri} dosyası → {…, ham: ArrayBuffer} */
  async veri(u) { const b = await fetch(u).then(r => { if (!r.ok) throw Error(u + ' ' + r.status); return r.blob(); }); try { return await this.is({ t: 'veri', b }); } catch (e) { } const j = JSON.parse(await b.text()); j.ham = await acVeri(j); j.veri = null; return j; }
};
/* ---------- yükleme sırası: ekran kartına bir karede tek büyük iş gider ---------- */
const Yuk = {
  s: Promise.resolve(),
  sira(f) {
    const p = this.s.then(async () => { if (typeof G === 'object' && G.started) await kareSon(); return f(); });
    // Son dokuyu sıranın içinde saklama. Hatalı iş de sonraki işleri engellemesin.
    this.s = p.then(() => {}, () => {});
    return p;
  },
  doku(t) { return this.sira(() => { try { Rn.r.initTexture(t); } catch (e) { } return t; }).catch(() => t); }
};
/* three, iskeletli ağın küresini her yeni ağda bütün köşeleri kemiklerle çarparak ölçer (telefonda 20-60 ms). Seyrek örnek yeter, payı bırakılır. */
THREE.SkinnedMesh.prototype.computeBoundingSphere = function () { const s = this.boundingSphere ||= new THREE.Sphere(), n = this.geometry.getAttribute('position').count, k = Math.max(1, n / 48 | 0), v = new THREE.Vector3(); s.makeEmpty(); for (let i = 0; i < n; i += k) { this.getVertexPosition(i, v); s.expandByPoint(v); } s.radius *= 1.15; };

const Geri = {
  /** hedeften okur; L: [x, y, en, boy] parçaları. Sırayla dizilmiş baytları döner */
  async oku(rt, L) {
    const r = Rn.r, gl = r.getContext(), o = []; let n = 0; for (const q of L) { o.push(n); n += q[2] * q[3] * 4; }
    /* tampondan okuyamayan bir kart çıkarsa eski yola döner: beklenir ama görüntü eksik kalmaz */
    const duz = () => { const d = new Uint8Array(n), e = r.getRenderTarget(); r.setRenderTarget(rt); L.forEach((q, i) => gl.readPixels(q[0], q[1], q[2], q[3], gl.RGBA, gl.UNSIGNED_BYTE, d, o[i])); r.setRenderTarget(e); return d; }, bol = d => o.map((k, i) => d.subarray(k, k + L[i][2] * L[i][3] * 4)); if (this.bozuk) return bol(duz());
    const b = gl.createBuffer(), e = r.getRenderTarget(); r.setRenderTarget(rt); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, n, gl.STREAM_READ); L.forEach((q, i) => gl.readPixels(q[0], q[1], q[2], q[3], gl.RGBA, gl.UNSIGNED_BYTE, o[i])); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); r.setRenderTarget(e);
    for (let i = 0; f && i < 2500; i++) { await new Promise(q => setTimeout(q, 4)); const s = gl.clientWaitSync(f, 0, 0); if (s !== gl.TIMEOUT_EXPIRED) break; }
    if (f) gl.deleteSync(f); const d = new Uint8Array(n); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, d); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteBuffer(b); if (!d.some(v => v)) { const y = duz(); if (y.some(v => v)) { this.bozuk = 1; return bol(y); } } return bol(d);
  }
};

const Derle = {
  /** hazır olduğu bilinen türler, sıradaki ağlar, sonra derlenecekler */
  ok: new Set(), L: [], S: [], fr: 0,
  tur(m, sc) { const q = m.material, A = m.geometry?.attributes; return (sc === Rn.scene ? 'a' : 's') + q.type + (q.customProgramCacheKey?.() || '') + (q.isShaderMaterial ? q.vertexShader.length + '.' + hashStr(q.fragmentShader) : '') + '|' + q.side + (q.transparent ? 't' : '') + (q.map ? 'm' : '') + (q.normalMap ? 'n' : '') + (q.alphaMap ? 'a' : '') + (q.emissiveMap ? 'e' : '') + (q.alphaTest > 0 ? 'k' : '') + (q.fog ? 'f' : '') + (q.vertexColors ? A?.color?.itemSize || 0 : '') + (q.flatShading ? 'd' : '') + (q.blending === 1 ? '' : 'b') + (q.toneMapped ? '' : 'h') + (m.isSkinnedMesh ? 'i' : '') + (m.isInstancedMesh ? m.instanceColor ? 'O' : 'o' : ''); },
  /** bu ağın malzemesi hazır değilse hazır olana dek çizdirme */
  ekle(m) { const k = m.layers.mask || 1; m.layers.mask = 0; this.L.push({ m, k, n: 0, e: 0 }); return m; },
  /** sahneye sonradan eklenenler: türü daha önce derlenmediyse sıraya girer, hazır olunca görünür. Hiçbir şey ilk çizildiği karede derlenmez */
  Y: [], hz: 0,
  yeni(sc) {
    if (!this.Y.length) return; const L = []; for (const q of this.Y) { let t = q.o; while (t.parent) t = t.parent; if (t !== sc) { if (++q.n < 4) L.push(q); continue; } q.o.traverse(m => { const M = m.material; if (!M || Array.isArray(M) || !m.layers.mask || Rn.r.properties.get(M).currentProgram) return; if (!this.ok.has(this.tur(m, sc))) this.ekle(m); }); } this.Y = L;
  },
  ac(q) { q.m.layers.mask = q.k; q.m.onac?.(); },
  /** simge gibi hemen çizilecekler sıradan çıkar */
  birak(o) { const L = []; o.traverse(m => { if (m.isMesh && m.layers.mask === 0) { m.layers.mask = 1; if (m.onac) L.push(m); } }); L.forEach(m => m.onac()); },
  /** her karede, çizim hedefi bağlandıktan sonra: kapıda bekleyenlere bak */
  adim(sc, cam) {
    this.yeni(sc); if (!this.L.length) return; const r = Rn.r; let k = 0;
    this.L = this.L.filter(q => {
      const m = q.m; if (m.layers.mask) return false; let t = m; while (t.parent) t = t.parent; if (t !== sc) { if (t.isScene || ++q.e < 1800) return true; this.ac(q); return false; }
      const a = this.tur(m, sc); if (this.ok.has(a)) { this.ac(q); return false; }
      if (!q.n) { if (k > 0) return true; k++; m.layers.mask = 1; try { r.compile(m, cam, sc); } catch (e) { return false; } m.layers.mask = 0; }
      if (this.hazir(m.material, ++q.n)) { this.ok.add(a); this.ac(q); return false; } return true;
    });
  },
  /** koşut derleme yoksa birkaç kare beklemek yeter: kart arada işini bitirir */
  hazir(q, n) { const P = Rn.r.properties.get(q).currentProgram; if (n > 900) return true; if (!P) return n > 3; if (this.pr.has(P)) return true; const v = Rn.r.extensions.has('KHR_parallel_shader_compile') ? P.isReady() : n > 10; if (v) this.pr.add(P); return v; },
  /** bittiği görülen programlar bir daha beklenmez */
  pr: new WeakSet(),
  /** oyunda çıkabilecek bütün canlı malzemeleri için tek üçgenlik örnekler */
  ornek() {
    const g = new THREE.BufferGeometry(), F = (k, n, T = Float32Array) => g.setAttribute(k, new THREE.BufferAttribute(new T(3 * n), n)); F('position', 3); F('normal', 3); F('uv', 2); F('kd', 1); F('skinIndex', 4, Uint8Array); F('skinWeight', 4); const G = new THREE.Group(), tx = Rn.white, gor = new Set(), t = ad => ({ n: ad, tx, s: 1, nr: tx, h: {} });
    const ek = (q, dep = 1) => { const m = new THREE.SkinnedMesh(g, q), a = this.tur(m, Rn.scene); if (gor.has(a)) { q.dispose(); return; } gor.add(a); const b = new THREE.Bone(); m.add(b); m.bind(new THREE.Skeleton([b]), new THREE.Matrix4()); m.frustumCulled = false; G.add(m); };
    ek(humanMat(t('kt_x'), newU())); ek(yuzMat({ texture: tx })); ek(kirpMat({ texture: tx })); ek(Sac.mat()); ek(Sac.mat({}, 1, 1)); for (const k in KND) { const K = KND[k]; ek(charMat(tx, 1, { pal: K.pal, dus: K.dus, mt: K.mt, tr: K.tr, bmp: K.bmp, kor: K.kor, don: K.don, ren: K.ren, side: 1 })); } ek(charMat(tx, 1, { pal: 1, side: 1 })); ek(charMat(tx, 1, { mt: 1, tr: 1, bmp: .05, side: 1 })); ek(charMat(tx, 1, { mt: 1, tr: 1, bmp: .05, ye: 1, side: 1 })); ek(charMat(tx, 1, { mt: 1, tr: 1, bmp: .03, kn: ['#fff', '#fff'], side: 1 })); ek(ghostMat(1));
    const d = [THREE.BackSide, THREE.DoubleSide].map(s => { const m = depthMat(1 + s * 1e-3); m.side = s; return m; }); for (const q of d) ek(q); const w = new THREE.Mesh(g, charMat(tx, 1, { mt: 1, tr: 1, bmp: .06 })); G.add(w); for (const q of d) G.add(new THREE.Mesh(g, q)); return G;
  },
  /** açılışta: dünyadaki ve örneklerdeki her şeyin derlemesini aynı anda başlat, bitmesini bekle */
  async isit(ms = 9000) {
    const r = Rn.r, e = r.getRenderTarget(), t0 = performance.now(), O = this.O = this.ornek(); /* yüz ve saç ortam ışığını kullanır: ışık kurulmadan derlenirse oyunda bir daha derlenir */ World.envStep(World.timeNow()); World._et = undefined; Kes.kur(); /* savaş efektleri de burada */ Fx.isit?.(V3(0, -400, 0)); if (!Stage.s) Stage.init(); if (!Icon.s) Icon.init(); r.setRenderTarget(Rn.rt); const A = r.compile(Rn.scene, Rn.cam); for (const q of r.compile(O, Rn.cam, Rn.scene)) A.add(q); r.setRenderTarget(Icon.rt); { const sh = r.shadowMap.enabled; r.shadowMap.enabled = false; for (const q of r.compile(Stage.s, Stage.cam)) A.add(q); r.shadowMap.enabled = sh; } r.setRenderTarget(e); this.say = A.size;
    if (r.extensions.has('KHR_parallel_shader_compile')) while (performance.now() - t0 < ms) { let k = 0; for (const q of A) if (r.properties.get(q).currentProgram?.isReady() === false) k++; if (!k) break; await wait(20); } else await wait(60);
    { /* gölge türleri de yükleme perdesinin arkasında derlenir: örnekler bir kare boyunca gerçekten çizilir (tek nokta, görünmez) */
      const D = O.children.filter(m => m.material.type === 'MeshDepthMaterial'); for (const m of O.children) { m.castShadow = true; if (/^(human|char)/.test(m.material.customProgramCacheKey?.() || '')) m.customDepthMaterial = depthMat(1); } for (const m of D) m.visible = false; /* her ağaç ve kaya türünün gölgesi de: yoksa ilk göründüğü an derlenir, oyun takılır */ for (const T of Orman.tur) for (const p of T.P) for (const im of p) if (im.gol) { im.count = Math.max(1, im.count); im.gs = 1; im.visible = im.castShadow = true; } Orman.fr = 99; Rn.scene.add(O); try { r.shadowMap.needsUpdate = true; Rn.render(.016); } catch (x) { console.warn('isit', x); } Rn.scene.remove(O); for (const m of D) m.visible = true; }
    for (const s of [O, Rn.scene]) s.traverse(m => { if (m.material && !Array.isArray(m.material)) this.ok.add(this.tur(m, Rn.scene)); }); this.hz = 1; for (const q of A) { const P = r.properties.get(q).currentProgram; if (P) this.pr.add(P); } this.isi = Math.round(performance.now() - t0);
  },
  /** sayfa vitrini aynı malzemeleri başka ışıkla derler: oyun açıldıktan sonra boş karelerde birer birer */
  vitrin() { if (!this.O || !Stage.s && !Stage.init) return; if (!Stage.s) Stage.init(); this.S = this.O.children.filter(m => m.material.type !== 'MeshDepthMaterial').reverse(); /* önce kahraman */ this.vt = 0; },
  bos(dt) {
    if (!this.vk && (this.vb = (this.vb || 0) + dt) > 3) { this.vk = 1; this.vitrin(); }
    if (!this.S.length || (this.vt -= dt) > 0) return; this.vt = .35; const m = this.S.pop(), r = Rn.r, e = r.getRenderTarget(), sh = r.shadowMap.enabled; r.shadowMap.enabled = false; Stage.srt ||= new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: 4 }); r.setRenderTarget(Stage.srt); try { r.compile(m, Stage.cam, Stage.s); } catch (x) { } r.setRenderTarget(e); r.shadowMap.enabled = sh; if (!this.S.length) { Stage.srt.dispose(); }
  }
};
{
  /* Aynı türden son malzeme atılınca three programı da siler, sonra aynısını yeniden derler (menüyü her açışta takılma). Her programın ilk malzemesi saklanır. */
  const at = THREE.Material.prototype.dispose, T = new Set(); THREE.Material.prototype.dispose = function () { const P = typeof Rn === 'object' && Rn.r?.properties.get(this).programs; if (P) { let y = 0; for (const q of P.values()) if (!T.has(q.id)) { T.add(q.id); y = 1; } if (y) return; } at.call(this); };
  const ek = THREE.Object3D.prototype.add; THREE.Object3D.prototype.add = function (o) { if (arguments.length > 1) { for (let i = 0; i < arguments.length; i++) this.add(arguments[i]); return this; } if (Derle.hz && o && !o.isBone && !o.isLight) Derle.Y.push({ o, n: 0 }); return ek.call(this, o); };
}
