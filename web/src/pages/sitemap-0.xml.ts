import type { APIRoute } from "astro";
import { getSitemapEntries } from "../data/sitemapMeta";

export const GET: APIRoute = () => {
  const entries = getSitemapEntries();
  const urls = entries.map((entry) => {
    const lines = [
      `    <loc>${entry.loc}</loc>`,
      `    <lastmod>${entry.lastmod}</lastmod>`,
    ];
    if (entry.alternates) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="en" href="${entry.alternates.en}" />`,
        `    <xhtml:link rel="alternate" hreflang="fa" href="${entry.alternates.fa}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${entry.alternates["x-default"]}" />`
      );
    }
    return `  <url>\n${lines.join("\n")}\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
