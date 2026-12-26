'use strict';
/* ==================== GÖĞÜN BUYRUKLARI ==================== */
/* Destan bitince görev çubuğu boş kalmasın diye ardı arkası kesilmeyen kısa görevler. Her biri bittiği yerde
   ödülünü verir, şehre dönmek gerekmez. Her beşincisi bir ulu canavarı, her yirmi beşincisi efsanevi bir eşya getirir. */
const BUYS = [_t('1cwr3iz', 'Göğün gözü bu sürüde'), _t('x8s1omc', 'Sınır boyunu temizle'), _t('k90cdvz', 'Taşın ettiğini geri al'), _t('vcw7m4y', 'Yurdun etrafını aç'), _t('p3z2k4g', 'Yazıt bu adı istiyor'), _t('vlalg5a', 'Gece çökmeden bitir')];
const Buyruk = {
  /** seviyeye göre sıradaki buyruk; kayıtta durur ki oyun kapanınca değişmesin */
  al(S) {
    const b = S.sz; if (b && b.sz && (b.t === 'kill' ? MOB[b.m] && b.n > 0 && MOB[b.m].lv > (S.lvl < GOKB ? S.lvl - 9 : 25) : b.t === 'elite' ? ELITE[b.e] && b.o : b.t === 'stone' && b.n > 0)) return b;
    const n = (S.szn = Math.max(0, S.szn | 0)) + 1, l = S.lvl; let q; S.qp = 0; S.qs = 0;
    if (n % 5 === 0) { /* ulu canavar önerilen diyarda uyanır */ const E = Object.keys(ELITE).filter(k => ELITE[k].lv <= Math.max(6, l + 2)), e = E[(n / 5 | 0) % E.length]; q = { t: 'elite', e, bi: MOB[G.avTur()].bi, o: 1, s: _t('ax8ep9l', '{0} yeniden uyandı, onu yen', ELITE[e].ad) }; }
    else if (n % 5 === 3) { const k = 1 + (n % 2); q = { t: 'stone', n: k, s: k > 1 ? _t('4qmqk6g', '{0} göktaşı parçala', k) : _t('pgmuelw', 'Bir göktaşını parçala') }; }
    else { const L = G.avL().slice(-4), m = L[(n * 7 + (n >> 2)) % L.length] || 'kurt', k = 18 + (n * 5) % 9; q = { t: 'kill', m, n: k, s: _t('mx6pjyb', '{0} avla', MOB[m].ad) }; }
    return S.sz = Object.assign(q, { ad: _t('j75jt59', '{0}. buyruk', n), npc: 'korkut', say: BUYS[n % BUYS.length], sz: 1, no: n });
  },
  bitti(q) {
    const S = G.S, l = S.lvl, b = q.no % 5 === 0, u = q.no % 25 === 0, P = G.pl.pos.clone(); S.szn = q.no; S.sz = null; S.qp = 0; S.qs = 0; S.stat.buy = q.no;
    G.addXp(Math.round(dkXp(l, b ? .8 : .16))); G.gold((50 + l * 13) * (b ? 3 : 1)); const gb = S.szb && S.szb.g === gunK() ? S.szb : S.szb = { g: gunK(), n: 0 }, ak = b ? (u ? 25 : gb.n < 5 ? 3 : 0) : 0; if (b) gb.n++; let ek = '';
    if (b) { S.dust++; if (ak) Dukkan.ver('akce', ak, 1); G.drop(u ? [0, 0, 62, 38, 0] : [16, 56, 25, 2.8, .2], l, P); ek = ` ${_t('xffwhxf', '· +1 düş tozu{0}', ak ? _t('fshn6qo', ', +{0} Gök Akçe', ak) : '')}`; Fx.pillar(P, 1.8, 15, '#ffd46a', 1.6); UI.banner(_t('279i1z1', '{0} tamam', q.ad), (u ? _t('ooi2m7c', 'Gök sana büyük bir armağan yolladı') : _t('ijpgncj', 'Ulu canavar yola geldi')) + ek); }
    else UI.toast(_t('qcm16hq', '{0} tamam. Sıradaki geliyor', q.ad), 'good');
    Snd.fx('quest'); Bugun.say('gor'); G.save(1); UI.dirty = 1; const y = G.Q; if (y?.sz) setTimeout(() => { if (G.Q === y) { UI.toast(y.ad + ': ' + (y.n > 1 && y.t === 'kill' ? y.n + ' ' : '') + y.s); $('#quest').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 }); } }, b ? 3600 : 1500);
  }
};
