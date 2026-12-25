'use strict';
/* ==================== UYGULAMA KABUĞU: Android, iPhone, web ==================== */
/* Oyun dosyaları her yerde aynıdır; telefona özgü olan her şey burada durur. */
const Kab = window.Kabuk || null, APK = !!Kab, IOS = !APK && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)), EVDE = !APK && (navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches);
document.documentElement.classList.add(APK ? 'apk' : 'web'); if (EVDE) document.documentElement.classList.add('evde');
if (APK && !window.SITE) window.SITE = 'https://ayyapi3549.github.io/ulukayin/';
if (!APK && !window.SITE && location.protocol === 'https:') window.SITE = location.origin + location.pathname.replace(/index\.html$/, '');

if (APK) {
  /* Android uygulaması hep tam ekrandır; ekran yönünü Android çevirir. */
  Object.defineProperty(Tam, 'acik', { get: () => true }); Tam.ac = async () => true; Tam.gec = async () => { }; Tam.yon = () => Kab.yon(String(G.S?.opt?.yon || '')); document.body.classList.add('tamek'); Kab.yon(String(Net.local()?.opt?.yon || ''));
  /** Android geri tuşu: açık olanı kapatır, kapatacak bir şey yoksa 0 döner */
  window.geri = () => { if (!$('#egg').hidden) return 1; if (UI.cur) { const g = GERI[UI.cur]; g ? UI.open(g) : UI.close(); return 1; } if (!$('#dlg').hidden) { UI.dlgClose(); return 1; } if (!$('#cf').hidden) { UI.chatOpen(0); return 1; } if ($('#menu').classList.contains('open')) { UI.menu(0); return 1; } return Secim.geri(); };
} else {
  /* ---- ana ekrana ekleme ---- */
  if (EVDE) { Object.defineProperty(Tam, 'acik', { get: () => true }); Tam.gec = async () => { }; document.body.classList.add('tamek'); }
  if ('serviceWorker' in navigator && window.isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { })); navigator.storage?.persist?.().catch?.(() => { });
  /* iPhone döndürülünce ölçüyü geç bildirir; birkaç kez yeniden bakılır */
  const olc = () => { for (const t of [60, 350, 900]) setTimeout(() => dispatchEvent(new Event('olcu')), t); }; addEventListener('orientationchange', olc); addEventListener('olcu', () => { try { Main.resize?.(); } catch (e) { /* oyun henüz açılmadı */ } }); olc();
  /* oyun sürerken ekran sönmesin; sekme arkaya geçince telefon kendisi bırakır */
  const uyan = { k: null, async iste() { if (this.k || document.hidden || !G.started || !navigator.wakeLock) return; try { const k = this.k = await navigator.wakeLock.request('screen'); k.addEventListener('release', () => { if (this.k === k) this.k = null; }); } catch (e) { this.k = null; } } }; document.addEventListener('visibilitychange', () => uyan.iste()); document.addEventListener('pointerup', () => uyan.iste(), { passive: true });
  /* iki parmakla büyütme ve uzun basınca çıkan menü oyunu bozmasın */
  for (const o of ['gesturestart', 'gesturechange', 'contextmenu']) document.addEventListener(o, e => e.preventDefault(), { passive: false });
}
const Kur = {
  p: null, get gerek() { return !APK && !EVDE; }, get var() { return this.gerek && (IOS || !!this.p); },
  async ac() { if (this.p) { const p = this.p; this.p = null; p.prompt(); const r = await p.userChoice.catch(() => null); if (r?.outcome === 'accepted') this.serit(0); return; } UI.open('tamek'); },
  /** açılışta küçük şerit: tam ekran için ana ekrana ekle */
  serit(v) { const T = $('#title'); let e = $('#kurs'); if (!v || !this.var || !T || T.hidden) { e?.remove(); return; } if (e) return; e = document.createElement('button'); e.id = 'kurs'; e.innerHTML = `${_t('741kuw2', '<b>Tam ekran oyna</b>')}<span>${this.p ? _t('5g1j8u2', 'Telefonuna kur') : _t('lxo8e68', 'Ana ekrana ekle')}</span>`; e.onclick = () => this.ac(); document.body.append(e); }
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); Kur.p = e; Kur.serit(1); }); addEventListener('appinstalled', () => Kur.serit(0));
if (!APK) {
  PAN.tamek.body = () => IOS ? `<p>${_t('h364sm8', 'iPhone’da oyun, ana ekrana eklenince adres çubuğu olmadan, tam ekran açılır.')}</p><ol class="adim"><li>${_t('77uuupa', 'Bu sayfayı <b>Safari</b>’de aç ve alttaki <b>Paylaş</b> simgesine dokun. Simge görünmüyorsa önce üç noktaya dokun.')}</li><li>${_t('7i2eagg', 'Listeyi kaydırıp <b>Ana Ekrana Ekle</b>’yi seç, sonra <b>Ekle</b>’ye dokun.')}</li><li>${_t('34a1co4', 'Oyunu ana ekrandaki <b>Ulukayın</b> simgesinden aç.')}</li></ol><p class="note">${_t('mkglb8z', 'Ana ekrandaki oyun, kahramanı Safari’den ayrı saklar. Burada bir kahramanın varsa önce Ayarlar’daki <b>Kahramanını taşı</b> sayfasından kod al.')}</p>` : `<ol class="adim"><li>${_t('qe2csl4', 'Tarayıcının menüsünü aç (üç nokta).')}</li><li>${_t('syufj67', '<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>’yi seç.')}</li><li>${_t('34a1co4', 'Oyunu ana ekrandaki <b>Ulukayın</b> simgesinden aç.')}</li></ol>`;
  addEventListener('DOMContentLoaded', () => { const ac = Title.open, git = Title.go; Title.open = function (...a) { const r = ac.apply(this, a); setTimeout(() => Kur.serit(1), 400); return r; }; Title.go = function (...a) { Kur.serit(0); return git.apply(this, a); }; });
}

