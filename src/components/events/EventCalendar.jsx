"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, List, Sparkles, Clock } from "lucide-react";
import {
  EVENT_CATEGORIES,
  PUBLISHED_EVENTS,
  getTodayEvents,
  getUpcomingEvents,
} from "@/data/events";
import { ORGANIZATIONS } from "@/data/organizations";
import { BN_MONTHS, BN_WEEKDAYS_SHORT, toBnNumber } from "@/lib/utils/bengali";
import { EventCard } from "./EventCard";
import { Select } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { cn } from "@/lib/utils/cn";

export function EventCalendar() {
  const [now] = useState(() => new Date());
  const [viewMode, setViewMode] = useState("upcoming"); // upcoming | today | month | all
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().getMonth() + 1); // 1-12
  const [selectedYear, setSelectedYear] = useState(() => new Date().getFullYear());
  const [orgFilter, setOrgFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");

  const todayEvents = useMemo(
    () =>
      getTodayEvents(now).filter(
        (ev) =>
          (orgFilter === "all" || ev.organizationId === orgFilter) &&
          (catFilter === "all" || ev.category === catFilter)
      ),
    [now, orgFilter, catFilter]
  );
  const upcomingEvents = useMemo(
    () =>
      getUpcomingEvents(18, now).filter(
        (ev) =>
          (orgFilter === "all" || ev.organizationId === orgFilter) &&
          (catFilter === "all" || ev.category === catFilter)
      ),
    [now, orgFilter, catFilter]
  );
  const allEvents = useMemo(
    () =>
      [...PUBLISHED_EVENTS]
        .filter(
          (ev) =>
            (orgFilter === "all" || ev.organizationId === orgFilter) &&
            (catFilter === "all" || ev.category === catFilter)
        )
        .sort((a, b) => (a.month || 0) - (b.month || 0) || (a.day || 0) - (b.day || 0)),
    [orgFilter, catFilter]
  );

  const monthEvents = useMemo(
    () =>
      PUBLISHED_EVENTS.filter(
        (ev) =>
          ev.month === selectedMonth &&
          (orgFilter === "all" || ev.organizationId === orgFilter) &&
          (catFilter === "all" || ev.category === catFilter)
      ),
    [selectedMonth, orgFilter, catFilter]
  );

  const calendarCells = useMemo(() => {
    const firstDay = new Date(selectedYear, selectedMonth - 1, 1).getDay();
    const totalDays = new Date(selectedYear, selectedMonth, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i += 1) cells.push(null);
    for (let d = 1; d <= totalDays; d += 1) {
      cells.push({
        day: d,
        events: monthEvents.filter((ev) => ev.day === d),
        isToday:
          d === now.getDate() &&
          selectedMonth === now.getMonth() + 1 &&
          selectedYear === now.getFullYear(),
      });
    }
    return cells;
  }, [now, selectedYear, selectedMonth, monthEvents]);

  const prevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "upcoming", label: "আসন্ন দিবস", icon: Clock },
            { id: "today", label: "আজকের দিবস", icon: Sparkles },
            { id: "month", label: "মাসিক ক্যালেন্ডার", icon: CalendarDays },
            { id: "all", label: "সকল ইভেন্ট", icon: List },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.id}
                size="sm"
                variant={viewMode === tab.id ? "default" : "outline"}
                onClick={() => setViewMode(tab.id)}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </Button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Select value={orgFilter} onChange={(e) => setOrgFilter(e.target.value)} aria-label="সংগঠন ফিল্টার">
            <option value="all">সকল সংগঠন ও জাতীয় দিবস</option>
            <option value="national">জাতীয় ও সর্বজনীন দিবস</option>
            {ORGANIZATIONS.map((org) => (
              <option key={org.id} value={org.id}>
                {org.nameBn}
              </option>
            ))}
          </Select>

          <Select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} aria-label="ইভেন্ট ক্যাটাগরি">
            <option value="all">সকল ধরনের দিবস</option>
            {Object.entries(EVENT_CATEGORIES).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* View Content */}
      {viewMode === "today" && (
        todayEvents.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="আজ কোনো তালিকাভুক্ত দিবস নেই"
            description="আসন্ন প্রতিষ্ঠাবার্ষিকী বা জাতীয় দিবসগুলো দেখতে ‘আসন্ন দিবস’ ট্যাবটি দেখুন।"
            actionLabel="আসন্ন দিবস দেখুন"
            onAction={() => setViewMode("upcoming")}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {todayEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} showDaysUntil />
            ))}
          </div>
        )
      )}

      {viewMode === "upcoming" && (
        upcomingEvents.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="কোনো আসন্ন ইভেন্ট পাওয়া যায়নি"
            description="ফিল্টার পরিবর্তন করে আবার দেখুন।"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} showDaysUntil />
            ))}
          </div>
        )
      )}

      {viewMode === "all" && (
        allEvents.length === 0 ? (
          <EmptyState
            icon={List}
            title="কোনো ইভেন্ট পাওয়া যায়নি"
            description="ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {allEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        )
      )}

      {viewMode === "month" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6 shadow-xs">
            <div className="mb-5 flex items-center justify-between">
              <Button variant="outline" size="icon" onClick={prevMonth} aria-label="পূর্ববর্তী মাস">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-lg sm:text-xl font-bold text-foreground">
                {BN_MONTHS[selectedMonth - 1]} {toBnNumber(selectedYear)}
              </h2>
              <Button variant="outline" size="icon" onClick={nextMonth} aria-label="পরবর্তী মাস">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center mb-2">
              {BN_WEEKDAYS_SHORT.map((wd) => (
                <div key={wd} className="py-1 text-[11px] sm:text-xs font-semibold text-muted-foreground">
                  {wd}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {calendarCells.map((cell, idx) =>
                cell ? (
                  <div
                    key={cell.day}
                    className={cn(
                      "min-h-[60px] sm:min-h-[82px] rounded-xl border p-1.5 sm:p-2 flex flex-col justify-between transition-colors",
                      cell.isToday
                        ? "border-primary bg-primary-soft/60"
                        : cell.events.length > 0
                        ? "border-gold/50 bg-gold-soft/40"
                        : "border-border/70 bg-background/50"
                    )}
                  >
                    <span
                      className={cn(
                        "text-xs sm:text-sm font-semibold",
                        cell.isToday ? "text-primary" : "text-foreground"
                      )}
                    >
                      {toBnNumber(cell.day)}
                    </span>
                    <div className="space-y-1">
                      {cell.events.slice(0, 2).map((ev) => (
                        <div
                          key={ev.id}
                          className="truncate rounded bg-primary/90 px-1 py-0.5 text-[9px] sm:text-[10px] font-medium text-white"
                          title={ev.title}
                        >
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div key={`empty-${idx}`} className="min-h-[60px] sm:min-h-[82px]" />
                )
              )}
            </div>
          </div>

          {monthEvents.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-lg font-bold">
                {BN_MONTHS[selectedMonth - 1]} মাসের ইভেন্টসমূহ
              </h3>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {monthEvents.map((ev) => (
                  <EventCard key={ev.id} event={ev} />
                ))}
              </div>
            </div>
          ) : (
            <EmptyState
              icon={CalendarDays}
              title={`${BN_MONTHS[selectedMonth - 1]} মাসে কোনো তালিকাভুক্ত দিবস নেই`}
              description="অন্য মাস নির্বাচন করুন অথবা ‘সকল ইভেন্ট’ দেখুন।"
            />
          )}
        </div>
      )}
    </div>
  );
}
