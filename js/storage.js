/* ==========================================================================
   OTOKATALOG — Persistent Storage Layer (IndexedDB for Images + localStorage)
   ========================================================================== */
(function () {
  'use strict';

  window.OtoKatalog = window.OtoKatalog || {};

  const DB_NAME = 'OtoKatalogMediaDB';
  const DB_VERSION = 1;
  const STORE_IMAGES = 'vehicleImages';

  const CUSTOM_VEHICLES_KEY = 'otokatalog_custom_vehicles_v1';
  const CUSTOM_ISSUES_KEY = 'otokatalog_custom_issues_v1';

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB desteklenmiyor'));
        return;
      }
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (event) {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_IMAGES)) {
          db.createObjectStore(STORE_IMAGES, { keyPath: 'vehicleId' });
        }
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error || new Error('IndexedDB açılamadı'));
      };
    });
    return dbPromise;
  }

  async function getVehicleImages(vehicleId) {
    try {
      const db = await openDB();
      return await new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_IMAGES, 'readonly');
        const store = tx.objectStore(STORE_IMAGES);
        const req = store.get(vehicleId);
        req.onsuccess = function () {
          resolve(req.result ? req.result.images || [] : []);
        };
        req.onerror = function () {
          reject(req.error);
        };
      });
    } catch (e) {
      try {
        const raw = localStorage.getItem('otokatalog_img_' + vehicleId);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    }
  }

  async function saveVehicleImages(vehicleId, images) {
    try {
      const db = await openDB();
      return await new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_IMAGES, 'readwrite');
        const store = tx.objectStore(STORE_IMAGES);
        store.put({ vehicleId: vehicleId, images: images });
        tx.oncomplete = function () {
          resolve(true);
        };
        tx.onerror = function () {
          reject(tx.error);
        };
      });
    } catch (e) {
      try {
        localStorage.setItem('otokatalog_img_' + vehicleId, JSON.stringify(images));
        return true;
      } catch (_) {
        return false;
      }
    }
  }

  async function getAllImageCounts() {
    const counts = {};
    try {
      const db = await openDB();
      return await new Promise(function (resolve) {
        const tx = db.transaction(STORE_IMAGES, 'readonly');
        const store = tx.objectStore(STORE_IMAGES);
        const req = store.getAll();
        req.onsuccess = function () {
          const rows = req.result || [];
          rows.forEach(function (row) {
            if (row && row.vehicleId && Array.isArray(row.images) && row.images.length > 0) {
              counts[row.vehicleId] = row.images.length;
            }
          });
          resolve(counts);
        };
        req.onerror = function () {
          resolve(counts);
        };
      });
    } catch (_) {
      return counts;
    }
  }

  function readFileAsDataURL(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        resolve(reader.result);
      };
      reader.onerror = function () {
        reject(new Error('Dosya okunamadı'));
      };
      reader.readAsDataURL(file);
    });
  }

  /* Custom User-Added Vehicles */
  function loadCustomVehicles() {
    try {
      const raw = localStorage.getItem(CUSTOM_VEHICLES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomVehicle(entry) {
    const list = loadCustomVehicles();
    list.push(entry);
    try {
      localStorage.setItem(CUSTOM_VEHICLES_KEY, JSON.stringify(list));
    } catch (_) {}
    return list;
  }

  /* Custom User-Added Chronic / User Issues per vehicleId */
  function loadCustomIssuesMap() {
    try {
      const raw = localStorage.getItem(CUSTOM_ISSUES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function addCustomIssue(vehicleId, bucket, issueObj) {
    const map = loadCustomIssuesMap();
    if (!map[vehicleId]) {
      map[vehicleId] = { chronic: [], userIssues: [] };
    }
    map[vehicleId][bucket].push(issueObj);
    try {
      localStorage.setItem(CUSTOM_ISSUES_KEY, JSON.stringify(map));
    } catch (_) {}
    return map[vehicleId];
  }

  window.OtoKatalog.Storage = {
    getVehicleImages: getVehicleImages,
    saveVehicleImages: saveVehicleImages,
    getAllImageCounts: getAllImageCounts,
    readFileAsDataURL: readFileAsDataURL,
    loadCustomVehicles: loadCustomVehicles,
    saveCustomVehicle: saveCustomVehicle,
    loadCustomIssuesMap: loadCustomIssuesMap,
    addCustomIssue: addCustomIssue
  };
})();
