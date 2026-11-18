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

  // Default to cards on mobile for better small-screen UX; manual toggle is respected.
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
      setMsg("Failed to mark orders as printed");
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
      <div className="flex flex-wrap gap-3 items-center mb-4">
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
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === "all"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTab("today")}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === "today"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
            }`}
          >
            Today
          </button>
        </div>
        <div className="flex items-center gap-1 border border-input rounded-md overflow-hidden">
          <button
            onClick={() => setPrinted("unprepared")}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              printed === "unprepared"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
            }`}
          >
            Unprepared
          </button>
          <button
            onClick={() => setPrinted("all")}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              printed === "all"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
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
            <span className="text-xs text-muted-foreground">Select all</span>
          </div>
        )}
        <div className="flex items-center gap-1 border border-input rounded-md overflow-hidden">
          <button
            onClick={() => setView("table")}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              view === "table"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
            }`}
          >
            Table
          </button>
          <button
            onClick={() => setView("cards")}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              view === "cards"
                ? "bg-accent text-accent-foreground"
                : "text-foreground hover:bg-accent"
            }`}
          >
            Cards
          </button>
        </div>
        <Button onClick={sync} disabled={busy} size="sm">
          {busy ? "Syncing…" : "Sync orders"}
        </Button>
        <span className="text-xs text-muted-foreground">
          {msg ||
            (syncedAt
              ? `Last sync ${new Date(syncedAt).toLocaleString()}`
              : "Not synced yet")}
        </span>
      </div>
      <div className="sticky top-0 z-10 flex flex-wrap gap-3 items-center mb-2 pb-1.5 bg-background/95 backdrop-blur border-b border-border">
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
          className="bg-green-600 text-white hover:bg-green-700"
          size="sm"
        >
          {busy ? "Marking…" : "Mark as prepared"}
        </Button>
      </div>

      {view === "table" ? (
        <Table className="w-full text-sm">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]">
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
              <TableHead>#</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>City</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((o) => (
              <TableRow key={o.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="w-[40px]">
                  <input
                    type="checkbox"
                    checked={sel.has(o.id)}
                    onChange={() => toggle(o.id)}
                    className="h-4 w-4 rounded border-input text-primary"
                  />
                </TableCell>
                <TableCell>
                  <a
                    href={`/orders/${o.id}`}
                    className="text-primary font-medium hover:underline"
                  >
                    {o.ref}{o.printed ? " ✓" : ""}
                  </a>
                </TableCell>
                <TableCell className="font-medium">{o.name}</TableCell>
                <TableCell>{o.phone}</TableCell>
                <TableCell>{o.city}</TableCell>
                <TableCell className="text-right font-mono">
                  {o.total} {o.cur}
                </TableCell>
                <TableCell>
                  {o.status}
                  {o.printed ? (
                    <span className="ml-1 text-[10px] font-bold text-green-600">
                      PREPARED
                    </span>
                  ) : (
                    <span className="ml-1 text-[10px] font-bold text-red-600">
                      NOT PREPARED
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  {new Date(o.at).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {rows.map((o) => {
            const isPrepared = !!o.printed;
            return (
              <Card key={o.id} className="border border-border shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <a
                        href={`/orders/${o.id}`}
                        className="text-primary font-semibold hover:underline"
                      >
                        {o.ref}{isPrepared ? " ✓" : ""}
                      </a>
                      <div className="mt-1 text-sm font-medium text-foreground">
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
                  <span className="text-sm font-bold text-foreground">
                    {o.total} {o.cur}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(o.at).toLocaleDateString()}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      isPrepared
                        ? "bg-green-100 text-green-700 border border-green-200"
                        : "bg-red-100 text-red-700 border border-red-200"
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
          <p className="text-muted-foreground">
            No orders. Click "Sync orders".
          </p>
        </div>
      )}
    </>
  );
}
