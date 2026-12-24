import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "subtle" | "outline" | "warning";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium tracking-tight whitespace-nowrap",
        {
          "bg-white/[0.06] text-nexo-text border border-white/[0.08]": variant === "default",
          "bg-nexo-accent/15 text-nexo-accent border border-nexo-accent/30 font-mono": variant === "accent",
          "bg-white/[0.04] text-nexo-muted border border-white/[0.06]": variant === "subtle",
          "bg-transparent text-nexo-muted border border-white/[0.12]": variant === "outline",
          "bg-amber-500/12 text-amber-300 border border-amber-400/25": variant === "warning",
        },
        className
      )}
      {...props}
    />
  );
}
