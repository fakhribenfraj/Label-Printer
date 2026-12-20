# Tasks

## 1. Data layer

- [x] 1.1 Add `notes` field to `OperationOrder` interface in `app/operation/page.tsx` and map it from order data (`customer.note` or local `notes`). Verify the field appears in the mapped order object.

## 2. Badge component

- [x] 2.1 Create `components/ui/badge.tsx` with prepared/not-prepared variants using shared design tokens. Verify the component renders both states with correct colors.

## 3. Cards view redesign

- [x] 3.1 Rewrite the cards branch in `components/OperationCards.tsx` to render one product per line as `quantity x (joined options) name`. Verify each cart item renders on its own line.
- [x] 3.2 Add the prepared/not-prepared badge in the top-right of each card. Verify the badge shows the correct state based on `o.printed`.
- [x] 3.3 Show the order note once after the product list, skipped when empty. Verify the note appears when present and is absent when empty.
- [x] 3.4 Remove "Mark Prepared" and "Print label" from the card footer. Verify neither action renders in the cards view.

## 4. Verification

- [x] 4.1 Run type check / build and verify no TypeScript errors in changed files. Verify `npm run build` (or equivalent) succeeds.
- [x] 4.2 Confirm table view still renders "Mark Prepared" and "Print label" actions unchanged.
