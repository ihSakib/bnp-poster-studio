"use client";

import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts);
  const dismissToast = useAppStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 right-4 z-[70] flex w-full max-w-sm flex-col gap-2 md:bottom-6 pointer-events-none px-2 md:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === "error"
            ? AlertCircle
            : toast.type === "info"
            ? Info
            : CheckCircle2;
        const tone =
          toast.type === "error"
            ? "border-secondary/40 bg-surface text-foreground"
            : toast.type === "info"
            ? "border-gold/40 bg-surface text-foreground"
            : "border-primary/40 bg-surface text-foreground";
        const iconTone =
          toast.type === "error"
            ? "text-secondary"
            : toast.type === "info"
            ? "text-gold"
            : "text-primary";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-md ${tone}`}
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconTone}`} />
            <div className="min-w-0 flex-1 text-sm leading-snug">
              {toast.title && <p className="font-semibold">{toast.title}</p>}
              <p className="text-foreground">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="বার্তা বন্ধ করুন"
              className="rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function AppProviders({ children }) {
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <>
      {children}
      <ToastContainer />
    </>
  );
}
