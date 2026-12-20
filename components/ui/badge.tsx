"use client";

import * as React from "react";
import { cn } from "../../lib/utils.ts";

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn(
          "inline-flex items-center rounded-md px-2.5 py-0.5 text-[10px] font-semibold border transition-colors duration-150",
          variant === "destructive" &&
            "bg-destructive text-destructive-foreground border-destructive",
          variant === "default" &&
            "bg-surface-variant text-on-surface-variant border-border",
          className
        )}
        {...props}
      />
    );
  },
);
Badge.displayName = "Badge";

export { Badge };
