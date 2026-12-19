import { site, type Drawing } from "@/content/site";
import { hasMedia } from "@/lib/media";
import { BrowserFrame } from "./browser-frame";
import { LoopVideo } from "./loop-video";

export function VideoFigure({ name, width, height, address, label }: Extract<Drawing, { kind: "video" }>) {
  if (hasMedia(`${name}.mp4`)) {
    return (
      <LoopVideo
        file={`/media/${name}`}
        {...{ width, height, address, label }}
        pause={site.ui.pause}
        play={site.ui.play}
      />
    );
  }
  return (
    <BrowserFrame address={address}>
      <p
        className="grid place-items-center font-mono text-caption text-secondary"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {site.ui.missingMedia}
      </p>
    </BrowserFrame>
  );
}
