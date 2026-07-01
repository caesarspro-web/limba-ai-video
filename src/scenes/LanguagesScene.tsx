import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { theme, languages } from "../lib/theme";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// Scene 2 — "Hello" cycles through languages in a big centered word, with
// an orbiting ring of flag chips. Communicates breadth of coverage.
export const LanguagesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const heading = riseIn(frame, fps, 4, 30);

  const per = 18; // frames per language
  const idx = Math.floor(frame / per) % languages.length;
  const local = frame % per;
  const active = languages[idx];

  const wordIn = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });
  const wordScale = interpolate(wordIn, [0, 1], [0.7, 1]);
  const wordOpacity = interpolate(local, [0, 4, per - 4, per], [0, 1, 1, 0.2]);

  const ringR = vertical ? 330 : 360;
  const ringYScale = vertical ? 1.15 : 0.62;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          top: vertical ? 260 : 150,
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: vertical ? 24 : 26,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: theme.colors.brandC,
          textAlign: "center",
          opacity: heading.opacity,
          transform: `translateY(${heading.translateY}px)`,
        }}
      >
        One tutor · Every language
      </div>

      {/* Orbiting flag ring */}
      <div
        style={{
          position: "absolute",
          width: ringR * 2,
          height: ringR * 2,
        }}
      >
        {languages.map((l, i) => {
          const a = (i / languages.length) * Math.PI * 2 + frame / 120;
          const x = Math.cos(a) * ringR;
          const y = Math.sin(a) * ringR * ringYScale;
          const isActive = i === idx;
          const s = spring({ frame: frame - i * 3, fps, config: { damping: 200 } });
          return (
            <div
              key={l.label}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${
                  (isActive ? 1.25 : 1) * s
                })`,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                borderRadius: 999,
                background: isActive ? theme.brandGradient : theme.colors.card,
                border: `1px solid ${theme.colors.cardBorder}`,
                fontFamily: theme.fonts.body,
                fontWeight: 600,
                fontSize: 20,
                color: theme.colors.text,
                boxShadow: isActive
                  ? "0 12px 30px rgba(106,92,255,0.5)"
                  : "none",
                whiteSpace: "nowrap",
                opacity: s,
              }}
            >
              <span style={{ fontSize: 24 }}>{l.flag}</span>
              {l.label}
            </div>
          );
        })}
      </div>

      {/* Center morphing greeting */}
      <div
        style={{
          transform: `scale(${wordScale})`,
          opacity: wordOpacity,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: vertical ? 104 : 130,
            background: theme.brandGradient,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            lineHeight: 1,
          }}
        >
          {active.hello}
        </div>
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontWeight: 500,
            fontSize: 30,
            color: theme.colors.textDim,
            marginTop: 12,
          }}
        >
          {active.flag} {active.label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
