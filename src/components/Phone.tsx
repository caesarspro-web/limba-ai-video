import React from "react";
import { theme } from "../lib/theme";

// A clean glass phone frame used to present the app UI.
export const Phone: React.FC<{
  children: React.ReactNode;
  width?: number;
}> = ({ children, width = 380 }) => {
  const height = width * 2.05;
  const radius = width * 0.13;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        padding: width * 0.028,
        background: "linear-gradient(160deg, #2a3170, #11152f)",
        boxShadow:
          "0 40px 90px rgba(0,0,0,0.55), inset 0 1px 2px rgba(255,255,255,0.25), 0 0 0 1px rgba(255,255,255,0.08)",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: radius * 0.86,
          background: `linear-gradient(180deg, ${theme.colors.bg1}, ${theme.colors.bg0})`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* notch */}
        <div
          style={{
            position: "absolute",
            top: width * 0.03,
            left: "50%",
            transform: "translateX(-50%)",
            width: width * 0.34,
            height: width * 0.055,
            borderRadius: 999,
            background: "#05070f",
            zIndex: 5,
          }}
        />
        {children}
      </div>
    </div>
  );
};

export const ChatBubble: React.FC<{
  text: string;
  from: "ai" | "me";
  sub?: string;
  style?: React.CSSProperties;
}> = ({ text, from, sub, style }) => {
  const isAI = from === "ai";
  return (
    <div
      style={{
        alignSelf: isAI ? "flex-start" : "flex-end",
        maxWidth: "78%",
        ...style,
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderRadius: 22,
          borderBottomLeftRadius: isAI ? 6 : 22,
          borderBottomRightRadius: isAI ? 22 : 6,
          background: isAI
            ? "rgba(255,255,255,0.08)"
            : theme.brandGradient,
          border: isAI ? `1px solid ${theme.colors.cardBorder}` : "none",
          color: theme.colors.text,
          fontFamily: theme.fonts.body,
          fontSize: 21,
          fontWeight: 500,
          lineHeight: 1.35,
          backdropFilter: "blur(4px)",
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 15,
            color: theme.colors.textFaint,
            marginTop: 6,
            marginLeft: isAI ? 6 : 0,
            marginRight: isAI ? 0 : 6,
            textAlign: isAI ? "left" : "right",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};
