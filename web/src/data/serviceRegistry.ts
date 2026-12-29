import type { Lang, Pillar } from "./siteContent";

export type ServiceRouteStatus = "published" | "planned";
export type ServiceTrackGroup = "core-service" | "technical" | "web-design" | "apps" | "engineering";

export interface ServiceRouteEntry {
  id: string;
  lang: Lang;
  pillar: Pillar;
  group: ServiceTrackGroup;
  path: string;
  /** Exact-keyword internal link anchor (Rule 64: عین کلمه کلیدی صفحه مقصد) */
  anchor: string;
  /** Short honest description used on PillarHub overview cards (whether published or planned) */
  summary: string;
  /** Concise capability tags */
  tags: string[];
  /** Paired language URL if one exists (hreflang only emitted when BOTH sides are published) */
  pairPath?: string;
  status: ServiceRouteStatus;
  /** ISO date updated when published (used for single-language sitemap lastmod) */
  lastmod?: string;
  /** Show in the PillarHub top overview/services strip */
  showInHubStrip?: boolean;
  /** Label shown on CTA when published */
  ctaLabel?: string;
}

/**
 * Breadcrumb segment labels for ALL live and planned expansion slugs.
 * Merged into BaseLayout.astro so every future page automatically gets valid BreadcrumbList JSON-LD.
 */
export const EXPANSION_SEGMENT_LABELS: Record<string, { en: string; fa: string }> = {
  // Phase A: Core SEO Services
  services: { en: "SEO Services", fa: "خدمات سئو سایت" },
  consulting: { en: "Consulting", fa: "مشاوره تخصصی" },
  pricing: { en: "Pricing & Scope", fa: "تعرفه و قیمت" },
  "on-page": { en: "On-Page SEO", fa: "سئو داخلی" },
  "keyword-research": { en: "Keyword Research", fa: "تحقیق کلمات کلیدی" },
  "site-speed": { en: "Site Speed & CWV", fa: "بهینه‌سازی سرعت سایت" },
  // Phase B & D: Web Design Pillar & Sub-types
  "web-design": { en: "Web Design", fa: "طراحی سایت" },
  custom: { en: "Custom Web Design", fa: "طراحی سایت اختصاصی" },
  corporate: { en: "Corporate", fa: "سایت شرکتی" },
  ecommerce: { en: "E-Commerce", fa: "سایت فروشگاهی" },
  personal: { en: "Personal & Portfolio", fa: "سایت شخصی" },
  multilingual: { en: "Multilingual Websites", fa: "سایت چندزبانه" },
  "landing-page": { en: "Landing Page Design", fa: "طراحی لندینگ پیج" },
  redesign: { en: "Website Redesign", fa: "بازطراحی سایت" },
  "web-app": { en: "Web Applications", fa: "طراحی وب اپلیکیشن" },
  support: { en: "Website Support", fa: "پشتیبانی سایت" },
  wordpress: { en: "WordPress", fa: "وردپرس" },
  // Phase C: Developer & App Split
  "app-development": { en: "App Development", fa: "طراحی اپلیکیشن" },
  "android-kotlin": { en: "Android & Kotlin", fa: "برنامه‌نویسی اندروید و کاتلین" },
  "kotlin-multiplatform": { en: "Kotlin Multiplatform", fa: "کاتلین مالتی‌پلتفرم" },
  "python-automation": { en: "Python & Web Scraping", fa: "برنامه‌نویسی پایتون و وب اسکرپینگ" },
  "ai-automation": { en: "AI Automation & Agents", fa: "اتوماسیون هوش مصنوعی" },
  "desktop-apps": { en: "Desktop Applications", fa: "نرم‌افزار دسکتاپ" },
  "app-pricing": { en: "App Pricing", fa: "هزینه ساخت اپلیکیشن" },
  // Phase D: Additional SEO Sub-types & Close/Mergeable
  "off-page": { en: "Off-Page SEO", fa: "سئو خارجی و لینک‌سازی" },
  "local-seo": { en: "Local SEO", fa: "سئو محلی" },
  international: { en: "International SEO", fa: "سئو بین‌المللی و انگلیسی" },
  "ai-search-geo": { en: "AI Search & GEO", fa: "سئو هوش مصنوعی (GEO)" },
  "site-audit": { en: "Site Audit", fa: "آنالیز سئو سایت" },
  strategy: { en: "SEO Strategy", fa: "تدوین استراتژی سئو" },
  "content-seo": { en: "Content SEO", fa: "سئو محتوا" },
};

