---
name: LZC · VOL.14
description: Cobalt-and-paper studio drafting binder for lzc's 14th birthday, shifting from candlelight vigil to sunlit departure.
colors:
  drafting-cobalt: "#1545B8"
  binding-navy: "#0F338E"
  blueprint-wash: "#DCE7FF"
  drafting-rule: "rgba(21, 69, 184, 0.22)"
  graph-hairline: "rgba(21, 69, 184, 0.068)"
  candle-amber: "#F59E0B"
  amber-bright: "#FBBF24"
  wax-ochre: "#D97706"
  candle-cream: "#FEF3C7"
  sunlit-gold: "#FDE68A"
  daylight-lemon: "#FEF08A"
  flame-core: "#FFFBEB"
  flame-ember: "#EA580C"
  cotton-paper: "#F6F2E8"
  cotton-daylight: "#FAF8F2"
  paper-card: "#FBF9F4"
  paper-cream: "#EDE6D5"
  paper-daylight-tint: "#EFF4FF"
  pure-white: "#FFFFFF"
  charcoal-ink: "#141A29"
  slate-ink: "#344260"
  ridge-slate: "#B6C3D8"
  sky-muted: "#DBEAFE"
typography:
  specimen-numeral:
    fontFamily: "\"Archivo Black\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "clamp(9rem, 14.5vw, 13.2rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  display:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "clamp(2.85rem, 5.4vw, 5.15rem)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "clamp(1.9rem, 3vw, 2.7rem)"
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  brand-word:
    fontFamily: "\"Archivo Black\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  title:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "24px"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "0em"
  subtitle:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "18px"
    fontWeight: 900
    lineHeight: 1.35
    letterSpacing: "0em"
  lead:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "clamp(1rem, 1.35vw, 1.2rem)"
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: "0em"
  body:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.02em"
  mono-meta:
    fontFamily: "\"JetBrains Mono\", \"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: "tnum"
  edge-registration:
    fontFamily: "\"JetBrains Mono\", \"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.16em"
rounded:
  candle: "4px"
  tab: "7px"
  control: "8px"
  inset: "10px"
  card: "12px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  card-pad: "28px"
  grid-unit: "36px"
  sheet-x: "40px"
  section-y: "72px"
  spine-w: "78px"
components:
  button-primary:
    backgroundColor: "{colors.candle-amber}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.amber-bright}"
    textColor: "{colors.charcoal-ink}"
  button-secondary:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.drafting-cobalt}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.drafting-cobalt}"
    textColor: "{colors.cotton-paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
  button-ghost-active:
    backgroundColor: "{colors.drafting-cobalt}"
    textColor: "{colors.cotton-paper}"
  nav-tab:
    backgroundColor: "transparent"
    textColor: "{colors.cotton-paper}"
    rounded: "{rounded.tab}"
    padding: "6px 15px"
    height: "40px"
  nav-tab-active:
    backgroundColor: "{colors.candle-amber}"
    textColor: "{colors.charcoal-ink}"
  icon-pill:
    backgroundColor: "rgba(15, 51, 142, 0.55)"
    textColor: "{colors.cotton-paper}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
    height: "40px"
  icon-pill-hover:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.drafting-cobalt}"
  chip-filter:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "44px"
  chip-filter-active:
    backgroundColor: "{colors.drafting-cobalt}"
    textColor: "{colors.cotton-paper}"
  chip-mood:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  chip-mood-active:
    backgroundColor: "{colors.candle-amber}"
    textColor: "{colors.charcoal-ink}"
  field-input:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.control}"
    padding: "11px 14px"
  card-specimen:
    backgroundColor: "{colors.drafting-cobalt}"
    textColor: "{colors.cotton-paper}"
    rounded: "{rounded.card}"
    padding: "28px 32px"
  card-specimen-departed:
    backgroundColor: "{colors.binding-navy}"
    textColor: "{colors.daylight-lemon}"
  card-plate:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.card}"
    padding: "28px"
  candle-ridge:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.cotton-paper}"
    padding: "24px 40px 26px"
  candle-ridge-departed:
    backgroundColor: "{colors.drafting-cobalt}"
    textColor: "{colors.pure-white}"
  wax-seal-button:
    backgroundColor: "{colors.candle-amber}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  wax-seal-button-opened:
    backgroundColor: "{colors.cotton-paper}"
    textColor: "{colors.drafting-cobalt}"
