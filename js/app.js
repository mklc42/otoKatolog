/* ==========================================================================
   OTOKATALOG — 7-Level XML Catalog Application Controller
   - Left Sidebar: 7-level categories loaded from vasita-liste.xml
   - Top Tree Bar: Interactive 7-level Page Tree (Sayfa Ağacı) with sibling switchers
   - Main Panel: Branch Directory (Levels 1-6) or Vehicle Dossier (Level 7)
   - Zero add/upload/edit buttons (pure read-only technical catalog)
   ========================================================================== */
(function () {
  'use strict';

  const XmlLoader = window.OtoKatalog.XmlLoader;
  const DossierResolver = window.OtoKatalog.DossierResolver;

  const state = {
    treeData: null,
    selectedNodeId: null,
    expandedIds: new Set(),
    sidebarFilter: '',
    activeSectionTab: 'all', // 'all' | 'chronic' | 'specs' | 'factory' | 'user'
    activeSlideIndex: 0,
    openTreeDropdownLevel: null
  };

  const els = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebar: document.getElementById('sidebar'),
    categoryTree: document.getElementById('categoryTree'),
    sidebarFilterInput: document.getElementById('sidebarFilterInput'),
    collapseAllBtn: document.getElementById('collapseAllBtn'),
    pageTreeList: document.getElementById('pageTreeList'),
    pageTreeDepth: document.getElementById('pageTreeDepth'),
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

  /* ========================================================================
     1. Top Page Tree Bar (Sayfa Ağacı — 7-Level Interactive Tree)
     ======================================================================== */

  function renderPageTree() {
    const selected = getNode(state.selectedNodeId);
    if (!selected) return;

    const pathNodes = selected.pathIds.map(getNode).filter(Boolean);
    let html = '';

    pathNodes.forEach(function (node, idx) {
      const isLast = idx === pathNodes.length - 1;
      const parent = node.parentId ? getNode(node.parentId) : null;
      const siblings = parent ? parent.children : [];
      const hasSiblings = siblings.length > 1;
      const isDdOpen = state.openTreeDropdownLevel === node.level;

      if (idx > 0) {
        html += '<li class="page-tree-sep" aria-hidden="true">›</li>';
      }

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
    els.pageTreeDepth.textContent =
      'Seviye ' + selected.level + ' / 7 · ' + selected.levelLabel;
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
    const isSelected = state.selectedNodeId === node.id;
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
      /* Cap filtered rendering softly only if query is extremely broad at deep level */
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

    let categories = root.children; // Level 2: Otomobil, Arazi/SUV & Pickup, Motosiklet, ...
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
     3. Right Main Panel — Branch Directory (Levels 1-6)
     ======================================================================== */

  function renderBranchDirectory(node) {
    const nextLevel = node.level + 1;
    const nextLevelMeta = XmlLoader.LEVEL_META[nextLevel];
    const nextLabel = nextLevelMeta ? nextLevelMeta.label : 'Alt Kayıtlar';

    let html =
      '<section class="directory-header">' +
      '<div class="directory-kicker">' +
      '<span class="tag tag-accent">Seviye ' + node.level + ' · ' + esc(node.levelLabel) + '</span>' +
      '<span class="tag">vasita-liste.xml</span>' +
      '</div>' +
      '<h1 class="directory-title">' + esc(node.name) + '</h1>' +
      '<p class="directory-desc">Bu katmanda yer alan <strong>' + esc(nextLabel) + '</strong> seçeneklerinden birini seçerek 7 katmanlı vasıta ağacında ilerleyebilirsiniz.</p>' +
      '<div class="directory-stats">' +
      '<span>Doğrudan Alt Birim: <strong>' + formatNumber(node.children.length) + '</strong> ' + esc(nextLabel) + '</span>' +
      '<span>Toplam Seviye-7 Versiyon: <strong>' + formatNumber(node.leafCount) + '</strong></span>' +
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
        '<span class="tree-count">' + (child.isLeaf ? 'S7' : formatNumber(child.leafCount)) + '</span>' +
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
     4. Right Main Panel — Level 7 Vehicle Technical Dossier + Clean Slider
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
      '<p class="dossier-version-line">Seviye 7 Versiyon: ' + esc(dossier.versionLabel) + '</p>' +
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

    /* Clean Read-Only Slider */
    html += renderCleanSlider(dossier);

    /* Section Filter Tabs */
    html +=
      '<div class="section-tabs" role="tablist" aria-label="Teknik Dosya Bölümleri">' +
      '<button type="button" class="section-tab' + (tab === 'all' ? ' active' : '') + '" data-section-tab="all">Tüm Bölümler</button>' +
      '<button type="button" class="section-tab' + (tab === 'chronic' ? ' active' : '') + '" data-section-tab="chronic">Kronik Sorunlar <span class="section-tab-count">' + chronicCount + '</span></button>' +
      '<button type="button" class="section-tab' + (tab === 'specs' ? ' active' : '') + '" data-section-tab="specs">Teknik Özellikler</button>' +
      '<button type="button" class="section-tab' + (tab === 'factory' ? ' active' : '') + '" data-section-tab="factory">Fabrika Verileri</button>' +
      '<button type="button" class="section-tab' + (tab === 'user' ? ' active' : '') + '" data-section-tab="user">Kullanıcıların Sık Karşılaştığı Sorunlar <span class="section-tab-count">' + userIssuesCount + '</span></button>' +
      '</div>';

    html += '<div class="dossier-sections">';

    /* 1. Kronik Sorunlar */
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

    /* 2. Teknik Özellikler */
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

    /* 3. Fabrika Verileri */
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

    /* 4. Kullanıcıların Sık Karşılaştığı Sorunlar */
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
    const node = getNode(state.selectedNodeId);
    if (!node) return;
    if (node.isLeaf || node.children.length === 0) {
      renderLeafDossier(node);
    } else {
      renderBranchDirectory(node);
    }
  }

  /* ========================================================================
     5. Selection & Navigation
     ======================================================================== */

  function selectNode(nodeId, opts) {
    const options = opts || {};
    const node = getNode(nodeId);
    if (!node) return;

    const wasAlreadySelected = state.selectedNodeId === nodeId;
    state.selectedNodeId = nodeId;
    state.openTreeDropdownLevel = null;

    if (!wasAlreadySelected) {
      state.activeSlideIndex = 0;
    }

    /* Always expand ancestor path so selected node is visible in left sidebar */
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
     6. Global Search Across All 2,733 XML Leaf Versions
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
        if (matches.length >= 18) break;
      }
    }

    if (matches.length === 0) {
      els.globalSearchDropdown.innerHTML =
        '<div class="search-empty">"' + esc(query) + '" ile eşleşen versiyon bulunamadı.</div>';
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

    /* Left Sidebar Tree Clicks */
    els.categoryTree.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-sidebar-node]');
      if (!btn) return;
      const id = btn.getAttribute('data-sidebar-node');
      selectNode(id, { toggleIfBranch: true });
    });

    /* Sidebar Filter */
    els.sidebarFilterInput.addEventListener('input', function () {
      state.sidebarFilter = els.sidebarFilterInput.value;
      renderSidebar();
    });

    /* Collapse All Button */
    els.collapseAllBtn.addEventListener('click', function () {
      state.expandedIds.clear();
      if (state.treeData) {
        state.expandedIds.add(state.treeData.root.id);
        selectNode(state.treeData.root.id, { toggleIfBranch: false });
        state.expandedIds.clear();
        state.expandedIds.add(state.treeData.root.id);
        renderSidebar();
      }
    });

    /* Top Page Tree Bar Clicks & Sibling Dropdowns */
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
        const id = selBtn.getAttribute('data-tree-select');
        selectNode(id, { toggleIfBranch: false });
      }
    });

    /* Main Panel Delegated Clicks (Directory Cards, Slider Controls, Section Tabs) */
    els.mainPanel.addEventListener('click', function (e) {
      const openNodeBtn = e.target.closest('[data-open-node]');
      if (openNodeBtn) {
        selectNode(openNodeBtn.getAttribute('data-open-node'), { toggleIfBranch: false });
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
      selectNode(id, { toggleIfBranch: false });
    });

    /* Close open dropdowns on outside click */
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.header-search-wrap')) {
        els.globalSearchDropdown.classList.remove('open');
      }
      if (!e.target.closest('.page-tree-node') && state.openTreeDropdownLevel !== null) {
        state.openTreeDropdownLevel = null;
        renderPageTree();
      }
    });

    /* Keyboard navigation for slider & Esc */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        els.globalSearchDropdown.classList.remove('open');
        if (state.openTreeDropdownLevel !== null) {
          state.openTreeDropdownLevel = null;
          renderPageTree();
        }
        return;
      }

      const sel = getNode(state.selectedNodeId);
      if (
        sel &&
        sel.isLeaf &&
        document.activeElement.tagName !== 'INPUT'
      ) {
        if (e.key === 'ArrowRight') {
          state.activeSlideIndex = (state.activeSlideIndex + 1) % 3;
          renderMainPanel();
        } else if (e.key === 'ArrowLeft') {
          state.activeSlideIndex = (state.activeSlideIndex + 2) % 3;
          renderMainPanel();
        }
      }
    });
  }

  /* ========================================================================
     8. Initialization
     ======================================================================== */

  function findDefaultStartupLeaf(treeData) {
    /* Open a flagship 7-level vehicle (e.g., Volkswagen Golf 1.6 TDI) by default so all 7 levels show immediately */
    const preferred = treeData.leafList.find(function (leaf) {
      return (
        leaf.searchText.includes('volkswagen') &&
        leaf.searchText.includes('golf') &&
        leaf.searchText.includes('1.6 tdi')
      );
    });
    return preferred || treeData.leafList[0] || treeData.root;
  }

  async function init() {
    bindEvents();
    try {
      const treeData = await XmlLoader.loadVasitaXmlTree();
      state.treeData = treeData;

      const catCount = treeData.root.children.length;
      const totalLeaves = treeData.leafList.length;
      els.catalogSummaryBadge.textContent =
        catCount + ' Kategori · ' + formatNumber(totalLeaves) + ' Versiyon';

      const initialNode = findDefaultStartupLeaf(treeData);
      selectNode(initialNode.id, { toggleIfBranch: false, scrollToTop: false });
    } catch (err) {
      els.mainPanel.innerHTML =
        '<section class="directory-header"><h1 class="directory-title">XML Yükleme Hatası</h1><p class="directory-desc">' +
        esc(err && err.message ? err.message : 'vasita-liste.xml okunamadı.') +
        '</p></section>';
    }
  }

  init();
})();
