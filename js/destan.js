'use strict';
/* ==================== DESTAN: hikâyeli görevler ==================== */
/* Her görevin bir nedeni (nd), karşılıklı konuşması (son: teslimde, al: yeni iş verilirken), yolda söylenen
   sözleri (yol) ve ulu koruyucularda karşılaşma ile kurtuluş sahnesi (gir, bit) vardır. oz: Destan sayfasındaki özet.
   Söz biçimi: [kim, söz, seçenekler?]. kim: köylü anahtarı, canavar anahtarı ya da 'sen'. */
const BOLUM = [
  { q: 0, bi: 0, ad: 'Uyanış', an: 'Ulukayın, köklerinde yüz yıldır uyuyan yiğidi uyandırdı.' },
  { q: 3, bi: 1, ad: 'Gökten düşen', an: 'Göğün parçaları bozkıra yağıyor. Taşın değdiği her canlı deliriyor.' },
  { q: 7, bi: 2, ad: 'Kızıl yapraklar', an: 'Doğudaki ormanda yapraklar kızarmadı, kanadı. Orman Anası susmuyor.' },
  { q: 9, bi: 3, ad: 'Yelin yedi türküsü', an: 'Peri Vadisi’nde yel artık tek sesle esmiyor. Yedi ağız, yedi türkü.' },
  { q: 11, bi: 4, ad: 'Kara kış', an: 'Senden önce uyanan yiğit bu karların içine yürüdü ve bir daha dönmedi.' },
  { q: 13, bi: 5, ad: 'Eşik', an: 'Dört mühür bir araya geldi. Batıda, çatlağın altında bir kapı açıldı.' },
  { q: 15, bi: 1, ad: 'Dünyayı taşıyan', an: 'Onuncu gök bir düştü. Şimdi düşü göreni bulmak gerek.' }
];
const MUHUR = [['Kurt Mührü', 'bozata', 7, '#ffd36a'], ['Yaprak Mührü', 'alkarisi', 9, '#ff8a4a'], ['Yel Mührü', 'kulkedisi', 11, '#e6a0ff'], ['Ayaz Mührü', 'ayazbey', 13, '#9adcff']];
const DST = [
  { nd: 'Yüz yıllık uykudan uyandın. Köklerin dibindeki ozan olup biteni biliyor.', oz: 'Ulukayın seni yüz yıllık uykudan uyandırdı. Korkut Ata, Erlik’in onuncu gök uğruna göğü çatlattığını anlattı.',
    son: [['korkut', 'Yavaş kalk. Yüz yıldır Ulukayın’ın köklerinde uyuyorsun, ayakların yeri unutmuştur.', [['Beni kim uyandırdı?', 'Ağaç. Dünya dara düşünce kökler bir yiğit uyandırır. Bu kez sıra sendeydi.'], ['Gökteki o yarık ne?', 'Gözün keskinmiş. Ağaç seni zaten onun için uyandırdı.']]], ['korkut', 'Dokuz kat gök vardı. Yeraltının hanı Erlik onuncusunu istedi, göğe vurdu ve onu çatlattı.'], ['korkut', 'Şimdi parçaları üstümüze yağıyor. Taşın değdiği hayvan deliriyor, sürüler yurdun kapısına dayandı.']] },
  { nd: 'Göktaşı bozkırın kurtlarını delirtti, yolcu geçemiyor. Yol açılmadan kimse yurttan çıkamaz.', oz: 'Bozkırda yolu kapatan kurtları durdurdun. Postlarının altında göktaşı kıymıkları vardı: kötü değil, hastaydılar.',
    al: [['korkut', 'Önce yolu açalım. Kökova’nın güneyinde kurtlar azdı, yolcu geçemiyor. Dördünü durdur, sonra yanıma gel.']],
    yol: { 1: ['sen', 'Gözleri kıpkırmızı. Bu kurt aç değil, acı çekiyor.'], 3: ['sen', 'Postunun altında taş kıymığı var. Korkut Ata haklıymış.'] },
    son: [['korkut', 'Ayaktasın, güzel. Ne gördün orada?'], ['sen', 'Postlarının altında göktaşı kıymıkları vardı. Kurtlar kötü değil, hasta.'], ['korkut', 'İyi baktın. Kılıcı herkes sallar, bakmayı az kişi bilir. Al, bu silah sana yakışır.']] },
  { nd: 'Önünde uzun bir yol var. Umay Ana’nın yanında seni bekleyen bir yoldaş uyuyor.', oz: 'Umay Ana’nın düş yumurtasından yoldaşın çıktı. O da yüz yıldır düşünde seni görüyordu.',
    al: [['korkut', 'Bu yol tek başına yürünmez. Umay Ana düşleri yumurtada saklar, sana da bir can ayırmış. Git, onu uyandır.']],
    son: [['umay', 'İşte çıktı! Bak, seni görür görmez yanına sokuldu.'], ['sen', 'Sanki beni önceden tanıyor.'], ['umay', 'Tanır. Sen yüz yıl uyudun, o da yüz yıl düşünde seni gördü.']] },
  { nd: 'Göktaşları hayvanları delirtiyor. İçlerinde ne olduğunu ancak birini kırınca göreceksin.', oz: 'Kırdığın göktaşının içinden göğün kanatlı atı Tulpar çıktı. Taşlar boş değilmiş, göğün canları içlerinde hapismiş.',
    al: [['umay', 'Yavrun göğe bakıp hırlıyor. Yakına bir taş düşmüş olmalı.'], ['umay', 'Korkut Ata taşların içinde ne olduğunu merak ediyor. Birini kır, gördüğünü ona anlat.']],
    son: [['sen', 'Taş çatlayınca içinden bir kişneme geldi.'], ['korkut', 'Demek doğruymuş! Taşlar boş değil. Göğün kendi canları da içlerinde hapis.'], ['korkut', 'O duyduğun Tulpar’dı, göğün kanatlı atı. Sen onu kurtardın, o da seni taşıyacak. Şu ak kılı yak, gelir.']] },
  { nd: 'Neyle savaştığını görmek için en yüksek yere, Ulukayın’ın tepesindeki yuvaya uçuyorsun.', oz: 'Ulukayın’ın tepesinden çatlağı gördün. Dört yanda dört ışık göğü iplik gibi tutuyordu: Kurt, Yaprak, Yel ve Ayaz mühürleri.',
    al: [['korkut', 'Şimdi Tulpar’a bin, ağacın tepesindeki yuvaya çık. Göğün yarasını yakından gör.'], ['korkut', 'Neyle savaştığını bilmeyen, savaş kazanamaz.']],
    son: [['sen', 'Dört ışık gördüm. Dört yönden göğü tutuyorlar, biri neredeyse sönmüş.'], ['korkut', 'Dört mühür: Kurt, Yaprak, Yel ve Ayaz. Atalarımız göğü bunlarla dikmişti. Her birini ulu bir koruyucu taşır.'], ['korkut', 'Taş koruyucuya değerse mührü de kararır. Dördü kararırsa gök üstümüze iner. Yuvadan bir kanat düşmüş, onu da al.']] },
  { nd: 'Ulu koruyucular sıradan silahla durmaz. Börteçin silahını üç kez dövecek.', oz: 'Demirci Börteçin silahını üç kez dövdü. Boz Ata’yı eskiden, çocukları sırtında taşıdığı günlerden tanıyordu.',
    al: [['korkut', 'İlk mührü Boz Ata taşır, bozkırın ulu kurdu. Onun karşısına bu silahla çıkma.'], ['korkut', 'Demirci Börteçin’e git, silahını üç kez dövdür.']],
    son: [['temir', 'Sesini duydun mu? Üç kere dövdüm, üçünde de başka öttü.'], ['sen', 'Koruyucuları durdurmaya yeter mi?'], ['temir', 'Boz Ata’ya yeter. Ötekiler için yine gelirsin. Hep gelirler.']] },
  { nd: 'Kurt Mührü’nü taşıyan Boz Ata, içindeki taşla delirdi. Taşı kırılırsa kendine gelir.', oz: 'Boz Ata’nın taşını kırdın. Ulu kurt kendine geldi ve Kurt Mührü’nü sana verdi.',
    al: [['temir', 'Boz Ata’yı çocukken gördüm, bizi sırtında taşırdı. Şimdi sürülere saldırıyor.'], ['temir', 'Onu öldürme, içindeki taşı kır. Senden bunu istiyorum.']],
    gir: [['bozata', 'Uzak dur yolcu! Bu öfke benim değil, ama dişler benim.']], bit: [['bozata', 'Sesler sustu. Ne zamandır ilk kez kendi sesimi duyuyorum.'], ['bozata', 'Kurt Mührü senin. Ağaç doğru yiğidi uyandırmış.']],
    son: [['korkut', 'Bozkır sustu. Boz Ata’ya ne oldu?'], ['sen', 'Taşı kırılınca duruldu, mührü bana verdi. Sonra tepelere doğru yürüdü.'], ['korkut', 'İlk mühür tamam. Başını kaldır da bak, çatlağın bir ucu kapandı.']] },
  { nd: 'Yaprak Mührü Alaca Orman’da. Cinler yolu tutmuş, Orman Anası’na kimseyi yaklaştırmıyor.', oz: 'Alaca Orman’ın cinleri yolu kapatmıştı. Meğer herkesi, uyanan Orman Anası’ndan koruyorlarmış.',
    al: [['korkut', 'İkinci mühür doğuda, Alaca Orman’da. Onu Orman Anası taşır.'], ['korkut', 'Ama cinler yolu kapattı. Sekizini savuştur, sonra Yazıt Bekçisi’ne uğra. O ormanın dilini bilir.']],
    yol: { 2: ['sen', 'Cinler saldırmıyor da bir şeyi saklıyor gibi.'], 6: ['cin', 'Ana uyuyor! Uyandırma! Uyanırsa hepimizi köklerine katar!'] },
    son: [['ilan', 'Taşa sekiz çizgi attım. Cinler sana ne dedi?'], ['sen', 'Orman Anası’nı uyandırmamam için yalvardılar.'], ['ilan', 'Demek ormanı ondan koruyorlarmış. Cinin kötüsü yoktur, korkmuşu vardır.']] },
  { nd: 'Orman Anası’nın kökleri göktaşının zehrini içti. Onu dindirirsen orman kurtulur.', oz: 'Orman Anası’nı zehirden kurtardın. Yaprak Mührü’nü ve ay boynuzlu geyiğini sana verdi.',
    al: [['ilan', 'Orman Anası’nın adı taşımdaki en eski yazı. Bu sabah altından çatladı.'], ['ilan', 'Git, zehri kökünden kes. Dönünce Umay’a haber ver, onu en çok o sever.']],
    gir: [['alkarisi', 'Kim o, kökümün üstünde yürüyen? Herkes toprak olacak. Herkes!']], bit: [['alkarisi', 'Ah… Köküme bahar gibi bir el değdi.'], ['alkarisi', 'Yaprak Mührü senin. Umay’a söyle, dallarım yine onun kuşlarına yuva olacak.']],
    son: [['umay', 'Ormandan ılık bir yel esti. Başardın, değil mi?'], ['sen', 'Mühür bende. Sana selamı var, dalları yine kuşlarına yuva olacakmış.'], ['umay', 'Ağlatacaksın beni. Bak, sana ay boynuzlu geyiğini de göndermiş.']] },
  { nd: 'Yel Mührü Peri Vadisi’nde. Oraya giden yolda kumun altı engerek dolu.', oz: 'Peri Vadisi’nin yolunu engereklerden temizledin ve yelin yedi ayrı sesle estiğini duydun.',
    al: [['umay', 'Kuzeydoğuya, Peri Vadisi’ne uçan kuşlarım dönmüyor. Üçüncü mühür de orada.'], ['umay', 'Kumun altı engerek kaynıyormuş. Yolu aç, sonra Yazıt Bekçisi’ne danış.']],
    yol: { 3: ['sen', 'Yel kayaların arasından geçerken türkü söylüyor gibi.'], 8: ['sen', 'Yedi ayrı ses… Hepsi aynı ağızdan mı çıkıyor?'] },
    son: [['ilan', 'Yılanların çekildiğini taş söyledi. Türküyü de duydun mu?'], ['sen', 'Yedi ses duydum. Biri ağlıyordu.'], ['ilan', 'O, Yel’in kendi sesi. Öteki altısı taşın.']] },
  { nd: 'Taş, Yel’e altı yalancı baş ekledi. Onu indirirsen Yel Mührü kurtulur.', oz: 'Yedi Başlı Yel’in altı yalancı başını susturdun. Kendi türküsüne kavuştu ve Yel Mührü’nü verdi.',
    al: [['ilan', 'Yedi Başlı Yel eskiden tek başlıydı, çobanlara yol gösterirdi.'], ['ilan', 'Taş ona altı yalancı baş ekledi. Hepsini sustur ki kendi sesi kalsın. Korkut Ata türküyü oradan duyar.']],
    gir: [['kulkedisi', 'Hangimize vuracaksın yolcu? Biz yediyiz, sen teksin!']], bit: [['kulkedisi', 'Altısı sustu. Artık kendi türkümü söyleyebilirim.'], ['kulkedisi', 'Yel Mührü senin. Nereye gidersen git, arkandan eseceğim.']],
    son: [['korkut', 'Kopuzumun teli kendiliğinden titredi. Yel sana türküsünü verdi demek.'], ['sen', 'Üç mühür oldu. Geriye Ayaz kaldı.'], ['korkut', 'Ayaz… Oraya gitmeden bilmen gereken bir şey var. Otur da dinle.']] },
  { nd: 'Senden önce uyanan yiğit Ak Ayaz’da kayboldu. Son mühür de onun izi de karların içinde.', oz: 'Ak Ayaz’da senden önce uyanan yiğidin kınını buldun. Ayaz Beyi dedikleri koruyucu oymuş.',
    al: [['korkut', 'Yüz yıl önce kökler bir yiğit daha uyandırmıştı. Kuzeybatıya, Ak Ayaz’a gitti. Geri dönmedi.'], ['sen', 'Adı neydi?'], ['korkut', 'Adını kar sildi. Yazıt Bekçisi hâlâ taşında arıyor. Sen karakoncolosları seyrelt, onun izini bul.']],
    yol: { 3: ['karakon', 'Adın ne? Adını söyle! Söyle de senin olsun bu kış!'], 6: ['sen', 'Karın altında eski bir ocak yeri var. Biri burada uzun zaman beklemiş.'], 10: ['sen', 'Bir kın buldum. Üstünde “Kökler beni uyandırdı” yazıyor. Tıpkı benim gibi.'] },
    son: [['sen', 'Karda bu kını buldum. “Kökler beni uyandırdı” yazıyor.'], ['ilan', 'Ver bakayım… Bu el yazısı taşımdaki silik adla aynı. Bu, Ayaz Beyi’nin yazısı.'], ['sen', 'Koruyucunun mu? Benden önceki yiğit o mu?'], ['ilan', 'Mührü tek başına taşımaya kalkmış. Soğuk onu tutmuş, taş da bırakmamış.']] },
  { nd: 'Ayaz Beyi senden önceki yiğit. Taşını kırıp onu yüz yıllık nöbetinden kurtaracaksın.', oz: 'Ayaz Beyi’ni yüz yıllık nöbetinden kurtardın. Sana son mührü ve bir öğüt verdi: yükü tek başına taşıma.',
    al: [['ilan', 'Onu ancak aynı köklerden uyanan biri durdurabilir. O da sensin.'], ['ilan', 'Sen git, ben adını taşa yeniden kazıyacağım. Unutulmadığını bilsin.']],
    gir: [['ayazbey', 'Geç kaldın. Yüz yıl bekledim. Artık bekleyen de kalmadı.']], bit: [['ayazbey', 'Elin sıcak… Kökler yine doğru kişiyi seçmiş.'], ['sen', 'Nöbetin bitti. Artık dinlen.'], ['ayazbey', 'Ayaz Mührü senin. Benim yaptığımı yapma, yükü tek başına taşıma.']],
    son: [['korkut', 'Yüzünden belli, onu buldun.'], ['sen', 'Yükü tek başına taşıma dedi.'], ['korkut', 'Taşımayacaksın. Dört mühür tamam, arkanda da koca bir yurt var. Artık Erlik’in kapısını çalabiliriz.']] },
  { nd: 'Dört mühür batıdaki eşiği açtı. Erlik’e giden yolu körmösler tutuyor.', oz: 'Erlik’in Eşiği’nde körmösleri aştın. Erlik sana seslendi: mühürleri ona kendi elinle getirmişsin.',
    al: [['korkut', 'Mühürler bir araya gelince batıda, çatlağın altında bir kapı açıldı: Erlik’in Eşiği.'], ['korkut', 'Körmösler orada bekçidir, küskün ölülerin gölgeleri. On dördünü geç, Yazıt Bekçisi ötesini okusun.']],
    yol: { 4: ['kormos', 'Dön geri! Hanımız uyumuyor, düş gözlüyor!'], 9: ['sen', 'Düş mü gözlüyor? Kimin düşünü?'], 13: ['erlik', 'Mühürleri bana kendi elinle getirdin. Sağ ol, küçük kök.'] },
    son: [['ilan', 'Taş ısındı, yazılar kıpırdıyor. Erlik seni gördü mü?'], ['sen', 'Mühürleri ona götürdüğümü söyledi.'], ['ilan', 'Bir şeyi bilmiyor: mühürler seninle geldi, ona değil. Taşta böyle yazıyor.']] },
  { nd: 'Erlik onuncu göğü kurmak için mühürleri istiyor. Onu bütün yurtla birlikte durduracaksın.', oz: 'Erlik Han’ı bütün yurtla birlikte devirdiniz. Yıkılırken onuncu göğü bir başkasının düşünde gördüğünü söyledi.',
    al: [['ilan', 'Bu savaş tek kişilik değil. Erlik uyandığında bütün yurt orada olacak.'], ['ilan', 'Ayaz Beyi’nin öğüdünü unutma, yükü paylaş. Bitince Korkut Ata’ya git.']],
    son: [['sen', 'Yıkılırken “onun düşünde gördüm” dedi. Kimin düşünde?'], ['korkut', 'Erlik onuncu göğü kendi uydurmadı demek. Birinin düşünde gördü.'], ['korkut', 'Dünyayı sırtında taşıyanın düşünde. Bu sırrı yüz yıldır kimseye söylemedim.']] },
  { nd: 'Onuncu gök bir düşmüş. Düşü göreni bulmak için dünyanın kenarından ötesine uçuyorsun.', oz: 'Dünyanın kenarından ötesine uçtun ve onu sırtında taşıyan ulu kaplumbağayı gördün.',
    al: [['korkut', 'Bozkırın güney ucundan ötesine uç ve geriye dönüp aşağı bak.'], ['korkut', 'Ne göreceğini söylesem inanmazsın.']],
    son: [['sen', 'Koca bir kaplumbağa. Dünya onun sırtında ve yürüyor.', 0], ['korkut', 'Peki gözleri açık mıydı?', [['Açıktı, bana baktı.', 'Öyleyse uyanıyor. Uyandığında ona nereye gittiğini soran biri gerek. O sen olacaksın.'], ['Kapanmak üzereydi.', 'Öyleyse yeniden düşe dalıyor. Onuncu göğü bu kez biz kollayacağız.']]], ['korkut', 'Destanın ilk kitabı burada biter. Ama gök sana yeni buyruklar yazdı bile.']] }
];

