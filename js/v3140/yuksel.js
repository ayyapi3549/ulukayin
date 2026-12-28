'use strict';
/* ==================== YÜKSELİŞ: görevle sınıf atlama ==================== */
/* Beş basamak; her birinde seviye ve o basamağa başladıktan sonra yapılacak üç iş vardır. Bitince sınıfının adı değişir, gücü kalıcı artar. */
const YKS = [
  { sv: 100, kill: 200, stone: 6, boss: 2, au: 20000 }, { sv: 250, kill: 500, stone: 12, boss: 5, au: 120000 }, { sv: 430, kill: 1000, stone: 20, boss: 10, au: 480000 },
  { sv: 650, kill: 1800, stone: 32, boss: 16, au: 1500000 }, { sv: 880, kill: 3000, stone: 50, boss: 25, au: 4000000 }
], YKA = {
  alp: [_t('rhyuobq', 'Alp'), _t('wwaodjp', 'Er Alp'), _t('n6ur3bb', 'Batur'), _t('gusl2ag', 'Tarkan'), _t('d4u6wo6', 'Savaş Beyi'), _t('8dg8q2c', 'Gök Alp')], yayci: [_t('fggw6hc', 'Yaycı'), _t('wzbqxen', 'Keskin Nişancı'), _t('rq5u3q5', 'Mergen'), _t('iale4kg', 'Yel Avcısı'), _t('m6iuryf', 'Fırtına Beyi'), _t('5dfq5mf', 'Gök Mergen')],
  kam: [_t('86sno7k', 'Kam'), _t('jxccexe', 'Ak Kam'), _t('jfnghal', 'Ruh Çağıran'), _t('vxhr0fe', 'Yıldırım Kamı'), _t('eloygcs', 'Ulu Kam'), _t('a5y0p8f', 'Gök Kamı')], boru: [_t('9uv98tw', 'Böru'), _t('vh1yfrx', 'Boz Pençe'), _t('yyljklg', 'Gece Avcısı'), _t('77cyilw', 'Kurt Beyi'), _t('po5bsp8', 'Ay Pençesi'), _t('wkkc61a', 'Gök Böru')]
}, YKO = { atk: 3, hp: 3, def: 3, kh: 2, crit: .4 }, YKGR = [['kill', _t('qjnt2dg', 'Yaratık avla'), 'paw'], ['stone', _t('yq1uwd6', 'Göktaşı kır'), 'meteor'], ['boss', _t('c54bczc', 'Boss yen'), 'boss']];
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
    UI.banner(_t('i0n33o1', '{0} oldun', this.ad()), _t('fh2g082', 'Yükselişin {0}. basamağı · SG +{1}', d.b, Sg.kisa(Math.max(0, f))), 'boss'); Posta.yolla('y' + d.b, 'korkut', _t('53ua903', 'Korkut Ata'), _t('24bfowy', 'Yeni adın kutlu olsun'), _t('e838sqo', 'Artık obalar seni {0} diye anacak. Adını taşımak, onu kazanmaktan zordur.', this.ad()), [['akce', 20 * d.b], ['mus', d.b], ['yldz', 8 * d.b]]); G.look(); G.saveLB(); G.save(1);
  }
};
PAN.yuksel = {
  ad: _t('6gn73n5', 'Yükseliş'), st: 1,
  body() {
    const d = Yuksel.d, q = YKS[d.b], A = YKA[G.S.cls] || YKA.alp, a = Yuksel.katki() || {}, b = Yuksel.katki(Math.min(YKS.length, d.b + 1)), L = Yuksel.is(), ac = Yuksel.acik();
    return `<div class="ykb">${A.map((x, i) => `<div class="${i < d.b ? 'gec' : i === d.b ? 'on' : ''}"><i>${i <= d.b ? ic(i === d.b ? 'tac' : 'unvan') : i}</i><b>${x}</b></div>`).join('')}</div>${q ? `<h3>${_t('5els688', '{0} olmak için', A[d.b + 1])}</h3><div class="ykl"><div class="${ac ? 'bit' : ''}">${ic('up')}<span>${_t('r1lnsrg', '<b>{0}. seviyeye çık</b>', q.sv)}<small>${_t('qcdk6bo', 'Şimdi {0}. seviyedesin', G.S.sv)}</small></span><em>${ac ? _t('7tomfcj', 'Tamam') : ''}</em></div>${L.map(([k, ad, i, n, h]) => `<div class="${n >= h ? 'bit' : ''}">${ic(i)}<span><b>${ad}</b><span class="bar xp"><u style="transform:scaleX(${(n / h).toFixed(3)})"></u></span></span><em>${n >= h ? _t('7tomfcj', 'Tamam') : ac ? fmt(n) + ' / ' + fmt(h) : fmt(h)}</em></div>`).join('')}</div>${ac ? '' : `<p class="note">${_t('z99vzvn', 'İşler, seviyeye ulaşınca sayılmaya başlar.')}</p>`}` : `<p>${_t('rak85e1', 'Yükselişin en üst basamağındasın. Bundan yukarısı gök.')}</p>`}<h3>${_t('ckg221y', 'Kalıcı güç')}</h3><div class="gecl">${Object.keys(b).map(k => `<div class="gec"><span>${OZN[k]}</span><b>${ozYaz(k, a[k] || 0)}</b>${q ? `<i>→</i><b class="up">${ozYaz(k, b[k])}</b>` : ''}</div>`).join('')}</div>${q ? `<div class="alb"><span>${_t('ed18g68', '{0} altın{1}', fmt(q.au), G.S.au < q.au ? ` ${_t('5qn0l9d', '(sende {0})', Sg.kisa(G.S.au))}` : '')}</span><button class="btn gold" data-a="ykyuk" ${Yuksel.hazir() ? '' : 'disabled'}>${_t('o2l3bwz', 'Yüksel')}</button></div>` : ''}`;
  },
  stage() { const r = heroStage(); r[2] = Yuksel.ad(); r[3] = _t('2vh3fpn', 'güç'); return r; }
};
Object.assign(ACT, { ykyuk() { Yuksel.yuk(); } });

