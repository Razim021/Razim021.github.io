import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Badge } from "./badge";

type Props = {
  title: string;
  badge?: string;
  summary?: string;
  meta: readonly { label: string; value: ReactNode }[];
  size?: string;
  /** From lg: the first item over the left margin, the last over the right one, the rest over the text between them. */
  alignToText?: boolean;
};

export function TitleBlock({ title, badge, summary, meta, size = "text-title", alignToText }: Props) {
  const between = meta.length - 2;
  return (
    <div className="wide pt-8 sm:pt-12">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {/* Each word rises out of its own mask, so a title on several lines comes in line by line. */}
        <h1 data-intro="title" className={`text-balance font-serif ${size}`}>
          {title.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span>
                <span>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>
        {badge && (
          <div data-intro="meta">
            <Badge>{badge}</Badge>
          </div>
        )}
      </div>
      {summary && (
        <p data-intro="summary" className="mt-4 max-w-180 font-serif text-lead text-secondary sm:mt-6">
          {summary}
        </p>
      )}
      <dl
        data-intro={alignToText ? "rows" : "meta"}
        className={`mt-6 grid grid-cols-2 gap-4 sm:mt-8 md:auto-cols-fr md:grid-flow-col md:grid-cols-none ${alignToText ? "lg:grid-cols-(--columns) lg:gap-0 lg:*:pr-4 lg:*:last:pr-0 lg:*:last:pl-8" : ""}`}
        style={{ "--columns": `11fr repeat(${between}, minmax(0, ${30 / between}fr)) 11fr` } as CSSProperties}
      >
        {meta.map(({ label, value }, i) => (
          <div key={label} className="@container" style={{ "--i": i } as CSSProperties}>
            <dt className="font-mono text-label uppercase text-secondary">{label}</dt>
            <dd className="mt-1 text-balance leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
