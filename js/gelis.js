'use strict';
/* ==================== GELİŞTİR: taşlar, soylar, binek ve kanat yıldızları ==================== */
/* Taşlar eşyaya değil, eşyanın yerine takılır; eşya değişince taş yerinde kalır. Üç taş bir üst taşa dönüşür.
   Her eşyanın dört soydan biri vardır; aynı soydan 2, 3 ve 5 parça birlikte özellik verir.
   Binek ve kanat beslendikçe yıldız alır; onuncu yıldızda basamak atlar ve görünüşü değişir. */
const TASL = {
  al: { ad: 'Al Yakut', o: 'atk', c: ['#ff5a4a', '#8a0f1c'], v: [.5, .9, 1.4, 2, 2.7, 3.5, 4.4, 5.5] },
  gok: { ad: 'Firuze', o: 'hp', c: ['#5ae0dc', '#0d5c70'], v: [.5, .9, 1.4, 2, 2.7, 3.5, 4.4, 5.5] },
  yer: { ad: 'Yeşim', o: 'def', c: ['#7ce07a', '#14602f'], v: [.7, 1.2, 1.8, 2.6, 3.5, 4.5, 5.6, 7] },
  kor: { ad: 'Kehribar', o: 'kh', c: ['#ffc24a', '#a04e08'], v: [1.2, 2.1, 3.2, 4.6, 6.2, 8, 10, 12.5] },
  ay: { ad: 'Ay Taşı', o: 'crit', c: ['#d9ccff', '#5a48a8'], v: [.2, .3, .5, .7, .9, 1.1, 1.4, 1.8] }
}, TASK = Object.keys(TASL), TASN = 8, YUVA = [7, 16, 30];
const SOYL = [
  { ad: 'Gök soyu', kc: 'Gök', c: '#7ad0ff', o: { 2: { spd: 1.5, xp: 2 }, 3: { bk: 1.5, hp: 2 }, 5: { atk: 2.5, hp: 2.5, bk: 1.5 } }, y: ['Rüzgâr Adımı', 'Kıl payı kaçışında bütün becerilerin 2 saniye daha erken dolar.'] },
  { ad: 'Er soyu', kc: 'Er', c: '#ff8a5a', o: { 2: { atk: 1.6 }, 3: { kh: 4, atk: 1 }, 5: { atk: 3, kh: 5 } }, y: ['On İki Er', 'Her on ikinci vuruşun çevredeki düşmanlara da saldırının %60’ı kadar vurur.'] },
  { ad: 'Kut soyu', kc: 'Kut', c: '#d28bff', o: { 2: { crit: .8 }, 3: { hp: 1.6, em: .4 }, 5: { crit: 1.4, atk: 2.2 } }, y: ['Kutlu Kan', 'Kritik vuruşların canının %1’ini geri verir. Saniyede bir çalışır.'] },
  { ad: 'Demir soyu', kc: 'Demir', c: '#c8d2dc', o: { 2: { hp: 1.6 }, 3: { def: 3.5 }, 5: { hp: 3.2, def: 5 } }, y: ['Demir Dağ', 'Canın yarının altındayken %15 az hasar alırsın.'] }
], SOYK = [0, 1, 1.4, 1.9, 2.5, 3.2], SOYB = [0, 2, 4, 8, 15, 25];
const YILN = 50, YIL = {
  binek: { ad: 'Binek', m: 'yem', mad: 'gök arpası', o: { hp: .32, def: .3, bn: .4 }, b: { hp: 1.5, def: 1.5, bn: 2 }, bs: ['Yoldan çevrilme', 'Rüzgâr nallı', 'Kor izli', 'Yıldız yeleli', 'Göğün seçtiği', 'Ulu binek'] },
  kanat: { ad: 'Kanat', m: 'tuy', mad: 'kut tüyü', o: { atk: .3, kh: .5 }, b: { atk: 1.5, crit: .4, kh: 2 }, bs: ['Yeni açılmış', 'Tan ışıklı', 'Geniş açılan', 'Alev damarlı', 'Göğü örten', 'Ulu kanat'] }
};
const yv1 = n => Math.round(n * 10) / 10;
/** taşın çizimi: basamak arttıkça yüz sayısı artar, 5’ten sonra ışır */
const tasSvg = (k, l) => {
  const c = TASL[k].c, n = l < 3 ? 6 : l < 6 ? 8 : 10, P = (r, o = 0) => Array.from({ length: n }, (_, i) => { const a = (i + o) / n * TAU - PI / 2; return (20 + Math.cos(a) * r).toFixed(1) + ',' + (20 + Math.sin(a) * r).toFixed(1); }), D = P(16), I = P(8.5, .5), F = D.map((p, i) => `<path d="M${p}L${D[(i + 1) % n]}L${I[i]}z" fill="${i / n < .5 ? c[1] : c[0]}" opacity="${(.55 + .45 * Math.abs(Math.cos(i * 2.1 + .4))).toFixed(2)}"/><path d="M${p}L${I[i]}L${I[(i + n - 1) % n]}z" fill="${c[0]}" opacity="${(.45 + .4 * Math.abs(Math.sin(i * 1.7 + 1))).toFixed(2)}"/>`).join('');
  return `<svg class="tsv ${l > 5 ? 'ul' : ''}" style="--c:${c[0]}" viewBox="0 0 40 40" aria-hidden="true"><polygon points="${D.join(' ')}" fill="${c[1]}"/>${F}<polygon points="${I.join(' ')}" fill="${c[0]}"/><polygon points="${P(8.5, .5).slice(-Math.ceil(n / 3)).join(' ')} 20,20" fill="#fff" opacity=".5"/><polygon points="${D.join(' ')}" fill="none" stroke="#ffe6b0" stroke-width="1.3" stroke-opacity=".75"/></svg>`;
};

