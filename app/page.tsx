import { load } from "../lib/store.ts";
import type { ConvertyApiOrder } from "../lib/converty.ts";
import SyncButton from "../components/SyncButton";

export const dynamic = "force-dynamic";

interface OrderListItem {
  id: string;
  ref: string | number;
  status: string;
  name: string;
  printed: boolean;
  at: string;
}

export default async function Home() {
  const raw = await load<Record<string, ConvertyApiOrder>>("orders", {});
  const orders: OrderListItem[] = Object.values(raw).map((o) => ({
    id: o._id,
    ref: o.reference,
    status: o.status || "pending",
    name: o.customer?.name || "",
    printed: !!o.printed,
    at: o.createdAt,
  }));

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const confirmedCount = orders.filter(
    (o) => o.status === "confirmed" && !o.printed,
  ).length;
  const preparedCount = orders.filter((o) => !!o.printed).length;

  const recent = orders
    .slice()
    .sort((a, b) => Number(b.ref || 0) - Number(a.ref || 0))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-muted-foreground">
          Order fulfillment at a glance. Counts reflect the last sync.
        </p>
      </div>

      {/* Count cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Pending" value={pendingCount} />
        <StatCard label="Confirmed" value={confirmedCount} />
        <StatCard label="Prepared" value={preparedCount} />
      </div>

      {/* Recent orders */}
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        <h2 className="text-lg font-bold p-4 border-b">Recent orders</h2>
        {recent.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No orders yet. Click "Sync orders" to load.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3">#</th>
                <th className="text-left p-3">Customer</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((o) => (
                <tr
                  key={o.id}
                  className="border-b hover:bg-muted/50 transition-colors"
                >
                  <td className="p-3">{o.ref}</td>
                  <td className="p-3">{o.name || "—"}</td>
                  <td className="p-3">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Quick actions */}
      <div className="flex gap-3">
        <SyncButton />
        <a
          href="/print"
          className="px-4 py-2 rounded-md border bg-transparent hover:bg-accent transition-colors"
        >
          Print labels
        </a>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-4">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
