/* Run before mounting the UI. Restore only a missing, verified selection.
 * Never replace an existing choice or infer an owner from list order. */
(function (global) {
  'use strict';
  var active = 'fluxh_peptide_active_person_v1';
  var people = 'fluxh_peptide_people_v1';
  function restore(storage, db) {
    if (storage.getItem(active) !== null) return Promise.resolve('present');
    return new Promise(function (resolve, reject) {
      var tx = db.transaction('kv', 'readonly');
      var request = tx.objectStore('kv').get(active);
      tx.onabort = function () { reject(tx.error || new Error('Selection read aborted')); };
      tx.oncomplete = function () {
        try {
          if (storage.getItem(active) !== null) return resolve('present');
          if (request.result == null) return resolve('absent');
          var selected = JSON.parse(request.result);
          var members = JSON.parse(storage.getItem(people) || '[]');
          if (typeof selected !== 'string' || !selected.trim() || !Array.isArray(members) ||
              members.filter(function (entry) { return entry && entry.id === selected; }).length !== 1) {
            return resolve('unmatched');
          }
          storage.setItem(active, JSON.stringify(selected));
          resolve('restored');
        } catch (err) { reject(err); }
      };
    });
  }
  global.FluxRestoreSelection = restore;
})(typeof window !== 'undefined' ? window : globalThis);

/* Optional startup hook for an existing installation. No database is created. */
window.FluxRestoreBeforeMount = async function () {
  var storage = window.localStorage;
  if (storage.getItem('fluxh_peptide_active_person_v1') !== null) return 'present';
  if (!storage.getItem('fluxh_peptide_people_v1')) return 'absent';
  var db = await new Promise(function (resolve, reject) {
    var open = indexedDB.open('FLUXHealth_backup');
    var missing = false;
    open.onupgradeneeded = function () { missing = true; open.transaction.abort(); };
    open.onerror = function () { if (missing) resolve(null); else reject(open.error); };
    open.onsuccess = function () { resolve(open.result); };
  });
  if (!db) return 'absent';
  try {
    return await window.FluxRestoreSelection(storage, db);
  } finally {
    db.close();
  }
};
