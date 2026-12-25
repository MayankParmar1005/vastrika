import { DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, ElementRef, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { calculateDiscount } from '../../../core/utils/discount';
@Component({
  selector: 'app-product-quick-view', imports: [RouterLink, DecimalPipe],
  template: `<div class="quick-backdrop" (click)="close.emit()" (keydown)="onKey($event)"><section class="quick" role="dialog" aria-modal="true" aria-labelledby="quick-title" (click)="$event.stopPropagation()"><button class="quick__close" type="button" aria-label="Close quick view" (click)="close.emit()">×</button>@if (product().images[0]; as image) { <img [src]="image.url" [alt]="image.alt" width="700" height="900" /> }<div class="quick__copy"><p class="eyebrow">A closer look</p><h2 id="quick-title">{{ product().name }}</h2><p>{{ product().shortDescription }}</p><p class="quick__price"><strong>₹{{ product().sellingPrice | number:'1.0-0' }}</strong>@if (discount(); as amount) { <del>₹{{ product().originalPrice | number:'1.0-0' }}</del> <span>{{ amount }}% off</span> }</p><dl><div><dt>Fabric</dt><dd>{{ product().fabric }}</dd></div><div><dt>Colour</dt><dd>{{ product().colour }}</dd></div></dl><p class="quick__stock">@if (availability() === 'out-of-stock') { Out of stock } @else if (availability() === 'low-stock') { Only {{ product().stockQuantity }} left in stock } @else { In stock }</p><a class="button button-primary" [routerLink]="['/product', product().slug]" (click)="close.emit()">View full details</a></div></section></div>`,
  styles: `.quick-backdrop{position:fixed;inset:0;z-index:300;display:grid;place-items:center;padding:1rem;background:rgb(30 20 23 / 72%)}.quick{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:min(55rem,100%);max-height:calc(100dvh - 2rem);overflow:auto;background:var(--color-ivory)}.quick>img{width:100%;height:100%;max-height:40rem;object-fit:cover;aspect-ratio:3/4}.quick__copy{padding:clamp(1.5rem,4vw,3rem);align-self:center}.quick h2{color:var(--color-burgundy);font-size:clamp(2rem,3vw,2.8rem);font-weight:400}.quick__copy>p{color:var(--color-muted);font-size:.9rem}.quick__price{display:flex;gap:.7rem;align-items:baseline;flex-wrap:wrap}.quick__price strong{color:var(--color-burgundy);font-size:1.3rem}.quick__price del{font-size:.8rem}.quick__price span,.quick__stock{color:var(--color-burgundy)!important}.quick dl{display:flex;gap:3rem;margin:1.5rem 0}.quick dt{color:var(--color-muted);font-size:.75rem}.quick dd{margin:0}.quick__close{position:absolute;z-index:1;right:.7rem;top:.5rem;width:2.75rem;height:2.75rem;border:0;background:var(--color-ivory);color:var(--color-burgundy);font-size:1.8rem;cursor:pointer}@media(max-width:650px){.quick{grid-template-columns:1fr}.quick>img{max-height:38vh;object-position:center 25%}.quick__copy{padding:1.3rem}.quick h2{margin:.3rem 0;font-size:1.8rem}.quick dl{margin:.7rem 0}.quick__copy>p{margin-bottom:.6rem}}`,
})
export class ProductQuickViewComponent {
  readonly product = input.required<Product>();
  readonly close = output<void>();
  private readonly service = inject(ProductService);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly destroy = inject(DestroyRef);
  protected readonly discount = computed(() => calculateDiscount(this.product().originalPrice, this.product().sellingPrice));
  protected readonly availability = computed(() => this.service.getAvailability(this.product()));
  constructor() {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.host.nativeElement.querySelector<HTMLButtonElement>('.quick__close')?.focus());
    this.destroy.onDestroy(() => { document.body.style.overflow = previousOverflow; });
  }
  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'Escape') { event.preventDefault(); this.close.emit(); return; }
    if (event.key !== 'Tab') return;
    const controls = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('button:not([disabled]),a[href]'));
    const first = controls[0]; const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
}
