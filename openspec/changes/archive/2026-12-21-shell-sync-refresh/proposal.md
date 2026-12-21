# Proposal

## Why

The ShellHeader sync button calls `/api/sync` successfully (orders are fetched from Converty and saved to disk), but the client page never re-requests data afterward. Users must manually refresh the browser to see newly synced orders, making the sync button feel broken.

## What Changes

- `components/Shellheader.tsx`: After a successful `/api/sync` response, call Next.js `router.refresh()` to re-fetch the page's Server Component data without a full browser reload.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a pure implementation fix — no spec-level behavior or requirement changes. The `global-shell` capability already covers header presence; sync data freshness is an implementation detail not specified at the capability level.

## Impact

- `components/ShellHeader.tsx`: Adds `useRouter` from `next/navigation` and calls `router.refresh()` on sync success.
- No API, dependency, or system changes.
- Client-side state (spinner) is preserved; only page data is re-fetched.
