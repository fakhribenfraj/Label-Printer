# Proposal

## Why

The Operation page's Section 1 ("Operation Overview") is a static placeholder card with no useful content, while operators need a quick-glance pick list of products to prepare across all non-prepared orders. Section 2's toolbar and actions are not sticky, so they scroll out of view when scanning long order lists, and there is no fast way to jump from the overview to the order list.

## What Changes

- Replace the "Operation Overview" placeholder in Section 1 with an aggregated "Products to Prepare" pick list: product quantities summed by product name + selected options across all confirmed/uploaded orders not yet marked prepared.
- Add a button at the bottom of Section 1 that scrolls directly down to Section 2 (the order list).
- Make Section 2's header (search, view toggle, select all) and actions group (print, mark prepared/unprepared) sticky while scrolling, keeping only the order list scrollable.
- Section 2's order list content and behavior remain unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `operation-view`: Section 1 ("Operation Overview") replaced with an aggregated products-to-prepare pick list; scroll-to-section-2 button added; Section 2 header and actions become sticky while the list scrolls. These are spec-level behavior changes to what the Operation page displays.
- `order-fulfillment`: The "Operation page displays products to prepare" requirement now includes an aggregated pick list grouped by product + selected options, summed across non-prepared confirmed/uploaded orders, in addition to per-order product display.

## Impact

- `app/(main)/operation/page.tsx` — Section 1 becomes the aggregated pick list + scroll button; Section 2 gains sticky header/controls layout
- `openspec/specs/operation-view/spec.md` — delta spec for Section 1 behavior change and sticky layout
- `openspec/specs/order-fulfillment/spec.md` — delta spec for aggregated products-to-prepare behavior
