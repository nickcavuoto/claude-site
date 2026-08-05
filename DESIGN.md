---
name: Cavuoto (after Mark Woodland)
description: Cinematic, monochrome-navy personal platform for a fractional executive. Editorial gravitas, oversized condensed wordmark, clean grotesque prose, near-silent electric-blue spark.
version: alpha
colors:
  surface: "#0A121C"
  surface-container: "#0E1826"
  surface-container-high: "#132234"
  hero-wash-top: "#16324A"
  hero-wash-bottom: "#0A121C"
  on-surface: "#EAEEF5"
  on-surface-variant: "#8B95A3"
  on-surface-faint: "#5A6472"
  outline: "rgba(234,238,245,0.14)"
  outline-strong: "rgba(234,238,245,0.28)"
  primary: "#EAEEF5"
  on-primary: "#0A121C"
  accent: "#2F6BFF"
typography:
  display:
    fontFamily: Anton
    fontSize: 200px
    fontWeight: "400"
    lineHeight: 0.9
    letterSpacing: 0.005em
  headline-lg:
    fontFamily: Switzer
    fontSize: 64px
    fontWeight: "300"
    lineHeight: 1.04
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Switzer
    fontSize: 40px
    fontWeight: "400"
    lineHeight: 1.12
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Switzer
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.6
  body-md:
    fontFamily: Switzer
    fontSize: 15px
    fontWeight: "400"
    lineHeight: 1.6
  label-caps:
    fontFamily: Switzer
    fontSize: 11px
    fontWeight: "600"
    lineHeight: 1.4
    letterSpacing: 0.2em
  stat:
    fontFamily: Anton
    fontSize: 50px
    fontWeight: "400"
    lineHeight: 1
rounded:
  sm: 4px
  md: 8px
  lg: 14px
  full: 9999px
spacing:
  unit: 8px
  gutter: 64px
  section: 130px
  card-gap: 24px
components:
  button-solid:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 17px 30px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 16px 28px
  watch-pill:
    backgroundColor: "rgba(10,18,28,0.42)"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 10px 22px
  section-label:
    textColor: "{colors.on-surface-faint}"
    typography: "{typography.label-caps}"
  media-row:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
    padding: 34px 0
  card:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
  input-newsletter:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
    padding: 8px 2px
---

## Overview

This is the visual system of a cinematic founder platform, reverse-engineered from Mark Woodland's site and re-pointed at Nick Cavuoto. The mood is **editorial gravitas on a dark broadcast set**: a near-black navy canvas, one enormous condensed name that behaves like a poster, and everything else set quietly in a clean grotesque. It should feel like the opening title card of a documentary, not a marketing landing page.

The single most important rule: **restraint**. The design earns its impact from scale contrast (a 200px name against 15px labels) and from negative space, not from color, gradients, or ornament. Electric blue exists but is almost never seen.

## Colors

Monochrome by discipline. The palette is a stack of desaturated navies for surfaces and a frost near-white for ink. There is exactly one chromatic accent, and it is rationed.

