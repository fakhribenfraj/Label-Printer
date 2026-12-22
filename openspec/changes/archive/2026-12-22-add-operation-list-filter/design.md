# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) renders `OperationCards` (`components/OperationCards.tsx`), which displays uploaded orders in cards or table view. `OperationCards` already computes `preparedCount` and `unpreparedCount` per order and renders a toolbar with search, view toggle, select-all, and an actions bar (Print + 3-dots menu with Mark prepared/unprepared). Native HTML `<select>` elements are already used elsewhere in the project (`OrdersTable`, `ConfirmationTable`), so no new UI dependency is needed.

## Goals / Non-Goals

**Goals:**
- Add a `Filter: all | prepared | unprepared` select to the OperationCards toolbar, alongside search
- Apply the filter to the operation list rendering (cards and table views)
- Combine filter with search (both apply; AND logic)
- Leave the pick list (Section 1) and overview stats (Total / Prepared / Remaining) showing the full uploaded set
- Reset filter to "all" on page reload (no persistence)

**Non-Goals:**
- Filtering the pick list (Section 1)
- Persisting the filter selection across reloads
- Changing the overview stat counts based on the filter
- Adding new bulk actions or changing print behavior
- Backend/API changes

## Decisions

### Native `<select>` element

**Rationale:** `OrdersTable` and `ConfirmationTable` already use native `<select>` for status filtering, so this stays consistent with existing patterns and avoids adding a Radix Select dependency.

**Alternatives considered:** Radix Select — heavier, requires new dependency, inconsistent with the two existing native selects on related pages.

### Filter state lives in OperationCards

**Rationale:** The filter only affects Section 2 (operation list), so component-local state in `OperationCards` is sufficient. No need to lift state to `OperationManager` or the page.

**Alternatives considered:** Lifting to `OperationManager` — unnecessary complexity since Section 1 is intentionally unfiltered.

### Filter applied to the already-filtered order list

**Rationale:** The `orders` prop is already filtered to `status === "uploaded"` by the page. The prepared/unprepared filter narrows that list further before rendering cards/table. Search then narrows the already-prepared-filtered list.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Empty state when filter + search yield no orders | Existing "No orders to prepare." message still applies; acceptable |
| Filter resets on reload may surprise users | Deliberate per confirmed scope; operator can re-select quickly |
| Filter + search both apply could hide all results unintentionally | Both are explicit user actions; results being empty is a valid outcome |

## Migration Plan

Frontend-only change. No data migration, no API changes, no rollback needed beyond reverting the component.

## Open Questions

None — all decisions resolved in exploration.
