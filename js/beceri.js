'use strict';
/* ==================== BECERİ KADEMELERİ VE DOĞUŞTAN GÜÇLER ==================== */
/* Her iç seviye (yaklaşık on görünen seviye) bir puan verir. Dört beceri on beşer kademe, üç doğuştan güç on dörder basamak alır.
   4., 7. ve 10. kademede beceriye bir ek seçilir; seçim sonradan parasız değişir. */
const BKN = 14, BPN = 14, BEK = [3, 6, 9];
const BEKS = {
  vur: [[['Geniş', 'Etki alanı %18 büyür', { r: 1.18 }], ['Keskin', 'Hasarı %12 artar', { k: 1.12 }]], [['Çevik', '%15 daha çabuk dolar', { cd: .85 }], ['Tutumlu', '%40 daha az ruh harcar', { mp: .6 }]], [['Yankı', '%35 olasılıkla kendiliğinden bir kez daha, yarı güçle çıkar', { yan: 1 }], ['Kutlu', 'Değdiği her düşman canının %1,2’sini geri verir, en çok %5', { kut: 1 }]]],
  dest: [[['Uzun Soluk', 'Etkisi %25 uzun sürer', { s: 1.25 }], ['Gür Öz', 'Şifası ve ruhların gücü %20 artar', { h: 1.2, k: 1.2 }]], [['Çevik', '%15 daha çabuk dolar', { cd: .85 }], ['Tutumlu', '%40 daha az ruh harcar', { mp: .6 }]], [['Taze Kan', 'Kullanınca öbür becerilerin 3 saniye erken dolar', { taz: 1 }], ['Kutlu El', 'Kullanınca canının %8’i geri gelir', { kel: 1 }]]]
};
const BDOG = [
  { k: 'soluk', ad: 'Derin Soluk', ic: 'howl', s: 'Saldırı ve ruh yenilenmesi', o: { atk: 1.1, rh: 3 } },
  { k: 'yurek', ad: 'Kaya Yürek', ic: 'shield', s: 'Can ve savunma', o: { hp: 1.4, def: 1.2 } },
  { k: 'goz', ad: 'Keskin Göz', ic: 'claw', s: 'Kritik şansı ve hasarı', o: { crit: .5, kh: 2 } }
], BOYN = { alp: ['a4', 'spin', 'roar', 'roar'], yayci: ['shoot', 'shoot', 'roll', 'shoot'], kam: ['cast', 'cast', 'cast', 'cast'], boru: ['a1', 'spin', 'roar', 'roar'] };

