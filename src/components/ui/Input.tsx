import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full h-10 rounded-lg bg-[#0F1218] border border-white/[0.1] px-3.5 text-sm text-nexo-text placeholder:text-nexo-muted/70 transition-colors focus:outline-none focus:border-nexo-accent/60 focus:ring-1 focus:ring-nexo-accent/40",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-lg bg-[#0F1218] border border-white/[0.1] px-3.5 py-2.5 text-sm text-nexo-text placeholder:text-nexo-muted/70 transition-colors focus:outline-none focus:border-nexo-accent/60 focus:ring-1 focus:ring-nexo-accent/40 resize-none",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
