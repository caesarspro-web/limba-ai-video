import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { theme, looks } from "../lib/theme";
import { Portrait } from "../components/Portrait";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 5 — rapid transformations of the SAME person into look after look.
export const RapidLooksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 2, 26);

  const card = spring({ frame, fps, config: { damping: 18, stiffness: 100 } });

  // Cycle a new look every ~11 frames (~0.37s).
  const set = looks.filter((l) => !l.reel);
  const hold = 11;
  const idx = Math.floor(frame / hold) % set.length;
  const look = set[idx];
  // Flash on each swap.
  const local = frame % hold;
  const flash = interpolate(local, [0, 2, hold], [0.55, 0, 0], {
    extrapolateRight: "clamp",
  });
  const punch = interpolate(local, [0, 3], [1.04, 1], { extrapolateRight: "clamp" });

  const w = vertical ? 560 : 460;
  const h = w * 1.4;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div
        style={{
          textAlign: "center",
          marginBottom: 40,
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: vertical ? 56 : 60,
            color: theme.colors.text,
          }}
        >
          Dozens of looks.{" "}
          <span
            style={{
              background: theme.brandGradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Same you.
          </span>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          width: w,
          height: h,
          transform: `scale(${interpolate(card, [0, 1], [0.9, 1]) * punch})`,
          opacity: card,
        }}
      >
        <Portrait g={look.g} emoji={look.emoji} label={look.name} seed={idx + 1} radius={30} />
        {/* white flash on swap */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 30,
            background: "#fff",
            opacity: flash,
            mixBlendMode: "overlay",
          }}
        />
        {/* face-lock chip */}
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            padding: "7px 14px",
            borderRadius: 999,
            background: "rgba(0,0,0,0.5)",
            border: `1px solid ${theme.colors.cardBorder}`,
            fontFamily: theme.fonts.body,
            fontWeight: 600,
            fontSize: 18,
            color: theme.colors.good,
          }}
        >
          ✓ Same face
        </div>
      </div>

      {/* progress dots */}
      <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
        {set.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === idx ? 26 : 9,
              height: 9,
              borderRadius: 999,
              background: i === idx ? theme.brandGradient : "rgba(255,255,255,0.22)",
              transition: "width 0.2s",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
