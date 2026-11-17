import { load } from "../lib/store.ts";
import { isConnected } from "../lib/converty.ts";
import { templates } from "../lib/templates/index.tsx";
import OrdersTable from "../components/OrdersTable.tsx";
import type { ConvertyApiOrder } from "../lib/converty.ts";

export const dynamic = "force-dynamic";

interface OrderListItem {
  id: string;
  ref: string | number;
  status: string;
  name: string;
  phone: string;
  city: string;
  total: string | number | undefined;
  cur: string | undefined;
  at: string;
  printed: boolean;
  deliveryHandoverDate?: string | null;
  items: string[];
}

const AuthError = ({ message }: { message: string }) => (
  <p
    role="alert"
    style={{
      color: "#b00020",
      background: "#fdecea",
      border: "1px solid #f5c6c1",
      padding: "8px 12px",
      borderRadius: 6,
    }}
  >
    Converty connection failed: {message}
  </p>
);

interface PageProps {
  searchParams: Promise<{ auth_error?: string } | null>;
}

export default async function Home({ searchParams }: PageProps) {
  const sp = await searchParams;
  const authError = sp?.auth_error;
  const banner = authError ? <AuthError message={authError} /> : null;
  if (!(await isConnected())) {
    return (
      <>
        <h1>Étiquettes Converty</h1>
        {banner}
        <p>Connect your store to start printing labels.</p>
        <a href="/api/auth/install">Connect Converty</a>
      </>
    );
  }
  const orders = (Object.values(
    await load<Record<string, ConvertyApiOrder>>("orders", {}),
  ) as ConvertyApiOrder[]).sort((a, b) => Number(b.reference) - Number(a.reference));
  const meta = await load<{ syncedAt?: number | null }>("meta", {});
  const list: OrderListItem[] = orders.map((o) => ({
    id: o._id,
    ref: o.reference,
    status: o.status || "",
    name: o.customer?.name || "",
    phone: o.customer?.phone || "",
    city: o.customer?.city || "",
    total: o.total?.totalPrice ?? undefined,
    cur: o.currencyCode ?? undefined,
    at: o.createdAt,
    printed: !!o.printed,
    deliveryHandoverDate: o.deliveryHandoverDate ?? null,
    items: (o.cart || []).map((l) => {
      const v = (l.selectedVariants || []).map((x) => x.value).filter(Boolean).join(", ");
      return `${l.quantity}x ${l.product?.name || ""}${v ? ` (${v})` : ""}`;
    }),
  }));
  const tpls = Object.entries(templates).map(([id, t]) => ({ id, name: t.name }));
  return (
    <>
      <h1 style={{ marginTop: 0 }}>Étiquettes Converty</h1>
      {banner}
      <OrdersTable orders={list} templates={tpls} syncedAt={meta.syncedAt || null} />
    </>
  );
}
