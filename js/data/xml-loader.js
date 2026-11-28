/* ==========================================================================
   OTOKATALOG — 7-Level XML Loader & Tree Indexer (vasita-liste.xml)
   ========================================================================== */
(function () {
  'use strict';

  window.OtoKatalog = window.OtoKatalog || {};

  const LEVEL_META = {
    1: { tag: 'AnaKategori', label: 'Ana Kategori', short: 'Ana' },
    2: { tag: 'Kategori', label: 'Kategori', short: 'Kategori' },
    3: { tag: 'MarkaGrup', label: 'Marka / Grup', short: 'Marka' },
    4: { tag: 'ModelSeri', label: 'Model / Seri', short: 'Model' },
    5: { tag: 'MotorAltSeri', label: 'Motor / Alt Seri', short: 'Motor' },
    6: { tag: 'DonanimPaket', label: 'Donanım / Paket', short: 'Paket' },
    7: { tag: 'Versiyon', label: 'Versiyon', short: 'Versiyon' }
  };

  function slugify(str) {
    return String(str || '')
      .toLocaleLowerCase('tr')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'n';
  }

  function parseXmlText(xmlText) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    const parseErr = xmlDoc.querySelector('parsererror');
    if (parseErr) {
      throw new Error('XML ayrıştırma hatası: ' + parseErr.textContent);
    }

    const anaEl = xmlDoc.querySelector('AnaKategori');
    if (!anaEl) {
      throw new Error('vasita-liste.xml içinde AnaKategori düğümü bulunamadı.');
    }

    const nodeById = {};
    const leafList = [];
    let seq = 0;

    function walk(el, parentNode, pathNames) {
      seq += 1;
      const level = parseInt(el.getAttribute('seviye'), 10) || (parentNode ? parentNode.level + 1 : 1);
      const isLeafTag = el.tagName === 'Versiyon' || level === 7;
      const name = isLeafTag
        ? (el.textContent || '').trim()
        : (el.getAttribute('ad') || el.textContent || '').trim();

      const nextPath = pathNames.concat([name]);
      const id = 'n-' + level + '-' + seq + '-' + slugify(name).slice(0, 20);

      const node = {
        id: id,
        level: level,
        tagName: el.tagName,
        levelLabel: (LEVEL_META[level] && LEVEL_META[level].label) || ('Seviye ' + level),
        name: name,
        parentId: parentNode ? parentNode.id : null,
        pathIds: parentNode ? parentNode.pathIds.concat([id]) : [id],
        pathNames: nextPath,
        children: [],
        leafCount: 0,
        isLeaf: false
      };

      nodeById[id] = node;

      if (!isLeafTag) {
        const childEls = el.children;
        for (let i = 0; i < childEls.length; i++) {
          const childNode = walk(childEls[i], node, nextPath);
          node.children.push(childNode);
          node.leafCount += childNode.leafCount;
        }
      }

      if (node.children.length === 0) {
        node.isLeaf = true;
        node.leafCount = 1;
        node.searchText = nextPath.join(' ').toLocaleLowerCase('tr');
        leafList.push(node);
      } else {
        node.searchText = nextPath.join(' ').toLocaleLowerCase('tr');
      }

      return node;
    }

    const root = walk(anaEl, null, []);
    return {
      root: root,
      nodeById: nodeById,
      leafList: leafList,
      levelMeta: LEVEL_META,
      source: 'vasita-liste.xml'
    };
  }

  async function loadVasitaXmlTree() {
    let xmlText = null;
    try {
      const resp = await fetch('vasita-liste.xml', { cache: 'no-store' });
      if (resp.ok) {
        xmlText = await resp.text();
      }
    } catch (_) {
      /* file:// ortamında fetch CORS nedeniyle engellenirse yerleşik XML paketine düş */
    }

    if (!xmlText && window.OtoKatalog.FallbackXml) {
      xmlText = window.OtoKatalog.FallbackXml;
    }

    if (!xmlText) {
      throw new Error('vasita-liste.xml yüklenemedi.');
    }

    return parseXmlText(xmlText);
  }

  window.OtoKatalog.XmlLoader = {
    LEVEL_META: LEVEL_META,
    loadVasitaXmlTree: loadVasitaXmlTree,
    parseXmlText: parseXmlText
  };
})();
