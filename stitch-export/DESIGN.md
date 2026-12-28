---
name: "Karpagaraman M — Dark Neon Lime Portfolio"
description: "Dark near-black (#0D0D12) developer portfolio design system with Neon Lime Green (#C6FF00) accents, condensed uppercase headings, sharp rectangular cards, and thin #292930 borders."
---

## Overview

A sharp, high-contrast dark developer portfolio design system for **Karpagaraman M**, a Computer Science and Engineering student aspiring to become a Java Full Stack Developer. Built on near-black `#0D0D12` and `#111116` surfaces with `#15151B` rectangular cards, `#292930` hairline borders, bold condensed uppercase headings (`Barlow Condensed`), and vibrant **Neon Lime Green** (`#C6FF00`) accents.

## Colors

The palette pairs near-black backgrounds and dark slate card surfaces with crisp white typography and vibrant Neon Lime Green primary actions and indicators.

- **Primary Accent (`primary`):** `#C6FF00` — Neon Lime Green for primary CTA buttons, highlighted heading words, active nav indicators, icons, and progress bars.
- **On-Primary (`on-primary`):** `#0D0D12` — Near-black ink on Neon Lime Green buttons for maximum legibility.
- **Main Background (`surface`):** `#0D0D12` — Near-black primary page ground.
- **Secondary Background (`surface-alt`):** `#111116` — Alternating section background.
- **Card Background (`surface-card`):** `#15151B` — Dark rectangular card and panel surface.
- **Main Text (`on-surface`):** `#FFFFFF` — Pure white for headings and primary copy.
- **Secondary Text (`secondary`):** `#A5A5AE` — Cool neutral gray for supporting text, metadata, and descriptions.
- **Borders (`border-subtle`):** `#292930` — Subtle dark-gray 1px borders for cards, buttons, and dividers.

```yaml
colors:
  primary: "#C6FF00"
  on-primary: "#0D0D12"
  surface: "#0D0D12"
  surface-alt: "#111116"
  surface-card: "#15151B"
  on-surface: "#FFFFFF"
  secondary: "#A5A5AE"
  border-subtle: "#292930"
```

## Typography

**Barlow Condensed** (bold, uppercase) drives display and section headlines for a condensed technical aesthetic, paired with **Inter** across titles, body copy, and labels for clean readability.

Icons: Inline Lucide-style SVG icons only (1.5px–1.75px stroke width, consistent `16px`–`18px` size). Do not load or use Material Symbols.

```yaml
typography:
  display-hero:
    fontFamily: "Barlow Condensed"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-hero-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Barlow Condensed"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0.4px
  headline-lg-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0.2px
  headline-md:
    fontFamily: "Barlow Condensed"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0.2px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.4px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 1.2px
```

## Layout & Spacing

A **12-column Fixed-Max-Width Grid** (`1152px` / `max-w-6xl`) with `24px` mobile and `48px` desktop horizontal margins. Sections alternate cleanly between `#0D0D12` and `#111116` with `48px`–`64px` vertical padding and subtle section numbers (`01`, `02`, `03`, `04`, `05`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 80px
  page-margin-sm: 24px
  page-margin-lg: 48px
```

## Elevation & Depth

Sharp rectangular dark cards (`#15151B`) sit on `#0D0D12` or `#111116` grounds with thin `1px` `#292930` borders and minimal shadows. No gradients, no glassmorphism, and no unrelated accent colors.

## Shapes

Sharp, clean rectangular geometry (`2px`–`4px`) for cards, buttons, and panels, with `9999px` (`full`) reserved only for status dots and progress bar tracks.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Crisp `150ms` transitions on hover and focus states (`color`, `background-color`, `border-color`).

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Direct, technical, student-developer authentic. All copy, projects, skills, and links reflect Karpagaraman M's actual background.
- **Visual Restraint:** Strictly `#0D0D12` / `#111116` / `#15151B` dark surfaces with `#C6FF00` Neon Lime Green accents; no blue, purple, yellow, orange, or gradients.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use `#C6FF00` Neon Lime Green for primary CTA buttons, highlighted heading words, active nav states, icons, and progress bars.
- **Do** use `#15151B` rectangular cards with `1px` `#292930` borders on `#0D0D12` and `#111116` grounds.
- **Do** preserve Karpagaraman M's actual portrait, college crest, projects, internships (Aalan Infotech, Imagecon India), and contact links.
- **Don't** use blue, purple, yellow, orange, gradients, glassmorphism, or fabricated metrics/companies (never Corizo).
