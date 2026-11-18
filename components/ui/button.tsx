"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils.ts";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
          /* Material surface colors */
          variant === "default" &&
            "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]",
          variant === "destructive" &&
            "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.98]",
          variant === "outline" &&
            "border border-input hover:bg-surface-variant hover:text-accent active:scale-[0.98]",
          variant === "secondary" &&
            "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.98]",
          variant === "ghost" && "hover:bg-surface-variant hover:text-accent active:scale-[0.98]",
          variant === "link" && "text-primary underline-offset-4 hover:underline active:scale-[0.98]",
          /* Material sizing (48dp touch target min) */
          size === "default" && "h-10 px-4 py-2 min-w-[48px]",
          size === "sm" && "h-9 rounded-md px-3 min-w-[40px]",
          size === "lg" && "h-11 rounded-md px-8 min-w-[56px]",
          className
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
