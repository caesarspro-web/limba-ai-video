import React from "react";
import { AbsoluteFill } from "remotion";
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

// Scene lengths in frames (30fps). Total ≈ 34s.
export const scenes = {
  intro: 120,
  languages: 150,
  app: 180,
  features: 150,
  stats: 140,
  outro: 170,
};

const overlap = 15;

// The single persistent background gives the whole film continuity while
// scenes crossfade/slide over the top of it.
export const LimbaPromo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.intro}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: overlap })}
        />
        <TransitionSeries.Sequence durationInFrames={scenes.languages}>
          <LanguagesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: overlap })}
        />
        <TransitionSeries.Sequence durationInFrames={scenes.app}>
          <AppScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: overlap })}
        />
        <TransitionSeries.Sequence durationInFrames={scenes.features}>
          <FeaturesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: overlap })}
        />
        <TransitionSeries.Sequence durationInFrames={scenes.stats}>
          <StatsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: overlap })}
        />
        <TransitionSeries.Sequence durationInFrames={scenes.outro}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

// Sum of scenes minus the overlaps consumed by the 5 transitions.
export const TOTAL_FRAMES =
  Object.values(scenes).reduce((a, b) => a + b, 0) - overlap * 5;