const Gelis = {
  /** kayıt; dışarıdan gelen bozuk kayda da dayanır */
  get d() {
    const S = G.S; let d = S.gl; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0))), r = { t: {}, y: {}, binek: n(d.binek, YILN), kanat: n(d.kanat, YILN), yem: n(d.yem, 1e6), tuy: n(d.tuy, 1e6), top: n(d.top, 1e7) };
    for (const k of TASK) r.t[k] = Array.from({ length: TASN }, (_, i) => n(d.t?.[k]?.[i], 1e6)); for (const s in SLOT) r.y[s] = YUVA.map((_, i) => { const g = d.y?.[s]?.[i]; return Array.isArray(g) && TASL[g[0]] ? [g[0], Math.max(1, n(g[1], TASN))] : null; });
    Object.defineProperty(r, '_ok', { value: 1 }); return S.gl = r;
  },
  acikYuva: () => YUVA.filter(l => (G.S?.lvl || 1) >= l).length,
  basamak: k => Math.floor(Gelis.d[k] / 10),

  /* ---------- soy ---------- */
  /** eşyanın soyu: 0-3, düşten doğan silah her soya uyar (4), sıradan eşyada yok (-1) */
  soy(it) { if (!it || !(it.ra > 0)) return -1; if (it.g) return 4; if (it.sy >= 0 && it.sy < 4) return it.sy | 0; const i = IPRE[it.ra].findIndex(p => String(it.n).startsWith(p + ' ')); return i < 0 ? it.id % 4 : i; },
  /** en çok parçası olan soy: [soy, parça, en düşük nadirlik] */
  soyum(eq = G.S.eq) { const N = [[], [], [], []], J = []; for (const k in SLOT) { const it = eq[k], s = this.soy(it); if (s === 4) J.push(it.ra); else if (s >= 0) N[s].push(it.ra); } let b = null; N.forEach((L, i) => { const n = L.length + (L.length ? J.length : 0); if (!n) return; const r = [...L, ...J].sort((a, c) => c - a); let v = 0, q = null; for (const p of [2, 3, 5]) if (n >= p) { const m = SOYK[r[p - 1]]; v = p * 100 + m; q = [i, p, r[p - 1]]; } const c = { i, n, v, q, r }; if (!b || c.v > b.v || (c.v === b.v && c.n > b.n)) b = c; }); return b; },
  /** soyun toplam katkısı; her basamak, o sayıdaki en iyi parçaların en düşük nadirliğiyle çarpılır */
  soyKat(b = this.soyum()) { if (!b || b.n < 2) return null; const T = {}; for (const p of [2, 3, 5]) if (b.n >= p) { const k = SOYK[b.r[p - 1]], o = SOYL[b.i].o[p]; for (const q in o) T[q] = yv1((T[q] || 0) + o[q] * k); } return T; },
  /** 5 parça yeteneği açık mı */
  tam(i) { const p = G.pl; return p && p.soy5 === i; },
  soyBedel: it => SOYB[it.ra | 0],
  soyDegis(it, sy) { const S = G.S, b = this.soyBedel(it); if (!it || it.g || !(it.ra > 0) || S.dust < b || this.soy(it) === sy) return 0; const o = this.soy(it), on = IPRE[it.ra][o]; S.dust -= b; if (String(it.n).startsWith(on + ' ')) { const r = it.n.slice(on.length + 1); it.n = adla(IPRE[it.ra][sy], Object.keys(IYE).find(k => IYE[k] === r) || r); } it.sy = sy; G.recalc(); G.save(1); return 1; },

  /* ---------- taş ---------- */
  say(k, l) { return this.d.t[k][l - 1]; },
  toplam() { let n = 0; for (const k of TASK) for (const v of this.d.t[k]) n += v; return n; },
  tasKat() { const T = {}, n = this.acikYuva(); for (const s in SLOT) for (let i = 0; i < n; i++) { const g = this.d.y[s][i]; if (g) { const q = TASL[g[0]]; T[q.o] = yv1((T[q.o] || 0) + q.v[g[1] - 1]); } } return T; },
  ver(k, l, n = 1, sessiz) { this.d.t[k][l - 1] += n; this.d.top += n; UI.dirty = 1; if (!sessiz) UI.pushT(Object.assign(document.createElement('div'), { className: 'to', innerHTML: `${tasSvg(k, l)}<span>${n > 1 ? n + ' × ' : ''}${TASL[k].ad}<small>${l}. basamak taş</small></span>` })); },
  dus(n = 1, ek = 0) { const l = G.S.lvl, b = clamp(1 + (l >= 22) + (l >= 42) + ek, 1, TASN); const M = {}; for (let i = 0; i < n; i++) { const k = pick(rnd, TASK), q = Math.max(1, rnd() < .16 ? b + 1 : rnd() < .3 ? b - 1 : b), a = k + ':' + Math.min(q, TASN); M[a] = (M[a] || 0) + 1; } for (const a in M) { const [k, q] = a.split(':'); this.ver(k, +q, M[a]); } },
  mal(yem, tuy) { const d = this.d; if (yem) d.yem += yem; if (tuy) d.tuy += tuy; if ((yem || 0) + (tuy || 0) > 1) UI.toast([yem && '+' + yem + ' gök arpası', tuy && '+' + tuy + ' kut tüyü'].filter(Boolean).join(', '), 'dust'); UI.dirty = 1; },
  /** yuvaya tak: aynı yerde aynı taştan bir tane olur */
  tak(s, k, l) {
    const d = this.d, n = this.acikYuva(), Y = d.y[s]; if (!n || !this.say(k, l)) return 0; let i = Y.findIndex((g, q) => q < n && g && g[0] === k); if (i < 0) i = Y.findIndex((g, q) => q < n && !g); if (i < 0) { let e = 9; for (let q = 0; q < n; q++) if (Y[q][1] < e) { e = Y[q][1]; i = q; } }
    const o = Y[i]; if (o && o[0] === k && o[1] >= l) return 0; if (o) d.t[o[0]][o[1] - 1]++; d.t[k][l - 1]--; Y[i] = [k, l]; G.recalc(); G.save(1); return 1;
  },
  cikar(s, i) { const d = this.d, g = d.y[s]?.[i]; if (!g) return; d.t[g[0]][g[1] - 1]++; d.y[s][i] = null; G.recalc(); G.save(1); },
  birlestir(k, l) { const t = this.d.t[k], n = Math.floor(t[l - 1] / 3); if (!n || l >= TASN) return 0; t[l - 1] -= n * 3; t[l] += n; UI.dirty = 1; return n; },
  hepsi() { let n = 0; for (const k of TASK) for (let l = 1; l < TASN; l++) n += this.birlestir(k, l); if (n) G.save(1); return n; },
  /** taşın savaşta ne kadar iş gördüğü: hepsini aynı ölçüye çevirir */
  deger(k, l) { const h = G.pl?.ham; if (!h) return l; const v = TASL[k].v[l - 1]; return { al: h.atk * .04, gok: h.max * .0055, yer: h.def * .07, kor: h.atk * .012, ay: h.atk * .05 }[k] * v * (G.S.tss ? STAS[G.S.cls].a[k] : 1); },
  /** en güçlü taşları yuvalara dağıtır; deneme ise yalnız sonucu döndürür */
  dagit(dene) {
    const d = this.d, n = this.acikYuva(), H = [], Y = {}, K = Object.keys(SLOT); if (!n) return null; for (const k of TASK) d.t[k].forEach((v, i) => { for (let q = 0; q < Math.min(v, 5); q++) H.push([k, i + 1]); }); for (const s of K) { Y[s] = d.y[s].map((g, i) => i < n ? null : g); for (let i = 0; i < n; i++) if (d.y[s][i]) H.push(d.y[s][i]); }
    H.sort((a, b) => this.deger(b[0], b[1]) - this.deger(a[0], a[1])); for (const g of H) { const L = K.filter(s => Y[s].slice(0, n).some(q => !q) && !Y[s].some(q => q && q[0] === g[0])).sort((a, b) => Y[a].filter(Boolean).length - Y[b].filter(Boolean).length); if (L.length) Y[L[0]][Y[L[0]].findIndex(q => !q)] = g; }
    if (dene) return Y; for (const s of K) for (const g of d.y[s]) if (g) d.t[g[0]][g[1] - 1]++; for (const s of K) { d.y[s] = Y[s]; for (const g of Y[s]) if (g) d.t[g[0]][g[1] - 1]--; } G.recalc(); G.save(1); return Y;
  },
  /** en iyi dağılımın getireceği SG */
  /** z: 0 en güçlü diziliş, 1 sınıfa göre; verilmezse oyuncunun son seçtiği */
  dagitFark(z = G.S.tss | 0) { const S = G.S, e = S.tss; S.tss = z; const d = this.d, o = d.y, Y = this.dagit(1); S.tss = e; if (!Y) return 0; d.y = Y; let f = 0; try { f = Sg.guc(Guc.isle(G.pl.ham, Guc.topla())) - G.power(); } finally { d.y = o; } return f; },

  /* ---------- yıldız ---------- */
  yilBedel(k, n = this.d[k]) { return { m: 2 + Math.floor(n * .8), au: Math.round(70 + n * n * 10.5 + n * 46) }; },
  yilKat(k, n = this.d[k]) { const Y = YIL[k], T = {}, b = Math.floor(n / 10); if (!n) return null; for (const q in Y.o) T[q] = Y.o[q] * n; for (const q in Y.b) if (b) T[q] = (T[q] || 0) + Y.b[q] * b; for (const q in T) T[q] = yv1(T[q]); return T; },
  yilVar(k) { return k === 'binek' ? !!G.S.mount : !!G.pl?.kanat; },
  yilYeter(k) { const b = this.yilBedel(k), d = this.d; return d[k] < YILN && this.yilVar(k) && d[YIL[k].m] >= b.m && G.S.au >= b.au; },
  besle(k, cok) {
    const d = this.d, o = this.basamak(k); let n = 0; while (this.yilYeter(k) && (cok || !n)) { const b = this.yilBedel(k); d[YIL[k].m] -= b.m; G.S.au -= b.au; d[k]++; n++; if (d[k] % 10 === 0) break; }
    if (!n) return 0; G.recalc(); const b = this.basamak(k), P = G.pl.pos; Snd.fx(b > o ? 'win' : 'rare'); if (b > o) { UI.banner(YIL[k].ad + ': ' + YIL[k].bs[b], b + '. basamak açıldı, görünüşü değişti'); Fx.pillar(P, 2, 16, '#ffd46a', 1.6); } G.save(1); return n;
  },

  /* ---------- katkı ---------- */
  kaynak() { const L = [], d = this.d, t = this.tasKat(), s = this.soyum(), sk = this.soyKat(s); if (Object.keys(t).length) L.push(['Taşlar', t, 'tas']); if (sk) L.push([SOYL[s.i].ad + ' (' + s.n + ' parça)', sk, 'soy']); for (const k of ['binek', 'kanat']) if (d[k] && this.yilVar(k)) L.push([YIL[k].ad + ' yıldızı (' + d[k] + ')', this.yilKat(k), 'yil']); return L; },
  /** menü ışığı: birleşecek ya da takılacak taş, verilecek yem */
  isik() { return Rehber.acik('gelis') && (this.yilYeter('binek') || this.yilYeter('kanat') || this.bosTas()); },
  bosTas() { const n = this.acikYuva(), d = this.d; if (!n) return false; for (const s in SLOT) for (let i = 0; i < n; i++) if (!d.y[s][i] && TASK.some(k => d.t[k].some(v => v) && !d.y[s].some(g => g && g[0] === k))) return true; return false; }
};

