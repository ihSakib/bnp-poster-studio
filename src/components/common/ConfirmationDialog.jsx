"use client";

import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title = "আপনি কি নিশ্চিত?",
  description = "এই কাজটি পূর্বাবস্থায় ফেরানো যাবে না।",
  confirmLabel = "নিশ্চিত করুন",
  cancelLabel = "বাতিল",
  variant = "danger",
  loading = false,
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="max-w-md" title={title}>
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <div
            className={
              variant === "danger"
                ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-soft text-danger"
                : "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning"
            }
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground pt-1">{description}</p>
        </div>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "danger" ? "danger" : "default"}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "অপেক্ষা করুন..." : confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
