'use strict';
/* ==================== ON İKİ HAYVAN: yıldız takvimi ==================== */
/* Her hayvan ayrı bir özellik verir, yıldız tozuyla onar basamak yükselir. On ikisi birden aynı basamağa çıkınca göğün tamamı katkı verir. */
const YHV = [
  ['kurt', _t('b5kjf3b', 'Kurt'), 'atk', .4, 'kurt'], ['boga', _t('ska7qfk', 'Boğa'), 'hp', .45, 'boga'], ['pars', _t('sxrq98j', 'Pars'), 'crit', .12, 'karparsi'], ['ayi', _t('mk29mue', 'Ayı'), 'def', .55, 'ayi'],
  ['ejder', _t('wgh6hbr', 'Ejder'), 'kh', .8, 'evren'], ['yilan', _t('5zfginc', 'Yılan'), 'em', .1, 'engerek'], ['at', _t('3ctk8s6', 'At'), 'bn', .6, 'karayel'], ['geyik', _t('1owkg4q', 'Geyik'), 'ch', 3, 'goksigin'],
  ['kartal', _t('ilq16ye', 'Kartal'), 'spd', .25, 'konrul'], ['domuz', _t('93zlczm', 'Domuz'), 'au', .6, 'domuz'], ['mamut', _t('40j2ryf', 'Mamut'), 'ik', 1.5, 'mamut'], ['boynuz', _t('n3o7to7', 'Altın Sığın'), 'xp', .6, 'altinsigin']
], YHN = 10, YHT = { atk: .5, hp: .5, def: .5 };
const yhB = n => 3 + n * 3;
const OnIki = {
  get d() { const S = G.S; let d = S.yhv; if (!d || typeof d !== 'object') d = S.yhv = { t: 0, l: {} }; d.t = Math.max(0, d.t | 0); d.l ||= {}; return d; },
  lv(k) { return clamp(this.d.l[k] | 0, 0, YHN); }, en() { return Math.min(...YHV.map(q => this.lv(q[0]))); }, top() { return YHV.reduce((a, q) => a + this.lv(q[0]), 0); },
  katki() { const o = {}, e = this.en(); let v = 0; for (const [k, , t, n] of YHV) { const l = this.lv(k); if (l) { o[t] = (o[t] || 0) + l * n; v = 1; } } if (e) for (const k in YHT) o[k] = (o[k] || 0) + e * YHT[k]; return v ? o : null; },
  ver(n, s) { if (n <= 0) return; this.d.t += n; UI.dirty = 1; if (!s) UI.toast(_t('jqf7vwh', '+{0} yıldız tozu', n), 'dust'); },
  yeter(k) { const l = this.lv(k); return l < YHN && this.d.t >= yhB(l); },
  isik() { return YHV.some(q => this.yeter(q[0])); },
  yuk(k) { if (!this.yeter(k)) return 0; const e = this.en(), l = this.lv(k); this.d.t -= yhB(l); this.d.l[k] = l + 1; G.recalc(); if (this.en() > e) { UI.banner(_t('tdfczp3', 'Gök tamamlandı'), _t('2oxg937', 'On iki hayvan {0}. basamakta', this.en()), 'boss'); Snd.fx('win', .7); } G.save(1); return 1; },
  sec(U_) { return YHV.find(q => q[0] === U_.st.h) || YHV.find(q => this.yeter(q[0])) || YHV[0]; }
};
PAN.yildiz = {
  ad: _t('8qzcvyx', 'On İki Hayvan'), st: 1, cip: () => [`<i class="smr yzt" aria-hidden="true"></i>${fmt(OnIki.d.t)}`],
  body(U_) {
    const x = OnIki.sec(U_), l = OnIki.lv(x[0]), son = l >= YHN, b = yhB(l), v = OnIki.yeter(x[0]), e = OnIki.en(), o = n => ozYaz(x[2], +(n * x[3]).toFixed(2));
    return `<div class="det yhk"><h4>${x[1]} <small class="note">${_t('1p36f1x', '{0} / {1}. basamak', l, YHN)}</small></h4><div class="gec"><span>${OZN[x[2]]}</span><b>${o(l)}</b>${son ? '' : `<i>→</i><b class="up">${o(l + 1)}</b>`}</div><span class="pip on">${Array.from({ length: YHN }, (_, i) => `<i class="${i < l ? 'v' : ''}"></i>`).join('')}</span></div><div class="yhs">${YHV.map(q => `<button data-a="yhsec" data-v="${q[0]}" aria-pressed="${q === x}" class="${OnIki.lv(q[0]) ? '' : 'sn'}"><img alt="" src="${rsm('m_' + q[4])}"><b>${q[1]}</b><small>${OnIki.lv(q[0])}</small>${OnIki.yeter(q[0]) ? '<em class="nk"></em>' : ''}</button>`).join('')}</div><p class="note">${_t('pgaeq5q', 'On iki hayvanın hepsi {0}. basamağa çıkınca saldırı, can ve savunman ayrıca %{1} artar. {2} / 12 hazır.', Math.min(YHN, e + 1), ond(YHT.atk * Math.min(YHN, e + 1)), YHV.filter(q => OnIki.lv(q[0]) > e).length)}</p><h3>${_t('wz9296p', 'Yıldız tozu nereden gelir?')}</h3><p>${_t('qmrw1rb', 'Yoldaş seferi, Yedi Mühür, bosslar ve günün 90 puan sandığı.')}</p><div class="alb"><span>${son ? _t('bq0fauw', 'En üst basamakta') : _t('umibsfm', '{0} / {1} yıldız tozu', fmt(OnIki.d.t), b)}</span><button class="btn gold" data-a="yhyuk" data-v="${x[0]}" ${v ? '' : 'disabled'}>${son ? _t('7tomfcj', 'Tamam') : _t('kxlxls3', 'Yükselt')}</button></div>`;
  },
  stage(U_) { const x = OnIki.sec(U_), b = new Beast(x[4], 1); return [{ root: b.root, h: b.h * 1.02, b, update: dt => b.update(dt, { mv: 0 }), dispose: () => b.dispose() }, { h: b.h * 1.2, w: Math.max(1.4, b.h * 1.35), c: '#8fb8ff', yaw: .6, im: rsm('m_' + x[4]) }, x[1], x[1]]; }
};
Object.assign(ACT, { yhsec(v, U_) { if (U_.st.h === v) return; U_.st.h = v; Snd.fx('ui'); UI.redraw(1); }, yhyuk(v, U_) { U_.st.h = v; const o = G.power(); if (OnIki.yuk(v)) { Snd.fx('rare', .7); UI.toast(_t('u5jjl7v', '{0} yükseldi · SG +{1}', YHV.find(q => q[0] === v)[1], Sg.kisa(Math.max(0, G.power() - o))), 'good'); } UI.redraw(); if (Stage.o) { Stage.fl = .6; Stage.o.b?.play?.('a1', 1.4); } } });