---

# Design System: LZC · VOL.14

## Overview
**Creative North Star: "The Cobalt Studio Binder"**

LZC · VOL.14 treats a 14th-birthday personal website as a tactile, sunlit architectural stationery binder rather than a disposable greeting card. Every spread lives inside a full-bleed cobalt publication border (`#1545B8`) bound on the left by a deep-cobalt ring spine (`#0F338E`), holding uncoated cotton drafting paper (`#F6F2E8`) ruled in a subtle `36px` graph grid. With zero personal photographs, visual richness comes strictly from monumental issue typography, crisp `2px` ink seams, custom inline SVG emblems, and physical stationery metaphors—growth rulers, hobby specimen plates, and wax-sealed foldout envelopes.

The system operates across a single dramatic lighting transition tied directly to its opening ritual. On arrival (`html[data-daylight="vigil"]`), a charcoal-ink candle ridge (`#141A29`) anchors the bottom of the first viewport with 14 flickering amber candles. Extinguishing all 14 flames switches the document root to `html[data-daylight="departed"]`, brightening the cotton sheet (`#FAF8F2`), flipping the candle ridge to sunlit cobalt (`#1545B8`), deepening the monumental `14` badge to binding navy (`#0F338E`), and turning the spine rings amber (`#F59E0B`) over `760ms`. In the shipped build, the desktop binder spine (`78px`) and sticky masthead (`70px`) tightened slightly from initial draft proportions (`84px` and `74px`) so the asymmetric hero spread and 14-candle ridge lock cleanly inside one desktop fold.

This world explicitly refuses pastel balloon birthday templates, glossy party gradients, dark neon-purple tech themes, and blurred drop shadows. Every control, empty hobby slot, and extinguished flame keeps a clear architectural outline so the binder stays crisp and legible whether read online or opened offline from disk.

**Key Characteristics:**
- Full-bleed cobalt publication frame with monospace top/bottom edition registration lines and a sticky ring-bound spine
- Graph-ruled cotton drafting paper (`36px × 36px`) divided by flat `2px` charcoal-ink structural seams and zero drop shadows
- Two-act document atmosphere (`vigil` candlelight vs. `departed` sunlit cobalt) driven by extinguishing all 14 interactive candles
- Self-hosted Latin display/mono typography (`Archivo Black`, `JetBrains Mono`) paired with bold Simplified Chinese display and body typography (`Noto Sans SC`)
- Deliberate dashed and muted unlit contours for extinguished candles, muted toggles, and open hobby slots
- Photo-free craft built entirely from inline geometric SVGs, programmatic Canvas keepsakes, and Web Audio synthesis

## Colors
High-contrast architectural cobalt and warm cotton paper meet charcoal drafting ink, punctuated strictly by live candlelight amber for celebration, seals, and active state.

### Primary
- **Drafting Cobalt** (`#1545B8`, `--cobalt`): Outer publication frame, sticky masthead, section rule underlines, featured specimen headers, milestone readout box, commemorative pass card, colophon footer, hero display title, and the departed-state candle ridge.
- **Binding Navy** (`#0F338E`, `--cobalt-deep`): Ring-bound binder spine ground, mobile menu trigger, scrollbar track, active mood stamp ink, and the departed-state monumental `14` specimen card.
- **Blueprint Wash** (`#DCE7FF`, `--cobalt-soft`): Specimen SVG glyph container fill, active mood stamp pill fill, and mood chip hover fill.
- **Drafting Rule** (`rgba(21, 69, 184, 0.22)`, `--rule`): Fine `1.5px` horizontal ledger dividers, emblem header separator, specimen list row rules, saved wish borders, and dashed letter signature divider.
- **Graph Hairline** (`rgba(21, 69, 184, 0.068)`, `--grid-line`): Background `36px × 36px` graph-paper ruling across `.drafting-sheet` (softens to `rgba(21, 69, 184, 0.055)` in `departed` daylight).

