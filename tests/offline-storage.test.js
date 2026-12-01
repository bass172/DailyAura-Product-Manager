import test from 'node:test';
import assert from 'node:assert/strict';
import { indexedDB } from 'fake-indexeddb';
globalThis.window = { indexedDB };
globalThis.indexedDB = indexedDB;
const { offlineGetAll, offlinePut, offlineGet, offlineReplaceAll, offlineDelete, reconcileSnapshot } = await import('../offline-storage.js');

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


test('local snapshot wins over stale IndexedDB after app restart', async () => {
  const local=[{id:'offline-new',name:'Saved while offline',sale:45}];
  const stale=[{id:'old',name:'Old catalogue'}];
  assert.deepEqual(reconcileSnapshot(local,stale,[]),local);
  await offlineReplaceAll('products',stale);
  const reopenedLocal=local;
  const reopenedIndexed=await offlineGetAll('products');
  const recovered=reconcileSnapshot(reopenedLocal,reopenedIndexed,[]);
  assert.deepEqual(recovered,local);
  await offlineReplaceAll('products',recovered);
  assert.deepEqual(await offlineGetAll('products'),local);
});

test('empty local snapshot is authoritative and does not resurrect stale IndexedDB rows', () => {
  assert.deepEqual(reconcileSnapshot([], [{id:'stale',name:'Stale row'}], [{id:'demo'}]), []);
});

test('IndexedDB is recovery fallback when local snapshot is missing', () => {
  const indexed=[{id:'saved',name:'IndexedDB saved record'}];
  assert.deepEqual(reconcileSnapshot(null,indexed,[]),indexed);
});
