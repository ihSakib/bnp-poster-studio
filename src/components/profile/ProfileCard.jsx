"use client";

import Link from "next/link";
import { UserCircle2, Star, Copy, Trash2, Pencil, Building2, MapPin, Phone } from "lucide-react";
import { useIndexedImage } from "@/hooks/useIndexedImage";
import { getOrganizationShortName } from "@/data/organizations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProfileCard({
  profile,
  isDefault,
  onSetDefault,
  onDuplicate,
  onDelete,
}) {
  const { url: photoUrl } = useIndexedImage(profile.photoMediaId);
  const location = [profile.ward, profile.union, profile.upazila, profile.district]
    .filter(Boolean)
    .join(", ");

  return (
    <div
      className={`flex flex-col justify-between gap-4 rounded-2xl border bg-surface p-5 shadow-xs transition-all ${
        isDefault ? "border-primary/60 ring-1 ring-primary/20" : "border-border hover:border-border-strong"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border bg-surface-muted flex items-center justify-center">
            {photoUrl ? (
              <img src={photoUrl} alt={profile.fullNameBn} className="h-full w-full object-cover" />
            ) : (
              <UserCircle2 className="h-8 w-8 text-subtle-foreground" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-foreground truncate">{profile.profileName}</h3>
              {isDefault && (
                <Badge variant="default">
                  <Star className="h-3 w-3 fill-current" />
                  <span>ডিফল্ট</span>
                </Badge>
              )}
            </div>
            <p className="text-sm font-medium text-foreground/90 mt-0.5 truncate">
              {profile.fullNameBn}
            </p>
            {profile.designation && (
              <p className="text-xs text-muted-foreground truncate">{profile.designation}</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">
              {getOrganizationShortName(profile.organizationId)}
              {profile.committeeName ? ` • ${profile.committeeName}` : ""}
            </span>
          </div>
          {location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate">{location}</span>
            </div>
          )}
          {profile.mobile && (
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{profile.mobile}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
        <Link href={`/profiles/${profile.id}`} className="flex-1 min-w-[96px]">
          <Button size="sm" variant="outline" className="w-full">
            <Pencil className="h-3.5 w-3.5" />
            <span>সম্পাদনা</span>
          </Button>
        </Link>
        {!isDefault && (
          <Button size="sm" variant="soft" onClick={() => onSetDefault?.(profile.id)} title="ডিফল্ট করুন">
            <Star className="h-3.5 w-3.5" />
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={() => onDuplicate?.(profile.id)} title="কপি তৈরি করুন">
          <Copy className="h-3.5 w-3.5" />
        </Button>
        <Button size="sm" variant="dangerSoft" onClick={() => onDelete?.(profile)} title="মুছে ফেলুন">
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
