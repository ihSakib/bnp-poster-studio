"use client";

import React from "react";

/**
 * Reusable Bengali text outline effect matching traditional Bangladeshi
 * political banners & street festoons (exports crisply in html-to-image).
 */
function outlinedTextShadow(strokeColor = "#FFFFFF", depth = 4, dropColor = "rgba(0,0,0,0.28)") {
  const shadows = [];
  for (let angle = 0; angle < 360; angle += 45) {
    const rad = (angle * Math.PI) / 180;
    const x = Math.round(Math.cos(rad) * depth * 10) / 10;
    const y = Math.round(Math.sin(rad) * depth * 10) / 10;
    shadows.push(`${x}px ${y}px 0 ${strokeColor}`);
  }
  shadows.push(`0 ${depth + 5}px ${depth * 4}px ${dropColor}`);
  return shadows.join(", ");
}

function MiniLeaderSlot({ url, label, size = 78, grayscale = false, borderColor = "#FFFFFF" }) {
  return (
    <div
      style={{
        width: size,
        height: Math.round(size * 1.12),
        borderRadius: 10,
        border: `3px solid ${borderColor}`,
        overflow: "hidden",
        backgroundColor: grayscale ? "#2A2E30" : "rgba(0,106,78,0.1)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {url ? (
        <img
          src={url}
          alt={label}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 18%",
            filter: grayscale ? "grayscale(100%) contrast(1.08)" : "none",
          }}
        />
      ) : (
        <div
          style={{
            textAlign: "center",
            color: grayscale ? "rgba(255,255,255,0.7)" : "#006A4E",
            fontSize: Math.max(9, Math.round(size * 0.14)),
            fontWeight: 700,
            padding: 4,
            lineHeight: 1.15,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

function LeaderMiniStrip({ leaderPhotos = {}, size = 72, grayscale = false, borderColor = "#FFFFFF", count = 3 }) {
  const slots = [
    { key: "leader1", label: "ছবি ১" },
    { key: "leader2", label: "ছবি ২" },
    { key: "leader3", label: "ছবি ৩" },
  ].slice(0, count);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
      {slots.map((slot) => (
        <MiniLeaderSlot
          key={slot.key}
          url={leaderPhotos[slot.key]}
          label={slot.label}
          size={size}
          grayscale={grayscale}
          borderColor={borderColor}
        />
      ))}
    </div>
  );
}

function OrgEmblemSlot({ logoUrl, size = 74, borderColor = "#C6A15B", monochrome = false }) {
  if (logoUrl) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: `3px solid ${monochrome ? "#111111" : borderColor}`,
          padding: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: monochrome ? "none" : "0 6px 18px rgba(0,0,0,0.22)",
        }}
      >
        <img
          src={logoUrl}
          alt="সংগঠনের লোগো"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            filter: monochrome ? "grayscale(100%) contrast(1.2)" : "none",
          }}
        />
      </div>
    );
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `2.5px dashed ${monochrome ? "#111111" : borderColor}`,
        backgroundColor: monochrome ? "#FFFFFF" : "rgba(255,255,255,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontSize: Math.max(10, Math.round(size * 0.16)),
        fontWeight: 700,
        color: monochrome ? "#111111" : "#006A4E",
        padding: 4,
        flexShrink: 0,
        lineHeight: 1.15,
      }}
    >
      লোগো / প্রতীক
    </div>
  );
}

function MourningRibbonSvg({ width = 110, height = 160 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 110 160" fill="none">
      <defs>
        <linearGradient id="ribbonDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B3E42" />
          <stop offset="48%" stopColor="#141517" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <linearGradient id="ribbonSheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#595E64" />
          <stop offset="100%" stopColor="#101113" />
        </linearGradient>
      </defs>
      <path d="M55 62L18 152L38 140L55 154L55 62Z" fill="url(#ribbonDark)" />
      <path d="M55 62L92 152L72 140L55 154L55 62Z" fill="url(#ribbonDark)" />
      <path
        d="M55 10C30 10 18 32 32 56L55 90L78 56C92 32 80 10 55 10ZM55 26C66 26 70 38 62 50L55 62L48 50C40 38 44 26 55 26Z"
        fill="url(#ribbonSheen)"
      />
      <path d="M40 72L70 72L55 96Z" fill="#0B0C0D" opacity="0.65" />
    </svg>
  );
}

function PeaceDoveSvg({ size = 86, color = "#FFFFFF", opacity = 0.9 }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 120 86" fill="none" style={{ opacity }}>
      <path
        d="M16 42C24 22 44 10 68 8C58 22 58 32 64 38C74 28 92 22 108 26C98 34 94 42 94 48C100 48 106 50 112 54C98 58 84 60 68 58C56 70 38 78 16 80C26 68 30 58 30 50C24 48 18 46 16 42Z"
        fill={color}
      />
    </svg>
  );
}

function EidMotifSvg({ width = 130, color = "#D4AF37" }) {
  return (
    <svg width={width} height={width} viewBox="0 0 140 140" fill="none">
      <path
        d="M84 22C60 22 42 41 42 66C42 91 60 110 84 110C96 110 107 105 115 97C105 101 94 101 84 96C66 87 58 64 68 45C73 36 81 29 90 25C88 23 86 22 84 22Z"
        fill={color}
      />
      <polygon points="106,36 109,44 117,44 110,49 113,57 106,52 99,57 102,49 95,44 103,44" fill={color} />
      <line x1="28" y1="0" x2="28" y2="54" stroke={color} strokeWidth="2" opacity="0.8" />
      <path d="M18 54H38L42 68L28 84L14 68L18 54Z" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.22" />
    </svg>
  );
}

function HeroCutoutFrame({
  src,
  fallbackText,
  width,
  height,
  borderRadius = 24,
  borderColor = "#C6A15B",
  borderWidth = 5,
  imageAdjust = {},
  grayscale = false,
  bg = "rgba(0,106,78,0.12)",
  textColor = "#006A4E",
  circle = false,
}) {
  const zoom = imageAdjust?.zoom || 1;
  const posX = imageAdjust?.x ?? 50;
  const posY = imageAdjust?.y ?? 16;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: circle ? "50%" : borderRadius,
        border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
        overflow: "hidden",
        backgroundColor: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexShrink: 0,
        boxShadow: borderWidth ? "0 14px 32px -10px rgba(0,0,0,0.34)" : "none",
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
            filter: grayscale ? "grayscale(100%) contrast(1.08)" : "none",
          }}
        />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            color: textColor,
            textAlign: "center",
            padding: 16,
          }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.65">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 16, fontWeight: 700, opacity: 0.85 }}>{fallbackText || "ছবি যুক্ত করুন"}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Dispatcher for all 7 authentic Bangladeshi political poster & banner engines
 * modeled on real print-ready designs (festoons, street banners, gate banners,
 * mourning banners, protest posters, election posters, points cards, virtual).
 */
