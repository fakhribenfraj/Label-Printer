# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) loads all orders and filters to status "confirmed" or "uploaded" for display in Section 1 (Products to Prepare) and Section 2 (OperationList via OperationCards). Each order carries `total.totalPrice` and `currencyCode` (default TND). The `money()` helper in `lib/label.ts` formats amounts per currency (TND → `65.000 DT`). No Overview summary currently exists on this page.

## Goals / Non-Goals

**Goals:**
- Show Total orders count for the showable pool (confirmed + uploaded) at the top of the Operation page
- Show Total price sum of `order.total.totalPrice` across the pool, formatted with `money()`
- Place the Overview section above Section 1, before the pick list

**Non-Goals:**
- Changing Section 1 (pick list) or Section 2 (order list) behavior
- Adding a separate "Confirmed" count beyond Total orders
- Changing the `consolidate-operation-actions` actions bar
- Backend/API changes or new dependencies

## Decisions

### Two stat cards: Total orders, Total price

**Rationale:** Matches the user's requested scope — count of all showable orders and their combined price. Keeps the strip minimal and scannable.

**Alternatives considered:** Three cards (adding a separate Confirmed count). Rejected — the user confirmed only two stats are needed.

### Format price with `money()`

**Rationale:** `money()` already handles TND (3 decimals + "DT") and other currencies, matching the project's existing label formatting. No new formatting code needed.

**Alternatives considered:** Custom `toFixed` + "DT" string. Rejected — duplicates logic and wouldn't handle non-TND stores.

### Placement above Section 1

**Rationale:** The Overview is a header-level summary; putting it above the pick list gives operators immediate context before they see what to prepare.

**Alternatives considered:** Below Section 1, or between Section 1 and Section 2. Less visible; the top of the page is the natural summary location.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| Orders missing `total` or `totalPrice` | Sum treats missing values as 0; `money(0)` renders `0.000 DT` |
| Price sum differs from label totals due to discounts/paid amounts | Overview sums raw `totalPrice` per order; label-level due amounts are a different concern |

## Migration Plan

Frontend-only change. No data migration, no API changes. Rollback by reverting the page edit and removing the spec delta.

## Open Questions

None.
