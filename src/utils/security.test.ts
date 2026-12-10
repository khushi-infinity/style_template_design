import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeDownloadFilename,
  sanitizeExternalUrl,
} from './security';

test('sanitizeExternalUrl allows only http and https URLs and blocks script/data schemes', () => {
  assert.equal(
    sanitizeExternalUrl('https://example.com/portfolio'),
    'https://example.com/portfolio'
  );
  assert.equal(
    sanitizeExternalUrl('http://studio.example.org/work?id=1'),
    'http://studio.example.org/work?id=1'
  );

  // Dangerous schemes must be rejected
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('  JAVASCRIPT:alert(document.domain)  '), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeExternalUrl('vbscript:msgbox(1)'), null);
  assert.equal(sanitizeExternalUrl('file:///etc/passwd'), null);
  assert.equal(sanitizeExternalUrl('not-a-valid-url'), null);
  assert.equal(sanitizeExternalUrl(''), null);
  assert.equal(sanitizeExternalUrl(undefined), null);
});

test('sanitizeDownloadFilename strips path traversal and enforces .md suffix', () => {
  assert.equal(
    sanitizeDownloadFilename('vespera-ai-saas-SKILL.md'),
    'vespera-ai-saas-SKILL.md'
  );
  assert.equal(
    sanitizeDownloadFilename('../../etc/passwd'),
    'passwd.md'
  );
  assert.equal(
    sanitizeDownloadFilename('..\\..\\secret<script>.md'),
    'secret-script-.md'
  );
  assert.equal(sanitizeDownloadFilename('///'), 'design-skill.md');
});
