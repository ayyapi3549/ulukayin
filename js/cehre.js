'use strict';
/* ==================== ÇEHRE: yüz, saç ve boya düzenleyicisi ==================== */
/* Aynı düzenleyici iki yerde çalışır: yeni kahraman yaparken (Title) ve oyunda Ayna sayfasında (PAN.ayna).
   Görünüş tek kısa koddur (Yuz.yaz / Yuz.oku). Kayıtta S.yz, ağda profilin yz alanı olarak durur. */
const YHAZ = [[ // hazır erkek yüzleri: her biri tek bir hava, saç, göz ve boya birbirine uyan bir takım
  ['Tunga', { tn: 3, gr: 1, s1: 1, sm: 7, ks: 3, kk: 6, sk: 1, _cg: 11 }], ['Ayaz', { tn: 0, gr: 10, s1: 11, s2: 20, sm: 8, ks: 0, sk: 0, _cg: 8, _ek: 13, _gc: 12, dv: 5, dq: 10 }],
  ['Boran', { tn: 6, gr: 3, s1: 0, sm: 11, ks: 6, sk: 5, kk: 7, _cg: 13, _yd: 11, _bg: 12 }], ['Gece', { tn: 0, gr: 12, s1: 0, s3: 16, sm: 1, ks: 5, sk: 0, el: 1, fr: 5, fy: 2, _cg: 7, _gb: 11, _gc: 13 }],
  ['Alp Er', { tn: 2, gr: 8, s1: 4, sm: 14, ks: 1, sk: 5, kk: 5, _ek: 12, _cu: 12 }], ['Kor', { tn: 4, gr: 15, s1: 5, s2: 7, sm: 10, ks: 7, sk: 1, dv: 7, dq: 3, _gc: 13 }],
  ['Gümüş', { tn: 1, gr: 11, s1: 10, sm: 4, ks: 4, sk: 4, _ek: 14, _yg: 9 }], ['Bozkır', { tn: 7, gr: 2, s1: 0, sm: 15, ks: 3, kk: 6, sk: 1, _cg: 12 }]
], [ // hazır kadın yüzleri
  ['Umay', { tn: 3, gr: 2, s1: 2, s2: 5, sm: 2, dr: 0, dy: 4, dp: 5, fr: 15, fy: 3, el: 1, kp: 2 }], ['Aysu', { tn: 1, gr: 10, s1: 11, s2: 20, sm: 9, ks: 2, kr: 11, fr: 16, fy: 4, dr: 0, dy: 4, dp: 7, lr: 6, ly: 3, el: 1, kp: 4, dv: 5, dq: 10, _gb: 12 }],
  ['Alev', { tn: 2, gr: 6, s1: 5, s2: 7, sm: 12, fr: 14, fy: 5, dr: 3, dy: 6, dp: 6, el: 2, kp: 4, ci: 2, _gc: 12, _au: 11 }], ['Gece', { tn: 1, gr: 12, s1: 0, s3: 16, sm: 6, ks: 4, fr: 17, fy: 6, dr: 4, dy: 8, dp: 7, el: 3, kp: 5, bn: 5, ly: 2, _gc: 13, _cg: 8 }],
  ['Lale', { tn: 2, gr: 1, s1: 14, s2: 10, sm: 3, kr: 4, fr: 0, fy: 4, dr: 6, dy: 5, dp: 8, lr: 6, ly: 4, el: 2, kp: 3, bn: 1, _gb: 12 }], ['Peri', { tn: 1, gr: 12, s1: 9, s2: 17, sm: 1, fr: 8, fy: 3, dr: 0, dy: 4, dp: 8, lr: 6, ly: 3, el: 1, kp: 3, dv: 8, dq: 16, _gb: 13, _ks: 18 }],
  ['Bala', { tn: 5, gr: 3, s1: 1, s2: 8, sm: 5, fr: 14, fy: 4, dr: 14, dy: 5, dp: 5, el: 2, kp: 3, dv: 2, dq: 13, _au: 12, _al: 12 }], ['Yeşim', { tn: 3, gr: 6, s1: 0, s2: 21, sm: 4, fr: 12, fy: 4, dr: 4, dy: 5, dp: 5, el: 3, kp: 3, dv: 10, dq: 13, _ek: 12 }]
]];
/** çift taraflı kaydırıcı adları */
const YADK = { yg: 'Yüz genişliği', yd: 'Dolgunluk', ya: 'Yanaklar', ek: 'Elmacık kemiği', cg: 'Çene genişliği', cu: 'Çene uzunluğu', cp: 'Çene çıkıklığı', gb: 'Göz büyüklüğü', gc: 'Göz çekikliği', ga: 'Gözlerin arası', gy: 'Göz açıklığı', gk: 'Göz kapağı', bg: 'Burun genişliği', bu: 'Burun uzunluğu', bk: 'Burun kemeri', bc: 'Burun ucu', bh: 'Burun dolgunluğu', ag: 'Ağız genişliği', au: 'Üst dudak', al: 'Alt dudak', ak: 'Dudak kenarları', ay: 'Ağız yeri', ky: 'Kaş yüksekliği', kb: 'Kulak büyüklüğü', ks: 'Kulak ucu' },
  YADS = { gi: 'Göz bebeği büyüklüğü', kk: 'Kaş kalınlığı', fy: 'Farın yoğunluğu', ly: 'Allığın yoğunluğu', dy: 'Rujun yoğunluğu', dp: 'Dudak parlaklığı' };
