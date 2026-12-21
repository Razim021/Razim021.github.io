import { existsSync } from "node:fs";
import { join } from "node:path";

/** Checked while the site builds, so a missing file becomes a placeholder instead of a broken image. */
export const hasMedia = (file: string) => existsSync(join(process.cwd(), "public/media", file));
