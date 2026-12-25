import type { Category, Product } from '../models/product.model';

export function normalizeQuery(value: string): string { return value.trim().replace(/\s+/g, ' '); }
export function searchText(value: string): string { return normalizeQuery(value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')); }
function terms(value: string): string[] { return searchText(value).split(' ').filter(Boolean); }
function meaningful(value: string): string[] { const all = terms(value); const specific = all.filter(t => t !== 'saree' && t !== 'sarees'); return specific.length ? specific : ['saree']; }

// Colour aliases are interpreted only against the structured colour field.
const colourFamilies: readonly (readonly string[])[] = [
  ['red', 'maroon', 'crimson', 'vermilion', 'burgundy', 'ruby', 'wine'],
  ['green', 'emerald', 'olive', 'sage'],
  ['blue', 'navy', 'indigo'],
  ['yellow', 'mustard', 'marigold'],
  ['pink', 'rose', 'blush'],
  ['white', 'ivory', 'cream'],
  ['gold', 'golden'],
];
function familyFor(token: string): readonly string[] | undefined { return colourFamilies.find(family => family.includes(token)); }
function has(text: string, token: string): boolean {
  const needle = token === 'sarees' ? 'saree' : token;
  return terms(text).some(word => word.startsWith(needle));
}
function colourMatches(colour: string, family: readonly string[]): boolean {
  const words = terms(colour);
  return family.some(alias => words.includes(alias));
}
export function searchProducts(query: string, products: readonly Product[], categories: readonly Category[]): Product[] {
  const normalized = searchText(query); if (!normalized) return [];
  const tokens = meaningful(query);
  const seen = new Set<string>();
  return products.flatMap(product => {
    if (!product.isActive || seen.has(product.id)) return [];
    const category = searchText(categories.find(c => c.id === product.categoryId)?.name ?? '');
    const name = searchText(product.name), sku = searchText(product.sku);
    const attributes = searchText(`${product.fabric} ${product.colour} ${product.occasion}`);
    const description = searchText(`${product.shortDescription} ${product.description}`);
    const fields = [name, category, attributes, description, sku];
    const skuExact = sku === normalized;
    if (!skuExact && !tokens.every(token => {
      const family = familyFor(token);
      return family ? colourMatches(product.colour, family) : fields.some(field => has(field, token));
    })) return [];
    seen.add(product.id);
    const nameTokens = terms(name);
    const rank = skuExact ? 0 : name === normalized ? 1 : name.startsWith(normalized) ? 2 : tokens.every(t => has(name, t)) ? 3 : tokens.some(t => has(category, t)) ? 4 : tokens.some(t => has(attributes, t) || !!familyFor(t) && colourMatches(product.colour, familyFor(t)!)) ? 5 : 6;
    // Prefer exact words over prefixes within a relevance tier.
    const exactWords = tokens.filter(t => nameTokens.includes(t)).length;
    return [{ product, rank, exactWords }];
  }).sort((a, b) => a.rank - b.rank || b.exactWords - a.exactWords || a.product.name.localeCompare(b.product.name) || a.product.id.localeCompare(b.product.id)).map(item => item.product);
}
export function searchCategories(query: string, categories: readonly Category[]): Category[] {
  if (!searchText(query)) return [];
  const tokens = meaningful(query);
  return categories.filter(c => tokens.every(t => has(searchText(c.name), t))).slice(0, 3);
}
