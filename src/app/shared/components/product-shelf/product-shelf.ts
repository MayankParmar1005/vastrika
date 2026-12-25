import { Component, input } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ProductCardComponent } from '../../../features/home/featured-product-card/featured-product-card';

@Component({
  selector: 'app-product-shelf', imports: [ProductCardComponent],
  template: `@if (products().length) { <section class="shelf" [attr.aria-label]="heading()"><p class="eyebrow">The VASTRIKA edit</p><h2>{{ heading() }}</h2><div class="shelf__grid">@for (product of products(); track product.id) { <app-product-card [product]="product" presentation="listing" /> }</div></section> }`,
  styles: `.shelf{padding-top:4.5rem;margin-top:4rem;border-top:1px solid var(--color-border)} .shelf h2{margin:.4rem 0 1.8rem;color:var(--color-burgundy);font-family:var(--font-display);font-size:clamp(2rem,3vw,2.8rem);font-weight:400}.shelf__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2rem 1.1rem}@media(max-width:1000px){.shelf__grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:650px){.shelf{padding-top:3rem;margin-top:3rem}.shelf__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem .7rem}}`,
})
export class ProductShelfComponent { readonly heading = input.required<string>(); readonly products = input.required<readonly Product[]>(); }
