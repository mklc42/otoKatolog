/* ==========================================================================
   OTOKATALOG — Main Application Controller
   ========================================================================== */
(function () {
  'use strict';

  const Storage = window.OtoKatalog.Storage;
  const Blueprints = window.OtoKatalog.Blueprints;

  const state = {
    catalog: [],
    activeCategoryId: 'otomobil',
    activeBrandId: null,
    activeModelId: null,
    activeSubgroupId: null,
    viewMode: 'detail', // 'detail' | 'overview'
    activeSectionTab: 'all', // 'all' | 'chronic' | 'specs' | 'factory' | 'user'
    sidebarFilter: '',
    expandedBrands: new Set(),
    expandedModels: new Set(),
    imageCounts: {},
    currentImages: [],
    activeSlideIndex: 0
  };

  /* DOM References */
  const els = {
    categoryTabs: document.getElementById('categoryTabs'),
    sidebar: document.getElementById('sidebar'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebarCategoryTitle: document.getElementById('sidebarCategoryTitle'),
    showCategoryOverviewBtn: document.getElementById('showCategoryOverviewBtn'),
    sidebarFilterInput: document.getElementById('sidebarFilterInput'),
    brandTree: document.getElementById('brandTree'),
    mainPanel: document.getElementById('mainPanel'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    globalSearchClear: document.getElementById('globalSearchClear'),
    globalSearchDropdown: document.getElementById('globalSearchDropdown'),
    sliderFileInput: document.getElementById('sliderFileInput'),
    openAddVehicleBtn: document.getElementById('openAddVehicleBtn'),
    addVehicleModal: document.getElementById('addVehicleModal'),
    addVehicleForm: document.getElementById('addVehicleForm'),
    addImageUrlModal: document.getElementById('addImageUrlModal'),
    addImageUrlForm: document.getElementById('addImageUrlForm'),
    addIssueModal: document.getElementById('addIssueModal'),
    addIssueForm: document.getElementById('addIssueForm'),
    lightboxModal: document.getElementById('lightboxModal'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxTitle: document.getElementById('lightboxTitle'),
    toast: document.getElementById('toast')
  };

  /* Helpers */
  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('visible');
    }, 2800);
  }

  function countSubgroupsInCategory(cat) {
    let total = 0;
    cat.brands.forEach(function (b) {
      b.models.forEach(function (m) {
        total += m.subgroups.length;
      });
    });
    return total;
  }

  function countSubgroupsInBrand(brand) {
    let total = 0;
    brand.models.forEach(function (m) {
      total += m.subgroups.length;
    });
    return total;
  }

  function getCategory(catId) {
    return state.catalog.find(function (c) { return c.id === catId; }) || state.catalog[0];
  }

  function findVehicleContext(subgroupId) {
    for (let i = 0; i < state.catalog.length; i++) {
      const cat = state.catalog[i];
      for (let j = 0; j < cat.brands.length; j++) {
        const brand = cat.brands[j];
        for (let k = 0; k < brand.models.length; k++) {
          const model = brand.models[k];
          for (let s = 0; s < model.subgroups.length; s++) {
            const sub = model.subgroups[s];
            if (sub.id === subgroupId) {
              return { category: cat, brand: brand, model: model, subgroup: sub };
            }
          }
        }
      }
    }
    return null;
  }

  function getFirstVehicleInCategory(cat) {
    if (!cat || !cat.brands.length) return null;
    for (let i = 0; i < cat.brands.length; i++) {
      const b = cat.brands[i];
      for (let j = 0; j < b.models.length; j++) {
        const m = b.models[j];
        if (m.subgroups.length) {
          return { category: cat, brand: b, model: m, subgroup: m.subgroups[0] };
        }
      }
    }
    return null;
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
     Rendering: Category Bar & Sidebar Tree
     ======================================================================== */

  function renderCategoryBar() {
    els.categoryTabs.innerHTML = state.catalog
      .map(function (cat) {
        const active = cat.id === state.activeCategoryId ? ' active' : '';
        const count = countSubgroupsInCategory(cat);
        return (
          '<button type="button" class="category-tab' + active + '" data-cat-id="' + esc(cat.id) + '">' +
          '<span>' + esc(cat.shortName) + '</span>' +
          '<span class="category-count">' + count + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderSidebar() {
    const cat = getCategory(state.activeCategoryId);
    if (!cat) return;

    els.sidebarCategoryTitle.textContent = cat.name + ' (' + cat.brands.length + ' Marka)';
    const filter = state.sidebarFilter.trim().toLocaleLowerCase('tr');

    let html = '';
    cat.brands.forEach(function (brand) {
      const brandMatches = !filter || brand.name.toLocaleLowerCase('tr').includes(filter);
      const matchingModels = [];

      brand.models.forEach(function (model) {
        const modelMatches = brandMatches || model.name.toLocaleLowerCase('tr').includes(filter);
        const matchingSubs = model.subgroups.filter(function (sub) {
          if (modelMatches) return true;
          return (
            sub.name.toLocaleLowerCase('tr').includes(filter) ||
            (sub.fuel && sub.fuel.toLocaleLowerCase('tr').includes(filter))
          );
        });
        if (matchingSubs.length > 0) {
          matchingModels.push({ model: model, subgroups: matchingSubs });
        }
      });

      if (matchingModels.length === 0) return;

      const isBrandExpanded = Boolean(filter) || state.expandedBrands.has(brand.id);
      const brandTotal = countSubgroupsInBrand(brand);

      html +=
        '<div class="tree-brand' + (isBrandExpanded ? ' expanded' : '') + '">' +
        '<button type="button" class="tree-brand-btn" data-toggle-brand="' + esc(brand.id) + '">' +
        '<span class="tree-brand-left">' +
        '<svg class="tree-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        '<span>' + esc(brand.name) + '</span>' +
        '</span>' +
        '<span class="tree-badge">' + brandTotal + '</span>' +
        '</button>' +
        '<div class="tree-models">';

      matchingModels.forEach(function (entry) {
        const model = entry.model;
        const isModelExpanded = Boolean(filter) || state.expandedModels.has(model.id);

        html +=
          '<div class="tree-model' + (isModelExpanded ? ' expanded' : '') + '">' +
          '<button type="button" class="tree-model-btn" data-toggle-model="' + esc(model.id) + '">' +
          '<span class="tree-brand-left">' +
          '<svg class="tree-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
          '<span>' + esc(model.name) + '</span>' +
          '</span>' +
          '<span class="tree-badge">' + entry.subgroups.length + '</span>' +
          '</button>' +
          '<div class="tree-subgroups">';

        entry.subgroups.forEach(function (sub) {
          const isActive = state.viewMode === 'detail' && state.activeSubgroupId === sub.id;
          const photoCount = state.imageCounts[sub.id] || 0;
          html +=
            '<button type="button" class="tree-subgroup-btn' + (isActive ? ' active' : '') + '" data-select-subgroup="' + esc(sub.id) + '">' +
            '<span class="tree-subgroup-name">' + esc(sub.name) + '</span>' +
            '<span class="tree-subgroup-meta">' +
            '<span>' + esc(sub.years) + '</span>' +
            '<span>·</span>' +
            '<span>' + esc(sub.powerSummary) + '</span>' +
            (photoCount > 0 ? '<span class="tree-photo-dot" title="' + photoCount + ' görsel yüklü"></span>' : '') +
            '</span>' +
            '</button>';
        });

        html += '</div></div>';
      });

      html += '</div></div>';
    });

    if (!html) {
      html = '<div class="search-empty">Bu filtreye uygun marka veya model bulunamadı.</div>';
    }

    els.brandTree.innerHTML = html;
  }

  /* ========================================================================
     Rendering: Category Overview Directory
     ======================================================================== */

  function renderCategoryOverview() {
    const cat = getCategory(state.activeCategoryId);
    if (!cat) return;

    let modelCount = 0;
    let subCount = 0;
    cat.brands.forEach(function (b) {
      modelCount += b.models.length;
      b.models.forEach(function (m) {
        subCount += m.subgroups.length;
      });
    });

    let html =
      '<nav class="breadcrumb" aria-label="Konum">' +
      '<span class="breadcrumb-current">' + esc(cat.name) + '</span>' +
      '<span class="breadcrumb-sep">/</span>' +
      '<span>Tüm Marka ve Alt Modeller</span>' +
      '</nav>' +
      '<section class="overview-header">' +
      '<h1 class="overview-title">' + esc(cat.name) + ' Kataloğu</h1>' +
      '<p class="overview-desc">' + esc(cat.description) + '</p>' +
      '<div class="overview-stats">' +
      '<span class="overview-stat"><strong>' + cat.brands.length + '</strong> Marka</span>' +
      '<span class="overview-stat"><strong>' + modelCount + '</strong> Model Ailesi</span>' +
      '<span class="overview-stat"><strong>' + subCount + '</strong> Detaylı Alt Grup Dosyası</span>' +
      '</div>' +
      '</section>' +
      '<div class="brand-directory-grid">';

    cat.brands.forEach(function (brand) {
      html +=
        '<article class="brand-card">' +
        '<div class="brand-card-header">' +
        '<h2 class="brand-card-title">' + esc(brand.name) + '</h2>' +
        '<span class="brand-card-origin">' + esc(brand.origin) + '</span>' +
        '</div>' +
        '<div class="brand-card-body">';

      brand.models.forEach(function (model) {
        html +=
          '<div class="brand-model-block">' +
          '<div class="brand-model-name">' + esc(model.name) + '</div>' +
          '<div class="brand-subgroup-list">';

        model.subgroups.forEach(function (sub) {
          html +=
            '<button type="button" class="brand-subgroup-row" data-select-subgroup="' + esc(sub.id) + '">' +
            '<span class="brand-subgroup-row-title">' + esc(sub.name) + '</span>' +
            '<span class="brand-subgroup-row-sub">' + esc(sub.powerSummary) + '</span>' +
            '</button>';
        });

        html += '</div></div>';
      });

      html += '</div></article>';
    });

    html += '</div>';
    els.mainPanel.innerHTML = html;
  }

  /* ========================================================================
     Rendering: Vehicle Dossier (Slider + 4 Structured Technical Sections)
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

  function renderSliderHtml(ctx) {
    const imgs = state.currentImages;
    const total = imgs.length;
    const blueprint = Blueprints[ctx.category.blueprintType] || Blueprints.sedan;

    let stageInner = '';
    let captionBar = '';
    let thumbsHtml = '';

    if (total === 0) {
      stageInner =
        '<div class="slider-empty">' +
        blueprint +
        '<h3 class="slider-empty-title">Bu araç için henüz görsel yüklenmedi</h3>' +
        '<p class="slider-empty-desc">Dış görünüm, iç kokpit, motor bölmesi veya ekspertiz fotoğraflarını buraya sürükleyip bırakabilir ya da bilgisayarınızdan seçerek slider oluşturabilirsiniz. Yüklenen görseller tarayıcınızda bu araca özel olarak saklanır.</p>' +
        '<div class="slider-empty-actions">' +
        '<button type="button" class="btn btn-primary" data-trigger-upload>' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>' +
        '<span>Bilgisayardan Görsel Yükle</span>' +
        '</button>' +
        '<button type="button" class="btn" data-open-url-modal>URL ile Ekle</button>' +
        '</div>' +
        '</div>';
    } else {
      if (state.activeSlideIndex >= total) state.activeSlideIndex = total - 1;
      if (state.activeSlideIndex < 0) state.activeSlideIndex = 0;
      const current = imgs[state.activeSlideIndex];

      stageInner =
        '<button type="button" class="slider-nav-btn slider-nav-prev" data-slide-prev aria-label="Önceki görsel"' + (total <= 1 ? ' disabled' : '') + '>' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
        '</button>' +
        '<img class="slider-image" src="' + esc(current.src) + '" alt="' + esc(current.caption || ctx.subgroup.name) + '" data-open-lightbox style="cursor: zoom-in;">' +
        '<button type="button" class="slider-nav-btn slider-nav-next" data-slide-next aria-label="Sonraki görsel"' + (total <= 1 ? ' disabled' : '') + '>' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        '</button>';

      captionBar =
        '<div class="slider-caption-bar">' +
        '<input type="text" id="activeCaptionInput" class="slider-caption-input" value="' + esc(current.caption || '') + '" placeholder="Bu görsel için açıklama notu ekleyin (ör. Ön görünüm, 85.000 km)...">' +
        '<div class="slider-slide-actions">' +
        '<button type="button" class="btn btn-sm" data-move-slide="-1" title="Sola taşı"' + (state.activeSlideIndex === 0 ? ' disabled' : '') + '>←</button>' +
        '<button type="button" class="btn btn-sm" data-move-slide="1" title="Sağa taşı"' + (state.activeSlideIndex === total - 1 ? ' disabled' : '') + '>→</button>' +
        '<button type="button" class="btn btn-sm" data-open-lightbox>Büyüt</button>' +
        '<button type="button" class="btn btn-sm btn-danger-outline" data-delete-slide>Sil</button>' +
        '</div>' +
        '</div>';

      thumbsHtml =
        '<div class="slider-thumbs">' +
        imgs
          .map(function (img, idx) {
            return (
              '<button type="button" class="thumb-btn' + (idx === state.activeSlideIndex ? ' active' : '') + '" data-slide-index="' + idx + '" aria-label="Görsel ' + (idx + 1) + '">' +
              '<img src="' + esc(img.src) + '" alt="' + esc(img.caption || 'Görsel ' + (idx + 1)) + '">' +
              '</button>'
            );
          })
          .join('') +
        '<button type="button" class="thumb-add-btn" data-trigger-upload>' +
        '<span>+ Ekle</span>' +
        '</button>' +
        '</div>';
    }

    return (
      '<section class="slider-card" aria-label="Araç Görsel Galerisi">' +
      '<div class="slider-toolbar">' +
      '<div class="slider-toolbar-left">' +
      '<h2 class="slider-title">Araç Görsel Galerisi (Slider)</h2>' +
      '<span class="slider-counter">' + (total > 0 ? (state.activeSlideIndex + 1) + ' / ' + total : '0 Görsel') + '</span>' +
      '</div>' +
      '<div class="slider-toolbar-actions">' +
      '<button type="button" class="btn btn-sm btn-primary" data-trigger-upload>' +
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
      '<span>Görsel Yükle</span>' +
      '</button>' +
      '<button type="button" class="btn btn-sm" data-open-url-modal>URL Ekle</button>' +
      '</div>' +
      '</div>' +
      '<div id="sliderStage" class="slider-stage">' + stageInner + '</div>' +
      captionBar +
      thumbsHtml +
      '</section>'
    );
  }

  function renderVehicleDossier() {
    const ctx = findVehicleContext(state.activeSubgroupId);
    if (!ctx) {
      renderCategoryOverview();
      return;
    }

    const sub = ctx.subgroup;
    const risk = riskLabel(sub.chronicRisk);
    const tab = state.activeSectionTab;

    const chronicCount = sub.chronicIssues.length;
    const userIssuesCount = sub.userIssues.length;

    let html =
      '<nav class="breadcrumb" aria-label="Konum">' +
      '<button type="button" class="breadcrumb-link" data-open-overview>' + esc(ctx.category.name) + '</button>' +
      '<span class="breadcrumb-sep">/</span>' +
      '<button type="button" class="breadcrumb-link" data-open-overview>' + esc(ctx.brand.name) + '</button>' +
      '<span class="breadcrumb-sep">/</span>' +
      '<span>' + esc(ctx.model.name) + '</span>' +
      '<span class="breadcrumb-sep">/</span>' +
      '<span class="breadcrumb-current">' + esc(sub.name) + '</span>' +
      '</nav>';

    /* Vehicle Header & Factory KPI Strip */
    html +=
      '<section class="dossier-header-card">' +
      '<div class="dossier-top-row">' +
      '<div class="dossier-title-wrap">' +
      '<div class="dossier-kicker">' +
      '<span class="tag tag-accent">' + esc(ctx.category.shortName) + '</span>' +
      '<span class="tag">' + esc(sub.segment) + '</span>' +
      '<span class="tag">' + esc(sub.bodyType) + '</span>' +
      '<span class="tag">' + esc(sub.fuel) + '</span>' +
      '<span class="tag ' + risk.cls + '">' + risk.text + '</span>' +
      '</div>' +
      '<h1 class="dossier-title">' + esc(ctx.brand.name) + ' ' + esc(sub.name) + '</h1>' +
      '<p class="dossier-summary">' + esc(sub.summary) + '</p>' +
      '</div>' +
      '<div class="tag mono">' + esc(sub.years) + '</div>' +
      '</div>' +
      '<div class="kpi-strip">' +
      '<div class="kpi-cell"><span class="kpi-label">Maks. Güç</span><span class="kpi-value">' + esc(sub.powerSummary) + '</span><span class="kpi-sub">Fabrika verisi</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Maks. Tork</span><span class="kpi-value">' + esc(sub.torqueSummary) + '</span><span class="kpi-sub">Çekiş kuvveti</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">0 - 100 km/s</span><span class="kpi-value">' + esc(sub.zeroToHundred) + '</span><span class="kpi-sub">Hızlanma</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Tüketim / Menzil</span><span class="kpi-value">' + esc(sub.consumptionSummary) + '</span><span class="kpi-sub">Karma / WLTP</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Şanzıman</span><span class="kpi-value" style="font-size:12.5px;">' + esc(sub.gearboxSummary) + '</span><span class="kpi-sub">Aktarma</span></div>' +
      '<div class="kpi-cell"><span class="kpi-label">Kayıtlı Kronik</span><span class="kpi-value">' + chronicCount + ' Madde</span><span class="kpi-sub">' + userIssuesCount + ' kullanıcı notu</span></div>' +
      '</div>' +
      '</section>';

    /* Image Slider Area */
    html += renderSliderHtml(ctx);

    /* Section Filter Tabs */
    html +=
      '<div class="section-tabs" role="tablist" aria-label="Araç Dosyası Bölümleri">' +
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
      '<p class="section-subtitle">Bu motor-şanzıman alt grubunda servis ve ekspertiz verilerine göre tekrarlayan başlıca teknik arızalar</p>' +
      '</div>' +
      '<button type="button" class="btn btn-sm" data-open-issue-modal="chronic">+ Kronik Sorun Ekle</button>' +
      '</div>' +
      '<div class="section-body">' +
      (chronicCount === 0
        ? '<p class="dossier-summary">Bu araç için kayıtlı kronik sorun bulunmuyor. Sağ üstteki düğmeden ekleyebilirsiniz.</p>'
        : '<div class="chronic-list">' +
          sub.chronicIssues
            .map(function (item) {
              const sev = severityLabel(item.severity);
              return (
                '<article class="chronic-card ' + sev.cardCls + '">' +
                '<div class="chronic-card-top">' +
                '<h3 class="chronic-title">' + esc(item.title) + '</h3>' +
                '<span class="tag ' + sev.cls + '">' + sev.text + '</span>' +
                '</div>' +
                '<div class="chronic-km">Tipik Dönem: ' + esc(item.kmRange || 'Belirtilmedi') + '</div>' +
                '<p class="chronic-detail"><strong>Belirtiler:</strong> ' + esc(item.symptoms) + '</p>' +
                '<div class="chronic-solution"><strong>Çözüm &amp; Önlem:</strong> ' + esc(item.solution) + '</div>' +
                '</article>'
              );
            })
            .join('') +
          '</div>') +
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
      renderSpecTable('Motor ve Aktarma', sub.technicalSpecs.motorAktarma) +
      renderSpecTable('Boyutlar ve Kapasite', sub.technicalSpecs.boyutKapasite) +
      renderSpecTable('Şasi, Süspansiyon ve Fren', sub.technicalSpecs.sasiFren) +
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
      '<p class="section-subtitle">Üretici onaylı performans, yakıt tüketimi / elektrik menzili, emisyon ve bakım verileri</p>' +
      '</div>' +
      '</div>' +
      '<div class="section-body">' +
      '<div class="spec-grid">' +
      renderSpecTable('Performans Değerleri', sub.factoryData.performans) +
      renderSpecTable('Tüketim / Menzil ve Şarj', sub.factoryData.tuketimMenzil) +
      renderSpecTable('Emisyon ve Periyodik Bakım', sub.factoryData.emisyonBakim) +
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
      '<p class="section-subtitle">Günlük kullanım, kabin yalıtımı, ergonomi, elektronik ve işletme maliyeti geri bildirimleri</p>' +
      '</div>' +
      '<button type="button" class="btn btn-sm" data-open-issue-modal="userIssues">+ Kullanıcı Deneyimi Ekle</button>' +
      '</div>' +
      '<div class="section-body">' +
      (userIssuesCount === 0
        ? '<p class="dossier-summary">Bu araç için kayıtlı kullanıcı deneyimi bulunmuyor.</p>'
        : '<div class="user-issues-list">' +
          sub.userIssues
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
          '</div>') +
      '</div>' +
      '</section>';

    html += '</div>';
    els.mainPanel.innerHTML = html;

    bindSliderDragAndCaption();
  }

  /* ========================================================================
     Slider Image Management (Upload, Drag-Drop, URL, Reorder, Delete)
     ======================================================================== */

  async function loadCurrentVehicleImages() {
    if (!state.activeSubgroupId) {
      state.currentImages = [];
      state.activeSlideIndex = 0;
      return;
    }
    state.currentImages = await Storage.getVehicleImages(state.activeSubgroupId);
    state.activeSlideIndex = 0;
  }

  async function persistCurrentImages() {
    if (!state.activeSubgroupId) return;
    await Storage.saveVehicleImages(state.activeSubgroupId, state.currentImages);
    state.imageCounts[state.activeSubgroupId] = state.currentImages.length;
    renderSidebar();
  }

  async function handleFilesUpload(fileList) {
    if (!state.activeSubgroupId || !fileList || !fileList.length) return;

    let addedCount = 0;
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!file.type || !file.type.startsWith('image/')) continue;
      try {
        const dataUrl = await Storage.readFileAsDataURL(file);
        const cleanName = file.name.replace(/\.[^/.]+$/, '');
        state.currentImages.push({
          id: 'img-' + Date.now() + '-' + i,
          src: dataUrl,
          caption: cleanName
        });
        addedCount++;
      } catch (_) {}
    }

    if (addedCount > 0) {
      state.activeSlideIndex = state.currentImages.length - 1;
      await persistCurrentImages();
      renderVehicleDossier();
      showToast(addedCount + ' görsel slider galerisine eklendi.');
    } else {
      showToast('Geçerli bir görsel dosyası seçilmedi.');
    }
  }

  function bindSliderDragAndCaption() {
    const stage = document.getElementById('sliderStage');
    if (stage) {
      ['dragenter', 'dragover'].forEach(function (evName) {
        stage.addEventListener(evName, function (e) {
          e.preventDefault();
          e.stopPropagation();
          stage.classList.add('drag-over');
        });
      });
      ['dragleave', 'drop'].forEach(function (evName) {
        stage.addEventListener(evName, function (e) {
          e.preventDefault();
          e.stopPropagation();
          stage.classList.remove('drag-over');
        });
      });
      stage.addEventListener('drop', function (e) {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
          handleFilesUpload(e.dataTransfer.files);
        }
      });
    }

    const captionInput = document.getElementById('activeCaptionInput');
    if (captionInput) {
      captionInput.addEventListener('change', async function () {
        const current = state.currentImages[state.activeSlideIndex];
        if (!current) return;
        current.caption = captionInput.value.trim();
        await persistCurrentImages();
        showToast('Görsel açıklaması güncellendi.');
      });
    }
  }

  /* ========================================================================
     Navigation Actions
     ======================================================================== */

  async function selectSubgroup(subgroupId) {
    const ctx = findVehicleContext(subgroupId);
    if (!ctx) return;

    state.activeCategoryId = ctx.category.id;
    state.activeBrandId = ctx.brand.id;
    state.activeModelId = ctx.model.id;
    state.activeSubgroupId = ctx.subgroup.id;
    state.viewMode = 'detail';
    state.expandedBrands.add(ctx.brand.id);
    state.expandedModels.add(ctx.model.id);

    els.sidebar.classList.remove('mobile-open');

    await loadCurrentVehicleImages();
    renderCategoryBar();
    renderSidebar();
    renderVehicleDossier();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function selectCategory(catId, openOverview) {
    const cat = getCategory(catId);
    if (!cat) return;

    state.activeCategoryId = cat.id;
    state.sidebarFilter = '';
    els.sidebarFilterInput.value = '';

    if (openOverview) {
      state.viewMode = 'overview';
      renderCategoryBar();
      renderSidebar();
      renderCategoryOverview();
      return;
    }

    const first = getFirstVehicleInCategory(cat);
    if (first) {
      await selectSubgroup(first.subgroup.id);
    } else {
      state.viewMode = 'overview';
      renderCategoryBar();
      renderSidebar();
      renderCategoryOverview();
    }
  }

  /* ========================================================================
     Global Search
     ======================================================================== */

  function runGlobalSearch(query) {
    const q = query.trim().toLocaleLowerCase('tr');
    els.globalSearchClear.classList.toggle('visible', q.length > 0);

    if (q.length < 2) {
      els.globalSearchDropdown.classList.remove('open');
      els.globalSearchDropdown.innerHTML = '';
      return;
    }

    const matches = [];
    state.catalog.forEach(function (cat) {
      cat.brands.forEach(function (brand) {
        brand.models.forEach(function (model) {
          model.subgroups.forEach(function (sub) {
            const haystack = [
              cat.name,
              brand.name,
              model.name,
              sub.name,
              sub.fuel,
              sub.gearboxSummary,
              sub.summary,
              sub.chronicIssues.map(function (c) { return c.title + ' ' + c.symptoms; }).join(' '),
              sub.userIssues.map(function (u) { return u.title; }).join(' ')
            ]
              .join(' ')
              .toLocaleLowerCase('tr');

            if (haystack.includes(q)) {
              matches.push({ cat: cat, brand: brand, model: model, sub: sub });
            }
          });
        });
      });
    });

    if (matches.length === 0) {
      els.globalSearchDropdown.innerHTML =
        '<div class="search-empty">"' + esc(query) + '" ile eşleşen araç veya kronik kayıt bulunamadı.</div>';
    } else {
      els.globalSearchDropdown.innerHTML = matches
        .slice(0, 14)
        .map(function (m) {
          return (
            '<button type="button" class="search-result-item" data-search-select="' + esc(m.sub.id) + '">' +
            '<span class="search-result-title">' + esc(m.brand.name) + ' ' + esc(m.sub.name) + '</span>' +
            '<span class="search-result-meta">' + esc(m.cat.shortName) + ' · ' + esc(m.sub.years) + ' · ' + esc(m.sub.powerSummary) + ' · ' + esc(m.sub.fuel) + '</span>' +
            '</button>'
          );
        })
        .join('');
    }
    els.globalSearchDropdown.classList.add('open');
  }

  /* ========================================================================
     Modals
     ======================================================================== */

  function openModal(modalEl) {
    modalEl.classList.add('open');
  }

  function closeModal(modalEl) {
    modalEl.classList.remove('open');
  }

  function openIssueModal(bucket) {
    document.getElementById('issueTypeInput').value = bucket;
    const isChronic = bucket === 'chronic';
    document.getElementById('addIssueModalTitle').textContent = isChronic
      ? 'Araca Yeni Kronik Sorun Ekle'
      : 'Araca Yeni Kullanıcı Sorunu Ekle';
    document.getElementById('chronicOnlyFields').style.display = isChronic ? 'grid' : 'none';
    document.getElementById('userIssueOnlyFields').style.display = isChronic ? 'none' : 'grid';
    document.getElementById('issueDescLabel').textContent = isChronic ? 'Belirtiler' : 'Kullanıcı Deneyimi / Detay';
    document.getElementById('issueSolLabel').textContent = isChronic ? 'Çözüm & Önlem Önerisi' : 'Kullanıcı Tavsiyesi';
    els.addIssueForm.reset();
    document.getElementById('issueTypeInput').value = bucket;
    openModal(els.addIssueModal);
  }

  /* ========================================================================
     Event Delegation & Bindings
     ======================================================================== */

  function bindEvents() {
    /* Mobile menu toggle */
    els.mobileMenuBtn.addEventListener('click', function () {
      els.sidebar.classList.toggle('mobile-open');
    });

    /* Category tabs */
    els.categoryTabs.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-cat-id]');
      if (!btn) return;
      selectCategory(btn.getAttribute('data-cat-id'), false);
    });

    /* Sidebar overview button */
    els.showCategoryOverviewBtn.addEventListener('click', function () {
      state.viewMode = 'overview';
      els.sidebar.classList.remove('mobile-open');
      renderSidebar();
      renderCategoryOverview();
    });

    /* Sidebar filter */
    els.sidebarFilterInput.addEventListener('input', function () {
      state.sidebarFilter = els.sidebarFilterInput.value;
      renderSidebar();
    });

    /* Sidebar tree clicks */
    els.brandTree.addEventListener('click', function (e) {
      const subBtn = e.target.closest('[data-select-subgroup]');
      if (subBtn) {
        selectSubgroup(subBtn.getAttribute('data-select-subgroup'));
        return;
      }

      const brandBtn = e.target.closest('[data-toggle-brand]');
      if (brandBtn) {
        const bId = brandBtn.getAttribute('data-toggle-brand');
        if (state.expandedBrands.has(bId)) state.expandedBrands.delete(bId);
        else state.expandedBrands.add(bId);
        renderSidebar();
        return;
      }

      const modelBtn = e.target.closest('[data-toggle-model]');
      if (modelBtn) {
        const mId = modelBtn.getAttribute('data-toggle-model');
        if (state.expandedModels.has(mId)) state.expandedModels.delete(mId);
        else state.expandedModels.add(mId);
        renderSidebar();
      }
    });

    /* Main Panel Delegated Actions */
    els.mainPanel.addEventListener('click', async function (e) {
      const subBtn = e.target.closest('[data-select-subgroup]');
      if (subBtn) {
        selectSubgroup(subBtn.getAttribute('data-select-subgroup'));
        return;
      }

      if (e.target.closest('[data-open-overview]')) {
        state.viewMode = 'overview';
        renderSidebar();
        renderCategoryOverview();
        return;
      }

      const tabBtn = e.target.closest('[data-section-tab]');
      if (tabBtn) {
        state.activeSectionTab = tabBtn.getAttribute('data-section-tab');
        renderVehicleDossier();
        return;
      }

      if (e.target.closest('[data-trigger-upload]')) {
        els.sliderFileInput.value = '';
        els.sliderFileInput.click();
        return;
      }

      if (e.target.closest('[data-open-url-modal]')) {
        els.addImageUrlForm.reset();
        openModal(els.addImageUrlModal);
        return;
      }

      if (e.target.closest('[data-slide-prev]')) {
        if (state.currentImages.length > 1) {
          state.activeSlideIndex =
            (state.activeSlideIndex - 1 + state.currentImages.length) % state.currentImages.length;
          renderVehicleDossier();
        }
        return;
      }

      if (e.target.closest('[data-slide-next]')) {
        if (state.currentImages.length > 1) {
          state.activeSlideIndex = (state.activeSlideIndex + 1) % state.currentImages.length;
          renderVehicleDossier();
        }
        return;
      }

      const thumbBtn = e.target.closest('[data-slide-index]');
      if (thumbBtn) {
        state.activeSlideIndex = Number(thumbBtn.getAttribute('data-slide-index'));
        renderVehicleDossier();
        return;
      }

      const moveBtn = e.target.closest('[data-move-slide]');
      if (moveBtn) {
        const dir = Number(moveBtn.getAttribute('data-move-slide'));
        const idx = state.activeSlideIndex;
        const target = idx + dir;
        if (target >= 0 && target < state.currentImages.length) {
          const temp = state.currentImages[idx];
          state.currentImages[idx] = state.currentImages[target];
          state.currentImages[target] = temp;
          state.activeSlideIndex = target;
          await persistCurrentImages();
          renderVehicleDossier();
        }
        return;
      }

      if (e.target.closest('[data-delete-slide]')) {
        if (state.currentImages.length > 0) {
          state.currentImages.splice(state.activeSlideIndex, 1);
          if (state.activeSlideIndex >= state.currentImages.length) {
            state.activeSlideIndex = Math.max(0, state.currentImages.length - 1);
          }
          await persistCurrentImages();
          renderVehicleDossier();
          showToast('Görsel galeriden silindi.');
        }
        return;
      }

      if (e.target.closest('[data-open-lightbox]')) {
        const current = state.currentImages[state.activeSlideIndex];
        if (current) {
          els.lightboxImg.src = current.src;
          els.lightboxImg.alt = current.caption || 'Araç Görseli';
          els.lightboxTitle.textContent = current.caption || 'Araç Görseli';
          openModal(els.lightboxModal);
        }
        return;
      }

      const issueBtn = e.target.closest('[data-open-issue-modal]');
      if (issueBtn) {
        openIssueModal(issueBtn.getAttribute('data-open-issue-modal'));
      }
    });

    /* Hidden file input */
    els.sliderFileInput.addEventListener('change', function () {
      handleFilesUpload(els.sliderFileInput.files);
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
      const btn = e.target.closest('[data-search-select]');
      if (!btn) return;
      const id = btn.getAttribute('data-search-select');
      els.globalSearchDropdown.classList.remove('open');
      els.globalSearchInput.value = '';
      els.globalSearchClear.classList.remove('visible');
      selectSubgroup(id);
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.header-search-wrap')) {
        els.globalSearchDropdown.classList.remove('open');
      }
    });

    /* Keyboard arrow navigation for slider & Escape for modals */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        [els.addVehicleModal, els.addImageUrlModal, els.addIssueModal, els.lightboxModal].forEach(closeModal);
        els.globalSearchDropdown.classList.remove('open');
        return;
      }
      if (
        state.viewMode === 'detail' &&
        state.currentImages.length > 1 &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA'
      ) {
        if (e.key === 'ArrowRight') {
          state.activeSlideIndex = (state.activeSlideIndex + 1) % state.currentImages.length;
          renderVehicleDossier();
        } else if (e.key === 'ArrowLeft') {
          state.activeSlideIndex =
            (state.activeSlideIndex - 1 + state.currentImages.length) % state.currentImages.length;
          renderVehicleDossier();
        }
      }
    });

    /* Modal close buttons & backdrop click */
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-close-modal');
        const modal = document.getElementById(id);
        if (modal) closeModal(modal);
      });
    });

    [els.addVehicleModal, els.addImageUrlModal, els.addIssueModal, els.lightboxModal].forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    /* Open Add Vehicle Modal */
    els.openAddVehicleBtn.addEventListener('click', function () {
      els.addVehicleForm.reset();
      document.getElementById('vCategory').value = state.activeCategoryId;
      openModal(els.addVehicleModal);
    });

    /* Submit Add Vehicle */
    els.addVehicleForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const catId = document.getElementById('vCategory').value;
      const brandName = document.getElementById('vBrand').value.trim();
      const modelName = document.getElementById('vModel').value.trim();
      const subgroupName = document.getElementById('vSubgroup').value.trim();
      const years = document.getElementById('vYears').value.trim();
      const fuel = document.getElementById('vFuel').value.trim();
      const power = document.getElementById('vPower').value.trim();
      const torque = document.getElementById('vTorque').value.trim();
      const zeroHundred = document.getElementById('vZeroHundred').value.trim() || 'Belirtilmedi';
      const consumption = document.getElementById('vConsumption').value.trim() || 'Belirtilmedi';
      const gearbox = document.getElementById('vGearbox').value.trim() || 'Belirtilmedi';
      const risk = document.getElementById('vRisk').value;
      const summary =
        document.getElementById('vSummary').value.trim() ||
        'Kullanıcı tarafından kataloğa eklenmiş özel vasıta kaydı.';

      const uid = 'custom-sub-' + Date.now();
      const entry = {
        id: uid,
        categoryId: catId,
        brandName: brandName,
        brandOrigin: 'Özel Kayıt',
        modelName: modelName,
        subgroup: {
          id: uid,
          name: subgroupName,
          years: years,
          bodyType: 'Özel Kayıt',
          segment: 'Kullanıcı Kaydı',
          fuel: fuel,
          powerSummary: power,
          torqueSummary: torque,
          zeroToHundred: zeroHundred,
          consumptionSummary: consumption,
          gearboxSummary: gearbox,
          chronicRisk: risk,
          summary: summary,
          chronicIssues: [],
          technicalSpecs: {
            motorAktarma: [
              ['Yakıt / Sistem', fuel],
              ['Şanzıman', gearbox]
            ],
            boyutKapasite: [['Üretim Yılları', years]],
            sasiFren: [['Kayıt Türü', 'Kullanıcı Tarafından Eklendi']]
          },
          factoryData: {
            performans: [
              ['Maksimum Güç', power],
              ['Maksimum Tork', torque],
              ['0 - 100 km/s', zeroHundred]
            ],
            tuketimMenzil: [['Karma Tüketim / Menzil', consumption]],
            emisyonBakim: [['Kayıt Durumu', 'Güncellenebilir']]
          },
          userIssues: []
        }
      };

      Storage.saveCustomVehicle(entry);
      state.catalog = window.OtoKatalog.buildCatalog();
      closeModal(els.addVehicleModal);
      await selectSubgroup(uid);
      showToast(brandName + ' ' + subgroupName + ' kataloğa eklendi.');
    });

    /* Submit Add Image by URL */
    els.addImageUrlForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const url = document.getElementById('imgUrlInput').value.trim();
      const caption = document.getElementById('imgCaptionInput').value.trim();
      if (!url) return;

      state.currentImages.push({
        id: 'img-url-' + Date.now(),
        src: url,
        caption: caption
      });
      state.activeSlideIndex = state.currentImages.length - 1;
      await persistCurrentImages();
      closeModal(els.addImageUrlModal);
      renderVehicleDossier();
      showToast('Görsel URL üzerinden slider’a eklendi.');
    });

    /* Submit Add Chronic or User Issue */
    els.addIssueForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.activeSubgroupId) return;

      const bucket = document.getElementById('issueTypeInput').value;
      const title = document.getElementById('issueTitleInput').value.trim();
      const desc = document.getElementById('issueDescInput').value.trim();
      const sol = document.getElementById('issueSolInput').value.trim();

      if (bucket === 'chronic') {
        const obj = {
          title: title,
          severity: document.getElementById('issueSeverityInput').value,
          kmRange: document.getElementById('issueKmInput').value.trim() || 'Genel Kullanım',
          symptoms: desc,
          solution: sol
        };
        Storage.addCustomIssue(state.activeSubgroupId, 'chronic', obj);
      } else {
        const obj = {
          title: title,
          category: document.getElementById('issueCategoryInput').value,
          frequency: Number(document.getElementById('issueFreqInput').value) || 50,
          description: desc,
          advice: sol
        };
        Storage.addCustomIssue(state.activeSubgroupId, 'userIssues', obj);
      }

      state.catalog = window.OtoKatalog.buildCatalog();
      closeModal(els.addIssueModal);
      renderVehicleDossier();
      showToast('Yeni kayıt araç dosyasına eklendi.');
    });
  }

  /* ========================================================================
     Initialization
     ======================================================================== */

  async function init() {
    state.catalog = window.OtoKatalog.buildCatalog();
    state.imageCounts = await Storage.getAllImageCounts();

    /* Expand first two brands of each category for easy browsing */
    state.catalog.forEach(function (cat) {
      cat.brands.slice(0, 2).forEach(function (b) {
        state.expandedBrands.add(b.id);
        b.models.forEach(function (m) {
          state.expandedModels.add(m.id);
        });
      });
    });

    bindEvents();

    const first = getFirstVehicleInCategory(state.catalog[0]);
    if (first) {
      await selectSubgroup(first.subgroup.id);
    } else {
      renderCategoryBar();
      renderSidebar();
      renderCategoryOverview();
    }
  }

  init();
})();
