import { AttentionMap } from "@/components/attention-map";
import { CopyEmail } from "@/components/copy-email";
import { Section } from "@/components/section";
import { Sidenote } from "@/components/sidenote";
import { TitleBlock } from "@/components/title-block";
import { WorkEntry } from "@/components/work-entry";
import { site } from "@/content/site";

export default function Home() {
  const { abstract, work } = site;
  const { label, ...contact } = site.contact;
  return (
    <main id="main" className="pb-18">
      <TitleBlock title={site.name} meta={[...site.meta, { label, value: <CopyEmail {...contact} /> }]} />
      <AttentionMap tokens={site.tagline} label={site.ui.map} />

      <Section id="abstract" title={abstract.title}>
        <p className="mt-4 max-w-text lg:col-start-2 lg:mt-0">{abstract.text}</p>
        <Sidenote>{abstract.note}</Sidenote>
      </Section>

      <Section id="work" title={work.title}>
        {work.entries.map((entry, i) => (
          <WorkEntry key={entry.slug} work={entry} number={i + 1} />
        ))}
      </Section>
    </main>
  );
}
