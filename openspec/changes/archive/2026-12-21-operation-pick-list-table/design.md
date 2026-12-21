# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) Section 1 ("Products to Prepare") currently renders the aggregated pick list as a `<ul>` of list items, with a description paragraph above it. Each item shows `quantity`, `name`, and optional `options` inline. Section 2 (order cards/table) is unchanged and out of scope. The project already has table primitives (`Table`, `TableHeader`, `TableRow`, `TableHead`, `TableBody`, `TableCell`) in `components/ui/table.tsx`, used by `ConfirmationTable.tsx` and the table view of `OperationCards.tsx`. The `pickList` data is already shaped as `{ quantity, name, options }`, so no data transformation is needed.

See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Replace Section 1's bulleted list with a table using headers `quantity | options | name` (in that order).
- Use the project's existing table primitives for design-system consistency.
- Show an empty `options` cell when a product has no selected options.
- Keep the Section 1 header, empty-state message, and scroll-to-order-list button unchanged.

**Non-Goals:**
- No change to Section 2 (order cards/table view).
- No change to aggregation logic or behavior (summed quantities, prepared-order exclusion, grouping by product + options).
- No new APIs, dependencies, or spec-level requirement changes.

## Decisions

**Use existing table primitives (`components/ui/table.tsx`) instead of custom markup.**
- Rationale: matches `ConfirmationTable.tsx` and the table view of `OperationCards.tsx`, keeping styling (`text-label-medium uppercase tracking-wider` headers, `p-3` cells) consistent across the app.
- Alternative considered: inline HTML `<table>` — rejected, would diverge from the established design system.

**Empty `options` cell when no options (not a dash).**
- Rationale: user confirmed empty cell; avoids introducing a sentinel character that doesn't appear elsewhere in the UI.

## Risks / Trade-offs

- [Table columns may wrap on narrow viewports] → Mitigate by reusing the existing table primitives and responsive utilities already used by `ConfirmationTable`; quantities are short numeric values, so wrap risk is low.

## Migration Plan

Single-page UI change; no deployment, rollback, or data-migration steps beyond the normal code review and deploy process.

## Open Questions

None.
