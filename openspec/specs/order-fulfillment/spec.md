# order-fulfillment Specification

## Purpose

Defines the order lifecycle from pending to confirmed to prepared, including the confirmation review stage where operators verify order details before committing, and the package preparation stage where operators pick products for confirmed orders.

## Requirements

### Requirement: Operator can confirm a pending order

The system SHALL allow an operator to review a pending order's details and confirm it, moving the order to the confirmed state.

#### Scenario: Confirmation succeeds with valid order

- **WHEN** an operator views a pending order on the Confirmation page and submits confirmation
- **THEN** the order status changes to confirmed and the order no longer appears on the Confirmation page

#### Scenario: Confirmation is not available for already confirmed orders

- **WHEN** an operator views a confirmed order on the Confirmation page
- **THEN** the confirm action is not available for that order

### Requirement: Operator can mark a confirmed order as prepared

The system SHALL allow an operator to mark a confirmed or uploaded order as prepared, and to un-prepare it, toggling prepared state on the Operation page. Prepared orders remain visible on the Operation page.

#### Scenario: Mark prepared succeeds

- **WHEN** an operator views a confirmed or uploaded order on the Operation page and marks it prepared
- **THEN** the order's prepared state is set to prepared and the order remains visible on the Operation page

#### Scenario: Un-prepare a prepared order succeeds

- **WHEN** an operator views a prepared order on the Operation page and marks it not prepared
- **THEN** the order's prepared state is set to not prepared and the order remains visible on the Operation page

#### Scenario: Mark prepared is not available for unconfirmed orders

- **WHEN** an operator views a pending order on the Operation page
- **THEN** the mark-prepared action is not available for that order

### Requirement: Confirmation page displays order details

The Confirmation page SHALL display each order's customer name, phone, address, products, and amount.

#### Scenario: Confirmation table shows required fields

- **WHEN** an operator opens the Confirmation page
- **THEN** each listed order shows name, phone, address, products, and amount

### Requirement: Operation page displays products to prepare

The Operation page SHALL display each confirmed order's customer name and products to prepare, plus an aggregated pick list grouping products by name and selected options across all non-prepared confirmed or uploaded orders.

#### Scenario: Operation cards show required fields

- **WHEN** an operator opens the Operation page
- **THEN** each listed order shows customer name and products to prepare

#### Scenario: Aggregated pick list shown

- **WHEN** an operator opens the Operation page
- **THEN** Section 1 shows an aggregated pick list of products to prepare grouped by product name and selected options

### Requirement: Order status follows the confirmation-to-preparation lifecycle

Order status SHALL transition only in the sequence: pending → confirmed → prepared.

#### Scenario: Status skips are rejected

- **WHEN** an attempt is made to move an order directly from pending to prepared without confirmation
- **THEN** the transition is rejected
