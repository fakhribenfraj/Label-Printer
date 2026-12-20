# Spec Delta

## MODIFIED Requirements

### Requirement: Operation page displays products to prepare

The Operation page SHALL display each confirmed order's customer name and products to prepare, plus an aggregated pick list grouping products by name and selected options across all non-prepared confirmed or uploaded orders.

#### Scenario: Operation cards show required fields

- **WHEN** an operator opens the Operation page
- **THEN** each listed order shows customer name and products to prepare

#### Scenario: Aggregated pick list shown

- **WHEN** an operator opens the Operation page
- **THEN** Section 1 shows an aggregated pick list of products to prepare grouped by product name and selected options
