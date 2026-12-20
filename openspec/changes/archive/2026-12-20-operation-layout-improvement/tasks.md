# Tasks

## 1. Page structure

- [x] 1.1 Wrap Operation page output in two sections: Operation Overview (static card) above, then OperationCards below; verify both sections render on the page
- [x] 1.2 Add static placeholder content card for Operation Overview section; verify placeholder text appears above the order list

## 2. OperationCards toolbar restructuring

- [x] 2.1 Split toolbar into Search group + Table/Cards toggle group; verify search filtering and view toggle still work
- [x] 2.2 Remove label-size `<select>` from toolbar; verify it no longer appears
- [x] 2.3 Change print to always use default template id silently; verify print opens `/print?t=<default>&ids=<csv>` without a template selector

## 3. Conditional Actions group

- [x] 3.1 Add Actions group rendered only when `sel.size > 0` with Print labels button; verify it hides when nothing is selected
- [x] 3.2 Add Mark prepared bulk button that PATCHes `{ prepared: true }` for all selected orders; verify selected orders transition to prepared
- [x] 3.3 Add Mark unprepared bulk button that PATCHes `{ prepared: false }` for all selected orders; verify selected orders transition to not prepared
- [x] 3.4 Verify Actions group hides when selection is cleared to zero

## 4. Verification

- [x] 4.1 Run typecheck/build; verify no errors
- [x] 4.2 Verify per-row Mark Prepared (table) and double-tap (cards) still work alongside new bulk actions