/* ---------- oyuna bağlanış ---------- */
{
  const kay = Guc.kaynak; Guc.kaynak = function (dn) { const L = kay.call(this, dn); for (const x of Gelis.kaynak()) L.push(x); return L; };
  const rc = G.recalc; G.recalc = function (f) { const b = Gelis.soyum(); this.pl.soy5 = b && b.n >= 5 ? b.i : -1; rc.call(this, f); };
  const st = G.stoneDown; G.stoneDown = function (s) { const v = s.touched; st.call(this, s); if (!v) return; if (rnd() < .7) Gelis.dus(1); Gelis.mal(0, 1 + (rnd() < .5)); };
  const kl = G.killed; G.killed = function (m) { kl.call(this, m); if (m.kule) { if (m.el) Gelis.mal(2, 0); return; } if (m.el) { Gelis.dus(1 + (rnd() < .5)); Gelis.mal(5, 2); } else { const r = rnd(); if (r < .10) Gelis.mal(1, 0); else if (r < .14) Gelis.dus(1, -1); else if (r < .17) Gelis.mal(0, 1); } };
  const bd = G.bossDown; G.bossDown = function (b) { bd.call(this, b); if (b.tam) { Gelis.dus(3, 1); Gelis.mal(12, 10); } };
  const kp = G.kilpayi; G.kilpayi = function (s) { const p = this.pl, o = p.kpT; kp.call(this, s); if (p.kpT !== o && Gelis.tam(0)) { for (let i = 0; i < 4; i++) p.cds[i] = Math.max(0, p.cds[i] - 2); Fx.ring(p.pos, 3.4, '#7ad0ff', .6); } };
  const hp = G.hurtPl; G.hurtPl = function (d, s, r) { const p = this.pl; hp.call(this, Gelis.tam(3) && p.hp < p.max * .5 ? d * .85 : d, s, r); };
  const dt = G.dmgTo; G.dmgTo = function (f, k, o = {}) {
    const n = this.kom?.n, r = dt.call(this, f, k, o); if (!r || o.pet || o.yan) return r;
    if (Gelis.tam(1) && this.kom.n !== n && this.kom.n % 12 === 0) { const x = f.pos.x, y = f.pos.y, z = f.pos.z; setTimeout(() => { Fx.ring(V3(x, y + .1, z), 3.6, '#ff8a5a', .5); Fx.burst(V3(x, y + .8, z), 20, '#ffb080', { v: 7, s: .3 }); G.aoe(x, z, 3.4, .6, { pet: 1, nocrit: 1, yan: 1 }); }, 80); }
    return r;
  };
  /* kritikte can: Guc.kritik her kritik vuruşta çağrılır */
  const kr = Guc.kritik; Guc.kritik = function (f, o) { kr.call(this, f, o); const p = G.pl; if (!o.pet && Gelis.tam(2) && G.now - (p.kutT ?? -9) > 1 && p.hp < p.max) { p.kutT = G.now; p.hp = Math.min(p.max, p.hp + p.max * .01); Fx.burst(V3(p.pos.x, p.pos.y + 1, p.pos.z), 5, '#d28bff', { v: 1.6, g: -2, s: .22 }); UI.dirty = 1; } };
  const ad = Ada.dustu; Ada.dustu = function (b) { const y = this.d.y[b.i] || 0; ad.call(this, b); if ((this.d.y[b.i] || 0) > y) { Gelis.dus(1 + (b.i > 3), b.i > 5 ? 1 : 0); Gelis.mal(3 + b.i, 3 + b.i); } };
  const zb = Zindan.bitti; Zindan.bitti = function () { const R = this.R, v = R && !R.son, tam = this.kalan() > 0; zb.call(this); if (v) setTimeout(() => { if (tam) { Gelis.dus(2 + R.k, R.i > 1 && R.k > 0 ? 1 : 0); Gelis.mal(5 + R.i * 2 + R.k * 2, 4 + R.i * 2 + R.k * 2); } else Gelis.mal(1, 1); }, 2300); };
  const eo = Etk.odul; Etk.odul = function (k, t, x, a, d) { eo.call(this, k, t, x, a, d); const p = this.s.gn?.[k] > 3 ? .5 : 1; Gelis.mal(Math.max(1, Math.round((k === 'geyik' ? 6 : 3) * p)), Math.max(1, Math.round((k === 'yaris' || k === 'yildiz' ? 6 : 3) * p))); };
  /* birleşen eşya, temel alınan eşyanın soyunu taşır */
  const so = Birles.sonuc; Birles.sonuc = function (U3) { const r = so.call(this, U3), t = U3[0]; if (t.g || !(r.ra > 0)) return r; const s = Gelis.soy(t), sy = s < 0 ? t.id % 4 : s, on = IPRE[r.ra].find(p => String(r.n).startsWith(p + ' ')); r.sy = sy; if (on) { const k = r.n.slice(on.length + 1); r.n = adla(IPRE[r.ra][sy], Object.keys(IYE).find(q => IYE[q] === k) || k); } return r; };
  /* daha iyi eşya: yalnız eşya gücüne değil, toplam SG’ye bakılır */
  G.daha = it => !G.S.eq[it.s] || Sg.dene(it) > G.power() + 1;
}

