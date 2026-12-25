'use strict';
/** hazır düşler; oyuncu bir şey yazmadan çatlatırsa Umay bunlardan birini seçer */
const DUSX = ['Bulutların arasında uyuyan, bal kokan küçük bir ayı', 'Turkuaz pullu, altın boynuzlu yavru bir ejder', 'Kuyruğu alev alan kar beyazı bir tilki', 'Yıldızlardan örülmüş minik bir baykuş'];
const dusAl = U_ => (U_.st.t || '').trim() || (U_.st.t = pick(Math.random, DUSX));
/* ==================== PANELLER ==================== */
/* Her panel: ad, varsa sekmeler, varsa vitrin (canlı 3B sahne) ve gövde.
   Düğmeler data-a özniteliğiyle ACT içindeki eylemlere bağlanır. */
const fark = n => n > .5 ? `<span class="up">+${n.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</span>` : n < -.5 ? `<span class="dn">−${(-n).toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</span>` : '<span class="note">aynı</span>';
const wear = p => Math.round(p * 10);
const rarTag = r => `<span class="tag" style="--c:${RAR[r].c}">${RAR[r].ad}</span>`;
const itBtn = (it, a, k, cls = '') => it
  ? `<button class="it r${it.ra} ${cls}" data-a="${a}" data-v="${k}" style="--rc:${RAR[it.ra].c}" aria-label="${esc(it.n)}, ${RAR[it.ra].ad}"><img alt="" src="${Icon.item(it, G.S.cls)}">${it.ul ? '<em>Ulu</em>' : it.tk ? '<em class="tk">Takım</em>' : ''}${it.up ? `<b>+${it.up}</b>` : ''}${it.yn ? '<em class="yn">Yeni</em>' : ''}${k !== it.s && (!G.S.eq[it.s] || itemPow(it) > itemPow(G.S.eq[it.s])) ? '<i></i>' : ''}</button>`
  : `<span class="it ${cls}"><span>${SLOT[k] || ''}</span></span>`;

