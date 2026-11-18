# Design

## Context

The app already implements the `two-page-order-workflow` change: Confirmation (table) at `/confirmation` and Operation (cards) at `/operation`, with a `pending → confirmed → prepared` lifecycle and a PATCH API route at `app/api/orders/[id]/route.ts`. The home page `/` still renders `OrdersTable` (table/card toggle, search, filters, print, mark-prepared). `SidebarDrawer.tsx` only links to Confirmation and Operation, has no link to `/`, treats `/` as active Confirmation, and overlaps content on desktop when open (drawer `w-64` = 256px vs. `main` margin `lg:ml-20` = 80px). The `ui-design-system` spec requires shared design tokens, brand primary color, shadcn/ui components, and cross-page visual consistency.

## Goals / Non-Goals

**Goals:**
- Dashboard overview at `/` with order counts (pending / confirmed / prepared), recent orders, and quick actions
- Sidebar navigates all three pages: Overview, Confirmation, Operation
- Sidebar drawer does not overlap page content when open on desktop
- Search and status filters in Confirmation (table) and Operation (cards)
- Print-to-label action per card in Operation
- All new/updated pages follow the `ui-design-system` design tokens and brand color

**Non-Goals:**
- Role-based access control (one user handles all pages)
- Label printing changes (existing `/print` flow unchanged, only entry point moves)
- Reordering or removing `OrdersTable` as a component (it is removed from `/` only)

## Decisions

### Overview page replaces OrdersTable on `/`
**Decision:** Replace `OrdersTable` on `/` with a dedicated dashboard. `OrdersTable` component itself is left in place but unused after this change.
**Rationale:** `/` duplicates the split workflow pages. A dashboard with counts + recent orders + quick actions is the natural entry point. Keeping `OrdersTable` as an unused component avoids breaking any future re-add.
**Alternatives considered:** Keep `OrdersTable` on `/` and add dashboard elsewhere (adds a fourth page, contradicts the two-page split intent); move `OrdersTable` to `/orders` (unneeded complexity).

### Sidebar adds Overview item and fixes active state + overlap
**Decision:** Add an "Overview" drawer item linking to `/`; treat `/` as its own active state (neither Confirmation nor Operation); widen `main`'s desktop margin to match the open drawer width (`lg:ml-64` instead of `lg:ml-20`).
**Rationale:** Gives operators a way back home from any page and fixes the overlap bug.
**Alternatives considered:** Keep drawer at `w-64` and reduce `main` margin only on open state (requires JS state coupling); fixed margin is simpler.

### Search + filters in Confirmation and Operation
**Decision:** Add a search input and status filter to both pages, mirroring `OrdersTable`'s existing filter set but scoped to each page's orders (pending for Confirmation, confirmed for Operation).
**Rationale:** User requested filters and search in both views.
**Alternatives considered:** Reuse `OrdersTable` wholesale (couples the two pages to the same component; defeats the split).

### Print-to-label in Operation
**Decision:** Add a "Print label" button per Operation card that opens `/print?t=<template>&id=<orderId>` for a single order.
**Rationale:** User requested print-to-label in Operation; uses the existing `/print` page and template selector pattern.
**Alternatives considered:** Add bulk print to Operation (needs multi-order print support which `/print` doesn't have yet); keep print only on `/` (contradicts user request).

## Risks / Trade-offs

[Dashboard counts may drift from Converty sync] → Counts are computed from the local store (JSON/Redis) which syncs via `/api/sync`; document that counts reflect last sync.
[Unused OrdersTable component] → Dead code after removal from `/`; acceptable during transition, revisit in a cleanup change.
[Print per card opens `/print` in same tab] → Consider `target="_blank"` or a print dialog to avoid navigation loss; decide at implementation.

## Migration Plan

1. Deploy dashboard at `/` alongside existing Confirmation and Operation (no routes removed).
2. Sidebar updated to link all three pages; existing deep links to `/confirmation` and `/operation` keep working.
3. Rollback: restore `OrdersTable` on `/`, revert sidebar to two items; Confirmation and Operation unaffected.

## Open Questions

None — all decisions are resolved. Implementation can proceed from the specs and design above.
