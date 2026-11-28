(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};
  window.OtoKatalog.RawCategories = window.OtoKatalog.RawCategories || {};

  window.OtoKatalog.RawCategories.elektrikli = {
    id: 'elektrikli',
    name: 'Elektrikli Araçlar',
    shortName: 'Elektrikli Araçlar',
    blueprintType: 'electric',
    description: 'Tam elektrikli (BEV) binek ve SUV modellerinin batarya kimyası, WLTP menzil, AC/DC şarj eğrileri, kronik yazılım/donanım sorunları ve gerçek kullanım verileri.',
    brands: [
      {
        id: 'togg',
        name: 'Togg',
        origin: 'Türkiye (Gemlik)',
        models: [
          {
            id: 't10x',
            name: 'T10X',
            subgroups: [
              {
                id: 'togg-t10x-v2-uzun-menzil',
                name: 'T10X V2 RWD — Uzun Menzil (88.5 kWh)',
                years: '2023 - 2025',
                bodyType: 'C-SUV (Elektrikli)',
                segment: 'C-SUV (BEV)',
                fuel: 'Tam Elektrikli (NMC)',
                powerSummary: '218 BG (160 kW)',
                torqueSummary: '350 Nm',
                zeroToHundred: '7.8 sn',
                consumptionSummary: '523 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör (RWD)',
                chronicRisk: 'medium',
                summary: 'Türkiye’nin yerli elektrikli C-SUV modeli. 88.5 kWh bataryası, 180 kW DC hızlı şarj desteği, uçtan uca dijital kokpiti ve konforlu süspansiyonuyla öne çıkar; OTA yazılım güncellemeleriyle olgunlaşmaktadır.',
                chronicIssues: [
                  {
                    title: '12V Akü Boşalması ve Sistem Uykuya Geçmeme (İlk Yazılımlar)',
                    severity: 'medium',
                    kmRange: '0 - 25.000 km (1.4.0 öncesi)',
                    symptoms: 'Aracın sabah açılmaması veya ekranda yüksek voltaj / 12V uyarıları.',
                    solution: 'Trumore / OTA 1.4.0 ve 1.5.0 güncellemeleri ile uyku yönetimi ve 12V şarj algoritması büyük ölçüde stabilize edilmiştir.'
                  },
                  {
                    title: 'Ekran ve ADAS Sensör Kalibrasyon Uyarıları',
                    severity: 'medium',
                    kmRange: '0 - 30.000 km',
                    symptoms: 'Şerit takip, çarpışma önleyici veya ekranların anlık yeniden başlaması.',
                    solution: 'Direksiyon üzerindeki kısayol ile bilgi-eğlence sistemi sıfırlanabilir; kalıcı durumlarda yetkili servis kalibrasyonu yapılır.'
                  },
                  {
                    title: 'DC Şarj Soketi Kilit Mekanizması Hassasiyeti',
                    severity: 'low',
                    kmRange: 'Sık halka açık DC şarj',
                    symptoms: 'Şarj bitiminde tabancanın kilitli kalması veya el sıkışma hatası.',
                    solution: 'Aracı kilitleyip açmak veya bagaj içi manuel serbest bırakma telini kullanmak geçici çözüm sunar; güncel yazılımla iletişim kararlılığı artmıştır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', 'Sabit Mıknatıslı Senkron Elektrik Motoru (PMSM)'],
                    ['Batarya Kapasitesi', '88.5 kWh (Siro NMC Hücre)'],
                    ['Şanzıman', 'Tek Oranlı Sabit Redüktör'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.599 × 1.886 × 1.676 mm'],
                    ['Dingil Mesafesi', '2.890 mm'],
                    ['Boş Ağırlık', '2.126 kg'],
                    ['Bagaj Hacmi', '441 L (Koltuklar katlı: 1.515 L)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu (Multi-Link)'],
                    ['Fren Sistemi', 'Ön / Arka Disk + 3 Kademeli Rejeneratif Fren'],
                    ['Standart Lastik', '235/50 R19']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '218 BG (160 kW)'],
                    ['Maksimum Tork', '350 Nm'],
                    ['0 - 100 km/s Hızlanma', '7.8 saniye'],
                    ['Maksimum Hız', '185 km/s (Elektronik Sınırlı)']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '523 km'],
                    ['WLTP Ortalama Tüketim', '16.9 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 180 kW)', '28 dakika (%20 - %80)'],
                    ['AC Şarj Gücü', '11 kW (Opsiyonel 22 kW)']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 160.000 km (%70 Kapasite)'],
                    ['Periyodik Bakım', '40.000 km / 2 Yıl'],
                    ['Isı Pompası', 'Standart Değil (Rezistanslı Isıtma)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Isı Pompası Eksikliğine Bağlı Kış Menzil Düşüşü',
                    category: 'Kullanım',
                    frequency: 76,
                    description: 'Soğuk kış günlerinde kabin ısıtması bataryadan yüksek enerji çektiği için menzil 340-390 km bandına inebilir.',
                    advice: 'Araç şarjdayken kabini ön ısıtmak (pre-conditioning) ve koltuk ısıtmayı kullanmak menzili %10-15 korur.'
                  },
                  {
                    title: 'Servis Noktası Yoğunluğu ve Randevu Süreleri',
                    category: 'Maliyet',
                    frequency: 58,
                    description: 'Bazı şehirlerde servis randevusu ve kaporta yedek parça bekleme süresi uzayabilir.',
                    advice: 'Trumore uygulaması üzerinden erken bakım randevusu planlanmalıdır.'
                  },
                  {
                    title: 'Ön Bagaj (Frunk) Bulunmaması',
                    category: 'Konfor',
                    frequency: 41,
                    description: 'Şarj kabloları arka bagaj alt gözünde taşınmaktadır.',
                    advice: 'Bagaj düzenleyici çanta ile kablo saklama düzenli hale getirilebilir.'
                  }
                ]
              },
              {
                id: 'togg-t10x-v1-standart',
                name: 'T10X V1 RWD — Standart Menzil (52.4 kWh)',
                years: '2023 - 2025',
                bodyType: 'C-SUV (Elektrikli)',
                segment: 'C-SUV (BEV)',
                fuel: 'Tam Elektrikli (NMC)',
                powerSummary: '218 BG (160 kW)',
                torqueSummary: '350 Nm',
                zeroToHundred: '7.4 sn',
                consumptionSummary: '314 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör (RWD)',
                chronicRisk: 'medium',
                summary: 'Daha hafif 52.4 kWh bataryasıyla 0-100 hızlanmada uzun menzilden daha atik olan, şehir içi ve günlük işe gidiş-geliş odaklı giriş seviyesi T10X.',
                chronicIssues: [
                  {
                    title: 'İlk Seri Yazılım ve 12V Akü Yönetimi',
                    severity: 'medium',
                    kmRange: '0 - 20.000 km',
                    symptoms: 'Ekran donması veya uyku modundan geç uyanma.',
                    solution: 'OTA güncellemeleri tam uygulandığında kararlılık sağlanır.'
                  },
                  {
                    title: 'Yüksek Hızlı Otoyol Tüketimine Bağlı Sık Şarj İhtiyacı',
                    severity: 'low',
                    kmRange: 'Uzun Yol (120+ km/s)',
                    symptoms: '120 km/s sabit hızda net menzil 210-230 km seviyesine geriler.',
                    solution: 'Uzun yolda 105-110 km/s hız ve 180 kW DC istasyon planlaması yapılmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', 'Sabit Mıknatıslı Senkron Motor (PMSM)'],
                    ['Batarya Kapasitesi', '52.4 kWh (NMC)'],
                    ['Şanzıman', 'Tek Oranlı Sabit Redüktör'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.599 × 1.886 × 1.676 mm'],
                    ['Dingil Mesafesi', '2.890 mm'],
                    ['Boş Ağırlık', '1.949 kg'],
                    ['Bagaj Hacmi', '441 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön / Arka Disk + Rejeneratif'],
                    ['Standart Lastik', '235/55 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '218 BG (160 kW)'],
                    ['Maksimum Tork', '350 Nm'],
                    ['0 - 100 km/s Hızlanma', '7.4 saniye'],
                    ['Maksimum Hız', '185 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '314 km'],
                    ['WLTP Ortalama Tüketim', '16.7 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 180 kW)', '28 dakika (%20 - %80)'],
                    ['AC Şarj Gücü', '11 kW']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 160.000 km'],
                    ['Periyodik Bakım', '40.000 km / 2 Yıl']
                  ]
                },
                userIssues: [
                  {
                    title: 'Şehirlerarası Seyahatlerde Sık Şarj Molası',
                    category: 'Kullanım',
                    frequency: 79,
                    description: '52.4 kWh batarya uzun otoyol yolculuklarında her 180-200 km’de şarj molası gerektirir.',
                    advice: 'Ev veya iş yerinde AC şarj imkanı olan şehir içi kullanıcılar için çok ekonomiktir.'
                  },
                  {
                    title: 'V1 Paket Donanım Eksiklikleri',
                    category: 'Konfor',
                    frequency: 52,
                    description: 'Elektrikli bagaj, koltuk ısıtma ve bazı ADAS özellikleri V1’de opsiyonel veya yoktur.',
                    advice: 'Alım sırasında kış paketi ve teknoloji paketi ekli örnekler tercih edilebilir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'tesla',
        name: 'Tesla',
        origin: 'ABD / Almanya (Giga Berlin)',
        models: [
          {
            id: 'model-y',
            name: 'Model Y',
            subgroups: [
              {
                id: 'tesla-modely-rwd',
                name: 'Model Y RWD — Standart Menzil (LFP 60 kWh)',
                years: '2023 - 2025',
                bodyType: 'D-SUV (Fastback Elektrikli)',
                segment: 'D-SUV (BEV)',
                fuel: 'Tam Elektrikli (LFP Blade)',
                powerSummary: '218 / 299 BG',
                torqueSummary: '350 - 420 Nm',
                zeroToHundred: '6.9 - 7.5 sn',
                consumptionSummary: '455 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör (RWD)',
                chronicRisk: 'low',
                summary: 'Türkiye’ye özel 160 kW (%10 ÖTV dilimi) versiyonuyla büyük ilgi gören Model Y RWD; %100 şarja uygun dayanıklı BYD Blade LFP bataryası, ısı pompası ve Supercharger ağıyla referans niteliğindedir.',
                chronicIssues: [
                  {
                    title: 'Ön Üst Salıncak Rotili (Control Arm) Gıcırtısı',
                    severity: 'medium',
                    kmRange: '40.000 - 80.000 km',
                    symptoms: 'Direksiyon çevirirken ve kasislerde ön takımdan belirgin gıcırtı.',
                    solution: 'Revizyonlu salıncak değişimi ile garanti kapsamında veya kolayca giderilir.'
                  },
                  {
                    title: 'Tesla Vision (Sensörsüz) Park Mesafe Tahmin Sapması',
                    severity: 'low',
                    kmRange: 'Tüm Mesafeler',
                    symptoms: 'Ultrasonik park sensörü olmadığı için dar alanlarda kamera bazlı mesafe ölçümünde küçük sapmalar.',
                    solution: 'High Fidelity Park Assist yazılım güncellemesi ile görsel doğruluk artırılmıştır; aynalarla desteklenmelidir.'
                  },
                  {
                    title: 'Hayalet Frenleme (Phantom Braking) — Otopilot',
                    severity: 'medium',
                    kmRange: 'Otoyol / Bölünmüş Yollar',
                    symptoms: 'Adaptif hız sabitleyicide köprü gölgeleri veya yan şerit araçları nedeniyle ani yavaşlama.',
                    solution: 'Kamera kalibrasyonu güncel tutulmalı, sürücü ayağını pedal çevresinde hazır tutmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', 'Sabit Mıknatıslı Relüktans Motoru'],
                    ['Batarya Kimyası / Kapasitesi', 'LFP (BYD Blade) — ~60 kWh'],
                    ['Isı Yönetimi', 'Octovalve + Standart Isı Pompası'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.751 × 1.921 × 1.624 mm'],
                    ['Dingil Mesafesi', '2.890 mm'],
                    ['Boş Ağırlık', '1.909 kg'],
                    ['Bagaj Hacmi', '854 L (Arka + Alt) + 117 L Ön Bagaj (Frunk)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız Çift Salıncak'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön / Arka Disk + Tek Pedal Rejeneratif'],
                    ['Standart Lastik', '255/45 R19']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '159 kW (TR Özel) / 220 kW (Global)'],
                    ['0 - 100 km/s Hızlanma', '7.5 sn (TR 159 kW) / 6.9 sn'],
                    ['Maksimum Hız', '217 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '455 km'],
                    ['WLTP Ortalama Tüketim', '15.5 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 170 kW)', '24 dakika (%10 - %80)'],
                    ['AC Şarj Gücü', '11 kW']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 160.000 km'],
                    ['Zorunlu Yıllık Bakım', 'Yok (Kabin filtresi 2 yılda bir, fren bakımı önerilir)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Cam Tavan Perdesi Olmaması ve Yaz Sıcağı',
                    category: 'Konfor',
                    frequency: 78,
                    description: 'UV filtreli panoramik cam tavan Türkiye yaz sıcağında baş bölgesinde sıcaklık hissettirebilir.',
                    advice: 'Tak-çıkar güneşlik perdesi ve uzaktan klima açma özelliği büyük rahatlık sağlar.'
                  },
                  {
                    title: 'Sert Süspansiyon ve Jant Kaldırım Çizilme Riski',
                    category: 'Kullanım',
                    frequency: 74,
                    description: 'Geniş gövde ve dışa çıkık jant tasarımı nedeniyle kaldırım kenarlarında jant çizilmesi çok yaygındır.',
                    advice: 'Jant koruyucu halka ve 19 inç jant tercih edilmesi konforu ve korumayı artırır.'
                  },
                  {
                    title: 'Fiziksel Gösterge Paneli ve Düğmelerin Bulunmaması',
                    category: 'Kullanım',
                    frequency: 51,
                    description: 'Hız, silecek, torpido ve klima kontrolleri 15 inç orta ekrandan yönetilir.',
                    advice: 'Direksiyon tekerlekleri ve sesli komutlar kısa sürede alışkanlık kazandırır.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'byd',
        name: 'BYD',
        origin: 'Çin',
        models: [
          {
            id: 'atto-3',
            name: 'Atto 3',
            subgroups: [
              {
                id: 'byd-atto3-design',
                name: 'Atto 3 Design — 60.4 kWh Blade Batarya',
                years: '2023 - 2025',
                bodyType: 'C-SUV (Elektrikli)',
                segment: 'C-SUV (BEV)',
                fuel: 'Tam Elektrikli (LFP Blade)',
                powerSummary: '204 BG (150 kW)',
                torqueSummary: '310 Nm',
                zeroToHundred: '7.3 sn',
                consumptionSummary: '420 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör (FWD)',
                chronicRisk: 'low',
                summary: 'Çivi delme testinden güvenli geçen BYD Blade LFP bataryası, standart ısı pompası, V2L (araçtan cihaza enerji) özelliği ve yumuşak süspansiyonuyla çok dengeli bir aile elektriklisi.',
                chronicIssues: [
                  {
                    title: 'Standart Gelen Lastiklerin Islak Zemin Tutuş Zayıflığı',
                    severity: 'medium',
                    kmRange: '0 - 30.000 km (Fabrika Atlas Batman lastikler)',
                    symptoms: 'Islak asfaltta ve ani kalkışlarda ön tekerleklerin erken patinaja düşmesi.',
                    solution: 'Avrupa A/B ıslak zemin dereceli premium EV lastiklerine geçmek sürüş güvenliğini dramatik biçimde artırır.'
                  },
                  {
                    title: '88 kW ile Sınırlı Maksimum DC Şarj Hızı',
                    severity: 'low',
                    kmRange: 'Uzun Yol Şarjı',
                    symptoms: '150+ kW istasyonlarda dahi şarj gücü ~88 kW tepe değerinde kalır.',
                    solution: 'Düz şarj eğrisi sayesinde %30-%80 arası ~29 dakikada tamamlanır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', '8-in-1 Entegre Elektrikli Güç Ünitesi'],
                    ['Batarya Kapasitesi', '60.48 kWh (BYD Blade LFP)'],
                    ['Isı Pompası', 'Standart (Geniş Sıcaklık Aralıklı)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.455 × 1.875 × 1.615 mm'],
                    ['Dingil Mesafesi', '2.720 mm'],
                    ['Boş Ağırlık', '1.750 kg'],
                    ['Bagaj Hacmi', '440 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '235/50 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '204 BG (150 kW)'],
                    ['Maksimum Tork', '310 Nm'],
                    ['0 - 100 km/s Hızlanma', '7.3 saniye'],
                    ['Maksimum Hız', '160 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '420 km (Şehir içi: 565 km)'],
                    ['WLTP Ortalama Tüketim', '15.6 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 88 kW)', '29 dakika (%30 - %80)'],
                    ['AC Şarj / V2L Gücü', '11 kW AC / 3.3 kW V2L']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 200.000 km'],
                    ['Bakım Periyodu', '20.000 km / 1 Yıl']
                  ]
                },
                userIssues: [
                  {
                    title: 'Alışılmadık İç Mekan Tasarımı (Gitar Telli Kapı Cepleri)',
                    category: 'Konfor',
                    frequency: 43,
                    description: 'Fitness/müzik temalı iç tasarım klasik kullanıcılar için fazla sıra dışı bulunabilir.',
                    advice: 'Malzeme yumuşaklığı ve işçilik kalitesi sınıf ortalamasının üzerindedir.'
                  },
                  {
                    title: '160 km/s Elektronik Hız Limiti',
                    category: 'Kullanım',
                    frequency: 48,
                    description: 'Otoyolda 160 km/s üzerine çıkılamaz.',
                    advice: 'Elektrikli araçlarda verimli otoyol hızı zaten 110-130 km/s aralığıdır.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'renault-ev',
        name: 'Renault',
        origin: 'Fransa',
        models: [
          {
            id: 'megane-etech',
            name: 'Megane E-Tech Electric',
            subgroups: [
              {
                id: 'renault-megane-etech-ev60',
                name: 'Megane E-Tech — EV60 220 BG (60 kWh)',
                years: '2023 - 2025',
                bodyType: 'Crossover / Hatchback',
                segment: 'C Segmenti (BEV)',
                fuel: 'Tam Elektrikli (NMC)',
                powerSummary: '220 BG (160 kW)',
                torqueSummary: '300 Nm',
                zeroToHundred: '7.4 sn',
                consumptionSummary: '450 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör (FWD)',
                chronicRisk: 'low',
                summary: 'Google Automotive (OpenR Link) yerleşik işletim sistemi, 22 kW standart AC şarj desteği ve 1.6 tonluk hafif gövdesiyle son derece çevik bir elektrikli hatchback.',
                chronicIssues: [
                  {
                    title: 'Arka Kapı Kolu ve İç Trim Gıcırtıları',
                    severity: 'low',
                    kmRange: '10.000 - 40.000 km',
                    symptoms: 'Bozuk yolda kapı içi veya bagaj pandizotundan hafif ses.',
                    solution: 'Fitil ve klips kontrolü ile kolayca giderilir.'
                  },
                  {
                    title: 'Soğuk Havada DC Şarj Hızının Düşmesi',
                    severity: 'medium',
                    kmRange: 'Kış Kullanımı',
                    symptoms: 'Batarya ön ısıtma yapılmadan DC istasyona girildiğinde şarj hızının 50-60 kW’da kalması.',
                    solution: 'Yerleşik Google Haritalar’da DC şarj istasyonu hedef olarak seçildiğinde batarya otomatik ön ısıtmaya geçer.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', 'Sargılı Rotorlu Senkron Motor (Nadir Toprak Elementi İçermez)'],
                    ['Batarya Kapasitesi', '60 kWh Net (LG NMC)'],
                    ['Isı Pompası', 'Standart'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.200 × 1.768 × 1.505 mm'],
                    ['Dingil Mesafesi', '2.685 mm'],
                    ['Boş Ağırlık', '1.636 kg'],
                    ['Bagaj Hacmi', '440 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön / Arka Disk + 4 Kademeli Kulakçıklı Rejenerasyon'],
                    ['Standart Lastik', '215/45 R20']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '220 BG (160 kW)'],
                    ['Maksimum Tork', '300 Nm'],
                    ['0 - 100 km/s Hızlanma', '7.4 saniye'],
                    ['Maksimum Hız', '160 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '450 km'],
                    ['WLTP Ortalama Tüketim', '16.1 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 130 kW)', '30 dakika (%15 - %80)'],
                    ['AC Şarj Gücü', '22 kW Standart (~3 saat 15 dk tam şarj)']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 160.000 km'],
                    ['Bakım Periyodu', '30.000 km / 1 Yıl']
                  ]
                },
                userIssues: [
                  {
                    title: 'Dar Arka Cam Görüş Açısı ve Arka Diz Mesafesi',
                    category: 'Konfor',
                    frequency: 72,
                    description: 'Coupe benzeri arka tasarım iç dikiz aynasından görüşü daraltır.',
                    advice: 'Üst donanımlardaki dijital dikiz aynası (kamera) bu sorunu tamamen çözer.'
                  },
                  {
                    title: 'Direksiyon Sağında 3 Adet Kolun Bulunması',
                    category: 'Kullanım',
                    frequency: 56,
                    description: 'Vites kolu, silecek kolu ve multimedya kumandası direksiyonun sağ tarafında üst üstedir.',
                    advice: 'İlk 1 haftalık alışma sürecinde vites yerine silecek açılabilmektedir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'hyundai-ev',
        name: 'Hyundai',
        origin: 'Güney Kore',
        models: [
          {
            id: 'ioniq-5',
            name: 'IONIQ 5',
            subgroups: [
              {
                id: 'hyundai-ioniq5-77kwh',
                name: 'IONIQ 5 — 77.4 kWh AWD / 58 kWh RWD (800V)',
                years: '2022 - 2025',
                bodyType: 'C-SUV / Crossover (BEV)',
                segment: 'D-SUV Dingil Mesafesi (BEV)',
                fuel: 'Tam Elektrikli (800V E-GMP)',
                powerSummary: '170 / 325 BG',
                torqueSummary: '350 / 605 Nm',
                zeroToHundred: '5.1 - 8.5 sn',
                consumptionSummary: '481 km WLTP',
                gearboxSummary: 'Tek Oranlı Redüktör',
                chronicRisk: 'medium',
                summary: '800 Volt E-GMP platformu sayesinde 18 dakikada %10-%80 şarj olabilen, 3 metre dingil mesafesiyle devasa iç mekan sunan ödüllü elektrikli model.',
                chronicIssues: [
                  {
                    title: 'ICCU (Entegre Şarj Kontrol Ünitesi) Arızası ve 12V Akü Boşalması',
                    severity: 'high',
                    kmRange: '10.000 - 60.000 km (Geri Çağırma Kapsamlı)',
                    symptoms: 'Ekranda "Elektrik Sistemini Kontrol Edin" uyarısı, AC şarj almama ve 12V akünün bitmesi.',
                    solution: 'Hyundai global geri çağırma kapsamında ICCU yazılım güncellemesi ve gerekirse sigorta/ünite değişimini ücretsiz yapmaktadır.'
                  },
                  {
                    title: 'Bagaj Kapağı Takırtı Sesi',
                    severity: 'low',
                    kmRange: '10.000 - 40.000 km',
                    symptoms: 'Bozuk zeminde bagaj kilidi çevresinden gelen tıkırtı.',
                    solution: 'Yetkili servislerde revizyonlu bagaj stoper tamponları takılarak çözülür.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Platform', 'E-GMP 800V Mimarisi'],
                    ['Batarya Kapasitesi', '77.4 kWh (AWD) / 58 kWh (RWD)'],
                    ['Isı Pompası & V2L', 'Standart (3.6 kW İç + Dış V2L)'],
                    ['Çekiş Sistemi', 'AWD (Çift Motor) / RWD']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.635 × 1.890 × 1.605 mm'],
                    ['Dingil Mesafesi', '3.000 mm'],
                    ['Boş Ağırlık', '2.100 kg (AWD)'],
                    ['Bagaj Hacmi', '527 L + 24/57 L Ön Bagaj']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız 5 Kollu'],
                    ['Fren Sistemi', 'Ön / Arka Disk + i-Pedal Rejeneratif'],
                    ['Standart Lastik', '255/45 R20']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '325 BG (AWD) / 170 BG (RWD 58 kWh)'],
                    ['Maksimum Tork', '605 Nm (AWD) / 350 Nm (RWD)'],
                    ['0 - 100 km/s Hızlanma', '5.1 sn (AWD) / 8.5 sn (RWD)'],
                    ['Maksimum Hız', '185 km/s']
                  ],
                  tuketimMenzil: [
                    ['WLTP Karma Menzil', '481 km (77.4 AWD) / 384 km (58 RWD)'],
                    ['WLTP Ortalama Tüketim', '17.9 kWh / 100 km'],
                    ['DC Hızlı Şarj (Maks. 233 kW)', '18 dakika (%10 - %80)'],
                    ['AC Şarj Gücü', '11 kW']
                  ],
                  emisyonBakim: [
                    ['Egzoz Emisyonu', '0 g/km CO₂'],
                    ['Batarya Garantisi', '8 Yıl / 160.000 km'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl (Soğutma sıvısı 60.000 km)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Arka Cam Sileceğinin Bulunmaması (2022-2024)',
                    category: 'Kullanım',
                    frequency: 83,
                    description: 'Yağmurlu ve çamurlu havalarda arka cam hızla kirlenir ve görüş azalır.',
                    advice: 'Su itici cam kaplama uygulanması önerilir (2025 makyajında arka silecek eklenmiştir).'
                  },
                  {
                    title: 'Geniş Dönüş Çapı',
                    category: 'Konfor',
                    frequency: 59,
                    description: '3 metrelik dingil mesafesi sebebiyle dar sokaklarda U dönüşü geniştir.',
                    advice: '360 derece çevre görüş kamerası dar park alanlarında büyük kolaylık sağlar.'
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
