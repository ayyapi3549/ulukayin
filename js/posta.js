'use strict';
/* ==================== POSTA KUTUSU ==================== */
/* Armağanlar, mektuplar ve dönen seferlerin ödülleri burada bekler; "Tümünü al" posta ile öteki sayfalarda bekleyen armağanları birlikte toplar.
   Okunup boşaltılan mektuplar otuz gün sonra silinir; içinde armağan olan mektup silinmez. */
const PSTN = 60, PSTM = [
  [1, 'korkut', _t('53ua903', 'Korkut Ata'), _t('0wrmnot', 'Yola hoş geldin'), _t('73oe39p', 'Köklerin sesini duyan herkes bu yola çıkamaz. Azığını hazırladım, dağılmadan yetiş.'), [['iksir', 5], ['altin', 300]]],
  [5, 'umay', _t('fmjf5tn', 'Umay'), _t('rvs91dv', 'Bir düş gördüm'), _t('p9bu1ql', 'Düşümde yanında küçük bir can yürüyordu. Anlattığın düşü beklerim, tozu benden.'), [['toz', 3]]],
  [12, 'temir', _t('zfzqg08', 'Börteçin'), _t('7oiwhgp', 'Örs soğumadan'), _t('1dlibyp', 'İyi demir sabır ister. Şu muskayı sakla, sıkıştığın vuruşta kullan.'), [['mus', 1], ['altin', 1500]]],
  [20, 'tacir', _t('rq43q4q', 'Nar'), _t('il2pdap', 'Kervan geldi'), _t('glzw2y0', 'Uzak yoldan geldik, eski dosta pay ayırdık. Çıkını açmayı unutma.'), [['tamga', 20], ['iksir', 8]]],
  [32, 'korkut', _t('53ua903', 'Korkut Ata'), _t('y1wgj6h', 'Adın duyuldu'), _t('ximppez', 'Obalarda ateş başında senin adın geçiyor. Gururlanma ama bil.'), [['akce', 40], ['toz', 5]]],
  [48, 'umay', _t('fmjf5tn', 'Umay'), _t('46l0rf3', 'Yıldızlar yaklaştı'), _t('1vasqlq', 'On iki hayvan bu gece daha parlak. Tozlarını savurma, göğe sun.'), [['yldz', 20]]],
  [65, 'temir', _t('zfzqg08', 'Börteçin'), _t('24ieti7', 'Ustalık borcu'), _t('ykso8y8', 'Dövdüğün demir artık benimkinden iyi. Borcumu ödüyorum.'), [['mus', 3], ['altin', 40000]]],
  [85, 'korkut', _t('53ua903', 'Korkut Ata'), _t('4x421wv', 'Son kök'), _t('1wmtdt1', 'Buraya kadar gelen azdır. Gerisi senin destanın.'), [['akce', 120], ['yldz', 40]]]
];
/** oyunun kendi ödülleri dışında bu sürümün getirdiği türler */
const PSTO = { yldz: v => (OnIki.d.t += v, _t('2uf0qny', '{0} yıldız tozu', v)), oz: v => (Yurek.d.o += v, _t('70a5qd4', '{0} boss özü', v)), yem: v => (Gelis.d.yem += v, _t('b50n51z', '{0} gök arpası', v)), tuy: v => (Gelis.d.tuy += v, _t('rzgseee', '{0} kut tüyü', v)) };
const PSTA = { yldz: v => _t('2uf0qny', '{0} yıldız tozu', v), oz: v => _t('70a5qd4', '{0} boss özü', v), yem: v => _t('b50n51z', '{0} gök arpası', v), tuy: v => _t('rzgseee', '{0} kut tüyü', v) };
const pstAd = o => PSTA[o[0]] ? PSTA[o[0]](o[1]) : odAd(o);
const pstIc = o => o[0] === 'yldz' ? '<i class="smr yzt" aria-hidden="true"></i>' : o[0] === 'oz' ? `<img alt="" src="${resY('es_tilsim_3')}">` : SMO[o[0]] ? smR(SMO[o[0]]) : odIc(o);
const Posta = {
  get d() { const S = G.S; let d = S.pst; if (!d || typeof d !== 'object' || !Array.isArray(d.L)) d = S.pst = { L: [], g: {} }; d.g ||= {}; return d; },
  /** k: aynı mektup iki kez gelmesin; r: gönderenin resmi */
  yolla(k, r, kim, b, m, o = []) { const d = this.d; if (k && d.g[k]) return; if (k) d.g[k] = 1; d.L.unshift({ i: Date.now().toString(36) + (d.n = (d.n | 0) + 1), t: Date.now(), r, kim, b, m, o, y: 1 }); if (d.L.length > PSTN) { const i = d.L.findLastIndex(q => !q.o.length || q.al); if (i >= 0) d.L.splice(i, 1); } UI.dirty = 1; if (G.started) UI.toast(_t('yty8iki', 'Posta: {0}', b), 'dust'); G.save(1); },
  bek() { return this.d.L.filter(q => q.o.length && !q.al); },
  ver(q) { if (!q || q.al || !q.o.length) return []; q.al = Date.now(); q.y = 0; return q.o.map(([t, v]) => PSTO[t] ? PSTO[t](v) : Dukkan.ver(t, v, 1) || odAd([t, v])); },
  al(i) { const q = this.d.L.find(q => q.i === i), A = this.ver(q); if (!A.length) return; Snd.fx('rare'); UI.toast(A.join(' · '), 'good'); UI.dirty = 1; G.save(1); },
  /** posta, sefer, günün sandıkları, seviye armağanları: hepsi birden */
  hepsi() { let n = 0; const A = []; for (const q of this.bek()) { A.push(...this.ver(q)); n++; } n += Sefer.topla(); n += Arma.topla(); Snd.fx(n ? 'rare' : 'ui'); UI.toast(n ? _t('c00uki4', '{0} armağan toplandı{1}', n, A.length ? ': ' + A.slice(0, 4).join(' · ') + (A.length > 4 ? ' …' : '') : '') : _t('9h3ochi', 'Toplanacak bir şey kalmadı'), n ? 'good' : ''); UI.dirty = 1; G.save(1); return n; },
  baska() { return Sefer.hazir().length + (Arma.isik() || Bugun.isik() || Kule.gunVar() || Avs.dolu() ? 1 : 0); },
  adim() { const d = this.d, S = G.S; for (const [l, r, kim, b, m, o] of PSTM) if (S.lvl >= l) this.yolla('m' + l, r, kim, b, m, o); if (parseInt(String(S.kim || '').slice(0, -5), 36) < Date.UTC(2026, 11, 25, 14) || !S.kim) this.yolla('s31', 'korkut', _t('46rw1qz', 'Ulukayın'), _t('82c81x9', '3.1 armağanı'), _t('f1yyzsx', 'Yeni sistemler geldi: Yükseliş, Yoldaş Seferi, Boss Yüreği, On İki Hayvan ve Yedi Mühür. Başlangıç payın içeride.'), [['yldz', 12], ['oz', 6], ['toz', 5], ['akce', 30]]); const z = Date.now() - 2592e6; if (d.L.some(q => q.t < z && (!q.o.length || q.al))) d.L = d.L.filter(q => q.t >= z || q.o.length && !q.al); },
  tarih(t) { const g = Math.floor((Date.now() - t) / 864e5); return g < 1 ? _t('hsgjjm1', 'Bugün') : g < 2 ? _t('qga09a1', 'Dün') : _t('l18626i', '{0} gün önce', g); }
};
PAN.posta = {
  ad: _t('hfiiavi', 'Posta'),
  body(U_) {
    const L = Posta.d.L, n = Posta.bek().length, b = Posta.baska();
    return `<div class="pstb"><span><b>${n + b ? (n ? _t('ub0z8b0', '{0} mektupta armağan var', n) : _t('o5ihm16', 'Başka sayfalarda armağanın var')) : _t('lsx6ize', 'Bekleyen armağan yok')}</b><small>${n && b ? _t('2qo9joj', 'Seferler, günlük sandıklar ve seviye armağanları da birlikte toplanır') : n + b ? _t('rlsi73n', 'Hepsi tek dokunuşla gelir') : _t('0ve8hsb', 'Yeni mektup gelince burada görünür')}</small></span><button class="btn ${n + b ? 'gold' : 'sec'}" data-a="psthep" ${n + b ? '' : 'disabled'}>${_t('qwoq7gl', 'Tümünü al')}</button></div><div class="pstl">${L.map(q => { const ac = U_.st.m === q.i, v = q.o.length && !q.al; return `<div class="${v ? 'var' : 'bos'} ${ac ? 'ac' : ''}"><button class="pstk" data-a="pstac" data-v="${q.i}" aria-expanded="${ac}"><span class="psr">${ic(v ? 'gift' : 'tomar')}${q.y ? '<em class="nk"></em>' : ''}</span><span><b>${esc(q.b)}</b><small>${esc(q.kim)} · ${Posta.tarih(q.t)}</small></span></button>${v && !ac ? `<button class="btn sec" data-a="pstal" data-v="${q.i}">${_t('fmcww4e', 'Al')}</button>` : ''}${ac ? `<div class="psm"><p>${esc(q.m)}</p>${q.o.length ? `<div class="arm">${q.o.map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}</div>${v ? `<button class="btn gold" data-a="pstal" data-v="${q.i}">${_t('ov7aeu8', 'Armağanı al')}</button>` : `<p class="note">${_t('balm646', 'Armağanını aldın.')}</p>`}` : ''}</div>` : ''}</div>`; }).join('') || `<p class="note">${_t('8z2b5b3', 'Posta kutun boş.')}</p>`}</div>`;
  }
};
Object.assign(ACT, { pstac(v, U_) { const q = Posta.d.L.find(q => q.i === v); if (!q) return; U_.st.m = U_.st.m === v ? 0 : v; if (q.y && !(q.o.length && !q.al)) { q.y = 0; UI.dirty = 1; } Snd.fx('ui'); UI.redraw(); }, pstal(v) { Posta.al(v); UI.redraw(); }, psthep() { Posta.hepsi(); UI.redraw(1); } });
