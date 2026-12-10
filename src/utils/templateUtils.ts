import { SortOption } from '../types/skill';
import { TemplateCategory, WebsiteTemplate } from '../types/template';

export const TEMPLATE_CATEGORIES: readonly ('All' | TemplateCategory)[] = [
  'All',
  'Experimental',
  'SaaS & AI',
  'Portfolio',
  'Agency',
  'Commerce',
  'Editorial',
  'Hospitality',
] as const;

export function filterAndSortTemplates(
  templates: WebsiteTemplate[],
  query: string,
  category: 'All' | TemplateCategory,
  sortBy: SortOption
): WebsiteTemplate[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = templates.filter((tpl) => {
    const matchesCategory = category === 'All' || tpl.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      tpl.name,
      tpl.slug,
      tpl.tagline,
      tpl.category,
      tpl.license,
      tpl.author?.name ?? '',
      tpl.author?.handle ?? '',
      ...tpl.tags,
      ...tpl.sections,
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

export function generateTemplateJsonExport(template: WebsiteTemplate): string {
  const payload: Record<string, unknown> = {
    id: template.id,
    slug: template.slug,
    name: template.name,
    tagline: template.tagline,
    category: template.category,
    tags: template.tags,
    license: template.license,
    palette: template.palette,
    sections: template.sections,
    templateVariant: template.templateVariant,
  };

  if (template.author) {
    payload.author = template.author;
  }

  return JSON.stringify(payload, null, 2);
}
