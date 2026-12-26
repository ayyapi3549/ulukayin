'use strict';
/* ==================== DİL ==================== */
/* Kod Türkçe yazılır. Paketlenirken görünen her yazı _t(anahtar, 'Türkçe', ...değerler) olur (ulukayin-android/dil/dil.js);
   Türkçe dışındaki dillerin sözlüğü js/dil_<dil>.json dosyasından gelir. Sözlükte olmayan yazı Türkçe kalır. */
const DILL = [['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch'], ['ru', 'Русский'], ['es', 'Español']];
const DILY = 'ulukayin.dil', DILTR = 'tr az tk'.split(' '), DILRU = 'ru uk be kk ky uz tg hy ka tt ba'.split(' '), DILES = 'es ca gl eu'.split(' ');
const DIL = (() => {
  let s = ''; try { s = localStorage.getItem(DILY) || ''; } catch (e) { /* kapalı olabilir */ } if (DILL.some(d => d[0] === s)) return s;
  for (const l of navigator.languages?.length ? navigator.languages : [navigator.language || 'tr']) { const k = String(l).slice(0, 2).toLowerCase(); if (DILTR.includes(k)) return 'tr'; if (DILRU.includes(k)) return 'ru'; if (DILES.includes(k)) return 'es'; if (k === 'de' || k === 'en') return k; }
  return 'en';
})();
/** sayı, saat ve tarih biçimi */
const YER = { tr: 'tr-TR', en: 'en-GB', de: 'de-DE', ru: 'ru-RU', es: 'es-ES' }[DIL];
const Dil = {
  S: null, M: new Map(), P: new Map(), kur: 1, ek_: {},
  yukle(d) { if (d === 'tr') return null; try { const x = new XMLHttpRequest(); x.open('GET', 'js/v312/dil_' + d + '.json', false); x.send(); if (x.status && x.status !== 200) throw 0; return JSON.parse(x.responseText); } catch (e) { console.warn('dil ' + d); return null; } },
  /** paketleme aracındakiyle aynı anahtar */
  no(s) { let a = 0x811c9dc5, b = 0x1b873593; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ c, 0x5bd1e995) >>> 0; } return (a.toString(36) + b.toString(36).slice(-2)).slice(-7); },
  sayi(v) { if (typeof v === 'number') return v; const m = String(v).replace(/<[^>]*>/g, '').match(/\d[\d.,\s\u00a0]*/); return m ? +m[0].replace(/[^\d]/g, '') : 0; },
  /** çoğul biçim: Rusçada üç, ötekilerde iki */
  cok(n, L) { n = Math.abs(n); if (L.length > 2) { const b = n % 10, y = n % 100; return L[Number.isInteger(n) ? b === 1 && y !== 11 ? 0 : b > 1 && b < 5 && (y < 12 || y > 14) ? 1 : 2 : 1]; } return L[n === 1 ? 0 : 1]; },
  /** {0} değer, {0|gün|günler} sayıya uyan sözcük, {0:l} küçük harfle, {0:u} büyük harfle başlar */
  doldur(s, a) {
    let p = this.P.get(s); if (!p) { p = []; let i = 0; for (const m of s.matchAll(/\{(\d+)(?::([lu])|((?:\|[^|}]*)+))?\}/g)) { p.push(s.slice(i, m.index), [+m[1], m[2] || '', m[3] ? m[3].slice(1).split('|') : null]); i = m.index + m[0].length; } p.push(s.slice(i)); this.P.set(s, p); }
    let o = ''; for (const x of p) { if (typeof x === 'string') { o += x; continue; } const v = a[x[0]]; o += x[2] ? this.cok(this.sayi(v), x[2]) : x[1] === 'l' ? kuc(String(v)) : x[1] ? String(v).replace(/^./u, c => c.toLocaleUpperCase(DIL)) : v; } return o;
  },
  /** sayfanın kendi yazıları (index.html) */
  sayfa(k) {
    if (!this.S || !k) return; const c = s => { const t = s.trim(), d = t && this.S[this.no(t)]; return d ? s.replace(t, () => d) : s; }, w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) && n.data.trim()) n.data = c(n.data); }
    for (const e of k.querySelectorAll('[aria-label],[placeholder],[title],[alt]')) for (const o of ['aria-label', 'placeholder', 'title', 'alt']) { const v = e.getAttribute(o); if (v) e.setAttribute(o, c(v)); }
  },

  /* ---- eşya adı: ön ad ve ad ayrı ayrı çevrilir. Türkçede ve İngilizcede ön ad öndedir, ötekilerde sonda ---- */
  sira: d => d === 'tr' || d === 'en',
  /** ad parçasının d dilindeki yazılışı; t: bu dildeki yazılış. Aynı sözcük başka yerde de geçebilir (İngilizcede Takı da Muska da “Charm”), eşya adı olan seçilir: IYE bütün eşya adlarını taşır */
  parca(t, d, D, on) { const L = this.K_.get(t); if (!L) return t; const m = L.find(q => on ? q[0] === this.no(q[1] + '#on') : q[1] in IYE) || L[0]; return d === 'tr' ? m[1] : D?.[m[0]] ?? m[1]; },
  adlar(d) {
    const D = d === DIL ? this.S : this.ek_[d] ||= this.yukle(d) || {}, on = new Map(IPRE.flat().map(q => [q, 0])), ad = new Set(), M = new Map(); for (const L of [ADAB, ZINB, DYRB, Object.values(BOSS)]) for (const B of L) if (B.nin) on.set(B.nin, 0); on.set(MAHZ, 0); for (const T of Object.values(TKM)) for (const k of ['b', 'z']) on.set(T[k].ad, 1); const top = v => typeof v === 'string' ? ad.add(v) : v && Object.values(v).forEach(top); top(INAME);
    if (!this.K_) { this.K_ = new Map(); for (const [i, [t, y]] of this.M) this.K_.has(y) ? this.K_.get(y).push([i, t]) : this.K_.set(y, [[i, t]]); }
    for (const [o, iy] of on) for (const a of ad) { const O = this.parca(o, d, D, !iy), A = this.parca(a, d, D); M.set(d === 'tr' ? adlaTr(O, A, iy) : this.sira(d) ? O + ' ' + A : A + ' ' + (iy ? (d === 'de' ? '„' + O + '“' : '«' + O + '»') : O), [o, a, iy]); } return [M, D];
  },
  /** başka dildeki adı bu dile çevirir; tanınmayan ad (oyuncunun kendi verdiği) olduğu gibi kalır */
  cevir(n, d) {
    if (d === DIL || typeof n !== 'string') return n; const [M, D] = (this.A_ ||= {})[d] ||= this.adlar(d), p = M.get(n); if (p) return adla(...p);
    const T = (this.T_ ||= {})[d] ||= (() => { const Q = new Map(); for (const [i, [t, y]] of this.M) { const x = d === 'tr' ? t : D[i]; if (x && !Q.has(x)) Q.set(x, y); } return Q; })(); return T.get(n) ?? n;
  },
  /** bu dildeki adın Türkçesi: öteki oyunculara Türkçesi gider, herkes kendi dilinde görür */
  tr(n) { if (DIL === 'tr' || typeof n !== 'string') return n; this.adlar('tr'); const m = this.K_.get(n); if (m) return m[0][1]; if (!this.R_) { this.R_ = new Map(); for (const [t, p] of this.adlar('tr')[0]) this.R_.set(adla(...p), t); } return this.R_.get(n) ?? n; },
  yer(n) { return this.cevir(n, 'tr'); },
  /** kayıttaki eşya adları, kaydın yazıldığı dilden bu dile geçer */
  kayit(S) {
    const d = DILL.some(x => x[0] === S.dil) ? S.dil : 'tr'; if (d !== DIL) { const gez = (o, z) => { if (!o || typeof o !== 'object' || z > 6) return; if (typeof o.n === 'string' && typeof o.s === 'string' && SLOT[o.s]) o.n = this.cevir(o.n, d); for (const k in o) gez(o[k], z + 1); }; gez(S, 0); } S.dil = DIL; return S;
  },
  /** seçim penceresi: başlıkta da, oyunun içinde de aynı */
  sor() {
    if ($('#dilp')) return; const e = document.createElement('div'); e.id = 'dilp'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Language'); e.innerHTML = `<div class="gk"><h2>${ic('dunya')}Language</h2><div class="dill">${DILL.map(([k, a]) => `<button type="button" lang="${k}" data-k="${k}" aria-pressed="${k === DIL}">${a}</button>`).join('')}</div></div>`;
    e.onclick = q => { const b = q.target.closest('[data-k]'); if (b && b.dataset.k !== DIL) this.sec(b.dataset.k); else if (b || q.target === e) e.remove(); }; document.body.append(e); $('[aria-pressed=true]', e)?.focus();
  },
  /** başka dildeki yazıdan Türkçe karşılıklar: düş anlatımı ve gezginlerle sohbet Türkçe kurallarla çalışır */
  kural(k) { return (this.R2_ ||= {})[k] ||= (this.S?.[k] || []).map(([a, b]) => [new RegExp('(?:^|[^\\p{L}])(?:' + a + ')(?!\\p{L})', 'giu'), b]); },
  dus(t) { if (!this.S) return t; const A = []; for (const [r, b] of this.kural('_dus')) for (const m of t.matchAll(r)) A.push([m.index, b]); return A.sort((x, y) => x[0] - y[0]).map(x => x[1]).join(' '); },
  soz(t) { const A = []; for (const [r, b] of this.kural('_soz')) { r.lastIndex = 0; if (r.test(t)) A.push(b); } return A.join(' '); },
  sec(k) { if (!DILL.some(d => d[0] === k) || k === DIL) return; try { localStorage.setItem(DILY, k); } catch (e) { return; } try { if (G.started) G.save(1); } catch (e) { /* kayıt sonra */ } location.reload(); }
};
Dil.S = Dil.yukle(DIL); document.documentElement.lang = DIL; Dil.sayfa(document.body);
/* Marhey'de Kiril harfi yok: adlar tuvale çizilmeden önce Alegreya Sans'ın Kiril bölümü insin */
if (DIL === 'ru') for (const k of [500, 700, 800]) document.fonts?.load?.(k + ' 16px "Alegreya Sans"', 'Жя').catch(() => { });
/** çevrilecek yazı. Yüklenirken okunan adlar (eşya, boss, yer) iki yönlü çeviri için akılda tutulur */
const _t = (i, s, ...a) => { const y = Dil.S?.[i] ?? s; if (a.length) return Dil.doldur(y, a); if (Dil.kur && !Dil.M.has(i)) Dil.M.set(i, [s, y]); return y; };
/** tek sözcükten yazı olduğunu araç anlamaz; _y ile sarılan sözcük de sözlüğe girer. İkinci değer: aynı sözcük burada başka anlamda, ayrı çevrilir */
const _y = s => s;
/** cümle içinde küçük harf; Almancada adlar büyük harfle kalır */
const kuc = s => DIL === 'de' ? String(s) : String(s).toLocaleLowerCase(DIL), buyuk1 = s => String(s).replace(/^./u, c => c.toLocaleUpperCase(DIL));
/** yüzde işareti Türkçede sayının önünde, öteki dillerde arkasında */
const _yz = v => DIL === 'tr' ? '%' + v : v + '%';
/** metre: 519 m, Rusçada 519 м */
const _mt = v => v + (DIL === 'ru' ? ' м' : ' m');
/** ondalık ayırıcı */
const ond = s => DIL === 'en' ? String(s) : String(s).replace('.', ',');
