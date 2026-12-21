import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";
import { whenPlaced } from "./motion";

gsap.registerPlugin(ScrollTrigger);

type Build<T> = (timeline: gsap.core.Timeline, root: T) => void | (() => void);

/**
 * Plays an animation once, when the element scrolls into view. The HTML already holds the final state, so nothing is
 * lost in print, without scripts, under reduced motion, or when the element is on screen from the start.
 * `build` must be defined outside the component. It may return a function that undoes what GSAP can't.
 */
export function useEnterAnimation<T extends Element>(root: RefObject<T | null>, build: Build<T>) {
  useEffect(
    () =>
      whenPlaced(() => {
        const element = root.current!;
        if (element.getBoundingClientRect().top < innerHeight) return;
        return build(gsap.timeline({ scrollTrigger: { trigger: element, start: "top bottom-=60", once: true } }), element);
      }),
    [root, build],
  );
}
