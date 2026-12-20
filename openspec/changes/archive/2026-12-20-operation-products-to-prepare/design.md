# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) currently renders two sections: Section 1 ("Operation Overview") is a static placeholder card; Section 2 is the `OperationCards` component with a toolbar (search, table/cards toggle, select all) and an actions group (print, mark prepared, mark unprepared). Orders are loaded from a local store via `lib/store.ts`. Each order's cart items already parse to `{ quantity, name, options }` in `OperationCards.tsx`. The `order-fulfillment` spec requires the Operation page to display products to prepare per order; the `operation-view` spec governs what appears on the Operation page. No project context constraints are defined in `openspec/config.yaml`.

## Goals / Non-Goals

**Goals:**
- Replace the Section 1 placeholder with an aggregated products-to-prepare pick list grouped by product name + selected options, summed across non-prepared confirmed/uploaded orders.
- Add a scroll-to-Section-2 button at the bottom of Section 1.
- Make Section 2's header and actions sticky while scrolling; only the order list scrolls.
- Keep Section 2's order list content and behavior unchanged.

**Non-Goals:**
- Changing the order lifecycle or status transitions (pending → confirmed → prepared).
- Adding persistence or server-side aggregation; aggregation is computed client-side from the existing store.
- Modifying Confirmation or Print pages.

## Decisions

**Aggregate client-side from the store, not server-side.**
- Rationale: Orders are already loaded client-side via `load("orders", {})`. Computing the aggregate in the page avoids adding an API endpoint or changing the data store.
- Alternative considered: A dedicated API endpoint that returns pre-aggregated product quantities. Rejected — adds server complexity for a read-only view of data already available client-side.

**Group by product name + selected options, sum quantities.**
- Rationale: Operators need to know how many of each product-plus-variant to pick. Grouping by name alone would conflate different option combinations (e.g., "Product 1 (opt1, opt2)" vs "Product 1 (opt3)").
- Alternative considered: Group by product name only. Rejected — loses option detail needed for accurate picking.

**Exclude prepared orders from the aggregate.**
- Rationale: Prepared orders have already been picked; including them would overstate pick quantities.
- Alternative considered: Include all confirmed/uploaded orders regardless of prepared state. Rejected — prepared orders don't need re-picking.

**Sticky header/actions via CSS `position: sticky` on Section 2's toolbar and actions bar.**
- Rationale: Keeps controls visible while scrolling long order lists without JavaScript scroll listeners.
- Alternative considered: Fixed positioning with JS scroll handling. Rejected — more complex, brittle with varying viewport sizes.

**Scroll button placed at bottom of Section 1.**
- Rationale: After reviewing the aggregate pick list, the operator's next step is to pick orders; the button provides direct navigation to Section 2.

## Risks / Trade-offs

[Large carts] → Aggregating many orders' cart items client-side is O(n) per render; for very large order sets this could cause re-render cost. Mitigation: memoize the aggregate; only non-prepared orders are included, which typically shrinks over time.

[Sticky + scroll interaction] → `position: sticky` on Section 2's header requires Section 2 to be a scroll container or the page to scroll past it. Mitigation: wrap Section 2's list in a scrollable container with fixed height, or accept that sticky works relative to the viewport once Section 2 enters it.

[Options parsing] → `selectedOptionsPerItem` may be nested arrays; existing code flattens and filters falsy values. Aggregate must reuse the same parsing logic to keep pick-list options consistent with per-order display.
