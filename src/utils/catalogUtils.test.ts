import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_TEMPLATES } from '../data/templates';
import {
  CatalogItem,
  buildCatalog,
  classifyHexTone,
  filterCatalogItems,
  spreadForVisualDiversity,
} from './catalogUtils';

test('catalog serves three contrasting tones (dark, light, vivid) with zero adjacent duplicates', () => {
  const catalog = buildCatalog(SEED_TEMPLATES);
  assert.equal(catalog.length, 3);
  const tones = new Set(catalog.map((c) => c.tone));
  assert.deepEqual(tones, new Set(['dark', 'light', 'vivid']));
  assert.equal(catalog[0].tone, 'dark');
  assert.notEqual(catalog[0].tone, catalog[1].tone);
  assert.notEqual(catalog[1].tone, catalog[2].tone);
});

test('spreadForVisualDiversity keeps adjacent cards distinct on multi-item catalogs', () => {
  const base = buildCatalog(SEED_TEMPLATES)[0];
  const synthetic: CatalogItem[] = [
    { ...base, id: 'a', slug: 'a', category: 'Agency', tone: 'dark' },
    { ...base, id: 'b', slug: 'b', category: 'Agency', tone: 'dark' },
    { ...base, id: 'c', slug: 'c', category: 'Commerce', tone: 'light' },
    { ...base, id: 'd', slug: 'd', category: 'Commerce', tone: 'light' },
    { ...base, id: 'e', slug: 'e', category: 'Portfolio', tone: 'vivid' },
    { ...base, id: 'f', slug: 'f', category: 'Portfolio', tone: 'vivid' },
  ];

  const spread = spreadForVisualDiversity(synthetic, 3, 0);
  assert.equal(spread.length, 6);
  for (let i = 0; i < spread.length; i++) {
    if (i % 3 > 0) {
      assert.notEqual(spread[i].tone, spread[i - 1].tone);
      assert.notEqual(spread[i].category, spread[i - 1].category);
    }
  }
});

test('classifyHexTone accurately distinguishes dark, light, and vivid palettes', () => {
  assert.equal(classifyHexTone('#111312'), 'dark');
  assert.equal(classifyHexTone('#EFECE4'), 'light');
  assert.equal(classifyHexTone('#B41522'), 'vivid');
});

test('filterCatalogItems filters accurately by category and search query', () => {
  const catalog = buildCatalog(SEED_TEMPLATES);

  const portfolio = filterCatalogItems(catalog, {
    category: 'Portfolio',
    query: '',
    sortBy: 'curated',
  });
  assert.equal(portfolio.length, 1);
  assert.equal(portfolio[0].slug, 'maren-holt-3d');

  const recordmeeSearch = filterCatalogItems(catalog, {
    category: 'All',
    query: 'recordmee',
    sortBy: 'curated',
  });
  assert.equal(recordmeeSearch.length, 1);
  assert.equal(recordmeeSearch[0].slug, 'vanguard-bold-studio');
});
