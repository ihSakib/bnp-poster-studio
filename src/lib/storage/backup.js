import JSZip from "jszip";
import {
  CURRENT_SCHEMA_VERSION,
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  safeRead,
  safeWrite,
} from "./localStorage";
import {
  IDB_STORES,
  getAllBinaryItems,
  putBinaryItem,
} from "./indexedDB";
import { backupSchema } from "@/lib/validation/schemas";
import { generateId } from "@/lib/utils/bengali";

function buildBackupPayload() {
  return {
    app: "bnp-poster-studio",
    version: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      profiles: safeRead(STORAGE_KEYS.PROFILES, []),
      settings: safeRead(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
      favorites: safeRead(STORAGE_KEYS.FAVORITES, []),
      eventFavorites: safeRead(STORAGE_KEYS.EVENT_FAVORITES, []),
      posters: safeRead(STORAGE_KEYS.POSTERS, []),
      defaultProfileId: safeRead(STORAGE_KEYS.DEFAULT_PROFILE, null),
    },
  };
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export function exportJsonBackup() {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const dateStamp = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `bnp-poster-studio-backup-${dateStamp}.json`);
  return { count: payload.data.profiles.length };
}

export async function exportZipBackup() {
  const zip = new JSZip();
  const payload = buildBackupPayload();
  zip.file("metadata.json", JSON.stringify(payload, null, 2));

  const mediaItems = await getAllBinaryItems(IDB_STORES.MEDIA);
  const thumbItems = await getAllBinaryItems(IDB_STORES.THUMBNAILS);

  const manifest = { media: [], thumbnails: [] };

  const mediaFolder = zip.folder("media");
  mediaItems.forEach((item) => {
    if (!item?.id || !item?.blob) return;
    const filename = `${encodeURIComponent(item.id)}`;
    mediaFolder.file(filename, item.blob);
    manifest.media.push({
      id: item.id,
      filename,
      mimeType: item.mimeType || item.blob.type || "image/png",
      name: item.name || item.id,
    });
  });

  const thumbFolder = zip.folder("thumbnails");
  thumbItems.forEach((item) => {
    if (!item?.id || !item?.blob) return;
    const filename = `${encodeURIComponent(item.id)}`;
    thumbFolder.file(filename, item.blob);
    manifest.thumbnails.push({
      id: item.id,
      filename,
      mimeType: item.mimeType || item.blob.type || "image/jpeg",
      name: item.name || item.id,
    });
  });

  zip.file("manifest.json", JSON.stringify(manifest, null, 2));
  const content = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
  const dateStamp = new Date().toISOString().slice(0, 10);
  triggerDownload(content, `bnp-poster-studio-full-backup-${dateStamp}.zip`);
  return {
    profiles: payload.data.profiles.length,
    mediaCount: manifest.media.length,
    thumbnailCount: manifest.thumbnails.length,
  };
}

export async function parseBackupFile(file) {
  if (!file) throw new Error("ফাইল নির্বাচন করুন।");
  const lower = file.name.toLowerCase();

  if (lower.endsWith(".json")) {
    const text = await file.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new Error("JSON ফাইলটি সঠিক ফরম্যাটে নেই।");
    }
    const check = backupSchema.safeParse(parsed);
    if (!check.success) {
      throw new Error("এটি বৈধ BNP Poster Studio ব্যাকআপ ফাইল নয়।");
    }
    return {
      kind: "json",
      payload: check.data,
      mediaEntries: [],
      thumbnailEntries: [],
    };
  }

  if (lower.endsWith(".zip")) {
    const zip = await JSZip.loadAsync(file);
    const metaFile = zip.file("metadata.json");
    if (!metaFile) {
      throw new Error("ZIP ফাইলের ভেতরে metadata.json পাওয়া যায়নি।");
    }
    let parsed;
    try {
      parsed = JSON.parse(await metaFile.async("string"));
    } catch {
      throw new Error("ZIP-এর metadata.json পড়া যায়নি।");
    }
    const check = backupSchema.safeParse(parsed);
    if (!check.success) {
      throw new Error("ZIP ব্যাকআপ ফাইলের কাঠামো বৈধ নয়।");
    }

    let manifest = { media: [], thumbnails: [] };
    const manifestFile = zip.file("manifest.json");
    if (manifestFile) {
      try {
        manifest = JSON.parse(await manifestFile.async("string"));
      } catch {
        manifest = { media: [], thumbnails: [] };
      }
    }

    return {
      kind: "zip",
      payload: check.data,
      zip,
      manifest,
    };
  }

  throw new Error("শুধুমাত্র .json অথবা .zip ব্যাকআপ ফাইল সমর্থিত।");
}

