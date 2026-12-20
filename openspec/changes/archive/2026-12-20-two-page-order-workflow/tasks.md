# Tasks

## 1. Navigation shell & layout

- [x] 1.1 Create collapsible drawer sidebar component (components/SidebarDrawer.tsx) with Confirmation and Operation links; verify it renders as an open rail on desktop and collapses to a toggle on mobile
- [x] 1.2 Update app/layout.tsx to wrap page content with the drawer shell; verify clicking a drawer link navigates between Confirmation and Operation pages without losing drawer state

## 2. Confirmation page

- [x] 2.1 Create app/confirmation/page.tsx route that loads cached orders and filters to non-confirmed orders; verify the page renders and lists pending orders
- [x] 2.2 Create ConfirmationTable component showing per-order: customer name, phone, address, products, amount, with a Confirm button per row; verify all five fields are visible and legible
- [x] 2.3 Wire the Confirm button to PATCH /api/orders/[id] with status: "confirmed"; verify the order status changes to confirmed and disappears from the Confirmation page

## 3. Operation page

- [x] 3.1 Create app/operation/page.tsx route that loads orders with status "confirmed" and printed not true; verify the page renders and lists confirmed orders
- [x] 3.2 Create OperationCards component showing per-order: customer name and products to prepare, with a Mark Prepared button per card; verify cards are large and easy to read on mobile
- [x] 3.3 Wire the Mark Prepared button to PATCH /api/orders/[id] with printed: true; verify the order is removed from the Operation page after marking

## 4. API route & data model

- [x] 4.1 Create app/api/orders/[id]/route.ts PATCH handler accepting { status?, printed? }; verify it returns 200 on a valid update and persists to the local store
- [x] 4.2 Add "confirmed" to ALLOWED_STATUSES in lib/converty.ts; verify a pending order can transition to confirmed through the API

## 5. Verification & integration

- [x] 5.1 Verify end-to-end flow: pending order → confirm on Confirmation page → appears on Operation page → mark prepared → removed from Operation page
- [x] 5.2 Verify mobile-first layout: Operation cards remain readable on small screens, drawer toggle opens/closes correctly, no horizontal overflow

## Workflow follow-up

- Run openspec validate --change two-page-order-workflow to confirm planning artifacts are coherent
- Archive the change after implementation and review are complete
