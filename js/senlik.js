'use strict';
/* ==================== NARDUGAN ŞENLİĞİ ==================== */
/* 15 Aralık – 7 Ocak. Tombala: taşlar avdan, bosslardan ve şenlikten düşer, satılmaz, takas edilmez.
   Sandık Gecesi: her akşam 21.00’de (Türkiye saati) meydana armağan yağar. */
const TOMN = 45, TOMG = 12, TOMO = 5, SENO = [[['toz', 3], ['tamga', 40]], [['akce', 60], ['mus', 2]]], SENB = [[['aura', 'nar'], ['toz', 5]], [['iz', 'ayaz'], ['yum', 1]], [['yum', 2], ['akce', 100]]];
SUS.aura.push({ k: 'nar', ad: 'Nardugan Halkası', f: 0, kz: 'Nardugan tombalasında ilk kartını doldurana gelir', c: ['#ff5a4a', '#ffe6a0'], m: 2, s: 'Kızıl ve altın kar taneleri çevrende döner.' });
SUS.iz.push({ k: 'ayaz', ad: 'Ayaz İzi', f: 0, kz: 'Nardugan tombalasında ikinci kartını doldurana gelir', c: '#bff0ff', s: 'Her vuruş havada buz çiçeği bırakır.' });
SOZ['aura:nar'] = { o: { hp: 4, xp: 4 } }; SOZ['iz:ayaz'] = { o: { crit: 2, kh: 6 } };

