# Proposal

## Why

The app currently has no defined app background — `bg-background` resolves to Tailwind's default, which blends the header, sidebar, and content into one indistinct plane. Operators lose visual separation between the shell (header + sidebar) and the working area (order cards, pick list). Adding a light gray app background with a white header, white sidebar, and white content sections gives the page clear visual hierarchy: a fixed white chrome band at top, a white navigation rail, and white content cards floating on a gray canvas.

## What Changes

- `app/globals.css`: Add `--color-background` (light gray) design token to the `@theme` block.
- `components/ShellHeader.tsx`: Switch header from `bg-background` to `bg-card` so the fixed header stays white against the gray app background.

No behavior changes. No API, data model, or dependency changes. Print page untouched. Sidebar width and section elevation (shadows) kept as-is.

## Capabilities

### New Capabilities

None. This change adds a design token and adjusts header background color; it introduces no new system behavior.

### Modified Capabilities

None. No existing spec requirement changes. `global-shell` already requires a fixed header (kept); `ui-design-system` already requires shared design tokens (additive only).

## Impact

- `app/globals.css` — one new CSS variable
- `components/ShellHeader.tsx` — one Tailwind class swap (`bg-background` → `bg-card`)
- All pages render within the `(main)` layout shell, so the header change applies site-wide
- `skip_specs: true` is set on this change (pure styling, no spec-level behavior change)
