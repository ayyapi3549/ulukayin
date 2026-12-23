'use strict';
/* ==================== YOLDAŞ YETENEĞİ: ne zaman kullanacağını sen seçersin ==================== */
/* Her özün bir büyük yeteneği var ve her biri başka bir derdi çözer: canın eriyorsa iyileştiren,
   tek darbede düşüyorsan koruyan, boss bitmiyorsa hasarı büyüten yoldaşı alırsın.
   20. seviyede ikinci yer açılır; iki yetenek aynı düğmeden sırayla çıkar. Otoda kendileri kullanırlar. */
const YVT = {
  su: { ad: 'Şifa Pınarı', ic: 'kalp', n: 'Uzun savaşta canın azar azar eriyorsa', y: g => `6 saniyede canının ${yuz(Math.round(30 * g))} kadarını yeniler`, cd: 42 },
  buz: { ad: 'Buz Kabuğu', ic: 'shield', n: 'Tek bir büyük darbe seni düşürüyorsa', y: g => `${(2 * g).toFixed(1).replace('.', ',')} saniye hiçbir şey canını yakmaz`, cd: 50 },
  toprak: { ad: 'Dikenli Kaya', ic: 'shield', n: 'Üst üste vuruş yiyorsan', y: g => `6 saniye kalkan açar, sana vuran ${yuz(Math.round(60 * g))} güçte karşılık görür`, cd: 45 },
  simsek: { ad: 'Gök Çakması', ic: 'bolt', n: 'Kalabalık çevreni sardığında', y: g => `Çevrendekileri ${(2.2 * g).toFixed(1).replace('.', ',')} saniye sersemletir, bossun dengesini sarsar`, cd: 40 },
  isik: { ad: 'Tan Damgası', ic: 'aura', n: 'Asıl becerilerin hazırken, vuruştan hemen önce', y: g => `Hedefin 8 saniye ${yuz(Math.round(26 * g))} fazla hasar alır`, cd: 45 },
  ates: { ad: 'Kor Nefes', ic: 'bolt', n: 'Birkaç güçlü beceriyi art arda atacaksan', y: g => `8 saniye bütün vuruşların ${yuz(Math.round(18 * g))} güçlenir`, cd: 45 },
  golge: { ad: 'Gölge Borcu', ic: 'ghost', n: 'Hedefe hiç durmadan vurabiliyorsan', y: g => `6 saniyede vurduğun hasarın ${yuz(Math.round(28 * g))} kadarı sonunda bir kez daha patlar`, cd: 45 },
  yel: { ad: 'Burgaç', ic: 'spin', n: 'Zamanlamayla uğraşmak istemiyorsan', y: g => `Yaratıkları bir araya çeker, ${yuz(Math.round(320 * g))} güçte vurur`, cd: 38 }
};
/** hazır ikililer: neye gideceksen */
const YIKI = [['Av ve görev', 'su', 'yel', 'Canın dolar, dalgalar çabuk temizlenir.'], ['Boss', 'isik', 'golge', 'Damgayı vur, borcu aç, bütün gücünle yüklen.'], ['Er Meydanı', 'simsek', 'buz', 'Önce sersemlet, karşılık gelince kabuğu aç.']], YV2 = 20;

