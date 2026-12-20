"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, House, Package, CaretLeft } from "@phosphor-icons/react";
import { Button } from "./ui/button";
import SyncButton from "./SyncButton";
import { useDrawer } from "./DrawerProvider";

type Page = "overview" | "confirmation" | "operation";

interface SidebarDrawerProps {
  className?: string;
}

export default function SidebarDrawer({ className }: SidebarDrawerProps = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, onToggle } = useDrawer();
  const [isMobile, setIsMobile] = useState(false);

  const activePage = useCallback((): Page => {
    if (pathname === "/") return "overview";
    if (pathname.startsWith("/operation")) return "operation";
    return "confirmation";
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleNavigate = (page: Page) => {
    router.push(page === "overview" ? "/" : `/${page}`);
    if (isMobile) {
      onToggle();
    }
  };

  if (isMobile) {
    // Mobile: side drawer that slides in from the left
    return (
      <>
        {isOpen && (
          <div
            className="fixed inset-0 z-[61] bg-black/60 backdrop-blur-sm"
            onClick={onToggle}
            aria-hidden="true"
          />
        )}
        <aside
          className={`
            fixed top-0 left-0 h-full w-64 bg-card border-r border-border shadow-lg
            transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0 z-[62]" : "-translate-x-full z-[62]"}
          `}
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <span className="text-lg font-bold tracking-tight">Converty</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              aria-label="Close navigation"
              className="w-8 h-8 px-0"
            >
              <CaretLeft size={16} weight="fill" />
            </Button>
          </div>
          <nav className="flex-1 flex flex-col gap-1 p-2 px-2 pb-4">
            <DrawerItem
              label="Overview"
              icon={House}
              active={activePage() === "overview"}
              onClick={() => handleNavigate("overview")}
            />
            <DrawerItem
              label="Confirmation"
              icon={Check}
              active={activePage() === "confirmation"}
              onClick={() => handleNavigate("confirmation")}
            />
            <DrawerItem
              label="Operation"
              icon={Package}
              active={activePage() === "operation"}
              onClick={() => handleNavigate("operation")}
            />
          </nav>
          <div className="p-4 px-2 pb-4">
            <SyncButton />
          </div>
        </aside>
      </>
    );
  }

  // Desktop: always-visible sidebar (collapse/expand), no logo/name (in ShellHeader)
  return (
    <aside
      className={`
        h-full
        ${isOpen ? "w-64" : "w-20"}
        max-w-64 transition-width duration-300 overflow-hidden
        flex flex-col items-start justify-between gap-1 shadow-md
        ${className ?? ""}
      `}
    >
      <nav className="flex-1 flex flex-col gap-1 p-2 lg:px-2 lg:pb-4">
        <DrawerItem
          label="Overview"
          icon={House}
          active={activePage() === "overview"}
          onClick={() => handleNavigate("overview")}
          isOpen={isOpen}
        />
        <DrawerItem
          label="Confirmation"
          icon={Check}
          active={activePage() === "confirmation"}
          onClick={() => handleNavigate("confirmation")}
          isOpen={isOpen}
        />
        <DrawerItem
          label="Operation"
          icon={Package}
          active={activePage() === "operation"}
          onClick={() => handleNavigate("operation")}
          isOpen={isOpen}
        />
      </nav>
      <div className="p-2 lg:px-2 pb-4">
        <SyncButton iconOnly={!isOpen} />
      </div>
    </aside>
  );
}

function DrawerItem({
  label,
  icon: Icon,
  active,
  onClick,
  isOpen = true,
}: {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: () => void;
  isOpen?: boolean;
}) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        setIsPressed(true);
        onClick();
        setTimeout(() => setIsPressed(false), 150);
      }}
      className={`
        rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150
        ${
          active
            ? "bg-primary text-primary-foreground"
            : "text-foreground hover:bg-surface-variant"
        }
        ${isPressed ? "opacity-70 scale-[0.98]" : ""}
        ${
          !isOpen
            ? "flex flex-col items-center justify-center gap-1 px-2 py-3"
            : "flex flex-row items-center gap-3 px-3 py-2"
        }
      `}
    >
      <Icon size={isOpen ? 20 : 24} weight="fill" />
      {isOpen && <span className="text-label-medium">{label}</span>}
    </button>
  );
}
