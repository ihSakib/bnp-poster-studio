"use client";

import { useEffect, useRef, useState, memo } from "react";
import { PosterLayoutEngine } from "@/templates/components/PosterLayoutEngine";

export const TemplateThumbnail = memo(function TemplateThumbnail({
  template,
  values,
  className = "",
  priority = false,
}) {
  const wrapperRef = useRef(null);
  const [visible, setVisible] = useState(priority);
  const [scale, setScale] = useState(0.24);

  const width = template?.canvas?.width || 1080;
  const height = template?.canvas?.height || 1350;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    let io;
    if (!visible && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            io?.disconnect();
          }
        },
        { rootMargin: "200px" }
      );
      io.observe(el);
    }

    const update = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / width);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      io?.disconnect();
      ro.disconnect();
    };
  }, [width, visible]);

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full overflow-hidden bg-surface-muted ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {visible ? (
        <div
          style={{
            width: `${width}px`,
            height: `${height}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        >
          <PosterLayoutEngine
            config={template}
            values={values || template?.defaults || {}}
            layoutVariant={template?.layoutVariant || "default"}
          />
        </div>
      ) : (
        <div className="h-full w-full animate-pulse bg-surface-muted" />
      )}
    </div>
  );
});
