'use strict';
/* ==================== GEZGİNLERLE SOHBET ==================== */
/* Dünyadaki yapay gezginler yazılana cevap verir: konuyu tanır, oyunun o anki durumunu bilir, önceki sözü unutmaz.
   Cevap cihazda üretilir, dışarı hiçbir şey gönderilmez. Adlarının yanında "gezgin" yazar;
   "bot musun" diye sorulunca doğruyu söylerler. */
const GZSN = 9e4, GZYAK = 22;
const duzle = t => t.toLocaleLowerCase('tr').replace(/[ıîişğüûöçâ]/g, c => ({ ı: 'i', î: 'i', i: 'i', ş: 's', ğ: 'g', ü: 'u', û: 'u', ö: 'o', ç: 'c', â: 'a' })[c]).replace(/[’'`´]/g, ' ').replace(/([a-z])\1{2,}/g, '$1').replace(/[^a-z0-9?+:)( ]/g, ' ').replace(/\s+/g, ' ').trim();
const HUY = [
  { k: 'rahat', kucuk: 1, son: ['', '', ' ya', ' valla'] }, { k: 'neseli', son: ['', ' :)', '', ' :)'] }, { k: 'usta', son: ['', '', '', ''] }, { k: 'acemi', son: ['', ' ya', '', ' :)'] }
];
const SEVI = ['balık tutmayı', 'gece avlanmayı', 'atla bozkırı baştan başa geçmeyi', 'boss kovalamayı', 'manzara seyretmeyi', 'örs başında şansımı denemeyi', 'mağara gezmeyi'];
const Sohbet = {
  /** her gezginin aklında tuttukları: son söz zamanı, beklediği cevap, kullandığı cümleler, izleme süresi */
  H: new Map(), son: null, kuyruk: [], gec: [],
  hal(b) { let h = this.H.get(b.name); if (!h) { const s = hashStr(b.name); h = { t: 0, n: 0, sor: '', L: [], huy: HUY[s % 4], sev: SEVI[(s >> 3) % SEVI.length], kiz: 0 }; this.H.set(b.name, h); } return h; },
  hepsi() { return Ref.L.length ? [...Ref.L] : G.bots.filter(b => !b.hide); },
  /** aynı cümle arka arkaya gelmesin */
  sec(h, A) { const Y = A.filter(s => !h.L.includes(s) && !this.gec.includes(s)), s = pick(rnd, Y.length ? Y : A); h.L.push(s); if (h.L.length > 24) h.L.shift(); this.gec.push(s); if (this.gec.length > 8) this.gec.shift(); return s; },
  yer(b) { return ZIN.on ? 'zindandayım' : OTE.on ? 'Öte Âlem’deyim' : ADA.on ? 'Kızıl Ada’dayım' : ['Kökova’dayım, ağacın oralarda', 'bozkırdayım', 'Alaca Orman’dayım', 'Peri Vadisi’ndeyim', 'Ak Ayaz’dayım, donuyorum', 'Erlik’in Eşiği’ndeyim'][biomeAt(b.pos.x, b.pos.z)] || 'yoldayım'; },
  is(b) { return Ref.L.includes(b) ? 'seninle zindandayım, gözüm yaratıklarda' : b.izle_ > G.now ? 'seninle geziyorum' : b.tg?.name && b.tg.alive ? b.tg.name + ' kesiyorum' : b.ride ? 'atla yol alıyorum' : b.city ? pick(rnd, ['meydanda oyalanıyorum', 'demirciye uğrayacağım', 'biraz soluklanıyorum', 'gelene geçene bakıyorum']) : 'av arıyorum'; },
  /** adı geçen yer, boss ya da yaratık */
  dizin() {
    if (this.D) return this.D; const D = [], ek = (a, f) => D.push([duzle(a), f]), bl = i => BIO[i].ad; for (const [k, B] of Object.entries(BOSS)) ek(B.ad, () => B.ad + ' Öte Âlem’de yaşıyor. Kökova’daki yarıktan geçiliyor' + (Saat.canli() && G.bossK === k ? ', şu an uyanık, koş!' : ', saati gelince uyanıyor. Takvimde yazar') + '.');
    for (const B of DYRB) ek(B.ad, () => B.ad + ' ' + bl(B.bi) + ' tarafında, ' + sev(B.lv) + '. seviye. Haritada işareti var.'); for (const B of ADAB) ek(B.ad, () => B.ad + ' Kızıl Ada’da, ' + sev(B.lv) + '. seviye. Menüden Boss sayfasına bak.'); ZINB.forEach(B => { const f = () => B.oz === 'akin' ? B.bad + ' grup bossu, ' + sev(B.ac) + '. seviyede açılıyor. Menüde Grup Bossu sayfası var.' : B.ad + ' menüdeki Zindan sayfasında, ' + sev(B.ac) + '. seviyede açılıyor.'; ek(B.ad, f); ek(B.bad, f); });
    for (const k in MOB) { const M = MOB[k]; if (M.bi) ek(M.ad, () => M.ad + ' ' + bl(M.bi) + ' tarafında çıkıyor, ' + sev(M.lv) + '. seviye civarı.'); } BIO.forEach((B, i) => ek(B.ad, () => i ? B.ad + ' için haritayı aç, üstüne dokun, “Git” de. ' + sev(B.lv[0]) + '. seviyeden sonra rahat edersin.' : 'Kökova büyük ağacın dibi, şehir orası. Haritadan dokununca dönersin.'));
    for (const [a, t] of [['demirci', 'Demirci Kökova’da, meydanda. Menüden de açılıyor.'], ['ote alem', 'Kökova’daki yarıktan geçiyorsun. Efsanevi bosslar orada.'], ['yarik', 'Yarık Kökova’da, ağaçtan biraz ötede. Mor ışığından tanırsın.'], ['kizil ada', 'Kızıl Ada’ya menüdeki Boss sayfasından geçiliyor.'], ['ada', 'Kızıl Ada’ya menüdeki Boss sayfasından geçiliyor.'], ['kule', 'Gök Kulesi menüde, Savaş bölümünde.'], ['arena', 'Meydan menüde, Savaş bölümünde.'], ['meydan', 'Meydan menüde, Savaş bölümünde.'], ['zindan', 'Zindan menüde, Savaş bölümünde. Yalnız girersen yanına bir gezgin veriyorlar.'], ['dukkan', 'Dükkân alt menüde, sağ tarafta.'], ['market', 'Dükkân alt menüde, sağ tarafta.'], ['pazar', 'Dükkân alt menüde, sağ tarafta.'], ['umay', 'Umay Ana Kökova’da. Yumurta işi onda.'], ['korkut', 'Korkut Ata Kökova’da. Bilmece sormayı sever.'], ['balik', 'Su kıyısına git, olta düğmesi kendiliğinden çıkar.'], ['at ', 'Yılkıdan yabani at tutabilirsin, bozkırda dolaşıyorlar.'], ['yilki', 'Yılkı bozkırda dolaşıyor. Kement atıp tutuyorsun.'], ['otag', 'Otağın menüde, kendi evin gibi düşün.']]) ek(a, () => t);
    return this.D = D.filter(q => q[0].length > 2).sort((a, b) => b[0].length - a[0].length);
  },
  bul(n) { const s = ' ' + n + ' '; for (const [a, f] of this.dizin()) if (s.includes(' ' + a) || a.length > 7 && s.includes(a)) return f(); return ''; },
  avOner() { const l = G.S.lvl, L = Object.values(MOB).filter(m => m.bi && m.lv <= l + 1).sort((a, b) => b.lv - a.lv)[0]; return L ? [L.ad, BIO[L.bi].ad] : ['Kır Kurdu', BIO[1].ad]; },
  /** cevap: cümle ya da cümle dizisi. h.sor: sorduğu soruya beklediği cevap */
  cevap(b, ham) {
    const h = this.hal(b), n = duzle(ham), S = G.S, v = r => r.test(n), c = A => this.sec(h, A), ad = S.name.split(' ')[0], sr = h.sor, soru = ham.includes('?') || v(/\b(mi|mu|misin|musun|miyim|ne|nasil|nerede|nerde|nereden|kim|kac|hangi|neden|niye|nicin|ne zaman)\b/), sv = sev(b.lv), cls = CLS[b.p.c].ad, saat = new Date().getHours(); h.sor = '';
    if (!n) return c(['?', 'Bir şey mi yazdın?', 'Mesajın boş geldi bana']);
    if (v(/\b(intihar\w*|kendimi oldur\w*|yasamak istemiyorum|olmek istiyorum|canima kiy\w*)\b/)) return ['Bunu yazman beni durdurdu. Ben oyundaki yapay bir gezginim, sana yetemem ama yalnız kalma lütfen.', 'Şimdi güvendiğin birini ara. Tehlikedeysen 112’yi ara, hemen yardım gelir.'];
    if (v(/\b(bot|botmu\w*|yapay|robot\w*|gercek (misin|biri|insan|oyuncu)|insan misin|gercekten insan|npc|yapay zeka\w*)\b/)) return c(['Evet, gezginim ben, yani oyunun yapay yolcusu. Ama yol yordam bilirim, sor istediğini.', 'Saklayacak değilim, yapay bir gezginim. Adımın yanında da yazıyor. Muhabbetim fena değildir ama.', 'Gerçek oyuncu değilim, dünyayı şenlendiren gezginlerdenim. Yine de konuşuruz.']);
    if (v(/\b(aptal\w*|salak\w*|gerizekali\w*|mal misin|malsin|ezik\w*|serefsiz\w*|amk|aq|oc|pic|siktir\w*|orospu\w*|yavsak|dangalak|geri zekali)\b/)) { h.kiz++; return h.kiz > 2 ? c(['Böyle konuşacaksak ben işime bakayım.', 'Tamam, sonra konuşuruz.']) : c(['Ayıp oluyor ama.', 'Sakin ol, ne yaptım ben sana?', 'Kötü bir gün mü geçiriyorsun?', 'Böyle deme, güzel güzel konuşalım.']); }
    if (sr && v(/^(evet|e|ee|ew|aynen|olur|tamam|tmm|tm|tabi\w*|isterim|hadi|gel|ok|okey|olsun|he|hee|hi hi|yep)\b/)) { if (sr === 'gel') return this.izle(b, h, c); if (sr === 'yol') { h.sor = 'gel'; return c(['Haritayı aç, bölgeye dokun, seni götürür. İstersen ben de geleyim mi?', 'Oto düğmesine basarsan kendi gider. Ben de geleyim mi?']); } if (sr === 'iyi') return c(['Sevindim. Bol eşyalı bir gün olsun.', 'İyi olsun hep.', 'Güzel. O zaman ava devam.']); return c(['Anlaştık o zaman.', 'Güzel.', 'Tamamdır.']); }
    if (sr && v(/^(hayir|yok|yo|yoo|istemem|gerek yok|bosver|h|olmaz|sagol yok)\b/)) return c(['Tamam, sen bilirsin.', 'Peki, lazım olursa seslen.', 'Olsun, buralardayım.']);
    if (sr === 'iyi' && v(/\b(iyi\w*|super|harika|fena degil|idare|bomba|cok iyi|eh|soyle boyle|sukur)\b/) && !soru) return c(['İyi olsun. Bugün boss kestin mi hiç?', 'Sevindim. Ben de biraz av yapacağım.', 'Güzel güzel. Bir şey lazım olursa yaz.']);
    if (v(/\b(kotu\w*|mutsuz\w*|canim (cok )?(sikil|sikk|sikin|sikiyo)\w*|keyfim yok|uzgun\w*|moralim|bunaldim|yorgun\w*|yoruldum)\b/)) { h.sor = 'gel'; return c(['Olur öyle günler. Biraz at sür, bozkır iyi gelir. Eşlik edeyim mi?', 'Üzülme, geçer. Gel biraz dolaşalım mı?', 'Yorulduysan ağacın dibinde otur biraz. Yanına geleyim mi?']); }
    // selam ve hal hatır
    const sel = v(/\b(slm|selam\w*|merhaba\w*|mrb|mrhb|mrhba|hey|alo|gunaydin|iyi aksamlar|iyi gunler|iyi geceler|sa|selamun? ?aleykum|hello|hi)\b/), hal = v(/\b(nasilsin\w*|naber|nbr|ne haber|nasil gidiyor|iyi ?misin|keyifler|n haber|napim)\b/), yap = v(/\b(ne yapiyo\w*|napiyo\w*|napiyon|naptin|napan|ne isle|ugrasiyo\w*)\b/);
    if (sel || hal || yap) {
      const A = []; if (sel) { b.play?.('wave', 1.8); A.push(v(/\b(sa|selamun? ?aleykum)\b/) ? 'Aleykümselam' : v(/gunaydin/) ? saat > 12 ? 'Günaydın mı, öğlen oldu :)' : 'Günaydın' : v(/iyi geceler/) ? 'İyi geceler' : h.n > 3 ? c(['Yine merhaba', 'Selam ' + ad, 'Ooo ' + ad]) : c(['Selam ' + ad, 'Merhaba', 'Selam, hoş geldin', 'Selam'])); }
      if (yap) A.push(c(['Şu an ' + this.is(b), this.is(b).replace(/^./, x => x.toLocaleUpperCase('tr'))]) + (rnd() < .5 ? ', sen?' : '')); else if (hal) { h.sor = 'iyi'; A.push(c(['İyiyim, sen nasılsın?', 'İyi ya, ' + this.is(b) + '. Sen?', 'Fena değil, sen nasılsın?', 'İyiyiz çok şükür, sende ne var ne yok?'])); } else if (rnd() < .6) { h.sor = 'iyi'; A.push(c(['Nasıl gidiyor?', 'Keyifler nasıl?', 'Nasılsın?'])); }
      return A.length > 1 && rnd() < .5 ? A : A.join('. ').replace(/([?!:)])\. /g, '$1 ');
    }
    if (v(/\b(gorusuruz|bb|bye|hosca ?kal|kendine iyi bak|ben kactim|cikiyorum|by|bay bay|gule gule)\b/)) { b.play?.('wave', 1.8); return c(['Görüşürüz ' + ad, 'Kendine iyi bak', 'Hadi yolun açık olsun', 'Görüşürüz, yine gel']); }
    if (v(/\b(tesekkur\w*|tskler|tsk|tesekkurler|sagol\w*|sag ol\w*|eyvallah|eyw|allah razi|cok iyisin)\b/)) return c(['Rica ederim', 'Ne demek', 'Lafı olmaz', 'Her zaman']);
    if (v(/\b(ozur\w*|kusura bakma|pardon|affet)\b/)) { h.kiz = 0; return c(['Önemli değil', 'Olur böyle şeyler', 'Sorun yok']); }
    if (v(/\b(beni bekle|geliyorum|yoldayim|az kaldi)\b/)) { b.wait = 20; return c(['Buradayım, bekliyorum.', 'Tamam, acele etme.', 'Bekliyorum seni.']); }
    if (v(/\b(imdat|bana yardim|yardim et|yardima gel|yetis)\b/) && G.pl.eng) { const y = this.izle(b, h, c); return b.izle_ > G.now ? c(['Yetişiyorum!', 'Dayan, geliyorum!']) : y; }
    // iş isteme
    if (v(/\b(takip etme|gelme|pesimi birak|birak beni|birak pesimi)\b|^(dur|bekle|git)$/)) { const y = b.izle_ > G.now; b.izle_ = 0; return y ? c(['Tamam, ben buralardayım.', 'Peki, sen git ben oyalanırım.']) : c(['Tamam tamam.', 'Peki, buradayım ben.']); }
    if (v(/\b(takip et\w*|benimle gel\w*|yanima gel\w*|pesimden|beraber gez\w*|birlikte (gez|kas|av)\w*|gel hadi|gelsene|gelir misin|beraber kas\w*|gelirmisin)\b/)) return this.izle(b, h, c);
    if (v(/\b(dans|oyna|halay|gobek)\b/) && !v(/oyun/)) { b.goal = null; b.wait = 9; b.play?.('dance', 7); return c(['Hadi bakalım!', 'Çal müziği o zaman', 'Beni utandırma, sen de gel']); }
    if (v(/\b(el salla|selam ver)\b/)) { b.play?.('wave', 2); return c(['Buradayım!', 'Al bakalım']); }
    if (v(/\b(altin|para|akce|item|esya|kanat|kilic|silah)\w* (ver\w*|atsana|at bana|lazim|gonder\w*|versene)|\b(bana|biraz) (altin|para|item|esya)\b|\bbedava\b/)) return c(['Keşke verebilsem, gezginlerin takas hakkı yok. Ama Ejder Hazinesi zindanı iyi altın veriyor.', 'Bizde kese boş. Günlük görevleri yaparsan toparlarsın.', 'Veremem ki, elimdekiler bana bağlı. Arkadaşların sana armağan gönderebilir ama.']);
    if (v(/\b(grup|party|parti|pt)\b/)) return c(['Gruba biz gezginler giremiyoruz. Grup Bossu sayfasında Grubum bölümünden oyuncuları çağırabilirsin.', 'Menüde Grup Bossu var, oradan grup kuruluyor. Kimse yoksa üç gezgin seninle girer.']);
    // başından geçenler
    if (!soru && v(/\b(oldum|olduk|geberdim|kesti beni|oldurdu)\b/)) return c(['Geçmiş olsun. Kimdi o?', 'Olur. Yerdeki halkalardan çıkarsan çoğu boss vuramaz.', 'İksiri erken iç, sona bırakma.']);
    if (!soru && v(/\b(patladi|kirildi|basamadim|yandi|tutmadi)\b/)) return c(['Örs acımasız işte. Muska kullandın mı?', 'Geçmiş olsun, benimki de yedide takıldı kaldı.', 'Bir dahakine tutar. Muskasız yüksek basma.']);
    if (!soru && v(/\b(kestim|yendim|devirdim|dustu|cikti|bastim|atladim|kazandim|aldim|gecti\w*|tuttu)\b/)) { b.play?.('wave', 1.6); return v(/efsane|goksel|kizil|ulu/) ? c(['Yok artık! Göster hemen.', 'Vay be, bana üç aydır düşmedi.', 'Helal, o çok nadir!']) : c(['Helal olsun!', 'Eline sağlık.', 'Güzel iş. Devamı gelsin.', 'Tebrikler ' + ad + '!']); }
    if (v(/\bboss (var|geldi|cikti)\b|\bbossa (gel|gidelim|gidek)\b/)) return c(['Hangisi? Haritada işaretle, sen önden git.', 'Dikkat et, artık sert vuruyorlar. İksirini al.', 'Güzel haber! Yerdeki halkalara basma.']);
    if (v(/\bzindana? (gidelim|girelim|gel|var mi|gidek)\w*\b/)) return c(['Menüden Zindan’ı aç. Yalnız girersen yanına bir gezgin veriyorlar.', 'Olur, sen kapıyı aç. Yalnızsan yanına bizden biri gelir.']);
    // sorular
    if (v(/\b(nerdesin|neredesin|nerdesn|hangi bolge|yerin nere\w*)\b/)) { h.sor = 'gel'; return c([this.yer(b).replace(/^./, x => x.toLocaleUpperCase('tr')) + '. Geleyim mi yanına?', 'Şu an ' + this.yer(b) + '. Yanına geleyim mi?']); }
    if (v(/\b(kac (level|lvl|lv|seviye)\w*|seviyen|levelin|lvlin|kacsin)\b/)) return c([sv + '. seviyeyim, ' + cls + '. Sen ' + S.sv + ' olmuşsun, ' + (S.sv > sv ? 'geçmişsin beni.' : 'az kalmış.'), sv + ' oldum daha yeni. Sen?']);
    if (v(/\b(sinifin|hangi sinif\w*|classin|karakterin|hangi karakter|hangi class)\b/)) return v(/iyi|guclu|secsem|secmeli|oneri/) ? c(['Dayanıklı istiyorsan Alp, uzaktan vurmak istersen Yaycı ya da Kam. Hız seviyorsan Börü.', 'Hepsi iyi, hepsi boss kesiyor. Yeni başlıyorsan Alp rahat gider.']) : c([cls + ' oynuyorum, ' + sv + '. seviye.', cls + '. Başkasını denedim, buna geri döndüm.']);
    if (v(/\b(kac yas\w*|yasin kac|evli|sevgilin|numaran|instagram|insta|gercek adin|kiz misin|erkek misin|nerelisin|memleket)\b/)) return c(['Gezginin adresi yol, yaşı da kış sayısı. Oyundan konuşalım :)', 'Kökova’lıyım diyelim. Yapay bir gezginin başka memleketi olmuyor.', 'Benim hayatım bu dünyadan ibaret. Senin nasıl geçiyor?']);
    if (v(/\b(seviyorum|asik|evlen\w*|opucuk|askim|canim benim)\b/)) return c(['Ben atımla mutluyum :)', 'Aman, yollar bekler beni.', 'Dost kalalım, öylesi iyi.']);
    if (v(/\b(yumurta\w*)\b/)) return c(['Yumurta günde iki tane, o da belli görevlerden geliyor. Günlük işlere bak.', 'Umay’a götürüyorsun, kırıyor. Güzel yavru çıkması şans işi.']);
    if (v(/\b(altin\w*|para\w*|gold)\b/)) return c(['En iyi altın Ejder Hazinesi zindanında, günde iki hakkın var.', 'Günlük görevler ve Ejder Hazinesi. Bir de gereksiz eşyayı ayrıştır.']);
    if (v(/\b(efsane\w*|goksel\w*|item\w*|esya\w*|ganimet)\b/)) return c(['Efsanevi için Öte Âlem, Kızıl Ada, bir de grup bossları. Bossun üstündeki soru işaretine bas, oranları yazıyor.', 'Bosslardan. Hangisinin ne düşürdüğü üstündeki “?” düğmesinde.']);
    if (v(/\b(kanat\w*)\b/)) return c(['Kanatlar bosslardan çok düşük ihtimalle düşüyor. Telek toplarsan garanti oluyor.', 'İlk kanat hediye. Sonrakiler boss işi, telek biriktir.']);
    if (v(/\b(level|lvl|seviye|kasil\w*|kasarim|kasma|kasalim|xp|deneyim|nerede av|nerde av)\b/)) { const [m, y] = this.avOner(); h.sor = 'yol'; return c(['Senin seviyene ' + y + ' uygun, ' + m + ' kes. Yolu biliyor musun?', m + ' iyi deneyim veriyor sana. ' + y + ' tarafında. Gidecek misin?']); }
    if (v(/\b(boss\w*|patron)\b/) && v(/\b(ne zaman|saat|kacta|var mi|hangisi|nerede|nerde|uyan\w*)\b/)) { const T = G.bossT; return Saat.canli() ? BOSS[G.bossK]?.ad + ' şu an uyanık! Öte Âlem’e geç.' : T ? BOSS[Saat.k(Saat.ep() + 1)].ad + ' ' + Math.max(1, Math.round(T / 60)) + ' dakika sonra uyanıyor, Öte Âlem’de.' : 'Takvime bak, saatleri orada yazıyor.'; }
    { const y = this.bul(n); if (y && (soru || v(/\b(yer\w*|git\w*|bul\w*|goster)\b/) || n.split(' ').length < 3)) return y; }
    if (v(/\b(ne yapay\w*|ne yapmali\w*|sikildim|yapacak|onerin|tavsiye|oneri)\b/)) { const [m, y] = this.avOner(); return c(['Bugünkü işlerini bitirdin mi? Bittiyse zindana gir.', y + ' tarafında ' + m + ' keselim diyeceğim ama sen bilirsin.', Ada.d && S.lvl > 6 ? 'Kızıl Ada’da bir boss dene, ganimeti iyi.' : 'Görevleri takip et, seni güzel yerlere götürüyor.', 'Balık tut biraz, kafa dağıtır.']); }
    if (v(/\b(hava|yagmur|kar|soguk|sicak)\b/)) { const w = Hava.ben; return w ? c(['Hava bozdu yine, pelerinim sırılsıklam.', 'Bu havada boss kesmek zor iş.']) : c(['Hava açık, tam yol havası.', 'Güzel bugün hava, fotoğraf çekmelik.']); }
    if (v(/\b(oyun)\b/)) return c(['Ben seviyorum, en çok da ' + h.sev + '. Sen neyini sevdin?', 'Oyun iyi, bosslar sert ama. Sen nasıl buldun?']);
    if (v(/\b(ne sever\w*|hobi|en sevdigin|seviyor musun)\b/)) return c(['En çok ' + h.sev + ' seviyorum. Sen?', h.sev.replace(/^./, x => x.toLocaleUpperCase('tr')) + ' seviyorum, dinlendiriyor.']);
    if (v(/\b(adin ne|ismin|kimsin|sen kim)\b/)) return c([b.name + ' ben, ' + cls + '. Buraların gezginiyim.', 'Adım ' + b.name + '. Yollarda ' + sv + '. seviye oldum.']);
    if (v(/\b(yardim|yardimci|nasil oynan\w*|bilmiyorum|yeniyim|yeni basla\w*|acemi\w*)\b/)) return c(['Soldaki görevi takip et, dokununca seni götürüyor. Takılırsan yaz.', 'Önce görevler, sonra silahını demircide geliştir. İksirsiz bossa girme.', 'Yeniysen acele etme. Görevlerin hepsi bir şey öğretiyor.']);
    if (/^(ha|he|hi|sj|ks|asd|random|lol|qwe)+[a-z]*$/.test(n.replace(/ /g, '')) && n.length > 3 || /[😂🤣😄😆]|:d\b|xd/i.test(ham)) return c(['Güldürdün beni', 'Hahaha', 'Ne gülüyorsun ya :)']);
    if (v(/^(evet|aynen|he|hee|tamam|ok|tmm|peki|iyi|guzel|hmm*|anladim|oyle)\b/) && n.length < 14) return c(['Aynen', 'Öyle işte', 'Tamamdır', 'İyi bakalım']);
    if (v(/^(hayir|yok|yoo|olmaz)\b/)) return c(['Peki', 'Sen bilirsin', 'Olsun']);
    if (v(/\b(iyi (oyunlar|avlar|sanslar)|kolay gelsin)\b/)) return c(['Sana da ' + ad, 'Eyvallah, sana da bol ganimet', 'Sağ ol']);
    if (soru) return c(['Onu bilmiyorum valla. Bosslar, zindanlar, av yerleri sorarsan cevabım var.', 'Hiç düşünmedim bunu. Sen ne dersin?', 'Bilsem söylerim. Korkut Ata bilir belki.', 'Emin değilim, yanlış yönlendirmeyeyim.']);
    return c(['Haklı olabilirsin.', 'Anlatsana biraz daha.', 'Hmm, öyle mi?', 'Tam anlamadım, başka türlü yazsana.', 'Vay, bunu duymamıştım.', 'Sen anlat, ben dinliyorum.']);
  },
  izle(b, h, c) { if (Ref.L.includes(b)) return c(['Zaten yanındayım.', 'Peşindeyim, merak etme.']); if (ZIN.on || OTE.on || ADA.on || Kule.on || Arena.on) return c(['Oraya gezgin almıyorlar. Aşağı inince buluşuruz.']); if (b.hide || b.pos.distanceTo(G.pl.pos) > 60) { const p = G.pl.pos, a = rnd() * TAU, q = DAG.yakin(p.x + Math.cos(a) * 16, p.z + Math.sin(a) * 16); b.pos.set(q.x, walkH(q.x, q.z), q.z); } b.izle_ = G.now + 240; b.setRide(0); b.goal = null; b.tg = null; return c(['Geliyorum, biraz takılalım.', 'Olur, peşindeyim.', 'Tamam, sen önden git.']); },
  /** kime yazıldı: adı geçen, az önce konuşulan, en yakındaki; dünyada kimse yoksa herhangi biri */
  kime(t) {
    const L = this.hepsi(), n = ' ' + duzle(t) + ' ', P = G.pl.pos; if (!L.length) return null; for (const b of [...L, ...G.bots]) if (n.includes(' ' + duzle(b.name))) return b; for (const o of G.others.values()) { const a = duzle(o.name).split(' ')[0]; if (a.length > 1 && n.includes(' ' + a)) return null; }
    const s = this.son; if (s && L.includes(s) && Date.now() - this.hal(s).t < GZSN) return s; const y = L.map(b => [b.pos.distanceTo(P), b]).sort((a, b) => a[0] - b[0])[0]; if (y[0] < GZYAK) { for (const o of G.others.values()) if (o.pos.distanceTo(P) < y[0]) return null; return y[1]; } return G.others.size ? null : pick(rnd, L);
  },
  /** yazı bir insanın yazdığı gibi: huyuna göre küçük harf, noktasız, ara sıra ek */
  giy(b, s) { const h = this.hal(b).huy; let t = s; if (h.kucuk) t = t.replace(/([.?!]) /g, '$1\n').split('\n').map(q => /^\S*[’]/.test(q) || G.bots.some(x => q.startsWith(x.name)) ? q : q[0].toLocaleLowerCase('tr') + q.slice(1)).join(' '); if (h.k !== 'usta') { t = t.replace(/\.$/, ''); if (!/[?:!)]$/.test(t) && t.length < 60) t += pick(rnd, h.son); } return t; },
  duy(t) {
    const b = this.kime(t); if (!b) return; const h = this.hal(b); if (h.sus > G.now) return; const R = [].concat(this.cevap(b, t)).filter(Boolean); if (h.kiz > 3) { h.sus = G.now + 120; h.kiz = 0; } h.t = Date.now(); h.n++; this.son = b; b.dinle_ = G.now + 14; b.goal = null; if (b.city) b.wait = 14;
    /* arka arkaya yazılırsa önceki cevap da gelsin, ama kuyruk uzamasın */ this.sz = G.now; if (this.kuyruk.length > 2) this.kuyruk.length = 1; let z = Math.max(G.now, this.kuyruk.at(-1)?.t || 0) + .9 + rnd() * .9 + Math.min(1.6, t.length * .02); R.forEach((s, i) => { s = this.giy(b, s); const y = Math.min(4.5, .5 + s.length * .045); this.kuyruk.push({ b, s, yb: z, t: z + y }); z += y + .7; });
  },
  adim(dt) {
    const Q = this.kuyruk; for (const b of G.bots) if (b.dinle_ > G.now && !b.ride && !(b.izle_ > G.now)) b.ry = angDamp(b.ry, Math.atan2(G.pl.pos.x - b.pos.x, G.pl.pos.z - b.pos.z), 5, dt); if (!Q.length) { if (this.yz) this.yaziyor(''); return; }
    const q = Q[0]; this.yaziyor(G.now > q.yb ? q.b.name : ''); if (G.now < q.t) return; Q.shift(); this.yaziyor(''); this.hal(q.b).t = Date.now(); UI.chat(q.b.name, q.s, 'bot'); q.b.say = { t: q.s, e: G.now + Math.min(9, 4 + q.s.length * .05) }; Snd.fx('ui');
  },
  yaziyor(ad) { if (this.yz === ad) return; this.yz = ad; let e = $('#yzy'); if (!e) { e = document.createElement('p'); e.id = 'yzy'; $('#log').after(e); } e.textContent = ad ? ad + ' yazıyor…' : ''; e.hidden = !ad; }
};
{
  const sy = UI.sayIt; UI.sayIt = function (t) { const r = sy.call(this, t); try { t = str(t, 120).trim(); if (t && !Gm.ceza(Gm.ben, 'sus')) Sohbet.duy(t); } catch (e) { console.warn('sohbet', e); } return r; };
  const st = G.step; G.step = function (d) { const r = st.call(this, d); if (this.started) Sohbet.adim(d); return r; };
  /** konuşurken durur; çağrılınca oyuncunun peşinden gelir */
  const bs = G.botStep; G.botStep = function (b, dt) {
    const p = this.pl; if (b.izle_ > this.now) { const d = b.pos.distanceTo(p.pos); if (ZIN.on || OTE.on || ADA.on || Kule.on || Arena.on || d > 120) b.izle_ = 0; else { const c = b.city; b.city = 1; b.wait = 5; if (d > 4.5) { b.goal = p.pos.clone(); b.hzl = 1; if (d > 26 && !b.ride) { b.setRide(1); } } else { b.goal = null; if (b.ride) b.setRide(0); } if (p.target?.alive && p.eng && d < 24 && !b.ride) { b.city = 0; b.tg = p.target; } else b.tg = null; const x = b.pos.x, z = b.pos.z; bs.call(this, b, dt); /* koşan oyuncuya yetişsin */ if (b.city && b.goal && !b.ride && d > 6) { const k = Math.min(3, (d - 6) * .6); b.pos.x += (b.pos.x - x) * k * .6; b.pos.z += (b.pos.z - z) * k * .6; b.mv = 1.05; } b.city = c; return; } }
    if (b.dinle_ > this.now && !b.ride && !b.tg) { b.goal = null; b.wait = Math.max(b.wait || 0, 2); } return bs.call(this, b, dt);
  };
}
