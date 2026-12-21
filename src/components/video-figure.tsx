import { site, type Drawing } from "@/content/site";
import { hasMedia } from "@/lib/media";
import { BrowserFrame } from "./browser-frame";
import { LoopVideo } from "./loop-video";
import { MissingMedia } from "./missing-media";

export function VideoFigure({ name, width, height, address, label }: Extract<Drawing, { kind: "video" }>) {
  if (hasMedia(`${name}.mp4`)) {
    return (
      <LoopVideo
        file={`/media/${name}`}
        poster={hasMedia(`${name}.jpg`) ? `/media/${name}.jpg` : undefined}
        webm={hasMedia(`${name}.webm`) ? `/media/${name}.webm` : undefined}
        {...{ width, height, address, label }}
        pause={site.ui.pause}
        play={site.ui.play}
      />
    );
  }
  return (
    <BrowserFrame address={address}>
      <MissingMedia width={width} height={height} />
    </BrowserFrame>
  );
}
