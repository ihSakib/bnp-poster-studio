"use client";

import { useRef, useState } from "react";
import { Upload, Crop, Trash2, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { compressImageFile, readFileAsDataUrl } from "@/lib/image/compress";
import { ImageCropper } from "./ImageCropper";
import { useAppStore } from "@/stores/useAppStore";

export function ImageUploader({
  label,
  previewUrl,
  onSaveBlob,
  onRemove,
  aspect = 1,
  cropShape = "rect",
  enableCrop = true,
  hint = "PNG বা JPG (সর্বোচ্চ ১০ এমবি)",
  compact = false,
}) {
  const inputRef = useRef(null);
  const notify = useAppStore((s) => s.notify);
  const [cropSrc, setCropSrc] = useState(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";

    if (!file.type.startsWith("image/")) {
      notify("অনুগ্রহ করে একটি বৈধ ছবি (PNG/JPG/WEBP) নির্বাচন করুন।", "error");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      notify("ছবির আকার ১০ এমবির বেশি হওয়া যাবে না।", "error");
      return;
    }

    setProcessing(true);
    try {
      if (enableCrop) {
        const dataUrl = await readFileAsDataUrl(file);
        setCropSrc(dataUrl);
        setCropOpen(true);
      } else {
        const { blob } = await compressImageFile(file);
        await onSaveBlob?.(blob, file.name);
      }
    } catch (err) {
      notify(err?.message || "ছবি আপলোড করতে সমস্যা হয়েছে।", "error");
    } finally {
      setProcessing(false);
    }
  };

  const handleCropped = async (blob) => {
    try {
      await onSaveBlob?.(blob, "cropped-image.png");
    } catch (err) {
      notify(err?.message || "ক্রপ করা ছবি সংরক্ষণ করা যায়নি।", "error");
    }
  };

  return (
    <div className="space-y-2">
      {label && <p className="text-sm font-medium text-foreground">{label}</p>}

      <div
        className={`flex items-center gap-3 rounded-xl border border-dashed border-border-strong bg-surface-muted/40 ${
          compact ? "p-2.5" : "p-3.5"
        }`}
      >
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-border bg-surface ${
            cropShape === "round" ? "rounded-full" : "rounded-lg"
          } ${compact ? "h-14 w-14" : "h-20 w-20"}`}
        >
          {previewUrl ? (
            <img src={previewUrl} alt={label || "ছবি"} className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-6 w-6 text-subtle-foreground" />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 min-w-0">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => inputRef.current?.click()}
              disabled={processing}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{previewUrl ? "পরিবর্তন করুন" : "ছবি আপলোড"}</span>
            </Button>

            {previewUrl && enableCrop && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setCropSrc(previewUrl);
                  setCropOpen(true);
                }}
              >
                <Crop className="h-3.5 w-3.5" />
                <span>ক্রপ</span>
              </Button>
            )}

            {previewUrl && onRemove && (
              <Button
                type="button"
                size="sm"
                variant="dangerSoft"
                onClick={onRemove}
                aria-label="ছবি সরান"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFile}
        className="hidden"
      />

      <ImageCropper
        open={cropOpen}
        onClose={() => setCropOpen(false)}
        imageSrc={cropSrc}
        aspect={aspect}
        cropShape={cropShape}
        onCropComplete={handleCropped}
      />
    </div>
  );
}
