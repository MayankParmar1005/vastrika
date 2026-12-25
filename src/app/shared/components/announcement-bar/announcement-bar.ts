import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-announcement-bar',
  imports: [RouterLink],
  template: `
    <div class="announcement" role="region" aria-label="Store announcement">
      <a routerLink="/category/bridal">
        <span class="announcement__message">Celebrate every moment</span>
        <span class="announcement__divider" aria-hidden="true"></span>
        <span class="announcement__detail">Discover our festive collection</span>
        <span class="announcement__arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  `,
  styleUrl: './announcement-bar.css',
})
export class AnnouncementBarComponent {}
