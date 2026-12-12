import type { APIRoute } from "astro";

const ORIGIN = "https://erfanhita.com";

const EN_PATHS = [
  "/",
  "/seo/",
  "/seo/technical-audit/",
  "/seo/website-architecture/",
  "/seo/automation/",
  "/developer/",
  "/developer/flutter-cross-platform/",
  "/developer/architecture-backend-ai/",
  "/projects/",
  "/projects/serptect/",
  "/projects/arzhiva/",
  "/projects/rata-note/",
  "/projects/babri-khan/",
  "/case-studies/",
  "/blog/",
  "/about/",
  "/contact/",
];

const STANDALONE_PATHS = [
  "/blog/view-source-vs-rendered-dom-audit/",
  "/fa/blog/what-is-flutter-and-when-to-use-it/",
];

export const GET: APIRoute = () => {
  const urls: string[] = [];

  for (const enPath of EN_PATHS) {
    const faPath = enPath === "/" ? "/fa/" : `/fa${enPath}`;
    const enUrl = `${ORIGIN}${enPath}`;
    const faUrl = `${ORIGIN}${faPath}`;

    for (const loc of [enUrl, faUrl]) {
      urls.push(`  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="fa" href="${faUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`);
    }
  }

  for (const path of STANDALONE_PATHS) {
    urls.push(`  <url>
    <loc>${ORIGIN}${path}</loc>
  </url>`);
  }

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
