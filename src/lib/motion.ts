import { gsap } from "gsap";

// Print keeps the final state too.
const MOTION = "screen and (prefers-reduced-motion: no-preference)";

/** False for visitors who asked for less motion. */
export const canMove = () => matchMedia(MOTION).matches;

/** Sets up scroll motion for those who can see it, one frame after mounting: only then has the browser put the page back
    where the reader left it. Returns the clean-up. */
export function whenPlaced(setUp: () => void | (() => void)) {
  const media = gsap.matchMedia();
  const frame = requestAnimationFrame(() => media.add(MOTION, setUp));
  return () => {
    cancelAnimationFrame(frame);
    media.revert();
  };
}
