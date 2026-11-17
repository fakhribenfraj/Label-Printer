"use client";
import { useState, useEffect, type CSSProperties } from "react";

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

export default function OrdersTable({ orders, templates, syncedAt }: OrdersTableProps) {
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

  const ALLOWED_STATUSES = ["abandoned", "pending", "attempt", "rescheduled"];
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

  const bar: CSSProperties = { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", margin: "12px 0" };
  const cell: CSSProperties = { padding: "10px 12px", borderBottom: "1px solid #e3e3e3", textAlign: "left" };
  const card: CSSProperties = {
    border: "1px solid #e3e3e3",
    borderRadius: 10,
    padding: 12,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };
  const cardsGrid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 };
  const pill: CSSProperties = { display: "inline-block", padding: "2px 8px", borderRadius: 12, fontSize: 11, fontWeight: 600 };

  const toggleBtn = (active: boolean, label: string, onClick: () => void) => (
    <button
      onClick={onClick}
      style={{
        padding: "4px 10px",
        border: "none",
        background: active ? "#eef" : "#fff",
        cursor: "pointer",
        fontSize: 13,
        borderRadius: 0,
      }}
    >
      {label}
    </button>
  );

  return (
    <>
      <div style={bar}>
        <input
          placeholder="Search name, phone, city, #"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ padding: 6, minWidth: 240 }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: 6 }}>
          <option value="all">All statuses</option>
          {ALLOWED_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div style={{ display: "flex", gap: 4, border: "1px solid #e3e3e3", borderRadius: 4, overflow: "hidden" }}>
          <button
            onClick={() => setTab("all")}
            style={{ padding: "4px 10px", border: "none", background: tab === "all" ? "#eef" : "#fff", cursor: "pointer", fontSize: 13 }}
          >
            All
          </button>
          <button
            onClick={() => setTab("today")}
            style={{ padding: "4px 10px", border: "none", background: tab === "today" ? "#eef" : "#fff", cursor: "pointer", fontSize: 13 }}
          >
            Today
          </button>
        </div>
        <div style={{ display: "flex", gap: 4, border: "1px solid #e3e3e3", borderRadius: 4, overflow: "hidden" }}>
          <button
            onClick={() => setPrinted("unprepared")}
            style={{ padding: "4px 10px", border: "none", background: printed === "unprepared" ? "#eef" : "#fff", cursor: "pointer", fontSize: 13 }}
          >
            Unprepared
          </button>
          <button
            onClick={() => setPrinted("all")}
            style={{ padding: "4px 10px", border: "none", background: printed === "all" ? "#eef" : "#fff", cursor: "pointer", fontSize: 13 }}
          >
            All
          </button>
        </div>
        {rows.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input
              type="checkbox"
              checked={allOn}
              onChange={() => setSel(allOn ? new Set() : new Set(rows.map((o) => o.id)))}
              aria-label="Select all"
            />
            <span style={{ fontSize: 12, color: "#666" }}>Select all</span>
          </div>
        )}
        <div style={{ display: "flex", gap: 4, border: "1px solid #e3e3e3", borderRadius: 4, overflow: "hidden" }}>
          {toggleBtn(view === "table", "Table", () => setView("table"))}
          {toggleBtn(view === "cards", "Cards", () => setView("cards"))}
        </div>
        <button onClick={sync} disabled={busy}>
          {busy ? "Syncing…" : "Sync orders"}
        </button>
        <span style={{ color: "#666", fontSize: 13 }}>
          {msg || (syncedAt ? `Last sync ${new Date(syncedAt).toLocaleString()}` : "Not synced yet")}
        </span>
      </div>
      <div style={{ ...bar, position: "sticky", top: 0, background: "#fff", padding: "8px 0" }}>
        <select value={tpl} onChange={(e) => setTpl(e.target.value)} style={{ padding: 6 }}>
          {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <button onClick={print} disabled={!sel.size}>
          Print {sel.size || ""} label{sel.size === 1 ? "" : "s"}
        </button>
        <button
          onClick={markPrinted}
          disabled={!sel.size || busy}
          style={{ marginLeft: 8, background: "#059669", color: "#fff" }}
        >
          {busy ? "Marking…" : "Mark as prepared"}
        </button>
      </div>

      {view === "table" ? (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr>
              <th style={cell}>
                <input
                  type="checkbox"
                  checked={allOn}
                  onChange={() =>
                    setSel(allOn ? new Set() : new Set(rows.map((o) => o.id)))
                  }
                  aria-label="Select all"
                />
              </th>
              {["#", "Customer", "Phone", "City", "Total", "Status", "Date"].map((h) => (
                <th key={h} style={cell}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td style={cell}>
                  <input
                    type="checkbox"
                    checked={sel.has(o.id)}
                    onChange={() => toggle(o.id)}
                  />
                </td>
                <td style={cell}>
                  <a
                    href={`/orders/${o.id}`}
                    style={{
                      textDecoration: "none",
                      color: "#0066cc",
                      fontWeight: 500,
                    }}
                  >
                    {o.ref}{o.printed ? " ✓" : ""}
                  </a>
                </td>
                <td style={cell}>{o.name}</td>
                <td style={cell}>{o.phone}</td>
                <td style={cell}>{o.city}</td>
                <td style={cell}>
                  {o.total} {o.cur}
                </td>
                <td style={cell}>
                  {o.status}
                  {o.printed ? (
                    <span style={{ color: "#059669", fontWeight: "bold", marginLeft: 4, fontSize: 11 }}>
                      PREPARED
                    </span>
                  ) : (
                    <span style={{ color: "#DC2626", fontWeight: "bold", marginLeft: 4, fontSize: 11 }}>
                      NOT PREPARED
                    </span>
                  )}
                </td>
                <td style={cell}>{new Date(o.at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={cardsGrid}>
          {rows.map((o) => {
            const isPrepared = !!o.printed;
            return (
              <div key={o.id} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <a
                      href={`/orders/${o.id}`}
                      style={{ textDecoration: "none", color: "#0066cc", fontWeight: 600, fontSize: 14 }}
                    >
                      {o.ref}{isPrepared ? " ✓" : ""}
                    </a>
                    <div style={{ marginTop: 4, fontSize: 13, color: "#333", fontWeight: 500 }}>{o.name || "—"}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={sel.has(o.id)}
                    onChange={() => toggle(o.id)}
                    style={{ width: 18, height: 18, marginTop: 2 }}
                  />
                </div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{o.phone}</div>
                <div style={{ fontSize: 12.5, color: "#555", lineHeight: 1.4, marginTop: 6 }}>
                  {o.items.map((it, i) => (
                    <span key={i} style={{ display: "block", marginBottom: 2 }}>{it}</span>
                  ))}
                  {!o.items.length && <span style={{ color: "#999", fontStyle: "italic" }}>No items</span>}
                </div>
                <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>{o.total} {o.cur}</span>
                  <span style={{ fontSize: 12, color: "#888" }}>{new Date(o.at).toLocaleDateString()}</span>
                </div>
                <span
                  style={{
                    ...pill,
                    background: isPrepared ? "#e7f7ef" : "#fdecea",
                    color: isPrepared ? "#059669" : "#b00020",
                    border: `1px solid ${isPrepared ? "#bbf0c8" : "#f5c6c1"}`,
                    marginTop: 6,
                    alignSelf: "flex-start",
                  }}
                >
                  {isPrepared ? "PREPARED" : o.status || "NOT PREPARED"}
                </span>
              </div>
            );
          })}
        </div>
      )}
      {!rows.length && <p>No orders. Click "Sync orders".</p>}
    </>
  );
}
