import React from "react";
import { Composition } from "remotion";
import {
  LimbaPromoShort,
  SHORT_FRAMES,
  LimbaPromoFull,
  FULL_FRAMES,
} from "./LimbaPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Primary deliverable: 15s vertical 9:16 with music. */}
      <Composition
        id="LimbaPromoVertical"
        component={LimbaPromoShort}
        durationInFrames={SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Original landscape cut, kept for reuse. */}
      <Composition
        id="LimbaPromo"
        component={LimbaPromoFull}
        durationInFrames={FULL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