Object.assign(GL, { yuzg: '<path d="M12 2c5 0 8 3.4 8 8.500 0 6-4 11.500-8 11.500S4 16.500 4 10.500C4 5.400 7 2 12 2z"/><path d="M7.500 10.500h2.500M14 10.500h2.500M10 17c1.300.8 2.700.8 4 0" class="hl"/>', yuzler: '<path d="M8 3c3 0 5 2.200 5 5.300 0 3.700-2.500 7.200-5 7.200s-5-3.500-5-7.200C3 5.200 5 3 8 3z"/><path d="M16 8.500c3 0 5 2.200 5 5.300 0 3.700-2.500 7.200-5 7.200-1.700 0-3.300-1.600-4.200-3.800 2-1.700 3.300-4.900 3.300-8.700z"/>', goz: '<path d="M1.500 12C4.500 7 8 4.800 12 4.800S19.500 7 22.500 12C19.500 17 16 19.200 12 19.200S4.500 17 1.500 12z"/><circle cx="12" cy="12" r="4.300" class="h"/><circle cx="12" cy="12" r="1.700"/>', kasg: '<path d="M2 11.500C5 6 12 3.500 22 7.500c-7-1-12.500.300-16 4.700z"/><path d="M5 17c3.500 3 10.500 3 14 0M8 19.200l-1 2.300M12 20v2.500M16 19.200l1 2.300" class="l"/>', burun: '<path d="M12.500 2v8.500c0 1 2.700 2.200 2.700 4 0 1.300-1.200 2-3.200 2s-3.700-.7-3.700-2" class="l"/><path d="M5 19.500c3-1.600 5-1.500 7-.6 2-.9 4-1 7 .6-2 2-4.300 3-7 3s-5-1-7-3z"/>', makyaj: '<path d="M9 9.500V5.500L14 2v7.500z"/><path d="M8 10.500h7V14H8zM7 15h9v7H7z"/>', sacg: '<path d="M12 2c5.500 0 8.500 3.600 8.500 9v10.500c-1.800-.5-3-1.700-3.500-3.500.3-3.500 0-6-.8-8.300C13.500 9.500 11 8.300 9.500 6.500 8.800 8.500 7.800 9.700 6.900 10.500c-.3 2.500-.2 5 .1 7.500-.5 1.800-1.700 3-3.500 3.500V11C3.500 5.600 6.500 2 12 2z"/>', dovme: '<path d="M4 20.500 5.500 15 16 4.500l3.500 3.500L9 18.500z"/><path d="M14 6.500l3.500 3.500" class="hl"/><path d="M13 21h8" class="l"/>', zar: '<path d="M12 1.800 21.500 7v10L12 22.200 2.500 17V7z"/><path d="M12 12v10M12 12 2.700 7M12 12l9.300-5" class="hl"/><circle cx="12" cy="7" r="1.400" class="h"/><circle cx="7" cy="14.500" r="1.300" class="h"/><circle cx="16" cy="13" r="1.200" class="h"/><circle cx="18" cy="16.500" r="1.200" class="h"/>' });
const YSEK = [['hazir', 'Yüzler', 'yuzler'], ['yuz', 'Yüz', 'yuzg'], ['goz', 'Göz', 'goz'], ['kas', 'Kaş', 'kasg'], ['agiz', 'Burun, ağız', 'burun'], ['makyaj', 'Makyaj', 'makyaj'], ['sac', 'Saç', 'sacg'], ['boya', 'Yüz boyası', 'dovme']];

