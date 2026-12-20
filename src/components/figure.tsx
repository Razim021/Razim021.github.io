import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

type Props = {
  number: number;
  caption: string;
  href?: string;
  /** Starts at the text column instead of the left margin, which holds the contents in a case study. */
  besideContents?: boolean;
  narrow?: boolean;
  imageWidth?: number;
  children: ReactNode;
};

export function FigureNumber({ number }: { number: number }) {
  return (
    <span className="font-mono text-small text-ink">
      {site.ui.figure} {number}.
    </span>
  );
}

/** A framed figure, wider than the text, with its caption back in the text column. With `href` the frame is clickable. */
export function Figure({ number, caption, href, besideContents, narrow, imageWidth, children }: Props) {
  return (
    <figure
      style={imageWidth ? { maxWidth: imageWidth + 2 } : undefined} // native image width plus the two borders
      className={`mt-8 ${besideContents ? "lg:col-span-2 lg:col-start-2" : "lg:col-span-full lg:grid lg:grid-cols-subgrid"} ${narrow ? "max-w-text" : ""}`}
    >
      <div
        className={`@container relative rounded-frame border border-hairline lg:col-span-full ${href ? "lift" : ""}`}
      >
        {children}
        {/* For the mouse only. Keyboards and screen readers get the text link below the figure. */}
        {href && <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />}
      </div>
      <figcaption className="mt-3 max-w-132 text-caption text-secondary lg:col-start-2">
        <FigureNumber number={number} /> {caption}
      </figcaption>
    </figure>
  );
}
