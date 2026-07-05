import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { theme, looks } from "../lib/theme";
import { Portrait } from "../components/Portrait";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 3 — a fast 3D carousel of real Limba look categories: headshot,
// fashion, cinematic, neon, fantasy and an AI Reel.
export const CarouselScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();
  const heading = riseIn(frame, fps, 4, 30);

  // Loop the look set so the carousel always feels full.
  const deck = [...looks, ...looks, ...looks];
  const cardW = vertical ? 300 : 260;
  const cardH = cardW * 1.5;
  const gap = 28;
  const pitch = cardW + gap;

  // Continuous scroll.
  const scroll = interpolate(frame, [0, 90], [0, pitch * 3.2]);
  const centerIndex = looks.length; // middle copy

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div
        style={{
          textAlign: "center",
          marginBottom: 44,
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
          zIndex: 3,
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
          One photo becomes
        </div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: vertical ? 58 : 62,
            color: theme.colors.text,
            marginTop: 10,
          }}
        >
          AI photos &amp;{" "}
          <span
            style={{
              background: theme.brandGradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Reels
          </span>
        </div>
      </div>

      {/* 3D carousel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: cardH + 60,
          perspective: 1400,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transformStyle: "preserve-3d",
          }}
        >
          {deck.map((l, i) => {
            // Position of this card relative to the moving centre.
            const x = i * pitch - scroll - centerIndex * pitch;
            const dist = x / pitch; // in card units from centre
            const rotY = interpolate(dist, [-3, 0, 3], [40, 0, -40], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const scale = interpolate(Math.abs(dist), [0, 1.6], [1.06, 0.78], {
              extrapolateRight: "clamp",
            });
            const opacity = interpolate(Math.abs(dist), [0, 2, 3], [1, 0.7, 0], {
              extrapolateRight: "clamp",
            });
            const z = -Math.abs(dist) * 220;
            if (opacity <= 0.01) return null;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: cardW,
                  height: cardH,
                  left: -cardW / 2,
                  top: -cardH / 2,
                  transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`,
                  opacity,
                  zIndex: Math.round(100 - Math.abs(dist) * 10),
                }}
              >
                <Portrait g={l.g} emoji={l.emoji} label={l.name} reel={l.reel} seed={i} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
