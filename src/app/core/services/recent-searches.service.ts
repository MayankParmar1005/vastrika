import { Injectable, signal } from '@angular/core';
import { cleanRecentSearches, readRecentSearches, RECENT_SEARCH_KEY } from '../utils/recent-searches';
@Injectable({ providedIn: 'root' })
export class RecentSearchesService {
  private readonly state = signal<string[]>(this.read());
  readonly searches = this.state.asReadonly();
  private read(): string[] { try { return readRecentSearches(localStorage); } catch { return []; } }
  private save(items: string[]): void { this.state.set(items); try { localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(items)); } catch { /* Storage can be unavailable. */ } }
  add(query: string): void { this.save(cleanRecentSearches(this.state(), query)); }
  remove(query: string): void { this.save(this.state().filter(item => item.toLocaleLowerCase() !== query.toLocaleLowerCase())); }
  clear(): void { this.save([]); }
}
