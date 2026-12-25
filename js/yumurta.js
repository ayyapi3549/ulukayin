'use strict';
/* ==================== YUMURTALAR: birer birer ya da onar onar ==================== */
/* Bütün yumurtaların nadirliği buradan çıkar ve oranlar sayfada aynen yazar. Otuz yumurta içinde en az bir
   efsanevi ya da göksel kesindir. Onlu kırmada yavrular hemen kayda geçer, tören yalnız gösteridir:
   oyun ortada kapansa da kimse kaybolmaz. */
const YUMO = { y: [32, 40, 21, 6.2, .8], d: [0, 54, 36, 8.8, 1.2] }, YUMK = 30, YUMD = 12, OZTZ = 15;
/** kervancının altın fiyatları */
const KRVF = { kutu: l => 400 + l * 190, toz: l => 2200 + l * 330 };
/** yumurtanın resmi (oyundaki modelden çekildi) ve özlere göre renk dönüşü */
const YUMH = { ates: 185, su: 25, yel: -20, toprak: 260, isik: 220, golge: 85, buz: 8, simsek: 45 };
/* günde en çok kaç yumurta bulunur: yalnız bosslar ve göktaşları düşürür, sıradan görevler vermez */
const YUMG = [2, 2];
const Yum = {
  cap: () => Gm.mod ? 150 : 30,
  /** t: 'y' yumurta, 'd' Umay'ın düşü; n: sonuncu efsaneviden beri kırılan */
  ra(t, n = G.S.yk | 0) { const r = G.roll(YUMO[t]); return r < 3 && n + 1 >= YUMK ? G.roll([0, 0, 0, 9, 1]) : r; },
  say(ra) { const S = G.S; S.yk = ra > 2 ? 0 : (S.yk | 0) + 1; },
  kalan: () => Math.max(1, YUMK - (G.S.yk | 0)),
  yavru(ra) { const H = PETS0.filter(q => !q.secret && q.ra === ra); return JSON.parse(JSON.stringify(H.length && rnd() < .35 ? pick(rnd, H) : randomPet(Math.floor(rnd() * 1e9), { ra }))); },
  oran(t) { const L = YUMO[t].map((o, i) => o ? `<span style="color:${RAR[i].c}">${RAR[i].ad} %${String(o).replace('.', ',')}</span>` : '').filter(Boolean).join(' '); return `<p class="yor">${L}</p><p class="note">En geç <b>${this.kalan()} yumurta</b> içinde efsanevi ya da göksel çıkar.</p>`; },
  /** elde tutmaya değer mi: katkısı, sonra seviyesi */
  deger: p => .02 + p.ra * .02 + (p.lv || 1) * .002,
  bagli(p) { const S = G.S; return p === S.pets[S.pet] || p.y2 || !!Guc.petK(p); },
  cikar(p) { const S = G.S, i = S.pets.indexOf(p); if (i < 0) return; S.pets.splice(i, 1); if (S.pet > i) S.pet--; },
  /** yer dolduysa en zayıflar göğe salınır, her biri bir düş tozu bırakır */
  sigdir() {
    const S = G.S, R = []; while (S.pets.length > this.cap()) { const z = S.pets.filter(p => !this.bagli(p)).sort((a, b) => this.deger(a) - this.deger(b))[0]; if (!z) break; this.cikar(z); S.dust++; R.push(z); } return R;
  },
  zayif() { return G.S.pets.filter(p => p.ra < 2 && !this.bagli(p)); },
  adet: () => Math.min(10, G.S.yum | 0),
  /** bugün bulunan yumurtalar. İlk beşi kolay, sonrakiler üçte bir olasılıkla çıkar; onuncudan sonra o gün yumurta düşmez */
  get gd() { const S = G.S, g = gunK(); if (!S.ybg || S.ybg.g !== g) S.ybg = { g, n: 0 }; return S.ybg; },
  bul(p) { const d = this.gd; if (d.n >= YUMG[1] || rnd() >= (d.n < YUMG[0] ? p : p / 3)) return false; d.n++; return true; },
  /** L: yavrular. Hepsi kayda geçer, göğe salınanlar döner */
  al(L) { const S = G.S, sv = G.save; let R = []; this.son = []; this.tp = 1; G.save = () => { }; try { for (const p of L) { this.say(p.ra); p.yn = 1; G.addPet(p); } R = this.son || []; } finally { G.save = sv; this.tp = 0; } this.son = null; G.recalc(); UI.dirty = 1; G.save(1); return R; },
  kir(n) { const S = G.S; n = Math.min(n, S.yum | 0); if (n < 1) return; const L = []; let k = S.yk | 0; for (let i = 0; i < n; i++) { const r = this.ra('y', k); k = r > 2 ? 0 : k + 1; L.push(this.yavru(r)); } S.yum -= n; this.toren(L, this.al(L), 'y'); },
  dus(t, n = 10) {
    const S = G.S; if (S.dust < n * YUMD) { UI.toast(n * YUMD + ' düş tozu gerekir'); return; } const L = []; let k = S.yk | 0; for (let i = 0; i < n; i++) { const p = Dream.local(t + ' ' + '·'.repeat(i + 1) + Math.floor(rnd() * 1e6).toString(36).replace(/\d/g, 'x')), r = this.ra('d', k); k = r > 2 ? 0 : k + 1; p.ra = r; L.push(p); }
    S.dust -= n * YUMD; this.metin = t; this.toren(L, this.al(L), 'd');
  },
  /* ---- tören ---- */
  toren(L, R, t) {
    if (UI.cur) UI.close(); UI.dlgClose(); Stage.clear(); const E = $('#egg'), T = $('.et', E), S = G.S, sira = L.map((p, i) => i).sort((a, b) => L[a].ra - L[b].ra || a - b); for (const i of sira) Icon.pet(G.petG(L[i])); /* resimler açılış sırasıyla hazırlanır */ const en = L.reduce((a, b) => this.deger(b) > this.deger(a) ? b : a); E.hidden = false; E.classList.add('on10'); G.eggOn = 2; /* 2: dünya çizilmez */ document.body.classList.add('pan'); Input.k.clear(); Snd.fx('open');
    T.innerHTML = `<h2>${L.length} yumurta</h2><div class="yg10">${L.map((p, i) => `<div class="yn1 r${p.ra}" style="--rc:${RAR[p.ra].c};--ec:${EL[p.el].c};--i:${i}"><i class="isi"></i>${smR(yumR(p.ra), 'kb')}<img class="yv" alt="" src="${Icon.pet(G.petG(p))}"><span><b>${esc(p.ad)}</b><small>${RAR[p.ra].ad} · ${EL[p.el].ad}</small>${R.includes(p) ? '<em>Göğe salındı</em>' : ''}</span></div>`).join('')}</div><div class="yna"><p class="note">Dokunursan hepsi birden açılır.</p></div>`;
    const K = $$('.yn1', T); let sab = 5000, hiz = 0, bit = 0; const no = this.no = (this.no | 0) + 1; T.onclick = e => { if (!bit && !e.target.closest('button')) hiz = 1; };
    const hazir = i => { const a = $('.yv', K[i]); return !a.src.startsWith(YERT); }, ac = i => { K[i].classList.add('ac'); const r = L[i].ra; Snd.fx('egg', .8 + r * .12); if (r > 2) Snd.fx('rare'); };
    (async () => {
      await wait(500); for (const i of sira) { if (this.no !== no) return; while (!hazir(i) && sab > 0) { await wait(50); sab -= 50; } K[i].classList.add('cat'); await wait(hiz ? 20 : L[i].ra > 2 ? 620 : 170); if (this.no !== no) return; ac(i); await wait(hiz ? 30 : L[i].ra > 2 ? 520 : 130); }
      await wait(hiz ? 200 : 500); if (this.no !== no) return; bit = 1; const n = t === 'y' ? this.adet() : S.dust >= 10 * YUMD ? 10 : 0, y = S.pets[S.pet], iyi = !R.includes(en) && en !== y && (!y || this.olc(en) > this.olc(y)), z = this.zayif().length;
      $('.yna', T).innerHTML = `<p>En iyisi <b style="color:${RAR[en.ra].c}">${esc(en.ad)}</b>, ${RAR[en.ra].ad.toLocaleLowerCase('tr')}.${R.length ? ` Yerin doldu: en zayıf ${R.length} yoldaş göğe salındı, +${R.length} düş tozu.` : ''}</p><div class="row"><button class="btn gold" data-y="son">Tamam</button>${n ? `<button class="btn gold" data-y="yine">${t === 'y' ? `${n} tane daha kır` : '10 düş daha, ${10 * YUMD} düş tozu'}</button>` : ''}${iyi ? `<button class="btn sec" data-y="en">${esc(en.ad)} yanıma gelsin</button>` : ''}${z ? `<button class="btn sec" data-y="sal">Sıradan ve nadirleri sal: +${z} düş tozu</button>` : ''}</div>`;
      for (const b of $$('[data-y]', T)) b.onclick = () => { const k = b.dataset.y; if (k === 'yine') { t === 'y' ? this.kir(10) : this.dus(this.metin, 10); return; } if (k === 'sal') { const n = this.sal(); K.forEach((q, i) => { if (!S.pets.includes(L[i]) && !$('em', q)) $('span', q).insertAdjacentHTML('beforeend', '<em>Göğe salındı</em>'); }); b.remove(); UI.toast(n + ' yoldaş göğe karıştı: +' + n + ' düş tozu', 'dust'); return; } if (k === 'en') { S.pet = S.pets.indexOf(en); G.recalc(); G.save(1); } this.kapat(S.pets.includes(en) ? en : null); }; $('[data-y]', T).focus({ preventScroll: true });
    })();
  },
  olc(p) { const S = G.S, i = S.pets.indexOf(p); return i < 0 ? 0 : Guclu.petler().find(q => q[0] === i)?.[2] || 0; },
  sal() { const L = this.zayif(), S = G.S; for (const p of L) { this.cikar(p); S.dust++; } if (L.length) { Snd.fx('coin'); G.recalc(); UI.dirty = 1; G.save(1); } return L.length; },
  kapat(p) { const E = $('#egg'); this.no++; E.hidden = true; E.classList.remove('on10'); $('.et', E).onclick = null; $('.et', E).innerHTML = ''; G.eggOn = 0; document.body.classList.remove('pan'); UI.open('yoldas', 'pet'); if (p && UI.cur === 'yoldas') { UI.U_.st.p = Math.max(0, G.S.pets.indexOf(p)); UI.redraw(1); } },
  /** Yoldaş sayfasının başındaki kutu */
  kutu() {
    const n = G.S.yum | 0; if (!n) return ''; const on = Math.min(10, n);
    return `<div class="det yumk">${smR(n > 0 && G.S.yk >= YUMK - 5 ? 'y_efsanevi' : 'y_destansi')}<div><h4>${n} yumurtan var</h4><p class="note">Bugün ${Math.min(YUMG[1], this.gd.n)} / ${YUMG[1]} yumurta buldun</p>${this.oran('y')}<div class="row"><button class="btn gold" data-a="ycat">1 tane kır</button>${n > 1 ? `<button class="btn gold" data-a="ycat10">${n < 10 ? `Hepsini kır (${n})` : '10 tane kır'}</button>` : ''}</div></div></div>`;
  }
};
Object.assign(ACT, {
  ycat10() { Yum.kir(10); },
  ysal(v, U_) { const n = Yum.zayif().length; if (!n) return; if (!U_.st.ys) { U_.st.ys = 1; UI.redraw(1); return; } U_.st.ys = 0; const p = G.S.pets[U_.st.p ?? G.S.pet]; Yum.sal(); U_.st.p = Math.max(0, G.S.pets.indexOf(p)); UI.toast(n + ' yoldaş göğe karıştı: +' + n + ' düş tozu', 'dust'); UI.redraw(1); },
  dus10(v, U_) { Yum.dus(dusAl(U_), 10); }
});
