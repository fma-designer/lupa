---
name: Lupa
description: A premium, bilingual job search that shows salary, source and date on every offer.
colors:
  primary: "#0b5a44"
  primary-dark: "#3fbf8f"
  primary-text: "#0b5a44"
  primary-text-dark: "#62d3a6"
  on-primary: "#ffffff"
  on-primary-dark: "#05140f"
  mint-tint: "#e5f1eb"
  mint-tint-dark: "#14261f"
  employer-green: "#08402f"
  employer-board: "#0c4a37"
  employer-ink: "#eaf4ef"
  employer-muted: "#b9d3c8"
  employer-check: "#7fe0b6"
  paper: "#ffffff"
  paper-dark: "#0d1110"
  warm-surface: "#f6f6f3"
  warm-surface-dark: "#151a18"
  warm-surface-2: "#eeeee9"
  warm-surface-2-dark: "#1c2220"
  ink: "#111418"
  ink-dark: "#eef1ef"
  ink-secondary: "#4a5250"
  ink-secondary-dark: "#a9b2ae"
  ink-tertiary: "#6b7370"
  ink-tertiary-dark: "#86908c"
  hairline: "#e4e4de"
  hairline-dark: "#262d2a"
  hairline-strong: "#d4d5ce"
  hairline-strong-dark: "#333b38"
  amber: "#8a5a00"
  amber-dark: "#e8b456"
  amber-tint: "#fbf1dc"
  amber-tint-dark: "#2a2114"
  error: "#b3261e"
  error-dark: "#ff8a80"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 68px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.4vw, 44px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  card: "16px"
  pill: "999px"
spacing:
  hairline-gap: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "28px"
  section: "clamp(56px, 7vw, 104px)"
  gutter: "max(5vw, 16px)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.warm-surface}"
  button-on-employer:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.employer-green}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-on-employer-hover:
    backgroundColor: "{colors.mint-tint}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 13px"
  chip-selected:
    backgroundColor: "{colors.mint-tint}"
    textColor: "{colors.primary-text}"
  tag:
    backgroundColor: "{colors.warm-surface-2}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  tag-verified:
    backgroundColor: "{colors.mint-tint}"
    textColor: "{colors.primary-text}"
  status-planned:
    backgroundColor: "{colors.amber-tint}"
    textColor: "{colors.amber}"
    rounded: "{rounded.xs}"
    padding: "3px 9px"
  search-bar:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "6px"
  results-panel:
    backgroundColor: "{colors.warm-surface}"
    rounded: "{rounded.card}"
  job-row-selected:
    backgroundColor: "{colors.mint-tint}"
    padding: "14px 16px"
  offer-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "24px"
  employer-band:
    backgroundColor: "{colors.employer-green}"
    textColor: "{colors.employer-ink}"
---

# Design System: Lupa

## Overview

**Creative North Star: "The Honest Listing"**

Lupa plays the job-board category straight and wins on craft. The page is a working instrument before it is a pitch: a real search bar, real-looking results, a selected offer whose facts are laid out the same way every time. The system is white ground, near-black ink, warm grey surfaces and one deep Lupa green that carries every action, every selection and one full-bleed employer band. Nothing is themed or costumed; the premium is in the tightness of the type, the restraint of the color and the consistency of the offer anatomy.

Density is medium: generous section rhythm (56 to 104px between bands) around compact, information-rich panels. Depth is quiet: hairlines first, a soft two-layer ambient shadow under the few objects that are meant to be picked up (search bar, results panel, offer card). Motion is functional and brief: hover tints, a 1px press, a 200ms crossfade when the selected offer changes.

Every surface works in pt-PT and English and in light and dark; tokens are defined as light/dark pairs and the interface must hold its layout under the longer of the two languages.

**Key Characteristics:**
- One brand hue (deep Lupa green) for actions, selection and the employer band; everything else is ink and warm neutrals.
- Hanken Grotesk throughout, 700 with tight negative tracking for headlines, 400 body at 1.55.
- Hairline borders and warm-grey surface steps carry structure; shadows are soft and rare.
- Drawn 1.6px line icons, always inline SVG.
- Every sample offer shows salary (or says it is not given), source and date in the same places.

