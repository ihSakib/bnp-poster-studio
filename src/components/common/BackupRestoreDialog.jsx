"use client";

import { useRef, useState } from "react";
import { Download, Upload, FileJson, FolderArchive, CheckCircle2, AlertCircle } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, Label } from "@/components/ui/form-controls";
import {
  exportJsonBackup,
  exportZipBackup,
  parseBackupFile,
  applyBackupRestore,
} from "@/lib/storage/backup";
import { toBnNumber } from "@/lib/utils/bengali";
import { useAppStore } from "@/stores/useAppStore";

export function BackupRestoreDialog({ open, onClose }) {
  const fileRef = useRef(null);
  const reloadFromStorage = useAppStore((s) => s.reloadFromStorage);
  const notify = useAppStore((s) => s.notify);

  const [busy, setBusy] = useState(false);
  const [parsed, setParsed] = useState(null);
  const [duplicateMode, setDuplicateMode] = useState("rename");
  const [errorMsg, setErrorMsg] = useState("");
  const [summary, setSummary] = useState("");

  const handleExportJson = () => {
    try {
      const res = exportJsonBackup();
      notify(`${toBnNumber(res.count)} টি প্রোফাইলসহ JSON ব্যাকআপ ডাউনলোড হয়েছে।`);
    } catch {
      notify("JSON ব্যাকআপ তৈরি করতে সমস্যা হয়েছে।", "error");
    }
  };

  const handleExportZip = async () => {
    setBusy(true);
    try {
      const res = await exportZipBackup();
      notify(
        `${toBnNumber(res.profiles)} টি প্রোফাইল ও ${toBnNumber(res.mediaCount)} টি ছবিসহ ZIP ব্যাকআপ ডাউনলোড হয়েছে।`
      );
    } catch (err) {
      console.error(err);
      notify("ZIP ব্যাকআপ তৈরি করতে সমস্যা হয়েছে।", "error");
    } finally {
      setBusy(false);
    }
  };

  const handlePickFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrorMsg("");
    setSummary("");
    setBusy(true);
    try {
      const result = await parseBackupFile(file);
      setParsed(result);
    } catch (err) {
      setParsed(null);
      setErrorMsg(err?.message || "ফাইলটি যাচাই করা যায়নি।");
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    if (!parsed) return;
    setBusy(true);
    setErrorMsg("");
    try {
      const res = await applyBackupRestore(parsed, { duplicateMode });
      reloadFromStorage();
      setSummary(
        `পুনরুদ্ধার সম্পন্ন: ${toBnNumber(res.addedProfiles)} টি প্রোফাইল, ${toBnNumber(res.addedPosters)} টি পোস্টার এবং ${toBnNumber(res.restoredMedia)} টি ছবি যুক্ত হয়েছে।`
      );
      setParsed(null);
      notify("ব্যাকআপ সফলভাবে পুনরুদ্ধার হয়েছে!");
    } catch (err) {
      console.error(err);
      setErrorMsg("পুনরুদ্ধার করার সময় ত্রুটি ঘটেছে।");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      title="ব্যাকআপ ও পুনরুদ্ধার"
      description="আপনার প্রোফাইল, পছন্দ, পোস্টারের ইতিহাস এবং ছবি নিরাপদে সংরক্ষণ বা ফিরিয়ে আনুন।"
      maxWidth="max-w-lg"
    >
      <div className="space-y-6">
        {/* Export */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-foreground">ব্যাকআপ ডাউনলোড করুন</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Button variant="outline" onClick={handleExportJson} disabled={busy}>
              <FileJson className="h-4 w-4 text-primary" />
              <span>JSON ব্যাকআপ</span>
            </Button>
            <Button onClick={handleExportZip} disabled={busy}>
              <FolderArchive className="h-4 w-4" />
              <span>পূর্ণ ZIP (ছবিসহ)</span>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            ছবি ও লোগোসহ সম্পূর্ণ সংরক্ষণের জন্য ZIP ব্যাকআপ ব্যবহার করুন।
          </p>
        </div>

        <hr className="border-border" />

        {/* Import */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-foreground">ব্যাকআপ ইমপোর্ট / পুনরুদ্ধার</h3>
          <Button
            variant="soft"
            className="w-full"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
          >
            <Upload className="h-4 w-4" />
            <span>ব্যাকআপ ফাইল নির্বাচন করুন (.json বা .zip)</span>
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,.zip,application/json,application/zip"
            className="hidden"
            onChange={handlePickFile}
          />

          {parsed && (
            <div className="space-y-3 rounded-xl border border-primary/40 bg-primary-soft/50 p-4">
              <div className="text-sm font-semibold text-foreground">
                ফাইল যাচাই সফল হয়েছে ({parsed.kind.toUpperCase()})
              </div>
              <ul className="text-xs text-foreground/85 space-y-1">
                <li>• প্রোফাইল: {toBnNumber(parsed.payload.data.profiles.length)} টি</li>
                <li>• পোস্টার ইতিহাস: {toBnNumber(parsed.payload.data.posters.length)} টি</li>
                {parsed.kind === "zip" && (
                  <li>• ছবি/মিডিয়া ফাইল: {toBnNumber(parsed.manifest?.media?.length || 0)} টি</li>
                )}
              </ul>

              <div className="space-y-1.5">
                <Label className="text-xs">একই আইডির তথ্য থাকলে কী করবেন?</Label>
                <Select value={duplicateMode} onChange={(e) => setDuplicateMode(e.target.value)}>
                  <option value="rename">নতুন কপি হিসেবে যুক্ত করুন (নিরাপদ)</option>
                  <option value="skip">বিদ্যমান তথ্য রেখে এড়িয়ে যান</option>
                  <option value="overwrite">বিদ্যমান তথ্য প্রতিস্থাপন করুন</option>
                </Select>
              </div>

              <Button className="w-full" onClick={handleRestore} disabled={busy}>
                <Download className="h-4 w-4 rotate-180" />
                <span>{busy ? "পুনরুদ্ধার হচ্ছে..." : "পুনরুদ্ধার নিশ্চিত করুন"}</span>
              </Button>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl bg-secondary-soft p-3 text-xs text-secondary">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {summary && (
            <div className="flex items-start gap-2 rounded-xl bg-success-soft p-3 text-xs text-success">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{summary}</span>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
