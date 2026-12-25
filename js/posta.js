'use strict';
/* ==================== POSTA KUTUSU ==================== */
/* Armağanlar, mektuplar ve dönen seferlerin ödülleri burada bekler; "Tümünü al" posta ile öteki sayfalarda bekleyen armağanları birlikte toplar.
   Okunup boşaltılan mektuplar otuz gün sonra silinir; içinde armağan olan mektup silinmez. */
const PSTN = 60, PSTM = [
  [1, 'korkut', 'Korkut Ata', 'Yola hoş geldin', 'Köklerin sesini duyan herkes bu yola çıkamaz. Azığını hazırladım, dağılmadan yetiş.', [['iksir', 5], ['altin', 300]]],
  [5, 'umay', 'Umay', 'Bir düş gördüm', 'Düşümde yanında küçük bir can yürüyordu. Anlattığın düşü beklerim, tozu benden.', [['toz', 3]]],
  [12, 'temir', 'Börteçin', 'Örs soğumadan', 'İyi demir sabır ister. Şu muskayı sakla, sıkıştığın vuruşta kullan.', [['mus', 1], ['altin', 1500]]],
  [20, 'tacir', 'Nar', 'Kervan geldi', 'Uzak yoldan geldik, eski dosta pay ayırdık. Çıkını açmayı unutma.', [['tamga', 20], ['iksir', 8]]],
  [32, 'korkut', 'Korkut Ata', 'Adın duyuldu', 'Obalarda ateş başında senin adın geçiyor. Gururlanma ama bil.', [['akce', 40], ['toz', 5]]],
  [48, 'umay', 'Umay', 'Yıldızlar yaklaştı', 'On iki hayvan bu gece daha parlak. Tozlarını savurma, göğe sun.', [['yldz', 20]]],
  [65, 'temir', 'Börteçin', 'Ustalık borcu', 'Dövdüğün demir artık benimkinden iyi. Borcumu ödüyorum.', [['mus', 3], ['altin', 40000]]],
  [85, 'korkut', 'Korkut Ata', 'Son kök', 'Buraya kadar gelen azdır. Gerisi senin destanın.', [['akce', 120], ['yldz', 40]]]
];
/** oyunun kendi ödülleri dışında bu sürümün getirdiği türler */
const PSTO = { yldz: v => (OnIki.d.t += v, v + ' yıldız tozu'), oz: v => (Yurek.d.o += v, v + ' boss özü'), yem: v => (Gelis.d.yem += v, v + ' gök arpası'), tuy: v => (Gelis.d.tuy += v, v + ' kut tüyü') };
const PSTA = { yldz: v => v + ' yıldız tozu', oz: v => v + ' boss özü', yem: v => v + ' gök arpası', tuy: v => v + ' kut tüyü' };
const pstAd = o => PSTA[o[0]] ? PSTA[o[0]](o[1]) : odAd(o);
const pstIc = o => o[0] === 'yldz' ? '<i class="smr yzt" aria-hidden="true"></i>' : o[0] === 'oz' ? `<img alt="" src="${resY('es_tilsim_3')}">` : SMO[o[0]] ? smR(SMO[o[0]]) : odIc(o);
const Posta = {
  get d() { const S = G.S; let d = S.pst; if (!d || typeof d !== 'object' || !Array.isArray(d.L)) d = S.pst = { L: [], g: {} }; d.g ||= {}; return d; },
  /** k: aynı mektup iki kez gelmesin; r: gönderenin resmi */
  yolla(k, r, kim, b, m, o = []) { const d = this.d; if (k && d.g[k]) return; if (k) d.g[k] = 1; d.L.unshift({ i: Date.now().toString(36) + (d.n = (d.n | 0) + 1), t: Date.now(), r, kim, b, m, o, y: 1 }); if (d.L.length > PSTN) { const i = d.L.findLastIndex(q => !q.o.length || q.al); if (i >= 0) d.L.splice(i, 1); } UI.dirty = 1; if (G.started) UI.toast('Posta: ' + b, 'dust'); G.save(1); },
  bek() { return this.d.L.filter(q => q.o.length && !q.al); },
  ver(q) { if (!q || q.al || !q.o.length) return []; q.al = Date.now(); q.y = 0; return q.o.map(([t, v]) => PSTO[t] ? PSTO[t](v) : Dukkan.ver(t, v, 1) || odAd([t, v])); },
  al(i) { const q = this.d.L.find(q => q.i === i), A = this.ver(q); if (!A.length) return; Snd.fx('rare'); UI.toast(A.join(' · '), 'good'); UI.dirty = 1; G.save(1); },
  /** posta, sefer, günün sandıkları, seviye armağanları: hepsi birden */
  hepsi() { let n = 0; const A = []; for (const q of this.bek()) { A.push(...this.ver(q)); n++; } n += Sefer.topla(); n += Arma.topla(); Snd.fx(n ? 'rare' : 'ui'); UI.toast(n ? n + ' armağan toplandı' + (A.length ? ': ' + A.slice(0, 4).join(' · ') + (A.length > 4 ? ' …' : '') : '') : 'Toplanacak bir şey kalmadı', n ? 'good' : ''); UI.dirty = 1; G.save(1); return n; },
  baska() { return Sefer.hazir().length + (Arma.isik() || Bugun.isik() || Kule.gunVar() || Avs.dolu() ? 1 : 0); },
  adim() { const d = this.d, S = G.S; for (const [l, r, kim, b, m, o] of PSTM) if (S.lvl >= l) this.yolla('m' + l, r, kim, b, m, o); if (parseInt(String(S.kim || '').slice(0, -5), 36) < Date.UTC(2026, 11, 25, 14) || !S.kim) this.yolla('s31', 'korkut', 'Ulukayın', '3.1 armağanı', 'Yeni sistemler geldi: Yükseliş, Yoldaş Seferi, Boss Yüreği, On İki Hayvan ve Yedi Mühür. Başlangıç payın içeride.', [['yldz', 12], ['oz', 6], ['toz', 5], ['akce', 30]]); const z = Date.now() - 2592e6; if (d.L.some(q => q.t < z && (!q.o.length || q.al))) d.L = d.L.filter(q => q.t >= z || q.o.length && !q.al); },
  tarih(t) { const g = Math.floor((Date.now() - t) / 864e5); return g < 1 ? 'Bugün' : g < 2 ? 'Dün' : g + ' gün önce'; }
};
PAN.posta = {
  ad: 'Posta',
  body(U_) {
    const L = Posta.d.L, n = Posta.bek().length, b = Posta.baska();
    return `<div class="pstb"><span><b>${n + b ? (n ? n + ' mektupta armağan var' : 'Başka sayfalarda armağanın var') : 'Bekleyen armağan yok'}</b><small>${n && b ? 'Seferler, günlük sandıklar ve seviye armağanları da birlikte toplanır' : n + b ? 'Hepsi tek dokunuşla gelir' : 'Yeni mektup gelince burada görünür'}</small></span><button class="btn ${n + b ? 'gold' : 'sec'}" data-a="psthep" ${n + b ? '' : 'disabled'}>Tümünü al</button></div>`
      + `<div class="pstl">${L.map(q => { const ac = U_.st.m === q.i, v = q.o.length && !q.al; return `<div class="${v ? 'var' : 'bos'} ${ac ? 'ac' : ''}"><button class="pstk" data-a="pstac" data-v="${q.i}" aria-expanded="${ac}"><span class="psr">${ic(v ? 'gift' : 'tomar')}${q.y ? '<em class="nk"></em>' : ''}</span><span><b>${esc(q.b)}</b><small>${esc(q.kim)} · ${Posta.tarih(q.t)}</small></span></button>${v && !ac ? `<button class="btn sec" data-a="pstal" data-v="${q.i}">Al</button>` : ''}${ac ? `<div class="psm"><p>${esc(q.m)}</p>${q.o.length ? `<div class="arm">${q.o.map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}</div>${v ? `<button class="btn gold" data-a="pstal" data-v="${q.i}">Armağanı al</button>` : '<p class="note">Armağanını aldın.</p>'}` : ''}</div>` : ''}</div>`; }).join('') || '<p class="note">Posta kutun boş.</p>'}</div>`;
  }
};
Object.assign(ACT, { pstac(v, U_) { const q = Posta.d.L.find(q => q.i === v); if (!q) return; U_.st.m = U_.st.m === v ? 0 : v; if (q.y && !(q.o.length && !q.al)) { q.y = 0; UI.dirty = 1; } Snd.fx('ui'); UI.redraw(); }, pstal(v) { Posta.al(v); UI.redraw(); }, psthep() { Posta.hepsi(); UI.redraw(1); } });
