"use client";

import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { OrganizationCard } from "@/components/home/OrganizationCard";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { EventCard } from "@/components/events/EventCard";
import { PosterHistoryCard } from "@/components/poster/PosterHistoryCard";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { Button } from "@/components/ui/button";
import { QUICK_CATEGORIES } from "@/data/categories";
import { ORGANIZATIONS } from "@/data/organizations";
import { getUpcomingEvents } from "@/data/events";
import { getPopularTemplates, getTemplatesByOrganization } from "@/templates/registry";
import { useAppStore } from "@/stores/useAppStore";
import { ConfirmationDialog } from "@/components/common/ConfirmationDialog";
import { useState } from "react";

export default function HomePage() {
  const posters = useAppStore((s) => s.posters);
  const duplicatePosterProject = useAppStore((s) => s.duplicatePosterProject);
  const deletePosterProject = useAppStore((s) => s.deletePosterProject);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const popularTemplates = getPopularTemplates(6);
  const upcomingEvents = getUpcomingEvents(4);
  const recentPosters = posters.slice(0, 4);

  return (
    <div className="space-y-14 pb-8">
      <HeroSection />

      {/* Quick Categories */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">দ্রুত ক্যাটাগরি নির্বাচন</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              যেকোনো উপলক্ষ অনুযায়ী দ্রুত সঠিক ডিজাইন বেছে নিন
            </p>
          </div>
          <Link href="/templates" className="text-sm font-semibold text-primary hover:underline shrink-0 inline-flex items-center gap-1">
            সব দেখুন
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5">
          {QUICK_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/templates/${cat.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-3.5 shadow-xs transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition-transform group-hover:scale-105"
                style={{ backgroundColor: cat.accent }}
              >
                <CategoryIcon name={cat.icon} className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                {cat.nameBn}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Templates */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">জনপ্রিয় টেমপ্লেটসমূহ</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              প্রতিষ্ঠাবার্ষিকী ফেস্টুন, স্ট্রিট ব্যানার, গেইট/তোরণ সেট, নির্বাচনী পোস্টার ও স্মরণ কার্ড
            </p>
          </div>
          <Link href="/templates" className="text-sm font-semibold text-primary hover:underline shrink-0 inline-flex items-center gap-1">
            সকল টেমপ্লেট
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularTemplates.map((tpl, idx) => (
            <TemplateCard key={tpl.id} template={tpl} priority={idx < 3} />
          ))}
        </div>
      </section>

      {/* Recent Posters (only when user has created any) */}
      {recentPosters.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FolderKanban className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">সাম্প্রতিক তৈরি পোস্টার</h2>
            </div>
            <Link href="/my-posters" className="text-sm font-semibold text-primary hover:underline shrink-0 inline-flex items-center gap-1">
              সব দেখুন
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recentPosters.map((poster) => (
              <PosterHistoryCard
                key={poster.id}
                poster={poster}
                onDuplicate={duplicatePosterProject}
                onDelete={(p) => setDeleteTarget(p)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">আসন্ন গুরুত্বপূর্ণ দিবস</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              প্রতিষ্ঠাবার্ষিকী ও জাতীয় দিবস থেকে এক ক্লিকেই পোস্টার তৈরি করুন
            </p>
          </div>
          <Link href="/events" className="text-sm font-semibold text-primary hover:underline shrink-0 inline-flex items-center gap-1">
            পূর্ণ ক্যালেন্ডার
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {upcomingEvents.map((ev) => (
            <EventCard key={ev.id} event={ev} showDaysUntil />
          ))}
        </div>
      </section>

      {/* Organizations */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">সংগঠন ভিত্তিক টেমপ্লেট</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) ও অঙ্গ-সহযোগী সংগঠনের জন্য নির্ধারিত। প্রতিটি প্রোফাইলে নিজস্ব লোগো যুক্ত করার সুবিধা রয়েছে।
            </p>
          </div>
          <Link href="/profiles/create">
            <Button variant="outline" size="sm">প্রোফাইল তৈরি করুন</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIZATIONS.map((org) => (
            <OrganizationCard
              key={org.id}
              organization={org}
              templateCount={getTemplatesByOrganization(org.id).length}
            />
          ))}
        </div>
      </section>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="পোস্টারটি মুছে ফেলবেন?"
        description={`"${deleteTarget?.title || "এই পোস্টার"}" আপনার ব্রাউজার থেকে স্থায়ীভাবে মুছে যাবে।`}
        confirmLabel="মুছে ফেলুন"
        onConfirm={async () => {
          if (deleteTarget) await deletePosterProject(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
