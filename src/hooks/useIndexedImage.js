"use client";

import { useEffect, useState } from "react";
import { IDB_STORES, getBinaryItem } from "@/lib/storage/indexedDB";

export function useIndexedImage(mediaId, storeName = IDB_STORES.MEDIA) {
  const [state, setState] = useState({ mediaId: null, url: null, loading: false });

  useEffect(() => {
    if (!mediaId) return undefined;

    let active = true;
    let objectUrl = null;

    getBinaryItem(storeName, mediaId)
      .then((item) => {
        if (!active) return;
        if (item?.blob) {
          objectUrl = URL.createObjectURL(item.blob);
          setState({ mediaId, url: objectUrl, loading: false });
        } else {
          setState({ mediaId, url: null, loading: false });
        }
      })
      .catch(() => {
        if (active) setState({ mediaId, url: null, loading: false });
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [mediaId, storeName]);

  if (!mediaId) return { url: null, loading: false };
  if (state.mediaId !== mediaId) return { url: null, loading: true };
  return { url: state.url, loading: state.loading };
}
