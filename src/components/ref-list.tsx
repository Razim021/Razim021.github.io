import type { Entry } from "@/content/site";

/** Set like a list of references: dates on the left, the entry on the right. On phones the dates sit above. */
export function RefList({ entries }: { entries: readonly Entry[] }) {
  return (
    <ul data-stagger className="mt-4 max-w-text space-y-6 lg:col-start-2 lg:mt-0">
      {entries.map(({ dates, title, detail }) => (
        <li key={title} className="sm:grid sm:grid-cols-[9.5rem_1fr] sm:items-baseline">
          <p className="font-mono text-small text-secondary">{dates}</p>
          <div>
            <p className="leading-snug">{title}</p>
            {detail && <p className="mt-1 text-caption text-secondary">{detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
