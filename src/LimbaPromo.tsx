import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import "./lib/fonts";
import { Background } from "./components/Background";
import { IntroScene } from "./scenes/IntroScene";
import { StylesScene } from "./scenes/StylesScene";
import { AppScene } from "./scenes/AppScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { StatsScene } from "./scenes/StatsScene";
import { OutroScene } from "./scenes/OutroScene";
// New 7-scene vertical cut (matches the paid-ad brief).
import { PickStyleScene } from "./scenes/PickStyleScene";
import { CarouselScene } from "./scenes/CarouselScene";
import { BeforeAfterScene } from "./scenes/BeforeAfterScene";
import { RapidLooksScene } from "./scenes/RapidLooksScene";
import { PackshotScene } from "./scenes/PackshotScene";

const overlap = 12;
const musicSrc = () => staticFile("audio/limba-music.mp3");

const fadeT = () => (
  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: overlap })}
  />
);
const slideT = () => (
  <TransitionSeries.Transition
    presentation={slide({ direction: "from-right" })}
    timing={springTiming({ config: { damping: 200 }, durationInFrames: overlap })}
  />
);

// ---------------------------------------------------------------------------
// FULL landscape cut (~28s, 6 scenes).
// ---------------------------------------------------------------------------
export const fullScenes = {
  intro: 120,
  languages: 150,
  app: 180,
  features: 150,
  stats: 140,
  outro: 170,
};
export const FULL_FRAMES =
  Object.values(fullScenes).reduce((a, b) => a + b, 0) - overlap * 5;

export const LimbaPromoFull: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Audio src={musicSrc()} loop volume={0.6} />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={fullScenes.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={fullScenes.languages}>
        <StylesScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={fullScenes.app}>
        <AppScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={fullScenes.features}>
        <FeaturesScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={fullScenes.stats}>
        <StatsScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={fullScenes.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// SHORT vertical cut (15s exactly @30fps = 450 frames, 9:16, 7 scenes).
// This is the PRIMARY deliverable — it follows the paid-ad brief beat for beat:
//  1 Intro   "Your selfie. 1,500+ AI looks."
//  2 Pick    pick a style → upload one selfie (real app flow)
//  3 Carousel "AI photos & Reels"
//  4 B/A     "Studio-quality results"
//  5 Rapid   "Dozens of looks. Same you."
//  6 Tools   "Your AI creative studio" (6 real AI tools)
//  7 Packshot logo + "One selfie. Endless looks." + App Store
// ---------------------------------------------------------------------------
export const shortScenes = {
  intro: 66,
  pick: 74,
  carousel: 90,
  beforeafter: 84,
  rapid: 62,
  features: 66,
  packshot: 80,
};
// 7 scenes → 6 transitions consume 6×overlap frames.
export const SHORT_FRAMES =
  Object.values(shortScenes).reduce((a, b) => a + b, 0) - overlap * 6; // = 450

export const LimbaPromoShort: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Audio src={musicSrc()} volume={0.62} />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={shortScenes.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.pick}>
        <PickStyleScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.carousel}>
        <CarouselScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.beforeafter}>
        <BeforeAfterScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.rapid}>
        <RapidLooksScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.features}>
        <FeaturesScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.packshot}>
        <PackshotScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
