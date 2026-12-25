import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchProducts, searchCategories } from '../src/app/core/utils/product-search.ts';
import { cleanRecentSearches, readRecentSearches } from '../src/app/core/utils/recent-searches.ts';
const categories = [{ id: 'silk', name: 'Silk Sarees' }, { id: 'ban', name: 'Banarasi Sarees' }];
const base = { id:'1', name:'Gulabi-Noor', sku:'VAS-001', categoryId:'ban', fabric:'Silk', colour:'Red', occasion:'Wedding', shortDescription:'Hand woven', description:'A beautiful drape', isActive:true };
const find = q => searchProducts(q, [base], categories);
test('searches exact and partial names, SKU and case insensitively', () => {
  for (const q of ['Gulabi-Noor', 'gulabi', 'GULABI NOOR', 'vas-001', 'VAS001'.replace('VAS001', 'VAS-001')]) assert.equal(find(q).length, 1, q);
});
test('searches category, fabric, colour, occasion, descriptions and multi-word queries', () => {
  for (const q of ['banarasi', 'silk', 'red', 'wedding', 'woven', 'beautiful', 'red silk saree', 'wedding banarasi', ' silk   sarees ']) assert.equal(find(q).length, 1, q);
  assert.equal(searchCategories('banarasi sarees', categories)[0].id, 'ban');
});
test('handles empty, missing, inactive and duplicate results', () => {
  assert.deepEqual(find('  '), []); assert.deepEqual(find('unmatched'), []);
  assert.deepEqual(searchProducts('silk', [{...base, isActive:false}], categories), []);
  assert.equal(searchProducts('silk', [base, {...base}], categories).length, 1);
});
test('relevance orders SKU, exact name, prefix, partial, category, attributes and description', () => {
 const products = [
  {...base,id:'desc',name:'Other',sku:'x1',categoryId:'none',fabric:'cotton',colour:'blue',occasion:'daily',shortDescription:'',description:'silk'},
  {...base,id:'attr',name:'Other',sku:'x2',categoryId:'none',fabric:'silk'},
  {...base,id:'cat',name:'Other',sku:'x3',categoryId:'silk',fabric:'cotton'},
  {...base,id:'partial',name:'Fine silk',sku:'x4'}, {...base,id:'prefix',name:'Silk drape',sku:'x5'},
  {...base,id:'exact',name:'Silk',sku:'x6'}, {...base,id:'sku',name:'Other',sku:'silk'}
 ];
 assert.deepEqual(searchProducts('silk', products, categories).map(p=>p.id), ['sku','exact','prefix','partial','cat','attr','desc']);
});
test('recent searches deduplicate case insensitively, normalize and limit', () => {
 assert.deepEqual(cleanRecentSearches(['Silk', 'cotton', 'SILK', ' ', 2], ' silk  '), ['silk', 'cotton']);
 assert.deepEqual(cleanRecentSearches(['a','b','c','d','e'], 'f'), ['f','a','b','c','d']);
});
test('recent searches tolerate corrupted and unavailable storage', () => {
 assert.deepEqual(readRecentSearches({getItem: () => '{'}), []);
 assert.deepEqual(readRecentSearches({getItem: () => { throw Error('blocked'); }}), []);
});

test('colour families use structured colours rather than description substrings', () => {
 const products = [
   {...base, id:'red', colour:'Vermilion', description:'Traditional weave'},
   {...base, id:'green', colour:'Peacock green', description:'A peacock-inspired saree with an embroidered edge'},
   {...base, id:'gold', colour:'Antique gold', description:'Coloured gold and inspired by tradition'},
   {...base, id:'multi', colour:'Black and ruby'},
 ];
 assert.deepEqual(searchProducts('red', products, categories).map(p => p.id).sort(), ['multi', 'red']);
 assert.deepEqual(searchProducts('green', products, categories).map(p => p.id), ['green']);
 assert.deepEqual(searchProducts('gold', products, categories).map(p => p.id), ['gold']);
 assert.equal(searchProducts('broi', products, categories).length, 0);
 assert.equal(searchProducts('embro', products, categories)[0].id, 'green');
});

test('searches the real catalogue with colour families, prefixes, multiple terms and exact SKU', async () => {
 const { mockProducts, categories: catalogueCategories } = await import('../src/app/core/data/catalogue.data.ts');
 const search = q => searchProducts(q, mockProducts, catalogueCategories);
 const includes = (q, slug) => assert.ok(search(q).some(p => p.slug === slug), `${q}: ${slug}`);
 includes('red', 'rangrez-banarasi');
 includes('red silk', 'rangrez-banarasi');
 includes('green', 'mehfil-georgette');
 includes('green kanjivaram', 'mayil-paavai-kanjivaram');
 includes('silk', 'marigold-noor-silk');
 includes('cotton', 'nila-handloom-cotton');
 includes('ban', 'rangrez-banarasi');
 includes('banarasi', 'rangrez-banarasi');
 includes('wedding', 'mayil-paavai-kanjivaram');
 assert.equal(search('VAS-SIL-001')[0].slug, 'marigold-noor-silk');
 for (const slug of ['mogra-organza', 'mayil-paavai-kanjivaram', 'aaranya-tussar-silk']) assert.ok(!search('red').some(p => p.slug === slug), slug);
 assert.ok(!search('yellow').some(p => p.slug === 'aaranya-tussar-silk'));
});
