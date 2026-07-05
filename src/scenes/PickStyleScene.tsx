import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { theme, looks } from "../lib/theme";
import { Phone } from "../components/Phone";
import { Portrait } from "../components/Portrait";
import { useLayout } from "../lib/layout";

// Scene 2 — the flow: pick a style inside the real app, then upload one selfie.
export const PickStyleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const phoneS = spring({ frame, fps, config: { damping: 18, stiffness: 90, mass: 1.1 } });

  // Tap lands on the "Cinematic" tile around frame 26.
  const selected = 2;
  const tap = spring({ frame: frame - 24, fps, config: { damping: 12, stiffness: 200 } });
  const tapRipple = interpolate(frame, [24, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Headline swaps from "Pick a style" to "Upload one selfie".
  const phase2 = frame >= 40;
  const headline = phase2 ? "Upload one selfie" : "Pick a style";
  const step = phase2 ? "Step 2" : "Step 1";

  // Selfie thumbnail drops into the upload slot in phase 2.
  const upS = spring({ frame: frame - 44, fps, config: { damping: 14, stiffness: 140 } });

  const gridLooks = looks.slice(0, 6);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 40,
        padding: "0 60px",
      }}
    >
      <div style={{ textAlign: "center" }}>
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
          {step}
        </div>
        <div
          key={headline}
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 700,
            fontSize: vertical ? 56 : 60,
            color: theme.colors.text,
            marginTop: 10,
          }}
        >
          {headline}
        </div>
      </div>

      <div
        style={{
          transform: `translateY(${interpolate(phoneS, [0, 1], [70, 0])}px) scale(${interpolate(
            phoneS,
            [0, 1],
            [0.9, 1],
          )})`,
          opacity: phoneS,
        }}
      >
        <Phone width={vertical ? 460 : 400}>
          <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "62px 16px 20px" }}>
            {/* app header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: 24,
                  color: theme.colors.text,
                }}
              >
                Limba
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: theme.brandGradient,
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: 15,
                  color: "#fff",
                }}
              >
                1,500+ styles
              </div>
            </div>

            {/* style grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 10,
                flex: 1,
              }}
            >
              {gridLooks.map((l, i) => {
                const isSel = i === selected;
                const pop = spring({
                  frame: frame - 6 - i * 3,
                  fps,
                  config: { damping: 16, stiffness: 150 },
                });
                return (
                  <div
                    key={l.name}
                    style={{
                      position: "relative",
                      borderRadius: 16,
                      overflow: "hidden",
                      opacity: pop,
                      transform: `scale(${interpolate(pop, [0, 1], [0.8, isSel ? 1 + tap * 0.04 : 1])})`,
                      outline: isSel
                        ? `3px solid ${theme.colors.pink}`
                        : "1px solid rgba(255,255,255,0.08)",
                      boxShadow: isSel ? "0 0 26px rgba(255,45,120,0.55)" : "none",
                    }}
                  >
                    <div style={{ aspectRatio: "3 / 4" }}>
                      <Portrait
                        g={l.g}
                        emoji={l.emoji}
                        reel={l.reel}
                        radius={16}
                        sheen={false}
                        seed={i}
                      />
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        padding: "4px 8px",
                        fontFamily: theme.fonts.body,
                        fontWeight: 600,
                        fontSize: 13,
                        color: "#fff",
                        background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
                      }}
                    >
                      {l.name}
                    </div>
                    {/* tap ripple */}
                    {isSel && tapRipple > 0 && tapRipple < 1 && (
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "50%",
                          width: 30,
                          height: 30,
                          marginLeft: -15,
                          marginTop: -15,
                          borderRadius: "50%",
                          border: "2px solid rgba(255,255,255,0.9)",
                          transform: `scale(${1 + tapRipple * 3})`,
                          opacity: 1 - tapRipple,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* upload slot */}
            <div
              style={{
                marginTop: 14,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: 12,
                borderRadius: 18,
                background: "rgba(255,255,255,0.06)",
                border: `1.5px dashed ${phase2 ? theme.colors.pink : theme.colors.cardBorder}`,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  overflow: "hidden",
                  flexShrink: 0,
                  transform: `scale(${phase2 ? upS : 0})`,
                }}
              >
                <Portrait g={["#40434c", "#24262d"]} dull radius={12} sheen={false} />
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: 600,
                  fontSize: 18,
                  color: phase2 ? theme.colors.text : theme.colors.textFaint,
                }}
              >
                {phase2 ? "your-selfie.jpg" : "＋ Upload one selfie"}
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  padding: "9px 18px",
                  borderRadius: 999,
                  background: theme.brandGradient,
                  fontFamily: theme.fonts.heading,
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#fff",
                  opacity: phase2 ? upS : 0.5,
                }}
              >
                Generate
              </div>
            </div>
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
