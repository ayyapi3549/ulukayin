'use strict';
/* ==================== DOLAP: bütün kostümler, kanatlar, auralar, izler, binekler ==================== */
/* Sende olan da olmayan da burada durur; hepsi üstünde denenir. Deneme (s.dn) kaydı değiştirmez. */
const DTUR = [['kost', _t('121yje1', 'Kostüm')], ['kanat', _t('6cbyoyi', 'Kanat')], ['aura', _t('wtkcecc', 'Aura')], ['iz', _t('m625s4u', 'Silah izi')], ['binek', _t('p6xq640', 'Binek')], ['boya', _t('n3q6kb2', 'Boya')]];
/** destanda armağan gelen ilk kanat */
const BKAN = ['#ffb23e', '#fff6e6', 0];
/** etkinlik tamgasıyla fiyat */
const TAMF = { kost: 900, aura: 300, iz: 200, binek: 1400, pet: 550 };
const Dolap = {
  bos: { kost: [_t('7mpras8', 'Kendi zırhın'), _t('h0ch9kt', 'Üstündeki eşyalar nasılsa öyle görünürsün.')], kanat: [_t('98uw6ri', 'Kanatsız'), _t('1pjtwhk', 'Sırtın boş kalır, süzülme yeteneğin sürer.')], aura: [_t('wggigc8', 'Aurasız'), _t('n5qb7y9', 'Ayağının altında halka dönmez.')], iz: [_t('niva9gj', 'Sade iz'), _t('9ygpg9i', 'Silahın sınıfının rengini bırakır.')] },
  /** şu an üstünde olan */
  ust(t) { const S = G.S, d = Dukkan.d; if (t === 'binek') return S.mount ? MOUNTS[S.mt || 0].k : ''; const k = d.tak[t]; if (k && Dukkan.var_(t, k)) return k; return t === 'kanat' && S.wing && S.wst !== 9 ? 'b0' : ''; },
  liste(t) {
    const S = G.S, L = []; if (t === 'binek') return MOUNTS.slice(0, YILB).map((m, i) => ({ k: m.k, i, ad: m.ad, sende: i ? S.mts.includes(i) : !!S.mount, s: m.s, o: BOZ[i] }));
    L.push({ k: '', ad: this.bos[t][0], s: this.bos[t][1], sende: 1 }); if (t === 'kanat') L.push({ k: 'b0', ad: _t('jsgzv9r', 'Bahar Kanadı'), c: BKAN, s: _t('2qg9ztn', 'Ulukayın’ın yuvasından düşen ilk kanat. Herkese armağan gelir.'), sende: !!S.wing, o: KOZ }); return L.concat(SUS[t].map(x => Object.assign({ sende: Dukkan.var_(t, x.k), dk: 1 }, x)));
  },
  /** nereden gelir */
  yol(t, k) {
    const z = sezon(), Y = []; if (t === 'binek') { const m = MOUNTS.find(m => m.k === k); if (m && !m.dk) return [m.n]; } if (k === 'b0') return [_t('rstjisy', '“Göğe binmek” görevini bitirince armağan gelir')]; if (t === 'kanat') return Gan.yol(k);
    const u = susOf(t, k), kz = u?.kz; if (kz) return [kz]; if (!u) return []; const V = { 'silah:tan': 8, 'aura:ay': 3, 'binek:karayel': 7, 'iz:altin': 7, 'kost:gok': 9 }[t + ':' + k]; const [A, B] = yolOdul(z.q), a = A.findIndex(r => r[0] === t && r[1] === k), b = B.findIndex(r => r[0] === t && r[1] === k); Y.push(_t('5wr69f5', '{0} tamga (etkinliklerden)', TAMF[t]), _t('ntjjd9b', '{0} Gök Akçe', fmt(u.f))); if (a >= 0) Y.push(_t('6fxv7vz', 'Sezon yolu, {0}. basamak', a + 1)); if (b >= 0) Y.push(_t('2nl5z6t', 'Altın yol, {0}. basamak', b + 1)); if (V) Y.push(_t('0flyuhg', 'VIP {0} armağanı', V)); return Y;
  },
  /** denenen görünüş */
  gorunus(s) {
    const p = JSON.parse(JSON.stringify(G.pl.p)), n = s.dn || {}; if ('kost' in n) { if (n.kost) p.l.cos = n.kost; else delete p.l.cos; Bas.uy(p.l); } if ('kanat' in n) { const k = n.kanat; p.wn = !k ? null : /^b\d$/.test(k) ? BKAN : susOf('kanat', k).c; } if ('aura' in n) p.au = n.aura || null; if ('iz' in n) p.iz = n.iz || null; if ('silah' in n) p.w = cleanW(Silah.giy(G.weaponG(), n.silah), G.S.cls); return p;
  },
  secili(U_) { const t = U_.tab, s = U_.st; return s['k_' + t] ?? this.ust(t); },
  tak(t, k) {
    const S = G.S, d = Dukkan.d; if (t === 'binek') { ACT.msec(MOUNTS.findIndex(m => m.k === k)); return; } if (t === 'kanat' && (!k || /^b\d$/.test(k))) { d.tak.kanat = null; S.wst = k ? 0 : 9; } else d.tak[t] = k || null; G.recalc(); G.save();
  },
  fark(t, k) { if (t === 'binek' || !k || /^b\d$/.test(k)) return null; return Guc.fark(t, k); }
};
/** başlık düğmesi: kostüm varsa kostümün başı ile kendi yüzü, yoksa zırhın başlığı */
const basDg = c => { if (c === 'nevruz') return ''; const k = c && TRG_[c] ? 'k' : 'z', a = Bas.mig(c); return `<button class="btn sec" data-a="basl" data-v="${k}${a ? 0 : 1}">${k === 'k' ? a ? _t('4l7hh95', 'Kendi yüzümü göster') : _t('v6bcw8k', 'Kostümün başını göster') : a ? _t('o6ytzq9', 'Başlığı gizle') : _t('klj2na5', 'Başlığı göster')}</button>`; };
PAN.dolap = {
  ad: _t('ej6g1uh', 'Dolap'), st: 1, tabs: DTUR,
  body(U_) {
    const t = U_.tab, s = U_.st, S = G.S;
    if (t === 'boya') return `<h3>${_t('hwcb19p', 'Kumaş boyası')}</h3><div class="look"><div>${DYE.map((c, i) => `<button class="sw" style="--c:${c}" data-a="boya" data-v="${i}" aria-label="${_t('yhkhf5f', 'Kumaş boyası {0}', i + 1)}" aria-pressed="${S.dye === i}"></button>`).join('')}</div></div><h3>${_t('dlw921a', 'Yüz ve saç')}</h3><div class="row"><button class="btn" data-a="aynaac">${_t('xmlcu1o', 'Aynaya bak')}</button></div><h3>${_t('hjsj755', 'Başlık')}</h3><div class="row">${basDg(Dukkan.sus().co)}</div><p class="note">${_t('22blpb3', 'Kumaş boyası kostümlerin rengini de değiştirir. Her kostümün altı rengi var.')}</p>`;
    const L = Dolap.liste(t), u = Dolap.ust(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k, x = L.find(q => q.k === k), n = L.filter(q => q.sende && q.k).length, m = L.filter(q => q.k).length, f = x.sende && k !== u || !x.sende ? Dolap.fark(t, k) : null, dn = s.dn && Object.keys(s.dn).some(q => s.dn[q] !== Dolap.ust(q));
    const sim = q => !q.k ? `<span class="gi" style="--c:#c8b49a">${ic({ kost: 'man', kanat: 'x', aura: 'x', iz: 'kilic', silah: 'kilic' }[t])}</span>` : t === 'binek' ? `<img alt="" src="${Icon.mob(q.k)}">` : susIc(t, q);
    return `<p class="note">${_t('rllj7ep', 'Bir parçaya dokun, üstünde gör. {0} / {1} parça sende.', n, m)}</p><div class="kart dol">${L.map(q => `<button data-a="dlsec" data-v="${q.k}" class="${q.k === k ? 'sel' : ''} ${q.sende ? '' : 'yok'}" aria-pressed="${q.k === k}">${Haber.dyn(U_).has(t + ':' + q.k) ? _t('0kn7jpt', '<em {0}>Yeni</em>', ` class="yn"`) : ''}${sim(q)}<b>${q.ad}</b><small class="${q.k === u ? 'ust' : ''}">${q.k === u ? _t('hcihxcr', 'Üstünde') : q.sende ? _t('f7yxqcu', 'Sende') : t === 'kanat' && KANK[q.k] ? _t('afllygy', '{0} / {1} telek', Gan.say(q.k), KANK[q.k].n) : _t('ri9jfm3', 'Sende yok')}</small></button>`).join('')}</div>
<div class="det"><h4>${x.ad}</h4><p>${x.s}</p>${x.dk ? Guc.kart(t, k) : x.o ? Guc.sat(x.o) : ''}${t === 'kanat' ? (k ? Cark.kart(x.c || BKAN) : '') + Gan.telekKart(k) : ''}${f && f[1] !== f[0] ? `<p class="gf">${_t('ps45ltf', 'Kuşanınca SG <b>{0}</b> → <b {1}>{2}</b>', Sg.yaz(f[0]), ` class="${f[1] > f[0] ? 'up' : ''}"`, Sg.yaz(f[1]))}</p>` : ''}${x.sende ? '' : `<h5>${_t('8mpy99f', 'Nasıl alınır')}</h5><ul>${Dolap.yol(t, k).map(y => `<li>${y}</li>`).join('')}</ul>`}<div class="row">${x.sende ? k === u ? `<span class="cost">${_t('i5u814n', 'Şu an üstünde')}</span>` : t === 'binek' && !S.mount ? `<span class="note">${_t('fuhfueo', 'Bineklere Tulpar geldikten sonra binebilirsin.')}</span>` : `<button class="btn" data-a="dltak">${t === 'binek' ? _t('kcta7v3', 'Bineğim olsun') : k ? _t('hznuppt', 'Kuşan') : _t('n64xynq', 'Seç')}</button>` : x.kz ? '' : x.dk || (t === 'binek' && x.i > 2) ? `<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${_t('4fieg1i', '{0} tamga ile al', TAMF[t])}</button><button class="btn sec" data-a="dukkana" data-v="${t}:${k}">${_t('wmqldz1', 'Dükkânda gör')}</button><span class="cost">${_t('0yloify', 'Sende {0} tamga', Etk.tamga)}</span>` : ''}</div></div>${dn ? `<div class="row"><button class="btn sec" data-a="dlsil">${_t('s2phipy', 'Denemeyi bırak')}</button><span class="note">${_t('cll3elu', 'Üstündekiler değişmedi, yalnız deniyorsun.')}</span></div>` : ''}`;
  },
  /** vitrinin altında: seçilenin katkısı ve düğmesi */
  alt(U_) {
    const t = U_.tab; if (t === 'boya') return ''; const L = Dolap.liste(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k, x = L.find(q => q.k === k), u = Dolap.ust(t), o = x.dk ? SOZ[t + ':' + k].o : x.o;
    return `<div class="alt">${o ? `<small>${Guc.kisa(o, 3)}</small>` : ''}${x.sende ? k === u ? `<span class="gf">${_t('hcihxcr', 'Üstünde')}</span>` : t === 'binek' && !G.S.mount ? '' : `<button class="btn" data-a="dltak">${t === 'binek' ? _t('kcta7v3', 'Bineğim olsun') : k ? _t('hznuppt', 'Kuşan') : _t('n64xynq', 'Seç')}</button>` : x.kz || !(x.dk || x.i > 2) ? '' : `<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${_t('q415bhj', '{0} tamga', TAMF[t])}</button>`}</div>`;
  },
  stage(U_) {
    const t = U_.tab, s = U_.st; if (t === 'binek') { const k = Dolap.secili(U_) || 'tulpar', i = Math.max(0, MOUNTS.findIndex(m => m.k === k)), m = MOUNTS[i]; return [Stage.mount(bnkK(m.k)), { h: 3.1, w: 3.4, c: m.c, yaw: .7 }, m.ad, m.ad]; }
    if (t === 'silah') { const k = Dolap.secili(U_), x = susOf('silah', k), w = Silah.giy(G.weaponG(), k); return [Stage.weapon(w), { h: 2.1, w: 1.5, c: x?.c[0] || '#e3b04b', yaw: 1.2 }, x?.ad || _t('hueag1y', 'Kendi silahın'), x?.ad || 'silah']; }
    const p = Dolap.gorunus(s), k = Dolap.secili(U_), x = SUS[t]?.find(q => q.k === k), c = t === 'iz' ? x?.c : x?.c?.[0]; return [Stage.hero(p, t === 'iz'), { h: t === 'kanat' ? 2.6 : 2.4, w: t === 'kanat' ? 2.6 : 1.8, c: c || '#e8b64e', yaw: t === 'kanat' ? PI + .5 : .35 }, x?.ad || G.S.name, x?.ad || G.S.name];
  }
};
Object.assign(ACT, {
  dlsec(v, U_) { const t = U_.tab, s = U_.st; s['k_' + t] = v; if (t !== 'binek') (s.dn = s.dn || {})[t] = v; UI.redraw(1); },
  dltak(v, U_) { const t = U_.tab, k = Dolap.secili(U_); Dolap.tak(t, k); if (U_.st.dn) delete U_.st.dn[t]; Snd.fx('open', .7); UI.redraw(1); Stage.fl = .5; },
  dlsil(v, U_) { U_.st.dn = null; for (const [t] of DTUR) delete U_.st['k_' + t]; UI.redraw(1); },
  dltamga(v, U_) { const t = U_.tab, k = Dolap.secili(U_), x = susOf(t, k); if (!x || x.kz || Dukkan.var_(t, k) || Etk.tamga < TAMF[t]) return; G.S.tm -= TAMF[t]; Dukkan.ver(t, k, 1); Snd.fx('rare'); UI.toast(_t('0lha0do', '{0} senin oldu', x.ad), 'good'); G.look(); G.save(1); UI.redraw(1); Stage.fl = .6; },
  dolaba(v) { UI.open('dolap'); if (v) { const b = $(`#panel .tabs [data-t="${v}"]`); b?.click(); } }
});

/* ==================== KAHRAMANI TAŞIMA ==================== */
/* Kayıt sıkıştırılıp düz yazıya çevrilir. Yazı kahramanın kendisidir: kim yapıştırırsa ondan sürer. */
const Tasi = {
  async yaz() { const S = Object.assign({}, G.S, { seen: Date.now() }), b = new TextEncoder().encode(JSON.stringify(S)), z = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); let s = ''; for (let i = 0; i < z.length; i += 8192) s += String.fromCharCode(...z.subarray(i, i + 8192)); return 'ULUK1.' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  async oku(t) { const m = String(t).replace(/\s+/g, '').match(/ULUK1\.([\w-]+)/); if (!m) return null; try { const s = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), z = Uint8Array.from(s, c => c.charCodeAt(0)); return this.denet(JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())); } catch (e) { return null; } },
  /** gelen kayıt oyunun beklediği biçimde mi */
  denet(d) { const S = d && typeof d === 'object' ? Main.fix(d) : null; if (!S || !Number.isFinite(S.lvl) || S.lvl < 1 || S.lvl > LVEN) return null; S.name = str(S.name, 16) || _t('rkru3nf', 'Yolcu'); return S; },
  /** gelen kahramanla sür: eskisi bir köşede saklanır */
  al(S) { const e = Net.local(); G.started = false; try { if (e) localStorage.setItem(Net.gm ? 'ulukayin2.gm.onceki' : 'ulukayin2.onceki', JSON.stringify(e)); S.rp = [].concat(S.rp || [], e?.kim && e.kim !== S.kim ? e.kim : []).slice(-8); S.seen = Date.now(); localStorage.setItem(Net.yer, JSON.stringify(S)); } catch (x) { UI.toast(_t('6chdia6', 'Kayıt yazılamadı'), 'warn'); G.started = true; return; } if (!Net.gm && Net.db && Net.uid && Net.canSync) Net.write(Net.path, S); UI.toast(_t('ll7ojgt', '{0} geldi, dünya yenileniyor', S.name), 'good'); setTimeout(() => location.reload(), 1100); }
};
PAN.tasi = {
  ad: _t('rnfzjs5', 'Kahramanını taşı'),
  body(U_) {
    const s = U_.st; if (s.S) { const q = s.S; return `<h3>${_t('abhxklk', 'Bu kahraman geldi')}</h3><div class="det"><h4>${esc(q.name)}</h4><p>${_t('o178b15', '{0}. seviye {1}', q.sv || sev(q.lvl), CLS[q.cls].ad)}</p></div><p>${_t('o6hl8ic', 'Onunla sürersen bu cihazdaki <b>{0}</b> ({1}. seviye) kenara kaldırılır.', esc(G.S.name), G.S.sv)}</p><div class="row"><button class="btn gold" data-a="tasur">${_t('e3el30b', 'Bu kahramanla sür')}</button><button class="btn sec" data-a="tasvaz">${_t('7cb6n8v', 'Vazgeç')}</button></div>`; }
    return `${this.canli ? this.canli(U_) : ''}<h3>${this.canli ? _t('54xl1yf', 'Yazıyla taşı') : _t('c1z7e7q', 'Bu cihazdan gönder')}</h3><p>${_t('dbskfip', 'Kahramanın bir yazıya dönüşür. Kendine gönder, öteki cihazda bu sayfaya yapıştır.')}</p><div class="row"><button class="btn sec" data-a="taskop">${_t('c66iajk', 'Kahramanı kopyala')}</button></div>${s.y ? `<textarea class="tasy" rows="3" readonly aria-label="${_t('sy3hxx1', 'Kahraman yazısı')}">${s.y}</textarea>` : ''}<h3>${this.canli ? _t('jh9hv4x', 'Yazıyla al') : _t('gh8qypa', 'Başka cihazdan al')}</h3><textarea class="tasg" rows="3" placeholder="${_t('u664ci6', 'ULUK1. ile başlayan yazıyı yapıştır')}" aria-label="${_t('edd5a4c', 'Gelen kahraman yazısı')}" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><div class="row"><button class="btn" data-a="tasoku">${_t('ncf367w', 'Kahramanı getir')}</button></div><p class="note" style="margin-top:10px">${_t('vx0uujc', 'Bu yazıyı alan herkes kahramanının bir eşiyle oynayabilir. Yalnız kendine gönder.')}</p>`;
  }
};
Object.assign(ACT, {
  tasi() { UI.open('tasi'); }, kuz(v) { G.cam.dist = G.S.opt.uz = +v; G.save(); UI.redraw(); }, hzl(v) { Rn.kare = +v; ls.set('ulukayin2.kare', v); UI.redraw(); }, async taskop(v, U_) { const y = await Tasi.yaz(); U_.st.y = y; let ok = 0; try { await navigator.clipboard.writeText(y); ok = 1; } catch (e) { /* aşağıdaki kutudan elle kopyalanır */ } UI.redraw(); const a = $('.tasy'); if (!ok && a) { a.focus(); a.select(); try { ok = document.execCommand('copy'); } catch (e) { /* yok */ } } UI.toast(ok ? _t('0ym7ryl', 'Kahramanın kopyalandı') : _t('dhqqedy', 'Kutudaki yazının tamamını kopyala'), ok ? 'good' : ''); },
  async tasoku(v, U_) { const S = await Tasi.oku($('.tasg')?.value || ''); if (!S) { UI.toast(_t('ggi33ej', 'Bu yazı okunamadı. Tamamını kopyaladığından emin ol'), 'warn'); return; } U_.st.S = S; UI.redraw(); }, tasur(v, U_) { Tasi.al(U_.st.S); }, tasvaz(v, U_) { U_.st.S = null; UI.redraw(); }
});
