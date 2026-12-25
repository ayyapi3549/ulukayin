'use strict';
/* ==================== BÖLGE YAPILARI ====================
   Şehir, bölge, zindan, otağ ve şenlik modelleri paket paket iner (assets/cv_<paket>). Boyları 1 birimdir; s = metre olarak boy.
   Yerleri dünya kurulurken bellidir, çarpışmaları hemen konur; görüntüleri paket inince gelir. */
/** uzaktan görünme ve ayrıntı ayarı */
const YPO = {}; for (const [k, o] of [['agac cam1 cam2 kayin1 kayin2 ardic', { far: 300, d0: 26 }], ['peri1 peri2 peri3 kemer igdir gemi kapi kule1 kurgan obo otag tapinak kok iskelet', { far: 430, d0: 60 }], ['egrelti kaktus cali kutuk', { far: 95, d0: 16 }], ['kaya kaya1 kaya2 kristal mantar balbal1 balbal2 balbal3 donmus tas kafatasi mangal zincir', { far: 210, d0: 24 }]]) for (const e of k.split(' ')) for (const n in YPV) if (n.split('_')[1].replace(/^agac\d$/, 'agac') === e && /^(bozkir|orman|vadi|ayaz|esik|anit|dunya)_/.test(n)) YPO[n] = o;
/* sarı çıkan iki kaya yapısı vadinin pembemsi taşına uyar */
for (const [n, renk] of [['vadi_kemer', [.95, .74, 1.3]], ['vadi_peri3', [.98, .80, 1.22]]]) if (YPO[n]) YPO[n] = Object.assign({}, YPO[n], { renk });
const Yapi = {
  p: {}, mt: {}, bek: {},
  /** ışıma gücü: kor, lav ve billur olan paketler */
  ISI: { ayaz: .55, esik: 1.15, zindan_demir: 1.3, zindan_tas: 1.1, zindan_ayaz: .8, bozkir: .5, orman: .55, senlik: .9, efsun: .35, sehir_c: .8, sehir_b: .8, gizli: .5, otag: .8 },
  var: n => !!YPV[n], pk: n => YPV[n][0], bb: n => YPV[n][1], cr: n => YPV[n][2],
  /** paketi indirir; bir kez */
  ac(k) {
    return this.p[k] ||= (async () => {
      let e; for (let i = 0; i < 4; i++) { try {
        const low = Mdl.qi === 0, [j, tx] = await Promise.all([fetch('assets/cv_' + k + '.json').then(r => { if (!r.ok) throw Error('cv_' + k + ' ' + r.status); return r.json(); }), dokuAc('assets/cv_' + k + '.webp', low ? 1024 : 2048, { an: low ? 1 : 4, etc: 1 })]), b = await acVeri(j);
        for (const n in j.m) Cvr.t[n] = Object.assign(j.m[n], { b_: b, pk: k }); this.mt[k] = Object.assign(charMat(tx, 1, { mt: 1, tr: 1, bmp: .05, gem: this.ISI[k] || .03 }), { name: 'cv_' + k }); const L = this.bek[k]; delete this.bek[k]; this.acik = (this.acik || 0) + 1; L?.forEach(f => { try { f(); } catch (x) { console.warn('yapi', k, x); } }); return 1;
      } catch (x) { e = x; await new Promise(r => setTimeout(r, 1500 * (i + 1))); } } delete this.p[k]; console.warn('yapi', e?.message); return 0;
    })();
  },
  /** paket inmişse hemen, inmemişse inince çalıştırır */
  ince(n, f, iste = 1) { const k = YPV[n] ? this.pk(n) : n; if (this.mt[k]) return f(); (this.bek[k] ||= []).push(f); if (iste) this.ac(k); },
  mat(n) { return this.mt[this.pk(n)]; },
  /** tek yapı: {p, a | r, s, lod, d, gol}; tutacağı hemen döner */
  koy(sc, n, o, iste = 1) { const g = new THREE.Group(); sc.add(g); this.ince(n, () => { if (g.gitti) return; Cvr.koy(g, n, Object.assign({ mat: o.renk ? this.renkmat(n, o.renk) : o.isi ? this.isimat(n, o.isi) : this.mat(n) }, o)); g.hazir?.(g.children[0]); }, iste); return g; },
  /** taşınan ya da geçici yapı: tutacağın kendisi konumlanır, uzaklık listesine girmez */
  al(sc, n, s, o = {}) { return this.koy(sc, n, Object.assign({ p: [0, 0, 0], a: 0, s, lod: 0 }, o)); },
  /** doğrusal köprü ya da iskele: üstünden yürünür */
  guverte(x, y, z, a, u, v, f) { const c = Math.cos(a), q = Math.sin(a); return { h: (X, Z) => { const dx = X - x, dz = Z - z, k = dx * c - dz * q, w = dx * q + dz * c; return Math.abs(k) > u || Math.abs(w) > v ? -99 : y + f(k / u, w / v); } }; },
  yeniMat(n, e) { return charMat(this.mt[this.pk(n)].map, 1, { mt: 1, tr: 1, bmp: .05, gem: e }); },
  renkmat(n, r) { const k = this.pk(n); return (this.im ||= {})[k + r] ||= (() => { const m = this.yeniMat(n, .06); m.color.setRGB(...r); return m; })(); },
  isimat(n, e) { const k = this.pk(n); return (this.im ||= {})[k + e] ||= charMat(this.mt[k].map, 1, { mt: 1, tr: 1, bmp: .05, gem: e }); },
  /** çok sayıda aynı yapı: ağaç, kaya, balbal… */
  tarla(n, ms, o = {}) { this.ince(n, () => { const L = Cvr.lod(n); Orman.ekle(n, ms, [{ g: [L[0], L[1] || L[0]], m: o.renk ? this.renkmat(n, o.renk) : this.mat(n), gol: o.gol !== 0 }], { gol: o.gol !== 0, far: o.far || 260, d0: o.d0 || 30 }); }, 0); },
  /** çarpışma: gövde silindiri ya da kemerin iki ayağı */
  engel(n, x, y, z, s, a = 0, o = {}) {
    const [, b, c] = YPV[n]; if (o.kemer) { const w = b[3] * s * o.kemer, r = (o.kr || .2) * s; for (const e of [-1, 1]) COL.add(x + Math.cos(a) * w * e, z - Math.sin(a) * w * e, r, y + s * .8); return; }
    if (o.kutu) { const w = b[3] * s, d = b[5] * s, r = Math.min(w, d) * .92, L = Math.max(w, d) - r, k = Math.max(1, Math.ceil(L / r)), yn = w > d ? [Math.cos(a), -Math.sin(a)] : [Math.sin(a), Math.cos(a)]; for (let i = -k; i <= k; i++) COL.add(x + yn[0] * L * i / k, z + yn[1] * L * i / k, r, y + b[4] * s * (o.kutu === 1 ? 1 : o.kutu)); return; }
    COL.add(x, z, (o.cr || c) * s, y + b[4] * s);
  },
  /** çadır damı */
  dam(n, x, y, z, s) { const [, b, , p] = YPV[n], R = b[3] * s, K = p.length; return { h: (a, c) => { const d = dist2(a, c, x, z) / R * K; if (d >= K - 1.2) return -99; const i = Math.floor(d); return y + s * Math.min(.9, lerp(p[i], p[Math.min(K - 1, i + 1)], d - i)); } }; },
  /** oyun açıldıktan sonra bölge paketleri sırayla iner */
  async sirayla() { for (const k of ['bozkir', 'orman', 'ayaz', 'senlik', 'gizli', 'kaplumba', 'yaban', 'efsun']) { await new Promise(r => setTimeout(r, 600)); if (this.bek[k]) await this.ac(k); } }
};
