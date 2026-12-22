"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, Circle, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { defaultTemplate } from "../lib/templates/index.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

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

interface OperationCardsProps {
  orders: OperationOrder[];
}

export default function OperationCards({ orders }: OperationCardsProps) {
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [view, setView] = useState<"table" | "cards">("cards");

  useEffect(() => {
    const saved = localStorage.getItem("operation-view");
    if (saved === "table" || saved === "cards") {
      setView(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("operation-view", view);
  }, [view]);

  const filtered = orders.filter(
    (o) =>
      !q ||
      `${o.ref} ${o.name} ${o.products}`
        .toLowerCase()
        .includes(q.toLowerCase()),
  );

  const totalOrders = orders.length;
  const preparedCount = orders.filter(
    (o) => prepared[o.id] ?? o.prepared,
  ).length;
  const unpreparedCount = totalOrders - preparedCount;

  const [sel, setSel] = useState<Set<string>>(new Set());

  const DOUBLE_TAP_THRESHOLD = 300;
  const [prepared, setPrepared] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    orders.forEach((o) => {
      initial[o.id] = o.prepared;
    });
    return initial;
  });
  const lastTap = useRef<Map<string, number>>(new Map());

  const toggle = (id: string) =>
    setSel((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const allOn = filtered.length > 0 && filtered.every((o) => sel.has(o.id));

  const print = () =>
    window.open(
      `/print?t=${defaultTemplate}&ids=${[...sel].join(",")}`,
      "_blank",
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

  const handleCardClick = (id: string) => {
    const now = Date.now();
    const last = lastTap.current.get(id) ?? 0;
    if (now - last < DOUBLE_TAP_THRESHOLD) {
      lastTap.current.delete(id);
      togglePrepared(id);
    } else {
      lastTap.current.set(id, now);
      setTimeout(() => lastTap.current.delete(id), DOUBLE_TAP_THRESHOLD);
    }
  };

  const togglePrepared = async (id: string) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    const current = prepared[id] ?? order.prepared;
    const next = !current;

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
        setPrepared((prev) => ({ ...prev, [id]: order.prepared }));
        alert(err.error || "Failed to update prepared state");
        return;
      }
    } catch {
      // Revert optimistic update
      setPrepared((prev) => ({ ...prev, [id]: order.prepared }));
      alert("Failed to update prepared state");
    }
  };

  const markAllPrepared = async () => {
    const ids = [...sel];
    setBusy((prev) => new Set([...prev, ...ids]));
    try {
      await Promise.all(
        ids.map((id) =>
          fetch(`/api/orders/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prepared: true }),
          }),
        ),
      );
      setSel(new Set());
    } catch {
      alert("Failed to mark selected orders as prepared");
    } finally {
      setBusy((prev) => {
        const next = new Set(prev);
        ids.forEach((id) => next.delete(id));
        return next;
      });
    }
  };

  const markAllUnprepared = async () => {
    const ids = [...sel];
    setBusy((prev) => new Set([...prev, ...ids]));
    try {
      await Promise.all(
        ids.map((id) =>
          fetch(`/api/orders/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prepared: false }),
          }),
        ),
      );
      setSel(new Set());
    } catch {
      alert("Failed to mark selected orders as unprepared");
    } finally {
      setBusy((prev) => {
        const next = new Set(prev);
        ids.forEach((id) => next.delete(id));
        return next;
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Overview stat strip */}
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 rounded-lg border border-border bg-card text-card-foreground shadow-sm p-4">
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
            Remaining
          </div>
          <div className="text-headline-large font-bold">{unpreparedCount}</div>
        </div>
      </div>

      <div className="rounded-lg border border-border shadow-sm">
        {/* Toolbar: Search group + View toggle group */}

        <div className="sticky -top-4 z-10 bg-card p-4 border-b/30 flex  gap-3 items-center flex-col">
          <div className="flex-wrap flex items-center gap-3 justify-between w-full">
            <div className="flex-1 min-w-50">
              <input
                placeholder="Search ref, name, products"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full px-2 py-1.5 border border-input rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 justify-between">
              <div className="flex items-center gap-1 border border-input rounded-md overflow-hidden">
                <button
                  onClick={() => setView("table")}
                  className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                    view === "table"
                      ? "bg-surface-variant text-accent"
                      : "text-foreground hover:bg-surface-variant"
                  }`}
                >
                  Table
                </button>
                <button
                  onClick={() => setView("cards")}
                  className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                    view === "cards"
                      ? "bg-surface-variant text-accent"
                      : "text-foreground hover:bg-surface-variant"
                  }`}
                >
                  Cards
                </button>
              </div>
              {filtered.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setSel(
                        allOn ? new Set() : new Set(filtered.map((o) => o.id)),
                      )
                    }
                    className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                      allOn
                        ? "bg-surface-variant text-accent"
                        : "text-foreground hover:bg-surface-variant"
                    }`}
                    aria-label={allOn ? "Deselect all" : "Select all"}
                  >
                    {allOn ? "Deselect all" : "Select all"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Actions group (visible only when ≥1 item selected) */}
          {sel.size > 0 && (
            <div className="bg-card w-full justify-between p-4 border-b/30 flex items-center gap-3">
              <span className="text-label-medium font-medium text-muted-foreground">
                {sel.size} selected
              </span>
              <Button onClick={print} size="sm" variant="outline">
                Print labels
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" aria-label="More actions">
                    <MoreHorizontal size={18} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="border border-border bg-card text-card-foreground shadow-lg rounded-lg p-1.5 min-w-[160px]">
                  <DropdownMenuItem
                    onClick={markAllPrepared}
                    disabled={busy.size > 0}
                    className="rounded-md px-3 py-2 text-sm font-medium text-foreground outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  >
                    {busy.size > 0 ? "Marking…" : "Mark prepared"}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={markAllUnprepared}
                    disabled={busy.size > 0}
                    className="rounded-md px-3 py-2 text-sm font-medium text-foreground outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  >
                    {busy.size > 0 ? "Marking…" : "Mark unprepared"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No orders to prepare.</p>
          </div>
        ) : view === "table" ? (
          <Table className="w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px] p-3">
                  <input
                    type="checkbox"
                    checked={allOn}
                    onChange={() =>
                      setSel(
                        allOn ? new Set() : new Set(filtered.map((o) => o.id)),
                      )
                    }
                    aria-label="Select all"
                    className="h-4 w-4 rounded border-input text-primary"
                  />
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  #
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  Customer
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  Products
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  Status
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  Prepared
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => (
                <TableRow
                  key={o.id}
                  className="border-b border-border hover:bg-surface-variant transition-colors duration-150"
                >
                  <TableCell className="w-[40px] p-3">
                    <input
                      type="checkbox"
                      checked={sel.has(o.id)}
                      onChange={() => toggle(o.id)}
                      className="h-4 w-4 rounded border-input text-primary"
                      aria-label={`Select ${o.ref}`}
                    />
                  </TableCell>
                  <TableCell className="p-3">
                    <Link
                      href={`/orders/${o.id}`}
                      className="text-primary font-medium hover:underline"
                    >
                      Order #{o.ref}
                    </Link>
                  </TableCell>
                  <TableCell className="p-3 font-medium">
                    {o.name || "—"}
                  </TableCell>
                  <TableCell className="p-3">{o.products}</TableCell>
                  <TableCell className="p-3">{o.status}</TableCell>
                  <TableCell className="p-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[24px] font-semibold border ${
                        o.printed
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {o.printed ? "PREPARED" : "NOT PREPARED"}
                    </span>
                  </TableCell>
                  <TableCell className="p-3 flex gap-2">
                    <Button
                      onClick={() => markPrepared(o.id)}
                      disabled={busy.has(o.id) || o.printed}
                      size="sm"
                    >
                      {busy.has(o.id) ? "Marking…" : "Mark Prepared"}
                    </Button>
                    <a
                      href={`/print?t=vertical&id=${o.id}`}
                      className="px-2 py-1 rounded-md border bg-transparent hover:bg-accent text-xs font-medium transition-colors text-center"
                    >
                      Print label
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 p-4 gap-6">
            {filtered.map((o) => {
              const orderPrepared = prepared[o.id] ?? o.prepared;
              return (
                <Card
                  key={o.id}
                  className="border-[1px] bg-card text-card-foreground shadow-sm overflow-hidden"
                  onClick={() => handleCardClick(o.id)}
                  style={{ touchAction: "manipulation" }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start  gap-2">
                        <Badge
                          variant={orderPrepared ? "default" : "destructive"}
                          className={
                            orderPrepared
                              ? "bg-green-100 text-green-700 border-green-200"
                              : undefined
                          }
                          aria-label={
                            orderPrepared ? "Prepared" : "Not prepared"
                          }
                          title={orderPrepared ? "Prepared" : "Not prepared"}
                        >
                          {orderPrepared ? (
                            <CheckCircle size={16} />
                          ) : (
                            <Circle size={16} />
                          )}
                        </Badge>
                        <Link
                          href={`/orders/${o.id}`}
                          className="text-sm text-muted-foreground hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Order #{o.ref}
                        </Link>
                      </div>
                      <input
                        type="checkbox"
                        checked={sel.has(o.id)}
                        onChange={(e) => {
                          e.stopPropagation();
                          toggle(o.id);
                        }}
                        className="h-4 w-4 rounded border-input text-primary shrink-0"
                        aria-label={`Select ${o.ref}`}
                      />
                    </div>
                    <CardTitle className="text-lg font-bold">
                      {o.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-1">
                      {o.cartItems.map((item, i) => (
                        <div key={i} className="font-medium">
                          {item.quantity}x
                          {item.options ? ` (${item.options}) ` : " "}
                          {item.name}
                        </div>
                      ))}
                    </div>
                    {o.notes && (
                      <div className="text-sm text-muted-foreground">
                        {o.notes}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
