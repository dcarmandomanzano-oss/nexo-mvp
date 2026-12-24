import React from "react";
import { cn } from "@/lib/utils";

export function NexoLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#11141B] border border-white/[0.12]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M8 24V8L24 24V8"
            stroke="#F5F6F8"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="8" r="2.3" fill="#A3FF6F" />
          <circle cx="24" cy="24" r="2.3" fill="#A3FF6F" />
        </svg>
      </span>
      {!compact && (
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-[0.14em] text-nexo-text leading-none">
            NEXO
          </span>
          <span className="text-[10px] text-nexo-muted mt-0.5 leading-none">
            Conexiones reales
          </span>
        </div>
      )}
    </div>
  );
}
