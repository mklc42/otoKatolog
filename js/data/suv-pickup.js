(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};
  window.OtoKatalog.RawCategories = window.OtoKatalog.RawCategories || {};

  window.OtoKatalog.RawCategories['suv-pickup'] = {
    id: 'suv-pickup',
    name: 'Arazi, SUV & Pickup',
    shortName: 'Arazi, SUV & Pickup',
    blueprintType: 'suv',
    description: '4x2 ve 4x4 SUV, Crossover, arazi araçları ve çift kabin pickup modellerinin şasi, aktarma, kronik arıza ve kullanıcı deneyim arşivi.',
    brands: [
      {
        id: 'dacia',
        name: 'Dacia',
        origin: 'Romanya / Renault Grubu',
        models: [
          {
            id: 'duster',
            name: 'Duster (2. Nesil)',
            subgroups: [
              {
                id: 'dacia-duster2-15bluedci-4x4',
                name: 'Duster II — 1.5 Blue dCi 115 BG 4x4',
                years: '2018 - 2023',
                bodyType: 'SUV (5 Kapı)',
                segment: 'C-SUV / Arazi',
                fuel: 'Dizel',
                powerSummary: '115 BG',
                torqueSummary: '260 Nm',
                zeroToHundred: '10.2 sn',
                consumptionSummary: '4.9 L/100 km',
                gearboxSummary: '6 İleri Manuel (Kısa 1. Vites)',
                chronicRisk: 'low',
                summary: 'Yüksek yaklaşma/uzaklaşma açıları, kilitlenebilir 4x4 modu ve kısa oranlı 1. vitesi sayesinde fiyatının çok üzerinde gerçek arazi kabiliyeti sunar.',
                chronicIssues: [
                  {
                    title: 'AdBlue Isıtıcı ve Enjektör Uyarısı',
                    severity: 'medium',
                    kmRange: '60.000 - 110.000 km',
                    symptoms: 'Göstergede AdBlue uyarısı ve egzoz emisyon kontrol mesajı.',
                    solution: 'Kışın donmayı önlemek için taze AdBlue kullanılmalı, arıza halinde yazılım ve enjektör temizliği yapılmalıdır.'
                  },
                  {
                    title: 'Arka Diferansiyel / Şaft Askı Bilyası Uğultusu',
                    severity: 'medium',
                    kmRange: '90.000 - 150.000 km',
                    symptoms: '70-90 km/s hızlarda araç altından gelen ritmik uğultu.',
                    solution: 'Ağır çamur ve su geçişleri sonrası diferansiyel yağı kontrol edilmelidir.'
                  },
                  {
                    title: 'Turbo Basınç Hortumu Kelepçe Gevşemesi',
                    severity: 'low',
                    kmRange: '50.000 - 100.000 km',
                    symptoms: 'Gaza basınca ıslık sesi ve güç düşüşü.',
                    solution: 'Hortum ve metal kelepçe yenilenmesi ile kolayca çözülür.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'K9K 874 (1.5 Blue dCi)'],
                    ['Motor Hacmi', '1.461 cc (4 Silindir, 8 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '6 İleri Manuel (TL8 4x4)'],
                    ['Çekiş Sistemi', 'Seçilebilir 2WD / Auto / 4WD Lock']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.341 × 1.804 × 1.682 mm'],
                    ['Yerden Yükseklik', '210 mm'],
                    ['Boş Ağırlık', '1.405 kg'],
                    ['Bagaj Hacmi', '411 L (4x4)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu (Yalnızca 4x4)'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana'],
                    ['Standart Lastik', '215/65 R16']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '115 BG (85 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '260 Nm @ 2.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '10.2 saniye'],
                    ['Maksimum Hız', '175 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.3 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.6 L / 100 km'],
                    ['Karma Tüketim', '4.9 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '128 g/km'],
                    ['Emisyon Standardı', 'Euro 6d-TEMP'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Yaklaşma / Uzaklaşma Açısı', '30° / 33°']
                  ]
                },
                userIssues: [
                  {
                    title: '100 km/s Üzerinde Yüksek Rüzgar Sesi',
                    category: 'Yalıtım',
                    frequency: 84,
                    description: 'Dik ön cam ve tavan rayları sebebiyle otoyol hızlarında rüzgar sesi belirgindir.',
                    advice: 'Kapı çift fitil uygulaması sesi kısmen azaltır.'
                  },
                  {
                    title: 'Kısa 1. Vitesin Şehir İçi Kullanımı',
                    category: 'Kullanım',
                    frequency: 62,
                    description: '4x4 modellerde arazi için çok kısa tutulan 1. vites düz yolda hemen biter.',
                    advice: 'Düz asfaltta araç 2. viteste rahatlıkla kalkış yapacak şekilde tasarlanmıştır.'
                  },
                  {
                    title: 'İç Mekan Sert Plastik Malzeme Kalitesi',
                    category: 'Konfor',
                    frequency: 71,
                    description: 'Kapı içleri ve ön göğüs sert plastiktir; kolay çizilebilir fakat temizlemesi pratiktir.',
                    advice: 'Arazi ve aile kullanımında dayanıklılık odaklı olduğu unutulmamalıdır.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'nissan',
        name: 'Nissan',
        origin: 'Japonya',
        models: [
          {
            id: 'qashqai',
            name: 'Qashqai',
            subgroups: [
              {
                id: 'nissan-qashqai-j11-15dci',
                name: 'Qashqai J11 — 1.5 dCi 115 BG DCT / Manuel',
                years: '2014 - 2021',
                bodyType: 'SUV (5 Kapı)',
                segment: 'C-SUV',
                fuel: 'Dizel',
                powerSummary: '115 BG',
                torqueSummary: '260 Nm',
                zeroToHundred: '12.3 sn',
                consumptionSummary: '4.2 L/100 km',
                gearboxSummary: '6 Manuel / 7 Islak DCT',
                chronicRisk: 'medium',
                summary: 'Crossover sınıfının öncüsü. 2019 sonrası 7 ileri ıslak DCT şanzımanla gelen 1.5 dCi kombinasyonu şehir içi ekonomisi ve yüksek ikinci el talebiyle öne çıkar.',
                chronicIssues: [
                  {
                    title: '1.6 dCi X-Tronic CVT Şanzıman Zincir Aşınması (J11 1.6 dCi)',
                    severity: 'high',
                    kmRange: '90.000 - 150.000 km',
                    symptoms: 'Hızlanmada devir dalgalanması, sarsıntı ve şanzıman uğultusu. (1.5 dCi DCT versiyonunda bu sorun yoktur.)',
                    solution: 'X-Tronic versiyonlarda 50-60 bin km’de CVT yağı değişimi şarttır.'
                  },
                  {
                    title: 'Akü Erken Zayıflaması ve Start-Stop Hatası',
                    severity: 'medium',
                    kmRange: '2 - 3 Yıl',
                    symptoms: 'Göstergede "Start/Stop Sistem Arızası" ve sensör uyarıları.',
                    solution: 'EFB / AGM tipinde yüksek marş akımlı akü ile yenilenmelidir.'
                  },
                  {
                    title: 'Turbo Basınç ve Emme Borusu Çatlaması',
                    severity: 'medium',
                    kmRange: '80.000 - 130.000 km',
                    symptoms: 'Motor arıza lambası ve yakıt tüketiminde artış.',
                    solution: 'Hava emiş hortumu ve turbo basınç sensörü kontrol edilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'K9K 872 (1.5 dCi)'],
                    ['Motor Hacmi', '1.461 cc (4 Silindir, 8 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '7 İleri Islak DCT (2019+) / 6 Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.394 × 1.806 × 1.590 mm'],
                    ['Dingil Mesafesi', '2.646 mm'],
                    ['Boş Ağırlık', '1.435 kg'],
                    ['Bagaj Hacmi', '430 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '215/60 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '115 BG (85 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '260 Nm @ 2.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '12.3 saniye'],
                    ['Maksimum Hız', '183 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '4.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.9 L / 100 km'],
                    ['Karma Tüketim', '4.2 L / 100 km'],
                    ['Yakıt Deposu', '55 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '110 g/km'],
                    ['Emisyon Standardı', 'Euro 6d-TEMP'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.8 L (5W-30 C4)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Cam Tavan Perdesi ve İç Trim Sesleri',
                    category: 'Yalıtım',
                    frequency: 59,
                    description: 'Bozuk yollarda cam tavan perdesi rayından ve orta konsoldan tıkırtı gelebilir.',
                    advice: 'Ray temizliği ve kuru PTFE yağlayıcı uygulanmalıdır.'
                  },
                  {
                    title: 'Bagaj Hacminin Aile Kullanımında Sınırlı Kalması',
                    category: 'Konfor',
                    frequency: 54,
                    description: '430 litre bagaj hacmi bazı C-SUV rakiplerine göre küçüktür.',
                    advice: 'Çift katlı bagaj zemini alt kademeye alınarak ekstra derinlik kazanılabilir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'toyota-suv',
        name: 'Toyota',
        origin: 'Japonya',
        models: [
          {
            id: 'hilux',
            name: 'Hilux',
            subgroups: [
              {
                id: 'toyota-hilux-24d4d-4x4',
                name: 'Hilux — 2.4 D-4D 150 BG 4x4 Invincible',
                years: '2016 - 2025',
                bodyType: 'Pickup (Çift Kabin)',
                segment: 'Pickup / 4x4 Ticari-Arazi',
                fuel: 'Dizel',
                powerSummary: '150 BG',
                torqueSummary: '400 Nm',
                zeroToHundred: '12.8 sn',
                consumptionSummary: '7.8 L/100 km',
                gearboxSummary: '6 İleri Otomatik (4H/4L)',
                chronicRisk: 'low',
                summary: 'Merdiven şasisi, arka diferansiyel kilidi ve 400 Nm torklu 2GD-FTV motoruyla dünya çapında dayanıklılık referansı kabul edilen pickup.',
                chronicIssues: [
                  {
                    title: 'DPF (Partikül Filtresi) Sık Rejenerasyon ve 5. Enjektör Kurumu',
                    severity: 'medium',
                    kmRange: '60.000 - 120.000 km',
                    symptoms: 'Şehir içi kısa mesafe kullanımlarda DPF dolu uyarısı ve beyaz duman.',
                    solution: 'Manuel DPF temizleme düğmesi kullanılmalı ve uzun yol sürüşleri ihmal edilmemelidir.'
                  },
                  {
                    title: 'Arka Makas Burçlarından Gıcırtı',
                    severity: 'low',
                    kmRange: '50.000+ km',
                    symptoms: 'Yüksüz kullanımda kasis geçişlerinde arka akstan ses.',
                    solution: 'Makas ara pedleri ve poliüretan burç bakımı ile ses kesilir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '2GD-FTV (Zincirli Triger)'],
                    ['Motor Hacmi', '2.393 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Değişken Geometrili Turbo + Common Rail'],
                    ['Şanzıman', '6 İleri Tork Konvertörlü Otomatik'],
                    ['Çekiş Sistemi', '2H / 4H / 4L + Arka Diferansiyel Kilidi']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '5.325 × 1.855 × 1.815 mm'],
                    ['Yerden Yükseklik', '289 mm (Su Geçişi: 700 mm)'],
                    ['Boş Ağırlık', '2.135 kg'],
                    ['Taşıma / Çekme Kapasitesi', '1.000 kg / 3.500 kg']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız Çift Salıncak + Helezon Yay'],
                    ['Arka Süspansiyon', 'Sabit Aks + Yaprak Makas'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana'],
                    ['Standart Lastik', '265/60 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '150 BG (110 kW) @ 3.400 d/d'],
                    ['Maksimum Tork', '400 Nm @ 1.600-2.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '12.8 saniye'],
                    ['Maksimum Hız', '170 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '9.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.9 L / 100 km'],
                    ['Karma Tüketim', '7.8 L / 100 km'],
                    ['Yakıt Deposu', '80 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '204 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '7.5 L (0W-30 / 5W-30 ACEA C2)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Yüksüz Kullanımda Arka Kısmın Sekmesi',
                    category: 'Konfor',
                    frequency: 79,
                    description: 'Yaprak makaslı ağır yük süspansiyonu boş kasada bozuk yollarda zıplama hissi verir.',
                    advice: 'Kasa içine 80-100 kg sabit yük veya konfor tipi amortisör yükseltmesi sürüşü yumuşatır.'
                  },
                  {
                    title: 'Şehir İçi Park ve Manevra Boyutu',
                    category: 'Kullanım',
                    frequency: 66,
                    description: '5.32 metre uzunluk dar sokak ve kapalı otoparklarda manevrayı zorlaştırır.',
                    advice: '360 derece kamera ve geri görüş park sensörleri aktif kullanılmalıdır.'
                  }
                ]
              }
            ]
          },
          {
            id: 'rav4',
            name: 'RAV4 (XA50)',
            subgroups: [
              {
                id: 'toyota-rav4-25hybrid-awdi',
                name: 'RAV4 — 2.5 Hybrid 222 BG AWD-i',
                years: '2019 - 2025',
                bodyType: 'SUV (5 Kapı)',
                segment: 'D-SUV',
                fuel: 'Hibrit (Benzin + Elektrik)',
                powerSummary: '222 BG',
                torqueSummary: '221 Nm (+202/121 Nm E-Motor)',
                zeroToHundred: '8.1 sn',
                consumptionSummary: '5.6 L/100 km',
                gearboxSummary: 'e-CVT (AWD-i)',
                chronicRisk: 'low',
                summary: 'Arka aksı bağımsız elektrik motoruyla tahrik eden AWD-i sistemi, 580 litrelik bagajı ve 5.5 litre civarı şehir içi tüketimiyle aile ve uzun yol için benzersiz bir D-SUV.',
                chronicIssues: [
                  {
                    title: 'Yüksek Voltaj Arka Kablo Konnektörü Korozyonu (Cablegate)',
                    severity: 'medium',
                    kmRange: '60.000 - 120.000 km (Tuzlu kış yolları)',
                    symptoms: 'AM radyoda parazit ve hibrit sistem arıza uyarısı.',
                    solution: '2022 sonrası modellerde koruyucu kapak iyileştirilmiştir; önceki yıllarda korozyon koruyucu sprey veya revizyonlu soket uygulanır.'
                  },
                  {
                    title: '12V Akü Boşalması (Uzun Park Halinde)',
                    severity: 'low',
                    kmRange: '3 - 4 Yıl',
                    symptoms: 'Aracın çalışmaması ve çoklu ikaz ışıkları.',
                    solution: 'Uzun süre kullanılmayacaksa akü bakımı yapılmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'A25A-FXS (Dynamic Force 2.5)'],
                    ['Motor Hacmi', '2.487 cc (4 Silindir) + 2 Elektrik Motoru'],
                    ['Şanzıman', 'e-CVT'],
                    ['Çekiş Sistemi', 'AWD-i (Elektrikli Arka Aks)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.600 × 1.855 × 1.685 mm'],
                    ['Dingil Mesafesi', '2.690 mm'],
                    ['Boş Ağırlık', '1.690 kg'],
                    ['Bagaj Hacmi', '580 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çift Salıncak'],
                    ['Fren Sistemi', 'Ön/Arka Disk + Rejeneratif'],
                    ['Standart Lastik', '225/60 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Toplam Sistem Gücü', '222 BG (163 kW)'],
                    ['0 - 100 km/s Hızlanma', '8.1 saniye'],
                    ['Maksimum Hız', '180 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.1 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.0 L / 100 km'],
                    ['WLTP Karma Tüketim', '5.6 L / 100 km'],
                    ['Yakıt Deposu', '55 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '128 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.5 L (0W-16)']
                  ]
                },
                userIssues: [
                  {
                    title: '2.5 Litre Motor Hacmine Bağlı Yüksek MTV',
                    category: 'Maliyet',
                    frequency: 81,
                    description: 'Türkiye vergi sisteminde 2.001-2.500 cc dilimi nedeniyle yıllık MTV yüksektir.',
                    advice: 'Düşük bakım masrafı ve sorunsuzluk uzun vadede toplam sahip olma maliyetini dengeler.'
                  },
                  {
                    title: 'Otoyolda Motor ve Ayna Rüzgar Sesi',
                    category: 'Yalıtım',
                    frequency: 58,
                    description: '130 km/s üzerinde büyük yan aynalar ve CVT devir yükselmesi duyulur.',
                    advice: '110-120 km/s sabit hızlarda hem çok sessiz hem oldukça ekonomiktir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'peugeot-suv',
        name: 'Peugeot',
        origin: 'Fransa',
        models: [
          {
            id: '3008',
            name: '3008 (2. Nesil)',
            subgroups: [
              {
                id: 'peugeot-3008-15bluehdi',
                name: '3008 II — 1.5 BlueHDi 130 BG EAT8',
                years: '2019 - 2024',
                bodyType: 'SUV (5 Kapı)',
                segment: 'C-SUV',
                fuel: 'Dizel',
                powerSummary: '130 BG',
                torqueSummary: '300 Nm',
                zeroToHundred: '11.5 sn',
                consumptionSummary: '4.5 L/100 km',
                gearboxSummary: '8 İleri Aisin EAT8',
                chronicRisk: 'medium',
                summary: 'Tasarımı ve Aisin EAT8 şanzımanı ile C-SUV liderlerinden biri. DV5 1.5 dizel motorda AdBlue deposu ve 7 mm eksantrik zinciri mutlaka bilinmesi gereken konulardır.',
                chronicIssues: [
                  {
                    title: 'AdBlue Deposu Pompa/Sensör Arızası (Ürea İkazı)',
                    severity: 'high',
                    kmRange: '50.000 - 110.000 km',
                    symptoms: 'Göstergede UREA ışığı ve "1.100 km sonra çalıştırma engellenecek" uyarısı.',
                    solution: 'Depo içi pompa entegre olduğu için genellikle komple revizyonlu depo değişimi gerekir; anti-kristalizasyon katkısı önleyici olabilir.'
                  },
                  {
                    title: '7 mm Eksantrik Zinciri Gevşemesi / Kopması (2019-2022)',
                    severity: 'high',
                    kmRange: '80.000 - 140.000 km',
                    symptoms: 'Üst kapakta şakırtı sesi.',
                    solution: 'Stellantis’in 8 mm güçlendirilmiş eksantrik kiti ve 5W-30 RCP yağ geçişi ile sorun kalıcı olarak çözülür.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DV5RC (1.5 BlueHDi)'],
                    ['Motor Hacmi', '1.499 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '8 İleri Aisin EAT8'],
                    ['Çekiş Sistemi', 'Önden Çekiş (Grip Control Ops.)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.447 × 1.841 × 1.624 mm'],
                    ['Dingil Mesafesi', '2.675 mm'],
                    ['Boş Ağırlık', '1.429 kg'],
                    ['Bagaj Hacmi', '520 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Torsiyon Çubuğu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '225/55 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '130 BG (96 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '300 Nm @ 1.750 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.5 saniye'],
                    ['Maksimum Hız', '192 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.1 L / 100 km'],
                    ['Karma Tüketim', '4.5 L / 100 km'],
                    ['Yakıt Deposu', '53 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '118 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.0 L (5W-30 Stellantis FPW9.55535/03)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Klima Kontrollerinin Ekrana Gömülü Olması',
                    category: 'Kullanım',
                    frequency: 63,
                    description: 'Sıcaklık ayarı için fiziksel çevirmeli düğme bulunmaz; piyano tuşundan ekrana geçmek gerekir.',
                    advice: 'Otomatik modda bırakıp yalnızca dereceyi ekrandan değiştirmek pratiktir.'
                  },
                  {
                    title: 'Arka Kapı Altı Çamur Birikimi',
                    category: 'Konfor',
                    frequency: 44,
                    description: 'Yağmurlu havalarda marşpiyel fitillerinde çamur toplanabilir.',
                    advice: 'Kapı alt fitilleri yıkama sonrası silinmelidir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'ford-suv',
        name: 'Ford',
        origin: 'ABD / Avrupa',
        models: [
          {
            id: 'ranger',
            name: 'Ranger',
            subgroups: [
              {
                id: 'ford-ranger-20biturbo',
                name: 'Ranger Wildtrak — 2.0 EcoBlue Bi-Turbo 213 BG 4x4',
                years: '2019 - 2024',
                bodyType: 'Pickup (Çift Kabin)',
                segment: 'Pickup / 4x4',
                fuel: 'Dizel',
                powerSummary: '213 BG',
                torqueSummary: '500 Nm',
                zeroToHundred: '9.0 sn',
                consumptionSummary: '8.8 L/100 km',
                gearboxSummary: '10 İleri Otomatik (10R80)',
                chronicRisk: 'medium',
                summary: '500 Nm torku, 10 ileri otomatik şanzımanı ve SUV’a yakın kabin konforuyla hem arazi hem uzun yol performansında sınıf lideri pickup.',
                chronicIssues: [
                  {
                    title: 'Yağ İçinde Çalışan Triger Kayışı (Wet Belt)',
                    severity: 'high',
                    kmRange: '100.000 - 150.000 km',
                    symptoms: 'Yanlış yağ veya gecikmiş bakım durumunda kayış parçalarının yağ pompasını tıkaması.',
                    solution: 'Kesinlikle Ford WSS-M2C950-A 0W-30 yağ kullanılmalı ve kayış 100-120 bin km’de yenilenmelidir.'
                  },
                  {
                    title: '10 İleri Şanzıman Vites Geçiş Kararsızlığı / CDF Tamburu',
                    severity: 'medium',
                    kmRange: '80.000 - 140.000 km',
                    symptoms: '3-4 veya 7-8 geçişlerinde sert vuruntu veya gecikme.',
                    solution: 'Şanzıman yazılım adaptasyonu ve 60-80 bin km’de Mercon ULV yağ değişimi önerilir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'YN2X (2.0 EcoBlue Bi-Turbo)'],
                    ['Motor Hacmi', '1.996 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Çift Turboşarj (Seri) + Common Rail'],
                    ['Şanzıman', '10 İleri Otomatik (10R80)'],
                    ['Çekiş Sistemi', '2H / 4H / 4L + Arka Kilitli Diferansiyel']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '5.359 × 1.867 × 1.848 mm'],
                    ['Su Geçiş Derinliği', '800 mm'],
                    ['Boş Ağırlık', '2.246 kg'],
                    ['Çekme Kapasitesi', '3.500 kg']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız Çift Salıncak'],
                    ['Arka Süspansiyon', 'Sabit Aks + Yaprak Makas'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana'],
                    ['Standart Lastik', '265/60 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '213 BG (156 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '500 Nm @ 1.750-2.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '9.0 saniye'],
                    ['Maksimum Hız', '180 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '10.4 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.9 L / 100 km'],
                    ['WLTP Karma Tüketim', '8.8 L / 100 km'],
                    ['Yakıt Deposu', '80 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '228 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '6.7 L (0W-30 WSS-M2C950-A)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Şehir İçi Yakıt Tüketiminin 11-12 L Bandına Çıkması',
                    category: 'Maliyet',
                    frequency: 72,
                    description: '2.2 ton üzeri ağırlık ve geniş lastikler nedeniyle kısa mesafe tüketimi yüksektir.',
                    advice: 'Uzun yolda 90-100 km/s sabit hızda 7.5-8.0 L aralığına iner.'
                  },
                  {
                    title: 'Elektrikli Kasa Sürgüsü (Roller Shutter) Kanallarının Kirlenmesi',
                    category: 'Kullanım',
                    frequency: 51,
                    description: 'Tozlu ve çamurlu arazide sürgü rayları sıkışabilir.',
                    advice: 'Raylar düzenli yıkanıp silikon sprey ile temiz tutulmalıdır.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'hyundai-suv',
        name: 'Hyundai',
        origin: 'Güney Kore',
        models: [
          {
            id: 'tucson',
            name: 'Tucson (NX4)',
            subgroups: [
              {
                id: 'hyundai-tucson-nx4-16tgdi',
                name: 'Tucson NX4 — 1.6 T-GDI 180 BG 7DCT',
                years: '2021 - 2025',
                bodyType: 'SUV (5 Kapı)',
                segment: 'C-SUV',
                fuel: 'Benzin',
                powerSummary: '180 BG',
                torqueSummary: '265 Nm',
                zeroToHundred: '9.0 sn',
                consumptionSummary: '7.1 L/100 km',
                gearboxSummary: '7 İleri Kuru DCT',
                chronicRisk: 'low',
                summary: 'Geniş iç mekanı, 620 litreye varan bagaj hacmi, zengin güvenlik donanımı ve 180 BG canlı performansıyla öne çıkan modern C-SUV.',
                chronicIssues: [
                  {
                    title: '7 İleri Kuru DCT Şanzıman Aşırı Isınma Uyarısı',
                    severity: 'medium',
                    kmRange: 'Yoğun yokuş / dur-kalk trafik',
                    symptoms: 'Dik yokuş trafiğinde ekranda şanzıman sıcaklığı yüksek uyarısı ve kavrama kokusu.',
                    solution: 'Sıkışık yokuş trafiğinde yarım gazla tutmak yerine frenle tam durup ilerlemek kavramayı korur.'
                  },
                  {
                    title: 'GPF (Benzin Partikül Filtresi) Doluluk İkazı',
                    severity: 'low',
                    kmRange: '15.000 - 40.000 km (Kısa mesafe)',
                    symptoms: 'Sürekli kısa mesafe şehir içi kullanımda egzoz filtresi uyarısı.',
                    solution: 'Otoyolda 3.500-4.000 devirde 15-20 dakikalık sürüş ile kendiliğinden temizlenir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'G4FP (Smartstream CVVD)'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + CVVD Değişken Subap Süresi'],
                    ['Şanzıman', '7 İleri Kuru Çift Kavrama (7DCT)'],
                    ['Çekiş Sistemi', '4x2 (FWD) / 4x4 (HTRAC)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.500 × 1.865 × 1.650 mm'],
                    ['Dingil Mesafesi', '2.680 mm'],
                    ['Boş Ağırlık', '1.530 kg'],
                    ['Bagaj Hacmi', '620 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '235/50 R19 (Elite Plus)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '180 BG (132 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '265 Nm @ 1.500-4.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '9.0 saniye'],
                    ['Maksimum Hız', '201 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '8.8 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.1 L / 100 km'],
                    ['WLTP Karma Tüketim', '7.1 L / 100 km'],
                    ['Yakıt Deposu', '54 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '161 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.8 L (0W-20 API SP)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Şehir İçi Yakıt Tüketimi (9.5 - 11 L Gerçek Kullanım)',
                    category: 'Maliyet',
                    frequency: 81,
                    description: '180 BG turbo benzinli motor ve SUV ağırlığı yoğun trafikte tüketimi yükseltir.',
                    advice: 'Eco sürüş modu ve sakin gaz tepkileri tüketimi 1-1.5 L aşağı çeker.'
                  },
                  {
                    title: 'Parlak Siyah Orta Konsolda Parmak İzi ve Yansıma',
                    category: 'Kullanım',
                    frequency: 60,
                    description: 'Dokunmatik klima paneli toz ve parmak izini belirgin gösterir.',
                    advice: 'Mat koruyucu ekran filmi uygulanması hem parlamayı hem çizilmeyi önler.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chery',
        name: 'Chery',
        origin: 'Çin',
        models: [
          {
            id: 'tiggo-7-pro',
            name: 'Tiggo 7 Pro',
            subgroups: [
              {
                id: 'chery-tiggo7pro-16tgdi',
                name: 'Tiggo 7 Pro — 1.6 TGDI 183 BG 7DCT',
                years: '2023 - 2025',
                bodyType: 'SUV (5 Kapı)',
                segment: 'C-SUV',
                fuel: 'Benzin',
                powerSummary: '183 BG',
                torqueSummary: '275 Nm',
                zeroToHundred: '9.2 sn',
                consumptionSummary: '8.6 L/100 km',
                gearboxSummary: '7 İleri Islak DCT (Getrag)',
                chronicRisk: 'low',
                summary: 'Fiyatına göre sunduğu üst düzey donanım, 183 BG Acteco motor ve ıslak kavrama 7DCT şanzımanıyla Türkiye pazarında hızla yaygınlaşan C-SUV.',
                chronicIssues: [
                  {
                    title: 'Multimedya ve Kamera Sistemi Yazılım Donmaları',
                    severity: 'low',
                    kmRange: '0 - 30.000 km',
                    symptoms: '360 derece kamera veya CarPlay geçişlerinde ekran gecikmesi.',
                    solution: 'Yetkili servis yazılım güncellemeleri ile kararlılık artırılmıştır.'
                  },
                  {
                    title: 'Ön Disk Eğilmesi / Fren Titremesi (Erken Seri)',
                    severity: 'low',
                    kmRange: '15.000 - 40.000 km',
                    symptoms: 'Yüksek hızda frenlemede direksiyonda hafif titreşim.',
                    solution: 'Sıcak diskle yıkama yapılmamalı, gerekirse disk torna/değişim uygulanmalıdır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'SQRF4J16 (Acteco 1.6 TGDI)'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Direkt Enjeksiyon'],
                    ['Şanzıman', '7 İleri Islak Çift Kavrama (Getrag)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.500 × 1.842 × 1.705 mm'],
                    ['Dingil Mesafesi', '2.670 mm'],
                    ['Boş Ağırlık', '1.540 kg'],
                    ['Bagaj Hacmi', '475 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Çok Kollu'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '225/60 R18']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '183 BG (135 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '275 Nm @ 2.000-4.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '9.2 saniye'],
                    ['Maksimum Hız', '200 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '10.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.2 L / 100 km'],
                    ['WLTP Karma Tüketim', '8.6 L / 100 km'],
                    ['Yakıt Deposu', '51 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '195 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '4.3 L (5W-30 API SP)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Şehir İçi Yüksek Yakıt Tüketimi',
                    category: 'Maliyet',
                    frequency: 86,
                    description: 'Dur-kalk şehir trafiğinde ortalama tüketim 10.5 - 12.5 L/100 km seviyelerine ulaşabilmektedir.',
                    advice: 'Eco modu aktif ve ani hızlanmalardan kaçınılarak tüketim 9 L bandına çekilebilir.'
                  },
                  {
                    title: 'Şerit Takip ve Sesli Uyarıların Fazla Müdahaleci Olması',
                    category: 'Kullanım',
                    frequency: 64,
                    description: 'Sürüş asistanları dar şeritlerde direksiyona sert müdahale edebilir.',
                    advice: 'Asistan hassasiyeti araç ayarları menüsünden "Sadece Uyarı" seviyesine alınabilir.'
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