/* ==================== YOLDAŞ SEFERİ ==================== */
/* Yanında gezmeyen yoldaşlar süreli sefere çıkar. Nadirliği ve seviyesi yüksek olan daha çok getirir. Yanına alırsan erken döner, eli boş gelir. */
const SFR = { altin: [_t('4rstd5z', 'Altın Damarı'), 'altin', _t('3c0jqsk', 'Altın ve iksir')], yem: [_t('60lojzl', 'Gök Otlağı'), 'yem', _t('2ck1lsh', 'Gök arpası ve kut tüyü')], yldz: [_t('i3dkkxi', 'Yıldız Tepesi'), 'yldz', _t('77da0ts', 'Yıldız tozu ve düş tozu')] }, SFS = [[30, _t('qbejfln', '30 dk'), 1], [120, _t('0bk9mzu', '2 saat'), 3], [480, _t('pqg50q8', '8 saat'), 8]], SFY = [0, 20, 45];
const Sefer = {
  yer() { return SFY.filter(l => G.S.lvl >= l).length; },
  yolda() { return G.S.pets.filter(p => p.sf); }, hazir() { return this.yolda().filter(p => Date.now() >= p.sf.b); },
  bos() { const S = G.S; return S.pets.map((p, i) => [i, p]).filter(([i, p]) => i !== S.pet && !p.sf && !p.y2); },
  carp: p => (1 + p.ra * .3) * (1 + (p.lv || 1) / 80),
  odul(p, k, s) { const S = G.S, c = this.carp(p) * SFS[s][2], n = v => Math.max(1, Math.round(v)); return k === 'altin' ? [['altin', n((60 + S.lvl * 26) * c)], ['iksir', n(.6 * c)]] : k === 'yem' ? [['yem', n(1.2 * c)], ...(c > 2.4 ? [['tuy', n(.45 * c)]] : [])] : [['yldz', n(.8 * c)], ...(c > 2.8 ? [['toz', n(.35 * c)]] : [])]; },
  cik(i, k, s) { const S = G.S, p = S.pets[i]; if (!p || p.sf || p.y2 || i === S.pet || !SFR[k] || !SFS[s]) return 0; if (this.yolda().length >= this.yer()) { UI.toast(_t('osq9gdu', 'Boş sefer yerin yok')); return 0; } p.sf = { k, s, b: Date.now() + SFS[s][0] * 6e4 }; UI.dirty = 1; G.save(1); return 1; },
  al(p) { if (!p?.sf || Date.now() < p.sf.b) return null; const O = this.odul(p, p.sf.k, p.sf.s); delete p.sf; const A = O.map(([t, v]) => PSTO[t] ? PSTO[t](v) : Dukkan.ver(t, v, 1)); UI.dirty = 1; return A; },
  topla() { let n = 0; for (const p of this.hazir()) if (this.al(p)) n++; if (n) G.save(1); return n; },
  adim() {
    const S = G.S, simdi = Date.now();
    for (const q of S.pets) {
      if (!q.sf) continue;
      if (!SFR[q.sf.k] || !SFS[q.sf.s] || !(q.sf.b > 0)) { delete q.sf; continue; }
      if (q === S.pets[S.pet] || q.y2) {
        if (simdi >= q.sf.b) this.al(q);
        else { delete q.sf; UI.toast(_t('i5s4ws6', '{0} seferden erken döndü', q.ad)); }
      } else if (q.sf.b > simdi + 288e5) q.sf.b = simdi + 288e5;
    }
    const n = this.hazir().length; if (n > (this.hn || 0)) UI.toast(n > 1 ? _t('x6pxcu6', '{0} yoldaşın seferden döndü', n) : _t('p5sxv41', '{0} seferden döndü', this.hazir()[0].ad), 'good'); if (n !== this.hn) UI.dirty = 1; this.hn = n; },
  isik() { return this.hazir().length > 0; },
  sec(U_) { const B = this.bos(), i = U_.st.sp; return B.find(q => q[0] === i) || B.slice().sort((a, b) => this.carp(b[1]) - this.carp(a[1]))[0]; },
  im: p => `<img alt="" src="${Icon.pet(G.petG(p))}">`,
  body(U_) {
    const S = G.S; if (!S.pets.length) return `<h3>${_t('utjwo5c', 'Henüz yoldaşın yok')}</h3><p>${_t('kbf0m3s', 'İlk yoldaşın yanında gezer, sonrakiler sefere çıkabilir.')}</p><button class="btn" data-a="git" data-v="umay">${_t('9jihbc9', 'Umay’a git')}</button>`;
    const Y = this.yolda(), n = this.yer(), k = U_.st.sk || 'yldz', s = U_.st.ss ?? 1, x = this.sec(U_), B = this.bos();
    return `<h3>${_t('bv6era5', 'Yoldakiler')} <small class="note">${Y.length} / ${n}</small></h3><div class="sfl">${SFY.map((l, i) => { const p = Y[i]; if (!p) return `<div class="bos">${ic(i < n ? 'paw' : 'kilit')}<b>${i < n ? _t('2tx7rwb', 'Boş yer') : _t('ezb984m', '{0}. seviye', sev(l))}</b></div>`; const q = p.sf, h = Date.now() >= q.b, t = SFS[q.s][0] * 6e4; return `<div class="${h ? 'haz' : ''}">${this.im(p)}<b>${esc(p.ad)}</b>${h ? `<button class="btn gold" data-a="sfal" data-v="${S.pets.indexOf(p)}">${_t('fmcww4e', 'Al')}</button>` : `<small data-sfb="${q.b}">${esur((q.b - Date.now()) / 1000)}</small><span class="bar xp"><u style="transform:scaleX(${clamp(1 - (q.b - Date.now()) / t, 0, 1).toFixed(3)})"></u></span>`}</div>`; }).join('')}</div>${x ? `<h3>${_t('yku47qz', 'Yeni sefer')}</h3><div class="sfy">${Object.entries(SFR).map(([a, q]) => `<button data-a="sfyer" data-v="${a}" aria-pressed="${a === k}">${pstIc([q[1], 1])}<b>${q[0]}</b><small>${q[2]}</small></button>`).join('')}</div><div class="seg ikl">${SFS.map((q, i) => `<button data-a="sfsur" data-v="${i}" aria-pressed="${i === s}">${q[1]}</button>`).join('')}</div><div class="sfp">${B.sort((a, b) => this.carp(b[1]) - this.carp(a[1])).map(([i, p]) => `<button data-a="sfpet" data-v="${i}" aria-pressed="${i === x[0]}" style="--rc:${RAR[p.ra].c}">${this.im(p)}<b>${esc(p.ad)}</b></button>`).join('')}</div><div class="det"><h4>${_t('7rka1iz', '{0} getirir', esc(x[1].ad))}</h4><div class="arm">${this.odul(x[1], k, s).map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}</div></div><div class="alb"><span>${SFR[k][0]}, ${SFS[s][1]}</span><button class="btn gold" data-a="sfcik" data-v="${x[0]}" ${Y.length < n ? '' : 'disabled'}>${_t('97kwgjy', 'Yola çıkar')}</button></div>` : `<p class="note">${Y.length ? _t('o13pv2z', 'Boştaki bütün yoldaşların yolda.') : _t('7l733rr', 'Sefere, yanında gezmeyen yoldaşlar çıkar. Bir yoldaş daha bulunca burada görünür.')}</p>`}`;
  },
  stage(U_) { const x = this.yolda()[0] && !this.bos().length ? [0, this.yolda()[0]] : this.sec(U_), p = x ? x[1] : G.S.pets[G.S.pet]; if (!p) return [Stage.egg('#ffb23e'), { h: 1.7 }, _t('bqhm707', 'Boş bir yumurta'), _t('4zkrqyc', 'düş')]; return [Stage.pet(G.petG(p)), { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .5, im: (r => r.startsWith('assets') ? r : '')(Icon.pet(G.petG(p))) }, p.ad, p.ad]; }
};
{
  const Y = PAN.yoldas, b = Y.body, s = Y.stage, f = Y.after; if (Y.tabs && !Y.tabs.some(t => t[0] === 'sefer')) Y.tabs.push(['sefer', _t('8dvaq44', 'Sefer')]);
  Y.body = function (U_) { return U_.tab === 'sefer' ? Sefer.body(U_) : b.call(this, U_); }; Y.stage = function (U_) { return U_.tab === 'sefer' ? Sefer.stage(U_) : s.call(this, U_); }; if (f) Y.after = function (U_, B) { if (U_.tab !== 'sefer') return f.call(this, U_, B); };
  SYF.find(q => q.k === 'yoldas').s.push(['yoldas', 'sefer', _t('8dvaq44', 'Sefer'), 'iz']);
  const ys = (U_, i) => { UI.redraw(i); };
  Object.assign(ACT, {
    sfyer(v, U_) { U_.st.sk = v; Snd.fx('ui'); ys(U_); }, sfsur(v, U_) { U_.st.ss = +v; Snd.fx('ui'); ys(U_); }, sfpet(v, U_) { if (U_.st.sp === +v) return; U_.st.sp = +v; Snd.fx('ui'); ys(U_, 1); },
    sfcik(v, U_) { const p = G.S.pets[+v]; if (Sefer.cik(+v, U_.st.sk || 'yldz', U_.st.ss ?? 1)) { U_.st.sp = undefined; Snd.fx('quest', .7); UI.toast(_t('fbf2axe', '{0} yola çıktı', p.ad), 'good'); } UI.redraw(1); }, sfal(v) { const p = G.S.pets[+v], A = Sefer.al(p); if (A) { Snd.fx('rare', .7); UI.toast(p.ad + ': ' + A.join(' · '), 'good'); G.save(1); } UI.redraw(1); }
  });
}

