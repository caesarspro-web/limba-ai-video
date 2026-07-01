import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { theme } from "../lib/theme";
import { Logo } from "../components/Logo";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 6 — call to action + wordmark + domain.
export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const cta = riseIn(frame, fps, 34, 26);
  const domain = riseIn(frame, fps, 46, 22);

  const btnPulse = 1 + Math.sin(frame / 12) * 0.02;
  const shine = interpolate((frame % 90) / 90, [0, 1], [-120, 220]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: theme.colors.brandA,
          filter: "blur(160px)",
          opacity: interpolate(
            spring({ frame, fps, config: { damping: 200 } }),
            [0, 1],
            [0, 0.45],
          ),
        }}
      />

      <Logo size={vertical ? 112 : 130} delay={2} />

      <div
        style={{
          marginTop: vertical ? 46 : 54,
          fontFamily: theme.fonts.heading,
          fontWeight: 700,
          fontSize: vertical ? 46 : 52,
          color: theme.colors.text,
          textAlign: "center",
          opacity: cta.opacity,
          transform: `translateY(${cta.translateY}px)`,
        }}
      >
        Start speaking today.
      </div>

      {/* CTA button */}
      <div
        style={{
          marginTop: 40,
          opacity: cta.opacity,
          transform: `translateY(${cta.translateY}px) scale(${btnPulse})`,
          position: "relative",
          overflow: "hidden",
          padding: "24px 56px",
          borderRadius: 999,
          background: theme.brandGradient,
          fontFamily: theme.fonts.heading,
          fontWeight: 600,
          fontSize: 30,
          color: "white",
          boxShadow: "0 20px 50px rgba(106,92,255,0.55)",
        }}
      >
        Try limba.ai free →
        <div
          style={{
            position: "absolute",
            top: 0,
            left: shine,
            width: 90,
            height: "100%",
            background:
              "linear-gradient(100deg, transparent, rgba(255,255,255,0.5), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>

      <div
        style={{
          marginTop: 40,
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: 2,
          color: theme.colors.textDim,
          opacity: domain.opacity,
          transform: `translateY(${domain.translateY}px)`,
        }}
      >
        www.limba.ai
      </div>
    </AbsoluteFill>
  );
};
