"use client";

import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { useNexo } from "@/context/NexoContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useNexo();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-start gap-3 rounded-xl bg-[#1A1F2A] border border-nexo-accent/30 px-4 py-3 shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 text-nexo-accent shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-nexo-text">{toast.title}</p>
            {toast.description && (
              <p className="text-xs text-nexo-muted mt-0.5 leading-relaxed">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Cerrar notificación"
            className="text-nexo-muted hover:text-nexo-text p-0.5"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
