'use strict';
/* ==================== MENÜ: beş bölüm ==================== */
/* Bölüm düğmeleri (dikeyde altta, yatayda solda) hep görünür; sayfa değiştirmek için menüyü kapatmak gerekmez.
   Her bölümün kendi rengi var (a: açık, b: koyu, v: vurgu). Rozet yalnız yapılacak bir iş varsa çıkar. Her iş türü bir sayılır: 40 bilgi de beklese "kitaba işle" tek iştir. */
const BOL = [
  { k: 'kahraman', ic: 'man', ad: 'Kahraman', r: ['#2b3f86', '#16204a', '#8fb0ff'], s: ['ev'], i: ['canta', 'dolap', 'kisi', 'yoldas', 'unvan', 'yurt'] },
  { k: 'macera', ic: 'ada', ad: 'Macera', r: ['#1f6a4c', '#0d3226', '#7fe0a8'], s: ['ada', 'zindan', 'etkin', 'arena', 'harita'] },
  { k: 'guc', ic: 'gelis', ad: 'Güç', r: ['#8a4a16', '#3f1d0a', '#ffb861'], s: ['guclen', 'gelis', 'birles', 'kitap'] },
  { k: 'dost', ic: 'chat', ad: 'Dostlar', r: ['#146a78', '#08333d', '#74e2ea'], s: ['dost', 'oba', 'sira', 'dilek'] },
  { k: 'arm', ic: 'gift', ad: 'Armağan', r: ['#96203a', '#470b1b', '#ff9fb0'], s: ['bugun', 'hediye', 'yol', 'dukkan', 'ayar'] }
];
/** menüde yeri olmayan sayfalar hangi bölümün renginde açılsın */
const BOLD = { umay: 'kahraman', demirci: 'guc', kader: 'guc', tacir: 'arm', korkut: 'dost', armagan: 'dost', tasi: 'arm', yeni: 'arm', tamek: 'arm', guncel: 'arm', gm: 'arm' };
/** geri oku nereye döner */
const GERI = { canta: 'ev', dolap: 'ev', kisi: 'ev', yoldas: 'ev', unvan: 'ev', yurt: 'ev', tasi: 'ayar', yeni: 'ayar', tamek: 'ayar', guncel: 'ayar', gm: 'ayar', armagan: 'dost' };
/** sayfa içi sekmelerin simgeleri */
const SIC = {
  dolap: { kost: 'man', kanat: 'kanat', silah: 'kilic', aura: 'aura', binek: 'horse' }, kisi: { kisi: 'man', bec: 'bolt', takim: 'shield' }, yoldas: { pet: 'paw', binek: 'horse', agil: 'cit' },
  yurt: { yurt: 'yurt', ocak: 'meteor', bahce: 'cicek', susle: 'aura' }, unvan: { gelisim: 'up', savas: 'kilic', etkin: 'etkin', vip: 'unvan', gizli: 'ghost' }
};
const Menu = {
  son: {}, n: {}, bul: n => BOL.find(b => b.s.includes(n) || b.i?.includes(n)) || BOL.find(b => b.k === BOLD[n]) || BOL[0],
  kur() {
    const h = b => `<button data-b="${b.k}" style="--a:${b.r[0]};--b:${b.r[1]};--v:${b.r[2]}"><i>${ic(b.ic)}</i><b>${b.ad}</b><em class="nb" data-nb="b:${b.k}" hidden></em></button>`, f = e => { const b = e.target.closest('button'); if (b) this.bolum(b.dataset.b); };
    for (const s of ['.bolb', '#menu']) { $(s).innerHTML = BOL.map(h).join(''); $(s).onclick = f; } $('#mb').insertAdjacentHTML('beforeend', '<em class="nb" data-nb="hep" hidden></em>'); $('.ge').innerHTML = ic('geri'); $('.ge').onclick = () => { const g = GERI[UI.cur]; g && UI.open(g); };
    $('.sek').onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.p !== UI.cur) Rehber.ac(b.dataset.p); }; $('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) UI.sekme(b.dataset.t); };
  },
  /** bölümün açılacak sayfası: en son bakılan, yoksa açık olan ilk sayfa */
  ilk(b) { const s = this.son[b.k]; return s && Rehber.acik(s) ? s : b.s.find(k => Rehber.acik(k)); },
  bolum(k) {
    const b = BOL.find(x => x.k === k); if (!b) return; const p = this.ilk(b); if (!p) { UI.toast(b.ad + ' ' + Rehber.ne(b.s.slice().sort((x, y) => (RHA[x] || 1) - (RHA[y] || 1))[0])); return; }
    if (UI.cur === p) { if (!UI.cur || !document.body.classList.contains('pan')) return; $('.pb').scrollTop = 0; return; } if (b === this.bul(UI.cur) && b.s.includes(UI.cur)) { $('.pb').scrollTop = 0; return; } Rehber.ac(p);
  },
  /** başlık, bölüm düğmeleri ve sekmeler */
  ciz(n, U_) {
    const D = PAN[n], b = this.bul(n), P = $('.pw'), ust = b.s.includes(n) && b.s.length > 1; if (ust) this.son[b.k] = n; P.style.cssText = `--a:${b.r[0]};--b:${b.r[1]};--v:${b.r[2]}`; P.dataset.b = b.k; Stage.zemin(b.r[0], b.r[1]);
    $('h2', P).textContent = ust ? b.ad : n === 'ev' ? 'Kahraman' : D.ad; $('.ge', P).hidden = !GERI[n]; P.classList.toggle('skl', ust);
    const S = $('.sek', P); S.hidden = !ust; S.innerHTML = !ust ? '' : b.s.map(k => { const m = UI.M.find(q => q[0] === k), a = Rehber.acik(k); return `<button data-p="${k}" class="${a ? '' : 'kil'}" ${k === n ? 'aria-current="page"' : ''}><i>${ic(a ? m[1] : 'kilit')}</i><b>${m[2]}</b>${a ? `${Rehber.y.has(k) ? '<em class="yn">Yeni</em>' : ''}<em class="nb" data-nb="${k}" hidden></em>` : `<em class="sv">${Rehber.ne(k, 1)}</em>`}</button>`; }).join('');
    $$('.bolb button', P).forEach(x => { const on = x.dataset.b === b.k, q = BOL.find(z => z.k === x.dataset.b); on ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); x.classList.toggle('kil', !this.ilk(q)); });
    const T = $('.tabs', P), L = D.tabs || [], I = SIC[n]; T.className = 'tabs' + (I ? ' byk' : ''); T.hidden = L.length < 2; clearTimeout(this.oy); this.oy = setTimeout(() => UI.cur === n && this.onyukle(b.k), 700); T.innerHTML = L.length < 2 ? '' : L.map(t => `<button data-t="${t[0]}">${I ? `<i>${ic(I[t[0]] || 'etkin')}</i>` : ''}<b>${t[1]}</b></button>`).join(''); this.sekme(); this.yaz();
  },
  /** bölüm açılınca o bölümün yüzleri ve modelleri önden hazırlanır, sayfaya geçince beklenmez */
  onyukle(k) {
    if (k === 'macera') { if (Rehber.acik('arena')) for (const r of Arena.rakipler()) Icon.hero(r.p.l, r.p.w); } else if (k === 'kahraman') { const S = G.S, p = S.pets[S.pet]; if (p) Mdl.load(petSpec(G.petG(p)).m); }
    else if (k === 'dost') for (const r of Net.lbd.slice(0, 3)) if (r.id !== Net.uid && CLS[r.c] && typeof r.n === 'string') UI.yuz(r.c, hashStr(str(r.n, 16)) & 1);
  },
  /** seçili sekme; Dolap'ta boya kostümün, iz silahın içindedir */
  sekme() { const U_ = UI.U_, D = PAN[UI.cur]; if (!U_ || !D) return; const s = D.ic?.[U_.tab] || U_.tab; $$('.tabs button').forEach(x => { const on = x.dataset.t === s; x.setAttribute('aria-pressed', on); if (on) x.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }); },
  /** başlığın sağındaki küçük bilgiler */
  cip() { const n = UI.cur, D = PAN[n], S = G.S, a = `<span>${ic('coin')}${Sg.kisa(S.au)}</span>`, k = `<span>${ic('akce')}${Sg.kisa(Dukkan.d.av)}</span>`, t = `<span>${ic('dust')}${fmt(S.dust)}</span>`, h = D?.cip ? D.cip(UI.U_).map(x => `<span>${x}</span>`).join('') : { ev: a + k, canta: a, gelis: a, birles: a + t, demirci: a, kader: a + t, tacir: a, umay: t }[n] || ''; const e = $('.cps'); if (e._h !== h) { e._h = h; e.innerHTML = h; } },

  /** 3B vitrin arkadaki tuvale çizilir; zeminde tam onun yerinde yuvarlak köşeli bir pencere açılır */
  pencere() {
    const z = $('.zem'), e = $('.ps'), P = $('.pw'); if (!this.go) { this.go = new ResizeObserver(() => this.pencere()); this.go.observe(e); this.go.observe(P); } if (P.classList.contains('nos') || e.classList.contains('rsm')) { z.style.clipPath = ''; return; }
    const A = P.getBoundingClientRect(), B = e.getBoundingClientRect(), W_ = P.offsetWidth, H = P.offsetHeight, k = A.width / W_ || 1, x = (B.left - A.left) / k, y = (B.top - A.top) / k, w = B.width / k, h = B.height / k, r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, w / 2, h / 2), n = v => v.toFixed(1); if (w < 2 || h < 2) { z.style.clipPath = ''; return; }
    z.style.clipPath = `path(evenodd, "M0 0H${W_}V${H}H0Z M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z")`;
  },

  /* ---------- rozetler ---------- */
  /** Kırmızı sayı bekleyen işlerin sayısıdır; her işin adı da burada durur: [yazı, sekme, sayfadaki yeri]. Sayfanın üstündeki şerit bunları tek tek yazar. */
  is: {
    canta: () => { const L = Rehber.iyiler(); return L.length ? [[L.length > 1 ? L.length + ' daha iyi eşyan var' : 'Daha iyi ' + SLOT[L[0].s].toLocaleLowerCase('tr') + ' var', '', L.map(i => `[data-a=sec][data-v="${i.id}"]`).join()]] : []; },
    kisi: () => Bec.bos() ? [[Bec.bos() + ' beceri puanın var', 'bec', '[data-a=bcdag]']] : [],
    yoldas: () => { const n = G.S.yum | 0, L = []; if (n) L.push([n > 1 ? n + ' yumurtan çatlamayı bekliyor' : 'Yumurtan çatlamayı bekliyor', 'pet', '[data-a=ycat]']); if (Yilki.isik()) L.push(['Tayın büyüdü', 'agil', '[data-a=yltal]']); return L; },
    unvan: () => { const n = Unvan.yeniler().length; return n ? [[n > 1 ? n + ' yeni unvanın var' : 'Yeni unvanın var', '', '']] : []; },
    yurt: () => { const n = Otag.isik(); return n ? [[n + ' evlek toplanmayı bekliyor', 'bahce', '']] : []; },
    etkin: () => Kule.gunVar() ? [['Günlük kule payın hazır', 'kule', '[data-a=kulegun]']] : [],
    gelis: () => { const L = []; if (!Gelis.isik()) return L; if (Gelis.bosTas()) L.push(['Boş yuvana taş tak', 'tas', '[data-a=gldag]']); if (Gelis.yilYeter('binek')) L.push(['Bineğini besle', 'binek', '[data-a=glbes]']); if (Gelis.yilYeter('kanat')) L.push(['Kanadına tüy ekle', 'kanat', '[data-a=glbes]']); return L; },
    birles: () => { const g = Birles.gruplar().find(g => { const u = g[1] > 1 && Birles.uclu(g[2]); return u && Birles.yeter(Birles.bedel(u)); }); return g ? [['Üç eşyan birleşmeye hazır', '', `[data-a=birsec][data-v="${g[0]}:${g[1]}"]`]] : []; },
    kitap: () => { const n = Kitap.bekleyen().length; return n ? [[n + ' yeni bilgi işlenmeyi bekliyor', '', '[data-a=kitapal]']] : []; },
    dost: () => { const o = [...G.others.values()].find(o => Dost.keseVar(o)); return o ? [[o.name + ' burada, kese yolla', 'dunya', '[data-a=dkese]']] : []; },
    oba: () => { const L = []; if (Oba.hazir().length) L.push(['Oba ödülün hazır', 'oba', '[data-a=obaal]']); if (Tug.isik()) L.push(['Tuğ payın birikti', 'tug', '[data-a=tugal]']); return L; },
    bugun: () => { const L = []; if (Bugun.bek().length) L.push(['Günlük puan armağanın hazır', 'is', '[data-a=pktop]']); if (Avs.dolu()) L.push(['Avcı Sandığın doldu', 'is', '[data-a=avsal]']); return L; },
    hediye: () => { const A = Arma, L = [], n = A.svVar().length; if (A.hosVar()) L.push(['Hoş geldin bohçan seni bekliyor', 'arma', '[data-a=pkhos]']); if (A.girVar()) L.push(['Bugünün giriş armağanı hazır', 'giris', '[data-a=gir]']); if (n) L.push([n > 1 ? n + ' seviye sandığın hazır' : 'Seviye sandığın hazır', 'arma', '[data-a=pksv]']); if (A.ilkDur() === 1) L.push(['İlk yükleme armağanın hazır', 'ilk', '[data-a=pkilk]']); if (Sen.isik()) L.push(['Nardugan armağanın hazır', 'nar', '[data-a=senal]']); if (Nvz.isik()) L.push(['Nevruz armağanın hazır', 'nev', '[data-a=nval], [data-a=nvas]']); return L; },
    yol: () => { const D = Dukkan, y = D.yol, b = D.bas(), L = []; let n = 0; for (let i = 1; i <= b; i++) n += (y.a[i] ? 0 : 1) + (y.pr && !y.b[i] ? 1 : 0); if (D.gunVar()) L.push(['Günlük iş ödülün hazır', 'gun', '[data-a=gunal]']); if (D.hftSay()) L.push(['Haftalık iş ödülün hazır', 'hafta', '[data-a=hftal]']); if (n) L.push([n + ' sezon yolu ödülün hazır', 'yol', '[data-a=yolal]']); return L; },
    dukkan: () => { const L = []; if (Dukkan.vipVar()) L.push(['VIP armağanın hazır', 'vip', '[data-a=vipal]']); if (Dukkan.ayVar()) L.push(['Ay Kartı payın hazır', 'ay', '[data-a=ayal]']); return L; }
  },
  isler(k) { const f = this.is[k]; if (!f || !G.S || !Rehber.acik(k)) return []; try { return f(); } catch (e) { return []; } },
  /** sayfanın üstündeki şerit: bu bölümün kırmızı sayısı neleri sayıyor. Önce bu sayfadakiler. */
  serit(n) {
    const b = this.bul(n), P = n === 'ev' ? b.i : b.s.includes(n) ? [n, ...b.s.filter(k => k !== n)] : [n], L = P.flatMap(k => this.isler(k).map((q, i) => ({ k, i, q }))); if (!L.length) return '';
    const ad = k => (UI.M.find(m => m[0] === k) || [])[2] || PAN[k]?.ad || '';
    return `<div class="isl" role="group" aria-label="Kırmızı sayının gösterdiği işler"><p><em>${L.length}</em>${L.length > 1 ? 'iş seni bekliyor. Dokun, yerine git.' : 'iş seni bekliyor'}</p>${L.map(({ k, i, q }) => `<button data-a="isgit" data-v="${k}:${i}" class="${k === n ? 'bu' : ''}"><i>${ic((UI.M.find(m => m[0] === k) || [])[1] || 'etkin')}</i><span>${esc(q[0])}</span>${k === n ? '' : `<small>${esc(ad(k))}</small>`}</button>`).join('')}</div>`;
  },
  /** işin düğmesine kırmızı nokta, sekmesine sayı koyar */
  isaret() {
    const U_ = UI.U_, n = UI.cur; if (!U_ || !this.is[n]) return; const L = this.isler(n), T = {}; for (const [, t, s] of L) { if (t) T[t] = (T[t] || 0) + 1; if (s && (!t || t === U_.tab)) for (const e of $$('.pb ' + s.split(',').join(', .pb '))) if (!e.disabled && !e.closest('.isl') && !e.classList.contains('isr')) { e.classList.add('isr'); e.insertAdjacentHTML('beforeend', '<s class="nkt"></s>'); } }
    if (!PAN[n].yeni) for (const b of $$('#panel .tabs button')) b.dataset.yn = T[b.dataset.t] || '';
  },
  /** şeritten seçilen işin yerine götürür ve orayı parlatır */
  isgit(v) {
    const [k, i] = String(v).split(':'), q = this.isler(k)[+i]; if (!q) { UI.redraw(); return; } const [, t, s] = q; if (UI.cur !== k) { Rehber.ac(k); if (UI.cur !== k) return; } if (t && UI.U_.tab !== t && PAN[k].tabs?.some(x => x[0] === t)) UI.sekme(t);
    if (!s) return; const B = $('.pb'), e = $$('.pb ' + s.split(',').join(', .pb ')).find(e => !e.disabled); if (!e) return; const a = e.getBoundingClientRect(), b = B.getBoundingClientRect(), z = b.height / B.offsetHeight || 1; B.scrollTo({ top: B.scrollTop + (a.top - b.top) / z - Math.max(20, (B.clientHeight - a.height / z) / 2), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    e.classList.remove('isp'); void e.offsetWidth; e.classList.add('isp'); setTimeout(() => e.classList.remove('isp'), 2600);
  },
  isik() {
    const N = this.n = {}; let hep = 0; for (const b of BOL) { let t = 0; for (const k of [...b.s, ...(b.i || [])]) { if (!this.is[k]) continue; const v = this.isler(k).length; N[k] = v; t += v; } N['b:' + b.k] = t; hep += t ? 1 : 0; } N.hep = hep; for (const x of $$('#menu button')) x.classList.toggle('kil', !this.ilk(BOL.find(z => z.k === x.dataset.b))); this.yaz();
  },
  yaz() { for (const e of $$('[data-nb]')) { const v = this.n[e.dataset.nb] | 0, s = v > 99 ? '99+' : String(v); if (e.textContent !== s) e.textContent = s; if (e.hidden !== !v) e.hidden = !v; } }
};

ACT.isgit = v => Menu.isgit(v);

/* ---------- kahraman sayfası ---------- */
PAN.ev = {
  ad: 'Kahraman', st: 1,
  body() {
    const S = G.S, sg = G.power(), no = Sg.esik.find(e => e > sg), al = Sg.esik.filter(e => e <= sg).pop() || 0, gb = Rehber.acik('guclen'), L = [['canta', 'bag', 'Çanta', S.items.length + ' / ' + Dukkan.bag() + ' göz'], ['dolap', 'dolap', 'Dolap', 'Kostüm, kanat, binek'], ['kisi', 'bolt', 'Beceriler'], ['yoldas', 'paw', 'Yoldaş'], ['unvan', 'unvan', 'Unvan'], ['yurt', 'yurt', 'Yurdum', Otag.ozet()]];
    return `<div class="sgs"><span><small>Savaş Gücü</small><b>${Sg.yaz(sg)}</b></span><span class="bb"><span class="bar xp"><u style="transform:scaleX(${no ? clamp((sg - al) / (no - al), 0, 1).toFixed(3) : 1})"></u></span><small>${no ? 'Hedef ' + Sg.kisa(no).replace(' ', '\u00a0') : 'Bütün eşikleri geçtin'}</small></span>${gb ? '<button class="btn gold" data-a="gucac" data-v="guclen">Güçlen</button>' : ''}</div>
<div class="evk">${L.map(([k, i, ad, s]) => { const a = Rehber.acik(k); return `<button class="${s ? 'b' : ''} ${a ? '' : 'kil'}" data-a="gucac" data-v="${k}"><i>${ic(a ? i : 'kilit')}</i><b>${ad}</b>${s && a ? `<small>${s}</small>` : a ? '' : `<small>${Rehber.ne(k, 1)}</small>`}<em class="nb" data-nb="${k}" hidden></em></button>`; }).join('')}</div>`;
  },
  after() { Menu.yaz(); },
  /** kahramanın iki yanında kuşamı */
  ust() {
    const S = G.S, es = k => { const it = S.eq[k]; return `<button class="kus ${it ? 'r' + it.ra : 'bos'}" style="--rc:${it ? RAR[it.ra].c : '#8a93b8'}" data-a="${it ? 'esyaya' : 'gucac'}" data-v="${it ? it.id : 'canta'}" aria-label="${SLOT[k]}${it ? ': ' + esc(it.n) : ', boş'}">${it ? `<img alt="" src="${Icon.item(it, S.cls)}">` : `<span>${SLOT[k]}</span>`}${it?.up ? `<small>+${it.up}</small>` : ''}</button>`; };
    const u = Dolap.ust('kanat'), x = u && susOf('kanat', u), g = Rehber.acik('gelis') ? Gelis.d.kanat : 0, kn = `<button class="kus ${u ? 'kn' : 'bos'}" style="--rc:${u ? (x ? x.c[0] : BKAN[0]) : '#8a93b8'}" data-a="dolaba" data-v="kanat" aria-label="Kanat">${u ? `<img alt="" src="${rsm('k_' + u)}">` : '<span>Kanat</span>'}${g ? `<small>+${g}</small>` : ''}</button>`;
    return `<div class="evs l ustk">${es('baslik')}${es('zirh')}${es('cizme')}</div><div class="evs r ustk">${es('silah')}${es('tilsim')}${kn}</div>`;
  },
  alt() { const S = G.S, u = Unvan.takili(); return `<div class="alt"><small>${u ? Unvan.yaz(u, 1) + ' · ' : ''}${S.sv}. seviye ${CLS[S.cls].ad}</small></div>`; },
  stage() { const r = heroStage(); r[1] = { h: 2.24, w: 1.5, c: Menu.bul('ev').r[2], yaw: .3, ly: .47 }; return r; }
};

/* ---------- dolap: beş sekme, gerçek resimler ---------- */
{
  const D = PAN.dolap, b0 = D.body, a0 = D.alt; D.tabs = [['kost', 'Kostüm'], ['kanat', 'Kanat'], ['silah', 'Silah'], ['aura', 'Aura'], ['binek', 'Binek']]; D.ic = { boya: 'kost', iz: 'silah' };
  const sec = U_ => { const t = U_.tab, L = Dolap.liste(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k; return { t, L, k, x: L.find(q => q.k === k), u: Dolap.ust(t) }; };
  const renk = (t, x) => t === 'binek' ? { tulpar: '#8fd4ff', goksigin: '#8ff0c0', gokboru: '#8a9aff', karayel: '#ff7a3a', altinsigin: '#ffc860' }[x.k] : t === 'iz' ? x.c || '#8a93b8' : x.c?.[0] || '#8a93b8';
  const resim = (t, x) => t === 'binek' ? rsm('m_' + x.k) : !x.k ? '' : susRes(t, x);
  D.cip = U_ => { if (U_.tab === 'boya') return []; const L = Dolap.liste(U_.tab).filter(q => q.k); return [L.filter(q => q.sende).length + ' / ' + L.length + ' sende']; };
  const alt2 = U_ => U_.tab === 'kost' || U_.tab === 'boya' ? [['kost', 'Kostümler'], ['boya', 'Boya ve saç']] : U_.tab === 'silah' || U_.tab === 'iz' ? [['silah', 'Silah kostümü'], ['iz', 'Silah izi']] : null;
  D.body = function (U_) {
    const A = alt2(U_), sg = A ? `<div class="seg ikl">${A.map(q => `<button data-a="dlalt" data-v="${q[0]}" aria-pressed="${q[0] === U_.tab}">${q[1]}</button>`).join('')}</div>` : ''; if (U_.tab === 'boya') return sg + b0.call(this, U_);
    const { t, L, k, x, u } = sec(U_), s = U_.st, S = G.S, f = x.sende && k !== u || !x.sende ? Dolap.fark(t, k) : null, canli = this.canli(U_), re = !!resim(t, x), dn = s.dn && Object.keys(s.dn).some(q => s.dn[q] !== Dolap.ust(q)), tm = !x.sende && !x.kz && (x.dk || (t === 'binek' && x.i > 2));
    const kart = q => { const r = resim(t, q), n = t === 'kanat' && !q.sende && KANK[q.k] ? [Gan.say(q.k), KANK[q.k].n] : null; return `<button data-a="dlsec" data-v="${q.k}" class="t_${t} ${q.k === k ? 'sel' : ''} ${q.sende ? '' : 'yok'}" aria-pressed="${q.k === k}" style="--k:${renk(t, q)}">${r ? `<img alt="" src="${r}">` : t === 'iz' && q.k ? izRes(q.c) : `<span class="gi" style="--c:#c8cfe8">${ic({ kost: 'man', kanat: 'x', aura: 'x', iz: 'kilic', silah: 'kilic' }[t] || 'horse')}</span>`}<b>${q.ad}</b>${n ? `<span class="ib"><u style="width:${Math.min(100, 100 * n[0] / n[1]).toFixed(1)}%"></u></span>` : ''}<small class="${q.k === u ? 'ust' : ''}">${q.k === u ? 'Üstünde' : q.sende ? 'Sende' : n ? n[0] + ' / ' + n[1] + ' telek' : 'Sende yok'}</small></button>`; };
    const bt = [`<button class="btn sec" data-a="dlnas">${x.sende ? 'Ne katıyor?' : t === 'kanat' ? 'Nereden düşer?' : 'Nasıl alınır?'}</button>`]; if (x.sende && k !== u && !(t === 'binek' && !S.mount)) { if (re && !canli) bt[0] = '<button class="btn sec" data-a="dlcan">Üstümde dene</button>'; bt.push(`<button class="btn gold" data-a="dltak">${t === 'binek' ? 'Bineğim olsun' : k ? 'Kuşan' : 'Seç'}</button>`); } else if (re && !canli) bt.push(`<button class="btn gold" data-a="dlcan">${t === 'binek' || t === 'silah' ? 'Yakından bak' : 'Üstümde dene'}</button>`); else if (tm) bt.push(`<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga ile al</button>`);
    return `${sg}<div class="kart dol">${L.map(kart).join('')}</div>
<div class="det dld"><h4>${x.ad}</h4><p>${x.s}</p>${x.dk ? Guc.kart(t, k) : x.o ? Guc.sat(x.o) : ''}${t === 'kanat' ? (k ? Cark.kart(x.c || BKAN) : '') + Gan.telekKart(k) : ''}${f && f[1] !== f[0] ? `<p class="gf">Kuşanınca SG <b>${Sg.yaz(f[0])}</b> → <b class="${f[1] > f[0] ? 'up' : ''}">${Sg.yaz(f[1])}</b></p>` : ''}${x.sende ? t === 'binek' && !S.mount ? '<p class="note">Bineklere Tulpar geldikten sonra binebilirsin.</p>' : '' : `<h5>Nasıl alınır</h5><ul>${Dolap.yol(t, k).map(y => `<li>${y}</li>`).join('')}</ul>`}${tm ? `<div class="row"><button class="btn ${Etk.tamga < TAMF[t] ? 'sec' : 'gold'}" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga ile al</button><button class="btn sec" data-a="dukkana" data-v="${t}:${k}">Dükkânda gör</button><span class="cost">Sende ${Etk.tamga} tamga</span></div>` : ''}</div>${dn && canli ? '<div class="row"><button class="btn sec" data-a="dlsil">Denemeyi bırak</button><span class="note">Üstündekiler değişmedi, yalnız deniyorsun.</span></div>' : ''}<div class="alb">${bt.join('')}</div>`;
  };
  /** canlı deneme açık mı; açılana dek hazır resim görünür, telefon model indirmez */
  D.canli = U_ => !!U_.st.cn || U_.tab === 'iz' || U_.tab === 'boya';
  D.resim = function (U_) {
    if (this.canli(U_)) return ''; const { t, k, x, u } = sec(U_), r = resim(t, x); if (!r) return ''; const o = x.dk ? SOZ[t + ':' + k].o : x.o, y = x.dk ? SOZ[t + ':' + k].y : null, n = t === 'kanat' && !x.sende && KANK[k] ? [Gan.say(k), KANK[k].n] : null;
    return `<div class="vit t_${t}" style="--k:${renk(t, x)}"><i class="isn"></i><img alt="" src="${r}"><div class="vy"><b>${x.ad}</b><small>${k === u ? 'Şu an üstünde' : x.sende ? 'Sende' : x.s}</small><p>${o ? Guc.kisa(o, 3).split(/, | · /).map(q => `<q>${q}</q>`).join('') : ''}${y ? `<q class="oz">${y[0]}</q>` : ''}</p>${n ? `<span class="bar xp"><u style="transform:scaleX(${Math.min(1, n[0] / n[1]).toFixed(3)})"></u></span><small>${n[0]} / ${n[1]} telek</small>` : ''}</div></div>`;
  };
  D.alt = function (U_) { if (U_.tab === 'boya') return ''; const { t, x, k, u } = sec(U_), o = x.dk ? SOZ[t + ':' + k].o : x.o, L = [o ? Guc.kisa(o, 3) : '', k === u ? 'üstünde' : 'deniyorsun'].filter(Boolean); return `<div class="alt"><small>${x.ad} · ${L.join(' · ')}</small></div>`; };
  Object.assign(ACT, {
    dkdene(v, U_) { U_.st.cn = 1; UI.redraw(1); },
    dlalt(v) { UI.sekme(v); }, dlcan(v, U_) { U_.st.cn = 1; const t = U_.tab, k = Dolap.secili(U_); if (t !== 'binek' && t !== 'boya') (U_.st.dn ||= {})[t] = k; UI.redraw(1); }, dlnas() { $('.dld')?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    dolaba(v) { UI.open('dolap', v || undefined); }, kanata(v) { UI.open('dolap', 'kanat'); UI.U_.st.k_kanat = v; UI.redraw(1); }, geliste(v) { UI.open('gelis', v || undefined); }, becac() { UI.open('kisi', 'bec'); }, takima() { UI.open('kisi', 'takim'); }, agil() { UI.open('yoldas', 'agil'); }, tugac() { UI.open('oba', 'tug'); }, unvip() { UI.open('dukkan', 'vip'); }
  });
}
