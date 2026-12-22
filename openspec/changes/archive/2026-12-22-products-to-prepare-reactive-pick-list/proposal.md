# Proposal

## Why

The "Products to Prepare" pick list on the Operation page currently aggregates product quantities only across non-prepared orders and reloads the page to reflect any change in prepared state. Operators want to see total, prepared, and unprepared quantities per product across all uploaded orders — including prepared ones — with counts that update immediately when an order is marked prepared or unprepared, without a full page reload.

## What Changes

- Convert Section 1 ("Products to Prepare") from a server-rendered table to a client-reactive component that recomputes its aggregate when any order's prepared state changes.
- Aggregate across all uploaded orders (including prepared ones), splitting each product+options combo into total quantity, prepared quantity, and unprepared quantity.
- Render each item as 2 rows: row 1 shows name | options, row 2 shows the three numbers under the name column with the options cell empty.
- Style numbers without labels: total in black, prepared in green, unprepared in red.
- Show the empty state ("No products to prepare") only when there are zero uploaded orders.
- When a product row has no selected options, show the product price in gray in the options cell of row 1.
- Lift prepared state into a shared client wrapper so both Section 1 (pick list) and Section 2 (order cards/table) react from a single source of truth; marking an order prepared in Section 2 updates Section 1's counts immediately.
- Update the `operation-view` spec requirement to reflect the new aggregation scope and per-product prepared/unprepared counts.

## Capabilities

### New Capabilities

None — this change introduces no new system capability.

### Modified Capabilities

- `operation-view`: The pick list requirement changes — aggregation now spans all uploaded orders (including prepared ones), each product shows total/prepared/unprepared quantities, and the section is client-reactive rather than server-rendered. Empty state shows only at zero uploaded orders.

## Impact

- `app/(main)/operation/page.tsx` — Section 1 markup, delegates to client wrapper
- `components/OperationManager.tsx` — new shared client wrapper owning prepared state + togglePrepared PATCH
- `components/PickListTable.tsx` — new client-reactive Section 1 component
- `components/OperationCards.tsx` — refactored to receive prepared state + togglePrepared as props
- `lib/pick-list.ts` — new shared aggregation utility
- `openspec/specs/operation-view/spec.md` — requirement delta for pick list scope and counts