const Sen = {
  /** t anında şenlik sürüyor mu */
  gunu(t = Date.now()) { const d = new Date(t + 108e5), m = d.getUTCMonth(), g = d.getUTCDate(); return (m === 11 && g >= 15) || (m === 0 && g <= 7); },
  acik() { return !!G.S && this.gunu(); },
  get d() {
    const S = G.S, n = new Date(), y = n.getFullYear() + (n.getMonth() > 6 ? 1 : 0); let d = S.sen; if (!d || d.y !== y) d = S.sen = { y, kn: 0, g: '', gn: 0 }; if (!d._ok) { d.kn = num(d.kn, 0, 99, 0) | 0; d.gn = num(d.gn, 0, 99, 0) | 0; if (!Array.isArray(d.k) || d.k.length !== 3 || !d.k.every(L => Array.isArray(L) && L.length === 5 && L.every(n => Number.isInteger(n) && n > 0 && n <= TOMN))) this.kart(d); d.c = Array.isArray(d.c) ? d.c.filter(n => Number.isInteger(n) && n > 0 && n <= TOMN) : []; if (!Array.isArray(d.al)) d.al = [0, 0]; Object.defineProperty(d, '_ok', { value: 1 }); } if (d.g !== gunK()) { d.g = gunK(); d.gn = 0; } return d;
  },
  /** üç sıra, her sırada beş sayı; her sütun kendi beşliğinden */
  kart(d) { const r = mulberry(hashStr((G.S.kim || '') + d.y + ':' + d.kn)), S = Array.from({ length: 9 }, (_, i) => [1, 2, 3, 4, 5].map(k => i * 5 + k).sort(() => r() - .5)); d.k = [0, 1, 2].map(() => Array.from({ length: 9 }, (_, i) => i).sort(() => r() - .5).slice(0, 5).sort((a, b) => a - b).map(i => S[i].pop())); d.c = []; d.al = [0, 0]; },
  dolu(d = this.d) { return d.k.filter(L => L.every(n => d.c.includes(n))).length; },
  /** n taş çeker */
  ver(n = 1, P) {
    if (!this.acik()) return; const d = this.d; for (let i = 0; i < n; i++) { const o = this.dolu(d); if (o > 2) { UI.toast('Kartın dolu. Ödülünü al, yeni kart açılsın', 'dust'); return; } const K = []; for (let q = 1; q <= TOMN; q++) if (!d.c.includes(q)) K.push(q); const t = pick(rnd, K); d.c.push(t); const v = d.k.some(L => L.includes(t)), y = this.dolu(d); if (y > o) { setTimeout(() => { UI.banner(['Birinci çinko', 'İkinci çinko', 'Tombala!'][y - 1], 'Ödülün Armağanlar sayfasında'); Snd.fx('win'); }, 700); } else if (n < 4) UI.toast(t + ' numaralı taş' + (v ? ', kartında var!' : ''), v ? 'good' : 'dust'); if (v && P) Fx.burst(V3(P.x, P.y + 1.4, P.z), 14, '#ffd46a', { v: 4 }); }
    UI.dirty = 1; G.save();
  },
  av(P) { if (!this.acik()) return; const d = this.d; if (d.gn >= TOMG || rnd() * 100 >= TOMO) return; d.gn++; this.ver(1, P); },
  /** alınmamış çinko ve tombala ödülleri */
  bek() { const d = this.d, y = this.dolu(d); return (y > 0 && !d.al[0] ? 1 : 0) + (y > 1 && !d.al[1] ? 1 : 0) + (y > 2 ? 1 : 0); },
  al() { const d = this.d, y = this.dolu(d); let n = 0; for (let i = 0; i < 2; i++) if (y > i && !d.al[i]) { d.al[i] = 1; n++; Arma.ver(SENO[i], ['Birinci çinko', 'İkinci çinko'][i]); } if (y > 2) { n++; const o = SENB[Math.min(d.kn, 2)]; d.kn++; G.S.tomn = (G.S.tomn || 0) + 1; this.kart(d); Arma.ver(o, 'Tombala!'); } return n; },
  gece() { return G.S.sen?.ge === gunK(); },
  isik() { return this.acik() && this.bek() > 0; },
  sayfa() {
    const d = this.d, y = this.dolu(d), b = SENB[Math.min(d.kn, 2)], g = new Date(), son = new Date(g.getFullYear() + (g.getMonth() > 6 ? 1 : 0), 0, 8), kal = Math.max(1, Math.ceil((son - g) / 864e5)), s = d.c.slice(-6).reverse();
    return `<h3>Nardugan tombalası <small class="note">${d.kn + 1}. kart</small></h3><p>Avlandıkça tombala taşı düşer. Kartındaki sayı çıkınca kendiliğinden işaretlenir. Bitmesine ${kal} gün var.</p>
<div class="tom" role="img" aria-label="Tombala kartın, ${y} sıra dolu">${d.k.map(L => { const h = Array(9).fill(0); for (const n of L) h[Math.floor((n - 1) / 5)] = n; return `<div class="${L.every(n => d.c.includes(n)) ? 'tam' : ''}">${h.map(n => n ? `<b class="${d.c.includes(n) ? 'v' : ''}">${n}</b>` : '<i></i>').join('')}</div>`; }).join('')}</div>
${s.length ? `<p class="note">Son çıkanlar: ${s.join(', ')} · torbada ${TOMN - d.c.length} taş kaldı</p>` : ''}
<div class="svs tmo">${[['Birinci çinko', SENO[0], 0], ['İkinci çinko', SENO[1], 1], ['Tombala', b, 2]].map(([a, L, i]) => `<div class="${i < 2 && d.al[i] ? 'al' : y > i ? 'on' : ''}"><b>${a}</b><div class="arm">${armK(L)}</div>${i < 2 && d.al[i] ? '<em>Alındı</em>' : ''}</div>`).join('')}</div>
<div class="row" style="margin-top:12px"><button class="btn gold" data-a="senal" ${this.bek() ? '' : 'disabled'}>${this.bek() ? 'Ödülünü al' : 'Sıra tamamlanınca ödül açılır'}</button></div>
<h3>Taş nereden gelir?</h3><ul class="snl"><li>Her yaratık %${TOMO}, günde en çok ${TOMG} taş. Bugün <b>${d.gn}</b> tane düştü.</li><li>Kızıl Ada ve dünya bossu: her yenişte 1 taş.</li><li>Ayaz Ata’nın günlük armağanı: 2 taş.</li><li>Sandık Gecesi: 4 taşa kadar.</li></ul><p class="note">Taş satılmaz, takas edilmez.</p>
<div class="det etk" style="--c:#ff8a7a"><h4>${ic('gift')} Sandık Gecesi</h4><p>Her akşam saat <b>${this.saat()}</b> olunca meydana gökten armağan yağar. Dostlarınla topla, tek başına da olur.</p><p class="note">${this.gece() ? 'Bu akşamki payını aldın.' : 'Ödülü günde bir kez tamdır.'}</p></div>`;
  },
  /** 21.00 Türkiye saati, oyuncunun kendi saatiyle */
  saat() { const d = new Date(); d.setUTCHours(18, 0, 0, 0); return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); }
};

