# Proposal

## Why

The Operation page's cards view dumps all products into a single comma-joined string, making multi-item orders hard to scan at a glance. Operators also lack a clear prepared-state indicator on cards, and the "Mark Prepared" / "Print label" footer actions compete for attention on a view meant for packing. This redesign makes the cards view a clean, scannable packing list while keeping actions in the table view.

## What Changes

- **Cards view**: render each product on its own line as `quantity x (selectedOptionsPerItem joined) name`, replacing the comma-joined string.
- **Cards view**: show the order note once, below the product list (skipped when empty).
- **Cards view**: add a prepared/not-prepared badge in the top-right corner (indicator only; does not toggle `printed`).
- **Cards view**: remove the "Mark Prepared" button and "Print label" link from the card footer.
- **Table view**: unchanged — retains "Mark Prepared" and "Print label" actions.
- No spec-level behavior requirements change; this is a presentation/UX redesign within the existing `operation-view` capability.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. No `operation-view` requirement changes; only presentation and layout of the cards view change.

## Impact

- `app/operation/page.tsx` — maps order-level `notes` into the `OperationOrder` type.
- `components/OperationCards.tsx` — cards view layout (per-product lines, order note, badge, footer actions removed).
- New badge component for prepared state indicator.
- Existing specs (`operation-view`, `order-fulfillment`) remain valid; no requirement deltas.
