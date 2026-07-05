// Central design tokens for the Limba promo video.
// Limba = AI photo/portrait app: "One selfie. 1,500+ styles. Photos and Reels."
// Brand: near-black backdrop, hot-pink/magenta accent, rainbow logo swirl.

export const theme = {
  colors: {
    bg0: "#08060d",
    bg1: "#0d0a16",
    bg2: "#171026",
    // Brand accents.
    pink: "#ff2d78",
    magenta: "#ff0a6b",
    purple: "#a12bd6",
    hot: "#ff5f9e",
    text: "#ffffff",
    textDim: "#b8b2c8",
    textFaint: "#7a7391",
    card: "rgba(255,255,255,0.045)",
    cardBorder: "rgba(255,255,255,0.09)",
    good: "#34d399",
    gold: "#ffc247",
  },
  // Pink → magenta → purple, used for headlines, buttons, chips.
  brandGradient: "linear-gradient(95deg, #ff5f9e 0%, #ff1e6e 45%, #c724b1 100%)",
  // Full-spectrum swirl matching the Limba mark.
  swirl:
    "conic-gradient(from 210deg, #ff8a3d, #ff2d78, #ff0a6b, #c724b1, #7b2ff7, #2d7bff, #17c3c3, #3ddc84, #ffd23d, #ff8a3d)",
  fonts: {
    heading: "Poppins",
    body: "Inter",
  },
} as const;

// Style tiles for the "1,500+ styles" gallery scene. Each is a gradient +
// label standing in for a generated portrait look.
export const styles = [
  { name: "Cinematic", g: ["#1e2a4a", "#3d5a8a"] },
  { name: "Editorial", g: ["#2a1e2e", "#8a3d6a"] },
  { name: "Neon", g: ["#2d0a4a", "#ff2d78"] },
  { name: "Fantasy", g: ["#1a0a3a", "#7b2ff7"] },
  { name: "Noir", g: ["#0a0a0a", "#3a3a44"] },
  { name: "Vintage", g: ["#3a2a1a", "#b5813d"] },
  { name: "Street", g: ["#0a1a2a", "#2d7bff"] },
  { name: "Glamour", g: ["#2a0a1e", "#ff5f9e"] },
  { name: "Studio", g: ["#141420", "#5a5a7a"] },
];

// Real AI tools from the site's "AI Tools" section.
export const tools = [
  { icon: "✨", title: "AI Edit", body: "Describe any change in plain words — your photo transforms instantly." },
  { icon: "🖼️", title: "Photo Restoration", body: "Revive old or damaged photos with crisp, lifelike detail." },
  { icon: "💇", title: "Hair Editor", body: "Try new hairstyles and colors before you sit in the chair." },
  { icon: "👗", title: "Change Clothes", body: "Swap outfits for any occasion while keeping you, you." },
  { icon: "🌆", title: "Change Background", body: "Drop yourself into any scene — studio, city, beach or beyond." },
  { icon: "🚀", title: "AI Enhancer", body: "Upscale and polish to a sharp, professional finish in one tap." },
];

// The three-tap flow.
export const steps = [
  { n: "1", title: "Choose a style", body: "Browse 1,500+ vivid styles — cinematic, editorial, fantasy & more." },
  { n: "2", title: "Upload one selfie", body: "A single clear photo is all the AI needs." },
  { n: "3", title: "Get your gallery", body: "High-res results land in seconds — ready to share anywhere." },
];

export const stats = [
  { value: 1500, suffix: "+", label: "Styles" },
  { value: 3, suffix: "", label: "Taps to studio" },
  { value: 4.9, suffix: "★", label: "Rating", decimals: 1 },
  { value: 2, suffix: "K+", label: "Creators" },
];

// The signature "looks" one selfie becomes — used by the carousel + the rapid
// same-you montage. Each is a rich gradient + label standing in for a real
// generated portrait (drop real renders into public/looks to swap them in).
export const looks = [
  { name: "Headshot", g: ["#243b55", "#5b7fa6"], accent: "#8fb7e0", emoji: "💼" },
  { name: "Fashion", g: ["#3a1330", "#c23c86"], accent: "#ff8ac6", emoji: "👗" },
  { name: "Cinematic", g: ["#12212e", "#c86a2b"], accent: "#ffb066", emoji: "🎬" },
  { name: "Neon", g: ["#2a0a44", "#ff2d78"], accent: "#ff4fa3", emoji: "🌆" },
  { name: "Fantasy", g: ["#1a0a3a", "#7b2ff7"], accent: "#b78bff", emoji: "✨" },
  { name: "AI Reel", g: ["#0a1626", "#1f7ae0"], accent: "#61c0ff", emoji: "▶", reel: true },
];
