"use client";

import { Input, Textarea, Label } from "@/components/ui/form-controls";
import { ImageUploader } from "./ImageUploader";
import { toBnNumber } from "@/lib/utils/bengali";

export function DynamicFormRenderer({
  fields = [],
  values = {},
  errors = {},
  onChange,
  subjectPhotoUrl,
  onSaveSubjectPhoto,
  onRemoveSubjectPhoto,
  senderPhotoUrl,
  onSaveSenderPhoto,
  onRemoveSenderPhoto,
  orgLogoUrl,
  onSaveOrgLogo,
  onRemoveOrgLogo,
  photoAspect = 1,
}) {
  const contentFields = fields.filter((f) => f.group === "content" && f.type !== "image");
  const senderFields = fields.filter((f) => f.group === "sender" && f.type !== "image");
  const hasSubjectMedia = fields.some((f) => f.type === "image" && f.name === "subjectPhoto");

  const renderField = (field) => {
    const val = values[field.name] ?? "";
    const err = errors[field.name];

    return (
      <div key={field.name} className="space-y-1.5">
        <Label htmlFor={`field-${field.name}`} required={field.required}>
          {field.label}
        </Label>
        {field.type === "textarea" ? (
          <Textarea
            id={`field-${field.name}`}
            value={val}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder || `${field.label} লিখুন...`}
            rows={3}
            maxLength={field.maxLength}
          />
        ) : (
          <Input
            id={`field-${field.name}`}
            type={field.type || "text"}
            value={val}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder || `${field.label} লিখুন...`}
            maxLength={field.maxLength}
          />
        )}
        <div className="flex items-center justify-between gap-2">
          {err ? (
            <p className="text-xs text-secondary">{err}</p>
          ) : (
            <span />
          )}
          {field.maxLength && (
            <span className="text-[11px] text-subtle-foreground">
              {toBnNumber(String(val).length)}/{toBnNumber(field.maxLength)}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {contentFields.length > 0 && (
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
            পোস্টারের মূল তথ্য
          </h3>
          {contentFields.map(renderField)}
        </div>
      )}

      <div className="space-y-3.5">
        <h3 className="text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
          ছবি ও লোগো
        </h3>
        {hasSubjectMedia && (
          <ImageUploader
            label="মূল ছবি (ব্যক্তি / অতিথি)"
            previewUrl={subjectPhotoUrl}
            onSaveBlob={onSaveSubjectPhoto}
            onRemove={onRemoveSubjectPhoto}
            aspect={photoAspect}
            cropShape="rect"
            compact
            hint="প্রয়োজনে ক্রপ করে বসিয়ে নিন"
          />
        )}
        <ImageUploader
          label="শুভেচ্ছাকারীর ছবি (ঐচ্ছিক)"
          previewUrl={senderPhotoUrl}
          onSaveBlob={onSaveSenderPhoto}
          onRemove={onRemoveSenderPhoto}
          aspect={1}
          cropShape="round"
          compact
          hint="প্রোফাইল থেকে স্বয়ংক্রিয়ভাবে লোড হয়"
        />
        <ImageUploader
          label="সংগঠনের লোগো (ঐচ্ছিক)"
          previewUrl={orgLogoUrl}
          onSaveBlob={onSaveOrgLogo}
          onRemove={onRemoveOrgLogo}
          aspect={1}
          cropShape="rect"
          compact
          hint="নিজস্ব প্রামাণ্য লোগো আপলোড করুন"
        />
      </div>

      {senderFields.length > 0 && (
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-primary border-b border-border pb-1.5">
            সৌজন্যে / আয়োজকের তথ্য
          </h3>
          {senderFields.map(renderField)}
        </div>
      )}
    </div>
  );
}
