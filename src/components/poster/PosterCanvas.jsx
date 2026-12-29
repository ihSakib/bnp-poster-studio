"use client";

import { useEffect, useRef, useState } from "react";
import { PosterLayoutEngine } from "@/templates/components/PosterLayoutEngine";

export function PosterCanvas({
  config,
  values,
  subjectPhotoUrl,
  senderPhotoUrl,
  orgLogoUrl,
  leaderPhotos = {},
  customBgUrl,
  styleOverrides,
  visibility,
  imageAdjust,
  layoutVariant,
  exportRef,
  className = "",
}) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.4);

  const width = config?.canvas?.width || 1080;
  const height = config?.canvas?.height || 1350;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const availableW = el.clientWidth;
      if (!availableW) return;
      const maxH = typeof window !== "undefined" ? Math.max(420, window.innerHeight - 230) : 700;
      const wScale = availableW / width;
      const hScale = maxH / height;
      const next = Math.min(wScale, hScale, 1);
      setScale(Math.max(0.15, next));
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    window.addEventListener("resize", updateScale);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, [width, height]);

  const scaledW = Math.round(width * scale);
  const scaledH = Math.round(height * scale);

  const engineProps = {
    config,
    values,
    subjectPhotoUrl,
    senderPhotoUrl,
    orgLogoUrl,
    leaderPhotos,
    customBgUrl,
    styleOverrides,
    visibility,
    imageAdjust,
    layoutVariant,
  };

  return (
    <div ref={containerRef} className={`flex w-full items-center justify-center ${className}`}>
      {/* Scaled visible preview */}
      <div
        className="relative overflow-hidden rounded-xl border border-border bg-white shadow-[var(--shadow-poster)]"
        style={{
          width: `${scaledW}px`,
          height: `${scaledH}px`,
        }}
      >
        <div
          style={{
            width: `${width}px`,
            height: `${height}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <PosterLayoutEngine {...engineProps} />
        </div>
      </div>

      {/* Offscreen unscaled full-resolution node used strictly for html-to-image export */}
      {exportRef && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: "-12000px",
            top: 0,
            width: `${width}px`,
            height: `${height}px`,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: -1,
          }}
        >
          <div ref={exportRef} style={{ width: `${width}px`, height: `${height}px` }}>
            <PosterLayoutEngine {...engineProps} />
          </div>
        </div>
      )}
    </div>
  );
}
