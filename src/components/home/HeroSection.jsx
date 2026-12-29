"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, LayoutGrid, ShieldCheck, Smartphone, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TemplateThumbnail } from "@/components/poster/TemplateThumbnail";
import { TEMPLATES } from "@/templates/registry";

export function HeroSection() {
  const previewA = TEMPLATES.find((t) => t.id === "tpl-bd-anniversary-festoon-01") || TEMPLATES[0];
  const previewB = TEMPLATES.find((t) => t.id === "tpl-bd-election-color-01") || TEMPLATES[1];
  const previewC = TEMPLATES.find((t) => t.id === "tpl-bd-protest-poster-01") || TEMPLATES[2];

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:py-16">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-primary">
              বিএনপি ও অঙ্গ-সহযোগী সংগঠনের জন্য ডিজাইন স্টুডিও
            </p>
            <h1 className="text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-5xl">
              আপনার পরিচয়ে, আপনার পছন্দের পোস্টার।
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              টেমপ্লেট নির্বাচন করুন, প্রয়োজনীয় তথ্য দিন, মুহূর্তেই তৈরি করুন সুন্দর পোস্টার। কোনো গ্রাফিক ডিজাইন দক্ষতা বা লগইনের প্রয়োজন নেই।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/templates">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-4 w-4" />
                <span>পোস্টার তৈরি করুন</span>
              </Button>
            </Link>
            <Link href="/templates">
              <Button size="lg" variant="outline" className="gap-2">
                <LayoutGrid className="h-4 w-4" />
                <span>টেমপ্লেট দেখুন</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border max-w-lg text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary shrink-0" />
              <span>একাধিক প্রোফাইল</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>১০০% ব্রাউজার-নিরাপদ</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-primary shrink-0" />
              <span>মোবাইল বান্ধব</span>
            </div>
          </div>
        </div>

        {/* Visual showcase of real template designs */}
        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-center">
            <div className="space-y-3.5">
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-poster)] transition-transform duration-300 hover:-translate-y-1">
                <TemplateThumbnail template={previewA} priority />
              </div>
            </div>
            <div className="space-y-3.5 pt-6 sm:pt-10">
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-md transition-transform duration-300 hover:-translate-y-1">
                <TemplateThumbnail template={previewB} priority />
              </div>
              <div className="hidden sm:block overflow-hidden rounded-2xl border border-border bg-white shadow-sm w-4/5 ml-auto">
                <TemplateThumbnail template={previewC} priority />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
