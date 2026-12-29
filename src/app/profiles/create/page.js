import { ProfileForm } from "@/components/profile/ProfileForm";

export const metadata = {
  title: "নতুন প্রোফাইল তৈরি",
};

export default function CreateProfilePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <ProfileForm />
    </div>
  );
}
