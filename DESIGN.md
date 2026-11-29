---
name: Italo Butinholi Mendes, portfolio
description: Single-page portfolio of an IT support technician, built to be read by a recruiter in 30 seconds.
colors:
  ink-950: "#0a111f"
  ink-900: "#0f1829"
  ink-850: "#131e33"
  ink-800: "#18253d"
  line: "#233250"
  line-strong: "#2f4166"
  fg: "#e8edf5"
  muted: "#a3b0c4"
  subtle: "#8191ab"
  accent: "#3ddc97"
  accent-strong: "#6be8b2"
  accent-ink: "#052016"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Hanken Grotesk Variable, sans-serif"
    fontSize: "clamp(2.75rem, 9.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Hanken Grotesk Variable, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Hanken Grotesk Variable, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  role-line:
    fontFamily: "Bricolage Grotesque Variable, Hanken Grotesk Variable, sans-serif"
    fontSize: "clamp(1.375rem, 3.4vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  data:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\""
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-wide: "32px"
  section: "80px"
  section-wide: "112px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink-850}"
  input:
    backgroundColor: "{colors.ink-950}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  status-pill:
    backgroundColor: "{colors.ink-900}"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    padding: "6px 16px 6px 12px"
  spec-sheet:
    backgroundColor: "{colors.ink-900}"
    textColor: "{colors.fg}"
    rounded: "{rounded.lg}"
    padding: "20px"
  skill-chip:
    backgroundColor: "{colors.ink-900}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  nav-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-link-active:
    textColor: "{colors.accent}"
---

# Design System: Italo Butinholi Mendes, portfolio

## Overview

**Creative North Star: "The Service Record"**

The site reads like a well-kept technician's record: an ink-navy ground, slate panels ruled by hairlines, and facts set as data. It is the dark developer-portfolio format recruiters already know, held to a high craft bar and fused with two devices of its own, a spec sheet (label and value rows) and a career timeline whose line fills with green as it is read. Density is calm: one wide 72rem column, generous section spacing, and lists divided by rules rather than boxed into cards.

The palette is cold and quiet so that a single green can carry meaning. That green is the "disponível" status color; everywhere it appears it means "available, done, or go": the live status dot, the primary action, links, the active nav item, check marks on completed tasks, and the reached points of the timeline. Type does the hierarchy work. Bricolage Grotesque is heavy and tightly tracked for names and headings, Hanken Grotesk carries everything readable, and JetBrains Mono is kept for dates.

Motion is one orchestrated hero entrance, then each block settles a few pixels into place once as it scrolls in. Content never starts invisible below the hero, and `MotionConfig reducedMotion="user"` plus `motion-reduce` variants turn movement off for anyone who asks.

**Key Characteristics:**
- Ink-navy ground (never pure black), slate surfaces, hairline borders.
- One living color, the status green, with a fixed meaning.
- Heavy, tight grotesque display over a readable grotesque body; mono only for dates.
- Rows and rules (definition lists, divided lists) instead of card grids.
- Settle-once motion; fully disabled under reduced motion.

## Colors

A cold ink-and-slate night with one signal green.

### Primary
- **Status Green** (`accent`): the "disponível" color. Used for the primary action, links, the active nav item, the availability dot, the role line under each name, check marks on tasks, the filled timeline, focus outlines, text selection and caret. Never used as a large fill except the primary button and a 7% tint behind the highlight callout.
- **Bright Status Green** (`accent-strong`): hover state of the primary button and of accent links.
- **Deep Forest Ink** (`accent-ink`): text on green (primary button label, selection, skip link).

### Neutral
- **Night Ink** (`ink-950`): page ground, header once scrolled, input fields, the unreached timeline dot.
- **Slate Panel** (`ink-900`): raised surfaces: photo frame, spec sheet, status pill, chips, step boxes, the contact form, icon tiles.
- **Slate Hover** (`ink-850`): hover fill of the secondary button.
- **Slate Note** (`ink-800`): the filled "note" tag beside project tags.
- **Hairline** (`line`): default border, section dividers, list rules, the unfilled timeline track.
- **Strong Hairline** (`line-strong`): borders that must hold against a raised surface (secondary button, inputs, spec sheet), the unreached timeline dot outline, scrollbar thumb.
- **Cool Paper** (`fg`): headings and primary text.
- **Slate Text** (`muted`): body paragraphs, task lists, descriptions, nav at rest.
- **Dim Slate** (`subtle`): labels in the spec sheet, dates, placeholders, footer text, trailing arrows.

### Named Rules
**The One Signal Rule.** Status Green is the only saturated color, and it always means available, done, or act. A new accent hue needs a system change, not a component decision.