/* ---- Dostlar: dünya seçimi ve çağrı ---- */
const DURUM = { baglaniyor: [_t('qn0tzht', 'Bağlanıyor'), _t('fxr7b9x', 'Dünya açılıyor. Uzun sürerse internetini denetle; oyun bu arada sürer.')], acik: [_t('lziupu', 'Çevrimiçi'), _t('epevfod', 'Android, iPhone ve tarayıcıdan aynı dünyayı seçen herkes burada buluşur.')], hata: [_t('dtvrivw', 'Bağlanamadı'), _t('n9mkpzf', 'Bu tarayıcı ortak dünyayı açamıyor. Tarayıcını güncelle ya da başka bir tarayıcı dene.')] };
const eskiDost = PAN.dost.body, eskiAyar = PAN.ayar.body;
PAN.dost.body = function (...a) {
  const h = eskiDost.apply(this, a); if (a[0]?.tab !== 'dunya') return h; const d = DURUM[Ortak.durum], i = h.indexOf('<h3>Şu an dünyada</h3>'), o = Ortak.ozel, k = Ortak.kod;
  const ust = `<p><b>${o ? _t('sz3ii82', 'Özel dünya {0}', k) : Ortak.ad}: ${d[0]}.</b> ${d[1]}</p><div class="row"><button class="btn gold" data-a="cagir">${_t('i8c8pqj', 'Dostunu çağır')}</button>${APK ? `<button class="btn sec" data-a="oyungonder">${_t('zf8ocrw', 'Uygulamayı gönder')}</button>` : Kur.gerek ? `<button class="btn sec" data-a="telkur">${_t('tvll945', 'Telefona kur')}</button>` : ''}</div><h3>${_t('esvo7fb', 'Dünyan')}</h3><div class="sug tur" role="group" aria-label="${_t('whryb05', 'Dünya')}">${['D1', 'D2', 'D3'].map(x => `<button data-a="dunya" data-v="${x}" aria-pressed="${k === x}">${_t('iapnxiz', 'Dünya {0}', x[1])}</button>`).join('')}${o ? `<button aria-pressed="true" data-a="cagir">${k}</button>` : `<button data-a="dunyakur" aria-pressed="false">${_t('gtuy2qs', 'Özel dünya kur')}</button>`}</div><form class="nform kform"><input maxlength="20" placeholder="${_t('25y8oa0', 'Dostunun dünya kodu')}" aria-label="${_t('25y8oa0', 'Dostunun dünya kodu')}" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="btn sec">${_t('0qk6zoh', 'Dünyaya gir')}</button></form>${o ? `<p class="note">${_t('anrwqu4', 'Bu dünyaya yalnız kodu bilenler girer.')}</p>` : ''}`; return G.others.size ? `${h.slice(i)}<h3>${_t('5yw5nhl', 'Bağlantı')}</h3>${ust}` : ust + h.slice(i);
};
const dostAfter = PAN.dost.after; PAN.dost.after = function (U_, b) { dostAfter?.call(this, U_, b); const f = $('.kform', b); if (f) f.onsubmit = e => { e.preventDefault(); const k = Ortak.temizKod($('input', f).value.replace(/^\s*dünya\s*/i, m => /\d/.test(f.elements[0].value) && f.elements[0].value.trim().length < 9 ? 'D' : m)); if (k.length < 2) { UI.toast(_t('gmicv17', 'Dostunun gönderdiği kodu yaz')); return; } ACT.dunya(k); }; };
PAN.ayar.body = function (...a) {
  let h = eskiAyar.apply(this, a).replace(/İlerlemen hesabına kaydediliyor;[^<]*?sürer\.|İlerlemen bu cihaza kaydediliyor\./, APK ? _t('pa7tg0q', 'İlerlemen bu telefona kaydediliyor. Uygulamayı silersen kahramanın da gider; önce başka cihaza taşı.') : _t('l8yefc9', 'İlerlemen bu tarayıcıya kaydediliyor. Site verilerini silersen kahramanın da gider; önce başka cihaza taşı.'));
  return Kur.gerek ? h.replace('<h3>Başka cihazda oyna</h3>', `<h3>${_t('957sgxo', 'Tam ekran')}</h3><p class="note">${_t('0ts8m42', 'Oyunu telefonunun ana ekranına ekle.')}</p><div class="row"><button class="btn sec" data-a="telkur">${_t('tvll945', 'Telefona kur')}</button></div>$&`) : h;
};

