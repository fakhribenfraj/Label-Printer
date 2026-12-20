# Proposal

## Why

The Operation page crams search, view toggle, label-size select, and print into a single flat toolbar with no section separation. Operators lack bulk prepare/unprepare actions, and the label-size select has only one option making it dead UI. Splitting into an overview section and a "rest" section with grouped controls improves scannability and reduces accidental actions.

## What Changes

- Split Operation page into two sections: **Operation Overview** (static card, placeholder content) and **The Rest** (controls + list)
- Group controls inside "The Rest": Search + Table/Cards toggle in one toolbar row
- Add **Actions group** visible only when ≥1 item is selected: Print labels, Mark prepared, Mark unprepared (bulk)
- Remove label-size `<select>`; print always uses the default template silently
- Keep existing per-row "Mark Prepared" (table) and double-tap (cards) controls unchanged

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: Adds bulk mark-prepared and mark-unprepared actions for selected orders; changes print to always use default template (label-size select removed); introduces two-section layout on the Operation page. These are spec-level behavior changes.

## Impact

- `app/operation/page.tsx` — wraps output in two sections
- `components/OperationCards.tsx` — restructures toolbar, removes label-size select, adds conditional actions group
- `openspec/specs/operation-view/spec.md` — requirements may need a delta for bulk actions and default-template print
