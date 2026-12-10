/**
 * Security utilities for validating external URLs and download filenames.
 */

const ALLOWED_URL_PROTOCOLS = new Set(['http:', 'https:']);

/**
 * Validates that an external URL uses a safe web scheme (`http:` or `https:`).
 * Blocks `javascript:`, `data:`, `vbscript:`, and malformed URLs.
 */
export function sanitizeExternalUrl(rawUrl?: string | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_URL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Sanitizes a generated download filename by stripping path traversal segments,
 * directory separators, control characters, and enforcing a safe `.md` suffix.
 */
export function sanitizeDownloadFilename(rawName: string): string {
  const baseOnly = rawName
    .replace(/\\/g, '/')
    .split('/')
    .pop() ?? 'design-skill.md';

  const cleaned = baseOnly
    .replace(/\.\.+/g, '.')
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);

  if (!cleaned || cleaned === '.md' || cleaned === '.') {
    return 'design-skill.md';
  }

  return cleaned.toLowerCase().endsWith('.md') ? cleaned : `${cleaned}.md`;
}
