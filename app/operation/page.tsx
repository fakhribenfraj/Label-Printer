import { load } from "../../lib/store.ts";
import OperationCards from "../../components/OperationCards.tsx";

export const dynamic = "force-dynamic";

interface OperationOrder {
  id: string;
  ref: string | number;
  name: string;
  products: string;
  cartItems: Array<{ quantity: number; name: string; options: string }>;
  notes: string;
  status: string;
  printed: boolean;
  prepared: boolean;
  at: string;
}

export default async function OperationPage() {
  const ordersRaw = await load<Record<string, any>>("orders", {});
  const orders = Object.values(ordersRaw) as any[];

  const list: OperationOrder[] = orders
    .filter((o) => {
      // Show all confirmed or uploaded orders regardless of prepared state
      return o.status === "confirmed" || o.status === "uploaded";
    })
    .sort((a, b) => Number(b.reference || 0) - Number(a.reference || 0))
    .map((o): OperationOrder => ({
      id: o._id,
      ref: o.reference,
      name: o.customer?.name || "",
      notes: o.customer?.note || o.notes || "",
      cartItems: (o.cart || []).map((l: any) => ({
        quantity: l.quantity,
        name: l.product?.name || "",
        options: (l.selectedOptionsPerItem || [])
          .flat()
          .filter(Boolean)
          .join(", "),
      })),
      products: (o.cart || [])
        .map(
          (l: any) =>
            `${l.quantity}x ${l.product?.name || ""}`,
        )
        .join(", "),
      status: o.status || "pending",
      printed: !!o.printed,
      prepared: !!o.prepared,
      at: o.createdAt,
    }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline-large">Operation</h1>
          <p className="text-body-large text-muted-foreground">
            Pick and pack products for confirmed orders.
          </p>
        </div>
      </div>
      <OperationCards orders={list} />
    </div>
  );
}
