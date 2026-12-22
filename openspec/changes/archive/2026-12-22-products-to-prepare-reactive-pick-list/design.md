# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) is a server component that builds a `pickList` at request time, aggregating cart items only across non-prepared orders (line 69: `if (o.prepared) return`). Section 2 (`components/OperationCards.tsx`) is a client component with its own prepared-state and optimistic updates, but no reload — so marking an order prepared updates Section 2 instantly while Section 1 goes stale until a full page reload. The project's table primitives live in `components/ui/table.tsx` and are used by `ConfirmationTable.tsx` and `OperationCards.tsx`. Orders are stored via `lib/store.ts` (local JSON files in dev, Redis in production) and mutated through `PATCH /api/orders/{id}`.

## Goals / Non-Goals

**Goals:**
- Pick list aggregates across all uploaded orders (including prepared ones), showing total/prepared/unprepared quantities per product+options combo
- Counts update immediately when any order's prepared state changes — no full page reload
- Each item renders as 2 rows: row 1 = name | options, row 2 = three numbers under name, options cell empty
- Numbers styled without labels: total black, prepared green, unprepared red
- Empty state ("No products to prepare") only when zero uploaded orders
- When a product row has no selected options, show the product price in gray in row 1's options cell

**Non-Goals:**
- Changing the OrdersTable component (different page, out of scope)
- Adding new bulk actions beyond Mark prepared / Mark unprepared
- Changing print behavior or template selection
- Backend/API changes beyond existing PATCH endpoint

## Decisions

### Shared client wrapper owns prepared state

**Decision:** Lift prepared state into a new client component (`OperationManager`) that both Section 1 and Section 2 consume.

**Rationale:** A single source of truth for prepared flags means marking an order prepared in Section 2 immediately updates Section 1's counts without a reload. This matches the project's existing pattern of client-side optimistic updates in `OperationCards`.

**Alternatives considered:**
- Server-rendered pick list + `location.reload()` on mark-prepared: simplest but jarring UX (full reload on every mark)
- Event bus between `OperationCards` and a client pick list: more complexity than needed; shared wrapper is cleaner

### Client-reactive aggregation utility

**Decision:** Extract aggregation logic (group by name+options, sum quantities, split by prepared flag) into `lib/pick-list.ts` and run it client-side whenever prepared state changes.

**Rationale:** Keeps aggregation pure and testable; both initial render and updates use the same function.

**Alternatives considered:** Recompute on server and push via SSE/WebSocket — overkill for a single-operator local tool.

### Number styling

**Decision:** Row 2 shows three numbers under the name column with no labels; total in black, prepared in green (`text-green-700`), unprepared in red (`text-red-700`); options cell empty on row 2. Row 1 options cell shows the product price in gray when no options.

**Rationale:** Matches the project's existing color conventions (green badges for prepared, red for unprepared) and the user's request for label-free numbers.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Duplicated aggregation logic between initial server render and client updates | Use the same `lib/pick-list.ts` utility for both; server renders initial HTML, client takes over on hydration |
| Stale client state if PATCH fails | Revert optimistic update on error (existing pattern in `OperationCards`) |
| Race conditions when marking multiple orders prepared rapidly | Batch PATCH calls; recompute aggregate after all settle |
| Options cell empty on row 2 may look incomplete | Intentional per spec; numbers column is the focus |

## Migration Plan

Frontend-only change. No data migration, no API changes, no rollback needed beyond reverting the component and utility files.

## Open Questions

None.
