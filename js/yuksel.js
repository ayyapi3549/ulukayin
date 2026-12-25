'use strict';
/* ==================== YÜKSELİŞ: görevle sınıf atlama ==================== */
/* Beş basamak; her birinde seviye ve o basamağa başladıktan sonra yapılacak üç iş vardır. Bitince sınıfının adı değişir, gücü kalıcı artar. */
const YKS = [
  { sv: 100, kill: 200, stone: 6, boss: 2, au: 20000 }, { sv: 250, kill: 500, stone: 12, boss: 5, au: 120000 }, { sv: 430, kill: 1000, stone: 20, boss: 10, au: 480000 },
  { sv: 650, kill: 1800, stone: 32, boss: 16, au: 1500000 }, { sv: 880, kill: 3000, stone: 50, boss: 25, au: 4000000 }
], YKA = {
  alp: ['Alp', 'Er Alp', 'Batur', 'Tarkan', 'Savaş Beyi', 'Gök Alp'], yayci: ['Yaycı', 'Keskin Nişancı', 'Mergen', 'Yel Avcısı', 'Fırtına Beyi', 'Gök Mergen'],
  kam: ['Kam', 'Ak Kam', 'Ruh Çağıran', 'Yıldırım Kamı', 'Ulu Kam', 'Gök Kamı'], boru: ['Böru', 'Boz Pençe', 'Gece Avcısı', 'Kurt Beyi', 'Ay Pençesi', 'Gök Böru']
}, YKO = { atk: 3, hp: 3, def: 3, kh: 2, crit: .4 }, YKGR = [['kill', 'Yaratık avla', 'paw'], ['stone', 'Göktaşı kır', 'meteor'], ['boss', 'Boss yen', 'boss']];
const Yuksel = {
  get d() { const S = G.S; let d = S.yks; if (!d || typeof d !== 'object') d = S.yks = { b: 0, s: null }; d.b = clamp(d.b | 0, 0, YKS.length); return d; },
  ad(b = this.d.b) { return (YKA[G.S.cls] || YKA.alp)[b]; }, son() { return this.d.b >= YKS.length; },
  boss() { const s = G.S.stat; return (s.boss | 0) + (s.tek | 0) + (s.adab | 0); },
  say(k) { return k === 'boss' ? this.boss() : G.S.stat[k] | 0; },
  acik() { const q = YKS[this.d.b]; return !!q && G.S.sv >= q.sv; },
  /** [anahtar, ad, simge, şimdi, hedef] */
  is() { const d = this.d, q = YKS[d.b]; if (!q) return []; if (this.acik() && !d.s) d.s = Object.fromEntries(YKGR.map(g => [g[0], this.say(g[0])])); return YKGR.map(([k, ad, i]) => [k, ad, i, d.s ? clamp(this.say(k) - d.s[k], 0, q[k]) : 0, q[k]]); },
  hazir() { const q = YKS[this.d.b]; return !!q && this.acik() && this.is().every(i => i[3] >= i[4]) && G.S.au >= q.au; },
  isik() { return this.hazir(); },
  katki(b = this.d.b) { if (!b) return null; const o = {}; for (const k in YKO) o[k] = +(YKO[k] * b).toFixed(1); return o; },
  yuk() {
    if (!this.hazir()) return; const S = G.S, d = this.d, o = G.power(); S.au -= YKS[d.b].au; d.b++; d.s = null; G.recalc(1); const f = G.power() - o; UI.close(); const p = G.pl; p.setRide?.(0); p.play?.('roar', 1.8); Fx.pillar(p.pos, 3, 26, '#ffd46a', 2.2); Fx.ring(p.pos, 7, '#ffe6a0', 1.2); Snd.fx('win'); if (typeof Muz !== 'undefined') Muz.zafer?.();
    UI.banner(this.ad() + ' oldun', 'Yükselişin ' + d.b + '. basamağı · SG +' + Sg.kisa(Math.max(0, f)), 'boss'); Posta.yolla('y' + d.b, 'korkut', 'Korkut Ata', 'Yeni adın kutlu olsun', 'Artık obalar seni ' + this.ad() + ' diye anacak. Adını taşımak, onu kazanmaktan zordur.', [['akce', 20 * d.b], ['mus', d.b], ['yldz', 8 * d.b]]); G.look(); G.saveLB(); G.save(1);
  }
};
PAN.yuksel = {
  ad: 'Yükseliş', st: 1,
  body() {
    const d = Yuksel.d, q = YKS[d.b], A = YKA[G.S.cls] || YKA.alp, a = Yuksel.katki() || {}, b = Yuksel.katki(Math.min(YKS.length, d.b + 1)), L = Yuksel.is(), ac = Yuksel.acik();
    return `<div class="ykb">${A.map((x, i) => `<div class="${i < d.b ? 'gec' : i === d.b ? 'on' : ''}"><i>${i <= d.b ? ic(i === d.b ? 'tac' : 'unvan') : i}</i><b>${x}</b></div>`).join('')}</div>`
      + (q ? `<h3>${A[d.b + 1]} olmak için</h3><div class="ykl"><div class="${ac ? 'bit' : ''}">${ic('up')}<span><b>${q.sv}. seviyeye çık</b><small>Şimdi ${G.S.sv}. seviyedesin</small></span><em>${ac ? 'Tamam' : ''}</em></div>${L.map(([k, ad, i, n, h]) => `<div class="${n >= h ? 'bit' : ''}">${ic(i)}<span><b>${ad}</b><span class="bar xp"><u style="transform:scaleX(${(n / h).toFixed(3)})"></u></span></span><em>${n >= h ? 'Tamam' : ac ? fmt(n) + ' / ' + fmt(h) : fmt(h)}</em></div>`).join('')}</div>${ac ? '' : '<p class="note">İşler, seviyeye ulaşınca sayılmaya başlar.</p>'}` : '<p>Yükselişin en üst basamağındasın. Bundan yukarısı gök.</p>')
      + `<h3>Kalıcı güç</h3><div class="gecl">${Object.keys(b).map(k => `<div class="gec"><span>${OZN[k]}</span><b>${ozYaz(k, a[k] || 0)}</b>${q ? `<i>→</i><b class="up">${ozYaz(k, b[k])}</b>` : ''}</div>`).join('')}</div>`
      + (q ? `<div class="alb"><span>${fmt(q.au)} altın${G.S.au < q.au ? ' (sende ' + Sg.kisa(G.S.au) + ')' : ''}</span><button class="btn gold" data-a="ykyuk" ${Yuksel.hazir() ? '' : 'disabled'}>Yüksel</button></div>` : '');
  },
  stage() { const r = heroStage(); r[2] = Yuksel.ad(); r[3] = 'güç'; return r; }
};
Object.assign(ACT, { ykyuk() { Yuksel.yuk(); } });