const Cehre = {
  y: null, g: 0, on: null,
  SAD: ['Saçsız', 'Uzun açık', 'Dalgalı', 'At kuyruğu', 'Yarım topuz', 'İki örgü', 'Küt', 'Dağınık', 'Geriye taralı', 'Prenses', 'Yandan dökük', 'Sıkı örgü', 'Yan örgü', 'Asimetrik küt', 'Kısa', 'Kıvırcık'],
  /** eski kayıtta görünüş kodu yoksa ten ve saç renginden kurulur */
  kod(S) { if (S.yz && Yuz.oku(S.yz, S.body)) return S.yz; const b = S.body ? 1 : 0, y = Yuz.yeni(b, { tn: [1, 2, 4, 6][S.skin | 0] ?? 1, s1: [0, 3, 8, 10, 5][S.hair | 0] ?? 1, sm: b ? { alp: 2, yayci: 3, kam: 5, boru: 7 }[S.cls] || 1 : { alp: 8, yayci: 4, kam: 1, boru: 7 }[S.cls] || 7 }); return Yuz.yaz(y); },
  /** ağdan gelen kod: yalnız geçerli değerler geçer */
  temiz(s, g) { if (typeof s !== 'string' || s.length > 60) return null; const y = Yuz.oku(s, g); return y ? Yuz.yaz(y) : null; },
  hazir(g, i) { const [, o] = YHAZ[g ? 1 : 0][i]; return Yuz.yeni(g, o); },
  /** rastgele ama yakışan bir yüz: ölçüler ortaya yakın, saç renkleri çoğunlukla doğal */
  rast(g, r = Math.random) {
    const n = (a, b) => a + Math.floor(r() * (b - a + 1)), o = {}; for (const k of YKAY) o['_' + k] = clamp(Math.round(10 + (r() + r() + r() - 1.5) * 7), 3, 17); o._ks = r() < .15 ? n(8, 20) : 0; o.tn = r() < .82 ? n(0, 8) : n(9, 15); o.gr = n(0, 17); if (r() < .07) o.g2 = n(1, 18); o.gp = r() < .85 ? 0 : n(1, 3); o.s1 = r() < .62 ? n(0, 9) : n(10, 23); if (r() < .3) o.s2 = n(1, 24); if (r() < .2) o.s3 = n(1, 24); { const L = g ? [1, 1, 2, 2, 3, 4, 5, 6, 9, 10, 12, 12, 13, 15] : [7, 7, 8, 8, 14, 14, 10, 15, 11, 1, 2, 4]; o.sm = !g && r() < .06 ? 0 : L[n(0, L.length - 1)]; } o.ks = n(0, 7); o.kk = n(3, 7); o.bn = r() < .75 ? 0 : n(1, 5); o.ci = r() < .8 ? 0 : n(1, 3); if (r() < .24) { o.dv = n(1, 11); o.dq = n(0, 17); }
    if (g) { o.kp = n(2, 5); o.el = n(0, 4); o.fr = n(0, 17); o.fy = n(1, 8); o.lr = n(0, 2); o.ly = n(2, 5); o.dr = n(0, 7); o.dy = n(3, 9); o.dp = n(3, 9); } else { o.sk = r() < .45 ? 0 : n(1, 5); if (r() < .15) { o.el = n(1, 3); o.fr = n(8, 17); o.fy = n(2, 6); } } return Yuz.yeni(g, o);
  },
  /** başkalarının (yapay yolcuların) yüzü adından türer: her girişte aynı kalır */
  ad(ad, g) { return Yuz.yaz(this.rast(g, mulberry(hashStr('yüz' + ad)))); },
  /* ---------- çizim ---------- */
  resim(i) { return `background-position:${(i % 8) / 7 * 100}% ${Math.floor(i / 8) / 5 * 100}%`; },
  renkler(ad, k, L, on) { const v = this.y[k], b = on ? 1 : 0; return `<h4>${ad}</h4><div class="yrk" role="group" aria-label="${ad}">${on ? `<button type="button" class="ayn" data-y="${k}" data-v="0" aria-pressed="${!v}">${on}</button>` : ''}${L.map((q, i) => `<button type="button" class="sw" style="--c:${q[1]}" data-y="${k}" data-v="${i + b}" aria-label="${q[0]}" title="${q[0]}" aria-pressed="${v === i + b}"></button>`).join('')}</div>`; },
  secim(ad, k, L) { return `<h4>${ad}</h4><div class="yse" role="group" aria-label="${ad}">${L.map((q, i) => `<button type="button" data-y="${k}" data-v="${i}" aria-pressed="${this.y[k] === i}">${q}</button>`).join('')}</div>`; },
  kay(L) { return `<div class="ykay">${L.map(k => { const s = k in YADS, n = s ? 10 : 20, v = this.y[s ? k : '_' + k] ?? 10; return `<label><span>${s ? YADS[k] : YADK[k]}</span><input type="range" min="0" max="${n}" step="1" value="${v}" data-y="${s ? k : '_' + k}" style="--v:${v / n * 100}%"></label>`; }).join('')}</div>`; },
  kasSim(i) { const K = KASB[i], X = t => (t - K[0]) / (K[1] - K[0]), P = []; for (let j = 0; j <= 12; j++) { const t = j / 12; P.push([K[0] + (K[1] - K[0]) * t, lerp(K[2], K[3], t) - K[4] * Math.sin(PI * Math.pow(t, 1.35)), K[5] * (.62 + .38 * Math.min(1, t / .16)) * (1 - .8 * t * t)]); } return `<svg viewBox="40 284 122 40" aria-hidden="true"><path d="M${P.map(p => p[0].toFixed(1) + ' ' + (p[1] - p[2]).toFixed(1)).join('L')}L${P.reverse().map(p => p[0].toFixed(1) + ' ' + (p[1] + p[2]).toFixed(1)).join('L')}Z"/></svg><span class="gzl">${i + 1}. kaş</span>`; },
  dovSim(i) { if (!i) return 'Yok'; this.dv ||= {}; if (!this.dv[i]) { const s = Yuz.dovme(i).image, c = document.createElement('canvas'); c.width = c.height = 96; const q = c.getContext('2d'); q.fillStyle = '#dba986'; q.beginPath(); q.ellipse(48, 47, 37, 46, 0, 0, 7); q.fill(); q.fillStyle = '#4a2c20'; for (const x of [30.5, 65.5]) { q.beginPath(); q.ellipse(x, 38, 6, 2.8, 0, 0, 7); q.fill(); } q.fillRect(39, 71, 18, 2.400); const t = document.createElement('canvas'); t.width = t.height = 96; const z = t.getContext('2d'); z.drawImage(s, 0, 0, 96, 96); const D = z.getImageData(0, 0, 96, 96), a = D.data; for (let k = 0; k < a.length; k += 4) { a[k + 3] = a[k]; a[k] = 150; a[k + 1] = 18; a[k + 2] = 30; } z.putImageData(D, 0, 0); q.drawImage(t, 0, 0); this.dv[i] = c.toDataURL(); } return `<img alt="" src="${this.dv[i]}"><b>${YDOV[i - 1][0]}</b>`; },
  bebek: ['<circle cx="12" cy="12" r="5"/>', '<path d="M12 4c2.200 5 2.200 11 0 16-2.200-5-2.200-11 0-16z"/>', '<path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', '<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="2.200"/><circle cx="12" cy="12" r="2.800"/>'],
  govde(t) {
    const y = this.y, g = this.g, kar = (i, ad, k, v, on) => `<button type="button" class="yr" data-${k}="${v}" ${on === undefined ? '' : `aria-pressed="${on}"`}><i style="${this.resim(i)}"></i><b>${ad}</b></button>`;
    if (t === 'hazir') return `<div class="yizg">${YHAZ[g].map((q, i) => kar(g * 8 + i, q[0], 'hz', i)).join('')}</div>`;
    if (t === 'yuz') return this.renkler('Ten', 'tn', TEN) + this.kay(['yg', 'yd', 'ya', 'ek', 'cg', 'cu', 'cp', 'kb', 'ks']) + (g ? '' : this.secim('Sakal', 'sk', ['Yok', 'Kirli', 'Bıyık', 'Keçi sakalı', 'Çizgili', 'Gür'])) + this.secim('Çil', 'ci', ['Yok', 'Az', 'Orta', 'Çok']) + this.secim('Ben', 'bn', ['Yok', 'Ağız üstü', 'Göz altı', 'Sol yanak', 'Çene', 'Sağ yanak']);
    if (t === 'goz') return this.renkler('Göz rengi', 'gr', GOZR) + this.renkler('Öteki göz', 'g2', GOZR, 'Aynı') + `<h4>Göz bebeği</h4><div class="yse sm" role="group" aria-label="Göz bebeği">${this.bebek.map((q, i) => `<button type="button" data-y="gp" data-v="${i}" aria-pressed="${y.gp === i}" aria-label="${['Yuvarlak', 'Kedi', 'Yıldız', 'Halka'][i]}"><svg viewBox="0 0 24 24" aria-hidden="true">${q}</svg></button>`).join('')}</div>` + this.kay(['gi', 'gb', 'gy', 'gc', 'ga', 'gk']);
    if (t === 'kas') return `<h4>Kaş biçimi</h4><div class="yse ks" role="group" aria-label="Kaş biçimi">${KASB.map((q, i) => `<button type="button" data-y="ks" data-v="${i}" aria-pressed="${y.ks === i}">${this.kasSim(i)}</button>`).join('')}</div>` + this.kay(['kk', 'ky']) + this.renkler('Kaş rengi', 'kr', SACR, 'Saçla aynı') + this.secim('Kirpik', 'kp', ['Kısa', 'Doğal', 'Uzun', 'Dolgun', 'Kıvrık', 'Yelpaze']) + this.renkler('Kirpik rengi', 'kq', BOYR, 'Kara');
    if (t === 'agiz') return this.kay(['bg', 'bu', 'bk', 'bc', 'bh', 'ag', 'au', 'al', 'ak', 'ay']);
    if (t === 'makyaj') return this.renkler('Ruj', 'dr', BOYR) + this.kay(['dy', 'dp']) + this.renkler('Far', 'fr', BOYR) + this.kay(['fy']) + this.secim('Göz kalemi', 'el', ['Doğal', 'İnce', 'Kuyruklu', 'Keskin', 'Kedi gözü']) + this.renkler('Kalem rengi', 'eq', BOYR) + this.renkler('Allık', 'lr', BOYR) + this.kay(['ly']);
    if (t === 'sac') return `<div class="yizg">${this.SAD.map((q, i) => kar(16 + g * 16 + i, q, 'sc', i, y.sm === i)).join('')}</div>` + this.renkler('Saç rengi', 's1', SACR) + this.renkler('Uçların rengi', 's2', SACR, 'Aynı') + this.renkler('Meç', 's3', SACR, 'Yok');
    return `<div class="yizg dv">${Array.from({ length: YDOV.length + 1 }, (_, i) => `<button type="button" class="yr" data-y="dv" data-v="${i}" aria-pressed="${y.dv === i}">${this.dovSim(i)}</button>`).join('')}</div>` + this.renkler('Boyanın rengi', 'dq', BOYR);
  },
  /** düzenleyiciyi e kutusuna bağlar; f(kod) her değişiklikte çalışır, ciz() seçili bölümü yeniler */
  bagla(e, f, ciz) {
    const de = (k, v) => { this.y[k] = v; f(Yuz.yaz(this.y)); };
    e.addEventListener('click', v => {
      const b = v.target.closest('button'); if (!b || !e.contains(b)) return; const d = b.dataset;
      if (d.hz) { this.y = this.hazir(this.g, +d.hz); Snd.fx('equip'); f(Yuz.yaz(this.y)); $$('[data-hz]', e).forEach(q => q.setAttribute('aria-pressed', q === b)); return; }
      const k = d.sc !== undefined ? 'sm' : d.y; if (!k) return; de(k, +(d.sc ?? d.v)); $$(d.sc !== undefined ? '[data-sc]' : `button[data-y="${k}"]`, e).forEach(q => q.setAttribute('aria-pressed', q === b));
    });
    e.addEventListener('input', v => { const r = v.target; if (r.type !== 'range' || !r.dataset.y) return; r.style.setProperty('--v', r.value / r.max * 100 + '%'); de(r.dataset.y, +r.value); });
  },
  zar(f) { this.y = this.rast(this.g); f(Yuz.yaz(this.y)); }
};

