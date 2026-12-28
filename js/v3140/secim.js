'use strict';
/* ==================== KARAKTER SEÇİMİ ==================== */
/* Oynanan kahraman Net.yer'de durur. Ötekiler rafta bekler; seçilince yer değiştirirler. */
const Secim = {
  YER: 'ulukayin2.raf', EN: 4,
  oku() { try { const L = JSON.parse(GecisKaydi.oku(this.YER) || '[]'); return Array.isArray(L) ? L.map(q => Main.fix(Net.eskiV1(q))).filter(q => q && q.kim) : []; } catch (e) { return []; } },
  yaz(L) { GecisKaydi.rafYaz(this.YER, L); },
  /** rafta bekleyenler; oynanan kahraman ikinci kez görünmez */
  raf(S) { return Net.gm ? [] : this.oku().filter((q, i, A) => q.kim !== S?.kim && A.findIndex(w => w.kim === q.kim) === i); },
  /** a kahramanı b'nin yerine geçer: buluttaki eski kayıt seçimi geri çevirmesin */
  yerine(a, b) { a.rp = [].concat(a.rp || []).filter(k => k !== b.kim && k !== a.kim).concat(b.kim).slice(-8); b.rp = [].concat(b.rp || []).filter(k => k !== a.kim); },
  /** Raf ile ana kayıt eşleştiğinde yinelenen kopyayı temizle. Kota yetmiyorsa rafta kalsın. */
  etkin(q, kalan) {
    if (!Net.yaz(q, true)) return false;
    if (Net.ydk) try { this.yaz(kalan); } catch (e) { /* raf() etkin kahramanı gizler. */ }
    return true;
  },
  /** Açılışta oynanan kahraman yoksa raftan son oynananı öne al. */
  acilis(S) {
    if (S || Net.gm) return S;
    const L = this.raf(null).sort((a, b) => (b.seen || 0) - (a.seen || 0));
    if (!L.length) return S;
    const q = L.shift(); q.seen = Date.now();
    if (!this.etkin(q, L)) UI.toast(_t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç'), 'warn');
    return q;
  },
  /** Önce iki kahramanı da rafa yaz, ardından seçileni etkinleştir. */
  sec(kim) {
    const a = Title.S, L = this.raf(a), q = L.find(k => k.kim === kim);
    if (!q || !a) return;
    const once = { ...a }; this.yerine(q, once); q.seen = Date.now();
    try {
      this.yaz([once, ...L]);
      if (!this.etkin(q, [once, ...L.filter(k => k !== q)].slice(0, this.EN))) throw Error('kayıt');
    } catch (e) { UI.toast(_t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç'), 'warn'); return; }
    Title.o_ = null; Snd.fx('equip'); Title.open(q);
  },
  /** yeni kahraman yola çıkarken şimdiki rafa kalkar */
  yeni(N) { const a = this.bek; this.bek = null; if (!a || Net.gm) return 1; this.yerine(N, a); try { this.yaz([a, ...this.raf(a)].slice(0, this.EN)); return 1; } catch (e) { UI.toast(_t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç'), 'warn'); this.bek = a; return 0; } },
  /** Yarım kalmış bir seçimde etkin kahraman rafta da bulunabilir. Diğer kayıtları olduğu gibi bırak. */
  raftanCikar(kim) {
    if (Net.gm) return;
    const L = Net.coz(localStorage.getItem(this.YER));
    if (!Array.isArray(L)) return;
    const kalan = L.filter(q => !Net.eskiV1(q) || (q.kim ?? 'ilk') !== kim);
    if (kalan.length !== L.length) this.yaz(kalan);
  },
  sifir(kim) {
    try { this.raftanCikar(kim); return Net.silYer(); } catch (e) { return false; }
  },
  sil() {
    const a = Title.S;
    if (!a) return;
    const L = this.raf(a), q = L[0];
    try {
      if (!GecisKaydi.guncel(Net.yer)) return GecisKaydi.dur(1);
      localStorage.setItem('ulukayin2.onceki', JSON.stringify(a));
    } catch (e) { /* yedek için yer yok */ }
    try {
      /* Önceki geçiş yarıda kaldıysa etkin kahramanın raftaki kopyasını da çıkar. */
      this.raftanCikar(a.kim);
      if (q) {
        this.yerine(q, { ...a }); q.seen = Date.now();
        if (!this.etkin(q, L.slice(1))) throw Error('kayıt');
      } else {
        if (!Net.silYer()) throw Error('kayıt');
        Title.rp = [].concat(a.rp || [], a.kim).slice(-8);
      }
    } catch (e) { UI.toast(_t('fkikek4', 'Kayıt yazılamadı, telefonda yer aç'), 'warn'); return; }
    Title.o_ = null; Title.open(q || null); Net.sildi?.(a.kim); UI.toast(_t('ueugd45', '{0} silindi', a.name));
  },
  yuz(S) { const g = Title.gor(S); return g ? Icon.hero(g.l, g.w) : Icon.hero({ cls: S.cls, body: S.body, dye: S.dye, skin: S.skin, hair: S.hair, yz: Cehre.kod(S), tier: 2 }); },
  kart(S) {
    const L = this.raf(S), n = L.length + 1; let h = `<div class="card make back"><div class="cont"><img alt="" src="${this.yuz(S)}"><div><b>${esc(S.name)}</b>${titleOf(S.lvl)}<span class="svy">${_t('o178b15', '{0}. seviye {1}', S.sv || sev(S.lvl), CLS[S.cls].ad)}</span></div></div>`;
    if (!Net.gm) h += `<div class="kahl" role="group" aria-label="${_t('nz2wyao', 'Kahramanların')}">${[S, ...L].map((q, i) => `<button data-k="${i ? esc(q.kim) : ''}" aria-pressed="${!i}"><img alt="" src="${this.yuz(q)}"><b>${esc(q.name)}</b><small>${q.sv || sev(q.lvl)}</small></button>`).join('')}${n < this.EN ? `<button class="yeni" data-k="+"><i>${ic('arti')}</i>${_t('5dyy5x3', '<b>Yeni</b>')}<small>${_t('b9w8yso', 'kahraman')}</small></button>` : ''}</div>`;
    return `${h}<button class="btn gold go">${_t('x7qg7vj', 'Oyuna gir')}</button>${Net.gm ? '' : `<button class="silk">${_t('ytqyiuw', 'Bu kahramanı sil')}</button>`}</div>`;
  },
  bagla(T, S) {
    $('.go', T).onclick = () => Title.go(S); const K = $('.kahl', T), s = $('.silk', T); if (K) K.onclick = e => { const b = e.target.closest('button'); if (!b || Title.gone) return; if (b.dataset.k === '+') { this.bek = S; Title.o_ = null; Title.rp = [].concat(S.rp || [], S.kim).slice(-8); Title.open(null); } else if (b.dataset.k) this.sec(b.dataset.k); else Title.act(); };
    if (s) s.onclick = () => { if (!s.dataset.ok) { s.dataset.ok = 1; s.classList.add('red'); s.textContent = _t('6r1gft7', 'Emin misin? {0} silinir', S.name); setTimeout(() => { if (s.isConnected) { delete s.dataset.ok; s.classList.remove('red'); s.textContent = _t('ytqyiuw', 'Bu kahramanı sil'); } }, 5000); return; } this.sil(); };
    /* yüz resimleri modeller yüklendikçe gelir */ clearInterval(this.ti); let k = 0; this.ti = setInterval(() => { if (!T.isConnected || T.hidden || Title.S !== S || ++k > 40) { clearInterval(this.ti); return; } const L = [S, ...this.raf(S)]; $$('.kahl button:not(.yeni) img', T).forEach((m, i) => { const u = L[i] && this.yuz(L[i]); if (u && m.src !== u) m.src = u; }); const m = $('.cont img', T), u = this.yuz(S); if (m && m.src !== u) m.src = u; }, 500);
  },
  /** yeni kahraman ekranından geri */
  vazgec() { const a = this.bek; if (!a) return 0; this.bek = null; Title.o_ = null; Title.rp = null; Title.open(a); return 1; },
  /** oyundan karakter seçimine dön */
  don() { if (this.git || !GecisKaydi.kaydet()) return; this.git = 1; Rn.black_ = 1; Snd.vol?.(0, 0); setTimeout(() => { G.started = false; location.reload(); }, 420); },
  sor() {
    let e = $('#cikk'); if (e) { this.don(); return; } e = document.createElement('div'); e.id = 'cikk'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', _t('ryp88ks', 'Oyundan çık')); e.innerHTML = `<div>${_t('gh5p3q1', '<b>Karakter seçimine dönülsün mü?</b>')}<p>${_t('pzh1isc', 'Yolculuğun kaydedilir.')}</p><button class="btn gold" data-c="1">${_t('114omrm', 'Karakter seçimi')}</button><button class="btn sec" data-c="0">${_t('xqrwlop', 'Oyunda kal')}</button></div>`; e.onclick = v => { const b = v.target.closest('[data-c]'); if (b?.dataset.c === '1') this.don(); else if (b || v.target === e) e.remove(); }; document.body.append(e);
  }
};
GL.arti ||= '<path d="M12 4v16M4 12h16" class="l"/>';
ACT.secim = () => { UI.close(); Secim.sor(); };
SYF.push({ k: 'secim', b: 'arm', ad: _t('jla1joh', 'Karakterler'), ic: 'man', r: 35, a: 'secim', s: [['ayar', 'secim']], c: () => Net.gm ? _t('fqb1r53', 'GM kahramanı') : _t('mts059f', 'Seç, değiştir, yenisini yap') });
/** Android'in geri tuşu: açık olanı kapatır; kapatacak bir şey yoksa oyundan değil, kahramandan çıkar */
Secim.geri = () => { if (Foto.on) { $('#fotr').hidden ? Foto.kapat() : Foto.r_yeni(); return 1; } if (!G.started) return Title.gone ? 1 : Secim.vazgec(); if (UI.cur) { UI.close(); return 1; } Secim.sor(); return 1; };
window.geri ||= Secim.geri;
