import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../lib/theme";

// The Limba wordmark: a full-spectrum swirl ring + "Limba" in white.
export const Logo: React.FC<{
  size?: number;
  delay?: number;
  showDomain?: boolean;
}> = ({ size = 120, delay = 0, showDomain = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.6 },
  });
  const spin = interpolate(pop, [0, 1], [-140, 0]); // swirl eases into place
  const ring = size; // mark diameter equals cap height-ish

  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.22 }}>
      {/* Swirl ring */}
      <div
        style={{
          width: ring,
          height: ring,
          borderRadius: "50%",
          background: theme.swirl,
          transform: `scale(${0.5 + pop * 0.5}) rotate(${spin}deg)`,
          position: "relative",
          filter: "drop-shadow(0 8px 26px rgba(255,45,120,0.55))",
          opacity: interpolate(pop, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {/* Inner hole to make it a ring */}
        <div
          style={{
            position: "absolute",
            inset: ring * 0.2,
            borderRadius: "50%",
            background: theme.colors.bg0,
          }}
        />
        {/* Center dot */}
        <div
          style={{
            position: "absolute",
            inset: ring * 0.37,
            borderRadius: "50%",
            background: theme.swirl,
          }}
        />
        {/* Gloss */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background:
              "linear-gradient(150deg, rgba(255,255,255,0.35), transparent 45%)",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: size * 0.82,
            color: theme.colors.text,
            letterSpacing: -size * 0.005,
            opacity: interpolate(pop, [0.2, 1], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateX(${interpolate(pop, [0, 1], [-14, 0])}px)`,
          }}
        >
          Limba
        </div>
        {showDomain && (
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 600,
              fontSize: size * 0.15,
              color: theme.colors.textDim,
              letterSpacing: size * 0.03,
              marginTop: size * 0.09,
              textTransform: "uppercase",
              opacity: interpolate(pop, [0.6, 1], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            AI Photo Studio
          </div>
        )}
      </div>
    </div>
  );
};
