---
name: Syed Ghous Mohiuddin Portfolio
description: Night Harbor portfolio — deep purple void with lilac hire signal for React and Shopify Plus craft.
colors:
  ink-void: "#0a0710"
  ink-soft: "#120e1a"
  surface: "#1a1424"
  surface-raised: "#241c30"
  surface-warm: "#1c1528"
  text: "#f4f0f8"
  text-soft: "#d2c9de"
  muted: "#9a90a8"
  lilac: "#b794f6"
  lilac-deep: "#8b6bc9"
  lilac-soft: "rgba(183, 148, 246, 0.22)"
  lilac-hover: "#d4bfff"
  ink-on-accent: "#120a1c"
  line: "rgba(210, 200, 230, 0.12)"
  line-strong: "rgba(210, 200, 230, 0.26)"
typography:
  display:
    fontFamily: "Fraunces, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3.4rem, 8.2vw, 6.2rem)"
    fontWeight: 550
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Fraunces, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 3.75rem)"
    fontWeight: 550
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Outfit, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Outfit, Aptos, Segoe UI, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  control: "12px"
  panel: "16px"
  portrait: "22px"
  nav: "18px"
spacing:
  xs: "0.45rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
  section: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.control}"
    padding: "0.78rem 1.25rem"
    height: "3.05rem"
  button-primary-hover:
    backgroundColor: "{colors.lilac-hover}"
    textColor: "{colors.ink-on-accent}"
  button-secondary:
    backgroundColor: "rgba(210, 200, 230, 0.08)"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.78rem 1.25rem"
    height: "3.05rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.78rem 1.25rem"
    height: "3.05rem"
  nav-cta:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.control}"
    padding: "0.72rem 0.95rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1rem"
---

# Design System: Syed Ghous Mohiuddin Portfolio

## Overview

**Creative North Star: "Night Harbor"**

A deep-purple void for hire-and-book decisions — aubergine black like iPhone Deep Purple, not navy or verdant. Fraunces carries the nameplate; Outfit runs the working UI. Lilac marks Book a project. Atmosphere is violet wash + quiet grid.

Proof still leads: Featured work before bio. Soft rectangular controls replace pill-everything. Portrait sits as a 4:5 plate, not a round badge.

**Key Characteristics:**
- Deep purple void + lilac hire signal
- Fraunces display / Outfit body
- Soft rect controls (12px) and panels (16px)
- Brand-first hero with tighter type measure
- Work-led IA unchanged for conversion

## Colors

Near-black aubergine with cool violet neutrals and a single lilac accent.

### Primary
- **Lilac** (#b794f6): Hire CTAs, accent chips, sticky Book, focus companions.
- **Lilac Deep** (#8b6bc9): Accent borders.
- **Lilac Soft** (rgba(183, 148, 246, 0.22)): Washes and blooms.
- **Lilac Hover** (#d4bfff): Primary hover lift.

### Neutral
- **Ink Void** (#0a0710): Page ground.
- **Ink Soft** (#120e1a): Soft ground.
- **Surface** / **Raised** / **Warm**: Panels (#1a1424 / #241c30 / #1c1528).
- **Text** (#f4f0f8) / **Text Soft** (#d2c9de) / **Muted** (#9a90a8).
- **Ink on Accent** (#120a1c): Text on lilac fills.

**The One Signal Rule.** Lilac means hire/book or a deliberate accent — not decorative fill on every card.

## Typography

**Display / Body:** Fraunces (soft optical display) and Outfit (geometric UI sans). Display tracking tight (−0.03em); section titles capped ~18ch.

## Layout

Container 1180px. Hero grid aligns content to end with portrait as a vertical plate. Section padding 6rem. Prefer asymmetric proof blocks over equal card farms.

## Elevation & Depth

One ambient shadow family. Borders use cool violet line tokens. Prefer tone over stacked shadows.

## Shapes

Controls 12px, panels 16px, portrait 22px, nav shell 18px. Avoid pill-everything.

## Components

Primary buttons are lilac on deep-purple ink text. Nav Book matches. Sticky hire (mobile) uses lilac after scroll.

## Do's and Don'ts

### Do:
- **Do** keep Fraunces + Outfit and deep purple `#0a0710` / lilac `#b794f6`.
- **Do** lead with work proof before bio chrome.
- **Do** use Book a project as the single hire CTA in nav and hero.
- **Do** preserve category→service contact selection.

### Don't:
- **Don't** revert to red, brass, or verdant as the brand accent without an explicit ask.
- **Don't** invent testimonials or outcomes.
- **Don't** use cream+terracotta template looks.
