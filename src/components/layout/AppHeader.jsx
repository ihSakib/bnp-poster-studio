"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Plus,
  Menu,
  X,
  Home,
  LayoutGrid,
  CalendarDays,
  FolderKanban,
  Heart,
  UserCircle2,
  Settings,
  Info,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

export function BrandMark({ className }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs",
        className
      )}
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M8 8.5H16M8 12.5H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="15.5" cy="15.5" r="2.6" fill="#D72638" />
      </svg>
    </span>
  );
}

const PRIMARY_NAV = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/templates", label: "টেমপ্লেট", icon: LayoutGrid },
  { href: "/events", label: "ক্যালেন্ডার", icon: CalendarDays },
  { href: "/my-posters", label: "আমার পোস্টার", icon: FolderKanban },
  { href: "/profiles", label: "প্রোফাইল", icon: UserCircle2 },
];

const ALL_MENU_LINKS = [
  ...PRIMARY_NAV,
  { href: "/favorites", label: "পছন্দসমূহ", icon: Heart },
  { href: "/settings", label: "সেটিংস", icon: Settings },
  { href: "/about", label: "পরিচিতি", icon: Info },
  { href: "/privacy", label: "গোপনীয়তা", icon: ShieldCheck },
];

export function AppHeader() {
  const pathname = usePathname();
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const settings = useAppStore((s) => s.settings);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 group min-w-0">
            <BrandMark />
            <div className="flex flex-col leading-tight min-w-0">
              <span className="truncate text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                বিএনপি পোস্টার স্টুডিও
              </span>
              <span className="hidden sm:block truncate text-[11px] text-muted-foreground">
                আপনার পরিচয়ে, আপনার পছন্দের পোস্টার
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-1" aria-label="প্রধান মেনু">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="থিম পরিবর্তন করুন"
            title={settings.theme === "dark" ? "লাইট মোড" : "ডার্ক মোড"}
          >
            <Sun className="h-4 w-4 hidden dark:block text-gold" />
            <Moon className="h-4 w-4 block dark:hidden text-foreground" />
          </Button>

          <Link href="/templates" className="hidden sm:inline-flex">
            <Button size="sm" className="h-9 px-3.5 text-sm">
              <Plus className="h-4 w-4" />
              <span>পোস্টার তৈরি</span>
            </Button>
          </Link>

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="মেনু খুলুন"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-surface px-4 py-3 shadow-sm">
          <nav className="grid grid-cols-2 gap-1.5" aria-label="মোবাইল মেনু">
            {ALL_MENU_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-foreground hover:bg-surface-muted"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
