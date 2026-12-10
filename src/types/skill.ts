export type SkillCategory =
  | 'Experimental'
  | 'Tactile'
  | 'Editorial'
  | 'Retro'
  | 'Minimal'
  | 'Brutalist'
  | 'Glass';

export type SkillLicense = 'MIT' | 'CC-BY-4.0' | 'Apache-2.0';

export type SortOption = 'curated' | 'alphabetical' | 'reverse-alphabetical';

export interface DesignAuthor {
  name: string;
  handle?: string;
  portfolioUrl?: string;
  avatarInitials?: string;
  avatarColor?: string;
}

export interface DesignTokens {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  primary: string;
  primaryText: string;
  border: string;
  radius: string;
  shadow: string;
  fontDisplay: string;
  fontBody: string;
}

export interface DesignSkill {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: SkillCategory;
  tags: string[];
  license: SkillLicense;
  author?: DesignAuthor;
  palette: string[];
  tokens: DesignTokens;
  previewVariant: string;
  skillMarkdown: string;
  agentsSnippet: string;
  cssVariables: string;
}
