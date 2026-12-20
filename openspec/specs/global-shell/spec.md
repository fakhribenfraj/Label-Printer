# global-shell Specification

## Purpose

Provides a consistent global app shell header with branding, navigation trigger, and notification surface across all pages and screen sizes.

## Requirements

### Requirement: Global shell header present on every page

The system SHALL render a fixed header above page content on every page, at all screen sizes.

#### Scenario: Header appears on home page
- **WHEN** user navigates to the home page
- **THEN** a fixed header is visible at the top of the viewport

#### Scenario: Header appears on operation page
- **WHEN** user navigates to the operation page
- **THEN** a fixed header is visible at the top of the viewport

#### Scenario: Header appears on confirmation page
- **WHEN** user navigates to the confirmation page
- **THEN** a fixed header is visible at the top of the viewport

### Requirement: Header displays app branding

The system SHALL display the Converty logo and app name in the header.

#### Scenario: Branding visible in header
- **WHEN** the header is rendered
- **THEN** the Converty logo and "Converty" app name are visible

### Requirement: Header includes navigation trigger

The system SHALL include a button to open the sidebar navigation drawer.

#### Scenario: Navigation trigger opens drawer
- **WHEN** user clicks the navigation trigger button
- **THEN** the sidebar drawer opens

### Requirement: Header includes notification icon

The system SHALL include a notification bell icon in the header.

#### Scenario: Notification icon present
- **WHEN** the header is rendered
- **THEN** a notification bell icon is visible
