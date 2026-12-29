"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Switch } from "@/components/ui/form-controls";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ImageUploader } from "@/components/editor/ImageUploader";
import { ORGANIZATIONS } from "@/data/organizations";
import { COMMITTEE_TYPES, DISTRICTS_BY_DIVISION, DIVISIONS } from "@/data/locations";
import { profileSchema } from "@/lib/validation/schemas";
import { IDB_STORES, putBinaryItem, deleteBinaryItem } from "@/lib/storage/indexedDB";
import { useIndexedImage } from "@/hooks/useIndexedImage";
import { generateId } from "@/lib/utils/bengali";
import { useAppStore } from "@/stores/useAppStore";

export function ProfileForm({ existingProfile = null }) {
  const router = useRouter();
  const addProfile = useAppStore((s) => s.addProfile);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const setDefaultProfile = useAppStore((s) => s.setDefaultProfile);
  const defaultProfileId = useAppStore((s) => s.defaultProfileId);
  const notify = useAppStore((s) => s.notify);

  const isEditing = Boolean(existingProfile);

  const [form, setForm] = useState({
    profileName: existingProfile?.profileName || "",
    fullNameBn: existingProfile?.fullNameBn || "",
    fullNameEn: existingProfile?.fullNameEn || "",
    mobile: existingProfile?.mobile || "",
    facebookUrl: existingProfile?.facebookUrl || "",
    organizationId: existingProfile?.organizationId || "bnp",
    designation: existingProfile?.designation || "",
    committeeType: existingProfile?.committeeType || "জেলা কমিটি",
    committeeName: existingProfile?.committeeName || "",
    division: existingProfile?.division || "ঢাকা",
    district: existingProfile?.district || "ঢাকা",
    upazila: existingProfile?.upazila || "",
    union: existingProfile?.union || "",
    ward: existingProfile?.ward || "",
    setAsDefault: isEditing ? defaultProfileId === existingProfile.id : false,
  });

  const [photoMediaId, setPhotoMediaId] = useState(existingProfile?.photoMediaId || null);
  const [logoMediaId, setLogoMediaId] = useState(existingProfile?.logoMediaId || null);
  const [pendingPhotoBlob, setPendingPhotoBlob] = useState(null);
  const [pendingLogoBlob, setPendingLogoBlob] = useState(null);
  const [pendingPhotoPreview, setPendingPhotoPreview] = useState(null);
  const [pendingLogoPreview, setPendingLogoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const { url: savedPhotoUrl } = useIndexedImage(photoMediaId);
  const { url: savedLogoUrl } = useIndexedImage(logoMediaId);

  useEffect(() => {
    return () => {
      if (pendingPhotoPreview) URL.revokeObjectURL(pendingPhotoPreview);
      if (pendingLogoPreview) URL.revokeObjectURL(pendingLogoPreview);
    };
  }, [pendingPhotoPreview, pendingLogoPreview]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const districts = DISTRICTS_BY_DIVISION[form.division] || [];

  const handleSavePhoto = (blob) => {
    if (pendingPhotoPreview) URL.revokeObjectURL(pendingPhotoPreview);
    setPendingPhotoBlob(blob);
    setPendingPhotoPreview(URL.createObjectURL(blob));
  };

  const handleSaveLogo = (blob) => {
    if (pendingLogoPreview) URL.revokeObjectURL(pendingLogoPreview);
    setPendingLogoBlob(blob);
    setPendingLogoPreview(URL.createObjectURL(blob));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = profileSchema.safeParse(form);
    if (!result.success) {
      const nextErrs = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path?.[0];
        if (key && !nextErrs[key]) nextErrs[key] = issue.message;
      });
      setErrors(nextErrs);
      notify("অনুগ্রহ করে চিহ্নিত তথ্যগুলো সঠিকভাবে পূরণ করুন।", "error");
      return;
    }

    setSaving(true);
    try {
      let nextPhotoId = photoMediaId;
      let nextLogoId = logoMediaId;

      if (pendingPhotoBlob) {
        const id = generateId("media_photo");
        await putBinaryItem(IDB_STORES.MEDIA, id, pendingPhotoBlob, { name: "প্রোফাইল ছবি" });
        if (photoMediaId && photoMediaId !== id) {
          await deleteBinaryItem(IDB_STORES.MEDIA, photoMediaId);
        }
        nextPhotoId = id;
      }

      if (pendingLogoBlob) {
        const id = generateId("media_logo");
        await putBinaryItem(IDB_STORES.MEDIA, id, pendingLogoBlob, { name: "সংগঠনের লোগো" });
        if (logoMediaId && logoMediaId !== id) {
          await deleteBinaryItem(IDB_STORES.MEDIA, logoMediaId);
        }
        nextLogoId = id;
      }

      const payload = {
        ...result.data,
        photoMediaId: nextPhotoId,
        logoMediaId: nextLogoId,
        setAsDefault: form.setAsDefault,
      };

      if (isEditing) {
        updateProfile(existingProfile.id, payload);
        if (form.setAsDefault) setDefaultProfile(existingProfile.id);
      } else {
        addProfile(payload);
      }
      router.push("/profiles");
    } catch (err) {
      console.error(err);
      notify("প্রোফাইল সংরক্ষণ করতে সমস্যা হয়েছে।", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/profiles">
            <Button variant="outline" size="icon" aria-label="ফিরে যান">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {isEditing ? "প্রোফাইল সম্পাদনা করুন" : "নতুন প্রোফাইল তৈরি করুন"}
            </h1>
            <p className="text-sm text-muted-foreground">
              এই তথ্য পোস্টার তৈরির সময় স্বয়ংক্রিয়ভাবে পূরণ হবে। পোস্টারে পরিবর্তন করলে মূল প্রোফাইল অপরিবর্তিত থাকবে।
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Personal Info */}
          <Card>
            <CardHeader>
              <CardTitle>ব্যক্তিগত তথ্য</CardTitle>
              <CardDescription>আপনার পরিচিতি ও যোগাযোগের তথ্য</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label required htmlFor="profileName">প্রোফাইলের নাম (সাবটাইটেল/পরিচয়)</Label>
                <Input
                  id="profileName"
                  value={form.profileName}
                  onChange={(e) => setField("profileName", e.target.value)}
                  placeholder="যেমন: আমার যুবদল পরিচয়"
                />
                {errors.profileName && <p className="text-xs text-secondary">{errors.profileName}</p>}
              </div>

              <div className="space-y-1.5">
                <Label required htmlFor="fullNameBn">পূর্ণ নাম (বাংলা)</Label>
                <Input
                  id="fullNameBn"
                  value={form.fullNameBn}
                  onChange={(e) => setField("fullNameBn", e.target.value)}
                  placeholder="যেমন: মো. রাশেদুল ইসলাম"
                />
                {errors.fullNameBn && <p className="text-xs text-secondary">{errors.fullNameBn}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="fullNameEn">পূর্ণ নাম (ইংরেজি - ঐচ্ছিক)</Label>
                <Input
                  id="fullNameEn"
                  value={form.fullNameEn}
                  onChange={(e) => setField("fullNameEn", e.target.value)}
                  placeholder="যেমন: Md. Rashedul Islam"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="mobile">মোবাইল নম্বর (ঐচ্ছিক)</Label>
                <Input
                  id="mobile"
                  value={form.mobile}
                  onChange={(e) => setField("mobile", e.target.value)}
                  placeholder="017XXXXXXXX"
                />
                {errors.mobile && <p className="text-xs text-secondary">{errors.mobile}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="facebookUrl">ফেসবুক প্রোফাইল লিংক (ঐচ্ছিক)</Label>
                <Input
                  id="facebookUrl"
                  value={form.facebookUrl}
                  onChange={(e) => setField("facebookUrl", e.target.value)}
                  placeholder="https://facebook.com/..."
                />
                {errors.facebookUrl && <p className="text-xs text-secondary">{errors.facebookUrl}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Organizational Info */}
          <Card>
            <CardHeader>
              <CardTitle>সাংগঠনিক তথ্য</CardTitle>
              <CardDescription>বিএনপি বা আপনার সংশ্লিষ্ট অঙ্গ/সহযোগী সংগঠন</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label required htmlFor="organizationId">সংগঠন</Label>
                <Select
                  id="organizationId"
                  value={form.organizationId}
                  onChange={(e) => setField("organizationId", e.target.value)}
                >
                  {ORGANIZATIONS.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.nameBn} ({org.typeLabel})
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="designation">পদবি</Label>
                <Input
                  id="designation"
                  value={form.designation}
                  onChange={(e) => setField("designation", e.target.value)}
                  placeholder="যেমন: যুগ্ম আহ্বায়ক / সভাপতি"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="committeeType">কমিটির ধরন</Label>
                <Select
                  id="committeeType"
                  value={form.committeeType}
                  onChange={(e) => setField("committeeType", e.target.value)}
                >
                  {COMMITTEE_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="committeeName">কমিটি / ইউনিটের নাম</Label>
                <Input
                  id="committeeName"
                  value={form.committeeName}
                  onChange={(e) => setField("committeeName", e.target.value)}
                  placeholder="যেমন: ঢাকা মহানগর উত্তর যুবদল"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="division">বিভাগ</Label>
                <Select
                  id="division"
                  value={form.division}
                  onChange={(e) => {
                    const div = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      division: div,
                      district: DISTRICTS_BY_DIVISION[div]?.[0] || "",
                    }));
                  }}
                >
                  {DIVISIONS.map((div) => (
                    <option key={div} value={div}>{div}</option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="district">জেলা</Label>
                <Select
                  id="district"
                  value={form.district}
                  onChange={(e) => setField("district", e.target.value)}
                >
                  {districts.map((dist) => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="upazila">উপজেলা / থানা</Label>
                <Input
                  id="upazila"
                  value={form.upazila}
                  onChange={(e) => setField("upazila", e.target.value)}
                  placeholder="যেমন: মিরপুর"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="union">ইউনিয়ন / পৌরসভা</Label>
                <Input
                  id="union"
                  value={form.union}
                  onChange={(e) => setField("union", e.target.value)}
                  placeholder="ঐচ্ছিক"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="ward">ওয়ার্ড</Label>
                <Input
                  id="ward"
                  value={form.ward}
                  onChange={(e) => setField("ward", e.target.value)}
                  placeholder="যেমন: ০৪ নং ওয়ার্ড"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Media & Save sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>ছবি ও লোগো</CardTitle>
              <CardDescription>ব্রাউজারের IndexedDB-তে নিরাপদে সংরক্ষিত হয়।</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <ImageUploader
                label="প্রোফাইল ছবি"
                previewUrl={pendingPhotoPreview || savedPhotoUrl}
                onSaveBlob={handleSavePhoto}
                onRemove={() => {
                  setPendingPhotoBlob(null);
                  setPendingPhotoPreview(null);
                  setPhotoMediaId(null);
                }}
                aspect={1}
                cropShape="round"
                hint="বর্গাকার বা গোল ক্রপ পোস্টারে সুন্দর দেখায়"
              />

              <ImageUploader
                label="সংগঠনের লোগো (ঐচ্ছিক)"
                previewUrl={pendingLogoPreview || savedLogoUrl}
                onSaveBlob={handleSaveLogo}
                onRemove={() => {
                  setPendingLogoBlob(null);
                  setPendingLogoPreview(null);
                  setLogoMediaId(null);
                }}
                aspect={1}
                cropShape="rect"
                hint="আপনার নিজস্ব প্রামাণ্য PNG/JPG লোগো ব্যবহার করুন"
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">ডিফল্ট প্রোফাইল হিসেবে সেট করুন</p>
                  <p className="text-xs text-muted-foreground">নতুন পোস্টারে স্বয়ংক্রিয়ভাবে ব্যবহৃত হবে</p>
                </div>
                <Switch
                  checked={form.setAsDefault}
                  onCheckedChange={(val) => setField("setAsDefault", val)}
                  label="ডিফল্ট প্রোফাইল"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={saving}>
                <Save className="h-4 w-4" />
                <span>{saving ? "সংরক্ষণ হচ্ছে..." : isEditing ? "পরিবর্তন সংরক্ষণ" : "প্রোফাইল সংরক্ষণ"}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
