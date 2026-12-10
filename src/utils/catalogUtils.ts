import { DesignSkill, SkillCategory, SortOption } from '../types/skill';
import {
  CatalogMode,
  TemplateCategory,
  WebsiteTemplate,
} from '../types/template';

export type UnifiedCategory = 'All' | TemplateCategory | SkillCategory;

export type CatalogItem =
  | {
      kind: 'template';
      id: string;
      slug: string;
      name: string;
      category: TemplateCategory;
      item: WebsiteTemplate;
    }
  | {
      kind: 'style';
      id: string;
      slug: string;
      name: string;
      category: SkillCategory;
      item: DesignSkill;
    };

export const UNIFIED_CATEGORIES: readonly UnifiedCategory[] = [
  'All',
  'Agency',
  'SaaS & AI',
  'Portfolio',
  'Commerce',
  'Editorial',
  'Hospitality',
  'Tactile',
  'Minimal',
  'Brutalist',
  'Retro',
  'Glass',
] as const;

export function buildUnifiedCatalog(
  templates: WebsiteTemplate[],
  skills: DesignSkill[]
): CatalogItem[] {
  // Lead with high-impact visual templates (agency + flagship websites) followed by design styles
  const templateItems: CatalogItem[] = templates.map((tpl) => ({
    kind: 'template',
    id: tpl.id,
    slug: tpl.slug,
    name: tpl.name,
    category: tpl.category,
    item: tpl,
  }));

  const styleItems: CatalogItem[] = skills.map((skill) => ({
    kind: 'style',
    id: skill.id,
    slug: skill.slug,
    name: skill.name,
    category: skill.category,
    item: skill,
  }));

  return [...templateItems, ...styleItems];
}

export function filterCatalogItems(
  items: CatalogItem[],
  options: {
    mode: CatalogMode;
    category: UnifiedCategory;
    query: string;
    sortBy: SortOption;
  }
): CatalogItem[] {
  const { mode, category, query, sortBy } = options;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = items.filter((entry) => {
    if (mode === 'templates' && entry.kind !== 'template') return false;
    if (mode === 'styles' && entry.kind !== 'style') return false;
    if (category !== 'All' && entry.category !== category) return false;
    if (!normalizedQuery) return true;

    const item = entry.item;
    const extraFields =
      entry.kind === 'template' ? entry.item.sections : [];

    const haystack = [
      item.name,
      item.slug,
      item.tagline,
      item.category,
      item.license,
      entry.kind,
      item.author?.name ?? '',
      item.author?.handle ?? '',
      ...item.tags,
      ...extraFields,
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

export function getSimilarCatalogItems(
  target: CatalogItem,
  allItems: CatalogItem[],
  limit = 6
): CatalogItem[] {
  const targetTags = new Set(target.item.tags.map((t) => t.toLowerCase()));

  const scored = allItems
    .filter((candidate) => candidate.id !== target.id)
    .map((candidate, index) => {
      let score = 0;
      if (candidate.category === target.category) score += 5;
      if (candidate.kind === target.kind) score += 2;
      for (const tag of candidate.item.tags) {
        if (targetTags.has(tag.toLowerCase())) {
          score += 1;
        }
      }
      return { candidate, score, index };
    });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.index - b.index;
  });

  return scored.slice(0, limit).map((s) => s.candidate);
}
