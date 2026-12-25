import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProductCardComponent } from '../home/featured-product-card/featured-product-card';
import { Category, Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-listing-page',
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './product-listing-page.html',
  styleUrl: './product-listing-page.css',
})
export class ProductListingPageComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly productService = inject(ProductService);
  protected readonly categorySlug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug'))), { initialValue: null });
  protected readonly products = signal<readonly Product[]>([]);
  protected readonly category = computed<Category | undefined>(() => {
    const slug = this.categorySlug();
    return slug ? this.productService.getCategoryBySlug(slug) : undefined;
  });
  protected readonly invalidCategory = computed(() => !!this.categorySlug() && !this.category());
  protected readonly title = computed(() => this.invalidCategory() ? 'Collection not found' : this.category()?.name ?? 'All Sarees');
  protected readonly description = computed(() => this.invalidCategory() ? 'This collection is not available.' : this.category()?.description ?? 'A considered collection of Indian sarees, chosen for their craft, colour and lasting beauty.');
  protected readonly visibleCount = signal(12);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly filtersOpen = signal(false);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.loading.set(true);
      this.error.set(null);
      try {
        if (!slug) this.products.set(this.productService.getProducts());
        else if (this.productService.getCategoryBySlug(slug)) this.products.set(this.productService.getProductsByCategory(slug));
        else this.products.set([]);
      } catch {
        this.products.set([]);
        this.error.set('Please refresh the page and try again.');
      } finally {
        this.loading.set(false);
      }
      this.visibleCount.set(12);
    });
  }

  protected displayedProducts(): readonly Product[] {
    return this.products().slice(0, this.visibleCount());
  }

  protected loadMore(): void {
    this.visibleCount.update((count) => Math.min(count + 12, this.products().length));
  }

  protected hasMore(): boolean {
    return this.visibleCount() < this.products().length;
  }

  protected countLabel(): string {
    const count = this.products().length;
    return `${count} ${count === 1 ? 'saree' : 'sarees'}`;
  }
}