const Yav = {
  cd: { a: 0, b: 0 }, b: {}, t: 0,
  bir() { const S = G.S; return S.pets[S.pet]; },
  iki() { const S = G.S; return Takvim.acik('iki', S.lvl >= YV2) ? S.pets.find(p => p.y2 && p !== S.pets[S.pet]) : null; },
  g: (p, y) => (1 + p.ra * .06 + p.lv * .005) * (y ? .7 : 1),
  /** sıradaki hazır yetenek */
  sira() { const a = this.bir(), b = this.iki(); return a && this.cd.a <= 0 ? ['a', a] : b && this.cd.b <= 0 ? ['b', b] : a ? (b && this.cd.b < this.cd.a ? ['b', b] : ['a', a]) : b ? ['b', b] : null; },
  kullan(oto) {
    const s = this.sira(), p = G.pl; if (!s || !p?.alive || p.fly) return 0; const [y, q] = s; if (this.cd[y] > 0) { if (!oto) UI.toast(YVT[q.el].ad + ' ' + Math.ceil(this.cd[y]) + ' saniye sonra hazır'); return 0; } return this.yap(q, y, oto);
  },
  yap(q, y, oto) {
    const p = G.pl, g = this.g(q, y === 'b'), T = YVT[q.el], c = EL[q.el].c, n = G.now, t = p.target?.alive ? p.target : null, B = this.b; if ((q.el === 'isik' || q.el === 'golge') && !t) { if (!oto) UI.toast('Önce bir hedef seç'); return 0; }
    this.cd[y] = T.cd; const k = 1 + q.ra * .08;
    if (q.el === 'su') B.su = [n + 6, .30 * g / 6]; else if (q.el === 'buz') { B.buz = n + 2 * g; Fx.ring(p.pos, 3, c, .7); } else if (q.el === 'toprak') { B.dik = [n + 6, .6 * g]; p.shT = Math.max(p.shT || 0, 6); p.shield(1); } else if (q.el === 'ates') B.ates = [n + 8, .18 * g];
    else if (q.el === 'isik') B.isik = [n + 8, .26 * g, t]; else if (q.el === 'golge') B.golge = [n + 6, .28 * g, t, 0];
    else if (q.el === 'simsek') { for (const f of G.foes()) if (f.alive && dist2(p.pos.x, p.pos.z, f.pos.x, f.pos.z) < 9 + f.r) { Fx.bolt(V3(f.pos.x, f.pos.y + 9, f.pos.z), V3(f.pos.x, f.pos.y + .4, f.pos.z), c, .1); G.dmgTo(f, .8 * k, { pet: 1, nocrit: 1 }); if (f.alive) { if (f instanceof Boss) G.sars(f, .3); else { f.stag = Math.max(f.stag || 0, 2.2 * g); f.b?.play?.('hit', .5); } } } Fx.shake = Math.max(Fx.shake, .5); Snd.fx('boom', .5); }
    else if (q.el === 'yel') { const X = t ? t.pos : p.pos, x = X.x, z = X.z; for (const f of G.foes()) if (f.alive && !(f instanceof Boss) && !f.el && dist2(x, z, f.pos.x, f.pos.z) < 11) { const d = dist2(x, z, f.pos.x, f.pos.z), w = d > 2.2 ? (d - 2.2) / d : 0; f.pos.x += (x - f.pos.x) * w; f.pos.z += (z - f.pos.z) * w; } Fx.ring(V3(x, X.y, z), 9, c, .8, -.9); setTimeout(() => { if (G.started) G.aoe(x, z, 5.5, 3.2 * g, { pet: 1 }); Fx.burst(V3(x, X.y + 1, z), 40, c, { v: 9 }); }, 320); }
    const P = G.pl.pet; P?.b.play('a1', .8); Fx.float(V3(p.pos.x, p.pos.y + 2.7, p.pos.z), T.ad, c, 1.05, { d: 1.6 }); Fx.pillar(p.pos, 1.6, 9, c, .9); Fx.burst(p.pos, 26, c, { v: 4, g: -2, y: .6 }); Snd.fx(q.el === 'su' || q.el === 'isik' ? 'heal' : 'cast', .9); if (!oto) (G.S.yvn = (G.S.yvn || 0) + 1); this.boya(); return 1;
  },
  /** otoda akıllıca: şifa can azalınca, kabuk darbe öncesi, güç artıranlar güçlü hedefte */
  oto() {
    const p = G.pl, s = this.sira(); if (!s || this.cd[s[0]] > 0 || p.ride) return; const f = p.hp / p.max, t = p.target?.alive ? p.target : null, e = s[1].el, guc = t && (t instanceof Boss || t.el || t.hp > 6 * (p.atk || 1)), kal = () => G.foes().filter(q => q.alive && dist2(p.pos.x, p.pos.z, q.pos.x, q.pos.z) < 9).length;
    if (e === 'su' ? f < .62 : e === 'buz' ? f < .36 : e === 'toprak' ? f < .7 && G.combat > 3 : e === 'simsek' ? kal() > 2 || t instanceof Boss : e === 'yel' ? t && kal() > 1 : guc) this.kullan(1);
  },
  adim(dt) {
    const p = G.pl; if (!p) return; const o = this.cd, B = this.b, n = G.now; for (const k in o) if (o[k] > 0) o[k] -= dt;
    if (B.su) { if (n > B.su[0] || !p.alive) B.su = null; else { p.hp = Math.min(p.max, p.hp + p.max * B.su[1] * dt); if (rnd() < dt * 9) Fx.p(p.pos.x + (rnd() - .5) * 1.2, p.pos.y + rnd() * 1.6, p.pos.z + (rnd() - .5) * 1.2, 0, 1.2, 0, .8, .22, _cA.set('#7ad8ff'), {}); } }
    if (B.golge && n > B.golge[0]) { const [, g, t, top] = B.golge; B.golge = null; if (t?.alive && top > 0) { Fx.burst(V3(t.pos.x, t.pos.y + 1, t.pos.z), 46, '#a86af0', { v: 9 }); Fx.ring(t.pos, 5, '#a86af0', .6); Snd.fx('boom', .7); G.dmgTo(t, top * g, { pet: 1, nocrit: 1, yan: 1 }); } }
    if (B.isik && (n > B.isik[0] || !B.isik[2]?.alive)) B.isik = null; else if (B.isik && rnd() < dt * 12) { const f = B.isik[2]; Fx.p(f.pos.x + (rnd() - .5) * f.r * 2, f.pos.y + rnd() * 2.2, f.pos.z + (rnd() - .5) * f.r * 2, 0, .8, 0, .7, .26, _cA.set('#ffe07a'), {}); }
    if ((this.t -= dt) <= 0) { this.t = .25; if (G.auto && G.combat > 0) this.oto(); this.boya(); }
  },
  /** sağ alttaki düğme */
  boya() { const e = $('#yav'), s = this.sira(); if (!e) return; e.hidden = !s; if (!s) return; const [y, q] = s, T = YVT[q.el], w = this.cd[y]; if (e._k !== q.el) { e._k = q.el; $(':scope > svg', e)?.remove(); e.insertAdjacentHTML('beforeend', ic(T.ic)); e.style.color = EL[q.el].c; e.setAttribute('aria-label', 'Yoldaş yeteneği: ' + T.ad); } Tus.yoldas(e, q); e.classList.toggle('bek', w > 0); e.style.setProperty('--cd', clamp(w / T.cd, 0, 1).toFixed(3)); const m = w > 0 ? String(Math.ceil(w)) : ''; if (e.dataset.t !== m) e.dataset.t = m; },
  yedek(i) { const S = G.S, p = S.pets[i], v = p?.y2; for (const q of S.pets) delete q.y2; if (p && !v) p.y2 = 1; G.recalc(); G.save(1); this.boya(); },
  /** Yoldaş sayfasındaki bölüm */
  kart(p, act) {
    const S = G.S, T = YVT[p.el], g = this.g(p), iki = this.iki(), i = S.pets.indexOf(p), var_ = e => S.pets.some(q => q.el === e);
    return `<div class="det"><h4>${ic(T.ic)} ${T.ad}</h4><p class="yet">${T.y(g)}. ${T.cd} saniyede bir.</p><p class="note"><b>Ne zaman:</b> ${T.n}.</p>${act ? '<p class="note">Sağ alttaki pati düğmesiyle sen kullanırsın, otoda kendi kullanır.</p>' : !Takvim.acik('iki', S.lvl >= YV2) ? `<p class="note">İkinci yoldaş yeri ${S.tk?.e ? sev(YV2) + '. seviyede' : Takvim.kilit('iki') + '. gün'} açılır.</p>` : `<div class="row"><button class="btn ${p.y2 ? 'sec' : ''}" data-a="yvyedek" data-v="${i}">${p.y2 ? 'İkinci yerden çıkar' : 'İkinci yere al'}</button><span class="cost">yeteneği %70 güçte, katkısı yarım</span></div>`}</div>
<h3>Hangi ikili?</h3><div class="li">${YIKI.map(([a, x, y, s]) => `<div>${ic(YVT[x].ic)}<span><b>${a}: ${YVT[x].ad} + ${YVT[y].ad}</b><small>${s}</small><small>${[x, y].map(e => `<span style="color:${var_(e) ? EL[e].c : 'inherit'}">${EL[e].ad} özlü${var_(e) ? ' var' : ' yok'}</span>`).join(' · ')}</small></span></div>`).join('')}</div>${iki ? `<p class="note">İkinci yerde: <b>${esc(iki.ad)}</b>, ${YVT[iki.el].ad}</p>` : ''}`;
  }
};
{
  const hp = G.hurtPl; G.hurtPl = function (d, s, r) { const B = Yav.b, p = this.pl; if (B.buz > this.now && p.alive) { if (!(this.now - (Yav.bz || 0) < .3)) { Yav.bz = this.now; Fx.float(V3(p.pos.x, p.pos.y + 2.2, p.pos.z), 'Kabuk tuttu', '#bff0ff', .85); Fx.ring(p.pos, 1.8, '#9ae4ff', .4); } return; } const o = p.hp; hp.call(this, d, s, r); if (B.dik && B.dik[0] > this.now && s?.alive && s.hp !== undefined && p.hp < o && this.foes().includes(s)) this.dmgTo(s, B.dik[1], { pet: 1, nocrit: 1, yan: 1 }); };
  const dt = G.dmgTo; G.dmgTo = function (f, k, o = {}) { const B = Yav.b, n = this.now; if (!o.yan) { if (B.ates && B.ates[0] > n && !o.pet) k *= 1 + B.ates[1]; if (B.isik && B.isik[2] === f && B.isik[0] > n) k *= 1 + B.isik[1]; } const d = dt.call(this, f, k, o); if (d && !o.yan && B.golge && B.golge[2] === f && B.golge[0] > n) B.golge[3] += k; return d; };
  const kay = Guc.kaynak; Guc.kaynak = function (dn) { const L = kay.call(this, dn), p = Yav.iki(); if (p) L.push([p.ad + ' (ikinci yoldaş)', { ['ates simsek golge'.includes(p.el) ? 'atk' : 'hp']: Math.round((.02 + p.ra * .02 + p.lv * .002) * 50) }, 'pet']); return L; };
  const st = G.step; G.step = function (d) { const r = st.call(this, d); Yav.adim(d); return r; };
  const Y = PAN.yoldas, bd = Y.body; Y.body = function (U_) { const h = bd.call(this, U_), S = G.S; if (U_.tab === 'binek' || !S.pets.length) return h; const i = clamp(U_.st.p ?? S.pet, 0, S.pets.length - 1); return h.replace('<h3>Yoldaşların', Yav.kart(S.pets[i], i === S.pet).replace(/\$/g, '$$$$') + '<h3>Yoldaşların'); };
  Object.assign(ACT, { yvyedek(v) { Yav.yedek(+v); Snd.fx('quest', .6); UI.redraw(); } });
  const en = UI.enter; UI.enter = function () { const r = en.call(this); if (!$('#yav')) { const e = document.createElement('button'); e.id = 'yav'; e.className = 'ut'; e.hidden = true; e.innerHTML = '<kbd>E</kbd>'; $('#act').append(e); e.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); Yav.kullan(); }); e.addEventListener('keydown', v => { if (v.key === 'Enter') Yav.kullan(); }); } return r; };
  addEventListener('keydown', e => { if (e.code !== 'KeyE' || e.repeat || !G.started || UI.busy() || Balik.on || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return; Yav.kullan(); });
}
UNV.push({ k: 'yavru2', g: 'gelisim', r: 2, ad: 'Çifte Yoldaş', s: 'Yoldaş yeteneğini kendi elinle 100 kez kullan', n: 100, h: S => S.yvn || 0, o: { hp: 3, atk: 2 } });

