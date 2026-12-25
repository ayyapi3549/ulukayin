'use strict';
/* ==================== OBA ==================== */
/* Sunucu yok: obanın kaydı üyelerin kendisinde durur. İki obadaş aynı dünyada karşılaşınca
   bildikleri üye puanlarını birbirine aktarır; her üyenin en yüksek puanı geçerlidir. */
const OTAM = ['𐰴', '𐰉', '𐱅', '𐰽', '𐰢', '𐰖', '𐰚', '𐱃'], ORENK = ['#e0524a', '#e3a23b', '#4fc3b8', '#5a9cf0', '#b06af0', '#6ac86a', '#ff8ad0', '#c8cdd4'];
const OHED = [[400, _t('iclrjid', 'Kıvılcım'), { tm: 10, au: 1 }], [1500, _t('nuvyz65', 'Ocak'), { tm: 20, dz: 4, au: 2 }], [4000, _t('x80e3dp', 'Yangın'), { tm: 35, dz: 8, au: 4 }], [10000, _t('z53xdxr', 'Gök Ateşi'), { tm: 60, dz: 15, au: 8, it: 3 }]];
const OPU = { kill: [1, _t('xl3s4lo', 'Yaratık avı')], stone: [12, _t('xozkqvy', 'Göktaşı')], elite: [15, _t('yvzd21c', 'Bölge ustası')], ada: [25, _t('hec1g0a', 'Kızıl Ada bossu')], boss: [40, _t('lxy1jtx', 'Dünya bossu')], kat: [15, _t('vgbnt8b', 'Kule katı')], etkin: [20, _t('o235uwg', 'Etkinlik')], arena: [15, _t('o80u8em', 'Er Meydanı galibiyeti')], zindan: [20, _t('wr4fl6x', 'Zindan')] };
const OKH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const Oba = {
  L: [], t: 3, on_: 0, gt: 0, gi: 0,
  get d() { const o = G.S?.oba; return o && typeof o === 'object' && typeof o.k === 'string' ? o : null; },
  /** başkalarına gösterilen kimlik: kodun kendisi değil, özeti */
  iz: k => (hashStr('oba' + k) >>> 0).toString(36) + (hashStr(k + 'ulu') >>> 0).toString(36),
  get ben() { return G.S.kim; },
  kod: s => String(s || '').toLocaleUpperCase('en').replace(/[^A-Z2-9]/g, '').slice(0, 6),
  kimlik() { const d = this.d; return d ? [this.iz(d.k), d.n, d.c, d.t] : null; },
  temiz(a) { return Array.isArray(a) && /^[a-z0-9]{4,16}$/.test(a[0]) ? [a[0], str(a[1], 14) || _t('3qwa703', 'Oba'), num(a[2], 0, ORENK.length - 1, 0) | 0, num(a[3], 0, OTAM.length - 1, 0) | 0] : null; },
  kur(n, c, t) { const k = Array.from(crypto.getRandomValues(new Uint32Array(6)), x => OKH[x % OKH.length]).join(''); this.gir(k, n, c, t); UI.banner(_t('i9rzpzz', '{0} obası kuruldu', this.d.n), _t('6vg4kia', 'Kodu dostlarına gönder, ocağı birlikte yakın')); Snd.fx('win'); Fx.pillar(G.pl.pos, 2.4, 18, ORENK[c], 1.8); },
  gir(k, n, c, t) { G.S.oba = { k, n: str(n, 14) || '', c: num(c, 0, 7, 0) | 0, t: num(t, 0, 7, 0) | 0, z: Date.now(), u: {}, al: {} }; this.L = []; this.puanla(0); G.look(); G.recalc(); G.save(1); UI.dirty = 1; this.gt = 0; },
  cik() { if (!this.d) return; UI.toast(_t('dko8gay', '{0} obasından ayrıldın', this.d.n)); G.S.oba = null; this.on_ = 0; G.look(); G.recalc(); G.save(1); UI.dirty = 1; },
  /** kendi satırım; hafta dönünce sıfırlanır */
  puanla(n) { const d = this.d; if (!d) return; const h = haftaK(), u = d.u[this.ben]; if (d.al?.h !== h) d.al = { h }; d.u[this.ben] = [G.S.name, h, (u && u[1] === h ? u[2] : 0) + n, G.S.lvl, Date.now()]; },
  olay(k, n = 1) { const d = this.d; if (!d || !OPU[k]) return; const o = this.top(); this.puanla(OPU[k][0] * n); const y = this.top(); for (const [s, ad] of OHED) if (o < s && y >= s) { UI.banner(_t('sbgq5jd', 'Oba ateşi: {0}', ad), _t('v9wihf9', 'Haftanın hedefi doldu. Oba sayfasında payını al')); Snd.fx('win'); UI.dirty = 1; } },
  /** bu haftaki üyeler, puana göre */
  uye() { const d = this.d; if (!d) return []; const h = haftaK(), cv = this.cev(); return Object.entries(d.u).map(([id, u]) => ({ id, ad: str(u[0], 16) || _t('rkru3nf', 'Yolcu'), p: u[1] === h ? num(u[2], 0, 1e6, 0) : 0, lv: num(u[3], 1, LVEN, 1) | 0, z: num(u[4], 0, 1e14, 0), ben: id === this.ben, on: id === this.ben || cv.some(o => o.obi === id) })).sort((a, b) => b.p - a.p); },
  top() { return this.uye().reduce((a, u) => a + u.p, 0); },
  /** aynı obadan, şu an dünyada olanlar */
  cev() { const d = this.d; if (!d) return []; const z = this.iz(d.k); return [...G.others.values()].filter(o => o.p.ob?.[0] === z); },
  hazir() { const d = this.d; if (!d) return []; const t = this.top(), h = haftaK(); return OHED.map((o, i) => i).filter(i => t >= OHED[i][0] && !(d.al?.h === h && d.al[i])); },
  al(i) { const d = this.d; if (!this.hazir().includes(i)) return; const h = haftaK(); if (d.al?.h !== h) d.al = { h }; d.al[i] = 1; const o = OHED[i][2]; G.gold(o.au * (60 + G.S.lvl * 30)); Etk.ver(o.tm); if (o.dz) { G.S.dust += o.dz; UI.toast(_t('hfiwrf1', '+{0} düş tozu', o.dz), 'dust'); } if (o.it) G.drop([0, 0, 62, 34, 4], G.S.lvl + 1, G.pl.pos); Snd.fx('rare'); G.save(1); UI.dirty = 1; },
  isik() { return this.hazir().length > 0; },
  katki() { return this.d ? { xp: Math.min(10, 2 + this.on_ * 2) } : null; },
  adim(dt) {
    if ((this.t -= dt) > 0) return; this.t = 2; const d = this.d; if (!d) return; const C = this.cev(); if (C.length !== this.on_) { const o = this.on_; this.on_ = C.length; G.recalc(); UI.dirty = 1; if (C.length > o) { const y = C.find(q => !q.obg); if (y) UI.toast(_t('mlmvfk5', 'Obadaşın {0} burada', y.name), 'good'); } } for (const q of C) q.obg = 1;
    if (!C.length) return; if (!d.n || C.some(q => q.p.ob[1] !== d.n) && d.z > Date.now() - 6e4) { const q = C[0].p.ob; if (!d.n) { d.n = q[1]; d.c = q[2]; d.t = q[3]; G.look(); G.save(1); UI.banner(_t('je9dx43', '{0} obası', d.n), _t('6kzz28m', 'Obanla buluştun')); } }
    /* dedikodu: puan satırlarını aktar */
    if (G.now - this.gt > 18) { this.gt = G.now; this.puanla(0); const U = Object.entries(d.u).filter(([id, u]) => id !== this.ben && u[1] === haftaK()), L = [[this.ben, ...d.u[this.ben]]]; for (let i = 0; i < 3 && U.length; i++) { const [id, u] = U[this.gi++ % U.length]; if (!L.some(l => l[0] === id)) L.push([id, ...u]); } Net.ev('ob', this.iz(d.k), L); }
  },
  /** gelen satırlar */
  duy(o, z, L) {
    const d = this.d; if (!d || z !== this.iz(d.k) || !Array.isArray(L)) return; const h = haftaK(); L.slice(0, 5).forEach((l, i) => { if (!Array.isArray(l) || !/^[a-z0-9]{4,24}$/.test(l[0]) || l[0] === this.ben || l[2] !== h) return; if (!i) o.obi = l[0]; const u = d.u[l[0]], p = num(l[3], 0, 2e5, 0) | 0; if (!u && Object.keys(d.u).length >= 40) return; if (!u || u[1] !== h || p >= u[2]) d.u[l[0]] = [str(l[1], 16) || _t('rkru3nf', 'Yolcu'), h, p, num(l[4], 1, 99, 1) | 0, Math.min(Date.now(), num(l[5], 0, 1e14, 0))]; }); if (UI.cur === 'oba' && document.activeElement?.tagName !== 'INPUT') UI.redraw();
  },
  soyle(t) { t = str(t, 120).trim(); const d = this.d; if (!t || !d) return; this.yaz(G.S.name, t, 1); Net.ev('os', this.iz(d.k), t); if (!this.cev().length) UI.toast(_t('fz5bscu', 'Şu an dünyada başka obadaşın yok')); },
  yaz(n, t, ben) { this.L.push([n, t, ben]); if (this.L.length > 30) this.L.shift(); UI.chat('[' + (this.d?.n || _t('3qwa703', 'Oba')) + '] ' + n, t, 'oba'); Soh.oba(ben); if (UI.cur === 'oba' && document.activeElement?.tagName !== 'INPUT') UI.redraw(); },
  cagir(id) { const d = this.d, o = G.others.get(id); if (!d || !o) return; Net.ev('oc', id, d.k, d.n, d.c, d.t); UI.toast(_t('0nqa7v1', '{0} obana çağrıldı', o.name), 'good'); }
};
const TAMG = (c, t, k = '') => `<span class="tamga ${k}" style="--c:${ORENK[c] || ORENK[0]}"><i>${OTAM[t] || OTAM[0]}</i></span>`;

