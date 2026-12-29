"use client";

import Link from "next/link";
import { UserPlus, Check } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { getOrganizationShortName } from "@/data/organizations";
import { Select } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";

export function ProfileSelector({ selectedProfileId, onSelect, className = "" }) {
  const profiles = useAppStore((s) => s.profiles);

  if (profiles.length === 0) {
    return (
      <div className={`rounded-xl border border-dashed border-border-strong bg-surface-muted/50 p-3 text-xs ${className}`}>
        <p className="text-muted-foreground mb-2">
          এখনো কোনো প্রোফাইল তৈরি করেননি। প্রোফাইল থাকলে নাম ও পদবি স্বয়ংক্রিয়ভাবে পূরণ হবে।
        </p>
        <Link href="/profiles/create">
          <Button size="sm" variant="soft" className="w-full">
            <UserPlus className="h-3.5 w-3.5" />
            <span>প্রোফাইল তৈরি করুন</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-muted-foreground">
          সংরক্ষিত প্রোফাইল থেকে তথ্য আনুন
        </label>
        <Link href="/profiles/create" className="text-xs font-medium text-primary hover:underline">
          + নতুন
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <Select
          value={selectedProfileId || ""}
          onChange={(e) => onSelect?.(e.target.value || null)}
          aria-label="প্রোফাইল নির্বাচন করুন"
        >
          <option value="">প্রোফাইল ছাড়া (ম্যানুয়াল)</option>
          {profiles.map((p) => (
            <option key={p.id} value={p.id}>
              {p.profileName} — {p.fullNameBn} ({getOrganizationShortName(p.organizationId)})
            </option>
          ))}
        </Select>
        {selectedProfileId && (
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary"
            title="প্রোফাইল যুক্ত আছে"
          >
            <Check className="h-4 w-4" />
          </span>
        )}
      </div>
    </div>
  );
}
