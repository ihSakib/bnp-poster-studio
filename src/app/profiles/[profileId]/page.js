"use client";

import { useParams } from "next/navigation";
import { UserCircle2 } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { EmptyState } from "@/components/common/EmptyState";

export default function EditProfilePage() {
  const params = useParams();
  const profileId = Array.isArray(params?.profileId) ? params.profileId[0] : params?.profileId;
  const hydrated = useAppStore((s) => s.hydrated);
  const profiles = useAppStore((s) => s.profiles);

  if (!hydrated) {
    return <div className="p-12 text-center text-sm text-muted-foreground">লোড হচ্ছে...</div>;
  }

  const profile = profiles.find((p) => p.id === profileId);

  if (!profile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={UserCircle2}
          title="প্রোফাইল পাওয়া যায়নি"
          description="নির্বাচিত প্রোফাইলটি খুঁজে পাওয়া যায়নি বা মুছে ফেলা হয়েছে।"
          actionLabel="সকল প্রোফাইলে ফিরুন"
          actionHref="/profiles"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <ProfileForm key={profile.id} existingProfile={profile} />
    </div>
  );
}
