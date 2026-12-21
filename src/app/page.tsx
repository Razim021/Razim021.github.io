import { About } from "@/components/about";
import { AttentionMap } from "@/components/attention-map";
import { CopyEmail } from "@/components/copy-email";
import { Email } from "@/components/email";
import { RefList } from "@/components/ref-list";
import { Section } from "@/components/section";
import { Sidenote } from "@/components/sidenote";
import { TitleBlock } from "@/components/title-block";
import { WorkEntry } from "@/components/work-entry";
import { site } from "@/content/site";
import { showFigure } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata();

export default function Home() {
  const { abstract, work, experience, education, honors, about, correspondence } = site;
  const figures = work.entries.filter(({ figure }) => showFigure(figure));
  const { label, ...contact } = site.contact;
  return (
    <main id="main">
      <TitleBlock title={site.name} meta={[...site.meta, { label, value: <CopyEmail {...contact} /> }]} />
      <AttentionMap tokens={site.tagline} label={site.ui.map} />

      <Section id="abstract" title={abstract.title}>
        <p className="mt-4 max-w-text lg:col-start-2 lg:mt-0">{abstract.text}</p>
        <Sidenote>{abstract.note}</Sidenote>
      </Section>

      <Section id="work" title={work.title}>
        {work.entries.map((entry, i) => (
          <WorkEntry key={entry.slug} work={entry} number={i + 1} figureNumber={figures.indexOf(entry) + 1} />
        ))}
      </Section>

      <Section id="experience" title={experience.title} space="mt-18 sm:mt-30">
        <RefList entries={experience.entries} />
      </Section>
      <Section id="education" title={education.title} space="mt-12">
        <RefList entries={education.entries} />
      </Section>
      <Section id="honors" title={honors.title} space="mt-12">
        <RefList entries={honors.entries} />
      </Section>

      <Section id="about" title={about.title}>
        <About {...about} number={figures.length + 1} />
      </Section>

      <Section id="correspondence" title={correspondence.title}>
        <address className="@container mt-4 not-italic lg:col-start-2 lg:mt-0">
          <p className="font-serif text-heading">
            <a href={`mailto:${contact.email}`} className="slide-line pb-0.5 text-[min(1em,8.5cqi)] text-cobalt">
              <Email address={contact.email} />
            </a>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {correspondence.links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="slide-line text-cobalt">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </Section>
    </main>
  );
}
