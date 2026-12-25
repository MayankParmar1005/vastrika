import { DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, ElementRef, inject, output, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductSearchService } from '../../../core/services/product-search.service';
import { RecentSearchesService } from '../../../core/services/recent-searches.service';
import { normalizeQuery, searchText } from '../../../core/utils/product-search';
@Component({ selector: 'app-search-overlay', imports: [RouterLink, DecimalPipe], templateUrl: './search-overlay.html', styleUrl: './search-overlay.css' })
export class SearchOverlayComponent {
  readonly close = output<void>();
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly router = inject(Router);
  private readonly search = inject(ProductSearchService);
  protected readonly history = inject(RecentSearchesService);
  protected readonly query = signal('');
  protected readonly settledQuery = signal('');
  protected readonly resultsReady = computed(() => this.settledQuery() === this.query());
  protected readonly results = computed(() => this.search.search(this.settledQuery()));
  protected readonly products = computed(() => this.resultsReady() && searchText(this.settledQuery()).replace(/\s/g, '').length >= 2 ? this.results().slice(0, 5) : []);
  protected readonly categories = computed(() => this.resultsReady() && searchText(this.settledQuery()).replace(/\s/g, '').length >= 2 ? this.search.categories(this.settledQuery()) : []);
  protected readonly popular = ['Banarasi Sarees', 'Silk Sarees', 'Wedding Sarees', 'Kanjivaram Sarees', 'Cotton Sarees', 'Designer Sarees'];
  private timer: ReturnType<typeof setTimeout> | undefined;
  constructor() {
    const previous = document.body.style.overflow; document.body.style.overflow = 'hidden';
    setTimeout(() => this.host.nativeElement.querySelector<HTMLInputElement>('input')?.focus());
    inject(DestroyRef).onDestroy(() => { clearTimeout(this.timer); document.body.style.overflow = previous; });
  }
  protected change(value: string): void { this.query.set(value); clearTimeout(this.timer); if (!value.trim()) this.settledQuery.set(''); else this.timer = setTimeout(() => this.settledQuery.set(value), 250); }
  protected submit(value = this.query()): void { const term = normalizeQuery(value); if (!term) return; this.history.add(term); this.close.emit(); void this.router.navigate(['/search'], { queryParams: { q: term } }); }
  protected keydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') { event.preventDefault(); this.close.emit(); return; }
    const focusable = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input'));
    if (event.key === 'Tab' && focusable.length) { const first = focusable[0], last = focusable[focusable.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { const items = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.suggestion-link')); if (!items.length) return; const index = items.indexOf(document.activeElement as HTMLElement); event.preventDefault(); items[event.key === 'ArrowDown' ? (index + 1) % items.length : (index <= 0 ? items.length - 1 : index - 1)].focus(); }
  }
  protected imageError(event: Event): void { const image = event.target as HTMLImageElement; image.hidden = true; }
}
