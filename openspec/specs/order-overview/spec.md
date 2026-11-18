# order-overview Specification

## Purpose

Lets operators view a dashboard summary of order counts, recent orders, and quick actions at the app's entry point (`/`), so they can see fulfillment status at a glance before diving into Confirmation or Operation.

## Requirements

### Requirement: Dashboard shows order counts

The system SHALL display the count of pending, confirmed, and prepared orders on the dashboard page.

#### Scenario: Counts reflect current order state

- **WHEN** the dashboard loads with pending, confirmed, and prepared orders
- **THEN** the page shows each count matching the number of orders in that state

### Requirement: Dashboard lists recent orders

The system SHALL show a list of recent orders on the dashboard page.

#### Scenario: Recent orders are listed

- **WHEN** the dashboard loads
- **THEN** the page lists recent orders with their reference, customer, and status

### Requirement: Dashboard offers quick actions

The system SHALL provide quick actions on the dashboard for syncing orders and printing labels.

#### Scenario: Quick actions are available

- **WHEN** the dashboard loads
- **THEN** the page offers a Sync orders action and a Print labels action
