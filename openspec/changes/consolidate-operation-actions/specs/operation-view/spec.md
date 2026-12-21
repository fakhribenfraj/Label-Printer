# Spec Delta

## ADDED Requirements

### Requirement: Consolidated actions bar shows selected count and more-actions menu

The system SHALL show a selected-item count, a primary print button, and a 3-dots trigger button that opens a menu with the remaining bulk actions when one or more orders are selected on the Operation page.

#### Scenario: Actions bar shows selected count and print button

- **WHEN** one or more orders are selected on the Operation page
- **THEN** the actions bar shows the number of selected items followed by a print button

#### Scenario: Three-dots menu reveals remaining bulk actions

- **WHEN** the user clicks the 3-dots button in the actions bar
- **THEN** a menu appears containing Mark prepared and Mark unprepared
