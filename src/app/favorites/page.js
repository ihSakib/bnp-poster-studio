"use client";

import { useState } from "react";
import { Heart, LayoutGrid, CalendarDays } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { TEMPLATES } from "@/templates/registry";
import { PUBLISHED_EVENTS } from "@/data/events";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { EventCard } from "@/components/events/EventCard";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { toBnNumber } from "@/lib/utils/bengali";

export default function FavoritesPage() {
  const favorites = useAppStore((s) => s.favorites);
  const eventFavorites = useAppStore((s) => s.eventFavorites);
  const [tab, setTab] = useState("templates"); // templates | events

  const favTemplates = TEMPLATES.filter((t) => favorites.includes(t.id));
  const favEvents = PUBLISHED_EVENTS.filter((e) => eventFavorites.includes(e.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">পছন্দসমূহ</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          আপনার সংরক্ষিত টেমপ্লেট ও গুরুত্বপূর্ণ ইভেন্টসমূহ এক জায়গায়।
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={tab === "templates" ? "default" : "outline"}
          size="sm"
          onClick={() => setTab("templates")}
        >
          <LayoutGrid className="h-4 w-4" />
          <span>টেমপ্লেট ({toBnNumber(favTemplates.length)})</span>
        </Button>
        <Button
          variant={tab === "events" ? "default" : "outline"}
          size="sm"
          onClick={() => setTab("events")}
        >
          <CalendarDays className="h-4 w-4" />
          <span>ইভেন্ট ({toBnNumber(favEvents.length)})</span>
        </Button>
      </div>

      {tab === "templates" ? (
        favTemplates.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="পছন্দের তালিকায় কোনো টেমপ্লেট নেই"
            description="যেকোনো টেমপ্লেট কার্ডের হার্ট আইকনে ক্লিক করে দ্রুত ব্যবহারের জন্য সংরক্ষণ করুন।"
            actionLabel="টেমপ্লেট দেখুন"
            actionHref="/templates"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {favTemplates.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} />
            ))}
          </div>
        )
      ) : favEvents.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="সংরক্ষিত কোনো ইভেন্ট নেই"
          description="ইভেন্ট ক্যালেন্ডার থেকে গুরুত্বপূর্ণ দিবসগুলো সংরক্ষণ করে রাখুন।"
          actionLabel="ইভেন্ট ক্যালেন্ডার দেখুন"
          actionHref="/events"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {favEvents.map((ev) => (
            <EventCard key={ev.id} event={ev} showDaysUntil />
          ))}
        </div>
      )}
    </div>
  );
}
