"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderKanban, Plus } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { PosterHistoryCard } from "@/components/poster/PosterHistoryCard";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmationDialog } from "@/components/common/ConfirmationDialog";
import { Button } from "@/components/ui/button";
import { toBnNumber } from "@/lib/utils/bengali";

export default function MyPostersPage() {
  const hydrated = useAppStore((s) => s.hydrated);
  const posters = useAppStore((s) => s.posters);
  const duplicatePosterProject = useAppStore((s) => s.duplicatePosterProject);
  const deletePosterProject = useAppStore((s) => s.deletePosterProject);
  const [deleteTarget, setDeleteTarget] = useState(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">আমার পোস্টারসমূহ</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            আপনার তৈরি করা ও সংরক্ষিত পোস্টারগুলো পুনরায় সম্পাদনা, কপি বা ডাউনলোড করুন।
            {posters.length > 0 && ` (মোট ${toBnNumber(posters.length)} টি)`}
          </p>
        </div>
        <Link href="/templates">
          <Button>
            <Plus className="h-4 w-4" />
            <span>নতুন পোস্টার</span>
          </Button>
        </Link>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-muted-foreground">লোড হচ্ছে...</div>
      ) : posters.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="এখনো কোনো পোস্টার সংরক্ষিত নেই"
          description="যেকোনো টেমপ্লেট নির্বাচন করে পোস্টার তৈরি ও সংরক্ষণ বা ডাউনলোড করলে সেটি এখানে জমা হবে।"
          actionLabel="টেমপ্লেট নির্বাচন করুন"
          actionHref="/templates"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posters.map((poster) => (
            <PosterHistoryCard
              key={poster.id}
              poster={poster}
              onDuplicate={duplicatePosterProject}
              onDelete={(p) => setDeleteTarget(p)}
            />
          ))}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="পোস্টারটি মুছে ফেলবেন?"
        description={`"${deleteTarget?.title || "পোস্টার"}" এবং এর থাম্বনেইল আপনার ব্রাউজার থেকে স্থায়ীভাবে মুছে যাবে।`}
        confirmLabel="মুছে ফেলুন"
        onConfirm={async () => {
          if (deleteTarget) await deletePosterProject(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
