import Link from "next/link";
import { site, type Drawing, type Work } from "@/content/site";
import { Arrow } from "./arrow";
import { BarFigure } from "./bar-figure";
import { Figure } from "./figure";
import { PipelineFigure } from "./pipeline-figure";
import { VideoFigure } from "./video-figure";

function Drawn(drawing: Drawing) {
  switch (drawing.kind) {
    case "bars":
      return <BarFigure panels={drawing.panels} />;
    case "pipeline":
      return <PipelineFigure stages={drawing.stages} />;
    case "video":
      return <VideoFigure {...drawing} />;
  }
}

export function WorkEntry({ work, number }: { work: Work; number: number }) {
  const href = `/work/${work.slug}/`;
  const link = "slide-line text-cobalt";
  return (
    <article
      aria-labelledby={work.slug}
      className="mt-12 lg:col-span-full lg:grid lg:grid-cols-subgrid lg:items-baseline [article+&]:mt-18 sm:[article+&]:mt-30"
    >
      <h3 id={work.slug} className="flex gap-3 font-serif text-work lg:relative lg:col-start-2 lg:block">
        <span className="lg:absolute lg:right-full lg:mr-4">{number}</span>
        <span className="text-balance">
          {work.title}
          {work.badge && (
            <span className="ml-3 inline-block rounded-frame border border-hairline-strong px-2 py-1 align-middle font-mono text-label uppercase">
              {work.badge}
            </span>
          )}
        </span>
      </h3>
      <ul className="mt-3 flex flex-wrap gap-x-4 font-mono text-label tracking-normal text-secondary lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:block lg:pr-12">
        {work.context.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="mt-4 max-w-text lg:col-start-2">{work.summary}</p>
      <ul
        aria-label={site.ui.tags}
        className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-small text-secondary lg:col-start-2"
      >
        {work.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <Figure number={number} caption={work.figure.caption} href={href}>
        <Drawn {...work.figure} />
      </Figure>

      <dl className="mt-8 grid max-w-text grid-cols-[auto_1fr] gap-x-4 gap-y-3 sm:grid-cols-[10fr_11fr_10fr] lg:col-start-2">
        {work.results.map(({ value, unit, label }) => (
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

      <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 lg:col-start-2">
        <Link href={href} aria-label={`${site.ui.caseStudy}: ${work.title}`} className={link}>
          {site.ui.caseStudy}
          <Arrow />
        </Link>
        {work.links.map(({ label, href }) => (
          <a key={href} href={href} className={link}>
            {label}
          </a>
        ))}
      </p>
    </article>
  );
}