const Bec = {
  get d() { const S = G.S; let d = S.bc; if (d && d._ok) return d; if (!d || typeof d !== 'object') d = {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0))), r = { r: [0, 1, 2, 3].map(i => n(d.r?.[i], BKN)), p: BDOG.map((_, i) => n(d.p?.[i], BPN)), s: [0, 1, 2, 3].map(i => [0, 1, 2].map(j => d.s?.[i]?.[j] ? 1 : 0)) }; Object.defineProperty(r, '_ok', { value: 1 }); return S.bc = r; },
  top() { const d = this.d; return d.r.reduce((a, b) => a + b, 0); },
  harcanan() { const d = this.d; return this.top() + d.p.reduce((a, b) => a + b, 0); },
  bos() { return Math.max(0, G.S.lvl - 1 - this.harcanan()); },
  ekler: i => BEKS[becl()[i].k ? 'vur' : 'dest'],
  /** becerinin o anki çarpanları */
  ham(i) { const d = this.d, n = d.r[i], b = { n, k: 1 + n * .07, r: 1, cd: 1, mp: 1, s: 1 + n * .03, h: 1 + n * .05 }, E = this.ekler(i); BEK.forEach((e, j) => { if (n < e) return; const o = E[j][d.s[i][j]][2]; for (const q in o) b[q] = typeof b[q] === 'number' ? b[q] * o[q] : o[q]; }); return b; },
  acik: i => G.S.lvl >= [1, 2, 4, 6][i],
  art(i, sessiz) { const d = this.d; if (!this.bos() || d.r[i] >= BKN || !this.acik(i)) return 0; d.r[i]++; if (!sessiz) this.son(); return 1; },
  dog(i, sessiz) { const d = this.d; if (!this.bos() || d.p[i] >= BPN) return 0; d.p[i]++; if (!sessiz) this.son(); return 1; },
  son() { G.recalc(); G.save(1); },
  /** dengeli dağıtım: önce açık beceriler, araya doğuştan güçler */
  dagit() { let n = 0; for (let g = 0; g < 80 && this.bos(); g++) { const d = this.d, S = [0, 1, 2, 3].filter(i => this.acik(i) && d.r[i] < BKN).sort((a, b) => d.r[a] - d.r[b] || a - b)[0], P = [0, 1, 2].filter(i => d.p[i] < BPN).sort((a, b) => d.p[a] - d.p[b] || a - b)[0], q = P !== undefined && (S === undefined || d.p[P] * 1.7 + 1.5 < d.r[S]); if (q ? this.dog(P, 1) : S !== undefined && this.art(S, 1)) n++; else break; } if (n) this.son(); return n; },
  sifirla() { const S = G.S; if (S.dust < 5 || !this.harcanan()) return 0; S.dust -= 5; const d = this.d; d.r.fill(0); d.p.fill(0); this.son(); return 1; },
  kat() { const T = {}; this.d.p.forEach((n, i) => { if (n) for (const k in BDOG[i].o) T[k] = Math.round(BDOG[i].o[k] * n * 10) / 10; }); return T; },
  isik() { return this.bos() > 0; },

  /* ---------- kullanım ---------- */
  /** hasarı işleyen işlev: kademe ve ekler burada çarpılır */
  vur(p, i, b, yari = 1) { let kt = 0; return (x, z, r, k, o) => { const n = G.aoe(x, z, r * b.r, k * b.k * yari, Object.assign({ sk: 1 }, o)); if (b.kut && n && kt < .05 && p.alive) { const v = Math.min(.05 - kt, n * .012); kt += v; p.hp = Math.min(p.max, p.hp + p.max * v); UI.dirty = 1; } return n; }; },
  /** beceri çıktıktan sonra: yankı, taze kan, kutlu el */
  ardi(p, i, b, T, t, zincir) {
    if (b.taz) for (let j = 0; j < 4; j++) if (j !== i) p.cds[j] = Math.max(0, p.cds[j] - 3); if (b.kel) { p.hp = Math.min(p.max, p.hp + p.max * .08); Fx.float(V3(p.pos.x, p.pos.y + 2.1, p.pos.z), '+' + Sg.sy(p.max * .08), '#8fffa0', 1.1); }
    if (b.yan && rnd() < .35) setTimeout(() => { if (!p.alive || p.ride || !G.started) return; const Q = t?.alive ? V3(t.pos.x, t.pos.y, t.pos.z) : T, dm = this.vur(p, i, b, .5); dm.chain = (s, g, K) => zincir(s, g, K, .5); Fx.float(V3(p.pos.x, p.pos.y + 2.5, p.pos.z), 'Yankı!', '#ffe08a', 1.3); skillFx(p, i, Q, t, dm); }, 850);
  },

  /* ---------- sayfa ---------- */
  sayfa(U_) {
    const S = G.S, d = this.d, K = becl(), i = clamp(U_.st.b ?? 0, 0, 3), k = K[i], n = d.r[i], b = this.ham(i), E = this.ekler(i), bos = this.bos(), y = v => String(Math.round(v * 10) / 10).replace('.', ','), cd = k.cd * b.cd, dn = n < BKN ? Rehber.dene(() => { d.r[i]++; return () => { d.r[i]--; }; }) : 0;
    return `<div class="unust"><span><b>${bos ? bos + ' beceri puanın var' : 'Bütün puanların dağıtıldı'}</b><small>${G.S.lvl < LVEN ? 'Sıradaki puan ' + sev(G.S.lvl + 1) + '. seviyede' : 'Bütün puanları aldın'}</small></span><span class="unsay"><b>${this.harcanan()}</b><small>harcanan</small></span></div>
${Mizrak.secim()}<div class="bcl">${K.map((q, j) => { const a = this.acik(j); return `<button data-a="bcsec" data-v="${j}" class="${j === i ? 'sel' : ''} ${a ? '' : 'kil'}" aria-pressed="${j === i}">${bcR(q.ic)}<b>${q.ad}</b><small>${a ? d.r[j] + 1 + '. kademe' : sev([1, 2, 4, 6][j]) + '. seviyede'}</small></button>`; }).join('')}</div>
<div class="det"><h4>${k.ad} <small class="note">${n + 1} / ${BKN + 1}</small></h4><p>${k.d}</p><div class="st">${k.k ? `<div>Hasar <b>%${Math.round(k.k * b.k * 100)}${n < BKN ? ` <i class="up">+${Math.round(k.k * 7)}</i>` : ''}</b></div>` : `<div>Etki <b>%${Math.round(b.k * 100)}${n < BKN ? ' <i class="up">+7</i>' : ''}</b></div>`}<div>Bekleme <b>${y(cd)} sn</b></div><div>Ruh <b>${Math.round(k.mp * b.mp)}</b></div></div>
<div class="row"><button class="btn ${bos && n < BKN && this.acik(i) ? 'gold' : ''}" data-a="bcart" data-v="${i}" ${bos && n < BKN && this.acik(i) ? '' : 'disabled'}>${n < BKN ? 'Kademe artır' : 'En yüksek kademe'}</button><button class="btn sec" data-a="bcdene" data-v="${i}">Göster</button>${n < BKN && dn > 0 ? `<span class="note">SG <b class="up">+${Sg.kisa(dn)}</b></span>` : ''}</div>
<div class="bek">${E.map((L, j) => { const a = n >= BEK[j]; return `<div class="${a ? 'ac' : ''}"><small>${BEK[j] + 1}. kademe eki</small>${L.map((e, q) => `<button data-a="bcek" data-v="${i}:${j}:${q}" ${a ? '' : 'disabled'} class="${a && d.s[i][j] === q ? 'sel' : ''}" aria-pressed="${a && d.s[i][j] === q}"><b>${e[0]}</b><span>${e[1]}</span></button>`).join('')}</div>`; }).join('')}</div></div>
<h3>Doğuştan güçler</h3><div class="gul">${BDOG.map((q, j) => { const m = d.p[j], o = Object.keys(q.o).map(z => OZN[z] + ' ' + ozYaz(z, y(q.o[z] * Math.max(1, m)).replace(',', '.'))).join(', '); return `<div class="gu"><span class="kic">${ic(q.ic)}</span><span><b>${q.ad} ${m} / ${BPN}</b><small>${o}</small></span><em></em><button class="btn ${bos && m < BPN ? 'gold' : 'sec'}" data-a="bcdog" data-v="${j}" ${bos && m < BPN ? '' : 'disabled'}>Artır</button></div>`; }).join('')}</div>
<div class="row" style="margin-top:14px"><button class="btn sec" data-a="bcdag" ${bos ? '' : 'disabled'}>Kendiliğinden dağıt</button><button class="btn sec" data-a="bcsif" ${S.dust >= 5 && this.harcanan() ? '' : 'disabled'}>Baştan başla</button><span class="cost">5 düş tozu</span></div>`;
  }
};
{
  const kay = Guc.kaynak; Guc.kaynak = function (dn) { const L = kay.call(this, dn), t = Bec.kat(); if (Object.keys(t).length) L.push(['Doğuştan güçler', t, 'dog']); return L; };
  const isl = Guc.isle; Guc.isle = function (b, o) { const r = isl.call(this, b, o); r.bc = Bec.top(); return r; };
  const K = PAN.kisi, bd = K.body; K.tabs = [['bec', 'Beceriler'], ['kisi', 'Özellikler']]; K.body = function (U_) { return U_.tab === 'bec' ? Bec.sayfa(U_) : bd.call(this, U_); };
  K.stage = U_ => { const r = heroStage(); U_.sah = r[0]; return r; };
}
Object.assign(ACT, {
  bcsec(v, U_) { U_.st.b = +v; UI.redraw(); }, bcart(v) { if (Bec.art(+v)) { Snd.fx('rare'); UI.redraw(); } }, bcdog(v) { if (Bec.dog(+v)) { Snd.fx('ui'); UI.redraw(); } },
  bcek(v) { const [i, j, q] = v.split(':').map(Number); if (Bec.d.r[i] < BEK[j]) return; Bec.d.s[i][j] = q; Bec.son(); Snd.fx('ui'); UI.redraw(); }, bcdag() { const n = Bec.dagit(); if (n) { Snd.fx('rare'); UI.toast(n + ' puan dağıtıldı', 'good'); } UI.redraw(); }, bcsif() { if (Bec.sifirla()) { Snd.fx('ui'); UI.toast('Puanların geri geldi'); } UI.redraw(); },
  bcdene(v, U_) { U_.sah?.b?.play(BOYN[Mizrak.on ? 'mizrak' : G.S.cls][+v], .9); Snd.fx('swing'); }, becac() { UI.open('kisi'); $('#panel .tabs [data-t="bec"]')?.click(); }
});
UNV.push({ k: 'bec1', g: 'gelisim', r: 3, ad: 'Usta El', s: 'Bir beceriyi 10. kademeye çıkar', n: 10, h: S => 1 + Math.max(0, ...(S.bc?.r || [0])), o: { atk: 4, bk: 2, rh: 10 } });
