/* ==========================================================================
   OTOKATALOG — Editorial Pages Dataset
   1. Brand-Grouped A-Z Trim & Special Packages (Donanım Paketleri)
   2. Driver Knowledge Hub (Bilinmesi Gerekenler)
   3. Complete Vehicle Fuel & Energy Types (Vasıta Yakıt Türleri)
   4. Frequently Asked Questions (S.S.S.)
   ========================================================================== */
(function () {
  'use strict';

  window.OtoKatalog = window.OtoKatalog || {};

  /* ------------------------------------------------------------------------
     1. MARKALARA GÖRE A–Z DONANIM PAKETLERİ
     tier: 'entry' (Boş / Giriş) | 'mid' (Orta) | 'high' (Dolu / Üst) | 'sport' (Sportif / Özel)
     ------------------------------------------------------------------------ */
  const BRAND_TRIM_GROUPS = [
    {
      brand: 'Alfa Romeo',
      origin: 'İtalya',
      hierarchy: 'Progression → Distinctive → Super / Sprint → Veloce / Quadrifoglio',
      packages: [
        { name: 'Progression', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Temel güvenlik, manuel/tek bölgeli klima, standart kumaş koltuklar ve temel ses sistemi.', note: '147, 156, 159 ve Giulietta modellerinin giriş paketidir; Progression Plus ara serisi alaşım jant ve sis farı ekler.' },
        { name: 'Distinctive / Super', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Çift bölgeli otomatik klima, hız sabitleyici, deri veya kadife döşeme, krom detaylar ve arka park sensörü.', note: 'Alfa Romeo ailesinde ikinci elde en çok aranan dengeli üst donanım seviyesidir.' },
        { name: 'Veloce / Sprint', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Sportif gövde tamponları, Brembo kırmızı kaliperler, alüminyum vites kulakçıkları, yan destekli spor koltuklar ve sert spor süspansiyon.', note: 'Giulia, Stelvio ve Giulietta’da markanın sürüş odaklı özel sportif donanımıdır.' }
      ]
    },
    {
      brand: 'Audi',
      origin: 'Almanya',
      hierarchy: 'Base / Design → Advanced → S line',
      packages: [
        { name: 'Design / Base', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Standart LED farlar, Audi Virtual Cockpit (yeni nesil), temel kumaş koltuklar ve konfor odaklı jant-süspansiyon ayarı.', note: 'A3 ve A4 giriş versiyonlarında konfor önceliklidir; opsiyon listesi araçtan araca ciddi farklılık gösterir.' },
        { name: 'Advanced', tier: 'mid', tierLabel: 'Orta / Üst', highlights: 'Krom dış detaylar, 17-18 inç alaşım jantlar, çift bölgeli klima, ön-arka park sensörleri ve gelişmiş iç aydınlatma.', note: 'S line’ın sert spor süspansiyonunu istemeyenler için şık ve konforlu orta-üst seçenektir.' },
        { name: 'S line', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Petek dokulu S line ön panjur ve tamponlar, alçaltılmış spor süspansiyon, S logolu spor koltuklar, mat alüminyum iç kaplamalar ve siyah tavan döşemesi.', note: 'Motor gücünü artırmaz; görsel sportiflik ve ikinci el değer koruması açısından Audi’nin en çok talep gören paketidir.' }
      ]
    },
    {
      brand: 'BMW',
      origin: 'Almanya',
      hierarchy: 'Standart / First Edition → Sport Line / Luxury Line → M Sport (M Paket)',
      packages: [
        { name: 'Standart / Pure', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'LED farlar, Live Cockpit, temel kumaş/Sensatec koltuklar ve standart konfor süspansiyonu.', note: 'BMW’de pek çok donanım opsiyonel sunulduğu için standart paketli araçlarda şasi numarasına göre donanım sorgulaması önemlidir.' },
        { name: 'Sport Line / Luxury Line', tier: 'mid', tierLabel: 'Orta / Üst', highlights: 'Sport Line’da parlak siyah dış detaylar ve spor koltuklar; Luxury Line’da krom çerçeveler, ahşap trimler ve konfor koltukları öne çıkar.', note: 'M Sport’a göre daha yumuşak süspansiyon sunduğu için uzun yol ve şehir içi konforu yüksektir.' },
        { name: 'M Sport (M Paket)', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Aerodinamik M tampon ve marşpiyeller, alçaltılmış M Sport süspansiyon, 3 kollu kalın M direksiyon, alcantara/deri spor koltuklar, antrasit tavan ve 18-19 inç M jantlar.', note: 'Gerçek M motoru değil tasarım/yürüyen aksam paketidir. Türkiye ikinci el piyasasında en yüksek prim ve talep gören BMW paketidir.' }
      ]
    },
    {
      brand: 'Chevrolet',
      origin: 'ABD / G. Kore',
      hierarchy: 'LS → LT / LT Plus → LTZ',
      packages: [
        { name: 'LS', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, kapaklı çelik jantlar, standart kumaş döşeme ve temel güvenlik ekipmanları.', note: 'Cruze ve Aveo’nun başlangıç donanımıdır; hız sabitleyici ve alaşım jant bulunmaz.' },
        { name: 'LT / LT Plus', tier: 'mid', tierLabel: 'Orta', highlights: 'Alaşım jantlar, sis farı, arka park sensörü, deri direksiyon; LT Plus ile dijital klima ve hız sabitleyici eklenir.', note: 'Bütçe/donanım dengesi açısından en rasyonel orta pakettir.' },
        { name: 'LTZ', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Dijital otomatik klima, hız sabitleyici, MyLink dokunmatik ekran, geri görüş kamerası, yağmur/far sensörü, 17 inç jant ve opsiyonel deri/sunroof.', note: 'Chevrolet Cruze, Aveo ve Captiva modellerinin en dolu ve ikinci elde en hızlı satılan paketidir.' }
      ]
    },
    {
      brand: 'Citroën',
      origin: 'Fransa',
      hierarchy: 'Live / Feel → Feel Bold → Shine / Shine Bold',
      packages: [
        { name: 'Feel', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Konfor odaklı koltuklar, temel dokunmatik ekran, şerit takip ve hız sınırlayıcı.', note: 'C3, C4 ve C-Elysée serilerinde başlangıç donanımıdır.' },
        { name: 'Feel Bold', tier: 'mid', tierLabel: 'Orta', highlights: 'Çift bölgeli otomatik klima, geri görüş kamerası, alaşım jantlar ve LED sis farları.', note: 'Giriş paketine göre temel konfor eksiklerini tamamlayan en mantıklı ara pakettir.' },
        { name: 'Shine / Shine Bold', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Advanced Comfort koltuklar, 360° kamera, panoramik cam tavan, elektrikli bagaj, adaptif hız sabitleyici ve anahtarsız giriş.', note: 'C4, C4 X ve C5 Aircross modellerinin en dolu ve en konforlu paketidir.' }
      ]
    },
    {
      brand: 'Dacia',
      origin: 'Romanya',
      hierarchy: 'Essential → Expression → Journey / Extreme',
      packages: [
        { name: 'Essential', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, çelik jantlar, telefon tutuculu sade medya kontrolü ve temel güvenlik donanımları.', note: 'En ulaşılabilir başlangıç paketidir; ticari ve arazi kullanımında sade ve az arızalıdır.' },
        { name: 'Expression', tier: 'mid', tierLabel: 'Orta', highlights: '8 inç dokunmatik ekran (CarPlay/Android Auto), arka park sensörü, hız sabitleyici ve 16 inç alaşım jant.', note: 'Duster ve Sandero Stepway’de günlük kullanım için gereken tüm temel donanımları sunar.' },
        { name: 'Journey / Extreme', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Otomatik klima, eller serbest Dacia kart, 360°/geri görüş kamerası, kör nokta uyarısı ve Extreme’de yıkanabilir MicroCloud döşeme ile bakır dış detaylar.', note: 'Duster’da ikinci el değeri en yüksek dolu paketlerdir.' }
      ]
    },
    {
      brand: 'Fiat',
      origin: 'İtalya / Türkiye',
      hierarchy: 'Easy → Urban → Lounge (Cross: Street → Urban → Lounge)',
      packages: [
        { name: 'Easy', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, 15/16 inç kapaklı jant, Bluetooth teyp ve yokuş kalkış desteği (Easy Plus ile ekran ve hız sabitleyici eklenir).', note: 'Egea ailesinin filo ve bütçe odaklı giriş paketidir.' },
        { name: 'Urban', tier: 'mid', tierLabel: 'Orta', highlights: 'Full LED ön-arka farlar, dijital otomatik klima, 7 inç CarPlay/Android Auto ekranı, 16 inç stil jantlar ve deri direksiyon.', note: 'Fiat Egea’nın açık ara en dengeli ve fiyat/performans açısından en çok tercih edilen paketidir.' },
        { name: 'Lounge', tier: 'high', tierLabel: 'Dolu / Üst', highlights: '10 inç geniş ekran, 7 inç dijital gösterge, anahtarsız giriş-çalıştırma, geri görüş kamerası, 17 inç elmas kesim jant, krom çıtalar ve kör nokta uyarısı.', note: 'Egea’nın en dolu paketidir; 17 inç ince yanaklı lastikler Urban’a göre sürüşü hafif sertleştirir.' }
      ]
    },
    {
      brand: 'Ford',
      origin: 'ABD / Almanya',
      hierarchy: 'Trend / Trend X → Titanium → ST-Line / Vignale',
      packages: [
        { name: 'Trend / Trend X', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, temel multimedya, standart jantlar; Trend X ile hız sabitleyici, sis farı ve alaşım jant gelir.', note: 'Focus, Fiesta ve Courier’da şasi dinamikleri üst paketlerle aynıdır fakat kabin donanımı sadedir.' },
        { name: 'Titanium', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Anahtarsız giriş ve çalıştırma, çift bölgeli otomatik klima, krom dış detaylar, park asistanı, yağmur/far sensörleri ve konforlu süspansiyon.', note: 'Ford ailesinde konfor odaklı en popüler ve likit üst pakettir.' },
        { name: 'ST-Line', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Siyah petek ön ızgara, sportif gövde kiti, 10 mm alçaltılmış spor süspansiyon, kırmızı dikişli düz direksiyon ve (Focus’ta) bağımsız arka süspansiyon avantajı.', note: 'Sürüş dinamiği ve dış tasarım açısından Ford’un en çok aranan özel sportif paketidir.' }
      ]
    },
    {
      brand: 'Honda',
      origin: 'Japonya',
      hierarchy: 'Premium → Elegance → Executive / Executive+',
      packages: [
        { name: 'Premium', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Otomatik klima, hız sabitleyici, temel multimedya ve alaşım jant; sunroof ve ön park sensörü bulunmaz.', note: 'Civic FC5 ve FE1 serilerinde temel donanım seviyesidir.' },
        { name: 'Elegance', tier: 'mid', tierLabel: 'Orta / Üst', highlights: 'Açılır sunroof, ısıtmalı ön koltuklar, geri görüş kamerası, ön-arka park sensörleri ve LED aydınlatma.', note: 'Türkiye’de Honda Civic denildiğinde en çok satılan ve aranan referans pakettir.' },
        { name: 'Executive / Executive+', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Tam deri koltuklar, anahtarsız giriş-çalıştırma, elektrikli sürücü koltuğu, kablosuz şarj ve tam Honda Sensing güvenlik asistanları.', note: 'Civic, Accord ve CR-V modellerinin zirve donanımıdır.' }
      ]
    },
    {
      brand: 'Hyundai',
      origin: 'Güney Kore',
      hierarchy: 'Jump → Style → Elite / Elite Plus',
      packages: [
        { name: 'Jump', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, standart jantlar, temel güvenlik sistemleri ve sade kabin kaplamaları.', note: 'i10, i20 ve Bayon modellerinin ekonomik başlangıç donanımıdır.' },
        { name: 'Style', tier: 'mid', tierLabel: 'Orta', highlights: '8 inç dokunmatik ekran (CarPlay/Android Auto), geri görüş kamerası, alaşım jantlar, hız sabitleyici ve (modele göre) açılır cam tavan.', note: 'i20 ve Bayon’da Style Plus / Style paketleri en yüksek satış hacmine sahiptir.' },
        { name: 'Elite / Elite Plus', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Panoramik cam tavan, deri döşeme, koltuk ısıtma-soğutma, elektrikli bagaj, 360° kamera ve Krell/Bose ses sistemi.', note: 'Tucson ve Elantra’da sınıfının en zengin donanım listesini sunan en dolu pakettir.' }
      ]
    },
    {
      brand: 'Kia',
      origin: 'Güney Kore',
      hierarchy: 'Cool → Elegance → Prestige → GT-Line',
      packages: [
        { name: 'Cool', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Temel güvenlik, manuel/tek bölgeli klima, dokunmatik ekran ve giriş seviyesi jantlar.', note: 'Stonic, Rio ve Sportage ailesinin başlangıç seviyesidir.' },
        { name: 'Elegance / Prestige', tier: 'high', tierLabel: 'Orta / Dolu', highlights: 'Çift kavisli panoramik ekran, ısıtmalı koltuk ve direksiyon, elektrikli bagaj, anahtarsız giriş ve akıllı hız sabitleyici.', note: 'Sportage ve Ceed’de Prestige donanımı aile kullanıcıları için eksiksizdir.' },
        { name: 'GT-Line', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Özel GT-Line tamponlar, siyah tavan, süet/deri spor koltuklar, 19 inç jantlar ve Harman Kardon ses sistemi.', note: 'Sportif görünüm ve en üst donanımı birleştiren özel seridir.' }
      ]
    },
    {
      brand: 'Mercedes-Benz',
      origin: 'Almanya',
      hierarchy: 'Style → Progressive / Avantgarde → Exclusive → AMG Line (AMG Paket)',
      packages: [
        { name: 'Style / Progressive', tier: 'entry', tierLabel: 'Giriş / Orta', highlights: 'MBUX dijital kokpit, LED High Performance farlar, konfor süspansiyonu ve sade dış tampon tasarımı.', note: 'A, B ve GLA serilerinde yumuşak sürüş odaklı başlangıç-orta donanımlardır.' },
        { name: 'Avantgarde / Exclusive', tier: 'high', tierLabel: 'Orta / Lüks', highlights: 'Krom dış detaylar, ambiyans aydınlatma, ahşap/alüminyum konsol, deri koltuklar ve (Exclusive’de) kaput üstü klasik Mercedes yıldızı.', note: 'C ve E Serisi’nde AMG Line’a göre daha yumuşak süspansiyon ve kalın yanaklı lastikle üstün konfor sağlar.' },
        { name: 'AMG Line (AMG Paket)', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Elmas panjur ve agresif AMG tamponlar, alçaltılmış spor süspansiyon, delikli ön fren diskleri, altı düz spor direksiyon, Artico/Dinamica süet koltuklar ve siyah tavan.', note: 'Motor performans paketi değildir; ancak Türkiye’de Mercedes-Benz ikinci el piyasasında en hızlı satılan ve en çok değer koruyan pakettir.' }
      ]
    },
    {
      brand: 'Nissan',
      origin: 'Japonya',
      hierarchy: 'Visia / Tekna → Skypack → Platinum / Platinum Premium',
      packages: [
        { name: 'Tekna', tier: 'entry', tierLabel: 'Giriş / Orta', highlights: 'Çift bölgeli otomatik klima, geri görüş kamerası, temel güvenlik asistanları ve 17 inç jantlar.', note: 'Qashqai ve Juke’un başlangıç paketidir.' },
        { name: 'Skypack', tier: 'mid', tierLabel: 'Orta / Üst', highlights: 'Panoramik cam tavan, tavan rayları, 18 inç elmas kesim jantlar, kablosuz şarj ve anahtarsız giriş-çalıştırma.', note: 'Qashqai ailesinde Türkiye’de en çok tercih edilen dengeli pakettir.' },
        { name: 'Platinum / Platinum Premium', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Nappa deri masajlı koltuklar, Head-Up Display, 360° çevre görüş kamerası, elektrikli bagaj ve Bose ses sistemi.', note: 'Qashqai ve X-Trail’in tam donanımlı amiral paketidir.' }
      ]
    },
    {
      brand: 'Opel',
      origin: 'Almanya',
      hierarchy: 'Essentia / Edition → Enjoy / Elegance → Cosmo / Ultimate / GS',
      packages: [
        { name: 'Edition / Essentia', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'LED farlar, temel dokunmatik ekran, şerit takip ve hız sınırlayıcı; sade koltuk ve jant paketi.', note: 'Corsa, Astra ve Crossland serilerinde başlangıç donanımıdır.' },
        { name: 'Elegance / Enjoy', tier: 'mid', tierLabel: 'Orta', highlights: 'Otomatik klima, alaşım jantlar, geri görüş kamerası, yağmur/far sensörleri ve konforlu AGR destekli koltuklar.', note: 'Günlük kullanımda en makul fiyat/donanım oranını sunar.' },
        { name: 'GS / Ultimate / Cosmo', tier: 'sport', tierLabel: 'Dolu / Sportif', highlights: 'GS’de siyah tavan, kırmızı/siyah sportif detaylar ve spor koltuklar; Ultimate/Cosmo’da IntelliLux Matrix LED farlar, Alcantara/deri döşeme ve 360° kamera.', note: 'Yeni nesilde GS sportif zirveyi, Ultimate ise tam lüks donanımı temsil eder.' }
      ]
    },
    {
      brand: 'Peugeot',
      origin: 'Fransa',
      hierarchy: 'Active / Active Prime → Allure → GT / GT-Line',
      packages: [
        { name: 'Active / Active Prime', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Temel güvenlik, dijital klima, LED gündüz farları; Active Prime ile 16 inç alaşım jant ve dokunmatik ekran iyileşir.', note: '208, 2008 ve 3008 serilerinin başlangıç seviyesidir.' },
        { name: 'Allure', tier: 'high', tierLabel: 'Orta / Üst', highlights: '3D i-Cockpit dijital gösterge, anahtarsız giriş-çalıştırma, yarı deri koltuklar, karartılmış arka camlar ve 17-18 inç elmas kesim jantlar.', note: 'Peugeot ailesinde konfor, şıklık ve fiyat dengesi en ideal pakettir.' },
        { name: 'GT / GT-Line', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Black Diamond siyah tavan, özel GT ızgara, Full/Matrix LED farlar, alcantara spor koltuklar, ambiyans aydınlatma ve kulakçıklı spor direksiyon.', note: 'Hem görsel hem donanım olarak Peugeot’nun en çok aranan üst paketidir.' }
      ]
    },
    {
      brand: 'Renault',
      origin: 'Fransa / Türkiye',
      hierarchy: 'Joy / Equilibre → Touch / Evolution → Icon / Techno → Esprit Alpine',
      packages: [
        { name: 'Joy / Equilibre', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Manuel klima, kapaklı çelik jantlar, temel ses sistemi ve standart güvenlik ekipmanları.', note: 'Clio ve Megane’da filo kullanımında yaygındır; ikinci elde bakım geçmişi kontrol edilmelidir.' },
        { name: 'Touch / Evolution', tier: 'mid', tierLabel: 'Orta', highlights: 'Dijital klima, 7 inç dokunmatik ekran, arka park sensörü, hız sabitleyici, LED farlar ve 16 inç alaşım jant.', note: 'Joy ile arasındaki fiyat farkını fazlasıyla hak eden en rasyonel aile paketidir.' },
        { name: 'Icon / Techno / Esprit Alpine', tier: 'high', tierLabel: 'Dolu / Sportif', highlights: 'Eller serbest Renault kart, elektronik park freni, yarı deri/alcantara koltuklar, Multi-Sense sürüş modları; Esprit Alpine’de mavi dikişli sportif detaylar ve büyük jantlar.', note: 'Clio, Megane ve Austral’de üst düzey kabin kalitesi sunan zirve paketlerdir.' }
      ]
    },
    {
      brand: 'Seat',
      origin: 'İspanya',
      hierarchy: 'Reference → Style → Xcellence → FR (Formula Racing)',
      packages: [
        { name: 'Style', tier: 'mid', tierLabel: 'Giriş / Orta', highlights: 'Full LED farlar, otomatik klima, dijital ekran, 16-17 inç alaşım jant ve temel sürüş asistanları.', note: 'Leon, Ibiza ve Arona’da Türkiye’deki ana akım giriş-orta paketidir.' },
        { name: 'FR (Formula Racing)', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Sportif FR tamponlar, kırmızı dikişli spor koltuk ve direksiyon, sürüş profili seçimi, sert spor süspansiyon ve ambiyans aydınlatma.', note: 'Seat Leon’un simgesi haline gelmiş, ikinci el likiditesi en yüksek özel sportif paketidir.' }
      ]
    },
    {
      brand: 'Skoda',
      origin: 'Çekya',
      hierarchy: 'Elite / Ambition → Premium / Style → Prestige / L&K / RS',
      packages: [
        { name: 'Elite / Ambition', tier: 'entry', tierLabel: 'Giriş / Orta', highlights: 'LED farlar, çift bölgeli klima, hız sabitleyici, 16 inç alaşım jant ve Skoda Simply Clever pratik çözümleri.', note: 'Octavia, Kamiq ve Scala’da giriş paketi olmasına rağmen temel konfor donanımları zengindir.' },
        { name: 'Premium / Style', tier: 'mid', tierLabel: 'Orta / Üst', highlights: 'Dijital gösterge, anahtarsız giriş-çalıştırma, geri görüş kamerası, elektrikli katlanır aynalar ve 17 inç jantlar.', note: 'Octavia ve Superb’de en yüksek ikinci el talebine sahip dengeli donanımdır.' },
        { name: 'Prestige / L&K (Laurin & Klement)', tier: 'high', tierLabel: 'Dolu / Lüks', highlights: 'Matrix LED farlar, elektrikli hafızalı deri/süet koltuklar, ısıtmalı arka koltuklar, Canton ses sistemi ve elektrikli bagaj.', note: 'Superb ve Kodiaq’ta premium D/E segmenti lüksünü sunan en üst pakettir.' }
      ]
    },
    {
      brand: 'Togg',
      origin: 'Türkiye',
      hierarchy: 'V1 (Standart Donanım) → V2 (Üst Donanım)',
      packages: [
        { name: 'V1', tier: 'mid', tierLabel: 'Standart / Orta', highlights: 'Uçtan uca 29 inç dijital ekran, 18 inç jantlar, kumaş koltuklar, çift bölgeli klima ve temel sürüş destekleri.', note: 'Standart ve uzun menzil seçenekleriyle sunulur; kış ve teknoloji paketleri opsiyonel eklenebilir.' },
        { name: 'V2', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'Elektrikli ve hafızalı suni deri koltuklar, ön-arka koltuk ısıtma, elektrikli bagaj, 360° çevre görüş kamerası, 19 inç jantlar ve gelişmiş ADAS asistanları.', note: 'V2 Uzun Menzil kombinasyonu ikinci elde ve uzun yol kullanımında en çok tercih edilen versiyondur.' }
      ]
    },
    {
      brand: 'Toyota',
      origin: 'Japonya / Türkiye',
      hierarchy: 'Vision → Dream → Flame / Flame X-Pack → Passion X-Pack',
      packages: [
        { name: 'Vision', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Otomatik klima (2021+), Toyota Safety Sense temel güvenlik paketi, kapaklı çelik jantlar ve sade kumaş iç mekan.', note: 'Corolla’nın en ekonomik giriş paketidir; Vision Plus’ta geri görüş kamerası ve alaşım jant eklenir.' },
        { name: 'Dream', tier: 'mid', tierLabel: 'Orta', highlights: 'Çift bölgeli otomatik klima, geri görüş kamerası, kablosuz şarj, dijital gösterge ve 16 inç alüminyum jantlar.', note: 'Corolla 12. nesilde temel eksikleri gideren en popüler fiyat/performans paketidir.' },
        { name: 'Flame / Flame X-Pack', tier: 'high', tierLabel: 'Orta / Üst', highlights: 'Anahtarsız giriş-çalıştırma, 17 inç jant, ambiyans aydınlatma; X-Pack ile açılır sunroof ve kör nokta uyarısı gelir.', note: 'Sunroof isteyen Corolla kullanıcıları için en dengeli üst donanımdır.' },
        { name: 'Passion X-Pack', tier: 'high', tierLabel: 'Dolu / Zirve', highlights: 'Head-Up Display (ön cam yansıtma), tam LED projektör farlar, deri/kumaş ısıtmalı koltuklar, sunroof ve tam güvenlik paketi.', note: 'Corolla ve C-HR ailelerinin en dolu versiyonudur.' }
      ]
    },
    {
      brand: 'Volkswagen',
      origin: 'Almanya',
      hierarchy: 'Güncel: Impression → Life → Style → R-Line  |  Önceki: Trendline → Comfortline → Highline',
      packages: [
        { name: 'Impression / Trendline', tier: 'entry', tierLabel: 'Boş / Giriş', highlights: 'Temel LED farlar, dijital ekran, manuel klima (eski Trendline) ve sade jant/koltuk donanımı.', note: 'Golf, Polo ve Caddy’de başlangıç paketidir; hız sabitleyici ve geri görüş kamerası opsiyonel olabilir.' },
        { name: 'Life / Comfortline / Business', tier: 'mid', tierLabel: 'Orta', highlights: 'Çift/üç bölgeli Climatronic klima, ön-arka park sensörleri, hız sabitleyici, alaşım jantlar, kablosuz şarj ve konfor koltuklar.', note: 'Golf, Passat ve Tiguan’da en yaygın ve en dengeli aile paketleridir.' },
        { name: 'Style / Highline / Elegance', tier: 'high', tierLabel: 'Dolu / Üst', highlights: 'IQ.Light Matrix LED farlar, alcantara/deri masajlı/ısıtmalı koltuklar, 30 renk ambiyans aydınlatma ve dijital kokpit.', note: 'Konfor ve prestij odaklı en dolu VW donanım seviyeleridir.' },
        { name: 'R-Line', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'R-Line sportif ön-arka tamponlar, spor süspansiyon, R logolu entegre başlıklı spor koltuklar, siyah tavan ve 17-19 inç özel jantlar.', note: 'Golf, Tiguan, T-Roc ve Passat’ta ikinci el talebi ve görsel cazibesi en yüksek özel pakettir.' }
      ]
    },
    {
      brand: 'Volvo',
      origin: 'İsveç',
      hierarchy: 'Core / Momentum → Plus / Inscription → Ultra / R-Design',
      packages: [
        { name: 'Core / Momentum', tier: 'entry', tierLabel: 'Giriş / Orta', highlights: 'Volvo City Safety tam güvenlik paketi, Google yerleşik multimedya, LED Thor’un Çekici farlar ve elektrikli bagaj.', note: 'Giriş seviyesi olsa dahi aktif güvenlik donanımları üst paketlerle neredeyse aynıdır.' },
        { name: 'Plus / Inscription / Ultra', tier: 'high', tierLabel: 'Dolu / Lüks', highlights: 'Orrefors kristal vites topuzu, havalandırmalı Nappa deri koltuklar, panoramik cam tavan, 360° kamera ve Harman Kardon / Bowers & Wilkins ses sistemi.', note: 'XC40, XC60, XC90 ve S90’da İskandinav lüksünü zirveye taşır.' },
        { name: 'R-Design / Dark Tema', tier: 'sport', tierLabel: 'Sportif / Özel', highlights: 'Parlak siyah dış panjur ve cam çerçeveleri, sportif tamponlar, nubuk/deri yan destekli koltuklar ve sertleştirilmiş dinamik şasi.', note: 'Daha dinamik görünüm isteyen Volvo kullanıcılarının tercihidir.' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. BİLİNMESİ GEREKENLER (Pratik Rehberler)
     ------------------------------------------------------------------------ */
  const KNOWLEDGE_ARTICLES = [
    {
      id: 'yakit-tasarrufu',
      category: 'Yakıt Tasarrufu',
      title: 'Yakıt Tasarrufu İçin Kanıtlanmış 8 Altın Kural',
      readTime: '4 dk okuma',
      summary: 'Sürüş alışkanlıklarındaki küçük düzenlemelerle şehir içi ve uzun yolda yakıt tüketimini %15 ila %25 oranında kalıcı olarak düşürmek mümkündür.',
      points: [
        'Lastik basıncını ayda bir soğuk lastikte fabrika etiket değerine göre ayarlayın; 4-5 PSI eksik hava tüketimi %3-5 artırır.',
        'Ani gaz-fren yerine ileriye bakarak akıcı sürün; kırmızı ışığa yaklaşırken viteste gazdan ayak çekmek (cut-off) yakıt akışını sıfırlar.',
        '90 km/s sonrası hava direnci hızın karesiyle artar; 110 km/s yerine 140 km/s ile gitmek tüketimi ortalama %25-30 yükseltir.',
        'Boşa almak yakıt tasarrufu sağlamaz; aksine motor rölanti yakıtı yakmaya devam eder ve fren güvenliği düşer.',
        'Kullanılmayan tavan portbagajlarını sökün ve bagajdaki gereksiz ağır yükleri boşaltın.',
        '80 km/s üzerinde cam açmak aerodinamiği bozar ve klimadan daha fazla yakıt harcatabilir.'
      ],
      tip: 'Motoru sabahları rölantide 5-10 dakika ısıtmak yerine, çalıştırdıktan 30 saniye sonra düşük devirde sakin sürerek ısıtmak hem motor ömrünü uzatır hem yakıtı korur.'
    },
    {
      id: 'turbo-kullanim',
      category: 'Doğru Kullanım',
      title: 'Turbo Beslemeli Motorlarda Doğru Kullanım ve Ömür Uzatma',
      readTime: '3 dk okuma',
      summary: 'Turboşarj dakikada 150.000 - 250.000 devirle çalışır ve yağlaması doğrudan motor yağına bağlıdır; yanlış alışkanlıklar turbo milini hızla yıpratır.',
      points: [
        'İlk çalıştırmada yağın turbo miline ulaşması için 20-30 saniye bekleyin, motor suyu 90°C’ye ulaşmadan (özellikle yağ ısınmadan) yüksek devir çevirmeyin.',
        'Uzun otoyol sürüşü veya dik rampa çıkışı sonrası kontağı aniden kapatmayın; turbonun soğuması ve yağın karbonlaşmaması için 45-60 saniye rölantide bekleyin.',
        'Küçük hacimli turbo benzinli motorlarda çok düşük devirde (1.200-1.400 d/d) yüksek viteste tam gaz yüklenmek LSPI (erken ateşleme) ve piston hasarı riskini doğurur.',
        'Hava filtresi ve üretici onaylı tam sentetik yağ değişimini kesinlikle geciktirmeyin.'
      ],
      tip: 'Start-Stop sistemi zorlu bir rampa çıkışından hemen sonra devreye giriyorsa geçici olarak kapatmanız turbo sağlığı açısından faydalıdır.'
    },
    {
      id: 'otomatik-sanziman',
      category: 'Şanzıman & Motor',
      title: 'Otomatik Şanzımanların (DSG, CVT, Tam Otomatik) Ömrünü Koruma',
      readTime: '4 dk okuma',
      summary: 'Kuru kavrama çift kavramalı (DSG/EDC/DCT), CVT ve tork konvertörlü şanzımanların her biri doğru park ve trafik kullanımıyla yüz binlerce km sorunsuz çalışır.',
      points: [
        'Yokuşta park ederken önce N (boş) konumunda el frenini çekin, ayak frenini bırakarak ağırlığı el frenine verin, ardından P konumuna alın. Aksi halde şanzıman park kilidi pimi zorlanır.',
        'Kuru kavrama (DQ200 vb.) şanzımanlarda dur-kalk yokuş trafiğinde aracı yarım gazla tutmayın; tam durun ve öndeki araç mesafe açtığında ilerleyin.',
        'Araç tamamen durmadan D’den R’ye veya R’den D’ye geçiş yapmayın.',
        'Üretici "ömürlük yağ" dese dahi tork konvertörlü (ZF, Aisin), CVT ve ıslak çift kavrama şanzıman yağlarını her 60.000 - 80.000 km’de yetkin yerde yenileyin.'
      ],
      tip: 'Kırmızı ışıklarda 30-45 saniyelik beklemelerde vitesi sürekli N konumuna alıp tekrar D’ye takmak yerine frene basılı tutmak veya Auto-Hold kullanmak kavrama mekanizmasını daha az yorar.'
    },
    {
      id: 'dpf-adblue',
      category: 'Şanzıman & Motor',
      title: 'Dizel Araçlarda DPF (Partikül Filtresi) ve AdBlue Yönetimi',
      readTime: '3 dk okuma',
      summary: 'Euro 5 ve Euro 6 dizel araçlarda en sık karşılaşılan arıza lambalarının temelinde şehir içi kısa mesafe kullanımına bağlı tıkanan DPF ve kristalleşen AdBlue yatar.',
      points: [
        'Araç rejenerasyon yaparken (rölanti 1.000 d/d civarında sabit, fan yüksek devirde çalışıyor ve yanık koku geliyorsa) mümkünse motoru kapatmayın; 10-15 dakika sabit devirde sürerek işlemi tamamlayın.',
        'Sadece şehir içinde kullanılan dizel araçları 2 haftada bir 20 dakika boyunca 2.200-2.500 devir sabit otoyol sürüşüne çıkarın.',
        'AdBlue ikazı yandığında ISO 22241 standartlı, güneş görmemiş ve son kullanma tarihi geçmemiş taze ürün ekleyin.',
        'DPF’li araçlarda yalnızca düşük küllü (Low SAPS — ACEA C2/C3/C4) motor yağı kullanın.'
      ],
      tip: 'AdBlue deposunu taşacak kadar ağzına kadar doldurmak yerine tabanca attığında bırakın; aksi halde seviye sensörü ve havalandırma hattında kristalleşme oluşabilir.'
    },
    {
      id: 'motor-yagi',
      category: 'Bakım & Lastik',
      title: 'Motor Yağı Viskozitesi ve Üretici Onay Kodları Neden Önemli?',
      readTime: '3 dk okuma',
      summary: 'İki yağın ikisinin de "5W-30" olması aynı oldukları anlamına gelmez; yanlış onay kodlu yağ özellikle yağ içinde çalışan triger kayışlarında ve DPF’de ciddi hasar açar.',
      points: [
        'VW/Audi/Skoda/Seat dizellerde VW 507.00, yeni nesil TSI/eTSI’larda VW 508.00 (0W-20) onayı aranmalıdır.',
        'Renault/Dacia güncel motorlarda RN17 veya RN0720, Ford EcoBlue motorlarda WSS-M2C950-A, Peugeot/Citroën/Opel 1.2 PureTech ve 1.5 BlueHDi motorlarda Stellantis FPW9.55535/03 (5W-30 RCP) onayı hayati önem taşır.',
        'Şehir içi yoğun trafik ve kısa mesafe kullanımda 15.000-20.000 km yerine 10.000 km / 1 yıl periyodu motor ömrünü dramatik şekilde uzatır.',
        'Her yağ değişiminde yağ filtresi ve karter tapa pulu mutlaka orijinal parça ile yenilenmelidir.'
      ],
      tip: 'Farklı viskozite ve kimyasal katkı paketine sahip yağları zorunlu acil durumlar dışında birbirine karıştırmayın.'
    },
    {
      id: 'ev-batarya',
      category: 'Doğru Kullanım',
      title: 'Elektrikli Araçlarda Batarya Sağlığını (SoH) Koruma Rehberi',
      readTime: '3 dk okuma',
      summary: 'Doğru şarj alışkanlıklarıyla modern elektrikli araç bataryaları 8-10 yıl sonrasında bile %85’in üzerinde kapasite koruyabilmektedir.',
      points: [
        'NMC / NCA bataryalı araçlarda (Togg T10X, Megane E-Tech, IONIQ 5 vb.) günlük şarj sınırını %80’de tutun, %100 şarjı yalnızca uzun yol öncesi yapın.',
        'LFP bataryalı araçlarda (Tesla Model Y RWD, BYD Atto 3) BMS kalibrasyonu için haftada bir kez %100 şarja ulaşılması üreticiler tarafından önerilir.',
        'Bataryayı uzun süre %10’un altında veya %100 dolu halde aşırı sıcakta park halinde bırakmayın.',
        'Sürekli yüksek güçlü DC hızlı şarj yerine günlük kullanımda ev/iş yeri AC şarjını tercih etmek hücre ömrünü korur.'
      ],
      tip: 'Kış aylarında araç şarj kablosuna bağlıyken kabini ve bataryayı ön ısıtmak (pre-conditioning) menzilden %10-15 tasarruf sağlar.'
    },
    {
      id: 'lastik-fren',
      category: 'Bakım & Lastik',
      title: 'Lastik Ömrü, 7°C Kuralı ve Fren Hidroliği Gerçeği',
      readTime: '3 dk okuma',
      summary: 'Aracı yola bağlayan tek temas noktası 4 adet avuç içi kadar lastik yüzeyidir; diş derinliği kadar hamur yaşı ve fren hidroliği de hayati önem taşır.',
      points: [
        'Hava sıcaklığı 7°C’nin altına düştüğünde yaz lastiği hamuru sertleşir ve fren mesafesi belirgin uzar; kar yağmasa dahi kış lastiğine geçilmelidir.',
        'Lastik yanağındaki 4 haneli DOT kodu üretim hafta ve yılını gösterir (ör. 3424 = 2024 yılı 34. hafta). 5-6 yaşını aşan lastikler dişli olsa dahi sertleşir.',
        'Fren hidroliği (DOT 4) zamanla havadan nem çeker ve kaynama noktası düşer; her 2 yılda bir mutlaka tamamen yenilenmelidir.',
        'Uzun rampa inişlerinde sürekli frene basmak yerine motor freni (düşük vites) kullanarak disklerin aşırı ısınıp yamulmasını önleyin.'
      ],
      tip: 'Yıkamacılarda uzun yoldan yeni gelmiş kızgın fren disklerine doğrudan tazyikli soğuk su tutulmasına izin vermeyin; disk eğilmesinin en sık sebebidir.'
    },
    {
      id: 'ikinci-el-ekspertiz',
      category: 'İkinci El & Ekspertiz',
      title: 'İkinci El Araç Alırken Ekspertizde Gözden Kaçan 7 Kritik Nokta',
      readTime: '4 dk okuma',
      summary: 'Sadece boya-değişen ölçümü yeterli değildir; mekanik, elektronik ve geçmiş kayıtların bütüncül okunması büyük sürpriz masrafları önler.',
      points: [
        'Aracı mutlaka soğuk motorda ilk marşta dinleyin; triger zinciri şakırtısı, enjektör vuruntusu ve mavi/beyaz duman sıcak motorda gizlenebilir.',
        'OBD diyagnostik cihazıyla yalnızca aktif arızalara değil, geçmiş (silinmiş) hata kodlarına ve DPF kurum doluluk / enjektör düzeltme değerlerine baktırın.',
        'Şasi uçları, podyeler, direkler ve emniyet kemeri/airbag tarih etiketlerinin orijinalliğini kontrol ettirin.',
        'Otomatik şanzıman testini hem soğuk hem sıcak halde, dur-kalk ve yokuş kalkış dahil gerçekleştirin.',
        'TÜVTÜRK muayene kilometre kayıtları, tramer ve yetkili/özel servis faturalarını birbiriyle çapraz doğrulayın.'
      ],
      tip: 'Boyasız ama bakımsız bir araç, kozmetik 2-3 parça boyalı ancak yetkili servis bakımlı bir araçtan çok daha yüksek mekanik risk taşır.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. VASITA YAKIT TÜRLERİ (Tam Liste + Karşılaştırma Matrisi)
     ------------------------------------------------------------------------ */
  const FUEL_TYPES = [
    {
      name: 'Benzin (95 / 98 Oktan)',
      code: 'ICE · Benzin',
      badgeClass: 'tag-accent',
      summary: 'Binek otomobil ve motosikletlerde en yaygın içten yanmalı yakıt türüdür. Atmosferik (MPI) ve turbo direkt enjeksiyonlu (TSI, TCe, PureTech, EcoBoost vb.) olarak iki ana mimariye ayrılır.',
      pros: 'Sessiz çalışma, kışın sorunsuz ilk marş, düşük satın alma bedeli, DPF/AdBlue gibi ağır dizel emisyon donanımlarının olmaması.',
      cons: 'Yoğun şehir içi trafikte dizele ve hibrite göre daha yüksek litre tüketimi; direkt enjeksiyonlu turbolarda LPG dönüşümünün zor ve pahalı olması.',
      idealFor: 'Yıllık 15.000 km’nin altında yol yapan, ağırlıklı şehir içi veya karma kullanımlı binek kullanıcılar.',
      efficiency: 'Orta (5.5 - 8.5 L/100 km)',
      maintenance: 'Düşük / Orta',
      emission: 'Orta'
    },
    {
      name: 'Dizel (Motorin)',
      code: 'ICE · Dizel',
      badgeClass: 'tag',
      summary: 'Yüksek sıkıştırma oranıyla kendiliğinden ateşlenen, düşük devirde yüksek tork üreten ve uzun yolda çok düşük yakıt tüketimi sunan yakıt türüdür.',
      pros: 'Düşük devirde güçlü çekiş (yüksek tork), otoyolda 4.0-5.5 L/100 km seviyelerinde ekonomi, tek depoyla 900-1.200 km menzil.',
      cons: 'Kısa mesafe şehir içi kullanımda DPF, EGR ve AdBlue (SCR) arıza riski; yüksek kilometrelerde enjektör ve turbo bakım maliyetleri.',
      idealFor: 'Yılda 20.000 km üzeri uzun yol yapanlar, ağır SUV/pickup ve yük taşıyan ticari araç kullanıcıları.',
      efficiency: 'Yüksek (4.0 - 6.5 L/100 km)',
      maintenance: 'Orta / Yüksek',
      emission: 'Orta / Yüksek (NOx)'
    },
    {
      name: 'AdBlue (DEF — Dizel Egzoz Sıvısı)',
      code: 'SCR · %32.5 Üre + %67.5 Saf Su',
      badgeClass: 'tag-accent',
      summary: 'Bir yakıt değil, Euro 6 dizel araçlarda SCR (Seçici Katalitik İndirgeme) sisteminde kullanılan ISO 22241 standartlı yardımcı egzoz sıvısıdır. Yakıt deposuna kesinlikle konmaz; kendi mavi kapaklı ayrı deposundan egzoz hattına püskürtülerek zararlı azot oksit (NOx) gazlarını zararsız azot ve su buharına dönüştürür.',
      pros: 'Dizel araçların Euro 6 emisyon standartlarını karşılamasını sağlar, NOx salınımını %80-90 oranında düşürür ve 1.000 km’de ortalama 1 - 1.5 litre gibi düşük bir tüketimle uzun süre gider.',
      cons: '-11°C altında donabilir, uzun süre beklediğinde veya kalitesiz ürün kullanıldığında enjektör/pompada kristalleşme ve "çalıştırma engeli" geri sayım arızası oluşturabilir; yakıt deposuna yanlışlıkla doldurulması çok ağır enjeksiyon hasarına yol açar.',
      idealFor: 'SCR sistemli Euro 6 binek dizel otomobiller, SUV/pickup’lar ve modern ağır/hafif ticari dizel araçlar.',
      efficiency: '1.0 - 1.5 L / 1.000 km',
      maintenance: 'Depo / Enjektör & NOx Sensörü Takibi',
      emission: 'NOx Azaltıcı (SCR)'
    },
    {
      name: 'LPG (Otogaz)',
      code: 'Çift Yakıt · Benzin + LPG',
      badgeClass: 'tag-low',
      summary: 'Propan ve bütan gazlarının basınç altında sıvılaştırılmış halidir. Türkiye’de atmosferik benzinli araçlarda (Egea 1.4, Civic Eco, Clio vb.) en ekonomik yakıt çözümüdür.',
      pros: 'Litre fiyatının benzine göre çok düşük olması sayesinde kilometre başına %35-45 yakıt tasarrufu ve yaygın istasyon ağı.',
      cons: 'Kapalı otopark kısıtlamaları, bagaj/stepne alanında tank yer kaplaması, kötü AFR ayarında subap aşınması ve ek periyodik filtre/sızdırmazlık bakımı.',
      idealFor: 'Atmosferik benzinli araçla düşük kilometre maliyeti hedefleyen şehir içi ve uzun yol kullanıcıları.',
      efficiency: 'Çok Ekonomik (TL/km)',
      maintenance: 'Düşük (+LPG Bakımı)',
      emission: 'Düşük / Orta'
    },
    {
      name: 'Hafif Hibrit (MHEV — 12V / 48V)',
      code: 'MHEV · Mild Hybrid',
      badgeClass: 'tag-accent',
      summary: 'İçten yanmalı motora küçük bir 48V batarya ve kayışlı marş-jeneratör (BSG) ile destek verir. Aracı tek başına uzun mesafe elektrikle süremez ancak kalkışta tork desteği ve süzülme (coasting) sağlar.',
      pros: 'Pürüzsüz Start-Stop geçişi, şehir içi tüketimde %8-12 düşüş, standart araçla aynı kullanım alışkanlığı ve şarj kablosu gerektirmemesi.',
      cons: 'Tam hibrit kadar yüksek yakıt tasarrufu sunmaz; ilerleyen yaşlarda 48V batarya ve BSG ünitesi ek bakım kalemi oluşturabilir.',
      idealFor: 'Şarj altyapısıyla uğraşmadan modern benzinli/dizel motorlarda ekstra akıcılık ve hafif tasarruf arayanlar.',
      efficiency: 'İyi (5.0 - 6.8 L/100 km)',
      maintenance: 'Orta',
      emission: 'Düşük / Orta'
    },
    {
      name: 'Tam Hibrit (HEV)',
      code: 'HEV · Full Hybrid',
      badgeClass: 'tag-low',
      summary: 'İçten yanmalı motor ile güçlü bir elektrik motorunu birlikte kullanır. Dışarıdan fişe takılmaz; frenleme ve yavaşlama enerjisini geri kazanarak şehir içi sürüşün %50-70’ini elektrikle yapar (Toyota Corolla Hybrid, Honda e:HEV, Renault E-Tech).',
      pros: 'Şehir içi trafikte 3.8-4.8 L/100 km rekor düşük tüketim, rejeneratif frenle çok uzun balata ömrü, e-CVT sistemlerde debriyaj/marş motoru arızasının olmaması.',
      cons: 'Yüksek otoyol hızlarında elektrik desteği azalır; bazı 1.8 / 2.5 L hibrit modellerde yıllık MTV dilimi yüksektir.',
      idealFor: 'Yoğun şehir içi trafiğinde çok yol yapan, şarj istasyonu aramadan maksimum sorunsuzluk ve ekonomi isteyenler.',
      efficiency: 'Çok Yüksek (3.8 - 5.4 L/100 km)',
      maintenance: 'Çok Düşük',
      emission: 'Düşük'
    },
    {
      name: 'Şarj Edilebilir Hibrit (PHEV)',
      code: 'PHEV · Plug-in Hybrid',
      badgeClass: 'tag-accent',
      summary: 'Büyük kapasiteli bataryası (12 - 25+ kWh) prizden şarj edilebilen hibrit sistemdir. Günlük 50 - 110 km arası tamamen sıfır emisyonla elektrikli gider, batarya bitince benzinli motorla kesintisiz uzun yol yapar (BYD Seal U DM-i, Volvo Recharge vb.).',
      pros: 'Evde/işte şarj edebilen kullanıcı için hafta içi sıfır yakıt tüketimi, hafta sonu ise menzil kaygısı olmadan uzun yolculuk imkanı.',
      cons: 'Düzenli şarj edilmezse ağır batarya nedeniyle standart benzinliden fazla yakabilir; çift güç aktarma sistemi nedeniyle araç ağırlığı ve alım maliyeti yüksektir.',
      idealFor: 'Ev veya iş yerinde şarj prizi bulunan ve sık şehirlerarası yolculuk yapan sürücüler.',
      efficiency: 'Şarjlıysa Çok Yüksek',
      maintenance: 'Orta / Yüksek',
      emission: 'Çok Düşük (Şarjlı)'
    },
    {
      name: 'Menzil Uzatıcılı Elektrikli (REEV / e-Power)',
      code: 'REEV · Seri Hibrit',
      badgeClass: 'tag-accent',
      summary: 'Tekerlekleri yalnızca elektrik motoru çevirir. Araçtaki benzinli motor tekerleklere mekanik olarak bağlı değildir; sadece bataryayı şarj eden bir jeneratör görevi görür (Nissan Qashqai e-Power gibi).',
      pros: 'Şarj istasyonuna bağlanmadan %100 elektrikli araç sessizliği, anlık tork ve sarsıntısız tek oranlı sürüş hissi.',
      cons: 'Uzun süreli yüksek otoyol hızlarında jeneratör sürekli yüksek devirde çalıştığı için tüketim avantajı azalır.',
      idealFor: 'Elektrikli sürüş karakterini isteyip şarj altyapısına bağımlı kalmak istemeyen kullanıcılar.',
      efficiency: 'Yüksek (5.0 - 5.8 L/100 km)',
      maintenance: 'Düşük / Orta',
      emission: 'Düşük'
    },
    {
      name: 'Tam Elektrikli (BEV)',
      code: 'BEV · %100 Elektrik',
      badgeClass: 'tag-low',
      summary: 'İçten yanmalı motor, egzoz, şanzıman, motor yağı ve triger bulunmaz. Enerjisini tamamen yüksek voltajlı lityum-iyon (NMC / LFP Blade) bataryadan alır (Togg T10X, Tesla Model Y, BYD Atto 3 vb.).',
      pros: 'Evden AC şarjda benzinliye göre 4-5 kat daha düşük enerji maliyeti, anlık tork, sessiz kabin, sıfır egzoz emisyonu ve çok az mekanik bakım kalemi.',
      cons: 'Kışın ve 120+ km/s otoyol hızında menzil düşüşü, uzun yolda DC şarj molası planlama ihtiyacı ve yüksek batarya onarım bedeli.',
      idealFor: 'Ev/iş yerinde şarj olanağı olan, modern, sessiz ve en düşük enerji maliyetli ulaşımı hedefleyen sürücüler.',
      efficiency: 'En Yüksek (14 - 19 kWh/100 km)',
      maintenance: 'En Düşük',
      emission: 'Sıfır (0 g/km)'
    },
    {
      name: 'CNG (Sıkıştırılmış Doğal Gaz)',
      code: 'CNG · Doğal Gaz',
      badgeClass: 'tag',
      summary: 'Doğal gazın 200-250 bar basınçta özel kompozit/çelik tüplerde depolanarak kullanıldığı, özellikle şehir içi toplu taşıma ve ticari filolarda yaygın temiz yakıt türüdür.',
      pros: 'Düşük yakıt maliyeti, yüksek oktan sayısı (120+), benzin ve dizele göre çok daha düşük kurum ve partikül salınımı.',
      cons: 'Türkiye’de bireysel kullanıcılar için CNG dolum istasyonu ağı çok sınırlıdır; yüksek basınçlı tüpler ağırdır ve hacim kaplar.',
      idealFor: 'Sabit hat üzerinde çalışan belediye otobüsleri, kamyonlar ve kendi dolum tesisine sahip lojistik filoları.',
      efficiency: 'Ekonomik',
      maintenance: 'Orta',
      emission: 'Düşük'
    },
    {
      name: 'Hidrojen Yakıt Hücreli (FCEV)',
      code: 'FCEV · Hidrojen',
      badgeClass: 'tag-low',
      summary: 'Yüksek basınçlı tanklardaki hidrojeni yakıt hücresinde oksijenle tepkimeye sokarak elektrik üretir; egzozdan yalnızca saf su buharı çıkar (Toyota Mirai, Hyundai Nexo).',
      pros: '3-5 dakikada tam dolum, 600+ km menzil, soğuk havadan bataryalı elektrikliler kadar etkilenmemesi ve sıfır zararlı emisyon.',
      cons: 'Hidrojen dolum istasyonlarının dünya genelinde ve Türkiye’de henüz yok denecek kadar az olması ve yüksek yakıt/üretim maliyeti.',
      idealFor: 'Ağır ticari uzun yol taşımacılığı ve hidrojen altyapısı kurulmuş pilot bölgeler.',
      efficiency: 'Yüksek (~0.8-1.0 kg H2/100 km)',
      maintenance: 'Düşük / Özel Servis',
      emission: 'Sıfır (Su Buharı)'
    },
    {
      name: 'Biyodizel & Etanol (E10 / E85)',
      code: 'Biyoyakıt · Yenilenebilir',
      badgeClass: 'tag',
      summary: 'Bitkisel yağlar, atık yağlar veya tarımsal şeker/nişastadan üretilen biyolojik kökenli yakıtlardır. Avrupa ve Amerika’da benzinle %10 (E10) veya %85 (E85) oranında harmanlanarak kullanılır.',
      pros: 'Fosil yakıt bağımlılığını azaltır; yüksek oktanlı E85 performans motorlarında vuruntuya karşı üstün direnç sunar.',
      cons: 'Enerji yoğunluğu saf benzinden düşüktür (%20-25 daha fazla litre tüketimi); uyumlu olmayan eski yakıt hortumlarını aşındırabilir.',
      idealFor: 'Flex-Fuel (Esnek Yakıt) destekli araçlar ve sürdürülebilir filo uygulamaları.',
      efficiency: 'Orta / Düşük',
      maintenance: 'Orta',
      emission: 'Düşük (Yaşam Döngüsü)'
    },
    {
      name: 'Sentetik E-Yakıtlar (e-Fuel)',
      code: 'Karbon-Nötr · Sentetik',
      badgeClass: 'tag',
      summary: 'Yenilenebilir elektrik enerjisiyle sudan ayrıştırılan hidrojen ve atmosferden yakalanan CO₂’nin birleştirilmesiyle üretilen sentetik benzin/dizeldir.',
      pros: 'Mevcut içten yanmalı araçlarda ve klasik otomobillerde hiçbir mekanik tadilat gerektirmeden doğrudan kullanılabilir; mevcut akaryakıt altyapısıyla uyumludur.',
      cons: 'Üretim sürecindeki enerji kaybı nedeniyle seri üretim aşamasında litre maliyeti şu an fosil yakıtların çok üzerindedir.',
      idealFor: 'Klasik otomobiller, spor otomobiller ve elektrikleşmesi zor özel taşıtlar.',
      efficiency: 'Standart ICE ile Aynı',
      maintenance: 'Standart',
      emission: 'Net Karbon-Nötr Hedefli'
    }
  ];

  /* ------------------------------------------------------------------------
     4. SIKÇA SORULAN SORULAR (S.S.S.)
     ------------------------------------------------------------------------ */
  const FAQ_ITEMS = [
    {
      category: 'Katalog & Veriler',
      q: 'OtoKatalog’daki 7 katmanlı vasıta listesi nasıl çalışıyor?',
      a: 'Sol paneldeki kategori ağacı ve üstteki Site Ağacı, doğrudan 7 katmanlı vasıta verisinden (Ana Kategori → Kategori → Marka/Grup → Model/Seri → Motor/Alt Seri → Donanım/Paket → Versiyon) beslenir. Herhangi bir katmanı tıklayarak alt kırılımları görebilir, 7. katmandaki versiyonu seçtiğinizde o aracın tam teknik dosyasını açabilirsiniz.'
    },
    {
      category: 'Katalog & Veriler',
      q: 'Fabrika yakıt tüketimi ile gerçek kullanım arasında neden fark olur?',
      a: 'Fabrika verileri laboratuvar veya standartlaştırılmış WLTP/NEDC parkurlarında, ideal sıcaklık ve tek sürücüyle ölçülür. Gerçek hayatta trafik yoğunluğu, eğim, klima kullanımı, kısa mesafe soğuk sürüş, lastik basıncı ve sürüş tarzı tüketimi ortalama %15-25 yukarı çekebilir.'
    },
    {
      category: 'Kronik Sorunlar',
      q: 'Bir araçta "kronik sorun" yazması o aracın kesinlikle arıza yapacağı anlamına mı gelir?',
      a: 'Hayır. Kronik sorun, belirli bir motor, şanzıman veya kasa kodunda istatistiksel olarak ortalamanın üzerinde tekrarlanan bilinen bir zayıf noktayı ifade eder. Doğru yağ kullanımı, zamanında önleyici parça değişimi ve uygun sürüş alışkanlığıyla çoğu kronik sorun hiç yaşanmadan veya düşük maliyetle yönetilebilir.'
    },
    {
      category: 'Kronik Sorunlar',
      q: '"Kronik sorunsuz ama masraf açabilecek araç" ne demektir?',
      a: 'Temel motor ve aktarma mekaniği yüksek güvenilirliğe sahip olmasına rağmen; motor hacmine bağlı yüksek yıllık MTV, orijinal Matrix/Multibeam far, havalı süspansiyon, büyük Run-Flat lastikler, sensör kalibrasyonu ve yüksek kasko/yetkili servis ücretleri nedeniyle toplam sahip olma maliyeti yüksek olan araçları tanımlar.'
    },
    {
      category: 'Donanım Paketleri',
      q: 'AMG Line, M Sport, R-Line ve S line paketleri motor gücünü artırır mı?',
      a: 'Hayır. Bu paketler standart motor seçeneklerine (örneğin 1.5 TSI, 1.6 Turbo, 2.0 TDI) eklenen sportif gövde kiti, spor süspansiyon, özel jant, direksiyon ve iç döşeme donanım paketleridir. Motor performansı gerçek AMG, BMW M, Audi S/RS veya VW R modellerinden farklıdır.'
    },
    {
      category: 'Donanım Paketleri',
      q: 'Aynı marka içinde boş, orta ve dolu paket arasındaki en önemli farklar nelerdir?',
      a: 'Genellikle motor ve temel şasi güvenliği aynı kalır; farklar LED/Matrix aydınlatma, dijital klima, güvenlik asistanları (kör nokta, adaptif hız sabitleyici), multimedya ekran boyutu, ses yalıtımı, koltuk döşemesi, jant çapı ve ikinci el satış hızında ortaya çıkar.'
    },
    {
      category: 'Bakım & Yakıt',
      q: 'Kuru kavrama (DQ200) ile ıslak kavrama (DQ381 / DQ500 / 7DCT300) arasındaki fark nedir?',
      a: 'Kuru kavrama sistemlerde debriyaj balataları hava ile soğutulur ve şanzıman yağı yalnızca dişli grubundadır; daha düşük sürtünme ve yakıt tüketimi sunar ancak yoğun dur-kalk trafikte ısınmaya daha yatkındır. Islak kavramalı şanzımanlarda kavrama yağ banyosu içinde soğutulduğu için yüksek torka ve şehir içi trafiğe çok daha dayanıklıdır.'
    },
    {
      category: 'Bakım & Yakıt',
      q: 'Yağ içinde çalışan triger kayışı (wet belt) hangi motorlarda bulunur ve neye dikkat edilmelidir?',
      a: 'Özellikle 2023 öncesi Stellantis 1.2 PureTech (Peugeot, Citroën, Opel) ve bazı Ford 1.0 EcoBoost / 2.0 EcoBlue motorlarında triger kayışı motor yağı içinde çalışır. Üreticinin birebir onayladığı özel viskozite/katkı kodlu yağ dışındaki yağlar kayışı kimyasal olarak çözer; bu nedenle yağ değişimleri kesinlikle geciktirilmemeli ve kayış genişliği her bakımda kontrol edilmelidir.'
    },
    {
      category: 'Bakım & Yakıt',
      q: 'Elektrikli araçlarda LFP ve NMC batarya arasındaki temel fark nedir?',
      a: 'LFP (Lityum Demir Fosfat / Blade) bataryalar termal kararlılığı çok yüksek, yangın riski düşük, %100 şarja uygun ve daha uzun döngü ömürlüdür ancak enerji yoğunluğu biraz daha düşüktür. NMC bataryalar aynı hacimde daha uzun menzil ve soğukta biraz daha yüksek performans sunar, günlük kullanımda %20-%80 aralığında şarj edilmesi önerilir.'
    },
    {
      category: 'Katalog & Veriler',
      q: 'Katalogda eksik bir model veya düzeltilmesi gereken bir veri bulursam nasıl bildirebilirim?',
      a: 'Üst menüden veya sayfa altındaki footer bağlantılarından İletişim sayfasına geçerek ilgili araç, versiyon ve veri düzeltme notunuzu bize doğrudan iletebilirsiniz.'
    }
  ];

  window.OtoKatalog.PagesContent = {
    BRAND_TRIM_GROUPS: BRAND_TRIM_GROUPS,
    KNOWLEDGE_ARTICLES: KNOWLEDGE_ARTICLES,
    FUEL_TYPES: FUEL_TYPES,
    FAQ_ITEMS: FAQ_ITEMS
  };
})();
