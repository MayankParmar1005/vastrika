import type { Product, ProductReview } from '../models/product.model';

export function relatedProducts(current: Product, products: readonly Product[], limit = 4): Product[] {
  const unique = new Map<string, { product: Product; score: number; order: number }>();
  products.forEach((product, order) => {
    if (!product.isActive || product.id === current.id || unique.has(product.id)) return;
    const score = (product.categoryId === current.categoryId ? 4 : 0) + (product.fabric.toLowerCase() === current.fabric.toLowerCase() ? 2 : 0) + (product.occasion.toLowerCase() === current.occasion.toLowerCase() ? 1 : 0);
    if (score) unique.set(product.id, { product, score, order });
  });
  return [...unique.values()].sort((a, b) => b.score - a.score || a.order - b.order).slice(0, Math.max(0, limit)).map(entry => entry.product);
}

export function cleanRecentlyViewed(value: unknown, activeIds: readonly string[], currentId?: string): string[] {
  const allowed = new Set(activeIds);
  const ids = Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string' && allowed.has(id)) : [];
  return [...new Set(currentId && allowed.has(currentId) ? [currentId, ...ids] : ids)].slice(0, 8);
}

export function summarizeReviews(reviews: readonly ProductReview[]) {
  const valid = reviews.filter(review => Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5);
  const counts = [5, 4, 3, 2, 1].map(stars => ({ stars, count: valid.filter(review => review.rating === stars).length }));
  return { count: valid.length, average: valid.length ? valid.reduce((sum, review) => sum + review.rating, 0) / valid.length : 0, counts };
}
export type ReviewSort = 'newest' | 'highest' | 'lowest';
export function sortReviews(reviews: readonly ProductReview[], sort: ReviewSort): ProductReview[] {
  return [...reviews].sort((a, b) => {
    const rating = sort === 'highest' ? b.rating - a.rating : sort === 'lowest' ? a.rating - b.rating : 0;
    return rating || Date.parse(b.createdAt) - Date.parse(a.createdAt);
  });
}
