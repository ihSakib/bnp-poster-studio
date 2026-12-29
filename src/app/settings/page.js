"use client";

import { useState } from "react";
import Link from "next/link";
import { ArchiveRestore, Trash2, Info, ShieldCheck, Sun, Moon, Monitor } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { ORGANIZATIONS } from "@/data/organizations";
import { CANVAS_PRESETS } from "@/lib/utils/bengali";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label, Select, Switch } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { StorageIndicator } from "@/components/common/StorageIndicator";
import { BackupRestoreDialog } from "@/components/common/BackupRestoreDialog";
import { ConfirmationDialog } from "@/components/common/ConfirmationDialog";

export default function SettingsPage() {
  const settings = useAppStore((s) => s.settings);
  const profiles = useAppStore((s) => s.profiles);
  const defaultProfileId = useAppStore((s) => s.defaultProfileId);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const setDefaultProfile = useAppStore((s) => s.setDefaultProfile);
  const clearAllData = useAppStore((s) => s.clearAllData);
  const notify = useAppStore((s) => s.notify);

  const [backupOpen, setBackupOpen] = useState(false);
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">অ্যাপ্লিকেশন সেটিংস</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          থিম, ডিফল্ট পছন্দ, স্টোরেজ ব্যবহার এবং ব্যাকআপ পরিচালনা করুন।
        </p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle>চেহারা ও ভাষা</CardTitle>
          <CardDescription>আপনার পছন্দমতো ডিসপ্লে থিম নির্ধারণ করুন</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label>থিম নির্বাচন</Label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "light", label: "লাইট", icon: Sun },
                { id: "dark", label: "ডার্ক", icon: Moon },
                { id: "system", label: "সিস্টেম", icon: Monitor },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = settings.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateSettings({ theme: opt.id })}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 rounded-xl border py-3 px-2 text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border bg-surface text-foreground hover:bg-surface-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="lang">ইন্টারফেসের ভাষা</Label>
              <Select
                id="lang"
                value="bn"
                onChange={() => notify("সম্পূর্ণ সাইটটি বাংলা ভাষায় পরিচালিত হয়।", "info")}
              >
                <option value="bn">বাংলা (ডিফল্ট)</option>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-border p-3">
              <div>
                <p className="text-sm font-medium">স্বয়ংক্রিয় প্রোফাইল পূরণ</p>
                <p className="text-xs text-muted-foreground">নতুন পোস্টারে ডিফল্ট প্রোফাইল লোড হবে</p>
              </div>
              <Switch
                checked={settings.autoFillProfile !== false}
                onCheckedChange={(val) => updateSettings({ autoFillProfile: val })}
                label="স্বয়ংক্রিয় প্রোফাইল পূরণ"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Defaults */}
      <Card>
        <CardHeader>
          <CardTitle>ডিফল্ট পছন্দসমূহ</CardTitle>
          <CardDescription>পোস্টার তৈরি ও ডাউনলোডের প্রাথমিক সেটিংস</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="default-profile">ডিফল্ট প্রোফাইল</Label>
            <Select
              id="default-profile"
              value={defaultProfileId || ""}
              onChange={(e) => setDefaultProfile(e.target.value || null)}
            >
              <option value="">কোনো ডিফল্ট নেই</option>
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.profileName} — {p.fullNameBn}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="default-org">ডিফল্ট সংগঠন</Label>
            <Select
              id="default-org"
              value={settings.defaultOrganizationId || "bnp"}
              onChange={(e) => updateSettings({ defaultOrganizationId: e.target.value })}
            >
              {ORGANIZATIONS.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.nameBn}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="default-format">ডিফল্ট এক্সপোর্ট ফরম্যাট</Label>
            <Select
              id="default-format"
              value={settings.defaultExportFormat || "png"}
              onChange={(e) => updateSettings({ defaultExportFormat: e.target.value })}
            >
              <option value="png">PNG (উচ্চ শার্পনেস)</option>
              <option value="jpg">JPG (হালকা ফাইল)</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="default-ratio">ডিফল্ট ক্যানভাস সাইজ</Label>
            <Select
              id="default-ratio"
              value={settings.defaultCanvasRatio || "portrait"}
              onChange={(e) => updateSettings({ defaultCanvasRatio: e.target.value })}
            >
              {Object.values(CANVAS_PRESETS).map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Storage & Backup */}
      <Card>
        <CardHeader>
          <CardTitle>স্টোরেজ, ব্যাকআপ ও ডেটা</CardTitle>
          <CardDescription>
            আপনার সকল প্রোফাইল ও ছবি ব্রাউজারেই থাকে। নিয়মিত ZIP ব্যাকআপ নিয়ে রাখার পরামর্শ দেওয়া হয়।
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <StorageIndicator />

          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setBackupOpen(true)}>
              <ArchiveRestore className="h-4 w-4" />
              <span>ব্যাকআপ ও পুনরুদ্ধার</span>
            </Button>
            <Button variant="dangerSoft" onClick={() => setClearConfirmOpen(true)}>
              <Trash2 className="h-4 w-4" />
              <span>সকল তথ্য মুছে ফেলুন</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Info links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/about"
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Info className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-foreground">অ্যাপ সম্পর্কে</p>
            <p className="text-xs text-muted-foreground">বৈশিষ্ট্য ও ঘোষণাপত্র</p>
          </div>
        </Link>

        <Link
          href="/privacy"
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-foreground">গোপনীয়তা নীতি</p>
            <p className="text-xs text-muted-foreground">ব্রাউজার স্টোরেজ ও নিরাপত্তা তথ্য</p>
          </div>
        </Link>
      </div>

      <BackupRestoreDialog open={backupOpen} onClose={() => setBackupOpen(false)} />

      <ConfirmationDialog
        open={clearConfirmOpen}
        onClose={() => setClearConfirmOpen(false)}
        title="সব তথ্য মুছে ফেলবেন?"
        description="এটি আপনার সকল প্রোফাইল, পোস্টার ইতিহাস, পছন্দসমূহ এবং IndexedDB-তে থাকা সকল ছবি স্থায়ীভাবে মুছে ফেলবে।"
        confirmLabel="হ্যাঁ, সব মুছে ফেলুন"
        onConfirm={async () => {
          await clearAllData();
          setClearConfirmOpen(false);
        }}
      />
    </div>
  );
}
