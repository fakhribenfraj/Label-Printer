# Proposal

## Why

The app splits order handling across two pages—Confirmation (table) and Operation (cards)—but has no dedicated entry-point dashboard. Operators land on `/`, which still renders the monolithic `OrdersTable` with its table/card toggle, search, filters, and print flow, duplicating concerns already split across the two workflow pages. The sidebar has no link back to `/`, mis-marks `/` as the active Confirmation page, and overlaps page content on desktop when open (256px drawer vs. 80px main margin). This change adds a dashboard overview page at `/`, fixes the sidebar to navigate all three pages correctly, and brings search/filters into Confirmation and Operation plus print-to-label into Operation.

## What Changes

- Add a dashboard overview page at `/` showing order counts (pending / confirmed / prepared), recent orders, and quick actions (sync orders, print labels)
- Replace `OrdersTable` on `/` with the dashboard; `OrdersTable` component is removed from the home route (its print/mark-prepared/search/filter concerns are redistributed to Operation and Confirmation)
- Add an "Overview" drawer item pointing to `/`, and treat `/` as its own active state in the sidebar
- Fix the sidebar drawer width (`w-64`) vs. `main` margin (`lg:ml-20`) overlap on desktop when open
- Add search and status filters to the Confirmation page (table view)
- Add search, status filters, and a print-to-label action per card to the Operation page (cards view)

## Capabilities

### New Capabilities

- `order-overview`: The dashboard/overview behavior showing order counts (pending / confirmed / prepared), recent orders, and quick actions at `/`

### Modified Capabilities

- (none — `ui-design-system` already requires all pages to follow shared design tokens, which the new dashboard and sidebar updates will honor)

## Impact

- `app/page.tsx`: replaced with dashboard overview (counts, recent orders, quick actions)
- `components/SidebarDrawer.tsx`: Overview item, `/` active-state fix, drawer width/margin overlap fix, mobile sheet + toggle persistence
- `app/layout.tsx`: verify `main` margin accommodates open drawer width
- `app/confirmation/page.tsx` + `components/ConfirmationTable.tsx`: search + status filters
- `app/operation/page.tsx` + `components/OperationCards.tsx`: search + status filters + print-to-label per card
- `components/OrdersTable.tsx`: removed from home route; component may become unused