**The No Pure Black Rule.** The darkest value is Night Ink. Shadows and grounds never go to `#000` as a surface color.

## Typography

**Display Font:** Bricolage Grotesque Variable (with Hanken Grotesk Variable, sans-serif)
**Body Font:** Hanken Grotesk Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace)

**Character:** A chunky, slightly quirky grotesque at extra-bold weights with negative tracking, set over a neutral, highly legible grotesque. The display face is self-hosted through Fontsource; all `h1`–`h3` get it automatically, with `text-wrap: balance` and optical sizing.

### Hierarchy
- **Display** (800, `clamp(2.75rem, 9.5vw, 5.75rem)`, 0.95, -0.035em): the name in the hero only.
- **Headline** (800, 2.25rem mobile / 3rem from 640px, 1.05, -0.03em): section titles.
- **Title** (700, 1.75rem, -0.02em): company names in the timeline; project titles run at 1.875rem; smaller titles (1.25–1.5rem) for "Também desenvolvi", skill groups and the highlight callout.
- **Role line** (600, display face, `clamp(1.375rem, 3.4vw, 1.875rem)`, in Status Green): the job title directly under the name. Under timeline and project titles the same role sits in the body face at 1.125rem, medium, green.
- **Lead** (400, 1.125–1.1875rem, relaxed): hero sentence (max 34rem) and About paragraphs (max 65ch, line-height 1.75). About opens with a display-face statement at 1.5–1.75rem, 600.
- **Body** (400, 1.0625rem, 1.6): the base size set on `body`. Paragraphs use `text-wrap: pretty`.
- **Label** (500, 0.875rem, Dim Slate): spec-sheet labels, form labels (0.95rem, 600, Cool Paper).
- **Data** (JetBrains Mono, 0.85rem, +0.02em, tabular figures, Dim Slate): employment periods.

### Named Rules
**The Heavy Name Rule.** Display and section headings are 800 with tracking at -0.03em or tighter. Lighter display weights read as a different site.

**The Mono Means Data Rule.** JetBrains Mono is for dates and machine-like values only, never for headings, labels or prose.

## Layout

One centered column: `container-page` is 100% wide to a 72rem maximum, with 20px side padding, 32px from 640px. Sections stack with 80px vertical padding (112px from 640px), separated by a full-width hairline top border, and offset 5rem for the fixed header when jumped to.

Inside the column, a 12-column grid appears at `lg` (1024px): the hero splits 7/5 (text, then photo with spec sheet), About splits 4/8 (title left, prose right), featured projects alternate 7/5 image and text, and skills, "Também desenvolvi" and contact use 4/8, 3/6/3 and 5/7 splits at `md` or `lg`. Below those breakpoints everything collapses to a single column in reading order, so on a phone the hero CTAs land inside the first screen before the photo.

Vertical rhythm inside blocks is set by margins of 20px (mt-5) between hero lines, 56px (space-y-14) between timeline entries and 80–112px between featured projects. Interactive targets are at least 44px (icon links, project links, menu button) and buttons are 48px tall.

## Elevation & Depth

Depth is tonal, not cast. Surfaces step up from Night Ink to Slate Panel and are separated by hairline borders; at rest almost nothing carries a shadow. Two shadows exist, both on the hero: a deep, soft drop under the spec sheet where it overlaps the photo (it keeps the overlap legible), and a faint green glow under the primary button.

### Shadow Vocabulary
- **Overlap drop** (`box-shadow: 0 24px 48px -20px rgba(0,0,0,0.7)`): only for a surface that physically overlaps another, as the spec sheet does the photo.
- **Action glow** (`box-shadow: 0 8px 24px -12px rgba(61,220,151,0.55)`): the primary link button.

### Named Rules
**The Hairline First Rule.** Separate surfaces with a `line` or `line-strong` border and a tonal step. Reach for a shadow only when one surface overlaps another.

## Shapes

Softly rounded rectangles with a clear size ladder: 6px for small inline pieces (tags, nav links, step boxes, focus outline), 8px for controls (buttons, inputs, chips, icon tiles), 12px for content frames (spec sheet, project screenshots, highlight callout), 16px for the largest panels (headshot frame, contact form), and full pills for the status pill and status dots. Every frame has a 1px border; images are clipped inside a bordered frame rather than floating free.

## Components

### Buttons
Solid and direct, built as links.
- **Shape:** gently rounded (8px), min-height 48px, 12px by 20px padding, 1rem semibold, icon before label at 10px gap.
- **Primary:** Status Green fill, Deep Forest Ink text, action glow. Hover moves to Bright Status Green.
- **Secondary:** transparent with a Strong Hairline border and Cool Paper text; hover lifts the border toward Cool Paper at 60% and fills Slate Hover.
- **Press:** both nudge down 1px on `:active`. Transitions are 200ms on background, border and transform.
- **Form submit:** same primary styling without the glow, with a spinning loader icon while sending and 70% opacity when disabled.

