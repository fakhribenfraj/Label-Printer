# Proposal

## Why

On the Operation page, marking an order as prepared updates the server-side data successfully, but the Prepared/Remaining count cards at the top of the page never change until the user manually refreshes. The counts are computed server-side in `page.tsx` and baked into the initial render, while `OperationCards.tsx` already tracks prepared state optimistically on the client.

## What Changes

- `components/OperationCards.tsx`: Compute `totalOrders`, `preparedCount`, and `unpreparedCount` from the `orders` prop and client-side `prepared` state, and render the stat strip itself. Counts update instantly when an order's prepared state changes.
- `app/(main)/operation/page.tsx`: Remove the server-side count computation and stat strip JSX; pass orders to `OperationCards` only.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a pure client-side implementation change — no spec-level behavior or requirement changes.

## Impact

- `components/OperationCards.tsx`: Adds stat strip rendering and client-side count computation.
- `app/(main)/operation/page.tsx`: Removes stat strip JSX and count computation.
- No API, dependency, or server changes.
