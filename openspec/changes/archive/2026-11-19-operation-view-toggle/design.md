# Design

## Context

The Operation page (`app/operation/page.tsx`) currently shows confirmed orders (status "confirmed", not printed) as cards only via `OperationCards`. The home page (`app/page.tsx`) already uses `OrdersTable` with a table/cards toggle defaulting to table on desktop and cards on mobile. The PATCH route (`app/api/orders/[id]/route.ts`) validates status transitions via `VALID_TRANSITIONS` and requires `status === "confirmed"` before `printed: true` is allowed. `lib/converty.ts` defines `ALLOWED_STATUSES` without "uploaded", though 26 orders in `data/orders.json` already carry that Converty-sourced status. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Operation page shows confirmed and uploaded orders that are not yet prepared
- Operation page offers table and cards views, cards as default
- View choice persists across page reloads (localStorage)
- Uploaded orders can be marked prepared (status transition + printed flag)
- Uploaded orders excluded from Confirmation page

**Non-Goals:**
- Changing the home `OrdersTable` behavior
- Role-based access control
- Label printing flow changes beyond the Operation page

## Decisions

### View toggle on Operation page

**Decision:** Add a table/cards toggle button group to `/operation`, defaulting to cards, with persistence via localStorage keyed on the page route.
**Rationale:** Cards are the existing default experience on Operation and match mobile-first operation work. localStorage is simpler than React context and persists across navigation and refresh.
**Alternatives considered:** URL query param (sharable but leaks UI preference into URLs); React context only (lost on refresh).

### Table view reuses OperationCards data

**Decision:** The table view renders the same `OperationOrder[]` data as cards, with columns: ref, name, products, status, prepared badge, and actions (mark prepared / print label).
**Rationale:** Avoids duplicating data transformation logic; keeps both views in sync.
**Alternatives considered:** Separate `OperationTable` component (more files to maintain).

### "uploaded" added to ALLOWED_STATUSES

**Decision:** Add `"uploaded"` to `ALLOWED_STATUSES` in `lib/converty.ts`.
**Rationale:** "uploaded" already exists in synced data but is not allowed locally, blocking the PATCH route from accepting it.
**Alternatives considered:** Filter uploaded orders out at the UI level only (they'd still be unprintable via the API).

### VALID_TRANSITIONS extended for uploaded

**Decision:** Add `uploaded: ["prepared"]` to `VALID_TRANSITIONS` and allow `printed: true` when `existing.status === "uploaded"`.
**Rationale:** An uploaded order is ready to print/prepare without needing confirmation first, matching the operator's workflow.
**Alternatives considered:** Requiring confirmation before preparing uploaded orders (adds an unnecessary step for already-uploaded orders).

### Confirmation excludes "uploaded"

**Decision:** Filter out `status === "uploaded"` from the Confirmation page list.
**Rationale:** Each order should appear in exactly one workflow stage; uploaded orders belong in Operation for printing.
**Alternatives considered:** Showing uploaded orders in both Confirmation and Operation (duplicates workflow, confusing).

## Risks / Trade-offs

- [Uploaded orders bypass confirmation] → Mark-prepared on an uploaded order skips the review stage; acceptable because uploaded orders have already been reviewed/converted by Converty.
- [localStorage view preference not synced across devices] → Single-operator app; acceptable limitation.
- [Status drift between Converty sync and local "uploaded"] → `status` is a LOCAL_ONLY_FIELD preserved across syncs, so local transitions survive Converty updates.

## Migration Plan

1. Deploy the new Operation page with toggle alongside existing pages (no route removal).
2. The PATCH route writes to the same local JSON/Redis store; no data migration needed.
3. Rollback: remove the toggle and revert `ALLOWED_STATUSES` / `VALID_TRANSITIONS`; existing pages continue unchanged.

## Open Questions

None — all decisions are resolved.
