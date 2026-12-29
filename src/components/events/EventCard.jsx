"use client";

import Link from "next/link";
import { Calendar, Heart, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBnDayMonth, toBnNumber } from "@/lib/utils/bengali";
import { getOrganizationShortName } from "@/data/organizations";
import { EVENT_CATEGORIES, VERIFICATION_LABELS, getDaysUntilEvent } from "@/data/events";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils/cn";

export function EventCard({ event, showDaysUntil = false }) {
  const eventFavorites = useAppStore((s) => s.eventFavorites);
  const toggleFavoriteEvent = useAppStore((s) => s.toggleFavoriteEvent);
  const isFav = eventFavorites.includes(event.id);
  const ver = VERIFICATION_LABELS[event.verificationStatus] || VERIFICATION_LABELS.pending;
  const daysLeft = showDaysUntil ? getDaysUntilEvent(event) : null;
  const firstTemplate = event.availableTemplates?.[0] || "tpl-foundation-traditional-01";

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all hover:border-primary/35 hover:shadow-sm">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="default">
              <Calendar className="h-3 w-3" />
              <span>{event.day && event.month ? formatBnDayMonth(event.day, event.month) : "তারিখ যাচাইাধীন"}</span>
            </Badge>
            <Badge variant={ver.tone === "success" ? "success" : ver.tone === "warning" ? "warning" : "neutral"}>
              {ver.tone === "success" ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <AlertCircle className="h-3 w-3" />
              )}
              <span>{ver.label}</span>
            </Badge>
          </div>
          <button
            type="button"
            onClick={() => toggleFavoriteEvent(event.id)}
            aria-label={isFav ? "ইভেন্ট আনসেভ করুন" : "ইভেন্ট সংরক্ষণ করুন"}
            className={cn(
              "rounded-full p-1.5 transition-colors cursor-pointer",
              isFav ? "text-secondary" : "text-muted-foreground hover:text-secondary"
            )}
          >
            <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
          </button>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {getOrganizationShortName(event.organizationId)} • {EVENT_CATEGORIES[event.category] || "দিবস"}
          </p>
          <Link href={`/events/${event.id}`}>
            <h3 className="mt-1 text-base font-semibold leading-snug text-foreground hover:text-primary transition-colors">
              {event.title}
            </h3>
          </Link>
          <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {showDaysUntil && daysLeft !== null && daysLeft < 999 && (
          <div className="text-xs font-medium text-primary">
            {daysLeft === 0
              ? "আজই এই দিবস!"
              : `${toBnNumber(daysLeft)} দিন পর`}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-border">
        <Link href={`/create/${firstTemplate}?event=${event.id}`} className="flex-1">
          <Button size="sm" className="w-full h-9 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>পোস্টার তৈরি</span>
          </Button>
        </Link>
        <Link href={`/events/${event.id}`}>
          <Button size="sm" variant="outline" className="h-9 px-3 text-xs">
            বিস্তারিত
          </Button>
        </Link>
      </div>
    </div>
  );
}
