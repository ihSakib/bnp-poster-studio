"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  CalendarDays,
  FolderKanban,
  UserCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const MOBILE_TABS = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/templates", label: "টেমপ্লেট", icon: LayoutGrid },
  { href: "/events", label: "ইভেন্ট", icon: CalendarDays },
  { href: "/my-posters", label: "পোস্টার", icon: FolderKanban },
  { href: "/profiles", label: "প্রোফাইল", icon: UserCircle2 },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md lg:hidden"
      aria-label="মোবাইল নেভিগেশন"
    >
      <div className="grid grid-cols-5">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", active && "stroke-[2.3]")} />
              <span className="truncate">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