/* ==================== YOLDAŞ SEFERİ ==================== */
/* Yanında gezmeyen yoldaşlar süreli sefere çıkar. Nadirliği ve seviyesi yüksek olan daha çok getirir. Yanına alırsan erken döner, eli boş gelir. */
const SFR = { altin: ['Altın Damarı', 'altin', 'Altın ve iksir'], yem: ['Gök Otlağı', 'yem', 'Gök arpası ve kut tüyü'], yldz: ['Yıldız Tepesi', 'yldz', 'Yıldız tozu ve düş tozu'] }, SFS = [[30, '30 dk', 1], [120, '2 saat', 3], [480, '8 saat', 8]], SFY = [0, 20, 45];
const Sefer = {
  yer() { return SFY.filter(l => G.S.lvl >= l).length; },
  yolda() { return G.S.pets.filter(p => p.sf); }, hazir() { return this.yolda().filter(p => Date.now() >= p.sf.b); },
  bos() { const S = G.S; return S.pets.map((p, i) => [i, p]).filter(([i, p]) => i !== S.pet && !p.sf && !p.y2); },
  carp: p => (1 + p.ra * .3) * (1 + (p.lv || 1) / 80),
  odul(p, k, s) { const S = G.S, c = this.carp(p) * SFS[s][2], n = v => Math.max(1, Math.round(v)); return k === 'altin' ? [['altin', n((60 + S.lvl * 26) * c)], ['iksir', n(.6 * c)]] : k === 'yem' ? [['yem', n(1.2 * c)], ...(c > 2.4 ? [['tuy', n(.45 * c)]] : [])] : [['yldz', n(.8 * c)], ...(c > 2.8 ? [['toz', n(.35 * c)]] : [])]; },
  cik(i, k, s) { const S = G.S, p = S.pets[i]; if (!p || p.sf || i === S.pet || !SFR[k] || !SFS[s]) return 0; if (this.yolda().length >= this.yer()) { UI.toast('Boş sefer yerin yok'); return 0; } p.sf = { k, s, b: Date.now() + SFS[s][0] * 6e4 }; UI.dirty = 1; G.save(1); return 1; },
  al(p) { if (!p?.sf || Date.now() < p.sf.b) return null; const O = this.odul(p, p.sf.k, p.sf.s); delete p.sf; const A = O.map(([t, v]) => PSTO[t] ? PSTO[t](v) : Dukkan.ver(t, v, 1)); UI.dirty = 1; return A; },
  topla() { let n = 0; for (const p of this.hazir()) if (this.al(p)) n++; if (n) G.save(1); return n; },
  adim() { const S = G.S, p = S.pets[S.pet]; if (p?.sf) { if (Date.now() >= p.sf.b) this.al(p); else { delete p.sf; UI.toast(p.ad + ' seferden erken döndü'); } } for (const q of S.pets) if (q.sf && (!SFR[q.sf.k] || !SFS[q.sf.s] || !(q.sf.b > 0))) delete q.sf; else if (q.sf && q.sf.b > Date.now() + 288e5) q.sf.b = Date.now() + 288e5; const n = this.hazir().length; if (n > (this.hn || 0)) UI.toast(n > 1 ? n + ' yoldaşın seferden döndü' : this.hazir()[0].ad + ' seferden döndü', 'good'); if (n !== this.hn) UI.dirty = 1; this.hn = n; },
  isik() { return this.hazir().length > 0; },
  sec(U_) { const B = this.bos(), i = U_.st.sp; return B.find(q => q[0] === i) || B.slice().sort((a, b) => this.carp(b[1]) - this.carp(a[1]))[0]; },
  im: p => `<img alt="" src="${Icon.pet(G.petG(p))}">`,
  body(U_) {
    const S = G.S; if (!S.pets.length) return '<h3>Henüz yoldaşın yok</h3><p>İlk yoldaşın yanında gezer, sonrakiler sefere çıkabilir.</p><button class="btn" data-a="git" data-v="umay">Umay’a git</button>';
    const Y = this.yolda(), n = this.yer(), k = U_.st.sk || 'yldz', s = U_.st.ss ?? 1, x = this.sec(U_), B = this.bos();
    return `<h3>Yoldakiler <small class="note">${Y.length} / ${n}</small></h3><div class="sfl">${SFY.map((l, i) => { const p = Y[i]; if (!p) return `<div class="bos">${ic(i < n ? 'paw' : 'kilit')}<b>${i < n ? 'Boş yer' : sev(l) + '. seviye'}</b></div>`; const q = p.sf, h = Date.now() >= q.b, t = SFS[q.s][0] * 6e4; return `<div class="${h ? 'haz' : ''}">${this.im(p)}<b>${esc(p.ad)}</b>${h ? `<button class="btn gold" data-a="sfal" data-v="${S.pets.indexOf(p)}">Al</button>` : `<small data-sfb="${q.b}">${esur((q.b - Date.now()) / 1000)}</small><span class="bar xp"><u style="transform:scaleX(${clamp(1 - (q.b - Date.now()) / t, 0, 1).toFixed(3)})"></u></span>`}</div>`; }).join('')}</div>`
      + (x ? `<h3>Yeni sefer</h3><div class="sfy">${Object.entries(SFR).map(([a, q]) => `<button data-a="sfyer" data-v="${a}" aria-pressed="${a === k}">${pstIc([q[1], 1])}<b>${q[0]}</b><small>${q[2]}</small></button>`).join('')}</div><div class="seg ikl">${SFS.map((q, i) => `<button data-a="sfsur" data-v="${i}" aria-pressed="${i === s}">${q[1]}</button>`).join('')}</div><div class="sfp">${B.sort((a, b) => this.carp(b[1]) - this.carp(a[1])).map(([i, p]) => `<button data-a="sfpet" data-v="${i}" aria-pressed="${i === x[0]}" style="--rc:${RAR[p.ra].c}">${this.im(p)}<b>${esc(p.ad)}</b></button>`).join('')}</div><div class="det"><h4>${esc(x[1].ad)} getirir</h4><div class="arm">${this.odul(x[1], k, s).map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}</div></div><div class="alb"><span>${SFR[k][0]}, ${SFS[s][1]}</span><button class="btn gold" data-a="sfcik" data-v="${x[0]}" ${Y.length < n ? '' : 'disabled'}>Yola çıkar</button></div>` : `<p class="note">${Y.length ? 'Boştaki bütün yoldaşların yolda.' : 'Sefere, yanında gezmeyen yoldaşlar çıkar. Bir yoldaş daha bulunca burada görünür.'}</p>`);
  },
  stage(U_) { const x = this.yolda()[0] && !this.bos().length ? [0, this.yolda()[0]] : this.sec(U_), p = x ? x[1] : G.S.pets[G.S.pet]; if (!p) return [Stage.egg('#ffb23e'), { h: 1.7 }, 'Boş bir yumurta', 'düş']; return [Stage.pet(G.petG(p)), { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .5, im: (r => r.startsWith('assets') ? r : '')(Icon.pet(G.petG(p))) }, p.ad, p.ad]; }
};
{
  const Y = PAN.yoldas, b = Y.body, s = Y.stage, f = Y.after; if (Y.tabs && !Y.tabs.some(t => t[0] === 'sefer')) Y.tabs.push(['sefer', 'Sefer']);
  Y.body = function (U_) { return U_.tab === 'sefer' ? Sefer.body(U_) : b.call(this, U_); }; Y.stage = function (U_) { return U_.tab === 'sefer' ? Sefer.stage(U_) : s.call(this, U_); }; if (f) Y.after = function (U_, B) { if (U_.tab !== 'sefer') return f.call(this, U_, B); };
  SYF.find(q => q.k === 'yoldas').s.push(['yoldas', 'sefer', 'Sefer', 'iz']);
  const z = Yum.zayif; Yum.zayif = function () { return z.call(this).filter(p => !p.sf); };
  const ys = (U_, i) => { UI.redraw(i); };
  Object.assign(ACT, {
    sfyer(v, U_) { U_.st.sk = v; Snd.fx('ui'); ys(U_); }, sfsur(v, U_) { U_.st.ss = +v; Snd.fx('ui'); ys(U_); }, sfpet(v, U_) { if (U_.st.sp === +v) return; U_.st.sp = +v; Snd.fx('ui'); ys(U_, 1); },
    sfcik(v, U_) { const p = G.S.pets[+v]; if (Sefer.cik(+v, U_.st.sk || 'yldz', U_.st.ss ?? 1)) { U_.st.sp = undefined; Snd.fx('quest', .7); UI.toast(p.ad + ' yola çıktı', 'good'); } UI.redraw(1); }, sfal(v) { const p = G.S.pets[+v], A = Sefer.al(p); if (A) { Snd.fx('rare', .7); UI.toast(p.ad + ': ' + A.join(' · '), 'good'); G.save(1); } UI.redraw(1); }
  });
}

