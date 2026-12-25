'use strict';
/* ==================== AKIŞ: oyun ekran kartını beklemez ==================== */
/* İki şey oyunu takar: ekran kartından veri okumak ve o anda gölgelendirici derlemek.
   Okuma önce tampona yazılır, kart işini bitirince alınır. Derleme açılışta topluca başlar;
   oyun sırasında yeni bir tür çıkarsa hazır olana dek çizilmez, kare düşmez. */
const kareSon = () => new Promise(r => { let k = 0; const f = () => { if (!k) { k = 1; r(); } }; requestAnimationFrame(f); setTimeout(f, 90); });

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
  tur(m, sc) { const q = m.material; return (sc === Rn.scene ? 'a' : 's') + q.type + (q.customProgramCacheKey?.() || '') + '|' + q.side + (q.transparent ? 't' : '') + (q.map ? 'm' : '') + (m.isSkinnedMesh ? 'i' : '') + (m.isInstancedMesh ? 'o' : ''); },
  /** bu ağın malzemesi hazır değilse hazır olana dek çizdirme */
  ekle(m) { m.layers.mask = 0; this.L.push({ m, n: 0, e: 0 }); return m; },
  ac(q) { q.m.layers.mask = 1; q.m.onac?.(); },
  /** simge gibi hemen çizilecekler sıradan çıkar */
  birak(o) { const L = []; o.traverse(m => { if (m.isMesh && m.layers.mask === 0) { m.layers.mask = 1; if (m.onac) L.push(m); } }); L.forEach(m => m.onac()); },
  /** her karede, çizim hedefi bağlandıktan sonra: kapıda bekleyenlere bak */
  adim(sc, cam) {
    if (!this.L.length) return; const r = Rn.r; let k = 0;
    this.L = this.L.filter(q => {
      const m = q.m; if (m.layers.mask) return false; let t = m; while (t.parent) t = t.parent; if (t !== sc) { if (t.isScene || ++q.e < 1800) return true; this.ac(q); return false; }
      const a = this.tur(m, sc); if (this.ok.has(a)) { this.ac(q); return false; }
      if (!q.n) { if (k > 1) return true; k++; m.layers.mask = 1; try { r.compile(m, cam, sc); } catch (e) { return false; } m.layers.mask = 0; }
      if (this.hazir(m.material, ++q.n)) { this.ok.add(a); this.ac(q); return false; } return true;
    });
  },
  /** koşut derleme yoksa birkaç kare beklemek yeter: kart arada işini bitirir */
  hazir(q, n) { const P = Rn.r.properties.get(q).currentProgram; if (n > 240) return true; if (!P) return n > 3; if (this.pr.has(P)) return true; const v = Rn.r.extensions.has('KHR_parallel_shader_compile') ? P.isReady() : n > 10; if (v) this.pr.add(P); return v; },
  /** bittiği görülen programlar bir daha beklenmez */
  pr: new WeakSet(),
  /** oyunda çıkabilecek bütün canlı malzemeleri için tek üçgenlik örnekler */
  ornek() {
    const g = new THREE.BufferGeometry(), F = (k, n, T = Float32Array) => g.setAttribute(k, new THREE.BufferAttribute(new T(3 * n), n)); F('position', 3); F('normal', 3); F('uv', 2); F('kd', 1); F('skinIndex', 4, Uint8Array); F('skinWeight', 4); const G = new THREE.Group(), tx = Rn.white, gor = new Set(), t = ad => ({ n: ad, tx, s: 1, nr: tx, h: {} });
    const ek = (q, dep = 1) => { const m = new THREE.SkinnedMesh(g, q), a = this.tur(m, Rn.scene); if (gor.has(a)) { q.dispose(); return; } gor.add(a); const b = new THREE.Bone(); m.add(b); m.bind(new THREE.Skeleton([b]), new THREE.Matrix4()); m.frustumCulled = false; G.add(m); };
    ek(humanMat(t('kt_x'), newU())); ek(yuzMat({ texture: tx })); ek(kirpMat({ texture: tx })); ek(Sac.mat()); ek(Sac.mat({}, 1, 1)); for (const k in KND) { const K = KND[k]; ek(charMat(tx, 1, { pal: K.pal, mt: K.mt, tr: K.tr, bmp: K.bmp, kor: K.kor, don: K.don, side: 1 })); } ek(charMat(tx, 1, { mt: 1, tr: 1, bmp: .05, side: 1 })); ek(ghostMat(1));
    const d = [THREE.BackSide, THREE.DoubleSide].map(s => { const m = depthMat(1 + s * 1e-3); m.side = s; return m; }); for (const q of d) ek(q); const w = new THREE.Mesh(g, charMat(tx, 1, { mt: 1, tr: 1, bmp: .06 })); G.add(w); for (const q of d) G.add(new THREE.Mesh(g, q)); return G;
  },
  /** açılışta: dünyadaki ve örneklerdeki her şeyin derlemesini aynı anda başlat, bitmesini bekle */
  async isit(ms = 9000) {
    const r = Rn.r, e = r.getRenderTarget(), t0 = performance.now(), O = this.O = this.ornek(); r.setRenderTarget(Rn.rt); const A = r.compile(Rn.scene, Rn.cam); for (const q of r.compile(O, Rn.cam, Rn.scene)) A.add(q); r.setRenderTarget(e); this.say = A.size;
    if (r.extensions.has('KHR_parallel_shader_compile')) while (performance.now() - t0 < ms) { let k = 0; for (const q of A) if (r.properties.get(q).currentProgram?.isReady() === false) k++; if (!k) break; await wait(20); } else await wait(60);
    O.traverse(m => { if (m.isMesh) this.ok.add(this.tur(m, Rn.scene)); }); for (const q of A) { const P = r.properties.get(q).currentProgram; if (P) this.pr.add(P); } this.isi = Math.round(performance.now() - t0);
  },
  /** sayfa vitrini aynı malzemeleri başka ışıkla derler: oyun açıldıktan sonra boş karelerde birer birer */
  vitrin() { if (!this.O || !Stage.s && !Stage.init) return; if (!Stage.s) Stage.init(); this.S = this.O.children.filter(m => m.material.type !== 'MeshDepthMaterial'); this.vt = 0; },
  bos(dt) {
    if (!this.S.length || (this.vt -= dt) > 0) return; this.vt = .35; const m = this.S.pop(), r = Rn.r, e = r.getRenderTarget(), sh = r.shadowMap.enabled; r.shadowMap.enabled = false; Stage.srt ||= new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: 4 }); r.setRenderTarget(Stage.srt); try { r.compile(m, Stage.cam, Stage.s); } catch (x) { } r.setRenderTarget(e); r.shadowMap.enabled = sh; if (!this.S.length) { Stage.srt.dispose(); }
  }
};