const PAN = {
  /* ---------- çanta ---------- */
  canta: {
    ad: 'Çanta', st: 1,
    body(U_) {
      const S = G.S, s = U_.st, L = [...S.items].sort((a, b) => itemPow(b) - itemPow(a)), sel = Esya.bul(Esya.id);
      const weak = L.filter(i => i.ra < 3 && !i.tk && !i.ul && S.eq[i.s] && itemPow(i) <= itemPow(S.eq[i.s]));
      return `<h3>Üstündekiler</h3><div class="eq">${Object.keys(SLOT).map(k => itBtn(S.eq[k], 'sec', S.eq[k] ? S.eq[k].id : k, sel && S.eq[k] === sel ? 'sel' : '').replace(/<i><\/i>/, '')).join('')}</div>`
        + '<p class="note">Bir eşyaya dokun: giy, böl, ayrıştır ya da birleştir.</p>'
        + (Rehber.acik('gelis') ? '<div class="row" style="margin-top:12px"><button class="btn sec" data-a="geliste" data-v="tas">Taşlar</button><button class="btn sec" data-a="geliste" data-v="soy">Soylar</button></div>' : '')
        + (Birles.hazir().length ? '<div class="row" style="margin-top:12px"><button class="btn gold" data-a="birac">Birleştir</button><span class="note">Üç eşyan bir üst nadirliğe hazır.</span></div>' : '')
        + `<h3>Çantandakiler <small class="note">${L.length} / ${Dukkan.bag()}</small></h3>`
        + (L.length ? `<div class="grid">${L.map(i => itBtn(i, 'sec', i.id, sel === i ? 'sel' : '')).join('')}</div>` : '<p class="note">Çantan boş. Göktaşları ve ulu canavarlar en iyi eşyaları düşürür.</p>')
        + (weak.length > 1 ? `<div class="row" style="margin-top:14px"><button class="btn sec" data-a="topluerit">Zayıf ${weak.length} eşyayı ayrıştır</button><span class="note">Efsanevi ve üstüne dokunmaz.</span></div>` : '');
    },
    stage: () => heroStage()
  },

  /* ---------- yoldaşlar ve binekler ---------- */
  yoldas: {
    ad: 'Yoldaş', st: 1, tabs: [['pet', 'Yoldaşlar'], ['binek', 'Binekler']],
    body(U_) {
      const S = G.S, s = U_.st;
      if (U_.tab === 'binek') {
        const i = s.m ?? (S.mt < YILB ? S.mt : 0) ?? 0, own = i ? S.mts.includes(i) : S.mount;
        return `<div class="li">${MOUNTS.slice(0, YILB).map((m, k) => { const o = k ? S.mts.includes(k) : S.mount; return `<button data-a="mbak" data-v="${k}" class="${k === i ? 'me' : ''}"><img class="bnk" alt="" src="${rsm('m_' + bnkK(m.k))}"><span><b>${m.ad}</b><small>${o ? m.s : m.n}</small><small class="ozk">${Guc.kisa(BOZ[k], 9)}</small></span><span class="k">${o ? (S.mt || 0) === k && S.mount ? 'Seçili' : '' : 'Kilitli'}</span></button>`; }).join('')}</div><div class="det bnd">${bcR(BNH[i].ic)}<span><h4>${BNH[i].ad}</h4><p>${BNH[i].s} Binek üstündeyken yuvarlanma tuşuna bas.</p></span></div><div class="row" style="margin-top:14px">${own ? !S.mount ? '<p class="note">Bineklere Tulpar geldikten sonra binebilirsin.</p>' : (S.mt || 0) === i ? '<button class="btn" data-a="bin">Bin ve uç</button>' + (Rehber.acik('gelis') ? `<button class="btn sec" data-a="geliste" data-v="binek">Besle (${Gelis.d.binek} yıldız)</button>` : '') : `<button class="btn" data-a="msec" data-v="${i}">Bineğim bu olsun</button>` : MOUNTS[i].dk ? `<button class="btn gold" data-a="dukkana" data-v="binek:${MOUNTS[i].k}">Dükkânda gör</button>` : `<p class="note">${MOUNTS[i].n}.</p>`}</div>`;
      }
      const Y = Yum.kutu();
      if (!S.pets.length) return Y + `<h3>Henüz yoldaşın yok</h3><p>Umay, anlattığın düşten bir yumurta doğurur. İlk yumurta görev için bedava.</p><button class="btn" data-a="git" data-v="umay">Umay’a git</button>`;
      const i = clamp(s.p ?? S.pet, 0, S.pets.length - 1), p = S.pets[i], g = G.petStage(p), nx = [8, 18, 30][g], act = i === S.pet;
      return Y + Guclu.dug('pet') + `<h3 style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${esc(p.ad)} ${rarTag(p.ra)}</h3>${p.soz ? `<p class="note">“${esc(p.soz)}”</p>` : ''}<div class="st"><div>Seviye <b>${sev(p.lv)}</b></div><div>Özü <b style="color:${EL[p.el].c}">${EL[p.el].ad}</b></div><div>Becerisi <b>${PSK[p.el]}</b></div><div>Evrim <b>${g === 3 ? 'Ulu biçim' : sev(nx) + '. seviyede'}</b></div></div><p style="margin-top:10px">Yanındayken ${PETA.includes(p.el) ? 'saldırını' : 'canını'} <b>%${Math.round((.02 + p.ra * .02 + p.lv * .002) * 100)}</b> artırır.${Guc.petK(p) ? ' Ayrıca ' + Guc.kisa(SOZ['pet:' + Guc.petK(p)].o, 9) + '.' : ''}</p><div class="row">${act ? '<button class="btn sec" data-a="oyna">Oyna</button>' : `<button class="btn" data-a="yanal" data-v="${i}">Yanıma al</button>`}${S.pets.length > 1 && !act ? `<button class="btn ${s.sil === i ? 'red' : 'sec'}" data-a="birak" data-v="${i}">${s.sil === i ? 'Emin misin? +1 düş tozu' : 'Göğe sal'}</button>` : ''}</div><h3>Yoldaşların <small class="note">${S.pets.length} / ${Yum.cap()}, güçlüden zayıfa</small></h3>${Guclu.petListe(i)}${(z => z > 1 ? `<div class="row"><button class="btn ${s.ys ? 'red' : 'sec'}" data-a="ysal">${s.ys ? `Emin misin? ${z} yoldaş gider, +${z} düş tozu` : `Sıradan ve nadirleri göğe sal (${z})`}</button></div>` : '')(Yum.zayif().length)}<div class="row" style="margin-top:14px"><button class="btn gold" data-a="git" data-v="umay">Yeni düş için Umay’a git</button><span class="cost">${S.dust} düş tozu</span></div>`;
    },
    stage(U_) {
      const S = G.S; if (U_.tab === 'binek') { const i = U_.st.m ?? (S.mt < YILB ? S.mt : 0) ?? 0, m = MOUNTS[i], o = Stage.mount(bnkK(m.k)); return [o, { h: 3.1, w: 3.4, c: m.c, yaw: .7, im: rsm('m_' + bnkK(m.k)) }, m.ad, m.ad]; }
      if (!S.pets.length) { const o = Stage.egg('#ffb23e'); return [o, { h: 1.7 }, 'Boş bir yumurta', 'düş']; }
      const p = S.pets[clamp(U_.st.p ?? S.pet, 0, S.pets.length - 1)], o = Stage.pet(G.petG(p)); return [o, { h: 1.35, w: 1.3, c: EL[p.el].c, yaw: .4, im: (r => r.startsWith('assets') ? r : '')(Icon.pet(G.petG(p))) }, p.ad, p.ad];
    }
  },

  /* ---------- karakter ---------- */
  kisi: {
    ad: 'Karakter', st: 1,
    body() {
      const S = G.S, p = G.pl, C = CLS[S.cls];
      return `<h3>${esc(S.name)}</h3><p>${Unvan.takili() ? Unvan.yaz(Unvan.takili(), 1) : ''} ${S.sv}. seviye ${C.ad}</p><div class="row"><button class="btn sec" data-a="unvana">Unvanlar (${Unvan.say()})</button><button class="btn sec" data-a="dolaba">Dolap</button></div><span class="bar xp" style="height:9px;margin-top:12px"><u style="transform:scaleX(${clamp(S.xp / svNeed(S.sv), 0, 1).toFixed(3)})"></u></span><p class="note" style="margin-top:5px">${S.sv < SVEN ? 'Sonraki seviyeye' : 'Kut ' + ((S.kut || 0) + 1) + ' için'} ${Sg.yaz(Math.max(0, svNeed(S.sv) - S.xp))} deneyim</p><div class="sgk"><small>Savaş Gücü</small><b>${Sg.yaz(G.power())}</b></div>
<div class="st"><div>Saldırı <b>${Sg.sy(p.atk)}</b></div><div>Can <b>${Sg.sy(p.max)}</b></div><div>Savunma <b>${Sg.sy(p.def)}</b></div><div>Kritik <b>%${Math.round(p.crit * 100)}</b></div><div>Hız <b>%${Math.round((p.spd || 1) * 100)}</b></div><div>Altın <b>${fmt(S.au)}</b></div><div>Düş tozu <b>${S.dust}</b></div></div>
${Guc.dokum()}
<div class="row"><button class="btn ${Bec.bos() ? 'gold' : 'sec'}" data-a="becac">${Bec.bos() ? Bec.bos() + ' beceri puanını dağıt' : 'Becerileri geliştir'}</button></div><h3>Becerilerin</h3><div class="li">${becl().map((k, i) => `<div>${bcR(k.ic)}<span><b>${k.ad}</b><small>${k.d}</small></span><span class="k">${S.lvl < [1, 2, 4, 6][i] ? sev([1, 2, 4, 6][i]) + '. seviyede' : k.cd.toString().replace('.', ',') + ' sn'}</span></div>`).join('')}</div>
<h3>Yüzün ve kumaşın</h3><div class="row"><button class="btn" data-a="aynaac">Aynaya bak</button></div><div class="look"><div>${DYE.map((c, i) => `<button class="sw" style="--c:${c}" data-a="boya" data-v="${i}" aria-label="Kumaş boyası ${i + 1}" aria-pressed="${S.dye === i}"></button>`).join('')}</div></div>
<h3>Süsler</h3><div class="row"><button class="btn sec" data-a="basl" data-v="${S.hm === 1 ? 0 : 1}">${S.hm === 1 ? 'Başlığı gizle' : 'Başlığı göster'}</button><button class="btn sec" data-a="dolaba" data-v="kanat">Kanatların</button><button class="btn" data-a="dolaba">Dolabı aç</button></div>
<h3>Davran</h3><div class="row">${DAVR.map(e => `<button class="btn sec" data-a="davran" data-v="${e[0]}">${e[1]}</button>`).join('')}</div>
<h3>Yolculuğun</h3><div class="st"><div>Av <b>${fmt(S.stat.kill)}</b></div><div>Göktaşı <b>${S.stat.stone}</b></div><div>Dünya bossu <b>${S.stat.boss}</b></div><div>Başarılı dövme <b>${S.stat.up}</b></div></div>`;
    },
    stage: () => heroStage()
  },

  /* ---------- harita ---------- */
  harita: {
    ad: 'Harita',
    body() {
      const S = G.S, e = Math.floor(Date.now() / 1000 / BP), live = !G.bossT && !!G.bossK, bk = G.bossK || Saat.k(e + 1), P = G.pl.pos;
      return `<div class="mapl"><canvas id="mapc" width="1000" height="1000" aria-label="Dünya haritası"></canvas><div><div class="det" style="margin-top:0"><h4>${BOSS[bk].ad}</h4><p class="note">${live ? 'Şu an Öte Âlem’de uyanık. Herkes aynı bossa vuruyor.' : 'Bir sonraki dünya bossu. ' + Math.max(1, Math.ceil((G.bossT || 60) / 60)) + ' dakika sonra uyanır.'}</p>${live ? '<button class="btn" data-a="bossa">Yarıktan geç</button>' : ''}</div><div class="row"><button class="btn" data-a="kapilar">Gök Kapıları</button><button class="btn sec" data-a="sehre">Kökova’ya dön</button><button class="btn sec" data-a="adaya">Kızıl Ada</button></div><h3>Av alanları</h3><div class="li otl">${Otlak.sec().map(e => `<button data-a="otlak" data-v="${e.o.i}"><img src="${Icon.mob(e.o.k)}" alt=""><span><b>${Otlak.ad(e.o)}</b><small><i style="color:${Otlak.RNK[e.z]}">●</i> ${Otlak.svy(e.o)}, ${Otlak.ZOR[e.z]}</small></span><span class="k">${e.d} m</span></button>`).join('')}</div><h3>Bölgeler</h3><div class="li">${BIO.slice(1).map((b, i) => `<button data-a="bolge" data-v="${i + 1}"><span><b>${b.ad}</b><small>${S.lvl >= GOKB ? 'Senin seviyende' : sev(b.lv[0]) + ' – ' + sev(b.lv[1]) + '. seviye'}</small></span><span class="k">${Math.round(dist2(P.x, P.z, b.x * 190, b.z * 190))} m</span></button>`).join('')}</div><p class="note" style="margin-top:10px">Haritadaki halkalar av alanlarıdır. Yeşil sana uygun, sarı zor, kırmızı çok zor. Bir halkaya ya da boş bir yere dokun, bineğin seni götürsün.</p></div></div>`;
    },
    after(U_) {
      const c = $('#mapc'), g = c.getContext('2d'), M = UI.world(), n = c.width, f = (x, z) => [(x + M.R) / (2 * M.R) * n, (z + M.R) / (2 * M.R) * n];
      const draw = () => { if (UI.cur !== 'harita' || !c.isConnected) return; g.clearRect(0, 0, n, n); g.fillStyle = '#7fa8b4'; g.beginPath(); g.arc(n / 2, n / 2, n / 2, 0, TAU); g.fill(); g.drawImage(M.c, 0, 0, n, n); UI.marks(g, f, 3.2, 1); UI.haritaAd(g, f, n, c.clientWidth || 360); if (G.way) { const [x, y] = f(G.way.x, G.way.z), [a, b] = f(G.pl.pos.x, G.pl.pos.z); g.setLineDash([12, 12]); g.lineWidth = 5; g.strokeStyle = '#8ff0e4'; g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(x, y, 13, 0, TAU); g.stroke(); } const [x, y] = f(G.pl.pos.x, G.pl.pos.z); g.save(); g.translate(x, y); g.rotate(PI - G.pl.ry); g.fillStyle = '#fff'; g.strokeStyle = '#3a0c16'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -24); g.lineTo(16, 18); g.lineTo(0, 8); g.lineTo(-16, 18); g.closePath(); g.stroke(); g.fill(); g.restore(); requestAnimationFrame(draw); };
      draw(); c.onclick = e => { const r = c.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width * 2 - 1) * M.R, z = ((e.clientY - r.top) / r.height * 2 - 1) * M.R; if (Math.hypot(x, z) > W.R - 8) return; const nn = G.npcs.find(q => dist2(q.pos.x, q.pos.z, x, z) < 9), av = nn ? null : Otlak.ic(x, z, 10); if (av) { Otlak.git(av.i); return; } UI.auto(0); G.way = nn ? { x: nn.pos.x, z: nn.pos.z, npc: nn.k } : { x, z }; UI.toast(nn ? nn.n.ad + ' yanına gidiyorsun' : 'Yola çıktın', 'good'); UI.close(); };
    }
  },

  /* ---------- sıralama ---------- */
  sira: {
    ad: 'Sıralama', tabs: [['g', 'Savaş Gücü'], ['b', 'Boss'], ['s', 'Göktaşı']],
    body(U_) {
      const S = G.S, k = U_.tab, me = { id: Net.uid || 'ben', n: S.name, c: S.cls, l: S.lvl, sv: S.sv, g: Math.round(G.power()), b: S.stat.boss, s: S.stat.stone }, L = Net.lbd.filter(r => r.id !== me.id && typeof r.n === 'string').concat(me).map(r => ({ id: r.id, n: str(r.n, 16) || 'Yolcu', c: CLS[r.c] ? r.c : 'alp', l: num(r.l, 1, LVEN, 1) | 0, sv: num(r.sv, 1, SVEN, 0) | 0, v: Math.round(k === 'g' ? Sg.eski(num(r.g, 0, 1e10, 0), num(r.l, 1, LVEN, 1)) : num(r[k], 0, 1e9, 0)) })).sort((a, b) => b.v - a.v).slice(0, 60);
      const y = L.findIndex(r => r.id === me.id), be = L[y], on = y > 0 ? L[y - 1] : null, C = { alp: 'kilic', yayci: 'yay', kam: 'asa', boru: 'pence' }, md = (r, c = '') => `<i class="md yz ${c}" style="--c:${CCOL[r.c]}"><img alt="" src="${r.id === me.id ? Icon.hero(G.pl.p.l, G.pl.p.w) : UI.yuz(r.c, hashStr(r.n) & 1)}"></i>`;
      const bas = i => { const r = L[i]; return `<div class="b${i + 1} ${r ? r.id === me.id ? 'ben' : '' : 'bos'}">${r ? md(r) : `<i class="md">${ic('man')}</i>`}<b>${r ? esc(r.n) : 'Yer boş'}</b><small>${r ? Sg.kisa(r.v) : 'Dostunu bekliyor'}</small><em>${i + 1}</em></div>`; };
      return `<div class="kur">${bas(1)}${bas(0)}${bas(2)}</div>
<div class="syer">${md(be)}<span><b>${y + 1}. sıradasın</b><small>${on ? `${esc(on.n)} ${Sg.yaz(on.v - be.v + (on.v === be.v ? 1 : 0))} önde` : L.length > 1 ? 'Zirve senin' : 'Bu dünyada şimdilik tek adsın'}</small></span><button class="btn ${L.length < 4 ? 'gold' : 'sec'}" data-a="gucac" data-v="${L.length < 4 ? 'dost' : 'guclen'}">${L.length < 4 ? 'Dostunu çağır' : 'Güçlen'}</button></div>
${L.length > 3 ? `<div class="li">${L.slice(3).map((r, i) => `<div class="${r.id === me.id ? 'me' : ''}"><span class="n">${i + 4}</span>${md(r, 'k')}<span><b>${esc(r.n)}</b><small>${titleOf(r.l)} · ${r.sv || sev(r.l)}. seviye ${CLS[r.c].ad}</small></span><span class="k">${Sg.yaz(r.v)}</span></div>`).join('')}</div>` : ''}
<h3>Kendi rekorların</h3><div class="rek">${[['guclen', 'En yüksek SG', Sg.kisa(Math.max(S.stat.sg || 0, G.power()))], ['wolf', 'Avladığın yaratık', fmt(S.stat.kill)], ['etkin', 'Kırdığın göktaşı', fmt(S.stat.stone)], ['ada', 'Devirdiğin boss', fmt((S.stat.boss | 0) + (S.stat.ada | 0))], ['zindan', 'Bitirdiğin zindan', fmt(Zindan.d.t)], ['arena', 'Meydan puanın', fmt(Arena.d.p)]].map(([i, a, v]) => `<div>${ic(i)}<b>${v}</b><small>${a}</small></div>`).join('')}</div>
<p class="note" style="margin-top:12px">${Net.db ? 'Sıralama gerçek oyunculardan oluşur; gezginler sayılmaz.' : 'Ortak sıralama şu an kapalı. Yalnız kendi kaydını görüyorsun.'}</p>`;
    }
  },

  /* ---------- dilek ağacı ---------- */
  dilek: {
    ad: 'Dilek Ağacı',
    body(U_) {
      const S = G.S, L = [...Net.wishes].sort((a, b) => num(b.z, 0, 1e15, 0) - num(a.z, 0, 1e15, 0)).slice(0, 40), C = ['#c8323c', '#1c8f88', '#d9972a', '#2f5fa8', '#8a3f8f', '#4d7a35'];
      const kur = (t, i, id, c = '') => `<button class="rib ${c}" ${c ? 'tabindex="-1" data-a="dlkyaz"' : `data-a="oku" data-v="${i}" aria-label="Dileği oku"`} style="--c:${C[hashStr(id) % 6]};--dl:${-(hashStr(id) % 34) / 10}s"><span class="ru">${[...Runes(t)].slice(0, 13).join('')}</span></button>`, bos = Math.max(0, 6 - L.length), ON = ['Ailem sağ olsun', 'Yolum açık olsun', 'Dostlarım çoğalsın', 'Bu kış bol karlı geçsin'];
      return `<div class="dsah">${DALSVG}<div class="rbs">${L.slice(0, 40).map((w, i) => kur(str(w.t, 60), i, String(w.id))).join('')}${ON.concat(ON).slice(0, bos).map((t, i) => kur(t, 0, 'b' + i, 'hay')).join('')}</div></div>
${L[U_.st.r] ? `<div class="det dok"><h4>${esc(str(L[U_.st.r].t, 60))}</h4><p class="note">${esc(str(L[U_.st.r].n, 16) || 'Bir yolcu')} bağladı</p></div>` : `<p class="note dort">${L.length ? 'Okumak için bir kurdeleye dokun.' : 'Dallar seni bekliyor. İlk çaputu sen bağla.'}</p>`}
<form class="dform"><div class="name"><input maxlength="60" placeholder="Dileğini yaz" aria-label="Dileğin" autocomplete="off" value="${esc(U_.st.w || '')}"><button class="btn gold">Bağla</button><span class="ru"></span></div></form><div class="onr2">${ON.map(t => `<button data-a="dlkon" data-v="${t}">${t}</button>`).join('')}</div><p class="note">Dileğin eski Türk yazısına döner ve ağaçta herkesin göreceği bir kurdele olur.${S.ach.dilek ? '' : ' İlk dileğin 2 düş tozu getirir.'}</p>`;
    },
    after(U_) {
      const f = $('.dform'), i = $('input', f), r = $('.ru', f), up = () => { U_.st.w = i.value; r.textContent = Runes(i.value).slice(0, 46); }; i.oninput = up; up();
      f.onsubmit = e => { e.preventDefault(); const t = str(i.value, 60).trim(); if (!t) { i.focus(); return; } const first = !G.S.ach.dilek; Net.wish({ t, n: G.S.name, z: Date.now() }); U_.st.w = ''; G.S.ach.dilek = Date.now(); Snd.fx('quest'); Fx.burst(V3(World.wishAt.x, World.wishAt.y + 3, World.wishAt.z), 40, '#ffd46a', { v: 4, g: -1, y: 1 }); if (first) { G.S.dust += 2; UI.toast('Ağaç dileğini aldı: +2 düş tozu', 'dust'); G.save(1); } else UI.toast('Çaputun ağaca bağlandı', 'good'); UI.redraw(); };
    }
  },

  /* ---------- dostlar ---------- */
  dost: {
    ad: 'Dostlar',
    body(U_) {
      const O = [...G.others.values()];
      return `<p>Bu sayfada, Claude’dan adıyla ya da e-postayla çağırdığın kişiler seninle aynı dünyaya düşer. Herkese açık bağlantıdan girenler ise tek başına oynar. Herkesle buluşmak için Ulukayın uygulamasını ya da web sürümünü kullan.</p><div class="row"><claude-share></claude-share><claude-people></claude-people></div><p class="note" style="margin-top:12px">${Net.room ? 'Çağrı düğmesi görünmüyorsa sayfanın Claude’daki paylaş menüsünü kullan.' : 'Şu an çevrimdışı oynuyorsun. Oyun sürer, dostların görünmez.'}</p><h3>Şu an dünyada</h3><div class="li"><div class="me"><img alt="" src="${Icon.hero(G.pl.p.l, G.pl.p.w)}"><span><b>${esc(G.S.name)}</b><small>${G.S.sv}. seviye ${Yuksel.ad()}</small></span><span class="k">Sen</span></div>${O.map(o => Dost.satir(o, U_)).join('')}</div><p class="note" style="margin-top:12px">Yanında “gezgin” yazanlar oyunun yapay yolcuları. Gerçek oyuncuların adı turkuaz görünür.</p>`;
    }
  },

  /* ---------- tam ekran yardımı: tarayıcı izin vermediğinde ---------- */
  tamek: {
    ad: 'Tam ekran',
    body() {
      const ap = /iPhone|iPad|iPod/.test(navigator.userAgent); return `<p>Oyunu açtığın yer tam ekrana izin vermiyor.</p>${ap ? '<p>iPhone’da telefonu yan çevirirsen adres çubuğu küçülür ve oyun ekranın neredeyse hepsini kaplar.</p>' : `<ol class="adim"><li>Oyunun claude.ai bağlantısını <b>Chrome</b>’da aç. Claude uygulamasının içindeysen bağlantıyı kopyalayıp Chrome’a yapıştır.</li><li><b>Devam et</b>’e dokun. Oyun kendiliğinden tam ekran olur; olmazsa sol üstteki ${ic('full')} düğmesine dokun.</li><li>Telefonu yan çevir. Dönmüyorsa Ayarlar’dan ekran yönünü <b>Yatay</b> yap.</li><li>Çıkmak için ekranın kenarından içeri kaydır ya da geri tuşuna bas.</li></ol>`}`;
    }
  },

  /* ---------- ayarlar ---------- */
  ayar: {
    ad: 'Ayarlar',
    body(U_) {
      const o = G.S.opt, seg = (a, v, L) => `<span class="seg">${L.map(q => `<button data-a="${a}" data-v="${q[0]}" aria-pressed="${v === q[0]}">${q[1]}</button>`).join('')}</span>`;
      return `<button class="btn sec secd" data-a="secim">${ic('man')}Karakter seçimine dön</button><div class="set"><label>Görüntü<span class="seg">${QUAL.map((q, i) => `<button data-a="kalite" data-v="${i}" aria-pressed="${Rn.qi === i}">${q.ad}</button>`).join('')}</span></label><label>Kamera uzaklığı${seg('kuz', [8.5, 12.5, 16.5, 21].reduce((a, b) => Math.abs(b - G.cam.dist) < Math.abs(a - G.cam.dist) ? b : a), [[8.5, 'Yakın'], [12.5, 'Orta'], [16.5, 'Uzak'], [21, 'En uzak']])}</label><label>Daha iyi eşyayı kendi giysin${seg('gsn', o.gsn ? 1 : 0, [[0, 'Sorsun'], [1, 'Giysin']])}</label><label>Akıcılık${seg('hzl', Rn.kare, [[0, 'Akıllı'], [60, 'Hep 60'], [30, 'Hep 30']])}</label><label>Parlaklık<input type="range" min="0" max="1" step=".02" value="${o.par ?? .38}" data-r="par"></label><label>Müzik<input type="range" min="0" max="1" step=".05" value="${o.mus ?? .55}" data-r="mus"></label><label>Efektler<input type="range" min="0" max="1" step=".05" value="${o.sfx ?? .8}" data-r="sfx"></label><label>Bakış hızı<input type="range" min=".4" max="2.2" step=".1" value="${o.sens ?? 1}" data-r="sens"></label>${Tam.dok ? `<label>Açılışta tam ekran${seg('tamoto', o.tam === 0 ? 0 : 1, [[1, 'Açık'], [0, 'Kapalı']])}</label><label>Ekran yönü${seg('tamyon', o.yon || '', [['', 'Serbest'], ['yatay', 'Yatay'], ['dikey', 'Dikey']])}</label>` : ''}</div><div class="row" style="margin-top:14px"><button class="btn sec" data-a="ses">${Snd.on ? 'Sesi kapat' : 'Sesi aç'}</button><button class="btn sec" data-a="tam">${Tam.acik ? 'Tam ekrandan çık' : 'Tam ekran'}</button></div>
${Rahat.ayar()}${typeof Tasi === 'object' ? '<h3>Başka cihazda oyna</h3><p class="note">Kahramanını başka telefona ya da uygulamaya götür.</p><div class="row"><button class="btn sec" data-a="tasi">Kahramanını taşı</button></div>' : ''}<h3>Adın</h3><form class="nform name"><input maxlength="16" value="${esc(G.S.name)}" aria-label="Adın" autocomplete="off"><button class="btn sec">Değiştir</button></form>
<h3>Denetimler</h3><p class="note">Yürü: WASD ya da sol çubuk. Bak: sürükle. Saldır: F. Beceriler: 1 – 4. Yuvarlan: Shift. Zıpla: boşluk. Binek: R, üstündeyken boşluk süzdürür. İksir: Q. Oto: X. Hedef değiştir: Tab. Olta: F.</p>
<h3>Kaydın</h3><p class="note">${Net.canSync ? 'İlerlemen hesabına kaydediliyor; telefonda aynı hesapla açınca kaldığın yerden sürer.' : 'İlerlemen bu cihaza kaydediliyor.'} Adın, seviyen, dileğin ve dünyadaki yerin bu dünyayı açan herkese görünür.</p><button class="btn red" data-a="sifir">${U_.st.z ? 'Emin misin? Her şey silinir' : 'Yolculuğu sıfırla'}</button>
<h3>Yenilikler</h3><div class="row"><button class="btn sec" data-a="gucac" data-v="yeni">Neler eklendi?</button></div>
<h3>Emeği geçenler</h3><p class="note">İnsan gövdeleri, kıyafet tabanları, hareket kitaplığı ve doğa parçaları: Quaternius (CC0). Bazı bossların gövdesi: MakeHuman topluluğu (CC0). İnsan hareketlerinin bir bölümü: CMU Graphics Lab Hareket Yakalama Veritabanı. Müzikteki çalgı kayıtları: Versilian Studios VSCO 2 ve VCSL (CC0). Çizim kitaplığı: three.js (MIT). Ezgiler, kostümler, yaratıklar, dünya ve dokular bu oyun için üretildi.</p>`;
    },
    after(U_, b) {
      $$('input[type=range]', b).forEach(r => { r.oninput = () => { const o = G.S.opt, v = +r.value; o[r.dataset.r] = v; if (r.dataset.r === 'par') Rn.parla(v); Snd.vol(o.mus ?? .55, o.sfx ?? .8); }; r.onchange = () => { G.save(); r.dataset.r === 'sfx' && Snd.fx('coin'); }; });
      $('.nform', b).onsubmit = e => { e.preventDefault(); const t = str($('.nform input', b).value, 16).trim(); if (t.length < 2) { UI.toast('Ad en az iki harf olsun'); return; } if (Gm.yasakAd(t)) return; G.S.name = t; G.look(); UI.dirty = 1; G.save(1); G.lbT = 0; G.saveLB(); UI.toast('Artık adın ' + t, 'good'); };
    }
  },

  /* ---------- Umay: düşten yoldaş ---------- */
  umay: {
    ad: 'Umay’ın yuvası', st: 1,
    body(U_) {
      const S = G.S, free = !S.pets.length, ok = free || S.dust >= YUMD, s = U_.st;
      const X = DUSX;
      return s.busy ? `<h3>Umay gözlerini kapadı</h3><p class="dw">Düşün yumurtaya iniyor…</p><button class="btn sec" data-a="vazgec">Vazgeç</button>` : `<h3>Gözlerini kapat. Ne gördün?</h3><p>Rengini, kanadını, huyunu anlat. Yumurta düşünün biçimini alır.</p><div class="hys">${DHAY.map(([k, a, t]) => `<button data-a="ornek" data-v="${t}" aria-label="${a}">${smR('r_' + k)}<small>${a}</small></button>`).join('')}</div><textarea rows="3" maxlength="240" placeholder="Düşünde gördüğün can" aria-label="Düşün">${esc(s.t || '')}</textarea><div class="sug">${X.map(x => `<button data-a="ornek" data-v="${esc(x)}">${x}</button>`).join('')}</div><div class="row"><button class="btn gold" data-a="dus" ${ok ? '' : 'disabled'}>1 yumurta çatlat</button>${free ? '' : `<button class="btn gold" data-a="dus10" ${S.dust >= 10 * YUMD ? '' : 'disabled'}>10 yumurta çatlat</button>`}<span class="cost">${free ? 'İlki Umay’dan' : 'Tanesi ' + YUMD + ' düş tozu (sende ' + fmt(S.dust) + ')'}</span></div>${Yum.oran('d')}${ok ? '' : '<p class="note" style="margin-top:10px">Düş tozu göktaşlarından, ulu canavarlardan ve erittiğin destansı eşyalardan çıkar.</p>'}<p class="note" style="margin-top:10px">${Net.sample ? 'Düşünü Claude yorumlar. Metnin yalnız bu yumurta için kullanılır.' : 'Umay düşünü sözcük sözcük dinler.'}</p>`;
    },
    after(U_, b) { const t = $('textarea', b); if (t) t.oninput = () => U_.st.t = t.value; },
    stage: () => [Stage.egg('#ffb23e'), { h: 1.7, c: '#ffb23e' }, 'Boş yumurta', 'düş']
  },

  /* ---------- demirci ---------- */
  demirci: {
    ad: 'Börteçin’in örsü', st: 1,
    body(U_) {
      const S = G.S, E = S.eq, k = U_.st.k && E[U_.st.k] ? U_.st.k : E.silah ? 'silah' : Object.keys(E).find(q => E[q]), it = E[k]; if (!it) return '<h3>Örs boş</h3><p>Önce bir silah kuşan. Bozkırdaki kurtlar bile üstünde bir şeyler taşır.</p>'; const c = upCost(it), r = Math.round(upSans(it) * 100), mx = it.up >= 9, cn = CUB[it.up] - 1, cd = cubD(it), dm = Dukkan.d;
      return `<div class="eq">${Object.keys(SLOT).map(q => itBtn(E[q], 'ors', q, q === k ? 'sel' : '')).join('')}</div><div class="det"><h4 style="color:${RAR[it.ra].c}">${esc(it.n)}${it.up ? ' +' + it.up : ''}</h4>${mx ? '<p>Bu demir artık göğe ait. Daha fazlasını çekiç kaldırmaz.</p>' : `<div class="row" style="margin:10px 0;gap:22px"><div><span class="rate">%${r}</span><br><span class="note">${r === 100 ? 'kesin tutar' : 'tutma şansı'}</span></div><div><b style="font-size:20px">+${it.up} → +${it.up + 1}</b><br><span class="up">+${fmt(wear(itemPow({ ...it, up: it.up + 1 }) - itemPow(it)))} eşya gücü</span></div></div>${cn ? `<div class="cub" role="img" aria-label="Örs çubuğu: ${cn} gözün ${cd} tanesi dolu">${Array.from({ length: cn }, (_, i) => `<i class="${i < cd ? 'd' : ''}"></i>`).join('')}</div><p class="note">${cd >= cn ? 'Çubuk doldu. Bu vuruş kesin tutar.' : `Tutmayan her vuruş bir göz doldurur. En çok <b>${cubK(it)} vuruşta</b> +${it.up + 1} olur.`}</p>` : ''}<div class="row"><button class="btn gold" data-a="dov" data-v="${k}" ${S.au < c ? 'disabled' : ''}>Çekici indir</button><span class="cost">${c ? fmt(c) + ' altın (sende ' + fmt(S.au) + ')' : 'İlk üç basamak Börteçin’den'}</span></div>`}</div>${mx ? '' : `<p class="note">Basamak hiç düşmez. +9 için en çok ${cubH(it)} vuruş kaldı.${k === 'silah' ? ' Silah +5, +7 ve +9’da parlar.' : ''}</p>`}${dm.mus > 0 && !mx ? `<div class="gmd"><i>${ic('anvil2')}</i><span><b>${dm.mus} örs muskası</b><small>${dm.mk === 0 ? 'Bekliyor, yanmaz' : 'Tutmayan vuruşta çubuk iki göz dolar'}</small></span><button class="btn sec" data-a="muska" aria-pressed="${dm.mk !== 0}">${dm.mk === 0 ? 'Kullan' : 'Sakla'}</button></div>` : ''}<div class="row"><button class="btn sec" data-a="birac">Üç eşyayı birleştir</button></div>`;
    },
    stage() { const S = G.S, it = S.eq.silah; return [Stage.weapon(G.weaponG()), { h: 2.1, w: 1.5, c: it ? RAR[it.ra].c : '#e3b04b', yaw: 1.2 }, it ? it.n + (it.up ? ' +' + it.up : '') : 'Silahın', it ? it.n : 'silah']; }
  },

  /* ---------- kader örsü ---------- */
  kader: {
    ad: 'Kader Örsü', st: 1,
    body(U_) {
      const S = G.S, it = S.eq.silah, s = U_.st, X = { alp: ['Ay ışığından dövülmüş eğri kılıç', 'Kor gibi yanan geniş pala'], yayci: ['Şimşek telli ak yay', 'Geyik boynuzundan yeşil yay'], kam: ['Tepesinde ay taşıyan gümüş asa', 'Köklerle sarılı mor asa'], boru: ['Kurt dişinden buz yatağanlar', 'Zümrüt gibi parlayan ikiz kama'] }[S.cls];
      if (!it) return '<h3>Örs boş</h3><p>Kader Örsü kuşandığın silahı baştan biçimler. Önce bir silah kuşan.</p>';
      return s.busy ? '<h3>Börteçin ateşe eğildi</h3><p>Demir, anlattığın şekli arıyor…</p><button class="btn sec" data-a="vazgec">Vazgeç</button>' : `<h3>Silahın nasıl görünsün?</h3><p>Anlat, Börteçin ona yeni bir biçim, bir ad ve bir öz versin. Gücü ve basamağı değişmez.</p><textarea rows="3" maxlength="240" placeholder="Hayalindeki silah" aria-label="Silahın görünümü">${esc(s.t || '')}</textarea><div class="sug">${X.map(x => `<button data-a="ornek" data-v="${esc(x)}">${x}</button>`).join('')}</div><div class="row"><button class="btn gold" data-a="biçim" ${S.dust < OZTZ ? 'disabled' : ''}>Yeniden döv</button><span class="cost">${OZTZ} düş tozu (sende ${S.dust})</span></div>${s.son ? `<div class="det"><h4>${esc(s.son.ad)}</h4><p>“${esc(s.son.soz)}”</p><p class="note">${esc(Dream.EGS[s.son.eg])}</p></div>` : ''}`;
    },
    after(U_, b) { const t = $('textarea', b); if (t) t.oninput = () => U_.st.t = t.value; },
    stage() { return PAN.demirci.stage(); }
  },

  /* ---------- tacir ---------- */
  tacir: {
    ad: 'Nar’ın tezgâhı',
    body() {
      const S = G.S, l = S.lvl, A = [['iksir', 'pot', '5 şifa iksiri', 'Canının yarısına yakınını geri verir.', 20 + l * 6], ['kutu', 'gift', 'Mühürlü kervan sandığı', 'İçinden seviyene uygun, bilinmeyen bir eşya çıkar.', KRVF.kutu(l)], ['toz', 'dust', '1 düş tozu', 'Umay ve Kader Örsü için.', KRVF.toz(l)]];
      return `<p class="cost">${fmt(S.au)} altının var</p><div class="li">${A.map(a => `<div>${ic(a[1])}<span><b>${a[2]}</b><small>${a[3]}</small></span><span class="k"><button class="btn ${S.au < a[4] ? 'sec' : ''}" data-a="al" data-v="${a[0]}" ${S.au < a[4] ? 'disabled' : ''}>${fmt(a[4])} altın</button>${S.au < a[4] ? `<small class="dn">${fmt(a[4] - S.au)} altın eksik</small>` : ''}</span></div>`).join('')}</div><p class="note" style="margin-top:12px">Nar gerçek para almaz. Altın avdan, görevden ve eritilen eşyadan gelir.</p>`;
    }
  },

  /* ---------- Korkut Ata ile sohbet ---------- */
  korkut: {
    ad: 'Korkut Ata',
    body(U_) { const H = UI.kh || (UI.kh = [{ role: 'assistant', content: 'Otur evlat. Ateş sıcak, gece uzun. Ne sormak istersin?' }]); return `<div class="chatp"><div class="msg">${H.map(m => `<p class="${m.role === 'user' ? 'u' : ''}">${esc(m.content)}</p>`).join('')}${U_.st.busy ? '<p>Korkut Ata kopuzunu ayarlıyor…</p>' : ''}</div><div><div class="sug">${['Bana bir av ver', 'Adımı söyle', 'Dünyanın altında ne var?', 'Bir bilmece sor'].map(x => `<button data-a="sor" data-v="${x}" ${U_.st.busy ? 'disabled' : ''}>${x}</button>`).join('')}</div><form><input maxlength="200" placeholder="Korkut Ata’ya yaz" aria-label="Mesajın" autocomplete="off"><button class="btn" ${U_.st.busy ? 'disabled' : ''}>Sor</button></form></div></div>`; },
    after(U_, b) { const m = $('.msg', b); m.scrollTop = 1e6; $('form', b).onsubmit = e => { e.preventDefault(); const t = str($('form input', b).value, 200).trim(); if (t) ACT.sor(t, U_); }; if (!Input.touch && !U_.st.busy) $('form input', b).focus(); }
  }
};
/** dilek sayfasının dalı */
const DALSVG = (() => { let y = ''; const R = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); }; for (let i = 0; i < 150; i++) { const t = R(i), x = 6 + t * 588, b = 86 - Math.sin(t * Math.PI) * 38, o = (R(i + 200) - .55) * 74, s = 5 + R(i + 400) * 8, a = R(i + 600) * 360; y += `<ellipse cx="${x.toFixed(0)}" cy="${(b + o).toFixed(0)}" rx="${s.toFixed(1)}" ry="${(s * .46).toFixed(1)}" transform="rotate(${a.toFixed(0)} ${x.toFixed(0)} ${(b + o).toFixed(0)})" fill="${['#e9b64a', '#c98a2c', '#7fae52', '#4f8a57', '#ffd98a'][i % 5]}" opacity="${(.55 + R(i + 800) * .45).toFixed(2)}"/>`; } return `<svg class="dal" viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M-10 104C120 66 220 50 330 54S520 70 610 98v16C520 84 420 68 330 68S130 84-10 118z" fill="#8d6a44"/><path d="M150 72C170 44 200 26 236 14M330 54c10-22 34-38 66-44M470 72c18-22 44-32 74-36M250 58C246 34 262 18 286 8" fill="none" stroke="#8d6a44" stroke-width="7" stroke-linecap="round"/>${y}</svg>`; })();
const heroStage = () => { const p = G.pl.p, S = G.S; return [Stage.hero(p), { h: 2.3, w: 1.7, c: UI.cur ? Menu.bul(UI.cur).r[2] : CCOL[S.cls], yaw: .35 }, S.name, S.name]; };

