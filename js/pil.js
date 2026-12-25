'use strict';
/* ==================== PİL: telefon ısınmasın, şarj çabuk bitmesin ==================== */
/* Ekrana 60 kare yalnız parmak ekrandayken ve sinematik anlarda çizilir. Oto avda, yolda, menüde ve dururken 30 kare yeter.
   Uzun süre dokunulmazsa uzak ayrıntı ve çözünürlük biraz kısılır, üç dakikadan sonra saniyede 20 kare çizilir.
   Ekran kendiliğinden kararmaz: serin mod yalnız oyuncu ayarlardan isterse açılır. Parmak değince her şey eski hâline döner. */
const Pil = {
  son: performance.now(), hd: 60, din: 0, z: 0,
  /** iki kare arasında geçmesi gereken en az süre (ms). 60'ın payı 90, 120 ve 144 hertz ekranlarda fazla kare çizilmesini de önler */
  ara(t) {
    const k = Rn.kare, d = Onar.on || Serin.on || this.din > 2 && !Sahne.on && !Son.on && !Cine.on && !UI.cur ? 21 : k ? k : !DOKUN || Sahne.on || Son.on || Cine.on || (Input.pts.size || Input.on || t - this.son < 1800) && !UI.cur && !G.dialog ? 60 : 30;
    if (d !== this.hd) { this.hd = d; Uyum.gec(1000 / d); } return d === 60 ? 14.6 : d === 30 ? 30 : 47;
  },
  dokun() { this.son = performance.now(); if (this.din) this.dinle(0); },
  /** 1: uzak ayrıntı bir basamak iner · 2: sahne çözünürlüğü de iner · 3: saniyede 20 kare */
  dinle(v) { if (v === this.din) return; this.din = v; document.body.classList.toggle('din', v > 0); Uyum.uygula(); },
  adim(dt) {
    if ((this.z -= dt) > 0) return; this.z = 1; if (!DOKUN || !G.started || Rn.kare === 60) { if (this.din) this.dinle(0); return; }
    const n = (performance.now() - this.son) / 1000; this.dinle(n > 180 && G.auto ? 3 : n > 40 ? 2 : n > 12 ? 1 : 0);
  },
  /** dokunmadan otoda geçen süre dolunca serin moda geçer; kart yanıtlanmazsa kendiliğinden */
  sure: () => G.S.opt.srd || 0,
  sor() { const kal = () => { Serin.el = performance.now() + 6e5 - Pil.sure() * 6e4; }; Cagri.ac({ k: 'srn', ad: _t('0hyy0u8', 'Telefonun dinlensin mi?'), s: _t('lnrnz8v', 'Bir süredir dokunmadın. Ekran kararır, kahramanın avlanmayı sürdürür.'), ev: _t('tou3sv6', 'Serin moda geç'), ha: _t('xns2gue', 'Ekran açık kalsın'), t: 15, evet: () => Serin.ac(), sure: () => { if (G.auto && !UI.mesgul()) Serin.ac(); else kal(); }, hayir: kal }); }
};
for (const o of ['pointerdown', 'touchmove', 'wheel', 'keydown']) addEventListener(o, () => Pil.dokun(), { capture: true, passive: true });
{ const st = G.step; G.step = function (dt) { const r = st.call(this, dt); Pil.adim(dt); return r; }; }
ACT.srd = v => { G.S.opt.srd = +v; G.save(1); UI.redraw(); };
