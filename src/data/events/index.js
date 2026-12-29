import { bnpEvents } from "./bnp";
import { jcdEvents } from "./jcd";
import { juboDalEvents } from "./jubo-dal";
import { swechchhasebakDalEvents } from "./swechchhasebak-dal";
import { sramikDalEvents } from "./sramik-dal";
import { krishakDalEvents } from "./krishak-dal";
import { mohilaDalEvents } from "./mohila-dal";
import { olamaDalEvents } from "./olama-dal";
import { jasasEvents } from "./jasas";
import { tantiDalEvents } from "./tanti-dal";
import { motsojibiDalEvents } from "./motsojibi-dal";
import { muktijoddhaDalEvents } from "./muktijoddha-dal";
import { nationalEvents } from "./national";

export const EVENT_CATEGORIES = {
  foundation: "প্রতিষ্ঠাবার্ষিকী",
  birthday: "জন্মবার্ষিকী",
  "death-anniversary": "মৃত্যুবার্ষিকী",
  shahadat: "শাহাদাতবার্ষিকী",
  historical: "ঐতিহাসিক দিবস",
  "national-days": "জাতীয় দিবস",
  organizational: "সাংগঠনিক দিবস",
  "special-events": "বিশেষ আয়োজন",
};

export const VERIFICATION_LABELS = {
  verified: { label: "যাচাইকৃত", tone: "success" },
  needs_review: { label: "পর্যালোচনাধীন", tone: "warning" },
  pending: { label: "তথ্য যাচাইয়ের অপেক্ষায়", tone: "muted" },
};

export const ALL_EVENTS_RAW = [
  ...bnpEvents,
  ...jcdEvents,
  ...juboDalEvents,
  ...swechchhasebakDalEvents,
  ...sramikDalEvents,
  ...krishakDalEvents,
  ...mohilaDalEvents,
  ...olamaDalEvents,
  ...jasasEvents,
  ...tantiDalEvents,
  ...motsojibiDalEvents,
  ...muktijoddhaDalEvents,
  ...nationalEvents,
];

export const PUBLISHED_EVENTS = ALL_EVENTS_RAW.filter((ev) => ev.isPublished);

export const UNPUBLISHED_EVENTS = ALL_EVENTS_RAW.filter((ev) => !ev.isPublished);

export function getEventById(id) {
  return ALL_EVENTS_RAW.find((ev) => ev.id === id) || null;
}

export function getDaysUntilEvent(event, referenceDate = new Date()) {
  if (!event || !event.day || !event.month) return 9999;
  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  let target = new Date(today.getFullYear(), event.month - 1, event.day);
  if (target < today) {
    target = new Date(today.getFullYear() + 1, event.month - 1, event.day);
  }
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function getUpcomingEvents(limit = 6, referenceDate = new Date()) {
  return [...PUBLISHED_EVENTS]
    .filter((e) => e.day && e.month)
    .map((event) => ({
      ...event,
      daysUntil: getDaysUntilEvent(event, referenceDate),
    }))
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, limit);
}

export function getTodayEvents(referenceDate = new Date()) {
  const day = referenceDate.getDate();
  const month = referenceDate.getMonth() + 1;
  return PUBLISHED_EVENTS.filter((ev) => ev.day === day && ev.month === month);
}

export function getEventsByMonth(month) {
  return PUBLISHED_EVENTS.filter((ev) => ev.month === month).sort(
    (a, b) => (a.day || 0) - (b.day || 0)
  );
}
