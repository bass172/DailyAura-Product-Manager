import test from 'node:test';
import assert from 'node:assert/strict';
import { validateFirestoreProductIds, createCompleteSyncBackup, buildPublicProduct, assertNoPrivateCostFields } from '../sync-safety.js';

test('Firestore product IDs reject slashes, reserved IDs, empty and duplicate IDs', () => {
  for (const id of ['a/b', '.', '..', '__reserved__', '']) assert.throws(() => validateFirestoreProductIds([{id}]));
  assert.throws(() => validateFirestoreProductIds([{id:'same'},{id:'same'}]), /Duplicate/);
  assert.equal(validateFirestoreProductIds([{id:'SKU-001'},{id:'SKU-002'}]), true);
});

test('complete pre-sync backup preserves every local catalogue collection', () => {
  const source={products:[{id:'p',cost:5}],categories:[{name:'Care'}],brands:['B'],subcategoryImages:{Care:'img'},brandImages:{B:'img'},priceLists:[{id:'l'}]};
  const backup=createCompleteSyncBackup(source);
  for (const key of Object.keys(source)) assert.deepEqual(backup[key],source[key]);
  assert.equal(backup.version,2);
});

test('public projection omits cost while retaining public product and variant fields', () => {
  const product={id:'p',name:'Soap',brand:'B',mrp:20,sale:15,cost:8,image:'x',variants:[{label:'Large',mrp:30,sale:25,cost:12,image:'y'}]};
  const projected=buildPublicProduct(product,()=> 'Published');
  assertNoPrivateCostFields([projected]);
  assert.equal(projected.variants[0].sale,25);
  assert.equal('cost' in projected.variants[0],false);
});

test('public projection excludes unpublished products', () => {
  assert.equal(buildPublicProduct({id:'p'},()=> 'Unpublished'),null);
});
