"use client";

import React from "react";

function strokeShadow(color = "#FFFFFF", width = 4, drop = "rgba(0,0,0,0.3)") {
  const pts = [];
  for (let a = 0; a < 360; a += 45) {
    const r = (a * Math.PI) / 180;
    pts.push(`${Math.round(Math.cos(r) * width * 10) / 10}px ${Math.round(Math.sin(r) * width * 10) / 10}px 0 ${color}`);
  }
  pts.push(`0 ${width + 4}px ${width * 4}px ${drop}`);
  return pts.join(", ");
}

/* ---------- Neutral vector motifs matching Bangladeshi street posters ---------- */

function FlyingBirdsSvg({ width = 180, color = "#1B2E26", opacity = 0.72 }) {
  return (
    <svg width={width} height={width * 0.45} viewBox="0 0 180 80" fill="none" style={{ opacity, pointerEvents: "none" }}>
      <path d="M10 38C22 22 36 22 44 36C52 22 66 22 76 38C64 30 52 30 44 44C36 30 24 30 10 38Z" fill={color} />
      <path d="M74 22C83 10 94 10 100 21C106 10 116 10 124 22C115 16 106 16 100 26C94 16 84 16 74 22Z" fill={color} />
      <path d="M116 44C126 32 138 32 146 43C154 32 164 32 172 44C162 38 154 38 146 49C138 38 128 38 116 44Z" fill={color} />
    </svg>
  );
}

function DoveSvg({ size = 86, color = "#FFFFFF" }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 120 86" fill="none" style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.22))" }}>
      <path d="M14 40C24 20 44 8 68 6C58 20 58 30 64 36C74 26 92 20 108 24C98 32 94 40 94 46C100 46 106 48 112 52C98 56 84 58 68 56C56 68 38 76 16 78C26 66 30 56 30 48C24 46 18 44 14 40Z" fill={color} />
    </svg>
  );
}

function BalloonsSvg({ size = 120 }) {
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 120 138" fill="none" style={{ pointerEvents: "none" }}>
      <path d="M36 62C36 88 54 110 60 134" stroke="rgba(0,0,0,0.28)" strokeWidth="2" />
      <path d="M84 56C84 82 68 106 60 134" stroke="rgba(0,0,0,0.28)" strokeWidth="2" />
      <path d="M60 44C60 72 60 104 60 134" stroke="rgba(0,0,0,0.28)" strokeWidth="2" />
      <ellipse cx="36" cy="40" rx="22" ry="27" fill="#D72638" />
      <ellipse cx="29" cy="31" rx="6" ry="9" fill="#FFFFFF" opacity="0.35" />
      <ellipse cx="84" cy="36" rx="22" ry="27" fill="#006A4E" />
      <ellipse cx="77" cy="27" rx="6" ry="9" fill="#FFFFFF" opacity="0.3" />
      <ellipse cx="60" cy="28" rx="23" ry="28" fill="#F5C518" />
      <ellipse cx="52" cy="19" rx="6" ry="9" fill="#FFFFFF" opacity="0.4" />
    </svg>
  );
}

function PaddyAccentSvg({ size = 78, color = "#C6A15B" }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 80 92" fill="none" style={{ pointerEvents: "none" }}>
      <path d="M40 88C40 60 42 32 46 8" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      {[20, 32, 44, 56, 68].map((y, i) => (
        <React.Fragment key={y}>
          <ellipse cx={30 - i * 1.2} cy={y - 4} rx="10" ry="4.5" transform={`rotate(-32 ${30 - i * 1.2} ${y - 4})`} fill={color} opacity="0.92" />
          <ellipse cx={52 + i * 0.8} cy={y - 6} rx="10" ry="4.5" transform={`rotate(30 ${52 + i * 0.8} ${y - 6})`} fill={color} opacity="0.88" />
        </React.Fragment>
      ))}
    </svg>
  );
}

function ProtestFistBadgeSvg({ size = 90 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.35))" }}>
      <circle cx="48" cy="48" r="44" fill="#C81E30" stroke="#F5C518" strokeWidth="4" />
      <path d="M35 66V50H32C28 50 26 47 26 43V37C26 34 29 31 32 31H34V27C34 24 36 22 39 22C41 22 43 23 44 25C45 23 47 22 49 22C52 22 54 24 54 26C55 24 57 23 59 23C62 23 64 25 64 28V30C67 30 70 32 70 36V48C70 54 66 59 61 61V66H35Z" fill="#FFFFFF" />
      <rect x="35" y="68" width="26" height="8" rx="2" fill="#F5C518" />
    </svg>
  );
}

