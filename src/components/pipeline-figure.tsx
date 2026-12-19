"use client";

import { useRef } from "react";
import type { Stage } from "@/content/site";
import { useEnterAnimation } from "@/lib/use-enter-animation";

/** The arrows draw one after another. */
const flow = (timeline: gsap.core.Timeline, root: HTMLElement) => {
  root.querySelectorAll("svg").forEach((arrow) => {
    const [line, head] = arrow.children;
    timeline
      .from(line, { strokeDashoffset: 1, duration: 0.4, ease: "power2.out" })
      .from(head, { opacity: 0, duration: 0.15 }, "<0.25");
  });
};

/** Left to right from lg. Narrower screens read it top to bottom, from sm with the details beside the names. */
export function PipelineFigure({ stages }: { stages: readonly Stage[] }) {
  const root = useRef<HTMLOListElement>(null);
  useEnterAnimation(root, flow);
  return (
    <ol ref={root} className="flex flex-col p-5 sm:p-8 lg:flex-row lg:items-start">
      {stages.map(({ name, details }, i) => (
        <li key={name} className="sm:grid sm:grid-cols-2 lg:grow lg:grid-cols-[auto_1fr] lg:last:grow-0">
          <p className="font-medium leading-6">{name}</p>
          <ul className="mt-2 space-y-2 font-mono text-label tracking-normal text-secondary sm:mt-1 lg:col-span-2 lg:mt-2">
            {details.map(({ text, marks = 0, rising }) => (
              <li key={text}>
                {marks > 0 && (
                  <span aria-hidden="true" className="mb-1 flex gap-0.5">
                    {Array.from({ length: marks }, (_, m) => (
                      <span
                        key={m}
                        className="size-2 bg-cobalt"
                        style={rising ? { opacity: (m + 1) / marks } : undefined}
                      />
                    ))}
                  </span>
                )}
                {text}
              </li>
            ))}
          </ul>
          {i < stages.length - 1 && (
            <svg
              viewBox="0 0 32 32"
              aria-hidden="true"
              className="my-2 -ml-3 block size-8 rotate-90 fill-none stroke-cobalt lg:col-start-2 lg:row-start-1 lg:-my-1 lg:mx-3 lg:rotate-0 lg:justify-self-center"
            >
              <path d="M0 16.5h31" pathLength={1} strokeDasharray="1 1" />
              <path d="M26 11.5l5 5-5 5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
