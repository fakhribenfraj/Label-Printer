# Spec Delta

## MODIFIED Requirements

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
