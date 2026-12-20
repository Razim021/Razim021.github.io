import type { ReactNode } from "react";
import { SectionHeading } from "./section-heading";

type Props = { id: string; title: string; space?: string; inText?: boolean; children: ReactNode };

/** From lg: margin, text, margin (220, 600 and 220px). The heading is in the left margin, or `inText` above the text.
    Narrower screens have one column. */
export function Section({ id, title, space = "mt-12 sm:mt-20", inText, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`wide ${space} lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,30fr)_minmax(0,11fr)] lg:items-baseline`}
    >
      <SectionHeading id={`${id}-title`} inText={inText}>
        {title}
      </SectionHeading>
      {children}
    </section>
  );
}
