# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Print uses default template silently

The system SHALL print labels using the default template without requiring template selection.

#### Scenario: Print uses default template

- **WHEN** the user clicks "Print labels" with one or more orders selected
- **THEN** labels print using the default template without showing a template selector