/* ==================== BOSS YÜREĞİ: boss yendikçe büyüyen eşya ==================== */
const YRKN = 60, YRKO = { atk: .25, hp: .3, kh: .4 }, YRKA = [_t('f4fmzst', 'Uyuyan Yürek'), _t('8cz9izk', 'Atan Yürek'), _t('crlvyp0', 'Kor Yürek'), _t('013hsh0', 'Gök Yürek'), _t('pzf1juv', 'Ejder Yüreği'), _t('2gsp616', 'Ulu Yürek')], yrkB = l => 4 + Math.floor(l * 1.5);
const Yurek = {
  get d() { const S = G.S; let d = S.yrk; if (!d || typeof d !== 'object') d = S.yrk = { o: 0, l: 0, b: 0 }; d.o = Math.max(0, d.o | 0); d.l = clamp(d.l | 0, 0, YRKN); return d; },
  kat: l => Math.min(5, Math.floor(l / 12)),
  o(l) { const r = {}; for (const k in YRKO) r[k] = +(l * YRKO[k]).toFixed(2); const t = this.kat(l); if (t) { r.crit = +(t * .3).toFixed(1); r.bk = +(t * .4).toFixed(1); } return r; },
  katki() { return this.d.l ? this.o(this.d.l) : null; },
  yeter() { const d = this.d; return d.l < YRKN && d.o >= yrkB(d.l); },
  /** boss yenilince; n: öz */
  ver(n, s) { const d = this.d; d.o += n; d.b = (d.b | 0) + 1; UI.dirty = 1; if (!s) UI.toast(_t('ba4r9a3', '+{0} boss özü', n), 'dust'); },
  besle(hep) { const d = this.d, k = this.kat(d.l); let n = 0; while (this.yeter() && (hep || !n)) { d.o -= yrkB(d.l); d.l++; n++; } if (!n) return 0; G.recalc(); if (this.kat(d.l) > k) { UI.banner(YRKA[this.kat(d.l)], _t('zkd612b', 'Yüreğin yeni bir biçim aldı'), 'boss'); Snd.fx('win', .7); } G.save(1); return n; }
};
PAN.yurek = {
  ad: _t('b2u1kp6', 'Boss Yüreği'), st: 1, cip: () => [_t('65rhzj5', '{0} öz', fmt(Yurek.d.o))],
  body() {
    const d = Yurek.d, son = d.l >= YRKN, a = Yurek.o(d.l), b = Yurek.o(Math.min(YRKN, d.l + 1)), t = Yurek.kat(d.l), g = yrkB(d.l), v = Yurek.yeter();
    return `<div class="det"><h4>${YRKA[t]} <small class="note">${d.l} / ${YRKN}</small></h4><div class="gecl">${Object.keys(b).map(k => `<div class="gec"><span>${OZN[k]}</span><b>${ozYaz(k, a[k] || 0)}</b>${son ? '' : `<i>→</i><b class="${b[k] > (a[k] || 0) ? 'up' : ''}">${ozYaz(k, b[k])}</b>`}</div>`).join('')}</div></div><h3>${_t('2ubne1a', 'Altı biçimi')}</h3><div class="yrb">${YRKA.map((q, i) => `<div class="${i <= t ? 'on' : ''}" style="--c:${RAR[i].c}"><img alt="" src="${resY('es_tilsim_' + i)}"><b>${q}</b><small>${i ? _t('wh2v5l5', '{0}. basamak', i * 12) : _t('tdh3pbl', 'Başlangıç')}</small></div>`).join('')}</div><h3>${_t('bsctu6i', 'Öz nereden gelir?')}</h3><p>${_t('7uxdqwc', 'Yendiğin her boss öz bırakır: saat bossu 6, Kızıl Ada ve Ata Sınavı 2, Yedi Mühür’ün bossu 20. Özün hiç kaybolmaz.')}</p><div class="alb"><span>${son ? _t('bq0fauw', 'En üst basamakta') : _t('0758sn0', '{0} / {1} boss özü', fmt(d.o), g)}</span><button class="btn sec" data-a="yrkbes" data-v="1" ${v ? '' : 'disabled'}>${_t('03n9gpg', 'Yettiğince')}</button><button class="btn gold" data-a="yrkbes" ${v ? '' : 'disabled'}>${_t('norkenm', 'Besle')}</button></div>`;
  },
  resim() { const d = Yurek.d, t = Yurek.kat(d.l); return `<div class="yrr" style="--c:${RAR[t].c}"><img alt="${YRKA[t]}" src="${resY('es_tilsim_' + t)}"></div><div class="cap"><b>${YRKA[t]}</b><div class="alt"><small>${_t('0623965', '{0} boss yendin', d.b | 0)}</small></div></div>`; },
  stage() { return heroStage(); }
};
Object.assign(ACT, { yrkbes(v) { const o = G.power(), n = Yurek.besle(+v); if (n) { Snd.fx('anvil'); UI.toast(_t('0x8vssu', 'Yürek {0} basamak büyüdü · SG +{1}', n, Sg.kisa(Math.max(0, G.power() - o))), 'good'); } UI.redraw(1); } });

