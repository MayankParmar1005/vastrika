import { Component, computed, inject, input } from '@angular/core';
import { RecentlyViewedService } from '../../../core/services/recently-viewed.service';
import { ProductShelfComponent } from './product-shelf';
@Component({ selector: 'app-recently-viewed', imports: [ProductShelfComponent], template: `<app-product-shelf heading="Recently Viewed" [products]="products()" />` })
export class RecentlyViewedComponent {
  readonly currentId = input.required<string>();
  private readonly recent = inject(RecentlyViewedService);
  protected readonly products = computed(() => this.recent.viewed().filter(p => p.id !== this.currentId()));
}
