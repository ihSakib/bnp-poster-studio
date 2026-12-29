"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getCroppedImageBlob } from "@/lib/image/compress";
import { ZoomIn, Check } from "lucide-react";

export function ImageCropper({
  open,
  onClose,
  imageSrc,
  aspect = 1,
  cropShape = "rect",
  title = "ছবি ক্রপ করুন",
  onCropComplete,
  outputType = "image/png",
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleCropComplete = useCallback((_, areaPixels) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleSave = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    setSaving(true);
    try {
      const blob = await getCroppedImageBlob(imageSrc, croppedAreaPixels, {
        outputType,
        maxSide: 1200,
      });
      await onCropComplete?.(blob);
      onClose?.();
    } catch (err) {
      console.error("Crop error:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      description="প্রয়োজন অনুযায়ী ছবিটি সরিয়ে ও জুম করে ফ্রেমে সেট করুন।"
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-xl bg-black/90">
          {imageSrc && (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              cropShape={cropShape}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={handleCropComplete}
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          <ZoomIn className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
            aria-label="জুম"
          />
          <span className="text-xs font-medium text-muted-foreground w-10 text-right">
            {zoom.toFixed(1)}×
          </span>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <Button variant="outline" onClick={onClose} disabled={saving}>
            বাতিল
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            <Check className="h-4 w-4" />
            <span>{saving ? "সংরক্ষণ হচ্ছে..." : "ক্রপ নিশ্চিত করুন"}</span>
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
