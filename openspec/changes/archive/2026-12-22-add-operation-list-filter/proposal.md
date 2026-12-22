# Proposal

## Why

On the Operation page, operators can mark orders prepared or unprepared one at a time or in bulk, but there is no way to narrow the order list to just prepared or just unprepared orders. As order volume grows, finding the remaining unprepared orders requires scanning the full list or toggling prepared states back and forth. Adding a prepared/unprepared filter lets operators focus on the subset they care about without disturbing the pick list or overview stats.

## What Changes

- Add a `Filter: all | prepared | unprepared` select to the Operation page toolbar (Section 2 / `OperationCards`), alongside the existing search input and view toggle
- Apply the filter to the operation list rendering (cards and table views) in `OperationCards.tsx`
- Keep the filter combined with search (both apply; AND logic)
- Leave the pick list (Section 1) unfiltered — it still aggregates across all uploaded orders
- Leave the overview stat strip (Total / Prepared / Remaining) showing the full uploaded set
- No persistence — the filter resets to "all" on page reload
- No backend or API changes

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: The operation list gains a prepared/unprepared filter so operators can show all, prepared-only, or unprepared-only orders. This changes what is displayed on the Operation page but does not alter ordering, printing, or pick-list behavior.

## Impact

- `components/OperationCards.tsx` — filter state, select element, and filtered list rendering
- `openspec/specs/operation-view/spec.md` — new requirement capturing the prepared/unprepared filter on the operation list
