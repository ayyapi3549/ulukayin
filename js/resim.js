'use strict';
/* ==================== HAZIR RESİMLER ==================== */
/* Menülerdeki boss, kostüm, kanat, silah ve yoldaş resimleri önceden çizildi (assets/rs_*.webp).
   Böylece sayfa açılınca model inmesini beklemez, telefon da boşuna çizim yapmaz.
   Resmi olmayanlar (kendi yarattığın yoldaş, düşten doğan silah) eskisi gibi anında çizilir. */
const RSM = (L => { const s = new Set(); for (const t in L) for (const k of L[t].split(' ')) s.add(t + '_' + k); return s; })({"a": "ay kar kor nar nevruz yaprak", "c": "ejder_m altay_f altay_m ayhan_f ayhan_m bozkurt_f bozkurt_m buz_m gece_m gok_f gok_m kizil_f kizil_m nardugan_f nardugan_m nevruz_f nevruz_m yagmur_f yagmur_m", "k": "b0 erlikk gokk karask kork turna zumrut", "m": "alabas alev altinsigin ayi bulan buzcuk buzkaya buzkurdu cin demir domuz engerek erlik evren gokboru goksigin haydut karakon karakura karas karayel kivilcim kokbas komur kormos kurt kutuk sahmeran sigin tasbebek tazi tepegoz tulpar yb0 yb1 yb2 yb3 yb4 yb5 yb6 yb7 yb8 yb9 yelbe yelkusu yutpa", "y": "altin avci bekci bilge ejder elci gece ors sifa yel", "p": "akejder bozkurt ceren cor evren gecekedi kangal kaplumbaga simurg vankedisi", "s": "ay_alp ay_boru ay_kam ay_yayci bahar_alp bahar_boru bahar_kam bahar_yayci buzul_alp buzul_boru buzul_kam buzul_yayci dokuz_alp dokuz_boru dokuz_kam dokuz_yayci erlik_alp erlik_boru erlik_kam erlik_yayci kor_alp kor_boru kor_kam kor_yayci tan_alp tan_boru tan_kam tan_yayci yildirim_alp yildirim_boru yildirim_kam yildirim_yayci", "w": "alp_0 alp_1 alp_2 alp_3 alp_4 alp_5 boru_0 boru_1 boru_2 boru_3 boru_4 boru_5 kam_0 kam_1 kam_2 kam_3 kam_4 kam_5 yayci_0 yayci_1 yayci_2 yayci_3 yayci_4 yayci_5"});
/** kadını erkeği aynı olan kostümün tek resmi vardır; tarayıcı sürümünde küçük resimler koda gömülüdür (RSV) */
const rsm = k => { if (!RSM.has(k)) { const m = k.replace(/_f$/, '_m'); if (m === k || !RSM.has(m)) return ''; k = m; } return window.RSV?.[k] || 'assets/rs_' + k + '.webp'; };
{
  const T = { kilic: 'alp', yay: 'yayci', asa: 'kam', pence: 'boru' }, w0 = Icon.weapon, m0 = Icon.mob, p0 = Icon.pet;
  Icon.weapon = function (g) { const c = T[g.t]; if (!c) return w0.call(this, g); return (g.sk ? rsm('s_' + g.sk + '_' + c) : g.m >= 0 && TIERC[g.m]?.[0] === g.c1 && TIERC[g.m][1] === g.c2 ? rsm('w_' + c + '_' + g.m) : '') || w0.call(this, g); };
  Icon.mob = function (k) { return rsm('m_' + String(k).replace(/^y(\d)$/, 'yb$1')) || m0.call(this, k); };
  Icon.pet = function (g) { const t = PTM[g.plan + g.c1]; return (t && rsm('p_' + t)) || p0.call(this, g); };
}
/** süsün resmi; silah izi renkli bir yay çizgisidir */
const izRes = c => `<svg class="izr" viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="iz${c.slice(1)}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path d="M6 84C10 34 50 6 114 8 72 18 40 40 6 84z" fill="url(#iz${c.slice(1)})"/><path d="M16 84c10-34 44-60 96-74" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/></svg>`;
const susRes = (t, x) => t === 'kost' ? rsm('c_' + x.k + '_' + (G.S.body ? 'f' : 'm')) : t === 'kanat' ? rsm('k_' + x.k) : t === 'aura' ? rsm('a_' + x.k) : t === 'binek' ? rsm('m_' + x.k) : t === 'pet' ? Icon.pet(x.p.g) : t === 'silah' ? Icon.weapon(Silah.giy(G.weaponG(), x.k)) : '';
