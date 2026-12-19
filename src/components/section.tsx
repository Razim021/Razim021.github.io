import type { ReactNode } from "react";
import { SectionHeading } from "./section-heading";

/** From lg: margin, text, margin (220, 600 and 220px) with the heading in the left margin. Narrower: one column. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="wide mt-18 sm:mt-30 lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,30fr)_minmax(0,11fr)] lg:items-baseline"
    >
      <SectionHeading id={`${id}-title`}>{title}</SectionHeading>
      {children}
    </section>
  );
}
