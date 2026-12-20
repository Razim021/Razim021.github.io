import type { Metadata } from "next";
import { site, type Work } from "@/content/site";

export function pageMetadata(work?: Work): Metadata {
  const title = work ? `${work.title} — ${site.name}` : site.seo.title;
  const description = work?.summary ?? site.seo.description;
  const url = work ? `${site.url}/work/${work.slug}/` : `${site.url}/`;
  const result = work?.results[0];
  const alt = work && result
    ? `${work.title} — ${[result.value, result.unit, result.label].filter(Boolean).join(" ")}`
    : `${site.name} — ${site.tagline.map(({ word }) => word).join(" ")}`;
  const image = { url: `${site.url}/share/${work?.slug ?? "home"}.png`, alt };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: work ? "article" : "website",
      siteName: site.name,
      url,
      title,
      description,
      images: [{ ...image, width: 1200, height: 630, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
