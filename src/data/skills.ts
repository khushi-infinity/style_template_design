import { DesignSkill } from '../types/skill';

export const SEED_SKILLS: DesignSkill[] = [
  {
    id: 'skill-soft-claymorphism',
    slug: 'soft-claymorphism',
    name: 'Soft 3D Claymorphism',
    tagline:
      'Tactile inflated surfaces with soft lavender and mint accents, double inner/outer clay shadows, and pill-shaped controls.',
    category: 'Tactile',
    tags: ['3d', 'tactile', 'pastel', 'pill-buttons', 'friendly'],
    license: 'MIT',
    palette: ['#F5F3FF', '#FFFFFF', '#EDE9FE', '#D1FAE5', '#7C3AED'],
    tokens: {
      bg: '#F5F3FF',
      surface: '#FFFFFF',
      text: '#2E1065',
      muted: '#6D5A8E',
      primary: '#7C3AED',
      primaryText: '#FFFFFF',
      border: '#FFFFFF',
      radius: '24px',
      shadow:
        '10px 10px 22px rgba(109, 90, 173, 0.14), -6px -6px 14px rgba(255, 255, 255, 0.9), inset 0 -4px 8px rgba(124, 58, 237, 0.08)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'claymorphism',
    skillMarkdown: `---
name: Soft 3D Claymorphism
slug: soft-claymorphism
category: Tactile
license: MIT
---

# Soft 3D Claymorphism — Agent Design Skill

## 1. Design Philosophy
Soft 3D Claymorphism transforms digital UI into approachable, sculptural objects modeled after matte polymer clay. Surfaces feel lightly inflated and pillowy through paired outer ambient shadows and opposing inner top/bottom lighting—never glossy plastic or harsh metallic bevels. Ideal for consumer creative apps, educational onboarding, wellness dashboards, and playful productivity tools.

## 2. Color Palette & Surface Roles
- **Canvas Mist:** \`#F5F3FF\` — Soft lavender-tinted backdrop so white clay surfaces lift cleanly off the canvas.
- **Clay Surface:** \`#FFFFFF\` — Matte inflated cards and floating containers with 2px solid white rims.
- **Lavender Cushion:** \`#EDE9FE\` — Secondary surface fill, active pills, and recessed icon cradles.
- **Mint Relief:** \`#D1FAE5\` (ink \`#065F46\`) — Positive confirmation states, secondary pill buttons, and completion badges.
- **Violet Primary:** \`#7C3AED\` (ink \`#FFFFFF\`) — Primary CTA buttons, active switches, and focus outlines.
- **Plum Ink:** \`#2E1065\` — High-contrast headlines and primary UI text (replaces flat black).
- **Muted Plum:** \`#6D5A8E\` — Supporting labels and secondary descriptions.

## 3. Typography Rules
- **Display & UI Face:** \`Plus Jakarta Sans\` (weights 500, 600, 700). Rounded terminals harmonize with inflated geometry.
- **Tracking:** Tighten display headings to \`-0.02em\`; keep micro-labels at \`0.01em\` with sentence case.
- **Scale:** Card titles \`18px–20px\` bold, body \`15px\` (1.6 line-height), buttons \`14px\` SemiBold.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Large cards \`24px\`, inputs \`16px\`, buttons and switches \`9999px\` (full pill).
- **Double Shadow Formula (Card):**
  \`box-shadow: 10px 10px 22px rgba(109,90,173,0.14), -6px -6px 14px rgba(255,255,255,0.9), inset 0 -4px 8px rgba(124,58,237,0.08), inset 0 4px 8px rgba(255,255,255,0.95);\`
- **Spacing Rhythm:** Minimum \`20px\` outer padding on cards and \`16px\` gaps between clay tiles so outer shadows breathe without colliding.

## 5. Component Recipes
- **Primary Pill Button:** Background \`#7C3AED\`, \`rounded-full\`, \`px-6 py-3\`, outer colored drop shadow plus subtle \`inset 0 4px 6px rgba(255,255,255,0.35)\` top highlight and \`inset 0 -4px 6px rgba(59,7,100,0.22)\` bottom shade. On \`:active\`, translate \`1px\` down.
- **Recessed Input:** White fill with \`16px\` radius and gentle inner shadow (\`inset 3px 3px 7px rgba(109,90,173,0.12)\`) so the field looks pressed into the clay slab.
- **Clay Toggle Switch:** Pill track with recessed shadow; circular white thumb with floating outer shadow.

## 6. Explicit "Never Do" Constraints
- **Never** use sharp \`0px–4px\` corners or 1px dark wireframes—it shatters the sculptural illusion.
- **Never** use black drop shadows (\`rgba(0,0,0,0.4)\`); tint shadows with desaturated violet/indigo (\`rgba(109,90,173,0.14)\`).
- **Never** stack more than two clay elevation tiers (nested clay cards inside clay cards look muddy).
- **Never** apply high-gloss mirror highlights or neon cyberpunk glows.`,
    agentsSnippet: `# AGENTS.md — Soft 3D Claymorphism

- Aesthetic: Matte inflated polymer-clay surfaces on soft lavender canvas (#F5F3FF).
- Surfaces: #FFFFFF cards, 24px radius, 2px white rim, paired outer lavender shadow + subtle inner top/bottom clay shading.
- Accents: #7C3AED primary pill buttons, #EDE9FE lavender cushions, #D1FAE5 mint secondary actions, #2E1065 plum ink.
- Inputs: 16px radius with light inset press shadow.
- Never Do: No dark-mode neon glows, no black shadows, no sharp corners, no nested clay-in-clay cards.`,
    cssVariables: `/* Soft 3D Claymorphism | MIT */
:root {
  --clay-bg: #F5F3FF;
  --clay-surface: #FFFFFF;
  --clay-lavender: #EDE9FE;
  --clay-mint: #D1FAE5;
  --clay-primary: #7C3AED;
  --clay-ink: #2E1065;
  --clay-muted: #6D5A8E;
  --clay-radius-card: 24px;
  --clay-radius-pill: 9999px;
  --clay-shadow: 10px 10px 22px rgba(109, 90, 173, 0.14),
    -6px -6px 14px rgba(255, 255, 255, 0.9),
    inset 0 -4px 8px rgba(124, 58, 237, 0.08),
    inset 0 4px 8px rgba(255, 255, 255, 0.95);
}`,
  },
  {
    id: 'skill-warm-editorial-print',
    slug: 'warm-editorial-print',
    name: 'Warm Editorial Print',
    tagline:
      'Broadsheet newspaper and magazine hierarchy with warm newsprint stock, sharp 1px rules, literary serifs, and zero drop shadows.',
    category: 'Editorial',
    tags: ['print', 'serif', 'magazine', 'hairline', 'flat'],
    license: 'CC-BY-4.0',
    palette: ['#F6F2EA', '#FCFBF7', '#161514', '#B8291E', '#C9C2B6'],
    tokens: {
      bg: '#F6F2EA',
      surface: '#FCFBF7',
      text: '#161514',
      muted: '#666057',
      primary: '#161514',
      primaryText: '#FCFBF7',
      border: '#C9C2B6',
      radius: '0px',
      shadow: 'none',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'editorial-print',
    skillMarkdown: `---
name: Warm Editorial Print
slug: warm-editorial-print
category: Editorial
license: CC-BY-4.0
---

# Warm Editorial Print — Agent Design Skill

## 1. Design Philosophy
Warm Editorial Print brings the authority of broadsheet journals and architectural monographs to digital software. Hierarchy is established purely through typographic scale, column proportion, and crisp 1px horizontal/vertical ink rules—never through drop shadows, glass blur, or rounded SaaS cards. Every pixel respects the calm cadence of ink on uncoated paper.

## 2. Color Palette & Surface Roles
- **Newsprint Stock:** \`#F6F2EA\` — Warm archival canvas with low glare for extended reading.
- **Plate Sheet:** \`#FCFBF7\` — Slightly brighter uncoated sheet for structured callouts and tables.
- **Carbon Ink:** \`#161514\` — Headlines, primary buttons, and structural masthead rules.
- **Editorial Crimson:** \`#B8291E\` — Restrained folio markers, section indices, and pull-quote accents.
- **Lead Gray:** \`#666057\` — Bylines, datelines, and figure captions.
- **Hairline Rule:** \`#C9C2B6\` — 1px column dividers and table borders.

## 3. Typography Rules
- **Display Serif:** \`Fraunces\` (Regular 400 & Medium 500, italic for sub-decks and pull quotes). Tight tracking \`-0.025em\`.
- **UI & Body:** \`Plus Jakarta Sans\` at \`15px\` with \`1.65\` line height and \`65ch\` maximum reading measure.
- **Datelines & Folios:** \`11px\` uppercase with \`0.12em\` letter spacing in \`#666057\`.

## 4. Spacing & Elevation Specs
- **Elevation:** Strictly flat (\`box-shadow: none\`). Depth comes from subtle paper-tone shifts (\`#F6F2EA\` vs \`#FCFBF7\`) and double-rule headers (\`border-top: 2px solid #161514; border-bottom: 1px solid #C9C2B6\`).
- **Corner Radius:** \`0px\` everywhere—buttons, cards, inputs, and badges are razor-sharp rectangular cuts.

## 5. Component Recipes
- **Masthead Header:** Full-width top 2px solid carbon rule, centered or left-aligned serif title, dateline metadata separated by \`·\` middots.
- **Primary Button:** Solid \`#161514\` fill, \`#FCFBF7\` text, \`0px\` radius, \`1px solid #161514\`, hover inverts to \`#B8291E\`.
- **Underlined or Hairline Input:** \`#FCFBF7\` background, \`1px solid #C9C2B6\`, sharp focus border in \`#161514\`.

## 6. Explicit "Never Do" Constraints
- **Never** add drop shadows, outer glows, or backdrop blur to any element.
- **Never** wrap categories or tags in rounded pill capsules—render them as plain typographic kickers separated by middots or rules.
- **Never** use pure \`#FFFFFF\` glaring backgrounds paired with cool blue-gray borders.`,
    agentsSnippet: `# AGENTS.md — Warm Editorial Print

- Aesthetic: Uncoated newsprint (#F6F2EA), plate surfaces (#FCFBF7), carbon ink (#161514), editorial crimson accent (#B8291E).
- Geometry: Strictly 0px border-radius and zero drop shadows; divide sections with 1px #C9C2B6 hairline rules.
- Typography: Fraunces display serif headlines (-0.025em tracking), Plus Jakarta Sans body (15px/1.65), tabular numerals.
- Never Do: No rounded cards, no pill tag badges, no box-shadows, no neon or gradient fills.`,
    cssVariables: `/* Warm Editorial Print | CC-BY-4.0 */
:root {
  --print-bg: #F6F2EA;
  --print-surface: #FCFBF7;
  --print-ink: #161514;
  --print-muted: #666057;
  --print-crimson: #B8291E;
  --print-rule: #C9C2B6;
  --print-radius: 0px;
  --print-shadow: none;
}`,
  },
  {
    id: 'skill-16-bit-retro-pixel',
    slug: '16-bit-retro-pixel',
    name: '16-Bit Retro Pixel',
    tagline:
      'Crisp stepped borders, hard 4px offset pixel shadows, arcade status bars, monospace pixel typography, and cartridge colors.',
    category: 'Retro',
    tags: ['pixel', 'arcade', '16-bit', 'monospace', 'hard-shadow'],
    license: 'MIT',
    palette: ['#F4EFE0', '#FFFDF5', '#1B192E', '#2B4EFF', '#19A974'],
    tokens: {
      bg: '#F4EFE0',
      surface: '#FFFDF5',
      text: '#1B192E',
      muted: '#575375',
      primary: '#2B4EFF',
      primaryText: '#FFFFFF',
      border: '#1B192E',
      radius: '0px',
      shadow: '4px 4px 0px #1B192E',
      fontDisplay: '"JetBrains Mono", monospace',
      fontBody: '"JetBrains Mono", monospace',
    },
    previewVariant: 'retro-pixel',
    skillMarkdown: `---
name: 16-Bit Retro Pixel
slug: 16-bit-retro-pixel
category: Retro
license: MIT
---

# 16-Bit Retro Pixel — Agent Design Skill

## 1. Design Philosophy
16-Bit Retro Pixel celebrates the tactile clarity of classic Japanese handhelds and desktop RPG menus. Instead of blurry shadows or soft gradients, every surface uses crisp 2px outlines, hard unblurred 4px offset shadows, segmented progress bars, and punchy cartridge colors on warm ivory parchment. Interfaces feel instantaneous, playful, and unmistakably crafted.

## 2. Color Palette & Surface Roles
- **Cartridge Cream:** \`#F4EFE0\` — Warm dither-friendly canvas with subtle 8px dot matrix texture.
- **Dialog Parchment:** \`#FFFDF5\` — High-legibility menu boxes, inventory panels, and inputs.
- **Pixel Ink:** \`#1B192E\` — Deep navy-charcoal for all 2px borders, hard offset shadows, and text.
- **Arcade Cobalt:** \`#2B4EFF\` (ink \`#FFFFFF\`) — Primary action buttons and active selection frames.
- **HP Emerald:** \`#19A974\` — Health/progress bar segments, active toggles, and success banners.
- **Coin Gold:** \`#FFE156\` (ink \`#1B192E\`) — Secondary buttons, highlight chips, and alert banners.

## 3. Typography Rules
- **Font Family:** \`JetBrains Mono\` across headings, buttons, and UI copy for crisp grid alignment.
- **Case & Weight:** Buttons and status headers use uppercase Bold (\`700\`) with \`0.05em\` tracking; body text uses regular \`13px–14px\` with \`1.55\` line-height.
- **Numerals:** Always align stats and counters in fixed-width tabular blocks (\`LVL 08\`, \`HP 84/100\`).

## 4. Spacing & Elevation Specs
- **Grid Unit:** Strict \`4px\` / \`8px\` pixel multiples—never fractional pixels or \`3px\` offsets.
- **Border & Shadow:** \`border: 2px solid #1B192E; box-shadow: 4px 4px 0px #1B192E; border-radius: 0px;\`.
- **Active Press Physics:** On click/press, shift buttons \`transform: translate(2px, 2px)\` and tighten shadow to \`1px 1px 0px #1B192E\` for a mechanical click feel.

## 5. Component Recipes
- **Segmented Status Bar:** \`2px solid #1B192E\` track split into discrete rectangular blocks filled in \`#19A974\` rather than a smooth gradient bar.
- **RPG Dialog Card:** \`#FFFDF5\` surface with \`2px solid #1B192E\` border, top title strip in \`#2B4EFF\` or \`#1B192E\`, and \`4px 4px 0px #1B192E\` drop shadow.
- **Retro Input:** Sharp \`0px\` corners, \`2px solid #1B192E\`, subtle top-left inner shadow \`inset 2px 2px 0px rgba(27,25,46,0.14)\`.

## 6. Explicit "Never Do" Constraints
- **Never** use blurred box-shadows (\`blur-radius > 0\`) or smooth radial gradients.
- **Never** use rounded corners (\`border-radius > 0\`).
- **Never** animate with slow elastic springs—keep transitions snappy (\`80ms–120ms\`) or immediate.`,
    agentsSnippet: `# AGENTS.md — 16-Bit Retro Pixel

- Aesthetic: Warm cartridge cream (#F4EFE0), dialog white (#FFFDF5), 2px #1B192E borders, hard 4px 4px 0 #1B192E shadows.
- Accents: #2B4EFF arcade cobalt primary, #FFE156 coin gold secondary, #19A974 segmented HP bars.
- Typography: JetBrains Mono throughout; uppercase bold buttons with physical 2px press translation.
- Never Do: No blurred shadows, no border-radius, no smooth gradients, no slow spring animations.`,
    cssVariables: `/* 16-Bit Retro Pixel | MIT */
:root {
  --px-bg: #F4EFE0;
  --px-surface: #FFFDF5;
  --px-ink: #1B192E;
  --px-cobalt: #2B4EFF;
  --px-emerald: #19A974;
  --px-gold: #FFE156;
  --px-border: 2px solid #1B192E;
  --px-shadow: 4px 4px 0px #1B192E;
  --px-radius: 0px;
}`,
  },
  {
    id: 'skill-swiss-brutalist-grid',
    slug: 'swiss-brutalist-grid',
    name: 'Swiss Brutalist Grid',
    tagline:
      'Stark black, white, and signal-red contrast with exposed structural grid lines, oversized grotesque type, and hard 0px corners.',
    category: 'Brutalist',
    tags: ['swiss', 'grid', 'international-style', 'high-contrast', 'signal-red'],
    license: 'Apache-2.0',
    palette: ['#FFFFFF', '#F4F4F0', '#000000', '#E62019', '#52524E'],
    tokens: {
      bg: '#FFFFFF',
      surface: '#F4F4F0',
      text: '#000000',
      muted: '#52524E',
      primary: '#E62019',
      primaryText: '#FFFFFF',
      border: '#000000',
      radius: '0px',
      shadow: 'none',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'swiss-brutalist',
    skillMarkdown: `---
name: Swiss Brutalist Grid
slug: swiss-brutalist-grid
category: Brutalist
license: Apache-2.0
---

# Swiss Brutalist Grid — Agent Design Skill

## 1. Design Philosophy
Rooted in International Typographic Style and brutalist architectural honesty, Swiss Brutalist Grid strips away ornamentation in favor of exposed mathematical structure. Every region sits flush inside a visible 1.5px black grid matrix. Color is rationed strictly: pure white field, absolute black ink, and high-voltage Swiss Signal Red reserved exclusively for primary actions and critical numerical indices.

## 2. Color Palette & Surface Roles
- **Pure Field:** \`#FFFFFF\` — Uncompromised stark canvas.
- **Concrete Tint:** \`#F4F4F0\` — Secondary alternating cells and zebra-striped rows.
- **Absolute Ink:** \`#000000\` — Primary copy, oversized headlines, and all structural grid lines.
- **Signal Red:** \`#E62019\` (ink \`#FFFFFF\`) — Primary CTA button, active toggle indicator, and index callouts.
- **Graphite:** \`#52524E\` — Secondary technical metadata.

## 3. Typography Rules
- **Display Grotesque:** \`Plus Jakarta Sans\` Bold \`700\`, oversized scale (\`32px–64px\`), ultra-tight leading (\`0.95–1.05\`), negative tracking \`-0.04em\`.
- **Data & Grid Indices:** \`JetBrains Mono\` for coordinates, metric figures, and row numbers (\`01\`, \`02\`, \`03\`).
- **Flush Left Alignment:** Align all headlines, labels, and tables strictly flush-left to vertical grid rails.

## 4. Spacing & Elevation Specs
- **Zero Elevation:** No shadows, no blur, no translucent overlays.
- **Exposed Borders:** Connect adjacent panels with shared \`1.5px solid #000000\` borders (collapsed borders rather than floating cards with wide margins).
- **Corner Radius:** Strictly \`0px\`.

## 5. Component Recipes
- **Grid Cell Card:** Full-bleed rectangular block framed by \`1.5px solid #000000\`, internal padding \`16px–24px\`, header separated by a crisp horizontal black bar.
- **Primary Button:** Signal Red \`#E62019\` block, \`1.5px solid #000000\`, uppercase Bold white label; hover snaps to solid \`#000000\`.
- **Metric Cell:** Oversized tabular numeral paired with an upper-left index number and bottom hairline caption.

## 6. Explicit "Never Do" Constraints
- **Never** add rounded corners, soft pastel gradients, or decorative drop shadows.
- **Never** center-align paragraphs or multi-column hero copy.
- **Never** dilute Signal Red across multiple competing accents—one accent per viewport.`,
    agentsSnippet: `# AGENTS.md — Swiss Brutalist Grid

- Aesthetic: Stark #FFFFFF canvas, #F4F4F0 alternating cells, #000000 ink & 1.5px exposed grid borders, #E62019 signal red accent.
- Geometry: 0px radius, zero shadows, collapsed flush-left grid layout.
- Typography: Oversized tight-tracked bold grotesque headings (-0.04em) paired with JetBrains Mono indices and tabular numbers.
- Never Do: No rounded corners, no gradients, no drop shadows, no centered prose.`,
    cssVariables: `/* Swiss Brutalist Grid | Apache-2.0 */
:root {
  --swiss-bg: #FFFFFF;
  --swiss-surface: #F4F4F0;
  --swiss-ink: #000000;
  --swiss-muted: #52524E;
  --swiss-red: #E62019;
  --swiss-border: 1.5px solid #000000;
  --swiss-radius: 0px;
}`,
  },
  {
    id: 'skill-kyoto-paper-minimal',
    slug: 'kyoto-paper-minimal',
    name: 'Kyoto Paper Minimal',
    tagline:
      'Washi paper warmth, generous negative space, muted matcha and sumi ink tones, ultra-fine dividers, and calm micro-interactions.',
    category: 'Minimal',
    tags: ['minimal', 'washi', 'zen', 'matcha', 'whitespace'],
    license: 'CC-BY-4.0',
    palette: ['#F7F5EF', '#FDFCF9', '#262421', '#556B4E', '#DFDBD0'],
    tokens: {
      bg: '#F7F5EF',
      surface: '#FDFCF9',
      text: '#262421',
      muted: '#7B766C',
      primary: '#556B4E',
      primaryText: '#FDFCF9',
      border: '#DFDBD0',
      radius: '6px',
      shadow: '0 1px 2px rgba(38, 36, 33, 0.04)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'kyoto-minimal',
    skillMarkdown: `---
name: Kyoto Paper Minimal
slug: kyoto-paper-minimal
category: Minimal
license: CC-BY-4.0
---

# Kyoto Paper Minimal — Agent Design Skill

## 1. Design Philosophy
Inspired by *ma* (intentional negative space) and handmade *washi* paper craft, Kyoto Paper Minimal removes visual noise until only essential form and quiet warmth remain. Contrast is gentle yet accessible—sumi charcoal rather than harsh \`#000\`, matcha moss rather than neon green. Interfaces breathe generously and respond with unhurried, whisper-quiet state transitions.

## 2. Color Palette & Surface Roles
- **Washi Canvas:** \`#F7F5EF\` — Warm natural fiber background.
- **Hinoki Surface:** \`#FDFCF9\` — Clean subtle surface lift for cards and writing areas.
- **Sumi Ink:** \`#262421\` — Primary headings and body copy.
- **Matcha Moss:** \`#556B4E\` (ink \`#FDFCF9\`) — Primary actions, active toggles, and focus states.
- **Cedar Stone:** \`#7B766C\` — Quiet captions, dates, and secondary hints.
- **Silk Hairline:** \`#DFDBD0\` — Ultra-fine 1px horizontal rules and subtle card frames.

## 3. Typography Rules
- **Display Serif:** \`Fraunces\` Regular \`400\` with soft optical sizing and generous line height (\`1.2\`). Avoid heavy bold weights on large display headlines.
- **Body Sans:** \`Plus Jakarta Sans\` Regular \`400\` at \`15px\` (\`1.75\` line height) for airy legibility.
- **Micro-Copy:** Sentence case or softly tracked small labels (\`0.04em\`) in \`#7B766C\`.

## 4. Spacing & Elevation Specs
- **Negative Space Ratio:** Maintain at least 40% open paper space per viewport; use \`28px–40px\` padding inside containers.
- **Corner Radius:** Restrained \`6px\` on cards and controls—soft enough to feel organic, subtle enough to remain architectural.
- **Elevation:** Nearly flat—at most \`0 1px 2px rgba(38,36,33,0.04)\` paired with \`1px solid #DFDBD0\`.

## 5. Component Recipes
- **Quiet Card:** \`#FDFCF9\` fill, \`1px solid #DFDBD0\`, \`6px\` radius, generous internal margins, separated sections with thin horizontal dividers.
- **Matcha Button:** Solid \`#556B4E\`, \`#FDFCF9\` text, \`6px\` radius, smooth \`180ms\` opacity/tone transition on hover.
- **Understated Input:** Transparent or \`#FDFCF9\` field with \`1px solid #DFDBD0\` shifting to \`#556B4E\` on focus.

## 6. Explicit "Never Do" Constraints
- **Never** crowd cards with dense stat strips, multiple colored badges, or loud alert banners.
- **Never** use saturated primary colors, pure black \`#000000\`, or heavy drop shadows.
- **Never** use jarring bounce animations—keep motion subtle and calm.`,
    agentsSnippet: `# AGENTS.md — Kyoto Paper Minimal

- Aesthetic: Washi paper (#F7F5EF), Hinoki white (#FDFCF9), Sumi ink (#262421), Matcha moss accent (#556B4E), 1px #DFDBD0 hairlines.
- Layout: Prioritize generous negative space (ma), 6px subtle radius, minimal shadow (0 1px 2px rgba(38,36,33,0.04)).
- Typography: Light/Regular Fraunces serif display headings paired with airy Plus Jakarta Sans (1.75 line-height).
- Never Do: No heavy shadows, no pure #000000, no crowded badges, no bouncy animations.`,
    cssVariables: `/* Kyoto Paper Minimal | CC-BY-4.0 */
:root {
  --kyoto-bg: #F7F5EF;
  --kyoto-surface: #FDFCF9;
  --kyoto-ink: #262421;
  --kyoto-muted: #7B766C;
  --kyoto-matcha: #556B4E;
  --kyoto-line: #DFDBD0;
  --kyoto-radius: 6px;
}`,
  },
  {
    id: 'skill-tactile-industrial-hardware',
    slug: 'tactile-industrial-hardware',
    name: 'Tactile Industrial Hardware',
    tagline:
      'Braun and Teenage Engineering inspired matte off-white chassis, recessed dial indicators, orange accent toggles, and precision mono labels.',
    category: 'Tactile',
    tags: ['industrial', 'braun', 'hardware', 'synth', 'mono'],
    license: 'MIT',
    palette: ['#ECEBE7', '#F4F3EF', '#1E1E1D', '#F04E23', '#C5C2B8'],
    tokens: {
      bg: '#ECEBE7',
      surface: '#F4F3EF',
      text: '#1E1E1D',
      muted: '#64625C',
      primary: '#F04E23',
      primaryText: '#FFFFFF',
      border: '#CECCC4',
      radius: '8px',
      shadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(20,20,19,0.08)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"JetBrains Mono", monospace',
    },
    previewVariant: 'industrial-hardware',
    skillMarkdown: `---
name: Tactile Industrial Hardware
slug: tactile-industrial-hardware
category: Tactile
license: MIT
---

# Tactile Industrial Hardware — Agent Design Skill

## 1. Design Philosophy
Modeled after Dieter Rams' Braun instruments and modern portable synthesizers, Tactile Industrial Hardware treats the browser as a precision-molded physical deck. Matte warm-gray polycarbonate surfaces pair with recessed indicator wells, physical bevel push-buttons, crisp technical silkscreen labels, and a single unmistakable safety-orange accent reserved for power, record, and primary commit controls.

## 2. Color Palette & Surface Roles
- **Matte Chassis:** \`#ECEBE7\` — Molded off-white enclosure with subtle micro-grain.
- **Deck Plate:** \`#F4F3EF\` — Slightly raised control module panels with 1px top specular highlight.
- **Recessed Well:** \`#E3E1DB\` — Sunken input slots, toggle tracks, and dial channels.
- **Anodized Charcoal:** \`#1E1E1D\` — Silkscreen lettering, primary dials, and hardware glyphs.
- **Signal Orange:** \`#F04E23\` (ink \`#FFFFFF\`) — Primary trigger button, active toggle LED dot, and peak readout.
- **Machined Border:** \`#CECCC4\` — Panel seams and molded grooves.

## 3. Typography Rules
- **Module Headings:** \`Plus Jakarta Sans\` SemiBold \`600\` with tight mechanical tracking \`-0.02em\`.
- **Silkscreen Labels & Readouts:** \`JetBrains Mono\` \`10px–12px\` uppercase with \`0.08em\` tracking and strict \`tabular-nums\`.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Precision \`6px–8px\` machined corners on modules; circular \`50%\` for rotary dials and status LEDs.
- **Tactile Bevel:** Panels carry \`inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(20,20,19,0.07)\`; recessed inputs carry \`inset 0 1px 3px rgba(0,0,0,0.09)\`.
- **Button Travel:** Primary keycap has a \`2px\` darker bottom lip (\`#B33412\`) that collapses on \`:active\`.

## 5. Component Recipes
- **Recessed Rotary Indicator:** Circular dial with subtle radial tick marks and a crisp orange indicator notch.
- **Hardware Toggle:** Sunken \`#E3E1DB\` channel with a tactile raised slider cap and tiny solid indicator mark.
- **Keycap CTA:** \`#F04E23\` button with crisp top edge highlight and 2px mechanical travel on press.

## 6. Explicit "Never Do" Constraints
- **Never** use glossy gradients, neon glow halos, or blurry glassmorphism.
- **Never** mix playful serif fonts into hardware module silkscreen labels.
- **Never** overuse Signal Orange—keep 90% of the chassis calm matte neutral so the orange actuator commands instant focus.`,
    agentsSnippet: `# AGENTS.md — Tactile Industrial Hardware

- Aesthetic: Braun/TE matte polycarbonate chassis (#ECEBE7), deck plates (#F4F3EF), recessed wells (#E3E1DB), anodized dark (#1E1E1D), signal orange (#F04E23).
- Depth: Crisp 1px top highlights on raised controls, subtle inner shadows on recessed inputs and toggle channels, 2px physical button press travel.
- Typography: Plus Jakarta Sans titles + JetBrains Mono uppercase silkscreen labels and tabular readouts.
- Never Do: No neon glows, no glass blur, no decorative serifs, no overusing orange beyond key actuators.`,
    cssVariables: `/* Tactile Industrial Hardware | MIT */
:root {
  --hw-chassis: #ECEBE7;
  --hw-plate: #F4F3EF;
  --hw-recess: #E3E1DB;
  --hw-ink: #1E1E1D;
  --hw-muted: #64625C;
  --hw-orange: #F04E23;
  --hw-seam: #CECCC4;
  --hw-radius: 8px;
}`,
  },
  {
    id: 'skill-bauhaus-geometric',
    slug: 'bauhaus-geometric',
    name: 'Bauhaus Geometric',
    tagline:
      'Primary red, cobalt, and ochre geometric anchors with bold 2px black outlines, asymmetric modular blocks, and graphic clarity.',
    category: 'Brutalist',
    tags: ['bauhaus', 'geometric', 'primary-colors', 'asymmetric', 'poster'],
    license: 'MIT',
    palette: ['#F9F6EE', '#FFFFFF', '#111111', '#D92B2B', '#1B49A8', '#EAB308'],
    tokens: {
      bg: '#F9F6EE',
      surface: '#FFFFFF',
      text: '#111111',
      muted: '#4A4842',
      primary: '#D92B2B',
      primaryText: '#FFFFFF',
      border: '#111111',
      radius: '0px',
      shadow: '4px 4px 0px #1B49A8',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'bauhaus-geometric',
    skillMarkdown: `---
name: Bauhaus Geometric
slug: bauhaus-geometric
category: Brutalist
license: MIT
---

# Bauhaus Geometric — Agent Design Skill

## 1. Design Philosophy
Drawing directly from Weimar and Dessau exhibition posters, Bauhaus Geometric pairs functional clarity with bold compositional rhythm. Three elementary shapes (circle, square, triangle) and three primary pigments (red, cobalt, ochre) anchor asymmetric modular layouts bounded by confident 2px black ink lines on warm drafting paper.

## 2. Color Palette & Surface Roles
- **Drafting Cream:** \`#F9F6EE\` — Warm architectural paper field.
- **Modular White:** \`#FFFFFF\` — High-contrast content blocks and form inputs.
- **Drafting Ink:** \`#111111\` — 2px structural borders, heavy typography, and geometric dividers.
- **Bauhaus Red:** \`#D92B2B\` (ink \`#FFFFFF\`) — Primary CTA buttons and focal anchor shapes.
- **Cobalt Blue:** \`#1B49A8\` (ink \`#FFFFFF\`) — Hard offset card shadows, active states, and graphic accents.
- **Ochre Yellow:** \`#EAB308\` (ink \`#111111\`) — Secondary buttons, highlight banners, and circular badges.

## 3. Typography Rules
- **Geometric Sans:** \`Plus Jakarta Sans\` Bold \`700\` for display headlines with tight tracking \`-0.03em\`.
- **Body & Controls:** Medium \`500\` to Bold \`700\`; avoid ultra-thin weights that vanish next to 2px black borders.
- **Structural Rhythm:** Pair bold black titles with compact geometric color markers (e.g., 10px circle, square, triangle trio) sparingly as section identifiers.

## 4. Spacing & Elevation Specs
- **Outline & Offset:** Cards use \`border: 2px solid #111111; box-shadow: 4px 4px 0px #1B49A8; border-radius: 0px;\`.
- **Buttons:** \`2px solid #111111\` with \`3px 3px 0px #111111\` hard shadow.
- **Asymmetric Grids:** Favor 2:1 or 3:2 split modules over identical symmetrical tile grids.

## 5. Component Recipes
- **Color-Blocked Alert:** Ochre \`#EAB308\` panel with \`2px solid #111111\` border and crisp black text (high WCAG contrast).
- **Geometric Toggle:** Rectangular \`2px solid #111111\` track with a circular cobalt or red thumb.
- **Primary Button:** Bauhaus Red \`#D92B2B\` fill, bold white uppercase or title-case label, black 2px frame.

## 6. Explicit "Never Do" Constraints
- **Never** blend primary colors into gradients—keep pigments flat, opaque, and separated by crisp black ink or paper space.
- **Never** put white text on Ochre Yellow (\`#EAB308\`); always use \`#111111\` ink for contrast.
- **Never** use soft blurry shadows or translucent glass overlays.`,
    agentsSnippet: `# AGENTS.md — Bauhaus Geometric

- Aesthetic: Drafting cream (#F9F6EE), modular white (#FFFFFF), 2px #111111 ink borders, flat primary pigments (#D92B2B red, #1B49A8 cobalt, #EAB308 ochre).
- Geometry: 0px sharp rectangular blocks with hard 4px 4px 0 #1B49A8 shadows; circular accents reserved for switches and geometric markers.
- Typography: Bold geometric sans-serif (Plus Jakarta Sans) with strong contrast (#111111 ink on yellow).
- Never Do: No gradients, no blurry shadows, no white text on yellow, no pastel washes.`,
    cssVariables: `/* Bauhaus Geometric | MIT */
:root {
  --bh-bg: #F9F6EE;
  --bh-surface: #FFFFFF;
  --bh-ink: #111111;
  --bh-red: #D92B2B;
  --bh-cobalt: #1B49A8;
  --bh-ochre: #EAB308;
  --bh-border: 2px solid #111111;
  --bh-shadow: 4px 4px 0px #1B49A8;
  --bh-radius: 0px;
}`,
  },
  {
    id: 'skill-frosted-bento-light',
    slug: 'frosted-bento-light',
    name: 'Frosted Bento Light',
    tagline:
      'Translucent daylight glass panels over a soft pastel atmospheric mesh, crisp 1px white specular rims, and rounded modular bento cards.',
    category: 'Glass',
    tags: ['glassmorphism', 'bento', 'daylight', 'frosted', 'modular'],
    license: 'MIT',
    palette: ['#F3F6FC', '#FFFFFF', '#0F172A', '#2563EB', '#BFDBFE'],
    tokens: {
      bg: '#F3F6FC',
      surface: 'rgba(255, 255, 255, 0.72)',
      text: '#0F172A',
      muted: '#475569',
      primary: '#2563EB',
      primaryText: '#FFFFFF',
      border: 'rgba(255, 255, 255, 0.85)',
      radius: '18px',
      shadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'frosted-bento',
    skillMarkdown: `---
name: Frosted Bento Light
slug: frosted-bento-light
category: Glass
license: MIT
---

# Frosted Bento Light — Agent Design Skill

## 1. Design Philosophy
Frosted Bento Light reimagines glassmorphism for daylight productivity. Instead of muddy dark-mode blur, luminous frosted glass tiles (\`rgba(255,255,255,0.68)\`) float over a whisper-soft atmospheric wash of sky blue, warm apricot, and pale iris. Every pane is crisp, airy, and immediately legible thanks to deep slate ink (\`#0F172A\`) and sharp 1px specular white borders.

## 2. Color Palette & Surface Roles
- **Daylight Mesh Base:** \`#F3F6FC\` accented with diffused radial washes (\`#BFDBFE\`, \`#FED7AA\`, \`#D8B4FE\` at low opacity).
- **Frosted Pane:** \`rgba(255, 255, 255, 0.68)\` with \`backdrop-filter: blur(14px)\`.
- **Specular Rim:** \`rgba(255, 255, 255, 0.85)\` — 1px luminous white edge defining each bento cell.
- **Slate Ink:** \`#0F172A\` — High-contrast headlines, metrics, and primary body text.
- **Muted Slate:** \`#475569\` — Secondary descriptions and subtle labels.
- **Daylight Cobalt:** \`#2563EB\` (ink \`#FFFFFF\`) — Primary interactive buttons and active switch states.

## 3. Typography Rules
- **UI & Display:** \`Plus Jakarta Sans\` (Medium \`500\`, SemiBold \`600\`, Bold \`700\`), tight display tracking \`-0.025em\`.
- **Metrics:** Pair KPI numbers with \`font-variant-numeric: tabular-nums\` so live updates never jitter bento tiles.

## 4. Spacing & Elevation Specs
- **Modular Bento Grid:** Consistent \`12px–16px\` gutters between tiles; nested radius rule (\`18px\` outer tile, \`12px\` inner buttons/inputs).
- **Elevation:** Soft diffused slate shadow \`0 8px 24px rgba(15,23,42,0.06)\`—never heavy black shadows.

## 5. Component Recipes
- **Bento Tile:** Translucent white fill, \`blur(14px)\`, \`1px solid rgba(255,255,255,0.85)\`, \`18px\` corner radius.
- **Primary Action:** Crisp solid \`#2563EB\` pill/rounded button (\`12px\` radius) so primary CTAs stand out clearly against translucent surfaces.
- **Glass Input:** \`rgba(255,255,255,0.82)\` fill with \`1px solid rgba(148,163,184,0.35)\` and crisp cobalt focus ring.

## 6. Explicit "Never Do" Constraints
- **Never** drop glass opacity below \`0.60\` behind body copy—readability always beats transparency tricks.
- **Never** use dark cyberpunk neon backgrounds or rainbow-bordered cards.
- **Never** stack frosted glass inside frosted glass; reserve blur for top-level bento tiles.`,
    agentsSnippet: `# AGENTS.md — Frosted Bento Light

- Aesthetic: Daylight pastel mesh (#F3F6FC with soft sky/apricot washes), frosted white tiles (rgba(255,255,255,0.68), blur(14px)), 1px white specular rims.
- Contrast: Deep slate ink (#0F172A), muted slate (#475569), crisp solid cobalt (#2563EB) primary actions.
- Geometry: Modular bento grid, 18px outer card radius, 12px inner controls, soft 0 8px 24px rgba(15,23,42,0.06) shadow.
- Never Do: No low-contrast text on transparent glass, no dark neon backdrops, no nested blur-on-blur cards.`,
    cssVariables: `/* Frosted Bento Light | MIT */
:root {
  --bento-bg: #F3F6FC;
  --bento-glass: rgba(255, 255, 255, 0.68);
  --bento-rim: rgba(255, 255, 255, 0.85);
  --bento-ink: #0F172A;
  --bento-muted: #475569;
  --bento-primary: #2563EB;
  --bento-radius: 18px;
  --bento-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}`,
  },
  {
    id: 'skill-obsidian-linear-saas',
    slug: 'obsidian-linear-saas',
    name: 'Obsidian Linear SaaS',
    tagline:
      'High-precision obsidian dark canvas with 1px graphite hairlines, silver-white optical typography, and crisp monochrome software controls.',
    category: 'Minimal',
    tags: ['dark', 'saas', 'software', 'framer-inspired', 'hairline', 'linear'],
    license: 'MIT',
    palette: ['#0B0C0F', '#14161C', '#262934', '#F4F5F7', '#94A3B8'],
    tokens: {
      bg: '#0B0C0F',
      surface: '#14161C',
      text: '#F4F5F7',
      muted: '#94A3B8',
      primary: '#F4F5F7',
      primaryText: '#0B0C0F',
      border: '#262934',
      radius: '10px',
      shadow: '0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 12px 32px rgba(0, 0, 0, 0.45)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'obsidian-saas',
    skillMarkdown: `---
name: Obsidian Linear SaaS
slug: obsidian-linear-saas
category: Minimal
license: MIT
---

# Obsidian Linear SaaS — Agent Design Skill

## 1. Design Philosophy
Obsidian Linear SaaS distills modern developer-tool and Framer software showcase aesthetics into a disciplined dark-surface system. Instead of glowing neon gradients, depth is communicated through whisper-quiet luminance steps (\`#0B0C0F\` to \`#14161C\`), crisp \`1px\` top specular edges, and razor-sharp monochrome contrast. Ideal for AI developer platforms, issue trackers, cloud consoles, and high-trust software launches.

## 2. Color Palette & Surface Roles
- **Obsidian Canvas:** \`#0B0C0F\` — Deep neutral dark base with minimal cool undertone.
- **Graphite Panel:** \`#14161C\` — Elevated card, popover, and form surfaces (subtle 5–7% brightness lift).
- **Hairline Border:** \`#262934\` — Crisp 1px structural framing around panels and inputs.
- **Optical White:** \`#F4F5F7\` — Headlines, primary copy, and inverted high-contrast primary buttons (ink \`#0B0C0F\`).
- **Slate Muted:** \`#94A3B8\` — Secondary copy, metadata, and inactive navigation links.

## 3. Typography Rules
- **Display & UI Face:** \`Plus Jakarta Sans\` (weights 500, 600). Compensate for dark backgrounds with \`+0.01em\` tracking on body text and \`-0.025em\` on large display titles.
- **Numeric Precision:** Set all metrics, latency numbers, and keyboard shortcuts in \`JetBrains Mono\` with \`font-variant-numeric: tabular-nums\`.

## 4. Spacing & Elevation Specs
- **Corner Radius:** \`10px\` on cards and panels, \`8px\` on buttons and inputs.
- **Specular Hairline:** Pair \`1px solid #262934\` with \`inset 0 1px 0 rgba(255,255,255,0.06)\` so cards feel machined rather than muddy.
- **Grid Rhythm:** Tight 16px internal padding with generous 48px–64px vertical section breathing room.

## 5. Component Recipes
- **Primary CTA:** Solid \`#F4F5F7\` background with \`#0B0C0F\` bold text—instant focus without rainbow gradients.
- **Secondary Action:** \`#14161C\` fill with \`1px solid #262934\` border; lighten border to \`#3F4454\` on hover.
- **Command Bar / Input:** Recessed \`#0F1117\` fill with \`1px solid #262934\` border and crisp monochrome focus ring.

## 6. Explicit "Never Do" Constraints
- **Never** add purple/cyan neon drop shadows or glowing gradient borders around every card.
- **Never** use pure \`#000000\` backgrounds paired with blinding \`#FFFFFF\` borders—maintain subtle graphite step contrast.
- **Never** clutter panels with fake telemetry tickers or pulsing green status dots.`,
    agentsSnippet: `# AGENTS.md — Obsidian Linear SaaS

- Aesthetic: Precision dark software UI — obsidian canvas (#0B0C0F), graphite panels (#14161C), 1px hairline borders (#262934).
- Contrast: Optical white text & inverted primary buttons (#F4F5F7 / #0B0C0F), muted slate metadata (#94A3B8).
- Specular Edge: Add inset 0 1px 0 rgba(255,255,255,0.06) on elevated dark panels; 10px card radius.
- Never Do: No neon purple/blue glow, no rainbow borders, no decorative pulsing dots.`,
    cssVariables: `/* Obsidian Linear SaaS | MIT */
:root {
  --obs-bg: #0B0C0F;
  --obs-surface: #14161C;
  --obs-border: #262934;
  --obs-ink: #F4F5F7;
  --obs-muted: #94A3B8;
  --obs-primary: #F4F5F7;
  --obs-primary-ink: #0B0C0F;
  --obs-radius: 10px;
}`,
  },
  {
    id: 'skill-monolith-studio-folio',
    slug: 'monolith-studio-folio',
    name: 'Monolith Studio Folio',
    tagline:
      'Gallery-stark white portfolio architecture with monumental tight display type, asymmetric index rows, and crisp monochrome rules.',
    category: 'Editorial',
    tags: ['portfolio', 'agency', 'framer-inspired', 'gallery', 'monochrome'],
    license: 'CC-BY-4.0',
    palette: ['#FFFFFF', '#F7F7F6', '#E2E2DF', '#0A0A0A', '#6E6E6B'],
    tokens: {
      bg: '#FFFFFF',
      surface: '#F7F7F6',
      text: '#0A0A0A',
      muted: '#6E6E6B',
      primary: '#0A0A0A',
      primaryText: '#FFFFFF',
      border: '#E2E2DF',
      radius: '4px',
      shadow: 'none',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'monolith-folio',
    skillMarkdown: `---
name: Monolith Studio Folio
slug: monolith-studio-folio
category: Editorial
license: CC-BY-4.0
---

# Monolith Studio Folio — Agent Design Skill

## 1. Design Philosophy
Monolith Studio Folio captures the unmistakable restraint of contemporary European design studios and minimalist Framer portfolio templates. Pure gallery white acts as an uncluttered exhibition wall where oversized tight-tracked typography and structured horizontal index rows carry the entire hierarchy without decorative chrome or color noise.

## 2. Color Palette & Surface Roles
- **Gallery White:** \`#FFFFFF\` — Unbroken full-bleed canvas.
- **Plinth Surface:** \`#F7F7F6\` — Subtle cool-neutral backing for case study frames and form panels.
- **Index Rule:** \`#E2E2DF\` — Crisp 1px horizontal dividers separating project lists and archive entries.
- **Carbon Ink:** \`#0A0A0A\` — Monumental display headings, primary copy, and solid primary actions.
- **Caption Gray:** \`#6E6E6B\` — Years, client disciplines, and quiet footnotes.

## 3. Typography Rules
- **Display Scale:** Oversized neo-grotesque \`Plus Jakarta Sans\` (weight 600–700) with ultra-tight tracking (\`-0.04em\`) and \`0.95\` line-height.
- **Body & Index Rows:** \`14px–15px\` regular weight; right-align years and categories in tabular numerals for scannable archive tables.

## 4. Spacing & Elevation Specs
- **Elevation:** Strictly flat (\`box-shadow: none\`). Create hierarchy exclusively through scale contrast and whitespace.
- **Corner Radius:** Crisp \`4px\` on interactive controls and \`0px\` on full-bleed gallery frames.
- **Negative Space:** Leave at least 35% of above-the-fold canvas open around the studio statement.

## 5. Component Recipes
- **Archive Index Row:** Full-width row with \`1px solid #E2E2DF\` bottom rule, project title left, discipline center, year right; subtly invert or shift fill to \`#F7F7F6\` on hover.
- **Monolith Button:** Solid \`#0A0A0A\` fill, \`#FFFFFF\` text, \`4px\` radius, concise 1–2 word label.

## 6. Explicit "Never Do" Constraints
- **Never** add drop shadows, glassmorphism, or decorative gradient blobs behind portfolio frames.
- **Never** wrap project categories or years in rounded colored pill badges.
- **Never** crowd more than three columns into a case-study showcase grid.`,
    agentsSnippet: `# AGENTS.md — Monolith Studio Folio

- Aesthetic: Stark gallery portfolio (#FFFFFF canvas, #F7F7F6 subtle frames, #0A0A0A carbon ink, #E2E2DF 1px rules).
- Typography: Oversized tight-tracked sans headlines (-0.04em) paired with tabular index rows.
- Geometry: Zero drop shadows, crisp 4px control radius, generous asymmetric whitespace.
- Never Do: No colored tag pills, no drop shadows, no decorative gradients.`,
    cssVariables: `/* Monolith Studio Folio | CC-BY-4.0 */
:root {
  --mono-bg: #FFFFFF;
  --mono-surface: #F7F7F6;
  --mono-border: #E2E2DF;
  --mono-ink: #0A0A0A;
  --mono-muted: #6E6E6B;
  --mono-radius: 4px;
}`,
  },
  {
    id: 'skill-cinema-noir-showreel',
    slug: 'cinema-noir-showreel',
    name: 'Cinema Noir Showreel',
    tagline:
      'Atmospheric warm espresso darkroom with amber-gold highlights, dramatic editorial serifs, and theatrical frame pacing.',
    category: 'Editorial',
    tags: ['cinema', 'dark', 'luxury', 'framer-inspired', 'amber', 'showreel'],
    license: 'MIT',
    palette: ['#120B08', '#1E130E', '#3A261C', '#F5B73B', '#F8F2E7'],
    tokens: {
      bg: '#120B08',
      surface: '#1E130E',
      text: '#F8F2E7',
      muted: '#B8A699',
      primary: '#F5B73B',
      primaryText: '#120B08',
      border: '#3A261C',
      radius: '8px',
      shadow: '0 16px 36px rgba(0, 0, 0, 0.55)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'cinema-noir',
    skillMarkdown: `---
name: Cinema Noir Showreel
slug: cinema-noir-showreel
category: Editorial
license: MIT
---

# Cinema Noir Showreel — Agent Design Skill

## 1. Design Philosophy
Cinema Noir Showreel translates boutique film-house and creative-director Framer showcase templates into a rich, warm darkroom aesthetic. Deep roasted espresso replaces sterile blue-black, while warm gold-amber acts like tungsten studio lighting against creamy ivory editorial serifs. Built for directors, sound designers, luxury launches, and festival sites.

## 2. Color Palette & Surface Roles
- **Darkroom Espresso:** \`#120B08\` — Warm obsidian-brown background with subtle amber hearth gradient at top edge.
- **Velvet Frame:** \`#1E130E\` — Elevated showcase cards and interactive panels.
- **Umber Hairline:** \`#3A261C\` — Warm bronze-brown borders that frame content without harsh white glare.
- **Tungsten Gold:** \`#F5B73B\` (ink \`#120B08\`) — Primary play/action buttons, active chapter markers, and highlight numerals.
- **Ivory Cream:** \`#F8F2E7\` — Primary display headings and readable prose.
- **Warm Taupe:** \`#B8A699\` — Credits, durations, and secondary captions.

## 3. Typography Rules
- **Display Face:** \`Fraunces\` (medium 500, subtle optical contrast) for titles and credits.
- **UI & Timecodes:** \`Plus Jakarta Sans\` for concise controls and \`JetBrains Mono\` for film timecodes (\`00:42:18\`).

## 4. Spacing & Elevation Specs
- **Corner Radius:** \`8px\` on media frames and buttons—restrained and cinematic.
- **Ambient Depth:** Soft deep black shadows (\`0 16px 36px rgba(0,0,0,0.55)\`) plus subtle warm radial glow strictly at focal hero headers.

## 5. Component Recipes
- **Showreel CTA:** Solid \`#F5B73B\` gold button with deep \`#120B08\` bold label.
- **Credit Strip:** Horizontal hairline rule \`#3A261C\` with role left, talent right in ivory/taupe pairing.

## 6. Explicit "Never Do" Constraints
- **Never** use cool slate/indigo grays (\`#1E293B\`)—all neutrals must remain strictly warm espresso/umber.
- **Never** overuse tungsten gold on large paragraph blocks; restrict it to the 10% accent budget.
- **Never** pair condensed neon sci-fi fonts with this theatrical serif system.`,
    agentsSnippet: `# AGENTS.md — Cinema Noir Showreel

- Aesthetic: Warm espresso darkroom (#120B08), velvet umber surfaces (#1E130E), bronze hairlines (#3A261C).
- Accent & Type: Tungsten gold (#F5B73B / #120B08 ink) CTAs, ivory Fraunces serif display (#F8F2E7), warm taupe metadata (#B8A699).
- Geometry: 8px radius, theatrical dark shadows, warm tungsten top-edge radial sheen.
- Never Do: No cool blue-slate dark greys, no cyan/purple glow, no gold body paragraphs.`,
    cssVariables: `/* Cinema Noir Showreel | MIT */
:root {
  --noir-bg: #120B08;
  --noir-surface: #1E130E;
  --noir-border: #3A261C;
  --noir-ink: #F8F2E7;
  --noir-muted: #B8A699;
  --noir-gold: #F5B73B;
  --noir-radius: 8px;
}`,
  },
  {
    id: 'skill-sandstone-atelier',
    slug: 'sandstone-atelier',
    name: 'Sandstone Atelier',
    tagline:
      'Architectural travertine and limestone commerce system with refined serif headings, organic umber ink, and serene tactile pacing.',
    category: 'Minimal',
    tags: ['architecture', 'interior', 'ecommerce', 'framer-inspired', 'warm'],
    license: 'CC-BY-4.0',
    palette: ['#F3EFE8', '#FCFBF8', '#DDD6C9', '#2A241E', '#6B5B45'],
    tokens: {
      bg: '#F3EFE8',
      surface: '#FCFBF8',
      text: '#2A241E',
      muted: '#73685B',
      primary: '#2A241E',
      primaryText: '#FCFBF8',
      border: '#DDD6C9',
      radius: '6px',
      shadow: '0 2px 10px rgba(42, 36, 30, 0.04)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'sandstone-atelier',
    skillMarkdown: `---
name: Sandstone Atelier
slug: sandstone-atelier
category: Minimal
license: CC-BY-4.0
---

# Sandstone Atelier — Agent Design Skill

## 1. Design Philosophy
Sandstone Atelier draws inspiration from architectural interior practices, boutique furniture showrooms, and serene Framer hospitality templates. Natural mineral tones—warm travertine, unbleached limestone, and roasted umber—create an unhurried, gallery-calm digital showroom where physical craft and pricing clarity shine without salesy clutter.

## 2. Color Palette & Surface Roles
- **Travertine Canvas:** \`#F3EFE8\` — Sun-warmed mineral stone backdrop.
- **Limestone Card:** \`#FCFBF8\` — Soft off-white product and editorial cards.
- **Sand Hairline:** \`#DDD6C9\` — Delicate 1px dividers and input frames.
- **Roasted Umber:** \`#2A241E\` — Rich dark earth ink for headlines and primary actions (softer than jet black).
- **Warm Clay Muted:** \`#73685B\` — Material specs, dimensions, and secondary notes.
- **Olive Bronze Accent:** \`#6B5B45\` — Subtle active states and editorial underlines.

## 3. Typography Rules
- **Display Face:** \`Fraunces\` (400–500 weight, tight leading) for collection titles and object names.
- **Body & Specs:** \`Plus Jakarta Sans\` (14px–15px) paired with tabular numerals for dimensions and pricing.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Refined \`6px\` on cards and buttons—never overly bubbly or harshly sharp.
- **Elevation:** Whisper-light \`0 2px 10px rgba(42, 36, 30, 0.04)\` paired with \`1px solid #DDD6C9\`.
- **Breathing Room:** Generous \`24px–32px\` inner padding so objects and text never feel cramped.

## 5. Component Recipes
- **Atelier Action Button:** Solid \`#2A241E\` fill with \`#FCFBF8\` text, \`6px\` radius, calm 180ms hover transition.
- **Material Spec Row:** Hairline \`#DDD6C9\` top divider, label left in muted clay, value right in umber ink.

## 6. Explicit "Never Do" Constraints
- **Never** use bright e-commerce urgency badges (flashing red discount pills or countdown banners).
- **Never** mix cool blue-gray borders with warm travertine backgrounds.
- **Never** apply heavy drop shadows that make stone surfaces look like floating plastic.`,
    agentsSnippet: `# AGENTS.md — Sandstone Atelier

- Aesthetic: Warm architectural travertine (#F3EFE8), limestone panels (#FCFBF8), sand hairlines (#DDD6C9).
- Typography & Ink: Fraunces serif display + Plus Jakarta Sans body in roasted umber (#2A241E) and warm clay (#73685B).
- Geometry: Soft 6px corners, whisper-light warm elevation, spacious showroom padding.
- Never Do: No red discount badges, no cool blue-gray borders, no heavy plastic shadows.`,
    cssVariables: `/* Sandstone Atelier | CC-BY-4.0 */
:root {
  --stone-bg: #F3EFE8;
  --stone-surface: #FCFBF8;
  --stone-border: #DDD6C9;
  --stone-ink: #2A241E;
  --stone-muted: #73685B;
  --stone-accent: #6B5B45;
  --stone-radius: 6px;
}`,
  },
  {
    id: 'skill-acid-pop-zine',
    slug: 'acid-pop-zine',
    name: 'Acid Pop Zine',
    tagline:
      'Expressive cultural zine aesthetic pairing deep plum-wine blocks, electric chartreuse accents, chalk surfaces, and bold 2px graphic borders.',
    category: 'Brutalist',
    tags: ['zine', 'culture', 'bold', 'framer-inspired', 'poster', 'chartreuse'],
    license: 'MIT',
    palette: ['#3A0A22', '#FAF8F4', '#D9F93B', '#141413', '#F472B6'],
    tokens: {
      bg: '#3A0A22',
      surface: '#FAF8F4',
      text: '#141413',
      muted: '#574B51',
      primary: '#D9F93B',
      primaryText: '#141413',
      border: '#141413',
      radius: '0px',
      shadow: '4px 4px 0px #141413',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'acid-zine',
    skillMarkdown: `---
name: Acid Pop Zine
slug: acid-pop-zine
category: Brutalist
license: MIT
---

# Acid Pop Zine — Agent Design Skill

## 1. Design Philosophy
Acid Pop Zine channels independent print zines, festival posters, and expressive Framer culture templates. Deep burgundy-plum frames crisp chalk-white editorial cards, punctuated by unapologetic electric chartreuse interactive blocks and hard \`2px\` black graphic outlines. High energy, unmistakably human, and immune to corporate blandness.

## 2. Color Palette & Surface Roles
- **Plum Poster Ground:** \`#3A0A22\` — Saturated editorial wine backdrop.
- **Chalk Paper Card:** \`#FAF8F4\` — High-legibility matte card surface for all primary reading and form controls.
- **Acid Chartreuse:** \`#D9F93B\` (ink \`#141413\`) — Primary CTA buttons, issue stamps, and active switches.
- **Graphic Ink:** \`#141413\` — 2px structural borders, hard offset shadows, and bold typography.
- **Rose Pop Accent:** \`#F472B6\` — Sparing geometric motif accent for decorative tiles.

## 3. Typography Rules
- **Display Face:** \`Fraunces\` (bold 600–700) for expressive zine mastheads that clash deliberately with geometric borders.
- **UI & Controls:** \`Plus Jakarta Sans\` (bold 700) with crisp uppercase micro-labels for buttons and issue numbers.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Strict \`0px\` on cards, buttons, and inputs for sharp cut-paper poster fidelity.
- **Hard Offset Shadow:** \`4px 4px 0px #141413\` on cards and \`3px 3px 0px #141413\` on buttons.

## 5. Component Recipes
- **Chartreuse CTA:** \`#D9F93B\` fill, \`2px solid #141413\` border, \`#141413\` bold label, \`3px 3px 0px #141413\` shadow that compresses on press.
- **Zine Card:** \`#FAF8F4\` surface with \`2px solid #141413\` outline so long-form copy stays crisp and WCAG AAA readable against the plum backdrop.

## 6. Explicit "Never Do" Constraints
- **Never** set body paragraphs directly in chartreuse on white—keep chartreuse strictly as a solid fill behind dark \`#141413\` ink.
- **Never** soften borders with translucent blur or rounded \`20px\` corners.
- **Never** lose contrast on inputs—keep all form fields solid chalk white with 2px ink borders.`,
    agentsSnippet: `# AGENTS.md — Acid Pop Zine

- Aesthetic: Deep plum-wine backdrop (#3A0A22), crisp chalk cards (#FAF8F4), electric chartreuse (#D9F93B) primary actions, 2px black outlines (#141413).
- Typography: Expressive Fraunces serif titles paired with bold Plus Jakarta Sans controls.
- Geometry: 0px sharp corners, hard 4px 4px 0px #141413 offset shadows.
- Never Do: No blurred shadows, no rounded corners, no chartreuse text on light backgrounds.`,
    cssVariables: `/* Acid Pop Zine | MIT */
:root {
  --zine-bg: #3A0A22;
  --zine-surface: #FAF8F4;
  --zine-acid: #D9F93B;
  --zine-ink: #141413;
  --zine-muted: #574B51;
  --zine-rose: #F472B6;
  --zine-shadow: 4px 4px 0px #141413;
}`,
  },
  {
    id: 'skill-smoked-prism-glass',
    slug: 'smoked-prism-glass',
    name: 'Smoked Prism Glass',
    tagline:
      'Dark smoked obsidian glass panels over a restrained midnight glacier wash with crisp specular top rims and sky-ice accents.',
    category: 'Glass',
    tags: ['glass', 'dark', 'fintech', 'framer-inspired', 'translucent', 'bento'],
    license: 'MIT',
    palette: ['#0B101B', '#141B2D', '#27354F', '#38BDF8', '#F1F5F9'],
    tokens: {
      bg: '#0B101B',
      surface: 'rgba(20, 27, 45, 0.76)',
      text: '#F1F5F9',
      muted: '#94A3B8',
      primary: '#38BDF8',
      primaryText: '#082F49',
      border: 'rgba(148, 163, 184, 0.22)',
      radius: '16px',
      shadow: '0 12px 32px rgba(2, 6, 23, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'smoked-glass',
    skillMarkdown: `---
name: Smoked Prism Glass
slug: smoked-prism-glass
category: Glass
license: MIT
---

# Smoked Prism Glass — Agent Design Skill

## 1. Design Philosophy
Smoked Prism Glass is the dark-mode architectural counterpart to daylight bento glass—widely seen in flagship Framer fintech, spatial analytics, and AI infrastructure templates. Smoked translucent slate panels (\`rgba(20,27,45,0.76)\`) catch a crisp \`1px\` top rim highlight over a restrained midnight glacier gradient, maintaining crisp readability without purple cyberpunk clichés.

## 2. Color Palette & Surface Roles
- **Midnight Wash:** \`#0B101B\` with restrained deep steel-blue radial illumination (\`rgba(56,189,248,0.14)\`).
- **Smoked Glass Tile:** \`rgba(20, 27, 45, 0.76)\` with \`backdrop-filter: blur(16px)\`.
- **Specular Rim:** \`rgba(148, 163, 184, 0.22)\` border plus \`inset 0 1px 0 rgba(255,255,255,0.14)\` upper edge light.
- **Glacier Ice Primary:** \`#38BDF8\` (ink \`#082F49\`) — High-contrast primary CTA buttons and active metrics.
- **Frosted White Ink:** \`#F1F5F9\` — Primary headlines and numerical readouts.
- **Cool Slate Muted:** \`#94A3B8\` — Axis labels and helper descriptions.

## 3. Typography Rules
- **Display & UI Face:** \`Plus Jakarta Sans\` (600 SemiBold headings, 400 body with slight \`+0.01em\` optical compensation).
- **Metrics:** Tabular numerals (\`tabular-nums\`) in \`JetBrains Mono\` or \`Plus Jakarta Sans\`.

## 4. Spacing & Elevation Specs
- **Corner Radius:** \`16px\` on smoked glass tiles, \`10px\` on inner controls.
- **Blur Budget:** Limit \`backdrop-filter: blur(16px)\` to primary top-level cards—never nest blurred layers inside blurred layers.

## 5. Component Recipes
- **Prism Tile:** Smoked slate translucent card, crisp 1px rim, subtle top inner highlight, soft dark ambient shadow.
- **Ice Action Button:** Solid \`#38BDF8\` fill with deep \`#082F49\` bold label for crisp WCAG AA+ contrast.

## 6. Explicit "Never Do" Constraints
- **Never** replace the restrained steel-glacier wash with hyper-saturated purple/magenta neon gradients.
- **Never** drop smoked panel opacity below \`0.70\` where body text sits.
- **Never** stack translucent glass popovers without raising surface opacity to \`0.92\`.`,
    agentsSnippet: `# AGENTS.md — Smoked Prism Glass

- Aesthetic: Midnight slate wash (#0B101B) with smoked glass panels (rgba(20,27,45,0.76), blur(16px)) and top specular rim.
- Accents: Crisp sky-ice (#38BDF8 / #082F49 ink) primary CTAs, frosted white text (#F1F5F9), cool slate muted (#94A3B8).
- Geometry: 16px card radius, 10px control radius, subtle inset top-edge light.
- Never Do: No purple/magenta neon glow, no low-opacity unreadable glass, no nested blur cards.`,
    cssVariables: `/* Smoked Prism Glass | MIT */
:root {
  --prism-bg: #0B101B;
  --prism-surface: rgba(20, 27, 45, 0.76);
  --prism-border: rgba(148, 163, 184, 0.22);
  --prism-ink: #F1F5F9;
  --prism-muted: #94A3B8;
  --prism-primary: #38BDF8;
  --prism-primary-ink: #082F49;
  --prism-radius: 16px;
}`,
  },
  {
    id: 'skill-warm-kinetic-agency',
    slug: 'warm-kinetic-agency',
    name: 'Warm Kinetic Agency',
    tagline:
      'High-energy studio launch aesthetic combining bone-white sculpted blocks, vibrant signal-orange pills, and confident oversized sans type.',
    category: 'Tactile',
    tags: ['agency', 'startup', 'framer-inspired', 'orange', 'sculpted', 'modern'],
    license: 'MIT',
    palette: ['#F5F4EF', '#FFFFFF', '#E5E3DB', '#FF4D1C', '#141413'],
    tokens: {
      bg: '#F5F4EF',
      surface: '#FFFFFF',
      text: '#141413',
      muted: '#66635B',
      primary: '#FF4D1C',
      primaryText: '#FFFFFF',
      border: '#E5E3DB',
      radius: '20px',
      shadow: '0 6px 20px rgba(20, 20, 19, 0.05)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'kinetic-studio',
    skillMarkdown: `---
name: Warm Kinetic Agency
slug: warm-kinetic-agency
category: Tactile
license: MIT
---

# Warm Kinetic Agency — Agent Design Skill

## 1. Design Philosophy
Warm Kinetic Agency reflects the tactile, high-craft studio websites popular across Framer's Agency and Product Launch showcases. Soft bone-stone backdrops frame large, generously rounded white modular blocks (\`20px\` radius) anchored by unapologetically vibrant signal-orange interactive pills and crisp dark charcoal headlines.

## 2. Color Palette & Surface Roles
- **Bone Canvas:** \`#F5F4EF\` — Warm light studio stone so pure white modular tiles stand out effortlessly.
- **Sculpted Tile:** \`#FFFFFF\` — Clean elevated feature blocks with subtle \`1px solid #E5E3DB\` perimeter.
- **Kinetic Orange:** \`#FF4D1C\` (ink \`#FFFFFF\`) — High-intent primary pill CTAs, active toggles, and key focal highlights.
- **Studio Charcoal:** \`#141413\` — Bold tight headlines and secondary solid buttons.
- **Warm Slate:** \`#66635B\` — Concise studio descriptions and captions.

## 3. Typography Rules
- **Display Face:** \`Plus Jakarta Sans\` (700 Bold) with tight tracking (\`-0.03em\`) and punchy 1.05 line-height.
- **Body Face:** \`Plus Jakarta Sans\` (400–500) at 15px–16px for crisp readability.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Generous \`20px\` on modular cards, \`9999px\` full-pill on primary CTA buttons, \`12px\` on inputs.
- **Motion Physics:** Snappy \`150ms cubic-bezier(0.16, 1, 0.3, 1)\` lift or scale press on interactive buttons.

## 5. Component Recipes
- **Kinetic Pill CTA:** Vibrant \`#FF4D1C\` full-pill button with tactile bottom shadow (\`0 4px 12px rgba(255,77,28,0.28)\`) that presses cleanly on click.
- **Modular Bento Feature Card:** White \`20px\` card with \`24px\` outer padding, crisp metric/title left, pill trigger right.

## 6. Explicit "Never Do" Constraints
- **Never** dilute the single orange accent by introducing competing teal, purple, or neon green accents.
- **Never** wrap static labels or metadata in orange pills—reserve orange strictly for interactive actions.
- **Never** mix sharp \`0px\` boxes inside the rounded \`20px\` modular card grid.`,
    agentsSnippet: `# AGENTS.md — Warm Kinetic Agency

- Aesthetic: Warm bone studio canvas (#F5F4EF), sculpted white modular cards (#FFFFFF, 20px radius), vibrant signal-orange pill CTAs (#FF4D1C).
- Typography: Bold tight-tracked Plus Jakarta Sans (-0.03em) in deep charcoal (#141413).
- Motion: Snappy 150ms spring-settle transitions on buttons and switches.
- Never Do: No competing secondary accent hues, no orange static tags, no 0px corner mismatches.`,
    cssVariables: `/* Warm Kinetic Agency | MIT */
:root {
  --kin-bg: #F5F4EF;
  --kin-surface: #FFFFFF;
  --kin-border: #E5E3DB;
  --kin-ink: #141413;
  --kin-muted: #66635B;
  --kin-primary: #FF4D1C;
  --kin-radius: 20px;
}`,
  },
  {
    id: 'skill-crt-phosphor-terminal',
    slug: 'crt-phosphor-terminal',
    name: 'CRT Phosphor Terminal',
    tagline:
      'Authentic hardware console system with dark phosphor screen scanlines, amber-gold active controls, sage readouts, and tabular monospace discipline.',
    category: 'Retro',
    tags: ['terminal', 'console', 'monospace', 'crt', 'framer-inspired', 'amber'],
    license: 'Apache-2.0',
    palette: ['#0A0F0C', '#111A15', '#253D2F', '#F5A623', '#4ADE80'],
    tokens: {
      bg: '#0A0F0C',
      surface: '#111A15',
      text: '#D9F2E2',
      muted: '#6E947D',
      primary: '#F5A623',
      primaryText: '#0A0F0C',
      border: '#253D2F',
      radius: '2px',
      shadow: '0 0 0 1px rgba(74, 222, 128, 0.08)',
      fontDisplay: '"JetBrains Mono", monospace',
      fontBody: '"JetBrains Mono", monospace',
    },
    previewVariant: 'phosphor-terminal',
    skillMarkdown: `---
name: CRT Phosphor Terminal
slug: crt-phosphor-terminal
category: Retro
license: Apache-2.0
---

# CRT Phosphor Terminal — Agent Design Skill

## 1. Design Philosophy
CRT Phosphor Terminal celebrates classic UNIX workstations, oscilloscope instrumentation, and modern Framer developer-console portfolios. Subtle horizontal scanlines and muted forest-black glass frame ultra-legible mint-white and warm amber monospace telemetry—retro authenticity engineered for comfortable extended reading.

## 2. Color Palette & Surface Roles
- **Phosphor Black:** \`#0A0F0C\` — Deep pine-tinted CRT screen canvas with subtle 3px scanline texture.
- **Console Panel:** \`#111A15\` — Framed readout modules and command forms.
- **Grid Wire:** \`#253D2F\` — Crisp 1px terminal box rules.
- **Amber Action:** \`#F5A623\` (ink \`#0A0F0C\`) — High-visibility primary buttons and active cursors.
- **Phosphor Mint:** \`#D9F2E2\` — Primary console text (softer and less fatiguing than raw lime \`#00FF00\`).
- **Sage Signal:** \`#4ADE80\` — Positive metrics and key numeric values.
- **Muted Moss:** \`#6E947D\` — Timestamps and secondary metadata.

## 3. Typography Rules
- **Monospace Only:** Set 100% of display headings, body copy, and buttons in \`JetBrains Mono\` with \`tabular-nums\`.
- **Alignment:** Align keys and values on rigid grid boundaries; use uppercase short labels (\`10px–11px\`) with \`0.08em\` tracking.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Crisp \`2px\` throughout—never rounded pills.
- **Elevation:** Flat bordered modules with subtle \`1px\` phosphor highlight rather than blurry drop shadows.

## 5. Component Recipes
- **Terminal Execute Button:** Solid amber \`#F5A623\` block with dark \`#0A0F0C\` bold monospace text and \`2px\` corners.
- **Console Input:** Recessed \`#0A0F0C\` field with \`1px solid #253D2F\` frame and amber focus outline.

## 6. Explicit "Never Do" Constraints
- **Never** use blinding raw \`#00FF00\` lime for body paragraphs—use readable phosphor mint \`#D9F2E2\`.
- **Never** mix editorial serif fonts or soft pill buttons into this hardware console aesthetic.
- **Never** make scanline opacity higher than \`0.08\`, or text legibility will degrade.`,
    agentsSnippet: `# AGENTS.md — CRT Phosphor Terminal

- Aesthetic: Deep pine CRT canvas (#0A0F0C with faint scanlines), framed console panels (#111A15), 1px moss borders (#253D2F).
- Accents & Type: 100% JetBrains Mono tabular-nums; phosphor mint copy (#D9F2E2), sage readouts (#4ADE80), solid amber CTAs (#F5A623 / #0A0F0C ink).
- Geometry: Crisp 2px corners, flat hardware framing, zero blurred drop shadows.
- Never Do: No harsh #00FF00 neon green prose, no serif fonts, no rounded pill buttons.`,
    cssVariables: `/* CRT Phosphor Terminal | Apache-2.0 */
:root {
  --crt-bg: #0A0F0C;
  --crt-surface: #111A15;
  --crt-border: #253D2F;
  --crt-ink: #D9F2E2;
  --crt-muted: #6E947D;
  --crt-amber: #F5A623;
  --crt-sage: #4ADE80;
  --crt-radius: 2px;
}`,
  },
  {
    id: 'skill-thermal-infrared',
    slug: 'thermal-infrared-scan',
    name: 'Thermal Infrared Scan',
    tagline:
      'FLIR heat-map camera palette with deep indigo thermal voids, molten magenta-to-yellow heat plumes, and reticle telemetry.',
    category: 'Experimental',
    tags: ['thermal', 'infrared', 'heat-map', 'scientific', 'experimental'],
    license: 'MIT',
    palette: ['#0C0420', '#5B107D', '#E11D74', '#FF6B00', '#FFE64D'],
    tokens: {
      bg: '#0C0420',
      surface: 'rgba(28, 12, 54, 0.84)',
      text: '#FFF7D6',
      muted: '#C4A5E8',
      primary: '#FFE64D',
      primaryText: '#0C0420',
      border: 'rgba(255, 107, 0, 0.48)',
      radius: '4px',
      shadow: '0 0 26px rgba(225, 29, 116, 0.28)',
      fontDisplay: '"JetBrains Mono", monospace',
      fontBody: '"JetBrains Mono", monospace',
    },
    previewVariant: 'thermal-infrared',
    skillMarkdown: `---
name: Thermal Infrared Scan
slug: thermal-infrared-scan
category: Experimental
license: MIT
---

# Thermal Infrared Scan — Agent Design Skill

## 1. Design Philosophy
Thermal Infrared Scan borrows the unmistakable false-color signature of FLIR thermal imaging cameras. Cool ultraviolet-black voids transition into glowing magenta, plasma orange, and incandescent yellow focal hotspots, paired with precision crosshair overlays and temperature scale legends.

## 2. Color Palette & Surface Roles
- **Thermal Void:** \`#0C0420\` — Coolest ambient background field.
- **Infrared Violet:** \`#5B107D\` — Mid-low heat contour washes.
- **Molten Magenta:** \`#E11D74\` — High-energy thermal transition rings.
- **Plasma Orange:** \`#FF6B00\` — Active borders, alerts, and warm intensity bands.
- **Incandescent Yellow:** \`#FFE64D\` (ink \`#0C0420\`) — Peak temperature focal CTAs and active hotspots.

## 3. Typography Rules
- **Instrument Face:** \`JetBrains Mono\` across display metrics, buttons, and crosshair coordinates with \`tabular-nums\`.
- **Contrast Discipline:** Always pair incandescent yellow \`#FFE64D\` fills with deep void ink \`#0C0420\`.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Crisp \`4px\` instrument corners.
- **Glow Elevation:** Thermal radial blooms behind focal data cards rather than heavy black drop shadows.

## 5. Component Recipes
- **Hotspot Primary Button:** Solid \`#FFE64D\` fill with \`#0C0420\` bold monospace text and \`1px solid #FF6B00\` perimeter.
- **Thermal Legend Strip:** Horizontal linear gradient bar (\`#0C0420 → #E11D74 → #FF6B00 → #FFE64D\`) bookended by tabular Celsius readouts.

## 6. Explicit "Never Do" Constraints
- **Never** place white text over incandescent yellow \`#FFE64D\`.
- **Never** use traditional editorial serif typography inside a thermal imaging interface.
- **Never** flatten the canvas into monochrome—keep the stepped indigo-magenta-orange-yellow temperature spectrum intact.`,
    agentsSnippet: `# AGENTS.md — Thermal Infrared Scan

- Palette: FLIR false-color spectrum — #0C0420 thermal void, #5B107D violet, #E11D74 magenta, #FF6B00 orange borders, #FFE64D peak-heat CTA (ink #0C0420).
- Type: 100% JetBrains Mono with tabular-nums, crosshair coordinates, and temperature scale strips.
- Never Do: No white text on yellow, no serif fonts, no dull gray-on-gray cards.`,
    cssVariables: `/* Thermal Infrared Scan | MIT */
:root {
  --flir-void: #0C0420;
  --flir-violet: #5B107D;
  --flir-magenta: #E11D74;
  --flir-orange: #FF6B00;
  --flir-yellow: #FFE64D;
  --flir-radius: 4px;
}`,
  },
  {
    id: 'skill-liquid-chrome',
    slug: 'liquid-chrome-y2k',
    name: 'Liquid Chrome Y2K',
    tagline:
      'Turn-of-the-millennium brushed metallic surfaces, specular silver gradients, pill capsules, and electric cobalt accents.',
    category: 'Experimental',
    tags: ['y2k', 'chrome', 'metallic', 'futuristic', 'capsule'],
    license: 'MIT',
    palette: ['#DDE3EC', '#F8FAFC', '#94A3B8', '#1D4ED8', '#0F172A'],
    tokens: {
      bg: '#DDE3EC',
      surface: '#F4F7FB',
      text: '#0F172A',
      muted: '#475569',
      primary: '#1D4ED8',
      primaryText: '#FFFFFF',
      border: '#94A3B8',
      radius: '9999px',
      shadow:
        'inset 0 2px 3px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(100,116,139,0.28), 0 8px 20px rgba(15,23,42,0.12)',
      fontDisplay: '"Plus Jakarta Sans", sans-serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'liquid-chrome',
    skillMarkdown: `---
name: Liquid Chrome Y2K
slug: liquid-chrome-y2k
category: Experimental
license: MIT
---

# Liquid Chrome Y2K — Agent Design Skill

## 1. Design Philosophy
Liquid Chrome Y2K revives year-2000 industrial electronics, translucent mini-disc players, and liquid-mercury editorial art direction. Specular silver highlights, brushed-metal bevels, orbital star emblems, and sharp electric cobalt (\`#1D4ED8\`) create an unmistakable chrome-age future.

## 2. Color Palette & Surface Roles
- **Brushed Aluminum Base:** \`#DDE3EC\` — Cool silver-metallic studio backdrop.
- **Specular Highlight:** \`#F8FAFC\` — Top-edge glossy reflections on chrome surfaces.
- **Alloy Rim:** \`#94A3B8\` — Crisp metallic perimeter borders.
- **Y2K Cobalt:** \`#1D4ED8\` (ink \`#FFFFFF\`) — High-voltage anodized primary actions.
- **Obsidian Chrome Ink:** \`#0F172A\` — High-contrast headlines and crisp micro-labels.

## 3. Typography Rules
- **Display:** \`Plus Jakarta Sans\` Bold with tight tracking (\`-0.04em\`) paired with italic or wide-tracked silver micro-tags.
- **Data:** \`JetBrains Mono\` with \`tabular-nums\` for edition numbers and frequencies.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Generous \`24px\` chrome housings with full-pill \`9999px\` capsule buttons.
- **Elevation:** Dual inner specular highlight (\`inset 0 2px 3px #FFFFFF\`) + lower metallic shade (\`inset 0 -3px 6px rgba(100,116,139,0.3)\`).

## 5. Component Recipes
- **Anodized Pill Button:** Linear vertical highlight gradient over \`#1D4ED8\` with crisp top rim sheen.
- **Chrome Card Module:** Multi-stop metallic gradient (\`#FFFFFF → #E2E8F0 → #F8FAFC\`) framed by \`1.5px solid #94A3B8\`.

## 6. Explicit "Never Do" Constraints
- **Never** use flat matte beige or paper textures—chrome surfaces must show directional specular sheen.
- **Never** drop text contrast below WCAG AA over bright silver gradients—keep primary ink deep \`#0F172A\`.
- **Never** use sharp 0px brutalist corners on capsule controls.`,
    agentsSnippet: `# AGENTS.md — Liquid Chrome Y2K

- Aesthetic: Brushed metallic silver gradients (#DDE3EC / #F8FAFC), specular top-rim inner highlights, alloy #94A3B8 borders, electric cobalt #1D4ED8 pill buttons.
- Typography: Plus Jakarta Sans Bold (-0.04em) + JetBrains Mono tabular-nums.
- Never Do: No warm beige paper, no flat unshaded cards, no low-contrast gray-on-silver text.`,
    cssVariables: `/* Liquid Chrome Y2K | MIT */
:root {
  --chrome-bg: #DDE3EC;
  --chrome-light: #F8FAFC;
  --chrome-rim: #94A3B8;
  --chrome-cobalt: #1D4ED8;
  --chrome-ink: #0F172A;
  --chrome-radius: 24px;
}`,
  },
  {
    id: 'skill-risograph-overprint',
    slug: 'risograph-overprint',
    name: 'Risograph Overprint',
    tagline:
      'Japanese soy-ink printmaking aesthetic with misregistered fluorescent pink and riso blue overprints, crop marks, and paper grain.',
    category: 'Experimental',
    tags: ['risograph', 'printmaking', 'overprint', 'indie-zine', 'halftone'],
    license: 'CC-BY-4.0',
    palette: ['#FBF7EE', '#FF48B0', '#0078BF', '#FFE800', '#1E1B4B'],
    tokens: {
      bg: '#FBF7EE',
      surface: '#FFFFFF',
      text: '#1E1B4B',
      muted: '#5A5575',
      primary: '#FF48B0',
      primaryText: '#1E1B4B',
      border: '#0078BF',
      radius: '2px',
      shadow: '5px 5px 0px rgba(0, 120, 191, 0.85)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'risograph-overprint',
    skillMarkdown: `---
name: Risograph Overprint
slug: risograph-overprint
category: Experimental
license: CC-BY-4.0
---

# Risograph Overprint — Agent Design Skill

## 1. Design Philosophy
Risograph Overprint celebrates independent Japanese stencil duplicators where each ink drum prints separately onto warm toothy paper. Deliberate 3px–5px offset color blocks in fluorescent pink (\`#FF48B0\`) and riso royal blue (\`#0078BF\`) multiply where they overlap, creating rich indie-print warmth.

## 2. Color Palette & Surface Roles
- **Uncoated Riso Paper:** \`#FBF7EE\` — Warm newsprint canvas with subtle halftone speckle.
- **Fluorescent Pink Drum:** \`#FF48B0\` — Vibrant offset shadow layers and highlight stamps.
- **Riso Blue Drum:** \`#0078BF\` — Structural borders, offset print plates, and primary linework.
- **Sunflower Drum:** \`#FFE800\` — Spot highlight accents.
- **Overprint Indigo Ink:** \`#1E1B4B\` — Deep blue-black typography simulating overlapping soy inks.

## 3. Typography Rules
- **Display:** \`Fraunces\` SemiBold editorial serif with expressive curves.
- **Metadata & Registration:** \`JetBrains Mono\` with printmaker crop marks (\`+\`) and ink drum labels (\`DRUM 01 / 02\`).

## 4. Spacing & Elevation Specs
- **Corner Radius:** Crisp \`2px\` trimmed print edges.
- **Offset Plate Depth:** Dual-color solid offset shadows (\`5px 5px 0 #0078BF\` or \`-4px 4px 0 #FF48B0\`) instead of blurred gray shadows.

## 5. Component Recipes
- **Misregistered Print Card:** White surface with \`1.5px solid #0078BF\` frame and hard offset \`#FF48B0\` ink shadow.
- **Soy-Ink Action Button:** Bold \`#0078BF\` or \`#FF48B0\` solid block with opposing drum offset shadow.

## 6. Explicit "Never Do" Constraints
- **Never** use smooth digital drop shadows or glossy glass blur.
- **Never** use pure \`#000000\` black—keep ink rooted in deep indigo \`#1E1B4B\`.
- **Never** add more than 3 spot-ink drum colors to a single layout.`,
    agentsSnippet: `# AGENTS.md — Risograph Overprint

- Palette: Warm uncoated paper (#FBF7EE), fluorescent pink drum (#FF48B0), riso blue drum (#0078BF), sunflower highlight (#FFE800), deep indigo ink (#1E1B4B).
- Depth: Misregistered solid 4–5px offset ink shadows + registration crop marks, zero blurred shadows.
- Typography: Fraunces display serif + Plus Jakarta Sans body + JetBrains Mono ink metadata.`,
    cssVariables: `/* Risograph Overprint | CC-BY-4.0 */
:root {
  --riso-paper: #FBF7EE;
  --riso-pink: #FF48B0;
  --riso-blue: #0078BF;
  --riso-yellow: #FFE800;
  --riso-ink: #1E1B4B;
  --riso-radius: 2px;
}`,
  },
  {
    id: 'skill-architectural-blueprint',
    slug: 'architectural-blueprint-cad',
    name: 'Blueprint Architectural CAD',
    tagline:
      'Saturated Prussian cyanotype drafting sheet with millimeter coordinate grids, dimension arrows, and stark white linework.',
    category: 'Experimental',
    tags: ['blueprint', 'cad', 'cyanotype', 'engineering', 'architecture'],
    license: 'Apache-2.0',
    palette: ['#0B3D91', '#082E6F', '#1E5BC6', '#F0F7FF', '#7DD3FC'],
    tokens: {
      bg: '#0B3D91',
      surface: 'rgba(8, 46, 111, 0.78)',
      text: '#F0F7FF',
      muted: '#A8CCFF',
      primary: '#F0F7FF',
      primaryText: '#0B3D91',
      border: 'rgba(240, 247, 255, 0.45)',
      radius: '0px',
      shadow: 'none',
      fontDisplay: '"JetBrains Mono", monospace',
      fontBody: '"JetBrains Mono", monospace',
    },
    previewVariant: 'architectural-blueprint',
    skillMarkdown: `---
name: Blueprint Architectural CAD
slug: architectural-blueprint-cad
category: Experimental
license: Apache-2.0
---

# Blueprint Architectural CAD — Agent Design Skill

## 1. Design Philosophy
Blueprint Architectural CAD immerses interfaces in authentic cyanotype engineering drawings. Saturated Prussian blue (\`#0B3D91\`) crossed by fine white millimeter grid rules turns every dashboard, product spec, or developer landing page into a precision architectural schematic.

## 2. Color Palette & Surface Roles
- **Cyanotype Blue:** \`#0B3D91\` — Dominant engineering sheet canvas with 20px major / 5px minor white grids.
- **Deep Blueprint Wash:** \`#082E6F\` — Slightly recessed inset module containers.
- **Drafting Chalk White:** \`#F0F7FF\` — Primary schematics, borders, headlines, and inverted primary CTAs.
- **Dimension Sky:** \`#7DD3FC\` — Auxiliary callout measurements and active focus rings.

## 3. Typography Rules
- **Technical Lettering:** \`JetBrains Mono\` throughout with uppercase title blocks, tabular dimension callouts (\`420 MM\`, \`SCALE 1:50\`), and tight structural hierarchy.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Strictly \`0px\` everywhere—pure orthogonal engineering geometry.
- **Linework:** Crisp \`1px\` solid and dashed white borders (\`rgba(240, 247, 255, 0.45)\`) with zero drop shadows.

## 5. Component Recipes
- **Inverted Spec Button:** Solid \`#F0F7FF\` white fill with \`#0B3D91\` bold monospace label.
- **Title Block Panel:** Double-ruled border frame containing sheet number, revision date, and isometric wireframe icon.

## 6. Explicit "Never Do" Constraints
- **Never** round corners or apply soft elevation shadows.
- **Never** introduce clashing warm neon pinks or oranges—keep the schematic strictly within cyanotype blues and chalk white.
- **Never** make grid lines too bright; keep minor grid opacity under \`0.14\` so white typography stays effortless to read.`,
    agentsSnippet: `# AGENTS.md — Blueprint Architectural CAD

- Palette: Saturated cyanotype #0B3D91 canvas with fine white coordinate grid, #082E6F inset modules, #F0F7FF chalk-white linework & inverted primary buttons, #7DD3FC dimension callouts.
- Geometry & Type: Strictly 0px corners, zero shadows, 100% JetBrains Mono tabular engineering labels.
- Never Do: No rounded pills, no drop shadows, no clashing warm colors.`,
    cssVariables: `/* Blueprint Architectural CAD | Apache-2.0 */
:root {
  --cad-bg: #0B3D91;
  --cad-surface: #082E6F;
  --cad-line: rgba(240, 247, 255, 0.45);
  --cad-ink: #F0F7FF;
  --cad-accent: #7DD3FC;
  --cad-radius: 0px;
}`,
  },
  {
    id: 'skill-bioluminescent-abyss',
    slug: 'bioluminescent-deep-sea',
    name: 'Bioluminescent Deep Sea',
    tagline:
      'Mariana trench midnight canvas illuminated by organic aqua jellyfish membranes, fluid curves, and serene abyssal glow.',
    category: 'Experimental',
    tags: ['bioluminescent', 'deep-sea', 'organic', 'luminous', 'dark-mode'],
    license: 'MIT',
    palette: ['#030914', '#08182C', '#00F5D4', '#0EA5E9', '#E6FFFA'],
    tokens: {
      bg: '#030914',
      surface: 'rgba(8, 24, 44, 0.72)',
      text: '#E6FFFA',
      muted: '#7DD3CE',
      primary: '#00F5D4',
      primaryText: '#030914',
      border: 'rgba(0, 245, 212, 0.3)',
      radius: '24px',
      shadow:
        '0 14px 36px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(0, 245, 212, 0.25)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'bioluminescent-abyss',
    skillMarkdown: `---
name: Bioluminescent Deep Sea
slug: bioluminescent-deep-sea
category: Experimental
license: MIT
---

# Bioluminescent Deep Sea — Agent Design Skill

## 1. Design Philosophy
Bioluminescent Deep Sea pairs the calm darkness of deep ocean trenches (\`#030914\`) with organic, living turquoise-aqua light (\`#00F5D4\`). Instead of harsh cyberpunk grids, surfaces feel fluid, translucent, and botanical—ideal for biotech, audio synthesis, ocean research, and atmospheric creative apps.

## 2. Color Palette & Surface Roles
- **Mariana Trench Ink:** \`#030914\` — Ultra-deep oceanic canvas.
- **Abyssal Membrane:** \`#08182C\` (72% opacity) — Translucent fluid cards with soft cyan rim sheen.
- **Bioluminescent Aqua:** \`#00F5D4\` (ink \`#030914\`) — Luminous primary actions and living indicator accents.
- **Pelagic Cerulean:** \`#0EA5E9\` — Secondary ambient water caustics.
- **Seafoam Ink:** \`#E6FFFA\` — Soft, high-contrast primary text.

## 3. Typography Rules
- **Display:** \`Fraunces\` Regular/Medium serif giving organic elegance against the dark deep-sea canvas.
- **Body & Controls:** \`Plus Jakarta Sans\` with subtle \`+0.01em\` optical tracking for crisp legibility on dark surfaces.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Fluid \`24px–28px\` organic curves on containers; full-pill buttons.
- **Luminescence:** Soft inner rim highlight (\`inset 0 1px 0 rgba(0,245,212,0.28)\`) + diffused caustic radial backdrop glow.

## 5. Component Recipes
- **Luminous Capsule CTA:** Solid \`#00F5D4\` pill with deep \`#030914\` bold text and subtle \`0 6px 22px rgba(0,245,212,0.35)\` bloom.
- **Translucent Membrane Card:** \`rgba(8,24,44,0.72)\` with \`backdrop-filter: blur(14px)\` and \`1px solid rgba(0,245,212,0.28)\`.

## 6. Explicit "Never Do" Constraints
- **Never** use harsh boxy \`0px\` corners or aggressive red/magenta cyberpunk neon.
- **Never** use white text on \`#00F5D4\` aqua buttons—always use deep \`#030914\` ink.
- **Never** crowd cards tightly—leave generous oceanic negative space between luminous elements.`,
    agentsSnippet: `# AGENTS.md — Bioluminescent Deep Sea

- Aesthetic: Midnight ocean #030914 canvas, translucent #08182C fluid 24px membrane cards, bioluminescent aqua #00F5D4 pill CTAs (ink #030914), soft pelagic #0EA5E9 caustics.
- Typography: Fraunces organic display serif + Plus Jakarta Sans body (+0.01em tracking).
- Never Do: No boxy 0px corners, no cyberpunk purple/magenta neon, no white text on bright aqua.`,
    cssVariables: `/* Bioluminescent Deep Sea | MIT */
:root {
  --abyss-bg: #030914;
  --abyss-surface: rgba(8, 24, 44, 0.72);
  --abyss-aqua: #00F5D4;
  --abyss-blue: #0EA5E9;
  --abyss-ink: #E6FFFA;
  --abyss-radius: 24px;
}`,
  },
  {
    id: 'skill-paper-cutout-collage',
    slug: 'paper-cutout-collage',
    name: 'Paper Cutout Collage',
    tagline:
      'Handmade craft-board scrapbook aesthetic with masking-tape tabs, tilted cut-paper cards, and Matisse-inspired bold color blocks.',
    category: 'Experimental',
    tags: ['collage', 'cutout', 'tactile', 'scrapbook', 'art-school'],
    license: 'CC-BY-4.0',
    palette: ['#F4ECE0', '#FFFDF8', '#E63946', '#F4A261', '#1D3557'],
    tokens: {
      bg: '#F4ECE0',
      surface: '#FFFDF8',
      text: '#1D3557',
      muted: '#5C677D',
      primary: '#E63946',
      primaryText: '#FFFFFF',
      border: '#D5C7B2',
      radius: '3px',
      shadow: '3px 6px 0px rgba(29, 53, 87, 0.16)',
      fontDisplay: '"Fraunces", Georgia, serif',
      fontBody: '"Plus Jakarta Sans", sans-serif',
    },
    previewVariant: 'paper-cutout-collage',
    skillMarkdown: `---
name: Paper Cutout Collage
slug: paper-cutout-collage
category: Experimental
license: CC-BY-4.0
---

# Paper Cutout Collage — Agent Design Skill

## 1. Design Philosophy
Paper Cutout Collage brings studio craft-table warmth, Matisse gouache cut-outs, and tactile handmade zines onto the web. Warm kraft-cream board (\`#F4ECE0\`), translucent masking-tape strips, slightly angled paper cards, and bold vermilion/cobalt paper shapes make digital products feel joyfully human.

## 2. Color Palette & Surface Roles
- **Kraft Studio Board:** \`#F4ECE0\` — Warm textured paper mat background.
- **Cut-Out Cardstock:** \`#FFFDF8\` — Crisp bright paper slips pinned on top.
- **Gouache Vermilion:** \`#E63946\` (ink \`#FFFFFF\`) — Hand-cut primary action stickers.
- **Ochre Tape:** \`#F4A261\` — Decorative translucent masking tape and secondary cut shapes.
- **Prussian Ink:** \`#1D3557\` — Rich deep-navy typography and stamped index numbers.

## 3. Typography Rules
- **Display:** \`Fraunces\` Bold serif with expressive organic ink traps.
- **Notes & Labels:** \`Plus Jakarta Sans\` paired with handwritten-feel rotated stamp badges in \`JetBrains Mono\`.

## 4. Spacing & Elevation Specs
- **Corner Radius:** Subtle \`2px–4px\` scissor-cut paper edges.
- **Cutout Depth:** Crisp angled paper drop shadow (\`3px 6px 0 rgba(29, 53, 87, 0.16)\`) combined with gentle \`±1.5deg\` card tilt on decorative tiles.

## 5. Component Recipes
- **Taped Paper Slip:** \`#FFFDF8\` cardstock box topped with a semi-translucent \`rgba(244, 162, 97, 0.45)\` horizontal tape bar.
- **Gouache Cutout Button:** Bold \`#E63946\` rectangle with subtle \`-1deg\` micro-tilt that snaps flat on hover.

## 6. Explicit "Never Do" Constraints
- **Never** tilt long-form reading paragraphs or form inputs—keep interactive text horizontal for comfort.
- **Never** use sleek dark-mode neon or futuristic glassmorphism inside a craft-paper collage.
- **Never** make every card the exact same angle; vary subtle \`-1.5deg\`, \`0deg\`, and \`+1.5deg\` rhythm naturally.`,
    agentsSnippet: `# AGENTS.md — Paper Cutout Collage

- Aesthetic: Warm kraft board (#F4ECE0), crisp cut-out paper slips (#FFFDF8) with masking-tape strips (#F4A261), gouache vermilion CTAs (#E63946), deep Prussian ink (#1D3557).
- Depth & Rhythm: Crisp directional paper shadows + subtle ±1.5deg tilt on accent stamps/cards (keep body prose & inputs flat).
- Typography: Fraunces Bold display serif + Plus Jakarta Sans body.`,
    cssVariables: `/* Paper Cutout Collage | CC-BY-4.0 */
:root {
  --collage-bg: #F4ECE0;
  --collage-paper: #FFFDF8;
  --collage-red: #E63946;
  --collage-ochre: #F4A261;
  --collage-navy: #1D3557;
  --collage-radius: 3px;
}`,
  },
];

