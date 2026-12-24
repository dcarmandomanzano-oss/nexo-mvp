import React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full h-10 rounded-lg bg-[#0F1218] border border-white/[0.1] px-3 text-sm text-nexo-text transition-colors focus:outline-none focus:border-nexo-accent/60 focus:ring-1 focus:ring-nexo-accent/40 appearance-none cursor-pointer",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";
