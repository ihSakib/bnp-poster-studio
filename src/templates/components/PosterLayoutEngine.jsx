"use client";

import React from "react";
import { BangladeshBannerEngine } from "./BangladeshBannerEngines";
import { ShorifGalleryEngine } from "./ShorifGalleryEngines";

/**
 * Neutral corner ornament SVG used ONLY as decorative jamdani/frame flourish
 * (never pretending to be an official political crest or logo).
 */
function CornerFlourish({ color = "#C6A15B", position = "tl", size = 84 }) {
  const rotateMap = {
    tl: "rotate(0)",
    tr: "rotate(90)",
    br: "rotate(180)",
    bl: "rotate(270)",
  };
  const posStyle = {
    tl: { top: 24, left: 24 },
    tr: { top: 24, right: 24 },
    br: { bottom: 24, right: 24 },
    bl: { bottom: 24, left: 24 },
  }[position];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      style={{
        position: "absolute",
        ...posStyle,
        transform: rotateMap[position],
        pointerEvents: "none",
        opacity: 0.9,
      }}
    >
      <path d="M4 4H46M4 4V46" stroke={color} strokeWidth="3.5" />
      <path d="M12 12H36M12 12V36" stroke={color} strokeWidth="1.5" opacity="0.7" />
      <path
        d="M4 4C18 4 22 14 22 22C14 22 4 18 4 4Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="1.2"
      />
      <circle cx="48" cy="4" r="3" fill={color} />
      <circle cx="4" cy="48" r="3" fill={color} />
    </svg>
  );
}

function OrgLogoSlot({ logoUrl, shortName, size = 76, light = false, borderColor }) {
  if (logoUrl) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: `2px solid ${borderColor || "rgba(198,161,91,0.7)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
          flexShrink: 0,
        }}
      >
        <img
          src={logoUrl}
          alt={shortName || "সংগঠনের লোগো"}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    );
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 16,
        border: `2px dashed ${light ? "rgba(255,255,255,0.45)" : "rgba(0,106,78,0.35)"}`,
        backgroundColor: light ? "rgba(255,255,255,0.08)" : "rgba(0,106,78,0.06)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 6,
        flexShrink: 0,
        color: light ? "rgba(255,255,255,0.85)" : "#006A4E",
      }}
    >
      <span style={{ fontSize: Math.max(11, Math.round(size * 0.16)), fontWeight: 700, lineHeight: 1.15 }}>
        লোগো স্থান
      </span>
    </div>
  );
}

function PhotoFrame({
  src,
  fallbackText,
  width,
  height,
  borderRadius = 24,
  borderColor = "#C6A15B",
  borderWidth = 5,
  imageAdjust = {},
  grayscale = false,
  background = "rgba(255,255,255,0.12)",
  textColor = "rgba(255,255,255,0.75)",
  archTop = false,
}) {
  const zoom = imageAdjust?.zoom || 1;
  const posX = imageAdjust?.x ?? 50;
  const posY = imageAdjust?.y ?? 20;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: archTop ? `${width / 2}px ${width / 2}px 20px 20px` : borderRadius,
        border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
        overflow: "hidden",
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexShrink: 0,
        boxShadow: "0 18px 36px -14px rgba(0,0,0,0.35)",
      }}
    >
      {src ? (
        <img
          src={src}
          alt={fallbackText || "ছবি"}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${posX}% ${posY}%`,
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
            filter: grayscale ? "grayscale(100%) contrast(1.06)" : "none",
          }}
        />
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: 20,
            color: textColor,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.6">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 18, fontWeight: 500, opacity: 0.85 }}>
            {fallbackText || "এখানে ছবি যুক্ত করুন"}
          </span>
        </div>
      )}
    </div>
  );
}

