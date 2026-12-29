"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Save,
  RotateCcw,
  Sliders,
  FileText,
  Eye,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Palette,
  Layout,
  Image as ImageIcon,
} from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { applyProfileToValues, getInitialValuesForTemplate } from "@/templates/registry";
import { getEventById } from "@/data/events";
import { validateDynamicFields } from "@/lib/validation/schemas";
import { IDB_STORES, putBinaryItem, getBinaryItem } from "@/lib/storage/indexedDB";
import { renderNodeToDataUrl } from "@/lib/export/exportPoster";
import { createThumbnailBlobFromDataUrl } from "@/lib/image/compress";
import { generateId, toBnNumber } from "@/lib/utils/bengali";
import { PosterCanvas } from "@/components/poster/PosterCanvas";
import { ProfileSelector } from "@/components/profile/ProfileSelector";
import { DynamicFormRenderer } from "./DynamicFormRenderer";
import { ExportDialog } from "./ExportDialog";
import { ImageUploader } from "./ImageUploader";
import { Button } from "@/components/ui/button";
import { Label, Select, Switch } from "@/components/ui/form-controls";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

const PRESET_COLOR_PALETTES = [
  { name: "বিএনপি সবুজ-সোনালি", primary: "#006A4E", secondary: "#D72638", accent: "#C6A15B" },
  { name: "গভীর পান্না ও লাল", primary: "#004B37", secondary: "#B81D2D", accent: "#DFB86B" },
  { name: "শহিদ স্মরণ চারকোল", primary: "#1E2421", secondary: "#9E1B28", accent: "#C6A15B" },
  { name: "নীল-সবুজ আধুনিক", primary: "#0B5345", secondary: "#1B4F72", accent: "#D4AF37" },
];

export function PosterEditor({ template, initialProject = null, eventId = null }) {
  const hydrated = useAppStore((s) => s.hydrated);
  if (!hydrated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-8 text-sm text-muted-foreground">
        পোস্টার স্টুডিও প্রস্তুত হচ্ছে...
      </div>
    );
  }
  return (
    <PosterEditorWorkspace
      key={`${initialProject?.id || template.id}-${eventId || "none"}`}
      template={template}
      initialProject={initialProject}
      eventId={eventId}
    />
  );
}

