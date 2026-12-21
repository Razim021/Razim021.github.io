"use client";

import { useRef } from "react";
import type { Stage } from "@/content/site";
import { useEnterAnimation } from "@/lib/use-enter-animation";

/** The arrows draw one after another. */
const flow = (timeline: gsap.core.Timeline, root: HTMLElement) => {
  root.querySelectorAll("svg").forEach((arrow) => {
    const [line, head] = arrow.children;
    timeline
      .from(line, { strokeDashoffset: 1, autoRound: false, duration: 0.4, ease: "power2.out" }) // GSAP rounds to whole pixels
      .from(head, { opacity: 0, duration: 0.15 }, "<0.25");
  });
};

/** Left to right in a wide frame. Narrower ones read top to bottom, with the details beside the names where they fit. */
export function PipelineFigure({ stages }: { stages: readonly Stage[] }) {
  const root = useRef<HTMLOListElement>(null);
  useEnterAnimation(root, flow);
  return (
    <ol ref={root} className="flex flex-col p-5 sm:p-8 @min-[60rem]:flex-row @min-[60rem]:items-start">
      {stages.map(({ name, details }, i) => (
        <li
          key={name}
          className="@min-[34rem]:grid @min-[34rem]:grid-cols-[2fr_3fr] @min-[60rem]:grow @min-[60rem]:grid-cols-[auto_1fr] @min-[60rem]:last:grow-0"
        >
          <p className="font-medium leading-6">{name}</p>
          <ul className="mt-2 space-y-2 font-mono text-label tracking-normal text-secondary @min-[34rem]:mt-1 @min-[60rem]:col-span-2 @min-[60rem]:mt-2">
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
              className="my-2 -ml-3 block size-8 rotate-90 fill-none stroke-cobalt @min-[60rem]:col-start-2 @min-[60rem]:row-start-1 @min-[60rem]:-my-1 @min-[60rem]:mx-3 @min-[60rem]:rotate-0 @min-[60rem]:justify-self-center"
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
