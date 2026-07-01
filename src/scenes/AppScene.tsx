import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { theme } from "../lib/theme";
import { Phone } from "../components/Phone";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

// A portrait placeholder that grades from a flat "before" to a cinematic
// "after" as `p` (0→1) advances, with an AI light-sweep at the seam.
const EditPreview: React.FC<{ p: number; sweep: number }> = ({ p, sweep }) => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: 20,
      }}
    >
      {/* base portrait */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(160deg, #3a3f4a, #23262e)",
        }}
      />
      {/* silhouette */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-6%",
          transform: "translateX(-50%)",
          fontSize: 260,
          opacity: 0.35,
        }}
      >
        🧑
      </div>
      {/* cinematic "after" grade, revealed by width */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: `${p * 100}%`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(255,140,60,0.35), rgba(255,45,120,0.28) 55%, rgba(120,40,200,0.4))",
            mixBlendMode: "screen",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 120px rgba(0,0,0,0.55)",
          }}
        />
      </div>
      {/* AI light sweep */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${sweep * 100}%`,
          width: 6,
          background:
            "linear-gradient(180deg, transparent, rgba(255,255,255,0.9), transparent)",
          boxShadow: "0 0 24px rgba(255,255,255,0.9)",
          opacity: p > 0 && p < 1 ? 1 : 0,
        }}
      />
    </div>
  );
};

const messages = ["Make it cinematic,", "golden hour ✨"];

// Scene — AI Edit demo: type a plain-words prompt, watch the photo transform.
export const AppScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const phoneS = spring({ frame, fps, config: { damping: 18, stiffness: 90, mass: 1.1 } });
  const heading = riseIn(frame, fps, 12, 40);

  // Prompt types out, then the edit applies.
  const full = messages.join(" ");
  const typed = Math.floor(interpolate(frame, [20, 60], [0, full.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const promptText = full.slice(0, typed);
  const p = interpolate(frame, [66, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweep = interpolate(frame, [66, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: vertical ? "column" : "row",
        gap: vertical ? 36 : 90,
        padding: vertical ? "0 60px" : 0,
      }}
    >
      <div style={{ width: vertical ? 900 : 520, textAlign: vertical ? "center" : "left" }}>
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: theme.colors.pink,
            opacity: heading.opacity,
            transform: `translateY(${heading.translateY}px)`,
          }}
        >
          AI Edit
        </div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: vertical ? 50 : 58,
            color: theme.colors.text,
            lineHeight: 1.08,
            marginTop: 16,
            opacity: heading.opacity,
            transform: `translateY(${heading.translateY}px)`,
          }}
        >
          Just say it — Limba makes it real
        </div>
        {!vertical && (
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 500,
              fontSize: 26,
              color: theme.colors.textDim,
              lineHeight: 1.5,
              marginTop: 24,
              opacity: interpolate(frame, [40, 70], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Describe any change in plain words and watch your photo transform
            instantly — no prompts to learn, no desktop.
          </div>
        )}
      </div>

      <div
        style={{
          transform: `translateY(${interpolate(phoneS, [0, 1], [80, 0])}px) scale(${interpolate(
            phoneS,
            [0, 1],
            [0.85, 1],
          )})`,
          opacity: phoneS,
        }}
      >
        <Phone width={vertical ? 440 : 400}>
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              padding: "64px 16px 22px",
            }}
          >
            {/* header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: 22,
                  color: theme.colors.text,
                  letterSpacing: 1,
                }}
              >
                Editor
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: theme.brandGradient,
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: 15,
                  color: "white",
                }}
              >
                PRO ✨
              </div>
            </div>

            {/* photo canvas */}
            <div style={{ flex: 1, borderRadius: 20, overflow: "hidden" }}>
              <EditPreview p={p} sweep={sweep} />
            </div>

            {/* before/after tag */}
            <div
              style={{
                marginTop: 12,
                display: "flex",
                justifyContent: "center",
                fontFamily: theme.fonts.body,
                fontWeight: 600,
                fontSize: 16,
                color: p > 0.9 ? theme.colors.good : theme.colors.textFaint,
              }}
            >
              {p > 0.9 ? "✓ Done in seconds" : p > 0 ? "Applying…" : "Original"}
            </div>

            {/* prompt bar */}
            <div
              style={{
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: `1px solid ${theme.colors.cardBorder}`,
                fontFamily: theme.fonts.body,
                fontSize: 18,
                color: promptText ? theme.colors.text : theme.colors.textFaint,
                minHeight: 26,
              }}
            >
              {promptText || "Describe your edit…"}
              <span
                style={{
                  marginLeft: "auto",
                  width: 38,
                  height: 38,
                  flexShrink: 0,
                  borderRadius: "50%",
                  background: theme.brandGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                }}
              >
                ✨
              </span>
            </div>
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
