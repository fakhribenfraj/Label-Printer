# Tasks

## 1. ShellHeader component

- [x] 1.1 Create components/ShellHeader.tsx with hamburger toggle, Converty logo + name, and notification bell icon — verify component renders standalone with all three elements visible
- [x] 1.2 Wire ShellHeader into app/layout.tsx as a fixed-position header above the shell — verify header is visible at top on home, operation, and confirmation pages
- [x] 1.3 Add top padding offset to shell content so page content isn't hidden behind fixed header — verify top of each page's content remains visible and not covered

## 2. SidebarDrawer mobile drawer rework

- [x] 2.1 Rework SidebarDrawer mobile from Sheet overlay to side drawer that slides from the left — verify drawer opens from left edge on mobile (< 768px)
- [x] 2.2 Remove redundant inline logo + "Converty" text from desktop sidebar (now in ShellHeader) — verify desktop sidebar shows only nav items + collapse toggle
- [x] 2.3 Set header z-index above Sheet/drawer overlay so hamburger stays tappable — verify hamburger click opens drawer even when an overlay is present

## 3. Verification

- [x] 3.1 Test header consistency across all three pages — verify same ShellHeader renders on home, operation, confirmation
- [x] 3.2 Test mobile drawer open/close interaction — verify drawer opens, closes, and doesn't trap focus
- [x] 3.3 Test desktop sidebar collapse/expand still works after logo removal — verify toggle collapses sidebar to icon-only and expands back

## Workflow follow-up

- Archive the change after implementation and review are complete.
