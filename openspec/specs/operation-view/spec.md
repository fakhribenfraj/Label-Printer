# operation-view Specification

## Purpose

Lets operators view confirmed and uploaded orders in Operation as cards or a table, and print labels for uploaded orders without confirming them first.

## Requirements

### Requirement: Operation lists confirmable and uploadable orders

The system SHALL display all orders with status "confirmed" or "uploaded" on the Operation page, regardless of whether they have been marked prepared.

#### Scenario: Confirmed orders appear in Operation

- **WHEN** an order has status "confirmed"
- **THEN** the order appears on the Operation page

#### Scenario: Uploaded orders appear in Operation

- **WHEN** an order has status "uploaded"
- **THEN** the order appears on the Operation page

#### Scenario: Prepared orders still appear in Operation

- **WHEN** an order has status "confirmed" or "uploaded" and has been marked prepared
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

The system SHALL allow marking an uploaded order as prepared, transitioning it toward prepared status.

#### Scenario: Marking an uploaded order as prepared succeeds

- **WHEN** an order has status "uploaded" and the user marks it as prepared
- **THEN** the order's status transitions to "prepared"

### Requirement: Uploaded orders are excluded from Confirmation

The system SHALL not display "uploaded" orders on the Confirmation page.

#### Scenario: Uploaded orders do not appear in Confirmation

- **WHEN** an order has status "uploaded"
- **THEN** the order does not appear on the Confirmation page