/* ---- kahramanı kodla taşıma ---- */
PAN.tasi.canli = U_ => { const s = U_.st; return `<h3>${_t('mbfx0xu', 'Öteki cihaza gönder')}</h3>${s.kod ? `<p>${_t('v8y5llx', 'Öteki cihazda bu sayfayı aç ve kodu yaz. Kod 10 dakika geçerli, bu sayfa açık kalsın.')}</p><p class="kod">${s.kod}</p>` : `<p>${_t('cq9gz4h', 'Öteki cihaza yazacağın 8 harflik bir kod verir.')}</p><div class="row"><button class="btn gold" data-a="tasikod">${_t('thljizm', 'Kod al')}</button></div>`}<h3>${_t('2oevhbx', 'Öteki cihazdan al')}</h3><form class="nform tform"><input maxlength="12" placeholder="${_t('71eygy4', '8 harflik kod')}" aria-label="${_t('u4k4lad', 'Taşıma kodu')}" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="btn" ${s.ara ? 'disabled' : ''}>${s.ara ? _t('bawugco', 'Aranıyor…') : _t('ncf367w', 'Kahramanı getir')}</button></form>`; };
const tasAfter = PAN.tasi.after; PAN.tasi.after = function (U_, b) { tasAfter?.call(this, U_, b); const f = $('.tform', b); if (f) f.onsubmit = async e => { e.preventDefault(); const k = Ortak.temizKod($('input', f).value); if (k.length !== 8) { UI.toast(_t('3i282wc', 'Kod 8 harf olmalı')); return; } if (Ortak.durum !== 'acik') { UI.toast(_t('saan650', 'Önce internete bağlan'), 'warn'); return; } U_.st.ara = 1; UI.redraw(); try { const y = await Ortak.tasiAl(k), S = await Tasi.oku(y); if (!S) throw 0; U_.st.S = S; } catch (x) { UI.toast(_t('8rjztlj', 'Kod bulunamadı. Öteki cihazda sayfa açık mı?'), 'warn'); } U_.st.ara = 0; if (UI.cur === 'tasi') UI.redraw(); }; };

