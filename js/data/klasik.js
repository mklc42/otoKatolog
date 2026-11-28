(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};
  window.OtoKatalog.RawCategories = window.OtoKatalog.RawCategories || {};

  window.OtoKatalog.RawCategories.klasik = {
    id: 'klasik',
    name: 'Klasik Araçlar',
    shortName: 'Klasik Araçlar',
    blueprintType: 'classic',
    description: 'Türkiye ve dünya otomotiv tarihine damga vurmuş klasik ve youngtimer otomobillerin karoser, mekanik kronikleri, orijinal fabrika verileri ve restorasyon notları.',
    brands: [
      {
        id: 'tofas',
        name: 'Tofaş',
        origin: 'Türkiye (Bursa)',
        models: [
          {
            id: 'dogan-slx',
            name: 'Doğan / Şahin',
            subgroups: [
              {
                id: 'tofas-dogan-slx-16ie',
                name: 'Doğan SLX — 1.6 i.e. (Tek Nokta Enjeksiyon)',
                years: '1998 - 2001',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'Klasik / Youngtimer',
                fuel: 'Benzin / LPG',
                powerSummary: '80 BG',
                torqueSummary: '128 Nm',
                zeroToHundred: '13.5 sn',
                consumptionSummary: '8.4 L/100 km',
                gearboxSummary: '5 İleri Manuel (RWD)',
                chronicRisk: 'high',
                summary: 'Türkiye yollarının simge klasiklerinden biri. Tempra motorlu (SOHC) 1.6 i.e. versiyonu hidrolik direksiyon, elektrikli ön camlar ve arkadan itiş mekaniğiyle koleksiyonerlerin gözdesidir.',
                chronicIssues: [
                  {
                    title: 'Taban Sacı, Marşpiyel ve Arka Çamurluk Ağızlarında Çürüme',
                    severity: 'high',
                    kmRange: 'Yaş ve İklim Kaynaklı (25+ Yıl)',
                    symptoms: 'Kriko yerleri, bagaj havuzu ve ön cam fitil altlarında paslanma ve sac çürümesi.',
                    solution: 'Alım öncesi lifte kaldırılıp şasi kolları ve taban sacı detaylı incelenmeli, restorasyon sonrası pütür ve mumlama yapılmalıdır.'
                  },
                  {
                    title: 'Diferansiyel (Defransiyel) Ötmesi ve Şaft Balans Titremesi',
                    severity: 'high',
                    kmRange: '120.000+ km',
                    symptoms: '60-90 km/s arasında arkadan gelen belirgin uğultu ve yüksek hızda gövde titremesi.',
                    solution: 'Ayna-mahruti ayarı veya temiz çıkma/revizyonlu diferansiyel ve şaft askı bilyası değişimi gerekir.'
                  },
                  {
                    title: 'Hararet Eğilimi ve Radyatör/Fan Müşürü Hassasiyeti',
                    severity: 'medium',
                    kmRange: 'Yaz Trafiği',
                    symptoms: 'Sıkışık trafikte hararet ibresinin hızla 90°C üstüne tırmanması.',
                    solution: 'Bakır/kalın petek radyatör, 82°C veya 87°C düşük dereceli fan müşürü ve antifriz kullanımı sorunu çözer.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Tipi', 'Tempra SOHC 1.6 i.e. (8 Valf)'],
                    ['Motor Hacmi', '1.581 cc (4 Silindir)'],
                    ['Besleme', 'Tek Nokta Elektronik Enjeksiyon (Bosch)'],
                    ['Şanzıman', '5 İleri Manuel'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.316 × 1.642 × 1.437 mm'],
                    ['Dingil Mesafesi', '2.490 mm'],
                    ['Boş Ağırlık', '960 kg'],
                    ['Bagaj Hacmi', '460 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Sabit Aks + Helezon Yay + Panhard Çubuğu'],
                    ['Fren Sistemi', 'Ön Disk / Arka Kampana'],
                    ['Standart Lastik', '185/70 R13 (Fabrika) / 185/60 R14']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '80 BG (59 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '128 Nm @ 3.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '13.5 saniye'],
                    ['Maksimum Hız', '165 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '10.2 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.1 L / 100 km'],
                    ['Karma Tüketim', '8.4 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['Bakım Periyodu', '5.000 - 7.500 km'],
                    ['Motor Yağı Kapasitesi', '4.0 L (10W-40 / 20W-50)'],
                    ['Triger Sistemi', 'Kauçuk Kayış (40.000 km’de değişim)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Orijinal (Etiketli / Boyasız) Parça ve Torpido Çatlağı',
                    category: 'Maliyet',
                    frequency: 84,
                    description: 'Güneş gören araçlarda ön göğüs (torpido) çatlar; orijinal Opar/Mako stop ve far parçaları pahalılaşmıştır.',
                    advice: 'Restorasyon amaçlı alımlarda orijinal kaporta hatları ve çatlak olmayan göğüs en büyük değer kriteridir.'
                  },
                  {
                    title: 'Tek Nokta Enjeksiyon Rolanti Motoru ve LPG Patlatma',
                    category: 'Kullanım',
                    frequency: 68,
                    description: 'Bujiler ve ateşleme kabloları eskidiğinde LPG’de hava filtresi kazanına patlatma yapabilir.',
                    advice: 'Ateşleme sistemi (buji, kablo, bobin) bakımlı tutulmalı ve hava kaçağı kontrol edilmelidir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mercedes-klasik',
        name: 'Mercedes-Benz',
        origin: 'Almanya',
        models: [
          {
            id: 'w124',
            name: 'W124 E-Serisi',
            subgroups: [
              {
                id: 'mb-w124-200e-m111',
                name: 'W124 — 200E / E200 (M111 16V, 136 BG)',
                years: '1993 - 1995',
                bodyType: 'Sedan (4 Kapı)',
                segment: 'E Segmenti Klasik',
                fuel: 'Benzin',
                powerSummary: '136 BG',
                torqueSummary: '190 Nm',
                zeroToHundred: '11.5 sn',
                consumptionSummary: '8.9 L/100 km',
                gearboxSummary: '4 Otomatik / 5 Manuel (RWD)',
                chronicRisk: 'medium',
                summary: 'Bruno Sacco imzalı, mühendislik bütçesi kısıtlanmadan üretilmiş "son gerçek tank" Mercedes. M111 16 valf sıralı enjeksiyonlu motoruyla hem LPG’ye hem günlük klasik kullanıma en uyumlu W124’tür.',
                chronicIssues: [
                  {
                    title: 'Biyobozunur Motor Elektrik Tesisatı (Kablo Demeti) Çürümesi',
                    severity: 'high',
                    kmRange: '1993 - 1995 Üretimi Tüm M111/M104',
                    symptoms: 'Kablo izolasyonlarının pul pul dökülmesi sonucu tekleme, rölanti dalgalanması ve beyin (PMS) arızası riski.',
                    solution: 'Motor içi tesisat mutlaka ısıya dayanıklı silikon kablolarla yenilenmiş olmalıdır; yenilenmemişse PMS beynini yakmadan yenilenmelidir.'
                  },
                  {
                    title: 'PMS Beyni (Motor Kontrol Ünitesi) Hassasiyeti',
                    severity: 'high',
                    kmRange: '25+ Yıl / Nem & Kısa Devre',
                    symptoms: 'İki silindirin ateşlemeyi kesmesi, rölanti tutmama.',
                    solution: 'Motor tesisatı yenilendikten sonra PMS beyni kuru ve temiz tutulduğunda uzun yıllar sorunsuz çalışır.'
                  },
                  {
                    title: 'Kriko Yuvaları ve Ön Çamurluk Altı Paslanması',
                    severity: 'medium',
                    kmRange: 'Yaş Kaynaklı',
                    symptoms: 'Marşpiyel pako kaplamalarının altında gizli korozyon.',
                    solution: 'Alım öncesi kriko delikleri ve arka cam alt köşeleri mutlaka kontrol edilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'M111.940 (DOHC 16V, Çift Zincir)'],
                    ['Motor Hacmi', '1.998 cc (4 Silindir, 16 Valf)'],
                    ['Besleme', 'Çok Noktalı Elektronik Enjeksiyon (PMS)'],
                    ['Şanzıman', '4 İleri 722.4 Otomatik / 5 İleri Manuel'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (RWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.740 × 1.740 × 1.428 mm'],
                    ['Dingil Mesafesi', '2.800 mm'],
                    ['Boş Ağırlık', '1.370 kg'],
                    ['Bagaj Hacmi', '520 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız Çift Salıncak Benzeri Payanda'],
                    ['Arka Süspansiyon', '5 Kollu Bağımsız (W124 ile Efsaneleşen Sistem)'],
                    ['Fren Sistemi', 'Ön / Arka Disk + ABS'],
                    ['Standart Lastik', '195/65 R15']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '136 BG (100 kW) @ 5.500 d/d'],
                    ['Maksimum Tork', '190 Nm @ 4.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '11.5 saniye (Otomatik)'],
                    ['Maksimum Hız', '195 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '11.0 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.4 L / 100 km'],
                    ['Karma Tüketim', '8.9 L / 100 km'],
                    ['Yakıt Deposu', '70 Litre']
                  ],
                  emisyonBakim: [
                    ['Hava Sürtünme Katsayısı', '0.28 Cd (Döneminin Rekoru)'],
                    ['Bakım Periyodu', '10.000 km'],
                    ['Motor Yağı Kapasitesi', '5.5 L (10W-40 MB 229.1/229.3)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Vakumlu Merkezi Kilit ve Koltuk Başlığı Sistemi Kaçakları',
                    category: 'Elektronik',
                    frequency: 66,
                    description: 'Pnömatik vakum hortumlarındaki çatlaklar merkezi kilidin geç kapanmasına neden olur.',
                    advice: 'Arka koltuk altındaki vakum pompası ve hortum ekleri kontrol edilmelidir.'
                  },
                  {
                    title: 'Temiz Orijinal Örnek Bulmanın Zorluğu',
                    category: 'Maliyet',
                    frequency: 81,
                    description: 'Çoğu araç 400.000+ km üzerindedir; yorgun bir W124’ü toplamak yüksek bütçe ister.',
                    advice: 'İlk etapta gövdesi, ahşap trimleri ve elektrik tesisatı düzgün örnek seçmek çok daha ekonomiktir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bmw-klasik',
        name: 'BMW',
        origin: 'Almanya',
        models: [
          {
            id: 'e30',
            name: 'E30 3 Serisi',
            subgroups: [
              {
                id: 'bmw-e30-325i-m20b25',
                name: 'E30 — 325i (M20B25 Sıralı 6 Silindir, 170 BG)',
                years: '1985 - 1991',
                bodyType: '2 Kapı Coupe / 4 Kapı Sedan',
                segment: 'Klasik Spor Sedan',
                fuel: 'Benzin',
                powerSummary: '170 BG',
                torqueSummary: '222 Nm',
                zeroToHundred: '8.3 sn',
                consumptionSummary: '9.8 L/100 km',
                gearboxSummary: '5 İleri Getrag 260 (RWD)',
                chronicRisk: 'high',
                summary: 'Analog sürüş hissiyatının, hafif gövde dengesinin ve sıralı 6 silindir M20B25 motor tınısının dünya çapındaki kült ikonu.',
                chronicIssues: [
                  {
                    title: 'M20 Silindir Kapağı Çatlağı (Hararet Kaynaklı)',
                    severity: 'high',
                    kmRange: 'Hararet Görmüş Motorlar',
                    symptoms: 'Soğutma suyuna yağ karışması, beyaz duman ve soğutma sisteminde aşırı basınç.',
                    solution: 'Visco fan kavraması, termostat ve radyatör kusursuz tutulmalı; triger kayışı 4 yıl / 50.000 km’de yenilenmelidir.'
                  },
                  {
                    title: 'Ön Taban, Akü Yuvası ve Arka Çamurluk Paslanması',
                    severity: 'high',
                    kmRange: '35+ Yıl',
                    symptoms: 'Su tahliye kanallarının tıkanmasıyla ayak bölgesi ve bagaj yan ceplerinde çürüme.',
                    solution: 'Sunroof tahliye kanalları temiz tutulmalı, kaporta restorasyonu sac değişimiyle yapılmalıdır.'
                  },
                  {
                    title: 'Gösterge Paneli SI Kartı (Pil Akması) ve Kilometre Dişlisi',
                    severity: 'medium',
                    kmRange: 'Yaş Kaynaklı',
                    symptoms: 'Devir saati veya hararet göstergesinin titremesi, kilometre sayacının durması.',
                    solution: 'SI kartı pilleri lityum pil ile yenilenmeli ve plastik sayaç dişlileri değiştirilmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'M20B25 (Sıralı 6 Silindir, SOHC 12V)'],
                    ['Motor Hacmi', '2.494 cc'],
                    ['Besleme', 'Bosch Motronic 1.3 Çok Noktalı Enjeksiyon'],
                    ['Şanzıman', '5 İleri Getrag 260 Manuel'],
                    ['Çekiş Sistemi', 'Arkadan İtiş (Opsiyonel %25 Kilitli LSD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.325 × 1.645 × 1.380 mm'],
                    ['Dingil Mesafesi', '2.570 mm'],
                    ['Boş Ağırlık', '1.180 kg'],
                    ['Bagaj Hacmi', '425 L']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson'],
                    ['Arka Süspansiyon', 'Bağımsız Yarı Kılavuzlu Kol'],
                    ['Fren Sistemi', 'Ön Hava Kanallı Disk / Arka Disk'],
                    ['Standart Lastik', '205/55 R15 (BBS Sepet Jant)']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '170 BG (125 kW) @ 5.800 d/d'],
                    ['Maksimum Tork', '222 Nm @ 4.300 d/d'],
                    ['0 - 100 km/s Hızlanma', '8.3 saniye'],
                    ['Maksimum Hız', '218 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '12.5 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.8 L / 100 km'],
                    ['Karma Tüketim', '9.8 L / 100 km'],
                    ['Yakıt Deposu', '62 Litre']
                  ],
                  emisyonBakim: [
                    ['Subap Ayarı', 'Mekanik (Her 20.000 km — 0.25 mm soğuk)'],
                    ['Triger Kayışı', '4 Yıl / 50.000 km'],
                    ['Motor Yağı Kapasitesi', '4.25 L (15W-40 / 10W-40)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Ön Göğüs Çatlaması ve Orijinal İç Trim Fiyatları',
                    category: 'Maliyet',
                    frequency: 89,
                    description: 'Çatlaksız orijinal E30 göğsü ve M-Technic parçaları koleksiyon piyasasında çok yüksek bedellere ulaşmıştır.',
                    advice: 'Aracı doğrudan güneş altında bırakmamak ve UV koruyucu bakım ürünleri kullanmak kritiktir.'
                  },
                  {
                    title: 'Islak Zeminde Arka Kısmın Çabuk Kayması',
                    category: 'Kullanım',
                    frequency: 74,
                    description: 'ESP ve çekiş kontrolü olmayan hafif arka aks, eski lastiklerle ıslak virajlarda ani savrulma yapabilir.',
                    advice: 'Güncel tarihli kaliteli lastikler ve arka travers burçlarının yenilenmesi yol tutuşu güvenli hale getirir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'renault-klasik',
        name: 'Renault',
        origin: 'Fransa / Türkiye (Oyak)',
        models: [
          {
            id: 'r12-toros',
            name: '12 Toros',
            subgroups: [
              {
                id: 'renault-12-toros-sw',
                name: 'Renault 12 Toros SW — 1.4 (5 İleri)',
                years: '1989 - 2000',
                bodyType: 'Station Wagon (5 Kapı)',
                segment: 'Klasik Aile / Kırsal İkon',
                fuel: 'Benzin / LPG',
                powerSummary: '61.5 BG',
                torqueSummary: '103 Nm',
                zeroToHundred: '15.8 sn',
                consumptionSummary: '7.6 L/100 km',
                gearboxSummary: '5 İleri Manuel (FWD)',
                chronicRisk: 'medium',
                summary: 'Anadolu yollarının efsanesi. Basit Cleon-Fonte motoru, bozuk yollara meydan okuyan yumuşak ve yüksek süspansiyonu, her köyde tamir edilebilen mekaniğiyle unutulmaz bir klasik.',
                chronicIssues: [
                  {
                    title: 'Şasi Kuleleri, Arka Bagaj Kapağı ve Taban Korozyonu',
                    severity: 'high',
                    kmRange: '25+ Yıl',
                    symptoms: 'Arka cam fitili çevresi ve ön çamurluk iç davlumbazlarında çürüme.',
                    solution: 'Orijinal şasi noktalarının sağlamlığı kontrol edilmelidir.'
                  },
                  {
                    title: 'Karbüratör Ayarı ve Platin / Elektronik Ateşleme Teklemesi',
                    severity: 'medium',
                    kmRange: 'Periyodik',
                    symptoms: 'Soğukta geç çalışma, yüksek yakıt ve rölanti düşmesi.',
                    solution: 'Karbüratör revizyon takımı ve elektronik ateşleme bakımı ile saat gibi çalışır.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'C1J (Cleon-Fonte, Eksantrik Bloktan Zincirli)'],
                    ['Motor Hacmi', '1.397 cc (4 Silindir, 8 Valf)'],
                    ['Besleme', 'Tek Boğazlı Karbüratör (Solex/Weber)'],
                    ['Şanzıman', '5 İleri Manuel'],
                    ['Çekiş Sistemi', 'Önden Çekiş (FWD)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.410 × 1.616 × 1.450 mm'],
                    ['Dingil Mesafesi', '2.441 mm'],
                    ['Boş Ağırlık', '965 kg'],
                    ['Bagaj Hacmi', '470 L (Koltuklar katlı: 1.650 L)']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Çift Salıncak + Helezon Yay'],
                    ['Arka Süspansiyon', 'Sabit Aks + Helezon Yay'],
                    ['Fren Sistemi', 'Ön Disk / Arka Kampana'],
                    ['Standart Lastik', '155/80 R13']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '61.5 BG (45 kW) @ 5.250 d/d'],
                    ['Maksimum Tork', '103 Nm @ 3.000 d/d'],
                    ['0 - 100 km/s Hızlanma', '15.8 saniye'],
                    ['Maksimum Hız', '145 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '8.9 L / 100 km'],
                    ['Şehir Dışı Tüketim', '6.6 L / 100 km'],
                    ['Karma Tüketim', '7.6 L / 100 km'],
                    ['Yakıt Deposu', '50 Litre']
                  ],
                  emisyonBakim: [
                    ['Bakım Periyodu', '5.000 - 7.500 km'],
                    ['Motor Yağı Kapasitesi', '3.5 L (20W-50 / 15W-40)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Hidroliksiz Ağır Direksiyon ve Düşük Ses Yalıtımı',
                    category: 'Konfor',
                    frequency: 82,
                    description: 'Park manevralarında direksiyon ağırdır; 90 km/s sonrasında motor ve rüzgar sesi yüksektir.',
                    advice: 'Ön takım ve rot başlarının yağlı/sağlam olması direksiyonu belirgin ölçüde rahatlatır.'
                  },
                  {
                    title: 'Kışın Kalorifer Peteği Tıkanıklığı',
                    category: 'Kullanım',
                    frequency: 64,
                    description: 'Yıllarca musluk suyu kullanılmış araçlarda kalorifer ısıtmaz.',
                    advice: 'Soğutma sistemi temizlenip bakır petek ve antifriz kullanımı önerilir.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'vw-klasik',
        name: 'Volkswagen',
        origin: 'Almanya',
        models: [
          {
            id: 'beetle',
            name: 'Beetle (Vosvos)',
            subgroups: [
              {
                id: 'vw-beetle-1303s',
                name: '1303 S Super Beetle — 1.6 Hava Soğutmalı Boxer',
                years: '1973 - 1975',
                bodyType: '2 Kapı Klasik Sedan',
                segment: 'Klasik Otomobil',
                fuel: 'Benzin',
                powerSummary: '50 BG',
                torqueSummary: '106 Nm',
                zeroToHundred: '18.5 sn',
                consumptionSummary: '8.5 L/100 km',
                gearboxSummary: '4 İleri Manuel (Arkadan Motor/İtiş)',
                chronicRisk: 'medium',
                summary: 'Bombeli ön camı, MacPherson ön süspansiyonu, ön disk frenleri ve 1.6 litrelik hava soğutmalı boxer motoruyla klasik Vosvos ailesinin en gelişmiş ve sürüşü en keyifli versiyonudur.',
                chronicIssues: [
                  {
                    title: '3. Silindir Isınması ve Hava Soğutma Saclarının Eksikliği',
                    severity: 'high',
                    kmRange: 'Yaz / Uzun Yokuşlar',
                    symptoms: 'Motor yağı aşırı ısınması, 3. silindirde subap ve segman yıpranması.',
                    solution: 'Motor etrafındaki tüm soğutma sacları (tinware) ve motor kaputu lastik contaları eksiksiz olmalı; yağ soğutucu peteği temiz tutulmalıdır.'
                  },
                  {
                    title: 'Isıtma Kanalları (Marşpiyel) ve Akü Altı Taban Çürümesi',
                    severity: 'high',
                    kmRange: '50+ Yıl',
                    symptoms: 'Kapı altındaki ısıtma kanallarının paslanarak şasi rijitliğini zayıflatması.',
                    solution: '1303S restorasyonunda taban sacı ve kalorifer kanalları en kritik kontrol noktasıdır.'
                  },
                  {
                    title: 'Ön MacPherson Direksiyon Titremesi (1303 Shimmy)',
                    severity: 'medium',
                    kmRange: '70 - 90 km/s',
                    symptoms: 'Belirli hız aralığında direksiyonda şiddetli yalpalama.',
                    solution: 'Ön takım burçları, direksiyon amortisörü ve jant balansı hassas şekilde yenilenmelidir.'
                  }
                ],
                technicalSpecs: {
                  motorAktarma: [
                    ['Motor Kodu', 'AD / AS (1.6 Çift Emme Hava Soğutmalı Boxer)'],
                    ['Motor Hacmi', '1.584 cc (4 Silindir Karşılıklı Boxer)'],
                    ['Besleme', 'Solex 34 PICT-3 Karbüratör'],
                    ['Şanzıman', '4 İleri Manuel'],
                    ['Yerleşim', 'Arkadan Motor / Arkadan İtiş (RR)']
                  ],
                  boyutKapasite: [
                    ['Uzunluk × Genişlik × Yükseklik', '4.140 × 1.585 × 1.500 mm'],
                    ['Dingil Mesafesi', '2.420 mm'],
                    ['Boş Ağırlık', '890 kg'],
                    ['Bagaj Hacmi', '260 L (Ön Bagaj) + Arka Koltuk Arkası']
                  ],
                  sasiFren: [
                    ['Ön Süspansiyon', 'Bağımsız MacPherson (1303’e Özel)'],
                    ['Arka Süspansiyon', 'IRS Bağımsız Çift Mafsallı Aks'],
                    ['Fren Sistemi', 'Ön Disk / Arka Kampana'],
                    ['Standart Lastik', '155 SR 15']
                  ]
                },
                factoryData: {
                  performans: [
                    ['Maksimum Güç', '50 BG (37 kW) @ 4.000 d/d'],
                    ['Maksimum Tork', '106 Nm @ 2.800 d/d'],
                    ['0 - 100 km/s Hızlanma', '18.5 saniye'],
                    ['Maksimum Hız', '130 km/s']
                  ],
                  tuketimMenzil: [
                    ['Şehir İçi Tüketim', '9.8 L / 100 km'],
                    ['Şehir Dışı Tüketim', '7.6 L / 100 km'],
                    ['Karma Tüketim', '8.5 L / 100 km'],
                    ['Yakıt Deposu', '42 Litre']
                  ],
                  emisyonBakim: [
                    ['Bakım Periyodu', '5.000 km (Yağ süzgeci temizliği + subap ayarı)'],
                    ['Motor Yağı Kapasitesi', '2.5 L (20W-50 Mineral)']
                  ]
                },
                userIssues: [
                  {
                    title: 'Kışın Zayıf Kabin Isıtması ve Egzoz Kokusu Riski',
                    category: 'Konfor',
                    frequency: 77,
                    description: 'Isıtma egzoz kazanlarından gelen havayla yapıldığı için kazan çürükse kabine koku girebilir.',
                    advice: 'Isıtma kazanları (heat exchangers) mutlaka sızdırmaz olmalıdır.'
                  },
                  {
                    title: 'Modern Trafikte Fren ve Hızlanma Mesafesi',
                    category: 'Kullanım',
                    frequency: 69,
                    description: 'Servo desteği olmayan fren pedalı daha yüksek ayak kuvveti ister.',
                    advice: 'Takip mesafesi geniş tutulmalı ve fren hidroliği 2 yılda bir yenilenmelidir.'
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
