# Proposal

## Why

The Operation page shows confirmed and uploaded orders but has no at-a-glance summary. Operators must scan the whole list to gauge workload. Adding an Overview stat strip at the top gives immediate visibility into how many orders need picking and their combined value before diving into the list.

## What Changes

- Add an Overview section at the top of the Operation page (`app/(main)/operation/page.tsx`), above Section 1 (Products to Prepare), showing two stat cards:
  - Total orders: count of all showable orders (status "confirmed" or "uploaded")
  - Total price: sum of `order.total.totalPrice` across the showable pool, formatted with the existing `money()` helper
- Add a requirement to `openspec/specs/operation-view/spec.md` capturing the Overview section: order count and price sum over the confirmed + uploaded pool

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: Adds an Overview requirement — the Operation page displays a Total orders count and a Total price sum over the showable set (confirmed + uploaded orders), with price formatted via `money()`.

## Impact

- `app/(main)/operation/page.tsx` — new Overview section rendering above Section 1
- `openspec/specs/operation-view/spec.md` — new requirement for the Overview section
