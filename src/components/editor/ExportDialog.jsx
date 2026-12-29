"use client";

import { useState } from "react";
import { Download, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-controls";
import { renderNodeToDataUrl, downloadDataUrl, dataUrlToBlob } from "@/lib/export/exportPoster";
import { createThumbnailBlobFromDataUrl } from "@/lib/image/compress";
import { safeFilename, toBnNumber } from "@/lib/utils/bengali";

function ExportDialogBody({
  onClose,
  exportRef,
  template,
  defaultFilename,
  defaultFormat,
  onExportSuccess,
}) {
  const [format, setFormat] = useState(defaultFormat || "png");
  const [filename, setFilename] = useState(
    safeFilename(defaultFilename || template?.name || "bnp-poster")
  );
  const [status, setStatus] = useState("idle"); // idle | exporting | done | error
  const [errorMsg, setErrorMsg] = useState("");
  const [progressLabel, setProgressLabel] = useState("");

  const width = template?.canvas?.width || 1080;
  const height = template?.canvas?.height || 1350;

  const handleExport = async () => {
    if (!exportRef?.current) {
      setStatus("error");
      setErrorMsg("পোস্টার ক্যানভাস প্রস্তুত নয়। অনুগ্রহ করে আবার চেষ্টা করুন।");
      return;
    }

    setStatus("exporting");
    setErrorMsg("");
    try {
      setProgressLabel("বাংলা ফন্ট ও ছবি যাচাই করা হচ্ছে...");
      const dataUrl = await renderNodeToDataUrl(exportRef.current, {
        format,
        width,
        height,
        quality: 0.94,
        pixelRatio: 1,
      });

      setProgressLabel("উচ্চমানের ইমেজ তৈরি ও সংরক্ষণ হচ্ছে...");
      const exportBlob = dataUrlToBlob(dataUrl);
      const thumbBlob = await createThumbnailBlobFromDataUrl(dataUrl, 360).catch(() => exportBlob);

      const finalName = downloadDataUrl(dataUrl, filename || "bnp-poster", format);
      await onExportSuccess?.({ blob: exportBlob, thumbBlob, format, filename: finalName });

      setStatus("done");
      setProgressLabel(`সফলভাবে ডাউনলোড হয়েছে: ${finalName}`);
    } catch (err) {
      console.error("Export failed:", err);
      setStatus("error");
      setErrorMsg(
        "পোস্টার এক্সপোর্ট করতে সমস্যা হয়েছে। ব্যবহৃত ছবিগুলো পুনরায় আপলোড করে আবার চেষ্টা করুন।"
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>ফাইলের ফরম্যাট</Label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: "png", label: "PNG", desc: "সেরা শার্পনেস ও প্রিন্টের জন্য" },
            { id: "jpg", label: "JPG", desc: "ছোট ফাইল ও দ্রুত শেয়ারের জন্য" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFormat(opt.id)}
              disabled={status === "exporting"}
              className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                format === opt.id
                  ? "border-primary bg-primary-soft ring-1 ring-primary/30"
                  : "border-border bg-surface hover:bg-surface-muted"
              }`}
            >
              <div className="text-sm font-bold text-foreground">{opt.label}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="export-filename">ফাইলের নাম</Label>
        <div className="flex items-center gap-2">
          <Input
            id="export-filename"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            disabled={status === "exporting"}
            placeholder="my-bnp-poster"
          />
          <span className="shrink-0 rounded-lg border border-border bg-surface-muted px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">
            .{format}
          </span>
        </div>
      </div>

      {status === "exporting" && (
        <div className="flex items-center gap-3 rounded-xl bg-primary-soft p-3 text-sm text-primary">
          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
          <span>{progressLabel}</span>
        </div>
      )}

      {status === "done" && (
        <div className="flex items-center gap-3 rounded-xl bg-success-soft p-3 text-sm text-success">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="break-all">{progressLabel}</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-xl bg-secondary-soft p-3 text-sm text-secondary">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex items-center justify-end gap-2.5 pt-2">
        <Button variant="outline" onClick={onClose} disabled={status === "exporting"}>
          {status === "done" ? "বন্ধ করুন" : "বাতিল"}
        </Button>
        <Button onClick={handleExport} disabled={status === "exporting"}>
          {status === "exporting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>তৈরি হচ্ছে...</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              <span>এক্সপোর্ট ও ডাউনলোড</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export function ExportDialog({
  open,
  onClose,
  exportRef,
  template,
  defaultFilename,
  defaultFormat = "png",
  onExportSuccess,
}) {
  const width = template?.canvas?.width || 1080;
  const height = template?.canvas?.height || 1350;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="পোস্টার ডাউনলোড করুন"
      description={`রেজোলিউশন: ${toBnNumber(width)} × ${toBnNumber(height)} পিক্সেল (হাই-কোয়ালিটি)`}
      maxWidth="max-w-md"
    >
      {open && (
        <ExportDialogBody
          key={`${defaultFormat}-${defaultFilename}`}
          onClose={onClose}
          exportRef={exportRef}
          template={template}
          defaultFilename={defaultFilename}
          defaultFormat={defaultFormat}
          onExportSuccess={onExportSuccess}
        />
      )}
    </Dialog>
  );
}
