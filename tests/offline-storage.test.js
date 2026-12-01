import test from 'node:test';
import assert from 'node:assert/strict';
import { indexedDB } from 'fake-indexeddb';
globalThis.window = { indexedDB };
globalThis.indexedDB = indexedDB;
const { offlineGetAll, offlinePut, offlineGet, offlineReplaceAll, offlineDelete } = await import('../offline-storage.js');

test('replace-all writes complete records and removes stale records', async () => {
  await offlineReplaceAll('products', [{id:'a',name:'Alpha',sale:10},{id:'b',name:'Beta',sale:20}]);
  assert.deepEqual(await offlineGetAll('products'), [{id:'a',name:'Alpha',sale:10},{id:'b',name:'Beta',sale:20}]);
  await offlineReplaceAll('products', [{id:'a',name:'Alpha Updated',sale:12}]);
  assert.deepEqual(await offlineGetAll('products'), [{id:'a',name:'Alpha Updated',sale:12}]);
});

test('metadata backup can be written and read back intact', async () => {
  const backup={id:'pre-sync-backup',createdAt:'2026-12-01T00:00:00Z',products:[{id:'p1',name:'Saved Product',sale:9}],categories:[{name:'Care',subs:[]}],brands:['Example']};
  await offlinePut('metadata',backup);
  assert.deepEqual(await offlineGet('metadata','pre-sync-backup'),backup);
});

test('delete removes only requested product record', async () => {
  await offlineReplaceAll('products', [{id:'x',name:'X'},{id:'y',name:'Y'}]);
  await offlineDelete('products','x');
  assert.deepEqual(await offlineGetAll('products'),[{id:'y',name:'Y'}]);
});
