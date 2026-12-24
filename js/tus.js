'use strict';
/* ==================== SAVAŞ TUŞLARI ==================== */
/* Her tuş üç kattır: resim (.rs), bekleme gölgesi (.bk), dövme çerçeve (.cr); .pr basış ve hazır olma ışığıdır.
   Resimler assets/tus_r.webp (6x5), çerçeveler assets/tus_c.webp (3x2) içindedir. */
const TUSR = 'dash spin shield horse delme cark arrows rain leap bird bolt drum ghost meteor pounce claw howl wolf roll jump pot up vurz konz bkan bsic bata bkor bdort bgiz'.split(' ');
/** resmin sayfadaki yeri */
const tusP = k => { const i = TUSR.indexOf(k); return i < 0 ? '' : `background-position:${i % 6 * 20}% ${(i / 6 | 0) / 4 * 100}%`; };
/** becerinin yuvarlak resmi; sayfalarda ve tuşlarda aynıdır */
const bcR = (k, c = '') => TUSR.includes(k) ? `<i class="bcr ${c}" style="${tusP(k)}" aria-hidden="true"></i>` : ic(k);
const Tus = {
  kur() {
    for (const u of ['tus_r', 'tus_c']) { const m = this[u] = new Image(); m.src = 'assets/' + u + '.webp'; }
    const E = [['#atk', 'vurz'], ['#rol', 'roll'], ['#jmp', 'jump'], ['#pot', 'pot'], ['#mnt', ''], ['#fup', 'up'], ['#fdn', 'up']]; for (const [s, k] of E) this.giydir($(s), k, s !== '#atk'); $$('.sk').forEach(b => this.giydir(b, ''));
    $('#atk').insertAdjacentHTML('beforeend', '<img alt=""><span class="kmb"><u></u><u></u><u></u><u></u></span>'); $('#joy').insertAdjacentHTML('afterbegin', '<s></s>'); $('#joy').append($('#joy s'));
    $('#act').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) this.bas(b); });
  },
  /** tuşa katlarını ekler */
  giydir(b, k, sil) { if (!b || $('.rs', b)) return; if (sil) $('svg', b)?.remove(); b.insertAdjacentHTML('afterbegin', `<i class="pr"></i><i class="rs" style="${tusP(k)}"></i><i class="bk"></i><i class="cr"></i>`); },
  res(b, k) { const e = $('.rs', b); if (b._r === k) return; b._r = k; e.style.cssText = tusP(k); },
  bas(b) { const e = $('.pr', b); if (!e?.animate || this.az) return; e.animate([{ transform: 'scale(.86)', opacity: .95 }, { transform: 'scale(1.32)', opacity: 0 }], { duration: 300, easing: 'ease-out' }); },
  get az() { return this._az ??= matchMedia('(prefers-reduced-motion: reduce)').matches; },
  /** beklemesi biten tuş parlar */
  hazir(b) { if (this.az) return; $('.pr', b)?.animate?.([{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .35 }, { transform: 'scale(1.45)', opacity: 0 }], { duration: 480, easing: 'ease-out' }); $('.rs', b)?.animate?.([{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }], { duration: 420 }); },
  sure(b, f, t) { if (b._c !== f) { if (b._c > 0 && f <= 0) this.hazir(b); b._c = f; b.style.setProperty('--cd', f); b.classList.toggle('bek', f > 0); } if (b._t !== t) { b._t = t; b.dataset.t = t; } },
  yz: c => c > .05 ? c < 1 ? c.toFixed(1).replace('.', ',') : Math.ceil(c) + '' : '',
  /** her kare: bekleme süreleri, ruh, kilit */
  kare(B, p, S) {
    const K = becl(); B.sk.forEach((b, i) => { const c = p.cds[i]; this.sure(b, Math.ceil(clamp(c / K[i].cd, 0, 1) * 60) / 60, this.yz(c)); const m = S.lvl < [1, 2, 4, 6][i] ? 'lock' : p.mp < K[i].mp ? 'nomp' : i === 3 && c <= 0 ? 'rdy' : ''; if (b._m !== m) { const o = b._m; b._m = m; for (const k of ['lock', 'nomp', 'rdy']) b.classList.toggle(k, m === k); if (m === 'lock') { b.dataset.k = sev([1, 2, 4, 6][i]); if (!$('.tkil', b)) b.insertAdjacentHTML('beforeend', `<i class="tkil">${ic('kilit')}</i>`); } else if (o === 'lock') { $('.tkil', b)?.remove(); this.hazir(b); } } });
    const D = this.D ||= { rol: $('#rol'), pot: $('#pot'), km: $$('#atk .kmb u'), ks: $('#atk .kmb') }; this.sure(D.pot, Math.ceil(clamp(p.potT / 8, 0, 1) * 40) / 40, this.yz(p.potT)); if (p.ride) this.sure(D.rol, Math.ceil(clamp(Bnk.cd / Bnk.h.cd, 0, 1) * 40) / 40, this.yz(Bnk.cd)); else this.sure(D.rol, Math.ceil(clamp(p.rcd / .85, 0, 1) * 12) / 12, '');
    const n = p.eng && G.now - (p.cbT ?? -9) < 1.5 ? p.cb ?? -1 : -1; if (this.n !== n) { this.n = n; D.km.forEach((u, i) => u.classList.toggle('on', i <= n)); D.ks.classList.toggle('son', n === 3); if (n >= 0 && !this.az) $('#atk img').animate?.([{ transform: 'rotate(-20deg) scale(1.06)' }, { transform: 'rotate(16deg) scale(1.12)', offset: .4 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
  },
  /** resimler: sınıfa, silaha, bineğe ve yoldaşa göre */
  dolu() {
    const S = G.S, K = becl(); $$('.sk').forEach((b, i) => { this.res(b, K[i].ic); b.setAttribute('aria-label', K[i].ad); }); this.vur(UI.near); const m = $('#mnt'), mi = Yilki.mt ?? Bnk.od ?? (S.mt || 0), k = mi >= YILB ? 'yb' + (mi - YILB) : MOUNTS[mi]?.k; if (m._k !== k) { m._k = k; $('img', m)?.remove(); m.insertAdjacentHTML('beforeend', `<img alt="" src="${Icon.mob(k)}">`); } const e = $('#slh'); if (e) { const g = Object.assign(G.weaponH(), { t: IKA[S.cls][Mizrak.iks ? 0 : 3] }), u = JSON.stringify(g); if (e._u !== u) { e._u = u; $('img', e).src = Icon.weapon(Silah.giy(g, Dukkan.sus().si)); } }
  },
  /** ortadaki tuş: elindeki silah; yakında biri varsa onun yüzü */
  vur(nr) {
    const a = $('#atk'), P = nr && NPC[nr.k], g = G.weaponG(), u = nr ? 'n' + nr.k : JSON.stringify(g) + (Dukkan.sus().si || ''); if (a._u === u) return; a._u = u; this.res(a, nr ? nr.giz ? 'bgiz' : 'konz' : 'vurz'); a.classList.toggle('yuz', !!P); $('svg', a)?.remove(); const m = $('img', a); if (P) m.src = Icon.hero(P.o); else if (nr) { m.removeAttribute('src'); if (!nr.giz) a.insertAdjacentHTML('afterbegin', ic(nr.k === 'agac' ? 'rib' : 'oba')); } else m.src = Icon.weapon(Silah.giy(g, Dukkan.sus().si)); m.hidden = !!nr && !P; if (P) a.insertAdjacentHTML('beforeend', ic('chat'));
  },
  /** yoldaş tuşu */
  yoldas(e, q) { this.giydir(e, 'konz'); const u = JSON.stringify(q.g); if (e._u === u) return; e._u = u; $('img', e)?.remove(); e.insertAdjacentHTML('beforeend', `<img alt="" src="${Icon.pet(G.petG(q))}">`); }
};
