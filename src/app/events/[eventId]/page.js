"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Heart,
  Sparkles,
} from "lucide-react";
import {
  EVENT_CATEGORIES,
  VERIFICATION_LABELS,
  getEventById,
  getDaysUntilEvent,
} from "@/data/events";
import { getOrganizationName } from "@/data/organizations";
import { getTemplateById } from "@/templates/registry";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { formatBnDayMonth, formatBnFullDate, toBnNumber } from "@/lib/utils/bengali";
import { useAppStore } from "@/stores/useAppStore";

export default function EventDetailsPage() {
  const params = useParams();
  const eventId = Array.isArray(params?.eventId) ? params.eventId[0] : params?.eventId;
  const event = getEventById(eventId);

  const eventFavorites = useAppStore((s) => s.eventFavorites);
  const toggleFavoriteEvent = useAppStore((s) => s.toggleFavoriteEvent);

  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={CalendarDays}
          title="ইভেন্ট পাওয়া যায়নি"
          description="অনুসন্ধান করা ইভেন্টটি খুঁজে পাওয়া যায়নি।"
          actionLabel="ক্যালেন্ডারে ফিরে যান"
          actionHref="/events"
        />
      </div>
    );
  }

  const isFav = eventFavorites.includes(event.id);
  const ver = VERIFICATION_LABELS[event.verificationStatus] || VERIFICATION_LABELS.pending;
  const daysUntil = event.day && event.month ? getDaysUntilEvent(event) : null;
  const suggestedTemplates = (event.availableTemplates || [])
    .map((id) => getTemplateById(id))
    .filter(Boolean);
  const primaryTemplateId = suggestedTemplates[0]?.id || "tpl-foundation-traditional-01";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex items-center gap-3">
        <Link href="/events">
          <Button variant="outline" size="icon" aria-label="ফিরে যান">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <span className="text-sm text-muted-foreground">ইভেন্ট বিস্তারিত</span>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>
                  {event.day && event.month
                    ? `${formatBnDayMonth(event.day, event.month)}${event.year ? `, ${toBnNumber(event.year)}` : ""}`
                    : "তারিখ যাচাইাধীন"}
                </span>
              </Badge>
              <Badge variant="neutral">{EVENT_CATEGORIES[event.category] || "দিবস"}</Badge>
              <Badge variant={ver.tone === "success" ? "success" : ver.tone === "warning" ? "warning" : "neutral"}>
                {ver.tone === "success" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
                <span>{ver.label}</span>
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {event.title}
            </h1>
            <p className="text-sm font-medium text-primary">
              {getOrganizationName(event.organizationId)}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {event.description}
            </p>
          </div>

          {daysUntil !== null && daysUntil < 999 && (
            <div className="rounded-xl border border-primary/25 bg-primary-soft px-4 py-3 text-center shrink-0">
              <div className="text-2xl font-bold text-primary">
                {daysUntil === 0 ? "আজ!" : toBnNumber(daysUntil)}
              </div>
              <div className="text-xs font-medium text-primary/90">
                {daysUntil === 0 ? "আজকের দিবস" : "দিন বাকি"}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link href={`/create/${primaryTemplateId}?event=${event.id}`}>
            <Button size="lg">
              <Sparkles className="h-4 w-4" />
              <span>এই ইভেন্টের পোস্টার তৈরি করুন</span>
            </Button>
          </Link>
          <Button
            size="lg"
            variant={isFav ? "dangerSoft" : "outline"}
            onClick={() => toggleFavoriteEvent(event.id)}
          >
            <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
            <span>{isFav ? "সংরক্ষিত" : "ইভেন্ট সংরক্ষণ করুন"}</span>
          </Button>
        </div>

        {/* Source verification box */}
        <div className="rounded-xl border border-border bg-surface-muted/50 p-4 text-xs space-y-1.5">
          <p className="font-semibold text-foreground">তথ্যসূত্র ও যাচাই বিবরণ</p>
          <p className="text-muted-foreground">
            সূত্র: <span className="text-foreground font-medium">{event.sourceTitle}</span>
          </p>
          {event.lastVerifiedDate && (
            <p className="text-muted-foreground">
              সর্বশেষ যাচাই: {formatBnFullDate(event.lastVerifiedDate)}
            </p>
          )}
          {event.sourceUrl && (
            <a
              href={event.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline pt-1"
            >
              <span>মূল তথ্যসূত্র দেখুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {suggestedTemplates.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">এই ইভেন্টের জন্য উপযোগী টেমপ্লেট</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedTemplates.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