/* ---------- oyundaki Ayna: yüzü, saçı ve boyayı sonradan değiştir ---------- */
PAN.ayna = {
  ad: 'Ayna', st: 1, tabs: YSEK.map(q => [q[0], q[1]]),
  body(U_) { const S = G.S; Cehre.g = S.body ? 1 : 0; if (U_.st.k0 === undefined) { U_.st.k0 = Cehre.kod(S); Cehre.y = Yuz.oku(U_.st.k0, Cehre.g); } return `<div class="yic">${Cehre.govde(U_.tab)}</div><div class="row yalt2"><button class="btn sec" data-a="aynazar">${ic('zar')}Rastgele</button><button class="btn sec" data-a="aynageri" ${Yuz.yaz(Cehre.y) === U_.st.k0 ? 'disabled' : ''}>Geri al</button><button class="btn gold" data-a="aynatamam" ${Yuz.yaz(Cehre.y) === U_.st.k0 ? 'disabled' : ''}>Böyle kalsın</button></div><p class="note">${S.hm === 1 ? 'Şu an başlığın yüzünü örtüyor. Dolap’tan başlığı gizleyebilirsin.' : 'Beğendiğini istediğin zaman, ücretsiz değiştirebilirsin.'}</p>`; },
  after(U_, b) { const e = $('.yic', b); if (e) Cehre.bagla(e, k => { const o = Stage.o?.b; if (o) Bas.guncel(o, k); const d = k === U_.st.k0; $$('.yalt2 .btn', b).slice(1).forEach(q => { q.disabled = d; }); }); },
  stage() { const p = JSON.parse(JSON.stringify(G.pl.p)); p.wn = null; p.au = null; p.l.yz = Yuz.yaz(Cehre.y || Yuz.oku(Cehre.kod(G.S), G.S.body)); delete p.l.mig; const r = Stage.hero(p); return [r, { h: 2.3, w: 1.2, c: '#e8b64e', yaw: .12, spin: 0, ped: false, bas: 1 }, G.S.name, 'Yüzün']; }
};
Object.assign(ACT, {
  aynaac() { UI.open('ayna', 'hazir'); },
  aynazar() { Cehre.zar(k => { Stage.o?.b && Bas.guncel(Stage.o.b, k); }); Snd.fx('equip'); UI.redraw(); },
  aynageri(v, U_) { Cehre.y = Yuz.oku(U_.st.k0, Cehre.g); Stage.o?.b && Bas.guncel(Stage.o.b, U_.st.k0); UI.redraw(); },
  aynatamam(v, U_) { const k = Yuz.yaz(Cehre.y); G.S.yz = k; U_.st.k0 = k; G.look(); UI.dirty = 1; G.save(1); Snd.fx('quest'); UI.toast('Yeni yüzün hazır', 'good'); UI.redraw(); }
});
