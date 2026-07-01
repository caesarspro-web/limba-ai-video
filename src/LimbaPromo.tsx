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
import { LanguagesScene } from "./scenes/LanguagesScene";
import { AppScene } from "./scenes/AppScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { StatsScene } from "./scenes/StatsScene";
import { OutroScene } from "./scenes/OutroScene";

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
        <LanguagesScene />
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
// SHORT vertical cut (15s exactly, 9:16, 5 punchy scenes). Primary deliverable.
// ---------------------------------------------------------------------------
export const shortScenes = {
  intro: 100,
  languages: 90,
  app: 126,
  stats: 84,
  outro: 98,
};
// 5 scenes → 4 transitions consume 4×overlap frames.
export const SHORT_FRAMES =
  Object.values(shortScenes).reduce((a, b) => a + b, 0) - overlap * 4; // = 450

export const LimbaPromoShort: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Audio src={musicSrc()} volume={0.62} />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={shortScenes.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.languages}>
        <LanguagesScene />
      </TransitionSeries.Sequence>
      {slideT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.app}>
        <AppScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.stats}>
        <StatsScene />
      </TransitionSeries.Sequence>
      {fadeT()}
      <TransitionSeries.Sequence durationInFrames={shortScenes.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
