import React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  interactive = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-xl bg-nexo-surface border border-white/[0.08] shadow-subtle",
        interactive && "transition-all duration-200 hover:border-white/[0.16] hover:bg-[#1A1E27]",
        className
      )}
      {...props}
    />
  );
}
