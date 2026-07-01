import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { theme } from "../lib/theme";
import { riseIn } from "../lib/anim";

const features = [
  {
    icon: "🎙️",
    title: "Speak & be heard",
    body: "Real-time pronunciation feedback on every word you say.",
  },
  {
    icon: "🧠",
    title: "Adaptive lessons",
    body: "AI builds a path around your goals, level, and interests.",
  },
  {
    icon: "⚡",
    title: "Instant corrections",
    body: "Fix mistakes the moment you make them — no waiting.",
  },
  {
    icon: "🔥",
    title: "Daily streaks",
    body: "Bite-sized sessions that keep you coming back.",
  },
];

// Scene 4 — feature cards stagger in on a grid.
export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const heading = riseIn(frame, fps, 4, 34);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: 60,
          color: theme.colors.text,
          textAlign: "center",
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
          marginBottom: 60,
        }}
      >
        Everything you need to{" "}
        <span
          style={{
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          become fluent
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 28,
          width: 1180,
        }}
      >
        {features.map((f, i) => {
          const s = spring({
            frame: frame - 20 - i * 8,
            fps,
            config: { damping: 16, stiffness: 130, mass: 0.8 },
          });
          const float = Math.sin(frame / 30 + i) * 5;
          return (
            <div
              key={f.title}
              style={{
                display: "flex",
                gap: 24,
                alignItems: "flex-start",
                padding: 34,
                borderRadius: 26,
                background: theme.colors.card,
                border: `1px solid ${theme.colors.cardBorder}`,
                backdropFilter: "blur(10px)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [50, float])}px) scale(${interpolate(
                  s,
                  [0, 1],
                  [0.9, 1],
                )})`,
              }}
            >
              <div
                style={{
                  width: 74,
                  height: 74,
                  flexShrink: 0,
                  borderRadius: 20,
                  background: theme.brandGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  boxShadow: "0 10px 26px rgba(106,92,255,0.45)",
                }}
              >
                {f.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.heading,
                    fontWeight: 600,
                    fontSize: 30,
                    color: theme.colors.text,
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontFamily: theme.fonts.body,
                    fontWeight: 400,
                    fontSize: 22,
                    color: theme.colors.textDim,
                    marginTop: 8,
                    lineHeight: 1.45,
                  }}
                >
                  {f.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
