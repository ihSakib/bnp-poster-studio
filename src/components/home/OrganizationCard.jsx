import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toBnNumber } from "@/lib/utils/bengali";

export function OrganizationCard({ organization, templateCount = 0 }) {
  return (
    <Link
      href={`/templates?org=${organization.id}`}
      className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-150 hover:border-primary/40 hover:shadow-sm"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-dashed border-primary/35 bg-primary-soft text-primary"
            title="নিজস্ব লোগো আপলোড করা যাবে"
          >
            <Building2 className="h-5 w-5" />
          </div>
          <Badge variant={organization.type === "main" ? "default" : organization.type === "associated" ? "gold" : "neutral"}>
            {organization.typeLabel}
          </Badge>
        </div>

        <div>
          <h3 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
            {organization.nameBn}
          </h3>
          {organization.slogan && (
            <p className="mt-1 text-xs text-muted-foreground">{organization.slogan}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
        <span className="text-muted-foreground">
          {toBnNumber(templateCount)} টি টেমপ্লেট উপলব্ধ
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-primary group-hover:gap-1.5 transition-all">
          দেখুন
          <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
        </span>
      </div>
    </Link>
  );
}
