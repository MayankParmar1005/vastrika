import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { SearchOverlayComponent } from '../search-overlay/search-overlay';

interface NavigationItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, SearchOverlayComponent],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeaderComponent {
  protected readonly menuOpen = signal(false);
  protected readonly searchOpen = signal(false);
  protected readonly wishlistCount = signal(0);
  protected readonly cartCount = signal(0);

  protected readonly navigation: NavigationItem[] = [
    { label: 'Home', path: '/' },
    { label: 'All Sarees', path: '/products' },
    { label: 'Silk Sarees', path: '/category/silk' },
    { label: 'Banarasi', path: '/category/banarasi' },
    { label: 'Designer Sarees', path: '/category/designer' },
    { label: 'Wedding Collection', path: '/category/bridal' },
    { label: 'About Us', path: '/about-us' },
  ];

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected toggleSearch(): void {
    this.searchOpen.update((open) => !open);
  }

  protected closeSearch(): void {
    this.searchOpen.set(false);
    setTimeout(() => document.querySelector<HTMLButtonElement>('.search-toggle')?.focus());
  }
}
