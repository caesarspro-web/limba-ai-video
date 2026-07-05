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
import { Logo } from "../components/Logo";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 1 — brand reveal. Logo draws in, tagline rises, then everything
// gently lifts up to hand off to the next scene.
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { vertical } = useLayout();

  const tag = riseIn(frame, fps, 30, 30);
  const sub = riseIn(frame, fps, 42, 24);

  // Exit lift for the whole scene.
  const exit = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [0, -60],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.ease) },
  );
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const glow = spring({ frame, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        transform: `translateY(${exit}px)`,
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: theme.colors.magenta,
          filter: "blur(140px)",
          opacity: glow * 0.4,
        }}
      />
      <Logo size={vertical ? 116 : 150} delay={4} showDomain />

      <div
        style={{
          marginTop: vertical ? 48 : 60,
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: vertical ? 58 : 64,
          color: theme.colors.text,
          textAlign: "center",
          opacity: tag.opacity,
          transform: `translateY(${tag.translateY}px)`,
          maxWidth: vertical ? 880 : 1100,
          lineHeight: 1.1,
          padding: vertical ? "0 40px" : 0,
        }}
      >
        Your selfie.{" "}
        <span
          style={{
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          1,500+ AI looks.
        </span>
      </div>

      <div
        style={{
          marginTop: 24,
          fontFamily: theme.fonts.body,
          fontWeight: 500,
          fontSize: vertical ? 24 : 28,
          color: theme.colors.textDim,
          textAlign: "center",
          opacity: sub.opacity,
          transform: `translateY(${sub.translateY}px)`,
        }}
      >
        AI photos, portraits &amp; Reels — from one photo
      </div>
    </AbsoluteFill>
  );
};
