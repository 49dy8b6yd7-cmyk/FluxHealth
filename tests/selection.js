/* Browser regression checks in an isolated synthetic context. */
async function verifySelection() {
  const key = 'fluxh_peptide_active_person_v1';
  const people = 'fluxh_peptide_people_v1';
  const beta = JSON.stringify('demo-beta');
  const alpha = JSON.stringify('demo-alpha');
  function check(condition) {
    if (!condition) throw Error('Selection regression');
  }
  localStorage.setItem(people, JSON.stringify([{id:'demo-alpha'}, {id:'demo-beta'}]));
  check(await FluxRestoreBeforeMount() === 'absent');
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open('FLUXHealth_backup', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('kv');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  await new Promise((resolve, reject) => {
    const tx = db.transaction('kv','readwrite');
    tx.objectStore('kv').put(beta, key);
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error);
  });
  check(await FluxRestoreBeforeMount() === 'restored');
  check(localStorage.getItem(key) === beta);
  localStorage.setItem(key, alpha);
  check(await FluxRestoreBeforeMount() === 'present');
  check(localStorage.getItem(key) === alpha);
  localStorage.removeItem(key);
  localStorage.setItem(people, JSON.stringify([{id:'demo-alpha'}]));
  check(await FluxRestoreBeforeMount() === 'unmatched');
  check(localStorage.getItem(key) === null);
  localStorage.setItem(people, JSON.stringify([{id:'demo-beta'},{id:'demo-beta'}]));
  check(await FluxRestoreBeforeMount() === 'unmatched');
  check(localStorage.getItem(key) === null);
  db.close();
  return true;
}
