import { load } from "../../../lib/store.ts";
import ConfirmationTable from "../../../components/ConfirmationTable.tsx";

export const dynamic = "force-dynamic";

interface ConfirmationOrder {
  id: string;
  ref: string | number;
  status: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  products: string;
  amount: string;
  printed: boolean;
  at: string;
}

export default async function ConfirmationPage() {
  const ordersRaw = await load<Record<string, any>>("orders", {});
  const orders = Object.values(ordersRaw) as any[];

  const list: ConfirmationOrder[] = orders
    .filter((o) => {
      const status = o.status || "pending";
      // Show only pending, rescheduled, attempt, and abandoned orders
      return ["pending", "rescheduled", "attempt", "abandoned"].includes(
        status,
      );
    })
    .sort((a, b) => Number(b.reference || 0) - Number(a.reference || 0))
    .map(
      (o): ConfirmationOrder => ({
        id: o._id,
        ref: o.reference,
        status: o.status || "pending",
        name: o.customer?.name || "",
        phone: o.customer?.phone || "",
        address: o.customer?.address || "",
        city: o.customer?.city || "",
        products: (o.cart || [])
          .map((l: any) => `${l.quantity}x ${l.product?.name || ""}`)
          .join(", "),
        amount:
          o.total?.totalPrice != null
            ? new Intl.NumberFormat("fr-TN", {
                style: "currency",
                currency: o.currencyCode || "TND",
              }).format(o.total.totalPrice)
            : "",
        printed: !!o.printed,
        at: o.createdAt,
      }),
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline-large">Confirmation</h1>
          <p className="text-body-large text-muted-foreground">
            Review orders before confirming. Confirmed orders move to Operation.
          </p>
          <p className="text-body-medium text-muted-foreground">
            {list.length} order{list.length !== 1 ? "s" : ""} to confirm
          </p>
        </div>
      </div>
      <ConfirmationTable orders={list} />
    </div>
  );
}
