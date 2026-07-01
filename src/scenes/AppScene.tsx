import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";
import { theme } from "../lib/theme";
import { Phone, ChatBubble } from "../components/Phone";
import { riseIn } from "../lib/anim";
import { useLayout } from "../lib/layout";

const messages = [
  { from: "ai" as const, text: "¡Hola! ¿Listo para practicar? 🌮", sub: "Ready to practice?", at: 4 },
  { from: "me" as const, text: "Sí, quiero pedir comida.", sub: "Yes, I want to order food.", at: 26 },
  { from: "ai" as const, text: "¡Perfecto! Try: “Una mesa para dos, por favor.”", sub: "A table for two, please.", at: 48 },
  { from: "me" as const, text: "Una mesa para dos, por favor 🎉", at: 78 },
];

// Animated typing indicator dots.
const Typing: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        alignSelf: "flex-start",
        display: "flex",
        gap: 6,
        padding: "16px 20px",
        borderRadius: 22,
        borderBottomLeftRadius: 6,
        background: "rgba(255,255,255,0.08)",
        border: `1px solid ${theme.colors.cardBorder}`,
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: theme.colors.textDim,
            opacity: interpolate(
              Math.sin(frame / 5 - i * 0.9),
              [-1, 1],
              [0.3, 1],
            ),
          }}
        />
      ))}
    </div>
  );
};

const AnimatedBubble: React.FC<{
  m: (typeof messages)[number];
}> = ({ m }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 140, mass: 0.7 } });
  return (
    <div
      style={{
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px) scale(${interpolate(
          s,
          [0, 1],
          [0.9, 1],
        )})`,
        opacity: s,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <ChatBubble {...m} />
    </div>
  );
};

// Scene 3 — the product itself: a phone running an AI conversation lesson.
export const AppScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { vertical } = useLayout();

  const phoneS = spring({ frame, fps, config: { damping: 18, stiffness: 90, mass: 1.1 } });
  const heading = riseIn(frame, fps, 16, 40);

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
      {/* Copy block */}
      <div style={{ width: vertical ? 900 : 560, textAlign: vertical ? "center" : "left" }}>
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: theme.colors.brandC,
            opacity: heading.opacity,
            transform: `translateY(${heading.translateY}px)`,
          }}
        >
          Real conversations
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
          Chat with an AI tutor that never judges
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
            Practice speaking from day one. Get instant corrections,
            translations, and gentle nudges — all at your own pace.
          </div>
        )}
      </div>

      {/* Phone */}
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
              padding: "70px 18px 24px",
            }}
          >
            {/* app header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                paddingBottom: 16,
                borderBottom: `1px solid ${theme.colors.cardBorder}`,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: theme.brandGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                }}
              >
                🦜
              </div>
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.heading,
                    fontWeight: 600,
                    fontSize: 20,
                    color: theme.colors.text,
                  }}
                >
                  Mia · Spanish tutor
                </div>
                <div
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 14,
                    color: theme.colors.good,
                  }}
                >
                  ● online
                </div>
              </div>
            </div>

            {/* chat log */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                flex: 1,
              }}
            >
              {messages.map((m, i) => (
                <Sequence key={i} from={m.at} layout="none">
                  <AnimatedBubble m={m} />
                </Sequence>
              ))}
              <Sequence from={64} durationInFrames={14} layout="none">
                <Typing />
              </Sequence>
            </div>

            {/* input bar */}
            <div
              style={{
                marginTop: 14,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: `1px solid ${theme.colors.cardBorder}`,
                fontFamily: theme.fonts.body,
                fontSize: 18,
                color: theme.colors.textFaint,
              }}
            >
              Message Mia…
              <div
                style={{
                  marginLeft: "auto",
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: theme.brandGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                }}
              >
                🎙️
              </div>
            </div>
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};
