/* ==========================================================================
   OTOKATALOG — Multi-Page + 7-Level XML Catalog Controller
   Standalone HTML Pages Sharing Full Website Shell:
   - index.html (home + 7-level catalog & vehicle dossiers)
   - donanim-paketleri.html (Brand-Grouped A-Z Trim Packages)
   - bilinmesi-gerekenler.html (Driver Knowledge Hub)
   - yakit-turleri.html (Complete Vehicle Fuel Types)
   - sss.html (Sıkça Sorulan Sorular)
   - iletisim.html (İletişim & Veri Bildirimi)
   ========================================================================== */
(function () {
  'use strict';

  const XmlLoader = window.OtoKatalog.XmlLoader;
  const DossierResolver = window.OtoKatalog.DossierResolver;
  const PagesContent = window.OtoKatalog.PagesContent;

  const PAGE_META = {
    home: { file: 'index.html', title: 'Ana Sayfa', group: 'ANA' },
    packages: { file: 'donanim-paketleri.html', title: 'Donanım Paketleri (A–Z)', group: 'REHBER' },
    guides: { file: 'bilinmesi-gerekenler.html', title: 'Bilinmesi Gerekenler', group: 'REHBER' },
    fuels: { file: 'yakit-turleri.html', title: 'Vasıta Yakıt Türleri', group: 'REHBER' },
    faq: { file: 'sss.html', title: 'Sıkça Sorulan Sorular', group: 'BİLGİ' },
    contact: { file: 'iletisim.html', title: 'İletişim', group: 'BİLGİ' },
    notfound: { file: '404.html', title: '404 — Sayfa Bulunamadı', group: 'HATA' }
  };

  /* 10 Crisp Flat Monochrome SVG Category Icons for Left Sidebar (16x16) */
  const CATEGORY_ICONS = {
    otomobil:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 14l2-5.5A2 2 0 0 1 6.9 7h10.2a2 2 0 0 1 1.9 1.5L21 14v4h-2v-1.5H5V18H3v-4z"/>' +
      '<circle cx="7" cy="15.5" r="1.5"/><circle cx="17" cy="15.5" r="1.5"/>' +
      '</svg>',
    suv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2.5 14.5l1.5-6A1.8 1.8 0 0 1 5.8 7h9.8l3.4 3.5H21a1 1 0 0 1 1 1v3.5h-2.2M2.5 14.5h2M9.5 15h5"/>' +
      '<circle cx="7" cy="15.5" r="2.2"/><circle cx="17.2" cy="15.5" r="2.2"/>' +
      '<line x1="10" y1="7" x2="10" y2="11"/>' +
      '</svg>',
    minivan:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 15V7.5A1.5 1.5 0 0 1 4.5 6h11.2a2 2 0 0 1 1.7 1l2.6 4.2V15h-1.8M3 15h1.8M9 15h6"/>' +
      '<circle cx="7" cy="15.8" r="2"/><circle cx="16.8" cy="15.8" r="2"/>' +
      '<line x1="13" y1="6" x2="13" y2="11.5"/><line x1="3" y1="11.5" x2="20" y2="11.5"/>' +
      '</svg>',
    motosiklet:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="5.5" cy="16" r="3"/><circle cx="18.5" cy="16" r="3"/>' +
      '<path d="M5.5 16l4-5h4.5l2.5 5M14 11l1.5-4H18M9.5 11L8 8.5H6"/>' +
      '</svg>',
    ticari:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2" y="6" width="12.5" height="9.5" rx="1"/>' +
      '<path d="M14.5 9.5h4.2l2.8 3v3h-2M2 15.5h2.5M9.5 15.5h5"/>' +
      '<circle cx="7" cy="16.2" r="2"/><circle cx="17.5" cy="16.2" r="2"/>' +
      '</svg>',
    elektrikli:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/>' +
      '</svg>',
    karavan:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 15.5V9a3 3 0 0 1 3-3h9.5A3.5 3.5 0 0 1 19 9.5v6h-2.5M3 15.5h5.5M14 15.5h2.5M19 15.5h3"/>' +
      '<circle cx="11.2" cy="16" r="2.2"/>' +
      '<rect x="6" y="9" width="4" height="3" rx="0.5"/><rect x="12.5" y="9" width="3.5" height="6.5" rx="0.5"/>' +
      '</svg>',
    klasik:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 14.5h1.5M19.5 14.5H21v-2.5l-3-.8-2.2-4.2H8.2L6 11.2l-3 .8v2.5"/>' +
      '<line x1="9" y1="14.5" x2="15" y2="14.5"/>' +
      '<circle cx="6.8" cy="15" r="2"/><circle cx="17.2" cy="15" r="2"/>' +
      '<line x1="12" y1="7" x2="12" y2="11.2"/>' +
      '</svg>',
    atv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="6" cy="16" r="2.6"/><circle cx="18" cy="16" r="2.6"/>' +
      '<path d="M4.5 11.5h15l-1.5-2.5h-4l-1-2.5h-3L8.5 9H5.5l-1 2.5z"/>' +
      '<line x1="8.6" y1="15.5" x2="15.4" y2="15.5"/>' +
      '</svg>',
    utv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="6.2" cy="16" r="2.5"/><circle cx="17.8" cy="16" r="2.5"/>' +
      '<path d="M4 12.5h16v2.5h-0.8M4 12.5l2-6h9l3.5 6M10.5 6.5v6M8.7 15.5h6.6"/>' +
      '</svg>'
  };

  function getCategoryIcon(name) {
    const low = String(name || '').toLocaleLowerCase('tr');
    if (low.includes('elektrik')) return CATEGORY_ICONS.elektrikli;
    if (low.includes('arazi') || low.includes('suv') || low.includes('pickup')) return CATEGORY_ICONS.suv;
    if (low.includes('minivan') || low.includes('panelvan')) return CATEGORY_ICONS.minivan;
    if (low.includes('motosiklet')) return CATEGORY_ICONS.motosiklet;
    if (low.includes('ticari')) return CATEGORY_ICONS.ticari;
    if (low.includes('karavan')) return CATEGORY_ICONS.karavan;
    if (low.includes('klasik')) return CATEGORY_ICONS.klasik;
    if (low === 'atv' || low.includes('atv')) return CATEGORY_ICONS.atv;
    if (low === 'utv' || low.includes('utv')) return CATEGORY_ICONS.utv;
    return CATEGORY_ICONS.otomobil;
  }

  /* 22 Crisp Flat Monochrome Geometric SVG Brand Emblems (Offline-Safe, Zero Gradients/Neon) */
  const BRAND_LOGOS = {
    'Alfa Romeo':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="11"/>' +
      '<line x1="14" y1="3.5" x2="14" y2="24.5"/>' +
      '<line x1="8.5" y1="9" x2="8.5" y2="19"/><line x1="5.5" y1="14" x2="11.5" y2="14"/>' +
      '<path d="M17.5 8.5c2.2 1.2 2.2 3.2 0 4.5s-2.2 3.3 0 4.5c1.2.7 1.8 1.5 1.8 2.2" stroke-linecap="round"/>' +
      '</svg>',
    'Audi':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<circle cx="6.2" cy="14" r="3.8"/><circle cx="11.4" cy="14" r="3.8"/><circle cx="16.6" cy="14" r="3.8"/><circle cx="21.8" cy="14" r="3.8"/>' +
      '</svg>',
    'BMW':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="11"/><circle cx="14" cy="14" r="7"/>' +
      '<line x1="14" y1="7" x2="14" y2="21"/><line x1="7" y1="14" x2="21" y2="14"/>' +
      '<path d="M14 7 A7 7 0 0 0 7 14 L14 14 Z" fill="currentColor" stroke="none"/>' +
      '<path d="M14 21 A7 7 0 0 0 21 14 L14 14 Z" fill="currentColor" stroke="none"/>' +
      '</svg>',
    'Chevrolet':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 12h7.5v-2.8h5V12H25l-1.8 4h-7.7v2.8h-5V16H4.8L3 12z"/>' +
      '</svg>',
    'Citroën':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="6 14 14 7 22 14"/><polyline points="6 21 14 14 22 21"/>' +
      '</svg>',
    'Dacia':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="4 9 11.5 9 13 14 11.5 19 4 19"/><polyline points="24 9 16.5 9 15 14 16.5 19 24 19"/>' +
      '</svg>',
    'Fiat':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
      '<rect x="3" y="7" width="22" height="14" rx="2"/>' +
      '<line x1="7.5" y1="18" x2="10.2" y2="10"/><line x1="11.5" y1="18" x2="14.2" y2="10"/><line x1="15.5" y1="18" x2="18.2" y2="10"/><line x1="19.5" y1="18" x2="21.5" y2="12"/>' +
      '</svg>',
    'Ford':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<ellipse cx="14" cy="14" rx="11.5" ry="6.5"/>' +
      '<text x="14" y="16.8" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="8.2" fill="currentColor" stroke="none">Ford</text>' +
      '</svg>',
    'Honda':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 7.5C5 6.1 6.2 5 7.8 5h12.4C21.8 5 23 6.1 23 7.5l-1.4 13c-.2 1.4-1.3 2.5-2.7 2.5H9.1c-1.4 0-2.5-1.1-2.7-2.5L5 7.5z"/>' +
      '<path d="M9.5 8.5l1.3 11M18.5 8.5l-1.3 11M10.4 15.2h7.2" stroke-width="1.9" stroke-linecap="round"/>' +
      '</svg>',
    'Hyundai':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
      '<ellipse cx="14" cy="14" rx="11.5" ry="7"/>' +
      '<path d="M8.5 18l3.5-8M16 18l3.5-8M10.2 15.2c2.5-.5 5.1-1.9 7.5-2.4" stroke-width="1.8"/>' +
      '</svg>',
    'Kia':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 18.5v-9M4 14.5l5.5-5M7.2 12.2l4.3 6.3v-9l4.5 9 4.5-9 3.5 9"/>' +
      '</svg>',
    'Mercedes-Benz':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="11"/>' +
      '<line x1="14" y1="3.5" x2="14" y2="14"/><line x1="14" y1="14" x2="5" y2="19.8"/><line x1="14" y1="14" x2="23" y2="19.8"/>' +
      '</svg>',
    'Nissan':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M6.5 10.2A8.5 8.5 0 0 1 21.5 10.2M21.5 17.8A8.5 8.5 0 0 1 6.5 17.8"/>' +
      '<rect x="3" y="11" width="22" height="6" rx="1"/>' +
      '<text x="14" y="15.5" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="4.6" fill="currentColor" stroke="none">NISSAN</text>' +
      '</svg>',
    'Opel':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="9.5"/>' +
      '<polyline points="2.5 15.5 13 11.5 12 14.8 25.5 12.5"/>' +
      '</svg>',
    'Peugeot':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5.5 5h17v10.5c0 4.5-3.5 7.5-8.5 9-5-1.5-8.5-4.5-8.5-9V5z"/>' +
      '<path d="M10.5 17.5l1.5-5.5 2-2.5 3.5 1.5-1.2 2.5 1.7 4-3.5-1-4 1z" stroke-width="1.4"/>' +
      '</svg>',
    'Renault':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="14 3.5 22 14 14 24.5 6 14"/>' +
      '<polygon points="14 8.5 18 14 14 19.5 10 14"/>' +
      '</svg>',
    'Seat':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 7.5H9.5l-2 4h11"/><path d="M19.5 12.8l-11 2.4"/><path d="M7 20.5h11.5l2-4h-11"/>' +
      '</svg>',
    'Skoda':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="10.5"/>' +
      '<path d="M8 16.5c2-4.5 6.5-6.5 12-6.5l-3.5 3.5 2 2.5H8z"/>' +
      '<circle cx="14.5" cy="13.5" r="1" fill="currentColor" stroke="none"/>' +
      '</svg>',
    'Togg':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="5 7 12.2 14 5 21"/><polyline points="23 7 15.8 14 23 21"/>' +
      '</svg>',
    'Toyota':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<ellipse cx="14" cy="14" rx="11.5" ry="7.8"/>' +
      '<ellipse cx="14" cy="14" rx="2.8" ry="7.2"/>' +
      '<ellipse cx="14" cy="10.5" rx="7.6" ry="2.6"/>' +
      '</svg>',
    'Volkswagen':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="11"/>' +
      '<polyline points="9.2 6.2 14 15.2 18.8 6.2"/>' +
      '<polyline points="6.2 10.8 10.6 21.2 14 14.2 17.4 21.2 21.8 10.8"/>' +
      '</svg>',
    'Volvo':
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="13" cy="15" r="8.5"/>' +
      '<line x1="19" y1="9" x2="24" y2="4"/><polyline points="19.5 4 24 4 24 8.5"/>' +
      '<line x1="4.8" y1="15" x2="21.2" y2="15"/>' +
      '</svg>'
  };

  function getBrandLogoSvg(brandName) {
    if (BRAND_LOGOS[brandName]) return BRAND_LOGOS[brandName];
    const initials = String(brandName || '?').slice(0, 2).toUpperCase();
    return (
      '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="10.5"/>' +
      '<text x="14" y="17.5" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="9" fill="currentColor" stroke="none">' + esc(initials) + '</text>' +
      '</svg>'
    );
  }

  /* 4 Separate Opening Boxes x 8 Vehicles = 32 Real XML Vehicles */
  const HOME_SHOWCASE_GROUPS = [
    {
      id: 'most-chronic',
      title: 'En Çok Kronik Sorun Yaşanan 8 Araç',
      badgeClass: 'tag-high',
      toneClass: 'tone-high',
      description: 'Motor, şanzıman veya emisyon sisteminde tekrarlayan kritik arızalarıyla dikkat isteyen 8 model.',
      items: [
        { brand: 'Peugeot', model: '208', engine: '1.2 PureTech', tag: 'Triger & Yağ Basıncı', reason: 'Yağ içinde çalışan triger kayışının (wet belt) ufalanması ve yağ süzgecini tıkama riski.' },
        { brand: 'BMW', model: '3 Serisi', engine: '316i', tag: 'Soğutma & Conta', reason: 'N13 motor bloğunda plastik soğutma flanşları, külbütör conta kaçakları ve zincir uzaması.' },
        { brand: 'Opel', model: 'Astra', engine: '1.4 Turbo', tag: 'Termostat & LSPI', reason: 'Yüksek çalışma sıcaklığına bağlı su flanşı/termostat çatlaması, bobin ve piston kırılması riski.' },
        { brand: 'Land Rover', model: 'Range Rover Sport', engine: '3.0 TDV6', tag: 'Krank & Havalı Süspansiyon', reason: 'Ağır gövdede krank mili kırılması riski, havalı süspansiyon kompresörü ve elektronik uyarılar.' },
        { brand: 'Chevrolet', model: 'Cruze', engine: '1.6', tag: 'Yağ Soğutucu & Subap', reason: 'Yağ soğutucu contasından suya yağ karışması, termostat ve LPG’de erken subap erimesi.' },
        { brand: 'Volkswagen', model: 'Golf', engine: '1.4 TSI', tag: 'DQ200 & Devirdaim', reason: 'Yoğun trafikte kuru kavrama DSG mekatronik basınç tüpü ve elektrikli devirdaim arızaları.' },
        { brand: 'Peugeot', model: '3008', engine: '1.5 BlueHDi', tag: 'AdBlue & 7mm Zincir', reason: 'AdBlue deposu/pompası UREA geri sayım arızası ve 2022 öncesi 7 mm eksantrik zinciri gevşemesi.' },
        { brand: 'Alfa Romeo', model: '147', engine: '1.6 TS', tag: 'Varyatör & Selespeed', reason: 'Eksantrik varyatörü sesi, 60 bin km triger hassasiyeti ve Selespeed hidrolik pompa sorunları.' }
      ]
    },
    {
      id: 'most-reliable',
      title: 'En Sorunsuz 8 Araç',
      badgeClass: 'tag-low',
      toneClass: 'tone-low',
      description: 'Mekanik dayanıklılığı, düşük arıza oranları ve uzun kilometre performansıyla öne çıkan 8 model.',
      items: [
        { brand: 'Toyota', model: 'Corolla', engine: '1.8 Hybrid', tag: 'e-CVT Hibrit', reason: 'Debriyaj, marş motoru ve kayışı bulunmayan hibrit mimarisiyle sınıfının sorunsuzluk referansı.' },
        { brand: 'Honda', model: 'Civic', engine: '1.6 i-VTEC', tag: 'Atmosferik & LPG', reason: 'R16 atmosferik motoru ve fabrika LPG uyumuyla 400.000+ km sorunsuz kullanım kapasitesi.' },
        { brand: 'Toyota', model: 'Yaris', engine: '1.5 Hybrid', tag: 'Şehir İçi Hibrit', reason: 'Minimum hareketli parça aşınması, uzun fren balatası ömrü ve yüksek Japon kalite standardı.' },
        { brand: 'Mazda', model: '3', engine: '1.5 Skyactiv-G', tag: 'Atmosferik + 6AT', reason: 'Turbosuz yüksek sıkıştırmalı Skyactiv motor ve klasik tam otomatik şanzıman sağlamlığı.' },
        { brand: 'Hyundai', model: 'i20', engine: '1.4 MPI', tag: 'Basit Atmosferik', reason: 'Çok noktalı enjeksiyonlu atmosferik motoru ve klasik tork konvertörlü şanzımanıyla risksiz kullanım.' },
        { brand: 'Suzuki', model: 'Swift', engine: '1.2 Hybrid', tag: 'Zincirli Hafif Yapı', reason: 'Hafif gövde, zincirli basit 1.2 motor ve yıllardır kanıtlanmış düşük mekanik arıza oranı.' },
        { brand: 'Toyota', model: 'Hilux', engine: '2.4 D-4D', tag: 'Merdiven Şasi', reason: 'Zincirli 2GD-FTV motoru ve ağır arazi şasisiyle zorlu koşullarda en yüksek mekanik dayanıklılık.' },
        { brand: 'Honda', model: 'Jazz', engine: '1.5 e:HEV', tag: 'e:HEV Aktarma', reason: 'Geleneksel şanzımansız elektrik ağırlıklı hibrit sürüşüyle çok düşük arıza ve bakım sıklığı.' }
      ]
    },
    {
      id: 'minor-manageable',
      title: 'Ufak Kronikleri Olan, Yönetilebilir 8 Araç',
      badgeClass: 'tag-medium',
      toneClass: 'tone-med',
      description: 'Bilinen küçük kronikleri olsa da düzenli takip ve ekonomik parçalarla kolayca yürütülen 8 model.',
      items: [
        { brand: 'Fiat', model: 'Egea', engine: '1.4 Fire', tag: 'Yağ Takibi', reason: 'Yüksek devirde hafif yağ eksiltme eğilimi vardır; düzenli kontrol ve doğru yağla maliyetsiz yönetilir.' },
        { brand: 'Renault', model: 'Clio', engine: '1.0 TCe', tag: 'Wastegate Sesi', reason: 'Turbo aktüatör çubuğu ince zırıltı yapabilir; sürüşü etkilemez ve motor bloğu oldukça dayanıklıdır.' },
        { brand: 'Renault', model: 'Megane', engine: '1.5 dCi', tag: 'Hortum & Z-Rot', reason: 'Turbo basınç hortumu terlemesi ve Z-rot sesi sık görülür; ucuz ve hızlı çözülen parçalardır.' },
        { brand: 'Dacia', model: 'Duster', engine: '1.5 Blue dCi', tag: 'Trim & Kelepçe', reason: 'Rüzgar sesi ve hortum kelepçesi gevşemesi gibi ufak detaylar dışında sağlam K9K motor sunar.' },
        { brand: 'Fiat', model: 'Fiorino', engine: '1.3 Multijet', tag: 'Takoz & Zincir', reason: 'Ön amortisör takozu sesi ve yüksek km zincir değişimi dışında ekonomik ve uzun ömürlüdür.' },
        { brand: 'Hyundai', model: 'Accent Blue', engine: '1.6 CRDi', tag: 'Direksiyon Burcu', reason: 'Direksiyon tıkırtı burcu (esnek kaplin) çok uygun fiyata yenilenir; motor-şanzıman bloğu sağlamdır.' },
        { brand: 'Ford', model: 'Focus', engine: '1.5 TDCi', tag: 'Enjektör Pulu', reason: 'Enjektör pulu terlemesi ve devirdaim kontrolü dışında 8 valfli dizel motoru çok dayanıklıdır.' },
        { brand: 'Renault', model: 'Symbol', engine: '1.5 dCi', tag: 'Ön Takım & Trim', reason: 'Kabin trim sesleri ve basit ön takım burçları dışında en düşük işletme maliyetli seçeneklerdendir.' }
      ]
    },
    {
      id: 'reliable-but-costly',
      title: 'Kronik Sorunu Olmayan Ama Masraf Açabilecek 8 Araç',
      badgeClass: 'tag-cost',
      toneClass: 'tone-cost',
      description: 'Temel mekaniği sağlam olsa da vergi, premium parça, sensör veya bakım giderleri yüksek 8 model.',
      items: [
        { brand: 'Mercedes-Benz', model: 'E Serisi', engine: 'E 200', tag: 'Premium Servis', reason: 'Temel mekaniği sağlamdır ancak Multibeam far, sensör kalibrasyonu ve yetkili servis maliyetleri yüksektir.' },
        { brand: 'Volvo', model: 'XC60', engine: '2.0 B5', tag: 'Parça & Kasko', reason: 'Güvenilir platforma sahiptir; fakat orijinal kaporta, radar/kamera ve periyodik bakım kalemleri pahalıdır.' },
        { brand: 'Lexus', model: 'ES', engine: '300h', tag: '2.5 L MTV & Parça', reason: 'Toyota hibrit güvenilirliğindedir; ancak 2.5 L yüksek MTV dilimi ve nadir gövde parçaları maliyetlidir.' },
        { brand: 'Porsche', model: 'Macan', engine: '2.0', tag: 'Bakım & Fren', reason: '2.0 turbo motoru dayanıklıdır; fakat Porsche yetkili servis, fren seti ve performans lastikleri yüksek bütçe ister.' },
        { brand: 'BMW', model: '5 Serisi', engine: '520i', tag: 'RFT & Elektronik', reason: 'Motor ve ZF8 uyumu sorunsuzdur; ancak büyük RFT lastikler, adaptif far ve bakım paketleri masraflıdır.' },
        { brand: 'Audi', model: 'A6', engine: '40 TDI', tag: 'Quattro & Far', reason: '2.0 TDI uzun yolda oldukça dayanıklıdır; ancak quattro aktarma bakımı, matris far ve sigorta gideri yüksektir.' },
        { brand: 'Toyota', model: 'RAV4', engine: '2.5 Hybrid', tag: '2.5 L Vergi Dilimi', reason: 'Mekanik arıza oranı çok düşüktür; fakat 2.5 L motor hacmine bağlı yıllık MTV ve büyük lastik gideri yüksektir.' },
        { brand: 'Mercedes-Benz', model: 'S Serisi', engine: 'S 350 d', tag: 'Amiral Gemisi Parça', reason: 'Uzun ömürlü 6 silindir dizel bloğuna rağmen Airmatic, vakumlu kapı ve gövde parçaları yüksek maliyetlidir.' }
      ]
    }
  ];

  const initialBodyPage = document.body.getAttribute('data-page') || 'home';

  const state = {
    pageKind: initialBodyPage, // static HTML page type: home | packages | guides | fuels | faq | contact
    viewMode: initialBodyPage, // active main panel view: home | packages | guides | fuels | faq | contact | node
    treeData: null,
    selectedNodeId: null,
    expandedIds: new Set(),
    sidebarFilter: '',
    activeSectionTab: 'all',
    activeSlideIndex: 0,
    openTreeDropdownLevel: null,
    pkgLetter: 'ALL',
    pkgLevel: 'all',
    pkgSearch: '',
    guideCategory: 'Tümü',
    faqCategory: 'Tümü',
    openFaqIndex: 0,
    contactSubmitted: false
  };

  const els = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebar: document.getElementById('sidebar'),
    categoryTree: document.getElementById('categoryTree'),
    sidebarFilterInput: document.getElementById('sidebarFilterInput'),
    collapseAllBtn: document.getElementById('collapseAllBtn'),
    pageTreeList: document.getElementById('pageTreeList'),
    footerStatsText: document.getElementById('footerStatsText'),
    siteFooter: document.getElementById('siteFooter'),
    mainPanel: document.getElementById('mainPanel'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    globalSearchClear: document.getElementById('globalSearchClear'),
    globalSearchDropdown: document.getElementById('globalSearchDropdown')
  };

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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
      .trim();
  }

  function getNode(id) {
    if (!state.treeData || !id) return null;
    return state.treeData.nodeById[id] || null;
  }

  function formatNumber(n) {
    try {
      return Number(n).toLocaleString('tr-TR');
    } catch (_) {
      return String(n);
    }
  }

  function riskLabel(risk) {
    if (risk === 'high') return { text: 'Yüksek Kronik Risk', cls: 'tag-high' };
    if (risk === 'low') return { text: 'Düşük Kronik Risk', cls: 'tag-low' };
    return { text: 'Orta Kronik Risk', cls: 'tag-medium' };
  }

  function severityLabel(sev) {
    if (sev === 'high') return { text: 'Kritik / Yüksek', cls: 'tag-high', cardCls: 'severity-high' };
    if (sev === 'low') return { text: 'Düşük Risk', cls: 'tag-low', cardCls: 'severity-low' };
    return { text: 'Orta Risk', cls: 'tag-medium', cardCls: 'severity-medium' };
  }

  function pkgTierTag(tier) {
    if (tier === 'entry') return 'tag';
    if (tier === 'mid') return 'tag-accent';
    if (tier === 'high') return 'tag-low';
    return 'tag-medium';
  }

  function resolveShowcaseNode(item) {
    if (!state.treeData) return null;
    const bQ = norm(item.brand);
    const mQ = norm(item.model);
    const eQ = norm(item.engine);
    const leaves = state.treeData.leafList;

    const exact = leaves.find(function (leaf) {
      const p = leaf.pathNames;
      return norm(p[2]) === bQ && norm(p[3]) === mQ && norm(p[4]).includes(eQ);
    });
    if (exact) return exact;

    return (
      leaves.find(function (leaf) {
        const p = leaf.pathNames;
        return norm(p[2]).includes(bQ) && norm(p[3]).includes(mQ) && norm(p.join(' ')).includes(eQ);
      }) || null
    );
  }

  /* ========================================================================
     1. Top Site Tree Bar (Site Ağacı)
     ======================================================================== */

  function renderPageTree() {
    if (!state.treeData) return;

    const isHome = state.viewMode === 'home';
    let html =
      '<li class="page-tree-node">' +
      '<div class="page-tree-chip-group' + (isHome ? ' current' : '') + '">' +
      '<a class="page-tree-btn" href="index.html" style="text-decoration:none;">' +
      '<span>Ana Sayfa</span>' +
      '</a>' +
      '</div>' +
      '</li>';

    if (isHome) {
      const root = state.treeData.root;
      const isDdOpen = state.openTreeDropdownLevel === 2;
      html +=
        '<li class="page-tree-sep" aria-hidden="true">›</li>' +
        '<li class="page-tree-node">' +
        '<div class="page-tree-chip-group">' +
        '<button type="button" class="page-tree-btn" data-tree-select="' + esc(root.id) + '">' +
        '<span>' + esc(root.name) + '</span>' +
        '</button>' +
        '<button type="button" class="page-tree-sibling-btn" data-tree-dd="2" aria-label="Kategori seç" aria-expanded="' + (isDdOpen ? 'true' : 'false') + '">▾</button>' +
        '</div>' +
        '<div class="page-tree-dropdown' + (isDdOpen ? ' open' : '') + '" role="menu">' +
        root.children
          .map(function (cat) {
            return (
              '<button type="button" class="page-tree-dd-item" data-tree-select="' + esc(cat.id) + '">' +
              '<span>' + esc(cat.name) + '</span>' +
              '<span class="page-tree-dd-count">' + formatNumber(cat.leafCount) + '</span>' +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '</li>';

      els.pageTreeList.innerHTML = html;
      return;
    }

    if (state.viewMode !== 'node' && PAGE_META[state.viewMode]) {
      const meta = PAGE_META[state.viewMode];
      const isDdOpen = state.openTreeDropdownLevel === 99;
      const siblingPages = ['packages', 'guides', 'fuels', 'faq', 'contact'];

      html +=
        '<li class="page-tree-sep" aria-hidden="true">›</li>' +
        '<li class="page-tree-node">' +
        '<div class="page-tree-chip-group current">' +
        '<a class="page-tree-btn" href="' + esc(meta.file) + '" style="text-decoration:none;">' +
        '<span>' + esc(meta.title) + '</span>' +
        '</a>' +
        '<button type="button" class="page-tree-sibling-btn" data-tree-dd="99" aria-label="Sayfa değiştir" aria-expanded="' + (isDdOpen ? 'true' : 'false') + '">▾</button>' +
        '</div>' +
        '<div class="page-tree-dropdown' + (isDdOpen ? ' open' : '') + '" role="menu">' +
        siblingPages
          .map(function (pk) {
            const pm = PAGE_META[pk];
            return (
              '<a class="page-tree-dd-item' + (pk === state.viewMode ? ' active' : '') + '" href="' + esc(pm.file) + '" style="text-decoration:none;">' +
              '<span>' + esc(pm.title) + '</span>' +
              '</a>'
            );
          })
          .join('') +
        '</div>' +
        '</li>';

      els.pageTreeList.innerHTML = html;
      return;
    }

    const selected = getNode(state.selectedNodeId);
    if (!selected) {
      els.pageTreeList.innerHTML = html;
      return;
    }

    const pathNodes = selected.pathIds.map(getNode).filter(Boolean);
    pathNodes.forEach(function (node, idx) {
      const isLast = idx === pathNodes.length - 1;
      const parent = node.parentId ? getNode(node.parentId) : null;
      const siblings = parent ? parent.children : [];
      const hasSiblings = siblings.length > 1;
      const isDdOpen = state.openTreeDropdownLevel === node.level;

      html += '<li class="page-tree-sep" aria-hidden="true">›</li>';
      html +=
        '<li class="page-tree-node">' +
        '<div class="page-tree-chip-group' + (isLast ? ' current' : '') + '">' +
        '<button type="button" class="page-tree-btn" data-tree-select="' + esc(node.id) + '" title="' + esc(node.levelLabel + ': ' + node.name) + '">' +
        '<span>' + esc(node.name) + '</span>' +
        '</button>';

      if (hasSiblings) {
        html +=
          '<button type="button" class="page-tree-sibling-btn" data-tree-dd="' + node.level + '" aria-label="' + esc(node.levelLabel) + ' değiştir" aria-expanded="' + (isDdOpen ? 'true' : 'false') + '">▾</button>';
      }

      html += '</div>';

      if (hasSiblings) {
        html += '<div class="page-tree-dropdown' + (isDdOpen ? ' open' : '') + '" role="menu">';
        siblings.forEach(function (sib) {
          const isAct = sib.id === node.id;
          html +=
            '<button type="button" class="page-tree-dd-item' + (isAct ? ' active' : '') + '" data-tree-select="' + esc(sib.id) + '">' +
            '<span>' + esc(sib.name) + '</span>' +
            '<span class="page-tree-dd-count">' + formatNumber(sib.leafCount) + '</span>' +
            '</button>';
        });
        html += '</div>';
      }

      html += '</li>';
    });

    els.pageTreeList.innerHTML = html;
  }

  /* ========================================================================
     2. Left Sidebar — 7-Level XML Category Hierarchy WITH Category Icons
     ======================================================================== */

  function nodeMatchesFilter(node, q) {
    if (!q) return true;
    if (node.name.toLocaleLowerCase('tr').includes(q)) return true;
    for (let i = 0; i < node.children.length; i++) {
      if (nodeMatchesFilter(node.children[i], q)) return true;
    }
    return false;
  }

  function renderSidebarNode(node, filterQ) {
    const isExpanded = Boolean(filterQ) || state.expandedIds.has(node.id);
    const isSelected = state.viewMode === 'node' && state.selectedNodeId === node.id;
    const isLeaf = node.isLeaf || node.children.length === 0;

    let visibleChildren = node.children;
    if (filterQ && !node.name.toLocaleLowerCase('tr').includes(filterQ)) {
      visibleChildren = node.children.filter(function (ch) {
        return nodeMatchesFilter(ch, filterQ);
      });
    }

    const catIconHtml =
      node.level === 2
        ? '<span class="tree-cat-icon">' + getCategoryIcon(node.name) + '</span>'
        : '';

    let html = '<div class="tree-branch" role="treeitem" aria-expanded="' + (!isLeaf ? String(isExpanded) : 'false') + '">';
    html +=
      '<button type="button" class="tree-row lvl-' + node.level + (isExpanded && !isLeaf ? ' expanded' : '') + (isSelected ? ' selected' : '') + '" data-sidebar-node="' + esc(node.id) + '" title="' + esc(node.levelLabel + ': ' + node.name) + '">' +
      '<span class="tree-row-left">' +
      (isLeaf
        ? '<span class="tree-leaf-dot" aria-hidden="true"></span>'
        : '<svg class="tree-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>') +
      catIconHtml +
      '<span class="tree-label">' + esc(node.name) + '</span>' +
      '</span>' +
      (!isLeaf ? '<span class="tree-count">' + formatNumber(node.leafCount) + '</span>' : '') +
      '</button>';

    if (!isLeaf && isExpanded && visibleChildren.length > 0) {
      html += '<div class="tree-children" role="group">';
      for (let i = 0; i < visibleChildren.length; i++) {
        html += renderSidebarNode(visibleChildren[i], filterQ);
      }
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function renderSidebar() {
    if (!state.treeData) return;
    const root = state.treeData.root;
    const q = state.sidebarFilter.trim().toLocaleLowerCase('tr');

    let categories = root.children;
    if (q) {
      categories = categories.filter(function (cat) {
        return nodeMatchesFilter(cat, q);
      });
    }

    if (categories.length === 0) {
      els.categoryTree.innerHTML =
        '<div class="search-empty">Filtreye uygun vasıta kategorisi veya alt birim bulunamadı.</div>';
      return;
    }

    let html = '';
    for (let i = 0; i < categories.length; i++) {
      html += renderSidebarNode(categories[i], q);
    }
    els.categoryTree.innerHTML = html;
  }

  /* ========================================================================
     3. Main Views: Home + 5 Dedicated Editorial Pages
     ======================================================================== */

  function renderHomeShowcase() {
    let html =
      '<section class="home-intro">' +
      '<h1 class="home-intro-title">Vasıta Güvenilirlik ve Kronik Sorun Özeti</h1>' +
      '<p class="home-intro-desc">Yukarıdaki arama çubuğundan veya soldaki 7 katmanlı vasıta kategorilerinden dilediğiniz aracı açabilir, ya da aşağıdaki 4 ayrı değerlendirme kutucuğundan araçların teknik dosyasına doğrudan ulaşabilirsiniz.</p>' +
      '</section>' +
      '<div class="showcase-boxes-grid">';

    HOME_SHOWCASE_GROUPS.forEach(function (group) {
      html +=
        '<section class="showcase-box ' + group.toneClass + '" id="group-' + esc(group.id) + '">' +
        '<div class="showcase-box-header">' +
        '<div>' +
        '<h2 class="showcase-box-title">' + esc(group.title) + '</h2>' +
        '<p class="showcase-box-desc">' + esc(group.description) + '</p>' +
        '</div>' +
        '<span class="tag ' + group.badgeClass + '">8 Araç</span>' +
        '</div>' +
        '<div class="showcase-box-list">';

      group.items.forEach(function (item, idx) {
        const leaf = resolveShowcaseNode(item);
        const nodeId = leaf ? leaf.id : '';
        const rankStr = idx < 9 ? '0' + (idx + 1) : String(idx + 1);

        html +=
          '<button type="button" class="showcase-row" data-open-node="' + esc(nodeId) + '">' +
          '<div class="showcase-row-top">' +
          '<span class="showcase-row-left">' +
          '<span class="showcase-rank">' + rankStr + '</span>' +
          '<span class="showcase-row-title">' + esc(item.brand + ' ' + item.model) + '</span>' +
          '<span class="showcase-row-engine">' + esc(item.engine) + '</span>' +
          '</span>' +
          '<span class="tag">' + esc(item.tag) + '</span>' +
          '</div>' +
          '<p class="showcase-row-reason">' + esc(item.reason) + '</p>' +
          '</button>';
      });

      html += '</div></section>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  /* Page 2: Markalara Göre A–Z Donanım Paketleri */
  function renderPackagesPage() {
    const allBrands = PagesContent.BRAND_TRIM_GROUPS.slice().sort(function (a, b) {
      return a.brand.localeCompare(b.brand, 'tr');
    });

    const lettersSet = new Set();
    allBrands.forEach(function (b) {
      lettersSet.add(b.brand.charAt(0).toLocaleUpperCase('tr'));
    });
    const letters = Array.from(lettersSet).sort(function (a, b) {
      return a.localeCompare(b, 'tr');
    });

    const q = state.pkgSearch.trim().toLocaleLowerCase('tr');

    const filteredBrands = [];
    allBrands.forEach(function (brandObj) {
      const firstLetter = brandObj.brand.charAt(0).toLocaleUpperCase('tr');
      if (state.pkgLetter !== 'ALL' && firstLetter !== state.pkgLetter) return;

      const brandNameMatches = q && (brandObj.brand + ' ' + brandObj.origin).toLocaleLowerCase('tr').includes(q);
      const matchingPackages = brandObj.packages.filter(function (pkg) {
        if (state.pkgLevel !== 'all' && pkg.tier !== state.pkgLevel) return false;
        if (q && !brandNameMatches) {
          const hay = (pkg.name + ' ' + pkg.highlights + ' ' + pkg.note + ' ' + brandObj.hierarchy).toLocaleLowerCase('tr');
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (matchingPackages.length > 0) {
        filteredBrands.push({
          brand: brandObj.brand,
          origin: brandObj.origin,
          hierarchy: brandObj.hierarchy,
          packages: matchingPackages
        });
      }
    });

    const grouped = {};
    filteredBrands.forEach(function (b) {
      const ch = b.brand.charAt(0).toLocaleUpperCase('tr');
      if (!grouped[ch]) grouped[ch] = [];
      grouped[ch].push(b);
    });

    const levels = [
      { id: 'all', label: 'Tüm Seviyeler (' + allBrands.length + ' Marka)' },
      { id: 'entry', label: 'Boş / Giriş' },
      { id: 'mid', label: 'Orta Paket' },
      { id: 'high', label: 'Dolu / Üst' },
      { id: 'sport', label: 'Sportif / Özel (AMG, M, R-Line vb.)' }
    ];

    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title" style="text-align:center;">Markalara Göre Donanım Paketleri (A–Z)</h1>' +
      '<p class="page-lead" style="text-align:center;margin:0 auto;">Her markanın boş (giriş), orta, dolu (üst) ve özel sportif paketlerini (AMG Line, M Sport, R-Line, S line, LTZ, Lounge, Highline, Icon vb.) A’dan Z’ye marka başlıkları altında düzenli ve kıyaslanabilir şekilde inceleyin.</p>' +
      '<div class="page-controls-bar centered">' +
      '<div class="az-bar" aria-label="Marka A-Z Harf Filtresi">' +
      '<button type="button" class="az-btn' + (state.pkgLetter === 'ALL' ? ' active' : '') + '" data-pkg-letter="ALL">Tümü</button>' +
      letters
        .map(function (ch) {
          return (
            '<button type="button" class="az-btn' + (state.pkgLetter === ch ? ' active' : '') + '" data-pkg-letter="' + esc(ch) + '">' + esc(ch) + '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="filter-row">' +
      levels
        .map(function (lv) {
          return (
            '<button type="button" class="filter-pill' + (state.pkgLevel === lv.id ? ' active' : '') + '" data-pkg-level="' + esc(lv.id) + '">' + esc(lv.label) + '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<input type="text" id="pkgSearchInput" class="inline-filter-input" value="' + esc(state.pkgSearch) + '" placeholder="Marka veya paket adı ara (ör. Mercedes, AMG, BMW, LTZ, Volkswagen, Fiat)...">' +
      '</div>' +
      '</section>';

    const keys = Object.keys(grouped).sort(function (a, b) {
      return a.localeCompare(b, 'tr');
    });

    if (keys.length === 0) {
      html += '<section class="page-header-card"><p class="page-lead">Seçilen filtrelere uygun marka veya donanım paketi bulunamadı.</p></section>';
    } else {
      keys.forEach(function (ch) {
        html +=
          '<section class="pkg-letter-section">' +
          '<h2 class="pkg-letter-heading">' + esc(ch) + '</h2>' +
          '<div class="brand-pkg-stack">';

        grouped[ch].forEach(function (brandObj) {
          html +=
            '<article class="brand-pkg-card">' +
            '<div class="brand-pkg-header">' +
            '<div class="brand-pkg-title-group">' +
            '<span class="brand-logo-badge" title="' + esc(brandObj.brand) + ' logosu">' + getBrandLogoSvg(brandObj.brand) + '</span>' +
            '<h3 class="brand-pkg-name">' + esc(brandObj.brand) + '</h3>' +
            '<span class="brand-pkg-sep" aria-hidden="true">-</span>' +
            '<span class="brand-pkg-origin">' + esc(brandObj.origin) + '</span>' +
            '</div>' +
            '<div class="pkg-hierarchy">' + esc(brandObj.hierarchy) + '</div>' +
            '</div>' +
            '<div class="brand-pkg-tiers">';

          brandObj.packages.forEach(function (pkg) {
            html +=
              '<div class="pkg-tier-box tier-' + esc(pkg.tier) + '">' +
              '<div class="pkg-card-top">' +
              '<h4 class="pkg-name">' + esc(pkg.name) + '</h4>' +
              '<span class="tag ' + pkgTierTag(pkg.tier) + '">' + esc(pkg.tierLabel) + '</span>' +
              '</div>' +
              '<p class="pkg-text"><strong>Standart Donanım:</strong> ' + esc(pkg.highlights) + '</p>' +
              '<p class="pkg-note"><strong>Not:</strong> ' + esc(pkg.note) + '</p>' +
              '</div>';
          });

          html += '</div></article>';
        });

        html += '</div></section>';
      });
    }

    els.mainPanel.innerHTML = html;

    const pkgInput = document.getElementById('pkgSearchInput');
    if (pkgInput) {
      pkgInput.addEventListener('input', function () {
        state.pkgSearch = pkgInput.value;
        renderPackagesPage();
        const fresh = document.getElementById('pkgSearchInput');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }
  }

  /* Page 3: Bilinmesi Gerekenler */
  function renderGuidesPage() {
    const articles = PagesContent.KNOWLEDGE_ARTICLES;
    const cats = ['Tümü'];
    articles.forEach(function (a) {
      if (cats.indexOf(a.category) === -1) cats.push(a.category);
    });

    const filtered = articles.filter(function (a) {
      return state.guideCategory === 'Tümü' || a.category === state.guideCategory;
    });

    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title">Bilinmesi Gerekenler — Doğru Kullanım ve Tasarruf Rehberi</h1>' +
      '<p class="page-lead">Yakıt tasarrufu, turbo ve otomatik şanzıman ömrünü uzatma, DPF/AdBlue bakımı, doğru motor yağı seçimi, elektrikli araç batarya sağlığı ve ikinci el ekspertizinde dikkat edilecek temel kurallar.</p>' +
      '<div class="page-controls-bar">' +
      '<div class="filter-row">' +
      cats
        .map(function (c) {
          return (
            '<button type="button" class="filter-pill' + (state.guideCategory === c ? ' active' : '') + '" data-guide-cat="' + esc(c) + '">' + esc(c) + '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>' +
      '<div class="article-grid">';

    filtered.forEach(function (art) {
      html +=
        '<article class="article-card">' +
        '<div class="article-header">' +
        '<div class="article-meta">' +
        '<span class="tag tag-accent">' + esc(art.category) + '</span>' +
        '<span class="mono" style="font-size:11.5px;color:var(--ink-muted);">' + esc(art.readTime) + '</span>' +
        '</div>' +
        '<h2 class="article-title">' + esc(art.title) + '</h2>' +
        '</div>' +
        '<div class="article-body">' +
        '<p class="article-summary">' + esc(art.summary) + '</p>' +
        '<ul class="article-points">' +
        art.points
          .map(function (pt) {
            return '<li>' + esc(pt) + '</li>';
          })
          .join('') +
        '</ul>' +
        '<div class="article-tip"><strong>Pratik Tavsiye:</strong> ' + esc(art.tip) + '</div>' +
        '</div>' +
        '</article>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  /* Page 4: Vasıta Yakıt Türleri */
  function renderFuelsPage() {
    const fuels = PagesContent.FUEL_TYPES;

    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title">Vasıta Yakıt ve Enerji Türleri Rehberi</h1>' +
      '<p class="page-lead">Geleneksel fosil yakıtlardan (Benzin, Dizel, LPG, CNG) hibrit sistemlere (MHEV, HEV, PHEV, REEV), tam elektrikli (BEV), hidrojen (FCEV), biyoyakıt ve sentetik e-yakıtlara kadar tüm vasıta enerji türlerinin karşılaştırmalı teknik incelemesi.</p>' +
      '</section>' +
      '<section class="fuel-table-card">' +
      '<div class="section-header">' +
      '<div class="section-title-group">' +
      '<h2 class="section-title">Tüm Yakıt Türleri Hızlı Karşılaştırma Tablosu</h2>' +
      '<p class="section-subtitle">Verimlilik, bakım maliyeti ve egzoz emisyonu açısından genel görünüm</p>' +
      '</div>' +
      '</div>' +
      '<div class="fuel-table-scroll">' +
      '<table class="fuel-matrix">' +
      '<thead><tr><th>Yakıt / Enerji Türü</th><th>Sınıf Kodu</th><th>Verimlilik / Tüketim</th><th>Bakım Profili</th><th>Emisyon</th></tr></thead>' +
      '<tbody>' +
      fuels
        .map(function (f) {
          return (
            '<tr>' +
            '<td><strong>' + esc(f.name) + '</strong></td>' +
            '<td class="mono">' + esc(f.code) + '</td>' +
            '<td>' + esc(f.efficiency) + '</td>' +
            '<td>' + esc(f.maintenance) + '</td>' +
            '<td>' + esc(f.emission) + '</td>' +
            '</tr>'
          );
        })
        .join('') +
      '</tbody></table>' +
      '</div>' +
      '</section>' +
      '<div class="fuel-grid">';

    fuels.forEach(function (f) {
      html +=
        '<article class="fuel-card">' +
        '<div class="fuel-card-top">' +
        '<h2 class="fuel-name">' + esc(f.name) + '</h2>' +
        '<span class="tag ' + f.badgeClass + '">' + esc(f.code) + '</span>' +
        '</div>' +
        '<p class="pkg-text">' + esc(f.summary) + '</p>' +
        '<div class="fuel-row-box"><strong>Avantajları:</strong> ' + esc(f.pros) + '</div>' +
        '<div class="fuel-row-box"><strong>Dezavantajlar &amp; Riskler:</strong> ' + esc(f.cons) + '</div>' +
        '<div class="fuel-row-box"><strong>Kimler İçin İdeal:</strong> ' + esc(f.idealFor) + '</div>' +
        '</article>';
    });
    html += '</div>';

    els.mainPanel.innerHTML = html;
  }

  /* Page 5: Sıkça Sorulan Sorular (S.S.S.) */
  function renderFaqPage() {
    const items = PagesContent.FAQ_ITEMS;
    const cats = ['Tümü'];
    items.forEach(function (it) {
      if (cats.indexOf(it.category) === -1) cats.push(it.category);
    });

    const filtered = items
      .map(function (it, idx) {
        return { item: it, index: idx };
      })
      .filter(function (entry) {
        return state.faqCategory === 'Tümü' || entry.item.category === state.faqCategory;
      });

    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title">Sıkça Sorulan Sorular (S.S.S.)</h1>' +
      '<p class="page-lead">OtoKatalog’un 7 katmanlı vasıta yapısı, kronik sorun değerlendirmeleri, donanım paketleri, şanzıman/batarya farkları ve teknik veriler hakkında en sık merak edilen sorular.</p>' +
      '<div class="page-controls-bar">' +
      '<div class="filter-row">' +
      cats
        .map(function (c) {
          return (
            '<button type="button" class="filter-pill' + (state.faqCategory === c ? ' active' : '') + '" data-faq-cat="' + esc(c) + '">' + esc(c) + '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>' +
      '<div class="faq-list">';

    filtered.forEach(function (entry) {
      const isOpen = state.openFaqIndex === entry.index;
      html +=
        '<article class="faq-item' + (isOpen ? ' open' : '') + '">' +
        '<button type="button" class="faq-q-btn" data-faq-toggle="' + entry.index + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
        '<span class="faq-q-left">' +
        '<span class="tag">' + esc(entry.item.category) + '</span>' +
        '<span class="faq-q-text">' + esc(entry.item.q) + '</span>' +
        '</span>' +
        '<span class="faq-icon" aria-hidden="true">' + (isOpen ? '−' : '+') + '</span>' +
        '</button>' +
        '<div class="faq-a">' + esc(entry.item.a) + '</div>' +
        '</article>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  /* Page 6: İletişim */
  function renderContactPage() {
    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title">İletişim ve Katalog Veri Bildirimi</h1>' +
      '<p class="page-lead">Teknik veri düzeltme talepleriniz, yeni kronik sorun veya donanım paketi önerileriniz ve genel sorularınız için aşağıdaki iletişim formunu kullanabilirsiniz.</p>' +
      '</section>' +
      '<div class="contact-grid">' +
      '<section class="contact-card">' +
      '<h2 class="contact-card-title">Mesaj Gönderin</h2>' +
      (state.contactSubmitted
        ? '<div class="form-success-banner">Mesajınız ve veri bildiriminiz başarıyla kaydedildi. Editör ekibimiz en kısa sürede inceleyecektir.</div>'
        : '') +
      '<form id="contactForm" class="contact-form" style="margin-top:' + (state.contactSubmitted ? '12px' : '0') + ';">' +
      '<div class="form-grid-2">' +
      '<div class="form-field">' +
      '<label class="form-label" for="cName">Ad Soyad</label>' +
      '<input id="cName" class="form-input" type="text" placeholder="Adınız ve soyadınız" required>' +
      '</div>' +
      '<div class="form-field">' +
      '<label class="form-label" for="cEmail">E-posta Adresi</label>' +
      '<input id="cEmail" class="form-input" type="email" placeholder="ornek@alanadi.com" required>' +
      '</div>' +
      '</div>' +
      '<div class="form-grid-2">' +
      '<div class="form-field">' +
      '<label class="form-label" for="cTopic">Bildirim Konusu</label>' +
      '<select id="cTopic" class="form-select">' +
      '<option value="veri-duzeltme">Teknik Veri / Fabrika Verisi Düzeltme</option>' +
      '<option value="kronik-oneri">Yeni Kronik Sorun / Kullanıcı Deneyimi Önerisi</option>' +
      '<option value="paket-oneri">Donanım Paketi Ekleme / Güncelleme</option>' +
      '<option value="genel">Genel İletişim ve İş Birliği</option>' +
      '</select>' +
      '</div>' +
      '<div class="form-field">' +
      '<label class="form-label" for="cVehicle">İlgili Araç / Versiyon (Opsiyonel)</label>' +
      '<input id="cVehicle" class="form-input" type="text" placeholder="Örn. VW Golf 1.6 TDI Comfortline DSG">' +
      '</div>' +
      '</div>' +
      '<div class="form-field">' +
      '<label class="form-label" for="cMessage">Mesajınız</label>' +
      '<textarea id="cMessage" class="form-textarea" placeholder="Bildirmek istediğiniz teknik detayı, kaynak bilgisini veya sorunuzu yazın..." required></textarea>' +
      '</div>' +
      '<button type="submit" class="btn-submit">Bildirimi Gönder</button>' +
      '</form>' +
      '</section>' +
      '<aside class="contact-card">' +
      '<h2 class="contact-card-title">İletişim Kanalları</h2>' +
      '<div class="contact-info-list">' +
      '<div class="contact-info-item">' +
      '<div class="contact-info-label">Teknik Veri &amp; Katalog Editörlüğü</div>' +
      '<div class="contact-info-val mono">veri@otokatalog.local</div>' +
      '<p class="contact-info-sub">Fabrika verileri, motor kodları, kronik arıza güncellemeleri ve XML sınıflandırma talepleri.</p>' +
      '</div>' +
      '<div class="contact-info-item">' +
      '<div class="contact-info-label">Genel İletişim &amp; Destek</div>' +
      '<div class="contact-info-val mono">iletisim@otokatalog.local</div>' +
      '<p class="contact-info-sub">Hafta içi 09:00 – 18:00 saatleri arasında geri dönüş yapılmaktadır.</p>' +
      '</div>' +
      '<div class="contact-info-item">' +
      '<div class="contact-info-label">Katalog Kapsamı</div>' +
      '<div class="contact-info-val">10 Vasıta Kategorisi · 7 Katman</div>' +
      '<p class="contact-info-sub">Otomobil, SUV/Pickup, Elektrikli, Minivan/Panelvan, Motosiklet, Ticari, Karavan, Klasik, ATV ve UTV arşivi.</p>' +
      '</div>' +
      '</div>' +
      '</aside>' +
      '</div>';

    els.mainPanel.innerHTML = html;

    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        state.contactSubmitted = true;
        renderContactPage();
      });
    }
  }

  /* ========================================================================
     4. Catalog Views: Branch Directory (L1-L6) & Vehicle Dossier (L7)
     ======================================================================== */

  function renderBranchBriefingHtml(node) {
    if (!node || node.level < 3 || typeof DossierResolver.resolveBranchBriefing !== 'function') {
      return '';
    }
    const brief = DossierResolver.resolveBranchBriefing(node);
    if (!brief) return '';

    const brandName = node.pathNames && node.pathNames[2] ? node.pathNames[2] : '';
    const logoHtml = BRAND_LOGOS[brandName]
      ? '<span class="brand-logo-badge" title="' + esc(brandName) + '">' + BRAND_LOGOS[brandName] + '</span>'
      : '';

    let html =
      '<section class="branch-briefing" aria-label="' + esc(brief.badge) + '">' +
      '<div class="branch-briefing-head">' +
      '<div class="branch-briefing-title-wrap">' +
      logoHtml +
      '<h2 class="branch-briefing-title">' + esc(brief.title) + '</h2>' +
      '</div>' +
      '<span class="tag tag-accent">' + esc(brief.badge) + '</span>' +
      '</div>' +
      '<div class="branch-briefing-body">' +
      '<p class="branch-briefing-summary">' + esc(brief.summary) + '</p>';

    if (brief.metrics && brief.metrics.length) {
      html +=
        '<div class="branch-metrics-grid">' +
        brief.metrics
          .map(function (m) {
            return (
              '<div class="branch-metric-cell">' +
              '<span class="branch-metric-label">' + esc(m[0]) + '</span>' +
              '<span class="branch-metric-val">' + esc(m[1]) + '</span>' +
              '</div>'
            );
          })
          .join('') +
        '</div>';
    }

    if (brief.chronicPreview && brief.chronicPreview.length) {
      html +=
        '<div class="branch-chronic-strip">' +
        '<h3 class="branch-sub-heading">Bu Seviyede Öne Çıkan Kronik Kontrol Noktaları</h3>' +
        '<div class="branch-chronic-grid">' +
        brief.chronicPreview
          .map(function (ci) {
            const sev = severityLabel(ci.severity);
            return (
              '<article class="chronic-card ' + sev.cardCls + '">' +
              '<div class="chronic-card-top">' +
              '<h4 class="chronic-title">' + esc(ci.title) + '</h4>' +
              '<span class="tag ' + sev.cls + '">' + sev.text + '</span>' +
              '</div>' +
              '<div class="chronic-km">Dönem: ' + esc(ci.kmRange || 'Genel') + '</div>' +
              '<p class="chronic-detail">' + esc(ci.symptoms) + '</p>' +
              '<div class="chronic-solution"><strong>Önlem:</strong> ' + esc(ci.solution) + '</div>' +
              '</article>'
            );
          })
          .join('') +
        '</div>' +
        '</div>';
    }

    if (brief.userNote) {
      html += '<div class="branch-user-note">' + esc(brief.userNote) + '</div>';
    }

    html += '</div></section>';
    return html;
  }

  function renderBranchDirectory(node) {
    const nextLevel = node.level + 1;
    const nextLevelMeta = XmlLoader.LEVEL_META[nextLevel];
    const nextLabel = nextLevelMeta ? nextLevelMeta.label : 'Alt Kayıtlar';

    let html =
      '<section class="directory-header">' +
      '<div class="directory-kicker">' +
      '<span class="tag tag-accent">' + esc(node.levelLabel) + '</span>' +
      '</div>' +
      '<h1 class="directory-title">' + esc(node.name) + '</h1>' +
      '<p class="directory-desc">Bu bölümde yer alan <strong>' + esc(nextLabel) + '</strong> seçeneklerinden birini seçerek ' + (node.level >= 3 ? 'daha fazla detaya inebilir veya araç teknik dosyasına ulaşabilirsiniz.' : 'araç teknik dosyasına ulaşabilirsiniz.') + '</p>' +
      '<div class="directory-stats">' +
      '<span>Doğrudan Alt Birim: <strong>' + formatNumber(node.children.length) + '</strong> ' + esc(nextLabel) + '</span>' +
      '<span>Toplam Versiyon: <strong>' + formatNumber(node.leafCount) + '</strong></span>' +
      '</div>' +
      '</section>';

    /* Progressive Info Briefing for Levels 3, 4, 5, 6 (NOT shown on Level 1 or Level 2) */
    const briefingHtml = renderBranchBriefingHtml(node);
    if (briefingHtml) {
      html += briefingHtml;
      html += '<h2 class="directory-sub-heading">Detaya İnmek İçin Alt Seçenekler (' + esc(nextLabel) + ')</h2>';
    }

    html += '<div class="directory-grid">';

    node.children.forEach(function (child) {
      const previewItems = child.children.slice(0, 4);
      const moreCount = child.children.length - previewItems.length;

      html +=
        '<button type="button" class="directory-card" data-open-node="' + esc(child.id) + '">' +
        '<div class="directory-card-top">' +
        '<span class="directory-card-title">' + esc(child.name) + '</span>' +
        '<span class="tree-count">' + (child.isLeaf ? 'Detay' : formatNumber(child.leafCount)) + '</span>' +
        '</div>' +
        '<div class="directory-card-sub">' +
        esc(child.levelLabel) +
        (child.isLeaf ? ' · Teknik dosyayı aç' : ' · ' + child.children.length + ' alt seçenek') +
        '</div>';

      if (previewItems.length > 0) {
        html += '<div class="directory-card-preview">';
        previewItems.forEach(function (p) {
          html += '<span class="mini-pill">' + esc(p.name) + '</span>';
        });
        if (moreCount > 0) {
          html += '<span class="mini-pill">+' + moreCount + ' daha</span>';
        }
        html += '</div>';
      }

      html += '</button>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  function renderSpecTable(title, rows) {
    if (!rows || !rows.length) return '';
    return (
      '<div class="spec-group">' +
      '<h3 class="spec-group-title">' + esc(title) + '</h3>' +
      '<table class="spec-table"><tbody>' +
      rows
        .map(function (r) {
          return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
        })
        .join('') +
      '</tbody></table>' +
      '</div>'
    );
  }

  function renderCleanSlider(dossier) {
    const slides = dossier.slides || [];
    const total = slides.length;
    if (total === 0) return '';

    if (state.activeSlideIndex >= total) state.activeSlideIndex = 0;
    if (state.activeSlideIndex < 0) state.activeSlideIndex = total - 1;
    const current = slides[state.activeSlideIndex];

    return (
      '<section class="slider-card" aria-label="Araç Görünüm ve Teknik Şema Slider">' +
      '<div class="slider-toolbar">' +
      '<h2 class="slider-title">Araç Görünüm ve Teknik Şema Galerisi</h2>' +
      '<span class="slider-counter">' + (state.activeSlideIndex + 1) + ' / ' + total + '</span>' +
      '</div>' +
      '<div class="slider-stage">' +
      '<button type="button" class="slider-nav-btn slider-nav-prev" data-slide-prev aria-label="Önceki görünüm">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
      '</button>' +
      current.svg +
      '<h3 class="slider-slide-title">' + esc(current.title) + '</h3>' +
      '<p class="slider-slide-caption">' + esc(current.caption) + '</p>' +
      '<button type="button" class="slider-nav-btn slider-nav-next" data-slide-next aria-label="Sonraki görünüm">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="slider-thumbs">' +
      slides
        .map(function (sl, idx) {
          return (
            '<button type="button" class="thumb-btn' + (idx === state.activeSlideIndex ? ' active' : '') + '" data-slide-index="' + idx + '">' +
            '<span class="mono">0' + (idx + 1) + '</span>' +
            '<span>' + esc(sl.title) + '</span>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</section>'
    );
  }

  function renderLeafDossier(leafNode) {
    const dossier = DossierResolver.resolveDossier(leafNode);
    const risk = riskLabel(dossier.chronicRisk);
    const tab = state.activeSectionTab;
    const chronicCount = dossier.chronicIssues.length;
    const userIssuesCount = dossier.userIssues.length;

    let html =
      '<section class="dossier-header-card">' +
      '<div class="dossier-top-row">' +
      '<div class="dossier-title-wrap">' +
      '<div class="dossier-kicker">' +
      '<span class="tag tag-accent">' + esc(dossier.categoryName) + '</span>' +
      '<span class="tag">' + esc(dossier.segment) + '</span>' +
      '<span class="tag">' + esc(dossier.fuel) + '</span>' +
      '<span class="tag ' + risk.cls + '">' + risk.text + '</span>' +
      '</div>' +
      '<h1 class="dossier-title">' + esc(dossier.title) + '</h1>' +
      '<p class="dossier-version-line">Versiyon: ' + esc(dossier.versionLabel) + '</p>' +
      '<p class="dossier-summary">' + esc(dossier.summary) + '</p>' +
      '</div>' +
      '<div class="tag mono">' + esc(dossier.years) + '</div>' +
      '</div>' +
      '<div class="kpi-strip">' +
      '<div class="kpi-cell"><span class="kpi-label">Maks. Güç</span><span class="kpi-value">' + esc(dossier.powerSummary) + '</span><span class="kpi-sub">Versiyon verisi</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Maks. Tork</span><span class="kpi-value">' + esc(dossier.torqueSummary) + '</span><span class="kpi-sub">Çekiş kuvveti</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">0 - 100 km/s</span><span class="kpi-value">' + esc(dossier.zeroToHundred) + '</span><span class="kpi-sub">Hızlanma</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Tüketim / Menzil</span><span class="kpi-value">' + esc(dossier.consumptionSummary) + '</span><span class="kpi-sub">Karma / WLTP</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Şanzıman</span><span class="kpi-value" style="font-size:12px;">' + esc(dossier.gearboxSummary) + '</span><span class="kpi-sub">Aktarma</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Kronik Kayıt</span><span class="kpi-value">' + chronicCount + ' Madde</span><span class="kpi-sub">' + userIssuesCount + ' kullanıcı notu</span></div>' +
      '</div>' +
      '</section>';

    html += renderCleanSlider(dossier);

    html +=
      '<div class="section-tabs" role="tablist" aria-label="Teknik Dosya Bölümleri">' +
      '<button type="button" class="section-tab' + (tab === 'all' ? ' active' : '') + '" data-section-tab="all">Tüm Bölümler</button>' +
      '<button type="button" class="section-tab' + (tab === 'chronic' ? ' active' : '') + '" data-section-tab="chronic">Kronik Sorunlar <span class="section-tab-count">' + chronicCount + '</span></button>' +
      '<button type="button" class="section-tab' + (tab === 'specs' ? ' active' : '') + '" data-section-tab="specs">Teknik Özellikler</button>' +
      '<button type="button" class="section-tab' + (tab === 'factory' ? ' active' : '') + '" data-section-tab="factory">Fabrika Verileri</button>' +
      '<button type="button" class="section-tab' + (tab === 'user' ? ' active' : '') + '" data-section-tab="user">Kullanıcıların Sık Karşılaştığı Sorunlar <span class="section-tab-count">' + userIssuesCount + '</span></button>' +
      '</div>';

    html += '<div class="dossier-sections' + (tab !== 'all' ? ' single-focus' : '') + '">';

    const hideChronic = tab !== 'all' && tab !== 'chronic' ? ' hidden' : '';
    html +=
      '<section class="dossier-section card-top-chronic' + hideChronic + '" id="sec-chronic">' +
      '<div class="section-header">' +
      '<div class="section-title-group">' +
      '<h2 class="section-title">Kronik Sorunlar ve Mekanik Riskler</h2>' +
      '<p class="section-subtitle">Bu motor, aktarma ve versiyon grubunda servis kayıtlarına göre öne çıkan teknik kontrol noktaları</p>' +
      '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="chronic-list">' +
      dossier.chronicIssues
        .map(function (item) {
          const sev = severityLabel(item.severity);
          return (
            '<article class="chronic-card ' + sev.cardCls + '">' +
            '<div class="chronic-card-top">' +
            '<h3 class="chronic-title">' + esc(item.title) + '</h3>' +
            '<span class="tag ' + sev.cls + '">' + sev.text + '</span>' +
            '</div>' +
            '<div class="chronic-km">Tipik Dönem: ' + esc(item.kmRange || 'Genel') + '</div>' +
            '<p class="chronic-detail"><strong>Belirtiler:</strong> ' + esc(item.symptoms) + '</p>' +
            '<div class="chronic-solution"><strong>Çözüm &amp; Önlem:</strong> ' + esc(item.solution) + '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>';

    const hideSpecs = tab !== 'all' && tab !== 'specs' ? ' hidden' : '';
    html +=
      '<section class="dossier-section card-top-specs' + hideSpecs + '" id="sec-specs">' +
      '<div class="section-header">' +
      '<div class="section-title-group">' +
      '<h2 class="section-title">Teknik Özellikler</h2>' +
      '<p class="section-subtitle">Motor mimarisi, aktarma organları, gövde ölçüleri ve şasi bileşenleri</p>' +
      '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="spec-grid">' +
      renderSpecTable('Motor ve Aktarma', dossier.technicalSpecs.motorAktarma) +
      renderSpecTable('Boyutlar ve Kapasite', dossier.technicalSpecs.boyutKapasite) +
      renderSpecTable('Şasi, Süspansiyon ve Fren', dossier.technicalSpecs.sasiFren) +
      '</div>' +
      '</div>' +
      '</section>';

    const hideFactory = tab !== 'all' && tab !== 'factory' ? ' hidden' : '';
    html +=
      '<section class="dossier-section card-top-factory' + hideFactory + '" id="sec-factory">' +
      '<div class="section-header">' +
      '<div class="section-title-group">' +
      '<h2 class="section-title">Fabrika Verileri</h2>' +
      '<p class="section-subtitle">Üretici ve sınıf standardı performans, tüketim / menzil, emisyon ve bakım verileri</p>' +
      '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="spec-grid">' +
      renderSpecTable('Performans Değerleri', dossier.factoryData.performans) +
      renderSpecTable('Tüketim / Menzil ve Enerji', dossier.factoryData.tuketimMenzil) +
      renderSpecTable('Emisyon ve Periyodik Bakım', dossier.factoryData.emisyonBakim) +
      '</div>' +
      '</div>' +
      '</section>';

    const hideUser = tab !== 'all' && tab !== 'user' ? ' hidden' : '';
    html +=
      '<section class="dossier-section card-top-user' + hideUser + '" id="sec-user">' +
      '<div class="section-header">' +
      '<div class="section-title-group">' +
      '<h2 class="section-title">Kullanıcıların Sık Karşılaştığı Sorunlar</h2>' +
      '<p class="section-subtitle">Günlük kullanım, yalıtım, ergonomi, elektronik ve işletme maliyeti geri bildirimleri</p>' +
      '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="user-issues-list">' +
      dossier.userIssues
        .map(function (u) {
          const freq = Math.max(5, Math.min(100, Number(u.frequency) || 50));
          const fillCls = freq >= 75 ? 'freq-high' : freq >= 55 ? 'freq-med' : '';
          return (
            '<article class="user-issue-card">' +
            '<div class="user-issue-header">' +
            '<h3 class="user-issue-title">' + esc(u.title) + '</h3>' +
            '<span class="tag">' + esc(u.category || 'Kullanım') + '</span>' +
            '</div>' +
            '<div class="freq-wrap">' +
            '<div class="freq-label-row"><span>Kullanıcı Bildirim Yaygınlığı</span><span class="mono">%' + freq + '</span></div>' +
            '<div class="freq-track"><div class="freq-fill ' + fillCls + '" style="width:' + freq + '%"></div></div>' +
            '</div>' +
            '<p class="user-issue-desc">' + esc(u.description) + '</p>' +
            '<p class="user-issue-tip"><strong>Kullanıcı Tavsiyesi:</strong> ' + esc(u.advice) + '</p>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>';

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  function renderMainPanel() {
    switch (state.viewMode) {
      case 'home':
        renderHomeShowcase();
        return;
      case 'packages':
        renderPackagesPage();
        return;
      case 'guides':
        renderGuidesPage();
        return;
      case 'fuels':
        renderFuelsPage();
        return;
      case 'faq':
        renderFaqPage();
        return;
      case 'contact':
        renderContactPage();
        return;
      case 'notfound':
        /* 404.html renders static fallback HTML inside #mainPanel */
        return;
      case 'node': {
        const node = getNode(state.selectedNodeId);
        if (!node) {
          renderHomeShowcase();
          return;
        }
        if (node.isLeaf || node.children.length === 0) {
          renderLeafDossier(node);
        } else {
          renderBranchDirectory(node);
        }
        return;
      }
      default:
        renderHomeShowcase();
    }
  }

  /* ========================================================================
     5. Catalog Node Selection & Cross-Page Navigation
     ======================================================================== */

  function selectNode(nodeId, opts) {
    const options = opts || {};
    const node = getNode(nodeId);
    if (!node) return;

    /* If on a separate HTML sub-page, allow expanding Level 2 categories in sidebar,
       and navigate to index.html#vasita/<id> for Level 3+ (brand/model/engine/package/version) or forced catalog nav */
    if (state.pageKind !== 'home' && (node.level >= 3 || node.isLeaf || options.forceCatalogPage)) {
      window.location.href = 'index.html#vasita/' + encodeURIComponent(nodeId);
      return;
    }

    if (state.pageKind !== 'home' && options.toggleIfBranch && !node.isLeaf) {
      if (state.expandedIds.has(nodeId)) state.expandedIds.delete(nodeId);
      else state.expandedIds.add(nodeId);
      renderSidebar();
      return;
    }

    const wasAlreadySelected = state.viewMode === 'node' && state.selectedNodeId === nodeId;
    state.viewMode = 'node';
    state.selectedNodeId = nodeId;
    state.openTreeDropdownLevel = null;

    if (!wasAlreadySelected) {
      state.activeSlideIndex = 0;
    }

    node.pathIds.forEach(function (ancId) {
      if (ancId !== nodeId) {
        state.expandedIds.add(ancId);
      }
    });

    if (!node.isLeaf) {
      if (options.toggleIfBranch) {
        if (state.expandedIds.has(nodeId)) {
          state.expandedIds.delete(nodeId);
        } else {
          state.expandedIds.add(nodeId);
        }
      } else {
        state.expandedIds.add(nodeId);
      }
    } else {
      closeMobileSidebar();
    }

    if (options.updateHash !== false) {
      const targetHash = '#vasita/' + encodeURIComponent(nodeId);
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState(null, '', targetHash);
        } catch (_) {}
      }
    }

    renderPageTree();
    renderSidebar();
    renderMainPanel();

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ========================================================================
     6. Global Search Across All XML Leaf Versions
     ======================================================================== */

  function runGlobalSearch(query) {
    const q = query.trim().toLocaleLowerCase('tr');
    els.globalSearchClear.classList.toggle('visible', q.length > 0);

    if (q.length < 2 || !state.treeData) {
      els.globalSearchDropdown.classList.remove('open');
      els.globalSearchDropdown.innerHTML = '';
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matches = [];
    const leaves = state.treeData.leafList;

    for (let i = 0; i < leaves.length; i++) {
      const leaf = leaves[i];
      let ok = true;
      for (let t = 0; t < terms.length; t++) {
        if (!leaf.searchText.includes(terms[t])) {
          ok = false;
          break;
        }
      }
      if (ok) {
        matches.push(leaf);
        if (matches.length >= 20) break;
      }
    }

    if (matches.length === 0) {
      els.globalSearchDropdown.innerHTML =
        '<div class="search-empty">"' + esc(query) + '" ile eşleşen araç veya versiyon bulunamadı.</div>';
    } else {
      els.globalSearchDropdown.innerHTML = matches
        .map(function (leaf) {
          const p = leaf.pathNames;
          const title = [p[2], p[3], p[4], p[6]].filter(Boolean).join(' · ');
          const meta = p.slice(1, 6).join(' › ');
          return (
            '<button type="button" class="search-result-item" data-search-select="' + esc(leaf.id) + '">' +
            '<span class="search-result-title">' + esc(title) + '</span>' +
            '<span class="search-result-meta">' + esc(meta) + '</span>' +
            '</button>'
          );
        })
        .join('');
    }
    els.globalSearchDropdown.classList.add('open');
  }

  /* ========================================================================
     7. Event Bindings
     ======================================================================== */

  /* Mobile Drawer Helpers (Backdrop + Close Button + Body Scroll Lock) */
  let sidebarBackdrop = null;

  function ensureMobileDrawerControls() {
    /* Add clear "Kategoriler" label to mobile sidebar button */
    if (els.mobileMenuBtn && !els.mobileMenuBtn.querySelector('.mobile-menu-label')) {
      const lbl = document.createElement('span');
      lbl.className = 'mobile-menu-label';
      lbl.textContent = 'Kategoriler';
      els.mobileMenuBtn.appendChild(lbl);
    }

    /* Inject clear collapsible Mobile Menu trigger bar into .primary-nav-bar */
    const navBar = document.querySelector('.primary-nav-bar');
    if (navBar && !navBar.querySelector('.mobile-nav-trigger')) {
      const activeLink = navBar.querySelector('.main-nav-link.active') || navBar.querySelector('.main-nav-link');
      const activeSvg = activeLink && activeLink.querySelector('svg') ? activeLink.querySelector('svg').outerHTML : '';
      const activeText = activeLink ? activeLink.textContent.trim() : 'Ana Sayfa';

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'mobile-nav-trigger';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-label', 'Sayfa Menüsünü Aç veya Kapat');
      trigger.innerHTML =
        '<span class="mobile-nav-trigger-left">' +
        activeSvg +
        '<span>' + esc(activeText) + '</span>' +
        '</span>' +
        '<span class="mobile-nav-trigger-right">' +
        '<span>Menü</span>' +
        '<span class="mobile-nav-caret" aria-hidden="true">▾</span>' +
        '</span>';

      trigger.addEventListener('click', function () {
        const isOpen = navBar.classList.toggle('mobile-nav-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      navBar.insertBefore(trigger, navBar.firstChild);
    }

    if (!sidebarBackdrop) {
      sidebarBackdrop = document.createElement('div');
      sidebarBackdrop.className = 'sidebar-backdrop';
      sidebarBackdrop.setAttribute('aria-hidden', 'true');
      sidebarBackdrop.addEventListener('click', closeMobileSidebar);
      document.body.appendChild(sidebarBackdrop);
    }

    const titleRow = els.sidebar ? els.sidebar.querySelector('.sidebar-title-row') : null;
    if (titleRow && !titleRow.querySelector('.sidebar-close-btn')) {
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'sidebar-title-actions';
      if (els.collapseAllBtn && els.collapseAllBtn.parentNode === titleRow) {
        actionsWrap.appendChild(els.collapseAllBtn);
      }
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'sidebar-close-btn';
      closeBtn.setAttribute('aria-label', 'Kategorileri Kapat');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', closeMobileSidebar);
      actionsWrap.appendChild(closeBtn);
      titleRow.appendChild(actionsWrap);
    }
  }

  function openMobileSidebar() {
    ensureMobileDrawerControls();
    els.sidebar.classList.add('mobile-open');
    sidebarBackdrop.classList.add('open');
    document.body.classList.add('drawer-open');
  }

  function closeMobileSidebar() {
    if (els.sidebar) els.sidebar.classList.remove('mobile-open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('open');
    document.body.classList.remove('drawer-open');
  }

  function toggleMobileSidebar() {
    if (els.sidebar.classList.contains('mobile-open')) closeMobileSidebar();
    else openMobileSidebar();
  }

  function bindEvents() {
    ensureMobileDrawerControls();

    els.mobileMenuBtn.addEventListener('click', toggleMobileSidebar);

    /* Touch swipe support for schematic slider on mobile & tablet */
    let touchStartX = 0;
    let touchStartY = 0;
    els.mainPanel.addEventListener('touchstart', function (e) {
      if (!e.target.closest('.slider-stage') || !e.changedTouches.length) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    els.mainPanel.addEventListener('touchend', function (e) {
      if (!e.target.closest('.slider-stage') || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        state.activeSlideIndex = dx < 0 ? (state.activeSlideIndex + 1) % 3 : (state.activeSlideIndex + 2) % 3;
        renderMainPanel();
      }
    }, { passive: true });

    /* Footer category buttons */
    els.siteFooter.addEventListener('click', function (e) {
      const catBtn = e.target.closest('[data-footer-cat]');
      if (catBtn && state.treeData) {
        const targetName = norm(catBtn.getAttribute('data-footer-cat'));
        const catNode = state.treeData.root.children.find(function (c) {
          return norm(c.name) === targetName;
        });
        if (catNode) {
          selectNode(catNode.id, { toggleIfBranch: false, forceCatalogPage: true });
        }
      }
    });

    /* Left Sidebar Tree */
    els.categoryTree.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-sidebar-node]');
      if (!btn) return;
      selectNode(btn.getAttribute('data-sidebar-node'), { toggleIfBranch: true });
    });

    els.sidebarFilterInput.addEventListener('input', function () {
      state.sidebarFilter = els.sidebarFilterInput.value;
      renderSidebar();
    });

    els.collapseAllBtn.addEventListener('click', function () {
      state.expandedIds.clear();
      if (state.treeData) {
        state.expandedIds.add(state.treeData.root.id);
      }
      if (state.pageKind === 'home') {
        state.viewMode = 'home';
        state.selectedNodeId = null;
        try {
          window.history.pushState(null, '', 'index.html');
        } catch (_) {}
        renderPageTree();
        renderMainPanel();
      }
      renderSidebar();
    });

    /* Top Page Tree Bar */
    els.pageTreeList.addEventListener('click', function (e) {
      const ddBtn = e.target.closest('[data-tree-dd]');
      if (ddBtn) {
        e.stopPropagation();
        const lvl = Number(ddBtn.getAttribute('data-tree-dd'));
        state.openTreeDropdownLevel = state.openTreeDropdownLevel === lvl ? null : lvl;
        renderPageTree();
        return;
      }

      const selBtn = e.target.closest('[data-tree-select]');
      if (selBtn) {
        selectNode(selBtn.getAttribute('data-tree-select'), { toggleIfBranch: false, forceCatalogPage: true });
      }
    });

    /* Main Panel Interactions */
    els.mainPanel.addEventListener('click', function (e) {
      const openNodeBtn = e.target.closest('[data-open-node]');
      if (openNodeBtn) {
        const id = openNodeBtn.getAttribute('data-open-node');
        if (id) selectNode(id, { toggleIfBranch: false, forceCatalogPage: true });
        return;
      }

      const pkgLetterBtn = e.target.closest('[data-pkg-letter]');
      if (pkgLetterBtn) {
        state.pkgLetter = pkgLetterBtn.getAttribute('data-pkg-letter');
        renderPackagesPage();
        return;
      }

      const pkgLevelBtn = e.target.closest('[data-pkg-level]');
      if (pkgLevelBtn) {
        state.pkgLevel = pkgLevelBtn.getAttribute('data-pkg-level');
        renderPackagesPage();
        return;
      }

      const guideCatBtn = e.target.closest('[data-guide-cat]');
      if (guideCatBtn) {
        state.guideCategory = guideCatBtn.getAttribute('data-guide-cat');
        renderGuidesPage();
        return;
      }

      const faqCatBtn = e.target.closest('[data-faq-cat]');
      if (faqCatBtn) {
        state.faqCategory = faqCatBtn.getAttribute('data-faq-cat');
        state.openFaqIndex = -1;
        renderFaqPage();
        return;
      }

      const faqToggleBtn = e.target.closest('[data-faq-toggle]');
      if (faqToggleBtn) {
        const idx = Number(faqToggleBtn.getAttribute('data-faq-toggle'));
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        renderFaqPage();
        return;
      }

      const tabBtn = e.target.closest('[data-section-tab]');
      if (tabBtn) {
        state.activeSectionTab = tabBtn.getAttribute('data-section-tab');
        renderMainPanel();
        return;
      }

      if (e.target.closest('[data-slide-prev]')) {
        state.activeSlideIndex = (state.activeSlideIndex + 2) % 3;
        renderMainPanel();
        return;
      }

      if (e.target.closest('[data-slide-next]')) {
        state.activeSlideIndex = (state.activeSlideIndex + 1) % 3;
        renderMainPanel();
        return;
      }

      const thumbBtn = e.target.closest('[data-slide-index]');
      if (thumbBtn) {
        state.activeSlideIndex = Number(thumbBtn.getAttribute('data-slide-index'));
        renderMainPanel();
      }
    });

    /* Global Search */
    els.globalSearchInput.addEventListener('input', function () {
      runGlobalSearch(els.globalSearchInput.value);
    });

    els.globalSearchClear.addEventListener('click', function () {
      els.globalSearchInput.value = '';
      runGlobalSearch('');
      els.globalSearchInput.focus();
    });

    els.globalSearchDropdown.addEventListener('click', function (e) {
      const item = e.target.closest('[data-search-select]');
      if (!item) return;
      const id = item.getAttribute('data-search-select');
      els.globalSearchDropdown.classList.remove('open');
      els.globalSearchInput.value = '';
      els.globalSearchClear.classList.remove('visible');
      selectNode(id, { toggleIfBranch: false, forceCatalogPage: true });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.header-search-wrap')) {
        els.globalSearchDropdown.classList.remove('open');
      }
      if (!e.target.closest('.page-tree-node') && state.openTreeDropdownLevel !== null) {
        state.openTreeDropdownLevel = null;
        renderPageTree();
      }
    });

    window.addEventListener('hashchange', function () {
      if (state.pageKind !== 'home') return;
      const h = window.location.hash || '';
      if (h.startsWith('#vasita/')) {
        const id = decodeURIComponent(h.slice('#vasita/'.length));
        if (getNode(id)) {
          selectNode(id, { updateHash: false, scrollToTop: true });
          return;
        }
      }
      state.viewMode = 'home';
      state.selectedNodeId = null;
      renderPageTree();
      renderSidebar();
      renderMainPanel();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileSidebar();
        const navBar = document.querySelector('.primary-nav-bar');
        if (navBar) {
          navBar.classList.remove('mobile-nav-open');
          const tr = navBar.querySelector('.mobile-nav-trigger');
          if (tr) tr.setAttribute('aria-expanded', 'false');
        }
        els.globalSearchDropdown.classList.remove('open');
        if (state.openTreeDropdownLevel !== null) {
          state.openTreeDropdownLevel = null;
          renderPageTree();
        }
        return;
      }

      if (state.viewMode === 'node' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        const sel = getNode(state.selectedNodeId);
        if (sel && sel.isLeaf) {
          if (e.key === 'ArrowRight') {
            state.activeSlideIndex = (state.activeSlideIndex + 1) % 3;
            renderMainPanel();
          } else if (e.key === 'ArrowLeft') {
            state.activeSlideIndex = (state.activeSlideIndex + 2) % 3;
            renderMainPanel();
          }
        }
      }
    });
  }

  /* ========================================================================
     8. Initialization
     ======================================================================== */

  async function init() {
    bindEvents();
    try {
      const treeData = await XmlLoader.loadVasitaXmlTree();
      state.treeData = treeData;
      state.expandedIds.add(treeData.root.id);

      const catCount = treeData.root.children.length;
      const totalLeaves = treeData.leafList.length;
      const statText = catCount + ' Kategori · ' + formatNumber(totalLeaves) + ' Versiyon';
      if (els.footerStatsText) els.footerStatsText.textContent = statText;

      if (state.pageKind === 'home') {
        const h = window.location.hash || '';
        if (h.startsWith('#vasita/')) {
          const id = decodeURIComponent(h.slice('#vasita/'.length));
          if (getNode(id)) {
            selectNode(id, { updateHash: false, scrollToTop: false });
            return;
          }
        }
      }

      state.viewMode = state.pageKind;
      renderPageTree();
      renderSidebar();
      renderMainPanel();
    } catch (err) {
      els.mainPanel.innerHTML =
        '<section class="directory-header"><h1 class="directory-title">XML Yükleme Hatası</h1><p class="directory-desc">' +
        esc(err && err.message ? err.message : 'vasita-liste.xml okunamadı.') +
        '</p></section>';
    }
  }

  function initCookieBanner() {
    var CONSENT_KEY = 'mk_cookie_consent';
    try {
      if (localStorage.getItem(CONSENT_KEY) || document.getElementById('cookie-consent-banner')) {
        return;
      }
    } catch (e) {
      return;
    }

    var banner = document.createElement('aside');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Çerez Bilgilendirmesi');
    banner.innerHTML =
      '<p class="cookie-banner-text">' +
      'Bu web sitesi, deneyiminizi iyileştirmek ve Google AdSense aracılığıyla ilgili reklamlar sunabilmek için çerezler kullanır. ' +
      'Detaylı bilgi için <a href="https://mehmetkalayci.com/cerez-politikasi.html">Çerez Politikası</a> ve ' +
      '<a href="https://mehmetkalayci.com/gizlilik-politikasi.html">Gizlilik Politikası</a> sayfalarını inceleyebilirsiniz.' +
      '</p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="cookie-btn cookie-btn-essential" data-consent="essential">Sadece Zorunlu</button>' +
      '<button type="button" class="cookie-btn cookie-btn-accept" data-consent="accepted">Kabul Et</button>' +
      '</div>';

    banner.querySelectorAll('[data-consent]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var choice = btn.getAttribute('data-consent');
        try {
          localStorage.setItem(CONSENT_KEY, JSON.stringify({
            choice: choice,
            timestamp: new Date().toISOString()
          }));
        } catch (e) { /* ignore storage errors */ }
        banner.remove();
      });
    });

    document.body.appendChild(banner);
  }

  initCookieBanner();
  init();
})();
