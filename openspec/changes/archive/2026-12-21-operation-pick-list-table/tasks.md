# Tasks

## 1. Implement Section 1 table

- [x] 1.1 Replace Section 1 description paragraph and bulleted pick list with a table using `components/ui/table.tsx` primitives; headers `quantity | options | name`; empty `options` cell when no options. Verify: Section 1 renders a table with the three headers and pick-list rows.
- [x] 1.2 Confirm aggregation behavior unchanged: quantities summed across non-prepared orders, prepared orders excluded, grouping by product + options. Verify: pick-list output matches prior behavior for a sample of orders.
- [x] 1.3 Confirm empty `options` cell renders blank (not a dash) for products without options. Verify: a product with no options shows an empty cell in the options column.
- [x] 1.4 Confirm Section 2 (order cards/table) and scroll-to-order-list button are untouched. Verify: Section 2 markup and behavior unchanged.
