import { DesignSkill, SkillCategory, SortOption } from '../types/skill';

export const SKILL_CATEGORIES: readonly ('All' | SkillCategory)[] = [
  'All',
  'Experimental',
  'Tactile',
  'Editorial',
  'Retro',
  'Minimal',
  'Brutalist',
  'Glass',
] as const;

export function sanitizeSlug(input: string): string {
  const normalized = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'custom-design-skill';
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function isValidHexColor(hex: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(hex.trim());
}

export function getContrastTextColor(hex: string): string {
  if (!isValidHexColor(hex)) return '#FFFFFF';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#141413' : '#FFFFFF';
}

export function filterAndSortSkills(
  skills: DesignSkill[],
  query: string,
  category: 'All' | SkillCategory,
  sortBy: SortOption
): DesignSkill[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = skills.filter((skill) => {
    const matchesCategory = category === 'All' || skill.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      skill.name,
      skill.slug,
      skill.tagline,
      skill.category,
      skill.license,
      skill.author?.name ?? '',
      skill.author?.handle ?? '',
      ...skill.tags,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === 'alphabetical') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'reverse-alphabetical') {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }

  return sorted;
}

export function generateSkillJsonExport(skill: DesignSkill): string {
  const payload: Record<string, unknown> = {
    id: skill.id,
    slug: skill.slug,
    name: skill.name,
    tagline: skill.tagline,
    category: skill.category,
    tags: skill.tags,
    license: skill.license,
    palette: skill.palette,
    tokens: skill.tokens,
    previewVariant: skill.previewVariant,
  };

  if (skill.author) {
    payload.author = skill.author;
  }

  return JSON.stringify(payload, null, 2);
}

export function formatCount(count: number): string {
  return new Intl.NumberFormat('en-US').format(count);
}
