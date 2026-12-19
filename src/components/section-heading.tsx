"use client";

import { useRef, type ReactNode } from "react";
import { useEnterAnimation } from "@/lib/use-enter-animation";

const fadeUp = (timeline: gsap.core.Timeline, heading: HTMLElement) => {
  timeline.from(heading, { y: 16, opacity: 0, duration: 0.6, ease: "power2.out" });
};

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  const root = useRef<HTMLHeadingElement>(null);
  useEnterAnimation(root, fadeUp);
  return (
    <h2 ref={root} id={id} className="font-serif text-heading">
      {children}
    </h2>
  );
}
