import type { Drawing } from "@/content/site";
import { BarFigure } from "./bar-figure";
import { Photo } from "./photo";
import { PipelineFigure } from "./pipeline-figure";
import { VideoFigure } from "./video-figure";

/** What stands inside a figure's frame. */
export function Drawn(drawing: Drawing) {
  switch (drawing.kind) {
    case "bars":
      return <BarFigure panels={drawing.panels} />;
    case "pipeline":
      return <PipelineFigure stages={drawing.stages} />;
    case "video":
      return <VideoFigure {...drawing} />;
    case "image":
      return <Photo {...drawing} />;
  }
}
