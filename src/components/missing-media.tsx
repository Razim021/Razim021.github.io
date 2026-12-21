import { site } from "@/content/site";

/** Holds the place of a photo or video until its file is in public/media. */
export function MissingMedia({ width, height }: { width: number; height: number }) {
  return (
    <p
      className="grid place-items-center font-mono text-small text-secondary"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {site.ui.missingMedia}
    </p>
  );
}
