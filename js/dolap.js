'use strict';
/* ==================== DOLAP: bütün kostümler, kanatlar, auralar, izler, binekler ==================== */
/* Sende olan da olmayan da burada durur; hepsi üstünde denenir. Deneme (s.dn) kaydı değiştirmez. */
const DTUR = [['kost', 'Kostüm'], ['kanat', 'Kanat'], ['aura', 'Aura'], ['iz', 'Silah izi'], ['binek', 'Binek'], ['boya', 'Boya']];
/** destanda armağan gelen ilk kanat */
const BKAN = ['#ffb23e', '#fff6e6', 0];
/** etkinlik tamgasıyla fiyat */
const TAMF = { kost: 260, aura: 90, iz: 60, binek: 320, pet: 180 };
const Dolap = {
  bos: { kost: ['Kendi zırhın', 'Üstündeki eşyalar nasılsa öyle görünürsün.'], kanat: ['Kanatsız', 'Sırtın boş kalır, süzülme yeteneğin sürer.'], aura: ['Aurasız', 'Ayağının altında halka dönmez.'], iz: ['Sade iz', 'Silahın sınıfının rengini bırakır.'] },
  /** şu an üstünde olan */
  ust(t) { const S = G.S, d = Dukkan.d; if (t === 'binek') return S.mount ? MOUNTS[S.mt || 0].k : ''; const k = d.tak[t]; if (k && Dukkan.var_(t, k)) return k; return t === 'kanat' && S.wing && S.wst !== 9 ? 'b0' : ''; },
  liste(t) {
    const S = G.S, L = []; if (t === 'binek') return MOUNTS.slice(0, YILB).map((m, i) => ({ k: m.k, i, ad: m.ad, sende: i ? S.mts.includes(i) : !!S.mount, s: ['Kanatlı gök atı. Uçarken dünyayı ilk o gösterir.', 'Boynuzunda ay taşıyan geyik. Bastığı yer yeşerir.', 'Göktürklere yol gösteren kurt. Yelesi yıldız tozu.', 'Gece yarısı doğmuş at. Tüylerinin ucu kor kor yanar.', 'Tan altını tüylü, ay boynuzlu geyik.'][i], o: BOZ[i] }));
    L.push({ k: '', ad: this.bos[t][0], s: this.bos[t][1], sende: 1 }); if (t === 'kanat') L.push({ k: 'b0', ad: 'Bahar Kanadı', c: BKAN, s: 'Ulukayın’ın yuvasından düşen ilk kanat. Herkese armağan gelir.', sende: !!S.wing, o: KOZ }); return L.concat(SUS[t].map(x => Object.assign({ sende: Dukkan.var_(t, x.k), dk: 1 }, x)));
  },
  /** nereden gelir */
  yol(t, k) {
    const z = sezon(), Y = []; if (t === 'binek') { const i = MOUNTS.findIndex(m => m.k === k); if (i < 3) return [['Göktaşı görevini bitirince gelir', 'Orman Anası’nı dindirince gelir', 'Bir dünya bossu devirince gelir'][i]]; } if (k === 'b0') return ['“Göğe binmek” görevini bitirince armağan gelir']; if (t === 'kanat') return Gan.yol(k);
    const kz = susOf(t, k)?.kz; if (kz) return [kz]; const V = { 'silah:tan': 8, 'aura:ay': 3, 'binek:karayel': 7, 'iz:altin': 7, 'kost:gok': 9 }[t + ':' + k]; const [A, B] = yolOdul(z.q), a = A.findIndex(r => r[0] === t && r[1] === k), b = B.findIndex(r => r[0] === t && r[1] === k); Y.push(TAMF[t] + ' tamga (etkinliklerden)', fmt(susOf(t, k).f) + ' Gök Akçe'); if (a >= 0) Y.push('Sezon yolu, ' + (a + 1) + '. basamak'); if (b >= 0) Y.push('Altın yol, ' + (b + 1) + '. basamak'); if (V) Y.push('VIP ' + V + ' armağanı'); return Y;
  },
  /** denenen görünüş */
  gorunus(s) {
    const p = JSON.parse(JSON.stringify(G.pl.p)), n = s.dn || {}; if ('kost' in n) { if (n.kost) p.l.cos = n.kost; else delete p.l.cos; } if ('kanat' in n) { const k = n.kanat; p.wn = !k ? null : /^b\d$/.test(k) ? BKAN : susOf('kanat', k).c; } if ('aura' in n) p.au = n.aura || null; if ('iz' in n) p.iz = n.iz || null; if ('silah' in n) p.w = cleanW(Silah.giy(G.weaponG(), n.silah), G.S.cls); return p;
  },
  secili(U_) { const t = U_.tab, s = U_.st; return s['k_' + t] ?? this.ust(t); },
  tak(t, k) {
    const S = G.S, d = Dukkan.d; if (t === 'binek') { ACT.msec(MOUNTS.findIndex(m => m.k === k)); return; } if (t === 'kanat' && (!k || /^b\d$/.test(k))) { d.tak.kanat = null; S.wst = k ? 0 : 9; } else d.tak[t] = k || null; G.recalc(); G.save();
  },
  fark(t, k) { if (t === 'binek' || !k || /^b\d$/.test(k)) return null; return Guc.fark(t, k); }
};
PAN.dolap = {
  ad: 'Dolap', st: 1, tabs: DTUR,
  body(U_) {
    const t = U_.tab, s = U_.st, S = G.S;
    if (t === 'boya') return `<h3>Kumaş boyası</h3><div class="look"><div>${DYE.map((c, i) => `<button class="sw" style="--c:${c}" data-a="boya" data-v="${i}" aria-label="Kumaş boyası ${i + 1}" aria-pressed="${S.dye === i}"></button>`).join('')}</div></div><h3>Saç rengi</h3><div class="look"><div>${HAIR.map((c, i) => `<button class="sw" style="--c:${c}" data-a="sac" data-v="${i}" aria-label="Saç rengi ${i + 1}" aria-pressed="${S.hair === i}"></button>`).join('')}</div></div><h3>Başlık</h3><div class="row"><button class="btn sec" data-a="basl" data-v="${S.hm === 0 ? 1 : 0}">${S.hm === 0 ? 'Başlığı göster' : 'Başlığı gizle'}</button></div><p class="note">Kumaş boyası kostümlerin rengini de değiştirir. Her kostümün altı rengi var.</p>`;
    const L = Dolap.liste(t), u = Dolap.ust(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k, x = L.find(q => q.k === k), n = L.filter(q => q.sende && q.k).length, m = L.filter(q => q.k).length, f = x.sende && k !== u || !x.sende ? Dolap.fark(t, k) : null, dn = s.dn && Object.keys(s.dn).some(q => s.dn[q] !== Dolap.ust(q));
    const sim = q => !q.k ? `<span class="gi" style="--c:#c8b49a">${ic({ kost: 'man', kanat: 'x', aura: 'x', iz: 'kilic', silah: 'kilic' }[t])}</span>` : t === 'binek' ? `<img alt="" src="${Icon.mob(q.k)}">` : susIc(t, q);
    return `<p class="note">Bir parçaya dokun, üstünde gör. ${n} / ${m} parça sende.</p><div class="kart dol">${L.map(q => `<button data-a="dlsec" data-v="${q.k}" class="${q.k === k ? 'sel' : ''} ${q.sende ? '' : 'yok'}" aria-pressed="${q.k === k}">${Haber.dyn(U_).has(t + ':' + q.k) ? '<em class="yn">Yeni</em>' : ''}${sim(q)}<b>${q.ad}</b><small class="${q.k === u ? 'ust' : ''}">${q.k === u ? 'Üstünde' : q.sende ? 'Sende' : t === 'kanat' && KANK[q.k] ? Gan.say(q.k) + ' / ' + KANK[q.k].n + ' telek' : 'Sende yok'}</small></button>`).join('')}</div>
<div class="det"><h4>${x.ad}</h4><p>${x.s}</p>${x.dk ? Guc.kart(t, k) : x.o ? Guc.sat(x.o) : ''}${t === 'kanat' ? (k ? Cark.kart(x.c || BKAN) : '') + Gan.telekKart(k) : ''}${f && f[1] !== f[0] ? `<p class="gf">Kuşanınca SG <b>${Sg.yaz(f[0])}</b> → <b class="${f[1] > f[0] ? 'up' : ''}">${Sg.yaz(f[1])}</b></p>` : ''}${x.sende ? '' : `<h5>Nasıl alınır</h5><ul>${Dolap.yol(t, k).map(y => `<li>${y}</li>`).join('')}</ul>`}<div class="row">${x.sende ? k === u ? '<span class="cost">Şu an üstünde</span>' : t === 'binek' && !S.mount ? '<span class="note">Bineklere Tulpar geldikten sonra binebilirsin.</span>' : `<button class="btn" data-a="dltak">${t === 'binek' ? 'Bineğim olsun' : k ? 'Kuşan' : 'Seç'}</button>` : x.kz ? '' : x.dk || (t === 'binek' && x.i > 2) ? `<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga ile al</button><button class="btn sec" data-a="dukkana" data-v="${t}:${k}">Dükkânda gör</button><span class="cost">Sende ${Etk.tamga} tamga</span>` : ''}</div></div>${dn ? '<div class="row"><button class="btn sec" data-a="dlsil">Denemeyi bırak</button><span class="note">Üstündekiler değişmedi, yalnız deniyorsun.</span></div>' : ''}`;
  },
  /** vitrinin altında: seçilenin katkısı ve düğmesi */
  alt(U_) {
    const t = U_.tab; if (t === 'boya') return ''; const L = Dolap.liste(t), k = L.some(x => x.k === Dolap.secili(U_)) ? Dolap.secili(U_) : L[0].k, x = L.find(q => q.k === k), u = Dolap.ust(t), o = x.dk ? SOZ[t + ':' + k].o : x.o;
    return `<div class="alt">${o ? `<small>${Guc.kisa(o, 3)}</small>` : ''}${x.sende ? k === u ? '<span class="gf">Üstünde</span>' : t === 'binek' && !G.S.mount ? '' : `<button class="btn" data-a="dltak">${t === 'binek' ? 'Bineğim olsun' : k ? 'Kuşan' : 'Seç'}</button>` : x.kz || !(x.dk || x.i > 2) ? '' : `<button class="btn gold" data-a="dltamga" ${Etk.tamga < TAMF[t] ? 'disabled' : ''}>${TAMF[t]} tamga</button>`}</div>`;
  },
  stage(U_) {
    const t = U_.tab, s = U_.st; if (t === 'binek') { const k = Dolap.secili(U_) || 'tulpar', i = Math.max(0, MOUNTS.findIndex(m => m.k === k)), m = MOUNTS[i]; return [Stage.mount(m.k), { h: 3.1, w: 3.4, c: ['#8fd4ff', '#8ff0c0', '#a8a0ff', '#ff7a3a', '#ffc860'][i], yaw: .7 }, m.ad, m.ad]; }
    if (t === 'silah') { const k = Dolap.secili(U_), x = susOf('silah', k), w = Silah.giy(G.weaponG(), k); return [Stage.weapon(w), { h: 2.1, w: 1.5, c: x?.c[0] || '#e3b04b', yaw: 1.2 }, x?.ad || 'Kendi silahın', x?.ad || 'silah']; }
    const p = Dolap.gorunus(s), k = Dolap.secili(U_), x = SUS[t]?.find(q => q.k === k), c = t === 'iz' ? x?.c : x?.c?.[0]; return [Stage.hero(p, t === 'iz'), { h: t === 'kanat' ? 2.6 : 2.4, w: t === 'kanat' ? 2.6 : 1.8, c: c || '#e8b64e', yaw: t === 'kanat' ? PI + .5 : .35 }, x?.ad || G.S.name, x?.ad || G.S.name];
  }
};
Object.assign(ACT, {
  dlsec(v, U_) { const t = U_.tab, s = U_.st; s['k_' + t] = v; if (t !== 'binek') (s.dn = s.dn || {})[t] = v; UI.redraw(1); },
  dltak(v, U_) { const t = U_.tab, k = Dolap.secili(U_); Dolap.tak(t, k); if (U_.st.dn) delete U_.st.dn[t]; Snd.fx('open', .7); UI.redraw(1); Stage.fl = .5; },
  dlsil(v, U_) { U_.st.dn = null; for (const [t] of DTUR) delete U_.st['k_' + t]; UI.redraw(1); },
  dltamga(v, U_) { const t = U_.tab, k = Dolap.secili(U_), x = susOf(t, k); if (!x || x.kz || Dukkan.var_(t, k) || Etk.tamga < TAMF[t]) return; G.S.tm -= TAMF[t]; Dukkan.ver(t, k, 1); Snd.fx('rare'); UI.toast(x.ad + ' senin oldu', 'good'); G.look(); G.save(1); UI.redraw(1); Stage.fl = .6; },
  dolaba(v) { UI.open('dolap'); if (v) { const b = $(`#panel .tabs [data-t="${v}"]`); b?.click(); } }
});

/* ==================== KAHRAMANI TAŞIMA ==================== */
/* Kayıt sıkıştırılıp düz yazıya çevrilir. Yazı kahramanın kendisidir: kim yapıştırırsa ondan sürer. */
const Tasi = {
  async yaz() { const S = Object.assign({}, G.S, { seen: Date.now() }), b = new TextEncoder().encode(JSON.stringify(S)), z = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); let s = ''; for (let i = 0; i < z.length; i += 8192) s += String.fromCharCode(...z.subarray(i, i + 8192)); return 'ULUK1.' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  async oku(t) { const m = String(t).replace(/\s+/g, '').match(/ULUK1\.([\w-]+)/); if (!m) return null; try { const s = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), z = Uint8Array.from(s, c => c.charCodeAt(0)); return this.denet(JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())); } catch (e) { return null; } },
  /** gelen kayıt oyunun beklediği biçimde mi */
  denet(d) { const S = d && typeof d === 'object' ? Main.fix(d) : null; if (!S || !Number.isFinite(S.lvl) || S.lvl < 1 || S.lvl > LVEN) return null; S.name = str(S.name, 16) || 'Yolcu'; return S; },
  /** gelen kahramanla sür: eskisi bir köşede saklanır */
  al(S) { const e = Net.local(); G.started = false; try { if (e) localStorage.setItem(Net.gm ? 'ulukayin2.gm.onceki' : 'ulukayin2.onceki', JSON.stringify(e)); S.rp = [].concat(S.rp || [], e?.kim && e.kim !== S.kim ? e.kim : []).slice(-8); S.seen = Date.now(); localStorage.setItem(Net.yer, JSON.stringify(S)); } catch (x) { UI.toast('Kayıt yazılamadı', 'warn'); G.started = true; return; } if (!Net.gm && Net.db && Net.uid && Net.canSync) Net.write(Net.path, S); UI.toast(S.name + ' geldi, dünya yenileniyor', 'good'); setTimeout(() => location.reload(), 1100); }
};
PAN.tasi = {
  ad: 'Kahramanını taşı',
  body(U_) {
    const s = U_.st; if (s.S) { const q = s.S; return `<h3>Bu kahraman geldi</h3><div class="det"><h4>${esc(q.name)}</h4><p>${q.sv || sev(q.lvl)}. seviye ${CLS[q.cls].ad}</p></div><p>Onunla sürersen bu cihazdaki <b>${esc(G.S.name)}</b> (${G.S.sv}. seviye) kenara kaldırılır.</p><div class="row"><button class="btn gold" data-a="tasur">Bu kahramanla sür</button><button class="btn sec" data-a="tasvaz">Vazgeç</button></div>`; }
    return (this.canli ? this.canli(U_) : '') + `<h3>${this.canli ? 'Yazıyla taşı' : 'Bu cihazdan gönder'}</h3><p>Kahramanın bir yazıya dönüşür. Kendine gönder, öteki cihazda bu sayfaya yapıştır.</p><div class="row"><button class="btn sec" data-a="taskop">Kahramanı kopyala</button></div>${s.y ? `<textarea class="tasy" rows="3" readonly aria-label="Kahraman yazısı">${s.y}</textarea>` : ''}<h3>${this.canli ? 'Yazıyla al' : 'Başka cihazdan al'}</h3><textarea class="tasg" rows="3" placeholder="ULUK1. ile başlayan yazıyı yapıştır" aria-label="Gelen kahraman yazısı" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><div class="row"><button class="btn" data-a="tasoku">Kahramanı getir</button></div><p class="note" style="margin-top:10px">Bu yazıyı alan herkes kahramanının bir eşiyle oynayabilir. Yalnız kendine gönder.</p>`;
  }
};
Object.assign(ACT, {
  tasi() { UI.open('tasi'); }, kuz(v) { G.cam.dist = G.S.opt.uz = +v; G.save(); UI.redraw(); }, hzl(v) { Rn.kare = +v; ls.set('ulukayin2.kare', v); UI.redraw(); }, async taskop(v, U_) { const y = await Tasi.yaz(); U_.st.y = y; let ok = 0; try { await navigator.clipboard.writeText(y); ok = 1; } catch (e) { /* aşağıdaki kutudan elle kopyalanır */ } UI.redraw(); const a = $('.tasy'); if (!ok && a) { a.focus(); a.select(); try { ok = document.execCommand('copy'); } catch (e) { /* yok */ } } UI.toast(ok ? 'Kahramanın kopyalandı' : 'Kutudaki yazının tamamını kopyala', ok ? 'good' : ''); },
  async tasoku(v, U_) { const S = await Tasi.oku($('.tasg')?.value || ''); if (!S) { UI.toast('Bu yazı okunamadı. Tamamını kopyaladığından emin ol', 'warn'); return; } U_.st.S = S; UI.redraw(); }, tasur(v, U_) { Tasi.al(U_.st.S); }, tasvaz(v, U_) { U_.st.S = null; UI.redraw(); }
});
