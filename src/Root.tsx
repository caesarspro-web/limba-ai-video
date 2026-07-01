import React from "react";
import { Composition } from "remotion";
import { LimbaPromo, TOTAL_FRAMES } from "./LimbaPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LimbaPromo"
      component={LimbaPromo}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
