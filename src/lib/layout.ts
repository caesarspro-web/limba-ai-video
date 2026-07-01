import { useVideoConfig } from "remotion";

// Lets each scene adapt between the landscape (16:9) and vertical (9:16)
// compositions without duplicating them.
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  return { width, height, vertical };
};
