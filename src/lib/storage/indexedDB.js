const DB_NAME = "bnp_poster_studio_db";
const DB_VERSION = 1;

export const IDB_STORES = {
  MEDIA: "media",
  THUMBNAILS: "thumbnails",
  EXPORTS: "exports",
};

let dbPromise = null;

function isIndexedDBAvailable() {
  return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}

function openDB() {
  if (!isIndexedDBAvailable()) {
    return Promise.reject(new Error("এই ব্রাউজারে IndexedDB সমর্থিত নয়।"));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(IDB_STORES.MEDIA)) {
        db.createObjectStore(IDB_STORES.MEDIA, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(IDB_STORES.THUMBNAILS)) {
        db.createObjectStore(IDB_STORES.THUMBNAILS, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(IDB_STORES.EXPORTS)) {
        db.createObjectStore(IDB_STORES.EXPORTS, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error || new Error("IndexedDB খোলা যায়নি।"));
    };
  });

  return dbPromise;
}

export async function putBinaryItem(storeName, id, blob, meta = {}) {
  if (!id || !blob) return null;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    const record = {
      id,
      blob,
      mimeType: blob.type || meta.mimeType || "image/png",
      size: blob.size || 0,
      name: meta.name || id,
      updatedAt: new Date().toISOString(),
    };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(req.error || new Error("ছবি সংরক্ষণ করা যায়নি।"));
  });
}

export async function getBinaryItem(storeName, id) {
  if (!id || !isIndexedDBAvailable()) return null;
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB] পড়তে সমস্যা হয়েছে (${storeName}/${id}):`, err);
    return null;
  }
}

export async function deleteBinaryItem(storeName, id) {
  if (!id || !isIndexedDBAvailable()) return;
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB] মুছতে সমস্যা হয়েছে (${storeName}/${id}):`, err);
  }
}

export async function getAllBinaryItems(storeName) {
  if (!isIndexedDBAvailable()) return [];
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB] তালিকা পড়তে সমস্যা (${storeName}):`, err);
    return [];
  }
}

export async function getMediaDataUrl(storeName, id) {
  const item = await getBinaryItem(storeName, id);
  if (!item?.blob) return null;
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(item.blob);
  });
}

export async function getMediaObjectUrl(storeName, id) {
  const item = await getBinaryItem(storeName, id);
  if (!item?.blob) return null;
  return URL.createObjectURL(item.blob);
}

export async function getIndexedDBStats() {
  if (!isIndexedDBAvailable()) {
    return { totalBytes: 0, mediaCount: 0, thumbnailCount: 0, exportCount: 0, quota: 0, usage: 0 };
  }
  const [media, thumbnails, exports] = await Promise.all([
    getAllBinaryItems(IDB_STORES.MEDIA),
    getAllBinaryItems(IDB_STORES.THUMBNAILS),
    getAllBinaryItems(IDB_STORES.EXPORTS),
  ]);
  const sum = (items) => items.reduce((acc, it) => acc + (it?.size || it?.blob?.size || 0), 0);
  const totalBytes = sum(media) + sum(thumbnails) + sum(exports);

  let quota = 0;
  let usage = totalBytes;
  if (typeof navigator !== "undefined" && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      quota = est.quota || 0;
      usage = est.usage || totalBytes;
    } catch {
      // ignore
    }
  }
  return {
    totalBytes,
    mediaCount: media.length,
    thumbnailCount: thumbnails.length,
    exportCount: exports.length,
    quota,
    usage,
  };
}

export async function clearAllIndexedDB() {
  if (!isIndexedDBAvailable()) return;
  const db = await openDB();
  await Promise.all(
    Object.values(IDB_STORES).map(
      (storeName) =>
        new Promise((resolve, reject) => {
          const tx = db.transaction(storeName, "readwrite");
          const store = tx.objectStore(storeName);
          const req = store.clear();
          req.onsuccess = () => resolve(true);
          req.onerror = () => reject(req.error);
        })
    )
  );
}
