# Design

## Context

See `proposal.md` for motivation. Current state:

- `app/globals.css` defines an `@theme` block with CSS variables for brand colors, surface, borders, cards, radius, shadows, and type scale. `--color-background` is **not** defined, so `bg-background` resolves to Tailwind's default.
- `app/layout.tsx` sets `<body className="bg-background text-foreground ...">`, so the whole page inherits the undefined background.
- `app/(main)/layout.tsx` renders `<ShellHeader />` (fixed `top-0`) and `<main className="flex-1 overflow-y-auto p-4">` below it.
- `components/ShellHeader.tsx` renders the header with `bg-background border-b border-border`.
- Sidebar (`SidebarDrawer.tsx`) and operation sections already use `bg-card` (white).
- The `ui-design-system` spec requires shared design tokens consumed via CSS variables, not hardcoded values.

## Goals / Non-Goals

**Goals:**
- Define `--color_background` as a light gray app background token.
- Make the fixed header white (`bg-card`) so it stands out against the gray app background.
- Keep sidebar white (`bg-card`, already the case) and sections white (`bg-card`, already the case).
- Follow ui-design-system: CSS variables for tokens, Tailwind utility classes, no hardcoded hex colors.

**Non-Goals:**
- Changing sidebar width / collapse behavior (kept as-is).
- Changing section shadows / elevation (kept as-is).
- Changing the print page (`/print`).
- Adding dark mode.

## Decisions

### 1. Background color: reuse `--color-surface-variant` (`#f7f9f9`) for `--color-background`

**Rationale:** `surface-variant` is already defined as `#f7f9f9` (light gray) in `@theme` and is semantically a background-adjacent surface. Reusing it avoids inventing a new hue and keeps the palette cohesive.

**Alternative considered:** Define a new `--color-background: #f5f7f7`. Rejected — adds a near-duplicate token with no semantic distinction from surface-variant.

### 2. Header: `bg-background` → `bg-card` (white)

**Rationale:** The header is fixed `top-0` chrome. With a gray app background, a gray header would disappear into the page. White header creates a clear top band that separates navigation/branding from content.

**Alternative considered:** Keep `bg-background` (gray header). Rejected — header blends into the gray canvas, weakens visual hierarchy.

### 3. Sidebar and sections: no changes

**Rationale:** Both already use `bg-card` (white). Against the new gray background, white sidebar and white content cards naturally pop as distinct layers.

**Alternative considered:** Add borders or shadows to sections for extra separation. Rejected — sections already carry `shadow-sm` and `border border-border`; sufficient separation exists.

## Risks / Trade-offs

- [Light gray background may reduce perceived contrast of white cards] → Mitigation: cards already use `shadow-sm` and `border border-border` (#cfe6e5), which provides edge definition against `#f7f9f9`. Verify visually.
- [Header `bg-card` white against gray body could feel like two stacked bands] → Intentional; this is the desired chrome/canvas separation. Confirm with user if it feels too stark.

## Migration Plan

- No data migration; purely presentational.
- Rollback: revert the two file changes (remove `--color-background` from `@theme`, restore `bg-background` on header).
- No deploy steps beyond the normal Next.js build/deploy.

## Open Questions

None. All decisions are resolvable from the existing codebase and the agreed design directions.
