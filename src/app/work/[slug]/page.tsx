import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { Drawn } from "@/components/drawn";
import { Figure } from "@/components/figure";
import { KeyResults } from "@/components/key-results";
import { Section } from "@/components/section";
import { Sidenote } from "@/components/sidenote";
import { TitleBlock } from "@/components/title-block";
import { Toc } from "@/components/toc";
import { site, type Block, type Work } from "@/content/site";
import { showFigure } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/work/[slug]">;

const works = site.work.entries;

export const dynamicParams = false;
export const generateStaticParams = () => works.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug)!;
  return pageMetadata(work);
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  const { title, badge, summary, tags, links, results, study } = works[index];
  const labels = site.study.meta;
  const meta = [
    { label: labels.role, value: study.role },
    { label: labels.team, value: study.team },
    { label: labels.date, value: study.date },
    {
      label: labels.stack,
      value: tags.map((tag, i) => [
        i > 0 && " ",
        <span key={tag} className="whitespace-nowrap">
          {tag}
          {i < tags.length - 1 && ","}
        </span>,
      ]),
    },
    {
      label: labels.links,
      value: links.length > 0 && (
        <ul>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="slide-line text-cobalt">
                {label}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  ].filter(({ value }) => value);

  const sections = site.study.sections
    .map(({ id, title }) => ({
      id,
      title,
      blocks: study[id].filter((block) => typeof block === "string" || !("figure" in block) || showFigure(block.figure)),
    }))
    .filter(({ blocks, id }) => blocks.length > 0 || (id === "results" && results.length > 0));
  const figures: Block[] = sections.flatMap(({ blocks }) => blocks).filter((b) => typeof b === "object" && "figure" in b);

  return (
    <main id="main">
      <article>
        <TitleBlock title={title} badge={badge} summary={summary} meta={meta} size="text-article" alignToText />
        <div className="relative">
          <Toc label={site.study.contents} sections={sections.map(({ id, title }) => ({ id, title }))} />
          {sections.map(({ id, title, blocks }) => (
            <Section key={id} id={id} title={title} inText>
              {id === "results" && <KeyResults results={results} />}
              {blocks.map((block, i) => (
                <StudyBlock key={i} block={block} figure={figures.indexOf(block) + 1} />
              ))}
            </Section>
          ))}
        </div>
      </article>

      <nav
        data-stagger
        aria-label={site.study.more}
        className="wide mt-18 grid gap-8 border-t border-hairline pt-8 sm:mt-30 sm:grid-cols-2"
      >
        {index > 0 && <Neighbor work={works[index - 1]} rel="prev" />}
        {index < works.length - 1 && <Neighbor work={works[index + 1]} rel="next" />}
      </nav>
    </main>
  );
}

function StudyBlock({ block, figure }: { block: Block; figure: number }) {
  const paragraph = "mt-4 max-w-text [:is(dl,figure)+&]:mt-8 lg:col-start-2";
  if (typeof block === "string") return <p className={paragraph}>{block}</p>;
  if ("text" in block) {
    return (
      <>
        <p className={paragraph}>{block.text}</p>
        <Sidenote>{block.note}</Sidenote>
      </>
    );
  }
  if ("list" in block) {
    return (
      <dl data-stagger className="mt-4 max-w-text space-y-3 lg:col-start-2">
        {block.list.map(({ label, text }) => (
          <div key={label} className="sm:grid sm:grid-cols-[9.5rem_1fr] sm:items-baseline">
            <dt className="font-mono text-small text-secondary">{label}</dt>
            <dd className="leading-snug">{text}</dd>
          </div>
        ))}
      </dl>
    );
  }
  const { caption, ...drawing } = block.figure;
  const narrow = drawing.kind === "pipeline" || (drawing.kind === "bars" && drawing.panels.length === 1);
  return (
    <Figure
      number={figure}
      caption={caption}
      besideContents
      narrow={narrow}
      imageWidth={drawing.kind === "image" ? drawing.width : undefined}
    >
      <Drawn {...drawing} />
    </Figure>
  );
}

function Neighbor({ work, rel }: { work: Work; rel: "prev" | "next" }) {
  const next = rel === "next";
  return (
    <Link
      href={`/work/${work.slug}/`}
      rel={rel}
      className={`slide-line justify-self-start ${next ? "sm:col-start-2 sm:justify-self-end sm:text-right" : ""}`}
    >
      <span className="block font-mono text-small text-secondary">
        {!next && <Arrow back />}
        {next ? site.study.next : site.study.previous}
        {next && <Arrow />}
      </span>
      <span className="mt-1 block text-balance font-serif text-heading">{work.title}</span>
    </Link>
  );
}
