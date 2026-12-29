"use client";

import { Info } from "lucide-react";
import { EventCalendar } from "@/components/events/EventCalendar";
import { UNPUBLISHED_EVENTS } from "@/data/events";
import { getOrganizationName } from "@/data/organizations";

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          সংগঠন ভিত্তিক ইভেন্ট ক্যালেন্ডার
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">
          বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি), অঙ্গ-সহযোগী সংগঠন এবং জাতীয় দিবসসমূহের যাচাইকৃত তারিখ ও সরাসরি পোস্টার তৈরির লিংক।
        </p>
      </div>

      <EventCalendar />

      {UNPUBLISHED_EVENTS.length > 0 && (
        <div className="rounded-2xl border border-border bg-surface-muted/60 p-5 text-sm space-y-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Info className="h-4 w-4 text-primary shrink-0" />
            <span>তথ্য যাচাইয়ের নীতিমালা ও অপ্রকাশিত রেকর্ড</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            সঠিক ও প্রামাণ্য তথ্য বজায় রাখতে অনিশ্চিত তারিখগুলো অনুমান করে প্রকাশ করা হয়নি। নিম্নোক্ত সংগঠনগুলোর প্রতিষ্ঠা তারিখ স্বাধীনভাবে যাচাই না হওয়া পর্যন্ত ক্যালেন্ডারে অপ্রকাশিত রাখা হয়েছে:
          </p>
          <ul className="list-disc pl-5 text-xs text-muted-foreground space-y-1">
            {UNPUBLISHED_EVENTS.map((ev) => (
              <li key={ev.id}>{getOrganizationName(ev.organizationId)} — {ev.sourceTitle}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
