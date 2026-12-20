"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { ArrowsClockwise } from "@phosphor-icons/react";

interface SyncButtonProps {
  iconOnly?: boolean;
}

export default function SyncButton({ iconOnly = false }: SyncButtonProps) {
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
    <div className="flex items-end gap-3 w-full">
      <Button
        onClick={sync}
        disabled={busy}
        size={iconOnly ? "sm" : "default"}
        className={iconOnly ? "w-9 h-9 px-0" : "w-full"}
        aria-label="Sync orders"
      >
        {iconOnly ? (
          <ArrowsClockwise size={18} weight="fill" />
        ) : busy ? (
          "Syncing…"
        ) : (
          "Sync orders"
        )}
      </Button>
      {!iconOnly && msg && (
        <span className="text-label-medium text-muted-foreground">{msg}</span>
      )}
    </div>
  );
}