/* ==================== YEDİ MÜHÜR: haftalık etkinlik ==================== */
/* Haftanın her günü bir mühür açılır; avlanmak, göktaşı, boss ve zindan mührü zayıflatır. Kaçan günün mührü hafta bitene dek açılabilir.
   Yedisi de açılınca mühürlü boss uyanır; yalnız senin girdiğin meydanda, haftada bir ödül verir. */
const MHN = 160, MHP = { kill: 1, stone: 10, boss: 25, zin: 30 }, MHA = ['Taş', 'Yel', 'Ateş', 'Buz', 'Demir', 'Gölge', 'Gök'], MHC = ['#c9b48a', '#8fdcff', '#ff7a3a', '#9fe0ff', '#c8d2dc', '#b98aff', '#ffe08a'];
class MuhurBoss extends TekBoss { constructor(i) { super(i + 1); this.lv = this.mlv = Math.max(4, G.S.lvl + 2); this.sh = this.canL(BOSN.tek) * 1.35; this.name = 'Mühürlü ' + TEKL[i].ad; this.no = 0; } }
const Muhur = {
  get d() { const S = G.S; let d = S.mhr; const h = haftaK(); if (!d || typeof d !== 'object' || d.h !== h) d = S.mhr = { h, p: [0, 0, 0, 0, 0, 0, 0], y: 0 }; return d; },
  gun() { return ((Math.floor(Date.now() / 864e5 + 3) % 7) + 7) % 7; }, i() { return haftaK() % TEKL.length; },
  kir(i) { return this.d.p[i] >= MHN; }, say() { return this.d.p.filter(v => v >= MHN).length; }, hazir() { return this.say() > 6 && !this.d.y; },
  /** sıradaki mühür: bugüne dek açılanların ilk kırılmamışı */
  sira() { const g = this.gun(); for (let i = 0; i <= g; i++) if (!this.kir(i)) return i; return -1; },
  ek(n) { const d = this.d; let i = this.sira(); if (i < 0 || !Rehber.acik('muhur')) return; d.p[i] = Math.min(MHN, d.p[i] + n); if (this.kir(i)) { UI.banner(MHA[i] + ' Mührü kırıldı', this.say() < 7 ? this.say() + ' / 7 · ödülün postada' : 'Yedi mühür de açıldı, boss uyandı', 'boss'); Snd.fx('win', .7); Posta.yolla('mh' + d.h + '_' + i, 'korkut', 'Yedi Mühür', MHA[i] + ' Mührü kırıldı', 'Mührün altından bir ışık sızdı. Yedincisi açılınca altındaki uyanacak.', [['yldz', 6], ['toz', 2], ['altin', 400 + G.S.lvl * 160]]); UI.dirty = 1; } },
  gir() { if (!this.hazir() || !Arena.uygun()) return; if (Zindan.on) { UI.toast('Önce zindandan çık'); return; } Tek.n = this.i() + 1; Arena.gir('tek', () => new MuhurBoss(this.i())); },
  sonuc(v, ne) {
    const b = Arena.r, S = G.S; for (const m of G.mobs) if (m.meyd && m.alive) m.die(0, 1); if (!v) { UI.banner(ne || 'Yenildin', b.name + ' daha %' + Math.max(1, Math.ceil(b.fr * 100)) + ' canla ayakta', ''); UI.toast('Mühürler açık kalır. Güçlenip yeniden dene', ''); return; }
    this.d.y = 1; S.stat.mhr = (S.stat.mhr | 0) + 1; S.stat.tek = (S.stat.tek | 0) + 1; UI.banner(b.name + ' yenildi', 'Ödülün postada', 'boss'); G.addXp(dkXp(S.lvl, 12)); Yurek.ver(20); Bugun.say('boss'); Posta.yolla('mb' + this.d.h, 'korkut', 'Yedi Mühür', b.name + ' yenildi', 'Mühürler yedi gün sonra yeniden örülecek. O güne dek yurt senin.', [['yldz', 20], ['akce', 40], ['mus', 2], ['altin', 2000 + S.lvl * 700]]); setTimeout(() => { const it = G.item(pick(rnd, Object.keys(SLOT)), Math.min(LVEN, S.lvl + 2), rnd() < .12 ? 4 : 3); it.kb = 1.1; G.give(it, G.pl.pos); G.save(1); }, 1400); G.saveLB(); G.save(1);
  },
  isik() { return this.hazir(); }, get sv() { return Arena.r instanceof MuhurBoss; }
};
PAN.muhur = {
  ad: 'Yedi Mühür', st: 1,
  body() {
    const d = Muhur.d, g = Muhur.gun(), s = Muhur.sira(), n = Muhur.say(), q = TEKL[Muhur.i()], GA = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    return `<div class="mhs">${MHA.map((a, i) => { const k = Muhur.kir(i), ac = i <= g; return `<div class="${k ? 'kir' : i === s ? 'on' : ac ? '' : 'kil'}" style="--c:${MHC[i]};--k:${(d.p[i] / MHN).toFixed(3)}"><i><span>${k ? '✓' : ac ? i + 1 : ic('kilit')}</span></i><b>${a}</b><small>${k ? 'Kırıldı' : ac ? d.p[i] + ' / ' + MHN : GA[i]}</small></div>`; }).join('')}</div>`
      + `<div class="det"><h4>${d.y ? 'Bu haftayı bitirdin' : n > 6 ? 'Boss uyandı' : s < 0 ? 'Bugünlük tamam' : MHA[s] + ' Mührü zayıflıyor'}</h4><p>${d.y ? 'Mühürler pazartesi yeniden örülür.' : n > 6 ? q.ip + ' Meydanda yalnız sen varsın.' : s < 0 ? 'Yarın bir mühür daha açılır.' : 'Her gün bir mühür açılır. Kaçan günün mührünü hafta bitene dek kırabilirsin.'}</p></div>`
      + `<h3>Mührü ne zayıflatır?</h3><div class="mhp">${[['paw', 'Av', MHP.kill], ['meteor', 'Göktaşı', MHP.stone], ['boss', 'Boss', MHP.boss], ['zindan', 'Zindan', MHP.zin]].map(([i, a, v]) => `<span>${ic(i)}<b>${a}</b><small>+${v}</small></span>`).join('')}</div>`
      + `<h3>Son ödül</h3><div class="arm">${[['oz', 20], ['yldz', 20], ['akce', 40], ['mus', 2]].map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}<span><img alt="" src="${resY('es_tilsim_3')}"><i>Efsanevi eşya, %12 göksel</i></span></div>`
      + `<div class="alb"><span>${n} / 7 mühür kırıldı</span><button class="btn gold" data-a="mhgir" ${Muhur.hazir() ? '' : 'disabled'}>${d.y ? 'Yenildi' : 'Bossa gir'}</button></div>`;
  },
  stage() { const q = TEKL[Muhur.i()], b = new Beast(q.m, 1); let z = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if (Muhur.say() > 6 && (z -= dt) < 0 && !b.act) { z = 5; b.play('a1', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c: q.c, yaw: .5, im: rsm('m_' + q.m) }, 'Mühürlü ' + q.ad, q.ad]; }
};
Object.assign(ACT, { mhgir() { Muhur.gir(); } });

