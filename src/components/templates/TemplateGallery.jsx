"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, LayoutGrid } from "lucide-react";
import { TEMPLATES } from "@/templates/registry";
import { CATEGORIES } from "@/data/categories";
import { ORGANIZATIONS } from "@/data/organizations";
import { CANVAS_PRESETS, toBnNumber } from "@/lib/utils/bengali";
import { TemplateCard } from "./TemplateCard";
import { Input, Select } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";

export function TemplateGallery({
  initialCategory = "all",
  initialOrg = "all",
  initialStyle = "all",
  showHeading = true,
  title = "সকল পোস্টার টেমপ্লেট",
  subtitle = "আপনার প্রয়োজন অনুযায়ী ক্যাটাগরি, সংগঠন বা ডিজাইন স্টাইল অনুসারে টেমপ্লেট খুঁজুন।",
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [organization, setOrganization] = useState(initialOrg);
  const [style, setStyle] = useState(initialStyle);
  const [ratio, setRatio] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = TEMPLATES.filter((tpl) => {
      if (category !== "all" && tpl.category !== category) return false;
      if (organization !== "all" && !tpl.supportedOrganizations?.includes(organization)) return false;
      if (style !== "all" && tpl.style !== style) return false;
      if (ratio !== "all" && tpl.canvas?.ratioId !== ratio) return false;
      if (q) {
        const hay = `${tpl.name} ${tpl.description} ${tpl.category} ${tpl.style}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "newest") {
      list = [...list].sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || ""));
    } else if (sortBy === "popular") {
      list = [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, "bn"));
    }
    return list;
  }, [search, category, organization, style, ratio, sortBy]);

  const hasFilters =
    search ||
    category !== "all" ||
    organization !== "all" ||
    style !== "all" ||
    ratio !== "all";

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setOrganization("all");
    setStyle("all");
    setRatio("all");
    setSortBy("newest");
  };

  return (
    <div className="space-y-6">
      {showHeading && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <p className="text-sm font-medium text-muted-foreground shrink-0">
            মোট <span className="text-foreground font-semibold">{toBnNumber(filtered.length)}</span> টি টেমপ্লেট
          </p>
        </div>
      )}

      {/* Search & filter controls */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="টেমপ্লেটের নাম বা বিষয় লিখুন..."
              className="pl-9"
              aria-label="টেমপ্লেট খুঁজুন"
            />
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sm:w-44"
              aria-label="সাজানোর ক্রম"
            >
              <option value="newest">সর্বশেষ যুক্ত</option>
              <option value="popular">জনপ্রিয় প্রথম</option>
              <option value="name">নাম অনুসারে</option>
            </Select>

            <Button
              variant={filtersOpen ? "soft" : "outline"}
              className="sm:hidden"
              onClick={() => setFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>ফিল্টার</span>
            </Button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 ${
            filtersOpen ? "grid" : "hidden sm:grid"
          }`}
        >
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="ক্যাটাগরি ফিল্টার"
          >
            <option value="all">সকল ক্যাটাগরি</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameBn}
              </option>
            ))}
          </Select>

          <Select
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            aria-label="সংগঠন ফিল্টার"
          >
            <option value="all">সকল সংগঠন</option>
            {ORGANIZATIONS.map((org) => (
              <option key={org.id} value={org.id}>
                {org.shortName}
              </option>
            ))}
          </Select>

          <Select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            aria-label="ডিজাইন স্টাইল ফিল্টার"
          >
            <option value="all">সকল স্টাইল</option>
            <option value="modern">আধুনিক (মিনিমাল)</option>
            <option value="traditional">ঐতিহ্যবাহী (ক্লাসিক)</option>
          </Select>

          <Select
            value={ratio}
            onChange={(e) => setRatio(e.target.value)}
            aria-label="সাইজ / অনুপাত ফিল্টার"
          >
            <option value="all">সকল সাইজ ও অনুপাত</option>
            {Object.values(CANVAS_PRESETS).map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </Select>
        </div>

        {hasFilters && (
          <div className="flex items-center justify-end pt-1">
            <Button variant="ghost" size="sm" onClick={resetFilters} className="text-secondary hover:text-secondary">
              <X className="h-3.5 w-3.5" />
              <span>সব ফিল্টার রিসেট করুন</span>
            </Button>
          </div>
        )}
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={LayoutGrid}
          title="কোনো টেমপ্লেট পাওয়া যায়নি"
          description="আপনার নির্বাচন করা ফিল্টার বা অনুসন্ধান অনুযায়ী কোনো টেমপ্লেট মেলেনি। ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।"
          actionLabel="সব টেমপ্লেট দেখুন"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((tpl, idx) => (
            <TemplateCard key={tpl.id} template={tpl} priority={idx < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
