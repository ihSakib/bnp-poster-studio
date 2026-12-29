import { z } from "zod";

export const profileSchema = z.object({
  profileName: z
    .string()
    .trim()
    .min(2, "প্রোফাইলের নাম কমপক্ষে ২ অক্ষরের হতে হবে।")
    .max(60, "প্রোফাইলের নাম সর্বোচ্চ ৬০ অক্ষরের হতে পারে।"),
  fullNameBn: z
    .string()
    .trim()
    .min(2, "পূর্ণ নাম (বাংলা) প্রদান করুন।")
    .max(80, "নাম সর্বোচ্চ ৮০ অক্ষরের হতে পারে।"),
  fullNameEn: z.string().trim().max(80, "ইংরেজি নাম সর্বোচ্চ ৮০ অক্ষরের হতে পারে।").optional().default(""),
  mobile: z
    .string()
    .trim()
    .refine(
      (val) => !val || /^(\+?88)?01[3-9]\d{8}$/.test(val.replace(/[\s-]/g, "")) || val.length >= 6,
      "সঠিক মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।"
    )
    .optional()
    .default(""),
  facebookUrl: z
    .string()
    .trim()
    .refine(
      (val) => !val || /^https?:\/\//i.test(val) || val.includes("facebook.com"),
      "সঠিক ফেসবুক প্রোফাইল লিংক দিন।"
    )
    .optional()
    .default(""),
  organizationId: z.string().trim().min(1, "সংগঠন নির্বাচন করুন।"),
  designation: z.string().trim().max(100, "পদবি সর্বোচ্চ ১০০ অক্ষরের হতে পারে।").optional().default(""),
  committeeType: z.string().trim().optional().default(""),
  committeeName: z.string().trim().max(120).optional().default(""),
  division: z.string().trim().optional().default(""),
  district: z.string().trim().optional().default(""),
  upazila: z.string().trim().max(80).optional().default(""),
  union: z.string().trim().max(80).optional().default(""),
  ward: z.string().trim().max(40).optional().default(""),
});

export const backupSchema = z.object({
  app: z.literal("bnp-poster-studio"),
  version: z.number().int().min(1),
  exportedAt: z.string(),
  data: z.object({
    profiles: z.array(z.record(z.string(), z.any())).default([]),
    settings: z.record(z.string(), z.any()).default({}),
    favorites: z.array(z.string()).default([]),
    eventFavorites: z.array(z.string()).default([]),
    posters: z.array(z.record(z.string(), z.any())).default([]),
    defaultProfileId: z.string().nullable().optional(),
  }),
});

export function validateDynamicFields(fields = [], values = {}) {
  const shape = {};
  fields.forEach((field) => {
    if (field.type === "image") return;
    let schema = z.string().trim();
    if (field.required) {
      schema = schema.min(1, `${field.label} অবশ্যই পূরণ করতে হবে।`);
    }
    if (field.maxLength) {
      schema = schema.max(field.maxLength, `${field.label} সর্বোচ্চ ${field.maxLength} অক্ষরের হতে পারবে।`);
    }
    shape[field.name] = field.required ? schema : schema.optional().default("");
  });

  const validator = z.object(shape);
  const result = validator.safeParse(values);
  if (result.success) {
    return { valid: true, errors: {} };
  }
  const errors = {};
  result.error.issues.forEach((issue) => {
    const key = issue.path?.[0];
    if (key && !errors[key]) {
      errors[key] = issue.message;
    }
  });
  return { valid: false, errors };
}
