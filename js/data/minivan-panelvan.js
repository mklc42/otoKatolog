(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};
  window.OtoKatalog.RawCategories = window.OtoKatalog.RawCategories || {};

  window.OtoKatalog.RawCategories['minivan-panelvan'] = {
    id: 'minivan-panelvan',
    name: 'Minivan & Panelvan',
    shortName: 'Minivan & Panelvan',
    blueprintType: 'van',
    description: 'Hafif ticari kombi, camlı minivan, panelvan ve VIP minibüslerin yük kapasitesi, motor dayanıklılığı, kronik arızaları ve işletme verileri.',
    brands: [
      {
        id: 'fiat-van',
        name: 'Fiat',
        origin: 'İtalya / Türkiye (Tofaş)',
        models: [
          {
            id: 'doblo',
            name: 'Doblo (D2 / 263)',
            subgroups: [
              {
                id: 'fiat-doblo-16mjet',
                name: 'Doblo Combi — 1.6 MultiJet 105 / 120 BG',
                years: '2015 - 2022',
                bodyType: 'Minivan / Combi (5 Kapı)',
                segment: 'Hafif Ticari (LAV)',
                fuel: 'Dizel',
                powerSummary: '105 / 120 BG',
                torqueSummary: '290 / 320 Nm',
                zeroToHundred: '12.3 - 13.4 sn',
                consumptionSummary: '5.2 L/100 km',
                gearboxSummary: '6 İleri Manuel',
                chronicRisk: 'low',
                summary: 'Bağımsız Bi-Link arka süspansiyonu, yüksek tavanlı ferah kabini, 1 ton taşıma kapasitesi ve 320 Nm torklu 1.6 MultiJet motoruyla Türkiye’nin en çok tercih edilen hafif ticarisi.',
                chronicIssues: [
                  {
                    title: 'DPF ve EGR Valfi Tıkanması (Şehir İçi Dağıtım)',
                    severity: 'medium',
                    kmRange: '90.000 - 150.000 km',
                    symptoms: 'Çekiş düşüklüğü, motor arıza ışığı ve yakıt artışı.',
                    solution: 'Düzenli uzun yol rejenerasyonu ve 100.000 km civarında EGR/boğaz kelebeği temizliği önerilir.'
                  },
                  {
                    title: 'Çift Kütleli Volan ve Baskı Balata Aşınması',
                    severity: 'medium',
                    kmRange: '120.000 - 180.000 km',
                    symptoms: 'Rölantide titreme, kalkışta vuruntu ve pedalda sertleşme.',
                    solution: 'Yüklü araçta düşük devirde yüksek viteste zorlamaktan kaçınılmalıdır.'
                  },
                  {
                    title: 'Sürgülü Yan Kapı Makarası ve Kilit Mekanizması',
                    severity: 'low',
                    kmRange: '70.000+ km (Yoğun Kullanım)',
                    symptoms: 'Yan kapının zor kapanması veya raydan ses gelmesi.',
                    solution: 'Alt-orta makara rulmanları ekonomik şekilde yenilenebilir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '263A3000 / 55280444 (MultiJet II)'],
                    ['Motor Hacmi', '1.598 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '6 İleri Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.406 × 1.832 × 1.845 mm'],
                    ['Dingil Mesafesi', '2.755 mm (Maxi: 3.105 mm)'],
                    ['Boş Ağırlık', '1.460 kg'],
                    ['Bagaj / Yük Hacmi', '790 L (Koltuklar katlı: 3.200 L)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Bi-Link'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Kampana'],
                    ['Standart Lastik', '195/60 R16C']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '120 BG (88 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '320 Nm @ 1.750 d/d'],
                    ['0 - 100 km/s Hızlanma', '12.3 saniye'],
                    ['Maksimum Hız', '172 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.1 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.7 L / 100 km'],
                    ['Karma Tüketim', '5.2 L / 100 km'],
                    ['Yakıt Deposu', '60 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '137 g/km'],
                    ['Emisyon Standardı', 'Euro 6'],
                    ['Bakım Periyodu', '20.000 km (Önerilen 10-15 bin km)'],
                    ['Motor Yağı Kapasitesi', '4.8 L (0W-30 / 5W-30 ACEA C2)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Ticari Ruhsat Sebebiyle Yıllık Muayene ve Hız Limitleri',
                    category: 'Maliyet',
                    frequency: 88,
                    description: 'Kamyonet ruhsatlı (N1) versiyonlar her yıl muayeneye girer ve köprü/hız sınırları otomobilden farklıdır.',
                    advice: 'Aile kullanımında otomobil ruhsatlı (M1) versiyonlar tercih edilebilir.'
                  },
                  {
                    title: 'Yüksek Gövdeye Bağlı Yan Rüzgar Etkisi',
                    category: 'Konfor',
                    frequency: 57,
                    description: '110 km/s üzeri hızlarda ve rüzgarlı viyadüklerde rüzgar sesi ve gövde salınımı hissedilir.',
                    advice: 'Ticari C sınıfı lastik basınçları yük durumuna göre ayarlanmalıdır.'
                  }
                ]
              }
            ]
          },
          {
            id: 'fiorino',
            name: 'Fiorino',
            subgroups: [
              {
                id: 'fiat-fiorino-13mjet',
                name: 'Fiorino Combi — 1.3 MultiJet 95 BG',
                years: '2016 - 2024',
                bodyType: 'Kompakt Minivan (5 Kapı)',
                segment: 'Kompakt Hafif Ticari',
                fuel: 'Dizel',
                powerSummary: '95 BG',
                torqueSummary: '200 Nm',
                zeroToHundred: '11.9 sn',
                consumptionSummary: '4.5 L/100 km',
                gearboxSummary: '5 İleri Manuel',
                chronicRisk: 'low',
                summary: 'Kompakt boyutları, çok düşük yakıt ve bakım maliyeti, zincirli 1.3 MultiJet motoruyla esnaf ve küçük ailelerin vazgeçilmez ekonomik aracı.',
                chronicIssues: [
                  {
                    title: 'Triger Zinciri Uzaması ve Şakırtı',
                    severity: 'medium',
                    kmRange: '120.000 - 170.000 km',
                    symptoms: 'Soğuk ilk çalıştırmada motorun sol tarafından gelen metalik şakırtı.',
                    solution: 'Ses başladığında zincir, gergi ve palet seti komple yenilenmelidir.'
                  },
                  {
                    title: 'Ön Amortisör Takozu ve Z-Rot Sesi',
                    severity: 'low',
                    kmRange: '40.000 - 70.000 km',
                    symptoms: 'Çukurlarda ön takımdan takırtı.',
                    solution: 'Ekonomik parçalardır; orijinal takoz ile hızlıca çözülür.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', '330A1000 (1.3 MultiJet II)'],
                    ['Motor Hacmi', '1.248 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Değişken Geometrili Turbo + Common Rail'],
                    ['Şanzıman', '5 İleri Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '3.957 × 1.716 × 1.721 mm'],
                    ['Dingil Mesafesi', '2.513 mm'],
                    ['Boş Ağırlık', '1.255 kg'],
                    ['Bagaj Hacmi', '356 L (Koltuklar katlı: 2.500 L)']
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
                    ['Maksimum Güç', '95 BG (70 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '200 Nm @ 1.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.9 saniye'],
                    ['Maksimum Hız', '167 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '5.5 L / 100 km'],
                    ['Şehir Dışı Tüketim', '3.9 L / 100 km'],
                    ['Karma Tüketim', '4.5 L / 100 km'],
                    ['Yakıt Deposu', '45 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '118 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '10.000 - 15.000 km'],
                    ['Motor Yağı Kapasitesi', '3.2 L (0W-30 ACEA C2)']
                  ]
                },
                userIssues: [
                  {
                    title: '5. Vites Oranının Otoyolda Kısa Kalması',
                    category: 'Yalıtım',
                    frequency: 73,
                    description: '6. vites olmadığı için 120 km/s hızda motor 3.000 devir üzerinde çalışır ve kabin sesi artar.',
                    advice: '90-105 km/s aralığı hem yakıt hem sessizlik açısından en verimli aralıktır.'
                  },
                  {
                    title: 'Arka Koltuk Dikliği ve Kısa Minder',
                    category: 'Konfor',
                    frequency: 61,
                    description: 'Uzun yolculuklarda arka koltuk sırt açısı biraz dik hissedilebilir.',
                    advice: 'Şehir içi ve orta mesafe kullanımlarda son derece pratiktir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'vw-van',
        name: 'Volkswagen Ticari',
        origin: 'Almanya / Polonya',
        models: [
          {
            id: 'caddy',
            name: 'Caddy (5. Nesil)',
            subgroups: [
              {
                id: 'vw-caddy5-20tdi-dsg',
                name: 'Caddy 5 (SB) — 2.0 TDI 122 BG DSG',
                years: '2021 - 2025',
                bodyType: 'Minivan / Combi (5 Kapı)',
                segment: 'Hafif Ticari (MQB Platformu)',
                fuel: 'Dizel',
                powerSummary: '122 BG',
                torqueSummary: '320 Nm',
                zeroToHundred: '11.4 sn',
                consumptionSummary: '5.1 L/100 km',
                gearboxSummary: '7 İleri Islak DSG (DQ381)',
                chronicRisk: 'low',
                summary: 'Golf 8’in MQB platformu, helezon yaylı arka aksı (makas yerine) ve ıslak kavramalı DQ381 DSG şanzımanıyla binek otomobil konforuna en yakın minivan.',
                chronicIssues: [
                  {
                    title: 'Çift Dozajlı (Twin-Dosing) AdBlue Sensör ve Yazılım Uyarısı',
                    severity: 'medium',
                    kmRange: '40.000 - 90.000 km',
                    symptoms: 'AdBlue seviyesi dolu olmasına rağmen sistem arıza ikazı.',
                    solution: 'Yetkili servis yazılım güncellemesi ve NOx sensör kontrolü ile çözülür.'
                  },
                  {
                    title: 'Multimedya Dokunmatik Ekran ve SOS Modülü Hatası',
                    severity: 'low',
                    kmRange: '10.000 - 40.000 km',
                    symptoms: 'Ekranın geç açılması veya SOS acil çağrı hatası.',
                    solution: 'Güncel MIB3 yazılım sürümüne yükseltilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DTRC (EA288 evo 2.0 TDI)'],
                    ['Motor Hacmi', '1.968 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Turboşarj + Twin-Dosing SCR'],
                    ['Şanzıman', '7 İleri Islak Kavrama DSG (DQ381)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.500 × 1.855 × 1.798 mm'],
                    ['Dingil Mesafesi', '2.755 mm'],
                    ['Boş Ağırlık', '1.630 kg'],
                    ['Bagaj Hacmi', '1.213 L (Tavana kadar) / 2.556 L (Maks.)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Panhard Çubuklu Helezon Yaylı Aks'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '215/55 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '122 BG (90 kW) @ 2.750-4.250 d/d'],
                    ['Maksimum Tork', '320 Nm @ 1.600-2.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.4 saniye'],
                    ['Maksimum Hız', '186 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '6.1 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.5 L / 100 km'],
                    ['WLTP Karma Tüketim', '5.1 L / 100 km'],
                    ['Yakıt Deposu', '50 L Yakıt + 15 L AdBlue']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '134 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '5.5 L (0W-20 VW 509.00)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Arka Yan Camların Açılmaması (Kelebek Cam Yok)',
                    category: 'Konfor',
                    frequency: 71,
                    description: 'Sürgülü arka kapı camları sabittir ve açılmaz.',
                    advice: 'Style paketlerde arka yolcu havalandırma menfezleri klima dağılımını dengeler.'
                  },
                  {
                    title: 'Fiziksel Klima Tuşlarının Kaldırılması',
                    category: 'Kullanım',
                    frequency: 64,
                    description: 'Golf 8 ile ortak dokunmatik panel gece kullanımında alışkanlık ister.',
                    advice: 'Kısa yol klima düğmesi ile menüye tek dokunuşta erişilir.'
                  }
                ]
              }
            ]
          },
          {
            id: 'transporter',
            name: 'Transporter (T6.1)',
            subgroups: [
              {
                id: 'vw-transporter-t61-20tdi',
                name: 'Transporter T6.1 — 2.0 TDI 150 BG DSG',
                years: '2020 - 2024',
                bodyType: 'Panelvan / City Van / Caravelle',
                segment: 'Orta Ticari Van',
                fuel: 'Dizel',
                powerSummary: '150 BG',
                torqueSummary: '340 Nm',
                zeroToHundred: '11.3 sn',
                consumptionSummary: '7.4 L/100 km',
                gearboxSummary: '7 İleri Islak DSG (DQ500)',
                chronicRisk: 'low',
                summary: 'Tek turbolu 150 BG 2.0 TDI motor ve yüksek tork dayanımlı DQ500 ıslak DSG ikilisi, Transporter ailesinin en güvenilir ve uzun ömürlü kombinasyonudur.',
                chronicIssues: [
                  {
                    title: 'EGR Soğutucu ve Valf Tıkanması',
                    severity: 'medium',
                    kmRange: '100.000 - 160.000 km',
                    symptoms: 'Motor ikaz lambası, soğutma suyunda hafif azalma ve çekiş düşüşü.',
                    solution: 'Revizyonlu EGR ünitesi ile yenilenmeli; 150 BG tek turbo motor, 199/204 BG çift turboluya göre çok daha sorunsuzdur.'
                  },
                  {
                    title: 'Çift Kütleli Volan Sesi (Yüksek Kilometre)',
                    severity: 'medium',
                    kmRange: '150.000 - 200.000 km',
                    symptoms: 'Rölantide ve stop ederken şakırtı.',
                    solution: 'DQ500 şanzıman yağı 60.000 km’de düzenli değişirse şanzıman mekaniği çok uzun ömürlüdür.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'DNAA / CXHA (2.0 TDI)'],
                    ['Motor Hacmi', '1.968 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Tek Değişken Geometrili Turbo'],
                    ['Şanzıman', '7 İleri Islak DSG (DQ500)'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.904 (Uzun: 5.304) × 1.904 × 1.990 mm'],
                    ['Dingil Mesafesi', '3.000 / 3.400 mm'],
                    ['Boş Ağırlık', '1.985 kg'],
                    ['Yükleme Hacmi (Panelvan)', '5.8 m³ (Kısa) / 6.7 m³ (Uzun)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Yarı Kılavuzlu Kol'],
                    ['Fren Sistemi', 'Ön / Arka Hava Kanallı Disk'],
                    ['Standart Lastik', '215/65 R16C']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '150 BG (110 kW) @ 3.250-3.750 d/d'],
                    ['Maksimum Tork', '340 Nm @ 1.500-3.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.3 saniye'],
                    ['Maksimum Hız', '182 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '8.6 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.6 L / 100 km'],
                    ['WLTP Karma Tüketim', '7.4 L / 100 km'],
                    ['Yakıt Deposu', '70 Litre (+ 22 L AdBlue)']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '194 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '7.4 L (0W-30 VW 507.00)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Yüksek Alım ve Yetkili Servis Maliyeti',
                    category: 'Maliyet',
                    frequency: 76,
                    description: 'Sınıfındaki en yüksek sıfır ve ikinci el fiyatlarına sahiptir.',
                    advice: 'Yüksek ikinci el değer koruması uzun vadede maliyeti telafi eder.'
                  },
                  {
                    title: 'Kapalı Otopark Tavan Yüksekliği Sınırı (1.99 m)',
                    category: 'Kullanım',
                    frequency: 52,
                    description: '2.00 m limitli AVM ve bina otoparklarına girişte dikkat gerektirir.',
                    advice: 'Tavan rayı veya portbagaj takılıysa otopark yükseklik tabelalarına dikkat edilmelidir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'ford-van',
        name: 'Ford Ticari',
        origin: 'Türkiye (Ford Otosan)',
        models: [
          {
            id: 'tourneo-courier',
            name: 'Tourneo Courier',
            subgroups: [
              {
                id: 'ford-courier-15tdci',
                name: 'Tourneo Courier — 1.5 TDCi 100 BG (6 İleri)',
                years: '2018 - 2023',
                bodyType: 'Kompakt Minivan (5 Kapı)',
                segment: 'Kompakt Hafif Ticari',
                fuel: 'Dizel',
                powerSummary: '100 BG',
                torqueSummary: '215 Nm',
                zeroToHundred: '13.5 sn',
                consumptionSummary: '4.4 L/100 km',
                gearboxSummary: '6 İleri Manuel',
                chronicRisk: 'low',
                summary: 'Ford Otosan üretimi, Fiesta platformundan gelen keskin yol tutuşu, 6 ileri vites kutusu ve sorunsuz 8 valfli 1.5 TDCi motoruyla segmentinin en dengeli sürüşüne sahip aracı.',
                chronicIssues: [
                  {
                    title: 'AdBlue Enjektörü ve NOx Sensörü (2019+ Euro 6.2)',
                    severity: 'medium',
                    kmRange: '70.000 - 120.000 km',
                    symptoms: 'AdBlue arıza ikazı ve egzoz kokusu.',
                    solution: 'Enjektör temizliği ve kaliteli AdBlue kullanımı ile önlenir.'
                  },
                  {
                    title: 'Debriyaj Bilyası ve Pedalda Boşluk',
                    severity: 'low',
                    kmRange: '90.000 - 130.000 km',
                    symptoms: 'Debriyaja basınca hışırtı sesi.',
                    solution: 'Baskı balata ve hidrolik bilya set olarak yenilenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'XVCA / Z2CA (1.5 TDCi)'],
                    ['Motor Hacmi', '1.499 cc (4 Silindir, 8 Valf)'],
                    ['Besleme', 'Turboşarj + Common Rail'],
                    ['Şanzıman', '6 İleri Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.157 × 1.764 × 1.747 mm'],
                    ['Dingil Mesafesi', '2.489 mm'],
                    ['Boş Ağırlık', '1.310 kg'],
                    ['Bagaj Hacmi', '395 L (Pandizot altı) / 1.656 L (Maks.)']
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
                    ['Maksimum Güç', '100 BG (74 kW) @ 3.750 d/d'],
                    ['Maksimum Tork', '215 Nm @ 1.750-2.500 d/d'],
                    ['0 - 100 km/s Hızlanma', '13.5 saniye'],
                    ['Maksimum Hız', '173 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '4.9 L / 100 km'],
                    ['Şehir Dışı Tüketim', '4.1 L / 100 km'],
                    ['Karma Tüketim', '4.4 L / 100 km'],
                    ['Yakıt Deposu', '47 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '115 g/km'],
                    ['Emisyon Standardı', 'Euro 6.2'],
                    ['Bakım Periyodu', '15.000 km / 1 Yıl'],
                    ['Motor Yağı Kapasitesi', '3.8 L (0W-30 WSS-M2C950-A)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Otomatik Şanzıman Seçeneğinin Olmaması (Bu Nesilde)',
                    category: 'Kullanım',
                    frequency: 74,
                    description: '2018-2023 dizel Courier’larda sadece manuel vites bulunur.',
                    advice: '6 ileri şanzımanın geçişleri yumuşak ve otoyol devri oldukça düşüktür.'
                  },
                  {
                    title: 'Arka Bagaj Eşiği ve Pandizot Sesleri',
                    category: 'Yalıtım',
                    frequency: 46,
                    description: 'Sert arka pandizot bozuk yollarda zıplayıp ses yapabilir.',
                    advice: 'Pandizot oturma noktalarına ince sünger şerit eklenerek kesilir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mercedes-van',
        name: 'Mercedes-Benz Ticari',
        origin: 'Almanya / İspanya',
        models: [
          {
            id: 'vito',
            name: 'Vito Tourer (W447)',
            subgroups: [
              {
                id: 'mb-vito-w447-116cdi',
                name: 'Vito Tourer W447 — 116 / 119 CDI (OM651 / OM654)',
                years: '2015 - 2024',
                bodyType: 'Minibüs / VIP Tourer (8+1)',
                segment: 'Premium Ticari / VIP',
                fuel: 'Dizel',
                powerSummary: '163 / 190 BG',
                torqueSummary: '380 / 440 Nm',
                zeroToHundred: '9.5 - 10.8 sn',
                consumptionSummary: '6.8 L/100 km',
                gearboxSummary: '7G / 9G-Tronic (RWD)',
                chronicRisk: 'medium',
                summary: 'Arkadan itişli konforlu sürüşü, 8+1 VIP dönüşüme uygun gövdesi ve 2.0/2.1 litrelik güçlü dizel motorlarıyla turizm ve aile transferinin referans aracı.',
                chronicIssues: [
                  {
                    title: 'NOx Sensörleri ve AdBlue Isıtıcı Arızası',
                    severity: 'high',
                    kmRange: '80.000 - 150.000 km',
                    symptoms: 'Motor ikaz ışığı ve çalışma engeli geri sayımı.',
                    solution: 'Güncel revizyonlu NOx sensörleri ve yazılım güncellemesi uygulanmalıdır.'
                  },
                  {
                    title: 'OM651 Motor Plastik Yakıt Filtresi Gövdesi ve Su Flanşı Kaçağı',
                    severity: 'medium',
                    kmRange: '120.000 - 180.000 km',
                    symptoms: 'Motor bloğunun sol tarafında soğutma suyu kaçağı.',
                    solution: 'Alüminyum veya revizyonlu parça ile yenilenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'OM651 (2.1 L) / OM654 (2.0 L, 2020+)'],
                    ['Motor Hacmi', '2.143 cc / 1.950 cc (4 Silindir)'],
                    ['Besleme', 'Çift Kademeli Turboşarj + Common Rail'],
                    ['Şanzıman', '7G-Tronic Plus / 9G-Tronic (2020+)'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '5.140 (Extra Uzun: 5.370) × 1.928 × 1.890 mm'],
                    ['Dingil Mesafesi', '3.200 / 3.430 mm'],
                    ['Boş Ağırlık', '2.150 kg'],
                    ['Oturma Kapasitesi', '8+1 (Otomobil veya Minibüs Ruhsatlı)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Eğik Kollu + Helezon Yay'],
                    ['Fren Sistemi', 'Ön / Arka Disk'],
                    ['Standart Lastik', '225/55 R17']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '163 BG (116 CDI) / 190 BG (119 CDI)'],
                    ['Maksimum Tork', '380 Nm / 440 Nm'],
                    ['0 - 100 km/s Hızlanma', '10.8 sn / 9.5 sn'],
                    ['Maksimum Hız', '195 - 205 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '8.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.0 L / 100 km'],
                    ['Karma Tüketim', '6.8 L / 100 km'],
                    ['Yakıt Deposu', '70 Litre']
                  ],
                  emisyonBakim: [
                    ['CO₂ Emisyonu', '179 g/km'],
                    ['Emisyon Standardı', 'Euro 6d'],
                    ['Bakım Periyodu', '15.000 - 20.000 km'],
                    ['Motor Yağı Kapasitesi', '9.0 L (MB 229.52)']
                  ]
                },
                userIssues: [
                  {
                    title: 'VIP Dönüşüm Yapılmış Araçlarda Elektrik Tesisatı Sorunları',
                    category: 'Elektronik',
                    frequency: 69,
                    description: 'Yetkisiz/kalitesiz VIP dönüşüm işlemlerinde akü boşalması, TV/ara bölme arızaları ve trim sesleri oluşur.',
                    advice: 'Fabrika çıkışlı Select donanım veya TSE belgeli yetkin atölye dönüşümleri tercih edilmelidir.'
                  },
                  {
                    title: 'Kışın Arkadan İtişin Yüksüzken Patinaj Eğilimi',
                    category: 'Kullanım',
                    frequency: 54,
                    description: 'Karlı ve buzlu yokuşlarda yüksüz arka aks tutunma kaybı yaşayabilir.',
                    advice: 'Kaliteli kış lastiği kullanımı şarttır.'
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
