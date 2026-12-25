'use strict';
/* ==================== DERLİ TOPLU MENÜ: kardeş bölümler yan yana ==================== */
/* Bir bölüm açılınca alttaki çubuk (yatayda soldaki) altı ana bölümden o bölümün kardeşlerine döner: kanattan bineğe, demirciden
   taşlara tek dokunuşla geçilir, geri dönmek gerekmez. Çubuğun başındaki ok ana bölüme götürür. Ana bölümlerin sayfaları da aynı
   öbeklerle, başlıklı ve sıralı durur; görevler ile dükkân ayrı öbeklerdedir. */
const GRP = [
  { k: 'kis', b: 'kahraman', ad: 'Karakterin', L: ['canta', 'beceri', 'unvan', 'ayna', 'yurt'] },
  { k: 'gor', b: 'kahraman', ad: 'Görünüşün ve yanındakiler', L: ['kostum', 'kanat', 'binek', 'yoldas', 'yardim'] },
  { k: 'sav', b: 'macera', ad: 'Savaş', L: ['boss', 'akin', 'zindan', 'muhur', 'kule', 'meydan'] },
  { k: 'dny', b: 'macera', ad: 'Dünya', L: ['destan', 'harita', 'etkin', 'balik', 'foto'] },
  { k: 'esy', b: 'guc', ad: 'Eşyan', L: ['guclen', 'ors', 'tas', 'birles'] },
  { k: 'kal', b: 'guc', ad: 'Kalıcı güçlerin', L: ['yuksel', 'yurek', 'yildiz', 'kitap', 'derece'] },
  { k: 'dst', b: 'dost', ad: '', L: ['dost', 'oba', 'tug', 'sira', 'dilek'] },
  { k: 'gnl', b: 'arm', ad: 'Her gün', L: ['isler', 'posta', 'hediye', 'nar', 'nev', 'yol'] },
  { k: 'dkn', b: 'arm', ad: 'Dükkân ve ayarlar', L: ['dukkan', 'yeni', 'secim', 'ayar'] }
];
/** çubukta ve küçük kartta kısa ad */
const KSA = { beceri: 'Beceri', unvan: 'Unvan', ayna: 'Yüz, saç', yurt: 'Yurt', kostum: 'Kostüm', kanat: 'Kanat', binek: 'Binek', yoldas: 'Yoldaş', yardim: 'Yardımcı', boss: 'Boss', akin: 'Grup Bossu', zindan: 'Zindan', kule: 'Kule', meydan: 'Meydan', etkin: 'Etkinlik', tas: 'Taş', derece: 'En güçlü', dost: 'Arkadaş', tug: 'Tuğ', dilek: 'Dilek', isler: 'İşler', hediye: 'Hediye', yol: 'Sezon', yeni: 'Yenilik', ayar: 'Ayar', muhur: 'Mühür', yurek: 'Yürek', yildiz: '12 Hayvan' };
/** sayfası olmayan, bir eylemi çağıran kartlar çubuğa girmez */
const GRD = new Set(['foto', 'secim']);
for (const g of GRP) for (const k of g.L) { const s = SYF.find(q => q.k === k); if (s) s.b = g.b; }
Object.assign(Menu, {
  grp(s) { return s ? GRP.find(g => g.L.includes(s.k)) : null; },
  kardes(g) { return g.L.map(k => SYF.find(s => s.k === k)).filter(s => s && this.var_(s)); },
  kisa: s => KSA[s.k] || s.ad,
  /** alttaki çubuk: ana sayfalarda ana bölümler, bölüm içinde kardeşler */
  cubuk(n, U_) {
    const N = $('#panel .bolb'), s = this.syf(n, U_?.tab), g = this.bul(n, U_?.tab).p === n ? null : this.grp(s), L = g ? this.kardes(g).filter(q => !GRD.has(q.k)) : [], var_ = L.length > 1, im = var_ ? g.k + ':' + L.map(q => q.k + (this.kilit(q) ? 0 : 1)).join() : 'ana';
    if (this.cbk !== im) {
      this.cbk = im; N.classList.toggle('grb', var_); N.dataset.n = var_ ? L.length : 6;
      N.innerHTML = var_ ? `<button class="gri" data-gr="" aria-label="Geri"><i>${ic('geri')}</i></button>` + L.map(q => `<button data-g="${q.k}" class="${this.kilit(q) ? 'kil' : ''}"><i>${ic(this.kilit(q) ? 'kilit' : q.ic)}</i><b>${this.kisa(q)}</b><em class="nb" data-nb="s:${q.k}" hidden></em></button>`).join('')
        : BOL.map(b => `<button data-b="${b.k}" style="--a:${b.r[0]};--b:${b.r[1]};--v:${b.r[2]}"><i>${ic(b.ic)}</i><b>${b.ad}</b><em class="nb" data-nb="b:${b.k}" hidden></em></button>`).join('');
      N.setAttribute('aria-label', var_ ? 'Yandaki bölümler' : 'Bölümler');
    }
    const b = this.bul(n, U_?.tab); for (const x of $$('button', N)) { const on = var_ ? x.dataset.g === s.k : x.dataset.b === b.k; on ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); }
    if (var_) $('#panel .ge').hidden = true; this.yaz();
  },
  /** vitrindeki güç yazısı: sayfanın gösterdiği şeyin gücü */
  plaka(U_) {
    const S = G.S; let a = 'Savaş Gücü', v = 0; try {
      if (UI.cur === 'yoldas') { if (U_.tab !== 'pet' || !S.pets.length) return ''; const q = Guclu.petler().find(q => q[0] === (U_.st.p ?? S.pet)); if (!q) return ''; a = 'Kattığı güç'; v = q[2]; }
      else if (['canta', 'kisi', 'gelis', 'demirci', 'yardim'].includes(UI.cur)) v = G.power(); else return '';
    } catch (e) { return ''; } return `<em class="gpk"><small>${a}</small>${Sg.yaz(Math.round(v))}</em>`;
  },
  /** kardeşe geçiş: geri oku yine ilk geldiğin yere döner */
  gec(k) { const s = SYF.find(q => q.k === k); if (!s || (this.syf(UI.cur, UI.U_?.tab) === s)) { $('.pb').scrollTop = 0; return; } this.gz = 1; ACT.syf(k); }
});
{
  const k0 = Menu.kur; Menu.kur = function () { k0.call(this); $('#panel .bolb').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; d.gr !== undefined ? this.geri() : d.g ? this.gec(d.g) : this.bolum(d.b); }; };
  const c0 = Menu.ciz; Menu.ciz = function (n, U_) { c0.call(this, n, U_); this.cubuk(n, U_); };
  /* ana sayfalarda öbekler başlıklı durur */
  Karo.kisa = function (s) { const [y, c] = this.yazi(s), kl = c === 'klt', yn = Rehber.y.has(s.s[0][0]) && Menu.syf(s.s[0][0]) === s; return `<button class="kr ${kl ? 'kil' : ''}" data-a="syf" data-v="${s.k}" aria-label="${s.ad}${kl ? ', ' + esc(y) : ''}"><span class="rs"><i style="${Menu.rs(s.r)}"></i>${kl ? `<span class="kt">${ic('kilit')}</span>` : ''}${yn && !kl ? '<em class="yn">Yeni</em>' : ''}</span><b>${Menu.kisa(s)}</b><em class="nb" data-nb="s:${s.k}" hidden></em></button>`; };
  const i0 = Karo.izgara; Karo.izgara = function (b, kucuk) {
    const Q = GRP.filter(g => g.b === b).map(g => [g, Menu.kardes(g)]).filter(q => q[1].length), K = new Set(Q.flatMap(q => q[1])), art = Menu.liste(b).filter(s => !K.has(s)); if (!Q.length) return i0.call(this, b, kucuk); if (art.length) Q.push([{ k: 'art', ad: '' }, art]);
    if (kucuk) return `<div class="grpl kc">${Q.map(([g, L]) => `<section>${g.ad ? `<h3>${g.ad}</h3>` : ''}<div class="gkc">${L.map(s => this.kisa(s)).join('')}</div></section>`).join('')}</div>`;
    return `<div class="grpl g${Q.length}">${Q.map(([g, L]) => { const tek = L.length % 2, bas = tek && L.some(s => s.g); return `<section style="--n:${Math.ceil(L.length / 2)}">${g.ad ? `<h3>${g.ad}</h3>` : ''}<div class="krs n${L.length}">${L.map((s, i) => this.kart(s, 0, tek && (bas ? s.g : i === L.length - 1))).join('')}</div></section>`; }).join('')}</div>`;
  };
}
