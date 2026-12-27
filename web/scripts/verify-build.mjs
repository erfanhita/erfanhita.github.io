import fs from "node:fs";
import path from "node:path";

const ORIGIN = "https://erfanhita.com";
const DIST_DIR = path.resolve(import.meta.dirname, "..", "dist");

function walkHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(full, out);
    } else if (entry.name === "index.html") {
      out.push(full);
    }
  }
  return out;
}

function fail(errors) {
  console.error(`\n[verify-build] FAILED with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const errors = [];

if (!fs.existsSync(DIST_DIR)) {
  fail([`Build output directory not found: ${DIST_DIR}`]);
}

const sitemapIndexPath = path.join(DIST_DIR, "sitemap-index.xml");
const sitemap0Path = path.join(DIST_DIR, "sitemap-0.xml");
const robotsPath = path.join(DIST_DIR, "robots.txt");

if (!fs.existsSync(sitemapIndexPath)) errors.push("Missing dist/sitemap-index.xml");
if (!fs.existsSync(sitemap0Path)) errors.push("Missing dist/sitemap-0.xml");
if (!fs.existsSync(robotsPath)) errors.push("Missing dist/robots.txt");

if (errors.length > 0) fail(errors);

const ISO_LASTMOD_RE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}Z)?$/;

const sitemapIndexXml = fs.readFileSync(sitemapIndexPath, "utf8");
if (!sitemapIndexXml.includes(`${ORIGIN}/sitemap-0.xml`)) {
  errors.push("sitemap-index.xml does not reference sitemap-0.xml");
}
const indexLastmodMatch = sitemapIndexXml.match(/<lastmod>(.*?)<\/lastmod>/);
if (!indexLastmodMatch || !ISO_LASTMOD_RE.test(indexLastmodMatch[1].trim())) {
  errors.push(
    `sitemap-index.xml missing or invalid <lastmod> (${JSON.stringify(indexLastmodMatch?.[1] ?? null)})`
  );
}

const robotsTxt = fs.readFileSync(robotsPath, "utf8");
if (!robotsTxt.includes(`Sitemap: ${ORIGIN}/sitemap-index.xml`)) {
  errors.push("robots.txt does not reference sitemap-index.xml");
}

const sitemapXml = fs.readFileSync(sitemap0Path, "utf8");
const sitemapEntries = new Map();
for (const urlBlock of sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const block = urlBlock[1];
  const locMatch = block.match(/<loc>(.*?)<\/loc>/);
  if (!locMatch) {
    errors.push("Sitemap <url> block missing <loc>");
    continue;
  }
  const loc = locMatch[1].trim();
  const lastmodMatch = block.match(/<lastmod>(.*?)<\/lastmod>/);
  if (!lastmodMatch || !ISO_LASTMOD_RE.test(lastmodMatch[1].trim())) {
    errors.push(
      `Sitemap <url> missing or invalid <lastmod> for ${loc} (${JSON.stringify(lastmodMatch?.[1] ?? null)})`
    );
  }
  const alternates = {};
  for (const altMatch of block.matchAll(
    /<xhtml:link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"\s*\/>/g
  )) {
    alternates[altMatch[1]] = altMatch[2];
  }
  if (sitemapEntries.has(loc)) {
    errors.push(`Duplicate <loc> in sitemap-0.xml: ${loc}`);
  }
  sitemapEntries.set(loc, alternates);
}

const htmlFiles = walkHtmlFiles(DIST_DIR);
const distUrls = new Set();
const allowIndexing = process.env.PUBLIC_ALLOW_INDEXING === "true";

// Static redirect stubs served on GitHub Pages for migrated legacy slugs
const STATIC_REDIRECTS = new Map([
  ["/projects/rata-note/", `${ORIGIN}/projects/rata/`],
  ["/fa/projects/rata-note/", `${ORIGIN}/fa/projects/rata/`],
]);

for (const file of htmlFiles) {
  const relDir = path.relative(DIST_DIR, path.dirname(file));
  const routePath = relDir === "" ? "/" : `/${relDir.replace(/\\/g, "/")}/`;
  const expectedUrl = `${ORIGIN}${routePath}`;
  const html = fs.readFileSync(file, "utf8");

  if (STATIC_REDIRECTS.has(routePath)) {
    const targetUrl = STATIC_REDIRECTS.get(routePath);
    if (!html.includes(`url=${targetUrl}`)) {
      errors.push(`${routePath}: static redirect missing meta refresh to ${targetUrl}`);
    }
    if (!html.includes(`<link rel="canonical" href="${targetUrl}"`)) {
      errors.push(`${routePath}: static redirect missing canonical to ${targetUrl}`);
    }
    if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
      errors.push(`${routePath}: static redirect missing noindex robots meta`);
    }
    if (sitemapEntries.has(expectedUrl)) {
      errors.push(`${routePath}: legacy redirect URL must not appear in sitemap-0.xml`);
    }
    continue;
  }

  distUrls.add(expectedUrl);

  // 1. Canonical check
  const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/g)].map(
    (m) => m[1]
  );
  if (canonicals.length !== 1 || canonicals[0] !== expectedUrl) {
    errors.push(`${routePath}: invalid canonical (${JSON.stringify(canonicals)})`);
  }

  // 2. Single H1 check
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) {
    errors.push(`${routePath}: expected 1 <h1>, found ${h1Count}`);
  }

  // 3. Indexing gate check
  const hasNoindexMeta = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
  if (allowIndexing && hasNoindexMeta) {
    errors.push(`${routePath}: unexpected noindex meta while PUBLIC_ALLOW_INDEXING=true`);
  } else if (!allowIndexing && !hasNoindexMeta) {
    errors.push(`${routePath}: missing pre-launch noindex meta while PUBLIC_ALLOW_INDEXING!=true`);
  }

  // 4. Sitemap & Hreflang parity check
  if (!sitemapEntries.has(expectedUrl)) {
    errors.push(`${routePath}: missing from sitemap-0.xml`);
  } else {
    const sitemapAlts = sitemapEntries.get(expectedUrl);
    const htmlAlts = {};
    for (const m of html.matchAll(
      /<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/g
    )) {
      htmlAlts[m[1]] = m[2];
    }

    const sitemapKeys = Object.keys(sitemapAlts).sort();
    const htmlKeys = Object.keys(htmlAlts).sort();
    if (JSON.stringify(sitemapKeys) !== JSON.stringify(htmlKeys)) {
      errors.push(
        `${routePath}: hreflang keys mismatch (HTML=${JSON.stringify(htmlKeys)}, Sitemap=${JSON.stringify(sitemapKeys)})`
      );
    } else {
      for (const k of sitemapKeys) {
        if (sitemapAlts[k] !== htmlAlts[k]) {
          errors.push(
            `${routePath}: hreflang=${k} mismatch (HTML=${htmlAlts[k]}, Sitemap=${sitemapAlts[k]})`
          );
        }
      }
    }
  }

  // 5. JSON-LD schema sanity check
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) {
    errors.push(`${routePath}: missing JSON-LD script`);
    continue;
  }
  try {
    const parsed = JSON.parse(ldMatch[1]);
    const graph = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
    for (const node of graph) {
      const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      if (types.includes("ProfessionalService")) {
        errors.push(`${routePath}: deprecated ProfessionalService schema found`);
      }
      if (
        types.includes("SoftwareSourceCode") &&
        ("operatingSystem" in node || "softwareVersion" in node)
      ) {
        errors.push(
          `${routePath}: SoftwareSourceCode carries SoftwareApplication-only properties`
        );
      }
    }
  } catch (e) {
    errors.push(`${routePath}: invalid JSON-LD (${e.message})`);
  }

  // 6. Image alt-attribute completeness check (every <img> must carry a non-empty alt)
  for (const imgMatch of html.matchAll(/<img\b[^>]*>/gi)) {
    const imgTag = imgMatch[0];
    const altMatch = imgTag.match(/\balt=(["'])([\s\S]*?)\1/i);
    if (!altMatch || !altMatch[2].trim()) {
      errors.push(`${routePath}: <img> missing or empty alt attribute (${imgTag.slice(0, 90)})`);
    }
  }
}

for (const sitemapUrl of sitemapEntries.keys()) {
  if (!distUrls.has(sitemapUrl)) {
    errors.push(`Extra URL in sitemap-0.xml missing from dist/: ${sitemapUrl}`);
  }
}

if (errors.length > 0) fail(errors);

console.log(
  `[verify-build] PASS: ${distUrls.size} built pages match sitemap-0.xml 1:1 (indexing=${allowIndexing ? "OPEN" : "LOCKED"}).`
);
