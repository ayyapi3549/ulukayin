'use strict';
/* ==================== SG: SAVAŞ GÜCÜ ==================== */
/* Saldırı, can, savunma ve kritikten tek bir sayı çıkarır. Eğri bilerek dik tutuldu:
   yolculuk binli sayılarla başlar, 30. seviye dolaylarında bir milyonu, sonunda beş milyonu geçer.
   Savaş hesabı bu sayıyı kullanmaz; yalnız gösterilir, sıralanır ve kule için ölçü olur. */
const Sg = {
  den(p) { return Math.round(1e6 * Math.pow(Math.max(1, p) / 7400, 1.8)); },
  ham: q => q.atk * 4 * (1 + (q.kh || 0) * .0025 + (q.bc || 0) * .006) + q.max * .55 + q.def * 7 + q.crit * 300 + q.atk * Math.max(0, q.crit - .07) * 1.6,
  guc(q) { return this.den(this.ham(q)); },
  get(){ return G.pl ? this.guc(G.pl) : 0; },
  /** l seviyesinde, kuşamı yerinde bir yolcunun gücü */
  seviye(l) { return this.den(1743 * Math.pow(l / 10, 1.36)); },
  yaz: n => Math.round(n).toLocaleString(YER),
  kisa(n) { return n >= 1e6 ? _t('istc4hi', '{0} Mn', ond((n / 1e6).toFixed(n >= 1e7 ? 1 : 2))) : n >= 1e5 ? _t('t985kok', '{0} bin', Math.round(n / 1e3)) : this.yaz(n); },
  /** bu eşya takılsa SG ne olur */
  dene(it) { const S = G.S, e = S.eq[it.s]; S.eq[it.s] = it; let g = 0; try { g = this.guc(Guc.isle(G.taban(S), Guc.topla())); } finally { if (e) S.eq[it.s] = e; else delete S.eq[it.s]; } return g; },
  /** Ekrana yazılan can ve hasar. Savaş hesabı küçük sayılarla yürür; burada seviyeye göre aynı oranda büyütülür,
      böylece bir vuruş hep SG'nin onda biri dolayında görünür ve güçle birlikte büyür. */
  kat: l => 16 + 1.3 * l + .013 * l * l,
  sy(v) { v = Math.max(v > 0 ? 1 : 0, Math.round(v * this.kat(G.S?.lvl || 1))); return v >= 1e6 ? _t('istc4hi', '{0} Mn', ond((v / 1e6).toFixed(v >= 1e8 ? 0 : v >= 1e7 ? 1 : 2))) : this.yaz(v); },
  /** dar yerler için: 232 bin */
  sk(v) { return this.kisa(Math.max(v > 0 ? 1 : 0, Math.round(v * this.kat(G.S?.lvl || 1)))); },
  esik: [1e4, 5e4, 1e5, 25e4, 5e5, 1e6, 2e6, 3e6, 5e6, 8e6, 12e6, 2e7],

  /* ---------- gösterge ---------- */
  v: 0, son: 0, art: 0, z: 0,
  /** güç değişince çağrılır; sayı sayarak yeni değere gider */
  bak() {
    if (!G.pl || !G.started) return; const n = this.get(), S = G.S; if (!this.v) { this.v = this.g0 = this.son = n; this.bas(n); if (S.sgk === undefined) S.sgk = this.esik.filter(e => n >= e).length; return; }
    const d = n - this.son; if (!d) return; this.son = n; this.g0 = this.v; this.t = 0; this.art = this.z > 0 ? this.art + d : d; this.z = 2.6; this.goster = 1; clearTimeout(this.et); this.et = setTimeout(() => this.kutla(), 1300);
  },
  kutla() { if (Unvan.gmTak()) return; const S = G.S; let k = S.sgk || 0, t = 0; while (k < this.esik.length && this.son >= this.esik[k]) { k++; t += 1 + k; } if (k === (S.sgk || 0)) return; S.sgk = k; S.dust += t; UI.banner(_t('ql165wl', '{0} SG', this.yaz(this.esik[k - 1])), _t('d0wcnah', 'Savaş gücün yeni bir göğe ulaştı · +{0} düş tozu', t)); Snd.fx('win'); Fx.pillar(G.pl.pos, 2, 16, '#ffd46a', 1.6); G.save(1); UI.dirty = 1; },
  bas(n) { const b = this.b || (this.b = $('#me .sg b')); if (b._n !== n) { b._n = n; b.textContent = this.yaz(n); } },
  adim(dt) {
    if (this.z <= 0) return; if (this.goster && UI.cur && !UI.benim()) return; if (this.goster && !UI.cur && UI.bq?.length && (this.gw = (this.gw || 0) + dt) < 9) return; this.gw = 0; this.z -= dt; this.t += dt; const k = 1 - Math.pow(1 - clamp(this.t / 1.15, 0, 1), 3); this.v = lerp(this.g0, this.son, k); this.bas(Math.round(this.v)); const e = this.e || (this.e = $('#sgp')), me = this.m || (this.m = $('#me .sg'));
    if (this.goster) { this.goster = 0; e.hidden = false; e.className = this.art >= 0 ? 'on' : 'on az'; e.getAnimations?.().forEach(a => { a.cancel(); a.play(); }); me.classList.toggle('az', this.art < 0); me.classList.add('on'); }
    e.firstElementChild.textContent = this.yaz(this.v); e.lastElementChild.textContent = (this.art >= 0 ? '+' : '−') + this.yaz(Math.abs(this.art)); if (this.z <= 0) { this.v = this.son; this.bas(this.son); e.hidden = true; e.className = ''; me.classList.remove('on'); this.art = 0; }
  },
  /** eski sürümden kalma küçük ölçekli kayıtları yeni ölçeğe çevirir */
  eski: (g, l) => g < 900 * l ? Sg.den(g) : g
};
