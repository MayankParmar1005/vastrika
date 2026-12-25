import { DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, effect, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { ProductShelfComponent } from '../../shared/components/product-shelf/product-shelf';
import { RecentlyViewedComponent } from '../../shared/components/product-shelf/recently-viewed';
import { ProductReviewsComponent } from '../../shared/components/product-reviews/product-reviews';
import { RecentlyViewedService } from '../../core/services/recently-viewed.service';
import { calculateDiscount } from '../../core/utils/discount';

@Component({
  selector: 'app-product-detail-page',
  imports: [RouterLink, DecimalPipe, ProductShelfComponent, RecentlyViewedComponent, ProductReviewsComponent],
  templateUrl: './product-detail-page.html',
  styleUrl: './product-detail-page.css',
})
export class ProductDetailPlaceholderPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(ProductService);
  private readonly recentlyViewed = inject(RecentlyViewedService);
  private readonly titleService = inject(Title);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private previewTrigger: HTMLElement | null = null;
  protected readonly product = signal<Product | undefined>(undefined);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly selectedImage = signal(0);
  protected readonly quantity = signal(1);
  protected readonly previewOpen = signal(false);
  protected readonly zoomed = signal(false);
  protected readonly pin = signal('');
  protected readonly deliveryMessage = signal('');
  private touchStartX = 0;
  private previousSlug: string | null = null;
  protected readonly category = computed(() => this.service.getCategories().find(c => c.id === this.product()?.categoryId));
  protected readonly images = computed(() => [...(this.product()?.images ?? [])].sort((a, b) => a.sortOrder - b.sortOrder));
  protected readonly image = computed(() => this.images()[this.selectedImage()]);
  protected readonly discount = computed(() => { const p = this.product(); return p ? calculateDiscount(p.originalPrice, p.sellingPrice) : null; });
  protected readonly related = computed(() => { const p = this.product(); return p ? this.service.getRelatedProducts(p) : []; });
  protected readonly availability = computed(() => { const p = this.product(); return p ? this.service.getAvailability(p) : 'out-of-stock'; });

  constructor() {
    effect(() => this.titleService.setTitle(`${this.product()?.name ?? (this.loading() ? 'Product' : 'Product not found')} | VASTRIKA`));
    this.destroyRef.onDestroy(() => this.titleService.setTitle('VASTRIKA | The Art of the Saree'));
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const slug = params.get('slug');
      if (this.previousSlug !== null && this.previousSlug !== slug) window.scrollTo({ top: 0, behavior: 'instant' });
      this.previousSlug = slug;
      this.loading.set(true); this.error.set(false); this.product.set(undefined);
      this.selectedImage.set(0); this.quantity.set(1); this.pin.set(''); this.deliveryMessage.set(''); this.previewOpen.set(false); this.zoomed.set(false);
      try { const product = this.service.getProductBySlug(slug ?? ''); this.product.set(product); if (product) this.recentlyViewed.record(product.id); }
      catch { this.error.set(true); }
      finally { this.loading.set(false); }
    });
  }
  protected scrollToReviews(): void { this.host.nativeElement.querySelector('#reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  protected changeQuantity(delta: number): void {
    const stock = this.product()?.stockQuantity ?? 0;
    if (stock > 0) this.quantity.update(value => Math.max(1, Math.min(stock, value + delta)));
  }
  protected moveImage(delta: number): void {
    const count = this.images().length;
    if (count > 1) { this.selectedImage.update(index => (index + delta + count) % count); this.zoomed.set(false); }
  }
  protected openPreview(event: Event): void {
    this.previewTrigger = event.currentTarget as HTMLElement;
    this.previewOpen.set(true);
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('.preview__toolbar button')?.focus());
  }
  protected closePreview(): void {
    this.previewOpen.set(false); this.zoomed.set(false);
    this.previewTrigger?.focus();
  }
  protected handleGalleryKey(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.previewOpen()) { this.closePreview(); return; }
    if (event.key === 'Tab' && this.previewOpen()) {
      const buttons = Array.from(this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.preview button'));
      const first = buttons[0]; const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    if (!this.previewOpen() && !(event.target instanceof Element && event.target.closest('.gallery'))) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.moveImage(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.moveImage(1); }
  }
  protected touchStart(event: TouchEvent): void { this.touchStartX = event.changedTouches[0]?.clientX ?? 0; }
  protected touchEnd(event: TouchEvent): void {
    const delta = (event.changedTouches[0]?.clientX ?? this.touchStartX) - this.touchStartX;
    if (Math.abs(delta) > 50) this.moveImage(delta < 0 ? 1 : -1);
  }
  protected checkPin(event: Event): void {
    event.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(this.pin())) { this.deliveryMessage.set('Enter a valid six-digit Indian PIN code.'); return; }
    this.deliveryMessage.set('Mock estimate: delivery available in 4–7 business days. Availability is simulated.');
  }
}
