(function () {
  'use strict';
  window.OtoKatalog = window.OtoKatalog || {};

  const CATEGORY_ORDER = [
    'otomobil',
    'suv-pickup',
    'elektrikli',
    'minivan-panelvan',
    'klasik'
  ];

  /* Minimalist, flat, monochrome technical line blueprints (NO gradients, NO neon, NO complex patterns) */
  const BLUEPRINTS = {
    sedan:
      '<svg class="slider-blueprint-svg" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="98" x2="300" y2="98" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M46 76 L58 54 L106 46 L142 28 L216 28 L252 48 L278 55 L282 76 L264 76" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M112 46 L144 33 L210 33 L239 48 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="176" y1="33" x2="176" y2="74" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="106" y1="76" x2="218" y2="76" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="9" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle cx="240" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="240" cy="78" r="9" stroke="currentColor" stroke-width="1.4"/>' +
      '</svg>',
    suv:
      '<svg class="slider-blueprint-svg" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="100" x2="300" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M42 75 L46 46 L104 42 L124 22 L254 22 L270 46 L278 75 L262 75" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M114 42 L130 28 L244 28 L256 44 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="174" y1="28" x2="174" y2="74" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="220" y1="28" x2="220" y2="44" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="108" y1="75" x2="214" y2="75" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="21" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="10" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle cx="238" cy="78" r="21" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="238" cy="78" r="10" stroke="currentColor" stroke-width="1.4"/>' +
      '</svg>',
    electric:
      '<svg class="slider-blueprint-svg" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="98" x2="300" y2="98" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M46 76 L56 50 L108 42 L146 24 L228 24 L268 46 L280 76 L262 76" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M116 42 L148 29 L222 29 L252 44 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<rect x="116" y="70" width="90" height="8" rx="2" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M163 44 L156 56 L163 56 L159 66 L169 53 L162 53 Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<circle cx="86" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="86" cy="78" r="8" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle cx="238" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="238" cy="78" r="8" stroke="currentColor" stroke-width="1.4"/>' +
      '</svg>',
    van:
      '<svg class="slider-blueprint-svg" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="100" x2="300" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M44 77 L48 52 L84 44 L106 20 L272 20 L278 77 L260 77" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M94 44 L112 26 L156 26 L156 44 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<rect x="166" y="26" width="96" height="18" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="160" y1="26" x2="160" y2="75" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="106" y1="77" x2="216" y2="77" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="79" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="79" r="9" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle cx="238" cy="79" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="238" cy="79" r="9" stroke="currentColor" stroke-width="1.4"/>' +
      '</svg>',
    classic:
      '<svg class="slider-blueprint-svg" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="98" x2="300" y2="98" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M40 76 L44 54 L108 52 L126 30 L218 30 L236 52 L280 54 L282 76 L262 76" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M116 52 L131 35 L213 35 L228 52 Z" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="172" y1="35" x2="172" y2="76" stroke="currentColor" stroke-width="1.4"/>' +
      '<line x1="106" y1="76" x2="218" y2="76" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="84" cy="78" r="7" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle cx="240" cy="78" r="19" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="240" cy="78" r="7" stroke="currentColor" stroke-width="1.4"/>' +
      '</svg>'
  };

  function buildCatalog() {
    const raw = window.OtoKatalog.RawCategories || {};
    const categories = [];
    CATEGORY_ORDER.forEach(function (catId) {
      if (raw[catId]) {
        categories.push(JSON.parse(JSON.stringify(raw[catId])));
      }
    });

    /* Merge user-created custom vehicles from localStorage */
    const customVehicles = window.OtoKatalog.Storage.loadCustomVehicles();
    customVehicles.forEach(function (item) {
      const cat = categories.find(function (c) { return c.id === item.categoryId; });
      if (!cat) return;

      let brand = cat.brands.find(function (b) {
        return b.name.toLocaleLowerCase('tr') === item.brandName.toLocaleLowerCase('tr');
      });
      if (!brand) {
        brand = {
          id: 'custom-brand-' + item.id,
          name: item.brandName,
          origin: item.brandOrigin || 'Özel Kayıt',
          models: []
        };
        cat.brands.push(brand);
      }

      let model = brand.models.find(function (m) {
        return m.name.toLocaleLowerCase('tr') === item.modelName.toLocaleLowerCase('tr');
      });
      if (!model) {
        model = {
          id: 'custom-model-' + item.id,
          name: item.modelName,
          subgroups: []
        };
        brand.models.push(model);
      }

      model.subgroups.push(item.subgroup);
    });

    /* Merge custom chronic & user issues */
    const customIssuesMap = window.OtoKatalog.Storage.loadCustomIssuesMap();
    categories.forEach(function (cat) {
      cat.brands.forEach(function (brand) {
        brand.models.forEach(function (model) {
          model.subgroups.forEach(function (sub) {
            const extra = customIssuesMap[sub.id];
            if (extra) {
              if (Array.isArray(extra.chronic) && extra.chronic.length) {
                sub.chronicIssues = sub.chronicIssues.concat(extra.chronic);
              }
              if (Array.isArray(extra.userIssues) && extra.userIssues.length) {
                sub.userIssues = sub.userIssues.concat(extra.userIssues);
              }
            }
          });
        });
      });
    });

    return categories;
  }

  window.OtoKatalog.Blueprints = BLUEPRINTS;
  window.OtoKatalog.buildCatalog = buildCatalog;
})();