/* ---------- katkılar ve kaynaklar ---------- */
{
  const k = Guc.kaynak; Guc.kaynak = function (dn) { const L = k.call(this, dn), a = OnIki.katki(), b = Yurek.katki(); if (a) L.push([_t('lu8nqug', 'On İki Hayvan ({0} basamak)', OnIki.top()), a, 'yildiz']); if (b) L.push([_t('ttsipr7', '{0} ({1}. basamak)', YRKA[Yurek.kat(Yurek.d.l)], Yurek.d.l), b, 'yurek']); return L; };
  const bd = G.bossDown; G.bossDown = function (b) { const r = bd.call(this, b); if (b.mineF > 0 && (b.solo || b.mineF >= SBPAY)) { Yurek.ver(b.tam && !b.solo ? 6 : 2); if (b.tam && !b.solo) OnIki.ver(3); G.save(1); } return r; };
  const ts = Tek.sonuc; Tek.sonuc = function (v, ne) { const r = ts.call(this, v, ne); if (v && !Muhur.sv) { Yurek.ver(2); G.save(1); } return r; };
  const ga = Gan.ada; Gan.ada = function (...a) { const r = ga.apply(this, a); Yurek.ver(2, 1); return r; };
  const tp = Bugun.topla; Bugun.topla = function () { const v = this.bek().some(q => q[0] === 90), n = tp.call(this); if (v) OnIki.ver(4); return n; };
}
