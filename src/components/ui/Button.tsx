import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexo-accent/60 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98] whitespace-nowrap",
          {
            "bg-nexo-accent text-nexo-bg hover:bg-nexo-accentHover font-semibold shadow-sm":
              variant === "primary",
            "bg-nexo-surface text-nexo-text border border-white/[0.08] hover:bg-nexo-surfaceHover hover:border-white/[0.14]":
              variant === "secondary",
            "bg-transparent text-nexo-text border border-white/[0.12] hover:bg-white/[0.05] hover:border-white/[0.2]":
              variant === "outline",
            "bg-transparent text-nexo-muted hover:text-nexo-text hover:bg-white/[0.05]":
              variant === "ghost",
            "bg-red-500/10 text-red-300 border border-red-500/20 hover:bg-red-500/20":
              variant === "danger",
          },
          {
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-11 px-5 text-sm": size === "lg",
            "h-9 w-9 p-0": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
