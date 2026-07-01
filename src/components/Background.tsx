import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { theme } from "../lib/theme";
import { rand } from "../lib/anim";

// Animated aurora-style gradient background with drifting blobs and a
// subtle particle field. Shared across every scene for continuity.
export const Background: React.FC<{ intensity?: number }> = ({
  intensity = 1,
}) => {
  const frame = useCurrentFrame();

  const blobs = [
    { color: theme.colors.brandA, x: 20, y: 25, r: 40 },
    { color: theme.colors.brandB, x: 80, y: 30, r: 46 },
    { color: theme.colors.brandC, x: 65, y: 80, r: 38 },
    { color: theme.colors.brandD, x: 25, y: 78, r: 34 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg0, overflow: "hidden" }}>
      {/* Base vertical wash */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 90% at 50% 0%, ${theme.colors.bg2} 0%, ${theme.colors.bg1} 45%, ${theme.colors.bg0} 100%)`,
        }}
      />

      {/* Drifting color blobs */}
      {blobs.map((b, i) => {
        const t = frame / 90 + i * 1.7;
        const dx = Math.sin(t) * 6;
        const dy = Math.cos(t * 0.8) * 5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${b.x + dx}%`,
              top: `${b.y + dy}%`,
              width: `${b.r}vw`,
              height: `${b.r}vw`,
              transform: "translate(-50%, -50%)",
              background: b.color,
              borderRadius: "50%",
              filter: "blur(90px)",
              opacity: 0.35 * intensity,
              mixBlendMode: "screen",
            }}
          />
        );
      })}

      {/* Fine grid for a techy feel */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(80% 70% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(80% 70% at 50% 45%, black 30%, transparent 100%)",
          opacity: 0.5,
        }}
      />

      {/* Floating particles */}
      {new Array(40).fill(0).map((_, i) => {
        const px = rand(i + 1) * 100;
        const baseY = rand(i + 7) * 100;
        const speed = 8 + rand(i + 3) * 20;
        const y = (baseY - (frame / speed) * 3) % 100;
        const size = 1.5 + rand(i + 5) * 3;
        const twinkle = interpolate(
          Math.sin(frame / 12 + i),
          [-1, 1],
          [0.15, 0.7],
        );
        return (
          <div
            key={`p${i}`}
            style={{
              position: "absolute",
              left: `${px}%`,
              top: `${(y + 100) % 100}%`,
              width: size,
              height: size,
              borderRadius: "50%",
              background: "#cbd5ff",
              opacity: twinkle * intensity,
              boxShadow: "0 0 8px rgba(150,170,255,0.8)",
            }}
          />
        );
      })}

      {/* Vignette */}
      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 300px rgba(0,0,0,0.6)",
        }}
      />
    </AbsoluteFill>
  );
};