### Secondary
- **Candle Amber** (`#F59E0B`, `--amber`): Primary pill CTA fill, active masthead nav tab, active mood stamp chip, wax seal buttons, energy meter fill, spine `LZC · VOL.14` mark and active section dot, departed spine ring strokes, focus-visible rings, and text selection highlight.
- **Amber Bright** (`#FBBF24`): Hover fill state on primary pill buttons and wax seal buttons (reused directly in hover rules alongside `--amber`).
- **Wax Ochre** (`#D97706`, `--amber-deep`): Structural accent border for the Year 14 milestone ruler tick before selection.
- **Candle Cream** (`#FEF3C7`, `--amber-pale`): Lit wax candle stick fill, active specimen index row highlight, and default Year 14 milestone tick background.
- **Sunlit Gold** (`#FDE68A`, `--ridge-accent` vigil): Vigil candle ridge prompt heading, lit candle numerals, and masthead Chinese subtitle (`十四岁手账蓝本`).
- **Daylight Lemon** (`#FEF08A`, `--ridge-accent` departed): Departed candle ridge heading, departed monumental `14` numeral, milestone readout title, featured specimen code, and commemorative pass header metadata.
- **Flame Core** (`#FFFBEB`, `--flame-core`): Innermost incandescent layer of each lit candle SVG flame.
- **Flame Ember** (`#EA580C`, `--flame-edge`): Outer silhouette of each lit candle SVG flame and celebratory paper-punch confetti accent.

### Neutral
- **Cotton Paper** (`#F6F2E8`, `--paper` vigil): Primary drafting sheet ground, inverted headline/nav ink on cobalt and charcoal surfaces, secondary button ground, and sealed envelope inner ticket fill.
- **Cotton Daylight** (`#FAF8F2`, `--paper` departed): Brightened cotton sheet ground activated after all 14 candles are blown out.
- **Paper Card** (`#FBF9F4`, `--paper-elevated` vigil): Elevated drafting plates (`.emblem-plate`, `.featured-specimen`, `.envelope-card`), inline customizer drawer, and inactive filter/mood chips (shifts to `#FFFFFF` in `departed` daylight).
- **Paper Cream** (`#EDE6D5`, `--paper-tint` vigil): Sealed envelope flaps and energy meter track background.
- **Paper Daylight Tint** (`#EFF4FF`, `--paper-tint` departed): Cool sunlit tint replacing Paper Cream on sealed envelope flaps and energy meter tracks after departure.
- **Pure White** (`#FFFFFF`): Form text inputs and textareas, plus `departed`-state `--paper-elevated` and `--ridge-text`.
- **Charcoal Ink** (`#141A29`, `--ink` / `--rule-strong`): Primary `2px` architectural borders, vigil candle ridge ground (`--ridge-bg`), primary headings and ledger values, locked secret envelope flap, and text on amber surfaces.
- **Slate Ink** (`#344260`, `--ink-secondary`): Hero lead copy, plate descriptions, secondary hints, inactive filter tabs, ghost buttons, and inactive year ticks.
- **Ridge Slate** (`#B6C3D8`, `--ridge-muted` vigil): Counter readouts and unlit candle numerals on the dark charcoal candle ridge.
- **Sky Muted** (`#DBEAFE`, `--ridge-muted` departed): Departed candle ridge metadata and colophon footer description copy on cobalt.

### Named Rules
**The Two-Act Daylight Rule.** Document lighting is strictly binary: `html[data-daylight="vigil"]` holds warm cotton (`#F6F2E8`) and a charcoal candle ridge (`#141A29`), while blowing out the 14th candle flips `html[data-daylight="departed"]` to sunlit cotton (`#FAF8F2`), a cobalt ridge (`#1545B8`), a binding-navy specimen badge (`#0F338E`), and amber spine rings (`#F59E0B`) over `760ms`. Audit test: toggling `data-daylight` must shift the sheet, ridge, specimen card, and spine rings cohesively without breaking WCAG AA contrast on any label.

**The Cobalt Frame, Ink Seam Rule.** Drafting Cobalt (`#1545B8`) and Binding Navy (`#0F338E`) own structural publication edges, masthead chrome, and featured headers; Charcoal Ink (`#141A29`) owns every `2px` cut and border; Candle Amber (`#F59E0B`) is strictly rationed to fire, primary actions, active states, wax seals, and focus rings—never full-section background fills.

## Typography
**Display / Body / Label-Mono Fonts:** Self-hosted `Archivo Black` (400, Latin/numerals) paired with `Noto Sans SC` (500, 700, 900 via progressive stylesheet + local CJK fallbacks `PingFang SC`, `Hiragino Sans GB`, `Microsoft YaHei UI`) for Chinese display and reading, plus self-hosted variable `JetBrains Mono` (400–700) for catalog registration, counters, and codes. Together they balance heavy editorial poster impact with crisp drafting-table precision.

