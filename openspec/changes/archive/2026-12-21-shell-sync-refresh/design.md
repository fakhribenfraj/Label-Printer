# Design

## Context

`components/ShellHeader.tsx` is a `"use client"` component rendered in `app/(main)/layout.tsx`, so it appears on every page. Its sync button calls `fetch("/api/sync", { method: "POST" })` which successfully fetches orders from Converty and saves them to disk via `syncOrders()` in `lib/converty.ts`. However, after the response returns, nothing tells the client to re-fetch page data. The page (`app/(main)/page.tsx`) is a Server Component with `dynamic = "force-dynamic"` that loads orders via `load("orders", {})`, so it shows stale data until the user manually refreshes.

See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- After a successful sync, the page's Server Component data re-fetches so users see freshly synced orders immediately
- Preserve client-side state (spinner, etc.) during and after the refresh
- No new dependencies or API changes

**Non-Goals:**
- Full browser page reload (`location.reload()`)
- Changes to the `/api/sync` route or `syncOrders()` function
- Adding shared state/context for cross-component sync coordination
- Changes to `SyncButton` on the home page (out of scope for this change)

## Decisions

### Use `router.refresh()` from `next/navigation` instead of `location.reload()`

**Why:** `router.refresh()` re-fetches Server Component data in-place without a full browser reload. It preserves client component state (spinner, input values, selections) while ensuring the page reads fresh data from disk on the next server render.

**Alternatives considered:**
- `location.reload()` — rejected: causes full browser reload, loses all client state, and is jarring for users
- Shared React context / store to signal refetch — rejected: over-engineering for a single-button fix; `router.refresh()` is the idiomatic Next.js App Router pattern for this

## Risks / Trade-offs

[`router.refresh()` may cause a brief visual flash as data re-fetches] → Acceptable; data freshness is the priority and the flash is brief

[Refresh only happens on the current page; if user navigates away during sync, no refresh occurs] → Acceptable; sync completes quickly and the next page load reads fresh data

[If sync fails, no refresh occurs and UI shows stale data] → Acceptable; error message is shown and user can retry

## Migration Plan

None required. This is a client-side component change with no data migration, schema change, or deployment steps beyond the normal build/deploy process.

## Open Questions

None.