/* ---------- görünüş: nal izi, yıldız tozu, soy ışığı ---------- */
const YILR = [null, '#8ff0e0', '#ffb45a', '#ffe08a', '#a8c8ff', '#fff0c0'];
{
  const e = Hero.prototype.susle; Hero.prototype.susle = function (dt) {
    e.call(this, dt); if (this.far || this.hide || this.alive === false) return; const P = this.pos, p = this.p, s = Math.sin(this.ry), c = Math.cos(this.ry), b = p.yb | 0, k = p.yk | 0;
    if (this.ride && b && !this.wolf) {
      const C = YILR[b], h = this.fly ? .5 : .1; if (this.mv > .15 && rnd() < dt * (8 + b * 7)) { const w = (rnd() < .5 ? -1 : 1) * .34, l = (rnd() < .5 ? -1 : 1) * .8; Fx.p(P.x + c * w + s * l, P.y + h, P.z - s * w + c * l, -s * .6 + (rnd() - .5) * .6, .5 + rnd() * .8, -c * .6 + (rnd() - .5) * .6, .55 + rnd() * .5, .13 + b * .03, _cA.set(C), { d: 1 }); }
      if (b > 1 && rnd() < dt * b * 4) Fx.p(P.x + (rnd() - .5) * 1.4 - s * .7, P.y + .9 + rnd() * 1.1, P.z + (rnd() - .5) * 1.4 - c * .7, -s * .4, .1, -c * .4, 1, .1 + rnd() * .1, _cA.set(rnd() < .4 ? '#ffffff' : C), { d: .8 });
      if (b > 2 && this.mv > .3 && !this.fly && (this.ybt = (this.ybt || 0) - dt) < 0) { this.ybt = 1.1 - b * .1; Fx.ring(V3(P.x, P.y + .05, P.z), 1.3 + b * .14, C, .7); }
    }
    if (p.wn && k && !this.wolf) { const f = this.fly || (this.vy && !this.gr && this.gr !== undefined); if (rnd() < dt * (3 + k * 3) * (f ? 2.5 : 1)) { const w = (rnd() < .5 ? -1 : 1) * (.45 + rnd() * .8), y = this.ride ? 1.9 : 1.1; Fx.p(P.x + c * w - s * .35, P.y + y + rnd() * .7, P.z - s * w - c * .35, (rnd() - .5) * .3, -.25 - rnd() * .3, (rnd() - .5) * .3, 1.1, .1 + k * .018, _cA.set(rnd() < .35 ? '#ffffff' : p.wn[0]), { d: .7 }); } }
    if (p.sy5 > -1 && !this.ride && !this.wolf) { this.syt = (this.syt || 0) + dt; if ((this.syk = (this.syk || 0) - dt) < 0) { this.syk = .045; _cA.set(SOYL[p.sy5].c); for (const o of [0, PI]) { const a = this.syt * 2.1 + o, y = .95 + Math.sin(this.syt * 1.3 + o) * .35; Fx.p(P.x + Math.cos(a) * .62, P.y + y, P.z + Math.sin(a) * .62, 0, .05, 0, .55, .085, _cA, { d: 1 }); } } }
  };
}

