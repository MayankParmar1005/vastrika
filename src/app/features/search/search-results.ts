import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductCardComponent } from '../home/featured-product-card/featured-product-card';
import { ProductSearchService } from '../../core/services/product-search.service';
import { ProductService } from '../../core/services/product.service';
import { normalizeQuery } from '../../core/utils/product-search';
@Component({ selector: 'app-search-results', imports: [RouterLink, ProductCardComponent], templateUrl: './search-results.html', styleUrls: ['../catalogue/product-listing-page.css', './search-results.css'] })
export class SearchResultsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly search = inject(ProductSearchService);
  protected readonly catalogue = inject(ProductService);
  protected readonly visibleCount = signal(12);
  protected readonly query = toSignal(this.route.queryParamMap.pipe(map(params => { this.visibleCount.set(12); return normalizeQuery(params.get('q') ?? ''); })), { initialValue: '' });
  protected readonly products = computed(() => this.search.search(this.query()));
  protected readonly displayed = computed(() => this.products().slice(0, this.visibleCount()));
}