/* ---------- yan hikâyeler: ana yol seviye isterken ---------- */
/* lv: açıldığı seviye, k: anlatan, L: adımlar [tür, canavar ya da 0, sayı, hedef yazısı, söylenen söz (adım başında)], son: bitiş sözü */
const YAN = [
  { id: 'can', lv: 3, k: 'tacir', ad: 'Kayıp çan', L: [['kill', 'domuz', 6, 'Çanı yutan domuzu bul', 'Kervanımın çanını yaban domuzu yuttu! Çansız kervan yola çıkmaz. Hangisi yuttu bilmiyorum, sen yokla.'], ['kill', 'haydut', 5, 'Taş Çakallardan tokmağı al', 'Çan bulundu, sağ ol! Ama tokmağı yok. Taş Çakallar parlak şeyleri kaçırır, onlara bak.']], son: 'Duydun mu? Tın! Kervan yine yola çıkar. Bu da senin payın.' },
  { id: 'cekic', lv: 6, k: 'temir', ad: 'Börteçin’in çekici', L: [['kill', 'cin', 6, 'Çekici çalan cinleri bul', 'Çekicim yok! Sabah buradaydı. Yerde küçük ayak izleri var, ormana gidiyor. Cin işi bu.'], ['kill', 'kutuk', 5, 'Kütükayakların kovuğuna bak', 'Cinler çekici bir kütüğün kovuğuna saklamış. Hangi kütük mü? Yürüyeni!']], son: 'İşte çekicim! Dedemden kalma. Sana bir borcum olsun, demirci borcunu unutmaz.' },
  { id: 'kus', lv: 7, k: 'umay', ad: 'Boş yuvalar', L: [['kill', 'kutuk', 6, 'Kütükayakları durdur', 'Alaca Orman’da kuşlarımın yuvaları boş. Kütükayaklar yürürken dallarını silkeliyor.'], ['stone', 0, 1, 'Kuşları tutan taşı kır', 'Kuşlar bir göktaşının çevresinde dönüp duruyor, ayrılamıyorlar. O taşı kırar mısın?']], son: 'Döndüler! Biri avucuma kondu. Sana da bir tüy bırakmış.' },
  { id: 'burgu', lv: 8, k: 'korkut', ad: 'Kopuzun burgusu', L: [['kill', 'cin', 7, 'Çalınan teli geri al', 'Kopuzumun teli kopuk. Cinler çalıp ağaçlara germiş, yel esince ağlıyormuş.'], ['kill', 'sigin', 5, 'Kızıl Sığın boynuzu bul', 'Tel tamam. Bir de burgu gerek, en iyisi dökülmüş sığın boynuzundan olur.']], son: 'Dinle… Yüz yıldır çalmadığım bir türkü bu. Senden önceki yiğide yakmıştım.' },
  { id: 'silik', lv: 10, k: 'ilan', ad: 'Silinen ad', L: [['stone', 0, 2, 'İki göktaşı parçala', 'Taşımdaki adlardan biri her gece biraz daha siliniyor. Göktaşının tozu yazıyı yiyor olmalı. İkisini kır.'], ['kill', 'sigin', 6, 'Sığınları taştan uzaklaştır', 'Silinme durdu ama Kızıl Sığınlar sınır taşlarıma sürtünüyor. Onları uzaklaştır.']], son: 'Adın yarısı okunuyor artık: “…yaz Be…” Kimdi acaba bu yiğit?' },
  { id: 'ip', lv: 14, k: 'tacir', ad: 'Balonun ipi', L: [['kill', 'engerek', 7, 'İpi kemiren engereği kov', 'Peri Vadisi’ne balonla mal taşıyordum. Engerekler ipi kemirmiş, balon gitti!'], ['kill', 'yelkusu', 5, 'Yelkuşlarını balondan kov', 'Balonu gördüm! Tepede dönüyor. Yelkuşları üstüne yuva yapmış, ineceği yok.']], son: 'İndi, içinde üç de yumurta var! Umay’a verdim. Bu da senin.' },
  { id: 'kum', lv: 15, k: 'temir', ad: 'Cam için kum', L: [['kill', 'engerek', 8, 'Kum yolunu temizle', 'Ulu ağaca bir fener yapacağım. Cam için Peri Vadisi’nin kumu gerek, yolunu engerekler tutmuş.'], ['stone', 0, 1, 'Fener için göktaşı kır', 'Kum tamam. Şimdi hiç sönmeyen bir ateş lazım. Göktaşının özü tam da öyle yanar.']], son: 'Yandı! Geceleyin Kökova’ya bakınca göreceksin. Yolunu kaybeden olmasın diye.' },
  { id: 'ayna', lv: 18, k: 'umay', ad: 'Perinin aynası', L: [['kill', 'yelkusu', 7, 'Aynayı kapan kuşu bul', 'Vadideki peri kızı aynasını kaybetmiş. Yüzünü göremeyince kim olduğunu unutuyor. Parlak şeyi yelkuşu sever.'], ['kill', 'tasbebek', 4, 'Taşlaşanları çöz', 'Ayna taşbebeklerin arasına düşmüş. Ona bakan taş kesiliyor. Birkaçını çözebilir misin?']], son: 'Peri kızı kendini gördü ve güldü. Vadi ondan böyle ılık esiyor.' },
  { id: 'heykel', lv: 19, k: 'korkut', ad: 'Uyuyan heykeller', L: [['kill', 'tasbebek', 6, 'Taşbebekleri uyandır', 'Vadideki heykeller eskiden bekçiydi. Göktaşı onları yanlış uyandırdı. Kabuklarını kır, içlerindeki bekçi uyansın.'], ['stone', 0, 2, 'Vadideki taşları kır', 'Bekçiler yerine dönüyor. Yakındaki iki göktaşını da kır ki bir daha şaşırmasınlar.']], son: 'Vadinin bekçileri yeniden ayakta. Yel’in koruyucusuna yaklaşırken arkan sağlam.' },
  { id: 'ates', lv: 22, k: 'tacir', ad: 'Çalınan ocak', L: [['kill', 'karakon', 8, 'Ocağın közünü geri al', 'Ak Ayaz’daki konağımda ocak söndü. Karakoncoloslar közü çalıp kaçmış! Ocaksız konakta kimse kalmaz.'], ['kill', 'buzkurdu', 5, 'Buz Kurtlarını dağıt', 'Köz geri geldi. Ama Buz Kurtları kapıda bekliyor, konuklar çıkamıyor.']], son: 'Konak yine sıcak. Kapısına adını astım: “Ateşi getiren.”' },
  { id: 'mektup', lv: 24, k: 'ilan', ad: 'Donmuş mektup', L: [['stone', 0, 2, 'Buzdaki iki taşı kır', 'Ak Ayaz’da buzun içinde bir mektup görmüşler. Yanındaki göktaşları buzu hiç eritmiyor. Kır onları.'], ['kill', 'buzkurdu', 7, 'Mektuba ulaş, Kurtları geç', 'Buz çözülüyor. Buz Kurtları mektubun başında bekliyor, sanki biri onlara emanet etmiş.']], son: 'Mektupta tek satır var: “Benden sonra uyanana: geç kalma.” Bu sana yazılmış.' },
  { id: 'kardes', lv: 27, k: 'temir', ad: 'Börteçin’in kardeşi', L: [['kill', 'buzkurdu', 8, 'Ayaz yolunu aç', 'Kardeşim yıllar önce Ak Ayaz’a maden aramaya gitti. Çekicinin sesi hâlâ geliyormuş. Yolu aç.'], ['kill', 'ayi', 4, 'Ak Ayıları madenden kov', 'Ses bir madenden geliyor! Ağzında Ak Ayılar uyuyor. Usulca… ya da sen bilirsin.']], son: 'Buldum onu! Dönmeyi unutmuş, demire dalmış. Bizde bu huy aileden.' },
  { id: 'uyku', lv: 28, k: 'umay', ad: 'Ayının ninnisi', L: [['kill', 'ayi', 6, 'Ak Ayıları yatıştır', 'Ak Ayılar bu kış uyuyamadı. Göktaşının uğultusu kulaklarında. Yorulan ayı uyur, onları yor.'], ['stone', 0, 2, 'Uğuldayan taşları kır', 'Bazıları uyudu. Uğultu kesilmezse yine uyanırlar. İki taş daha kaldı.']], son: 'Dinle, horultu geliyor. Dünyanın en güzel sesi. Bahara kadar uyurlar.' },
  { id: 'kazan', lv: 31, k: 'korkut', ad: 'Küskün gölgeler', L: [['kill', 'kormos', 8, 'Körmösleri dağıt', 'Körmösler, adı anılmayan ölülerin gölgesidir. Dağıttıkça adları bana geliyor, ben de türküye katıyorum.'], ['stone', 0, 2, 'Gölgeleri tutan taşı kır', 'Sekiz ad geldi. Kalanları iki göktaşı tutuyor. Onları kırınca hepsi özgür kalacak.']], son: 'Türkü bitti. Bu gece ocak başında hepsinin adını söyleyeceğiz.' },
  { id: 'son', lv: 32, k: 'ilan', ad: 'Eşikteki yazı', L: [['kill', 'kormos', 9, 'Eşikteki yazıya ulaş', 'Eşiğin taşında bir yazı var, körmösler okutmuyor. Yolu aç, ben buradan okurum.'], ['kill', 'buzkurdu', 8, 'Yazının öteki yarısını bul', 'Yazının yarısı eksik! Kırık parçayı Buz Kurtları inine taşımış.']], son: 'Şöyle diyor: “Mühür taşıyanındır, isteyenin değil.” Bunu Erlik’e karşı hatırla.' }
];

