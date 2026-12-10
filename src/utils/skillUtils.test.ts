import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_SKILLS } from '../data/skills';
import {
  filterAndSortSkills,
  generateSkillJsonExport,
  isValidHexColor,
  sanitizeSlug,
} from './skillUtils';
import { DesignSkill } from '../types/skill';

test('seed catalog contains 22 unique complete design styles with valid palettes and zero fabricated authors', () => {
  assert.equal(SEED_SKILLS.length, 22);
  const slugs = new Set(SEED_SKILLS.map((s) => s.slug));
  assert.equal(slugs.size, SEED_SKILLS.length);

  const categoryCounts: Record<string, number> = {};
  for (const skill of SEED_SKILLS) {
    categoryCounts[skill.category] = (categoryCounts[skill.category] ?? 0) + 1;
    assert.equal(skill.author, undefined, `${skill.slug} omits unverified author`);
    assert.ok(skill.skillMarkdown.includes('---'), `${skill.slug} has YAML frontmatter`);
    assert.ok(!skill.skillMarkdown.includes('github.com'), `${skill.slug} has no fake GitHub URLs`);
    assert.ok(skill.skillMarkdown.includes('Never Do'), `${skill.slug} defines Never Do constraints`);
    assert.ok(skill.palette.length >= 4, `${skill.slug} has 4+ hex swatches`);
    for (const hex of skill.palette) {
      assert.ok(isValidHexColor(hex), `${skill.slug} swatch ${hex} is a valid hex color`);
    }
  }

  for (const cat of ['Experimental', 'Tactile', 'Editorial', 'Retro', 'Minimal', 'Brutalist', 'Glass']) {
    assert.ok((categoryCounts[cat] ?? 0) >= 2, `${cat} has at least 2 curated styles`);
  }
});

test('sanitizeSlug normalizes punctuation and whitespace', () => {
  assert.equal(sanitizeSlug('Soft 3D Claymorphism!'), 'soft-3d-claymorphism');
  assert.equal(sanitizeSlug('   Kyoto / Paper — Minimal  '), 'kyoto-paper-minimal');
  assert.equal(sanitizeSlug('!!!'), 'custom-design-skill');
});

test('filterAndSortSkills filters by category, query, optional author, and sorts deterministically', () => {
  const retroOnly = filterAndSortSkills(SEED_SKILLS, '', 'Retro', 'curated');
  assert.equal(retroOnly.length, 2);
  assert.ok(retroOnly.some((s) => s.slug === '16-bit-retro-pixel'));
  assert.ok(retroOnly.some((s) => s.slug === 'crt-phosphor-terminal'));

  const byTag = filterAndSortSkills(SEED_SKILLS, 'washi', 'All', 'curated');
  assert.equal(byTag.length, 1);
  assert.equal(byTag[0].slug, 'kyoto-paper-minimal');

  const empty = filterAndSortSkills(SEED_SKILLS, 'nonexistent-xyz-theme', 'All', 'curated');
  assert.equal(empty.length, 0);

  const alpha = filterAndSortSkills(SEED_SKILLS, '', 'All', 'alphabetical');
  assert.equal(alpha[0].name, '16-Bit Retro Pixel');

  const reverseAlpha = filterAndSortSkills(SEED_SKILLS, '', 'All', 'reverse-alphabetical');
  assert.equal(reverseAlpha[0].name, 'Warm Kinetic Agency');

  // Verify optional author still participates in search and JSON export when present
  const attributedSkill: DesignSkill = {
    ...SEED_SKILLS[0],
    id: 'test-attributed',
    slug: 'test-attributed',
    author: { name: 'Real Creator', handle: '@realcreator' },
  };
  const foundByAuthor = filterAndSortSkills(
    [attributedSkill, ...SEED_SKILLS],
    'realcreator',
    'All',
    'curated'
  );
  assert.equal(foundByAuthor.length, 1);

  const unattributedJson = JSON.parse(generateSkillJsonExport(SEED_SKILLS[0]));
  assert.equal('author' in unattributedJson, false);

  const attributedJson = JSON.parse(generateSkillJsonExport(attributedSkill));
  assert.equal(attributedJson.author.name, 'Real Creator');
});
