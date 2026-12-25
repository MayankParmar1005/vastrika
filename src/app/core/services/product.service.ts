import { Injectable, Signal, signal } from '@angular/core';
import { Category, Product, ProductAvailability } from '../models/product.model';
import { categories, mockProducts } from '../data/catalogue.data';
import { mockReviews } from '../data/reviews.data';
import { relatedProducts, summarizeReviews } from '../utils/catalogue-enhancements';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly productState = signal<readonly Product[]>(mockProducts.map(product => {
    const reviews = mockReviews[product.id] ?? [];
    const summary = summarizeReviews(reviews);
    return { ...product, reviews, rating: summary.average, reviewCount: summary.count };
  }));
  readonly products: Signal<readonly Product[]> = this.productState.asReadonly();
  private readonly categoryState = signal<readonly Category[]>(categories);
  readonly categories: Signal<readonly Category[]> = this.categoryState.asReadonly();

  getProducts(): readonly Product[] {
    return this.productState().filter((product) => product.isActive);
  }

  getRelatedProducts(product: Product): readonly Product[] {
    return relatedProducts(product, this.getProducts());
  }

  getProductById(id: string): Product | undefined {
    return this.getProducts().find((product) => product.id === id);
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.getProducts().find((product) => product.slug === slug);
  }

  getProductsByCategory(categorySlug: string): readonly Product[] {
    const category = this.getCategoryBySlug(categorySlug);
    return category ? this.getProducts().filter((product) => product.categoryId === category.id) : [];
  }

  getFeaturedProducts(): readonly Product[] {
    return this.getProducts().filter((product) => product.isFeatured);
  }

  getNewArrivals(): readonly Product[] {
    return this.getProducts().filter((product) => product.isNewArrival);
  }

  getBestSellers(): readonly Product[] {
    return this.getProducts().filter((product) => product.isBestSeller);
  }

  getCategories(): readonly Category[] {
    return this.categoryState();
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return this.categoryState().find((category) => category.slug === slug);
  }

  getAvailability(product: Product): ProductAvailability {
    if (product.stockQuantity <= 0) return 'out-of-stock';
    return product.stockQuantity <= 3 ? 'low-stock' : 'in-stock';
  }
}