/* ---------- Sandık Gecesi ---------- */
ETUR.sandik = { ad: 'Sandık Gecesi', ic: 'gift', c: '#ff8a7a', s: 'Meydana armağan yağıyor. Dostlarınla topla.', o: '50 tamga, tombala taşı ve yumurta' };
class Sandik extends Yildiz {
  constructor(e, canli) { super(e, canli); this.k = 'sandik'; this.r = 21; this.bir = 'armağan'; }
  merkez() { return { x: 3, z: 52 }; }
  yer(i) { for (let q = 0; q < 8; q++) { const a = hash2(this.e * 3 + q, i * 1.7) * TAU, r = Math.sqrt(hash2(i * 2.3 + q, this.e + 9)) * 21, x = 3 + Math.cos(a) * r, z = 52 + Math.sin(a) * r; if (COL.free(x, z, 1.1) || q > 6) return V3(x, walkH(x, z) + .55, z); } }
  cisim(b) {
    /* şölen dışında oymalı sandık, uzun gecede fiyonklu armağan */
    if (!Sen.acik()) { const g = new THREE.Group(), m = new THREE.Mesh(Cvr.lod('sandik')[1], b ? Sandik.pm ||= Cvr.yeniMat(1.6) : Cvr.mat); m.scale.setScalar(.72); m.position.y = -.42; m.castShadow = true; g.add(m); return g; }
    if (!Sandik.g) { Sandik.g = new THREE.BoxGeometry(.8, .8, .8); const T = (a, k) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) g.fillRect(i * 13, j * 13, 6, 6); g.fillStyle = k; g.fillRect(25, 0, 14, 64); g.fillRect(0, 25, 64, 14); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: .35, roughness: .5 }); }; Sandik.m = [T('#c2283a', '#ffd46a'), T('#12857c', '#fff0c8')]; } return new THREE.Mesh(Sandik.g, Sandik.m[b ? 1 : 0]);
  }
  son() { const n = this.n, sn = Sen.acik(), tam = this.canli && (sn ? !Sen.gece() : Aks.hak()) && (n > 0 || Date.now() / 1000 - this.t0 > 60); if (n || tam) { UI.banner(n + ' armağan topladın', tam ? sn ? 'Nardugan kutlu olsun!' : 'Meydan şenlendi' : 'Bir dahaki geceye'); Snd.fx('win'); if (!sn) { if (this.canli) { Aks.odul('sandik', Math.min(1, n / 32)); if (tam) G.S.sng = (G.S.sng || 0) + 1; } else Etk.odul('sandik', Math.min(8, n * .25), Math.min(5, n * .15), 1, 0); return false; } Etk.odul('sandik', tam ? Math.min(50, 20 + n) : Math.min(6, n * .1), tam ? 10 + Math.min(14, n * .3) : 1, tam ? 5 : .5, tam ? 2 : 0); if (tam) { Sen.d.ge = gunK(); Sen.ver(n >= 25 ? 4 : 2, G.pl.pos); if (n >= 25) Dukkan.ver('yum', 1); G.S.sng = (G.S.sng || 0) + 1; } } return false; }
}
{
  const tu = Etk.tur; Etk.tur = e => ((e * EPER / 3600 + 3) % 24) === 21 && Sen.gunu(e * EPER * 1000) ? 'sandik' : tu(e);
  const kl = G.killed; G.killed = function (m) { const r = kl.call(this, m); if (!m.kule) Sen.av(m.pos); return r; };
  const ga = Gan.ada, du = Gan.dunya; Gan.ada = function (i, lv, P, tam) { ga.call(this, i, lv, P, tam); if (tam) setTimeout(() => Sen.ver(1, P), 1500); }; Gan.dunya = function (b) { du.call(this, b); setTimeout(() => Sen.ver(1, b.pos), 1500); };
  const st = G.start; G.start = function (S) { const r = st.call(this, S); this._nr = S.nar; return r; };
  const sv = G.save; G.save = function (z) { const S = this.S; if (S && this._nr !== S.nar) { this._nr = S.nar; if (this.started) setTimeout(() => Sen.ver(2, G.pl.pos), 400); } return sv.call(this, z); };
  Object.assign(ACT, { senal() { Sen.al(); UI.redraw(1); } });
}
UNV.push({ k: 'tombala', g: 'etkin', r: 3, ad: 'Tombala Beyi', s: 'Nardugan tombalasında bir kart doldur', n: 1, h: S => S.tomn || 0, o: { au: 6, xp: 4 } }, { k: 'sandikg', g: 'etkin', r: 2, ad: 'Uzun Gecenin Konuğu', s: 'Üç Sandık Gecesi’nde meydanda ol', n: 3, h: S => S.sng || 0, o: { hp: 3, xp: 3 } });
