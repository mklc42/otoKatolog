(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};
  window.OtoKatalog.RawCategories = window.OtoKatalog.RawCategories || {};

  window.OtoKatalog.RawCategories.otomobil = {
    id: 'otomobil',
    name: 'Otomobil',
    shortName: 'Otomobil',
    blueprintType: 'sedan',
    description: 'B, C, D ve E segmenti sedan, hatchback ve station wagon binek otomobillerin marka, model ve motor alt gruplarına göre teknik ve kronik veri arşivi.',
    brands: [
      {
        id: 'volkswagen',
        name: 'Volkswagen',
        origin: 'Almanya',
        models: [
          {
            id: 'golf',
            name: 'Golf',
            subgroups: [
              {
                id: 'vw-golf-7-16tdi-dsg',
                name: 'Golf 7 — 1.6 TDI BMT DSG',
                years: '2013 - 2019',
                bodyType: 'Hatchback (5 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Dizel',
                powerSummary: '110 BG',
                torqueSummary: '250 Nm',
                zeroToHundred: '10.5 sn',
                consumptionSummary: '4.1 L/100 km',
                gearboxSummary: '7 İleri DSG (DQ200)',
                chronicRisk: 'medium',
                summary: 'MQB platformunun en dengeli dizel-otomatik kombinasyonlarından biridir. Düşük yakıt tüketimi ve yol tutuşuyla öne çıkar; şehir içi yoğun trafikte kuru kavrama DSG ve devirdaim pompası takibi ister.',
                chronicIssues: [
                  {
                    title: 'DQ200 Kuru Kavrama ve Mekatronik Basınç Tüpü',
                    severity: 'high',
                    kmRange: '70.000 - 130.000 km',
                    symptoms: '1-2. vites geçişlerinde titreme, kalkışta sarsıntı, ekranda şanzıman arıza ikazı ve vites geçmeme.',
                    solution: 'Kavrama seti yenilenirken güçlendirilmiş çelik mekatronik basınç tüpü montajı önerilir. Yoğun trafikte Auto-Hold ve manuel 1. vites kullanımı ömrü uzatır.'
                  },
                  {
                    title: 'Elektrikli Devirdaim (Su) Pompası Kilitlenmesi',
                    severity: 'high',
                    kmRange: '80.000 - 120.000 km',
                    symptoms: 'Motor hararetinin aniden 90°C üzerine çıkması, kaloriferin soğuk üflemesi.',
                    solution: 'Triger seti değişimi beklenmeden su pompası revizyonlu parça ile yenilenmelidir.'
                  },
                  {
                    title: 'DPF (Partikül Filtresi) ve EGR Soğutucu Tıkanıklığı',
                    severity: 'medium',
                    kmRange: '100.000 - 160.000 km',
                    symptoms: 'Sık fan açma, yüksek rölanti devri, çekiş düşüklüğü ve motor arıza lambası.',
                    solution: 'Haftada bir 15-20 dakika sabit 2200-2500 devirde uzun yol sürüşü ile rejenerasyon tamamlanmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'CLHA / CXXB / DDYA'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail Direkt Enjeksiyon'],
                    ['Şanzıman', '7 İleri Kuru Kavrama DSG (DQ200)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.255 × 1.799 × 1.452 mm'],
                    ['Dingil Mesafesi', '2.637 mm'],
                    ['Boş Ağırlık', '1.315 kg'],
                    ['Bagaj Hacmi', '380 L (Koltuklar katlı: 1.270 L)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu (1.6 TDI)'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/55 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '110 BG (81 kW) @ 3.200-4.000 d/d'],
                    ['Maksimum Tork', '250 Nm @ 1.500-3.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '10.5 saniye'],
                    ['Maksimum Hız', '195 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '4.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.8 L / 100 km'],
                    ['Karma Tüketim', '4.1 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '106 g/km'],
                    ['Emisyon Standardı', 'Euro 6'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.6 L (5W-30 VW 507.00)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Sunroof (Cam Tavan) Çerçeve Çatlağı ve Gıcırtı',
                    category: 'Konfor',
                    frequency: 68,
                    description: 'Özellikle yaz aylarında güneş gören araçlarda piano black çerçevede kılcal çatlak ve bozuk yolda gıcırtı oluşur.',
                    advice: 'Fitiller düzenli olarak silikon esaslı bakım spreyi ile yağlanmalı, gider kanalları yılda bir temizlenmelidir.'
                  },
                  {
                    title: 'Ön Salıncak Burçlarından Kasislerde Gıcırtı',
                    category: 'Yalıtım',
                    frequency: 74,
                    description: 'Soğuk havalarda kasis geçişlerinde ön takımdan kauçuk gıcırtısı gelir.',
                    advice: 'Salıncak burçlarının yağlanması geçici çözümdür; kalıcı çözüm için revizyonlu burç takılır.'
                  },
                  {
                    title: 'Multimedya Dokunmatik Ekran Hayalet Dokunuş',
                    category: 'Elektronik',
                    frequency: 42,
                    description: '2015-2017 arası ünitelerde soğukta dokunmatik tepkisizlik veya kendi kendine menü değişimi görülebilir.',
                    advice: 'Digitizer cam değişimi ile komple ünite değiştirmeden çözülebilir.'
                  }
                ]
              },
              {
                id: 'vw-golf-8-10etsi',
                name: 'Golf 8 — 1.0 eTSI Mild Hybrid DSG',
                years: '2021 - 2024',
                bodyType: 'Hatchback (5 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Benzin + 48V MHEV',
                powerSummary: '110 BG',
                torqueSummary: '200 Nm',
                zeroToHundred: '10.2 sn',
                consumptionSummary: '5.2 L/100 km',
                gearboxSummary: '7 İleri DSG (DQ200)',
                chronicRisk: 'medium',
                summary: '48V hafif hibrit desteği ile süzülme (coasting) modunda motoru kapatarak şehir içi tüketimi belirgin biçimde düşürür. İlk üretim yıllarında yazılım ve direksiyon sensörü kaynaklı uyarılar öne çıkar.',
                chronicIssues: [
                  {
                    title: 'Direksiyon Kapasitif Sensör ve Travel Assist Arızası',
                    severity: 'medium',
                    kmRange: '15.000 - 50.000 km',
                    symptoms: 'Sürüş esnasında arka arkaya "Travel Assist şu an kullanılamıyor" ve "SOS acil çağrı arızası" uyarıları.',
                    solution: 'Yetkili servislerde revizyonlu direksiyon simidi veya direksiyon kontrol modülü değişimi ile kalıcı olarak giderilir.'
                  },
                  {
                    title: '48V Alternatör / Marş Jeneratörü (BSG) Yazılım ve Donanım Uyarısı',
                    severity: 'medium',
                    kmRange: '30.000 - 70.000 km',
                    symptoms: 'Ekranda 48V elektrik sistemi arızası ve Start-Stop devre dışı kalması.',
                    solution: 'Güncel kontrol ünitesi yazılımı yüklenmeli, hata sürerse BSG ünitesi kontrol edilmelidir.'
                  },
                  {
                    title: 'Vites Seçici (Shift-by-Wire) Mikro Switch Hatası',
                    severity: 'low',
                    kmRange: '25.000 - 65.000 km',
                    symptoms: '"Aracı yalnızca P konumunda terk edin" uyarısı.',
                    solution: 'Vites seçici mekanizması değişimi ile sorun giderilir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DLAA (EA211 evo)'],
                    ['Motor Hacmi', '999 cc (3 Silindir, 12 Valf)'],
                    ['Besleme', 'Değişken Geometrili Turbo + 48V MHEV'],
                    ['Şanzıman', '7 İleri DSG (DQ200)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.284 × 1.789 × 1.491 mm'],
                    ['Dingil Mesafesi', '2.619 mm'],
                    ['Boş Ağırlık', '1.302 kg'],
                    ['Bagaj Hacmi', '381 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/55 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '110 BG (81 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '200 Nm @ 2.000-3.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '10.2 saniye'],
                    ['Maksimum Hız', '202 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Düşük Hız', '6.4 L / 100 km'],
                    ['WLTP Orta / Yüksek Hız', '4.6 L / 100 km'],
                    ['WLTP Karma Tüketim', '5.2 L / 100 km'],
                    ['Yakıt Deposu', '45 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '118 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.0 L (0W-20 VW 508.00)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Aydınlatmasız Dokunmatik Klima ve Ses Sliderları',
                    category: 'Kullanım',
                    frequency: 85,
                    description: 'Gece sürüşlerinde ekran altındaki klima ve ses dokunmatik çubuklarının aydınlatması bulunmadığı için kullanım zorlaşır.',
                    advice: 'Klima ayarlarını direksiyon sesli komut veya ana ekran menüsü üzerinden yapmak daha pratiktir.'
                  },
                  {
                    title: 'Bilgi-Eğlence Sistemi Donma ve Geç Açılma',
                    category: 'Elektronik',
                    frequency: 62,
                    description: 'Özellikle 2021-2022 modellerde soğuk başlangıçta ekran tepkisi gecikebilir.',
                    advice: 'Yazılım sürümünün 1896 veya 1941 üzerine güncellenmesi performansı belirgin biçimde iyileştirir.'
                  },
                  {
                    title: '3 Silindirli Motorun Rölanti Karakteri',
                    category: 'Konfor',
                    frequency: 38,
                    description: 'İlk çalıştırmada 4 silindirli motorlara kıyasla hafif titreşim hissedilebilir.',
                    advice: 'Motor ısındığında ve 48V sistem devreye girdiğinde titreşim büyük ölçüde kaybolur.'
                  }
                ]
              }
            ]
          },
          {
            id: 'passat',
            name: 'Passat',
            subgroups: [
              {
                id: 'vw-passat-b8-16tdi',
                name: 'Passat B8 — 1.6 TDI DSG',
                years: '2015 - 2020',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'D Segmenti',
                fuel: 'Dizel',
                powerSummary: '120 BG',
                torqueSummary: '250 Nm',
                zeroToHundred: '10.8 sn',
                consumptionSummary: '4.1 L/100 km',
                gearboxSummary: '7 İleri DSG (DQ200)',
                chronicRisk: 'medium',
                summary: 'Türkiye D segmenti pazarının en yüksek ikinci el likiditesine sahip aracı. Geniş arka diz mesafesi, 586 litre bagajı ve otoyol ekonomisi ile bilinir.',
                chronicIssues: [
                  {
                    title: 'DQ200 Kavrama ve Volan Sesi',
                    severity: 'high',
                    kmRange: '90.000 - 150.000 km',
                    symptoms: 'Rölantide şakırtı, kalkışta silkelenme ve vites geçişlerinde metalik vuruntu.',
                    solution: 'Çift kütleli volan ve kavrama seti birlikte değiştirilmeli, adaptasyon yapılmalıdır.'
                  },
                  {
                    title: 'AdBlue Isıtıcı ve NOx Sensörü Arızası (2018+ SCR)',
                    severity: 'medium',
                    kmRange: '80.000 - 140.000 km',
                    symptoms: 'Göstergede AdBlue arızası ve 1.000 km içinde motor çalışmayacak geri sayımı.',
                    solution: 'Kaliteli ISO 22241 standartlı AdBlue kullanılmalı, kristalleşme durumunda enjektör temizlenmelidir.'
                  },
                  {
                    title: 'Elektrikli Devirdaim Pompası ve Kalorifer Peteği Tıkanması',
                    severity: 'medium',
                    kmRange: '100.000 - 150.000 km',
                    symptoms: 'Sağ tarafın soğuk, sol tarafın ılık üflemesi; hararet dalgalanması.',
                    solution: 'G13 silikat keseli genleşme kabı G12 Evo antifrizle yenilenip kalorifer peteği değiştirilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DCXA / DCZA'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '7 İleri DSG (DQ200)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.767 × 1.832 × 1.456 mm'],
                    ['Dingil Mesafesi', '2.791 mm'],
                    ['Boş Ağırlık', '1.459 kg'],
                    ['Bagaj Hacmi', '586 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız 4 Kollu (Multi-Link)'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '215/55 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '120 BG (88 kW) @ 3.500-4.000 d/d'],
                    ['Maksimum Tork', '250 Nm @ 1.500-3.250 d/d'],
                    ['0 - 100 km/s Hızlanma', '10.8 saniye'],
                    ['Maksimum Hız', '206 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '4.7 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.7 L / 100 km'],
                    ['Karma Tüketim', '4.1 L / 100 km'],
                    ['Yakıt Deposu', '66 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '106 g/km'],
                    ['Emisyon Standardı', 'Euro 6'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.6 L (5W-30 VW 507.00)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Göğüs ve Kapı Trimlerinden Gelen İnce Tıkırtılar',
                    category: 'Yalıtım',
                    frequency: 61,
                    description: 'Orta konsol analog saat çevresi ve kapı fitillerinden bozuk asfaltta ses gelebilir.',
                    advice: 'Keçe bant uygulaması ve fitil bakımı ile kabin sessizliği belirgin şekilde artar.'
                  },
                  {
                    title: 'Arka Tampon Altı ve Park Sensörü Hassasiyeti',
                    category: 'Kullanım',
                    frequency: 45,
                    description: 'Uzun gövde ve alçak ön tampon sebebiyle yüksek kaldırımlarda alt sürtme yaşanabilir.',
                    advice: 'Ön park sensörleri dikkate alınarak yüksek kaldırımlara burundan yaklaşılmamalıdır.'
                  },
                  {
                    title: 'Yüksek Kilometrede Enjektör Şakırtısı',
                    category: 'Maliyet',
                    frequency: 52,
                    description: '180.000 km sonrası soğuk çalıştırmada dizel vuruntu sesi artabilir.',
                    advice: 'Enjektör geri dönüş testi yaptırılıp değerleri bozulan enjektörler revize edilmelidir.'
                  }
                ]
              },
              {
                id: 'vw-passat-b85-15tsi',
                name: 'Passat B8.5 — 1.5 TSI ACT DSG',
                years: '2020 - 2023',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'D Segmenti',
                fuel: 'Benzin',
                powerSummary: '150 BG',
                torqueSummary: '250 Nm',
                zeroToHundred: '8.7 sn',
                consumptionSummary: '5.3 L/100 km',
                gearboxSummary: '7 İleri DSG (DQ200)',
                chronicRisk: 'low',
                summary: 'Aktif Silindir Yönetimi (ACT) ile sakin sürüşte 2 silindiri kapatarak 1.6 TDI’a yakın otoyol tüketimi sunar; sessiz ve performanslı benzinli D segmenti alternatifi.',
                chronicIssues: [
                  {
                    title: 'Soğuk İlk Çalıştırmada Hafif Silkeleme (Kangarooing)',
                    severity: 'low',
                    kmRange: '10.000 - 60.000 km',
                    symptoms: 'Motor tam ısınmadan 1-2. viteste hafif dalgalanma hissi.',
                    solution: 'Güncel ECU yazılımı yüklendiğinde büyük ölçüde düzelir.'
                  },
                  {
                    title: 'DQ200 Kavrama Aşınması',
                    severity: 'medium',
                    kmRange: '90.000 - 140.000 km',
                    symptoms: 'Yokuş kalkışlarında veya yoğun trafikte titreşim.',
                    solution: 'Sıkışık trafikte gereksiz yarım debriyaj sürünmesinden kaçınılmalıdır.'
                  },
                  {
                    title: 'Termostat Gövdesi Terlemesi',
                    severity: 'medium',
                    kmRange: '70.000 - 110.000 km',
                    symptoms: 'Genleşme kabında yavaş antifriz eksilmesi.',
                    solution: 'Her bakımda termostat gövdesi ve hortum bağlantıları kontrol edilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DPCA (EA211 evo)'],
                    ['Motor Hacmi', '1.498 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + ACT Silindir Kapama'],
                    ['Şanzıman', '7 İleri DSG (DQ200)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.775 × 1.832 × 1.483 mm'],
                    ['Dingil Mesafesi', '2.786 mm'],
                    ['Boş Ağırlık', '1.445 kg'],
                    ['Bagaj Hacmi', '586 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '215/55 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '150 BG (110 kW) @ 5.000-6.000 d/d'],
                    ['Maksimum Tork', '250 Nm @ 1.500-3.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '8.7 saniye'],
                    ['Maksimum Hız', '220 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.5 L / 100 km'],
                    ['Karma Tüketim', '5.3 L / 100 km'],
                    ['Yakıt Deposu', '66 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '120 g/km'],
                    ['Emisyon Standardı', 'Euro 6d-TEMP'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.3 L (0W-20 VW 508.00)']
                  ]
                },
                userIssues: [
                  {
                    title: '2 Silindir Moduna Geçişte Hafif Ses Değişimi',
                    category: 'Konfor',
                    frequency: 40,
                    description: 'ACT devredeyken düşük devirde egzoz tonu hafifçe kalınlaşır.',
                    advice: 'Normal çalışma karakteridir; arıza belirtisi değildir.'
                  },
                  {
                    title: 'Yüksek Şehir İçi Tüketim (Kısa Mesafe)',
                    category: 'Maliyet',
                    frequency: 55,
                    description: 'Soğuk motorla 3-5 km şehir içi kullanımlarda tüketim 8.5-9.5 L seviyesine çıkabilir.',
                    advice: 'Start-Stop aktif ve lastik basınçları fabrika değerinde tutulmalıdır.'
                  },
                  {
                    title: 'Kablosuz CarPlay Bağlantı Kopmaları',
                    category: 'Elektronik',
                    frequency: 48,
                    description: 'MIB3 sisteminde telefon geçişlerinde bağlantı gecikmesi yaşanabilir.',
                    advice: 'MIB3 yazılım güncellemesi ve USB-C kablo yedeği önerilir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'fiat',
        name: 'Fiat',
        origin: 'İtalya / Türkiye (Tofaş)',
        models: [
          {
            id: 'egea',
            name: 'Egea',
            subgroups: [
              {
                id: 'fiat-egea-14-fire',
                name: 'Egea Sedan — 1.4 Fire 95 BG',
                years: '2015 - 2025',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Benzin / LPG Uyumlu',
                powerSummary: '95 BG',
                torqueSummary: '127 Nm',
                zeroToHundred: '11.5 sn',
                consumptionSummary: '6.4 L/100 km',
                gearboxSummary: '6 İleri Manuel',
                chronicRisk: 'low',
                summary: 'Türkiye’nin en çok satan otomobili. Basit atmosferik yapısı, uygun yedek parça maliyeti ve geniş servis ağı ile öne çıkar; yağ seviyesi düzenli kontrol edilmelidir.',
                chronicIssues: [
                  {
                    title: 'Yüksek Devirde Motor Yağı Eksiltme Eğilimi',
                    severity: 'medium',
                    kmRange: '20.000 - 150.000 km',
                    symptoms: 'Bakım aralığında (10.000 km) 0.5 - 1.5 litre arasında yağ azalması.',
                    solution: '5W-40 ACEA C3 (Selenia K P.E. uyumlu) tam sentetik yağ kullanılmalı ve her 2.000-3.000 km’de yağ çubuğu kontrol edilmelidir.'
                  },
                  {
                    title: 'Debriyaj Üst Merkez ve Baskı Balata Sertleşmesi',
                    severity: 'low',
                    kmRange: '60.000 - 100.000 km',
                    symptoms: 'Debriyaj pedalında gıcırtı, yukarıda kavrama veya yoğun trafikte sertleşme.',
                    solution: 'Orijinal Valeo/LUK set ile değişim ve hidrolik yağ yenilemesi yapılmalıdır.'
                  },
                  {
                    title: 'LPG Uygulamalarında Subap ve Bobin Hassasiyeti',
                    severity: 'medium',
                    kmRange: '90.000 - 140.000 km (LPG’li)',
                    symptoms: 'Rölantide tekleme, yokuşta çekiş kaybı, motor ikaz ışığı.',
                    solution: 'AFR ayarı doğru yapılmış sıralı LPG sistemi kullanılmalı ve bujiler 20.000 km’de yenilenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '843A1000 (FIRE 16V)'],
                    ['Motor Hacmi', '1.368 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Atmosferik Çok Noktalı Enjeksiyon'],
                    ['Şanzıman', '6 İleri Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.532 × 1.792 × 1.497 mm'],
                    ['Dingil Mesafesi', '2.636 mm'],
                    ['Boş Ağırlık', '1.150 kg'],
                    ['Bagaj Hacmi', '520 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana (Easy)'],
                    ['Standart Lastik', '205/55 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '95 BG (70 kW) @ 6.000 d/d'],
                    ['Maksimum Tork', '127 Nm @ 4.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.5 saniye'],
                    ['Maksimum Hız', '185 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '7.7 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.6 L / 100 km'],
                    ['Karma Tüketim', '6.4 L / 100 km'],
                    ['Yakıt Deposu', '45 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '144 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '2.95 L (5W-40 ACEA C3)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Yokuş ve Solmalarda Devir İhtiyacı',
                    category: 'Kullanım',
                    frequency: 82,
                    description: 'Atmosferik tork yapısı nedeniyle yüklü araçta 3.500-4.500 devir aralığında kullanmak gerekir.',
                    advice: 'Yokuş öncesi vites düşürmek hem performansı artırır hem de motoru zorlanmadan korur.'
                  },
                  {
                    title: '110 km/s Üzerinde Rüzgar ve Yol Sesi',
                    category: 'Yalıtım',
                    frequency: 69,
                    description: 'Özellikle alt donanımlarda davlumbaz ve kapı fitillerinden gelen yol sesi belirgindir.',
                    advice: 'Sessiz hamurlu lastik seçimi ve ilave kapı fitili yalıtımı belirgin iyileşme sağlar.'
                  },
                  {
                    title: 'Arka Bagaj Amortisörü / Yay Gıcırtısı',
                    category: 'Konfor',
                    frequency: 44,
                    description: 'Bagaj kapağı açılış mekanizması zamanla sertleşebilir.',
                    advice: 'Menteşe noktalarının periyodik yağlanması yeterlidir.'
                  }
                ]
              },
              {
                id: 'fiat-egea-16-mjet-dct',
                name: 'Egea — 1.6 MultiJet II 130 BG DCT',
                years: '2021 - 2025',
                bodyType: 'Sedan / Cross / HB',
                segment: 'C Segmenti',
                fuel: 'Dizel',
                powerSummary: '130 BG',
                torqueSummary: '320 Nm',
                zeroToHundred: '9.8 sn',
                consumptionSummary: '4.6 L/100 km',
                gearboxSummary: '6 İleri Çift Kavrama DCT',
                chronicRisk: 'low',
                summary: '320 Nm torku ile sınıfının en seri dizel motorlarından biri. Uzun yolda güçlü çekişi, düşük yakıtı ve dayanıklı motor bloğuyla yüksek kilometrelerde dahi güven verir.',
                chronicIssues: [
                  {
                    title: 'AdBlue Enjektörü Kristalleşmesi ve DPF Dolumu',
                    severity: 'medium',
                    kmRange: '60.000 - 120.000 km',
                    symptoms: 'AdBlue sistemini kontrol ettirin uyarısı ve sık rejenerasyon.',
                    solution: 'AdBlue deposu uzun süre yarım bırakılmamalı, kaliteli ürün kullanılmalıdır.'
                  },
                  {
                    title: 'DCT Kuru Kavrama Yoğun Trafik Isınması',
                    severity: 'medium',
                    kmRange: '80.000 - 130.000 km',
                    symptoms: 'Dur-kalk trafikte 1-2 geçişinde hafif kararsızlık ve titreme.',
                    solution: 'Şanzıman yağı ve mekatronik hidroliği 60.000 km’de kontrol edilmelidir.'
                  },
                  {
                    title: 'EGR Valfi Kurum Birikimi',
                    severity: 'low',
                    kmRange: '110.000 - 160.000 km',
                    symptoms: 'Alt devirlerde isteksizlik ve arıza lambası.',
                    solution: 'Emme manifoldu ve EGR temizliği ile ilk performansına döner.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '46346020 (MultiJet II)'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Değişken Geometrili Turbo + Common Rail'],
                    ['Şanzıman', '6 İleri Kuru Çift Kavrama (C635 DDCT)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.532 × 1.792 × 1.497 mm'],
                    ['Dingil Mesafesi', '2.636 mm'],
                    ['Boş Ağırlık', '1.340 kg'],
                    ['Bagaj Hacmi', '520 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '225/45 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '130 BG (96 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '320 Nm @ 1.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '9.8 saniye'],
                    ['Maksimum Hız', '208 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.4 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.1 L / 100 km'],
                    ['Karma Tüketim', '4.6 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '121 g/km'],
                    ['Emisyon Standardı', 'Euro 6d-Final'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Motor Yağı Kapasitesi', '4.8 L (0W-20 ACEA C5)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Soğuk Havada Dizel Motor Sesi',
                    category: 'Yalıtım',
                    frequency: 58,
                    description: 'İlk 5 dakikalık ısınma evresinde kabine belirgin dizel çalışma sesi yansır.',
                    advice: 'Motor ısındıktan sonra ses normal seviyeye iner; doğru viskozitede yağ önemlidir.'
                  },
                  {
                    title: '17 İnç Jantlarda Sert Süspansiyon Hissi',
                    category: 'Konfor',
                    frequency: 51,
                    description: 'Lounge paket 225/45 R17 lastiklerde keskin çukurlarda darbe hissi artar.',
                    advice: 'Lastik basınçlarını fabrika etiketi üzerinde tutmamak konforu korur.'
                  },
                  {
                    title: 'Uconnect Ekran Geç Tepki / CarPlay Kesintisi',
                    category: 'Elektronik',
                    frequency: 39,
                    description: 'Nadiren kablosuz bağlantıda donma yaşanabilir.',
                    advice: 'Ekran güç düğmesine 10 saniye basılı tutarak yeniden başlatmak sorunu çözer.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'renault',
        name: 'Renault',
        origin: 'Fransa / Türkiye (Oyak)',
        models: [
          {
            id: 'megane',
            name: 'Megane IV',
            subgroups: [
              {
                id: 'renault-megane4-15dci-edc',
                name: 'Megane IV Sedan — 1.5 dCi / Blue dCi EDC',
                years: '2016 - 2023',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Dizel',
                powerSummary: '115 BG',
                torqueSummary: '260 Nm',
                zeroToHundred: '11.2 sn',
                consumptionSummary: '4.1 L/100 km',
                gearboxSummary: '7 İleri Islak EDC (DW5)',
                chronicRisk: 'low',
                summary: 'K9K kodlu efsanevi 1.5 dCi motorun güncel versiyonu ve şık sedan tasarımıyla filo ve aile kullanımında rüştünü ispatlamış yüksek ekonomik verimli model.',
                chronicIssues: [
                  {
                    title: 'Turbo Basınç Hortumu (Intercooler) Terleme ve Çatlama',
                    severity: 'medium',
                    kmRange: '70.000 - 120.000 km',
                    symptoms: 'Hızlanmada ıslık/hava sesi, "Enjeksiyonu kontrol ettirin" uyarısı ve çekiş kaybı.',
                    solution: 'Orijinal revizyonlu kelepçeli hortum ile değişim yapılmalıdır.'
                  },
                  {
                    title: '6 İleri Kuru EDC (2016-2018) Kavrama Titremesi',
                    severity: 'medium',
                    kmRange: '90.000 - 140.000 km',
                    symptoms: 'Sıcak şanzımanda kalkış titremesi veya vites geçerken gecikme. (2019+ 7 ileri ıslak EDC çok daha dayanıklıdır.)',
                    solution: 'Kavrama adaptasyonu ve şanzıman yazılım güncellemesi ilk adımdır.'
                  },
                  {
                    title: 'AdBlue Deposu Pompa/Sensör Uyarısı (Blue dCi)',
                    severity: 'medium',
                    kmRange: '80.000 - 130.000 km',
                    symptoms: 'Egzoz emisyon kontrol uyarısı.',
                    solution: 'Depo seviyesi %20’nin altına düşürülmeden taze AdBlue eklenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'K9K Gen6 / Gen8'],
                    ['Motor Hacmi', '1.461 cc (4 Silindir, 8 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '6 Kuru (6DC) / 7 Islak EDC (7DCT300)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.632 × 1.814 × 1.443 mm'],
                    ['Dingil Mesafesi', '2.711 mm'],
                    ['Boş Ağırlık', '1.320 kg'],
                    ['Bagaj Hacmi', '503 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/55 R16 / 205/50 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '115 BG (85 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '260 Nm @ 2.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.2 saniye'],
                    ['Maksimum Hız', '190 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '4.5 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.8 L / 100 km'],
                    ['Karma Tüketim', '4.1 L / 100 km'],
                    ['Yakıt Deposu', '49 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '108 g/km'],
                    ['Emisyon Standardı', 'Euro 6d-TEMP'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Motor Yağı Kapasitesi', '4.8 L (5W-30 RN0720 / RN17)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Z-Rot ve Ön Amortisör Takoz Sesi',
                    category: 'Konfor',
                    frequency: 66,
                    description: 'Bozuk yollarda ön takımdan erken dönemde tok vuruntu sesi gelebilir.',
                    advice: 'Ekonomik parçalardır; 40-50 bin km’de Z-rot ve takoz kontrolü yapılmalıdır.'
                  },
                  {
                    title: 'Bagaj Kapağı Fitil ve Ayar Sesi',
                    category: 'Yalıtım',
                    frequency: 49,
                    description: 'Bazı serilerde arka bagaj menteşesi ve tampon birleşiminde boşluk/ses şikayeti bulunur.',
                    advice: 'Bagaj stoper lastiklerinin ayarı ile ses tamamen kesilir.'
                  },
                  {
                    title: 'R-Link 2 Ekranın Geri Görüşte Gecikmesi',
                    category: 'Elektronik',
                    frequency: 43,
                    description: 'Soğuk çalıştırmada geri vites kamerası 2-3 saniye geç açılabilir.',
                    advice: 'R-Link yazılım sürümü v7/v9’a yükseltilmelidir.'
                  }
                ]
              },
              {
                id: 'renault-megane4-13tce',
                name: 'Megane IV Sedan — 1.3 TCe 140 BG EDC',
                years: '2020 - 2025',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Benzin',
                powerSummary: '140 BG',
                torqueSummary: '240 Nm',
                zeroToHundred: '9.6 sn',
                consumptionSummary: '5.5 L/100 km',
                gearboxSummary: '7 İleri Islak EDC',
                chronicRisk: 'low',
                summary: 'Renault-Nissan-Mercedes ortaklığıyla geliştirilen H5Ht 1.3 TCe motor ve ıslak kavrama 7 ileri EDC ile sınıfının en akıcı benzinli sedanlarından biridir.',
                chronicIssues: [
                  {
                    title: 'Termostat Gövdesi Çatlağı / Su Kaçağı',
                    severity: 'high',
                    kmRange: '40.000 - 90.000 km',
                    symptoms: 'Plastik termostat kutusundan ani soğutma suyu kaçağı ve hararet riski.',
                    solution: 'Revizyonlu yeni seri termostat gövdesi takılmalı; su seviyesi düzenli gözlemlenmelidir.'
                  },
                  {
                    title: 'Direkt Enjeksiyon Emme Subap Kurumu',
                    severity: 'low',
                    kmRange: '100.000+ km',
                    symptoms: 'Yüksek kilometrede rölantide hafif dalgalanma.',
                    solution: 'Kaliteli yakıt ve RN17 onaylı düşük küllü tam sentetik yağ kullanılmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'H5Ht (M282 ortak mimari)'],
                    ['Motor Hacmi', '1.332 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Direkt Enjeksiyon + Zincirli Triger'],
                    ['Şanzıman', '7 İleri Islak Çift Kavrama (7DCT300)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.632 × 1.814 × 1.443 mm'],
                    ['Dingil Mesafesi', '2.711 mm'],
                    ['Boş Ağırlık', '1.318 kg'],
                    ['Bagaj Hacmi', '503 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/55 R16 / 205/50 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '140 BG (103 kW) @ 4.500 d/d'],
                    ['Maksimum Tork', '240 Nm @ 1.600 d/d'],
                    ['0 - 100 km/s Hızlanma', '9.6 saniye'],
                    ['Maksimum Hız', '205 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.8 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.7 L / 100 km'],
                    ['Karma Tüketim', '5.5 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '126 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Motor Yağı Kapasitesi', '5.4 L (5W-30 RN17)']
                  ]
                },
                userIssues: [
                  {
                    title: 'LPG Uyumunun Yüksek Maliyetli Olması',
                    category: 'Maliyet',
                    frequency: 54,
                    description: 'Direkt enjeksiyonlu olduğu için standart LPG kitleri uygun değildir; karma kitler yüksek maliyetlidir.',
                    advice: 'Zaten ekonomik olan 1.3 TCe motorun benzinle kullanılması önerilir.'
                  },
                  {
                    title: 'Arka Koltuk Baş Mesafesi',
                    category: 'Konfor',
                    frequency: 42,
                    description: 'Eğimli tavan çizgisi nedeniyle 1.85 m üzeri yolcular için arka baş mesafesi sınırlıdır.',
                    advice: 'Diz mesafesi geniştir; uzun boylu yolcular için ön koltuk tercih edilmelidir.'
                  },
                  {
                    title: 'Sert Plastik Alt Kapı Panelleri',
                    category: 'Yalıtım',
                    frequency: 47,
                    description: 'Alt kapı ceplerinde sert malzeme kullanımına bağlı eşya tıkırtısı oluşabilir.',
                    advice: 'Kapı içi keçe kaplama setleri ile sessizleştirilebilir.'
                  }
                ]
              }
            ]
          },
          {
            id: 'clio',
            name: 'Clio V',
            subgroups: [
              {
                id: 'renault-clio5-10tce-xtronic',
                name: 'Clio V — 1.0 TCe 90 BG X-Tronic',
                years: '2020 - 2025',
                bodyType: 'Hatchback (5 Kapı)',
                segment: 'B Segmenti',
                fuel: 'Benzin',
                powerSummary: '90 BG',
                torqueSummary: '142 Nm',
                zeroToHundred: '12.2 sn',
                consumptionSummary: '5.7 L/100 km',
                gearboxSummary: 'CVT (X-Tronic)',
                chronicRisk: 'low',
                summary: 'Şehir içi kullanım için sarsıntısız CVT şanzımanı, sınıfının en geniş bagajı (391 L) ve şık iç mekanıyla Türkiye’nin en popüler B segmenti otomobili.',
                chronicIssues: [
                  {
                    title: 'Turbo Wastegate (Aktüatör) Çubuğu Zırıltısı',
                    severity: 'low',
                    kmRange: '20.000 - 60.000 km',
                    symptoms: 'Gazdan ayak çekildiğinde kaput altından ince metalik zırıltı sesi.',
                    solution: 'Performansa zarar vermez; servislerde yazılım veya revizyonlu aktüatör klipsi ile ses azaltılır.'
                  },
                  {
                    title: 'CVT Şanzıman Yağı Eskimesi',
                    severity: 'medium',
                    kmRange: '60.000 - 90.000 km',
                    symptoms: 'Düşük hızlarda hafif uğultu veya kalkışta tereddüt.',
                    solution: 'Fabrika ömürlük dese de her 60.000 km’de NS-3 uyumlu CVT şanzıman yağı yenilenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'H4Dt (1.0 TCe)'],
                    ['Motor Hacmi', '999 cc (3 Silindir, 12 Valf)'],
                    ['Besleme', 'Turboşarj + Çok Noktalı Enjeksiyon'],
                    ['Şanzıman', 'X-Tronic CVT (Sanal 7 Oranlı)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.050 × 1.798 × 1.440 mm'],
                    ['Dingil Mesafesi', '2.583 mm'],
                    ['Boş Ağırlık', '1.148 kg'],
                    ['Bagaj Hacmi', '391 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana'],
                    ['Standart Lastik', '195/55 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '90 BG (67 kW) @ 4.800 d/d'],
                    ['Maksimum Tork', '142 Nm @ 1.750-3.750 d/d'],
                    ['0 - 100 km/s Hızlanma', '12.2 saniye'],
                    ['Maksimum Hız', '175 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.9 L / 100 km'],
                    ['Karma Tüketim', '5.7 L / 100 km'],
                    ['Yakıt Deposu', '42 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '129 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Motor Yağı Kapasitesi', '4.1 L (5W-30 RN17)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Yüksek Hızda CVT Motor Sesi',
                    category: 'Yalıtım',
                    frequency: 64,
                    description: 'Tam gaz hızlanmalarda motor devrinin sabit yukarıda kalması kabin sesini artırır.',
                    advice: 'Kademeli gaz kullanımı hem sessizliği hem de tüketimi iyileştirir.'
                  },
                  {
                    title: 'Arka Diz Mesafesi ve Yüksek Bagaj Eşiği',
                    category: 'Konfor',
                    frequency: 57,
                    description: 'Geniş bagaj uğruna arka diz mesafesi rakiplerine göre bir miktar dar tutulmuştur.',
                    advice: 'Genç aile ve şehir içi kullanım için idealdir; uzun boylu yetişkinler için ön koltuk ayarı gerekir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'toyota',
        name: 'Toyota',
        origin: 'Japonya / Türkiye (Adapazarı)',
        models: [
          {
            id: 'corolla',
            name: 'Corolla (12. Nesil)',
            subgroups: [
              {
                id: 'toyota-corolla-18-hybrid',
                name: 'Corolla Sedan — 1.8 Hybrid e-CVT',
                years: '2019 - 2025',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Hibrit (Benzin + Elektrik)',
                powerSummary: '122 / 140 BG',
                torqueSummary: '142 Nm (+163 Nm E-Motor)',
                zeroToHundred: '9.3 - 11.0 sn',
                consumptionSummary: '4.4 L/100 km',
                gearboxSummary: 'e-CVT (Planet Dişli)',
                chronicRisk: 'low',
                summary: 'Debriyaj, marş motoru, alternatör ve V-kayışı bulunmayan aşırı dayanıklı hibrit mimarisi ile mekanik arıza riski en düşük otomobillerden biridir.',
                chronicIssues: [
                  {
                    title: '12V Yardımcı Akünün Zayıflaması',
                    severity: 'medium',
                    kmRange: '3 - 4 Yıl (Kullanım sıklığına bağlı)',
                    symptoms: 'Araç uzun süre park halinde kaldığında kapıların açılmaması veya "Hibrit Sistemini Kontrol Edin" uyarısı.',
                    solution: 'Araç haftada en az 1 kez 20 dakika Ready modunda tutulmalı; zayıflayan 12V akü 45Ah kaliteli akü ile yenilenmelidir.'
                  },
                  {
                    title: 'Hibrit Batarya Soğutma Fan Filtresi Tıkanması',
                    severity: 'low',
                    kmRange: '30.000 - 60.000 km',
                    symptoms: 'Batarya soğutma parçaları bakım uyarısı ve elektrikli sürüş oranının düşmesi.',
                    solution: 'Arka koltuk altındaki hava giriş filtresi her bakımda elektrik süpürgesi veya basınçsız hava ile temizlenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '2ZR-FXE (Atkinson Çevrimi)'],
                    ['Motor Hacmi', '1.798 cc (4 Silindir) + Elektrik Motoru'],
                    ['Batarya', 'Ni-MH (2019-2022) / Li-Ion (2023+)'],
                    ['Şanzıman', 'e-CVT (Elektronik Kontrollü Planet Dişli)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.630 × 1.780 × 1.435 mm'],
                    ['Dingil Mesafesi', '2.700 mm'],
                    ['Boş Ağırlık', '1.385 kg'],
                    ['Bagaj Hacmi', '471 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çift Salıncaklı (Double Wishbone)'],
                    ['Fren Sistemi', 'Ön/Arka Disk + Rejeneratif Fren'],
                    ['Standart Lastik', '205/55 R16 / 225/45 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Sistem Gücü', '122 BG (2019-2022) / 140 BG (2023+)'],
                    ['Benzinli / Elektrik Torku', '142 Nm / 163-185 Nm'],
                    ['0 - 100 km/s Hızlanma', '11.0 sn (122 BG) / 9.3 sn (140 BG)'],
                    ['Maksimum Hız', '180 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '3.8 - 4.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.6 - 5.1 L / 100 km'],
                    ['WLTP Karma Tüketim', '4.4 L / 100 km'],
                    ['Yakıt Deposu', '43 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '100 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.2 L (0W-16 / 0W-20)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Otoyol ve Yokuşlarda e-CVT Motor Uğultusu',
                    category: 'Yalıtım',
                    frequency: 76,
                    description: 'Ani hızlanmalarda motor devri hızla yükselir ve kabinde belirgin ses duyulur.',
                    advice: '2023 makyajlı 5. nesil hibrit sisteminde bu ses önemli ölçüde azaltılmıştır.'
                  },
                  {
                    title: 'Düşük Yerden Yükseklik (Ön Tampon Sürtmesi)',
                    category: 'Kullanım',
                    frequency: 65,
                    description: '130 mm civarı yerden yükseklik sebebiyle dik kasislerde ve otopark rampalarında alt koruma sürtebilir.',
                    advice: 'Yüksek kasislerden çapraz ve yavaş geçilmelidir.'
                  },
                  {
                    title: '1.8 Motor Hacmine Bağlı MTV Dilimi',
                    category: 'Maliyet',
                    frequency: 71,
                    description: 'Motor hacmi 1.601-1.800 cc diliminde kaldığı için yıllık vergisi 1.6 altı araçlara göre yüksektir.',
                    advice: 'Yıllık 15.000 km üzeri şehir içi kullanımda yakıt tasarrufu MTV farkını rahatlıkla telafi eder.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'honda',
        name: 'Honda',
        origin: 'Japonya',
        models: [
          {
            id: 'civic',
            name: 'Civic',
            subgroups: [
              {
                id: 'honda-civic-fc5-eco',
                name: 'Civic FC5 — 1.6 i-VTEC Eco (Fabrika LPG) CVT',
                years: '2016 - 2021',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'C Segmenti',
                fuel: 'Benzin + Fabrika LPG',
                powerSummary: '125 BG',
                torqueSummary: '152 Nm',
                zeroToHundred: '11.6 sn',
                consumptionSummary: '6.7 L Benzin / 8.2 L LPG',
                gearboxSummary: 'CVT Otomatik',
                chronicRisk: 'low',
                summary: 'Fabrika çıkışlı BRC LPG sistemi, yüksek mekanik sorunsuzluğu ve sportif sürüş pozisyonu ile Türkiye’nin en gözde ikinci el sedanlarından biridir.',
                chronicIssues: [
                  {
                    title: 'C Sütunu (Arka Cam Üstü) Göçük Sorunu',
                    severity: 'medium',
                    kmRange: 'Üretim / Şasi Esnemesi (2016-2018)',
                    symptoms: 'Arka kapı üstü C sütunu birleşiminde dalgalanma veya hafif içe göçük görüntüsü.',
                    solution: '2019 makyajlı kasada takviye sacı ile çözüldü; boyasız göçük düzeltme (PDR) uygulanabilir.'
                  },
                  {
                    title: 'Klima Kondansatörü (Radyatörü) Gaz Kaçağı',
                    severity: 'medium',
                    kmRange: '40.000 - 90.000 km',
                    symptoms: 'Klimanın yaz aylarında soğutmamaya başlaması.',
                    solution: 'Honda tarafından uzatılmış garanti kapsamında revizyonlu kondansatör ile değiştirilmektedir.'
                  },
                  {
                    title: 'LPG Kullanımında Subap Ayarı İhtiyacı',
                    severity: 'low',
                    kmRange: '40.000 - 60.000 km aralıklarla',
                    symptoms: 'Soğukta rölanti dalgalanması ve yakıt tüketiminde artış.',
                    solution: 'Her 40.000 km’de mekanik subap ayarı yaptırıldığında motor 400.000+ km sorunsuz gider.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'R16B1 (i-VTEC SOHC)'],
                    ['Motor Hacmi', '1.597 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Atmosferik + Fabrika Entegre LPG'],
                    ['Şanzıman', 'CVT Sürekli Değişken Otomatik'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.648 × 1.799 × 1.407 mm'],
                    ['Dingil Mesafesi', '2.700 mm'],
                    ['Boş Ağırlık', '1.312 kg'],
                    ['Bagaj Hacmi', '519 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu (Multi-Link)'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '215/55 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '125 BG (92 kW) @ 6.500 d/d'],
                    ['Maksimum Tork', '152 Nm @ 4.300 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.6 saniye'],
                    ['Maksimum Hız', '196 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi (Benzin)', '8.9 L / 100 km'],
                    ['Şehir Dışı (Benzin)', '5.4 L / 100 km'],
                    ['Karma Tüketim', '6.7 L Benzin / ~8.2 L LPG'],
                    ['Yakıt Deposu', '46 L Benzin + 40 L Simit LPG']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '153 g/km'],
                    ['Emisyon Standardı', 'Euro 6'],
                    ['Bakım Periyodu', '10.000 km / 1 Yıl'],
                    ['CVT Yağı Değişimi', 'Her 40.000 km (Honda HCF-2)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Yol ve Lastik Sesi Yalıtımı',
                    category: 'Yalıtım',
                    frequency: 78,
                    description: 'Pütürlü asfaltta davlumbaz içinden gelen lastik uğultusu sınıf ortalamasının üzerindedir.',
                    advice: 'Davlumbaz içi ses yalıtımı ve düşük dB değerine sahip lastik kullanımı fark yaratır.'
                  },
                  {
                    title: 'Alçak Oturma ve Kasis Sürtmesi',
                    category: 'Konfor',
                    frequency: 63,
                    description: 'Sportif alçak gövde sebebiyle iniş-biniş ve yüksek kasis geçişleri dikkat ister.',
                    advice: 'Karter koruma sacı kontrol edilmeli, sert kasislerde hız iyice düşürülmelidir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bmw',
        name: 'BMW',
        origin: 'Almanya',
        models: [
          {
            id: '3-serisi',
            name: '3 Serisi',
            subgroups: [
              {
                id: 'bmw-f30-320ied',
                name: '320i ED (F30) — 1.6 Turbo 170 BG ZF8',
                years: '2013 - 2018',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'D Segmenti (Premium)',
                fuel: 'Benzin',
                powerSummary: '170 BG',
                torqueSummary: '250 Nm',
                zeroToHundred: '7.6 sn',
                consumptionSummary: '5.5 L/100 km',
                gearboxSummary: '8 İleri ZF8HP Otomatik',
                chronicRisk: 'high',
                summary: 'Arkadan itiş sürüş dinamiği ve ZF8 şanzımanın uyumuyla efsaneleşmiş F30 kasa. N13 motoru soğutma sistemi ve yağ kaçaklarına karşı hassastır; bakımlı örnek seçimi hayati önem taşır.',
                chronicIssues: [
                  {
                    title: 'N13 Motor Soğutma Sistemi Hortumları ve Genleşme Kabı',
                    severity: 'high',
                    kmRange: '80.000 - 130.000 km',
                    symptoms: 'Yüksek çalışma sıcaklığına bağlı plastik flanş, geri dönüş hortumu ve devirdaim çatlaması.',
                    solution: '100.000 km civarında tüm soğutma plastik boruları, termostat ve devirdaim önleyici olarak set halinde yenilenmelidir.'
                  },
                  {
                    title: 'Külbütör Kapağı ve Yağ Filtre Kütüğü Contası Kaçakları',
                    severity: 'high',
                    kmRange: '70.000 - 120.000 km',
                    symptoms: 'Yanık yağ kokusu, motor bloğunda yağlanma ve soğutma suyuna yağ karışma riski.',
                    solution: 'Orijinal conta setleri ile vakit kaybetmeden onarılmalı; yan sanayi conta kullanılmamalıdır.'
                  },
                  {
                    title: 'Triger Zinciri Uzaması ve Kızak Kırılması',
                    severity: 'high',
                    kmRange: '110.000 - 150.000 km',
                    symptoms: 'Soğuk çalıştırmada şakırtı sesi, eksantrik zamanlama arızası.',
                    solution: 'Yağ değişimleri 8.000-10.000 km’yi geçmemeli, ses duyulduğunda zincir seti değiştirilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'N13B16A (TwinPower Turbo)'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Twin-Scroll Turbo + Valvetronic'],
                    ['Şanzıman', '8 İleri Tork Konvertörlü ZF 8HP45'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.633 × 1.811 × 1.429 mm'],
                    ['Dingil Mesafesi', '2.810 mm'],
                    ['Boş Ağırlık', '1.495 kg'],
                    ['Bagaj Hacmi', '480 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Çift Mafsallı Yaylı Payanda'],
                    ['Arka Süspansiyon', '5 Kollu Bağımsız'],
                    ['Fren Sistemi', 'Ön / Arka Hava Kanallı Disk'],
                    ['Standart Lastik', '225/50 R17 (Run-Flat)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '170 BG (125 kW) @ 4.800 d/d'],
                    ['Maksimum Tork', '250 Nm @ 1.500-4.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '7.6 saniye'],
                    ['Maksimum Hız', '230 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '7.1 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.5 L / 100 km'],
                    ['Karma Tüketim', '5.5 L / 100 km'],
                    ['Yakıt Deposu', '60 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '127 g/km'],
                    ['Emisyon Standardı', 'Euro 6'],
                    ['Bakım Periyodu', '10.000 km (Önerilen)'],
                    ['Motor Yağı Kapasitesi', '4.25 L (5W-30 BMW LL-04)']
                  ]
                },
                userIssues: [
                  {
                    title: 'İç Kapı Tutamaklarının Erimesi / Yapışması',
                    category: 'Konfor',
                    frequency: 89,
                    description: 'Sıcak iklimde kauçuk kaplamalı kapı tutamakları eriyerek ele yapışır.',
                    advice: 'ABS plastik yedek kapak seti ile ekonomik ve kalıcı şekilde yenilenebilir.'
                  },
                  {
                    title: 'Run-Flat Lastiklerin Sertliği ve Yüksek Maliyeti',
                    category: 'Maliyet',
                    frequency: 72,
                    description: 'Sert yanaklı RFT lastikler bozuk yolda konforu azaltır ve balon yapmaya yatkındır.',
                    advice: 'Normal konfor lastiği + lastik tamir kiti kombinasyonu sürüş konforunu belirgin artırır.'
                  },
                  {
                    title: 'Yüksek Ekspertiz ve Önceki Kullanıcı Riski',
                    category: 'Kullanım',
                    frequency: 81,
                    description: 'Yazılımlı (Stage 1/2) ve ağır kullanılmış örneklerde turbo ve piston segmanı yorgunluğu sık görülür.',
                    advice: 'Alım öncesi mutlaka kompresyon testi, endoskopik silindir kontrolü ve ZF şanzıman adaptasyon değerleri okunmalıdır.'
                  }
                ]
              },
              {
                id: 'bmw-g20-320i',
                name: '320i (G20) — 1.6 Turbo 170 BG (B48B16)',
                years: '2019 - 2025',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'D Segmenti (Premium)',
                fuel: 'Benzin',
                powerSummary: '170 BG',
                torqueSummary: '250 Nm',
                zeroToHundred: '7.7 sn',
                consumptionSummary: '6.3 L/100 km',
                gearboxSummary: '8 İleri ZF8HP Otomatik',
                chronicRisk: 'low',
                summary: 'F30’un tüm zayıf noktalarını gideren modüler B48B16 motor bloğu ve rijit G20 şasisi ile hem performanslı hem çok daha dayanıklı yeni nesil 3 Serisi.',
                chronicIssues: [
                  {
                    title: 'Soğutma Sistemi Su Flanşı ve Yağ Filtre Gövdesi',
                    severity: 'medium',
                    kmRange: '80.000 - 120.000 km',
                    symptoms: 'Genleşme kabında su azalması uyarısı.',
                    solution: 'B48 ailesinde de plastik soğutma bağlantıları 100.000 km bandında kontrol edilmelidir.'
                  },
                  {
                    title: 'Ön Direksiyon Kutusu Tıkırtısı (İlk Seri)',
                    severity: 'low',
                    kmRange: '30.000 - 70.000 km',
                    symptoms: 'Park manevralarında veya bozuk zeminde direksiyondan hafif tıkırtı.',
                    solution: 'Direksiyon kutusu tamir/ayar kiti ile giderilir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'B48B16A (Modüler Blok)'],
                    ['Motor Hacmi', '1.597 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Twin-Scroll Turbo + Su Soğutmalı Intercooler'],
                    ['Şanzıman', '8 İleri ZF 8HP51'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.709 × 1.827 × 1.442 mm'],
                    ['Dingil Mesafesi', '2.851 mm'],
                    ['Boş Ağırlık', '1.545 kg'],
                    ['Bagaj Hacmi', '480 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Çift Mafsallı Alüminyum'],
                    ['Arka Süspansiyon', '5 Kollu Bağımsız'],
                    ['Fren Sistemi', 'Ön / Arka Hava Kanallı Disk'],
                    ['Standart Lastik', '225/45 R18 (M Sport Ön)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '170 BG (125 kW) @ 5.000-6.500 d/d'],
                    ['Maksimum Tork', '250 Nm @ 2.000-4.700 d/d'],
                    ['0 - 100 km/s Hızlanma', '7.7 saniye'],
                    ['Maksimum Hız', '232 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '8.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '5.3 L / 100 km'],
                    ['WLTP Karma Tüketim', '6.3 L / 100 km'],
                    ['Yakıt Deposu', '59 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '144 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 - 12.000 km'],
                    ['Motor Yağı Kapasitesi', '5.25 L (0W-20 / 5W-30 LL-04)']
                  ]
                },
                userIssues: [
                  {
                    title: 'M Sport Paketlerde Sert Süspansiyon',
                    category: 'Konfor',
                    frequency: 73,
                    description: 'M Sport şasi ve 18-19 inç RFT lastiklerle bozuk şehir yolları sert hissedilir.',
                    advice: 'Adaptif M Süspansiyon opsiyonlu araçlar konfor açısından çok daha dengelidir.'
                  },
                  {
                    title: 'Bakım ve Kasko Maliyetlerinin Yüksekliği',
                    category: 'Maliyet',
                    frequency: 66,
                    description: 'Orijinal fren, lastik ve yetkili servis maliyetleri ana akım D segmentinin üzerindedir.',
                    advice: 'ZF şanzıman yağı 80.000-100.000 km’de orijinal ZF kiti ile yenilenmelidir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mercedes',
        name: 'Mercedes-Benz',
        origin: 'Almanya',
        models: [
          {
            id: 'c-serisi',
            name: 'C Serisi (W205)',
            subgroups: [
              {
                id: 'mb-w205-c200d',
                name: 'C200d (W205) — 1.6 Dizel OM626 / OM654',
                years: '2015 - 2021',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'D Segmenti (Premium)',
                fuel: 'Dizel',
                powerSummary: '136 / 160 BG',
                torqueSummary: '300 / 360 Nm',
                zeroToHundred: '8.5 - 9.7 sn',
                consumptionSummary: '4.4 L/100 km',
                gearboxSummary: '7G / 9G-Tronic',
                chronicRisk: 'medium',
                summary: 'Makyaj öncesi (2015-2018) Renault kökenli OM626 136 BG, makyaj sonrası (2018-2021) ise tamamen Mercedes üretimi 160 BG OM654 motor ve 9G-Tronic şanzıman ile gelir.',
                chronicIssues: [
                  {
                    title: 'NOx Sensörü ve AdBlue Sistem Arızası (OM626)',
                    severity: 'high',
                    kmRange: '60.000 - 110.000 km',
                    symptoms: 'Motor arıza ışığı ve AdBlue menzil geri sayımı.',
                    solution: 'İki adet NOx sensörünün güncel parça kodlu versiyonlarla değiştirilmesi ve yazılım güncellemesi gerekir.'
                  },
                  {
                    title: 'Zincir Gerdirme ve Yağ Soğutucu Terlemesi (OM626)',
                    severity: 'medium',
                    kmRange: '120.000 - 170.000 km',
                    symptoms: 'Soğuk marşta şakırtı veya karter çevresinde yağ terlemesi.',
                    solution: 'OM654 motorlu makyajlı 2019+ kasalarda bu sorunlar büyük ölçüde giderilmiştir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'OM626 (136 BG) / OM654 (160 BG)'],
                    ['Motor Hacmi', '1.598 cc / 1.597 cc (4 Silindir)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '7G-Tronic Plus / 9G-Tronic'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.686 × 1.810 × 1.442 mm'],
                    ['Dingil Mesafesi', '2.840 mm'],
                    ['Boş Ağırlık', '1.505 kg'],
                    ['Bagaj Hacmi', '480 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', '4 Kollu Bağımsız'],
                    ['Arka Süspansiyon', '5 Kollu Bağımsız'],
                    ['Fren Sistemi', 'Ön / Arka Disk'],
                    ['Standart Lastik', '225/45 R18 (AMG)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '136 BG (OM626) / 160 BG (OM654)'],
                    ['Maksimum Tork', '300 Nm / 360 Nm'],
                    ['0 - 100 km/s Hızlanma', '9.7 sn / 8.5 sn'],
                    ['Maksimum Hız', '214 km/s / 226 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.1 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.9 L / 100 km'],
                    ['Karma Tüketim', '4.4 L / 100 km'],
                    ['Yakıt Deposu', '66 Litre (Opsiyonel Büyük Depo)']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '115 g/km'],
                    ['Emisyon Standardı', 'Euro 6 / Euro 6d-TEMP'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '6.0 L (MB 229.52)']
                  ]
                },
                userIssues: [
                  {
                    title: '100 km/s Üzerinde Ön Cam / Ayna Rüzgar Sesi',
                    category: 'Yalıtım',
                    frequency: 74,
                    description: 'Özellikle akustik cam opsiyonu olmayan ilk seri W205’lerde yan camlardan rüzgar sesi duyulur.',
                    advice: 'Akustik ön yan cam yükseltmesi ile sorun belirgin biçimde çözülür.'
                  },
                  {
                    title: 'Orta Konsol Piano Black Çizilmesi ve Gıcırtı',
                    category: 'Konfor',
                    frequency: 69,
                    description: 'Parlak siyah orta konsol kolay çizilir ve ısı değişimlerinde çıtırtı yapabilir.',
                    advice: 'Dişbudak ağacı (ahşap) konsol kaplamalı donanımlar çok daha dayanıklıdır.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'peugeot',
        name: 'Peugeot',
        origin: 'Fransa',
        models: [
          {
            id: '208',
            name: '208 (2. Nesil)',
            subgroups: [
              {
                id: 'peugeot-208-12puretech',
                name: '208 — 1.2 PureTech 100/130 BG EAT8',
                years: '2020 - 2025',
                bodyType: 'Hatchback (5 Kapı)',
                segment: 'B Segmenti',
                fuel: 'Benzin',
                powerSummary: '130 BG',
                torqueSummary: '230 Nm',
                zeroToHundred: '8.7 sn',
                consumptionSummary: '5.3 L/100 km',
                gearboxSummary: '8 İleri Aisin EAT8',
                chronicRisk: 'high',
                summary: 'Tasarımı, i-Cockpit kabini ve Aisin EAT8 tam otomatik şanzımanı ile sınıfında öne çıkar; ancak 2023 öncesi yağ içinde çalışan triger kayışı (wet belt) çok sıkı takip gerektirir.',
                chronicIssues: [
                  {
                    title: 'Yağ İçinde Çalışan Triger Kayışı (Wet Belt) Ufalanması',
                    severity: 'high',
                    kmRange: '45.000 - 80.000 km (2023 öncesi)',
                    symptoms: 'Kayıştan kopan parçacıkların yağ süzgecini tıkaması, yağ basıncı düşüklüğü uyarısı ve fren vakum pompası kaybı.',
                    solution: 'Sadece PSA B71 2297 / 2312 (yeni 5W-30 FPW9.55535/03) onaylı yağ kullanılmalı, kayış genişliği her bakımda mastar ile ölçülüp 60.000 km’de değiştirilmelidir.'
                  },
                  {
                    title: 'Motor Yağı Tüketimi (Yüksek Kilometre)',
                    severity: 'medium',
                    kmRange: '80.000 - 130.000 km',
                    symptoms: 'Segman kurumlanmasına bağlı 1.000-2.000 km’de yağ eksiltme.',
                    solution: 'Erken yağ değişimi (8.000-10.000 km) ve orijinal buji kullanımı kurumlanmayı azaltır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'EB2ADTS (1.2 PureTech)'],
                    ['Motor Hacmi', '1.199 cc (3 Silindir, 12 Valf)'],
                    ['Besleme', 'Turboşarj + Direkt Enjeksiyon'],
                    ['Şanzıman', '8 İleri Tam Otomatik (Aisin EAT8)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.055 × 1.745 × 1.430 mm'],
                    ['Dingil Mesafesi', '2.540 mm'],
                    ['Boş Ağırlık', '1.158 kg'],
                    ['Bagaj Hacmi', '311 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/45 R17 (GT)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '130 BG (96 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '230 Nm @ 1.750 d/d'],
                    ['0 - 100 km/s Hızlanma', '8.7 saniye'],
                    ['Maksimum Hız', '208 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.4 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.5 L / 100 km'],
                    ['WLTP Karma Tüketim', '5.3 L / 100 km'],
                    ['Yakıt Deposu', '44 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '121 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 - 15.000 km (Triger 60.000 km)'],
                    ['Motor Yağı Kapasitesi', '3.5 L (PSA Onaylı)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Küçük Direksiyon ve Gösterge Görüş Açısı (i-Cockpit)',
                    category: 'Kullanım',
                    frequency: 53,
                    description: 'Bazı sürüş pozisyonlarında direksiyon üst çemberi 3D göstergenin alt kısmını kapatabilir.',
                    advice: 'Koltuk yükseklik ve direksiyon eğim ayarı birlikte yapılmalıdır.'
                  },
                  {
                    title: 'Arka Kapı Açılış Darlığı ve Yaşam Alanı',
                    category: 'Konfor',
                    frequency: 67,
                    description: 'Arka koltuk giriş-çıkış açısı ve diz mesafesi rakiplerine göre daha dardır.',
                    advice: 'Genellikle 1-2 kişilik şehir içi kullanımda ideal ergonomi sunar.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'ford',
        name: 'Ford',
        origin: 'ABD / Almanya',
        models: [
          {
            id: 'focus',
            name: 'Focus (Mk4)',
            subgroups: [
              {
                id: 'ford-focus-mk4-15ecoblue',
                name: 'Focus Mk4 — 1.5 EcoBlue 120 BG 8AT',
                years: '2019 - 2024',
                bodyType: 'Sedan / Hatchback',
                segment: 'C Segmenti',
                fuel: 'Dizel',
                powerSummary: '120 BG',
                torqueSummary: '300 Nm',
                zeroToHundred: '10.2 sn',
                consumptionSummary: '4.6 L/100 km',
                gearboxSummary: '8 İleri Tork Konvertörlü',
                chronicRisk: 'medium',
                summary: 'Sınıf lideri direksiyon hissiyatı ve şasi dengesini 300 Nm torklu 1.5 EcoBlue dizel ve 8 ileri tam otomatik şanzımanla birleştirir.',
                chronicIssues: [
                  {
                    title: '7 mm Eksantrik Zinciri Kopma Riski (2019-2022)',
                    severity: 'high',
                    kmRange: '80.000 - 140.000 km',
                    symptoms: 'Üst kapaktan gelen zincir şakırtısı; kopması halinde ciddi üst kapak hasarı.',
                    solution: 'Ford tarafından revize edilen 8 mm kalınlaştırılmış eksantrik zincir kiti ve üst kapak güncellemesi yaptırılmalıdır.'
                  },
                  {
                    title: 'AdBlue ve DPF Basınç Sensörü Arızası',
                    severity: 'medium',
                    kmRange: '70.000 - 120.000 km',
                    symptoms: 'Motor arıza ışığı ve rejenerasyonun sıklaşması.',
                    solution: 'Fark basınç sensörü ve hortumları kontrol edilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'ZTDA (1.5 EcoBlue)'],
                    ['Motor Hacmi', '1.499 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '8 İleri Tam Otomatik (8F24)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.647 × 1.825 × 1.454 mm (Sedan)'],
                    ['Dingil Mesafesi', '2.700 mm'],
                    ['Boş Ağırlık', '1.387 kg'],
                    ['Bagaj Hacmi', '511 L (Sedan) / 375 L (HB)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon (1.5 EcoBlue) / Bağımsız (ST-Line)'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/60 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '120 BG (88 kW) @ 3.600 d/d'],
                    ['Maksimum Tork', '300 Nm @ 1.750-2.250 d/d'],
                    ['0 - 100 km/s Hızlanma', '10.2 saniye'],
                    ['Maksimum Hız', '193 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.3 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.1 L / 100 km'],
                    ['Karma Tüketim', '4.6 L / 100 km'],
                    ['Yakıt Deposu', '47 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '120 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '3.85 L (0W-20 WSS-M2C952-A1)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Döner Vites Seçici (Rotary Shifter) Alışma Süreci',
                    category: 'Kullanım',
                    frequency: 41,
                    description: 'Park manevralarında hızlı R-D geçişlerinde döner kumanda alışkanlık gerektirir.',
                    advice: 'Araç tam durmadan vites konumu değiştirilmemelidir.'
                  },
                  {
                    title: '8 İleri Şanzımanda Soğukta 2-3 Geçiş Hissi',
                    category: 'Konfor',
                    frequency: 49,
                    description: 'Soğuk sabahlarda ilk birkaç geçiş hafif hissedilebilir.',
                    advice: 'TCM yazılım güncellemesi ve 60.000 km’de şanzıman yağı değişimi akıcılığı korur.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };
})();
