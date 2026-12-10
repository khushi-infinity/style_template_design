import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_SKILLS } from '../data/skills';
import { SEED_TEMPLATES } from '../data/templates';
import {
  UNIFIED_CATEGORIES,
  buildUnifiedCatalog,
  filterCatalogItems,
  getSimilarCatalogItems,
} from './catalogUtils';

test('unified catalog combines all 8 website templates and 16 design styles (24 items)', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);
  assert.equal(catalog.length, 24);
  assert.equal(new Set(catalog.map((c) => c.id)).size, 24);

  for (const cat of UNIFIED_CATEGORIES) {
    if (cat === 'All') continue;
    const matches = filterCatalogItems(catalog, {
      mode: 'all',
      category: cat,
      query: '',
      sortBy: 'curated',
    });
    assert.ok(matches.length >= 1, `Unified category ${cat} has at least 1 design`);
  }
});

test('filterCatalogItems filters by mode, category, search query, and sort order', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);

  const agency = filterCatalogItems(catalog, {
    mode: 'all',
    category: 'Agency',
    query: '',
    sortBy: 'curated',
  });
  assert.equal(agency.length, 3);
  assert.ok(agency.some((i) => i.slug === 'obsidian-motion-agency'));
  assert.ok(agency.some((i) => i.slug === 'solstice-brand-house'));
  assert.ok(agency.some((i) => i.slug === 'studio-kinetik-agency'));

  const editorialAll = filterCatalogItems(catalog, {
    mode: 'all',
    category: 'Editorial',
    query: '',
    sortBy: 'curated',
  });
  assert.equal(editorialAll.length, 4); // 1 editorial template + 3 editorial styles

  const searchClay = filterCatalogItems(catalog, {
    mode: 'all',
    category: 'All',
    query: 'clay',
    sortBy: 'curated',
  });
  assert.equal(searchClay.length, 1);
  assert.equal(searchClay[0].slug, 'soft-claymorphism');
});

test('getSimilarCatalogItems returns 6 distinct related items excluding the active target', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);
  const target = catalog.find((c) => c.slug === 'obsidian-motion-agency')!;
  const similar = getSimilarCatalogItems(target, catalog, 6);

  assert.equal(similar.length, 6);
  assert.ok(similar.every((item) => item.id !== target.id));
  // Other Agency templates should rank first
  assert.equal(similar[0].category, 'Agency');
  assert.equal(similar[1].category, 'Agency');
});