### Status Pill
The availability line at the top of the hero. Full pill, Slate Panel fill, Hairline border, 0.9rem medium text. A green dot with a soft ping ring (ping stops under reduced motion), the availability phrase in Cool Paper, a Strong Hairline middot, then a map pin and the city in Slate Text.

### Spec Sheet (signature)
A definition list styled as a technical datasheet. 12px corners, Strong Hairline border, Slate Panel at 95%, 20px padding, overlapping the bottom of the headshot by 80px (with the overlap drop). Rows are a 6.25rem label column and a value column, divided by Hairline rules. Labels are Dim Slate 0.875rem medium; values are Cool Paper 0.95rem, except the Status value, which is semibold Status Green. The same label-left, content-right logic drives the Competências list at section scale.

### Experience Timeline (signature)
An ordered list on a 1px Hairline track. A green line overlays the track and scales from the top with scroll progress (spring-smoothed); each 11px dot turns from a Night Ink fill with Strong Hairline ring to solid Status Green when the line reaches it. Each entry: company as a title (external link with a nudging arrow), period in mono on the right, role in green, an optional row of step boxes joined by arrows (6px, Slate Panel, Hairline), a two-column task list with green check icons, and an optional highlight callout (12px, green border at 35%, green tint at 7%, workflow icon, display-face title).

### Chips and Tags
- **Skill chip:** 8px, Slate Panel, Hairline border, Cool Paper 1rem text, 8px by 14px.
- **Project tag:** 6px, Hairline border, no fill, Slate Text 0.85rem medium.
- **Note tag:** the same size, Slate Note fill, Cool Paper text, for a status remark beside the tags.

### Cards / Containers
- **Project frame:** 12px, Hairline border, Slate Panel behind the screenshot. On hover of the whole project the border shifts to green at 50% and the image scales to 1.025 over 700ms on the expo-out curve (off under reduced motion).
- **Form panel:** 16px, Hairline border, Slate Panel, 24px padding (32px from 640px).
- **Divided lists:** "Também desenvolvi", contact channels and skill groups are rows between top and bottom hairlines with Hairline dividers, not cards.

### Inputs / Fields
- **Style:** 8px, Strong Hairline border, Night Ink fill (so fields sink into the Slate form panel), Cool Paper 1rem text, Dim Slate placeholder, 12px by 16px. Labels sit above in 0.95rem semibold.
- **Hover:** border moves to Dim Slate.
- **Focus:** border turns Status Green with a 2px green ring at 30%; the caret is green.

### Navigation
Fixed 64px header. Transparent at the top of the page; after 8px of scroll it gains a Night Ink fill and a Hairline bottom border. Wordmark in the display face, 1.125rem bold. Desktop links are 0.95rem medium Slate Text with 6px rounded hit areas; hover turns them Cool Paper; the section in view turns Status Green with `aria-current`. Below 768px a 44px menu button opens a full-width list of 1.125rem links on Night Ink, closable with Escape. A skip link appears on focus as a green pill.

### Contact Channel Row
A full-width link row: 44px icon tile (8px, Slate Panel, Hairline border), label in semibold over a Slate Text detail, trailing arrow in Dim Slate. Hover turns the tile border and icon, and the arrow, green.

## Do's and Don'ts

### Do:
- **Do** keep every ground and surface on the ink scale (`ink-950` to `ink-800`) and separate surfaces with a 1px `line` or `line-strong` border.
- **Do** spend Status Green only where it means available, done, or act: the primary action, links, the active state, status, completed checks and the reached timeline.
- **Do** set names and section titles in Bricolage Grotesque at 800 with -0.03em tracking or tighter.
- **Do** present facts as rows: label left, value right, hairline between, as the spec sheet and Competências do.
- **Do** make below-the-hero motion a one-time settle (translate only, 0.9s, `cubic-bezier(0.16, 1, 0.3, 1)`) so content is visible even if animation never runs, and give every movement a reduced-motion off switch.
- **Do** keep interactive targets at 44px or more and buttons at 48px.

### Don't:
- **Don't** use pure black or a second saturated hue for surfaces or accents.
- **Don't** separate surfaces with shadows; the overlap drop is only for one surface lying over another.
- **Don't** box content into grids of service or feature cards; use divided rows and the 12-column splits.
- **Don't** use a stock hero photograph or a centered headline over an image.
- **Don't** set headings, labels or prose in JetBrains Mono.
- **Don't** fill large areas with Status Green; beyond the primary button its largest use is a 7% tint.
