# Design

## Context

The Operation page (`app/operation/page.tsx` + `components/OperationCards.tsx`) currently renders a single flat toolbar containing search, Table/Cards toggle, label-size select, and print, followed by the order list in table or cards view. The label-size select has only one template option and is dead UI. There are no bulk actions — prepare/unprepare is per-row only. The `ui-design-system` spec requires shadcn/ui `Card`/`Table`/`Button`, Tailwind utility classes, design tokens, and no inline styles or hardcoded hex colors. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Split Operation page into two sections: Operation Overview (static card, placeholder content) and The Rest (controls + list)
- Group controls inside The Rest: Search + Table/Cards toggle
- Add conditional Actions group (Print labels, Mark prepared, Mark unprepared) visible only when ≥1 item selected
- Remove label-size select; print always uses default template silently
- Keep existing per-row Mark Prepared (table) and double-tap (cards) controls unchanged
- Follow ui-design-system: shadcn/ui components, Tailwind classes, design tokens, no inline styles

**Non-Goals:**
- Populating Operation Overview with real content (placeholder only)
- Changing order data model or API contracts
- Modifying Confirmation page or home page
- Changing the print endpoint or print page itself

## Decisions

1. **Two-section layout**: Section 1 is a static shadcn/ui `Card` with dummy placeholder text; Section 2 is the existing `OperationCards` component. Rationale: minimal structural change, holds space for future overview content without blocking this change.
   - Alternative: inline overview stats directly in the page. Rejected — would duplicate the home dashboard and require real data this change doesn't produce.

2. **Control grouping inside The Rest**: Search and Table/Cards toggle remain in one flex toolbar row; Actions group renders below it only when `sel.size > 0`. Rationale: keeps frequently used controls together, hides bulk actions when irrelevant to avoid clutter.
   - Alternative: always-show Actions group with disabled state. Rejected — disabled bulk buttons with no selection are confusing; conditional visibility is clearer.

3. **Bulk actions via PATCH**: `Mark prepared` sends `{ prepared: true }`; `Mark unprepared` sends `{ prepared: false }` to `/api/orders/:id` for each selected id. Rationale: reuses the existing PATCH endpoint that already handles individual toggle; no new API needed.
   - Alternative: single bulk endpoint `/api/orders/bulk`. Rejected — new API surface for a change scoped to layout.

4. **Print always default template**: `window.open(`/print?t=<default>&ids=<csv>`)` with no template select. Rationale: removes dead UI; default template is the only option anyway.
   - Alternative: keep select but hide it. Rejected — dead code; simpler to remove.

5. **Per-row controls stay**: Existing per-row Mark Prepared button (table) and double-tap (cards) remain alongside bulk actions. Rationale: individual and bulk operations serve different workflows; removing per-row would regress current behavior.

## Risks / Trade-offs

- [Bulk PATCH failure mid-batch] → Each order is PATCHed independently; one failure doesn't roll back others. Consider aggregate error messaging if partial failures become common.
- [Layout jump when actions appear/disappear] → Actions group toggles visibility based on selection; could cause content reflow. Mitigate by reserving space or using conditional rendering with stable layout.
- [API supports `prepared: false`] → The existing PATCH handler sets `prepared: next` for toggle, so `false` should work, but verify the API accepts it before implementation.

## Open Questions

None.