/* ==================== YEDİ MÜHÜR: haftalık etkinlik ==================== */
/* Haftanın her günü bir mühür açılır; avlanmak, göktaşı, boss ve zindan mührü zayıflatır. Kaçan günün mührü hafta bitene dek açılabilir.
   Yedisi de açılınca mühürlü boss uyanır; yalnız senin girdiğin meydanda, haftada bir ödül verir. */
const MHN = 160, MHP = { kill: 1, stone: 10, boss: 25, zin: 30 }, MHA = [_t('qh5zvkp', 'Taş'), _t('kednhvv', 'Yel'), _t('erf3s74', 'Ateş'), _t('k8gimf6', 'Buz'), _t('083d6b0', 'Demir'), _t('f09s4pk', 'Gölge'), _t('qoem9ph', 'Gök')], MHC = ['#c9b48a', '#8fdcff', '#ff7a3a', '#9fe0ff', '#c8d2dc', '#b98aff', '#ffe08a'];
class MuhurBoss extends TekBoss { constructor(i) { super(i + 1); this.lv = this.mlv = Math.max(4, G.S.lvl + 2); this.sh = this.canL(BOSN.tek) * 1.35; this.name = _t('wtqs4c2', 'Mühürlü {0}', TEKL[i].ad); this.no = 0; } }
const Muhur = {
  get d() { const S = G.S; let d = S.mhr; const h = haftaK(); if (!d || typeof d !== 'object' || d.h !== h) d = S.mhr = { h, p: [0, 0, 0, 0, 0, 0, 0], y: 0 }; return d; },
  gun() { return ((Math.floor(Date.now() / 864e5 + 3) % 7) + 7) % 7; }, i() { return haftaK() % TEKL.length; },
  kir(i) { return this.d.p[i] >= MHN; }, say() { return this.d.p.filter(v => v >= MHN).length; }, hazir() { return this.say() > 6 && !this.d.y; },
  /** sıradaki mühür: bugüne dek açılanların ilk kırılmamışı */
  sira() { const g = this.gun(); for (let i = 0; i <= g; i++) if (!this.kir(i)) return i; return -1; },
  ek(n) { const d = this.d; let i = this.sira(); if (i < 0 || !Rehber.acik('muhur')) return; d.p[i] = Math.min(MHN, d.p[i] + n); if (this.kir(i)) { UI.banner(_t('16lasuq', '{0} Mührü kırıldı', MHA[i]), this.say() < 7 ? _t('n65leqi', '{0} / 7 · ödülün postada', this.say()) : _t('h32nbkd', 'Yedi mühür de açıldı, boss uyandı'), 'boss'); Snd.fx('win', .7); Posta.yolla('mh' + d.h + '_' + i, 'korkut', _t('4fojl1t', 'Yedi Mühür'), _t('16lasuq', '{0} Mührü kırıldı', MHA[i]), _t('faycyv0', 'Mührün altından bir ışık sızdı. Yedincisi açılınca altındaki uyanacak.'), [['yldz', 6], ['toz', 2], ['altin', 400 + G.S.lvl * 160]]); UI.dirty = 1; } },
  gir() { if (!this.hazir() || !Arena.uygun()) return; if (Zindan.on) { UI.toast(_t('9errrdh', 'Önce zindandan çık')); return; } Tek.n = this.i() + 1; Arena.gir('tek', () => new MuhurBoss(this.i())); },
  sonuc(v, ne) {
    const b = Arena.r, S = G.S; for (const m of G.mobs) if (m.meyd && m.alive) m.die(0, 1); if (!v) { UI.banner(ne || _t('nhzr17z', 'Yenildin'), _t('t0imnyd', '{0} daha %{1} canla ayakta', b.name, Math.max(1, Math.ceil(b.fr * 100))), ''); UI.toast(_t('7oa0ob4', 'Mühürler açık kalır. Güçlenip yeniden dene'), ''); return; }
    this.d.y = 1; S.stat.mhr = (S.stat.mhr | 0) + 1; S.stat.tek = (S.stat.tek | 0) + 1; UI.banner(_t('qpvavdv', '{0} yenildi', b.name), _t('x52cvnf', 'Ödülün postada'), 'boss'); G.addXp(dkXp(S.lvl, 12)); Yurek.ver(20); Bugun.say('boss'); 
    // Posta da kayıt alabilir. Haftalık eşya önce çantaya girmeli.
    const it = G.item(pick(rnd, Object.keys(SLOT)), Math.min(LVEN, S.lvl + 2), rnd() < .12 ? 4 : 3); it.kb = 1.1; G.give(it, G.pl.pos);
    Posta.yolla('mb' + this.d.h, 'korkut', _t('4fojl1t', 'Yedi Mühür'), _t('qpvavdv', '{0} yenildi', b.name), _t('3quzseq', 'Mühürler yedi gün sonra yeniden örülecek. O güne dek yurt senin.'), [['yldz', 20], ['akce', 40], ['mus', 2], ['altin', 2000 + S.lvl * 700]]); G.saveLB(); G.save(1);
  },
  isik() { return this.hazir(); }, get sv() { return Arena.r instanceof MuhurBoss; }
};
PAN.muhur = {
  ad: _t('4fojl1t', 'Yedi Mühür'), st: 1,
  body() {
    const d = Muhur.d, g = Muhur.gun(), s = Muhur.sira(), n = Muhur.say(), q = TEKL[Muhur.i()], GA = [_t('ss4dsd0', 'Pazartesi'), _t('g7ziyj0', 'Salı'), _t('8mrt1sn', 'Çarşamba'), _t('iensiks', 'Perşembe'), _t('a0dgbl5', 'Cuma'), _t('h747cf0', 'Cumartesi'), _t('abkirlb', 'Pazar')];
    return `<div class="mhs">${MHA.map((a, i) => { const k = Muhur.kir(i), ac = i <= g; return `<div class="${k ? 'kir' : i === s ? 'on' : ac ? '' : 'kil'}" style="--c:${MHC[i]};--k:${(d.p[i] / MHN).toFixed(3)}"><i><span>${k ? '✓' : ac ? i + 1 : ic('kilit')}</span></i><b>${a}</b><small>${k ? _t('l0qvfk7', 'Kırıldı') : ac ? d.p[i] + ' / ' + MHN : GA[i]}</small></div>`; }).join('')}</div><div class="det"><h4>${d.y ? _t('pblxhkl', 'Bu haftayı bitirdin') : n > 6 ? _t('1tj5ets', 'Boss uyandı') : s < 0 ? _t('14becy6', 'Bugünlük tamam') : _t('do6n28a', '{0} Mührü zayıflıyor', MHA[s])}</h4><p>${d.y ? _t('hzb285c', 'Mühürler pazartesi yeniden örülür.') : n > 6 ? _t('ml7nsi0', '{0} Meydanda yalnız sen varsın.', q.ip) : s < 0 ? _t('pxn1kiy', 'Yarın bir mühür daha açılır.') : _t('8f9ids7', 'Her gün bir mühür açılır. Kaçan günün mührünü hafta bitene dek kırabilirsin.')}</p></div><h3>${_t('b02rjoj', 'Mührü ne zayıflatır?')}</h3><div class="mhp">${[['paw', _t('nc0y6fw', 'Av'), MHP.kill], ['meteor', _t('xozkqvy', 'Göktaşı'), MHP.stone], ['boss', _t('nhp9oam', 'Boss'), MHP.boss], ['zindan', _t('wr4fl6x', 'Zindan'), MHP.zin]].map(([i, a, v]) => `<span>${ic(i)}<b>${a}</b><small>+${v}</small></span>`).join('')}</div><h3>${_t('ewavnvz', 'Son ödül')}</h3><div class="arm">${[['oz', 20], ['yldz', 20], ['akce', 40], ['mus', 2]].map(o => `<span>${pstIc(o)}<i>${pstAd(o)}</i></span>`).join('')}<span><img alt="" src="${resY('es_tilsim_3')}"><i>${_t('h86uufu', 'Efsanevi eşya, %12 göksel')}</i></span></div><div class="alb"><span>${_t('93sko16', '{0} / 7 mühür kırıldı', n)}</span><button class="btn gold" data-a="mhgir" ${Muhur.hazir() ? '' : 'disabled'}>${d.y ? _t('8gps1jx', 'Yenildi') : _t('1uez1a3', 'Bossa gir')}</button></div>`;
  },
  stage() { const q = TEKL[Muhur.i()], b = new Beast(q.m, 1); let z = 2; return [{ root: b.root, h: b.h * 1.04, b, update: dt => { b.update(dt, { mv: 0 }); if (Muhur.say() > 6 && (z -= dt) < 0 && !b.act) { z = 5; b.play('a1', 1.6); } }, dispose: () => b.dispose() }, { h: b.h * 1.12, w: Math.max(1.6, b.h * 1.1), c: q.c, yaw: .5, im: rsm('m_' + q.m) }, _t('wtqs4c2', 'Mühürlü {0}', q.ad), q.ad]; }
};
Object.assign(ACT, { mhgir() { Muhur.gir(); } });

