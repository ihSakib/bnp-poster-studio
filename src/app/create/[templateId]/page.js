"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { getTemplateById } from "@/templates/registry";
import { PosterEditor } from "@/components/editor/PosterEditor";
import { EmptyState } from "@/components/common/EmptyState";

function CreatePosterInner() {
  const params = useParams();
  const searchParams = useSearchParams();
  const templateId = Array.isArray(params?.templateId) ? params.templateId[0] : params?.templateId;
  const eventId = searchParams.get("event");

  const template = getTemplateById(templateId);

  if (!template) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={LayoutGrid}
          title="টেমপ্লেট পাওয়া যায়নি"
          description="নির্বাচিত টেমপ্লেটটি খুঁজে পাওয়া যায়নি। অন্য একটি টেমপ্লেট নির্বাচন করুন।"
          actionLabel="টেমপ্লেট গ্যালারিতে যান"
          actionHref="/templates"
        />
      </div>
    );
  }

  return <PosterEditor template={template} eventId={eventId} />;
}

export default function CreatePosterPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-muted-foreground">
          পোস্টার এডিটর লোড হচ্ছে...
        </div>
      }
    >
      <CreatePosterInner />
    </Suspense>
  );
}