/* ---------- eylemler ---------- */
const byId = id => G.S.items.find(i => i.id === +id);
const ACT = {
  sec(v, U_) { if (SLOT[v]) return; U_.st.id = +v; UI.redraw(); },
  kusan(v, U_) { const it = byId(v); if (!it) return; const d = G.equip(it); UI.toast('Kuşandın: ' + (d >= 0 ? '+' : '−') + Sg.yaz(Math.abs(d)) + ' SG', d >= 0 ? 'good' : ''); UI.redraw(1); G.save(); },
  erit(v, U_) { const it = byId(v); if (!it) return; const r = G.melt([it]); Snd.fx('coin'); UI.toast('+' + r.au + ' altın' + (r.d ? ', +' + r.d + ' düş tozu' : ''), 'dust'); U_.st.id = 0; UI.redraw(); G.save(); },
  topluerit() { const S = G.S, L = S.items.filter(i => i.ra < 3 && !i.tk && !i.ul && S.eq[i.s] && itemPow(i) <= itemPow(S.eq[i.s])), r = G.melt(L); Snd.fx('coin'); UI.toast(L.length + ' eşya ayrıştı: +' + fmt(r.au) + ' altın' + (r.d ? ', +' + r.d + ' düş tozu' : ''), 'dust'); UI.redraw(); G.save(); },
  git(v) { const n = NPC[v]; UI.close(); UI.auto(0); G.way = { x: n.x, z: n.z, npc: v }; UI.toast(n.ad + ' yanına gidiyorsun', 'good'); },
  ycat() { if (!(G.S.yum > 0)) return; UI.close(); G.egg(1, 1); },
  pbak(v, U_) { U_.st.p = +v; U_.st.sil = -1; UI.redraw(1); }, mbak(v, U_) { U_.st.m = +v; UI.redraw(1); },
  msec(v) { G.S.mt = +v; G.recalc(); Snd.fx('horse'); if (G.pl.ride) { const f = G.pl.fly; G.pl.setRide(0); G.pl.setRide(1, f); } G.save(1); UI.redraw(); }, bin() { UI.close(); G.pl.mount(1, 0); },
  yanal(v) { G.S.pet = +v; G.recalc(); Snd.fx('quest', .6); G.save(1); UI.redraw(); }, oyna() { Stage.o?.b?.play('dance', 1.8); Snd.fx('egg'); G.pl.pet?.b.play('jump', 1); },
  birak(v, U_) { v = +v; if (U_.st.sil !== v) { U_.st.sil = v; UI.redraw(); return; } const S = G.S; S.pets.splice(v, 1); if (S.pet > v) S.pet--; S.dust++; U_.st.sil = -1; U_.st.p = S.pet; UI.toast('Göğe karıştı: +1 düş tozu', 'dust'); G.recalc(); G.save(1); UI.redraw(1); },
  boya(v) { G.S.dye = +v; G.look(); UI.dirty = 1; UI.redraw(1); G.save(); }, sac(v) { G.S.hair = +v; G.look(); UI.dirty = 1; UI.redraw(1); G.save(); }, kanat(v) { G.S.wst = +v; if (G.S.dk?.tak) G.S.dk.tak.kanat = null; G.look(); UI.redraw(1); G.save(); },
  davran(v) { UI.close(); Davran.yap(v); },
  sehre() { UI.close(); UI.tp(6, 58); }, bossa() { G.bosIs = Saat.ep(); Ote.git(BOSS_ORDER.indexOf(Saat.k(Saat.ep()))); }, oteye() { Ote.git(); },
  otlak(v) { Otlak.git(+v); },
  bolge(v) { const b = BIO[+v]; UI.close(); UI.auto(0); G.way = { x: b.x * 150, z: b.z * 150 }; UI.toast(b.ad + ' yolundasın', 'good'); },
  yanina(v) { const o = G.others.get(v); if (!o) return; UI.close(); UI.tp(o.pos.x + 2, o.pos.z + 2); }, oku(v, U_) { U_.st.r = +v; UI.redraw(); }, dlkon(v, U_) { U_.st.w = v; UI.redraw(); $('.dform input')?.focus(); }, dlkyaz() { $('.dform input')?.focus(); },
  kalite(v) { v = +v; if (v === Rn.qi) return; try { localStorage.setItem('ulukayin2.q', v); } catch (e) { } G.save(1); UI.toast('Görüntü yenileniyor'); setTimeout(() => location.reload(), 500); },
  ses() { Snd.mute(Snd.on); G.S.opt.mute = !Snd.on; G.save(); UI.redraw(); }, tam() { Tam.gec(); }, tamoto(v) { G.S.opt.tam = +v; G.save(); UI.redraw(); }, tamyon(v) { G.S.opt.yon = v || 0; G.save(); Tam.yon(); if (v && !Tam.acik) UI.toast('Yön, tam ekrana geçince kilitlenir'); UI.redraw(); },
  sifir(v, U_) { if (!U_.st.z) { U_.st.z = 1; UI.redraw(); return; } G.started = false; try { localStorage.removeItem(Net.yer); } catch (e) { } if (!Net.gm && Net.db && Net.uid && Net.canSync) Net.write(Net.path, { v: 0, seen: Date.now(), rp: [].concat(G.S.rp || [], G.S.kim).slice(-8) }); setTimeout(() => location.reload(), 900); UI.toast('Yolculuk siliniyor'); },
  ornek(v, U_) { U_.st.t = v; UI.redraw(); }, vazgec(v, U_) { U_.st.ab?.abort(); U_.st.busy = 0; UI.redraw(); },
  async dus(v, U_) {
    const S = G.S, t = dusAl(U_), free = !S.pets.length; if (!free && S.dust < YUMD) return;
    const p = await aiRun(U_, s => Dream.pet(t, s), () => { const L = Dream.local(t); L.ra = Dream.roll(); return L; }); if (!p) return; if (!free) S.dust -= YUMD; UI.close(); UI.eggOpen(p, 0, !free);
  },
  async 'biçim'(v, U_) {
    const S = G.S, t = (U_.st.t || '').trim(), it = S.eq.silah; if (!t) { UI.toast('Önce silahını anlat'); $('.pb textarea')?.focus(); return; } if (S.dust < OZTZ || !it) return;
    const w = await aiRun(U_, s => Dream.weapon(t, S.cls, s), () => Dream.localW(t)); if (!w) return; S.dust -= OZTZ; it.g = w.g; it.n = w.ad; it.eg = w.eg; it.soz = w.soz; U_.st.son = w; G.recalc(); Snd.fx('rare'); G.save(1); UI.redraw(1); if (Stage.o) Stage.hit = .5;
  },
  ors(v, U_) { U_.st.k = SLOT[v] ? v : U_.st.k; UI.redraw(); },
  dov(v, U_) { const it = G.S.eq[v]; if (!it || U_.st.dv) return; U_.st.dv = 1; $$('.pb .btn').forEach(b => b.disabled = true); let n = 0; const k = () => { Snd.fx('anvil'); Stage.hit = .22; if (++n < 3) return void setTimeout(k, 330); setTimeout(() => { U_.st.dv = 0; const r = G.upgrade(it); if (r === null) { UI.redraw(); return; } if (r) { Snd.fx(it.up >= 7 ? 'rare' : 'quest'); UI.toast('Demir tuttu: +' + it.up, 'good'); if (it.up === 9) UI.banner('Dokuzuncu basamak', it.n + ' artık göğü utandırıyor'); } else { Snd.fx('hurt'); UI.toast(cubK(it) <= 1 ? 'Tutmadı ama çubuk doldu. Sıradaki vuruş kesin' : 'Tutmadı. En çok ' + cubK(it) + ' vuruş kaldı', 'warn'); } if (UI.cur === 'demirci') UI.redraw(1); }, 360); }; k(); },
  al(v) { const S = G.S, l = S.lvl, c = { iksir: 20 + l * 6, kutu: KRVF.kutu(l), toz: KRVF.toz(l) }[v]; if (S.au < c) return; S.au -= c; if (v === 'iksir') { S.pot += 5; UI.toast('+5 iksir', 'good'); } else if (v === 'toz') { S.dust++; UI.toast('+1 düş tozu', 'dust'); } else G.drop([48, 44.6, 6.7, .67, .03], l + 1); Snd.fx('coin'); UI.dirty = 1; UI.redraw(); G.save(); },
  async sor(t, U_) { const H = UI.kh; if (U_.st.busy) return; H.push({ role: 'user', content: t }); const r = await aiRun(U_, s => Dream.korkut(H, s), () => Dream.localKorkut(t)); if (!r) { H.pop(); UI.redraw(); return; } H.push({ role: 'assistant', content: r.soz }); if (r.av && !G.S.bq) { const b = r.av === 1 ? G.newBq() : G.newBq(r.av.k, r.av.n); UI.toast('Yeni av: ' + b.n + ' ' + MOB[b.k].ad, 'good'); } Snd.fx('quest', .5); if (UI.cur === 'korkut') UI.redraw(); }
};
/** Claude'a sorar; izin yoksa ya da yanıt gelmezse yerel yorumla sürer; vazgeçilirse null döner */
async function aiRun(U_, ask, local) {
  const ab = U_.st.ab = new AbortController(), to = setTimeout(() => ab.abort('süre'), 45000); let late = 0; U_.st.busy = 1; UI.redraw(); const tm = setTimeout(() => late = 1, 44900);
  try { const r = Net.sample ? await ask(ab.signal) : await new Promise(r => setTimeout(() => r(local()), 900)); if (!U_.st.busy || U_.dead) return null; return r; }
  catch (e) { if (!U_.st.busy || U_.dead) return null; if (ab.signal.aborted && !late) return null; if (e?.code === 'not_granted') Net.sample = null; else console.warn('yorum', e?.code || e?.message); return local(); }
  finally { clearTimeout(to); clearTimeout(tm); U_.st.busy = 0; }
}

