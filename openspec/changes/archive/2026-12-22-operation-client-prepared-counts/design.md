# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) computes `totalOrders`, `preparedCount`, and `unpreparedCount` server-side from `load("orders", {})` and renders them as static stat cards. `OperationCards.tsx` already tracks `prepared` state optimistically on the client (`useState` per order ID), but the count cards are computed once on the server and never re-fetched after a prepared-state change.

See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Prepared/Remaining count cards update instantly when an order's prepared state changes
- No manual refresh required
- Preserve all existing optimistic update behavior in `OperationCards.tsx`
- No server, API, or dependency changes

**Non-Goals:**
- Moving count computation back to the server
- Full page reload (`location.reload()`)
- New dependencies
- Changes to `OperationCards` card rendering beyond adding the stat strip

## Decisions

### Compute counts client-side in `OperationCards.tsx` instead of server-side in `page.tsx`

**Why:** `OperationCards` already has client-side `prepared` state that reflects optimistic updates. Computing counts from `orders` + `prepared` state keeps counts in sync with the UI without a round-trip to the server.

**Alternatives considered:**
- `router.refresh()` after each toggle — rejected: causes full page data re-fetch, loses client state, and is slower than pure client computation
- Shared context between page and cards — rejected: over-engineering; `OperationCards` already receives `orders` as a prop and can compute counts locally

### Move stat strip JSX from `page.tsx` to `OperationCards.tsx`

**Why:** The stat strip logically belongs with the cards it describes. `OperationCards` is already client-side and receives all order data, so it can render both the counts and the cards in one place.

## Risks / Trade-offs

[Count strip moves from page header to cards component] → Acceptable; visual position can be adjusted with CSS if needed

[Counts depend on `prepared` client state staying in sync with server] → Acceptable; optimistic updates already handle this, with revert on failure

[If orders prop changes (e.g., re-sync), counts recompute automatically] → This is a benefit, not a risk

## Migration Plan

None required. Pure client-side component change.

## Open Questions

None.