## Colors

A restrained palette: white or near-black ground, warm neutral surfaces, and one saturated-but-deep green used sparingly enough that it always means "act here" or "this is selected".

### Primary
- **Lupa Green** (light #0b5a44 / dark #3fbf8f): primary buttons, focus ring, caret, the logo disc, the overlap bar in the timezone tool, the selected chip border. In dark mode it brightens to a clear jade and its on-color flips to near-black.
- **Lupa Green Text** (light #0b5a44 / dark #62d3a6): green used as text or icon color (verified tags, check marks, category icons, "show more" links), lifted further in dark mode for AA contrast on dark surfaces.
- **Mint Tint** (light #e5f1eb / dark #14261f): selected state fill for chips, job rows, verified tags, the numbered anatomy markers and text selection.
- **Employer Green** (#08402f, both modes): the single full-bleed dark band for the employer pitch. On it: Employer Board (#0c4a37) for the inset kanban board, Employer Ink (#eaf4ef) for body text, Employer Muted (#b9d3c8) for secondary text and captions, Employer Check (#7fe0b6) for list check icons, and a white primary button with Employer Green text.

### Secondary
- **Amber** (light #8a5a00 / dark #e8b456) on **Amber Tint** (light #fbf1dc / dark #2a2114): the "Previsto / Planned" status for things not yet live. It marks honesty about what does not exist yet; it is never decorative.

### Neutral
- **Paper** (light #ffffff / dark #0d1110): page ground, inputs, cards, the results list.
- **Warm Surface** (light #f6f6f3 / dark #151a18): alternating section bands, the results panel shell, hover fills, the focused search field.
- **Warm Surface 2** (light #eeeee9 / dark #1c2220): neutral tags, the selected language toggle, timezone bar tracks.
- **Ink** (light #111418 / dark #eef1ef): headings and primary text.
- **Ink Secondary** (light #4a5250 / dark #a9b2ae): ledes, descriptions, nav links, company lines.
- **Ink Tertiary** (light #6b7370 / dark #86908c): placeholders, timestamps, fact labels, "salary not given", legal footer.
- **Hairline** (light #e4e4de / dark #262d2a): dividers, list rules, card borders.
- **Hairline Strong** (light #d4d5ce / dark #333b38): interactive outlines (secondary buttons, chips, search bar, language toggle).
- **Error** (light #b3261e / dark #ff8a80): form validation text only.

### Named Rules
**The One Green Rule.** Green means action, selection, verification or the employer band. If an element is green and none of those, it is wrong.

**The Selection Is Mint Rule.** Every selected state (chip, job row, verified tag, toggle) uses Mint Tint fill with Lupa Green Text; never a solid green fill, which is reserved for primary buttons.

**The Light/Dark Pair Rule.** Every color is declared as a light/dark pair on `:root` (via `light-dark()`); the only fixed values are the employer band family, which reads as dark in both modes.

## Typography

**Display Font:** Hanken Grotesk (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Hanken Grotesk (same stack)

**Character:** One grotesk doing all the work: tight and assertive at 700 for headlines, neutral and readable at 400 for body, 600 for every label and button. Weights 400, 500, 600 and 700 are in use.

### Hierarchy
- **Display** (700, clamp(40px, 5.4vw, 68px), 1.02, -0.035em): the single hero headline per page.
- **Headline** (700, clamp(28px, 3.4vw, 44px), 1.08, -0.03em): section headings; balanced wrapping.
- **Title** (600, 18px, 1.3, -0.01em): card and list-item headings, anatomy points, source rows. Job titles in the results list use 600 at 15px.
- **Lede** (400, 17 to 18px, 1.55, Ink Secondary): one paragraph under a headline, capped at 42 to 52ch.
- **Body** (400, 16px, 1.55): default text and all inputs (16px to avoid mobile zoom).
- **Body Small** (400, 13 to 15px): list metadata, facts, footer links.
- **Label** (600, 12px): field labels, fact labels, status pills, language toggle. Sentence case, no extra tracking.

### Named Rules
**The Tabular Money Rule.** Salaries and times use `font-variant-numeric: tabular-nums` and never wrap (`white-space: nowrap`).

**The Sentence Case Rule.** Labels, buttons and section headings are sentence case at normal tracking; the system has no uppercase tracked labels.

## Layout

Content sits in a 1240px max-width column with a side gutter of max(5vw, 16px) plus safe-area insets. Sections are full-bleed bands with vertical padding clamp(56px, 7vw, 104px), alternating Paper and Warm Surface; the employer band is the one dark interruption.

Two-column splits use asymmetric fractions: 5fr/7fr for the hero (text left, larger live results panel right), the timezone tool and the employer band; 6fr/5fr for the offer anatomy; 1fr/1fr for the alert form. Column gaps are clamp(28px, 4 to 5vw, 56 to 72px). Section headers are a two-column grid with an optional right-aligned action.

Lists are ruled, not boxed: categories (4 columns) and sources (2 columns) sit between Hairline rules with 18 to 20px row padding.

Responsive: at 1080px nav links collapse into a menu button and every split stacks; at 720px the results panel becomes a single column with the selected offer's detail inline under its row, only the first four results show behind a "show more" button, the "Publicar oferta" nav button hides, and grids drop to 2 columns; at 440px categories and facts go to 1 column. All grids use `minmax(0, 1fr)` tracks so long pt-PT strings never force horizontal scroll.

## Elevation & Depth

Hybrid but flat-leaning. Structure comes from Hairline borders and the Paper/Warm Surface steps; one soft ambient shadow lifts only the objects a visitor is meant to use: the search bar, the results panel, the anatomy offer card, the timezone box and the alert form. The sticky nav uses a 92% Paper fill with a 10px backdrop blur and a bottom hairline.

### Shadow Vocabulary
- **Ambient** (`box-shadow: 0 1px 2px rgb(17 20 24/.05), 0 8px 24px -8px rgb(17 20 24/.12)`): the one shadow for interactive objects on light or warm ground.
- **Board Lift** (`box-shadow: 0 20px 50px -20px rgb(0 0 0/.5)`): only the kanban board on the employer band, where the ambient shadow would vanish.

### Named Rules
**The Hairline First Rule.** Reach for a 1px Hairline before a shadow. A shadow means "this is a working object", not "this is a card".

## Shapes

Softly rounded, never pill-shaped except chips. Radii step up with object size: 6px for tags and status pills, 8px for the language toggle and selects, 10px for buttons, fields and company monograms, 12px for fact grids, source notes and anatomy points, 14px for the search bar and alert form, 16px for panels and cards. Chips are full pills (999px); avatars and anatomy markers are circles. The facts grid is a 1px-gap grid over a Hairline background, giving shared internal rules without doubled borders.

## Components

### Buttons
Confident, compact and quiet in motion.
- **Shape:** gently rounded (10px), minimum height 44px (48px inside the search bar), 0 18px padding, 600 15px label, 8px icon gap.
- **Primary:** Lupa Green fill, white text (near-black in dark mode). Hover darkens to 88% green mixed with black.
- **Secondary:** Paper fill, Hairline Strong border, Ink text; hover strengthens the border to Ink Tertiary.
- **Quiet:** transparent, Ink text; hover fills Warm Surface. Used for "Entrar".
- **On employer band:** primary turns white with Employer Green text (hover Mint Tint); secondary turns transparent with a 30% white border (hover solid white border).
- **Press:** every button translates down 1px on `:active`; transitions are 150ms on background, border and transform.

### Chips
- **Style:** Paper fill, Hairline Strong border, 500 14px Ink text, 6px 13px padding, pill radius.
- **State:** hover strengthens the border; selected (`aria-pressed=true`) uses Mint Tint fill, Lupa Green border and Lupa Green Text. Used for quick filters and the timezone picker.

### Tags and Status
- **Tag:** 12px 500 text on Warm Surface 2 with Ink Secondary, 6px radius, optional 12px icon. The verified variant uses Mint Tint and Lupa Green Text. The "Exemplo / Sample" tag labels demonstration content.
- **Status:** 12px 600 on a 6px pill; "Base / Live" in mint, "Previsto / Planned" in amber.

### Cards / Containers
- **Corner Style:** 16px for panels and cards, 12px for inset notes.
- **Background:** Paper for cards and inset notes; Warm Surface for the results panel shell.
- **Shadow Strategy:** Ambient only (see Elevation).
- **Border:** 1px Hairline.
- **Internal Padding:** 22 to 24px for cards; 12 to 14px for inset source notes.

### Inputs / Fields
- **Search bar:** a 14px-radius Paper shell with a Hairline Strong border and Ambient shadow, holding stacked fields separated by an inset Hairline. Each field pairs an 18px line icon with a 12px 600 label above a borderless 16px input.
- **Focus:** the focused field fills Warm Surface; the global focus ring is a 2px Lupa Green outline offset 2px. The caret is Lupa Green.
- **Inline form (alert):** the same shell with input, select and button in one row, separated by vertical Hairlines; stacks below 720px.
- **Error:** Error text, 14px, below the form; success is Lupa Green Text with a check icon.

### Navigation
- **Style:** sticky, 64px tall, translucent Paper with backdrop blur and a bottom Hairline. Logo (green lens disc plus lowercase "lupa", 700 21px), links in 15px Ink Secondary (hover Ink), then a right cluster: PT/EN segmented toggle, quiet "Entrar", primary "Publicar oferta".
- **Language toggle:** 8px-radius Hairline Strong frame with 2px padding; the pressed language fills Warm Surface 2 with Ink text.
- **Mobile:** below 1080px links move into a disclosure menu of full-width ruled rows; the last row (the employer action) is Lupa Green Text.

### Job Row and Offer Detail (signature)
The results panel is the product's signature: a ruled list beside a detail pane.
- **Job row:** full-width button, 14px 16px padding, Hairline bottom rule. 600 15px title, 13px Ink Secondary company and place, a metadata row with tabular salary (or Ink Tertiary "Salário não indicado"), tags, and the age pinned top-right in 12px Ink Tertiary. Hover fills Warm Surface; selected fills Mint Tint.
- **Detail:** 22px padding; company monogram (44px, 10px radius), a 2-column facts grid, a source note with link icon naming where the offer came from, and actions with the primary button stretching. Changing selection crossfades opacity over 200ms with `cubic-bezier(.16, 1, .3, 1)`.
- **Offer anatomy:** the same offer facts presented as a single card with numbered points beside it; hovering or focusing a point draws a 2px dashed Lupa Green outline around the matching part of the card.

### Icons
Drawn line icons on a 24px grid, rendered at 18px with a 1.6px round-capped stroke in `currentColor`, inlined as SVG symbols. Check and category icons take Lupa Green Text.

## Do's and Don'ts

### Do:
- **Do** keep Lupa Green for actions, selection, verification and the employer band only (The One Green Rule).
- **Do** show salary, source and date on every offer in the same positions; when salary is missing say so in Ink Tertiary rather than hiding the row.
- **Do** label all demonstration content as sample ("Exemplo", "de exemplo") in Ink Tertiary or a neutral tag.
- **Do** use Mint Tint plus Lupa Green Text for every selected state.
- **Do** separate list items with 1px Hairlines and reserve the Ambient shadow for working objects.
- **Do** declare every new color as a light/dark pair and check AA contrast in both modes.
- **Do** keep targets at 44px minimum and inputs at 16px.
- **Do** use drawn 1.6px line icons as inline SVG.

### Don't:
- **Don't** add a second accent hue; amber is a status color, not decoration.
- **Don't** use solid green fills for selected chips or rows; solid green is a button.
- **Don't** place uppercase tracked labels above headings; headings stand on their own.
- **Don't** use hard offset or heavy drop shadows outside the employer board.
- **Don't** invent counts, customer logos, partner claims or press to fill space.
- **Don't** let any grid track fall back to `auto` sizing that lets long pt-PT text push the page wider than the viewport.
