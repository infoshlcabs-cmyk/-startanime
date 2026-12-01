import { readFileSync, writeFileSync } from "node:fs";

const kept = JSON.parse(readFileSync("data/kept-pages.json", "utf8"));
const catalog = JSON.parse(readFileSync("src/data/franchises.json", "utf8"));
const keptSet = new Set(kept.pages);
const lines = [];
const indexable = ["/", "/about/", "/contact/", "/privacy/"];

for (const franchise of catalog.franchises) {
  indexable.push(`/watch-order/${franchise.slug}/`);
  for (const entry of franchise.entries) {
    if (keptSet.has(entry.id)) continue;
    const targetId = kept.merge[entry.id];
    const target = targetId
      ? `/watch-order/${franchise.slug}/${targetId}/`
      : `/watch-order/${franchise.slug}/`;
    lines.push(`/watch-order/${franchise.slug}/${entry.id}/ ${target} 301`);
  }
}

for (const id of kept.pages) indexable.push(findPath(catalog, id));

const before = [
  "fate-zero",
  "heavens-feel",
  "naruto-shippuden",
  "boruto",
  "bleach-thousand-year-blood-war",
  "jojo-part-5",
  "steel-ball-run",
  "dragon-ball-super",
  "monogatari-off-and-monster-season"
];
for (const slug of before) indexable.push(`/what-to-watch-before/${slug}/`);

for (const slug of ["fate", "monogatari", "toaru", "dragon-ball", "jojo", "naruto"]) {
  indexable.push(`/chronological-order/${slug}/`);
}

for (const slug of ["naruto", "one-piece", "bleach"]) indexable.push(`/filler/${slug}/`);

writeFileSync("public/_redirects", lines.join("\n") + "\n");
writeFileSync(
  "data/indexable-paths.json",
  JSON.stringify({ lastmod: "2026-12-01", paths: indexable }, null, 2) + "\n"
);
console.log(`Redirects ${lines.length}, indexable ${indexable.length}`);

function findPath(catalogFile, id) {
  for (const franchise of catalogFile.franchises) {
    if (franchise.entries.some((entry) => entry.id === id)) {
      return `/watch-order/${franchise.slug}/${id}/`;
    }
  }
  throw new Error(`Kept page ${id} is not in the catalog`);
}
