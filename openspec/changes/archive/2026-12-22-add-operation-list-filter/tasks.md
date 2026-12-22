# Tasks

## 1. Filter state and UI

- [x] 1.1 Add filter state (`all | prepared | unprepared`) to OperationCards and render a `<select>` in the toolbar next to search — verify: select element appears in the toolbar with all three options
- [x] 1.2 Apply the prepared/unprepared filter to the order list before rendering cards and table views — verify: selecting "prepared" shows only prepared orders; selecting "unprepared" shows only unprepared orders
- [x] 1.3 Verify filter combines with search (AND logic) — verify: prepared filter plus search text shows only prepared orders matching the search

## 2. Scope boundaries

- [x] 2.1 Confirm pick list (Section 1) is unaffected by the filter — verify: pick list still aggregates all uploaded orders regardless of filter selection
- [x] 2.2 Confirm overview stats (Total / Prepared / Remaining) show the full uploaded set regardless of filter — verify: stat counts do not change when the filter changes
- [x] 2.3 Confirm filter resets to "all" on page reload (no persistence) — verify: after reload, filter selection returns to "all"

## 3. Verification

- [x] 3.1 Run `npm run build` — verify: build completes with no TypeScript or build errors

## Workflow follow-up

- Run `/opsx-propose` to move this change from planning to implementation-ready state.
- Run `/opsx-apply` to implement the change once tasks exist.
