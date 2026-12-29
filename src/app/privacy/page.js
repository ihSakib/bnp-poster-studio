import Link from "next/link";
import { ShieldCheck, Database, HardDrive, ArchiveRestore, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "গোপনীয়তা নীতি",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          গোপনীয়তা ও ডেটা সুরক্ষা নীতি
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          বিএনপি পোস্টার স্টুডিও একটি সম্পূর্ণ লোকাল-ফার্স্ট (Local-First) ওয়েব অ্যাপ্লিকেশন। আপনার ব্যক্তিগত গোপনীয়তা আমাদের সর্বোচ্চ অগ্রাধিকার।
        </p>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-surface p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Database className="h-4 w-4 text-primary" />
            <h2>কোনো সার্ভারে তথ্য পাঠানো হয় না</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            আপনার নাম, মোবাইল নম্বর, ফেসবুক লিংক, প্রোফাইল ছবি, সংগঠনের লোগো কিংবা তৈরি করা পোস্টার—কোনোটিই কোনো বাহ্যিক সার্ভারে আপলোড বা সংরক্ষণ করা হয় না। এই অ্যাপে কোনো অ্যাকাউন্ট খোলা বা লগইনের ব্যবস্থা নেই।
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <HardDrive className="h-4 w-4 text-primary" />
            <h2>ব্রাউজারে তথ্য কীভাবে সংরক্ষিত থাকে?</h2>
          </div>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1.5 leading-relaxed">
            <li>
              <strong className="text-foreground">localStorage:</strong> প্রোফাইলের টেক্সট তথ্য, সেটিংস, পছন্দের তালিকা এবং পোস্টার ইতিহাসের মেটাডেটা।
            </li>
            <li>
              <strong className="text-foreground">IndexedDB:</strong> প্রোফাইল ছবি, সংগঠনের লোগো, আপলোড করা ছবি, পোস্টার থাম্বনেইল এবং এক্সপোর্ট করা ইমেজ ফাইল।
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <ArchiveRestore className="h-4 w-4 text-primary" />
            <h2>ব্যাকআপ ও সীমাবদ্ধতা</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            আপনি যদি ব্রাউজারের ক্যাশ বা সাইট ডেটা পরিষ্কার করেন, অন্য ব্রাউজার বা অন্য ডিভাইস ব্যবহার করেন, তবে আপনার সংরক্ষিত প্রোফাইল ও পোস্টার স্বয়ংক্রিয়ভাবে সেখানে পাওয়া যাবে না। তাই নিয়মিত <strong>সেটিংস → ব্যাকআপ ও পুনরুদ্ধার</strong> থেকে ছবিসহ ZIP ব্যাকআপ ডাউনলোড করে সংরক্ষণ করুন।
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Trash2 className="h-4 w-4 text-secondary" />
            <h2>সম্পূর্ণ ডেটা মুছে ফেলার অধিকার</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            যেকোনো সময় সেটিংস পৃষ্ঠায় গিয়ে “সকল তথ্য মুছে ফেলুন” বাটনে ক্লিক করে আপনার ব্রাউজার থেকে সকল প্রোফাইল, ছবি ও পোস্টার তাৎক্ষণিকভাবে মুছে ফেলতে পারবেন।
          </p>
        </div>
      </div>

      <Link href="/settings">
        <Button variant="outline">সেটিংস ও ব্যাকআপ পৃষ্ঠায় যান</Button>
      </Link>
    </div>
  );
}