### Hierarchy
- **Specimen Numeral** (`400`, `clamp(9rem, 14.5vw, 13.2rem)`, `0.84` line-height, `-0.035em` tracking, tabular): Monumental `14` centerpiece inside the hero Issue badge (`6.5rem` below `960px`, `4.8rem` below `720px`).
- **Display** (`900`, `clamp(2.85rem, 5.4vw, 5.15rem)`, `1.04` line-height, `-0.025em` tracking, balanced wrap): Opening hero title (`LZC 十四岁快乐`), combining `Archivo Black` on the Latin `.hero-name` (`-0.01em`) with ultra-heavy `Noto Sans SC` Chinese copy (`2.55rem` below `720px`).
- **Headline** (`900`, `clamp(1.9rem, 3vw, 2.7rem)`, `1.12` line-height, `-0.02em` tracking): Major binder spread headings (`个人档案`, `热爱清单`, `拆祝福彩蛋`).
- **Brand Word** (`400`, `24px`, `1` line-height, `0.04em` tracking): Masthead brand mark (`LZC · 14`) and colophon wordmark (`22px` in footer) set in `Archivo Black`.
- **Title** (`900`, `24px`, `1.2` line-height; spans `20px`–`26px` across card tiers): Plate titles (`.specimen-plate-body h3` at `26px`, `.emblem-caption h3` and `.ledger-val--large` at `24px`, `.customizer-head h2` and `.pass-preview-main` at `22px`, `.envelope-title-wrap h3` at `20px`).
- **Subtitle** (`900`, `18px`, `1.35` line-height): Candle ridge prompt line (`.ridge-title`, `15px` on mobile) and fortune ticket headline (`.fortune-text` at `17px`).
- **Lead** (`500`, `clamp(1rem, 1.35vw, 1.2rem)`, `1.65` line-height, `56ch` max measure): Hero introductory statement (`0.94rem` below `720px`).
- **Body** (`500`, `15px`, `1.65` line-height, `52ch`–`64ch` max measure): Envelope previews, birthday letter paragraphs (`1.75` line-height), specimen summaries (`16px` / `1.7`), and card descriptions (`14px`).
- **Label** (`700`, `14px`, `1.4` line-height, `0.02em` tracking): Navigation tabs, filter tabs, mood chips, wax seal buttons, ledger keys, and form labels (primary pill CTAs step up to `16px` / `900`).
- **Mono Meta** (`700`, `13px`, `1.4` line-height, `0.08em` tracking, tabular): `JetBrains Mono` issue headers (`ISSUE / AGE`, `NO. 014`), candle counters, candle numbers (`12px`), specimen codes (`12px`–`13px`), year ticks (`14px`), and fortune serials (`12px`).
- **Edge Registration** (`700`, `11px`, `1.3` line-height, `0.16em` tracking, uppercase): Outer publication frame running headers/footers and vertical binder spine mark (`12px`, `0.24em` tracking, `writing-mode: vertical-rl`).

### Named Rules
**The Tabular Registration Rule.** Every catalog code, candle index (`01`–`14`), growth-ruler year (`1`–`14`), counter readout, energy percentage, and wish date stamp must use `JetBrains Mono` with `font-variant-numeric: tabular-nums` (`.tabular`) so live interactive updates never cause horizontal layout jitter.

## Layout
The page is organized as a single continuous physical publication inside `.publication-frame` (`max-width: 1480px`, centered, `padding: 28px 24px 32px` on desktop) framed top and bottom by uppercase monospace `.edge-line` registration bars.

Inside the frame, `.binder-shell` forms a two-column structural grid (`78px minmax(0, 1fr)` on desktop): a sticky deep-cobalt ring-bound `.binder-spine` on the left (carrying three circular rings, vertical `LZC · VOL.14` mark, and four section-spy jump dots) seamlessly joined to `.drafting-sheet` on the right, whose background carries a `36px × 36px` graph ruling (`linear-gradient` grid lines).

