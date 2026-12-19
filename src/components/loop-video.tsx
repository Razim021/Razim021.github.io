"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { BrowserFrame } from "./browser-frame";

type Props = {
  file: string; // path without extension: .webm, .mp4 and .jpg (poster) sit side by side
  width: number;
  height: number;
  address: string;
  label: string;
  pause: string;
  play: string;
};

/** A silent loop that plays only while visible. Under reduced motion it waits for the visitor to press play. */
export function LoopVideo({ file, width, height, address, label, pause, play }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const choice = useRef<boolean>(undefined); // what the visitor pressed last
  const [playing, setPlaying] = useState(false); // what the player really does: browsers may refuse to autoplay

  useEffect(() => {
    const element = video.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && (choice.current ?? !reduced)) element.play().catch(() => {}); // the poster stays
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const toggle = () => {
    const element = video.current!;
    choice.current = element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };

  return (
    <BrowserFrame
      address={address}
      control={
        // Above the link that covers the figure, and filling the end of the bar, so it is easy to hit.
        <button type="button" onClick={toggle} className="relative z-1 -my-2 -mr-4 px-4 py-2 text-ink">
          {playing ? pause : play}
        </button>
      }
    >
      <video
        ref={video}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        muted
        loop
        playsInline
        preload="none"
        poster={`${file}.jpg`}
        width={width}
        height={height}
        aria-label={label}
        className="block h-auto w-full"
      >
        <source src={`${file}.webm`} type="video/webm" />
        <source src={`${file}.mp4`} type="video/mp4" />
      </video>
    </BrowserFrame>
  );
}
