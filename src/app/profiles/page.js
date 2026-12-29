"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus, UserCircle2 } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmationDialog } from "@/components/common/ConfirmationDialog";
import { Button } from "@/components/ui/button";

export default function ProfilesPage() {
  const hydrated = useAppStore((s) => s.hydrated);
  const profiles = useAppStore((s) => s.profiles);
  const defaultProfileId = useAppStore((s) => s.defaultProfileId);
  const setDefaultProfile = useAppStore((s) => s.setDefaultProfile);
  const duplicateProfile = useAppStore((s) => s.duplicateProfile);
  const deleteProfile = useAppStore((s) => s.deleteProfile);

  const [deleteTarget, setDeleteTarget] = useState(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">প্রোফাইল ব্যবস্থাপনা</h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-xl">
            একাধিক সাংগঠনিক পরিচয় তৈরি করুন। পোস্টার তৈরির সময় যেকোনো প্রোফাইল থেকে নাম, পদবি, কমিটি ও ছবি স্বয়ংক্রিয়ভাবে পূরণ হবে।
          </p>
        </div>
        <Link href="/profiles/create">
          <Button>
            <UserPlus className="h-4 w-4" />
            <span>নতুন প্রোফাইল তৈরি</span>
          </Button>
        </Link>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-muted-foreground">লোড হচ্ছে...</div>
      ) : profiles.length === 0 ? (
        <EmptyState
          icon={UserCircle2}
          title="এখনো কোনো প্রোফাইল তৈরি করা হয়নি"
          description="একটি প্রোফাইল তৈরি করলে প্রতিটি পোস্টারে বারবার নাম, পদবি, কমিটি ও ছবি দিতে হবে না।"
          actionLabel="প্রথম প্রোফাইল তৈরি করুন"
          actionHref="/profiles/create"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isDefault={profile.id === defaultProfileId}
              onSetDefault={setDefaultProfile}
              onDuplicate={duplicateProfile}
              onDelete={(p) => setDeleteTarget(p)}
            />
          ))}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="প্রোফাইল মুছে ফেলবেন?"
        description={`"${deleteTarget?.profileName || ""}" প্রোফাইল ও এর সাথে সংরক্ষিত ছবি আপনার ব্রাউজার থেকে মুছে যাবে।`}
        confirmLabel="মুছে ফেলুন"
        onConfirm={async () => {
          if (deleteTarget) await deleteProfile(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
