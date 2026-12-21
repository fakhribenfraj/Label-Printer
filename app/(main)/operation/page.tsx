import { load } from "../../../lib/store.ts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import OperationCards from "../../../components/OperationCards.tsx";
import ScrollToOrderListButton from "../../../components/ScrollToOrderListButton.tsx";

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

  // Showable pool: uploaded orders only (confirmed orders excluded)
  const showable = orders.filter(
    (o) => o.status === "uploaded",
  );

  // Overview stats over the showable pool
  const totalOrders = showable.length;
  const preparedCount = showable.filter((o) => o.prepared).length;
  const unpreparedCount = totalOrders - preparedCount;

  const list: OperationOrder[] = showable
    .sort((a, b) => Number(b.reference || 0) - Number(a.reference || 0))
    .map(
      (o): OperationOrder => ({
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
          .map((l: any) => `${l.quantity}x ${l.product?.name || ""}`)
          .join(", "),
        status: o.status || "pending",
        printed: !!o.printed,
        prepared: !!o.prepared,
        at: o.createdAt,
      }),
    );

  // Aggregate products to prepare: group by name + selected options,
  // sum quantities across non-prepared confirmed/uploaded orders.
  const aggregateMap = new Map<
    string,
    { quantity: number; name: string; options: string }
  >();

  list.forEach((o) => {
    if (o.prepared) return;
    (o.cartItems || []).forEach((item) => {
      const key = `${item.name}|${item.options}`;
      const existing = aggregateMap.get(key);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        aggregateMap.set(key, {
          quantity: item.quantity,
          name: item.name,
          options: item.options,
        });
      }
    });
  });

  const pickList = Array.from(aggregateMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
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

      {/* Overview stat strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm p-4">
          <div className="text-label-medium text-muted-foreground uppercase tracking-wider">
            Total orders
          </div>
          <div className="text-headline-large font-bold">{totalOrders}</div>
        </div>
        <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm p-4">
          <div className="text-label-medium text-muted-foreground uppercase tracking-wider">
            Prepared
          </div>
          <div className="text-headline-large font-bold">{preparedCount}</div>
        </div>
        <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm p-4">
          <div className="text-label-medium text-muted-foreground uppercase tracking-wider">
            Remaining unprepared
          </div>
          <div className="text-headline-large font-bold">{unpreparedCount}</div>
        </div>
      </div>

      {/* Section 1: Products to Prepare */}
      <section aria-label="Products to Prepare" id="products-to-prepare">
        <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="text-title-large">Products to Prepare</h2>
          </div>
          <div className="p-4">
            {pickList.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No products to prepare yet.
              </div>
            ) : (
              <Table>
                <TableHeader className="sticky top-0 z-10 border-b bg-surface-variant/50 backdrop-blur">
                  <TableRow>
                    <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                      quantity
                    </TableHead>
                    <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                      options
                    </TableHead>
                    <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                      name
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pickList.map((item) => (
                    <TableRow
                      key={`${item.name}|${item.options}`}
                      className="border-b border-border hover:bg-surface-variant transition-colors duration-150"
                    >
                      <TableCell className="p-3 text-center">
                        {item.quantity}x
                      </TableCell>
                      <TableCell className="p-3">{item.options}</TableCell>
                      <TableCell className="p-3 text-sm">{item.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            <ScrollToOrderListButton />
          </div>
        </div>
      </section>

      {/* Section 2: The Rest */}
      <section aria-label="Operation List" id="operation-list">
        <OperationCards orders={list} />
      </section>
    </div>
  );
}
