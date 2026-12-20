# Proposal

## Why

The mobile layout lacks a consistent shell identity: there is no header bar with the app name and logo, the hamburger menu button floats inline above page content with no branding, and the Sheet menu overlay titled "Menu" carries no Converty branding. Every page repeats its own inline `<h1>` pattern instead of a unified shell. This makes the app feel piecemeal on mobile and weakens brand presence.

## What Changes

- Add a fixed global `ShellHeader` component rendered above the app shell: hamburger toggle, Converty logo + name, and a notification bell icon.
- Wire `ShellHeader` into `app/layout.tsx` so it appears on every page (mobile and desktop), with `position: fixed` so it stays visible while content scrolls.
- Rework `SidebarDrawer` so mobile uses a side drawer (slides content aside) instead of the Sheet overlay; desktop sidebar keeps collapse/expand but loses its now-redundant inline logo/name.
- Add a notification bell button to the header (wiring TBD in design).

## Capabilities

### New Capabilities

- `global-shell`: Fixed app shell header providing consistent branding (logo + name), navigation trigger, and notification surface across all pages and screen sizes.

### Modified Capabilities

- `ui-design-system`: Adds a requirement that all pages render within a shared global shell header so brand presence and navigation surface are consistent cross-page (mobile and desktop). No existing requirement changes; this extends the shared-component convention to the shell layer.

## Impact

- `app/layout.tsx` — shell structure, fixed header offset, z-index layering vs. Sheet/drawer overlay
- `components/ShellHeader.tsx` — new component
- `components/SidebarDrawer.tsx` — mobile drawer rework, desktop logo/name removal
- `components/ConditionalSidebar.tsx` — verify drawer works on print page exclusion
- `app/globals.css` — possible header border/backdrop tokens
