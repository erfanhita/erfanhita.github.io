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
  galleryNote: string;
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
  ],
};

export const PERSON_JSONLD_FA = {
  ...PERSON_JSONLD_EN,
  url: "https://erfanhita.com/fa/",
  inLanguage: "fa",
};

export const HOME_COPY = {
  en: {
    metaTitle: "Erfan Hita — Technical SEO Specialist & Software Engineer",
    metaDescription:
      "Official bilingual portfolio of Erfan Hita: technical SEO architecture, SerpTect automation, Kotlin Multiplatform, native Android, and Flutter engineering.",
    ledgerHeading: "Systems & Shipped Products",
    ledgerSub: "Product Showcases · Honest Release & Source Status",
  },
  fa: {
    metaTitle: "عرفان هیتا — متخصص سئو تکنیکال و برنامه‌نویس نرم‌افزار",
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
      brandSubtitle: "SEO Automation Workspace",
      inspectLabel: "Inspect SerpTect Engine →",
      archHeading: "How SerpTect Runs Multi-Tenant Audits and 21-Field Trees",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "SerpTect official emblem",
      },
      pillar: "seo",
      pillarHref: "/seo/",
      backPillarLabel: "Back to SEO Architecture",
      path: "/projects/serptect/",
      altPath: "/fa/projects/serptect/",
      metaTitle: "SerpTect — Python SEO Automation & 21-Field Engine — Erfan Hita",
      metaDescription:
        "SerpTect by Erfan Hita: 226 Python modules, EN/FA FastAPI Web UI, multi-engine crawl audits, 21-field mapping, and 316 passing pytest checks.",
      heroTitle: "SerpTect — SEO Automation & Architecture Engine",
      heroLead:
        "Managing site migrations and cannibalization checks across dozens of scattered spreadsheets breaks down quickly. SerpTect brings multi-engine crawls, 21-field URL trees, and bilingual FastAPI dashboards together inside one isolated Python workspace.",
      oneLiner:
        "Python technical SEO engine with 226 modules, 91 FastAPI routes, and 316 automated tests for audits and URL architecture.",
      statusLabel: "In Development",
      statusTone: "dev",
      sourceLabel: "Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.12", "FastAPI (91 Routes)", "SQLite", "Playwright", "pytest (316 Tests)", "MCP"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=en — SerpTect Web UI (EN)",
      cardPreview: {
        src: "/images/projects/serptect-en-architecture.webp",
        alt: "SerpTect English FastAPI Web UI displaying 21-field page architecture and keyword matrix",
      },
      metrics: [
        { value: "226", label: "Python Modules" },
        { value: "91", label: "FastAPI Web Routes" },
        { value: "316", label: "Automated Tests" },
        { value: "EN / FA", label: "Bilingual Web UI" },
      ],
      galleryNote: "Live 2x Retina captures from the bilingual English Web UI running on sample erfanhita.com data",
      screenshots: [
        {
          src: "/images/projects/serptect-en-architecture.webp",
          alt: "SerpTect English architecture workspace displaying parent-child tree and cannibalization checks",
          caption: "Page Architecture & Cannibalization Matrix (EN)",
          detail:
            "Every URL gets one owner keyword, a defined parent node, a migration status, and explicit SERP evidence before production starts.",
        },
        {
          src: "/images/projects/serptect-en-overview.webp",
          alt: "SerpTect English project overview dashboard tracking crawl checks and metrics",
          caption: "Project Overview & Tenant Isolation (EN)",
          detail:
            "Tenant isolation separates client data, crawl snapshots, and migration queues inside strict local SQLite stores.",
        },
      ],
      sections: [
        {
          eyebrow: "Architecture Engine",
          heading: "Why 21 fields beat a flat keyword list",
          body: "Most keyword exports dump queries and volumes into a flat CSV, leaving teams to guess which URL owns a modifier. SerpTect passes every candidate URL through a 21-field tree tracking parent-child hierarchy, existing equity, canonical targets, and live SERP proof. For example, during an architecture review on erfanhita.com, the matrix separated 34 English and Persian routes across 3 depth levels so zero commercial terms collide across sibling pages.",
        },
        {
          eyebrow: "Technical Auditing",
          heading: "View-Source vs Rendered DOM & Redirect Chains",
          body: "Modern JavaScript frontends frequently look complete in a browser while omitting links, headings, or canonical tags in raw server responses. SerpTect pairs Scrapy extraction with Playwright DOM rendering, flags multi-hop 301/302 loops, measures desktop title and description pixel widths against 580px and 920px limits, and runs Schema/GEO checks against 27 AI crawler directives.",
        },
        {
          eyebrow: "Public Code Boundary",
          heading: "Open Engine, Clean Tenant Separation",
          body: "The Apache 2.0 release on GitHub publishes 226 Python modules, the 91-route EN/FA FastAPI interface, and 316 passing pytest checks while excluding private client tenant SQLite files and agency SOP notes cleanly at the repository boundary.",
        },
      ],
      relatedLinks: [
        { label: "Technical SEO Audit Methodology →", href: "/seo/technical-audit/" },
        { label: "21-Field Website Architecture →", href: "/seo/website-architecture/" },
        { label: "Python SEO Automation →", href: "/seo/automation/" },
      ],
      licensingNote:
        "SerpTect is open-source software licensed under Apache 2.0 on GitHub. The public release includes 226 engine modules, the bilingual EN/FA FastAPI Web UI, and 316 automated checks, with private client tenants excluded.",
      externalLinks: [
        { label: "Inspect SerpTect on GitHub (Apache 2.0) ↗", href: "https://github.com/erfanhita/serptect" },
      ],
      faq: [
        {
          q: "How does SerpTect differ from standard cloud SEO crawlers?",
          a: "SerpTect runs locally in Python and stores each website inside an isolated SQLite database alongside 21-field keyword architecture rules, Search Console deltas, and Playwright DOM comparisons.",
        },
        {
          q: "Does the public SerpTect repository expose client SEO data?",
          a: "No, the public Apache 2.0 repository only ships the 226 engine modules, FastAPI dashboard, and 316 test suites while excluding private client tenants and Search Console exports.",
        },
        {
          q: "Can SerpTect audit both English LTR and Persian RTL sites?",
          a: "Yes, both the FastAPI interface and technical extractors support English and Persian pages, measuring title pixel width, hreflang reciprocity, and Schema/GEO readiness on each language variant.",
        },
      ],
    },
    {
      slug: "arzhiva",
      name: "ARZHIVA",
      brandSubtitle: "Kotlin Multiplatform Vault",
      inspectLabel: "Explore ARZHIVA Vault →",
      archHeading: "Inside ARZHIVA's Shared Kotlin Core and Encrypted Storage",
      logo: {
        src: "/images/projects/arzhiva-icon-sm.webp",
        alt: "ARZHIVA official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/arzhiva/",
      altPath: "/fa/projects/arzhiva/",
      metaTitle: "ARZHIVA — Encrypted Telegram Cloud Vault (KMP) — Erfan Hita",
      metaDescription:
        "Open-source Kotlin Multiplatform & Compose encrypted Telegram cloud file manager with AES-256-GCM across Android, Windows, Linux, and macOS.",
      heroTitle: "ARZHIVA — Kotlin Multiplatform Encrypted Vault",
      heroLead:
        "An open-source Kotlin Multiplatform application that splits, encrypts, and indexes your files locally before storing chunks inside private Telegram channels via TDLib, running natively on Android, Windows, Linux, and macOS.",
      oneLiner:
        "Open-source KMP + Compose Multiplatform vault backed by AES-256-GCM chunk encryption, TDLib transport, and Room indexing.",
      statusLabel: "Open Source",
      statusTone: "os",
      sourceLabel: "Apache 2.0",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "TDLib", "AES-256-GCM", "Room DB", "WebDAV"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "ARZHIVA Desktop vault file explorer and file inspector UI",
      },
      metrics: [
        { value: "839", label: "Kotlin Source Files" },
        { value: "100", label: "Unit Tests (4 Suites)" },
        { value: "4 ADRs", label: "Architecture Decisions" },
        { value: "4 OS", label: "Android, Win, Linux, macOS" },
      ],
      galleryNote: "Inside-the-app Compose Multiplatform Desktop windows & Android screens from ARZHIVA v1.0.0",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "ARZHIVA Desktop MyData workspace showing multi-part encrypted vault grid and file inspector panel",
          caption: "Desktop Vault & File Inspector (1280x800)",
          detail: "Manage folders, inspect encrypted 3x512M chunks, download, rename, or preview files directly from desktop.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "ARZHIVA Desktop Storage Channels view showing active private vaults, insights, and local WebDAV bridge",
          caption: "Storage Channels & Local WebDAV Bridge",
          detail: "Inspect verified SHA-256 hashes and mount your active encrypted vault locally via tokenized 127.0.0.1:8551 WebDAV.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "ARZHIVA Desktop full-width MyData file grid filtered by Photos, Videos, Documents, Audio, and Archives",
          caption: "Full-Width Vault Browser",
          detail: "Responsive desktop layout with category filters, offline badges, and instant local Room index search.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "ARZHIVA mobile file vault displaying encrypted folders, documents, and quick add controls",
          caption: "Android In-Vault Browser",
          detail: "Identical shared Compose Multiplatform grid experience tuned cleanly for one-handed mobile browsing.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "ARZHIVA welcome onboarding screen showing private Telegram channel storage overview",
          caption: "Direct Personal Cloud Setup",
          detail: "Zero middleware servers—files chunk and encrypt locally before entering your own Telegram channel.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "ARZHIVA cross-device pairing dialog supporting QR scan, local Wi-Fi, and ARZ1 pairing token",
          caption: "Cross-Device Phone & PC Pairing",
          detail: "Pair desktop and Android clients via QR scan, local Wi-Fi, or ARZ1 pairing tokens.",
        },
      ],
      downloads: [
        {
          os: "Windows x64",
          title: "Windows Installer (.msi)",
          meta: "v1.0.0 · Bundled JVM + VLC media support · Win 10/11",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0.msi",
          buttonLabel: "Download Windows .msi ↓",
        },
        {
          os: "Linux AppImage",
          title: "Portable Linux (.AppImage)",
          meta: "v1.0.0 · x86_64 universal portable binary for any distro",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-x86_64.AppImage",
          buttonLabel: "Download .AppImage ↓",
        },
        {
          os: "Ubuntu / Debian",
          title: "Debian Package (.deb)",
          meta: "v1.0.0 · amd64 native installer with desktop entry",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/arzhiva_1.0.0_amd64.deb",
          buttonLabel: "Download .deb ↓",
        },
        {
          os: "Android",
          title: "Android APK (Signed Release)",
          meta: "v1.0.0 · Universal APK (arm64 + x86_64) · Android 8+",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-universal-release.apk",
          buttonLabel: "Download Android .apk ↓",
        },
      ],
      sections: [
        {
          eyebrow: "Shared Core",
          heading: "One Kotlin codebase across 839 files and 4 platforms",
          body: "Rewriting cryptography and storage logic per operating system quickly introduces sync bugs. ARZHIVA keeps file chunking, key derivation, TDLib transport coordination, and local Room indexing inside shared Kotlin Multiplatform source sets across 839 Kotlin (.kt) files. Desktop targets then expose a local WebDAV bridge on 127.0.0.1:8551 so media players and file managers mount encrypted folders directly.",
        },
        {
          eyebrow: "Privacy Model",
          heading: "Client-Side AES-256-GCM Before Upload",
          body: "Plaintext bytes and original filenames never leave your device unencrypted. For example, a 1.5 GB video splits into three verified 512 MB encrypted blocks (3x512M) with AES-256-GCM authentication tags before TDLib sends anything to your private Telegram storage channel.",
        },
        {
          eyebrow: "Documentation & Tests",
          heading: "Four Architecture Decision Records & Automated Verification",
          body: "Core tradeoffs covering chunk boundaries, concurrency limits, and local cache eviction are documented in four ADRs inside the repository and verified by 100 unit tests spanning shared, Android, and desktop Gradle modules.",
        },
      ],
      relatedLinks: [
        { label: "Flutter & Kotlin Multiplatform Engineering →", href: "/developer/flutter-cross-platform/" },
        { label: "Modular Architecture & AES-256-GCM →", href: "/developer/architecture-backend-ai/" },
        { label: "ARZHIVA Case Study →", href: "/case-studies/" },
      ],
      licensingNote:
        "ARZHIVA is open-source software licensed under Apache 2.0. You can audit all 839 Kotlin source files, architecture decision records, and test suites directly on GitHub or install v1.0.0 binaries above.",
      externalLinks: [
        { label: "Browse ARZHIVA on GitHub (Apache 2.0) ↗", href: "https://github.com/erfanhita/arzhiva" },
      ],
      faq: [
        {
          q: "Can Telegram read the files or filenames stored through ARZHIVA?",
          a: "No, ARZHIVA encrypts every file chunk and metadata payload on your device using AES-256-GCM before TDLib uploads the opaque blocks to your private Telegram channel.",
        },
        {
          q: "Do I need an external server or subscription to run ARZHIVA?",
          a: "No external backend is involved. ARZHIVA connects directly from your device to your Telegram account through TDLib and stores the local search index in SQLite Room.",
        },
        {
          q: "Which operating systems have prebuilt installers in v1.0.0?",
          a: "Release v1.0.0 ships a release-signed Android APK plus prebuilt desktop installers for Windows (.msi) and Linux (.AppImage and .deb). An experimental unsigned Apple Silicon macOS (.dmg) CI package is also published on GitHub Releases without hardware Mac verification yet.",
        },
      ],
    },
    {
      slug: "rata-note",
      name: "RATA Note",
      brandSubtitle: "Bilingual Notes & Daily Focus",
      inspectLabel: "See RATA Note Features →",
      archHeading: "How RATA Note Pairs Offline Hive Boxes with Dual Calendars",
      logo: {
        src: "/images/projects/rata-logo-sm.webp",
        alt: "RATA Note official icon",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/rata-note/",
      altPath: "/fa/projects/rata-note/",
      metaTitle: "RATA Note — Bilingual EN/FA Flutter Notes & Focus — Erfan Hita",
      metaDescription:
        "RATA Note v1.5.0+10 built with Flutter, BLoC, and Hive: bilingual EN/FA notes, Jalali/Gregorian planner, PDF export, and Pomodoro focus timer.",
      heroTitle: "RATA Note — Bilingual Notes & Daily Focus",
      heroLead:
        "An offline-first Flutter workspace built for bilingual readers who switch between English and Persian throughout the day, pairing automatic Jalali/Gregorian scheduling with rich notes, checklists, PDF export, and a 25:00 Pomodoro timer.",
      oneLiner:
        "Published Flutter app (v1.5.0+10) combining offline Hive storage, rich Quill editing, Jalali/Gregorian dates, and Pomodoro.",
      statusLabel: "Released",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "PDF Export", "Auto EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-live-1.webp",
        alt: "RATA Note English home workspace displaying quick note summary and daily overview",
      },
      metrics: [
        { value: "v1.5.0", label: "Store Release (+10)" },
        { value: "EN / FA", label: "Bilingual + Dual Calendar" },
        { value: "Hive", label: "Offline Local Storage" },
        { value: "PDF", label: "Document Export" },
      ],
      galleryNote: "Live 2x Retina English UI screens captured directly from RATA Note",
      screenshots: [
        {
          src: "/images/projects/rata-live-1.webp",
          alt: "RATA Note English home screen with quick overview and action controls",
          caption: "Home & Daily Workspace (EN)",
          detail: "Warm editorial color system, instant search, and zero-network launch backed by Hive boxes.",
        },
        {
          src: "/images/projects/rata-live-editor.webp",
          alt: "RATA Note rich text editor mode with formatting toolbar in English",
          caption: "Distraction-Free Quill Editor (EN)",
          detail: "Structured headings, checklists, highlights, and single-tap PDF generation on device.",
        },
        {
          src: "/images/projects/rata-live-pomodoro.webp",
          alt: "RATA Note English 25:00 Pomodoro focus timer with Ambient Study & Calm Piano audio controls",
          caption: "Focus & Pomodoro Mode (EN)",
          detail: "Integrated 25:00 focus, short/long break intervals, and ambient audio linked cleanly to your active targets.",
        },
      ],
      sections: [
        {
          eyebrow: "State & Speed",
          heading: "Clean BLoC Architecture Over Local Hive Storage",
          body: "RATA Note launches directly into your notes without mandatory sign-up walls or network waits. Notes, daily tasks, and Pomodoro logs write to local Hive boxes managed by predictable BLoC state streams so searching across 500+ saved entries stays responsive on mid-range phones.",
        },
        {
          eyebrow: "Bilingual Ergonomics",
          heading: "Built-In Gregorian & Jalali Precision",
          body: "Most productivity apps bolt RTL support on late, scrambling mixed English snippets inside Persian lines. For example, writing an English variable name inside a Persian note often flips punctuation order; RATA sets direction per block and adapts calendar headers automatically between Jalali and Gregorian dates.",
        },
      ],
      relatedLinks: [
        { label: "Flutter & Cross-Platform Craft →", href: "/developer/flutter-cross-platform/" },
        { label: "Software Architecture Principles →", href: "/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "RATA Note is a commercial closed-source mobile application published on Cafe Bazaar and Myket. Source code remains private to protect in-app product infrastructure; install v1.5.0+10 via the stores below.",
      externalLinks: [
        { label: "Get on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "Get on Myket ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
      faq: [
        {
          q: "Does RATA Note require an internet connection or cloud account?",
          a: "No, RATA Note runs offline-first on local Hive storage so notes, checklists, PDF exports, and Pomodoro focus sessions open immediately without an account.",
        },
        {
          q: "How does the bilingual calendar work in RATA Note?",
          a: "Switching between English and Persian automatically switches date formatting between Gregorian and Jalali calendars while keeping paragraph alignment clean for mixed-direction writing.",
        },
        {
          q: "Where can I install the official RATA Note Android release?",
          a: "Version 1.5.0+10 is officially distributed on Cafe Bazaar and Myket under package ID ir.hita.rata; source code remains private.",
        },
      ],
    },
    {
      slug: "babri-khan",
      name: "Babri Khan",
      brandSubtitle: "Native Android Party Game",
      inspectLabel: "View Babri Khan Gameplay →",
      archHeading: "Sensor Tuning, AudioTrack Latency, and Store Builds in Babri Khan",
      logo: {
        src: "/images/projects/babrikhan-logo-sm.webp",
        alt: "Babri Khan official game emblem",
      },
      pillar: "dev",
      pillarHref: "/developer/",
      backPillarLabel: "Back to Software Engineering",
      path: "/projects/babri-khan/",
      altPath: "/fa/projects/babri-khan/",
      metaTitle: "Babri Khan — Persian Word Guessing Party Game — Erfan Hita",
      metaDescription:
        "Babri Khan v1.2.0: native Kotlin + Jetpack Compose Android Persian party game with gyroscope tilt detection, AudioTrack SFX, and store builds.",
      heroTitle: "Babri Khan — Native Android Party Game",
      heroLead:
        "A fast-paced Persian group word-guessing game built purely with native Kotlin and Jetpack Compose. Players hold the phone to their forehead while calibrated gyroscope tilt detection and AudioTrack sound cues turn every pass or guess into immediate table feedback.",
      oneLiner:
        "Published native Kotlin + Jetpack Compose party game (v1.2.0) across 70+ topic decks with gyroscope tilt and AudioTrack SFX.",
      statusLabel: "Released",
      statusTone: "rel",
      sourceLabel: "Closed Source",
      sourceTone: "priv",
      stack: ["Kotlin", "Jetpack Compose v1.2.0", "Gyroscope Sensors", "AudioTrack", "Multi-Flavor Builds"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "Babri Khan illustrated market banner showing players guessing Persian words on forehead",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "Babri Khan Persian party game market showcase banner",
      },
      metrics: [
        { value: "v1.2.0", label: "Production Version" },
        { value: "70+", label: "Topic Word Decks" },
        { value: "IMU", label: "Gyroscope Tilt Controls" },
        { value: "2 Stores", label: "Bazaar & Myket" },
      ],
      galleryNote: "Official Cafe Bazaar & Myket showcase screenshots from Babri Khan v1.2.0",
      screenshots: [
        {
          src: "/images/projects/babrikhan-categories.webp",
          alt: "Babri Khan categories screen displaying Persian movies, food, folklore, and curated decks",
          caption: "Themed Category Decks",
          detail: "Over 70 curated topic packs across cinema, idioms, local culture, and fast group rounds.",
        },
        {
          src: "/images/projects/babrikhan-forehead.webp",
          alt: "Babri Khan forehead word-guessing mode ready for friends' clues",
          caption: "Forehead Guess Mode",
          detail: "High-contrast prompt typography designed so players across the room read hints effortlessly.",
        },
        {
          src: "/images/projects/babrikhan-gameplay-new.webp",
          alt: "Babri Khan active landscape round showing pass/correct tilt actions",
          caption: "Instant Gyroscope Tilt Play",
          detail: "Zero-lag accelerometer/gyroscope pitch detection paired with real-time AudioTrack cues.",
        },
        {
          src: "/images/projects/babrikhan-custom.webp",
          alt: "Babri Khan custom round settings for time limits, difficulty, and deck filtering",
          caption: "Custom Rules & Filters",
          detail: "Choose round duration, card difficulties, and custom category mixes before starting.",
        },
        {
          src: "/images/projects/babrikhan-results.webp",
          alt: "Babri Khan post-round results scoreboard showing guessed and passed words",
          caption: "Round Summary & Scoreboard",
          detail: "Complete word-by-word breakdown after every round so everyone tracks team scores.",
        },
      ],
      sections: [
        {
          eyebrow: "Hardware & Sound",
          heading: "Zero-Lag Sensor Input & Direct AudioTrack Buffers",
          body: "Standard MediaPlayer calls stall when rapid card flips happen several times per second. Babri Khan synthesizes PCM sound buffers directly through Android's low-latency AudioTrack API alongside calibrated accelerometer and gyroscope thresholds, so slight hand jitter never triggers accidental skips.",
        },
        {
          eyebrow: "Distribution Engineering",
          heading: "Dedicated Gradle Product Flavors per Store",
          body: "Separate Bazaar, Myket, and Dev build flavors isolate store-specific billing SDKs, update checks, and deep links inside a unified Jetpack Compose module graph without polluting gameplay state.",
        },
      ],
      relatedLinks: [
        { label: "Native Android & Jetpack Compose Craft →", href: "/developer/flutter-cross-platform/" },
        { label: "Clean Module Boundaries →", href: "/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "Babri Khan is a closed-source commercial Android game available on Cafe Bazaar and Myket. The source repository stays private; download the signed v1.2.0 store release below.",
      externalLinks: [
        { label: "Get on Cafe Bazaar ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "Get on Myket ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
      faq: [
        {
          q: "Can groups play Babri Khan offline without internet access?",
          a: "Yes, all 70+ Persian topic decks, round timers, gyroscope tilt controls, and post-round scoreboards run completely offline on a single Android phone.",
        },
        {
          q: "Why did Babri Khan choose Jetpack Compose and AudioTrack instead of a heavy game engine?",
          a: "Word-guessing rounds depend on crisp RTL Persian typography and instant audio/sensor feedback instead of 3D textures, so native Compose keeps APK size small and AudioTrack prevents playback stutter.",
        },
        {
          q: "Is Babri Khan open source?",
          a: "No, Babri Khan is a closed-source commercial release published separately for Cafe Bazaar and Myket using Gradle product flavors.",
        },
      ],
    },
  ],
  fa: [
    {
      slug: "serptect",
      name: "سرپتکت (SerpTect)",
      brandSubtitle: "میز کار اتوماسیون سئو",
      inspectLabel: "بررسی سیستم سرپتکت ←",
      archHeading: "نحوه اجرای ممیزی چندپروژه‌ای و معماری ۲۱ ستونی در سرپتکت",
      logo: {
        src: "/images/projects/serptect-logo.svg",
        alt: "لوگوی سرپتکت",
      },
      pillar: "seo",
      pillarHref: "/fa/seo/",
      backPillarLabel: "بازگشت به بخش سئو",
      path: "/fa/projects/serptect/",
      altPath: "/projects/serptect/",
      metaTitle: "سرپتکت (SerpTect) | اتوماسیون و ابزار سئو پایتونی — عرفان هیتا",
      metaDescription:
        "آشنایی با سرپتکت ساخته عرفان هیتا شامل ۲۲۶ ماژول پایتون، پنل وب دوزبانه FastAPI، ممیزی رندر و کرال، نقشه ۲۱ ستونی صفحات و ۳۱۶ تست خودکار.",
      heroTitle: "سرپتکت (SerpTect) — موتور معماری و اتوماسیون سئو",
      heroLead:
        "برای پایان دادن به فایل‌های پراکنده اکسل و تداخل کلمات کلیدی، سرپتکت را نوشتم. این سیستم یک هسته پایتونی با پنل محلی FastAPI است که کرال سایت، درخت ۲۱ ستونی صفحات و نقشه ریدایرکت را یکجا و با ایزولاسیون کامل مدیریت می‌کند.",
      oneLiner:
        "سیستم پایتونی اتوماسیون سئو با ۲۲۶ ماژول، ۹۱ مسیر FastAPI و ۳۱۶ تست خودکار برای ممیزی فنی و معماری ۲۱ ستونی.",
      statusLabel: "در حال توسعه",
      statusTone: "dev",
      sourceLabel: "لایسنس Apache 2.0",
      sourceTone: "os",
      stack: ["Python 3.12", "FastAPI (۹۱ مسیر)", "SQLite", "Playwright", "pytest (۳۱۶ تست)", "MCP"],
      visualKind: "browser",
      browserLabel: "localhost:8000/?lang=fa — پنل وب دوزبانه SerpTect",
      cardPreview: {
        src: "/images/projects/serptect-fa-architecture.webp",
        alt: "نمای فارسی پنل وب سرپتکت برای مدیریت معماری ۲۱ ستونی صفحات و بررسی تداخل کلمات",
      },
      metrics: [
        { value: "۲۲۶", label: "ماژول پایتون" },
        { value: "۹۱", label: "مسیر API و وب" },
        { value: "۳۱۶", label: "تست خودکار" },
        { value: "FA / EN", label: "پنل وب دوزبانه" },
      ],
      galleryNote: "اسکرین‌شات‌های واقعی ۲ برابر رتینا از نسخه فارسی پنل FastAPI سرپتکت روی ساختار erfanhita.com",
      screenshots: [
        {
          src: "/images/projects/serptect-fa-architecture.webp",
          alt: "نمای فارسی جدول معماری صفحات و کلمات کلیدی در پنل سرپتکت",
          caption: "ماتریس معماری ۲۱ ستونی و کنترل کنیبالیزیشن (فارسی)",
          detail:
            "هر آدرس پیش از تولید کد یا محتوا، کلمه کلیدی اصلی، صفحه والد، وضعیت انتقال و مستندات SERP مشخص دارد.",
        },
        {
          src: "/images/projects/serptect-fa-overview.webp",
          alt: "داشبورد فارسی نمای کلی و جداسازی پروژه‌ها در سرپتکت",
          caption: "نمای کلی و تفکیک پروژه‌ها (فارسی)",
          detail:
            "جداسازی دقیق پروژه‌ها و دیتابیس‌های SQLite باعث می‌شود اطلاعات فنی هیچ سایتی با دیگری قاطی نشود.",
        },
      ],
      sections: [
        {
          eyebrow: "موتور معماری",
          heading: "چرا یک فایل کلمات کلیدی جای ساختار درختی را نمی‌گیرد",
          body: "ابزارهای معمول فقط یک فهرست خام از حجم جستجو خروجی می‌دهند و تصمیم‌گیری درباره نگهداری یا ادغام صفحات را رها می‌کنند. در سرپتکت، هر آدرس از جدول ۲۱ ستونی شامل عمق والد و فرزند، اعتبار لینک‌های قبلی و شواهد واقعی صفحه نتایج گوگل عبور می‌کند تا تداخل موضوعی پیش از پیاده‌سازی حذف شود. برای نمونه، ساختار ۳۴ صفحه‌ای همین وب‌سایت دقیقاً با همین ماتریس بدون تداخل کلمه کلیدی چیده شده است.",
        },
        {
          eyebrow: "ممیزی فنی",
          heading: "مقایسه سورس خام با خروجی رندرشده و زنجیره ریدایرکت",
          body: "بسیاری از سایت‌های جاوااسکریپتی در ظاهر مرورگر سالم دیده می‌شوند اما در HTML اولیه تگ‌های کنونیکال یا لینک‌های مهم را ندارند. سرپتکت پاسخ خام Scrapy را با خروجی رندرشده Playwright می‌سنجد، ریدایرکت‌های چندمرحله‌ای را پیدا می‌کند، عرض پیکسلی عنوان و متادیسکریپشن را تا سقف ۵۸۰ و ۹۲۰ پیکسل کنترل می‌کند و وضعیت اسکیما و دسترسی ۲۷ ربات هوش مصنوعی را می‌سنجد.",
        },
        {
          eyebrow: "مرزبندی انتشار عمومی",
          heading: "انتشار کد موتور اصلی بدون داده‌های شخصی",
          body: "نسخه عمومی گیت‌هاب تحت مجوز Apache 2.0 شامل ۲۲۶ ماژول پایتونی، رابط کاربری وب دوزبانه و ۳۱۶ تست خودکار است و تمام کلیدها، دیتابیس پروژه‌های شخصی و اسکیل‌های اختصاصی کاملاً جدا نگه‌داشته شده‌اند.",
        },
      ],
      relatedLinks: [
        { label: "روش اجرای ممیزی سئو تکنیکال ←", href: "/fa/seo/technical-audit/" },
        { label: "معماری ۲۱ ستونی سایت و کیورد ریسرچ ←", href: "/fa/seo/website-architecture/" },
        { label: "اتوماسیون سئو با پایتون ←", href: "/fa/seo/automation/" },
      ],
      licensingNote:
        "سرپتکت به‌صورت منبع‌باز و تحت مجوز Apache 2.0 روی گیت‌هاب منتشر شده است. تمام ۲۲۶ ماژول پایتونی، رابط وب دوزبانه فارسی و انگلیسی و ۳۱۶ تست در دسترس هستند و داده‌های شخصی پروژه‌ها کاملاً جدا نگه‌داشته می‌شوند.",
      externalLinks: [
        { label: "مشاهده سرپتکت در گیت‌هاب (Apache 2.0) ↗", href: "https://github.com/erfanhita/serptect" },
      ],
      faq: [
        {
          q: "تفاوت سرپتکت با خزنده‌های ابری آماده چیست؟",
          a: "سرپتکت روی سیستم شما اجرا می‌شود و اطلاعات هر وب‌سایت را در دیتابیس ایزوله‌ی SQLite کنار درخت ۲۱ ستونی، داده‌های سرچ کنسول و مقایسه رندر Playwright نگهداری می‌کند.",
        },
        {
          q: "آیا در مخزن عمومی گیت‌هاب سرپتکت داده‌های شخصی مشتریان قرار دارد؟",
          a: "خیر، در نسخه عمومی فقط ۲۲۶ ماژول موتور اصلی، پنل وب دوزبانه و ۳۱۶ تست خودکار منتشر شده است و تمام دیتابیس‌ها و اطلاعات پروژه‌های واقعی در فضای محلی باقی می‌مانند.",
        },
        {
          q: "آیا سرپتکت برای سایت‌های دوزبانه فارسی و انگلیسی کاربرد دارد؟",
          a: "بله، هر دو زبان در پنل FastAPI و خزنده پشتیبانی می‌شوند و عرض پیکسلی تایتل، تگ‌های hreflang، کنونیکال و اسکیما برای هر دو زبان بررسی می‌شود.",
        },
      ],
    },
    {
      slug: "arzhiva",
      name: "آرژیوا (ARZHIVA)",
      brandSubtitle: "فضای ابری رمزنگاری‌شده کراس‌پلتفرم",
      inspectLabel: "بررسی مخزن و دانلود آرژیوا ←",
      archHeading: "جزئیات هسته مشترک کاتلین و رمزنگاری فایل در آرژیوا",
      logo: {
        src: "/images/projects/arzhiva-icon-sm.webp",
        alt: "لوگوی آرژیوا",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/arzhiva/",
      altPath: "/projects/arzhiva/",
      metaTitle: "آرژیوا (ARZHIVA) | فضای ابری و مدیر فایل تلگرام — عرفان هیتا",
      metaDescription:
        "آرژیوا (ARZHIVA)، ابزار منبع‌باز Kotlin Multiplatform برای رمزنگاری AES-256-GCM و نگهداری فایل در کانال شخصی تلگرام روی موبایل و دسکتاپ.",
      heroTitle: "آرژیوا — مخزن رمزنگاری‌شده کراس‌پلتفرم",
      heroLead:
        "یک نرم‌افزار منبع‌باز با Kotlin Multiplatform که فایل‌ها را روی دستگاه شما تکه‌تکه و رمزنگاری می‌کند و از طریق TDLib در کانال شخصی تلگرام نگه می‌دارد؛ با یک هسته مشترک برای اندروید، ویندوز، لینوکس و مک.",
      oneLiner:
        "مدیر فایل رمزنگاری‌شده و منبع‌باز با KMP و Compose Multiplatform، مبتنی بر رمزنگاری AES-256-GCM و TDLib.",
      statusLabel: "منبع‌باز",
      statusTone: "os",
      sourceLabel: "لایسنس Apache 2.0",
      sourceTone: "os",
      stack: ["Kotlin Multiplatform", "Compose Multiplatform", "TDLib", "AES-256-GCM", "Room DB", "WebDAV"],
      visualKind: "vault",
      cardPreview: {
        src: "/images/projects/arzhiva-desktop-vault.webp",
        alt: "نمای محیط دسکتاپ مدیر فایل و رمزنگاری آرژیوا",
      },
      metrics: [
        { value: "۸۳۹", label: "فایل کد کاتلین" },
        { value: "۱۰۰", label: "تست واحد (۴ مجموعه)" },
        { value: "۴ سند", label: "تصمیم معماری (ADR)" },
        { value: "۴ سیستم‌عامل", label: "اندروید و دسکتاپ" },
      ],
      galleryNote: "اسکرین‌شات‌های داخل محیط دسکتاپ و موبایل آرژیوا (Compose Multiplatform)",
      desktopScreenshots: [
        {
          src: "/images/projects/arzhiva-desktop-vault.webp",
          alt: "نمای محیط دسکتاپ آرژیوا با فهرست فایل‌های چندتکه‌ای رمزنگاری‌شده و پنل مشخصات فایل",
          caption: "محیط دسکتاپ و بازرس فایل (۱۲۸۰×۸۰۰)",
          detail: "مدیریت پوشه‌ها، مشاهده وضعیت تکه‌های رمزنگاری‌شده (3x512M)، دانلود، تغییر نام و پیش‌نمایش مستقیم از دسکتاپ.",
        },
        {
          src: "/images/projects/arzhiva-desktop-webdav.webp",
          alt: "صفحه کانال‌های ذخیره‌سازی و سرویس محلی WebDAV در نسخه دسکتاپ آرژیوا",
          caption: "کانال‌های نگهداری و پل محلی WebDAV",
          detail: "بررسی سلامت هش‌های رمزنگاری و اتصال مستقیم درایو رمزنگاری‌شده روی 127.0.0.1:8551 در سیستم‌عامل.",
        },
        {
          src: "/images/projects/arzhiva-desktop-files.webp",
          alt: "نمای تمام‌عرض مدیریت فایل دسکتاپ آرژیوا با فیلتر تصاویر، ویدیوها، اسناد و آرشیو",
          caption: "نمای تمام‌عرض پوشه‌ها و فایل‌ها",
          detail: "چیدمان واکنش‌گرای دسکتاپ همراه با فیلتر دسته‌بندی فایل‌ها، جستجوی سریع آفلاین در Room و دسترسی چندپلتفرمه.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/arzhiva-mobile-vault.webp",
          alt: "محیط داخلی مدیر فایل آرژیوا در نسخه موبایل اندروید",
          caption: "محیط داخلی برنامه در اندروید",
          detail: "نمایش پوشه‌ها و فایل‌های رمزنگاری‌شده در قالب یک کدبیس مشترک کاتلین مالتی‌پلتفرم.",
        },
        {
          src: "/images/projects/arzhiva-ui-1.webp",
          alt: "صفحه خوش‌آمدگویی آرژیوا با معرفی فضای ابری خصوصی روی کانال شخصی تلگرام",
          caption: "نمای معرفی و راه‌اندازی ابر شخصی",
          detail: "نگهداری فایل‌ها در کانال شخصی تلگرام شما، بدون عبور از سرورهای واسط شخص ثالث.",
        },
        {
          src: "/images/projects/arzhiva-ui-3.webp",
          alt: "پنجره همگام‌سازی آرژیوا بین موبایل و دسکتاپ با QR کد و شبکه محلی",
          caption: "همگام‌سازی موبایل و دسکتاپ",
          detail: "اتصال سریع بین گوشی و دسکتاپ از طریق اسکن QR، شبکه Wi-Fi محلی یا توکن ARZ1.",
        },
      ],
      downloads: [
        {
          os: "ویندوز (Windows x64)",
          title: "نصاب ویندوز (.msi)",
          meta: "نسخه ۱.۰.۰ · همراه با JVM داخلی و پشتیبانی پخش ویدیو · ویندوز ۱۰/۱۱",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0.msi",
          buttonLabel: "دانلود نسخه ویندوز (.msi) ↓",
        },
        {
          os: "لینوکس پورتابل (AppImage)",
          title: "نسخه پورتابل لینوکس (.AppImage)",
          meta: "نسخه ۱.۰.۰ · اجرای بدون نصب روی تمامی توزیع‌های x86_64",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-x86_64.AppImage",
          buttonLabel: "دانلود نسخه لینوکس (.AppImage) ↓",
        },
        {
          os: "اوبونتو / دبیان (Linux .deb)",
          title: "بسته نصبی دبیان و اوبونتو (.deb)",
          meta: "نسخه ۱.۰.۰ · معماری amd64 با میانبر منوی دسکتاپ",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/arzhiva_1.0.0_amd64.deb",
          buttonLabel: "دانلود بسته دبیان (.deb) ↓",
        },
        {
          os: "اندروید (Android APK)",
          title: "فایل نصب اندروید (.apk رسمی)",
          meta: "نسخه ۱.۰.۰ · نسخه کامل (Universal) قابل نصب روی اندروید ۸ و بالاتر",
          href: "https://github.com/erfanhita/arzhiva/releases/download/v1.0.0/Arzhiva-1.0.0-universal-release.apk",
          buttonLabel: "دانلود نسخه اندروید (.apk) ↓",
        },
      ],
      sections: [
        {
          eyebrow: "هسته مشترک",
          heading: "یک کد مشترک کاتلین در ۸۳۹ فایل برای موبایل و دسکتاپ",
          body: "دوباره‌کاری منطق رمزنگاری و ایندکس برای هر سیستم‌عامل به‌سرعت باعث ناهماهنگی می‌شود. در آرژیوا تمام بخش‌های تقسیم فایل، تولید کلید، ارتباط TDLib و جستجوی محلی Room در قالب ۸۳۹ فایل کاتلین در لایه مشترک قرار گرفته‌اند و در دسکتاپ سرویس WebDAV روی 127.0.0.1:8551 درایو رمزنگاری‌شده را مستقیماً به سیستم‌عامل متصل می‌کند.",
        },
        {
          eyebrow: "مدل امنیتی",
          heading: "رمزنگاری AES-256-GCM پیش از خروج از دستگاه",
          body: "هیچ فایل یا نام اصلی فایل بدون رمزنگاری آپلود نمی‌شود. برای نمونه، یک ویدیوی ۱.۵ گیگابایتی روی دستگاه به سه تکه ۵۱۲ مگابایتی تقسیم می‌شود و تمام قطعات قبل از ارسال از طریق TDLib با الگوریتم AES-256-GCM روی دستگاه کاربر قفل می‌شوند.",
        },
        {
          eyebrow: "تست و مستندسازی",
          heading: "مستندات تصمیم معماری و تست‌های خودکار",
          body: "تمامی تصمیم‌های فنی درباره مرز تکه‌های فایل، مدیریت همزمانی و کش محلی در چهار سند ADR ثبت شده‌اند و ۱۰۰ تست خودکار در هر دو بستر اندروید و دسکتاپ صحت عملکرد را بررسی می‌کنند.",
        },
      ],
      relatedLinks: [
        { label: "تجربه توسعه کراس‌پلتفرم با کاتلین و فلاتر ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "معماری نرم‌افزار، رمزنگاری و تست ←", href: "/fa/developer/architecture-backend-ai/" },
        { label: "گزارش فنی کامل آرژیوا ←", href: "/fa/case-studies/" },
      ],
      licensingNote:
        "آرژیوا به‌صورت کامل تحت مجوز Apache 2.0 منتشر شده است. ساختار ۸۳۹ فایلی کد، ۱۰۰ تست و مستندات معماری به‌صورت آزاد در گیت‌هاب قابل بررسی هستند و نصاب‌های نسخه ۱.۰.۰ بالا در دسترس شما قرار دارند.",
      externalLinks: [
        { label: "مشاهده کد در گیت‌هاب (Apache 2.0) ↗", href: "https://github.com/erfanhita/arzhiva" },
      ],
      faq: [
        {
          q: "آیا تلگرام می‌تواند محتوا یا نام فایل‌های ذخیره شده با آرژیوا را ببیند؟",
          a: "خیر، آرژیوا پیش از ارسال هر تکه توسط TDLib تمام داده‌ها و نام فایل‌ها را روی خود دستگاه با الگوریتم AES-256-GCM رمزنگاری می‌کند.",
        },
        {
          q: "آیا آرژیوا به سرور واسط یا خرید اشتراک نیاز دارد؟",
          a: "آرژیوا بدون هیچ سرور میانجی عمل می‌کند و مستقیماً از دستگاه شما از طریق TDLib به حساب شخصی تلگرام متصل می‌شود.",
        },
        {
          q: "نسخه‌های آماده آرژیوا برای چه سیستم‌عامل‌هایی منتشر شده است؟",
          a: "در نسخه ۱.۰.۰ فایل اندروید (.apk) با امضای انتشار ارائه شده است و نصاب‌های آماده ویندوز (.msi) و لینوکس (.AppImage و .deb) در صفحه قرار دارند. یک بیلد آزمایشی و امضانشده برای مک اپل سیلیکون (.dmg) نیز در بخش ریلیزهای گیت‌هاب هست که هنوز روی دستگاه واقعی مک تست نشده است.",
        },
      ],
    },
    {
      slug: "rata-note",
      name: "رتا نوت (RATA Note)",
      brandSubtitle: "یادداشت، برنامه‌ریزی و تمرکز دوزبانه",
      inspectLabel: "مشاهده امکانات رتا نوت ←",
      archHeading: "ساختار آفلاین Hive و تقویم هوشمند در اپلیکیشن رتا نوت",
      logo: {
        src: "/images/projects/rata-logo-sm.webp",
        alt: "لوگوی اپلیکیشن رتا نوت",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/rata-note/",
      altPath: "/projects/rata-note/",
      metaTitle: "رتا نوت (RATA Note) | اپلیکیشن یادداشت و پومودورو — عرفان هیتا",
      metaDescription:
        "رتا نوت نسخه ۱.۵.۰ با فلاتر، BLoC و Hive شامل یادداشت‌های دوزبانه فارسی و انگلیسی، تقویم شمسی و میلادی، خروجی PDF و پومودورو.",
      heroTitle: "رتا نوت — یادداشت و برنامه‌ریزی دوزبانه",
      heroLead:
        "یک اپلیکیشن سریع و آفلاین با فلاتر برای کاربرانی که هم‌زمان با متن فارسی و انگلیسی کار می‌کنند؛ شامل تقویم هوشمند شمسی و میلادی، ویرایشگر پیشرفته متن، خروجی PDF و تایمر تمرکز پومودورو.",
      oneLiner:
        "اپلیکیشن منتشرشده با فلاتر (v1.5.0+10)، ذخیره‌سازی آفلاین Hive، ویرایشگر Quill و تقویم خودکار شمسی و میلادی.",
      statusLabel: "منتشرشده",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Flutter v1.5.0+10", "BLoC", "Hive", "Flutter Quill", "خروجی PDF", "دوزبانه EN / FA"],
      visualKind: "phones",
      cardPreview: {
        src: "/images/projects/rata-fa-home.webp",
        alt: "صفحه اصلی فارسی اپلیکیشن رتا نوت",
      },
      metrics: [
        { value: "v1.5.0", label: "نسخه کافه‌بازار و مایکت" },
        { value: "FA / EN", label: "دوزبانه + تقویم خودکار" },
        { value: "Hive", label: "اجرای سریع و آفلاین" },
        { value: "PDF", label: "تبدیل مستقیم یادداشت" },
      ],
      galleryNote: "اسکرین‌شات‌های واقعی گرفته‌شده از محیط کاربری فارسی و تمرکز رتا نوت",
      screenshots: [
        {
          src: "/images/projects/rata-fa-home.webp",
          alt: "نمای صفحه اصلی فارسی اپلیکیشن رتا نوت با لیست یادداشت‌ها و دسترسی سریع",
          caption: "نمای اصلی و دسته‌بندی یادداشت‌ها",
          detail: "محیط چشم‌نواز و جستجوی آنی در میان یادداشت‌ها و کارهای روزانه بدون نیاز به اینترنت.",
        },
        {
          src: "/images/projects/rata-fa-writer.webp",
          alt: "ویرایشگر متن پیشرفته رتا نوت با پشتیبانی کامل از چیدمان راست‌به‌چپ",
          caption: "حالت نویسنده و ویرایشگر Quill",
          detail: "مدیریت دقیق متن فارسی و کلمات انگلیسی داخل یک پاراگراف همراه با خروجی PDF.",
        },
        {
          src: "/images/projects/rata-fa-pomodoro.webp",
          alt: "بخش تایمر تمرکز پومودورو در اپلیکیشن رتا نوت",
          caption: "تایمر تمرکز پومودورو",
          detail: "اتصال مستقیم بازه‌های کار و استراحت به فهرست کارهای روزانه در یک صفحه یکپارچه.",
        },
      ],
      sections: [
        {
          eyebrow: "سرعت و معماری",
          heading: "مدیریت وضعیت BLoC روی دیتابیس آفلاین Hive",
          body: "رتا نوت بدون صفحه‌های ثبت‌نام وقت‌گیر و معطلی سرور اجرا می‌شود. تمام یادداشت‌ها و تاریخچه تمرکز در دیتابیس پرسرعت Hive ذخیره می‌شوند تا پیمایش و فیلتر بیش از ۵۰۰ یادداشت روی گوشی‌های میان‌رده کاملاً روان باشد.",
        },
        {
          eyebrow: "تجربه دوزبانه",
          heading: "هماهنگی دقیق تقویم شمسی، میلادی و متن دوجهته",
          body: "بسیاری از ابزارهای خارجی هنگام ترکیب جملات فارسی با اصطلاحات فنی انگلیسی دچار به‌هم‌ریختگی جهت متن می‌شوند. برای نمونه، نوشتن نام یک متغیر انگلیسی در پاراگراف فارسی در اپ‌های آماده معمولاً نقطه‌گذاری را جابه‌جا می‌کند؛ رتا نوت تراز متن را در هر بخش درست نگه می‌دارد و تقویم را مطابق زبان انتخابی به‌طور خودکار بین شمسی و میلادی تغییر می‌دهد.",
        },
      ],
      relatedLinks: [
        { label: "برنامه‌نویسی فلاتر و موبایل ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "معماری داده و مدیریت وضعیت ←", href: "/fa/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "رتا نوت یک محصول تجاری با سورس خصوصی است و هم‌اکنون در کافه‌بازار و مایکت منتشر شده است. برای حفظ حقوق محصول و زیرساخت انتشار، مخزن گیت‌هاب آن خصوصی می‌ماند و نسخه رسمی از استورها قابل دریافت است.",
      externalLinks: [
        { label: "دریافت از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/ir.hita.rata" },
        { label: "دریافت از مایکت ↗", href: "https://myket.ir/app/ir.hita.rata" },
      ],
      faq: [
        {
          q: "آیا استفاده از رتا نوت به اینترنت یا ساخت حساب کاربری نیاز دارد؟",
          a: "خیر، رتا نوت به‌صورت کاملاً آفلاین روی حافظه محلی Hive کار می‌کند و یادداشت‌ها، چک‌لیست‌ها، تایمر پومودورو و خروجی PDF بدون نیاز به ورود یا اینترنت اجرا می‌شوند.",
        },
        {
          q: "تغییر تقویم شمسی و میلادی در رتا نوت چگونه انجام می‌شود؟",
          a: "با انتخاب زبان فارسی یا انگلیسی در برنامه، تقویم و تاریخ یادداشت‌ها به‌صورت خودکار بین هجری شمسی و میلادی جابه‌جا می‌شوند.",
        },
        {
          q: "اپلیکیشن رتا نوت را از کجا می‌توان نصب کرد؟",
          a: "نسخه رسمی رتا نوت (v1.5.0+10) با شناسه ir.hita.rata از کافه‌بازار و مایکت قابل دریافت است و سورس کد آن خصوصی نگه داشته می‌شود.",
        },
      ],
    },
    {
      slug: "babri-khan",
      name: "ببری خان",
      brandSubtitle: "بازی دورهمی و حدس کلمه اندروید",
      inspectLabel: "بررسی بازی ببری خان ←",
      archHeading: "تنظیم سنسور ژیروسکوپ، صدای بدون تاخیر و بیلدهای مارکت در ببری خان",
      logo: {
        src: "/images/projects/babrikhan-logo-sm.webp",
        alt: "لوگوی بازی ببری خان",
      },
      pillar: "dev",
      pillarHref: "/fa/developer/",
      backPillarLabel: "بازگشت به بخش برنامه‌نویسی",
      path: "/fa/projects/babri-khan/",
      altPath: "/projects/babri-khan/",
      metaTitle: "بازی دورهمی و حدس کلمه ببری خان | بازی اندروید — عرفان هیتا",
      metaDescription:
        "ببری خان نسخه ۱.۲.۰ با کاتلین نیتیو و Jetpack Compose؛ بازی فکری گروهی و دورهمی با سنسور ژیروسکوپ و صدای سریع روی بازار و مایکت.",
      heroTitle: "ببری خان — بازی دورهمی و حدس کلمه اندروید",
      heroLead:
        "یک بازی گروهی و پرهیجان با کاتلین نیتیو و Jetpack Compose. گوشی روی پیشانی قرار می‌گیرد و سنسور حرکتی ژیروسکوپ به همراه افکت‌های صوتی بدون تاخیر AudioTrack، پاسخ درست و رد کردن کارت را در لحظه ثبت می‌کنند.",
      oneLiner:
        "بازی اندرویدی منتشرشده با کاتلین و Jetpack Compose (v1.2.0) با بیش از ۷۰ بسته موضوعی، کنترل ژیروسکوپی و صدای بدون تاخیر.",
      statusLabel: "منتشرشده",
      statusTone: "rel",
      sourceLabel: "کد اختصاصی (Closed)",
      sourceTone: "priv",
      stack: ["Kotlin نیتیو", "Jetpack Compose v1.2.0", "سنسور ژیروسکوپ", "AudioTrack", "بیلدهای بازار و مایکت"],
      visualKind: "banner",
      heroBanner: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "بنر معرفی بازی ببری خان: گوشی رو بذار روی پیشونیت، دوستات سرنخ میدن، تو حدس بزن",
      },
      cardPreview: {
        src: "/images/projects/babrikhan-hero-banner.webp",
        alt: "تصویر معرفی بازی ببری خان در بازار و مایکت",
      },
      metrics: [
        { value: "v1.2.0", label: "نسخه منتشرشده" },
        { value: "۷۰+", label: "بسته موضوعی کلمات" },
        { value: "ژیروسکوپ", label: "تشخیص حرکت گوشی" },
        { value: "۲ استور", label: "کافه‌بازار و مایکت" },
      ],
      galleryNote: "اسکرین‌شات‌های رسمی کافه‌بازار و مایکت از نسخه ۱.۲.۰ بازی ببری خان",
      screenshots: [
        {
          src: "/images/projects/babrikhan-categories.webp",
          alt: "صفحه دسته‌بندی موضوعات و بسته‌های کلمات ببری خان",
          caption: "بیش از ۷۰ دسته‌بندی موضوعی",
          detail: "بسته‌های متنوع فیلم، غذاهای ایرانی، دانستنی‌ها و کلمات اختصاصی برای هر جمع.",
        },
        {
          src: "/images/projects/babrikhan-forehead.webp",
          alt: "حالت قرارگیری گوشی روی پیشانی در دورهمی ببری خان",
          caption: "بازی جمعی روی پیشانی",
          detail: "نمایش درشت و پرکنتراست کارت کلمه برای خوانایی راحت از سمت هم‌تیمی‌ها.",
        },
        {
          src: "/images/projects/babrikhan-gameplay-new.webp",
          alt: "گیم‌پلی افقی بازی ببری خان و تشخیص حرکت گوشی با ژیروسکوپ",
          caption: "امتیازگیری سریع با چرخش گوشی",
          detail: "تشخیص فوری زاویه پیشانی با سنسور ژیروسکوپ همراه با افکت صوتی بدون تاخیر AudioTrack.",
        },
        {
          src: "/images/projects/babrikhan-custom.webp",
          alt: "تنظیمات شخصی‌سازی زمان دورها و سطح دشواری کلمات در ببری خان",
          caption: "شخصی‌سازی قوانین مسابقه",
          detail: "انتخاب زمان هر دست، درجه سختی و ترکیب موضوعات قبل از شروع رقابت.",
        },
        {
          src: "/images/projects/babrikhan-results.webp",
          alt: "جدول نتایج و مرور کلمات درست و ردشده در پایان بازی ببری خان",
          caption: "کارنامه و جدول امتیازات",
          detail: "مرور کامل کلمات حدس‌زده‌شده و ردشده در پایان هر دست برای شمارش دقیق امتیاز تیم‌ها.",
        },
      ],
      sections: [
        {
          eyebrow: "سنسور و صدا",
          heading: "واکنش آنی با ژیروسکوپ و موتور صوتی AudioTrack",
          body: "پخش‌کننده‌های صوتی استاندارد در ریتم تند بازی‌های جمعی دچار تاخیر می‌شوند. در ببری خان جریان صوتی مستقیم از مسیر بدون تاخیر AudioTrack عبور داده شده و آستانه‌های حرکتی ژیروسکوپ طوری کالیبره شده‌اند که تکان‌های اتفاقی دست خطای امتیاز ایجاد نکنند.",
        },
        {
          eyebrow: "مدیریت انتشار",
          heading: "تفکیک نسخه (Multi-Flavor) برای کافه‌بازار و مایکت",
          body: "پیکربندی بیلدهای جداگانه در Gradle باعث شده اتصال پرداخت و بررسی نسخه هر مارکت بدون شلوغ شدن کدهای اصلی بازی مدیریت شود.",
        },
      ],
      relatedLinks: [
        { label: "مهندسی کاتلین نیتیو و فلاتر ←", href: "/fa/developer/flutter-cross-platform/" },
        { label: "اصول معماری نرم‌افزار ←", href: "/fa/developer/architecture-backend-ai/" },
      ],
      licensingNote:
        "ببری خان یک محصول تجاری با سورس بسته است و روی کافه‌بازار و مایکت عرضه می‌شود. سورس آن در گیت‌هاب عمومی نمی‌شود و نسخه اصلی مستقیماً از کافه‌بازار و مایکت قابل نصب است.",
      externalLinks: [
        { label: "نصب از کافه‌بازار ↗", href: "https://cafebazaar.ir/app/com.babrikhan.app.bazaar" },
        { label: "نصب از مایکت ↗", href: "https://myket.ir/app/com.babrikhan.app.myket" },
      ],
      faq: [
        {
          q: "آیا بازی ببری خان بدون اینترنت و در جمع اجرا می‌شود؟",
          a: "بله، این بازی فکری گروهی و دورهمی با بیش از ۷۰ دسته‌بندی موضوعی، تایمر دورها، تشخیص ژیروسکوپ و جدول امتیاز به‌صورت کاملاً آفلاین روی یک گوشی اندرویدی اجرا می‌شود.",
        },
        {
          q: "چرا ببری خان به‌جای موتور بازی‌سازی سنگین با Jetpack Compose نوشته شده است؟",
          a: "بازی‌های حدس کلمه به خوانایی بالای تایپوگرافی فارسی، حجم کم فایل نصب و واکنش سریع صوتی نیاز دارند؛ ترکیب کاتلین نیتیو و AudioTrack دقیقا همین سرعت را بدون مصرف اضافی باتری فراهم می‌کند.",
        },
        {
          q: "ببری خان را از کدام مارکت‌ها می‌توان دانلود کرد؟",
          a: "نسخه رسمی ۱.۲.۰ ببری خان به‌صورت جداگانه برای کافه‌بازار و مایکت منتشر شده و مخزن سورس آن خصوصی است.",
        },
      ],
    },
  ],
};

export const PILLAR_PAGES_CLEAN: Record<Lang, Record<Pillar, PillarPageData>> = {
  en: {
    seo: {
      pillar: "seo",
      metaTitle: "Technical SEO Specialist & Architecture — Erfan Hita",
      metaDescription:
        "Technical SEO audits, 21-field multi-level site architecture, crawling automation, and SerpTect engineering by Erfan Hita.",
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
          title: "21-Field Website Architecture",
          href: "/seo/website-architecture/",
          ctaLabel: "Explore 21-Field Blueprint →",
          summary:
            "Design multi-level parent/child hierarchies backed by real SERP evidence and search intent separation—protecting historical link equity on existing URLs.",
          tags: ["21-Field Mapping", "Cannibalization Check", "KEEP / MERGE / SPLIT", "Hreflang"],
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
          q: "Why does your website architecture method require 21 fields per page?",
          a: "A flat keyword sheet cannot prevent overlapping pages. Using 21 structured fields forces each URL to document its parent page, search intent, live SERP evidence, legacy equity, and priority before development starts.",
        },
        {
          q: "Do you rewrite or delete existing URLs on established sites?",
          a: "No URL is deleted or merged blindly. Legacy pages first go through Search Console, backlink, and revenue checks so working pages receive KEEP or OPTIMIZE actions while true duplicates receive clean 301 redirects.",
        },
      ],
    },
    dev: {
      pillar: "dev",
      metaTitle: "Software Engineer | Kotlin Multiplatform & Flutter — Erfan Hita",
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
        "Open-source systems like ARZHIVA publish 839 Kotlin source files, 100 unit tests, and 4 architecture decision records under Apache 2.0. Store releases like RATA Note and Babri Khan provide direct Bazaar and Myket links while keeping private product code protected.",
      bottomCta: { label: "Inspect SerpTect Web Workspace →", href: "/projects/serptect/" },
      otherPillarCta: { label: "Switch to SEO Architecture", href: "/seo/" },
      faq: [
        {
          q: "When do you choose Kotlin Multiplatform over Flutter?",
          a: "Kotlin Multiplatform works best when an app shares complex cryptographic, file I/O, or native TDLib logic across Android and desktop OS targets (like ARZHIVA across 4 OSes), while Flutter fits mobile-first UI speed (like RATA Note).",
        },
        {
          q: "Which of your software projects are open source vs closed source?",
          a: "ARZHIVA and the sanitized core engine of SerpTect are open source under Apache 2.0 on GitHub, whereas commercial store apps RATA Note (v1.5.0+10) and Babri Khan (v1.2.0) stay private to protect store infrastructure.",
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
      metaTitle: "متخصص سئو و مشاور سئو | سئو داخلی و معماری سایت — عرفان هیتا",
      metaDescription:
        "مشاوره و ممیزی فنی سئو، سئو داخلی (On-Page)، معماری ۲۱ ستونی سایت و سیستم اتوماسیون سئو سرپتکت اثر عرفان هیتا.",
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
          title: "معماری ۲۱ ستونی وب‌سایت",
          href: "/fa/seo/website-architecture/",
          ctaLabel: "بررسی معماری ۲۱ ستونی سایت ←",
          summary:
            "چیدمان چندلایه صفحات بر اساس شواهد واقعی SERP و تفکیک قصد کاربر، همراه با حفظ اعتبار لینک‌ها و ترافیک صفحات قدیمی.",
          tags: ["معماری ۲۱ ستونی", "کنترل کنیبالیزیشن", "حفظ یا ادغام URL", "Hreflang"],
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
        "در تمام گزارش‌ها، میان داده‌های واقعی Google Search Console و فرضیه‌های تحلیلی مرز روشن می‌گذارم و پیش از حذف، ادغام یا ریدایرکت هر صفحه قدیمی، تمام ارزش بک‌لینک و ترافیک آن را بررسی می‌کنم.",
      bottomCta: { label: "گزارش کار و نمونه‌کار ←", href: "/fa/case-studies/" },
      otherPillarCta: { label: "ورود به بخش برنامه‌نویسی", href: "/fa/developer/" },
      faq: [
        {
          q: "در ممیزی سئو تکنیکال دقیقاً چه مواردی روی سایت بررسی می‌شود؟",
          a: "کد HTML اولیه (View Source) در کنار خروجی رندرشده مرورگر، زنجیره‌های ریدایرکت ۳۰۱/۳۰۲، تگ‌های کنونیکال و hreflang، وضعیت ایندکس‌پذیری، سرعت پاسخ سرور و ساختار اسکیما بررسی و با راه‌حل دقیق مستند می‌شوند.",
        },
        {
          q: "چرا در معماری سایت به جای جدول ساده کلمات کلیدی از استاندارد ۲۱ ستونی استفاده می‌کنید؟",
          a: "یک جدول ساده مشخص نمی‌کند کدام صفحه مالک اصلی یک عبارت است و چه صفحه‌هایی نباید ساخته شوند؛ مدل ۲۱ ستونی شواهد SERP، والد و فرزند، قصد کاربر و اعتبار آدرس‌های قبلی را پیش از اجرا قفل می‌کند.",
        },
        {
          q: "آیا هنگام طراحی معماری جدید، آدرس‌های قدیمی سایت حذف می‌شوند؟",
          a: "خیر، هیچ URL قدیمی بدون بررسی کلیک، ایمپرشن، بک‌لینک و درآمد در سرچ کنسول تغییر داده یا حذف نمی‌شود؛ صفحات سالم با برچسب KEEP حفظ می‌شوند و فقط صفحات تکراری با ۳۰۱ تمیز ادغام می‌گردند.",
        },
      ],
    },
    dev: {
      pillar: "dev",
      metaTitle: "توسعه‌دهنده نرم‌افزار | طراحی اپلیکیشن و کاتلین — عرفان هیتا",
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
        "پروژه‌های منبع‌باز مثل آرژیوا با ۸۳۹ فایل کاتلین، ۱۰۰ تست و ۴ سند معماری زیر مجوز Apache 2.0 در گیت‌هاب قرار دارند. در محصولات تجاری مثل رتا نوت و ببری خان، رابط کاربری واقعی را می‌بینید و مستقیماً به کافه‌بازار و مایکت هدایت می‌شوید.",
      bottomCta: { label: "بررسی رابط وب سرپتکت ←", href: "/fa/projects/serptect/" },
      otherPillarCta: { label: "ورود به بخش سئو", href: "/fa/seo/" },
      faq: [
        {
          q: "در پروژه‌های واقعی چه زمانی سراغ Kotlin Multiplatform می‌روید و چه زمانی فلاتر؟",
          a: "وقتی محصولی مثل آرژیوا نیاز به اشتراک‌گذاری منطق رمزنگاری، کار با فایل یا TDLib هم‌زمان روی اندروید و سه سیستم‌عامل دسکتاپ دارد، KMP انتخاب دقیق‌تری است؛ برای اپلیکیشن‌های موبایلی سریع و دوزبانه مثل رتا نوت، فلاتر سرعت ساخت بالاتری می‌دهد.",
        },
        {
          q: "کدام پروژه‌های شما منبع‌باز هستند و کدام‌ها سورس بسته دارند؟",
          a: "آرژیوا و موتور پاک‌سازی‌شده سرپتکت تحت لایسنس Apache 2.0 در گیت‌هاب عمومی منتشر شده‌اند؛ اپلیکیشن‌های تجاری رتا نوت (v1.5.0+10) و ببری خان (v1.2.0) به دلیل زیرساخت فروش و مارکت‌ها سورس خصوصی دارند.",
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
      metaTitle: "Technical SEO Audit | View Source & Crawl — Erfan Hita",
      metaDescription:
        "Deep technical SEO audits comparing View Source vs rendered DOM, fixing redirect chains, crawl waste, canonicals, and schema markup.",
      path: "/seo/technical-audit/",
      altPath: "/fa/seo/technical-audit/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Technical SEO Audit",
      eyebrow: "Technical SEO · Crawl & Indexing",
      h1: "Find what blocks search engines between server response and rendered DOM.",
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
        "Every technical audit workflow runs deterministically inside SerpTect across 316 automated checks, pairing Scrapy crawl graphs with clean SQLite diffing.",
      relatedPrimary: { label: "Inspect SerpTect Engine →", href: "/projects/serptect/" },
      relatedLinks: [
        { label: "21-Field Website Architecture →", href: "/seo/website-architecture/" },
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
          a: "SerpTect crawls small 34-page sites like erfanhita.com in under 3 seconds and scales to multi-thousand URL sites via async Scrapy workers paired with SQLite WAL tracking.",
        },
        {
          q: "Will changing redirects hurt pages that already rank?",
          a: "No, working URLs with existing traffic or backlinks are preserved cleanly while multi-hop chains are flattened to single-step 301 rules pointing directly to the matching canonical URL.",
        },
      ],
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "Website Architecture SEO & 21-Field URL Mapping — Erfan Hita",
      metaDescription:
        "Multi-level parent/child website architecture, search intent separation, cannibalization prevention, and bilingual hreflang structure.",
      path: "/seo/website-architecture/",
      altPath: "/fa/seo/website-architecture/",
      parentHref: "/seo/",
      parentLabel: "SEO",
      crumb: "Website Architecture",
      eyebrow: "Website Architecture · 21-Field Method",
      h1: "Multi-level URL hierarchies backed by SERP evidence.",
      lead: "Good site architecture solves two problems simultaneously: visitors immediately understand where they sit inside the hierarchy, and search engines never hesitate over which overlapping page should rank for a commercial query.",
      primaryCta: { label: "See 21-Field Mapping in SerpTect →", href: "/projects/serptect/" },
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
          body: "Bilingual websites need independent native keyword targeting per language instead of literal translations. For example, on erfanhita.com, all 17 English pages and 17 Persian /fa/ pages trace back to a unified 21-field matrix with zero broken hreflang references and zero automatic IP redirects.",
          tags: ["34-Page Blueprint", "Native Keyword Mapping", "Trailing Slash Hygiene"],
        },
      ],
      deliverablesHeading: "Outputs inside every 21-field architecture pack",
      deliverables: [
        "Complete 21-field URL specification CSV, JSON, and workbook across 3+ levels",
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
          a: "No, search demand and user phrasing differ across languages, so Persian /fa/ pages target real Persian queries verified via SEO Signal while English pages target global technical phrasing.",
        },
        {
          q: "How does a 21-field map prevent keyword cannibalization?",
          a: "Each row assigns exactly one primary keyword and search intent owner to one URL while checking parent, child, and sibling pages for overlap prior to publishing.",
        },
      ],
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "SEO Automation with Python, FastAPI & Playwright — Erfan Hita",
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
          heading: "91-Route Local Workspace",
          body: "SerpTect turns scattered command-line scripts into a structured visual workflow across 226 Python modules and 91 API routes, backed by strict per-tenant SQLite WAL isolation and 316 passing automated pytest checks.",
          tags: ["Tenant Isolation", "316 Tests", "MCP Integration"],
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
        "Structured .xlsx, .docx, and CSV brief exporters aligned with 21-field trees",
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
          a: "Large multi-thousand-row Search Console variant merging, pre-deploy broken-link and noindex regression tests, redirect chain verification, and 21-field cannibalization linting benefit far more than generic copy generators.",
        },
        {
          q: "Does SerpTect replace Google Search Console or analytics tools?",
          a: "No, SerpTect ingests real Google Search Console telemetry and pairs it with HTML crawl snapshots so analysis relies on verified first-party numbers.",
        },
        {
          q: "Are the 316 tests run against production client databases?",
          a: "No, dedicated test isolation guards block test suites from ever touching production tenant SQLite files and run deterministically on temporary fixtures.",
        },
      ],
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "Flutter & Kotlin Multiplatform Engineering — Erfan Hita",
      metaDescription:
        "Cross-platform Flutter apps, Kotlin Multiplatform desktop and mobile builds, Jetpack Compose UI, and shipped store releases.",
      path: "/developer/flutter-cross-platform/",
      altPath: "/fa/developer/flutter-cross-platform/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Flutter & Cross-Platform",
      eyebrow: "Mobile & Desktop · Shipped Builds",
      h1: "Apps designed for smooth gesture feel and offline trust.",
      lead: "Shared codebases only help users when they feel crisp on every device. Whether shipping Kotlin Multiplatform desktop/Android tools or native Jetpack Compose and Flutter applications, attention stays on responsive UI timing, local storage reliability, and true bilingual RTL/LTR craft.",
      primaryCta: { label: "See RATA Note Features →", href: "/projects/rata-note/" },
      secondaryCta: { label: "View Babri Khan Modes →", href: "/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "01 · Shipped Product",
          heading: "Flutter + BLoC + Hive Offline Precision",
          body: "RATA Note (v1.5.0+10 on Cafe Bazaar and Myket) opens straight into local Hive storage with zero mandatory account setup. Predictable BLoC state streams keep filtering across 500+ notes, Pomodoro timers, rich Quill editing, and instant PDF generation responsive on mid-tier Android phones.",
          tags: ["Flutter v1.5.0+10", "BLoC", "Hive", "Jalali / Gregorian"],
        },
        {
          eyebrow: "02 · Native & Multiplatform Craft",
          heading: "Kotlin Multiplatform & Jetpack Compose",
          body: "Across 839 Kotlin files in ARZHIVA, shared Compose Multiplatform screens run smoothly across Android, Windows, Linux, and macOS while keeping native file pickers clean. Meanwhile, Babri Khan (v1.2.0) uses pure Jetpack Compose alongside IMU gyroscope thresholds and low-latency AudioTrack SFX.",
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
      relatedBody: "Audit the 839-file Kotlin Multiplatform repository, 4 ADRs, and v1.0.0 desktop/mobile installers on the ARZHIVA page.",
      relatedPrimary: { label: "Explore ARZHIVA Vault →", href: "/projects/arzhiva/" },
      relatedLinks: [
        { label: "Modular Architecture & Encryption →", href: "/developer/architecture-backend-ai/" },
        { label: "ARZHIVA Case Study →", href: "/case-studies/" },
      ],
      backLabel: "Back to Developer Pillar",
      faq: [
        {
          q: "Do your cross-platform apps work cleanly without an active internet connection?",
          a: "Yes, RATA Note runs completely offline using Hive boxes and Babri Khan stores all 70+ game decks locally, while ARZHIVA maintains its local Room file index offline and syncs encrypted chunks when connected.",
        },
        {
          q: "Can a single Kotlin Multiplatform project really ship desktop installers too?",
          a: "Yes, ARZHIVA compiles Android (.apk), Windows (.msi), Linux (.AppImage and .deb), and a CI-built Apple Silicon macOS (.dmg) package from one 839-file Kotlin codebase sharing Compose Multiplatform UI and business logic (macOS remains untested on real Mac hardware).",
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
      metaTitle: "Software Architecture, Encryption & Tooling — Erfan Hita",
      metaDescription:
        "Modular software boundaries, client-side AES-256-GCM encryption, Python FastAPI systems, and automated test suites by Erfan Hita.",
      path: "/developer/architecture-backend-ai/",
      altPath: "/fa/developer/architecture-backend-ai/",
      parentHref: "/developer/",
      parentLabel: "Developer",
      crumb: "Architecture & Backend",
      eyebrow: "Architecture · Core Systems",
      h1: "Clear module boundaries and verifiable state.",
      lead: "Good software architecture allows transport layers, storage engines, or UI toolkits to evolve without fracturing core logic. Key architectural tradeoffs live inside written ADRs and prove their contracts through deterministic unit and integration suites.",
      primaryCta: { label: "Explore ARZHIVA Vault →", href: "/projects/arzhiva/" },
      secondaryCta: { label: "Inspect SerpTect Engine →", href: "/projects/serptect/" },
      blocks: [
        {
          eyebrow: "01 · Data & Crypto",
          heading: "Client-Side Encryption & Deterministic Local Indexes",
          body: "ARZHIVA isolates chunk splitting, key derivation, TDLib transport, local Room queries, and desktop WebDAV mounting (127.0.0.1:8551) behind strict Kotlin Multiplatform boundaries covered by 100 unit tests. For example, changing the remote storage provider touches only the transport adapter while AES-256-GCM encryption and UI indexing stay untouched.",
          tags: ["AES-256-GCM", "4 ADRs", "Room DB", "WebDAV"],
        },
        {
          eyebrow: "02 · Python Control Planes",
          heading: "FastAPI Backends & Automated Verification",
          body: "SerpTect organizes 226 Python modules and 91 FastAPI routes around repository-level SQLite WAL connections per tenant, verified by 316 passing pytest checks. Isolating each client tenant inside its own database eliminates lock contention and prevents cross-project contamination.",
          tags: ["FastAPI", "SQLite", "316 Tests", "CI/CD Gates"],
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
        "Strict SQLite WAL per-tenant isolation and repository layer separation",
        "Automated pytest (316) and Gradle unit test suites (100) guarding regressions",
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
          q: "Why does SerpTect use SQLite WAL per tenant instead of a single shared database?",
          a: "Giving each website its own isolated tenant SQLite file prevents write-lock bottlenecks during async Scrapy crawls and makes backup, deletion, and portability clean.",
        },
        {
          q: "What verifies behavior before releases are published?",
          a: "ARZHIVA validates its core modules with 100 unit tests across 4 suites, SerpTect runs 316 pytest checks, and web builds verify static HTML routes and Playwright viewports automatically.",
        },
      ],
    },
  },
  fa: {
    "technical-audit": {
      key: "technical-audit",
      pillar: "seo",
      metaTitle: "سئو تکنیکال و آنالیز سئو | چک‌لیست سئو فنی — عرفان هیتا",
      metaDescription:
        "تحلیل عمیق سورس خام و DOM رندرشده، اصلاح زنجیره ریدایرکت‌ها، بهینه‌سازی بودجه کرال و پیاده‌سازی اسکیما توسط عرفان هیتا.",
      path: "/fa/seo/technical-audit/",
      altPath: "/seo/technical-audit/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "سئو تکنیکال",
      eyebrow: "سئو تکنیکال · کرال و ایندکس",
      h1: "کشف دقیق موانع بین پاسخ سرور و صفحه رندرشده.",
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
      relatedBody: "تمامی چک‌لیست‌های ممیزی فنی درون محیط کنترل‌شده سرپتکت به همراه ۳۱۶ تست خودکار و گزارش تغییرات ذخیره و پایش می‌شوند.",
      relatedPrimary: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      relatedLinks: [
        { label: "معماری ۲۱ ستونی سایت ←", href: "/fa/seo/website-architecture/" },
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
          a: "خیر، تمام صفحات دارای ورودی و بک‌لینک معتبر دست‌نخورده می‌مانند و فقط زنجیره‌های چندمرحله‌ای به یک ریدایرکت ۳۰۱ مستقیم به آدرس canonical تبدیل می‌شوند.",
        },
      ],
    },
    "website-architecture": {
      key: "website-architecture",
      pillar: "seo",
      metaTitle: "تحقیق کلمات کلیدی و معماری سایت | کیورد ریسرچ — عرفان هیتا",
      metaDescription:
        "تحقیق کلمات کلیدی و طراحی معماری چندسطحی سایت، جلوگیری از کنیبالیزیشن و حفظ اعتبار آدرس‌های قدیمی اثر عرفان هیتا.",
      path: "/fa/seo/website-architecture/",
      altPath: "/seo/website-architecture/",
      parentHref: "/fa/seo/",
      parentLabel: "سئو",
      crumb: "معماری سایت",
      eyebrow: "معماری سایت · استاندارد ۲۱ ستونی",
      h1: "ساختار چندسطحی URL بر اساس شواهد واقعی گوگل.",
      lead: "معماری درست هم مسیر کاربر را کوتاه و روشن می‌کند و هم مانع سردرگمی موتور جستجو بین دو صفحه مشابه می‌شود.",
      primaryCta: { label: "بررسی نقشه ۲۱ ستونی در سرپتکت ←", href: "/fa/projects/serptect/" },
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
      deliverablesHeading: "خروجی استاندارد معماری ۲۱ ستونی سایت",
      deliverables: [
        "فایل کامل ۲۱ ستونی صفحات در قالب CSV، JSON و اکسل تا سطوح عمیق Parent/Child",
        "مستندسازی URL و عنوان رقبای گوگل (SERP Evidence) برای هر تصمیم",
        "تعیین تکلیف قطعی آدرس‌های قدیمی (حفظ، بهبود، ادغام یا ۳۰۱ هدفمند)",
        "عنوان‌های دو بخشی سئو زیر سقف پیکسلی همراه با بریف صفحه هدف",
      ],
      relatedEyebrow: "نمونه زنده",
      relatedTitle: "همین وب‌سایت با نقشه ۳۴ صفحه‌ای",
      relatedBody: "ساختار ۳۴ صفحه‌ای این وب‌سایت نیز دقیقاً طبق جدول ۲۱ ستونی، کنترل کنیبالیزیشن و بررسی‌های کرال سرپتکت پیاده‌سازی شده است.",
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
          a: "خیر، رفتار جستجوی کاربران فارسی و انگلیسی متفاوت است؛ صفحات /fa/ بر اساس داده‌های SEO Signal بهینه‌سازی می‌شوند و نسخه انگلیسی ساختار بومی خود را دنبال می‌کند.",
        },
        {
          q: "نقشه ۲۱ ستونی چطور از کنیبالیزیشن جلوگیری می‌کند؟",
          a: "برای هر صفحه فقط یک کلمه کلیدی اصلی، یک قصد جستجو و مرز مشخص نسبت به صفحه والد و صفحات هم‌رده تعریف می‌شود و پیش از اجرا تداخل آن‌ها بررسی می‌گردد.",
        },
      ],
    },
    automation: {
      key: "automation",
      pillar: "seo",
      metaTitle: "ابزار سئو و اتوماسیون سئو | سیستم‌های پایتونی — عرفان هیتا",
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
          heading: "۹۱ مسیر عملیاتی در یک پنل محلی",
          body: "سرپتکت اسکریپت‌های پراکنده را در قالب ۲۲۶ ماژول پایتون، رابط وب دوزبانه و ۳۱۶ تست خودکار با دیتابیس‌های کاملاً مجزای SQLite به هم متصل می‌کند.",
          tags: ["۳۱۶ تست", "تفکیک پروژه", "MCP"],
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
      relatedBody: "تصاویر واقعی محیط کار فارسی و انگلیسی و جزئیات ۲۲۶ ماژول سرپتکت را در صفحه محصول ببینید.",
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
          a: "ادغام کوئری‌های سرچ کنسول در مقیاس بالا، تست سلامت متا و لینک‌ها پس از هر آپدیت سایت، کشف ریدایرکت‌های چندمرحله‌ای و بررسی ۲۱ ستونی معماری بیشترین سود را از اسکریپت‌های پایتونی می‌برند.",
        },
        {
          q: "آیا سرپتکت جایگزین سرچ کنسول گوگل می‌شود؟",
          a: "خیر، سرپتکت داده‌های واقعی Google Search Console را می‌خواند و کنار نتایج کرال زنده سایت می‌گذارد تا تحلیل دقیق‌تری شکل بگیرد.",
        },
        {
          q: "آیا تست‌های خودکار به داده‌های واقعی پروژه‌ها آسیب می‌زنند؟",
          a: "خیر، مکانیزم ایزولاسیون دیتابیس اجازه نمی‌دهد اسکریپت‌های تست روی فایل‌های اصلی پروژه‌ها اجرا شوند و همیشه روی داده‌های آزمایشی ایزوله تست می‌شوند.",
        },
      ],
    },
    "flutter-cross-platform": {
      key: "flutter-cross-platform",
      pillar: "dev",
      metaTitle: "برنامه‌نویسی فلاتر و اندروید | اپلیکیشن موبایل — عرفان هیتا",
      metaDescription:
        "توسعه اپلیکیشن‌های فلاتر با BLoC و Hive، نرم‌افزارهای کاتلین مالتی‌پلتفرم و بازی‌های اندرویدی با Jetpack Compose.",
      path: "/fa/developer/flutter-cross-platform/",
      altPath: "/developer/flutter-cross-platform/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "برنامه‌نویسی فلاتر",
      eyebrow: "موبایل و دسکتاپ · محصولات واقعی",
      h1: "اپلیکیشن‌هایی برای کار روان، آفلاین و تجربه دقیق فارسی.",
      lead: "کد مشترک زمانی ارزش دارد که کاربر روی گوشی و دسکتاپ هیچ افت سرعتی حس نکند. از فلاتر و Jetpack Compose تا Kotlin Multiplatform، تمرکز من روی حس تایپ، ذخیره‌سازی سریع و طراحی بومی دوزبانه است.",
      primaryCta: { label: "مشاهده امکانات رتا نوت ←", href: "/fa/projects/rata-note/" },
      secondaryCta: { label: "بررسی بازی ببری خان ←", href: "/fa/projects/babri-khan/" },
      blocks: [
        {
          eyebrow: "۰۱ · محصول منتشرشده",
          heading: "فلاتر، BLoC و سرعت آفلاین Hive",
          body: "رتا نوت (نسخه v1.5.0+10 در کافه‌بازار و مایکت) بدون نیاز به اینترنت و ثبت‌نام باز می‌شود و ویرایشگر پیشرفته متن را با تقویم شمسی و میلادی ترکیب می‌کند. پیمایش و جستجو میان بیش از ۵۰۰ یادداشت با ذخیره‌سازی محلی Hive و جریان‌های BLoC روی گوشی‌های میان‌رده کاملاً روان اجرا می‌شود.",
          tags: ["Flutter v1.5.0+10", "BLoC", "Hive", "تقویم شمسی"],
        },
        {
          eyebrow: "۰۲ · نیتیو و کراس‌پلتفرم",
          heading: "کاتلین مالتی‌پلتفرم و Jetpack Compose",
          body: "در آرژیوا ۸۳۹ فایل کاتلین با Compose Multiplatform هم روی اندروید و هم روی ویندوز، لینوکس و مک اجرا می‌شود. در بازی ببری خان (نسخه v1.2.0) نیز رابط نیتیو Jetpack Compose با تشخیص زاویه ژیروسکوپ و موتور صوتی بدون تاخیر AudioTrack ترکیب شده است.",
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
      relatedBody: "ساختار کامل کاتلین مالتی‌پلتفرم، ۴ سند تصمیم معماری و فایل‌های نصب مستقیم نسخه ۱.۰.۰ را در صفحه آرژیوا ببینید.",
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
          a: "بله، رتا نوت و ببری خان کاملاً آفلاین هستند و آرژیوا نیز جستجو و فهرست محلی خود را با Room بدون نیاز به اتصال دائم نگهداری می‌کند.",
        },
        {
          q: "آیا یک پروژه Kotlin Multiplatform می‌تواند خروجی دسکتاپ استاندارد هم بدهد؟",
          a: "بله، پروژه آرژیوا از یک کد مشترک ۸۳۹ فایلی خروجی اندروید (.apk)، ویندوز (.msi)، لینوکس (.AppImage و .deb) و یک بیلد آزمایشی مک اپل سیلیکون (.dmg) در CI تولید می‌کند (نسخه مک هنوز روی سخت‌افزار واقعی تست نشده است).",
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
      metaTitle: "معماری نرم‌افزار | بک‌اند، رمزنگاری و تست — عرفان هیتا",
      metaDescription:
        "اصول مهندسی و معماری نرم‌افزار، طراحی دیتابیس، رمزنگاری AES-256-GCM، سرویس‌های FastAPI، مدیریت سرور لینوکس و تست خودکار اثر عرفان هیتا.",
      path: "/fa/developer/architecture-backend-ai/",
      altPath: "/developer/architecture-backend-ai/",
      parentHref: "/fa/developer/",
      parentLabel: "برنامه‌نویسی",
      crumb: "معماری نرم‌افزار",
      eyebrow: "معماری · هسته سیستم",
      h1: "مرزبندی شفاف ماژول‌ها و پایداری قابل‌آزمون.",
      lead: "معماری خوب اجازه می‌دهد لایه شبکه یا ذخیره‌سازی تغییر کند بی‌آنکه هسته برنامه آسیب ببیند. تصمیم‌های کلیدی را مستند می‌کنم و رفتار کد را با تست واحد تایید می‌کنم.",
      primaryCta: { label: "بررسی مخزن و دانلود آرژیوا ←", href: "/fa/projects/arzhiva/" },
      secondaryCta: { label: "بررسی سیستم سرپتکت ←", href: "/fa/projects/serptect/" },
      blocks: [
        {
          eyebrow: "۰۱ · داده و امنیت",
          heading: "رمزنگاری سمت کاربر و ایندکس محلی",
          body: "آرژیوا بخش رمزنگاری قطعات فایل، ارتباط TDLib، دیتابیس Room و سرویس WebDAV محلی (127.0.0.1:8551) را با مرزهای مشخص و ۱۰۰ تست خودکار جدا کرده است. اگر در آینده بستر انتقال تغییر کند، لایه رمزنگاری AES-256-GCM و ساختار ایندکس محلی هیچ نیازی به بازنویسی ندارند.",
          tags: ["AES-256-GCM", "۴ سند ADR", "Room DB", "WebDAV"],
        },
        {
          eyebrow: "۰۲ · بک‌اند پایتون",
          heading: "پلتفرم FastAPI و پایپ‌لاین تست",
          body: "سرپتکت با ۲۲۶ ماژول پایتون، ۹۱ مسیر وب و ۳۱۶ تست خودکار ساختار پروژه‌های فنی را پایدار نگه می‌دارد و داده‌های هر وب‌سایت را در دیتابیس SQLite WAL اختصاصی خود ایزوله می‌کند.",
          tags: ["FastAPI", "SQLite WAL", "۳۱۶ تست", "تست خودکار"],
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
        "تفکیک لایه Repository و ایزولاسیون دیتابیس هر پروژه در حالت WAL",
        "پشتوانه ۳۱۶ تست پایتون و ۱۰۰ تست کاتلین پیش از ارائه هر نسخه",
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
          a: "ایزوله کردن هر پروژه در فایل SQLite WAL اختصاصی مانع تداخل نوشتن هنگام کرال‌های هم‌زمان می‌شود و پشتیبان‌گیری یا جابه‌جایی آن را ساده می‌کند.",
        },
        {
          q: "صحت عملکرد سیستم‌ها پیش از انتشار چطور تست می‌شود؟",
          a: "در آرژیوا ۱۰۰ تست کاتلین در ۴ مجموعه و در سرپتکت ۳۱۶ تست خودکار pytest پیش از انتشار روی کد اجرا می‌شوند.",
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
    metaTitle: "Technical SEO & Software Case Studies — Erfan Hita",
    metaDescription:
      "Documented engineering and SEO case studies from erfanhita.com: brand SERP audit, 34-page bilingual crawl diff logs, SerpTect & ARZHIVA builds.",
    h1: "Documented Engineering & SEO Case Studies",
    lead: "Each case study records the starting problem, exact tooling, observed before-and-after outputs, and what remains unproven so engineering claims stay verifiable.",
    items: [
      {
        eyebrow: "Identity & Brand SERP · Live Site",
        title: "Resolving a Name Collision Before Building erfanhita.com",
        dateAndSource: "2026-12-11 to 2026-12-12 · FIELD_OBSERVED (SERP, SEO Signal, Build)",
        problem:
          "Phase 1 Google SERP inspection showed that Erfan's legal name collided with established medical and academic entities. Publishing a flat portfolio risked brand ambiguity and overlapping service URLs.",
        method:
          "Executed a 21-field URL map across 17 English root routes and 17 Persian /fa/ routes, plus 2 standalone guides. Persian volumes came from SEO Signal (THIRD_PARTY_ESTIMATE). English routes followed live SERP intent, for example splitting technical audits from Python automation.",
        findings: [
          "Aligned entity name, erfanhita.com, github.com/erfanhita, and Person @graph schema 1:1 to 'Erfan Hita' (with Persian alternateName in JSON-LD).",
          "Built 36 static Astro routes (34 paired EN/FA URLs with reciprocal hreflang plus 2 standalone posts omitting cross-topic alternates) and submitted sitemap-index.xml in Search Console.",
          "Playwright Seeing Loop across 375x812, 768x1024, and 1440x900 viewports recorded 0 px horizontal overflow and 0 console errors.",
        ],
        limitation:
          "The domain went live on 2026-12-12 with 0 baseline Search Console clicks; real organic ranking and traffic gains take 3 to 6 months to measure.",
        linkLabel: "Read 21-Field Website Architecture →",
        linkHref: "/seo/website-architecture/",
        secondaryLinkLabel: "Inspect SerpTect Engine →",
        secondaryLinkHref: "/projects/serptect/",
        artifactLabel: "Inspect Live sitemap-0.xml ↗",
        artifactHref: "/sitemap-0.xml",
        pillar: "seo",
      },
      {
        eyebrow: "Multi-Platform Crypto Architecture · Open Source",
        title: "Sharing 839 Kotlin Files Across Android and Desktop Targets in ARZHIVA",
        dateAndSource: "2026-12-12 · FIRST_PARTY_MEASURED (GitHub Repo & CI Runs)",
        problem:
          "Duplicating AES-256-GCM chunk encryption, 512 MiB split state, and Room search logic across Android and desktop operating systems creates sync regressions and divergent crypto edge cases.",
        method:
          "Isolated chunking, key derivation, TDLib/TDLight adapters, and Room indexing inside shared Kotlin Multiplatform source sets, documented 4 tradeoffs in ADRs, and verified targets via Gradle unit suites and GitHub Actions packaging.",
        findings: [
          "839 tracked .kt files share core cryptography and Compose Multiplatform screens across 4 Gradle test suites (100 unit tests).",
          "Release v1.0.0 ships a keystore-signed Android .apk plus prebuilt Windows (.msi) and Linux (.AppImage, .deb) installers with a local WebDAV server on 127.0.0.1:8551.",
          "AppImage CI verification checks extraction of AppRun, libvlc.so.5, and video plugins on Ubuntu 22.04.",
        ],
        limitation:
          "The v1.0.0 macOS Apple Silicon (.dmg) build compiles on GitHub Actions, but it is unsigned, skips TDLight native runtime tests in that job, and has not been tested on physical Mac hardware.",
        linkLabel: "Explore Software Architecture →",
        linkHref: "/developer/architecture-backend-ai/",
        secondaryLinkLabel: "Explore ARZHIVA Releases →",
        secondaryLinkHref: "/projects/arzhiva/",
        artifactLabel: "Read 4 Architecture ADRs on GitHub ↗",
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
          "SchemaGeoAnalyzer scored 100/100 across 36 built routes (27/27 AI crawlers allowed in Go-Live robots.txt and llms.txt valid across 4 sections); SerpTect's engine spans 226 Python modules, 91 FastAPI routes, and 316 passing pytest checks.",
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
    evidenceTableNote: "FIRST_PARTY_MEASURED · Extracted from tenant crawl logs",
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
    metaTitle: "نمونه کار سئو و گزارش کار مهندسی نرم‌افزار — عرفان هیتا",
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
          "معماری ۲۱ ستونی برای ۱۷ مسیر انگلیسی در ریشه و ۱۷ مسیر فارسی در شاخه /fa/ (همراه با ۲ مقاله مستقل) تدوین شد. حجم جستجوی عبارات فارسی از ابزار SEO Signal استخراج شد و صفحات انگلیسی بر پایه نیت واقعی نتایج گوگل چیده شدند.",
        findings: [
          "هم‌راستاسازی یکپارچه نام برند، دامنه erfanhita.com، حساب گیت‌هاب و اسکیما روی «عرفان هیتا» («Erfan Hita»).",
          "تولید ۳۶ صفحه استاتیک در Astro (۳۴ مسیر جفت با hreflang متناظر و ۲ مقاله تک‌زبانه بدون hreflang اشتباه) و ثبت در سرچ کنسول گوگل.",
          "تست Playwright روی ابعاد ۳۷۵، ۷۶۸ و ۱۴۴۰ پیکسل با صفر سرریز افقی و صفر خطای کنسول عبور کرد.",
        ],
        limitation:
          "سایت در تاریخ ۲۲ آذر ۱۴۰۵ منتشر شده است و در زمان راه‌اندازی کلیک سرچ کنسول برابر صفر بوده است. سنجش رشد رتبه و ترافیک ارگانیک به ۳ تا ۶ ماه داده پس از انتشار نیاز دارد.",
        linkLabel: "مشاهده معماری ۲۱ ستونی سایت ←",
        linkHref: "/fa/seo/website-architecture/",
        secondaryLinkLabel: "بررسی سیستم سرپتکت ←",
        secondaryLinkHref: "/fa/projects/serptect/",
        artifactLabel: "مشاهده فایل sitemap-0.xml ↗",
        artifactHref: "/sitemap-0.xml",
        pillar: "seo",
      },
      {
        eyebrow: "معماری کراس‌پلتفرم · منبع‌باز",
        title: "نگهداشت ۸۳۹ فایل کاتلین و اجرای آرژیوا با یک هسته مشترک",
        dateAndSource: "۲۲ آذر ۱۴۰۵ · سنجش مستقیم روی مخزن کد و CI",
        problem:
          "پیاده‌سازی جداگانه رمزنگاری AES-256-GCM، تکه‌تکه‌کردن فایل‌های ۵۱۲ مگابایتی و جستجوی محلی Room برای هر سیستم‌عامل، باعث ناهماهنگی وضعیت همگام‌سازی و خطاهای امنیتی می‌شود.",
        method:
          "لایه رمزنگاری، مدیریت تکه‌ها، آداپتورهای TDLib و ایندکس Room در ماژول مشترک Kotlin Multiplatform جدا شدند، ۴ تصمیم کلیدی در اسناد ADR ثبت شد و خروجی‌ها با ۴ مجموعه تست واحد و پایپ‌لاین گیت‌هاب بیلد شدند.",
        findings: [
          "۸۳۹ فایل کاتلین مشترک و رابط کاربری Compose Multiplatform زیر پوشش ۱۰۰ تست واحد موفق در ۴ مجموعه Gradle قرار دارند.",
          "نسخه ۱.۰.۰ شامل فایل اندروید امضاشده (.apk) و نصاب‌های آماده ویندوز (.msi) و لینوکس (.AppImage و .deb) همراه با سرور محلی WebDAV روی 127.0.0.1:8551 است.",
          "پایپ‌لاین لینوکس در Ubuntu 22.04 استخراج فایل اجرایی AppRun و کتابخانه libvlc.so.5 را به‌طور خودکار راستی‌آزمایی می‌کند.",
        ],
        limitation:
          "فایل مک اپل سیلیکون (.dmg) در گیت‌هاب اکشنز ساخته می‌شود، اما امضای اپل ندارد، تست بومی TDLight در آن جاب اجرا نشده است و هنوز روی سخت‌افزار واقعی مک آزمایش نشده است.",
        linkLabel: "بررسی اصول معماری نرم‌افزار ←",
        linkHref: "/fa/developer/architecture-backend-ai/",
        secondaryLinkLabel: "بررسی مخزن و دانلود آرژیوا ←",
        secondaryLinkHref: "/fa/projects/arzhiva/",
        artifactLabel: "مشاهده ۴ سند ADR در گیت‌هاب ↗",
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
          "تحلیلگر SchemaGeoAnalyzer امتیاز ۱۰۰ از ۱۰۰ را روی ۳۶ صفحه نهایی ثبت کرد و هسته سرپتکت با ۲۲۶ ماژول پایتون، ۹۱ مسیر FastAPI و ۳۱۶ تست موفق پشتیبانی می‌شود.",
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
    metaTitle: "Blog — Technical SEO & Software Engineering Notes — Erfan Hita",
    metaDescription:
      "Upcoming engineering notes and deep technical articles on crawling, 21-field URL architecture, Kotlin Multiplatform, and Flutter by Erfan Hita.",
    h1: "Engineering & SEO Notes",
    lead: "I publish one deep technical write-up every 4–6 weeks once foundation systems are live—each grounded in crawl telemetry, source files, and measurable engineering tradeoffs.",
    slots: [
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
        title: "Designing a 21-Field Bilingual Site Blueprint Without Cannibalization",
        summary:
          "Why flat keyword sheets break on dual-language sites, and how SerpTect enforces SERP-backed parent-child ownership across 34 EN/FA pages.",
        status: "In Preparation",
        href: "/seo/website-architecture/",
        linkLabel: "Explore 21-Field Architecture →",
        secondaryHref: "/case-studies/",
        secondaryLabel: "View Identity SERP Case Study →",
      },
      {
        pillar: "dev",
        eyebrow: "Planned Essay · Multi-Platform",
        title: "Practical TDLib Chunk Encryption Inside Kotlin Multiplatform",
        summary:
          "Lessons from structuring 839 Kotlin files, 100 unit tests, and 4 ADRs for ARZHIVA across Android, Windows, Linux, and macOS.",
        status: "In Preparation",
        href: "/projects/arzhiva/",
        linkLabel: "ARZHIVA Code & Releases →",
        secondaryHref: "/developer/architecture-backend-ai/",
        secondaryLabel: "Software Architecture Breakdown →",
      },
    ],
  },
  fa: {
    metaTitle: "مقالات سئو تکنیکال و مهندسی نرم‌افزار — عرفان هیتا",
    metaDescription:
      "یادداشت‌های فنی عرفان هیتا درباره سئو تکنیکال، معماری ۲۱ ستونی سایت، کاتلین مالتی‌پلتفرم و تجربه انتشار در بازار و مایکت.",
    h1: "یادداشت‌های فنی سئو و مهندسی نرم‌افزار",
    lead: "هر ۴ تا ۶ هفته یک مقاله عمیق بر پایه تجربه‌های واقعی کدنویسی و بررسی فنی سایت‌ها اینجا منتشر می‌شود؛ بدون بازنویسی مطالب تکراری.",
    slots: [
      {
        pillar: "dev",
        eyebrow: "مقاله منتشرشده · فلاتر و موبایل",
        title: "فلاتر چیست و چه زمانی انتخاب درستی است؟ (تجربه واقعی محصول)",
        summary:
          "مقایسه عملی فلاتر با کاتلین نیتیو و مالتی‌پلتفرم بر اساس پیاده‌سازی و انتشار رتا نوت، آرژیوا و ببری خان همراه جدول مقایسه فنی.",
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
          "بررسی دقیق خطاهای رایج در سایت‌های دوزبانه فارسی و انگلیسی و شیوه چیدمان ۲۱ ستونی ۳۴ صفحه در سرپتکت.",
        status: "در حال آماده‌سازی",
        href: "/fa/seo/website-architecture/",
        linkLabel: "معماری ۲۱ ستونی وب‌سایت ←",
        secondaryHref: "/fa/projects/serptect/",
        secondaryLabel: "معرفی کامل سرپتکت ←",
      },
      {
        pillar: "dev",
        eyebrow: "مقاله در دست تدوین · نرم‌افزار",
        title: "چالش‌های واقعی پیاده‌سازی TDLib و رمزنگاری فایل در Kotlin Multiplatform",
        summary:
          "مرور تصمیم‌های معماری و تست‌های پروژه ۸۳۹ فایلی آرژیوا روی موبایل و سه سیستم‌عامل دسکتاپ.",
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
    metaTitle: "About Erfan Hita — Technical SEO Specialist & Software Engineer",
    metaDescription:
      "About Erfan Hita: 50% technical SEO architecture and 50% Kotlin Multiplatform & Flutter software engineering with real shipped products.",
    eyebrow: "About · Erfan Hita",
    h1: "Two halves of the same technical craft.",
    lead: "I work right at the intersection where search architecture meets application engineering—building reliable software for users and clean, crawlable structures for search engines.",
    bioHeading: "How both sides reinforce each other",
    bioBody1:
      "Understanding compilers, state management, HTTP routing, and browser rendering changes how you audit websites. Instead of handing developers vague SEO checklists, I trace exact bottlenecks in template code, hydration boundaries, canonical rules, and redirect logic.",
    bioBody2:
      "Conversely, running SERP analysis and technical audits shapes how I design digital products—from SerpTect (226 Python modules) to ARZHIVA (839 Kotlin files across 4 OSes), RATA Note in Flutter (v1.5.0+10), and Babri Khan in native Jetpack Compose (v1.2.0).",
    principlesHeading: "Operating Standards",
    principles: [
      {
        title: "Honest Status Labels",
        text: "Every project explicitly states whether it is Open Source under Apache 2.0 (ARZHIVA and SerpTect) or Released Closed Source on app stores (RATA Note and Babri Khan).",
      },
      {
        title: "Verifiable Code & Real UI",
        text: "Pages present real interface screenshots and verified module/test counts directly matching repository and store releases with no inflated marketing slides.",
      },
      {
        title: "Zero Cannibalization",
        text: "This website follows the same 34-page bilingual 21-field blueprint and automated HTML, canonical, and Schema/GEO verification gates built inside SerpTect.",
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
        a: "ARZHIVA and SerpTect expose full Apache 2.0 source trees on github.com/erfanhita, while RATA Note and Babri Khan link directly to live official pages on Cafe Bazaar and Myket.",
      },
      {
        q: "Can we collaborate specifically on either SEO architecture or software engineering?",
        a: "Yes, each discipline runs as an independent capability—you can collaborate strictly on a technical SEO audit and 21-field site map or on Kotlin Multiplatform, Android, and Flutter development.",
      },
    ],
  },
  fa: {
    metaTitle: "درباره عرفان هیتا — متخصص سئو تکنیکال و برنامه‌نویس",
    metaDescription:
      "آشنایی با عرفان هیتا؛ ترکیب سئو تکنیکال و معماری وب با توسعه اپلیکیشن‌های موبایل و دسکتاپ بر پایه محصولات منتشرشده و کدهای واقعی.",
    eyebrow: "درباره من · عرفان هیتا",
    h1: "مهندسی سئو و توسعه نرم‌افزار در یک مسیر واحد.",
    lead: "کار من دقیقاً در نقطه اتصال معماری جستجو و مهندسی نرم‌افزار قرار دارد؛ یعنی هم نرم‌افزارهای سریع برای کاربر می‌سازم و هم ساختار وب‌سایت را برای موتورهای جستجو شفاف نگه می‌دارم.",
    bioHeading: "چطور این دو مسیر همدیگر را کامل می‌کنند",
    bioBody1:
      "وقتی خودت کد بنویسی، سئو دیگر حدس زدن نیست. به‌جای نوشتن توصیه‌های مبهم، مشکل را مستقیماً در کد قالب، تفاوت سورس اولیه و DOM رندرشده، ساختار کنونیکال و ریدایرکت‌ها پیدا می‌کنم.",
    bioBody2:
      "از طرف دیگر، عادت تحلیل دقیق داده و رفتار کاربر در گوگل کمک کرده محصولاتی مثل سرپتکت با ۲۲۶ ماژول پایتون، آرژیوا با ۸۳۹ فایل کاتلین مالتی‌پلتفرم، رتا نوت در فلاتر و بازی ببری خان در Jetpack Compose را مرتب و قابل‌اتکا بسازم.",
    principlesHeading: "اصول کاری من",
    principles: [
      {
        title: "شفافیت کامل در وضعیت پروژه‌ها",
        text: "وضعیت هر سیستم دقیقاً ثبت می‌شود؛ پروژه‌های آرژیوا و سرپتکت منبع‌باز با مجوز Apache 2.0 هستند و رتا نوت و ببری خان با سورس خصوصی منتشر شده‌اند.",
      },
      {
        title: "اسکرین‌شات واقعی و آمار مستند",
        text: "هر عدد، ماژول و تصویر داخل این سایت مستقیماً از پروژه واقعی و خروجی بیلدهای اصلی استخراج شده است.",
      },
      {
        title: "تست‌شده روی سایت خودم",
        text: "ساختار ۳۴ صفحه‌ای همین وب‌سایت با قوانین ۲۱ ستونی سرپتکت چیده شده و با تست‌های خودکار لینک، کنونیکال و رندر موبایل کنترل می‌شود.",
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
        a: "کد کامل پروژه‌های منبع‌باز آرژیوا و سرپتکت زیر مجوز Apache 2.0 در گیت‌هاب قابل مشاهده است و اپلیکیشن‌های رتا نوت و ببری خان مستقیماً به کافه‌بازار و مایکت لینک دارند.",
      },
      {
        q: "آیا می‌توان فقط برای سئو یا فقط برای ساخت نرم‌افزار همکاری کرد؟",
        a: "بله، هر دو شاخه به‌صورت مستقل ارائه می‌شوند و همکاری می‌تواند صرفاً روی ممیزی و معماری ۲۱ ستونی سئو یا طراحی اپلیکیشن کاتلین و فلاتر متمرکز باشد.",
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
    metaTitle: "Contact Erfan Hita — Technical SEO & Software Collaboration",
    metaDescription:
      "Contact Erfan Hita for technical SEO audits, 21-field website architecture, Kotlin Multiplatform, or Flutter software engineering.",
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
    metaTitle: "تماس با عرفان هیتا — مشاوره سئو تکنیکال و توسعه نرم‌افزار",
    metaDescription:
      "ارتباط مستقیم با عرفان هیتا برای ممیزی سئو تکنیکال، طراحی معماری سایت، توسعه اپلیکیشن کاتلین و فلاتر یا همکاری فنی.",
    eyebrow: "تماس مستقیم",
    h1: "گفتگو درباره پروژه یا ممیزی فنی.",
    lead: "برای بررسی ساختار سئو تکنیکال سایت، طراحی معماری ۲۱ ستونی یا همکاری در ساخت اپلیکیشن‌های کاتلین و فلاتر، جزئیات زیر را ارسال کنید یا از راه‌های مستقیم پیام بدهید.",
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