function BarbedChainSvg({ width = 400, color = "#B8BDC4" }) {
  return (
    <svg width={width} height="68" viewBox="0 0 400 68" fill="none" style={{ pointerEvents: "none", opacity: 0.78 }}>
      <path d="M0 34H156M244 34H400" stroke={color} strokeWidth="4" strokeDasharray="10 6" />
      {[34, 84, 134, 266, 316, 366].map((x) => (
        <React.Fragment key={x}>
          <path d={`M${x - 8} 20L${x + 8} 48M${x + 8} 20L${x - 8} 48`} stroke={color} strokeWidth="3.5" />
        </React.Fragment>
      ))}
      <rect x="172" y="16" width="56" height="36" rx="8" stroke="#F5C518" strokeWidth="4" fill="none" />
      <path d="M188 34H212" stroke="#D72638" strokeWidth="4" />
    </svg>
  );
}

function PrisonBarsOverlay({ width, height }) {
  const cols = [0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none", opacity: 0.22 }}
      preserveAspectRatio="none"
    >
      {cols.map((p) => (
        <rect key={p} x={width * p} y={0} width={14} height={height} fill="#050810" />
      ))}
      <rect x={0} y={height * 0.24} width={width} height={14} fill="#050810" />
      <rect x={0} y={height * 0.68} width={width} height={14} fill="#050810" />
    </svg>
  );
}

function WatermarkText({ text = "গণতন্ত্র", width, height, color = "rgba(0,106,78,0.065)" }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: -80,
        zIndex: 1,
        pointerEvents: "none",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 36,
        alignItems: "center",
        justifyItems: "center",
        transform: "rotate(-18deg)",
        width: width + 160,
        height: height + 160,
      }}
    >
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} style={{ fontSize: 66, fontWeight: 800, color, whiteSpace: "nowrap" }}>
          {text}
        </span>
      ))}
    </div>
  );
}

function MiniStrip({ leaderPhotos = {}, size = 72, border = "#FFFFFF", count = 3, rounded = false }) {
  const slots = [
    { key: "leader1", label: "ছবি ১" },
    { key: "leader2", label: "ছবি ২" },
    { key: "leader3", label: "ছবি ৩" },
  ].slice(0, count);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
      {slots.map((s) => (
        <div
          key={s.key}
          style={{
            width: size,
            height: rounded ? size : Math.round(size * 1.12),
            borderRadius: rounded ? "50%" : 10,
            border: `3px solid ${border}`,
            overflow: "hidden",
            backgroundColor: "rgba(255,255,255,0.22)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {leaderPhotos[s.key] ? (
            <img src={leaderPhotos[s.key]} alt={s.label} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
          ) : (
            <span style={{ fontSize: Math.max(9, Math.round(size * 0.14)), fontWeight: 700, color: border === "#111111" ? "#111111" : "#FFFFFF", textShadow: border === "#111111" ? "none" : "0 1px 4px rgba(0,0,0,0.6)" }}>
              {s.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function LogoCircle({ url, size = 78, borderColor = "#C6A15B" }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "#FFFFFF",
        border: `3px solid ${borderColor}`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 4,
        flexShrink: 0,
        boxShadow: "0 6px 16px rgba(0,0,0,0.22)",
      }}
    >
      {url ? (
        <img src={url} alt="সংগঠনের লোগো" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      ) : (
        <span style={{ fontSize: Math.max(10, Math.round(size * 0.16)), fontWeight: 800, color: "#006A4E", textAlign: "center", lineHeight: 1.15 }}>
          লোগো স্থান
        </span>
      )}
    </div>
  );
}

function PortraitSlot({
  src,
  fallback,
  width,
  height,
  borderColor = "#C6A15B",
  borderWidth = 6,
  radius = 24,
  circle = false,
  silhouetteRed = false,
  adjust = {},
}) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: circle ? "50%" : radius,
        border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
        overflow: "hidden",
        backgroundColor: silhouetteRed ? "#C81E30" : "rgba(255,255,255,0.88)",
        boxShadow: "0 14px 30px -10px rgba(0,0,0,0.34)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={fallback || "ছবি"}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${adjust?.x ?? 50}% ${adjust?.y ?? 16}%`,
            transform: `scale(${adjust?.zoom || 1})`,
          }}
        />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            color: silhouetteRed ? "#FFFFFF" : "#006A4E",
            textAlign: "center",
            padding: 12,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 24 24" fill={silhouetteRed ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" opacity={silhouetteRed ? 0.9 : 0.65}>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.2 }}>{fallback || "ছবি যুক্ত করুন"}</span>
        </div>
      )}
    </div>
  );
}

/* ---------- Colorway theme dictionaries for shorifart.com Pages 1-7 ---------- */

