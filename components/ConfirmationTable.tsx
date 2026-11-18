"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";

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

interface ConfirmationTableProps {
  orders: ConfirmationOrder[];
}

const ALLOWED_STATUSES = ["pending", "abandoned", "attempt", "rescheduled"];

export default function ConfirmationTable({ orders }: ConfirmationTableProps) {
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  const filtered = orders.filter((o) =>
    (!status || o.status === status) &&
    (!q ||
      `${o.ref} ${o.name} ${o.phone} ${o.address} ${o.city}`
        .toLowerCase()
        .includes(q.toLowerCase())),
  );

  const confirmOrder = async (id: string) => {
    setBusy((prev) => new Set([...prev, id]));
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "confirmed" }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to confirm order");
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
      alert("Failed to confirm order");
    }
  };

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-body-large text-muted-foreground">
          No orders to confirm.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
      <div className="p-4 border-b border-border flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[200px]">
          <input
            placeholder="Search ref, name, phone, address, city"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full px-2 py-1.5 border border-input rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-2 py-1.5 border border-input rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="all">All statuses</option>
          {ALLOWED_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40px]"></TableHead>
            <TableHead className="text-label-medium uppercase tracking-wider">#</TableHead>
            <TableHead className="text-label-medium uppercase tracking-wider">Customer</TableHead>
            <TableHead className="text-label-medium uppercase tracking-wider">Phone</TableHead>
            <TableHead className="text-label-medium uppercase tracking-wider">Address</TableHead>
            <TableHead className="text-label-medium uppercase tracking-wider">Products</TableHead>
            <TableHead className="text-right text-label-medium uppercase tracking-wider">Amount</TableHead>
            <TableHead className="text-right text-label-medium uppercase tracking-wider">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((o) => (
            <TableRow key={o.id} className="border-b border-border hover:bg-surface-variant transition-colors duration-150">
              <TableCell className="w-[40px] p-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input text-primary"
                  aria-label={`Select ${o.ref}`}
                />
              </TableCell>
              <TableCell className="p-3">
                <Link
                  href={`/orders/${o.id}`}
                  className="text-primary font-medium hover:underline"
                >
                  {o.ref}
                </Link>
              </TableCell>
              <TableCell className="p-3 font-medium">{o.name}</TableCell>
              <TableCell className="p-3">{o.phone}</TableCell>
              <TableCell className="p-3">{o.address}</TableCell>
              <TableCell className="p-3 max-w-[200px] truncate">{o.products}</TableCell>
              <TableCell className="p-3 text-right font-mono text-sm">{o.amount}</TableCell>
              <TableCell className="p-3 text-right">
                <Button
                  size="sm"
                  onClick={() => confirmOrder(o.id)}
                  disabled={busy.has(o.id) || o.status === "confirmed"}
                >
                  {busy.has(o.id) ? "Confirming…" : "Confirm"}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
