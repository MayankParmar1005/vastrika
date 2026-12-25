import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface NavigationItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeaderComponent {
  private readonly router = inject(Router);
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

  protected submitSearch(event: SubmitEvent, query: string): void {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;

    this.searchOpen.set(false);
    void this.router.navigate(['/products'], { queryParams: { search: term } });
  }
}
