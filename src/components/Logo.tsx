import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../lib/theme";

// The limba.ai wordmark with an animated speech-bubble "leaf" glyph.
// The glyph nods to language (speech bubble) + growth/learning (leaf).
export const Logo: React.FC<{
  size?: number;
  delay?: number;
  showDomain?: boolean;
}> = ({ size = 120, delay = 0, showDomain = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const draw = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, stiffness: 80 },
  });
  const pop = spring({
    frame: frame - delay - 6,
    fps,
    config: { damping: 10, stiffness: 140, mass: 0.6 },
  });
  const dash = 300;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
      <div
        style={{
          transform: `scale(${0.6 + pop * 0.4})`,
          filter: "drop-shadow(0 12px 30px rgba(106,92,255,0.5))",
        }}
      >
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor={theme.colors.brandA} />
              <stop offset="50%" stopColor={theme.colors.brandB} />
              <stop offset="100%" stopColor={theme.colors.brandC} />
            </linearGradient>
          </defs>
          {/* Rounded speech bubble */}
          <path
            d="M50 10 C24 10 12 26 12 45 C12 64 24 78 44 80 L44 90 L60 79 C78 74 88 61 88 45 C88 26 76 10 50 10 Z"
            fill="url(#lg)"
            opacity={interpolate(pop, [0, 1], [0, 1])}
          />
          {/* Leaf / language spark stroke inside */}
          <path
            d="M34 52 C40 34 56 30 68 34 C64 52 50 60 34 52 Z"
            stroke="white"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={dash}
            strokeDashoffset={dash - draw * dash}
          />
          <line
            x1="34"
            y1="52"
            x2="60"
            y2="40"
            stroke="white"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeDasharray={40}
            strokeDashoffset={40 - draw * 40}
          />
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: size * 0.72,
            color: theme.colors.text,
            letterSpacing: -size * 0.01,
            opacity: interpolate(pop, [0, 1], [0, 1]),
          }}
        >
          limba
          <span
            style={{
              background: theme.brandGradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            .ai
          </span>
        </div>
        {showDomain && (
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 500,
              fontSize: size * 0.16,
              color: theme.colors.textDim,
              letterSpacing: size * 0.02,
              marginTop: size * 0.08,
              opacity: interpolate(draw, [0.4, 1], [0, 1]),
            }}
          >
            SPEAK THE WORLD
          </div>
        )}
      </div>
    </div>
  );
};
