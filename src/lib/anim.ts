import { interpolate, spring, SpringConfig } from "remotion";

// Snappy but soft spring used for most entrances.
export const softSpring: Partial<SpringConfig> = {
  damping: 200,
  stiffness: 120,
  mass: 0.9,
};

export const bouncySpring: Partial<SpringConfig> = {
  damping: 12,
  stiffness: 120,
  mass: 0.8,
};

// Fade + rise entrance helper. Returns opacity + translateY.
export const riseIn = (
  frame: number,
  fps: number,
  delay = 0,
  distance = 40,
) => {
  const s = spring({ frame: frame - delay, fps, config: softSpring });
  return {
    opacity: s,
    translateY: interpolate(s, [0, 1], [distance, 0]),
  };
};

// Cheap deterministic pseudo-random for particle layouts.
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
