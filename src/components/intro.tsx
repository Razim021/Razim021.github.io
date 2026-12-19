"use client";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(SplitText);

/** Load animation: the title rises line by line out of a mask, then the metadata fades in. */
export function Intro({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const title = root.current!.querySelector("[data-intro=title]")!;
    const meta = root.current!.querySelector("[data-intro=meta]")!;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      let cancelled = false;
      // Lines can only be measured once the real font is in.
      document.fonts.ready.then(() => {
        // The CSS fallback has already shown the text. Don't hide what someone is reading.
        if (cancelled || getComputedStyle(title).opacity === "1") return;
        context.add(() => {
          const split = SplitText.create(title, { type: "lines", mask: "lines" });
          gsap
            .timeline({ onComplete: () => split.revert() })
            .set(title, { animation: "none", opacity: 1 })
            .from(split.lines, { yPercent: 100, duration: 0.7, ease: "power3.out", stagger: 0.06 })
            .fromTo(meta, { animation: "none", opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.45);
        });
      });
      return () => {
        cancelled = true;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