function SenderFooterBar({
  values,
  senderPhotoUrl,
  showSenderPhoto,
  darkBg = true,
  accentColor = "#C6A15B",
  primaryColor = "#006A4E",
  textColor,
  compact = false,
  imageAdjust = {},
}) {
  const name = values.senderName || "";
  const designation = values.senderDesignation || "";
  const committee = [values.committeeName, values.locationText].filter(Boolean).join(" • ");
  const mobile = values.senderMobile || "";
  const fg = textColor || (darkBg ? "#FFFFFF" : "#1D2421");
  const muted = darkBg ? "rgba(255,255,255,0.8)" : "#4E5652";

  if (!name && !designation && !committee) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: compact ? 18 : 26,
        padding: compact ? "16px 26px" : "22px 34px",
        borderRadius: 20,
        backgroundColor: darkBg ? "rgba(0,0,0,0.34)" : "rgba(255,255,255,0.92)",
        border: `1.5px solid ${darkBg ? "rgba(255,255,255,0.18)" : "rgba(0,106,78,0.18)"}`,
        width: "100%",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: compact ? 14 : 20, minWidth: 0, flex: 1 }}>
        {showSenderPhoto && senderPhotoUrl && (
          <div
            style={{
              width: compact ? 64 : 86,
              height: compact ? 64 : 86,
              borderRadius: "50%",
              overflow: "hidden",
              border: `3px solid ${accentColor}`,
              flexShrink: 0,
              backgroundColor: "#FFFFFF",
            }}
          >
            <img
              src={senderPhotoUrl}
              alt={name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: `${imageAdjust?.x ?? 50}% ${imageAdjust?.y ?? 20}%`,
                transform: `scale(${imageAdjust?.zoom || 1})`,
              }}
            />
          </div>
        )}
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: compact ? 13 : 16,
              color: accentColor,
              fontWeight: 600,
              letterSpacing: "0.02em",
              marginBottom: 2,
            }}
          >
            সৌজন্যে / শুভেচ্ছান্তে
          </div>
          {name && (
            <div
              style={{
                fontSize: compact ? 24 : 32,
                fontWeight: 700,
                color: fg,
                lineHeight: 1.2,
              }}
            >
              {name}
            </div>
          )}
          {designation && (
            <div
              style={{
                fontSize: compact ? 17 : 22,
                fontWeight: 500,
                color: muted,
                lineHeight: 1.3,
                marginTop: 2,
              }}
            >
              {designation}
            </div>
          )}
          {committee && (
            <div style={{ fontSize: compact ? 15 : 19, color: muted, lineHeight: 1.3 }}>
              {committee}
            </div>
          )}
        </div>
      </div>

      {mobile && (
        <div
          style={{
            padding: compact ? "8px 14px" : "10px 18px",
            borderRadius: 12,
            backgroundColor: primaryColor,
            color: "#FFFFFF",
            fontSize: compact ? 15 : 18,
            fontWeight: 600,
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}
        >
          {mobile}
        </div>
      )}
    </div>
  );
}

/**
 * Resolve font family CSS string from preset token
 */
function resolveFontFamily(fontKey) {
  if (fontKey === "anek") {
    return "var(--font-anek-bangla), var(--font-hind-siliguri), sans-serif";
  }
  if (fontKey === "baloo") {
    return "var(--font-baloo-da-2), var(--font-hind-siliguri), sans-serif";
  }
  if (fontKey === "tiro") {
    return "var(--font-tiro-bangla), var(--font-noto-bengali), serif";
  }
  if (fontKey === "noto") {
    return "var(--font-noto-bengali), var(--font-hind-siliguri), sans-serif";
  }
  if (fontKey === "inter") {
    return "var(--font-inter), var(--font-hind-siliguri), sans-serif";
  }
  return "var(--font-hind-siliguri), var(--font-noto-bengali), sans-serif";
}

