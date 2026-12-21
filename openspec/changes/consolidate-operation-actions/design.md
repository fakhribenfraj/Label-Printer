# Design

## Context

The Operation page (`app/(main)/operation/page.tsx`) renders `OperationCards` (`components/OperationCards.tsx`), which displays orders in cards or table view. When ≥1 order is selected, an actions bar shows three buttons side-by-side: Print, Mark prepared, Mark unprepared. There is no dropdown menu component in the project; Radix UI primitives already in use include Dialog (Sheet), Select, and Checkbox. Icons come from lucide-react (which includes MoreHorizontal for the 3-dots trigger).

## Goals / Non-Goals

**Goals:**
- Show selected-item count in the actions bar when ≥1 item is selected
- Keep Print as the primary, always-visible action
- Move Mark prepared and Mark unprepared into a menu opened by a 3-dots trigger
- Keep the actions bar hidden when nothing is selected (current behavior)
- Maintain accessibility: keyboard navigation, escape-to-close, click-outside-to-close

**Non-Goals:**
- Changing the OrdersTable component (different page, out of scope)
- Adding new bulk actions beyond Mark prepared / Mark unprepared
- Changing print behavior or template selection
- Backend/API changes

## Decisions

### Use @radix-ui/react-dropdown-menu for the menu

**Rationale:** The project already standardizes on Radix UI (Sheet/Dialog, Select, Checkbox). DropdownMenu provides keyboard navigation, focus management, escape-to-close, and click-outside-to-close out of the box — building a custom popover would require reimplementing all of this.

**Alternatives considered:**
- Custom popover with state + click-outside listener: lighter dependency footprint but requires manual a11y (focus trapping, escape key, pointer-events management) — easy to get wrong and inconsistent with project patterns.
- Sheet/Dialog (existing component): too heavy — full overlay for a small action menu is disproportionate.

### 3-dots trigger uses MoreHorizontal from lucide-react

**Rationale:** Consistent with existing icon library; universally recognized as "more actions."

**Alternatives considered:** "Actions" text label, vertical ellipsis (⋮) character. MoreHorizontal is clearer and matches lucide conventions.

### Layout order: count → Print button → 3-dots trigger

**Rationale:** The count informs the user how many items are affected, Print is the primary action and stays prominent, the menu is secondary and placed at the end.

**Alternatives considered:** Print → count → menu, or count → menu → Print. The chosen order keeps the primary action visually central and the count leading for scanability.

### Menu items: Mark prepared, Mark unprepared

These are the two existing secondary actions. Busy/disabled states carry over from current implementation.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| New dependency (`@radix-ui/react-dropdown-menu`) adds bundle size | Small, tree-shakable Radix package; project already imports multiple Radix primitives |
| Menu items lose direct visibility (one extra click to reach) | Print stays one-click; secondary actions are less frequently used than Print |
| Touch target on 3-dots button may be small on mobile | Use `size="sm"` button with min-w-[40px] per existing Button component sizing |

## Migration Plan

This is a frontend-only change. No data migration, no API changes, no rollback needed beyond reverting the component and dependency.

## Open Questions

None — all decisions resolved in exploration.