- **Opening Fold (`.hero-spread`):** Flex column constrained to `min-height: clamp(620px, calc(100vh - 126px), 780px)` so both the asymmetric `1.15fr : 0.85fr` hero spread (`.hero-main`, `padding: 36px 40px 28px`, `gap: 36px`) and the bottom-anchored `.candle-ridge` (`14` equal columns, `gap: 10px`) fit cleanly within one desktop viewport.
- **Below-the-Fold Spread Cadence (`.binder-section`):** Separated by continuous `2px solid #141A29` horizontal cuts with `padding: 72px 40px 64px` and `scroll-margin-top: 72px`. Each section opens with a cobalt-underlined `.section-header` (`border-bottom: 2px solid #1545B8`, `margin-bottom: 36px`) pairing a bold Chinese `h2` on the left with inline registration metadata on the right.
- **Editorial Spread Proportions:** Personal dossier uses a `0.92fr : 1.08fr` grid (`.dossier-grid`, `gap: 36px`) pairing the emblem/14-year ruler plate with a `144px : 1fr` ruled ledger; the hobby archive uses `1.05fr : 0.95fr` (`.interests-spread`, `gap: 32px`) pairing the featured specimen plate with the ruled index and open slot; birthday wishes arrange 4 interactive wax-sealed envelopes in a balanced `2 × 1fr` grid (`.envelopes-grid`, `gap: 28px`).
- **Responsive Breakpoints:**
  - `<= 1120px` (Compact Desktop): Hero right specimen column locks to `310px`; sheet horizontal padding tightens from `40px` to `28px` (`24px` on `.masthead`).
  - `<= 960px` (Tablet): `.binder-shell` collapses to a single column and `.binder-spine` rotates horizontally into a top binding bar (`border-radius: 12px 12px 0 0`, horizontal rings and `LZC · VOL.14`); masthead collapses into a `44px × 44px` menu toggle drawer; `.candle-rack` reflows into two rows of `7` (`repeat(7, minmax(0, 1fr))`); all two-column spreads stack to `1fr`.
  - `<= 720px` (Mobile): Frame padding compacts to `8px 8px 14px`; secondary right-hand edge-line text hides; hero CTA row becomes a 2-column grid with the primary amber pill spanning `1 / -1`; section padding tightens to `48px 18px 44px`; ledger rows and forms collapse to single columns.

## Elevation & Depth
LZC · VOL.14 is strictly flat—zero drop shadows, zero blur filters, and zero ambient glows appear anywhere in the stylesheet. Spatial hierarchy is communicated exclusively through tonal paper stepping, nested color fields, and crisp ink cuts:
1. **Level 0 — Publication Outer Frame:** Drafting Cobalt (`#1545B8`) full-bleed surround.
2. **Level 1 — Ring Spine & Graph Sheet:** Deep Binding Navy (`#0F338E`, `2px solid #F6F2E8` border) joined to Cotton Paper (`#F6F2E8` / `#FAF8F2`, `2px solid #141A29` border) ruled at `36px`.
3. **Level 2 — Structural Plates & Envelopes:** Paper Card (`#FBF9F4` / `#FFFFFF`) or Drafting Cobalt (`#1545B8`) enclosed in `2px solid #141A29` seams.
4. **Level 3 — Inset Tracks, Flaps & Readouts:** Paper Cream (`#EDE6D5` / `#EFF4FF`) flaps, Blueprint Wash (`#DCE7FF`) glyph frames, and Cobalt/Amber callout pills inside plates.

**Shadow Vocabulary:**
- `none`: No `box-shadow` values are rendered on any surface, card, button, or overlay. Tactile lift on hover uses subtle vertical translation (`translateY(-1px)` to `translateY(-2px)`) and instant fill inversion rather than shadow expansion.

### Named Rules
**The Ink-Seam Elevation Rule.** Never separate surfaces with blurred drop shadows or offset brutalist shadows; declare depth strictly through `2px solid #141A29` structural seams, `1.5px` cobalt drafting rules (`rgba(21, 69, 184, 0.22)`), and one-step tonal shifts between `--paper`, `--paper-elevated`, and `--paper-tint`.

## Shapes
Forms follow studio stationery hardware: generous rounded-corner drafting sheets paired with pill-shaped physical seals and crisp circular binder perforations.

