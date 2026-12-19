import type { ReactNode } from "react";
import { Intro } from "./intro";

type Props = { title: string; meta: { label: string; value: ReactNode }[] };

export function TitleBlock({ title, meta }: Props) {
  return (
    <Intro className="wide pt-6 roomy:pt-12">
      <h1 data-intro="title" className="font-serif text-title">
        {title}
      </h1>
      <dl data-intro="meta" className="mt-6 grid grid-cols-2 gap-4 text-note sm:mt-8 sm:text-body md:grid-cols-4">
        {meta.map(({ label, value }) => (
          <div key={label}>
            <dt className="font-mono text-label uppercase text-secondary">{label}</dt>
            <dd className="mt-1 text-balance leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </Intro>
  );
}
