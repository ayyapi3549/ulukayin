'use strict';
/* ==================== ARAYÜZ ==================== */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MC = [[70, 150, 122], [128, 152, 66], [196, 118, 44], [214, 160, 128], [198, 218, 232], [84, 38, 40]];
const UI = {
  dirty: 1, t: 0, near: null, say: {},
  init() {
    const kb = document.createElement('canvas'); kb.width = 480; kb.height = 40; kilimBand(kb.getContext('2d'), 0, 0, 480, 40, 11, KC[0]); document.documentElement.style.setProperty('--kb', `url(${kb.toDataURL()})`); this.o = $('#o'); this.g = this.o.getContext('2d');
    const S = { atk: 'kilic', rol: 'roll', jmp: 'jump', mnt: 'horse' }; for (const k in S) $('#' + k).insertAdjacentHTML('afterbegin', ic(S[k])); $('#pot').insertAdjacentHTML('afterbegin', ic('pot')); $('#mb').innerHTML = ic('menu'); $('#cb i').innerHTML = ic('chat'); $('.xb').innerHTML = ic('x');
    const hold = (id, f, up) => { const e = $(id); e.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); f(); }); if (up) for (const n of ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture']) e.addEventListener(n, up); e.addEventListener('keydown', v => { if (v.key === 'Enter') f(); }); };
    hold('#atk', () => this.act()); hold('#rol', () => G.pl.roll()); hold('#jmp', () => { Input.up = 1; G.pl.jump(); }, () => Input.up = 0); hold('#pot', () => G.pl.potion()); hold('#mnt', () => { const p = G.pl; p.mount(p.ride ? 0 : 1, 0); }); $$('.sk').forEach(b => { b.addEventListener('pointerdown', v => { v.preventDefault(); G.pl.bas(+b.dataset.i); }); b.addEventListener('keydown', v => { if (v.key === 'Enter') G.pl.bas(+b.dataset.i); }); });
    Tus.kur();
    const kbd = { atk: 'F', rol: '⇧', jmp: '␣', pot: 'Q', mnt: 'R' }; for (const k in kbd) $('#' + k).insertAdjacentHTML('beforeend', `<kbd>${kbd[k]}</kbd>`);
    this.M = [['ev', 'man', _t('k5m02d4', 'Kahraman'), ''], ['bugun', 'gunes', _t('hsgjjm1', 'Bugün'), ''], ['guclen', 'guclen', _t('zc4ein4', 'Güçlen'), ''], ['hediye', 'gift', _t('noxpiq4', 'Hediyeler'), ''], ['canta', 'bag', _t('bl0be56', 'Çanta'), 'I'], ['yoldas', 'paw', _t('i4io5eb', 'Yoldaş'), 'P'], ['destan', 'tomar', _t('lscpita', 'Destan'), ''], ['kisi', 'bolt', _t('1m3fwzu', 'Beceriler'), 'K'], ['dolap', 'dolap', _t('ej6g1uh', 'Dolap'), 'V'], ['unvan', 'unvan', _t('3sizn61', 'Unvan'), 'U'], ['etkin', 'etkin', _t('o235uwg', 'Etkinlik'), 'T'], ['ada', 'ada', _t('9gbkjwp', 'Bosslar'), 'H'], ['zindan', 'zindan', _t('wr4fl6x', 'Zindan'), ''], ['yurt', 'yurt', _t('su08n01', 'Yurdum'), ''], ['birles', 'birles', _t('q5ax91f', 'Birleştir'), ''], ['gelis', 'gelis', _t('g1luusc', 'Geliştir'), ''], ['kitap', 'kitap', _t('tzo5290', 'Kitap'), 'Z'], ['arena', 'arena', _t('c6bdpd1', 'Meydan'), ''], ['oba', 'oba', _t('3qwa703', 'Oba'), 'Y'], ['harita', 'map', _t('w42z81s', 'Harita'), 'M'], ['dukkan', 'dukkan', _t('zpfbznn', 'Dükkân'), 'B'], ['yol', 'yol', _t('endso5y', 'Sezon'), 'N'], ['sira', 'cup', _t('3yzatwr', 'Sıralama'), 'L'], ['dilek', 'rib', _t('wy35izo', 'Dilek'), 'J'], ['dost', 'chat', _t('lfw1eqw', 'Dostlar'), 'G'], ['ayar', 'gear', _t('dz2ynqj', 'Ayarlar'), 'O']]; Menu.kur(); $('#mb').onclick = () => this.menu(); $('#kis').innerHTML = ['dukkan', 'yol'].map(k => { const m = this.M.find(q => q[0] === k); return `<button data-p="${k}">${ic(m[1])}<span>${m[2]}</span><em class="nb" data-nb="${k}" hidden></em></button>`; }).join(''); $('#kis').onclick = e => { const b = e.target.closest('button'); b && this.open(b.dataset.p); }; $('#me').onclick = () => this.open('ev'); $('#mini').onclick = () => this.open('harita'); $('#boss').onclick = () => this.open('ada', 'saat'); $('#on').onclick = () => this.open('dost');
    $('#auto').onclick = () => this.auto(); $('.qt').onclick = () => this.auto(); $('.qd').innerHTML = ic('tomar'); $('.qd').onclick = () => this.open('destan'); $('#cb').onclick = () => this.chatOpen(); Davran.kur(); Tam.kur(); $('.xb').onclick = () => this.close(); $('#panel').addEventListener('pointerdown', e => { if (e.target.id === 'panel') this.close(); }); $('#dead .btn').onclick = () => G.pl && !G.pl.alive && G.revive();
    $('#etk').onclick = () => { const a = Etk.an(); a.canli ? Etk.katil(a.k, a.e) : this.open('etkin'); }; $('#ek button').onclick = () => Zindan.on ? Zindan.cik(_t('ibmg4x0', 'Zindandan çıktın')) : Arena.on ? Arena.cik(_t('r4dhz19', 'Meydandan çekildin')) : Kule.on ? Kule.in_(_t('cai4jt7', 'Kuleden indin')) : Etk.birak(_t('wxlir9b', 'Etkinlikten ayrıldın')); { const e = $('#olta'), u = () => Balik.dugme(0); e.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); e.setPointerCapture?.(v.pointerId); Balik.dugme(1); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(n, u); addEventListener('blur', u); }
    this.resize(); Net.onpeers = () => this.dirty = 1; Net.onlb = () => this.cur === 'sira' && this.redraw(); Net.onwish = () => { World.ribbons(Net.wishes.length); this.cur === 'dilek' && this.redraw(); }; document.addEventListener('click', e => { if (e.target.closest('button')) Snd.fx('ui'); });
  },
  resize() { const d = Math.min(2, devicePixelRatio || 1); this.d = d; this.adCache?.clear(); this.o.width = Rn.w * d; this.o.height = Rn.h * d; },
  /** menü düğmesi: kahraman sayfasını açar, açıksa kapatır */
  menu(v) { if (v === 0) return; this.cur ? this.close() : this.open('ev'); },
  busy() { return !!(this.cur || !$('#dlg').hidden || !$('#egg').hidden); },
  /** kendiliğinden açılan sayfa ve sahneler, oyuncu yazışırken de bekler */
  mesgul() { return this.busy() || Soh.acik(); },
  enter() { $('#hud').hidden = false; $('#title').hidden = true; $('#title').innerHTML = ''; this.dirty = 1; if (Input.touch || matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch'); },
  auto(v) { v = v ?? !G.auto; if (v && Etk.on?.k === 'yaris') { this.toast(_t('gq0lyx8', 'Yarışta dizgin sende')); v = 0; } G.auto = v ? 1 : 0; G.way = null; { const k = G.avSec; if (k && !(v && Otlak.liste().some(o => o.k === k && dist2(G.pl.pos.x, G.pl.pos.z, o.x, o.z) < 70))) G.avSec = null; } $('#auto').setAttribute('aria-pressed', !!v); if (v) { Auto.pause = 0; Auto.nT = 0; } else if (G.pl?.fly) G.pl.vy = 0; },
  key(e) { const c = e.code; if (c === 'Escape') { if (this.cur) this.close(); else if (!$('#dlg').hidden) this.dlgClose(); else this.menu(0); return 1; } if (c === 'Enter' && !this.busy()) { this.chatOpen(1); return 1; } const m = this.M.find(m => _t('wqdxobc', 'Key') + m[3] === c); if (m && $('#egg').hidden && $('#dlg').hidden) { this.cur === m[0] ? this.close() : Rehber.ac(m[0]); return 1; } return 0; },
  joy(dx, dy, on) { const j = $('#joy'); j.classList.toggle('on', !!on); j.firstChild.style.transform = on ? `translate(${dx}px,${dy}px)` : ''; },

  /* ---------- etkileşim ---------- */
  act() { const p = G.pl; if (!p?.alive || this.busy()) return; if (Balik.on) return; if (this.near && !(p.target?.alive && p.eng)) { this.near.giz ? Gizli.dokun(this.near.giz) : this.near.tug ? ACT.tugac() : this.near.k === 'agac' ? this.open('dilek') : this.talk(this.near.k); return; } p.attackBtn(); },
  tap(x, y) { const p = G.pl; if (!p || this.busy()) return; const c = Rn.cam; let b = null, bd = 46; const T = (o, pos, h, r, f) => { _v.set(pos.x, pos.y + h * .5, pos.z).project(c); if (_v.z > 1) return; const X = (_v.x * .5 + .5) * Rn.w, Y = (.5 - _v.y * .5) * Rn.h, dz = c.position.distanceTo(pos), px = Rn.h / (2 * Math.tan(c.fov * PI / 360)) / dz, d = Math.max(0, Math.abs(X - x) - r * px) + Math.max(0, Math.abs(Y - y) - h * .5 * px); if (d < bd && dz < 90) { bd = d + dz * .02; b = f; } }; for (const f of G.foes()) T(f, f.pos, Math.min(f.h, 9), f.r, () => { p.ride && p.mount(0); p.engage(f); Snd.fx('ui'); }); for (const n of G.npcs) T(n, n.pos, 2.1, .6, () => { if (n.pos.distanceTo(p.pos) < 5) this.talk(n.k); else { G.way = { x: n.pos.x, z: n.pos.z, npc: n.k }; } }); T(0, World.wishAt, 5, 2.6, () => { if (World.wishAt.distanceTo(p.pos) < 7) this.open('dilek'); else G.way = { x: World.wishAt.x, z: World.wishAt.z, tree: 1 }; }); if (b) b(); },
  nextT() { const p = G.pl, L = G.foes().filter(f => f.pos.distanceTo(p.pos) < 30).sort((a, b) => a.pos.distanceTo(p.pos) - b.pos.distanceTo(p.pos)); if (L.length) p.target = L[(L.indexOf(p.target) + 1) % L.length]; },
  sk(i) { const b = $$('.sk')[i]; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 130); Tus.bas(b); },

  /* ---------- bildirimler ---------- */
  toast(t, k = '') { const d = document.createElement('div'); d.className = 'to ' + k; d.textContent = t; this.pushT(d); }, 
  /* Sayfa açıkken gelen haber sayfanın üstünü kapatmaz: oyuncunun o anki dokunuşuna cevap değilse sayfa kapanana dek sırada bekler. */
  bk: [], dk: 0, benim() { return !this.cur || performance.now() - this.dk < 1600; },
  pushT(d, hemen) { if (!hemen && !this.benim()) { this.bk = this.bk.filter(x => x.textContent !== d.textContent).concat(d).slice(-3); return; } const T = $('#toasts'); for (const c of [...T.children]) if (c.textContent === d.textContent) c.remove(); d._t = performance.now(); T.append(d); while (T.children.length > (this.cur ? 3 : 2)) T.firstChild.remove(); setTimeout(() => d.remove(), this.cur ? 3700 : d.textContent.length > 46 ? 3300 : 2300); },
  loot(it, on) { const d = document.createElement('div'); d.className = 'to'; d.innerHTML = `<img alt="" src="${Icon.item(it, G.S.cls)}"><span style="color:${RAR[it.ra].c}">${esc(it.n)}<small>${radSlot(it.ra, it.s)}${on ? _t('0n6moh6', ', kuşandın') : ''}</small></span>`; this.pushT(d); },
  bsil() { this.bg = (this.bg | 0) + 1; this.bq = []; this.bw = 0; $('#ban').replaceChildren(); },
  banner(t, s = '', k = '') {
    const D = k === 'turtle' ? 4.5 : k === 'rg' ? 1.7 : 2.5; this.bq = this.bq || []; if (k === 'rg' && (this.bq.length || this.cur)) return; if (this.cur && this.benim()) { this.toast(t + (s && s.length < 80 ? ' · ' + s : ''), 'good'); return; }
    this.bq.push([t, s, k, D]); if (this.bq.length > 4) this.bq.splice(1, 1); if (this.bq.length === 1) this.bsr();
  },
  /** sıradaki büyük yazıyı gösterir; sayfa açıksa kapanmasını bekler */
  bsr() { if (!this.bq?.length) return; if (this.cur) { this.bw = 1; return; } this.bw = 0; this.bz = performance.now(); const [a, b, c, d] = this.bq[0]; const e = document.createElement('div'); e.className = c; e.style.setProperty('--d', d + 's'); e.innerHTML = `<h2>${esc(a)}</h2><p>${esc(b)}</p>`; $('#ban').replaceChildren(e); const g = this.bg; setTimeout(() => { if (g !== this.bg) return; this.bq.shift(); this.bq.length ? this.bsr() : $('#ban').replaceChildren(); }, d * 1000 + 420); },
  region(b) { if (!Cine.on) this.banner(b.ad, b.alt, 'rg'); },
  chat(n, t, k, kisi) { const p = document.createElement('p'); p.className = k; if (kisi) p.dataset.k = kisi; if (n) { const b = document.createElement('b'); b.textContent = n; if (k === 'bot' || k === 'ark') { const s = document.createElement('small'); s.textContent = k === 'bot' ? ' (gezgin)' : ` ${_t('xjcn7eh', '(arkadaş)')}`; b.append(s); } p.append(b, ' '); } p.append(t); const L = $('#log'), A = $('#chat').classList.contains('open'), dip = L.scrollHeight - L.scrollTop - L.clientHeight < 40; if (A) p.classList.add('gec'); L.append(p); while (L.children.length > 40) L.firstChild.remove(); if (A && dip) L.scrollTop = 1e6; if (k === 'sys') Haber.duz((n ? n + ' ' : '') + t); },
  sayIt(t) { t = str(t, 120).trim(); if (!t) return; this.chat(G.S.name, t, 'net'); G.pl.say = { t, e: G.now + 6 }; Net.ev('c', HSOZ.includes(t) ? Dil.tr(t) : t); if (!Net.n && !this.sn) { this.sn = 1; setTimeout(() => this.chat('', _t('wgjutnb', 'Şu an bu dünyada başka oyuncu yok. Dostlar menüsünden çağırabilirsin.'), 'sys'), 700); } },
  dead(v) { $('#dead').hidden = !v; if (v) $('#dead p').textContent = pick(rnd, [_t('4ujkhi3', 'Kökler seni tutuyor. Birazdan kalkacaksın.'), _t('blg30lg', 'Silahını güçlendir, bir iksir al, yeniden dene.'), _t('xhesybm', 'Boz Ata bile bir kez düştü.')]) + ([...G.others.values()].some(o => o.alive && o.pos.distanceTo(G.pl.pos) < 60) ? ` ${_t('6b4bcky', 'Yakındaki dostun yanına gelirse seni hemen kaldırır.')}` : ''); }, dieT(t) { const s = Math.max(0, Math.ceil(t)); if (s !== this.dts) { this.dts = s; $('#dead .btn').textContent = _t('5ayyl8t', 'Kalk ({0})', s); } },
  questNew(q) { setTimeout(() => this.banner(q.ad, q.s), 700); $('#quest').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 }); },

  /* ---------- konuşma ---------- */
  dlg(img, name, role, text, btns, rw) { const d = $('#dlg'); d.hidden = false; G.dialog = true; $('img', d).src = img; $('h3', d).innerHTML = esc(name) + (role ? `<small>${esc(role)}</small>` : ''); const p = $('p', d); clearInterval(this.ty); let i = 0; const full = text; p.textContent = ''; this.ty = setInterval(() => { i += 2; p.textContent = full.slice(0, i); if (i % 8 === 0) Snd.fx('ui'); if (i >= full.length) clearInterval(this.ty); }, 26); d.onclick = e => { if (!e.target.closest('button')) { clearInterval(this.ty); p.textContent = full; } }; const r = $('.row', d); r.innerHTML = rw ? `<span class="rw">${rw}</span>` : ''; btns.forEach(([t, f, c], n) => { const b = document.createElement('button'); b.className = 'btn ' + (c || (n ? 'sec' : '')); b.textContent = t; b.onclick = () => { this.dlgClose(); f && f(); }; r.append(b); }); clearTimeout(this.dt); if (G.auto && btns[0]) this.dt = setTimeout(() => { if (!d.hidden && G.auto) $('.btn', d)?.click(); }, 1800 + full.length * 26); Input.k.clear(); },
  dlgClose() { $('#dlg').hidden = true; G.dialog = false; clearInterval(this.ty); clearTimeout(this.dt); },
  /** ekrandaki büyük yazı, bildirim ve kutuların yerleri: dünyadaki isim ve sayılar bunların üstüne yazılmaz */
  ort(x, y, f, t, w) {
    if (this.on_ !== U.uTime.value) { this.on_ = U.uTime.value; if ((this.om_ = (this.om_ | 0) + 1) % 8 === 1) { const L = this.ol_ = []; for (const e of document.querySelectorAll('#ban div, #kay, #sgp, #toasts .to, #tgt, #quest, #dlg, #ek')) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (r.width > 4 && r.height > 4) { const c = e.parentElement?.id === 'ban' ? Math.max(0, (r.width - 460) / 2) : 0; L.push([r.left + c, r.top, r.right - c, r.bottom]); } } } }
    const L = this.ol_; if (!L?.length) return false; const s = +(/(\d+(?:\.\d+)?)px/.exec(f)?.[1] || 14), g = (w ?? String(t).length * s * .5) / 2; for (const r of L) if (x + g > r[0] && x - g < r[2] && y > r[1] - 1 && y - s * .8 < r[3] + 1) return true; return false;
  },
  talk(k) {
    const n = NPC[k], S = G.S, q = G.Q; if (!n || this.busy()) return; if (G.pl.ride) G.pl.mount(0); const img = Icon.hero(n.o), bye = [_t('32n266w', 'Esen kal'), null, 'sec']; Snd.fx('open'); const npc = G.npcs.find(x => x.k === k); if (npc && !n.sit && !n.act) npc.b.play('wave', 1.6);
    if (q && q.npc === k && S.qs) { const L = [_t('ftlku3i', '{0} deneyim', Sg.yaz(G.qxp(q))), q.au ? _t('tpcnlk3', '{0} altın', q.au) : '', q.dust ? _t('emazcym', '{0} düş tozu', q.dust) : '', q.it ? radSlot(q.it[1], q.it[0]) : '', q.mount ? _t('enat901', 'Tulpar') : '', q.wing ? _t('jsgzv9r', 'Bahar Kanadı') : '', q.ulu ? Gan.uluAd(0) : ''].filter(Boolean).join(' · '); Destan.teslim(q, k, L); return; }
    const qh = q && !S.qs; if (k === 'umay') { const B = [[_t('lp53nyz', 'Düşümü anlat'), () => this.open('umay')], [_t('udqcmns', 'Yoldaşlarım'), () => this.open('yoldas')], bye]; if (qh && q.t === 'hatch') { this.auto(0); this.dlg(img, n.ad, n.rol, _t('7wrj4bo', 'Şu yumurtayı görüyor musun? İçi boş. Sen düşünü anlatınca dolacak. İlki benden.'), B.slice(0, 1)); } else this.dlg(img, n.ad, n.rol, DIALOG.umay, B); return; }
    if (k === 'temir') { if (qh && q.t === 'up') this.auto(0); this.dlg(img, n.ad, n.rol, qh && q.t === 'up' ? _t('98ifck2', 'Silahını örse koy. Üç kere dövelim, sesi değişsin.') : DIALOG.temir, [[_t('j72uenk', 'Silah döv'), () => this.open('demirci')], [_t('t4tbvux', 'Kader Örsü'), () => this.open('kader')], bye]); return; }
    if (k === 'ilan') { this.dlg(img, n.ad, n.rol, S.bq ? _t('uv6jeew', 'Taşta senin adın var: {0}, {1}/{2}. Bitirmeden silmem.', MOB[S.bq.k].ad, S.bq.p, S.bq.n) : DIALOG.ilan, S.bq ? [[_t('qld1lgl', 'Ava dön')], bye] : [[_t('73ouztx', 'İlan al'), () => { const b = G.newBq(); this.toast(_t('08yrwvs', 'Yeni av: {0} {1}', b.n, MOB[b.k].ad), 'good'); }], bye]); return; }
    if (k === 'tacir') { this.dlg(img, n.ad, n.rol, DIALOG.tacir, [[_t('4rbnwl4', 'Tezgâha bak'), () => this.open('tacir')], bye]); return; }
    if (k === 'ayazata') { const y = new Date().toDateString(); if (S.nar === y) this.dlg(img, n.ad, n.rol, _t('nnlkkrs', 'Bugünün armağanını aldın. Yarın yine gel, çuval dipsiz.'), [bye]); else this.dlg(img, n.ad, n.rol, _t('xh4fqm0', '{0} Al, çuvaldan sana bir yumurta düştü.', DIALOG.ayazata), [[_t('5bcbvk7', 'Armağanı aç'), () => { S.nar = y; S.dust += 2; S.pot += 5; this.toast(_t('20nuhb9', '+2 düş tozu, +5 iksir'), 'dust'); Yum.gd.n++; G.save(1); G.egg(1); }, 'gold'], bye]); return; }
    if (k === 'korkut') { this.dlg(img, n.ad, n.rol, qh ? _t('a3hvfw7', '{0} Dönünce konuşuruz.', q.nd || DST[S.q]?.nd || _t('fnpxqbe', 'Yolun belli: {0}.', q.s)) : DIALOG.korkut, [[_t('ruv7hgx', 'Sohbet et'), () => this.open('korkut')], bye]); }
  },
  idle(m, xp, au) { const h = Math.floor(m / 60), t = _t('5wjb0a4', '{0} dakika', (h ? `${_t('dkb5ahi', '{0} saat', h)} ` : '') + Math.round(m % 60)), p = G.S.pets[G.S.pet]; this.dlg(p ? Icon.pet(G.petG(p)) : Icon.hero(G.pl.p.l, G.pl.p.w), p ? p.ad : _t('nzxo0zi', 'Kökler'), p ? _t('da2qe0k', 'yoldaşın') : '', _t('oujef0v', 'Sen yokken {0} geçti. Boş durmadık.', t), [[_t('lg5b7lh', 'Topla'), () => { G.addXp(xp); G.gold(au); }, 'gold']], _t('35mimsc', '+{0} deneyim · +{1} altın', fmt(xp), fmt(au))); },

  /* ---------- her karede ---------- */
  frame(dt) {
    const p = G.pl, S = G.S; if (!p) return; this.t -= dt; const w = (e, v) => { v = clamp(v, 0, 1); const s = 'scaleX(' + v.toFixed(3) + ')'; if (e._s !== s) { e._s = s; e.style.transform = s; } }, B = this.B || (this.B = { hp: $('#me .hp u'), he: $('#me .hp em'), mp: $('#me .mp u'), xp: $('#me .xp u'), sk: $$('.sk'), tg: $('#tgt'), tb: $('#tgt b'), tu: $('#tgt .hp u'), te: $('#tgt .hp em'), po: $('#tgt .den'), pu: $('#tgt .den u'), ko: $('#kom'), kn: $('#kom b'), ku: $('#kom u') }); w(B.hp, p.hp / p.max); w(B.mp, p.mp / p.mpm); w(B.xp, S.xp / xpNeed(S.lvl));
    Tus.kare(B, p, S);
    const KO = G.kom, kv = KO.n > 2; if (B.kv !== kv) { B.kv = kv; B.ko.classList.toggle('on', kv); } if (kv && B.kc !== KO.n) { B.kc = KO.n; B.kn.textContent = KO.n; B.ko.dataset.k = KO.n >= 50 ? 3 : KO.n >= 25 ? 2 : KO.n >= 10 ? 1 : 0; B.kn.animate?.([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 160 }); } if (kv) w(B.ku, KO.t / 3.2); Sg.adim(dt); if (this.t <= 0) { this.t = .14; this.slow(); } if (this.dirty) { this.dirty = 0; this.full(); } if (!Serin.on) { this.draw2d(dt); this.mini(dt); }
  },
  slow() {
    const p = G.pl, B = this.B, S = G.S, P = p.pos; if (G.xpf) { Fx.float(V3(P.x, P.y + (p.ride ? 3.4 : 2.8), P.z), _t('5jhan2p', '+{0} deneyim', Sg.yaz(G.xpf)), '#d9b8ff', .85, { d: 1.35 }); } G.xpf = 0; { const t = Sg.sk(p.hp) + ' / ' + Sg.sk(p.max); if (B.he.textContent !== t) B.he.textContent = t; } { const k = p.ride ? 'up' : 'jump', b = $('#jmp'); if (this.jk !== k + p.fly) { this.jk = k + p.fly; Tus.res(b, k); b.classList.toggle('inis', !!(p.ride && p.fly)); b.setAttribute('aria-label', p.ride ? p.fly ? _t('pfpuhz3', 'Yere in') : _t('qxfup6f', 'Yerden süzül') : _t('zjc5vt1', 'Zıpla')); } } const boss = G.bos(75), t = boss || (p.target?.alive ? p.target : null); B.tg.hidden = !t; if (t) { B.tg.classList.toggle('big', !!boss); const ks = boss?.kisi?.() || 0, n = t.name + ' · ' + sev(t.lv); if (B.tb.textContent !== n) B.tb.textContent = n; B.tu.style.transform = 'scaleX(' + clamp(t.hp / t.max, 0, 1).toFixed(3) + ')'; { const f = clamp(t.hp / t.max, 0, 1), m = t.soloHp ? t.soloHp() : t.max, y = t.bek !== undefined ? _yz(Math.ceil(f * 100)) : Sg.sk(m * f) + ' / ' + Sg.sk(m); if (B.te.textContent !== y) B.te.textContent = y; } const po = t.poi !== undefined; B.po.hidden = !po; if (po) { B.po.classList.toggle('kir', t.stag > 0); B.pu.style.transform = 'scaleX(' + (t.stag > 0 ? clamp(t.stag / 4.6, 0, 1) : 1 - t.poi).toFixed(3) + ')'; } }
    let nr = null, nd = 4.6; for (const n of G.npcs) { const d = n.pos.distanceTo(P); if (d < nd) { nd = d; nr = n; } } if (!nr && World.wishAt.distanceTo(P) < 4.5) nr = { k: 'agac' }; if (!nr) { const T = Tug.yakin(P); if (T && Tug.kim(T.i) < 1) nr = { k: 'tug' + T.i, tug: T }; } if (OTG.on) { const q = Gizli.yakin(P); if (q && (!nr || q.giz.pos.distanceTo(P) < nd)) nr = q; } else if (!nr) nr = Gizli.yakin(P); if ((nr?.k) !== this.near?.k) { this.near = nr; const a = $('#atk'); a.classList.toggle('talk', !!nr); Tus.vur(nr); a.setAttribute('aria-label', nr ? nr.giz ? nr.giz.ad : nr.tug ? _t('9ar5w74', 'Tuğa bak') : _t('xt2w7pj', 'Konuş') : _t('2j4muti', 'Saldır')); }
    const bt = Math.ceil(G.bossT || 0), b = $('#boss'), bs = bt ? BOSS[G.bossK].ad + ' ' + Math.floor(bt / 60) + ':' + String(bt % 60).padStart(2, '0') : _t('641hkxu', '{0} uyandı!', BOSS[G.bossK]?.ad); if (G.bossK && b.textContent !== bs) { b.textContent = bs; b.classList.toggle('live', !bt); } $('#mnt').setAttribute('aria-pressed', !!p.ride);
    const g = G.goal(), q = G.Q, bq = S.bq; this.gl = Etk.on ? Etk.on.hedef() : Zindan.on ? Zindan.yol() : Kule.on || Arena.on ? null : ADA.on ? Ada.hedefY() : g; const d = g ? Math.round(dist2(P.x, P.z, g.x, g.z)) : 0, sp = $('.qt span'); let s = ''; if (q) { if (!S.qs && q.n) s = S.qp + '/' + q.n; if (d > 6) s += (s ? ' · ' : '') + _mt(d); if (S.lvl < G.qlv() - 1 && !S.qs && !q.yn) s = _t('rdrkbfd', '{0}. seviyede önerilir{1}', sev(G.qlv() - 1), s ? ' · ' + s : ''); } else if (bq) s = bq.p + '/' + bq.n; if (sp.textContent !== s) sp.textContent = s;
  },
  isik() { Menu.isik(); },
  full() { const S = G.S, p = G.pl, q = G.Q; this.isik(); { const i = $('#me img'), u = Icon.hero(p.p.l, p.p.w); if (!i.src || !u.startsWith(YERT)) i.src = u; } yaz_($('#lv'), S.sv); yaz_($('.nm'), S.name); { const u = Unvan.takili(), e = $('#me .un'); yaz_(e, u ? u.ad : ''); const c = 'un unv r' + (u ? u.r : 0); if (e.className !== c) e.className = c; } Mizrak.dugme(); Tus.dolu(); yaz_($('#pot b'), S.pot); $('#mnt').classList.toggle('off', !S.mount); const Q = $('#quest'); yaz_($('.qt small'), q ? S.qs && q.t !== 'talk' ? _t('k3xv5cd', 'Tamamlandı') : q.ad : S.bq ? _t('e3zwne3', 'Av ilanı') : _t('d6i3iso', 'Serbest av')); yaz_($('.qt b'), q ? S.qs && q.t !== 'talk' ? _t('210l5q9', '{0} ile konuş', NPC[q.npc].ad) : G.qbek ? _t('jwishnv', 'Önce {0}. seviyeye ulaş', sev(G.qbek)) : q.s : S.bq ? _t('mx6pjyb', '{0} avla', MOB[S.bq.k].ad) : _t('jttmlzv', 'Yazıt Bekçisi’nden ilan al')); Q.classList.toggle('done', !!(q && S.qs && q.t !== 'talk')); if (!this.qro) { this.qro = new ResizeObserver(() => Q.classList.toggle('tall', Q.offsetHeight > 58)); this.qro.observe(Q); } const o = $('#on'), n = Net.n; o.classList.toggle('live', !!Net.room); yaz_(o, n ? _t('o8kfojq', '{0} oyuncu', n + 1) : Net.room ? _t('1uqah8h', 'Dost çağır') : _t('gs4atf7', 'Tek başına')); },

  /* ---------- 2B katman: adlar, canlar, sayılar ---------- */
  draw2d(dt) {
    const g = this.g, D = this.d, W0 = Rn.w, H0 = Rn.h, c = Rn.cam, P = G.pl.pos, S = G.S; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W0, H0); if (this.cur || Cine.on || !$('#egg').hidden) return; g.textAlign = 'center'; g.lineJoin = 'round';
    const yukleniyor = document.fonts?.status === 'loading';
    if (this.adYukleniyor !== yukleniyor) { this.adYukleniyor = yukleniyor; this.adCache?.clear(); }
    const pr = (x, y, z) => { _v.set(x, y, z).project(c); return _v.z > 1 ? null : [(_v.x * .5 + .5) * W0, (.5 - _v.y * .5) * H0]; }, tx = (t, x, y, col, f, lw = 3, sade = false) => {
      if (this.ort(x, y, f, t)) return;
      g.font = f;
      if (sade) { g.fillStyle = 'rgba(28,4,10,.86)'; g.fillText(t, x, y + 1.5); }
      else { g.strokeStyle = 'rgba(28,4,10,.82)'; g.lineWidth = lw; g.strokeText(t, x, y); }
      g.fillStyle = col; g.fillText(t, x, y); }, F = (s, w = 700) => `${w} ${s}px "Alegreya Sans"`, FH = s => `700 ${s}px Marhey, "Alegreya Sans", sans-serif`, bar = (x, y, w, v, col) => { if (this.ort(x, y + 4, '4px', '', w)) return; g.fillStyle = 'rgba(28,4,10,.8)'; g.fillRect(x - w / 2 - 1, y - 1, w + 2, 6); g.fillStyle = col; g.fillRect(x - w / 2, y, w * clamp(v, 0, 1), 4); };
    const bub = (e, h) => { if (!e.say || e.say.e < G.now) return; const q = pr(e.pos.x, e.pos.y + h, e.pos.z); if (!q) return; g.font = F(15); const L = []; let l = ''; for (const w of e.say.t.split(' ')) { if (g.measureText(l + ' ' + w).width > 190) { L.push(l); l = w; } else l = l ? l + ' ' + w : w; } L.push(l); const wd = Math.max(...L.map(t => g.measureText(t).width)) + 20, ht = L.length * 18 + 12, x = clamp(q[0], wd / 2 + 4, W0 - wd / 2 - 4), y = q[1] - ht - 10; g.fillStyle = 'rgba(244,232,208,.95)'; g.beginPath(); g.roundRect ? g.roundRect(x - wd / 2, y, wd, ht, 10) : g.rect(x - wd / 2, y, wd, ht); g.moveTo(q[0] - 7, y + ht); g.lineTo(q[0], y + ht + 9); g.lineTo(q[0] + 7, y + ht); g.fill(); g.fillStyle = '#35121a'; L.forEach((t, i) => g.fillText(t, x, y + 20 + i * 18)); };
    const Q = G.Q, lb = []; for (const n of [...G.npcs].sort((a, b) => a.pos.distanceTo(P) - b.pos.distanceTo(P))) { const d = n.pos.distanceTo(P); if (d > 55) continue; const q = pr(n.pos.x, n.pos.y + (n.n.sit ? 1.75 : 2.3), n.pos.z); if (!q) continue; const rl = d < 9; for (let k = 0; k < 5; k++) { const o = lb.find(o => Math.abs(o[0] - q[0]) < 92 && Math.abs(o[1] - q[1]) < 21); if (!o) break; q[1] = o[1] - 22; } lb.push([q[0], q[1]]); g.globalAlpha = clamp((55 - d) / 15, 0, 1); tx(n.n.ad, q[0], q[1], '#ffd98a', FH(14)); if (rl) tx(n.n.rol, q[0], q[1] + 15, '#f0dcc0', F(13, 500)); const mine = Q && (S.qs ? Q.npc === n.k : (Q.t === 'hatch' && n.k === 'umay') || (Q.t === 'up' && n.k === 'temir')), nar = n.k === 'ayazata' && S.nar !== new Date().toDateString(); if (mine || nar || (n.k === 'ilan' && !S.bq && (!Q || Q.sz))) { const y = q[1] - 26 + Math.sin(G.now * 4) * 4; g.save(); g.translate(q[0], y); g.fillStyle = S.qs || nar ? '#ffd23a' : '#f4e8d0'; g.strokeStyle = '#4a0f1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -20); g.lineTo(13, -5); g.lineTo(0, 12); g.lineTo(-13, -5); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#4a0f1a'; g.font = FH(18); g.fillText(mine && Q.t !== 'talk' && S.qs ? '✓' : '!', 0, 2); g.restore(); } g.globalAlpha = 1; }
    /* yaratık adları birbirinin üstüne binmez: hedef, seçkin ve yakındaki önce yazılır; sığmayan bir satır yukarı çıkar, yine sığmazsa yalnız can çubuğu kalır */
    const ML = [], yz = [], adlar = this.adCache ||= new Map();
    for (const m of G.mobs) {
      if (!m.alive) continue;
      const d = m.pos.distanceTo(P), hurt = m.hp < m.max - .5, t = m === G.pl.target;
      if (d > (hurt || t || m.el ? 42 : 18)) continue;
      const q = pr(m.pos.x, m.pos.y + m.h + .3, m.pos.z);
      if (!q || q[0] < -180 || q[0] > W0 + 180 || q[1] < -5 || q[1] > H0 + 100) continue;
      ML.push({ m, d, hurt, t, q, s: d - (t ? 99 : 0) - (m.el ? 50 : 0) });
    }
    /* Yalnız normal adların sayısını ekran alanıyla sınırla. Hedef ve seçkin
       her zaman önce gelir. Yaralıların can çubukları bu sınıra tabi değil. */
    const adSiniri = clamp(Math.round(W0 * H0 / 22000), 12, 36);
    let normalAd = 0;
    for (const { m, d, hurt, t, q } of ML.sort((a, b) => a.s - b.s)) {
      let yer = m.el || t || (d < 20 && normalAd < adSiniri), a;
      if (yer) {
        const k = (m.el ? 'e' : 'm') + m.lv + '|' + m.name;
        a = adlar.get(k);
        if (!a) {
          const f = m.el ? FH(14) : F(13), ad = _t('c6cfuhk', '{0} Lv {1}', m.name, sev(m.lv));
          g.font = f; const en = g.measureText(ad).width;
          if (adlar.size >= 128) adlar.clear();
          adlar.set(k, a = { ad, f, w: en * .5 + 5 });
        }
        let y = q[1];
        for (let n = 0; n < 3; n++) {
          let o = null;
          for (const r of yz) if (Math.abs(r[0] - q[0]) < r[2] + a.w && Math.abs(r[1] - y) < 21) { o = r; break; }
          if (!o) { q[1] = y; yz.push([q[0], y, a.w]); break; }
          if (n === 2) yer = false;
          y = o[1] - 21.5;
        }
      }
      if (hurt || t || m.el) bar(q[0], q[1] - 4, m.el ? 84 : 48, m.hp / m.max, m.el ? '#ffb23e' : '#e8504a');
      if (yer) {
        if (!m.el && !t) normalAd++;
        const df = m.lv - S.lvl;
        tx(a.ad, q[0], q[1] - 9, m.el ? '#ffb23e' : df > 4 ? '#ff8a7a' : df < -5 ? '#c8bdb0' : '#f8ecd8', a.f, 2.5);
      }
      if (t && !m.el) { g.fillStyle = '#ffd23a'; g.beginPath(); g.moveTo(q[0] - 6, q[1] - 26); g.lineTo(q[0] + 6, q[1] - 26); g.lineTo(q[0], q[1] - 19); g.fill(); }
    }
    for (const s of G.stones.values()) { if (!s.on || !s.alive) continue; const d = s.pos.distanceTo(P); if (d > 70) continue; const q = pr(s.pos.x, s.pos.y + 3.9, s.pos.z); if (q) { bar(q[0], q[1], 76, s.fr, '#ff8a3a'); tx(_t('7ym6ok8', 'Göktaşı {0}', sev(s.lv)), q[0], q[1] - 6, '#ffc08a', FH(14)); } }
    for (const T of Kapi.L) { if (!T.g.visible || !(T.d < 60) || Kapi.on) continue; const q = pr(T.pos.x, T.pos.y + 7.4, T.pos.z); if (!q || q[1] < 136 && q[0] < 300) continue; g.globalAlpha = clamp((60 - T.d) / 12, 0, 1); tx(_t('a1gdscw', '{0} Kapısı', KAPL[T.i].ad), q[0], q[1], T.ak ? '#a8fff0' : '#cbb9b0', FH(16)); tx(T.ak ? _t('652hgsa', 'İçinden geç, yer seç') : _t('9kfimhw', 'Uyuyor, yanına gel'), q[0], q[1] + 17, '#f0dcc0', F(13, 700)); g.globalAlpha = 1; }
    Otlak.tabela(pr, tx, FH, F, g, P);
    for (const T of Tug.L) { const d = T.pos.distanceTo(P); if (d > 75 || !T.g.visible) continue; const q = pr(T.pos.x, T.pos.y + 10.3, T.pos.z); if (!q || q[1] < 136 && q[0] < 300) continue; const s = Tug.sahip(T.i); g.globalAlpha = clamp((75 - d) / 15, 0, 1); tx(TUGL[T.i].ad, q[0], q[1], '#ffe0a0', FH(16)); tx(s ? (s.o ? '[' + s.o[1] + '] ' : '') + s.n : TUGL[T.i].k, q[0], q[1] + 17, Tug.kim(T.i) > 0 ? '#9affa0' : '#f0dcc0', F(13, 700)); g.globalAlpha = 1; }
    for (const h of Halk.L) if (h.say && h.b.root.visible) bub(h, 2.3); for (const b of Ref.L.length ? [...Ref.L, ...G.bots] : G.bots) { if (b.hide) continue; const d = b.pos.distanceTo(P); if (d < 28) { const q = pr(b.pos.x, b.pos.y + (b.ride ? 3 : 2.25), b.pos.z); if (q) { g.globalAlpha = clamp((28 - d) / 8, 0, .9); tx(b.name, q[0], q[1], '#e8d8bc', F(14)); if (d < 14) tx(_y(_t('014o5qb', 'gezgin')), q[0], q[1] + 13, '#c8b49a', F(12, 500), 2); g.globalAlpha = 1; } } if (d < 40) bub(b, 2.7); }
    for (const o of G.others.values()) { const d = o.pos.distanceTo(P); if (d > 90 || o.hide) continue; const q = pr(o.pos.x, o.pos.y + (o.ride ? 3 : 2.3), o.pos.z); if (q) { tx((o.gm ? d < 60 ? '' : 'GM ' : o.p.ob ? '[' + o.p.ob[1] + '] ' : '') + o.name + ' ' + o.sv, q[0], q[1] - 7, o.gm ? '#ffb52e' : o.obg ? '#9affa0' : o.p.vp ? '#ffd46a' : '#7ff0e4', FH(14)); if (o.p.sg && d < 34) tx(_t('jr7wxf1', 'SG {0}', Sg.kisa(o.p.sg)), q[0], q[1] - 23, '#ffd98a', F(13, 800), 2.5); if (d < 34) { let y = q[1] - (o.p.sg ? 38 : 24); if (o.gm) { Unvan.ciz(g, 'gm', q[0], y + 8, clamp(1.2 - d / 70, .7, 1.05)); y -= 60; } else if (o.p.un) { Unvan.ciz(g, o.p.un, q[0], y + 6, clamp(1.15 - d / 60, .7, 1)); y -= 27; } if (o.p.vp && !/^vip/.test(o.p.un || '')) tx('VIP ' + o.p.vp + ' · ' + VIPN[o.p.vp], q[0], y, o.p.vp >= 9 ? '#8fe8ff' : '#ffb84a', F(12, 800), 2.5); } bar(q[0], q[1] - 3, 54, o.hpf ?? 1, '#5ce08a'); } bub(o, 2.8); } if (G.pl.p.un && G.pl.alive && !this.busy() && !G.pl.wolf) { const p = G.pl, q = pr(P.x, P.y + (p.ride ? 3.35 : p.p.l.cls === 'kam' && !p.p.l.cos ? 2.62 : 2.42), P.z); if (q && !this.ort(q[0], q[1], '20px', '', 150)) { this.ua_ = damp(this.ua_ ?? 1, G.combat > 0 && p.p.un !== 'gm' ? 0 : .96, 6, 1 / 60); g.globalAlpha = this.ua_; if (this.ua_ > .03) Unvan.ciz(g, p.p.un, q[0], q[1] + (p.p.un === 'gm' ? 14 : 0), (Rn.h < 560 ? .72 : .84) * (p.p.un === 'gm' ? 1.12 : 1)); g.globalAlpha = 1; } } bub(G.pl, 2.6 + (G.pl.p.un ? .3 : 0));
    /* Yoğun vuruşlarda sıradan giden sayılara ince gölge yeter.
       İlk darbe, kritik ve alınan hasar tam konturlu kalır. */
    const yogun = Fx.nums.length >= 8;
    for (const n of Fx.nums) {
      const q = pr(n.x, n.y, n.z);
      if (!q) continue;
      const t = n.t / n.d, e = easeOut(t);
      g.globalAlpha = t > .6 ? (1 - t) / .4 : 1;
      if (n.dm) {
        const yon = n.dm === 1 ? 1 : -1, x = q[0] + yon * (20 + 9 * e), y = q[1] + 14 - 26 * e - n.oy * 16;
        if (x < -240 || x > W0 + 240 || y < -24 || y > H0 + 60) continue;
        const s = Math.round((n.crit ? 18 : 14) * n.s ** .35 * (t < .1 ? lerp(1.45, 1, t / .1) : 1));
        g.textAlign = yon > 0 ? 'left' : 'right';
        tx(n.txt, x, y, n.c, FH(s), n.crit ? 3.5 : 3, yogun && t >= .1 && !n.crit && yon === 1);
        g.textAlign = 'center';
      } else {
        const s = 16 * n.s ** .5 * (t < .12 ? lerp(1.5, 1, t / .12) : 1);
        tx(n.txt, q[0] + n.vx * t + (n.oy & 1 ? 1 : -1) * Math.min(n.oy, 3) * 12, q[1] - 36 * e - n.oy * 19, n.c, FH(Math.round(s)), 3);
      }
    }
    g.globalAlpha = 1;
    // hedefe yön
    const gl = this.gl; if (gl && !G.boss?.alive && !(G.pl.eng && G.pl.target)) { const d = dist2(P.x, P.z, gl.x, gl.z); if (d > 12 || (gl.y && gl.y - P.y > 12)) { const a = angDiff(G.cam.yaw, Math.atan2(gl.x - P.x, gl.z - P.z)), R = Math.min(W0, H0) * .27, x = W0 / 2 - Math.sin(a) * R, y = H0 * .53 - Math.cos(a) * R * .62; g.save(); g.translate(x, y); g.save(); g.scale(1, .72); g.rotate(-a); g.globalAlpha = .85; g.fillStyle = S.qs ? '#7ff0e4' : '#ffd23a'; g.strokeStyle = 'rgba(40,6,14,.8)'; g.lineWidth = 4; const k = Math.sin(G.now * 5) * 3; g.beginPath(); g.moveTo(0, -15 - k); g.lineTo(13, 7 - k); g.lineTo(0, 1 - k); g.lineTo(-13, 7 - k); g.closePath(); g.stroke(); g.fill(); g.restore(); if (gl.y && gl.y - P.y > 12 && d < 60) tx('↑ ' + _mt(Math.round(gl.y - P.y)), 0, 28, '#ffe0a0', F(14)); g.restore(); } }
    if (this.near && !this.busy() && !document.body.classList.contains('touch')) { const n = this.near, q = n.giz ? pr(n.giz.pos.x, n.giz.pos.y + n.giz.h, n.giz.pos.z) : n.tug ? pr(n.tug.pos.x, n.tug.pos.y + 1.6, n.tug.pos.z) : n.k === 'agac' ? pr(World.wishAt.x, World.wishAt.y + 1.6, World.wishAt.z) : pr(n.pos.x, n.pos.y + 1, n.pos.z); if (q) tx(n.giz ? 'F  ' + n.giz.ad : n.tug ? 'F  Meydan oku' : n.k === 'agac' ? _t('6rwavrr', 'F  Dilek bağla') : _t('0b7sr5p', 'F  Konuş'), q[0], q[1] + 40, '#fff4dc', FH(16), 4); }
  },

  /* ---------- harita ---------- */
  /** bütün dünyanın resmi: açılışta satır satır çizilir. Bitmeden harita açılırsa kalanı hemen tamamlanır */
  world() { if (!this.wm) { this.wg ||= this.worldG(); Dilim.bitir(this.wg); } return this.wm; },
  worldG() { return this.wg ||= this.wgG(); },
  *wgG() { const n = 520, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), H = HT.h, N = W.N + 1, col = U.uCM.value?.image?.data, R = W.R + 14; for (let y = 0; y < n; y++, yield) for (let x = 0; x < n; x++) { const X = (x / n - .5) * 2 * R, Z = (y / n - .5) * 2 * R, k = (y * n + x) * 4, r = Math.hypot(X, Z); if (r > W.R + 3) continue; const i = clamp(Math.round((X / W.S + .5) * W.N), 1, N - 2), j = clamp(Math.round((Z / W.S + .5) * W.N), 1, N - 2), q = j * N + i, s = clamp(1 + (H[q - 1] - H[q + 1] + H[q - N] - H[q + N]) * .055, .5, 1.5); const bw = biomeW(X, Z), nn = Noise.fbm(X * .03, Z * .03, 2) * 34; let a = [0, 0, 0]; for (let b = 0; b < 6; b++) for (let c = 0; c < 3; c++) a[c] += bw[b] * MC[b][c]; a = a.map(v => v + nn); const dg = r < W.R - 14 ? DAG.B[q] : -9; if (dg > 0) { let bb = 1; for (let b = 2; b < 6; b++) if (bw[b] > bw[bb]) bb = b; const u = H[q]; a = bb === 4 ? u < 2 ? [22, 74, 122] : u > 24 ? [240, 247, 252] : [116, 134, 158] : bb === 5 ? u < 2 ? [252, 98, 26] : u > 26 ? [104, 72, 76] : [44, 26, 32] : bb === 1 ? u > 26 ? [150, 142, 104] : [104, 100, 66] : bb === 2 ? u > 28 ? [138, 98, 66] : [92, 60, 38] : u > 34 ? [196, 140, 108] : [140, 88, 66]; } const lk = W.lakes.some(L => dist2(X, Z, L.x, L.z) < L.r * 1.15 && H[q] < (L.y ?? .4)); if (lk) a = [52, 150, 158]; const v = roadAt(X, Z) * 40; im.data[k] = a[0] * s + v; im.data[k + 1] = a[1] * s + v; im.data[k + 2] = a[2] * s + v * .7; im.data[k + 3] = clamp((W.R + 3 - r) * 60, 0, 255); } g.putImageData(im, 0, 0); const o = n / 2, q = n / 2 / R; const G2 = g.createRadialGradient(o, o, 0, o, o, 50 * q); G2.addColorStop(0, '#1c7a70'); G2.addColorStop(.6, '#2fa89a'); G2.addColorStop(1, 'rgba(47,168,154,0)'); g.fillStyle = G2; g.beginPath(); g.arc(o, o, 50 * q, 0, TAU); g.fill(); this.wm = { c, n, R }; return this.wm; },
  marks(g, f, sc, big) { const dot = (x, z, r, c, sh) => { const p = f(x, z); g.fillStyle = c; g.strokeStyle = 'rgba(40,6,14,.9)'; g.lineWidth = 1.5; g.beginPath(); if (sh) { g.moveTo(p[0], p[1] - r * 1.3); g.lineTo(p[0] + r, p[1]); g.lineTo(p[0], p[1] + r * 1.3); g.lineTo(p[0] - r, p[1]); g.closePath(); } else g.arc(p[0], p[1], r, 0, TAU); g.stroke(); g.fill(); return p; }; if (!ADA.on && !ZIN.on && !KULE.on) DAG.isaret(g, f, sc, big); Otlak.harita(g, f, sc, big); if (!big) {
      // Aynı renkteki işaretleri tek yolda çiz. Konum ve kenara sıkıştırma aynı kalır.
      if (G.mobs.length < 24) {
        for (const m of G.mobs) if (m.alive) dot(m.pos.x, m.pos.z, 2.6 * sc, '#ff5a4a');
      } else {
        const r = 2.6 * sc;
        g.fillStyle = '#ff5a4a'; g.strokeStyle = 'rgba(40,6,14,.9)'; g.lineWidth = 1.5;
        g.beginPath();
        for (const m of G.mobs) if (m.alive) {
          const p = f(m.pos.x, m.pos.z);
          g.moveTo(p[0] + r, p[1]); g.arc(p[0], p[1], r, 0, TAU);
        }
        g.stroke(); g.fill();
      }
    } for (const n of G.npcs) dot(n.pos.x, n.pos.z, 3.2 * sc, '#ffd23a'); for (const b of G.bots) if (!b.hide) dot(b.pos.x, b.pos.z, 2.6 * sc, '#f1e3c4'); Tug.harita(dot, sc); for (const s of G.stones.values()) if (s.alive) dot(s.pos.x, s.pos.z, 5 * sc, '#ff8a2a', 1); if (!G.bossT && G.bossK !== undefined) { const e = Math.floor(Date.now() / 1000 / BP), A = ARENAS.find(a => a.k === Saat.k(e)); dot(A.x, A.z, (8 + Math.sin(G.now * 5) * 1.5) * sc, '#ff2a2a', 1); } for (const o of G.others.values()) dot(o.pos.x, o.pos.z, 4 * sc, '#4af0dc'); const gl = this.gl; if (gl) { const p = f(gl.x, gl.z); g.strokeStyle = '#ffd23a'; g.lineWidth = 2.5 * sc; g.beginPath(); g.arc(p[0], p[1], (6 + (G.now * 6 % 6)) * sc, 0, TAU); g.stroke(); } },
  mini() { if ((this.mt = (this.mt || 0) + 1) % 5) return; const c = $('#mini canvas'), g = c.getContext('2d'), M = this.wm, n = c.width, P = G.pl.pos, Z = G.pl.ride ? 100 : 78, k = n / 2 / Z, s = M ? M.n / 2 / M.R : 1; g.fillStyle = '#7fa8b4'; g.fillRect(0, 0, n, n); g.imageSmoothingEnabled = true; if (M) g.drawImage(M.c, (P.x + M.R - Z) * s, (P.z + M.R - Z) * s, Z * 2 * s, Z * 2 * s, 0, 0, n, n); if (ADA.on || ZIN.on) (ZIN.on ? Zindan : OTE.on ? Ote : Ada).harita(g, (x, z) => [n / 2 + (x - P.x) * k, n / 2 + (z - P.z) * k], k); const f = (x, z) => { let a = (x - P.x) * k, b = (z - P.z) * k; const d = Math.hypot(a, b), m = n / 2 - 9; if (d > m) { a *= m / d; b *= m / d; } return [n / 2 + a, n / 2 + b]; }; g.save(); this.marks(g, f, 2); g.translate(n / 2, n / 2); g.rotate(PI - G.pl.ry); g.fillStyle = '#fff'; g.strokeStyle = '#3a0c16'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5); g.lineTo(-9, 10); g.closePath(); g.stroke(); g.fill(); g.restore(); }
};

