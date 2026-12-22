# Spec Delta

## MODIFIED Requirements

### Requirement: Operation page shows aggregated products-to-prepare pick list

The Operation page SHALL display a pick list in Section 1 that aggregates product quantities by product name and selected options across all uploaded orders, including prepared ones, showing total, prepared, and unprepared quantities per product-plus-options combination. The pick list updates immediately when any order's prepared state changes, without a page reload.

#### Scenario: Aggregated pick list includes all uploaded orders

- **WHEN** multiple uploaded orders contain the same product with the same selected options
- **THEN** Section 1 shows one line with the total quantity summed across all those orders, regardless of prepared state

#### Scenario: Prepared and unprepared counts shown per product

- **WHEN** an order containing a product is marked prepared or unprepared
- **THEN** Section 1 updates that product's prepared and unprepared counts immediately without reloading the page

#### Scenario: Empty state at zero uploaded orders

- **WHEN** there are zero orders with status "uploaded"
- **THEN** Section 1 shows "No products to prepare yet"

#### Scenario: Pick list groups by product and options

- **WHEN** two orders contain the same product name but different selected options
- **THEN** Section 1 shows them as separate lines, one per product-plus-options combination
