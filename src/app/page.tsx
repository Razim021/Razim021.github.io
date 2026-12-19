import { AttentionMap } from "@/components/attention-map";
import { CopyEmail } from "@/components/copy-email";
import { TitleBlock } from "@/components/title-block";
import { site } from "@/content/site";

export default function Home() {
  const { label, ...contact } = site.contact;
  return (
    <main id="main" className="pb-18">
      <TitleBlock title={site.name} meta={[...site.meta, { label, value: <CopyEmail {...contact} /> }]} />
      <AttentionMap tokens={site.tagline} label={site.ui.map} />
    </main>
  );
}