const Destan = {
  t: 0, sus: 0, ep: null, kon: 0,
  bol(q) { let b = 0; for (let i = 0; i < BOLUM.length; i++) if (BOLUM[i].q <= q) b = i; return b; },
  get y() { const a = G.S.ar; return a && YAN.find(q => q.id === a.k); },
  yuz(k) {
    if (k === 'sen') return { ad: G.S.name, img: Icon.hero(G.pl.p.l, G.pl.p.w) }; const n = NPC[k]; if (n) return { ad: n.ad, rol: n.rol, img: Icon.hero(n.o) }; const E = ELITE[k]; if (E) return { ad: E.ad, rol: 'Ulu koruyucu', img: Icon.mob(E.of) }; if (k === 'kapl') return { ad: 'Dünyayı Taşıyan', img: '' }; const M = MOB[k] || BOSS[k]; return { ad: M?.ad || '', img: M ? Icon.mob(k) : '' };
  },

  /* ---------- konuşma ---------- */
  /** L: sözler; son: bitince; btn: son düğme; rw: ödül satırı */
  konus(L, son, btn = 'Devam', rw = '') {
    L = L.map(l => [...l]); let i = 0; this.kon = 1; $$('#toasts .fis').forEach(e => e.remove()); const bit = () => { this.kon = 0; Kam.ky = 0; son?.(); }, g = () => {
      const l = L[i++], [k, t, sec] = l, y = this.yuz(k), sn = i >= L.length; Kam.ky = k === 'sen' ? 1 : 0; let B;
      if (sec) B = sec.map(([a, c], n) => [a, () => { L.splice(i, 0, [k, c]); g(); }, n ? 'sec' : '']); else B = [[sn ? btn : 'Devam', () => sn ? bit() : g()]]; if (!sn && !sec && L.length > 2) B.push(['Geç', () => { if (rw) { i = L.length - 1; g(); } else bit(); }, 'sec']);
      UI.dlg(y.img, y.ad, y.rol, t, B, sn ? rw : '');
    }; g();
  },
  /** görev teslimi: konuş, ödülü al, hemen ardından yeni işi dinle */
  teslim(q, k, rw) { const d = DST[G.S.q]; this.konus(d?.son || [[k, q.say]], () => { this.sus = 1; G.turnIn(); this.sus = 0; this.devam(k); }, 'Al', rw); },
  devam(k) {
    const S = G.S, i = S.q, d = DST[i]; if (!d) return; const n = G.qlv() - 1, zor = !S.qs && S.lvl < n; let L = d.al ? [...d.al] : []; if (zor) L.push([k, 'Ama bu yol şimdilik sana ağır. Önce ' + sev(n) + '. seviyeye gel. Bu arada yurtta senden yardım bekleyenler var.']);
    const son = () => { this.kapi(i); const b = BOLUM.find(b => b.q === i); if (b) this.bolumSahne(b, () => this.yeni()); else this.yeni(); }; L.length ? this.konus(L, son, zor ? 'Hazırlanırım' : 'Yola çık') : son();
  },
  yeni() { const q = G.Q; if (!q || q.sz) return; UI.questNew(q); },
  /** hikâye bir bölgeye gidiyorsa kapısı uyanır */
  kapi(i) { const q = QUESTS[i], b = q && (q.bi || (q.m ? MOB[q.m].bi : q.b ? BOSS[q.b].bi : 0)); if (!b || Kapi.acik(b)) return; G.S.kp = (G.S.kp | 0) | 1 << b; UI.toast(KAPL[b].ad + ' kapısı senin için uyandı', 'good'); G.save(1); },

  /** yolda duyulan kısa söz: oyunu durdurmaz */
  /* İlk vuruş: düşten bir gölge peşinden gelir. Üç vuruşta dağılır, sonra Korkut Ata seslenir. */
  golgeAdim(dt) {
    const Q = this.golge, p = G.pl; if (Cine.on || G.dialog || UI.cur || !p.alive) return; Q.t += dt; const m = Q.m;
    if (!m) { if (Q.t < 1.1) return; let s = null; for (let i = 0; i < 24 && !s; i++) { const a = G.cam.yaw + (i & 1 ? -1 : 1) * i * .16, d = 5.2 + i % 3 * .7; for (const k of [a, a + PI]) { const x = p.pos.x + Math.sin(k) * d, z = p.pos.z + Math.cos(k) * d; if (COL.free(x, z, 1) && Math.abs(walkH(x, z) - p.pos.y) < 1.4) { s = [x, z]; break; } } } if (!s) { this.golge = null; this.cagir(1); return; }
      const g = Q.m = G.spawn({ k: 'kurt', lv: 1, sc: .92, x: s[0], z: s[1], ad: 'Düş Gölgesi', hostile: 1 }); const hu = g.hurt; g.hurt = function (d, o) { return hu.call(this, Math.min(d, this.max * .36), o); }; g.atk *= .25; g.foe = p; g.b.u.uTint.value.setRGB(.30, .22, .62); g.b.u.uGlow.value = 1.5; Fx.ring(g.pos, 2.2, '#a07cff', .8); Fx.burst(V3(g.pos.x, g.pos.y + .8, g.pos.z), 30, '#a07cff', { v: 4, y: 1 }); Snd.fx('roar', .3); UI.toast('Düşünden bir gölge çıktı, vur!', 'warn'); $('#atk')?.classList.add('isp'); return; }
    if (m.alive && Q.t < 26) return; this.golge = null; $('#atk')?.classList.remove('isp'); if (m.alive) { m.alive = false; m.dt = 0; m.b.play('die', 1.5); } this.cagir(m.dmgBy ? .9 : 0);
  },
  cagir(s) { setTimeout(() => this.fis('korkut', G.S.stat.kill ? 'Gölgeyi dağıttın, elin iyi. Köklerin dibindeyim, yanıma gel.' : 'Uyandın demek. Köklerin dibindeyim, yanıma gel.'), s * 1000); },
  fis(k, t, n = 0) { if ((this.kon || G.dialog || Sahne.on || Kapi.on) && n < 40) { setTimeout(() => this.fis(k, t, n + 1), 700); return; } const y = this.yuz(k), d = document.createElement('div'); d.className = 'to fis'; d.innerHTML = (y.img ? `<img alt="" src="${y.img}">` : '') + `<span><b>${esc(y.ad)}</b>${esc(t)}</span>`; const T = $('#toasts'); T.querySelectorAll('.fis').forEach(e => e.remove()); T.append(d); while (T.children.length > 3) T.firstChild.remove(); setTimeout(() => d.remove(), 3200 + t.length * 45); Snd.fx('ui'); },

  /* ---------- sahneler ---------- */
  sure: t => 1.5 + t.length * .042,
  /** kamera noktasını yerin en az m üstünde tut */
  ust(v, m) { v.y = Math.max(v.y, groundH(v.x, v.z) + m); return v; },
  /** yaratığın başının yerden yüksekliği (uçanlar h'den yukarıda durur) */
  boy(b) { const k = b.B?.head; if (!k) return b.h; k.updateWorldMatrix(true, false); _v2.setFromMatrixPosition(k.matrixWorld); return clamp(_v2.y - b.root.position.y, b.h * .5, b.h * 2.6); },
  bolumSahne(b, son) {
    const n = BOLUM.indexOf(b), B = BIO[b.bi], e = BIO[5], por = Rn.h > Rn.w; let K; const ad = n + 1 + '. Bölüm', P = (r, y, k = 0) => V3(B.x * r - B.z * k, y, B.z * r + B.x * k);
    if (n === 1 || n === 6) { const p = V3(6, 0, 96); p.y = groundH(6, 96); K = n === 1 ? [{ t: 3.6, p: [V3(30, p.y + 9, 40), V3(24, p.y + 13, 46)], b: [V3(30 + e.x * 100, p.y + 52, 40 + e.z * 100), V3(24 + e.x * 100, p.y + 60, 46 + e.z * 100)], f: 52 }, { t: this.sure(b.an) + .6, kes: 1, p: [P(110, 34, -30), P(140, 24, -14)], b: [P(210, 4), P(230, 4)], f: 50 }] : [{ t: 3.6, p: [P(300, 46, -20), P(360, 38, -8)], b: [P(440, 24), P(520, 14)], f: 52 }, { t: this.sure(b.an) + .6, gec: 1.2, p: [P(380, 36), P(410, 32)], b: [P(560, 0), P(620, -10)], f: 48 }]; }
    else K = [{ t: 3.6, p: [P(104, 44, -26), P(132, 34, -10)], b: [P(220, 6), P(236, 6)], f: 52 }, { t: this.sure(b.an) + .6, kes: 1, p: [P(146, 24, 16), P(172, 17, 8)], b: [P(244, 4, -10), P(258, 3, -4)], f: 48 }];
    K.forEach((k, i) => k.p.forEach(v => { if (Math.hypot(v.x, v.z) < W.R + 10) this.ust(v, i ? 8.5 : 12); })); K[0].ad = ad; K[0].alt = b.ad; K[0].sn = 'blm'; K[0].an = () => Snd.fx('bolum'); K[1].ad = ''; K[1].soz = b.an; Sahne.oyna(K, son, { gec: 0 });
  },
  /** ulu koruyucuyla ilk karşılaşma */
  karsi(m, d) {
    const P = G.pl.pos, B = m.pos.clone(), u = this.boy(m.b), h = Math.max(m.h, u), a = Math.atan2(P.x - B.x, P.z - B.z), y1 = u / h * .82, por = Rn.h > Rn.w, k = por ? 1.3 : 1, at = (q, r, y) => V3(B.x + Math.sin(a + q) * r, B.y + y, B.z + Math.cos(a + q) * r), g = d.gir[0], M = MUHUR.find(x => x[1] === m.el); m.ry = a; m.b.play('cast', 1.6);
    Sahne.oyna([{ t: 2.1, p: [at(.6, h * 2.3 * k, h * .35), at(.42, h * 1.9 * k, h * .5)], b: [V3(B.x, B.y + h * y1, B.z), V3(B.x, B.y + h * y1, B.z)], f: 46, ad: m.name, alt: M ? M[0] + '’nü taşıyan ulu koruyucu' : '', sn: 'bsk', an: () => { Snd.fx('roar'); Fx.shake = .6; } }, { t: this.sure(g[1]), gec: .8, p: [at(-.42, h * 2 * k, h * .7), at(-.24, h * 1.8 * k, h * .75)], b: [V3(B.x, B.y + h * y1, B.z), V3(B.x, B.y + h * y1, B.z)], f: 44, ad: '', kim: m.name, soz: g[1] }], () => { this.tut = null; }, { gec: .5 }) && (this.tut = m);
  },
  /** koruyucu kendine gelir, mührü verir */
  kurtul(el, d) {
    const E = ELITE[el], M = MUHUR.find(x => x[1] === el), pl = G.pl, P = pl.pos, ep = this.ep || P; let a = Math.atan2(ep.x - P.x, ep.z - P.z), R = 5.6 + E.sc; let x = P.x + Math.sin(a) * R, z = P.z + Math.cos(a) * R; for (const q of [0, .5, -.5, 1, -1, 1.7, -1.7]) { const X = P.x + Math.sin(a + q) * R, Z = P.z + Math.cos(a + q) * R; if (COL.free(X, Z, 1.6) && Math.abs(walkH(X, Z) - walkH(P.x, P.z)) < 2) { a += q; x = X; z = Z; break; } }
    const b = new Beast(E.of, E.sc), y = walkH(x, z), h = b.h, B = V3(x, y, z), c = new THREE.Color(M[3]); b.u.uDis.value = 1; b.u.uTint.value.setRGB(1.08, 1.12, 1.2); b.root.position.copy(B); b.root.rotation.y = a + PI; G.scene.add(b.root); if (pl.ride) pl.setRide(0); pl.ry = a; pl.eng = false; pl.target = null; G.combat = 0;
    const g = new THREE.Group(), bm = Fx.bmat(M[3], 1.6), ic1 = new THREE.Mesh(octa(), bm), hl = new THREE.Mesh(torus(.07, 40), Fx.bmat('#fff0c0', 1.2)); ic1.scale.set(.2, .3, .2); hl.scale.setScalar(.46); g.add(ic1, hl); g.visible = false; G.scene.add(g); let t = 0, ver = 0, bit = 0; const p0 = V3(x - Math.sin(a) * E.sc * .8, y + h * .75, z - Math.cos(a) * E.sc * .8);
    const o = { adim: dt => { t += dt; b.u.uDis.value = bit ? Math.min(1, b.u.uDis.value + dt * .8) : Math.max(0, 1 - t * .9); b.update(dt, {}); g.rotation.y += dt * 1.8; hl.rotation.x += dt; if (ver) { ver += dt; const u = clamp(ver / 1.7, 0, 1), e = u * u * (3 - 2 * u); g.position.lerpVectors(p0, _v2.set(P.x, P.y + 1.45, P.z), e); g.position.y += Math.sin(e * PI) * 1.1; g.scale.setScalar(1 - .75 * sstep(.86, 1, u)); if (rnd() < dt * 40) Fx.p(g.position.x, g.position.y, g.position.z, (rnd() - .5) * .8, .3, (rnd() - .5) * .8, .8, .13, c, { d: 1 }); if (u >= 1 && g.visible) { g.visible = false; Fx.ring(P, 5, M[3], 1); Fx.pillar(P, 1.3, 16, M[3], 1.6); Fx.burst(_v2.set(P.x, P.y + 1.4, P.z), 40, M[3]); Snd.fx('win'); } } if (bit && b.u.uDis.value >= 1) { b.dispose(); g.removeFromParent(); return false; } return true; } }; this.sah = o;
    const por = Rn.h > Rn.w, m = por ? 1.35 : 1, s = Math.sin(a), k = Math.cos(a), at = (i, yan, Y) => V3(P.x + s * i + k * yan, P.y + Y, P.z + k * i - s * yan), yz = q => V3(B.x, B.y + Math.max(h, this.boy(b) * 1.15) * q, B.z), S = d.bit, K = [];
    K.push({ t: this.sure(S[0][1]) + .8, p: [at(-2.4 * m, 1.7, 2.3), at(-1.9 * m, 1.3, 2.1)], b: [yz(.55), yz(.6)], f: 46, kim: this.yuz(S[0][0]).ad, soz: S[0][1], ad: '' });
    for (let i = 1; i < S.length; i++) { const ben = S[i][0] === 'sen', sn = i === S.length - 1; K.push(ben ? { t: this.sure(S[i][1]), kes: 1, p: [at(3.2 * m, 1.1, 1.7), at(2.8 * m, .9, 1.65)], b: [at(0, 0, 1.45), at(0, 0, 1.45)], f: 40, kim: G.S.name, soz: S[i][1] } : { t: this.sure(S[i][1]) + (sn ? .5 : 0), kes: 1, p: [at(R - (E.sc + 2.6) * m, -1.5, h * .75), at(R - (E.sc + 2.3) * m, -1.1, h * .8)], b: [yz(.62), yz(.66)], f: 44, kim: E.ad, soz: S[i][1], an: sn ? () => { g.visible = true; g.position.copy(p0); Snd.fx('kapi'); } : null }); }
    K.push({ t: 3.1, kes: 1, p: [at(4.4 * m, 2, 1.5), at(3.7 * m, 1.6, 1.9)], b: [at(0, 0, 1.35), at(0, 0, 1.5)], f: 46, ad: M[0], alt: ['Dört mühürden ilki', 'İkinci mühür', 'Üçüncü mühür', 'Dört mühür tamam'][MUHUR.indexOf(M)], sn: 'blm', sart: 1, an: () => { ver = ver || .01; g.visible = true; } });
    if (!Sahne.oyna(K, () => { bit = 1; if (!ver) { ver = 2; } const q = G.Q; if (q && G.S.qs) this.fis('sen', NPC[q.npc].ad + ' bunu duymalı. Kökova’ya dönüyorum.'); }, { gec: .7 })) { bit = 1; g.visible = false; }
  },
  /** yuvadan bakış: çatlak ve dört ışık */
  yuva() {
    const e = BIO[5], n = World.nest, V = [[1, 6], [2, 8], [3, 10], [4, 12]].map(([bi]) => { const s = G.eliteSpot(bi); return V3(s.x, groundH(s.x, s.z), s.z); }); const isik = () => V.forEach((v, i) => { Fx.pillar(v, 6, 170, MUHUR[i][3], 7); });
    const s1 = 'Çatlak buradan daha da büyük. İçinden hâlâ taş düşüyor.', s2 = 'Dört yanda dört ışık var. Göğü iplik gibi tutuyorlar… Biri sönmek üzere.'; const p = G.pl.pos, c = V3(n.x, n.y, n.z);
    World.acik_ = 2.6; Sahne.oyna([{ t: this.sure(s1) + .8, p: [V3(c.x - e.x * 34 + e.z * 12, c.y + 30, c.z - e.z * 34 - e.x * 12), V3(c.x - e.x * 25 + e.z * 7, c.y + 24, c.z - e.z * 25 - e.x * 7)], b: [V3(c.x + e.x * 100, c.y + 30, c.z + e.z * 100), V3(c.x + e.x * 100, c.y + 50, c.z + e.z * 100)], f: 56, kim: G.S.name, soz: s1, ad: '', an: isik }, { t: this.sure(s2) + 1.6, kes: 1, dz: 1, p: [V3(c.x + 74, c.y + 8, c.z + 26), V3(c.x + 58, c.y + 2, c.z - 50)], b: [V3(205, 6, 74), V3(142, 6, -200)], f: 60, kim: G.S.name, soz: s2, an: isik }], () => { World.acik_ = 0; if (G.S.qs) this.fis('sen', 'Korkut Ata bu ışıkları bilir. Ona sormalıyım.'); }, { gec: .8 });
  },
  kaplumbaga() {
    const h = World.thead.position, p = G.pl.pos, s = '“Yüz bin yıldır yürüyorum. İlk kez biri aşağı baktı.”', s2 = 'Dünya… onun sırtında. Ve yürüyor.';
    Sahne.oyna([{ t: this.sure(s2) + 1.4, p: [V3(p.x + 14, p.y + 8, p.z + 26), V3(p.x + 26, p.y + 2, p.z + 40)], b: [V3(h.x, h.y + 10, h.z), V3(h.x, h.y + 6, h.z - 10)], f: 58, kim: G.S.name, soz: s2, ad: '' }, { t: this.sure(s) + 1.2, kes: 1, p: [V3(h.x + 86, h.y + 20, h.z + 120), V3(h.x + 60, h.y + 16, h.z + 104)], b: [V3(h.x, h.y + 6, h.z + 20), V3(h.x, h.y + 8, h.z + 26)], f: 50, kim: 'Dünyayı Taşıyan', soz: s, ad: '' }], null, { gec: .8 });
  },

  /* ---------- işleyiş ---------- */
  /** görev ilerledi: yol sözleri ve olay sahneleri */
  oldu(q, t, v, qp0, qs0) {
    const S = G.S, d = DST[S.q]; if (!q || q.sz || !d) return; if (d.yol && S.qp > qp0 && d.yol[S.qp]) { const [k, s] = d.yol[S.qp]; setTimeout(() => this.fis(k, s), 700); } if (!S.qs || qs0) return;
    if (t === 'elite' && d.bit) setTimeout(() => this.kurtul(v, d), 1500); else if (t === 'fly') setTimeout(() => this.yuva(), 400); else if (t === 'edge') setTimeout(() => this.kaplumbaga(), 500); else if (t === 'boss' && v === 'erlik') setTimeout(() => this.fis('erlik', 'Onuncu göğü gördüm ben… Kendi düşümde değil. Onun düşünde…'), 2200);
  },
  /** ana yol seviye istiyorsa sıradaki yan hikâyeyi başlat */
  yanBak() {
    const S = G.S; if (S.ar || S.bq || S.q >= QUESTS.length || S.qs || S.lvl >= G.qlv() - 1 || this.kon || UI.busy() || Cine.on || !G.pl.alive || G.now < 5) return; const B = S.arb ||= [], y = YAN.find(q => q.lv <= S.lvl && q.lv > S.lvl - 9 && !B.includes(q.id)); if (!y) return;
    S.ar = { k: y.id, a: 0, mp: S.qp | 0 }; S.qp = 0; S.qs = 0; UI.dirty = 1; UI.banner(y.ad, 'Yan hikâye · ' + NPC[y.k].ad); setTimeout(() => this.fis(y.k, y.L[0][4]), 1300); G.save(1);
  },
  yanQ(S) { const y = this.y; if (!y) { S.ar = null; return null; } const a = clamp(S.ar.a | 0, 0, y.L.length - 1), k = y.id + a; if (this.yk !== k) { const [t, m, n, s] = y.L[a]; this.yk = k; this.yq = { t, m: m || undefined, n, s, ad: y.ad, npc: y.k, nd: y.L[a][4], say: '', sz: 1, yn: 1, no: 1 }; } return this.yq; },
  yanBitti() {
    const S = G.S, y = this.y, a = S.ar.a | 0, sn = a >= y.L.length - 1, l = S.lvl, P = G.pl.pos.clone(); S.qp = 0; S.qs = 0; G.addXp(Math.round(dkXp(l, sn ? 9 : 4))); G.gold((60 + l * 22) * (sn ? 2.4 : 1)); Snd.fx('quest');
    if (sn) { S.qp = S.ar.mp | 0; S.ar = null; (S.arb ||= []).push(y.id); S.dust += 2; G.drop([0, 30, 48, 20, 2], l, P); Fx.pillar(P, 1.6, 14, '#ffe08a', 1.4); UI.banner(y.ad, 'Yan hikâye tamam · +2 düş tozu'); setTimeout(() => this.fis(y.k, y.son), 900); const q0 = S.q; if (q0 < QUESTS.length && S.lvl >= G.qlv() - 1) setTimeout(() => { if (S.q === q0 && !S.ar && !S.qs) this.fis(QUESTS[q0 - 1]?.npc || 'korkut', 'Güçlendin, yol açık. Sıradaki iş: ' + QUESTS[q0].s + '.'); }, 7600); }
    else { S.ar.a = a + 1; setTimeout(() => this.fis(y.k, y.L[a + 1][4]), 700); } UI.dirty = 1; G.save(1);
  },
  adim(dt) {
    if (this.sah && this.sah.adim(dt) === false) this.sah = null; if ((this.t -= dt) > 0) return; this.t = .3; const q = G.Q, S = G.S, P = G.pl.pos; this.yanBak();
    if (q?.t === 'elite' && !S.qs && !q.sz) { const m = G.mobs.find(m => m.el === q.e && m.alive); if (m) { this.ep = m.pos.clone(); const d = DST[S.q], k = 'k' + q.e; if (d?.gir && !Sahne.gor.has(k) && m.b.ready && !G.pl.fly && !UI.busy() && P.distanceTo(m.pos) < 17) { Sahne.gor.add(k); this.karsi(m, d); } } }
    /* uzağa giderken neden gidildiği bir kez söylenir */ if (q && (G.auto || G.way) && !q.sz && !S.qs && this.nk !== S.q && !UI.busy() && DST[S.q]) { const g = G.goal(); if (g && dist2(P.x, P.z, g.x, g.z) > 70) { this.nk = S.q; this.fis('sen', DST[S.q].nd); } }
  }
};

