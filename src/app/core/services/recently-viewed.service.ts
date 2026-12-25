import { Injectable, computed, inject, signal } from '@angular/core';
import { ProductService } from './product.service';
import { cleanRecentlyViewed } from '../utils/catalogue-enhancements';

const KEY = 'vastrika.recentlyViewed';
@Injectable({ providedIn: 'root' })
export class RecentlyViewedService {
  private readonly products = inject(ProductService);
  private readonly ids = signal<string[]>(this.read());
  readonly viewed = computed(() => this.ids().map(id => this.products.getProductById(id)).filter(product => product !== undefined));
  private read(): string[] {
    let ids: string[] = [];
    try { ids = cleanRecentlyViewed(JSON.parse(localStorage.getItem(KEY) ?? '[]'), this.products.getProducts().map(p => p.id)); }
    catch { /* Invalid data is replaced with an empty list when storage is available. */ }
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* Storage may be unavailable. */ }
    return ids;
  }
  record(id: string): void {
    const valid = this.products.getProducts().map(p => p.id);
    const ids = cleanRecentlyViewed(this.ids(), valid, id);
    this.ids.set(ids);
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* Storage may be unavailable. */ }
  }
}
