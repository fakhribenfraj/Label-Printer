# Proposal

## Why

On the Operation page, when one or more orders are selected, the actions bar shows three buttons side-by-side: Print, Mark prepared, and Mark unprepared. As more bulk actions are added, this row will keep growing and crowd the toolbar. Consolidating the secondary actions behind a "more actions" menu keeps the bar focused on the primary action (Print) while still exposing everything else on demand, and adds a selected-item count so operators can see at a glance how many orders are affected.

## What Changes

- In `OperationCards.tsx`, replace the three-button actions row with:
  - A selected-item count (e.g., "3 selected")
  - The Print button (primary, stays prominent)
  - A 3-dots trigger button that opens a dropdown menu containing Mark prepared and Mark unprepared
- Add `@radix-ui/react-dropdown-menu` dependency for an accessible menu (keyboard navigation, escape-to-close, click-outside-to-close), consistent with the project's existing use of Radix primitives
- Add a requirement to the `operation-view` spec capturing the consolidated actions bar: selected-item count, print button, and a more-actions menu holding the remaining bulk actions

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: The actions bar now shows a selected-item count, a print button, and a 3-dots menu containing the remaining bulk actions (Mark prepared, Mark unprepared) instead of three always-visible buttons. Print remains the primary, always-visible action.

## Impact

- `components/OperationCards.tsx` — actions bar layout and interaction
- `package.json` — new `@radix-ui/react-dropdown-menu` dependency
- `openspec/specs/operation-view/spec.md` — new requirement for the consolidated actions bar presentation
