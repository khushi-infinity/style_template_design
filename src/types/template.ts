export type TemplateCategory =
  | 'Agency'
  | 'Product 3D'
  | 'SaaS & AI'
  | 'Portfolio'
  | 'Commerce'
  | 'Architecture'
  | 'Spatial OS'
  | 'Creative Lab';

export type TemplateVariant =
  | 'terrava-studio'
  | 'maren-holt-3d'
  | 'vanguard-bold-studio';

export type TemplateLicense =
  | 'MIT'
  | 'CC-BY-4.0'
  | 'Apache-2.0'
  | 'Framer Community'
  | 'Creator Attribution';

export interface DesignAuthor {
  name: string;
  handle?: string;
  portfolioUrl?: string;
  avatarInitials?: string;
  avatarColor?: string;
}

export interface WebsiteTemplate {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: TemplateCategory;
  tags: string[];
  license: TemplateLicense;
  author?: DesignAuthor;
  sourceUrl?: string;
  sourceLabel?: string;
  palette: string[]; // 4–5 hex codes
  sections: string[]; // Ordered page blueprint sections
  templateVariant: TemplateVariant;
  skillMarkdown: string; // Agent-ready SKILL.md prompt
  agentsSnippet: string; // Concise AGENTS.md ruleset
  cssVariables: string; // Copy-ready :root CSS tokens
}

export type SortOption = 'curated' | 'alphabetical' | 'reverse-alphabetical';