/**
 * Single source of truth for live and phased-expansion service routes.
 *
 * INVARIANT:
 * - Only entries with status === "published" emit internal <a href> links, sitemap entries,
 *   and reciprocal hreflang tags.
 * - Entries with status === "planned" NEVER emit dead links or "coming soon" thin pages;
 *   they power honest non-linked scope cards on PillarHub until each page is written,
 *   reviewed by the Owner, and flipped to "published".
 */
export const SERVICE_REGISTRY: ReadonlyArray<ServiceRouteEntry> = [
  // =========================================================================
  // PERSIAN SEO PILLAR (/fa/seo/)
  // =========================================================================
  {
    id: "FA-21",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/services/",
    pairPath: "/seo/services/",
    anchor: "خدمات سئو سایت",
    summary: "اجرای کامل سئو برای دیده‌شدن در جستجوهای واقعی مشتریان؛ برنامه مشخص، تحویل گزارش کار پایان هر ماه و شروع بازه قرارداد از ۲۵ میلیون تومان ماهانه.",
    tags: ["از ۲۵ میلیون ماهانه", "گزارش کار شفاف", "همکاری مستقیم"],
    status: "published",
    lastmod: "2026-12-29T14:50:00Z",
    showInHubStrip: true,
    ctaLabel: "جزئیات خدمات سئو سایت ←",
  },
  {
    id: "FA-22",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/consulting/",
    pairPath: "/seo/consulting/",
    anchor: "مشاوره سئو",
    summary: "جلسه آنلاین Google Meet (۳.۵ م)، کرال کامل و گزارش مشکلات با آمار واقعی سرچ کنسول (از ۸ م) و نظارت بر تیم داخلی (۱۰ تا ۱۵ م ماهانه).",
    tags: ["Google Meet · ۳.۵ م", "کرال و گزارش · از ۸ م", "Read‑Only سرچ کنسول"],
    status: "published",
    lastmod: "2026-12-29T18:00:00Z",
    showInHubStrip: true,
    ctaLabel: "شرایط مشاوره سئو ←",
  },
  {
    id: "FA-23",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/pricing/",
    anchor: "تعرفه خدمات سئو",
    summary: "برآورد شفاف هزینه بر اساس حجم صفحات، وضعیت فنی فعلی و میزان رقابت حوزه؛ بدون پکیج‌های آماده و غیرواقعی.",
    tags: ["قیمت سئو سایت", "برآورد شفاف", "قرارداد هدفمند"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "مشاهده تعرفه خدمات سئو ←",
  },
  {
    id: "FA-24",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/on-page/",
    pairPath: "/seo/on-page/",
    anchor: "خدمات سئو داخلی",
    summary: "بهینه‌سازی عنوان‌های سئو، ساختار هدینگ‌ها، لینک‌سازی داخلی دقیق با انکر استاندارد و ارتقای پوشش معنایی صفحات.",
    tags: ["سئو داخلی", "لینک‌سازی داخلی", "بهینه‌سازی هدینگ"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "بررسی خدمات سئو داخلی ←",
  },
  {
    id: "FA-25",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/keyword-research/",
    pairPath: "/seo/keyword-research/",
    anchor: "تحقیق کلمات کلیدی",
    summary: "استخراج تقاضای واقعی جستجو در بازار ایران، تفکیک نیت کاربر و خوشه‌بندی دقیق پیش از تولید هر صفحه یا مقاله.",
    tags: ["کیورد ریسرچ", "تفکیک نیت جستجو", "داده‌های SEO Signal"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "روش تحقیق کلمات کلیدی ←",
  },
  {
    id: "FA-26",
    lang: "fa",
    pillar: "seo",
    group: "core-service",
    path: "/fa/seo/site-speed/",
    pairPath: "/seo/site-speed/",
    anchor: "بهینه‌سازی سرعت سایت",
    summary: "بهبود شاخص‌های Core Web Vitals، کاهش حجم فایل‌های مسدودکننده رندر و اصلاح سرعت پاسخ سرور روی موبایل و دسکتاپ.",
    tags: ["افزایش سرعت سایت", "Core Web Vitals", "LCP و INP"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "روش بهینه‌سازی سرعت سایت ←",
  },
  // Existing live FA SEO specialization tracks
  {
    id: "FA-09",
    lang: "fa",
    pillar: "seo",
    group: "technical",
    path: "/fa/seo/technical-audit/",
    pairPath: "/seo/technical-audit/",
    anchor: "سئو تکنیکال",
    summary: "مقایسه سورس خام HTML با DOM رندرشده، پاک‌سازی زنجیره ریدایرکت‌ها، کنترل ایندکس‌پذیری و پیاده‌سازی داده‌های ساختاریافته.",
    tags: ["سورس خام و DOM", "زنجیره ریدایرکت", "اسکیما و GEO"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "بررسی روش سئو تکنیکال ←",
  },
  {
    id: "FA-10",
    lang: "fa",
    pillar: "seo",
    group: "technical",
    path: "/fa/seo/website-architecture/",
    pairPath: "/seo/website-architecture/",
    anchor: "معماری سایت",
    summary: "چیدمان چندلایه صفحات بر اساس شواهد واقعی گوگل، کیورد مپینگ بدون تداخل و حفظ اعتبار لینک‌های صفحات قدیمی.",
    tags: ["درخت والد و فرزند", "کنترل کنیبالیزیشن", "حفظ اعتبار URL"],
    status: "published",
    lastmod: "2026-12-29T10:30:00Z",
    ctaLabel: "بررسی معماری سایت ←",
  },
  {
    id: "FA-11",
    lang: "fa",
    pillar: "seo",
    group: "technical",
    path: "/fa/seo/automation/",
    pairPath: "/seo/automation/",
    anchor: "ابزار سئو و اتوماسیون",
    summary: "ساخت کرالرهای پایتونی، تحلیل‌گرهای خودکار سرچ کنسول و پنل‌های سریع FastAPI در مواقعی که ابزارهای آماده دقت کافی ندارند.",
    tags: ["Python", "FastAPI", "Playwright"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "بررسی ابزار و اتوماسیون سئو ←",
  },

  // =========================================================================
  // PERSIAN DEVELOPER & WEB DESIGN PILLAR (/fa/developer/ -> /fa/web-design/)
  // =========================================================================
  {
    id: "FA-27",
    lang: "fa",
    pillar: "dev",
    group: "web-design",
    path: "/fa/web-design/",
    pairPath: "/web-design/",
    anchor: "طراحی سایت",
    summary: "طراحی و کدنویسی سایت اختصاصی، پرسرعت و آماده برای سئو از روز اول؛ بدون قالب‌های سنگین و کدهای اضافه.",
    tags: ["طراحی سایت اختصاصی", "سئومحور", "سرعت بارگذاری بالا"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "مشاهده خدمات طراحی سایت ←",
  },
  {
    id: "FA-31",
    lang: "fa",
    pillar: "dev",
    group: "apps",
    path: "/fa/developer/app-development/",
    pairPath: "/developer/app-development/",
    anchor: "طراحی اپلیکیشن موبایل",
    summary: "ساخت اپلیکیشن موبایل و دسکتاپ با رابط روان فارسی، کارکرد آفلاین و انتشار استاندارد در کافه‌بازار و مایکت.",
    tags: ["سفارش اپلیکیشن", "آفلاین‌محور", "انتشار بازار و مایکت"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "جزئیات طراحی اپلیکیشن ←",
  },
  {
    id: "FA-32",
    lang: "fa",
    pillar: "dev",
    group: "apps",
    path: "/fa/developer/android-kotlin/",
    pairPath: "/developer/kotlin-multiplatform/",
    anchor: "برنامه‌نویسی اندروید و کاتلین",
    summary: "توسعه اپلیکیشن اندروید نیتیو با Jetpack Compose و سیستم‌های کراس‌پلتفرم با Kotlin Multiplatform روی گوشی و دسکتاپ.",
    tags: ["Kotlin Multiplatform", "Jetpack Compose", "اندروید نیتیو"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "برنامه‌نویسی اندروید و کاتلین ←",
  },
  {
    id: "FA-33",
    lang: "fa",
    pillar: "dev",
    group: "engineering",
    path: "/fa/developer/python-automation/",
    pairPath: "/developer/python-automation/",
    anchor: "برنامه‌نویسی پایتون و وب اسکرپینگ",
    summary: "توسعه سرویس‌های پایتون و FastAPI، کرالرهای دقیق، وب اسکرپینگ ساختاریافته و اتوماسیون جریان‌های کاری.",
    tags: ["پایتون", "وب اسکرپینگ", "اتوماسیون و API"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "جزئیات برنامه‌نویسی پایتون ←",
  },
  // Existing live FA Dev specialization tracks
  {
    id: "FA-12",
    lang: "fa",
    pillar: "dev",
    group: "apps",
    path: "/fa/developer/flutter-cross-platform/",
    pairPath: "/developer/flutter-cross-platform/",
    anchor: "برنامه‌نویسی فلاتر",
    summary: "پیاده‌سازی اپلیکیشن‌های روان فارسی و انگلیسی با فلاتر، معماری BLoC و دیتابیس آفلاین Hive روی موبایل و دسکتاپ.",
    tags: ["Flutter + BLoC", "Hive CE", "طراحی دوزبانه RTL"],
    status: "published",
    lastmod: "2026-12-29T10:30:00Z",
    ctaLabel: "بررسی برنامه‌نویسی فلاتر ←",
  },
  {
    id: "FA-13",
    lang: "fa",
    pillar: "dev",
    group: "engineering",
    path: "/fa/developer/architecture-backend-ai/",
    pairPath: "/developer/architecture-backend-ai/",
    anchor: "معماری نرم‌افزار",
    summary: "مرزبندی شفاف ماژول‌ها، رمزنگاری سمت کلاینت، سرویس‌های بک‌اند FastAPI، دیتابیس‌های محلی و تست خودکار.",
    tags: ["معماری ماژولار", "AES-256-GCM", "FastAPI و تست"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "مشاهده معماری نرم‌افزار ←",
  },

  // =========================================================================
  // ENGLISH SEO PILLAR (/seo/)
  // =========================================================================
  {
    id: "EN-21",
    lang: "en",
    pillar: "seo",
    group: "core-service",
    path: "/seo/services/",
    pairPath: "/fa/seo/services/",
    anchor: "Technical SEO Services",
    summary: "End-to-end technical SEO execution grounded in crawl diffs, template-level fixes, and verifiable Search Console tracking.",
    tags: ["Execution", "Crawl Diagnostics", "GSC Tracking"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore Technical SEO Services →",
  },
  {
    id: "EN-22",
    lang: "en",
    pillar: "seo",
    group: "core-service",
    path: "/seo/consulting/",
    pairPath: "/fa/seo/consulting/",
    anchor: "Technical SEO Consulting",
    summary: "Advisory sessions, architecture reviews, and developer-ready technical specs for product teams and independent founders.",
    tags: ["Advisory", "Dev-Ready Specs", "Migration Review"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Review SEO Consulting →",
  },
  {
    id: "EN-23",
    lang: "en",
    pillar: "seo",
    group: "core-service",
    path: "/seo/keyword-research/",
    pairPath: "/fa/seo/keyword-research/",
    anchor: "SEO Keyword Research",
    summary: "SERP-backed keyword discovery, search intent clustering, and cannibalization-free page targeting before content ships.",
    tags: ["Intent Separation", "SERP Proof", "Topic Mapping"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Review Keyword Research →",
  },
  {
    id: "EN-25",
    lang: "en",
    pillar: "seo",
    group: "core-service",
    path: "/seo/site-speed/",
    pairPath: "/fa/seo/site-speed/",
    anchor: "Website Speed Optimization",
    summary: "Core Web Vitals engineering (LCP, INP, CLS), clean static HTML delivery, and asset budgets that hold on real mobile hardware.",
    tags: ["Core Web Vitals", "Static HTML", "Mobile Speed"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore Speed Optimization →",
  },
  {
    id: "EN-09",
    lang: "en",
    pillar: "seo",
    group: "technical",
    path: "/seo/technical-audit/",
    pairPath: "/fa/seo/technical-audit/",
    anchor: "Technical SEO Audit",
    summary: "Compare raw View Source responses against rendered DOM, trace redirect chains, fix index bloat, and validate schema.",
    tags: ["View Source vs DOM", "Redirect Chains", "Schema & GEO"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "Read Technical SEO Audit Guide →",
  },
  {
    id: "EN-10",
    lang: "en",
    pillar: "seo",
    group: "technical",
    path: "/seo/website-architecture/",
    pairPath: "/fa/seo/website-architecture/",
    anchor: "Website Architecture SEO",
    summary: "Design multi-level parent/child hierarchies backed by SERP evidence while preserving historical link equity.",
    tags: ["Keyword Mapping", "Cannibalization Check", "Hreflang"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "Explore Architecture Blueprint →",
  },
  {
    id: "EN-11",
    lang: "en",
    pillar: "seo",
    group: "technical",
    path: "/seo/automation/",
    pairPath: "/fa/seo/automation/",
    anchor: "SEO Automation",
    summary: "Custom Python crawlers, Search Console delta reporters, internal link checks, and the open-source SerpTect engine.",
    tags: ["Python", "FastAPI", "Playwright"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "Review SEO Automation Workflows →",
  },

  // =========================================================================
  // ENGLISH DEVELOPER & WEB DESIGN PILLAR (/developer/ -> /web-design/)
  // =========================================================================
  {
    id: "EN-27",
    lang: "en",
    pillar: "dev",
    group: "web-design",
    path: "/web-design/",
    pairPath: "/fa/web-design/",
    anchor: "SEO-First Web Design",
    summary: "Custom static websites built with clean HTML, accessible motion, and technical SEO baked in from day one.",
    tags: ["Custom Websites", "Astro SSG", "SEO-First"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore SEO-First Web Design →",
  },
  {
    id: "EN-29",
    lang: "en",
    pillar: "dev",
    group: "apps",
    path: "/developer/app-development/",
    pairPath: "/fa/developer/app-development/",
    anchor: "Custom App Development",
    summary: "Offline-first Android, Windows, Linux, and macOS applications built cleanly from architecture to store release.",
    tags: ["Mobile & Desktop", "Offline-First", "Store Releases"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore App Development →",
  },
  {
    id: "EN-30",
    lang: "en",
    pillar: "dev",
    group: "apps",
    path: "/developer/kotlin-multiplatform/",
    pairPath: "/fa/developer/android-kotlin/",
    anchor: "Kotlin Multiplatform Developer",
    summary: "Shared Kotlin business logic, client-side cryptography, and Compose Multiplatform UI across Android and desktop.",
    tags: ["Kotlin Multiplatform", "Compose UI", "Native Android"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore KMP Engineering →",
  },
  {
    id: "EN-31",
    lang: "en",
    pillar: "dev",
    group: "engineering",
    path: "/developer/python-automation/",
    pairPath: "/fa/developer/python-automation/",
    anchor: "Python Automation",
    summary: "Deterministic Python tooling, Playwright/Scrapy crawlers, MCP servers, and FastAPI workspaces with automated tests.",
    tags: ["Python", "Playwright", "FastAPI"],
    status: "planned",
    showInHubStrip: true,
    ctaLabel: "Explore Python Automation →",
  },
  {
    id: "EN-12",
    lang: "en",
    pillar: "dev",
    group: "apps",
    path: "/developer/flutter-cross-platform/",
    pairPath: "/fa/developer/flutter-cross-platform/",
    anchor: "Flutter Cross-Platform Development",
    summary: "Responsive bilingual RTL/LTR Flutter applications backed by BLoC state discipline and fast local Hive persistence.",
    tags: ["Flutter + BLoC", "Hive CE", "Bilingual RTL/LTR"],
    status: "published",
    lastmod: "2026-12-27T02:00:00Z",
    ctaLabel: "Explore Flutter Engineering →",
  },
  {
    id: "EN-13",
    lang: "en",
    pillar: "dev",
    group: "engineering",
    path: "/developer/architecture-backend-ai/",
    pairPath: "/fa/developer/architecture-backend-ai/",
    anchor: "Software Architecture & APIs",
    summary: "Clear module boundaries, client-side AES-256-GCM encryption, Python FastAPI systems, and automated test suites.",
    tags: ["AES-256-GCM", "FastAPI", "Modular Architecture"],
    status: "published",
    lastmod: "2026-12-13T20:55:12Z",
    ctaLabel: "Review System Architecture Craft →",
  },
];

const REGISTRY_BY_PATH = new Map<string, ServiceRouteEntry>(
  SERVICE_REGISTRY.map((entry) => [entry.path, entry])
);

export function isServiceRoutePublished(routePath: string): boolean {
  return REGISTRY_BY_PATH.get(routePath)?.status === "published";
}

/**
 * Safely resolves an internal link target: returns `preferredPath` ONLY when published,
 * otherwise falls back to `fallbackPath` so the live build never emits a broken 404 link.
 */
export function resolveSafeHref(preferredPath: string, fallbackPath: string): string {
  return isServiceRoutePublished(preferredPath) ? preferredPath : fallbackPath;
}

/** Returns true only when BOTH a route and its paired other-language route are published. */
export function hasPublishedPair(routePath: string): boolean {
  const entry = REGISTRY_BY_PATH.get(routePath);
  if (!entry || entry.status !== "published" || !entry.pairPath) return false;
  return isServiceRoutePublished(entry.pairPath);
}

/** Returns the PillarHub scope strip entries (published links + honest non-linked planned capabilities). */
export function getHubScopeItems(lang: Lang, pillar: Pillar): ServiceRouteEntry[] {
  return SERVICE_REGISTRY.filter(
    (entry) => entry.lang === lang && entry.pillar === pillar && entry.showInHubStrip
  );
}

/** Returns ONLY published sibling service routes for automated exact-keyword internal linking. */
export function getPublishedSiblingLinks(
  lang: Lang,
  pillar: Pillar,
  excludePath: string
): Array<{ label: string; href: string }> {
  return SERVICE_REGISTRY.filter(
    (entry) =>
      entry.lang === lang &&
      entry.pillar === pillar &&
      entry.status === "published" &&
      entry.path !== excludePath
  ).map((entry) => ({
    label: lang === "fa" ? `${entry.anchor} ←` : `${entry.anchor} →`,
    href: entry.path,
  }));
}

/**
 * Returns published expansion routes that are NOT already in sitemapMeta's base BILINGUAL_ROUTES.
 * Supports single-language FA-only (or EN-only) pages without broken hreflang, and automatically
 * upgrades to reciprocal hreflang the moment both counterparts become published.
 */
const BASE_LIVE_PATHS = new Set([
  "/seo/technical-audit/",
  "/fa/seo/technical-audit/",
  "/seo/website-architecture/",
  "/fa/seo/website-architecture/",
  "/seo/automation/",
  "/fa/seo/automation/",
  "/developer/flutter-cross-platform/",
  "/fa/developer/flutter-cross-platform/",
  "/developer/architecture-backend-ai/",
  "/fa/developer/architecture-backend-ai/",
]);

export function getPublishedExpansionRoutes(): ServiceRouteEntry[] {
  return SERVICE_REGISTRY.filter(
    (entry) => entry.status === "published" && !BASE_LIVE_PATHS.has(entry.path)
  );
}
