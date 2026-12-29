"use client";

import Link from "next/link";
import { Heart, Eye, Sparkles } from "lucide-react";
import { TemplateThumbnail } from "@/components/poster/TemplateThumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCategoryName } from "@/data/categories";
import { CANVAS_PRESETS, toBnNumber } from "@/lib/utils/bengali";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils/cn";

export function TemplateCard({ template, priority = false }) {
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavoriteTemplate = useAppStore((s) => s.toggleFavoriteTemplate);
  const isFav = favorites.includes(template.id);

  const preset = CANVAS_PRESETS[template.canvas?.ratioId];
  const styleLabel =
    template.canvas?.ratioId === "gate-composite"
      ? "তোরণ সেট"
      : template.canvas?.ratioId === "banner-wide" || template.canvas?.ratioId === "gate-banner"
      ? "স্ট্রিট ব্যানার"
      : template.canvas?.ratioId === "festoon"
      ? "ফেস্টুন"
      : template.canvas?.ratioId === "virtual"
      ? "ভার্চুয়াল"
      : "ঐতিহ্যবাহী";

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div className="relative bg-surface-muted p-3">
        <Link href={`/templates/${template.id}`} className="block overflow-hidden rounded-xl border border-border/60 bg-white">
          <div className="flex h-[255px] w-full items-center justify-center overflow-hidden bg-surface-muted/40 p-2">
            <div
              className={
                template.canvas?.width / template.canvas?.height >= 2
                  ? "w-full"
                  : template.canvas?.height / template.canvas?.width >= 1.35
                  ? "w-[68%] max-w-[190px]"
                  : template.canvas?.width > template.canvas?.height
                  ? "w-full"
                  : "w-[82%] max-w-[210px]"
              }
            >
              <TemplateThumbnail
                template={template}
                priority={priority}
                className="w-full rounded-md shadow-xs"
              />
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => toggleFavoriteTemplate(template.id)}
          aria-label={isFav ? "পছন্দের তালিকা থেকে সরান" : "পছন্দের তালিকায় রাখুন"}
          className={cn(
            "absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border bg-surface/95 backdrop-blur-sm shadow-sm transition-colors cursor-pointer",
            isFav
              ? "border-secondary/40 text-secondary"
              : "border-border text-muted-foreground hover:text-secondary"
          )}
        >
          <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Badge variant={template.style === "traditional" ? "gold" : "default"}>
                {styleLabel}
              </Badge>
              <span>{getCategoryName(template.category)}</span>
            </div>
            <span className="shrink-0 font-medium">
              {preset ? preset.shortLabel : `${toBnNumber(template.canvas.width)}×${toBnNumber(template.canvas.height)}`}
            </span>
          </div>
          <Link href={`/templates/${template.id}`}>
            <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {template.name}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {template.description}
          </p>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-1">
          <Link href={`/create/${template.id}`} className="flex-1">
            <Button size="sm" className="w-full h-9 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>পোস্টার তৈরি</span>
            </Button>
          </Link>
          <Link href={`/templates/${template.id}`}>
            <Button size="sm" variant="outline" className="h-9 px-3 text-xs" aria-label="বিস্তারিত দেখুন">
              <Eye className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
