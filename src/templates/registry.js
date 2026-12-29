import { celebrationTemplates } from "./configs/celebration";
import { memorialTemplates } from "./configs/memorial";
import { organizationalTemplates } from "./configs/organizational";
import { eventProgramTemplates } from "./configs/programs";
import { shorifStyleTemplates } from "./configs/shorifStyle";
import { shorifPage1to3Templates } from "./configs/shorifPage1to3";
import { shorifPage4to7Templates } from "./configs/shorifPage4to7";
import { getOrganizationName } from "@/data/organizations";
import { formatBnDayMonth } from "@/lib/utils/bengali";

export const TEMPLATES = [
  ...shorifPage1to3Templates,
  ...shorifPage4to7Templates,
  ...shorifStyleTemplates,
  ...celebrationTemplates,
  ...memorialTemplates,
  ...organizationalTemplates,
  ...eventProgramTemplates,
].sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || ""));

export function getTemplateById(id) {
  return TEMPLATES.find((t) => t.id === id) || null;
}

export function getTemplatesByCategory(categoryId) {
  return TEMPLATES.filter((t) => t.category === categoryId);
}

export function getTemplatesByOrganization(orgId) {
  return TEMPLATES.filter((t) => t.supportedOrganizations?.includes(orgId));
}

export function getPopularTemplates(limit = 6) {
  const popular = TEMPLATES.filter((t) => t.popular);
  return (popular.length >= limit ? popular : TEMPLATES).slice(0, limit);
}

export function getInitialValuesForTemplate(template, profile = null, event = null) {
  const base = { ...(template?.defaults || {}) };

  if (profile) {
    const locationParts = [profile.ward, profile.union, profile.upazila, profile.district]
      .filter(Boolean)
      .join(", ");
    const orgName = getOrganizationName(profile.organizationId);

    (template?.fields || []).forEach((field) => {
      if (!field.profileBinding) return;
      if (field.profileBinding === "locationComposite" && locationParts) {
        base[field.name] = locationParts;
      } else if (field.profileBinding === "organizationNameBn" && orgName) {
        base[field.name] = orgName;
      } else if (profile[field.profileBinding]) {
        base[field.name] = profile[field.profileBinding];
      }
    });
  }

  if (event) {
    if (event.title) base.headline = event.title;
    if (event.description) base.message = event.description;
    if (event.day && event.month) {
      base.dateText = formatBnDayMonth(event.day, event.month);
    }
    if (event.organizationId && event.organizationId !== "national") {
      base.organizationName = getOrganizationName(event.organizationId);
    }
  }

  return base;
}

export function applyProfileToValues(template, currentValues, profile) {
  if (!template || !profile) return currentValues;
  const next = { ...currentValues };
  const locationParts = [profile.ward, profile.union, profile.upazila, profile.district]
    .filter(Boolean)
    .join(", ");
  const orgName = getOrganizationName(profile.organizationId);

  (template.fields || []).forEach((field) => {
    if (!field.profileBinding) return;
    if (field.profileBinding === "locationComposite") {
      if (locationParts) next[field.name] = locationParts;
    } else if (field.profileBinding === "organizationNameBn") {
      if (orgName) next[field.name] = orgName;
    } else if (profile[field.profileBinding] !== undefined) {
      next[field.name] = profile[field.profileBinding] || "";
    }
  });
  return next;
}
