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
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  const filtered = orders.filter((o) =>
    (!status || status === "all" || o.status === status) &&
    (!q ||
      `${o.ref} ${o.name} ${o.phone} ${o.address} ${o.city}`
        .toLowerCase()
        .includes(q.toLowerCase())),
  );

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
      {filtered.length === 0 ? (
        <div className="p-12 flex flex-col items-center justify-center text-center">
          <p className="text-body-large text-muted-foreground">
            No orders to confirm.
          </p>
        </div>
      ) : (
        <Table>
        <TableHeader className="sticky top-0 z-10 border-b bg-surface-variant/50 backdrop-blur">
          <TableRow>
            <TableHead className="w-[40px] p-3"></TableHead>
            <TableHead className="p-3 text-label-medium uppercase tracking-wider">#</TableHead>
            <TableHead className="p-3 text-label-medium uppercase tracking-wider">Customer</TableHead>
            <TableHead className="p-3 text-label-medium uppercase tracking-wider">Phone</TableHead>
            <TableHead className="p-3 text-label-medium uppercase tracking-wider">Address</TableHead>
            <TableHead className="p-3 text-label-medium uppercase tracking-wider">Products</TableHead>
            <TableHead className="p-3 text-left text-label-medium uppercase tracking-wider">Status</TableHead>
            <TableHead className="p-3 text-right text-label-medium uppercase tracking-wider">Amount</TableHead>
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
              <TableCell className="p-3 text-left capitalize">{o.status}</TableCell>
              <TableCell className="p-3 text-right font-mono text-sm">{o.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      )}
    </div>
  );
}
