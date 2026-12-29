"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { MobileBottomNav } from "./MobileBottomNav";

function AppFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface px-4 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            বিএনপি পোস্টার স্টুডিও
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
            এটি একটি স্বতন্ত্র ও ব্রাউজার-ভিত্তিক পোস্টার তৈরির টুল। এটি দলের কোনো আনুষ্ঠানিক বা অনুমোদিত ওয়েবসাইট নয়। আপনার সকল তথ্য শুধুমাত্র আপনার ডিভাইসেই সংরক্ষিত থাকে।
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
          <Link href="/about" className="hover:text-primary transition-colors">
            পরিচিতি
          </Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">
            গোপনীয়তা
          </Link>
          <Link href="/events" className="hover:text-primary transition-colors">
            ক্যালেন্ডার
          </Link>
          <Link href="/settings" className="hover:text-primary transition-colors">
            সেটিংস
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function AppShell({ children }) {
  const pathname = usePathname();
  const isEditorRoute =
    pathname.startsWith("/editor/") || pathname.startsWith("/create/");

  if (isEditorRoute) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader />
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1 pb-24 lg:pb-8">{children}</main>
          <AppFooter />
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
