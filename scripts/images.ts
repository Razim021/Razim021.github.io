import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createCanvas, GlobalFonts, loadImage, type SKRSContext2D } from "@napi-rs/canvas";
import { site, type Work } from "../src/content/site.ts";
import { attention } from "../src/lib/attention.ts";

const plex = import.meta.resolve("@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2");
if (!GlobalFonts.registerFromPath(fileURLToPath(plex), "Plex") ||
    !GlobalFonts.registerFromPath("src/fonts/newsreader-latin-400-opsz.woff2", "Newsreader")) {
  throw new Error("Could not load the share image fonts");
}

const paper = "#fcfcfa";
const ink = "#111111";
const hairline = "#e4e4e0";
const cobalt = "#2b3fd6";
const weights = attention(site.tagline.map(({ vector }) => vector));
const active = Math.floor(weights.length / 2);

function drawMap(ctx: SKRSContext2D) {
  const cell = Math.floor(324 / weights.length);
  const size = cell * weights.length;
  ctx.fillStyle = hairline;
  ctx.fillRect(1136 - size, 290 - size / 2, size + 1, size + 1);
  weights.forEach((row, i) => row.forEach((weight, j) => {
    const x = 1137 - size + j * cell;
    const y = 291 - size / 2 + i * cell;
    ctx.fillStyle = i === active ? "#e7eafb" : weight > 0.15 ? "#eeeeeb" : paper;
    ctx.fillRect(x, y, cell - 1, cell - 1);
    if (i === active) {
      ctx.fillStyle = cobalt;
      ctx.globalAlpha = weight / Math.max(...row);
      ctx.fillRect(x, y, cell - 1, cell - 1);
      ctx.globalAlpha = 1;
    }
  }));
}

// Fit the title to the space beside the map, keeping each word intact.
function drawTitle(ctx: SKRSContext2D, title: string) {
  for (let size = 88; size >= 40; size -= 2) {
    ctx.font = `${size}px Newsreader`;
    ctx.letterSpacing = "-1px";
    const lines: string[] = [];
    for (const word of title.split(" ")) {
      const last = lines.at(-1);
      if (last && ctx.measureText(last + " " + word).width <= 700) lines[lines.length - 1] += " " + word;
      else lines.push(word);
    }
    if (lines.length * size > 324 || lines.some((line) => ctx.measureText(line).width > 700)) continue;
    ctx.fillStyle = ink;
    lines.forEach((line, i) => ctx.fillText(line, 64, 290 + (i + 0.83 - lines.length / 2) * size));
    ctx.letterSpacing = "0px";
    return;
  }
  throw new Error(`Title too long for share image: ${title}`);
}

async function share(work?: Work) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 1200, 630);
  ctx.fillStyle = hairline;
  ctx.fillRect(64, 92, 1072, 1);
  ctx.fillRect(64, 488, 1072, 1);
  ctx.font = "24px Plex";
  ctx.fillStyle = "#5e5e5e";
  ctx.fillText(new URL(site.url).host, 64, 62);
  if (work) {
    ctx.textAlign = "right";
    ctx.fillText(site.name, 1136, 62);
    ctx.textAlign = "left";
  }
  drawMap(ctx);
  drawTitle(ctx, work?.title ?? site.name);

  const result = work?.results[0];
  let x = 64;
  if (result) {
    const number = [result.value, result.unit].filter(Boolean).join(" ");
    ctx.fillStyle = cobalt;
    ctx.font = "48px Plex";
    ctx.fillText(number, x, 568);
    x += ctx.measureText(number).width + 24;
  }
  const line = result?.label ?? site.tagline.map(({ word }) => word).join(" ");
  ctx.fillStyle = ink;
  ctx.font = "40px Newsreader";
  if (x + ctx.measureText(line).width > 1136) throw new Error(`Share caption too long: ${line}`);
  ctx.fillText(line, x, 568);
  await writeFile(`public/share/${work?.slug ?? "home"}.png`, await canvas.encode("png"));
}

await mkdir("public/share", { recursive: true });
await share();
for (const entry of site.work.entries) await share(entry);

const mark = await loadImage("public/favicon.svg");
for (const size of [16, 32, 180]) {
  const canvas = createCanvas(size, size);
  mark.width = mark.height = size;
  canvas.getContext("2d").drawImage(mark, 0, 0, size, size);
  const name = size === 180 ? "apple-touch-icon" : `favicon-${size}`;
  await writeFile(`public/${name}.png`, await canvas.encode("png"));
}
