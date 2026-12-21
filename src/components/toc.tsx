"use client";

import { useCurrentSection } from "@/lib/use-current-section";

type Props = { label: string; sections: readonly { id: string; title: string }[] };

/** Contents in the left margin from lg. They stay on screen and underline the section being read. */
export function Toc({ label, sections }: Props) {
  const current = useCurrentSection(sections.map(({ id }) => `#${id}`).join()) ?? sections[0].id;
  return (
    <nav data-intro="toc" aria-label={label} className="wide pointer-events-none absolute inset-0 hidden lg:block">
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
