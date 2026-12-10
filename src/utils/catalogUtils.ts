import { DesignSkill, SkillCategory, SortOption } from '../types/skill';
import {
  CatalogMode,
  TemplateCategory,
  WebsiteTemplate,
} from '../types/template';
import { isValidHexColor } from './skillUtils';

export type UnifiedCategory = 'All' | TemplateCategory | SkillCategory;
export type VisualTone = 'dark' | 'light' | 'vivid';

export type CatalogItem =
  | {
      kind: 'template';
      id: string;
      slug: string;
      name: string;
      category: TemplateCategory;
      tone: VisualTone;
      item: WebsiteTemplate;
    }
  | {
      kind: 'style';
      id: string;
      slug: string;
      name: string;
      category: SkillCategory;
      tone: VisualTone;
      item: DesignSkill;
    };

export const UNIFIED_CATEGORIES: readonly UnifiedCategory[] = [
  'All',
  'Experimental',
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

/**
 * Classifies a hex canvas color into a dominant visual tone so the layout
 * spreader can keep dark, light, and vivid cards visually separated.
 */
export function classifyHexTone(hex: string): VisualTone {
  if (!isValidHexColor(hex)) return 'light';
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const sat = max === 0 ? 0 : (max - min) / max;

  if (sat >= 0.42 && lum >= 0.14 && lum <= 0.72) return 'vivid';
  if (lum < 0.26) return 'dark';
  return 'light';
}

function resolveTemplateTone(tpl: WebsiteTemplate): VisualTone {
  if (
    tpl.templateVariant === 'aether-desktop-os' ||
    tpl.templateVariant === 'hyperballistic-synth' ||
    tpl.templateVariant === 'kawaii-sticker-pop'
  ) {
    return 'vivid';
  }
  const primaryCanvas = tpl.palette[0] ?? '#FFFFFF';
  return classifyHexTone(primaryCanvas);
}

function resolveStyleTone(skill: DesignSkill): VisualTone {
  if (
    skill.previewVariant === 'claymorphism' ||
    skill.previewVariant === 'frosted-bento' ||
    skill.previewVariant === 'thermal-infrared' ||
    skill.previewVariant === 'risograph-overprint' ||
    skill.previewVariant === 'architectural-blueprint'
  ) {
    return 'vivid';
  }
  return classifyHexTone(skill.tokens.bg);
}

export function buildUnifiedCatalog(
  templates: WebsiteTemplate[],
  skills: DesignSkill[]
): CatalogItem[] {
  const templateItems: CatalogItem[] = templates.map((tpl) => ({
    kind: 'template',
    id: tpl.id,
    slug: tpl.slug,
    name: tpl.name,
    category: tpl.category,
    tone: resolveTemplateTone(tpl),
    item: tpl,
  }));

  const styleItems: CatalogItem[] = skills.map((skill) => ({
    kind: 'style',
    id: skill.id,
    slug: skill.slug,
    name: skill.name,
    category: skill.category,
    tone: resolveStyleTone(skill),
    item: skill,
  }));

  return spreadForVisualDiversity([...templateItems, ...styleItems], 3, 0);
}

/**
 * Deterministic 2D grid-aware spreader that maximizes visual contrast between
 * adjacent horizontal AND vertical cards (tone, category, and template/style kind).
 * Supports an optional seed for user-triggered "Remix Spread" shuffles.
 */
export function spreadForVisualDiversity(
  items: CatalogItem[],
  columns = 3,
  seed = 0
): CatalogItem[] {
  if (items.length <= 1) return [...items];

  const safeCols = Math.max(1, columns);
  // Deterministic seeded permutation of input pool so remixing produces fresh valid spreads
  const pool = [...items];
  if (seed > 0) {
    let state = (seed * 2654435761) >>> 0;
    for (let i = pool.length - 1; i > 0; i--) {
      state = (state * 1664525 + 1013904223) >>> 0;
      const j = state % (i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }

  const remaining = [...pool];
  const placed: CatalogItem[] = [];

  // Start with a high-impact dark or vivid website template when seed === 0 for a bold opening card
  if (seed === 0) {
    const heroIdx = remaining.findIndex(
      (c) => c.kind === 'template' && c.tone === 'dark'
    );
    if (heroIdx !== -1) {
      placed.push(remaining.splice(heroIdx, 1)[0]);
    }
  }

  const computeLocalPenalty = (
    grid: CatalogItem[],
    pos: number,
    candidate: CatalogItem
  ): number => {
    const col = pos % safeCols;
    const left = col > 0 ? grid[pos - 1] : null;
    const right =
      col < safeCols - 1 && pos + 1 < grid.length ? grid[pos + 1] : null;
    const above = pos >= safeCols ? grid[pos - safeCols] : null;
    const below = pos + safeCols < grid.length ? grid[pos + safeCols] : null;
    const diagLeft =
      col > 0 && pos >= safeCols ? grid[pos - safeCols - 1] : null;
    const diagRight =
      col < safeCols - 1 && pos >= safeCols ? grid[pos - safeCols + 1] : null;

    let penalty = 0;
    const horizontalNeighbors = [left, right];
    for (const neighbor of horizontalNeighbors) {
      if (!neighbor) continue;
      if (candidate.tone === neighbor.tone) penalty += 22;
      if (candidate.category === neighbor.category) penalty += 14;
      if (candidate.kind === neighbor.kind) penalty += 4;
    }

    const verticalNeighbors = [above, below];
    for (const neighbor of verticalNeighbors) {
      if (!neighbor) continue;
      if (candidate.tone === neighbor.tone) penalty += 14;
      if (candidate.category === neighbor.category) penalty += 11;
      if (candidate.kind === neighbor.kind) penalty += 3;
    }

    if (diagLeft && candidate.category === diagLeft.category) penalty += 2;
    if (diagRight && candidate.category === diagRight.category) penalty += 2;

    return penalty;
  };

  while (remaining.length > 0) {
    const pos = placed.length;
    const toneCounts: Record<VisualTone, number> = {
      dark: 0,
      light: 0,
      vivid: 0,
    };
    for (const item of remaining) {
      toneCounts[item.tone] += 1;
    }

    let bestIndex = 0;
    let bestScore = Number.POSITIVE_INFINITY;

    for (let i = 0; i < remaining.length; i++) {
      const candidate = remaining[i];
      // Base 2D neighbor collision penalty
      let score = computeLocalPenalty(placed, pos, candidate);

      // Prefer placing more abundant remaining tones when collision-free so rare tones
      // are preserved as visual separators through the final rows.
      score -= toneCounts[candidate.tone] * 1.4;

      // Slight bonus for surfacing website templates evenly throughout the board
      if (candidate.kind === 'template' && pos % 3 === 0) {
        score -= 1;
      }

      if (score < bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    placed.push(remaining.splice(bestIndex, 1)[0]);
  }

  // Deterministic refinement pass: swap pairs if doing so strictly lowers total grid collisions
  const totalGridPenalty = (grid: CatalogItem[]): number => {
    let total = 0;
    for (let i = 0; i < grid.length; i++) {
      total += computeLocalPenalty(grid, i, grid[i]);
    }
    return total;
  };

  let currentPenalty = totalGridPenalty(placed);
  for (let pass = 0; pass < 3; pass++) {
    let improved = false;
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        [placed[i], placed[j]] = [placed[j], placed[i]];
        const candidatePenalty = totalGridPenalty(placed);
        if (candidatePenalty < currentPenalty) {
          currentPenalty = candidatePenalty;
          improved = true;
        } else {
          [placed[i], placed[j]] = [placed[j], placed[i]];
        }
      }
    }
    if (!improved) break;
  }

  return placed;
}

export function filterCatalogItems(
  items: CatalogItem[],
  options: {
    mode: CatalogMode;
    category: UnifiedCategory;
    query: string;
    sortBy: SortOption;
    columns?: number;
    spreadSeed?: number;
  }
): CatalogItem[] {
  const {
    mode,
    category,
    query,
    sortBy,
    columns = 3,
    spreadSeed = 0,
  } = options;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = items.filter((entry) => {
    if (mode === 'templates' && entry.kind !== 'template') return false;
    if (mode === 'styles' && entry.kind !== 'style') return false;
    if (category !== 'All' && entry.category !== category) return false;
    if (!normalizedQuery) return true;

    const item = entry.item;
    const extraFields = entry.kind === 'template' ? entry.item.sections : [];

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

  if (sortBy === 'alphabetical') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'reverse-alphabetical') {
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  }

  return spreadForVisualDiversity(filtered, columns, spreadSeed);
}

export function getSimilarCatalogItems(
  target: CatalogItem,
  allItems: CatalogItem[],
  limit = 4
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
