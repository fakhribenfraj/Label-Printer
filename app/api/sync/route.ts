import { NextResponse } from "next/server";
import { syncOrders } from "../../../lib/converty.ts";

export async function POST() {
  try { return NextResponse.json({ count: await syncOrders() }); }
  catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 }); }
}