const POSTER_THEMES = {
  "sky-wave": {
    bg: "radial-gradient(circle at 50% 44%, #FFFFFF 0%, #EFF7FC 60%, #D9ECF8 100%)",
    topWave: "#006A4E",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #004734 0%, #006A4E 70%, #0D8563 100%)",
    headlineColor: "#005E45",
    numeralColor: "#D72638",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "paddy",
  },
  "bokeh-emerald": {
    bg: "radial-gradient(circle at 30% 25%, #0F7B6C 0%, #024234 52%, #00231B 100%)",
    topWave: "#0B9C88",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #8F1522 0%, #D72638 68%, #B21C2B 100%)",
    headlineColor: "#FFFFFF",
    numeralColor: "#3EF0D4",
    accentPill: "#C6A15B",
    isDark: true,
    stroke: "#01241C",
    motif: "birds",
  },
  "crimson-gold": {
    bg: "radial-gradient(circle at 32% 28%, #C41E30 0%, #7C0D18 52%, #0A2E23 100%)",
    topWave: "#006A4E",
    topRibbon: "#F5C518",
    bottomBar: "linear-gradient(90deg, #004230 0%, #006A4E 72%, #0A7D5E 100%)",
    headlineColor: "#FFFFFF",
    numeralColor: "#F5C518",
    accentPill: "#F5C518",
    isDark: true,
    stroke: "#260508",
    motif: "birds",
  },
  "lime-sun": {
    bg: "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F1FCE8 55%, #C9EEB0 100%)",
    topWave: "#2E8B22",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #00523C 0%, #007A59 100%)",
    headlineColor: "#005E45",
    numeralColor: "#C81E30",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "dove",
  },
  "royal-sky": {
    bg: "radial-gradient(circle at 50% 42%, #FFFFFF 0%, #E7F2FF 55%, #B9DAFA 100%)",
    topWave: "#0E4A8A",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #092F59 0%, #0E4A8A 75%, #175FAF 100%)",
    headlineColor: "#0E4A8A",
    numeralColor: "#D72638",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "dove",
  },
  "orange-sunset": {
    bg: "linear-gradient(180deg, #FF9E1B 0%, #FFD56A 36%, #FFFFFF 56%, #FFFFFF 100%)",
    topWave: "#C81E30",
    topRibbon: "#006A4E",
    bottomBar: "linear-gradient(90deg, #092F59 0%, #0E4A8A 100%)",
    headlineColor: "#C81E30",
    numeralColor: "#006A4E",
    accentPill: "#006A4E",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "birds",
  },
  "forest-watermark": {
    bg: "linear-gradient(148deg, #005E45 0%, #004634 40%, #F4FAF6 40%, #FFFFFF 100%)",
    topWave: "#004634",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #003A2A 0%, #006A4E 100%)",
    headlineColor: "#00523C",
    numeralColor: "#D72638",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "fist-watermark",
  },
  "red-navy-framed": {
    bg: "#FFFFFF",
    topWave: "#0A4C8A",
    topRibbon: "#F5C518",
    bottomBar: "linear-gradient(90deg, #9C1522 0%, #D72638 100%)",
    headlineColor: "#0A4C8A",
    numeralColor: "#D72638",
    accentPill: "#0A4C8A",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "framed",
  },
  "black-gold-protest": {
    bg: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 15%, #121316 15%, #1E2024 72%, #EAB308 72%, #F5C518 100%)",
    topWave: "#121316",
    topRibbon: "#D72638",
    bottomBar: "#121316",
    headlineColor: "#F5C518",
    numeralColor: "#D72638",
    accentPill: "#D72638",
    isDark: true,
    stroke: "#000000",
    motif: "barbed-fist",
  },
  "royal-bars-protest": {
    bg: "linear-gradient(160deg, #0B3A6F 0%, #102542 60%, #F1F5F9 60%, #FFFFFF 100%)",
    topWave: "#0B3A6F",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #0B3A6F 0%, #14549B 100%)",
    headlineColor: "#D72638",
    numeralColor: "#F5C518",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "prison-bars",
  },
  "cream-emerald": {
    bg: "radial-gradient(circle at 50% 45%, #FFFCF2 0%, #F3F9F4 62%, #DCEEE3 100%)",
    topWave: "#006A4E",
    topRibbon: "#D72638",
    bottomBar: "linear-gradient(90deg, #004634 0%, #006A4E 100%)",
    headlineColor: "#005E45",
    numeralColor: "#D72638",
    accentPill: "#D72638",
    isDark: false,
    stroke: "#FFFFFF",
    motif: "balloons",
  },
};

