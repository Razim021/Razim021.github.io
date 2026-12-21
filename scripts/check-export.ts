import assert from "node:assert/strict";
import { glob, readFile, unlink } from "node:fs/promises";
import { site } from "../src/content/site.ts";

// Next copies Finder metadata along with public/ on macOS.
for await (const file of glob("out/**/.DS_Store")) await unlink(file);

const sitemap = await readFile("out/sitemap.xml", "utf8");
assert.ok((await readFile("out/robots.txt", "utf8")).includes(`${site.url}/sitemap.xml`));
assert.ok((await readFile("out/404.html", "utf8")).includes(site.notFound.title));

for (const work of [undefined, ...site.work.entries]) {
  const route = work ? `/work/${work.slug}/` : "/";
  const card = `/share/${work?.slug ?? "home"}.png`;
  const html = await readFile(`out${route}index.html`, "utf8");
  assert.ok(!html.includes(site.ui.missingMedia), `Missing media placeholder on ${route}`);
  assert.ok(sitemap.includes(`<loc>${site.url}${route}</loc>`), route);
  assert.ok(html.includes(`rel="canonical" href="${site.url}${route}"`), route);
  assert.ok(html.includes(`property="og:image" content="${site.url}${card}"`), route);
  assert.ok(html.includes(`name="twitter:image" content="${site.url}${card}"`), route);
  const png = await readFile(`out${card}`);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], card);
}
