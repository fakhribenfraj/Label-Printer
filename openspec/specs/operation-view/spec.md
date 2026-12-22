# operation-view Specification

## Purpose

Lets operators view confirmed and uploaded orders in Operation as cards or a table, and print labels for uploaded orders without confirming them first.

## Requirements

### Requirement: Operation lists uploadable orders

The system SHALL display all orders with status "uploaded" on the Operation page, regardless of whether they have been marked prepared.

#### Scenario: Uploaded orders appear in Operation

- **WHEN** an order has status "uploaded"
- **THEN** the order appears on the Operation page

#### Scenario: Prepared uploaded orders still appear in Operation

- **WHEN** an order has status "uploaded" and has been marked prepared
- **THEN** the order still appears on the Operation page

### Requirement: Operation offers table and cards views

The system SHALL provide a toggle between table and cards layouts on the Operation page, with cards as the default view.

#### Scenario: Cards view is the default

- **WHEN** the Operation page loads
- **THEN** cards view is shown by default

#### Scenario: User can switch to table view

- **WHEN** the user selects the table view toggle
- **THEN** orders are displayed in a table layout

### Requirement: View choice persists across refreshes

The system SHALL remember the user's selected view (table or cards) on the Operation page across page reloads.

#### Scenario: View choice persists on reload

- **WHEN** the user switches to table view and reloads the page
- **THEN** table view is still active after reload

### Requirement: Uploaded orders can be marked prepared

The system SHALL allow marking uploaded orders as prepared, individually or in bulk, transitioning them toward prepared status. Prepared orders remain visible on the Operation page.

#### Scenario: Marking an uploaded order as prepared succeeds

- **WHEN** an order has status "uploaded" and the user marks it as prepared
- **THEN** the order's status transitions to "prepared"

#### Scenario: Bulk marking selected orders as prepared succeeds

- **WHEN** one or more orders are selected on the Operation page and the user clicks "Mark prepared"
- **THEN** all selected orders' prepared state is set to prepared

#### Scenario: Bulk marking selected orders as unprepared succeeds

- **WHEN** one or more prepared orders are selected on the Operation page and the user clicks "Mark unprepared"
- **THEN** all selected orders' prepared state is set to not prepared

### Requirement: Print uses default template silently

The system SHALL print labels using the default template without requiring template selection.

#### Scenario: Print uses default template

- **WHEN** the user clicks "Print labels" with one or more orders selected
- **THEN** labels print using the default template without showing a template selector

### Requirement: Uploaded orders are excluded from Confirmation

The system SHALL not display "uploaded" orders on the Confirmation page.

#### Scenario: Uploaded orders do not appear in Confirmation

- **WHEN** an order has status "uploaded"
- **THEN** the order does not appear on the Confirmation page

### Requirement: Operation page shows aggregated products-to-prepare pick list

The Operation page SHALL display a pick list in Section 1 that aggregates product quantities by product name and selected options across all uploaded orders, including prepared ones, showing total, prepared, and unprepared quantities per product-plus-options combination. The pick list updates immediately when any order's prepared state changes, without a page reload.

#### Scenario: Aggregated pick list includes all uploaded orders

- **WHEN** multiple uploaded orders contain the same product with the same selected options
- **THEN** Section 1 shows one line with the total quantity summed across all those orders, regardless of prepared state

#### Scenario: Prepared and unprepared counts shown per product

- **WHEN** an order containing a product is marked prepared or unprepared
- **THEN** Section 1 updates that product's prepared and unprepared counts immediately without reloading the page

#### Scenario: Empty state at zero uploaded orders

- **WHEN** there are zero orders with status "uploaded"
- **THEN** Section 1 shows "No products to prepare yet"

#### Scenario: Pick list groups by product and options

- **WHEN** two orders contain the same product name but different selected options
- **THEN** Section 1 shows them as separate lines, one per product-plus-options combination

### Requirement: Operation page offers scroll-to-order-list button

The Operation page SHALL provide a button in Section 1 that scrolls the page directly to Section 2 (the order list).

#### Scenario: Button scrolls to order list

- **WHEN** the user clicks the scroll-to-order-list button in Section 1
- **THEN** the page scrolls so Section 2's header and order list are in view

### Requirement: Operation page shows overview summary

The system SHALL display an Overview section at the top of the Operation page showing Total orders and Total price over the showable set (status "confirmed" or "uploaded").

#### Scenario: Overview shows order count

- **WHEN** the Operation page loads with confirmed and uploaded orders
- **THEN** the page shows a Total orders card with the count matching all showable orders

#### Scenario: Overview shows total price sum

- **WHEN** the Operation page loads with confirmed and uploaded orders each with totalPrice
- **THEN** the page shows a Total price card with the sum of each order's totalPrice formatted via money()

### Requirement: Operation list supports prepared/unprepared filter

The system SHALL provide a filter on the Operation page's order list (Section 2) that lets operators show all orders, prepared-only orders, or unprepared-only orders. The filter combines with the existing search input so both apply at once. The pick list (Section 1) and overview stats are not affected by the filter.

#### Scenario: Filter shows only prepared orders

- **WHEN** the operator selects "prepared" in the Operation page filter
- **THEN** the order list displays only orders marked prepared

#### Scenario: Filter shows only unprepared orders

- **WHEN** the operator selects "unprepared" in the Operation page filter
- **THEN** the order list displays only orders not marked prepared

#### Scenario: Filter shows all orders

- **WHEN** the operator selects "all" in the Operation page filter
- **THEN** the order list displays all uploaded orders

#### Scenario: Filter combines with search

- **WHEN** the operator selects "prepared" in the filter and types in the search input
- **THEN** the order list displays only prepared orders matching the search

#### Scenario: Filter resets to all on page reload

- **WHEN** the operator selects "prepared" in the filter and reloads the page
- **THEN** the filter is reset to "all" on reload
