"use client";
import { useState, useEffect } from "react";

import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface OrderRow {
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

interface OrdersTableProps {
  orders: OrderRow[];
  templates: { id: string; name: string }[];
  syncedAt: string | number | null;
}

export default function OrdersTable({
  orders,
  templates,
  syncedAt,
}: OrdersTableProps) {
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [tab, setTab] = useState<"all" | "today">("all");
  const [printed, setPrinted] = useState<"unprepared" | "all">("unprepared");
  const [tpl, setTpl] = useState(templates[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [view, setView] = useState<"table" | "cards">("table");

  useEffect(() => {
    setView(window.innerWidth < 640 ? "cards" : "table");
  }, []);

  const ALLOWED_STATUSES = ["abandoned", "pending", "attempt", "rescheduled", "confirmed"];
  const today = new Date().toISOString().slice(0, 10);
  const rows = orders.filter((o) =>
    (status === "all" || ALLOWED_STATUSES.includes(o.status)) &&
    (!status || o.status === status) &&
    (!q || `${o.ref} ${o.name} ${o.phone} ${o.city}`.toLowerCase().includes(q.toLowerCase())) &&
    (tab === "all" || o.deliveryHandoverDate === today) &&
    (printed === "all" || !o.printed),
  );

  const toggle = (id: string) =>
    setSel((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const allOn = rows.length > 0 && rows.every((o) => sel.has(o.id));
  const print = () => window.open(`/print?t=${tpl}&ids=${[...sel].join(",")}`, "_blank");

  async function markPrinted() {
    setBusy(true);
    try {
      await Promise.all(
        [...sel].map((id) =>
          fetch(`/api/orders/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ printed: true }),
          })
        )
      );
      setSel(new Set());
      location.reload();
    } catch (e) {
      setMsg("Failed to mark orders as prepared");
      setBusy(false);
    }
  }

  async function sync() {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/sync", { method: "POST" });
    const j = await r.json();
    setMsg(r.ok ? `${j.count} orders synced` : j.error);
    setBusy(false);
    if (r.ok) location.reload();
  }

  return (
    <>
      <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-[200px]">
            <input
              placeholder="Search name, phone, city, #"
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
          <div className="flex items-center gap-1 border border-input rounded-md overflow-hidden">
            <button
              onClick={() => setTab("all")}
              className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                tab === "all"
                  ? "bg-surface-variant text-accent"
                  : "text-foreground hover:bg-surface-variant"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setTab("today")}
              className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                tab === "today"
                  ? "bg-surface-variant text-accent"
                  : "text-foreground hover:bg-surface-variant"
              }`}
            >
              Today
            </button>
          </div>
          <div className="flex items-center gap-1 border border-input rounded-md overflow-hidden">
            <button
              onClick={() => setPrinted("unprepared")}
              className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                printed === "unprepared"
                  ? "bg-surface-variant text-accent"
                  : "text-foreground hover:bg-surface-variant"
              }`}
            >
              Unprepared
            </button>
            <button
              onClick={() => setPrinted("all")}
              className={`px-3 py-1.5 text-label-medium font-medium transition-all duration-150 ${
                printed === "all"
                  ? "bg-surface-variant text-accent"
                  : "text-foreground hover:bg-surface-variant"
              }`}
            >
              All
            </button>
          </div>
          {rows.length > 0 && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={allOn}
                onChange={() =>
                  setSel(allOn ? new Set() : new Set(rows.map((o) => o.id)))
                }
                aria-label="Select all"
                className="h-4 w-4 rounded border-input text-primary"
              />
              <span className="text-label-medium text-muted-foreground">Select all</span>
            </div>
          )}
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
          <Button onClick={sync} disabled={busy} size="sm">
            {busy ? "Syncing…" : "Sync orders"}
          </Button>
          <span className="text-label-medium text-muted-foreground">
            {msg ||
              (syncedAt
                ? `Last sync ${new Date(syncedAt).toLocaleString()}`
                : "Not synced yet")}
          </span>
        </div>
        <div className="sticky top-0 z-10 flex flex-wrap gap-3 items-center p-3 border-b border-border bg-surface-variant/50 backdrop-blur">
          <div className="min-w-[180px]">
            <select
              value={tpl}
              onChange={(e) => setTpl(e.target.value)}
              className="w-full px-2 py-1.5 border border-input rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <Button onClick={print} disabled={!sel.size} size="sm">
            Print {sel.size || ""} label{sel.size === 1 ? "" : "s"}
          </Button>
          <Button
            onClick={markPrinted}
            disabled={!sel.size || busy}
            variant="default"
            className="bg-primary text-primary-foreground hover:bg-primary/90 size-sm"
            size="sm"
          >
            {busy ? "Marking…" : "Mark as prepared"}
          </Button>
        </div>

        {view === "table" ? (
          <Table className="w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px] p-3">
                  <input
                    type="checkbox"
                    checked={allOn}
                    onChange={() =>
                      setSel(allOn ? new Set() : new Set(rows.map((o) => o.id)))
                    }
                    aria-label="Select all"
                    className="h-4 w-4 rounded border-input text-primary"
                  />
                </TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">#</TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">Customer</TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">Phone</TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">City</TableHead>
                <TableHead className="p-3 text-right text-label-medium uppercase tracking-wider">Total</TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">Status</TableHead>
                <TableHead className="p-3 text-label-medium uppercase tracking-wider">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((o) => (
                <TableRow key={o.id} className="border-b border-border hover:bg-surface-variant transition-colors duration-150">
                  <TableCell className="w-[40px] p-3">
                    <input
                      type="checkbox"
                      checked={sel.has(o.id)}
                      onChange={() => toggle(o.id)}
                      className="h-4 w-4 rounded border-input text-primary"
                    />
                  </TableCell>
                  <TableCell className="p-3">
                    <a
                      href={`/orders/${o.id}`}
                      className="text-primary font-medium hover:underline"
                    >
                      {o.ref}{o.printed ? " ✓" : ""}
                    </a>
                  </TableCell>
                  <TableCell className="p-3 font-medium">{o.name}</TableCell>
                  <TableCell className="p-3">{o.phone}</TableCell>
                  <TableCell className="p-3">{o.city}</TableCell>
                  <TableCell className="p-3 text-right font-mono text-sm">
                    {o.total} {o.cur}
                  </TableCell>
                  <TableCell className="p-3">
                    {o.status}
                    {o.printed ? (
                      <span className="ml-1 inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-green-100 text-green-700 border border-green-200">
                        PREPARED
                      </span>
                    ) : (
                      <span className="ml-1 inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-red-100 text-red-700 border border-red-200">
                        NOT PREPARED
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="p-3 text-sm">
                    {new Date(o.at).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {rows.map((o) => {
              const isPrepared = !!o.printed;
              return (
                <Card key={o.id} className="border border-border shadow-sm">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <a
                          href={`/orders/${o.id}`}
                          className="text-primary font-medium hover:underline"
                        >
                          {o.ref}{isPrepared ? " ✓" : ""}
                        </a>
                        <div className="mt-1 text-body-large text-foreground">
                          {o.name || "—"}
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={sel.has(o.id)}
                        onChange={() => toggle(o.id)}
                        className="h-4 w-4 rounded border-input text-primary mt-0.5"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-xs text-muted-foreground">{o.phone}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {o.items.map((it, i) => (
                        <div key={i} className="mb-1">
                          {it}
                        </div>
                      ))}
                      {!o.items.length && (
                        <span className="text-muted-foreground italic">No items</span>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center pt-2">
                    <span className="text-body-large font-bold text-foreground">
                      {o.total} {o.cur}
                    </span>
                    <span className="text-label-medium text-muted-foreground">
                      {new Date(o.at).toLocaleDateString()}
                    </span>
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        isPrepared
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {isPrepared ? "PREPARED" : o.status || "NOT PREPARED"}
                    </span>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}

        {!rows.length && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-body-large text-muted-foreground">
              No orders. Click "Sync orders".
            </p>
          </div>
        )}
      </div>
    </>
  );
}
