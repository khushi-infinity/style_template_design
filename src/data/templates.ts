import { WebsiteTemplate } from '../types/template';

export const SEED_TEMPLATES: WebsiteTemplate[] = [
  {
    id: 'tpl-vespera-saas',
    slug: 'vespera-ai-saas',
    name: 'Vespera Cloud',
    tagline:
      'Complete obsidian-dark AI & developer SaaS landing page with hairline top bar, CLI launch hero, asymmetric latency bento, and interactive monthly/annual pricing.',
    category: 'SaaS & AI',
    tags: ['saas', 'ai', 'landing-page', 'pricing', 'bento', 'dark', 'website-template'],
    license: 'MIT',
    palette: ['#0B0C0F', '#14161C', '#262934', '#38BDF8', '#F4F5F7'],
    sections: [
      'Top Navigation',
      'Launch Hero',
      'Bento Capabilities',
      'Interactive Pricing',
      'Footer',
    ],
    templateVariant: 'vespera-saas',
    skillMarkdown: `---
name: Vespera Cloud — AI SaaS Website Template
slug: vespera-ai-saas
type: website-template
category: SaaS & AI
license: MIT
---

# Vespera Cloud — Full Website Template Skill

## 1. Template Architecture & Purpose
Vespera Cloud is a complete, conversion-ready software and AI infrastructure landing page modeled after precision developer platforms. It replaces noisy neon SaaS clichés with disciplined obsidian luminance steps (\`#0B0C0F\` -> \`#14161C\`), crisp \`1px\` graphite hairlines, and high-trust tabular performance benchmarks.

## 2. Section Blueprint (Top to Bottom)
1. **Top Navigation (3-Zone Contract):** Wordmark left (\`Vespera\`), 4 concise text links center (\`Platform\`, \`Benchmarks\`, \`Pricing\`, \`Docs\`), single solid optical-white CTA button right (\`Start Building\`).
2. **Launch Hero:** Centered editorial headline (\`Ship deterministic inference at edge speed.\`), concise 2-line deck, dual action bar (primary white CTA + CLI snippet), and a 3-metric hairline proof strip (\`14.2 ms\`, \`99.99%\`, \`42 Pops\`).
3. **Bento Capabilities (Asymmetric 7/5 Grid):** Wide left regional latency distribution card with tabular bars paired with a compact right zero-retention security card.
4. **Interactive Pricing Band:** Clean segmented \`Monthly\` / \`Annual (-20%)\` toggle driving 3 balanced cards (\`Starter\`, \`Team\` highlighted with \`#38BDF8\` hairline, \`Enterprise\`).
5. **Quiet Footer:** Single-row wordmark and links separated by a \`1px solid #262934\` top rule.

## 3. Color Palette & Tokens
- **Canvas:** \`#0B0C0F\`
- **Surface Card:** \`#14161C\` with \`1px solid #262934\` and \`inset 0 1px 0 rgba(255,255,255,0.06)\`
- **Primary CTA:** \`#F4F5F7\` background with \`#0B0C0F\` ink
- **Signal Accent:** \`#38BDF8\` (strictly for active tier highlight and positive numeric bars)
- **Muted Ink:** \`#94A3B8\`

## 4. Typography & Layout Math
- Display & UI: \`Plus Jakarta Sans\` (\`-0.035em\` hero tracking, \`600\` SemiBold).
- Metrics & CLI: \`JetBrains Mono\` with \`tabular-nums\`.
- Container max-width \`1040px\`, card radius \`12px\`, control radius \`8px\`.

## 5. Explicit "Never Do" Constraints
- **Never** add glowing purple/magenta radial blobs or animated particle meshes behind the hero.
- **Never** wrap static badges or tier labels in bright neon pills.
- **Never** render fake terminal logs or pulsing green status dots in the header or footer.`,
    agentsSnippet: `# AGENTS.md — Vespera Cloud Website Template (MIT)

- Page Structure: 3-zone navbar -> centered CLI hero + 3-stat proof strip -> asymmetric 7/5 bento -> interactive Monthly/Annual 3-tier pricing -> quiet hairline footer.
- Palette: #0B0C0F canvas, #14161C cards, #262934 1px borders, #F4F5F7 primary buttons (#0B0C0F ink), #38BDF8 active accent.
- Typography: Plus Jakarta Sans (-0.035em display) + JetBrains Mono tabular-nums for latency and pricing.
- Never Do: No purple neon gradients, no pulsing dots, no generic 4-column icon feature lists.`,
    cssVariables: `/* Vespera Cloud Website Template | MIT */
:root {
  --tpl-bg: #0B0C0F;
  --tpl-surface: #14161C;
  --tpl-border: #262934;
  --tpl-text: #F4F5F7;
  --tpl-muted: #94A3B8;
  --tpl-accent: #38BDF8;
  --tpl-radius: 12px;
}`,
  },
  {
    id: 'tpl-klara-folio',
    slug: 'klara-vogt-folio',
    name: 'Klara Vogt Folio',
    tagline:
      'Gallery-stark Swiss creative director portfolio website with monumental typography, interactive expandable Selected Works index, and minimal contact footer.',
    category: 'Portfolio',
    tags: ['portfolio', 'designer', 'swiss', 'minimal', 'monochrome', 'website-template'],
    license: 'CC-BY-4.0',
    palette: ['#FFFFFF', '#F7F7F5', '#E5E5E0', '#0A0A0A', '#6E6E6A'],
    sections: [
      'Minimal Nav',
      'Monumental Hero',
      'Selected Works Archive',
      'Contact Footer',
    ],
    templateVariant: 'klara-folio',
    skillMarkdown: `---
name: Klara Vogt Folio — Creative Director Portfolio Template
slug: klara-vogt-folio
type: website-template
category: Portfolio
license: CC-BY-4.0
---

# Klara Vogt Folio — Full Website Template Skill

## 1. Template Architecture & Purpose
Klara Vogt Folio is an architectural, gallery-white portfolio website built for independent design directors, studios, and photographers. Every visual decision prioritizes quiet typographic authority, generous negative space, and an interactive tabular project index that reveals structured case-study briefs inline.

## 2. Section Blueprint (Top to Bottom)
1. **Minimal Top Bar:** Wordmark left (\`Klara Vogt\`), 3 clean text links (\`Selected Index\`, \`Practice\`, \`Contact\`), and location/year marker right.
2. **Monumental Statement Hero:** Ultra-tight oversized headline (\`Independent director shaping brand systems & digital architecture.\`), 2-column sub-row pairing studio bio left with current booking availability right.
3. **Selected Works Archive (Interactive Table):** 4 structured project rows separated by \`1px solid #E5E5E0\` rules showing index number, client name, discipline, and year. Clicking any row reveals the case study summary, deliverables, and orthographic wireframe graphic.
4. **Contact Footer:** Quiet studio email, address, and copyright separated by a \`1px solid #E5E5E0\` top rule.

## 3. Color Palette & Tokens
- **Gallery Canvas:** \`#FFFFFF\`
- **Frame Surface:** \`#F7F7F5\`
- **Hairline Rule:** \`#E5E5E0\`
- **Carbon Ink:** \`#0A0A0A\`
- **Caption Gray:** \`#6E6E6A\`

## 4. Typography & Layout Math
- Display & Body: \`Plus Jakarta Sans\` (oversized \`-0.04em\` hero, \`14px–15px\` body prose).
- Index Numbers & Years: \`JetBrains Mono\` with \`tabular-nums\`.
- Zero drop shadows across the entire document.

## 5. Explicit "Never Do" Constraints
- **Never** wrap project disciplines or years in colored pill tags.
- **Never** add drop shadows, floating hover-bounce cards, or background gradients.
- **Never** place decorative ghost watermark text behind the hero headline.`,
    agentsSnippet: `# AGENTS.md — Klara Vogt Portfolio Website Template (CC-BY-4.0)

- Page Structure: Minimal nav -> monumental tight-tracked statement hero -> interactive expandable Selected Works index table -> direct inquiry footer.
- Palette: Pure #FFFFFF canvas, #F7F7F5 plinth cards, #E5E5E0 1px rules, #0A0A0A ink, #6E6E6A captions.
- Geometry: Zero drop shadows, crisp 4px button radius, generous whitespace.
- Never Do: No pill tags, no background gradients, no decorative watermarks.`,
    cssVariables: `/* Klara Vogt Folio Template | CC-BY-4.0 */
:root {
  --tpl-bg: #FFFFFF;
  --tpl-surface: #F7F7F5;
  --tpl-border: #E5E5E0;
  --tpl-text: #0A0A0A;
  --tpl-muted: #6E6E6A;
  --tpl-radius: 4px;
}`,
  },
  {
    id: 'tpl-forma-commerce',
    slug: 'forma-objects-commerce',
    name: 'Forma Objects',
    tagline:
      'Architectural travertine & furniture commerce storefront with editorial hero spotlight, bespoke object silhouettes, and live interactive shopping bag.',
    category: 'Commerce',
    tags: ['ecommerce', 'furniture', 'interior', 'storefront', 'luxury', 'website-template'],
    license: 'CC-BY-4.0',
    palette: ['#F3EFE8', '#FCFBF8', '#DDD6C9', '#2A241E', '#8C5A3C'],
    sections: [
      'Showroom Nav & Bag',
      'Object Spotlight Hero',
      'Curated Collection Grid',
      'Atelier Footer',
    ],
    templateVariant: 'forma-commerce',
    skillMarkdown: `---
name: Forma Objects — Architectural Furniture Storefront Template
slug: forma-objects-commerce
type: website-template
category: Commerce
license: CC-BY-4.0
---

# Forma Objects — Full Website Template Skill

## 1. Template Architecture & Purpose
Forma Objects is a serene architectural e-commerce template for furniture makers, ceramicists, lighting houses, and tactile object studios. Warm travertine surfaces and literary serif headings turn product browsing into a calm showroom experience—with working interactive add-to-bag state and zero discount-banner noise.

## 2. Section Blueprint (Top to Bottom)
1. **Showroom Header:** Brand wordmark (\`Forma Objects\`), 3 department links (\`Seating\`, \`Lighting\`, \`Stone Archive\`), and live interactive bag counter (\`Bag (N)\`) right.
2. **Object Spotlight Hero (7/5 Split):** Left column features collection title (\`Sculpted in honed Roman travertine.\`), edition metadata, and primary CTA; right column showcases a clean architectural limestone arch illustration.
3. **Curated Collection Grid (3-Column Showroom):** 3 architectural product cards (\`Plinth Stool 01\`, \`Arco Table Lamp\`, \`Monolith Side Table\`) with bespoke elevation illustrations, dimensions, tabular Euro pricing, and working \`Add to Bag\` controls.
4. **Atelier Footer:** Showroom address, private appointment note, and quiet colophon separated by a \`1px solid #DDD6C9\` top rule.

## 3. Color Palette & Tokens
- **Travertine Canvas:** \`#F3EFE8\`
- **Limestone Card:** \`#FCFBF8\` with \`1px solid #DDD6C9\`
- **Umber Ink & CTA:** \`#2A241E\` (text \`#FCFBF8\`)
- **Terracotta Clay Accent:** \`#8C5A3C\`
- **Muted Clay:** \`#73685B\`

## 4. Typography & Layout Math
- Display Headings: \`Fraunces\` (400–500 medium weight).
- Body & Specs: \`Plus Jakarta Sans\` + \`JetBrains Mono\` tabular-nums for dimensions and prices.
- Corner radius \`6px\`, spacious \`16px–24px\` card padding.

## 5. Explicit "Never Do" Constraints
- **Never** add flashing red sale stickers, fake urgency timers, or star-rating clutter.
- **Never** mix cool gray borders onto warm limestone backgrounds.
- **Never** use heavy drop shadows that detach cards from the stone surface.`,
    agentsSnippet: `# AGENTS.md — Forma Objects Storefront Template (CC-BY-4.0)

- Page Structure: Showroom nav with live Bag counter -> 7/5 split architectural hero -> 3-card collection grid with working Add to Bag -> Milan atelier footer.
- Palette: #F3EFE8 travertine canvas, #FCFBF8 limestone cards, #DDD6C9 borders, #2A241E umber ink/CTAs, #8C5A3C terracotta accent.
- Typography: Fraunces display serif + Plus Jakarta Sans body + tabular mono dimensions/prices.
- Never Do: No red discount badges, no urgency timers, no cool blue-gray borders.`,
    cssVariables: `/* Forma Objects Storefront Template | CC-BY-4.0 */
:root {
  --tpl-bg: #F3EFE8;
  --tpl-surface: #FCFBF8;
  --tpl-border: #DDD6C9;
  --tpl-text: #2A241E;
  --tpl-muted: #73685B;
  --tpl-accent: #8C5A3C;
  --tpl-radius: 6px;
}`,
  },
  {
    id: 'tpl-kinetik-agency',
    slug: 'studio-kinetik-agency',
    name: 'Studio Kinetik',
    tagline:
      'High-energy product & brand agency website featuring bone-white sculpted bento blocks, vibrant signal-orange pill CTAs, 3-step sprint strip, and interactive scope switcher.',
    category: 'Agency',
    tags: ['agency', 'studio', 'startup', 'orange', 'bento', 'website-template'],
    license: 'MIT',
    palette: ['#F5F4EF', '#FFFFFF', '#E5E3DB', '#FF4D1C', '#141413'],
    sections: [
      'Studio Top Bar',
      'Kinetic Split Hero',
      '3-Step Sprint Strip',
      'Interactive Scope Switcher',
    ],
    templateVariant: 'kinetik-agency',
    skillMarkdown: `---
name: Studio Kinetik — Brand & Product Agency Website Template
slug: studio-kinetik-agency
type: website-template
category: Agency
license: MIT
---

# Studio Kinetik — Full Website Template Skill

## 1. Template Architecture & Purpose
Studio Kinetik is a high-conversion digital product and brand agency website modeled after contemporary modular studio launches. Warm bone-stone backdrops frame sculpted \`20px\` white modular cards anchored by a disciplined single-accent signal-orange (\`#FF4D1C\`) pill CTA system.

## 2. Section Blueprint (Top to Bottom)
1. **Studio Header:** Bold wordmark (\`Kinetik®\`), 3 links (\`Selected Work\`, \`Sprints\`, \`Scope\`), and 1 primary orange pill CTA (\`Book Sprint\`).
2. **Kinetic Split Hero (8/4 Bento):** Oversized tight display headline (\`We design & ship sharp web products in 14 days.\`) paired with a dark charcoal availability & capacity card on the right.
3. **3-Step Sprint Strip:** 3 crisp modular white cards (\`01. Position & Direction\`, \`02. Interface & Motion\`, \`03. Production Launch\`) with explicit timelines.
4. **Interactive Scope Switcher:** Segmented selector (\`Brand Sprint\` | \`Web Launch\` | \`Design System\`) dynamically updating scope deliverables, duration, and fixed investment inside a sculpted white summary card.

## 3. Color Palette & Tokens
- **Bone Canvas:** \`#F5F4EF\`
- **Sculpted Card:** \`#FFFFFF\` (\`20px\` radius, \`1px solid #E5E3DB\`)
- **Signal Orange CTA:** \`#FF4D1C\` (full pill \`9999px\`, white ink)
- **Studio Charcoal:** \`#141413\`

## 4. Typography & Layout Math
- Display: \`Plus Jakarta Sans\` 700 Bold, \`-0.04em\` tracking, \`1.02\` line-height.
- Tabular figures for sprint weeks and fixed pricing.

## 5. Explicit "Never Do" Constraints
- **Never** introduce secondary neon accents alongside signal orange.
- **Never** wrap static labels in orange pills—reserve orange strictly for interactive actions.
- **Never** use generic stock handshake or office photos.`,
    agentsSnippet: `# AGENTS.md — Studio Kinetik Agency Website Template (MIT)

- Page Structure: Studio navbar -> 8/4 split kinetic hero + charcoal capacity card -> 3-step modular process cards -> interactive scope/deliverables switcher.
- Palette: #F5F4EF bone canvas, #FFFFFF 20px sculpted cards, #FF4D1C full-pill primary CTA, #141413 charcoal ink.
- Typography: Bold tight-tracked Plus Jakarta Sans (-0.04em) + tabular mono timelines.
- Never Do: No competing secondary accent colors, no orange static tags, no stock office photography.`,
    cssVariables: `/* Studio Kinetik Agency Template | MIT */
:root {
  --tpl-bg: #F5F4EF;
  --tpl-surface: #FFFFFF;
  --tpl-border: #E5E3DB;
  --tpl-text: #141413;
  --tpl-muted: #66635B;
  --tpl-accent: #FF4D1C;
  --tpl-radius: 20px;
}`,
  },
  {
    id: 'tpl-folio-editorial',
    slug: 'folio-review-editorial',
    name: 'The Folio Review',
    tagline:
      'Literary broadsheet & essay publication website with double-rule masthead, 3-tier front-page hierarchy, interactive reading-list bookmarks, pull-quote band, and archival colophon.',
    category: 'Editorial',
    tags: ['magazine', 'publishing', 'blog', 'serif', 'newspaper', 'website-template'],
    license: 'CC-BY-4.0',
    palette: ['#F6F2EA', '#FCFBF7', '#C9C2B6', '#161514', '#B8291E'],
    sections: [
      'Broadsheet Masthead',
      '3-Tier Front Page',
      'Pull Quote Band',
      'Colophon Footer',
    ],
    templateVariant: 'folio-editorial',
    skillMarkdown: `---
name: The Folio Review — Editorial Magazine Website Template
slug: folio-review-editorial
type: website-template
category: Editorial
license: CC-BY-4.0
---

# The Folio Review — Full Website Template Skill

## 1. Template Architecture & Purpose
The Folio Review is a complete online publication and essay journal template modeled after classic architectural and literary print broadsheets. Hierarchy is driven by genuine editorial salience, sharp \`1px\` ink rules, double-ruled mastheads, and zero drop shadows.

## 2. Section Blueprint (Top to Bottom)
1. **Broadsheet Masthead:** Double top rule (\`2px\` over \`1px\`), issue metadata left (\`Vol. XIV · Issue 42\`), centered serif masthead (\`The Folio Review\`), and saved-essays counter right.
2. **3-Tier Front Page (Asymmetric 7/5 Split):**
   - *Lead Essay:* Dominant serif headline, deck prose, byline, and working \`Save Essay\` button.
   - *Secondary Dispatches:* Stacked editorial summaries separated by \`1px solid #C9C2B6\` hairline dividers with crimson department kickers (\`#B8291E\`) and bookmark actions.
3. **Pull-Quote Interlude:** Centered italic serif pull quote framed by generous vertical padding and top/bottom horizontal rules.
4. **Colophon Footer:** Quarterly publisher notes and license line.

## 3. Color Palette & Tokens
- **Newsprint Canvas:** \`#F6F2EA\`
- **Paper Sheet:** \`#FCFBF7\`
- **Rule Hairline:** \`#C9C2B6\`
- **Press Ink:** \`#161514\`
- **Editorial Crimson:** \`#B8291E\`

## 4. Typography & Layout Math
- Headlines & Pull Quotes: \`Fraunces\` (medium/italic, tight display leading).
- Body Prose: \`Plus Jakarta Sans\` at \`14px–15px\`, constrained reading measure.
- Strictly \`0px\` border radius and \`box-shadow: none\`.

## 5. Explicit "Never Do" Constraints
- **Never** add rounded card shadows or glass blur to editorial articles.
- **Never** wrap article categories in colored pill capsules—use plain uppercase crimson text kickers.
- **Never** put thick colored left borders (\`border-l-4\`) on pull quotes.`,
    agentsSnippet: `# AGENTS.md — The Folio Review Website Template (CC-BY-4.0)

- Page Structure: Double-rule broadsheet masthead -> 7/5 split front page (Lead Essay + Secondary Dispatches with interactive Save buttons) -> centered italic pull-quote band -> colophon footer.
- Palette: #F6F2EA newsprint, #FCFBF7 paper panels, #C9C2B6 1px rules, #161514 ink, #B8291E crimson kickers.
- Geometry: 0px corners, zero drop shadows, disciplined reading measure.
- Never Do: No drop shadows, no pill category badges, no border-l-4 blockquotes.`,
    cssVariables: `/* The Folio Review Editorial Template | CC-BY-4.0 */
:root {
  --tpl-bg: #F6F2EA;
  --tpl-surface: #FCFBF7;
  --tpl-border: #C9C2B6;
  --tpl-text: #161514;
  --tpl-muted: #5F5B53;
  --tpl-accent: #B8291E;
  --tpl-radius: 0px;
}`,
  },
  {
    id: 'tpl-osteria-hospitality',
    slug: 'osteria-luce-hospitality',
    name: 'Osteria Luce',
    tagline:
      'Candlelit espresso-and-amber dining & hospitality website with evening service ribbon, interactive Tasting Menu & Cellar Pairing tabs, and live table reservation preview.',
    category: 'Hospitality',
    tags: ['restaurant', 'hospitality', 'dining', 'dark', 'luxury', 'website-template'],
    license: 'MIT',
    palette: ['#130B08', '#1F140F', '#3A261C', '#F5B73B', '#F8F2E7'],
    sections: [
      'Dining Header',
      'Hero & Hours Ribbon',
      'Interactive Tasting Menu',
      'Table Reservation Strip',
    ],
    templateVariant: 'osteria-hospitality',
    skillMarkdown: `---
name: Osteria Luce — Dining & Hospitality Website Template
slug: osteria-luce-hospitality
type: website-template
category: Hospitality
license: MIT
---

# Osteria Luce — Full Website Template Skill

## 1. Template Architecture & Purpose
Osteria Luce is a warm, atmospheric restaurant and boutique hospitality template. Deep roasted espresso surfaces replace cold slate dark mode, illuminated by restrained tungsten-gold accents and crisp ivory editorial serifs so hours, menus, and reservations feel inviting and immediately scannable.

## 2. Section Blueprint (Top to Bottom)
1. **Dining Navigation:** Serif wordmark (\`Osteria Luce\`), 3 links (\`Menu\`, \`Cellar\`, \`Private Room\`), and 1 warm gold CTA (\`Reserve Table\`).
2. **Atmospheric Hero + Operational Hours Ribbon:** Warm headline (\`Wood-fired seasonal cooking & natural Piedmont wines.\`), 1-sentence subtitle, and an immediate utility strip (\`Dinner Tue–Sun · 18:00–23:00 · Via Brera 24, Milan\`).
3. **Interactive Tasting Menu:** Clean tab switch between \`Autumn Tasting (€115)\` and \`Cellar Pairing (€65)\` displaying structured course rows with hairline bronze dividers (\`#3A261C\`) and tabular course numbering.
4. **Interactive Table Reservation Strip:** Guest-count selector (\`2\`, \`4\`, \`6\`) + evening seating times (\`19:00\`, \`20:30\`, \`21:15\`) with live table-hold preview confirmation.

## 3. Color Palette & Tokens
- **Espresso Canvas:** \`#130B08\`
- **Velvet Panel:** \`#1F140F\` with \`1px solid #3A261C\`
- **Tungsten Gold CTA:** \`#F5B73B\` (ink \`#130B08\`)
- **Ivory Ink:** \`#F8F2E7\`
- **Warm Taupe Muted:** \`#B8A699\`

## 4. Typography & Layout Math
- Display & Course Titles: \`Fraunces\` (400–500 weight).
- Descriptions & Controls: \`Plus Jakarta Sans\` + \`JetBrains Mono\` for seating times and prices.
- Corner radius \`8px\`.

## 5. Explicit "Never Do" Constraints
- **Never** use cold blue-slate dark grays (\`#0F172A\`)—keep every neutral strictly warm espresso/umber.
- **Never** hide opening hours or address deep inside a modal; keep operational info visible above the fold.
- **Never** overload the menu with food emojis or busy multi-color dietary pill badges.`,
    agentsSnippet: `# AGENTS.md — Osteria Luce Hospitality Website Template (MIT)

- Page Structure: Dining navbar -> warm espresso hero + operational hours ribbon -> interactive Autumn Tasting / Cellar Pairing menu -> interactive guest & time reservation strip.
- Palette: #130B08 espresso canvas, #1F140F velvet cards, #3A261C bronze rules, #F5B73B tungsten gold CTA, #F8F2E7 ivory ink.
- Typography: Fraunces serif display + Plus Jakarta Sans body + tabular mono times/prices.
- Never Do: No cool blue-slate dark greys, no food emojis, no hidden hours.`,
    cssVariables: `/* Osteria Luce Hospitality Template | MIT */
:root {
  --tpl-bg: #130B08;
  --tpl-surface: #1F140F;
  --tpl-border: #3A261C;
  --tpl-text: #F8F2E7;
  --tpl-muted: #B8A699;
  --tpl-accent: #F5B73B;
  --tpl-radius: 8px;
}`,
  },
  {
    id: 'tpl-obsidian-motion',
    slug: 'obsidian-motion-agency',
    name: 'Obsidian Motion',
    tagline:
      'Dark-studio motion and product engineering agency landing page featuring concentric ember light rings, interactive capability index, and crisp showreel deck.',
    category: 'Agency',
    tags: ['agency', 'motion', '3d', 'studio', 'dark', 'engineering', 'website-template'],
    license: 'MIT',
    palette: ['#0A0A0B', '#141416', '#26262A', '#EA580C', '#FAFAFA'],
    sections: [
      'Studio Navigation',
      'Aperture Light Hero',
      'Capabilities Matrix',
      'Selected Reel Index',
    ],
    templateVariant: 'obsidian-motion',
    skillMarkdown: `---
name: Obsidian Motion — Creative Engineering Agency Template
slug: obsidian-motion-agency
type: website-template
category: Agency
license: MIT
---

# Obsidian Motion — Full Website Template Skill

## 1. Template Architecture & Purpose
Obsidian Motion is a dark-room creative engineering and motion studio landing page designed to make kinetic visuals and bold typography command immediate attention. It layers subtle obsidian luminance (\`#0A0A0B\` -> \`#141416\`) with a single focal radial ember aperture (\`#EA580C\`) and crisp hairline borders.

## 2. Section Blueprint (Top to Bottom)
1. **Studio Navigation:** Single-line studio mark (\`OBSIDIAN\`), 3 clean text links (\`Work\`, \`Systems\`, \`Studio\`), and 1 stark white CTA button (\`Start Project\`).
2. **Aperture Light Hero:** Asymmetric 2-column hero pairing oversized tight-tracked display copy (\`Dedicated creative engineering crew.\`) with a geometric concentric studio light aperture graphic and concise studio positioning statement.
3. **Capabilities Matrix:** Interactive 3-track discipline switcher (\`Motion Systems\`, \`WebGL & 3D\`, \`Brand Platforms\`) showing real deliverables and sprint turnaround times.
4. **Selected Reel Index:** 3-row interactive project index with runtime, discipline, and year separated by \`1px solid #26262A\` hairlines.

## 3. Color Palette & Tokens
- **Studio Canvas:** \`#0A0A0B\`
- **Panel Surface:** \`#141416\` with \`1px solid #26262A\`
- **Ember Focal Accent:** \`#EA580C\`
- **Primary Ink:** \`#FAFAFA\`
- **Muted Ink:** \`#9CA3AF\`

## 4. Typography & Layout Math
- Display & Body: \`Plus Jakarta Sans\` (\`-0.04em\` hero tracking, light-to-semibold contrast).
- Technical Specs & Index: \`JetBrains Mono\` with \`tabular-nums\`.
- Card radius \`14px\`, button radius \`9999px\`.

## 5. Explicit "Never Do" Constraints
- **Never** stack competing rainbow gradients or purple/cyan glows on top of the ember light ring.
- **Never** wrap static tags or discipline labels in colorful pill boxes.
- **Never** add fake live-status blinking dots or decorative terminal logs.`,
    agentsSnippet: `# AGENTS.md — Obsidian Motion Agency Template (MIT)

- Page Structure: Minimal studio navbar -> 2-column concentric ember aperture hero -> interactive 3-track capabilities matrix -> hairline selected reel index.
- Palette: #0A0A0B canvas, #141416 cards, #26262A hairlines, #EA580C ember focal accent, #FAFAFA ink.
- Typography: Plus Jakarta Sans (-0.04em display) + JetBrains Mono tabular-nums.
- Never Do: No purple/cyan AI gradients, no static pill badges, no pulsing status dots.`,
    cssVariables: `/* Obsidian Motion Agency Template | MIT */
:root {
  --tpl-bg: #0A0A0B;
  --tpl-surface: #141416;
  --tpl-border: #26262A;
  --tpl-text: #FAFAFA;
  --tpl-muted: #9CA3AF;
  --tpl-accent: #EA580C;
  --tpl-radius: 14px;
}`,
  },
  {
    id: 'tpl-solstice-brand',
    slug: 'solstice-brand-house',
    name: 'Solstice Collective',
    tagline:
      'High-impact crimson and stark-ink creative collective homepage with monumental stacked display headlines, quantified proof row, and interactive case-study spotlight.',
    category: 'Agency',
    tags: ['agency', 'branding', 'bold', 'crimson', 'editorial', 'website-template'],
    license: 'MIT',
    palette: ['#B91C1C', '#111111', '#FAFAFA', '#F4F4F5', '#71717A'],
    sections: [
      'Collective Top Bar',
      'Crimson Impact Hero',
      'Quantified Proof Row',
      'Interactive Case Deck',
    ],
    templateVariant: 'solstice-brand',
    skillMarkdown: `---
name: Solstice Collective — Bold Brand Agency Template
slug: solstice-brand-house
type: website-template
category: Agency
license: MIT
---

# Solstice Collective — Full Website Template Skill

## 1. Template Architecture & Purpose
Solstice Collective is a bold, high-contrast brand and digital collective homepage built around a single saturated crimson editorial hero field (\`#B91C1C\`) paired with razor-sharp monochrome case-study bands below. Oversized uppercase display type and structured proof metrics establish instant authority.

## 2. Section Blueprint (Top to Bottom)
1. **Collective Top Bar:** Crisp studio wordmark (\`SOLSTICE\`), 3 clean single-line links (\`Projects\`, \`Practice\`, \`Inquire\`), and 1 stark ink CTA (\`Book Intro\`).
2. **Crimson Impact Hero:** Full-bleed deep crimson stage featuring stacked condensed-feel headline (\`DESIGN. BUILD. LAUNCH.\`), concise 2-line agency thesis, and contrasting ink/white action buttons.
3. **Quantified Proof Row:** 3-column tabular metric bar (\`140+ Launches\`, \`94% Retention\`, \`11 Years\`) cleanly anchored below the hero fold.
4. **Interactive Case Deck:** Clean light-surface switcher highlighting 3 flagship brand engagements with deliverables and measurable client outcomes.

## 3. Color Palette & Tokens
- **Crimson Hero Field:** \`#B91C1C\`
- **Carbon Ink:** \`#111111\`
- **Gallery White:** \`#FAFAFA\`
- **Surface Tint:** \`#F4F4F5\`
- **Muted Gray:** \`#71717A\`

## 4. Typography & Layout Math
- Display Headlines: \`Plus Jakarta Sans\` ExtraBold (\`-0.045em\` tracking, \`0.94\` tight leading).
- Metrics & Deliverables: \`JetBrains Mono\` with \`tabular-nums\`.
- Sharp editorial radius \`6px\`.

## 5. Explicit "Never Do" Constraints
- **Never** dilute the crimson hero with muddy gradients or neon pink accents.
- **Never** crowd the hero with floating stat cards or unrequested icon badges.
- **Never** set body paragraphs in all-caps; reserve uppercase strictly for the 3-word hero display lockup.`,
    agentsSnippet: `# AGENTS.md — Solstice Collective Agency Template (MIT)

- Page Structure: Crisp studio navbar -> full-bleed #B91C1C stacked display hero -> 3-column tabular proof strip -> interactive monochrome case-study deck.
- Palette: #B91C1C crimson hero, #111111 carbon ink, #FAFAFA gallery white, #F4F4F5 surface tint, #71717A muted ink.
- Typography: Plus Jakarta Sans 800 display (-0.045em) + JetBrains Mono tabular-nums.
- Never Do: No neon gradients, no floating stat badges, no all-caps body copy.`,
    cssVariables: `/* Solstice Collective Agency Template | MIT */
:root {
  --tpl-hero: #B91C1C;
  --tpl-ink: #111111;
  --tpl-bg: #FAFAFA;
  --tpl-surface: #F4F4F5;
  --tpl-muted: #71717A;
  --tpl-radius: 6px;
}`,
  },
  {
    id: 'tpl-aether-desktop-os',
    slug: 'aether-os-98',
    name: 'Aether OS 98',
    tagline:
      'Retro desktop operating system website with beveled 3D windows, interactive taskbar switcher, and nostalgic software craft.',
    category: 'Experimental',
    tags: ['retro-os', 'windows-98', 'desktop-ui', 'interactive', 'nostalgia'],
    license: 'MIT',
    palette: ['#008080', '#C0C0C0', '#000080', '#FFFFFF', '#FF0080'],
    sections: [
      'Desktop Icon Rail & Teal Wallpaper',
      'Beveled Main Portfolio Window',
      'Floating Sound & Spec Sub-Window',
      'Interactive Start & Taskbar Dock',
    ],
    templateVariant: 'aether-desktop-os',
    skillMarkdown: `---
name: Aether OS 98 Website Template
slug: aether-os-98
type: website-template
category: Experimental
license: MIT
---

# Aether OS 98 — Retro Desktop OS Website Blueprint

## 1. Template Architecture & Purpose
Aether OS 98 turns a portfolio or product launch into a playful, fully interactive 1998 desktop operating system. Visitors browse projects by clicking overlapping beveled windows and switching programs in the pinned bottom taskbar.

## 2. Section Blueprint (Top to Bottom)
1. **Desktop Icon Rail:** Crisp stacked shortcut icons (\`PORTFOLIO.EXE\`, \`README.TXT\`, \`SYNTH.WAV\`, \`TRASH\`) resting on classic Win98 teal (\`#008080\`).
2. **Active Application Window:** Authentic double-bevel 3D gray chrome (\`#C0C0C0\`), royal navy titlebar (\`#000080\`), inset white document viewport, and square minimize/close buttons.
3. **Interactive Program Switcher:** Clicking taskbar tabs swaps live window focus between Studio Manifest, Live Synth Spec, and Contact Terminal.
4. **Bottom Taskbar:** Tactile raised \`Start\` button, active window tabs, and tabular system clock.

## 3. Color Palette & Tokens
- **Desktop Teal:** \`#008080\`
- **Bevel Chrome:** \`#C0C0C0\`
- **Active Titlebar:** \`#000080\`
- **Viewport Paper:** \`#FFFFFF\`
- **Accent Magenta:** \`#FF0080\`

## 4. Typography & Layout Math
- Display & Chrome: \`JetBrains Mono\` Bold for titlebars, icons, and taskbar buttons.
- Zero border-radius (\`0px\`) everywhere; depth comes exclusively from 2px light/dark inset & outset bevels.

## 5. Explicit "Never Do" Constraints
- **Never** add blurry drop shadows or rounded corners (\`rounded-xl\`) to retro OS windows.
- **Never** break text contrast on the teal desktop—use white icon labels with crisp 1px dark text offset.
- **Never** leave window tabs non-functional; every taskbar program button must switch visible content.`,
    agentsSnippet: `# AGENTS.md — Aether OS 98 Website Template (MIT)

- Page Structure: Teal desktop (#008080) with shortcut rail -> overlapping 3D beveled gray windows (#C0C0C0) with navy #000080 titlebars -> interactive bottom taskbar switcher.
- Geometry: Strictly 0px corners, 2px white/shadow outset & inset bevels, JetBrains Mono tabular labels.
- Never Do: No blurred shadows, no rounded cards, no dead taskbar tabs.`,
    cssVariables: `/* Aether OS 98 Website Template | MIT */
:root {
  --os-desktop: #008080;
  --os-chrome: #C0C0C0;
  --os-title: #000080;
  --os-paper: #FFFFFF;
  --os-accent: #FF0080;
  --os-radius: 0px;
}`,
  },
  {
    id: 'tpl-hyperballistic-synth',
    slug: 'hyperballistic-sound',
    name: 'Hyperballistic Sound',
    tagline:
      'Acid-lime rave poster and modular synthesizer launch site featuring diagonal hazard stripes and a live step sequencer.',
    category: 'Experimental',
    tags: ['acid-lime', 'music-tech', 'sequencer', 'brutalist', 'rave-poster'],
    license: 'MIT',
    palette: ['#C8FF00', '#0A0A0A', '#FF3B00', '#F4F4F0', '#262626'],
    sections: [
      'Hazard Stripe Masthead & BPM Strip',
      'Stretched Poster Hero Block',
      'Interactive 8-Step Beat Sequencer',
      'Patch Preset & Hardware Spec Grid',
    ],
    templateVariant: 'hyperballistic-synth',
    skillMarkdown: `---
name: Hyperballistic Sound Website Template
slug: hyperballistic-sound
type: website-template
category: Experimental
license: MIT
---

# Hyperballistic Sound — Acid Synth & Rave Poster Template

## 1. Template Architecture & Purpose
Hyperballistic Sound channels underground electronic music flyers, club posters, and modular Eurorack synthesizers into an electric acid-lime (\`#C8FF00\`) and jet-black (\`#0A0A0A\`) product showcase. Visitors interact directly with an embedded step sequencer right on the landing page.

## 2. Section Blueprint (Top to Bottom)
1. **Hazard Masthead:** Diagonal black-and-acid-lime warning band paired with crisp studio navigation and \`140 BPM\` tempo readout.
2. **Stretched Poster Hero:** Oversized stacked brutalist headline (\`HYPERBALLISTIC\`) framed in razor-sharp 2px black structural borders with an electric orange (\`#FF3B00\`) pre-order trigger.
3. **Live 8-Step Sequencer Matrix:** Interactive toggleable pad rows (\`KICK\`, \`ACID\`) that let visitors compose live patterns directly on the page.
4. **Patch & Hardware Spec Grid:** Switchable sound engine cards (\`SUB BASS\`, \`ACID 303\`, \`GLITCH PERC\`) with tabular filter/resonance metrics.

## 3. Color Palette & Tokens
- **Acid Lime Field:** \`#C8FF00\`
- **Jet Ink:** \`#0A0A0A\`
- **Hazard Orange:** \`#FF3B00\`
- **Chalk Contrast:** \`#F4F4F0\`
- **Steel Border:** \`#262626\`

## 4. Typography & Layout Math
- Display Headlines: \`Plus Jakarta Sans\` ExtraBold uppercase (\`-0.05em\` tracking, \`0.88\` line-height).
- Controls & Step Pads: \`JetBrains Mono\` Bold with \`tabular-nums\`, \`0px\` sharp corners.

## 5. Explicit "Never Do" Constraints
- **Never** use pastel gradients or soft shadows—rely strictly on stark 2px black rules and solid color blocking.
- **Never** put white text on acid lime \`#C8FF00\`; always pair acid lime with pure jet black \`#0A0A0A\`.
- **Never** make the sequencer purely decorative; every step pad must toggle active state on click.`,
    agentsSnippet: `# AGENTS.md — Hyperballistic Sound Template (MIT)

- Page Structure: Diagonal hazard stripe bar -> acid-lime (#C8FF00) & jet-black (#0A0A0A) oversized poster hero -> interactive 8-step sequencer matrix -> switchable synth patch spec grid.
- Contrast Rule: Always use #0A0A0A ink on #C8FF00 acid lime; #FF3B00 hazard orange strictly for active steps & primary CTA.
- Never Do: No soft gradients, no rounded pills, no white text on lime.`,
    cssVariables: `/* Hyperballistic Sound Template | MIT */
:root {
  --hb-lime: #C8FF00;
  --hb-ink: #0A0A0A;
  --hb-orange: #FF3B00;
  --hb-chalk: #F4F4F0;
  --hb-border: #262626;
  --hb-radius: 0px;
}`,
  },
  {
    id: 'tpl-solaris-orbital',
    slug: 'solaris-orbital-lab',
    name: 'Solaris Orbital Lab',
    tagline:
      'Aerospace mission-control website with vector orbital radar, crosshair HUD brackets, and interactive flight phases.',
    category: 'Experimental',
    tags: ['aerospace', 'sci-fi', 'hud', 'telemetry', 'orbital'],
    license: 'Apache-2.0',
    palette: ['#040712', '#0B1226', '#22D3EE', '#F59E0B', '#E2F1FF'],
    sections: [
      'Mission Control Header & Coordinates',
      'Orbital Radar Trajectory Stage',
      'Interactive Flight Phase Selector',
      'Live Vehicle Telemetry Readout Strip',
    ],
    templateVariant: 'solaris-orbital',
    skillMarkdown: `---
name: Solaris Orbital Lab Website Template
slug: solaris-orbital-lab
type: website-template
category: Experimental
license: Apache-2.0
---

# Solaris Orbital Lab — Aerospace HUD & Mission Control Blueprint

## 1. Template Architecture & Purpose
Solaris Orbital Lab translates spacecraft flight-dynamics consoles and orbital star charts into a dramatic deep-space web experience for aerospace startups, robotics labs, and sci-fi interactive launches.

## 2. Section Blueprint (Top to Bottom)
1. **Mission Bar:** Crisp coordinate lockup (\`SOLARIS ORBITAL\`), navigation links, and high-contrast cyan \`Launch Brief\` action.
2. **Orbital Radar Stage:** Split hero pairing bold technical display typography with a custom vector orbital azimuth diagram featuring concentric rings, trajectory arc, and glowing spacecraft waypoint.
3. **Interactive Flight Phase Switcher:** Three mission stages (\`ASCENT\`, \`LEO ORBIT\`, \`LUNAR TRANSFER\`) that dynamically update altitude, velocity, and delta-V telemetry cards.
4. **Telemetry Readout Strip:** Bracketed corner-tick cards with strictly aligned \`tabular-nums\` flight metrics.

## 3. Color Palette & Tokens
- **Abyssal Space:** \`#040712\`
- **Telemetry Deck:** \`#0B1226\`
- **Orbital Cyan:** \`#22D3EE\`
- **Thruster Amber:** \`#F59E0B\`
- **Starlight Ink:** \`#E2F1FF\`

## 4. Typography & Layout Math
- Display: \`Plus Jakarta Sans\` SemiBold (\`-0.03em\` tracking).
- Flight Data & Coordinates: \`JetBrains Mono\` with \`tabular-nums\` and crisp \`1px\` translucent cyan borders.

## 5. Explicit "Never Do" Constraints
- **Never** clutter the radar visual with unreadable overlapping labels.
- **Never** mix warm beige surfaces into this cold orbital palette.
- **Never** use unaligned proportional fonts for live flight numbers—always apply \`tabular-nums\`.`,
    agentsSnippet: `# AGENTS.md — Solaris Orbital Lab Template (Apache-2.0)

- Page Structure: Aerospace mission header -> split hero with SVG orbital azimuth radar -> interactive flight phase switcher (Ascent / LEO / Lunar) -> tabular telemetry cards.
- Palette: #040712 deep space, #0B1226 deck surface, #22D3EE orbital cyan, #F59E0B thruster amber, #E2F1FF ink.
- Never Do: No proportional fonts on flight metrics, no muddy purple gradients.`,
    cssVariables: `/* Solaris Orbital Lab Template | Apache-2.0 */
:root {
  --orb-bg: #040712;
  --orb-surface: #0B1226;
  --orb-cyan: #22D3EE;
  --orb-amber: #F59E0B;
  --orb-ink: #E2F1FF;
  --orb-radius: 4px;
}`,
  },
  {
    id: 'tpl-kawaii-sticker-pop',
    slug: 'kawaii-bento-arcade',
    name: 'Kawaii Bento Arcade',
    tagline:
      'Playful Harajuku vinyl-sticker studio site with thick ink borders, halftone bursts, and an interactive capsule toy machine.',
    category: 'Experimental',
    tags: ['sticker-bomb', 'kawaii', 'indie-game', 'playful', 'pop-art'],
    license: 'CC-BY-4.0',
    palette: ['#FFF4F8', '#FF2E88', '#FFE600', '#00C2FF', '#18141E'],
    sections: [
      'Pop-Art Sticker Header',
      'Tilted Vinyl Collage Hero',
      'Interactive Gachapon Capsule Puller',
      'Collectible Character Sticker Shelf',
    ],
    templateVariant: 'kawaii-sticker-pop',
    skillMarkdown: `---
name: Kawaii Bento Arcade Website Template
slug: kawaii-bento-arcade
type: website-template
category: Experimental
license: CC-BY-4.0
---

# Kawaii Bento Arcade — Sticker-Bomb Indie Studio Blueprint

## 1. Template Architecture & Purpose
Kawaii Bento Arcade brings joyful Tokyo arcade energy, die-cut vinyl stickers, and neo-pop comic illustration to indie game studios, creative merch drops, and playful consumer apps. Thick \`3px\` ink outlines and hard offset shadows give every element tactile die-cut presence.

## 2. Section Blueprint (Top to Bottom)
1. **Sticker-Strip Navbar:** Chunky framed logo mark, clean navigation, and sunshine-yellow \`Play Demo\` button with hard black drop shadow.
2. **Die-Cut Collage Hero:** Playful oversized display typography paired with slightly rotated vinyl badge blocks (\`-2deg\` / \`+2deg\`) over a subtle halftone dot canvas.
3. **Interactive Capsule Machine:** Clicking \`Pull Capsule\` cycles through collectible arcade characters with rarity ratings and custom geometric SVG mascots.
4. **Sticker Shelf:** Bold 3-card showcase in pop magenta, electric sky, and sunshine yellow with crisp \`#18141E\` outlines.

## 3. Color Palette & Tokens
- **Bubblegum Cream:** \`#FFF4F8\`
- **Pop Magenta:** \`#FF2E88\`
- **Arcade Yellow:** \`#FFE600\`
- **Electric Sky:** \`#00C2FF\`
- **Comic Ink:** \`#18141E\`

## 4. Typography & Layout Math
- Headlines: \`Plus Jakarta Sans\` ExtraBold (\`-0.03em\` tracking).
- Borders & Depth: Uniform \`2.5px–3px solid #18141E\` outlines with crisp \`4px 4px 0 #18141E\` offset shadows and generous \`18px–22px\` rounded corners.

## 5. Explicit "Never Do" Constraints
- **Never** use blurry gray shadows—only crisp solid \`#18141E\` comic-ink offset shadows.
- **Never** tilt body paragraphs; limit playful \`±2deg\` rotation strictly to decorative sticker cards and accent stamps.
- **Never** place yellow text on cream—ensure dark \`#18141E\` ink on all yellow and sky surfaces.`,
    agentsSnippet: `# AGENTS.md — Kawaii Bento Arcade Template (CC-BY-4.0)

- Page Structure: Pop-art framed navbar -> tilted vinyl sticker collage hero -> interactive Gachapon capsule puller -> 3-color collectible character shelf.
- Palette: #FFF4F8 cream canvas, #FF2E88 magenta, #FFE600 yellow, #00C2FF sky, #18141E thick 3px comic ink borders & 4px hard offset shadows.
- Never Do: No blurred shadows, no tilted body paragraphs, no low-contrast yellow text.`,
    cssVariables: `/* Kawaii Bento Arcade Template | CC-BY-4.0 */
:root {
  --pop-bg: #FFF4F8;
  --pop-pink: #FF2E88;
  --pop-yellow: #FFE600;
  --pop-sky: #00C2FF;
  --pop-ink: #18141E;
  --pop-radius: 20px;
}`,
  },
];
