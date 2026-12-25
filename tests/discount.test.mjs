import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscount } from '../src/app/core/utils/discount.ts';
import { mockProducts } from '../src/app/core/data/catalogue.data.ts';

test('calculates and rounds discounts', () => {
  assert.equal(calculateDiscount(100, 75), 25);
  assert.equal(calculateDiscount(22950, 18950), 17);
  assert.equal(calculateDiscount(200, 0), 100);
});
test('ignores invalid prices, non-discounts, and discounts rounded to zero', () => {
  for (const [original, selling] of [[null, 5], [0, 0], [-1, 0], [100, -1], [100, 100], [100, 101], [NaN, 1], [100, Infinity], [Infinity, 1], [1000, 999]]) {
    assert.equal(calculateDiscount(original, selling), null);
  }
});
test('all 24 mock products have valid prices and correctly calculated discounts', () => {
  assert.equal(mockProducts.length, 24);
  for (const product of mockProducts) {
    assert.ok(Number.isFinite(product.sellingPrice) && product.sellingPrice >= 0, product.id);
    assert.ok(product.originalPrice === null || (Number.isFinite(product.originalPrice) && product.originalPrice > 0 && product.originalPrice >= product.sellingPrice), product.id);
    const expected = product.originalPrice !== null && product.originalPrice > product.sellingPrice ? Math.round((product.originalPrice - product.sellingPrice) / product.originalPrice * 100) : null;
    assert.equal(calculateDiscount(product.originalPrice, product.sellingPrice), expected || null, product.id);
  }
});
