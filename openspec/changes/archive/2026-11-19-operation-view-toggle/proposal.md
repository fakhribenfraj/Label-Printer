# Proposal

## Why

The Operation page (`/operation`) shows confirmed orders as cards only, with no table alternative and no support for "uploaded" orders — orders that Converty has uploaded but the operator hasn't confirmed yet. Operators who need to print labels for uploaded orders must hunt through the home page or Confirmation instead. Adding a table/cards toggle (cards as default) and supporting the "uploaded" status in Operation keeps each order in exactly one workflow stage and lets operators print labels without confirming first.

## What Changes

- Add `"uploaded"` to `ALLOWED_STATUSES` in `lib/converty.ts`
- Allow `uploaded → prepared` transition and `printed: true` on uploaded orders in `app/api/orders/[id]/route.ts`
- Add a table/cards view toggle to `/operation`, defaulting to cards and persisting the choice
- Show "uploaded" orders in Operation alongside confirmed orders (filter: status in ["confirmed", "uploaded"] && !printed)
- Exclude "uploaded" orders from the Confirmation page so each order appears in one stage
- Keep home `OrdersTable` unchanged

## Capabilities

### New Capabilities

- `operation-view`: Covers Operation page behavior — view toggle (table/cards), uploaded order status support, and label printing from uploaded orders without requiring confirmation first.

### Modified Capabilities

- (none at project level — existing specs are `order-overview` and `ui-design-system`; this change introduces new behavior not covered by either)

## Impact

- `lib/converty.ts`: `"uploaded"` added to `ALLOWED_STATUSES`
- `app/api/orders/[id]/route.ts`: `VALID_TRANSITIONS` extended for `uploaded`; `printed: true` allowed when status is `uploaded`
- `app/operation/page.tsx`: view toggle + filter logic including "uploaded"
- `components/OperationCards.tsx`: table view variant added
- `app/confirmation/page.tsx`: `"uploaded"` excluded from the list
