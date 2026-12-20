import type { ReactNode } from "react";

type Props = { id: string; title: string; space?: string; inText?: boolean; children: ReactNode };

/** From lg: margin, text, margin (220, 600 and 220px). The heading is in the left margin, or `inText` above the text.
    Narrower screens have one column. */
export function Section({ id, title, space = "mt-12 sm:mt-20", inText, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`wide scroll-mt-4 ${space} lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,30fr)_minmax(0,11fr)] lg:items-baseline`}
    >
      <h2 id={`${id}-title`} className={`font-serif text-heading ${inText ? "lg:col-start-2" : ""}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
