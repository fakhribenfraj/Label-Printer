"use client";

import { useState } from "react";
import PickListTable from "./PickListTable";
import OperationCards from "./OperationCards";
import ScrollToOrderButton from "./ScrollToOrderListButton";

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

interface OperationManagerProps {
  initialOrders: OperationOrder[];
}

export default function OperationManager({
  initialOrders,
}: OperationManagerProps) {
  const [prepared, setPrepared] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    initialOrders.forEach((o) => {
      initial[o.id] = o.prepared;
    });
    return initial;
  });

  const togglePrepared = async (id: string, next: boolean) => {
    // Optimistic update
    setPrepared((prev) => ({ ...prev, [id]: next }));

    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prepared: next }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        // Revert optimistic update
        setPrepared((prev) => ({ ...prev, [id]: !next }));
        alert(err.error || "Failed to update prepared state");
        return false;
      }
      return true;
    } catch {
      // Revert optimistic update
      setPrepared((prev) => ({ ...prev, [id]: !next }));
      alert("Failed to update prepared state");
      return false;
    }
  };

  const orders = initialOrders.map((o) => ({
    ...o,
    prepared: prepared[o.id] ?? o.prepared,
  }));

  return (
    <div className="space-y-6">
      {/* Section 1: Products to Prepare */}
      <section aria-label="Products to Prepare" id="products-to-prepare">
        <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="text-title-large">Products to Prepare</h2>
          </div>
          <div className="p-4">
            <PickListTable orders={orders} />
            <ScrollToOrderButton />
          </div>
        </div>
      </section>

      {/* Section 2: Operation List */}
      <section aria-label="Operation List" id="operation-list">
        <OperationCards
          orders={orders}
          prepared={prepared}
          togglePrepared={togglePrepared}
        />
      </section>
    </div>
  );
}
