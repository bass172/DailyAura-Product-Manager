import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleProducts } from '../sample-products.js';

test('sample catalogue has unique stable IDs and valid product pricing',()=>{
  assert.ok(sampleProducts.length>=10);
  const ids=sampleProducts.map(p=>p.id);
  assert.equal(new Set(ids).size,ids.length);
  for(const p of sampleProducts){
    assert.ok(p.id.startsWith('QA-DA-'));
    assert.ok(p.name&&p.brand&&p.category&&p.subcategory);
    assert.ok(Number.isFinite(p.mrp)&&Number.isFinite(p.sale)&&Number.isFinite(p.cost));
    assert.ok(p.mrp>=p.sale&&p.sale>=0&&p.cost>=0);
    for(const v of p.variants){
      assert.ok(v.label);
      assert.ok(v.mrp>=v.sale&&v.sale>=0&&v.cost>=0);
    }
  }
});

test('sample catalogue deliberately covers image, variant and availability cases',()=>{
  assert.ok(sampleProducts.some(p=>p.image.startsWith('data:image/svg+xml')));
  assert.ok(sampleProducts.some(p=>!p.image));
  assert.ok(sampleProducts.some(p=>p.variants.length===0));
  assert.ok(sampleProducts.some(p=>p.variants.length>=3));
  assert.ok(sampleProducts.some(p=>p.outOfStock));
  assert.ok(sampleProducts.some(p=>p.clearingOut));
});
