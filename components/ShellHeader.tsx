"use client";

import { List, Bell } from "@phosphor-icons/react";
import { Button } from "./ui/button";
import { useDrawer } from "./DrawerProvider";

export default function ShellHeader({ className }: { className?: string } = {}) {
  const { isOpen, onToggle } = useDrawer();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-4 py-3 bg-background border-b border-border ${className ?? ""}`}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
      >
        <List size={20} weight="fill" />
      </Button>
      <div className="flex items-center gap-2">
        <img src="/icon.png" alt="Converty" width={24} height={24} />
        <span className="text-lg font-bold tracking-tight">Converty</span>
      </div>
      <Button variant="ghost" size="sm" aria-label="Notifications">
        <Bell size={20} weight="fill" />
      </Button>
    </header>
  );
}
