"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

type Props = { label: string; sections: readonly { id: string; title: string }[] };

/** Contents in the left margin from lg. They stay on screen and underline the section being read. */
export function Toc({ label, sections }: Props) {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const triggers = sections.slice(1).map(({ id }, i) =>
      ScrollTrigger.create({
        // Where the section reaches the upper third of the screen, or the end of the page if it is too short for that.
        start: () => {
          const top = document.getElementById(id)!.getBoundingClientRect().top + scrollY;
          return Math.min(top - innerHeight * 0.3, ScrollTrigger.maxScroll(window) - 1);
        },
        onEnter: () => setCurrent(id),
        onLeaveBack: () => setCurrent(sections[i].id), // the one before
      }),
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, [sections]);

  return (
    <nav aria-label={label} className="wide pointer-events-none absolute inset-0 hidden lg:block">
      <ul className="pointer-events-auto sticky top-18 w-fit space-y-2 pt-1.5 font-mono text-small text-secondary">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === current ? "location" : undefined} className="slide-line aria-[current]:text-ink">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
