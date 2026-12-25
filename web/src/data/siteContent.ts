export type Lang = "en" | "fa";
export type Pillar = "seo" | "dev";

export interface NavCta {
  label: string;
  href: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface ProductShot {
  src: string;
  alt: string;
  caption: string;
  detail: string;
}

export interface ProductSection {
  eyebrow: string;
  heading: string;
  body: string;
}

export interface ProductMetric {
  value: string;
  label: string;
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface ProductDownload {
  os: string;
  title: string;
  meta: string;
  href: string;
  buttonLabel?: string;
}

export interface ProductFeature {
  title: string;
  detail: string;
}

export interface ProductQuickStep {
  title: string;
  detail: string;
}

export interface ProductSecurityTable {
  headers: [string, string];
  rows: Array<[string, string]>;
}

export interface ProductNearbySpotlight {
  eyebrow: string;
  heading: string;
  lead: string;
  desktopShot: ProductShot;
  mobileShot: ProductShot;
  highlights: ProductFeature[];
  comparisonHeading: string;
  comparisonIntro: string;
  comparisonHeaders: [string, string, string];
  comparisonRows: Array<[string, string, string]>;
}

export interface ProjectItem {
  slug: "serptect" | "arzhiva" | "rata-note" | "babri-khan";
  name: string;
  brandSubtitle: string;
  inspectLabel: string;
  archHeading: string;
  logo: {
    src: string;
    alt: string;
  };
  pillar: Pillar;
  pillarHref: string;
  backPillarLabel: string;
  path: string;
  altPath: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  oneLiner: string;
  statusLabel: string;
  statusTone: "dev" | "os" | "rel" | "beta";
  sourceLabel: string;
  sourceTone: "os" | "priv" | "beta";
  stack: string[];
  visualKind: "browser" | "vault" | "phones" | "banner";
  browserLabel?: string;
  heroBanner?: {
    src: string;
    alt: string;
  };
  cardPreview?: {
    src: string;
    alt: string;
    contain?: boolean;
  };
  metrics: ProductMetric[];
  downloadsHeading?: string;
  downloadsSub?: string;
  featuresHeading?: string;
  featuresSub?: string;
  features?: ProductFeature[];
  quickStartHeading?: string;
  quickStartSteps?: ProductQuickStep[];
  securityHeading?: string;
  securityTable?: ProductSecurityTable;
  nearbySpotlight?: ProductNearbySpotlight;
  galleryNote: string;
  landscapeShowcase?: ProductShot;
  desktopScreenshots?: ProductShot[];
  screenshots: ProductShot[];
  downloads?: ProductDownload[];
  sections: ProductSection[];
  relatedLinks: NavCta[];
  licensingNote: string;
  externalLinks: ExternalLink[];
  faq: FaqEntry[];
}

export interface SpecCard {
  tag: string;
  title: string;
  href: string;
  ctaLabel: string;
  summary: string;
  tags: string[];
}

export interface PillarPageData {
  pillar: Pillar;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  portraitAlt: string;
  primaryCta: NavCta;
  secondaryCta: NavCta;
  productsHeading: string;
  productsSub: string;
  specializationsHeading: string;
  specializationsSub: string;
  specializations: SpecCard[];
  noteEyebrow: string;
  noteTitle: string;
  noteBody: string;
  bottomCta: NavCta;
  otherPillarCta: NavCta;
  faq: FaqEntry[];
}

export interface SpecializationPageData {
  key:
    | "technical-audit"
    | "website-architecture"
    | "automation"
    | "flutter-cross-platform"
    | "architecture-backend-ai";
  pillar: Pillar;
  metaTitle: string;
  metaDescription: string;
  path: string;
  altPath: string;
  parentHref: string;
  parentLabel: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: NavCta;
  secondaryCta: NavCta;
  blocks: Array<{
    eyebrow: string;
    heading: string;
    body: string;
    tags?: string[];
  }>;
  deliverablesHeading: string;
  deliverables: string[];
  relatedEyebrow: string;
  relatedTitle: string;
  relatedBody: string;
  relatedPrimary: NavCta;
  relatedLinks: NavCta[];
  backLabel: string;
  faq: FaqEntry[];
}

export interface CaseStudyEntry {
  eyebrow: string;
  title: string;
  dateAndSource: string;
  problem: string;
  method: string;
  findings: string[];
  limitation: string;
  linkLabel: string;
  linkHref: string;
  secondaryLinkLabel: string;
  secondaryLinkHref: string;
  artifactLabel?: string;
  artifactHref?: string;
  artifactExternal?: boolean;
  pillar: Pillar;
}

export interface ArticleSlot {
  pillar: Pillar;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  href: string;
  linkLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}

export const SOCIAL_PROFILES = {
  github: "https://github.com/erfanhita",
  linkedin: "https://www.linkedin.com/in/erfan-hita/",
  telegram: "https://t.me/Erfan_Hita",
  devto: "https://dev.to/erfanhita",
  hashnode: "https://hashnode.com/@erfanhita",
  x: "https://x.com/erfan_hita",
  telegramHandle: "@Erfan_Hita",
  email: "erfan.hita@gmail.com",
} as const;

export const PERSON_JSONLD_EN = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Erfan Hita",
  alternateName: "عرفان هیتا",
  url: "https://erfanhita.com/",
  jobTitle: "Technical SEO Specialist & Software Engineer",
  knowsAbout: [
    "Technical SEO",
    "Website Architecture",
    "Python SEO Automation",
    "Kotlin Multiplatform",
    "Jetpack Compose",
    "Flutter",
  ],
  sameAs: [
    SOCIAL_PROFILES.github,
    SOCIAL_PROFILES.linkedin,
    SOCIAL_PROFILES.telegram,
    SOCIAL_PROFILES.devto,
    SOCIAL_PROFILES.hashnode,
    SOCIAL_PROFILES.x,
  ],
};

export const PERSON_JSONLD_FA = {
  ...PERSON_JSONLD_EN,
  url: "https://erfanhita.com/fa/",
  inLanguage: "fa",
};

export const HOME_COPY = {
  en: {
    metaTitle: "Erfan Hita | Technical SEO & Software Engineering",
    metaDescription:
      "Official bilingual portfolio of Erfan Hita: technical SEO architecture, SerpTect automation, Kotlin Multiplatform, native Android, and Flutter engineering.",
    ledgerHeading: "Systems & Shipped Products",
    ledgerSub: "Product Showcases · Honest Release & Source Status",
  },
  fa: {
    metaTitle: "عرفان هیتا | متخصص سئو و توسعه دهنده نرم افزار",
    metaDescription:
      "وب‌سایت رسمی عرفان هیتا؛ متخصص سئو تکنیکال، معماری سایت، سیستم اتوماسیون سئو سرپتکت و برنامه‌نویسی اپلیکیشن‌های کاتلین و فلاتر.",
    ledgerHeading: "سیستم‌ها و محصولات منتشرشده",
    ledgerSub: "صفحات اختصاصی هر محصول · وضعیت شفاف انتشار و سورس",
  },
} as const;

export const PROJECTS: Record<Lang, ProjectItem[]> = {
  en: [
    {
      slug: "serptect",
      name: "SerpTect",
      brandSubtitle: "Open-Source Technical SEO & Site Architecture Engine",
      inspectLabel: "Inspect SerpTect Engine →",
      archHeading: "Behind the Engine: 170 Core Modules, Per-Site Isolation & 332 Tests",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "SerpTect official emblem",
      },
      pillar: "seo",
      pillarHref: "/seo/",
      backPillarLabel: "Back to SEO Architecture",
      path: "/projects/serptect/",
      altPath: "/fa/projects/serptect/",
      metaTitle: "SerpTect | Technical SEO Automation - Erfan Hita",
      metaDescription:
        "Open-source Python technical SEO crawler and site architecture tool with Scrapy vs Playwright DOM diffs, keyword mapping, GEO scoring, and FastAPI UI.",
      heroTitle: "SerpTect, Open-Source Technical SEO and Crawl Engine",
      heroLead:
        "Stop paying annual crawler fees or juggling five spreadsheets per site. Give Claude Code, Antigravity, or Cursor one prompt to connect 94 self-documenting MCP tools, or run a single CLI command for offline HTML audits, Search Console CSV imports, speed diagnostics, backlink disavow screening, and AI/GEO bot checks.",
      oneLiner:
        "Open-source local technical SEO crawler, 94-tool MCP server, and site architecture workspace with raw vs Playwright DOM diffs, keyword mapping, GSC CSV import, and bilingual EN/FA UI.",
      statusLabel: "v1.2.0 Open Source",
      statusTone: "dev",
      sourceLabel: "Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.11+", "FastAPI (101 Routes)", "94 MCP Tools", "SQLite WAL", "Scrapy + Playwright", "Docker", "pytest (332 Tests)"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=en — SerpTect v1.2.0 Web UI (EN)",
      cardPreview: {
        src: "/images/projects/serptect-en-architecture.webp",
        alt: "SerpTect English FastAPI Web UI displaying imported keywords CSV and site architecture keyword-mapping table",
      },
      metrics: [
        { value: "170 / 236", label: "Core Modules / Python Files" },
        { value: "101", label: "FastAPI Web Routes" },
        { value: "94", label: "Self-Documenting MCP Tools" },
        { value: "332", label: "Automated Tests" },
      ],
      featuresHeading: "What SerpTect Automates for You",
      featuresSub: "1-prompt AI agent setup · Zero recurring cloud crawl seats",
      features: [
        {
          title: "1-Prompt AI Agent Setup (94 MCP Tools + Custom Skills)",
          detail:
            "Built-in operating instructions let Claude Code, Antigravity, Cursor, and Claude Desktop run audits and read your own SKILL.md checklists automatically without manual prompt coaching.",
        },
        {
          title: "Dual-Layer Crawl Audits (Raw HTML vs. Playwright DOM)",
          detail:
            "Catches JavaScript templates that look healthy in a browser yet drop canonical tags, H1s, or internal links at initial HTTP 200.",
        },
        {
          title: "Zero-OAuth Search Console & Keywords CSV Import",
          detail:
            "Upload GSC .zip/.csv exports plus Semrush, Ahrefs, Keyword Planner, KWFinder, or Ubersuggest files straight into isolated SQLite storage with automatic intent tagging.",
        },
        {
          title: "Speed Readiness, Backlink Disavow & Regression Monitor",
          detail:
            "Measures TTFB, HTML weight, compression, and CLS image risks, screens toxic links while protecting trusted domains, and alerts on 404, canonical, noindex, H1, or GEO drops.",
        },
        {
          title: "Site Architecture & Keyword Mapping Without Cannibalization",
          detail:
            "Replaces scattered spreadsheets with one structured page plan: assigns every URL its primary keyword, parent-child hierarchy, live SERP proof, and exact action (keep, optimize, split, merge, 301 redirect, or 410) so two pages never compete for the same query.",
        },
        {
          title: "AI Visibility & GEO Scoring (SchemaGeoAnalyzer)",
          detail:
            "Checks JSON-LD @graph entities, OpenGraph metadata, /llms.txt validity, and robots.txt rules across 27 AI crawlers in one command.",
        },
      ],
      quickStartHeading: "Quick Start in 3 Steps",
      quickStartSteps: [
        {
          title: "Paste 1 Prompt Into Your AI Agent (or Run pip)",
          detail:
            "Tell Claude Code, Antigravity, or Cursor to clone erfanhita/serptect, run pip install -e ., and register serptect mcp-config (optionally with your own SKILL.md folder).",
        },
        {
          title: "Run Real SEO Checks in One Line",
          detail:
            "Use serptect audit <url> --geo --html report.html, serptect speed <url>, serptect gsc import, serptect keywords import, or serptect disavow with zero config files.",
        },
        {
          title: "Launch the Bilingual Web UI or Docker",
          detail:
            "Run serptect demo && serptect web (or docker compose up --build) on 127.0.0.1:8000, inspect DemoTech Store, and click Delete Demo whenever you add your own sites.",
        },
      ],
      galleryNote: "Live English LTR captures from SerpTect v1.2.0 running on isolated synthetic DemoTech Store sample data",
      screenshots: [
        {
          src: "/images/projects/serptect-en-overview.webp",
          alt: "SerpTect English project overview dashboard with Run First Crawl and Star on GitHub controls",
          caption: "Project Overview & One-Click First Crawl (EN)",
          detail:
            "Shows page architecture totals, technical findings, tenant isolation status, and direct access to run a first crawl.",
        },
        {
          src: "/images/projects/serptect-en-architecture.webp",
          alt: "SerpTect English keywords CSV import and site architecture keyword-mapping table",
          caption: "Keywords CSV Import & Site Architecture Map (EN)",
          detail:
            "Imports multi-source keyword CSVs with automatic search-intent tags above a structured parent-child URL table that prevents cannibalization.",
        },
        {
          src: "/images/projects/serptect-en-gsc.webp",
          alt: "SerpTect English Google Search Console CSV import panel showing clicks, impressions, CTR, and position",
          caption: "Search Console CSV / ZIP Import — No OAuth (EN)",
          detail:
            "Loads exported Search Console Queries, Pages, and Dates into local SQLite tagged as first-party measured data so real stats never mix with estimates.",
        },
        {
          src: "/images/projects/serptect-en-toolkit.webp",
          alt: "SerpTect English Speed readiness audit, Backlink Disavow builder, and Regression Watchlist panel",
          caption: "Speed · Disavow · Regression Monitor (EN)",
          detail:
            "Measures TTFB and CLS risks, flags toxic backlink candidates for human review, and watches critical URLs for regressions.",
        },
      ],
      sections: [
        {
          eyebrow: "Built for AI Workflows",
          heading: "170 Core Modules, CLI, 94 MCP Tools & 101 FastAPI Routes",
          body: "Instead of fragile prompt chains, SerpTect splits deterministic crawling (Scrapy), Chromium DOM verification (Playwright), entity checks (SchemaGeoAnalyzer), CLI audits, and 94 self-documenting MCP tools across 170 core modules (236 Python files total) exposed through 101 FastAPI routes.",
        },
        {
          eyebrow: "Provenance & Isolation",
          heading: "Verified Data Labels, Network Safety & Per-Site Isolation",
          body: "Every metric clearly marks its source so real Search Console stats never mix with live crawl observations or third-party estimates. Outbound network requests pass safety checks (SSRFGuard), and path guards (PathGuard) keep each website's local SQLite database isolated on disk.",
        },
        {
          eyebrow: "Public Code Boundary",
          heading: "332 Automated pytest Checks & Green GitHub CI Under Apache 2.0",
          body: "The public Apache 2.0 release ships the full engine, CLI, Docker files, 94-tool MCP server, bilingual FastAPI Web UI, and 332 passing pytest checks (CI on Python 3.11 and 3.12 with Chromium rendering tests). Private client databases and personal SEO skills stay outside Git.",
        },
      ],
      relatedLinks: [
        { label: "Technical SEO Audit Methodology →", href: "/seo/technical-audit/" },
        { label: "Website Architecture & Keyword Mapping →", href: "/seo/website-architecture/" },
        { label: "Python SEO Automation →", href: "/seo/automation/" },
      ],
      licensingNote:
        "SerpTect v1.2.0 is open-source software licensed under Apache 2.0 on GitHub. If it saves you time on technical SEO audits or AI agent workflows, leaving a Star on GitHub helps other engineers and SEOs find the project.",
      externalLinks: [
        { label: "Star & Inspect SerpTect on GitHub ↗", href: "https://github.com/erfanhita/serptect" },
        { label: "View v1.2.0 Release Notes ↗", href: "https://github.com/erfanhita/serptect/releases/tag/v1.2.0" },
      ],
      faq: [
        {
          q: "Can Claude Code, Antigravity, or Cursor run SerpTect without manual explanation?",
          a: "Connected agents discover workflows automatically because SerpTect embeds operating instructions directly on its 94-tool MCP server and exposes get_ai_quickstart_guide with provenance rules and safety checks.",
        },
        {
          q: "Do I need Google Cloud OAuth credentials to view Search Console data?",
          a: "Exporting a .zip or .csv file from Google Search Console (Performance → Export → Download CSV) and importing it via the Web UI or serptect gsc import works with zero OAuth setup.",
        },
        {
          q: "Can I connect my own custom SKILL.md checklists?",
          a: "Passing --skills-dir to serptect mcp-config or setting SERPTECT_GLOBAL_SKILLS_DIR lets your AI agent read personal skills read-only without copying them into the repository.",
        },
        {
          q: "Does SerpTect replace paid backlink or search volume databases?",
          a: "SerpTect replaces recurring local crawler seats, spreadsheet mapping, and GEO/speed checks; for global backlink indexes or third-party volumes, import CSV exports from Ahrefs, Semrush, or GSC.",
        },
        {
          q: "How does SerpTect isolate data when auditing multiple client websites on one machine?",
          a: "Each website lives inside its own isolated SQLite file (tenants/<slug>/data/tenant_seo.db), preventing lock contention and keeping queries, crawl diffs, and reports strictly separated.",
        },
        {
          q: "What happens if an AI coding agent tries to delete tenant records via MCP?",
          a: "Destructive MCP operations enforce explicit confirm=True safety gates so accidental or unreviewed agent calls cannot wipe stored crawl snapshots or architecture plans.",
        },
      ],
    },
    {
      slug: "arzhiva",
      name: "ARZHIVA",
      brandSubtitle: "File Manager & Unlimited Encrypted Telegram Cloud",
      inspectLabel: "Explore ARZHIVA & Download →",
      archHeading: "Behind the App: 934 Kotlin Multiplatform Files, 5 ADRs & 421 Tests",
      logo: {
        src: "/images/projects/arzhiva-icon-sm.webp",
        alt: "ARZHIVA official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/arzhiva/",
      altPath: "/fa/projects/arzhiva/",
      metaTitle: "ARZHIVA | Telegram Cloud Storage - Erfan Hita",
      metaDescription:
        "Back up files to encrypted Telegram cloud with ARZHIVA, free up storage, and send local or cloud files over Wi-Fi even with VPNs active.",
      heroTitle: "ARZHIVA, File Manager, Telegram Cloud, and Wi-Fi Transfer",
      heroLead:
        "Running out of phone or laptop storage and tired of monthly cloud subscriptions? ARZHIVA is an open-source file manager and ad-free LocalSend alternative for Android, Windows, and Linux that encrypts and uploads photos, videos, and large files to unlimited Telegram cloud storage (or S3, WebDAV, SMB, and SFTP drives) so you reclaim device space. With built-in Send Nearby, you can also transfer local or cloud files over Wi-Fi between phone and PC without USB cables or internet data, even while VPN tunnels or mobile hotspots are running.",
      oneLiner:
        "Free open-source Android, Windows, and Linux file manager with encrypted unlimited Telegram cloud storage and VPN-safe Wi-Fi file transfer (Send Nearby) between phone, PC, and cloud drives.",
      statusLabel: "Open Source · v2.0.0",
      statusTone: "os",
      sourceLabel: "GNU AGPLv3",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "AES-256-GCM", "LocalSend v2", "S3 / WebDAV / SMB / SFTP", "Room FTS4"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "ARZHIVA Desktop file manager and encrypted cloud hub interface",
      },
      metrics: [
        { value: "934", label: "Kotlin Source Files" },
        { value: "421", label: "Passing Tests (124 Suites)" },
        { value: "6 Sources", label: "Local, TG, S3, WebDAV, SMB, SFTP" },
        { value: "5 ADRs", label: "Architecture Decisions" },
      ],
      downloadsHeading: "Download Latest Release Directly (v2.0.0)",
      downloadsSub: "Direct v2.0.0 installers for Android, Windows, and Linux (plus universal APK & experimental macOS build on GitHub)",
      featuresHeading: "What ARZHIVA Does for You",
      featuresSub: "Free · Zero intermediary server · GNU AGPLv3",
      features: [
        {
          title: "Unlimited Encrypted Telegram Cloud Storage (Past the 2 GiB Limit)",
          detail:
            "Turn a private Telegram channel into free unlimited cloud storage. Client-side AES-256-GCM locks both file contents and filenames before upload, automatically splitting large files (20+ GiB) into resumable 512 MiB chunks verified with SHA-256.",
        },
        {
          title: "Safe \"Move to Cloud & Free Space\"",
          detail:
            "Review exact file counts and sizes before uploading, then let ARZHIVA verify SHA-256-matched cloud copies so you can free up phone or laptop storage safely in one tap.",
        },
        {
          title: "Instant Local-First File Manager (No Telegram Required)",
          detail:
            "Opens straight to your device folders on first launch with one-tap category views (Photos, Videos, PDFs, Documents, Audio, Archives), inline thumbnails, and hidden system dotfiles filtered out by default.",
        },
        {
          title: "Transfer Files Over Wi-Fi With VPNs On (Send Nearby)",
          detail:
            "Compatible with LocalSend v2 (HTTP and HTTPS on port 53317) to send files from phone to PC or Linux without USB cables or internet data. Stream files straight from Telegram or S3 clouds to nearby devices, save incoming transfers directly into a cloud vault, and isolate LAN traffic so v2ray, Hiddify, Clash, or WireGuard never drops.",
        },
        {
          title: "All Clouds and Network Drives in One App",
          detail:
            "Pair local folders and Telegram channels with AWS S3, Cloudflare R2, Backblaze B2, ArvanCloud, MinIO, WebDAV, home SMB/NAS shares, and SFTP servers inside one workspace.",
        },
        {
          title: "Universal Built-In Previews & Offline FTS4 Search",
          detail:
            "Search across every connected source offline with tags and version history; preview camera RAW photos, SVG, PSD, multi-page PDFs, Office documents, spreadsheets, archives (ZIP, 7z, TAR), SQLite databases, and 70+ code formats.",
        },
      ],
      nearbySpotlight: {
        eyebrow: "BUILT-IN MODULE · SEND NEARBY (LOCALSEND V2)",
        heading: "Transfer Phone, PC & Cloud Files Over Wi-Fi With VPNs Active",
        lead: "Standalone transfer tools break on active VPNs, push ads, or limit you to local storage. Send Nearby inside ARZHIVA works as an ad-free SHAREit and LocalSend alternative for Android, Windows, and Linux that connects phone, laptop, and cloud drives over local Wi-Fi or mobile hotspots.",
        desktopShot: {
          src: "/images/projects/arzhiva-desktop-nearby.webp",
          alt: "ARZHIVA Desktop Send Nearby screen showing live discovery of a phone while VPN Wi-Fi bypass is active",
          caption: "ARZHIVA Desktop Send Nearby (Linux & Windows)",
          detail: "Live Wi-Fi and VPN bypass indicator on 192.168.100.15:53317 detecting a nearby Android phone automatically.",
        },
        mobileShot: {
          src: "/images/projects/arzhiva-mobile-nearby.webp",
          alt: "ARZHIVA Android Send Nearby screen discovering a desktop computer with active VPN Wi-Fi bypass badge",
          caption: "ARZHIVA Android Send Nearby",
          detail: "Mutual discovery while Android VPN stays enabled (key icon in status bar) with customizable save destinations.",
        },
        highlights: [
          {
            title: "Send From Cloud Drives & Save Straight to Cloud",
            detail:
              "Standard Wi-Fi transfer apps only pick files already downloaded on your phone. Inside Send Nearby, pick files directly from Telegram Private Cloud, ArvanCloud/S3 buckets, WebDAV, SMB/NAS, or SFTP and stream them over local Wi-Fi to another phone or PC. For example, you can beam a multi-gigabyte video from your Telegram channel straight to a laptop, or save incoming files into a connected cloud vault without using phone storage.",
          },
          {
            title: "Keep v2ray, Hiddify & WireGuard Internet Alive",
            detail:
              "Active VPN tunnels and mobile hotspots often stop devices from discovering each other or break internet when subnet scans hit tun0. Direct LAN socket binding pins UDP multicast (224.0.0.167:53317) and transfers to physical Wi-Fi and hotspot interfaces, filters out cellular CGNAT routes, prioritizes ARP neighbors, and supports Android 17 ACCESS_LOCAL_NETWORK.",
          },
          {
            title: "LocalSend v2 Interoperability & Reverse-Pull Fallback",
            detail:
              "Two-way discovery works over HTTP or HTTPS with standalone LocalSend clients across Windows, Linux, Android, macOS, and iOS. Between two ARZHIVA devices, a built-in reverse-pull channel activates automatically when a laptop firewall or hotspot AP isolation blocks direct one-way uploads.",
          },
          {
            title: "Always-On Receiver, Global Prompt, Quick Save & PIN",
            detail:
              "Background listening starts when the app opens, incoming transfers trigger a global prompt from any tab (and bring minimized desktop windows forward), SHA-256 checksums verify every batch, and optional Quick Save auto-accept, PIN protection, and manual IP entry handle restricted Wi-Fi networks.",
          },
        ],
        comparisonHeading: "How ARZHIVA Send Nearby Compares to Cables & Other Apps",
        comparisonIntro: "Side-by-side comparison across offline Wi-Fi transfer, cloud integration, and VPN compatibility:",
        comparisonHeaders: ["Transfer Method", "Local Wi-Fi & Cloud Access", "VPN, Hotspot & Firewall Behavior"],
        comparisonRows: [
          [
            "USB Cable",
            "Local device folders only; physical wire required between Android and PC",
            "Not affected by VPNs, though MTP transfers stall on large media batches",
          ],
          [
            "Ad-Supported Apps (SHAREit, Zapya)",
            "Ad-heavy interface with extra permissions; local device storage only",
            "Frequently bundled with tracking; cannot access Telegram, S3, or NAS clouds",
          ],
          [
            "Standalone LocalSend App",
            "Clean, open-source, ad-free local Wi-Fi transfer; local device storage only",
            "Requires manual Allow LAN toggles or disabling WireGuard/hotspots when discovery fails",
          ],
          [
            "ARZHIVA Send Nearby (LocalSend v2)",
            "Ad-free LocalSend v2 plus direct streaming from/to Telegram, S3, WebDAV, NAS & SFTP",
            "Direct Wi-Fi socket bypass keeps VPN internet alive; adds Reverse Pull, Quick Save & PIN",
          ],
        ],
      },
      quickStartHeading: "Quick Start in 3 Steps",
      quickStartSteps: [
        {
          title: "Install and Browse Immediately",
          detail:
            "Download the Android (.apk), Windows (.msi), or Linux (.AppImage / .deb) package and browse local device files right away with zero account setup.",
        },
        {
          title: "Connect Telegram Cloud or Any Drive (Optional)",
          detail:
            "Open Clouds & Drives to connect a private Telegram channel (using your own free api_id and api_hash from my.telegram.org) or any S3, WebDAV, NAS, or SFTP server.",
        },
        {
          title: "Upload, Free Up Space, or Transfer Over Wi-Fi",
          detail:
            "Back up files with Move to Cloud to reclaim storage, send files directly through Send Nearby, or enable the Desktop Local WebDAV Server (127.0.0.1:8551) and Android Files integration.",
        },
      ],
      securityHeading: "Security & Privacy Model",
      securityTable: {
        headers: ["Layer", "How ARZHIVA Protects Your Data"],
        rows: [
          [
            "Zero Intermediary Servers",
            "Your device connects directly to Telegram or your chosen cloud/NAS server. No central ARZHIVA backend or user account exists.",
          ],
          [
            "On-Device Credentials",
            "Cloud keys and sign-in tokens are protected inside the operating system's secure vault (Android Keystore or local desktop encryption).",
          ],
          [
            "Inside Your Telegram Channel",
            "With encryption enabled, both file contents and filenames are locked on your device with AES-256-GCM before upload, so Telegram only sees encrypted blocks.",
          ],
          [
            "Recovery & Deletion Control",
            "Only you hold your recovery passphrase, and deleting a file gives an explicit choice between Trash or permanent deletion from both the app and Telegram.",
          ],
        ],
      },
      galleryNote: "Inside-the-app Compose Multiplatform Desktop windows & Android screens from ARZHIVA",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "ARZHIVA Desktop file manager showing encrypted cloud grid and file inspector panel",
          caption: "Desktop File Explorer & Cloud Inspector (1280x800)",
          detail: "Browse folders, inspect multi-part encrypted chunks, download, rename, or preview files directly from desktop.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "ARZHIVA Desktop Clouds and Drives view showing active vaults and local WebDAV server",
          caption: "Clouds, Drives & Local WebDAV Server",
          detail: "Inspect verified SHA-256 hashes and mount your active encrypted cloud natively via 127.0.0.1:8551 WebDAV.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "ARZHIVA Desktop full-width file grid filtered by Photos, Videos, Documents, Audio, and Archives",
          caption: "One-Tap Category File Browser",
          detail: "Responsive desktop layout with category filters, offline badges, and instant FTS4 local search across sources.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "ARZHIVA Android file manager displaying folders, documents, and quick upload actions",
          caption: "Android File Manager & Cloud Hub",
          detail: "Shared Compose Multiplatform browser tuned cleanly for one-handed local and cloud file management.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "ARZHIVA personal cloud setup screen showing direct Telegram channel storage",
          caption: "Direct Personal Cloud Setup",
          detail: "Zero middleware servers; files split and encrypt locally before entering your private Telegram channel.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "ARZHIVA Sync Phone and PC pairing dialog for transferring credentials and settings with QR code or local PIN",
          caption: "Sync Phone / PC Account (QR & PIN)",
          detail: "Copy channel settings and login sessions between phone and desktop over local Wi-Fi with QR and PIN pairing.",
        },
      ],
      downloads: [
        {
          os: "Android (ARM64)",
          title: "Android APK — Modern Phones",
          meta: "v2.0.0 · arm64-v8a (~35.4 MiB) · Recommended for Android 8+",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0-arm64-v8a-release.apk",
          buttonLabel: "Download Android ARM64 .apk ↓",
        },
        {
          os: "Windows x64",
          title: "Windows Installer (.msi)",
          meta: "v2.0.0 · Bundled JVM + VLC media support · Win 10/11",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0.msi",
          buttonLabel: "Download Windows .msi ↓",
        },
        {
          os: "Linux AppImage",
          title: "Portable Linux (.AppImage)",
          meta: "v2.0.0 · x86_64 universal portable binary for any distro",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0-x86_64.AppImage",
          buttonLabel: "Download .AppImage ↓",
        },
        {
          os: "Ubuntu / Debian",
          title: "Debian Package (.deb)",
          meta: "v2.0.0 · amd64 native installer with desktop entry",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/arzhiva_2.0.0_amd64.deb",
          buttonLabel: "Download .deb ↓",
        },
      ],
      sections: [
        {
          eyebrow: "Shared Core",
          heading: "934 Kotlin Multiplatform Files & Strict Clean Architecture",
          body: "Rewriting cryptography and storage logic per operating system quickly introduces sync bugs. ARZHIVA isolates Presentation -> Domain <- Data across 934 Kotlin files with zero Clean Architecture violations, running all 7 storage backends (Local, Google Drive, Telegram, S3, WebDAV, SMB, SFTP) behind a single StreamingStorageProvider contract.",
        },
        {
          eyebrow: "Resilience & Size",
          heading: "Built for Unstable Networks & Low Device Overhead",
          body: "Transfers pipeline 256 KiB buffers with up to 3 concurrent small-file uploads, detect dropped VPN tunnels within 12 seconds, and resume without re-encrypting chunks. Split ABI packaging keeps the refreshed arm64-v8a Android APK at 35.36 MiB (including bundled media download engine, Vazirmatn fonts, Google Drive, and full EN/FA UI) while desktop playback bounds libVLC memory cleanly.",
        },
        {
          eyebrow: "Documentation & Tests",
          heading: "5 Architecture Decision Records & 421 Passing Tests",
          body: "Key engineering decisions covering KMP boundaries, 20+ GiB chunking, BYOK credentials, and the ARZHIVA 2.0 local-first multi-source model live in 5 ADRs (0001–0005), backed by 421 passing tests across 124 Gradle suites covering Room v21 migrations, FTS4 search, LocalSend v2, and VPN bypass.",
        },
      ],
      relatedLinks: [
        { label: "Flutter & Kotlin Multiplatform Engineering →", href: "/developer/flutter-cross-platform/" },
        { label: "Modular Architecture & AES-256-GCM →", href: "/developer/architecture-backend-ai/" },
        { label: "ARZHIVA Case Study →", href: "/case-studies/" },
      ],
      licensingNote:
        "ARZHIVA v2.0.0+ is open-source copyleft software licensed under GNU AGPLv3 (with upstream TeleDrive Apache 2.0 attribution preserved in NOTICE and THIRD_PARTY_LICENSES). The ARZHIVA brand name, logo, and application ID remain reserved for official releases.",
      externalLinks: [
        { label: "Browse ARZHIVA on GitHub (GNU AGPLv3) ↗", href: "https://github.com/erfanhita/arzhiva" },
        { label: "All GitHub Releases (incl. Universal APK) ↗", href: "https://github.com/erfanhita/arzhiva/releases/latest" },
      ],
      faq: [
        {
          q: "How much Telegram cloud storage does ARZHIVA support?",
          a: "Telegram sets no total storage quota on a private channel, only a 2 GiB single-message limit. ARZHIVA splits and encrypts larger files (20+ GiB) into 512 MiB chunks verified with SHA-256 so they upload cleanly without total-volume caps.",
        },
        {
          q: "Can Telegram read photos, files, or filenames stored with ARZHIVA?",
          a: "With encryption enabled, ARZHIVA locks both file contents and filenames on your device using AES-256-GCM before uploading opaque blocks to your private Telegram channel. No intermediary server exists.",
        },
        {
          q: "Is a Telegram account required to use ARZHIVA?",
          a: "Connecting Telegram is optional because ARZHIVA manages local device folders, external drives (Google Drive, S3, WebDAV, SMB, SFTP), and Wi-Fi transfers without any Telegram account.",
        },
        {
          q: "Why does Telegram cloud ask for a personal api_id, and how do files recover on a new device?",
          a: "Using your own free api_id and api_hash from my.telegram.org links your phone directly to Telegram with zero shared servers; signing in with that account plus your passphrase on a new device restores your cloud folder index.",
        },
        {
          q: "Can I transfer files over Wi-Fi while a VPN or mobile hotspot is active?",
          a: "Send Nearby pins discovery multicast (224.0.0.167:53317) and local transfers directly to physical Wi-Fi and hotspot interfaces so v2ray, Hiddify, Clash, or WireGuard tunnels do not cut internet access. When a strict VPN enforces lockdown blocking all LAN sockets, a banner guides you to enable Allow LAN or connect by IP.",
        },
        {
          q: "Do both devices need ARZHIVA installed for Send Nearby?",
          a: "Standard local transfers speak LocalSend v2 over HTTP and HTTPS, working with standalone LocalSend apps as well; installing ARZHIVA on both devices unlocks direct Cloud-to-Nearby streaming, receive-to-cloud saving, and reverse-pull firewall fallback.",
        },
        {
          q: "Which operating systems have prebuilt installers?",
          a: "Prebuilt v2.0.0 installers (Android arm64-v8a and universal APKs, Windows .msi, Linux .AppImage and .deb) are published directly on GitHub Releases and linked above. An experimental unsigned Apple Silicon macOS (.dmg) CI package is also attached without physical Mac verification yet.",
        },
      ],
    },
    {
      slug: "rata-note",
      name: "Rata",
      brandSubtitle: "Offline Notes, Daily Planner & Pomodoro App",
      inspectLabel: "See Rata Features →",
      archHeading: "Behind the App: Flutter BLoC, Local Hive Storage & Document Engines",
      logo: {
        src: "/images/projects/rata-logo-sm.webp",
        alt: "Rata official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/rata-note/",
      altPath: "/fa/projects/rata-note/",
      metaTitle: "Rata | Offline Notes & Daily Planner - Erfan Hita",
      metaDescription:
        "Offline-first bilingual notes, daily planner, and Pomodoro app for Android with Jalali/Gregorian calendars, Writer Mode, PDF/DOCX/HTML, and voice.",
      heroTitle: "Rata, Offline Notes, Daily Planner, and Pomodoro App",
      heroLead:
        "Keep your notes, daily tasks, schedules, documents, and focus sessions organized in one fast, private workspace. Rata is an offline-first Android app that combines rich bilingual writing, Jalali and Gregorian planning, Pomodoro productivity analytics, and PDF/DOCX/HTML tools with zero external servers.",
      oneLiner:
        "Offline-first Android app for notes, daily planning, to-do lists, Writer Mode, Pomodoro analytics, PDF/DOCX/HTML documents, sketches, and voice memos.",
      statusLabel: "Released · v1.5.0",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "PDF / DOCX / HTML", "Auto EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-live-1.webp",
        alt: "Rata English home workspace displaying quick note summary and daily overview",
      },
      metrics: [
        { value: "v1.5.0", label: "Store Release (+10)" },
        { value: "100%", label: "Offline On-Device Privacy" },
        { value: "EN / FA", label: "Jalali & Gregorian Dates" },
        { value: "PDF / DOCX", label: "Import, Read & Export" },
      ],
      featuresHeading: "What Rata Helps You Organize",
      featuresSub: "No sign-up · Stored strictly on your device",
      features: [
        {
          title: "Multimedia Notes & Chapter Writer Mode",
          detail:
            "Rich-text editing with folders, fast search, inline images, built-in drawing and sketching, inline voice note recording, and chapter navigation for long-form writing.",
        },
        {
          title: "To-Do Lists & Automatic Jalali/Gregorian Calendar",
          detail:
            "Plan daily schedules, checklists, personal events, and local reminder notifications with automatic Jalali/Gregorian calendar switching by language (or manual override).",
        },
        {
          title: "Pomodoro Focus Timer & Productivity Analytics",
          detail:
            "Run focused study and work intervals with ambient background tracks and review productivity analytics to track daily and weekly progress.",
        },
        {
          title: "Built-In PDF Reader & PDF/DOCX/HTML Export",
          detail:
            "Open and read PDFs directly inside Rata, read and edit DOCX documents, and export your notes to clean PDF, DOCX, or HTML files.",
        },
        {
          title: "100% Local Privacy + 7-Day Trash & Offline Backups",
          detail:
            "Every note, recording, and document stays strictly on your device and is never sent to external servers, paired with a 7-day trash bin and offline JSON backup/restore (Merge or Replace All).",
        },
        {
          title: "Clean Mixed-Direction RTL/LTR Typography",
          detail:
            "Keeps English terms and code snippets aligned cleanly inside Persian paragraphs across a modern light and dark interface.",
        },
      ],
      quickStartHeading: "Quick Start in 3 Steps",
      quickStartSteps: [
        {
          title: "Install With Zero Sign-Up",
          detail:
            "Download Rata from Cafe Bazaar or Myket and open straight into your local workspace without creating an account.",
        },
        {
          title: "Set Your Calendar & Start Writing",
          detail:
            "Pick English or Persian (Jalali or Gregorian calendar) and create notes, drawings, voice memos, long-form chapters, or daily to-do checklists.",
        },
        {
          title: "Focus, Review Analytics & Export",
          detail:
            "Launch a Pomodoro session, review productivity insights, and export PDF, DOCX, or HTML files or save an offline JSON backup anytime.",
        },
      ],
      galleryNote: "Live 2x Retina English UI screens captured directly from Rata",
      screenshots: [
        {
          src: "/images/projects/rata-live-1.webp",
          alt: "Rata English home screen with quick overview and action controls",
          caption: "Home & Daily Workspace (EN)",
          detail: "Clean editorial interface, instant local search, and zero-network launch backed by Hive storage.",
        },
        {
          src: "/images/projects/rata-live-editor.webp",
          alt: "Rata rich text editor and Writer Mode with formatting toolbar in English",
          caption: "Writer Mode & Rich Document Editor (EN)",
          detail: "Chapters, images, sketches, inline voice memos, and single-tap PDF, DOCX, or HTML export on device.",
        },
        {
          src: "/images/projects/rata-live-pomodoro.webp",
          alt: "Rata English 25:00 Pomodoro focus timer with Ambient Study audio controls",
          caption: "Pomodoro Focus & Productivity Analytics (EN)",
          detail: "Structured 25:00 work intervals, ambient audio tracks, and session analytics linked to your daily targets.",
        },
      ],
      sections: [
        {
          eyebrow: "State & Speed",
          heading: "Flutter BLoC Isolation Over Local Hive Boxes",
          body: "Rata launches directly into your notes without sign-up screens or cloud latency. Notes, tasks, calendar schedules, and Pomodoro analytics persist inside local Hive boxes governed by predictable BLoC streams, keeping search responsive across 500+ entries on mid-range Android devices.",
        },
        {
          eyebrow: "On-Device Media & Store Builds",
          heading: "Custom Quill Embeds, Document I/O & Store Separation",
          body: "Built on Flutter v1.5.0+10 using flutter_quill extended with a native drawing board, image cropper, and voice embeds (record + just_audio), paired with pdfrx PDF rendering, PDF/DOCX/HTML converters, local reminder notifications, and compile-time --dart-define separation for Cafe Bazaar and Myket (ir.hita.rata).",
        },
      ],
      relatedLinks: [
        { label: "Flutter & Cross-Platform Craft →", href: "/developer/flutter-cross-platform/" },
        { label: "Software Architecture Principles →", href: "/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "Rata is a commercial closed-source Android application published on Cafe Bazaar and Myket under package ID ir.hita.rata. Source code remains private to protect in-app product infrastructure; install v1.5.0+10 via the stores below.",
      externalLinks: [
        { label: "Get Rata on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "Get Rata on Myket ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
      faq: [
        {
          q: "Are notes or files uploaded to an external server in Rata?",
          a: "All notes, voice memos, tasks, and documents stay 100% offline inside local Hive storage on your device and never leave the phone.",
        },
        {
          q: "How do I move Rata notes when changing Android phones?",
          a: "Export an offline JSON backup file inside Rata and import it on your new phone using either Merge or Replace All.",
        },
        {
          q: "Which document formats can Rata read and export?",
          a: "Rata includes a built-in PDF reader, reads and edits Word (DOCX) files, and exports notes directly to PDF, DOCX, and HTML.",
        },
        {
          q: "Where can I install the official Rata Android release?",
          a: "Version 1.5.0+10 is officially distributed on Cafe Bazaar and Myket under package ID ir.hita.rata; source code remains private.",
        },
        {
          q: "How does Rata handle mixed Persian and English paragraphs with Jalali dates?",
          a: "Each paragraph detects and locks its RTL or LTR direction independently, while calendar views switch automatically between Jalali (Shamsi) and Gregorian formats to match the selected language.",
        },
        {
          q: "What happens to a deleted note in Rata?",
          a: "Deleted entries move into the local recycle bin first so you can restore accidental deletions before permanent removal.",
        },
      ],
    },
    {
      slug: "babri-khan",
      name: "Babri Khan",
      brandSubtitle: "Persian Heads Up, Charades & Word Party Game",
      inspectLabel: "View Babri Khan v1.3.0 →",
      archHeading: "Behind the Game: Native Jetpack Compose, Gyroscope Tilt & AudioTrack",
      logo: {
        src: "/images/projects/babrikhan-logo-sm.webp",
        alt: "Babri Khan official game emblem",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/babri-khan/",
      altPath: "/fa/projects/babri-khan/",
      metaTitle: "Babri Khan | Persian Word Party Game - Erfan Hita",
      metaDescription:
        "Persian Heads Up and forehead word-guessing party game for Android (v1.3.0). Play offline with 79 decks, 21,095 cards, 5 modes, and 2–4 teams.",
      heroTitle: "Babri Khan, Persian Word Guessing and Heads Up Game",
      heroLead:
        "Place one Android phone on your forehead while your group sees the Persian word on screen. Teammates give clues through explanations, examples, charades, or sound effects without saying the word itself. Version 1.3.0 brings a warm cardstock redesign, 79 themed decks, 21,095 Persian cards, 5 play modes, Mix Mode, and offline 2–4 team rounds with zero internet or paper setup.",
      oneLiner:
        "Persian Heads Up and forehead word-guessing party game for Android (v1.3.0); 100% offline with 79 decks, 21,095 cards, 5 modes, and 2–4 team tournaments.",
      statusLabel: "Released · v1.3.0",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Kotlin", "Jetpack Compose v1.3.0", "79 Decks · 21,095 Cards", "5 Play Modes", "Gyroscope + AudioTrack"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-v13-hero.webp",
        alt: "Babri Khan v1.3.0 market banner showing the royal cat mascot, 79 topic decks, 21,000+ cards, and offline play",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-v13-hero.webp",
        alt: "Babri Khan v1.3.0 Persian Heads Up party game showcase banner",
      },
      metrics: [
        { value: "v1.3.0", label: "Production Release (~6.8 MB)" },
        { value: "79 Decks", label: "12 Groups (4 Free · 12 Bundles)" },
        { value: "21,095", label: "Persian Cards (0 Dupes / Deck)" },
        { value: "5 Modes", label: "Plus 2–4 Team & Mix Mode" },
      ],
      featuresHeading: "What Changed in v1.3.0 for Party Nights",
      featuresSub: "100% offline · Android 7.0+ · ~3.5 MB smaller APK",
      features: [
        {
          title: "79 Persian Decks & 21,095 Cards Across 12 Groups",
          detail:
            "Start free with 4 open decks covering Iranian food, pets, nostalgia, and football. Unlock 75 additional decks or 12 discounted bundles (~30% average savings), including the new Classic Persian Proverbs deck with 87 complete proverbs.",
        },
        {
          title: "5 Play Modes in One App",
          detail:
            "Switch rules in one tap between Classic, Mime (charades), Sound Effects, One-Word clues, and the fast 5-Second challenge. For example, playing the Food deck in Mime mode changes every clue strategy for the group.",
        },
        {
          title: "Mix Mode for 2 to 5 Decks",
          detail:
            "Combine any 2 to 5 open decks into one balanced round. Say you pair Iranian Foods (164 cards) with Pets (79 cards); Babri Khan shuffles all 243 cards across both topics without repeats inside the queue.",
        },
        {
          title: "Team Mode With Pass Limits & Golden Tie-Breaker",
          detail:
            "Set custom names for 2 to 4 teams, pick 1 to 5 rounds, and choose Unlimited, 3, or 5 passes per turn. When time ends, tap any card on the solo or team results screen to switch Correct and Pass with instant score updates.",
        },
        {
          title: "Warm Cardstock Redesign & Forehead Tilt Controls",
          detail:
            "Version 1.3.0 replaces the older dark layout with a sunlit cream-and-terracotta tabletop palette and physical card shadows. Tilt down to score, tilt up to pass, or switch to large 48dp touch buttons when preferred.",
        },
        {
          title: "Transparent Card Previews & Full Offline Play",
          detail:
            "Before buying a locked deck, preview 2 real cards while the rest stay blurred, and compare single-deck pricing directly against the full bundle. Every deck, timer, gyroscope gesture, and scorecard runs offline.",
        },
      ],
      quickStartHeading: "How to Play in 3 Steps",
      quickStartSteps: [
        {
          title: "Pick Decks, Rule Mode & Timer",
          detail:
            "Choose a single deck or mix 2 to 5 open decks, select one of the 5 play modes, set 60s, 90s, 120s, or Endless, and pick solo play or 2–4 teams.",
        },
        {
          title: "Hold Phone to Forehead",
          detail:
            "Keep the landscape screen facing your friends. They act out charades, describe clues, or imitate sounds without saying the word on the card.",
        },
        {
          title: "Tilt, Review & Fix Mistakes in One Tap",
          detail:
            "Tilt down for each correct guess and tilt up to pass hard cards. At the end of the round, tap any row on the scorecard to toggle Correct or Pass and save your real record.",
        },
      ],
      galleryNote: "Official v1.3.0 Cafe Bazaar & Myket showcase screens (cardstock redesign)",
      landscapeShowcase: {
        src: "/images/projects/babrikhan-v13-gameplay.webp",
        alt: "Babri Khan v1.3.0 active landscape gameplay displaying a Persian food card with forehead tilt and touch buttons",
        caption: "Landscape Forehead Gameplay & Touch Fallback",
        detail: "High-contrast Persian card typography readable across a room, pairing forehead tilt gestures with on-screen Correct and Pass buttons.",
      },
      screenshots: [
        {
          src: "/images/projects/babrikhan-v13-home-decks.webp",
          alt: "Babri Khan v1.3.0 home screen showing 79 themed decks, 21,000+ cards, 4 free starter decks, and bundle card",
          caption: "79 Decks & 21,095 Cards",
          detail: "Warm cardstock home screen with 4 free starter decks, 12 topic groups, and instant offline launch.",
        },
        {
          src: "/images/projects/babrikhan-v13-mix-mode.webp",
          alt: "Babri Khan Mix Mode selector combining 2 to 5 open decks for a balanced 243-card round",
          caption: "Mix Mode (2–5 Decks)",
          detail: "Blend multiple open decks in one round with balanced topic shuffling and zero repeat cards inside the queue.",
        },
        {
          src: "/images/projects/babrikhan-v13-rule-modes.webp",
          alt: "Babri Khan quick-start sheet showing 5 rule modes: Classic, Mime, Sound, One-Word, and 5-Second",
          caption: "5 Play Modes & Team Setup",
          detail: "Pick Classic, Mime, Sound, One-Word, or 5-Second rules alongside 60s–120s or Endless timers.",
        },
        {
          src: "/images/projects/babrikhan-v13-results-edit.webp",
          alt: "Babri Khan results screen with one-tap Correct and Pass toggle plus suggested Persian Proverbs deck",
          caption: "One-Tap Result Editing",
          detail: "Fix accidental tilts right after each round with live score and high-score updates on solo and team scorecards.",
        },
        {
          src: "/images/projects/babrikhan-v13-bundles-offline.webp",
          alt: "Babri Khan bundle comparison sheet displaying permanent offline access and 30 percent average savings",
          caption: "Discounted Bundles & Previews",
          detail: "Compare single decks against 12 permanent offline bundles averaging 30% savings, plus 2 visible preview cards.",
        },
      ],
      sections: [
        {
          eyebrow: "Hardware & Sound",
          heading: "Low-Latency AudioTrack Buffers & Calibrated Sensors",
          body: "Standard MediaPlayer calls can stutter when players flip several cards per second. Babri Khan synthesizes PCM sound cues directly through Android's AudioTrack API and reads calibrated accelerometer and gyroscope thresholds via SystemClock.elapsedRealtime(). In v1.3.0, live rawPitch state broadcasting stopped during active rounds to keep scrolling and card transitions smooth.",
        },
        {
          eyebrow: "Release Engineering",
          heading: "Native Jetpack Compose & Lean Multi-Flavor Store Builds",
          body: "Built in pure Kotlin and Jetpack Compose (Compose BOM 2025.05.00, core-ktx 1.16.0, lifecycle 2.9.0, datastore-preferences 1.1.7) without a heavy 3D engine. Version 1.3.0 trims roughly 3.5 MB from the APK, bringing arm64-v8a builds to 6.78 MB (Cafe Bazaar) and 6.75 MB (Myket), with Poolakey, AIDL, and AdTrace 2.6.1 isolated per Gradle flavor.",
        },
      ],
      relatedLinks: [
        { label: "Native Android & Jetpack Compose Craft →", href: "/developer/flutter-cross-platform/" },
        { label: "Clean Module Boundaries →", href: "/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "Babri Khan is a closed-source commercial Android game distributed on Cafe Bazaar and Myket. The source repository stays private; install the free v1.3.0 store release below (optional in-app decks and bundles).",
      externalLinks: [
        { label: "Get on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "Get on Myket ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
      faq: [
        {
          q: "What is new in Babri Khan v1.3.0?",
          a: "Version 1.3.0 adds a complete warm cardstock UI redesign, the Classic Persian Proverbs deck (87 complete proverbs), 5 play modes, Mix Mode for 2–5 decks, team pass limits, one-tap Correct/Pass editing on results screens, 2-card pre-purchase previews, purchase restoration fixes, and an APK about 3.5 MB smaller.",
        },
        {
          q: "How many decks and cards are free vs paid?",
          a: "Babri Khan ships with 79 themed decks and 21,095 Persian cards across 12 groups. Four decks (Iranian Foods, Pets, 1980s/90s Nostalgia, and Football Players) are free from install, and the other 75 decks are available individually or in 12 discounted bundles averaging 30% savings.",
        },
        {
          q: "Can groups play without internet access?",
          a: "Every deck, timer, gyroscope gesture, sound effect, Mix Mode round, and team scorecard runs 100% offline on a single Android 7.0+ phone.",
        },
        {
          q: "What if the motion sensor misreads a tilt during a fast round?",
          a: "On both solo and team results screens, tap any word to flip its status between Correct and Pass. The game updates scores and personal records immediately.",
        },
        {
          q: "How does Mix Mode prevent duplicate cards during a party session?",
          a: "Mix Mode combines 2 to 5 chosen decks into one shuffled round pool so players rotate seamlessly across categories without repeating cards within the round.",
        },
        {
          q: "What happens if a group plays on a phone with a different store or after reinstalling?",
          a: "Owned Bazaar or Myket decks restore cleanly inside the app via store purchase restoration, keeping unlocked packs linked to the marketplace account.",
        },
      ],
    },
  ],
  fa: [
    {
      slug: "serptect",
      name: "سرپتکت (SerpTect)",
      brandSubtitle: "ابزار بررسی سئو سایت، سئو تکنیکال و معماری سایت",
      inspectLabel: "بررسی ابزار سرپتکت ←",
      archHeading: "پشت صحنه فنی: ۱۷۰ ماژول پایتون، ۹۴ ابزار MCP، ایزولاسیون کامل هر سایت و ۳۳۲ تست",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "لوگوی سرپتکت",
      },
      pillar: "seo",
      pillarHref: "/fa/seo/",
      backPillarLabel: "بازگشت به بخش سئو",
      path: "/fa/projects/serptect/",
      altPath: "/projects/serptect/",
      metaTitle: "سرپتکت | ابزار بررسی و اتوماسیون سئو - عرفان هیتا",
      metaDescription:
        "ابزار منبع‌باز بررسی سئو سایت و اتوماسیون سئو با پایتون؛ کرال دوگانه Scrapy و Playwright، معماری سایت بدون کنیبالیزیشن، امتیاز GEO و پنل فارسی FastAPI.",
      heroTitle: "سرپتکت، ابزار بررسی سئو سایت و معماری سئو تکنیکال",
      heroLead:
        "به‌جای اشتراک سالانه کرالرها و چند فایل اکسل پراکنده، فقط یک پرامپت به هوش مصنوعی کدنویسی خود بدهید تا به ۹۴ ابزار MCP سرپتکت متصل شود و ممیزی سئو تکنیکال، تحلیل سرچ کنسول، بررسی اسکیما سایت، سرعت صفحه و رد کردن بک‌لینک‌های اسپم (disavow.txt) را روی سیستم خودتان اجرا کند.",
      oneLiner:
        "ابزار سئو سایت رایگان و منبع‌باز با ۹۴ ابزار هوش مصنوعی سئو (MCP)، کرال دوگانه HTML و مرورگر، تحلیل سرچ کنسول بدون نیاز به OAuth و پنل وب فارسی و انگلیسی.",
      statusLabel: "نسخه v1.2.0 منبع‌باز",
      statusTone: "dev",
      sourceLabel: "لایسنس Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.11+", "FastAPI (۱۰۱ مسیر)", "۹۴ ابزار MCP", "SQLite WAL", "Scrapy + Playwright", "Docker", "pytest (۳۳۲ تست)"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=fa — پنل وب دوزبانه SerpTect v1.2.0",
      cardPreview: {
        src: "/images/projects/serptect-fa-architecture.webp",
        alt: "نمای فارسی پنل وب سرپتکت شامل جدول تحقیق کلمات کلیدی (CSV) و ساختار صفحات سایت",
      },
      metrics: [
        { value: "۱۷۰ / ۲۳۶", label: "ماژول هسته / کل فایل پایتون" },
        { value: "۱۰۱", label: "مسیر API و وب" },
        { value: "۹۴", label: "ابزار MCP هوش مصنوعی" },
        { value: "۳۳۲", label: "تست خودکار" },
      ],
      featuresHeading: "سرپتکت چه کارهایی را برای شما خودکار می‌کند؟",
      featuresSub: "راه‌اندازی با ۱ پرامپت هوش مصنوعی · بدون هزینه اشتراک ماهانه",
      features: [
        {
          title: "اتصال به هوش مصنوعی سئو در ۱ پرامپت (۹۴ ابزار MCP)",
          detail:
            "راهنمای داخلی سرور MCP باعث می‌شود Claude Code، Antigravity، Cursor و Claude Desktop بدون توضیح اضافه با سرپتکت کار کنند و اسکیل‌های شخصی (SKILL.md) شما را فقط‌به‌صورت خواندنی بخوانند.",
        },
        {
          title: "کشف خطاهای پنهان رندر جاوااسکریپت (View Source در برابر Playwright)",
          detail:
            "صفحاتی را که در مرورگر سالم دیده می‌شوند اما در HTML اولیه کنونیکال، H1 یا لینک‌های داخلی ندارند، سریع شناسایی می‌کند.",
        },
        {
          title: "تحلیل سرچ کنسول و وارد کردن CSV کلمات کلیدی بدون OAuth",
          detail:
            "خروجی‌های .zip و .csv سرچ کنسول و فایل‌های Semrush، Ahrefs، Keyword Planner، KWFinder و Ubersuggest را مستقیم در دیتابیس ایزوله هر سایت وارد می‌کند.",
        },
        {
          title: "بررسی سرعت، رد کردن لینک‌های اسپم (Disavow) و پایش افت سئو",
          detail:
            "زمان پاسخ سرور (TTFB)، حجم HTML، فشرده‌سازی و ریسک CLS را می‌سنجد. دامنه‌های معتبر را در فایل disavow.txt محافظت می‌کند و تغییر کد HTTP به 404 یا اضافه‌شدن noindex را هشدار می‌دهد.",
        },
        {
          title: "معماری سایت و کیورد ریسرچ بدون کنیبالیزیشن",
          detail:
            "به‌جای فایل‌های اکسل پراکنده، برای هر صفحه از سایت مشخص می‌کند چه کلمه کلیدی اصلی را هدف بگیرد، زیرمجموعه کدام صفحه باشد، چه شواهدی در نتایج گوگل (SERP) دارد و در نهایت صفحه باید بماند، بهینه شود، ادغام شود یا ریدایرکت ۳۰۱ بگیرد تا دو صفحه روی یک کلمه رقابت نکنند.",
        },
        {
          title: "بررسی اسکیما سایت و آمادگی هوش مصنوعی (GEO)",
          detail:
            "ساختار JSON-LD، تگ‌های OpenGraph، فایل llms.txt و دسترسی ۲۷ ربات هوش مصنوعی در robots.txt را امتیازدهی می‌کند.",
        },
      ],
      quickStartHeading: "شروع سریع در ۳ قدم",
      quickStartSteps: [
        {
          title: "اتصال با ۱ پرامپت هوش مصنوعی یا نصب سبک",
          detail:
            "از پرامپت آماده داخل صفحه گیت‌هاب استفاده کنید تا هوش مصنوعی سرپتکت را کلون و نصب کند، یا خودتان دستور pip install -e . را اجرا کنید.",
        },
        {
          title: "ممیزی سئو تکنیکال، سرعت و سرچ کنسول",
          detail:
            "با دستورات سرپتکت مانند serptect audit <url> --geo --html report.html، serptect speed <url> و serptect gsc import گزارش واقعی بگیرید.",
        },
        {
          title: "اجرای پنل وب فارسی یا Docker",
          detail:
            "با serptect demo و serptect web --lang fa (یا docker compose up --build) پنل روی 127.0.0.1:8000 باز می‌شود و می‌توانید با یک کلیک دمو را حذف کنید.",
        },
      ],
      galleryNote: "تصاویر واقعی نسخه فارسی (RTL) سرپتکت v1.2.0 روی داده‌های نمونه ایزوله DemoTech Store",
      screenshots: [
        {
          src: "/images/projects/serptect-fa-overview.webp",
          alt: "نمای کلی داشبورد فارسی سرپتکت شامل دکمه اجرای اولین کرال و استار در گیت‌هاب",
          caption: "نمای کلی پروژه و شروع کرال",
          detail:
            "خلاصه صفحات معماری، یافته‌های فنی و جداسازی پروژه‌ها در دیتابیس SQLite جداگانه نمایش داده می‌شود.",
        },
        {
          src: "/images/projects/serptect-fa-architecture.webp",
          alt: "نمای فارسی جدول وارد کردن فایل CSV کلمات کلیدی و ساختار صفحات سایت در سرپتکت",
          caption: "تحقیق کلمات کلیدی (CSV) و معماری سایت",
          detail:
            "کلمات کلیدی با تشخیص خودکار نیت جستجو بالای جدول ساختار والد و فرزند صفحات سایت دسته‌بندی می‌شوند تا از هم‌پوشانی و کنیبالیزیشن جلوگیری شود.",
        },
        {
          src: "/images/projects/serptect-fa-gsc.webp",
          alt: "بخش تحلیل آمار سرچ کنسول فارسی با وارد کردن فایل CSV یا ZIP بدون نیاز به OAuth",
          caption: "تحلیل سرچ کنسول بدون OAuth",
          detail:
            "خروجی‌های Queries، Pages و Dates سرچ کنسول مستقیم با برچسب «داده واقعی سایت» وارد می‌شوند تا با تخمین ابزارهای دیگر قاطی نشوند.",
        },
        {
          src: "/images/projects/serptect-fa-toolkit.webp",
          alt: "ابزار بررسی سرعت، ساخت فایل رد لینک‌های اسپم (disavow.txt) و پایش تغییرات در پنل فارسی سرپتکت",
          caption: "سرعت · رد لینک اسپم · پایش تغییرات",
          detail:
            "زمان پاسخ سرور و ریسک CLS را می‌سنجد، لینک‌های مشکوک را برای بررسی انسانی جدا می‌کند و افت صفحات کلیدی را هشدار می‌دهد.",
        },
      ],
      sections: [
        {
          eyebrow: "طراحی‌شده برای کار با هوش مصنوعی",
          heading: "۱۷۰ ماژول هسته، CLI، ۹۴ ابزار MCP و ۱۰۱ مسیر FastAPI",
          body: "ساختار اسکریپت‌محور و قطعی با خزنده Scrapy، رندر Playwright، تحلیلگر SchemaGeoAnalyzer، ابزار خط فرمان (CLI) و ۹۴ ابزار MCP خودتوصیف باعث می‌شود تمام عملیات ابزار بررسی سئو سایت و ابزار آنالیز سئو سایت تکرارپذیر و بدون خطای دستی اجرا شوند.",
        },
        {
          eyebrow: "اصالت داده و امنیت",
          heading: "تفکیک داده واقعی از تخمین، امنیت شبکه و جداسازی هر سایت",
          body: "سرپتکت آمار واقعی سرچ کنسول را از داده‌های کرال زنده و تخمین ابزارهای دیگر جدا نگه می‌دارد تا اعداد اشتباهی قاطی نشوند. درخواست‌های شبکه از فیلتر امنیتی (SSRFGuard) عبور می‌کنند و هر وب‌سایت دیتابیس SQLite کاملاً جداگانه روی سیستم دارد (PathGuard).",
        },
        {
          eyebrow: "مرزبندی انتشار عمومی",
          heading: "پشتوانه ۳۳۲ تست خودکار pytest و CI سبز گیت‌هاب",
          body: "در نسخه عمومی گیت‌هاب فقط موتور اصلی، CLI، فایل‌های Docker، سرور MCP، پنل وب دوزبانه و ۳۳۲ تست خودکار (CI روی پایتون ۳.۱۱ و ۳.۱۲ با تست رندر Chromium) منتشر شده‌اند. دیتابیس‌های واقعی مشتریان و اسکیل‌های شخصی کاملاً خارج از گیت باقی مانده‌اند.",
        },
      ],
      relatedLinks: [
        { label: "روش اجرای ممیزی سئو تکنیکال ←", href: "/fa/seo/technical-audit/" },
        { label: "معماری سایت، کیورد ریسرچ و جلوگیری از کنیبالیزیشن ←", href: "/fa/seo/website-architecture/" },
        { label: "اتوماسیون سئو با پایتون ←", href: "/fa/seo/automation/" },
      ],
      licensingNote:
        "نسخه v1.2.0 سرپتکت به‌صورت یک ابزار سئو سایت رایگان و منبع‌باز تحت مجوز Apache 2.0 روی گیت‌هاب منتشر شده است. اگر این ابزار زمان کار شما را کم کرد، ثبت یک Star در گیت‌هاب به دیده‌شدن پروژه کمک می‌کند.",
      externalLinks: [
        { label: "راهنمای فارسی و پرامپت AI در گیت‌هاب ↗", href: "https://github.com/erfanhita/serptect/blob/main/docs/README.fa.md" },
        { label: "استار و مشاهده کد منبع (Apache 2.0) ↗", href: "https://github.com/erfanhita/serptect" },
        { label: "یادداشت‌های انتشار v1.2.0 ↗", href: "https://github.com/erfanhita/serptect/releases/tag/v1.2.0" },
      ],
      faq: [
        {
          q: "هوش مصنوعی مثل Claude Code یا Antigravity چطور سرپتکت را بدون توضیح اضافه اجرا می‌کند؟",
          a: "سرور MCP سرپتکت راهنمای عملیاتی داخلی و ابزار get_ai_quickstart_guide دارد؛ مثلاً به‌محض اتصال، ایجنت کل ۹۴ ابزار، قوانین اصالت داده و روش اجرا را خودش می‌خواند و شروع به کار می‌کند.",
        },
        {
          q: "برای تحلیل سرچ کنسول در سرپتکت نیاز به تنظیم OAuth یا کلید API گوگل هست؟",
          a: "خروجی .zip یا .csv را مستقیم از سرچ کنسول دانلود کنید و از طریق پنل وب یا دستور serptect gsc import بدون هیچ تنظیم OAuth وارد نمایید.",
        },
        {
          q: "اتصال اسکیل‌های شخصی (SKILL.md) به سرپتکت چطور انجام می‌شود؟",
          a: "با متغیر SERPTECT_GLOBAL_SKILLS_DIR یا فلگ --skills-dir در دستور serptect mcp-config، هوش مصنوعی اسکیل‌های شما را فقط‌به‌صورت خواندنی می‌خواند و داخل مخزن کپی نمی‌کند.",
        },
        {
          q: "آیا سرپتکت جایگزین دیتابیس بک‌لینک یا حجم جستجوی Semrush و Ahrefs است؟",
          a: "سرپتکت جایگزین هزینه‌های کرالر محلی، فایل‌های اکسل معماری و بررسی سرعت و GEO می‌شود؛ برای حجم جستجو یا بک‌لینک می‌توانید خروجی CSV ابزارهای دیگر را وارد کنید.",
        },
        {
          q: "اگر چند سایت مشتری روی یک سیستم بررسی شوند، داده‌ها قاطی می‌شوند؟",
          a: "هر سایت در فایل دیتابیس SQLite اختصاصی خودش (tenants/<slug>/data/tenant_seo.db) نگهداری می‌شود تا نتایج کرال، گزارش‌ها و کلمات کلیدی هیچ دو پروژه‌ای با هم تداخل نکنند.",
        },
        {
          q: "اگر ایجنت هوش مصنوعی به‌اشتباه دستور حذف داده را از طریق MCP بزند چه می‌شود؟",
          a: "ابزارهای حساس و حذفی روی سرور MCP تنها با تأیید صریح confirm=True اجرا می‌شوند تا یک فراخوانی ناخواسته نتواند سوابق کرال یا نقشه معماری سایت را پاک کند.",
        },
      ],
    },
    {
      slug: "arzhiva",
      name: "آرژیوا (ARZHIVA)",
      brandSubtitle: "فایل منیجر و فضای ابری نامحدود تلگرام",
      inspectLabel: "بررسی و دانلود آرژیوا ←",
      archHeading: "پشت صحنه فنی در ۹۳۴ فایل کاتلین مالتی‌پلتفرم، ۵ سند ADR و ۴۲۱ تست",
      logo: {
        src: "/images/projects/arzhiva-icon-sm.webp",
        alt: "لوگوی آرژیوا",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/arzhiva/",
      altPath: "/projects/arzhiva/",
      metaTitle: "فضای ابری تلگرام | فایل منیجر آرژیوا - عرفان هیتا",
      metaDescription:
        "با فایل منیجر آرژیوا فایل‌ها را در تلگرام رمزگذاری و ذخیره کنید و حتی با VPN روشن، بین گوشی و کامپیوتر بدون کابل و با وای‌فای ارسال کنید.",
      heroTitle: "آرژیوا، فایل منیجر و فضای ابری تلگرام با انتقال وای‌فای",
      heroLead:
        "حافظه گوشی یا کامپیوترتان پر شده و نمی‌خواهید هر ماه برای فضای ابری اشتراک بخرید؟ آرژیوا یک فایل منیجر رایگان و منبع‌باز برای اندروید، ویندوز و لینوکس است که فایل‌ها را رمزگذاری می‌کند و در فضای ابری نامحدود تلگرام (یا سرویس‌های S3، آروان‌کلود، WebDAV و NAS) ذخیره می‌کند تا حافظه دستگاه را آزاد کنید. همچنین با بخش Send Nearby، فایل‌های حافظه گوشی یا حتی فایل‌های داخل فضای ابری را بدون کابل و با وای‌فای بین گوشی و کامپیوتر ارسال می‌کنید؛ حتی زمانی که VPN یا هات‌اسپات موبایل روشن است.",
      oneLiner:
        "فایل منیجر رایگان و منبع‌باز برای اندروید، ویندوز و لینوکس با فضای ابری رمزگذاری‌شده تلگرام و انتقال وای‌فای بدون کابل (Send Nearby) بین گوشی، کامپیوتر و فضای ابری حتی با VPN روشن.",
      statusLabel: "منبع‌باز · v2.0.0",
      statusTone: "os",
      sourceLabel: "لایسنس GNU AGPLv3",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "AES-256-GCM", "LocalSend v2", "S3 / WebDAV / SMB / SFTP", "Room FTS4"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "نمای محیط دسکتاپ فایل منیجر و فضای ابری رمزگذاری‌شده آرژیوا",
      },
      metrics: [
        { value: "۹۳۴", label: "فایل کد کاتلین" },
        { value: "۴۲۱", label: "تست موفق (۱۲۴ مجموعه)" },
        { value: "۶ منبع", label: "دستگاه، تلگرام، S3، NAS و..." },
        { value: "۵ سند", label: "تصمیم معماری (ADR)" },
      ],
      downloadsHeading: "دانلود مستقیم آخرین نسخه (v2.0.0)",
      downloadsSub: "فایل‌های آماده v2.0.0 برای اندروید، ویندوز و لینوکس (نسخه APK عمومی و بیلد آزمایشی مک در گیت‌هاب)",
      featuresHeading: "آرژیوا چه کاری برای شما انجام می‌دهد؟",
      featuresSub: "رایگان · بدون سرور میانی · لایسنس منبع‌باز GNU AGPLv3",
      features: [
        {
          title: "آپلود فایل‌های گوشی و کامپیوتر در فضای ابری نامحدود تلگرام (بدون سقف ۲ گیگابایت)",
          detail:
            "کانال شخصی تلگرامتان را به یک فضای ابری رایگان و نامحدود تبدیل کنید. پیش از آپلود، هم محتوا و هم نام فایل روی دستگاه شما با AES-256-GCM قفل می‌شود؛ فایل‌های حجیم‌تر از سقف ۲ گیگابایتی تلگرام (حتی بالای ۲۰ گیگابایت) خودکار تکه‌تکه می‌شوند و هنگام دانلود با کنترل سلامت (SHA-256) دوباره سالم یکپارچه می‌شوند.",
        },
        {
          title: "خالی کردن مطمئن حافظه گوشی و لپ‌تاپ (Move to Cloud & Free Space)",
          detail:
            "به‌جای پاک کردن دستی فایل‌ها با استرس، پیش از انتقال تعداد و حجم دقیق فایل‌ها را می‌بینید؛ آرژیوا نسخه سالم فایل روی ابر را تایید می‌کند تا با یک کلیک حافظه گوشی یا کامپیوترتان خالی شود و هر زمان نیاز داشتید دوباره دانلودش کنید.",
        },
        {
          title: "فایل منیجر کامل و سریع برای اندروید و دسکتاپ، بدون اجبار ورود به تلگرام",
          detail:
            "حتی بدون اتصال به تلگرام یا اینترنت، مثل یک فایل منیجر تمیز روی حافظه گوشی و کامپیوتر کار می‌کند؛ با دسته‌بندی یک‌کلیکه برای عکس‌ها، ویدیوها، فایل‌های PDF، اسناد، صوتی و آرشیوها، پیش‌نمایش بندانگشتی و مخفی‌ماندن پیش‌فرض فایل‌های سیستمی.",
        },
        {
          title: "انتقال فایل از گوشی به کامپیوتر با وای‌فای و هات‌اسپات حتی با VPN روشن",
          detail:
            "بخش Send Nearby با پشتیبانی از پروتکل LocalSend v2 روی پورت 53317 فایل‌ها را بین گوشی و کامپیوتر بدون کابل و بدون مصرف اینترنت جابه‌جا می‌کند. می‌توانید فایل را مستقیم از ابر تلگرام یا S3 به دستگاه نزدیک بفرستید، فایل دریافتی را مستقیم در ابر ذخیره کنید و بدون قطع شدن اینترنت، هنگام روشن بودن ابزارهای VPN هم تبادل فایل داشته باشید.",
        },
        {
          title: "یکجا کردن همه فضاهای ابری و شبکه خانگی در یک برنامه",
          detail:
            "علاوه بر حافظه دستگاه و تلگرام، به فضاهای S3 (آروان‌کلود، Cloudflare R2، AWS، Backblaze B2، MinIO)، WebDAV، پوشه‌های اشتراکی شبکه خانگی (SMB / NAS) و سرورهای SFTP وصل می‌شود و فایل‌ها را مستقیم بین آن‌ها جابه‌جا می‌کند.",
        },
        {
          title: "پیش‌نمایش همه‌کاره و جستجوی آفلاین در همه فایل‌ها",
          detail:
            "جستجوی سریع در تمام پوشه‌ها و ابرهای متصل (FTS4)، برچسب‌گذاری و تاریخچه نسخه‌ها؛ باز کردن عکس‌های RAW دوربین، SVG، PSD، PDF چندصفحه‌ای، اسناد Word و PowerPoint، جداول اکسل و CSV، آرشیوهای ZIP و 7z و TAR، دیتابیس SQLite و پخش ویدیو درون برنامه.",
        },
      ],
      nearbySpotlight: {
        eyebrow: "بخش اختصاصی · SEND NEARBY (LOCALSEND V2)",
        heading: "انتقال فایل بین گوشی و کامپیوتر بدون کابل، حتی با VPN روشن و مستقیم از ابر",
        lead: "بسیاری از نرم‌افزارهای انتقال فایل بدون کابل روی گوشی ویندوز، اندروید و لینوکس هنگام روشن بودن ابزارهای VPN یا هات‌اسپات موبایل از کار می‌افتند و فقط به فایل‌های حافظه داخلی محدود هستند. بخش Send Nearby در آرژیوا مثل یک برنامه انتقال فایل سریع و بدون تبلیغات، گوشی، کامپیوتر و فضاهای ابری شما را روی وای‌فای محلی به هم متصل می‌کند.",
        desktopShot: {
          src: "/images/projects/arzhiva-desktop-nearby.webp",
          alt: "نمای واقعی بخش Send Nearby در نسخه دسکتاپ آرژیوا با وضعیت سبز بای‌پس مستقیم وای‌فای هنگام روشن بودن VPN",
          caption: "نمای دسکتاپ Send Nearby روی لینوکس و ویندوز",
          detail: "شناسایی خودکار گوشی روی وای‌فای محلی (192.168.100.15:53317) با نمایش وضعیت فعال بودن بای‌پس VPN.",
        },
        mobileShot: {
          src: "/images/projects/arzhiva-mobile-nearby.webp",
          alt: "نمای واقعی بخش Send Nearby در نسخه اندروید آرژیوا هنگام شناسایی کامپیوتر با VPN فعال",
          caption: "نمای موبایل Send Nearby در اندروید",
          detail: "شناسایی دوطرفه لپ‌تاپ هم‌زمان با روشن بودن VPN در نوار وضعیت گوشی و امکان تغییر مسیر ذخیره فایل ورودی.",
        },
        highlights: [
          {
            title: "ارسال مستقیم از فضای ابری و ذخیره مستقیم در ابر",
            detail:
              "برخلاف برنامه‌های انتقال فایل رایج که فقط فایل‌های ذخیره شده در گوشی را می‌فرستند، در بخش Send Nearby آرژیوا می‌توانید فایل‌ها را مستقیم از کانال تلگرام، آروان‌کلود، S3، سرور WebDAV یا شبکه خانگی SMB/NAS و SFTP انتخاب کنید و از طریق وای‌فای به کامپیوتر یا گوشی دیگر بفرستید؛ یا در سمت گیرنده، فایل ورودی را بدون اشغال حافظه گوشی مستقیم در فضای ابری ذخیره کنید.",
          },
          {
            title: "روشن ماندن VPN و قطع نشدن اینترنت در وای‌فای و هات‌اسپات",
            detail:
              "سوکت‌های شبکه محلی آرژیوا روی وای‌فای یا هات‌اسپات موبایل از مسیر مستقیم سخت‌افزاری عبور می‌کنند، آدرس‌های شبکه سیم‌کارت و ترافیک اسکن محلی را وارد تونل VPN نمی‌فرستند و همسایه‌های واقعی شبکه را در اولویت قرار می‌دهند. در نتیجه هنگام کار با v2ray، Hiddify، Clash یا WireGuard هم دستگاه‌ها پیدا می‌شوند و هم اینترنت اصلی برقرار می‌ماند؛ ضمن آنکه مجوز شبکه محلی اندروید ۱۷ نیز پشتیبانی می‌شود.",
          },
          {
            title: "سازگاری کامل با LocalSend v2 و مسیر جایگزین فایروال",
            detail:
              "آرژیوا از طریق پروتکل استاندارد LocalSend v2 (در هر دو حالت HTTP و HTTPS) با اپلیکیشن‌های مستقل LocalSend روی دستگاه‌های دیگر ارتباط برقرار می‌کند. بین دو دستگاه دارای آرژیوا، اگر فایروال سیستم یا تنظیمات ایزوله‌سازی هات‌اسپات مسیر ارسال مستقیم را ببندد، کانال جایگزین دریافت معکوس (Reverse Pull) به‌صورت خودکار وارد عمل می‌شود.",
          },
          {
            title: "دریافت همیشه آماده، تایید خودکار و قفل PIN",
            detail:
              "گیرنده وای‌فای آرژیوا بلافاصله پس از باز شدن برنامه آماده دریافت است و پیام درخواست فایل در هر صفحه‌ای از برنامه (همراه با بالاآوردن پنجره دسکتاپ) نمایش داده می‌شود. سلامت تمام فایل‌ها با SHA-256 بررسی می‌شود و می‌توانید تایید خودکار (Quick Save)، کد PIN یا اتصال دستی با آدرس IP را فعال کنید.",
          },
        ],
        comparisonHeading: "مقایسه بخش Send Nearby آرژیوا با کابل و نرم‌افزارهای انتقال فایل",
        comparisonIntro: "تفاوت ارسال فایل بدون کابل در آرژیوا با روش‌های رایج، به این صورت است:",
        comparisonHeaders: ["روش یا برنامه انتقال فایل", "انتقال وای‌فای و دسترسی ابری", "وضعیت با VPN روشن، هات‌اسپات و فایروال"],
        comparisonRows: [
          [
            "کابل USB",
            "فقط فایل‌های حافظه دستگاه؛ نیازمند کابل سالم و درایور سیستم",
            "وابسته به VPN نیست، ولی در جابه‌جایی فایل‌های حجیم MTP ناپایدار می‌شود",
          ],
          [
            "برنامه‌های تبلیغاتی (مثل شریت و زاپیا)",
            "محیط شلوغ و تبلیغاتی؛ بدون اتصال به فضای ابری و NAS",
            "محدود به حافظه داخلی و دارای ردیاب‌ها و مجوزهای اضافه",
          ],
          [
            "اپلیکیشن مستقل LocalSend",
            "رایگان، منبع‌باز و تمیز؛ اما فقط محدود به فایل‌های روی دستگاه",
            "با برخی ابزارهای VPN یا هات‌اسپات موبایل نیازمند خاموش کردن VPN یا تنظیم دستی است",
          ],
          [
            "بخش Send Nearby در آرژیوا",
            "رایگان و بدون تبلیغ، سازگار با LocalSend v2 به همراه ارسال و دریافت مستقیم ابری",
            "بای‌پس مستقیم وای‌فای بدون قطع اینترنت VPN به همراه کانال جایگزین فایروال و کد PIN",
          ],
        ],
      },
      quickStartHeading: "شروع سریع در ۳ قدم",
      quickStartSteps: [
        {
          title: "نصب و مرور فوری فایل‌ها",
          detail:
            "نصاب مناسب اندروید (.apk)، ویندوز (.msi) یا لینوکس (.AppImage یا .deb) را نصب کنید و بدون ساخت حساب کاربری وارد فایل‌های گوشی یا کامپیوتر شوید.",
        },
        {
          title: "اتصال به فضای ابری نامحدود تلگرام یا ابر دلخواه",
          detail:
            "از بخش «ابرها و درایوها» کانال شخصی تلگرام (با api_id و api_hash رایگان خودتان از my.telegram.org) یا سرویس ابری و شبکه خانگی را وصل کنید.",
        },
        {
          title: "آپلود، خالی کردن حافظه یا انتقال وای‌فای",
          detail:
            "با Move to Cloud بکاپ بگیرید و فضای گوشی را خالی کنید، با Send Nearby فایل‌ها را بین گوشی و کامپیوتر بفرستید، یا روی دسکتاپ Local WebDAV Server را روشن کنید تا درایو ابری مثل یک پوشه معمولی در سیستم باز شود.",
        },
      ],
      securityHeading: "مدل امنیتی و حریم خصوصی",
      securityTable: {
        headers: ["لایه", "نحوه حفاظت در آرژیوا"],
        rows: [
          [
            "حریم خصوصی و نبود سرور میانی",
            "هیچ سرور واسطی میان دستگاه شما و تلگرام یا سرویس ابری وجود ندارد و هیچ حساب کاربری روی سرور ما ساخته نمی‌شود.",
          ],
          [
            "روی دستگاه شما",
            "اطلاعات ورود و کلید سرویس‌های ابری با مخزن امن سیستم‌عامل (Android Keystore یا رمزگذاری محلی دسکتاپ) محافظت می‌شوند.",
          ],
          [
            "در کانال شخصی تلگرام",
            "با فعال بودن رمزگذاری، هم محتوای فایل و هم نام فایل پیش از آپلود روی دستگاه با AES-256-GCM قفل می‌شوند و تلگرام فقط بسته‌های رمزنگاری‌شده می‌بیند.",
          ],
          [
            "کلید بازیابی و کنترل حذف",
            "عبارت عبور بازیابی فقط در اختیار شماست و هنگام حذف فایل می‌توانید بین سطل زباله یا حذف هم‌زمان از برنامه و تلگرام انتخاب کنید.",
          ],
        ],
      },
      galleryNote: "اسکرین‌شات‌های داخل محیط دسکتاپ و موبایل آرژیوا (Compose Multiplatform)",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "نمای محیط دسکتاپ آرژیوا با فهرست فایل‌های چندتکه‌ای رمزنگاری‌شده و پنل مشخصات فایل",
          caption: "فایل منیجر دسکتاپ و بازرس فایل (۱۲۸۰×۸۰۰)",
          detail: "مدیریت پوشه‌ها، مشاهده وضعیت تکه‌های رمزنگاری‌شده، دانلود، تغییر نام و پیش‌نمایش مستقیم از دسکتاپ.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "صفحه ابرها و درایوها و سرویس محلی WebDAV در نسخه دسکتاپ آرژیوا",
          caption: "ابرها، درایوها و Local WebDAV Server",
          detail: "بررسی سلامت فایل‌ها و اتصال مستقیم درایو ابری روی 127.0.0.1:8551 در فایل منیجر سیستم‌عامل.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "نمای تمام‌عرض مدیریت فایل دسکتاپ آرژیوا با فیلتر تصاویر، ویدیوها، اسناد و آرشیو",
          caption: "دسته‌بندی یک‌کلیکه پوشه‌ها و فایل‌ها",
          detail: "چیدمان واکنش‌گرای دسکتاپ با فیلتر دسته‌بندی فایل‌ها و جستجوی سریع آفلاین در همه منابع.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "محیط داخلی فایل منیجر آرژیوا در نسخه موبایل اندروید",
          caption: "فایل منیجر و ابر اندروید",
          detail: "مدیریت هم‌زمان فایل‌های حافظه گوشی و فضای ابری رمزگذاری‌شده در یک محیط یکدست.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "صفحه راه‌اندازی فضای ابری خصوصی آرژیوا روی کانال شخصی تلگرام",
          caption: "اتصال مستقیم به کانال شخصی تلگرام",
          detail: "نگهداری فایل‌ها در کانال شخصی تلگرام شما، بدون عبور از سرورهای واسط شخص ثالث.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "پنجره همگام‌سازی حساب بین گوشی و دسکتاپ آرژیوا با کد QR و شبکه محلی",
          caption: "همگام‌سازی حساب بین گوشی و کامپیوتر (QR)",
          detail: "انتقال سریع تنظیمات کانال‌ها و نشست کاربری بین موبایل و دسکتاپ از طریق اسکن QR یا کد تایید روی وای‌فای محلی.",
        },
      ],
      downloads: [
        {
          os: "اندروید (پیشنهادی ARM64)",
          title: "فایل نصب اندروید — گوشی‌های جدید",
          meta: "نسخه ۲.۰.۰ · arm64-v8a (~۳۵.۴ مگابایت) · اندروید ۸ و بالاتر",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0-arm64-v8a-release.apk",
          buttonLabel: "دانلود اندروید ARM64 (.apk) ↓",
        },
        {
          os: "ویندوز (Windows x64)",
          title: "نصاب ویندوز (.msi)",
          meta: "نسخه ۲.۰.۰ · همراه با JVM داخلی و پشتیبانی پخش ویدیو · ویندوز ۱۰ و ۱۱",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0.msi",
          buttonLabel: "دانلود نسخه ویندوز (.msi) ↓",
        },
        {
          os: "لینوکس پورتابل (AppImage)",
          title: "نسخه پورتابل لینوکس (.AppImage)",
          meta: "نسخه ۲.۰.۰ · اجرای بدون نصب روی تمامی توزیع‌های x86_64",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/Arzhiva-2.0.0-x86_64.AppImage",
          buttonLabel: "دانلود لینوکس (.AppImage) ↓",
        },
        {
          os: "اوبونتو / دبیان (Linux .deb)",
          title: "بسته نصبی دبیان و اوبونتو (.deb)",
          meta: "نسخه ۲.۰.۰ · معماری amd64 با میانبر منوی دسکتاپ",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v2.0.0/arzhiva_2.0.0_amd64.deb",
          buttonLabel: "دانلود بسته دبیان (.deb) ↓",
        },
      ],
      sections: [
        {
          eyebrow: "هسته مشترک",
          heading: "۹۳۴ فایل کاتلین مالتی‌پلتفرم با معماری تمیز (Clean Architecture)",
          body: "جداسازی کامل لایه‌های Presentation -> Domain <- Data با صفر نقض وابستگی انجام شده و تمام ۶ منبع ذخیره‌سازی (حافظه دستگاه، تلگرام، S3، WebDAV، SMB و SFTP) پشت قرارداد واحد StreamingStorageProvider پیاده‌سازی شده‌اند.",
        },
        {
          eyebrow: "تاب‌آوری شبکه و حجم کم",
          heading: "طراحی‌شده برای اینترنت ناپایدار و مصرف بهینه منابع",
          body: "بافر انتقال ۲۵۶ کیلوبایتی، آپلود هم‌زمان تا ۳ فایل کوچک، تشخیص ۱۲ ثانیه‌ای قطعی VPN با ادامه انتقال بدون رمزگذاری مجدد، بسته‌بندی arm64-v8a به‌روزشده با حجم ۳۵.۳۶ مگابایت (شامل موتور دانلود رسانه، فونت وزیرمتن، گوگل درایو و رابط کاربری کامل فارسی/انگلیسی) و کنترل حافظه پخش ویدیو روی دسکتاپ.",
        },
        {
          eyebrow: "تست و مستندسازی",
          heading: "۵ سند تصمیم معماری (ADR 0001–0005) و ۴۲۱ تست خودکار",
          body: "تمام تصمیم‌های فنی نسخه ۲.۰ در ۵ سند ADR ثبت شده و ۴۲۱ تست خودکار در ۱۲۴ مجموعه Gradle شامل مهاجرت Room v21، جستجوی آفلاین FTS4، انتقال بین منابع، LocalSend v2 و بای‌پس VPN به‌صورت پیوسته اجرا می‌شوند.",
        },
      ],
      relatedLinks: [
        { label: "تجربه توسعه کراس‌پلتفرم با کاتلین و فلاتر ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "معماری نرم‌افزار، رمزنگاری و تست ←", href: "/fa/developer/architecture-backend-ai/" },
        { label: "گزارش فنی کامل آرژیوا ←", href: "/fa/case-studies/" },
      ],
      licensingNote:
        "آرژیوا از نسخه ۲.۰.۰ تحت مجوز سخت‌گیرانه و منبع‌باز GNU AGPLv3 منتشر می‌شود (با حفظ حقوق Apache 2.0 پروژه پایه TeleDrive در فایل NOTICE). نام برند «آرژیوا / ARZHIVA»، لوگو و شناسه برنامه منحصراً برای نسخه‌های رسمی محفوظ است.",
      externalLinks: [
        { label: "مشاهده کد در گیت‌هاب (GNU AGPLv3) ↗", href: "https://github.com/erfanhita/arzhiva" },
        { label: "همه فایل‌های ریلیز در گیت‌هاب (از جمله APK عمومی) ↗", href: "https://github.com/erfanhita/arzhiva/releases/latest" },
      ],
      faq: [
        {
          q: "حجم فضای ابری تلگرام در آرژیوا چقدر است؟",
          a: "تلگرام برای تعداد فایل‌های ذخیره‌شده در یک کانال شخصی سقف حجم کل ندارد و فقط محدودیت هر پیام ۲ گیگابایت است. مثلاً آرژیوا یک فایل حجیم ۲۰ گیگابایتی را خودکار به تکه‌های ۵۱۲ مگابایتی تقسیم و رمزگذاری می‌کند تا بدون محدودیت آپلود شود.",
        },
        {
          q: "آیا تلگرام می‌تواند عکس‌ها و نام فایل‌های ذخیره‌شده با آرژیوا را ببیند؟",
          a: "با فعال بودن رمزگذاری، آرژیوا پیش از ارسال هر تکه فایل، هم محتوا و هم نام فایل‌ها را روی خود دستگاه با AES-256-GCM قفل می‌کند. هیچ سرور واسطی وجود ندارد و کلید بازیابی فقط دست خودتان است.",
        },
        {
          q: "آیا اتصال به حساب تلگرام برای استفاده از آرژیوا اجباری است؟",
          a: "آرژیوا بدون اتصال به تلگرام هم به‌عنوان فایل منیجر، مدیریت درایوهای ابری دیگر (گوگل درایو، S3، WebDAV، SMB و SFTP) و ابزار ارسال وای‌فای کار می‌کند.",
        },
        {
          q: "چرا api_id شخصی وارد می‌کنیم و بازیابی فایل‌ها روی گوشی جدید چطور است؟",
          a: "کلید رایگان شخصی از my.telegram.org برنامه را مستقیم و بدون سرور واسط به تلگرام وصل می‌کند؛ با نصب مجدد روی دستگاه جدید و وارد کردن همان حساب و عبارت عبور بازیابی، تمام پوشه‌ها دوباره همگام‌سازی می‌شوند.",
        },
        {
          q: "آیا با روشن بودن VPN یا هات‌اسپات موبایل، انتقال فایل بدون کابل کار می‌کند؟",
          a: "بخش Send Nearby در آرژیوا ترافیک جست‌وجو (پورت 53317) و انتقال فایل را مستقیم روی کارت وای‌فای یا هات‌اسپات هدایت می‌کند تا بسته‌های محلی وارد تونل v2ray، Hiddify، Clash یا WireGuard نشوند. اگر VPN دسترسی شبکه محلی را ببندد، برنامه گزینه Allow LAN و ورود دستی IP را نشان می‌دهد.",
        },
        {
          q: "آیا برای ارسال فایل با وای‌فای باید هر دو طرف آرژیوا نصب داشته باشند؟",
          a: "آرژیوا از پروتکل استاندارد LocalSend v2 (در هر دو حالت HTTP و HTTPS) پشتیبانی می‌کند و با دستگاهی که برنامه مستقل LocalSend دارد هم فایل تبادل می‌کند. نصب آرژیوا در دو طرف قابلیت‌های ارسال مستقیم از ابر، ذخیره مستقیم در ابر و دریافت معکوس در برابر فایروال را هم باز می‌کند.",
        },
        {
          q: "نسخه‌های آماده آرژیوا برای چه سیستم‌عامل‌هایی منتشر شده است؟",
          a: "نصاب‌های نسخه ۲.۰.۰ شامل اندروید (.apk جداگانه arm64-v8a و universal)، ویندوز (.msi) و لینوکس (.AppImage و .deb) روی همین صفحه و گیت‌هاب آماده دانلود هستند. بیلد مک اپل سیلیکون (.dmg) آزمایشی و امضانشده است و هنوز روی سخت‌افزار واقعی مک تست نشده است.",
        },
      ],
    },
    {
      slug: "rata-note",
      name: "رتا (Rata)",
      brandSubtitle: "یادداشت، برنامه‌ریزی روزانه و تایمر پومودورو",
      inspectLabel: "مشاهده امکانات رتا ←",
      archHeading: "پشت صحنه فنی: فلاتر BLoC، دیتابیس محلی Hive و ابزارهای سند",
      logo: {
        src: "/images/projects/rata-logo-sm.webp",
        alt: "لوگوی اپلیکیشن رتا",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/rata-note/",
      altPath: "/projects/rata-note/",
      metaTitle: "رتا | اپلیکیشن برنامه ریزی روزانه و یادداشت - عرفان هیتا",
      metaDescription:
        "اپلیکیشن یادداشت، برنامه‌ریزی روزانه و مدیریت کارهای رتا؛ تقویم شمسی، حالت نویسندگی، پومودورو، PDF و DOCX، نقاشی و ویس کاملاً آفلاین.",
      heroTitle: "رتا، اپلیکیشن یادداشت، برنامه‌ریزی روزانه و تایمر پومودورو",
      heroLead:
        "یادداشت‌ها، کارهای روزانه، برنامه‌ریزی تقویم، جلسات مطالعه و اسناد خود را در یک محیط ساده، روان و کاملاً آفلاین مدیریت کنید. رتا یک اپلیکیشن یادداشت‌برداری و بهره‌وری برای اندروید است که بدون ثبت‌نام و بدون ارسال اطلاعات به هیچ سروری، نوشته‌های فارسی و انگلیسی، فایل‌های PDF و Word و تایمر پومودوروی شما را یکجا نگه می‌دارد.",
      oneLiner:
        "اپلیکیشن آفلاین یادداشت‌برداری، برنامه‌ریزی روزانه، مدیریت کارها و تایمر پومودورو برای اندروید؛ همراه با حالت نویسندگی، تقویم شمسی و میلادی، PDF/DOCX، نقاشی و ویس.",
      statusLabel: "منتشرشده · v1.5.0",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "PDF / DOCX / HTML", "دوزبانه EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-fa-home.webp",
        alt: "صفحه اصلی فارسی اپلیکیشن رتا",
      },
      metrics: [
        { value: "v1.5.0", label: "نسخه کافه‌بازار و مایکت" },
        { value: "۱۰۰٪", label: "آفلاین روی حافظه گوشی" },
        { value: "FA / EN", label: "تقویم شمسی و میلادی" },
        { value: "PDF / DOCX", label: "خواندن، ویرایش و خروجی" },
      ],
      featuresHeading: "امکانات اصلی اپلیکیشن رتا",
      featuresSub: "بدون ثبت‌نام · ذخیره‌سازی ۱۰۰٪ آفلاین روی گوشی شما",
      features: [
        {
          title: "یادداشت چندرسانه‌ای و حالت نویسندگی (Writer Mode)",
          detail:
            "ویرایشگر پیشرفته متن با دسته‌بندی، جستجوی سریع، افزودن تصویر داخل متن، نقاشی و طراحی در یادداشت‌ها، ضبط و پیوست ویس درون متن و ناوبری فصل‌به‌فصل برای نوشته‌های طولانی و کتاب‌نویسی.",
        },
        {
          title: "مدیریت کارها (Todo) و تقویم خودکار شمسی و میلادی",
          detail:
            "برنامه‌ریزی روزانه، چک‌لیست کارها، ثبت رویدادهای شخصی و یادآور محلی؛ با تغییر زبان برنامه بین فارسی و انگلیسی تقویم خودکار بین شمسی و میلادی جابه‌جا می‌شود (یا از تنظیمات دستی انتخاب می‌شود).",
        },
        {
          title: "تایمر پومودورو و تحلیل عملکرد بهره‌وری",
          detail:
            "جلسات تمرکز ۲۵ دقیقه‌ای همراه با صداهای محیطی مطالعه و بخش تحلیل عملکرد و گزارش بهره‌وری برای دنبال کردن میزان تمرکز و پیشرفت روی اهداف روزانه.",
        },
        {
          title: "نمایشگر PDF و ورودی و خروجی PDF، DOCX و HTML",
          detail:
            "مطالعه مستقیم فایل‌های PDF درون برنامه، خواندن و ویرایش اسناد Word (DOCX) و ساخت مستقیم خروجی PDF، DOCX و HTML از یادداشت‌ها و فصل‌های نوشته‌شده.",
        },
        {
          title: "حریم خصوصی ۱۰۰٪ آفلاین روی دستگاه + سطل زباله و بکاپ",
          detail:
            "تمام یادداشت‌ها، ویس‌ها و فایل‌های شما فقط روی حافظه گوشی ذخیره می‌شوند و به هیچ سرور خارجی منتقل نمی‌شوند؛ همراه با سطل زباله ۷ روزه و بکاپ آفلاین JSON برای بازیابی روی گوشی جدید.",
        },
        {
          title: "تراز دقیق متن‌های دوزبانه فارسی و انگلیسی",
          detail:
            "نوشتن اصطلاح انگلیسی، لینک یا کد وسط پاراگراف فارسی جهت خط و نقطه‌گذاری را به هم نمی‌ریزد و رابط کاربری مدرن آن در حالت روشن و تیره روان اجرا می‌شود.",
        },
      ],
      quickStartHeading: "شروع سریع در ۳ قدم",
      quickStartSteps: [
        {
          title: "نصب بدون ساخت حساب",
          detail:
            "اپلیکیشن رتا را از کافه‌بازار یا مایکت نصب کنید و بدون ثبت‌نام مستقیم وارد محیط کار شوید.",
        },
        {
          title: "انتخاب تقویم و ساخت اولین یادداشت",
          detail:
            "زبان و تقویم دلخواهتان (شمسی یا میلادی) را تنظیم کنید و اولین یادداشت متنی، تصویری، نقاشی، ویس یا لیست کارها را بسازید.",
        },
        {
          title: "تمرکز با پومودورو و خروجی سند",
          detail:
            "هنگام مطالعه تایمر پومودورو را روشن کنید، گزارش بهره‌وری خود را ببینید و هر زمان خواستید خروجی PDF، DOCX یا HTML بگیرید یا بکاپ آفلاین ذخیره کنید.",
        },
      ],
      galleryNote: "اسکرین‌شات‌های واقعی گرفته‌شده از محیط کاربری فارسی و تمرکز رتا",
      screenshots: [
        {
          src: "/images/projects/rata-fa-home.webp",
          alt: "نمای صفحه اصلی فارسی اپلیکیشن رتا با لیست یادداشت‌ها و دسترسی سریع",
          caption: "نمای اصلی، برنامه‌ریزی و دسته‌بندی",
          detail: "محیط ساده و جستجوی آنی در میان یادداشت‌ها و کارهای روزانه بدون نیاز به اینترنت.",
        },
        {
          src: "/images/projects/rata-fa-writer.webp",
          alt: "حالت نویسندگی و ویرایشگر پیشرفته رتا با پشتیبانی کامل از چیدمان راست‌به‌چپ",
          caption: "حالت نویسندگی، نقاشی، ویس و خروجی سند",
          detail: "مدیریت فصل‌ها، تصویر، طراحی، ویس و خروجی آماده PDF، DOCX و HTML بدون به‌هم‌ریختگی متن فارسی.",
        },
        {
          src: "/images/projects/rata-fa-pomodoro.webp",
          alt: "بخش تایمر تمرکز پومودورو در اپلیکیشن رتا",
          caption: "تایمر پومودورو و تحلیل بهره‌وری",
          detail: "جلسات تمرکز ۲۵ دقیقه‌ای، صداهای محیطی مطالعه و گزارش عملکرد روزانه و هفتگی.",
        },
      ],
      sections: [
        {
          eyebrow: "معماری و سرعت",
          heading: "فلاتر (v1.5.0+10) با الگوی BLoC و دیتابیس محلی Hive",
          body: "جداسازی شفاف منطق تجاری و تبدیل تقویم شمسی و میلادی از رابط کاربری باعث می‌شود رتا بدون معطلی شبکه اجرا شود و جستجو میان بیش از ۵۰۰ یادداشت روی گوشی‌های میان‌رده کاملاً روان بماند.",
        },
        {
          eyebrow: "ابزارهای سند، رسانه و مارکت",
          heading: "ویرایشگر پیشرفته، PDF/DOCX/HTML و بیلد مجزای بازار و مایکت",
          body: "ویرایشگر flutter_quill همراه با تخته نقاشی، برش تصویر و پیوست ویس (record و just_audio)، نمایشگر pdfrx، تبدیلگر PDF/DOCX/HTML و اعلان‌های محلی زمان‌بندی‌شده کاملاً روی دستگاه اجرا می‌شوند و پرداخت درون‌برنامه‌ای بازار و مایکت با --dart-define از هسته جدا شده است.",
        },
      ],
      relatedLinks: [
        { label: "برنامه‌نویسی فلاتر و موبایل ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "معماری داده و مدیریت وضعیت ←", href: "/fa/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "رتا یک محصول تجاری با سورس خصوصی است و با شناسه ir.hita.rata در کافه‌بازار و مایکت منتشر شده است. برای حفظ حقوق محصول و زیرساخت فروش، مخزن کد خصوصی می‌ماند و نسخه رسمی از استورها قابل دریافت است.",
      externalLinks: [
        { label: "دریافت رتا از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "دریافت رتا از مایکت ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
      faq: [
        {
          q: "آیا یادداشت‌ها و فایل‌های من در رتا روی سرور ذخیره می‌شوند؟",
          a: "تمام یادداشت‌ها، کارها، ویس‌ها و فایل‌های شما به‌صورت ۱۰۰٪ آفلاین درون حافظه محلی گوشی (Hive) ذخیره می‌شوند و به هیچ سرور خارجی ارسال نمی‌شوند.",
        },
        {
          q: "اگر گوشی‌ام را عوض کنم چطور یادداشت‌هایم را منتقل کنم؟",
          a: "از بخش پشتیبان‌گیری یک فایل بکاپ آفلاین JSON ذخیره کنید و روی گوشی جدید با گزینه «ادغام» یا «جایگزینی کامل» بازیابی کنید تا تمام اطلاعاتتان برگردد.",
        },
        {
          q: "رتا از چه فرمت‌های سندی برای باز کردن و خروجی گرفتن پشتیبانی می‌کند؟",
          a: "رتا هم نمایشگر داخلی PDF دارد، هم فایل‌های DOCX را می‌خواند و ویرایش می‌کند و هم از نوشته‌های شما خروجی آماده PDF، DOCX و HTML می‌سازد.",
        },
        {
          q: "اپلیکیشن رتا را از کجا می‌توان نصب کرد؟",
          a: "نسخه رسمی v1.5.0+10 با نام رتا (Rata) و شناسه ir.hita.rata روی کافه‌بازار و مایکت منتشر شده است و مخزن سورس به دلیل زیرساخت فروش خصوصی است.",
        },
        {
          q: "اگر در یک یادداشت فارسی، عبارت انگلیسی یا تاریخ بنویسیم چه می‌شود؟",
          a: "مثلاً اگر وسط یک پاراگراف فارسی کد یا اصطلاح انگلیسی بنویسید، جهت راست‌به‌چپ یا چپ‌به‌راست هر پاراگراف مستقل تنظیم می‌شود و تقویم همگام با زبان برنامه بین شمسی و میلادی جابه‌جا می‌شود.",
        },
        {
          q: "اگر یک یادداشت مهم به‌اشتباه پاک شود راه برگشت دارد؟",
          a: "یادداشت‌های حذف‌شده ابتدا به سطل زباله داخلی می‌روند تا پیش از حذف نهایی بتوانید آن‌ها را با یک لمس بازیابی کنید.",
        },
      ],
    },
    {
      slug: "babri-khan",
      name: "ببری خان",
      brandSubtitle: "بازی دورهمی ایرانی، حدس کلمه و پانتومیم",
      inspectLabel: "بررسی نسخه ۱.۳.۰ ببری خان ←",
      archHeading: "پشت صحنه فنی: کاتلین بومی، حسگر حرکتی و صدای بدون تأخیر AudioTrack",
      logo: {
        src: "/images/projects/babrikhan-logo-sm.webp",
        alt: "لوگوی بازی ببری خان",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/babri-khan/",
      altPath: "/projects/babri-khan/",
      metaTitle: "بازی دورهمی ببری خان | حدس کلمه و پانتومیم - عرفان هیتا",
      metaDescription:
        "دانلود ببری خان نسخه ۱.۳.۰ برای اندروید. بازی دورهمی خانوادگی، حدس کلمه گروهی، اسم روی پیشانی و پانتومیم آفلاین با ۷۹ دسته و ۲۱٬۰۹۵ کارت فارسی.",
      heroTitle: "ببری خان، بازی دورهمی، حدس کلمه گروهی و پانتومیم",
      heroLead:
        "گوشی را افقی روی پیشانی بگذارید تا فقط دوستانتان کلمه روی صفحه را ببینند و با توضیح، مثال، پانتومیم یا صدا درآوردن کمک کنند قبل از تمام شدن وقت کلمه را حدس بزنید. فقط گفتن خود کلمه ممنوع است. ببری خان یک بازی دورهمی اندروید و هدزآپ (Heads Up) فارسی برای جمع‌های دوستانه و بازی دورهمی خانوادگی است که در نسخه ۱.۳.۰ با ظاهر گرم «جعبه مقوایی»، ۷۹ دسته موضوعی، ۲۱٬۰۹۵ کارت فارسی، ۵ سبک بازی و اجرای کاملاً آفلاین عرضه شده است.",
      oneLiner:
        "بازی دورهمی، حدس کلمه گروهی و پانتومیم آفلاین برای اندروید (نسخه ۱.۳.۰) با ۷۹ دسته موضوعی، ۲۱٬۰۹۵ کارت فارسی، ۵ سبک بازی و مسابقه ۲ تا ۴ تیمه.",
      statusLabel: "منتشرشده · v1.3.0",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Kotlin نیتیو", "Jetpack Compose v1.3.0", "۷۹ دسته · ۲۱٬۰۹۵ کارت", "۵ سبک بازی", "ژیروسکوپ + AudioTrack"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-v13-hero.webp",
        alt: "بنر بازی ببری خان نسخه ۱.۳.۰ با نماد ببری خان، ۷۹ دسته موضوعی، بیش از ۲۱٬۰۰۰ کارت واقعی و اجرای کاملاً آفلاین",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-v13-hero.webp",
        alt: "تصویر معرفی نسخه ۱.۳.۰ بازی دورهمی، حدس کلمه و پانتومیم ببری خان",
      },
      metrics: [
        { value: "v1.3.0", label: "نسخه منتشرشده (حدود ۶.۸ مگابایت)" },
        { value: "۷۹ دسته", label: "۱۲ گروه اصلی (۴ دسته رایگان)" },
        { value: "۲۱٬۰۹۵", label: "کارت فارسی (بدون تکرار در هر دسته)" },
        { value: "۵ سبک بازی", label: "همراه با مسابقه تیمی و ترکیب دسته‌ها" },
      ],
      featuresHeading: "در نسخه ۱.۳.۰ ببری خان چه امکاناتی آماده است؟",
      featuresSub: "۱۰۰٪ آفلاین · اندروید ۷ به بالا · کاهش حدود ۳.۵ مگابایتی حجم برنامه",
      features: [
        {
          title: "۷۹ دسته فارسی و ۲۱٬۰۹۵ کارت در ۱۲ گروه موضوعی",
          detail:
            "چهار دسته «غذاهای ایرانی»، «حیوانات خانگی»، «نوستالژی دهه ۶۰ و ۷۰» و «بازیکنان فوتبال» از لحظه نصب رایگان باز هستند. ۷۵ دسته دیگر و ۱۲ بسته تخفیف‌دار (میانگین ۳۰٪ صرفه‌جویی) به همراه دسته تازه «ضرب‌المثل‌های ایرانی» با ۸۷ ضرب‌المثل کامل در دسترس قرار دارند.",
        },
        {
          title: "۵ سبک بازی در یک برنامه برای بازی پانتومیم و دورهمی",
          detail:
            "با یک لمس میان سبک‌های «عادی»، «پانتومیم»، «صدابازی»، «تک‌کلمه‌ای» و «۵ ثانیه‌ای» جابه‌جا شوید. این تنوع باعث می‌شود یک بازی دورهمی خنده‌دار حتی با تکرار یک دسته، حال‌وهوای تازه‌ای بسازد.",
        },
        {
          title: "ترکیب چند دسته (Mix Mode) بدون تکرار در یک راند",
          detail:
            "از میان دسته‌های باز، ۲ تا ۵ دسته را هم‌زمان انتخاب کنید تا کارت‌ها به‌صورت متوازن و نوبتی بُر زده شوند. برای نمونه، ترکیب «غذاهای ایرانی» (۱۶۴ کارت) و «حیوانات خانگی» (۷۹ کارت) یک راند ترکیبی با ۲۴۳ کارت می‌سازد.",
        },
        {
          title: "مسابقه تیمی (Team Mode) با سقف پاس و راند طلایی",
          detail:
            "برای ۲ تا ۴ تیم نام دلخواه بگذارید و ۱ تا ۵ دور بازی تعریف کنید. این بازی فکری گروهی امکان تعیین سقف پاس (نامحدود، ۳ پاس یا ۵ پاس) و راند طلایی تساوی‌شکنی را نیز دارد.",
        },
        {
          title: "بازطراحی کامل «جعبه مقوایی» و کنترل با حرکت گوشی",
          detail:
            "رنگ‌بندی تیره قبلی جای خود را به پالت گرم و خوانای کاغذی (کتان، سفالی ایرانی، سبز کاجی و عسلی کهنه) با سایه فیزیکی کارت‌ها داده است. برای امتیازگیری می‌توانید گوشی را رو به پایین و برای پاس دادن رو به بالا خم کنید یا از دکمه‌های لمسی استفاده کنید.",
        },
        {
          title: "پیش‌نمایش کارت‌ها پیش از خرید و اصلاح سریع امتیاز",
          detail:
            "پیش از خرید هر دسته قفل‌شده، ۲ کارت واقعی نمایش داده می‌شود و قیمت بسته کامل در کنار خرید تکی قرار می‌گیرد. همچنین در صفحه نتایج انفرادی و تیمی می‌توانید با یک لمس وضعیت هر کلمه را بین «درست ⇄ پاس» عوض کنید.",
        },
      ],
      quickStartHeading: "چطور در ۳ قدم بازی را شروع کنید؟",
      quickStartSteps: [
        {
          title: "انتخاب دسته، سبک بازی و زمان راند",
          detail:
            "یک دسته یا ترکیب ۲ تا ۵ دسته باز را انتخاب کنید، یکی از ۵ سبک بازی را برگزینید و زمان ۶۰، ۹۰، ۱۲۰ ثانیه یا حالت بی‌پایان را برای بازی تکی یا مسابقه ۲ تا ۴ تیمه تنظیم کنید.",
        },
        {
          title: "گوشی روی پیشانی و شروع سرنخ‌ها",
          detail:
            "گوشی را افقی روی پیشانی بگذارید تا فقط هم‌تیمی‌ها کلمه روی صفحه را ببینند و با توضیح، مثال، اجرای پانتومیم یا صدا درآوردن سرنخ بدهند (گفتن خود کلمه ممنوع است).",
        },
        {
          title: "خم کردن گوشی و ویرایش سریع نتایج",
          detail:
            "با هر حدس درست گوشی را به سمت پایین و برای رد کردن کلمه سخت به سمت بالا خم کنید. در پایان وقت، اگر حرکت گوشی اشتباه ثبت شد، با یک لمس در کارنامه «درست ⇄ پاس» را اصلاح کنید.",
        },
      ],
      galleryNote: "اسکرین‌شات‌های رسمی کافه‌بازار و مایکت از نسخه ۱.۳.۰ (بازطراحی جعبه مقوایی)",
      landscapeShowcase: {
        src: "/images/projects/babrikhan-v13-gameplay.webp",
        alt: "تصویر گیم‌پلی افقی نسخه ۱.۳.۰ ببری خان با کارت «ساطری‌پلو»، تایمر و دکمه‌های لمسی درست و پاس",
        caption: "گیم‌پلی افقی روی پیشانی با فونت درشت فارسی",
        detail: "نمایش پرکنتراست کلمه برای خواندن آسان در فاصله مهمانی، همراه با پشتیبانی هم‌زمان از حسگر حرکتی سر و دکمه‌های لمسی روی صفحه.",
      },
      screenshots: [
        {
          src: "/images/projects/babrikhan-v13-home-decks.webp",
          alt: "صفحه خانه نسخه ۱.۳.۰ ببری خان با نمایش ۷۹ دسته موضوعی، بیش از ۲۱٬۰۰۰ کارت و ۴ دسته رایگان",
          caption: "۷۹ دسته و ۲۱٬۰۹۵ کارت فارسی",
          detail: "صفحه اصلی با سبک گرم مقوایی، ۴ دسته رایگان برای شروع فوری و دسترسی به ۱۲ گروه موضوعی.",
        },
        {
          src: "/images/projects/babrikhan-v13-mix-mode.webp",
          alt: "صفحه ترکیب چند دسته ببری خان برای انتخاب هم‌زمان ۲ تا ۵ دسته باز در یک بازی",
          caption: "ترکیب ۲ تا ۵ دسته (Mix Mode)",
          detail: "بُر زدن متوازن کارت‌ها میان دسته‌های مختلف برای ساخت راندهای تازه بدون تکرار کارت در یک صف.",
        },
        {
          src: "/images/projects/babrikhan-v13-rule-modes.webp",
          alt: "صفحه شروع سریع ببری خان با ۵ سبک بازی عادی، پانتومیم، صدابازی، تک‌کلمه‌ای و ۵ ثانیه‌ای",
          caption: "۵ سبک بازی در یک برنامه",
          detail: "تنظیم سریع سبک‌های عادی، پانتومیم، صدابازی، تک‌کلمه‌ای و ۵ ثانیه‌ای کنار تایمر و مسابقه تیمی.",
        },
        {
          src: "/images/projects/babrikhan-v13-results-edit.webp",
          alt: "صفحه نتایج نسخه ۱.۳.۰ ببری خان با دکمه اصلاح سریع درست و پاس و پیشنهاد دسته ضرب‌المثل‌های ایرانی",
          caption: "اصلاح سریع «درست ⇄ پاس»",
          detail: "تغییر وضعیت هر کلمه با یک لمس در پایان راند انفرادی و تیمی همراه با به‌روزرسانی لحظه‌ای امتیاز.",
        },
        {
          src: "/images/projects/babrikhan-v13-bundles-offline.webp",
          alt: "صفحه معرفی بسته اقتصادی ادبیات و کتاب ببری خان با ۳۰ درصد تخفیف و دسترسی دائمی آفلاین",
          caption: "بسته‌های اقتصادی و پیش‌نمایش کارت",
          detail: "نمایش ۲ کارت واقعی پیش از خرید و مقایسه مستقیم قیمت تکی با ۱۲ بسته تخفیف‌دار دائمی.",
        },
      ],
      sections: [
        {
          eyebrow: "حسگر و صدا",
          heading: "پخش صدای بدون تأخیر با AudioTrack و کالیبراسیون حسگر حرکتی",
          body: "پخش‌کننده معمولی MediaPlayer در ریتم تند بازی دچار مکث می‌شود. ببری خان افکت‌های صوتی PCM را مستقیم با API سطح پایین AudioTrack پخش می‌کند و زاویه گوشی را با شتاب‌سنج، ژیروسکوپ و تایمر SystemClock.elapsedRealtime() می‌سنجد. در نسخه ۱.۳.۰، انتشار مداوم داده خام rawPitch حین بازی متوقف شد تا اسکرول و جابه‌جایی کارت‌ها روان‌تر اجرا شوند.",
        },
        {
          eyebrow: "کاتلین بومی و انتشار",
          heading: "Jetpack Compose و تفکیک بیلد بازار و مایکت (Multi-Flavor)",
          body: "این بازی با Kotlin بومی و Jetpack Compose (نسخه Compose BOM 2025.05.00، کتابخانه core-ktx 1.16.0، مجموعه lifecycle 2.9.0 و datastore-preferences 1.1.7) و بدون موتور سه‌بعدی سنگین ساخته شده است. حجم فایل نصبی حدود ۳.۵ مگابایت کمتر شده و بیلد arm64-v8a به ۶.۷۸ مگابایت در کافه‌بازار و ۶.۷۵ مگابایت در مایکت رسیده است. پرداخت Poolakey، رابط AIDL و ردیابی AdTrace 2.6.1 نیز در قالب بیلدهای جداگانه نگه داشته شده‌اند.",
        },
      ],
      relatedLinks: [
        { label: "مهندسی کاتلین نیتیو و فلاتر ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "اصول معماری نرم‌افزار ←", href: "/fa/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "ببری خان یک محصول تجاری با سورس بسته است و روی کافه‌بازار و مایکت منتشر می‌شود. سورس آن خصوصی می‌ماند و برای دانلود بازی دورهمی و دانلود بازی پانتومیم ببری خان، نسخه اصلی ۱.۳.۰ به‌صورت رایگان از لینک‌های زیر نصب می‌شود (بسته‌های بیشتر اختیاری و درون‌برنامه‌ای هستند).",
      externalLinks: [
        { label: "نصب ببری خان از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "نصب ببری خان از مایکت ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
      faq: [
        {
          q: "در نسخه ۱.۳.۰ ببری خان چه تغییراتی انجام شده است؟",
          a: "بازطراحی کامل رابط کاربری با سبک گرم مقوایی، افزودن دسته «ضرب‌المثل‌های ایرانی» با ۸۷ ضرب‌المثل کامل، ۵ سبک بازی (عادی، پانتومیم، صدابازی، تک‌کلمه‌ای و ۵ ثانیه‌ای)، ترکیب هم‌زمان ۲ تا ۵ دسته، تعیین سقف پاس در مسابقه تیمی، اصلاح سریع «درست ⇄ پاس» در نتایج، پیش‌نمایش ۲ کارت پیش از خرید، رفع اشکال بازیابی خریدها و کاهش حدود ۳.۵ مگابایتی حجم برنامه از تغییرات این نسخه است.",
        },
        {
          q: "چند دسته در ببری خان رایگان است و قیمت بسته‌ها چطور محاسبه می‌شود؟",
          a: "از میان ۷۹ دسته موضوعی و ۲۱٬۰۹۵ کارت فارسی، ۴ دسته رایگان از لحظه نصب باز هستند. ۷۵ دسته دیگر به‌صورت تکی یا در قالب ۱۲ بسته اقتصادی با میانگین حدود ۳۰٪ تخفیف در کافه‌بازار و مایکت ارائه می‌شوند و پیش از خرید می‌توانید ۲ کارت واقعی هر دسته را ببینید.",
        },
        {
          q: "آیا ببری خان بدون اینترنت در سفر و مهمانی اجرا می‌شود؟",
          a: "تمام دسته‌ها، کارت‌ها، تایمر، تشخیص حرکت گوشی، صداها، حالت ترکیبی و جدول امتیازها به‌صورت ۱۰۰٪ آفلاین روی یک گوشی اندروید ۷ به بالا اجرا می‌شوند.",
        },
        {
          q: "اگر حسگر حرکتی گوشی یک کلمه را اشتباه درست یا پاس ثبت کرد، چه کار کنیم؟",
          a: "در پایان هر راند (تکی یا تیمی)، کافی است روی همان کلمه بزنید تا وضعیتش بین «درست ⇄ پاس» جابه‌جا شود و امتیاز و بهترین رکورد همان لحظه اصلاح شوند.",
        },
        {
          q: "حالت ترکیبی (Mix Mode) چطور مانع تکرار کارت‌ها در جمع می‌شود؟",
          a: "مثلاً وقتی ۳ دسته غذا، فیلم و ضرب‌المثل را هم‌زمان انتخاب کنید، همه کارت‌ها در یک دسته واحد بُر می‌خورند تا در طول همان راند هیچ کلمه‌ای دو بار نیفتد.",
        },
        {
          q: "اگر بازی حذف و دوباره نصب شود، بسته‌های خریداری‌شده برمی‌گردند؟",
          a: "با ورود به همان حساب کافه‌بازار یا مایکت و زدن گزینه بازیابی خریدها داخل برنامه، تمام بسته‌های قبلی دوباره فعال می‌شوند.",
        },
      ],
    },
  ],
};

export const PILLAR_PAGES_CLEAN: Record<Lang, Record<Pillar, PillarPageData>> = {
  en: {
    seo: {
      pillar: "seo",
      metaTitle: "Technical SEO Specialist | Audits - Erfan Hita",
      metaDescription:
        "Technical SEO audits, multi-level site architecture and keyword mapping, crawling automation, and SerpTect engineering by Erfan Hita.",
      eyebrow: "SEARCH & ARCHITECTURE",
      h1: "Technical SEO built from crawl data and code.",
      lead: "I treat search architecture as engineering. Before writing headings or briefs, I map parent-child URL trees, compare raw HTML against rendered DOM, eliminate cannibalization, and automate repeating audits inside SerpTect.",
      portraitAlt: "Erfan Hita in navy suit representing SEO architecture",
      primaryCta: { label: "Inspect SerpTect System →", href: "/projects/serptect/" },
      secondaryCta: { label: "Request an Architecture Audit", href: "/contact/" },
      productsHeading: "SEO Engineering Showcase",
      productsSub: "Inspect the internal system and real UI screens",
      specializationsHeading: "Core SEO Specializations",
      specializationsSub: "Three focused disciplines across crawling, URL structure, and Python",
      specializations: [
        {
          tag: "01 · Crawl & Rendering",
          title: "Technical SEO Audit",
          href: "/seo/technical-audit/",
          ctaLabel: "Read Technical SEO Audit Guide →",
          summary:
            "Compare initial View Source responses against rendered DOM, trace redirect chains, fix index bloat, and verify structured data and loading performance.",
          tags: ["View Source vs DOM", "Redirect Chains", "Indexability", "Schema & GEO"],
        },
        {
          tag: "02 · Intent & Hierarchy",
          title: "Website Architecture & Keyword Mapping",
          href: "/seo/website-architecture/",
          ctaLabel: "Explore Architecture Blueprint →",
          summary:
            "Design multi-level parent/child hierarchies backed by real SERP evidence and search intent separation—protecting historical link equity on existing URLs.",
          tags: ["Keyword Mapping", "Cannibalization Check", "KEEP / MERGE / SPLIT", "Hreflang"],
        },
        {
          tag: "03 · Python & Pipelines",
          title: "SEO Automation & SerpTect",
          href: "/seo/automation/",
          ctaLabel: "Review SEO Automation Workflows →",
          summary:
            "Build custom Python crawlers, Search Console delta reporters, internal link validators, and FastAPI workspaces when off-the-shelf SaaS tools run out of precision.",
          tags: ["Python", "FastAPI", "Playwright", "GSC Diagnostics"],
        },
      ],
      noteEyebrow: "Methodology",
      noteTitle: "Verifiable crawl data and strict source provenance.",
      noteBody:
        "Every report separates first-party Search Console metrics from field observations and model hypotheses. Existing URLs are audited for impressions, clicks, and referring links before any merge, split, or 301 redirect happens.",
      bottomCta: { label: "View Technical Case Studies →", href: "/case-studies/" },
      otherPillarCta: { label: "Switch to Software Engineering", href: "/developer/" },
      faq: [
        {
          q: "What happens during a technical SEO audit by Erfan Hita?",
          a: "The audit inspects raw View Source HTML alongside Playwright-rendered DOM, maps every HTTP redirect hop, validates canonical and hreflang pairs, checks indexation blockers, and logs concrete template-level fixes.",
        },
        {
          q: "Why use structured site architecture instead of a flat keyword spreadsheet?",
          a: "A flat keyword sheet cannot prevent overlapping pages from competing for the same query. A structured page plan assigns each URL its parent page, primary keyword, search intent, live SERP proof, legacy equity, and exact action (keep, optimize, merge, or 301 redirect) before development starts.",
        },
        {
          q: "Do you rewrite or delete existing URLs on established sites?",
          a: "No URL is deleted or merged blindly. Legacy pages first go through Search Console, backlink, and revenue checks so working pages receive KEEP or OPTIMIZE actions while true duplicates receive clean 301 redirects.",
        },
      ],
    },
    dev: {
      pillar: "dev",
      metaTitle: "Flutter Software Developer | KMP - Erfan Hita",
      metaDescription:
        "Kotlin Multiplatform, native Jetpack Compose Android apps, offline-first Flutter workspaces, and clean software architecture by Erfan Hita.",
      eyebrow: "CODE & PRODUCTS",
      h1: "Software engineered for mobile, desktop, and daily reliability.",
      lead: "I design and ship products end to end—from native Android party games using Jetpack Compose and sensor APIs to offline-first Flutter workspaces and encrypted Kotlin Multiplatform tools.",
      portraitAlt: "Erfan Hita in burgundy hoodie representing software engineering",
      primaryCta: { label: "Browse Shipped Products →", href: "/projects/" },
      secondaryCta: { label: "Discuss a Software Build", href: "/contact/" },
      productsHeading: "Shipped Products & Open Source",
      productsSub: "Real interface screens and verified repository status",
      specializationsHeading: "Engineering Focus",
      specializationsSub: "Clean architecture, hardware polish, offline resilience",
      specializations: [
        {
          tag: "01 · Mobile & Desktop UI",
          title: "Flutter & Cross-Platform Engineering",
          href: "/developer/flutter-cross-platform/",
          ctaLabel: "Explore Flutter & KMP Engineering →",
          summary:
            "Ship responsive RTL/LTR applications backed by BLoC state discipline, local Hive/Room persistence, Kotlin Multiplatform sharing, and smooth native frame rates.",
          tags: ["Kotlin Multiplatform", "Flutter + BLoC", "Jetpack Compose", "Bilingual RTL/LTR"],
        },
        {
          tag: "02 · Core Systems & AI",
          title: "Software Architecture, Encryption & Tooling",
          href: "/developer/architecture-backend-ai/",
          ctaLabel: "Review System Architecture Craft →",
          summary:
            "Build clear module boundaries, client-side encryption workflows, local Python/FastAPI control planes, and automated test suites verifying every change.",
          tags: ["AES-256-GCM", "FastAPI", "Modular Architecture", "Automated Testing"],
        },
      ],
      noteEyebrow: "Shipping Standard",
      noteTitle: "Real devices, real stores, transparent code status.",
      noteBody:
        "Open-source systems like ARZHIVA publish 934 Kotlin source files, 421 passing tests, and 5 architecture decision records under GNU AGPLv3. Store releases like Rata and Babri Khan provide direct Bazaar and Myket links while keeping private product code protected.",
      bottomCta: { label: "Inspect SerpTect Web Workspace →", href: "/projects/serptect/" },
      otherPillarCta: { label: "Switch to SEO Architecture", href: "/seo/" },
      faq: [
        {
          q: "When do you choose Kotlin Multiplatform over Flutter?",
          a: "Kotlin Multiplatform works best when an app shares complex cryptographic, file I/O, or native TDLib logic across Android and desktop OS targets (like ARZHIVA across 4 OSes), while Flutter fits mobile-first UI speed (like Rata).",
        },
        {
          q: "Which of your software projects are open source vs closed source?",
          a: "ARZHIVA (GNU AGPLv3) and the sanitized core engine of SerpTect (Apache 2.0) are open source on GitHub, whereas commercial store apps Rata (v1.5.0+10) and Babri Khan (v1.3.0) stay private to protect store infrastructure.",
        },
        {
          q: "How do you handle bilingual English and Persian interfaces in mobile apps?",
          a: "Interfaces set explicit directional alignment per paragraph, load native Persian weights properly without broken cursive shaping, and map localized dates such as automatic Jalali and Gregorian calendar views cleanly.",
        },
      ],
    },
  },
  fa: {
    seo: {
      pillar: "seo",
      metaTitle: "متخصص سئو | مشاور سئو و معماری سایت - عرفان هیتا",
      metaDescription:
        "مشاوره و ممیزی فنی سئو، سئو داخلی (On-Page)، معماری سایت و کیورد ریسرچ و سیستم اتوماسیون سئو سرپتکت اثر عرفان هیتا.",
      eyebrow: "جستجو و معماری رشد",
      h1: "سئو تکنیکال بر پایه داده کرال و مهندسی وب.",
      lead: "سئو برای من با کد و ساختار شروع می‌شود، نه با شعارهای تکراری. پیش از تولید محتوا، درخت والد و فرزند آدرس‌ها را طراحی می‌کنم، خروجی سورس خام را با DOM رندرشده مقایسه می‌کنم و تداخل صفحات را در سیستم سرپتکت از بین می‌برم.",
      portraitAlt: "عرفان هیتا در بخش سئو و معماری رشد",
      primaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "درخواست ممیزی معماری سایت", href: "/fa/contact/" },
      productsHeading: "معرفی سیستم اختصاصی سئو",
      productsSub: "ابتدا ساختار محصول و محیط کاربری واقعی آن را ببینید",
      specializationsHeading: "شاخه‌های تخصصی سئو",
      specializationsSub: "سه مسیر متمرکز و عملیاتی",
      specializations: [
        {
          tag: "۰۱ · کرال و رندرینگ",
          title: "ممیزی سئو تکنیکال",
          href: "/fa/seo/technical-audit/",
          ctaLabel: "بررسی روش ممیزی تکنیکال ←",
          summary:
            "بررسی دقیق سورس خام HTML در برابر DOM رندرشده، پاک‌سازی زنجیره ریدایرکت‌ها، کنترل صفحات ایندکس‌نشده و پیاده‌سازی داده‌های ساختاریافته.",
          tags: ["سورس خام و DOM", "زنجیره ریدایرکت", "بودجه کرال", "اسکیما و GEO"],
        },
        {
          tag: "۰۲ · قصد جستجو و ساختار",
          title: "معماری سایت و کیورد ریسرچ",
          href: "/fa/seo/website-architecture/",
          ctaLabel: "بررسی معماری سایت و کیورد ریسرچ ←",
          summary:
            "چیدمان چندلایه صفحات بر اساس شواهد واقعی SERP و تفکیک قصد کاربر، همراه با حفظ اعتبار لینک‌ها و ترافیک صفحات قدیمی.",
          tags: ["معماری سایت", "کنترل کنیبالیزیشن", "حفظ یا ادغام URL", "Hreflang"],
        },
        {
          tag: "۰۳ · پایتون و پایپ‌لاین",
          title: "اتوماسیون سئو و سرپتکت",
          href: "/fa/seo/automation/",
          ctaLabel: "مشاهده ساختار اتوماسیون سرپتکت ←",
          summary:
            "توسعه کرالرهای پایتونی، تحلیل‌گرهای سرچ کنسول و پنل‌های سریع FastAPI در مواقعی که ابزارهای آماده دقت کافی ندارند.",
          tags: ["Python", "FastAPI", "Playwright", "تحلیل سرچ کنسول"],
        },
      ],
      noteEyebrow: "اصل کاری",
      noteTitle: "داده واقعی سرچ کنسول، نه عددسازی تخیلی.",
      noteBody:
        "در تمام گزارش‌ها، میان داده‌های واقعی Google Search Console و فرضیه‌های تحلیلی مرز روشن می‌گذارم؛ مثلاً پیش از حذف یا ادغام یک صفحه قدیمی در همین پروژه، ایمپرشن، کلیک و ارزش لینک‌های آن را ثبت می‌کنم تا هیچ ترافیک فعالی از دست نرود.",
      bottomCta: { label: "گزارش کار و نمونه‌کار ←", href: "/fa/case-studies/" },
      otherPillarCta: { label: "ورود به بخش برنامه‌نویسی", href: "/fa/developer/" },
      faq: [
        {
          q: "در ممیزی سئو تکنیکال دقیقاً چه مواردی روی سایت بررسی می‌شود؟",
          a: "کد HTML اولیه (View Source) در کنار خروجی رندرشده مرورگر، زنجیره‌های ریدایرکت ۳۰۱/۳۰۲، تگ‌های کنونیکال و hreflang، وضعیت ایندکس‌پذیری، سرعت پاسخ سرور و ساختار اسکیما بررسی و با راه‌حل دقیق مستند می‌شوند.",
        },
        {
          q: "چرا به‌جای یک لیست ساده کلمات کلیدی از نقشه ساختارمند معماری سایت استفاده می‌کنید؟",
          a: "یک جدول ساده مشخص نمی‌کند کدام صفحه مالک اصلی یک کلمه کلیدی است و کدام صفحات نباید ساخته شوند؛ اما در نقشه معماری سایت برای هر صفحه والد و فرزند، شواهد نتایج گوگل (SERP)، قصد کاربر، اعتبار آدرس‌های قبلی و تصمیم نهایی (ماندن، بهینه‌سازی، ادغام یا ریدایرکت ۳۰۱) پیش از اجرا مشخص می‌شود.",
        },
        {
          q: "آیا هنگام طراحی معماری جدید، آدرس‌های قدیمی سایت حذف می‌شوند؟",
          a: "هیچ URL قدیمی بدون بررسی کلیک، ایمپرشن، بک‌لینک و درآمد در سرچ کنسول تغییر داده یا حذف نمی‌شود؛ صفحات سالم با برچسب KEEP حفظ می‌شوند و فقط صفحات تکراری با ۳۰۱ تمیز ادغام می‌گردند.",
        },
      ],
    },
    dev: {
      pillar: "dev",
      metaTitle: "توسعه دهنده نرم افزار | طراحی اپلیکیشن - عرفان هیتا",
      metaDescription:
        "طراحی و ساخت اپلیکیشن موبایل و دسکتاپ با کاتلین مالتی‌پلتفرم، اندروید نیتیو Jetpack Compose و فلاتر آفلاین با کد تمیز اثر عرفان هیتا.",
      eyebrow: "مهندسی و محصولات",
      h1: "توسعه نرم‌افزار برای موبایل، دسکتاپ و کاربری روزمره.",
      lead: "از بازی‌های گروهی نیتیو با Jetpack Compose و سنسور ژیروسکوپ گرفته تا اپلیکیشن‌های آفلاین فلاتر و مدیر فایل رمزنگاری‌شده با Kotlin Multiplatform را از صفر طراحی و منتشر می‌کنم.",
      portraitAlt: "عرفان هیتا در بخش توسعه نرم‌افزار",
      primaryCta: { label: "مشاهده محصولات منتشرشده ←", href: "/fa/projects/" },
      secondaryCta: { label: "گفتگو درباره پروژه نرم‌افزاری", href: "/fa/contact/" },
      productsHeading: "محصولات منتشرشده و منبع‌باز",
      productsSub: "اسکرین‌شات‌های واقعی و وضعیت روشن انتشار",
      specializationsHeading: "حوزه‌های مهندسی نرم‌افزار",
      specializationsSub: "ساختار تمیز، سرعت بالا و عملکرد آفلاین",
      specializations: [
        {
          tag: "۰۱ · موبایل و دسکتاپ",
          title: "برنامه‌نویسی فلاتر و کراس‌پلتفرم",
          href: "/fa/developer/flutter-cross-platform/",
          ctaLabel: "بررسی تجربه فلاتر و کاتلین ←",
          summary:
            "پیاده‌سازی اپلیکیشن‌های روان فارسی و انگلیسی با معماری BLoC، دیتابیس‌های محلی Hive و Room، کاتلین مالتی‌پلتفرم و رابط کاربری Jetpack Compose.",
          tags: ["Kotlin Multiplatform", "Flutter + BLoC", "Jetpack Compose", "طراحی دوزبانه RTL"],
        },
        {
          tag: "۰۲ · هسته سیستم و اتوماسیون",
          title: "معماری نرم‌افزار، رمزنگاری و بک‌اند",
          href: "/fa/developer/architecture-backend-ai/",
          ctaLabel: "مشاهده معماری و رمزنگاری ←",
          summary:
            "طراحی مرز ماژول‌های پایدار، رمزنگاری سمت کلاینت، سرویس‌های پایتون و FastAPI و ابزارهای مبتنی بر تست خودکار.",
          tags: ["AES-256-GCM", "FastAPI", "معماری ماژولار", "تست خودکار"],
        },
      ],
      noteEyebrow: "استاندارد انتشار",
      noteTitle: "اجرای واقعی روی گوشی و شفافیت کامل در کد.",
      noteBody:
        "پروژه‌های منبع‌باز مثل آرژیوا با ۹۳۴ فایل کاتلین، ۴۲۱ تست و ۵ سند معماری زیر مجوز GNU AGPLv3 در گیت‌هاب قرار دارند. مثلاً در محصولات تجاری مثل رتا و ببری خان، رابط کاربری واقعی را می‌بینید و مستقیماً به کافه‌بازار و مایکت هدایت می‌شوید.",
      bottomCta: { label: "بررسی رابط وب سرپتکت ←", href: "/fa/projects/serptect/" },
      otherPillarCta: { label: "ورود به بخش سئو", href: "/fa/seo/" },
      faq: [
        {
          q: "در پروژه‌های واقعی چه زمانی سراغ Kotlin Multiplatform می‌روید و چه زمانی فلاتر؟",
          a: "وقتی محصولی مثل آرژیوا نیاز به اشتراک‌گذاری منطق رمزنگاری، کار با فایل یا TDLib هم‌زمان روی اندروید و سه سیستم‌عامل دسکتاپ دارد، KMP انتخاب دقیق‌تری است؛ برای اپلیکیشن‌های موبایلی سریع و دوزبانه مثل رتا، فلاتر سرعت ساخت بالاتری می‌دهد.",
        },
        {
          q: "کدام پروژه‌های شما منبع‌باز هستند و کدام‌ها سورس بسته دارند؟",
          a: "آرژیوا (GNU AGPLv3) و موتور پاک‌سازی‌شده سرپتکت (Apache 2.0) به‌صورت منبع‌باز در گیت‌هاب منتشر شده‌اند؛ اپلیکیشن‌های تجاری رتا (v1.5.0+10) و ببری خان (v1.3.0) به دلیل زیرساخت فروش و مارکت‌ها سورس خصوصی دارند.",
        },
        {
          q: "پشتیبانی واقعی از فارسی و انگلیسی در اپ‌های موبایل چطور انجام می‌شود؟",
          a: "چیدمان متون در سطح پاراگراف برای جلوگیری از به‌هم‌ریختگی عبارات دوجهته تنظیم می‌شود، فونت‌های استاندارد بدون شکستگی حروف نمایش داده می‌شوند و تقویم جلالی و میلادی خودکار با زبان کاربر هماهنگ می‌ماند.",
        },
      ],
    },
  },
};

export const SPECIALIZATIONS: Record<Lang, Record<SpecializationPageData["key"], SpecializationPageData>> = {
  en: {
    "technical-audit": {
      key: "technical-audit",
      pillar: "seo",
      metaTitle: "Technical SEO Audit | View Source - Erfan Hita",
      metaDescription:
        "Deep technical SEO audits comparing View Source vs rendered DOM, fixing redirect chains, crawl waste, canonicals, and schema markup.",
      path: "/seo/technical-audit/",
      altPath: "/fa/seo/technical-audit/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Technical SEO Audit",
      eyebrow: "Technical SEO · Crawl & Indexing",
      h1: "Technical SEO audits from raw HTML to rendered DOM.",
      lead: "A clean visual website can still hide soft 404s, broken canonical tags, client-only links, and multi-hop redirects. Inspecting raw server HTML alongside browser rendering exposes the exact defects stopping search bots from indexing priority pages.",
      primaryCta: { label: "Inspect SerpTect Audit Engine →", href: "/projects/serptect/" },
      secondaryCta: { label: "Request an Audit", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Rendering Gap",
          heading: "View Source vs Rendered DOM Verification",
          body: "Inspect HTTP status codes, raw HTML headings, canonical tags, and internal anchors before JavaScript executes, then diff them against live Chromium DOM output. For example, an SPA route that renders its H1 or pagination links only after client hydration leaves Google's first crawl pass nearly empty.",
          tags: ["HTTP Headers", "Canonical Rules", "Playwright Diff"],
        },
        {
          eyebrow: "02 · Equity Flow",
          heading: "Redirect Chain & Crawl Waste Cleanup",
          body: "Trace multi-hop 301/302 chains, parameterized duplicate URLs, and faceted archive traps back to one concrete rule per defective pattern. Cutting 3-hop legacy redirect loops and blocking junk filter parameters restores crawl budget cleanly to commercial and product pages.",
          tags: ["Redirect Chains", "Crawl Budget", "Robots & Sitemap"],
        },
        {
          eyebrow: "03 · Schema & AI Visibility",
          heading: "Structured Data, Hreflang & Crawler Controls",
          body: "Validate JSON-LD @graph entities, reciprocal en/fa/x-default hreflang pairs, XML sitemap coverage, and robots directives across search and AI retrieval bots. Every recommendation points directly to the exact layout file, server rule, or header responsible for fixing it.",
          tags: ["JSON-LD @graph", "Hreflang Reciprocity", "GEO Readiness"],
        },
      ],
      deliverablesHeading: "What every technical SEO audit delivers",
      deliverables: [
        "Raw HTML vs Chromium Playwright rendering diff across critical templates",
        "Exact hop-by-hop redirect remediation map with zero target guessing",
        "Pixel-width audit (<= 580px titles, <= 920px descriptions) and canonical check",
        "Reciprocal bilingual hreflang, XML sitemap, and Schema/GEO validation report",
      ],
      relatedEyebrow: "Tooling & Proof",
      relatedTitle: "Executed reproducibly inside SerpTect",
      relatedBody:
        "Every technical audit workflow runs deterministically inside SerpTect across 332 automated checks, pairing Scrapy crawl graphs with clean SQLite diffing.",
      relatedPrimary: { label: "Inspect SerpTect Engine →", href: "/projects/serptect/" },
      relatedLinks: [
        { label: "Website Architecture & Keyword Mapping →", href: "/seo/website-architecture/" },
        { label: "Python SEO Automation →", href: "/seo/automation/" },
        { label: "View Source vs Rendered DOM Guide →", href: "/blog/view-source-vs-rendered-dom-audit/" },
        { label: "Read Technical Case Studies →", href: "/case-studies/" },
      ],
      backLabel: "Back to SEO Pillar",
      faq: [
        {
          q: "Why do you compare raw View Source against Playwright rendered DOM?",
          a: "Search engines inspect initial HTML quickly while full JavaScript rendering runs separately and costs crawl budget, so essential titles, body copy, canonicals, and links must exist cleanly in static View Source.",
        },
        {
          q: "How many pages can SerpTect check during a technical audit?",
          a: "SerpTect crawls small 34-page sites like erfanhita.com in under 3 seconds and scales to multi-thousand URL sites via async Scrapy workers backed by an isolated local SQLite database per website.",
        },
        {
          q: "Will changing redirects hurt pages that already rank?",
          a: "Working URLs with existing traffic or backlinks stay untouched while multi-hop chains are flattened to single-step 301 rules pointing directly to the matching canonical URL.",
        },
      ],
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "Website Architecture SEO | Mapping - Erfan Hita",
      metaDescription:
        "Multi-level parent/child website architecture, search intent separation, cannibalization prevention, and bilingual hreflang structure.",
      path: "/seo/website-architecture/",
      altPath: "/fa/seo/website-architecture/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Website Architecture",
      eyebrow: "Website Architecture · Keyword Mapping",
      h1: "Website architecture for SEO backed by SERP evidence.",
      lead: "Good site architecture solves two problems simultaneously: visitors immediately understand where they sit inside the hierarchy, and search engines never hesitate over which overlapping page should rank for a commercial query.",
      primaryCta: { label: "See Site Architecture in SerpTect →", href: "/projects/serptect/" },
      secondaryCta: { label: "Plan Site Architecture", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Separation Rules",
          heading: "Category, Brand, Location & Modifier Clarity",
          body: "Decisions to create a dedicated URL or fold an attribute into a parent hub rest on live Google SERP proof first. For example, if at least one competitor ranks a dedicated page targeting a modifier or product subtype in its SEO title, that intent earns its own dedicated node inside the multi-level tree.",
          tags: ["SERP Evidence First", "Intent Clustering", "Parent / Child Tree"],
        },
        {
          eyebrow: "02 · Existing Equity",
          heading: "KEEP, MERGE, SPLIT & Redirect Discipline",
          body: "No existing URL is deleted or merged blindly. Every legacy page passes Google Search Console impressions, click history, backlink value, and conversion role checks before receiving one explicit action—KEEP, OPTIMIZE, SPLIT, MERGE, or REDIRECT.",
          tags: ["Equity Preservation", "Zero Cannibalization", "EN + /fa/ Hreflang"],
        },
        {
          eyebrow: "03 · Bilingual Parity",
          heading: "Clean Root EN + /fa/ Subfolder Ownership",
          body: "Bilingual websites need independent native keyword targeting per language instead of literal translations. For example, on erfanhita.com, all 17 English pages and 17 Persian /fa/ pages trace back to a unified site architecture and keyword map with zero broken hreflang references and zero automatic IP redirects.",
          tags: ["34-Page Blueprint", "Native Keyword Mapping", "Trailing Slash Hygiene"],
        },
      ],
      deliverablesHeading: "Outputs inside every site architecture pack",
      deliverables: [
        "Complete URL-to-keyword mapping table in CSV, JSON, and workbook formats across 3+ levels",
        "Competitor SERP evidence log justifying every standalone page decision",
        "Legacy URL preservation ledger (KEEP / OPTIMIZE / MERGE / 301 mapping)",
        "Two-part SEO title framework and pixel-width targets matched to each keyword",
      ],
      relatedEyebrow: "Live Example",
      relatedTitle: "Verified on this 34-page bilingual blueprint",
      relatedBody:
        "This website runs on the exact 34-page bilingual architecture verified by SerpTect's cannibalization checks and automated HTML and canonical gates.",
      relatedPrimary: { label: "Inspect SerpTect →", href: "/projects/serptect/" },
      relatedLinks: [
        { label: "Technical SEO Audit →", href: "/seo/technical-audit/" },
        { label: "Python SEO Automation →", href: "/seo/automation/" },
        { label: "Read Brand SERP Case Study →", href: "/case-studies/" },
      ],
      backLabel: "Back to SEO Pillar",
      faq: [
        {
          q: "When should a keyword modifier get a separate page instead of staying on a parent page?",
          a: "Whenever live Google search results show at least one dedicated page targeting that modifier as its main topic in the SEO title, or when the user's intent requires a distinct answer.",
        },
        {
          q: "Should Persian and English pages share identical translated titles and keywords?",
          a: "Search demand and phrasing differ across languages, so Persian /fa/ pages target real Persian queries verified via SEO Signal while English pages target global technical phrasing.",
        },
        {
          q: "How does a keyword-to-URL map prevent cannibalization?",
          a: "Each row assigns exactly one primary keyword and search intent owner to one URL while checking parent, child, and sibling pages for overlap prior to publishing.",
        },
      ],
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "SEO Automation | Python & Playwright - Erfan Hita",
      metaDescription:
        "Custom Python SEO pipelines, Search Console reporting automation, headless checks, and the SerpTect FastAPI system.",
      path: "/seo/automation/",
      altPath: "/fa/seo/automation/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "SEO Automation",
      eyebrow: "SEO Automation · Engineering",
      h1: "Turn repeating SEO audits into deterministic software.",
      lead: "When a technical check matters on every release—missing hreflang pairs, accidental noindex tags, canonical drift, or broken redirect rules—writing deterministic Python pipelines catches regressions before search crawlers encounter them.",
      primaryCta: { label: "Explore SerpTect System →", href: "/projects/serptect/" },
      secondaryCta: { label: "Discuss Custom Tooling", href: "/contact/" },
      blocks: [
        {
          eyebrow: "01 · Custom Pipelines",
          heading: "Crawl Verification & Telemetry Normalization",
          body: "Ingest Search Console exports, merge trailing-slash and protocol URL variants accurately, verify Schema/GEO JSON-LD graphs, and trigger Playwright checks after deployments. For example, running SerpTect's auditor across all 34 routes catches a 585px over-length title or 939px description in under 3 seconds.",
          tags: ["Python", "Playwright", "SQLite", "FastAPI"],
        },
        {
          eyebrow: "02 · Internal Control Plane",
          heading: "101-Route Local Workspace & 94 MCP Tools",
          body: "SerpTect turns scattered command-line scripts into a visual workflow across 170 core Python modules (236 files total), 101 FastAPI routes, and 94 self-documenting MCP tools, backed by an isolated local SQLite database per website and 332 passing automated pytest checks.",
          tags: ["Tenant Isolation", "332 Tests", "94 MCP Tools"],
        },
        {
          eyebrow: "03 · Safe Guardrails",
          heading: "Data Provenance & Pre-Launch Safety Gates",
          body: "Automated SEO pipelines often fail quietly when mock numbers leak into client briefs or staging servers go live without noindex locks. Every pipeline enforces explicit data-provenance tags and fail-closed verification gates before export or deployment.",
          tags: ["Strict Provenance", "Fail-Closed QA", "GSC Diagnostics"],
        },
      ],
      deliverablesHeading: "Automation modules built and verified",
      deliverables: [
        "Scrapy + Playwright multi-engine crawler storing snapshots in per-tenant SQLite",
        "Automated Google Search Console delta and cannibalization detectors",
        "CI/CD pre-launch guardrails preventing accidental staging indexation or broken links",
        "Structured .xlsx, .docx, and CSV brief exporters aligned with your site architecture tree",
      ],
      relatedEyebrow: "Flagship Tool",
      relatedTitle: "Inside SerpTect",
      relatedBody: "See live bilingual FastAPI interface screens, test counts, and the Apache 2.0 public release on the SerpTect product page.",
      relatedPrimary: { label: "Inspect SerpTect Engine →", href: "/projects/serptect/" },
      relatedLinks: [
        { label: "Technical SEO Audit →", href: "/seo/technical-audit/" },
        { label: "Software Architecture & FastAPI →", href: "/developer/architecture-backend-ai/" },
        { label: "Read Engineering Notes →", href: "/blog/" },
      ],
      backLabel: "Back to SEO Pillar",
      faq: [
        {
          q: "What tasks in SEO actually benefit from custom Python automation?",
          a: "Large multi-thousand-row Search Console variant merging, pre-deploy broken-link and noindex regression tests, redirect chain verification, and keyword-to-URL cannibalization checks benefit far more than generic copy generators.",
        },
        {
          q: "Does SerpTect replace Google Search Console or analytics tools?",
          a: "SerpTect ingests real Google Search Console telemetry and pairs it with HTML crawl snapshots so analysis relies on verified first-party numbers.",
        },
        {
          q: "Are the 332 tests run against production client databases?",
          a: "Dedicated test isolation guards block test suites from ever touching production tenant SQLite files and run deterministically on temporary fixtures.",
        },
      ],
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "Flutter Cross-Platform App Development - Erfan Hita",
      metaDescription:
        "Cross-platform Flutter apps, Kotlin Multiplatform desktop and mobile builds, Jetpack Compose UI, and shipped store releases.",
      path: "/developer/flutter-cross-platform/",
      altPath: "/fa/developer/flutter-cross-platform/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Flutter & Cross-Platform",
      eyebrow: "Mobile & Desktop · Shipped Builds",
      h1: "Flutter and cross-platform apps built for daily trust.",
      lead: "Shared codebases only help users when they feel crisp on every device. Whether shipping Kotlin Multiplatform desktop/Android tools or native Jetpack Compose and Flutter applications, attention stays on responsive UI timing, local storage reliability, and true bilingual RTL/LTR craft.",
      primaryCta: { label: "See Rata Features →", href: "/projects/rata-note/" },
      secondaryCta: { label: "View Babri Khan Modes →", href: "/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "01 · Shipped Product",
          heading: "Flutter + BLoC + Hive Offline Precision",
          body: "Rata (v1.5.0+10 on Cafe Bazaar and Myket) opens straight into local Hive storage with zero mandatory account setup. Predictable BLoC state streams keep filtering across 500+ notes, Pomodoro analytics, rich Quill editing with sketches and voice memos, and PDF/DOCX/HTML export responsive on mid-tier Android phones.",
          tags: ["Flutter v1.5.0+10", "BLoC", "Hive", "Jalali / Gregorian"],
        },
        {
          eyebrow: "02 · Native & Multiplatform Craft",
          heading: "Kotlin Multiplatform & Jetpack Compose",
          body: "Across 934 Kotlin files in ARZHIVA 2.0, shared Compose Multiplatform screens run smoothly across Android, Windows, Linux, and macOS while keeping native file pickers clean. Meanwhile, Babri Khan (v1.3.0) uses pure Jetpack Compose alongside IMU gyroscope thresholds and low-latency AudioTrack SFX.",
          tags: ["KMP + Compose", "TDLib", "Gyroscope", "AudioTrack"],
        },
        {
          eyebrow: "03 · Bilingual Direction & Market Flavors",
          heading: "Clean RTL/LTR Typography and Store Pipelines",
          body: "For example, rendering mixed English code blocks inside a Persian note breaks default alignment in generic editors, and shipping simultaneously on Bazaar and Myket requires isolated SDKs. Dedicated per-paragraph BiDi rules and Gradle flavor configurations keep builds predictable across stores.",
          tags: ["Dual-Script BiDi", "Multi-Flavor Gradle", "Offline First"],
        },
      ],
      deliverablesHeading: "Client & multi-platform engineering standards",
      deliverables: [
        "Offline-first local persistence via Hive boxes or Room SQLite indexes",
        "Predictable BLoC or Kotlin Coroutines + Flow state machines verified by unit tests",
        "Pixel-clean RTL/LTR typography paired with Jalali and Gregorian date systems",
        "Signed multi-store release flavors and native desktop installers (.msi, .AppImage, .deb)",
      ],
      relatedEyebrow: "Open Source",
      relatedTitle: "Explore ARZHIVA on 4 Operating Systems",
      relatedBody: "Audit the 934-file Kotlin Multiplatform repository, 5 ADRs, and v2.0.0 desktop/mobile installers on the ARZHIVA page.",
      relatedPrimary: { label: "Explore ARZHIVA Vault →", href: "/projects/arzhiva/" },
      relatedLinks: [
        { label: "Modular Architecture & Encryption →", href: "/developer/architecture-backend-ai/" },
        { label: "ARZHIVA Case Study →", href: "/case-studies/" },
      ],
      backLabel: "Back to Developer Pillar",
      faq: [
        {
          q: "Do your cross-platform apps work cleanly without an active internet connection?",
          a: "Rata runs completely offline using Hive boxes and Babri Khan stores all 79 game decks (21,095 cards) locally, while ARZHIVA works locally on device folders from first launch and syncs encrypted cloud files when connected.",
        },
        {
          q: "Can a single Kotlin Multiplatform project really ship desktop installers too?",
          a: "ARZHIVA compiles Android (.apk), Windows (.msi), Linux (.AppImage and .deb), and an experimental unsigned CI Apple Silicon macOS (.dmg) package from one 934-file Kotlin codebase sharing Compose Multiplatform UI and business logic.",
        },
        {
          q: "How do you manage separate Iranian app stores like Cafe Bazaar and Myket?",
          a: "Gradle product flavors separate billing APIs, deep links, and update checks cleanly per marketplace so core game or app screens never fill up with store-specific conditionals.",
        },
      ],
    },
    "architecture-backend-ai": {
      key: "architecture-backend-ai",
      pillar: "dev",
      metaTitle: "Software Architecture | AI & APIs - Erfan Hita",
      metaDescription:
        "Modular software boundaries, client-side AES-256-GCM encryption, Python FastAPI systems, and automated test suites by Erfan Hita.",
      path: "/developer/architecture-backend-ai/",
      altPath: "/fa/developer/architecture-backend-ai/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Architecture & Backend",
      eyebrow: "Architecture · Core Systems",
      h1: "Software architecture with clear boundaries and AI tooling.",
      lead: "Good software architecture allows transport layers, storage engines, or UI toolkits to evolve without fracturing core logic. Key architectural tradeoffs live inside written ADRs and prove their contracts through deterministic unit and integration suites.",
      primaryCta: { label: "Explore ARZHIVA Vault →", href: "/projects/arzhiva/" },
      secondaryCta: { label: "Inspect SerpTect Engine →", href: "/projects/serptect/" },
      blocks: [
        {
          eyebrow: "01 · Data & Crypto",
          heading: "Client-Side Encryption & Deterministic Local Indexes",
          body: "ARZHIVA isolates chunk splitting, key derivation, 7 storage backends (Local, Google Drive, Telegram, S3, WebDAV, SMB, SFTP), local Room FTS4 queries, and desktop WebDAV mounting (127.0.0.1:8551) behind strict Kotlin Multiplatform boundaries covered by 421 passing tests across 124 Gradle suites.",
          tags: ["AES-256-GCM", "5 ADRs", "Room FTS4", "WebDAV"],
        },
        {
          eyebrow: "02 · Python Control Planes",
          heading: "FastAPI Backends & Automated Verification",
          body: "SerpTect organizes 170 core Python modules (236 files total), 101 FastAPI routes, and 94 MCP tools around an isolated local SQLite (WAL) database per website, verified by 332 passing pytest checks. Separating each website's database eliminates lock contention and prevents cross-project contamination.",
          tags: ["FastAPI", "SQLite (WAL)", "332 Tests", "CI/CD Gates"],
        },
        {
          eyebrow: "03 · Reliable Deployment & AI Tooling",
          heading: "MCP Integrations, Static Edge Pipelines & Observability",
          body: "Automated tools only hold value when inputs and failures remain transparent. Both SerpTect's MCP/GSC integrations and this static Astro deployment pipeline rely on explicit validation checks before artifacts ship to production.",
          tags: ["MCP Protocol", "Static CI/CD", "Zero-Leak Boundaries"],
        },
      ],
      deliverablesHeading: "Architectural safeguards baked into shipped systems",
      deliverables: [
        "Written Architecture Decision Records (ADRs) documenting tradeoffs and invariants",
        "Client-side AES-256-GCM chunk encryption before data ever leaves the device",
        "Isolated local SQLite (WAL) database per website with strict repository-layer separation",
        "Automated pytest (332) and Gradle unit test suites (421 across 124 suites) guarding regressions",
      ],
      relatedEyebrow: "Collaboration",
      relatedTitle: "Need clear technical architecture?",
      relatedBody: "Reach out directly to discuss an app build, audit tooling, or multi-platform engineering collaboration.",
      relatedPrimary: { label: "Get in Touch →", href: "/contact/" },
      relatedLinks: [
        { label: "Flutter & KMP Engineering →", href: "/developer/flutter-cross-platform/" },
        { label: "Python SEO Automation →", href: "/seo/automation/" },
        { label: "Inspect All Case Studies →", href: "/case-studies/" },
      ],
      backLabel: "Back to Developer Pillar",
      faq: [
        {
          q: "Why do you write Architecture Decision Records (ADRs) in projects like ARZHIVA?",
          a: "ADRs preserve the exact reasoning behind chunk sizes, concurrency limits, and database choices so future contributors understand constraints before refactoring critical code.",
        },
        {
          q: "Why does SerpTect keep a separate local SQLite database per website instead of one shared database?",
          a: "Giving each website its own isolated SQLite (WAL) file prevents write-lock bottlenecks during async Scrapy crawls and makes backup, deletion, and portability clean.",
        },
        {
          q: "What verifies behavior before releases are published?",
          a: "ARZHIVA validates its core modules with 421 passing tests across 124 Gradle suites, SerpTect runs 332 pytest checks, and web builds verify static HTML routes and Playwright viewports automatically.",
        },
      ],
    },
  },
  fa: {
    "technical-audit": {
      key: "technical-audit",
      pillar: "seo",
      metaTitle: "سئو تکنیکال | آنالیز سئو و سئو فنی - عرفان هیتا",
      metaDescription:
        "تحلیل عمیق سورس خام و DOM رندرشده، اصلاح زنجیره ریدایرکت‌ها، بهینه‌سازی بودجه کرال و پیاده‌سازی اسکیما توسط عرفان هیتا.",
      path: "/fa/seo/technical-audit/",
      altPath: "/seo/technical-audit/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "سئو تکنیکال",
      eyebrow: "سئو تکنیکال · کرال و ایندکس",
      h1: "ممیزی سئو تکنیکال، کشف خطا از پاسخ سرور تا صفحه رندرشده.",
      lead: "یک سایت زیبا ممکن است در کد اولیه دچار خطاهای کنونیکال، لینک‌های نامرئی در HTML و حلقه‌های ریدایرکت باشد. ممیزی فنی هر دو لایه سرور و مرورگر را هم‌زمان می‌سنجد تا مسیر خزش گوگل بدون خطا باقی بماند.",
      primaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "درخواست ممیزی سایت", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · شکاف رندرینگ",
          heading: "مقایسه سورس خام HTML با خروجی Playwright",
          body: "کد وضعیت، تگ‌های کنونیکال، متا ربات‌ها و لینک‌های داخلی پیش و پس از اجرای جاوااسکریپت بررسی می‌شوند. برای نمونه، اگر تیتر H1 یا لینک صفحات داخلی سایت فقط پس از اجرای جاوااسکریپت ساخته شود، در موج اول کرال گوگل عملاً نامرئی است و نیازمند رندر سمت سرور یا استاتیک خواهد بود.",
          tags: ["سورس خام و DOM", "کنونیکال", "Playwright"],
        },
        {
          eyebrow: "۰۲ · مسیر خزنده",
          heading: "اصلاح زنجیره ریدایرکت و هدررفت بودجه کرال",
          body: "شناسایی زنجیره‌های اضافه ریدایرکت ۳۰۱/۳۰۲ (Redirect Chains)، پارامترهای تکراری فیلترها و صفحات کم‌ارزش با یک راهکار مشخص برای هر مشکل انجام می‌شود. حذف زنجیره‌های سه‌مرحله‌ای ریدایرکت و کنترل آدرس‌های پارامتری باعث می‌شود خزنده‌ها مستقیم به صفحات کلیدی محصول و خدمت برسند.",
          tags: ["زنجیره ریدایرکت", "بودجه کرال", "Sitemap و Robots"],
        },
        {
          eyebrow: "۰۳ · اسکیما و دیده‌شدن در هوش مصنوعی",
          heading: "بررسی JSON-LD، متای دوزبانه و دسترسی ربات‌ها",
          body: "درستی داده‌های ساختاریافته @graph، تطابق دوطرفه تگ‌های hreflang فارسی و انگلیسی، پوشش XML سایت‌مپ و دسترسی ربات‌های جستجو و پاسخ‌های هوش مصنوعی (GEO) مستقیماً کنترل می‌شود تا هر اصلاح با آدرس دقیق فایل قالب یا سرور همراه باشد.",
          tags: ["اسکیما JSON-LD", "تطابق Hreflang", "آمادگی هوش مصنوعی (GEO)"],
        },
      ],
      deliverablesHeading: "خروجی دقیق هر ممیزی سئو تکنیکال",
      deliverables: [
        "گزارش تفاوت View Source و DOM رندرشده Playwright در قالب‌های کلیدی سایت",
        "فهرست اصلاح زنجیره ریدایرکت‌ها با آدرس مبدأ و مقصد دقیق",
        "ممیزی عرض پیکسلی تایتل (حداکثر ۵۸۰px) و متا دیسکریپشن (حداکثر ۹۲۰px)",
        "کنترل نقشه سایت، کنونیکال، hreflang دوزبانه و اسکیمای JSON-LD",
      ],
      relatedEyebrow: "ابزار اختصاصی",
      relatedTitle: "اجرای مداوم چک‌لیست ممیزی درون سرپتکت",
      relatedBody: "تمامی چک‌لیست‌های ممیزی فنی درون محیط کنترل‌شده سرپتکت به همراه ۳۳۲ تست خودکار و گزارش تغییرات ذخیره و پایش می‌شوند.",
      relatedPrimary: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      relatedLinks: [
        { label: "معماری سایت و کیورد ریسرچ ←", href: "/fa/seo/website-architecture/" },
        { label: "اتوماسیون سئو با پایتون ←", href: "/fa/seo/automation/" },
        { label: "گزارش کار و نمونه‌کار ←", href: "/fa/case-studies/" },
      ],
      backLabel: "بازگشت به صفحه سئو",
      faq: [
        {
          q: "چرا در ممیزی فنی مقایسه View Source با خروجی Playwright اهمیت دارد؟",
          a: "گوگل در موج اول ابتدا HTML خام پاسخ سرور را می‌خواند و اجرای جاوااسکریپت هزینه و تاخیر جداگانه دارد؛ بنابراین عنوان، متن اصلی، کنونیکال و لینک‌های مهم باید از ابتدا در سورس خام حضور داشته باشند.",
        },
        {
          q: "بررسی فنی یک سایت با سرپتکت چقدر زمان می‌برد؟",
          a: "کرال سایت‌های سبک مثل همین وب‌سایت ۳۴ صفحه‌ای در کمتر از ۳ ثانیه با موتور async Scrapy انجام می‌شود و برای سایت‌های چند هزار صفحه‌ای نیز بدون قفل شدن دیتابیس اجرا می‌گردد.",
        },
        {
          q: "آیا اصلاح ریدایرکت‌ها به رتبه صفحات فعلی آسیب می‌زند؟",
          a: "تمام صفحات دارای ورودی و بک‌لینک معتبر دست‌نخورده می‌مانند و فقط زنجیره‌های چندمرحله‌ای به یک ریدایرکت ۳۰۱ مستقیم به آدرس canonical تبدیل می‌شوند.",
        },
      ],
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "معماری سایت | تحقیق کلمات کلیدی - عرفان هیتا",
      metaDescription:
        "تحقیق کلمات کلیدی و طراحی معماری چندسطحی سایت، جلوگیری از کنیبالیزیشن و حفظ اعتبار آدرس‌های قدیمی اثر عرفان هیتا.",
      path: "/fa/seo/website-architecture/",
      altPath: "/seo/website-architecture/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "معماری سایت",
      eyebrow: "معماری سایت · کیورد ریسرچ و نیت جستجو",
      h1: "معماری سایت و کیورد ریسرچ بر پایه شواهد واقعی گوگل.",
      lead: "معماری درست هم مسیر کاربر را کوتاه و روشن می‌کند و هم مانع سردرگمی موتور جستجو بین دو صفحه مشابه می‌شود.",
      primaryCta: { label: "بررسی معماری سایت در سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "طراحی معماری سایت", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · محورهای تفکیک",
          heading: "جداسازی دسته‌بندی، برند، موقعیت و ویژگی‌ها",
          body: "تصمیم برای ساخت صفحه مستقل یا ادغام در صفحه مادر بر اساس شواهد زنده SERP گرفته می‌شود، نه حدس و گمان یا حجم عددی صرف. اگر جستجو در گوگل نشان دهد حتی یک رقیب معتبر صفحه مستقلی با تمرکز بر همان کلمه یا صفت دارد، آن موضوع صفحه مجزا دریافت می‌کند.",
          tags: ["شواهد SERP", "درخت والد و فرزند", "تداخل صفحات (کنیبالیزیشن)"],
        },
        {
          eyebrow: "۰۲ · حفظ اعتبار قبلی",
          heading: "تصمیم دقیق برای نگهداشت، ادغام یا انتقال",
          body: "هیچ آدرس قدیمی بدون بررسی ایمپرشن و کلیک سرچ کنسول، داده‌های فروش و پروفایل بک‌لینک حذف یا ادغام نمی‌شود. هر آدرس قدیمی یکی از وضعیت‌های مشخص KEEP، OPTIMIZE، SPLIT، MERGE یا ریدایرکت ۳۰۱ را می‌گیرد.",
          tags: ["حفظ ارزش سئو", "ریدایرکت ۳۰۱", "ساختار دوزبانه"],
        },
        {
          eyebrow: "۰۳ · جداسازی بومی فارسی و انگلیسی",
          heading: "هدف‌گذاری مستقل برای ایران و مخاطب جهانی",
          body: "ترجمه لفظی کیوردهای انگلیسی به فارسی نتیجه نمی‌دهد. برای نمونه، در همین وب‌سایت تمام ۱۷ صفحه فارسی بر پایه حجم جستجوی واقعی SEO Signal و ۱۷ صفحه انگلیسی بر پایه عبارات بومی فنی چیده شده‌اند تا دو زبان بدون رقابت داخلی مکمل هم باشند.",
          tags: ["نقشه ۳۴ صفحه‌ای", "کیورد بومی", "بدون ریدایرکت IP"],
        },
      ],
      deliverablesHeading: "خروجی استاندارد معماری سایت و کیورد ریسرچ",
      deliverables: [
        "جدول کامل ساختار صفحات و تخصیص کلمات کلیدی در قالب CSV، JSON و اکسل تا سطوح عمیق Parent/Child",
        "مستندسازی URL و عنوان رقبای گوگل (SERP Evidence) برای هر تصمیم",
        "تعیین تکلیف قطعی آدرس‌های قدیمی (حفظ، بهبود، ادغام یا ۳۰۱ هدفمند)",
        "عنوان‌های دو بخشی سئو زیر سقف پیکسلی همراه با بریف صفحه هدف",
      ],
      relatedEyebrow: "نمونه زنده",
      relatedTitle: "همین وب‌سایت با نقشه ۳۴ صفحه‌ای",
      relatedBody: "ساختار ۳۴ صفحه‌ای این وب‌سایت نیز دقیقاً طبق همین جدول ساختار صفحات، کنترل کنیبالیزیشن و بررسی‌های کرال سرپتکت پیاده‌سازی شده است.",
      relatedPrimary: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      relatedLinks: [
        { label: "ممیزی سئو تکنیکال ←", href: "/fa/seo/technical-audit/" },
        { label: "اتوماسیون سئو با پایتون ←", href: "/fa/seo/automation/" },
        { label: "گزارش واقعی معماری برند ←", href: "/fa/case-studies/" },
      ],
      backLabel: "بازگشت به صفحه سئو",
      faq: [
        {
          q: "چه زمانی یک زیرموضوع یا ویژگی باید صفحه جداگانه بگیرد؟",
          a: "هر زمان بررسی نتایج گوگل نشان دهد حداقل یک سایت معتبر برای همان عبارت صفحه مستقلی با آن موضوع در تایتل دارد، یا قصد جستجوگر پاسخ تخصصی جداگانه می‌طلبد.",
        },
        {
          q: "آیا صفحات فارسی دقیقاً ترجمه صفحات انگلیسی طراحی می‌شوند؟",
          a: "رفتار جستجوی کاربران فارسی و انگلیسی متفاوت است؛ صفحات /fa/ بر اساس داده‌های SEO Signal بهینه‌سازی می‌شوند و نسخه انگلیسی ساختار بومی خود را دنبال می‌کند.",
        },
        {
          q: "نقشه معماری سایت چطور از کنیبالیزیشن جلوگیری می‌کند؟",
          a: "برای هر صفحه فقط یک کلمه کلیدی اصلی، یک قصد جستجو و مرز مشخص نسبت به صفحه والد و صفحات هم‌رده تعریف می‌شود و پیش از اجرا تداخل آن‌ها بررسی می‌گردد.",
        },
      ],
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "ابزار سئو | اتوماسیون سئو با پایتون - عرفان هیتا",
      metaDescription:
        "طراحی ابزارهای سئو و برنامه‌نویسی سئو با پایتون، کرالرهای اختصاصی، گزارش‌های سرچ کنسول، تست‌های رندر و پنل FastAPI سرپتکت اثر عرفان هیتا.",
      path: "/fa/seo/automation/",
      altPath: "/seo/automation/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "ابزار سئو",
      eyebrow: "اتوماسیون سئو · مهندسی",
      h1: "تبدیل بررسی‌های تکراری سئو به ابزار قابل‌اعتماد.",
      lead: "کارهایی مثل کنترل جفت لینک‌های hreflang، پیدا کردن تگ noindex اتفاقی یا بررسی سلامت کنونیکال بعد از هر انتشار را به جای کنترل چشمی، با اسکریپت‌های قطعی پایتون انجام می‌دهم.",
      primaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      secondaryCta: { label: "سفارش ابزار سئو", href: "/fa/contact/" },
      blocks: [
        {
          eyebrow: "۰۱ · پایپ‌لاین داده",
          heading: "کرال و تحلیل دقیق سرچ کنسول",
          body: "یکپارچه‌سازی خروجی‌های سرچ کنسول، تمیزسازی آدرس‌های با و بدون اسلش، سنجش کیفیت اسکیما و کشف سریع افت صفحات با دقت بالا. برای نمونه، اجرای ممیزی سرپتکت روی ۳۴ صفحه زنده این سایت در کمتر از ۳ ثانیه تمام عنوان‌های طولانی و خطاهای رندر را بیرون می‌کشد.",
          tags: ["Python", "Playwright", "SQLite", "FastAPI"],
        },
        {
          eyebrow: "۰۲ · میز کار وب",
          heading: "۱۰۱ مسیر عملیاتی و ۹۴ ابزار MCP در یک پنل محلی",
          body: "سرپتکت اسکریپت‌های پراکنده را در قالب ۱۷۰ ماژول هسته (۲۳۶ فایل پایتون)، ۱۰۱ مسیر وب، ۹۴ ابزار MCP، رابط وب دوزبانه و ۳۳۲ تست خودکار با یک دیتابیس SQLite کاملاً مجزا برای هر سایت به هم متصل می‌کند.",
          tags: ["۳۳۲ تست", "۹۴ ابزار MCP", "تفکیک پروژه"],
        },
        {
          eyebrow: "۰۳ · دروازه کیفیت و اصالت داده",
          heading: "جلوگیری از نشت خطا و داده‌های ساختگی",
          body: "اتوماسیون سئو زمانی ارزش دارد که هیچ عدد جعلی یا خطای خاموش وارد بریف و بیلد نهایی نشود؛ بنابراین هر خروجی با تگ اصالت داده و چک‌های خودکار پیش از انتشار قفل می‌شود.",
          tags: ["اصالت داده", "کنترل خودکار", "گزارش GSC"],
        },
      ],
      deliverablesHeading: "ماژول‌های پیاده‌سازی‌شده اتوماسیون",
      deliverables: [
        "خزنده ترکیبی Scrapy + Playwright با ذخیره نتایج در SQLite ایزوله‌شده",
        "ماژول ادغام نسخه‌های تکراری URL در سرچ کنسول و کشف خودکار تداخل صفحات (کنیبالیزیشن)",
        "چک‌های پیش از انتشار برای اطمینان از سلامت noindex، کنونیکال و hreflang",
        "خروجی ساختاریافته بریف‌های اکسل و Word (.docx) راست‌به‌چپ",
      ],
      relatedEyebrow: "سیستم اصلی",
      relatedTitle: "درون سرپتکت چه خبر است؟",
      relatedBody: "تصاویر واقعی محیط کار فارسی و انگلیسی و جزئیات ۱۷۰ ماژول هسته و ۹۴ ابزار MCP سرپتکت را در صفحه محصول ببینید.",
      relatedPrimary: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      relatedLinks: [
        { label: "ممیزی سئو تکنیکال ←", href: "/fa/seo/technical-audit/" },
        { label: "معماری نرم‌افزار و FastAPI ←", href: "/fa/developer/architecture-backend-ai/" },
        { label: "یادداشت‌های فنی و مقالات ←", href: "/fa/blog/" },
      ],
      backLabel: "بازگشت به صفحه سئو",
      faq: [
        {
          q: "کدام بخش‌های سئو واقعاً به اتوماسیون اختصاصی نیاز دارند؟",
          a: "ادغام کوئری‌های سرچ کنسول در مقیاس بالا، تست سلامت متا و لینک‌ها پس از هر آپدیت سایت، کشف ریدایرکت‌های چندمرحله‌ای و کنترل تداخل کلمات کلیدی در معماری سایت بیشترین سود را از اسکریپت‌های پایتونی می‌برند.",
        },
        {
          q: "آیا سرپتکت جایگزین سرچ کنسول گوگل می‌شود؟",
          a: "سرپتکت داده‌های واقعی Google Search Console را می‌خواند و کنار نتایج کرال زنده سایت می‌گذارد تا تحلیل دقیق‌تری شکل بگیرد.",
        },
        {
          q: "آیا تست‌های خودکار به داده‌های واقعی پروژه‌ها آسیب می‌زنند؟",
          a: "مکانیزم ایزولاسیون دیتابیس اجازه نمی‌دهد اسکریپت‌های تست روی فایل‌های اصلی پروژه‌ها اجرا شوند و همیشه روی داده‌های آزمایشی ایزوله تست می‌شوند.",
        },
      ],
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "برنامه نویسی فلاتر | اندروید و کاتلین - عرفان هیتا",
      metaDescription:
        "توسعه اپلیکیشن‌های فلاتر با BLoC و Hive، نرم‌افزارهای کاتلین مالتی‌پلتفرم و بازی‌های اندرویدی با Jetpack Compose.",
      path: "/fa/developer/flutter-cross-platform/",
      altPath: "/developer/flutter-cross-platform/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "برنامه‌نویسی فلاتر",
      eyebrow: "موبایل و دسکتاپ · محصولات واقعی",
      h1: "برنامه‌نویسی فلاتر و کراس‌پلتفرم برای کار روان و آفلاین.",
      lead: "کد مشترک زمانی ارزش دارد که کاربر روی گوشی و دسکتاپ هیچ افت سرعتی حس نکند. از فلاتر و Jetpack Compose تا Kotlin Multiplatform، تمرکز من روی حس تایپ، ذخیره‌سازی سریع و طراحی بومی دوزبانه است.",
      primaryCta: { label: "مشاهده امکانات رتا ←", href: "/fa/projects/rata-note/" },
      secondaryCta: { label: "بررسی بازی ببری خان ←", href: "/fa/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "۰۱ · محصول منتشرشده",
          heading: "فلاتر، BLoC و سرعت آفلاین Hive",
          body: "رتا (نسخه v1.5.0+10 در کافه‌بازار و مایکت) بدون نیاز به اینترنت و ثبت‌نام باز می‌شود و ویرایشگر پیشرفته متن، نقاشی، ویس، خروجی PDF/DOCX/HTML و تحلیل پومودورو را با تقویم شمسی و میلادی ترکیب می‌کند. پیمایش و جستجو میان بیش از ۵۰۰ یادداشت با ذخیره‌سازی محلی Hive و جریان‌های BLoC روی گوشی‌های میان‌رده کاملاً روان اجرا می‌شود.",
          tags: ["Flutter v1.5.0+10", "BLoC", "Hive", "تقویم شمسی"],
        },
        {
          eyebrow: "۰۲ · نیتیو و کراس‌پلتفرم",
          heading: "کاتلین مالتی‌پلتفرم و Jetpack Compose",
          body: "در آرژیوا ۲.۰، ۹۳۴ فایل کاتلین با Compose Multiplatform هم روی اندروید و هم روی ویندوز، لینوکس و مک اجرا می‌شود. در بازی ببری خان (نسخه v1.3.0) نیز رابط نیتیو Jetpack Compose با تشخیص زاویه ژیروسکوپ و موتور صوتی بدون تاخیر AudioTrack ترکیب شده است.",
          tags: ["KMP + Compose", "TDLib", "ژیروسکوپ", "AudioTrack"],
        },
        {
          eyebrow: "۰۳ · ظرافت متن دوزبانه و بیلد مارکت‌ها",
          heading: "پشتیبانی واقعی فارسی و بیلدهای مجزای کافه‌بازار و مایکت",
          body: "در بسیاری از اپلیکیشن‌های آماده، آوردن یک واژه انگلیسی داخل متن فارسی باعث به‌هم‌ریختگی خط می‌شود و انتشار هم‌زمان در چند مارکت کد پرداخت را پیچیده می‌کند. اعمال قوانین تراز دوجهته در سطح پاراگراف و تفکیک بیلدهای Gradle برای کافه‌بازار و مایکت، نگهداری محصول را پایدار نگه می‌دارد.",
          tags: ["متن دوجهته BiDi", "Gradle Multi-Flavor", "آفلاین‌محور"],
        },
      ],
      deliverablesHeading: "استانداردهای اجرایی در محصولات موبایل و دسکتاپ",
      deliverables: [
        "ذخیره‌سازی آفلاین و سریع با دیتابیس‌های محلی Hive و SQLite Room",
        "مدیریت وضعیت شفاف با BLoC و Kotlin Coroutines همراه با تست واحد",
        "چیدمان دقیق RTL/LTR و تقویم هم‌زمان جلالی و میلادی",
        "تولید خروجی امضاشده برای کافه‌بازار، مایکت و نصاب‌های دسکتاپ (.msi/.AppImage/.deb)",
      ],
      relatedEyebrow: "منبع‌باز",
      relatedTitle: "آرژیوا روی چهار سیستم‌عامل",
      relatedBody: "ساختار کامل کاتلین مالتی‌پلتفرم، ۵ سند تصمیم معماری و فایل‌های نصب مستقیم نسخه ۲.۰.۰ را در صفحه آرژیوا ببینید.",
      relatedPrimary: { label: "بررسی مخزن و دانلود آرژیوا ←", href: "/fa/projects/arzhiva/" },
      relatedLinks: [
        { label: "معماری نرم‌افزار و رمزنگاری ←", href: "/fa/developer/architecture-backend-ai/" },
        { label: "فلاتر چیست و کجا بهتر است؟ ←", href: "/fa/blog/what-is-flutter-and-when-to-use-it/" },
        { label: "گزارش فنی آرژیوا ←", href: "/fa/case-studies/" },
      ],
      backLabel: "بازگشت به بخش برنامه‌نویسی",
      faq: [
        {
          q: "آیا اپلیکیشن‌های فلاتر و کاتلین شما بدون اینترنت کار می‌کنند؟",
          a: "رتا و ببری خان کاملاً آفلاین هستند و آرژیوا نیز از همان لحظه نصب روی فایل‌های دستگاه و جستجوی محلی Room بدون نیاز به اتصال دائم کار می‌کند.",
        },
        {
          q: "آیا یک پروژه Kotlin Multiplatform می‌تواند خروجی دسکتاپ استاندارد هم بدهد؟",
          a: "پروژه آرژیوا از یک کد مشترک ۹۳۴ فایلی خروجی اندروید (.apk)، ویندوز (.msi)، لینوکس (.AppImage و .deb) و یک بیلد آزمایشی مک اپل سیلیکون (.dmg) در CI تولید می‌کند (نسخه مک هنوز روی سخت‌افزار واقعی تست نشده است).",
        },
        {
          q: "انتشار هم‌زمان روی کافه‌بازار و مایکت چطور مدیریت می‌شود؟",
          a: "با تعریف Product Flavor های مجزا در Gradle، کتابخانه‌های پرداخت و بررسی نسخه هر مارکت بدون تداخل از هم جدا می‌شوند.",
        },
      ],
    },
    "architecture-backend-ai": {
      key: "architecture-backend-ai",
      pillar: "dev",
      metaTitle: "معماری نرم افزار | بک اند و رمزنگاری - عرفان هیتا",
      metaDescription:
        "اصول مهندسی و معماری نرم‌افزار، طراحی دیتابیس، رمزنگاری AES-256-GCM، سرویس‌های FastAPI، مدیریت سرور لینوکس و تست خودکار اثر عرفان هیتا.",
      path: "/fa/developer/architecture-backend-ai/",
      altPath: "/developer/architecture-backend-ai/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "معماری نرم‌افزار",
      eyebrow: "معماری · هسته سیستم",
      h1: "معماری نرم‌افزار با مرزبندی شفاف ماژول‌ها و تست واقعی.",
      lead: "معماری خوب اجازه می‌دهد لایه شبکه یا ذخیره‌سازی تغییر کند بی‌آنکه هسته برنامه آسیب ببیند. تصمیم‌های کلیدی را مستند می‌کنم و رفتار کد را با تست واحد تایید می‌کنم.",
      primaryCta: { label: "بررسی مخزن و دانلود آرژیوا ←", href: "/fa/projects/arzhiva/" },
      secondaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      blocks: [
        {
          eyebrow: "۰۱ · داده و امنیت",
          heading: "رمزنگاری سمت کاربر و ایندکس محلی",
          body: "آرژیوا بخش رمزنگاری قطعات فایل، ۷ منبع ذخیره‌سازی (حافظه دستگاه، Google Drive، تلگرام، S3، WebDAV، SMB و SFTP)، دیتابیس Room FTS4 و سرویس WebDAV محلی (127.0.0.1:8551) را با مرزهای مشخص و ۴۲۱ تست خودکار جدا کرده است.",
          tags: ["AES-256-GCM", "۵ سند ADR", "Room FTS4", "WebDAV"],
        },
        {
          eyebrow: "۰۲ · بک‌اند پایتون",
          heading: "پلتفرم FastAPI و پایپ‌لاین تست",
          body: "سرپتکت با ۱۷۰ ماژول هسته (۲۳۶ فایل پایتون)، ۱۰۱ مسیر وب، ۹۴ ابزار MCP و ۳۳۲ تست خودکار ساختار پروژه‌های فنی را پایدار نگه می‌دارد و داده‌های هر وب‌سایت را در یک فایل دیتابیس SQLite اختصاصی ایزوله می‌کند.",
          tags: ["FastAPI", "SQLite", "۳۳۲ تست", "تست خودکار"],
        },
        {
          eyebrow: "۰۳ · زیرساخت استقرار و ابزارسازی",
          heading: "پایپ‌لاین‌های استاتیک و یکپارچه‌سازی MCP",
          body: "از اتصال MCP در ابزارهای سئو گرفته تا استقرار خودکار همین سایت روی GitHub Pages پشت CDN آروان، قوانین بررسی سلامت لینک‌ها، کنونیکال و رندر به‌شکل اتوماتیک قبل از انتشار اجرا می‌شوند.",
          tags: ["MCP Protocol", "CI/CD استاتیک", "ایزولاسیون امن"],
        },
      ],
      deliverablesHeading: "اصول مهندسی تکرارشونده در پروژه‌ها",
      deliverables: [
        "ثبت تصمیم‌های کلیدی سیستم در قالب اسناد ADR داخل مخزن کد",
        "رمزنگاری سمت کلاینت با AES-256-GCM پیش از ارسال داده به فضای ابری",
        "تفکیک لایه Repository و دیتابیس محلی SQLite جداگانه برای هر سایت",
        "پشتوانه ۳۳۲ تست پایتون و ۴۲۱ تست کاتلین پیش از ارائه هر نسخه",
      ],
      relatedEyebrow: "همکاری",
      relatedTitle: "نیاز به طراحی معماری یا ابزار اختصاصی دارید؟",
      relatedBody: "برای ساخت اپلیکیشن یا طراحی سیستم سئو تکنیکال مستقیماً پیام بدهید.",
      relatedPrimary: { label: "تماس مستقیم ←", href: "/fa/contact/" },
      relatedLinks: [
        { label: "برنامه‌نویسی فلاتر و کراس‌پلتفرم ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "اتوماسیون سئو با پایتون ←", href: "/fa/seo/automation/" },
        { label: "گزارش کار و نمونه‌کار فنی ←", href: "/fa/case-studies/" },
      ],
      backLabel: "بازگشت به بخش برنامه‌نویسی",
      faq: [
        {
          q: "چرا در پروژه‌هایی مثل آرژیوا اسناد ADR می‌نویسید؟",
          a: "سندهای تصمیم معماری (ADR) دلیل فنی پشت اندازه تکه‌ها، ساختار کش و همزمانی را ثبت می‌کنند تا هنگام توسعه بعدی، تغییرات باعث شکست فرضیات پایه نشوند.",
        },
        {
          q: "چرا در سرپتکت از دیتابیس SQLite مجزا برای هر پروژه استفاده شده است؟",
          a: "جدا کردن دیتابیس محلی هر سایت در یک فایل SQLite اختصاصی مانع تداخل نوشتن هنگام کرال‌های هم‌زمان می‌شود و پشتیبان‌گیری یا حذف آن را ساده می‌کند.",
        },
        {
          q: "صحت عملکرد سیستم‌ها پیش از انتشار چطور تست می‌شود؟",
          a: "در آرژیوا ۴۲۱ تست کاتلین در ۱۲۴ مجموعه Gradle و در سرپتکت ۳۳۲ تست خودکار pytest پیش از انتشار روی کد اجرا می‌شوند.",
        },
      ],
    },
  },
};

export const CASE_STUDIES: Record<
  Lang,
  {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    items: CaseStudyEntry[];
    evidenceTableHeading: string;
    evidenceTableNote: string;
    evidenceTableCaption: string;
    evidenceTableHeaders: string[];
    evidenceTableRows: string[][];
  }
> = {
  en: {
    metaTitle: "SEO Case Studies | Software Proof - Erfan Hita",
    metaDescription:
      "Documented engineering and SEO case studies from erfanhita.com: brand SERP audit, 34-page bilingual crawl diff logs, SerpTect & ARZHIVA builds.",
    h1: "Documented Engineering and SEO Case Studies",
    lead: "Each case study records the starting problem, exact tooling, observed before-and-after outputs, and what remains unproven so engineering claims stay verifiable.",
    items: [
      {
        eyebrow: "Identity & Brand SERP · Live Site",
        title: "Resolving a Name Collision Before Building erfanhita.com",
        dateAndSource: "2026-12-11 to 2026-12-12 · FIELD_OBSERVED (SERP, SEO Signal, Build)",
        problem:
          "Phase 1 Google SERP inspection showed that Erfan's legal name collided with established medical and academic entities. Publishing a flat portfolio risked brand ambiguity and overlapping service URLs.",
        method:
          "Built a structured URL and keyword-mapping blueprint across 17 English root routes and 17 Persian /fa/ routes, plus 2 standalone guides. Persian search volumes came from SEO Signal (third-party estimate). English routes followed live SERP intent, for example splitting technical audits from Python automation.",
        findings: [
          "Aligned entity name, erfanhita.com, github.com/erfanhita, and Person @graph schema 1:1 to 'Erfan Hita' (with Persian alternateName in JSON-LD).",
          "Built 36 static Astro routes (34 paired EN/FA URLs with reciprocal hreflang plus 2 standalone posts omitting cross-topic alternates) and submitted sitemap-index.xml in Search Console.",
          "Playwright Seeing Loop across 375x812, 768x1024, and 1440x900 viewports recorded 0 px horizontal overflow and 0 console errors.",
        ],
        limitation:
          "The domain went live on 2026-12-12 with 0 baseline Search Console clicks; real organic ranking and traffic gains take 3 to 6 months to measure.",
        linkLabel: "Read Website Architecture & Keyword Mapping →",
        linkHref: "/seo/website-architecture/",
        secondaryLinkLabel: "Inspect SerpTect Engine →",
        secondaryLinkHref: "/projects/serptect/",
        artifactLabel: "Inspect Live sitemap-0.xml ↗",
        artifactHref: "/sitemap-0.xml",
        pillar: "seo",
      },
      {
        eyebrow: "Multi-Platform Crypto Architecture · Open Source",
        title: "Sharing 934 Kotlin Files Across Android and Desktop Targets in ARZHIVA 2.0",
        dateAndSource: "2026-12-14 · FIRST_PARTY_MEASURED (GitHub Repo & CI Runs)",
        problem:
          "Duplicating AES-256-GCM chunk encryption, 7 storage backends (Local, Google Drive, Telegram, S3, WebDAV, SMB, SFTP), LocalSend v2 LAN sharing, and Room FTS4 search across Android and desktop operating systems creates sync regressions and divergent crypto edge cases.",
        method:
          "Isolated chunking, key derivation, StreamingStorageProvider adapters, and Room v21 FTS4 indexing inside shared Kotlin Multiplatform source sets, documented 5 tradeoffs in ADRs (0001–0005), and verified targets via 124 Gradle suites and GitHub Actions packaging.",
        findings: [
          "934 tracked .kt files share core cryptography, 7 storage backends, and Compose Multiplatform screens across 124 Gradle suites (421 passing tests, 0 Clean Architecture violations).",
          "Release v2.0.0 ships split Android APKs (~35.4 MiB arm64-v8a + universal) plus prebuilt Windows (.msi) and Linux (.AppImage, .deb) installers with a local WebDAV server on 127.0.0.1:8551.",
          "AppImage CI verification checks extraction of AppRun, libvlc.so.5, and video plugins on Ubuntu 22.04.",
        ],
        limitation:
          "The v2.0.0 macOS Apple Silicon (.dmg) build compiles on GitHub Actions, but it is unsigned, skips TDLight native runtime tests in that job, and has not been tested on physical Mac hardware.",
        linkLabel: "Explore Software Architecture →",
        linkHref: "/developer/architecture-backend-ai/",
        secondaryLinkLabel: "Explore ARZHIVA Releases →",
        secondaryLinkHref: "/projects/arzhiva/",
        artifactLabel: "Read 5 Architecture ADRs on GitHub ↗",
        artifactHref: "https://github.com/erfanhita/arzhiva/tree/main/docs/adr",
        artifactExternal: true,
        pillar: "dev",
      },
      {
        eyebrow: "SEO Engineering & Pre-Launch QA · Python Automation",
        title: "Pre-Launch Pixel-Width and Schema Audit Across 34 Live Routes",
        dateAndSource: "2026-12-12 · FIRST_PARTY_MEASURED (Scrapy Crawl Logs)",
        problem:
          "Visual checks missed Persian title pixel overflows above 580 px, descriptions above 920 px, and an llms.txt blockquote parsing failure. For example, a two-line summary header in llms.txt broke strict markdown parsing right before launch.",
        method:
          "Ran SerpTect's async Scrapy crawler and SchemaGeoAnalyzer twice on 2026-12-12, first at 12:12:21Z before fixes and again at 12:48:25Z after template edits. Both runs measured pixel widths and JSON-LD @graph entities across all 34 paired routes.",
        findings: [
          "Initial run (run_1797077540) crawled 34 URLs in 1.73 s and flagged 2 over-length Persian titles (585 px on /fa/projects/arzhiva/, 596 px on /fa/developer/architecture-backend-ai/) plus 4 descriptions up to 939 px.",
          "Post-fix re-crawl (run_1797079704) completed in 1.83 s with max title width reduced to 563 px (0 > 580 px) and max description width reduced to 895 px (0 > 920 px).",
          "SchemaGeoAnalyzer scored 100/100 across 36 built routes (27/27 AI crawlers allowed in Go-Live robots.txt and llms.txt valid across 4 sections); SerpTect's v1.2.0 engine spans 170 core modules (236 Python files), 101 FastAPI routes, 94 MCP tools, and 332 passing pytest checks.",
        ],
        limitation:
          "The 1.7–1.8 s crawl timing covers 34 lightweight static pages, not a multi-thousand-URL store. This audit records internal pre-launch QA, not a third-party client engagement.",
        linkLabel: "Explore Technical SEO Audit →",
        linkHref: "/seo/technical-audit/",
        secondaryLinkLabel: "Inspect SEO Automation →",
        secondaryLinkHref: "/seo/automation/",
        artifactLabel: "Inspect SerpTect Repository ↗",
        artifactHref: "https://github.com/erfanhita/serptect",
        artifactExternal: true,
        pillar: "seo",
      },
    ],
    evidenceTableHeading: "Recorded Pre-Launch Audit Diff (2026-12-12)",
    evidenceTableNote: "FIRST_PARTY_MEASURED (داده‌های اندازه‌گیری‌شده واقعی) · Extracted from crawl logs",
    evidenceTableCaption: "Comparison of pre-fix (12:12 UTC) and post-fix (12:48 UTC) crawl runs on erfanhita.com",
    evidenceTableHeaders: ["Audit Check", "Before Fix (run_1797077540)", "After Fix (run_1797079704)", "Verified Scope"],
    evidenceTableRows: [
      ["Crawled Paired URLs & Duration", "34 URLs in 1.73 s", "34 URLs in 1.83 s", "Scrapy HTTP 200 pass"],
      ["Max Title Pixel Width (<= 580 px)", "596 px (2 FA pages > 580 px)", "563 px (0 pages > 580 px)", "/fa/projects/arzhiva/ & architecture"],
      ["Max Description Width (<= 920 px)", "939 px (4 pages > 920 px)", "895 px (0 pages > 920 px)", "/about/, /projects/, /fa/seo/..."],
      ["AI & GEO Readiness (/llms.txt)", "Blockquote syntax error", "Valid (4 sections, 27/27 bots)", "SchemaGeoAnalyzer across 36 routes"],
    ],
  },
  fa: {
    metaTitle: "نمونه کار سئو | گزارش کار نرم افزار - عرفان هیتا",
    metaDescription:
      "گزارش کار مستند و نمونه کار سئو و مهندسی نرم‌افزار عرفان هیتا؛ حل تداخل نام در گوگل، لاگ کرال ۳۴ صفحه، سرپتکت و آرژیوا.",
    h1: "گزارش کار و نمونه‌کارهای واقعی سئو و نرم‌افزار",
    lead: "در هر گزارش، مسئله اولیه، ابزار بررسی، خروجی قبل و بعد از اصلاح و محدودیت‌های اثبات‌نشده به‌صورت شفاف ثبت شده‌اند.",
    items: [
      {
        eyebrow: "سئو هویت برند · سایت زنده",
        title: "رفع تداخل نام در گوگل و طراحی معماری ۳۴ صفحه‌ای erfanhita.com",
        dateAndSource: "۲۱ و ۲۲ آذر ۱۴۰۵ · مشاهده میدانی در SERP و بیلد",
        problem:
          "در بررسی اولیه صفحه نتایج گوگل مشخص شد نام شناسنامه‌ای من با صفحات پزشکی و دانشگاهی تداخل سنگین دارد و ساخت یک سایت تک‌صفحه‌ای بدون تفکیک موضوعی باعث هم‌پوشانی خدمات می‌شود.",
        method:
          "معماری سایت و تخصیص کلمات کلیدی برای ۱۷ مسیر انگلیسی در ریشه و ۱۷ مسیر فارسی در شاخه /fa/ (همراه با ۲ مقاله مستقل) تدوین شد. حجم جستجوی عبارات فارسی از ابزار SEO Signal استخراج شد و صفحات انگلیسی بر پایه نیت واقعی نتایج گوگل چیده شدند.",
        findings: [
          "هم‌راستاسازی یکپارچه نام برند، دامنه erfanhita.com، حساب گیت‌هاب و اسکیما روی «عرفان هیتا» («Erfan Hita»).",
          "تولید ۳۶ صفحه استاتیک در Astro (۳۴ مسیر جفت با hreflang متناظر و ۲ مقاله تک‌زبانه بدون hreflang اشتباه) و ثبت در سرچ کنسول گوگل.",
          "تست Playwright روی ابعاد ۳۷۵، ۷۶۸ و ۱۴۴۰ پیکسل با صفر سرریز افقی و صفر خطای کنسول عبور کرد.",
        ],
        limitation:
          "سایت در تاریخ ۲۲ آذر ۱۴۰۵ منتشر شده است و در زمان راه‌اندازی کلیک سرچ کنسول برابر صفر بوده است. سنجش رشد رتبه و ترافیک ارگانیک به ۳ تا ۶ ماه داده پس از انتشار نیاز دارد.",
        linkLabel: "مشاهده معماری سایت و کیورد ریسرچ ←",
        linkHref: "/fa/seo/website-architecture/",
        secondaryLinkLabel: "بررسی سیستم سرپتکت ←",
        secondaryLinkHref: "/fa/projects/serptect/",
        artifactLabel: "مشاهده فایل sitemap-0.xml ↗",
        artifactHref: "/sitemap-0.xml",
        pillar: "seo",
      },
      {
        eyebrow: "معماری کراس‌پلتفرم · منبع‌باز",
        title: "نگهداشت ۹۳۴ فایل کاتلین و اجرای آرژیوا ۲.۰ با یک هسته مشترک",
        dateAndSource: "۲۳ آذر ۱۴۰۵ · سنجش مستقیم روی مخزن کد و CI",
        problem:
          "پیاده‌سازی جداگانه رمزنگاری AES-256-GCM، ۷ منبع ذخیره‌سازی (دستگاه، Google Drive، تلگرام، S3، WebDAV، SMB و SFTP)، انتقال وای‌فای LocalSend v2 و جستجوی محلی Room FTS4 برای هر سیستم‌عامل، باعث ناهماهنگی و خطاهای امنیتی می‌شود.",
        method:
          "لایه رمزنگاری، مدیریت تکه‌ها، قرارداد واحد StreamingStorageProvider و ایندکس Room v21 در ماژول مشترک Kotlin Multiplatform جدا شدند، ۵ تصمیم کلیدی در اسناد ADR ثبت شد و خروجی‌ها با ۱۲۴ مجموعه تست Gradle و پایپ‌لاین گیت‌هاب بیلد شدند.",
        findings: [
          "۹۳۴ فایل کاتلین مشترک و رابط کاربری Compose Multiplatform زیر پوشش ۴۲۱ تست موفق در ۱۲۴ مجموعه Gradle با صفر نقض معماری تمیز قرار دارند.",
          "نسخه ۲.۰.۰ شامل فایل اندروید (arm64-v8a با حجم ۳۵.۴ مگابایت + universal) و نصاب‌های آماده ویندوز (.msi) و لینوکس (.AppImage و .deb) همراه با سرور محلی WebDAV روی 127.0.0.1:8551 است.",
          "پایپ‌لاین لینوکس در Ubuntu 22.04 استخراج فایل اجرایی AppRun و کتابخانه libvlc.so.5 را به‌طور خودکار راستی‌آزمایی می‌کند.",
        ],
        limitation:
          "فایل مک اپل سیلیکون (.dmg) در گیت‌هاب اکشنز ساخته می‌شود، اما امضای اپل ندارد، تست بومی TDLight در آن جاب اجرا نشده است و هنوز روی سخت‌افزار واقعی مک آزمایش نشده است.",
        linkLabel: "بررسی اصول معماری نرم‌افزار ←",
        linkHref: "/fa/developer/architecture-backend-ai/",
        secondaryLinkLabel: "بررسی مخزن و دانلود آرژیوا ←",
        secondaryLinkHref: "/fa/projects/arzhiva/",
        artifactLabel: "مشاهده ۵ سند ADR در گیت‌هاب ↗",
        artifactHref: "https://github.com/erfanhita/arzhiva/tree/main/docs/adr",
        artifactExternal: true,
        pillar: "dev",
      },
      {
        eyebrow: "مهندسی سئو و QA پیش از انتشار · سرپتکت",
        title: "ممیزی ۳۴ صفحه زنده و اصلاح سرریز پیکسلی تایتل و متا پیش از انتشار",
        dateAndSource: "۲۲ آذر ۱۴۰۵ · لاگ واقعی کرال Scrapy",
        problem:
          "بررسی چشمی پس از ویرایش متن‌ها، سرریز عرض پیکسلی تایتل‌های فارسی بالای ۵۸۰ پیکسل، متادیسکریپشن‌های بالای ۹۲۰ پیکسل و خطای ساختار فایل llms.txt را تشخیص نداده بود.",
        method:
          "کرالر Scrapy و تحلیلگر SchemaGeoAnalyzer در سرپتکت دو بار در تاریخ ۲۲ آذر ۱۴۰۵ (یک بار پیش از اصلاح در ساعت ۱۲:۱۲ UTC و بار دوم پس از اصلاح قالب‌ها در ساعت ۱۲:۴۸ UTC) روی تمام ۳۴ مسیر جفت اجرا شدند.",
        findings: [
          "اجرای اول (run_1797077540) ۳۴ مسیر را در ۱.۷۳ ثانیه بررسی کرد و ۲ تایتل فارسی بالای سقف (۵۸۵ پیکسل در /fa/projects/arzhiva/ و ۵۹۶ پیکسل در /fa/developer/architecture-backend-ai/) به همراه ۴ متای بالای ۹۲۰ تا ۹۳۹ پیکسل را ثبت کرد.",
          "اجرای دوم پس از اصلاح (run_1797079704) در ۱.۸۳ ثانیه با حداکثر عرض تایتل ۵۶۳ پیکسل و حداکثر عرض متای ۸۹۵ پیکسل (صفر خطای سرریز) ثبت شد.",
          "تحلیلگر SchemaGeoAnalyzer امتیاز ۱۰۰ از ۱۰۰ را روی ۳۶ صفحه نهایی ثبت کرد و هسته نسخه v1.2.0 سرپتکت با ۱۷۰ ماژول هسته (۲۳۶ فایل پایتون)، ۱۰۱ مسیر FastAPI، ۹۴ ابزار MCP و ۳۳۲ تست موفق پشتیبانی می‌شود.",
        ],
        limitation:
          "زمان کرال ۱.۷ تا ۱.۸ ثانیه روی ۳۴ صفحه استاتیک و سبک اندازه‌گیری شده است (نه یک فروشگاه چند هزار صفحه‌ای) و نتیجه کنترل کیفیت داخلی پیش از انتشار همین سایت است.",
        linkLabel: "روش ممیزی سئو تکنیکال ←",
        linkHref: "/fa/seo/technical-audit/",
        secondaryLinkLabel: "اتوماسیون سئو با پایتون ←",
        secondaryLinkHref: "/fa/seo/automation/",
        artifactLabel: "بررسی مخزن سرپتکت در گیت‌هاب ↗",
        artifactHref: "https://github.com/erfanhita/serptect",
        artifactExternal: true,
        pillar: "seo",
      },
    ],
    evidenceTableHeading: "مقایسه لاگ کرال قبل و بعد از اصلاح (۲۲ آذر ۱۴۰۵)",
    evidenceTableNote: "اندازه‌گیری مستقیم از خروجی لاگ کرال پیش از انتشار",
    evidenceTableCaption: "تفاوت متریک‌های کرال ۳۴ مسیر جفت سایت erfanhita.com پیش از اصلاح و پس از اصلاح",
    evidenceTableHeaders: ["معیار ممیزی", "پیش از اصلاح (۱۲:۱۲ UTC)", "پس از اصلاح (۱۲:۴۸ UTC)", "محدوده بررسی"],
    evidenceTableRows: [
      ["تعداد صفحه و زمان کرال", "۳۴ آدرس در ۱.۷۳ ثانیه", "۳۴ آدرس در ۱.۸۳ ثانیه", "پاسخ ۲۰۰ Scrapy"],
      ["بیشینه عرض تایتل (سقف ۵۸۰px)", "۵۹۶px (۲ صفحه فارسی بالاتر از سقف)", "۵۶۳px (۰ صفحه بالاتر از سقف)", "صفحات آرژیوا و معماری فارسی"],
      ["بیشینه عرض متادیسکریپشن (سقف ۹۲۰px)", "۹۳۹px (۴ صفحه بالاتر از سقف)", "۸۹۵px (۰ صفحه بالاتر از سقف)", "درباره من، پروژه‌ها و سئو"],
      ["فایل راهنمای هوش مصنوعی (/llms.txt)", "خطای ساختار نقل‌قول دوخطی", "معتبر در ۴ بخش و اجازه ۲۷ از ۲۷ ربات", "ممیزی SchemaGeoAnalyzer در ۳۶ مسیر"],
    ],
  },
};

export const BLOG_COPY: Record<Lang, { metaTitle: string; metaDescription: string; h1: string; lead: string; slots: ArticleSlot[] }> = {
  en: {
    metaTitle: "Technical SEO Blog | Engineering Notes - Erfan Hita",
    metaDescription:
      "Upcoming engineering notes and deep technical articles on crawling, site architecture and keyword mapping, Kotlin Multiplatform, and Flutter by Erfan Hita.",
    h1: "Engineering and SEO Notes",
    lead: "I publish one deep technical write-up every 4–6 weeks once foundation systems are live—each grounded in crawl telemetry, source files, and measurable engineering tradeoffs.",
    slots: [
      {
        pillar: "dev",
        eyebrow: "Published Guide · Kotlin Multiplatform",
        title: "Why Active VPNs Break LAN Transfers and How to Fix It",
        summary:
          "How VPN routing, fake-IP adapters, and Android 17 ACCESS_LOCAL_NETWORK break Wi-Fi transfers, with real Kotlin socket-binding code from ARZHIVA v2.0.0.",
        status: "Published",
        href: "/blog/lan-file-transfer-with-active-vpn/",
        linkLabel: "Read Full Article →",
        secondaryHref: "/projects/arzhiva/",
        secondaryLabel: "Explore ARZHIVA v2.0.0 →",
      },
      {
        pillar: "seo",
        eyebrow: "Published Guide · Technical SEO",
        title: "View Source vs Rendered DOM in Technical SEO Audits",
        summary:
          "How Playwright rendering checks and raw HTML diffs expose missing canonical tags, hydration-gated links, and crawl budget waste before search bots drop pages.",
        status: "Published",
        href: "/blog/view-source-vs-rendered-dom-audit/",
        linkLabel: "Read Full Article →",
        secondaryHref: "/seo/technical-audit/",
        secondaryLabel: "Technical SEO Audit Methodology →",
      },
      {
        pillar: "seo",
        eyebrow: "Planned Essay · Architecture",
        title: "Designing a Bilingual Site Blueprint Without Cannibalization",
        summary:
          "Why flat keyword sheets break on dual-language sites, and how SerpTect enforces SERP-backed parent-child ownership across 34 EN/FA pages.",
        status: "In Preparation",
        href: "/seo/website-architecture/",
        linkLabel: "Explore Site Architecture & Mapping →",
        secondaryHref: "/case-studies/",
        secondaryLabel: "View Identity SERP Case Study →",
      },
    ],
  },
  fa: {
    metaTitle: "مقالات سئو | مهندسی نرم افزار - عرفان هیتا",
    metaDescription:
      "یادداشت‌های فنی عرفان هیتا درباره سئو تکنیکال، معماری سایت و کیورد ریسرچ، کاتلین مالتی‌پلتفرم و تجربه انتشار در بازار و مایکت.",
    h1: "یادداشت‌های فنی سئو و مهندسی نرم‌افزار",
    lead: "هر ۴ تا ۶ هفته یک مقاله عمیق بر پایه تجربه‌های واقعی کدنویسی و بررسی فنی سایت‌ها اینجا منتشر می‌شود؛ بدون بازنویسی مطالب تکراری.",
    slots: [
      {
        pillar: "dev",
        eyebrow: "مقاله منتشرشده · هوش مصنوعی و برنامه‌نویسی",
        title: "وایب کدینگ چیست؟ آینده برنامه نویسی با هوش مصنوعی",
        summary:
          "بررسی آمارهای ۲۰۲۵ و ۲۰۲۶، تفاوت وایب کدینگ با مهندسی ایجنتی و تجربه واقعی ساخت رتا، ببری خان و آرژیوا با هوش مصنوعی.",
        status: "منتشرشده",
        href: "/fa/blog/what-is-vibe-coding/",
        linkLabel: "مطالعه مقاله کامل ←",
        secondaryHref: "/fa/developer/architecture-backend-ai/",
        secondaryLabel: "معماری نرم‌افزار و هوش مصنوعی ←",
      },
      {
        pillar: "dev",
        eyebrow: "مقاله منتشرشده · فلاتر و موبایل",
        title: "فلاتر چیست و چه زمانی انتخاب درستی است؟ (تجربه واقعی محصول)",
        summary:
          "مقایسه عملی فلاتر با کاتلین نیتیو و مالتی‌پلتفرم بر اساس پیاده‌سازی و انتشار رتا، آرژیوا و ببری خان همراه جدول مقایسه فنی.",
        status: "منتشرشده",
        href: "/fa/blog/what-is-flutter-and-when-to-use-it/",
        linkLabel: "مطالعه مقاله کامل ←",
        secondaryHref: "/fa/developer/flutter-cross-platform/",
        secondaryLabel: "برنامه‌نویسی فلاتر و کراس‌پلتفرم ←",
      },
      {
        pillar: "seo",
        eyebrow: "مقاله در دست تدوین · معماری سئو",
        title: "چطور یک نقشه سایت دوزبانه را بدون تداخل کلمات کلیدی معماری کنیم",
        summary:
          "بررسی دقیق خطاهای رایج در سایت‌های دوزبانه فارسی و انگلیسی و شیوه چیدمان ساختار صفحات و تخصیص کلمات کلیدی برای ۳۴ صفحه در سرپتکت.",
        status: "در حال آماده‌سازی",
        href: "/fa/seo/website-architecture/",
        linkLabel: "معماری سایت و کیورد ریسرچ ←",
        secondaryHref: "/fa/projects/serptect/",
        secondaryLabel: "معرفی کامل سرپتکت ←",
      },
      {
        pillar: "dev",
        eyebrow: "مقاله در دست تدوین · نرم‌افزار",
        title: "چالش‌های واقعی پیاده‌سازی TDLib و رمزنگاری فایل در Kotlin Multiplatform",
        summary:
          "مرور تصمیم‌های معماری و تست‌های پروژه ۹۳۴ فایلی آرژیوا ۲.۰ روی موبایل و سه سیستم‌عامل دسکتاپ.",
        status: "در حال آماده‌سازی",
        href: "/fa/projects/arzhiva/",
        linkLabel: "کد و دانلود آرژیوا ←",
        secondaryHref: "/fa/developer/architecture-backend-ai/",
        secondaryLabel: "اصول معماری نرم‌افزار ←",
      },
    ],
  },
};

export const ABOUT_COPY: Record<Lang, { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; lead: string; bioHeading: string; bioBody1: string; bioBody2: string; principlesHeading: string; principles: Array<{ title: string; text: string }>; crossLinks: NavCta[]; faq: FaqEntry[] }> = {
  en: {
    metaTitle: "About Erfan Hita | SEO & Software Engineer",
    metaDescription:
      "About Erfan Hita: 50% technical SEO architecture and 50% Kotlin Multiplatform & Flutter software engineering with real shipped products.",
    eyebrow: "About · Erfan Hita",
    h1: "Two halves of the same technical craft.",
    lead: "Erfan Hita is an independent Technical SEO Architect and Software Engineer serving product founders, engineering teams, and bilingual Persian/English businesses—shipping open-source systems (SerpTect, ARZHIVA) and live Android apps (Rata, Babri Khan).",
    bioHeading: "How both sides reinforce each other",
    bioBody1:
      "Understanding compilers, state management, HTTP routing, and browser rendering changes how you audit websites. Instead of handing developers vague SEO checklists, I trace exact bottlenecks in template code, hydration boundaries, canonical rules, and redirect logic.",
    bioBody2:
      "Conversely, running SERP analysis and technical audits shapes how I design digital products—from SerpTect (170 core modules, 236 Python files) to ARZHIVA 2.0 (934 Kotlin files across 4 OSes), Rata in Flutter (v1.5.0+10), and Babri Khan in native Jetpack Compose (v1.3.0).",
    principlesHeading: "Operating Standards",
    principles: [
      {
        title: "Honest Status Labels",
        text: "Every project explicitly states whether it is Open Source (ARZHIVA under GNU AGPLv3 and SerpTect under Apache 2.0) or Released Closed Source on app stores (Rata and Babri Khan).",
      },
      {
        title: "Verifiable Code & Real UI",
        text: "Pages present real interface screenshots and verified module/test counts directly matching repository and store releases with no inflated marketing slides.",
      },
      {
        title: "Zero Cannibalization",
        text: "This website follows the same 34-page bilingual site architecture and automated HTML, canonical, and Schema/GEO verification gates built inside SerpTect.",
      },
    ],
    crossLinks: [
      { label: "Explore Technical SEO Pillar →", href: "/seo/" },
      { label: "Explore Software Engineering Pillar →", href: "/developer/" },
      { label: "Read Engineering Case Studies →", href: "/case-studies/" },
      { label: "Browse All 4 Products →", href: "/projects/" },
    ],
    faq: [
      {
        q: "Who is Erfan Hita?",
        a: "Erfan Hita is an independent Technical SEO Architect and Multi-Platform Software Engineer dividing work equally between search systems and shipped desktop/mobile applications.",
      },
      {
        q: "Where can I verify the projects showcased on erfanhita.com?",
        a: "ARZHIVA (GNU AGPLv3) and SerpTect (Apache 2.0) expose full open-source repositories on github.com/erfanhita, while Rata and Babri Khan link directly to live official pages on Cafe Bazaar and Myket.",
      },
      {
        q: "Can we collaborate specifically on either SEO architecture or software engineering?",
        a: "Each discipline runs as an independent capability, so collaboration can focus strictly on a technical SEO audit and site architecture plan or on Kotlin Multiplatform, Android, and Flutter development.",
      },
    ],
  },
  fa: {
    metaTitle: "درباره عرفان هیتا | متخصص سئو و برنامه نویس",
    metaDescription:
      "آشنایی با عرفان هیتا؛ ترکیب سئو تکنیکال و معماری وب با توسعه اپلیکیشن‌های موبایل و دسکتاپ بر پایه محصولات منتشرشده و کدهای واقعی.",
    eyebrow: "درباره من · عرفان هیتا",
    h1: "مهندسی سئو و توسعه نرم‌افزار در یک مسیر واحد.",
    lead: "عرفان هیتا متخصص مستقل سئو تکنیکال و مهندس نرم‌افزار است که برای تیم‌های فنی، صاحبان محصول و کسب‌وکارهای فارسی و انگلیسی کار می‌کند؛ حاصل این مسیر ابزارهای منبع‌باز (سرپتکت، آرژیوا) و اپلیکیشن‌های منتشرشده (رتا، ببری خان) است.",
    bioHeading: "چطور این دو مسیر همدیگر را کامل می‌کنند",
    bioBody1:
      "وقتی خودت کد بنویسی، سئو دیگر حدس زدن نیست. به‌جای نوشتن توصیه‌های مبهم، مشکل را مستقیماً در کد قالب، تفاوت سورس اولیه و DOM رندرشده، ساختار کنونیکال و ریدایرکت‌ها پیدا می‌کنم.",
    bioBody2:
      "از طرف دیگر، عادت تحلیل دقیق داده و رفتار کاربر در گوگل کمک کرده محصولاتی مثل سرپتکت با ۱۷۰ ماژول هسته (۲۳۶ فایل پایتون)، آرژیوا ۲.۰ با ۹۳۴ فایل کاتلین مالتی‌پلتفرم، رتا در فلاتر و بازی ببری خان در Jetpack Compose را مرتب و قابل‌اتکا بسازم.",
    principlesHeading: "اصول کاری من",
    principles: [
      {
        title: "شفافیت کامل در وضعیت پروژه‌ها",
        text: "وضعیت هر سیستم دقیقاً ثبت می‌شود؛ آرژیوا (GNU AGPLv3) و سرپتکت (Apache 2.0) منبع‌باز هستند و رتا و ببری خان با سورس خصوصی منتشر شده‌اند.",
      },
      {
        title: "اسکرین‌شات واقعی و آمار مستند",
        text: "هر عدد، ماژول و تصویر داخل این سایت مستقیماً از پروژه واقعی و خروجی بیلدهای اصلی استخراج شده است.",
      },
      {
        title: "تست‌شده روی سایت خودم",
        text: "ساختار ۳۴ صفحه‌ای همین وب‌سایت با قوانین معماری سایت سرپتکت چیده شده و با تست‌های خودکار لینک، کنونیکال و رندر موبایل کنترل می‌شود.",
      },
    ],
    crossLinks: [
      { label: "ورود به بخش سئو و معماری ←", href: "/fa/seo/" },
      { label: "ورود به بخش برنامه‌نویسی ←", href: "/fa/developer/" },
      { label: "گزارش کار و نمونه‌کار پروژه‌ها ←", href: "/fa/case-studies/" },
      { label: "فهرست کامل ۴ محصول ←", href: "/fa/projects/" },
    ],
    faq: [
      {
        q: "عرفان هیتا در چه حوزه‌هایی فعالیت می‌کند؟",
        a: "عرفان هیتا متخصص مستقل سئو تکنیکال (۵۰٪) و مهندس نرم‌افزار کراس‌پلتفرم (۵۰٪) است و در هر دو بخش ابزارها و اپلیکیشن‌های واقعی منتشر کرده است.",
      },
      {
        q: "چطور می‌توانم از واقعی بودن پروژه‌های معرفی‌شده مطمئن شوم؟",
        a: "کد کامل پروژه‌های منبع‌باز آرژیوا (GNU AGPLv3) و سرپتکت (Apache 2.0) در گیت‌هاب قابل مشاهده است و اپلیکیشن‌های رتا و ببری خان مستقیماً به کافه‌بازار و مایکت لینک دارند.",
      },
      {
        q: "آیا می‌توان فقط برای سئو یا فقط برای ساخت نرم‌افزار همکاری کرد؟",
        a: "هر دو شاخه به‌صورت مستقل ارائه می‌شوند و همکاری می‌تواند صرفاً روی ممیزی و معماری سایت یا طراحی اپلیکیشن کاتلین و فلاتر متمرکز باشد.",
      },
    ],
  },
};

export interface DirectChannel {
  id: "telegram" | "linkedin" | "email" | "github";
  title: string;
  handle: string;
  subtitle: string;
  href: string;
  external: boolean;
}

export const CONTACT_COPY: Record<Lang, { metaTitle: string; metaDescription: string; eyebrow: string; h1: string; lead: string; nameLabel: string; emailLabel: string; topicLabel: string; topics: string[]; messageLabel: string; submitLabel: string; directHeading: string; directDesc: string; emailAddress: string; githubUrl: string; linkedinUrl: string; telegramUrl: string; channels: DirectChannel[] }> = {
  en: {
    metaTitle: "Contact Erfan Hita | SEO & Software Help",
    metaDescription:
      "Contact Erfan Hita for technical SEO audits, website architecture and keyword mapping, Kotlin Multiplatform, or Flutter software engineering.",
    eyebrow: "Contact · Direct",
    h1: "Start a technical conversation.",
    lead: "For technical SEO audits, site architecture mapping, or software builds in Kotlin Multiplatform and Flutter, send a clear brief below or reach out directly.",
    nameLabel: "Your Name",
    emailLabel: "Email Address",
    topicLabel: "Focus Area",
    topics: [
      "Technical SEO Audit & Architecture",
      "Custom SEO Automation / SerpTect",
      "Kotlin Multiplatform / Android / Flutter Build",
      "Product Collaboration / General Question",
    ],
    messageLabel: "Project Context & Goals",
    submitLabel: "Prepare Message →",
    directHeading: "Direct Channels",
    directDesc:
      "This static form validates locally and opens your prepared email draft without third-party tracking scripts—or message me directly on Telegram or LinkedIn.",
    emailAddress: SOCIAL_PROFILES.email,
    githubUrl: SOCIAL_PROFILES.github,
    linkedinUrl: SOCIAL_PROFILES.linkedin,
    telegramUrl: SOCIAL_PROFILES.telegram,
    channels: [
      {
        id: "telegram",
        title: "Telegram",
        handle: "@Erfan_Hita",
        subtitle: "Fastest reply for direct inquiries & quick scoping",
        href: SOCIAL_PROFILES.telegram,
        external: true,
      },
      {
        id: "linkedin",
        title: "LinkedIn",
        handle: "linkedin.com/in/erfan-hita",
        subtitle: "Professional profile, background & collaboration",
        href: SOCIAL_PROFILES.linkedin,
        external: true,
      },
      {
        id: "email",
        title: "Direct Email",
        handle: SOCIAL_PROFILES.email,
        subtitle: "Detailed project briefs & audit requests",
        href: `mailto:${SOCIAL_PROFILES.email}`,
        external: false,
      },
      {
        id: "github",
        title: "GitHub",
        handle: "github.com/erfanhita",
        subtitle: "Public repositories & open-source engineering",
        href: SOCIAL_PROFILES.github,
        external: true,
      },
    ],
  },
  fa: {
    metaTitle: "تماس با عرفان هیتا | مشاوره سئو و نرم افزار",
    metaDescription:
      "ارتباط مستقیم با عرفان هیتا برای ممیزی سئو تکنیکال، طراحی معماری سایت، توسعه اپلیکیشن کاتلین و فلاتر یا همکاری فنی.",
    eyebrow: "تماس مستقیم",
    h1: "گفتگو درباره پروژه یا ممیزی فنی.",
    lead: "برای بررسی ساختار سئو تکنیکال سایت، طراحی معماری سایت و کیورد ریسرچ یا همکاری در ساخت اپلیکیشن‌های کاتلین و فلاتر، جزئیات زیر را ارسال کنید یا از راه‌های مستقیم پیام بدهید.",
    nameLabel: "نام شما",
    emailLabel: "ایمیل پاسخ‌گو",
    topicLabel: "موضوع همکاری",
    topics: [
      "ممیزی سئو تکنیکال و معماری سایت",
      "اتوماسیون سئو و سیستم سرپتکت",
      "توسعه اپلیکیشن فلاتر یا کاتلین مالتی‌پلتفرم",
      "سایر پرسش‌ها و همکاری فنی",
    ],
    messageLabel: "توضیح کوتاه درباره نیاز پروژه",
    submitLabel: "آماده‌سازی پیام ←",
    directHeading: "راه‌های ارتباط مستقیم",
    directDesc:
      "این فرم استاتیک اطلاعات را روی مرورگر خودتان آماده می‌کند و می‌توانید بدون واسطه از طریق تلگرام، لینکدین یا ایمیل پیام بدهید.",
    emailAddress: SOCIAL_PROFILES.email,
    githubUrl: SOCIAL_PROFILES.github,
    linkedinUrl: SOCIAL_PROFILES.linkedin,
    telegramUrl: SOCIAL_PROFILES.telegram,
    channels: [
      {
        id: "telegram",
        title: "تلگرام",
        handle: "@Erfan_Hita",
        subtitle: "سریع‌ترین مسیر برای پیام مستقیم و هماهنگی اولیه",
        href: SOCIAL_PROFILES.telegram,
        external: true,
      },
      {
        id: "linkedin",
        title: "لینکدین",
        handle: "linkedin.com/in/erfan-hita",
        subtitle: "پروفایل حرفه‌ای، سوابق و ارتباط کاری",
        href: SOCIAL_PROFILES.linkedin,
        external: true,
      },
      {
        id: "email",
        title: "ایمیل مستقیم",
        handle: SOCIAL_PROFILES.email,
        subtitle: "ارسال جزئیات فنی پروژه و درخواست ممیزی",
        href: `mailto:${SOCIAL_PROFILES.email}`,
        external: false,
      },
      {
        id: "github",
        title: "گیت‌هاب",
        handle: "github.com/erfanhita",
        subtitle: "کدهای عمومی و پروژه‌های منبع‌باز",
        href: SOCIAL_PROFILES.github,
        external: true,
      },
    ],
  },
};
