# Spec Delta

## ADDED Requirements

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
