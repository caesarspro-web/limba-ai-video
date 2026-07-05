import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { theme } from "../lib/theme";
import { Portrait } from "../components/Portrait";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 4 — before / after: a plain selfie swipes into a polished Limba result.
export const BeforeAfterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 4, 30);

  const card = spring({ frame: frame - 6, fps, config: { damping: 18, stiffness: 90, mass: 1 } });

  // Swipe divider travels left→right, revealing the "after".
  const swipe = interpolate(frame, [26, 74], [8, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const w = vertical ? 640 : 520;
  const h = w * 1.34;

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
            fontSize: vertical ? 58 : 62,
            color: theme.colors.text,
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
            Studio-quality
          </span>{" "}
          results
        </div>
      </div>

      <div
        style={{
          position: "relative",
          width: w,
          height: h,
          transform: `scale(${interpolate(card, [0, 1], [0.9, 1])})`,
          opacity: card,
        }}
      >
        {/* AFTER (full, underneath) */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Portrait g={["#12212e", "#c86a2b"]} emoji="🧑" seed={3} radius={28} />
        </div>
        {/* BEFORE (clipped to the left of the divider) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${100 - swipe}% 0 0)`,
          }}
        >
          <Portrait g={["#40434c", "#24262d"]} emoji="🧑" dull radius={28} sheen={false} />
        </div>

        {/* labels */}
        <Label side="left" text="Before" show={swipe < 80} />
        <Label side="right" text="After" show={swipe > 20} highlight />

        {/* divider handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${swipe}%`,
            width: 4,
            marginLeft: -2,
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 0 24px rgba(255,255,255,0.8)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              color: theme.colors.magenta,
              boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
            }}
          >
            ↔
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Label: React.FC<{
  side: "left" | "right";
  text: string;
  show: boolean;
  highlight?: boolean;
}> = ({ side, text, show, highlight }) => (
  <div
    style={{
      position: "absolute",
      top: 20,
      [side]: 20,
      padding: "8px 18px",
      borderRadius: 999,
      background: highlight ? theme.brandGradient : "rgba(0,0,0,0.5)",
      border: `1px solid ${theme.colors.cardBorder}`,
      fontFamily: theme.fonts.body,
      fontWeight: 700,
      fontSize: 22,
      color: "#fff",
      opacity: show ? 1 : 0,
      transition: "opacity 0.2s",
    }}
  >
    {text}
  </div>
);
