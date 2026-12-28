'use strict';
/* ==================== YENİLİKLER ==================== */
/* Güncellemeden sonra kayıtlı oyuncuya bir kez açılır; Ayarlar'dan yeniden bakılabilir. */
const SURUM = '3.14.3';
const yenilik3132 = ({"tr":["Savaş ve ödüller","Zindan yardımcıları, arena çıkışı, boss ganimetleri ve kuşanılmış eşyaların yükseltilmesi düzeltildi.","Kayıt ve akıcılık","Kayıt çakışmalarına karşı ek kontroller getirildi. Kalabalıkta çarpışma ve animasyon yükü azaltıldı."],"en":["Combat and rewards","Dungeon summons, arena exits, boss loot and upgrading equipped items have been corrected.","Saves and performance","Extra checks for conflicting saves and fewer collision and animation calculations in crowds."],"de":["Kampf und Belohnungen","Beschworene Gegner, Arena-Ausstieg, Bossbeute und Aufwertung der Ausrüstung wurden korrigiert.","Spielstand und Leistung","Zusätzliche Prüfungen für Spielstände. Weniger Kollisions- und Animationsberechnungen bei großen Gruppen."],"es":["Combate y recompensas","Corregimos las invocaciones, la salida de la arena, el botín de los jefes y la mejora del equipo.","Guardado y rendimiento","Más controles para evitar conflictos al guardar. Menos cálculos de colisiones y animaciones en grupos grandes."],"ru":["Бой и награды","Исправлены призванные враги, выход с арены, добыча боссов и улучшение экипировки.","Сохранение и производительность","Добавлена проверка конфликтов при сохранении. Снижена нагрузка от анимаций и расчёта столкновений."]})[DIL] || ["Combat and rewards","Dungeon summons, arena exits, boss loot and upgrading equipped items have been corrected.","Saves and performance","Extra checks for conflicting saves and fewer collision and animation calculations in crowds."];
const kayitNotu = ({"tr":["Kayıt koruması","Yeni sürüm açılırken kahramanların bir kopyası cihazda saklanır. Kayıt yapılamazsa oyun içi güncelleme durur."],"en":["Save protection","A local copy of your heroes is kept when a new version opens. In-game updates stop if saving fails."],"de":["Spielstand sichern","Beim Versionswechsel wird eine lokale Kopie der Helden angelegt. Bei Speicherfehlern wird die Aktualisierung gestoppt."],"es":["Protección de partidas","Al cambiar la versión se guarda una copia local de tus héroes. Si no se puede guardar, la actualización se detiene."],"ru":["Защита сохранений","При смене версии создаётся локальная копия героев. Если сохранить игру не удалось, обновление остановится."]})[DIL] || ['Save protection', 'A copy of your heroes is stored locally.'];
const not313 = ({"tr":["Düşük profilde akıcı savaş","Telefonda Düşük ve Akıllı birlikte seçilince oyun 30 FPS hedefler. Son kare sürelerini Ayarlar ekranında görebilirsin.","Zindan hazırlığı","Büyük dokular açılırken küçültülür. Zindan modelleri sırayla hazırlanır.","Kayıt ve bağlantı","Geçerli bir yedek varsa bozuk yerel kayıt onarılır. Ağ geri geldiğinde oyun yeniden bağlanmayı dener.","Zindan ödülleri","Eşya ve malzemeler zafer anında verilir. Aynı zindana yeniden girince kapılar kapanır."],"en":["Low graphics mode","Low graphics and Smart mode target 30 FPS on phones. Check recent frame times in Settings.","Dungeon loading","Large textures are resized on decode. Dungeon models load in sequence.","Saves and connection","A valid backup can recover a damaged local save. The game reconnects when the network returns.","Dungeon rewards","Loot and materials arrive at victory. Doors reset when you re-enter a dungeon."],"de":["Niedrige Grafikstufe","Niedrige Grafik und Automatik streben auf dem Handy 30 FPS an. Die Bildzeiten stehen in den Einstellungen.","Verlies laden","Große Texturen werden beim Laden verkleinert. Modelle werden nacheinander geladen.","Spielstand und Verbindung","Eine gültige Sicherung hilft bei defekten lokalen Spielständen. Die Verbindung wird erneut versucht.","Verliesbelohnungen","Beute und Materialien erhältst du beim Sieg. Die Tore schließen sich beim erneuten Betreten."],"es":["Gráficos bajos","En móviles, el modo inteligente con gráficos bajos intenta mantener 30 FPS. Consulta los tiempos en Ajustes.","Carga de mazmorras","Las texturas se reducen al abrirse. Los modelos se cargan en orden.","Partidas y conexión","Una copia válida permite recuperar datos locales dañados. El juego vuelve a conectarse cuando hay red.","Recompensas","Recibes el botín al ganar. Las puertas vuelven a cerrarse al entrar de nuevo."],"ru":["Низкая графика","На телефоне с низкой графикой в умном режиме цель — 30 FPS. Время кадров видно в настройках.","Загрузка подземелья","Крупные текстуры уменьшаются при загрузке. Модели загружаются по очереди.","Сохранения и связь","Исправная копия помогает восстановить повреждённое сохранение. При появлении сети игра пробует подключиться снова.","Награды","Добыча выдаётся при победе. При повторном входе врата закрыты."]})[DIL];
const not3133 = ({"tr":["Akıcı savaş","Yaratık hareketleri hızlandırıldı. Uzak oyuncuların savaş bildirimleri düzeltildi. Saat bossunda elle savaş bonusu için en az %3 katkı gerekir.","Yedekler ve ölçüm","Ayarlar’dan cihaz yedeği oluşturabilir ve kare hızını ölçebilirsin. Hesap yedeği bağlı test sunucusu gerektirir."],"en":["Combat","Improved motion and network event scheduling. Hourly bosses require 3% contribution for the manual play bonus.","Backups and performance","Local backup and frame measurements are available in Settings. Account backup requires a configured test server."],"es":["Combate","Movimientos y eventos de red optimizados. El jefe horario requiere un 3% para el bono manual.","Copias y rendimiento","Copias locales y mediciones en Ajustes. La nube requiere un servidor de prueba."],"de":["Kampf","Bewegung und Ereignisse optimiert. Der manuelle Bonus beim Stundenboss erfordert 3% Schaden.","Sicherung und Leistung","Lokale Sicherung und Messung in Einstellungen. Online-Sicherung erfordert einen Testserver."],"ru":["Бой","Ускорены движения и передача событий. Для ручного бонуса на часовом боссе нужно 3% урона.","Копии и скорость","Локальная копия и замеры в настройках. Для облака нужен тестовый сервер."]})[DIL] || ["Combat","Improved motion and network event scheduling. Hourly bosses require 3% contribution for the manual play bonus.","Backups and performance","Local backup and frame measurements are available in Settings. Account backup requires a configured test server."];
const not3140 = ({"tr":["Seferler ve Üç Sancak","Macera menüsünden yeni akınlara, Dostlar menüsünden lonca alıştırmasına gir.","Kayıtlar ve kanallar","Geri alma koruması ve performans geçmişi eklendi. Hesap, kanal ve pazar için test sunucusu gerekir."],"en":["Expeditions","New raids and Three Banners practice.","Backups","Recovery and frame history. Online features require a test server."],"de":["Expeditionen","Neue Raubzüge und Übungsmodus.","Sicherung","Wiederherstellung und Messverlauf. Onlinefunktionen erfordern einen Testserver."],"es":["Expediciones","Nuevas incursiones y entrenamiento.","Copias","Recuperación e historial de rendimiento. Las funciones en línea requieren un servidor de prueba."],"ru":["Экспедиции","Новые рейды и тренировка.","Сохранение","Восстановление и замеры. Нужен сервер для сетевой игры."]})[DIL] || ["Expeditions","New raids and Three Banners practice.","Backups","Recovery and frame history. Online features require a test server."];
const not3141 = ({"tr":["Kalabalık savaşlar","Yaratık çarpışmalarında gereksiz uzaklık hesapları azaltıldı.","Takılma ayrıntıları","Ayarlar → Performans ölçümü altında 100 ms’yi aşan en uzun beş karenin ayrıntılarını inceleyebilirsin."],"en":["Crowd combat","Fewer distance calculations for creature collisions.","Slow frames","Performance in Settings now shows the five longest frames over 100 ms."],"es":["Combates","Menos cálculos de distancia entre criaturas.","Rendimiento","Consulta los cinco fotogramas más lentos de más de 100 ms."],"de":["Kämpfe","Weniger Abstandsberechnungen zwischen Kreaturen.","Leistung","Details zu den fünf längsten Frames über 100 ms."],"ru":["Сражения","Сокращено число расчётов расстояний.","Производительность","Детали пяти самых долгих кадров свыше 100 мс."]})[DIL] || ["Crowd combat","Fewer distance calculations for creature collisions.","Slow frames","Performance in Settings now shows the five longest frames over 100 ms."];
const not3142 = ({"tr":["Kalabalık savaşlar","Sürüde temas edebilecek yaratıkları daha az karşılaştırmayla buluyoruz.","Animasyon ve efektler","Dört ayaklı yaratıkların hareketlerinde ve alan saldırılarındaki tekrar hesaplar azaltıldı."],"en":["Crowd combat","Fewer collision checks for large groups of creatures.","Animation and effects","Four-legged creatures and area attacks reuse calculations."],"es":["Combates multitudinarios","Menos pruebas de colisión en grupos grandes.","Animación y efectos","Los cuadrúpedos y los ataques de área reutilizan cálculos."],"de":["Große Kämpfe","Weniger Kollisionsprüfungen in großen Gruppen.","Animation und Effekte","Vierbeiner und Flächenangriffe verwenden Rechenergebnisse mehrfach."],"ru":["Массовые сражения","Сокращено число проверок столкновений в больших группах.","Анимация и эффекты","Устранены повторные вычисления при движении четвероногих и атаках по площади."]})[DIL] || ["Crowd combat","Fewer collision checks for large groups of creatures.","Animation and effects","Four-legged creatures and area attacks reuse calculations."];
const not3143 = ({"tr":["Oyun içi güncelleme","Yeni sürümleri karakter seçiminden önce görüp tek dokunuşla indirebilirsin.","Güvenli geçiş","Sonra seçeneğiyle oynamaya devam edebilir, kesilen indirmeyi yeniden deneyebilirsin."],"en":["In-game updates","See and install new releases before choosing a character.","Flexible updates","Play now or retry interrupted downloads later."],"de":["Updates im Spiel","Installiere neue Versionen vor der Charakterauswahl.","Später fortfahren","Spiele weiter oder versuche den Download später erneut."],"es":["Actualización en el juego","Instala nuevas versiones antes de elegir personaje.","Continuar más tarde","Sigue jugando o vuelve a intentar la descarga."],"ru":["Обновление в игре","Устанавливайте обновления перед выбором героя.","Обновить позже","Можно продолжить игру и повторить загрузку позже."]})[DIL] || ["In-game updates","See and install new releases before choosing a character.","Flexible updates","Play now or retry interrupted downloads later."];
const YENI = [
  [DIL === 'tr' ? '3.14.3 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.14.3', [
    ['bolt', not3143[0], not3143[1], 'gucac', 'ayar'],
    ['gear', not3143[2], not3143[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.14.2 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.14.2', [
    ['bolt', not3142[0], not3142[1], 'gucac', 'ayar'],
    ['gear', not3142[2], not3142[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.14.1 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.14.1', [
    ['bolt', not3141[0], not3141[1], 'gucac', 'ayar'],
    ['gear', not3141[2], not3141[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.14.0 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.14.0', [
    ['bolt', not3140[0], not3140[1], 'gucac', 'ayar'],
    ['gear', not3140[2], not3140[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.13.3 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.13.3', [
    ['bolt', not3133[0], not3133[1], 'gucac', 'ayar'],
    ['gear', not3133[2], not3133[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.13.2 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.13.2', [
    ['bolt', yenilik3132[0], yenilik3132[1], 'gucac', 'zindan'],
    ['gear', yenilik3132[2], yenilik3132[3], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.13.1 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.13.1', [
    ['bag', kayitNotu[0], kayitNotu[1], 'gucac', 'ayar']
  ]],
  [DIL === 'tr' ? '3.13 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.13', [
    ['gear', not313[0], not313[1], 'gucac', 'ayar'],
    ['map', not313[2], not313[3], 'gucac', 'zindan'],
    ['bag', not313[4], not313[5], 'gucac', 'ayar'],
    ['bag', not313[6], not313[7], 'gucac', 'zindan']
  ]],
  [DIL === 'tr' ? '3.12 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.12', [
    ['gear', _t('hn3120', 'Kalabalık savaşlar'), _t('tx3120', 'Yaratıklar birbirini iterken yalnızca yakındaki rakipleri kontrol eder.'), 'gucac', 'ayar'],
    ['bolt', _t('hn3121', 'Meteor yağmuru'), _t('tx3121', 'Meteorlar ve yerdeki uyarılar çizim verilerini yeniden kullanır.'), 'gucac', 'ayar'],
    ['gear', _t('hn3122', 'Daha okunaklı savaş ekranı'), _t('tx3122', 'Kalabalıkta en yakındaki adlar görünür. Hedef, seçkinler ve hasar sayıları önceliğini korur.'), 'gucac', 'ayar'],
  ]],
  [DIL === 'tr' ? '3.11 ile gelenler' : _t('zwzw1ip', 'Yenilikler') + ' 3.11', [
    ['gear', _t('hn3110', 'Daha akıcı savaş'), _t('tx3110', 'Kalabalıkta yaratıklar daha az çizim yükü oluşturur. Oto avdan dönünce görüntü kalitesi toparlanır.'), 'gucac', 'ayar'],
    ['map', _t('hn3111', 'Kapı geçişleri düzeldi'), _t('tx3111', 'Serin modda geçitten çıkınca ekran yeniden açılır.'), 'gucac', 'harita'],
    ['bolt', _t('hn3112', 'Beceri bedelleri tutarlı'), _t('tx3112', 'Beceri kartı, düğme ve harcanan ruh aynı değeri kullanır.'), 'gucac', 'kisi:bec'],
    ['bag', _t('hn3113', 'Zindan ödülleri düzeldi'), _t('tx3113', 'Ejder Hazinesi ve Billur Ocağı dalga ödüllerini zaferde verir.'), 'gucac', 'zindan'],
  ]],
  ['3.10 ile gelenler', [
    ['bolt', _t('4d4apxb', 'Koşarken zırhlar bozulmuyor'), _t('0tvx5xn', 'Çizmeler ve pantolonlar artık bacağa bağlı; koşarken, binekte ve otururken geriye doğru uzamaz. Otuz bir zırh ve kostüm tek tek düzeltildi.'), 'gucac', 'canta'],
    ['kilic', _t('d89fo8a', 'Hançer ve kılıç sesi yenilendi'), _t('hht9mrm', 'Çınlayan tek nota gitti. Hançer kısa ve tok, kılıç daha ağır vurur.'), 'gucac', 'ayar'],
    ['gear', _t('4f33cpw', 'Müzik birden yükselmiyor'), _t('2hywwaw', 'Savaş ezgisi yalnız boss ile dövüşürken, yavaşça girer. Zafer ezgisi bir kez çalar. Bütün ezgiler aynı yükseklikte.'), 'gucac', 'ayar'],
    ['map', _t('ekrjzqv', 'Önerilen av yeri seviyenle ilerliyor'), _t('b458ovw', 'Oto av, harita, buyruklar ve ilanlar artık aynı yeri gösterir. Haritadan bir alan seçersen oto orada avlanır.'), 'gucac', 'harita']
  ]],
  ['3.9 ile gelenler', [
    ['bolt', _t('ind2l01', 'Becerilerin ışığı yenilendi'), _t('4pp4deh', 'Dört sınıfın becerileri yeni efektlerle çıkar: yarılan toprak, altın zincirler, ok yağmuru, gök şimşeği. Vuruş gücün değişmedi.'), 'gucac', 'kisi:bec'],
    ['kilic', _t('rumzfal', 'Yeni savaş sesleri'), _t('yn5p1ub', 'Kılıç, ok, asa ve beceriler yeni seslerle vurur. Aynı vuruş art arda aynı ses çıkarmaz.'), 'gucac', 'ayar'],
    ['gear', _t('5i3hpnn', 'Beğenmezsen eskisine dön'), _t('tslfscm', 'Ayarlar, Rahatlık bölümünde Beceri ışıkları ve Savaş sesleri için Yeni ile Eski arasında seçim yaparsın.'), 'gucac', 'ayar'],
    ['goz', _t('pkagxzt', 'Telefon için sadeleşti'), _t('poabhq5', 'Yalnız baktığın yer çizilir; arkanda kalan bekler, dönünce hazırdır. Görüntü aynı kalır. iPhone görüntüyü kaybederse oyun kendini yeniler, kaldığın yerden sürer.'), 'gucac', 'ayar']
  ]],
  ['3.8 ile gelenler', [
    ['bolt', _t('1j9pctm', 'Kasmalar azaldı'), _t('w9fb37l', 'Yeni bir yere varınca, sürüye girince ve kalabalıkta oyun artık takılıp beklemez. Yüz, saç ve modeller arka planda parça parça hazırlanır.'), 'gucac', 'bugun'],
    ['bag', _t('hxfgp0b', 'Sayfalar hemen açılır'), _t('78zwbwt', 'Çanta, takvim ve öteki sayfalar ilk dokunuşta da beklemeden gelir.'), 'gucac', 'canta'],
    ['gear', _t('mqstfdd', 'Telefon daha az yorulur'), _t('loc1ijy', 'Oyundaki herkesin saçı uzaktan aynı görünür ama yarı yükle çizilir. Fotoğraf modunda ve aynada bütün ayrıntısı durur.'), 'gucac', 'ayar']
  ]],
  ['3.7 ile gelenler', [
    ['bolt', _t('m5drfeh', 'Basışın boşa gitmez'), _t('p1il169', 'Beceriye dolmadan hemen önce basarsan dolunca kendiliğinden çıkar. Hedef uzaktaysa kahramanın yanına koşup vurur.'), 'gucac', 'kisi:bec'],
    ['man', _t('7lpmwea', 'Can azalınca haber verir'), _t('po7ivkj', 'Canın üçte birin altına inince ekranın kenarı kızıl atar, kalp sesi duyulur, iksir tuşu parlar.'), 'gucac', 'canta'],
    ['kilic', _t('4lt9kxc', 'Savaş sesleri canlandı'), _t('f6ojdx5', 'Hiçbir vuruş ötekinin aynısı gibi duyulmaz. Boss kükreyince müzik geri çekilir.'), 'gucac', 'ayar'],
    ['gear', _t('6zkrmqi', 'Sarsıntı ayarı ve kayıt yedeği'), _t('5phaaus', 'Ayarlar’dan ekran sarsıntısını azaltabilir ya da kapatabilirsin. Kaydın ikinci bir kopyada da tutulur; telefonda yer biterse oyun söyler.'), 'gucac', 'ayar']
  ]],
  ['3.6.2 ile gelenler', [
    ['gelis', _t('n9sqrer', '35. seviyeden sonrası hızlandı'), _t('9zaa8x0', '35 ile 160 arasındaki seviyeler yaklaşık iki kat çabuk geçer. Kazandığın deneyim ve çubuğunun doluluğu olduğu gibi kaldı.'), 'gucac', 'canta'],
    ['paw', _t('kct2rcv', 'Oto av yerini kendi seçer'), _t('f5a67sf', 'Seviyen yükselince sana uygun sürüye geçer, eskisi gibi zayıf sürünün başında kalmaz. Zorlanıp düşersen bir süre daha kolay ava döner.'), 'gucac', 'harita']
  ]],
  ['3.6.1 ile gelenler', [
    ['paw', _t('qihpbj9', 'Yaban domuzu baştan yapıldı'), _t('yb1h4o2', 'Başı, burnu, dişleri ve sırtı gerçek yaban domuzu gibi. Bütün vücudu kıllı, gözleri canlı; yürürken burnu bükülmez.'), 'gucac', 'yildiz']
  ]],
  ['3.6 ile gelenler', [
    ['wolf', _t('au3z21c', 'Hayvanların bacakları düzeldi'), _t('l4b0u5g', 'Bütün binek, yaratık ve yoldaşların bacakları, patileri ve başları baştan düzeltildi. Ön ayaklar içe dönmez, ayaklar toprağa gömülmez.'), 'gucac', 'binek'],
    ['paw', _t('3pbxczs', 'Yılan yılana benziyor'), _t('rs8ghsx', 'Yılan artık çöreklenip başını kaldırır, geyiğin başı doğruldu, ayının ayakları yere basar.'), 'gucac', 'yildiz'],
    ['horse', _t('msun5xf', 'Börü ve Karayel'), _t('wcnk8iw', 'Börü kurda dönüşünce ön ayakları düz basar. Karayel ile Tulpar dururken kanadını gövdesine toplar, arka ayakları açıkta kalır.'), 'gucac', 'binek'],
    ['gear', _t('lsqlgls', 'Düzenli hayvan sayfaları'), _t('j2k6pi3', 'On İki Hayvan sayfasında hiçbir hayvan kesilmez, adlar ayakların üstüne binmez. Küçük resimler de yenilendi.'), 'gucac', 'yildiz']
  ]],
  ['3.5 ile gelenler', [
    ['dunya', _t('yfkaiuy', 'Oyun beş dilde'), _t('69v0r0t', 'Türkçe, İngilizce, Almanca, Rusça ve İspanyolca. Oyun telefonunun diliyle açılır. Başlıktaki düğmeden ya da Ayarlar’dan değiştirebilirsin.'), 'gucac', 'ayar'],
    ['chat', _t('bskdiwa', 'Herkes kendi dilinde görür'), _t('zzcpclu', 'Eşya adları, haberler ve hazır sözler karşıdaki oyuncunun dilinde görünür. Arkadaşın başka ülkede olsa da birlikte oynarsınız.'), 'gucac', 'bugun'],
    ['man', _t('ntrkn0p', 'Gezginler de senin dilinde'), _t('2q5st0f', 'Gezginlere kendi dilinde yaz, aynı dilde cevap verirler. Düşünü Umay’a da kendi dilinde anlatabilirsin.'), 'gucac', 'yoldas'],
    ['yuzg', _t('39pd4vs', 'Kostümün başı da görünür'), _t('c88b38x', 'Kostüm giyince miğferi, tacı ya da başlığı da görünür. Kendi yüzünü istersen Dolap’ta kostümün altındaki düğmeye dokun.'), 'gucac', 'dolap'],
    ['tomar', _t('q6ecmxk', 'Görev hemen açılır'), _t('fspx73j', 'Oto ile görevlinin yanına varınca konuşma beklemeden açılır.'), 'gucac', 'bugun'],
    ['gear', _t('klbyxht', 'Yüksek görüntü hafifledi'), _t('teup37j', 'Yüksek görüntü telefonda çok daha az bellek kullanır. Yine de ağır gelirse oyun bir basamak hafifletir. Görüntüyü başlıktaki çark düğmesinden de değiştirebilirsin.'), 'gucac', 'ayar']
  ]],
  /*dil-*/
  ['3.4 ile gelenler', [
    ['yuzg', 'Yüzler ve saçlar baştan', 'Yüz, göz, kaş, kirpik, dudak, ten ve saç baştan yapıldı. Saçlar artık tel tel, kahraman aynada yüzüne bakar. Yeni yüzleri denemek ücretsiz.', 'gucac', 'ayna:hazir', 'ayna'],
    ['kilic', 'Sınıfların tanıtım filmi', 'Yeni kahraman açarken her sınıf dört becerisini sahnede gösterir: kim yakından vurur, kim uzaktan, kim iyileştirir, izleyip seçersin.', 'gucac', 'kisi:bec', 'kisi'],
    ['iz', 'Dövüşürken de ışınlan', 'Yaratıkla savaşırken hemen gidersin. Boss dövüşünden çıkmak üç saniye sürer.', 'gucac', 'kapi'],
    ['wolf', 'Altı yaratık yenilendi', 'Taş Çakal’ın fazladan görünen bacağı gitti. Evren’in ikinci kuyruğu gitti. Karakoncolos, Kütükayak, Alabaş ve Tepegöz de daha ayrıntılı.', 'gucac', 'harita'],
    ['gear', 'Düzelenler', 'Sürüde adlar üst üste binmez, dövüşte kendi unvanın gizlenir, yavrun kayaların içine girmez, havada süzülürken ayaklar düşer gibi sallanmaz, zırh yakaları düzgün biter.', 'gucac', 'ayar']
  ]],
  ['3.3 ile gelenler', [
    ['akin', 'Grup kur, güçlü bossa gir', 'En çok beş kişilik grup kurup beş yeni grup bossuna girersin: Tepegöz, Ayaz Kraliçesi, Kor Hükümdarı, Şahmeran, Erlik Han. Yalnızsan üç gezgin yanına katılır.', 'gucac', 'akin'],
    ['yildizt', 'Hasar sıralaması', 'Bossa kim ne kadar vurdu, dövüşürken görürsün. En çok vuranın eşya düşme oranı 1,5 katına, ikincininki 1,25, üçüncününki 1,1 katına çıkar. Arada %3’ten az fark varsa ikiniz de üst sırayı alırsınız.', 'gucac', 'akin'],
    ['boss', 'Bossun üstündeki soru işareti', 'Seviyesini, en ağır vuruşunu ve neyi yüzde kaç olasılıkla düşürdüğünü gösterir.', 'gucac', 'ada'],
    ['kilic', 'Bosslar daha sert vurur', 'Yerdeki işaretlerden kaçmazsan canın hızla erir. İksirini öfkelendiği ana sakla.', 'gucac', 'akin'],
    ['chat', 'Gezginlerle konuş', 'Dünyadaki gezginler azaldı ama artık yazdığına cevap verir. Yol sor, dertleş, yanına çağır. Oyunun yapay yolcularıdır, adlarında “gezgin” yazar.', 'gucac', 'bugun'],
    ['horse', 'Düzelenler', 'Boya artık zırhın yalnız kumaşına işler, metali kendi renginde kalır. Yılkıya git düğmesi, yurdundaki balık seçimi, süren zindana sonradan katılanın içeride kalması, avın ortasında gelen davetin boşa gitmesi ve bossların günün son hakkında düşük oran vermesi düzeldi.', 'tkac', 'yoldas:agil', 'yoldas']
  ]],
  ['3.2.1 ile gelenler', [
    ['zindan', 'Zindan, kule ve yurt düzeldi', 'Harita büyüyünce zindana, Gök Kulesi’ne ve yurduna girenler birkaç saniyede şehre dönüyordu. Artık içeride kalırsın.', 'gucac', 'zindan']
  ]],
  ['3.2 ile gelenler', [
    ['map', 'Dünya büyüdü', 'Diyarlar birbirinden uzaklaştı. Ateşten buza doğrudan yol yok, oraya Kökova üzerinden gidilir.', 'gucac', 'harita'],
    ['claw', 'Kolaydan zora yürü', 'Her diyarda yaratıklar gruplara ayrıldı. Girişte zayıflar, içerilerde güçlüler bekler, aralarını taş bekçili geçitler bağlar.', 'gucac', 'harita'],
    ['boss', 'Her diyarın kendi bossları', 'Beş diyarda on beş boss. En içteki meydanda diyarın hükümdarı oturur: Ateş Kralı, Buz Kraliçesi ve ötekiler. Para, taş ve eşya düşürürler.', 'tkac', 'ada:dyr', 'ada'],
    ['yildizt', 'Öte Âlem', 'Efsanevi bosslar artık kendi boyutunda yaşar. Kökova’daki yarıktan geç, göğün ortasındaki adalarda onlarla savaş.', 'tkac', 'ada:saat', 'ada'],
    ['zindan', 'Üç özel zindan', 'Ejder Hazinesi yalnız altın, Billur Ocağı yalnız taş, Efsane Mahzeni yalnız efsanevi eşya verir.', 'gucac', 'zindan'],
    ['shield', 'Sınıfına özel kuşam', 'Silah, başlık ve zırh yalnız kendi sınıfınındır. Çizmeleri ve takıları bütün sınıflar giyer. Kimin giyebileceği eşyanın üstünde yazar.', 'gucac', 'canta'],
    ['dukkan', 'Derli toplu dükkân', 'Beş sekme, resimli ve gruplu raflar. Sende olanlar ayrı durur, fiyatlar ucuzdan pahalıya dizilir.', 'gucac', 'dukkan']
  ]],
  ['3.1 ile gelenler', [
    ['horse', 'Binekler yere yakın', 'Binekler yerde koşar, üstündeyken zıplama tuşuyla yerden bir buçuk metre süzülür. Yüksekte uçup yaratıkların üstünden geçmek yok.', 'gucac', 'yoldas'],
    ['etkin', 'Gök Yeli', 'Ulu Kayın’ın dibinde bir yel döner. İçine gir, seni ağacın tepesindeki yuvaya çıkarır, istersen geri indirir.', 'gucac', 'harita'],
    ['kilic', 'Her şey emek ister', 'Seviye, altın, eşya, düş tozu ve Gök Akçe daha yavaş birikir. Güçlü parçalar gerçekten az düşer.', 'gucac', 'canta'],
    ['egg', 'Günde iki yumurta', 'Yumurtayı yalnız bosslar ve göktaşları düşürür, günde en çok iki tane. Sıradan görevler vermez. Yağmur da seyrekleşti.', 'tkac', 'yoldas:pet', 'yoldas'],
    ['claw', 'Yaratıklar doğal dolaşır', 'Kimse yokken durur, bakınır, ağır ağır yürürler. Adlarının yanında seviyeleri yazar.', 'gucac', 'harita'],
    ['boss', 'Bosslar sıraya girdi', 'Zindan bossları zayıftan güçlüye gider. Kızıl Ada’da kiminin canı yüksek, kiminin vuruşu ağır; hangisi olduğu sayfada yazar.', 'gucac', 'ada'],
    ['goz', 'Joystick yerinde durur', 'Yürüme topuzu artık kaymaz. Ekranın geri kalanı kamerayı çevirir.', 'gucac', 'ayar'],
    ['man', 'Derli toplu menü', 'Bir sayfanın kardeşleri altta yan yana durur, geri dönmeden birinden ötekine geçersin. Her bölüm kendi başlığı altında.', 'gucac', 'ev'],
    ['yuksel', 'Yükseliş', 'Beş basamaklı sınıf atlama. Görevlerini bitirdikçe kahramanının adı değişir, gücü kalıcı artar.', 'gucac', 'yuksel'],
    ['iz', 'Yoldaş Seferi', 'Yanında gezmeyen yoldaşlarını sefere çıkar. Altın, gök arpası, kut tüyü ve yıldız tozuyla dönerler.', 'tkac', 'yoldas:sefer', 'yoldas'],
    ['yurek', 'Boss Yüreği', 'Yendiğin her boss öz bırakır. Özlerle büyüyen tılsımın altı biçimi, altmış basamağı var.', 'gucac', 'yurek'],
    ['yildizt', 'On İki Hayvan', 'Yıldız tozuyla on iki hayvanı uyandır. Her biri başka bir gücünü kalıcı artırır.', 'gucac', 'yildiz'],
    ['muhur', 'Yedi Mühür', 'Haftanın her günü bir mühür. Yedisini de kırınca yalnız senin girdiğin meydanda mühürlü boss uyanır.', 'gucac', 'muhur'],
    ['posta', 'Posta', 'Mektuplar ve armağanlar tek yerde. “Tümünü al” seferleri, günlük sandıkları ve seviye armağanlarını da toplar.', 'gucac', 'posta'],
    ['kanat', 'Kanadını gizle', 'Kanat sayfasındaki anahtarla kanadını görünmez yaparsın, gücü sende kalır.', 'tkac', 'dolap:kanat', 'dolap']
  ]],
  ['3.0 ile gelenler', [
    ['goz', 'Baştan sona denendi', 'Bütün sayfalar, dört sınıf, bosslar, görevler, zindanlar ve birlikte oynama tek tek denendi, bulunan hatalar düzeltildi.', 'gucac', 'bugun'],
    ['map', 'Kasaba daha akıcı', 'Kalabalık kasabada telefon neredeyse yarı yarıya daha az çizim yapar, daha az yorulur.', 'gucac', 'harita'],
    ['kilic', 'Silahlar sırtta düzgün', 'Kılıç sırtına çapraz oturur, yay pelerinin dışında kalır. Kalkan becerisi ışıktan ince damarlarla parlar.', 'gucac', 'canta'],
    ['yuzg', 'Ten ve saç daha doğal', 'Ten renkleri yumuşadı, saç diplerindeki açıklıklar ve zırh aralarındaki ten boşlukları kapandı.', 'gucac', 'ayna'],
    ['egg', 'Düş yazmadan da çatlar', 'Yumurtayı çatlatırken düş yazmazsan oyun senin yerine bir düş seçer.', 'tkac', 'yoldas:pet', 'yoldas'],
    ['claw', 'Oto av yerinde kalır', 'Oto avda kahraman haritanın öbür ucuna uçup durmaz, yakındaki uygun sürüyü seçer.', 'gucac', 'harita']
  ]],
  ['2.9 ile gelenler', [
    ['yuzg', 'Karakter ekranı baştan', 'Göl kıyısında, kanatlarıyla süzülen kahramanın. Göz, kaş, kirpik, burun, ağız, makyaj, saç ve yüz boyası; hepsi yüzlerce seçenekle.', 'gucac', 'ayna'],
    ['man', 'Yüzünü istediğin an değiştir', 'Ayna sayfasında yüzünü ve saçını oyunun içinde de değiştirirsin, ücretsiz. Yüzünü öteki oyuncular da görür.', 'gucac', 'ayna'],
    ['map', 'Kasaba ve bütün diyarlar yenilendi', 'Kökova baştan kuruldu: otağ, pazar, demirci, kuleler, çeşme, halk. Bozkır, orman, vadi, buz ve ateş diyarı da yeni ağaç, kaya ve yapılarla doldu.', 'gucac', 'harita'],
    ['kilic', 'Her sınıfa ikinci silah', 'Alp mızrak, Yaycı arbalet, Kam davul, Böru çift balta taşır. 40. seviyede açılır, savaşırken tek dokunuşla değişir.', 'gucac', 'canta'],
    ['bag', 'Zırhlar ve silahlar baştan', 'Dört sınıfın altı basamak zırhı ve silahı, kadın ve erkek için ayrı ayrı yeniden yapıldı. Eşya resimleri de yenilendi.', 'gucac', 'canta'],
    ['kanat', 'Kanat biçimleri', 'Kanadını yıldızla büyüt: 20. yıldızda ikinci, 40. yıldızda ulu biçimi açılır. Dört yeni kanat da geldi.', 'gucac', 'dolap'],
    ['boss', 'Yeni bosslar', 'Farklı seviyelerde yeni bosslar ve baştan yapılan canavarlar. Hepsinin kendi yürüyüşü ve vuruşu var.', 'gucac', 'ada'],
    ['paw', 'Yoldaşlar büyür', 'Yoldaşların yetişkin hâli var, Ak Ejder ve Gece Parsı baştan yapıldı. Düş yumurtasından dokuz yeni hayvan çıkar.', 'tkac', 'yoldas:pet', 'yoldas'],
    ['horse', 'Bineklere yeni görünüş', 'Kendi yarattığın binekler dışında on binek baştan yapıldı. Kırda ceylan, tilki, keçi ve deve sürüleri dolaşır.', 'gucac', 'dolap'],
    ['aura', 'Yeni efektler', 'Auralar, ata ruhu, Simurg, göktaşları, kapılar ve Nevruz örsü yenilendi.', 'gucac', 'dolap']
  ]],
  ['2.8.1 ile gelenler', [
    ['horse', 'Hayvanların yürüyüşü düzeldi', 'Binekler ve bütün hayvanlar ön bacaklarını artık dümdüz ve sağlam basıyor, ayakları yere tam oturuyor. Mamut da ağır ağır, fil gibi yürüyor.', 'gucac', 'dolap']
  ]],
  ['2.8 ile gelenler', [
    ['aura', 'Kanatlı yardımcılar', 'On küçük peri ve melek omzunda uçar. Biri iksirini içirir, biri kalkan açar, biri seninle vurur. Son dördü VIP’e özel.', 'gucac', 'yardim'],
    ['foto', 'Fotoğraf modu', 'Kahramanına iyice yaklaş, pozunu, saati ve güzel bir manzarayı seç, resmini çek ve paylaş.', 'gucac', 'foto'],
    ['kanat', 'Altı kanat baştan', 'Kelebek, buz kristali, ışık kılıçları, ejder, anka ve karanlık lord. Rüzgârla oynar, uçarken çırpar.', 'gucac', 'dolap'],
    ['dolap', 'Üç görkemli kostüm', 'Ejderha Lordu, Buz Hükümdarı ve Yıldız Büyücüsü. Etekleri savrulur, ışıkları kumaşın içinden gelir.', 'gucac', 'dolap'],
    ['map', 'Geçitli dağlar', 'Ateş ve buz diyarını aşılmaz dağlar çevirir, içeri geçitlerden girilir. Harita da büyüdü.', 'gucac', 'harita'],
    ['claw', 'Bölgesinin canavarları', 'Ateşte kıvılcım, kömür ve alev; buzda buzcuk ve buz kaya. Kimi yakından vurur, kimi uzaktan atar.', 'tkac', 'kitap:yaratik', 'kitap'],
    ['rib', 'Av alanları', 'Her sürünün sınırları belli, düz bir yeri var. Haritadan seç, doğrudan oraya git.', 'gucac', 'harita'],
    ['paw', 'Yumurtaları onar onar', 'Bir ya da on yumurtayı birden çatlat, çıkanları tek sayfada gör. En üst nadirlikler artık daha zor çıkar.', 'tkac', 'yoldas:pet', 'yoldas'],
    ['anvil2', 'Güçlü eşya daha değerli', 'Düşme, güçlendirme, birleştirme ve sentez biraz zorlaştı. Destansı ve üstü eşyalar daha seyrek çıkar.', 'gucac', 'canta'],
    ['gunes', 'Ekran kararmaz', 'Oto sürerken ekran artık açık kalır. Dokunmadığında oyun sakin çizilir, telefon yine serin kalır.', 'gucac', 'ayar']
  ]],
  ['2.7 ile gelenler', [
    ['bolt', 'Telefonun daha az ısınır', 'Dokunmadığında ekran daha seyrek çizilir, uzaklar sadeleşir. Akıcılığı Ayarlar’dan seçersin.', 'gucac', 'ayar'],
    ['tac', 'Güç Sıralaması', 'Yoldaşlar, kanatlar, binekler ve kostümler en güçlüden zayıfa. Dokun, gör, tak.', 'gucac', 'derece'],
    ['birles', 'Sentez', 'Aynı tipten iki eşyayı kat, eşyanın seviyesi bir üst kademeye geçsin. Adı, artısı ve taşları kalır.', 'gucac', 'birles'],
    ['bag', 'Eşyaya dokun, seçeneklerini gör', 'Giy, Birleştir, Sentezle, Ayrıştır tek kartta. Bulduğun iyi eşyayı artık sen giyersin.', 'gucac', 'canta'],
    ['boss', 'Bosslar can yakıyor', 'Büyük saldırıların arasında da vururlar, çabuk bitmezler. Son vuruş ağır çekimle gelir.', 'gucac', 'b_macera'],
    ['goz', 'Daha geniş görüş', 'Kamera uzaklaştı. Hasar, eşya ve güç yazıları küçüldü, kenara çekildi, süresi dolunca gider.', 'gucac', 'ayar'],
    ['guclen', 'Bütün beceriler yenilendi', 'Her sınıfın becerisi daha net ve parlak. Kurt hâlindeki vuruşlar güçlendi, çağırdığın kurtlar gerçekten vurur.', 'gucac', 'kisi:bec', 'kisi'],
    ['man', 'Karakter seçimi', 'Oyundan çıkınca karakter seçimine dönersin. Dört kahramanın yan yana durur.', 'gucac', 'ayar'],
    ['dolap', 'Kızıl kanat baştan', 'Erlik Kanadı altın işlemeli, rüzgârla oynayan bir kanat oldu. Uçarken bineğin ayak sallamaz.', 'gucac', 'dolap']
  ]],
  ['2.6 ile gelenler', [
    ['gunes', 'Ulu Kayın baştan', 'Dokuz kat dal, ışıklı çiçek dizileri ve göle dökülen ışık. Gece mutlaka bak. Kahraman artık köklere tırmanmaz, meydan açık.', 'gucac', 'harita'],
    ['man', 'Parmağını nereye itersen', 'Kahraman tam o yöne döner. Az itersen yürür, çok itersen koşar. Dövüşten de iterek çıkarsın.', 'gucac', 'ayar'],
    ['goz', 'Kamera yumuşak izler', 'Koşarken yavaşça ardına geçer, binekte dönüp durmaz. Hızını Ayarlar’dan seçersin.', 'gucac', 'ayar'],
    ['map', 'Çukurlar düzeldi', 'Lav yarıkları sığlaştı, yamaçlar yumuşadı. Kahraman batıp birden yukarı fırlamaz.', 'gucac', 'harita'],
    ['chat', 'Kocaman yazı yeri', 'Oyun ekranında hep duran “Mesaj yaz” çubuğuna dokun. Yazı kutusu büyüdü, klavye açılınca üstünde kalır.', 'sohd', ''],
    ['man', 'Arkadaşınla sohbetten yazış', 'Sohbette Arkadaş bölümü var. Arkadaşını seç, yaz, oradan yanına git. Dostlar sayfasına girmen gerekmez.', 'soha', ''],
    ['tomar', 'Kim yazdı, hemen gör', 'Arkadaşın yazınca çubukta adı çıkar. Dokununca yazışmanız açılır.', 'soha', ''],
    ['gift', 'Sohbet yarıda kesilmez', 'Sen yazışırken armağan sayfası ve boss sahneleri bekler, sohbeti kapatınca gelir.', 'sohd', '']
  ]],
  ['2.5 ile gelenler', [
    ['takvim', 'Her şeyin takvimi', 'Saat bossları, etkinlikler, akşam buluşmaları ve şenlikler saat saat yazar. Sıradakine kaç dakika kaldığı da akar.', 'tkac', 'takvim:bugun'],
    ['gunes', 'Yedi günün planı', 'Hafta sekmesinde her günün buluşması, günün bossu ve bereketli bölgesi önceden belli.', 'tkac', 'takvim:hafta'],
    ['gift', 'Şenlik takvimi', 'Aylara bak: Nardugan, Nevruz ve sezon ne zaman başlar, ne zaman biter.', 'tkac', 'takvim:ay'],
    ['dolap', 'Yepyeni menü', 'Kahraman, Macera, Güç, Takvim, Dostlar ve Armağan. Her konunun kendi resimli bölümü var.', 'gucac', 'b_macera'],
    ['guclen', 'Kartlar konuşuyor', 'Kartın altında o an ne olduğu yazar: bekleyen iş, kalan hak ya da başlayan boss.', 'gucac', 'b_guc'],
    ['chat', 'Haberi sen seç', 'Boss, buluşma ve etkinlik haberlerini Takvim’den tek tek açıp kapatırsın.', 'tkac', 'takvim:bugun']
  ]],
  ['2.4 ile gelenler', [
    ['guclen', 'Kırmızı sayı ne diyor?', 'Sayının neyi saydığı sayfanın başında tek tek yazar. Yazıya dokun, doğrudan o işin yerine git.', 'gucac', 'guclen'],
    ['chat', 'Sohbette Sistem bölümü', 'Kim ne düşürdü, ne üretti, hangi unvanı aldı: hepsi adıyla yazar. Değerlileri ekranın üstünden kayan yazıyla geçer.', 'sohsis', ''],
    ['unvan', 'Yeni kazandığın işaretli', 'Yeni unvanların, eşyaların ve kostümlerin üstünde “Yeni” yazar. Sayfa açılınca yeni unvanın seçili gelir.', 'gucac', 'unvan'],
    ['paw', 'Yumurta çatlayınca', 'Artık yoldaş sayfasında kalırsın. Yeni yoldaşın seçili durur, sıradaki yumurtayı da oradan çatlatırsın.', 'tkac', 'yoldas:pet', 'yoldas'],
    ['goz', 'Kahramanın hep görünür', 'Araya kaya, çadır, kök ya da iri bir yaratık girerse ortası açılır.', 'gucac', 'harita'],
    ['kilic', 'Dört sınıf dengede', 'Alp, Yaycı, Kam ve Börü bosslara birbirine yakın vurur. Seviyeler artık daha dengeli ilerler.', 'becac', ''],
    ['rib', 'Tuğ savaşı yeniden açık', 'Oba sayfasındaki Tuğ savaşı bölümü geri geldi.', 'tkac', 'oba:tug', 'oba']
  ]],
  ['2.3 ile gelenler', [
    ['paw', 'On beş yeni canavar', 'Kurt, ayı, yaban domuzu, ak sığın, yılanlar ve ötekiler baştan yapıldı. Koşuları ve vuruşları da yeni.', 'tkac', 'kitap:yaratik', 'kitap'],
    ['man', 'Şehrin yeni yüzleri', 'Korkut Ata, Umay, Demirci Börteçin, Yazıt Bekçisi, Kervancı Nar ve Ayaz Ata kendi yüzleriyle karşında.', 'gucac', 'destan'],
    ['yurt', 'Yeni Ulukayın şehri', 'Koçboynuzu işli otağlar, kurt başlı sancaklar, oymalı yazıt taşı ve çatılı demirci ocağı.', 'gucac', 'harita'],
    ['goz', 'Yurdunda gölet', 'Kendi yurdunda nilüferli bir gölet ve üstünden yürüdüğün taş köprü var.', 'gucac', 'yurt', 'yurt'],
    ['bag', 'Yeni eşya resimleri', 'Çizme ve tılsımların altı nadirliği de kendi resmiyle görünür.', 'gucac', 'canta']
  ]],
  ['2.2 ile gelenler', [
    ['kanat', 'Alev alan kanatlar', 'Her kanat kendi renginde yanar. Koşunca ve uçunca alevler arkana savrulur.', 'gucac', 'dolap:kanat', 'dolap'],
    ['iz', 'Kanat Çarkı', 'Sırtında dönen halkalar savaşırken dolar, dolunca kanadının gücünü salar: ateş, ayaz, şifa ya da hız.', 'gucac', 'dolap:kanat', 'dolap'],
    ['guclen', 'Daha akıcı oyun', 'Yeni bir yere girince, eşya düşünce ve sayfa açınca olan takılmalar azaldı. Oyun daha çabuk açılır.', 'gucac', 'ayar']
  ]],
  ['2.1 ile gelenler', [
    ['yurt', 'Kendi yurdun', 'Göğe asılı bir çayırda kendi otağın. Balık pişir, bahçeni ek, atlarını tımar et, dostlarını ağırla.', 'gucac', 'yurt', 'yurt'],
    ['guclen', 'Yeni savaş tuşları', 'Kabartma çerçeveler, sınıfının renginde büyük vuruş düğmesi, bekleyen beceride saniye sayacı.', 'becac', ''],
    ['mizrak', 'Alp’e mızrak', 'Alp 40. seviyede ikinci silahını açar. Uzun ve geniş vurur, dört yeni becerisi var. Savaşırken kılıçla değiştir.', 'becac', ''],
    ['goz', 'Gizli yerler', 'Haritada görünmeyen on beş yer. Yaklaşınca küçük haritanın kenarı parlar.', 'tkac', 'kitap:gizli', 'kitap'],
    ['horse', 'Bineklerin huyu', 'Her bineğin kendine özgü bir hareketi var. Binince zıpla düğmesine iki kez bas.', 'tkac', 'dolap:binek', 'dolap'],
    ['cicek', 'Nevruz şenliği', '15 Mart’ta başlar, on bir gün sürer. Ateşten atla, örs döv, çiçek as, Bahar Hanı kostümünü kazan.', 'gucac', 'bugun']
  ]],
  ['2.0 ile gelenler', [
    ['gunes', 'Akşam buluşmaları', 'Her gün 13.00 ve 21.00’de günü belli bir buluşma. Birine yetişmen yeter, tam ödül günde bir kezdir.', 'tkac', 'etkin:takvim', 'etkin'],
    ['tomar', 'Bilgi Taşı', 'On cümle: doğruysa sol halkaya, yanlışsa sağ halkaya geç. Gücün değil bildiklerin kazandırır.', 'tkac', 'etkin:takvim', 'etkin'],
    ['boss', 'Ulu Boss ve Oba Ocağı', 'Biri herkesin birlikte vurduğu dev boss, öteki birlikte korunan tek ateş. On dalga dayan.', 'tkac', 'etkin:takvim', 'etkin'],
    ['zindan', 'Zindanda yol arkadaşı', 'Tek inersen yanına bir gezgin gelir. Hangi sınıf olacağını sen seçersin.', 'gucac', 'zindan', 'zindan'],
    ['claw', 'Yoldaş güreşi', 'Kapış, Çelme, Diren. Gezginlerle ya da aynı dünyadaki oyuncularla bir dakikalık güreş.', 'tkac', 'yoldas:gures', 'gures'],
    ['unvan', 'Oba ligi', 'Obalar haftalık puanlarıyla yarışır. Pazartesi günü sırana göre ödül gelir.', 'tkac', 'oba:lig', 'oba']
  ]],
  ['1.9 ile gelenler', [
    ['tomar', 'Baştan yazılan hikâye', 'Görevler artık birbirine bağlı. Kim ne istiyor, neden gidiyorsun, sahneler ve on beş yan hikâye anlatıyor.', 'gucac', 'destan'],
    ['man', 'Arkadaş ekle', 'Kodunu ver ya da yakındaki oyuncuyu ekle. Çevrimiçi olunca görür, yazışır, yanına gidersin.', 'tkac', 'dost:ark', 'dost'],
    ['boss', 'Saat bossu', 'Her saat başı uyanır, herkes aynı cana vurur. Günün ilk üç yenişi değerli ödül getirir.', 'tkac', 'ada:saat', 'saat'],
    ['arena', 'Ata Sınavı', 'Yalnız senin girdiğin boss meydanı. Elli beş basamak, her biri bir öncekinden güçlü.', 'tkac', 'ada:tek', 'tek'],
    ['gunes', 'Yolculuk Takvimi', 'Her gün oyuna girince yeni bir özellik ya da armağan açılır, otuz gün sürer.', 'tkac', 'takvim:yol'],
    ['guclen', '1000 seviye', 'Sınır 1000 oldu ve her seviye gücünü artırır. Eski kahramanların gücü durur, seviyeleri yeni ölçüye çevrildi.', 'gucac', 'guclen'],
    ['map', 'Gök kapıları', 'Uzak yerlere artık kapıdan geçersin. Yanına vardığın kapı uyanır, sonra hep açık kalır.', 'gucac', 'kapi'],
    ['drum', 'Yeni müzik', 'Her bölgenin kendi ezgisi var. Savaşta davullar katılır, bossların ayrı parçası çalar.', 'gucac', 'ayar']
  ]],
  ['1.8 ile gelenler', [
    ['sandik', 'Avcı Sandığı', 'Sen yokken de dolar. İçinde deneyim, altın, eşya ve taş birikir, tek dokunuşla topla.', 'gucac', 'bugun'],
    ['anvil2', 'Örs çubuğu', 'Tutmayan vuruş çubuğu doldurur, dolunca kesin tutar. Basamak artık hiç düşmez.', 'git', 'temir'],
    ['zindan', 'Biriken haklar', 'Giremediğin günün zindan ve meydan hakkı yanmaz. 9 zindan, 15 dövüş birikir.', 'gucac', 'zindan'],
    ['yol', 'Haftalık işler', 'Sekiz işten altısı yeter. Günlük işlerde de artık üçü yetiyor, birini değiştirebilirsin.', 'isler', 'hafta', 'yol'],
    ['gelis', 'Sınıfına göre taş', 'Taşların tek dokunuşla sınıfına uygun dizilir.', 'gucac', 'gelis'],
    ['kar', 'Serin mod', 'Oto sürerken ekran kararır, telefon az ısınır. Hasar sayısını ve başkalarının kanadını da kapatabilirsin.', 'gucac', 'ayar']
  ]],
  ['1.7 ile gelenler', [
    ['man', 'Yeni menü', 'Beş bölüm hep elinin altında, her birinin rengi ayrı. Menüyü kapatmadan sayfa değiştir.', 'gucac', 'ev'],
    ['dolap', 'Dolap', 'Kostüm, kanat, silah ve binekler gerçek resmiyle. Dokun, üstünde gör.', 'gucac', 'dolap'],
    ['oba', 'Oban canlandı', 'Her obadaşın için bir çadır kurulur, ocağın ateşi haftanın hedefiyle büyür.', 'gucac', 'oba'],
    ['cup', 'Sıralama ve Dilek Ağacı', 'Kürsü, kendi yerin ve rekorların tek sayfada. Dileğini dala bağla.', 'gucac', 'sira'],
    ['gift', 'Duyurular ve sürpriz armağanlar', 'Yönetimden gelen duyurular Bugün sayfasında, armağanlar Hediyeler sayfasında.', 'gucac', 'bugun']
  ]],
  ['1.6 ile gelenler', [
    ['gift', 'Armağanlar', 'Hoş geldin bohçası, seviye sandıkları ve armağan kodu tek sayfada. Hepsini tek dokunuşla topla.', 'armaga', ''],
    ['etkin', 'Nardugan tombalası', 'Avlandıkça taş düşer, kartın dolar. Her akşam 21.00’de meydana armağan yağar.', 'armaga', 'nar'],
    ['man', 'Sınıfına özel eşyalar', 'Her sınıfın iki takımı ve iki ulu eşyası var. Dört parça bir becerini değiştirir.', 'gucac', 'kisi'],
    ['kanat', 'Kanatlar', 'İlk kanat armağan. Ötekiler boss ve etkinlikten düşer, telek çubuğu dolunca kesin gelir.', 'dolaba', 'kanat'],
    ['paw', 'Yoldaş yeteneği', 'Yoldaşının büyük yeteneğini artık sen kullanıyorsun. 20. seviyede ikinci yer açılır.', 'gucac', 'yoldas'],
    ['gunes', 'Bugün', 'Ne yapacağını tek sayfada gör. 90 puan yeter, kaçan gün bir şey yakmaz.', 'gucac', 'bugun'],
    ['anvil2', 'Dövmeyi aktar', 'Yeni eşya bulunca eskisinin dövmesi ona geçer. Parasız ve kesin.', 'gucac', 'canta'],
    ['dolap', 'Kadın kahramanlar', 'Dört sınıfın kadın kahramanı yeni zırhlarına kavuştu.', 'gucac', 'dolap'],
    ['gear', 'Rahatlık', 'Menü beş başlıkta toplandı. Ayarlar’a yazı boyu, sohbete hazır sözler geldi.', 'gucac', 'ayar']
  ]],
  ['1.5 ile gelenler', [
    ['man', 'Hasar ve can', 'Sayılar artık savaş gücünle birlikte büyüyor. Vuruşların on binlere, yüz binlere çıkar.', 'gucac', 'kisi'],
    ['guclen', 'Daha çok deneyim', 'Yaratıklar, görevler ve bosslar daha çok deneyim veriyor. 60. seviyeden sonra Kut basamakları açılır.', 'gucac', 'guclen'],
    ['rib', 'Göğün Buyrukları', 'Destan bitince görevler sürüyor. Her beşincisinde ulu canavar, yumurta ve Gök Akçe var.', 'gucac', 'guclen'],
    ['horse', 'Uçuş', 'Binekler havada koşuyor, dönüşte yatıyor, tepeleri kendi aşıyor.', 'gucac', 'yoldas'],
    ['dukkan', 'Dükkân', 'Eşyalar dokununca seçiliyor, eksik akçen düğmenin üstünde yazıyor.', 'gucac', 'dukkan'],
    ['gear', 'Işık', 'Alacakaranlık ve fırtına aydınlandı. Ayarlar’a parlaklık çubuğu geldi.', 'gucac', 'ayar']
  ]],
  ['Yeni görünüm', [
    ['dolap', 'Kahramanlar ve kostümler', 'Dokuz kostüm ve erkek yiğitlerin zırhları baştan modellendi. Dolapta üstünde dene.', 'gucac', 'dolap'],
    ['ada', 'Bosslar', 'On bir boss yeni bedenine kavuştu. En yakını Boss Adası’nda.', 'gucac', 'ada'],
    ['gelis', 'Silahlar, kanatlar, binekler', 'Kırktan fazla silah, sekiz kanat ve beş binek yenilendi.', 'gucac', 'gelis']
  ]],
  ['Yeni oyunlar', [
    ['horse', 'Yılkı atları', 'Yabani sürüye sinerek yaklaş, kement at, sırtında dengede kal. On ayrı don, ağıl ve tay var.', 'agil', '', 'yoldas'],
    ['ada', 'Boss Adası', 'Seviye seviye sekiz boss. Her birinin eşya oranı açıkça yazıyor.', 'gucac', 'ada'],
    ['zindan', 'Zindanlar', 'Üç zindan, üç kademe. Tek başına ya da dostlarınla gir.', 'gucac', 'zindan'],
    ['arena', 'Er Meydanı', 'Rakiplerle dövüş, basamak atla ya da dostunu düelloya çağır.', 'gucac', 'arena'],
    ['etkin', 'Etkinlikler', 'Göç Kervanı, Altın Geyik, Ocak Savunması, Gök Kulesi ve balık tutma.', 'gucac', 'etkin']
  ]],
  ['Birlikte', [
    ['gift', 'Dostluk', 'Dostuna kese ve eşya yolla, düşeni ayağa kaldır, ant içip kan kardeşi olun.', 'gucac', 'dost'],
    ['oba', 'Oba ve Tuğ Savaşı', 'Obanı kur, haftanın ateşini birlikte yakın, bölgelere tuğunuzu dikin.', 'gucac', 'oba']
  ]],
  ['Güçlenme', [
    ['guclen', 'Güçlen', 'Savaş gücünü sırada en çok ne artırır, tek sayfada gör.', 'gucac', 'guclen'],
    ['birles', 'Birleştir', 'Aynı eşyadan üç tane, bir üst nadirliğe döner. En üstte Kızıl eşya var.', 'gucac', 'birles'],
    ['gelis', 'Geliştir', 'Taşlar, soylar, kanat ve binek yıldızları.', 'gucac', 'gelis'],
    ['unvan', 'Unvanlar', 'Her birinin ayrı gücü var. VIP ve gizli unvanlar da burada.', 'gucac', 'unvan'],
    ['dolap', 'Dolap', 'Kostüm, kanat, aura ve silah görünüşlerini üstünde dene.', 'gucac', 'dolap']
  ]]
  /*-dil*/
];
if (DIL !== 'tr') YENI.length = 1;
ACT.sohsis = () => { UI.close(); UI.chatOpen('s'); }; ACT.sohd = () => { UI.close(); UI.chatOpen('d'); }; ACT.soha = () => { UI.close(); UI.chatOpen('a'); };
const Yeni = {
  t: 2,
  adim(dt) { if ((this.t -= dt) > 0) return; this.t = 1; const S = G.S; if (S.srm === SURUM) return; if (S.lvl < 2) { S.srm = SURUM; return; } if (G.S.q < 2 || UI.mesgul() || Cine.on || KULE.on || ZIN.on || OTG.on || ADA.on || G.combat > 0 || !G.pl.alive || G.now < 5) return; S.srm = SURUM; G.save(1); UI.open('yeni'); }
};
PAN.yeni = {
  ad: _t('zwzw1ip', 'Yenilikler'),
  body: () => `<p>${_t('vjb6sti', 'Sen yokken dünya büyüdü. Bir karta dokun, oraya git.')}</p>${YENI.map(([b, L], i) => `<details class="kat" ${UI.ac(b, !i)}><summary>${b} <small>${_t('xcfmwkc', '{0} yenilik', L.length)}</small></summary><div class="yng">${L.map(([i, ad, s, a, v, k]) => { const ac = Rehber.acik(k || v); return `<button data-a="${a}" data-v="${v}" ${ac ? '' : 'disabled'}>${ic(i)}<span><b>${ad}</b><small>${s}</small>${ac ? '' : `<small class="yk">${Rehber.ne(k || v)}</small>`}</span></button>`; }).join('')}</div></details>`).join('')}<p class="note" style="margin-top:14px">${_t('y45q4f2', 'Yaratıklar, binekler, kristaller ve hava yenilendi. Hareketlerin çoğu gerçek insan hareketinden alındı. Bu sayfayı Ayarlar’da bulursun.')}</p>`
};