/* ==================== KANADI GİZLE: gücü kalır, görüntüsü kapanır ==================== */
{
  const lk = G.look; G.look = function (...a) { const S = this.S; if (!S?.opt?.kng) return lk.apply(this, a); const s = Dukkan.sus, w = S.wst; Dukkan.sus = function (...x) { return Object.assign({}, s.apply(this, x), { kn: null }); }; S.wst = 9; try { return lk.apply(this, a); } finally { Dukkan.sus = s; w === undefined ? delete S.wst : S.wst = w; } };
  const gz = () => { const o = !!G.S.opt?.kng; return `<button class="kgz" role="switch" aria-checked="${!o}" data-a="kngiz">${ic('kanat')}<span><b>Kanadım görünsün</b><small>${o ? 'Gizli. Gücü sende kalır' : 'Kapatırsan gücü sende kalır'}</small></span><i class="anh" aria-hidden="true"></i></button>`; };
  for (const n of ['dolap', 'gelis']) { const D = PAN[n], b = D.body; D.body = function (U_) { const h = b.call(this, U_); return U_.tab === 'kanat' && (G.S.wing || Dukkan.d.tak.kanat) ? h.replace(/(<div class="alb|$)/, m => gz() + m) : h; }; }
  Object.assign(ACT, { kngiz() { const O = G.S.opt ||= {}; O.kng = O.kng ? 0 : 1; G.look(); G.save(1); Snd.fx('ui'); UI.redraw(); } });
}

/* ---------- bağlar: sayaçlar, bölümler, rozetler ---------- */
{
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), a = Yuksel.katki(); if (a) L.push(['Yükseliş: ' + Yuksel.ad(), a, 'yuksel']); return L; };
  const kl = G.killed, sd = G.stoneDown, yv = Yurek.ver, ts = Tek.sonuc, dy = Tek.duyur, st = G.step, ga = Gan.ada;
  G.killed = function (...a) { const r = kl.apply(this, a); Muhur.ek(MHP.kill); return r; }; G.stoneDown = function (s, ...a) { const v = s.touched, r = sd.call(this, s, ...a); if (v) Muhur.ek(MHP.stone); return r; };
  Yurek.ver = function (...a) { const r = yv.apply(this, a); if (!Muhur.sv) Muhur.ek(MHP.boss); return r; }; Gan.ada = function (...a) { G.S.stat.adab = (G.S.stat.adab | 0) + 1; return ga.apply(this, a); };
  Tek.sonuc = function (v, ne) { return Muhur.sv ? Muhur.sonuc(v, ne) : ts.call(this, v, ne); }; Tek.duyur = function (b) { return b instanceof MuhurBoss ? UI.banner(b.name, 'Yedi Mühür · ' + sev(b.lv) + '. seviye', 'boss') : dy.call(this, b); };
  let t = 2, zn = -1; G.step = function (d) { const r = st.call(this, d); if (this.started && (t -= d) <= 0) { t = 1; Sefer.adim(); if (!Arena.on && !Zindan.on) Posta.adim(); const n = Zindan.d.n | 0; if (zn >= 0 && n > zn) Muhur.ek(MHP.zin); zn = n; if (UI.cur === 'yoldas' && UI.U_?.tab === 'sefer') for (const e of $$('[data-sfb]')) { const k = +e.dataset.sfb - Date.now(); if (k <= 0) { UI.redraw(); break; } e.textContent = esur(k / 1000); } } return r; };
  Object.assign(RHA, { posta: 1, yurek: 8, muhur: 9, yildiz: 10, yuksel: 10 });
  const en = UI.enter; UI.enter = function () { const r = en.call(this); for (const m of [['posta', 'posta', 'Posta', ''], ['yuksel', 'yuksel', 'Yükseliş', ''], ['yurek', 'yurek', 'Boss Yüreği', ''], ['yildiz', 'yildizt', 'On İki Hayvan', ''], ['muhur', 'muhur', 'Yedi Mühür', '']]) if (!this.M.some(q => q[0] === m[0])) this.M.push(m); return r; };
  SYF.push({ k: 'yuksel', b: 'guc', ad: 'Yükseliş', ic: 'yuksel', r: 40, s: [['yuksel', '']], c: () => Yuksel.ad() + (Yuksel.son() ? '' : ' → ' + Yuksel.ad(Yuksel.d.b + 1)) }, { k: 'yurek', b: 'guc', ad: 'Boss Yüreği', ic: 'yurek', r: 41, s: [['yurek', '']], c: () => Yurek.d.l + ' / ' + YRKN + ' · ' + Yurek.d.o + ' öz' }, { k: 'yildiz', b: 'guc', ad: 'On İki Hayvan', ic: 'yildizt', r: 42, s: [['yildiz', '']], c: () => fmt(OnIki.d.t) + ' yıldız tozu' }, { k: 'muhur', b: 'macera', ad: 'Yedi Mühür', ic: 'muhur', r: 43, s: [['muhur', '']], c: () => Muhur.d.y ? 'Bu hafta bitti' : Muhur.say() + ' / 7 mühür kırıldı', h: () => Muhur.hazir() }, { k: 'posta', b: 'arm', ad: 'Posta', ic: 'posta', r: 44, s: [['posta', '']], c: () => { const n = Posta.bek().length; return n ? n + ' armağan bekliyor' : 'Mektup ve armağanlar'; } });
  Object.assign(GL, {
    posta: '<path d="M2.500 5.500h19L12 13z"/><path d="M2.500 8.200V18.500h19V8.200L12 15.600z"/>', yuksel: '<path d="M12 2l8 7.500-2.200 2.200L12 6.300l-5.800 5.400L4 9.500z"/><path d="M12 9l8 7.500-2.200 2.200L12 13.300l-5.800 5.400L4 16.500z"/>',
    yurek: '<path d="M12 21C5.500 15.800 2.500 12.300 2.500 8.400A5 5 0 0 1 12 6.200a5 5 0 0 1 9.500 2.200C21.500 12.300 18.500 15.800 12 21z"/>', yildizt: '<path d="M12 2l2.700 6.500 7 .6-5.300 4.600 1.600 6.900L12 17l-6 3.600 1.600-6.900L2.300 9.100l7-.6z"/>',
    muhur: '<path d="M12 2.500 14.500 5l3.500-.3.300 3.500L21.500 12l-3.200 3.800-.3 3.500-3.500-.3L12 21.500 9.500 19l-3.500.3-.3-3.500L2.500 12l3.200-3.800L6 4.700 9.500 5z" fill-rule="evenodd"/>'
  });
  Object.assign(Menu.is, {
    posta: () => { const n = Posta.bek().length; return n ? [[n > 1 ? n + ' mektupta armağan var' : 'Mektubunda armağan var', '', '[data-a=psthep]']] : []; }, yuksel: () => Yuksel.isik() ? [['Yükselmeye hazırsın', '', '[data-a=ykyuk]']] : [], yurek: () => Yurek.yeter() ? [['Boss Yüreği beslenmeye hazır', '', '[data-a=yrkbes]']] : [], yildiz: () => OnIki.isik() ? [['Bir hayvan yükselebilir', '', '[data-a=yhyuk]']] : [], muhur: () => Muhur.isik() ? [['Mühürlü boss seni bekliyor', '', '[data-a=mhgir]']] : []
  });
  const ys = Menu.is.yoldas; Menu.is.yoldas = () => { const L = ys(), n = Sefer.hazir().length; if (n) L.push([n > 1 ? n + ' yoldaşın seferden döndü' : 'Yoldaşın seferden döndü', 'sefer', '[data-a=sfal]']); return L; };
}