/* ---------- sayfa ---------- */
const GLT = [['tas', 'Taşlar'], ['soy', 'Soylar'], ['binek', 'Binek'], ['kanat', 'Kanat']];
PAN.gelis = {
  ad: 'Geliştir', st: 1, tabs: GLT,
  body(U_) {
    const S = G.S, d = Gelis.d, t = U_.tab, s = U_.st, K = Object.keys(SLOT); return t === 'tas' ? this.tas(U_, S, d, K, s) : t === 'soy' ? this.soy(U_, S, K, s) : this.yil(t, S, d);
  },
  tas(U_, S, d, K, s) {
    const n = Gelis.acikYuva(), y = K.includes(s.y) ? s.y : 'silah', Y = d.y[y], bir = TASK.some(k => d.t[k].some((v, i) => v > 2 && i < TASN - 1)), sec = s.t && Gelis.say(...s.t) ? s.t : null, f = Gelis.dagitFark(0), T = Gelis.tasKat();
    return `<p>Taş, eşyanın yerine takılır. Eşyanı değiştirsen de taşın kalır. Bir yere aynı taştan bir tane sığar.</p>
<div class="eq tey">${K.map(k => `<button class="it ${k === y ? 'sel' : ''}" data-a="glyer" data-v="${k}" aria-pressed="${k === y}" aria-label="${SLOT[k]}" ${S.eq[k] ? `style="--rc:${RAR[S.eq[k].ra].c}"` : ''}>${S.eq[k] ? `<img alt="" src="${Icon.item(S.eq[k], S.cls)}">` : `<span>${SLOT[k]}</span>`}<span class="tnk">${d.y[k].map((g, i) => `<i style="${g && i < n ? '--c:' + TASL[g[0]].c[0] : ''}"></i>`).join('')}</span></button>`).join('')}</div>
<div class="det"><h4>${SLOT[y]} yuvaları</h4><div class="yuv">${YUVA.map((l, i) => { const g = Y[i]; return i >= n ? `<div class="bos"><span class="tyr">${sev(l)}</span><small>${sev(l)}. seviyede açılır</small></div>` : g ? `<button data-a="glcik" data-v="${y}:${i}" aria-label="${TASL[g[0]].ad} taşını çıkar">${tasSvg(...g)}<b>${TASL[g[0]].ad} ${g[1]}</b><small>${OZN[TASL[g[0]].o]} ${ozYaz(TASL[g[0]].o, TASL[g[0]].v[g[1] - 1])}</small></button>` : `<div class="bos"><span class="tyr">+</span><small>Boş yuva</small></div>`; }).join('')}</div><div class="row">${n ? `<button class="btn ${f > 0 ? 'gold' : 'sec'}" data-a="gldag" ${f > 0 ? '' : 'disabled'}>En güçlüleri tak</button>${Object.values(d.y).flat().some(Boolean) || Gelis.toplam() ? '<button class="btn sec" data-a="glsin">Sınıfına göre tak</button>' : ''}` : ''}<span class="note">${f > 0 ? `SG <b class="up">+${Sg.kisa(f)}</b>` : n ? 'Takılı bir taşa dokunursan çıkar.' : ''}</span></div>${n ? `<p class="note">${CLS[S.cls].ad} için: ${STAS[S.cls].s}</p>` : ''}</div>
<h3>Taş kesen <small class="note">${Gelis.toplam()} taş</small></h3>${Gelis.toplam() ? `<div class="tkl">${TASK.map(k => { const L = d.t[k].map((v, i) => [i + 1, v]).filter(x => x[1]); return L.length ? `<div><span class="tka"><b style="color:${TASL[k].c[0]}">${TASL[k].ad}</b><small>${OZN[TASL[k].o]}</small></span><span class="tks">${L.map(([l, v]) => `<button data-a="gltas" data-v="${k}:${l}" class="${sec && sec[0] === k && sec[1] === l ? 'sel' : ''}" aria-label="${TASL[k].ad} ${l}. basamak, ${v} tane">${tasSvg(k, l)}<b>${l}</b><small>×${v}</small></button>`).join('')}</span></div>` : ''; }).join('')}</div>${sec ? `<div class="det"><h4>${TASL[sec[0]].ad}, ${sec[1]}. basamak</h4><p>${OZN[TASL[sec[0]].o]} <b class="up">${ozYaz(TASL[sec[0]].o, TASL[sec[0]].v[sec[1] - 1])}</b>${sec[1] < TASN ? ` · bir üstü ${ozYaz(TASL[sec[0]].o, TASL[sec[0]].v[sec[1]])}` : ''}</p><div class="row">${n ? `<button class="btn" data-a="gltak">${SLOT[y]} yuvasına tak</button>` : ''}${sec[1] < TASN ? `<button class="btn sec" data-a="glbir" ${Gelis.say(...sec) > 2 ? '' : 'disabled'}>Üçünü birleştir</button>` : ''}</div></div>` : ''}<div class="row" style="margin-top:12px"><button class="btn sec" data-a="glhep" ${bir ? '' : 'disabled'}>Üçlülerin hepsini birleştir</button></div>` : '<p class="note">Henüz taşın yok. En çok göktaşlarından, zindandan, bölge ustalarından ve Kızıl Ada’dan düşer.</p>'}
${Object.keys(T).length ? `<h3>Takılı taşların katkısı</h3>${Guc.sat(T)}` : ''}`;
  },
  soy(U_, S, K, s) {
    const b = Gelis.soyum(), T = Gelis.soyKat(b), y = K.includes(s.y) && S.eq[s.y] ? s.y : K.find(k => S.eq[k]), it = S.eq[y], so = Gelis.soy(it), bd = it ? Gelis.soyBedel(it) : 0, hs = [0, 1, 2, 3].includes(s.h) && s.h !== so ? s.h : null, fr = hs === null || !it ? 0 : Rehber.dene(() => { const o = it.sy, ad = it.n; it.sy = hs; return () => { if (o === undefined) delete it.sy; else it.sy = o; it.n = ad; }; });
    return `<p>Nadir ve üstü her eşyanın bir soyu var. Aynı soydan parçalar birlikte güçlenir; nadirlik arttıkça özellik de büyür.</p>
<div class="eq tey">${K.map(k => { const e = S.eq[k], q = Gelis.soy(e); return `<button class="it ${k === y ? 'sel' : ''}" data-a="glyer" data-v="${k}" ${e ? `style="--rc:${RAR[e.ra].c}"` : 'disabled'} aria-label="${SLOT[k]}">${e ? `<img alt="" src="${Icon.item(e, S.cls)}">` : `<span>${SLOT[k]}</span>`}${q >= 0 ? `<em style="--c:${q === 4 ? '#ffd46a' : SOYL[q].c}">${q === 4 ? 'Düş' : SOYL[q].kc}</em>` : ''}</button>`; }).join('')}</div>
<div class="syl">${SOYL.map((q, i) => { const n = K.filter(k => { const x = Gelis.soy(S.eq[k]); return x === i || x === 4; }).length, a = b && b.i === i && b.n > 1; return `<div class="${a ? 'var' : ''}" style="--c:${q.c}"><b>${q.ad} <small>${n} / 5</small></b>${[2, 3, 5].map(p => { const ac = a && b.n >= p, k = SOYK[ac ? b.r[p - 1] : 1]; return `<span class="${ac ? 'ac' : ''}">${p} parça: ${Object.keys(q.o[p]).map(z => OZN[z] + ' ' + ozYaz(z, yv1(q.o[p][z] * k))).join(', ')}</span>`; }).join('')}<span class="${a && b.n >= 5 ? 'ac' : ''}">5 parça: <b>${q.y[0]}</b> ${q.y[1]}</span></div>`; }).join('')}</div>
${it && so === 4 ? '<p class="note">Düşten doğan silahın her soya uyar.</p>' : it && so >= 0 ? `<div class="det"><h4>${esc(it.n)}</h4><p>Şimdi <b style="color:${SOYL[so].c}">${SOYL[so].ad}</b>. Demirci onu başka bir soya çağırabilir.</p><div class="row sys">${SOYL.map((q, i) => i === so ? '' : `<button class="btn ${hs === i ? '' : 'sec'}" data-a="glsoy" data-v="${i}" aria-pressed="${hs === i}">${q.kc}</button>`).join('')}</div>${hs !== null ? `<div class="row"><button class="btn gold" data-a="glcag" ${S.dust >= bd ? '' : 'disabled'}>${SOYL[hs].ad} olsun</button><span class="cost">${bd} düş tozu${S.dust >= bd ? '' : ' (sende ' + S.dust + ')'} · SG ${fr > 0 ? '<b class="up">+' + Sg.kisa(fr) + '</b>' : fr < 0 ? '<b class="dn">−' + Sg.kisa(-fr) + '</b>' : 'aynı'}</span></div>` : ''}</div>` : it ? '<p class="note">Sıradan eşyanın soyu yoktur. Üç eşyayı birleştirip nadire çevir.</p>' : ''}`;
  },
  yil(k, S, d) {
    const Y = YIL[k], n = d[k], b = Gelis.basamak(k), y = n % 10, bd = Gelis.yilBedel(k), ok = Gelis.yilYeter(k), v = Gelis.yilVar(k), T = Gelis.yilKat(k), T2 = n < YILN ? Gelis.yilKat(k, n + 1) : null, f = T2 && v ? Rehber.dene(() => { const o = d[k]; d[k]++; return () => { d[k] = o; }; }) : 0, ned = k === 'binek' ? 'Bölge ustaları, Kızıl Ada, zindan ve etkinlikler verir; avda da ara sıra düşer.' : 'Göktaşları, Gök Yarışı, Yıldız Yağmuru, zindan ve Kızıl Ada verir.';
    return `<div class="unust"><span><b>${Y.bs[b]}</b><small>${b}. basamak, ${n} yıldız</small></span><span class="unsay"><b>${fmt(d[Y.m])}</b><small>${Y.mad}</small></span></div>
<div class="yld" aria-label="${y} / 10 yıldız">${Array.from({ length: 10 }, (_, i) => `<i class="${n >= YILN || i < y ? 'var' : ''}"></i>`).join('')}</div>
${v ? '' : `<p class="note">${k === 'binek' ? 'Önce bir binek kazan. Tulpar, göktaşı görevinin sonunda gelir.' : 'Önce bir kanat kazan. İlki “Göğe binmek” görevinin armağanı, ötekiler boss ve etkinlik ganimeti.'}</p>`}
${n >= YILN ? '<div class="det"><h4>En ulu biçim</h4><p>Bütün yıldızlar yandı.</p></div>' : `<div class="det"><div class="row" style="margin:0"><button class="btn gold" data-a="glbes" data-v="${k}" ${ok ? '' : 'disabled'}>${k === 'binek' ? 'Besle' : 'Tüy ekle'}</button><button class="btn sec" data-a="glbec" data-v="${k}" ${ok ? '' : 'disabled'}>Basamağa kadar</button><span class="cost">${bd.m} ${Y.mad}, ${fmt(bd.au)} altın${f > 0 ? ` · SG <b class="up">+${Sg.kisa(f)}</b>` : ''}</span></div><p class="note" style="margin-top:8px">Her seferinde tutar. ${10 - y} yıldız sonra ${b + 1}. basamak: <b>${Y.bs[b + 1]}</b>.</p></div>`}
<h3>Verdiği güç</h3>${T || T2 ? Guc.sat(T2 || T, T && T2 ? T : null) : ''}<p class="note">Yıldızlar bütün ${k === 'binek' ? 'bineklerin' : 'kanatların'} için geçerlidir. Yenisini taksan da kaybolmaz.</p>
<h3>Basamaklar</h3><div class="kzs">${Y.bs.slice(1).map((a, i) => `<div class="${b > i ? 'var' : ''}"><b>${a}</b><small>${(i + 1) * 10} yıldız: ${k === 'binek' ? ['nallarından ışık saçılır', 'yelesinden kor dökülür', 'bastığı yerde halka açılır', 'ardında yıldız tozu kalır', 'göğün bütün ışığını taşır'][i] : ['tüylerinden ışık süzülür', 'kanatların büyür', 'damarları tutuşur', 'açılınca göğü örter', 'en geniş, en parlak biçim'][i]}</small></div>`).join('')}</div>
<h3>${Y.mad[0].toLocaleUpperCase('tr') + Y.mad.slice(1)} nereden gelir?</h3><p>${ned}</p>`;
  },
  stage(U_) {
    const S = G.S, t = U_.tab; if (t === 'binek') { const i = S.mt || 0, m = MOUNTS[i]; return [Stage.mount(m.k), { h: 3.1, w: 3.4, c: YILR[Gelis.basamak('binek')] || '#8fd4ff', yaw: .7 }, m.ad, m.ad]; }
    if (t === 'kanat') { const p = JSON.parse(JSON.stringify(G.pl.p)); if (!p.wn) p.wn = ['#ffb23e', '#fff6e6', 0]; p.wn[3] = Gelis.basamak('kanat'); return [Stage.hero(p), { h: 2.7, w: 2.8, c: p.wn[0], yaw: PI + .5 }, YIL.kanat.bs[Gelis.basamak('kanat')], 'kanat']; }
    const b = Gelis.soyum(); return [Stage.hero(G.pl.p), { h: 2.4, w: 1.8, c: t === 'soy' && b && b.n > 1 ? SOYL[b.i].c : CCOL[S.cls], yaw: .35 }, S.name, 'güç'];
  }
};
Object.assign(ACT, {
  glyer(v, U_) { U_.st.y = v; U_.st.h = null; UI.redraw(); }, glcik(v) { const [s, i] = v.split(':'); Gelis.cikar(s, +i); Snd.fx('ui'); UI.redraw(); },
  gltas(v, U_) { const [k, l] = v.split(':'); U_.st.t = [k, +l]; UI.redraw(); }, gltak(v, U_) { const s = U_.st; if (Gelis.tak(s.y || 'silah', ...s.t)) Snd.fx('anvil'); else UI.toast('Bu yerde daha iyisi takılı'); UI.redraw(); },
  glsin() { const o = G.power(), y = JSON.stringify(Gelis.d.y); G.S.tss = 1; Gelis.dagit(); const f = G.power() - o; Snd.fx('anvil'); UI.toast(JSON.stringify(Gelis.d.y) === y ? 'Taşların zaten sınıfına göre dizili' : f < 0 ? 'Taşların sınıfına göre dizildi. Vuruşların sertleşir, SG ' + Sg.kisa(-f) + ' azalır' : 'Taşların sınıfına göre dizildi · SG +' + Sg.kisa(f), 'good'); UI.redraw(); },
  gldag() { const o = G.power(); G.S.tss = 0; Gelis.dagit(); Snd.fx('anvil'); UI.toast('Taşların takıldı · SG +' + Sg.kisa(Math.max(0, G.power() - o)), 'good'); UI.redraw(); },
  glbir(v, U_) { const [k, l] = U_.st.t; Gelis.d.t[k][l - 1] -= 3; Gelis.d.t[k][l]++; if (Gelis.say(k, l) < 1) U_.st.t = [k, l + 1]; Snd.fx('rare'); G.save(1); UI.redraw(); }, glhep() { const n = Gelis.hepsi(); if (n) { Snd.fx('rare'); UI.toast(n + ' taş bir üst basamağa çıktı', 'good'); } UI.redraw(); },
  glsoy(v, U_) { U_.st.h = +v; UI.redraw(); }, glcag(v, U_) { const s = U_.st, K = Object.keys(SLOT), y = K.includes(s.y) && G.S.eq[s.y] ? s.y : K.find(k => G.S.eq[k]); if (Gelis.soyDegis(G.S.eq[y], s.h)) { s.h = null; Snd.fx('anvil'); UI.redraw(1); } },
  glbes(v) { if (Gelis.besle(v)) UI.redraw(Gelis.d[v] % 10 === 0 ? 1 : 0); }, glbec(v) { const n = Gelis.besle(v, 1); if (n) { UI.toast(n + ' yıldız yandı', 'good'); UI.redraw(Gelis.d[v] % 10 === 0 ? 1 : 0); } },
  geliste(v) { UI.open('gelis'); if (v && v !== 'tas') $(`#panel .tabs [data-t="${v}"]`)?.click(); }, gucdag() { const o = G.power(); Gelis.dagit(); Snd.fx('anvil'); UI.toast('SG +' + Sg.kisa(Math.max(0, G.power() - o)), 'good'); UI.redraw(1); }
});
UNV.push(
  { k: 'gel1', g: 'gelisim', r: 2, ad: 'Taş Yontan', s: 'Bir taşı 5. basamağa çıkar', n: 5, h: S => Math.max(0, ...TASK.map(k => (S.gl?.t?.[k] || []).reduce((a, v, i) => v ? i + 1 : a, 0)), ...Object.values(S.gl?.y || {}).flat().map(g => g ? g[1] : 0)), o: { atk: 2, hp: 2 } },
  { k: 'gel2', g: 'gelisim', r: 3, ad: 'Soyunun Eri', s: 'Aynı soydan beş parça kuşan', n: 5, h: S => S === G.S ? Gelis.soyum()?.n || 0 : 0, o: { atk: 3, def: 4, hp: 2 } },
  { k: 'gel3', g: 'gelisim', r: 3, ad: 'Rüzgâr Nallı', s: 'Bineğini 20 yıldıza çıkar', n: 20, h: S => S.gl?.binek || 0, o: { bn: 8, hp: 3, spd: 2 } },
  { k: 'gel4', g: 'gelisim', r: 5, ad: 'Göğü Örten', s: 'Kanadını 40 yıldıza çıkar', n: 40, h: S => S.gl?.kanat || 0, o: { atk: 7, kh: 14, crit: 2 } }
);
