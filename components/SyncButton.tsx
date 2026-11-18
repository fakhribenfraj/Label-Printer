"use client";

import { useState } from "react";

export default function SyncButton() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function sync() {
    setBusy(true);
    setMsg("");
    try {
      const r = await fetch("/api/sync", { method: "POST" });
      const j = await r.json();
      if (r.ok) {
        setMsg(`${j.count} orders synced`);
      } else {
        setMsg(j.error || "Sync failed");
      }
    } catch {
      setMsg("Sync failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-end gap-3">
      <button
        onClick={sync}
        disabled={busy}
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {busy ? "Syncing…" : "Sync orders"}
      </button>
      {msg && (
        <span className="text-sm text-muted-foreground">{msg}</span>
      )}
    </div>
  );
}
