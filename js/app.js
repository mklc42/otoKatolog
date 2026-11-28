/* ==========================================================================
   OTOKATALOG — Unified Multi-Page + 7-Level XML Catalog Controller
   Pages preserving full shell (Header, Nav, Centered Search, Page Tree,
   7-Level Left Sidebar & Footer):
   - home (#anasayfa)
   - packages (#paketler) — A-Z Trim & Special Packages
   - guides (#bilinmesi-gerekenler) — Driver Knowledge Hub
   - fuels (#yakit-turleri) — Complete Vehicle Fuel Types
   - faq (#sss) — Sıkça Sorulan Sorular
   - contact (#iletisim) — İletişim & Veri Bildirimi
   - node — 7-Level XML Category / Brand / Model / Engine / Trim / Version
   ========================================================================== */
(function () {
  'use strict';

  const XmlLoader = window.OtoKatalog.XmlLoader;
  const DossierResolver = window.OtoKatalog.DossierResolver;
  const PagesContent = window.OtoKatalog.PagesContent;

  const PAGE_META = {
    home: { hash: '#anasayfa', title: 'Öne Çıkan 4 Liste', group: 'ANA' },
    packages: { hash: '#paketler', title: 'Donanım Paketleri (A–Z)', group: 'REHBER' },
    guides: { hash: '#bilinmesi-gerekenler', title: 'Bilinmesi Gerekenler', group: 'REHBER' },
    fuels: { hash: '#yakit-turleri', title: 'Vasıta Yakıt Türleri', group: 'REHBER' },
    faq: { hash: '#sss', title: 'Sıkça Sorulan Sorular', group: 'BİLGİ' },
    contact: { hash: '#iletisim', title: 'İletişim', group: 'BİLGİ' }
  };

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

  const state = {
    treeData: null,
    viewMode: 'home', // 'home' | 'packages' | 'guides' | 'fuels' | 'faq' | 'contact' | 'node'
    selectedNodeId: null,
    expandedIds: new Set(),
    sidebarFilter: '',
    activeSectionTab: 'all',
    activeSlideIndex: 0,
    openTreeDropdownLevel: null,
    /* Editorial Page Sub-Filters */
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
    homeBrandBtn: document.getElementById('homeBrandBtn'),
    mainNav: document.getElementById('mainNav'),
    sidebar: document.getElementById('sidebar'),
    categoryTree: document.getElementById('categoryTree'),
    sidebarFilterInput: document.getElementById('sidebarFilterInput'),
    collapseAllBtn: document.getElementById('collapseAllBtn'),
    pageTreeList: document.getElementById('pageTreeList'),
    catalogSummaryBadge: document.getElementById('catalogSummaryBadge'),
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

  function pkgLevelTag(lvl) {
    if (lvl === 'entry') return 'tag';
    if (lvl === 'mid') return 'tag-accent';
    if (lvl === 'high') return 'tag-low';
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
     1. Top Navigation Active State & Sayfa Ağacı (Page Tree Bar)
     ======================================================================== */

  function updateMainNavActive() {
    const links = els.mainNav.querySelectorAll('[data-page]');
    links.forEach(function (btn) {
      const p = btn.getAttribute('data-page');
      btn.classList.toggle('active', state.viewMode === p);
    });
  }

  function renderPageTree() {
    if (!state.treeData) return;

    const isHome = state.viewMode === 'home';
    let html =
      '<li class="page-tree-node">' +
      '<div class="page-tree-chip-group' + (isHome ? ' current' : '') + '">' +
      '<button type="button" class="page-tree-btn" data-page="home">' +
      '<span class="page-tree-lvl">ANA</span>' +
      '<span>Ana Sayfa</span>' +
      '</button>' +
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
        '<span class="page-tree-lvl">S1</span>' +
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
        '<button type="button" class="page-tree-btn" data-page="' + esc(state.viewMode) + '">' +
        '<span class="page-tree-lvl">' + esc(meta.group) + '</span>' +
        '<span>' + esc(meta.title) + '</span>' +
        '</button>' +
        '<button type="button" class="page-tree-sibling-btn" data-tree-dd="99" aria-label="Sayfa değiştir" aria-expanded="' + (isDdOpen ? 'true' : 'false') + '">▾</button>' +
        '</div>' +
        '<div class="page-tree-dropdown' + (isDdOpen ? ' open' : '') + '" role="menu">' +
        siblingPages
          .map(function (pk) {
            const pm = PAGE_META[pk];
            return (
              '<button type="button" class="page-tree-dd-item' + (pk === state.viewMode ? ' active' : '') + '" data-page="' + esc(pk) + '">' +
              '<span>' + esc(pm.title) + '</span>' +
              '<span class="page-tree-dd-count">' + esc(pm.group) + '</span>' +
              '</button>'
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
        '<span class="page-tree-lvl">S' + node.level + '</span>' +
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
     2. Left Sidebar — 7-Level XML Category Hierarchy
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

    let html = '<div class="tree-branch" role="treeitem" aria-expanded="' + (!isLeaf ? String(isExpanded) : 'false') + '">';
    html +=
      '<button type="button" class="tree-row lvl-' + node.level + (isExpanded && !isLeaf ? ' expanded' : '') + (isSelected ? ' selected' : '') + '" data-sidebar-node="' + esc(node.id) + '" title="' + esc(node.levelLabel + ': ' + node.name) + '">' +
      '<span class="tree-row-left">' +
      (isLeaf
        ? '<span class="tree-leaf-dot" aria-hidden="true"></span>'
        : '<svg class="tree-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>') +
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
     3. Main Views: Home (4 Boxes) + 5 New Editorial Pages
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

  /* Page 2: Donanım Paketleri (A - Z) */
  function renderPackagesPage() {
    const allPkgs = PagesContent.TRIM_PACKAGES.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name, 'tr');
    });

    const lettersSet = new Set();
    allPkgs.forEach(function (p) {
      lettersSet.add(p.name.charAt(0).toLocaleUpperCase('tr'));
    });
    const letters = Array.from(lettersSet).sort(function (a, b) {
      return a.localeCompare(b, 'tr');
    });

    const q = state.pkgSearch.trim().toLocaleLowerCase('tr');
    const filtered = allPkgs.filter(function (p) {
      if (state.pkgLetter !== 'ALL' && p.name.charAt(0).toLocaleUpperCase('tr') !== state.pkgLetter) {
        return false;
      }
      if (state.pkgLevel !== 'all' && p.level !== state.pkgLevel) {
        return false;
      }
      if (q) {
        const hay = (p.name + ' ' + p.brands + ' ' + p.highlights + ' ' + p.hierarchy).toLocaleLowerCase('tr');
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grouped = {};
    filtered.forEach(function (p) {
      const ch = p.name.charAt(0).toLocaleUpperCase('tr');
      if (!grouped[ch]) grouped[ch] = [];
      grouped[ch].push(p);
    });

    const levels = [
      { id: 'all', label: 'Tüm Seviyeler (' + allPkgs.length + ')' },
      { id: 'entry', label: 'Boş / Giriş' },
      { id: 'mid', label: 'Orta Paket' },
      { id: 'high', label: 'Dolu / Üst' },
      { id: 'sport', label: 'Sportif / Özel (AMG, M, R-Line vb.)' }
    ];

    let html =
      '<section class="page-header-card">' +
      '<h1 class="page-title">Otomobil Donanım ve Özel Paketler Rehberi (A–Z)</h1>' +
      '<p class="page-lead">AMG Line, M Sport, R-Line, S line, LTZ, Highline, Lounge, Titanium, Icon gibi giriş (boş), orta, üst (dolu) ve sportif özel paketlerin içerikleri, marka içi sıralamaları ve ikinci el değerlendirmeleri.</p>' +
      '<div class="page-controls-bar">' +
      '<div class="az-bar" aria-label="A-Z Harf Filtresi">' +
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
      '<input type="text" id="pkgSearchInput" class="inline-filter-input" value="' + esc(state.pkgSearch) + '" placeholder="Paket veya marka ara (ör. AMG, LTZ, M Sport, Volkswagen, Fiat)...">' +
      '</div>' +
      '</section>';

    const keys = Object.keys(grouped).sort(function (a, b) {
      return a.localeCompare(b, 'tr');
    });

    if (keys.length === 0) {
      html += '<section class="page-header-card"><p class="page-lead">Seçilen filtrelere uygun donanım paketi bulunamadı.</p></section>';
    } else {
      keys.forEach(function (ch) {
        html +=
          '<section class="pkg-letter-section">' +
          '<h2 class="pkg-letter-heading">' + esc(ch) + ' (' + grouped[ch].length + ')</h2>' +
          '<div class="pkg-grid">';

        grouped[ch].forEach(function (pkg) {
          html +=
            '<article class="pkg-card">' +
            '<div class="pkg-card-top">' +
            '<div>' +
            '<h3 class="pkg-name">' + esc(pkg.name) + '</h3>' +
            '<div class="pkg-brands">' + esc(pkg.brands) + '</div>' +
            '</div>' +
            '<span class="tag ' + pkgLevelTag(pkg.level) + '">' + esc(pkg.levelLabel) + '</span>' +
            '</div>' +
            '<div class="pkg-hierarchy">' + esc(pkg.hierarchy) + '</div>' +
            '<p class="pkg-text"><strong>Öne Çıkan Donanımlar:</strong> ' + esc(pkg.highlights) + '</p>' +
            '<p class="pkg-note"><strong>Katalog Notu:</strong> ' + esc(pkg.note) + '</p>' +
            '</article>';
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
      '</section>';

    /* Quick Comparison Matrix */
    html +=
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
      '</section>';

    /* Detailed Fuel Cards */
    html += '<div class="fuel-grid">';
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
      '<p class="directory-desc">Bu bölümde yer alan <strong>' + esc(nextLabel) + '</strong> seçeneklerinden birini seçerek araç teknik dosyasına ulaşabilirsiniz.</p>' +
      '<div class="directory-stats">' +
      '<span>Doğrudan Alt Birim: <strong>' + formatNumber(node.children.length) + '</strong> ' + esc(nextLabel) + '</span>' +
      '<span>Toplam Versiyon: <strong>' + formatNumber(node.leafCount) + '</strong></span>' +
      '</div>' +
      '</section>' +
      '<div class="directory-grid">';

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

    html += '<div class="dossier-sections">';

    const hideChronic = tab !== 'all' && tab !== 'chronic' ? ' hidden' : '';
    html +=
      '<section class="dossier-section' + hideChronic + '" id="sec-chronic">' +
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
      '<section class="dossier-section' + hideSpecs + '" id="sec-specs">' +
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
      '<section class="dossier-section' + hideFactory + '" id="sec-factory">' +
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
      '<section class="dossier-section' + hideUser + '" id="sec-user">' +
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
     5. Navigation & Hash Routing
     ======================================================================== */

  function navigateToPage(pageKey, opts) {
    const options = opts || {};
    if (!PAGE_META[pageKey]) pageKey = 'home';

    state.viewMode = pageKey;
    state.selectedNodeId = null;
    state.openTreeDropdownLevel = null;
    if (pageKey !== 'contact') {
      state.contactSubmitted = false;
    }

    els.sidebar.classList.remove('mobile-open');

    if (options.updateHash !== false) {
      const targetHash = PAGE_META[pageKey].hash;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState(null, '', targetHash);
        } catch (_) {
          window.location.hash = targetHash;
        }
      }
    }

    updateMainNavActive();
    renderPageTree();
    renderSidebar();
    renderMainPanel();

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function selectNode(nodeId, opts) {
    const options = opts || {};
    const node = getNode(nodeId);
    if (!node) return;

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
      els.sidebar.classList.remove('mobile-open');
    }

    if (options.updateHash !== false) {
      const targetHash = '#vasita/' + encodeURIComponent(nodeId);
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState(null, '', targetHash);
        } catch (_) {}
      }
    }

    updateMainNavActive();
    renderPageTree();
    renderSidebar();
    renderMainPanel();

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function applyHashRoute(scrollToTop) {
    const h = window.location.hash || '';
    if (h.startsWith('#vasita/')) {
      const id = decodeURIComponent(h.slice('#vasita/'.length));
      if (getNode(id)) {
        selectNode(id, { updateHash: false, scrollToTop: scrollToTop });
        return;
      }
    }
    const keys = Object.keys(PAGE_META);
    for (let i = 0; i < keys.length; i++) {
      if (PAGE_META[keys[i]].hash === h) {
        navigateToPage(keys[i], { updateHash: false, scrollToTop: scrollToTop });
        return;
      }
    }
    navigateToPage('home', { updateHash: false, scrollToTop: scrollToTop });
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

  function bindEvents() {
    els.mobileMenuBtn.addEventListener('click', function () {
      els.sidebar.classList.toggle('mobile-open');
    });

    els.homeBrandBtn.addEventListener('click', function () {
      navigateToPage('home');
    });

    /* Top Primary Nav */
    els.mainNav.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-page]');
      if (!btn) return;
      navigateToPage(btn.getAttribute('data-page'));
    });

    /* Footer Links */
    els.siteFooter.addEventListener('click', function (e) {
      const pageBtn = e.target.closest('[data-page]');
      if (pageBtn) {
        navigateToPage(pageBtn.getAttribute('data-page'));
        return;
      }

      const catBtn = e.target.closest('[data-footer-cat]');
      if (catBtn && state.treeData) {
        const targetName = norm(catBtn.getAttribute('data-footer-cat'));
        const catNode = state.treeData.root.children.find(function (c) {
          return norm(c.name) === targetName;
        });
        if (catNode) {
          selectNode(catNode.id, { toggleIfBranch: false });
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
      navigateToPage('home');
    });

    /* Top Page Tree Bar */
    els.pageTreeList.addEventListener('click', function (e) {
      const pageBtn = e.target.closest('[data-page]');
      if (pageBtn) {
        navigateToPage(pageBtn.getAttribute('data-page'));
        return;
      }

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
        selectNode(selBtn.getAttribute('data-tree-select'), { toggleIfBranch: false });
      }
    });

    /* Main Panel Interactions */
    els.mainPanel.addEventListener('click', function (e) {
      const openNodeBtn = e.target.closest('[data-open-node]');
      if (openNodeBtn) {
        const id = openNodeBtn.getAttribute('data-open-node');
        if (id) selectNode(id, { toggleIfBranch: false });
        return;
      }

      /* Packages A-Z filters */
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

      /* Guides category filter */
      const guideCatBtn = e.target.closest('[data-guide-cat]');
      if (guideCatBtn) {
        state.guideCategory = guideCatBtn.getAttribute('data-guide-cat');
        renderGuidesPage();
        return;
      }

      /* FAQ category filter & accordion toggle */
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

      /* Dossier Section Tabs & Slider */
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
      selectNode(id, { toggleIfBranch: false });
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
      applyHashRoute(true);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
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
      els.catalogSummaryBadge.textContent = statText;
      if (els.footerStatsText) els.footerStatsText.textContent = statText;

      applyHashRoute(false);
    } catch (err) {
      els.mainPanel.innerHTML =
        '<section class="directory-header"><h1 class="directory-title">XML Yükleme Hatası</h1><p class="directory-desc">' +
        esc(err && err.message ? err.message : 'vasita-liste.xml okunamadı.') +
        '</p></section>';
    }
  }

  init();
})();