- **Corner Radius Hierarchy:** `12px` (`--radius-sheet`, `--radius-card`) on the binder spine, drafting sheet, specimen cards, emblem plates, envelopes, open hobby slot, and `84px` SVG glyph boxes; `10px` on nested inset modules (celebration banner, milestone readout, fortune ticket, commemorative pass); `8px` on inputs, mobile menu button, year ticks, candle hit areas, and saved wish items; `7px` on masthead navigation tabs; `4px 4px 2px 2px` on candle wax bodies; `999px` (`--radius-pill`) on all pill CTAs, chips, wax seals, utility toggles, and meter tracks; `50%` on binder rings (`22px` desktop / `16px` tablet / `13px` mobile) and spine dots.
- **Border Grammar:** Solid `2px solid #141A29` frames structural cards, primary CTAs, wax seals, masthead bottom, section tops, and candle ridge seams. Solid `1.5px` cobalt-tinted rules (`rgba(21, 69, 184, 0.22)` to `0.45`) define ledger rows, fields, filter chips, and year ticks. Dashed `1.5px`–`2px` outlines signal optional, unlit, or user-editable slots (`.btn--ghost`, `.icon-pill[aria-pressed="false"]`, `.empty-slot-box`, `.fortune-ticket`, `.letter-signature`, and `.flame-ghost`).

### Named Rules
**The Deliberate Unlit Contour Rule.** Extinguishing a candle, muting audio, or leaving an open hobby slot never collapses the element into invisible whitespace; unlit states persist as crisp dashed outlines (`flame-ghost`, `empty-slot-box`, `btn--ghost`) or low-contrast wax silhouettes (`rgba(246, 242, 232, 0.14)` fill with `0.36` border) that visibly invite re-interaction.

## Components
All interactive controls share a `3px solid #F59E0B` focus-visible ring with `3px` offset (`:focus-visible`) and `180ms cubic-bezier(0.16, 1, 0.3, 1)` transitions.

### Buttons
Tactile pill-shaped actions anchored by ink outlines and crisp color inversion.
- **Primary Pill (`.btn--primary`):** `999px` pill, `min-height: 48px` (`46px` on mobile), `padding: 12px 26px`, `16px / 900`, Candle Amber (`#F59E0B`) fill, Charcoal Ink (`#141A29`) text and `2px` border. Hover shifts to Amber Bright (`#FBBF24`) with `translateY(-2px)`; active presses `translateY(1px) scale(0.99)`.
- **Secondary Outlined Pill (`.btn--secondary`):** `999px` pill, `min-height: 48px`, `padding: 12px 26px`, `16px / 700`, Cotton Paper (`#F6F2E8`) fill, Drafting Cobalt (`#1545B8`) text and `2px` border. Hover inverts to Cobalt fill with Cotton Paper text and `translateY(-2px)`.
- **Ghost Dashed Pill (`.btn--ghost`):** `999px` pill, `min-height: 44px`, `padding: 10px 18px`, `14px / 700`, transparent ground, Slate Ink (`#344260`) text, `1.5px dashed rgba(21, 69, 184, 0.45)` border. Hover solidifies border to Cobalt with `rgba(21, 69, 184, 0.06)` tint; pressed (`aria-pressed="true"`, e.g. active microphone) fills solid Cobalt with Cotton Paper text and Charcoal Ink border.

### Navigation
Dual-axis binder navigation pairing a sticky cobalt top masthead with a persistent ring-bound spine.
- **Sticky Masthead (`.masthead`):** `min-height: 70px` (`58px` on mobile), `padding: 10px 36px`, Drafting Cobalt (`#1545B8`) ground, `2px solid #141A29` bottom seam. Houses `LZC · 14` wordmark, four `.nav-tab` items (`7px` radius, `min-height: 40px`, `padding: 6px 15px`, `1.5px solid rgba(246, 242, 232, 0.36)`; active `.is-active` fills Candle Amber `#F59E0B` with Ink text and border), and a vertical rule separating `.utility-actions`.
- **Utility Icon Pills (`.icon-pill`):** `999px` pill, `min-height: 40px`, `padding: 6px 12px`, `13px / 700`, translucent Binding Navy (`rgba(15, 51, 142, 0.55)`), Cotton Paper text, `1.5px solid rgba(246, 242, 232, 0.45)`. Hover/expanded inverts to Cotton Paper fill and Cobalt text; muted (`aria-pressed="false"`) drops to `0.72` opacity with a dashed border.
- **Binder Spine (`.binder-spine`):** `78px` sticky deep-cobalt (`#0F338E`) rail bordered `2px solid #F6F2E8` on three sides. Holds 3 circular `22px` rings (`border: 3px solid #F6F2E8`, shifting to `#F59E0B` when departed), vertical monospace `LZC · VOL.14`, and 4 section-spy `.spine-dot` controls (`10px` inner circles scaling `1.28×` in amber on `aria-current="true"`).

