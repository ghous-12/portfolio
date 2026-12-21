---
name: Syed Ghous Mohiuddin Portfolio
description: Dark editorial portfolio for hiring and booking React / Shopify Plus craft.
colors:
  ink-void: "#050505"
  ink-soft: "#0c0c0c"
  surface: "#121212"
  surface-raised: "#1a1a1a"
  surface-warm: "#161616"
  text: "#f5f5f5"
  text-soft: "#b8b8b8"
  muted: "#8a8a8a"
  signal-red: "#e11d2e"
  signal-red-soft: "rgba(225, 29, 46, 0.22)"
  line: "rgba(255, 255, 255, 0.1)"
  line-strong: "rgba(255, 255, 255, 0.22)"
typography:
  display:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "0em"
  headline:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "2.15rem"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "0em"
  title:
    fontFamily: "Manrope, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Manrope, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "14px"
  lg: "18px"
  xl: "20px"
  pill: "999px"
spacing:
  xs: "0.45rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
  section: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ink-void}"
    rounded: "{rounded.pill}"
    padding: "0.78rem 1.15rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ink-void}"
  button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.06)"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0.78rem 1.15rem"
    height: "3rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0.78rem 1.15rem"
    height: "3rem"
  nav-cta:
    backgroundColor: "{colors.text}"
    textColor: "{colors.ink-void}"
    rounded: "{rounded.pill}"
    padding: "0.72rem 0.95rem"
  nav-cta-hover:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.text}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1rem"
---

# Design System: Syed Ghous Mohiuddin Portfolio

## Overview

**Creative North Star: "The Signal Desk"**

A dark editorial desk for serious hire-and-book decisions. The nameplate leads in Newsreader; Manrope carries the working copy; signal-red marks the one action that matters — Book a project. Atmosphere comes from fixed void black, a soft red wash, a quiet grid, and film grain — not purple glow kits or cream-serif templates.

Proof leads chrome. Featured work, case studies, and experience show craft before claims. Forms stay category→service so merchants and agencies can name the job without chip soup. Motion is short, ease-out, and interruptible under reduced-motion.

**Key Characteristics:**
- Brand-first hero: name as display, one hire CTA, one proof CTA
- Signal-red reserved for hire/book emphasis and sparse accents
- Tonal surfaces + one ambient shadow; no multi-layer card chrome
- Pill controls; soft 14–20px panels for content shells
- Work-led IA: Featured → Experience → Services → About → Skills → Education → Contact

## Colors

Near-black void with cool neutrals and a single signal accent — never a second brand hue.

### Primary
- **Signal Red** (#e11d2e): Nav Book CTA, accent rules, scroll-progress start, sparse highlights.
- **Signal Red Soft** (rgba(225, 29, 46, 0.22)): Washes on body, about facts, focus halo companions.

### Neutral
- **Ink Void** (#050505): Page ground (`--bg`).
- **Ink Soft** (#0c0c0c): Soft ground (`--bg-soft`).
- **Surface** (#121212) / **Surface Raised** (#1a1a1a) / **Surface Warm** (#161616): Panels and cards.
- **Text** (#f5f5f5): Primary copy and primary button fill.
- **Text Soft** (#b8b8b8) / **Muted** (#8a8a8a): Supporting copy and labels.
- **Line** / **Line Strong**: Hairline borders at 10% / 22% white.

**The One Signal Rule.** Red means hire/book or a deliberate accent — not decorative fill on every card.

## Typography

**Display / Body / Label Fonts:** Newsreader (display/headlines) and Manrope (UI, body, labels). Display stays medium weight and tight leading; body stays 1.6 with a ~680px measure on intros.

### Hierarchy
- **Display** (500, 4rem / 0.98): Section and page titles; hero name.
- **Headline** (500, ~2.15rem / 1.18): About summary and large quotes.
- **Title** (700, ~1.45–1.72rem): Card and panel titles.
- **Body** (400, 1.08rem / 1.6): Intros and long copy.
- **Label** (700, 0.76rem, uppercase): Eyebrows and meta — sparingly.

## Layout

Container max-width **1180px**, inline padding **1.25rem**. Section padding-block **6rem**. Section headings cap ~760px; intro paragraphs ~680px. Breakpoints in use: 380, 640, 900, 1023, 1080. Hero is a two-column desk at ≥1080; stacks below. Spacing rhythm favors tight action groups and generous section separation.

## Elevation & Depth

Tonal layering first: translucent white fills (~3–4%) on void, inset highlights on resume panels, one ambient drop for navbar (scrolled), skills shell, and project cards.

### Shadow Vocabulary
- **Ambient** (`0 28px 90px rgba(0, 0, 0, 0.55)`): Raised shells and scrolled nav — never stacked multi-shadow kits.

**The Flat Desk Rule.** Prefer border + tone over extra elevation; one shadow family only.

## Shapes

- **Pill (999px):** Buttons, nav shell, chips, nav CTA.
- **Panel (14–20px):** Skills, projects, services, contact, education.
- **Small (8px / 4–5px):** Inputs, tight UI chrome.
- **Circle:** Brand mark, icon buttons, portrait.

Borders use `--line` / `--line-strong`; no hard neobrutal offsets.

## Components

**Primary Button** — High-contrast hire/proof action. Pill; fill `--text` on `--bg`; hover lifts 2px; disabled at 0.62 opacity.

**Secondary / Ghost Button** — Secondary: soft white wash. Ghost: transparent border. Same pill geometry and hover lift.

**Nav CTA** — High-contrast Book a project (text-on-void, accent on hover); only primary-nav path to `#contact` (Contact link omitted from text links).

**Inputs** — Surface fill, 8px radius, strong focus-visible ring from palette; error text names problem + recovery (mailto).

**Navigation** — Pill frosted bar on scroll (`backdrop-filter` + ambient shadow); brand mark circle + Newsreader name.

**Signature: Skills Tabs** — Four curated categories (must include Shopify); pill tabs + panel of skill chips.

**Signature: Contact Service Picker** — Category then multi-select services (not flat chips); keep taxonomy intentional.

**Cards (projects / services)** — Surface or soft wash, 18px radius; service cards use a top accent rule on hover — not left-edge bars.

## Do's and Don'ts

### Do:
- **Do** keep Newsreader + Manrope and `#050505` / `#e11d2e` as the brand pair.
- **Do** lead with work proof (Featured, case studies) before bio chrome.
- **Do** use Book a project as the single hire CTA in nav and hero.
- **Do** preserve category→service contact selection.
- **Do** show Shopify in the visible Skills tabs.
- **Do** put Spiegelmax / 72-template proof first in Associate experience bullets.
- **Do** honor `prefers-reduced-motion` for GSAP and canvas.

### Don't:
- **Don't** invent testimonials, metrics, or outcomes not already in site copy.
- **Don't** introduce a second accent hue or purple/cream template looks.
- **Don't** duplicate Contact and Book as equal nav destinations to `#contact`.
- **Don't** replace factual project or case-study substance without an explicit ask.
- **Don't** use card grids as the hero structure or overlay promo badges on hero media.
- **Don't** expand Shopify service listboxes past a short differentiated set (~5).