/* ---------- çağrı kutusu: oba daveti ve düello ---------- */
const Cagri = {
  L: [], ac(o) { if (this.L.some(q => q.k === o.k) || this.L.length > 3) return; this.L.push(o); if (this.L.length === 1) this.goster(); },
  goster() { const o = this.L[0], e = $('#cag'); clearTimeout(this.z); if (!o) { e.hidden = true; return; } e.hidden = false; $('b', e).textContent = o.ad; $('p', e).textContent = o.s; const [a, b] = $$('button', e); a.textContent = o.ev; b.textContent = o.ha || _t('4btxtfz', 'Şimdi değil'); a.onclick = () => this.bit(1); b.onclick = () => this.bit(0); Snd.fx('quest'); this.z = setTimeout(() => this.bit(o.sure ? 2 : 0), (o.t || 20) * 1000); },
  /** soru başka yerden yanıtlandı */
  kapat(k) { const i = this.L.findIndex(q => q.k === k); if (i < 0) return; this.L.splice(i, 1); if (!i) this.goster(); },
  bit(v) { clearTimeout(this.z); const o = this.L.shift(); if (o) { v === 2 ? o.sure() : v ? o.evet() : o.hayir?.(); } this.goster(); }
};

/* ---------- oyuna bağlantılar ---------- */
{
  const p = G.prog; G.prog = function (t, v) { Oba.olay(t); return p.call(this, t, v); };
  const e = Etk.odul; Etk.odul = function (...a) { Oba.olay('etkin'); return e.apply(this, a); };
  const g = Kule.gec; Kule.gec = function () { Oba.olay('kat'); return g.call(this); };
  const q = Guc.kaynak; Guc.kaynak = function (dn) { const L = q.call(this, dn), k = Oba.katki(); if (k) L.push([_t('8wxr85c', '{0} obası{1}', Oba.d.n || _t('3qwa703', 'Oba'), Oba.on_ ? ` ${_t('fumk8ou', '({0} obadaş yanında)', Oba.on_)}` : ''), k, 'oba']); return L; };
  const n = G.netEv; G.netEv = function (q, t, a) {
    const o = this.others.get(q.id); if (t === 'ob') { if (o) Oba.duy(o, a[0], a[1]); return; } if (t === 'os') { const d = Oba.d, s = str(a[1], 120); if (o && d && a[0] === Oba.iz(d.k) && s) { Oba.yaz(o.name, s); Snd.fx('ui'); } return; }
    if (t === 'oc') { if (!o || a[0] !== this.peerId() || Oba.d) return; const k = Oba.kod(a[1]); if (k.length !== 6) return; const ad = str(a[2], 14) || _t('3qwa703', 'Oba'), c = num(a[3], 0, 7, 0) | 0, tm = num(a[4], 0, 7, 0) | 0; Cagri.ac({ k: 'oba' + k, ad: _t('je9dx43', '{0} obası', ad), s: _t('e6tkywm', '{0} seni obasına çağırıyor', o.name), ev: _t('lnvhuog', 'Katıl'), evet: () => { if (!Oba.d) { Oba.gir(k, ad, c, tm); UI.banner(_t('je9dx43', '{0} obası', ad), _t('d1n1d6v', 'Artık bir ocağın var')); } } }); return; }
    return n.call(this, q, t, a);
  };
}

