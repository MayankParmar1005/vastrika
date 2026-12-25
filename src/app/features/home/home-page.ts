import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  homeCollections,
  testimonials,
} from './home.data';
import { ProductCardComponent } from './featured-product-card/featured-product-card';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-home-page',
  imports: [ProductCardComponent, ReactiveFormsModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePageComponent {
  private readonly productService = inject(ProductService);
  protected readonly categories = computed(() => this.productService.getCategories().slice(0, 6).map((category) => ({
    name: category.name,
    image: category.image,
    imageAlt: category.imageAlt,
    route: `/category/${category.slug}`,
  })));
  protected readonly collections = homeCollections;
  protected readonly products = computed(() => this.productService.getFeaturedProducts().slice(0, 4));
  protected readonly testimonials = testimonials;
  protected readonly newsletterSubmitted = signal(false);

  protected readonly newsletterForm = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
  });

  protected subscribe(): void {
    if (this.newsletterForm.invalid) {
      this.newsletterForm.markAllAsTouched();
      return;
    }

    this.newsletterSubmitted.set(true);
    this.newsletterForm.reset();
  }

}
