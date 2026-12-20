# Spec Delta

## MODIFIED Requirements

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