- **Surface (#0A121C):** The base canvas. A navy so dark it reads black until placed next to true black. Every section sits on this or on `surface-container`.
- **Surface container (#0E1826):** One step up, for the "What I do" and "Media" bands and for cards. The only way sections separate is a one-step value shift plus a hairline `outline`.
- **Hero wash (#16324A -> #0A121C):** A soft top-lit teal-navy gradient behind the hero portrait, mimicking a studio backdrop. Never used outside the hero.
- **On-surface (#EAEEF5):** Frost white. All headlines, the wordmark, primary UI.
- **On-surface-variant (#8B95A3):** Slate. Body copy, captions, metadata. This carries most of the reading text.
- **On-surface-faint (#5A6472):** Section labels, footnotes, disabled marks.
- **Accent (#2F6BFF):** Electric blue. Permitted only on: the animated scroll indicator, a single "available" status dot, and link underlines on hover. Never a button fill, never a band, never a heading. If a viewer notices the blue, there is too much of it.

## Typography

Two families, assigned by job. The tension between them is the whole identity.

- **Anton** is the *poster* voice: the stacked "NICK CAVUOTO" wordmark, the big statistics, the ghosted footer word. Always uppercase, always huge, tracking near zero. It is used sparingly — only where a word is meant to be felt before it is read.
- **Switzer** is the *human* voice: every headline, every sentence of prose, every label and button. Headlines are weight 500, sentence case, with tight negative tracking (-0.02em) and leading close to 1.1. Body is weight 400 in slate. Labels are 11px, weight 600, uppercase, tracked wide (0.2em).

Never set a headline in Anton, and never blow Switzer up past a headline size. The distinction between "poster" and "prose" must stay crisp.

## Layout

A single 1440px column with generous gutters that collapse fluidly. The design is **mobile-first and fully fluid** — it uses `clamp()` for every type size and `auto-fit`/flex-wrap/horizontal-scroll for every group, so it reflows to one column on a phone with no hard breakpoints.

- **Gutters:** `clamp(20px, 5vw, 64px)`.
- **Section rhythm:** vertical padding `clamp(64px, 9vw, 130px)`. Sections are tall and calm; whitespace does the work.
- **Hero:** full-viewport, content bottom-anchored — a "watch my take" pill, a two-line sentence-case tagline, then the wordmark bleeding slightly past the left gutter.
- **Card rows** (What I do, Proof, Insights): horizontal scrollers with scroll-snap. Cards are `min-width: clamp(280px, 80vw, 440px)` so exactly one-and-a-bit is visible on a phone, three on desktop — identical behavior across sizes.
- **Media:** a full-width vertical list of tall rows, each with an animated line-icon flushed right.

## Elevation & Depth

Depth comes from photography and value, never from shadow. This is a matte set with no gloss.

- **No drop shadows** on cards or buttons. Separation is a one-step surface value change plus a 1px `outline`.
- **Photographic depth:** hero and statement images are darkened with linear/radial navy gradients (top 45% opacity, bottom 92%) so frost type always sits on the dark end. Portraits are near-monochrome; let the navy set bleed into the blacks of the image.
- **The only "float"** is the fixed header and the full-screen menu, which slides down over everything at z-index above the page.

## Shapes

- **Pills** for every action (`rounded.full`). Buttons are either solid frost or 1px ghost outlines.
- **Cards** use `rounded.lg` (14px) — soft but architectural.
- **Line iconography:** 1.25px strokes, no fills, matching the outline weight. Media-row icons animate subtly and continuously (a waveform pulses, a dot-ring rotates, a grid breathes).
- **The square:** the "watch my take" pill carries a small 1px-outlined square as its video glyph — a recurring motif, not a filled play triangle.

## Components

### Wordmark
The name is the hero. Set in Anton, uppercase, stacked on two lines, sized `clamp(56px, 13vw, 205px)` with `line-height: 0.85`, bleeding a few pixels past the left gutter so it feels larger than the frame.

### Buttons
`button-solid` (frost fill, navy text) is reserved for the single most important action — "Book a call." Everything else is `button-ghost` (1px outline) or a bare text link with a corner-arrow (`↳`) glyph. Ghost buttons and links underline in `accent` on hover only.

### Watch pill
A translucent dark capsule over photography: a 1px-outlined square glyph, then "Watch my take." Opens an image-based media lightbox (there is no autoplay video in this build).

### Media row
A tall row: sentence-case title left, animated line-icon right, hairline divider on top. On hover the whole row's title nudges right and the icon brightens.

### Card
Full-bleed image, a category pill and date across the top, a title in `headline-md` pinned to the bottom over a gradient. Used for offers, proof, and insights alike so the whole page shares one card language.

## Do's and Don'ts

- **Do** keep the page monochrome. If in doubt, remove color.
- **Do** let the wordmark and statistics be the only "loud" elements.
- **Do** keep body copy in slate `on-surface-variant`, never pure frost — reserve frost for headlines and UI.
- **Don't** fill anything with the electric-blue accent. No blue bands, no blue buttons, no blue headings.
- **Don't** set headlines in Anton or the wordmark in Switzer. Keep the poster/prose split absolute.
- **Don't** add drop shadows, glows, or gradients beyond the darkening washes on photography.
- **Don't** use emoji or decorative icons; only the thin line-icons and the corner-arrow glyph.

## Responsive Behavior

Mobile-first and fully fluid — there are **no hard breakpoints**. Every type size uses `clamp()` and every group uses flex-wrap, `auto-fit` grids, or horizontal scroll-snap, so the layout reflows continuously from a 320px phone to a 1440px desktop.

- **Type fluidity:** `clamp(min, vw, max)` on every size. The wordmark rides `clamp(56px, 13.4vw, 208px)`; section headlines `clamp(28px, 4.4vw, 60px)`; body holds a steady `clamp(15px, 1.4vw, 19px)`. Body never drops below 15px; labels never below 11px.
- **Collapse strategy:** multi-column grids are `repeat(auto-fit, minmax(...))` so columns fold to one as width shrinks — the About stat row, footer columns, statement, and Proof split all collapse to a single stack. Card rows (What I do, Proof ledger is exempt, Insights) are horizontal scroll-snap sliders: card width `clamp(280px, 80vw, 440px)` shows one-and-a-bit on a phone, three on desktop, with identical behavior at every size.
- **Overflow guard:** the root clips horizontal overflow, so marquees and scrollers never make the whole page pan sideways on mobile.
- **Touch targets:** every button, nav item, and media-row link is ≥44px in its smallest dimension. The hamburger, the "watch" pills, and the newsletter submit all clear this.
- **Fixed chrome:** the header stays a single ≤72px bar at every width (logo + "Book a call" + hamburger); full navigation lives in the slide-down overlay menu, which is the only nav on mobile.
- **Media reflow:** the media list stays a vertical stack of tall rows at all sizes (it never becomes a grid), so it reads identically on phone and desktop — only the type scales.

## Agent Prompt Guide

Quick reference for regenerating or extending screens in this language.

- **Canvas:** `#0A121C`. **Ink:** `#EAEEF5` headings/UI, `#8B95A3` body, `#5A6472` labels. **Accent:** `#2F6BFF`, rationed to the scroll cue + status dot + hover underline only.
- **Type:** Anton (uppercase) ONLY for the wordmark, statistics, and the ghost footer word. Switzer (sentence case, weight 500 headings / 400 body) for everything else.
- **Shape language:** pills for all actions, `14px` radius cards, 1px `rgba(234,238,245,0.14)` hairlines to separate sections, no shadows.
- **Prompt starter:** "Add a `[section]` on the `#0A121C` canvas. Sentence-case Switzer headline at `clamp(28px,4.4vw,60px)` weight 500, slate body, an 11px/0.2em uppercase eyebrow label. Separate from the section above with a top hairline. Any figures in uppercase Anton. Keep it monochrome — no blue fills. Make it fluid with `clamp()` and `auto-fit`, touch targets ≥44px."
