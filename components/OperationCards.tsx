"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";

interface OperationOrder {
  id: string;
  ref: string | number;
  name: string;
  products: string;
  printed: boolean;
  at: string;
}

interface OperationCardsProps {
  orders: OperationOrder[];
}

export default function OperationCards({ orders }: OperationCardsProps) {
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");

  const filtered = orders.filter((o) =>
    !q ||
      `${o.ref} ${o.name} ${o.products}`.toLowerCase().includes(q.toLowerCase()),
  );

  const markPrepared = async (id: string) => {
    setBusy((prev) => new Set([...prev, id]));
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ printed: true }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to mark as prepared");
        return;
      }
      setBusy((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch {
      setBusy((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      alert("Failed to mark as prepared");
    }
  };

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No orders to prepare.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-4 border-b flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[200px]">
          <input
            placeholder="Search ref, name, products"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full px-2 py-1.5 border border-input rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((o) => (
          <Card
            key={o.id}
            className="border-[1px] bg-card text-card-foreground shadow-sm overflow-hidden"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold">{o.name}</CardTitle>
              <Link
                href={`/orders/${o.id}`}
                className="text-sm text-primary hover:underline"
              >
                Order #{o.ref}
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-sm text-muted-foreground">
                  Products to prepare:
                </span>
                <span className="text-sm font-medium max-w-none">
                  {o.products}
                </span>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button
                onClick={() => markPrepared(o.id)}
                disabled={busy.has(o.id) || o.printed}
                className="flex-1"
              >
                {busy.has(o.id) ? "Marking…" : "Mark Prepared"}
              </Button>
              <a
                href={`/print?t=vertical&id=${o.id}`}
                className="flex-1 px-4 py-2 rounded-md border bg-transparent hover:bg-accent text-sm font-medium transition-colors text-center"
              >
                Print label
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
