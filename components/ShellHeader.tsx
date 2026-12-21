"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { List, Bell, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";
import { useDrawer } from "./DrawerProvider";

export default function ShellHeader({
  className,
}: { className?: string } = {}) {
  const { isOpen, onToggle } = useDrawer();
  const [syncing, setSyncing] = useState(false);
  const router = useRouter();

  async function sync() {
    setSyncing(true);
    try {
      const r = await fetch("/api/sync", { method: "POST" });
      if (r.ok) {
        router.refresh();
      }
    } finally {
      setSyncing(false);
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-60 h-16 flex items-center justify-between px-4 py-3 bg-card border-b border-border ${className ?? ""}`}
    >
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
        >
          <List size={20} />
        </Button>
        <div className="flex items-center gap-2">
          <img src="/icon.png" alt="Converty" width={24} height={24} />
          <span className="text-lg font-bold tracking-tight">Converty</span>
        </div>
      </div>
      <div>
        <Button variant="ghost" size="sm" aria-label="Notifications">
          <Bell size={20} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={sync}
          disabled={syncing}
          aria-label={syncing ? "Syncing…" : "Sync orders"}
        >
          <RotateCcw size={20} className={syncing ? "animate-spin" : ""} />
        </Button>
      </div>
    </header>
  );
}
