// Safety helpers for cloud sync. Keep these pure so Node tests can exercise them.
export function validateFirestoreProductIds(products) {
  const seen = new Set();
  for (const product of products || []) {
    const id = String(product?.id ?? '');
    if (!id.trim()) throw new Error('A product is missing its ID.');
    if (id.includes('/') || id === '.' || id === '..' || /^__.*__$/.test(id) || new TextEncoder().encode(id).length > 1500) {
      throw new Error('Product ID "' + id + '" is not a valid Firestore document ID. Remove slashes or reserved IDs and try again.');
    }
    if (seen.has(id)) throw new Error('Duplicate product ID "' + id + '".');
    seen.add(id);
  }
  return true;
}

export function createCompleteSyncBackup({products, categories, brands, subcategoryImages, brandImages, priceLists}) {
  return {
    id: 'pre-sync-backup',
    type: 'complete-catalogue-backup',
    version: 2,
    createdAt: new Date().toISOString(),
    products: products || [],
    categories: categories || [],
    brands: brands || [],
    subcategoryImages: subcategoryImages || {},
    brandImages: brandImages || {},
    priceLists: priceLists || []
  };
}

export function buildPublicProduct(product, automaticStatus) {
  if (automaticStatus(product) !== 'Published') return null;
  return {
    id: product.id, name: product.name, brand: product.brand || '',
    category: product.category || '', subcategory: product.subcategory || '',
    mrp: Number(product.mrp || 0), sale: Number(product.sale || 0),
    size: product.size || '', image: product.image || '',
    variants: (product.variants || []).map(v => ({
      label: v.label || '', mrp: Number(v.mrp || 0), sale: Number(v.sale || 0),
      image: v.image || '', outOfStock: !!v.outOfStock
    })),
    clearingOut: !!product.clearingOut, outOfStock: !!product.outOfStock,
    status: 'Published'
  };
}

export function assertNoPrivateCostFields(products) {
  if ((products || []).some(p => Object.hasOwn(p, 'cost') || (p.variants || []).some(v => Object.hasOwn(v, 'cost')))) {
    throw new Error('Public catalogue contains private cost-price fields.');
  }
  return true;
}
