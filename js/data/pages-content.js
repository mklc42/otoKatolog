/* ==========================================================================
   OTOKATALOG — Editorial Pages Dataset
   1. A-Z Trim & Special Packages (Donanım Paketleri)
   2. Driver Knowledge Hub (Bilinmesi Gerekenler)
   3. Complete Vehicle Fuel & Energy Types (Vasıta Yakıt Türleri)
   4. Frequently Asked Questions (S.S.S.)
   ========================================================================== */
(function () {
  'use strict';

  window.OtoKatalog = window.OtoKatalog || {};

  /* ------------------------------------------------------------------------
     1. DONANIM PAKETLERİ (A - Z)
     level: 'entry' (Boş / Giriş) | 'mid' (Orta) | 'high' (Dolu / Üst) | 'sport' (Sportif / Özel)
     ------------------------------------------------------------------------ */
  const TRIM_PACKAGES = [
    {
      name: 'Active',
      brands: 'Peugeot',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Active → Allure → GT',
      highlights: 'Temel güvenlik sistemleri, dijital klima (modele göre manuel/otomatik), standart LED gündüz farları, 16 inç çelik veya alaşım jant.',
      note: 'Filo ve bütçe odaklı kullanıcılar için idealdir. İkinci elde Active Prime ara serisi daha zengin ekran ve park sensörü sunar.'
    },
    {
      name: 'Advance',
      brands: 'Toyota / Hyundai',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Life / Vision → Advance → Premium / Flame',
      highlights: 'Çift bölgeli otomatik klima, geri görüş kamerası, hız sabitleyici, katlanır yan aynalar ve alaşım jantlar.',
      note: 'Fiyat/donanım dengesi yüksek olduğu için ikinci el piyasasında hızlı el değiştirir.'
    },
    {
      name: 'Allure',
      brands: 'Peugeot',
      level: 'high',
      levelLabel: 'Orta / Üst',
      hierarchy: 'Active → Allure → GT',
      highlights: '3D i-Cockpit gösterge, anahtarsız giriş ve çalıştırma, yarı deri/kumaş koltuklar, karartılmış arka camlar ve 17-18 inç elmas kesim jantlar.',
      note: 'GT paketinin sert süspansiyonu veya yüksek fiyatını istemeyenler için Peugeot ailesinin en dengeli dolu paketidir.'
    },
    {
      name: 'AMG Line (AMG Paket)',
      brands: 'Mercedes-Benz',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Style → Progressive / Avantgarde → AMG Line',
      highlights: 'Sportif ön-arka AMG tamponlar, elmas desenli panjur, alçaltılmış spor süspansiyon, delikli ön fren diskleri, altı düz spor direksiyon, Artico/Dinamica süet koltuklar ve siyah tavan döşemesi.',
      note: 'Gerçek AMG motoru değil tasarım ve yürüyen aksam paketidir. Türkiye ikinci el pazarında standart paketlere göre belirgin değer avantajı ve yüksek talep görür.'
    },
    {
      name: 'Avantgarde',
      brands: 'Mercedes-Benz',
      level: 'mid',
      levelLabel: 'Orta / Üst',
      hierarchy: 'Style → Avantgarde → Exclusive / AMG Line',
      highlights: 'Büyük yıldızlı sportif ön ızgara, krom dış detaylar, konfor odaklı süspansiyon, ambiyans aydınlatma ve deri/kumaş kombinasyonlu koltuklar.',
      note: 'AMG Line’a göre daha yumuşak süspansiyon ve kalın yanaklı lastik sunduğu için bozuk şehir yollarında daha konforludur.'
    },
    {
      name: 'Business',
      brands: 'Volkswagen / Skoda',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Impression → Business → Elegance / R-Line',
      highlights: 'Üç bölgeli tam otomatik klima, hız sabitleyici, ön-arka park sensörü, LED farlar ve 17 inç alaşım jant.',
      note: 'Özellikle Passat B8.5 döneminde en çok tercih edilen kurumsal/aile paketidir; eksik kalan hayalet ekran ve cam tavan opsiyonla eklenmiş olabilir.'
    },
    {
      name: 'Comfortline',
      brands: 'Volkswagen',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Trendline → Comfortline → Highline',
      highlights: 'Çift bölgeli Climatronic klima, ön-arka park sensörleri, hız sabitleyici, alaşım jantlar, deri direksiyon ve bel destekli konfor koltuklar.',
      note: 'Golf 7 ve Passat B8’de temel konfor donanımlarının tamamını sunduğu için fiyat/performans açısından çok tutulur.'
    },
    {
      name: 'Cosmo',
      brands: 'Opel',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Essentia → Enjoy / Edition → Cosmo',
      highlights: 'AFL+ bi-xenon adaptif farlar, yarı deri/tam deri koltuklar, elektronik park freni, çift bölgeli dijital klima ve gelişmiş ses sistemi.',
      note: 'Astra J ve Insignia A nesillerinde en dolu donanımdır; adaptif far beyinleri ve elektronik park freni alımda kontrol edilmelidir.'
    },
    {
      name: 'Distinctive',
      brands: 'Alfa Romeo',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Progression → Distinctive → Sportiva / Quadrifoglio',
      highlights: 'Çift bölgeli otomatik klima, hız sabitleyici, deri veya kadife döşeme, krom çerçeveler, arka park sensörü ve çok kollu alaşım jantlar.',
      note: 'Alfa Romeo 147, 156, 159 ve Giulietta modellerinde koleksiyon ve günlük kullanımda en çok aranan üst donanım seviyesidir.'
    },
    {
      name: 'Dream',
      brands: 'Toyota',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Vision → Dream → Flame → Passion X-Pack',
      highlights: 'Çift bölgeli otomatik klima, geri görüş kamerası, kablosuz şarj, 16 inç alüminyum jantlar, dijital gösterge ve Apple CarPlay / Android Auto.',
      note: 'Corolla 12. nesilde Vision’ın temel eksiklerini kapatan en popüler orta pakettir.'
    },
    {
      name: 'Easy',
      brands: 'Fiat',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Easy → Urban → Lounge',
      highlights: 'Manuel klima, 15/16 inç kapaklı jant, temel multimedya/Bluetooth, elektrikli camlar ve yokuş kalkış desteği.',
      note: 'Egea ailesinin giriş paketidir. Easy Plus opsiyon paketi eklenmiş araçlarda dokunmatik ekran, sis farı ve hız sabitleyici bulunur.'
    },
    {
      name: 'Edition',
      brands: 'Opel',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Edition → Elegance → GS / Ultimate',
      highlights: 'LED farlar, temel dokunmatik ekran, şerit takip ve hız sınırlayıcı; jant ve koltuk kaplaması giriş seviyesindedir.',
      note: 'Güncel Corsa, Astra ve Crossland serilerinde başlangıç paketidir.'
    },
    {
      name: 'Elegance',
      brands: 'Honda / Opel / Volkswagen / Skoda',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Entry → Mid → Elegance',
      highlights: 'Isıtmalı koltuklar, sunroof veya cam tavan (modele göre), geri görüş kamerası, anahtarsız giriş, LED aydınlatma ve gelişmiş sürüş destekleri.',
      note: 'Honda Civic FC5’te en çok satılan orta-üst pakettir; VW Passat B8.5’te ise en dolu donanım seviyesini temsil eder.'
    },
    {
      name: 'Elite / Elite Plus',
      brands: 'Hyundai',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Jump → Style → Elite → Elite Plus',
      highlights: 'Panoramik açılır cam tavan, deri koltuklar, koltuk ısıtma/soğutma, elektrikli bagaj, 360 derece kamera ve Krell/Bose premium ses sistemi.',
      note: 'Tucson ve i20 ailelerinin zirve paketidir; sunduğu donanım zenginliğiyle ikinci elde çok yüksek talep görür.'
    },
    {
      name: 'Essential',
      brands: 'Dacia',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Essential → Expression → Journey / Extreme',
      highlights: 'Manuel klima, sade medya kontrolü, temel güvenlik donanımları ve çelik jantlar.',
      note: 'En ulaşılabilir başlangıç paketidir; ticari ve kırsal kullanım için sade, arıza riski düşük bir donanım sunar.'
    },
    {
      name: 'Executive / Executive+',
      brands: 'Honda',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Premium → Elegance → Executive / Executive+',
      highlights: 'Tam deri döşeme, sunroof, tam LED farlar, Honda Sensing güvenlik paketi, elektrikli sürücü koltuğu ve kablosuz şarj.',
      note: 'Civic ve CR-V modellerinde en yüksek donanım seviyesidir.'
    },
    {
      name: 'Feel / Feel Bold',
      brands: 'Citroën',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Live / Feel → Feel Bold → Shine / Shine Bold',
      highlights: 'Konfor odaklı koltuklar, dokunmatik ekran, temel sürüş destekleri; Feel Bold ile alaşım jant, geri görüş kamerası ve dijital klima eklenir.',
      note: 'Feel Bold, giriş paketine göre fiyat farkını fazlasıyla hak eden ara donanımdır.'
    },
    {
      name: 'Flame / Flame X-Pack',
      brands: 'Toyota',
      level: 'high',
      levelLabel: 'Orta / Üst',
      hierarchy: 'Vision → Dream → Flame → Flame X-Pack → Passion X-Pack',
      highlights: 'Anahtarsız giriş-çalıştırma, ambiyans aydınlatma, 17 inç jant; X-Pack ile açılır sunroof, kör nokta uyarısı ve arka çapraz trafik uyarısı gelir.',
      note: 'Sunroof isteyen Corolla kullanıcıları için en dengeli pakettir.'
    },
    {
      name: 'FR (Formula Racing)',
      brands: 'Seat',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Style → Xcellence → FR',
      highlights: 'Sportif FR tamponlar, çift egzoz çıkışı tasarımı, kırmızı dikişli spor koltuk ve direksiyon, sürüş profili seçimi (Eco/Normal/Sport) ve daha sert spor süspansiyon.',
      note: 'Seat Leon ve Ibiza modellerinde markanın imzası haline gelmiş sportif pakettir; ikinci el likiditesi Style’dan yüksektir.'
    },
    {
      name: 'GT / GT-Line',
      brands: 'Peugeot / Kia / Renault',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Active / Cool → Allure / Elegance → GT-Line / GT',
      highlights: 'Siyah tavan, özel GT ön panjur, Matrix/Full LED farlar, alcantara veya nappa spor koltuklar, direksiyondan vites kulakçıkları ve büyük çaplı spor jantlar.',
      note: 'Hem estetik hem de donanım açısından markaların en dolu ve en prestijli paketidir.'
    },
    {
      name: 'Highline',
      brands: 'Volkswagen',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Trendline → Comfortline → Highline',
      highlights: 'Alcantara/deri koltuklar, fabrika çıkışlı LED/Bi-Xenon farlar, 17-18 inç jantlar, katlanır ayna, ambiyans aydınlatma ve (modele göre) dijital kokpit.',
      note: 'VW grubunda 2020 öncesi dönemin en çok aranan üst donanım paketidir.'
    },
    {
      name: 'Icon',
      brands: 'Renault',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Joy → Touch → Icon (Güncel: Techno / Esprit Alpine)',
      highlights: 'Pure Vision LED farlar, eller serbest Renault kart sistemi, elektrikli park freni, otomatik klima, yarı deri koltuklar ve Multi-Sense sürüş modları.',
      note: 'Clio ve Megane serilerinde Joy ile arasında büyük konfor ve yalıtım/algı farkı bulunur.'
    },
    {
      name: 'Impression',
      brands: 'Volkswagen',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Impression → Life → Style → R-Line',
      highlights: 'Dijital gösterge ve dokunmatik ekran standart olsa da manuel şanzıman, sade koltuk kumaşı, temel LED far ve sınırlı konfor opsiyonları bulunur.',
      note: 'Golf 8, Polo ve Caddy 5’te giriş seviyesidir; geri görüş kamerası ve hız sabitleyici opsiyonel olabilir.'
    },
    {
      name: 'Joy',
      brands: 'Renault',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Joy → Touch → Icon',
      highlights: 'Manuel klima, kapaklı çelik jantlar, halojen/temel LED farlar, sade ses sistemi ve temel güvenlik ekipmanları.',
      note: 'Kiralama ve filo kullanımında çok yaygındır; ikinci el alımda kilometre ve bakım geçmişi titizlikle incelenmelidir.'
    },
    {
      name: 'Life',
      brands: 'Volkswagen',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Impression → Life → Style → R-Line',
      highlights: 'Otomatik klima, kablosuz şarj, anahtarsız çalıştırma, 16 inç alaşım jantlar, ön-arka park sensörleri ve 10 renk ambiyans aydınlatma.',
      note: 'Golf 8 ve yeni nesil VW modellerinde Comfortline’ın yerini alan dengeli orta pakettir.'
    },
    {
      name: 'Lounge',
      brands: 'Fiat',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Easy → Urban → Lounge',
      highlights: '10 inç geniş ekran, 7 inç dijital gösterge, anahtarsız giriş-çalıştırma, geri görüş kamerası, 17 inç elmas kesim jantlar, krom çıtalar ve kör nokta uyarısı.',
      note: 'Fiat Egea ailesinin en dolu paketidir; 17 inç ince yanaklı lastikler Urban’a göre sürüşü bir miktar sertleştirir.'
    },
    {
      name: 'LS',
      brands: 'Chevrolet',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'LS → LT → LTZ',
      highlights: 'Manuel klima, standart kumaş döşeme, temel ses sistemi ve kapaklı jantlar.',
      note: 'Chevrolet Cruze ve Aveo modellerinin başlangıç donanımıdır.'
    },
    {
      name: 'LT',
      brands: 'Chevrolet',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'LS → LT → LTZ',
      highlights: 'Alaşım jantlar, sis farları, park sensörü, deri direksiyon ve gelişmiş yol bilgisayarı (LT Plus ile dijital klima ve hız sabitleyici).',
      note: 'Chevrolet modellerinde fiyat-donanım dengesi en makul orta seviyedir.'
    },
    {
      name: 'LTZ',
      brands: 'Chevrolet',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'LS → LT → LTZ',
      highlights: 'Dijital klima, hız sabitleyici, MyLink multimedya ekranı, geri görüş kamerası, yağmur/far sensörü, 17 inç alaşım jantlar ve opsiyonel deri/sunroof.',
      note: 'Chevrolet Cruze, Aveo ve Captiva’da en dolu ve ikinci elde en çok tercih edilen pakettir.'
    },
    {
      name: 'M Sport (M Paket)',
      brands: 'BMW',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Standart → Sport Line / Luxury Line → M Sport',
      highlights: 'Aerodinamik M ön/arka tampon ve marşpiyeller, M Sport alçaltılmış süspansiyon, 3 kollu kalın M deri direksiyon, alcantara/deri yan destekli spor koltuklar, antrasit tavan ve 18-19 inç M jantlar.',
      note: 'BMW’de ikinci el değerini en yüksek tutan pakettir. Sert M süspansiyon ve Run-Flat lastik birleşimi bozuk zeminlerde konforu azaltabilir.'
    },
    {
      name: 'Passion X-Pack',
      brands: 'Toyota',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Vision → Dream → Flame → Passion X-Pack',
      highlights: 'Head-Up Display (ön cam yansıtma), tam LED projektör farlar, deri/kumaş ısıtmalı koltuklar, sunroof, elektrikli bel desteği ve tam Toyota Safety Sense paketi.',
      note: 'Corolla ve C-HR ailelerinin en dolu versiyonudur.'
    },
    {
      name: 'R-Line',
      brands: 'Volkswagen',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Impression → Life → Style → R-Line',
      highlights: 'R-Line sportif tamponlar ve arka difüzör, spor süspansiyon, R logolu entegre başlıklı spor koltuklar, siyah tavan döşemesi ve 17-19 inç özel jantlar.',
      note: 'Golf, Tiguan, T-Roc ve Passat modellerinde görsel cazibesi en yüksek sportif pakettir.'
    },
    {
      name: 'S line',
      brands: 'Audi',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Advanced → S line',
      highlights: 'Agresif S line tampon ve petek ızgara, spor süspansiyon, S logolu spor koltuklar, mat fırçalanmış alüminyum iç kaplamalar, siyah tavan ve büyük spor jantlar.',
      note: 'Audi A3, A4, A5, A6 ve Q serilerinde Advanced’a kıyasla sportif görünüm ve yüksek ikinci el primi sağlar.'
    },
    {
      name: 'Shine / Shine Bold',
      brands: 'Citroën',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Feel → Feel Bold → Shine → Shine Bold',
      highlights: 'Advanced Comfort koltuklar, 360 derece kamera, panoramik cam tavan, elektrikli bagaj, adaptif hız sabitleyici ve tam LED aydınlatma.',
      note: 'C4, C4 X ve C5 Aircross modellerinin en zengin donanım paketidir.'
    },
    {
      name: 'ST-Line',
      brands: 'Ford',
      level: 'sport',
      levelLabel: 'Sportif / Özel',
      hierarchy: 'Trend X → Titanium → ST-Line',
      highlights: 'Petek dokulu siyah ön ızgara, sportif gövde kiti, 10 mm alçaltılmış spor süspansiyon, kırmızı dikişli düz tabanlı direksiyon ve (Focus’ta) bağımsız arka süspansiyon avantajı.',
      note: 'Ford Focus ve Puma’da sürüş dinamiğini ve görsel sportifliği zirveye taşıyan özel pakettir.'
    },
    {
      name: 'Style',
      brands: 'Volkswagen / Hyundai / Skoda / Seat',
      level: 'mid',
      levelLabel: 'Orta / Üst',
      hierarchy: 'Giriş → Style → Üst / Sportif',
      highlights: 'LED farlar, dijital gösterge, otomatik klima, alaşım jantlar ve temel sürüş asistanları. (VW Golf 8’de Style, Life’ın üstünde IQ.Light Matrix far ve elektrikli sürücü koltuğuyla gelir.)',
      note: 'Markaya göre konumu değişir: Hyundai’de orta, VW’de üst-konfor, Seat’ta ise giriş-orta seviyesidir.'
    },
    {
      name: 'Titanium',
      brands: 'Ford',
      level: 'high',
      levelLabel: 'Dolu / Üst',
      hierarchy: 'Trend / Trend X → Titanium → ST-Line / Vignale',
      highlights: 'Anahtarsız giriş ve çalıştırma, çift bölgeli otomatik klima, krom dış detaylar, park asistanı, yağmur/far sensörleri ve konforlu süspansiyon ayarı.',
      note: 'Focus, Fiesta, Kuga ve Courier modellerinde konfor odaklı en popüler üst pakettir.'
    },
    {
      name: 'Touch',
      brands: 'Renault',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Joy → Touch → Icon',
      highlights: 'Dijital klima, 7 inç dokunmatik ekran, arka park sensörü, hız sabitleyici, LED farlar ve 16 inç alaşım jant.',
      note: 'Joy’dan belirgin biçimde daha doludur ve aile kullanıcıları için Renault’nun en rasyonel paketidir.'
    },
    {
      name: 'Trend / Trend X',
      brands: 'Ford',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Trend → Trend X → Titanium',
      highlights: 'Temel güvenlik, manuel klima, çelik veya basit alaşım jantlar; Trend X ile hız sabitleyici, sis farı ve küçük alaşım jant eklenir.',
      note: 'Filo kullanımında sık görülür; şasi ve sürüş dinamiği üst paketlerle aynıdır fakat kabin donanımı sadedir.'
    },
    {
      name: 'Urban',
      brands: 'Fiat',
      level: 'mid',
      levelLabel: 'Orta',
      hierarchy: 'Easy → Urban → Lounge',
      highlights: 'Full LED ön-arka farlar, dijital otomatik klima, 7 inç dokunmatik ekran (CarPlay/Android Auto), 16 inç stil jantlar ve deri direksiyon.',
      note: 'Fiat Egea ailesinin açık ara en dengeli fiyat/performans paketidir.'
    },
    {
      name: 'V1 / V2',
      brands: 'Togg',
      level: 'high',
      levelLabel: 'Orta / Üst',
      hierarchy: 'V1 (Standart Donanım) → V2 (Üst Donanım)',
      highlights: 'V1’de uçtan uca dijital kokpit ve temel sürüş asistanları standarttır; V2 ile elektrikli/ısıtmalı ön-arka koltuklar, elektrikli bagaj, 360° kamera, 19 inç jantlar ve gelişmiş ADAS özellikleri eklenir.',
      note: 'İkinci el ve uzun yol kullanımında V2 Uzun Menzil kombinasyonu en yüksek talebi görür.'
    },
    {
      name: 'Vision',
      brands: 'Toyota',
      level: 'entry',
      levelLabel: 'Boş / Giriş',
      hierarchy: 'Vision → Dream → Flame → Passion X-Pack',
      highlights: 'Otomatik klima (2021+), Toyota Safety Sense temel paketi, 15/16 inç çelik jantlar ve sade kumaş iç mekan.',
      note: 'Corolla’nın en ekonomik giriş paketidir; Vision Plus ile geri görüş kamerası ve alaşım jant gibi eklemeler gelir.'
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
      a: 'Sol paneldeki kategori ağacı ve üstteki Sayfa Ağacı, doğrudan 7 katmanlı vasıta verisinden (Ana Kategori → Kategori → Marka/Grup → Model/Seri → Motor/Alt Seri → Donanım/Paket → Versiyon) beslenir. Herhangi bir katmanı tıklayarak alt kırılımları görebilir, 7. katmandaki versiyonu seçtiğinizde o aracın tam teknik dosyasını açabilirsiniz.'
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
    TRIM_PACKAGES: TRIM_PACKAGES,
    KNOWLEDGE_ARTICLES: KNOWLEDGE_ARTICLES,
    FUEL_TYPES: FUEL_TYPES,
    FAQ_ITEMS: FAQ_ITEMS
  };
})();
