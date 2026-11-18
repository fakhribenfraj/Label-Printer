# Tasks

## 1. Data layer: allow "uploaded" status

- [x] 1.1 Add "uploaded" to ALLOWED_STATUSES in lib/converty.ts and verify it is included in the allowed statuses list
- [x] 1.2 Add uploaded → prepared to VALID_TRANSITIONS and allow printed: true when status is "uploaded" in app/api/orders/[id]/route.ts, verifying the PATCH route accepts uploaded orders

## 2. Operation page: table/cards toggle and expanded filter

- [x] 2.1 Update app/operation/page.tsx to filter orders with status in ["confirmed", "uploaded"] that are not printed, verifying uploaded orders appear alongside confirmed ones
- [x] 2.2 Add table/cards view toggle to the Operation page defaulting to cards and persisting the choice via localStorage, verifying cards show on load and the choice survives reload
- [x] 2.3 Add table view rendering to components/OperationCards.tsx showing ref, name, products, status, prepared badge, and actions, verifying both layouts render the same order data

## 3. Confirmation page: exclude "uploaded" orders

- [x] 3.1 Filter out status "uploaded" orders from the Confirmation page list in app/confirmation/page.tsx, verifying uploaded orders no longer appear there

## 4. End-to-end verification

- [x] 4.1 Verify an uploaded order can be marked prepared through the full flow (PATCH → status transitions to prepared → order leaves Operation list), verifying no regression for confirmed orders

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
