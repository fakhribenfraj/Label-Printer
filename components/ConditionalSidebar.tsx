"use client";

import { usePathname } from "next/navigation";
import SidebarDrawer from "./SidebarDrawer";

interface ConditionalSidebarProps {
  className?: string;
}

export default function ConditionalSidebar({
  className,
}: ConditionalSidebarProps) {
  const pathname = usePathname();
  // Hide sidebar on the print page so labels print full-width
  if (pathname.startsWith("/print")) return null;
  return <SidebarDrawer className={className} />;
}
