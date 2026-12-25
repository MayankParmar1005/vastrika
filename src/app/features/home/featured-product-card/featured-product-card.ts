import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { calculateDiscount } from '../../../core/utils/discount';
import { ProductQuickViewComponent } from '../../../shared/components/product-quick-view/product-quick-view';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, ProductQuickViewComponent],
  templateUrl: './featured-product-card.html',
  styleUrl: './featured-product-card.css',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly presentation = input<'home' | 'listing'>('home');
  protected readonly quickOpen = signal(false);
  private trigger: HTMLElement | null = null;
  protected openQuick(event: Event): void { this.trigger = event.currentTarget as HTMLElement; this.quickOpen.set(true); }
  protected closeQuick(): void { this.quickOpen.set(false); this.trigger?.focus(); }
  private readonly productService = inject(ProductService);

  protected readonly formattedPrice = computed(() => this.formatPrice(this.product().sellingPrice));
  protected readonly formattedOriginalPrice = computed(() => {
    const price = this.product().originalPrice;
    return calculateDiscount(price, this.product().sellingPrice) !== null && price !== null ? this.formatPrice(price) : null;
  });
  protected readonly discountPercent = computed(() => {
    const { sellingPrice, originalPrice } = this.product();
    return calculateDiscount(originalPrice, sellingPrice);
  });
  protected readonly availability = computed(() => this.productService.getAvailability(this.product()));

  private formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
