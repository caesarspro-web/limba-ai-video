// Central design tokens for the limba.ai promo video.
// Tweak these to re-skin the whole video in one place.

export const theme = {
  colors: {
    // Deep indigo / violet base — feels premium and "AI".
    bg0: "#070b1a",
    bg1: "#0c1230",
    bg2: "#141a44",
    // Brand gradient stops.
    brandA: "#6a5cff", // indigo
    brandB: "#8b5cf6", // violet
    brandC: "#22d3ee", // cyan accent
    brandD: "#f472b6", // pink accent
    text: "#f5f7ff",
    textDim: "#aab2d5",
    textFaint: "#6c76a8",
    card: "rgba(255,255,255,0.05)",
    cardBorder: "rgba(255,255,255,0.10)",
    good: "#34d399",
  },
  brandGradient: "linear-gradient(120deg, #6a5cff 0%, #8b5cf6 45%, #22d3ee 100%)",
  fonts: {
    heading: "Poppins",
    body: "Inter",
  },
} as const;

// Flags used throughout the language-switching moments of the video.
export const languages = [
  { label: "English", flag: "🇬🇧", hello: "Hello" },
  { label: "Español", flag: "🇪🇸", hello: "Hola" },
  { label: "Français", flag: "🇫🇷", hello: "Bonjour" },
  { label: "日本語", flag: "🇯🇵", hello: "こんにちは" },
  { label: "Deutsch", flag: "🇩🇪", hello: "Hallo" },
  { label: "Italiano", flag: "🇮🇹", hello: "Ciao" },
  { label: "한국어", flag: "🇰🇷", hello: "안녕하세요" },
  { label: "Română", flag: "🇷🇴", hello: "Salut" },
];