function PosterEditorWorkspace({
  template,
  initialProject = null,
  eventId = null,
}) {
  const profiles = useAppStore((s) => s.profiles);
  const defaultProfileId = useAppStore((s) => s.defaultProfileId);
  const settings = useAppStore((s) => s.settings);
  const savePosterProject = useAppStore((s) => s.savePosterProject);
  const notify = useAppStore((s) => s.notify);

  const exportRef = useRef(null);

  const [initialAutoProfile] = useState(() => {
    if (initialProject) return null;
    if (!settings.autoFillProfile || !defaultProfileId) return null;
    return profiles.find((p) => p.id === defaultProfileId) || null;
  });

  const [projectId, setProjectId] = useState(() => initialProject?.id || generateId("poster"));
  const [selectedProfileId, setSelectedProfileId] = useState(
    () => initialProject?.profileId || initialAutoProfile?.id || null
  );
  const [values, setValues] = useState(() => {
    if (initialProject?.values) return initialProject.values;
    const event = eventId ? getEventById(eventId) : null;
    return getInitialValuesForTemplate(template, initialAutoProfile, event);
  });
  const [errors, setErrors] = useState({});

  const [styleOverrides, setStyleOverrides] = useState(
    () =>
      initialProject?.styleOverrides || {
        primaryColor: template?.colors?.primary || "#006A4E",
        secondaryColor: template?.colors?.secondary || "#D72638",
        accentColor: template?.colors?.accent || "#C6A15B",
        backgroundColor: template?.colors?.background || "#F7F8FA",
        textColor: template?.colors?.text || "#FFFFFF",
        fontFamily: template?.font?.family || "hind",
        titleScale: 1,
        lineHeight: 1.24,
        letterSpacing: 0,
        textAlign: template?.font?.align || "center",
        overlayOpacity: template?.overlayOpacity ?? 0.2,
      }
  );

  const [visibility, setVisibility] = useState(
    () =>
      initialProject?.visibility || {
        showLogo: true,
        showSubjectPhoto: template?.hasSubjectPhoto !== false,
        showSenderPhoto: true,
        showLeaderStrip: template?.hasLeaderStrip !== false,
        showFooter: true,
        showBadge: true,
        showOrnaments: true,
      }
  );

  const [layoutVariant, setLayoutVariant] = useState(
    () => initialProject?.layoutVariant || template?.layoutVariant || "default"
  );

  const [imageAdjust, setImageAdjust] = useState(
    () =>
      initialProject?.imageAdjust || {
        subject: { zoom: 1, x: 50, y: 20 },
        sender: { zoom: 1, x: 50, y: 20 },
      }
  );

  // Media IDs & live Object URLs
  const [mediaIds, setMediaIds] = useState(() => ({
    subject: initialProject?.mediaIds?.subject || null,
    sender: initialProject?.mediaIds?.sender || initialAutoProfile?.photoMediaId || null,
    logo: initialProject?.mediaIds?.logo || initialAutoProfile?.logoMediaId || null,
    customBg: initialProject?.mediaIds?.customBg || null,
    leader1: initialProject?.mediaIds?.leader1 || null,
    leader2: initialProject?.mediaIds?.leader2 || null,
    leader3: initialProject?.mediaIds?.leader3 || null,
  }));

  const [mediaUrls, setMediaUrls] = useState({
    subject: null,
    sender: null,
    logo: null,
    customBg: null,
    leader1: null,
    leader2: null,
    leader3: null,
  });

  const [mobileTab, setMobileTab] = useState("form"); // form | preview | style
  const [exportOpen, setExportOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Keep object URLs synchronized with mediaIds from IndexedDB
  useEffect(() => {
    const keys = ["subject", "sender", "logo", "customBg", "leader1", "leader2", "leader3"];
    let active = true;
    const createdUrls = [];

    Promise.all(
      keys.map(async (key) => {
        const id = mediaIds[key];
        if (!id) return [key, null];
        const rec = await getBinaryItem(IDB_STORES.MEDIA, id);
        if (!rec?.blob) return [key, null];
        const url = URL.createObjectURL(rec.blob);
        createdUrls.push(url);
        return [key, url];
      })
    ).then((pairs) => {
      if (!active) {
        createdUrls.forEach((u) => URL.revokeObjectURL(u));
        return;
      }
      setMediaUrls(Object.fromEntries(pairs));
    });

    return () => {
      active = false;
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [mediaIds]);

  const handleFieldChange = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleProfileSwitch = (profileId) => {
    setSelectedProfileId(profileId);
    if (!profileId) return;
    const profile = profiles.find((p) => p.id === profileId);
    if (!profile) return;
    // IMPORTANT: copy into poster state only; never mutate saved profile
    setValues((prev) => applyProfileToValues(template, prev, profile));
    setMediaIds((prev) => ({
      ...prev,
      sender: profile.photoMediaId || prev.sender,
      logo: profile.logoMediaId || prev.logo,
    }));
    notify(`"${profile.profileName}" থেকে তথ্য লোড হয়েছে।`, "info");
  };

  const saveMediaBlob = async (slot, blob, name = "image") => {
    const id = generateId(`media_${slot}`);
    await putBinaryItem(IDB_STORES.MEDIA, id, blob, { name });
    setMediaIds((prev) => ({ ...prev, [slot]: id }));
  };

  const removeMediaSlot = (slot) => {
    setMediaIds((prev) => ({ ...prev, [slot]: null }));
  };

  const handleResetTemplate = () => {
    setValues({ ...(template?.defaults || {}) });
    setStyleOverrides({
      primaryColor: template?.colors?.primary || "#006A4E",
      secondaryColor: template?.colors?.secondary || "#D72638",
      accentColor: template?.colors?.accent || "#C6A15B",
      backgroundColor: template?.colors?.background || "#F7F8FA",
      textColor: template?.colors?.text || "#FFFFFF",
      fontFamily: template?.font?.family || "hind",
      titleScale: 1,
      lineHeight: 1.24,
      letterSpacing: 0,
      textAlign: template?.font?.align || "center",
      overlayOpacity: template?.overlayOpacity ?? 0.2,
    });
    setVisibility({
      showLogo: true,
      showSubjectPhoto: template?.hasSubjectPhoto !== false,
      showSenderPhoto: true,
      showFooter: true,
      showBadge: true,
      showOrnaments: true,
    });
    setLayoutVariant(template?.layoutVariant || "default");
    setImageAdjust({ subject: { zoom: 1, x: 50, y: 20 }, sender: { zoom: 1, x: 50, y: 20 } });
    setMediaIds((prev) => ({ ...prev, customBg: null }));
    setErrors({});
    notify("টেমপ্লেটটি মূল ডিজাইনে ফিরিয়ে নেওয়া হয়েছে।", "info");
  };

  const saveProjectToHistory = async ({ thumbBlob = null, exportBlob = null, silent = false } = {}) => {
    setSaving(true);
    try {
      let thumbnailId = initialProject?.thumbnailId || null;
      let exportMediaId = initialProject?.exportMediaId || null;

      if (thumbBlob) {
        thumbnailId = generateId("thumb");
        await putBinaryItem(IDB_STORES.THUMBNAILS, thumbnailId, thumbBlob, {
          name: values.headline || template.name,
        });
      } else if (exportRef.current) {
        try {
          const previewUrl = await renderNodeToDataUrl(exportRef.current, {
            format: "jpg",
            width: template.canvas.width,
            height: template.canvas.height,
            quality: 0.72,
            pixelRatio: 0.4,
          });
          const generatedThumb = await createThumbnailBlobFromDataUrl(previewUrl, 340);
          thumbnailId = generateId("thumb");
          await putBinaryItem(IDB_STORES.THUMBNAILS, thumbnailId, generatedThumb, {
            name: values.headline || template.name,
          });
        } catch {
          // keep saving metadata even if thumbnail capture fails
        }
      }

      if (exportBlob) {
        exportMediaId = generateId("export");
        await putBinaryItem(IDB_STORES.EXPORTS, exportMediaId, exportBlob, {
          name: values.headline || template.name,
        });
      }

      const activeProfile = profiles.find((p) => p.id === selectedProfileId);
      const res = savePosterProject({
        id: projectId,
        title: values.headline || template.name,
        templateId: template.id,
        templateName: template.name,
        profileId: selectedProfileId || null,
        profileName: activeProfile?.profileName || "",
        values,
        styleOverrides,
        visibility,
        layoutVariant,
        imageAdjust,
        mediaIds,
        thumbnailId,
        exportMediaId,
        canvas: template.canvas,
      });

      if (res.ok && !silent) {
        setProjectId(res.poster.id);
        notify("পোস্টার প্রজেক্ট সফলভাবে সংরক্ষিত হয়েছে।");
      }
      return res;
    } catch (err) {
      console.error(err);
      if (!silent) notify("সংরক্ষণ করতে সমস্যা হয়েছে।", "error");
      return { ok: false };
    } finally {
      setSaving(false);
    }
  };

  const handleOpenExport = () => {
    const check = validateDynamicFields(template.fields, values);
    if (!check.valid) {
      setErrors(check.errors);
      setMobileTab("form");
      notify("এক্সপোর্ট করার আগে আবশ্যক তথ্যগুলো পূরণ করুন।", "error");
      return;
    }
    setExportOpen(true);
  };

  const photoAspect =
    template?.photoDimensions?.width && template?.photoDimensions?.height
      ? template.photoDimensions.width / template.photoDimensions.height
      : 1;

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Studio Toolbar */}
      <div className="sticky top-16 z-30 border-b border-border bg-surface/95 backdrop-blur-md px-4 py-2.5">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link href="/templates">
              <Button variant="outline" size="icon" className="h-9 w-9" aria-label="টেমপ্লেটে ফিরুন">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-sm sm:text-base font-bold text-foreground">
                  {template.name}
                </h1>
                <Badge variant={template.style === "traditional" ? "gold" : "default"} className="hidden sm:inline-flex">
                  {template.style === "traditional" ? "ঐতিহ্যবাহী" : "আধুনিক"}
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground">
                সাইজ: {toBnNumber(template.canvas.width)} × {toBnNumber(template.canvas.height)} পিক্সেল
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleResetTemplate} title="মূল ডিজাইনে ফিরুন" className="hidden sm:inline-flex">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>রিসেট</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => saveProjectToHistory()}
              disabled={saving}
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "সংরক্ষণ..." : "সংরক্ষণ"}</span>
            </Button>
            <Button size="sm" onClick={handleOpenExport}>
              <Download className="h-3.5 w-3.5" />
              <span>ডাউনলোড</span>
            </Button>
          </div>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-xl bg-surface-muted p-1 lg:hidden">
          {[
            { id: "form", label: "তথ্য দিন", icon: FileText },
            { id: "preview", label: "প্রিভিউ", icon: Eye },
            { id: "style", label: "ডিজাইন", icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileTab(tab.id)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer",
                  mobileTab === tab.id
                    ? "bg-surface text-primary shadow-xs"
                    : "text-muted-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 3-Column Editor Workspace */}
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)_280px] xl:grid-cols-[350px_minmax(0,1fr)_310px] overflow-x-hidden">
        {/* LEFT SIDEBAR: Profile + Dynamic Form */}
        <aside
          className={cn(
            "min-w-0 border-b lg:border-b-0 lg:border-r border-border bg-surface p-4 sm:p-5 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto space-y-6",
            mobileTab !== "form" && "hidden lg:block"
          )}
        >
          <ProfileSelector
            selectedProfileId={selectedProfileId}
            onSelect={handleProfileSwitch}
          />

          <DynamicFormRenderer
            fields={template.fields}
            values={values}
            errors={errors}
            onChange={handleFieldChange}
            subjectPhotoUrl={mediaUrls.subject}
            onSaveSubjectPhoto={(blob) => saveMediaBlob("subject", blob, "মূল ছবি")}
            onRemoveSubjectPhoto={() => removeMediaSlot("subject")}
            senderPhotoUrl={mediaUrls.sender}
            onSaveSenderPhoto={(blob) => saveMediaBlob("sender", blob, "শুভেচ্ছাকারীর ছবি")}
            onRemoveSenderPhoto={() => removeMediaSlot("sender")}
            orgLogoUrl={mediaUrls.logo}
            onSaveOrgLogo={(blob) => saveMediaBlob("logo", blob, "সংগঠনের লোগো")}
            onRemoveOrgLogo={() => removeMediaSlot("logo")}
            hasLeaderStrip={Boolean(template.hasLeaderStrip)}
            leaderPhotos={{
              leader1: mediaUrls.leader1,
              leader2: mediaUrls.leader2,
              leader3: mediaUrls.leader3,
            }}
            onSaveLeaderPhoto={(slot, blob, label) => saveMediaBlob(slot, blob, label)}
            onRemoveLeaderPhoto={(slot) => removeMediaSlot(slot)}
            photoAspect={photoAspect}
          />
        </aside>

        {/* CENTER: Live Canvas Preview */}
        <section
          className={cn(
            "min-w-0 flex flex-col items-center justify-center bg-surface-muted/70 p-4 sm:p-6 lg:min-h-[calc(100vh-8rem)] overflow-hidden",
            mobileTab !== "preview" && "hidden lg:flex"
          )}
        >
          <PosterCanvas
            config={template}
            values={values}
            subjectPhotoUrl={mediaUrls.subject}
            senderPhotoUrl={mediaUrls.sender}
            orgLogoUrl={mediaUrls.logo}
            leaderPhotos={{
              leader1: mediaUrls.leader1,
              leader2: mediaUrls.leader2,
              leader3: mediaUrls.leader3,
            }}
            customBgUrl={mediaUrls.customBg}
            styleOverrides={styleOverrides}
            visibility={visibility}
            imageAdjust={imageAdjust}
            layoutVariant={layoutVariant}
            exportRef={exportRef}
          />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:hidden w-full">
            <Button size="lg" className="w-full max-w-xs" onClick={handleOpenExport}>
              <Download className="h-4 w-4" />
              <span>পোস্টার ডাউনলোড করুন</span>
            </Button>
          </div>
        </section>

        {/* RIGHT SIDEBAR: Customization Controls */}
        <aside
          className={cn(
            "border-t lg:border-t-0 lg:border-l border-border bg-surface p-4 sm:p-5 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto space-y-6",
            mobileTab !== "style" && "hidden lg:block"
          )}
        >
          {/* Typography */}
          <div className="space-y-3.5">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
              <FileText className="h-3.5 w-3.5" />
              <span>ফন্ট ও লেখা বিন্যাস</span>
            </h3>

            <div className="space-y-1.5">
              <Label>বাংলা ফন্ট</Label>
              <Select
                value={styleOverrides.fontFamily}
                onChange={(e) => setStyleOverrides((p) => ({ ...p, fontFamily: e.target.value }))}
              >
                <option value="hind">হিন্দ শিলিগুড়ি (আধুনিক)</option>
                <option value="noto">নোটো সান্স বেঙ্গলি (স্পষ্ট ক্লাসিক)</option>
                <option value="anek">অনেক বাংলা (বোল্ড ব্যানার)</option>
                <option value="baloo">বালু দা ২ (উৎসব ও ক্যালিগ্রাফি)</option>
                <option value="tiro">তিরো বাংলা (ক্লাসিক সেরিফ / শোক)</option>
                <option value="inter">ইন্টার + বাংলা (মিশ্র)</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <Label>শিরোনামের আকার</Label>
                <span className="text-muted-foreground">{toBnNumber(Math.round(styleOverrides.titleScale * 100))}%</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={1.35}
                step={0.05}
                value={styleOverrides.titleScale}
                onChange={(e) => setStyleOverrides((p) => ({ ...p, titleScale: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <Label>লাইনের দূরত্ব</Label>
                <span className="text-muted-foreground">{toBnNumber(Number(styleOverrides.lineHeight).toFixed(2))}</span>
              </div>
              <input
                type="range"
                min={1.0}
                max={1.7}
                step={0.04}
                value={styleOverrides.lineHeight}
                onChange={(e) => setStyleOverrides((p) => ({ ...p, lineHeight: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <Label>অক্ষরের দূরত্ব</Label>
                <span className="text-muted-foreground">{toBnNumber(styleOverrides.letterSpacing)} পিক্সেল</span>
              </div>
              <input
                type="range"
                min={-1}
                max={4}
                step={0.5}
                value={styleOverrides.letterSpacing}
                onChange={(e) => setStyleOverrides((p) => ({ ...p, letterSpacing: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <Label>লেখার অ্যালাইনমেন্ট</Label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: "left", icon: AlignLeft, label: "বামে" },
                  { id: "center", icon: AlignCenter, label: "মাঝে" },
                  { id: "right", icon: AlignRight, label: "ডানে" },
                ].map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <Button
                      key={opt.id}
                      type="button"
                      size="sm"
                      variant={styleOverrides.textAlign === opt.id ? "default" : "outline"}
                      onClick={() => setStyleOverrides((p) => ({ ...p, textAlign: opt.id }))}
                      aria-label={opt.label}
                    >
                      <Icon className="h-4 w-4" />
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Colors & Background */}
          <div className="space-y-3.5">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
              <Palette className="h-3.5 w-3.5" />
              <span>রঙ ও ব্যাকগ্রাউন্ড</span>
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {PRESET_COLOR_PALETTES.map((pal) => (
                <button
                  key={pal.name}
                  type="button"
                  onClick={() =>
                    setStyleOverrides((p) => ({
                      ...p,
                      primaryColor: pal.primary,
                      secondaryColor: pal.secondary,
                      accentColor: pal.accent,
                    }))
                  }
                  className="flex flex-col gap-1.5 rounded-xl border border-border p-2.5 text-left hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <div className="flex gap-1">
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: pal.primary }} />
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: pal.secondary }} />
                    <span className="h-4 w-4 rounded-full" style={{ backgroundColor: pal.accent }} />
                  </div>
                  <span className="text-[11px] font-medium text-foreground leading-tight">{pal.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">প্রধান রঙ</Label>
                <input
                  type="color"
                  value={styleOverrides.primaryColor}
                  onChange={(e) => setStyleOverrides((p) => ({ ...p, primaryColor: e.target.value }))}
                  className="h-9 w-full cursor-pointer rounded-lg border border-border bg-transparent"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">লেখার রঙ</Label>
                <input
                  type="color"
                  value={styleOverrides.textColor?.startsWith("#") ? styleOverrides.textColor : "#FFFFFF"}
                  onChange={(e) => setStyleOverrides((p) => ({ ...p, textColor: e.target.value }))}
                  className="h-9 w-full cursor-pointer rounded-lg border border-border bg-transparent"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <Label>ব্যাকগ্রাউন্ড ওভারলে</Label>
                <span className="text-muted-foreground">{toBnNumber(Math.round((styleOverrides.overlayOpacity || 0) * 100))}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.75}
                step={0.05}
                value={styleOverrides.overlayOpacity || 0}
                onChange={(e) => setStyleOverrides((p) => ({ ...p, overlayOpacity: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>

            <ImageUploader
              label="নিজস্ব ব্যাকগ্রাউন্ড ছবি (ঐচ্ছিক)"
              previewUrl={mediaUrls.customBg}
              onSaveBlob={(blob) => saveMediaBlob("customBg", blob, "ব্যাকগ্রাউন্ড ছবি")}
              onRemove={() => removeMediaSlot("customBg")}
              enableCrop={false}
              compact
              hint="টেমপ্লেটের মূল ব্যাকগ্রাউন্ড প্রতিস্থাপন করবে"
            />
          </div>

          {/* Photo Adjust */}
          {(mediaUrls.subject || mediaUrls.sender) && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
                <ImageIcon className="h-3.5 w-3.5" />
                <span>ছবির জুম ও অবস্থান</span>
              </h3>
              {mediaUrls.subject && (
                <div className="space-y-2 rounded-xl bg-surface-muted/60 p-3">
                  <p className="text-xs font-semibold">মূল ছবি</p>
                  <div className="space-y-1">
                    <span className="text-[11px] text-muted-foreground">জুম</span>
                    <input
                      type="range"
                      min={1}
                      max={2.2}
                      step={0.05}
                      value={imageAdjust.subject?.zoom || 1}
                      onChange={(e) =>
                        setImageAdjust((p) => ({
                          ...p,
                          subject: { ...p.subject, zoom: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] text-muted-foreground">উপর–নিচ অবস্থান</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={imageAdjust.subject?.y ?? 20}
                      onChange={(e) =>
                        setImageAdjust((p) => ({
                          ...p,
                          subject: { ...p.subject, y: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                </div>
              )}
              {mediaUrls.sender && (
                <div className="space-y-2 rounded-xl bg-surface-muted/60 p-3">
                  <p className="text-xs font-semibold">শুভেচ্ছাকারীর ছবি</p>
                  <input
                    type="range"
                    min={1}
                    max={2.2}
                    step={0.05}
                    value={imageAdjust.sender?.zoom || 1}
                    onChange={(e) =>
                      setImageAdjust((p) => ({
                        ...p,
                        sender: { ...p.sender, zoom: Number(e.target.value) },
                      }))
                    }
                    className="w-full accent-primary"
                  />
                </div>
              )}
            </div>
          )}

          {/* Layout & Element Visibility */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
              <Layout className="h-3.5 w-3.5" />
              <span>লেআউট ও উপাদান</span>
            </h3>

            <div className="space-y-1.5">
              <Label>লেআউট ভ্যারিয়েশন</Label>
              <Select value={layoutVariant} onChange={(e) => setLayoutVariant(e.target.value)}>
                <option value="default">মূল লেআউট</option>
                <option value="centered">কেন্দ্রমুখী বিন্যাস</option>
                <option value="photo-left">ছবি বাম পাশে</option>
                <option value="square-frame">বর্গাকার ছবির ফ্রেম</option>
                <option value="color-photo">রঙিন ছবি (স্মরণ পোস্টার)</option>
                <option value="bw">সাদা-কালো প্রিন্ট (নির্বাচনী পোস্টার)</option>
              </Select>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                { key: "showLogo", label: "লোগো / প্রতীক স্থান দেখান" },
                { key: "showBadge", label: "তারিখ / শিরোনাম ব্যাজ" },
                { key: "showOrnaments", label: "ওয়েভ, ফ্রেম ও নকশা" },
                { key: "showSenderPhoto", label: "শুভেচ্ছাকারীর ছবি" },
                { key: "showFooter", label: "সৌজন্য / আয়োজক ফুটার" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium">{item.label}</span>
                  <Switch
                    checked={visibility[item.key] !== false}
                    onCheckedChange={(val) => setVisibility((p) => ({ ...p, [item.key]: val }))}
                    label={item.label}
                  />
                </div>
              ))}
              {template.hasLeaderStrip && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium">উপরের সারির নেতৃবৃন্দের ছবি</span>
                  <Switch
                    checked={visibility.showLeaderStrip !== false}
                    onCheckedChange={(val) =>
                      setVisibility((p) => ({ ...p, showLeaderStrip: val }))
                    }
                    label="উপরের সারির নেতৃবৃন্দের ছবি"
                  />
                </div>
              )}
              {template.hasSubjectPhoto && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium">মূল ছবি দেখান</span>
                  <Switch
                    checked={visibility.showSubjectPhoto !== false}
                    onCheckedChange={(val) =>
                      setVisibility((p) => ({ ...p, showSubjectPhoto: val }))
                    }
                    label="মূল ছবি দেখান"
                  />
                </div>
              )}
            </div>

            <Button variant="outline" size="sm" className="w-full mt-2" onClick={handleResetTemplate}>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>মূল টেমপ্লেটে রিসেট করুন</span>
            </Button>
          </div>
        </aside>
      </div>

      <ExportDialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        exportRef={exportRef}
        template={template}
        defaultFilename={values.headline || template.name}
        defaultFormat={settings.defaultExportFormat || "png"}
        onExportSuccess={async ({ blob, thumbBlob }) => {
          await saveProjectToHistory({ blob, thumbBlob, silent: true });
          notify("পোস্টার ডাউনলোড ও ইতিহাসে সংরক্ষিত হয়েছে!");
        }}
      />
    </div>
  );
}