/* ---------- açma, kapama, yeniden çizme ---------- */
Object.assign(UI, {
  cur: null,
  /** açılır bölüm: hangisinin açık olduğu sayfa yeniden çizilince de korunur */
  ac(k, acik = 0) { const d = this.U_?.st.dt || {}; return `data-d="${esc(k)}" ${(k in d ? d[k] : acik) ? 'open' : ''}`; },
  /** sınıfın örnek yüzü */
  yuz(c, k) { const q = cleanP({ c, b: k ? 1 : 0, d: 2, k: 1, h: 1, t: 2, lv: 30, w: wGenome(c, 2) }); return Icon.hero(q.l, q.w); },
  /** harita: bölge adları telefonda da okunur boyda, kapılara ve birbirine değmeden */
  haritaAd(g, f, n, w) {
    const s = n / Math.max(220, w), a = 16 * s, k = 13 * s, B = [], R = n / 2; g.textAlign = 'center'; g.lineJoin = 'round';
    for (let i = 1; i < 6; i++) { const b = BIO[i], t = sev(b.lv[0]) + ' – ' + sev(b.lv[1]); let [x, y] = f(b.x * 300, b.z * 300); g.font = `700 ${a}px Marhey`; const h = g.measureText(b.ad).width / 2 + 4 * s; for (const q of B) if (Math.abs(q[0] - x) < q[2] + h && Math.abs(q[1] - y) < 34 * s) y += (y < q[1] ? -1 : 1) * (34 * s - Math.abs(q[1] - y)); const m = Math.sqrt(Math.max(0, R * R - (y - R) ** 2)) - 8 * s; x = clamp(x, R - m + h, R + m - h); if (!(m > h)) x = R; B.push([x, y, h, b.ad, t]); }
    for (const [x, y, , ad, t] of B) { g.strokeStyle = 'rgba(40,6,14,.88)'; g.font = `700 ${a}px Marhey`; g.lineWidth = 4 * s; g.strokeText(ad, x, y); g.fillStyle = '#ffe9c4'; g.fillText(ad, x, y); g.font = `700 ${k}px "Alegreya Sans"`; g.lineWidth = 3.2 * s; g.strokeText(t, x, y + 15 * s); g.fillStyle = '#ffd98a'; g.fillText(t, x, y + 15 * s); }
  },
  open(n, sek) { [n, sek] = Menu.yol(n, sek); $('#toasts .ipuc')?.remove(); this.dk = 0; if (!this.dkk) { this.dkk = 1; const P = $('#panel'), t = () => this.dk = performance.now(); P.addEventListener('click', e => e.target.closest('button, summary, [data-a]') && t(), true); P.addEventListener('submit', t, true); P.addEventListener('toggle', e => { const k = e.target.dataset?.d; if (k && this.U_) (this.U_.st.dt ||= {})[k] = e.target.open ? 1 : 0; }, true); } if (!this.cur) for (const d of [...$('#toasts').children]) { d.remove(); if (performance.now() - (d._t || 0) < 1200) this.bk.push(d); } if (!this.cur && this.bq?.length && performance.now() - (this.bz || 0) < 1500) { this.bg = (this.bg | 0) + 1; this.bw = 1; $('#ban').replaceChildren(); }
    const D = PAN[n]; if (!D || !G.pl) return; if (this.U_) { this.U_.dead = 1; this.U_.st.ab?.abort(); } this.dlgClose(); this.chatOpen(0); Input.k.clear(); this.cur = n; document.body.classList.add('pan');
    const tb = D.tabs, U_ = this.U_ = { n, st: {}, tab: sek && (tb?.some(t => t[0] === sek) || D.ic?.[sek]) ? sek : D.ilk?.() || tb?.[0][0] }, P = $('#panel'), W_ = $('.pw', P); P.hidden = false; W_.classList.toggle('nos', !D.st); W_.dataset.p = n; Menu.ciz(n, U_);
    this.prm = this.byn = 0; if (!this.prk) { this.prk = 1; this.parmak(); } const B = $('.pb', P); B.scrollTop = 0; B.onclick = e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { if (b.closest('form')) e.preventDefault(); ACT[b.dataset.a]?.(b.dataset.v, this.U_); } }; Snd.fx('open', .7); this.redraw(1); if (!Input.touch && !matchMedia('(pointer:coarse)').matches) $('.xb', P).focus({ preventScroll: true });
  },
  /** sayfa içi sekme */
  sekme(t) { const U_ = this.U_; if (!U_ || U_.tab === t) return; U_.tab = t; this.prm = 0; Menu.sekme(); $('.pb').scrollTop = 0; this.redraw(1); },
  /** sayfadaki düğmeye basılıyken yenilemeyi tutar, parmak kalkınca (dokunuş işlendikten sonra) bırakır */
  parmak() {
    const B = $('.pb'), son = () => { if (!this.prm) return; this.prm = 0; setTimeout(() => { if (!this.prm && this.byn) this.redraw(); }, 60); };
    B.addEventListener('pointerdown', e => { if (e.target.closest?.('[data-a], button, summary')) { this.prm = performance.now(); clearTimeout(this.prz); this.prz = setTimeout(son, 920); } }, true); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, son, true);
  },
  /** stg: vitrini de yenile */
  redraw(stg) {
    const U_ = this.U_, D = PAN[this.cur]; if (!D || !U_) return;
    /* parmak bir düğmenin üstündeyken sayfa yenilenirse düğme silinir, dokunuş boşa gider: parmak kalkana dek bekler */
    if (this.prm && performance.now() - this.prm < 900) { this.byn = stg || this.byn === 2 ? 2 : 1; return; } stg = stg || this.byn === 2; this.byn = 0; const B = $('.pb'), y = B.scrollTop; B.innerHTML = Menu.serit(this.cur) + D.body(U_); if (this.cur === 'ev' && $('.isl', B)) $('.sgs', B)?.after($('.isl', B)); B.scrollTop = y; D.after?.(U_, B); if (D.yeni) for (const b of $$('.tabs button')) if (b.dataset.p === this.cur) b.dataset.yn = D.yeni(b.dataset.t) || ''; Menu.isaret(); Menu.cip(); const yl = !D.st || !!D.yalin?.(U_), sd = $('.pw').classList; if (D.st && sd.contains('nos') !== yl) { sd.toggle('nos', yl); if (yl) { Stage.clear(); $('.ps').innerHTML = ''; } else stg = 1; } if (yl) { stg && Menu.pencere(); return; } if (!stg) return;
    const s = $('.ps'), H = D.resim?.(U_); s.classList.toggle('rsm', !!H); if (H) { Stage.clear(); s.onpointerdown = s.onpointermove = null; s.classList.remove('yuk'); s.innerHTML = H; }
    else { const r = D.stage(U_), al = D.alt?.(U_) || ''; if (r[0].b?.wn?.length && !r[1].im) { const e = this.cur === 'ev'; r[1] = { ...r[1], h: Math.max(r[1].h || 2.2, e ? 2.75 : al ? 2.8 : 3.3), ...(e ? {} : { ly: .36 }) }; } /* kanat uçları sığsın */ if (al && this.cur !== 'ev' && matchMedia('(max-width: 699px) and (orientation: portrait)').matches) r[1] = { ...r[1], h: (r[1].h || 2.2) * 1.32, w: (r[1].w || 1.7) * 1.1, ly: .27 }; else if (!['ev', 'kader', 'demirci', 'umay'].includes(this.cur) && !r[1].im && !((r[1].w || 0) > 3) && matchMedia('(max-width: 699px) and (orientation: portrait)').matches) r[1] = { ...r[1], h: (r[1].h || 2.2) * 1.14, ly: Math.min(r[1].ly ?? .46, .25) }; s.classList.toggle('alv', !!al); s.innerHTML = `<div class="cap ${al ? 'cal' : ''}">${Menu.plaka?.(U_) || ''}<b>${esc(r[2])}</b><span class="ru">${[...Runes(r[3])].slice(0, 14).join('')}</span>${al}</div>${D.ust?.(U_) || ''}${r[1].im ? `<img class="onr" alt="" src="${r[1].im}">` : ''}`; Stage.show(s, r[0], r[1]); }
    Menu.pencere();
    $$('.alt, .ustk', s).forEach(e => { e.addEventListener('pointerdown', v => v.stopPropagation()); e.onclick = v => { const b = v.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a]?.(b.dataset.v, this.U_); }; });
  },
  close() { if (!this.cur) return; this.prm = this.byn = 0; if (this.U_) { this.U_.dead = 1; this.U_.st.ab?.abort(); } this.cur = null; this.U_ = null; $('#panel').hidden = true; document.body.classList.remove('pan'); $('.pb').innerHTML = ''; if ($('#egg').hidden) Stage.clear(); Snd.fx('ui'); $('#c').focus?.(); const b = this.bk; this.bk = []; b.forEach((d, i) => setTimeout(() => this.pushT(d), 250 + i * 350)); if (this.bw) setTimeout(() => this.bw && this.bsr(), 300); },
  /** ışınlanma */
  tp(x, z) { const p = G.pl; if (!p.alive) return; if (Math.hypot(x, z) < W.R && !DAG.bos(x, z, 1.5)) { const q = DAG.yakin(x, z, 3); x = q.x; z = q.z; } if (G.combat > 2.5) { this.toast('Savaşırken ışınlanamazsın'); return; } const P = p.pos; G.way = null; this.auto(0); Fx.pillar(P, 1.6, 14, '#8ff0e0', 1); Snd.fx('quest'); Rn.black_ = 1; setTimeout(() => { if (p.ride) p.setRide(0); p.wolf || (p.vy = 0); P.set(x, walkH(x, z), z); p.vel.set(0, 0, 0); p.eng = false; p.target = null; if (p.pet) p.pet.pos.set(x + 1.4, walkH(x + 1.4, z), z + 1); G.cam.snap = 1; G.cam.yaw = Math.atan2(-x, -z) + (Math.hypot(x, z) > 90 ? PI : 0); Fx.pillar(P, 1.6, 14, '#8ff0e0', 1.2); Rn.black_ = 0; }, 380); },

  /* ---------- yumurta töreni ---------- */
  /** don: tören Yoldaş sayfasından açıldıysa oraya, yeni yavru seçili olarak döner */
  eggOpen(pet, yum, don = yum) {
    if (this.cur) this.close(); this.dlgClose(); const E = $('#egg'), s = $('.es', E), t = $('.et', E), C = EL[pet.el].c; E.classList.remove('on10'); t.onclick = null; E.hidden = false; G.eggOn = 1; document.body.classList.add('pan'); Input.k.clear(); let n = 0, done = 0; Mdl.load(petSpec(pet.g).m); const o = Stage.egg(C, pet.g, pet.ra); Stage.show(s, o, { h: 1.62, w: 1.5, c: C, yaw: .25, spin: 0 }); Stage.shk = 0; Snd.fx('open');
    t.innerHTML = '<h2>Yumurta sıcacık</h2><p>İçinde bir şey kıpırdıyor. Üç kez dokun.</p>';
    const tap = () => { if (done) return; n++; Stage.shk = 1; Snd.fx('egg', .6 + n * .2); if (n === 1) t.innerHTML = '<h2>Seni duydu</h2><p>Kabuğa içeriden vuruyor.</p>'; else if (n === 2) t.innerHTML = '<h2>Çatlıyor</h2><p>Bir kez daha.</p>'; else { done = 1; setTimeout(() => { o.open(); if (pet.g.wing) Stage.opt.h = 1.95; Stage.shk = 0; Stage.fl = 1; Snd.fx('rare'); Snd.fx('egg', 1.2); }, 420); setTimeout(show, 1500); } };
    const show = () => { t.innerHTML = `<h2>${esc(pet.ad)}</h2><p class="row" style="justify-content:center">${rarTag(pet.ra)}<span class="tag" style="--c:${C}">${EL[pet.el].ad}</span></p><p>${pet.soz ? '“' + esc(pet.soz) + '”' : 'Seni görür görmez peşine takıldı.'}</p><div class="row" style="justify-content:center"><button class="btn gold">Yanıma gel</button>${G.S.pets.length ? '<button class="btn sec">Yoldaşlara ekle</button>' : ''}${yum && G.S.yum > 1 ? `<button class="btn sec">Sıradakini çatlat (${G.S.yum - 1})</button>` : ''}</div>`; const L = $$('.btn', t); L[0].focus({ preventScroll: true }); L.forEach((b, i) => b.onclick = () => i === L.length - 1 && yum && G.S.yum > 1 ? al(0, 1) : al(i ? 0 : 1)); }; const al = (act, sr) => { if (E.hidden) return; if (yum) G.S.yum = Math.max(0, (G.S.yum || 0) - 1); Yum.say(pet.ra); E.hidden = true; G.eggOn = 0; document.body.classList.remove('pan'); Stage.clear(); s.onclick = null; if (don) pet.yn = 1; G.addPet(pet, act); if (sr && G.S.yum > 0) return G.egg(1, 1); if (don) { this.open('yoldas', 'pet'); if (this.cur === 'yoldas') { this.U_.st.p = Math.max(0, G.S.pets.indexOf(pet)); this.redraw(1); } this.toast(pet.ad + (act ? ' artık yanında' : ' yoldaşlarının arasında'), 'pet'); UI.dirty = 1; return; } const P = G.pl.pet?.pos || G.pl.pos; Fx.burst(P, 40, C, { v: 5, y: .6 }); UI.dirty = 1; };
    s.onclick = tap; s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } }; s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', 'Yumurtaya dokun'); if (!Input.touch) s.focus({ preventScroll: true });
  }
});
