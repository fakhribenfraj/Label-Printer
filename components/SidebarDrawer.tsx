"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  House,
  Package,
  CaretLeft,
  CaretRight,
} from "@phosphor-icons/react";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { Button } from "./ui/button";
import SyncButton from "./SyncButton";

const DRAWER_OPEN_KEY = "converty-drawer-open";

type Page = "overview" | "confirmation" | "operation";

interface SidebarDrawerProps {
  className?: string;
}

export default function SidebarDrawer({ className }: SidebarDrawerProps = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState(false);

  const activePage = useCallback((): Page => {
    if (pathname === "/") return "overview";
    if (pathname.startsWith("/operation")) return "operation";
    return "confirmation";
  }, [pathname]);

  useEffect(() => {
    const saved = localStorage.getItem(DRAWER_OPEN_KEY);
    if (saved !== null) {
      setIsOpen(saved === "true");
    }
  }, []);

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
      setIsOpen(false);
      localStorage.setItem(DRAWER_OPEN_KEY, "false");
    }
  };

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    localStorage.setItem(DRAWER_OPEN_KEY, String(next));
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {!isMobile && (
        <aside
          className={cn(
            "h-full",
            isOpen ? "w-64" : "w-20",
            "max-w-64 transition-width duration-300 overflow-hidden",
            "flex flex-col items-start justify-between gap-1",
            "shadow-md",
          )}
        >
          <div
            className="flex items-center justify-between gap-2 p-3 lg:px-2 cursor-pointer"
            onClick={handleToggle}
          >
            <div className="flex items-center gap-2">
              <img src="/icon.png" alt="Converty" width={24} height={24} />
              {!isOpen ? null : (
                <span className="text-lg font-bold tracking-tight lg:ml-2">
                  Converty
                </span>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleToggle();
              }}
              aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
              className="hidden lg:block w-8 h-8 px-0"
            >
              {isOpen ? (
                <CaretLeft size={16} weight="fill" />
              ) : (
                <CaretRight size={16} weight="fill" />
              )}
            </Button>
          </div>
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
      )}

      {/* Mobile sheet overlay */}
      {isMobile && (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="lg:hidden">
              <span className="sr-only">Open navigation</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[260px] lg:hidden">
            <SheetClose className="absolute right-2 top-2 z-10" />
            <SheetHeader className="pb-2 border-b">
              <SheetTitle className="text-lg font-bold tracking-tight">Menu</SheetTitle>
            </SheetHeader>
            <div className="p-4 space-y-2">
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
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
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
        ${active
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-surface-variant"}
        ${isPressed ? "opacity-70 scale-[0.98]" : ""}
        ${!isOpen
          ? "flex flex-col items-center justify-center gap-1 px-2 py-3"
          : "flex flex-row items-center gap-3 px-3 py-2"}
      `}
    >
      <Icon size={isOpen ? 20 : 24} weight="fill" />
      {isOpen && <span className="text-label-medium">{label}</span>}
    </button>
  );
}

function cn(...inputs: (string | undefined | null | boolean)[]) {
  return inputs.filter(Boolean).join(" ");
}
