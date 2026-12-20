# Design

## Context

See `proposal.md` for motivation. Current state:

- `app/operation/page.tsx` maps orders into `OperationOrder` with a single comma-joined `products` string built from `cart` items (`quantity x name` joined by `", "`).
- `components/OperationCards.tsx` renders cards with that string under "Products to prepare:", plus a footer with "Mark Prepared" and "Print label" actions.
- The cards view is the default; a table view toggle persists the choice in localStorage.
- `PATCH /api/orders/{id}` supports `printed` (true requires confirmed/uploaded status) and `status` transitions (pending→confirmed→prepared).
- Cart items carry `selectedOptionsPerItem` (array of arrays, one per unit) and `selectedVariants` (array of `{name, value}`); there is no per-product note field. Order-level note lives in `customer.note` / local-only `ConvertyApiOrder.notes`.

## Goals / Non-Goals

**Goals:**

- Cards view: one product per line as `quantity x (opt1, opt2, ...) name`.
- Cards view: order note shown once after the product list (skipped when empty).
- Cards view: prepared/not-prepared badge top-right (indicator only; does not toggle `printed`).
- Cards view: remove "Mark Prepared" and "Print label" from the footer.
- Table view: unchanged (retains Mark Prepared and Print label).

**Non-Goals:**

- No spec requirement changes (skip_specs).
- No per-product note field added to the data model.
- No double-click/double-tap toggle on the badge.
- No changes to `PATCH /api/orders/{id}` behavior.

## Decisions

### Product line format: `quantity x (joined options) name`

`selectedOptionsPerItem` is an array of arrays (one entry per quantity unit). Join all option values across units with `, ` inside parens, e.g. `6x (500g, 500g, 500g, 500g, 500g, 500g) الاسم`. When options are empty/null, render `quantity x name` without parens. Alternative considered: use `selectedVariants` name/value pairs — rejected because `selectedOptionsPerItem` is the per-unit source of truth and already holds the selected values.

### Order note placement

Show the order note once, below the entire product list, in muted smaller text. Skip entirely when empty. Alternative considered: repeat under each product line — rejected as repetitive since it's an order-level field.

### Badge: indicator only

Prepared badge shows state (e.g. "Prepared" / "Not prepared") with color per design system tokens. No click/tap handler; it does not flip `printed`. Marking prepared remains via the table view's "Mark Prepared" button.

### Footer actions removed from cards

Cards become a read-only packing list. "Mark Prepared" and "Print label" stay in the table view only.

## Risks / Trade-offs

[Long option lists] → If a product has many options (e.g. 6 units), the joined parens string can be wide. Mitigation: allow text wrapping, consider truncating with tooltip if needed.

[Missing/null options] → `selectedOptionsPerItem` may be null or `[]`. Mitigation: render `quantity x name` without parens when empty.

[Badge color consistency] → Badge should consume shared design tokens (colors, radius) per `ui-design-system` spec rather than hardcoded values.

## Migration Plan

No data migration required — purely presentational. Deploy as a frontend change; table view behavior is unaffected so operators can still mark prepared and print labels there.

## Open Questions

None. All decisions from exploration are captured; no open unknowns that would change specs, approach, or task breakdown.