Object.assign(ACT, {
  oyungonder() { Kab.oyunuGonder(); }, telkur() { Kur.ac(); }, dunyakur() { ACT.dunya(Ortak.yeniKod()); },
  async dunya(k) { if (!(await Ortak.gec(k))) return; UI.toast(Ortak.ozel ? _t('9m27u6m', 'Özel dünyan: {0}', Ortak.kod) : _t('fa4c5df', '{0} açıldı', Ortak.ad), 'good'); G.lbT = 0; UI.dirty = 1; if (UI.cur === 'dost') UI.redraw(); },
  async cagir() {
    const y = _t('scpmqcq', 'Ulukayın’da {0} gel. {1}', Ortak.ozel ? _t('xzrgy98', 'özel dünyama') : Ortak.ad + '’e', window.SITE ? _t('xrv5utu', 'Dokun, yanıma düş: {0}?dunya={1}', SITE, Ortak.kod) : Ortak.ozel ? _t('h6nfvmn', 'Oyunda Menü, Dostlar sayfasına bu kodu yaz: {0}', Ortak.kod) : _t('5ya2w4w', 'Oyunda Menü, Dostlar sayfasından {0}’i seç.', Ortak.ad));
    if (APK) { Kab.yaziGonder(y); return; } if (navigator.share) { try { await navigator.share({ text: y }); return; } catch (e) { if (e?.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(y); UI.toast(_t('gssjslw', 'Çağrı kopyalandı, dostuna yapıştır'), 'good'); } catch (e) { UI.toast(Ortak.ozel ? _t('4hk1bxp', 'Dünyanın kodu: {0}', Ortak.kod) : _t('4l9wd8n', 'Dostun {0}’i seçsin', Ortak.ad)); }
  },
  async tasikod(v, U_) { if (Ortak.durum !== 'acik') { UI.toast(_t('saan650', 'Önce internete bağlan'), 'warn'); return; } G.save(1); const y = await Tasi.yaz(); U_.st.kod = await Ortak.tasiVer(() => y, () => { U_.st.kod = 0; UI.toast(_t('cv49o6a', 'Kahramanın öteki cihaza geçti'), 'good'); if (UI.cur === 'tasi') UI.redraw(); }); UI.redraw(); }
});
Ortak.cc.push(() => { if (UI.cur === 'dost' && document.activeElement?.tagName !== 'INPUT') UI.redraw(); });

/* ---- iPhone'da ana ekrandan açılınca Safari sayfayı bazen saat çubuğu kadar kısa ölçer ve altta boş bir şerit kalır.
   Şerit varsa sayfa ekranın gerçek boyuna uzatılır; bütün katmanlar gövdeye bağlandığı için birlikte uzar. ---- */
const Boy = {
  s: 0,
  /** kısa kalan nokta; klavye açıkken ya da ölçü başka bir nedenle farklıysa dokunmaz */
  bak() {
    if (!IOS || !EVDE) return; const a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName)) return;
    const H = Math.min(screen.width, screen.height), h = innerWidth > innerHeight ? H : Math.max(screen.width, screen.height), e = document.documentElement, k = h - e.clientHeight;
    /* bir kez uzatıldıysa ölçü düzelse bile öyle kalır, gidip gelmez */
    const s = k < 90 && (k > 14 || (this.s === h && k > -3)) ? h : 0;
    if (s === this.s) return; this.s = s; e.classList.toggle('uzun', !!s); e.style.setProperty('--boy', s + 'px'); dispatchEvent(new Event('resize'));
  }
};
if (IOS && EVDE) { const b = () => Boy.bak(); for (const n of ['resize', 'pageshow', 'orientationchange']) addEventListener(n, () => { b(); setTimeout(b, 350); }); document.addEventListener('visibilitychange', () => document.hidden || setTimeout(b, 200)); document.addEventListener('focusout', () => setTimeout(b, 500)); addEventListener('DOMContentLoaded', b); setTimeout(b, 1200); }
