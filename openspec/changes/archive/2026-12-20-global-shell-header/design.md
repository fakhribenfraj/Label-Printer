# Design

## Context

The app shell is defined in `app/layout.tsx`: a `flex h-screen overflow-hidden lg:flex-row` containing a `SidebarDrawer` aside and a `main` content area. Desktop (`lg:` up) shows an always-visible sidebar with the Converty logo + name built in. Mobile (`<lg`) renders the sidebar as a Radix Sheet overlay triggered by a naked hamburger button — there is no header bar, no app branding in the shell, and each page repeats its own inline `<h1>` + subtitle pattern.

See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A fixed global `ShellHeader` above the shell, visible on mobile and desktop, containing: hamburger toggle, Converty logo + name, notification bell icon.
- Header stays visible while page content scrolls (`position: fixed`).
- Content is not hidden behind the fixed header (shell gets top padding offset).
- Mobile sidebar becomes a side drawer (slides content aside) instead of a Sheet overlay.
- Desktop sidebar keeps collapse/expand but loses its now-redundant inline logo/name (now in the header).

**Non-Goals:**
- Changing page titles (`<h1>` per page stays as-is).
- Moving the SyncButton out of the sidebar (stays in sidebar for now).
- Wiring the notification bell to an actual notification system (icon only, no backend).
- Print page header changes (print page excludes sidebar; header behavior on print is out of scope).

## Decisions

### 1. Fixed header vs static header
**Decision:** `position: fixed` at top, spanning full width.
**Rationale:** Stays visible on scroll — expected shell behavior for a nav header. Matches mobile app conventions.
**Alternative considered:** Static (in-flow) header that scrolls away with content. Rejected — header would disappear during long scrolls, losing constant access to navigation and branding.
**Risk:** Fixed header overlaps shell content; mitigated by adding top padding to the shell (`main` / layout wrapper).

### 2. z-index layering vs Sheet/drawer overlay
**Decision:** Header z-index above the Sheet overlay (z-50) so the hamburger stays tappable even when the sheet is open; header below any future modal/toast layers.
**Rationale:** Radix Sheet uses `z-50`. Header needs `z-[60]` or similar to remain interactive above the overlay.
**Alternative:** Header below the overlay. Rejected — hamburger would be unclickable while sheet is open.

### 3. Mobile drawer vs Sheet overlay
**Decision:** Mobile sidebar becomes a side drawer that slides in from the left, pushing/shrinking main content, rather than an overlay Sheet.
**Rationale:** Matches the "drawer" decision; feels like a native mobile app drawer; no dark backdrop blocking content.
**Alternative:** Keep Sheet overlay. Rejected — user explicitly chose drawer behavior.

### 4. Desktop sidebar logo/name removal
**Decision:** Remove the inline logo + "Converty" text from the desktop sidebar since it's now in the global header. Keep the collapse/expand toggle.
**Rationale:** Avoids duplicate branding; sidebar becomes purely navigational.
**Alternative:** Keep sidebar branding. Rejected — redundant with header.

### 5. Header content: what goes in
**Decision:** Hamburger toggle (left), logo + "Converty" (center-left), notification bell (right).
**Rationale:** Standard shell header pattern; bell on the right is conventional for notifications.
**Alternative:** Center the logo. Rejected — left-aligned branding pairs naturally with the left-aligned hamburger.

## Risks / Trade-offs

- [Fixed header overlaps content] → Add `pt-` offset to the shell's main content area so the top of pages isn't hidden behind the header.
- [z-index conflicts with Sheet/drawer] → Set header z-index above Sheet's z-50; test that drawer open/close doesn't trap the hamburger.
- [Mobile drawer push-layout with `overflow-hidden` body] → The shell uses `overflow-hidden`; a push-drawer may need to animate the main area's transform rather than reflow layout. Test smooth open/close.
- [Notification bell has no backend] → Icon-only for now; no click behavior. Clearly out of scope to avoid half-finished feature.

## Open Questions

- Does the notification bell need a badge/count indicator, or is the bare icon sufficient for v1? (Deferrable — icon only is acceptable now.)
