import { Injectable, inject } from '@angular/core';
import { ProductService } from './product.service';
import { searchCategories, searchProducts } from '../utils/product-search';
@Injectable({ providedIn: 'root' })
export class ProductSearchService {
  private readonly catalogue = inject(ProductService);
  search(query: string) { return searchProducts(query, this.catalogue.products(), this.catalogue.categories()); }
  categories(query: string) { return searchCategories(query, this.catalogue.categories()); }
}
