import indexable from "../../data/indexable-paths.json";
import { siteConfig } from "../../site.config";

export const prerender = true;

export function GET() {
  const body = indexable.paths
    .map(
      (path) =>
        `<url><loc>${siteConfig.url}${path}</loc><lastmod>${indexable.lastmod}</lastmod></url>`
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
