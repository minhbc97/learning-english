---
version: 3.0
name: Pill
description: >-
  Learning UI for a Vietnamese 0 → TOEIC English app. White canvas, one
  saturated blue, near-black ink, fully rounded pill buttons, hairline-bordered
  20px cards with no shadow, arrow text links as secondary actions and one
  diagonal-cut colour band as the signature accent. Light theme only.
  Source of truth for tokens is src/app/globals.css; this file explains how to
  use them. Visual language adapted from a third-party analysis of Bitbucket's
  public design (getdesign.md) — style only, no Atlassian/Bitbucket brand marks.

colors:
  background: "#ffffff"      # page canvas
  surface: "#f8f8f8"         # quiet panels, footers
  card: "#ffffff"            # cards and lists (always with a border)
  heading: "#101214"         # h1–h3
  foreground: "#292a2e"      # body text (never pure black)
  muted-foreground: "#505258"
  secondary: "#f0f1f2"       # chips, quiet fills, hover rows
  accent: "#e9f2fe"          # blue wash: tips, in-progress rows, home band
  accent-foreground: "#0052cc"
  primary: "#1868db"         # the only saturated colour: CTAs, links, progress, active
  band: "#1868db"            # solid blue block (home "today" card), white text
  border: "#dddee1"          # row dividers, header/footer rules
  hairline: "#b7b9be"        # card outlines
  input: "#dfe1e6"
  success: "#5b7f24"
  warning: "#b45309"
  destructive: "#c9372c"

typography:
  family: "Inter (sans) — all text; JetBrains Mono — IPA symbols & code only"
  page-title: "text-2xl sm:text-3xl font-medium tracking-tight"   # weight 500, soft
  section-title: "text-xl sm:text-2xl font-medium tracking-tight"
  card-title: "text-lg font-semibold"
  body: "text-sm leading-relaxed"
  caption: "text-xs text-muted-foreground"
  eyebrow: "text-xs font-medium uppercase tracking-wider"

radius:
  input-chip: 4px    # rounded-sm — inputs, textareas, tag chips
  tile: 8px          # rounded-lg — callouts, stat tiles
  card: 20px         # rounded-xl — every bordered card / list container
  pill: 9999px       # rounded-full — every button, tabs, segmented controls

layout:
  container: "max-w-5xl → lg:max-w-6xl (1152px), px-4 sm:px-6 lg:px-8"
  header: "h-14 (lg:h-16), sticky, translucent white + bottom hairline"
  mobile-nav: "fixed bottom bar, 3 items, active = primary text + 2px top indicator"
  touch-target: ">= 44px (min-h-11)"
---

# Pill — Visual Design System

## Principles

1. **One thing at a time.** Each screen has exactly one filled primary pill.
   Pair it with an outline pill or an arrow link ("Ôn nhanh 8 thẻ →"), never a
   second filled button.
2. **One saturated colour.** `primary` blue is for CTAs, links, progress fills,
   the active nav item and the blue `band` block. Never decoration.
3. **Calm cards, leaning bands.** Cards are white with a 1px `hairline` border,
   `rounded-xl` (20px), no shadow. Energy comes from one wash band per screen
   whose bottom edge is cut on a diagonal (`clip-path`), not from shadows or
   gradients.
4. **Lists over card grids.** Collections are rows inside one bordered
   container with `divide-y divide-border`.
5. **Light theme only.** No dark mode. `dark:` utilities are disabled in
   globals.css; still use only semantic tokens, never hex in TSX.

## Components

| Pattern | Recipe |
| --- | --- |
| Primary CTA | `<Button size="lg">` — filled blue pill, h-12, one per screen |
| Secondary action | `<Button variant="outline">` (2px ink outline pill) or an arrow link: `text-primary font-medium` + `ArrowRight` |
| Utility action | `variant="subtle"` — pill with 1px hairline border (listen buttons, toggles, quick prompts, answer options) |
| Quiet action | `variant="secondary"` — grey pill |
| On blue band | `<Button variant="inverse">` — transparent pill, 2px white border |
| Diagonal band | `bg-accent [clip-path:polygon(0_0,100%_0,100%_calc(100%-22px),0_100%)]` |
| Card | `<Card>` — `rounded-xl border-hairline bg-card`, no shadow |
| Stat tile | `rounded-lg border bg-card px-4 py-4`; value `text-2xl font-medium tabular-nums` |
| List row | `flex min-h-14 items-center gap-3 px-4 py-3 hover:bg-secondary/60` + `ChevronRight` |
| Status | completed → `CheckCircle2 text-success`; in progress → `CircleDot text-primary` + `bg-accent/70` row; not started → `Circle text-hairline` |
| Tag chip | `<Badge variant="secondary">` — 4px corners, `bg-secondary text-muted-foreground` |
| Tip / callout | `rounded-lg bg-accent text-accent-foreground` |
| Mic button | perfect circle: `size-22 rounded-full` + `ring-8 ring-primary/15` |
| Progress | `<Progress className="h-1.5">` (track `bg-primary/15`, fill `bg-primary`) |

## Desktop (lg ≥ 1024px)

- **Home:** wash band grows (`lg:pb-28`, 40px diagonal); content is a 12-column
  grid — blue "today" block + arrow link `col-span-7`, stats / progress /
  shortcuts `col-span-5`, pulled up into the band (`lg:-mt-16`).
- **Lesson:** two columns `grid-cols-[256px_minmax(0,1fr)]`. The left rail is
  sticky (`top-24`): back link, unit · level, title (h1), progress and a
  vertical list of step pills (current = `bg-accent` + blue number dot, done =
  success check). The mobile header and horizontal step chips are `lg:hidden`.
- Tutor stays a floating pill bottom-right; sheets open from the right.

## Do / Don't

- **Do** keep icons from `lucide-react` at `strokeWidth={1.75}`, `size-4` (nav `size-5`).
- **Do** keep copy in `src/copy/vi.ts`.
- **Do** set headings at weight 500 with tight tracking; reserve 600–700 for card titles.
- **Don't** use square or 8px corners on buttons; `rounded-sm` belongs to inputs and chips.
- **Don't** add shadows except floating elements (tutor button, sheets, toasts).
- **Don't** add gradients, a second accent colour, or uppercase headlines.
