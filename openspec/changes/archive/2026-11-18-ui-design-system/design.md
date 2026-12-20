# Design

## Context

The project is a Next.js 16 App Router label printer with Tailwind v4 and shadcn/ui installed. Confirmation and Operation pages already use shadcn/ui (`Card`, `Table`, `Button`), but the home page (`OrdersTable`) was hand-rolled with inline styles and hardcoded hex colors. There are no design tokens — no CSS variables, no Tailwind theme config, no `globals.css`. A brand logo exists at `public/companies/fasthull.svg` (orange `#e55a20`, gray `#3a3a3a`) but is not applied to the web UI. The thermal label (`app/print/vertical.css`) is purpose-built print CSS and is explicitly out of scope.

See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Shared design tokens (colors, spacing, radius, shadow) consumed by all pages
- Primary brand color from the fasthull logo applied to interactive elements
- Home page refactored to shadcn/ui + Tailwind classes, removing inline styles
- Visual consistency across home, Confirmation, and Operation pages

**Non-Goals:**
- Redesigning the thermal label (`app/print/vertical.css`) — unchanged
- Adding new UI pages or features beyond styling existing ones
- Changing API behavior, data models, or dependencies
- Dark mode support (deferred)

## Decisions

### Use CSS variables + Tailwind v4 theme for design tokens

**Rationale:** Tailwind v4 supports CSS variable-based theming natively (`@theme { --color-primary: ... }`). This keeps tokens in one place and lets shadcn/ui components consume them automatically through `cn()` and `twMerge`.

**Alternatives considered:**
- Hardcoded Tailwind config object — rejected because Tailwind v4 favors CSS variables and the project already uses Tailwind v4
- No tokens, continue per-page inline styles — rejected because that is the current problem

### Primary color = fasthull logo orange (`#e55a20`)

**Rationale:** The brand asset already exists; applying it to the UI gives the app an identity with no new design decisions.

**Alternatives considered:**
- Neutral blue/gray palette — rejected because it ignores the existing brand asset
- Custom new color — rejected because it would not match the physical brand

### Refactor `OrdersTable` to shadcn/ui, keep Confirmation/Operation as-is unless they drift

**Rationale:** Confirmation and Operation already use the design system well. Only the home page needs the big refactor. Token updates to those pages are additive, not structural.

### Do not touch `app/print/vertical.css`

**Rationale:** It is purpose-built thermal label CSS with exact millimeter measurements. Styling changes there risk print alignment and are unrelated to the web UI consistency goal.

## Risks / Trade-offs

[Refactoring `OrdersTable` is the largest surface] → Mitigate by doing it incrementally: extract colors to tokens first, then swap primitives one section at a time, keeping behavior identical

[Primary color `#e55a20` may have low contrast on some backgrounds] → Mitigate by testing WCAG contrast ratios for text-on-primary and primary-on-background; adjust light/dark variants if needed

[Tailwind v4 CSS variable theming may behave differently than v3 config] → Mitigate by verifying shadcn/ui components consume `--color-primary` correctly after token setup

[Brand color from logo may not suit all UI states (hover, disabled, borders)] → Mitigate by deriving light/alpha variants from the base brand color rather than inventing new hues

## Open Questions

None. All decisions are resolvable from the existing codebase and brand asset.
