"use client";

import { useEffect, useState, useCallback } from "react";
import { HardDrive, RefreshCw } from "lucide-react";
import { getLocalStorageUsageBytes } from "@/lib/storage/localStorage";
import { getIndexedDBStats } from "@/lib/storage/indexedDB";
import { formatBytesBn, toBnNumber } from "@/lib/utils/bengali";
import { Button } from "@/components/ui/button";

async function loadStorageStats() {
  const lsBytes = getLocalStorageUsageBytes();
  const idb = await getIndexedDBStats();
  return {
    lsBytes,
    idbBytes: idb.totalBytes,
    mediaCount: idb.mediaCount,
    thumbnailCount: idb.thumbnailCount,
    exportCount: idb.exportCount,
    quota: idb.quota,
    loading: false,
  };
}

export function StorageIndicator() {
  const [stats, setStats] = useState({
    lsBytes: 0,
    idbBytes: 0,
    mediaCount: 0,
    thumbnailCount: 0,
    exportCount: 0,
    quota: 0,
    loading: true,
  });

  const refresh = useCallback(async () => {
    setStats((s) => ({ ...s, loading: true }));
    const next = await loadStorageStats();
    setStats(next);
  }, []);

  useEffect(() => {
    let active = true;
    loadStorageStats().then((next) => {
      if (active) setStats(next);
    });
    return () => {
      active = false;
    };
  }, []);

  const total = stats.lsBytes + stats.idbBytes;
  const pct = stats.quota > 0 ? Math.min(100, (total / stats.quota) * 100) : 0;

  return (
    <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">ব্রাউজার স্টোরেজ ব্যবহার</span>
        </div>
        <Button variant="ghost" size="sm" onClick={refresh} disabled={stats.loading}>
          <RefreshCw className={`h-3.5 w-3.5 ${stats.loading ? "animate-spin" : ""}`} />
          <span>রিফ্রেশ</span>
        </Button>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${Math.max(pct, total > 0 ? 3 : 0)}%` }}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
        <div>
          <p className="text-muted-foreground">মোট ব্যবহৃত</p>
          <p className="font-semibold text-foreground">{formatBytesBn(total)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">প্রোফাইল/মেটাডেটা</p>
          <p className="font-semibold text-foreground">{formatBytesBn(stats.lsBytes)}</p>
        </div>
        <div>
          <p className="text-muted-foreground">ছবি ও মিডিয়া</p>
          <p className="font-semibold text-foreground">
            {toBnNumber(stats.mediaCount)} টি ({formatBytesBn(stats.idbBytes)})
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">সংরক্ষিত থাম্বনেইল</p>
          <p className="font-semibold text-foreground">{toBnNumber(stats.thumbnailCount)} টি</p>
        </div>
      </div>
    </div>
  );
}
