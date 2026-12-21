import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Drawing } from "@/content/site";

export const hasMedia = (file: string) => existsSync(join(process.cwd(), "public/media", file));

/** Keep placeholders in development. In the export, omit missing figures before numbering them. */
export function showFigure(drawing: Drawing | { kind: "image"; name: string }) {
  if (process.env.NODE_ENV !== "production") return true;
  if (drawing.kind === "image") return hasMedia(`${drawing.name}.jpg`);
  if (drawing.kind === "video") return hasMedia(`${drawing.name}.mp4`);
  return true;
}
