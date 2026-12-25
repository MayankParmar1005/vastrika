const normalizeQuery = (value: string): string => value.trim().replace(/\s+/g, ' ');
export const RECENT_SEARCH_KEY = 'vastrika.recent-searches';
export function cleanRecentSearches(value: unknown, added?: string): string[] {
  const input = [...(added === undefined ? [] : [added]), ...(Array.isArray(value) ? value : [])];
  const seen = new Set<string>();
  return input.filter((item): item is string => typeof item === 'string').map(normalizeQuery).filter(item => {
    const key = item.toLocaleLowerCase(); if (!key || seen.has(key)) return false; seen.add(key); return true;
  }).slice(0, 5);
}
export function readRecentSearches(storage: Pick<Storage, 'getItem'>): string[] {
  try { return cleanRecentSearches(JSON.parse(storage.getItem(RECENT_SEARCH_KEY) ?? '[]')); } catch { return []; }
}
