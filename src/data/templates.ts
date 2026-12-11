import { WebsiteTemplate } from '../types/template';

export const SEED_TEMPLATES: WebsiteTemplate[] = [
  {
    id: 'tpl-terrava-studio',
    slug: 'terrava-studio',
    name: 'Terrava Studio',
    tagline:
      'Full-bleed dark basalt-and-moss 3D agency flagship with Swiss typography and staggered case plates.',
    category: 'Agency',
    tags: ['3d', 'agency', 'editorial', 'sculptural', 'dark', 'minimal'],
    license: 'MIT',
    palette: ['#111312', '#191B19', '#F4F3EF', '#8B9189', '#6EA83C'],
    sections: [
      'Three-Zone Navigation',
      'Full-Bleed 3D Hero with Parallax',
      'Asymmetric Case Study Plates',
      'Hairline Practice Index',
      'Validated Inquiry Footer',
    ],
    templateVariant: 'terrava-studio',
    skillMarkdown: `---
name: terrava-studio
type: website-template
category: Agency
license: MIT
---

# Terrava Studio — Sculptural 3D Agency Template

## Design Direction
Full-bleed matte charcoal stage (\`#111312\`) anchored by a photoreal floating volcanic basalt and emerald moss 3D sculpture alongside light-weight Swiss typography.

## Color Palette
- **Canvas**: \`#111312\`
- **Surface**: \`#191B19\`
- **Primary Ink**: \`#F4F3EF\`
- **Muted Ink**: \`#8B9189\`
- **Moss Accent**: \`#6EA83C\`

## Typography
- **Display**: \`Plus Jakarta Sans\` Light (300), \`tracking-[-0.04em]\`, \`leading-[0.98]\`, \`text-wrap: balance\`.
- **Body**: \`Plus Jakarta Sans\` Regular (400), 14px–16px.
- **Numerals**: \`JetBrains Mono\` with \`tabular-nums\`.

## Section Blueprint
1. **Three-Zone Header**: Lowercase wordmark, three plain links, one inquiry link.
2. **Full-Bleed 3D Hero**: Photoreal floating sculpture with cursor parallax and open negative space.
3. **Selected Works**: Full-width lead plate followed by an asymmetric 7/5 split with expandable project outcomes.
4. **Practice Index**: Hairline-divided capability rows without nested cards.
5. **Inquiry Footer**: Minimalist validated email and project brief form.

## Never Do
- Never trap the hero 3D sculpture inside a bordered box beside toggle panels.
- Never add fake telemetry readouts or decorative pulsing status dots.
- Never wrap metadata in pill badges; use unboxed text with \`·\` separators.
`,
    agentsSnippet: `## Terrava Studio (AGENTS.md)
- Palette: #111312 canvas, #191B19 surface, #F4F3EF ink, #8B9189 muted, #6EA83C moss accent.
- Hero: Full-bleed studio 3D sculpture render with cursor parallax and light-weight Swiss display type.
- Flow: Hero -> asymmetric 3D case plates -> hairline practice index -> validated inquiry footer.
- Guardrails: Zero pill badges on metadata, zero boxed hero widgets, zero fake telemetry.`,
    cssVariables: `:root {
  --terrava-bg: #111312;
  --terrava-surface: #191B19;
  --terrava-ink: #F4F3EF;
  --terrava-muted: #8B9189;
  --terrava-accent: #6EA83C;
  --terrava-hairline: rgba(244, 243, 239, 0.12);
}`,
  },
  {
    id: 'tpl-maren-holt-3d',
    slug: 'maren-holt-3d',
    name: 'Maren Holt 3D',
    tagline:
      'Sunlit travertine 3D museum portfolio with walkable halls, live floor plan navigation, and a calm side panel.',
    category: 'Portfolio',
    tags: [
      '3d',
      'framer',
      'portfolio',
      'museum',
      'architecture',
      'light',
      'objects',
    ],
    license: 'Framer Community',
    author: {
      name: 'Nurmukhammad',
      handle: '@nurmukhammad',
      portfolioUrl: 'https://www.framer.com/@nurmukhammad/',
      avatarInitials: 'NM',
      avatarColor: '#171614',
    },
    sourceUrl: 'https://www.framer.com/marketplace/templates/maren-holt-3d/',
    sourceLabel: 'Framer Marketplace',
    palette: ['#EFECE4', '#FAF8F4', '#171614', '#7A756B', '#204ECF'],
    sections: [
      'Sunlit Three-Hall 3D Travertine Stage',
      'Floating Ivory Menu Strip',
      'Interactive SVG Floor Plan & Walk Controls',
      'Architectural Opening Placard',
      'Calm Slide-Over Collection, Journal & Contact Drawer',
    ],
    templateVariant: 'maren-holt-3d',
    skillMarkdown: `---
name: maren-holt-3d
type: website-template
category: Portfolio
license: Framer Community
creator: Nurmukhammad (@nurmukhammad)
source: https://www.framer.com/marketplace/templates/maren-holt-3d/
---

# Maren Holt 3D — Walkable Sunlit Museum Portfolio

## Design Direction
Inspired by Nurmukhammad's Framer Marketplace template **Maren Holt 3D**. Replaces standard scrolling portfolio grids with a sunlit three-hall travertine museum where visitors step between spaces using a live floor plan and inspect individual objects in a calm architectural side panel without leaving the room.

## Color Palette
- **Travertine Stage**: \`#EFECE4\`
- **Ivory Placard**: \`#FAF8F4\`
- **Charcoal Ink**: \`#171614\`
- **Stone Muted**: \`#7A756B\`
- **Cobalt Glass Accent**: \`#204ECF\`

## Typography
- **Display & UI**: \`Plus Jakarta Sans\` Medium (500) / SemiBold (600), tight negative tracking (\`-0.03em\`).
- **Index & Specs**: \`JetBrains Mono\` with \`tabular-nums\` for dimensions, years, and gallery counters.

## Section Blueprint
1. **Sunlit Museum Stage**: Full-bleed travertine interior with oval skylights, reflective limestone floor, and subtle cursor parallax.
2. **Floating Ivory Top Strip**: Sharp-cornered architectural navigation (\`Museum\`, \`Collection\`, \`About\`, \`Services\`, \`Journal\`, \`Contact\`).
3. **Interactive Floor Plan**: Live organic 3-hall SVG outline with clickable work markers and \`Previous\` / \`Next\` stepping.
4. **Opening Placard**: Bottom-left crisp ivory card with designer title and \`Enter the museum\` action.
5. **Calm Side Panel**: Slide-over right drawer displaying collection works, object specifications, studio notes, journal essays, and a validated contact form.

## Never Do
- Never clutter the sunlit architectural scene with rounded neon glass pills or dark dashboard chrome.
- Never force page reloads or jump away from the 3D museum room when inspecting a single object.
- Never replace calm architectural typography with heavy drop shadows or ornamental badges.
`,
    agentsSnippet: `## Maren Holt 3D (AGENTS.md)
- Palette: #EFECE4 sunlit travertine, #FAF8F4 ivory placard, #171614 charcoal ink, #7A756B muted stone, #204ECF cobalt accent.
- Layout: 100% full-bleed sunlit 3D museum room, sharp-cornered ivory top-right menu + live SVG floor plan, bottom-left museum placard, calm right-side drawer.
- Interactions: Walk across three halls via floor plan dots or Previous/Next; inspect objects, journal, and contact form inside the slide-over drawer.
- Guardrails: Zero rounded candy pills, zero dark dashboard boxes, preserve sunlit negative space.`,
    cssVariables: `:root {
  --maren-bg: #EFECE4;
  --maren-placard: #FAF8F4;
  --maren-ink: #171614;
  --maren-muted: #7A756B;
  --maren-accent: #204ECF;
  --maren-hairline: rgba(23, 22, 20, 0.12);
}`,
  },
  {
    id: 'tpl-vanguard-bold-studio',
    slug: 'vanguard-bold-studio',
    name: 'Vanguard Bold Studio',
    tagline:
      'High-impact crimson 3D collective hero with brutalist condensed display type, monochrome case plates, and obsidian manifesto sections.',
    category: 'Creative Lab',
    tags: [
      '3d',
      'recordmee',
      'motionsites',
      'agency',
      'crimson',
      'brutalist',
      'vivid',
      'characters',
    ],
    license: 'Creator Attribution',
    author: {
      name: 'Viktor Oddy (MotionSites)',
      handle: 'motionsites.ai',
      portfolioUrl: 'https://motionsites.ai/',
      avatarInitials: 'VO',
      avatarColor: '#B41522',
    },
    sourceUrl: 'https://recordmee.com/sections/agency',
    sourceLabel: 'Recordmee Agency',
    palette: ['#B41522', '#050505', '#FFFFFF', '#E62837', '#8E9092'],
    sections: [
      'Crimson 3D Hero with Stacked Condensed Display',
      '01 / Selected Work Monochrome Plates',
      '02 / Studio Impact & Manifesto Pillars',
      '03 / Numbered Discipline Index',
      '04 / Ready To Lead Brief Footer',
    ],
    templateVariant: 'vanguard-bold-studio',
    skillMarkdown: `---
name: vanguard-bold-studio
type: website-template
category: Creative Lab
license: Creator Attribution
creator: Viktor Oddy (MotionSites)
source: https://recordmee.com/sections/agency
reference_live: https://vanguardstudio.pro/
---

# Vanguard Bold Studio — Crimson 3D Agency Collective

## Attribution & Origin
Recreated from the **Bold Studio (Vanguard)** agency showcase featured on **Recordmee** (\`recordmee.com/sections/agency\`). Originating from **MotionSites** (\`motionsites.ai\`, operated by **Viktor Oddy**) and deployed as a full creative agency lookbook at \`vanguardstudio.pro\`, pairing saturated studio crimson 3D character art with ultra-heavy condensed display typography (originally \`PODIUM Sharp\` by Capitalics Warsaw Type Foundry; implemented with \`Anton\`).

## Color Palette
- **Studio Crimson**: \`#B41522\`
- **Obsidian Canvas**: \`#050505\`
- **Pure White Ink**: \`#FFFFFF\`
- **Signal Crimson Accent**: \`#E62837\`
- **Steel Muted Ink**: \`#8E9092\`

## Typography
- **Display**: \`Anton\` (or \`PODIUM Sharp 4.11\`) all-caps condensed, \`leading-[0.89]\`, stacked three-line hero statement (\`DESIGN. / DISRUPT. / CONQUER.\`).
- **Body**: \`Plus Jakarta Sans\` Regular/Medium (14px) with crisp white-on-crimson and silver-on-obsidian contrast.
- **Section Codes & Metrics**: \`JetBrains Mono\` uppercase tracked labels (\`01 / SELECTED WORK\`) with \`tabular-nums\`.

## Section Blueprint
1. **Full-Bleed Crimson 3D Hero**: Deep crimson studio backdrop with right-anchored sculptural 3D guardians, left-aligned stacked display type, \`SEE OUR WORK\` action, and bottom \`250+ / 95% / 10+\` credentials.
2. **01 / Selected Work**: Pitch-obsidian staggered 2-column monochrome architectural and editorial case plates with expandable scope & outcome briefs.
3. **02 / The Studio**: \`SMALL TEAM. OUTSIZED IMPACT.\` overview, \`18+ / 42 / 11\` metrics, and interactive \`WE REJECT THE EXPECTED.\` pillars.
4. **03 / What We Do**: Four hairline-divided numbered capability rows with crimson hover wash.
5. **04 / Start Something**: High-contrast dark crimson closing brief form and \`VANGUARDSTUDIO.PRO\` footer bar.

## Never Do
- Never mute the hero crimson into washed-out pastel pink or beige.
- Never soften the sharp architectural buttons into bubbly rounded pills.
- Never crowd the left typography zone with competing 3D objects.
`,
    agentsSnippet: `## Vanguard Bold Studio (AGENTS.md)
- Origin & Credit: Bold Studio / Vanguard from Recordmee Agency (recordmee.com/sections/agency), originally created by Viktor Oddy / MotionSites (motionsites.ai) and live at vanguardstudio.pro.
- Palette: #B41522 studio crimson, #050505 obsidian canvas, #FFFFFF pure ink, #E62837 signal accent, #8E9092 muted steel.
- Hero: Full-bleed crimson gradient stage, right-anchored 3D sculptural render with parallax, ultra-condensed stacked DESIGN. / DISRUPT. / CONQUER. display type, sharp-cornered CTA, 250+ / 95% / 10+ metrics.
- Below Fold: Obsidian staggered monochrome plates (Astra House, Neon District, Form No. 07), Studio manifesto pillars, numbered discipline index, validated brief footer.`,
    cssVariables: `:root {
  --vanguard-crimson: #B41522;
  --vanguard-obsidian: #050505;
  --vanguard-ink: #FFFFFF;
  --vanguard-signal: #E62837;
  --vanguard-muted: #8E9092;
  --vanguard-hairline: rgba(255, 255, 255, 0.12);
}`,
  },
];

