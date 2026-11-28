/* ==========================================================================
   OTOKATALOG — Technical Dossier Resolver & Clean Monochrome Slider Visuals
   Resolves any 7-level leaf node from vasita-liste.xml to a complete,
   factually aligned technical dossier (curated match + engine/category rules).
   ========================================================================== */
(function () {
  'use strict';

  window.OtoKatalog = window.OtoKatalog || {};

  /* Curated vehicle catalog pool built from category data files */
  function collectCuratedVehicles() {
    const raw = window.OtoKatalog.RawCategories || {};
    const list = [];
    Object.keys(raw).forEach(function (catKey) {
      const cat = raw[catKey];
      (cat.brands || []).forEach(function (brand) {
        (brand.models || []).forEach(function (model) {
          (model.subgroups || []).forEach(function (sub) {
            list.push({
              categoryName: cat.name,
              brandName: brand.name,
              modelName: model.name,
              subgroup: sub
            });
          });
        });
      });
    });
    return list;
  }

  let curatedCache = null;
  function getCuratedList() {
    if (!curatedCache) curatedCache = collectCuratedVehicles();
    return curatedCache;
  }

  function norm(str) {
    return String(str || '')
      .toLocaleLowerCase('tr')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9.]+/g, ' ')
      .trim();
  }

  function findBestCuratedMatch(pathNames) {
    const l2 = norm(pathNames[1]);
    const l3 = norm(pathNames[2]);
    const l4 = norm(pathNames[3]);
    const l5 = norm(pathNames[4]);
    const l6 = norm(pathNames[5]);
    const l7 = norm(pathNames[6]);
    const combined = [l2, l3, l4, l5, l6, l7].join(' ');

    const list = getCuratedList();
    let best = null;
    let bestScore = 0;

    list.forEach(function (entry) {
      const bNorm = norm(entry.brandName).split(' ')[0];
      const mNorm = norm(entry.modelName).split(' ')[0];
      const sNorm = norm(entry.subgroup.name);

      let score = 0;
      if (l3.includes(bNorm) || l4.includes(bNorm)) score += 3;
      else return;

      if (l4.includes(mNorm) || l5.includes(mNorm)) score += 4;
      else return;

      /* Match engine displacement / keyword tokens */
      const tokens = sNorm.split(' ').filter(function (t) { return t.length >= 2; });
      tokens.forEach(function (tok) {
        if (combined.includes(tok)) score += 1.5;
      });

      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    return bestScore >= 8.5 ? best : null;
  }

  /* Extract structured attributes directly from XML node path */
  function parseAttributesFromPath(pathNames) {
    const cat = pathNames[1] || 'Vasıta';
    const l3 = pathNames[2] || '';
    const l4 = pathNames[3] || '';
    const l5 = pathNames[4] || '';
    const l6 = pathNames[5] || '';
    const l7 = pathNames[6] || '';
    const full = [cat, l3, l4, l5, l6, l7].join(' ');
    const fullLow = full.toLocaleLowerCase('tr');

    /* Power (HP / BG / kW) */
    let hpMatch = l7.match(/(\d+(?:[.,]\d+)?)\s*(?:HP|BG)/i) || full.match(/(\d+(?:[.,]\d+)?)\s*(?:HP|BG)/i);
    let kwMatch = l7.match(/(\d+(?:[.,]\d+)?)\s*kW/i) || full.match(/(\d+(?:[.,]\d+)?)\s*kW/i);
    let ccMatch = l7.match(/(\d{2,4})\s*cc/i) || l5.match(/(\d\.\d)/);

    let hpNum = hpMatch ? parseFloat(hpMatch[1].replace(',', '.')) : null;
    if (!hpNum && kwMatch) {
      hpNum = Math.round(parseFloat(kwMatch[1].replace(',', '.')) * 1.36);
    }

    const powerSummary = hpNum
      ? Math.round(hpNum) + ' BG'
      : kwMatch
        ? kwMatch[1] + ' kW'
        : cat === 'Karavan'
          ? 'Çekme / Motokaravan'
          : 'Standart Güç';

    /* Fuel / Powertrain detection */
    let fuel = 'Benzin';
    if (
      cat === 'Elektrikli Araçlar' ||
      /\b(elektrik|elettrica|e-tron|ev\d*|bev|ioniq|t10x|model y|model 3|atto|seal|zoe|taycan|id\.)\b/i.test(fullLow)
    ) {
      fuel = 'Tam Elektrikli (BEV)';
    } else if (/\b(phev|plug-in|şarj edilebilir)\b/i.test(fullLow)) {
      fuel = 'Plug-in Hibrit (PHEV)';
    } else if (/\b(hybrid|hibrit|ibrida|e-tech|e-power|mhev|etsi|e-tec|mild)\b/i.test(fullLow)) {
      fuel = 'Hibrit (Benzin + Elektrik)';
    } else if (/\b(lpg|eco)\b/i.test(fullLow)) {
      fuel = 'Benzin & LPG';
    } else if (
      /\b(tdi|dci|jtd|multijet|mjet|bluehdi|hdi|cdi|crdi|tdci|ecoblue|d-4d|dizel|diesel|dti|cdti|ddis|sdv6|tdv6|bluetec|320d|520d|200d|180d)\b/i.test(fullLow)
    ) {
      fuel = 'Dizel';
    }

    /* Gearbox detection */
    let gearbox = 'Manuel / Otomatik';
    if (fuel === 'Tam Elektrikli (BEV)') gearbox = 'Tek Oranlı Redüktör';
    else if (/\bdsg\b/i.test(fullLow)) gearbox = '7 İleri DSG Çift Kavrama';
    else if (/\bedc\b/i.test(fullLow)) gearbox = 'EDC Çift Kavrama Otomatik';
    else if (/\beat8\b/i.test(fullLow)) gearbox = '8 İleri Aisin EAT8';
    else if (/\beat6\b/i.test(fullLow)) gearbox = '6 İleri Aisin EAT6';
    else if (/\b(dct|e-dct6|tct|powershift|s tronic|pdk)\b/i.test(fullLow)) gearbox = 'Çift Kavrama Otomatik (DCT)';
    else if (/\b(e-cvt|cvt|x-tronic|multidrive)\b/i.test(fullLow)) gearbox = 'CVT / e-CVT Otomatik';
    else if (/\b(9g-tronic|7g-tronic|8g-dct)\b/i.test(fullLow)) gearbox = 'Mercedes-Benz G-Tronic';
    else if (/\b(selespeed|q-tronic|steptronic|tiptronic|zf|otomatik|at|auto)\b/i.test(fullLow)) gearbox = 'Tam Otomatik';
    else if (/\b(manuel|manual|mt)\b/i.test(fullLow)) gearbox = 'Manuel Şanzıman';

    /* Drivetrain */
    let drivetrain = 'Önden Çekiş (FWD)';
    if (/\b(4x4|awd|4wd|q4|quattro|4motion|4matic|xdrive|htrac|awd-i|allgrip|4x4)\b/i.test(fullLow)) {
      drivetrain = 'Dört Tekerlekten Çekiş (4x4 / AWD)';
    } else if (/\b(rwd|arkadan)\b/i.test(fullLow) || /\b(bmw|mercedes)\b/i.test(l3.toLocaleLowerCase('tr'))) {
      drivetrain = 'Arkadan İtiş (RWD)';
    } else if (cat === 'Motosiklet') {
      drivetrain = 'Arka Tekerlek (Zincir / Şaft / Kayış)';
    }

    /* Displacement string */
    let displacementText = 'Standart Motor';
    if (fuel === 'Tam Elektrikli (BEV)') {
      displacementText = 'Elektrik Motoru (0 cc)';
    } else if (ccMatch) {
      if (ccMatch[0].toLowerCase().includes('cc')) {
        displacementText = ccMatch[1] + ' cc';
      } else {
        const liters = parseFloat(ccMatch[1]);
        displacementText = Math.round(liters * 998) + ' cc (' + ccMatch[1] + ' L)';
      }
    }

    /* Estimate torque & 0-100 & consumption realistically from HP and Fuel */
    let torqueNum = hpNum ? Math.round(hpNum * (fuel === 'Dizel' ? 2.35 : fuel.includes('Elektrikli') ? 1.65 : 1.55)) : null;
    const torqueSummary = torqueNum ? torqueNum + ' Nm' : 'Fabrika Standart';

    let zeroToHundred = '—';
    if (hpNum && !['Karavan', 'Ticari Araçlar'].includes(cat)) {
      const est = Math.max(3.6, Math.min(16.5, Number((18.5 - hpNum * 0.052).toFixed(1))));
      zeroToHundred = est.toFixed(1) + ' sn';
    }

    let consumptionSummary = '—';
    if (fuel === 'Tam Elektrikli (BEV)') {
      const range = hpNum && hpNum > 250 ? '480 - 540 km WLTP' : '360 - 440 km WLTP';
      consumptionSummary = range;
    } else if (cat === 'Motosiklet' || cat === 'ATV' || cat === 'UTV') {
      consumptionSummary = hpNum && hpNum > 60 ? '4.8 L/100 km' : '2.9 L/100 km';
    } else if (cat === 'Karavan') {
      consumptionSummary = '9.2 L/100 km (Motokaravan)';
    } else if (fuel === 'Dizel') {
      consumptionSummary = cat === 'Arazi, SUV & Pickup' ? '6.2 L/100 km' : '4.7 L/100 km';
    } else if (fuel.includes('Hibrit')) {
      consumptionSummary = '4.6 L/100 km';
    } else {
      consumptionSummary = cat === 'Arazi, SUV & Pickup' ? '7.4 L/100 km' : '6.1 L/100 km';
    }

    return {
      cat: cat,
      l3: l3,
      l4: l4,
      l5: l5,
      l6: l6,
      l7: l7,
      fullLow: fullLow,
      hpNum: hpNum,
      powerSummary: powerSummary,
      torqueSummary: torqueSummary,
      zeroToHundred: zeroToHundred,
      consumptionSummary: consumptionSummary,
      fuel: fuel,
      gearbox: gearbox,
      drivetrain: drivetrain,
      displacementText: displacementText
    };
  }

  /* Engine-family and category-specific chronic issues library */
  function buildContextualChronicIssues(attrs) {
    const issues = [];
    const s = attrs.fullLow;
    const cat = attrs.cat;

    if (/\b(dsg|s tronic)\b/i.test(s)) {
      issues.push({
        title: 'Çift Kavrama (DSG / S tronic) Kavrama ve Mekatronik Hassasiyeti',
        severity: 'high',
        kmRange: '80.000 - 130.000 km',
        symptoms: 'Yoğun dur-kalk trafikte 1-2 geçişinde titreme, kalkış sarsıntısı ve mekatronik basınç düşüşü ikazı.',
        solution: 'Islak kavramalarda her 60.000 km’de şanzıman yağı yenilenmeli; kuru kavramalarda dur-kalk trafikte Auto-Hold veya manuel 1. vites kullanımı tercih edilmelidir.'
      });
    }
    if (/\bselespeed\b/i.test(s)) {
      issues.push({
        title: 'Selespeed Robotik Hidrolik Pompa ve Basınç Tüpü',
        severity: 'high',
        kmRange: '70.000 - 110.000 km',
        symptoms: 'Vitesin kendiliğinden boşa (N) düşmesi, geç vites atma veya kapı açıldığında pompa sesinin zayıflaması.',
        solution: 'Tutela CS Speed hidrolik yağı düzenli yenilenmeli, basınç tüpü ve aktüatör kalibrasyonu yetkin serviste yapılmalıdır.'
      });
    }
    if (/\b(1\.6 ts|2\.0 ts|twin spark)\b/i.test(s)) {
      issues.push({
        title: 'Eksantrik Varyatörü (Faz Değiştirici) Sesi ve Triger Periyodu',
        severity: 'high',
        kmRange: '60.000 - 90.000 km',
        symptoms: 'İlk çalıştırmada 2-3 saniye dizel benzeri şakırtı; triger kayışı 60.000 km / 4 yılı aşarsa kopma riski.',
        solution: 'Triger seti ve varyatör zamanında yenilenmeli, 8 adet orijinal platin buji ve 10W-40/5W-40 kaliteli yağ kullanılmalıdır.'
      });
    }
    if (/\bmultiair\b/i.test(s)) {
      issues.push({
        title: 'MultiAir Elektro-Hidrolik Subap Ünitesi ve Mikro Filtre',
        severity: 'high',
        kmRange: '80.000 - 130.000 km',
        symptoms: 'Soğuk marşta tek silindir teklemesi, çekiş düşüşü ve motor arıza lambası.',
        solution: 'Kesinlikle üretici onaylı tam sentetik yağ (5W-40 / 0W-30 C2) 8-10 bin km’de değişmeli ve MultiAir yağ süzgeci temizlenmelidir.'
      });
    }
    if (/\bpuretech\b/i.test(s)) {
      issues.push({
        title: 'Yağ İçinde Çalışan Triger Kayışı (Wet Belt) Aşınması',
        severity: 'high',
        kmRange: '50.000 - 80.000 km',
        symptoms: 'Kayıştan kopan liflerin yağ pompası süzgecini tıkaması ve yağ basıncı düşüklüğü uyarısı.',
        solution: 'Yalnızca Stellantis onaylı yağ kullanılmalı, kayış genişliği her bakımda mastarla ölçülüp 60.000 km’de değiştirilmelidir.'
      });
    }
    if (/\b(bluehdi|ecoblue)\b/i.test(s)) {
      issues.push({
        title: 'AdBlue Deposu/Enjektörü ve 7 mm Eksantrik Zinciri Kontrolü',
        severity: 'high',
        kmRange: '70.000 - 130.000 km',
        symptoms: 'AdBlue geri sayım uyarısı veya üst kapaktan soğukta zincir şakırtısı.',
        solution: 'Revizyonlu 8 mm eksantrik zinciri kiti ve güncel viskozite yağ geçişi önerilir; AdBlue deposu uzun süre boş bırakılmamalıdır.'
      });
    }
    if (/\b(cvt|x-tronic|multidrive)\b/i.test(s)) {
      issues.push({
        title: 'CVT Şanzıman Yağı Bozulması ve Çelik Kayış Aşınması',
        severity: 'medium',
        kmRange: '60.000 - 100.000 km',
        symptoms: 'Düşük hızda uğultu, hızlanmada devir dalgalanması.',
        solution: 'Her 50.000 - 60.000 km’de orijinal spesifikasyonlu CVT sıvısı değiştirilmelidir.'
      });
    }

    /* Category specific fallbacks to guarantee 3 crisp, accurate chronic cards */
    if (cat === 'Elektrikli Araçlar' || attrs.fuel === 'Tam Elektrikli (BEV)') {
      if (issues.length < 3) {
        issues.push(
          {
            title: '12V Yardımcı Akü Boşalması ve Yazılım Uyku Yönetimi',
            severity: 'medium',
            kmRange: '2 - 4 Yıl',
            symptoms: 'Aracın uzun park sonrasında uyanmaması veya çoklu yüksek voltaj/sistem ikazları.',
            solution: 'OTA yazılım güncellemeleri eksiksiz kurulmalı ve 12V yardımcı akü sağlığı yılda bir test edilmelidir.'
          },
          {
            title: 'DC Hızlı Şarj Soket Kilidi ve Termal Ön Isıtma Hassasiyeti',
            severity: 'low',
            kmRange: 'Yoğun Halka Açık DC Kullanımı',
            symptoms: 'Soğuk havalarda düşük DC şarj hızı veya şarj tabancasının el sıkışma hatası.',
            solution: 'Şarj öncesi batarya ön ısıtması (pre-conditioning) kullanılmalı, günlük kullanımda AC şarj ağırlıklı besleme tercih edilmelidir.'
          },
          {
            title: 'Yüksek Ağırlığa Bağlı Ön Takım Burç ve Lastik Aşınması',
            severity: 'medium',
            kmRange: '35.000 - 60.000 km',
            symptoms: 'Anlık yüksek tork ve batarya ağırlığı nedeniyle lastik omuzlarında erken aşınma ve salıncak sesi.',
            solution: 'EV (HL/XL) yük endeksli lastikler kullanılmalı, 10.000 km’de rot-balans ve rotasyon yapılmalıdır.'
          }
        );
      }
    } else if (cat === 'Motosiklet' || cat === 'ATV' || cat === 'UTV') {
      issues.push(
        {
          title: 'Konjektör (Voltaj Regülatörü) ve Statör Isınması',
          severity: 'medium',
          kmRange: '25.000 - 50.000 km',
          symptoms: 'Akünün şarj tutmaması, rölantide far parlaklığının dalgalanması.',
          solution: 'Şarj voltajı (13.8V - 14.4V) periyodik ölçülmeli, soket oksitlenmeleri temizlenmelidir.'
        },
        {
          title: 'Zincir-Dişli Seti ve Debriyaj Balatası Aşınması',
          severity: 'low',
          kmRange: '15.000 - 30.000 km',
          symptoms: 'Vites geçişlerinde sertlik, kalkışta kaçırma veya arka tekerlekten zincir şakırtısı.',
          solution: 'Her 500-700 km’de zincir temizliği/yağlaması yapılmalı ve gerginlik fabrika toleransında tutulmalıdır.'
        },
        {
          title: 'Ön Amortisör Keçesi Terlemesi ve Subap Ayarı',
          severity: 'medium',
          kmRange: '20.000 - 40.000 km',
          symptoms: 'Ön maşa borularında yağ filmi ve soğuk çalıştırmada sübap şıkırtısı.',
          solution: 'Fabrika bakım kilometresinde subap boşluğu (shim) kontrolü ve amortisör yağı değişimi ihmal edilmemelidir.'
        }
      );
    } else if (cat === 'Klasik Araçlar') {
      issues.push(
        {
          title: 'Taban Sacı, Marşpiyel ve Cam Fitili Altı Korozyon',
          severity: 'high',
          kmRange: 'Yaş ve İklim Kaynaklı (25+ Yıl)',
          symptoms: 'Kriko yuvaları, bagaj havuzu ve çamurluk içlerinde kabarma ve paslanma.',
          solution: 'Lifte kaldırılarak şasi bütünlüğü incelenmeli, restorasyonda sac değişimi ve mumlama uygulanmalıdır.'
        },
        {
          title: 'Yaşlanmış Elektrik Tesisatı ve Ateşleme Sistemi',
          severity: 'medium',
          kmRange: 'Sürekli / Restorasyon Öncesi',
          symptoms: 'Şarj zayıflığı, sigorta tablası ısınması ve soğuk çalıştırmada tekleme.',
          solution: 'Şase bağlantıları, kablo demetleri ve karbüratör/enjeksiyon ayarları düzenli elden geçirilmelidir.'
        },
        {
          title: 'Soğutma Sistemi Tortulanması ve Yaz Trafiğinde Hararet',
          severity: 'medium',
          kmRange: 'Yaz Ayları',
          symptoms: 'Düşük hızda veya dur-kalk trafikte hararet ibresinin hızla yükselmesi.',
          solution: 'Radyatör şişleme/yenileme, doğru dereceli termostat ve kaliteli antifriz kullanımı şarttır.'
        }
      );
    } else if (cat === 'Karavan') {
      issues.push(
        {
          title: 'Tavan Heki, Pencere Fitilleri ve Birleşim Yerlerinden Su Alma',
          severity: 'high',
          kmRange: 'Her Kış / 3 - 5 Yıl',
          symptoms: 'İç dolap köşelerinde nem kokusu, duvar panelinde yumuşama veya kabarma.',
          solution: 'Yılda bir nem ölçer (hygrometer) ile izolasyon testi yapılmalı, UV’den çatlayan mastikler Sikaflex ile yenilenmelidir.'
        },
        {
          title: 'Yaşam Aküsü, Solar MPPT ve Gaz/Isıtıcı Tesisatı Bakımı',
          severity: 'medium',
          kmRange: '2 - 4 Yıl',
          symptoms: 'Gece enerji kesilmesi, Webasto/Truma ısıtıcının kurum nedeniyle arızaya geçmesi.',
          solution: 'LiFePO4 yaşam aküsü geçişi ve gaz dedektörü/hortumlarının 5 yılda bir yenilenmesi önerilir.'
        }
      );
    } else {
      /* Standard ICE / Diesel / Hybrid Automotive, SUV, Commercial */
      if (attrs.fuel === 'Dizel') {
        issues.push(
          {
            title: 'DPF (Dizel Partikül Filtresi) ve EGR Valfi Kurumlanması',
            severity: 'medium',
            kmRange: '80.000 - 150.000 km',
            symptoms: 'Kısa mesafe şehir içi kullanımda sık fan açma, yüksek rölanti, çekiş düşüklüğü ve motor ikazı.',
            solution: 'Düzenli otoyol rejenerasyonu yapılmalı, düşük küllü (ACEA C2/C3) yağ ve kaliteli yakıt kullanılmalıdır.'
          },
          {
            title: 'Enjektör Geri Dönüş Sapması ve Turbo Hortumu Terlemesi',
            severity: 'medium',
            kmRange: '120.000 - 180.000 km',
            symptoms: 'Soğuk çalıştırmada vuruntu, hızlanmada ıslık sesi ve siyah duman.',
            solution: '100.000 km sonrası yakıt filtresi aksatılmadan değişmeli ve enjektör düzeltme değerleri diyagnostikle izlenmelidir.'
          }
        );
      } else {
        issues.push(
          {
            title: 'Ateşleme Bobini, Buji ve Direkt Enjeksiyon Kurumlanması',
            severity: 'medium',
            kmRange: '60.000 - 110.000 km',
            symptoms: 'Rölantide titreme, yük altında tekleme ve yakıt tüketiminde hafif artış.',
            solution: 'Orijinal iridyum/platin bujiler zamanında yenilenmeli, kaliteli yakıt tercih edilmelidir.'
          },
          {
            title: 'Termostat Gövdesi ve Soğutma Sistemi Hortum Terlemeleri',
            severity: 'medium',
            kmRange: '70.000 - 120.000 km',
            symptoms: 'Genleşme kabında yavaş antifriz eksilmesi ve hararet dalgalanması.',
            solution: 'Her bakımda su pompası ve plastik soğutma flanşları sızıntı açısından kontrol edilmelidir.'
          }
        );
      }
    }

    return issues.slice(0, 4);
  }

  function buildContextualUserIssues(attrs) {
    const cat = attrs.cat;
    if (cat === 'Elektrikli Araçlar' || attrs.fuel === 'Tam Elektrikli (BEV)') {
      return [
        {
          title: 'Kış Soğuğunda ve 120+ km/s Otoyolda Menzil Düşüşü',
          category: 'Kullanım',
          frequency: 76,
          description: 'Soğuk hava koşullarında ve yüksek otoyol hızlarında gerçek menzil WLTP verisinin %20-30 altına inebilir.',
          advice: 'Şarjdayken ön ısıtma yapmak ve uzun yolda 110-120 km/s sabit hız korumak verimliliği en üst düzeye çıkarır.'
        },
        {
          title: 'Hızlı Şarj İstasyonu Yoğunluğu ve Yazılım Güncelleme Takibi',
          category: 'Elektronik',
          frequency: 58,
          description: 'Bayram ve tatil dönemlerinde ana arter DC istasyonlarında sıra oluşabilmektedir.',
          advice: 'Rota planlayıcı uygulamalarla alternatif şarj noktaları önceden işaretlenmelidir.'
        },
        {
          title: 'Sert Süspansiyon ve Rejeneratif Fren Alışkanlığı',
          category: 'Konfor',
          frequency: 49,
          description: 'Yüksek batarya ağırlığını dengelemek için süspansiyonlar içten yanmalı modellere göre daha sıkı ayarlanır.',
          advice: 'Rejeneratif fren kademesini şehir içinde yüksek, otoyolda süzülme modunda kullanmak konforu artırır.'
        }
      ];
    }

    if (cat === 'Motosiklet' || cat === 'ATV' || cat === 'UTV') {
      return [
        {
          title: 'Yüksek Hızda Rüzgar Koruması ve Sele Konforu',
          category: 'Konfor',
          frequency: 69,
          description: 'Uzun mesafe sürüşlerinde fabrika selesi sertleşebilir ve rüzgar yorgunluğu oluşabilir.',
          advice: 'Tur camı ve jel sele pedi uzun yol konforunu belirgin şekilde yükseltir.'
        },
        {
          title: 'Orijinal Sarf Malzeme ve Lastik Maliyetleri',
          category: 'Maliyet',
          frequency: 62,
          description: 'Fren balatası, kaliteli hamurlu lastik ve periyodik bakım aralıkları otomobile göre daha sıktır.',
          advice: 'Mevsime uygun hamurlu lastikler ve doğru hava basıncı hem güvenliği hem lastik ömrünü korur.'
        }
      ];
    }

    return [
      {
        title: 'Yüksek Hızda Yol ve Rüzgar Sesi Yalıtımı',
        category: 'Yalıtım',
        frequency: 61,
        description: '110 km/s üzerindeki otoyol hızlarında pütürlü asfaltta lastik uğultusu ve ayna çevresi rüzgar sesi hissedilebilir.',
        advice: 'Düşük desibelli konfor lastikleri ve fitil bakımı kabin akustiklerini belirgin biçimde iyileştirir.'
      },
      {
        title: 'Periyodik Bakım, Yedek Parça ve Sigorta/MTV Maliyeti',
        category: 'Maliyet',
        frequency: 66,
        description: 'Donanım paketindeki büyük jantlar, LED farlar ve sürüş asistan sensörleri onarım ve bakım kalemlerini yükseltebilir.',
        advice: 'Bakım geçmişi belgeli, üretici onaylı yağ ve filtre kullanılan araçlar uzun vadede çok daha ekonomiktir.'
      },
      {
        title: 'İkinci El Ekspertiz ve Kullanım Geçmişi Hassasiyeti',
        category: 'Kullanım',
        frequency: 54,
        description: 'Özellikle turbo beslemeli ve otomatik şanzımanlı versiyonlarda önceki bakım düzeni arıza riskini doğrudan belirler.',
        advice: 'Alım öncesi diyagnostik hata taraması, şanzıman test sürüşü ve soğuk çalıştırma kontrolü yapılmalıdır.'
      }
    ];
  }

  /* 3 Clean Monochrome Technical Slides per Category (NO gradients, NO neon, NO dark mode, NO purple) */
  function getCategoryBlueprintKey(categoryName) {
    const low = String(categoryName || '').toLocaleLowerCase('tr');
    if (low.includes('elektrik')) return 'electric';
    if (low.includes('arazi') || low.includes('suv') || low.includes('pickup')) return 'suv';
    if (low.includes('minivan') || low.includes('panelvan') || low.includes('ticari') || low.includes('karavan')) return 'van';
    if (low.includes('klasik')) return 'classic';
    if (low.includes('motosiklet') || low.includes('atv') || low.includes('utv')) return 'moto';
    return 'sedan';
  }

  function buildBlueprintSvg(type, viewIndex, titleText, subText) {
    const baseBps = window.OtoKatalog.Blueprints || {};

    if (viewIndex === 0) {
      if (type === 'moto') {
        return (
          '<svg class="slider-schematic-svg" viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<line x1="36" y1="146" x2="384" y2="146" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/>' +
          '<circle cx="114" cy="116" r="30" stroke="currentColor" stroke-width="2.2"/>' +
          '<circle cx="114" cy="116" r="13" stroke="currentColor" stroke-width="1.4"/>' +
          '<circle cx="306" cy="116" r="30" stroke="currentColor" stroke-width="2.2"/>' +
          '<circle cx="306" cy="116" r="13" stroke="currentColor" stroke-width="1.4"/>' +
          '<path d="M114 116 L176 112 L214 70 L272 64 L306 116" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M138 78 L194 78 L236 58 L272 44 L292 52" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="176" y="86" width="54" height="32" rx="4" stroke="currentColor" stroke-width="1.6"/>' +
          '<line x1="256" y1="42" x2="274" y2="42" stroke="currentColor" stroke-width="2.2"/>' +
          '</svg>'
        );
      }
      if (baseBps[type]) {
        return baseBps[type].replace('slider-blueprint-svg', 'slider-schematic-svg');
      }
      return (baseBps.sedan || '').replace('slider-blueprint-svg', 'slider-schematic-svg');
    }

    if (viewIndex === 1) {
      /* Top-down Chassis & Axle Technical Diagram */
      return (
        '<svg class="slider-schematic-svg" viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="74" y="42" width="272" height="96" rx="22" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="138" y="54" width="132" height="72" rx="10" stroke="currentColor" stroke-width="1.4"/>' +
        '<line x1="126" y1="24" x2="126" y2="156" stroke="currentColor" stroke-width="1.6"/>' +
        '<line x1="294" y1="24" x2="294" y2="156" stroke="currentColor" stroke-width="1.6"/>' +
        '<line x1="126" y1="90" x2="294" y2="90" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 4"/>' +
        '<rect x="108" y="20" width="36" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/>' +
        '<rect x="108" y="146" width="36" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/>' +
        '<rect x="276" y="20" width="36" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/>' +
        '<rect x="276" y="146" width="36" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/>' +
        '<rect x="258" y="72" width="44" height="36" rx="4" stroke="currentColor" stroke-width="1.5"/>' +
        '</svg>'
      );
    }

    /* Slide 3: Front Elevation & Dimension Lines */
    return (
      '<svg class="slider-schematic-svg" viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="70" y1="146" x2="350" y2="146" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/>' +
      '<path d="M116 126 L120 82 L148 44 L272 44 L300 82 L304 126 Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M140 82 L156 54 L264 54 L280 82 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<rect x="128" y="96" width="32" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/>' +
      '<rect x="260" y="96" width="32" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/>' +
      '<rect x="174" y="102" width="72" height="14" rx="2" stroke="currentColor" stroke-width="1.4"/>' +
      '<rect x="122" y="126" width="26" height="20" rx="2" stroke="currentColor" stroke-width="1.8"/>' +
      '<rect x="272" y="126" width="26" height="20" rx="2" stroke="currentColor" stroke-width="1.8"/>' +
      '<line x1="116" y1="28" x2="304" y2="28" stroke="currentColor" stroke-width="1.2"/>' +
      '<line x1="116" y1="22" x2="116" y2="34" stroke="currentColor" stroke-width="1.2"/>' +
      '<line x1="304" y1="22" x2="304" y2="34" stroke="currentColor" stroke-width="1.2"/>' +
      '</svg>'
    );
  }

  function buildSlidesForDossier(categoryName, fullTitle, attrs) {
    const bpType = getCategoryBlueprintKey(categoryName);
    return [
      {
        title: 'Yan Profil & Gövde Şeması',
        caption: fullTitle + ' — ' + attrs.fuel + ' · ' + attrs.powerSummary,
        svg: buildBlueprintSvg(bpType, 0, fullTitle, attrs.powerSummary)
      },
      {
        title: 'Üst Plan — Şasi ve Aktarma Mimarisi',
        caption: attrs.drivetrain + ' · ' + attrs.gearbox,
        svg: buildBlueprintSvg(bpType, 1, fullTitle, attrs.drivetrain)
      },
      {
        title: 'Ön Görünüm & İz Genişliği Diyagramı',
        caption: attrs.l6 + ' Donanım · ' + attrs.l7,
        svg: buildBlueprintSvg(bpType, 2, fullTitle, attrs.l6)
      }
    ];
  }

  function resolveDossier(leafNode) {
    const pathNames = leafNode.pathNames || [];
    const attrs = parseAttributesFromPath(pathNames);
    const curated = findBestCuratedMatch(pathNames);

    const fullTitle = [attrs.l3, attrs.l4, attrs.l5, attrs.l6, attrs.l7]
      .filter(Boolean)
      .join(' · ');

    if (curated) {
      const base = JSON.parse(JSON.stringify(curated.subgroup));
      /* Overlay exact XML 7-level version & package attributes */
      const motorRows = base.technicalSpecs.motorAktarma.slice();
      motorRows.unshift(['Seçili XML Versiyonu', attrs.l6 + ' — ' + attrs.l7]);

      return {
        id: leafNode.id,
        title: attrs.l3 + ' ' + attrs.l4 + ' — ' + attrs.l5 + ' (' + attrs.l6 + ')',
        versionLabel: attrs.l7,
        categoryName: attrs.cat,
        years: base.years,
        bodyType: base.bodyType,
        segment: attrs.l6 + ' Paketi',
        fuel: attrs.fuel || base.fuel,
        powerSummary: attrs.hpNum ? attrs.powerSummary : base.powerSummary,
        torqueSummary: base.torqueSummary,
        zeroToHundred: base.zeroToHundred,
        consumptionSummary: base.consumptionSummary,
        gearboxSummary: attrs.gearbox !== 'Manuel / Otomatik' ? attrs.gearbox : base.gearboxSummary,
        chronicRisk: base.chronicRisk,
        summary: base.summary,
        chronicIssues: base.chronicIssues,
        technicalSpecs: {
          motorAktarma: motorRows,
          boyutKapasite: base.technicalSpecs.boyutKapasite,
          sasiFren: base.technicalSpecs.sasiFren
        },
        factoryData: base.factoryData,
        userIssues: base.userIssues,
        slides: buildSlidesForDossier(attrs.cat, fullTitle, attrs)
      };
    }

    const chronicIssues = buildContextualChronicIssues(attrs);
    const hasHigh = chronicIssues.some(function (i) { return i.severity === 'high'; });
    const chronicRisk = hasHigh ? 'high' : chronicIssues.length >= 2 ? 'medium' : 'low';

    return {
      id: leafNode.id,
      title: attrs.l3 + ' ' + attrs.l4 + ' — ' + attrs.l5 + ' (' + attrs.l6 + ')',
      versionLabel: attrs.l7,
      categoryName: attrs.cat,
      years: 'XML Katalog Kaydı',
      bodyType: attrs.cat,
      segment: attrs.l6,
      fuel: attrs.fuel,
      powerSummary: attrs.powerSummary,
      torqueSummary: attrs.torqueSummary,
      zeroToHundred: attrs.zeroToHundred,
      consumptionSummary: attrs.consumptionSummary,
      gearboxSummary: attrs.gearbox,
      chronicRisk: chronicRisk,
      summary:
        attrs.cat +
        ' kategorisi altında yer alan ' +
        attrs.l3 +
        ' ' +
        attrs.l4 +
        ' (' +
        attrs.l5 +
        ' / ' +
        attrs.l6 +
        ' — ' +
        attrs.l7 +
        ') versiyonunun yapısal teknik özellikleri, aktarma karakteri, kronik kontrol noktaları ve kullanıcı geri bildirim özeti.',
      chronicIssues: chronicIssues,
      technicalSpecs: {
        motorAktarma: [
          ['Marka / Grup (Seviye 3)', attrs.l3],
          ['Model / Seri (Seviye 4)', attrs.l4],
          ['Motor / Alt Seri (Seviye 5)', attrs.l5],
          ['Donanım / Paket (Seviye 6)', attrs.l6],
          ['Versiyon (Seviye 7)', attrs.l7],
          ['Motor Hacmi / Tipi', attrs.displacementText],
          ['Şanzıman', attrs.gearbox],
          ['Aktarma / Çekiş', attrs.drivetrain]
        ],
        boyutKapasite: [
          ['Ana Kategori', attrs.cat],
          ['Yakıt / Enerji Sistemi', attrs.fuel],
          ['Donanım Seviyesi', attrs.l6],
          ['Sınıf Yapısı', attrs.cat + ' Standart Ölçüleri']
        ],
        sasiFren: [
          ['Ön / Arka Fren', 'ABS Destekli Disk Sistem'],
          ['Süspansiyon / Gövde', attrs.cat === 'Arazi, SUV & Pickup' ? 'Yüksek Şasi / Güçlendirilmiş Süspansiyon' : 'Fabrika Standart Şasi'],
          ['Güvenlik & Kontrol', 'Elektronik Denge ve Aktarma Yönetimi']
        ]
      },
      factoryData: {
        performans: [
          ['Maksimum Güç', attrs.powerSummary],
          ['Tahmini / Sınıf Torku', attrs.torqueSummary],
          ['0 - 100 km/s', attrs.zeroToHundred],
          ['Aktarma Yapısı', attrs.gearbox]
        ],
        tuketimMenzil: [
          ['Karma Tüketim / Menzil', attrs.consumptionSummary],
          ['Enerji / Yakıt Tipi', attrs.fuel],
          ['Çekiş Sistemi', attrs.drivetrain]
        ],
        emisyonBakim: [
          ['Önerilen Bakım Periyodu', attrs.fuel === 'Tam Elektrikli (BEV)' ? '20.000 - 40.000 km / 2 Yıl' : '10.000 - 15.000 km / 1 Yıl'],
          ['Sıvı & Filtre Kontrolü', 'Üretici Onaylı Viskozite & Orijinal Filtre'],
          ['Katalog Kaynağı', 'vasita-liste.xml (7 Katmanlı Ağaç)']
        ]
      },
      userIssues: buildContextualUserIssues(attrs),
      slides: buildSlidesForDossier(attrs.cat, fullTitle, attrs)
    };
  }

  /* ------------------------------------------------------------------------
     Progressive Branch Briefing Resolver (Levels 3, 4, 5, 6)
     Level 1 & Level 2 return null (unchanged main category view).
     ------------------------------------------------------------------------ */

  const BRAND_PROFILES = {
    'alfa romeo': { origin: 'İtalya', character: 'Sürüş dinamiği, keskin direksiyon tepkisi ve özgün İtalyan tasarımı odaklıdır.', reliability: 'Bakım takvimi aksatılmadığında keyiflidir; Twin Spark varyatör, MultiAir ünitesi ve Selespeed şanzıman düzenli uzman servis ister.' },
    'audi': { origin: 'Almanya', character: 'Yüksek kabin işçiliği, quattro dört çeker teknolojisi ve sade Alman ergonomisi sunar.', reliability: 'TDI ve güncel TFSI motorlar uzun ömürlüdür; S tronic/DSG şanzıman bakımı ve premium sensör/far onarım maliyetleri göz önünde bulundurulmalıdır.' },
    'bmw': { origin: 'Almanya', character: 'Arkadan itiş dengesi, sportif sürüş pozisyonu ve ZF8 otomatik şanzıman uyumuyla öne çıkar.', reliability: 'B48/B47 modüler motorlar oldukça dayanıklıdır; eski N13/N47 serilerinde soğutma plastikleri, yağ kaçakları ve triger zinciri kritik kontrol noktalarıdır.' },
    'byd': { origin: 'Çin', character: 'Kendi ürettiği Blade LFP batarya mimarisi, standart ısı pompası ve zengin donanım seviyesiyle öne çıkar.', reliability: 'Elektrikli ve DM-i hibrit güç aktarma sistemleri yüksek termal güvenlik ve düşük mekanik bakım sunar.' },
    'chevrolet': { origin: 'ABD / G. Kore', character: 'Dönemine göre güçlü gövde tasarımı ve erişilebilir donanım paketleriyle (LS/LT/LTZ) bilinir.', reliability: 'Özellikle 1.6 atmosferik motorlarda yağ soğutucu contası, termostat ve LPG’de subap hassasiyeti yakından takip edilmelidir.' },
    'citroen': { origin: 'Fransa', character: 'Yumuşak süspansiyon (Advanced Comfort) ve konfor odaklı aile kullanımı ön plandadır.', reliability: '1.5 BlueHDi’da AdBlue/7mm zincir, 2023 öncesi 1.2 PureTech’te yağ içinde çalışan triger kayışı (wet belt) mutlaka onaylı yağ ile takip edilmelidir.' },
    'dacia': { origin: 'Romanya / Renault Grubu', character: 'Sade mekanik yapı, yüksek yerden yükseklik ve erişilebilir satın alma/bakım maliyeti sunar.', reliability: 'Renault kökenli 1.5 dCi / 1.3 TCe motorlar sağlamdır; kabin yalıtımı ve sert plastik trimler ekonomik sınıf karakterindedir.' },
    'fiat': { origin: 'İtalya / Türkiye', character: 'Yaygın servis ağı, ekonomik yedek parça ve Türkiye yol koşullarına uyumlu pratik modeller sunar.', reliability: 'MultiJet dizel ve 1.4 Fire motorlar mekanik olarak kolay tamir edilir; 1.4 Fire’da düzenli yağ seviyesi kontrolü önemlidir.' },
    'ford': { origin: 'ABD / Almanya / Türkiye', character: 'Sınıf lideri şasi dengesi, keskin direksiyon hissiyatı ve dayanıklı ticari araç altyapısı ile tanınır.', reliability: '1.5 TDCi sağlamdır; 1.5/2.0 EcoBlue motorlarda doğru yağ kodu, AdBlue ve eksantrik/wet-belt bakım aralığına uyulmalıdır.' },
    'honda': { origin: 'Japonya', character: 'Yüksek devir seven atmosferik i-VTEC motorlar, fabrika LPG uyumu ve güvenilir hibrit sistemler sunar.', reliability: 'Mekanik arıza oranı sektör ortalamasının çok altındadır; düzenli CVT yağı ve LPG’de 40.000 km subap ayarı ile uzun ömürlüdür.' },
    'hyundai': { origin: 'Güney Kore', character: 'Zengin donanım listesi, modern tasarım, 5 yıl garanti ve geniş benzin/dizel/elektrikli ürün gamı sunar.', reliability: 'MPI atmosferik ve CRDi dizel motorlar oldukça güvenilirdir; kuru 7DCT şanzımanlarda yoğun yokuş trafiği disiplini önerilir.' },
    'kia': { origin: 'Güney Kore', character: 'Hyundai grubunun güvenilir mekanik altyapısını sportif tasarım ve yüksek donanımla birleştirir.', reliability: 'Mekanik dayanıklılığı yüksektir; elektrikli EV serilerinde ICCU güncellemeleri ve DCT modellerde trafik ısınma uyarısı takip edilmelidir.' },
    'land rover': { origin: 'Birleşik Krallık', character: 'Üst düzey lüks kabin ve gerçek arazi kabiliyetini bir arada sunan prestijli SUV ailesidir.', reliability: 'Havalı süspansiyon, elektronik modüller ve özellikle 3.0 TDV6/SDV6 dizel motorlarda yüksek bakım/onarım bütçesi gerektirir.' },
    'mazda': { origin: 'Japonya', character: 'Skyactiv atmosferik motor mühendisliği, klasik tam otomatik şanzıman ve sürücü odaklı ergonomi sunar.', reliability: 'Turbosuz Skyactiv-G benzinli motorlar sektörün en sorunsuz güç üniteleri arasındadır; kaporta/parça tedariği ana akıma göre pahalı olabilir.' },
    'mercedes-benz': { origin: 'Almanya', character: 'Üstün sürüş konforu, yüksek yalıtım, güvenlik mühendisliği ve prestijli kabin kalitesi sunar.', reliability: 'G-Tronic şanzımanlar ve OM654 motorlar sağlamdır; dizellerde NOx/AdBlue sensörleri ve yetkili servis/far maliyetleri yüksektir.' },
    'nissan': { origin: 'Japonya', character: 'Crossover (Qashqai/Juke) öncülüğü, e-Power seri hibrit ve sağlam Navara pickup mirasıyla bilinir.', reliability: '1.5 dCi ve 1.3 DIG-T motorlar uyumludur; eski nesil X-Tronic CVT şanzımanlarda 60.000 km yağ değişimi ihmal edilmemelidir.' },
    'opel': { origin: 'Almanya', character: 'Sert ve dengeli Alman yol tutuşu, AGR ergonomik koltuklar ve güçlü far teknolojisiyle bilinir.', reliability: 'Eski 1.4 Turbo’da termostat/soğutma, güncel Stellantis ortaklı 1.2 Turbo/1.5 D motorlarda onaylı yağ ve triger/zincir takibi önemlidir.' },
    'peugeot': { origin: 'Fransa', character: 'Dikkat çekici modern tasarım, i-Cockpit sürüş ortamı ve pürüzsüz Aisin EAT8 şanzıman kombinasyonu sunar.', reliability: 'EAT8 tam otomatik şanzıman çok sorunsuzdur; 2023 öncesi 1.2 PureTech wet-belt ve 1.5 BlueHDi AdBlue/7mm zincir en önemli kontrol başlıklarıdır.' },
    'renault': { origin: 'Fransa / Türkiye', character: 'Ekonomik yakıt tüketimi, yaygın servis ağı ve Türkiye’de yüksek ikinci el likiditesi ile öne çıkar.', reliability: '1.5 dCi ve 1.3 TCe motorlar rüştünü ispatlamıştır; 1.3 TCe’de plastik termostat gövdesi ve 1.5 dCi’da turbo hortumu takip edilmelidir.' },
    'seat': { origin: 'İspanya / VW Grubu', character: 'Volkswagen MQB platformunu daha dinamik tasarım ve sportif FR karakteriyle sunar.', reliability: 'TSI/eTSI motor ve DSG şanzıman karakteri VW ile ortaktır; düzenli bakım ve DQ200 trafik kullanım disiplini önerilir.' },
    'skoda': { origin: 'Çekya / VW Grubu', character: 'VW mühendisliğini sınıf lideri bagaj hacmi, geniş diz mesafesi ve pratik çözümlerle birleştirir.', reliability: 'Mekanik altyapı VW ile birebir ortaktır; fiyat/fayda oranı ve aile kullanım ergonomisi oldukça yüksektir.' },
    'togg': { origin: 'Türkiye', character: 'Yerli mühendislik, uçtan uca dijital kokpit, 180 kW hızlı şarj desteği ve ferah C-SUV kabini sunar.', reliability: 'Elektrikli aktarma mekanik olarak sadedir; OTA yazılım güncellemeleri ve 12V yardımcı akü takibi güncel sürümlerle stabilize edilmiştir.' },
    'toyota': { origin: 'Japonya / Türkiye', character: 'Dünya çapında güvenilirlik liderliği, kendi kendini şarj eden e-CVT hibrit sistemi ve düşük arıza oranıyla tanınır.', reliability: 'Hibrit batarya fan filtresi temizliği ve 12V akü kontrolü dışında mekanik sorun riski sektörün en düşük seviyesindedir.' },
    'volkswagen': { origin: 'Almanya', character: 'Dengeli sürüş kalitesi, yüksek ikinci el değeri, ergonomik kabin ve güçlü TDI/TSI motor ailesiyle referans markadır.', reliability: 'MQB şasi ve motor verimliliği çok iyidir; DQ200 kuru kavrama DSG, elektrikli devirdaim ve dizellerde DPF/AdBlue takibi önem taşır.' },
    'volvo': { origin: 'İsveç', character: 'Üst düzey aktif/pasif güvenlik teknolojileri, İskandinav kabin sadeliği ve uzun yol konforu sunar.', reliability: 'Temel şasi ve motor yapısı güvenilirdir; orijinal yedek parça, sensör kalibrasyonu ve yetkili bakım giderleri premium segment düzeyindedir.' }
  };

  function collectLeavesUnder(node, limit) {
    const out = [];
    function walk(n) {
      if (limit && out.length >= limit) return;
      if (n.isLeaf || !n.children || n.children.length === 0) {
        out.push(n);
        return;
      }
      for (let i = 0; i < n.children.length; i++) {
        walk(n.children[i]);
        if (limit && out.length >= limit) return;
      }
    }
    walk(node);
    return out;
  }

  function findTrimInfoForBrandAndPackage(brandName, pkgName) {
    const pc = window.OtoKatalog.PagesContent;
    if (!pc || !Array.isArray(pc.BRAND_TRIM_GROUPS)) return null;
    const bLow = norm(brandName);
    const pLow = norm(pkgName);
    const brandGroup = pc.BRAND_TRIM_GROUPS.find(function (bg) {
      return norm(bg.brand) === bLow || bLow.includes(norm(bg.brand));
    });
    if (!brandGroup) return null;

    const matchedPkg = brandGroup.packages.find(function (pk) {
      const nPk = norm(pk.name);
      return nPk === pLow || nPk.includes(pLow) || pLow.includes(nPk.split(' ')[0]);
    });
    return {
      brandGroup: brandGroup,
      matchedPkg: matchedPkg || null
    };
  }

  function resolveBranchBriefing(branchNode) {
    /* User rule: Do NOT add briefing on Level 1 (Vasıta) or Level 2 (Otomobil, Arazi/SUV, etc.) */
    if (!branchNode || branchNode.level < 3 || branchNode.isLeaf) return null;

    const p = branchNode.pathNames || [];
    const catName = p[1] || 'Vasıta';
    const l3 = p[2] || '';
    const l4 = p[3] || '';
    const l5 = p[4] || '';
    const l6 = p[5] || '';

    const sampleLeaves = collectLeavesUnder(branchNode, 80);
    const hpVals = [];
    const fuelSet = new Set();
    const gearboxSet = new Set();

    sampleLeaves.forEach(function (lf) {
      const a = parseAttributesFromPath(lf.pathNames);
      if (a.hpNum) hpVals.push(Math.round(a.hpNum));
      if (a.fuel) fuelSet.add(a.fuel);
      if (a.gearbox && a.gearbox !== 'Manuel / Otomatik') gearboxSet.add(a.gearbox);
    });

    const hpRange = hpVals.length
      ? Math.min.apply(null, hpVals) === Math.max.apply(null, hpVals)
        ? Math.min.apply(null, hpVals) + ' BG'
        : Math.min.apply(null, hpVals) + ' – ' + Math.max.apply(null, hpVals) + ' BG'
      : 'Sınıf Standardı';

    const fuelsText = Array.from(fuelSet).slice(0, 4).join(', ') || 'Çeşitli';
    const gearboxesText = Array.from(gearboxSet).slice(0, 3).join(', ') || 'Manuel / Otomatik';

    /* LEVEL 3: Marka / Grup Briefing */
    if (branchNode.level === 3) {
      const profile = BRAND_PROFILES[norm(l3)] || null;
      const trimMatch = findTrimInfoForBrandAndPackage(l3, '');
      const highlights = [
        ['Kategori', catName],
        ['Model / Seri Sayısı', branchNode.children.length + ' Model'],
        ['Katalogdaki Güç Aralığı', hpRange],
        ['Yakıt / Enerji Seçenekleri', fuelsText],
        ['Şanzıman Aileleri', gearboxesText]
      ];
      if (trimMatch && trimMatch.brandGroup) {
        highlights.push(['Donanım Paket Sıralaması', trimMatch.brandGroup.hierarchy]);
      }

      return {
        level: 3,
        badge: 'Marka Genel Özeti',
        title: l3 + ' — Marka Teknik ve Güvenilirlik Profili',
        summary: profile
          ? profile.character + ' ' + profile.reliability
          : catName + ' kategorisinde yer alan ' + l3 + ' markasının ' + branchNode.children.length + ' model serisi ve toplam ' + branchNode.leafCount + ' versiyonuna ait genel güç, yakıt ve aktarma özeti. Detaylı teknik veri için aşağıdan bir model seçebilirsiniz.',
        metrics: highlights,
        chronicPreview: [],
        userNote: profile ? 'Genel Değerlendirme (' + profile.origin + '): ' + profile.reliability : null
      };
    }

    /* Representative leaf for Levels 4, 5, 6 to pull real curated / engine-aware insights */
    const repLeaf = sampleLeaves[0];
    const repDossier = repLeaf ? resolveDossier(repLeaf) : null;

    /* LEVEL 4: Model / Seri Briefing (e.g., Audi > A3, BMW > 3 Serisi) */
    if (branchNode.level === 4) {
      const profile = BRAND_PROFILES[norm(l3)] || null;
      const engineNames = branchNode.children.map(function (c) { return c.name; }).slice(0, 6).join(', ');
      const metrics = [
        ['Marka & Model', l3 + ' ' + l4],
        ['Motor / Alt Seri Seçenekleri', branchNode.children.length + ' Seçenek (' + engineNames + (branchNode.children.length > 6 ? '...' : '') + ')'],
        ['Güç Aralığı', hpRange],
        ['Yakıt Seçenekleri', fuelsText],
        ['Şanzıman Seçenekleri', gearboxesText]
      ];

      /* Collect unique chronic titles across distinct engine branches (up to 3) */
      const chronicPreview = [];
      const seenTitles = new Set();
      branchNode.children.slice(0, 4).forEach(function (engChild) {
        const subLeaf = collectLeavesUnder(engChild, 1)[0];
        if (!subLeaf) return;
        const d = resolveDossier(subLeaf);
        (d.chronicIssues || []).forEach(function (ci) {
          if (!seenTitles.has(ci.title) && chronicPreview.length < 3) {
            seenTitles.add(ci.title);
            chronicPreview.push(ci);
          }
        });
      });

      return {
        level: 4,
        badge: 'Model Genel Özeti',
        title: l3 + ' ' + l4 + ' — Model Hakkında Bilinmesi Gerekenler',
        summary:
          (repDossier && repDossier.summary ? repDossier.summary + ' ' : '') +
          (profile ? profile.character : '') +
          ' Aşağıdan motor / alt seri seçerek ilgili motora özel tam teknik verilere ve kronik detaylara inebilirsiniz.',
        metrics: metrics,
        chronicPreview: chronicPreview,
        userNote: repDossier && repDossier.userIssues && repDossier.userIssues[0]
          ? 'Öne Çıkan Kullanıcı Geri Bildirimi: ' + repDossier.userIssues[0].title + ' — ' + repDossier.userIssues[0].description
          : null
      };
    }

    /* LEVEL 5: Motor / Alt Seri Briefing (e.g., BMW > 3 Serisi > 320d, Audi > A3 > 1.5 TFSI) */
    if (branchNode.level === 5) {
      const pkgNames = branchNode.children.map(function (c) { return c.name; }).join(', ');
      const metrics = [
        ['Araç & Motor', l3 + ' ' + l4 + ' · ' + l5],
        ['Güç / Tork Özeti', (repDossier ? repDossier.powerSummary + ' / ' + repDossier.torqueSummary : hpRange)],
        ['Yakıt & Karma Tüketim', (repDossier ? repDossier.fuel + ' · ' + repDossier.consumptionSummary : fuelsText)],
        ['0 - 100 km/s', repDossier ? repDossier.zeroToHundred : '—'],
        ['Şanzıman Seçenekleri', gearboxesText],
        ['Sunulan Donanım Paketleri', pkgNames]
      ];

      return {
        level: 5,
        badge: 'Motor & Alt Seri Teknik Özeti',
        title: l3 + ' ' + l4 + ' ' + l5 + ' — Motor Özellikleri ve Kronik Kontrol Noktaları',
        summary: repDossier
          ? repDossier.summary + ' Daha spesifik donanım paketi ve şanzıman versiyonu verileri için aşağıdan bir paket seçebilirsiniz.'
          : l3 + ' ' + l4 + ' ' + l5 + ' motor alt serisinin öne çıkan teknik ve kronik bilgileri aşağıda özetlenmiştir.',
        metrics: metrics,
        chronicPreview: repDossier ? (repDossier.chronicIssues || []).slice(0, 3) : [],
        userNote: repDossier && repDossier.userIssues && repDossier.userIssues.length
          ? 'Sık Bildirilen Kullanıcı Konusu: ' + repDossier.userIssues[0].title + ' — ' + repDossier.userIssues[0].advice
          : null
      };
    }

    /* LEVEL 6: Donanım / Paket Briefing (e.g., BMW > 3 Serisi > 320d > M Sport) */
    const trimInfo = findTrimInfoForBrandAndPackage(l3, l6);
    const matchedPkg = trimInfo ? trimInfo.matchedPkg : null;
    const verNames = branchNode.children.map(function (c) { return c.name; }).join(', ');

    const metrics = [
      ['Seçili Paket', l6 + (matchedPkg ? ' (' + matchedPkg.tierLabel + ')' : '')],
      ['Motor & Güç', l5 + ' · ' + hpRange],
      ['Yakıt & Tüketim', repDossier ? repDossier.fuel + ' · ' + repDossier.consumptionSummary : fuelsText],
      ['Şanzıman & Aktarma', gearboxesText],
      ['Mevcut Versiyonlar', verNames]
    ];
    if (matchedPkg) {
      metrics.push(['Paket Donanım Özeti', matchedPkg.highlights]);
    }

    return {
      level: 6,
      badge: 'Donanım Paketi & Motor Özeti',
      title: l3 + ' ' + l4 + ' ' + l5 + ' — ' + l6 + ' Paketi Özeti',
      summary: matchedPkg
        ? matchedPkg.note + ' Tam fabrika verileri ve şema galerisi için aşağıdan son versiyonu seçebilirsiniz.'
        : (repDossier ? repDossier.summary : '') + ' Tam teknik dosya ve fabrika verileri için aşağıdan bir versiyon seçebilirsiniz.',
      metrics: metrics,
      chronicPreview: repDossier ? (repDossier.chronicIssues || []).slice(0, 2) : [],
      userNote: matchedPkg ? 'Paket Hiyerarşisi: ' + trimInfo.brandGroup.hierarchy : null
    };
  }

  window.OtoKatalog.DossierResolver = {
    resolveDossier: resolveDossier,
    resolveBranchBriefing: resolveBranchBriefing
  };
})();