export function ShorifGalleryEngine({
  config,
  values = {},
  subjectPhotoUrl = null,
  senderPhotoUrl = null,
  orgLogoUrl = null,
  leaderPhotos = {},
  customBgUrl = null,
  fontFamily,
  titleScale = 1,
  lineHeight = 1.12,
  letterSpacing = "0px",
  visibility = {},
  imageAdjust = {},
}) {
  const width = config?.canvas?.width || 1080;
  const height = config?.canvas?.height || 1620;
  const showLogo = visibility.showLogo !== false;
  const showLeaderStrip = visibility.showLeaderStrip !== false && config?.hasLeaderStrip !== false;
  const showSubjectPhoto = visibility.showSubjectPhoto !== false && config?.hasSubjectPhoto !== false;
  const showSenderPhoto = visibility.showSenderPhoto !== false;
  const showFooter = visibility.showFooter !== false;
  const showBadge = visibility.showBadge !== false;
  const showOrnaments = visibility.showOrnaments !== false;

  const rootStyle = {
    width: `${width}px`,
    height: `${height}px`,
    position: "relative",
    overflow: "hidden",
    fontFamily,
    display: "flex",
    flexDirection: "column",
  };

  // =========================================================================
  // 1) SA-POSTER (Pages 1–7 portrait festoons/posters with 11 colorways)
  // =========================================================================
  if (config?.layoutEngine === "sa-poster") {
    const t = POSTER_THEMES[config?.themeKey || "sky-wave"] || POSTER_THEMES["sky-wave"];
    const isBlackGold = config?.themeKey === "black-gold-protest";
    const isFramed = config?.themeKey === "red-navy-framed";
    const isConference = Boolean(config?.conferenceDualCircles);
    const isSilhouette = Boolean(config?.silhouettePlaceholder);
    const isTall = height >= 1500;

    return (
      <div className="poster-export-root" style={{ ...rootStyle, background: t.bg }}>
        {customBgUrl && (
          <img src={customBgUrl} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
        )}

        {/* Theme ornaments */}
        {showOrnaments && t.motif === "fist-watermark" && (
          <WatermarkText text={values.watermarkText || "গণতন্ত্র"} width={width} height={height} />
        )}
        {showOrnaments && t.motif === "prison-bars" && <PrisonBarsOverlay width={width} height={height} />}
        {showOrnaments && isFramed && (
          <div style={{ position: "absolute", inset: 24, border: "10px solid #0A4C8A", borderRadius: 16, zIndex: 2, pointerEvents: "none" }} />
        )}

        {showOrnaments && !isBlackGold && !isFramed && t.motif !== "prison-bars" && (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}
            preserveAspectRatio="none"
          >
            <path d={`M0 0 H${width * 0.62} Q${width * 0.34} 170 0 240 Z`} fill={t.topWave} opacity={t.isDark ? 0.55 : 0.92} />
            <path d={`M0 220 Q${width * 0.42} 135 ${width} 0 V46 Q${width * 0.46} 185 0 260 Z`} fill={t.topRibbon} opacity="0.9" />
            <path d={`M0 ${height - 230} Q${width * 0.5} ${height - 150} ${width} ${height - 260} V${height} H0 Z`} fill={t.topWave} opacity="0.16" />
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
            padding: isFramed ? "52px 58px 44px" : isTall ? "40px 50px 38px" : "34px 44px 30px",
          }}
        >
          {/* Top bar: Invocation + Leader strip + Logo */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {values.invocation && (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: isBlackGold ? "#121316" : "#FFFFFF",
                    backgroundColor: isBlackGold ? "transparent" : "rgba(0,0,0,0.34)",
                    padding: "4px 22px",
                    borderRadius: 999,
                  }}
                >
                  {values.invocation}
                </span>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              {showLeaderStrip ? (
                <MiniStrip
                  leaderPhotos={leaderPhotos}
                  size={isTall ? 80 : 70}
                  border={isBlackGold ? "#111111" : "#FFFFFF"}
                  rounded={config?.themeKey === "royal-sky" || config?.themeKey === "bokeh-emerald"}
                  count={3}
                />
              ) : (
                <div />
              )}

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {showOrnaments && t.motif === "paddy" && <PaddyAccentSvg size={64} color="#C6A15B" />}
                {showOrnaments && t.motif === "dove" && <DoveSvg size={82} color="#FFFFFF" />}
                {showOrnaments && t.motif === "balloons" && <BalloonsSvg size={88} />}
                {showOrnaments && (t.motif === "fist-watermark" || t.motif === "barbed-fist") && (
                  <ProtestFistBadgeSvg size={82} />
                )}
                {showLogo && <LogoCircle url={orgLogoUrl} size={isTall ? 84 : 74} borderColor={t.accentPill} />}
              </div>
            </div>
          </div>

          {/* Center headline & giant numeral */}
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: isTall ? 14 : 10 }}>
            {showOrnaments && t.motif === "birds" && (
              <div style={{ marginBottom: -8 }}>
                <FlyingBirdsSvg width={175} color={t.isDark ? "#FFFFFF" : "#1B2E26"} opacity={t.isDark ? 0.6 : 0.45} />
              </div>
            )}

            {values.organizationName && (
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: t.isDark ? "#F7DF8D" : t.topWave,
                  backgroundColor: t.isDark ? "rgba(0,0,0,0.28)" : "rgba(255,255,255,0.85)",
                  padding: "4px 22px",
                  borderRadius: 999,
                }}
              >
                {values.organizationName}
              </div>
            )}

            {showBadge && (values.milestoneNumber || values.dateText || values.badgeText) && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
                {values.milestoneNumber && (
                  <span
                    style={{
                      fontSize: isTall ? 128 : 98,
                      fontWeight: 800,
                      lineHeight: 0.88,
                      color: t.numeralColor,
                      textShadow: strokeShadow(t.stroke, 6),
                    }}
                  >
                    {values.milestoneNumber}
                  </span>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                  {values.badgeText && (
                    <span
                      style={{
                        backgroundColor: t.accentPill,
                        color: t.accentPill === "#F5C518" || t.accentPill === "#C6A15B" ? "#1A1407" : "#FFFFFF",
                        padding: "8px 24px",
                        borderRadius: 12,
                        fontSize: isTall ? 26 : 22,
                        fontWeight: 800,
                        transform: "rotate(-2deg)",
                        boxShadow: "0 8px 18px rgba(0,0,0,0.22)",
                      }}
                    >
                      {values.badgeText}
                    </span>
                  )}
                  {values.dateText && (
                    <span
                      style={{
                        backgroundColor: t.isDark ? "rgba(255,255,255,0.16)" : "#FFFFFF",
                        color: t.isDark ? "#FFFFFF" : t.topRibbon,
                        border: `2px solid ${t.isDark ? "#F5C518" : t.topRibbon}`,
                        padding: "4px 18px",
                        borderRadius: 999,
                        fontSize: 20,
                        fontWeight: 800,
                      }}
                    >
                      {values.dateText}
                    </span>
                  )}
                </div>
              </div>
            )}

            <h1
              style={{
                fontSize: Math.round((config?.font?.titleSize || (isTall ? 78 : 66)) * titleScale),
                fontWeight: 800,
                lineHeight,
                letterSpacing,
                margin: 0,
                color: t.headlineColor,
                textShadow: strokeShadow(t.stroke, 5),
                maxWidth: 940,
              }}
            >
              {values.headline || config?.defaults?.headline}
            </h1>

            {showOrnaments && t.motif === "barbed-fist" && <BarbedChainSvg width={520} />}

            {values.subheadline && (
              <div
                style={{
                  backgroundColor: config?.themeKey === "royal-bars-protest" ? "#0B3A6F" : t.topWave,
                  color: "#FFFFFF",
                  padding: "8px 28px",
                  borderRadius: 999,
                  fontSize: isTall ? 27 : 23,
                  fontWeight: 700,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.22)",
                }}
              >
                {values.subheadline}
              </div>
            )}
          </div>

          {/* Conference Dual Guest Circles (Page 3 Card 1) */}
          {isConference && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 42 }}>
              <PortraitSlot src={leaderPhotos.leader2} fallback="অতিথি ১" width={160} height={160} circle borderColor="#F5C518" borderWidth={5} />
              {showSubjectPhoto && (
                <PortraitSlot
                  src={subjectPhotoUrl || senderPhotoUrl}
                  fallback="প্রধান ছবি"
                  width={isTall ? 290 : 250}
                  height={isTall ? 320 : 270}
                  borderColor={t.topWave}
                  borderWidth={6}
                  adjust={imageAdjust.subject}
                />
              )}
              <PortraitSlot src={leaderPhotos.leader3} fallback="অতিথি ২" width={160} height={160} circle borderColor="#F5C518" borderWidth={5} />
            </div>
          )}

          {/* Standard lower hero: Message + Sponsor cutout */}
          {!isConference && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: showSubjectPhoto ? "1.12fr 0.88fr" : "1fr",
                gap: 22,
                alignItems: "end",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 10 }}>
                {values.message && (
                  <p
                    style={{
                      fontSize: isTall ? 24 : 21,
                      lineHeight: 1.48,
                      fontWeight: 600,
                      margin: 0,
                      color: isBlackGold ? "#141618" : t.isDark ? "#FFFFFF" : "#1B2622",
                      backgroundColor: isBlackGold
                        ? "rgba(255,255,255,0.86)"
                        : t.isDark
                        ? "rgba(0,0,0,0.34)"
                        : "rgba(255,255,255,0.9)",
                      padding: "16px 20px",
                      borderRadius: 16,
                      borderLeft: `6px solid ${t.accentPill}`,
                    }}
                  >
                    {values.message}
                  </p>
                )}
                {values.venue && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      backgroundColor: t.topRibbon,
                      color: "#FFFFFF",
                      padding: "8px 18px",
                      borderRadius: 10,
                      fontSize: 20,
                      fontWeight: 700,
                    }}
                  >
                    স্থান: {values.venue}
                  </div>
                )}
              </div>

              {showSubjectPhoto && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <PortraitSlot
                    src={subjectPhotoUrl || senderPhotoUrl}
                    fallback={isSilhouette ? "আপনার ছবি বসান" : "শুভেচ্ছাকারীর ছবি"}
                    width={isTall ? 350 : 300}
                    height={isTall ? 400 : 330}
                    circle={config?.themeKey === "royal-bars-protest"}
                    borderColor={config?.themeKey === "royal-bars-protest" ? "#D72638" : "#F5C518"}
                    borderWidth={7}
                    silhouetteRed={isSilhouette && !subjectPhotoUrl && !senderPhotoUrl}
                    adjust={subjectPhotoUrl ? imageAdjust.subject : imageAdjust.sender}
                  />
                </div>
              )}
            </div>
          )}

          {/* Solid angled bottom nameplate bar */}
          {showFooter && (
            <div
              style={{
                background: t.bottomBar,
                borderRadius: 18,
                padding: "16px 28px",
                borderTop: `5px solid ${t.accentPill === "#F5C518" ? "#F5C518" : "#C6A15B"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
                color: "#FFFFFF",
                boxShadow: "0 12px 26px rgba(0,0,0,0.28)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
                {showSenderPhoto && senderPhotoUrl && subjectPhotoUrl && (
                  <div style={{ width: 70, height: 70, borderRadius: "50%", overflow: "hidden", border: "3px solid #F5C518", flexShrink: 0 }}>
                    <img src={senderPhotoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 16, color: "#F7DF8D", fontWeight: 700 }}>{values.footerLabel || "শুভেচ্ছান্তেঃ"}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.15 }}>
                    {values.senderName || values.organizationName}
                  </div>
                  <div style={{ fontSize: 20, color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>
                    {[values.senderDesignation, values.committeeName, values.locationText].filter(Boolean).join(" • ")}
                  </div>
                </div>
              </div>
              {values.senderMobile && (
                <div style={{ backgroundColor: "#F5C518", color: "#1A1407", padding: "8px 18px", borderRadius: 10, fontSize: 19, fontWeight: 800, whiteSpace: "nowrap" }}>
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
  // 2) SA-WIDE-BANNER (Pages 1–6 Street Banners: dual hero, guest list, dua mahfil, rally)
  // =========================================================================
  if (config?.layoutEngine === "sa-wide-banner") {
    const key = config?.themeKey || "sky-dual";
    const styles = {
      "sky-dual": {
        bg: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EDF6FC 62%, #D4E9F7 100%)",
        left: "#006A4E",
        right: "#D72638",
        bottom: "#004D38",
        headline: "#005E45",
        dark: false,
      },
      "crimson-gold-homecoming": {
        bg: "radial-gradient(circle at 38% 36%, #C41E30 0%, #7A0D18 52%, #073024 100%)",
        left: "#004D38",
        right: "#9E1624",
        bottom: "#003B2A",
        headline: "#FFFFFF",
        dark: true,
      },
      "sunburst-balloons": {
        bg: "radial-gradient(circle at 50% 45%, #FFF9C4 0%, #FDE047 38%, #15803D 100%)",
        left: "#005E45",
        right: "#C81E30",
        bottom: "#0A3A2C",
        headline: "#0B3A2C",
        dark: false,
      },
      "guests-list": {
        bg: "radial-gradient(circle at 40% 50%, #FFFFFF 0%, #EAF4FB 65%, #D5E8F7 100%)",
        left: "#005E45",
        right: "#0A4C8A",
        bottom: "#004734",
        headline: "#005E45",
        dark: false,
      },
      "fiery-mint": {
        bg: "linear-gradient(108deg, #C81E30 0%, #EA580C 32%, #ECFDF5 32.5%, #FFFFFF 100%)",
        left: "#8F1522",
        right: "#006A4E",
        bottom: "#00523C",
        headline: "#005E45",
        dark: false,
      },
      "sunset-dua": {
        bg: "linear-gradient(112deg, #005E45 0%, #005E45 19%, #EA580C 19.5%, #FDE68A 55%, #FFFFFF 100%)",
        left: "#004734",
        right: "#B91C1C",
        bottom: "#7C2D12",
        headline: "#9A1B27",
        dark: false,
      },
      "wheat-gold": {
        bg: "radial-gradient(circle at 48% 50%, #FEF9C3 0%, #F59E0B 62%, #78350F 100%)",
        left: "#0B4A38",
        right: "#0E4A8A",
        bottom: "#0E3359",
        headline: "#FFFFFF",
        dark: true,
      },
      "bikkhov-white": {
        bg: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F8FAFC 65%, #FEE2E2 100%)",
        left: "#D72638",
        right: "#006A4E",
        bottom: "#0E3D7A",
        headline: "#C81E30",
        dark: false,
      },
    }[key] || {
      bg: "#FFFFFF",
      left: "#006A4E",
      right: "#D72638",
      bottom: "#004734",
      headline: "#005E45",
      dark: false,
    };

    const guestLines = String(values.specialGuests || "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const hasGuestPanel = key === "guests-list" || guestLines.length >= 2;

    return (
      <div className="poster-export-root" style={{ ...rootStyle, background: styles.bg }}>
        {showOrnaments && key === "wheat-gold" && (
          <div style={{ position: "absolute", top: 18, right: 260, zIndex: 2 }}>
            <FlyingBirdsSvg width={190} color="#FFFFFF" opacity={0.55} />
          </div>
        )}
        {showOrnaments && (
          <div style={{ position: "absolute", bottom: 78, left: 0, right: 0, height: 6, backgroundColor: "#F5C518", zIndex: 3 }} />
        )}

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", zIndex: 5 }}>
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: hasGuestPanel ? "250px 1fr 310px" : "260px 1fr 250px",
              gap: 24,
              alignItems: "center",
              padding: "18px 34px 12px",
            }}
          >
            {/* Left anchor */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {showLogo && <LogoCircle url={orgLogoUrl} size={68} borderColor="#F5C518" />}
                {showOrnaments && key === "sunburst-balloons" && <BalloonsSvg size={64} />}
              </div>
              {showLeaderStrip && <MiniStrip leaderPhotos={leaderPhotos} size={66} count={3} />}
              {showSubjectPhoto && key === "sky-dual" && (
                <div style={{ fontSize: 16, fontWeight: 700, color: "#005E45", backgroundColor: "rgba(255,255,255,0.85)", padding: "3px 12px", borderRadius: 8 }}>
                  {values.slogan}
                </div>
              )}
            </div>

            {/* Center headline */}
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
                {values.milestoneNumber && (
                  <span style={{ fontSize: 56, fontWeight: 800, color: "#D72638", lineHeight: 0.9, textShadow: strokeShadow("#FFFFFF", 4) }}>
                    {values.milestoneNumber}
                  </span>
                )}
                {showBadge && values.badgeText && (
                  <span style={{ backgroundColor: styles.right, color: "#FFFFFF", padding: "5px 20px", borderRadius: 999, fontSize: 20, fontWeight: 800 }}>
                    {values.badgeText}
                  </span>
                )}
                {values.dateText && (
                  <span style={{ backgroundColor: styles.left, color: "#F7DF8D", padding: "5px 18px", borderRadius: 999, fontSize: 19, fontWeight: 700 }}>
                    {values.dateText}
                  </span>
                )}
              </div>

              <h1
                style={{
                  fontSize: Math.round((config?.font?.titleSize || 66) * titleScale),
                  fontWeight: 800,
                  lineHeight: 1.08,
                  margin: 0,
                  color: styles.headline,
                  textShadow: strokeShadow(styles.dark ? "#1B0609" : "#FFFFFF", 4),
                }}
              >
                {values.headline || config?.defaults?.headline}
              </h1>

              {values.subheadline && (
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: styles.dark ? "#F5C518" : "#C81E30",
                    textShadow: strokeShadow(styles.dark ? "#000000" : "#FFFFFF", 2),
                  }}
                >
                  {values.subheadline}
                </div>
              )}

              {(values.chiefGuest || values.venue) && (
                <div style={{ fontSize: 18, fontWeight: 700, color: "#1B2622", backgroundColor: "rgba(255,255,255,0.92)", padding: "5px 18px", borderRadius: 8, border: "1.5px solid rgba(0,0,0,0.08)" }}>
                  {values.chiefGuest && <span>প্রধান অতিথি: <strong>{values.chiefGuest}</strong></span>}
                  {values.venue && <span> • স্থান: <strong>{values.venue}</strong></span>}
                </div>
              )}
            </div>

            {/* Right panel: Guest list OR Hero portrait */}
            {hasGuestPanel ? (
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.95)",
                  borderRadius: 14,
                  border: `2.5px solid ${styles.left}`,
                  padding: "14px 18px",
                  color: "#1B2622",
                  boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 800, color: styles.right, borderBottom: "2px solid #E2E8F0", paddingBottom: 4, marginBottom: 8 }}>
                  সম্মানিত অতিথিবৃন্দ
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {guestLines.slice(0, 6).map((g, i) => (
                    <div key={i} style={{ fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: i % 2 === 0 ? styles.left : styles.right, flexShrink: 0 }} />
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                {showSubjectPhoto ? (
                  <PortraitSlot
                    src={subjectPhotoUrl || senderPhotoUrl}
                    fallback="আয়োজকের ছবি"
                    width={220}
                    height={280}
                    borderColor="#F5C518"
                    borderWidth={5}
                    adjust={subjectPhotoUrl ? imageAdjust.subject : imageAdjust.sender}
                  />
                ) : (
                  <DoveSvg size={108} color="#FFFFFF" />
                )}
              </div>
            )}
          </div>

          {/* Full-width bottom strip */}
          {showFooter && (
            <div
              style={{
                height: 78,
                backgroundColor: styles.bottom,
                padding: "0 36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                color: "#FFFFFF",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                <span style={{ backgroundColor: "#D72638", padding: "5px 14px", borderRadius: 8, fontSize: 18, fontWeight: 800 }}>
                  {values.footerLabel || "আয়োজনেঃ"}
                </span>
                <span style={{ fontSize: 26, fontWeight: 800, color: "#F7DF8D", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {values.organizationName}
                </span>
                {(values.senderName || values.committeeName) && (
                  <span style={{ fontSize: 19, color: "rgba(255,255,255,0.92)", whiteSpace: "nowrap" }}>
                    • {[values.senderName, values.committeeName].filter(Boolean).join(", ")}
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
  // 3) SA-GATE-COMPOSITE (Page 5 Cards 5 & 9: 18x3 ft Lintel + Two 10x3 ft Pillars)
  // =========================================================================
  if (config?.layoutEngine === "sa-gate-composite") {
    const isGold = config?.themeKey === "gold-arch";
    const primary = isGold ? "#0E4A8A" : "#006A4E";
    const accent = "#F5C518";
    const secondary = "#D72638";

    const renderPillar = (side) => (
      <div
        style={{
          width: 300,
          height: 600,
          background: isGold
            ? "linear-gradient(180deg, #FEF9C3 0%, #FFFFFF 55%, #E7F2FF 100%)"
            : "linear-gradient(180deg, #E7F5EE 0%, #FFFFFF 55%, #FDE8E8 100%)",
          border: `5px solid ${primary}`,
          borderRadius: 18,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 16,
          boxShadow: "0 14px 28px rgba(0,0,0,0.22)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <MiniStrip leaderPhotos={leaderPhotos} size={62} border={primary} count={2} />
          <span style={{ backgroundColor: secondary, color: "#FFFFFF", padding: "3px 14px", borderRadius: 999, fontSize: 15, fontWeight: 800 }}>
            {values.dateText}
          </span>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72, fontWeight: 800, color: secondary, lineHeight: 0.9, textShadow: strokeShadow("#FFFFFF", 4) }}>
            {values.milestoneNumber || "৪৮"}
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: primary, marginTop: 4 }}>{values.badgeText || "প্রতিষ্ঠাবার্ষিকী"}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <PortraitSlot
            src={side === "left" ? subjectPhotoUrl || senderPhotoUrl : senderPhotoUrl || subjectPhotoUrl}
            fallback="ছবি"
            width={150}
            height={165}
            borderColor={accent}
            borderWidth={4}
          />
          <div style={{ width: "100%", backgroundColor: primary, color: "#FFFFFF", padding: "8px 10px", borderRadius: 10, textAlign: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#F7DF8D", lineHeight: 1.15 }}>
              {values.senderName || values.organizationName}
            </div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>{values.committeeName || "স্বাগতম"}</div>
          </div>
        </div>
      </div>
    );

    return (
      <div
        className="poster-export-root"
        style={{
          ...rootStyle,
          background: "#E8ECF0",
          padding: 36,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top 18x3 ft Gate Lintel Banner */}
        <div
          style={{
            width: "100%",
            height: 270,
            background: isGold
              ? "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FEF3C7 62%, #1D4ED8 100%)"
              : "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #E7F5EE 65%, #006A4E 100%)",
            border: `6px solid ${primary}`,
            borderRadius: 20,
            padding: "20px 36px",
            display: "grid",
            gridTemplateColumns: "230px 1fr 230px",
            alignItems: "center",
            gap: 20,
            boxShadow: "0 16px 32px rgba(0,0,0,0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {showLogo && <LogoCircle url={orgLogoUrl} size={82} borderColor={accent} />}
            <DoveSvg size={82} color="#FFFFFF" />
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: secondary }}>{values.organizationName}</div>
            <h1 style={{ fontSize: Math.round((config?.font?.titleSize || 58) * titleScale), fontWeight: 800, color: primary, lineHeight: 1.08, margin: "6px 0", textShadow: strokeShadow("#FFFFFF", 4) }}>
              {values.headline || config?.defaults?.headline}
            </h1>
            <div style={{ display: "inline-flex", gap: 12, alignItems: "center", backgroundColor: primary, color: "#F7DF8D", padding: "5px 22px", borderRadius: 999, fontSize: 21, fontWeight: 800 }}>
              <span>{values.badgeText}</span>
              <span>•</span>
              <span>{values.dateText}</span>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <MiniStrip leaderPhotos={leaderPhotos} size={66} border={primary} count={3} />
          </div>
        </div>

        {/* Twin 10x3 ft Side Pillar Festoons */}
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 80px" }}>
          {renderPillar("left")}
          <div style={{ textAlign: "center", color: "#475569", padding: "24px 36px", border: "3px dashed #94A3B8", borderRadius: 20, backgroundColor: "rgba(255,255,255,0.6)" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: primary }}>গেইট / তোরণ প্রবেশপথ</div>
            <div style={{ fontSize: 19, marginTop: 6 }}>উপরের লিন্টেল: ১৮×৩ ফুট অনুপাত</div>
            <div style={{ fontSize: 19 }}>দুই পাশের পিলার: ১০×৩ ফুট অনুপাত</div>
            {values.venue && <div style={{ fontSize: 20, fontWeight: 700, color: secondary, marginTop: 10 }}>স্থান: {values.venue}</div>}
          </div>
          {renderPillar("right")}
        </div>
      </div>
    );
  }

  return null;
}
