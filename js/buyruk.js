'use strict';
/* ==================== GÖĞÜN BUYRUKLARI ==================== */
/* Destan bitince görev çubuğu boş kalmasın diye ardı arkası kesilmeyen kısa görevler. Her biri bittiği yerde
   ödülünü verir, şehre dönmek gerekmez. Her beşincisi bir ulu canavarı, her yirmi beşincisi efsanevi bir eşya getirir. */
const BUYS = ['Göğün gözü bu sürüde', 'Sınır boyunu temizle', 'Taşın ettiğini geri al', 'Yurdun etrafını aç', 'Yazıt bu adı istiyor', 'Gece çökmeden bitir'];
const Buyruk = {
  /** seviyeye göre sıradaki buyruk; kayıtta durur ki oyun kapanınca değişmesin */
  al(S) {
    const b = S.sz; if (b && b.sz && (b.t === 'kill' ? MOB[b.m] && b.n > 0 : b.t === 'elite' ? ELITE[b.e] : b.t === 'stone' && b.n > 0)) return b;
    const n = (S.szn = Math.max(0, S.szn | 0)) + 1, l = S.lvl; let q; S.qp = 0; S.qs = 0;
    if (n % 5 === 0) { const E = [['bozata', 1], ['alkarisi', 2], ['kulkedisi', 3], ['ayazbey', 4]], [e, bi] = E[(n / 5 | 0) % 4]; q = { t: 'elite', e, bi, s: ELITE[e].ad + ' yeniden uyandı, onu yen' }; }
    else if (n % 5 === 3) { const k = 1 + (n % 2); q = { t: 'stone', n: k, s: k > 1 ? k + ' göktaşı parçala' : 'Bir göktaşını parçala' }; }
    else { const L = Object.keys(MOB).filter(k => MOB[k].lv <= l + 1).slice(-4), m = L[(n * 7 + (n >> 2)) % L.length] || 'kurt', k = 18 + (n * 5) % 9; q = { t: 'kill', m, n: k, s: MOB[m].ad + ' avla' }; }
    return S.sz = Object.assign(q, { ad: n + '. buyruk', npc: 'korkut', say: BUYS[n % BUYS.length], sz: 1, no: n });
  },
  bitti(q) {
    const S = G.S, l = S.lvl, b = q.no % 5 === 0, u = q.no % 25 === 0, P = G.pl.pos.clone(); S.szn = q.no; S.sz = null; S.qp = 0; S.qs = 0; S.stat.buy = q.no;
    G.addXp(Math.round(dkXp(l, b ? .8 : .16))); G.gold((50 + l * 13) * (b ? 3 : 1)); const gb = S.szb && S.szb.g === gunK() ? S.szb : S.szb = { g: gunK(), n: 0 }, ak = b ? (u ? 25 : gb.n < 5 ? 3 : 0) : 0; if (b) gb.n++; let ek = '';
    if (b) { S.dust++; if (ak) Dukkan.ver('akce', ak, 1); G.drop(u ? [0, 0, 62, 38, 0] : [16, 56, 25, 2.8, .2], l, P); ek = ' · +1 düş tozu' + (ak ? ', +' + ak + ' Gök Akçe' : ''); Fx.pillar(P, 1.8, 15, '#ffd46a', 1.6); UI.banner(q.ad + ' tamam', (u ? 'Gök sana büyük bir armağan yolladı' : 'Ulu canavar yola geldi') + ek); }
    else UI.toast(q.ad + ' tamam. Sıradaki geliyor', 'good');
    Snd.fx('quest'); G.save(1); UI.dirty = 1; const y = G.Q; if (y?.sz) setTimeout(() => { if (G.Q === y) { UI.toast(y.ad + ': ' + (y.n > 1 && y.t === 'kill' ? y.n + ' ' : '') + y.s); $('#quest').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 }); } }, b ? 3600 : 1500);
  }
};