### Chips & Interactive Ticks
Rounded tactile selectors for category filtering, daily mood stamping, and the 14-year growth ruler.
- **Filter Tabs (`.filter-tab`):** `999px` pill, `min-height: 44px`, `padding: 8px 18px`, `14px / 700`, Paper Card (`#FBF9F4`) fill, Slate Ink text, `1.5px solid rgba(21, 69, 184, 0.4)`. Hover shifts border and text to Cobalt; selected (`aria-pressed="true"`) fills Cobalt with Cotton Paper text and Ink border.
- **Mood Stamp Chips (`.mood-chip`):** `999px` pill, `min-height: 44px`, `padding: 8px 16px`, `14px / 700`, Paper Card fill, Ink text, `1.5px solid rgba(21, 69, 184, 0.45)`. Hover washes to Blueprint Wash (`#DCE7FF`); selected (`aria-pressed="true"`) stamps solid Candle Amber (`#F59E0B`) with Ink border and syncs to `.active-mood-stamp` (`#DCE7FF` fill, `#1545B8` border, `#0F338E` text).
- **14-Year Milestone Ruler (`.year-tick`):** 7-column grid of `min-height: 44px`, `8px` radius monospace buttons (`14px / 700`) on Cotton Paper with cobalt-tinted border. Selected tick fills Cobalt with Cotton Paper text; Year 14 (`.year-tick--14`) stands out with Candle Cream (`#FEF3C7`) fill and Wax Ochre (`#D97706`) border, turning solid Candle Amber (`#F59E0B`) when active.

### Inputs & Forms
Clean drafting-sheet fields designed for frictionless personalization and wish saving.
- **Drafting Fields (`.field-input`, `.field-textarea`):** Full width, `padding: 11px 14px`, `8px` radius, Pure White (`#FFFFFF`) ground, Charcoal Ink text, `1.5px solid rgba(21, 69, 184, 0.4)` border that sharpens to `#1545B8` on `:focus` alongside the global amber `:focus-visible` ring. Textareas start at `min-height: 96px` with vertical resize.
- **Inline Gift-Giver Customizer (`.customizer-drawer`):** Full-width collapsible band directly beneath `.masthead` on Paper Card (`#FBF9F4`) with `2px solid #141A29` bottom seam and `padding: 28px 40px`, holding a 2-column form (`1fr` below `720px`) plus live save, `lzc-config.js` copy, and reset actions.
- **Open Hobby Slot (`.empty-slot-box`):** `12px` radius container with `2px dashed rgba(21, 69, 184, 0.5)` border and `rgba(255, 255, 255, 0.45)` wash (`padding: 18px 20px`), expanding inline into a 2-column form to append custom hobbies into `localStorage`.

### Cards & Plates
Ink-bordered architectural containers that swap roles across hero identity, dossier records, hobby specimens, and interactive envelopes.
- **Monumental Issue Specimen Card (`.specimen-card`):** `12px` radius, `2px solid #141A29` border, `padding: 28px 32px`, `min-height: 368px` (`176px` tablet, `124px` mobile). Fills Drafting Cobalt (`#1545B8`) in vigil state with Cotton Paper `14` and an amber `.specimen-seal` pill; shifts to Binding Navy (`#0F338E`) with Daylight Lemon (`#FEF08A`) `14` (`scale(1.03)`) and an inverted Cotton Paper seal on departure.
- **Featured Specimen Plate (`.featured-specimen`) & Index List (`.specimen-row`):** `12px` ink-bordered Paper Card topped by a full-bleed Cobalt header (`padding: 20px 26px`) with Daylight Lemon code and translucent pill category; body (`padding: 28px 26px 26px`) displays an `84px` Blueprint Wash SVG glyph box, summary, `12px`-tall amber energy bar, and同频 boost button. Paired with a top-ink-bordered list of `min-height: 64px` rows (`76px 1fr auto`) that highlight in Candle Cream (`#FEF3C7`) with a solid Cobalt category tag on `aria-current="true"`.
- **Wax-Sealed Wish Envelopes (`.envelope-card`):** `12px` radius, `2px solid #141A29`, Paper Card body (`#EEF3FF` tint on the special 4th envelope). Top `.envelope-flap` (`padding: 22px 26px 20px`, `border-bottom: 2px solid #141A29`) starts in Paper Cream (`#EDE6D5`), turns Charcoal Ink (`#141A29`) while the 4th secret envelope is locked (`data-locked="true"`), and flips to Drafting Cobalt (`#1545B8`) with Cotton Paper text once opened (`data-opened="true"`). Triggered by `.wax-seal-btn` (`999px` pill, `min-width: 96px`, `min-height: 44px`, Candle Amber fill -> Cotton Paper fill with Cobalt text when opened), unfolding content with a `340ms` vertical ease-out reveal.

