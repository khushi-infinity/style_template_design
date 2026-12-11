import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_TEMPLATES } from '../data/templates';
import {
  filterAndSortTemplates,
  generateTemplateJsonExport,
} from './templateUtils';
import { isValidHexColor } from './skillUtils';
import { sanitizeExternalUrl } from './security';

test('seed templates hold three curated contrasting 3D templates with accurate attribution', () => {
  assert.equal(SEED_TEMPLATES.length, 3);

  const terrava = SEED_TEMPLATES[0];
  assert.equal(terrava.slug, 'terrava-studio');
  assert.equal(terrava.category, 'Agency');
  assert.equal(terrava.author, undefined);

  const maren = SEED_TEMPLATES[1];
  assert.equal(maren.slug, 'maren-holt-3d');
  assert.equal(maren.category, 'Portfolio');
  assert.equal(maren.author?.name, 'Nurmukhammad');
  assert.equal(maren.sourceLabel, 'Framer Marketplace');
  assert.ok(sanitizeExternalUrl(maren.author?.portfolioUrl));
  assert.ok(sanitizeExternalUrl(maren.sourceUrl));

  const vanguard = SEED_TEMPLATES[2];
  assert.equal(vanguard.slug, 'vanguard-bold-studio');
  assert.equal(vanguard.category, 'Creative Lab');
  assert.equal(vanguard.author?.name, 'Viktor Oddy (MotionSites)');
  assert.equal(vanguard.sourceLabel, 'Recordmee Agency');
  assert.ok(sanitizeExternalUrl(vanguard.author?.portfolioUrl));
  assert.ok(sanitizeExternalUrl(vanguard.sourceUrl));

  for (const tpl of SEED_TEMPLATES) {
    assert.ok(tpl.tags.includes('3d'));
    assert.ok(tpl.skillMarkdown.includes('---'));
    assert.ok(tpl.skillMarkdown.includes('Never Do'));
    assert.ok(tpl.palette.length >= 4);
    for (const hex of tpl.palette) {
      assert.ok(isValidHexColor(hex), `Swatch ${hex} is valid`);
    }
    assert.ok(tpl.sections.length >= 4);
  }
});

test('filterAndSortTemplates filters by category, search query, and exports clean JSON', () => {
  const creativeLab = filterAndSortTemplates(
    SEED_TEMPLATES,
    '',
    'Creative Lab',
    'curated'
  );
  assert.equal(creativeLab.length, 1);
  assert.equal(creativeLab[0].slug, 'vanguard-bold-studio');

  const byCreator = filterAndSortTemplates(
    SEED_TEMPLATES,
    'motionsites',
    'All',
    'curated'
  );
  assert.equal(byCreator.length, 1);
  assert.equal(byCreator[0].slug, 'vanguard-bold-studio');

  const terravaJson = JSON.parse(generateTemplateJsonExport(SEED_TEMPLATES[0]));
  assert.equal('author' in terravaJson, false);
  assert.equal('sourceUrl' in terravaJson, false);

  const vanguardJson = JSON.parse(generateTemplateJsonExport(SEED_TEMPLATES[2]));
  assert.equal(vanguardJson.author.name, 'Viktor Oddy (MotionSites)');
  assert.equal(
    vanguardJson.sourceUrl,
    'https://recordmee.com/sections/agency'
  );
});