/* ==================== KANADI GİZLE: gücü kalır, görüntüsü kapanır ==================== */
{
  const lk = G.look; G.look = function (...a) { const S = this.S; if (!S?.opt?.kng) return lk.apply(this, a); const s = Dukkan.sus, w = S.wst; Dukkan.sus = function (...x) { return Object.assign({}, s.apply(this, x), { kn: null }); }; S.wst = 9; try { return lk.apply(this, a); } finally { Dukkan.sus = s; w === undefined ? delete S.wst : S.wst = w; } };
  const gz = () => { const o = !!G.S.opt?.kng; return `<button class="kgz" role="switch" aria-checked="${!o}" data-a="kngiz">${ic('kanat')}<span>${_t('fl19z1d', '<b>Kanadım görünsün</b>')}<small>${o ? _t('0klc65g', 'Gizli. Gücü sende kalır') : _t('40xblcr', 'Kapatırsan gücü sende kalır')}</small></span><i class="anh" aria-hidden="true"></i></button>`; };
  for (const n of ['dolap', 'gelis']) { const D = PAN[n], b = D.body; D.body = function (U_) { const h = b.call(this, U_); return U_.tab === 'kanat' && (G.S.wing || Dukkan.d.tak.kanat) ? h.replace(/(<div class="alb|$)/, m => gz() + m) : h; }; }
  Object.assign(ACT, { kngiz() { const O = G.S.opt ||= {}; O.kng = O.kng ? 0 : 1; G.look(); G.save(1); Snd.fx('ui'); UI.redraw(); } });
}

/* ---------- bağlar: sayaçlar, bölümler, rozetler ---------- */
{
  // Seviye eşiğinde sayaçları başlat. Menüyü beklersek aradaki avlar kaybolur.
  const rc = G.recalc; G.recalc = function (...a) {
    const r = rc.apply(this, a);
    if (this.S && !Yuksel.d.s && Yuksel.acik()) Yuksel.is();
    return r;
  };
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), a = Yuksel.katki(); if (a) L.push([_t('v37ltw9', 'Yükseliş: {0}', Yuksel.ad()), a, 'yuksel']); return L; };
  const kl = G.killed, sd = G.stoneDown, yv = Yurek.ver, ts = Tek.sonuc, dy = Tek.duyur, st = G.step, ga = Gan.ada;
  G.killed = function (...a) { const r = kl.apply(this, a); Muhur.ek(MHP.kill); return r; }; G.stoneDown = function (s, ...a) { const v = s.touched, r = sd.call(this, s, ...a); if (v) Muhur.ek(MHP.stone); return r; };
  Yurek.ver = function (...a) { const r = yv.apply(this, a); if (!Muhur.sv) Muhur.ek(MHP.boss); return r; }; Gan.ada = function (...a) { G.S.stat.adab = (G.S.stat.adab | 0) + 1; return ga.apply(this, a); };
  Tek.sonuc = function (v, ne) { return Muhur.sv ? Muhur.sonuc(v, ne) : ts.call(this, v, ne); }; Tek.duyur = function (b) { return b instanceof MuhurBoss ? UI.banner(b.name, _t('8ndwbsj', 'Yedi Mühür · {0}. seviye', sev(b.lv)), 'boss') : dy.call(this, b); };
  let t = 2, zn = -1; G.step = function (d) { const r = st.call(this, d); if (this.started && (t -= d) <= 0) { t = 1; Sefer.adim(); if (!Arena.on && !Zindan.on) Posta.adim(); const n = Zindan.d.n | 0; if (zn >= 0 && n > zn) Muhur.ek(MHP.zin); zn = n; if (UI.cur === 'yoldas' && UI.U_?.tab === 'sefer') for (const e of $$('[data-sfb]')) { const k = +e.dataset.sfb - Date.now(); if (k <= 0) { UI.redraw(); break; } e.textContent = esur(k / 1000); } } return r; };
  Object.assign(RHA, { posta: 1, yurek: 8, muhur: 9, yildiz: 10, yuksel: 10 });
  const en = UI.enter; UI.enter = function () { const r = en.call(this); for (const m of [['posta', 'posta', _t('hfiiavi', 'Posta'), ''], ['yuksel', 'yuksel', _t('6gn73n5', 'Yükseliş'), ''], ['yurek', 'yurek', _t('b2u1kp6', 'Boss Yüreği'), ''], ['yildiz', 'yildizt', _t('8qzcvyx', 'On İki Hayvan'), ''], ['muhur', 'muhur', _t('4fojl1t', 'Yedi Mühür'), '']]) if (!this.M.some(q => q[0] === m[0])) this.M.push(m); return r; };
  SYF.push({ k: 'yuksel', b: 'guc', ad: _t('6gn73n5', 'Yükseliş'), ic: 'yuksel', r: 40, s: [['yuksel', '']], c: () => Yuksel.ad() + (Yuksel.son() ? '' : ' → ' + Yuksel.ad(Yuksel.d.b + 1)) }, { k: 'yurek', b: 'guc', ad: _t('b2u1kp6', 'Boss Yüreği'), ic: 'yurek', r: 41, s: [['yurek', '']], c: () => _t('bx7huzi', '{0} / {1} · {2} öz', Yurek.d.l, YRKN, Yurek.d.o) }, { k: 'yildiz', b: 'guc', ad: _t('8qzcvyx', 'On İki Hayvan'), ic: 'yildizt', r: 42, s: [['yildiz', '']], c: () => _t('2uf0qny', '{0} yıldız tozu', fmt(OnIki.d.t)) }, { k: 'muhur', b: 'macera', ad: _t('4fojl1t', 'Yedi Mühür'), ic: 'muhur', r: 43, s: [['muhur', '']], c: () => Muhur.d.y ? _t('m27o4fk', 'Bu hafta bitti') : _t('93sko16', '{0} / 7 mühür kırıldı', Muhur.say()), h: () => Muhur.hazir() }, { k: 'posta', b: 'arm', ad: _t('hfiiavi', 'Posta'), ic: 'posta', r: 44, s: [['posta', '']], c: () => { const n = Posta.bek().length; return n ? _t('acov55z', '{0} armağan bekliyor', n) : _t('4ag4q32', 'Mektup ve armağanlar'); } });
  Object.assign(GL, {
    posta: '<path d="M2.500 5.500h19L12 13z"/><path d="M2.500 8.200V18.500h19V8.200L12 15.600z"/>', yuksel: '<path d="M12 2l8 7.500-2.200 2.200L12 6.300l-5.800 5.400L4 9.500z"/><path d="M12 9l8 7.500-2.200 2.200L12 13.300l-5.800 5.400L4 16.500z"/>',
    yurek: '<path d="M12 21C5.500 15.800 2.500 12.300 2.500 8.400A5 5 0 0 1 12 6.200a5 5 0 0 1 9.500 2.200C21.500 12.300 18.500 15.800 12 21z"/>', yildizt: '<path d="M12 2l2.700 6.500 7 .6-5.300 4.600 1.600 6.900L12 17l-6 3.600 1.600-6.900L2.300 9.100l7-.6z"/>',
    muhur: '<path d="M12 2.500 14.500 5l3.500-.3.300 3.500L21.500 12l-3.200 3.800-.3 3.500-3.500-.3L12 21.500 9.500 19l-3.500.3-.3-3.500L2.500 12l3.200-3.800L6 4.700 9.500 5z" fill-rule="evenodd"/>'
  });
  Object.assign(Menu.is, {
    posta: () => { const n = Posta.bek().length; return n ? [[n > 1 ? _t('ub0z8b0', '{0} mektupta armağan var', n) : _t('106d70r', 'Mektubunda armağan var'), '', '[data-a=psthep]']] : []; }, yuksel: () => Yuksel.isik() ? [[_t('13u8vkz', 'Yükselmeye hazırsın'), '', '[data-a=ykyuk]']] : [], yurek: () => Yurek.yeter() ? [[_t('fu38hk1', 'Boss Yüreği beslenmeye hazır'), '', '[data-a=yrkbes]']] : [], yildiz: () => OnIki.isik() ? [[_t('epgdcxy', 'Bir hayvan yükselebilir'), '', '[data-a=yhyuk]']] : [], muhur: () => Muhur.isik() ? [[_t('f1kjx95', 'Mühürlü boss seni bekliyor'), '', '[data-a=mhgir]']] : []
  });
  const ys = Menu.is.yoldas; Menu.is.yoldas = () => { const L = ys(), n = Sefer.hazir().length; if (n) L.push([n > 1 ? _t('x6pxcu6', '{0} yoldaşın seferden döndü', n) : _t('1snk2go', 'Yoldaşın seferden döndü'), 'sefer', '[data-a=sfal]']); return L; };
}
