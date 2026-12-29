import Link from "next/link";
import { Sparkles, ShieldCheck, Layers, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "পরিচিতি",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          বিএনপি পোস্টার স্টুডিও সম্পর্কে
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          “আপনার পরিচয়ে, আপনার পছন্দের পোস্টার।” — কোনো জটিল ডিজাইন সফটওয়্যার ছাড়াই বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) এবং এর অঙ্গ ও সহযোগী সংগঠনের নেতাকর্মীদের জন্য দ্রুত ও মানসম্মত বাংলা পোস্টার তৈরির একটি আধুনিক, স্বতন্ত্র ব্রাউজার-ভিত্তিক স্টুডিও।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            icon: Layers,
            title: "টেমপ্লেট-ভিত্তিক সহজ তৈরি",
            desc: "আধুনিক ও ঐতিহ্যবাহী বাংলাদেশি স্ট্রিট-ব্যানার — দুই ভিন্ন ধারার ৩৪টি প্রস্তুত পোস্টার, ব্যানার ও ফেস্টুন টেমপ্লেট থেকে বেছে নিয়ে কয়েক সেকেন্ডেই তৈরি করা যায়।",
          },
          {
            icon: Sparkles,
            title: "একাধিক প্রোফাইল ও অটো-ফিল",
            desc: "একাধিক সাংগঠনিক পরিচয় সংরক্ষণ করে যেকোনো পোস্টারে এক ক্লিকেই নাম, পদবি, কমিটি ও ছবি বসিয়ে নেওয়া যায়।",
          },
          {
            icon: CalendarDays,
            title: "সংগঠন ভিত্তিক ক্যালেন্ডার",
            desc: "যাচাইকৃত প্রতিষ্ঠাবার্ষিকী, জাতীয় দিবস ও ঐতিহাসিক তারিখ থেকে সরাসরি পোস্টার তৈরির সুবিধা।",
          },
          {
            icon: ShieldCheck,
            title: "১০০% ব্রাউজার-ভিত্তিক ও নিরাপদ",
            desc: "কোনো সার্ভার, ডেটাবেস বা লগইন নেই। আপনার ছবি ও তথ্য শুধুমাত্র আপনার নিজের ডিভাইসেই সংরক্ষিত থাকে।",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-border bg-surface p-5 shadow-xs space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-base font-semibold">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gold/40 bg-gold-soft/50 p-6 space-y-2 text-sm">
        <h2 className="font-bold text-foreground">স্বতন্ত্র প্ল্যাটফর্ম ও লোগো ঘোষণাপত্র</h2>
        <p className="text-muted-foreground leading-relaxed">
          এই অ্যাপ্লিকেশনটি একটি স্বতন্ত্র ওপেন-ফ্রন্টএন্ড টুল। এটি বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) কর্তৃক আনুষ্ঠানিকভাবে অনুমোদিত বা পরিচালিত কোনো ওয়েবসাইট নয়। এতে কোনো কাল্পনিক অফিসিয়াল লোগো সংযোজন করা হয়নি—ব্যবহারকারী নিজেই তাঁর নিজস্ব প্রামাণ্য লোগো আপলোড করে ব্যবহার করতে পারবেন।
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/templates">
          <Button>টেমপ্লেট দেখুন</Button>
        </Link>
        <Link href="/privacy">
          <Button variant="outline">গোপনীয়তা নীতি পড়ুন</Button>
        </Link>
      </div>
    </div>
  );
}
