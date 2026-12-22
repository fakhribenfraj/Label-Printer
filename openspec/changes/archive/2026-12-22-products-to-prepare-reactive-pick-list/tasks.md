# Tasks

## 1. Shared aggregation utility

- [x] 1.1 Create `lib/pick-list.ts` with a pure function that groups cart items by name+options, sums quantities across all uploaded orders, and splits each combo into total/prepared/unprepared counts — verify by importing it in a Node script and checking the output shape matches `{ name, options, total, prepared, unprepared }`

## 2. Client state wrapper

- [x] 2.1 Create `components/OperationManager.tsx` — a client component that receives initial orders as props, owns `prepared` state and a `togglePrepared` PATCH function, and renders both Section 1 and Section 2 — verify it renders without crashing and passes prepared state + togglePrepared to children

## 3. Reactive pick list (Section 1)

- [x] 3.1 Create `components/PickListTable.tsx` — a client component that computes the aggregate from `pick-list.ts`, renders each item as 2 rows (name|options, then numbers|empty) with total black / prepared green / unprepared red, shows price in gray in options cell when no options, and shows "No products to prepare yet" only at zero uploaded orders — verify the table renders with correct row structure and colors

## 4. Refactor order cards (Section 2)

- [x] 4.1 Refactor `components/OperationCards.tsx` to receive `prepared` and `togglePrepared` as props instead of managing its own internal state — verify orders still toggle prepared correctly and Section 1's counts update immediately when Section 2 marks an order

## 5. Wire up server page

- [x] 5.1 Update `app/(main)/operation/page.tsx` to load orders and render `<OperationManager initialOrders={orders}>` instead of building `pickList` server-side — verify the page loads with both sections and marking an order prepared updates the pick list without a reload

## 6. Verification

- [x] 6.1 Run TypeScript type check (`tsc --noEmit`) and confirm no errors in the changed files
- [x] 6.2 Manually verify end-to-end: mark an order prepared in Section 2 and confirm Section 1's prepared/unprepared counts update immediately without page reload; mark unprepared and confirm counts revert

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
