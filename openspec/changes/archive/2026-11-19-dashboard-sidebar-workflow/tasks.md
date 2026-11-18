# Tasks

## 1. Dashboard overview page at `/`

- [x] 1.1 Replace `app/page.tsx` with a dashboard showing order counts (pending / confirmed / prepared), recent orders, and quick actions (sync orders, print labels); verify `/` loads and displays counts, a recent-orders list, and quick-action buttons
- [x] 1.2 Remove `OrdersTable` from the `/` route so the dashboard is the home page; verify `/` no longer renders the table/card toggle view

## 2. Sidebar navigation fix

- [x] 2.1 Add an "Overview" drawer item linking to `/` in `SidebarDrawer.tsx`; verify clicking it navigates to `/`
- [x] 2.2 Treat `/` as its own active state in `activePage()` so `/` shows Overview as active (not Confirmation); verify the Overview item is highlighted on `/`
- [x] 2.3 Fix the desktop drawer/content overlap by widening `main`'s margin to match the open drawer width (`lg:ml-64` vs `lg:ml-20`); verify the drawer rail no longer overlaps page content when open

## 3. Search and filters in Confirmation

- [x] 3.1 Add a search input to the Confirmation page filtering by ref, name, phone, address, city; verify typing narrows the table rows
- [x] 3.2 Add a status filter to the Confirmation page; verify selecting a status shows only matching pending orders

## 4. Search, filters, and print-to-label in Operation

- [x] 4.1 Add a search input to the Operation page filtering by ref, name, products; verify typing narrows the cards
- [x] 4.2 Add a status filter to the Operation page; verify selecting a status shows only matching confirmed orders
- [x] 4.3 Add a "Print label" button per Operation card opening `/print?t=<template>&id=<orderId>`; verify clicking opens the print page for that order

## 5. Design system consistency

- [x] 5.1 Verify the dashboard, Confirmation, and Operation pages use shared design tokens (CSS variables) rather than inline styles; verify no new inline `style={{...}}` or hardcoded hex values are introduced
- [x] 5.2 Verify CTAs and active states use the brand primary color (`#e55a20`); verify active drawer item and buttons match the brand color

## Workflow follow-up

- Run `openspec validate --change dashboard-sidebar-workflow` to confirm planning artifacts are coherent
- Archive the change after implementation and review are complete
