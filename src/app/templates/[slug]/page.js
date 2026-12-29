"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Heart, Sparkles, Maximize2, Layers, CheckCircle2, LayoutGrid } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { getTemplateById } from "@/templates/registry";
import { ORGANIZATIONS } from "@/data/organizations";
import { TemplateGallery } from "@/components/templates/TemplateGallery";
import { TemplateThumbnail } from "@/components/poster/TemplateThumbnail";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { CANVAS_PRESETS, toBnNumber } from "@/lib/utils/bengali";
import { useAppStore } from "@/stores/useAppStore";

export default function TemplateOrCategoryPage() {
  const params = useParams();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const favorites = useAppStore((s) => s.favorites);
  const toggleFavoriteTemplate = useAppStore((s) => s.toggleFavoriteTemplate);

  // 1) Check if slug matches a category
  const category = getCategoryBySlug(slug);
  if (category) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
        <Link href="/templates" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          <span>সকল টেমপ্লেটে ফিরুন</span>
        </Link>
        <TemplateGallery
          initialCategory={category.id}
          title={category.nameBn}
          subtitle={category.description}
        />
      </div>
    );
  }

  // 2) Check if slug matches a template ID
  const template = getTemplateById(slug);
  if (template) {
    const isFav = favorites.includes(template.id);
    const preset = CANVAS_PRESETS[template.canvas?.ratioId];
    const cat = getCategoryBySlug(template.category);

    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className="flex items-center gap-3">
          <Link href="/templates">
            <Button variant="outline" size="icon" aria-label="ফিরে যান">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="text-sm text-muted-foreground">
            <Link href="/templates" className="hover:text-primary">টেমপ্লেট</Link>
            {cat && (
              <>
                <span className="mx-2">/</span>
                <Link href={`/templates/${cat.slug}`} className="hover:text-primary">{cat.nameBn}</Link>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] items-start">
          {/* Preview */}
          <div className="rounded-3xl border border-border bg-surface-muted p-6 sm:p-10 flex items-center justify-center">
            <div className="w-full max-w-[460px] overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-poster)]">
              <TemplateThumbnail template={template} priority />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant={template.style === "traditional" ? "gold" : "default"}>
                  {template.style === "traditional" ? "ঐতিহ্যবাহী ডিজাইন" : "আধুনিক ডিজাইন"}
                </Badge>
                {cat && <Badge variant="neutral">{cat.nameBn}</Badge>}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {template.name}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {template.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface-muted/40 p-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Maximize2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ক্যানভাস সাইজ</p>
                  <p className="font-semibold">
                    {toBnNumber(template.canvas.width)} × {toBnNumber(template.canvas.height)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">অনুপাত</p>
                  <p className="font-semibold">{preset?.label || "কাস্টম"}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-foreground">ব্যবহৃত তথ্য ক্ষেত্রসমূহ</h2>
              <div className="flex flex-wrap gap-2">
                {(template.fields || [])
                  .filter((f) => f.group === "content")
                  .map((field) => (
                    <span
                      key={field.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted/50 px-2.5 py-1 text-xs font-medium text-foreground"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      {field.label}
                    </span>
                  ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-foreground">সমর্থিত সংগঠনসমূহ</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {template.supportedOrganizations?.length === ORGANIZATIONS.length
                  ? "বিএনপি এবং এর সকল অঙ্গ ও সহযোগী সংগঠনের জন্য উপযোগী।"
                  : ORGANIZATIONS.filter((o) => template.supportedOrganizations?.includes(o.id))
                      .map((o) => o.shortName)
                      .join(", ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href={`/create/${template.id}`} className="flex-1 min-w-[200px]">
                <Button size="lg" className="w-full">
                  <Sparkles className="h-4 w-4" />
                  <span>এই টেমপ্লেট দিয়ে পোস্টার তৈরি</span>
                </Button>
              </Link>
              <Button
                size="lg"
                variant={isFav ? "dangerSoft" : "outline"}
                onClick={() => toggleFavoriteTemplate(template.id)}
                aria-label="পছন্দের তালিকায় রাখুন"
              >
                <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                <span>{isFav ? "পছন্দে আছে" : "পছন্দ"}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <EmptyState
        icon={LayoutGrid}
        title="পৃষ্ঠাটি পাওয়া যায়নি"
        description="আপনি যে ক্যাটাগরি বা টেমপ্লেটটি খুঁজছেন তা পাওয়া যায়নি।"
        actionLabel="সকল টেমপ্লেট দেখুন"
        actionHref="/templates"
      />
    </div>
  );
}
