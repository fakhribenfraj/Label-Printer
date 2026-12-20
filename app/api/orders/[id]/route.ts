import { NextResponse } from "next/server";
import { load } from "../../../../lib/store.ts";
import { updateOrderFields } from "../../../../lib/converty.ts";
import type { ConvertyApiOrder } from "../../../../lib/converty.ts";
import { ALLOWED_STATUSES } from "../../../../lib/converty.ts";

// Valid status transitions in the operator workflow.
// pending -> confirmed -> prepared
const VALID_TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed"],
  confirmed: ["prepared"],
  uploaded: ["prepared"],
};

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  let body: { status?: string; printed?: boolean; prepared?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { status, printed, prepared } = body;

  if (status === undefined && printed === undefined && prepared === undefined) {
    return NextResponse.json(
      { error: "At least one of 'status' or 'printed' is required" },
      { status: 400 },
    );
  }

  // Load existing order
  const orders = await load<Record<string, ConvertyApiOrder>>("orders", {});
  const existing = orders[id];
  if (!existing) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  // Validate status transition
  if (status !== undefined && status !== existing.status) {
    const allowed = VALID_TRANSITIONS[existing.status ?? ""] ?? [];
    if (!allowed.includes(status)) {
      return NextResponse.json(
        {
          error: `Invalid status transition from "${existing.status}" to "${status}"`,
          allowedTransitions: allowed,
        },
        { status: 400 },
      );
    }
    if (!ALLOWED_STATUSES.includes(status as any)) {
      return NextResponse.json(
        { error: `Status "${status}" is not allowed` },
        { status: 400 },
      );
    }
  }

  // printed=true requires confirmed or uploaded status
  if (printed === true && existing.status !== "confirmed" && existing.status !== "uploaded") {
    return NextResponse.json(
      {
        error: "Cannot mark as prepared without confirming first",
      },
      { status: 400 },
    );
  }

  // prepared=true requires confirmed or uploaded status
  if (prepared === true && existing.status !== "confirmed" && existing.status !== "uploaded") {
    return NextResponse.json(
      {
        error: "Cannot mark as prepared without confirming first",
      },
      { status: 400 },
    );
  }

  // Build updates from only the fields actually provided, so undefined
  // fields don't wipe out existing values (e.g. status) in the store.
  const updates: Record<string, unknown> = {};
  if (status !== undefined) updates.status = status;
  if (printed !== undefined) updates.printed = printed;
  if (prepared !== undefined) updates.prepared = prepared;

  await updateOrderFields(id, updates);

  return NextResponse.json({ ok: true, id });
}
