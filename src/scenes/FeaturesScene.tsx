import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { theme, tools } from "../lib/theme";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene — the real Limba "AI Tools": one-tap editing powers in a grid.
export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 4, 34);

  const cols = vertical ? 2 : 3;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: vertical ? "0 60px" : 0,
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: vertical ? 50 : 60,
          color: theme.colors.text,
          textAlign: "center",
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
          marginBottom: vertical ? 44 : 56,
        }}
      >
        Powerful{" "}
        <span
          style={{
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          one-tap
        </span>{" "}
        AI tools
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: vertical ? 20 : 26,
          width: vertical ? 940 : 1320,
        }}
      >
        {tools.map((f, i) => {
          const s = spring({
            frame: frame - 18 - i * 6,
            fps,
            config: { damping: 16, stiffness: 130, mass: 0.8 },
          });
          const float = Math.sin(frame / 30 + i) * 4;
          return (
            <div
              key={f.title}
              style={{
                padding: vertical ? 26 : 30,
                borderRadius: 24,
                background: theme.colors.card,
                border: `1px solid ${theme.colors.cardBorder}`,
                backdropFilter: "blur(10px)",
                boxShadow: "0 18px 44px rgba(0,0,0,0.32)",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [46, float])}px) scale(${interpolate(
                  s,
                  [0, 1],
                  [0.9, 1],
                )})`,
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 16,
                  background: theme.brandGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  boxShadow: "0 10px 24px rgba(255,45,120,0.4)",
                  marginBottom: 18,
                }}
              >
                {f.icon}
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.heading,
                  fontWeight: 600,
                  fontSize: vertical ? 26 : 28,
                  color: theme.colors.text,
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: 400,
                  fontSize: vertical ? 19 : 21,
                  color: theme.colors.textDim,
                  marginTop: 8,
                  lineHeight: 1.45,
                }}
              >
                {f.body}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
