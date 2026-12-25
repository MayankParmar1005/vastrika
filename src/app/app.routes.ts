import { Routes } from '@angular/router';
import { StorefrontLayoutComponent } from './layout/storefront/storefront-layout';
import { StorefrontPlaceholderComponent } from './shared/components/storefront-placeholder/storefront-placeholder';

export const routes: Routes = [
  {
    path: '',
    component: StorefrontLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('./features/home/home-page').then((m) => m.HomePageComponent) },
      { path: 'search', loadComponent: () => import('./features/search/search-results').then((m) => m.SearchResultsComponent) },
      { path: 'products', loadComponent: () => import('./features/catalogue/product-listing-page').then((m) => m.ProductListingPageComponent) },
      { path: 'category/:slug', loadComponent: () => import('./features/catalogue/product-listing-page').then((m) => m.ProductListingPageComponent) },
      { path: 'product/:slug', loadComponent: () => import('./features/catalogue/product-detail-placeholder-page').then((m) => m.ProductDetailPlaceholderPageComponent) },
      { path: 'collections/all-sarees', redirectTo: 'products' },
      { path: 'collections/silk-sarees', redirectTo: 'category/silk' },
      { path: 'collections/banarasi', redirectTo: 'category/banarasi' },
      { path: 'collections/kanjivaram', redirectTo: 'category/kanjivaram' },
      { path: 'collections/organza', redirectTo: 'category/organza' },
      { path: 'collections/cotton', redirectTo: 'category/cotton' },
      { path: 'collections/designer-sarees', redirectTo: 'category/designer' },
      { path: 'collections/bridal', redirectTo: 'category/bridal' },
      { path: 'collections/wedding', component: StorefrontPlaceholderComponent, data: { title: 'Wedding Collection' } },
      { path: 'collections/festive', component: StorefrontPlaceholderComponent, data: { title: 'Festive Collection' } },
      { path: 'about-us', component: StorefrontPlaceholderComponent, data: { title: 'Our Story' } },
      { path: 'account', component: StorefrontPlaceholderComponent, data: { title: 'Your Account' } },
      { path: 'wishlist', component: StorefrontPlaceholderComponent, data: { title: 'Your Wishlist' } },
      { path: 'cart', component: StorefrontPlaceholderComponent, data: { title: 'Your Shopping Bag' } },
      { path: 'contact', component: StorefrontPlaceholderComponent, data: { title: 'Contact Us' } },
      { path: 'faq', component: StorefrontPlaceholderComponent, data: { title: 'Frequently Asked Questions' } },
      { path: 'shipping-policy', component: StorefrontPlaceholderComponent, data: { title: 'Shipping & Delivery' } },
      { path: 'returns', component: StorefrontPlaceholderComponent, data: { title: 'Returns & Exchanges' } },
      { path: 'privacy-policy', component: StorefrontPlaceholderComponent, data: { title: 'Privacy Policy' } },
      { path: '**', redirectTo: '' },
    ],
  },
];