/** obanın resmi: sancak seçtiğin renkle dalgalanır, ateş haftalık hedefe göre büyür, her üye bir çadır kurar */
const obaSahne = (c, t, ad, at, n) => {
  const r = ORENK[c] || ORENK[0], cd = (x, y, k, o = 1) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><path d="M-34 0V-20C-30-36-12-46 0-48c12 2 30 12 34 28V0z" fill="#e9dcc0"/><path d="M-34-20C-30-36-12-46 0-48c12 2 30 12 34 28z" fill="#cbb48c"/><path d="M-34-20h68v5h-68z" fill="${r}"/><path d="M-8 0v-19a8 8 0 0 1 16 0V0z" fill="#5a1c24"/><path d="M-5-48h10v-5H-5z" fill="#8d6a44"/></g>`, Y = [[92, 142, 1.05], [508, 142, 1.05], [170, 126, .78], [430, 126, .78], [30, 126, .7], [570, 126, .7], [226, 118, .55], [374, 118, .55]];
  return `<div class="osah" style="--c:${r}"><svg viewBox="0 0 600 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="oat" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><path d="M0 120C90 84 170 104 250 88s180-22 350 22v60H0z" fill="#0c3a44"/><path d="M0 138c120-22 260-20 330-18s190 8 270 18v32H0z" fill="#0f2c30"/><ellipse cx="300" cy="150" rx="${(150 * at + 60).toFixed(0)}" ry="${(66 * at + 22).toFixed(0)}" fill="url(#oat)"/>${Y.map((q, i) => cd(...q, i < Math.max(1, n) ? 1 : .22)).reverse().join('')}<path d="M276 158l48-9M276 149l48 9" stroke="#6b4526" stroke-width="7" stroke-linecap="round"/><g class="alv" transform="translate(300 152) scale(${(.5 + at * .75).toFixed(2)})"><path d="M0 0c-24-2-26-28-10-44 2 10 8 10 8 2 0-12-2-20 6-32 2 18 22 30 18 54C20-6 12 0 0 0z" fill="#ff8a2a"/><path d="M0 0c-13-1-14-16-5-26 2 6 6 4 6-6 6 8 13 16 10 24C9-2 5 0 0 0z" fill="#ffe08a"/></g></svg><span class="sck">${TAMG(c, t, 'b')}</span><b>${esc(ad)}</b></div>`;
};
PAN.oba = {
  ad: _t('3qwa703', 'Oba'),
  body(U_) {
    const d = Oba.d, s = U_.st; if (!d) {
      const c = s.c ??= hashStr(G.S.kim) >>> 3 & 7, t = s.t ??= hashStr(G.S.kim) >>> 7 & 7;
      return `${obaSahne(c, t, s.n || _t('7ates2a', 'Obanın adı'), .45, 1)}<p>${_t('ibk0v1d', 'Oba, dostlarınla kurduğun ocaktır. Hepinizin yaptığı her iş haftalık ortak hedefe sayılır, ödülünü her üye ayrı alır.')}</p>
<h3>${_t('wohu084', 'Yeni oba kur')}</h3><form class="nform obk"><input maxlength="14" placeholder="${_t('7ates2a', 'Obanın adı')}" aria-label="${_t('7ates2a', 'Obanın adı')}" autocomplete="off" value="${esc(s.n || '')}"><button class="btn gold">${_t('zk607uf', 'Obayı kur')}</button></form>
<div class="tsec" role="group" aria-label="${_t('01k3tkp', 'Damga')}">${OTAM.map((x, i) => `<button type="button" data-a="obat" data-v="${i}" aria-pressed="${i === t}">${TAMG(c, i)}</button>`).join('')}</div><div class="rsec" role="group" aria-label="${_t('4gzgj29', 'Renk')}">${ORENK.map((x, i) => `<button type="button" data-a="obac" data-v="${i}" aria-pressed="${i === c}" style="--c:${x}" aria-label="${_t('keg2131', '{0}. renk', i + 1)}"></button>`).join('')}</div>
<h3>${_t('16dtvdp', 'Dostunun obasına katıl')}</h3><form class="nform obg"><input maxlength="8" placeholder="${_t('piu9xnz', '6 harflik oba kodu')}" aria-label="${_t('ayfqs2a', 'Oba kodu')}" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="btn">${_t('lnvhuog', 'Katıl')}</button></form>`;
    }
    const U3 = Oba.uye(), T = Oba.top(), H = Oba.hazir(), h = haftaK(), son = OHED[OHED.length - 1][0], C = Oba.cev(), k = v => (v * 100).toFixed(1) + '%', sv = i => { let a = i ? OHED[i - 1][0] : 0; return clamp((T - a) / (OHED[i][0] - a), 0, 1); };
    return `${obaSahne(d.c, d.t, d.n || _t('rmg9tn1', 'Oba {0}', d.k), .3 + .7 * clamp(T / son, 0, 1), U3.length)}<div class="obust"><span><small>${_t('2zzw5i9', '{0} üye · {1}', U3.length, C.length ? _t('rofxnfp', '{0} obadaşın burada', C.length) : _t('l6y7ese', 'şu an yalnız sen buradasın'))}</small></span><span class="unsay"><b>+${_yz(Oba.katki().xp)}</b><small>${_t('89rmw9s', 'deneyim')}</small></span></div>
${d.n ? '' : `<p class="note">${_t('wi5vaz2', 'Obanın adı ve damgası, aynı dünyada bir obadaşınla karşılaşınca gelir.')}</p>`}
<div class="row" style="margin:10px 0 4px"><span class="obkod">${_t('h2hq347', 'Oba kodu <b>{0}</b>', d.k)}</span><button class="btn" data-a="obapay">${_t('hgrwcfm', 'Dostlarına gönder')}</button></div>
<h3>${_t('b7xioke', 'Haftanın ateşi')} <small class="note">${_t('08mcbkz', '{0} puan', Sg.yaz(T))}</small></h3>
<div class="obh">${OHED.map(([n, ad, o], i) => { const hz = H.includes(i), al = d.al?.h === h && d.al[i]; return `<div class="${T >= n ? 'd' : ''}" style="--k:${sv(i)}"><b>${ad}</b><small>${_t('08mcbkz', '{0} puan', Sg.yaz(n))}</small><i class="bar"><u style="transform:scaleX(${sv(i).toFixed(3)})"></u></i><small>${_t('pddp6om', '{0} tamga{1}{2}, altın', o.tm, o.dz ? _t('onb30ne', ', {0} düş tozu', o.dz) : '', o.it ? _t('wmor711', ', eşya') : '')}</small><button class="btn ${hz ? 'gold' : 'sec'}" data-a="obaal" data-v="${i}" ${hz ? '' : 'disabled'}>${al ? _t('hu36w34', 'Alındı') : hz ? _t('amjvqq0', 'Payını al') : _t('2fn28ym', 'Bekliyor')}</button></div>`; }).join('')}</div>
<p class="note">${_t('gckv6k2', 'Hedef her pazartesi yenilenir. {0} puan.', Object.values(OPU).map(([p, a]) => a + ' ' + p).join(' · '))}</p>
<h3>${_t('9igx064', 'Üyeler')}</h3><div class="li uye">${U3.map((u, i) => `<div class="${u.ben ? 'me' : ''}"><span class="n">${i + 1}</span><span><b>${esc(u.ad)}</b><small>${_t('box0zzl', '{0}. seviye{1}', sev(u.lv), u.ben ? ` ${_t('7s7zocg', '· sen')}` : u.on ? ` ${_t('8xoiwh8', '· şu an burada')}` : '')}</small></span><span class="k">${Sg.yaz(u.p)}</span></div>`).join('')}</div>
<h3>${_t('j8xy7hd', 'Oba sohbeti')}</h3><div class="msg obm">${Oba.L.length ? Oba.L.map(([n, t, b]) => `<p class="${b ? 'ben' : ''}"><b>${esc(n)}</b> ${esc(t)}</p>`).join('') : `<p class="note">${_t('n51mpr3', 'Yazdıkların yalnız obadaşlarının ekranında görünür.')}</p>`}</div><form class="nform obs"><input maxlength="120" placeholder="${_t('rbuoybi', 'Obana seslen')}" aria-label="${_t('j8xy7hd', 'Oba sohbeti')}" autocomplete="off"><button class="btn">${_t('xt8g4h2', 'Söyle')}</button></form>
<p class="note">${_t('p2wdr2v', 'Gizli bilgi yazma: oyunun ortak kanalından geçer.')}</p>
<div class="row" style="margin-top:16px"><button class="btn sec" data-a="obacik">${s.em ? _t('yq0vngv', 'Eminim, ayrıl') : _t('g4kyv93', 'Obadan ayrıl')}</button></div>`;
  },
  after(U_, b) {
    const f = (s, g) => { const e = $(s, b); if (e) e.onsubmit = v => { v.preventDefault(); g($('input', e)); }; }; const i = $('.obk input', b); if (i) i.oninput = () => { U_.st.n = i.value; const e = $('.osah b', b); if (e) e.textContent = i.value.trim() || _t('7ates2a', 'Obanın adı'); };
    f('.obk', e => { const n = str(e.value, 14).trim(); if (n.length < 2) { UI.toast(_t('n1bghl5', 'Obana bir ad ver')); e.focus(); return; } Oba.kur(n, U_.st.c, U_.st.t); UI.redraw(); }); f('.obg', e => { const k = Oba.kod(e.value); if (k.length !== 6) { UI.toast(_t('039m94b', 'Oba kodu 6 harf olmalı')); return; } Oba.gir(k, '', hashStr(k) >>> 2 & 7, hashStr(k) >>> 5 & 7); UI.toast(_t('lw0jvez', 'Obaya katıldın'), 'good'); UI.redraw(); }); f('.obs', e => { const t = e.value; e.value = ''; e.blur(); Oba.soyle(t); });
    const m = $('.obm', b); if (m) m.scrollTop = 1e6;
  }
};
Object.assign(ACT, {
  obat(v, U_) { U_.st.t = +v; UI.redraw(); }, obac(v, U_) { U_.st.c = +v; UI.redraw(); }, obaal(v) { Oba.al(+v); UI.redraw(); }, obacagir(v) { Oba.cagir(v); },
  obacik(v, U_) { if (!U_.st.em) { U_.st.em = 1; UI.redraw(); return; } Oba.cik(); U_.st = {}; UI.redraw(); },
  async obapay() { const d = Oba.d; if (!d) return; const y = _t('znc2kws', 'Ulukayın’da {0} katıl. Oba kodu: {1}', d.n ? _t('9ziuokw', '{0} obasına', d.n) : _t('b99k5g3', 'obama'), d.k); if (window.Kabuk?.yaziGonder) { window.Kabuk.yaziGonder(y); return; } if (navigator.share) { try { await navigator.share({ text: y }); return; } catch (e) { if (e?.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(y); UI.toast(_t('gssjslw', 'Çağrı kopyalandı, dostuna yapıştır'), 'good'); } catch (e) { UI.toast(_t('f17fk0u', 'Oba kodu: {0}', d.k)); } }
});
UNV.push(
  { k: 'oba1', g: 'etkin', r: 1, ad: _t('f0a8iua', 'Ocak Kuran'), s: _t('hajdeu8', 'Bir obaya katıl ya da oba kur'), n: 1, h: S => S.oba?.k ? 1 : 0, o: { xp: 3, hp: 1 } },
  { k: 'oba2', g: 'etkin', r: 3, ad: _t('2j2s4eu', 'Obasının Gururu'), s: _t('hudloys', 'Bir haftada obana 2.000 puan kazandır'), n: 2000, h: S => { const u = S.oba?.u?.[S.kim]; return u ? u[2] : 0; }, o: { atk: 3, hp: 4, xp: 5 } }
);