export function BangladeshBannerEngine({
  config,
  values = {},
  subjectPhotoUrl = null,
  senderPhotoUrl = null,
  orgLogoUrl = null,
  leaderPhotos = {},
  customBgUrl = null,
  palette,
  fontFamily,
  titleScale = 1,
  lineHeight = 1.18,
  letterSpacing = "0px",
  overlayOpacity = 0,
  visibility = {},
  imageAdjust = {},
  layoutVariant = "default",
}) {
  const width = config?.canvas?.width || 1080;
  const height = config?.canvas?.height || 1350;

  const showLogo = visibility.showLogo !== false;
  const showSubjectPhoto = visibility.showSubjectPhoto !== false && config?.hasSubjectPhoto !== false;
  const showSenderPhoto = visibility.showSenderPhoto !== false;
  const showFooter = visibility.showFooter !== false;
  const showBadge = visibility.showBadge !== false;
  const showOrnaments = visibility.showOrnaments !== false;
  const showLeaderStrip = visibility.showLeaderStrip !== false && config?.hasLeaderStrip !== false;

  const rootStyle = {
    width: `${width}px`,
    height: `${height}px`,
    position: "relative",
    overflow: "hidden",
    backgroundColor: palette.background || "#FFFFFF",
    color: palette.text || "#15231D",
    fontFamily,
    display: "flex",
    flexDirection: "column",
  };

  // =========================================================================
  // 1) BD FESTOON WAVE (vertical 2:3 or 4:5 classic Bangladeshi street festoon)
  // =========================================================================
  if (config?.layoutEngine === "bd-festoon-wave") {
    const isFestiveEid = config?.motif === "eid";
    const isBoishakh = config?.motif === "boishakh";
    const isTall = height >= 1500;

    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: isFestiveEid
            ? `radial-gradient(circle at 50% 42%, #0F7B5F 0%, #004A37 65%, #002D21 100%)`
            : isBoishakh
            ? `radial-gradient(circle at 50% 40%, #FFFFFF 0%, #FFF5F0 65%, #FDE7E7 100%)`
            : `radial-gradient(circle at 50% 42%, #FFFFFF 0%, #F7FAF8 58%, #E6F1EC 100%)`,
        }}
      >
        {customBgUrl && (
          <img
            src={customBgUrl}
            alt=""
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
          />
        )}

        {/* Sweeping Red & Green Flag Waves (SVG) */}
        {showOrnaments && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            {isBoishakh ? (
              <>
                <path d={`M0 0 H${width} V210 Q${width * 0.55} 310 0 185 Z`} fill={palette.secondary} />
                <path d={`M0 175 Q${width * 0.55} 300 ${width} 200 V222 Q${width * 0.55} 326 0 198 Z`} fill="#C6A15B" />
                <path d={`M0 ${height - 220} Q${width * 0.45} ${height - 320} ${width} ${height - 200} V${height} H0 Z`} fill={palette.secondary} opacity="0.95" />
                <circle cx={width * 0.14} cy={height * 0.46} r="130" fill="#FDE047" opacity="0.22" />
                <circle cx={width * 0.88} cy={height * 0.34} r="105" fill={palette.secondary} opacity="0.1" />
              </>
            ) : isFestiveEid ? (
              <>
                <path d={`M0 0 H${width} V180 Q${width * 0.5} 290 0 170 Z`} fill="rgba(0,0,0,0.22)" />
                <path d={`M0 ${height - 250} Q${width * 0.5} ${height - 340} ${width} ${height - 230} V${height} H0 Z`} fill="#003527" />
                <path d={`M0 ${height - 260} Q${width * 0.5} ${height - 352} ${width} ${height - 240}`} stroke="#D4AF37" strokeWidth="6" fill="none" />
                <circle cx={width * 0.5} cy={height * 0.38} r="360" fill="#D4AF37" opacity="0.08" />
              </>
            ) : (
              <>
                {/* Top-left emerald wave + crimson ribbon */}
                <path d={`M0 0 H${width * 0.72} Q${width * 0.38} 190 0 280 Z`} fill={palette.primary} />
                <path d={`M0 245 Q${width * 0.42} 145 ${width} 0 V70 Q${width * 0.46} 210 0 295 Z`} fill={palette.secondary} />
                <path d={`M0 285 Q${width * 0.46} 198 ${width} 62 V80 Q${width * 0.47} 218 0 305 Z`} fill={palette.accent} />
                {/* Bottom sweeping emerald & crimson base */}
                <path d={`M0 ${height - 320} Q${width * 0.52} ${height - 190} ${width} ${height - 360} V${height} H0 Z`} fill={palette.primary} />
                <path d={`M0 ${height - 335} Q${width * 0.52} ${height - 205} ${width} ${height - 375} V${height - 345} Q${width * 0.52} ${height - 178} 0 ${height - 310} Z`} fill={palette.secondary} />
              </>
            )}
          </svg>
        )}

        {overlayOpacity > 0 && (
          <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(255,255,255,${overlayOpacity * 0.35})`, zIndex: 2 }} />
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: isTall ? "44px 52px 46px" : "38px 46px 38px",
          }}
        >
          {/* Top invocation + leader portrait strip */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {values.invocation && (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div
                  style={{
                    textAlign: "center",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    backgroundColor: "rgba(0,0,0,0.34)",
                    padding: "4px 24px",
                    borderRadius: 999,
                    textShadow: "0 2px 6px rgba(0,0,0,0.35)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {values.invocation}
                </div>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
              {showLeaderStrip ? (
                <LeaderMiniStrip
                  leaderPhotos={leaderPhotos}
                  size={isTall ? 84 : 72}
                  borderColor={isFestiveEid ? "#D4AF37" : "#FFFFFF"}
                  count={3}
                />
              ) : (
                <div />
              )}

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {isFestiveEid && showOrnaments && <EidMotifSvg width={104} color="#D4AF37" />}
                {!isFestiveEid && showOrnaments && !isBoishakh && (
                  <PeaceDoveSvg size={82} color="#FFFFFF" opacity={0.92} />
                )}
                {showLogo && (
                  <OrgEmblemSlot
                    logoUrl={orgLogoUrl}
                    size={isTall ? 84 : 74}
                    borderColor={isFestiveEid ? "#D4AF37" : palette.accent}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Center headline & optional milestone number */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: isTall ? 18 : 12, marginTop: isTall ? 20 : 8 }}>
            {values.slogan && (
              <div
                style={{
                  padding: "6px 22px",
                  borderRadius: 999,
                  backgroundColor: isFestiveEid ? "rgba(212,175,55,0.22)" : palette.primary,
                  color: isFestiveEid ? "#F7DF8D" : "#FFFFFF",
                  fontSize: 20,
                  fontWeight: 700,
                  border: isFestiveEid ? "1.5px solid #D4AF37" : "none",
                }}
              >
                {values.slogan}
              </div>
            )}

            {showBadge && (values.milestoneNumber || values.badgeText) && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                {values.milestoneNumber && (
                  <div
                    style={{
                      fontSize: isTall ? 124 : 96,
                      fontWeight: 800,
                      lineHeight: 0.9,
                      color: isFestiveEid ? "#F7DF8D" : palette.secondary,
                      textShadow: outlinedTextShadow(isFestiveEid ? "#002B1F" : "#FFFFFF", 5),
                    }}
                  >
                    {values.milestoneNumber}
                  </div>
                )}
                {values.badgeText && (
                  <div
                    style={{
                      backgroundColor: isFestiveEid ? "#D4AF37" : palette.secondary,
                      color: isFestiveEid ? "#1B1508" : "#FFFFFF",
                      padding: "10px 26px",
                      borderRadius: 14,
                      fontSize: isTall ? 28 : 24,
                      fontWeight: 800,
                      transform: "rotate(-2deg)",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.22)",
                    }}
                  >
                    {values.badgeText}
                  </div>
                )}
              </div>
            )}

            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || (isTall ? 84 : 70)) * titleScale),
                fontWeight: 800,
                lineHeight,
                letterSpacing,
                margin: 0,
                color: isFestiveEid ? "#FFFFFF" : isBoishakh ? palette.secondary : palette.primary,
                textShadow: outlinedTextShadow(
                  isFestiveEid ? "#002B1F" : "#FFFFFF",
                  5,
                  "rgba(0,0,0,0.32)"
                ),
                maxWidth: 940,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>

            {values.subheadline && (
              <div
                style={{
                  background: isFestiveEid
                    ? "linear-gradient(90deg, #D4AF37, #F1D279)"
                    : `linear-gradient(90deg, ${palette.primary}, #004E39)`,
                  color: isFestiveEid ? "#1B1508" : "#FFFFFF",
                  padding: "10px 30px",
                  borderRadius: 999,
                  fontSize: isTall ? 30 : 25,
                  fontWeight: 700,
                  boxShadow: "0 8px 22px rgba(0,0,0,0.22)",
                }}
              >
                {values.subheadline}
              </div>
            )}

            {values.dateText && (
              <div
                style={{
                  fontSize: isTall ? 26 : 22,
                  fontWeight: 700,
                  color: isFestiveEid ? "#F7DF8D" : palette.secondary,
                  backgroundColor: isFestiveEid ? "rgba(0,0,0,0.28)" : "#FFFFFF",
                  padding: "6px 22px",
                  borderRadius: 10,
                  border: `2px solid ${isFestiveEid ? "#D4AF37" : palette.secondary}`,
                }}
              >
                {values.dateText}
              </div>
            )}
          </div>

          {/* Lower body: Message + Sponsor cutout OR Centered hero */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                showSubjectPhoto || (showSenderPhoto && senderPhotoUrl)
                  ? "1.15fr 0.85fr"
                  : "1fr",
              gap: 24,
              alignItems: "end",
              marginTop: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 14 }}>
              {values.message && (
                <p
                  style={{
                    fontSize: isTall ? 26 : 22,
                    lineHeight: 1.5,
                    fontWeight: 600,
                    margin: 0,
                    color: isFestiveEid ? "rgba(255,255,255,0.95)" : "#1B2622",
                    backgroundColor: isFestiveEid ? "rgba(0,0,0,0.24)" : "rgba(255,255,255,0.85)",
                    padding: "16px 22px",
                    borderRadius: 16,
                    borderLeft: `6px solid ${isFestiveEid ? "#D4AF37" : palette.secondary}`,
                  }}
                >
                  {values.message}
                </p>
              )}
              {values.venue && (
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    backgroundColor: isFestiveEid ? "#0B4A38" : palette.secondary,
                    padding: "10px 18px",
                    borderRadius: 12,
                    display: "inline-block",
                    alignSelf: "flex-start",
                  }}
                >
                  স্থান: {values.venue}
                </div>
              )}
            </div>

            {(showSubjectPhoto || (showSenderPhoto && senderPhotoUrl)) && (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <HeroCutoutFrame
                  src={subjectPhotoUrl || senderPhotoUrl}
                  fallbackText="নেতা / শুভেচ্ছাকারীর ছবি"
                  width={isTall ? 350 : 310}
                  height={isTall ? 410 : 340}
                  borderColor={isFestiveEid ? "#D4AF37" : palette.accent}
                  borderWidth={6}
                  borderRadius={28}
                  bg={isFestiveEid ? "rgba(255,255,255,0.1)" : "#E9F0EC"}
                  textColor={isFestiveEid ? "#F7DF8D" : "#006A4E"}
                  imageAdjust={subjectPhotoUrl ? imageAdjust.subject : imageAdjust.sender}
                />
              </div>
            )}
          </div>

          {/* Solid angled bottom nameplate ribbon */}
          {showFooter && (
            <div
              style={{
                marginTop: 12,
                background: isBoishakh
                  ? "linear-gradient(90deg, #9B1726 0%, #D72638 100%)"
                  : isFestiveEid
                  ? "linear-gradient(90deg, #002D21 0%, #065742 100%)"
                  : `linear-gradient(90deg, #003A2A 0%, ${palette.primary} 70%, ${palette.secondary} 100%)`,
                borderRadius: 18,
                padding: "18px 28px",
                borderTop: `4px solid ${palette.accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                boxShadow: "0 12px 26px rgba(0,0,0,0.32)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18, minWidth: 0 }}>
                {showSenderPhoto && senderPhotoUrl && subjectPhotoUrl && (
                  <div
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: `3px solid ${palette.accent}`,
                      flexShrink: 0,
                      backgroundColor: "#FFFFFF",
                    }}
                  >
                    <img src={senderPhotoUrl} alt={values.senderName || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 17, color: "#F7DF8D", fontWeight: 700 }}>
                    {values.footerLabel || "শুভেচ্ছান্তেঃ"}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.15 }}>
                    {values.senderName || values.organizationName}
                  </div>
                  <div style={{ fontSize: 21, color: "rgba(255,255,255,0.92)", fontWeight: 600, marginTop: 2 }}>
                    {[values.senderDesignation, values.committeeName, values.locationText].filter(Boolean).join(" • ")}
                  </div>
                </div>
              </div>
              {values.senderMobile && (
                <div
                  style={{
                    backgroundColor: palette.accent,
                    color: "#1B1508",
                    padding: "10px 18px",
                    borderRadius: 12,
                    fontSize: 19,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {values.senderMobile}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2) BD WIDE STREET BANNER (1600x533 & 1800x450 Gate Banner)
  // =========================================================================
  if (config?.layoutEngine === "bd-wide-banner") {
    const isGate = height <= 470;
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F4F9F6 60%, #E1EFE8 100%)",
        }}
      >
        {customBgUrl && (
          <img src={customBgUrl} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
        )}
        {showOrnaments && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            {/* Left waving green-red panel */}
            <path d={`M0 0 H${width * 0.22} Q${width * 0.24} ${height * 0.48} ${width * 0.19} ${height - 86} H0 Z`} fill={palette.primary} />
            <path d={`M${width * 0.22} 0 Q${width * 0.24} ${height * 0.48} ${width * 0.19} ${height - 86} H${width * 0.205} Q${width * 0.258} ${height * 0.48} ${width * 0.236} 0 Z`} fill={palette.secondary} />
            {/* Right waving red-green corner */}
            <path d={`M${width} 0 H${width * 0.77} Q${width * 0.88} ${height * 0.48} ${width} ${height * 0.8} Z`} fill={palette.secondary} opacity="0.9" />
            <path d={`M${width} 0 H${width * 0.8} Q${width * 0.9} ${height * 0.45} ${width} ${height * 0.74} Z`} fill={palette.primary} />
            {/* Bottom gold accent stripe */}
            <rect x="0" y={height - 86} width={width} height="6" fill={palette.accent} />
          </svg>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Main horizontal 3-zone body */}
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: showSubjectPhoto ? "290px 1fr 270px" : "290px 1fr 160px",
              alignItems: "center",
              gap: 24,
              padding: isGate ? "18px 34px 10px" : "24px 36px 14px",
            }}
          >
            {/* Left anchor: Leader strip + emblem */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {showLogo && <OrgEmblemSlot logoUrl={orgLogoUrl} size={isGate ? 66 : 78} borderColor={palette.accent} />}
                <div style={{ color: "#FFFFFF", textShadow: "0 2px 6px rgba(0,0,0,0.38)", maxWidth: 190 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#F7DF8D", lineHeight: 1.2 }}>{values.slogan || "বাংলাদেশি জাতীয়তাবাদ"}</div>
                  <div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.15, marginTop: 2 }}>{values.organizationShort || "বিএনপি"}</div>
                </div>
              </div>
              {showLeaderStrip && (
                <LeaderMiniStrip
                  leaderPhotos={leaderPhotos}
                  size={isGate ? 62 : 76}
                  borderColor="#FFFFFF"
                  count={3}
                />
              )}
            </div>

            {/* Center high-impact stacked Bengali typography */}
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: isGate ? 6 : 10 }}>
              {values.invocation && (
                <div style={{ fontSize: 18, fontWeight: 700, color: "#1E2D27" }}>{values.invocation}</div>
              )}

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                {showBadge && values.badgeText && (
                  <span
                    style={{
                      backgroundColor: palette.secondary,
                      color: "#FFFFFF",
                      padding: isGate ? "5px 18px" : "6px 22px",
                      borderRadius: 999,
                      fontSize: isGate ? 19 : 22,
                      fontWeight: 800,
                      boxShadow: "0 4px 14px rgba(0,0,0,0.22)",
                    }}
                  >
                    {values.badgeText}
                  </span>
                )}
                {values.dateText && (
                  <span
                    style={{
                      backgroundColor: palette.primary,
                      color: "#F7DF8D",
                      padding: isGate ? "5px 18px" : "6px 22px",
                      borderRadius: 999,
                      fontSize: isGate ? 18 : 21,
                      fontWeight: 700,
                    }}
                  >
                    {values.dateText}
                  </span>
                )}
              </div>

              <h1
                style={{
                  fontSize: Math.round((config?.font?.titleSize || (isGate ? 68 : 74)) * titleScale),
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing,
                  margin: 0,
                  color: palette.primary,
                  textShadow: outlinedTextShadow("#FFFFFF", 4, "rgba(0,0,0,0.28)"),
                }}
              >
                {values.headline || config?.defaults?.headline}
              </h1>

              {values.subheadline && (
                <div
                  style={{
                    fontSize: isGate ? 24 : 28,
                    fontWeight: 800,
                    color: palette.secondary,
                    textShadow: outlinedTextShadow("#FFFFFF", 3, "rgba(0,0,0,0.18)"),
                  }}
                >
                  {values.subheadline}
                </div>
              )}

              {(values.chiefGuest || values.specialGuests || values.venue) && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 16,
                    fontSize: isGate ? 16 : 19,
                    fontWeight: 700,
                    color: "#1B2622",
                    backgroundColor: "rgba(255,255,255,0.88)",
                    padding: "6px 20px",
                    borderRadius: 10,
                    border: `1.5px solid ${palette.primary}33`,
                  }}
                >
                  {values.chiefGuest && <span>প্রধান অতিথি: <strong style={{ color: palette.primary }}>{values.chiefGuest}</strong></span>}
                  {values.venue && <span>• স্থান: <strong style={{ color: palette.secondary }}>{values.venue}</strong></span>}
                  {values.timeText && <span>• সময়: {values.timeText}</span>}
                </div>
              )}
            </div>

            {/* Right anchor: Hero / Sponsor portrait cutout */}
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10 }}>
              {showSubjectPhoto ? (
                <HeroCutoutFrame
                  src={subjectPhotoUrl || senderPhotoUrl}
                  fallbackText="প্রধান / আয়োজকের ছবি"
                  width={isGate ? 190 : 230}
                  height={isGate ? 250 : 300}
                  borderColor={palette.accent}
                  borderWidth={5}
                  borderRadius={20}
                  bg="#FFFFFF"
                  imageAdjust={subjectPhotoUrl ? imageAdjust.subject : imageAdjust.sender}
                />
              ) : (
                showOrnaments && <PeaceDoveSvg size={110} color="#FFFFFF" opacity={0.95} />
              )}
            </div>
          </div>

          {/* Full-width solid bottom organizer bar */}
          {showFooter && (
            <div
              style={{
                height: isGate ? 76 : 82,
                background: `linear-gradient(90deg, #003A2A 0%, ${palette.primary} 55%, #004A36 100%)`,
                padding: "0 38px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                color: "#FFFFFF",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
                <span
                  style={{
                    backgroundColor: palette.secondary,
                    color: "#FFFFFF",
                    padding: "6px 16px",
                    borderRadius: 8,
                    fontSize: 18,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                  }}
                >
                  {values.footerLabel || "আয়োজনেঃ"}
                </span>
                <span style={{ fontSize: isGate ? 24 : 28, fontWeight: 800, color: "#F7DF8D", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {values.organizationName}
                </span>
                {(values.senderName || values.committeeName) && (
                  <span style={{ fontSize: 20, color: "rgba(255,255,255,0.92)", fontWeight: 600, whiteSpace: "nowrap" }}>
                    • {[values.senderName, values.senderDesignation, values.committeeName].filter(Boolean).join(", ")}
                  </span>
                )}
              </div>
              {values.senderMobile && (
                <span style={{ fontSize: 20, fontWeight: 700, color: "#F7DF8D", whiteSpace: "nowrap" }}>
                  {values.senderMobile}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3) BD MOURNING BANNER (modeled directly on final_step_70.png sweeping black arc)
  // =========================================================================
  if (config?.layoutEngine === "bd-mourning-banner") {
    const isWide = width > height;
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: "linear-gradient(135deg, #ECEEEF 0%, #D9DCDE 100%)",
        }}
      >
        {showOrnaments && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            {/* Dramatic sweeping black diagonal arc from upper-left across center */}
            {isWide ? (
              <>
                <path
                  d={`M0 0 H${width * 0.77} Q${width * 0.68} ${height * 0.7} 0 ${height * 0.78} Z`}
                  fill="#121315"
                />
                <path
                  d={`M0 ${height * 0.8} Q${width * 0.16} ${height * 0.88} ${width * 0.35} ${height * 0.9} L0 ${height * 0.9} Z`}
                  fill="#B4B8BC"
                  opacity="0.55"
                />
                <path
                  d={`M${width * 0.14} 0 Q${width * 0.32} ${height * 0.25} 0 ${height * 0.55}`}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  opacity="0.16"
                  fill="none"
                />
              </>
            ) : (
              <>
                <path
                  d={`M0 0 H${width} V${height * 0.56} Q${width * 0.5} ${height * 0.68} 0 ${height * 0.52} Z`}
                  fill="#121315"
                />
                <rect x="0" y={height * 0.53} width={width} height="6" fill="#C6A15B" opacity="0.7" />
              </>
            )}
          </svg>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Main layout */}
          <div
            style={{
              flex: 1,
              display: isWide ? "grid" : "flex",
              flexDirection: "column",
              gridTemplateColumns: isWide ? "190px 1fr 310px" : undefined,
              alignItems: "center",
              justifyContent: "space-between",
              gap: isWide ? 24 : 26,
              padding: isWide ? "24px 40px 16px" : "46px 56px 26px",
            }}
          >
            {/* Left: Mini grayscale leader strip + mourning ribbon */}
            <div
              style={{
                display: "flex",
                flexDirection: isWide ? "column" : "row",
                width: isWide ? "auto" : "100%",
                alignItems: "center",
                justifyContent: isWide ? "flex-start" : "space-between",
                gap: isWide ? 24 : 16,
              }}
            >
              {showLeaderStrip && (
                <LeaderMiniStrip
                  leaderPhotos={leaderPhotos}
                  size={isWide ? 66 : 82}
                  grayscale
                  borderColor="#E5E7EB"
                  count={2}
                />
              )}
              {showOrnaments && <MourningRibbonSvg width={isWide ? 96 : 112} height={isWide ? 140 : 162} />}
            </div>

            {/* Center: Invocation, golden deceased leader name, bold shadowed tribute */}
            <div
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: isWide ? 8 : 16,
              }}
            >
              {values.invocation && (
                <div style={{ fontSize: isWide ? 17 : 22, fontWeight: 600, color: "#FFFFFF" }}>
                  {values.invocation}
                </div>
              )}
              {values.slogan && (
                <div
                  style={{
                    fontSize: isWide ? 16 : 21,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    border: "1px solid rgba(255,255,255,0.45)",
                    padding: "3px 18px",
                    borderRadius: 999,
                  }}
                >
                  {values.slogan}
                </div>
              )}
              {values.personTitle && (
                <div style={{ fontSize: isWide ? 20 : 25, color: "rgba(255,255,255,0.92)", fontWeight: 600, maxWidth: 780 }}>
                  {values.personTitle}
                </div>
              )}
              <div
                style={{
                  fontSize: Math.round((isWide ? 56 : 70) * titleScale),
                  fontWeight: 800,
                  lineHeight: 1.12,
                  color: "#F5C518",
                  textShadow: "0 4px 14px rgba(0,0,0,0.65)",
                }}
              >
                {values.personName || config?.defaults?.personName}
              </div>
              {showBadge && values.badgeText && (
                <div
                  style={{
                    fontSize: isWide ? 22 : 28,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    backgroundColor: "rgba(18,19,21,0.92)",
                    padding: isWide ? "4px 22px" : "6px 26px",
                    borderRadius: 999,
                    border: "1.5px solid rgba(245,197,24,0.6)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {values.badgeText}
                </div>
              )}
              <h1
                style={{
                  fontSize: Math.round((config?.font?.titleSize || (isWide ? 60 : 72)) * titleScale),
                  fontWeight: 800,
                  lineHeight: 1.12,
                  margin: 0,
                  color: isWide ? "#111214" : "#141618",
                  textShadow: outlinedTextShadow("#FFFFFF", 4, "rgba(0,0,0,0.28)"),
                }}
              >
                {values.headline || config?.defaults?.headline}
              </h1>
              {!isWide && values.message && (
                <p style={{ fontSize: 24, lineHeight: 1.5, color: "#262A2D", fontWeight: 600, maxWidth: 820, margin: 0 }}>
                  {values.message}
                </p>
              )}
            </div>

            {/* Right: Circular grayscale portrait + date box */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              {showSubjectPhoto && (
                <HeroCutoutFrame
                  src={subjectPhotoUrl}
                  fallbackText="স্মরণীয় ব্যক্তির ছবি"
                  width={isWide ? 255 : 350}
                  height={isWide ? 255 : 350}
                  circle
                  grayscale={layoutVariant !== "color-photo"}
                  borderColor="#FFFFFF"
                  borderWidth={8}
                  bg="#2C3033"
                  textColor="rgba(255,255,255,0.8)"
                  imageAdjust={imageAdjust.subject}
                />
              )}
              {values.dateText && (
                <div
                  style={{
                    border: "2.5px solid #1C1E20",
                    backgroundColor: "#FFFFFF",
                    color: "#111214",
                    padding: "6px 20px",
                    borderRadius: 10,
                    fontSize: isWide ? 22 : 26,
                    fontWeight: 800,
                  }}
                >
                  {values.dateText}
                </div>
              )}
            </div>
          </div>

          {/* Bottom dark mourning strip */}
          {showFooter && (
            <div
              style={{
                background: "linear-gradient(90deg, #1E2022 0%, #34373B 50%, #1E2022 100%)",
                padding: isWide ? "16px 40px" : "24px 48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                color: "#FFFFFF",
                borderTop: "4px solid #0A0B0C",
              }}
            >
              <span style={{ fontSize: isWide ? 22 : 25, fontWeight: 700, color: "#E2E5E7" }}>
                {values.footerLabel || "শোক জ্ঞাপনেঃ"}
              </span>
              <span style={{ fontSize: isWide ? 26 : 30, fontWeight: 800, color: "#F5C518" }}>
                {values.organizationName}
                {values.senderName ? ` — ${values.senderName}` : ""}
              </span>
              {values.committeeName && (
                <span style={{ fontSize: isWide ? 20 : 23, color: "#E5E7EB" }}>
                  ({values.committeeName})
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4) BD PROTEST / SOLIDARITY / JAIL RELEASE (fiery crimson + dark charcoal)
  // =========================================================================
  if (config?.layoutEngine === "bd-protest-impact") {
    const isWide = width > height;
    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: `radial-gradient(circle at 25% 25%, #9B1624 0%, #3B0B10 52%, #0F1215 100%)`,
          color: "#FFFFFF",
        }}
      >
        {showOrnaments && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            {/* Dynamic diagonal torn-energy slash */}
            <polygon points={`0,${height * 0.65} ${width},${height * 0.42} ${width},${height} 0,${height}`} fill="#0B1F19" opacity="0.88" />
            <polygon points={`0,${height * 0.63} ${width},${height * 0.4} ${width},${height * 0.43} 0,${height * 0.66}`} fill="#F5C518" />
            <polygon points={`${width * 0.72},0 ${width},0 ${width},${height * 0.34}`} fill="#D72638" opacity="0.6" />
          </svg>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 5,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: isWide ? "26px 40px 22px" : "52px 54px 48px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {showLogo && <OrgEmblemSlot logoUrl={orgLogoUrl} size={isWide ? 72 : 84} borderColor="#F5C518" />}
              <div>
                <div style={{ fontSize: 18, color: "#F5C518", fontWeight: 700 }}>{values.slogan}</div>
                <div style={{ fontSize: isWide ? 24 : 28, fontWeight: 800, color: "#FFFFFF" }}>{values.organizationName}</div>
              </div>
            </div>
            {showLeaderStrip && (
              <LeaderMiniStrip leaderPhotos={leaderPhotos} size={isWide ? 62 : 76} borderColor="#F5C518" count={2} />
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: showSubjectPhoto ? (isWide ? "1.35fr 0.65fr" : "1fr") : "1fr",
              gap: 24,
              alignItems: "center",
              textAlign: isWide ? "left" : "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: isWide ? "flex-start" : "center", gap: 14 }}>
              {showBadge && values.badgeText && (
                <div
                  style={{
                    backgroundColor: "#F5C518",
                    color: "#1B1508",
                    padding: "8px 26px",
                    borderRadius: 8,
                    fontSize: isWide ? 22 : 26,
                    fontWeight: 800,
                    transform: "rotate(-1.5deg)",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                  }}
                >
                  {values.badgeText}
                </div>
              )}
              <h1
                style={{
                  fontSize: Math.round((config?.font?.titleSize || (isWide ? 68 : 82)) * titleScale),
                  fontWeight: 800,
                  lineHeight: 1.08,
                  margin: 0,
                  color: "#FFFFFF",
                  textShadow: outlinedTextShadow("#1B0609", 5, "rgba(0,0,0,0.55)"),
                }}
              >
                {values.headline || config?.defaults?.headline}
              </h1>
              {values.subheadline && (
                <div style={{ fontSize: isWide ? 24 : 30, fontWeight: 800, color: "#F5C518" }}>
                  {values.subheadline}
                </div>
              )}
              {values.message && (
                <p style={{ fontSize: isWide ? 19 : 25, color: "rgba(255,255,255,0.92)", lineHeight: 1.48, margin: 0, maxWidth: 820 }}>
                  {values.message}
                </p>
              )}
              {(values.dateText || values.venue) && (
                <div
                  style={{
                    display: "inline-flex",
                    flexWrap: "wrap",
                    gap: 14,
                    backgroundColor: "rgba(0,0,0,0.42)",
                    border: "2px solid #F5C518",
                    padding: "10px 22px",
                    borderRadius: 12,
                    fontSize: isWide ? 18 : 22,
                    fontWeight: 700,
                  }}
                >
                  {values.dateText && <span>{values.dateText}</span>}
                  {values.timeText && <span>• {values.timeText}</span>}
                  {values.venue && <span>• {values.venue}</span>}
                </div>
              )}
            </div>

            {showSubjectPhoto && (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <HeroCutoutFrame
                  src={subjectPhotoUrl}
                  fallbackText="নেতার ছবি যুক্ত করুন"
                  width={isWide ? 250 : 350}
                  height={isWide ? 275 : 370}
                  borderColor="#F5C518"
                  borderWidth={6}
                  borderRadius={22}
                  bg="rgba(255,255,255,0.08)"
                  textColor="#F5C518"
                  imageAdjust={imageAdjust.subject}
                />
              </div>
            )}
          </div>

          {showFooter && (
            <div
              style={{
                backgroundColor: "#005E45",
                borderTop: "4px solid #F5C518",
                borderRadius: 14,
                padding: isWide ? "12px 26px" : "18px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <span style={{ fontSize: 16, color: "#F5C518", fontWeight: 700 }}>{values.footerLabel || "আয়োজনেঃ"} </span>
                <span style={{ fontSize: isWide ? 22 : 26, fontWeight: 800, color: "#FFFFFF" }}>
                  {[values.senderName, values.senderDesignation, values.committeeName].filter(Boolean).join(" • ") || values.organizationName}
                </span>
              </div>
              {values.senderMobile && (
                <span style={{ fontSize: 19, fontWeight: 700, color: "#F5C518", whiteSpace: "nowrap" }}>
                  {values.senderMobile}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 5) BD ELECTION POSTER (Vivid campaign color OR iconic B&W street print!)
  // =========================================================================
  if (config?.layoutEngine === "bd-election-poster") {
    const isBW = Boolean(config?.isMonochrome) || layoutVariant === "bw";

    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: isBW
            ? "#FFFFFF"
            : `linear-gradient(180deg, #EAF4FF 0%, #FFFFFF 46%, #E8F5EE 100%)`,
          color: isBW ? "#000000" : "#102330",
        }}
      >
        {showOrnaments && !isBW && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            <path d={`M0 0 H${width} V250 Q${width * 0.45} 340 0 210 Z`} fill={palette.primary} />
            <path d={`M0 215 Q${width * 0.45} 345 ${width} 255 V275 Q${width * 0.45} 365 0 235 Z`} fill={palette.accent} />
            <path d={`M0 ${height - 270} Q${width * 0.5} ${height - 320} ${width} ${height - 240} V${height} H0 Z`} fill={palette.primary} />
          </svg>
        )}

        {isBW && (
          <div
            style={{
              position: "absolute",
              inset: 26,
              border: "6px solid #000000",
              zIndex: 2,
              pointerEvents: "none",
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
            padding: isBW ? "52px 58px" : "40px 54px 36px",
          }}
        >
          {/* Top invocation + leader strip */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {values.invocation && (
              <div style={{ textAlign: "center", fontSize: 22, fontWeight: 700, color: isBW ? "#000000" : "#FFFFFF" }}>
                {values.invocation}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              {showLeaderStrip ? (
                <LeaderMiniStrip leaderPhotos={leaderPhotos} size={74} grayscale={isBW} borderColor={isBW ? "#000000" : "#FFFFFF"} count={3} />
              ) : (
                <div />
              )}
              <div style={{ textAlign: "right", color: isBW ? "#000000" : "#FFFFFF" }}>
                <div style={{ fontSize: 18, fontWeight: 700, opacity: 0.9 }}>{values.slogan}</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>{values.organizationName}</div>
              </div>
            </div>
          </div>

          {/* Center campaign area: Symbol + Candidate photo */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}>
              {showBadge && values.badgeText && (
                <div
                  style={{
                    backgroundColor: isBW ? "#000000" : palette.secondary,
                    color: "#FFFFFF",
                    padding: "8px 26px",
                    borderRadius: isBW ? 6 : 999,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  {values.badgeText}
                </div>
              )}

              <div
                style={{
                  width: 230,
                  height: 230,
                  borderRadius: "50%",
                  border: `8px solid ${isBW ? "#000000" : palette.accent}`,
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  padding: 16,
                  boxShadow: isBW ? "none" : "0 14px 36px rgba(0,0,0,0.22)",
                }}
              >
                {orgLogoUrl ? (
                  <img
                    src={orgLogoUrl}
                    alt="নির্বাচনী প্রতীক"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      filter: isBW ? "grayscale(100%) contrast(1.4)" : "none",
                    }}
                  />
                ) : (
                  <div style={{ textAlign: "center", color: isBW ? "#000000" : palette.primary }}>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>প্রতীক স্থান</div>
                    <div style={{ fontSize: 15, marginTop: 4, opacity: 0.75 }}>আপনার প্রতীক আপলোড করুন</div>
                  </div>
                )}
              </div>

              {values.symbolName && (
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 800,
                    color: isBW ? "#000000" : palette.primary,
                    borderBottom: `4px solid ${isBW ? "#000000" : palette.secondary}`,
                    paddingBottom: 4,
                  }}
                >
                  {values.symbolName} মার্কা
                </div>
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <HeroCutoutFrame
                src={subjectPhotoUrl || senderPhotoUrl}
                fallbackText="পদপ্রার্থীর ছবি"
                width={380}
                height={430}
                grayscale={isBW}
                borderColor={isBW ? "#000000" : palette.accent}
                borderWidth={isBW ? 6 : 7}
                borderRadius={isBW ? 12 : 28}
                bg={isBW ? "#F3F3F3" : "#FFFFFF"}
                textColor={isBW ? "#111111" : palette.primary}
                imageAdjust={subjectPhotoUrl ? imageAdjust.subject : imageAdjust.sender}
              />
            </div>
          </div>

          {/* Bold candidate headline & call to action */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || 66) * titleScale),
                fontWeight: 800,
                lineHeight: 1.12,
                margin: 0,
                color: isBW ? "#000000" : palette.primary,
                textShadow: isBW ? "none" : outlinedTextShadow("#FFFFFF", 4),
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>
            {values.subheadline && (
              <div
                style={{
                  backgroundColor: isBW ? "#000000" : palette.secondary,
                  color: "#FFFFFF",
                  padding: "10px 32px",
                  borderRadius: isBW ? 6 : 12,
                  fontSize: 30,
                  fontWeight: 800,
                }}
              >
                {values.subheadline}
              </div>
            )}
            {values.message && (
              <p style={{ fontSize: 24, fontWeight: 700, color: isBW ? "#111111" : "#FFFFFF", margin: 0, maxWidth: 880, paddingTop: 6 }}>
                {values.message}
              </p>
            )}
          </div>

          {/* Candidate footer nameplate */}
          {showFooter && (
            <div
              style={{
                backgroundColor: isBW ? "#000000" : "rgba(0,0,0,0.38)",
                border: isBW ? "none" : `2px solid ${palette.accent}`,
                borderRadius: isBW ? 4 : 18,
                padding: "18px 28px",
                textAlign: "center",
                color: "#FFFFFF",
              }}
            >
              <div style={{ fontSize: 38, fontWeight: 800, color: isBW ? "#FFFFFF" : "#F7DF8D", lineHeight: 1.15 }}>
                {values.personName || values.senderName}
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>
                {[values.personTitle || values.senderDesignation, values.committeeName, values.locationText].filter(Boolean).join(" • ")}
              </div>
              {values.dateText && (
                <div style={{ fontSize: 19, marginTop: 6, opacity: 0.9 }}>{values.dateText}</div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6) BD POINTS / MANIFESTO CARD (inspired by 31-point reform posters)
  // =========================================================================
  if (config?.layoutEngine === "bd-points-card") {
    const rawPoints = String(values.pointsList || "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 12);

    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: "linear-gradient(180deg, #F6FAF8 0%, #FFFFFF 100%)",
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${palette.primary} 0%, #004331 100%)`,
            padding: "42px 54px 36px",
            borderBottom: `8px solid ${palette.secondary}`,
            color: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {showLogo && <OrgEmblemSlot logoUrl={orgLogoUrl} size={78} borderColor={palette.accent} />}
              <div>
                <div style={{ fontSize: 18, color: "#F7DF8D", fontWeight: 700 }}>{values.slogan}</div>
                <div style={{ fontSize: 25, fontWeight: 800 }}>{values.organizationName}</div>
              </div>
            </div>
            {showLeaderStrip && <LeaderMiniStrip leaderPhotos={leaderPhotos} size={70} borderColor="#F7DF8D" count={3} />}
          </div>
          <div style={{ textAlign: "center" }}>
            {showBadge && values.badgeText && (
              <span
                style={{
                  display: "inline-block",
                  backgroundColor: palette.secondary,
                  padding: "6px 22px",
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 800,
                  marginBottom: 10,
                }}
              >
                {values.badgeText}
              </span>
            )}
            <h1 style={{ fontSize: Math.round((config?.font?.titleSize || 58) * titleScale), fontWeight: 800, lineHeight: 1.15, margin: 0 }}>
              {values.headline || config?.defaults?.headline}
            </h1>
            {values.subheadline && (
              <p style={{ fontSize: 24, color: "#F7DF8D", fontWeight: 600, margin: "8px 0 0" }}>{values.subheadline}</p>
            )}
          </div>
        </div>

        {/* Two-column structured points grid */}
        <div style={{ flex: 1, padding: "36px 52px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignContent: "start" }}>
          {rawPoints.map((pt, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #DCE7E2",
                borderLeft: `6px solid ${idx % 2 === 0 ? palette.primary : palette.secondary}`,
                borderRadius: 14,
                padding: "16px 20px",
                boxShadow: "0 4px 12px rgba(0,40,28,0.06)",
              }}
            >
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  backgroundColor: idx % 2 === 0 ? palette.primary : palette.secondary,
                  color: "#FFFFFF",
                  fontSize: 20,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯", "১০", "১১", "১২"][idx] || idx + 1}
              </span>
              <span style={{ fontSize: 23, fontWeight: 600, color: "#1B2622", lineHeight: 1.38 }}>{pt}</span>
            </div>
          ))}
        </div>

        {showFooter && (
          <div
            style={{
              backgroundColor: palette.primary,
              color: "#FFFFFF",
              padding: "22px 52px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: `5px solid ${palette.accent}`,
            }}
          >
            <div>
              <span style={{ color: "#F7DF8D", fontWeight: 700, fontSize: 18 }}>{values.footerLabel || "প্রচারেঃ"} </span>
              <span style={{ fontSize: 26, fontWeight: 800 }}>
                {[values.senderName, values.senderDesignation, values.committeeName].filter(Boolean).join(" • ") || values.organizationName}
              </span>
            </div>
            {values.senderMobile && (
              <span style={{ fontSize: 20, fontWeight: 700, color: "#F7DF8D" }}>{values.senderMobile}</span>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 7) BD VIRTUAL PROGRAM BANNER (16:9 Online Meeting / Live Webinar)
  // =========================================================================
  if (config?.layoutEngine === "bd-virtual-banner") {
    const speakers = String(values.specialGuests || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: "linear-gradient(90deg, #004A36 0%, #006A4E 44.5%, #D72638 44.5%, #D72638 45.3%, #F6FAF8 45.3%, #FFFFFF 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "44% 56%",
            padding: "40px 46px 26px",
            gap: 0,
            alignItems: "center",
          }}
        >
          {/* Left dark green live branding side */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", color: "#FFFFFF", paddingRight: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {showLogo && <OrgEmblemSlot logoUrl={orgLogoUrl} size={68} borderColor="#F7DF8D" />}
              <div>
                <div style={{ fontSize: 15, color: "#F7DF8D", fontWeight: 700 }}>{values.slogan}</div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{values.organizationName}</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {showBadge && values.badgeText && (
                <div
                  style={{
                    display: "inline-flex",
                    alignSelf: "flex-start",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: palette.secondary,
                    padding: "6px 18px",
                    borderRadius: 999,
                    fontSize: 18,
                    fontWeight: 800,
                  }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFFFFF" }} />
                  {values.badgeText}
                </div>
              )}
              <h1 style={{ fontSize: Math.round((config?.font?.titleSize || 50) * titleScale), fontWeight: 800, lineHeight: 1.15, margin: 0 }}>
                {values.headline || config?.defaults?.headline}
              </h1>
              {values.subheadline && (
                <p style={{ fontSize: 22, color: "#F7DF8D", fontWeight: 600, margin: 0 }}>{values.subheadline}</p>
              )}
            </div>

            {showLeaderStrip && <LeaderMiniStrip leaderPhotos={leaderPhotos} size={66} borderColor="#F7DF8D" count={3} />}
          </div>

          {/* Right light panel: speakers & time */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", color: "#15231D", paddingLeft: 42 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {values.chiefGuest && (
                <div
                  style={{
                    backgroundColor: "#E8F3EE",
                    borderLeft: `6px solid ${palette.primary}`,
                    borderRadius: "0 14px 14px 0",
                    padding: "14px 20px",
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 700, color: palette.secondary }}>প্রধান অতিথি</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: palette.primary }}>{values.chiefGuest}</div>
                </div>
              )}

              {speakers.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: palette.primary }}>আলোচকবৃন্দ:</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {speakers.map((sp, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 600 }}>
                        <span
                          style={{
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: i % 2 === 0 ? palette.secondary : palette.primary,
                            flexShrink: 0,
                          }}
                        />
                        <span>{sp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 14, borderTop: "2px solid #DDE6E1" }}>
              {values.dateText && (
                <span style={{ backgroundColor: palette.primary, color: "#FFFFFF", padding: "8px 16px", borderRadius: 10, fontSize: 18, fontWeight: 700 }}>
                  {values.dateText}
                </span>
              )}
              {values.timeText && (
                <span style={{ backgroundColor: palette.secondary, color: "#FFFFFF", padding: "8px 16px", borderRadius: 10, fontSize: 18, fontWeight: 700 }}>
                  {values.timeText}
                </span>
              )}
              {values.venue && (
                <span style={{ backgroundColor: "#EDF2F0", color: "#15231D", padding: "8px 16px", borderRadius: 10, fontSize: 17, fontWeight: 700 }}>
                  প্ল্যাটফর্ম: {values.venue}
                </span>
              )}
            </div>
          </div>
        </div>

        {showFooter && (
          <div
            style={{
              backgroundColor: "#003325",
              color: "#FFFFFF",
              padding: "14px 46px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 19,
              fontWeight: 700,
              borderTop: `3px solid ${palette.accent}`,
            }}
          >
            <span>
              <strong style={{ color: "#F7DF8D" }}>{values.footerLabel || "সঞ্চালনা ও আয়োজনেঃ"} </strong>
              {[values.senderName, values.senderDesignation, values.committeeName].filter(Boolean).join(" • ") || values.organizationName}
            </span>
            {values.senderMobile && <span style={{ color: "#F7DF8D" }}>{values.senderMobile}</span>}
          </div>
        )}
      </div>
    );
  }

  return null;
}
