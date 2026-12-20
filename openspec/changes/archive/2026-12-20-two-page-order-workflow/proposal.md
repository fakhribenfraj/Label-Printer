# Proposal

## Why

The app currently runs all order handling through a single page with a table/card toggle. Operators must confirm orders (review customer name, phone, address, products, amount) and prepare packages (pick products to pack) in the same view, which is confusing on mobile and mixes two distinct workflow stages. Splitting into two dedicated pages — Confirmation then Operation — gives each role a focused, mobile-first interface.

## What Changes

- Set up shadcn/ui (Radix UI primitives + Tailwind) in `components/ui/` for accessible, mobile-first components (Drawer, Table, Card, Button, Dialog)
- Add a collapsible drawer sidebar with two navigation targets: Confirmation and Operation
- New Confirmation page: table view listing name, phone, address, products, and amount per order, with a confirm action that moves an order from pending to confirmed/uploaded
- New Operation page: mobile-first cards view listing name and products to prepare per confirmed order, with a mark-prepared action
- New PATCH API route at `app/api/orders/[id]/route.ts` to update an order's `status` and `printed` fields
- Add `confirmed` to the order's allowed statuses in `lib/converty.ts`
- Existing `OrdersTable` and label printing flow remain unchanged

## Capabilities

### New Capabilities

- `order-fulfillment`: Covers the order lifecycle from pending → confirmed → prepared, including the confirmation review stage and the package preparation stage.

### Modified Capabilities

- (none — no existing specs to modify)

## Impact

- `components/ui/`: shadcn/ui components built on Radix UI (Drawer, Table, Card, Button, Dialog) — added as needed
- `app/layout.tsx`: drawer shell added around page content
- `app/confirmation/page.tsx`: new Confirmation page route
- `app/operation/page.tsx`: new Operation page route
- `app/api/orders/[id]/route.ts`: new PATCH endpoint for status/printed updates
- `components/SidebarDrawer.tsx`: new collapsible drawer navigation (uses shadcn/ui Drawer + Sheet)
- `components/ConfirmationTable.tsx`: new table component for confirmation view (uses shadcn/ui Table)
- `components/OperationCards.tsx`: new cards component for operation view (uses shadcn/ui Card)
- `lib/converty.ts`: `confirmed` added to allowed statuses; local-only field handling extended if needed
