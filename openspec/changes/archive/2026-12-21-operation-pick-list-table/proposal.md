# Proposal

## Why

The "Products to Prepare" pick list on the Operation page uses a definition-style list that buries quantities and options inline. Converting it to a scannable table with `quantity | options | name` columns lets operators read pick quantities at a glance, speeding up packing.

## What Changes

- In `app/(main)/operation/page.tsx`, Section 1 ("Products to Prepare"): remove the description paragraph and replace the bulleted pick list with a table using the project's existing table primitives (`Table`, `TableHeader`, `TableRow`, `TableHead`, `TableBody`, `TableCell` from `components/ui/table.tsx`).
- Table headers: `quantity | options | name`, in that order.
- Empty `options` cell when a product has no selected options.
- Scope limited to Section 1; the order cards/table in Section 2 is unchanged.

## Capabilities

### New Capabilities

None — this change introduces no new system capability.

### Modified Capabilities

None — this is a presentation-only change. No spec-level requirement changes; aggregation behavior (summed quantities, prepared-order exclusion, grouping by product + options) is unchanged. `skip_specs: true` is set on the change.

## Impact

- `app/(main)/operation/page.tsx` — Section 1 markup only
- No APIs, dependencies, or other systems affected
