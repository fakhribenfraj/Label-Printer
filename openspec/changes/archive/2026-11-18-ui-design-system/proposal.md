# Proposal

## Why

The app's web UI is inconsistent. Confirmation and Operation pages already use the shared shadcn/ui components (`Card`, `Table`, `Button`), but the home page (`OrdersTable`) was hand-rolled with inline styles, hardcoded hex colors, and its own button primitives. There is no design system — no CSS variables, no Tailwind theme — so each page reinvents spacing, color, and interaction. The result looks piecemeal and unfinished. The brand logo (`fasthull.svg`, orange `#e55a20`) exists but is never applied to the UI. Fixing this means establishing a design system and bringing the home page in line with the rest of the app.

## What Changes

- Add design tokens (CSS variables + Tailwind theme) for colors, spacing, border radius, and shadows
- Add a primary color drawn from the existing fasthull brand logo (`#e55a20` orange)
- Refactor `OrdersTable` (home page) to use shadcn/ui components + Tailwind classes instead of inline styles
- Apply the shared theme to Confirmation and Operation pages where they currently drift
- Leave the thermal label (`app/print/vertical.css`) untouched — it is purpose-built print CSS and out of scope

## Capabilities

### New Capabilities

- `ui-design-system`: Defines the app's design tokens (color, spacing, radius, shadow), primary brand color, and shared component styling conventions that all pages follow

### Modified Capabilities

- None

## Impact

- `app/layout.tsx` — root layout styling
- `components/ui/button.tsx`, `components/ui/card.tsx`, `components/ui/table.tsx` — existing shadcn primitives (reference only, may need token updates)
- `components/OrdersTable.tsx` — refactored to use shared components + tokens
- `components/ConfirmationTable.tsx`, `components/OperationCards.tsx` — may adopt tokens where colors drift
- New token/theme file(s) under `lib/` or `app/`
- No API or dependency changes; Tailwind v4 already installed
