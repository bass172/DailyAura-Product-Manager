// IndexedDB foundation for offline-first product manager data.
// This module is intentionally independent of React so it can be integrated incrementally.
const DB_NAME = 'DailyAuraOffline';
const DB_VERSION = 1;
const STORES = ['products', 'categories', 'brands', 'pendingChanges', 'metadata'];
let dbPromise;

export function openOfflineDB() {
  if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB is not supported in this browser.'));
  if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      STORES.forEach(name => { if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: 'id' }); });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open offline database.'));
  });
  return dbPromise;
}

export async function offlineGetAll(storeName) {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

export async function offlinePut(storeName, value) {
  if (!value || value.id === undefined || value.id === null) throw new Error('Offline records require an id.');
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, 'readwrite').objectStore(storeName).put(value);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function offlinePutMany(storeName, values) {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    values.forEach(value => { if (value?.id !== undefined && value?.id !== null) store.put(value); });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Offline write aborted.'));
  });
}

export async function offlineDelete(storeName, id) {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, 'readwrite').objectStore(storeName).delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export async function offlineGet(storeName, id) {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, 'readonly').objectStore(storeName).get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

export async function offlineReplaceAll(storeName, values) {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.clear();
    values.forEach(value => { if (value?.id !== undefined && value?.id !== null) store.put(value); });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Offline replacement aborted.'));
  });
}

// Reconcile boot data safely: localStorage is the synchronous, write-through snapshot.
// IndexedDB may lag behind if the queued write was interrupted during shutdown.
export function reconcileSnapshot(localValue, indexedValue, fallbackValue) {
  if (Array.isArray(localValue)) return localValue;
  if (Array.isArray(indexedValue) && indexedValue.length > 0) return indexedValue;
  return fallbackValue;
}
