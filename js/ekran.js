'use strict';
/* ==================== TEMİZ EKRAN ==================== */
/* Oyun ekranında yalnız gereken durur: kalıcı etiketler ufak bir çipe iner, haberler süresi dolunca gider. */
const Ekran = {
  t: 0, OMUR: 7500,
  kur() { const g = $('#gmo'), r = $('#tr'); if (g && r && g.parentNode !== r) r.append(g); },
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = .4; const z = performance.now();
    /* dünya bossu yalnız uyanıkken ve uyanmasına üç dakika kala görünür; her saati takvimde yazar */
    const b = $('#boss'), v = !!G.bossK && Math.ceil(G.bossT || 0) <= 180; if (b.hidden === v) b.hidden = !v;
    const o = $('#on'), m = o.textContent, n = (m.match(/\d+/) || ['+'])[0]; if (o.dataset.n !== n) o.dataset.n = n; if (m && o.getAttribute('aria-label') !== m) o.setAttribute('aria-label', m);
    /* sohbet satırının süresi canlandırmaya bırakılmaz: telefonda "hareketi azalt" açıksa da satır gider */
    const L = $('#log').children; for (let i = L.length - 1, k = 0; i >= 0 && k < 12; i--, k++) { const p = L[i]; if (!p._z) p._z = z; else if (z - p._z > this.OMUR && !p.classList.contains('eski')) p.classList.add('eski'); }
  }
};
{
  const en = UI.enter; UI.enter = function () { const r = en.call(this); Ekran.kur(); return r; };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Ekran.adim(dt); return r; };
}
