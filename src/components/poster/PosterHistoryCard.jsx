"use client";

import Link from "next/link";
import { Pencil, Copy, Download, Trash2, Calendar, User } from "lucide-react";
import { useIndexedImage } from "@/hooks/useIndexedImage";
import { IDB_STORES, getBinaryItem } from "@/lib/storage/indexedDB";
import { formatBnFullDate, safeFilename } from "@/lib/utils/bengali";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";

export function PosterHistoryCard({ poster, onDuplicate, onDelete }) {
  const { url: thumbUrl } = useIndexedImage(poster.thumbnailId, IDB_STORES.THUMBNAILS);
  const notify = useAppStore((s) => s.notify);

  const handleDownloadAgain = async () => {
    const store = poster.exportMediaId ? IDB_STORES.EXPORTS : IDB_STORES.THUMBNAILS;
    const id = poster.exportMediaId || poster.thumbnailId;
    if (!id) {
      notify("সংরক্ষিত ইমেজ ফাইল পাওয়া যায়নি। সম্পাদনা করে আবার ডাউনলোড করুন।", "info");
      return;
    }
    const rec = await getBinaryItem(store, id);
    if (!rec?.blob) {
      notify("ফাইলটি পাওয়া যায়নি। পুনরায় সম্পাদনা করে ডাউনলোড করুন।", "info");
      return;
    }
    const url = URL.createObjectURL(rec.blob);
    const a = document.createElement("a");
    const ext = rec.mimeType?.includes("jpeg") ? "jpg" : "png";
    a.href = url;
    a.download = `${safeFilename(poster.title || "poster")}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    notify("পোস্টার আবার ডাউনলোড হয়েছে।");
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all hover:border-primary/40 hover:shadow-sm">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted border-b border-border flex items-center justify-center">
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={poster.title}
            className="h-full w-full object-contain bg-surface-muted"
          />
        ) : (
          <div className="text-center p-4 text-xs text-muted-foreground">
            প্রিভিউ সংরক্ষিত নেই
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold leading-snug text-foreground line-clamp-1">
            {poster.title || "শিরোনামবিহীন পোস্টার"}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {poster.templateName}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] text-muted-foreground">
            {poster.profileName && (
              <span className="inline-flex items-center gap-1">
                <User className="h-3 w-3 text-primary" />
                {poster.profileName}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-primary" />
              {formatBnFullDate(poster.updatedAt || poster.createdAt)}
            </span>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-1.5 pt-2 border-t border-border">
          <Link href={`/editor/${poster.id}`} className="flex-1 min-w-0">
            <Button size="sm" className="w-full h-9 text-xs">
              <Pencil className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">সম্পাদনা</span>
            </Button>
          </Link>
          <Button size="sm" variant="outline" className="h-9 w-9 shrink-0 p-0" onClick={handleDownloadAgain} title="আবার ডাউনলোড" aria-label="আবার ডাউনলোড">
            <Download className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="ghost" className="h-9 w-9 shrink-0 p-0" onClick={() => onDuplicate?.(poster.id)} title="কপি" aria-label="কপি">
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="dangerSoft" className="h-9 w-9 shrink-0 p-0" onClick={() => onDelete?.(poster)} title="মুছুন" aria-label="মুছুন">
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