/* ==================== DÖVMEYİ AKTAR: yeni eşya bulunca emek boşa gitmez ==================== */
const Akt = {
  /** çantadaki eşya için: üstündekinin dövmesi daha yüksekse */
  olur(it) { const e = G.S.eq[it.s]; return e && e !== it && (e.up || 0) > (it.up || 0) ? e : null; },
  yap(it) { const e = this.olur(it); if (!e) return 0; const u = it.up || 0, c = it.cb | 0; it.up = e.up; it.cb = e.cb | 0; e.up = u; e.cb = c; G.equip(it, 1); G.recalc(); G.save(1); return 1; },
  dug(it) { const e = this.olur(it); if (!e) return ''; return `<button class="btn gold" data-a="aktar" data-v="${it.id}">+${e.up} dövmesini aktar ve kuşan</button><span class="cost">parasız, kesin olur</span>`; },
  /** aktarınca en çok kazandıran eşya */
  oner() { let b = null; for (const it of G.S.items) { const e = this.olur(it); if (!e || Rehber.iyiler().includes(it)) continue; const g = Rehber.dene(S => { const u = it.up || 0, w = e.up; it.up = w; e.up = u; S.eq[it.s] = it; return () => { it.up = u; e.up = w; S.eq[it.s] = e; }; }); if (g > 0 && (!b || g > b.g)) b = { it, e, g }; } return b; }
};
Object.assign(ACT, { aktar(v) { const it = byId(v), o = G.power(); if (it && Akt.yap(it)) { Snd.fx('anvil'); UI.toast('+' + it.up + ' ' + it.n + ' kuşanıldı, SG +' + Sg.kisa(Math.max(0, G.power() - o)), 'good'); } UI.redraw(1); } });
{ const rl = Rehber.liste; Rehber.liste = function () { const r = rl.call(this), a = Akt.oner(); if (a) { r[0].push({ ic: 'anvil2', ad: a.it.n + ' dövme bekliyor', s: 'Üstündeki +' + a.e.up + ' dövmeyi parasız aktar', g: a.g, b: 'Aktar', a: 'aktar', v: a.it.id }); r[0].sort((x, y) => (y.g || 0) - (x.g || 0)); } return r; }; }

