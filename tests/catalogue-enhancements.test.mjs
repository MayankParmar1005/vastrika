import { test } from 'node:test';
import assert from 'node:assert/strict';
import { relatedProducts, cleanRecentlyViewed, summarizeReviews, sortReviews } from '../src/app/core/utils/catalogue-enhancements.ts';
import { mockProducts } from '../src/app/core/data/catalogue.data.ts';
import { mockReviews } from '../src/app/core/data/reviews.data.ts';

test('related products prioritize relevant, active and unique products', () => {
  const current = mockProducts[0];
  const duplicate = { ...mockProducts[1] };
  const inactive = { ...mockProducts[2], isActive: false };
  const result = relatedProducts(current, [current, mockProducts[1], duplicate, inactive, ...mockProducts]);
  assert.ok(result.length <= 4);
  assert.ok(result.every(p => p.id !== current.id && p.isActive));
  assert.equal(new Set(result.map(p => p.id)).size, result.length);
  assert.equal(result[0].categoryId, current.categoryId);
  assert.deepEqual(relatedProducts(current, [{ ...current, id: 'other', categoryId: 'other', fabric: 'other', occasion: 'other' }]), []);
});
test('recent history validates ids, removes duplicates, orders and limits to eight', () => {
  const active = mockProducts.map(p => p.id);
  assert.deepEqual(cleanRecentlyViewed(null, active), []);
  assert.deepEqual(cleanRecentlyViewed(['missing', 7, active[0], active[0], active[1]], active, active[1]), [active[1], active[0]]);
  assert.equal(cleanRecentlyViewed(active, active).length, 8);
  assert.equal(cleanRecentlyViewed(active, active, 'missing')[0], active[0]);
});
test('review summaries and sorting use available mock reviews', () => {
  const reviews = mockReviews['vas-001'];
  const summary = summarizeReviews(reviews);
  assert.equal(summary.count, 3);
  assert.equal(summary.average, 14 / 3);
  assert.deepEqual(summary.counts.map(r => r.count), [2, 1, 0, 0, 0]);
  assert.equal(sortReviews(reviews, 'newest')[0].id, 'mock-001');
  assert.equal(sortReviews(reviews, 'highest')[0].rating, 5);
  assert.equal(sortReviews(reviews, 'lowest')[0].rating, 4);
  assert.equal(summarizeReviews([]).count, 0);
  assert.equal(summarizeReviews([{ ...reviews[0], rating: 7 }]).count, 0);
});