/* ==================== TAM EKRAN ==================== */
/* Tarayıcı tam ekrana yalnız bir dokunuşun içinden izin verir; bu yüzden hep düğme olaylarından çağrılır. */
const Tam = {
  get dok() { return Input.touch || matchMedia('(pointer:coarse)').matches; },
  get acik() { return !!(document.fullscreenElement || document.webkitFullscreenElement); },
  get var() { const e = document.documentElement; return !!((document.fullscreenEnabled && e.requestFullscreen) || (document.webkitFullscreenEnabled && e.webkitRequestFullscreen)); },
  /** seçilen ekran yönünü kilitler; destek yoksa sessizce geçer */
  yon() { const y = G.S?.opt?.yon, o = screen.orientation; try { if (y && this.acik) o?.lock?.(y === 'dikey' ? 'portrait' : 'landscape')?.catch?.(() => {}); else o?.unlock?.(); } catch (e) { /* desteklenmiyor */ } },
  async ac() { const e = document.documentElement; if (!this.var) return false; try { await (e.requestFullscreen ? e.requestFullscreen({ navigationUI: 'hide' }) : e.webkitRequestFullscreen()); this.yon(); return true; } catch (x) { return false; } },
  async gec() {
    if (this.acik) { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { /* zaten kapalı */ } return; }
    if (!(await this.ac())) { UI.open('tamek'); return; } if (this.dok && innerHeight > innerWidth && !G.S?.opt?.yon) UI.toast(_t('ffcjtp1', 'Telefonu yan çevirirsen daha geniş görürsün'));
  },
  kur() { const f = () => { document.body.classList.toggle('tamek', this.acik); UI.cur === 'ayar' && UI.redraw(); }; document.addEventListener('fullscreenchange', f); document.addEventListener('webkitfullscreenchange', f); const b = $('#fsb'); b.innerHTML = ic('full'); b.onclick = () => this.gec(); }
};
/* stil dosyalarında görünen yazılar buradan gelir, böylece onlar da çevrilir */
{
  const [a, z] = _t('ngm66fs', 'Sv {0}', '|').split('|'), Y = { sv: a, sv2: z, binek: _y(_t('p6xq640', 'Binek')), yanda: _y(_t('1grhrbv', 'Yanında')), getir: _y(_t('i2tuudu', 'Getiriliyor')), puan: ' ' + _y(_t('r7m2xut', 'puan')) };
  for (const k in Y) document.documentElement.style.setProperty('--y-' + k, JSON.stringify(Y[k]));
}
