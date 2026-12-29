export const STORAGE_KEYS = {
  PROFILES: "bnpps_profiles",
  SETTINGS: "bnpps_settings",
  FAVORITES: "bnpps_favorites",
  EVENT_FAVORITES: "bnpps_events_favorites",
  POSTERS: "bnpps_posters",
  DEFAULT_PROFILE: "bnpps_default_profile",
  VERSION: "bnpps_version",
};

export const CURRENT_SCHEMA_VERSION = 1;

export const DEFAULT_SETTINGS = {
  theme: "light",
  defaultOrganizationId: "bnp",
  defaultExportFormat: "png",
  defaultCanvasRatio: "portrait",
  language: "bn",
  autoFillProfile: true,
  includeFooterNotice: false,
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function safeRead(key, fallback) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[localStorage] পড়তে সমস্যা হয়েছে (${key}):`, err);
    return fallback;
  }
}

export function safeWrite(key, value) {
  if (!isBrowser()) return { ok: false, error: "ব্রাউজার স্টোরেজ পাওয়া যায়নি।" };
  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return { ok: true };
  } catch (err) {
    const isQuota =
      err?.name === "QuotaExceededError" ||
      err?.code === 22 ||
      err?.code === 1014;
    if (isQuota) {
      return {
        ok: false,
        error: "ব্রাউজারের লোকাল স্টোরেজ পূর্ণ হয়ে গেছে। পুরোনো পোস্টার মুছে আবার চেষ্টা করুন।",
        quotaExceeded: true,
      };
    }
    return {
      ok: false,
      error: "তথ্য সংরক্ষণ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
    };
  }
}

export function safeRemove(key) {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch (err) {
    console.warn(`[localStorage] মুছতে সমস্যা হয়েছে (${key}):`, err);
  }
}

export function runSchemaMigration() {
  if (!isBrowser()) return;
  const savedVersion = Number(safeRead(STORAGE_KEYS.VERSION, 0)) || 0;
  if (savedVersion < CURRENT_SCHEMA_VERSION) {
    // v0 -> v1: initialize default keys if missing
    if (!Array.isArray(safeRead(STORAGE_KEYS.PROFILES, null))) {
      safeWrite(STORAGE_KEYS.PROFILES, []);
    }
    if (!Array.isArray(safeRead(STORAGE_KEYS.FAVORITES, null))) {
      safeWrite(STORAGE_KEYS.FAVORITES, []);
    }
    if (!Array.isArray(safeRead(STORAGE_KEYS.EVENT_FAVORITES, null))) {
      safeWrite(STORAGE_KEYS.EVENT_FAVORITES, []);
    }
    if (!Array.isArray(safeRead(STORAGE_KEYS.POSTERS, null))) {
      safeWrite(STORAGE_KEYS.POSTERS, []);
    }
    const existingSettings = safeRead(STORAGE_KEYS.SETTINGS, null);
    safeWrite(STORAGE_KEYS.SETTINGS, {
      ...DEFAULT_SETTINGS,
      ...(existingSettings && typeof existingSettings === "object" ? existingSettings : {}),
    });
    safeWrite(STORAGE_KEYS.VERSION, CURRENT_SCHEMA_VERSION);
  }
}

export function getLocalStorageUsageBytes() {
  if (!isBrowser()) return 0;
  let total = 0;
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      const value = window.localStorage.getItem(key);
      if (value) {
        total += (key.length + value.length) * 2;
      }
    });
  } catch {
    return 0;
  }
  return total;
}

export function clearAllLocalStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => safeRemove(key));
  safeWrite(STORAGE_KEYS.VERSION, CURRENT_SCHEMA_VERSION);
}
