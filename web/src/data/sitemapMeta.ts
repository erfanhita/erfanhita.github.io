import { execFileSync } from "node:child_process";
import path from "node:path";
import { FULL_ARTICLES, isArticlePublished } from "./articlesContent";
import { getPublishedExpansionRoutes, hasPublishedPair } from "./serviceRegistry";

export const ORIGIN = "https://erfanhita.com";

export interface SitemapAlternates {
  en: string;
  fa: string;
  "x-default": string;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  alternates?: SitemapAlternates;
}

const BILINGUAL_ROUTES: ReadonlyArray<{ enPath: string; lastmod: string }> = [
  { enPath: "/", lastmod: "2026-12-27T02:00:00Z" },
  { enPath: "/seo/", lastmod: "2026-12-29T10:30:00Z" },
  { enPath: "/seo/technical-audit/", lastmod: "2026-12-13T20:55:12Z" },
  { enPath: "/seo/website-architecture/", lastmod: "2026-12-29T10:30:00Z" },
  { enPath: "/seo/automation/", lastmod: "2026-12-13T20:55:12Z" },
  { enPath: "/developer/", lastmod: "2026-12-29T10:30:00Z" },
  { enPath: "/developer/flutter-cross-platform/", lastmod: "2026-12-29T10:30:00Z" },
  { enPath: "/developer/architecture-backend-ai/", lastmod: "2026-12-13T20:55:12Z" },
  { enPath: "/projects/", lastmod: "2026-12-27T02:00:00Z" },
  { enPath: "/projects/serptect/", lastmod: "2026-12-14T12:23:52Z" },
  { enPath: "/projects/arzhiva/", lastmod: "2026-12-20T18:30:00Z" },
  { enPath: "/projects/arzhiva/privacy/", lastmod: "2026-12-20T18:30:00Z" },
  { enPath: "/projects/rata/", lastmod: "2026-12-27T02:00:00Z" },
  { enPath: "/projects/babri-khan/", lastmod: "2026-12-21T14:40:00Z" },
  { enPath: "/case-studies/", lastmod: "2026-12-13T20:55:12Z" },
  { enPath: "/blog/", lastmod: "2026-12-13T20:55:12Z" },
  { enPath: "/about/", lastmod: "2026-12-27T02:00:00Z" },
  { enPath: "/contact/", lastmod: "2026-12-13T20:55:12Z" },
];

const WEB_ROOT = path.resolve(import.meta.dirname, "..", "..");

function toUtcIsoSeconds(raw: string): string | null {
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString().replace(/\.\d{3}Z$/, "Z");
}

function resolveRouteLastmod(routePath: string, explicitIso: string): string {
  const normalizedExplicit = toUtcIsoSeconds(explicitIso) ?? explicitIso;
  const pageRelPath =
    routePath === "/" ? "src/pages/index.astro" : `src/pages${routePath}index.astro`;

  try {
    const gitRaw = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", pageRelPath],
      {
        cwd: WEB_ROOT,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }
    ).trim();

    if (!gitRaw) {
      return normalizedExplicit;
    }

    const normalizedGit = toUtcIsoSeconds(gitRaw);
    if (!normalizedGit) {
      return normalizedExplicit;
    }

    return new Date(normalizedGit).getTime() > new Date(normalizedExplicit).getTime()
      ? normalizedGit
      : normalizedExplicit;
  } catch {
    return normalizedExplicit;
  }
}

export function getSitemapEntries(): SitemapUrlEntry[] {
  const entries: SitemapUrlEntry[] = [];

  for (const { enPath, lastmod } of BILINGUAL_ROUTES) {
    const faPath = enPath === "/" ? "/fa/" : `/fa${enPath}`;
    const enUrl = `${ORIGIN}${enPath}`;
    const faUrl = `${ORIGIN}${faPath}`;
    const alternates: SitemapAlternates = {
      en: enUrl,
      fa: faUrl,
      "x-default": enUrl,
    };

    entries.push({
      loc: enUrl,
      lastmod: resolveRouteLastmod(enPath, lastmod),
      alternates,
    });
    entries.push({
      loc: faUrl,
      lastmod: resolveRouteLastmod(faPath, lastmod),
      alternates,
    });
  }

  // Phased expansion service pages: single-language (no alternates) until both EN & FA counterparts publish
  for (const route of getPublishedExpansionRoutes()) {
    const loc = `${ORIGIN}${route.path}`;
    const lastmod = toUtcIsoSeconds(route.lastmod || "2026-12-29T10:30:00Z") ?? "2026-12-29T10:30:00Z";
    if (hasPublishedPair(route.path) && route.pairPath) {
      const enUrl = route.lang === "en" ? loc : `${ORIGIN}${route.pairPath}`;
      const faUrl = route.lang === "fa" ? loc : `${ORIGIN}${route.pairPath}`;
      entries.push({
        loc,
        lastmod,
        alternates: { en: enUrl, fa: faUrl, "x-default": enUrl },
      });
    } else {
      entries.push({ loc, lastmod });
    }
  }

  for (const article of Object.values(FULL_ARTICLES).filter(isArticlePublished)) {
    const explicitIso = `${article.updatedDate}T00:00:00Z`;
    entries.push({
      loc: `${ORIGIN}${article.path}`,
      lastmod: resolveRouteLastmod(article.path, explicitIso),
    });
  }

  return entries;
}

export function getLatestSitemapLastmod(entries?: SitemapUrlEntry[]): string {
  const list = entries ?? getSitemapEntries();
  let latest = list[0].lastmod;
  let latestMs = new Date(latest).getTime();

  for (const entry of list.slice(1)) {
    const ms = new Date(entry.lastmod).getTime();
    if (ms > latestMs) {
      latest = entry.lastmod;
      latestMs = ms;
    }
  }

  return latest;
}
