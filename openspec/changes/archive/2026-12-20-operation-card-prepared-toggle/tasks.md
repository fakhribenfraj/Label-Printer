# Tasks

## 1. Data layer

- [x] 1.1 Add `prepared?: boolean | null` to `ConvertyApiOrder` interface in `lib/converty.ts` and verify the field is present on the type.
- [x] 1.2 Add `"prepared"` to `LOCAL_ONLY_FIELDS` in `lib/converty.ts` so the field survives Converty syncs.
- [x] 1.3 Extend `updateOrderFields`'s `Pick` type in `lib/converty.ts` to include `"prepared"` and verify it accepts the field.

## 2. API

- [x] 2.1 Add `prepared?: boolean` to the `PATCH` body type in `app/api/orders/[id]/route.ts`.
- [x] 2.2 Add validation guard so `prepared: true` requires status `confirmed` or `uploaded` (same guard as `printed: true`).
- [x] 2.3 Pass `prepared` through to `updateOrderFields(id, { status, printed, prepared })` and verify the field is persisted.

## 3. Operation page

- [x] 3.1 Remove `&& !o.printed` from the order filter in `app/operation/page.tsx` so all confirmed/uploaded orders appear regardless of prepared state.
- [x] 3.2 Add `prepared: !!o.prepared` to the mapped `OperationOrder` and add `prepared: boolean` to the interface.
- [x] 3.3 Verify the page lists confirmed/uploaded orders whether or not they are prepared.

## 4. Cards view

- [x] 4.1 Replace the text badge ("Prepared"/"Not prepared") with an icon-only lucide-react badge (`CheckCircle` = prepared, `Circle` = not prepared) in `components/OperationCards.tsx`.
- [x] 4.2 Add `aria-label` / title ("Prepared" / "Not prepared") to the badge for accessibility.
- [x] 4.3 Add `touch-action: manipulation` to the card container to suppress mobile double-tap zoom.
- [x] 4.4 Implement double-tap toggle on the card with optimistic UI flip, `PATCH /api/orders/{id} { prepared }`, revert-on-error, and alert on failure.
- [x] 4.5 Verify single click on the order link still navigates to `/orders/:id` and double-tap toggles prepared state.

## 5. Verification

- [x] 5.1 Run type check / build and verify no TypeScript errors in changed files.
- [x] 5.2 Confirm table view still renders "Mark Prepared" and text badge unchanged.