{
  /* G.Q: yan hikâye sürerken onu gösterir */
  const g0 = Object.getOwnPropertyDescriptor(G, 'Q').get; Object.defineProperty(G, 'Q', { configurable: true, get() { const S = this.S; if (S?.ar) { const y = Destan.yanQ(S); if (y) return y; } return g0.call(this); } });
  const lv = G.qlv; G.qlv = function () { if (this.S.ar && Destan.y) { return this.qsv(QUESTS[this.S.q]); } return lv.call(this); };
  Object.defineProperty(G, 'qbek', { configurable: true, get() { const S = this.S; if (S.ar) return 0; const n = this.qlv() - 1; return this.Q && !S.qs && S.lvl < n ? n : 0; } });
  const pr = G.prog; G.prog = function (t, v) { const S = this.S, q = this.Q, a = S.qp, b = S.qs; pr.call(this, t, v); if (q && !q.sz) Destan.oldu(q, t, v, a, b); };
  const bt = Buyruk.bitti; Buyruk.bitti = function (q) { return q.yn ? Destan.yanBitti() : bt.call(this, q); };
  const qn = UI.questNew; UI.questNew = function (q) { if (Destan.sus) return; if (G.S.q === 0 && !G.S.ar) { this.banner('Uyanış', 'Destanın birinci bölümü'); if (G.S.stat.kill) setTimeout(() => Destan.fis('korkut', 'Uyandın demek. Köklerin dibindeyim, yanıma gel.'), 3600); else Destan.golge = { t: 0 }; Destan.yuz('korkut'); return; } const d = DST[G.S.q]; qn.call(this, d && !q.sz ? { ad: q.ad, s: q.s } : q); };
  /* karşılaşma sahnesinde koruyucu yerinde durur */ const mu = Mob.prototype.update; Mob.prototype.update = function (dt) { if (Destan.tut === this && Sahne.on && this.alive) { this.b.u.uDis.value = Math.max(0, this.b.u.uDis.value - dt * 1.6); this.b.update(dt, {}); this.b.root.rotation.y = this.ry; return true; } return mu.call(this, dt); };
  const st = G.step; G.step = function (dt) { const r = st.call(this, dt); if (this.pl) { Destan.adim(dt); if (Destan.golge) Destan.golgeAdim(dt); } return r; };
}

