"use client";

import { useState, useEffect, createContext, useContext, type ReactNode } from "react";

const DRAWER_OPEN_KEY = "converty-drawer-open";

interface DrawerContextValue {
  isOpen: boolean;
  onToggle: () => void;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function DrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    const saved = localStorage.getItem(DRAWER_OPEN_KEY);
    if (saved !== null) {
      setIsOpen(saved === "true");
    }
  }, []);

  const onToggle = () => setIsOpen((prev) => !prev);

  return (
    <DrawerContext.Provider value={{ isOpen, onToggle }}>
      {children}
    </DrawerContext.Provider>
  );
}

export function useDrawer(): DrawerContextValue {
  const ctx = useContext(DrawerContext);
  if (!ctx) {
    throw new Error("useDrawer must be used within a DrawerProvider");
  }
  return ctx;
}
