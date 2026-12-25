'use strict';
/* ==================== BAŞ: seçilen yüz ve saç gövdeye takılır ==================== */
/* Gövde modellerinin kendi başı (yüz, saç, miğfer) baş kemiğine bağlı üçgenlerdir. Görünüş kodu olan kahramanda bunlar gizlenir,
   yerine Yuz ağı ve Sac modeli aynı iskelete takılır. Miğferi göster seçiliyse gövdenin kendi başı kalır. */
/* gövde: burun ucunun z yeri (mm); y: baş kemiğinden yukarı kayma (mm, yoksa 88) */
const BSZ = {yayci_f:92,alp:95,alp2:120,alp2_f:105,alp3:70,alp3_f:103,alp4:84,alp4_f:119,alp5:127,alp5_f:129,alp_f:95,altay:116,altay_f:144,ayhan:60,ayhan_f:77,boru:51,boru2:57,boru2_f:131,boru3:76,boru3_f:122,boru4:79,boru4_f:103,boru5:83,boru5_f:123,boru_f:95,bozkurt:58,bozkurt_f:100,buz:115,buz_f:98,ejder:79,gece:60,gece_f:136,gm:105,gm_f:261,gok:71,gok_f:72,kam:143,kam2:91,kam2_f:119,kam3:82,kam3_f:121,kam4:43,kam4_f:80,kam5:155,kam5_f:87,kam_f:112,kizil:79,kizil_f:128,nardugan:72,nardugan_f:90,nevruz:98,nevruz_f:46,simurg:77,simurg_f:121,yagmur:40,yagmur_f:50,yayci:73,yayci2:91,yayci2_f:125,yayci3:110,yayci3_f:89,yayci4:99,yayci4_f:105,yayci5:63,yayci5_f:119}, BSY = { boru: 70, altay: 76, bozkurt: 74, ejder: 80 }, BSK = new Set(['buz', 'ejder', 'gece', 'buz_f', 'gece_f']);
const Bas = {
  g0: {}, rt: new Map(),
  /** seçilen boyanın dokusu; aynı görünüş paylaşılır */
  doku(k, y, g, S) { let q = this.rt.get(k); if (!q) { q = { n: 0, t: Yuz.boya(y, g, null, S) }; this.rt.set(k, q); } q.n++; q.b = 0; if (this.rt.size > 8) for (const [a, x] of this.rt) if (!x.n && x !== q) { x.t.dispose(); this.rt.delete(a); break; } return q; },
  /** h: Human; o.yz görünüş kodu. Yüz ve saç inene dek gövdenin kendi başı durur */
  tak(h) {
    const o = h.o, nm = h.name.slice(3); if (!o.yz || o.npc || o.mig || !(nm in BSZ)) return; if (!Yuz.t || !Sac.t) { Promise.all([Yuz.load(), Sac.load()]).then(([a, b]) => { if (a && !h.gone && h.mesh) this.tak(h); }); return; }
    const g = o.body ? 1 : 0, y = Yuz.oku(o.yz, g); if (!y) return; this.ayir(h); const J = h.jI, B = h.J, hb = B[J.head][2], s = g ? 1.10 : 1.15, bz = BSZ[nm] / 1000 - .129 * s, by = hb[1] + (BSY[nm] ?? 88) / 1000, sk = h.mesh.skeleton, U_ = () => ({ uFlash: h.u.uFlash, uDis: h.u.uDis, uTint: h.u.uTint, uFC: h.u.uFC });
    h.govG ||= h.geos; const bz_ = this.yok(h.tp, h.govG, h.name + (o.helm ?? ''), nm);
    const yer = h.yer = { o: [0, by, bz], s, I: [J.head, J.neck, J.chest], S: [J.head, J.neck, J.chest, J.chest] }, q = h.bsQ = this.doku(this.ak(o.yz, g), y, g, this.S(o)), kur = (G, mt) => { const m = new THREE.SkinnedMesh(G[0], mt); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.bg = G; this.ayr(m, h.lod); h.mesh.add(m); Derle.ekle(m); return m; }, ym = yuzMat(q.t, U_()); ym.envMapIntensity = .8;
    { const c = Yuz.renk(SACR, y.s1); ym.userData.uni.uDr.value.set(...(y.sm ? [c.r * .5, c.g * .5, c.b * .5, .97] : [c.r, c.g, c.b, .34])); } h.yb = [kur(Yuz.geo(y, g, yer), ym)]; if (y.sm) { const G = Sac.geo(y, g, yer); if (G) { const sm = Sac.renk(Sac.mat(U_()), y); sm.envMapIntensity = .8; h.yb.push(kur(G, sm)); } } if (h.u.uTen) { h.u.uTen.value.copy(Yuz.renk(TEN, y.tn)); h.u.uTk.value = h.name === 'kt_alp_f' ? 2 : 1; h.u.uSr.value.copy(Yuz.renk(SACR, y.s2 ? y.s2 - 1 : y.s1)); }
    const L = h.yb, gec = () => { if (h.yb !== L || L.some(m => !m.layers.mask)) return; this.at(h.ybE); h.ybE = null; h.geos = bz_; h.mesh.geometry = bz_[Math.min(h.lod, bz_.length - 1)]; }; for (const m of L) m.onac = gec; gec();
  },
  /** yeni baş çizilmeye hazır olana dek eskisi ekranda kalır, kahraman bir an bile başsız görünmez */
  ayir(h) { const L = h.yb; if (!L) return; const E = { L, q: h.bsQ }; h.yb = h.bsQ = null; if (h.ybE || L.some(m => !m.layers.mask)) this.at(E); else h.ybE = E; },
  at(E) { if (!E) return; for (const m of E.L) { m.removeFromParent(); m.bg.forEach(g => g.dispose()); m.material.dispose(); } if (E.q) E.q.n--; },
  /** simge ve vitrin ışığı güçlüdür: ten ve saç biraz kısılır */
  kis(h, k = .80) { if (h.yb) h.yb.forEach((m, i) => { m.material.color.setScalar(i ? .92 : k); m.material.envMapIntensity = i ? .6 : .42; }); },
  /** uzakta başın ayrıntısı seçilmez: kaba dizin, gölgesiz çizim */
  ayr(m, l) { const G = m.bg; if (l > 1) { const k = l > 2 ? 3 : 2; if (!G[k]) { for (let i = 2; i < k; i++) G[i] ||= paylas(G[1], seyrelt(G[1], .026)); G[k] ||= paylas(G[1], seyrelt(G[1], k > 2 ? .055 : .026)); } m.geometry = G[k]; } else m.geometry = G[l > 0 ? 1 : 0]; m.castShadow = !(l > 1); },
  /** boya anahtarı: kaydırıcılar dokuyu değiştirmez */
  S: o => !G.started || UI.cur || o.yz === G.S?.yz ? 1024 : 512, ak(k, g) { return g + k.slice(YKAY.length) + this.S({ yz: k }); },
  /** düzenlerken: yalnız boya değiştiyse ağ yeniden kurulmaz, aynı dokuya çizilir */
  guncel(h, kod) {
    const e = h.o.yz && Yuz.oku(h.o.yz, h.o.body), y = Yuz.oku(kod, h.o.body); if (!y) return; const g = h.o.body ? 1 : 0; h.o.yz = kod; if (!h.ready || !Yuz.t) return; if (!h.yb || !e) { this.tak(h); return; } const ag = e.sm !== y.sm || YKAY.some(k => e['_' + k] !== y['_' + k]), k = this.ak(kod, g), q = h.bsQ;
    if (!this.rt.has(k) && q.n === 1) { for (const [a, x] of this.rt) if (x === q) this.rt.delete(a); Yuz.boya(y, g, q.t); this.rt.set(k, q); } if (ag) { this.tak(h); return; }
    if (this.rt.get(k) !== q) { this.tak(h); return; } const c = Yuz.renk(SACR, y.s1); h.yb[0].material.userData.uni.uDr.value.set(...(y.sm ? [c.r * .5, c.g * .5, c.b * .5, .97] : [c.r, c.g, c.b, .34])); if (h.yb[1]) Sac.renk(h.yb[1].material, y); if (h.u.uTen) { h.u.uTen.value.copy(Yuz.renk(TEN, y.tn)); h.u.uSr.value.copy(Yuz.renk(SACR, y.s2 ? y.s2 - 1 : y.s1)); }
  },
  cikar(h) { this.at(h.ybE); if (h.yb) this.at({ L: h.yb, q: h.bsQ }); h.yb = h.ybE = h.bsQ = null; },
  /** gövdenin başsız geometrileri (dizinler süzülür, köşeler ortaktır) */
  yok(t, gs, key, nm, o = {}) { const bz = (BSZ[nm] ?? 100) / 1000 - .175;
    if (this.g0[key]) return this.g0[key]; const hi = t.h.bones.findIndex(b => b[0] === 'head'), ni = t.h.bones.findIndex(b => b[0] === 'neck'), h1 = t.h.bones.findIndex(b => b[0] === 'h1'), h2 = t.h.bones.findIndex(b => b[0] === 'h2'), hb = t.h.bones[hi][2], es = o.e ?? .5, S = t.s;
    return this.g0[key] = gs.map(g => { const A = g.attributes, n = A.position.count, si = A.skinIndex, sw = A.skinWeight, k = new Uint8Array(n); for (let i = 0; i < n; i++) { let w = 0; for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c); if (j === hi || j === h1 || j === h2) w += sw.getComponent(i, c); else if (j === ni) w += sw.getComponent(i, c) * (o.n ?? .5); } const y = A.position.getY(i) * S, x = A.position.getX(i) * S, z = A.position.getZ(i) * S - bz; k[i] = w > es && y > hb[1] - (o.a ?? .06) || !BSK.has(nm) && y > hb[1] + .02 && x * x + z * z < .021 ? 1 : 0; }
      const x = g.index.array, L = []; for (let i = 0; i < x.length; i += 3) if (k[x[i]] + k[x[i + 1]] + k[x[i + 2]] < 2) L.push(x[i], x[i + 1], x[i + 2]); if (!BSK.has(nm)) this.ada(A, S, L, hb[1]); const G = new THREE.BufferGeometry(); for (const q in A) G.setAttribute(q, A[q]); G.setIndex(new THREE.BufferAttribute(new x.constructor(L), 1)); G.boundingSphere = g.boundingSphere; G.boundingBox = g.boundingBox; return G; });
  },
  /** başla birlikte asılı kalan küçük adaları (tüy, küpe, tel) atar: omza değmeyen, bütünüyle boynun üstündeki parçalar */
  ada(A, S, L, y0) {
    const P = A.position, M = new Map(), id = new Int32Array(P.count).fill(-1), U = [], kok = a => { while (U[a] !== a) a = U[a] = U[U[a]]; return a; }, no = i => { if (id[i] >= 0) return id[i]; const k = Math.round(P.getX(i) * S * 400) + ',' + Math.round(P.getY(i) * S * 400) + ',' + Math.round(P.getZ(i) * S * 400); let n = M.get(k); if (n === undefined) { n = U.length; U.push(n); M.set(k, n); } return id[i] = n; };
    for (let i = 0; i < L.length; i += 3) { const a = kok(no(L[i])), b = kok(no(L[i + 1])), c = kok(no(L[i + 2])); U[b] = a; U[kok(c)] = a; } const Y = new Map(); for (const i of new Set(L)) { const r = kok(id[i]), y = P.getY(i) * S; if (y < (Y.get(r) ?? 9)) Y.set(r, y); }
    let n = 0; for (let i = 0; i < L.length; i += 3) if (Y.get(kok(id[L[i]])) < y0 - .035) { L[n++] = L[i]; L[n++] = L[i + 1]; L[n++] = L[i + 2]; } L.length = n;
  }
};
{
  const f0 = Human.prototype.fit, l0 = Human.prototype.setLod, d0 = Human.prototype.dispose;
  Human.prototype.fit = function (t) { f0.call(this, t); if (this.o.yz) Bas.tak(this); };
  Human.prototype.setLod = function (l) { const e = this.lod; l0.call(this, l); if (e !== l) for (const L of [this.yb, this.ybE?.L]) L?.forEach(m => Bas.ayr(m, l)); };
  Human.prototype.dispose = function () { Bas.cikar(this); d0.call(this); };
}