/* ---------- Destan sayfası ---------- */
PAN.destan = {
  ad: 'Destan',
  body() {
    const S = G.S, i = Math.min(S.q, QUESTS.length), b = i >= QUESTS.length ? BOLUM.length : this.bol = Destan.bol(i), q = QUESTS[i], y = Destan.y, n = q ? G.qlv() - 1 : 0, zor = q && !S.qs && !S.ar && S.lvl < n || (S.ar && q && S.lvl < n), B = BOLUM[Math.min(b, BOLUM.length - 1)];
    const say = (k, s) => { const u = Destan.yuz(k); return `<div class="dsz"><img alt="" src="${u.img}"><p><b>${esc(u.ad)}</b>${esc(s)}</p></div>`; }, il = (Q, p) => Q.n ? `<div class="dil"><i style="transform:scaleX(${clamp(p / Q.n, 0, 1)})"></i><b>${Math.min(p, Q.n)}/${Q.n}</b></div>` : '';
    let h = `<div class="dkp" style="background-image:url(assets/rs_y_${b === 6 ? 6 : B.bi}.webp)"><small>${b < BOLUM.length ? b + 1 + '. bölüm' : 'İlk kitap tamamlandı'}</small><h3>${b < BOLUM.length ? B.ad : 'Göğün Buyrukları'}</h3><p>${b < BOLUM.length ? B.an : 'Dört mühür kavuştu, Erlik yenildi. Gök sana artık bitmeyen buyruklar yazıyor.'}</p></div>`;
    h += `<div class="dmh">${MUHUR.map(m => { const v = i >= m[2] || (i === m[2] - 1 && S.qs); return `<div class="${v ? 'var' : ''}" style="--c:${m[3]}"><i></i><b>${m[0]}</b><small>${v ? 'Sende' : ELITE[m[1]].ad}</small></div>`; }).join('')}</div>`;
    if (y) { const Q = G.Q; h += `<h3>Şimdi: ${y.ad}</h3><div class="det">${say(y.k, y.L[S.ar.a | 0][4])}<p class="dhd">${Q.s}</p>${il(Q, S.qp)}<div class="row"><button class="btn" data-a="dyola">Yola çık</button></div></div>`; }
    if (q) h += `<h3>${y ? 'Sırada: ' : 'Şimdi: '}${q.ad}</h3><div class="det"><p>${DST[i].nd}</p><p class="dhd">${S.qs && !y ? NPC[q.npc].ad + ' ile konuş' : q.s}</p>${!y && !S.qs ? il(q, S.qp) : ''}${zor ? `<p class="note">${sev(n)}. seviyede başlar. Sen ${S.sv}. seviyedesin.</p>` : ''}${y || zor ? '' : '<div class="row"><button class="btn" data-a="dyola">Yola çık</button></div>'}</div>`;
    else { const Q = G.Q; if (Q && !y) h += `<h3>Şimdi: ${Q.ad}</h3><div class="det"><p>${Q.say}</p><p class="dhd">${Q.s}</p>${il(Q, S.qp)}<div class="row"><button class="btn" data-a="dyola">Yola çık</button></div></div>`; }
    h += '<h3>Bölümler</h3><div class="dbl">' + BOLUM.map((x, k) => { const s = x.q, e = BOLUM[k + 1]?.q ?? QUESTS.length, gor = i >= s; const L = DST.slice(s, Math.min(e, i)).map(d => d.oz); return `<details ${k === b ? 'open' : ''} class="${gor ? '' : 'kil'}"><summary><b>${k + 1}. ${gor ? x.ad : 'Henüz yazılmadı'}</b><small>${!gor ? '' : i >= e ? 'Tamam' : i - s + ' / ' + (e - s)}</small></summary><p>${gor ? L.length ? L.join(' ') : 'Bu bölüm yeni başladı.' : 'Önceki bölümü bitirince açılır.'}</p></details>`; }).join('') + '</div>';
    const D = S.arb || []; h += `<h3>Yan hikâyeler <small class="note">${D.length} / ${YAN.length}</small></h3>` + (D.length ? '<div class="dyn">' + YAN.filter(q => D.includes(q.id)).map(q => say(q.k, q.son)).join('') + '</div>' : '<p class="note">Ana yol senden seviye istediğinde yurttan biri yardımını ister.</p>'); return h;
  }
};
Object.assign(ACT, { dyola() { UI.close(); if (!G.auto) UI.auto(1); } });
BOL[0].i.push('destan'); GERI.destan = 'ev'; GL.tomar = '<path d="M5 3h12.500a2.500 2.500 0 0 1 2.500 2.500V8h-4v10.500a2.500 2.500 0 0 1-2.500 2.500H5.500A2.500 2.500 0 0 1 3 18.500V17h3V5.500A2.500 2.500 0 0 0 5 3z"/><path d="M9 8h4.500M9 11.500h4.500M9 15h3" class="hl"/>';
