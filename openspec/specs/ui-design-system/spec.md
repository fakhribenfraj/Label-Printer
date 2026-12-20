# ui-design-system Specification

## Purpose

Defines the app's design system: shared design tokens, a primary brand color drawn from the fasthull logo, and styling conventions that every page follows so the UI looks consistent instead of piecemeal.

## Requirements

### Requirement: Design tokens exist for color, spacing, radius, and shadow

The system SHALL expose shared design tokens (CSS variables) for colors, spacing, border radius, and shadows that all UI components consume instead of hardcoding inline values.

#### Scenario: Components use design tokens
- **WHEN** a UI component sets a color, spacing, radius, or shadow value
- **THEN** it references a design token rather than a hardcoded hex or pixel value

### Requirement: Primary brand color from fasthull logo

The system SHALL use the fasthull brand logo's primary color (`#e55a20` orange) as the app's primary color for CTAs, active states, and key elements.

#### Scenario: Primary color matches brand
- **WHEN** a user views interactive elements (buttons, links, active navigation)
- **THEN** they use the brand primary color derived from `public/companies/fasthull.svg`

### Requirement: Home page uses shared components

The system SHALL render the home page (`OrdersTable`) using shadcn/ui components (`Card`, `Table`, `Button`) and Tailwind classes instead of inline styles and hand-rolled primitives.

#### Scenario: Home page renders without inline styles
- **WHEN** the home page loads
- **THEN** it uses shadcn/ui components and Tailwind utility classes rather than inline `style={{...}}` attributes or hardcoded hex colors

### Requirement: All pages follow shared design tokens

The system SHALL apply the shared design tokens to Confirmation and Operation pages wherever their current colors or spacing drift from the home page standard.

#### Scenario: Cross-page visual consistency
- **WHEN** a user navigates between home, Confirmation, and Operation pages
- **THEN** colors, spacing, radius, and button styles follow the same design system

### Requirement: All pages render within shared global shell header

The system SHALL render all pages within a shared global shell header so brand presence and navigation are consistent cross-page.

#### Scenario: Cross-page header consistency
- **WHEN** a user navigates between home, operation, and confirmation pages
- **THEN** the same global shell header appears on every page
