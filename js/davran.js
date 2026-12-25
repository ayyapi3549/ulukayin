'use strict';
/* ==================== DAVRANIŞLAR ==================== */
/* Sohbet düğmesinin açtığı hareketler. Yürüyünce biter. Biriyle birlikte halay çekmek ve ateş başında oturmak on dakikalık küçük bir katkı verir. */
const DAVR = [['wave', _t('6215oco', 'Selam ver'), 3.2], ['dance', _t('o7zjttr', 'Halay çek'), 1e6], ['otur', _t('lxj71dx', 'Bağdaş kur'), 1e6], ['yes', _t('q28pxfj', 'Onayla'), 2.4], ['talk', _t('d67x78d', 'Anlat'), 6], ['fold', _t('1khie1m', 'Kol kavuştur'), 1e6], ['diz', _t('nk4lutu', 'Diz çök'), 1e6], ['drink', _t('jbjdt45', 'Kımız iç'), 1.33], ['roar', _t('qijod57', 'Haykır'), 2.6]];
const DAVK = { hly: [_t('bm06ffp', 'Halay coşkusu'), _y(_t('89rmw9s', 'deneyim'))], ock: [_t('2rudltn', 'Ocak sıcağı'), 'can'] };
Object.assign(HAR_LOOP, { otur: 'otur', diz: 'sneaki' });
const Davran = {
  t: 0, hs: 0, os: 0,
  sure: k => DAVR.find(d => d[0] === k)?.[2] || 0, uzun(b) { const a = b?.act; return !!a && DAVR.some(d => d[0] === a && (d[2] > 3 || a === 'wave')); },
  yap(k) { const p = G.pl, s = this.sure(k); if (!s || !p.alive) return; if (G.combat > 0) return UI.toast(_t('26amjld', 'Savaşta olmaz')); if (p.air) return; UI.auto?.(0); G.way = null; if (p.ride) p.mount(0); if (p.wolf) p.setWolf(0); p.eng = false; p.play(k, s); Net.ev('e', k); Snd.fx(k === 'roar' ? 'roar' : k === 'dance' ? 'drum' : 'ui', .6); },
  uzak(o, k) { const s = this.sure(k); if (s) o.play(k, s); },
  kur() { const e = $('#dv'); e.innerHTML = DAVR.map(d => `<button type="button" data-d="${d[0]}">${d[1]}</button>`).join(''); e.onpointerdown = q => q.preventDefault(); e.onclick = q => { const b = q.target.closest('button'); if (!b) return; UI.chatOpen(0); this.yap(b.dataset.d); }; },
  /** yakında halay çekenler: [oyuncu, gezgin] */
  halay() { const P = G.pl.pos; let n = 0, b = 0; for (const o of G.others.values()) if (o.body.act === 'dance' && o.pos.distanceTo(P) < 9) n++; for (const o of G.bots) if (o.body.act === 'dance' && o.pos.distanceTo(P) < 9) b++; return [n, b]; },
  ver(k, v) { const S = G.S, t = Date.now() + 6e5, e = S[k], y = !e || e.t < Date.now(), a = !y && e.v > v ? e.v : v; if (!y && e.t > t - 2e4 && e.v >= v) return; S[k] = { t, v: a }; if (y || a !== e.v) { UI.toast(_t('nsw6jnb', '{0}: on dakika boyunca +%{1} {2}', DAVK[k][0], a, DAVK[k][1]), 'dust'); Fx.pillar(G.pl.pos, 1.6, 9, k === 'hly' ? '#ffd46a' : '#ff9a4a', 1.2); Snd.fx('quest', .6); G.recalc(); } return y; },
  adim(dt) {
    const p = G.pl; if (p.mv > .12 && this.uzun(p.body)) p.body.stop(); for (const o of G.others.values()) if (o.mv > .12 && this.uzun(o.body)) o.body.stop();
    const a = p.body.act; if (a === 'dance' && Snd.c?.state === 'running' && Snd.on && (this.dv = (this.dv || 0) - dt) <= 0) { this.dv = .56; this.dn = ((this.dn || 0) + 1) % 4; Snd.davul(Snd.c.currentTime + .02, this.dn ? .28 : .5, !this.dn || this.dn === 2); }
    if ((this.t -= dt) > 0) return; this.t = .5; const S = G.S, z = Date.now(); for (const k in DAVK) if (S[k] && !(num(S[k].t, 0, z + 7e5, 0) > z)) { delete S[k]; G.recalc(); }
    if (a === 'dance') { for (const b of G.bots) if (b.city && !b.body.act && b.pos.distanceTo(p.pos) < 10 && rnd() < .22) { b.goal = null; b.wait = 9; b.ry = Math.atan2(p.pos.x - b.pos.x, p.pos.z - b.pos.z); b.play('dance', 8.5); } const [n, b] = this.halay(); if (n + b) { this.hs += .5; if (this.hs === 6) { if (this.ver('hly', n > 1 ? 10 : n ? 8 : 5)) { S.hlk = (S.hlk | 0) + 1; Unvan.bak?.(); } } else if (this.hs > 60) this.hs = 5; } else this.hs = Math.min(this.hs, 5); } else this.hs = 0;
    if (a === 'otur') { let d = 1e9; for (const f of World.fires) d = Math.min(d, f.distanceToSquared(p.pos)); if (d < 49) { this.os += .5; p.hp = Math.min(p.max, p.hp + p.max * .03); p.mp = Math.min(p.mpm, p.mp + p.mpm * .04); if (this.os === 6) this.ver('ock', 6); else if (this.os > 60) this.os = 5; } else this.os = 0; } else this.os = 0;
  }
};
UNV.push({ k: 'dav1', g: 'etkin', r: 1, ad: _t('kwzh1q3', 'Halaybaşı'), s: _t('3jkp6nu', 'Başkalarıyla 10 kez halay çek'), n: 10, h: S => S.hlk || 0, o: { xp: 2, hp: 2 } });
{
  const s = G.step; G.step = function (dt) { const r = s.call(this, dt); Davran.adim(dt); return r; };
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), S = G.S, z = Date.now(); if (S.hly?.t > z) L.push([DAVK.hly[0], { xp: num(S.hly.v, 0, 10, 0) }, 'davran']); if (S.ock?.t > z) L.push([DAVK.ock[0], { hp: num(S.ock.v, 0, 6, 0) }, 'davran']); return L; };
}
