"use client";

import { useParams } from "next/navigation";
import { FolderKanban } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { getTemplateById } from "@/templates/registry";
import { PosterEditor } from "@/components/editor/PosterEditor";
import { EmptyState } from "@/components/common/EmptyState";

export default function EditPosterPage() {
  const params = useParams();
  const projectId = Array.isArray(params?.projectId) ? params.projectId[0] : params?.projectId;
  const hydrated = useAppStore((s) => s.hydrated);
  const posters = useAppStore((s) => s.posters);

  if (!hydrated) {
    return (
      <div className="p-12 text-center text-sm text-muted-foreground">
        প্রজেক্ট লোড হচ্ছে...
      </div>
    );
  }

  const project = posters.find((p) => p.id === projectId);
  const template = project ? getTemplateById(project.templateId) : null;

  if (!project || !template) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={FolderKanban}
          title="সংরক্ষিত পোস্টারটি পাওয়া যায়নি"
          description="এই পোস্টার প্রজেক্টটি মুছে ফেলা হয়েছে অথবা এই ব্রাউজারে সংরক্ষিত নেই।"
          actionLabel="আমার পোস্টার দেখুন"
          actionHref="/my-posters"
        />
      </div>
    );
  }

  return <PosterEditor key={project.id} template={template} initialProject={project} />;
}
