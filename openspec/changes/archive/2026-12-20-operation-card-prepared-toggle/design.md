# Design

## Context

See `proposal.md` for motivation. Current state:

- `app/operation/page.tsx` loads orders from the local store (JSON files in `data/`, or Redis on Vercel via Upstash), filters to `status === "confirmed" || status === "uploaded"` AND `!o.printed`, and passes them to `OperationCards`.
- `components/OperationCards.tsx` renders two views: cards (default) and table. Cards show a read-only text badge ("Prepared"/"Not prepared") bound to `o.printed`; table has a "Mark Prepared" button and text badge.
- `app/api/orders/[id]/route.ts` `PATCH` accepts `{ status?, printed? }`. `printed: true` requires status `confirmed` or `uploaded`. There is no way to set `printed: false` from the UI.
- `lib/converty.ts` defines `ConvertyApiOrder` with `printed?: boolean | null`, and `LOCAL_ONLY_FIELDS = ["printed", "deliveryHandoverDate", "notes", "status"]` preserves these across Converty syncs.
- `printed` is currently used as both "label printed" and "operator marked prepared", conflating two concepts.
- `lucide-react` and `@phosphor-icons/react` are installed; `lucide-react` is the chosen icon library per user decision.

## Goals / Non-Goals

**Goals:**

- Add a separate local-only `prepared` boolean field on orders, distinct from `printed`.
- Persist `prepared` via `PATCH /api/orders/{id}` (guarded to confirmed/uploaded orders) and preserve it across Converty syncs.
- Show all confirmed/uploaded orders on the Operation page regardless of prepared state.
- Cards view: icon-only prepared badge (`CheckCircle` = prepared, `Circle` = not prepared) with accessible label/tooltip.
- Cards view: double-tap toggles prepared state optimistically with revert-on-error; single click on the order link still navigates to `/orders/:id`.
- Table view: unchanged.

**Non-Goals:**

- Changing the Converty status lifecycle (pending → confirmed → prepared) — `prepared` is a local operator flag, not a Converty status.
- Changing `printed` semantics or removing it — both fields coexist.
- Adding the toggle to the table view (cards only per scope).
- Adding a new Converty API field or backend service.

## Decisions

### Separate `prepared` field alongside `printed`

`prepared` is a new local-only boolean on `ConvertyApiOrder`, added to `LOCAL_ONLY_FIELDS` so it survives Converty syncs. `printed` keeps its original meaning (label printed). This avoids overloading one field for two concepts (Decision B from exploration).

Alternative considered: rename `printed` → `prepared` everywhere locally. Rejected because it touches more surfaces (API route, store, sync preservation) and leaves the actual "label printed" concept with no representation.

### API `PATCH` accepts `prepared`

The request body type adds `prepared?: boolean`. `prepared: true` requires status `confirmed` or `uploaded` (same guard as `printed: true`). The route passes `prepared` through to `updateOrderFields(id, { status, printed, prepared })`. `updateOrderFields`'s `Pick` type is extended to include `"prepared"`.

### Operation page shows all confirmed/uploaded orders

The filter `&& !o.printed` is removed so prepared orders remain visible and toggleable. `o.prepared` is mapped into `OperationOrder`. This is the spec-level behavior change captured in the `operation-view` delta spec.

### Cards view: icon-only badge + double-tap toggle

Badge uses lucide-react: `CheckCircle` (prepared) / `Circle` (not prepared), with `aria-label` / title ("Prepared" / "Not prepared") for accessibility. The card container handles double-tap; the "Order #{ref}" link handles single-click navigation. `touch-action: manipulation` is set on the card to suppress mobile double-tap zoom.

Alternative considered: single-click anywhere on the card toggles, with a ~250ms delay to distinguish from navigation. Rejected because it complicates the navigation interaction; double-tap is the explicit user choice.

### Optimistic toggle with revert-on-error

The UI flips immediately on double-tap, then `PATCH` is sent. On failure, the UI reverts and an alert is shown, matching the existing `markPrepared` error pattern.

### Scope: cards only

Table view retains its existing "Mark Prepared" button and text badge unchanged.

## Risks / Trade-offs

[Double-tap vs. single-click navigation] → Double-tap requires `touch-action: manipulation` to suppress mobile zoom; if a single tap lands on the card body (not the link), nothing happens until a second tap arrives within the window. Mitigation: keep the order link as the primary single-click target; double-tap is the toggle gesture.

[Two boolean fields] → Operators may confuse `printed` (label) vs `prepared` (picked/packed). Mitigation: clear UI labels ("Prepared" badge) and keep `printed` out of the cards view entirely.

[Prepared orders remain visible] → The grid may grow as orders accumulate prepared state. Mitigation: none needed for this change; operators can use search/filter.

[Badge icon-only] → Loses the explicit text state. Mitigation: `aria-label` and title attribute on the badge for screen readers and hover tooltip.

## Migration Plan

No data migration required — `prepared` defaults to `false`/`undefined` for existing orders, which renders as "Not prepared". Deploy as a frontend + API change; table view behavior is unaffected.

## Open Questions

None. All decisions from exploration are captured; no open unknowns that would change specs, approach, or task breakdown.
