"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { TemplateGallery } from "@/components/templates/TemplateGallery";

function TemplatesPageInner() {
  const searchParams = useSearchParams();
  const org = searchParams.get("org") || "all";
  const category = searchParams.get("category") || "all";
  const style = searchParams.get("style") || "all";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <TemplateGallery
        key={`${category}-${org}-${style}`}
        initialCategory={category}
        initialOrg={org}
        initialStyle={style}
      />
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-muted-foreground">
          টেমপ্লেট লোড হচ্ছে...
        </div>
      }
    >
      <TemplatesPageInner />
    </Suspense>
  );
}
