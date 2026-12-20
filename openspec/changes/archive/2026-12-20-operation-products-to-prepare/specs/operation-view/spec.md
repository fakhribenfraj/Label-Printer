# Spec Delta

## ADDED Requirements

### Requirement: Operation page shows aggregated products-to-prepare pick list
The Operation page SHALL display a pick list in Section 1 that aggregates product quantities by product name and selected options across all confirmed or uploaded orders not yet marked prepared.

#### Scenario: Aggregated pick list shows summed quantities
- **WHEN** multiple non-prepared confirmed or uploaded orders contain the same product with the same selected options
- **THEN** Section 1 shows one line with the total quantity summed across those orders

#### Scenario: Prepared orders excluded from pick list
- **WHEN** an order has been marked prepared
- **THEN** its products are not included in the aggregated pick list

#### Scenario: Pick list groups by product and options
- **WHEN** two orders contain the same product name but different selected options
- **THEN** Section 1 shows them as separate lines, one per product-plus-options combination

### Requirement: Operation page offers scroll-to-order-list button
The Operation page SHALL provide a button in Section 1 that scrolls the page directly to Section 2 (the order list).

#### Scenario: Button scrolls to order list
- **WHEN** the user clicks the scroll-to-order-list button in Section 1
- **THEN** the page scrolls so Section 2's header and order list are in view
