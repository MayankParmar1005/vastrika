import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-storefront-placeholder',
  template: `
    <section class="placeholder container" aria-labelledby="page-title">
      <p class="eyebrow">Vastrika · Woven with intention</p>
      <h1 id="page-title">{{ title }}</h1>
      <p class="placeholder__copy">We’re gathering a considered collection for you. Please visit again soon.</p>
      <span class="placeholder__rule" aria-hidden="true"></span>
    </section>
  `,
  styles: `
    .placeholder { min-height: 24rem; display: grid; align-content: center; justify-items: center; padding-block: 5rem; text-align: center; }
    .placeholder h1 { margin: 1rem 0; color: var(--color-burgundy); font-size: clamp(2rem, 5vw, 3.5rem); }
    .placeholder__copy { max-width: 31rem; color: var(--color-muted); font-size: 0.9rem; }
    .placeholder__rule { width: 3rem; height: 1px; margin-top: 1.5rem; background: var(--color-gold); }
  `,
})
export class StorefrontPlaceholderComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly title = this.route.snapshot.data['title'] as string;
}
