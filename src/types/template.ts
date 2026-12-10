import { DesignAuthor, SkillLicense } from './skill';

export type TemplateCategory =
  | 'Experimental'
  | 'SaaS & AI'
  | 'Portfolio'
  | 'Agency'
  | 'Commerce'
  | 'Editorial'
  | 'Hospitality';

export type CatalogMode = 'all' | 'templates' | 'styles';

export interface WebsiteTemplate {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: TemplateCategory;
  tags: string[];
  license: SkillLicense;
  author?: DesignAuthor;
  palette: string[];
  sections: string[];
  templateVariant:
    | 'vespera-saas'
    | 'klara-folio'
    | 'forma-commerce'
    | 'kinetik-agency'
    | 'folio-editorial'
    | 'osteria-hospitality'
    | 'obsidian-motion'
    | 'solstice-brand'
    | 'aether-desktop-os'
    | 'hyperballistic-synth'
    | 'solaris-orbital'
    | 'kawaii-sticker-pop';
  skillMarkdown: string;
  agentsSnippet: string;
  cssVariables: string;
}
