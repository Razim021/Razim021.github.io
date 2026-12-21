import type { Work } from "@/content/site";

/** Two or three big numbers. Side by side from sm, one per row on phones. */
export function KeyResults({ results }: Pick<Work, "results">) {
  return (
    <dl className="mt-8 [h2+&]:mt-6 grid max-w-text grid-cols-[auto_1fr] gap-x-4 gap-y-3 sm:grid-cols-[10fr_11fr_10fr] sm:gap-x-3 lg:col-start-2">
      {results.map(({ value, unit, label }) => (
        <div
          key={label}
          className="col-span-full grid grid-cols-subgrid items-baseline sm:col-auto sm:flex sm:flex-col-reverse sm:justify-end sm:gap-2"
        >
          <dt className="col-start-2 row-start-1 text-note text-secondary">{label}</dt>
          <dd className="col-start-1 row-start-1 font-mono text-result">
            {value}
            {unit && <span className="ml-2 text-body leading-none tracking-normal">{unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
