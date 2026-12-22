import { load } from "../../../lib/store.ts";
import OperationManager from "../../../components/OperationManager";

export const dynamic = "force-dynamic";

interface OperationOrder {
  id: string;
  ref: string | number;
  name: string;
  products: string;
  cartItems: Array<{ quantity: number; name: string; options: string; pricePerUnit: string | number }>;
  notes: string;
  status: string;
  printed: boolean;
  prepared: boolean;
  at: string;
}

export default async function OperationPage() {
  const ordersRaw = await load<Record<string, any>>("orders", {});
  const orders = Object.values(ordersRaw) as any[];

  // Showable pool: uploaded orders only (confirmed orders excluded)
  const showable = orders.filter((o) => o.status === "uploaded");

  const list: OperationOrder[] = showable
    .sort((a, b) => Number(b.reference || 0) - Number(a.reference || 0))
    .map(
      (o): OperationOrder => ({
        id: o._id,
        ref: o.reference,
        name: o.customer?.name || "",
        notes: o.note || "",
        cartItems: (o.cart || []).map((l: any) => ({
          quantity: l.quantity,
          name: l.product?.name || "",
          options: (l.selectedVariants || [])
            .map((v: any) => v.value)
            .filter(Boolean)
            .join(", "),
          pricePerUnit: l.pricePerUnit ?? "",
        })),
        products: (o.cart || [])
          .map((l: any) => `${l.quantity}x ${l.product?.name || ""}`)
          .join(", "),
        status: o.status || "pending",
        printed: !!o.printed,
        prepared: !!o.prepared,
        at: o.createdAt,
      }),
    );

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

      <OperationManager initialOrders={list} />
    </div>
  );
}
