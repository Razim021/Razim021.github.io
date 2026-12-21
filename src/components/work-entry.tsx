import Link from "next/link";
import { site, type Work } from "@/content/site";
import { Arrow } from "./arrow";
import { Badge } from "./badge";
import { Drawn } from "./drawn";
import { Figure } from "./figure";
import { KeyResults } from "./key-results";

export function WorkEntry({ work, number, figureNumber }: { work: Work; number: number; figureNumber: number }) {
  const href = `/work/${work.slug}/`;
  const link = "slide-line text-cobalt";
  return (
    <article
      data-stagger
      aria-labelledby={work.slug}
      className="mt-12 lg:col-span-full lg:grid lg:grid-cols-subgrid lg:items-baseline [article+&]:mt-18 sm:[article+&]:mt-30"
    >
      <h3 id={work.slug} className="flex gap-3 font-serif text-work lg:relative lg:col-start-2 lg:block">
        <span className="lg:absolute lg:right-full lg:mr-4">{number}</span>
        <span className="text-balance">
          {work.title}
          {work.badge && (
            <span className="ml-3">
              <Badge>{work.badge}</Badge>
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

      {figureNumber > 0 && (
        <Figure number={figureNumber} caption={work.figure.caption} href={href}>
          <Drawn {...work.figure} />
        </Figure>
      )}

      <KeyResults results={work.results} />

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
