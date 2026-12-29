"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  CalendarDays,
  FolderKanban,
  Heart,
  UserCircle2,
  Settings,
  Info,
  ShieldCheck,
  PlusCircle,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useAppStore } from "@/stores/useAppStore";
import { toBnNumber } from "@/lib/utils/bengali";

const MAIN_LINKS = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/templates", label: "সব টেমপ্লেট", icon: LayoutGrid },
  { href: "/events", label: "ইভেন্ট ক্যালেন্ডার", icon: CalendarDays },
  { href: "/my-posters", label: "আমার পোস্টার", icon: FolderKanban, badgeKey: "posters" },
  { href: "/favorites", label: "পছন্দসমূহ", icon: Heart, badgeKey: "favorites" },
  { href: "/profiles", label: "প্রোফাইল সমূহ", icon: UserCircle2, badgeKey: "profiles" },
];

const SECONDARY_LINKS = [
  { href: "/settings", label: "সেটিংস ও ব্যাকআপ", icon: Settings },
  { href: "/about", label: "অ্যাপ সম্পর্কে", icon: Info },
  { href: "/privacy", label: "গোপনীয়তা নীতি", icon: ShieldCheck },
];

export function AppSidebar() {
  const pathname = usePathname();
  const posters = useAppStore((s) => s.posters);
  const favorites = useAppStore((s) => s.favorites);
  const profiles = useAppStore((s) => s.profiles);

  const counts = {
    posters: posters.length,
    favorites: favorites.length,
    profiles: profiles.length,
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-surface sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto px-3 py-5 justify-between">
      <div className="space-y-6">
        <div>
          <Link
            href="/templates"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
          >
            <PlusCircle className="h-4 w-4" />
            <span>নতুন পোস্টার তৈরি</span>
          </Link>
        </div>

        <nav className="space-y-1" aria-label="সাইডবার মেনু">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-subtle-foreground">
            স্টুডিও
          </p>
          {MAIN_LINKS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            const count = item.badgeKey ? counts[item.badgeKey] : 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-foreground/85 hover:bg-surface-muted hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {count > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                      active
                        ? "bg-primary/15 text-primary"
                        : "bg-surface-muted text-muted-foreground"
                    )}
                  >
                    {toBnNumber(count)}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <nav className="space-y-1 border-t border-border pt-4" aria-label="অন্যান্য">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-subtle-foreground">
            ব্যবস্থাপনা ও তথ্য
          </p>
          {SECONDARY_LINKS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-surface-muted/70 p-3.5 text-xs text-muted-foreground leading-relaxed">
        <p className="font-semibold text-foreground mb-1">সম্পূর্ণ অফলাইন ও নিরাপদ</p>
        <p>আপনার প্রোফাইল ও ছবি শুধু আপনার ব্রাউজারেই সংরক্ষিত থাকে; কোনো সার্ভারে পাঠানো হয় না।</p>
      </div>
    </aside>
  );
}
