# Design

## Context

The app is a Next.js 16 App Router site that syncs Converty orders into local JSON (or Redis in prod). A single page (`app/page.tsx`) renders `OrdersTable`, which toggles between a table view and a card view. Local-only fields (`printed`, `status`, `notes`, `deliveryHandoverDate`) survive Converty syncs. There is no `"confirmed"` status yet; `ALLOWED_STATUSES` is `["abandoned", "pending", "attempt", "rescheduled"]`. One user flips between confirmation and operation roles. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A collapsible drawer sidebar with two pages: Confirmation and Operation
- Confirmation page: mobile-friendly table showing name, phone, address, products, amount; confirm action moves order to confirmed
- Operation page: mobile-first cards showing name and products to prepare; mark-prepared action
- A PATCH API route to update order `status` and `printed`
- Order lifecycle: pending → confirmed → prepared

**Non-Goals:**
- Role-based access control (one user handles both pages)
- Label printing changes (existing `/print` flow unchanged)
- Reordering the existing `OrdersTable` home page (it remains for general order management)

## Decisions

### Collapsible drawer for navigation
**Decision:** Use a collapsible drawer sidebar rather than top tabs or a bottom nav bar.
**Rationale:** The user requested a drawer sidebar. On mobile it collapses into a toggle button; on desktop it stays open as a narrow rail.
**Alternatives considered:** Bottom tab bar (good for mobile but the user asked for a drawer); top tabs (less visible on mobile).

### UI component library: shadcn/ui (Radix UI)
**Decision:** Build pages using shadcn/ui components (Drawer, Sheet, Table, Card, Button, Dialog) on top of the project's existing Radix UI primitives + Tailwind CSS.
**Rationale:** The project already depends on `@radix-ui/*` packages and Tailwind CSS 4, and has an empty `components/ui/` directory — the conventional home for shadcn/ui. shadcn provides accessible, mobile-first primitives that match the drawer/table/card needs without adding a heavy component library.
**Alternatives considered:** Plain HTML/Tailwind (more bespoke accessibility work); a full component library like MUI or Chakra (heavier than needed, conflicts with Radix).

### Table on Confirmation, cards on Operation
**Decision:** Confirmation uses a table (dense, scannable for review: name, phone, address, products, amount). Operation uses cards (easy to read on mobile, focused: name, products to prepare).
**Rationale:** Confirmation benefits from columnar comparison across many orders. Operation benefits from large, tappable cards showing what to pack.
**Alternatives considered:** Table on both (hard to read product lists on mobile); cards on both (hard to compare many orders at once during confirmation).

### Status lifecycle pending → confirmed → prepared
**Decision:** Add `"confirmed"` to `ALLOWED_STATUSES`. Confirmation sets `status: "confirmed"`. Mark-prepared sets `printed: true` (existing field) and transitions toward prepared.
**Rationale:** Reuses the existing `printed` local-only field and `updateOrderFields` helper rather than inventing a new `prepared` field.
**Alternatives considered:** Adding a separate `prepared` boolean (more schema churn); using `status` alone for both steps (less aligned with existing `printed` semantics).

### PATCH /api/orders/[id]
**Decision:** New API route at `app/api/orders/[id]/route.ts` accepting `{ status?, printed? }`.
**Rationale:** The `[id]` directory exists but is empty; Next.js App Router route convention fits naturally with existing `/api/sync` and `/api/auth` patterns.
**Alternatives considered:** Adding an action to the existing `OrdersTable` page (would couple UI and API); using a Server Action (API route is simpler to test and fits existing route pattern).

## Risks / Trade-offs

[Mobile drawer toggle state persistence] → The drawer open/closed state should persist across page navigation; use localStorage or a React context so the user's preference isn't lost on refresh.
[Status transitions bypassing UI] → Direct API calls could skip confirmation; the PATCH route should validate that a pending order cannot jump to prepared without confirmation.
[Card readability on small screens] → Operation cards must stay readable on phones; use large font sizes, clear spacing, and avoid cramming too many fields.

## Migration Plan

1. Deploy the new drawer shell and pages alongside the existing home page (no route removal).
2. The PATCH route writes to the same local JSON/Redis store used by `updateOrderFields`, so no data migration is needed.
3. Rollback: remove the new pages and drawer; the existing `OrdersTable` continues to work unchanged.

## Open Questions

None — all decisions are resolved. Implementation can proceed from the specs and design above.
