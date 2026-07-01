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
import { useLayout } from "../lib/layout";

const stats = [
  { value: 50, suffix: "+", label: "Languages" },
  { value: 2, suffix: "M+", label: "Learners" },
  { value: 4.9, suffix: "★", label: "App rating", decimals: 1 },
  { value: 15, suffix: "min", label: "A day is enough" },
];

const Counter: React.FC<{
  target: number;
  suffix: string;
  decimals?: number;
  delay: number;
}> = ({ target, suffix, decimals = 0, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200, stiffness: 60 },
  });
  const val = interpolate(s, [0, 1], [0, target]);
  return (
    <span>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// Scene 5 — social proof: big animated counters.
export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 4, 30);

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
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: theme.colors.brandC,
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
          marginBottom: 20,
        }}
      >
        Loved by learners worldwide
      </div>

      <div
        style={{
          display: vertical ? "grid" : "flex",
          gridTemplateColumns: vertical ? "repeat(2, 1fr)" : undefined,
          gap: vertical ? 28 : 40,
          marginTop: 30,
          width: vertical ? 940 : undefined,
        }}
      >
        {stats.map((st, i) => {
          const s = spring({
            frame: frame - 16 - i * 6,
            fps,
            config: { damping: 15, stiffness: 120, mass: 0.8 },
          });
          return (
            <div
              key={st.label}
              style={{
                width: vertical ? "auto" : 300,
                padding: "44px 20px",
                borderRadius: 28,
                background: theme.colors.card,
                border: `1px solid ${theme.colors.cardBorder}`,
                textAlign: "center",
                backdropFilter: "blur(10px)",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px) scale(${interpolate(
                  s,
                  [0, 1],
                  [0.85, 1],
                )})`,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.heading,
                  fontWeight: 800,
                  fontSize: 76,
                  background: theme.brandGradient,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  lineHeight: 1,
                }}
              >
                <Counter
                  target={st.value}
                  suffix={st.suffix}
                  decimals={st.decimals}
                  delay={16 + i * 6}
                />
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: 500,
                  fontSize: 24,
                  color: theme.colors.textDim,
                  marginTop: 14,
                }}
              >
                {st.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
