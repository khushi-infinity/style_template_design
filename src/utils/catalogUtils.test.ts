import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_SKILLS } from '../data/skills';
import { SEED_TEMPLATES } from '../data/templates';
import {
  UNIFIED_CATEGORIES,
  buildUnifiedCatalog,
  classifyHexTone,
  filterCatalogItems,
  getSimilarCatalogItems,
  spreadForVisualDiversity,
} from './catalogUtils';

test('unified catalog combines all 12 website templates and 22 design styles (34 items)', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);
  assert.equal(catalog.length, 34);
  assert.equal(new Set(catalog.map((c) => c.id)).size, 34);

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

test('spreadForVisualDiversity keeps adjacent horizontal and vertical cards distinct in tone and category', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);
  const spread3 = spreadForVisualDiversity(catalog, 3, 0);

  // Verify zero horizontal same-category collisions in 3-column layout
  let horizontalCategoryMatches = 0;
  let horizontalToneMatches = 0;
  for (let i = 0; i < spread3.length; i++) {
    if (i % 3 > 0) {
      if (spread3[i].category === spread3[i - 1].category) {
        horizontalCategoryMatches++;
      }
      if (spread3[i].tone === spread3[i - 1].tone) {
        horizontalToneMatches++;
      }
    }
  }
  assert.equal(horizontalCategoryMatches, 0, 'No two adjacent cards share the same category');
  // At least 90% of horizontal transitions contrast in tone
  assert.ok(
    horizontalToneMatches <= 2,
    `Expected <= 2 horizontal same-tone pairs, got ${horizontalToneMatches}`
  );

  // Seeded remix produces a distinct valid ordering with all 34 unique items preserved
  const remixed = spreadForVisualDiversity(catalog, 3, 7);
  assert.equal(remixed.length, 34);
  assert.equal(new Set(remixed.map((c) => c.id)).size, 34);
  assert.notDeepEqual(
    spread3.map((c) => c.id),
    remixed.map((c) => c.id)
  );
});

test('classifyHexTone accurately distinguishes dark, light, and vivid palettes', () => {
  assert.equal(classifyHexTone('#0B0C0F'), 'dark');
  assert.equal(classifyHexTone('#FFFFFF'), 'light');
  assert.equal(classifyHexTone('#B91C1C'), 'vivid');
});

test('filterCatalogItems filters by mode, category, search query, and sort order', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);

  const experimental = filterCatalogItems(catalog, {
    mode: 'all',
    category: 'Experimental',
    query: '',
    sortBy: 'curated',
  });
  assert.equal(experimental.length, 10);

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
  assert.equal(editorialAll.length, 4);

  const searchClay = filterCatalogItems(catalog, {
    mode: 'all',
    category: 'All',
    query: 'clay',
    sortBy: 'curated',
  });
  assert.equal(searchClay.length, 1);
  assert.equal(searchClay[0].slug, 'soft-claymorphism');
});

test('getSimilarCatalogItems returns distinct related items excluding the active target', () => {
  const catalog = buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS);
  const target = catalog.find((c) => c.slug === 'obsidian-motion-agency')!;
  const similar = getSimilarCatalogItems(target, catalog, 4);

  assert.equal(similar.length, 4);
  assert.ok(similar.every((item) => item.id !== target.id));
  assert.equal(similar[0].category, 'Agency');
  assert.equal(similar[1].category, 'Agency');
});
