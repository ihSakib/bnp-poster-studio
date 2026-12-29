"use client";

import { create } from "zustand";
import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  clearAllLocalStorage,
  runSchemaMigration,
  safeRead,
  safeWrite,
} from "@/lib/storage/localStorage";
import {
  IDB_STORES,
  clearAllIndexedDB,
  deleteBinaryItem,
} from "@/lib/storage/indexedDB";
import { generateId } from "@/lib/utils/bengali";

function applyThemeToDOM(theme) {
  if (typeof document === "undefined") return;
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
}

export const useAppStore = create((set, get) => ({
  hydrated: false,
  profiles: [],
  defaultProfileId: null,
  settings: DEFAULT_SETTINGS,
  favorites: [],
  eventFavorites: [],
  posters: [],
  toasts: [],

  hydrate: () => {
    if (get().hydrated) return;
    runSchemaMigration();
    const profiles = safeRead(STORAGE_KEYS.PROFILES, []);
    const settings = {
      ...DEFAULT_SETTINGS,
      ...(safeRead(STORAGE_KEYS.SETTINGS, {}) || {}),
    };
    const favorites = safeRead(STORAGE_KEYS.FAVORITES, []);
    const eventFavorites = safeRead(STORAGE_KEYS.EVENT_FAVORITES, []);
    const posters = safeRead(STORAGE_KEYS.POSTERS, []);
    let defaultProfileId = safeRead(STORAGE_KEYS.DEFAULT_PROFILE, null);
    if (defaultProfileId && !profiles.some((p) => p.id === defaultProfileId)) {
      defaultProfileId = profiles[0]?.id || null;
      safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, defaultProfileId);
    } else if (!defaultProfileId && profiles.length > 0) {
      defaultProfileId = profiles[0].id;
      safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, defaultProfileId);
    }

    applyThemeToDOM(settings.theme);

    set({
      hydrated: true,
      profiles: Array.isArray(profiles) ? profiles : [],
      defaultProfileId,
      settings,
      favorites: Array.isArray(favorites) ? favorites : [],
      eventFavorites: Array.isArray(eventFavorites) ? eventFavorites : [],
      posters: Array.isArray(posters) ? posters : [],
    });
  },

  reloadFromStorage: () => {
    const profiles = safeRead(STORAGE_KEYS.PROFILES, []);
    const settings = {
      ...DEFAULT_SETTINGS,
      ...(safeRead(STORAGE_KEYS.SETTINGS, {}) || {}),
    };
    const favorites = safeRead(STORAGE_KEYS.FAVORITES, []);
    const eventFavorites = safeRead(STORAGE_KEYS.EVENT_FAVORITES, []);
    const posters = safeRead(STORAGE_KEYS.POSTERS, []);
    const defaultProfileId = safeRead(STORAGE_KEYS.DEFAULT_PROFILE, null);
    applyThemeToDOM(settings.theme);
    set({ profiles, settings, favorites, eventFavorites, posters, defaultProfileId });
  },

  // Toast helpers
  notify: (message, type = "success", title = "") => {
    const id = generateId("toast");
    set((state) => ({
      toasts: [...state.toasts, { id, message, type, title }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 3600);
  },

  dismissToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  // Settings
  updateSettings: (partial) => {
    const next = { ...get().settings, ...partial };
    const res = safeWrite(STORAGE_KEYS.SETTINGS, next);
    if (!res.ok) {
      get().notify(res.error, "error");
      return res;
    }
    if (partial.theme) {
      applyThemeToDOM(partial.theme);
    }
    set({ settings: next });
    return { ok: true };
  },

  toggleTheme: () => {
    const current = get().settings.theme;
    const isCurrentlyDark =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");
    const nextTheme = current === "dark" || isCurrentlyDark ? "light" : "dark";
    get().updateSettings({ theme: nextTheme });
  },

  // Profiles
  addProfile: (profileData) => {
    const id = profileData.id || generateId("prof");
    const now = new Date().toISOString();
    const record = {
      ...profileData,
      id,
      createdAt: now,
      updatedAt: now,
    };
    const nextProfiles = [record, ...get().profiles];
    const res = safeWrite(STORAGE_KEYS.PROFILES, nextProfiles);
    if (!res.ok) {
      get().notify(res.error, "error");
      return { ok: false, error: res.error };
    }
    let nextDefault = get().defaultProfileId;
    if (!nextDefault || profileData.setAsDefault) {
      nextDefault = id;
      safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, id);
    }
    set({ profiles: nextProfiles, defaultProfileId: nextDefault });
    get().notify("নতুন প্রোফাইল সফলভাবে সংরক্ষিত হয়েছে।");
    return { ok: true, profile: record };
  },

  updateProfile: (id, updates) => {
    const nextProfiles = get().profiles.map((p) =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    const res = safeWrite(STORAGE_KEYS.PROFILES, nextProfiles);
    if (!res.ok) {
      get().notify(res.error, "error");
      return { ok: false, error: res.error };
    }
    set({ profiles: nextProfiles });
    get().notify("প্রোফাইলের তথ্য হালনাগাদ করা হয়েছে।");
    return { ok: true };
  },

  deleteProfile: async (id) => {
    const target = get().profiles.find((p) => p.id === id);
    if (target?.photoMediaId) await deleteBinaryItem(IDB_STORES.MEDIA, target.photoMediaId);
    if (target?.logoMediaId) await deleteBinaryItem(IDB_STORES.MEDIA, target.logoMediaId);

    const nextProfiles = get().profiles.filter((p) => p.id !== id);
    safeWrite(STORAGE_KEYS.PROFILES, nextProfiles);
    let nextDefault = get().defaultProfileId;
    if (nextDefault === id) {
      nextDefault = nextProfiles[0]?.id || null;
      safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, nextDefault);
    }
    set({ profiles: nextProfiles, defaultProfileId: nextDefault });
    get().notify("প্রোফাইল মুছে ফেলা হয়েছে।");
  },

  duplicateProfile: (id) => {
    const source = get().profiles.find((p) => p.id === id);
    if (!source) return null;
    const copy = {
      ...source,
      id: generateId("prof"),
      profileName: `${source.profileName} (কপি)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const nextProfiles = [copy, ...get().profiles];
    const res = safeWrite(STORAGE_KEYS.PROFILES, nextProfiles);
    if (!res.ok) {
      get().notify(res.error, "error");
      return null;
    }
    set({ profiles: nextProfiles });
    get().notify("প্রোফাইলের একটি কপি তৈরি হয়েছে।");
    return copy;
  },

  setDefaultProfile: (id) => {
    safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, id);
    set({ defaultProfileId: id });
    get().notify("ডিফল্ট প্রোফাইল নির্ধারণ করা হয়েছে।");
  },

  // Favorites
  toggleFavoriteTemplate: (templateId) => {
    const current = get().favorites;
    const exists = current.includes(templateId);
    const next = exists ? current.filter((id) => id !== templateId) : [templateId, ...current];
    safeWrite(STORAGE_KEYS.FAVORITES, next);
    set({ favorites: next });
    get().notify(
      exists ? "পছন্দের তালিকা থেকে সরানো হয়েছে।" : "পছন্দের তালিকায় যুক্ত করা হয়েছে।",
      "info"
    );
  },

  toggleFavoriteEvent: (eventId) => {
    const current = get().eventFavorites;
    const exists = current.includes(eventId);
    const next = exists ? current.filter((id) => id !== eventId) : [eventId, ...current];
    safeWrite(STORAGE_KEYS.EVENT_FAVORITES, next);
    set({ eventFavorites: next });
    get().notify(
      exists ? "ইভেন্টটি পছন্দের তালিকা থেকে সরানো হয়েছে।" : "ইভেন্টটি সংরক্ষণ করা হয়েছে।",
      "info"
    );
  },

  // Posters history
  savePosterProject: (project) => {
    const now = new Date().toISOString();
    const existingIdx = get().posters.findIndex((p) => p.id === project.id);
    const record = {
      ...project,
      id: project.id || generateId("poster"),
      createdAt: project.createdAt || now,
      updatedAt: now,
    };
    const nextPosters =
      existingIdx >= 0
        ? get().posters.map((p, idx) => (idx === existingIdx ? record : p))
        : [record, ...get().posters];
    const res = safeWrite(STORAGE_KEYS.POSTERS, nextPosters);
    if (!res.ok) {
      get().notify(res.error, "error");
      return { ok: false, error: res.error };
    }
    set({ posters: nextPosters });
    return { ok: true, poster: record };
  },

  duplicatePosterProject: (id) => {
    const source = get().posters.find((p) => p.id === id);
    if (!source) return null;
    const now = new Date().toISOString();
    const copy = {
      ...source,
      id: generateId("poster"),
      title: `${source.title || "পোস্টার"} (কপি)`,
      createdAt: now,
      updatedAt: now,
    };
    const nextPosters = [copy, ...get().posters];
    safeWrite(STORAGE_KEYS.POSTERS, nextPosters);
    set({ posters: nextPosters });
    get().notify("পোস্টারের একটি কপি তৈরি হয়েছে।");
    return copy;
  },

  deletePosterProject: async (id) => {
    const target = get().posters.find((p) => p.id === id);
    if (target?.thumbnailId) await deleteBinaryItem(IDB_STORES.THUMBNAILS, target.thumbnailId);
    if (target?.exportMediaId) await deleteBinaryItem(IDB_STORES.EXPORTS, target.exportMediaId);
    const nextPosters = get().posters.filter((p) => p.id !== id);
    safeWrite(STORAGE_KEYS.POSTERS, nextPosters);
    set({ posters: nextPosters });
    get().notify("পোস্টারটি মুছে ফেলা হয়েছে।");
  },

  clearAllData: async () => {
    clearAllLocalStorage();
    await clearAllIndexedDB();
    applyThemeToDOM(DEFAULT_SETTINGS.theme);
    set({
      profiles: [],
      defaultProfileId: null,
      settings: DEFAULT_SETTINGS,
      favorites: [],
      eventFavorites: [],
      posters: [],
    });
    get().notify("সকল স্থানীয় তথ্য সফলভাবে মুছে ফেলা হয়েছে।");
  },
}));
