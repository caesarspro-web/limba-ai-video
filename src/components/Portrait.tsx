import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../lib/theme";

// A stylised "AI portrait result" stand-in: a rich gradient card with a soft
// figure, light sheen and an optional style label. Real generated renders can
// be dropped into public/looks and swapped in via <Img> later — this keeps the
// code-only cut looking premium and on-brand.
export const Portrait: React.FC<{
  g: [string, string] | string[];
  emoji?: string;
  label?: string;
  reel?: boolean;
  dull?: boolean; // "before" / raw selfie treatment
  radius?: number;
  sheen?: boolean;
  seed?: number;
}> = ({ g, emoji = "🧑", label, reel, dull, radius = 24, sheen = true, seed = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: radius,
        overflow: "hidden",
        background: dull
          ? "linear-gradient(160deg, #40434c, #24262d)"
          : `linear-gradient(160deg, ${g[0]}, ${g[1]})`,
        border: `1px solid ${theme.colors.cardBorder}`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
      }}
    >
      {/* soft key-light bloom */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "120%",
          height: "70%",
          background: dull
            ? "radial-gradient(closest-side, rgba(255,255,255,0.18), transparent)"
            : "radial-gradient(closest-side, rgba(255,255,255,0.30), transparent)",
        }}
      />
      {/* figure */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-10%",
          transform: "translateX(-50%)",
          fontSize: 300,
          opacity: dull ? 0.32 : 0.42,
          filter: dull ? "grayscale(0.6)" : "none",
        }}
      >
        {emoji}
      </div>
      {/* cinematic grade for "after" looks */}
      {!dull && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 -120px 120px rgba(0,0,0,0.45)",
          }}
        />
      )}
      {/* light sheen sweep */}
      {sheen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(120deg, transparent 42%, rgba(255,255,255,0.16) 50%, transparent 58%)",
            transform: `translateX(${((frame + seed * 25) % 150) / 150 * 260 - 130}%)`,
          }}
        />
      )}
      {/* reel affordance */}
      {reel && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.16)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(255,255,255,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                color: "#fff",
                paddingLeft: 6,
              }}
            >
              ▶
            </div>
          </div>
          {/* progress bar */}
          <div
            style={{
              position: "absolute",
              left: 14,
              right: 14,
              bottom: 14,
              height: 4,
              borderRadius: 999,
              background: "rgba(255,255,255,0.25)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${((frame % 60) / 60) * 100}%`,
                background: "#fff",
              }}
            />
          </div>
        </>
      )}
      {/* style label chip */}
      {label && (
        <div
          style={{
            position: "absolute",
            left: 14,
            bottom: reel ? 26 : 14,
            padding: "7px 14px",
            borderRadius: 999,
            background: "rgba(0,0,0,0.42)",
            backdropFilter: "blur(6px)",
            border: `1px solid ${theme.colors.cardBorder}`,
            fontFamily: theme.fonts.body,
            fontWeight: 600,
            fontSize: 22,
            color: "#fff",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
