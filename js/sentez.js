'use strict';
/* ==================== SENTEZ ==================== */
/* Asıl eşya aynı kalır, seviyesi bir üst kademeye geçer. İçine aynı tipten iki eşya katılır. */
const Sentez = {
  AD: 5,
  /** bir sonraki kademenin iç seviyesi */
  ust: lv => Math.min(LVEN, (Math.floor(lv / 5) + 1) * 5),
  /** en çok kendi seviyenin bir kademe üstüne çıkar */
  sinir: () => Math.min(LVEN, (Math.floor(G.S.lvl / 5) + 1) * 5),
  /** katılacak eşyanın nadirliği: kızıl ve ulu eşyaya göksel yeter */
  nad: it => Math.min(4, it.ul ? 4 : it.ra),
  neden(it) { return it.lv >= LVEN ? 'Bu eşya en üst seviyede' : this.ust(it.lv) > this.sinir() ? 'Önce kendi seviyeni yükselt' : ''; },
  /** asıl eşyaya katılabilecekler, zayıftan güçlüye */
  uygun(it) { const S = G.S, n = this.nad(it); return S.items.filter(i => i !== it && i.s === it.s && !i.ul && !i.tk && (i.ra === n || it.ra > 4 && i.ra > 3 || it.ul && i.ra > 3) && i.lv >= it.lv - 12).sort((a, b) => itemPow(a) - itemPow(b)); },
  bedel(it) { return { au: Math.round((50 + this.ust(it.lv) * 16) * [1.5, 3, 9, 27, 75, 155][clamp(it.ra, 0, 5)]), dz: [0, 0, 3, 9, 20, 40][clamp(it.ra, 0, 5)] }; },
  sonuc: it => Object.assign({}, it, { lv: Sentez.ust(it.lv) }),
  /** şu an yapılabilecekler; üstündekiler önce */
  hazir() { const S = G.S; return [...Object.values(S.eq).filter(Boolean), ...S.items.filter(i => i.ra > 1)].filter(i => !this.neden(i) && this.uygun(i).length > 1); },
  yap(it, K) {
    const S = G.S, b = this.bedel(it), U = this.uygun(it); if (this.neden(it) || K.length !== 2 || K[0] === K[1] || K.some(i => !U.includes(i)) || !Birles.yeter(b)) return null;
    S.au -= b.au; S.dust -= b.dz; S.items = S.items.filter(i => !K.includes(i)); it.lv = this.ust(it.lv); S.stat.sen = (S.stat.sen || 0) + 1; G.recalc(); G.prog('birles', it.ra); G.save(1); UI.dirty = 1; Snd.fx(it.ra > 2 ? 'win' : 'rare'); return it;
  }
};
{
  const P = PAN.birles, eski = { body: P.body, stage: P.stage }, ILK = ['silah', 'zirh', 'baslik', 'cizme', 'tilsim'];
  /** seçili asıl eşya ve katılanlar */
  const asil = U_ => { const it = Esya.bul(U_.st.sa); return it || null; }, kat = (U_, it) => { const U = it ? Sentez.uygun(it) : []; return (U_.st.sk || []).map(id => U.find(i => i.id === id)).filter(Boolean).slice(0, 2); };
  const doldur = U_ => { const it = asil(U_); U_.st.sk = it ? Sentez.uygun(it).slice(0, 2).map(i => i.id) : []; };
  const seni = U_ => U_.tab === 'sentez';
  const cl = (i, x = '') => `style="--rc:${RAR[i.ra].c}" aria-label="${esc(i.n)}, ${sev(i.lv)}. seviye${x}"`;
  P.tabs = [['bir', 'Nadirlik yükselt'], ['sentez', 'Seviye yükselt']];
  P.body = function (U_) {
    if (!seni(U_)) return eski.body.call(this, U_); const S = G.S, st = U_.st; if (st.sa === undefined) { const h = Sentez.hazir()[0]; st.sa = h ? h.id : S.eq.silah?.id || 0; doldur(U_); }
    const it = asil(U_), K = kat(U_, it), n = it && Sentez.neden(it), U = it ? Sentez.uygun(it) : [], R = it && !n ? Sentez.sonuc(it) : null, b = R && Sentez.bedel(it), ok = R && K.length === 2 && Birles.yeter(b), on = it && S.eq[it.s] === it, e = it && S.eq[it.s];
    const f = R ? (() => { if (on) { const g = G.power(), l = it.lv; it.lv = R.lv; const y = Sg.dene(it); it.lv = l; return y - g; } return !e || itemPow(R) > itemPow(e) ? Sg.dene(R) - G.power() : 0; })() : 0;
    const yuv = i => i ? `<button class="by dolu" data-a="snkat" data-v="${i.id}" ${cl(i, ', çıkar')}>${Esya.im(i)}</button>` : '<span class="by"><i>+</i></span>';
    const A = [...ILK.map(s => S.eq[s]).filter(Boolean), ...S.items.filter(i => i.ra > 1 || i === it).sort((x, y) => itemPow(y) - itemPow(x))];
    return `<p>Eşyan aynı kalır, <b>seviyesi bir üst kademeye</b> geçer. İçine aynı tipten <b>iki eşya</b> katılır. Adı, nadirliği, artısı ve taşları bozulmaz.</p>
<div class="bky ${R && K.length === 2 ? 'tam' : ''}"><span class="by dolu asl">${it ? Esya.im(it) + `<u>${sev(it.lv)}</u>` : '<i>?</i>'}</span><span class="snp" aria-hidden="true">+</span>${yuv(K[0])}${yuv(K[1])}<span class="bok" aria-hidden="true"></span><span class="by son ${R ? 'dolu' : ''}" style="--rc:${R ? RAR[R.ra].c : '#8a7a68'}">${R ? Esya.im(R) + `<u>${sev(R.lv)}</u>` : '<i>?</i>'}</span></div>
<div class="bkn">${it ? `<b style="color:${RAR[it.ra].c}">${Esya.ad(it)}</b><small>${n ? n : `${sev(it.lv)} → <i class="up">${sev(R.lv)}. seviye</i> · güç ${fmt(wear(itemPow(it)))} → <i class="up">${fmt(wear(itemPow(R)))}</i>${f > 1 ? ` · <i class="up">+${Sg.kisa(f)} SG</i>` : ''}`}</small>${n || U.length > 1 ? '' : `<small class="dn">Çantanda ${RAR[Sentez.nad(it)].ad.toLocaleLowerCase('tr')} ${SLOT[it.s].toLocaleLowerCase('tr')} ${U.length} tane, 2 gerek.</small>`}` : '<b>Aşağıdan bir eşya seç</b>'}</div>
<div class="row bkd"><button class="btn gold" data-a="snyap" ${ok ? '' : 'disabled'}>Sentezle</button>${U.length > 1 && K.length < 2 ? '<button class="btn sec" data-a="sndol">Otomatik seç</button>' : ''}</div>
${b ? `<p class="cost ${Birles.yeter(b) ? '' : 'dn'}">${fmt(b.au)} altın${b.dz ? ' ve ' + b.dz + ' düş tozu' : ''}${Birles.yeter(b) ? '' : `. Yetmiyor: sende ${fmt(S.au)} altın${b.dz ? ', ' + S.dust + ' toz' : ''} var`}</p>` : ''}
${it && U.length ? `<h3>Katılacak eşyalar <small class="note">${K.length} / 2 seçili</small></h3><div class="grid">${U.map(i => { const q = K.includes(i); return `<button class="it r${i.ra} ${q ? 'sel' : ''}" data-a="snkat" data-v="${i.id}" aria-pressed="${q}" ${cl(i)}><img alt="" src="${Icon.item(i, S.cls)}">${i.up ? `<b>+${i.up}</b>` : ''}<small class="isg">${sev(i.lv)}</small></button>`; }).join('')}</div>` : ''}
<h3>Yükseltilecek eşya</h3><div class="grid">${A.map(i => { const h = !Sentez.neden(i) && Sentez.uygun(i).length > 1; return `<button class="it r${i.ra} ${i === it ? 'sel' : ''}" data-a="snsec" data-v="${i.id}" aria-pressed="${i === it}" ${cl(i)}><img alt="" src="${Icon.item(i, S.cls)}">${S.eq[i.s] === i ? '<em>Üstünde</em>' : ''}${i.up ? `<b>+${i.up}</b>` : ''}<small class="isg ${h ? 'up' : ''}">${h ? 'Hazır' : sev(i.lv)}</small></button>`; }).join('')}</div>
<p class="note">Bir eşya en çok ${sev(Sentez.sinir())}. seviyeye çıkar. Sen seviye atladıkça sınır da yükselir.</p>`;
  };
  P.stage = function (U_) {
    if (!seni(U_)) return eski.stage.call(this, U_); const S = G.S, it = asil(U_) || S.eq.silah; if (!it) return heroStage(); const C = RAR[it.ra].c;
    if (it.s === 'silah') return [Stage.weapon(it.g ? cleanW(it.g, S.cls) : wGenome(S.cls, it.ra, it.up)), { h: 2.1, w: 1.5, c: C, yaw: 1.2 }, it.n, sev(it.lv) + '. seviye'];
    const p = Object.assign({}, G.pl.p, { l: Object.assign({}, G.pl.p.l, { tier: it.ra, cos: undefined, helm: 1 }), wn: null, au: null }); delete p.l.cos; return [Stage.hero(p), { h: 2.3, w: 1.6, c: C, yaw: .3 }, it.n, sev(it.lv) + '. seviye'];
  };
  Object.assign(ACT, {
    snsec(v, U_) { U_.st.sa = +v; doldur(U_); Snd.fx('ui'); UI.redraw(1); $('.pb').scrollTop = 0; },
    snkat(v, U_) { const it = asil(U_); if (!it) return; let L = kat(U_, it).map(i => i.id); L = L.includes(+v) ? L.filter(i => i !== +v) : [...L.slice(-1), +v]; U_.st.sk = L; Snd.fx('ui'); UI.redraw(); },
    sndol(v, U_) { doldur(U_); UI.redraw(); },
    snyap(v, U_) { const it = asil(U_), K = kat(U_, it); if (!it || K.length !== 2) return; const o = G.power(), r = Sentez.yap(it, K); if (!r) { UI.toast('Altının ya da tozun yetmiyor'); return; } const f = G.power() - o; UI.toast(it.n + ' ' + sev(it.lv) + '. seviyeye geçti' + (f > 1 ? ', +' + Sg.kisa(f) + ' SG' : ''), 'good'); doldur(U_); UI.redraw(1); $('.pb').scrollTop = 0; Stage.fl = 1.4; Stage.shk = .4; }
  });
  const s = SYF.find(q => q.k === 'birles'); s.ad = 'Birleştir'; s.s = [['birles', 'bir', 'Nadirlik yükselt', 'birles'], ['birles', 'sentez', 'Seviye yükselt', 'up']]; s.c = () => 'Nadirlik ve seviye yükselt'; SIC.birles = { bir: 'birles', sentez: 'up' };
}
