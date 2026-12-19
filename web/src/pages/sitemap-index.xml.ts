import type { APIRoute } from "astro";
import { ORIGIN, getLatestSitemapLastmod } from "../data/sitemapMeta";

export const GET: APIRoute = () => {
  const lastmod = getLatestSitemapLastmod();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${ORIGIN}/sitemap-0.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
