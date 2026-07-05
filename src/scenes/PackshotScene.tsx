import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { theme, looks } from "../lib/theme";
import { Logo } from "../components/Logo";
import { Phone } from "../components/Phone";
import { Portrait } from "../components/Portrait";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 7 — final packshot: logo, app name, phone with a result and floating
// looks, tagline and the App Store call-to-action.
export const PackshotScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const glow = spring({ frame, fps, config: { damping: 200 } });
  const phoneS = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 90, mass: 1 } });
  const tagline = riseIn(frame, fps, 28, 24);
  const cta = riseIn(frame, fps, 40, 22);

  const btnPulse = 1 + Math.sin(frame / 12) * 0.02;
  const shine = interpolate((frame % 90) / 90, [0, 1], [-120, 240]);

  // Floating result cards around the phone.
  const floaters = [
    { l: looks[1], x: vertical ? -300 : -430, y: -210, r: -10, d: 10 },
    { l: looks[3], x: vertical ? 300 : 430, y: -150, r: 9, d: 16 },
    { l: looks[0], x: vertical ? -320 : -470, y: 190, r: 8, d: 22 },
    { l: looks[4], x: vertical ? 320 : 470, y: 210, r: -8, d: 28 },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: theme.colors.magenta,
          filter: "blur(170px)",
          opacity: glow * 0.4,
        }}
      />

      {/* floating look cards */}
      {floaters.map((f, i) => {
        const s = spring({ frame: frame - 10 - i * 4, fps, config: { damping: 15, stiffness: 120 } });
        const float = Math.sin(frame / 26 + i) * 8;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: vertical ? 150 : 165,
              height: (vertical ? 150 : 165) * 1.4,
              transform: `translate(${f.x}px, ${f.y + float}px) rotate(${f.r}deg) scale(${s})`,
              opacity: s * 0.96,
              zIndex: 1,
            }}
          >
            <Portrait g={f.l.g} emoji={f.l.emoji} reel={f.l.reel} radius={18} seed={i + 2} />
          </div>
        );
      })}

      {/* center phone */}
      <div
        style={{
          transform: `translateY(${interpolate(phoneS, [0, 1], [60, 0])}px) scale(${interpolate(
            phoneS,
            [0, 1],
            [0.9, 1],
          )})`,
          opacity: phoneS,
          zIndex: 2,
        }}
      >
        <Phone width={vertical ? 300 : 300}>
          <div style={{ height: "100%" }}>
            <Portrait g={looks[2].g} emoji="🧑" label="Cinematic" radius={0} seed={5} />
          </div>
        </Phone>
      </div>

      {/* logo + name */}
      <div style={{ marginTop: vertical ? 40 : 34, zIndex: 3 }}>
        <Logo size={vertical ? 104 : 116} delay={2} />
      </div>

      {/* tagline */}
      <div
        style={{
          marginTop: 18,
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: vertical ? 40 : 44,
          color: theme.colors.text,
          textAlign: "center",
          opacity: tagline.opacity,
          transform: `translateY(${tagline.translateY}px)`,
          zIndex: 3,
        }}
      >
        One selfie.{" "}
        <span
          style={{
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Endless looks.
        </span>
      </div>

      {/* App Store CTA */}
      <div
        style={{
          marginTop: 30,
          opacity: cta.opacity,
          transform: `translateY(${cta.translateY}px) scale(${btnPulse})`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "20px 44px",
          borderRadius: 999,
          background: "#000",
          border: "1px solid rgba(255,255,255,0.18)",
          fontFamily: theme.fonts.heading,
          fontWeight: 600,
          fontSize: 28,
          color: "#fff",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
          zIndex: 3,
        }}
      >
        <span style={{ fontSize: 36, lineHeight: 1 }}></span>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1, textAlign: "left" }}>
          <span style={{ fontSize: 15, fontWeight: 500, color: theme.colors.textDim }}>
            Download on the
          </span>
          <span style={{ fontSize: 28, fontWeight: 700 }}>App Store</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: shine,
            width: 90,
            height: "100%",
            background:
              "linear-gradient(100deg, transparent, rgba(255,255,255,0.35), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
