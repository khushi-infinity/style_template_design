import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_TEMPLATES } from '../data/templates';
import {
  TEMPLATE_CATEGORIES,
  filterAndSortTemplates,
  generateTemplateJsonExport,
} from './templateUtils';
import { isValidHexColor } from './skillUtils';

test('seed templates catalog contains 12 unique complete website templates with zero fabricated authors', () => {
  assert.equal(SEED_TEMPLATES.length, 12);
  const slugs = new Set(SEED_TEMPLATES.map((t) => t.slug));
  assert.equal(slugs.size, SEED_TEMPLATES.length);

  for (const tpl of SEED_TEMPLATES) {
    assert.equal(tpl.author, undefined, `${tpl.slug} omits unverified author`);
    assert.ok(tpl.skillMarkdown.includes('---'), `${tpl.slug} has YAML frontmatter`);
    assert.ok(!tpl.skillMarkdown.includes('github.com'), `${tpl.slug} has no fake GitHub URLs`);
    assert.ok(tpl.skillMarkdown.includes('Never Do'), `${tpl.slug} includes Never Do constraints`);
    assert.ok(tpl.skillMarkdown.includes('Section Blueprint'), `${tpl.slug} documents page sections`);
    assert.ok(tpl.palette.length >= 4, `${tpl.slug} has 4+ palette swatches`);
    for (const hex of tpl.palette) {
      assert.ok(isValidHexColor(hex), `${tpl.slug} swatch ${hex} is a valid hex color`);
    }
    assert.ok(tpl.sections.length >= 4, `${tpl.slug} defines 4+ real page sections`);
  }

  for (const cat of TEMPLATE_CATEGORIES) {
    if (cat === 'All') continue;
    assert.ok(
      SEED_TEMPLATES.some((t) => t.category === cat),
      `Category ${cat} has at least one website template`
    );
  }
});

test('filterAndSortTemplates filters by category, search query, and sorts deterministically', () => {
  const commerce = filterAndSortTemplates(SEED_TEMPLATES, '', 'Commerce', 'curated');
  assert.equal(commerce.length, 1);
  assert.equal(commerce[0].slug, 'forma-objects-commerce');

  const experimental = filterAndSortTemplates(SEED_TEMPLATES, '', 'Experimental', 'curated');
  assert.equal(experimental.length, 4);

  const bySection = filterAndSortTemplates(SEED_TEMPLATES, 'tasting menu', 'All', 'alphabetical');
  assert.equal(bySection.length, 1);
  assert.equal(bySection[0].slug, 'osteria-luce-hospitality');

  const alpha = filterAndSortTemplates(SEED_TEMPLATES, '', 'All', 'alphabetical');
  assert.equal(alpha[0].name, 'Aether OS 98');

  const reverseAlpha = filterAndSortTemplates(SEED_TEMPLATES, '', 'All', 'reverse-alphabetical');
  assert.equal(reverseAlpha[0].name, 'Vespera Cloud');

  const exportedJson = JSON.parse(generateTemplateJsonExport(SEED_TEMPLATES[0]));
  assert.equal(exportedJson.slug, SEED_TEMPLATES[0].slug);
  assert.equal('author' in exportedJson, false);
});
