import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnnouncementBarComponent } from '../../shared/components/announcement-bar/announcement-bar';
import { SiteFooterComponent } from '../../shared/components/site-footer/site-footer';
import { SiteHeaderComponent } from '../../shared/components/site-header/site-header';

@Component({
  selector: 'app-storefront-layout',
  imports: [AnnouncementBarComponent, RouterOutlet, SiteFooterComponent, SiteHeaderComponent],
  template: `
    <app-announcement-bar />
    <app-site-header />
    <main class="storefront-content">
      <router-outlet />
    </main>
    <app-site-footer />
    @if (showBackToTop()) {
      <button class="back-to-top" type="button" aria-label="Back to top" (click)="scrollToTop()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6" /></svg>
      </button>
    }
  `,
  styleUrl: './storefront-layout.css',
})
export class StorefrontLayoutComponent {
  protected readonly showBackToTop = signal(false);

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.showBackToTop.set(window.scrollY > 480);
  }

  protected scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }
}
