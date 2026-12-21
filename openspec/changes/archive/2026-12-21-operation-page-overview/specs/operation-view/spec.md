# Spec Delta

## ADDED Requirements

### Requirement: Operation page shows overview summary

The system SHALL display an Overview section at the top of the Operation page showing Total orders and Total price over the showable set (status "confirmed" or "uploaded").

#### Scenario: Overview shows order count

- **WHEN** the Operation page loads with confirmed and uploaded orders
- **THEN** the page shows a Total orders card with the count matching all showable orders

#### Scenario: Overview shows total price sum

- **WHEN** the Operation page loads with confirmed and uploaded orders each with totalPrice
- **THEN** the page shows a Total price card with the sum of each order's totalPrice formatted via money()