export function PosterLayoutEngine({
  config,
  values = {},
  subjectPhotoUrl = null,
  senderPhotoUrl = null,
  orgLogoUrl = null,
  leaderPhotos = {},
  customBgUrl = null,
  styleOverrides = {},
  visibility = {},
  imageAdjust = {},
  layoutVariant = "default",
}) {
  const width = config?.canvas?.width || 1080;
  const height = config?.canvas?.height || 1350;

  const palette = {
    primary: styleOverrides.primaryColor || config?.colors?.primary || "#006A4E",
    secondary: styleOverrides.secondaryColor || config?.colors?.secondary || "#D72638",
    accent: styleOverrides.accentColor || config?.colors?.accent || "#C6A15B",
    background: styleOverrides.backgroundColor || config?.colors?.background || "#F7F8FA",
    text: styleOverrides.textColor || config?.colors?.text || "#FFFFFF",
    mutedText: styleOverrides.mutedTextColor || config?.colors?.mutedText || "rgba(255,255,255,0.86)",
  };

  const fontFamily = resolveFontFamily(styleOverrides.fontFamily || config?.font?.family || "hind");
  const titleScale = styleOverrides.titleScale || 1;
  const lineHeight = styleOverrides.lineHeight || 1.24;
  const letterSpacing = `${styleOverrides.letterSpacing ?? 0}px`;
  const textAlign = styleOverrides.textAlign || config?.font?.align || "center";
  const overlayOpacity =
    typeof styleOverrides.overlayOpacity === "number"
      ? styleOverrides.overlayOpacity
      : config?.overlayOpacity ?? 0.25;

  const showLogo = visibility.showLogo !== false;
  const showSubjectPhoto = visibility.showSubjectPhoto !== false && config?.hasSubjectPhoto !== false;
  const showSenderPhoto = visibility.showSenderPhoto !== false;
  const showFooter = visibility.showFooter !== false;
  const showBadge = visibility.showBadge !== false;
  const showOrnaments = visibility.showOrnaments !== false;

  const bgSrc = customBgUrl || config?.backgroundImage || null;
  const isCenteredVariant = layoutVariant === "centered";
  const isLightModeBg = Boolean(config?.isLightSurface) && !styleOverrides.forceDarkSurface;

  const rootStyle = {
    width: `${width}px`,
    height: `${height}px`,
    position: "relative",
    overflow: "hidden",
    backgroundColor: palette.background,
    color: palette.text,
    fontFamily,
    display: "flex",
    flexDirection: "column",
  };

  const bgLayer = (
    <>
      {bgSrc && (
        <img
          src={bgSrc}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
      )}
      {overlayOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: isLightModeBg
              ? `rgba(255,255,255,${overlayOpacity * 0.65})`
              : `rgba(8,18,15,${overlayOpacity})`,
            zIndex: 1,
          }}
        />
      )}
    </>
  );

  // Dispatch shorifart.com Pages 1-7 reference gallery engines
  if (config?.layoutEngine?.startsWith("sa-")) {
    return (
      <ShorifGalleryEngine
        config={config}
        values={values}
        subjectPhotoUrl={subjectPhotoUrl}
        senderPhotoUrl={senderPhotoUrl}
        orgLogoUrl={orgLogoUrl}
        leaderPhotos={leaderPhotos}
        customBgUrl={customBgUrl}
        fontFamily={fontFamily}
        titleScale={titleScale}
        lineHeight={lineHeight}
        letterSpacing={letterSpacing}
        visibility={visibility}
        imageAdjust={imageAdjust}
      />
    );
  }

  // Dispatch authentic Bangladeshi street banner/festoon/mourning/election engines
  if (config?.layoutEngine?.startsWith("bd-")) {
    return (
      <BangladeshBannerEngine
        config={config}
        values={values}
        subjectPhotoUrl={subjectPhotoUrl}
        senderPhotoUrl={senderPhotoUrl}
        orgLogoUrl={orgLogoUrl}
        leaderPhotos={leaderPhotos}
        customBgUrl={customBgUrl}
        palette={palette}
        fontFamily={fontFamily}
        titleScale={titleScale}
        lineHeight={lineHeight}
        letterSpacing={letterSpacing}
        overlayOpacity={overlayOpacity}
        visibility={visibility}
        imageAdjust={imageAdjust}
        layoutVariant={layoutVariant}
      />
    );
  }

  // =========================================================================
  // 1) TRADITIONAL ORNATE (celebrations, birthdays, foundation, committee)
  // =========================================================================
  if (config?.layoutEngine === "traditional-ornate") {
    return (
      <div className="poster-export-root" style={rootStyle}>
        {bgLayer}
        {showOrnaments && (
          <>
            <div
              style={{
                position: "absolute",
                inset: 28,
                border: `3px solid ${palette.accent}`,
                borderRadius: 16,
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 42,
                border: `1.5px solid ${palette.accent}`,
                opacity: 0.55,
                borderRadius: 10,
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            <CornerFlourish color={palette.accent} position="tl" size={88} />
            <CornerFlourish color={palette.accent} position="tr" size={88} />
            <CornerFlourish color={palette.accent} position="bl" size={88} />
            <CornerFlourish color={palette.accent} position="br" size={88} />
          </>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: isCenteredVariant ? "center" : "center",
            justifyContent: "space-between",
            padding: "74px 72px 68px",
            textAlign,
          }}
        >
          {/* Top header bar */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: showLogo ? "space-between" : "center",
              gap: 20,
            }}
          >
            {showLogo && (
              <OrgLogoSlot
                logoUrl={orgLogoUrl}
                shortName={values.organizationName}
                size={82}
                light
                borderColor={palette.accent}
              />
            )}
            <div style={{ flex: 1, textAlign: showLogo ? "right" : "center" }}>
              {values.slogan && (
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: palette.accent,
                    marginBottom: 4,
                  }}
                >
                  {values.slogan}
                </div>
              )}
              <div style={{ fontSize: 26, fontWeight: 700, color: palette.text }}>
                {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
              </div>
            </div>
          </div>

          {/* Badge + Headline Ribbon */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            {showBadge && (values.badgeText || values.dateText) && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 30px",
                  borderRadius: 999,
                  background: `linear-gradient(135deg, ${palette.accent}, #DFC180)`,
                  color: "#1B1508",
                  fontSize: 24,
                  fontWeight: 700,
                  boxShadow: "0 8px 20px -6px rgba(0,0,0,0.3)",
                }}
              >
                {values.badgeText || values.dateText}
              </div>
            )}

            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || 64) * titleScale),
                fontWeight: 800,
                lineHeight,
                letterSpacing,
                color: palette.text,
                margin: 0,
                textShadow: "0 4px 18px rgba(0,0,0,0.32)",
                maxWidth: 900,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>

            {values.subheadline && (
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 600,
                  color: palette.accent,
                  backgroundColor: "rgba(0,0,0,0.28)",
                  padding: "8px 28px",
                  borderRadius: 12,
                  border: `1px solid ${palette.accent}66`,
                }}
              >
                {values.subheadline}
              </div>
            )}
          </div>

          {/* Subject photo & optional milestone */}
          {showSubjectPhoto && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <PhotoFrame
                src={subjectPhotoUrl}
                fallbackText={values.personName || "প্রধান ছবি যুক্ত করুন"}
                width={config?.photoDimensions?.width || 370}
                height={config?.photoDimensions?.height || 390}
                borderColor={palette.accent}
                borderWidth={6}
                archTop={layoutVariant !== "square-frame"}
                borderRadius={28}
                imageAdjust={imageAdjust.subject}
              />
              {values.personName && (
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 38, fontWeight: 700, color: palette.text, lineHeight: 1.2 }}>
                    {values.personName}
                  </div>
                  {values.personTitle && (
                    <div style={{ fontSize: 24, color: palette.accent, fontWeight: 500, marginTop: 4 }}>
                      {values.personTitle}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Body message */}
          {values.message && (
            <div
              style={{
                maxWidth: 860,
                fontSize: showSubjectPhoto ? 27 : 34,
                lineHeight: 1.55,
                color: palette.mutedText,
                fontWeight: 400,
                padding: "0 14px",
              }}
            >
              {values.message}
            </div>
          )}

          {/* Date/meta pill if badge used differently */}
          {values.dateText && values.badgeText && (
            <div
              style={{
                padding: "8px 24px",
                borderRadius: 999,
                backgroundColor: palette.secondary,
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {values.dateText}
            </div>
          )}

          {/* Sender footer */}
          {showFooter && (
            <SenderFooterBar
              values={values}
              senderPhotoUrl={senderPhotoUrl}
              showSenderPhoto={showSenderPhoto}
              darkBg
              accentColor={palette.accent}
              primaryColor={palette.secondary}
              imageAdjust={imageAdjust.sender}
            />
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2) MEMORIAL SOLEMN (death anniversary, shahadat, condolences)
  // =========================================================================
  if (config?.layoutEngine === "memorial-solemn") {
    const isSquare = height <= 1120;
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: bgSrc
            ? palette.background
            : `radial-gradient(circle at 18% 85%, ${palette.secondary}55 0%, transparent 52%), linear-gradient(160deg, #16181A 0%, #0D0F10 58%, #1C1013 100%)`,
        }}
      >
        {bgLayer}
        {showOrnaments && (
          <>
            {/* Respectful black & red vertical accent bar */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 16,
                background: `linear-gradient(90deg, ${palette.secondary} 0%, ${palette.accent} 50%, ${palette.primary} 100%)`,
                zIndex: 3,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 34,
                border: `1.5px solid rgba(255,255,255,0.16)`,
                borderRadius: 14,
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
          </>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            padding: isSquare ? "58px 66px 54px" : "74px 72px 64px",
            textAlign,
          }}
        >
          {/* Header */}
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {showLogo && (
                <OrgLogoSlot
                  logoUrl={orgLogoUrl}
                  shortName={values.organizationName}
                  size={isSquare ? 68 : 78}
                  light
                  borderColor="rgba(255,255,255,0.3)"
                />
              )}
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: isSquare ? 20 : 22, color: palette.accent, fontWeight: 600 }}>
                  {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
                </div>
                {values.dateText && (
                  <div style={{ fontSize: isSquare ? 18 : 21, color: "rgba(255,255,255,0.72)", marginTop: 2 }}>
                    {values.dateText}
                  </div>
                )}
              </div>
            </div>
            {showBadge && values.badgeText && (
              <div
                style={{
                  padding: "8px 22px",
                  borderRadius: 999,
                  backgroundColor: palette.secondary,
                  color: "#FFFFFF",
                  fontSize: isSquare ? 19 : 22,
                  fontWeight: 700,
                }}
              >
                {values.badgeText}
              </div>
            )}
          </div>

          {/* Center tribute */}
          <div
            style={{
              display: "flex",
              flexDirection: isSquare && showSubjectPhoto && layoutVariant !== "centered" ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: isSquare ? 40 : 28,
              width: "100%",
              flex: 1,
              padding: "20px 0",
            }}
          >
            {showSubjectPhoto && (
              <PhotoFrame
                src={subjectPhotoUrl}
                fallbackText={values.personName || "স্মরণীয় ব্যক্তির ছবি"}
                width={isSquare ? 310 : 370}
                height={isSquare ? 350 : 410}
                borderColor="rgba(255,255,255,0.35)"
                borderWidth={4}
                borderRadius={20}
                grayscale={layoutVariant !== "color-photo"}
                imageAdjust={imageAdjust.subject}
              />
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems:
                  isSquare && showSubjectPhoto && layoutVariant !== "centered" ? "flex-start" : "center",
                textAlign:
                  isSquare && showSubjectPhoto && layoutVariant !== "centered" ? "left" : textAlign,
                gap: 16,
                maxWidth: isSquare && showSubjectPhoto ? 560 : 880,
              }}
            >
              <div style={{ width: 72, height: 4, borderRadius: 2, backgroundColor: palette.accent }} />
              <h1
                style={{
                  fontSize: Math.round((config?.font?.titleSize || (isSquare ? 52 : 62)) * titleScale),
                  fontWeight: 700,
                  lineHeight,
                  letterSpacing,
                  margin: 0,
                  color: "#FFFFFF",
                }}
              >
                {values.headline || config?.defaults?.headline}
              </h1>
              {values.personName && (
                <div>
                  <div style={{ fontSize: isSquare ? 34 : 42, fontWeight: 700, color: palette.accent }}>
                    {values.personName}
                  </div>
                  {values.personTitle && (
                    <div style={{ fontSize: isSquare ? 21 : 25, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>
                      {values.personTitle}
                    </div>
                  )}
                </div>
              )}
              {values.message && (
                <p
                  style={{
                    fontSize: isSquare ? 22 : 27,
                    lineHeight: 1.55,
                    color: "rgba(255,255,255,0.84)",
                    margin: 0,
                  }}
                >
                  {values.message}
                </p>
              )}
            </div>
          </div>

          {showFooter && (
            <SenderFooterBar
              values={values}
              senderPhotoUrl={senderPhotoUrl}
              showSenderPhoto={showSenderPhoto}
              darkBg
              accentColor={palette.accent}
              primaryColor={palette.secondary}
              compact={isSquare}
              imageAdjust={imageAdjust.sender}
            />
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3) RALLY IMPACT (rally, meeting, announcements, high-energy programs)
  // =========================================================================
  if (config?.layoutEngine === "rally-impact") {
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: `linear-gradient(155deg, ${palette.primary} 0%, #003D2C 60%, #091F18 100%)`,
        }}
      >
        {bgLayer}
        {/* Diagonal energetic accent slab */}
        {showOrnaments && (
          <>
            <div
              style={{
                position: "absolute",
                top: -120,
                right: -140,
                width: 620,
                height: 620,
                borderRadius: "50%",
                backgroundColor: palette.secondary,
                opacity: 0.9,
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 24,
                height: "100%",
                backgroundColor: palette.accent,
                zIndex: 3,
              }}
            />
          </>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "62px 64px 58px 76px",
            textAlign: "left",
          }}
        >
          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              {showLogo && (
                <OrgLogoSlot
                  logoUrl={orgLogoUrl}
                  shortName={values.organizationName}
                  size={84}
                  light
                  borderColor={palette.accent}
                />
              )}
              <div>
                <div style={{ fontSize: 22, color: palette.accent, fontWeight: 700 }}>
                  {values.slogan || "বাংলাদেশি জাতীয়তাবাদ জিন্দাবাদ"}
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.2 }}>
                  {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
                </div>
              </div>
            </div>
          </div>

          {/* Headline */}
          <div style={{ marginTop: 12 }}>
            {showBadge && values.badgeText && (
              <div
                style={{
                  display: "inline-block",
                  padding: "10px 26px",
                  borderRadius: 10,
                  backgroundColor: palette.secondary,
                  color: "#FFFFFF",
                  fontSize: 24,
                  fontWeight: 800,
                  marginBottom: 18,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.28)",
                }}
              >
                {values.badgeText}
              </div>
            )}
            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || 74) * titleScale),
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing,
                color: "#FFFFFF",
                margin: 0,
                textShadow: "0 6px 20px rgba(0,0,0,0.3)",
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>
            {values.subheadline && (
              <p style={{ fontSize: 29, color: palette.accent, fontWeight: 600, marginTop: 14, marginBottom: 0 }}>
                {values.subheadline}
              </p>
            )}
          </div>

          {/* Guest & Info Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: showSubjectPhoto ? "1.3fr 0.7fr" : "1fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {values.chiefGuest && (
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderLeft: `6px solid ${palette.accent}`,
                    borderRadius: "0 16px 16px 0",
                    padding: "16px 24px",
                  }}
                >
                  <div style={{ fontSize: 19, color: palette.accent, fontWeight: 600 }}>প্রধান অতিথি</div>
                  <div style={{ fontSize: 28, color: "#FFFFFF", fontWeight: 700, marginTop: 2 }}>
                    {values.chiefGuest}
                  </div>
                </div>
              )}
              {values.specialGuests && (
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    borderLeft: `6px solid ${palette.secondary}`,
                    borderRadius: "0 16px 16px 0",
                    padding: "14px 24px",
                  }}
                >
                  <div style={{ fontSize: 18, color: "#FFD5DA", fontWeight: 600 }}>বিশেষ অতিথি</div>
                  <div style={{ fontSize: 23, color: "#FFFFFF", fontWeight: 500, marginTop: 2, lineHeight: 1.35 }}>
                    {values.specialGuests}
                  </div>
                </div>
              )}
              {values.message && (
                <p style={{ fontSize: 24, color: "rgba(255,255,255,0.9)", lineHeight: 1.48, margin: 0 }}>
                  {values.message}
                </p>
              )}
            </div>

            {showSubjectPhoto && (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <PhotoFrame
                  src={subjectPhotoUrl}
                  fallbackText="অতিথি / নেতার ছবি"
                  width={290}
                  height={330}
                  borderColor={palette.accent}
                  borderWidth={5}
                  borderRadius={22}
                  imageAdjust={imageAdjust.subject}
                />
              </div>
            )}
          </div>

          {/* Date, Time, Venue Strip */}
          {(values.dateText || values.timeText || values.venue) && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
                backgroundColor: "#FFFFFF",
                color: "#15231D",
                borderRadius: 20,
                padding: "22px 28px",
                boxShadow: "0 16px 36px rgba(0,0,0,0.3)",
              }}
            >
              {values.dateText && (
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: palette.secondary }}>তারিখ</div>
                  <div style={{ fontSize: 25, fontWeight: 800, color: palette.primary }}>{values.dateText}</div>
                </div>
              )}
              {values.timeText && (
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: palette.secondary }}>সময়</div>
                  <div style={{ fontSize: 25, fontWeight: 800, color: palette.primary }}>{values.timeText}</div>
                </div>
              )}
              {values.venue && (
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: palette.secondary }}>স্থান</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: "#1B2420", lineHeight: 1.25 }}>
                    {values.venue}
                  </div>
                </div>
              )}
            </div>
          )}

          {showFooter && (
            <SenderFooterBar
              values={values}
              senderPhotoUrl={senderPhotoUrl}
              showSenderPhoto={showSenderPhoto}
              darkBg
              accentColor={palette.accent}
              primaryColor={palette.secondary}
              compact
              imageAdjust={imageAdjust.sender}
            />
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4) SPLIT LANDSCAPE / COVER (1200x628 or 1640x624)
  // =========================================================================
  if (config?.layoutEngine === "split-landscape") {
    const isCover = width >= 1500;
    return (
      <div className="poster-export-root" style={{ ...rootStyle, flexDirection: "row", backgroundColor: "#FFFFFF" }}>
        {/* Left primary anchor panel */}
        <div
          style={{
            width: isCover ? "44%" : "46%",
            height: "100%",
            background: `linear-gradient(145deg, ${palette.primary} 0%, #004230 100%)`,
            color: "#FFFFFF",
            padding: isCover ? "48px 54px" : "42px 44px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {showOrnaments && (
            <div
              style={{
                position: "absolute",
                bottom: -90,
                right: -90,
                width: 260,
                height: 260,
                borderRadius: "50%",
                backgroundColor: palette.accent,
                opacity: 0.16,
              }}
            />
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative", zIndex: 2 }}>
            {showLogo && (
              <OrgLogoSlot
                logoUrl={orgLogoUrl}
                shortName={values.organizationName}
                size={68}
                light
                borderColor={palette.accent}
              />
            )}
            <div>
              <div style={{ fontSize: 16, color: palette.accent, fontWeight: 600 }}>
                {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
              </div>
              {showBadge && values.badgeText && (
                <div
                  style={{
                    display: "inline-block",
                    marginTop: 6,
                    padding: "4px 14px",
                    borderRadius: 999,
                    backgroundColor: palette.secondary,
                    color: "#FFFFFF",
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {values.badgeText}
                </div>
              )}
            </div>
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <h1
              style={{
                fontSize: Math.round((isCover ? 52 : 46) * titleScale),
                fontWeight: 800,
                lineHeight: 1.2,
                color: "#FFFFFF",
                margin: 0,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>
            {values.subheadline && (
              <p style={{ fontSize: 22, color: palette.accent, fontWeight: 600, marginTop: 12, marginBottom: 0 }}>
                {values.subheadline}
              </p>
            )}
          </div>

          <div style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", position: "relative", zIndex: 2 }}>
            {values.senderName && (
              <>
                <strong style={{ color: "#FFFFFF" }}>{values.senderName}</strong>
                {values.senderDesignation ? ` • ${values.senderDesignation}` : ""}
              </>
            )}
          </div>
        </div>

        {/* Right crisp editorial info panel */}
        <div
          style={{
            flex: 1,
            backgroundColor: palette.background || "#FAFBF9",
            color: "#1B2420",
            padding: isCover ? "48px 56px" : "40px 44px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 28, alignItems: "flex-start", justifyContent: "space-between" }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              {values.chiefGuest && (
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: palette.secondary }}>প্রধান অতিথি</div>
                  <div style={{ fontSize: 25, fontWeight: 700, color: "#1B2420" }}>{values.chiefGuest}</div>
                </div>
              )}
              {values.specialGuests && (
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: palette.primary }}>আলোচক / বিশেষ অতিথি</div>
                  <div style={{ fontSize: 20, color: "#3A4440", lineHeight: 1.4 }}>{values.specialGuests}</div>
                </div>
              )}
              {values.message && (
                <p style={{ fontSize: 20, color: "#4A524E", lineHeight: 1.5, margin: 0 }}>{values.message}</p>
              )}
            </div>

            {showSubjectPhoto && (
              <PhotoFrame
                src={subjectPhotoUrl}
                fallbackText="ছবি"
                width={isCover ? 220 : 180}
                height={isCover ? 250 : 210}
                borderColor={palette.primary}
                borderWidth={4}
                borderRadius={18}
                background="#EEF2F0"
                textColor="#4B6158"
                imageAdjust={imageAdjust.subject}
              />
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              paddingTop: 18,
              borderTop: "2px solid #E2E7E4",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
              {values.dateText && (
                <div>
                  <div style={{ fontSize: 14, color: "#6A736E", fontWeight: 600 }}>তারিখ</div>
                  <div style={{ fontSize: 21, fontWeight: 700, color: palette.primary }}>{values.dateText}</div>
                </div>
              )}
              {values.timeText && (
                <div>
                  <div style={{ fontSize: 14, color: "#6A736E", fontWeight: 600 }}>সময়</div>
                  <div style={{ fontSize: 21, fontWeight: 700, color: palette.primary }}>{values.timeText}</div>
                </div>
              )}
              {values.venue && (
                <div>
                  <div style={{ fontSize: 14, color: "#6A736E", fontWeight: 600 }}>স্থান</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#1B2420" }}>{values.venue}</div>
                </div>
              )}
            </div>
            {values.senderMobile && (
              <div
                style={{
                  backgroundColor: palette.primary,
                  color: "#FFFFFF",
                  padding: "8px 18px",
                  borderRadius: 10,
                  fontSize: 17,
                  fontWeight: 600,
                }}
              >
                {values.senderMobile}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5) STORY VERTICAL (1080x1920)
  // =========================================================================
  if (config?.layoutEngine === "story-vertical") {
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: `linear-gradient(180deg, ${palette.primary} 0%, #004332 52%, #0B1914 100%)`,
        }}
      >
        {bgLayer}
        {showOrnaments && (
          <div
            style={{
              position: "absolute",
              top: 48,
              left: 48,
              right: 48,
              height: 10,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${palette.accent}, ${palette.secondary})`,
              zIndex: 4,
            }}
          />
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "130px 72px 110px",
            textAlign: "center",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            {showLogo && (
              <OrgLogoSlot
                logoUrl={orgLogoUrl}
                shortName={values.organizationName}
                size={96}
                light
                borderColor={palette.accent}
              />
            )}
            <div style={{ fontSize: 28, fontWeight: 700, color: "#FFFFFF" }}>
              {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
            </div>
            {showBadge && values.badgeText && (
              <div
                style={{
                  padding: "12px 34px",
                  borderRadius: 999,
                  backgroundColor: palette.secondary,
                  color: "#FFFFFF",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {values.badgeText}
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || 80) * titleScale),
                fontWeight: 800,
                lineHeight: 1.18,
                color: "#FFFFFF",
                margin: 0,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>
            {values.subheadline && (
              <div style={{ fontSize: 32, color: palette.accent, fontWeight: 600 }}>
                {values.subheadline}
              </div>
            )}
            {showSubjectPhoto && (
              <PhotoFrame
                src={subjectPhotoUrl}
                fallbackText="প্রধান ছবি যুক্ত করুন"
                width={420}
                height={420}
                borderColor={palette.accent}
                borderWidth={7}
                borderRadius={210}
                imageAdjust={imageAdjust.subject}
              />
            )}
            {values.message && (
              <p style={{ fontSize: 30, color: "rgba(255,255,255,0.9)", lineHeight: 1.55, maxWidth: 860, margin: 0 }}>
                {values.message}
              </p>
            )}
          </div>

          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
            {(values.dateText || values.timeText || values.venue) && (
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  border: `2px solid ${palette.accent}66`,
                  borderRadius: 24,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {values.dateText && (
                  <div style={{ fontSize: 32, fontWeight: 700, color: palette.accent }}>{values.dateText}</div>
                )}
                {values.timeText && (
                  <div style={{ fontSize: 28, fontWeight: 600, color: "#FFFFFF" }}>{values.timeText}</div>
                )}
                {values.venue && (
                  <div style={{ fontSize: 26, color: "rgba(255,255,255,0.88)" }}>{values.venue}</div>
                )}
              </div>
            )}

            {showFooter && (
              <SenderFooterBar
                values={values}
                senderPhotoUrl={senderPhotoUrl}
                showSenderPhoto={showSenderPhoto}
                darkBg
                accentColor={palette.accent}
                primaryColor={palette.secondary}
                imageAdjust={imageAdjust.sender}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6) EDITORIAL MODERN (Default clean Swiss/editorial layout)
  // =========================================================================
  const isSquare = height <= 1120;
  return (
    <div
      className="poster-export-root"
      style={{
        ...rootStyle,
        backgroundColor: palette.background || "#FAF8F4",
        color: isLightModeBg ? "#1B2420" : palette.text,
      }}
    >
      {bgLayer}
      {showOrnaments && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 14,
              backgroundColor: palette.primary,
              zIndex: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 190,
              height: 14,
              backgroundColor: palette.secondary,
              zIndex: 4,
            }}
          />
        </>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 5,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: isSquare ? "58px 62px 54px" : "76px 70px 64px",
        }}
      >
        {/* Top studio header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            paddingBottom: 22,
            borderBottom: `1.5px solid ${isLightModeBg ? "rgba(0,106,78,0.18)" : "rgba(255,255,255,0.2)"}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {showLogo && (
              <OrgLogoSlot
                logoUrl={orgLogoUrl}
                shortName={values.organizationName}
                size={isSquare ? 68 : 78}
                light={!isLightModeBg}
                borderColor={palette.primary}
              />
            )}
            <div>
              <div
                style={{
                  fontSize: isSquare ? 20 : 23,
                  fontWeight: 700,
                  color: isLightModeBg ? palette.primary : palette.accent,
                }}
              >
                {values.organizationName || "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)"}
              </div>
              {values.slogan && (
                <div style={{ fontSize: 17, color: isLightModeBg ? "#5A625E" : palette.mutedText }}>
                  {values.slogan}
                </div>
              )}
            </div>
          </div>

          {showBadge && (values.dateText || values.badgeText) && (
            <div
              style={{
                padding: "9px 22px",
                borderRadius: 999,
                backgroundColor: isLightModeBg ? palette.primary : palette.accent,
                color: isLightModeBg ? "#FFFFFF" : "#1C1608",
                fontSize: isSquare ? 18 : 21,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {values.badgeText || values.dateText}
            </div>
          )}
        </div>

        {/* Center editorial body */}
        <div
          style={{
            display: "flex",
            flexDirection:
              isCenteredVariant || !showSubjectPhoto
                ? "column"
                : layoutVariant === "photo-left"
                ? "row-reverse"
                : isSquare
                ? "row"
                : "column",
            alignItems: isCenteredVariant || !showSubjectPhoto || !isSquare ? "center" : "center",
            justifyContent: "space-between",
            gap: isSquare ? 34 : 30,
            flex: 1,
            padding: "24px 0",
            textAlign: isCenteredVariant || !showSubjectPhoto || !isSquare ? textAlign : "left",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems:
                isCenteredVariant || !showSubjectPhoto || !isSquare ? "center" : "flex-start",
              gap: 16,
              maxWidth: isSquare && showSubjectPhoto && !isCenteredVariant ? 560 : 880,
            }}
          >
            {values.eyebrow && (
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: palette.secondary,
                  letterSpacing: "0.02em",
                }}
              >
                {values.eyebrow}
              </div>
            )}

            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || (isSquare ? 56 : 68)) * titleScale),
                fontWeight: 800,
                lineHeight,
                letterSpacing,
                color: isLightModeBg ? "#13221D" : palette.text,
                margin: 0,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>

            {values.subheadline && (
              <div
                style={{
                  fontSize: isSquare ? 26 : 32,
                  fontWeight: 600,
                  color: palette.primary,
                  marginTop: 2,
                }}
              >
                {values.subheadline}
              </div>
            )}

            <div style={{ width: 68, height: 4, borderRadius: 2, backgroundColor: palette.accent }} />

            {values.personName && (
              <div>
                <div
                  style={{
                    fontSize: isSquare ? 32 : 40,
                    fontWeight: 700,
                    color: isLightModeBg ? palette.primary : palette.accent,
                  }}
                >
                  {values.personName}
                </div>
                {values.personTitle && (
                  <div
                    style={{
                      fontSize: isSquare ? 20 : 24,
                      color: isLightModeBg ? "#4B5450" : palette.mutedText,
                    }}
                  >
                    {values.personTitle}
                  </div>
                )}
              </div>
            )}

            {values.message && (
              <p
                style={{
                  fontSize: isSquare ? 22 : 28,
                  lineHeight: 1.55,
                  color: isLightModeBg ? "#3A423E" : palette.mutedText,
                  margin: 0,
                  maxWidth: 780,
                }}
              >
                {values.message}
              </p>
            )}

            {values.venue && (
              <div
                style={{
                  display: "inline-flex",
                  flexWrap: "wrap",
                  gap: 18,
                  marginTop: 8,
                  padding: "12px 20px",
                  borderRadius: 14,
                  backgroundColor: isLightModeBg ? "rgba(0,106,78,0.08)" : "rgba(255,255,255,0.12)",
                  fontSize: 20,
                  fontWeight: 600,
                  color: isLightModeBg ? palette.primary : "#FFFFFF",
                }}
              >
                {values.dateText && <span>{values.dateText}</span>}
                {values.timeText && <span>• {values.timeText}</span>}
                {values.venue && <span>• {values.venue}</span>}
              </div>
            )}
          </div>

          {showSubjectPhoto && (
            <PhotoFrame
              src={subjectPhotoUrl}
              fallbackText={values.personName || "ছবি যুক্ত করুন"}
              width={isSquare ? 320 : 390}
              height={isSquare ? 340 : 410}
              borderColor={palette.accent}
              borderWidth={6}
              borderRadius={isCenteredVariant ? 999 : 36}
              background={isLightModeBg ? "#E9EFEA" : "rgba(255,255,255,0.12)"}
              textColor={isLightModeBg ? "#4D635A" : "rgba(255,255,255,0.8)"}
              imageAdjust={imageAdjust.subject}
            />
          )}
        </div>

        {/* Footer */}
        {showFooter && (
          <SenderFooterBar
            values={values}
            senderPhotoUrl={senderPhotoUrl}
            showSenderPhoto={showSenderPhoto}
            darkBg={!isLightModeBg}
            accentColor={isLightModeBg ? palette.secondary : palette.accent}
            primaryColor={palette.primary}
            textColor={isLightModeBg ? "#1B2420" : "#FFFFFF"}
            compact={isSquare}
            imageAdjust={imageAdjust.sender}
          />
        )}
      </div>
    </div>
  );
}
