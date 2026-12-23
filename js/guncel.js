'use strict';
/* ==================== OYUN İÇİNDEN GÜNCELLEME ==================== */
/* Android: yeni dosyaları uygulama indirir ve doğrular. Tarayıcı ve iPhone: dosyaları servis işçisi yeniler.
   js/surum.js bu sürümün numarasını, adresteki surum.json en yenisini söyler. */
const Guncel = {
  s: null, d: '', in_: 0, top: 0, an: -1e9, sor: 0, elle: 0, son: 0, ben: (() => { try { const j = APK && JSON.parse(Kab.surum()); return j && j.n ? j : BU_SURUM; } catch (e) { return BU_SURUM; } })(),
  /** elle: oyuncu düğmeye bastı, sonuç ne olursa olsun söylenir */
  bak(elle) {
    if (this.d === 'iniyor') return; const t = performance.now(); if (!elle && t - this.an < 600000) return; this.an = t; this.elle = elle ? 1 : 0; if (elle) this.yaz('bakiyor');
    if (APK) { try { Kab.denetle(); } catch (e) { this.geldi(0); } return; } if (!('serviceWorker' in navigator)) { this.geldi(null); return; }
    fetch('surum.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()).then(j => this.geldi(j.n > this.ben.n ? { n: j.n, ad: j.ad, yeni: j.yeni, boy: 0 } : null)).catch(() => this.geldi(0));
  },
  /** bilgi: yeni sürüm | null: en yenisi bu | 0: internete ulaşılamadı */
  geldi(b) {
    if (b && Number.isInteger(b.n) && b.n > this.ben.n) { const ilk = !this.s || this.s.n !== b.n; this.s = { n: b.n, ad: String(b.ad || b.n).slice(0, 12), yeni: (Array.isArray(b.yeni) ? b.yeni : []).slice(0, 8).map(x => String(x).slice(0, 160)), boy: +b.boy || 0, kabuk: !!b.kabuk }; this.yaz('hazir'); this.serit(); if (ilk && !G.started && !$('#title').hidden) this.ac(); }
    else this.yaz(b === 0 ? (this.elle ? 'yok_ag' : this.s ? 'hazir' : '') : (this.elle ? 'guncel' : '')); this.elle = 0;
  },
  yaz(d) { this.d = d; if (UI.cur === 'guncel') UI.redraw(); else if (UI.cur === 'ayar' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) UI.redraw(); },
  ac() { this.serit(0); if (G.pl) UI.open('guncel'); else { let e = $('#gunp'); if (e) return; e = document.createElement('div'); e.id = 'gunp'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Güncelleme'); document.body.append(e); this.ciz(); } },
  /** başlık ekranında oyun daha kurulmadıysa kendi küçük penceresi */
  ciz() { const e = $('#gunp'); if (!e) return; e.innerHTML = `<div class="gk"><h2>Güncelleme</h2>${this.govde()}</div>`; e.onclick = q => { const b = q.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a]?.(b.dataset.v); }; },
  /** oyun sürerken savaşı bölmeyen küçük düğme */
  serit(v = 1) { let e = $('#guns'); if (!v || !this.s || !G.started) { e?.remove(); return; } if (e) return; e = document.createElement('button'); e.id = 'guns'; e.type = 'button'; e.innerHTML = '<b>Güncelleme hazır</b><span>Dokun, yenile</span>'; e.onclick = () => this.ac(); $('#hud').append(e); },
  mb: b => b > 1048576 ? (b / 1048576).toFixed(b > 10485760 ? 0 : 1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB',
  govde() {
    const s = this.s, d = this.d; if (!s) return `<p>${d === 'bakiyor' ? 'Bakılıyor…' : d === 'yok_ag' ? 'İnternete ulaşılamadı. Bağlantını denetleyip yeniden dene.' : `Oyunun en yeni sürümü sende: <b>${esc(this.ben.ad)}</b>.`}</p><div class="row"><button class="btn sec" data-a="gunbak" ${d === 'bakiyor' ? 'disabled' : ''}>Yeniden denetle</button></div>`;
    const ust = `<p><b>Sürüm ${esc(s.ad)} hazır.</b> Sende ${esc(this.ben.ad)} var.</p>${s.yeni.length ? `<ul class="gunl">${s.yeni.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
    if (s.kabuk) return ust + '<p>Bu sürüm için uygulamanın kendisi de yenilenmeli. Yeni APK’yı bir kez üstüne kur, kahramanın yerinde kalır.</p><div class="row"><button class="btn sec" data-a="gunsonra">Kapat</button></div>';
    if (d === 'iniyor') { const o = this.top ? Math.min(1, this.in_ / this.top) : 0; return ust + `<div class="gunb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(o * 100)}"><i style="width:${(o * 100).toFixed(1)}%"></i></div><p class="gunt">${this.top ? `${this.mb(this.in_)} / ${this.mb(this.top)}` : 'Hazırlanıyor…'}</p><p class="note">Bitince oyun kendiliğinden yeniden açılır. Uygulamayı kapatma.</p>`; }
    const h = { hata_ag: 'İndirme yarıda kaldı. İnenler saklandı, yeniden deneyince kaldığı yerden sürer.', hata_yer: 'Telefonda yer kalmadı. Biraz yer açıp yeniden dene.' }[d];
    return ust + (h ? `<p class="gunh">${h}</p>` : '') + `<p class="note">${s.boy ? `İnecek: ${this.mb(s.boy)}. ` : ''}Kahramanın ve eşyaların yerinde kalır.</p><div class="row"><button class="btn gold" data-a="guncelle">${h ? 'Yeniden dene' : 'Güncelle'}</button><button class="btn sec" data-a="gunsonra">Sonra</button></div>`;
  },
  async guncelle() {
    if (this.d === 'iniyor') return; if (G.combat > 2.5 && G.started) { UI.toast('Önce savaşı bitir'); return; } G.save(1); this.in_ = this.top = 0; this.yaz('iniyor'); this.ciz(); if (APK) { try { Kab.guncelle(); } catch (e) { this.bitti('ag'); } return; }
    try {
      const r = await navigator.serviceWorker.getRegistration(); if (!r) { location.reload(); return; } let dondu = 0; const don = () => { if (!dondu) { dondu = 1; location.reload(); } }; navigator.serviceWorker.addEventListener('controllerchange', don); await r.update();
      const w = r.waiting || r.installing; if (!w) { if (r.active && !navigator.serviceWorker.controller) don(); throw 0; } const gec = () => w.postMessage('gec'); if (w.state === 'installed') gec(); else w.addEventListener('statechange', () => { if (w.state === 'installed') gec(); else if (w.state === 'redundant') this.bitti('ag'); }); setTimeout(() => { if (!dondu) this.bitti('ag'); }, 90000);
    } catch (e) { setTimeout(() => this.bitti('ag'), 300); }
  },
  bitti(h) { if (this.d !== 'iniyor') return; this.yaz(h === 'yer' ? 'hata_yer' : 'hata_ag'); this.ciz(); }
};
window.guncelGeldi = b => Guncel.geldi(b); window.guncelBitti = h => Guncel.bitti(h);
window.guncelIlerle = (i, t) => { Guncel.in_ = i; Guncel.top = t; const o = t ? Math.min(1, i / t) : 0; for (const b of $$('.gunb')) { b.firstElementChild.style.width = (o * 100).toFixed(1) + '%'; b.setAttribute('aria-valuenow', Math.round(o * 100)); } for (const b of $$('.gunt')) b.textContent = `${Guncel.mb(i)} / ${Guncel.mb(t)}`; };
PAN.guncel = { ad: 'Güncelleme', body: () => Guncel.govde() };
{ const e = PAN.ayar.body; PAN.ayar.body = function (...a) { const G_ = Guncel; return e.apply(this, a).replace('<h3>Yenilikler</h3>', `<h3>Sürüm ${esc(G_.ben.ad)}</h3><p class="note">${G_.s ? `Sürüm ${esc(G_.s.ad)} hazır.` : G_.d === 'bakiyor' ? 'Bakılıyor…' : G_.d === 'guncel' ? 'Oyunun en yeni sürümü sende.' : G_.d === 'yok_ag' ? 'İnternete ulaşılamadı.' : 'Yeni sürüm çıkınca oyun haber verir.'}</p><div class="row">${G_.s ? '<button class="btn gold" data-a="gunac">Güncelle</button>' : `<button class="btn sec" data-a="gunbak" ${G_.d === 'bakiyor' ? 'disabled' : ''}>Güncellemeyi denetle</button>`}</div>$&`); }; }
Object.assign(ACT, { guncelle() { Guncel.guncelle(); }, gunbak() { Guncel.bak(1); }, gunac() { Guncel.ac(); }, gunsonra() { $('#gunp')?.remove(); if (UI.cur === 'guncel') UI.close(); Guncel.serit(); } });
addEventListener('DOMContentLoaded', () => { const ac = Title.open; Title.open = function (...a) { const r = ac.apply(this, a); if (APK) try { Kab.saglam(); } catch (e) { /* eski kabuk */ } setTimeout(() => Guncel.bak(), 1500); return r; }; const git = Title.go; Title.go = function (...a) { $('#gunp')?.remove(); const r = git.apply(this, a); setTimeout(() => Guncel.serit(), 6000); return r; }; });
setInterval(() => { if (!document.hidden && Title.o_ !== undefined) Guncel.bak(); }, 1200000); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => Guncel.bak(), 2500); });
