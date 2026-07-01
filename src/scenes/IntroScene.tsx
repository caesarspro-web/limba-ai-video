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

// Scene 1 — brand reveal. Logo draws in, tagline rises, then everything
// gently lifts up to hand off to the next scene.
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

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
          background: theme.colors.brandB,
          filter: "blur(140px)",
          opacity: glow * 0.4,
        }}
      />
      <Logo size={150} delay={4} showDomain />

      <div
        style={{
          marginTop: 60,
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: 64,
          color: theme.colors.text,
          textAlign: "center",
          opacity: tag.opacity,
          transform: `translateY(${tag.translateY}px)`,
          maxWidth: 1100,
          lineHeight: 1.1,
        }}
      >
        Learn any language,{" "}
        <span
          style={{
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          powered by AI
        </span>
      </div>

      <div
        style={{
          marginTop: 24,
          fontFamily: theme.fonts.body,
          fontWeight: 500,
          fontSize: 28,
          color: theme.colors.textDim,
          textAlign: "center",
          opacity: sub.opacity,
          transform: `translateY(${sub.translateY}px)`,
        }}
      >
        Your personal tutor that speaks 50+ languages
      </div>
    </AbsoluteFill>
  );
};
