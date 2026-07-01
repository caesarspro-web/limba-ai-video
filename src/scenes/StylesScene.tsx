import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { theme, styles } from "../lib/theme";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// A single "generated look" tile: gradient portrait stand-in + style label.
const Tile: React.FC<{
  s: (typeof styles)[number];
  i: number;
  cols: number;
}> = ({ s, i, cols }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({
    frame: frame - 18 - i * 5,
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.8 },
  });
  const float = Math.sin(frame / 34 + i) * 5;
  // Slight height variation for a masonry feel.
  const tall = i % 3 === 0;
  return (
    <div
      style={{
        aspectRatio: tall ? "3 / 4.4" : "3 / 4",
        borderRadius: 22,
        background: `linear-gradient(160deg, ${s.g[0]}, ${s.g[1]})`,
        border: `1px solid ${theme.colors.cardBorder}`,
        overflow: "hidden",
        position: "relative",
        opacity: sp,
        transform: `translateY(${interpolate(sp, [0, 1], [60, float])}px) scale(${interpolate(
          sp,
          [0, 1],
          [0.85, 1],
        )})`,
        boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
      }}
    >
      {/* silhouette */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-8%",
          transform: "translateX(-50%)",
          fontSize: cols > 3 ? 150 : 220,
          opacity: 0.28,
          filter: "grayscale(0.3)",
        }}
      >
        🧑
      </div>
      {/* sheen sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(120deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
          transform: `translateX(${interpolate(
            (frame + i * 20) % 120,
            [0, 120],
            [-120, 120],
          )}%)`,
        }}
      />
      {/* label */}
      <div
        style={{
          position: "absolute",
          left: 12,
          bottom: 12,
          padding: "6px 12px",
          borderRadius: 999,
          background: "rgba(0,0,0,0.45)",
          backdropFilter: "blur(6px)",
          border: `1px solid ${theme.colors.cardBorder}`,
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: cols > 3 ? 16 : 20,
          color: theme.colors.text,
        }}
      >
        {s.name}
      </div>
    </div>
  );
};

// Scene — "1,500+ styles from one selfie": an animated gallery of looks.
export const StylesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 4, 30);

  const cols = vertical ? 3 : 5;
  const gridW = vertical ? 940 : 1400;
  const shown = vertical ? 6 : styles.length;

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
          textAlign: "center",
          marginBottom: vertical ? 40 : 46,
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: theme.colors.pink,
          }}
        >
          From a single photo
        </div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: vertical ? 52 : 60,
            color: theme.colors.text,
            marginTop: 12,
          }}
        >
          <span
            style={{
              background: theme.brandGradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            1,500+
          </span>{" "}
          cinematic styles
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: vertical ? 18 : 22,
          width: gridW,
        }}
      >
        {styles.slice(0, shown).map((s, i) => (
          <Tile key={s.name} s={s} i={i} cols={cols} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