export async function applyBackupRestore(parsedBackup, { duplicateMode = "rename" } = {}) {
  const { payload, kind, zip, manifest } = parsedBackup;
  const incoming = payload.data;

  const existingProfiles = safeRead(STORAGE_KEYS.PROFILES, []);
  const existingProfileIds = new Set(existingProfiles.map((p) => p.id));
  const idMap = new Map();

  let addedProfiles = 0;
  let skippedProfiles = 0;
  const nextProfiles = [...existingProfiles];

  incoming.profiles.forEach((profile) => {
    const originalId = profile.id || generateId("prof");
    if (existingProfileIds.has(originalId)) {
      if (duplicateMode === "skip") {
        skippedProfiles += 1;
        return;
      }
      if (duplicateMode === "overwrite") {
        const idx = nextProfiles.findIndex((p) => p.id === originalId);
        if (idx >= 0) nextProfiles[idx] = { ...profile, id: originalId };
        idMap.set(originalId, originalId);
        addedProfiles += 1;
        return;
      }
      const newId = generateId("prof");
      idMap.set(originalId, newId);
      nextProfiles.push({
        ...profile,
        id: newId,
        profileName: `${profile.profileName || "প্রোফাইল"} (পুনরুদ্ধার)`,
      });
      addedProfiles += 1;
    } else {
      existingProfileIds.add(originalId);
      idMap.set(originalId, originalId);
      nextProfiles.push({ ...profile, id: originalId });
      addedProfiles += 1;
    }
  });

  const existingPosters = safeRead(STORAGE_KEYS.POSTERS, []);
  const existingPosterIds = new Set(existingPosters.map((p) => p.id));
  const nextPosters = [...existingPosters];
  let addedPosters = 0;

  incoming.posters.forEach((poster) => {
    const originalId = poster.id || generateId("poster");
    if (existingPosterIds.has(originalId)) {
      if (duplicateMode === "skip") return;
      if (duplicateMode === "overwrite") {
        const idx = nextPosters.findIndex((p) => p.id === originalId);
        if (idx >= 0) nextPosters[idx] = { ...poster, id: originalId };
        addedPosters += 1;
        return;
      }
      nextPosters.push({
        ...poster,
        id: generateId("poster"),
        profileId: idMap.get(poster.profileId) || poster.profileId || null,
      });
      addedPosters += 1;
    } else {
      existingPosterIds.add(originalId);
      nextPosters.push({ ...poster, id: originalId });
      addedPosters += 1;
    }
  });

  const mergedFavs = Array.from(
    new Set([...(safeRead(STORAGE_KEYS.FAVORITES, []) || []), ...(incoming.favorites || [])])
  );
  const mergedEventFavs = Array.from(
    new Set([...(safeRead(STORAGE_KEYS.EVENT_FAVORITES, []) || []), ...(incoming.eventFavorites || [])])
  );
  const mergedSettings = {
    ...DEFAULT_SETTINGS,
    ...(safeRead(STORAGE_KEYS.SETTINGS, {}) || {}),
    ...(incoming.settings || {}),
  };

  safeWrite(STORAGE_KEYS.PROFILES, nextProfiles);
  safeWrite(STORAGE_KEYS.POSTERS, nextPosters);
  safeWrite(STORAGE_KEYS.FAVORITES, mergedFavs);
  safeWrite(STORAGE_KEYS.EVENT_FAVORITES, mergedEventFavs);
  safeWrite(STORAGE_KEYS.SETTINGS, mergedSettings);

  if (incoming.defaultProfileId && idMap.has(incoming.defaultProfileId)) {
    safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, idMap.get(incoming.defaultProfileId));
  } else if (!safeRead(STORAGE_KEYS.DEFAULT_PROFILE, null) && nextProfiles.length > 0) {
    safeWrite(STORAGE_KEYS.DEFAULT_PROFILE, nextProfiles[0].id);
  }

  let restoredMedia = 0;
  if (kind === "zip" && zip && manifest) {
    for (const entry of manifest.media || []) {
      const f = zip.file(`media/${entry.filename}`);
      if (!f) continue;
      const blob = await f.async("blob");
      const typed = new Blob([blob], { type: entry.mimeType || "image/png" });
      await putBinaryItem(IDB_STORES.MEDIA, entry.id, typed, { name: entry.name });
      restoredMedia += 1;
    }
    for (const entry of manifest.thumbnails || []) {
      const f = zip.file(`thumbnails/${entry.filename}`);
      if (!f) continue;
      const blob = await f.async("blob");
      const typed = new Blob([blob], { type: entry.mimeType || "image/jpeg" });
      await putBinaryItem(IDB_STORES.THUMBNAILS, entry.id, typed, { name: entry.name });
    }
  }

  return {
    addedProfiles,
    skippedProfiles,
    addedPosters,
    restoredMedia,
  };
}
