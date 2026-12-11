import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getContrastTextColor,
  getInitials,
  isValidHexColor,
  sanitizeSlug,
} from './skillUtils';

test('sanitizeSlug normalizes template titles cleanly', () => {
  assert.equal(sanitizeSlug('Maren Holt 3D!'), 'maren-holt-3d');
  assert.equal(sanitizeSlug('   Terrava / Studio — 3D  '), 'terrava-studio-3d');
  assert.equal(sanitizeSlug('!!!'), 'custom-template');
});

test('isValidHexColor and getContrastTextColor handle light and dark surfaces accurately', () => {
  assert.equal(isValidHexColor('#111312'), true);
  assert.equal(isValidHexColor('#EFECE4'), true);
  assert.equal(isValidHexColor('#fff'), false);
  assert.equal(isValidHexColor('not-a-hex'), false);

  assert.equal(getContrastTextColor('#111312'), '#FFFFFF');
  assert.equal(getContrastTextColor('#EFECE4'), '#141413');
});

test('getInitials generates clean 2-character monograms', () => {
  assert.equal(getInitials('Nurmukhammad'), 'NU');
  assert.equal(getInitials('Maren Holt'), 'MH');
  assert.equal(getInitials(''), 'DS');
});
