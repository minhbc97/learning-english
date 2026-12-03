---
version: 2.0
name: Focus
description: >-
  Minimal, focused learning UI for a Vietnamese 0 → TOEIC English app. Quiet
  neutral surfaces, one deep-blue accent, a single crisp sans family, few
  borders and generous whitespace. Light and dark themes follow the device
  setting (prefers-color-scheme). Source of truth for tokens is
  src/app/globals.css; this file explains how to use them.

colors:
  light:
    background: "#f7f8fa"   # page canvas
    card: "#ffffff"         # cards, lists, popovers
    foreground: "#111827"   # primary text
    muted-foreground: "#5b6472"
    secondary: "#eef1f5"    # quiet fills, hover rows, secondary buttons
    accent: "#eaf0ff"       # soft blue tint: tips, in-progress rows
    accent-foreground: "#1e40af"
    primary: "#1d4ed8"      # the only accent: CTAs, active state, progress
    border: "#e3e7ed"
    success: "#15803d"
    warning: "#b45309"
    destructive: "#dc2626"
  dark:
    background: "#0b0d12"
    card: "#12151c"
    foreground: "#e7eaf0"
    muted-foreground: "#9099a8"
    secondary: "#1b1f29"
    accent: "#18223a"
    accent-foreground: "#a9c1ff"
    primary: "#6b96ff"
    border: "#242a36"
    success: "#4ade80"
    warning: "#fbbf24"
    destructive: "#f87171"

typography:
  family: "Be Vietnam Pro (sans) — all text; JetBrains Mono — IPA symbols & code only"
  page-title: "text-2xl sm:text-3xl font-semibold tracking-tight"
  section-title: "text-xl sm:text-2xl font-semibold tracking-tight"
  card-title: "text-lg/xl font-semibold"
  body: "text-sm leading-relaxed"
  caption: "text-xs text-muted-foreground"
  eyebrow: "text-xs font-medium uppercase tracking-wider text-primary"

radius:
  base: 10px        # --radius (rounded-lg)
  card: 12px        # rounded-xl
  pill: 9999px      # step tabs, status badges only

layout:
  container: "max-w-5xl, px-4 sm:px-6 lg:px-8"
  header: "h-14, sticky, translucent background + bottom hairline"
  mobile-nav: "fixed bottom bar, 3 items, active = primary text + 2px top indicator"
  touch-target: ">= 44px (min-h-11)"
---

# Focus — Visual Design System

## Principles

1. **One thing at a time.** Each screen has one obvious next action (e.g. the
   "Bài học hôm nay" CTA on Home). Everything else is quieter.
2. **One accent.** `primary` (deep blue) is reserved for the main CTA, the active
   nav item / step, progress fills and links. Never use it for decoration.
3. **Neutral first.** Hierarchy comes from size, weight and spacing — not from
   colour fills, borders or shadows. Cards have a 1px `border` and no shadow.
4. **Lists over card grids.** Collections (lessons, shortcuts) are rows inside a
   single bordered container with `divide-y`, not a grid of small cards.
5. **Both themes by default.** Only use semantic tokens (`bg-card`,
   `text-muted-foreground`, `bg-accent`…); never hex values or `text-white`, so
   dark mode works automatically.

## Components

| Pattern | Recipe |
| --- | --- |
| Primary CTA | `<Button size="lg" className="min-h-12">` — one per screen |
| Secondary action | `variant="secondary"` or `variant="outline"` |
| Stat tile | `rounded-lg border bg-card px-4 py-4`; label `text-xs text-muted-foreground`, value `text-2xl font-semibold tabular-nums` |
| List row | `flex min-h-14 items-center gap-3 px-4 py-3 hover:bg-secondary/60` + trailing `ChevronRight` |
| Status | completed → `CheckCircle2 text-success`; in progress → `CircleDot text-primary` + `bg-accent/60` row; not started → `Circle text-border` |
| Tip / callout | `rounded-lg bg-accent text-accent-foreground` |
| Progress | `<Progress className="h-1.5">` (track `bg-primary/15`, fill `bg-primary`) |
| Meta line | items joined by `·` in `text-xs text-muted-foreground` instead of many badges |

## Do / Don't

- **Do** keep icons from `lucide-react` at `strokeWidth={1.75}`, `size-4` (nav `size-5`).
- **Do** keep copy in `src/copy/vi.ts`.
- **Don't** stack more than two badges in a row; prefer a meta line.
- **Don't** add shadows except floating elements (tutor button, sheets, toasts).
- **Don't** introduce a second accent colour or a serif face.