### Signature Component: 14-Candle Celebration Ridge
Full-width tactile birthday console anchoring the opening fold (`padding: 24px 40px 26px`, `border-top: 2px solid #141A29`), transitioning over `760ms` from Charcoal Ink (`#141A29`) in vigil state to Drafting Cobalt (`#1545B8`) once all 14 flames go out.
- **Candle Rack (`.candle-rack`):** `14`-column grid on desktop (`7 × 2` below `960px`), supporting single click, horizontal pointer/touch swipe across candles, staggered one-click blow-out (`48ms` cadence), and optional Web Audio microphone breath detection (`.mic-meter`).
- **Individual Candle (`.candle-btn`):** `min-height: 128px` (`88px` mobile), `8px` hover wash (`rgba(246, 242, 232, 0.08)`). Stacks a `28px × 36px` flame slot (3-layer inline SVG flame in `#EA580C`, `#F59E0B`, `#FFFBEB` flickering at `2.2s` staggered by `--i`, paired with a dashed `.flame-ghost` SVG contour and rising `.smoke-wisp` SVG triggered for `900ms` on extinguish), a `2px × 6px` wick, a `24px × 64px` wax stick (`#FEF3C7` with `2px solid #F59E0B` when lit; translucent `rgba(246, 242, 232, 0.14)` with `0.36` border when out), and a `12px` tabular monospace index (`01`–`14`).
- **Celebration Banner (`.celebration-banner`):** Reveals beneath the rack upon 14/14 extinguish as an ink-bordered Cotton Paper callout (`10px` radius, `padding: 16px 22px`) linking directly to the newly unlocked 4th commemorative pass envelope.

## Do's and Don'ts

### Do:
- **Do** frame every surface inside the Drafting Cobalt (`#1545B8`) publication border, Binding Navy (`#0F338E`) ring spine, and `36px × 36px` graph-ruled cotton drafting paper (`#F6F2E8` vigil / `#FAF8F2` departed).
- **Do** separate surfaces with crisp `2px solid #141A29` structural seams and `1.5px` cobalt drafting rules (`rgba(21, 69, 184, 0.22)`) rather than drop shadows.
- **Do** preserve deliberate dashed or low-contrast unlit contours (`.flame-ghost`, `.empty-slot-box`, `.btn--ghost`, muted `.icon-pill`) whenever an interactive slot is extinguished, muted, or open for user entry.
- **Do** apply `font-variant-numeric: tabular-nums` (`.tabular`) in `JetBrains Mono` to all dynamic numerals, catalog codes, candle counters, and milestone ticks.
- **Do** honor `prefers-reduced-motion: reduce` by collapsing animations and transitions to `0.01ms` and bypassing staggered candle timers and canvas confetti bursts.
- **Do** build illustrations, emblems, and icons as clean inline SVGs or programmatic Canvas exports using the cobalt, cotton paper, amber, and charcoal-ink palette so the site remains photo-free and offline-ready.

### Don't:
- **Don't** add blurred drop shadows, ambient glows, glassmorphic backdrop blurs, or hard offset shadows to plates, cards, buttons, or envelopes.
- **Don't** replace the Cobalt-and-Paper stationery palette with pastel balloon gradients, dark neon-purple tech templates, or unrelated accent hues.
- **Don't** rely on real photographs or external runtime dependencies for structural graphics, display numerals (`Archivo Black`), or monospace registration (`JetBrains Mono`).
- **Don't** use Candle Amber (`#F59E0B`) as a full-section background wash; reserve it for live fire, primary pill CTAs, active tabs/stamps, wax seals, focus rings (`3px solid #F59E0B`), and text selection.
- **Don't** stack decorative kickers or eyebrows above hero or section headings; keep edition registration in the outer `.edge-line` frame and section stamps inline on the right edge of `.section-header`.
