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
    else { const L = Object.keys(MOB).filter(k => MOB[k].lv <= l + 1).slice(-4), m = L[(n * 7 + (n >> 2)) % L.length] || 'kurt', k = 8 + (n * 3) % 6; q = { t: 'kill', m, n: k, s: MOB[m].ad + ' avla' }; }
    return S.sz = Object.assign(q, { ad: n + '. buyruk', npc: 'korkut', say: BUYS[n % BUYS.length], sz: 1, no: n });
  },
  bitti(q) {
    const S = G.S, l = S.lvl, b = q.no % 5 === 0, u = q.no % 25 === 0, P = G.pl.pos.clone(); S.szn = q.no; S.sz = null; S.qp = 0; S.qs = 0; S.stat.buy = q.no;
    G.addXp(Math.round(xpNeed(l) * (b ? .16 : q.t === 'stone' ? .08 : .07))); G.gold((60 + l * 24) * (b ? 3 : 1)); let ek = '';
    if (b) { S.dust += 3; Dukkan.ver('akce', u ? 40 : 8, 1); G.drop(u ? [0, 0, 0, 100, 0] : [0, 30, 45, 22, 3], l, P); if (!u) setTimeout(() => G.egg(), 1600); ek = ' · +3 düş tozu, +' + (u ? 40 : 8) + ' Gök Akçe'; Fx.pillar(P, 1.8, 15, '#ffd46a', 1.6); UI.banner(q.ad + ' tamam', (u ? 'Gök sana bir efsane yolladı' : 'Ulu canavar yola geldi') + ek); }
    else UI.toast(q.ad + ' tamam. Sıradaki geliyor', 'good');
    Snd.fx('quest'); G.save(1); UI.dirty = 1; const y = G.Q; if (y?.sz) setTimeout(() => { if (G.Q === y) { UI.toast(y.ad + ': ' + (y.n > 1 && y.t === 'kill' ? y.n + ' ' : '') + y.s); $('#quest').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 }); } }, b ? 3600 : 1500);
  }
};
