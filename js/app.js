/* ==========================================================================
   OTOKATALOG — 7-Level XML Catalog Application Controller
   - Opening Home View: 4 Curated Reliability/Cost Categories (8 Vehicles Each)
   - Wide Search Banner Above Page Tree
   - Top Page Tree Bar (without Seviye X/7 indicator)
   - Left Sidebar: 7-level categories loaded from vasita-liste.xml
   ========================================================================== */
(function () {
  'use strict';

  const XmlLoader = window.OtoKatalog.XmlLoader;
  const DossierResolver = window.OtoKatalog.DossierResolver;

  /* 4 Opening Showcase Categories x 8 Vehicles = 32 Real XML Vehicles */
  const HOME_SHOWCASE_GROUPS = [
    {
      id: 'most-chronic',
      title: 'En Çok Kronik Sorun Yaşanan 8 Araç',
      shortTitle: 'En Kronik 8 Araç',
      badgeText: 'Yüksek Kronik Risk',
      badgeClass: 'tag-high',
      toneClass: 'tone-high',
      description: 'Servis ve kullanıcı kayıtlarında motor, şanzıman veya emisyon sisteminde tekrarlayan kritik arızalarıyla dikkat isteyen 8 model.',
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
      shortTitle: 'En Sorunsuz 8 Araç',
      badgeText: 'Yüksek Güvenilirlik',
      badgeClass: 'tag-low',
      toneClass: 'tone-low',
      description: 'Mekanik dayanıklılığı, düşük arıza oranları ve uzun kilometre performansıyla öne çıkan 8 güvenilir model.',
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
      shortTitle: 'Yönetilebilir 8 Araç',
      badgeText: 'Düşük / Yönetilebilir',
      badgeClass: 'tag-medium',
      toneClass: 'tone-med',
      description: 'Bilinen küçük ve ekonomik kronikleri bulunsa da düzenli takip ve uygun maliyetli parçalarla kolayca sorunsuz yürütülen 8 model.',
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
      shortTitle: 'Bakım Maliyeti Yüksek 8 Araç',
      badgeText: 'Yüksek Bakım / Parça Maliyeti',
      badgeClass: 'tag-cost',
      toneClass: 'tone-cost',
      description: 'Temel mekanik yapısı sağlam olmasına rağmen vergi dilimi, premium yedek parça, sensör, lastik veya yetkili bakım giderleri yüksek olan 8 model.',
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
    viewMode: 'home', // 'home' | 'node'
    selectedNodeId: null,
    expandedIds: new Set(),
    sidebarFilter: '',
    homeGroupFilter: 'all', // 'all' | group.id
    activeSectionTab: 'all', // 'all' | 'chronic' | 'specs' | 'factory' | 'user'
    activeSlideIndex: 0,
    openTreeDropdownLevel: null
  };

  const els = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    homeBrandBtn: document.getElementById('homeBrandBtn'),
    sidebar: document.getElementById('sidebar'),
    categoryTree: document.getElementById('categoryTree'),
    sidebarFilterInput: document.getElementById('sidebarFilterInput'),
    collapseAllBtn: document.getElementById('collapseAllBtn'),
    pageTreeList: document.getElementById('pageTreeList'),
    catalogSummaryBadge: document.getElementById('catalogSummaryBadge'),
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

  /* Resolve each of the 32 showcase items to an exact Level-7 leaf node in vasita-liste.xml */
  function resolveShowcaseNode(item) {
    if (!state.treeData) return null;
    const bQ = norm(item.brand);
    const mQ = norm(item.model);
    const eQ = norm(item.engine);
    const leaves = state.treeData.leafList;

    /* Exact Level 3 (brand) + Level 4 (model) + Level 5 (engine) match */
    let exact = leaves.find(function (leaf) {
      const p = leaf.pathNames;
      return (
        norm(p[2]) === bQ &&
        norm(p[3]) === mQ &&
        norm(p[4]).includes(eQ)
      );
    });
    if (exact) return exact;

    /* Relaxed match across path */
    return leaves.find(function (leaf) {
      const p = leaf.pathNames;
      return (
        norm(p[2]).includes(bQ) &&
        norm(p[3]).includes(mQ) &&
        norm(p.join(' ')).includes(eQ)
      );
    }) || null;
  }

  /* ========================================================================
     1. Top Page Tree Bar (Sayfa Ağacı — Without Seviye X/7 Indicator)
     ======================================================================== */

  function renderPageTree() {
    if (!state.treeData) return;

    /* Always start with Ana Sayfa root chip */
    const isHome = state.viewMode === 'home';
    let html =
      '<li class="page-tree-node">' +
      '<div class="page-tree-chip-group' + (isHome ? ' current' : '') + '">' +
      '<button type="button" class="page-tree-btn" data-go-home>' +
      '<span class="page-tree-lvl">ANA</span>' +
      '<span>Öne Çıkan 4 Liste</span>' +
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
     3. Right Main Panel — Opening Home View (4 Curated Categories x 8 Cars)
     ======================================================================== */

  function renderHomeShowcase() {
    const activeFilter = state.homeGroupFilter;

    let html =
      '<section class="home-intro">' +
      '<h1 class="home-intro-title">Vasıta Güvenilirlik ve Kronik Sorun Özeti</h1>' +
      '<p class="home-intro-desc">Yukarıdaki arama çubuğundan veya soldaki 7 katmanlı vasıta kategorilerinden dilediğiniz aracı açabilir, ya da aşağıda kronik risk ve bakım maliyetine göre derlenmiş 4 temel kategorideki 32 aracın teknik dosyasına doğrudan ulaşabilirsiniz.</p>' +
      '<div class="home-filter-bar" role="tablist" aria-label="Öne Çıkan Listeler">' +
      '<button type="button" class="home-filter-btn' + (activeFilter === 'all' ? ' active' : '') + '" data-home-filter="all">Tüm Listeler (32 Araç)</button>' +
      HOME_SHOWCASE_GROUPS
        .map(function (g) {
          return (
            '<button type="button" class="home-filter-btn' + (activeFilter === g.id ? ' active' : '') + '" data-home-filter="' + esc(g.id) + '">' +
            esc(g.shortTitle) +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</section>' +
      '<div class="showcase-stack">';

    HOME_SHOWCASE_GROUPS.forEach(function (group) {
      const hiddenCls = activeFilter !== 'all' && activeFilter !== group.id ? ' hidden' : '';
      html +=
        '<section class="showcase-group' + hiddenCls + '" id="group-' + esc(group.id) + '">' +
        '<div class="showcase-group-header ' + group.toneClass + '">' +
        '<div>' +
        '<h2 class="showcase-group-title">' + esc(group.title) + '</h2>' +
        '<p class="showcase-group-desc">' + esc(group.description) + '</p>' +
        '</div>' +
        '<span class="tag ' + group.badgeClass + '">' + esc(group.badgeText) + ' · 8 Araç</span>' +
        '</div>' +
        '<div class="showcase-grid">';

      group.items.forEach(function (item, idx) {
        const leaf = resolveShowcaseNode(item);
        const nodeId = leaf ? leaf.id : '';
        const rankStr = '#' + (idx < 9 ? '0' + (idx + 1) : (idx + 1));

        html +=
          '<button type="button" class="showcase-card" data-open-node="' + esc(nodeId) + '">' +
          '<div class="showcase-card-head">' +
          '<span class="showcase-rank">' + rankStr + '</span>' +
          '<span class="tag">' + esc(item.tag) + '</span>' +
          '</div>' +
          '<div>' +
          '<h3 class="showcase-card-title">' + esc(item.brand + ' ' + item.model) + '</h3>' +
          '<div class="showcase-card-engine">' + esc(item.engine) + '</div>' +
          '</div>' +
          '<p class="showcase-card-reason">' + esc(item.reason) + '</p>' +
          '<div class="showcase-card-foot">' +
          '<span>Teknik Dosyayı İncele</span>' +
          '<span aria-hidden="true">→</span>' +
          '</div>' +
          '</button>';
      });

      html += '</div></section>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  /* ========================================================================
     4. Right Main Panel — Branch Directory (Levels 1-6)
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

  /* ========================================================================
     5. Right Main Panel — Level 7 Vehicle Technical Dossier + Clean Slider
     ======================================================================== */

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
    if (state.viewMode === 'home') {
      renderHomeShowcase();
      return;
    }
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
  }

  /* ========================================================================
     6. Navigation Actions
     ======================================================================== */

  function goHome(scrollToTop) {
    state.viewMode = 'home';
    state.selectedNodeId = null;
    state.openTreeDropdownLevel = null;
    els.sidebar.classList.remove('mobile-open');
    renderPageTree();
    renderSidebar();
    renderMainPanel();
    if (scrollToTop !== false) {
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

    renderPageTree();
    renderSidebar();
    renderMainPanel();

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ========================================================================
     7. Global Search Across All XML Leaf Versions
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
     8. Event Bindings
     ======================================================================== */

  function bindEvents() {
    els.mobileMenuBtn.addEventListener('click', function () {
      els.sidebar.classList.toggle('mobile-open');
    });

    els.homeBrandBtn.addEventListener('click', function () {
      goHome(true);
    });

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
      goHome(true);
    });

    els.pageTreeList.addEventListener('click', function (e) {
      if (e.target.closest('[data-go-home]')) {
        goHome(true);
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

    els.mainPanel.addEventListener('click', function (e) {
      const homeFilterBtn = e.target.closest('[data-home-filter]');
      if (homeFilterBtn) {
        state.homeGroupFilter = homeFilterBtn.getAttribute('data-home-filter');
        renderHomeShowcase();
        return;
      }

      const openNodeBtn = e.target.closest('[data-open-node]');
      if (openNodeBtn) {
        const id = openNodeBtn.getAttribute('data-open-node');
        if (id) selectNode(id, { toggleIfBranch: false });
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

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        els.globalSearchDropdown.classList.remove('open');
        if (state.openTreeDropdownLevel !== null) {
          state.openTreeDropdownLevel = null;
          renderPageTree();
        }
        return;
      }

      if (state.viewMode === 'node' && document.activeElement.tagName !== 'INPUT') {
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
     9. Initialization — Opens Directly to 4-Category Home Showcase (No Auto Vehicle)
     ======================================================================== */

  async function init() {
    bindEvents();
    try {
      const treeData = await XmlLoader.loadVasitaXmlTree();
      state.treeData = treeData;
      state.expandedIds.add(treeData.root.id);

      const catCount = treeData.root.children.length;
      const totalLeaves = treeData.leafList.length;
      els.catalogSummaryBadge.textContent =
        catCount + ' Kategori · ' + formatNumber(totalLeaves) + ' Versiyon';

      goHome(false);
    } catch (err) {
      els.mainPanel.innerHTML =
        '<section class="directory-header"><h1 class="directory-title">XML Yükleme Hatası</h1><p class="directory-desc">' +
        esc(err && err.message ? err.message : 'vasita-liste.xml okunamadı.') +
        '</p></section>';
    }
  }

  init();
})();