/* ==================== NEDEN DÜŞTÜM? yenilince tek satır öğüt ==================== */
const Neden = {
  L: [], yaz(o, s) { this.L.push([G.now, o, s]); if (this.L.length > 60) this.L.shift(); },
  /** son 10 saniyenin vuruşlarına bakar */
  bul() { const L = this.L.filter(x => G.now - x[0] < 10), b = Math.max(0, ...L.map(x => x[1])), k = new Set(L.map(x => x[2]).filter(Boolean)).size; return !L.length ? null : b > .42 ? ['tek', b] : k > 3 ? ['cok', k] : ['az', L.length]; },
  soz() {
    const r = this.bul(); if (!r) return ''; const [ad, el, oz] = { tek: ['Tek darbede canının %' + Math.round(Math.min(1, r[1]) * 100) + ' kadarı gitti. Yer kızarınca yuvarlan.', ['buz', 'toprak'], 'Tek boss'], cok: ['Çevreni ' + r[1] + ' düşman sardı.', ['simsek', 'yel'], 'Kalabalık'], az: ['Canın azar azar bitti.', ['su', 'toprak'], 'Tek boss'] }[r[0]], S = G.S, B = Yav.bir(), I = Yav.iki(), v = S.pets.find(p => el.includes(p.el) && p !== B && p !== I);
    return ad + ' ' + ([B, I].some(p => p && el.includes(p.el)) ? YVT[[B, I].find(p => p && el.includes(p.el)).el].ad + ' yeteneğini o ana sakla.' : v ? v.ad + ' yanında olsa ' + YVT[v.el].ad + ' işine yarardı.' : 'Beceriler sayfasındaki “' + oz + '” öğüdüne bak.');
  }
};
{ const h = G.hurtPl; G.hurtPl = function (d, s, r) { const p = this.pl, o = p.hp, a = p.alive; h.call(this, d, s, r); if (p.hp >= o) return; Neden.yaz((o - p.hp) / p.max, s?.id ?? s); if (a && !p.alive) { const t = Neden.soz(); if (t) $('#dead p').textContent = t; Neden.L.length = 0; } }; }

