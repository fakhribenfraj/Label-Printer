# Proposal

## Why

The Operation page conflates "printed" (label printed for shipping) with "prepared" (operator finished picking/packing). Operators can mark an order prepared only one way (the table view's "Mark Prepared" button), and once marked, the order disappears from the page. There is no way to toggle prepared state from the cards view, no way to un-prepare an order, and the badge is read-only text rather than an interactive control. `printed` and `prepared` should be tracked as separate concepts.

## What Changes

- Add a separate local-only `prepared` boolean field to the order data model, alongside the existing `printed` field. `prepared` is preserved across Converty syncs like other local-only operator fields.
- `PATCH /api/orders/{id}` accepts `prepared` to toggle prepared state, guarded to confirmed/uploaded orders (same guard as `printed: true`).
- Operation page lists ALL confirmed/uploaded orders regardless of prepared state (removes the `!o.printed` filter so prepared orders remain visible and toggleable).
- Cards view: badge becomes icon-only using lucide-react (`CheckCircle` = prepared, `Circle` = not prepared), with an accessible label/tooltip. Double-tap on a card toggles prepared state optimistically with revert-on-error; single click on the order link still navigates to the order detail.
- Table view: unchanged (retains its existing Mark Prepared button and text badge).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: The requirement that Operation lists only not-prepared confirmed/uploaded orders changes. Operation now lists all confirmed/uploaded orders regardless of prepared state, since prepared state is a separate toggleable flag rather than a removal criterion.
- `order-fulfillment`: The requirement that marking an order prepared removes it from Operation changes. Prepared orders remain visible with a toggleable badge; prepared state becomes a separate two-way toggle rather than a one-way removal from the page.

## Impact

- `lib/converty.ts` — `ConvertyApiOrder` interface adds `prepared`; `LOCAL_ONLY_FIELDS` adds `"prepared"`; `updateOrderFields` accepts `prepared`.
- `app/api/orders/[id]/route.ts` — `PATCH` body type adds `prepared?: boolean`; new validation guard; passes `prepared` through to `updateOrderFields`.
- `app/operation/page.tsx` — filter removes `&& !o.printed`; maps `o.prepared` into `OperationOrder`.
- `components/OperationCards.tsx` — cards view icon-only badge, double-tap toggle with optimistic update and revert-on-error.
- Specs: `operation-view` and `order-fulfillment` receive delta spec files.
