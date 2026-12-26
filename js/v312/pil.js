'use strict';
/* ==================== PİL: telefon ısınmasın, şarj çabuk bitmesin ==================== */
/* Ekrana 60 kare yalnız parmak ekrandayken ve sinematik anlarda çizilir. Oto avda, yolda, menüde ve dururken 30 kare yeter.
   Uzun süre dokunulmazsa uzak ayrıntı ve çözünürlük biraz kısılır, üç dakikadan sonra saniyede 20 kare çizilir.
   Ekran kendiliğinden kararmaz: serin mod yalnız oyuncu ayarlardan isterse açılır. Parmak değince her şey eski hâline döner. */
const Pil = {
  son: performance.now(), hd: 60, din: 0, z: 0, sira: 0, donus: false,
  /** Kare hedefi (ms). Elle seçilen 30 ve 60, serin mod ve kurtarma dışında korunur. */
  ara(t) {
    const k = Rn.kare, sahne = Sahne.on || Son.on || Cine.on;
    let d;
    if (Onar.on || Serin.on) d = 20;
    else if (k === 30 || k === 60) d = k;
    else if (!DOKUN || sahne || (Input.pts.size || Input.on || t - this.son < 1800) && !UI.cur && !G.dialog) d = 60;
    else d = this.din > 2 && !UI.cur ? 20 : 30;
    if (d !== this.hd) { Uyum.gec(1000 / d, this.hd !== 20 && d !== 20); this.hd = d; this.sira = 0; }
    return 1000 / d;
  },
  /** 90 ve 144 Hz ekranlarda bir sonraki hedefi koru. Uzun takılmadan sonra kare borcu birikmesin. */
  hazir(t) {
    const sure = this.ara(t);
    if (t + 2 < this.sira) return false;
    if (!this.sira || t - this.sira >= sure + 2) this.sira = t;
    this.sira += sure;
    return true;
  },
  uyan() {
    if (document.hidden) return;
    this.sira = this.z = 0; this.donus = true;
    this.dokun(); Serin.el = this.son; Uyum.gec(1000 / this.hd);
  },
  dokun() { this.son = performance.now(); if (this.din) this.dinle(0); },
  /** 1: uzak ayrıntı bir basamak iner · 2: sahne çözünürlüğü de iner · 3: saniyede 20 kare */
  dinle(v) { if (v === this.din) return; this.din = v; document.body.classList.toggle('din', v > 0); Uyum.uygula(); },
  adim(dt) {
    if ((this.z -= dt) > 0) return; this.z = 1;
    if (Input.pts.size || Input.on) { this.dokun(); return; }
    if (!DOKUN || !G.started || Rn.kare === 60) { if (this.din) this.dinle(0); return; }
    const n = (performance.now() - this.son) / 1000; this.dinle(n > 180 && G.auto ? 3 : n > 40 ? 2 : n > 12 ? 1 : 0);
  },
  /** dokunmadan otoda geçen süre dolunca serin moda geçer; kart yanıtlanmazsa kendiliğinden */
  sure: () => G.S.opt.srd || 0,
  sor() { const kal = () => { Serin.el = performance.now() + 6e5 - Pil.sure() * 6e4; }; Cagri.ac({ k: 'srn', ad: _t('0hyy0u8', 'Telefonun dinlensin mi?'), s: _t('lnrnz8v', 'Bir süredir dokunmadın. Ekran kararır, kahramanın avlanmayı sürdürür.'), ev: _t('tou3sv6', 'Serin moda geç'), ha: _t('xns2gue', 'Ekran açık kalsın'), t: 15, evet: () => Serin.ac(), sure: () => { if (G.auto && !UI.mesgul()) Serin.ac(); else kal(); }, hayir: kal }); }
};
for (const o of ['pointerdown', 'touchmove', 'wheel', 'keydown']) addEventListener(o, () => Pil.dokun(), { capture: true, passive: true });
document.addEventListener('visibilitychange', () => Pil.uyan());
addEventListener('pageshow', () => Pil.uyan());
{ const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Pil.adim(dt); return r; }; }
ACT.srd = v => { G.S.opt.srd = +v; G.save(1); UI.redraw(); };