/* ==================== SINIFINI NASIL OYNARSIN: üç savaş, üç açılış ==================== */
const NASIL = {
  mizrak: { o: 'Araya mesafe koy, ucuyla vur. Üç adım öteden bile yetişirsin.', L: [['Kalabalık', 1, 0, 3, 'Kargı Çarkı çevredekileri önce sana çeker. Toplanınca Delici Atılış ile hepsinin içinden geç.'], ['Tek boss', 2, 0, 3, 'Bossun kısa savuruşu sana yetişmez, sınırda dur. Yer kızarınca yuvarlan, dördüncü vuruşunu dengesi kırılınca indir.'], ['Er Meydanı', 0, 1, 2, 'Uzaktan Delici Atılış ile gir, Çark ile savur. Rakip dibine girerse yuvarlanıp yeniden araya mesafe koy.']] },
  alp: { o: 'Düşmanın dibinde dur, onlar sana gelsin.', L: [['Kalabalık', 1, 0, 2, 'Yaratıkları çevrende topla, Kasırga ile hepsine vur. Kalan güçlüyü Yarma ile bitir.'], ['Tek boss', 2, 0, 3, 'Yer kızarınca yuvarlan. Darbe geliyorsa Gök Kalkanı aç, dengesi kırılınca bütün becerilerini yükle.'], ['Er Meydanı', 0, 2, 1, 'Yarma ile araya gir. Kalkanı ilk canın düştüğünde aç, açılışta harcama.']] },
  yayci: { o: 'Aranı koru. Yaklaşan olursa geri sek, sonra vur.', L: [['Kalabalık', 0, 1, 3, 'Geri çekilerek hepsini aynı yöne topla, sonra yağmuru üstlerine indir.'], ['Tek boss', 3, 0, 1, 'Simurg Oku’nu bossun durduğu ana sakla. Yer kızarınca yana yuvarlan, koşarken de atabilirsin.'], ['Er Meydanı', 2, 0, 3, 'Geri Sekme’yi açılışta harcama. Rakip atılınca kullan, boşluğuna Üç Ok gönder.']] },
  kam: { o: 'Yerini seç, vur, ruhun bitmeden çekil.', L: [['Kalabalık', 1, 0, 3, 'Davul Dalgası’nı düşmanlar yaklaşınca vur, Yıldırım aralarında seksin. Göktaşını en sık yere indir.'], ['Tek boss', 2, 3, 0, 'Savaşın başında Ata Ruhu’nu çağır. O vururken sen uzak dur, göktaşını bossun durduğu ana sakla.'], ['Er Meydanı', 1, 2, 0, 'Rakip dibine girince dalgayla savur, araya ruhu sok, uzaktan yıldırımla bitir.']] },
  boru: { o: 'Gir, ısır, çık. Yerinde durma.', L: [['Kalabalık', 0, 1, 2, 'Atılışla içlerine gir, Kama Fırtınası’nı tam ortada aç. Kurtların dağılanları toplasın.'], ['Tek boss', 2, 3, 1, 'Önce ulu, kurtların gelsin. Bossun dengesi kırılınca Bozkurt ol ve hiç durma.'], ['Er Meydanı', 2, 0, 1, 'Uluma’nın hızıyla çevresinde dön. Atılışı ona girmek için de kaçmak için de kullanabilirsin.']] }
};
{ const K = PAN.kisi, b0 = K.body; K.body = function (U_) { const h = b0.call(this, U_); if (U_.tab !== 'bec') return h; const S = G.S, N = NASIL[Mizrak.on ? 'mizrak' : S.cls], C = CLS[S.cls], SK = becl(); return h + `<h3>${Mizrak.on ? 'Mızraklı Alp' : C.ad} nasıl oynanır?</h3><p>${N.o}</p>${N.L.map(([a, x, y, z, s]) => `<div class="det nas"><h4>${a}</h4><div class="nsr">${[x, y, z].map(i => `<span>${bcR(SK[i].ic)}<small>${SK[i].ad}</small></span>`).join('<i>›</i>')}</div><p class="note">${s}</p></div>`).join('')}`; }; }
